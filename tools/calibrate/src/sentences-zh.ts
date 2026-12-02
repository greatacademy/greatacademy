// The sentences of the comparison of pronunciation in Chinese sentences: each word of sounds-zh.ts in two short
// sentences of the first levels, so that a sentence read with that word's one sound changed is a sentence with one
// syllable said wrong, as a learner reads it. Only the word is read through SAPI phonemes, right or changed; the rest
// of the sentence is read as the voice reads it. Each sentence holds its word once and only Han characters.

import { pinyin } from "pinyin-pro";

import type { SoundChange } from "./sounds.ts";
import { ZH_SOUND_CHANGES } from "./sounds-zh.ts";

/** CARRIERS are two sentences for each word of ZH_SOUND_CHANGES, by the word. */
export const CARRIERS: Readonly<Record<string, readonly [string, string]>> = {
  买书: ["下午我们去买书", "他喜欢周末买书"],
  汤面: ["今天中午吃汤面", "这碗汤面很香"],
  老师: ["我们的老师很好", "老师今天来上课"],
  喝水: ["运动以后要喝水", "他每天喝水很多"],
  问路: ["我们可以去问路", "他在车站问路"],
  上课: ["明天八点上课", "学生们都在上课"],
  学习: ["我们一起学习中文", "他学习很认真"],
  中国: ["我的朋友来中国", "中国很大"],
  汉语: ["他会说汉语", "汉语课很有意思"],
  飞机: ["我们坐飞机回家", "那架飞机很大"],
  电视: ["晚上一起看电视", "这台电视很新"],
  医生: ["他的妈妈是医生", "医生让他休息"],
  苹果: ["桌子上有苹果", "他每天吃苹果"],
  米饭: ["我们中午吃米饭", "这碗米饭很香"],
  商店: ["前面有一家商店", "商店今天开门"],
  天气: ["今天天气很好", "明天的天气怎么样"],
  工作: ["他在学校工作", "爸爸的工作很忙"],
  睡觉: ["他十点上床睡觉", "孩子们都在睡觉"],
  唱歌: ["她喜欢唱歌", "我们一起去唱歌"],
  跳舞: ["她在教室跳舞", "我们周末去跳舞"],
  帮忙: ["请你来帮忙", "朋友们都来帮忙"],
  回家: ["下课以后回家", "他坐车回家"],
  电脑: ["这台电脑很新", "他每天用电脑"],
  手机: ["他的手机很贵", "妈妈买了新手机"],
  火车: ["我们坐火车去", "火车开得很快"],
  机场: ["他们在机场等我", "机场离这里很远"],
  咖啡: ["他每天喝咖啡", "这杯咖啡很热"],
  牛奶: ["孩子每天喝牛奶", "桌子上有牛奶"],
  生日: ["今天是她的生日", "生日快乐"],
  汽车: ["他们开汽车去", "这辆汽车很新"],
  体育: ["他喜欢体育课", "我们学校的体育很好"],
  考试: ["明天我们考试", "这次考试不难"],
  汉字: ["他会写汉字", "这个汉字很难"],
  开门: ["请你开门", "商店九点开门"],
  太阳: ["今天的太阳很大", "太阳出来了"],
  面条: ["中午吃面条", "这碗面条很香"],
  吃饭: ["我们一起去吃饭", "他在家吃饭"],
  上海: ["他明天去上海", "上海很大"],
  中文: ["他会说中文", "中文课很有意思"],
  出租: ["他们坐出租车去", "前面有出租车"],
  时间: ["我们没有时间", "时间过得很快"],
  去年: ["去年他来中国", "他去年开始学习"],
  西瓜: ["夏天吃西瓜", "这个西瓜很甜"],
  鸡蛋: ["他每天吃鸡蛋", "桌子上有鸡蛋"],
  跑步: ["他每天早上跑步", "我们一起去跑步"],
  爬山: ["周末我们去爬山", "他喜欢爬山"],
  地图: ["这是一张地图", "他在看地图"],
  同学: ["他是我的同学", "同学们都来了"],
  看书: ["他喜欢看书", "我们在家看书"],
  热水: ["请给我热水", "这里没有热水"],
  牛肉: ["中午吃牛肉", "这家的牛肉很香"],
  南方: ["他的家在南方", "南方的天气很热"],
  飞快: ["他跑得飞快", "时间过得飞快"],
  日本: ["他明天去日本", "日本的朋友来了"],
  安静: ["教室里很安静", "请大家安静"],
  银行: ["前面有一家银行", "他在银行工作"],
  门口: ["他在门口等我", "学校门口有车"],
  见面: ["我们明天见面", "他们在公园见面"],
  新年: ["新年快乐", "他们一起过新年"],
  风景: ["这里的风景很美", "他喜欢看风景"],
  很忙: ["今天他很忙", "爸爸每天都很忙"],
  晚饭: ["我们一起吃晚饭", "晚饭做好了"],
  房间: ["他的房间很大", "请你进房间"],
  绿色: ["他喜欢绿色", "这件衣服是绿色的"],
  女儿: ["她的女儿很可爱", "他有一个女儿"],
  运动: ["他每天都运动", "运动以后要休息"],
  坐船: ["我们坐船去", "他们喜欢坐船"],
  认真: ["他学习很认真", "老师上课很认真"],
  生病: ["他今天生病了", "生病了要休息"],
  明天: ["我们明天见", "明天他来上课"],
  黄色: ["他喜欢黄色", "这朵花是黄色的"],
  温度: ["今天的温度很高", "房间的温度不高"],
};

/** SentenceChange is a sentence with the word whose one sound is changed, and the SoundChange of the word. */
export interface SentenceChange {
  /** sentence is the whole sentence; change.right and change.changed are its reading, right and with the word changed. */
  readonly change: SoundChange;
  /** word is the word of sounds-zh.ts it holds, and its reading right and changed, to be read through phonemes. */
  readonly word: SoundChange;
}

/** sapiOf writes the reading of a sentence in SAPI pinyin, a syllable and its tone apart, ü as v and the neutral tone 5. */
const sapiOf = (sentence: string): string[] =>
  (pinyin(sentence, { toneType: "num", type: "array" }) as string[]).map((s) => {
    const m = /^([a-zü]+)(\d)$/.exec(s.replace(/v/g, "ü"));
    if (!m) throw new Error(`${sentence}: no reading for ${s}`);
    return `${m[1]!.replace(/ü/g, "v")} ${m[2] === "0" ? "5" : m[2]}`;
  });

/** sentenceChanges are the sentences of the set, each with its reading right and with its word's sound changed. */
export function sentenceChanges(): SentenceChange[] {
  return ZH_SOUND_CHANGES.flatMap((word) => {
    const carriers = CARRIERS[word.word];
    if (!carriers) throw new Error(`no sentences for ${word.word}`);
    return carriers.map((sentence) => {
      const at = sentence.indexOf(word.word);
      if (at < 0 || sentence.indexOf(word.word, at + 1) >= 0) throw new Error(`${sentence} holds ${word.word} other than once`);
      const syllables = sapiOf(sentence);
      const reading = (of: string) => [...syllables.slice(0, at), of, ...syllables.slice(at + [...word.word].length)].join(" ");
      return { change: { word: sentence, right: reading(word.right), changed: reading(word.changed) }, word };
    });
  });
}
