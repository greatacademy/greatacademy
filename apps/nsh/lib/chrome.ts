import { platform, signal } from "nsh";
import { titleBar } from "nsh/desktop";

import { sidebarSpan } from "./prefs.ts";

/** HEADER_HEIGHT is the height of a desktop page's header, which on macOS is the window's title bar too. */
export const HEADER_HEIGHT = 52;

/** sidebarShown tells whether the window shows the sidebar now (the app sets it). */
export const sidebarShown = signal(false);

/** sidebarWidth is the sidebar's width now, as the learner dragged its edge; it always shows in full, as on the web. */
export const sidebarWidth = sidebarSpan;

/** windowControls is the width the system's window controls take at the window's top left (macOS's traffic lights), or 0. */
export function windowControls(): number {
  return platform.desktop ? titleBar().left : 0;
}

/** headerInset is how far a page's header keeps its content right of its left edge: clear of the window controls when no sidebar is beside it. */
export function headerInset(): number {
  return sidebarShown() ? 0 : windowControls();
}
