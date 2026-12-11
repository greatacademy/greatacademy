import type { Figure } from "@ga/proto/common/v1/figure_pb";
import type { ArrowsInput } from "@ga/proto/learning/v1/learning_pb";
import { type KeyboardEvent, type PointerEvent, useEffect, useRef, useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { checkKey } from "../lib/keys.ts";
import { Markdown } from "./Markdown.tsx";
import { Button } from "./ui.tsx";

/** Arrow is an arrow being drawn: its label once named, its origin, its direction and its length in the figure's viewBox. */
interface Arrow {
  readonly label?: number;
  readonly origin: number;
  /** angle is in degrees counterclockwise from the right, y pointing up. */
  readonly angle: number;
  readonly length: number;
}

/** SHORTEST is the length below which a drag draws no arrow. */
const SHORTEST = 12;

/** GRAB is how near to an arrowhead, in the figure's units, a pointer takes hold of it. */
const GRAB = 18;

const turn = (a: number) => ((Math.round(a) % 360) + 360) % 360;

/** write is the response for arrows, once every arrow is named; until then it is empty. */
const write = (arrows: readonly Arrow[]) =>
  arrows.length > 0 && arrows.every((a) => a.label !== undefined)
    ? arrows.map((a) => `${a.label},${a.origin},${turn(a.angle)},${Math.max(1, Math.round(a.length))}`).join(";")
    : "";

/** read gives the arrows of a response. */
function read(response: string): Arrow[] {
  return [...response.matchAll(/(\d+),(\d+),(\d+),(\d+)/g)].map((m) => ({
    label: Number(m[1]),
    origin: Number(m[2]),
    angle: Number(m[3]),
    length: Number(m[4]),
  }));
}

/** snap turns a direction within 3 degrees of a right angle onto it. */
function snap(angle: number): number {
  const right = Math.round(angle / 90) * 90;
  return Math.abs(angle - right) <= 3 ? right : angle;
}

const r2 = (x: number) => Math.round(x * 100) / 100;

/** draw writes an arrow as SVG in the figure's coordinates, named by its symbol beyond its head. */
function draw(input: ArrowsInput, a: Arrow, tone: "accent" | "result", selected = false, faint = false): string {
  const o = input.origins[a.origin];
  if (!o) return "";
  const rad = (a.angle * Math.PI) / 180;
  const [dx, dy] = [Math.cos(rad), -Math.sin(rad)];
  const tip = [o.x + dx * a.length, o.y + dy * a.length] as const;
  const back = [tip[0] - dx * 10, tip[1] - dy * 10] as const;
  const [nx, ny] = [-dy, dx];
  const head = [tip, [back[0] + nx * 4.5, back[1] + ny * 4.5], [back[0] - nx * 4.5, back[1] - ny * 4.5]]
    .map(([x, y]) => `${r2(x as number)},${r2(y as number)}`)
    .join(" ");
  const symbol = a.label === undefined ? "?" : (input.labels[a.label]?.symbol ?? "?");
  const at = [tip[0] + dx * 15, tip[1] + dy * 15 + 4.5] as const;
  const anchor = dx > 0.4 ? "start" : dx < -0.4 ? "end" : "middle";
  const shift = anchor === "start" ? -2 : anchor === "end" ? 2 : 0;
  const dash = faint ? ' stroke-dasharray="5 4" opacity="0.75"' : "";
  const handle = selected
    ? `<circle cx="${r2(tip[0])}" cy="${r2(tip[1])}" r="9" fill="currentColor" fill-opacity="0.15" stroke-width="1"/>`
    : "";
  return `<g class="${tone}" stroke="currentColor" stroke-width="${selected ? 3 : 2.2}"${dash}><line x1="${r2(o.x)}" y1="${r2(o.y)}" x2="${r2(back[0])}" y2="${r2(back[1])}"/><polygon points="${head}" fill="currentColor" stroke="none"/>${handle}<text x="${r2(at[0] + shift)}" y="${r2(at[1])}" text-anchor="${anchor}" stroke="none" fill="currentColor" font-weight="600" font-style="italic">${symbol}</text></g>`;
}

/** withArrows adds arrows to a figure's drawing. */
const withArrows = (figure: Figure | undefined, drawn: string) => (figure?.svg ?? "").replace(/<\/svg>\s*$/, `${drawn}</svg>`);

/** Pointing is an arrow's direction as a glyph turned to it. */
function Pointing({ angle }: { angle: number }) {
  return (
    <span aria-hidden className="inline-block not-italic" style={{ transform: `rotate(${-angle}deg)` }}>
      →
    </span>
  );
}

/** ArrowsAnswer shows a response of arrows as an answer is shown: each arrow's name and direction, beside the figure that shows them drawn. */
export function ArrowsAnswer({ input, response }: { input: ArrowsInput; response: string }) {
  const { tx } = useI18n();
  return (
    <span className="inline-flex flex-wrap gap-x-3 gap-y-1">
      {read(response).map((a) => {
        const label = a.label === undefined ? undefined : input.labels[a.label];
        return (
          <span key={`${a.label}-${a.angle}`} className="inline-flex items-center gap-1" title={`${tx(label?.name)} ${a.angle}°`}>
            <span className="font-semibold italic">{label?.symbol ?? "?"}</span>
            <Pointing angle={a.angle} />
          </span>
        );
      })}
    </span>
  );
}

/**
 * ArrowsField asks for arrows drawn on a figure from its origins, each named from a list: a drag from the dot, or a tap,
 * draws one; a drag on its head turns and stretches it; a name names the arrow chosen, or adds its arrow. From the
 * keyboard the arrow keys turn and stretch the chosen arrow and Delete removes it. The response is complete once every
 * arrow is named.
 */
export function ArrowsField({
  input,
  figure,
  value,
  onChange,
  onSubmit,
  disabled,
  answer,
}: {
  input: ArrowsInput;
  figure?: Figure;
  value: string;
  onChange(v: string): void;
  onSubmit(): void;
  disabled: boolean;
  /** answer is the correct response, drawn after a wrong one. */
  answer?: string;
}) {
  const { m, tx } = useI18n();
  const area = useRef<HTMLDivElement>(null);
  const [arrows, setArrows] = useState<readonly Arrow[]>(() => read(value));
  const [chosen, setChosen] = useState<number | undefined>();
  const drag = useRef<{ index: number } | undefined>(undefined);
  // The arrows as last drawn, for the end of a drag, which follows moves not yet rendered.
  const live = useRef(arrows);
  live.current = arrows;

  // The session clears its value for the next question.
  const last = useRef(value);
  useEffect(() => {
    if (value === "" && last.current !== "" && write(arrows) !== "") {
      setArrows([]);
      setChosen(undefined);
    }
    last.current = value;
  }, [value, arrows]);

  const update = (next: readonly Arrow[]) => {
    setArrows(next);
    onChange(write(next));
  };
  const change = (index: number, f: (a: Arrow) => Arrow) => update(arrows.map((a, i) => (i === index ? f(a) : a)));

  /** at gives a pointer's position in the figure's coordinates. */
  const at = (e: PointerEvent): readonly [number, number] | undefined => {
    const ctm = area.current?.querySelector("svg")?.getScreenCTM();
    if (!ctm) return undefined;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(ctm.inverse());
    return [p.x, p.y];
  };

  /** aim points an arrow at a position from its origin. */
  const aim = (a: Arrow, [x, y]: readonly [number, number]): Arrow => {
    const o = input.origins[a.origin];
    if (!o) return a;
    const [dx, dy] = [x - o.x, o.y - y];
    const length = Math.min(Math.hypot(dx, dy), input.length * 2);
    return length < 1 ? a : { ...a, angle: turn(snap((Math.atan2(dy, dx) * 180) / Math.PI)), length: Math.round(length) };
  };

  const onPointerDown = (e: PointerEvent) => {
    if (disabled || e.button !== 0) return;
    const p = at(e);
    if (!p) return;
    e.preventDefault();
    area.current?.focus();
    // An arrowhead near the pointer is taken hold of; otherwise a new arrow starts from the nearest origin.
    const tips = arrows.map((a) => {
      const o = input.origins[a.origin];
      if (!o) return Number.POSITIVE_INFINITY;
      const rad = (a.angle * Math.PI) / 180;
      return Math.hypot(o.x + Math.cos(rad) * a.length - p[0], o.y - Math.sin(rad) * a.length - p[1]);
    });
    const near = tips.indexOf(Math.min(...tips));
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    if (near >= 0 && (tips[near] ?? Number.POSITIVE_INFINITY) <= GRAB) {
      setChosen(near);
      drag.current = { index: near };
      return;
    }
    const origin = input.origins
      .map((o, i) => [Math.hypot(o.x - p[0], o.y - p[1]), i] as const)
      .reduce((best, d) => (d[0] < best[0] ? d : best))[1];
    const fresh = aim({ origin, angle: 90, length: input.length }, p);
    const placed = Math.hypot((input.origins[origin]?.x ?? 0) - p[0], (input.origins[origin]?.y ?? 0) - p[1]) >= SHORTEST;
    const next = [...arrows, placed ? fresh : { ...fresh, length: 0 }];
    live.current = next;
    setArrows(next);
    setChosen(next.length - 1);
    drag.current = { index: next.length - 1 };
  };

  const onPointerMove = (e: PointerEvent) => {
    const d = drag.current;
    const p = d && at(e);
    if (!d || !p) return;
    live.current = live.current.map((a, i) => (i === d.index ? aim(a, p) : a));
    setArrows(live.current);
  };

  const onPointerUp = () => {
    const d = drag.current;
    drag.current = undefined;
    if (!d) return;
    // A tap on the dot itself draws nothing; an arrow too short to see is taken away.
    const list = live.current;
    const a = list[d.index];
    if (a && a.length < SHORTEST) {
      setChosen(undefined);
      update(list.filter((_, i) => i !== d.index));
    } else update(list);
  };

  /** name names the chosen arrow, taking the name from any other arrow; with none chosen it adds an arrow so named, pointing up. */
  const name = (label: number) => {
    if (disabled) return;
    const owner = arrows.findIndex((a) => a.label === label);
    if (chosen === undefined || !arrows[chosen]) {
      if (owner >= 0) return setChosen(owner);
      const next = [...arrows, { label, origin: 0, angle: 90, length: input.length }];
      update(next);
      setChosen(next.length - 1);
      return;
    }
    update(arrows.map((a, i) => (i === chosen ? { ...a, label } : i === owner ? { ...a, label: undefined } : a)));
  };

  const remove = (index: number) => {
    update(arrows.filter((_, i) => i !== index));
    setChosen(undefined);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (checkKey(e)) {
      e.preventDefault();
      if (write(arrows) !== "") onSubmit();
      return;
    }
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const digit = /^[1-9]$/.test(e.key) ? Number(e.key) - 1 : -1;
    const step = e.shiftKey ? 1 : 5;
    const handled = (run: () => void) => {
      e.preventDefault();
      e.stopPropagation();
      run();
    };
    if (digit >= 0 && digit < input.labels.length) return handled(() => name(digit));
    if (chosen === undefined || !arrows[chosen]) return;
    if (e.key === "ArrowLeft") handled(() => change(chosen, (a) => ({ ...a, angle: turn(a.angle + step) })));
    else if (e.key === "ArrowRight") handled(() => change(chosen, (a) => ({ ...a, angle: turn(a.angle - step) })));
    else if (e.key === "ArrowUp") handled(() => change(chosen, (a) => ({ ...a, length: Math.min(input.length * 2, a.length + step) })));
    else if (e.key === "ArrowDown") handled(() => change(chosen, (a) => ({ ...a, length: Math.max(SHORTEST, a.length - step) })));
    else if (e.key === "Delete" || e.key === "Backspace") handled(() => remove(chosen));
    else if (e.key === "Escape") handled(() => setChosen(undefined));
  };

  const drawn = [
    // After a wrong diagram the learner's arrows stand back, dashed, behind the right ones.
    ...arrows.map((a, i) => draw(input, a, "accent", !disabled && i === chosen, answer !== undefined)),
    ...(answer ? read(answer).map((a) => draw(input, a, "result")) : []),
  ].join("");
  const svg = withArrows(figure, drawn);
  const unnamed = arrows.some((a) => a.label === undefined);
  const symbol = (a: Arrow) => (a.label === undefined ? "?" : (input.labels[a.label]?.symbol ?? "?"));
  const current = chosen !== undefined ? arrows[chosen] : undefined;

  return (
    // biome-ignore lint/a11y/noStaticElementInteractions: the keys of the drawing below reach it from its buttons too
    <div className="space-y-3" onKeyDown={onKeyDown}>
      <div
        ref={area}
        role="application"
        tabIndex={disabled ? -1 : 0}
        aria-label={`${m.arrowsDrawing}. ${tx(figure?.alt)}`}
        aria-describedby="arrows-hint"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        className={`figure-ga touch-none select-none rounded-xl border-2 border-line p-2 outline-none ${disabled ? "cursor-default" : "cursor-crosshair focus-visible:border-accent"}`}
        // biome-ignore lint/security/noDangerouslySetInnerHtml: authored SVG limited to drawing elements by the compiler, and arrows computed here
        dangerouslySetInnerHTML={{ __html: svg }}
      />
      {!disabled && (
        <fieldset className="space-y-2">
          <legend className="text-xs font-medium text-muted">{m.arrowsNames}</legend>
          <div className="flex flex-wrap gap-2">
            {input.labels.map((l, i) => {
              const owner = arrows.findIndex((a) => a.label === i);
              const mine = current?.label === i;
              return (
                <button
                  key={l.symbol}
                  type="button"
                  aria-pressed={mine}
                  onClick={() => name(i)}
                  className={`inline-flex items-center gap-2 rounded-lg border-2 px-3 py-1.5 text-sm transition ${mine ? "border-accent bg-accent-soft" : owner >= 0 ? "border-line bg-line/40 text-muted" : "border-line hover:border-accent/50"}`}
                >
                  <span className="font-semibold italic">{l.symbol}</span>
                  <Markdown source={tx(l.name)} inline />
                </button>
              );
            })}
          </div>
        </fieldset>
      )}
      <div className="flex min-h-9 flex-wrap items-center gap-2 text-sm" aria-live="polite">
        {arrows.length === 0 && <span className="text-muted">{m.arrowsNone}</span>}
        {arrows.map((a, i) => (
          <button
            // biome-ignore lint/suspicious/noArrayIndexKey: arrows are positional
            key={i}
            type="button"
            disabled={disabled}
            aria-pressed={!disabled && i === chosen}
            aria-label={`${a.label === undefined ? m.arrowsUnnamed : tx(input.labels[a.label]?.name)} ${turn(a.angle)}°`}
            onClick={() => setChosen(i === chosen ? undefined : i)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-medium italic transition disabled:cursor-default ${!disabled && i === chosen ? "border-accent bg-accent-soft text-accent" : a.label === undefined ? "border-warn text-warn" : "border-line"}`}
          >
            {symbol(a)}
            <Pointing angle={a.angle} />
          </button>
        ))}
        {!disabled && current && (
          <Button variant="secondary" onClick={() => chosen !== undefined && remove(chosen)} className="ml-auto">
            {m.arrowsDelete}
          </Button>
        )}
        {!disabled && !current && arrows.length > 0 && (
          <Button variant="secondary" onClick={() => update([])} className="ml-auto">
            {m.arrowsClear}
          </Button>
        )}
      </div>
      {!disabled && unnamed && <p className="text-sm text-warn">{m.arrowsNameAll}</p>}
      {answer && <p className="text-sm text-muted">{m.arrowsAnswer}</p>}
      {!disabled && (
        <p id="arrows-hint" className="text-xs text-muted">
          {m.arrowsHint}
        </p>
      )}
    </div>
  );
}
