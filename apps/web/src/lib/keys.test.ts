import { describe, expect, it } from "vitest";

import { checkKey, keyboardKey, skipKey } from "./keys.ts";

const press = (key: string, mods: { ctrl?: boolean; meta?: boolean; shift?: boolean; alt?: boolean } = {}) => ({
  key,
  ctrlKey: !!mods.ctrl,
  metaKey: !!mods.meta,
  shiftKey: !!mods.shift,
  altKey: !!mods.alt,
});

describe("keys", () => {
  it("checks with Ctrl or ⌘ and Enter, never Enter alone or with Shift", () => {
    expect(checkKey(press("Enter", { meta: true }))).toBe(true);
    expect(checkKey(press("Enter", { ctrl: true }))).toBe(true);
    expect(checkKey(press("Enter"))).toBe(false);
    expect(checkKey(press("Enter", { meta: true, shift: true }))).toBe(false);
  });

  it("says I don't know only with Ctrl or ⌘, Shift and Enter", () => {
    expect(skipKey(press("Enter", { meta: true, shift: true }))).toBe(true);
    expect(skipKey(press("Enter", { ctrl: true, shift: true }))).toBe(true);
    expect(skipKey(press("Enter", { shift: true }))).toBe(false);
    expect(skipKey(press("Enter", { meta: true }))).toBe(false);
  });

  it("shows or hides the math keyboard with Ctrl or ⌘ and K", () => {
    expect(keyboardKey(press("k", { meta: true }))).toBe(true);
    expect(keyboardKey(press("K", { ctrl: true }))).toBe(true);
    expect(keyboardKey(press("k"))).toBe(false);
    expect(keyboardKey(press("k", { meta: true, shift: true }))).toBe(false);
  });
});
