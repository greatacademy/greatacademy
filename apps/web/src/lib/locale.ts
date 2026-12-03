import { createServerFn } from "@tanstack/react-start";
import { getCookie, getRequestHeader } from "@tanstack/react-start/server";

import { pathLocale } from "./locale-path.ts";

export const LOCALES = ["en", "zh-CN"] as const;
export type Locale = (typeof LOCALES)[number];
export const LOCALE_COOKIE = "ga-locale";

const isLocale = (s: string | undefined): s is Locale => (LOCALES as readonly (string | undefined)[]).includes(s);

/**
 * getLocale decides the page language on the server, so the first render is
 * already in it: the cookie set by the language switch, else the browser's
 * Accept-Language.
 */
export const getLocale = createServerFn().handler((): Locale => {
  const saved = getCookie(LOCALE_COOKIE);
  if (isLocale(saved)) return saved;
  return /^zh\b/i.test(getRequestHeader("accept-language") ?? "") ? "zh-CN" : "en";
});

/**
 * pageLocale is the language of the page at a location: a public page's is its address's (lib/locale-path.ts), any
 * other page's is decided as getLocale decides it.
 */
export function pageLocale(location: { publicHref: string }): Locale | Promise<Locale> {
  return pathLocale(location.publicHref.split(/[?#]/)[0] ?? "/").locale ?? getLocale();
}
