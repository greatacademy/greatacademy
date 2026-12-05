import type { Passage } from "@ga/proto/learning/v1/learning_pb";

import { type Localized, useI18n } from "../lib/i18n.tsx";
import { Illustration } from "./Illustration.tsx";
import { ReadAloud } from "./Sounds.tsx";
import { Card } from "./ui.tsx";

/** spokenPassage is a passage's body for the device to read aloud, alike in every locale, since it is in the language taught. */
function spokenPassage(body: string, speak: string): Localized {
  const both = <T,>(v: T) => ({ en: v, "zh-CN": v });
  return { values: both(body), speak: both(speak) };
}

/**
 * PassageCard shows a passage to read: the whole work it is a part of, its cover, its recording in a player that can
 * pause and seek, or, without one, a button for the device to read it aloud, and its paragraphs.
 */
export function PassageCard({ passage }: { passage: Passage }) {
  const { m, tx } = useI18n();
  return (
    <Card className="space-y-4">
      {passage.work && (
        <p className="text-sm text-muted">
          {m.workPart(tx(passage.work.title), tx(passage.work.author), tx(passage.work.published), passage.work.part, passage.work.parts)}
        </p>
      )}
      <Illustration path={passage.illustration} className="mx-auto w-full max-w-md" />
      {passage.audio ? (
        <div className="space-y-1">
          {/* biome-ignore lint/a11y/useMediaCaption: the passage's text, shown below, is the recording's transcript */}
          <audio controls preload="none" src={`/${passage.audio}.mp3`} aria-label={m.listen} className="w-full" />
          {passage.accent && <p className="text-sm text-muted">{tx(passage.accent)}</p>}
        </div>
      ) : (
        passage.speak && <ReadAloud text={spokenPassage(passage.body, passage.speak)} />
      )}
      {passage.body.split(/\n\s*\n/).map((paragraph) => (
        <p key={paragraph} className="whitespace-pre-line text-lg leading-relaxed">
          {paragraph}
        </p>
      ))}
    </Card>
  );
}
