import { describe, expect, test } from "vitest";

import { alternateLinks, isPublicPath, localizedPath, pathLocale } from "./locale-path.ts";

describe("pathLocale", () => {
  test("a public page's address decides its language", () => {
    expect(pathLocale("/pricing")).toEqual({ path: "/pricing", locale: "en" });
    expect(pathLocale("/zh/pricing")).toEqual({ path: "/pricing", locale: "zh-CN" });
    expect(pathLocale("/zh")).toEqual({ path: "/", locale: "zh-CN" });
    expect(pathLocale("/zh/")).toEqual({ path: "/", locale: "zh-CN" });
    expect(pathLocale("/zh/courses/algebra-i")).toEqual({ path: "/courses/algebra-i", locale: "zh-CN" });
    expect(pathLocale("/zh/docs/guides/start")).toEqual({ path: "/docs/guides/start", locale: "zh-CN" });
  });

  test("an account's page has no language in its address", () => {
    expect(pathLocale("/math")).toEqual({ path: "/math" });
    expect(pathLocale("/settings/account")).toEqual({ path: "/settings/account" });
    expect(pathLocale("/zh/settings")).toEqual({ path: "/zh/settings" });
    expect(pathLocale("/zhuyin")).toEqual({ path: "/zhuyin" });
  });
});

describe("localizedPath", () => {
  test("only a public page in Chinese takes the prefix", () => {
    expect(localizedPath("/", "zh-CN")).toBe("/zh");
    expect(localizedPath("/blog/why-we-give-no-hints", "zh-CN")).toBe("/zh/blog/why-we-give-no-hints");
    expect(localizedPath("/pricing", "en")).toBe("/pricing");
    expect(localizedPath("/math", "zh-CN")).toBe("/math");
    expect(localizedPath("/sign-in", "zh-CN")).toBe("/sign-in");
  });

  test("the public pages", () => {
    for (const p of ["/", "/landing", "/approach", "/pricing", "/courses", "/subjects/math", "/legal/terms", "/docs"]) {
      expect(isPublicPath(p)).toBe(true);
    }
    for (const p of ["/math", "/sign-up", "/admin", "/guardian", "/courses/a/b"]) expect(isPublicPath(p)).toBe(false);
  });
});

describe("alternateLinks", () => {
  test("a page names itself in its language and both languages as alternates", () => {
    expect(alternateLinks("/pricing", "zh-CN")).toEqual([
      { rel: "canonical", href: "https://greatacademy.dev/zh/pricing" },
      { rel: "alternate", hrefLang: "en", href: "https://greatacademy.dev/pricing" },
      { rel: "alternate", hrefLang: "zh-CN", href: "https://greatacademy.dev/zh/pricing" },
      { rel: "alternate", hrefLang: "x-default", href: "https://greatacademy.dev/pricing" },
    ]);
    expect(alternateLinks("/landing", "en")[0]).toEqual({ rel: "canonical", href: "https://greatacademy.dev/" });
    expect(alternateLinks("/math", "en")).toEqual([]);
  });
});
