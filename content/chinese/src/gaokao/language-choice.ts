// The Gaokao's use of language checked by choices (docs/chinese-curriculum.md §8.5): the one sentence without a fault
// among four whose faults are easy to miss, and the device a sentence uses among four it may be taken for. The sentences
// are the course's own (language-choice-data.ts).

import { type Text, type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point } from "@ga/subject-chinese";

import { gaokaoDeviceData, gaokaoFaultyData } from "./language-choice-data.ts";

/** FAULTS are the kinds of fault the paper names. */
const FAULTS = ["语序不当", "搭配不当", "成分残缺", "成分赘余", "结构混乱", "表意不明", "不合逻辑"] as const;

/** DEVICES are the rhetorical devices the senior course names. */
const DEVICES = new Set("比喻 拟人 夸张 排比 对偶 借代 通感 互文 双关 反语 移就 衬托 对比 设问 反问 反复 顶真 引用".split(" "));

/** MIN_ITEMS is the fewest sentences each knowledge point needs. */
const MIN_ITEMS = 20;

/** GaokaoFaulty is a faulty sentence, the sentence mended, and what is wrong. */
export interface GaokaoFaulty {
  readonly kind: (typeof FAULTS)[number];
  readonly faulty: string;
  readonly mended: string;
  readonly fault: Text;
}

/** GaokaoDevice is a sentence, the device it uses, three it may be taken for, and why. */
export interface GaokaoDevice {
  readonly sentence: string;
  readonly device: string;
  readonly others: readonly string[];
  readonly why: Text;
}

const fields = (line: string, n: number, name: string): readonly string[] => {
  const f = line.split(" | ").map((x) => x.trim());
  if (f.length !== n) throw new Error(`gaokao ${name}: ${f[0]} has ${f.length} fields, not ${n}`);
  return f;
};

const lines = (data: string): readonly string[] => data.trim().split("\n");

/** parseGaokaoFaulty reads the faulty sentences, failing on an unknown kind or a mended sentence the same as the faulty. */
export function parseGaokaoFaulty(data: string): readonly GaokaoFaulty[] {
  const items = lines(data).map((line): GaokaoFaulty => {
    const [kind, faulty, mended, zh, en] = fields(line, 5, "faulty") as readonly [string, string, string, string, string];
    if (!(FAULTS as readonly string[]).includes(kind)) throw new Error(`gaokao faulty: unknown kind ${kind}`);
    if (faulty === mended) throw new Error(`gaokao faulty: ${faulty} is not mended`);
    return { kind: kind as GaokaoFaulty["kind"], faulty, mended, fault: t(en, zh) };
  });
  if (items.length < MIN_ITEMS) throw new Error(`gaokao faulty: ${items.length}, at least ${MIN_ITEMS} needed`);
  const all = items.flatMap((i) => [i.faulty, i.mended]);
  if (new Set(all).size !== all.length) throw new Error("gaokao faulty: a sentence twice");
  return items;
}

/** parseGaokaoDevices reads the device sentences, failing on an unknown device or one offered against itself. */
export function parseGaokaoDevices(data: string): readonly GaokaoDevice[] {
  const items = lines(data).map((line): GaokaoDevice => {
    const [sentence, device, others, zh, en] = fields(line, 5, "devices") as readonly [string, string, string, string, string];
    const wrong = others.split(" ");
    for (const d of [device, ...wrong]) if (!DEVICES.has(d)) throw new Error(`gaokao devices: unknown device ${d}`);
    if (wrong.length !== 3 || new Set([device, ...wrong]).size !== 4) throw new Error(`gaokao devices: the options of ${sentence}`);
    return { sentence, device, others: wrong, why: t(en, zh) };
  });
  if (items.length < MIN_ITEMS) throw new Error(`gaokao devices: ${items.length}, at least ${MIN_ITEMS} needed`);
  if (new Set(items.map((i) => i.sentence)).size !== items.length) throw new Error("gaokao devices: a sentence twice");
  return items;
}

const faulty = parseGaokaoFaulty(gaokaoFaultyData);
const devices = parseGaokaoDevices(gaokaoDeviceData);

/** OTHERS are the offsets of the three faulty sentences offered beside each mended one. */
const OTHERS = [1, 2, 3] as const;

/** soundItems offer each mended sentence among three faulty sentences of other items. */
const soundItems: readonly ChoiceItem[] = faulty.map((item, i) => [
  "",
  item.mended,
  OTHERS.map((d) => faulty[(i + d) % faulty.length]!.faulty),
]);

const bySentence = new Map(faulty.flatMap((i) => [[i.faulty, i] as const, [i.mended, i] as const]));
const faultyOf = (s: string): GaokaoFaulty => {
  const found = bySentence.get(s);
  if (!found) throw new Error(`gaokao faulty: no item for ${s}`);
  return found;
};

const soundWhy = (right: string): Text => {
  const i = faultyOf(right);
  return t(
    `**Step 1: find each sentence's main parts.** Then ask whether they fit, whether anything is missing or extra, whether the order and the logic hold, and whether it means one thing only.\n\n**Step 2: find the one that passes.** ${right} passes every test.\n\n**Check.** Its faulty form, ${i.faulty}, fails because ${i.fault.en}; this sentence mends just that and brings no fault of its own.`,
    `**第一步：逐句找主干。**再看搭配是否得当，成分是否残缺或多余，语序和逻辑是否正确，意思是否只有一种理解。\n\n**第二步：找出没有语病的一项。**“${right}”各方面都没有问题。\n\n**检验。** 它的病句形式“${i.faulty}”${i.kind}：${i.fault["zh-CN"]}。这一句正好改掉了这个毛病，也没有带来新的毛病。`,
  );
};

const soundWhyNot = (wrong: string): Text => {
  const i = faultyOf(wrong);
  return t(`${wrong} is faulty: ${i.fault.en}.`, `“${wrong}”${i.kind}：${i.fault["zh-CN"]}。`);
};

/** deviceItems offer each sentence's device among three it may be taken for. */
const deviceItems: readonly ChoiceItem[] = devices.map((d) => [d.sentence, d.device, d.others]);

const byDevice = new Map(devices.map((d) => [d.sentence, d]));
const deviceOf = (s: string): GaokaoDevice => {
  const found = byDevice.get(s);
  if (!found) throw new Error(`gaokao devices: no item for ${s}`);
  return found;
};

const deviceWhy = (right: string, shown: string): Text => {
  const d = deviceOf(shown);
  return t(
    `**${right}**: ${d.why.en}.\n\n**Check.** Name the device by what the sentence does, not by a word it holds: put the sentence's work in a phrase, and it is what ${right} does.`,
    `**${right}**：${d.why["zh-CN"]}。\n\n**检验。** 按句子实际的作用判断，不能只看某个词：说出这一句在做什么，正是“${right}”的作用。`,
  );
};

const deviceWhyNot = (wrong: string, right: string): Text =>
  t(`Not ${wrong}: the sentence's work is that of ${right}.`, `不是${wrong}：这一句的作用是${right}。`);

const [example, trap] = [faulty[0]!, devices[0]!];

/** languageChoiceTopic builds the Gaokao's use of language checked by choices, after the topics it follows. */
export function languageChoiceTopic(after: readonly string[]): TopicDef {
  return {
    id: "gaokao-language",
    title: t("Gaokao: Use of Language", "高考：语言文字运用"),
    summary: t(
      "Faulty sentences and rhetorical devices at the level of the paper, none of them taught before: the one sentence without a fault among four whose faults are easy to miss, then the device a sentence uses among four it may be taken for.",
      "试卷水平的病句和修辞手法，都是前面没有学过的：在四个不易看出毛病的句子中选出没有语病的一项，再在四个容易混淆的修辞手法中判断句子用了哪一种。",
    ),
    intro: t(
      `The use of language on the paper asks two things here, and its sentences are long and its faults small. First, among four sentences, the one without a fault: ${example.faulty} reads smoothly, yet ${example.fault.en}. Second, the device a sentence uses, among four it may be taken for: ${trap.sentence} is ${trap.device}, since ${trap.why.en}.\n\nThe first knowledge point finds the sentence without a fault, the second names a sentence's device.`,
      `试卷的语言文字运用在这里考两件事，句子长，毛病小。一是在四个句子中选出没有语病的一项：“${example.faulty}”读起来很顺，可是${example.fault["zh-CN"]}。二是在四个容易混淆的修辞手法中判断句子用了哪一种：“${trap.sentence}”是${trap.device}，因为${trap.why["zh-CN"]}。\n\n第一个知识点选出没有语病的句子，第二个判断句子的修辞手法。`,
    ),
    prerequisites: [...after],
    encompasses: [],
    xp: 12,
    strand: "grammar",
    practiceOnly: true,
    knowledgePoints: [
      point(
        "gaokao-language-sound",
        t("The Sentence Without a Fault", "没有语病的一项"),
        t(
          "Check each sentence for the seven kinds of fault: a wrong word order, a mismatch of parts, a part missing, a part extra, a mixed structure, a meaning unclear, or a lapse of logic. Find the main parts first, subject, verb and object, and see whether they fit; then look at what each modifier qualifies, and count the negatives.\n\n> **Watch out.** The faults of the paper hide in long sentences: a verb that fits the nearer of two objects but not the farther, a 由于 or 通过 that swallows the subject, 能否 on one side and a single outcome on the other. A sentence that reads smoothly can still be faulty.",
          "逐句检查七类语病：语序不当、搭配不当、成分残缺、成分赘余、结构混乱、表意不明、不合逻辑。先找主干，即主语、谓语和宾语，看能否搭配；再看每个修饰语修饰的是什么；遇到否定词要数清。\n\n> **注意。** 试卷的语病藏在长句里：一个动词只能配两个宾语中近的那个，“由于”“通过”吞掉了主语，前面说“能否”后面只说一面。读起来顺口的句子也可能有语病。",
        ),
        choiceGenerator(t("Which sentence has no fault?", "下列各句中，没有语病的一项是"), soundItems, soundWhy, soundWhyNot),
      ),
      point(
        "gaokao-language-rhetoric",
        t("Rhetorical Devices", "修辞手法"),
        t(
          "Name a device by what the sentence does, not by a word it holds. The paper offers the device a quick reading would choose: a part that stands for the whole is 借代, not 比喻; one sense described in the terms of another is 通感; two halves that complete each other are 互文, not 对偶; a word in quotation marks meaning its opposite is 反语.\n\n> **Watch out.** A sentence may hold more than one device; the question asks which it uses, so choose the one the sentence is built on, and check that each option you reject is truly absent or only incidental.",
          "按句子实际的作用判断修辞手法，不能只看某个词。试卷给出的选项，往往是粗读时容易选的：用部分代整体是借代，不是比喻；用一种感觉写另一种感觉是通感；上下文互相补充是互文，不是对偶；加引号的词表示相反的意思是反语。\n\n> **注意。** 一个句子可能不止用了一种修辞；题目问的是用了哪一种，要选句子主要依靠的那一种，并确认排除的选项确实没有用到，或者只是附带。",
        ),
        choiceGenerator(
          t("Which rhetorical device does this sentence use?", "下列句子使用的修辞手法是"),
          deviceItems,
          deviceWhy,
          deviceWhyNot,
        ),
      ),
    ],
  };
}
