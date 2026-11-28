import { platform, signal } from "nsh";
import { titleBar } from "nsh/desktop";

import { sidebarSpan } from "./prefs.ts";

/** HEADER_HEIGHT is the height of a desktop page's header, which on macOS is the window's title bar too. */
export const HEADER_HEIGHT = 52;

/** sidebarShown tells whether the window shows the sidebar now (the app sets it). */
export const sidebarShown = signal(false);

/**
 * bareHome tells whether the tabs show beside a desktop's sidebar with no header, as the web's pages do: the title bar's
 * row is then part of the page, which starts below it, and only the pages opened over the tabs have a header.
 */
export const bareHome = signal(false);

/** sidebarWidth is the sidebar's width now, as the learner dragged its edge; it always shows in full, as on the web. */
export const sidebarWidth = sidebarSpan;

/** windowControlsRight is the width the system's window controls take at the window's top right (Windows' and Linux's buttons), or 0. */
export function windowControlsRight(): number {
  return platform.desktop ? titleBar().right : 0;
}

/** windowControls is the width the system's window controls take at the window's top left (macOS's traffic lights), or 0. */
export function windowControls(): number {
  return platform.desktop ? titleBar().left : 0;
}

/** headerInset is how far a page's header keeps its content right of its left edge: clear of the window controls when no sidebar is beside it. */
export function headerInset(): number {
  return sidebarShown() ? 0 : windowControls();
}
