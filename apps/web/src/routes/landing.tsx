import { createFileRoute } from "@tanstack/react-router";

import { Landing } from "../components/Landing.tsx";

export const Route = createFileRoute("/landing")({
  // The same page as / for a visitor, so search engines are pointed there.
  head: () => ({ links: [{ rel: "canonical", href: "https://greatacademy.dev/" }] }),
  component: Landing,
});
