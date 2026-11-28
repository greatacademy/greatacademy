// The faulty sentences and rhetorical devices of the Gaokao's use of language (language-choice.ts), at the level of the
// paper and none of them taught in a lower course. Written for this subject.

/**
 * gaokaoFaultyData are faulty sentences, a line each, split by " | ": the kind of fault, the faulty sentence, the sentence
 * mended, and what is wrong, in Chinese and in English. Their faults are those a careful reader can miss: long sentences
 * whose parts are far apart, two sides against one, a double negative, a cause offered as its own result.
 */
export const gaokaoFaultyData = `
搭配不当 | 通过开展垃圾分类进社区活动，居民们的环保意识和参与热情有了明显提高和增强。 | 通过开展垃圾分类进社区活动，居民们的环保意识明显增强，参与热情明显提高。 | “意识”与“提高”、“热情”与“增强”交错搭配，不如各配其词：意识增强，热情提高 | 意识 and 热情 are paired crosswise with 提高 and 增强; each needs its own verb
成分残缺 | 由于这家博物馆采用了数字化技术，使许多珍贵文物得以在网上展出，吸引了大量观众。 | 由于采用了数字化技术，这家博物馆的许多珍贵文物得以在网上展出，吸引了大量观众。 | “由于……使……”连用，句子缺了主语 | 由于 … 使 … leaves the sentence without a subject
语序不当 | 这次研讨会上，专家们对传统村落的保护问题广泛地进行了深入的讨论。 | 这次研讨会上，专家们对传统村落的保护问题进行了广泛而深入的讨论。 | 状语和定语位置不当，“广泛”应和“深入”一起修饰“讨论” | 广泛 is in the wrong place: it should qualify 讨论 with 深入
不合逻辑 | 能否保持良好的心态，是考生在考场上取得好成绩的关键。 | 能否保持良好的心态，是考生在考场上能否取得好成绩的关键。 | 前面说“能否”两面，后面只说“取得好成绩”一面，两面对一面 | 能否 gives two sides, while the result gives only one
成分赘余 | 他之所以能在比赛中获得一等奖，主要原因是因为他平时刻苦训练、从不懈怠。 | 他之所以能在比赛中获得一等奖，主要是因为他平时刻苦训练、从不懈怠。 | “原因”与“因为”语意重复 | 原因 and 因为 say the same thing twice
结构混乱 | 这部纪录片以普通人的视角为切入点，讲述了一个个感人的故事为主要内容。 | 这部纪录片以普通人的视角为切入点，讲述了一个个感人的故事。 | “讲述了……故事”和“以……为主要内容”两种句式杂糅 | two structures, 讲述了故事 and 以故事为主要内容, are mixed
表意不明 | 学校领导对三位老师的建议进行了认真的研究，决定下学期开始实施。 | 学校领导认真研究了三位老师提出的建议，决定下学期开始实施。 | “三位老师的建议”可以理解为三位老师提出的建议，也可以理解为关于三位老师的建议 | 三位老师的建议 may be advice from three teachers or advice about them
搭配不当 | 新修订的条例对网络平台的责任作了明确规定，进一步提升了个人信息保护的水平和力度。 | 新修订的条例对网络平台的责任作了明确规定，进一步提升了个人信息保护的水平，加大了保护力度。 | “提升”可以配“水平”，不能配“力度” | 提升 goes with 水平 but not with 力度
不合逻辑 | 为了防止这类事故不再发生，有关部门加强了对施工现场的安全检查。 | 为了防止这类事故再次发生，有关部门加强了对施工现场的安全检查。 | “防止”与“不再”构成多重否定，意思反了 | 防止 with 不再 is a double negative that turns the meaning round
不合逻辑 | 这家图书馆藏有古籍、地方志、外文书刊和图书等各类文献二十多万册。 | 这家图书馆藏有古籍、地方志、外文书刊等各类文献二十多万册。 | “图书”包含“古籍”“外文书刊”，概念并列不当 | 图书 includes 古籍 and 外文书刊, so they cannot stand side by side
语序不当 | 我们一定要发扬和继承中华民族勤劳节俭的优良传统。 | 我们一定要继承和发扬中华民族勤劳节俭的优良传统。 | 先继承才能发扬，“发扬”和“继承”语序颠倒 | one inherits a tradition before carrying it forward, so the verbs are reversed
成分赘余 | 据统计，今年报名参加志愿服务活动的人数大约在三千人左右。 | 据统计，今年报名参加志愿服务活动的人数在三千人左右。 | “大约”与“左右”语意重复 | 大约 and 左右 both say “about”
结构混乱 | 大家围绕着如何提高课堂效率，各抒己见，提出了许多切实可行的办法是这次会议的主要收获。 | 大家围绕着如何提高课堂效率各抒己见，提出了许多切实可行的办法，这是这次会议的主要收获。 | 前半句已经说完，又用作后半句的主语，造成句式粘连 | the first clause is finished, then made the subject of what follows
表意不明 | 那天下午，他和同学一起去看望了生病住院的班主任和他的母亲。 | 那天下午，他和同学一起去看望了生病住院的班主任和班主任的母亲。 | “他的母亲”指谁的母亲不清楚 | it is not clear whose mother 他的母亲 is
搭配不当 | 这家企业的产品质量和服务态度不断提高，赢得了越来越多消费者的信赖。 | 这家企业的产品质量不断提高，服务态度不断改善，赢得了越来越多消费者的信赖。 | “服务态度”不能与“提高”搭配 | 服务态度 does not go with 提高
成分残缺 | 经过这次社会实践，使同学们认识到劳动的意义，也增进了彼此之间的了解。 | 经过这次社会实践，同学们认识到了劳动的意义，也增进了彼此之间的了解。 | “经过……使……”连用，句子缺了主语 | 经过 … 使 … leaves the sentence without a subject
搭配不当 | 这种新型材料的研制成功，将使我国在这一领域的研究水平缩短与世界先进水平的差距。 | 这种新型材料的研制成功，将使我国在这一领域缩短与世界先进水平的差距。 | 主语是“研究水平”，说“研究水平缩短差距”不合事理，缩短差距的是我国 | it is the country, not its level, that narrows the gap
语序不当 | 我们要及时总结并发现工作中存在的问题，不断改进工作方法。 | 我们要及时发现并总结工作中存在的问题，不断改进工作方法。 | 先发现问题才能总结问题，“总结”与“发现”语序颠倒 | one finds a problem before one sums it up, so the two verbs are reversed
成分赘余 | 在老师的耐心指导下，他的写作水平有了很大的进步和提高。 | 在老师的耐心指导下，他的写作水平有了很大的提高。 | “进步”与“提高”语意重复，且“水平……进步”搭配不当 | 进步 and 提高 overlap, and 水平 does not go with 进步
结构混乱 | 这次活动的目的是为了让更多的青少年了解非物质文化遗产的魅力为宗旨。 | 这次活动的目的是让更多的青少年了解非物质文化遗产的魅力。 | “目的是……”和“以……为宗旨”杂糅，“目的是为了”也重复 | 目的是 … is mixed with 以 … 为宗旨, and 目的是为了 repeats itself
表意不明 | 这个新开的书店有三个阅览区，每个区都摆放着几十张桌子和椅子供读者使用。 | 这个新开的书店有三个阅览区，每个区都摆放着几十套桌椅供读者使用。 | “几十张桌子和椅子”可以理解为桌椅共几十张，也可以理解为几十张桌子和一些椅子 | 几十张桌子和椅子 may count the tables alone or tables and chairs together
搭配不当 | 老师那和蔼可亲的面容和语重心长的话语，至今还时时浮现在我的眼前。 | 老师那和蔼可亲的面容至今还时时浮现在我的眼前，语重心长的话语至今还时时回响在我的耳边。 | “话语”不能“浮现在眼前” | words are heard, so they cannot 浮现在眼前
成分残缺 | 这篇报道披露了一些不法商家用劣质原料冒充名牌食品，引起了社会的广泛关注。 | 这篇报道披露了一些不法商家用劣质原料冒充名牌食品的行为，引起了社会的广泛关注。 | “披露了……冒充名牌食品”缺少宾语中心语，应补出“的行为” | 披露了 lacks its object: what is disclosed is the practice, 的行为
不合逻辑 | 他是我校最年轻的教师之一，今年才二十三岁，也是全校唯一的博士之一。 | 他是我校最年轻的教师之一，今年才二十三岁，也是全校唯一的博士。 | “唯一”与“之一”自相矛盾 | 唯一 and 之一 contradict each other
语序不当 | 不仅他喜欢读历史书，而且还常常和同学讨论书中的问题。 | 他不仅喜欢读历史书，而且还常常和同学讨论书中的问题。 | 两个分句主语相同，“不仅”应放在主语“他”的后面 | the two clauses share their subject, so 不仅 comes after 他
成分赘余 | 博物馆里陈列着许多两千多年前的古代青铜器，吸引了不少游客驻足观看。 | 博物馆里陈列着许多两千多年前的青铜器，吸引了不少游客驻足观看。 | “两千多年前”已表明是古代，“古代”多余 | 两千多年前 already says ancient, so 古代 is redundant
不合逻辑 | 谁也不能否认，这部反映山区教师生活的作品没有很高的艺术价值。 | 谁也不能否认，这部反映山区教师生活的作品有很高的艺术价值。 | 三重否定，意思变成了“作品没有艺术价值”，与原意相反 | three negatives turn it into “the work has no artistic value”, against the meaning
表意不明 | 记者在采访中了解到，这几家工厂的污水处理设施已经有一半停止运行了。 | 记者在采访中了解到，这几家工厂中已经有一半的污水处理设施停止运行了。 | “有一半”可以指一半的工厂，也可以指每家工厂一半的设施 | 有一半 may be half the factories or half of each one's plant
搭配不当 | 这位作家用质朴的语言，生动地描写了乡村教师默默奉献的崇高形象和精神。 | 这位作家用质朴的语言，生动地描写了乡村教师默默奉献的形象，歌颂了他们崇高的精神。 | “描写……精神”搭配不当，精神只能歌颂、赞美 | one portrays a figure but praises a spirit; 描写 does not fit 精神
成分残缺 | 近年来，随着高铁网络的不断完善，使人们的出行方式发生了深刻的变化。 | 近年来，随着高铁网络的不断完善，人们的出行方式发生了深刻的变化。 | “随着……使……”连用，句子缺了主语 | 随着 … 使 … leaves the sentence without a subject
`;

/**
 * gaokaoDeviceData are sentences and the device each uses, a line each, split by " | ": the sentence, its device, three
 * devices it may be taken for, and why it is the device it is, in Chinese and in English. The devices are those of the
 * senior course, and each sentence offers a device that a quick reading would choose.
 */
export const gaokaoDeviceData = `
那甜甜的歌声，一直留在我的记忆里。 | 通感 | 比喻 拟人 夸张 | “歌声”是听觉，却用味觉的“甜”来写，是通感 | a song is heard, yet called sweet: hearing turned to taste
红杏枝头春意闹。 | 通感 | 拟人 夸张 借代 | “闹”本是声音，用来写杏花盛开的景象，把视觉写成了听觉，是通感 | 闹 is a sound used for the sight of blossom: sight turned to hearing
战城南，死郭北。 | 互文 | 对偶 对比 借代 | 不是城南只打仗、城北只死人，而是城南城北都在打仗、都有人战死，上下互相补充 | not fighting in the south and dying in the north, but both in both: each half completes the other
外甥打灯笼——照舅（旧）。 | 双关 | 借代 比喻 夸张 | “照舅”谐“照旧”，表面说照着舅舅，实际说跟原来一样，是谐音双关 | 照舅, lighting the uncle, sounds like 照旧, as before: a pun on sound
这家眼镜店的招牌上写着四个大字：“眼光独到”。 | 双关 | 夸张 借代 比喻 | “眼光”既指眼睛的视力，又指看问题的见识，一语兼有两层意思，是双关 | 眼光 is both eyesight and judgement: a pun on meaning
你可真“大方”，同学借你一支笔，你都要人家还两次。 | 反语 | 夸张 反问 双关 | 加了引号的“大方”说的是小气，正话反说，是反语 | 大方 in quotation marks means stingy: saying the opposite is irony
当年那个“伟大的”计划，最后只留下一片烂尾楼。 | 反语 | 夸张 双关 借代 | 加引号的“伟大的”说的是荒唐失败，正话反说，是反语 | 伟大的 in quotation marks means a fiasco: irony
他攥着愤怒的拳头，一声不吭地站在门口。 | 移就 | 拟人 夸张 借代 | 把形容人的“愤怒”移来修饰“拳头”，是移就 | the anger of a man is given to his fist: a transferred epithet
他点燃一支忧郁的烟，望着窗外出神。 | 移就 | 拟人 通感 借代 | 烟不会忧郁，把形容人的“忧郁”移来修饰“烟”，是移就 | a cigarette cannot be gloomy: the man's gloom is given to it
几个红领巾跑过来，围着老人问长问短。 | 借代 | 比喻 拟人 夸张 | 用“红领巾”这一标志代指少先队员，是借代 | the red scarf they wear stands for the Young Pioneers
车里坐着几位穿西装的，正在低声商量着什么。 | 借代 | 比喻 夸张 拟人 | 用“穿西装的”这一特征代指人，是借代 | the people are named by what they wear: a part for the whole
她从小爱写文章，后来靠一支笔养活了一家人。 | 借代 | 夸张 比喻 拟人 | 用写作的工具“笔”代指写作，是借代 | the pen stands for writing: the tool for the work
书籍是我们越过无知之河的一座桥。 | 比喻 | 借代 拟人 夸张 | 把书籍比作桥，本体和喻体都出现，用“是”连接，是暗喻 | books are called a bridge, both named, joined by 是: a metaphor
这里的沙漠，过去是“死亡之海”，如今成了一片绿洲。 | 比喻 | 夸张 借代 对比 | 把沙漠比作“死亡之海”，本体和喻体都出现，是比喻；前后对照只是补充 | the desert is likened to a sea of death: a metaphor
那一树树梨花在春风里笑弯了腰。 | 拟人 | 比喻 夸张 通感 | 把梨花当作人来写，“笑弯了腰”是人的动作，是拟人 | the pear blossom laughs and bends like a person: personification
老街的路灯眯着眼，看着晚归的人们。 | 拟人 | 比喻 借代 通感 | “眯着眼”“看着”是人的动作，把路灯当作人来写，是拟人 | the lamps squint and watch like people: personification
他嗓门大得能把屋顶掀翻。 | 夸张 | 比喻 拟人 借代 | 嗓门再大也掀不翻屋顶，故意言过其实，是夸张 | no voice lifts a roof: a deliberate overstatement
这点工资，还不够塞牙缝的。 | 夸张 | 借代 比喻 反语 | 故意把工资说得极少，言过其实，是夸张 | the pay is made out smaller than it can be: hyperbole
读书让我们看得更远，想得更深，走得更稳。 | 排比 | 对偶 反复 对比 | 三个结构相同、语气一致的短语连用，是排比 | three phrases of the same shape in a row make 排比
这里有山的雄伟，有水的柔美，有人的热情。 | 排比 | 对偶 反复 借代 | 三个“有……的……”结构相同、意思相关，连用是排比 | three 有 … 的 … of the same shape in a row make 排比
一年之计在于春，一日之计在于晨。 | 对偶 | 排比 对比 互文 | 上下两句字数相等、结构相同、意义相关，是对偶；只有两句，构不成排比 | two lines of the same length and structure make a couplet; two are too few for 排比
春来花满径，雨后草连天。 | 对偶 | 排比 互文 对比 | 上下两句字数相等，“春来”对“雨后”，“花满径”对“草连天”，是对偶 | two lines matched word for word: a couplet
四周静得出奇，只听见钟表嘀嗒嘀嗒地走。 | 衬托 | 拟人 对比 通感 | 用钟表细微的声音反衬四周的安静，以动衬静，是衬托 | the small tick of the clock sets off the stillness: sound that sets off silence
同样一场雨，在农民眼里是甘霖，在赶路人眼里却是麻烦。 | 对比 | 衬托 借代 夸张 | 把两种人对同一场雨的不同看法放在一起，相互对照，是对比 | two views of one rain set side by side: a contrast
人为什么要读书？因为书能让我们看见更大的世界。 | 设问 | 反问 引用 排比 | 先提出问题，紧接着自己回答，是设问 | it asks and answers itself: 设问
我们难道还能对这样的浪费视而不见吗？ | 反问 | 设问 夸张 双关 | 问而不答，答案就在问句之中，意思是“不能视而不见”，是反问 | it asks without answering, meaning we cannot look away: a rhetorical question
等着吧，等着吧，春天总会来的。 | 反复 | 排比 顶真 对偶 | “等着吧”接连出现两次，强调期盼的心情，是反复 | 等着吧 said twice over stresses the waiting: repetition
学习需要恒心，恒心来自目标，目标源于热爱。 | 顶真 | 排比 反复 对偶 | 前一句末尾的词作后一句的开头，“恒心”“目标”首尾蝉联，是顶真 | the end of each clause begins the next: 顶真
俗话说“磨刀不误砍柴工”，做事以前先把准备工作做好，反而能更快完成。 | 引用 | 借代 夸张 反问 | 引用俗语来说明道理，增强说服力，是引用 | a saying is quoted to make the point: quotation
奶奶的手像老树皮一样粗糙。 | 比喻 | 夸张 拟人 借代 | 用“像”把奶奶的手比作老树皮，本体、喻词、喻体都出现，是明喻 | the hand is likened to old bark with 像: a simile
`;
