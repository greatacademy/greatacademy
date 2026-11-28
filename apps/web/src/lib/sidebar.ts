/** SIDEBAR_WIDTHS are the narrowest, the widest and the first width of the wide screen's sidebar, in pixels. */
export const SIDEBAR_WIDTHS = { min: 200, max: 320, initial: 256 };

/** SIDEBAR_WIDTH is the CSS width of the sidebar: the one chosen by dragging its edge, else the first. */
export const SIDEBAR_WIDTH = `var(--sidebar-width, ${SIDEBAR_WIDTHS.initial}px)`;

const KEY = "ga.sidebar-width";

/** sidebarScript sets the width chosen in this browser before React hydrates, so the page does not shift as it loads. */
export function sidebarScript(): string {
  return `try{var w=Number(localStorage.getItem(${JSON.stringify(KEY)}));if(w>=${SIDEBAR_WIDTHS.min}&&w<=${SIDEBAR_WIDTHS.max})document.documentElement.style.setProperty("--sidebar-width",w+"px")}catch(e){}`;
}

/** sidebarWidth is the sidebar's width now, in pixels. */
export function sidebarWidth(): number {
  const chosen = Number.parseFloat(document.documentElement.style.getPropertyValue("--sidebar-width"));
  return Number.isFinite(chosen) ? chosen : SIDEBAR_WIDTHS.initial;
}

/** setSidebarWidth shows and stores a width within SIDEBAR_WIDTHS, or with none returns to the first width. */
export function setSidebarWidth(width?: number) {
  const style = document.documentElement.style;
  const value = width === undefined ? undefined : Math.round(Math.min(SIDEBAR_WIDTHS.max, Math.max(SIDEBAR_WIDTHS.min, width)));
  if (value === undefined) style.removeProperty("--sidebar-width");
  else style.setProperty("--sidebar-width", `${value}px`);
  try {
    if (value === undefined) localStorage.removeItem(KEY);
    else localStorage.setItem(KEY, String(value));
  } catch {
    // Storage can be blocked; the width then lasts as long as the page.
  }
}
