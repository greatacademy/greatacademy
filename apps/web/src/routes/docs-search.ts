import { createFileRoute } from "@tanstack/react-router";
import { createFromSource } from "fumadocs-core/search/server";

import { source } from "../lib/docs.ts";

// The documentation's search: fumadocs' own, over both languages. A page's languages share its address, so each is
// indexed under its language too. It sits outside /api/, which the Worker forwards to the API server (src/server.ts).
const search = createFromSource(source, {
  buildIndex: async (page) => {
    const { structuredData } = await page.data.load();
    return {
      id: `${page.locale}:${page.url}`,
      url: page.url,
      title: page.data.title ?? page.url,
      description: page.data.description,
      structuredData,
    };
  },
});

export const Route = createFileRoute("/docs-search")({
  server: { handlers: { GET: ({ request }) => search.GET(request) } },
});
