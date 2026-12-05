import type { Passage } from "@ga/proto/learning/v1/learning_pb";

import { type Localized, useI18n } from "../lib/i18n.tsx";
import { Illustration } from "./Illustration.tsx";
import { ReadAloud } from "./Sounds.tsx";
import { Card } from "./ui.tsx";

/**
 * spokenPassage is a passage's body as a text to read aloud: by its recording when it has one, else by the device in
 * the language the passage names; alike in every locale, since the body is in the language taught.
 */
export function spokenPassage(passage: Passage): Localized {
  const both = <T,>(v: T) => ({ en: v, "zh-CN": v });
  return {
    values: both(passage.body),
    ...(passage.audio && { audio: both({ paths: [passage.audio] }) }),
    ...(!passage.audio && passage.speak && { speak: both(passage.speak) }),
  };
}

/**
 * PassageCard shows a passage to read: the whole work it is a part of, its cover, a button that reads it aloud, the
 * same whether a recording or the device reads it, and its paragraphs.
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
      <div className="flex flex-wrap items-center gap-3">
        <ReadAloud text={spokenPassage(passage)} label={m.listen} />
        {passage.accent && <p className="text-sm text-muted">{tx(passage.accent)}</p>}
      </div>
      {passage.body.split(/\n\s*\n/).map((paragraph) => (
        <p key={paragraph} className="whitespace-pre-line text-lg leading-relaxed">
          {paragraph}
        </p>
      ))}
    </Card>
  );
}
