// The tones of words (docs/chinese-curriculum.md §8.3): the neutral tone, light and short, and the tone pairs of words of
// two syllables. Each topic plays a word, asks for its pinyin among spellings that change one tone, then has the learner
// type the pinyin of a word heard, as pinyinChecker accepts it.

import { type Generator, type Problem, type Rng, same, type Text, type TopicDef, t } from "@ga/content";
import { joinPinyin, PINYIN_HINT, point, zhQuote } from "@ga/subject-chinese";

import { heard } from "../audio.ts";
import { mark, parseSyllable } from "./syllables.ts";
import { PITCH_EN, PITCH_ZH, TONE_EN, TONE_ZH } from "./teach.ts";

/** Word is a word of the topics: its characters, its syllables as said, and its meaning. */
interface Word {
  readonly word: string;
  readonly syllables: readonly string[];
  readonly meaning: Text;
}

/** words reads lines of "word | syllables | meaning in English | meaning in Chinese". */
function words(data: string): readonly Word[] {
  return data
    .trim()
    .split("\n")
    .map((line) => {
      const [word, syllables, en, zh] = line.split("|").map((x) => x.trim());
      if (!word || !syllables || !en || !zh) throw new Error(`pinyin words: ${line}`);
      return { word, syllables: syllables.split(" "), meaning: t(en, zh) };
    });
}

/** NEUTRAL are common words whose last syllable is said in the neutral tone. */
const NEUTRAL = words(`
妈妈 | mā ma | mother | 母亲
爸爸 | bà ba | father | 父亲
哥哥 | gē ge | elder brother | 比自己大的男孩子
姐姐 | jiě jie | elder sister | 比自己大的女孩子
东西 | dōng xi | thing | 物品
朋友 | péng you | friend | 交好的人
衣服 | yī fu | clothes | 穿在身上的东西
名字 | míng zi | name | 一个人叫什么
桌子 | zhuō zi | table | 吃饭写字用的家具
孩子 | hái zi | child | 小孩儿
时候 | shí hou | time, moment | 某一个时间
喜欢 | xǐ huan | to like | 对人或事物有好感
认识 | rèn shi | to know someone | 见过，知道是谁
谢谢 | xiè xie | thank you | 感谢别人
休息 | xiū xi | to rest | 停下来歇一歇
意思 | yì si | meaning | 话里要说的内容
我们 | wǒ men | we | 说话的人和别的人
什么 | shén me | what | 问事物
晚上 | wǎn shang | evening | 天黑以后
告诉 | gào su | to tell | 把事情说给别人听
`);

/** PAIRS are common words of two syllables, two of each pair of tones; a third tone before a third is left to its own topic. */
const PAIRS = words(`
飞机 | fēi jī | plane | 天上飞的交通工具
今天 | jīn tiān | today | 现在这一天
公园 | gōng yuán | park | 供人游玩的地方
欢迎 | huān yíng | welcome | 高兴地迎接
铅笔 | qiān bǐ | pencil | 用来写字的笔
身体 | shēn tǐ | body | 人的整个身子
车站 | chē zhàn | station | 车停下来上下客的地方
音乐 | yīn yuè | music | 唱的或奏的曲子
明天 | míng tiān | tomorrow | 今天的下一天
房间 | fáng jiān | room | 房子里的一间
学习 | xué xí | to study | 读书，学本领
银行 | yín háng | bank | 存钱取钱的地方
牛奶 | niú nǎi | milk | 牛的奶
苹果 | píng guǒ | apple | 一种水果
学校 | xué xiào | school | 上学的地方
同事 | tóng shì | colleague | 一起工作的人
老师 | lǎo shī | teacher | 教学生的人
每天 | měi tiān | every day | 天天
旅游 | lǚ yóu | to travel | 到外地去游玩
每年 | měi nián | every year | 年年
考试 | kǎo shì | exam | 检查学得怎么样
米饭 | mǐ fàn | cooked rice | 用米做的饭
汽车 | qì chē | car | 路上开的车
面包 | miàn bāo | bread | 用面粉烤成的食物
问题 | wèn tí | question | 要回答的话
大学 | dà xué | university | 中学以后上的学校
电脑 | diàn nǎo | computer | 用来上网、打字的机器
下雨 | xià yǔ | to rain | 天上落下雨来
再见 | zài jiàn | goodbye | 分别时说的话
电视 | diàn shì | television | 看节目用的机器
`);

/** toneOf is the tone of a syllable, 0 for the neutral tone. */
const toneOf = (s: string): number => parseSyllable(s)?.tone ?? 0;

/** plainOf is a syllable without its tone. */
const plainOf = (s: string): string => parseSyllable(s)?.plain ?? s;

/** toned gives a syllable in a tone, 0 for the neutral tone. */
const toned = (s: string, tone: number): string => (tone === 0 ? plainOf(s) : mark(plainOf(s), tone));

/** toneName names a tone, 0 for the neutral tone. */
const toneName = (tone: number): Text =>
  tone === 0 ? t("the neutral tone", "轻声") : t(`the ${TONE_EN[tone - 1]} tone`, TONE_ZH[tone - 1]!);

/** Changed is a spelling of a word with one syllable's tone changed. */
interface Changed {
  readonly text: string;
  readonly at: number;
  readonly tone: number;
}

/** changed are spellings of a word with the tone of one syllable changed, the syllables taking turns. */
function changed(w: Word): readonly Changed[] {
  const each = w.syllables.map((s, at) =>
    [1, 2, 3, 4, 0]
      .filter((k) => k !== toneOf(s))
      .map((tone) => ({ text: joinPinyin(w.syllables.map((x, j) => (j === at ? toned(x, tone) : x))), at, tone })),
  );
  return [0, 1, 2, 3, 4].flatMap((r) => each.map((l) => l[r]).filter((c): c is Changed => c !== undefined));
}

/** pairName names the tones of a word: "the first and the fourth tone". */
function pairName(w: Word): Text {
  const [a, b] = w.syllables.map((s) => toneName(toneOf(s)));
  return t(`${a!.en}, then ${b!.en}`, `${a!["zh-CN"]}加${b!["zh-CN"]}`);
}

/** whyNot says what a changed spelling changes. */
function whyNot(w: Word, c: Changed): Text {
  const s = w.syllables[c.at]!;
  const char = [...w.word][c.at]!;
  return t(
    `${c.text} gives ${char} ${toneName(c.tone).en}, but in ${w.word} it is said ${s}, with ${toneName(toneOf(s)).en}.`,
    `${c.text} 把“${char}”读成了${toneName(c.tone)["zh-CN"]}，可在“${w.word}”里它读 ${s}，${toneName(toneOf(s))["zh-CN"]}。`,
  );
}

/** solved explains the pinyin of a word heard: its tones, syllable by syllable. */
function solved(w: Word): Text {
  const right = joinPinyin(w.syllables);
  const each = (locale: "en" | "zh-CN") =>
    w.syllables
      .map((s) => {
        const tone = toneOf(s);
        const how = tone === 0 ? t("light and short", "又轻又短") : t(PITCH_EN[tone - 1]!, PITCH_ZH[tone - 1]!);
        return locale === "en" ? `${s}, ${toneName(tone).en}, ${how.en}` : `${s}，${toneName(tone)["zh-CN"]}，${how["zh-CN"]}`;
      })
      .join(locale === "en" ? "; " : "；");
  const neutral = w.syllables.findIndex((s) => toneOf(s) === 0);
  const check =
    neutral >= 0
      ? t(
          `**Check.** Say the word after the recording: ${w.syllables[neutral]} falls away light and short after the syllable before it, so it carries no mark.`,
          `**检验。** 跟着录音说一遍：${w.syllables[neutral]} 紧跟在前一个音节后面，又轻又短，所以不标调号。`,
        )
      : t(
          `**Check.** Say the word after the recording, one syllable at a time: the pitch of each matches its mark, ${pairName(w).en}.`,
          `**检验。** 跟着录音一个音节一个音节地说：每个音节的音高都和调号一致，${pairName(w)["zh-CN"]}。`,
        );
  return t(
    `The recording says **${w.word}**, "${w.meaning.en}": ${each("en")}. Together it is written **${right}**, ${pairName(w).en}.\n\n${check.en}`,
    `录音读的是“**${w.word}**”（${w.meaning["zh-CN"]}）：${each("zh-CN")}。连起来写作 **${right}**，${pairName(w)["zh-CN"]}。\n\n${check["zh-CN"]}`,
  );
}

/** hearing plays a word and asks for its pinyin among three spellings that change one tone. */
function hearing(list: readonly Word[]): Generator {
  for (const w of list) heard(w.word);
  return (rng: Rng): Problem => {
    const w = rng.cycle(list);
    const right = joinPinyin(w.syllables);
    const wrong = rng.shuffle([...changed(w)]).slice(0, 3);
    const options = rng.shuffle([right, ...wrong.map((c) => c.text)]);
    const answer = options.indexOf(right);
    const reasons = wrong.map((c) => whyNot(w, c));
    return {
      prompt: t("Listen. Which is the pinyin of the word you hear?", "听录音。你听到的词语，拼音是哪一个？"),
      listen: [heard(w.word)],
      answer: { checker: "choice", expected: answer, input: { kind: "choice", options: options.map((o) => same(o)) } },
      solution: t(
        `${solved(w).en}\n\nThe other options:\n\n${reasons.map((r) => `- ${r.en}`).join("\n")}`,
        `${solved(w)["zh-CN"]}\n\n其他选项：\n\n${reasons.map((r) => `- ${r["zh-CN"]}`).join("\n")}`,
      ),
      canonical: String(answer),
      wrong: options.map((_, i) => String(i)).filter((i) => i !== String(answer)),
      mistakes: wrong.map((c, k) => ({ response: String(options.indexOf(c.text)), feedback: reasons[k]! })),
    };
  };
}

/** typing plays a word and has the learner type its pinyin. */
function typing(list: readonly Word[]): Generator {
  for (const w of list) heard(w.word);
  return (rng: Rng): Problem => {
    const w = rng.cycle(list);
    const right = joinPinyin(w.syllables);
    return {
      prompt: t(
        `Listen, then type the pinyin of the word you hear, every syllable with its tone. It means "${w.meaning.en}".`,
        `听录音，写出你听到的词语的拼音，每个音节都要带声调。它的意思是${zhQuote(w.meaning["zh-CN"])}。`,
      ),
      listen: [heard(w.word)],
      answer: { checker: "pinyin", expected: [right], input: { kind: "text", hint: PINYIN_HINT } },
      solution: solved(w),
      canonical: right,
      wrong: changed(w)
        .slice(0, 3)
        .map((c) => c.text),
    };
  };
}

/** pinyinNeutralTone teaches the neutral tone: a syllable said light and short, written without a mark. */
export const pinyinNeutralTone: TopicDef = {
  id: "pinyin-neutral-tone",
  title: t("The Neutral Tone", "轻声"),
  summary: t(
    "Hearing a syllable said light and short, in the neutral tone, and writing it without a tone mark.",
    "听出又轻又短的轻声音节，写拼音时不标调号。",
  ),
  intro: t(
    "Besides the four tones there is a fifth way to say a syllable: light and short, with no pitch of its own. It is the neutral tone, and pinyin writes it with no tone mark. In 妈妈 māma the first mā is high and level, and the second ma is said quickly and lightly after it. Many common words end in a neutral syllable: the second syllable of a doubled word, as in 谢谢 xièxie, and endings such as 子 in 桌子 zhuōzi or 们 in 我们 wǒmen.\n\nThe first knowledge point hears the neutral syllable among spellings that give it a tone, the second types the pinyin of a word heard.",
    "除了四个声调，音节还有第五种读法：又轻又短，没有自己的音高。这就是轻声，拼音不标调号。“妈妈”māma，第一个 mā 高而平，第二个 ma 紧跟着读得又快又轻。很多常用词以轻声音节结尾：重叠词的第二个音节，如“谢谢”xièxie；还有“桌子”zhuōzi 的“子”、“我们”wǒmen 的“们”这样的词尾。\n\n第一个知识点从给轻声标了调的拼音里听出正确的写法，第二个听词语写出拼音。",
  ),
  prerequisites: ["pinyin-hearing"],
  encompasses: [],
  xp: 6,
  strand: "pinyin",
  knowledgePoints: [
    point(
      "pinyin-neutral-tone-hearing",
      t("Hearing the Neutral Tone", "听轻声"),
      t(
        "A syllable in the neutral tone is shorter and weaker than the one before it, and its pitch follows from that syllable rather than from a tone of its own. Listen for a syllable that seems to fall away: that one takes no mark.\n\nThe recording of 朋友 has a rising péng and then a light, short you: péngyou, not péngyǒu.\n\n> **Watch out.** The written character has a tone of its own when said alone, as 友 yǒu. In the word the syllable is light, and the pinyin of the word leaves the mark off.",
        "轻声音节比前一个音节短而弱，音高跟着前一个音节走，没有自己的声调。听到一个音节好像轻轻带过，它就不标调号。\n\n比如“朋友”的录音，先是上升的 péng，再是又轻又短的 you：péngyou，不是 péngyǒu。\n\n> **注意。** 这个字单独读时有自己的声调，如“友”读 yǒu。在词里它读轻声，写词语的拼音时不标调号。",
      ),
      hearing(NEUTRAL),
    ),
    point(
      "pinyin-neutral-tone-typing",
      t("Typing What You Hear", "听写拼音"),
      t(
        "Type each syllable as you hear it: a tone mark, or a number after the syllable, for the four tones, and nothing, or 5, for the neutral tone. 妈妈 is typed māma, or ma1ma, or ma1ma5.\n\n> **Watch out.** Do not give the neutral syllable the tone the character has alone: 谢谢 is xièxie, not xièxiè.",
        "听到什么就写什么：四个声调写调号，或者在音节后面写数字；轻声什么都不写，或者写 5。“妈妈”写作 māma，也可以写 ma1ma 或 ma1ma5。\n\n> **注意。** 不要给轻声音节标上这个字单独读时的声调：“谢谢”是 xièxie，不是 xièxiè。",
      ),
      typing(NEUTRAL),
    ),
  ],
};

/** pinyinTonePairs teaches the tones of words of two syllables, each pair of tones but a third before a third. */
export const pinyinTonePairs: TopicDef = {
  id: "pinyin-tone-pairs",
  title: t("Tone Pairs", "双音节词的声调"),
  summary: t(
    "Hearing and writing the tones of words of two syllables, in each pair of the four tones.",
    "听准并写出双音节词的声调，四个声调两两搭配。",
  ),
  intro: t(
    "Most words have two syllables, and each keeps its own tone: the pitch moves from the first tone to the second without a break. 飞机 fēijī stays high on both syllables; 学校 xuéxiào rises, then falls; 电脑 diànnǎo falls, then dips. Hearing a word as a pair of tones is easier than hearing each syllable alone, and it is how words are said.\n\nThe four tones make sixteen pairs. A third tone before another third is said as a second tone, which the topic of third tones teaches, so this topic takes the other fifteen. The first knowledge point hears the pair among spellings that change one tone, the second types the pinyin of a word heard.",
    "大多数词有两个音节，每个音节保持自己的声调：音高从第一个音节的声调连着滑到第二个，中间不断开。“飞机”fēijī 两个音节都高而平；“学校”xuéxiào 先升后降；“电脑”diànnǎo 先降，再降后升。把一个词当成一对声调来听，比一个一个音节地听容易，说话时也是这样说的。\n\n四个声调两两搭配，有十六种。第三声在第三声前面读成第二声，在“三声变调”里学，这里学另外十五种。第一个知识点从改了一个声调的拼音里听出正确的一个，第二个听词语写出拼音。",
  ),
  prerequisites: ["pinyin-neutral-tone", "pinyin-third-tones"],
  encompasses: [],
  xp: 6,
  strand: "pinyin",
  knowledgePoints: [
    point(
      "pinyin-tone-pairs-hearing",
      t("Hearing a Pair of Tones", "听双音节词的声调"),
      t(
        "Follow the pitch through the whole word: where it starts, where it goes on the first syllable, and what the second does after it. Say the word after the recording and compare.\n\nThe recording of 牛奶 rises on niú, then dips low on nǎi: the second tone, then the third, niúnǎi.\n\n> **Watch out.** A second tone and a third tone before another syllable are easy to mix up: the third stays low and does not come back up, as in 老师 lǎoshī, while the second rises clearly, as in 明天 míngtiān.",
        "跟着音高听完整个词：从哪里开始，第一个音节往哪里走，第二个音节接着怎么变。跟着录音说一遍再比一比。\n\n比如“牛奶”的录音，niú 往上升，nǎi 降得很低：第二声加第三声，niúnǎi。\n\n> **注意。** 在别的音节前面，第二声和第三声容易混：第三声停在低处，不再升上来，如“老师”lǎoshī；第二声则明显上升，如“明天”míngtiān。",
      ),
      hearing(PAIRS),
    ),
    point(
      "pinyin-tone-pairs-typing",
      t("Typing What You Hear", "听写拼音"),
      t(
        "Type the two syllables joined, each with its tone: 学校 is xuéxiào, or xue2xiao4. Listen to each syllable's pitch in turn before you type.\n\n> **Watch out.** Check both tones: a word heard with the right first tone can still have the second one wrong, as diànnǎo, not diànnào.",
        "两个音节连写，各带自己的声调：“学校”写作 xuéxiào，也可以写 xue2xiao4。先依次听清每个音节的音高，再写。\n\n> **注意。** 两个声调都要检查：第一个声调对了，第二个还可能错，如 diànnǎo，不是 diànnào。",
      ),
      typing(PAIRS),
    ),
  ],
};
