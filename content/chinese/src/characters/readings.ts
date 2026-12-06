// The dictionary the pinyin written over the recited texts is checked against (docs/chinese-development-plan.md C7.14):
// every reading Make Me a Hanzi gives a character of the texts, and the readings it lacks, written here from the
// standard dictionaries, for the rarer characters of the classical texts and the readings a text needs.

import { readingsData } from "./readings-data.ts";

/** ADDED are the readings written for this subject that the dictionary lacks: a character, its readings, and where it is read so. */
const ADDED: readonly (readonly [char: string, readings: string, where: string])[] = [
  ["曈", "tóng", "千门万户曈曈日"],
  ["浥", "yì", "渭城朝雨浥轻尘"],
  ["緌", "ruí", "垂緌饮清露"],
  ["晞", "xī", "朝露待日晞"],
  ["焜", "kūn", "焜黄华叶衰"],
  ["翃", "hóng", "韩翃"],
  ["芼", "mào", "左右芼之"],
  ["涘", "sì", "在水之涘"],
  ["沚", "zhǐ", "宛在水中沚"],
  ["罥", "juàn", "高者挂罥长林梢"],
  ["摐", "chuāng", "摐金伐鼓下榆关"],
  ["姱", "kuā", "余虽好修姱以鞿羁兮"],
  ["鞿", "jī", "余虽好修姱以鞿羁兮"],
  ["纕", "xiāng", "既替余以蕙纕兮"],
  ["茝", "chǎi", "又申之以揽茝"],
  ["偭", "miǎn", "偭规矩而改错"],
  ["忳", "tún", "忳郁邑余侘傺兮"],
  ["侘", "chà", "忳郁邑余侘傺兮"],
  ["嚱", "xī", "噫吁嚱"],
  ["巘", "yǎn", "重湖叠巘清嘉"],
  ["嵁", "kān", "为嵁，为岩"],
  ["佁", "yǐ", "佁然不动"],
  ["俶", "chù", "俶尔远逝"],
  ["拏", "ná", "余拏一小舟"],
  ["昳", "yì", "形貌昳丽"],
  ["輮", "róu", "輮以为轮"],
  ["蒱", "pú", "白若樗蒱"],
  ["洿", "wū", "数罟不入洿池"],
  ["軱", "gū", "而况大軱乎"],
  ["謋", "huò", "謋然已解"],
  ["呺", "xiāo", "非不呺然大也"],
  ["洴", "píng", "世世以洴澼絖为事"],
  ["澼", "pì", "世世以洴澼絖为事"],
  ["絖", "kuàng", "世世以洴澼絖为事"],
  ["楯", "shǔn", "旧时栏楯"],
  ["飏", "yáng", "舟遥遥以轻飏"],
  ["诐", "bì", "诐辞知其所蔽"],
  ["偁", "chēng", "王禹偁"],
  ["夐", "xiòng", "幽阒辽夐"],
  ["峤", "qiáo", "李峤"],
  ["迹", "jì", "不解藏踪迹"],
  ["泊", "bó", "门泊东吴万里船"],
  ["勒", "lè", "敕勒川"],
  ["乾", "qián", "只留清气满乾坤"],
  ["潦", "liáo", "潦倒新停浊酒杯"],
  ["鹄", "hú", "一心以为有鸿鹄将至"],
  ["笼", "lǒng", "笼盖四野"],
  ["琢", "zhuó", "玉不琢，不成器"],
  ["朝", "zhāo", "朝霞不出门"],
  ["葛", "gě", "顶个诸葛亮"],
];

/**
 * SAID are the readings a character takes in a phrase of a recited text, where the reading the subject gives its word or
 * the character alone is another: the character, the phrase and the reading, which the dictionary must also give.
 */
export const SAID: readonly (readonly [char: string, phrase: string, reading: string])[] = [
  ["曲", "曲项向天歌", "qū"],
  ["贾", "贾岛", "jiǎ"],
  ["冠", "红冠", "guān"],
  ["耶", "而乐耶", "yé"],
  ["耶", "率赂秦耶", "yé"],
];

/** saidIn is the reading SAID gives the character at position i of a run of characters, if a phrase of SAID covers it. */
export function saidIn(run: string, i: number): string | undefined {
  const chars = [...run];
  for (const [char, phrase, reading] of SAID) {
    if (chars[i] !== char) continue;
    const p = [...phrase];
    for (let k = 0; k < p.length; k++) if (p[k] === char && chars.slice(i - k, i - k + p.length).join("") === phrase) return reading;
  }
  return undefined;
}

/** readingsOf maps each character of the recited texts to every reading the dictionary, or this subject, gives it. */
export const readingsOf: ReadonlyMap<string, readonly string[]> = (() => {
  const out = new Map<string, string[]>();
  for (const line of readingsData.trim().split("\n")) {
    const [char, ...readings] = line.split(" ");
    out.set(char!, readings);
  }
  for (const [char, readings] of ADDED) out.set(char, [...new Set([...(out.get(char) ?? []), ...readings.split(" ")])]);
  return out;
})();
