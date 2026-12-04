/** KeyPress is the part of a key event that says which keys were pressed. */
export interface KeyPress {
  readonly key: string;
  readonly ctrlKey: boolean;
  readonly metaKey: boolean;
  readonly shiftKey?: boolean;
  readonly altKey?: boolean;
}

/**
 * checkKey tells whether a key press checks an answer, or continues after its verdict: Enter with Ctrl or ⌘ held, and
 * not Shift, which says "I don't know" (skipKey). Enter alone, pressed easily by mistake while typing, checks nothing, so
 * that an answer is never judged before it is finished.
 */
export function checkKey(e: KeyPress): boolean {
  return e.key === "Enter" && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey;
}

/** skipKey tells whether a key press says "I don't know": Enter with Ctrl or ⌘ and Shift held, a press not made by mistake. */
export function skipKey(e: KeyPress): boolean {
  return e.key === "Enter" && (e.ctrlKey || e.metaKey) && !!e.shiftKey && !e.altKey;
}

/** keyboardKey tells whether a key press shows or hides the math keyboard on the screen: K with Ctrl or ⌘ held. */
export function keyboardKey(e: KeyPress): boolean {
  return e.key.toLowerCase() === "k" && (e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey;
}

/** appleKeys tells whether the keyboard is an Apple one, whose check key is ⌘ and Enter rather than Ctrl and Enter. */
export function appleKeys(): boolean {
  return typeof navigator !== "undefined" && /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
}

/** checkKeyLabel names the check key as the keyboard shows it: ⌘↵ on an Apple keyboard, Ctrl+↵ elsewhere. */
export function checkKeyLabel(): string {
  return appleKeys() ? "⌘↵" : "Ctrl+↵";
}

/** skipKeyLabel names the "I don't know" key as the keyboard shows it: ⌘⇧↵ on an Apple keyboard, Ctrl+Shift+↵ elsewhere. */
export function skipKeyLabel(): string {
  return appleKeys() ? "⌘⇧↵" : "Ctrl+Shift+↵";
}

/** keyboardKeyLabel names the key that shows or hides the math keyboard: ⌘K on an Apple keyboard, Ctrl+K elsewhere. */
export function keyboardKeyLabel(): string {
  return appleKeys() ? "⌘K" : "Ctrl+K";
}
