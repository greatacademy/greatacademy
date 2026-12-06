import { createRouter } from "@tanstack/react-router";

import { trackHistory } from "./lib/back.ts";
import { isPublicPath, localizedPath, pathLocale, type RouterLanguage, routerLanguage } from "./lib/locale-path.ts";
import { routeTree } from "./routeTree.gen";

export function getRouter() {
  const language: RouterLanguage = { zh: false };
  const router = createRouter({
    routeTree,
    scrollRestoration: true,
    defaultPreload: "intent",
    // A public page in Chinese is at /zh/…; the routes know it without the prefix (lib/locale-path.ts).
    rewrite: {
      input: ({ url }) => {
        const { path, locale } = pathLocale(url.pathname);
        if (locale) {
          language.zh = locale === "zh-CN";
          url.pathname = path;
        }
        return url;
      },
      output: ({ url }) => {
        if (language.zh && isPublicPath(url.pathname)) url.pathname = localizedPath(url.pathname, "zh-CN");
        return url;
      },
    },
  });
  routerLanguage.set(router, language);
  trackHistory(router);
  return router;
}

declare module "@tanstack/react-router" {
  interface Register {
    router: ReturnType<typeof getRouter>;
  }
}
