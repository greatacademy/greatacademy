import type { AnyRouter } from "@tanstack/react-router";

/** visited maps each entry of this tab's history, by its index, to the path it showed. */
const visited = new Map<number, string>();

/** Entry is what a history entry tells of itself here: its path and its index. */
type Entry = { pathname: string; state: { __TSR_index: number } };

/**
 * trackHistory records the path of every history entry the router's history shows, the one the page opened on
 * included, so a way out can step back to it.
 */
export function trackHistory(router: AnyRouter): void {
  // The server renders one request and has no history to go back through.
  if (typeof window === "undefined") return;
  const note = ({ pathname, state }: Entry) => visited.set(state.__TSR_index, pathname);
  note(router.history.location);
  router.history.subscribe(({ location }: { location: Entry }) => note(location));
}

/**
 * stepsBack counts the history entries between now and the latest page before the sessions that lead here, when that
 * page shows a path, or any path when none is given; undefined otherwise. Going back rather than forward to it keeps
 * where the page was scrolled.
 */
export function stepsBack(router: AnyRouter, path?: string): number | undefined {
  const now = router.history.location.state.__TSR_index;
  for (let i = now - 1; i >= 0; i--) {
    const at = visited.get(i);
    if (at?.startsWith("/session/")) continue;
    return at !== undefined && (path === undefined || at === path) ? now - i : undefined;
  }
  return undefined;
}
