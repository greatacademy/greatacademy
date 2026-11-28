// The idioms of the Gaokao's idiom questions (index.ts): idioms the paper likes because they are misused, by reading
// their characters for their meaning, by their colour, or by whom or what they fit, and none of them taught in a lower
// course. A line an idiom, its fields split by " | ": the idiom, its pinyin, its meaning in Chinese and in English, the
// meaning its characters seem to give, a sentence that uses it rightly, a sentence that misuses it, and why the misuse
// fails, in Chinese and in English. Each sentence holds the idiom written out. Written for this subject; idioms
// themselves belong to the language.

/** gaokaoIdiomData is the idiom data of the Gaokao course. */
export const gaokaoIdiomData = `
炙手可热 | zhì shǒu kě rè | 手一挨近就觉得很热，比喻权势大，气焰盛 | so powerful that none dare go near | 形容东西很受欢迎、非常抢手 | 那个权臣炙手可热，朝中大小官员都争着巴结他。 | 这款新手机一上市就炙手可热，各大门店都排起了长队。 | 炙手可热形容权势气焰，不能形容商品受欢迎 | it speaks of power and arrogance, not of goods in demand
美轮美奂 | měi lún měi huàn | 形容房屋高大华美 | of buildings, grand and splendid | 形容一切事物十分美好 | 新落成的大剧院美轮美奂，成了城市的一张名片。 | 她的歌声美轮美奂，台下的观众听得如痴如醉。 | 美轮美奂只用来形容建筑，不能形容歌声 | it praises buildings only, not a voice
七月流火 | qī yuè liú huǒ | 农历七月大火星向西下行，天气渐渐转凉 | the seventh month, when the heat begins to wane | 形容七月天气炎热，像火一样 | 七月流火，暑气渐消，早晚已经有了几分凉意。 | 七月流火，烈日当空，工地上的工人个个汗流浃背。 | 七月流火说的是天气转凉，不是天气炎热 | it says the weather turns cool, not that it burns
罄竹难书 | qìng zhú nán shū | 用尽竹子做竹简也写不完，形容罪行多得写不完 | crimes too many to record | 形容事迹很多，写也写不完 | 侵略者在这片土地上犯下的罪行罄竹难书。 | 这位老教师几十年如一日扎根山村，他的感人事迹罄竹难书。 | 罄竹难书专指罪行，用于感人事迹是褒贬误用 | it is said of crimes only; used of good deeds it inverts the colour
期期艾艾 | qī qī ài ài | 形容口吃，说话不流利 | to stammer | 形容满怀期待、殷切盼望 | 他平时说话期期艾艾，一上台演讲却十分流利。 | 孩子们期期艾艾地盼着暑假早日到来。 | 期期艾艾形容口吃，不是盼望的意思 | it means stammering, not longing
上下其手 | shàng xià qí shǒu | 比喻玩弄手法，串通作弊 | to collude in a fraud | 形容上上下下忙个不停 | 几个管理人员上下其手，把公款装进了自己的腰包。 | 为了迎接检查，全校师生上下其手，把校园打扫得干干净净。 | 上下其手指串通作弊，是贬义，不能形容大家一起忙碌 | it means colluding in fraud, not everyone pitching in
不名一文 | bù míng yī wén | 一个钱也没有，形容极其贫穷 | penniless | 形容人默默无闻，没有名气 | 他年轻时不名一文，靠着一双手慢慢攒下了家业。 | 这位作家生前不名一文，去世多年后作品才受到重视。 | 不名一文说的是没有钱，不是没有名气 | it means having no money, not having no fame
不经之谈 | bù jīng zhī tán | 荒唐的、没有根据的话 | an absurd tale | 形容没有经过证实的话 | 说吃了这种草药就能长生不老，完全是不经之谈。 | 这条消息还没有经过有关部门证实，目前只能算是不经之谈。 | 不经之谈指荒诞无稽的话，不是尚未证实的消息 | it means an absurd story, not news not yet confirmed
不胫而走 | bù jìng ér zǒu | 没有腿却能跑，比喻消息、事物传播得很快 | to spread like wildfire | 形容东西不知不觉地丢失了 | 他获奖的消息不胫而走，没过半天全校都知道了。 | 我放在桌上的钢笔不胫而走，怎么也找不到了。 | 不胫而走形容消息传播得快，不能说东西丢失 | it is said of news spreading, not of a thing going missing
鳞次栉比 | lín cì zhì bǐ | 像鱼鳞和梳齿那样一个挨一个地排列着，多形容房屋等密集 | row upon row, of houses | 形容人或物排列得整整齐齐 | 老街两旁店铺鳞次栉比，招牌一块挨着一块。 | 操场上，参加检阅的同学们鳞次栉比地站成了方阵。 | 鳞次栉比多形容房屋等建筑，不用来形容人 | it describes buildings, not people
首鼠两端 | shǒu shǔ liǎng duān | 在两者之间犹豫不决或动摇不定 | to waver between two sides | 形容首尾两头都照顾到 | 面对两家公司的邀请，他首鼠两端，迟迟拿不定主意。 | 这篇文章开头和结尾首鼠两端，结构十分严谨。 | 首鼠两端是犹豫不决，不是首尾呼应 | it means wavering, not a beginning and end that answer each other
为人作嫁 | wèi rén zuò jià | 比喻白白为别人辛苦忙碌 | to toil for another's benefit | 形容替人做媒、促成婚事 | 编辑这一行常被说成为人作嫁，可他乐在其中。 | 王大妈热心肠，几十年来为人作嫁，促成了十几对好姻缘。 | 为人作嫁指为别人辛苦，与做媒无关 | it means toiling for others, not matchmaking
始作俑者 | shǐ zuò yǒng zhě | 比喻首先做某件坏事的人 | the one who started a bad practice | 形容首先开创某项事业的人 | 这股攀比之风愈演愈烈，追根溯源，那几家商场正是始作俑者。 | 他是我国这项新技术的始作俑者，为行业的发展做出了巨大贡献。 | 始作俑者是贬义，不能用来称赞开创事业的人 | it blames the starter of a bad thing; it cannot praise a pioneer
屡试不爽 | lǚ shì bù shuǎng | 屡次试验都没有差错 | to work every time it is tried | 形容多次尝试都不成功，让人心里不痛快 | 这个检查电路的方法简单可靠，屡试不爽。 | 他参加了三次资格考试，屡试不爽，心里十分郁闷。 | 爽是差错的意思，屡试不爽指每次都灵验，不是屡次失败 | 爽 means to fail, so it means it never fails, not repeated failure
处心积虑 | chǔ xīn jī lǜ | 蓄谋已久，千方百计地盘算，多含贬义 | to scheme long and hard | 形容用心思考、认真筹划 | 那个骗子处心积虑地编造了一套谎言，骗走了老人的积蓄。 | 为了办好这次校庆，老师们处心积虑，把每个细节都考虑到了。 | 处心积虑含贬义，不能形容为好事认真筹划 | it is said of schemes; it cannot praise careful planning of a good thing
敬谢不敏 | jìng xiè bù mǐn | 表示推辞做某事 | to decline politely | 表示恭敬地感谢 | 主持这么大的晚会，我实在没有经验，只好敬谢不敏。 | 他收到朋友寄来的礼物，连忙打电话敬谢不敏。 | 敬谢不敏是推辞，不是道谢 | it means to decline, not to thank
莘莘学子 | shēn shēn xué zǐ | 众多的学生 | the many students | 形容一位勤奋好学的学生 | 每到高考，全国的莘莘学子都要迎来一次重要的考验。 | 他是一名莘莘学子，每天天不亮就起床读书。 | 莘莘指众多，不能用来说一个学生 | 莘莘 means many, so it cannot name one student
曾几何时 | céng jǐ hé shí | 时间过去没有多久 | not long ago | 形容很久很久以前 | 曾几何时，这里还是一片荒地，如今已高楼林立。 | 曾几何时，恐龙统治着地球，后来它们突然灭绝了。 | 曾几何时指时间过去不久，不能说远古之事 | it means not long ago, not in the distant past
蓬荜生辉 | péng bì shēng huī | 使寒门增添光辉，谦辞，多用于感谢别人到自己家来或赠送字画 | an honour to my humble house | 形容别人家装饰得光彩照人 | 先生能光临寒舍，真令我家蓬荜生辉。 | 你家新装修得富丽堂皇，真是蓬荜生辉啊！ | 蓬荜生辉是谦辞，只能说自己家，不能夸别人家 | it is modest, said of one's own house, never of another's
犯而不校 | fàn ér bù jiào | 受到别人的触犯或无礼也不计较 | to bear an offence without retaliating | 形容犯了错误却不改正 | 他为人宽厚，犯而不校，从不和人计较小事。 | 有的学生犯而不校，老师一再提醒也不改正。 | 犯而不校是被冒犯也不计较，不是犯错不改 | it means not taking offence, not refusing to mend one's faults
安土重迁 | ān tǔ zhòng qiān | 留恋故土，不肯轻易迁移 | to be attached to one's land | 形容安心在新的地方生活，看重迁居 | 老一辈人安土重迁，宁可守着老屋，也不愿搬进城里。 | 他安土重迁，几年里换了好几个城市，在哪儿都住得惯。 | 安土重迁指不愿迁移，与到处搬迁正相反 | it means unwilling to move, the opposite of moving often
鞭辟入里 | biān pì rù lǐ | 形容分析透彻，切中要害 | penetrating in analysis | 形容批评严厉，像鞭子抽打一样 | 这篇评论鞭辟入里，把问题的根源说得清清楚楚。 | 他上课说话了，班主任鞭辟入里地批评了他一顿。 | 鞭辟入里形容分析透彻，不是批评严厉 | it praises a penetrating analysis, not a severe scolding
惨淡经营 | cǎn dàn jīng yíng | 费尽心思地经营筹划 | to work painstakingly | 形容生意冷清，经营状况很差 | 他惨淡经营十余年，终于把一家小作坊办成了知名企业。 | 这家饭馆位置偏僻，惨淡经营了半年，最后只好关门。 | 惨淡经营指苦心经营，不是生意萧条 | it means painstaking management, not a failing business
如坐春风 | rú zuò chūn fēng | 比喻受到良师的教诲或感化 | to sit in the spring breeze of a good teacher | 形容环境舒适、心情愉快 | 听老先生讲了一下午的诗词，大家如坐春风，受益匪浅。 | 这家酒店的房间宽敞明亮，住在里面如坐春风。 | 如坐春风说受良师教诲，不能形容住处舒适 | it speaks of a good teacher's influence, not a comfortable room
趋之若鹜 | qū zhī ruò wù | 像鸭子一样成群跑过去，比喻很多人争着追逐不好的事物，含贬义 | to flock after something unworthy | 形容很多人争相追求好的事物 | 一些人听信“稳赚不赔”的宣传，对这种投资趋之若鹜，结果血本无归。 | 这位老教授学问渊博，学生们对他的讲座趋之若鹜。 | 趋之若鹜含贬义，不能用来形容追求学问 | it is scornful; it cannot describe students eager for learning
目不窥园 | mù bù kuī yuán | 形容专心埋头读书 | so absorbed in study as never to glance at the garden | 形容对园林景色毫无兴趣 | 他备考的那一年目不窥园，连周末都待在图书馆里。 | 这家公园景色平平，游客们大多目不窥园，匆匆而过。 | 目不窥园形容专心读书，与是否欣赏园林无关 | it praises single-minded study, not indifference to gardens
春风化雨 | chūn fēng huà yǔ | 比喻良好的教育 | good teaching, like spring wind and rain | 形容春天的风雨适时到来 | 老师的教诲如春风化雨，滋润着每个学生的心田。 | 进入三月，春风化雨，田里的麦苗长得一天比一天高。 | 春风化雨比喻良好的教育，不是写春天的天气 | it figures good teaching, not the weather of spring
下里巴人 | xià lǐ bā rén | 泛指通俗的文学艺术 | popular art | 形容住在乡下的普通人 | 文艺作品既要有阳春白雪，也要有下里巴人。 | 他是个下里巴人，祖祖辈辈都住在这个小山村里。 | 下里巴人指通俗的文艺，不是指人 | it names popular art, not country people
不忍卒睹 | bù rěn zú dǔ | 不忍心看完，多形容景象悲惨 | too harrowing to watch to the end | 形容文章写得悲惨动人，不忍心读完 | 地震过后，满目废墟，场面令人不忍卒睹。 | 这篇小说写得哀婉动人，让人不忍卒睹。 | 说文章悲惨感人用不忍卒读，不忍卒睹是看景象 | of a moving text one says 不忍卒读; 不忍卒睹 is for a sight
望洋兴叹 | wàng yáng xīng tàn | 比喻要做一件事而力量不够，感到无可奈何 | to feel powerless before a task | 形容看着大海发出感叹 | 这套房子价格太高，工薪族只能望洋兴叹。 | 第一次来到海边，看着无边无际的大海，他不禁望洋兴叹。 | 望洋兴叹比喻力不从心，不是面对大海感叹 | it means feeling powerless, not sighing at the sea
不速之客 | bù sù zhī kè | 没有邀请而自己来的客人 | an uninvited guest | 形容来得很慢、迟到的客人 | 我们正在开会，一位不速之客推门闯了进来。 | 聚会七点开始，他八点多才到，成了今晚的不速之客。 | 速是邀请的意思，不速之客指不请自来的人，不是迟到的人 | 速 means to invite, so it is an uninvited guest, not a late one
相形见绌 | xiāng xíng jiàn chù | 和同类的事物相比较，显出不足 | to pale by comparison | 形容两者相比，各有长短 | 和这幅名画放在一起，我的习作顿时相形见绌。 | 两位选手相形见绌，一个速度快，一个耐力好，很难分出高下。 | 相形见绌指一方比较之下显出不足，不是各有长短 | it means one falls short beside the other, not that each has strengths
白头如新 | bái tóu rú xīn | 相识到老，还像刚认识一样，形容交情不深 | strangers still after a lifetime's acquaintance | 形容人老了，心态依然年轻 | 有的人一见如故，有的人却白头如新，交情深浅不在于时间长短。 | 爷爷虽然年过八十，却白头如新，每天都乐呵呵的。 | 白头如新说交情不深，不是人老心不老 | it speaks of a friendship that never deepens, not of a young heart in age
`;
