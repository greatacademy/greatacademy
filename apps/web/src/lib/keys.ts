/** KeyPress is the part of a key event that says which keys were pressed. */
export interface KeyPress {
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
}

/**
 * checkKey tells whether a key press checks an answer: Enter with Ctrl or ⌘ held. Enter alone, pressed easily by
 * mistake while typing, checks nothing, so that an answer is never judged before it is finished.
 */
export function checkKey(e: KeyPress): boolean {
  return e.key === "Enter" && (e.ctrlKey || e.metaKey);
}

/** appleKeys tells whether the keyboard is an Apple one, whose check key is ⌘ and Enter rather than Ctrl and Enter. */
export function appleKeys(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}

/** checkKeyLabel names the check key as the keyboard shows it: ⌘↵ on an Apple keyboard, Ctrl+↵ elsewhere. */
export function checkKeyLabel(): string {
  return appleKeys() ? "⌘↵" : "Ctrl+↵";
}
