import type { Figure } from "@ga/proto/common/v1/figure_pb";
import { useState } from "react";

import { useI18n } from "../lib/i18n.tsx";
import { Markdown } from "./Markdown.tsx";

/**
 * FigureView shows a content figure. The SVG is authored content, checked by
 * the compiler to hold only drawing elements, so it is inlined: drawn in
 * currentColor, it follows the text color, and its "accent" parts the accent.
 * A figure with a color picture shows the picture instead, and the drawing if
 * the picture cannot load.
 */
export function FigureView({ figure, className }: { figure?: Figure; className?: string }) {
  const { tx } = useI18n();
  const [failed, setFailed] = useState(false);
  if (!figure) return null;
  if (figure.picture && !failed)
    return (
      <div className={`figure-ga ${className ?? ""}`}>
        <img
          className="figure-picture"
          src={`/${figure.picture}.webp`}
          alt={tx(figure.alt)}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
        />
      </div>
    );
  return (
    <div
      role="img"
      aria-label={tx(figure.alt)}
      className={`figure-ga ${className ?? ""}`}
      // biome-ignore lint/security/noDangerouslySetInnerHtml: authored SVG limited to drawing elements by the compiler
      dangerouslySetInnerHTML={{ __html: figure.svg }}
    />
  );
}

/**
 * CaptionedFigure shows the figure of an explanation with its description
 * under it. A drawing holds no words, so the description is what names its parts
 * in the learner's language. Screen readers already read it from the figure.
 */
export function CaptionedFigure({ figure }: { figure?: Figure }) {
  const { tx } = useI18n();
  if (!figure) return null;
  return (
    <figure className="space-y-2">
      <FigureView figure={figure} />
      <figcaption aria-hidden="true" className="text-sm text-muted">
        {tx(figure.alt)}
      </figcaption>
    </figure>
  );
}

/** figureLine matches the line of an explanation that places a figure. */
const figureLine = /\{\{figure (\d+)\}\}/;

/** Explanation shows an explanation with its figures in the places its text gives them. */
export function Explanation({ text, figures }: { text: string; figures: readonly Figure[] }) {
  return (
    <>
      {text.split(figureLine).map((part, i) =>
        i % 2 === 1 ? (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts of an explanation are positional
          <CaptionedFigure key={i} figure={figures[Number(part)]} />
        ) : part.trim() === "" ? null : (
          // biome-ignore lint/suspicious/noArrayIndexKey: the parts of an explanation are positional
          <Markdown key={i} source={part} />
        ),
      )}
    </>
  );
}
