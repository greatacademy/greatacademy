import { Microphone } from "@phosphor-icons/react";

import { useI18n } from "../lib/i18n.tsx";
import { Bar, Button, Card } from "./ui.tsx";

/**
 * MicCheck is the card before a spoken conversation: a button that asks for the microphone, and once it is on, its
 * level and the button that begins the conversation, with a note why it cannot begin when it is not offered.
 */
export function MicCheck({
  on,
  level,
  available,
  note,
  onAllow,
  onBegin,
}: {
  on: boolean;
  level: number;
  available: boolean;
  note?: string;
  onAllow(): void;
  onBegin(): void;
}) {
  const { m } = useI18n();
  return (
    <Card className="space-y-4">
      <h2 className="flex items-center gap-2 text-lg font-semibold">
        <Microphone size={20} /> {m.micCheck}
      </h2>
      <p className="text-sm text-muted">{m.micCheckBody}</p>
      {on ? (
        <>
          <Bar value={level} className="bg-good" />
          <Button onClick={onBegin} disabled={!available}>
            {m.beginConversation}
          </Button>
          {!available && note && <p className="text-sm text-muted">{note}</p>}
        </>
      ) : (
        <Button onClick={onAllow}>{m.micAllow}</Button>
      )}
    </Card>
  );
}

/** LiveLevels shows, while a conversation is under way, how loud the tutor and the learner are, from 0 to 1. */
export function LiveLevels({ tutor, you }: { tutor: number; you: number }) {
  const { m } = useI18n();
  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">{m.yourTurn}</p>
      <div className="grid grid-cols-[auto_1fr] items-center gap-x-3 gap-y-2 text-sm">
        <span className="text-muted">{m.tutor}</span>
        <Bar value={tutor} />
        <span className="text-muted">{m.you}</span>
        <Bar value={you} className="bg-good" />
      </div>
    </div>
  );
}
