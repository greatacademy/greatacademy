// The Gaokao course (docs/chinese-curriculum.md §8.5): practice for the Chinese paper of the university entrance
// examination over the two senior courses. It holds their units and exam topics of its own, all practice-only,
// that mix what grades 7 to 11 teach, as the paper does: idioms in context, lines of recited texts from a description of
// their meaning, the words of classical Chinese, the use of language, with sentences written and judged by a model, and the reading of modern texts, informational and literary, and of classical poems.

import { type CourseDef, type Text, type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point, type TypedItem, typed, typedGenerator, zhQuote } from "@ga/subject-chinese";
import { seniorClassicalDrills } from "../classical/senior-drills.ts";
import { drillData } from "../grammar/drill-data.ts";
import { faultyData } from "../grammar/faulty-data.ts";
import { examChoice, examGroup } from "../hsk/exam.ts";
import { idiomsByGrade } from "../idioms/index.ts";
import { recitedPoems } from "../recitation/index.ts";
import { type Line, type Poem, stop } from "../recitation/poems.ts";
import { gaokaoEssayTopic } from "../writing/later.ts";
import { juniorClassical, seniorClassical } from "./classical.ts";
import { idiomTopic } from "./idioms.ts";
import { informationalPassages } from "./informational-data.ts";
import { languageWritingTopic } from "./language.ts";
import { languageChoiceTopic } from "./language-choice.ts";
import { literaryPassages } from "./literary-data.ts";
import { informationalSpec, literarySpec, modernTopics, poetrySpec } from "./modern.ts";
import { poetryPassages } from "./poetry-data.ts";

/** FROM is the first grade the paper draws on. */
const FROM = 7;

/** interleave takes one item of each list in turn, so that consecutive seeds come from different lists. */
function interleave<T>(lists: readonly (readonly T[])[]): readonly T[] {
  const out: T[] = [];
  const longest = Math.max(...lists.map((b) => b.length));
  for (let i = 0; i < longest; i++) for (const b of lists) if (i < b.length) out.push(b[i]!);
  return out;
}

const poems: readonly (readonly Poem[])[] = [...new Set(recitedPoems.filter((p) => p.grade >= FROM).map((p) => p.grade))].map((g) =>
  recitedPoems.filter((p) => p.grade === g).map((p) => p.poem),
);

/** INNER are the marks a line may hold within it, left out when a learner types the line without them. */
const INNER = /[，。？！；、：“”‘’]/gu;

/** lineItems give the meaning of each line of the recited texts of grades 7 to 11, without the text, among four lines of other texts. */
function lineItems(): readonly ChoiceItem[] {
  const all = poems.flat();
  return interleave(
    all.map((poem, k) =>
      poem.lines.map((line, i): ChoiceItem => {
        const wrong = [1, 2, 3].map((d) => {
          const other = all[(k + d * 7) % all.length]!;
          return other.lines[(i + d) % other.lines.length]!.text;
        });
        if (new Set([line.text, ...wrong]).size !== 4) throw new Error(`gaokao: the lines offered against ${line.text}`);
        return [line.meaning, line.text, wrong];
      }),
    ),
  );
}

/** writtenItems ask for each line of the recited texts of grades 7 to 11 by its text's title and its meaning. */
function writtenItems(): readonly TypedItem[] {
  return interleave(
    poems.flat().map((poem) =>
      poem.lines.map((line, i) => {
        const title = poem.title["zh-CN"];
        const neighbour = poem.lines[i === 0 ? 1 : i - 1]!.text;
        const miswritten = line.miswritten.map(([r, w]) => line.text.replace(r, w));
        return typed(
          `${poem.author["zh-CN"]}《${title}》中，写${zhQuote(line.meaning)}的一句是什么？`,
          [...new Set([line.text, line.text + line.mark, line.text.replace(INNER, "")])],
          [neighbour, ...miswritten],
        );
      }),
    ),
  );
}

const lineSource = new Map(poems.flat().flatMap((p) => p.lines.map((l) => [l.text, { poem: p, line: l }] as const)));

/** sourceOf finds where a line comes from. */
function sourceOf(text: string): { poem: Poem; line: Line; next: Line | undefined } {
  const source = lineSource.get(text);
  if (!source) throw new Error(`gaokao: no source for ${text}`);
  const i = source.poem.lines.indexOf(source.line);
  return { ...source, next: source.poem.lines[i + 1] ?? source.poem.lines[i - 1] };
}

/** named names a line's text by its author and title, in Chinese. */
const named = (poem: Poem): string => `${poem.author["zh-CN"]}《${poem.title["zh-CN"]}》`;

/** namedEn names it in English. */
const namedEn = (poem: Poem): string => `"${poem.title.en}" (${poem.title["zh-CN"]}) by ${poem.author.en}`;

/** together reads a line with its neighbour, in the text's order. */
function together(poem: Poem, line: Line, next: Line | undefined): string {
  if (!next) return line.shown;
  return poem.lines.indexOf(next) > poem.lines.indexOf(line) ? `${line.shown}${next.shown}` : `${next.shown}${line.shown}`;
}

/** carefulOf says which characters of a line are not to be written as which, in Chinese and in English. */
const carefulOf = (line: Line): Text =>
  line.miswritten.length === 0
    ? t("Mind that every character is the one in the text.", "留心每个字都和原文一样。")
    : t(
        `Mind the characters: ${line.miswritten.map(([r, w]) => `${r}, not ${w}`).join("; ")}.`,
        `书写时，${line.miswritten.map(([r, w]) => `“${r}”不要写成“${w}”`).join("，")}。`,
      );

const [introPoem, choosePoem, writePoem] = [0, 1, 2].map((k) => {
  const poem = poems.flat()[k];
  if (!poem) throw new Error("gaokao: too few recited texts");
  return poem;
}) as [Poem, Poem, Poem];

const introLine = introPoem.lines[0]!;
/** recitationIntro says what the paper's description task asks and how it is worked. */
const recitationIntro = t(
  `The Gaokao paper does not ask for the line after a given one. It describes what a line says, a picture or an idea, and asks for the line itself: in ${namedEn(introPoem)}, the line that says "${introLine.meaning}" is ${introLine.text}.\n\nSo a line has to be known by its meaning, and across all the texts recited in grades 7 to 11, not one text at a time. Work it in two steps: from the description, find the text and the line; then write the line with every character right, since a line with one wrong character gets no mark. The two knowledge points practise these steps: first choosing the line among lines of several texts, then writing it given the title.`,
  `高考的默写题不是给上句写下句，而是描述一句话写了什么，一个画面或一个道理，让你写出这一句。比如${named(introPoem)}中，写${zhQuote(introLine.meaning)}的一句是“${introLine.text}”。\n\n所以每一句都要按意思记住，而且是七至十一年级的全部背诵篇目放在一起，不是一篇一篇分开。做的时候分两步：先从描述想到篇目和句子，再一字不错地写出来，因为错一个字这一句就不得分。下面两个知识点依次练这两步：先在几篇的句子里选出这一句，再给出篇名写出来。`,
);

const chooseLine = choosePoem.lines[1] ?? choosePoem.lines[0]!;
/** chooseExplanation teaches finding a line among several texts by its meaning. */
const chooseExplanation = t(
  `A description of meaning names a picture or an idea. Think first which text it comes from, then which of its lines says it as a whole.\n\nFor example, "${chooseLine.meaning}" describes ${chooseLine.text}, from ${namedEn(choosePoem)}. Read the line and its meaning side by side: what the line says is exactly what the description says.\n\n> **Watch out.** The other options are real lines of other recited texts, and may share a word or a picture with the description. Match the whole line, not one word of it.`,
  `意思的描述说的是一个画面或一个道理。先想它出自哪篇，再想其中哪一句整句说的正是这件事。\n\n比如${zhQuote(chooseLine.meaning)}，写的是${named(choosePoem)}中的“${chooseLine.text}”。把句子和意思对着读：句子写的，正是描述说的。\n\n> **注意。** 其他选项也是背诵篇目里的真句子，可能有一个词、一个景物和描述相同。要整句对上，不能只对上一个词。`,
);

/** chooseWhy works the choice of a line by its meaning. */
const chooseWhy = (right: string, shown: string): Text => {
  const { poem, line, next } = sourceOf(right);
  return t(
    `**Step 1: find the text.** The description "${shown}" is a picture of ${namedEn(poem)}.\n\n**Step 2: find the line.** In that text, the line that says it is ${right}.\n\n**Check.** Read it with the line it goes with: ${together(poem, line, next)} It fits the text, and as a whole it says what the description says.`,
    `**第一步：想出篇目。**描述${zhQuote(shown)}写的是${named(poem)}里的情景。\n\n**第二步：找出句子。**这一篇中，整句写这件事的是“${right}”。\n\n**检验。** 和相连的一句合起来读：${zhQuote(together(poem, line, next))}放回原文通顺，整句说的正是描述的意思。`,
  );
};

/** chooseWhyNot says where a wrong line comes from and what it says instead. */
const chooseWhyNot = (wrong: string): Text => {
  const { poem, line } = sourceOf(wrong);
  return t(`${wrong} is from ${namedEn(poem)}; it says: ${line.meaning}.`, `“${wrong}”出自${named(poem)}，写的是：${stop(line.meaning)}`);
};

const writeLine = writePoem.lines.find((l) => l.miswritten.length > 0) ?? writePoem.lines[0]!;
const [writeRight, writeWrong] = writeLine.miswritten[0] ?? ["", ""];
/** writeExplanation teaches writing a line from its title and meaning. */
const writeExplanation = t(
  `The title narrows the search to one text; the meaning picks the line in it. Then write it in characters, with no character miswritten: the paper gives no mark to a line with one wrong character.\n\nFor example, the line of ${namedEn(writePoem)} that says "${writeLine.meaning}" is ${writeLine.text}.${writeRight ? ` Its ${writeRight} is often written as ${writeWrong}, which sounds or looks like it but does not fit the meaning.` : ""}\n\n> **Watch out.** Write the line the description asks for, not the one next to it; and think of what each character means in the line, since a wrong character that sounds the same reads aloud with no fault.`,
  `篇名把范围缩到一篇，意思再从这一篇里挑出一句。然后用汉字写出来，一个字都不能错：试卷上错一个字，这一句就不得分。\n\n比如${named(writePoem)}中，写${zhQuote(writeLine.meaning)}的一句是“${writeLine.text}”。${writeRight ? `句中的“${writeRight}”常被写成“${writeWrong}”，音近或形近，意思却对不上。` : ""}\n\n> **注意。** 要写描述说的那一句，不是它旁边的一句；还要想一想每个字在句中的意思，音同的错字读起来是听不出来的。`,
);

/** writeWhy works the writing of a line from its title and meaning. */
const writeWhy = (right: string): Text => {
  const { poem, line, next } = sourceOf(right);
  const mind = carefulOf(line);
  return t(
    `**Step 1: recall it by its meaning.** In ${namedEn(poem)}, the line that says "${line.meaning}" is this one.\n\n**Step 2: write the line.** ${right}. ${mind.en}\n\n**Check.** Read it with the line it goes with: ${together(poem, line, next)} The two run on in meaning, and every character is the one in the text.`,
    `**第一步：从意思想起。**${named(poem)}中，写${zhQuote(line.meaning)}的就是这一句。\n\n**第二步：写出这一句。**“${right}”。${mind["zh-CN"]}\n\n**检验。** 和相连的一句合起来读：${zhQuote(together(poem, line, next))}前后意思接得上，每个字也都和原文一样。`,
  );
};

const lastOf = (ids: readonly string[]): string => {
  const id = ids.at(-1);
  if (!id) throw new Error("gaokao: nothing to follow");
  return id;
};

const lastIdioms = lastOf(idiomsByGrade.flatMap((g) => g.batches.map((b) => b.topic.id)));
const lastPoem = lastOf(recitedPoems.map((p) => p.topic.id));
const lastDrill = lastOf(seniorClassicalDrills.map((d) => d.id));

const lastFaulty = lastOf(faultyData.map((d) => d.id));
const lastRhetoric = lastOf(drillData.rhetoric.map((d) => d.id));

/** languageTopic is the use of language of the paper beyond idioms, after the last faulty-sentence and rhetoric topics. */
const languageTopic = languageChoiceTopic([lastFaulty, lastRhetoric]);

/** modernReading are the topics of the reading of modern texts and classical poems: informational, literary, then poems, each with its short answers. */
const modernReading = [
  ...modernTopics(informationalSpec([lastIdioms], informationalPassages)),
  ...modernTopics(literarySpec([lastIdioms], literaryPassages)),
  ...modernTopics(poetrySpec([lastPoem], poetryPassages)),
];

/** gaokaoTopics are the exam topics of the Gaokao course, all practice-only. */
export const gaokaoTopics: readonly TopicDef[] = [
  idiomTopic(lastIdioms),
  {
    id: "gaokao-recitation",
    title: t("Gaokao: Lines from Their Meaning", "高考：情景式默写"),
    summary: t(
      "The lines of the recited texts of grades 7 to 11 mixed, found from a description of their meaning: first chosen without the title, then written with it.",
      "七至十一年级背诵篇目的句子混在一起，按意思的描述找句子：先不给篇名选出来，再给出篇名写出来。",
    ),
    intro: recitationIntro,
    prerequisites: [lastPoem],
    encompasses: [],
    xp: 12,
    strand: "recitation",
    practiceOnly: true,
    knowledgePoints: [
      point(
        "gaokao-recitation-choose",
        t("Choosing the Line", "选出句子"),
        chooseExplanation,
        choiceGenerator(t("Which line has this meaning?", "哪一句写的是这个意思？"), lineItems(), chooseWhy, chooseWhyNot),
      ),
      point(
        "gaokao-recitation-write",
        t("Writing the Line", "写出句子"),
        writeExplanation,
        typedGenerator("hanzi", t("Write the line.", "写出这一句。"), writtenItems(), writeWhy),
      ),
    ],
  },
  {
    id: "gaokao-classical-words",
    title: t("Gaokao: Words of Classical Chinese", "高考：文言字词"),
    summary: t(
      "Content and function words of classical Chinese in sentences not met before: the meaning or use of a character among four options, first in fables and anecdotes, then in the histories the paper draws its passage from.",
      "前面没有读过的句子里的文言实词和虚词：在四个选项中选出一个字在句中的意思或用法，先是寓言和轶事，再是试卷选文常出自的史书。",
    ),
    intro: t(
      "The paper asks about classical words in its passage of classical prose, a passage the learner has not read: what it tests is whether the method of the drills has become a habit. The sentences here are new, from fables, anecdotes and the histories, and nothing marks whether a character is a content word or a function word.\n\nTake 有一人欲依附，歆辄难之 (辄). 辄 stands before the verb 难, so it says how Hua Xin objects: at once, 就、立即. Put back, 华歆立即表示为难 reads smoothly, while 总是, the meaning the word has in most texts, does not fit one man's single request. Each item asks the same two questions: what the character does in its sentence, and whether the whole sentence, put back into modern Chinese, then says something sensible.",
      "高考在文言文阅读里考文言字词，选文是没有读过的：考的是练习中的方法有没有变成习惯。这里的句子都是新的，出自寓言、轶事和史书，也不标明一个字是实词还是虚词。\n\n比如“有一人欲依附，歆辄难之”（辄）。“辄”在动词“难”前面，说的是华歆怎样表示为难：立即，就。代回去，“华歆立即表示为难”，句子通顺；“辄”在许多文章里是“总是”，可这里只是一个人一次请求，“总是”讲不通。每道题都问同样两个问题：这个字在句中起什么作用；把整句译回现代汉语，意思讲不讲得通。",
    ),
    prerequisites: [lastDrill],
    encompasses: [],
    xp: 12,
    strand: "classical",
    practiceOnly: true,
    knowledgePoints: [
      point(
        "gaokao-classical-words-junior",
        t("Fables and Anecdotes", "寓言和轶事"),
        t(
          "These sentences come from fables and anecdotes, at the level of the texts before senior school, but none of them has been read before: a content word's meaning and a function word's usage come in any order, so first ask which the question wants, then work it as the drills did. Take 人有卖骏马者，比三旦立市 (比): it stands before 三旦, three mornings, so it says how the mornings come: one after another, 接连; put back, 接连三个早晨站在集市上 reads smoothly.\n\n> **Watch out.** The options mix meanings and usages, and one of them is usually the character's meaning in a word of today, as 比较 for 比. Choose by putting each back into the whole sentence, not by which looks familiar.",
          "这些句子出自寓言和轶事，程度和高中以前的篇目相当，但都没有读过：实词的意思和虚词的用法顺序不定，所以先看题目问的是哪一种，再像练习时那样去做。比如“人有卖骏马者，比三旦立市”（比）：“比”在“三旦”前面，说的是三个早晨怎样到来：一个接一个，是接连；代回去，“接连三个早晨站在集市上”，句子通顺。\n\n> **注意。** 选项里有意思也有用法，其中往往有一个是这个字在今天的词语里的意思，比如把“比”当作“比较”。要把每个选项代回整句来选，不能看哪个眼熟。",
        ),
        examChoice(t("What is the character in brackets here?", "括号里的字在句中是什么意思或用法？"), juniorClassical),
      ),
      point(
        "gaokao-classical-words-senior",
        t("The Histories", "史书"),
        t(
          "The paper's passage is a life from the histories, and a character there often has several meanings and uses. Check each against its place in the sentence: what comes before and after it, and whether it acts as a noun, a verb or a function word. Take 泣而辞母，去之应天府 (去): after 去 comes 之应天府, going to Yingtian, so 去 is what he does to his home, 离开, and the going is said by 之.\n\n> **Watch out.** A word of the histories is seldom what it is in modern Chinese: 去 is not 前往 here, nor 谢 always 感谢. Decide by where the word stands, never by the modern word it resembles.",
          "试卷的选文是史书里的人物传记，其中一个字常有好几个意思和用法。拿每一个放回句子里检查：看它前后是什么，它在句中作名词、动词还是虚词。比如“泣而辞母，去之应天府”（去）：“去”后面是“之应天府”，到应天府去，前往已经由“之”说出，所以“去”是离开家，是离开。\n\n> **注意。** 史书里的字，很少是它在现代汉语里的意思：这里的“去”不是“前往”，“谢”也不都是“感谢”。要看这个字在句中的位置来判断，不能看它像今天的哪个词。",
        ),
        examChoice(t("What is the character in brackets here?", "括号里的字在句中是什么意思或用法？"), seniorClassical),
      ),
    ],
  },
  languageTopic,
  languageWritingTopic(languageTopic.id),
  ...modernReading,
  gaokaoEssayTopic,
];

/** gaokaoCourse is the Gaokao course over the two senior courses. */
export function gaokaoCourse(required: CourseDef, selective: CourseDef): CourseDef {
  return {
    id: "chinese-gaokao",
    title: t("Gaokao Chinese", "高考语文"),
    description: t(
      "Practice for the Chinese paper of China's university entrance examination, whose basis is level 4 of the senior standard's academic quality: the units of the required and selective required courses, then idioms in context, lines of recited texts from their meaning, the words of classical Chinese, faulty sentences and rhetorical devices, gaps filled and sentences rewritten, judged by a model, at the level of the paper and on items no lower course asks, the reading of informational and literary texts and of classical poems, with short answers judged by a model, and the essay, also judged. It teaches nothing new: its own topics start with practice. In Chinese.",
      "高考语文的练习，依据高中课标学业质量水平 4：必修和选择性必修课程的单元，然后是成语辨析、情景式默写、文言字词、病句和修辞手法、由 AI 评判的语段补写和句子改写，达到试卷水平，题目都没有在更低的课程中出现过，信息类和文学类文本阅读以及古代诗歌阅读（简答由 AI 评判），以及同样由 AI 评判的作文。本课程不教新知识：它自己的主题一开始就是练习。用中文讲解。",
    ),
    group: examGroup,
    explanationLocale: "zh-CN",
    buildsOn: [...(required.buildsOn ?? [])],
    units: [
      ...required.units,
      ...selective.units,
      {
        title: t("Exam Practice", "考试练习"),
        modules: [{ title: t("Gaokao", "高考"), topics: gaokaoTopics.map((x) => x.id) }],
      },
    ],
  };
}
