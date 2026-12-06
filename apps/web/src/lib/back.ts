import type { AnyRouter } from "@tanstack/react-router";

/** visited maps each entry of this tab's history, by its index, to the path it showed. */
const visited = new Map<number, string>();

/** trackHistory records the path of every history entry the router resolves, so a way out can step back to it. */
export function trackHistory(router: AnyRouter): void {
  router.subscribe("onResolved", ({ toLocation }) => {
    visited.set(toLocation.state.__TSR_index, toLocation.pathname);
  });
}

/**
 * stepsBack counts the history entries between now and the latest entry showing a path, when only sessions lie between;
 * undefined when the path is not there. Going back rather than forward to it keeps where the page was scrolled.
 */
export function stepsBack(router: AnyRouter, path: string): number | undefined {
  const now = router.state.location.state.__TSR_index;
  for (let i = now - 1; i >= 0; i--) {
    const at = visited.get(i);
    if (at === path) return now - i;
    if (!at?.startsWith("/session/")) return undefined;
  }
  return undefined;
}
