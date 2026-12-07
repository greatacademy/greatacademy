import type { SubjectDef } from "@ga/content";
import { compileSubject, t } from "@ga/content";
import { chineseCheckers, segmenter } from "@ga/subject-chinese";

import { withComponents } from "./characters/components.ts";
import { characterLexicon } from "./characters/index.ts";
import { askChildRecordings, forChildren } from "./child.ts";
import { chineseConversations } from "./conversations.ts";
import { chineseCourses } from "./courses.ts";
import { idiomLexicon } from "./idioms/index.ts";
import { chineseItems } from "./items.ts";
import { withOpenings } from "./opening.ts";
import { withCovers, withTopicPictures } from "./pictures.ts";
import { PRICES } from "./prices.ts";
import { withNestedQuotes } from "./quotes.ts";
import { ownCharacters, readingOf, withinReach } from "./reach.ts";
import { chineseSequences } from "./sequences.ts";
import { coreShardReading, coreShardTopics } from "./shards/core.ts";
import { hskShardTopics } from "./shards/hsk.ts";
import { levelsShardTopics } from "./shards/levels.ts";
import { withSounds } from "./sounds.ts";
import { wordLexicon } from "./words/index.ts";

const lexicon = [...characterLexicon(), ...wordLexicon(), ...idiomLexicon()];

/** chinese is the definition of the Chinese subject. */
export const chinese: SubjectDef = {
  prices: PRICES,
  id: "chinese",
  title: t("Chinese", "语文"),
  mark: "文",
  hue: 25,
  topics: withNestedQuotes(
    withTopicPictures(
      forChildren(
        withSounds(
          withOpenings(
            withinReach(
              withComponents([...coreShardTopics, ...levelsShardTopics, ...hskShardTopics], ownCharacters, readingOf),
              chineseCourses,
            ),
            chineseCourses,
          ),
          chineseCourses,
        ),
        chineseCourses,
      ),
    ),
  ),
  courses: chineseCourses,
  sequences: chineseSequences,
  checkers: chineseCheckers,
  lexicon,
  speak: "zh-CN",
  reading: withCovers(coreShardReading),
  conversations: chineseConversations,
  items: chineseItems,
  words: segmenter(lexicon.flatMap((e) => [e.word, ...(e.forms ?? [])])),
  strands: [
    { id: "pinyin", title: t("Pinyin", "拼音") },
    { id: "characters", title: t("Characters", "识字与写字") },
    { id: "words", title: t("Words", "词语") },
    { id: "grammar", title: t("Grammar and Punctuation", "语法与标点") },
    { id: "recitation", title: t("Recitation", "积累与背诵") },
    { id: "classical", title: t("Classical Chinese", "文言") },
    { id: "reading", title: t("Reading", "阅读") },
    { id: "writing", title: t("Writing", "写作") },
    { id: "listening", title: t("Listening", "听力") },
    { id: "speaking", title: t("Speaking", "口语") },
  ],
};

/** askChineseRecordings samples the generators that read aloud, so that tools/audio is asked for every recording they may play. */
export const askChineseRecordings = (): void => askChildRecordings(chinese.topics, chinese.courses);

/** compileChinese compiles the Chinese subject; it throws a CompileError if the content is invalid. */
export const compileChinese = () => compileSubject(chinese);
