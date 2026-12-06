// The sayings recited in grades 1 to 6: the sayings, proverbs, couplets and rhymes that the national textbook (统编) of
// each grade teaches to recite, under 日积月累 or as a lesson of 识字, closing the recitation the stages ask for
// (docs/chinese-curriculum.md §18.8). Each group is the textbook's, whole, in the order the textbook teaches it; its
// title names what it is about, as the textbook gives it none, except 人之初, 弟子规 and the two songs. The sayings
// are classical or folk and in the public domain; what each line means is written for this subject. The format is that
// of parsePoems; an author of `-` dynasty is a group of no one time.

import { parsePoems } from "./poems.ts";

/** gradeOneSayings are the sayings recited in grade 1. */
export const gradeOneSayings = parsePoems(
  `
recite-xi-shi-su-yu | 惜时俗语 | Sayings on Time | 俗语 | Folk sayings | - | -
一年之计在于春， | 一年的打算，要在春天就做好 | 计>记 于>干
一日之计在于晨。 | 一天的打算，要在早晨就做好 | 晨>辰 日>目
一寸光阴一寸金， | 一点点时间，就像一点点金子那样宝贵 | 阴>阳 寸>才
寸金难买寸光阴。 | 可是一点点金子，也买不回一点点时间 | 难>谁 买>卖

recite-su-yu-si-ze | 俗语四则 | Four Folk Sayings | 俗语 | Folk sayings | - | -
种瓜得瓜， | 种下的是瓜，收获的就是瓜 | 瓜>爪 得>的
种豆得豆。 | 种下的是豆，收获的就是豆，做什么事就得什么结果 | 豆>逗 种>钟
前人栽树， | 前面的人种下了树 | 栽>裁 树>村
后人乘凉。 | 后来的人在树荫下乘凉，享受前人留下的好处 | 乘>剩 凉>谅
千里之行， | 要走一千里远的路 | 行>形 千>干
始于足下。 | 也要从脚下的第一步走起 | 始>治 足>是
百尺竿头， | 已经爬到了百尺高的竹竿顶上 | 竿>杆 尺>只
更进一步。 | 还要再往上走一步，有了成绩还要继续努力 | 更>史 进>近

recite-ren-zhi-chu | 人之初 | At the Start of Life | 《三字经》 | the Three Character Classic | 宋 | Song
人之初，性本善。 | 人刚生下来的时候，本性都是善良的 | 初>补 善>喜
性相近，习相远。 | 大家的本性都差不多，因为学的东西和身边的环境不同，后来就相差很远了 | 相>想 习>刁
苟不教，性乃迁。 | 如果不好好教育，善良的本性就会改变 | 苟>荀 迁>迂
教之道，贵以专。 | 教育孩子的方法，最要紧的是专心一意 | 贵>责 专>传
子不学，非所宜。 | 小孩子不肯学习，是不应该的 | 宜>宣 非>菲
幼不学，老何为？ | 小时候不学习，到老了又能做什么呢 | 幼>幻 何>河
玉不琢，不成器。 | 玉石不经过雕琢，就成不了有用的器物 | 琢>啄 器>哭
人不学，不知义。 | 人不学习，就不懂得做人的道理 | 义>又 知>和

recite-qi-xiang-yan-yu | 气象谚语 | Weather Proverbs | 气象谚语 | Weather proverbs | - | -
朝霞不出门， | 早晨天边有彩霞，往往要下雨，不要出远门 | 霞>暇 朝>潮
晚霞行千里。 | 傍晚天边有彩霞，第二天多半是晴天，可以出远门 | 晚>挽 行>形
有雨山戴帽， | 山顶被云雾罩住，像戴了一顶帽子，就要下雨了 | 戴>带 帽>冒
无雨半山腰。 | 云雾只停在半山腰，就不会下雨 | 腰>要 半>伴
早晨下雨当日晴， | 早晨下的雨，当天就会转晴 | 晴>睛 晨>辰
晚上下雨到天明。 | 晚上下的雨，会一直下到天亮 | 明>朋 到>倒
蚂蚁搬家蛇过道， | 看见蚂蚁搬家、蛇爬过道路 | 蚂>妈 搬>般
大雨不久要来到。 | 就知道大雨很快就要来了 | 久>么 到>倒

recite-du-shu-ming-yan | 读书名言 | Sayings on Reading | 名言（《论语》《荀子》、董遇、董其昌） | Sayings (the Analects, the Xunzi, Dong Yu, Dong Qichang) | - | -
敏而好学， | 聪明又爱学习 | 敏>每 而>面
不耻下问。 | 不把向不如自己的人请教当作丢脸的事 | 耻>址 问>间
不知则问， | 不知道的就去问 | 则>测 知>和
不能则学。 | 不会的就去学 | 能>熊 学>觉
读书百遍， | 一本书读上很多遍 | 遍>偏 读>续
而义自见。 | 书里的意思自然就明白了 | 义>议 见>贝
读书万卷， | 读很多很多的书 | 卷>券 万>方
行万里路。 | 走很远很远的路 | 路>露 里>理
`,
  "sayings",
);

/** gradeTwoSayings are the sayings recited in grade 2. */
export const gradeTwoSayings = parsePoems(
  `
recite-dui-lian-san-fu | 对联三副 | Three Couplets | 传统对联 | Traditional couplets | - | -
有山皆图画， | 有山的地方，处处都像一幅画 | 皆>背 图>围
无水不文章。 | 有水的地方，处处都像一篇好文章 | 章>彰 无>天
一畦春韭绿， | 一块菜地里，春天的韭菜绿油油的 | 畦>洼 韭>非
十里稻花香。 | 十里稻田飘着稻花的香气 | 稻>滔 香>杳
忠厚传家远， | 忠诚厚道的家风，能在家里传得长久 | 忠>中 厚>后
诗书继世长。 | 读书学习的风气，能一代一代传下去 | 继>断 诗>持

recite-ming-sheng-su-yu | 名胜俗语 | Sayings on Famous Places | 俗语 | Folk sayings | - | -
桂林山水甲天下。 | 桂林的山水是天下第一 | 桂>挂 甲>申
上有天堂， | 天上有美丽的天堂 | 堂>常 有>友
下有苏杭。 | 人间有美丽的苏州和杭州 | 苏>办 杭>航
五岳归来不看山， | 游过五岳回来，别的山就不想看了 | 岳>兵 归>旧
黄山归来不看岳。 | 游过黄山回来，连五岳也不想看了 | 黄>寅 看>着

recite-li-zhi-ming-yan | 立志名言 | Sayings on Ambition | 名言（《后汉书》、诸葛亮、《传家宝》） | Sayings (the Book of the Later Han, Zhuge Liang, Heirlooms of the Family) | - | -
有志者事竟成。 | 有志气的人，做事终究会成功 | 志>忘 竟>竞 成>城
志当存高远。 | 一个人的志向应当远大 | 当>挡 存>在 远>运
有志不在年高。 | 有没有志气，不在于年纪的大小 | 在>再 年>午 志>忘

recite-shu-jiu-ge | 数九歌 | The Counting-Nines Song | 民间歌谣 | Folk rhyme | - | -
一九二九不出手， | 冬至以后的头两个九天，冷得不敢把手伸出来 | 九>丸 手>毛
三九四九冰上走， | 第三、第四个九天，河水结了厚冰，人能在冰上走 | 冰>水 走>赴
五九六九， | 到了第五、第六个九天 | 九>丸 六>大
沿河看柳。 | 可以沿着河岸看柳树发芽了 | 沿>铅 看>着
七九河开， | 第七个九天，河里的冰化开了 | 河>何 开>升
八九雁来， | 第八个九天，大雁从南方飞回来了 | 雁>燕 来>未
九九加一九， | 九个九天过完，再过一个九天 | 加>如 九>丸
耕牛遍地走。 | 到处都是耕地的牛了 | 耕>井 遍>偏

recite-zhu-ren-su-yu | 助人俗语 | Sayings on Helping Others | 俗语 | Folk sayings | - | -
予人玫瑰， | 送给别人玫瑰花 | 予>子 玫>枚
手有余香。 | 自己的手上也会留下香味，帮助别人，自己也快乐 | 余>佘 香>杳
平时肯帮人， | 平时愿意帮助别人 | 肯>背 帮>邦
急时有人帮。 | 自己有急事的时候，就会有人来帮助 | 急>息 时>对
与其锦上添花， | 与其在已经很美的锦缎上再绣上花 | 锦>棉 添>舔
不如雪中送炭。 | 不如在下雪天给人送去取暖的炭，在别人最需要的时候帮一把 | 炭>灰 送>选

recite-cheng-xin-ming-yan | 诚信名言 | Sayings on Keeping One's Word | 名言（《老子》《左传》《韩非子》） | Sayings (the Laozi, the Zuo Zhuan, the Han Feizi) | - | -
轻诺必寡信。 | 随随便便答应别人的人，一定很少守信用 | 诺>若 寡>宴 信>言
失信不立。 | 不守信用，就不能在世上立足 | 失>矢 信>言 立>位
小信诚则大信立。 | 小事上守信用，大事上的信用也就建立起来了 | 诚>城 则>测 信>言

recite-di-zi-gui | 弟子规（节选） | Rules for Students (Excerpt) | 《弟子规》 | Rules for Students | 清 | Qing
冠必正，纽必结， | 帽子一定要戴端正，纽扣一定要扣好 | 冠>寇 纽>扭
袜与履，俱紧切。 | 袜子和鞋子都要穿得服帖整齐 | 履>屡 俱>具
置冠服，有定位， | 放帽子和衣服，要有固定的地方 | 置>直 位>住
勿乱顿，致污秽。 | 不要乱丢乱放，弄得又脏又乱 | 污>汗 顿>吨
唯德学，唯才艺， | 只有品德、学问和才能技艺 | 德>得 唯>维
不如人，当自励。 | 不如别人的时候，应当自己勉励自己 | 励>厉 当>挡
若衣服，若饮食， | 至于穿的衣服、吃的饮食 | 饮>钦 若>苦
不如人，勿生戚。 | 不如别人的时候，不要难过忧愁 | 戚>威 勿>匆

recite-jie-qi-ge | 二十四节气歌 | Song of the Twenty-Four Solar Terms | 民间歌谣 | Folk rhyme | - | -
春雨惊春清谷天， | 春天的节气：立春、雨水、惊蛰、春分、清明、谷雨 | 惊>凉 谷>容
夏满芒夏暑相连。 | 夏天的节气：立夏、小满、芒种、夏至、小暑、大暑 | 芒>茫 暑>署
秋处露秋寒霜降， | 秋天的节气：立秋、处暑、白露、秋分、寒露、霜降 | 霜>箱 露>路
冬雪雪冬小大寒。 | 冬天的节气：立冬、小雪、大雪、冬至、小寒、大寒 | 寒>塞 冬>各
`,
  "sayings",
);

/** gradeThreeSayings are the sayings recited in grade 3. */
export const gradeThreeSayings = parsePoems(
  `
recite-ming-li-su-yu | 明理俗语 | Sayings on Reason | 俗语 | Folk sayings | - | -
灯不拨不亮， | 油灯的灯芯不拨一拨，灯就不亮 | 拨>拔 亮>壳
理不辩不明。 | 道理不经过辩论，就弄不清楚 | 辩>辨 明>朋
有理走遍天下， | 有道理，走到哪里都行得通 | 遍>偏 理>里
无理寸步难行。 | 没有道理，一小步也走不动 | 寸>才 难>谁
一时强弱在于力， | 一时谁强谁弱，靠的是力气 | 弱>溺 力>办
万古胜负在于理。 | 长远来看谁胜谁败，靠的是道理 | 胜>性 负>员

recite-tuan-jie-su-yu | 团结俗语 | Sayings on Working Together | 俗语 | Folk sayings | - | -
人心齐，泰山移。 | 大家一条心，连泰山也能移走 | 泰>秦 移>侈
二人同心， | 两个人一条心 | 同>问 心>必
其利断金。 | 力量大得能切断金属 | 利>例 断>继
三个臭皮匠， | 三个普通的皮匠一起想办法 | 臭>具 匠>匣
顶个诸葛亮。 | 就抵得上一个聪明的诸葛亮 | 顶>项 葛>喝
一个篱笆三个桩， | 一道篱笆要靠三根木桩撑着 | 篱>离 桩>庄
一个好汉三个帮。 | 一个能干的人也要几个人帮忙 | 汉>汗 帮>邦

recite-ren-ai-ming-yan | 仁爱名言 | Sayings on Kindness | 名言（《墨子》《论语》《孟子》《荀子》） | Sayings (the Mozi, the Analects, the Mencius, the Xunzi) | - | -
爱人若爱其身。 | 爱别人要像爱自己一样 | 若>苦 其>甚
不迁怒，不贰过。 | 不把怒气发到别人身上，同样的错误不犯第二次 | 迁>迂 贰>贷
仁者爱人， | 有仁德的人爱护别人 | 仁>任 者>着
有礼者敬人。 | 懂礼貌的人尊敬别人 | 礼>扎 敬>警
与人善言， | 对别人说善意的话 | 善>喜 言>信
暖于布帛； | 比给人穿上布和丝绸做的衣服还要温暖 | 帛>皂 暖>缓
伤人以言， | 用恶毒的话伤害别人 | 伤>场 以>似
深于矛戟。 | 比用矛和戟刺人伤得还要深 | 戟>载 矛>予

recite-gai-guo-ming-yan | 改过名言 | Sayings on Mending Mistakes | 名言（《周易》《论语》《左传》、苏轼） | Sayings (the Book of Changes, the Analects, the Zuo Zhuan, Su Shi) | - | -
见善则迁， | 看到别人好的品行，就向他学习 | 迁>迂 善>喜
有过则改。 | 自己有了过错，就改正 | 改>攻 则>测
过而不改， | 犯了错误却不改正 | 过>边 改>攻
是谓过矣。 | 这才叫真正的错误 | 谓>渭 是>事
人谁无过？ | 人哪有不犯错误的呢 | 谁>准 过>边
过而能改， | 有了过错能够改正 | 能>熊 改>攻
善莫大焉。 | 就没有比这更好的事了 | 莫>暮 焉>马
改过不吝， | 改正错误，毫不犹豫 | 吝>各 过>边
从善如流。 | 听从好的意见，像水往低处流一样顺畅自然 | 从>丛 流>留
`,
  "sayings",
);

/** gradeFourSayings are the sayings recited in grade 4. */
export const gradeFourSayings = parsePoems(
  `
recite-hao-wen-ming-yan | 好问名言 | Sayings on Asking | 名言（《尚书》《礼记》、王充、韩愈） | Sayings (the Book of Documents, the Book of Rites, Wang Chong, Han Yu) | - | -
好问则裕， | 喜欢向别人请教，学识就会丰富 | 裕>浴 则>侧
自用则小。 | 自以为是，学识就会狭小 | 用>甩 小>少
博学之，审问之， | 广泛地学习，详细地请教 | 博>搏 审>宙
慎思之，明辨之， | 谨慎地思考，清楚地分辨 | 慎>镇 辨>辩
笃行之。 | 切切实实地去做 | 笃>竺 行>形
智能之士， | 有才智的人 | 智>知 士>土
不学不成， | 不学习也不能成才 | 成>城 学>觉
不问不知。 | 不请教也不能懂得 | 问>间 知>和
人非生而知之者， | 人不是一生下来就什么都懂的 | 非>菲 而>面
孰能无惑？ | 谁能没有疑惑呢 | 孰>熟 惑>感

recite-qiu-ji-nong-yan | 秋季农谚 | Autumn Farm Proverbs | 农谚 | Farm proverbs | - | -
立了秋，把扇丢。 | 立秋以后天气转凉，扇子就用不着了 | 扇>扁 丢>去
二八月，乱穿衣。 | 二月和八月冷热多变，人们的衣服有厚有薄 | 穿>窗 乱>舌
夏雨少，秋霜早。 | 夏天雨水少，秋天的霜就来得早 | 霜>箱 早>旱
八月里来雁门开， | 到了八月，大雁成群地往南飞了 | 雁>燕 门>们
雁儿脚上带霜来。 | 大雁的脚上好像带来了寒霜 | 带>戴 霜>箱
一场秋雨一场寒， | 下一场秋雨，天气就冷一层 | 场>汤 寒>塞
十场秋雨要穿棉。 | 下过十场秋雨，就要穿上棉衣了 | 棉>绵 穿>窗
八月暖，九月温， | 八月、九月天气还暖和 | 暖>缓 温>湿
十月还有小阳春。 | 十月里还有一段像春天一样温暖的日子 | 阳>阴 还>环

recite-dui-lian-si-fu | 对联四副 | Four Couplets | 对联 | Couplets | - | -
白马西风塞上， | 骑着白马，迎着西风，驰骋在北方的边塞 | 塞>赛 马>乌
杏花烟雨江南。 | 杏花盛开，细雨如烟，这是江南的景色 | 杏>否 烟>咽
雾锁山头山锁雾， | 雾气锁住了山头，山头也锁住了雾气 | 锁>琐 雾>露
天连水尾水连天。 | 天连着水的尽头，水的尽头也连着天 | 尾>屋 连>莲
清风明月本无价， | 清风和明月本来不用花钱买 | 价>介 本>木
近水远山皆有情。 | 近处的水、远处的山都好像充满了情意 | 皆>背 情>晴
四面荷花三面柳， | 四面开着荷花，三面种着柳树 | 面>而 荷>何
一城山色半城湖。 | 城中一半是山色，一半是湖光 | 湖>糊 色>包

recite-zi-qiang-ming-yan | 自强名言 | Sayings on Self-Strengthening | 名言（《周易》《老子》《论语》《孟子》） | Sayings (the Book of Changes, the Laozi, the Analects, the Mencius) | - | -
天行健，君子以自强不息。 | 天体运行刚强有力，君子也应当奋发向上，永不停止 | 健>建 息>熄
胜人者有力， | 能胜过别人的人，只是有力气 | 胜>性 者>着
自胜者强。 | 能战胜自己的人，才是真正的强大 | 强>弹 自>白
不怨天，不尤人。 | 不抱怨上天，也不责怪别人 | 怨>怒 尤>优
生于忧患而死于安乐。 | 忧愁祸患使人生存，安逸享乐使人灭亡 | 忧>优 患>串
`,
  "sayings",
);

/** gradeFiveSayings are the sayings recited in grade 5. */
export const gradeFiveSayings = parsePoems(
  `
recite-qin-jian-ming-yan | 勤俭名言 | Sayings on Thrift | 名言（诸葛亮、魏征、司马光、朱用纯） | Sayings (Zhuge Liang, Wei Zheng, Sima Guang, Zhu Yongchun) | - | -
夫君子之行， | 君子的品行 | 夫>天 行>形
静以修身， | 用宁静来修养身心 | 静>净 以>已
俭以养德， | 用节俭来培养品德 | 俭>检 德>得
非淡泊无以明志， | 不把名利看得淡，就不能明确自己的志向 | 泊>拍 淡>谈
非宁静无以致远。 | 不宁静专一，就不能实现远大的理想 | 致>至 宁>宇
居安思危， | 生活安定的时候，要想到可能出现的危险 | 居>据 思>恩
戒奢以俭。 | 戒除奢侈，崇尚节俭 | 戒>戎 奢>著
由俭入奢易， | 从节俭变得奢侈很容易 | 入>人 俭>检
由奢入俭难。 | 从奢侈回到节俭就难了 | 奢>著 难>谁
一粥一饭， | 每一碗粥、每一顿饭 | 饭>饮 粥>弼
当思来之不易； | 都应当想到它们来得不容易 | 思>恩 易>意
半丝半缕， | 每半根丝、半条线 | 缕>屡 丝>丛
恒念物力维艰。 | 都要常常想到得到这些东西多么艰难 | 恒>桓 艰>坚

recite-yi-li-ming-yan | 义利名言 | Sayings on Right and Profit | 名言（《论语》《孟子》《左传》《朱子语类》） | Sayings (the Analects, the Mencius, the Zuo Zhuan, the Classified Sayings of Master Zhu) | - | -
君子喻于义， | 君子懂得、看重的是道义 | 喻>谕 义>议
小人喻于利。 | 小人懂得、看重的是私利 | 利>例 于>干
君子坦荡荡， | 君子心胸宽广，光明磊落 | 坦>担 荡>汤
小人长戚戚。 | 小人常常忧愁不安 | 戚>威 长>常
恻隐之心， | 同情别人的心 | 恻>侧 隐>稳
仁之端也。 | 是仁的开端 | 端>瑞 仁>任
多行不义， | 坏事做多了 | 义>议 行>形
必自毙。 | 一定会自取灭亡 | 毙>毕 必>心
人有耻，则能有所不为。 | 人有了羞耻心，就会有些事坚决不去做 | 耻>址 为>伪
`,
  "sayings",
);

/** gradeSixSayings are the sayings recited in grade 6. */
export const gradeSixSayings = parsePoems(
  `
recite-ai-guo-ming-yan | 爱国名言 | Sayings of Love for the Country | 名言（诸葛亮、曹植、李纲、陆游） | Sayings (Zhuge Liang, Cao Zhi, Li Gang, Lu You) | - | -
鞠躬尽瘁， | 恭敬谨慎，用尽全部的力量 | 鞠>菊 瘁>粹
死而后已。 | 一直到死才停止 | 已>己 而>面
捐躯赴国难， | 为国家的危难献出生命 | 躯>驱 赴>赶
视死忽如归。 | 把死看得像回家一样平常 | 视>现 忽>勿
祖宗疆土， | 祖先留下的国土 | 疆>僵 土>士
当以死守， | 应当拼死守卫 | 守>字 当>挡
不可以尺寸与人。 | 一尺一寸也不能让给别人 | 寸>才 与>于
位卑未敢忘忧国。 | 地位虽然低微，也不敢忘记为国家担忧 | 卑>碑 忧>优

recite-ren-sheng-su-yu | 人生俗语 | Sayings on Life | 俗语 | Folk sayings | - | -
有意栽花花不发， | 用心栽的花，却不开 | 栽>裁 发>友
无心插柳柳成荫。 | 随手插下的柳枝，却长成了一片绿荫 | 荫>阴 成>城
良药苦口利于病， | 好药虽然苦，却有利于治病 | 良>艮 药>约
忠言逆耳利于行。 | 诚恳劝告的话虽然不好听，却有利于做事 | 逆>递 忠>中
树欲静而风不止， | 树想静下来，风却不停地吹 | 欲>浴 止>正
子欲养而亲不待。 | 子女想奉养父母的时候，父母却已经不在了 | 养>美 待>侍
常将有日思无日， | 富足的时候，要常常想想贫困的日子 | 将>奖 思>恩
莫把无时当有时。 | 不要在贫困的时候，还像富足时那样花费 | 莫>暮 把>吧
书到用时方恨少， | 到用的时候，才后悔书读得太少 | 恨>狠 方>万
事非经过不知难。 | 事情不亲身经历，就不知道它的难处 | 经>径 难>谁

recite-bian-tong-ming-yan | 变通名言 | Sayings on Change and Renewal | 名言（《周易》《礼记》《荀子》《淮南子》） | Sayings (the Book of Changes, the Book of Rites, the Xunzi, the Huainanzi) | - | -
穷则变，变则通， | 事物到了尽头就要变化，变化了就能通达 | 穷>究 变>恋
通则久。 | 通达了就能长久 | 久>么 则>侧
苟日新，日日新， | 如果有一天能使自己焕然一新，就要天天更新 | 苟>荀 新>亲
又日新。 | 更新了还要再更新 | 又>叉 日>曰
青，取之于蓝而青于蓝。 | 靛青是从蓝草里提取的，颜色却比蓝草更深，比喻学生能超过老师 | 于>干 蓝>篮
苟利于民， | 如果对百姓有利 | 苟>荀 民>氏
不必法古； | 就不必效法古代的做法 | 法>汰 古>占
苟周于事， | 如果对做事合适 | 周>同 事>是
不必循旧。 | 就不必遵循旧的规矩 | 循>盾 必>心
`,
  "sayings",
);
