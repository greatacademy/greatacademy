import { MATH_KEYBOARD_LAYOUTS, MATH_MODE_SPACE } from "@ga/design";
import type { MathfieldElement, VirtualKeyboardLayout } from "mathlive";
import { useEffect, useRef, useState } from "react";
import { useI18n } from "../lib/i18n.tsx";
import { pasteThroughClipboardApi, slideKeyboardAway } from "../lib/keyboard.ts";
import { checkKey, keyboardKey, keyboardKeyLabel } from "../lib/keys.ts";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "math-field": React.DetailedHTMLProps<React.HTMLAttributes<MathfieldElement>, MathfieldElement> & {
        "math-virtual-keyboard-policy"?: string;
        "smart-fence"?: string;
      };
    }
  }
}

let loading: Promise<unknown> | undefined;

/**
 * loadMathLive registers <math-field> in the browser, once. MathLive's own
 * fonts and sounds are off: KaTeX's stylesheet already provides the fonts. Its
 * virtual keyboard has the app's layers (MATH_KEYBOARD_LAYOUTS), slides away as
 * it hides, as it slides in as it shows, and its paste key pastes. Ctrl or ⌘ with K shows or hides it (toggleKeyboard).
 */
function loadMathLive() {
  loading ??= import("mathlive").then(({ MathfieldElement }) => {
    MathfieldElement.fontsDirectory = null;
    MathfieldElement.soundsDirectory = null;
    window.mathVirtualKeyboard.layouts = MATH_KEYBOARD_LAYOUTS as unknown as VirtualKeyboardLayout[];
    slideKeyboardAway(window.mathVirtualKeyboard as unknown as Parameters<typeof slideKeyboardAway>[0]);
    pasteThroughClipboardApi(document);
    window.addEventListener("keydown", toggleKeyboard, { capture: true });
  });
  return loading;
}

/**
 * toggleKeyboard shows or hides the math keyboard on Ctrl or ⌘ with K: it hides the keyboard shown, or shows it for the
 * math field being typed in, else for the first on the page that takes an answer, which it focuses.
 */
function toggleKeyboard(e: KeyboardEvent) {
  if (!keyboardKey(e)) return;
  const fields = [...document.querySelectorAll<MathfieldElement>("math-field")].filter((f) => !f.disabled && !f.readOnly);
  const keyboard = window.mathVirtualKeyboard;
  if (!keyboard.visible && fields.length === 0) return;
  e.preventDefault();
  e.stopPropagation();
  if (keyboard.visible) {
    keyboard.hide();
    return;
  }
  const field = fields.find((f) => f === document.activeElement || f.contains(document.activeElement)) ?? fields[0];
  field?.focus();
  keyboard.show();
}

/**
 * MathField is a math input that produces LaTeX, the response format of
 * math problems (docs/content.md §4). Ctrl or ⌘ with Enter submits; the space bar keeps a whole
 * number apart from a fraction after it, as in a mixed number (MATH_MODE_SPACE).
 */
export function MathField({
  value,
  onChange,
  onSubmit,
  disabled,
  label,
}: {
  value: string;
  onChange(latex: string): void;
  onSubmit(): void;
  disabled?: boolean;
  label: string;
}) {
  const { m } = useI18n();
  const ref = useRef<MathfieldElement>(null);
  const [ready, setReady] = useState(false);
  const handlers = useRef({ onChange, onSubmit });
  handlers.current = { onChange, onSubmit };

  useEffect(() => {
    let live = true;
    void loadMathLive().then(() => live && setReady(true));
    return () => {
      live = false;
    };
  }, []);

  useEffect(() => {
    const mf = ref.current;
    if (!ready || !mf) return;
    mf.menuItems = [];
    mf.mathModeSpace = MATH_MODE_SPACE;
    mf.inlineShortcuts = { ...mf.inlineShortcuts, ">=": "\\ge", "<=": "\\le" };
    const onInput = () => handlers.current.onChange(mf.value);
    const onKey = (e: KeyboardEvent) => {
      // Enter alone does nothing in a math field; with Ctrl or ⌘ held it checks the answer.
      if (e.key === "Enter") {
        e.preventDefault();
        if (checkKey(e)) handlers.current.onSubmit();
      }
    };
    mf.addEventListener("input", onInput);
    mf.addEventListener("keydown", onKey, { capture: true });
    return () => {
      mf.removeEventListener("input", onInput);
      mf.removeEventListener("keydown", onKey, { capture: true });
    };
  }, [ready]);

  useEffect(() => {
    const mf = ref.current;
    if (ready && mf && mf.value !== value) mf.value = value;
  }, [ready, value]);

  useEffect(() => {
    if (ready && ref.current) ref.current.disabled = !!disabled;
  }, [ready, disabled]);

  // The field's keyboard button gets the app's tooltip, in the page's language and with the keys that press it, in
  // place of MathLive's own English one, which it draws from data-tooltip.
  const toggleTip = m.toggleKeyboard(keyboardKeyLabel());
  useEffect(() => {
    const button = ready ? ref.current?.shadowRoot?.querySelector('[part="virtual-keyboard-toggle"]') : null;
    if (!button) return;
    button.removeAttribute("data-l10n-tooltip");
    button.setAttribute("data-tooltip", toggleTip);
    button.setAttribute("aria-label", toggleTip);
  }, [ready, toggleTip]);

  return (
    <math-field
      ref={ref}
      aria-label={label}
      math-virtual-keyboard-policy="auto"
      smart-fence="on"
      className="block min-h-12 w-full min-w-48 rounded-lg border border-line bg-surface px-3 py-2 text-xl focus-within:border-accent focus-within:ring-2 focus-within:ring-accent/25"
    />
  );
}
