// Phonics: what the topics of words whose vowel is spelled by two letters share, the r-controlled vowels of *car* and
// *bird* and the vowel teams of *moon* and *cow*. Each word has a picture and three near spellings, each of a kind the
// feedback names: the two letters in the wrong order, one of them left out, the same sound spelled another way, or
// another sound. A reading topic matches pictures and words both ways; a spelling topic fills in the two letters, then
// writes the whole word.

import { type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import {
  gapWhyNot,
  letters,
  type PictureItem,
  type PicturesItem,
  phonicsTopic,
  pictureChoice,
  pictureOptions,
  pictureTyped,
  type TypedPictureItem,
} from "./kit.ts";
import { picture } from "./pictures.ts";

/** NearKind is how a near spelling differs from the word: its two letters swapped, one left out, the same sound spelled
 * another way, or another sound. */
export type NearKind = "swap" | "half" | "alike" | "other";

/** TeamGroup is one sound and the letters that spell it in some pictured words, as **ar** in *car* and *star*. */
export interface TeamGroup {
  /** key names the group; two groups may share letters, as the long *oo* of *moon* and the short *oo* of *book*. */
  readonly key: string;
  readonly letters: string;
  /** sound is the key of the sound, shared by the groups whose letters spell the same sound. */
  readonly sound: string;
  /** says is what the letters say, in a clause: "**ar** says the *ar* of *far*". */
  readonly says: Text;
  readonly words: readonly string[];
}

/** TeamWord is a pictured word, its group and its near spellings. */
export interface TeamWord {
  readonly word: string;
  readonly group: TeamGroup;
  readonly near: readonly (readonly [spelling: string, kind: NearKind])[];
}

/** teamWords reads lines "word|spelling:kind|spelling:kind|spelling:kind" and checks each near spelling is of its kind. */
export function teamWords(groups: readonly TeamGroup[], rows: string): readonly TeamWord[] {
  const out = rows
    .trim()
    .split("\n")
    .map((line): TeamWord => {
      const [word = "", ...rest] = line.trim().split("|");
      const group = groups.find((g) => g.words.includes(word));
      if (!group) throw new Error(`${word} is in no group`);
      const near = rest.map((part) => {
        const [spelling = "", kind = ""] = part.split(":");
        if (!["swap", "half", "alike", "other"].includes(kind)) throw new Error(`${line}: no kind ${kind}`);
        return [spelling, kind as NearKind] as const;
      });
      return { word, group, near };
    });
  for (const { word, group, near } of out) {
    const i = word.indexOf(group.letters);
    if (i < 0) throw new Error(`${word} must have ${group.letters}`);
    const [a = "", b = ""] = group.letters;
    if (new Set([word, ...near.map(([s]) => s)]).size !== near.length + 1) throw new Error(`the near spellings of ${word} repeat`);
    for (const [s, kind] of near) {
      const ok =
        kind === "swap"
          ? s === word.slice(0, i) + b + a + word.slice(i + 2)
          : kind === "half"
            ? s === word.slice(0, i) + a + word.slice(i + 2) || s === word.slice(0, i) + b + word.slice(i + 2)
            : s.slice(0, i) === word.slice(0, i);
      if (!ok) throw new Error(`${s} is not a ${kind} spelling of ${word}`);
    }
  }
  const order = groups.flatMap((g) => g.words);
  if (out.map((w) => w.word).join() !== order.join()) throw new Error("the rows must follow the groups' words");
  return out;
}

/** parts splits a word into sounds with its two letters kept together: "c-ar". */
const parts = (w: TeamWord): string => {
  const i = w.word.indexOf(w.group.letters);
  return [...w.word.slice(0, i), w.group.letters, ...w.word.slice(i + 2)].join("-");
};

/** gapped writes a word letter by letter with a gap for each of its two letters: "c _ _". */
const gapped = (w: TeamWord): string => {
  const i = w.word.indexOf(w.group.letters);
  return [...w.word].map((c, k) => (k === i || k === i + 1 ? "_" : c)).join(" ");
};

/** why is the solution for a word: its picture, its two letters read as one sound, and a check against its first near spelling. */
const why = (w: TeamWord): Text => {
  const alt = picture(w.word).alt;
  const first = w.near[0]?.[0] ?? "";
  return t(
    `${alt.en} Read **${w.group.letters}** together as one sound—*${parts(w)}* → **${w.word}**: ${w.group.says.en}.\n\n**Check.** Blend *${parts(w)}* again: it says **${w.word}**, the name of the picture, while *${first}* would read as something else.`,
    `${alt["zh-CN"]}把 **${w.group.letters}** 合起来读成一个音——*${parts(w)}* → **${w.word}**：${w.group.says["zh-CN"]}。\n\n**检验。** 再把 *${parts(w)}* 连起来读一遍：读出的是 **${w.word}**，正是图片的名称；*${first}* 读出来就不是了。`,
  );
};

/** whyNot is the feedback for a near spelling, by its kind. */
const whyNot =
  (w: TeamWord) =>
  (wrong: string): Text => {
    const kind = w.near.find(([s]) => s === wrong)?.[1] ?? "other";
    const l = w.group.letters;
    if (kind === "swap")
      return t(
        `*${wrong}* has the two letters of **${l}** the other way round, so they no longer make one sound; write **${l[0]}** first, then **${l[1]}**.`,
        `*${wrong}* 把 **${l}** 的两个字母写反了，它们就不再合成一个音；先写 **${l[0]}**，再写 **${l[1]}**。`,
      );
    if (kind === "half")
      return t(
        `*${wrong}* keeps only one letter of **${l}**, which reads as another sound; both letters are needed in **${w.word}**.`,
        `*${wrong}* 只留下了 **${l}** 中的一个字母，读出来是另一个音；**${w.word}** 里两个字母都要写。`,
      );
    if (kind === "alike")
      return t(
        `*${wrong}* spells the same sound another way, but **${w.word}** is spelled with **${l}**.`,
        `*${wrong}* 用另一种拼法写了同一个音，但 **${w.word}** 要用 **${l}** 来拼。`,
      );
    return t(
      `*${wrong}* has other vowel letters, which make another sound, so it does not name this picture.`,
      `*${wrong}* 换成了别的元音字母，读另一个音，和这张图片对不上。`,
    );
  };

/** likeness counts the letters two words share in the same places. */
const likeness = (a: string, b: string) => [...a].filter((c, i) => b[i] === c).length;

/** TeamTopicText is what a topic says in its own words: its id, title, summary, introduction and the two knowledge points. */
export interface TeamTopicText {
  readonly id: string;
  readonly title: Text;
  readonly summary: Text;
  readonly intro: Text;
  readonly prerequisites: readonly string[];
  readonly points: readonly [readonly [id: string, title: Text, explanation: Text], readonly [id: string, title: Text, explanation: Text]];
}

/** teamReading is the reading topic of a set of words: from a picture to its word, then from a word to its picture. */
export function teamReading(words: readonly TeamWord[], text: TeamTopicText): TopicDef {
  const all = words.map((w) => w.word);
  const toWord: readonly PictureItem[] = words.map((w) => ({
    word: w.word,
    right: w.word,
    wrong: w.near.map(([s]) => s),
    solution: why(w),
    whyNot: whyNot(w),
  }));
  const toPicture: readonly PicturesItem[] = words.map((w) => {
    const others = all
      .filter((o) => o !== w.word)
      .map((o, i) => ({ o, score: (words.find((x) => x.word === o)?.group === w.group ? 500 : 0) + likeness(o, w.word) * 100 - i }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 2)
      .map(({ o }) => o);
    return { word: w.word, pictures: [w.word, ...others], solution: why(w) };
  });
  const [[id1, title1, expl1], [id2, title2, expl2]] = text.points;
  return phonicsTopic({
    id: text.id,
    title: text.title,
    summary: text.summary,
    intro: text.intro,
    prerequisites: text.prerequisites,
    encompasses: text.prerequisites.map((topic) => ({ topic, weight: 0.3 })),
    xp: 10,
    knowledgePoints: [
      point(id1, title1, expl1, pictureChoice(t("Which word names the picture?", "哪个词是这张图片的名称？"), toWord)),
      point(id2, title2, expl2, pictureOptions(t("Which picture shows this word?", "哪张图片表示这个词？"), toPicture)),
    ],
  });
}

/** teamSpelling is the spelling topic of a set of words: the two letters in the gap, then the whole word. */
export function teamSpelling(words: readonly TeamWord[], text: TeamTopicText): TopicDef {
  const lettersOf = [...new Set(words.map((w) => w.group.letters))];
  const gaps: readonly TypedPictureItem[] = words.map((w) => {
    const gap = gapped(w);
    const same = new Set(words.filter((o) => o.group.sound === w.group.sound).map((o) => o.group.letters));
    return {
      word: w.word,
      extra: `**${gap}**`,
      accepted: [w.group.letters],
      wrong: lettersOf.filter((l) => l !== w.group.letters),
      whyNot: (wrong: string) =>
        same.has(wrong)
          ? t(
              `**${wrong}** can spell the same sound, but **${w.word}** is spelled with **${w.group.letters}**; remember the word as it is written.`,
              `**${wrong}** 也能拼出这个音，但 **${w.word}** 要用 **${w.group.letters}** 来拼；要记住这个词的写法。`,
            )
          : gapWhyNot(`**${gap}**`, 2)(wrong),
      solution: t(
        `${picture(w.word).alt.en} Listen to the vowel in **${w.word}**: ${w.group.says.en}.\n\n**Check.** Put **${w.group.letters}** into **${gap}** and read it back—*${parts(w)}* → **${w.word}**, which matches the picture.`,
        `${picture(w.word).alt["zh-CN"]}听一听 **${w.word}** 里的元音：${w.group.says["zh-CN"]}。\n\n**检验。** 把 **${w.group.letters}** 填进 **${gap}** 再读一遍——*${parts(w)}* → **${w.word}**，正好对上图片。`,
      ),
    };
  });
  const whole: readonly TypedPictureItem[] = words.map((w) => ({
    word: w.word,
    accepted: [w.word],
    wrong: w.near.map(([s]) => s),
    whyNot: whyNot(w),
    solution: t(
      `${picture(w.word).alt.en} Say **${w.word}** sound by sound—*${parts(w)}*—and write its vowel with **${w.group.letters}**: **${w.word}**.\n\n**Check.** Read back *${letters(w.word)}*: the two letters of **${w.group.letters}** stand side by side, in that order, and the word names the picture.`,
      `${picture(w.word).alt["zh-CN"]}一个音一个音地说 **${w.word}**——*${parts(w)}*——元音用 **${w.group.letters}** 来写，写成 **${w.word}**。\n\n**检验。** 核对 *${letters(w.word)}*：**${w.group.letters}** 的两个字母挨在一起、顺序不错，这个词正是图片的名称。`,
    ),
  }));
  const [[id1, title1, expl1], [id2, title2, expl2]] = text.points;
  return phonicsTopic({
    id: text.id,
    title: text.title,
    summary: text.summary,
    intro: text.intro,
    prerequisites: text.prerequisites,
    encompasses: text.prerequisites.map((topic) => ({ topic, weight: 0.3 })),
    xp: 10,
    knowledgePoints: [
      point(
        id1,
        title1,
        expl1,
        pictureTyped(t("Type the two letters missing from the word for this picture.", "键入这张图片的词中缺少的两个字母。"), gaps),
      ),
      point(id2, title2, expl2, pictureTyped(t("Type the word for this picture.", "键入这张图片的词。"), whole)),
    ],
  });
}
