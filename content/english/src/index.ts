import type { SubjectDef } from "@ga/content";
import { compileSubject, t } from "@ga/content";
import { englishCheckers } from "@ga/subject-english";

import { withOpenings } from "./audio.ts";
import { forChildren } from "./child.ts";
import { englishConversations } from "./conversations.ts";
import { withScenes } from "./illustrations.ts";
import { englishItems } from "./items.ts";
import { withJudging } from "./judging.ts";
import { englishPacks, packLexicon } from "./packs.ts";
import { withListPictures } from "./pictures.ts";
import { PRICES } from "./prices.ts";
import { englishLexicon } from "./reading/lexicon.ts";
import { englishSequences } from "./sequences.ts";
import { coreShardReading, coreShardTopics } from "./shards/core.ts";
import { withWordSounds } from "./sounds.ts";
import { withBritishForms } from "./spelling.ts";

/** english is the definition of the English subject. */
export const english: SubjectDef = {
  prices: PRICES,
  id: "english",
  title: t("English", "英语"),
  mark: "Aa",
  hue: 335,
  topics: forChildren(
    withListPictures(
      withWordSounds(coreShardTopics),
      englishPacks.flatMap((pack) => pack.courses),
    ),
    englishPacks.flatMap((pack) => pack.courses),
  ),
  courses: englishPacks.flatMap((pack) => pack.courses),
  sequences: englishSequences,
  checkers: englishCheckers,
  reading: coreShardReading,
  lexicon: withBritishForms(packLexicon(englishLexicon)),
  speak: "en-US",
  // Every conversation is spoken in American English, the accent of its opening's recording, and played by the English tutor.
  conversations: withJudging(
    withOpenings(withScenes([...englishConversations, ...englishPacks.flatMap((pack) => pack.conversations)])),
  ).map((c) => ({
    ...c,
    spoken: "en-US",
    tutor: "conversation",
  })),
  strands: [
    { id: "vocabulary", title: t("Vocabulary", "词汇") },
    { id: "grammar", title: t("Grammar", "语法") },
    { id: "listening", title: t("Listening", "听力") },
    { id: "speaking", title: t("Speaking", "口语") },
    { id: "reading", title: t("Reading", "阅读") },
    { id: "writing", title: t("Writing", "写作") },
  ],
  items: englishItems,
};

/** compileEnglish compiles the English subject; it throws a CompileError if the content is invalid. */
export const compileEnglish = () => compileSubject(english);
