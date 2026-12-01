/** The locales every user-visible text is written in. */
export const locales = ["en", "zh-CN"] as const;

/** Locale is one of the supported locales. */
export type Locale = (typeof locales)[number];

/**
 * Spoken are the recordings of a text read aloud, by locale, for a reader who cannot read it yet, such as a child of
 * six: the recordings of its paragraphs, played in turn, each by its path from the site's root without an extension,
 * as in Sound.
 */
export type Spoken = Readonly<Partial<Record<Locale, readonly string[]>>>;

/**
 * Text is a user-visible string in every locale. Its format is Markdown with
 * TeX between `$…$` (inline) and `$$…$$` (display), rendered by the clients.
 * audio, when present, holds recordings of it read aloud, which the clients
 * offer beside it.
 */
export type Text = Readonly<Record<Locale, string>> & { readonly audio?: Spoken; readonly speak?: Voiced };

/**
 * Voiced are the locales of a text that the device reads aloud with its own voice, for a reader who cannot read it
 * yet, where no recording is made: each maps to the language the text is written in there, a BCP 47 tag such as
 * "en-US", which picks the voice. A client reads it paragraph by paragraph, without the marks of Markdown; a recording
 * of the same locale, in audio, comes first.
 */
export type Voiced = Readonly<Partial<Record<Locale, string>>>;

/** LANGUAGES are the languages the texts of each locale are written in, as the device reads them. */
export const LANGUAGES: Readonly<Record<Locale, string>> = { en: "en-US", "zh-CN": "zh-CN" };

/** spokenByDevice marks a text to be read aloud by the device in every locale, each in the language it is written in. */
export function spokenByDevice(text: Text): Text {
  return { ...text, speak: { ...LANGUAGES } };
}

/** withAudio gives a text with the recordings of its form in a locale read aloud, by path. */
export function withAudio(text: Text, locale: Locale, paths: readonly string[]): Text {
  return { ...text, audio: { ...text.audio, [locale]: paths } };
}

/** escapeAttribute makes a text safe inside a double-quoted HTML attribute. */
const escapeAttribute = (text: string): string =>
  text.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");

/**
 * sayHtml is a play button for a recording, placed inside a text's Markdown beside what it says, such as a word of a
 * list: the web app and the apps play the recording at `audio`, a path as in Sound, when it is pressed. `label` names
 * it for a screen reader, in the text's locale.
 */
export function sayHtml(audio: string, label: string): string {
  return `<button type="button" class="say" data-audio="${escapeAttribute(audio)}" aria-label="${escapeAttribute(label)}"></button>`;
}

/**
 * pictureHtml is an illustration placed inside a text's Markdown beside what it shows, such as a word of a list or the
 * whole text of a poem: `path` is its path from the site's root without an extension, as "illustrations/<subject>/<name>",
 * whose file is `<path>.webp`; `kind` is a class that sets its size. `alt` is empty where the text beside it says all it shows.
 */
export function pictureHtml(path: string, alt: string, kind: string): string {
  return `<img class="picture ${escapeAttribute(kind)}" src="/${escapeAttribute(path)}.webp" alt="${escapeAttribute(alt)}" loading="lazy" decoding="async">`;
}

/** PICTURE finds the illustrations pictureHtml writes in a text, with the path of each file. */
export const PICTURE = /<img class="picture[^"]*" src="([^"]*)"[^>]*>/gu;

/** SAY finds the play buttons sayHtml writes in a text, with the path of each recording. */
export const SAY = /<button type="button" class="say" data-audio="([^"]*)"[^>]*><\/button>/gu;

/** sayIssue says what is wrong with the play buttons and pictures of a text, if anything: each must name a recording or an illustration. */
export function sayIssue(text: Text): string | undefined {
  for (const locale of locales)
    for (const m of text[locale].matchAll(SAY))
      if (!/^audio\/[a-z][a-z0-9-]*\/[0-9a-f]{16}$/u.test(m[1]!)) return `a play button has no recording's path: ${m[1]}`;
  for (const locale of locales)
    for (const m of text[locale].matchAll(PICTURE))
      if (!/^\/illustrations\/[a-z][a-z0-9-]*\/[a-z0-9-]+\.webp$/u.test(m[1]!)) return `a picture has no illustration's path: ${m[1]}`;
  return undefined;
}

/** t builds a Text from its English and Chinese forms. */
export function t(en: string, zh: string): Text {
  return { en, "zh-CN": zh };
}

/** same builds a Text that reads the same in every locale, such as a formula. */
export function same(s: string): Text {
  return { en: s, "zh-CN": s };
}

/** joinText joins texts locale by locale. */
export function joinText(parts: readonly Text[], separator = "\n\n"): Text {
  return { en: parts.map((p) => p.en).join(separator), "zh-CN": parts.map((p) => p["zh-CN"]).join(separator) };
}

/** inLocale copies a value with every Text in it reading as its form in locale, for a course that teaches in that language. */
export function inLocale<T>(value: T, locale: Locale): T {
  if (Array.isArray(value)) return value.map((v) => inLocale(v, locale)) as T;
  if (typeof value !== "object" || value === null) return value;
  if (isText(value)) {
    const text = value as Text;
    const audio = text.audio?.[locale];
    const speak = text.speak?.[locale];
    return {
      ...Object.fromEntries(locales.map((l) => [l, text[locale]])),
      ...(audio && { audio: Object.fromEntries(locales.map((l) => [l, audio])) }),
      ...(speak && { speak: Object.fromEntries(locales.map((l) => [l, speak])) }),
    } as T;
  }
  return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, inLocale(v, locale)])) as T;
}

/** isText tells whether value is a Text with a non-empty string in every locale. */
export function isText(value: unknown): value is Text {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return locales.every((l) => typeof record[l] === "string" && (record[l] as string).trim() !== "");
}
