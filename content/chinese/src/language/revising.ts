// The revising topics of grades 3 to 6, 8 and 9 (docs/chinese-curriculum.md §18.9): correcting the obvious mistakes of
// a draft, a wrong character or a wrong word, in grade 3; faulty sentences and the better word in grade 4; smooth
// sentences and their order in grade 5; the form of a page and punctuation in grade 6; the kinds of faulty sentence,
// missing parts and mismatched words, order, mixed patterns and faulty logic, in grade 8; the centre, the build and the
// language of a whole essay in grade 9. Each sentence or draft is written for this subject with one fault in it; the
// options are ways to revise it, and the wrong ones either change what was right or revise it the wrong way.

import { type Text, t } from "@ga/content";
import { point, zhQuote } from "@ga/subject-chinese";

import type { GradeTopic } from "../grammar/index.ts";
import { bilingual, type Choice, choice, choiceTopicGenerator, type Heads, type ListedSteps, listedChoices, rows } from "./choice-kit.ts";

/** differing is the one character in which two words of the same length differ, failing when there is not just one. */
function differing(a: string, b: string): readonly [string, string] {
  const x = [...a];
  const y = [...b];
  const at = x.flatMap((c, i) => (c !== y[i] ? [i] : []));
  if (x.length !== y.length || at.length !== 1) throw new Error(`revising: ${a} and ${b} must differ in one character`);
  return [x[at[0]!]!, y[at[0]!]!];
}

/** pair reads `a>b` as its two sides. */
function pair(field: string): readonly [string, string] {
  const [a = "", b = ""] = field.split(">");
  if (a === "" || b === "") throw new Error(`revising: ${field} needs a>b`);
  return [a, b];
}

/** change words an option of correcting: change from into to. */
const change = (from: string, to: string): string => `把“${from}”改成“${to}”`;

/**
 * characterChoices are the questions of a wrong character: `sentence | wrong>right word | a right word of the sentence:
 * its character>a change | a wrong correction | why the right character, Chinese ~ English`.
 */
function characterChoices(data: string): readonly Choice[] {
  return rows(data, 5).map(([sentence, words, kept, miss, note]) => {
    const [bad, good] = pair(words!);
    const [x, y] = differing(bad, good);
    const [keptWord = "", keptChange = ""] = kept!.split(":");
    const [k, kc] = pair(keptChange);
    const n = bilingual(note!);
    if (!sentence!.includes(bad) || !sentence!.includes(keptWord) || !keptWord.includes(k)) throw new Error(`revising: ${sentence}`);
    const fixed = sentence!.replace(bad, good);
    return choice({
      ask: t("This sentence has one wrong character. How should it be corrected?", "这句话里有一个错别字。应该怎样改？"),
      shown: sentence!,
      right: change(x, y),
      wrong: [
        [
          change(k, kc),
          t(
            `${keptWord} is written correctly, so ${k} needs no change; the wrong word is ${bad}.`,
            `“${keptWord}”没有写错，“${k}”不用改；句子里写错的是“${bad}”。`,
          ),
        ],
        [
          change(x, miss!),
          t(
            `${x} is indeed wrong, but ${miss} is no better: the word is written ${good}.`,
            `${zhQuote(x)}确实写错了，可改成“${miss}”还是不对，这个词要写成“${good}”。`,
          ),
        ],
      ],
      find: t(
        `Read the sentence word by word and ask of each whether it is written as it should be. ${bad} is not: the word is ${good}.`,
        `一个词一个词地读，看每个词是不是写对了。“${bad}”写错了，这个词是“${good}”。`,
      ),
      choose: t(`${y}: ${n.en}. So ${x} is changed into ${y}.`, `${zhQuote(y)}：${n["zh-CN"]}。所以要把${zhQuote(x)}改成${zhQuote(y)}。`),
      check: t(`Read it corrected: ${fixed} Every word is now written right.`, `改好后读一遍：${fixed}每个词都写对了。`),
    });
  });
}

/**
 * wordChoices are the questions of a wrong word: `sentence | wrong>right word | why, Chinese ~ English | a right word of
 * the sentence>a change | wrong>another wrong word | why that is wrong too, Chinese ~ English`.
 */
function wordChoices(data: string, ask: Text): readonly Choice[] {
  return rows(data, 6).map(([sentence, words, why, kept, miss, missWhy]) => {
    const [bad, good] = pair(words!);
    const [k, kc] = pair(kept!);
    const [mb, mw] = pair(miss!);
    const w = bilingual(why!);
    const mwhy = bilingual(missWhy!);
    if (!sentence!.includes(bad) || !sentence!.includes(k) || mb !== bad) throw new Error(`revising: ${sentence}`);
    const fixed = sentence!.replace(bad, good);
    return choice({
      ask,
      shown: sentence!,
      right: change(bad, good),
      wrong: [
        [
          change(k, kc),
          t(
            `${k} is used rightly, and changing it does not mend the sentence; the word that does not fit is ${bad}.`,
            `“${k}”用得没有错，换了也改不好这句话；用得不对的是“${bad}”。`,
          ),
        ],
        [change(mb, mw), t(`${mwhy.en}.`, `${mwhy["zh-CN"]}。`)],
      ],
      find: t(
        `Read the sentence and ask whether each word fits what the rest says. ${bad} does not: ${w.en}.`,
        `读一读句子，看每个词和前后的意思合不合。“${bad}”不合：${w["zh-CN"]}。`,
      ),
      choose: t(
        `The word that fits is ${good}. So ${bad} is changed into ${good}.`,
        `合适的词是“${good}”，所以要把“${bad}”改成“${good}”。`,
      ),
      check: t(`Read it corrected: ${fixed} Every word now fits.`, `改好后读一遍：${fixed}每个词都用得合适了。`),
    });
  });
}

/**
 * sentenceChoices are the questions of a faulty sentence: `sentence | the corrected sentence | what is wrong, Chinese ~
 * English | a correction that misses | why, Chinese ~ English | another that misses | why, Chinese ~ English`.
 */
function sentenceChoices(data: string): readonly Choice[] {
  return rows(data, 7).map(([sentence, fixed, what, miss1, why1, miss2, why2]) => {
    const w = bilingual(what!);
    const a = bilingual(why1!);
    const b = bilingual(why2!);
    return choice({
      ask: t("This sentence is faulty. Which is the right correction?", "这是一个病句。哪一种改法是对的？"),
      shown: sentence!,
      right: fixed!,
      wrong: [
        [miss1!, t(`${a.en}.`, `${a["zh-CN"]}。`)],
        [miss2!, t(`${b.en}.`, `${b["zh-CN"]}。`)],
      ],
      find: t(`Read the sentence and ask what is wrong with it: ${w.en}.`, `读一读句子，想想它病在哪里：${w["zh-CN"]}。`),
      choose: t(
        `The right correction mends just that, and keeps what the sentence meant: ${zhQuote(fixed!)}`,
        `对的改法正好改掉这个毛病，句子原来的意思也没有变：${zhQuote(fixed!)}`,
      ),
      check: t(
        `Read the corrected sentence aloud: ${zhQuote(fixed!)} It is whole, its words go together, and it does not say a thing twice or contradict itself.`,
        `把改好的句子读一遍：${zhQuote(fixed!)}句子完整，词语搭配得当，没有重复，也没有前后矛盾。`,
      ),
    });
  });
}

/**
 * betterWordChoices are the questions of the better word: `sentence with ＿ | the word | why, Chinese ~ English | another
 * word | why it is worse, Chinese ~ English | another word | why, Chinese ~ English`.
 */
function betterWordChoices(data: string): readonly Choice[] {
  return rows(data, 7).map(([sentence, right, why, w1, why1, w2, why2]) => {
    if (!sentence!.includes("＿")) throw new Error(`revising: ${sentence} has no gap`);
    const w = bilingual(why!);
    const a = bilingual(why1!);
    const b = bilingual(why2!);
    const filled = sentence!.replace("＿", right!);
    return choice({
      ask: t("Which word fits the gap best?", "哪个词填在横线上最恰当？"),
      shown: sentence!,
      right: right!,
      wrong: [
        [w1!, t(`${a.en}.`, `${a["zh-CN"]}。`)],
        [w2!, t(`${b.en}.`, `${b["zh-CN"]}。`)],
      ],
      find: t(
        "The words are close in sound or meaning; ask which goes with the words around the gap and says what is meant.",
        "这几个词读音或者意思相近，要看哪一个和横线前后的词搭配，意思也正好。",
      ),
      choose: t(`${right}: ${w.en}.`, `${zhQuote(right!)}：${w["zh-CN"]}。`),
      check: t(`Read it filled in: ${filled} The word goes with the words around it.`, `填好后读一遍：${filled}词语和前后搭配得当。`),
    });
  });
}

/** WRONG_CHARACTERS are the sentences of grade 3 with a wrong character in them. */
const WRONG_CHARACTERS = `
星期天，我们一起去公圆玩。 | 公圆>公园 | 一起:起>齐 | 元 | 方框里是“元”，是种着花草树木的地方 ~ 元 in a frame, a place of trees and flowers
今天天气很好，天空睛朗。 | 睛朗>晴朗 | 天气:气>汽 | 清 | 日字旁，天上有太阳、没有云 ~ with 日, the sun out and no clouds
我写错了一个字，就用橡皮把它檫掉了。 | 檫掉>擦掉 | 橡皮:皮>皱 | 察 | 提手旁，是用手来回抹 ~ with 扌, rubbing by hand
我们排着正齐的队伍走进教室。 | 正齐>整齐 | 队伍:队>对 | 争 | “整齐”是有条理、不乱，用的是“整”字 ~ 整齐 is orderly, and is written with 整
老师在黑板上画了一个园形。 | 园形>圆形 | 黑板:板>版 | 元 | 方框里是“员”，是圆的形状 ~ 员 in a frame, round
我们要爱护小树，不要乱拆树枝。 | 乱拆>乱折 | 爱护:护>户 | 析 | 提手旁加斤，是把东西弄断 ~ with 扌 and 斤, to break off
秋天到了，树叶一片片漂落下来。 | 漂落>飘落 | 树叶:叶>页 | 票 | 有“风”字，是在风里飞舞 ~ with 风, drifting in the wind
爷爷每天早上都去公园锻练身体。 | 锻练>锻炼 | 身体:体>休 | 连 | 火字旁，是用火冶炼，引申为锻炼 ~ with 火, to temper as metal in fire
这道题很难，我想了很久才想出办发。 | 办发>办法 | 很久:久>九 | 伐 | 三点水，是做事的方法 ~ with 氵, a way of doing
弟弟不小心把杯子打破了，他很报歉。 | 报歉>抱歉 | 杯子:杯>怀 | 包 | 提手旁，“抱歉”是心里过意不去 ~ with 扌, 抱歉 is to feel sorry
老师的话像春风一样温暧。 | 温暧>温暖 | 老师:师>帅 | 缓 | 日字旁，是太阳带来的热 ~ with 日, warmth from the sun
天上的星星一闪一闪的，好像在贬眼睛。 | 贬眼睛>眨眼睛 | 星星:星>醒 | 乏 | 目字旁，是眼睛很快地一开一合 ~ with 目, the eyes opening and shutting quickly
小猫在草地上追着蝴碟跑。 | 蝴碟>蝴蝶 | 草地:草>早 | 喋 | 虫字旁，蝴蝶是一种昆虫 ~ with 虫, the butterfly is an insect
我们在河边捡了很多漂亮的贝克。 | 贝克>贝壳 | 河边:边>近 | 刻 | “壳”是包在外面的一层硬皮 ~ 壳 is the hard cover outside
小明不小心摔倒了，腿上擦破了一块皮，他却没有苦。 | 没有苦>没有哭 | 摔倒:倒>到 | 枯 | 上面两个口，下面一个犬，是伤心得流眼泪 ~ two mouths over 犬, weeping in tears
我把洗干净的衣服凉在阳台上。 | 凉在>晾在 | 衣服:服>福 | 亮 | 日字旁，是放在太阳下面吹干 ~ with 日, set out in the sun to dry
他认真地完成了今天的作页，得到了老师的表扬。 | 作页>作业 | 认真:真>直 | 叶 | “作业”的“业”是功课的意思 ~ 业 of 作业 means schoolwork
弟弟喜欢在沙滩上推沙堡。 | 推沙堡>堆沙堡 | 沙滩:滩>摊 | 准 | 土字旁，是把沙土一层层放在一起 ~ with 土, piling sand up layer on layer
这个平果又大又红，看起来很好吃。 | 平果>苹果 | 好吃:吃>乞 | 坪 | 草字头，苹果是植物结的果子 ~ with 艹, the apple is a plant's fruit
我们一起倡着欢乐的歌，走在回家的路上。 | 倡着>唱着 | 走在:走>赶 | 畅 | 口字旁，唱歌要用嘴 ~ with 口, singing is done with the mouth
`;

/** WRONG_WORDS are the sentences of grade 3 with a word that does not fit. */
const WRONG_WORDS = `
他头上穿着一顶新帽子。 | 穿>戴 | 帽子是戴在头上的，“穿”说的是衣服、鞋子 ~ a hat is worn with 戴; 穿 is for clothes and shoes | 新>大 | 穿>拿 | “拿”是用手拿着，帽子却在头上 ~ 拿 is holding in the hand, but the hat is on his head
弟弟一口气吃完了一杯牛奶。 | 吃>喝 | 牛奶是喝的，不是吃的 ~ milk is drunk, not eaten | 一口气>一下子 | 吃>咬 | 牛奶像水一样，不能咬 ~ milk is like water and cannot be bitten
秋天到了，田野里一片金黄，农民伯伯忙着播种。 | 播种>收割 | 一片金黄说明庄稼熟了，这时要收割，不是播种 ~ golden fields mean the crops are ripe: it is time to harvest, not to sow | 金黄>碧绿 | 播种>浇水 | 庄稼熟了不用再浇水，要收回来 ~ ripe crops need no more water; they are brought in
小明考试得了满分，他伤心地笑了。 | 伤心>开心 | 得了满分是高兴的事，笑也是高兴，“伤心”和它们合不上 ~ full marks and a smile are glad, and 伤心, sad, does not fit them | 考试>比赛 | 伤心>生气 | 得了满分不会生气，生气的人也不会笑 ~ no one is angry at full marks, nor smiles in anger
夏天到了，天气越来越冷了。 | 冷>热 | 夏天到了，天气是越来越热 ~ when summer comes, the weather grows hotter | 夏天>春天 | 冷>凉 | 夏天的天气也不会越来越凉，要越来越热 ~ summer does not grow cooler either; it grows hotter
一只小鸟在天空中游来游去。 | 游>飞 | 鸟在天上是飞，鱼在水里才是游 ~ birds fly in the sky; only fish swim, in water | 天空>树林 | 游>跑 | 鸟在天空中不是跑，是飞 ~ a bird in the sky does not run; it flies
妈妈做的饭菜臭喷喷的，真好吃。 | 臭>香 | 好吃的饭菜是香的，“臭”和“真好吃”合不上 ~ good food smells sweet, and 臭, foul, does not fit 真好吃 | 饭菜>面条 | 臭>辣 | 没有“辣喷喷”这个说法，饭菜好吃要说“香喷喷” ~ there is no 辣喷喷; good food is 香喷喷
下课铃响了，同学们安静地冲出教室。 | 安静>欢快 | 冲出教室又快又热闹，不会是安静的 ~ rushing out is quick and noisy, not quiet | 教室>校门 | 安静>慢慢 | “慢慢地”和“冲出”合不上，冲是很快的 ~ 慢慢 does not fit 冲, which is fast
爸爸的身体很瘦弱，一口气能爬到山顶。 | 瘦弱>强壮 | 能一口气爬到山顶，身体是强壮的，“瘦弱”说反了 ~ one who climbs to the top at a stretch is strong; 瘦弱, frail, says the opposite | 山顶>楼顶 | 瘦弱>漂亮 | “漂亮”说的是样子好看，跟能不能爬山没有关系 ~ 漂亮 is about looks, not about being able to climb
雨越下越大，我连忙打开了窗户。 | 打开>关上 | 雨下大了，要关上窗户，雨才进不来 ~ as the rain grows heavier, the window is shut to keep it out | 连忙>慢慢 | 打开>擦干净 | 雨正下着，擦窗户没有用，要先把窗户关上 ~ cleaning the window in the rain is no use; it should be shut
我用力地推开门，生怕吵醒熟睡的弟弟。 | 用力>轻轻 | 怕吵醒弟弟，就要轻轻地推门；用力推会吵醒他 ~ not to wake him the door is pushed gently; pushing hard would wake him | 弟弟>妹妹 | 用力>很快 | 很快地推门也会有声音，怕吵醒人要轻轻地 ~ a quick push makes a noise too; not to wake someone it is pushed gently
奶奶戴着一双新鞋子去买菜。 | 戴>穿 | 鞋子是穿在脚上的，“戴”说的是帽子、手套 ~ shoes are 穿 on the feet; 戴 is for hats and gloves | 新>旧 | 戴>拿 | 鞋子穿在脚上，不是拿在手里 ~ shoes are on the feet, not held in the hand
太阳从西边升起来，天渐渐亮了。 | 西>东 | 太阳是从东边升起来的 ~ the sun rises in the east | 渐渐>慢慢 | 西>南 | 太阳也不从南边升起，要从东边 ~ nor does it rise in the south; it rises in the east
小狗看见了主人，高兴地摇着耳朵。 | 耳朵>尾巴 | 小狗高兴的时候摇的是尾巴 ~ a glad dog wags its tail | 主人>客人 | 耳朵>脑袋 | 摇脑袋不是高兴的样子，小狗高兴时摇的是尾巴 ~ shaking its head is not how a dog is glad; it wags its tail
冬天到了，湖面上结了一层厚厚的水。 | 水>冰 | 天冷了，水会结成冰，湖面上结的是冰 ~ in the cold water freezes, and what forms on the lake is ice | 厚厚>薄薄 | 水>雪 | 雪是从天上落下来的，湖面上结的是冰 ~ snow falls from the sky; what forms on the lake is ice
我用耳朵仔细地看着窗外的小鸟。 | 耳朵>眼睛 | “看”要用眼睛，耳朵是用来听的 ~ seeing is done with the eyes; ears are for hearing | 窗外>门外 | 耳朵>鼻子 | 鼻子是用来闻的，看还是要用眼睛 ~ the nose is for smelling; seeing still takes the eyes
花园里的花开得真难看，引来了很多蜜蜂和蝴蝶。 | 难看>好看 | 花开得好看，才会引来蜜蜂和蝴蝶，“难看”说反了 ~ lovely flowers draw bees and butterflies; 难看 says the opposite | 蜜蜂>蜻蜓 | 难看>奇怪 | “奇怪”和引来蜜蜂合不上，是好看的花引来了蜜蜂 ~ 奇怪 does not fit drawing bees; it is lovely flowers that draw them
天黑了，路灯一盏一盏地灭了。 | 灭>亮 | 天黑了，路灯要亮起来 ~ at dusk the street lamps come on | 一盏一盏>一个一个 | 灭>坏 | 天黑的时候路灯不会一盏一盏地坏，要亮起来 ~ lamps do not break one by one at dusk; they come on
老师讲的故事真有趣，同学们听得都睡着了。 | 睡着>入迷 | 故事有趣，大家会听得入迷，不会睡着 ~ an amusing story holds its listeners rapt and does not put them to sleep | 有趣>好听 | 睡着>哭了 | 有趣的故事让人笑，不会让人听哭了 ~ an amusing story makes one laugh, not cry
弟弟用剪刀把彩纸撕成了一朵小花。 | 撕>剪 | 用的是剪刀，就要说“剪” ~ with scissors the word is 剪, cut | 彩纸>白纸 | 撕>折 | 用剪刀不是折纸，用剪刀要说“剪” ~ scissors do not fold; with scissors it is 剪
`;

/** FAULTY_SENTENCES are the faulty sentences of grade 4, each with one fault. */
const FAULTY_SENTENCES = `
他穿着一件红衣服和一顶红帽子。 | 他穿着一件红衣服，戴着一顶红帽子。 | 帽子不能“穿”，“穿”只能和衣服搭配 ~ a hat is not 穿, worn as clothes are; 穿 goes only with the clothes | 他穿着一件衣服和一顶红帽子。 | 删掉“红”字没有改到错处，帽子还是“穿着”的 ~ dropping 红 does not touch the fault: the hat is still 穿 | 他戴着一件红衣服和一顶红帽子。 | 衣服不能“戴”，这样改又让前一半错了 ~ clothes are not 戴, so this spoils the first half instead
为了参加比赛，每天都在操场上练习跑步。 | 为了参加比赛，小明每天都在操场上练习跑步。 | 句子缺了做事的人，不知道是谁在练习 ~ the sentence lacks the one who acts: we cannot tell who practises | 为了参加比赛，每天都在操场上认真练习跑步。 | 加了“认真”，还是不知道是谁在练习 ~ adding 认真 still does not say who practises | 参加比赛，每天都在操场上练习跑步。 | 删掉“为了”，句子还是缺了做事的人 ~ dropping 为了 still leaves out who acts
他把作业仔细地认真检查了一遍。 | 他把作业仔细地检查了一遍。 | “仔细”和“认真”意思重复，留一个就够了 ~ 仔细 and 认真 say the same, and one is enough | 他把作业仔细地认真地检查了一遍。 | 加了一个“地”，两个意思相同的词还在一起 ~ adding a 地 leaves the two words of one meaning together | 他认真地把作业仔细检查了一遍。 | 换了位置，“认真”和“仔细”还是重复 ~ moving them leaves 认真 and 仔细 still repeating each other
我估计他今天一定会来。 | 我估计他今天会来。 | “估计”是不能肯定，“一定”是肯定，前后矛盾 ~ 估计 is a guess and 一定 a certainty: the sentence contradicts itself | 我估计他今天一定会来的。 | 加了“的”，“估计”和“一定”还是矛盾 ~ adding 的 leaves 估计 and 一定 contradicting | 我估计他今天一定不会来。 | 意思变了，“估计”和“一定”还是矛盾 ~ the meaning changes, and 估计 still contradicts 一定
秋天的果园里，挂满了红红的苹果和金黄的稻子。 | 秋天的果园里，挂满了红红的苹果和金黄的梨。 | 稻子长在田里，不会挂在果园的树上 ~ rice grows in fields and does not hang in an orchard | 秋天的果园里，挂满了红红的苹果和金黄的稻穗。 | 稻穗也是稻子，还是不会挂在果园里 ~ rice ears are rice too and still do not hang in an orchard | 秋天的果园里，长满了红红的苹果和金黄的稻子。 | 改了“挂”字，果园里还是有稻子 ~ changing 挂 still leaves rice in the orchard
通过这次活动，使我们懂得了团结的重要。 | 通过这次活动，我们懂得了团结的重要。 | 有了“通过……使……”，句子就没有了做事的人，删掉“使”，“我们”才是懂得的人 ~ with 通过 and 使 together the sentence has no one who acts; without 使, 我们 is the one who understands | 通过这次活动，使我们更懂得了团结的重要。 | 加了“更”，“通过”和“使”还在一起，句子还是缺了做事的人 ~ adding 更 leaves 通过 and 使 together, still without anyone acting | 通过这次活动，使大家懂得了团结的重要。 | 换成“大家”，“通过”和“使”还在一起 ~ putting 大家 for 我们 leaves 通过 and 使 together
操场上的同学大约有一百人左右。 | 操场上的同学大约有一百人。 | “大约”和“左右”都是说不准确的数，意思重复 ~ 大约 and 左右 both mark a rough number and repeat each other | 操场上的同学大约有一百多人左右。 | 加了“多”，“大约”和“左右”还在一起 ~ adding 多 leaves 大约 and 左右 together | 操场上的同学一共大约有一百人左右。 | 加了“一共”，又多了一层矛盾，“大约”和“左右”也还在 ~ adding 一共, all told, makes it worse, and 大约 and 左右 remain
我们怀着激动的心情，听着老师讲的故事和一幅幅图画。 | 我们怀着激动的心情，听着老师讲的故事，看着一幅幅图画。 | 图画是看的，不能“听” ~ pictures are seen, not 听, heard | 我们怀着激动的心情，听着老师讲的故事和一幅幅美丽的图画。 | 加了“美丽的”，图画还是“听着”的 ~ adding 美丽的 leaves the pictures still heard | 我们怀着激动的心情，看着老师讲的故事和一幅幅图画。 | 换成“看”，故事又不能“看着”老师讲 ~ with 看, a story told by the teacher is now seen instead of heard
小红的作文写得很好，经常受到。 | 小红的作文写得很好，经常受到老师的表扬。 | 句子没说完，不知道受到了什么 ~ the sentence is unfinished: we cannot tell what she received | 小红的作文写得很好，经常受到很多。 | 加了“很多”，还是不知道受到了什么 ~ adding 很多 still does not say what she received | 小红的作文写得很好，常常受到。 | 换成“常常”，句子还是没说完 ~ putting 常常 for 经常 leaves it unfinished
我们把教室打扫得干干净净，可是地上还有很多纸屑。 | 我们把教室打扫得干干净净，地上一点纸屑也没有。 | 干干净净的教室不会有很多纸屑，前后矛盾 ~ a spotless room has no litter, so the two halves contradict | 我们把教室打扫得很干净，可是地上还有很多纸屑。 | 换成“很干净”，还是和“很多纸屑”矛盾 ~ 很干净 still contradicts the litter | 我们把教室打扫得干干净净，可是地上还有一些纸屑。 | 换成“一些”，干干净净的地上还是有纸屑 ~ 一些 still leaves litter on a spotless floor
这件事，我非常极其后悔。 | 这件事，我非常后悔。 | “非常”和“极其”意思一样，用一个就够了 ~ 非常 and 极其 mean the same, and one is enough | 这件事，我非常极其地后悔。 | 加了“地”，两个意思一样的词还在一起 ~ adding 地 leaves the two words of one meaning together | 这件事，我极其非常后悔。 | 换了顺序，还是重复 ~ swapping them still repeats
春天的公园里，开满了五颜六色的鲜花和绿油油的小草。 | 春天的公园里，开满了五颜六色的鲜花，长满了绿油油的小草。 | 小草不能“开”，“开”只能和鲜花搭配 ~ grass does not 开, bloom; 开 goes only with the flowers | 春天的公园里，开满了鲜花和绿油油的小草。 | 删掉“五颜六色的”没有改到错处，小草还是“开满了”的 ~ dropping 五颜六色的 does not touch the fault: the grass still blooms | 春天的公园里，开满了五颜六色的鲜花和绿油油的大树。 | 换成“大树”，大树也不能“开满了”，还是搭配不当 ~ trees do not bloom either, so the words still do not go together
他高兴得一句话也说不出来，脸上露出了难过的表情。 | 他高兴得一句话也说不出来，脸上露出了开心的笑容。 | “高兴”和“难过的表情”前后矛盾 ~ glad and a sad look contradict each other | 他高兴得一句话也说不出来，脸上露出了很难过的表情。 | 加了“很”，“高兴”和“难过”还是矛盾 ~ adding 很 leaves 高兴 and 难过 contradicting | 他难过得一句话也说不出来，脸上露出了开心的笑容。 | 两处都换了，“难过”和“开心”还是矛盾 ~ swapping both leaves 难过 and 开心 still contradicting
听了这个故事，使我很受感动。 | 听了这个故事，我很受感动。 | 用了“使”，句子就没有了受感动的人，删掉“使”，“我”才是受感动的人 ~ with 使 no one is left who is moved; without it, 我 is the one moved | 听了这个故事，使我非常受感动。 | 换成“非常”，“使”还在，句子还是缺了受感动的人 ~ 非常 leaves 使 in place, still without anyone moved | 听了这个有趣的故事，使我很受感动。 | 加了“有趣的”，“使”还在 ~ adding 有趣的 leaves 使 in place
我们要养成爱护。 | 我们要养成爱护公物的好习惯。 | 句子没说完，不知道要养成什么 ~ the sentence is unfinished: we cannot tell what is to be formed | 我们一定要养成爱护。 | 加了“一定”，句子还是没说完 ~ adding 一定 leaves it unfinished | 我们要养成好好爱护。 | 加了“好好”，还是不知道要养成什么 ~ adding 好好 still does not say what is to be formed
明天一早就要出发了，大家今天晚上要早点儿早睡。 | 明天一早就要出发了，大家今天晚上要早点儿睡。 | “早点儿”和“早睡”意思重复 ~ 早点儿 and 早睡 say the same thing twice | 明天一早就要出发了，大家今天晚上要早点儿早早睡。 | 换成“早早”，还是重复 ~ 早早 still repeats it | 明天一早就要出发了，大家今天晚上一定要早点儿早睡。 | 加了“一定”，重复还在 ~ adding 一定 leaves the repetition
我家的小花猫每天早上都会打鸣，叫我起床。 | 我家的大公鸡每天早上都会打鸣，叫我起床。 | 打鸣的是公鸡，小猫不会打鸣 ~ it is cocks that crow; a cat does not | 我家的小花猫每天早上都会喵喵打鸣，叫我起床。 | 加了“喵喵”，小猫还是在打鸣 ~ adding 喵喵 still has the cat crowing | 我家的小花猫每天晚上都会打鸣，叫我起床。 | 换成“晚上”，小猫还是不会打鸣 ~ at night the cat still cannot crow
小红一边弹着钢琴，一边唱着优美的舞蹈。 | 小红一边弹着钢琴，一边唱着优美的歌曲。 | 舞蹈是跳的，不能“唱” ~ a dance is danced, not sung | 小红一边弹着钢琴，一边唱着舞蹈。 | 删掉“优美的”，舞蹈还是“唱着”的 ~ dropping 优美的 leaves the dance still sung | 小红一边弹着钢琴，一边跳着优美的歌曲。 | 换成“跳”，歌曲又不能“跳” ~ with 跳, now a song is danced
我们班的同学全部都参加了比赛，只有小明没有参加。 | 我们班的同学几乎都参加了比赛，只有小明没有参加。 | “全部都参加了”和“小明没有参加”前后矛盾 ~ all taking part contradicts Xiaoming not taking part | 我们班的同学全都参加了比赛，只有小明没有参加。 | 换成“全都”，意思一样，还是矛盾 ~ 全都 means the same and still contradicts | 我们班的同学全部都参加了比赛，只有小明没有去。 | 换成“没有去”，还是矛盾 ~ 没有去 still contradicts
在大家的帮助下，终于学会了游泳。 | 在大家的帮助下，弟弟终于学会了游泳。 | 句子缺了学会游泳的人 ~ the sentence lacks the one who learned to swim | 在大家的热心帮助下，终于学会了游泳。 | 加了“热心”，还是不知道是谁学会了 ~ adding 热心 still does not say who learned | 大家的帮助下，终于学会了游泳。 | 删掉“在”，句子更不通了，也还是缺了学会游泳的人 ~ dropping 在 makes it worse and still lacks who learned
`;

/** BETTER_WORDS are the sentences of grade 4 with a gap, and the words that might fill it. */
const BETTER_WORDS = `
我们要＿时间，不要浪费一分一秒。 | 珍惜 | 珍惜是看重、不浪费，正合“不要浪费” ~ to treasure and not waste, just as 不要浪费 says | 珍贵 | “珍贵”是说东西价值大，后面不能接“时间” ~ 珍贵 says a thing is precious and cannot take 时间 after it | 保护 | “保护”是不让受到伤害，说时间要用“珍惜” ~ 保护 is to keep from harm; time is 珍惜, treasured
经过大家的努力，这个问题终于＿了。 | 解决 | 问题是“解决”的 ~ a problem is 解决, solved | 完成 | “完成”说任务、作业，不说问题 ~ 完成 is said of a task or homework, not of a problem | 结束 | “结束”是事情停止了，问题要说“解决” ~ 结束 is for something stopping; a problem is 解决
他的作文写得很好，受到了老师的＿。 | 表扬 | 写得好，得到的是老师的称赞 ~ good writing earns the teacher's praise | 批评 | 写得好不会受到批评，意思反了 ~ good writing is not criticised: it says the opposite | 表演 | “表演”是演节目，和作文写得好没有关系 ~ 表演 is a performance and has nothing to do with good writing
这座大桥非常＿，上面能同时开过很多辆汽车。 | 坚固 | “坚固”说东西结实，不容易坏 ~ 坚固 says a thing is solid and hard to break | 坚强 | “坚强”说人的意志，不说桥 ~ 坚强 is said of a person's will, not of a bridge | 坚决 | “坚决”说态度，不说桥 ~ 坚决 is said of a stance, not of a bridge
山上的风景非常＿，我们都看得入迷了。 | 优美 | “优美”说风景、歌声好看好听 ~ 优美 is said of lovely scenery or song | 优秀 | “优秀”说人或者成绩，不说风景 ~ 优秀 is said of a person or their marks, not of scenery | 优良 | “优良”说品种、作风，不说风景 ~ 优良 is said of a breed or a manner, not of scenery
小明做事非常＿，作业从来没有写错过一个字。 | 细心 | “细心”是想得周到、不粗心，所以不写错 ~ 细心 is careful and thorough, and so makes no slips | 粗心 | 粗心的人常常写错，意思反了 ~ a careless one makes slips: it says the opposite | 开心 | “开心”说心情，和不写错字没有关系 ~ 开心 is about mood and has nothing to do with making no slips
听到这个好消息，大家都＿得跳了起来。 | 高兴 | 好消息让人高兴，高兴得跳起来 ~ good news makes one glad, glad enough to jump | 难过 | 好消息不会让人难过，意思反了 ~ good news does not make one sad: it says the opposite | 着急 | “着急”是心里急，好消息不会让人着急得跳起来 ~ 着急 is worry, and good news does not make one jump with worry
看书的时候，眼睛和书要保持一定的＿。 | 距离 | “距离”是两样东西隔着多远 ~ 距离 is how far apart two things are | 长度 | “长度”说一样东西有多长，不说两样东西隔多远 ~ 长度 is how long one thing is, not how far apart two are | 时间 | “时间”说多久，这里说的是远近 ~ 时间 is how long, but this is about how far
他是一个＿的孩子，从来不说谎。 | 诚实 | “诚实”是说真话，不骗人，正合“不说谎” ~ 诚实 is telling the truth, just as 不说谎 says | 真实 | “真实”说事情是真的，不说人的品质 ~ 真实 says a thing is true, not what a person is like | 成熟 | “成熟”是长大、懂事，和不说谎没有直接关系 ~ 成熟 is grown up, and has nothing directly to do with not lying
我们＿了一个周末去爬山的计划。 | 制定 | 计划是“制定”的，就是想好、定下来 ~ a plan is 制定, drawn up | 制作 | “制作”是做东西，比如做风筝，不说计划 ~ 制作 is making a thing, such as a kite, not a plan | 决定 | “决定”是拿定主意，后面不接“计划” ~ 决定 is making up one's mind, and does not take 计划 after it
这只小猫的眼睛又圆又亮，＿两颗宝石。 | 像 | 眼睛不是真的宝石，打比方要用“像” ~ the eyes are not real jewels, so the comparison takes 像 | 是 | 小猫的眼睛不是真的宝石，用“是”就说错了 ~ the cat's eyes are not really jewels, so 是 says something false | 和 | “和两颗宝石”句子不完整，也不是打比方 ~ 和 两颗宝石 leaves the sentence unfinished, and makes no comparison
大雪过后，整个世界都变成了＿的。 | 白茫茫 | 雪是白的，“白茫茫”写出了到处一片白 ~ snow is white, and 白茫茫 shows white everywhere | 黑乎乎 | 下雪后到处是白的，不是黑的 ~ after snow all is white, not dark | 绿油油 | “绿油油”说庄稼草木，雪是白的 ~ 绿油油 is said of green crops and grass; snow is white
春天到了，柳树长出了＿的新芽。 | 嫩绿 | “嫩绿”是浅浅的、新鲜的绿，正合新芽 ~ 嫩绿 is a fresh pale green, just right for new buds | 深绿 | “深绿”是老叶子的颜色，新芽是嫩绿的 ~ 深绿 is the colour of old leaves; new buds are pale green | 碧绿 | “碧绿”多说水和大片的草木，新芽要说“嫩绿” ~ 碧绿 is said of water and broad greenery; new buds are 嫩绿
小明＿地举起手，回答了老师的问题。 | 积极 | “积极”是主动、肯做，正合举手回答问题 ~ 积极 is eager and willing, just right for raising a hand | 消极 | “消极”是不主动，和举手回答合不上 ~ 消极 is passive and does not fit raising a hand | 激烈 | “激烈”说比赛、争论，不说举手 ~ 激烈 is said of contests and arguments, not of raising a hand
这本书的内容很＿，我一口气就读完了。 | 精彩 | “精彩”说内容好、吸引人，所以一口气读完 ~ 精彩 says the content is fine and gripping, hence read at one go | 精神 | “精神”说人有活力，不说书的内容 ~ 精神 is said of a lively person, not of a book | 精美 | “精美”说样子好看，比如封面，不说内容 ~ 精美 is said of fine looks, such as a cover, not of content
爸爸工作很忙，常常＿到很晚才回家。 | 加班 | “加班”是在规定的时间以外工作，正合“很晚才回家” ~ 加班 is working beyond hours, just right for coming home late | 上班 | “上班”是去工作，不说工作到很晚 ~ 上班 is going to work, not working late | 加油 | “加油”是鼓劲，和工作到很晚没有关系 ~ 加油 is cheering on and has nothing to do with working late
天气预报说明天有大雨，出门要记得＿雨伞。 | 带 | 出门把雨伞拿在身边，要说“带” ~ taking an umbrella along is 带 | 戴 | “戴”是把帽子、眼镜放在身上，雨伞要说“带” ~ 戴 is wearing a hat or glasses; an umbrella is 带 | 代 | “代”是代替，和带雨伞没有关系 ~ 代 is to stand in for and has nothing to do with taking an umbrella
经过一个月的练习，他的字写得越来越＿了。 | 工整 | “工整”是整齐、一笔一画清清楚楚，说字写得好 ~ 工整 is neat and clear, said of good handwriting | 整理 | “整理”是收拾东西，是一个动作，不能说字写得“整理” ~ 整理 is to tidy, an action, not how writing looks | 完整 | “完整”是没有缺少，说字写得好要用“工整” ~ 完整 is having nothing missing; good handwriting is 工整
夜深了，街上＿的，一个人也没有。 | 静悄悄 | “静悄悄”是一点声音也没有，正合深夜没有人 ~ 静悄悄 is utterly quiet, just right for an empty street at night | 闹哄哄 | “闹哄哄”是很吵，和一个人也没有合不上 ~ 闹哄哄 is noisy and does not fit an empty street | 慢吞吞 | “慢吞吞”说动作慢，不说街上的样子 ~ 慢吞吞 is said of slow movement, not of a street
我们要＿老人，在车上给他们让座。 | 尊敬 | “尊敬”是敬重，给老人让座正是尊敬 ~ 尊敬 is respect, and giving up a seat shows it | 保护 | “保护”是不让受到伤害，让座说的是尊敬 ~ 保护 is keeping from harm; giving up a seat is respect | 尊严 | “尊严”是一个人的身份和体面，是名称，不能放在“要”后面说对老人怎样 ~ 尊严 is a person's dignity, a name for a thing, and cannot say what we do for the old
`;

/**
 * punctuationChoices are the questions of a misused mark: `sentence | the corrected sentence | what is wrong, Chinese ~
 * English | a correction that misses | why, Chinese ~ English | another that misses | why, Chinese ~ English`.
 */
function punctuationChoices(data: string): readonly Choice[] {
  return rows(data, 7).map(([sentence, fixed, what, miss1, why1, miss2, why2]) => {
    const w = bilingual(what!);
    const a = bilingual(why1!);
    const b = bilingual(why2!);
    return choice({
      ask: t("One mark of this sentence is misused. Which is the right correction?", "这句话有一处标点用错了。哪一种改法是对的？"),
      shown: sentence!,
      right: fixed!,
      wrong: [
        [miss1!, t(`${a.en}.`, `${a["zh-CN"]}。`)],
        [miss2!, t(`${b.en}.`, `${b["zh-CN"]}。`)],
      ],
      find: t(
        `Read the sentence with its pauses and tone, and look at each mark: ${w.en}.`,
        `读一读句子的停顿和语气，看看每个标点：${w["zh-CN"]}。`,
      ),
      choose: t(
        `The right correction changes just that mark and keeps the words: ${zhQuote(fixed!)}`,
        `对的改法只改这一处标点，字词都不变：${zhQuote(fixed!)}`,
      ),
      check: t(
        `Read ${zhQuote(fixed!)} aloud: each pause and the tone at the end match its marks.`,
        `把${zhQuote(fixed!)}读一遍：每处停顿和句末的语气，都和标点对得上。`,
      ),
    });
  });
}

/**
 * orderChoices are the questions of putting sentences in order: `the sentences, each after its number ①②③④ | the right
 * order | why, Chinese ~ English | a wrong order | why, Chinese ~ English | another | why, Chinese ~ English`.
 */
function orderChoices(data: string): readonly Choice[] {
  const marks = ["①", "②", "③", "④"];
  return rows(data, 7).map(([sentences, right, why, w1, why1, w2, why2]) => {
    const parts = sentences!.split(/[①②③④]/u).slice(1);
    if (parts.length !== 4 || !marks.every((m) => sentences!.includes(m))) throw new Error(`revising: ${sentences}`);
    for (const o of [right!, w1!, w2!]) if ([...o].sort().join("") !== marks.join("")) throw new Error(`revising: order ${o}`);
    const paragraph = [...right!].map((m) => parts[marks.indexOf(m)]!.trim()).join("");
    const w = bilingual(why!);
    const a = bilingual(why1!);
    const b = bilingual(why2!);
    return choice({
      ask: t("In which order do these sentences make a smooth paragraph?", "这几句话按哪种顺序排列，才能成为一段通顺的话？"),
      shown: sentences!,
      right: right!,
      wrong: [
        [w1!, t(`${a.en}.`, `${a["zh-CN"]}。`)],
        [w2!, t(`${b.en}.`, `${b["zh-CN"]}。`)],
      ],
      find: t(
        "Look for the words that mark order, of time, of place, of steps, or of cause and result, and for the sentence that must come first.",
        "找一找表示顺序的词：时间、地点、做事的步骤、原因和结果，再看哪一句应该放在最前面。",
      ),
      choose: t(`${right}: ${w.en}.`, `${right}：${w["zh-CN"]}。`),
      check: t(
        `Read them in that order: ${paragraph} Each sentence follows from the one before.`,
        `按这个顺序读一遍：${paragraph}每一句都接得上前一句。`,
      ),
    });
  });
}

/** SMOOTH_SENTENCES are the sentences of grade 5 that do not read smoothly, each with one fault. */
const SMOOTH_SENTENCES = `
我们要发扬和继承中华民族的优良传统。 | 我们要继承和发扬中华民族的优良传统。 | 先继承，后发扬，词语的顺序颠倒了 ~ one inherits before carrying forward, and the order is reversed | 我们要发扬中华民族的优良传统和继承。 | 把“和继承”挪到最后，句子更不通了 ~ moving 和继承 to the end makes it worse | 我们要发扬和继承中华民族的传统。 | 删了“优良”，没有改到错处，顺序还是颠倒的 ~ dropping 优良 does not touch the fault: the order is still reversed
春天的公园是一个美丽的季节。 | 春天是一个美丽的季节。 | 公园不是季节，“公园”和“季节”搭配不当 ~ a park is not a season: 公园 and 季节 do not go together | 春天的公园是一个很美丽的季节。 | 加了“很”，公园还是被说成了季节 ~ adding 很 still makes the park a season | 夏天的公园是一个美丽的季节。 | 换成“夏天”，公园还是被说成了季节 ~ putting 夏天 for 春天 still makes the park a season
虽然天下着大雨，所以他还是按时到校了。 | 虽然天下着大雨，但是他还是按时到校了。 | “虽然”要和“但是”搭配，不能和“所以”搭配 ~ 虽然 pairs with 但是, not with 所以 | 因为天下着大雨，但是他还是按时到校了。 | “因为”和“但是”也不能搭配 ~ 因为 does not pair with 但是 either | 虽然天下着大雨，所以他按时到校了。 | 删了“还是”，“虽然……所以”还是用错了 ~ dropping 还是 leaves 虽然 … 所以 still wrong
小明和小刚是好朋友，他每天都去他家玩。 | 小明和小刚是好朋友，小明每天都去小刚家玩。 | 两个“他”分不清指的是谁 ~ the two 他 could be either boy | 小明和小刚是好朋友，他们每天都去他家玩。 | “他家”还是不知道是谁的家 ~ whose home 他家 is remains unclear | 小明和小刚是好朋友，他每天都去他的家玩。 | 加了“的”，两个“他”还是分不清 ~ adding 的 leaves the two 他 as unclear as before
听了这个故事，我们受到了很大的教育意义。 | 听了这个故事，我们受到了很大的教育。 | “受到”不能和“意义”搭配 ~ one 受到 an education, not a meaning | 听了这个故事，我们受到了很大的教育意义和启发。 | 加了“和启发”，“受到……意义”还在 ~ adding 和启发 leaves 受到 … 意义 | 读了这个故事，我们受到了很大的教育意义。 | 换成“读”，毛病还在 ~ putting 读 for 听 leaves the fault
我国的人口是世界上最多的国家。 | 我国是世界上人口最多的国家。 | “人口”不是“国家”，前后搭配不当 ~ a population is not a country | 我国的人口是世界上最多的国家之一。 | 加了“之一”，“人口”还是被说成国家 ~ adding 之一 still makes the population a country | 我国的人口是世界上很多的国家。 | 改了“最多”，毛病还在 ~ changing 最多 leaves the fault
同学们在操场上玩耍，有的跳绳，有的踢毽子，有的在教室里看书。 | 同学们在操场上玩耍，有的跳绳，有的踢毽子，有的在打篮球。 | 前面说在操场上，后面却在教室里，前后矛盾 ~ the first part says the playground and the last the classroom | 同学们在操场上玩耍，有的跳绳，有的踢毽子，有的在教室里认真看书。 | 加了“认真”，还是在教室里 ~ adding 认真 leaves it in the classroom | 同学们在操场上玩耍，有的跳绳，有的踢毽子，有的在教室里打篮球。 | 在教室里打篮球，还是和“在操场上”合不上 ~ basketball in the classroom still clashes with the playground
我昨天在书店买了一本新书和一支笔，我买了新书。 | 我昨天在书店买了一本新书和一支笔。 | 后半句又说了一遍买新书，重复啰嗦 ~ the last part says again that I bought a book | 我昨天在书店买了一本新书和一支笔，我买了笔。 | 换成“笔”，还是重复 ~ putting 笔 still repeats | 我昨天在书店买了一本书和一支笔，我买了新书。 | 删了“新”，重复还在 ~ dropping 新 leaves the repetition
我们要不断提高写作。 | 我们要不断提高写作水平。 | 没说清提高写作的什么，缺了“水平” ~ it does not say what of writing is raised: 水平 is missing | 我们要不断地提高写作。 | 加了“地”，还是缺 ~ adding 地 leaves it missing | 我们要不断提高写作和阅读。 | 加了“阅读”，还是没说提高什么 ~ adding 阅读 still does not say what is raised
妈妈买了一件很漂亮的给我毛衣。 | 妈妈给我买了一件很漂亮的毛衣。 | 词语的顺序乱了，“给我”放错了地方 ~ the words are out of order: 给我 is misplaced | 妈妈买了一件给我很漂亮的毛衣。 | “给我”还是放错了地方 ~ 给我 is still misplaced | 妈妈买了一件很漂亮的毛衣给。 | 删了“我”，句子不完整了 ~ dropping 我 leaves it unfinished
只要努力学习，才能取得好成绩。 | 只有努力学习，才能取得好成绩。 | “只有”才和“才”搭配，“只要”要和“就”搭配 ~ 只有 pairs with 才; 只要 pairs with 就 | 只要努力学习，也能取得好成绩。 | “只要……也”不能搭配 ~ 只要 does not pair with 也 | 只要努力学习，才能取得更好的成绩。 | 加了“更好”，“只要……才”还在 ~ adding 更好 leaves 只要 … 才
夜深了，天空中闪烁着明亮的月亮和星星。 | 夜深了，天空中挂着明亮的月亮，闪烁着星星。 | 月亮不会“闪烁”，只有星星闪烁 ~ the moon does not twinkle; only stars do | 夜深了，天空中闪烁着明亮的月亮和许多星星。 | 加了“许多”，月亮还在“闪烁” ~ adding 许多 leaves the moon twinkling | 夜深了，天空中闪烁着月亮和星星。 | 删了“明亮的”，月亮还在“闪烁” ~ dropping 明亮的 leaves the moon twinkling
同学们听了老师的话，都纷纷点头表示同意。 | 同学们听了老师的话，纷纷点头表示同意。 | “都”和“纷纷”意思重复，留一个就够了 ~ 都 and 纷纷 repeat each other, and one is enough | 同学们听了老师的话，都纷纷地点头表示同意。 | 加了“地”，“都”和“纷纷”还在一起 ~ adding 地 leaves 都 and 纷纷 together | 同学们听了老师的话，大家都纷纷点头表示同意。 | 加了“大家”，重复得更多了 ~ adding 大家 repeats even more
只要你认真复习，才能考出好成绩。 | 只要你认真复习，就能考出好成绩。 | “只要”要和“就”搭配，“只有”才和“才”搭配 ~ 只要 pairs with 就; it is 只有 that pairs with 才 | 只要你认真复习，所以能考出好成绩。 | “只要”也不能和“所以”搭配 ~ 只要 does not pair with 所以 either | 只要你认真地复习，才能考出好成绩。 | 加了“地”，“只要……才”还是用错了 ~ adding 地 leaves 只要 … 才 still wrong
他的脸上露出了喜悦的歌声。 | 他的脸上露出了喜悦的笑容。 | 歌声是听到的，不能“露出”在脸上 ~ a song is heard and cannot show on a face | 他的脸上露出了喜悦的声音。 | 换成“声音”，声音也不能在脸上露出来 ~ a sound cannot show on a face either | 他的脸上露出了快乐的歌声。 | 换成“快乐”，歌声还是在脸上 ~ putting 快乐 leaves the song on his face
我们参观了科技馆，看到了很多新奇的展品和讲解员的介绍。 | 我们参观了科技馆，看到了很多新奇的展品，听了讲解员的介绍。 | 介绍是听的，不能“看到” ~ an explanation is heard, not seen | 我们参观了科技馆，看到了很多展品和讲解员的介绍。 | 删了“新奇的”，介绍还是“看到”的 ~ dropping 新奇的 leaves the explanation still seen | 我们参观了科技馆，听到了很多新奇的展品和讲解员的介绍。 | 换成“听到”，展品又不能听 ~ with 听到, now the exhibits are heard
我们一定要改掉不良的坏习惯。 | 我们一定要改掉不良的习惯。 | “不良”就是“坏”，意思重复 ~ 不良 means 坏, so it is said twice | 我们一定要改掉很不良的坏习惯。 | 加了“很”，“不良”和“坏”还在一起 ~ adding 很 leaves 不良 and 坏 together | 我们一定要改正不良的坏习惯。 | 换成“改正”，重复还在 ~ putting 改正 leaves the repetition
那天的风景和天气格外晴朗。 | 那天的天气格外晴朗。 | 风景不能说“晴朗”，“晴朗”只说天气 ~ scenery is not 晴朗, which is said only of weather | 那天的风景和天气非常晴朗。 | 换成“非常”，风景还是“晴朗”的 ~ 非常 leaves the scenery still 晴朗 | 那天的风景和天空格外晴朗。 | 换成“天空”，风景还是“晴朗”的 ~ putting 天空 leaves the scenery still 晴朗
不但他会唱歌，而且会跳舞。 | 他不但会唱歌，而且会跳舞。 | 说的是同一个人的两件事，“不但”要放在“他”的后面 ~ two things of one person: 不但 goes after 他 | 不但他会唱歌，而且他也会跳舞。 | 加了“他也”，意思变成了两个人，句子还是不顺 ~ adding 他也 still reads as if of two people, and it is no smoother | 不但他会唱歌，并且会跳舞。 | 换成“并且”，“不但”的位置还是不对 ~ 并且 leaves 不但 still in the wrong place
在这次比赛中，他取得了好成绩，受到了很大的进步。 | 在这次比赛中，他取得了好成绩，有了很大的进步。 | “受到”不能和“进步”搭配 ~ 受到 does not go with 进步 | 在这次比赛中，他取得了好成绩，受到了进步。 | 删了“很大的”，“受到”和“进步”还是合不上 ~ dropping 很大的 leaves 受到 and 进步 still mismatched | 在这次比赛中，他取得了好成绩，受到了很大的表扬和进步。 | 加了“表扬”，“受到……进步”还在 ~ adding 表扬 leaves 受到 … 进步 in place
`;

/** SENTENCE_ORDERS are the paragraphs of grade 5 whose sentences are out of order. */
const SENTENCE_ORDERS = `
①接着放上米饭一起翻炒。②先把鸡蛋打散。③最后撒上葱花。④然后把蛋液倒进锅里炒熟。 | ②④①③ | 按做事的先后，用“先、然后、接着、最后”排好 ~ in the order of the steps: 先, 然后, 接着, 最后 | ②①④③ | 鸡蛋还没下锅就放米饭，“接着”放到了“然后”前面 ~ the rice goes in before the egg: 接着 comes before 然后 | ③②④① | “最后”不能放在开头 ~ 最后 cannot come first
①中午，太阳火辣辣的。②清晨，草叶上挂着露珠。③傍晚，晚霞染红了西边的天空。④夜里，星星眨着眼睛。 | ②①③④ | 按一天的时间，从清晨到中午、傍晚、夜里 ~ by the hours of a day, from dawn to noon, evening and night | ①②③④ | 中午不在清晨前面 ~ noon does not come before dawn | ②③①④ | 傍晚不在中午前面 ~ evening does not come before noon
①一进大门，是一片草坪。②草坪后面是一座温室。③温室旁边有一个荷花池。④我们来到植物园门口。 | ④①②③ | 按游览的路线，从门口往里走 ~ along the way in, from the gate onward | ①④②③ | 还没到门口就写“一进大门” ~ 一进大门 comes before reaching the gate | ④②①③ | “草坪后面”要放在先写了草坪以后 ~ 草坪后面 needs the lawn named first
①他忘了带伞。②放学时下起了大雨。③第二天他感冒了。④他只好淋着雨回家。 | ①②④③ | 按事情的先后，原因在前，结果在后 ~ in the order things happened, cause before result | ①④②③ | 还没下雨就淋着雨回家 ~ he walks home in the rain before it rains | ③①②④ | 感冒是结果，不能放在最前面 ~ the cold is the result and cannot come first
①不久，小树苗长出了新叶。②我们在植树节种下了一棵小树苗。③每天放学，我们都给它浇水。④一个月后，它长高了一大截。 | ②③①④ | 先种下，再照顾，“不久”在前，“一个月后”在后 ~ planted, then tended, 不久 before 一个月后 | ②④③① | “一个月后”要在“不久”后面 ~ 一个月后 comes after 不久 | ①②③④ | 还没种下就长出新叶 ~ it leafs before it is planted
①比赛开始了，我紧张得手心出汗。②老师宣布我们班得了第一名。③同学们一个接一个地跳绳。④比赛结束了。 | ①③④② | 按比赛的经过：开始、比赛、结束、宣布名次 ~ through the contest: start, events, end, result | ①②③④ | 还没比完就宣布了名次 ~ the result comes before the contest | ③①④② | “比赛开始了”要在跳绳之前 ~ 比赛开始了 comes before the skipping
①种子喝饱了水，胀大了。②我把种子放进水里泡了一夜。③过了两天，种子长出了白白的小芽。④我把发芽的种子种进花盆里。 | ②①③④ | 按种子变化的先后：泡水、胀大、发芽、种下 ~ in the order of change: soaked, swollen, sprouted, planted | ①②③④ | 种子还没泡水就胀大了 ~ the seeds swell before they are soaked | ②①④③ | 种进花盆的是发了芽的种子，要先发芽 ~ it is sprouted seeds that are planted, so the sprouting comes first
①大家一起动手，把教室打扫得干干净净。②下午，班主任说明天有客人来参观。③第二天，客人们夸我们的教室真整洁。④放学后，我们留下来大扫除。 | ②④①③ | 先知道有客人来，再大扫除，最后得到夸奖 ~ the news, then the cleaning, then the praise | ④②①③ | 还不知道有客人来，就留下来大扫除 ~ we clean before we hear of the visit | ②①④③ | “放学后留下来”要在“动手打扫”前面 ~ staying after school comes before the cleaning
①天空中乌云密布。②一会儿，豆大的雨点落了下来。③雨过天晴，天边出现了一道彩虹。④接着，雨越下越大。 | ①②④③ | 按下雨的过程：乌云、雨点、大雨、雨后 ~ through the storm: clouds, drops, downpour, after | ①④②③ | “接着”要放在雨开始下以后 ~ 接着 comes after the rain begins | ③①②④ | 彩虹出现在雨后，不能放在开头 ~ the rainbow comes after the rain, not first
①他把书包放在桌上。②小明一进门就喊：“妈妈，我回来了！”③然后拿出作业本，认真写了起来。④妈妈从厨房里笑着走出来。 | ②④①③ | 按回家后的先后：进门、妈妈出来、放书包、写作业 ~ in the order of coming home: in, mother comes, bag down, homework | ①②④③ | 还没进门就放书包 ~ the bag is put down before he comes in | ②③④① | 还没放下书包就写作业，“然后”接不上 ~ homework before the bag is down: 然后 does not follow
①小蝌蚪先长出了两条后腿。②池塘里游来一群黑黑的小蝌蚪。③接着又长出了两条前腿。④后来尾巴不见了，变成了一只小青蛙。 | ②①③④ | 按小蝌蚪变青蛙的过程，“先、接着、后来” ~ through the tadpole's change: 先, 接着, 后来 | ①②③④ | 还没写小蝌蚪出现，就写它长腿 ~ legs grow before the tadpoles appear | ②③①④ | “先”长后腿，“接着”才长前腿 ~ the hind legs come 先, the front 接着
①我们一早来到山脚下。②半山腰有一座亭子，我们在那里歇了一会儿。③终于，我们爬上了山顶，看到了日出。④山路弯弯曲曲，越往上越陡。 | ①④②③ | 按爬山的路线：山脚、山路、半山腰、山顶 ~ along the climb: foot, path, halfway, top | ③①④② | “终于”爬上山顶要放在最后 ~ 终于 reaching the top comes last | ②①④③ | 还没来到山脚下，就在半山腰歇息 ~ resting halfway before reaching the foot
①然后把种子放进土里。②先在花盆里装上松软的土。③最后浇上一点水。④再在上面盖一层薄土。 | ②①④③ | 按种花的先后，用“先、然后、再、最后”排好 ~ in the order of planting: 先, 然后, 再, 最后 | ①②④③ | 土还没装好就放种子，“然后”到了“先”的前面 ~ the seed goes in before the soil: 然后 comes before 先 | ②④①③ | 种子还没放进去就盖土 ~ the soil is covered over before the seed is in
①走进教室，我先把书包放好。②早上七点，我来到学校门口。③接着，我拿出语文书读了起来。④不一会儿，上课铃就响了。 | ②①③④ | 按时间和地点的先后，从校门口到教室，再到上课 ~ by time and place, from the gate into the room and on to the bell | ①②③④ | 还没到学校就“走进教室”了 ~ he walks into the room before reaching the school | ②③①④ | “接着”读书要放在放好书包以后 ~ reading 接着 comes after putting the bag away
①春天，它长出了嫩绿的叶子。②冬天，叶子落光了，它静静地等待着。③秋天，叶子变黄了，一片片飘落下来。④夏天，它枝繁叶茂，像一把大伞。 | ①④③② | 按四季的顺序，春、夏、秋、冬 ~ by the seasons, spring, summer, autumn, winter | ①③④② | 秋天不在夏天前面 ~ autumn does not come before summer | ②①④③ | 叶子还没长出来就先写落光了 ~ the leaves fall before they have grown
①这时，一只小鸟飞过来，落在了树枝上。②院子里有一棵高高的大树。③它叽叽喳喳地叫着，好像在唱歌。④树上的叶子绿油油的。 | ②④①③ | 先写大树和叶子，再写飞来的小鸟和它的叫声 ~ first the tree and its leaves, then the bird that comes and its song | ②①④③ | 小鸟落在树枝上以后，又回头写叶子，“它”就不知道说的是谁了 ~ going back to the leaves after the bird leaves 它 with no clear one to stand for | ①②③④ | 还没写大树，就写“这时”小鸟落在树枝上 ~ the bird lands 这时 on a branch before the tree is named
①所以，我们每天都要吃早饭。②吃了早饭，上午才有精神学习。③早饭是一天中很重要的一顿饭。④不吃早饭，到了第三节课，肚子就饿得咕咕叫了。 | ③②④① | 先说早饭重要，再说吃和不吃的不同，最后用“所以”说出要怎样做 ~ first that breakfast matters, then eating it or not, and last 所以 what to do | ①③②④ | “所以”不能放在开头 ~ 所以 cannot come first | ③④①② | “所以”的后面还在讲理由，结论放早了 ~ the reasons go on after 所以, which comes too early
①我们沿着小路往上爬。②到了山顶，我们看到了美丽的风景。③星期天，爸爸带我去爬山。④爬到半山腰，我累得满头大汗。 | ③①④② | 按爬山的先后，从出发到半山腰，再到山顶 ~ in the order of the climb, from setting out to halfway and the top | ①③④② | 还没说去爬山，就写沿着小路往上爬 ~ climbing the path before saying they went to climb | ③①②④ | 到了山顶以后，又写爬到半山腰 ~ reaching halfway after the top
①它的耳朵长长的，总是竖着。②我家养了一只小白兔。③它最爱吃青菜和胡萝卜。④它的眼睛红红的，像两颗红宝石。 | ②①④③ | 先说养了小白兔，再写它的样子，最后写它爱吃什么 ~ first the rabbit, then its looks, last what it likes to eat | ①②④③ | 还没说是什么动物，就写“它的耳朵” ~ 它的耳朵 before saying what animal it is | ②③①④ | 写样子的两句被吃东西隔开了 ~ the two sentences on its looks are parted by its food
①雨越下越大，路上的行人都跑了起来。②天空中飘来一大片乌云。③不一会儿，雨停了，天边出现了一道彩虹。④接着，下起了小雨。 | ②④①③ | 按下雨的先后，从乌云到小雨、大雨，再到雨停 ~ in the order of the rain, from cloud to drizzle, downpour and its end | ②①④③ | 小雨要在大雨前面 ~ the drizzle comes before the downpour | ④②①③ | “接着”不能放在开头，乌云要先来 ~ 接着 cannot come first; the cloud comes before
`;

/** PAGE_FORM are the questions of grade 6 on the form of a page: letters, notices, notes and the squares of composition paper. */
const PAGE_FORM = `
写书信时，称呼应该写在哪里？ ~ Where does the greeting of a letter go? | 第一行顶格写，后面加冒号 | 称呼单独占一行，顶格写 ~ the greeting has a line of its own, at the margin | 第一行空两格写 | 空两格写的是正文每段的开头 ~ indenting two squares is for each paragraph of the body | 写在信的最后 | 信的最后写的是署名和日期 ~ the end of a letter has the name and the date
书信正文的第一行怎样写？ ~ How is the first line of a letter's body written? | 另起一行，空两格写 | 正文每段开头都空两格 ~ every paragraph of the body is indented two squares | 顶格写 | 顶格写的是称呼 ~ the margin is for the greeting | 接在称呼的同一行写 | 称呼单独占一行，正文要另起一行 ~ the greeting has its own line, and the body starts a new one
书信的署名写在哪里？ ~ Where does the signature of a letter go? | 正文下面的右边，日期写在署名下面 | 署名和日期写在信的右下方 ~ name and date go at the bottom right | 第一行的左边 | 第一行左边顶格写的是称呼 ~ the top left is for the greeting | 正文的中间 | 正文中间不写署名 ~ no name goes in the middle of the body
书信结尾的“此致”“敬礼”怎样写？ ~ How are 此致 and 敬礼 written at a letter's end? | “此致”另起一行空两格，“敬礼”再另起一行顶格写 | 这是书信祝颂语常用的格式 ~ this is the usual form of the closing | 两个词都写在正文最后一行的末尾 | “敬礼”要另起一行顶格写 ~ 敬礼 needs a line of its own at the margin | 都写在信的第一行 | 祝颂语写在正文后面，不在开头 ~ the closing follows the body, not the top
通知的标题“通知”两个字写在哪里？ ~ Where does the heading 通知 go? | 第一行正中间 | 标题写在第一行的中间 ~ the heading is centred on the first line | 第一行顶格 | 顶格写的是称呼，不是标题 ~ the margin is for a greeting, not the heading | 最后一行的右边 | 右下方写的是发通知的单位和日期 ~ the bottom right is for who sends it and the date
通知的日期写在哪里？ ~ Where does the date of a notice go? | 发通知单位的下面，靠右 | 落款的单位在上，日期在下，都靠右写 ~ the sender above, the date below, both to the right | 标题的前面 | 标题前面不写日期 ~ nothing goes before the heading | 正文的第一句 | 日期属于落款，不放在正文开头 ~ the date belongs to the sign-off, not the body
作文的题目写在哪里？ ~ Where does the title of a composition go? | 第一行中间 | 题目写在第一行的中间 ~ the title is centred on the first line | 第一行顶格 | 题目不顶格写 ~ a title is not written at the margin | 第二行空两格 | 空两格是正文段落的开头 ~ indenting two squares begins a paragraph
写作文时，每一段的开头怎样写？ ~ How does each paragraph of a composition begin? | 空两格 | 每段开头空两格，一看就知道分段 ~ each paragraph is indented two squares, so the breaks show | 顶格写 | 顶格写看不出哪里分段 ~ at the margin the breaks do not show | 空一格 | 段落开头要空两格，不是一格 ~ a paragraph is indented two squares, not one
在方格纸上，句号、逗号怎样写？ ~ On squared paper, how are the full stop and the comma written? | 单独占一格，写在格子的左下方 | 点号一般占一格，写在左下方 ~ such marks take a square each, at its bottom left | 和前一个字挤在同一格里 | 标点要单独占一格 ~ a mark takes a square of its own | 写在格子的正中间 | 句号、逗号要写在格子的左下方，不在正中 ~ they go at the bottom left of the square, not the centre
逗号、句号能不能写在一行的开头？ ~ May a comma or full stop begin a line? | 不能，要写在上一行最后一个字的格子里 | 点号不能出现在一行的开头 ~ such marks may not begin a line | 能，写在哪里都可以 | 点号放在行首不合规范 ~ a mark at the start of a line is against the rules | 能，但是要先空一格 | 空一格再写点号也不对 ~ leaving a square first does not mend it
前引号、前书名号能不能写在一行的最后？ ~ May an opening quotation mark or title mark end a line? | 不能，要移到下一行的开头 | 前引号、前书名号不能单独留在一行的末尾 ~ an opening mark may not be left at the end of a line | 能，没有关系 | 前半个引号留在行末，和后面的字分开了，不合规范 ~ left at the end it is cut off from its words | 能，但要写得小一点 | 写小一点也不合规范 ~ writing it smaller does not mend it
省略号和破折号在方格纸上占几格？ ~ How many squares do the ellipsis and the dash take? | 两格 | 省略号和破折号都占两格 ~ both take two squares | 一格 | 它们比较长，要占两格 ~ they are long and take two | 三格 | 规范是占两格，不是三格 ~ the rule is two, not three
写请假条时，请假人的名字写在哪里？ ~ In a leave note, where does one's name go? | 正文下面的右边，日期写在名字下面 | 请假条的落款写在右下方 ~ the sign-off of a note is at the bottom right | 第一行顶格 | 第一行顶格写的是称呼，比如“王老师：” ~ the top left is for the greeting, such as 王老师： | 正文的最前面 | 正文开头写的是请假的原因 ~ the body opens with the reason for leave
写通知时，标题“通知”写在哪里？ ~ Where does the title 通知 of a notice go? | 第一行的正中间 | 标题写在第一行中间，让人一眼看到 ~ the title goes in the middle of the first line, seen at a glance | 第一行顶格写 | 顶格写的是书信的称呼，通知的标题要写在中间 ~ the margin is for a letter's greeting; a notice's title goes in the middle | 写在通知的最后 | 最后写的是发通知的单位和日期 ~ the end has who sends it and the date
通知的最后要写些什么？ ~ What goes at the end of a notice? | 右下方写发通知的单位或人，下面写日期 | 通知要让人知道是谁发的、什么时候发的 ~ a notice says who sent it and when | 左下方写“此致敬礼” | “此致敬礼”是书信的祝颂语，通知不写 ~ 此致敬礼 closes a letter, not a notice | 什么也不用写 | 不写发通知的人和日期，别人就不知道是谁、什么时候通知的 ~ without the sender and date no one knows who sent it or when
写留言条时，第一行写什么？ ~ What goes on the first line of a note left for someone? | 顶格写留言给谁，后面加冒号 | 留言条和书信一样，先写称呼 ~ like a letter, a note starts with the greeting | 正中间写“留言条”三个字 | 留言条一般不写标题，第一行写称呼 ~ a note has no title as a rule; the first line is the greeting | 写留言的日期 | 日期写在留言条的最后 ~ the date goes at the end of the note
在方格纸上写作文，题目写在哪里？ ~ Where does the title go on composition paper? | 第一行的中间 | 题目单独占一行，写在中间 ~ the title has a line of its own, in the middle | 第一行顶格写 | 题目不顶格，要写在中间 ~ the title is not at the margin but in the middle | 和正文写在同一行 | 题目单独占一行，正文另起一行 ~ the title has its own line, and the body starts a new one
在方格纸上写作文，逗号、句号怎样写？ ~ How are commas and full stops written on composition paper? | 一个标点占一格，写在格子的左下方 | 标点也要占一格，写在左下方 ~ a mark takes a square, at its bottom left | 写在两个字的中间，不占格 | 标点要单独占一格 ~ a mark takes a square of its own | 写在格子的正中间 | 逗号、句号写在格子的左下方，不写在中间 ~ commas and stops go at the bottom left, not the middle
在方格纸上写作文，逗号正好落在一行的第一格，怎么办？ ~ On composition paper, what if a comma falls in the first square of a line? | 把它写在上一行最后一格里，和字挤在一起 | 逗号、句号不能写在一行的开头 ~ a comma or stop never starts a line | 就写在这一行的第一格 | 逗号、句号不能出现在一行的开头 ~ a comma or stop may not open a line | 空着这一格，写在第二格 | 空格会让人以为是新的一段 ~ an empty square looks like a new paragraph
写请假条时，请假的理由应该怎样写？ ~ How is the reason written in a note asking for leave? | 简单写清楚为什么请假、请几天 | 请假条要让老师知道原因和时间 ~ the note tells the teacher why and for how long | 写得越长越好，把事情的经过都写出来 | 请假条要简明，不用写事情的经过 ~ it should be brief, without the whole story | 不用写理由，只写请几天 | 不写理由，老师就不知道为什么请假 ~ without a reason the teacher cannot know why
`;

/** PUNCTUATION are the sentences of grade 6 with one misused mark. */
const PUNCTUATION = `
你喜欢春天，还是喜欢秋天。 | 你喜欢春天，还是喜欢秋天？ | 这是选择问句，句末要用问号 ~ it asks a choice and ends with a question mark | 你喜欢春天？还是喜欢秋天？ | 选择问句中间用逗号，问号只在句末 ~ a choice question has a comma in the middle and one question mark at the end | 你喜欢春天，还是喜欢秋天！ | 这是问句，不是感叹 ~ it asks; it does not exclaim
我家养了小猫，小狗，小兔。 | 我家养了小猫、小狗、小兔。 | 并列的词语之间用顿号 ~ words in a series are parted by the enumeration comma | 我家养了小猫；小狗；小兔。 | 分号用在并列的分句之间，不用在词语之间 ~ the semicolon parts clauses, not words | 我家养了：小猫，小狗，小兔。 | 加了冒号，词语之间还是逗号 ~ adding a colon leaves the commas between words
老师说：“明天去春游”。 | 老师说：“明天去春游。” | 引用的是完整的话，句号要放在引号里面 ~ a whole sentence is quoted, so its full stop goes inside the quotes | 老师说：“明天去春游”！ | 换成感叹号，标点还在引号外面 ~ an exclamation mark is still outside the quotes | 老师说，“明天去春游”。 | 提示语在前要用冒号，句号也还在引号外面 ~ a lead-in before a quotation takes a colon, and the stop is still outside
他问我今天去不去图书馆？ | 他问我今天去不去图书馆。 | 问话只是句子的一部分，全句是陈述的，句末用句号 ~ the question is only part of a statement, which ends with a full stop | 他问我今天去不去图书馆， | 句子已经说完了，句末不能用逗号 ~ the sentence is complete, so it cannot end with a comma | 他问我今天去不去图书馆！ | 这句话不是感叹 ~ the sentence does not exclaim
春天来了，小草绿了，花儿开了，燕子飞回来了， | 春天来了，小草绿了，花儿开了，燕子飞回来了。 | 话说完了，句末要用句号，不能用逗号 ~ the sentence is finished and ends with a full stop, not a comma | 春天来了，小草绿了，花儿开了，燕子飞回来了； | 句子结束不用分号 ~ a semicolon does not end a sentence | 春天来了，小草绿了，花儿开了，燕子飞回来了、 | 顿号不能放在句末 ~ the enumeration comma cannot end a sentence
春天，桃花开了，夏天，荷花开了。 | 春天，桃花开了；夏天，荷花开了。 | 两个并列的分句里已经有逗号，分句之间要用分号 ~ the two parallel clauses already hold commas, so a semicolon parts them | 春天、桃花开了；夏天、荷花开了。 | 句子里的停顿不能改成顿号 ~ a pause within a clause is not an enumeration comma | 春天，桃花开了；夏天，荷花开了； | 句子说完了，句末不能用分号 ~ a finished sentence does not end with a semicolon
这里的风景多美啊。 | 这里的风景多美啊！ | 这是感叹句，句末要用感叹号 ~ it exclaims and ends with an exclamation mark | 这里的风景多美啊？ | 这不是问句 ~ it does not ask | 这里的风景，多美啊。 | 加了逗号，句末还是句号 ~ adding a comma leaves the full stop
我们班有三个兴趣小组，美术组、音乐组和科技组。 | 我们班有三个兴趣小组：美术组、音乐组和科技组。 | 后面是对“三个兴趣小组”的具体说明，要用冒号 ~ what follows spells out the three groups and takes a colon | 我们班有三个兴趣小组；美术组、音乐组和科技组。 | 分号不能引出说明 ~ a semicolon does not introduce a list | 我们班有三个兴趣小组，美术组，音乐组和科技组。 | 词语之间改成逗号，前面的逗号也没改 ~ commas between the names, and the first comma left as it was
一年有春、夏、秋、冬，四个季节。 | 一年有春、夏、秋、冬四个季节。 | “春、夏、秋、冬”和“四个季节”说的是一样东西，中间不能停顿 ~ the four names and 四个季节 are one thing and take no pause between | 一年有春，夏，秋，冬，四个季节。 | 把顿号改成逗号，更不对了 ~ turning the enumeration commas into commas makes it worse | 一年有春、夏、秋、冬：四个季节。 | 这里不需要冒号 ~ no colon is wanted here
小明高兴地说：“我考了一百分”！ | 小明高兴地说：“我考了一百分！” | 感叹号属于引用的话，要放在引号里面 ~ the exclamation belongs to the quoted words and goes inside | 小明高兴地说，“我考了一百分”！ | 提示语后要用冒号，感叹号也还在引号外面 ~ the lead-in takes a colon, and the mark is still outside | 小明高兴地说：“我考了一百分”。 | 换成句号，标点还在引号外，语气也不对 ~ a full stop is still outside the quotes and loses the tone
文具店里有铅笔、橡皮、尺子……等文具。 | 文具店里有铅笔、橡皮、尺子等文具。 | 省略号和“等”意思重复，不能一起用 ~ the ellipsis and 等 say the same and are not used together | 文具店里有铅笔、橡皮、尺子……等等文具。 | 换成“等等”，还是和省略号重复 ~ 等等 still repeats the ellipsis | 文具店里有铅笔，橡皮，尺子……等文具。 | 改了顿号，省略号和“等”还在一起 ~ changing the commas leaves the ellipsis with 等
妈妈问我：“作业写完了吗。” | 妈妈问我：“作业写完了吗？” | 妈妈问的是问句，引号里面要用问号 ~ Mother asks, so the quotation ends with a question mark | 妈妈问我：“作业写完了吗”？ | 问号是引用的话里的，要放在引号里面 ~ the question mark belongs inside the quotes | 妈妈问我：“作业写完了吗！” | 这是问话，不是感叹 ~ it asks; it does not exclaim
老师说：同学们，明天去春游。 | 老师说：“同学们，明天去春游。” | 老师说的原话要加引号 ~ the teacher's own words are put in quotation marks | 老师说，同学们，明天去春游。 | 冒号改成逗号，原话还是没有引号 ~ a comma for the colon still leaves the words unquoted | 老师说：同学们！明天去春游。 | 加了叹号，原话还是没有引号 ~ an exclamation mark still leaves the words unquoted
我读了鲁迅先生的“故乡”，很受感动。 | 我读了鲁迅先生的《故乡》，很受感动。 | 文章的题目要用书名号 ~ the title of a work takes title marks | 我读了鲁迅先生的故乡，很受感动。 | 去掉引号，题目没有标出来，读起来像是鲁迅的家乡 ~ without marks it reads as Lu Xun's home town | 我读了鲁迅先生的‘故乡’，很受感动。 | 换成单引号，题目还是要用书名号 ~ single quotation marks are still not title marks
天这么冷，你怎么只穿了一件衬衫呀。 | 天这么冷，你怎么只穿了一件衬衫呀？ | 这是问句，句末要用问号 ~ it asks, so it ends with a question mark | 天这么冷！你怎么只穿了一件衬衫呀。 | 把逗号改成叹号，句末还是句号 ~ changing the comma leaves the full stop at the end | 天这么冷，你怎么只穿了一件衬衫呀； | 分号不能用在句末 ~ a semicolon cannot end a sentence
我们走了七、八里路，才到了山脚下。 | 我们走了七八里路，才到了山脚下。 | 相邻的两个数连在一起表示大概的数，中间不用顿号 ~ two neighbouring numbers for a rough count take no mark between them | 我们走了七，八里路，才到了山脚下。 | 换成逗号也不对，中间什么标点都不用 ~ a comma is no better: nothing goes between them | 我们走了七、八里路。才到了山脚下。 | 改了后面的逗号，顿号还在 ~ changing the later comma leaves the enumeration comma in place
我不知道他为什么没来？ | 我不知道他为什么没来。 | 句子里有“为什么”，可整句话是告诉别人自己不知道，不是在问，要用句号 ~ 为什么 is inside, but the whole sentence tells rather than asks, so it ends with a full stop | 我不知道，他为什么没来？ | 加了逗号，句末的问号还是错的 ~ adding a comma leaves the wrong question mark | 我不知道他为什么没来！ | 这里没有强烈的感情，不用叹号 ~ there is no strong feeling, so no exclamation mark
我喜欢唱歌、他喜欢跳舞。 | 我喜欢唱歌，他喜欢跳舞。 | 两个分句之间的停顿要用逗号，顿号只用在并列的词语之间 ~ clauses are parted by a comma; the enumeration comma is only for words in a series | 我喜欢唱歌、他喜欢跳舞！ | 换了句末的标点，顿号还在 ~ changing the end mark leaves the enumeration comma | 我喜欢唱歌：他喜欢跳舞。 | 冒号用来提起下文，这里前后是并列的两件事 ~ a colon brings in what follows, but these are two things side by side
请把门关上？ | 请把门关上。 | 这是请别人做事，不是在问，不用问号 ~ it asks someone to do something and is no question, so no question mark | 请把门关上； | 分号不能用在句末 ~ a semicolon cannot end a sentence | 请，把门关上？ | 加了逗号，问号还在 ~ adding a comma leaves the question mark
我参加了学校的《读书节》活动。 | 我参加了学校的读书节活动。 | 读书节是活动的名称，不是书和文章，不用书名号 ~ 读书节 names an event, not a book or a piece of writing, so it takes no title marks | 我参加了学校的《读书节活动》。 | 把书名号扩大了，还是用错了 ~ widening the title marks is still wrong | 我参加了学校的〈读书节〉活动。 | 换成单书名号，还是书名号 ~ single title marks are still title marks
`;

/** PARTS_AND_PAIRS are the sentences of grade 8 with a part missing or words that do not go together, each with one fault. */
const PARTS_AND_PAIRS = `
下午，全校师生在操场上一个隆重的开学典礼。 | 下午，全校师生在操场上举行了一个隆重的开学典礼。 | 句子缺了谓语，没说师生在操场上做什么 ~ the verb is missing: it does not say what they did on the playground | 下午，全校师生在操场上一个非常隆重的开学典礼。 | 加了“非常”，句子还是缺谓语 ~ adding 非常 still leaves out the verb | 上午，全校师生在操场上一个隆重的开学典礼。 | 换成“上午”，句子还是缺谓语 ~ putting 上午 for 下午 still leaves out the verb
我们能不能赢得这场比赛，取决于大家团结一心。 | 我们能不能赢得这场比赛，取决于大家能不能团结一心。 | 前面的“能不能”有两面，后面只说了一面，前后不对应 ~ 能不能 has two sides and what follows only one | 我们能不能赢得这场比赛，完全取决于大家团结一心。 | 加了“完全”，两面对一面的毛病还在 ~ adding 完全 leaves two sides against one | 我们能不能赢得这次比赛，取决于大家团结一心。 | 换成“这次”，前后还是不对应 ~ putting 这次 for 这场 leaves the sides unmatched
爷爷那慈祥的笑声，常常浮现在我的眼前。 | 爷爷那慈祥的笑容，常常浮现在我的眼前。 | 笑声是听到的，不能“浮现在眼前”，搭配不当 ~ a laugh is heard and cannot rise before the eyes | 爷爷那爽朗的笑声，常常浮现在我的眼前。 | 换了形容词，笑声还是“浮现在眼前” ~ another adjective leaves the laugh before the eyes | 爷爷那慈祥的笑声，时时浮现在我的眼前。 | 换成“时时”，搭配不当还在 ~ 时时 leaves the mismatch
在老师的帮助下，我的写作水平有了明显的改进。 | 在老师的帮助下，我的写作水平有了明显的提高。 | “水平”只能说“提高”，不能说“改进” ~ a level is raised with 提高, not 改进 | 在老师耐心的帮助下，我的写作水平有了明显的改进。 | 加了“耐心的”，“水平”和“改进”还是不搭配 ~ adding 耐心的 leaves 水平 with 改进 | 在老师的帮助下，我的写作水平有了很大的改进。 | 换成“很大”，搭配还是不当 ~ 很大 leaves the mismatch
学校开展了“好书伴我成长”，同学们热情很高。 | 学校开展了“好书伴我成长”读书活动，同学们热情很高。 | 开展的是活动，句子缺了“活动”这个中心词 ~ one carries out an activity, and the word 活动 is missing | 学校开展了“好书伴我成长”，同学们的热情很高。 | 加了“的”，开展了什么还是没说完 ~ adding 的 still leaves what was carried out unsaid | 学校举行了“好书伴我成长”，同学们热情很高。 | 换成“举行”，还是没说举行了什么 ~ 举行 still does not say what was held
他用颤抖的双手，接过了奖状和同学们的祝贺。 | 他用颤抖的双手接过了奖状，也接受了同学们的祝贺。 | 祝贺不能“接过”，“接过”只能和奖状搭配 ~ one cannot take congratulations in one's hands: 接过 goes only with the certificate | 他用颤抖的双手，接过了奖状和同学们热烈的祝贺。 | 加了“热烈的”，祝贺还是被“接过” ~ adding 热烈的 still has the congratulations handed over | 他用双手，接过了奖状和同学们的祝贺。 | 删了“颤抖的”，没有改到错处 ~ dropping 颤抖的 does not touch the fault
我们一定要发扬勤俭节约。 | 我们一定要发扬勤俭节约的好传统。 | “发扬”的是传统、精神，句子缺了宾语的中心词 ~ 发扬 needs a word such as 传统 after it, and it is missing | 我们一定要大力发扬勤俭节约。 | 加了“大力”，宾语还是缺 ~ adding 大力 leaves the object missing | 我们一定要继承勤俭节约。 | 换成“继承”，还是缺宾语的中心词 ~ 继承 still lacks its object
他的家乡风景优美，人们热情好客，物产丰富。 | 他的家乡风景优美，物产丰富，人们热情好客。 | “物产丰富”跟在“人们”后面，说成了人们物产丰富，搭配不当 ~ placed after 人们, 物产丰富 is said of the people | 他的家乡风景优美，人们非常热情好客，物产丰富。 | 加了“非常”，“人们……物产丰富”还在 ~ adding 非常 leaves 人们 … 物产丰富 | 他的家乡风景秀丽，人们热情好客，物产丰富。 | 换了“秀丽”，没有改到错处 ~ 秀丽 does not touch the fault
这次活动增强了同学们的环保。 | 这次活动增强了同学们的环保意识。 | “增强”的是意识，缺了“意识”这个中心词 ~ one strengthens an awareness, and 意识 is missing | 这次活动大大增强了同学们的环保。 | 加了“大大”，中心词还是缺 ~ adding 大大 leaves the head word missing | 这次活动提高了同学们的环保。 | 换成“提高”，还是没说提高了什么 ~ 提高 still does not say what was raised
春节期间，商场里的人流量熙熙攘攘。 | 春节期间，商场里的人熙熙攘攘。 | “熙熙攘攘”说的是人来人往，不能和“人流量”这个数量搭配 ~ 熙熙攘攘 describes crowds, not a figure such as 人流量 | 春节期间，商场里的人流量非常熙熙攘攘。 | 加了“非常”，搭配不当还在 ~ adding 非常 leaves the mismatch | 国庆期间，商场里的人流量熙熙攘攘。 | 换了时间，没有改到错处 ~ another holiday does not touch the fault
他养成了每天早上起来锻炼身体的好方法。 | 他养成了每天早上起来锻炼身体的好习惯。 | “养成”的是习惯，不能“养成方法” ~ one forms a habit, not a method | 他养成了每天早上起来锻炼身体的好办法。 | 换成“办法”，还是不能“养成” ~ 办法 still cannot be formed | 他学会了每天早上起来锻炼身体的好方法。 | 改了动词，意思也变了：原句说的是坚持锻炼的习惯 ~ changing the verb changes the meaning: the sentence was about a habit of exercising
人们坐在院子里，吃着西瓜和凉风。 | 人们坐在院子里，吃着西瓜，吹着凉风。 | 凉风不能“吃”，要用“吹” ~ a breeze is not eaten; it blows | 人们坐在院子里，吃着甜甜的西瓜和凉风。 | 加了“甜甜的”，凉风还是被“吃” ~ adding 甜甜的 leaves the breeze eaten | 人们坐在院子里，吃着西瓜和习习的凉风。 | 加了“习习的”，搭配不当还在 ~ adding 习习的 leaves the mismatch
看了这部电影，给了我很大的启发。 | 看了这部电影，我受到了很大的启发。 | 句子缺了主语，不知道是什么给了“我”启发 ~ the subject is missing: it does not say what gave the insight | 看了这部电影，给了我非常大的启发。 | 换成“非常大”，句子还是缺主语 ~ 非常大 still leaves out the subject | 看了这部感人的电影，给了我很大的启发。 | 加了“感人的”，还是缺主语 ~ adding 感人的 still leaves out the subject
我们要不断提高自己的写作。 | 我们要不断提高自己的写作水平。 | “提高”的宾语不完整，要提高的是“写作水平” ~ the object is incomplete: what is raised is 写作水平 | 我们要不断地提高自己的写作。 | 加了“地”，宾语还是不完整 ~ adding 地 leaves the object incomplete | 我们要不断提高大家的写作。 | 换成“大家”，宾语还是不完整 ~ putting 大家 leaves the object incomplete
他那双明亮的眼睛，消失在茫茫的人群中。 | 他那瘦小的身影，消失在茫茫的人群中。 | “眼睛”不能“消失在人群中”，主语和谓语搭配不当 ~ eyes do not vanish into a crowd: subject and verb do not match | 他那双明亮的大眼睛，消失在茫茫的人群中。 | 加了“大”，还是眼睛消失在人群中 ~ adding 大 still has the eyes vanishing | 他那双明亮的眼睛，渐渐消失在茫茫的人群中。 | 加了“渐渐”，搭配还是不当 ~ adding 渐渐 leaves the mismatch
大家对他的发言提出了热烈的讨论。 | 大家对他的发言展开了热烈的讨论。 | “提出”不能和“讨论”搭配，讨论是“展开”的 ~ 提出 does not go with 讨论, which is 展开 | 大家对他的发言提出了激烈的讨论。 | 换成“激烈”，“提出讨论”还是搭配不当 ~ 激烈 leaves 提出 … 讨论 mismatched | 大家对他的发言都提出了热烈的讨论。 | 加了“都”，搭配还是不当 ~ adding 都 leaves the mismatch
是否保持良好的心态，是考试取得好成绩的关键。 | 保持良好的心态，是考试取得好成绩的关键。 | 前面的“是否”有两面，后面只说了一面，前后不对应 ~ 是否 has two sides and what follows only one | 是否保持一个良好的心态，是考试取得好成绩的关键。 | 加了“一个”，两面对一面的毛病还在 ~ adding 一个 leaves two sides against one | 是否保持良好的心态，是考试取得好成绩的重要关键。 | 加了“重要”，毛病还在，又多了重复 ~ adding 重要 leaves the fault and adds a repetition
学校举行了庆祝建校六十周年。 | 学校举行了庆祝建校六十周年的活动。 | “举行”的宾语不完整，没说举行了什么 ~ the object of 举行 is incomplete: it does not say what was held | 学校隆重举行了庆祝建校六十周年。 | 加了“隆重”，宾语还是不完整 ~ adding 隆重 leaves the object incomplete | 学校在礼堂举行了庆祝建校六十周年。 | 加了“在礼堂”，宾语还是不完整 ~ adding 在礼堂 leaves the object incomplete
我们学校的图书馆，是同学们最喜欢去读书。 | 我们学校的图书馆，是同学们最喜欢去读书的地方。 | 主语“图书馆”和后面对不上，缺了“的地方” ~ the subject has nothing to match: 的地方 is missing | 我们学校的图书馆，是同学们非常喜欢去读书。 | 换成“非常”，还是缺了“的地方” ~ 非常 still leaves 的地方 missing | 我们学校的新图书馆，是同学们最喜欢去读书。 | 加了“新”，还是缺了“的地方” ~ adding 新 still leaves 的地方 missing
这次比赛，我们班取得了很大的成绩。 | 这次比赛，我们班取得了很好的成绩。 | “成绩”不能说“很大”，要说“很好”或“优异” ~ 成绩 is not 很大 but 很好 or 优异 | 这次比赛，我们班取得了非常大的成绩。 | 换成“非常大”，搭配还是不当 ~ 非常大 leaves the mismatch | 这次比赛，我们班获得了很大的成绩。 | 换成“获得”，“很大的成绩”还在 ~ 获得 leaves 很大的成绩 in place
`;

/** ORDER_AND_LOGIC are the sentences of grade 8 with words out of order, mixed patterns, repetition or faulty logic, each with one fault. */
const ORDER_AND_LOGIC = `
写作文时，切忌不要照抄别人的文章。 | 写作文时，切忌照抄别人的文章。 | “切忌”已经是“千万不要”，再加“不要”，意思就说反了 ~ 切忌 already means “never”, and adding 不要 reverses it | 写作文时，切忌不要抄袭别人的文章。 | 换成“抄袭”，意思还是反的 ~ 抄袭 leaves the meaning reversed | 写作文时，一定切忌不要照抄别人的文章。 | 加了“一定”，“切忌不要”还在 ~ adding 一定 leaves 切忌不要
他的成功，靠的是勤奋取得的。 | 他的成功，靠的是勤奋。 | “靠的是……”和“是……取得的”两种说法糅在了一起 ~ “what it rests on is …” and “it was won by …” are mixed | 他的成功，靠的是长期的勤奋取得的。 | 加了“长期的”，两种说法还是糅在一起 ~ adding 长期的 leaves the two patterns mixed | 他的成功，全靠的是勤奋取得的。 | 加了“全”，没有改到错处 ~ adding 全 does not touch the fault
我们对这个问题已经充分地进行了讨论。 | 我们已经对这个问题进行了充分的讨论。 | “充分”说的是讨论，放错了位置，语序不当 ~ 充分 belongs to the discussion and is misplaced | 我们对这个问题已经非常充分地进行了讨论。 | 加了“非常”，语序还是不对 ~ adding 非常 leaves the order wrong | 我们对这个问题充分地已经进行了讨论。 | 挪了“已经”，语序更乱了 ~ moving 已经 makes the order worse
他是一位优秀的有二十多年教龄的语文老师。 | 他是一位有二十多年教龄的优秀语文老师。 | 几个修饰语的顺序不对，说经历的短语应放在“优秀”前面 ~ the modifiers are out of order: the phrase of experience goes before 优秀 | 他是一位很优秀的有二十多年教龄的语文老师。 | 加了“很”，顺序还是不对 ~ adding 很 leaves the order wrong | 他是一位优秀的语文有二十多年教龄的老师。 | 把短语挪到“语文”后面，句子更不通了 ~ moving the phrase after 语文 makes it worse
公园里的花有红的、黄的、紫的，五颜六色，色彩缤纷。 | 公园里的花有红的、黄的、紫的，五颜六色。 | “五颜六色”和“色彩缤纷”意思重复 ~ 五颜六色 and 色彩缤纷 say the same | 公园里的花有红的、黄的、紫的，五颜六色，五彩缤纷。 | 换成“五彩缤纷”，还是重复 ~ 五彩缤纷 still repeats | 公园里的花有红的、黄的、紫的，真是五颜六色，色彩缤纷。 | 加了“真是”，重复还在 ~ adding 真是 leaves the repetition
在场的所有观众，几乎都被感动得流下了眼泪。 | 在场的观众，几乎都被感动得流下了眼泪。 | “所有”是全部，“几乎”是差一点全部，前后矛盾 ~ 所有 is all and 几乎 nearly all: they contradict | 在场的所有观众，差不多都被感动得流下了眼泪。 | 换成“差不多”，矛盾还在 ~ 差不多 leaves the contradiction | 在场的所有观众，几乎都被深深地感动得流下了眼泪。 | 加了“深深地”，矛盾还在 ~ adding 深深地 leaves the contradiction
我喜欢读书，尤其是小说、散文、诗歌和文学作品。 | 我喜欢读书，尤其是小说、散文和诗歌。 | 小说、散文、诗歌都属于文学作品，不能和它并列 ~ novels, essays and poems are literature and cannot stand beside it | 我喜欢读书，尤其是小说、散文、诗歌和优秀的文学作品。 | 加了“优秀的”，不同层次的概念还是并列 ~ adding 优秀的 leaves a whole beside its parts | 我喜欢读书，尤其是小说、诗歌和文学作品。 | 删了“散文”，“文学作品”还和小说、诗歌并列 ~ dropping 散文 leaves 文学作品 beside its parts
小王和小李的妈妈都是医生。 | 小王的妈妈和小李的妈妈都是医生。 | 可以理解成小王和小李的妈妈两个人，也可以理解成两个人的妈妈，意思不明 ~ it may mean Xiao Wang and Xiao Li's mother, or the two boys' mothers | 小王和小李的妈妈也都是医生。 | 加了“也”，两种理解还在 ~ adding 也 leaves both readings | 小王和小李的妈妈都是好医生。 | 加了“好”，意思还是不明 ~ adding 好 leaves it unclear
不但他学习成绩好，而且品德也很高尚。 | 他不但学习成绩好，而且品德也很高尚。 | 前后说的是同一个人，“不但”应放在主语“他”的后面 ~ both halves are about one person, so 不但 goes after 他 | 不但他学习成绩很好，而且品德也很高尚。 | 加了“很”，关联词的位置还是错的 ~ adding 很 leaves the connective misplaced | 不但他学习成绩好，并且品德也很高尚。 | 换成“并且”，“不但”的位置还是错的 ~ 并且 leaves 不但 misplaced
学校把这个任务交给了刚毕业的一位年轻老师。 | 学校把这个任务交给了一位刚毕业的年轻老师。 | 数量词“一位”放错了位置，应放在几个修饰语的最前面 ~ the measure phrase 一位 should lead the modifiers | 学校把这个任务交给了刚毕业的年轻的一位老师。 | 挪到“老师”前面，句子更不通了 ~ moving it before 老师 makes it worse | 学校把这个任务交给了刚毕业的一位很年轻的老师。 | 加了“很”，“一位”的位置还是错的 ~ adding 很 leaves 一位 misplaced
由于干旱，今年小麦的产量比去年降低了一倍。 | 由于干旱，今年小麦的产量比去年降低了一半。 | 减少不能用“倍”来说，“降低了一倍”不合逻辑 ~ a fall cannot be counted in 倍, times: 降低了一倍 makes no sense | 由于干旱，今年小麦的产量比去年降低了两倍。 | 换成“两倍”，更不合逻辑 ~ 两倍 makes even less sense | 由于干旱，今年小麦的产量比去年大约降低了一倍。 | 加了“大约”，毛病还在 ~ adding 大约 leaves the fault
这次活动的目的是为了让同学们了解家乡的历史。 | 这次活动的目的是让同学们了解家乡的历史。 | “目的是”和“为了”意思重复，糅在了一起 ~ 目的是 and 为了 both state the aim and are mixed | 这次活动的目的是为了让同学们更好地了解家乡的历史。 | 加了“更好地”，“目的是为了”还在 ~ adding 更好地 leaves 目的是为了 | 这次活动的目的就是为了让同学们了解家乡的历史。 | 加了“就”，重复还在 ~ adding 就 leaves the repetition
我们要及时解决并发现问题。 | 我们要及时发现并解决问题。 | 先发现问题，才能解决问题，语序颠倒了 ~ problems are found before they are solved: the order is reversed | 我们要及时地解决并发现问题。 | 加了“地”，语序还是颠倒的 ~ adding 地 leaves the order reversed | 我们要及时解决并发现各种问题。 | 加了“各种”，语序还是颠倒的 ~ adding 各种 leaves the order reversed
他之所以成绩好，是因为他很努力的缘故。 | 他之所以成绩好，是因为他很努力。 | “是因为……”和“……的缘故”两种说法糅在了一起 ~ 是因为 … and … 的缘故 are mixed | 他之所以成绩好，是因为他非常努力的缘故。 | 换成“非常”，两种说法还是糅在一起 ~ 非常 leaves the two patterns mixed | 他之所以成绩这么好，是因为他很努力的缘故。 | 加了“这么”，没有改到错处 ~ adding 这么 does not touch the fault
谁也不能否认他不是一个好学生。 | 谁也不能否认他是一个好学生。 | 三重否定，意思说反了，成了说他不是好学生 ~ three negatives reverse it, so it says he is not a good student | 谁都不能否认他不是一个好学生。 | 换成“谁都”，否定还是太多 ~ 谁都 leaves too many negatives | 谁也不能否认他不是一个优秀的学生。 | 换成“优秀”，意思还是说反了 ~ 优秀 leaves the meaning reversed
三个学校的老师参加了这次会议。 | 来自三所学校的老师参加了这次会议。 | “三个学校的老师”可以理解为三位老师，也可以理解为三所学校的老师，有歧义 ~ it may mean three teachers or the teachers of three schools | 三个学校的老师都参加了这次会议。 | 加了“都”，歧义还在 ~ adding 都 leaves the ambiguity | 三个学校的语文老师参加了这次会议。 | 加了“语文”，歧义还在 ~ adding 语文 leaves the ambiguity
我们要尽量避免不发生交通事故。 | 我们要尽量避免发生交通事故。 | “避免”就是设法不让它发生，再加“不”，意思就反了 ~ 避免 already means keeping it from happening, and adding 不 reverses it | 我们要尽量避免不再发生交通事故。 | 加了“再”，意思还是反的 ~ adding 再 leaves it reversed | 我们一定要避免不发生交通事故。 | 换成“一定”，“避免不”还在 ~ 一定 leaves 避免不 in place
这种新型的材料对于我们并不陌生。 | 我们对这种新型的材料并不陌生。 | 觉得陌生的是人，不是材料，主客颠倒了 ~ it is people who find a thing unfamiliar, not the material: the two are reversed | 这种新型的材料对于我们一点也不陌生。 | 换成“一点也不”，主客还是颠倒的 ~ 一点也不 leaves them reversed | 这种新材料对于我们并不陌生。 | 删了“型的”，主客还是颠倒的 ~ dropping 型的 leaves them reversed
商店里摆满了各种水果，有苹果、香蕉、橘子和蔬菜。 | 商店里摆满了各种水果，有苹果、香蕉和橘子。 | 蔬菜不是水果，不能列在水果里面 ~ vegetables are not fruit and cannot be listed among the fruit | 商店里摆满了各种水果，有苹果、香蕉、橘子和新鲜的蔬菜。 | 加了“新鲜的”，蔬菜还在水果里 ~ adding 新鲜的 leaves vegetables among the fruit | 商店里摆满了各种新鲜的水果，有苹果、香蕉、橘子和蔬菜。 | 在水果前加了“新鲜的”，蔬菜还在 ~ adding 新鲜的 before the fruit leaves the vegetables in
这个工厂今年的产量比去年增加了两倍多，达到了去年的两倍。 | 这个工厂今年的产量比去年增加了一倍，达到了去年的两倍。 | 增加了两倍就是去年的三倍，和“达到了去年的两倍”矛盾 ~ up by two times is three times last year, which contradicts twice last year | 这个工厂今年的产量比去年增加了两倍，达到了去年的两倍。 | 删了“多”，前后还是矛盾 ~ dropping 多 leaves the contradiction | 这个工厂今年的产量比去年增加了两倍多，达到了去年的两倍多。 | 都加了“多”，还是矛盾 ~ adding 多 to both leaves the contradiction
`;

/** CENTRE_AND_ORDER are the questions of grade 9 on the centre and the build of a whole essay, each about a draft made up for this subject. */
const CENTRE_AND_ORDER = `
作文《妈妈的手》要写妈妈的勤劳，第三段却写妈妈爱看电视剧、追到半夜。修改时这一段应该怎样处理？ ~ An essay on a mother's hard work has a paragraph on her late-night TV. What should be done with it? | 删去，或者换成一件表现妈妈勤劳的事 | 这一段和中心无关，留着会把文章写散 ~ it has nothing to do with the centre and scatters the essay | 把这一段写得更详细一些 | 写得越详细，离中心越远 ~ the more detail, the further from the centre | 把这一段移到文章的开头 | 移到开头，文章一开始就偏离了中心 ~ at the start it would lead the essay astray from the outset
作文写自己帮邻居奶奶买药，结尾是“这件事让我觉得很累”。怎样修改结尾，立意更好？ ~ An essay on fetching medicine for an old neighbour ends “it made me very tired”. Which ending gives a better centre? | 改成写奶奶的笑容让“我”懂得了帮助别人的快乐 | 从这件事里写出一点体会，立意就明确了 ~ drawing a lesson from the event gives the essay its point | 改成“这件事让我觉得非常非常累” | 只是把累说得更重，立意没有提高 ~ it only stresses the tiredness and lifts nothing | 删去结尾，文章写到买完药就结束 | 没有结尾，读者不知道这件事有什么意义 ~ without an ending the reader cannot tell what the event meant
作文题目是《一次难忘的比赛》，开头用了三段写天气、早饭和路上的风景，第四段才写到比赛。怎样修改？ ~ An essay on an unforgettable match spends three paragraphs on weather, breakfast and the road. How should it be revised? | 把开头压缩成一两句，尽快写到比赛 | 开头太长，和中心无关的内容要删去 ~ the opening is too long, and what is off the centre goes | 在开头再加一段，写比赛前一天的晚上 | 开头更长了，离比赛更远 ~ it makes the opening longer still | 把三段开头移到文章最后 | 移到最后，结尾就和比赛无关了 ~ at the end they would leave the close off the subject
作文写爷爷教“我”下棋，先写“我”赢了爷爷，再写爷爷第一次教“我”认棋子，中间没有交代。怎样修改？ ~ An essay jumps from beating Grandpa at chess to the day he first taught the pieces, with nothing between. What is the fix? | 在两部分之间加一句过渡，说明是回忆 | 有了过渡，读者就知道这里是倒叙 ~ a bridging line tells the reader this is a flashback | 删去“我”赢了爷爷的那一部分 | 删了以后，文章少了最重要的结果 ~ cutting it loses the most important outcome | 把两部分的段落都写长一点 | 写长了，跳跃的问题还在 ~ length does not mend the jump
作文开头写“我家门前有一棵老槐树”，中间写一家人在树下的事，结尾只写“这就是我的家”。怎样修改结尾更好？ ~ An essay opens on an old tree by the door and ends only “this is my home”. Which ending is better? | 结尾回到老槐树，写出它对一家人的意义 | 首尾照应，文章结构就完整了 ~ returning to the tree joins the ending to the opening | 结尾再介绍一下家里的其他东西 | 又引出新的内容，文章更散了 ~ it brings in new matter and scatters the essay | 结尾写“我爱我的家，我爱我的家” | 只是重复口号，没有和开头照应 ~ it repeats a slogan and does not answer the opening
作文要写“我”从害怕上台到敢于上台的变化，可全文只写了上台那一天。怎样修改？ ~ An essay on growing from stage fright to confidence tells only the day on stage. How should it be revised? | 补写“我”以前害怕上台的情景，再写那一天的变化 | 有了前后对比，变化才写得出来 ~ with the before set against the after, the change appears | 把那一天写得更详细 | 只写一天，还是看不出变化 ~ one day alone still shows no change | 换一个题目，只写上台那一天 | 改了题目，就没有写出原来想写的变化 ~ it gives up the change the essay set out to show
作文写春游，每一个景点都用一样多的笔墨，读起来像流水账。怎样修改？ ~ An essay on a school trip gives every sight the same space and reads like a list. What is the fix? | 选一两处最有感受的地方详写，其余略写 | 详略得当，文章才有重点 ~ with some parts close and others brief, the essay has a focus | 再加几个景点，写得更全面 | 景点更多，更像流水账 ~ more sights make it more of a list | 每个景点都写得一样长，再加长一些 | 一样长的毛病还在 ~ equal length remains the fault
作文的中心是“读书让我学会思考”，第二段写自己去图书馆的路线。怎样修改？ ~ An essay on how reading taught thinking has a paragraph on the route to the library. What should be done? | 删去路线，换成读书时思考的具体例子 | 路线和中心无关，要换成能表现中心的材料 ~ the route is off the centre and must give way to fitting matter | 把路线写得更清楚 | 写得再清楚，也和中心无关 ~ however clear, it is still off the centre | 把这一段放在结尾 | 放在结尾，文章就结束在无关的内容上 ~ at the end it closes the essay off the subject
作文写“我”和同学吵架又和好，三段的顺序是：和好、吵架的原因、吵架。怎样修改顺序更清楚？ ~ An essay on a quarrel and making up runs: making up, the cause, the quarrel. Which order is clearer? | 原因、吵架、和好 | 按事情发展的先后顺序写，读者最容易看懂 ~ the order in which things happened is easiest to follow | 吵架、和好、原因 | 原因放在最后，前面的事就不好理解 ~ with the cause last, what comes before is hard to follow | 和好、吵架、原因 | 顺序更乱了 ~ the order is more confused still
作文《我的同桌》写同桌乐于助人，只写了一句“他经常帮助同学”。怎样修改？ ~ An essay on a helpful desk-mate says only “he often helps others”. How should it be revised? | 写一件同桌帮助同学的具体事情 | 有了具体的事，人物的特点才能让人信服 ~ a real incident makes the trait believable | 改成“他非常经常帮助同学” | 只是加了程度，还是没有事例 ~ it adds degree but no example | 再写几遍“他经常帮助同学” | 重复一句话，还是空洞 ~ repeating the line is still empty
作文的题目是《坚持》，内容写的却是学游泳时教练对“我”很好。怎样修改？ ~ An essay titled “Persevering” tells how kind the swimming coach was. How should it be revised? | 围绕“我”怎样坚持学会游泳来写，教练只作为陪衬 | 内容要扣住题目，写出坚持的过程 ~ the matter must keep to the title and show the persevering | 把题目改成《游泳》 | 题目变了，立意也变得不明确 ~ the new title leaves the point unclear | 再多写几件教练对“我”好的事 | 离题目更远了 ~ it takes the essay further from the title
作文结尾写“总之，我们要热爱生活，热爱学习，热爱祖国，热爱一切”。怎样修改？ ~ An essay ends “we must love life, study, our country, everything”. How should it be revised? | 只写从文中这件事里得到的一点真实体会 | 结尾要扣住全文，不能说空话套话 ~ the close must keep to the essay, not utter empty slogans | 再加上“热爱自然，热爱家乡” | 口号更多，更空洞了 ~ more slogans make it emptier | 把“热爱”换成“喜欢” | 换了词，还是空洞的口号 ~ another word leaves an empty slogan
作文《我的爸爸》要写爸爸的幽默，却用了大半篇写爸爸工作多么辛苦。怎样修改？ ~ An essay on a father's humour spends most of its length on how hard he works. How should it be revised? | 减少写辛苦的部分，增加一两件表现爸爸幽默的具体事例 | 详写和中心有关的事，略写或删去无关的内容 ~ dwell on what serves the centre and cut or shorten the rest | 在结尾加一句“爸爸真幽默” | 只在结尾说一句，前面没有事例，中心还是立不起来 ~ a closing line without examples leaves the centre unsupported | 把写辛苦的部分写得更感人 | 写得越感人，离“幽默”这个中心越远 ~ the more moving it is, the further from humour
作文写参观科技馆，按参观的先后写了五个展厅，最后一段又回头补写第二个展厅。怎样修改？ ~ An essay on a science museum follows five halls in order, then goes back to the second at the end. What is the fix? | 把补写的内容移回写第二个展厅的那一段 | 按参观的顺序写，同一个地方的内容放在一起 ~ keep to the order of the visit, each hall's material together | 在最后一段前面加上“对了” | 加了“对了”，顺序还是乱的 ~ adding 对了 leaves the order muddled | 把最后一段移到文章的开头 | 移到开头，顺序更乱了 ~ at the start it muddles the order further
作文《一件小事》写在公交车上给老人让座，开头先用一段议论“社会上有些人不文明”，和后面的事联系不紧。怎样修改开头？ ~ An essay on giving up a seat opens with a paragraph on rude people, loosely tied to the event. How should the opening be revised? | 开头直接写上车时看到的情景，引出让座的事 | 开头紧扣要写的事，文章就集中了 ~ an opening tied to the event keeps the essay together | 把议论写得更长，多举几个不文明的例子 | 议论越多，离要写的事越远 ~ more argument draws further from the event | 删去开头，从让座以后的事写起 | 没有开头交代，事情的来龙去脉就不清楚了 ~ without an opening the course of events is unclear
作文写“我”养蚕的过程，中间突然插入一段写邻居家的小狗。怎样修改？ ~ An essay on keeping silkworms suddenly breaks into a paragraph on the neighbour's dog. How should it be revised? | 删去写小狗的那一段 | 这一段和养蚕无关，打断了事情的经过 ~ it has nothing to do with the silkworms and breaks the account | 把写小狗的那一段放到结尾 | 放到结尾，结尾也离开了中心 ~ at the end it leads the close astray too | 把写小狗的那一段写得更有趣 | 写得再有趣，也和中心无关 ~ however lively, it is off the centre
作文《家乡的变化》只写了现在的家乡多么漂亮，没有写过去的样子。怎样修改？ ~ An essay on how a home town changed tells only how fine it is now. How should it be revised? | 加上过去家乡的样子，和现在作对比 | 写“变化”要有前后两个样子，对比才能看出变化 ~ change needs a before and an after, and the contrast shows it | 把现在的家乡写得更详细 | 只写现在，再详细也看不出变化 ~ however detailed, the present alone shows no change | 在结尾加一句“家乡的变化真大啊” | 只喊一句，没有过去的样子，变化还是看不出来 ~ one cry without the past still shows no change
作文写一次失败的考试，写考场的环境用了三段，拿到试卷以后的反思只有一句。怎样修改？ ~ An essay on a failed test spends three paragraphs on the exam room and one line on reflecting afterwards. How should it be revised? | 略写考场的环境，详写拿到试卷后的心情和反思 | 详略要服从中心，反思才是这篇的重点 ~ detail must serve the centre, and the reflection is its heart | 把反思也写成三段，和考场环境一样长 | 平均用力，重点还是不突出 ~ giving all equal weight still leaves no focus | 删去反思，只写考试的经过 | 没有反思，文章就没有了中心 ~ without the reflection the essay has no centre
作文写外婆的手，第一段写手的样子，第二段写外婆用这双手做的事，第三段又写手的样子。怎样修改结构？ ~ An essay on Grandma's hands describes them, tells what they did, then describes them again. How should it be built? | 把写样子的内容合在一处，其余集中写外婆做的事 | 同类的内容放在一起，结构才清楚 ~ like material together keeps the build clear | 删去第二段 | 删去做的事，文章只剩下样子，内容就空了 ~ without the deeds only looks remain, and it is empty | 在第三段前面加上“总之” | 加了“总之”，同样的内容还是分在两处 ~ adding 总之 leaves the same material in two places
作文写“我”学做饭，开头说“我学会了做饭”，结尾又说“我还是不会做饭”。怎样修改？ ~ An essay on learning to cook opens “I learned to cook” and ends “I still cannot cook”. How should it be revised? | 让开头和结尾一致，按实际情况写学会了还是还在学 | 开头和结尾前后矛盾，中心就不清楚了 ~ an opening and close that contradict blur the centre | 在结尾加上“哈哈” | 加了语气词，矛盾还在 ~ a word of laughter leaves the contradiction | 在中间再加一段写做饭的经过 | 加了内容，开头和结尾还是矛盾 ~ more in the middle leaves the ends contradicting
`;

/** WHOLE_LANGUAGE are the questions of grade 9 on the language of a whole essay, each about a line of a draft made up for this subject. */
const WHOLE_LANGUAGE = `
作文写道：“他很生气。”怎样修改，最能写出人物？ ~ A draft says “he was very angry”. Which revision best shows him? | 他把书往桌上一摔，脸涨得通红 | 用动作和神态写出生气，比直接说更生动 ~ action and face show the anger more vividly than saying it | 他非常非常生气 | 只是加了程度，还是直接说 ~ it only adds degree and still tells | 他很生气，十分生气 | 意思重复，没有写出样子 ~ it repeats itself and shows nothing
作文写道：“我们怀着激动的心情，心情很激动地走进了考场。”怎样修改？ ~ A draft says “with excited hearts, very excitedly, we entered the hall”. How should it be revised? | 我们怀着激动的心情走进了考场 | 删去重复的部分，句子就简洁了 ~ cutting the repetition makes it concise | 我们怀着非常激动的心情，心情很激动地走进了考场 | 加了“非常”，重复更明显 ~ adding 非常 makes the repetition plainer | 我们心情很激动地，怀着激动的心情走进了考场 | 换了顺序，重复还在 ~ reordering leaves the repetition
一篇写给校长的建议书里写道：“校长，食堂的饭太难吃了，你们赶紧改！”怎样修改更得体？ ~ A suggestion to the head says “the food is awful, fix it now!” Which is more fitting? | 校长，同学们觉得食堂的菜偏咸，建议适当少放盐 | 对校长要有礼貌，说清问题，提出具体的建议 ~ to the head, be polite, name the problem and give a concrete suggestion | 校长，食堂的饭太太太难吃了，赶紧改！ | 语气更冲，更不得体 ~ the tone is harsher still | 校长，食堂的饭难吃，你们看着办吧 | 语气不礼貌，也没有提出建议 ~ it is rude and suggests nothing
作文写秋天：“树叶黄了，掉下来了。”怎样修改，景物更生动？ ~ A draft says “the leaves turned yellow and fell”. Which revision is livelier? | 树叶黄了，像一只只蝴蝶，打着旋儿飘下来 | 用比喻和动作写出落叶的样子，画面更生动 ~ a likening and its motion bring the scene alive | 树叶很黄很黄，掉下来了 | 只是加了程度，没有画面 ~ it only adds degree and paints nothing | 树叶黄了，树叶掉下来了 | 只是重复了“树叶”，更啰嗦 ~ repeating 树叶 only makes it wordier
作文写道：“那天的夕阳非常美丽，非常好看，非常漂亮。”怎样修改？ ~ A draft says the sunset was “very beautiful, very pretty, very lovely”. How should it be revised? | 那天的夕阳把半边天都染红了 | 用具体的画面代替空洞的形容词，又简洁又生动 ~ a concrete picture replaces empty adjectives, concise and vivid | 那天的夕阳非常非常美丽 | 还是空洞的形容词 ~ the adjectives are still empty | 那天的夕阳美丽、好看、漂亮 | 去掉了“非常”，三个词还是重复 ~ dropping 非常 leaves three words for one thing
作文写奶奶：“奶奶的爱就像大海一样，像天空一样，像大地一样。”怎样修改更好？ ~ A draft likens Grandma's love to the sea, the sky and the earth at once. Which is better? | 写一件奶奶关心“我”的小事，让爱在细节里表现出来 | 堆砌比喻很空，具体的细节更能打动人 ~ heaped likenings are empty, and a real detail moves the reader more | 再加上“像太阳一样” | 比喻堆得更多，更空洞 ~ more likenings are emptier still | 改成“奶奶的爱非常伟大” | 换成空话，还是没有写出爱 ~ it swaps in a slogan and still shows no love
作文写同学讲话：“他说道：‘我说，我们一起去吧。’他说。”怎样修改？ ~ A draft has “he said: ‘I say, let us go,’ he said”. How should it be revised? | 他说：“我们一起去吧。” | 删去多余的“说”，句子干净了 ~ cutting the extra 说 makes it clean | 他说道：“我说，我们一起去吧。” | 还多了一个“我说” ~ an extra 我说 remains | 他说道：“我们一起去吧。”他说。 | 后面的“他说”还是多余 ~ the trailing 他说 is still extra
一篇作文全是“然后”：“我起床，然后刷牙，然后吃饭，然后上学。”怎样修改？ ~ A draft strings everything with 然后. How should it be revised? | 我匆匆起床，刷完牙，吃了几口饭，就背起书包出了门 | 去掉重复的“然后”，用动词连起来，句子才流畅 ~ dropping the repeated 然后 and linking by verbs makes it flow | 我起床，接着刷牙，接着吃饭，接着上学 | 换成“接着”，毛病还在 ~ 接着 leaves the same fault | 我起床然后刷牙然后吃饭然后上学 | 去掉了逗号，更难读了 ~ removing the commas makes it harder to read
作文写道：“这个问题困扰了我很久，我终于茅塞顿开，豁然开朗，恍然大悟。”怎样修改？ ~ A draft heaps three idioms for “suddenly saw”. How should it be revised? | 这个问题困扰了我很久，我终于恍然大悟 | 三个成语意思相近，用一个就够了 ~ the three idioms mean much the same; one is enough | 这个问题困扰了我很久，我终于茅塞顿开，恍然大悟 | 还剩两个意思相近的成语 ~ two like idioms remain | 这个问题困扰了我很久，我终于非常恍然大悟 | “恍然大悟”前面不能加“非常” ~ 恍然大悟 cannot take 非常
一篇写给远方朋友的信里写道：“兹定于本周六与你会面，望准时到达。”怎样修改更合适？ ~ A letter to a friend says “it is hereby fixed that we meet on Saturday; be punctual”. Which fits better? | 这个星期六我们见个面吧，我在老地方等你 | 给朋友写信，语气要亲切自然，不用公文的说法 ~ a letter to a friend should be warm and plain, not official | 兹定于本周六与你会面，务必准时到达 | 更像公文，更不合适 ~ it is still more official | 本周六与你会面，望准时 | 还是公文的语气 ~ the tone is still official
作文写道：“通过这次活动，使我明白了团结的重要。”怎样修改？ ~ A draft says “through this activity made me see the value of unity”. How should it be revised? | 这次活动使我明白了团结的重要 | 去掉“通过”，句子就有了主语 ~ dropping 通过 gives the sentence a subject | 通过这次活动，使我们明白了团结的重要 | 换成“我们”，还是缺主语 ~ 我们 still leaves the subject missing | 通过这次活动，使我深深地明白了团结的重要 | 加了“深深地”，毛病还在 ~ adding 深深地 leaves the fault
作文结尾写道：“啊！多么难忘的一天啊！啊！我永远也忘不了啊！”怎样修改？ ~ A draft ends in a string of 啊 and exclamations. How should it be revised? | 这一天，我会一直记在心里 | 感情要真，不靠堆叠叹词，一句平实的话更有力量 ~ true feeling needs no heap of cries; a plain line is stronger | 啊！啊！多么难忘的一天啊！ | 叹词更多，更空 ~ more cries are emptier | 多么难忘的一天啊！我永远也忘不了啊！啊！ | 换了顺序，堆叠的毛病还在 ~ reordering leaves the heap
作文写道：“小狗很可爱。”怎样修改，最能写出小狗？ ~ A draft says “the puppy was very cute”. Which revision best shows it? | 小狗摇着尾巴，用湿湿的鼻子蹭我的手心 | 用具体的样子和动作写出可爱，比直接说更生动 ~ looks and actions show the charm more vividly than saying it | 小狗非常非常可爱 | 只加了程度，还是直接说 ~ it only adds degree and still tells | 小狗很可爱，真可爱 | 意思重复，没有写出样子 ~ it repeats itself and shows nothing
一封写给老师的感谢信里写道：“老师，你这学期干得不错，我们给你点赞！”怎样修改更得体？ ~ A thank-you letter tells the teacher “you did all right this term, a like for you!” Which is more fitting? | 老师，感谢您这一学期对我们的耐心教导 | 写给老师要用尊称“您”，语气要诚恳 ~ a teacher is addressed as 您, in a sincere tone | 老师，你这学期干得非常不错！ | 加了“非常”，语气还是不得体 ~ adding 非常 leaves it unfitting | 老师，你干得不错，我们给你点一百个赞！ | 说得更随便了 ~ it is more offhand still
作文写道：“下雨了，雨很大。”怎样修改，景物更生动？ ~ A draft says “it rained; the rain was heavy”. Which revision is livelier? | 豆大的雨点噼里啪啦地砸在窗户上，街上很快积起了水 | 写出雨的样子、声音和带来的变化，景物就生动了 ~ the look, the sound and the effect of the rain bring it alive | 下雨了，雨非常大 | 只加了程度，没有写出样子 ~ it only adds degree and gives no picture | 下雨了，下了很大的雨，雨很大 | 意思重复，没有写出样子 ~ it repeats itself and gives no picture
作文写道：“随着时间的流逝，光阴似箭，日月如梭，转眼间一年过去了。”怎样修改？ ~ A draft says time passed in four ways at once. How should it be revised? | 转眼间，一年过去了 | 几个说法意思相同，留一个就够了 ~ they all say one thing, and one is enough | 随着时间的流逝，光阴似箭，日月如梭，转眼间很快一年过去了 | 又加了“很快”，重复更多了 ~ adding 很快 repeats even more | 光阴似箭，日月如梭，随着时间的流逝，转眼间一年过去了 | 换了顺序，重复还在 ~ reordering leaves the repetition
作文写道：“他的英语水平很高，他的数学水平也很高，他的语文水平也很高。”怎样修改？ ~ A draft says “his English is good, his maths is also good, his Chinese is also good”. How should it be revised? | 他的英语、数学和语文都学得很好 | 把相同的部分合在一起，句子就简洁了 ~ merging what repeats makes it concise | 他的英语水平很高，数学水平也很高，语文水平也很高 | 只删了两个“他的”，还是啰唆 ~ dropping two 他的 leaves it wordy | 他的英语水平非常高，他的数学水平也非常高，他的语文水平也非常高 | 加了“非常”，更啰唆了 ~ adding 非常 makes it wordier
一份倡议书写道：“同学们！你们必须马上停止浪费粮食！否则后果自负！”怎样修改更得体？ ~ A proposal says “you must stop wasting food at once, or else!” Which is more fitting? | 同学们，让我们一起珍惜粮食，从吃光自己碗里的饭做起 | 倡议书是号召大家，语气要亲切、有感召力，不是下命令 ~ a proposal calls on people warmly and does not command | 同学们！你们必须立刻马上停止浪费粮食！ | 加了“立刻马上”，命令的语气更重了 ~ 立刻马上 makes the command harsher | 同学们！你们必须停止浪费粮食！否则后果自负！！ | 多加了叹号，语气还是不得体 ~ more exclamation marks are still unfitting
作文写爸爸：“爸爸是一个很好的人，他很好，对我也很好。”怎样修改，最能写出人物？ ~ A draft says Father “is a good man, very good, and good to me”. Which revision best portrays him? | 写一件具体的事，比如爸爸冒着雨到学校给“我”送伞 | 用具体的事情写人，比说“很好”更有说服力 ~ a particular deed portrays a person better than saying 很好 | 爸爸是一个非常非常好的人 | 只加了程度，还是空话 ~ it only adds degree and stays empty | 爸爸是一个很好很好的人，他对我很好很好 | 重复更多，还是没写出人物 ~ more repetition and still no portrait
一张给爷爷的生日贺卡写道：“祝贺您荣获八十大寿，望您再接再厉！”怎样修改更得体？ ~ A birthday card congratulates Grandpa on “winning” his eightieth and bids him “keep it up”. Which is more fitting? | 祝您八十大寿生日快乐，福如东海，寿比南山 | 祝寿要用祝福老人的话，“荣获”“再接再厉”是说比赛和工作的 ~ a birthday wish uses blessings for the old; 荣获 and 再接再厉 belong to contests and work | 祝贺您荣获八十大寿，望您继续努力！ | 换成“继续努力”，还是像在鼓励比赛 ~ 继续努力 still sounds like cheering a contest | 热烈祝贺您荣获八十大寿！ | 加了“热烈”，“荣获”还是用错了 ~ adding 热烈 leaves 荣获 wrong
`;

/** ORDER_HEADS, FORM_HEADS and PUNCTUATION_HEADS are the headings of the steps of ordering, the form of a page and punctuation. */
const ORDER_HEADS: Heads = {
  find: t("**Step 1: find the words that mark the order.**", "**第一步：找出表示顺序的词。**"),
  choose: t("**Step 2: put the sentences in that order.**", "**第二步：按这个顺序排列句子。**"),
};
const FORM_HEADS: Heads = {
  find: t("**Step 1: recall the rule of the form.**", "**第一步：想一想格式的规矩。**"),
  choose: t("**Step 2: choose what follows it.**", "**第二步：选出符合规矩的一项。**"),
};
const PUNCTUATION_HEADS: Heads = {
  find: t("**Step 1: find the misused mark.**", "**第一步：找出用错的标点。**"),
  choose: t("**Step 2: choose the correction that mends just that.**", "**第二步：选出正好改对它的改法。**"),
};

/** CHARACTER_HEADS and WORD_HEADS are the headings of the steps of correcting a character and a word. */
const CHARACTER_HEADS: Heads = {
  find: t("**Step 1: find the word written wrong.**", "**第一步：找出写错的词。**"),
  choose: t("**Step 2: put the right character in.**", "**第二步：换上对的字。**"),
};
const WORD_HEADS: Heads = {
  find: t("**Step 1: find the word that does not fit.**", "**第一步：找出用得不对的词。**"),
  choose: t("**Step 2: put the fitting word in.**", "**第二步：换上合适的词。**"),
};

/** SENTENCE_HEADS and BETTER_HEADS are the headings of the steps of correcting a sentence and choosing a word. */
const SENTENCE_HEADS: Heads = {
  find: t("**Step 1: find what is wrong with the sentence.**", "**第一步：找出句子的毛病。**"),
  choose: t("**Step 2: choose the correction that mends just that.**", "**第二步：选出正好改掉毛病的改法。**"),
};
const BETTER_HEADS: Heads = {
  find: t("**Step 1: read the whole sentence.**", "**第一步：把整句读完。**"),
  choose: t("**Step 2: choose the word that goes with the rest.**", "**第二步：选出和前后搭配的词。**"),
};

/** WHOLE_HEADS are the headings of the steps of revising a whole essay. */
const WHOLE_HEADS: Heads = {
  find: t("**Step 1: find what the draft is for.**", "**第一步：弄清这篇文章要写什么。**"),
  choose: t("**Step 2: choose the revision that serves it.**", "**第二步：选出为它服务的改法。**"),
};

/** WHOLE_STEPS are the first step and the check of revising a whole essay. */
const WHOLE_STEPS: ListedSteps = {
  find: t(
    "Say in a sentence what the essay sets out to show, then ask how the part in question serves it, or what it lacks.",
    "先用一句话说出这篇文章要表现什么，再看问到的这一处是不是为它服务，缺了什么。",
  ),
  check: (right) =>
    t(
      `Read the draft again with ${zhQuote(right)}: it keeps to its centre, its parts follow, and nothing is lost that it needed.`,
      `按${zhQuote(right)}改好以后再读一遍：文章扣住了中心，前后连贯，该有的也没有丢。`,
    ),
};

/** revisingTopics are the revising topics of grades 3 to 6, 8 and 9. */
export const revisingTopics: readonly GradeTopic[] = [
  {
    grade: 3,
    topic: {
      id: "revising-3",
      title: t("Correcting Obvious Mistakes", "修改明显错误的词句"),
      summary: t(
        "Finding and correcting the obvious mistakes of a draft: a character written wrong, and a word that does not fit.",
        "找出并改正习作里明显的错误：写错的字，用得不对的词。",
      ),
      intro: t(
        "Read a draft again before handing it in, and correct what is plainly wrong. In “星期天，我们一起去公圆玩。” 公圆 is written wrong: a park is 公园, so 圆 is changed into 园. In “他头上穿着一顶新帽子。” the word 穿 does not fit: a hat is worn with 戴.\n\nCorrect only the mistake, and leave what is right as it is. The first knowledge point corrects wrong characters, the second wrong words.",
        "写完习作，交上去以前要再读一遍，把明显的错误改过来。比如“星期天，我们一起去公圆玩。”“公圆”写错了，应该是“公园”，要把“圆”改成“园”。又如“他头上穿着一顶新帽子。”“穿”用得不对，帽子要说“戴”。\n\n只改错的地方，对的地方不要动。第一个知识点改错别字，第二个改用错的词。",
      ),
      prerequisites: ["language-3-similar-characters"],
      encompasses: [],
      xp: 12,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-3-characters",
          t("Wrong Characters", "改错别字"),
          t(
            "A wrong character is most often one that looks or sounds like the right one. Read each word and ask whether it is written as it should be; then choose the right character by its meaning and its component.\n\nIn “爷爷每天早上都去公园锻练身体。” 锻练 is wrong: 锻炼 is written with 炼, which has 火, fire, as metal is tempered.\n\n> **Watch out.** Change only the wrong character. Changing a word that was right, or putting in another wrong character, does not correct the sentence.",
            "错别字常常是和对的字形近或者同音的字。一个词一个词地读，看是不是写对了；再按字的意思和偏旁选出对的字。\n\n比如“爷爷每天早上都去公园锻练身体。”“锻练”写错了：“锻炼”的“炼”是火字旁，像用火炼铁一样。\n\n> **注意。** 只改写错的那个字。把对的词改了，或者换上另一个错字，句子都还是错的。",
          ),
          choiceTopicGenerator(characterChoices(WRONG_CHARACTERS), CHARACTER_HEADS),
        ),
        point(
          "revising-3-words",
          t("Wrong Words", "改用错的词"),
          t(
            "A wrong word is one that does not fit the rest of the sentence: it says the opposite, or it does not go with the words around it. Ask of each word whether it fits what the sentence tells.\n\nIn “雨越下越大，我连忙打开了窗户。” 打开 does not fit: when the rain grows heavier, the window is shut, 关上.\n\n> **Watch out.** A word may be fine on its own and still wrong in its sentence. Read it with the words before and after it.",
            "用错的词，是和句子里别的意思合不上的词：意思说反了，或者和前后的词搭配不起来。要看每个词和句子说的事合不合。\n\n比如“雨越下越大，我连忙打开了窗户。”“打开”不合适：雨下大了，应该“关上”窗户。\n\n> **注意。** 一个词单看没有错，放在句子里也可能用错了。要连着前后的词一起读。",
          ),
          choiceTopicGenerator(
            wordChoices(
              WRONG_WORDS,
              t("One word of this sentence does not fit. How should it be corrected?", "这句话里有一个词用得不对。应该怎样改？"),
            ),
            WORD_HEADS,
          ),
        ),
      ],
    },
  },
  {
    grade: 4,
    topic: {
      id: "revising-4",
      title: t("Revising Sentences", "修改病句和用词不当"),
      summary: t(
        "Correcting the common faults of a sentence, a missing part, words that do not go together, repetition and contradiction, and choosing the better of words alike.",
        "修改常见的病句：缺成分、搭配不当、重复、前后矛盾；在相近的词语中选出最恰当的。",
      ),
      intro: t(
        "A sentence can be faulty in a few common ways: it lacks a part, its words do not go together, it says a thing twice, or it contradicts itself. In “我估计他今天一定会来。” 估计 is a guess and 一定 a certainty; taking out 一定 mends it.\n\nWords alike in sound or meaning also need care: time is 珍惜, treasured, not 珍贵. The first knowledge point corrects faulty sentences, the second chooses the better word.",
        "病句常见的毛病有几种：缺了成分，词语搭配不当，意思重复，前后矛盾。比如“我估计他今天一定会来。”“估计”是不能肯定，“一定”是肯定，删掉“一定”就改好了。\n\n读音或意思相近的词也要用准：时间要“珍惜”，不说“珍贵”。第一个知识点修改病句，第二个选用恰当的词语。",
      ),
      prerequisites: ["revising-3"],
      encompasses: [],
      xp: 12,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-4-sentences",
          t("Faulty Sentences", "修改病句"),
          t(
            "Read the sentence and ask four questions: is a part missing, do the words go together, is something said twice, does it contradict itself? Then choose the correction that mends that fault and keeps the meaning.\n\n“他穿着一件红衣服和一顶红帽子。” A hat is not 穿: “他穿着一件红衣服，戴着一顶红帽子。”\n\n> **Watch out.** A change somewhere else in the sentence is not a correction. Adding or dropping a word that is not the fault leaves the sentence as faulty as before.",
            "读句子时问四个问题：缺没缺成分？词语搭配得当吗？有没有重复？前后矛盾吗？再选出改掉这个毛病、又不改变原意的改法。\n\n比如“他穿着一件红衣服和一顶红帽子。”帽子不能“穿”，要改成“他穿着一件红衣服，戴着一顶红帽子。”\n\n> **注意。** 改了句子里别的地方不算改对。加上或删掉一个不是毛病的词，句子还是病句。",
          ),
          choiceTopicGenerator(sentenceChoices(FAULTY_SENTENCES), SENTENCE_HEADS),
        ),
        point(
          "revising-4-words",
          t("The Better Word", "选用恰当的词语"),
          t(
            "Words close in sound or meaning are told apart by what they go with. Read the whole sentence, and ask which word goes with the words around it and says what is meant.\n\n“这座大桥非常＿”: a bridge is 坚固, solid; 坚强 is said of a person's will.\n\n> **Watch out.** A word that looks like the right one, such as 表演 for 表扬, may mean something else entirely. Read it in its place before choosing.",
            "读音或意思相近的词，要看它和什么词搭配。把整句读完，想想哪个词和前后的词搭配得当，意思也正好。\n\n比如“这座大桥非常＿”：桥要说“坚固”；“坚强”说的是人的意志。\n\n> **注意。** 和对的词样子很像的词，比如“表演”和“表扬”，意思可能完全不同。要放进句子里读一读再选。",
          ),
          choiceTopicGenerator(betterWordChoices(BETTER_WORDS), BETTER_HEADS),
        ),
      ],
    },
  },
  {
    grade: 5,
    topic: {
      id: "revising-5",
      title: t("Revising for Smooth Sentences", "修改习作：语句通顺"),
      summary: t(
        "Making the sentences of a draft read smoothly, words in order, paired rightly and nothing missing or said twice, and putting sentences in an order that holds together.",
        "让习作的语句通顺：词序正确，搭配得当，不缺不重；把句子排成前后连贯的一段话。",
      ),
      intro: t(
        "A draft reads smoothly when each sentence is whole and in order, and when the sentences follow one another. “我们要发扬和继承中华民族的优良传统。” has its words the wrong way round: one inherits before carrying forward, so it is 继承和发扬.\n\nSentences, too, need their order: in a recipe, “先” comes before “然后”, “接着” and “最后”. The first knowledge point mends sentences, the second puts sentences in order.",
        "习作要读起来通顺：每句话完整、顺序对，句子和句子之间也要接得上。“我们要发扬和继承中华民族的优良传统。”词序颠倒了：先继承，后发扬，应该是“继承和发扬”。\n\n句子之间也有顺序：写做菜，“先”要在“然后”“接着”“最后”前面。第一个知识点修改语句，第二个排列句子的顺序。",
      ),
      prerequisites: ["revising-4"],
      encompasses: [],
      xp: 12,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-5-sentences",
          t("Smooth Sentences", "修改不通顺的句子"),
          t(
            "Beyond the faults of grade 4, look for words in the wrong order, pairs of connectives that do not belong together, and a 他 or 它 whose person cannot be told. Mend that one thing, and keep the meaning.\n\n“只要努力学习，才能取得好成绩。” 只有 pairs with 才, so: “只有努力学习，才能取得好成绩。”\n\n> **Watch out.** Connectives come in pairs: 虽然……但是, 因为……所以, 只要……就, 只有……才. Changing one word of a pair into another that does not belong leaves the sentence faulty.",
            "除了四年级学过的毛病，还要留心：词序颠倒，关联词搭配不当，“他”“它”指的是谁分不清。只改这一处，意思不变。\n\n比如“只要努力学习，才能取得好成绩。”“只有”才和“才”搭配，要改成“只有努力学习，才能取得好成绩。”\n\n> **注意。** 关联词是成对用的：虽然……但是，因为……所以，只要……就，只有……才。把一个换成不配套的另一个，句子还是不通。",
          ),
          choiceTopicGenerator(sentenceChoices(SMOOTH_SENTENCES), SENTENCE_HEADS),
        ),
        point(
          "revising-5-order",
          t("The Order of Sentences", "排列句子的顺序"),
          t(
            "Find the words that mark order, of time (清晨, 中午), of place (一进大门, 后面), of steps (先, 然后, 最后), or of cause and result, and the sentence that must open; then line the rest up after it.\n\nThe storm: clouds gather, drops fall, “接着” it pours, and the rainbow comes after: ①②④③.\n\n> **Watch out.** A word like 接着, 然后 or 后面 always needs something before it: it cannot open the paragraph, and what it follows must already have been said.",
            "找出表示顺序的词：时间（清晨、中午），地点（一进大门、后面），步骤（先、然后、最后），或者原因和结果；再找出该放在最前面的一句，其余的依次排在后面。\n\n比如下雨：乌云密布，雨点落下，“接着”雨越下越大，雨后出现彩虹：①②④③。\n\n> **注意。** “接着”“然后”“后面”这样的词，前面一定要有别的内容：它们不能放在开头，它们接的事也要先说出来。",
          ),
          choiceTopicGenerator(orderChoices(SENTENCE_ORDERS), ORDER_HEADS),
        ),
      ],
    },
  },
  {
    grade: 6,
    topic: {
      id: "revising-6",
      title: t("Revising Form and Punctuation", "修改习作：行款和标点"),
      summary: t(
        "Setting out a page as the form asks, letters, notices, notes and the squares of composition paper, and correcting misused punctuation.",
        "按格式写好行款：书信、通知、请假条和方格纸上的书写；改正用错的标点符号。",
      ),
      intro: t(
        "A piece is revised for its look on the page as well as its words. A letter opens with the greeting at the margin, “亲爱的小华：”, starts its body on a new line indented two squares, and signs off at the bottom right with the date below.\n\nIts marks must be right too: “你喜欢春天，还是喜欢秋天。” asks a choice, so it ends with a question mark. The first knowledge point asks the form, the second corrects punctuation.",
        "修改习作，不但要改字词，还要看写在纸上的格式。书信第一行顶格写称呼，比如“亲爱的小华：”；正文另起一行，空两格写；署名写在右下方，日期写在署名下面。\n\n标点也要用对：“你喜欢春天，还是喜欢秋天。”是选择问句，句末要用问号。第一个知识点问行款，第二个改正标点。",
      ),
      prerequisites: ["revising-5"],
      encompasses: [],
      xp: 12,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-6-form",
          t("The Form of a Page", "行款格式"),
          t(
            "Each kind of piece has its form. A title is centred; a paragraph is indented two squares; a greeting stands at the margin of its own line; the sign-off, name then date, goes at the bottom right. On squared paper a mark takes a square, at its bottom left, and the ellipsis and the dash take two.\n\nA notice: 通知 centred on the first line, the body indented, the sender and the date at the bottom right.\n\n> **Watch out.** A comma or full stop never begins a line, and an opening quotation mark never ends one: move the mark to the last square of the line before, or the opening mark to the next line.",
            "每种文章都有自己的格式。题目写在中间；每段开头空两格；称呼单独一行顶格写；落款先写名字，再写日期，都在右下方。在方格纸上，标点一般占一格，写在左下方；省略号和破折号占两格。\n\n比如通知：第一行中间写“通知”，正文空两格写，右下方写发通知的单位和日期。\n\n> **注意。** 逗号、句号不能写在一行的开头，前引号不能留在一行的末尾：点号要写进上一行最后一格，前引号要移到下一行开头。",
          ),
          choiceTopicGenerator(
            listedChoices(PAGE_FORM, {
              find: t(
                "Recall where each part of this kind of piece goes, and how marks sit on squared paper.",
                "想一想这种文章各部分写在哪里，标点在方格纸上怎样写。",
              ),
              check: (right) =>
                t(
                  `Picture the page written so, ${zhQuote(right)}: it looks as the form asks, and nothing is out of place.`,
                  `想象一下按${zhQuote(right)}写出来的样子：符合格式，没有哪里放错了地方。`,
                ),
            }),
            FORM_HEADS,
          ),
        ),
        point(
          "revising-6-punctuation",
          t("Correcting Punctuation", "改正标点"),
          t(
            "Read the sentence for its pauses and its tone. A question ends with ？ and an exclamation with ！; words in a series take 、; parallel clauses that hold commas are parted by ；; a colon introduces what spells out the words before it; the mark that ends quoted words goes inside the quotation marks.\n\n“小明高兴地说：‘我考了一百分’！” The exclamation is Xiaoming's, so it goes inside: “小明高兴地说：‘我考了一百分！’”\n\n> **Watch out.** A sentence that only reports a question is not a question: “他问我今天去不去图书馆。” ends with a full stop.",
            "读一读句子的停顿和语气。问句末尾用问号，感叹句末尾用感叹号；并列的词语之间用顿号；并列的分句里已经有逗号时，分句之间用分号；冒号引出后面的具体说明；引用的话说完了，标点放在引号里面。\n\n比如“小明高兴地说：‘我考了一百分’！”感叹是小明的话里的，要放进引号：“小明高兴地说：‘我考了一百分！’”\n\n> **注意。** 只是转述别人问了什么，句子不是问句：“他问我今天去不去图书馆。”句末用句号。",
          ),
          choiceTopicGenerator(punctuationChoices(PUNCTUATION), PUNCTUATION_HEADS),
        ),
      ],
    },
  },
  {
    grade: 8,
    topic: {
      id: "revising-8",
      title: t("Revising to Read Smoothly", "修改：文从字顺"),
      summary: t(
        "Making the sentences of a piece whole and fluent: mending missing parts and words that do not go together, words out of order, mixed patterns, repetition and faulty logic.",
        "让文章文从字顺：改正成分残缺和搭配不当，改正语序不当、句式杂糅、重复啰嗦和不合逻辑的句子。",
      ),
      intro: t(
        "By grade 8 a draft is revised by the kinds of fault a sentence can have. Some faults are in its **parts**: a part is missing, or two words that must go together do not. Others are in its **order and logic**: words are out of order, two patterns are mixed into one, a thing is said twice, or the sentence says the opposite of what is meant.\n\n“经过这次比赛，让我们认识到了不足。” lacks a subject, because 经过 … 让 hides who learned; “这次比赛让我们认识到了不足。” is whole. The first knowledge point mends parts and pairs, the second order and logic.",
        "到了八年级，修改句子要按病因来改。有的毛病出在**成分**上：缺了成分，或者该搭配的词语搭配不上。有的毛病出在**语序和逻辑**上：词语顺序不对，两种句式糅在一起，意思重复，或者说出来的意思正好相反。\n\n比如“经过这次比赛，让我们认识到了不足。”用了“经过……让……”，句子没有了主语；改成“这次比赛让我们认识到了不足。”就完整了。第一个知识点改成分残缺和搭配不当，第二个改语序、杂糅、重复和不合逻辑。",
      ),
      prerequisites: ["revising-6"],
      encompasses: [],
      xp: 14,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-8-parts",
          t("Missing Parts and Mismatched Words", "成分残缺和搭配不当"),
          t(
            "Strip the sentence to its trunk, who, does, what, and see whether each is there and each goes with the next: a subject hidden by 通过 or 经过 … 使, a verb or an object left out, a subject that cannot do the verb, a verb that cannot take its object, or 能否 on one side and one side only on the other.\n\n“他提出的建议，引起了同学们的兴趣和赞同。” makes 引起 take 赞同, which it cannot; mend it as “引起了同学们的兴趣，也得到了大家的赞同”.\n\n> **Watch out.** A correction that adds a word, such as 很 or 非常, without touching the trunk leaves the fault where it was. Mend the very part that is missing or mismatched, and keep the meaning.",
            "把句子压缩成主干，看“谁、做什么、什么”是不是都有、是不是互相搭配：被“通过”“经过……使”藏起来的主语，漏掉的谓语或宾语，做不了这个动作的主语，带不了这个宾语的动词，还有前面用“能否”两面、后面只有一面的句子。\n\n比如“他提出的建议，引起了同学们的兴趣和赞同。”“引起”可以带“兴趣”，却带不了“赞同”；要改成“引起了同学们的兴趣，也得到了大家的赞同”。\n\n> **注意。** 只加上“很”“非常”之类的词，却没有动主干，毛病还在原处。要改正正好缺了或搭配不上的那一处，意思也不能变。",
          ),
          choiceTopicGenerator(sentenceChoices(PARTS_AND_PAIRS), SENTENCE_HEADS),
        ),
        point(
          "revising-8-logic",
          t("Order, Mixed Patterns and Logic", "语序、杂糅和逻辑"),
          t(
            "Read for what the sentence means, not only for its parts: modifiers in the wrong order, a connective before the subject when both halves share one, two patterns run together such as 原因是 … 造成的, two words of one meaning, negatives that turn the meaning round, a whole set beside its own parts, a fall counted in 倍, or a phrase that can be read two ways.\n\n“产生这种现象的原因是由于管理不严造成的。” runs 原因是 … and 由于 … 造成的 together; it should be “产生这种现象的原因是管理不严。”\n\n> **Watch out.** Count the negatives in words such as 防止, 切忌, 否认 and 不: an even number says yes, an odd number says no. Check the corrected sentence still says what the writer meant.",
            "不但看成分，还要读懂句子的意思：几个修饰语的顺序不对；前后主语相同，关联词却放在了主语前面；两种句式糅在一起，比如“原因是……”和“由于……造成的”；两个意思相同的词放在一起；几层否定把意思说反了；把大概念和它包含的小概念并列；把减少说成“降低了几倍”；一个短语可以有两种理解。\n\n比如“产生这种现象的原因是由于管理不严造成的。”把“原因是……”和“由于……造成的”糅在了一起，应改成“产生这种现象的原因是管理不严。”\n\n> **注意。** 数一数“防止”“切忌”“否认”“不”这些表示否定的词：双数是肯定，单数是否定。改完要检查句子说的还是作者本来的意思。",
          ),
          choiceTopicGenerator(sentenceChoices(ORDER_AND_LOGIC), SENTENCE_HEADS),
        ),
      ],
    },
  },
  {
    grade: 9,
    topic: {
      id: "revising-9",
      title: t("Revising a Whole Essay", "修改全文：立意、结构和语言"),
      summary: t(
        "Revising a draft as a whole: keeping it to its centre and lifting its point, putting its parts in order with fitting detail, and making its language vivid, concise and fit for its reader.",
        "从整篇文章着眼修改：让内容扣住中心，提高立意；调整结构，详略得当，前后照应；让语言生动、简洁、得体。",
      ),
      intro: t(
        "By grade 9 a draft is revised as a whole, not sentence by sentence only. First its **centre and build**: does every part serve what the essay sets out to show, are the parts in a clear order, is the important part told in detail, does the end answer the opening? Then its **language**: is it vivid where it shows, concise where it tells, and fit for the person who will read it?\n\nSay a draft on learning to cook spends its first half on the shopping. Cutting that to two sentences and telling the first burnt dish in detail puts the weight where the essay's point lies. The first knowledge point revises the centre and build, the second the language.",
        "到了九年级，修改要着眼于整篇文章，不只是一句一句地改。先看**立意和结构**：每一部分是不是都为文章的中心服务，顺序是不是清楚，重要的地方有没有详写，结尾有没有照应开头？再看**语言**：该描写的地方生动不生动，该叙述的地方简洁不简洁，对读的人是不是得体？\n\n比如一篇写学做饭的作文，前一半都在写买菜。把买菜压缩成两句，把第一次做糊了的那道菜详细写出来，文章的分量就落到了中心上。第一个知识点修改立意和结构，第二个修改语言。",
      ),
      prerequisites: ["revising-8"],
      encompasses: [],
      xp: 14,
      strand: "writing",
      knowledgePoints: [
        point(
          "revising-9-centre",
          t("Centre and Build", "立意和结构"),
          t(
            "Name the centre in a sentence, then go through the draft part by part. Cut or replace what does not serve it; lift an ending that only reports into one that draws a true lesson from the event; put the parts in an order the reader can follow, with a bridging line where the time jumps; tell in detail the part that carries the centre and in brief the rest; let the end answer the opening.\n\nAn essay on a grandmother's kindness that ends “那天我们吃了饺子” stops at what happened; ending on the grandmother wrapping the last dumpling for a neighbour brings the centre home.\n\n> **Watch out.** Making a part longer does not mend a part that is off the centre, and a slogan at the end does not lift the point. The point must come out of the essay's own matter.",
            "先用一句话说出文章的中心，再一部分一部分地检查。和中心无关的，删去或者换掉；结尾只交代了事情的，改成从这件事里得出的真实体会；顺序要让读者看得懂，时间跳开的地方加一句过渡；能表现中心的部分详写，其余略写；结尾要照应开头。\n\n一篇写奶奶善良的作文，结尾是“那天我们吃了饺子”，只说了发生了什么；改成写奶奶把最后一个饺子包好，给邻居送去，中心就点出来了。\n\n> **注意。** 偏离中心的部分，写长了也改不好；结尾加一句口号，立意也不会提高。立意要从文章自己的内容里来。",
          ),
          choiceTopicGenerator(listedChoices(CENTRE_AND_ORDER, WHOLE_STEPS), WHOLE_HEADS),
        ),
        point(
          "revising-9-language",
          t("Language", "语言"),
          t(
            "Read each sentence for what it must do. Where it should show a person or a scene, put an action, a look or a picture in place of words such as 很 and 非常. Where it only tells, cut what is said twice, idioms piled on one another, and connectives such as 然后 repeated. And fit the words to the reader: polite to a head teacher, warm to a friend, plain in a story.\n\n“我很紧张” shows nothing; “我的手心全是汗，连笔都握不稳” shows the fear.\n\n> **Watch out.** More adjectives, more likenings and more cries of 啊 do not make writing livelier; they make it emptier. One exact detail is worth them all.",
            "读每一句，想想它要做什么。要写出人物和景物的地方，用动作、神态和画面代替“很”“非常”这样的词；只是叙述的地方，删去重复的话、堆在一起的成语和一再出现的“然后”。用词还要看读的人：对校长要礼貌，对朋友要亲切，写故事要平实。\n\n“我很紧张”什么也没写出来；“我的手心全是汗，连笔都握不稳”就写出了紧张。\n\n> **注意。** 形容词、比喻和“啊”堆得越多，文章不会越生动，只会越空洞。一个准确的细节，比它们都有用。",
          ),
          choiceTopicGenerator(listedChoices(WHOLE_LANGUAGE, WHOLE_STEPS), WHOLE_HEADS),
        ),
      ],
    },
  },
];
