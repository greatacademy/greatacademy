// The words of classical Chinese of the Gaokao course (classical.ts): sentences of public-domain classical prose outside
// the textbooks, none of them asked in a lower course. Fables and anecdotes for the first knowledge point, the histories
// for the second.

/**
 * gaokaoClassicalData are the items of each knowledge point, a line each, split by " | ": the sentence with the character
 * asked about in brackets after it, the right meaning or usage, three wrong ones split by "／", the sentence in modern
 * Chinese, the sentence in English, and the right meaning in English.
 */
export const gaokaoClassicalData = {
  junior: `
齐人有欲金者，清旦衣冠而之市（之） | 到……去 | 的／代词，代金子／取消句子独立性 | 齐国有个想要金子的人，清早穿戴整齐到集市去。 | A man of Qi who wanted gold dressed early and went to the market. | to go to
吏捕得之，问曰：“人皆在焉，子攫人之金何？”（攫） | 抢夺 | 捡拾／购买／偷看 | 官吏抓住了他，问道：“人都在那里，你为什么抢别人的金子？” | The officers caught him and asked why he snatched the gold with everyone there. | to snatch
人有亡斧者，意其邻之子（亡） | 丢失 | 逃跑／死亡／灭亡 | 有个人丢了斧子，怀疑是邻居家的儿子偷的。 | A man who lost his axe suspected his neighbour's son. | to lose
视其行步，窃斧也（窃） | 偷 | 私下，暗中／谦辞，私自／浅薄 | 看他走路的样子，像是偷斧子的人。 | Watching how he walked, he looked like the thief of the axe. | to steal
俄而抇其谷而得其斧（俄而） | 不久，一会儿 | 突然之间／过了很多年／于是就 | 不久，他挖掘山谷时找到了自己的斧子。 | Soon after, digging in the valley, he found his axe. | soon after
人有卖骏马者，比三旦立市，人莫知之（比） | 接连 | 比较／等到／靠近 | 有个卖骏马的人，接连三个早晨站在集市上，没有人知道这是好马。 | A man selling a fine horse stood in the market three mornings in a row, and no one took notice. | in a row
伯乐乃还而视之，去而顾之（顾） | 回头看 | 拜访／照顾／但是 | 伯乐于是绕着马看了看，离开时又回头看了它一眼。 | Bole walked round it and looked, and as he left he looked back at it. | to look back
一旦而马价十倍（一旦） | 一天之内 | 如果有一天／不久以后／万一 | 一天之内，马的价钱涨了十倍。 | Within a day the horse's price rose tenfold. | within a day
有一人欲依附，歆辄难之（辄） | 就，立即 | 总是／曾经／竟然 | 有一个人想搭船，华歆立即表示为难。 | A man asked to come aboard, and Hua Xin at once objected. | at once
既已纳其自托，宁可以急相弃邪（宁） | 难道，怎么 | 宁愿／安宁／宁可 | 既然已经接受了他的托付，难道可以因为情况危急就抛弃他吗？ | Having taken him in, how could we abandon him in danger? | how could
魏武将见匈奴使，自以形陋，不足雄远国（雄） | 称雄于，威慑 | 雄壮的／雄性的／英雄 | 魏武帝将要接见匈奴使者，自认为相貌丑陋，不能够威慑远方的国家。 | About to receive the Xiongnu envoy, Cao Cao thought his looks too plain to awe a distant nation. | to overawe
何不炳烛乎（炳） | 点燃 | 明亮的／拿着／熄灭 | 为什么不点起蜡烛呢？ | Why not light a candle? | to light
安有为人臣而戏其君乎（安） | 哪里，怎么 | 安全／安定／于是 | 哪里有做臣子的戏弄他的君主的呢？ | Where is the subject who mocks his lord? | where, how
升概甚平，遇客甚谨（谨） | 恭敬周到 | 严格／仅仅／谨慎多疑 | 量酒的器具很公平，接待客人很恭敬周到。 | His measures were fair and he served his customers with every courtesy. | courteous
为酒甚美，县帜甚高（县） | 同“悬”，悬挂 | 县城／县令／衡量 | 酿的酒很好，酒旗挂得很高。 | His wine was fine and his sign hung high. | to hang
然而不售，酒酸（售） | 卖出去 | 购买／价格／收藏 | 可是酒卖不出去，都放酸了。 | Yet the wine did not sell, and it turned sour. | to sell
怪其故，问其所知闾长者杨倩（怪） | 对……感到奇怪 | 怪物／责怪／非常 | 他对其中的缘故感到奇怪，就去问他认识的里中长者杨倩。 | Puzzled at the cause, he asked an elder he knew, Yang Qian. | to wonder at
荆人欲袭宋，使人先表澭水（表） | 在……设立标记 | 表面／表达／表格 | 楚国人想偷袭宋国，派人先在澭水里设立标记。 | The men of Chu, planning to raid Song, sent men ahead to mark the Yong River. | to mark
澭水暴益，荆人弗知（暴） | 突然，猛然 | 残暴／暴露／强大 | 澭水突然上涨，楚国人不知道。 | The Yong rose suddenly, and the men of Chu did not know. | suddenly
杨朱之弟曰布，衣素衣而出（衣） | 穿 | 衣服／依靠／遮盖 | 杨朱的弟弟叫杨布，穿着白衣服出门。 | Yang Zhu's brother Bu went out wearing white. | to wear
天雨，解素衣，衣缁衣而反（反） | 同“返”，返回 | 相反／反对／反而 | 天下雨了，他脱下白衣服，穿着黑衣服回来。 | It rained, so he took off the white and came back in black. | to return
子无扑之，子亦犹是也（犹） | 如同，好像 | 还，仍然／犹豫／尚且 | 你不要打它，你也会像它这样的。 | Don't beat it: you would be just the same. | just like
景公之时，雨雪三日而不霁（霁） | 雨雪停止，天放晴 | 下雪／寒冷／结冰 | 齐景公在位时，下了三天雪还不放晴。 | In Duke Jing's time it snowed three days without clearing. | to clear up
公被狐白之裘，坐堂侧陛（被） | 同“披”，穿着 | 被子／表示被动／遭受 | 景公披着白狐皮袍子，坐在殿堂一侧的台阶上。 | The duke, wrapped in white fox fur, sat on the steps by the hall. | to wear over the shoulders
晏子入见，立有间（有间） | 一会儿 | 有空闲／有隔阂／有缝隙 | 晏子进宫拜见，站了一会儿。 | Yanzi came in and stood a while. | a while
`,
  senior: `
广廉，得赏赐辄分其麾下（廉） | 廉洁，不贪财 | 便宜，价格低／考察，查访／棱角 | 李广廉洁，得到赏赐总是分给他的部下。 | Li Guang was clean-handed: what he was given he shared with his men. | clean-handed
广不谢大将军而起行，意甚愠怒（谢） | 辞别 | 感谢／道歉／凋谢 | 李广不向大将军辞别就起身走了，心里非常恼怒。 | Li Guang left without taking leave of the general, in a rage. | to take leave of
广讷口少言（讷） | 说话迟钝 | 嗓音低沉／谨慎小心／傲慢无礼 | 李广不善言辞，很少说话。 | Li Guang was slow of speech and said little. | slow of speech
信钓于城下，诸母漂，有一母见信饥，饭信（饭） | 给……饭吃 | 米饭／吃饭／做饭 | 韩信在城下钓鱼，几位老大娘在漂洗丝絮，有一位大娘看见韩信饿了，就拿饭给他吃。 | Han Xin fished below the wall; an old washerwoman saw he was hungry and fed him. | to feed
吾必有以重报母（重） | 厚重地，重重地 | 重复，再一次／重视／沉重的 | 我一定会重重地报答您。 | I will repay you richly. | richly
大丈夫不能自食，吾哀王孙而进食（哀） | 怜悯，同情 | 悲伤／哀悼／哀求 | 大丈夫不能养活自己，我是可怜你这位公子才给你饭吃。 | A grown man who cannot feed himself: I pitied you and fed you. | to pity
上尝罢朝，怒曰：“会须杀此田舍翁！”（会） | 应当，一定要 | 会见／恰逢／能够 | 皇上曾经退朝后，生气地说：“一定要杀了这个乡巴佬！” | Leaving court once, the emperor said in anger that he must kill that old peasant. | must
拯立朝刚毅，贵戚宦官为之敛手（敛） | 收敛，约束 | 收集／搜刮／装殓 | 包拯在朝廷为官刚正坚毅，皇亲国戚和宦官因此都有所收敛。 | Bao Zheng stood so firm at court that the emperor's kin and the eunuchs held back. | to hold back
人以包拯笑比黄河清（比） | 比作 | 并列／接连／近来 | 人们把包拯笑一笑比作黄河水变清。 | People likened a smile from Bao Zheng to the Yellow River running clear. | to liken
故人、亲党皆绝之（绝） | 断绝交往 | 绝妙／极，最／横渡 | 老朋友和亲戚都和他断绝了来往。 | His old friends and kin all broke with him. | to break off with
以铜为镜，可以正衣冠（正） | 使……端正 | 正好，恰好／正直的／纠正过错 | 用铜做镜子，可以使衣帽端正。 | A mirror of bronze lets one set one's clothes straight. | to set straight
布袍脱粟，令老仆艺蔬自给（艺） | 种植 | 技艺／艺术／准则，限度 | 穿布袍，吃糙米，让老仆人种菜供自己吃。 | He wore cotton, ate coarse grain, and had his old servant grow vegetables for the household. | to grow
总督胡宗宪尝语人曰（尝） | 曾经 | 品尝／尝试／常常 | 总督胡宗宪曾经对人说。 | The governor Hu Zongxian once told someone. | once
每感激论天下事，奋不顾身（感激） | 情绪激动 | 感谢／感动并激励他人／感激涕零 | 每当他情绪激动地议论天下大事，总是奋不顾身。 | Whenever he spoke with feeling on the affairs of the realm, he did not spare himself. | stirred
泣而辞母，去之应天府（去） | 离开 | 前往／去掉／过去的 | 他流着泪辞别母亲，离开家到应天府去。 | Weeping, he took leave of his mother and left for Yingtian. | to leave
飞事亲至孝（事） | 侍奉 | 事情／从事／事故 | 岳飞侍奉父母极其孝顺。 | Yue Fei served his parents with the utmost devotion. | to serve
卒有取民麻一缕以束刍者，立斩以徇（徇） | 示众 | 徇私／顺从／殉葬 | 有个士兵拿了百姓一缕麻来捆草料，岳飞立即把他斩首示众。 | A soldier who took a strand of a villager's hemp to tie fodder was beheaded at once as a warning to all. | to display as a warning
石奢者，楚昭王相也，坚直廉正，无所阿避（阿） | 迎合，偏袒 | 山的弯曲处／词头，无义／屋檐 | 石奢是楚昭王的国相，刚强正直，廉洁公正，从不迎合权贵，也不回避什么。 | Shi She, minister of King Zhao of Chu, was firm and upright, and favoured no one. | to favour
宣叩头曰：“愿乞一言而死。”（乞） | 请求 | 乞讨／给予／乞丐 | 董宣叩头说：“希望允许我说一句话再死。” | Dong Xuan knocked his head and asked leave to say one word before he died. | to ask for
因敕强项令出（敕） | （帝王）下令 | 赦免／告诫／敕书 | 光武帝于是下令：“硬脖子县令出去！” | The emperor then ordered the stiff-necked magistrate out. | to order
上问侍臣：“创业与守成孰难？”（孰） | 哪一个 | 熟悉／谁家／仔细 | 皇上问身边的大臣：“开创基业和守住基业，哪一个更难？” | The emperor asked his ministers which was harder, founding the realm or keeping it. | which
征状貌不逾中人，而有胆略（逾） | 超过 | 逾期／更加／同“愉”，愉快 | 魏征的相貌没有超过一般人，却有胆量和谋略。 | Wei Zheng looked no better than the common run, yet he had courage and judgement. | to surpass
管仲曰：“吾始困时，尝与鲍叔贾。”（贾） | 做买卖 | 价格／商人／购买 | 管仲说：“我当初贫困时，曾经和鲍叔一起做买卖。” | Guan Zhong said that when he was poor he had traded together with Bao Shu. | to trade
鲍叔遂进管仲（进） | 推荐 | 前进／进献／进入 | 鲍叔于是推荐了管仲。 | Bao Shu then recommended Guan Zhong. | to recommend
`,
} as const;
