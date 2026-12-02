import { MATH_KEYBOARD_LAYOUTS, MATH_MODE_SPACE } from "@ga/design";
import type { MathfieldElement, VirtualKeyboardLayout } from "mathlive";
import { useEffect, useRef, useState } from "react";
import { pasteThroughClipboardApi, slideKeyboardAway } from "../lib/keyboard.ts";
import { checkKey } from "../lib/keys.ts";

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
 * it hides, as it slides in as it shows, and its paste key pastes.
 */
function loadMathLive() {
  loading ??= import("mathlive").then(({ MathfieldElement }) => {
    MathfieldElement.fontsDirectory = null;
    MathfieldElement.soundsDirectory = null;
    window.mathVirtualKeyboard.layouts = MATH_KEYBOARD_LAYOUTS as unknown as VirtualKeyboardLayout[];
    slideKeyboardAway(window.mathVirtualKeyboard as unknown as Parameters<typeof slideKeyboardAway>[0]);
    pasteThroughClipboardApi(document);
  });
  return loading;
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
