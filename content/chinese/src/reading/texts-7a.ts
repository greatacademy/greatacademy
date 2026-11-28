// The texts of the first reading topics of grade 7 (docs/chinese-curriculum.md §18.9): narratives and descriptive
// pieces written for this subject. The format is that of parsePieces in topic-kit.ts: a question's wrong options carry
// the reason they are wrong.

/** NARRATIVE_7 are the narratives of reading-7-narrative: their thread and order, and what they tell in detail or in brief. */
export const NARRATIVE_7 = `
# 旧书包
整理衣柜的时候，我在最底层摸到了一个蓝布书包。布已经洗得发白，背带上还打着两块补丁。我坐在地板上，捧着它，一下子想起了六年前的那个夏天。
那年我要上小学了，妈妈说去商店买一个新书包，奶奶却摆摆手：“我来做。”那天晚上，奶奶戴上老花镜，在灯下铺开一块蓝布，量了又量，才拿起剪刀。她的手有些抖，穿针要试好几次。我趴在桌边看，看着看着就睡着了。半夜醒来，灯还亮着，奶奶正低着头，一针一针地缝背带，缝几针，就用牙咬一下线头。第二天早上，一个方方正正的书包放在我的床头，口袋上还绣着一朵小黄花。
后来，我背着它走过了六年。背带断了，奶奶补上；角磨破了，奶奶又补上。
去年，奶奶走了。我把书包贴在脸上，好像又闻到了那盏台灯下淡淡的肥皂味。
?1 本文的线索是什么？ | What is the thread of the text?
≈ 蓝布书包 | 我在最底层摸到了一个蓝布书包 | 一个方方正正的书包放在我的床头 | 我把书包贴在脸上
- 奶奶的老花镜 ~notthread
- 衣柜 ~notthread
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 倒叙：先写现在找到书包，再回忆六年前 | 一下子想起了六年前的那个夏天 | 整理衣柜的时候
% 文章开头写的是现在整理衣柜时找到书包，接着“一下子想起了六年前的那个夏天”，回过头写奶奶缝书包。先写后来的事，再回头写以前的事，这是倒叙。 | It opens now, finding the bag while tidying, and then “一下子想起了六年前的那个夏天” goes back to Grandma sewing it. Telling the later moment first and then going back is flashback.
- 顺叙：从我上小学的第一天开始，一直按时间写到现在找到书包 ~notchrono
- 按地点的变换来写 ~wrongorder
?1 奶奶缝书包时，穿针为什么要试好几次？ | Why did threading the needle take several tries?
= 她的手有些抖 | 她的手有些抖，穿针要试好几次
- 线太粗了，穿不过针眼 ~unsaid
- 灯光太暗了 ~unsaid
?2 文中详写的是哪一部分？ | Which part is told in detail?
≈ 奶奶在灯下缝书包的那个晚上 | 那天晚上，奶奶戴上老花镜 | 一针一针地缝背带 | 后来，我背着它走过了六年
% 缝书包的那个晚上，作者写了量布、剪布、穿针、缝背带、咬线头，一个动作接一个动作；上学的六年只用“后来，我背着它走过了六年”一句话带过。写得最细的，是那个晚上。 | For the night of sewing the writer gives measuring, cutting, threading, sewing the strap and biting the thread, one action after another; the six years at school get one sentence. The night is told in the most detail.
- 我背着这个书包上学的整整六年里发生的事 ~notdetailed
- 奶奶补书包的经过 ~notdetailed
?2 “后来，我背着它走过了六年”为什么只用一句话带过？ | Why are six years given one sentence?
≈ 这六年不是文章的重点，重点是奶奶缝书包时对我的爱 | 后来，我背着它走过了六年 | 一针一针地缝背带
% 文章写书包，是为了写奶奶。缝书包的那一晚最能看出奶奶的爱，所以写得细；上学的六年和这份爱关系不大，一句话带过就够了。 | The bag is written about for Grandma's sake. The night of sewing shows her love best, so it is told closely; the six years at school bear little on it, and one sentence is enough.
- 作者已经忘了这六年里发生的事，只记得书包，所以只写一句 ~unsaid
- 这六年里没有发生任何事 ~unsaid
?2 “缝几针，就用牙咬一下线头”这个细节表现了什么？ | What does biting the thread show?
≈ 奶奶缝得认真，一直缝到半夜，对我充满了爱 | 缝几针，就用牙咬一下线头 | 半夜醒来，灯还亮着
- 奶奶的牙齿很好 ~face
- 奶奶家里没有剪刀，只好每缝几针就用牙齿把线头咬断 ~unsaid

# 那把伞
放学的时候，天突然下起了大雨。同学们一个个被家长接走了，我站在教学楼的屋檐下，看着越下越大的雨，心里发慌。
“拿去吧。”一把黑色的旧伞递到我面前。是看门的李伯。他的头发湿了一半，手里只拿着一块塑料布。
我愣住了，脸一下子红了。去年冬天，李伯扫操场上的雪，扫得很慢，我和几个同学在旁边起哄：“老李，你是在扫雪，还是在数雪花呀？”他抬头看了我们一眼，什么也没说，接着扫。
“快拿着，天黑了路滑。”李伯把伞塞进我手里，自己把塑料布往头上一顶，冲进了雨里。
那天晚上，我把伞擦干，叠得整整齐齐。第二天一早，我把伞还给李伯，小声说：“李伯，对不起。”他笑了：“说啥呢，伞好用就行。”
从那以后，每次走过校门口，我都会大声地喊一声：“李伯好！”
?1 本文围绕什么来写？ | What is the text built around?
≈ 一把黑色的旧伞 | 一把黑色的旧伞递到我面前 | 李伯把伞塞进我手里 | 我把伞还给李伯
- 李伯顶在头上的那块塑料布 ~notthread
- 操场上的雪 ~notthread
?1 第三段写“去年冬天”的事，在记叙顺序上叫什么？ | What is the order of the third paragraph called?
≈ 插叙：叙述中间插进以前的事 | 去年冬天，李伯扫操场上的雪 | 我愣住了，脸一下子红了 | 快拿着，天黑了路滑
% 前面写的是放学下雨、李伯递伞，到“去年冬天”却回到了以前的事，写完又接着写李伯把伞塞给我。在叙述中间插进以前的事，再接着往下写，这叫插叙。 | Before it come the rain and the umbrella held out; “去年冬天” goes back to something earlier, and then the story goes on with the umbrella pressed into my hand. Putting an earlier event into the middle of a telling and then going on is an inserted recollection.
- 倒叙：先写还伞的结果，再回过头来写李伯送伞的经过 ~notflashback
- 顺叙：按先后接着写下去 ~notchrono
?1 李伯自己是怎样回去的？ | How did Li Bo himself go?
= 把塑料布顶在头上，冲进了雨里 | 自己把塑料布往头上一顶，冲进了雨里
- 打着另一把伞，慢慢地走回了学校门口的小屋 ~unsaid
- 等雨停了才走 ~opposite
?2 插叙“去年冬天”的事有什么作用？ | What does the recollection of last winter do?
≈ 说明我为什么脸红，也更显出李伯的宽厚 | 我愣住了，脸一下子红了 | 他抬头看了我们一眼，什么也没说 | 快拿着，天黑了路滑
- 介绍去年冬天学校操场上下雪以后的雪景，让文章更美 ~role
- 说明李伯扫雪扫得很慢 ~role
?2 文中详写的是什么？ | What is told in detail?
≈ 李伯在雨中递伞、塞伞的经过 | 一把黑色的旧伞递到我面前 | 快拿着，天黑了路滑 | 第二天一早，我把伞还给李伯
% 递伞写了李伯的话、他湿了一半的头发和手里的塑料布，塞伞写了他的话、动作和冲进雨里的样子；还伞和后来的事，各用几句话就写完了。可见详写的是雨中递伞。 | The umbrella held out comes with his words, his half-wet hair and the plastic sheet, and the umbrella pressed on me with his words, his movements and his dash into the rain; returning it and what came after take a few sentences each. The handing over in the rain is told in detail.
- 第二天我拿着伞去还给李伯的经过 ~notdetailed
- 我以后每天向李伯问好 ~notdetailed
?2 结尾只用一句话写我后来的变化，为什么？ | Why does one sentence tell how I changed?
≈ 一句话点出我的变化就够了，重点在前面的雨中送伞 | 我都会大声地喊一声 | 一把黑色的旧伞递到我面前
- 作者后来不再喜欢李伯了，所以不想多写他以后的事情 ~opposite
- 后来李伯离开了学校 ~unsaid

# 跑道上的最后一名
运动会上，我报了一千五百米。
发令枪一响，我就被人挤了一下，摔倒在跑道上，膝盖擦破了皮。等我爬起来，大家已经跑出去二十多米了。
第一圈，我咬着牙追，可距离越拉越大。第二圈，前面的人已经要套我的圈了，看台上有人笑出了声。第三圈，我的腿像灌了铅，喉咙里火辣辣的，每吸一口气都疼。我想停下来，可是脚好像不听使唤，一步一步地往前挪。
最后一圈，跑道上只剩我一个人了。我听见看台上响起了一个声音：“加油！”接着是两个、十个，最后是全班同学一起喊：“加油！加油！”我抬起头，看见班主任站在终点线旁边，冲我张开了双手。我不知道哪来的力气，迈开腿冲了过去。
我是最后一名。班主任扶着我，说：“你跑完了，这比什么都重要。”
?1 本文按什么顺序记叙？ | In what order is it told?
≈ 按比赛的先后，一圈一圈地写 | 第一圈，我咬着牙追 | 第二圈 | 第三圈 | 最后一圈
- 倒叙：先写我最后得了最后一名，再回头写比赛 ~notflashback
- 插叙：中间回忆以前的比赛 ~notinsert
?1 我开始为什么落在了后面？ | Why did I fall behind at the start?
= 被人挤了一下，摔倒在跑道上 | 我就被人挤了一下，摔倒在跑道上
- 我故意跑得很慢，想留着力气 ~unsaid
- 我的鞋带开了 ~unsaid
?1 最后一圈，看台上的加油声是怎样变化的？ | How did the cheering change on the last lap?
= 从一个人到全班同学一起喊 | 接着是两个、十个，最后是全班同学一起喊
- 从全班一起喊到只剩一个人 ~opposite
- 一直只有班主任一个人在喊 ~opposite
?2 文中写得最详细的是哪一部分？ | Which part is told in the most detail?
≈ 最后一圈我在加油声中冲向终点 | 最后一圈，跑道上只剩我一个人了 | 我听见看台上响起了一个声音 | 我不知道哪来的力气，迈开腿冲了过去
- 我报名参加一千五百米比赛的经过 ~notdetailed
- 比赛以后的颁奖 ~never
?2 前三圈各用一两句写，这样安排有什么好处？ | What do the brief first three laps do?
≈ 一圈比一圈难，为最后一圈蓄势 | 我的腿像灌了铅 | 第一圈，我咬着牙追 | 最后一圈，跑道上只剩我一个人了
- 说明前三圈都不重要，跑得怎么样都无所谓，可以不写 ~role
- 说明我跑得越来越快 ~opposite
?2 结尾写出班主任的话，有什么作用？ | What does the teacher's last remark do?
≈ 点明中心：坚持跑完比名次更重要 | 你跑完了，这比什么都重要 | 我是最后一名
- 说明班主任对我跑最后一名很失望，在批评我 ~opposite
- 说明我其实跑了第一名 ~opposite

# 老街的修表铺
老街口的修表铺关门了。门上贴着一张红纸：“本店歇业，感谢街坊四十年照顾。”我站在门前，手腕上的旧手表“嘀嗒嘀嗒”地走着。
这块表是爷爷留给我的。上初一那年，我不小心把它摔在地上，表蒙裂了，指针也不走了。我捧着它跑进修表铺，陈师傅正趴在柜台上，右眼夹着一个黑色的放大镜。
他接过表，看了一眼，说：“三天后来拿。”
那三天，我每天放学都去看。陈师傅用细细的镊子，把一个比米粒还小的齿轮夹起来，对着灯照一照，又轻轻放回去。他的手很稳，呼吸都放得很轻，好像怕吹跑了什么。
第三天，表又走起来了。我问多少钱，陈师傅摆摆手：“你爷爷当年在我这儿修过二十年的表。拿去吧，好好戴着。”
如今，修表铺关门了，可这块表还在走。我想，有些东西，是会一直走下去的。
?1 文章开头写的是什么时候的事？ | When is the opening set?
≈ 现在修表铺关门的时候 | 老街口的修表铺关门了 | 上初一那年
% 开头写修表铺关门、我站在门前，接着才用“上初一那年”回到过去；结尾又说“如今，修表铺关门了”。可见开头写的是现在。 | The opening has the shop closed and me at its door; only then does “上初一那年” go back, and the end says “如今, the shop is closed”. The opening is the present.
- 我上初一摔坏手表的那天 ~elsewhere
- 爷爷在修表铺修表的时候 ~elsewhere
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 倒叙 | 老街口的修表铺关门了 | 上初一那年，我不小心把它摔在地上 | 如今，修表铺关门了
% 文章先写现在修表铺关门，再用“上初一那年”回过头写摔坏手表、陈师傅修表的事，最后用“如今”回到现在。先写后来的事，再回头写经过，这是倒叙。 | The text first has the shop closed now, then with “上初一那年” goes back to the broken watch and its mending, and with “如今” returns to the present. Telling the later moment first and then going back is flashback.
- 顺叙 ~notchrono
- 按地点的变换来写 ~wrongorder
?1 陈师傅为什么不收钱？ | Why did Master Chen take no money?
= 我爷爷当年在他那儿修过二十年的表 | 你爷爷当年在我这儿修过二十年的表
- 修表很容易，用不着收钱，几分钟就能修好 ~unsaid
- 修表铺马上就要关门了 ~other
?2 文中详写了什么？ | What is told in detail?
≈ 陈师傅用镊子修表的样子 | 陈师傅用细细的镊子 | 他的手很稳，呼吸都放得很轻
- 我不小心把手表摔在地上的经过 ~notdetailed
- 修表铺关门的经过 ~notdetailed
?2 为什么要详写陈师傅修表？ | Why is the mending told closely?
≈ 写出陈师傅手艺精、做事用心，也让结尾的感慨有了根据 | 他的手很稳，呼吸都放得很轻，好像怕吹跑了什么 | 有些东西，是会一直走下去的
- 介绍手表里面的构造 ~role
- 说明修表是一件又慢又无聊的事，作者在旁边等得都快要打瞌睡了 ~misread
?2 结尾“有些东西，是会一直走下去的”中的“有些东西”指什么？ | What are the things that keep going?
≈ 不只是手表，还有陈师傅和爷爷那一代人的情义和认真 | 有些东西，是会一直走下去的 | 你爷爷当年在我这儿修过二十年的表 | 可这块表还在走
- 只是那块旧手表 ~face
- 老街上每天来来往往的行人和车辆，他们会一直这样走下去，从来不停 ~unsaid

# 小黑回来了
小黑是我家的狗，全身乌黑，只有四只爪子是白的。
星期六下午，打了一阵雷，小黑吓得挣断绳子跑了。我和爸爸从楼下找到菜市场，又从菜市场找到河边，喊哑了嗓子，也没有它的影子。晚饭我一口也吃不下，饭碗端起来又放下。
第二天天刚亮，我又出了门。走到小区后面的废车棚，我听见里面传来细细的“呜呜”声。我蹲下去，往一辆旧三轮车底下一看，一双亮亮的眼睛正望着我。小黑缩成一团，浑身是泥，一条后腿上还缠着一截铁丝。我轻轻叫了一声：“小黑。”它的尾巴在地上扫了两下，慢慢地爬了出来，把脑袋拱进我的怀里，身子还在发抖。
我抱着它往家跑，心怦怦直跳。爸爸给它剪断了铁丝，妈妈给它洗了个热水澡。
那天晚上，小黑趴在我的床边睡着了。我摸着它的背，觉得家又完整了。
?1 本文的线索是什么？ | What is the thread of the text?
≈ 小黑的走失和找回 | 小黑吓得挣断绳子跑了 | 小黑缩成一团 | 小黑趴在我的床边睡着了
- 小区后面的废车棚 ~notthread
- 那一阵雷 ~notthread
?1 第一天我们找了哪些地方？ | Where did we search on the first day?
= 从楼下找到菜市场，又找到河边 | 我和爸爸从楼下找到菜市场，又从菜市场找到河边
- 废车棚和旧三轮车底下，还有小区的花坛里 ~other
- 学校和公园 ~unsaid
?1 本文是按什么顺序记叙的？ | In what order is it told?
≈ 顺叙：按事情发生的先后，从走失写到找回 | 星期六下午，打了一阵雷 | 第二天天刚亮，我又出了门 | 那天晚上，小黑趴在我的床边睡着了
- 倒叙：先写找到小黑，再回头写它是怎样走失的 ~notflashback
- 插叙 ~notinsert
?2 文中哪一部分写得最详细？ | Which part is told in the most detail?
≈ 在废车棚找到小黑 | 走到小区后面的废车棚 | 往一辆旧三轮车底下一看 | 把脑袋拱进我的怀里
- 爸爸给小黑剪铁丝 ~notdetailed
- 晚上小黑在床边睡觉 ~notdetailed
?2 “爸爸给它剪断了铁丝，妈妈给它洗了个热水澡”为什么写得简略？ | Why is the care at home told briefly?
≈ 这些不是重点，重点是我找到小黑时的情景和心情 | 爸爸给它剪断了铁丝 | 一双亮亮的眼睛正望着我
- 爸爸妈妈不喜欢小黑，不愿意帮它，所以作者写得很少 ~unsaid
- 铁丝很容易剪断 ~unsaid
?2 “晚饭我一口也吃不下，饭碗端起来又放下”这一细节表现了什么？ | What does the untouched supper show?
≈ 我找不到小黑时的着急和难过 | 晚饭我一口也吃不下，饭碗端起来又放下 | 喊哑了嗓子，也没有它的影子
- 晚饭做得不好吃，饭菜太咸了 ~face
- 我生病了 ~unsaid

# 外公的二胡
除夕晚上，爸爸从柜子顶上取下一个长长的布包，打开来，是外公的二胡。琴杆上的漆已经磨掉了，露出浅黄的木头，琴筒上落了一层薄灰。
我一下子想起了小时候的夏夜。外公家的院子里有一棵老槐树，吃过晚饭，外公就搬一把竹椅坐在树下，把二胡往腿上一架，眯着眼睛拉起来。琴声一会儿像流水，一会儿像有人在轻轻说话。我躺在凉席上，数着天上的星星，常常数着数着就睡着了。外公说，等我长大了，就教我拉。
可是，还没等我长大，外公就病倒了。
爸爸把二胡递给我。我学着外公的样子，把它架在腿上，拉了一下，“吱——”，声音难听极了，全家人都笑了。妈妈说：“慢慢学，你外公当年也是这样过来的。”
我抱着二胡，心里暗暗下了决心：明年除夕，我要拉一支完整的曲子给大家听。
?1 本文围绕什么来写？ | What is the text built around?
≈ 外公的二胡 | 是外公的二胡 | 把二胡往腿上一架 | 我抱着二胡
- 老槐树 ~notthread
- 除夕的年夜饭 ~never
?1 第二段写的事发生在什么时候？ | When is the second paragraph set?
= 小时候的夏夜 | 我一下子想起了小时候的夏夜
- 今年的除夕晚上 ~elsewhere
- 明年的除夕 ~elsewhere
?1 第二段在记叙顺序上叫什么？ | What is the order of the second paragraph called?
≈ 插叙 | 我一下子想起了小时候的夏夜 | 除夕晚上，爸爸从柜子顶上取下一个长长的布包 | 爸爸把二胡递给我
% 文章从除夕晚上爸爸拿出二胡写起，第二段忽然回到“小时候的夏夜”，写完外公拉琴，又接着写爸爸把二胡递给我。在叙述中间插进以前的事，再接着往下写，这是插叙。 | The text starts on New Year's Eve with the erhu brought out; the second paragraph goes back to “小时候的夏夜”, and after Grandpa's playing the story goes on with the erhu handed to me. Putting an earlier event into the middle of a telling is an inserted recollection.
- 倒叙 ~notflashback
- 顺叙 ~notchrono
?2 插叙小时候听外公拉二胡，有什么作用？ | What does the recollection do?
≈ 写出我和外公的感情，也说明我为什么下决心学二胡 | 外公说，等我长大了，就教我拉 | 我抱着二胡，心里暗暗下了决心
- 介绍二胡是怎样一步一步做成的，用的是什么木头和什么样的琴弦 ~role
- 说明外公的院子很大 ~role
?2 文中详写的是什么？ | What is told in detail?
≈ 小时候夏夜听外公拉二胡的情景 | 吃过晚饭，外公就搬一把竹椅坐在树下 | 琴声一会儿像流水 | 可是，还没等我长大，外公就病倒了
% 夏夜听琴写了老槐树、竹椅、外公拉琴的样子、琴声和数星星；外公病倒只用了一句话。详写的是夏夜听琴。 | The summer night has the old tree, the bamboo chair, Grandpa playing, the music and the counted stars; his illness takes one sentence. The summer night is told in detail.
- 外公生病住院、看病吃药的经过 ~notdetailed
- 我学会拉一支曲子的经过 ~never
?2 “可是，还没等我长大，外公就病倒了”为什么只用一句话？ | Why does Grandpa's illness get one sentence?
≈ 一句话带过，把难过藏在里面，文章的重点是琴声和我的决心 | 还没等我长大，外公就病倒了 | 我抱着二胡，心里暗暗下了决心
- 作者一点也不难过，外公生病和他没有什么关系，所以一句带过 ~misread
- 外公的病很快就好了 ~unsaid

# 第一次主持班会
星期一，班主任说，这周的班会由我来主持。我的心一下子提到了嗓子眼。
那几天，我把主持稿抄在小卡片上，走路背，吃饭背，连睡觉前都在心里念。可越背越紧张，总觉得会出错。
星期五下午，班会开始了。我站上讲台，五十双眼睛一齐看着我，我的手心全是汗，卡片都捏软了。刚念了两句，我就把“下面请第三组表演”说成了“下面请第三组下课”。教室里一下子哄堂大笑。我的脸烫得像火烧，脑子里一片空白。
这时，坐在第一排的小雨冲我竖起了大拇指。我深吸一口气，也笑了：“看来大家都很想下课，那我们就把节目演得精彩一点，早点下课！”同学们笑得更厉害了，还鼓起了掌。
后面的节目一个接一个，我越说越顺，最后连卡片都不用看了。班会结束时，班主任拍拍我的肩膀：“主持得不错，那个错，你接得很好。”
走出教室，夕阳照在走廊上，我觉得自己的脚步轻快极了。
?1 本文以什么为线索？ | What thread runs through the text?
≈ 我第一次主持班会时心情的变化 | 我的心一下子提到了嗓子眼 | 我的脸烫得像火烧 | 我觉得自己的脚步轻快极了
% 从“心一下子提到了嗓子眼”的紧张，到说错话时“脸烫得像火烧”，再到最后“脚步轻快极了”，文章一路写的是我心情的变化，各部分都由它串起来。 | From the tension of the heart in the throat, through the burning face at the slip, to the light steps at the end, the text follows how my feelings change, and that joins its parts.
- 写着主持稿的那几张小卡片和上面的字 ~notthread
- 第三组的节目 ~notthread
?1 我把哪句话说错了？ | Which line did I get wrong?
= 把“下面请第三组表演”说成了“下面请第三组下课” | 我就把“下面请第三组表演”说成了“下面请第三组下课”
- 把小雨的名字念错了，念成了另一个同学的名字，大家都笑了起来 ~unsaid
- 忘了说“班会开始” ~unsaid
?1 说错话以后，我是怎样接下去的？ | How did I go on after the slip?
= 笑着说那就把节目演得精彩一点，早点下课 | 那我们就把节目演得精彩一点，早点下课
- 向大家道歉说自己说错了，然后红着脸走下了讲台 ~opposite
- 请班主任上来替我主持 ~unsaid
?2 文中详写的是哪一部分？ | Which part is told in detail?
≈ 班会上说错话和接话的经过 | 刚念了两句 | 教室里一下子哄堂大笑 | 我深吸一口气，也笑了
- 我在家背主持稿 ~notdetailed
- 后面的节目一个接一个地演 ~notdetailed
?2 “后面的节目一个接一个，我越说越顺”为什么略写？ | Why is the rest of the meeting told briefly?
≈ 这部分没有新的波折，重点已经在说错话和接话里写过了 | 后面的节目一个接一个，我越说越顺 | 刚念了两句
- 后面的节目都临时取消了，没有什么可写的，所以只写一句 ~opposite
- 作者不记得后面的节目了 ~unsaid
?2 结尾写“夕阳照在走廊上，我觉得自己的脚步轻快极了”有什么作用？ | What does the closing image do?
≈ 借景写出我战胜紧张以后的轻松和喜悦 | 我觉得自己的脚步轻快极了 | 主持得不错，那个错，你接得很好
- 说明那天的天气很好，夕阳很美，作者想多看一会儿 ~face
- 说明我急着回家 ~unsaid

# 赶集
腊月二十，我跟着奶奶去镇上赶集。
天还没亮透，路上已经挤满了挑担子、推小车的人。一进镇口，卖菜的摊子一个挨一个，白菜、萝卜、蒜苗摆得满满当当。奶奶挑了两棵白菜，又跟卖菜的大婶聊了好一会儿家常。
往前走是铁匠铺，炉火烧得通红，铁匠叔叔抡着锤子“叮当叮当”地打一把镰刀。
再往前，拐角处围着一群孩子。我挤进去一看，是吹糖人的老爷爷。他从锅里挑起一小团糖稀，在手里揉几下，用嘴对着一吹，糖稀就鼓了起来。他一边吹，一边用手指捏、拉、掐，不一会儿，一只昂着头的小公鸡就站在了竹签上，鸡冠红红的，尾巴翘得高高的。孩子们“哇”地叫起来。奶奶掏出两块钱，给我买了一只。
回家的路上，我举着糖公鸡，舍不得吃一口。太阳照着它，亮晶晶的，像一块会发光的琥珀。
?1 本文按什么顺序写赶集？ | In what order is the market told?
≈ 按集上地点的变换 | 一进镇口 | 往前走是铁匠铺 | 再往前，拐角处围着一群孩子
- 倒叙：先写回家的路上 ~notflashback
- 按一年四季的变化 ~wrongorder
?1 我们在集上先后经过了哪些地方？ | Which places did we pass, in order?
= 菜摊、铁匠铺、吹糖人的摊子 | 卖菜的摊子一个挨一个 | 往前走是铁匠铺 | 是吹糖人的老爷爷
- 铁匠铺、菜摊、吹糖人的摊子 ~wrongorder
- 菜摊、糖果店、书店 ~unsaid
?1 奶奶在菜摊做了什么？ | What did Grandma do at the vegetable stall?
= 挑了两棵白菜，又和大婶聊家常 | 奶奶挑了两棵白菜，又跟卖菜的大婶聊了好一会儿家常
- 买了一把新镰刀和一个竹篮子，又买了几斤肉 ~unsaid
- 给我买了一只糖公鸡 ~other
?2 文中详写的是什么？ | What is told in detail?
≈ 老爷爷吹糖人 | 他从锅里挑起一小团糖稀 | 用手指捏、拉、掐 | 往前走是铁匠铺
% 吹糖人写了挑、揉、吹、捏、拉、掐一连串动作，还写了小公鸡的样子和孩子们的叫声；铁匠铺只写了一句。详写的是吹糖人。 | The sugar figure gets a run of actions, lifting, rolling, blowing, pinching, pulling, nipping, with the look of the cockerel and the children's cry; the smithy gets one sentence. The sugar blowing is told in detail.
- 铁匠打镰刀 ~notdetailed
- 路上挤满了人 ~notdetailed
?2 作者为什么要详写吹糖人？ | Why is the sugar blowing told closely?
≈ 这是赶集中最吸引我的事，详写它最能写出赶集的乐趣 | 孩子们“哇”地叫起来 | 舍不得吃一口 | 他一边吹，一边用手指捏、拉、掐
- 作者自己也想学吹糖人，以后好去集上摆个摊子卖糖人 ~unsaid
- 糖人是集上最便宜的东西 ~unsaid
?2 结尾把糖公鸡比作“一块会发光的琥珀”，表达了什么？ | What does the amber likeness express?
≈ 我对糖公鸡的喜爱和赶集的快乐 | 像一块会发光的琥珀 | 舍不得吃一口
- 糖公鸡已经慢慢化了，变得像一块黄黄的琥珀 ~face
- 我想把糖公鸡卖掉 ~unsaid

# 一百二十级台阶
妈妈站在山顶的亭子边，扶着栏杆，回头望着那一百二十级台阶，眼圈红了。她说：“我真的上来了。”
半年前，妈妈的膝盖做了手术。出院的时候，医生说，要慢慢练，才能重新走好路。那时候，她连从床边走到门口都要扶着墙。
家门口的小山上有一条石阶，一共一百二十级。妈妈说：“我就练它。”第一天，她只上了五级，额头就冒出了汗。我扶着她的胳膊，一级一级地数：“一、二、三……”第十天，她上了二十级。下雨天不能爬，她就在客厅里扶着沙发来回走。有一次，她踩空了一下，膝盖撞在台阶上，疼得半天没说话。我说：“妈，咱们歇几天吧。”她摇摇头，揉了揉膝盖，又往上迈了一步。
三个月后，她能上到一半；又过了两个月，她第一次走到了山顶。
现在，每个周末，我们都一起去爬那一百二十级台阶。妈妈走在前面，我跟在后面，谁也不用再数了。
?1 本文的线索是什么？ | What is the thread of the text?
≈ 一百二十级台阶 | 回头望着那一百二十级台阶 | 一共一百二十级 | 我们都一起去爬那一百二十级台阶
- 山顶上的那座小亭子 ~notthread
- 客厅里的沙发 ~notthread
?1 文章开头写的是哪一天的情景？ | Which day does the opening show?
≈ 妈妈第一次走到山顶的那天 | 我真的上来了 | 她第一次走到了山顶
- 妈妈在医院里做手术的那天 ~elsewhere
- 妈妈第一次爬台阶的那天 ~elsewhere
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 倒叙 | 妈妈站在山顶的亭子边 | 半年前，妈妈的膝盖做了手术
% 开头先写妈妈站在山顶，这是后来的事；接着用“半年前”回过头写手术和练爬台阶的经过。先写结果，再写经过，这是倒叙。 | The opening has Mother at the top, which comes later; then “半年前” goes back to the operation and the practice on the steps. Result first, then how it came about: that is flashback.
- 顺叙 ~notchrono
- 按地点的变换来写 ~wrongorder
?2 文中详写的是哪一部分？ | Which part is told in detail?
≈ 妈妈刚开始练爬台阶时的艰难 | 第一天，她只上了五级 | 她踩空了一下 | 三个月后，她能上到一半
- 三个月以后妈妈天天练习的经过 ~notdetailed
- 做手术的经过 ~notdetailed
?2 “三个月后，她能上到一半；又过了两个月，她第一次走到了山顶”为什么写得很简略？ | Why are five months told so briefly?
≈ 用时间一带而过，写出坚持的漫长，重点放在开头的艰难上 | 三个月后，她能上到一半 | 第一天，她只上了五级
- 这几个月里妈妈其实一直没有练习，没有什么可写的，所以写得很少 ~opposite
- 作者觉得爬山很无聊 ~unsaid
?2 结尾“谁也不用再数了”是什么意思？ | What does “no one needs to count now” mean?
≈ 妈妈已经能稳稳地走完台阶，不再需要我扶着她一级一级地数了 | 谁也不用再数了 | 我扶着她的胳膊，一级一级地数
- 我们都忘了这条路上的台阶一共有多少级，谁也不想再去一级一级地数了 ~face
- 山上的台阶被拆掉了 ~unsaid

# 雪地里的脚印
一夜大雪，早上推开门，院子里白茫茫的一片。我背着书包往外走，发现雪地上已经有了一行脚印，又大又深，一直通到院门外。
我踩着那些脚印往前走。脚印一个接一个，正好是我一步的距离。
我想起小时候，每到下雪天，爸爸就走在我前面，让我踩着他的脚印走。他总是故意把步子迈得很小，回头笑着说：“踩准了，就不会滑倒。”后来我上了初中，嫌他啰嗦，一个人走了，他就再也没在前面走过。
脚印一直通到巷子口的公交站。站牌下，雪被人用铁锹铲开了一大片，露出了湿漉漉的地面。旁边靠着一把铁锹，铁锹的木柄上，搭着一副旧手套。那是爸爸的手套，我认得。
我回头望了望，巷子里静悄悄的，看不见一个人。我把手套揣进书包，心里暖暖的，又有点酸。
?1 本文的线索是什么？ | What is the thread of the text?
≈ 雪地上的脚印 | 发现雪地上已经有了一行脚印 | 我踩着那些脚印往前走 | 脚印一直通到巷子口的公交站
- 那把铁锹 ~notthread
- 公交站的站牌 ~notthread
?1 第三段在记叙顺序上叫什么？ | What is the order of the third paragraph called?
≈ 插叙 | 我想起小时候 | 我踩着那些脚印往前走 | 脚印一直通到巷子口的公交站
- 倒叙 ~notflashback
- 顺叙 ~notchrono
?1 公交站旁的雪是怎么没的？ | What became of the snow at the stop?
= 被人用铁锹铲开了 | 雪被人用铁锹铲开了一大片
- 太阳一出来，自己就化掉了 ~unsaid
- 被风吹走了 ~unsaid
?2 本文详写的是什么？ | What is told in detail?
≈ 我踩着脚印走、发现爸爸手套的经过 | 我踩着那些脚印往前走 | 铁锹的木柄上，搭着一副旧手套 | 那是爸爸的手套，我认得
- 我上了初中以后，每天一个人走路去上学的经过 ~notdetailed
- 爸爸早起铲雪的经过 ~notdetailed
?2 文章为什么不直接写爸爸铲雪，只写脚印和手套？ | Why only the footprints and the gloves?
≈ 让读者和我一起从脚印、手套里发现是爸爸，含蓄地写出父爱 | 那是爸爸的手套，我认得 | 脚印一个接一个，正好是我一步的距离 | 心里暖暖的，又有点酸
- 作者自己也不知道是谁铲的雪，所以没办法直接写爸爸早起铲雪的经过 ~opposite
- 爸爸不想让我知道他去过公交站 ~unsaid
?2 插叙小时候踩着爸爸脚印走的事，有什么作用？ | What does the recollection do?
≈ 说明脚印为什么“正好是我一步的距离”，也引出我对爸爸的愧疚 | 他总是故意把步子迈得很小 | 正好是我一步的距离 | 嫌他啰嗦
- 说明小时候冬天下雪很多，每年都有很厚很厚的雪，路很难走，我常常摔跤 ~role
- 介绍爸爸的工作 ~role

# 爸爸的那张车票
搬家那天，我在爸爸的旧钱包里发现了一张发黄的火车票，上面印着“十二月三十日，硬座”。我拿着它问爸爸，爸爸笑了笑，说：“那是我第一次一个人回家过年。”
那年爸爸十八岁，在南方的工厂里打工。年底，车票很难买，他在车站排了一整夜的队，才买到这张硬座票。车上人挤人，他站了大半夜，才等到一个座位。他怀里一直抱着一个包，里面是给奶奶买的一件红毛衣。
第二天傍晚，他走进村口，远远就看见奶奶站在老树下。奶奶没有说话，只是一遍一遍地摸着他的脸。那天晚上，奶奶穿上红毛衣，在屋里走来走去，舍不得脱下来。
爸爸把车票夹回钱包，说：“留着它，就记得回家的路。”
?1 本文的线索是什么？ | What is the thread?
≈ 一张旧火车票 | 一张发黄的火车票 | 才买到这张硬座票 | 爸爸把车票夹回钱包
- 红毛衣 ~notthread
- 老树 ~notthread
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 倒叙：先写现在发现车票，再写爸爸当年回家 | 搬家那天，我在爸爸的旧钱包里发现了一张发黄的火车票 | 那年爸爸十八岁
% 开头写搬家那天发现车票，接着“那年爸爸十八岁”回过头写当年的事，最后又回到现在。先写后来，再回头写以前，是倒叙。 | It opens on moving day, then 那年 goes back to the trip, and returns to now: flashback.
- 顺叙：从爸爸十八岁开始一直写到现在 ~notchrono
- 按地点的变换来写 ~wrongorder
?1 爸爸怀里一直抱着的包里装着什么？ | What was in the bag he held?
= 给奶奶买的一件红毛衣 | 里面是给奶奶买的一件红毛衣
- 一张火车票 ~unsaid
- 在工厂挣的钱 ~unsaid
?2 文中详写的是哪一部分？ | Which part is told in detail?
≈ 爸爸买票、坐车、回到家的经过 | 他在车站排了一整夜的队 | 他站了大半夜，才等到一个座位 | 奶奶没有说话，只是一遍一遍地摸着他的脸
% 排队、站着坐车、抱着包、见到奶奶，一件一件写得很细；在工厂打工只用“在南方的工厂里打工”一句带过。 | Queuing, standing, holding the bag and meeting Grandma are told closely; the factory gets a phrase.
- 爸爸在工厂里打工的生活 ~notdetailed
- 我们搬家的经过 ~notdetailed
?2 “奶奶没有说话，只是一遍一遍地摸着他的脸”表现了什么？ | What does Grandma's touch show?
≈ 奶奶见到儿子回来，心里激动，非常想念他 | 只是一遍一遍地摸着他的脸 | 远远就看见奶奶站在老树下
- 奶奶不认识爸爸了 ~misread
- 奶奶在生爸爸的气 ~opposite
?2 “留着它，就记得回家的路”这句话的意思是什么？ | What does the last line mean?
≈ 车票让爸爸记住家人的爱，不忘记家 | 留着它，就记得回家的路 | 那是我第一次一个人回家过年
% 车票记着爸爸第一次一个人回家过年，也记着奶奶的等待和那件红毛衣。留着它，就记得家和家里的亲人。这里的“路”不只是真的路。 | The ticket keeps that first homecoming and Grandma's waiting; the "road" is more than a road.
- 爸爸怕忘了回家要走哪条路 ~face
- 车票还能再用一次 ~unsaid

# 补课的老师
初一那年冬天，我摔断了腿，在家躺了一个多月。看着同学们一天天往前学，我急得直掉眼泪。
第三天傍晚，门铃响了。是数学老师周老师。她手里提着一个布袋，里面是课本和一叠写得满满的笔记。她坐在我床边，从第一节讲起，讲完一道题，就让我做一道。天黑了，她才起身回家。
从那天起，周老师每个星期二和星期五都来。有一次下大雪，我想她不会来了，可是六点刚过，门铃又响了。她的头发上落满了雪，鞋湿透了，进门第一句话却是：“昨天的题做完了吗？”
一个多月后，我回到学校，期中考试数学考了九十一分。我把卷子拿给周老师看，她只说了一句：“是你自己学得好。”
?1 周老师每个星期哪几天来补课？ | Which days did she come?
= 星期二和星期五 | 周老师每个星期二和星期五都来
- 星期一和星期三 ~unsaid
- 每天都来 ~unsaid
?1 本文的线索是什么？ | What is the thread?
≈ 周老师给我补课 | 是数学老师周老师 | 从那天起，周老师每个星期二和星期五都来 | 我把卷子拿给周老师看
- 那场大雪 ~notthread
- 我摔断的腿 ~notthread
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 顺叙：按事情发生的先后来写 | 初一那年冬天，我摔断了腿 | 第三天傍晚，门铃响了 | 一个多月后，我回到学校
% 从摔断腿写起，到第三天老师来，再到下雪那天，最后写回学校考试，一件接一件按时间写下来，是顺叙。 | From the fall, to the third day, to the snow, to the exam: in time order.
- 倒叙：先写考试的结果，再回头写补课 ~notflashback
- 插叙：中间插进了老师小时候的事 ~notinsert
?2 文中详写的是哪一部分？ | Which part is detailed?
≈ 下大雪那天周老师来补课 | 她的头发上落满了雪，鞋湿透了 | 昨天的题做完了吗
% 写下雪那天，有头发、鞋子，还有进门说的话，写得很细；其他补课的日子只用“每个星期二和星期五都来”带过。 | The snowy day gets hair, shoes and her first words; the other visits are summed up.
- 我在学校考试的经过 ~notdetailed
- 我摔断腿的经过 ~notdetailed
?2 “进门第一句话却是：‘昨天的题做完了吗？’”中的“却”表现了什么？ | What does 却 show?
≈ 周老师不顾自己冒雪的辛苦，心里只想着我的学习 | 她的头发上落满了雪，鞋湿透了，进门第一句话却是 | 昨天的题做完了吗
- 周老师对我很不满 ~opposite
- 周老师忘了自己淋了雪 ~misread
?2 周老师说“是你自己学得好”，表现了她怎样的品质？ | What does her remark show?
≈ 她不看重自己的付出，把功劳给了学生 | 她只说了一句：“是你自己学得好。” | 从那天起，周老师每个星期二和星期五都来
% 周老师冒着雪来了一个多月，我考好了，她却一句也不提自己，只夸我学得好，可见她不看重自己的付出。 | After a month of visits through snow she claims none of the credit.
- 她觉得我考得不好 ~opposite
- 她不知道我考了多少分 ~unsaid

# 楼下的修鞋摊
我家楼下的路口，有一个修鞋摊。摊主是个五十多岁的大伯，大家都叫他老陈。他的摊子很简单：一把旧伞，一个小木箱，一张小板凳。
老陈修鞋很仔细。有一回，我的运动鞋开了胶，他翻来覆去看了半天，先把旧胶刮干净，再一点一点涂上新胶，用夹子夹住，等了好一会儿才松开。他只收了五块钱，还说：“这双鞋还能穿两年。”
去年冬天的一个晚上，我放学回家，看见老陈还在路灯下忙着。一个送外卖的小伙子鞋底掉了，急得直跺脚。老陈让他坐在小板凳上，自己蹲在冷风里，十几分钟就把鞋补好了，硬是没收钱。小伙子走了很远，还回过头来挥手。
后来，路口要改建，修鞋摊不见了。每次走过那里，我总觉得少了点什么。
?1 老陈的修鞋摊上有哪些东西？ | What made up his stall?
= 一把旧伞，一个小木箱，一张小板凳 | 一把旧伞，一个小木箱，一张小板凳
- 一间小店和一台机器 ~unsaid
- 一辆三轮车 ~unsaid
?1 本文的线索是什么？ | What is the thread?
≈ 楼下的修鞋摊和老陈 | 有一个修鞋摊 | 老陈修鞋很仔细 | 修鞋摊不见了
- 我的运动鞋 ~notthread
- 路灯 ~notthread
?1 本文采用了什么记叙顺序？ | In what order is it told?
≈ 顺叙：按时间先后写老陈和修鞋摊 | 有一回 | 去年冬天的一个晚上 | 后来，路口要改建
% 先介绍修鞋摊，再写“有一回”，然后“去年冬天”，最后“后来”摊子不见了，是按时间先后写的顺叙。 | Introduction, once, last winter, later: in time order.
- 倒叙：先写摊子不见了 ~notflashback
- 按地点变换来写 ~wrongorder
?2 文中详写了哪两件事？ | Which two events are told closely?
≈ 老陈给我补运动鞋和给外卖小伙子补鞋 | 先把旧胶刮干净，再一点一点涂上新胶 | 自己蹲在冷风里，十几分钟就把鞋补好了
% 补运动鞋写了刮胶、涂胶、夹住；补外卖小伙子的鞋写了让座、蹲在冷风里、不收钱。两件事都写得很细。 | Both the trainer repair and the courier's shoe are told step by step.
- 路口改建的经过 ~notdetailed
- 老陈年轻时的生活 ~never
?2 “硬是没收钱”中的“硬是”表现了什么？ | What does 硬是 show?
≈ 小伙子要给钱，老陈坚持不收，表现他的善良 | 硬是没收钱 | 小伙子走了很远，还回过头来挥手
% “硬是”说明别人要给，他坚持不要。老陈在冷风里帮一个不认识的人补鞋，还坚持不收钱，可见他心地善良。 | 硬是means he refused though offered: kindness to a stranger.
- 老陈忘了收钱 ~misread
- 老陈觉得补得不好 ~unsaid
?2 结尾“我总觉得少了点什么”，少的是什么？ | What is missing at the end?
≈ 少了老陈这样热心、认真的人和他给人的温暖 | 我总觉得少了点什么 | 老陈修鞋很仔细 | 硬是没收钱
% 少的不只是一个摊子，还有老陈仔细修鞋、热心帮人的那份温暖。这句话表达了我对老陈的怀念。 | Not only a stall but the warmth of the man: a note of longing.
- 少了一把旧伞 ~face
- 少了一盏路灯 ~face

# 我和弟弟的风筝
弟弟八岁，最喜欢风筝。那个周末，他缠着我给他做一只。我嫌麻烦，随手用报纸和两根竹条糊了一只，扔给他就去写作业了。
不一会儿，弟弟哭着跑回来，风筝的一个角破了，竹条也断了。我有些不耐烦：“谁让你那么用力拉！”弟弟低着头，小声说：“哥，我想和你一起放。”
我愣住了。想起来，自从上了初中，我天天忙着写作业，很久没有陪他玩了。那天下午，我和他一起找来彩纸，削好竹条，一点一点地糊，又在风筝上画了一只大眼睛的燕子。
傍晚，我们来到河边。风一吹，燕子摇摇晃晃地飞了起来，越飞越高。弟弟拍着手大喊。我握着线，觉得手里牵着的不只是一只风筝。
?1 弟弟哭着跑回来，是因为什么？ | Why did he come back crying?
= 风筝的一个角破了，竹条也断了 | 风筝的一个角破了，竹条也断了
- 我骂了他 ~unsaid
- 风筝飞走了 ~unsaid
?1 本文的线索是什么？ | What is the thread?
≈ 风筝 | 他缠着我给他做一只 | 风筝的一个角破了 | 燕子摇摇晃晃地飞了起来
- 我的作业 ~notthread
- 河边 ~notthread
?1 第三段“想起来，自从上了初中……很久没有陪他玩了”在记叙顺序上是什么？ | What is the "remembering" in paragraph three?
≈ 插叙：在事情中间插进了以前的情况 | 想起来，自从上了初中，我天天忙着写作业，很久没有陪他玩了
% 故事正在写弟弟说想一起放风筝，中间插进一句以前的情况：上了初中以后很久没陪他玩了，然后又接着写那天下午。这是插叙。 | The tale pauses for how things had been since middle school, then goes on: an inserted flashback.
- 倒叙：全文先写结果 ~notflashback
- 这句写的是后来发生的事 ~wrongorder
?2 “哥，我想和你一起放”说明了什么？ | What does the boy's line reveal?
≈ 弟弟真正想要的是哥哥的陪伴 | 哥，我想和你一起放 | 很久没有陪他玩了
- 弟弟不会放风筝 ~misread
- 弟弟想要一只新风筝 ~face
?2 文中前后两次做风筝，写法有什么不同？ | How do the two makings differ?
≈ 第一次随手糊，写得很简略；第二次一起做，写得很细 | 随手用报纸和两根竹条糊了一只 | 找来彩纸，削好竹条，一点一点地糊，又在风筝上画了一只大眼睛的燕子
% 第一次只用一句“随手……糊了一只”，表现我的敷衍；第二次写找纸、削竹条、糊、画燕子，写得很细，表现我的用心。一略一详，写出了我的变化。 | The first in one careless phrase, the second step by step: brief and full show the change.
- 两次写得一样多 ~notdetailed
- 第一次写得更细 ~opposite
?2 “手里牵着的不只是一只风筝”还牵着什么？ | What else does he hold?
≈ 兄弟之间的感情 | 我握着线，觉得手里牵着的不只是一只风筝 | 哥，我想和你一起放
% 这只风筝是我和弟弟一起做、一起放的，弟弟想要的就是和我在一起。所以线的另一头牵着的，还有兄弟之间的感情。 | Made and flown together, it carries their bond.
- 还牵着一只真的燕子 ~face
- 还牵着河边的风 ~face

# 迟到的道歉
上个学期，我和同桌小宇吵了一架。那天他不小心碰翻了我的水杯，水洒在了我刚写完的作文上。我一气之下，把他的铅笔盒推到了地上。从那以后，我们谁也不理谁。
一个月过去了。有一天，我发现数学书不见了，下午还要考试，急得满头大汗。这时，一本书轻轻地放到我的桌上，是小宇的。他说：“你先用，我和后面的同学一起看。”
那天考完试，我一直想跟他说声“对不起”，可是话到嘴边，又咽了回去。放学时，我在他的铅笔盒里放了一张纸条，上面只写了三个字：“对不起”。
第二天早上，我的桌上多了一张纸条：“没关系，我早就不生气了。”下面还画了一个笑脸。
?1 我和小宇为什么吵架？ | Why did they fall out?
= 他碰翻了我的水杯，水洒在了我的作文上 | 他不小心碰翻了我的水杯，水洒在了我刚写完的作文上
- 他拿走了我的数学书 ~opposite
- 他推倒了我的铅笔盒 ~opposite
?1 本文的线索是什么？ | What is the thread?
≈ 我和小宇从吵架到和好 | 我和同桌小宇吵了一架 | 我们谁也不理谁 | 我早就不生气了
- 数学书 ~notthread
- 作文 ~notthread
?1 本文采用了什么记叙顺序？ | In what order?
≈ 顺叙 | 上个学期 | 一个月过去了 | 第二天早上
% 从吵架写起，“一个月过去了”写借书，再写放纸条，“第二天早上”写回信，按时间先后写下来，是顺叙。 | Quarrel, a month on, the note, next morning: in time order.
- 倒叙 ~notflashback
- 插叙 ~notinsert
?2 小宇把书借给我，自己和后面的同学一起看，表现了他怎样的品质？ | What does lending the book show?
≈ 宽容大度，不记仇，愿意帮别人 | 你先用，我和后面的同学一起看 | 我们谁也不理谁
- 他想让我先向他道歉 ~unsaid
- 他自己不想考试 ~misread
?2 “话到嘴边，又咽了回去”写出了我怎样的心理？ | What does swallowing the words show?
≈ 想道歉，又不好意思说出口 | 我一直想跟他说声“对不起”，可是话到嘴边，又咽了回去 | 我在他的铅笔盒里放了一张纸条
- 我不想道歉 ~opposite
- 我还在生小宇的气 ~opposite
?2 题目“迟到的道歉”是什么意思？ | What does the title mean?
≈ 我推了小宇的铅笔盒，过了一个多月才向他道歉 | 一个月过去了 | 上面只写了三个字：“对不起”
% 我推倒小宇的铅笔盒，本来当时就应该道歉，可是一个月以后，又经过借书，我才在纸条上写了“对不起”。这个道歉来得晚了，所以叫“迟到的道歉”。 | The apology was owed at once but came a month later, after the loan.
- 我上学迟到了，向老师道歉 ~face
- 小宇向我道歉 ~opposite

# 爷爷的老座钟
爷爷家有一台老座钟，比爸爸的年纪还大。它立在堂屋的墙边，每到整点，就“当、当”地响起来。
小时候，我最喜欢看爷爷给座钟上发条。每个星期天早上，爷爷搬来凳子，打开钟门，拿出一把小钥匙，慢慢地转上几十圈。他一边转，一边说：“做人跟钟一样，要准时，不能偷懒。”
爷爷是个很守时的人。他和别人约好几点见面，总是提前十分钟到。有一年冬天，他答应早上七点去帮邻居修房子，那天下了大雪，路很难走，可他还是六点就出了门。
前年，爷爷生病住进了医院。座钟没人上发条，停了下来。去年，爷爷出院回家，第一件事就是给座钟上发条。钟又“当、当”地响起来了，爷爷坐在旁边，笑得像个孩子。
?1 爷爷每个星期什么时候给座钟上发条？ | When did he wind it?
= 每个星期天早上 | 每个星期天早上，爷爷搬来凳子
- 每天晚上 ~unsaid
- 每到整点 ~opposite
?1 本文的线索是什么？ | What is the thread?
≈ 爷爷的老座钟 | 爷爷家有一台老座钟 | 座钟没人上发条，停了下来 | 第一件事就是给座钟上发条
- 那场大雪 ~notthread
- 邻居的房子 ~notthread
?1 第三段写爷爷守时，与座钟有什么关系？ | How does paragraph three relate to the clock?
≈ 爷爷像座钟一样准时，印证了他说的“做人跟钟一样，要准时” | 做人跟钟一样，要准时，不能偷懒 | 爷爷是个很守时的人
% 第二段爷爷说“做人跟钟一样，要准时”，第三段就写他约人总是提前到、下大雪也提前出门，用事实说明他自己就是这样做的。 | Paragraph two gives his saying; paragraph three shows him living it.
- 没有关系，是另外一件事 ~elsewhere
- 说明座钟走得不准 ~opposite
?2 文中详写了爷爷守时的哪件事？ | Which instance of punctuality is detailed?
≈ 下大雪那天早上去帮邻居修房子 | 他答应早上七点去帮邻居修房子 | 可他还是六点就出了门
- 爷爷住院的经过 ~notdetailed
- 爸爸小时候的事 ~never
?2 爷爷出院后，“第一件事就是给座钟上发条”，说明了什么？ | What does winding it first show?
≈ 爷爷很爱这台座钟，它已经是他生活的一部分 | 第一件事就是给座钟上发条 | 爷爷坐在旁边，笑得像个孩子
% 刚出院回家，别的事都先放下，第一件事就去给座钟上发条，钟响了他笑得像个孩子，可见座钟在他心里很重要。 | Before anything else he winds it and laughs like a child: it is part of him.
- 座钟坏了，要马上修 ~unsaid
- 爷爷怕别人说他偷懒 ~misread
?2 “笑得像个孩子”写出了爷爷怎样的心情？ | What mood does the simile carry?
≈ 非常高兴，像孩子一样单纯 | 钟又“当、当”地响起来了，爷爷坐在旁边，笑得像个孩子 | 第一件事就是给座钟上发条
- 爷爷变年轻了 ~face
- 爷爷很难过 ~opposite

# 雨中的花伞
那天下午，天突然阴了下来，接着下起了大雨。我站在教室门口，看着同学们一个个被家长接走，心里越来越着急。
我知道妈妈在超市上班，五点才下班，爸爸在外地，没有人会来接我。我正想冒雨跑回家，忽然看见雨里走来一个熟悉的身影，是住在隔壁的刘奶奶。她撑着一把大黑伞，手里还拿着一把小花伞。
“你妈妈打电话给我，说你没带伞。”刘奶奶把小花伞递给我。她的裤腿湿了一大片，鞋上沾满了泥。刘奶奶已经七十多岁了，平时走路都要拄着拐杖，今天却走了二十多分钟来到学校。
一路上，刘奶奶把大黑伞往我这边歪，自己的半边身子都淋湿了。我把伞推回去，她又歪过来。那天的雨很大，可我心里暖暖的。
?1 那天为什么没有人来接我？ | Why was no one coming?
= 妈妈五点才下班，爸爸在外地 | 我知道妈妈在超市上班，五点才下班，爸爸在外地
- 妈妈忘了 ~unsaid
- 家里没有伞 ~unsaid
?1 来学校送伞的是谁？ | Who brought the umbrella?
= 隔壁的刘奶奶 | 是住在隔壁的刘奶奶
- 妈妈 ~opposite
- 同学的家长 ~other
?1 刘奶奶怎么知道我没带伞？ | How did she know?
= 妈妈打电话告诉了她 | 你妈妈打电话给我，说你没带伞
- 她在学校门口看到的 ~unsaid
- 我打电话给她 ~unsaid
?2 “她的裤腿湿了一大片，鞋上沾满了泥”这个细节写出了什么？ | What do the wet trousers show?
≈ 刘奶奶冒着大雨、走了很远的路，非常辛苦 | 她的裤腿湿了一大片，鞋上沾满了泥 | 今天却走了二十多分钟来到学校
- 刘奶奶不爱干净 ~face
- 刘奶奶摔了一跤 ~unsaid
?2 “我把伞推回去，她又歪过来”表现了什么？ | What does the pushing back and forth show?
≈ 刘奶奶宁可自己淋湿，也要护着我；我也心疼刘奶奶 | 刘奶奶把大黑伞往我这边歪，自己的半边身子都淋湿了 | 我把伞推回去，她又歪过来
% 刘奶奶把伞往我这边歪，自己淋湿了也不管；我把伞推回去，是心疼她。一推一歪，写出了两个人互相关心。 | She tilts it over me; I push it back for her: care both ways.
- 两个人在开玩笑 ~misread
- 刘奶奶不会打伞 ~misread
?2 “那天的雨很大，可我心里暖暖的”运用了什么写法？ | What device closes the piece?
≈ 对比，用雨的大和冷衬出刘奶奶带给我的温暖 | 那天的雨很大，可我心里暖暖的
% 外面雨很大，天很冷；心里却很暖。拿冷的雨和暖的心作对比，突出了刘奶奶的关心给我的温暖。 | Cold rain against a warm heart throws her kindness into relief.
- 写出了天气变热了 ~face
- 说明我淋雨发烧了 ~misread

# 我的番茄炒蛋
妈妈出差了，爸爸加班到很晚。那天放学，我决定自己做一顿晚饭。
我想做最简单的番茄炒蛋。打鸡蛋时，蛋壳掉进了碗里，我用筷子挑了半天才挑出来。切番茄时，汁水溅了我一身。最难的是炒，油一下锅就“噼噼啪啪”地响，我吓得往后一跳，锅铲都掉在了地上。等我手忙脚乱地把番茄倒进锅里，鸡蛋已经有点糊了。
八点多，爸爸回来了。他看见桌上那盘黑一块红一块的菜，愣了一下，然后坐下来大口大口地吃，边吃边说：“好吃，比你妈做的还香！”我知道他是在逗我，可心里还是很高兴。
那天晚上，我第一次知道，妈妈每天做的那一桌饭菜，原来这么不容易。
?1 我做的是什么菜？ | What dish was it?
= 番茄炒蛋 | 我想做最简单的番茄炒蛋
- 红烧肉 ~unsaid
- 青菜汤 ~unsaid
?1 本文采用了什么记叙顺序？ | In what order?
≈ 顺叙 | 那天放学，我决定自己做一顿晚饭 | 八点多，爸爸回来了 | 那天晚上
% 从放学决定做饭写起，到做饭的经过，再到八点多爸爸回来，最后写那天晚上的感受，按时间先后，是顺叙。 | From the decision to the cooking to father's return to the evening: in time order.
- 倒叙 ~notflashback
- 插叙 ~notinsert
?1 我做饭时遇到了哪些困难？ | What went wrong?
≈ 蛋壳掉进碗里，番茄汁溅了一身，油响吓得掉了锅铲，鸡蛋糊了 | 蛋壳掉进了碗里 | 汁水溅了我一身 | 锅铲都掉在了地上 | 鸡蛋已经有点糊了
- 家里没有番茄 ~unsaid
- 煤气用完了 ~unsaid
?2 文中详写的是哪一部分？ | Which part is detailed?
≈ 我做番茄炒蛋的经过 | 打鸡蛋时 | 切番茄时 | 最难的是炒
- 爸爸加班的经过 ~notdetailed
- 妈妈出差的经过 ~notdetailed
?2 爸爸说“比你妈做的还香”，他真的这样觉得吗？为什么这样说？ | Did he mean it, and why say it?
≈ 不是，他是在鼓励我 | 我知道他是在逗我 | 那盘黑一块红一块的菜
% 菜“黑一块红一块”，显然做得不好，我也知道他是在逗我。爸爸这样说，是为了让我高兴，鼓励我。 | The dish was plainly poor and I knew he was teasing: he said it to encourage me.
- 是，我做得比妈妈好 ~face
- 爸爸太饿了，什么都觉得好吃 ~unsaid
?2 结尾一段表达了我怎样的感受？ | What feeling ends it?
≈ 体会到了妈妈每天做饭的辛苦 | 妈妈每天做的那一桌饭菜，原来这么不容易 | 最难的是炒
- 我再也不想做饭了 ~opposite
- 番茄炒蛋很难吃 ~face

# 操场边的老槐树
学校操场边有一棵老槐树，听说比学校的年纪还大。它的树干很粗，要两个同学手拉手才能抱住。
春天，槐树开满了白色的小花，一串一串的，香气飘满了操场。我们跑完步，就坐在树下歇一歇，抬头看那些花，觉得很开心。夏天，它像一把大伞，把阳光挡在外面，体育课上，老师常让我们在树下休息。
有一年夏天，来了一场台风。第二天早上，我们发现老槐树的一根大树枝被吹断了，倒在地上。几个同学难过得哭了。校长请来了园林工人，给伤口涂上药，又用木棍撑住了歪着的树干。
第二年春天，老槐树又开花了，比往年开得还多。我们站在树下，闻着熟悉的花香，好像在迎接一位老朋友回来。
?1 老槐树的树干有多粗？ | How thick is the trunk?
= 要两个同学手拉手才能抱住 | 要两个同学手拉手才能抱住
- 一个人就能抱住 ~opposite
- 要十个人才能抱住 ~unsaid
?1 台风过后，校长做了什么？ | What did the head do after the typhoon?
= 请来园林工人，给伤口涂药，用木棍撑住树干 | 校长请来了园林工人，给伤口涂上药，又用木棍撑住了歪着的树干
- 把老槐树砍了 ~opposite
- 种了一棵新树 ~unsaid
?1 本文的线索是什么？ | What is the thread?
≈ 操场边的老槐树 | 学校操场边有一棵老槐树 | 老槐树的一根大树枝被吹断了 | 老槐树又开花了
- 那场台风 ~notthread
- 体育课 ~notthread
?2 “它像一把大伞，把阳光挡在外面”写出了老槐树的什么特点？ | What does the umbrella simile show?
≈ 树冠很大，枝叶茂密，给人遮阴 | 它像一把大伞，把阳光挡在外面 | 老师常让我们在树下休息
- 树会下雨 ~face
- 树上挂着伞 ~face
?2 “几个同学难过得哭了”说明了什么？ | What do the tears show?
≈ 同学们对老槐树有很深的感情 | 几个同学难过得哭了 | 我们跑完步，就坐在树下歇一歇
- 同学们被台风吓坏了 ~misread
- 同学们摔倒了 ~unsaid
?2 结尾说“好像在迎接一位老朋友回来”，为什么把老槐树比作老朋友？ | Why call the tree an old friend?
≈ 老槐树一直陪着我们，大家像对朋友一样爱它 | 好像在迎接一位老朋友回来 | 我们跑完步，就坐在树下歇一歇 | 几个同学难过得哭了
% 平时我们在树下休息，它受伤时我们难过得哭，它重新开花我们又高兴。我们和老槐树的感情就像老朋友一样。 | We rested under it, wept when it was hurt and rejoiced when it bloomed: like an old friend.
- 老槐树会说话 ~face
- 老槐树是一个人种的 ~unsaid

# 写给十年后的信
妈妈收拾抽屉时，翻出了一封信，信封上写着“给十年后的自己”，下面署着我的名字。那是我四年级时写的。
我拆开信，一行歪歪扭扭的字跳了出来：“十年后的我，你学会游泳了吗？你还怕黑吗？你有没有变成一个科学家？”我忍不住笑出了声。那时候的我，最怕黑，晚上睡觉一定要开着灯；最想当科学家，天天在家里拆收音机。
现在，我已经会游泳了，晚上也敢一个人关灯睡觉了。可是科学家呢？我想起这几年，我总说自己太忙，好久没碰过那些零件了。
我把信重新折好，又在后面添了一行字：“不要忘了你小时候的梦想。”然后把它放回抽屉，留给以后的自己。
?1 信封上写着什么？ | What is written on the envelope?
= 给十年后的自己 | 信封上写着“给十年后的自己”
- 给妈妈 ~unsaid
- 给十年前的自己 ~opposite
?1 这封信是我什么时候写的？ | When was it written?
= 四年级时 | 那是我四年级时写的
- 去年 ~unsaid
- 十年前上大学时 ~unsaid
?1 第二段“那时候的我，最怕黑……”在记叙顺序上是什么？ | What is "back then" in paragraph two?
≈ 插叙：插进了小时候的情况 | 那时候的我，最怕黑，晚上睡觉一定要开着灯
% 正在写读信，中间插进小时候怕黑、想当科学家的情况，补充说明信里为什么这样问，然后又回到现在。这是插叙。 | Reading the letter, the tale inserts what I was like then, then returns: an inserted flashback.
- 这是后来发生的事 ~wrongorder
- 全文采用倒叙，这句是开头 ~notflashback
?2 信里提了三个问题，现在我做到了哪些？ | Which of the three have come true?
≈ 学会了游泳，不怕黑了；还没有成为科学家 | 我已经会游泳了，晚上也敢一个人关灯睡觉了 | 可是科学家呢
% 现在我已经会游泳了，也敢关灯睡觉了，前两个都做到了；至于科学家，“可是科学家呢”说明还没有做到。 | Swimming and the dark are done; "but the scientist?" says the third is not.
- 三个都做到了 ~opposite
- 一个也没做到 ~opposite
?2 我在信后添了一行字，表达了什么？ | What does the added line say?
≈ 提醒自己不要放弃小时候的梦想 | 不要忘了你小时候的梦想 | 好久没碰过那些零件了
- 我想把信寄给别人 ~unsaid
- 我已经实现了梦想 ~opposite
?2 题目“写给十年后的信”有什么含义？ | What does the title imply?
≈ 这封信是写给自己的，一直留在抽屉里，提醒自己不忘梦想 | 给十年后的自己 | 然后把它放回抽屉，留给以后的自己
% 这封信是写给“十年后的自己”的，不用寄，一直放在抽屉里。我读了它，又添上一行，再放回去，它一直在提醒我记住梦想。 | Written to a future self, it stays in the drawer, a reminder never sent.
- 这封信是写给十年后的妈妈的 ~misread
- 这封信是十年前别人寄给我的 ~misread
`;

/** DESCRIPTION_7 are the pieces of reading-7-description: the ways of describing they use, and what each does. */
export const DESCRIPTION_7 = `
# 卖烤红薯的老人
北风卷着雪粒，打在脸上像针扎一样。街角的路灯下，支着一个烤红薯的炉子，炉口冒着白气。
卖红薯的是一位老人。他戴着一顶旧棉帽，帽檐上结着白霜，脸冻得通红，眼角的皱纹又深又密，像刀刻的一样。
我走过去，他立刻站起来，掀开炉盖，用火钳夹出一个红薯，在手里掂了掂，又换了一个更大的。“刚出炉的，甜着呢！”他笑着说，一边用旧报纸把红薯包好，递到我手里。
我付了钱，他又从炉边摸出一个小的，塞进我口袋：“这个烤焦了一点，送你，路上暖手。”
我捧着红薯往家走，手心是热的，心里也是热的。回头一看，老人又缩着身子坐回了炉子旁边，像一尊小小的雕像。
?1 “他戴着一顶旧棉帽，帽檐上结着白霜，脸冻得通红”用了什么描写方法？ | What way of describing is the cap and the red face?
≈ 外貌描写 | 他戴着一顶旧棉帽，帽檐上结着白霜，脸冻得通红
% 这句写的是老人戴的帽子和他的脸，是人物的穿着和样子，这是外貌描写。 | The sentence gives the old man's cap and his face, what he wears and how he looks: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “掀开炉盖，用火钳夹出一个红薯，在手里掂了掂，又换了一个更大的”用了什么描写方法？ | What way of describing is the run of “lifts, takes out, weighs, swaps”?
≈ 动作描写 | 掀开炉盖，用火钳夹出一个红薯
% “掀开”“夹出”“掂了掂”“换了”是老人一连串的动作，这是动作描写。 | “掀开”, “夹出”, “掂了掂”, “换了” are a run of the old man's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 开头“北风卷着雪粒，打在脸上像针扎一样”属于什么描写？ | What kind of description opens the piece?
≈ 环境描写 | 北风卷着雪粒，打在脸上像针扎一样
% 这句写的是风和雪，是人物所在的天气和环境，这是环境描写。 | The sentence gives the wind and the snow, the weather the people are in: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?2 开头的环境描写有什么作用？ | What does the opening description of the weather do?
≈ 写出天气的寒冷，衬托老人卖红薯的辛苦和红薯带来的温暖 | 北风卷着雪粒 | 脸冻得通红 | 手心是热的，心里也是热的
- 说明那天的雪景很美，到处白茫茫的，让人看了心里很舒服 ~misread
- 和文中的人物没有关系 ~role
?2 老人挑了一个更大的，又送一个小的，这些动作表现了什么？ | What do the bigger choice and the gift show?
≈ 老人厚道、心善，处处替买红薯的人着想 | 又换了一个更大的 | 这个烤焦了一点，送你，路上暖手
- 老人想多卖一些钱，所以挑大的给人，再送小的拉住客人 ~misread
- 老人不会挑红薯 ~sense
?2 结尾把老人比作“一尊小小的雕像”，有什么效果？ | What does the likeness to a statue do?
≈ 写出老人在寒风里一动不动守着炉子的样子，让人又敬佩又心疼 | 像一尊小小的雕像 | 老人又缩着身子坐回了炉子旁边
- 说明老人是石头做的，一动也不动，像一尊雕像一样一直站在街边的炉子旁 ~face
- 说明老人生气了 ~unsaid

# 数学考试
考卷发下来，我从头到尾扫了一遍，心里“咯噔”一下：最后一道大题，我从来没见过。
教室里静极了，只听得见笔尖在纸上“沙沙”地响。前排的小林已经翻到了第二页，我的手心开始冒汗。“完了，这道题要是做不出来，十二分就没了。”我越想越慌，连前面会做的题都看不进去了。
我闭上眼睛，深深吸了一口气，对自己说：“先把会做的做完。”
选择题、填空题，一道一道做下来，我的心慢慢静了。再回到最后一道题，我盯着那个图形看了很久，忽然想起老师讲过的一句话：“看不出来，就添一条线。”我拿起尺子，在图上画了一条虚线，一个三角形一下子跳了出来。
我的笔飞快地动起来，心也跟着跳了起来。交卷的铃声响了，我放下笔，长长地出了一口气。
?1 “完了，这道题要是做不出来，十二分就没了。”这一句是什么描写？ | What kind of description is “It's over, twelve marks gone”?
≈ 心理描写 | 完了，这道题要是做不出来，十二分就没了
% 这句话没有说出口，是“我”心里想的，写出了我当时的担心，这是心理描写。 | The words are not said aloud; they are what I think, my worry at that moment: that is describing thought.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “教室里静极了，只听得见笔尖在纸上‘沙沙’地响”是什么描写？ | What kind of description is the silent room?
≈ 环境描写 | 教室里静极了
% 这句写的是教室里的安静和笔尖的声音，是人物周围的环境，这是环境描写。 | It gives the silence of the room and the sound of pens, what surrounds the people: that is describing the setting.
- 心理描写 ~nothought
- 语言描写 ~nospeech
?1 “我拿起尺子，在图上画了一条虚线”是什么描写？ | What kind of description is taking the ruler and drawing a line?
≈ 动作描写 | 我拿起尺子，在图上画了一条虚线
% “拿起”“画了”是我做的事，这是动作描写。 | “拿起” and “画了” are what I do: that is describing action.
- 心理描写 ~nothought
- 外貌描写 ~nolooks
?2 “教室里静极了……”这句环境描写有什么作用？ | What does the silent room do?
≈ 用安静衬托我心里的紧张和慌乱 | 教室里静极了 | 我的手心开始冒汗 | 我越想越慌
- 说明同学们都不会做这道题，大家都不敢出声 ~unsaid
- 说明教室里没有人 ~opposite
?2 文中几处心理描写，写出了我怎样的心情变化？ | How do my feelings change through the thoughts shown?
≈ 从慌张到冷静，再到解出题的兴奋 | 我越想越慌 | 我的心慢慢静了 | 心也跟着跳了起来
- 从高兴到失望，最后变得很难过、很伤心 ~misread
- 从头到尾一直很平静 ~opposite
?2 “一个三角形一下子跳了出来”中的“跳”字有什么表达效果？ | What does 跳 do in “a triangle jumped out”?
≈ 写出三角形突然被看出来，也写出我想通时的惊喜 | 一个三角形一下子跳了出来 | 心也跟着跳了起来
- 三角形真的从纸上跳了起来，把我吓了一跳，我很惊讶 ~literal
- 说明我把线画错了 ~unsaid

# 最后一投
比赛只剩最后五秒，我们班落后一分。球传到了阿杰手里。
阿杰个子不高，瘦瘦的，一件红色球衣被汗水浸得发黑，贴在背上。他运了两下球，抬头看了一眼篮筐，嘴唇抿得紧紧的。
场边一下子安静了。啦啦队的女生们停下了挥动的彩带，我身边的小胖张大了嘴，连手里的矿泉水瓶被捏扁了都没发觉。
阿杰起跳，手腕一抖，球划出一道弧线。
“唰——”球进了！
场边炸开了锅。有人把校服抛到了空中，有人抱在一起又蹦又跳，体育老师的哨子都忘了吹。阿杰站在原地，愣了一下，才咧开嘴笑了，露出两颗小虎牙。
?1 “一件红色球衣被汗水浸得发黑，贴在背上”是什么描写？ | What kind of description is the sweat-dark shirt?
≈ 外貌描写 | 一件红色球衣被汗水浸得发黑，贴在背上
% 这句写阿杰穿的球衣和它被汗水浸湿的样子，是人物的穿着，这是外貌描写。 | It gives the shirt A Jie wears and how sweat has soaked it, his clothes: that is describing appearance.
- 动作描写 ~noaction
- 心理描写 ~nothought
?1 “阿杰起跳，手腕一抖，球划出一道弧线”是什么描写？ | What kind of description is the jump and the flick?
≈ 动作描写 | 阿杰起跳，手腕一抖
% “起跳”“一抖”是阿杰投篮的动作，这是动作描写。 | “起跳” and “一抖” are A Jie's movements as he shoots: that is describing action.
- 语言描写 ~nospeech
- 环境描写 ~nosetting
?1 第三段写啦啦队和小胖，是从哪个方面写投篮前的紧张的？ | How does the third paragraph show the tension?
≈ 侧面描写：通过旁人的反应来写 | 啦啦队的女生们停下了挥动的彩带 | 连手里的矿泉水瓶被捏扁了都没发觉
% 这一段没有写阿杰，而是写场边的人：彩带停了，小胖把瓶子捏扁了都不知道。用旁人的样子来表现场上的紧张，这是侧面描写。 | This paragraph leaves A Jie aside and shows the people round the court: the streamers stop, and Xiaopang crushes his bottle without noticing. Showing the tension through others is indirect description.
- 正面描写：直接写阿杰投篮的动作 ~who
- 写阿杰心里怎么想 ~nothought
?2 “嘴唇抿得紧紧的”表现了阿杰怎样的心情？ | What do the pressed lips show?
≈ 紧张又专注，下定决心要投进 | 嘴唇抿得紧紧的 | 抬头看了一眼篮筐
- 他很生气，在和对方队员赌气 ~misread
- 他不想投这个球 ~unsaid
?2 第三段的侧面描写有什么作用？ | What does the indirect description do?
≈ 用场边观众的反应衬托出最后一投时的紧张气氛 | 场边一下子安静了 | 连手里的矿泉水瓶被捏扁了都没发觉
- 介绍啦啦队都表演了哪些节目，跳得好不好看，小胖为什么想喝水 ~role
- 说明小胖想喝水 ~face
?2 结尾阿杰“愣了一下，才咧开嘴笑了”，写出了什么？ | What does his pause before smiling show?
≈ 他自己都没想到会投进，愣了一下才反应过来，满心惊喜 | 球进了 | 愣了一下，才咧开嘴笑了
- 他投丢了这个球，愣了一下，才不好意思地笑了，心里很难过 ~opposite
- 他觉得比赛很无聊 ~misread

# 雨中荷塘
午后下起了雨。我撑着伞，走到村口的荷塘边。
雨点落在荷叶上，“嗒、嗒、嗒”，像有人在轻轻敲鼓。荷叶上的水珠越聚越多，滚来滚去，像一颗颗透明的珍珠。叶子承不住了，身子一歪，“哗”的一声，水珠全倒进了塘里，叶子又弹了回来，轻轻地摇着。
几朵荷花躲在叶子中间，花瓣上挂着雨水，粉里透白，比晴天里更干净了。一只青蛙蹲在一片荷叶上，鼓着肚子，一动不动，好像在听雨。
远处的柳树、田埂、小屋都蒙在一层白蒙蒙的雨雾里，看不清楚了。整个荷塘只有雨声，却让人觉得格外安静。
我站了很久，舍不得走。
?1 “雨点落在荷叶上，‘嗒、嗒、嗒’，像有人在轻轻敲鼓”主要是从什么感官来写的？ | From which sense is the rain on the leaves written?
≈ 听觉：写雨点的声音 | 像有人在轻轻敲鼓
% “嗒、嗒、嗒”是雨点的声音，又比作轻轻敲鼓，写的是耳朵听到的，这是从听觉来写。 | “嗒、嗒、嗒” is the sound of the drops, likened to a drum tapped softly: it is what the ear hears, written from hearing.
- 嗅觉：写荷花的香气 ~nosense
- 触觉：写雨水的冰凉 ~nosense
?1 本文描写的主要对象是什么？ | What does the piece chiefly describe?
≈ 雨中的荷塘 | 雨中荷塘 | 我撑着伞，走到村口的荷塘边 | 整个荷塘只有雨声
- 远处的柳树和小屋 ~part
- 荷叶上的青蛙 ~narrow
?1 第二段写荷叶上的水珠，是动态描写还是静态描写？ | Is the second paragraph moving or still?
≈ 动态描写：写水珠滚动、倒进塘里 | 滚来滚去 | 水珠全倒进了塘里
- 静态描写：写水珠一动不动地停在荷叶上 ~opposite
- 心理描写 ~nothought
?2 “叶子承不住了，身子一歪……”把荷叶当作人来写，有什么效果？ | What does writing the leaf as a person do?
≈ 写得生动形象，让人看到荷叶倒水又弹起的样子 | 叶子承不住了，身子一歪 | 叶子又弹了回来，轻轻地摇着
- 说明荷叶被大雨打坏了，叶子都歪倒在水里，再也起不来了 ~opposite
- 说明荷叶会说话 ~face
?2 “整个荷塘只有雨声，却让人觉得格外安静”，这样写有什么作用？ | What does “only the rain, yet so quiet” do?
≈ 以声写静，用雨声衬托荷塘的宁静 | 整个荷塘只有雨声，却让人觉得格外安静 | 一动不动，好像在听雨
- 说明雨下得很大，雨声非常吵，整个荷塘一点也不安静 ~opposite
- 说明作者的耳朵不好 ~sense
?2 结尾“我站了很久，舍不得走”表达了什么？ | What does the last line express?
≈ 我对雨中荷塘的喜爱和陶醉 | 我站了很久，舍不得走 | 比晴天里更干净了
- 我在等雨停了再走，因为没有带伞 ~unsaid
- 我迷路了 ~unsaid

# 爷爷的手
爷爷的手，是我见过的最粗糙的手。手掌上布满了老茧，硬得像一块树皮；手背上的青筋一根根鼓起来，像盘在上面的老树根；指甲缝里总有洗不掉的黑泥。
小时候，我嫌它扎人，爷爷一摸我的脸，我就躲。
有一年夏天，我发高烧，半夜醒来，觉得额头上凉凉的。睁眼一看，爷爷坐在床边，正用那双手把湿毛巾拧干，叠成方块，轻轻放在我的额头上。他的动作那么轻，好像怕把我碰碎了。毛巾热了，他就拿下来，在凉水里浸一浸，再拧干，再放上。窗外的知了叫了一夜，爷爷也守了一夜。
天亮的时候，我的烧退了。爷爷靠在椅子上睡着了，那双手还搭在床沿上，手指微微弯着。
从那以后，爷爷再摸我的脸，我不躲了。
?1 第一段写爷爷的手，主要用了什么描写？ | What way of describing does the first paragraph use?
≈ 外貌描写 | 手掌上布满了老茧，硬得像一块树皮
% 第一段写手上的老茧、青筋和指甲缝，是人物的样子，这是外貌描写。 | The first paragraph gives the calluses, veins and nails of the hands, how the man looks: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “把湿毛巾拧干，叠成方块，轻轻放在我的额头上”是什么描写？ | What kind of description is wringing and folding the towel?
≈ 动作描写 | 把湿毛巾拧干，叠成方块
% “拧干”“叠成”“放在”是爷爷一连串的动作，这是动作描写。 | “拧干”, “叠成”, “放在” are a run of Grandpa's actions: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “窗外的知了叫了一夜”属于什么描写？ | What kind of description is the cicadas?
≈ 环境描写 | 窗外的知了叫了一夜
% 这句写的是窗外的知了声，是人物周围的环境，这是环境描写。 | It gives the cicadas outside the window, what surrounds the people: that is describing the setting.
- 外貌描写 ~nolooks
- 心理描写 ~nothought
?2 第一段把爷爷的手写得那么粗糙，有什么作用？ | What does the roughness of the hands do?
≈ 写出爷爷一辈子劳动的辛苦，也和后面动作的轻柔形成对比 | 硬得像一块树皮 | 他的动作那么轻，好像怕把我碰碎了
- 说明爷爷不爱干净，干完活从来不洗手，手上全是脏东西，我很不喜欢 ~misread
- 说明我一直不喜欢爷爷 ~onepart
?2 “好像怕把我碰碎了”表现了什么？ | What does “as if afraid to break me” show?
≈ 爷爷照顾我时的小心和疼爱 | 好像怕把我碰碎了 | 把湿毛巾拧干，叠成方块
- 我的身体像玻璃一样容易碎 ~face
- 爷爷的手上没有力气 ~unsaid
?2 “窗外的知了叫了一夜，爷爷也守了一夜”有什么作用？ | What does the night of cicadas do?
≈ 用知了叫了一夜写出夜的漫长，衬托爷爷守护的辛苦 | 窗外的知了叫了一夜，爷爷也守了一夜 | 爷爷靠在椅子上睡着了
- 说明知了吵了一整夜，吵得我睡不着觉，爷爷只好陪着我 ~unsaid
- 介绍夏天的知了 ~role

# 早市
天刚蒙蒙亮，菜市场里已经热闹起来了。
“新鲜的黄瓜，刚摘的，还带着刺儿呢！”卖菜的大姐一边喊，一边往黄瓜上洒水，水珠在灯下一闪一闪。
“豆腐——热豆腐——”推车的老汉把调子拖得长长的，像在唱歌。
鱼摊前，老板娘手起刀落，“啪”的一声把鱼拍晕，三两下就刮干净了鳞，嘴里还不停：“大姐，这鱼炖汤最鲜，回去少放点盐。”
一个小男孩拉着妈妈的衣角，眼睛盯着炸油条的锅，小声说：“妈妈，就买一根，好不好？”
吆喝声、讨价声、油锅的“滋滋”声混在一起，整个早市像一锅煮开了的粥。
?1 “豆腐——热豆腐——”是什么描写？ | What kind of description is the tofu cry?
≈ 语言描写 | 豆腐——热豆腐——
% 这是推车的老汉喊出来的话，这是语言描写。 | These are the words the old man with the cart calls out: that is describing speech.
- 外貌描写 ~nolooks
- 心理描写 ~nothought
?1 “手起刀落，‘啪’的一声把鱼拍晕，三两下就刮干净了鳞”是什么描写？ | What kind of description is the fishmonger's knife?
≈ 动作描写 | 手起刀落
% “手起刀落”“拍晕”“刮干净”是老板娘杀鱼的一连串动作，这是动作描写。 | “手起刀落”, “拍晕”, “刮干净” are a run of the fishmonger's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 最后一段写的是什么？ | What does the last paragraph give?
≈ 早市热闹的整体场面 | 整个早市像一锅煮开了的粥 | 吆喝声、讨价声、油锅的“滋滋”声混在一起
- 小男孩缠着妈妈想吃油条 ~narrow
- 鱼摊老板娘的手艺 ~narrow
?2 文中写了好几种吆喝，有什么作用？ | What do the several cries do?
≈ 写出不同摊主的特点，表现早市的热闹和生气 | 新鲜的黄瓜，刚摘的，还带着刺儿呢 | 推车的老汉把调子拖得长长的 | 整个早市像一锅煮开了的粥
- 说明早市太吵太乱，让人讨厌，作者一点也不喜欢 ~misread
- 说明早市的菜很贵 ~unsaid
?2 小男孩的话“妈妈，就买一根，好不好？”写出了他怎样的心理？ | What does the boy's plea show of his mind?
≈ 很想吃油条，又怕妈妈不答应 | 就买一根，好不好 | 眼睛盯着炸油条的锅，小声说
- 他不喜欢吃油条，想让妈妈买别的 ~opposite
- 他想帮妈妈提菜 ~unsaid
?2 把早市比作“一锅煮开了的粥”，好在哪里？ | What is good in likening it to a pot of boiling porridge?
≈ 形象地写出各种声音混在一起、热气腾腾的热闹 | 整个早市像一锅煮开了的粥 | 吆喝声、讨价声、油锅的“滋滋”声混在一起
- 说明早市上有人卖粥 ~face
- 说明早市乱糟糟的，到处都是人和菜，可是没人买东西 ~misread

# 新来的语文老师
上课铃响了，一位年轻的女老师走进教室。她个子不高，短头发，戴着一副圆圆的眼镜，眼镜后面的眼睛弯弯的，好像随时都要笑出来。
她没有急着讲课，而是在黑板上写了一个大大的“慢”字，转过身问：“谁知道，这个字为什么是竖心旁？”
教室里没人出声。她也不急，抱着胳膊，靠在讲台边，笑眯眯地等着。
过了好一会儿，后排的小凯举起了手，声音小得像蚊子：“是……心里不着急？”
“说得好！”老师一拍手，眼睛亮了起来，“读书也一样，心里不着急，才能读出味道来。”
小凯红着脸坐下，嘴角却悄悄翘了起来。我心想：这个老师，好像有点不一样。
?1 第一段“个子不高，短头发，戴着一副圆圆的眼镜”是什么描写？ | What kind of description is her height, hair and glasses?
≈ 外貌描写 | 她个子不高，短头发，戴着一副圆圆的眼镜
% 这句写老师的个子、头发和眼镜，是人物的样子，这是外貌描写。 | It gives the teacher's height, hair and glasses, how she looks: that is describing appearance.
- 动作描写 ~noaction
- 语言描写 ~nospeech
?1 “抱着胳膊，靠在讲台边，笑眯眯地等着”写的是老师的什么？ | What of the teacher does this give?
≈ 动作和神态 | 抱着胳膊，靠在讲台边，笑眯眯地等着
% “抱着胳膊”“靠在讲台边”是动作，“笑眯眯”是脸上的神情，这句写的是老师的动作和神态。 | “抱着胳膊” and “靠在讲台边” are movements, and “笑眯眯” is her look: the sentence gives her actions and expression.
- 老师说的话 ~nospeech
- 学生心里的想法 ~who
?1 “这个老师，好像有点不一样”是什么描写？ | What kind of description is the last thought?
≈ 心理描写：写我心里的想法 | 这个老师，好像有点不一样
% 前面有“我心想”，这句是我心里想的话，这是心理描写。 | It follows “我心想”: these are words I think, and that is describing thought.
- 外貌描写：写老师长什么样子 ~nolooks
- 环境描写 ~nosetting
?2 “眼镜后面的眼睛弯弯的，好像随时都要笑出来”表现了老师怎样的特点？ | What does this show of the teacher?
≈ 亲切、爱笑 | 好像随时都要笑出来 | 笑眯眯地等着
- 很严厉，不爱笑 ~misread
- 眼睛不好 ~face
?2 老师“也不急”，“笑眯眯地等着”，这样写有什么作用？ | What does her calm waiting do?
≈ 写出她有耐心，也正好和她讲的“慢”字相合 | 她也不急 | 心里不着急，才能读出味道来
- 说明她不会讲课，上课的时候只会站在讲台上等着学生 ~misread
- 说明她在生学生的气 ~opposite
?2 “小凯红着脸坐下，嘴角却悄悄翘了起来”写出了小凯怎样的心情？ | What does Xiaokai's blush and smile show?
≈ 有点害羞，心里却很高兴 | 小凯红着脸坐下，嘴角却悄悄翘了起来 | 说得好
- 很难过 ~misread
- 很生气，觉得被大家笑话了 ~misread

# 台风过境
傍晚，天黑得像锅底。风先是一阵一阵地吹，后来就不停了，呜呜地吼着，像一群野兽在楼外打转。
楼下的大榕树被吹得东倒西歪，枝条一会儿甩向左，一会儿甩向右。一块广告牌“哐当”一声砸在马路上，滑出去好远。雨不是落下来的，是横着扫过来的，打在窗玻璃上噼噼啪啪，好像有人在外面拼命地敲。
妈妈把窗户关紧，又用胶带在玻璃上贴了一个大大的“米”字。爸爸打着手电，一趟趟地检查阳台的门。我抱着小狗缩在沙发上，大气都不敢出。
半夜，风小了。我迷迷糊糊地听见，楼道里有人在说话。爸爸说，是物业的叔叔们冒着雨，在清理堵住的下水道。
?1 第一段主要是什么描写？ | What kind of description is the first paragraph?
≈ 环境描写：写天色和风 | 天黑得像锅底
% 第一段写天色和风声，是人物所处的天气和环境，这是环境描写。 | The first paragraph gives the dark sky and the wind, the weather the people are in: that is describing the setting.
- 外貌描写：写人物的样子 ~nolooks
- 语言描写 ~nospeech
?1 “妈妈把窗户关紧，又用胶带在玻璃上贴了一个大大的‘米’字”是什么描写？ | What kind of description is Mother's taping the glass?
≈ 动作描写 | 妈妈把窗户关紧
% “关紧”“贴了”是妈妈做的事，这是动作描写。 | “关紧” and “贴了” are what Mother does: that is describing action.
- 心理描写 ~nothought
- 环境描写 ~nosetting
?1 “雨不是落下来的，是横着扫过来的”写出了雨的什么特点？ | What does “the rain swept sideways” show of the rain?
≈ 风急雨猛 | 雨不是落下来的，是横着扫过来的 | 好像有人在外面拼命地敲
- 雨下得很小 ~opposite
- 雨很快就停了 ~unsaid
?2 第二段的环境描写有什么作用？ | What does the second paragraph do?
≈ 写出台风的猛烈，营造紧张可怕的气氛 | 一块广告牌“哐当”一声砸在马路上 | 楼下的大榕树被吹得东倒西歪 | 我抱着小狗缩在沙发上，大气都不敢出
- 说明窗外的榕树长得很高大，台风也吹不倒它 ~role
- 写出台风天的美丽 ~misread
?2 “我抱着小狗缩在沙发上，大气都不敢出”表现了什么？ | What does huddling on the sofa show?
≈ 我很害怕 | 大气都不敢出 | 像一群野兽在楼外打转
- 我在和小狗玩 ~misread
- 我感冒了 ~unsaid
?2 结尾写物业的叔叔们冒雨清理下水道，有什么作用？ | What does the end, the workers in the rain, do?
≈ 在可怕的台风夜里写出人们的担当，让文章有了暖意 | 是物业的叔叔们冒着雨，在清理堵住的下水道 | 我抱着小狗缩在沙发上
- 说明台风已经完全过去了，天也晴了，大家都出来干活了 ~unsaid
- 说明下水道的质量不好 ~role

# 学骑车
爸爸扶着车后座，说：“别怕，我在后面扶着呢。”
我握紧车把，两只脚踩上脚蹬，车子一歪一扭地往前走。我心里直打鼓：“要是摔下来，膝盖肯定要破。”眼睛只敢盯着前面一米的地面。
“往前看，别看地！”爸爸在后面喊。
我抬起头，使劲蹬了两下，风从耳边呼呼地吹过。路两边的梧桐树一棵一棵往后退，我越骑越快，心里一下子敞亮了：“我会骑了！”
我得意地回头一看，爸爸站在二十多米外，正冲我挥手。原来他早就松手了。
我一慌，车把一歪，“扑通”一声连人带车倒在了草地上。爸爸跑过来，我却躺在草地上哈哈大笑起来。
?1 “要是摔下来，膝盖肯定要破”是什么描写？ | What kind of description is “if I fall, I'll cut my knee”?
≈ 心理描写 | 要是摔下来，膝盖肯定要破
% 前面有“我心里直打鼓”，这句是我心里想的，不是说出来的，这是心理描写。 | It follows “我心里直打鼓”: it is what I think, not what I say, and that is describing thought.
- 语言描写 ~nospeech
- 动作描写 ~noaction
?1 “往前看，别看地！”是什么描写？ | What kind of description is “Look ahead!”?
≈ 语言描写：爸爸说的话 | 往前看，别看地
% 这是爸爸在后面喊出来的话，这是语言描写。 | These are the words Father shouts from behind: that is describing speech.
- 心理描写：写我心里的想法 ~nothought
- 外貌描写 ~nolooks
?1 “路两边的梧桐树一棵一棵往后退”写的是什么？ | What does “the plane trees fell back one by one” give?
≈ 我骑快了以后看到的景物 | 路两边的梧桐树一棵一棵往后退 | 我越骑越快
- 路两边的梧桐树真的在往后走 ~face
- 爸爸在往后退 ~who
?2 “眼睛只敢盯着前面一米的地面”表现了什么？ | What does staring at the ground a metre ahead show?
≈ 刚学骑车时的紧张和害怕 | 眼睛只敢盯着前面一米的地面 | 我心里直打鼓
- 地上掉了东西，我在低头找 ~unsaid
- 我很自信 ~misread
?2 “心里一下子敞亮了”写出了我怎样的心情？ | What does “my heart cleared at once” show?
≈ 学会骑车的兴奋和得意 | 心里一下子敞亮了 | 我会骑了
- 天一下子变亮了，太阳出来了 ~face
- 很害怕 ~misread
?2 摔倒了，我为什么还“哈哈大笑起来”？ | Why did I laugh after falling?
≈ 我已经学会了骑车，摔一跤也挡不住心里的高兴 | 我却躺在草地上哈哈大笑起来 | 原来他早就松手了 | 我会骑了
- 我在笑话爸爸 ~who
- 我摔得一点也不疼，所以觉得很好玩，就哈哈大笑起来了 ~unsaid

# 后台
演出还有十分钟开始，后台乱成了一团。
化妆台前，小美闭着眼睛，任妈妈往她脸上扑粉，眉头却皱成了一个小疙瘩。演“老树”的阿明套着一身棕色的衣服，在角落里一圈一圈地走，嘴里念念有词，背的是他唯一的一句台词。
“我的帽子呢？我的帽子呢？”演小兔的佳佳急得快哭了，把道具箱翻了个底朝天。
王老师从门外走进来，拍了拍手。后台一下子静了。她没有说话，只是挨个儿帮大家整了整衣领，最后蹲下来，把一顶白色的兔耳朵帽子戴在佳佳头上——原来帽子早就被她拿去缝好了松掉的耳朵。
“去吧，”王老师站起来，笑着说，“台下的人，都是来看你们开心的。”
大幕拉开，灯光亮起，我们一个跟着一个走上了舞台。
?1 “眉头却皱成了一个小疙瘩”写的是小美的什么？ | What of Xiaomei does the knotted brow give?
≈ 神态 | 眉头却皱成了一个小疙瘩
% 皱起的眉头是人物脸上的神情，写的是神态，属于外貌描写。 | A knotted brow is a look on the face: it gives her expression, which belongs to describing appearance.
- 语言 ~nospeech
- 心理 ~nothought
?1 “我的帽子呢？我的帽子呢？”是什么描写？ | What kind of description is “Where's my hat?”
≈ 语言描写 | 我的帽子呢？我的帽子呢？
% 这是佳佳急得说出来的话，这是语言描写。 | These are the words Jiajia cries out in her hurry: that is describing speech.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “后台乱成了一团”之后，作者是怎样写出“乱”的？ | How is the disorder shown?
≈ 写几个人各自忙乱的样子：化妆、背台词、找帽子 | 后台乱成了一团 | 化妆台前，小美闭着眼睛 | 在角落里一圈一圈地走 | 把道具箱翻了个底朝天
- 只写王老师一个人在后台走来走去，帮大家整理东西 ~who
- 写台下观众的样子 ~unsaid
?2 阿明“在角落里一圈一圈地走，嘴里念念有词”表现了什么？ | What does A Ming's pacing and muttering show?
≈ 他很紧张，怕忘了台词 | 在角落里一圈一圈地走，嘴里念念有词 | 背的是他唯一的一句台词
- 他在锻炼身体，绕着圈走路 ~misread
- 他不想演老树 ~unsaid
?2 王老师进来后“没有说话”，只帮大家整衣领，这样写有什么作用？ | What does her silent care do?
≈ 用安静的动作稳住大家，写出她的细心和对学生的关爱 | 她没有说话，只是挨个儿帮大家整了整衣领 | 后台一下子静了 | 原来帽子早就被她拿去缝好了松掉的耳朵
- 说明王老师在生大家的气，所以一句话也不说，只是低头整衣领 ~misread
- 说明王老师不会说话 ~face
?2 结尾“我们一个跟着一个走上了舞台”说明了什么？ | What does the last line show?
≈ 大家已经不慌了，安心地上台演出 | 我们一个跟着一个走上了舞台 | 台下的人，都是来看你们开心的
- 演出被临时取消了，大家只好排着队走了 ~opposite
- 只有我一个人上了台 ~opposite

# 菜市场的鱼摊
清早的菜市场，地上湿漉漉的，到处是吆喝声。最里面有一个鱼摊，摊主是个四十来岁的大婶。
她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红。有人来买鱼，她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔，刀背一拍，三下两下就刮干净了鳞。
“姑娘，这条鱼三斤二两，算你三斤，拿回去炖汤，鲜着呢！”她一边说，一边把鱼装进袋子，又顺手塞了一把葱进去。
我站在旁边看着，心想：这么冷的天，她天不亮就来了吧？她的手泡在冰水里，一定很疼。可她脸上一直带着笑。
?1 “清早的菜市场，地上湿漉漉的，到处是吆喝声”用了什么描写方法？ | What way of describing is “清早的菜市场，地上湿漉漉的，到处是吆喝声”?
≈ 环境描写 | 清早的菜市场，地上湿漉漉的，到处是吆喝声
% “清早的菜市场，地上湿漉漉的，到处是吆喝声”写的是天气、景物这些人物所在的环境，这是环境描写。 | “清早的菜市场，地上湿漉漉的，到处是吆喝声” gives the weather and scene around the people: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?1 “她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红”用了什么描写方法？ | What way of describing is “她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红”?
≈ 外貌描写 | 她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红
% “她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红”写的是人物的样子和穿着，这是外貌描写。 | “她系着一条黑色的胶皮围裙，袖子挽得高高的，两只手冻得通红” gives how a person looks and dresses: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔”用了什么描写方法？ | What way of describing is “她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔”?
≈ 动作描写 | 她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔
% “她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔”写的是人物一连串的动作，这是动作描写。 | “她伸手往水盆里一捞，抓出一条活蹦乱跳的鲤鱼，往案板上一摔” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?2 “算你三斤”“又顺手塞了一把葱进去”表现了大婶怎样的性格？ | What do the rounding down and the onions show?
≈ 爽快、厚道，愿意让顾客占点便宜 | 这条鱼三斤二两，算你三斤 | 又顺手塞了一把葱进去
- 大婶算错了账 ~misread
- 大婶想把葱卖掉 ~misread
?2 最后一段用了什么描写，有什么作用？ | What closes the piece, and to what end?
≈ 心理描写，写出我对大婶辛苦的体会和敬佩 | 心想：这么冷的天，她天不亮就来了吧 | 可她脸上一直带着笑
% “心想”后面是我心里想的话，是心理描写。我想到她天不亮就来、手泡在冰水里很疼，可她一直笑着，写出了我对她的敬佩。 | What follows 心想 is my thought; I picture her hardship, yet she smiles: admiration.
- 外貌描写，写出大婶长得好看 ~face
- 环境描写，写出菜市场很热闹 ~role
?2 开头的环境描写有什么作用？ | What does the opening setting do?
≈ 交代地点和时间，写出菜市场又湿又冷又热闹，为写大婶做铺垫 | 清早的菜市场，地上湿漉漉的，到处是吆喝声 | 两只手冻得通红
- 和大婶没有关系 ~role
- 说明菜市场很干净 ~opposite

# 最后一班公交车
晚上十点，公交站台上只剩下我一个人。风很冷，路灯昏黄，街上空荡荡的。
远处亮起两盏车灯，是最后一班公交车。车门打开，司机是个头发花白的师傅，戴着一副旧眼镜。我投了币，他冲我点点头：“坐稳了，丫头。”
车上只有我和一位抱着孩子的阿姨。到了一个站，阿姨下车时，师傅特意等她走到路灯下，才慢慢关上车门。
快到我家那一站时，我发现手机没电了，心里一下子慌了：这么晚，路上那么黑，我怎么回家？师傅好像看出了我的心思，把车停在离我家最近的路口，打开车头的大灯，照着那条小路，直到我走进了楼门。
?1 “风很冷，路灯昏黄，街上空荡荡的”用了什么描写方法？ | What way of describing is “风很冷，路灯昏黄，街上空荡荡的”?
≈ 环境描写 | 风很冷，路灯昏黄，街上空荡荡的
% “风很冷，路灯昏黄，街上空荡荡的”写的是天气、景物这些人物所在的环境，这是环境描写。 | “风很冷，路灯昏黄，街上空荡荡的” gives the weather and scene around the people: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?1 “坐稳了，丫头”用了什么描写方法？ | What way of describing is “坐稳了，丫头”?
≈ 语言描写 | 坐稳了，丫头
% “坐稳了，丫头”写的是人物说的话，这是语言描写。 | “坐稳了，丫头” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?1 “这么晚，路上那么黑，我怎么回家”用了什么描写方法？ | What way of describing is “这么晚，路上那么黑，我怎么回家”?
≈ 心理描写 | 这么晚，路上那么黑，我怎么回家
% “这么晚，路上那么黑，我怎么回家”写的是人物心里想的，这是心理描写。 | “这么晚，路上那么黑，我怎么回家” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?2 “师傅特意等她走到路灯下，才慢慢关上车门”表现了什么？ | What does his waiting show?
≈ 师傅细心，关心乘客的安全 | 师傅特意等她走到路灯下，才慢慢关上车门
% 阿姨抱着孩子，天又黑。师傅“特意”等她走到亮的地方，才关门开车，可见他细心，替乘客的安全着想。 | He waits on purpose till she reaches the light: careful of her safety.
- 师傅想多停一会儿休息 ~misread
- 车门坏了 ~unsaid
?2 文章开头写站台上的冷和空，有什么作用？ | Why open on the cold, empty stop?
≈ 写出夜深人少，衬托我的孤单和后面师傅带来的温暖 | 公交站台上只剩下我一个人 | 风很冷，路灯昏黄，街上空荡荡的 | 打开车头的大灯，照着那条小路
- 说明那天下雪了 ~unsaid
- 和后面的故事没有关系 ~role
?2 结尾师傅打开大灯照着小路，作者为什么不写他说了什么？ | Why does the driver say nothing at the end?
≈ 用动作写出师傅默默的关心，不用说话也能让人感到温暖 | 师傅好像看出了我的心思 | 打开车头的大灯，照着那条小路，直到我走进了楼门
% 师傅看出我害怕，一句话没说，只是把车停近一点、打开大灯照着我回家。用动作来写，更能看出他默默的关心。 | He says nothing, only parks close and lights the way: quiet care shown through action.
- 师傅不会说话 ~face
- 师傅不想理我 ~opposite

# 起跑线上
发令枪响之前，操场上一下子安静了。我蹲在起跑线上，双手撑地，手心里全是汗。
我偷偷看了一眼旁边的跑道，三班的李明正低着头，嘴里念念有词。他去年得过第一名。我的心“怦怦”直跳：我能跑过他吗？要是第一圈就落后了怎么办？
“砰！”枪响了。我像弹簧一样弹了出去。风在耳边呼呼地响，我只听得见自己的喘气声。最后五十米，我的腿像灌了铅，可我听见同学们在喊我的名字，就咬紧牙关，往前一扑——
冲过终点的那一刻，我摔倒在跑道上。抬头一看，李明站在我身边，伸出手说：“跑得真快，第二名！”
?1 “我的心“怦怦”直跳：我能跑过他吗”用了什么描写方法？ | What way of describing is “我的心“怦怦”直跳：我能跑过他吗”?
≈ 心理描写 | 我的心“怦怦”直跳：我能跑过他吗
% “我的心“怦怦”直跳：我能跑过他吗”写的是人物心里想的，这是心理描写。 | “我的心“怦怦”直跳：我能跑过他吗” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?1 “我蹲在起跑线上，双手撑地，手心里全是汗”用了什么描写方法？ | What way of describing is “我蹲在起跑线上，双手撑地，手心里全是汗”?
≈ 动作描写 | 我蹲在起跑线上，双手撑地，手心里全是汗
% “我蹲在起跑线上，双手撑地，手心里全是汗”写的是人物一连串的动作，这是动作描写。 | “我蹲在起跑线上，双手撑地，手心里全是汗” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “跑得真快，第二名”用了什么描写方法？ | What way of describing is “跑得真快，第二名”?
≈ 语言描写 | 跑得真快，第二名
% “跑得真快，第二名”写的是人物说的话，这是语言描写。 | “跑得真快，第二名” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?2 开头“操场上一下子安静了”有什么作用？ | What does the sudden hush do?
≈ 写出比赛前紧张的气氛 | 发令枪响之前，操场上一下子安静了 | 手心里全是汗
- 说明操场上没有人 ~misread
- 说明比赛取消了 ~unsaid
?2 “我的腿像灌了铅”是什么意思？ | What does "legs filled with lead" mean?
≈ 腿很重，跑不动了 | 最后五十米，我的腿像灌了铅 | 咬紧牙关
- 腿里真的灌进了铅 ~literal
- 我的腿受伤了 ~misread
?2 李明伸手拉我，说“跑得真快”，表现了他怎样的品质？ | What does Li Ming's gesture show?
≈ 有风度，能真心为对手高兴 | 李明站在我身边，伸出手说：“跑得真快，第二名！”
% 李明是我的对手，比赛完了，他不但伸手扶我，还夸我跑得快，可见他输赢都看得开，真心为对手高兴。 | A rival who helps me up and praises me: good grace in the race.
- 李明在笑话我 ~opposite
- 李明想让我把第一名让给他 ~unsaid

# 雨后的山村
一场大雨过后，太阳从云缝里钻了出来。整个山村像刚洗过一样，干干净净的。
远处的山更绿了，一层一层的，山腰上飘着一条白白的云带。村口的小河涨满了水，哗哗地流着，河边的柳树垂下长长的枝条，叶子上的水珠一闪一闪的，像挂满了小星星。
田埂上，几只鸭子摇摇摆摆地走着，“嘎嘎”地叫个不停。一个小男孩光着脚，踩着水坑跑过来，溅起一朵朵水花，他的奶奶在后面喊：“慢点跑，别摔着！”
屋顶上，炊烟慢慢升起来了。空气里有泥土的香味，也有饭菜的香味。
?1 “远处的山更绿了，一层一层的，山腰上飘着一条白白的云带”用了什么描写方法？ | What way of describing is “远处的山更绿了，一层一层的，山腰上飘着一条白白的云带”?
≈ 环境描写 | 远处的山更绿了，一层一层的，山腰上飘着一条白白的云带
% “远处的山更绿了，一层一层的，山腰上飘着一条白白的云带”写的是天气、景物这些人物所在的环境，这是环境描写。 | “远处的山更绿了，一层一层的，山腰上飘着一条白白的云带” gives the weather and scene around the people: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?1 “慢点跑，别摔着”用了什么描写方法？ | What way of describing is “慢点跑，别摔着”?
≈ 语言描写 | 慢点跑，别摔着
% “慢点跑，别摔着”写的是人物说的话，这是语言描写。 | “慢点跑，别摔着” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?1 “一个小男孩光着脚，踩着水坑跑过来”用了什么描写方法？ | What way of describing is “一个小男孩光着脚，踩着水坑跑过来”?
≈ 动作描写 | 一个小男孩光着脚，踩着水坑跑过来
% “一个小男孩光着脚，踩着水坑跑过来”写的是人物一连串的动作，这是动作描写。 | “一个小男孩光着脚，踩着水坑跑过来” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?2 “整个山村像刚洗过一样”写出了山村什么特点？ | What does "as if just washed" show?
≈ 雨后的山村十分干净、清新 | 整个山村像刚洗过一样，干干净净的 | 远处的山更绿了
- 村里人刚刚洗过衣服 ~literal
- 山村又旧又脏 ~opposite
?2 第二段写景的顺序是怎样的？ | In what order does paragraph two look?
≈ 由远到近，先写远处的山，再写村口的小河和柳树 | 远处的山更绿了 | 村口的小河涨满了水
% 第二段先写“远处的山”，再写“村口的小河”和河边的柳树，是从远处写到近处。 | First the far hills, then the river and willows at the village edge: far to near.
- 由近到远 ~opposite
- 由上到下 ~misread
?2 最后一段写“泥土的香味”和“饭菜的香味”，是从什么感觉来写的？有什么作用？ | Which sense closes it, and why?
≈ 从嗅觉来写，写出山村的宁静和生活的温暖 | 空气里有泥土的香味，也有饭菜的香味 | 炊烟慢慢升起来了
% 香味是闻到的，是嗅觉。泥土的香是雨后的山村，饭菜的香是人家的生活，写出了山村宁静又温暖。 | Scent is smell: rain-washed earth and cooking, calm and homely.
- 从听觉来写 ~sense
- 从视觉来写 ~sense

# 黄老师的红笔
我们的语文老师姓黄，五十多岁，个子不高，头发有些白了。她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔。
那支红笔我们都很熟悉。作文本发下来，常常是满满的红字：哪个字写错了，她就圈出来；哪句话写得好，她就在下面画一条波浪线，旁边写上“好！”有一次，我的作文后面写着一大段话，最后一句是：“你的文字里有光，坚持写下去。”
我拿着本子，看了一遍又一遍。我想：原来老师这么认真地读了我的作文。
后来我才知道，黄老师每天晚上要改一百多本作文，常常改到半夜。那支红笔，不知道换了多少支笔芯。
?1 “她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔”用了什么描写方法？ | What way of describing is “她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔”?
≈ 外貌描写 | 她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔
% “她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔”写的是人物的样子和穿着，这是外貌描写。 | “她上课时总是穿一件洗得发白的蓝外套，口袋里插着一支红笔” gives how a person looks and dresses: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “你的文字里有光，坚持写下去”用了什么描写方法？ | What way of describing is “你的文字里有光，坚持写下去”?
≈ 语言描写 | 你的文字里有光，坚持写下去
% “你的文字里有光，坚持写下去”写的是人物说的话，这是语言描写。 | “你的文字里有光，坚持写下去” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?1 “原来老师这么认真地读了我的作文”用了什么描写方法？ | What way of describing is “原来老师这么认真地读了我的作文”?
≈ 心理描写 | 原来老师这么认真地读了我的作文
% “原来老师这么认真地读了我的作文”写的是人物心里想的，这是心理描写。 | “原来老师这么认真地读了我的作文” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?2 “你的文字里有光”是什么意思？ | What does "light in your words" mean?
≈ 我的作文写得好，有打动人的地方 | 你的文字里有光，坚持写下去 | 我拿着本子，看了一遍又一遍
- 作文本上真的会发光 ~literal
- 我用了发光的笔写字 ~literal
?2 “那支红笔，不知道换了多少支笔芯”表现了什么？ | What do the many refills show?
≈ 黄老师改作文非常辛苦、认真，时间很长 | 那支红笔，不知道换了多少支笔芯 | 每天晚上要改一百多本作文，常常改到半夜
- 红笔很容易坏 ~misread
- 老师喜欢买笔芯 ~unsaid
?2 本文为什么用“黄老师的红笔”做题目？ | Why title it after the red pen?
≈ 红笔是线索，通过它写出黄老师认真、关爱学生 | 口袋里插着一支红笔 | 那支红笔我们都很熟悉 | 那支红笔，不知道换了多少支笔芯
% 文章从老师口袋里的红笔写起，写红笔批改作文，最后写红笔换了很多笔芯，都在写老师的认真和对学生的爱。红笔是全文的线索。 | The pen runs through the piece and carries her care.
- 因为红笔很贵 ~unsaid
- 因为作者最喜欢红色 ~unsaid

# 爷爷的苹果园
秋天到了，爷爷的果园变成了一个热闹的世界。
苹果树上挂满了苹果，红的像火，黄的像金，压得树枝都弯下了腰。梨树上的梨又大又黄，风一吹，一个个摇来摇去，好像在向我们招手。空气里飘着甜甜的果香，蜜蜂和蝴蝶在树间飞来飞去。
爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来，放进挂在胸前的布袋里。“摘苹果要轻，不然碰伤了，就放不久了。”他回头对我说。
我捧着一个大苹果，咬了一口，又脆又甜，汁水流到了下巴上。爷爷看着我，脸上的皱纹都笑开了。
?1 “爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来”用了什么描写方法？ | What way of describing is “爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来”?
≈ 动作描写 | 爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来
% “爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来”写的是人物一连串的动作，这是动作描写。 | “爷爷搬来梯子，爬到树上，一手扶着树枝，一手轻轻地把苹果摘下来” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “摘苹果要轻，不然碰伤了，就放不久了”用了什么描写方法？ | What way of describing is “摘苹果要轻，不然碰伤了，就放不久了”?
≈ 语言描写 | 摘苹果要轻，不然碰伤了，就放不久了
% “摘苹果要轻，不然碰伤了，就放不久了”写的是人物说的话，这是语言描写。 | “摘苹果要轻，不然碰伤了，就放不久了” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?1 “梨树上的梨又大又黄，风一吹，一个个摇来摇去”用了什么描写方法？ | What way of describing is “梨树上的梨又大又黄，风一吹，一个个摇来摇去”?
≈ 环境描写 | 梨树上的梨又大又黄，风一吹，一个个摇来摇去
% “梨树上的梨又大又黄，风一吹，一个个摇来摇去”写的是天气、景物这些人物所在的环境，这是环境描写。 | “梨树上的梨又大又黄，风一吹，一个个摇来摇去” gives the weather and scene around the people: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?2 “压得树枝都弯下了腰”写出了什么？ | What does the bending show?
≈ 苹果结得又多又大 | 苹果树上挂满了苹果 | 压得树枝都弯下了腰
% 树枝被压弯了，说明树上的苹果又多又重。用“弯下了腰”把树枝写得像人一样，写出了丰收的样子。 | Branches bowed like people under so much fruit: a rich harvest.
- 树枝生病了 ~misread
- 有人把树枝压弯了 ~literal
?2 第二段从哪些感觉写果园？ | Which senses does paragraph two use?
≈ 视觉和嗅觉 | 红的像火，黄的像金 | 空气里飘着甜甜的果香
% “红的像火，黄的像金”是眼睛看到的，是视觉；“甜甜的果香”是闻到的，是嗅觉。 | Red and gold are seen; the sweet scent is smelled.
- 只有听觉 ~sense
- 只有触觉 ~sense
?2 爷爷说“摘苹果要轻”，表现了他什么特点？ | What does his warning show?
≈ 爷爷有经验，爱惜自己种的果子 | 摘苹果要轻，不然碰伤了，就放不久了 | 一手轻轻地把苹果摘下来
- 爷爷怕把我吵醒 ~misread
- 爷爷不想摘苹果 ~opposite

# 食堂门口的队伍
学校食堂门口排着长长的队。中午十二点，太阳很晒，大家都饿了。
站在我前面的是一个一年级的小男孩，个子小小的，背着一个比他还宽的书包，手里攥着饭卡。他踮起脚往前看，又回过头来看看后面，好像怕队伍不动了。
这时，一个高年级的同学走过来，看了看长长的队，直接站到了最前面。小男孩张了张嘴，想说什么，又低下了头。
我心里很不舒服：凭什么他可以插队？我正想说话，排在前面的一个女同学已经开口了：“同学，大家都在排队，请你到后面去。”高个子同学脸一红，一声不吭地走到了队尾。小男孩抬起头，偷偷地笑了。
?1 “他踮起脚往前看，又回过头来看看后面”用了什么描写方法？ | What way of describing is “他踮起脚往前看，又回过头来看看后面”?
≈ 动作描写 | 他踮起脚往前看，又回过头来看看后面
% “他踮起脚往前看，又回过头来看看后面”写的是人物一连串的动作，这是动作描写。 | “他踮起脚往前看，又回过头来看看后面” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “凭什么他可以插队”用了什么描写方法？ | What way of describing is “凭什么他可以插队”?
≈ 心理描写 | 凭什么他可以插队
% “凭什么他可以插队”写的是人物心里想的，这是心理描写。 | “凭什么他可以插队” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?1 “同学，大家都在排队，请你到后面去”用了什么描写方法？ | What way of describing is “同学，大家都在排队，请你到后面去”?
≈ 语言描写 | 同学，大家都在排队，请你到后面去
% “同学，大家都在排队，请你到后面去”写的是人物说的话，这是语言描写。 | “同学，大家都在排队，请你到后面去” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?2 “小男孩张了张嘴，想说什么，又低下了头”表现了他怎样的心情？ | What does his half-spoken protest show?
≈ 他觉得不公平，可又不敢说 | 小男孩张了张嘴，想说什么，又低下了头 | 直接站到了最前面
- 他很饿，想吃饭 ~misread
- 他认识高年级的同学 ~unsaid
?2 女同学的话有什么特点？ | What marks the girl's words?
≈ 有礼貌又坚定，让人听了不好意思不改 | 同学，大家都在排队，请你到后面去 | 高个子同学脸一红，一声不吭地走到了队尾
% 她先叫“同学”，说了一个“请”字，很有礼貌；可她讲的道理很清楚，“大家都在排队”，高个子同学听了就脸红地走了。 | "Classmate", "please", and a plain reason: polite but firm, and it works.
- 很凶，像在吵架 ~opposite
- 声音很小，没有人听见 ~opposite
?2 结尾“小男孩抬起头，偷偷地笑了”有什么作用？ | Why end on the boy's smile?
≈ 和前面他低下头相照应，写出他的高兴，也表现了公平得到了维护 | 小男孩抬起头，偷偷地笑了 | 又低下了头
% 前面他“低下了头”，现在“抬起头”笑了，一低一抬，前后照应。他高兴，是因为插队的人回到了后面。 | Head bowed then raised: the echo shows his relief that fairness held.
- 他在笑那个女同学 ~misread
- 他终于吃到了饭 ~unsaid

# 风雪里的药
那天夜里，雪下得很大。弟弟突然发起了高烧，家里的退烧药却吃完了。
爸爸出差不在家，妈妈急得在屋里走来走去，一会儿摸摸弟弟的头，一会儿看看窗外。她说：“我去药店，你在家看着弟弟。”说完，她裹上围巾，拿起手电筒就出了门。
我坐在弟弟床边，听着窗外的风“呜呜”地叫，心里七上八下：药店那么远，路那么滑，妈妈会不会摔倒？时间过得特别慢，我一次又一次地看墙上的钟。
过了一个多小时，门开了。妈妈满身是雪，眉毛上结了一层白霜，手里紧紧握着一盒药。她顾不上拍掉身上的雪，先跑到床边，倒了一杯温水。
?1 “一会儿摸摸弟弟的头，一会儿看看窗外”用了什么描写方法？ | What way of describing is “一会儿摸摸弟弟的头，一会儿看看窗外”?
≈ 动作描写 | 一会儿摸摸弟弟的头，一会儿看看窗外
% “一会儿摸摸弟弟的头，一会儿看看窗外”写的是人物一连串的动作，这是动作描写。 | “一会儿摸摸弟弟的头，一会儿看看窗外” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?1 “药店那么远，路那么滑，妈妈会不会摔倒”用了什么描写方法？ | What way of describing is “药店那么远，路那么滑，妈妈会不会摔倒”?
≈ 心理描写 | 药店那么远，路那么滑，妈妈会不会摔倒
% “药店那么远，路那么滑，妈妈会不会摔倒”写的是人物心里想的，这是心理描写。 | “药店那么远，路那么滑，妈妈会不会摔倒” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?1 “妈妈满身是雪，眉毛上结了一层白霜”用了什么描写方法？ | What way of describing is “妈妈满身是雪，眉毛上结了一层白霜”?
≈ 外貌描写 | 妈妈满身是雪，眉毛上结了一层白霜
% “妈妈满身是雪，眉毛上结了一层白霜”写的是人物的样子和穿着，这是外貌描写。 | “妈妈满身是雪，眉毛上结了一层白霜” gives how a person looks and dresses: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?2 文中写窗外的风“呜呜”地叫，有什么作用？ | What does the howling wind do?
≈ 写出夜里风雪很大，衬托我的担心 | 听着窗外的风“呜呜”地叫，心里七上八下 | 那天夜里，雪下得很大
- 说明风在哭 ~literal
- 说明弟弟在哭 ~misread
?2 “我一次又一次地看墙上的钟”表现了什么？ | What does watching the clock show?
≈ 我非常着急，盼着妈妈快回来 | 时间过得特别慢，我一次又一次地看墙上的钟 | 妈妈会不会摔倒
- 墙上的钟坏了 ~unsaid
- 我想知道几点睡觉 ~misread
?2 “她顾不上拍掉身上的雪，先跑到床边”表现了妈妈的什么？ | What does she do first, and why?
≈ 妈妈心里只想着生病的弟弟，顾不上自己 | 她顾不上拍掉身上的雪，先跑到床边，倒了一杯温水
% 妈妈刚从风雪里回来，身上全是雪，她却顾不上拍，先跑去给弟弟倒水，可见她心里只有弟弟。 | Snow-covered, she sees to the boy first: all her thought is for him.
- 妈妈不怕冷 ~misread
- 妈妈自己口渴了 ~misread

# 黄昏的码头
太阳快落山了，江面上铺满了金色的光。码头上停着几条渔船，船身随着江水轻轻地晃。
一位老渔民坐在船头补网。他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧。他把网摊在膝盖上，左手捏着网眼，右手的梭子上下穿动，又快又稳。
他的小孙女蹲在旁边，拿着一根小树枝在地上画鱼。“爷爷，明天能捉到大鱼吗？”“能，明天给你捉一条最大的。”老渔民头也不抬，嘴角却笑了。
天渐渐暗下来，江上亮起了点点灯火。老渔民收好网，牵着小孙女的手，慢慢地往家走。
?1 “太阳快落山了，江面上铺满了金色的光”用了什么描写方法？ | What way of describing is “太阳快落山了，江面上铺满了金色的光”?
≈ 环境描写 | 太阳快落山了，江面上铺满了金色的光
% “太阳快落山了，江面上铺满了金色的光”写的是天气、景物这些人物所在的环境，这是环境描写。 | “太阳快落山了，江面上铺满了金色的光” gives the weather and scene around the people: that is describing the setting.
- 动作描写 ~noaction
- 外貌描写 ~nolooks
?1 “他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧”用了什么描写方法？ | What way of describing is “他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧”?
≈ 外貌描写 | 他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧
% “他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧”写的是人物的样子和穿着，这是外貌描写。 | “他黑黑瘦瘦的，脸上的皱纹又深又密，一双大手满是老茧” gives how a person looks and dresses: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “左手捏着网眼，右手的梭子上下穿动，又快又稳”用了什么描写方法？ | What way of describing is “左手捏着网眼，右手的梭子上下穿动，又快又稳”?
≈ 动作描写 | 左手捏着网眼，右手的梭子上下穿动，又快又稳
% “左手捏着网眼，右手的梭子上下穿动，又快又稳”写的是人物一连串的动作，这是动作描写。 | “左手捏着网眼，右手的梭子上下穿动，又快又稳” gives a run of a person's movements: that is describing action.
- 外貌描写 ~nolooks
- 环境描写 ~nosetting
?2 “一双大手满是老茧”说明了什么？ | What do the calloused hands tell?
≈ 老渔民一辈子辛苦劳动 | 一双大手满是老茧 | 右手的梭子上下穿动，又快又稳
- 老渔民的手受伤了 ~misread
- 老渔民刚学会补网 ~opposite
?2 “头也不抬，嘴角却笑了”表现了老渔民怎样的心情？ | What does the hidden smile show?
≈ 一边专心补网，一边因为孙女的话心里高兴 | 老渔民头也不抬，嘴角却笑了 | 明天给你捉一条最大的
- 他不想理孙女 ~opposite
- 他在笑孙女画得不好 ~misread
?2 开头和结尾的景物描写有什么作用？ | What do the opening and closing scenes do?
≈ 写出从黄昏到天黑的时间变化，营造宁静、温暖的气氛 | 太阳快落山了 | 天渐渐暗下来，江上亮起了点点灯火
% 开头写太阳快落山，结尾写天暗下来、亮起灯火，写出了时间的变化；金色的江面和点点灯火，让码头显得宁静、温暖。 | Sunset to lamplight marks the passing hour and sets a calm, warm mood.
- 说明江水很危险 ~role
- 和人物没有关系 ~role

# 新来的同学
开学第一天，班主任领进来一个女孩。她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋，站在讲台边，两只手不停地搓着衣角。
“大家好，我叫林小雨，从山里的学校转来。”她的声音很小，说完就低下了头。
她坐到了我旁边。上课时，她坐得笔直，眼睛一眨不眨地看着黑板。下课了，同学们都跑出去玩，她却一个人坐在座位上，翻着一本旧旧的字典。
我想：她一定很想家吧？在这里一个朋友也没有，会不会很孤单？我拿出一块巧克力，放到她面前：“我叫陈欣，以后我们就是同桌了。”她抬起头，看了我一会儿，终于笑了。
?1 “她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋”用了什么描写方法？ | What way of describing is “她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋”?
≈ 外貌描写 | 她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋
% “她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋”写的是人物的样子和穿着，这是外貌描写。 | “她瘦瘦的，扎着两根短短的辫子，穿着一双有点旧的白球鞋” gives how a person looks and dresses: that is describing appearance.
- 语言描写 ~nospeech
- 心理描写 ~nothought
?1 “她一定很想家吧”用了什么描写方法？ | What way of describing is “她一定很想家吧”?
≈ 心理描写 | 她一定很想家吧
% “她一定很想家吧”写的是人物心里想的，这是心理描写。 | “她一定很想家吧” gives what a person thinks and feels: that is describing thought.
- 语言描写 ~nospeech
- 外貌描写 ~nolooks
?1 “我叫陈欣，以后我们就是同桌了”用了什么描写方法？ | What way of describing is “我叫陈欣，以后我们就是同桌了”?
≈ 语言描写 | 我叫陈欣，以后我们就是同桌了
% “我叫陈欣，以后我们就是同桌了”写的是人物说的话，这是语言描写。 | “我叫陈欣，以后我们就是同桌了” gives what a person says: that is describing speech.
- 动作描写 ~noaction
- 心理描写 ~nothought
?2 “两只手不停地搓着衣角”表现了林小雨怎样的心情？ | What does twisting her hem show?
≈ 第一次来到新的班级，很紧张 | 两只手不停地搓着衣角 | 她的声音很小，说完就低下了头
- 她的衣服太脏了 ~misread
- 她很生气 ~opposite
?2 “坐得笔直，眼睛一眨不眨地看着黑板”写出了她什么特点？ | What does she show in class?
≈ 学习认真，很专心 | 她坐得笔直，眼睛一眨不眨地看着黑板 | 翻着一本旧旧的字典
- 她看不清黑板 ~misread
- 她不喜欢上课 ~opposite
?2 结尾“她抬起头，看了我一会儿，终于笑了”中的“终于”说明了什么？ | What does 终于 tell?
≈ 她一直很紧张、孤单，到这时才放松下来，感受到了友好 | 终于笑了 | 说完就低下了头 | 她却一个人坐在座位上
% 前面她搓衣角、低着头、一个人坐着，一直没有笑。“终于”说明她等了很久，到我主动和她交朋友时，她才放松下来。 | After all the hem-twisting and solitude she smiles at last: the friendliness has reached her.
- 她觉得巧克力很好吃 ~face
- 她早就想笑了，一直在忍着 ~unsaid
`;
