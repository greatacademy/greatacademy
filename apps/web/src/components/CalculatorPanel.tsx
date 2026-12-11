import { type AngleUnit, CALCULATOR_KEYS, type CalculatorError, type CalculatorKey, evaluate, formatNumber, numberEntry } from "@ga/design";
import { Calculator } from "@phosphor-icons/react";
import { type Dispatch, type SetStateAction, useEffect, useLayoutEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { AsideButton, AsidePanel } from "./AsidePanel.tsx";

/**
 * CalculatorState is what the calculator keeps while its session lasts, closed or open: what is typed, the angle unit,
 * the last result (Ans), what was last shown, and the calculations before it, newest first.
 */
export interface CalculatorState {
  readonly expression: string;
  readonly angle: AngleUnit;
  readonly ans: number;
  readonly shown?: { readonly value: number } | { readonly error: CalculatorError };
  /** evaluated is whether the expression is the one just evaluated, so that an operator typed next goes on from Ans. */
  readonly evaluated: boolean;
  readonly history: readonly { readonly expression: string; readonly value: number }[];
}

/** useCalculatorState keeps a session's calculator, so that closing it loses nothing. */
export function useCalculatorState() {
  return useState<CalculatorState>({ expression: "", angle: "deg", ans: 0, evaluated: false, history: [] });
}

/** CalculatorButton opens and closes the calculator from a session's bar. */
export function CalculatorButton({ open, onToggle }: { open: boolean; onToggle(): void }) {
  const { m } = useI18n();
  return <AsideButton controls="calculator-panel" label={m.calculator} icon={<Calculator size={18} />} open={open} onToggle={onToggle} />;
}

// What a key types, longest first, so that ⌫ deletes a function's name and parenthesis together.
const INSERTS = [...new Set(CALCULATOR_KEYS.flat().flatMap((k) => (k.insert && k.insert.length > 1 ? [k.insert] : [])))].sort(
  (a, b) => b.length - a.length,
);
// An operator typed first after a result goes on from it, as on a pocket calculator.
const ON_ANS = ["+", "−", "-", "×", "*", "÷", "/", "^", "²", "³", "⁻¹"];

/** Result shows a value as the calculator does, a power of ten raised. */
function Result({ value }: { value: number }) {
  const { mantissa, exponent } = formatNumber(value);
  return (
    <span>
      {mantissa}
      {exponent !== undefined && (
        <>
          ×10<sup>{String(exponent).replace("-", "−")}</sup>
        </>
      )}
    </span>
  );
}

/**
 * CalculatorPanel is a scientific calculator beside the problem (AsidePanel): typed into from the keyboard or its pad,
 * evaluated by the shared parser (evaluate), with the last result as Ans and the calculations before it, any of which
 * can be typed back in.
 */
export function CalculatorPanel({
  state,
  setState,
  onClose,
}: {
  state: CalculatorState;
  setState: Dispatch<SetStateAction<CalculatorState>>;
  onClose(): void;
}) {
  const { m } = useI18n();
  const input = useRef<HTMLInputElement>(null);
  // Where the caret goes once the expression is drawn.
  const caret = useRef<number | null>(null);
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    input.current?.focus({ preventScroll: true });
  }, []);
  useLayoutEffect(() => {
    if (caret.current === null || !input.current) return;
    // Only while the calculator has the focus: the answer typed beside it keeps its own.
    if (document.activeElement === input.current) input.current.setSelectionRange(caret.current, caret.current);
    caret.current = null;
  });

  const selection = () => {
    const el = input.current;
    const end = state.expression.length;
    return el && focused ? [el.selectionStart ?? end, el.selectionEnd ?? end] : [end, end];
  };
  const insert = (text: string) => {
    let [from, to] = selection() as [number, number];
    let expression = state.expression;
    if (state.evaluated) {
      // After a result, an operator goes on from Ans; anything else starts afresh.
      expression = ON_ANS.includes(text) ? "Ans" : "";
      from = to = expression.length;
    }
    caret.current = from + text.length;
    setState({ ...state, expression: expression.slice(0, from) + text + expression.slice(to), evaluated: false, shown: undefined });
    input.current?.focus({ preventScroll: true });
  };
  const remove = () => {
    const [from, to] = selection() as [number, number];
    const before = state.expression.slice(0, from);
    const cut = from !== to ? 0 : (INSERTS.find((s) => before.endsWith(s))?.length ?? Math.min(1, from));
    caret.current = from - cut;
    setState({
      ...state,
      expression: state.expression.slice(0, from - cut) + state.expression.slice(to),
      evaluated: false,
      shown: undefined,
    });
    input.current?.focus({ preventScroll: true });
  };
  const equals = () => {
    if (!state.expression.trim()) return;
    const r = evaluate(state.expression, { angle: state.angle, ans: state.ans });
    if (!r.ok) {
      if (r.at !== undefined) caret.current = r.at;
      setState({ ...state, shown: { error: r.error }, evaluated: false });
      return;
    }
    caret.current = state.expression.length;
    setState({
      ...state,
      ans: r.value,
      shown: { value: r.value },
      evaluated: true,
      history: [{ expression: state.expression, value: r.value }, ...state.history].slice(0, 20),
    });
  };
  const press = (key: CalculatorKey) => {
    if (key.insert) insert(key.insert);
    else if (key.action === "delete") remove();
    else if (key.action === "equals") equals();
    else if (key.action === "clear") {
      setState({ ...state, expression: "", shown: undefined, evaluated: false });
      input.current?.focus({ preventScroll: true });
    } else if (key.action === "angle") setState({ ...state, angle: state.angle === "deg" ? "rad" : "deg" });
  };

  const shown = state.shown;
  return (
    <AsidePanel id="calculator-panel" title={m.calculator} closeLabel={m.closeCalculator} onClose={onClose} tall>
      <div className="flex min-h-0 flex-1 flex-col gap-2 overflow-y-auto overscroll-contain px-4 pt-2 pb-[max(0.75rem,env(safe-area-inset-bottom))] lg:gap-3 lg:px-5 lg:pt-4">
        {state.history.length > 0 && (
          <ol
            className="hidden max-h-40 flex-col-reverse gap-0.5 overflow-y-auto text-right text-sm text-muted lg:flex"
            aria-label={m.calculator}
          >
            {state.history.map((h, i) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the same calculation may be made twice.
              <li key={i}>
                <button
                  type="button"
                  onClick={() => insert(numberEntry(h.value))}
                  className="rounded px-1 tabular-nums transition hover:bg-accent-soft hover:text-ink"
                >
                  {h.expression} = <Result value={h.value} />
                </button>
              </li>
            ))}
          </ol>
        )}
        <div className="rounded-xl border border-line bg-page px-3 py-1.5 focus-within:border-accent lg:py-2">
          <div className="flex items-center justify-between text-[0.7rem] font-semibold tracking-wide text-muted">
            <span>{state.angle === "deg" ? "DEG" : "RAD"}</span>
            {state.ans !== 0 && (
              <span className="font-normal tabular-nums">
                Ans = <Result value={state.ans} />
              </span>
            )}
          </div>
          <input
            ref={input}
            value={state.expression}
            onChange={(e) => {
              // What is typed shows as the pad writes it: × for *, ÷ for / and − for -.
              const typed = e.target.value;
              const expression = typed.replace(/\*/g, "×").replace(/\//g, "÷").replace(/-/g, "−");
              if (expression !== typed) caret.current = e.target.selectionStart;
              setState({ ...state, expression, evaluated: false, shown: undefined });
            }}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={(e) => {
              // Keys typed here are the calculator's: they neither choose an option of the problem nor continue the
              // session. Escape still closes the panel.
              if (e.key !== "Escape") e.stopPropagation();
              if (e.key === "Enter" || e.key === "=") {
                e.preventDefault();
                equals();
              } else if (state.evaluated && e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
                // Typing after a result goes on from it or starts afresh, as the pad does.
                const text = { "*": "×", "/": "÷", "-": "−" }[e.key] ?? e.key;
                e.preventDefault();
                insert(text);
              }
            }}
            inputMode="none"
            autoComplete="off"
            autoCorrect="off"
            spellCheck={false}
            aria-label={m.calculatorInput}
            aria-describedby="calculator-result"
            className="w-full bg-transparent text-right font-mono text-base tabular-nums outline-none lg:text-lg"
          />
          <output
            id="calculator-result"
            aria-live="polite"
            className={`block min-h-8 ${shown && "error" in shown ? "pt-1 text-left text-sm text-bad" : "text-right text-xl font-semibold tabular-nums lg:text-2xl"}`}
          >
            {shown && ("error" in shown ? m.calculatorErrors[shown.error] : <Result value={shown.value} />)}
          </output>
        </div>
        <div className="grid grid-cols-5 gap-1 lg:gap-1.5">
          {CALCULATOR_KEYS.flat().map((key) => {
            const label =
              key.action === "angle" ? (state.angle === "deg" ? "DEG" : "RAD") : key.action === "delete" ? undefined : key.label;
            const title =
              key.action === "angle"
                ? state.angle === "deg"
                  ? m.calculatorDegrees
                  : m.calculatorRadians
                : key.action === "delete"
                  ? m.calculatorDelete
                  : key.action === "clear"
                    ? m.calculatorClear
                    : undefined;
            const look =
              key.action === "equals"
                ? "bg-accent text-on-accent hover:opacity-90"
                : key.kind === "digit"
                  ? "bg-page text-ink hover:bg-line/60"
                  : key.kind === "action"
                    ? "bg-accent-soft text-accent hover:opacity-80"
                    : "bg-line/40 text-ink hover:bg-line/70";
            return (
              <button
                key={key.label}
                type="button"
                // The pad keeps the caret in the expression.
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => press(key)}
                aria-label={title ?? key.label}
                title={title}
                aria-pressed={key.action === "angle" ? state.angle === "rad" : undefined}
                className={`h-[2.1rem] rounded-lg text-[0.95rem] font-medium tabular-nums transition select-none lg:h-11 ${key.wide ? "col-span-2" : ""} ${look}`}
              >
                {label ?? "⌫"}
              </button>
            );
          })}
        </div>
        <p className="hidden text-xs text-muted lg:block">{m.calculatorHint}</p>
      </div>
    </AsidePanel>
  );
}
