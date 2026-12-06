// The readings of the rarer characters the levels offer as look-alikes, outside the 3,500 common characters: a learner
// shown one, in the feedback on a wrong answer, sees how it is read (docs/chinese-curriculum.md §8.3). The last lines
// read the rarer characters that grades 1 and 2 show, in poems and in the words of look-alikes, to a child.

const DATA = `
荼 tú 韦 wéi 炳 bǐng 戍 shù 凋 diāo 彦 yàn 罔 wǎng 妾 qiè 憧 chōng 爿 pán 廿 niàn 刍 chú 嬴 yíng 羸 léi 耶 yē 苯 běn
濑 lài 貂 diāo 敖 áo 遨 áo 孰 shú 毋 wú 熨 yùn 骋 chěng 娉 pīng 厄 è 亨 hēng 绛 jiàng 朔 shuò 抉 jué 猷 yóu 岐 qí 偕 xié
彗 huì 拚 pàn 敝 bì 遁 dùn 奚 xī 撚 niǎn 晏 yàn 掬 jū 洵 xún 剌 là 垴 nǎo 粲 càn 艮 gèn 肓 huāng 渭 wèi 竺 zhú 檫 chá
垣 yuán 狄 dí 晖 huī 涅 niè 岬 jiǎ 劵 juàn 樊 fán 佰 bǎi 挈 qiè 奘 zàng 廖 liào 缪 miù 滕 téng 啜 chuò 荀 xún 潦 liáo
嗷 áo 俞 yú 爰 yuán 涎 xián 杞 qǐ 祁 qí 尹 yǐn 卞 biàn 韶 sháo 柯 kē 馔 zhuàn 纾 shū 珀 pò 萃 cuì 玟 mín 逯 lù 邢 xíng
纂 zuǎn 洩 xiè 愦 kuì 卬 áng 蹉 cuō 闵 mǐn 洫 xù 嫡 dí 凼 dàng 舜 shùn 铡 zhá 匡 kuāng 匍 pú 祘 suàn 茹 rú 诠 quán
诟 gòu 缮 shàn 砷 shēn 臬 niè 苈 lì 洄 huí 汀 tīng 偃 yǎn 囟 xìn 菡 hàn 篑 kuì 陀 tuó 橇 qiāo 毳 cuì 嘘 xū 佗 tuó
沱 tuó 驭 yù 弋 yì 迩 ěr 煲 bāo 惇 dūn 蔷 qiáng 篾 miè 萋 qī 鹄 hú 隺 hè 嵇 jī 讷 nè 暄 xuān 嬉 xī 竦 sǒng 搧 shān
磬 qìng 酶 méi 濯 zhuó 亟 jí 幹 gàn 翟 dí 杳 yǎo 襄 xiāng 肄 yì 阜 fù 埔 pǔ 拈 niān 糜 mí 揖 yī 柞 zuò 瓮 wèng 盂 yú
郝 hǎo 靳 jìn 谗 chán 眇 miǎo 黍 shǔ 讫 qì 蝦 xiā 谛 dì 浜 bāng 湛 zhàn 溴 xiù 隼 sǔn 丕 pī 砺 lì 札 zhá 锨 xiān
剀 kǎi 竽 yú 腑 fǔ 伫 zhù 剁 duò 蚱 zhà 胱 guāng
邸 dǐ 磺 huáng 砣 tuó 黏 nián 囿 yòu 噜 lū 仟 qiān 穑 sè 霆 tíng 仃 dīng 喔 wō 瑶 yáo 峤 qiáo 鸢 yuān 鹂 lí 绦 tāo
穹 qióng 鹭 lù 蓑 suō 笠 lì 鹳 guàn 纶 lún 莓 méi 喵 miāo 腭 è 咎 jiù 畦 qí 蛰 zhé
`;

/** rareReadings are the readings of the rarer look-alikes, by character. */
export const rareReadings: ReadonlyMap<string, string> = (() => {
  const fields = DATA.split(/\s+/u).filter((f) => f !== "");
  const out = new Map<string, string>();
  for (let i = 0; i < fields.length; i += 2) {
    const char = fields[i]!;
    const reading = fields[i + 1];
    if (!reading || [...char].length !== 1 || out.has(char)) throw new Error(`rare readings: ${char}`);
    out.set(char, reading.normalize("NFC"));
  }
  return out;
})();
