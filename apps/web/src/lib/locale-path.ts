import type { Locale } from "./locale.ts";

/** SITE is the site's origin, which canonical addresses and alternates name. */
export const SITE = "https://greatacademy.dev";

/** ZH_PREFIX begins the address of every public page in Chinese; the English page has none. */
export const ZH_PREFIX = "/zh";

/**
 * PUBLIC_PATH matches the public pages, which exist once per language at their own address (docs/experience.md §2):
 * the landing page, the pages that explain Great Academy, the catalog, the blog, the legal pages and the documentation.
 * The other pages, of a learner's account, follow the language chosen in the browser at one address.
 */
const PUBLIC_PATH =
  /^\/(?:|landing|approach|how-it-works|science|adults|families|faq|pricing|courses(?:\/[^/]+)?|subjects\/[^/]+|blog(?:\/[^/]+)?|legal\/[^/]+|docs(?:\/.*)?)$/;

/** isPublicPath reports whether a path, without the language's prefix, is a public page. */
export const isPublicPath = (path: string): boolean => PUBLIC_PATH.test(path);

/**
 * pathLocale reads an address's path: the path without the language's prefix, and for a public page its language,
 * which its address decides. An account's page has none.
 */
export function pathLocale(pathname: string): { path: string; locale?: Locale } {
  if (pathname === ZH_PREFIX || pathname.startsWith(`${ZH_PREFIX}/`)) {
    const path = pathname.slice(ZH_PREFIX.length) || "/";
    if (isPublicPath(path)) return { path, locale: "zh-CN" };
    return { path: pathname };
  }
  return isPublicPath(pathname) ? { path: pathname, locale: "en" } : { path: pathname };
}

/** localizedPath is the address of a path in a language: a public page in Chinese takes the prefix. */
export function localizedPath(path: string, locale: Locale): string {
  if (locale !== "zh-CN" || !isPublicPath(path)) return path;
  return path === "/" ? ZH_PREFIX : `${ZH_PREFIX}${path}`;
}

/** canonicalPath is the path search engines are pointed to for a public page: /landing is the same page as /. */
export const canonicalPath = (path: string): string => (path === "/landing" ? "/" : path);

/**
 * alternateLinks are the head links of a public page in a language: its canonical address in that language and its
 * address in each language, English the default. A page that is not public gets none.
 */
export function alternateLinks(path: string, locale: Locale): { rel: string; href: string; hrefLang?: string }[] {
  if (!isPublicPath(path)) return [];
  const page = canonicalPath(path);
  const en = `${SITE}${localizedPath(page, "en")}`;
  const zh = `${SITE}${localizedPath(page, "zh-CN")}`;
  return [
    { rel: "canonical", href: locale === "zh-CN" ? zh : en },
    { rel: "alternate", hrefLang: "en", href: en },
    { rel: "alternate", hrefLang: "zh-CN", href: zh },
    { rel: "alternate", hrefLang: "x-default", href: en },
  ];
}

/**
 * RouterLanguage is the language a router's links are written in: a public page's link in Chinese takes the /zh
 * prefix. The address sets it on a public page, and I18nProvider keeps it to the page's language elsewhere.
 */
export interface RouterLanguage {
  zh: boolean;
}

/** routerLanguage holds each router's language (src/router.tsx); on the server there is a router per request. */
export const routerLanguage = new WeakMap<object, RouterLanguage>();
