// The Gaokao's idiom questions (docs/chinese-curriculum.md §8.5): as the paper asks them, the one right explanation among
// four idioms explained, three of them by what their characters seem to say, and the one sentence among four that uses
// its idiom rightly, the other three misusing theirs. The idioms are the course's own (idiom-data.ts).

import { type Text, type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point } from "@ga/subject-chinese";

import { gaokaoIdiomData } from "./idiom-data.ts";

/** GaokaoIdiom is an idiom of the Gaokao course, with the meaning its characters seem to give and its use and misuse. */
export interface GaokaoIdiom {
  readonly text: string;
  readonly pinyin: string;
  readonly meaning: Text;
  /** misread is the meaning its characters seem to give, in Chinese: the wrong explanation the paper offers. */
  readonly misread: string;
  /** right is a sentence that uses the idiom rightly. */
  readonly right: string;
  /** misused is a sentence that misuses it as its misreading would. */
  readonly misused: string;
  /** why says why the misuse fails. */
  readonly why: Text;
}

/** MIN_IDIOMS is the fewest idioms the course needs: twenty problems each knowledge point. */
const MIN_IDIOMS = 20;

/** parseGaokaoIdioms reads the idiom data, failing on a line that does not hold its idiom in both its sentences. */
export function parseGaokaoIdioms(data: string): readonly GaokaoIdiom[] {
  const idioms = data
    .trim()
    .split("\n")
    .map((line): GaokaoIdiom => {
      const f = line.split(" | ").map((x) => x.trim());
      if (f.length !== 9) throw new Error(`gaokao idioms: ${f[0]} has ${f.length} fields, not 9`);
      const [text, pinyin, zh, en, misread, right, misused, whyZh, whyEn] = f as [string, ...string[]] as readonly string[];
      for (const s of [right!, misused!]) if (!s.includes(text!)) throw new Error(`gaokao idioms: ${s} does not hold ${text}`);
      if (misread === zh) throw new Error(`gaokao idioms: ${text} is misread as its meaning`);
      return {
        text: text!,
        pinyin: pinyin!,
        meaning: t(en!, zh!),
        misread: misread!,
        right: right!,
        misused: misused!,
        why: t(whyEn!, whyZh!),
      };
    });
  if (idioms.length < MIN_IDIOMS) throw new Error(`gaokao idioms: ${idioms.length}, at least ${MIN_IDIOMS} needed`);
  if (new Set(idioms.map((i) => i.text)).size !== idioms.length) throw new Error("gaokao idioms: an idiom twice");
  return idioms;
}

const idioms = parseGaokaoIdioms(gaokaoIdiomData);

/** OTHERS are the offsets of the three idioms offered beside each. */
const OTHERS = [1, 3, 5] as const;

const othersOf = (i: number): readonly GaokaoIdiom[] => OTHERS.map((d) => idioms[(i + d) % idioms.length]!);

/** explained is an option of the first knowledge point: an idiom and an explanation. */
const explained = (text: string, meaning: string): string => `${text}：${meaning}`;

/** byOption finds the idiom of an option of either knowledge point. */
const byOption = new Map(
  idioms.flatMap((i) => [
    [explained(i.text, i.meaning["zh-CN"]), i],
    [explained(i.text, i.misread), i],
    [i.right, i],
    [i.misused, i],
  ]),
);
const idiomOf = (option: string): GaokaoIdiom => {
  const found = byOption.get(option);
  if (!found) throw new Error(`gaokao idioms: no idiom for ${option}`);
  return found;
};

/** meaningItems offer each idiom rightly explained beside three others explained as their characters seem to say. */
const meaningItems: readonly ChoiceItem[] = idioms.map((idiom, i) => [
  "",
  explained(idiom.text, idiom.meaning["zh-CN"]),
  othersOf(i).map((o) => explained(o.text, o.misread)),
]);

/** sentenceItems offer each idiom used rightly beside three sentences that misuse others. */
const sentenceItems: readonly ChoiceItem[] = idioms.map((idiom, i) => ["", idiom.right, othersOf(i).map((o) => o.misused)]);

const meaningWhy = (right: string): Text => {
  const i = idiomOf(right);
  return t(
    `**${i.text}** (${i.pinyin}) means ${i.meaning.en}, as in ${i.right}\n\n**Check.** The other three are explained by what their characters seem to say; put each true meaning back into a sentence and the explanation offered no longer fits.`,
    `“**${i.text}**”（${i.pinyin}）的意思是${i.meaning["zh-CN"]}，如：${i.right}\n\n**检验。** 另外三项都是望文生义，照字面解释；把它们真正的意思放回句子里，所给的解释就对不上了。`,
  );
};

const meaningWhyNot = (wrong: string): Text => {
  const i = idiomOf(wrong);
  return t(
    `${i.text} means ${i.meaning.en}; the option reads its characters instead.`,
    `“${i.text}”的意思是${i.meaning["zh-CN"]}，选项“${i.misread}”是望文生义。`,
  );
};

const sentenceWhy = (right: string): Text => {
  const i = idiomOf(right);
  return t(
    `**${i.text}** (${i.pinyin}) means ${i.meaning.en}, and the sentence asks for just that: ${i.right}\n\n**Check.** For each sentence ask three things: does the meaning fit, does its praise or blame fit, and does it fit what it describes? Only this one passes all three.`,
    `“**${i.text}**”（${i.pinyin}）的意思是${i.meaning["zh-CN"]}，句子要的正是这个意思：${i.right}\n\n**检验。** 每句都问三点：意思对不对，褒贬对不对，适用的对象对不对。只有这一句三点都对。`,
  );
};

const sentenceWhyNot = (wrong: string): Text => {
  const i = idiomOf(wrong);
  return t(`${i.text}: ${i.why.en}.`, `“${i.text}”使用不当：${i.why["zh-CN"]}。`);
};

const [first, second] = [idioms[0]!, idioms[1]!];

/** idiomTopic builds the Gaokao's idiom topic, after the topic it follows. */
export function idiomTopic(after: string): TopicDef {
  return {
    id: "gaokao-idioms",
    title: t("Gaokao: Idioms in Context", "高考：成语辨析"),
    summary: t(
      "Idioms the paper likes because they are misused, none of them taught before, asked as the paper asks: the one right explanation among four, then the one sentence among four that uses its idiom rightly.",
      "试卷常考、容易用错的成语，都是前面没有学过的，按试卷的问法：在四项解释中选出正确的一项，再在四个句子中选出成语使用恰当的一项。",
    ),
    intro: t(
      `The paper chooses idioms that are easy to misuse: read by their characters, given the wrong praise or blame, or used of the wrong thing. **${first.text}** (${first.pinyin}) looks as if it meant something in demand, but it means ${first.meaning.en}: ${first.right} So ${first.misused} misuses it.\n\nThe first knowledge point finds the one right explanation among four, the second the one sentence among four that uses its idiom rightly. The idioms are new here: what is practised is the habit of checking meaning, colour and object.`,
      `试卷选的成语都容易用错：望文生义，褒贬误用，或者用错了对象。“**${first.text}**”（${first.pinyin}）看上去像是很抢手，意思却是${first.meaning["zh-CN"]}：${first.right}所以“${first.misused}”就用错了。\n\n第一个知识点在四项解释中选出正确的一项，第二个在四个句子中选出成语使用恰当的一项。这些成语前面没有学过：练的是核对意思、褒贬和对象的习惯。`,
    ),
    prerequisites: [after],
    encompasses: [],
    xp: 12,
    strand: "words",
    practiceOnly: true,
    knowledgePoints: [
      point(
        "gaokao-idioms-meaning",
        t("The Right Explanation", "成语解释"),
        t(
          `Three of the four explanations read an idiom by its characters. Recall the source or the sense of each one instead, and ask whether the explanation would still fit a sentence that uses it. ${second.text} means ${second.meaning.en}, not what its characters suggest: ${second.right}\n\n> **Watch out.** An explanation that matches every character is the one to doubt: that is just how the paper builds its wrong options.`,
          `四项解释中有三项是照字面解释的。要想起每个成语的出处或含义，再看解释放进用它的句子里还通不通。“${second.text}”的意思是${second.meaning["zh-CN"]}，不是${second.misread}：${second.right}\n\n> **注意。** 每个字都对得上的解释最要警惕：试卷正是这样编错误选项的。`,
        ),
        choiceGenerator(
          t("Which explanation of an idiom is right?", "下列对成语的解释，正确的一项是"),
          meaningItems,
          meaningWhy,
          meaningWhyNot,
        ),
      ),
      point(
        "gaokao-idioms-sentence",
        t("The Right Use", "成语使用"),
        t(
          `Check each sentence three ways: whether the idiom's meaning fits, whether its praise or blame fits, and whether it fits the thing it describes. ${second.misused} fails the first: ${second.why.en}.\n\n> **Watch out.** A misused idiom usually reads smoothly, which is why it is chosen; judge by the idiom's meaning, not by the sound of the sentence.`,
          `每个句子从三方面检查：意思是否对得上，褒贬是否对得上，适用的对象是否对得上。“${second.misused}”第一点就不对：${second.why["zh-CN"]}。\n\n> **注意。** 用错的成语往往读起来很顺口，所以才被选进试题；要按成语的意思判断，不能凭语感。`,
        ),
        choiceGenerator(
          t("Which sentence uses its idiom rightly?", "下列各句中，成语使用恰当的一项是"),
          sentenceItems,
          sentenceWhy,
          sentenceWhyNot,
        ),
      ),
    ],
  };
}
