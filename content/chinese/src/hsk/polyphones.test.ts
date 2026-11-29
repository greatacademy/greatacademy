import { describe, expect, it } from "vitest";

import { levelData } from "./data.ts";

/** toneless is a syllable without its tone mark. */
const toneless = (r: string): string => r.normalize("NFD").replace(/\p{M}/gu, "");

/**
 * POLYPHONES are characters with more than one reading that a learner meets in ordinary words, each with all of them.
 * A reading question offers the character's syllable in other tones as wrong, so each reading in another tone of the same
 * syllable must be the character's reading or among its others.
 */
const POLYPHONES = `
  累 lèi lěi léi
  好 hǎo hào
  为 wèi wéi
  种 zhǒng zhòng
  只 zhī zhǐ
  少 shǎo shào
  几 jǐ jī
  教 jiāo jiào
  处 chǔ chù
  数 shǔ shù shuò
  当 dāng dàng
  背 bēi bèi
  空 kōng kòng
  难 nán nàn
  分 fēn fèn
  中 zhōng zhòng
  相 xiāng xiàng
  正 zhèng zhēng
  兴 xīng xìng
  间 jiān jiàn
  应 yīng yìng
  散 sàn sǎn
  假 jià jiǎ
  量 liàng liáng
  倒 dǎo dào
  发 fā fà
  干 gān gàn
  号 hào háo
  要 yào yāo
  看 kàn kān
  喝 hē hè
  和 hé hè huó huò hú
  冲 chōng chòng
  划 huá huà
  转 zhuǎn zhuàn
  钉 dīng dìng
  吐 tǔ tù
  结 jié jiē
  挑 tiāo tiǎo
  折 zhé zhē shé
  观 guān guàn
  称 chēng chèn
  卷 juǎn juàn
  片 piàn piān
  扇 shàn shān
  铺 pū pù
  担 dān dàn
  缝 féng fèng
  晃 huǎng huàng
  泡 pào pāo
  漂 piāo piǎo piào
  夹 jiā jiá
  尽 jìn jǐn
  恶 è ě wù
  供 gōng gòng
  盛 shèng chéng
  降 jiàng xiáng
  弹 tán dàn
  吓 xià hè
  传 chuán zhuàn
  重 zhòng chóng
  得 dé de děi
  地 dì de
  着 zhe zháo zhuó zhāo
  过 guò guo
  都 dōu dū
  大 dà dài
  差 chà chā chāi
  没 méi mò
  便 biàn pián
  似 sì shì
  省 shěng xǐng
  朝 cháo zhāo
  曾 céng zēng
  期 qī jī
  奇 qí jī
  系 xì jì
  露 lù lòu
  落 luò là lào
  薄 báo bó bò
  塞 sāi sè sài
  载 zài zǎi
  冠 guān guàn
  哄 hǒng hōng hòng
  闷 mēn mèn
  扎 zhā zā zhá
  宁 níng nìng
  强 qiáng qiǎng jiàng
  宿 sù xiǔ xiù
  屏 píng bǐng
  埋 mái mán
  模 mó mú
  藏 cáng zàng
  校 xiào jiào
  骨 gǔ gū
  哪 nǎ na něi
  吗 ma mǎ má
  呢 ne ní
  啊 a ā á ǎ à
  喂 wèi wéi
  压 yā yà
  挣 zhèng zhēng
  撒 sā sǎ
  咽 yān yàn yè
  晕 yūn yùn
  蒙 méng mēng měng
  鲜 xiān xiǎn
  场 chǎng cháng
  炮 pào páo bāo
  待 dài dāi
  拉 lā lá
  磨 mó mò
  横 héng hèng
  涨 zhǎng zhàng
  舍 shě shè
  扫 sǎo sào
  汗 hàn hán
  华 huá huà huā
  仔 zǐ zǎi
  劈 pī pǐ
  剥 bāo bō
  翘 qiào qiáo
  混 hùn hún
  曲 qǔ qū
  识 shí zhì
  委 wěi wēi
  熟 shú shóu
  色 sè shǎi
  卡 kǎ qiǎ
  禁 jìn jīn
  勒 lè lēi
  将 jiāng jiàng
  创 chuàng chuāng
  丧 sàng sāng
  任 rèn rén
  粘 zhān nián
  更 gèng gēng
  挨 āi ái
  哈 hā hǎ hà
  厦 shà xià
  奔 bēn bèn
  钻 zuān zuàn
  长 cháng zhǎng
  还 hái huán
  行 xíng háng
  乐 lè yuè
  调 diào tiáo
  觉 jué jiào
  角 jiǎo jué
  了 le liǎo
  的 de dí dì
  给 gěi jǐ
  会 huì kuài
  只 zhī zhǐ
  旋 xuán xuàn
  看 kàn kān
  奔 bēn bèn
  佛 fó fú
  切 qiē qiè
  句 jù gōu
  著 zhù zhe zhuó
  咳 ké hāi
  罗 luó luō
  脊 jǐ jí
  卜 bǔ bo
  卓 zhuó zhuō
  萎 wěi wēi
  茄 qié jiā
  揣 chuǎi chuāi
  啥 shá shà
  乾 qián gān
  匙 chí shi
  绩 jì
  甚 shèn shén
  供 gōng gòng
  处 chǔ chù
  提 tí dī
  似 sì shì
  冲 chōng chòng
  弄 nòng lòng
  率 lǜ shuài
  血 xuè xiě
  削 xiāo xuē
  给 gěi jǐ
  扁 biǎn piān
  厂 chǎng ān
  蹊 qī xī
  否 fǒu pǐ
  绿 lǜ lù
  剂 jì
  澄 chéng dèng
  叶 yè xié
  解 jiě jiè xiè
  炸 zhà zhá
  铁 tiě
  沉 chén
  晃 huǎng huàng
  系 xì jì
  颤 chàn zhàn
  哟 yō yo
  嗯 ēn ńg ňg ǹg
  哦 ó ò é
  唉 āi ài
`;

describe("the readings of the levels' characters", () => {
  it("lists every reading of a polyphone, so no reading question offers a real one in another tone as wrong", () => {
    const known = new Map(levelData.flatMap((l) => l.characters.flat()).map((c) => [c.char, c]));
    const missing: string[] = [];
    for (const line of POLYPHONES.trim().split("\n")) {
      const [char = "", ...readings] = line.trim().split(/\s+/u);
      const c = known.get(char);
      if (!c) continue;
      const all = new Set([c.reading, ...c.others].map((r) => r.normalize("NFC")));
      const same = readings.filter((r) => toneless(r) === toneless(c.reading));
      for (const r of same) if (!all.has(r.normalize("NFC"))) missing.push(`${char} ${r}`);
    }
    expect(missing).toEqual([]);
  });
});
