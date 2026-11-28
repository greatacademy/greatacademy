// The texts of the reading topics of grade 2 (docs/chinese-curriculum.md §18.9), written for this subject, the fables
// retold from old tales in the public domain. The format is that of parsePieces in topic-kit.ts: a
// question's wrong options carry the reason they are wrong.

/** FABLES are the fables of reading-2-fables, retold for the subject. */
export const FABLES = `
# 守株待兔
古时候，有个种田的人。一天，他正在田里干活，一只兔子飞快地跑过来，一头撞在树桩上，死了。他拿起兔子，高兴极了。从此，他不再种田，天天坐在树桩旁边，等着兔子再撞上来。可是，兔子再也没有来，他的田里长满了野草。
?1 兔子是怎么死的？ | How did the hare die?
= 撞在树桩上 | 一头撞在树桩上
- 被种田的人打死了 ~unsaid
- 跑累了 ~unsaid
?1 得到兔子以后，种田的人做了什么？ | What did the farmer do after he got the hare?
= 不再种田，天天等兔子 | 他不再种田，天天坐在树桩旁边
- 更加用心地种田 ~opposite
- 去山上找兔子 ~unsaid
?1 最后怎么样了？ | What happened in the end?
= 兔子没有再来，田里长满了野草 | 兔子再也没有来，他的田里长满了野草
- 他又拿到了很多兔子 ~opposite
- 田里的苗长得很好 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不能把碰巧遇到的事，当成天天都会有的事 | 兔子再也没有来 | 一头撞在树桩上，死了 | 天天坐在树桩旁边，等着兔子再撞上来
- 兔子跑得很快 ~detail
- 种田很累，要多休息 ~reversed
?2 种田的人错在哪里？ | Where did the farmer go wrong?
≈ 以为兔子还会撞上来，就不干活了 | 等着兔子再撞上来 | 他不再种田 | 他的田里长满了野草
- 他把兔子拿了回去 ~detail
- 他在田里干活 ~reversed
?2 种田的人应该怎么做？ | What should the farmer have done?
≈ 接着好好种田 | 从此，他不再种田 | 他的田里长满了野草
- 天天坐着等兔子 ~opposite
- 把树桩搬回家 ~never

# 拔苗助长
古时候有个人，他觉得田里的小苗长得太慢了。一天，他跑到田里，把小苗一棵一棵往上拔高了一点。回到家，他说：“今天累坏了，我帮小苗长高了！”他的儿子跑到田里一看，小苗都死了。
?1 这个人觉得小苗怎么样？ | What did the man think of his seedlings?
= 长得太慢了 | 田里的小苗长得太慢了
- 长得太快了 ~opposite
- 长得太多了 ~unsaid
?1 他是怎么“帮”小苗长高的？ | How did he "help" the seedlings grow?
= 把小苗一棵一棵往上拔 | 把小苗一棵一棵往上拔高了一点
- 给小苗浇水 ~unsaid
- 给小苗唱歌 ~unsaid
?1 最后小苗怎么样了？ | What became of the seedlings?
= 都死了 | 小苗都死了
- 长高了 ~opposite
- 被儿子拔走了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 做事不能太急，急了反而做坏 | 小苗都死了 | 他觉得田里的小苗长得太慢了 | 把小苗一棵一棵往上拔高了一点
- 小苗长得很慢 ~detail
- 种田要早早回家 ~never
?2 这个人错在哪里？ | Where did the man go wrong?
≈ 他想让小苗快快长高，就去拔它们 | 把小苗一棵一棵往上拔高了一点 | 他觉得田里的小苗长得太慢了 | 我帮小苗长高了
- 他回家太晚了 ~never
- 他告诉了儿子 ~detail
?2 小苗应该怎么长？ | How should the seedlings grow?
≈ 让它们自己慢慢长 | 他觉得田里的小苗长得太慢了 | 小苗都死了
- 每天拔高一点 ~opposite
- 一天就长大 ~reversed

# 亡羊补牢
从前，有个人养了很多羊。一天早上，他发现少了一只羊，原来羊圈破了一个洞，狼从洞里进来，把羊拉走了。邻居叫他快把洞补上，他说：“羊已经没了，还补洞干什么？”第二天，羊又少了一只。他这才明白过来，赶快把洞补好了。从此，他的羊再也没有少过。
?1 羊为什么少了一只？ | Why was a sheep missing?
= 狼从羊圈的洞里进来，把羊拉走了 | 狼从洞里进来，把羊拉走了
- 羊自己跑到山上去了 ~unsaid
- 邻居把羊牵走了 ~unsaid
?1 邻居叫他做什么？ | What did his neighbour tell him to do?
= 快把洞补上 | 邻居叫他快把洞补上
- 再去买一只羊 ~unsaid
- 去山上找狼 ~unsaid
?1 他把洞补好以后，怎么样了？ | What happened once he mended the hole?
= 羊再也没有少过 | 他的羊再也没有少过
- 羊又少了一只 ~other
- 狼天天都来 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 出了错，赶快改正，还来得及 | 他的羊再也没有少过 | 第二天，羊又少了一只 | 赶快把洞补好了
- 狼是很坏的动物 ~onepart
- 养羊一定会少羊 ~reversed
?2 他一开始错在哪里？ | Where did he go wrong at first?
≈ 羊没了，他觉得补洞也没用 | 羊已经没了，还补洞干什么 | 第二天，羊又少了一只
- 他养了很多羊 ~detail
- 他听了邻居的话 ~opposite
?2 他后来做对了什么？ | What did he do right later?
= 明白过来，赶快把洞补好 | 他这才明白过来 | 赶快把洞补好了
- 又养了更多的羊 ~unsaid
- 天天守着羊圈不睡觉 ~unsaid

# 刻舟求剑
古时候，有个楚国人坐船过江。船到江中间，他的剑掉进了水里。他马上在船边刻了一个记号，说：“我的剑是从这里掉下去的。”船停了，他从刻记号的地方跳下水去找剑，可是怎么也找不到。
?1 这个人的剑掉到了哪里？ | Where did his sword fall?
= 江水里 | 他的剑掉进了水里
- 船上 ~unsaid
- 江边 ~unsaid
?1 剑掉下去以后，他做了什么？ | What did he do when the sword fell?
= 在船边刻了一个记号 | 他马上在船边刻了一个记号
- 马上跳下水去找 ~unsaid
- 让船停下来 ~unsaid
?1 他找到剑了吗？ | Did he find his sword?
= 没有找到 | 可是怎么也找不到
- 找到了 ~opposite
- 别人帮他找到了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 事情变了，办法也要跟着变 | 可是怎么也找不到 | 船到江中间 | 他马上在船边刻了一个记号
- 坐船要小心 ~never
- 剑不要带在身边 ~never
?2 这个人为什么找不到剑？ | Why could he not find his sword?
≈ 船一直在走，剑没有跟着船走 | 船到江中间 | 船停了，他从刻记号的地方跳下水去找剑
- 他刻的记号不清楚 ~never
- 江水太冷了 ~unsaid
?2 他错在哪里？ | Where did he go wrong?
≈ 以为剑还在记号下面 | 我的剑是从这里掉下去的 | 船停了，他从刻记号的地方跳下水去找剑 | 可是怎么也找不到
- 他坐船过江 ~detail
- 他跳下了水 ~detail

# 狐假虎威
老虎在山里找吃的，捉住了一只狐狸。狐狸说：“我是天上派来管山里动物的，你敢吃我？不信，你跟在我后面走一走。”老虎跟着狐狸往前走。野兔、小羊看见了，都吓得跑开了。老虎以为大家怕的是狐狸，就放了它。其实，大家怕的是老虎。
?1 老虎捉住了谁？ | Whom did the tiger catch?
= 狐狸 | 捉住了一只狐狸
- 野兔 ~who
- 小羊 ~who
?1 野兔和小羊看见了，怎么样？ | What did the hares and lambs do when they saw them?
= 吓得跑开了 | 都吓得跑开了
- 跑过来看 ~opposite
- 跟着它们走 ~unsaid
?1 最后老虎怎么做了？ | What did the tiger do in the end?
= 放了狐狸 | 就放了它
- 吃了狐狸 ~opposite
- 去追野兔 ~unsaid
?2 大家真正怕的是谁？ | Whom did the animals really fear?
= 老虎 | 其实，大家怕的是老虎
- 狐狸 ~opposite
- 野兔 ~who
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要被借着别人的力量吓人的人骗了 | 其实，大家怕的是老虎 | 你跟在我后面走一走 | 老虎以为大家怕的是狐狸，就放了它
- 老虎跑得很快 ~never
- 狐狸很可爱 ~never
?2 狐狸是靠什么让大家害怕的？ | What made the animals afraid of the fox?
≈ 走在它后面的老虎 | 你跟在我后面走一走 | 其实，大家怕的是老虎
- 它自己很厉害 ~opposite
- 它是天上派来的 ~unsaid

# 井底之蛙
一只青蛙住在井底。它抬头看天，天只有井口那么大。一天，一只小鸟落在井口，说：“天很大，大得没有边。”青蛙笑着说：“别说大话了，天不过井口那么大。”小鸟说：“你跳出井口来看一看吧！”
?1 青蛙住在哪里？ | Where did the frog live?
= 井底 | 一只青蛙住在井底
- 河边 ~unsaid
- 草地上 ~unsaid
?1 小鸟说天怎么样？ | What did the bird say the sky was like?
= 很大，没有边 | 天很大，大得没有边
- 只有井口那么大 ~other
- 天是蓝色的 ~life
?1 小鸟让青蛙做什么？ | What did the bird ask the frog to do?
= 跳出井口来看一看 | 你跳出井口来看一看吧
- 待在井底 ~opposite
- 一起飞上天 ~unsaid
?2 青蛙为什么觉得天只有井口那么大？ | Why did the frog think the sky was as big as the well's mouth?
≈ 它在井底，只能看到井口那么大的天 | 它抬头看天，天只有井口那么大 | 一只青蛙住在井底
- 天真的很小 ~opposite
- 小鸟告诉它的 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 看得少，就不要以为自己什么都知道 | 别说大话了，天不过井口那么大 | 一只青蛙住在井底 | 天很大，大得没有边
- 青蛙会跳得很高 ~never
- 井里的水很好喝 ~never
?2 青蛙怎样才能知道天有多大？ | How could the frog learn how big the sky is?
= 跳出井口去看一看 | 你跳出井口来看一看吧
- 听小鸟说大话 ~reversed
- 在井底多看几天 ~reversed

# 画蛇添足
古时候，几个人分一壶酒。大家说：“谁先在地上画好一条蛇，酒就给谁喝。”一个人很快画好了，他拿起酒壶，看别人还没画完，就说：“我还能给蛇画上脚呢！”他正画着脚，另一个人画好了蛇，拿过酒壶说：“蛇没有脚，你画的不是蛇。”说完，就把酒喝了。
?1 大家说谁可以喝酒？ | Who was to drink the wine?
= 先画好一条蛇的人 | 谁先在地上画好一条蛇，酒就给谁喝
- 画得最大的人 ~unsaid
- 年纪最大的人 ~unsaid
?1 第一个画好蛇的人又做了什么？ | What did the first to finish do next?
= 给蛇画上脚 | 我还能给蛇画上脚呢
- 马上把酒喝了 ~opposite
- 帮别人画蛇 ~unsaid
?1 最后是谁喝了酒？ | Who drank the wine in the end?
= 另一个画好蛇的人 | 另一个人画好了蛇
- 先画好蛇的人 ~opposite
- 大家一起喝了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 做多余的事，反而会把事情做坏 | 蛇没有脚，你画的不是蛇 | 我还能给蛇画上脚呢 | 就把酒喝了
- 画画要画得快 ~onepart
- 酒不要给别人喝 ~never
?2 先画好的人为什么没有喝到酒？ | Why did the first to finish not get the wine?
≈ 他给蛇画了脚，画的不是蛇了 | 蛇没有脚，你画的不是蛇 | 我还能给蛇画上脚呢
- 他画得太慢了 ~opposite
- 他不喜欢喝酒 ~unsaid
?2 “画蛇添足”的“添足”是什么意思？ | What does 添足 mean in 画蛇添足?
= 加上脚 | 我还能给蛇画上脚呢
- 走得很快 ~sense
- 画得很好 ~sense

# 龟兔赛跑
兔子和乌龟比赛跑步。兔子跑得快，一下子就跑出很远。它回头一看，乌龟还在后面慢慢爬，就说：“我先睡一会儿吧。”乌龟一步一步往前爬，一刻也没有停。等兔子醒来，乌龟已经到了终点。
?1 谁和谁比赛跑步？ | Who ran the race?
= 兔子和乌龟 | 兔子和乌龟比赛跑步
- 兔子和小狗 ~who
- 乌龟和小鸟 ~who
?1 兔子跑出很远以后做了什么？ | What did the hare do once it was far ahead?
= 睡了一会儿 | 我先睡一会儿吧
- 一直往前跑 ~opposite
- 回去找乌龟 ~unsaid
?1 谁先到了终点？ | Who reached the finish first?
= 乌龟 | 乌龟已经到了终点
- 兔子 ~opposite
- 一起到的 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不能骄傲，一步一步不停地做，就能成功 | 乌龟一步一步往前爬，一刻也没有停 | 我先睡一会儿吧 | 乌龟已经到了终点
- 乌龟比兔子跑得快 ~reversed
- 跑步以前要睡觉 ~reversed
?2 兔子为什么输了？ | Why did the hare lose?
≈ 它觉得自己跑得快，就停下来睡觉 | 我先睡一会儿吧 | 兔子跑得快，一下子就跑出很远 | 等兔子醒来，乌龟已经到了终点
- 它跑得太慢了 ~opposite
- 它生病了 ~unsaid
?2 乌龟为什么赢了？ | Why did the tortoise win?
≈ 它一刻也没有停 | 一刻也没有停 | 我先睡一会儿吧
- 它跑得比兔子快 ~opposite
- 兔子让着它 ~unsaid

# 狼来了
山下有个放羊的孩子。一天，他觉得没意思，就大喊：“狼来了！狼来了！”农民们拿着工具跑上山，可是没看见狼。孩子哈哈大笑。第二天，他又这样喊，农民们又跑来了，还是没有狼。第三天，狼真的来了，孩子大喊救命，可是谁也不信他了，羊被狼吃了很多。
?1 孩子第一次喊“狼来了”时，狼来了吗？ | Was there a wolf the first time the boy cried wolf?
= 没有 | 可是没看见狼
- 来了 ~opposite
- 来了两只 ~unsaid
?1 农民们听到喊声，做了什么？ | What did the farmers do when they heard the cry?
= 拿着工具跑上山 | 农民们拿着工具跑上山
- 在家里不出来 ~opposite
- 去找孩子的爸爸 ~unsaid
?1 狼真的来了时，怎么样了？ | What happened when the wolf really came?
= 谁也不信他，羊被吃了很多 | 可是谁也不信他了
- 农民们马上跑来帮他 ~opposite
- 孩子把狼打跑了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 要说真话，说假话的人，别人就不再相信他 | 可是谁也不信他了 | 可是没看见狼 | 还是没有狼
- 放羊很没意思 ~onepart
- 狼很可怕，不要上山 ~never
?2 为什么第三天谁也不信孩子了？ | Why did no one believe the boy on the third day?
≈ 他前两次说的都是假话 | 第二天，他又这样喊，农民们又跑来了，还是没有狼 | 可是没看见狼
- 他喊得太小声了 ~unsaid
- 农民们都不在家 ~unsaid
?2 孩子错在哪里？ | Where did the boy go wrong?
≈ 拿说假话来开玩笑 | 孩子哈哈大笑 | 他觉得没意思，就大喊 | 可是谁也不信他了
- 他上山放羊 ~detail
- 他大喊救命 ~detail

# 狐狸和葡萄
秋天，一只狐狸走过葡萄架下，看见架上挂着一串串紫色的葡萄。它很想吃，就跳起来去摘，可是葡萄太高了，跳了几次也够不着。狐狸只好走开了，一边走一边说：“这些葡萄一定是酸的，不好吃。”
?1 狐狸看见了什么？ | What did the fox see?
= 架上一串串紫色的葡萄 | 看见架上挂着一串串紫色的葡萄
- 树上红红的苹果 ~unsaid
- 地上的葡萄 ~unsaid
?1 狐狸为什么没有吃到葡萄？ | Why did the fox not get the grapes?
= 葡萄太高了，够不着 | 可是葡萄太高了，跳了几次也够不着
- 葡萄是酸的 ~opposite
- 狐狸不想吃 ~opposite
?1 狐狸走开时说了什么？ | What did the fox say as it left?
= 这些葡萄一定是酸的 | 这些葡萄一定是酸的，不好吃
- 这些葡萄真甜 ~opposite
- 明天再来摘 ~unsaid
?2 葡萄真的是酸的吗？ | Were the grapes really sour?
≈ 不知道，是狐狸吃不到才这样说 | 跳了几次也够不着 | 这些葡萄一定是酸的，不好吃
% 狐狸一颗葡萄也没有吃到，它怎么会知道葡萄是什么味道？它是够不着，只好走开，才说葡萄“一定是酸的”。所以葡萄酸不酸，故事里看不出来，这只是狐狸吃不到时给自己找的说法。 | The fox never tasted a single grape, so how could it know the taste? It could not reach them and had to walk away, and only then said they “must be sour”. So the story does not show whether they are sour; it is only what the fox tells itself when it cannot have them.
- 是酸的，狐狸尝过了 ~unsaid
- 是甜的，狐狸吃过了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 自己做不到，不要说那件事不好 | 这些葡萄一定是酸的，不好吃 | 跳了几次也够不着
- 葡萄很好吃 ~never
- 狐狸跳得不高 ~detail
?2 狐狸为什么说葡萄是酸的？ | Why did the fox say the grapes were sour?
≈ 它吃不到，就说葡萄不好 | 狐狸只好走开了 | 跳了几次也够不着 | 这些葡萄一定是酸的，不好吃
- 它尝了一个 ~unsaid
- 别人告诉它的 ~unsaid

# 狗和它的影子
一只狗叼着一块肉，走过一座小桥。它往河里一看，看见水里也有一只狗，嘴里也叼着一块肉，好像比自己的还大。狗想把那块肉也拿过来，就张开嘴大叫。它嘴一张，自己的肉“扑通”一声掉进了河里，水里的那块肉也不见了。
?1 狗走过小桥时，嘴里有什么？ | What did the dog carry over the bridge?
= 一块肉 | 一只狗叼着一块肉
- 一根骨头 ~unsaid
- 一条鱼 ~unsaid
?1 狗在河里看见了什么？ | What did the dog see in the river?
= 一只叼着肉的狗 | 看见水里也有一只狗，嘴里也叼着一块肉
- 一条大鱼 ~unsaid
- 一块很大的石头 ~unsaid
?1 狗张开嘴以后，怎么样了？ | What happened when the dog opened its mouth?
= 自己的肉掉进了河里 | 自己的肉“扑通”一声掉进了河里
- 拿到了两块肉 ~opposite
- 水里的狗跑了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 太贪心，连自己有的也会丢掉 | 狗想把那块肉也拿过来 | 自己的肉“扑通”一声掉进了河里
- 过桥要小心 ~detail
- 想要的东西越多越好 ~reversed
?2 水里的那只狗其实是什么？ | What really was the dog in the water?
≈ 它自己的影子 | 它往河里一看 | 水里的那块肉也不见了
- 另一只真的狗 ~reversed
- 一只小猫 ~never
?2 狗错在哪里？ | Where did the dog go wrong?
≈ 有了一块肉还想要别人的 | 狗想把那块肉也拿过来 | 好像比自己的还大
- 它不该走过小桥 ~never
- 它的肉太小了 ~never

# 两只山羊过桥
河上有一座很窄的小桥，只能走过一只羊。一只白山羊从这边上桥，一只黑山羊从那边上桥，两只羊在桥中间碰上了。白山羊说：“你退回去！”黑山羊说：“你退回去！”谁也不肯让谁，两只羊用角顶了起来，结果都掉进了河里。
?1 小桥是什么样的？ | What was the bridge like?
= 很窄，只能走过一只羊 | 河上有一座很窄的小桥，只能走过一只羊
- 很宽，能走很多羊 ~opposite
- 很长很高 ~unsaid
?1 两只羊在哪里碰上了？ | Where did the two goats meet?
= 桥中间 | 两只羊在桥中间碰上了
- 河边 ~unsaid
- 山上 ~unsaid
?1 最后两只羊怎么样了？ | What became of the goats?
= 都掉进了河里 | 结果都掉进了河里
- 都过了桥 ~opposite
- 白山羊过了桥 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 遇事互相让一让，大家都好 | 谁也不肯让谁 | 结果都掉进了河里
- 山羊有角 ~detail
- 遇到别人，一定不能让 ~reversed
?2 两只羊为什么都掉进了河里？ | Why did both goats fall in?
≈ 谁也不肯让谁，在窄桥上顶了起来 | 谁也不肯让谁 | 两只羊用角顶了起来 | 很窄的小桥
- 桥被大水冲走了 ~never
- 它们想去河里喝水 ~never
?2 两只羊本来可以怎么做？ | What could the goats have done?
≈ 一只先退回去，让另一只先过 | 你退回去 | 只能走过一只羊
- 两只一起往前走 ~reversed
- 用角顶得更用力 ~reversed

# 狐狸和乌鸦
乌鸦找到一块肉，站在树上，正要吃。狐狸看见了，也想吃，就在树下说：“乌鸦，你的羽毛真漂亮，你的歌一定很好听，给我唱一个吧！”乌鸦听了很得意，张开嘴“哇”地叫了一声，肉就掉了下来。狐狸叼起肉，一下子跑远了。
?1 乌鸦站在树上，正要做什么？ | What was the crow about to do in the tree?
= 吃一块肉 | 乌鸦找到一块肉，站在树上，正要吃
- 唱歌 ~other
- 睡觉 ~unsaid
?1 狐狸是怎么夸乌鸦的？ | How did the fox flatter the crow?
= 说它羽毛漂亮，歌一定好听 | 你的羽毛真漂亮，你的歌一定很好听
- 说它飞得很高 ~unsaid
- 说它找的肉很大 ~unsaid
?1 乌鸦张开嘴以后，怎么样了？ | What happened when the crow opened its beak?
= 肉掉了下来，被狐狸叼走了 | 肉就掉了下来。狐狸叼起肉
- 乌鸦把肉吃完了 ~opposite
- 狐狸给乌鸦送来了肉 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要听了好话就得意，当心上当 | 乌鸦听了很得意 | 肉就掉了下来
- 乌鸦的羽毛很漂亮 ~detail
- 别人夸你，就照他说的去做 ~reversed
?2 狐狸为什么要夸乌鸦？ | Why did the fox praise the crow?
≈ 想让乌鸦张嘴，把肉骗到手 | 狐狸看见了，也想吃 | 狐狸叼起肉，一下子跑远了
- 它真心喜欢乌鸦唱歌 ~never
- 它想和乌鸦做朋友 ~never
?2 乌鸦错在哪里？ | Where did the crow go wrong?
≈ 听了好话就得意，忘了嘴里的肉 | 乌鸦听了很得意，张开嘴 | 肉就掉了下来
- 它不该站在树上 ~never
- 它唱得不好听 ~never

# 城里老鼠和乡下老鼠
乡下老鼠请城里老鼠到家里来，给它吃麦子和豆子。城里老鼠说：“这些太难吃了，到我家去吧！”到了城里，桌上有很多好吃的。它们刚要吃，门开了，一个人走进来，两只老鼠吓得赶快躲进洞里。这样跑了好几次，乡下老鼠说：“我还是回家吧。吃得不好，可是吃得安心。”
?1 乡下老鼠给城里老鼠吃什么？ | What did the country mouse serve the town mouse?
= 麦子和豆子 | 给它吃麦子和豆子
- 桌上好吃的东西 ~other
- 肉和鱼 ~unsaid
?1 在城里，两只老鼠刚要吃，发生了什么？ | What happened in town just as they began to eat?
= 一个人走了进来 | 门开了，一个人走进来
- 下起了大雨 ~unsaid
- 桌子倒了 ~unsaid
?1 最后乡下老鼠决定怎么做？ | What did the country mouse decide?
= 回乡下的家 | 我还是回家吧
- 留在城里 ~opposite
- 搬到别的地方 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 安安心心的日子比担惊受怕的好吃好喝更好 | 吃得不好，可是吃得安心 | 两只老鼠吓得赶快躲进洞里
- 城里的东西很好吃 ~detail
- 只要有好吃的，害怕也没关系 ~reversed
?2 乡下老鼠为什么不想留在城里？ | Why did the country mouse not want to stay?
≈ 在城里吃东西总要躲来躲去，不安心 | 这样跑了好几次 | 吃得不好，可是吃得安心
- 城里没有吃的 ~reversed
- 城里老鼠不让它吃 ~never
?2 “吃得安心”是什么意思？ | What does 吃得安心 mean?
≈ 吃的时候心里不害怕 | 吃得不好，可是吃得安心 | 吓得赶快躲进洞里
- 吃得很多 ~never
- 吃得很快 ~never

# 对牛弹琴
古时候，有个人很会弹琴。一天，他看见一头牛在吃草，就坐在旁边，给牛弹了一首很好听的曲子。可是牛只顾低头吃草，一点也不理他。他换了一首，学着蚊子和小牛的叫声来弹，牛竖起耳朵，甩甩尾巴，走过来听了。
?1 这个人给谁弹琴？ | For whom did the man play?
= 一头牛 | 给牛弹了一首很好听的曲子
- 一群小朋友 ~unsaid
- 一只小鸟 ~unsaid
?1 第一首曲子弹完，牛怎么样？ | How did the ox take the first tune?
= 只顾低头吃草，不理他 | 可是牛只顾低头吃草，一点也不理他
- 走过来听了 ~other
- 跟着唱了起来 ~unsaid
?1 第二首曲子学的是什么声音？ | What sounds did the second tune copy?
= 蚊子和小牛的叫声 | 学着蚊子和小牛的叫声来弹
- 鸟的叫声 ~unsaid
- 下雨的声音 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 说话做事要看对象，让对方听得懂 | 学着蚊子和小牛的叫声来弹 | 牛竖起耳朵 | 一点也不理他
- 牛喜欢吃草 ~detail
- 弹得越难越好 ~reversed
?2 牛为什么不听第一首曲子？ | Why did the ox ignore the first tune?
≈ 它听不懂，觉得和自己没关系 | 一点也不理他 | 学着蚊子和小牛的叫声来弹
- 第一首曲子不好听 ~reversed
- 牛的耳朵听不见 ~never
?2 牛为什么走过来听第二首？ | Why did the ox come to the second tune?
≈ 曲子里有它熟悉的声音 | 学着蚊子和小牛的叫声来弹 | 走过来听了
- 它吃饱了，想睡觉 ~never
- 弹琴的人给它吃的 ~never

# 老鼠开会
老鼠们常常被猫捉住，大家开会想办法。一只小老鼠说：“给猫的脖子上挂一个铃，猫一来，铃一响，我们就能跑了。”大家都说：“好办法！”这时，一只老老鼠问：“那么，谁去给猫挂铃呢？”大家你看看我，我看看你，谁也不说话了。
?1 老鼠们为什么开会？ | Why did the mice meet?
= 常常被猫捉住，要想办法 | 老鼠们常常被猫捉住，大家开会想办法
- 要找吃的 ~unsaid
- 要过生日 ~unsaid
?1 小老鼠想了什么办法？ | What plan did the young mouse offer?
= 给猫的脖子上挂一个铃 | 给猫的脖子上挂一个铃
- 把猫赶走 ~unsaid
- 搬到别的地方住 ~unsaid
?1 谁问了“谁去给猫挂铃”？ | Who asked who would bell the cat?
= 一只老老鼠 | 一只老老鼠问
- 那只小老鼠 ~who
- 猫 ~who
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 说得好听容易，做得到才难 | 那么，谁去给猫挂铃呢 | 谁也不说话了
- 老鼠怕猫 ~detail
- 想出办法，事情就办成了 ~reversed
?2 大家为什么不说话了？ | Why did they all fall silent?
≈ 谁都不敢走到猫身边去挂铃 | 谁去给猫挂铃呢 | 你看看我，我看看你
- 大家都睡着了 ~never
- 他们找不到铃 ~never
?2 小老鼠的办法有什么问题？ | What is wrong with the young mouse's plan?
≈ 办法听着好，可是没法做到 | 大家都说：“好办法！” | 谁也不说话了
- 铃的声音太小 ~never
- 猫不喜欢铃 ~never

# 乌鸦喝水
一只乌鸦口渴了，到处找水喝。它看见一个瓶子，里面有水，可是水太少，瓶口又小，它喝不着。乌鸦看见旁边有很多小石子，就把石子一个一个地放进瓶子里。水慢慢升高了，乌鸦终于喝着了水。
?1 乌鸦为什么喝不着瓶子里的水？ | Why could the crow not reach the water?
= 水太少，瓶口又小 | 可是水太少，瓶口又小
- 瓶子里没有水 ~opposite
- 瓶子太高了 ~unsaid
?1 乌鸦把什么放进了瓶子？ | What did the crow drop into the jug?
= 小石子 | 就把石子一个一个地放进瓶子里
- 树叶 ~unsaid
- 小草 ~unsaid
?1 最后乌鸦喝着水了吗？ | Did the crow drink in the end?
= 喝着了 | 乌鸦终于喝着了水
- 没喝着 ~opposite
- 把瓶子打破才喝着 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 遇到难事要动脑筋想办法 | 乌鸦看见旁边有很多小石子 | 水慢慢升高了 | 乌鸦终于喝着了水
- 乌鸦很口渴 ~detail
- 喝不着水就该马上飞走 ~reversed
?2 为什么放进石子，水就升高了？ | Why does the water rise as stones go in?
≈ 石子占了瓶子里的地方，把水挤上来了 | 一个一个地放进瓶子里 | 水慢慢升高了
- 石子里有水 ~never
- 天下雨了 ~never
?2 乌鸦是一只怎样的鸟？ | What kind of bird is the crow?
≈ 爱动脑筋的鸟 | 就把石子一个一个地放进瓶子里 | 乌鸦终于喝着了水
- 很懒的鸟 ~reversed
- 很爱唱歌的鸟 ~never

# 北风和太阳
北风和太阳比本领，看谁能让路上的人把衣服脱下来。北风先来，它呼呼地吹，可是吹得越大，那个人就把衣服裹得越紧。太阳出来了，暖暖地照着大地。那个人觉得越来越热，就自己把衣服脱了下来。
?1 北风和太阳比什么？ | What was the contest between the North Wind and the Sun?
= 看谁能让路上的人脱下衣服 | 看谁能让路上的人把衣服脱下来
- 看谁跑得快 ~unsaid
- 看谁更大 ~unsaid
?1 北风吹得越大，那个人怎么样？ | What did the man do as the wind blew harder?
= 把衣服裹得越紧 | 那个人就把衣服裹得越紧
- 把衣服脱了下来 ~opposite
- 跑回了家 ~unsaid
?1 最后谁赢了？ | Who won in the end?
= 太阳 | 就自己把衣服脱了下来
- 北风 ~opposite
- 谁也没赢 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 温和的办法有时比强硬的办法更有用 | 太阳出来了，暖暖地照着大地 | 吹得越大，那个人就把衣服裹得越紧 | 就自己把衣服脱了下来
- 北风吹得很大 ~detail
- 力气越大越能办成事 ~reversed
?2 北风为什么输了？ | Why did the North Wind lose?
≈ 它越用力，人越要保护自己 | 吹得越大，那个人就把衣服裹得越紧 | 它呼呼地吹
- 北风来得太晚了 ~never
- 北风没有吹 ~reversed
?2 那个人为什么自己脱下了衣服？ | Why did the man take off his coat himself?
≈ 太阳照得他越来越热 | 那个人觉得越来越热 | 暖暖地照着大地
- 北风把衣服吹走了 ~reversed
- 他要去河里游泳 ~never

# 狮子和老鼠
一只狮子在树下睡觉，一只小老鼠从它身上跑过，把它吵醒了。狮子一把捉住老鼠，要吃掉它。小老鼠说：“放了我吧，以后我会帮你的。”狮子笑了，把它放了。过了几天，狮子被一张大网网住了，怎么也出不来。小老鼠听见狮子的叫声，跑过来，用牙一点一点咬断了网，狮子得救了。
?1 狮子为什么捉住小老鼠？ | Why did the lion seize the mouse?
= 小老鼠把它吵醒了 | 一只小老鼠从它身上跑过，把它吵醒了
- 狮子饿了，出去找吃的 ~unsaid
- 小老鼠偷了它的东西 ~unsaid
?1 过了几天，狮子怎么了？ | What happened to the lion a few days later?
= 被一张大网网住了 | 狮子被一张大网网住了
- 生病了 ~unsaid
- 被小老鼠吵醒了 ~other
?1 小老鼠是怎样救狮子的？ | How did the mouse save the lion?
= 用牙咬断了网 | 用牙一点一点咬断了网
- 去叫别的狮子来帮忙 ~unsaid
- 把网拿走了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要看不起小人物，他们也能帮大忙 | 小老鼠听见狮子的叫声 | 狮子笑了 | 狮子得救了
- 狮子喜欢在树下睡觉 ~detail
- 小的动物什么也做不了 ~reversed
?2 狮子听了小老鼠的话，为什么笑了？ | Why did the lion laugh at the mouse's words?
≈ 它不相信这么小的老鼠能帮自己 | 狮子笑了 | 以后我会帮你的
- 它觉得小老鼠很好吃 ~never
- 它想和小老鼠做游戏 ~never
?2 小老鼠是一只怎样的老鼠？ | What kind of mouse is it?
≈ 说话算数、知恩图报的老鼠 | 以后我会帮你的 | 用牙一点一点咬断了网
- 爱吵别人睡觉的坏老鼠 ~reversed
- 很害怕狮子，不敢过来 ~reversed

# 蚂蚁和知了
夏天，蚂蚁们天天忙着把吃的搬回洞里。知了在树上一边唱歌，一边笑它们：“这么热的天，干吗这么累？”蚂蚁说：“冬天就要来了。”冬天到了，地上什么吃的也找不到了。蚂蚁在洞里有吃有住，知了又冷又饿。
?1 夏天，蚂蚁们天天忙着做什么？ | What were the ants busy with every summer day?
= 把吃的搬回洞里 | 蚂蚁们天天忙着把吃的搬回洞里
- 在树上唱歌 ~who
- 在河里游水 ~unsaid
?1 知了在夏天做什么？ | What did the cicada do in summer?
= 在树上唱歌 | 知了在树上一边唱歌
- 把吃的搬回洞里 ~who
- 盖房子 ~unsaid
?1 冬天到了，知了怎么样？ | How was the cicada when winter came?
= 又冷又饿 | 知了又冷又饿
- 有吃有住 ~who
- 很开心地唱歌 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 要早做准备，不能只顾眼前玩乐 | 冬天就要来了 | 蚂蚁在洞里有吃有住，知了又冷又饿
- 知了唱歌很好听 ~detail
- 夏天应该好好玩，不用干活 ~reversed
?2 蚂蚁说“冬天就要来了”，是什么意思？ | What did the ants mean by “winter is coming”?
≈ 现在要为冬天准备吃的 | 冬天就要来了 | 地上什么吃的也找不到了
- 冬天的天气很好 ~never
- 它们想去别的地方玩 ~never
?2 知了为什么又冷又饿？ | Why was the cicada cold and hungry?
≈ 夏天只顾唱歌，没有准备吃的 | 知了在树上一边唱歌 | 地上什么吃的也找不到了
- 蚂蚁抢走了它的东西 ~never
- 它生病了 ~never
`;

/** FAIRY_TALES are the fairy tales of reading-2-fairy-tales. */
export const FAIRY_TALES = `
# 想飞的小鱼
小河里有一条小鱼，它很想飞上天。一天，它请小鸟教它飞。小鸟说：“你没有翅膀，可是你会游泳呀！”小鱼想了想，笑着说：“对，在水里游来游去，也像在飞一样。”
?1 小鱼想做什么？ | What does the little fish want?
= 飞上天 | 它很想飞上天
- 游到大海里 ~unsaid
- 找妈妈 ~unsaid
?1 小鱼请谁教它飞？ | Whom does the fish ask to teach it to fly?
= 小鸟 | 它请小鸟教它飞
- 小青蛙 ~who
- 妈妈 ~who
?1 小鸟说小鱼会什么？ | What does the bird say the fish can do?
= 游泳 | 可是你会游泳呀
- 飞 ~opposite
- 唱歌 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小鸟和小鱼说话 | 小鸟说：“你没有翅膀
- 小鱼在河里游 ~real
- 小鸟有翅膀 ~real
?2 故事里的小鱼像人一样会做什么？ | What does the fish do like a person in the story?
= 笑着说话 | 小鱼想了想，笑着说
- 在水里游 ~real
- 吃小虫子 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 鱼在水里游来游去 | 在水里游来游去
- 小鱼请小鸟教它飞 ~imagined
- 小鱼笑着说话 ~imagined

# 月亮船
晚上，小兔睡不着，坐在窗前看月亮。弯弯的月亮慢慢飘下来，变成了一只小船。小兔坐上月亮船，飞过高山，飞过大河，一直飞到星星的家里。星星们拉着小兔的手，一起唱歌跳舞。
?1 小兔为什么坐在窗前？ | Why does the little rabbit sit by the window?
= 睡不着 | 小兔睡不着
- 在等妈妈 ~unsaid
- 要写作业 ~unsaid
?1 月亮变成了什么？ | What does the moon become?
= 一只小船 | 变成了一只小船
- 一个大饼 ~unsaid
- 一盏灯 ~unsaid
?1 小兔坐上月亮船，去了哪里？ | Where does the rabbit go in the moon boat?
= 星星的家里 | 一直飞到星星的家里
- 太阳的家里 ~unsaid
- 小河边 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 月亮变成了小船 | 变成了一只小船
- 晚上能看见月亮 ~real
- 月亮有时候是弯弯的 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 星星拉着小兔的手唱歌跳舞 | 星星们拉着小兔的手
- 晚上天上有星星 ~real
- 小兔晚上睡不着 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 晚上坐在窗前看月亮 | 坐在窗前看月亮
- 坐着月亮船飞过高山 ~imagined
- 和星星一起唱歌 ~imagined

# 会说话的雨伞
小明有一把红雨伞。下雨了，雨伞对小明说：“带上我吧，我帮你挡雨。”小明打着雨伞去上学，身上一点也没湿。放学了，太阳出来了，雨伞说：“我累了，让我回家睡一觉吧。”
?1 雨伞想帮小明做什么？ | What does the umbrella want to do for Xiaoming?
= 挡雨 | 我帮你挡雨
- 挡太阳 ~unsaid
- 背书包 ~unsaid
?1 小明打着雨伞去做什么？ | Where does Xiaoming go with the umbrella?
= 上学 | 小明打着雨伞去上学
- 去公园 ~unsaid
- 去买东西 ~unsaid
?1 放学时，雨伞想做什么？ | What does the umbrella want after school?
= 回家睡一觉 | 让我回家睡一觉吧
- 再去挡雨 ~unsaid
- 去公园玩 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 雨伞会说话 | 雨伞对小明说
- 下雨了要打伞 ~real
- 雨停了，太阳出来了 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 雨伞说自己累了，要睡觉 | 我累了，让我回家睡一觉吧
- 打着伞，身上不会湿 ~real
- 小明去上学 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 打着雨伞，身上没有湿 | 身上一点也没湿
- 雨伞会说话 ~imagined
- 雨伞要回家睡觉 ~imagined

# 小树的新衣服
春天，小树想要一件新衣服。春风吹来，给它穿上了绿衣服。秋天，小树又想换一件，秋风一吹，绿衣服变成了黄衣服。冬天，雪花飘下来，给小树盖上了白被子。小树说：“谢谢你们！”
?1 小树想要什么？ | What does the little tree want?
= 一件新衣服 | 小树想要一件新衣服
- 一个新朋友 ~unsaid
- 很多很多水 ~life
?1 谁给小树穿上了绿衣服？ | Who dresses the tree in green?
= 春风 | 春风吹来
- 秋风 ~other
- 雪花 ~other
?1 冬天，雪花给小树盖上了什么？ | What does the snow cover the tree with in winter?
= 白被子 | 给小树盖上了白被子
- 黄衣服 ~other
- 绿衣服 ~other
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小树说“谢谢你们” | 小树说：“谢谢你们！”
- 秋天树叶变黄 ~real
- 冬天下雪 ~real
?2 故事里小树的“绿衣服”其实是什么？ | What is the tree's "green coat" really?
= 绿色的叶子 | 给它穿上了绿衣服
- 真的衣服 ~sense
- 绿色的花 ~sense
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 秋天，树叶变黄了 | 绿衣服变成了黄衣服
- 春风给小树穿衣服 ~imagined
- 小树想要新衣服 ~imagined

# 小星星找朋友
天上有一颗小星星，它想找一个朋友。它问月亮：“你能做我的朋友吗？”月亮说：“我白天要睡觉。”它又问太阳，太阳说：“我晚上要回家。”最后，小星星看见了小朋友窗前的一盏小灯。小灯一闪一闪的，就像另一颗星星。它们成了好朋友。
?1 小星星想要什么？ | What does the little star want?
= 一个朋友 | 它想找一个朋友
- 一个月亮 ~unsaid
- 一盏灯 ~other
?1 月亮为什么不能做它的朋友？ | Why can the moon not be its friend?
= 白天要睡觉 | 我白天要睡觉
- 晚上要回家 ~other
- 不喜欢小星星 ~unsaid
?1 最后谁和小星星成了好朋友？ | Who becomes the star's friend in the end?
= 窗前的小灯 | 窗前的一盏小灯
- 月亮 ~opposite
- 太阳 ~opposite
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小星星和月亮说话 | 它问月亮
- 晚上能看到星星 ~real
- 窗前有一盏灯 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小灯和小星星成了好朋友 | 它们成了好朋友
- 灯一闪一闪的 ~real
- 太阳白天出来 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 晚上窗前的灯亮着 | 窗前的一盏小灯
- 月亮白天要睡觉 ~imagined
- 太阳晚上要回家 ~imagined

# 爱哭的小云
有一朵小云，它一不高兴就哭。它一哭，地上就下起雨来。小草说：“谢谢你，我正渴呢！”小云听了，笑了。从此，它知道自己的眼泪也能帮助别人。
?1 小云不高兴的时候会怎么样？ | What does the little cloud do when it is unhappy?
= 哭 | 它一不高兴就哭
- 笑 ~opposite
- 跑开 ~unsaid
?1 小云一哭，地上怎么样？ | What happens on the ground when the cloud cries?
= 下起雨来 | 地上就下起雨来
- 刮起风来 ~unsaid
- 下起雪来 ~unsaid
?1 小草为什么谢谢小云？ | Why does the grass thank the cloud?
= 小草正渴 | 我正渴呢
- 小云笑了 ~other
- 小云陪它玩 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小云会哭会笑 | 小云听了，笑了
- 天上有云 ~real
- 下雨了，小草能喝到水 ~real
?2 故事里小云的“眼泪”其实是什么？ | What are the cloud's "tears" really?
= 雨 | 它一哭，地上就下起雨来
- 水果 ~sense
- 雪 ~sense
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 下雨了，地上的小草能喝到水 | 地上就下起雨来
- 小草会说话 ~imagined
- 小云会笑 ~imagined

# 小熊的生日
今天是小熊的生日，它想要一个大蛋糕。小兔送来了青菜，小猴送来了桃子，小鸟送来了一首歌。小熊没有蛋糕，可是它笑着说：“有你们这些好朋友，这就是最好的生日！”
?1 小熊想要什么？ | What does the little bear want?
= 一个大蛋糕 | 它想要一个大蛋糕
- 一首歌 ~other
- 很多桃子 ~other
?1 小猴送来了什么？ | What does the monkey bring?
= 桃子 | 小猴送来了桃子
- 青菜 ~other
- 一首歌 ~other
?1 小熊觉得什么是最好的生日？ | What does the bear think makes the best birthday?
≈ 有好朋友在一起 | 有你们这些好朋友 | 小熊没有蛋糕 | 这就是最好的生日
- 有一个大蛋糕 ~opposite
- 有很多礼物 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小鸟送来了一首歌 | 小鸟送来了一首歌
- 小鸟会叫 ~real
- 猴子爱吃桃子 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小熊过生日，和朋友说话 | 它笑着说
- 熊住在山里 ~real
- 兔子吃青菜 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 兔子吃青菜 | 小兔送来了青菜
- 小熊过生日 ~imagined
- 小鸟送礼物 ~imagined

# 鞋子去旅行
小红有一双旧鞋子，它们很想去看看外面的世界。一天晚上，它们一左一右，走出了家门。它们走过小河，走过高山，看到了很多好玩的东西。天亮了，它们又走回来，回到了小红的床边。
?1 鞋子想做什么？ | What do the shoes want?
= 去看看外面的世界 | 很想去看看外面的世界
- 被洗干净 ~unsaid
- 换成新鞋子 ~unsaid
?1 鞋子什么时候走出了家门？ | When do the shoes go out?
= 晚上 | 一天晚上
- 早上 ~unsaid
- 中午 ~unsaid
?1 天亮了，鞋子回到了哪里？ | Where are the shoes when it gets light?
= 小红的床边 | 回到了小红的床边
- 小河边 ~other
- 高山上 ~other
?2 哪件事是想象出来的？ | Which of these is imagined?
= 鞋子自己走出了家门 | 它们一左一右，走出了家门
- 小红穿着鞋子走路 ~real
- 鞋子穿久了会旧 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 鞋子看到了很多好玩的东西 | 看到了很多好玩的东西
- 鞋子放在床边 ~real
- 天亮了 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 鞋子放在床边 | 回到了小红的床边
- 鞋子想去看外面的世界 ~imagined
- 鞋子自己走过高山 ~imagined

# 太阳公公
太阳公公起得早，它推开云朵，对大地说：“起床啦！”公鸡听见了，喔喔地叫；花儿听见了，张开了笑脸；小朋友听见了，背上书包去上学。
?1 太阳公公对大地说什么？ | What does Grandpa Sun say to the land?
= 起床啦 | 起床啦
- 睡觉啦 ~opposite
- 下雨啦 ~unsaid
?1 花儿听见了，怎么样？ | What do the flowers do when they hear it?
= 张开了笑脸 | 花儿听见了，张开了笑脸
- 喔喔地叫 ~other
- 去上学 ~other
?1 小朋友听见了，做什么？ | What do the children do when they hear it?
= 背上书包去上学 | 背上书包去上学
- 张开了笑脸 ~other
- 接着睡觉 ~opposite
?2 哪件事是想象出来的？ | Which of these is imagined?
= 太阳公公会说话 | 对大地说
- 太阳早上出来 ~real
- 公鸡早上会叫 ~real
?2 花儿“张开了笑脸”，其实是说什么？ | What does it really mean that the flowers "open their smiling faces"?
= 花开了 | 花儿听见了，张开了笑脸
- 花儿笑出了声 ~sense
- 花儿被摘了 ~sense
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 早上公鸡会叫 | 公鸡听见了，喔喔地叫
- 太阳会推开云朵 ~imagined
- 花儿听见太阳说话 ~imagined

# 小书包
我的小书包会说话。早上，它说：“别忘了带水杯！”下午，它说：“作业本放进来了吗？”有一天，我把它放在地上，它不高兴地说：“我也要干干净净的！”从此，我天天把书包放在桌子上。
?1 早上书包说什么？ | What does the schoolbag say in the morning?
= 别忘了带水杯 | 别忘了带水杯
- 作业本放进来了吗 ~other
- 我也要干干净净的 ~other
?1 书包为什么不高兴？ | Why is the schoolbag unhappy?
≈ 被放在了地上 | 我把它放在地上 | 我也要干干净净的
- 没有带水杯 ~unsaid
- 作业太多了 ~unsaid
?1 从此，我把书包放在哪里？ | Where do I put the schoolbag from then on?
= 桌子上 | 天天把书包放在桌子上
- 地上 ~opposite
- 床上 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 书包会说话 | 我的小书包会说话
- 书包里放着作业本 ~real
- 书包放在桌子上 ~real
?2 哪件事是想象出来的？ | Which of these is imagined?
= 书包不高兴地说话 | 它不高兴地说
- 书包放在地上会脏 ~real
- 上学要带水杯 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 书包里能放作业本 | 作业本放进来了吗
- 书包会不高兴 ~imagined
- 书包会说话 ~imagined

# 会走路的房子
小蜗牛背着自己的房子，慢慢地在草地上走。小兔看见了，问：“你为什么天天背着房子？”小蜗牛说：“下雨了，我就进去睡觉；天晴了，我就出来走走。走到哪里，哪里就是我的家。”小兔说：“真好！我也想要一个会走路的房子。”
?1 小蜗牛背着什么？ | What does the little snail carry?
= 自己的房子 | 小蜗牛背着自己的房子
- 书包 ~unsaid
- 小兔 ~who
?1 下雨了，小蜗牛做什么？ | What does the snail do when it rains?
= 进去睡觉 | 下雨了，我就进去睡觉
- 出来走走 ~other
- 去找小兔 ~unsaid
?1 小兔想要什么？ | What does the rabbit want?
= 一个会走路的房子 | 我也想要一个会走路的房子
- 一把伞 ~unsaid
- 去草地上玩 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小蜗牛和小兔说话 | 小蜗牛说
- 蜗牛背着壳走路 ~real
- 下雨了，草地湿了 ~real
?2 故事里的小兔像人一样会做什么？ | What does the rabbit do like a person in the story?
= 问问题、说话 | 小兔看见了，问
- 在草地上跳 ~real
- 吃青草 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 蜗牛在草地上慢慢地爬 | 慢慢地在草地上走
- 小兔说想要一个房子 ~imagined
- 蜗牛对小兔说话 ~imagined

# 小白云
天上有一片小白云，它想到地上看看。它飘来飘去，看见小草干得低下了头，花儿也不开了。小白云说：“我来帮你们！”它变成小雨点，一点一点地下到地上。小草抬起了头，花儿开了，小白云笑了。
?1 小白云想做什么？ | What does the little cloud want to do?
= 到地上看看 | 它想到地上看看
- 飞到太阳上 ~unsaid
- 回家睡觉 ~unsaid
?1 小白云看见小草怎么了？ | What has happened to the grass?
= 干得低下了头 | 看见小草干得低下了头
- 长得很高 ~opposite
- 开了花 ~unsaid
?1 小白云是怎样帮小草和花儿的？ | How does the cloud help?
= 变成小雨点落下来 | 它变成小雨点，一点一点地下到地上
- 给它们唱歌 ~unsaid
- 把太阳挡住 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小白云说话、笑了 | 小白云说：“我来帮你们！”
- 天上有白云 ~real
- 下雨以后小草长得好 ~real
?2 故事里的小草像人一样会怎么样？ | What does the grass do like a person in the story?
= 低下头，又抬起头 | 小草抬起了头
- 长在地上 ~real
- 是绿色的 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 云变成雨落下来 | 它变成小雨点，一点一点地下到地上
- 小白云对小草说话 ~imagined
- 小白云笑了 ~imagined

# 小熊要米
小熊要做饭，可是家里没有米了。它去找小兔，小兔正在吃青草。小熊问：“你有米吗？给我一点好吗？”小兔给了它一包米。第二天，小熊买了新的米，马上给小兔送去，还送了一个大苹果。小兔说：“小熊真好，以后有事还找我！”
?1 小熊要做饭，家里没有什么了？ | What has the bear run out of?
= 米 | 可是家里没有米了
- 水 ~unsaid
- 青草 ~other
?1 小熊去找谁？ | Whom does the bear go to?
= 小兔 | 它去找小兔
- 小猫 ~who
- 妈妈 ~who
?1 第二天，小熊做了什么？ | What does the bear do the next day?
= 给小兔送去新买的米，还有苹果 | 马上给小兔送去，还送了一个大苹果
- 又去要了一包米 ~unsaid
- 只送去了苹果 ~part
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小熊去商店买米 | 小熊买了新的米
- 兔子吃青草 ~real
- 熊的身上有毛 ~real
?2 故事里的小兔像人一样会做什么？ | What does the rabbit do like a person in the story?
= 把米给别人、说话 | 小兔给了它一包米
- 吃青草 ~real
- 在草地上跳 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 兔子吃青草 | 小兔正在吃青草
- 小熊向小兔要米 ~imagined
- 小兔说话 ~imagined

# 雪花的旅行
冬天，一片小雪花从天上飘下来。它飘到小狗的鼻子上，小狗动了动鼻子；它飘到小女孩的手心里，小女孩说：“好凉啊！”最后，它飘到大树上，和好多雪花一起，给大树穿上了一件白衣服。
?1 小雪花先飘到哪里？ | Where does the snowflake land first?
= 小狗的鼻子上 | 它飘到小狗的鼻子上
- 大树上 ~other
- 小女孩的头上 ~unsaid
?1 小女孩说了什么？ | What does the girl say?
= 好凉啊 | 小女孩说：“好凉啊！”
- 好热啊 ~opposite
- 真好看 ~unsaid
?1 最后小雪花飘到哪里？ | Where does the snowflake land in the end?
= 大树上 | 最后，它飘到大树上
- 小狗的鼻子上 ~other
- 河里 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 雪花给大树穿上衣服 | 给大树穿上了一件白衣服
- 冬天下雪 ~real
- 雪到了手心里很凉 ~real
?2 “给大树穿上了一件白衣服”说的其实是什么？ | What does dressing the tree in white really describe?
≈ 大树上落满了白白的雪 | 给大树穿上了一件白衣服 | 和好多雪花一起
- 有人给大树穿了衣服 ~imagined
- 大树自己长出了白叶子 ~imagined
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 雪花到了鼻子上，小狗动鼻子 | 小狗动了动鼻子
- 雪花去旅行 ~imagined
- 大树穿上了白衣服 ~imagined

# 小猪画画
小猪拿起笔，想画一张画送给妈妈。它画了一个太阳，太阳是红红的；画了一片草地，草地是绿绿的；最后，它在草地上画了一只小猪和一只大猪。小猪把画送给妈妈，说：“这是我和你！”猪妈妈高兴地亲了亲它。
?1 小猪想把画送给谁？ | For whom does the piglet paint the picture?
= 妈妈 | 想画一张画送给妈妈
- 爸爸 ~who
- 老师 ~who
?1 小猪先画了什么？ | What does the piglet paint first?
= 一个太阳 | 它画了一个太阳
- 一片草地 ~other
- 一只大猪 ~other
?1 画上的小猪和大猪是谁？ | Who are the piglet and the big pig in the picture?
= 小猪和妈妈 | 这是我和你
- 小猪和爸爸 ~who
- 两个朋友 ~who
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小猪拿笔画画 | 小猪拿起笔
- 太阳是圆的 ~real
- 草地是绿的 ~real
?2 故事里的小猪像人一样会做什么？ | What does the piglet do like a person in the story?
= 画画、送礼物 | 小猪把画送给妈妈
- 在地上跑 ~real
- 吃东西 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 草地是绿绿的 | 草地是绿绿的
- 小猪画画 ~imagined
- 小猪对妈妈说话 ~imagined

# 风姐姐
风姐姐来到公园。她轻轻地吹，小树点点头，花儿跳起舞；她用力一吹，小朋友的头发都飞了起来。小朋友们说：“谢谢你，风姐姐！”风姐姐笑着，又跑到别的地方去了。
?1 风姐姐来到了哪里？ | Where does Sister Wind come?
= 公园 | 风姐姐来到公园
- 学校 ~unsaid
- 河边 ~unsaid
?1 风姐姐轻轻地吹，小树怎么样？ | What does the tree do when she blows gently?
= 点点头 | 小树点点头
- 倒下了 ~unsaid
- 跳起舞 ~other
?1 风姐姐用力一吹，什么飞了起来？ | What flies up when she blows hard?
= 小朋友的头发 | 小朋友的头发都飞了起来
- 小鸟 ~unsaid
- 花儿 ~other
?2 哪件事是想象出来的？ | Which of these is imagined?
= 风是一个会笑的姐姐 | 风姐姐笑着
- 风一吹，头发会飞起来 ~real
- 风一吹，小树摇一摇 ~real
?2 “花儿跳起舞”说的其实是什么？ | What does “the flowers dance” really describe?
≈ 花儿被风吹得动来动去 | 花儿跳起舞 | 她轻轻地吹
- 花儿真的会跳舞 ~imagined
- 花儿开了 ~imagined
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 有风的时候头发会飞起来 | 小朋友的头发都飞了起来
- 风姐姐跑到别的地方去 ~imagined
- 风姐姐笑了 ~imagined

# 小船找朋友
小河里有一只纸做的小船。它跟着河水往前走，看见一条小鱼，就问：“我们做朋友好吗？”小鱼说：“好！”小鱼在下面游，小船在上面走。它们一起看见了青蛙、荷花，还有天上的月亮。
?1 小船是用什么做的？ | What is the little boat made of?
= 纸 | 小河里有一只纸做的小船
- 木头 ~unsaid
- 树叶 ~unsaid
?1 小船想和谁做朋友？ | Whom does the boat ask to be friends?
= 小鱼 | 看见一条小鱼，就问
- 青蛙 ~who
- 月亮 ~who
?1 它们一起看见了什么？ | What do they see together?
= 青蛙、荷花和月亮 | 它们一起看见了青蛙、荷花，还有天上的月亮
- 只有青蛙 ~part
- 太阳和小鸟 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小船会说话、找朋友 | 我们做朋友好吗
- 纸船能在水上漂 ~real
- 小鱼在水里游 ~real
?2 故事里的小船像人一样会做什么？ | What does the boat do like a person in the story?
= 问问题、交朋友 | 就问：“我们做朋友好吗？”
- 在水上漂 ~real
- 跟着河水往前走 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 小河里长着荷花 | 它们一起看见了青蛙、荷花
- 小鱼和小船说话 ~imagined
- 纸船找朋友 ~imagined

# 不爱洗脸的小狗
小狗不爱洗脸，脸上黑黑的。它去找小猫玩，小猫说：“你的脸真黑！”它去找小兔玩，小兔也跑开了。小狗回到家，请妈妈给它洗了脸。第二天，大家都来找它玩了。
?1 小狗的脸怎么样？ | What is the puppy's face like?
= 黑黑的 | 脸上黑黑的
- 干干净净的 ~opposite
- 湿湿的 ~unsaid
?1 小狗先去找谁玩？ | Whom does the puppy go to first?
= 小猫 | 它去找小猫玩
- 小兔 ~other
- 妈妈 ~who
?1 最后为什么大家都来找它玩了？ | Why does everyone come to play in the end?
≈ 小狗洗了脸，变干净了 | 请妈妈给它洗了脸 | 第二天，大家都来找它玩了
- 小狗送给大家礼物 ~unsaid
- 小狗变得更脏了 ~opposite
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小猫说小狗的脸真黑 | 小猫说：“你的脸真黑！”
- 小狗会在地上跑 ~real
- 小狗身上有毛 ~real
?2 故事里的小狗像人一样会做什么？ | What does the puppy do like a person in the story?
= 请妈妈给它洗脸 | 请妈妈给它洗了脸
- 脸上变黑 ~real
- 到处跑 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 小狗洗了脸变干净 | 请妈妈给它洗了脸
- 小兔说话 ~imagined
- 小猫和小狗说话 ~imagined

# 太阳和月亮
太阳每天白天出来，月亮每天晚上出来，它们从来没见过面。一天，太阳请风给月亮带了一句话：“你好，月亮！”月亮请星星带回一句话：“你好，太阳！晚上我会帮你照着大家。”从那以后，它们成了好朋友。
?1 太阳什么时候出来？ | When does the sun come out?
= 白天 | 太阳每天白天出来
- 晚上 ~other
- 只在早上 ~changed
?1 太阳请谁给月亮带话？ | Whom does the sun ask to carry its message?
= 风 | 太阳请风给月亮带了一句话
- 星星 ~other
- 小鸟 ~unsaid
?1 月亮说晚上会做什么？ | What does the moon say it will do at night?
= 帮太阳照着大家 | 晚上我会帮你照着大家
- 去找太阳 ~unsaid
- 睡觉 ~unsaid
?2 哪件事是想象出来的？ | Which of these is imagined?
= 太阳和月亮互相带话 | 太阳请风给月亮带了一句话
- 太阳白天出来 ~real
- 月亮晚上出来 ~real
?2 故事里的星星像人一样会做什么？ | What do the stars do like people in the story?
= 帮月亮带话 | 月亮请星星带回一句话
- 晚上在天上亮 ~real
- 一闪一闪 ~real
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 晚上天上有月亮 | 月亮每天晚上出来
- 太阳和月亮成了好朋友 ~imagined
- 风给月亮带话 ~imagined

# 小树的帽子
春天，小树光着头，一片叶子也没有。小鸟说：“我给你做一顶帽子吧！”小鸟在小树上做了一个家。过了几天，小树长出了绿绿的叶子，小鸟的家藏在叶子中间，小树说：“我有两顶帽子了！”
?1 春天开始的时候，小树怎么样？ | What is the tree like at the start of spring?
= 一片叶子也没有 | 小树光着头，一片叶子也没有
- 长满了叶子 ~opposite
- 开满了花 ~unsaid
?1 小鸟在小树上做了什么？ | What does the bird make in the tree?
= 一个家 | 小鸟在小树上做了一个家
- 一顶真帽子 ~changed
- 一个小房子 ~changed
?1 小树说它有了几顶帽子？ | How many hats does the tree say it has?
= 两顶 | 我有两顶帽子了
- 一顶 ~changed
- 三顶 ~changed
?2 哪件事是想象出来的？ | Which of these is imagined?
= 小树说自己有两顶帽子 | 我有两顶帽子了
- 小鸟在树上安家 ~real
- 春天树会长出叶子 ~real
?2 小树说的“两顶帽子”其实是什么？ | What are the tree's “two hats” really?
≈ 小鸟的家和新长出来的叶子 | 我有两顶帽子了 | 小鸟在小树上做了一个家 | 小树长出了绿绿的叶子
- 两顶真的帽子 ~imagined
- 两个小鸟 ~imagined
?2 下面哪件事在生活中真的会有？ | Which of these happens in real life?
= 小鸟在树上安家 | 小鸟在小树上做了一个家
- 小鸟和小树说话 ~imagined
- 小树戴帽子 ~imagined
`;

/** NATURE are the short texts on nature and things of reading-2-science. */
export const NATURE = `
# 影子
有太阳的时候，我们身边常常跟着一个黑黑的影子。这是因为光照不过我们的身体，在地上留下了一块黑影。早上和下午，太阳在天边，影子长长的；中午，太阳高高地在头上，影子就短短的。
?1 中午的影子是什么样的？ | What is a shadow like at noon?
= 短短的 | 影子就短短的
- 长长的 ~opposite
- 一点也没有 ~unsaid
?1 早上的影子是什么样的？ | What is a shadow like in the morning?
= 长长的 | 太阳在天边，影子长长的
- 短短的 ~opposite
- 看不见 ~unsaid
?1 影子是什么颜色的？ | What colour is a shadow?
= 黑黑的 | 黑黑的影子
- 白白的 ~unsaid
- 红红的 ~unsaid
?2 为什么会有影子？ | Why is there a shadow?
= 光照不过我们的身体 | 这是因为光照不过我们的身体
- 影子要跟着我们玩 ~unsaid
- 太阳在天边 ~other
?2 为什么中午的影子短？ | Why is a shadow short at noon?
= 太阳高高地在头上 | 中午，太阳高高地在头上
- 中午人长高了 ~unsaid
- 中午没有光 ~opposite
?2 为什么早上的影子长？ | Why is a shadow long in the morning?
= 太阳在天边 | 早上和下午，太阳在天边
- 早上人长高了 ~unsaid
- 早上太阳在头上 ~opposite

# 树叶变黄
秋天到了，很多树的叶子变黄了，一片片落下来。这是因为天气变冷了，树要把水留在树干和树根里，好过冬。叶子没有了水，就变黄、变干，从树上落下来。到了春天，树又会长出新叶子。
?1 秋天，很多树的叶子怎么样？ | What happens to the leaves of many trees in autumn?
= 变黄了，落下来 | 很多树的叶子变黄了，一片片落下来
- 变得更绿了 ~opposite
- 开出了花 ~unsaid
?1 到了春天，树会怎么样？ | What do trees do in spring?
= 长出新叶子 | 树又会长出新叶子
- 叶子都落光 ~opposite
- 叶子变黄 ~opposite
?1 树把水留在哪里？ | Where does a tree keep its water?
= 树干和树根里 | 留在树干和树根里
- 叶子里 ~opposite
- 地上 ~unsaid
?2 秋天，叶子为什么会变黄？ | Why do leaves turn yellow in autumn?
= 叶子没有了水 | 叶子没有了水，就变黄
- 叶子被太阳晒黄了 ~unsaid
- 有人把叶子涂黄了 ~unsaid
?2 树为什么要把水留在树干和树根里？ | Why does a tree keep its water in its trunk and roots?
= 好过冬 | 好过冬
- 好开出花来 ~unsaid
- 好让叶子更绿 ~opposite
?2 叶子为什么会从树上落下来？ | Why do leaves fall from the tree?
= 叶子变黄、变干了 | 就变黄、变干，从树上落下来
- 风把它们吹下来了 ~life
- 小鸟把它们摘下来了 ~unsaid

# 熊过冬
冬天，山里很冷，吃的东西也很少。熊在秋天吃得饱饱的，长得胖胖的。冬天一到，它就找一个山洞，在里面睡上一个冬天，这叫做冬眠。熊冬眠的时候不吃东西，靠身上的肥肉过冬。
?1 熊在秋天怎么样？ | What does a bear do in autumn?
= 吃得饱饱的，长得胖胖的 | 熊在秋天吃得饱饱的，长得胖胖的
- 天天睡觉 ~unsaid
- 瘦了很多 ~opposite
?1 熊在哪里过冬？ | Where does a bear spend the winter?
= 山洞里 | 它就找一个山洞
- 树上 ~unsaid
- 河边 ~unsaid
?1 熊冬眠的时候吃东西吗？ | Does a bear eat while it hibernates?
= 不吃 | 熊冬眠的时候不吃东西
- 吃很多 ~opposite
- 只吃鱼 ~unsaid
?2 熊冬天为什么要睡觉？ | Why does a bear sleep through the winter?
= 山里很冷，吃的东西也很少 | 冬天，山里很冷，吃的东西也很少
- 它太累了 ~unsaid
- 它不喜欢雪 ~unsaid
?2 熊冬眠的时候不吃东西，靠什么过冬？ | Eating nothing, what does a bear live on in winter?
= 身上的肥肉 | 靠身上的肥肉过冬
- 山洞里的水 ~unsaid
- 别的熊送来的东西 ~unsaid
?2 熊为什么秋天要吃得饱饱的？ | Why does a bear eat its fill in autumn?
≈ 冬天要靠身上的肥肉过冬 | 靠身上的肥肉过冬 | 熊在秋天吃得饱饱的，长得胖胖的 | 熊冬眠的时候不吃东西
- 秋天的东西好吃 ~life
- 秋天要长高 ~unsaid

# 彩虹
雨停了，太阳出来了，天上有时会出现一道彩虹。彩虹有红、橙、黄、绿、青、蓝、紫七种颜色。这是因为空中还有很多小水珠，太阳光照在小水珠上，就分成了好几种颜色。所以，彩虹常在雨后出现，而且总在太阳对面的天上。
?1 彩虹什么时候会出现？ | When does a rainbow appear?
= 雨停了，太阳出来了 | 雨停了，太阳出来了
- 下大雨的时候 ~unsaid
- 晚上 ~unsaid
?1 彩虹有几种颜色？ | How many colours has a rainbow?
= 七种 | 七种颜色
- 一种 ~unsaid
- 三种 ~unsaid
?1 彩虹在哪边的天上？ | In which part of the sky is a rainbow?
= 太阳对面 | 总在太阳对面的天上
- 太阳旁边 ~opposite
- 地上 ~unsaid
?2 为什么会有彩虹？ | Why is there a rainbow?
= 太阳光照在小水珠上，分成了好几种颜色 | 太阳光照在小水珠上，就分成了好几种颜色
- 有人在天上画画 ~unsaid
- 云是彩色的 ~unsaid
?2 为什么彩虹常在雨后出现？ | Why does a rainbow often come after rain?
= 雨后空中还有很多小水珠 | 空中还有很多小水珠
- 雨后天很蓝 ~unsaid
- 雨后太阳很热 ~unsaid
?2 没有太阳的时候，为什么看不到彩虹？ | Why is there no rainbow without the sun?
≈ 彩虹是太阳光照在小水珠上分成的颜色 | 太阳光照在小水珠上 | 雨停了，太阳出来了
% 短文说，彩虹是太阳光照在小水珠上分出来的颜色，它在“雨停了，太阳出来了”的时候出现。没有太阳，就没有太阳光照在小水珠上，颜色也就分不出来，所以看不到彩虹。 | The passage says a rainbow is the colours sunlight splits into on the drops, and that it comes when “the rain stops and the sun comes out”. Without the sun no sunlight falls on the drops and no colours split off, so there is no rainbow to see.
- 因为没有下雨 ~unsaid
- 因为小水珠都飞走了 ~unsaid

# 向日葵
向日葵开着大大的黄花。因为它的花盘向着太阳，所以叫向日葵。它小的时候，花盘总是跟着太阳转：早上太阳在东边，它就朝东；下午太阳在西边，它就朝西。它这样做，是为了多晒太阳，长得快一些。等它长大了，花盘就一直朝着东方，不再转了。向日葵的种子，就是我们吃的瓜子。
?1 向日葵开什么颜色的花？ | What colour are sunflowers?
= 黄色 | 向日葵开着大大的黄花
- 红色 ~unsaid
- 白色 ~unsaid
?1 长大的向日葵，花盘朝着哪边？ | Which way does a grown sunflower face?
= 东方 | 花盘就一直朝着东方
- 西方 ~other
- 跟着太阳转 ~other
?1 向日葵的种子是什么？ | What are sunflower seeds?
= 我们吃的瓜子 | 就是我们吃的瓜子
- 西瓜 ~unsaid
- 大大的黄花 ~unsaid
?2 为什么叫它向日葵？ | Why is it called 向日葵?
= 它的花盘向着太阳 | 因为它的花盘向着太阳
- 它的花是黄色的 ~unsaid
- 它长得很高 ~unsaid
?2 小向日葵为什么跟着太阳转？ | Why does a young sunflower turn with the sun?
= 为了多晒太阳，长得快一些 | 是为了多晒太阳，长得快一些
- 它喜欢跳舞 ~unsaid
- 风把它吹转了 ~unsaid
?2 早上，小向日葵为什么朝着东边？ | Why does a young sunflower face east in the morning?
= 早上太阳在东边 | 早上太阳在东边，它就朝东
- 东边有风 ~unsaid
- 它已经长大了 ~other

# 蒲公英
蒲公英的种子像一把把小伞。风一吹，小伞就飞起来，飞到很远的地方。小伞落在哪里，就在哪里安家，第二年长出新的蒲公英。因为有了小伞，蒲公英的种子才能去很远的地方。
?1 蒲公英的种子像什么？ | What are dandelion seeds like?
= 一把把小伞 | 蒲公英的种子像一把把小伞
- 一只只小船 ~unsaid
- 一只只小鸟 ~unsaid
?1 种子落下来以后怎么样？ | What happens once a seed lands?
= 在那里安家，长出新的蒲公英 | 就在哪里安家
- 马上飞回来 ~unsaid
- 又变成小伞 ~unsaid
?1 什么时候长出新的蒲公英？ | When does a new dandelion grow?
= 第二年 | 第二年长出新的蒲公英
- 第二天 ~unsaid
- 马上 ~unsaid
?2 种子是怎么飞起来的？ | How do the seeds fly?
= 风一吹，就飞起来 | 风一吹，小伞就飞起来
- 小鸟带着它们飞 ~unsaid
- 它们自己会飞 ~unsaid
?2 为什么蒲公英的种子能去很远的地方？ | Why can dandelion seeds travel far?
= 它们有小伞 | 因为有了小伞
- 它们很重 ~opposite
- 有人把它们带走 ~unsaid
?2 为什么很多地方都长着蒲公英？ | Why do dandelions grow in so many places?
≈ 种子被风吹到了很多地方 | 飞到很远的地方 | 风一吹，小伞就飞起来 | 小伞落在哪里，就在哪里安家
- 都是人种的 ~unsaid
- 蒲公英会走路 ~unsaid

# 雪
冬天，天气很冷，空中的小水珠变成了小冰花，一片片落下来，这就是雪。雪花大多有六个角。雪落在地上，像给大地盖上了一床白被子。雪下面的地不会冻得太冷，所以麦苗在雪下面也能过冬。等太阳出来，天气暖和了，雪就化成了水。
?1 雪花大多有几个角？ | How many points have most snowflakes?
= 六个 | 雪花大多有六个角
- 五个 ~unsaid
- 八个 ~unsaid
?1 雪下面的麦苗怎么样？ | What becomes of the wheat under the snow?
= 也能过冬 | 麦苗在雪下面也能过冬
- 被冻死了 ~opposite
- 开出了花 ~unsaid
?1 天气暖和了，雪会怎么样？ | What happens to snow when it gets warm?
= 化成水 | 雪就化成了水
- 变得更多 ~opposite
- 飞上天 ~unsaid
?2 雪是怎么来的？ | Where does snow come from?
= 天气冷，空中的小水珠变成了小冰花 | 空中的小水珠变成了小冰花
- 有人在天上撒白纸 ~unsaid
- 白云掉下来了 ~unsaid
?2 为什么麦苗在雪下面也能过冬？ | Why can wheat survive the winter under snow?
= 雪下面的地不会冻得太冷 | 雪下面的地不会冻得太冷
- 麦苗不怕冷 ~unsaid
- 雪是热的 ~opposite
?2 雪为什么会化成水？ | Why does snow turn to water?
= 太阳出来，天气暖和了 | 等太阳出来，天气暖和了
- 雪被人吃了 ~unsaid
- 风把雪吹走了 ~unsaid

# 月亮的样子
月亮的样子会变。有时候它圆圆的，像一个大盘子；有时候它弯弯的，像一只小船。其实月亮自己不会发光，我们看到的是太阳照亮的那一部分。那一部分有时多，有时少，所以月亮看起来一会儿圆，一会儿弯。差不多一个月，月亮就会从弯变圆，再从圆变弯。
?1 月亮圆的时候像什么？ | What is the full moon like?
= 一个大盘子 | 像一个大盘子
- 一只小船 ~other
- 一个皮球 ~unsaid
?1 月亮从弯变圆再变弯，差不多要多长时间？ | About how long does the moon take to go from thin to round and back?
= 一个月 | 差不多一个月
- 一天 ~unsaid
- 一年 ~unsaid
?1 月亮弯弯的时候像什么？ | What is a thin moon like?
= 一只小船 | 像一只小船
- 一个大盘子 ~other
- 一颗星星 ~unsaid
?2 月亮为什么一会儿圆，一会儿弯？ | Why is the moon now round, now thin?
= 我们看到的照亮的部分有时多，有时少 | 那一部分有时多，有时少
- 月亮被吃掉了一块 ~unsaid
- 月亮自己长大又变小 ~unsaid
?2 我们为什么能看见月亮？ | Why can we see the moon?
≈ 太阳照亮了它 | 我们看到的是太阳照亮的那一部分 | 其实月亮自己不会发光
- 月亮自己会发光 ~opposite
- 月亮离我们很近 ~unsaid
?2 月亮自己不会发光，它的光是从哪里来的？ | The moon makes no light; where does its light come from?
= 太阳 | 太阳照亮的那一部分
- 星星 ~unsaid
- 路灯 ~unsaid

# 种子长大
种子要长成小苗，需要水、空气和合适的温度。春天，天气变暖，雨水也多了，所以农民常在春天种地。种子喝饱了水，就会长出白白的小根，再长出绿绿的小芽。如果太干或太冷，种子就长不出来。
?1 种子先长出什么？ | What does a seed grow first?
= 白白的小根 | 就会长出白白的小根
- 绿绿的小芽 ~order
- 小花 ~unsaid
?1 种子要长成小苗，需要什么？ | What does a seed need to become a seedling?
= 水、空气和合适的温度 | 需要水、空气和合适的温度
- 只要有水 ~part
- 很多很多肥料 ~unsaid
?1 农民常在什么时候种地？ | When do farmers usually sow?
= 春天 | 所以农民常在春天种地
- 冬天 ~unsaid
- 秋天 ~unsaid
?2 农民为什么常在春天种地？ | Why do farmers usually sow in spring?
= 春天天气变暖，雨水也多 | 春天，天气变暖，雨水也多了
- 春天有很多花 ~unsaid
- 春天学校放假 ~unsaid
?2 种子为什么会长不出来？ | Why might a seed not grow?
= 太干或太冷 | 如果太干或太冷
- 天气太暖和 ~opposite
- 雨水太多 ~unsaid
?2 种子什么时候会长出小根？ | When does a seed put out its little root?
= 喝饱了水以后 | 种子喝饱了水
- 晒了太阳以后 ~unsaid
- 过了冬天以后 ~unsaid

# 风
空气动起来，就有了风。风小的时候，树叶轻轻地动；风大的时候，大树也会弯下腰。人们用风来做很多事：风能吹干洗好的衣服，还能推着风车转，发出电来。
?1 风小的时候，树叶怎么样？ | What do leaves do in a light wind?
= 轻轻地动 | 树叶轻轻地动
- 一动也不动 ~opposite
- 都落光了 ~unsaid
?1 风大的时候，大树怎么样？ | What do big trees do in a strong wind?
= 弯下腰 | 大树也会弯下腰
- 轻轻地动 ~other
- 长高了 ~unsaid
?1 风能推着什么转？ | What can the wind turn?
= 风车 | 还能推着风车转
- 汽车 ~unsaid
- 太阳 ~unsaid
?2 风是怎么来的？ | Where does wind come from?
= 空气动起来 | 空气动起来，就有了风
- 树叶动起来 ~opposite
- 太阳出来 ~unsaid
?2 洗好的衣服为什么能干？ | Why do washed clothes dry?
= 风把它们吹干了 | 风能吹干洗好的衣服
- 衣服被人拿走了 ~unsaid
- 衣服自己会走到太阳下面 ~unsaid
?2 风车为什么会转？ | Why does a windmill turn?
= 风推着它转 | 还能推着风车转
- 电让它转 ~opposite
- 有人在推它 ~unsaid

# 露珠
夏天的早上，草叶上常常有一颗颗亮亮的小水珠，这就是露珠。晚上天气变凉，空气里的水汽碰到凉凉的草叶，就变成了小水珠。太阳出来以后，天气变热，露珠又变成水汽飞走了。
?1 露珠常常在什么时候出现？ | When do dewdrops usually appear?
= 夏天的早上 | 夏天的早上，草叶上常常有一颗颗亮亮的小水珠
- 冬天的中午 ~unsaid
- 下午 ~unsaid
?1 露珠在哪里？ | Where are the dewdrops?
= 草叶上 | 草叶上常常有一颗颗亮亮的小水珠
- 天上 ~unsaid
- 河里 ~unsaid
?1 太阳出来以后，露珠怎么样了？ | What becomes of the dew when the sun is up?
= 变成水汽飞走了 | 露珠又变成水汽飞走了
- 变得更大了 ~opposite
- 变成了冰 ~unsaid
?2 草叶上为什么会有露珠？ | Why is there dew on the grass?
= 空气里的水汽碰到凉凉的草叶，变成了小水珠 | 空气里的水汽碰到凉凉的草叶，就变成了小水珠
- 晚上下了雨 ~unsaid
- 草叶自己会出水 ~unsaid
?2 为什么太阳出来，露珠就不见了？ | Why does the dew go once the sun is up?
= 天气变热，露珠变成水汽飞走了 | 太阳出来以后，天气变热
- 小鸟把露珠喝光了 ~unsaid
- 草叶把露珠吃掉了 ~unsaid
?2 露珠为什么常在晚上和早上出现？ | Why does dew form at night and in the morning?
= 晚上天气变凉 | 晚上天气变凉
- 晚上太阳最热 ~opposite
- 早上有人浇水 ~unsaid

# 小蝌蚪变青蛙
春天，青蛙妈妈在水里生下很多卵。卵变成了小蝌蚪，小蝌蚪黑黑的，有一条长尾巴，在水里游来游去。过了一些天，小蝌蚪长出了后腿，又长出了前腿，尾巴越来越短，最后不见了。小蝌蚪变成了小青蛙，跳到了岸上。
?1 小蝌蚪是什么样子的？ | What does a tadpole look like?
= 黑黑的，有一条长尾巴 | 小蝌蚪黑黑的，有一条长尾巴
- 绿绿的，有四条腿 ~unsaid
- 白白的，没有尾巴 ~opposite
?1 小蝌蚪先长出了什么腿？ | Which legs does a tadpole grow first?
= 后腿 | 小蝌蚪长出了后腿，又长出了前腿
- 前腿 ~other
- 四条腿一起长出来 ~unsaid
?1 小蝌蚪最后变成了什么？ | What does the tadpole become in the end?
= 小青蛙 | 小蝌蚪变成了小青蛙
- 小鱼 ~unsaid
- 大蝌蚪 ~unsaid
?2 小蝌蚪是从哪里来的？ | Where do tadpoles come from?
= 青蛙妈妈生下的卵变的 | 卵变成了小蝌蚪
- 从小鱼变来的 ~unsaid
- 从天上下来的 ~unsaid
?2 小青蛙为什么能跳到岸上？ | Why can the little frog leap ashore?
≈ 它长出了腿 | 长出了后腿，又长出了前腿 | 跳到了岸上
- 它的尾巴变长了 ~opposite
- 有人把它放到了岸上 ~unsaid
?2 小蝌蚪的尾巴后来怎么样了？ | What became of the tadpole's tail?
= 越来越短，最后不见了 | 尾巴越来越短，最后不见了
- 越来越长 ~opposite
- 被小鱼吃掉了 ~unsaid

# 燕子飞向南方
秋天到了，燕子一群一群地飞向南方。燕子爱吃在空中飞的小虫子。北方的冬天很冷，小虫子都不见了，燕子找不到吃的，就要飞到暖和的南方去过冬。第二年春天，北方暖和了，小虫子又多起来，燕子就飞回来了。
?1 燕子什么时候飞向南方？ | When do swallows fly south?
= 秋天 | 秋天到了，燕子一群一群地飞向南方
- 春天 ~other
- 夏天 ~unsaid
?1 燕子爱吃什么？ | What do swallows like to eat?
= 在空中飞的小虫子 | 燕子爱吃在空中飞的小虫子
- 地上的米 ~unsaid
- 树上的果子 ~unsaid
?1 燕子什么时候飞回来？ | When do swallows come back?
= 第二年春天 | 第二年春天，北方暖和了
- 冬天 ~opposite
- 秋天 ~other
?2 燕子为什么要飞到南方去？ | Why do swallows fly south?
= 北方冬天小虫子都不见了，找不到吃的 | 北方的冬天很冷，小虫子都不见了，燕子找不到吃的
- 南方的风景好看 ~unsaid
- 燕子喜欢旅行 ~unsaid
?2 燕子为什么春天又飞回来？ | Why do swallows come back in spring?
= 北方暖和了，小虫子又多起来 | 北方暖和了，小虫子又多起来
- 南方下雪了 ~unsaid
- 南方没有房子 ~unsaid
?2 冬天北方为什么没有小虫子？ | Why are there no insects in the north in winter?
= 北方的冬天很冷 | 北方的冬天很冷
- 燕子把虫子吃光了 ~unsaid
- 虫子飞到南方去了 ~unsaid

# 下雨前的蚂蚁
夏天，有时会看见一队一队的蚂蚁从低的地方往高的地方搬家。蚂蚁的洞在地下，下大雨的时候，水会流进洞里。快下雨的时候，空气变得很湿，蚂蚁能感觉到，就赶快搬到高的地方去。所以人们常说：“蚂蚁搬家，大雨要下。”
?1 蚂蚁的洞在哪里？ | Where are the ants' nests?
= 地下 | 蚂蚁的洞在地下
- 树上 ~unsaid
- 房子里 ~unsaid
?1 蚂蚁从什么地方往什么地方搬家？ | From where to where do the ants move?
= 从低的地方往高的地方 | 从低的地方往高的地方搬家
- 从高的地方往低的地方 ~opposite
- 从地下搬到水里 ~unsaid
?1 人们常说什么？ | What do people often say?
= 蚂蚁搬家，大雨要下 | 蚂蚁搬家，大雨要下
- 蚂蚁搬家，太阳出来 ~changed
- 蚂蚁搬家，天要冷了 ~changed
?2 蚂蚁为什么要往高的地方搬？ | Why do the ants move uphill?
= 下大雨时水会流进低处的洞里 | 下大雨的时候，水会流进洞里
- 高的地方吃的多 ~unsaid
- 蚂蚁喜欢爬高 ~unsaid
?2 蚂蚁为什么知道快下雨了？ | How do ants know rain is coming?
= 它们能感觉到空气变得很湿 | 空气变得很湿，蚂蚁能感觉到
- 它们听到了打雷 ~unsaid
- 它们看见了乌云 ~unsaid
?2 为什么说“蚂蚁搬家，大雨要下”？ | Why do people say ants moving means rain?
≈ 蚂蚁快下雨时才搬家 | 快下雨的时候 | 就赶快搬到高的地方去
- 蚂蚁搬家会把雨叫来 ~unsaid
- 蚂蚁每天都搬家 ~unsaid

# 雨后的蚯蚓
下过大雨以后，地上常常能看到很多蚯蚓。蚯蚓住在土里，它没有鼻子，是用身上的皮来呼吸的。下大雨时，土里灌满了水，蚯蚓喘不过气来，只好爬到地面上来。
?1 下过大雨以后，地上常常能看到什么？ | What is often seen on the ground after heavy rain?
= 很多蚯蚓 | 地上常常能看到很多蚯蚓
- 很多蚂蚁 ~unsaid
- 很多小鱼 ~unsaid
?1 蚯蚓平时住在哪里？ | Where do earthworms usually live?
= 土里 | 蚯蚓住在土里
- 水里 ~unsaid
- 树上 ~unsaid
?1 蚯蚓用什么呼吸？ | What do earthworms breathe through?
= 身上的皮 | 是用身上的皮来呼吸的
- 鼻子 ~opposite
- 嘴巴 ~unsaid
?2 下大雨时蚯蚓为什么爬出来？ | Why do earthworms come up in heavy rain?
= 土里灌满了水，喘不过气来 | 土里灌满了水，蚯蚓喘不过气来
- 它们想出来洗澡 ~unsaid
- 它们出来找吃的 ~unsaid
?2 为什么土里有了很多水，蚯蚓就不好受？ | Why does waterlogged soil trouble earthworms?
≈ 水把空气挤走了，它不能用皮呼吸了 | 是用身上的皮来呼吸的 | 喘不过气来
- 水太冷了 ~unsaid
- 水把它的家冲走了 ~unsaid
?2 平时为什么很少看到蚯蚓？ | Why are earthworms seldom seen?
= 它们住在土里 | 蚯蚓住在土里
- 它们只在晚上出来 ~unsaid
- 它们住在很远的地方 ~unsaid

# 冰化了
冬天，把一杯水放在外面，第二天水就变成了冰。这是因为天气太冷，水冷到一定的时候，就会变成冰。把冰拿回暖和的屋子里，过一会儿，冰又化成了水。水和冰其实是一样东西，冷了变成冰，热了又变回水。
?1 冬天，水放在外面会怎么样？ | What happens to water left outside in winter?
= 变成冰 | 第二天水就变成了冰
- 变热 ~opposite
- 不见了 ~unsaid
?1 冰拿回屋子里，会怎么样？ | What happens to ice brought indoors?
= 化成水 | 冰又化成了水
- 变得更硬 ~opposite
- 一直是冰 ~opposite
?1 水和冰是什么关系？ | How are water and ice related?
= 是一样东西 | 水和冰其实是一样东西
- 是两样完全不同的东西 ~opposite
- 冰是石头变的 ~unsaid
?2 水为什么会变成冰？ | Why does water turn to ice?
= 天气太冷 | 这是因为天气太冷
- 有人在水里放了东西 ~unsaid
- 水放得太久了 ~unsaid
?2 冰为什么会化成水？ | Why does ice melt?
= 屋子里暖和，冰热了 | 把冰拿回暖和的屋子里
- 冰被风吹化了 ~unsaid
- 冰放进了冰箱 ~unsaid
?2 怎样才能让水变成冰？ | How can water be made into ice?
= 让它变得很冷 | 冷了变成冰
- 让它变热 ~opposite
- 让它晒太阳 ~opposite

# 猫的胡子
猫的嘴边长着长长的胡子。猫的胡子很有用，它能感觉到身边的东西。猫进洞以前，先用胡子碰一碰洞口，胡子能过去，身子也就能过去。到了晚上，猫看不见，也能靠胡子知道前面有没有东西。
?1 猫的胡子长在哪里？ | Where do a cat's whiskers grow?
= 嘴边 | 猫的嘴边长着长长的胡子
- 头上 ~unsaid
- 脚上 ~unsaid
?1 猫进洞以前，先做什么？ | What does a cat do before squeezing through a hole?
= 用胡子碰一碰洞口 | 先用胡子碰一碰洞口
- 用脚量一量 ~unsaid
- 叫一声 ~unsaid
?1 晚上猫靠什么知道前面有没有东西？ | What tells a cat at night whether something is ahead?
= 胡子 | 也能靠胡子知道前面有没有东西
- 耳朵 ~unsaid
- 尾巴 ~unsaid
?2 猫为什么先用胡子碰洞口？ | Why does a cat test a hole with its whiskers?
= 胡子能过去，身子也就能过去 | 胡子能过去，身子也就能过去
- 胡子太长，会挡住洞口 ~unsaid
- 它想把洞口弄大 ~unsaid
?2 猫的胡子为什么很有用？ | Why are a cat's whiskers useful?
= 它能感觉到身边的东西 | 它能感觉到身边的东西
- 它很好看 ~unsaid
- 它能帮猫吃饭 ~unsaid
?2 为什么晚上猫也不会碰到东西？ | Why does a cat not bump into things at night?
≈ 它的胡子能感觉到前面的东西 | 也能靠胡子知道前面有没有东西 | 它能感觉到身边的东西
- 晚上的东西都会让开 ~unsaid
- 猫晚上不走路 ~unsaid

# 白天的星星
晚上，天上有很多星星。到了白天，星星都到哪里去了呢？其实，星星白天也在天上。白天太阳太亮了，把星星的光盖住了，我们就看不见星星了。等太阳下山，天黑了，星星就又“出来”了。
?1 白天星星在哪里？ | Where are the stars in the daytime?
= 也在天上 | 其实，星星白天也在天上
- 躲到山后面去了 ~unsaid
- 掉到地上了 ~unsaid
?1 什么时候星星又“出来”了？ | When do the stars “come out” again?
= 太阳下山，天黑了 | 等太阳下山，天黑了
- 中午 ~unsaid
- 早上太阳出来的时候 ~opposite
?1 晚上天上有什么？ | What is in the sky at night?
= 很多星星 | 晚上，天上有很多星星
- 太阳 ~unsaid
- 彩虹 ~unsaid
?2 白天为什么看不见星星？ | Why can stars not be seen by day?
= 太阳太亮了，把星星的光盖住了 | 白天太阳太亮了，把星星的光盖住了
- 星星白天去睡觉了 ~unsaid
- 白天天上没有星星 ~opposite
?2 为什么天黑了才能看见星星？ | Why are stars seen only after dark?
≈ 没有太阳的光，星星的光就显出来了 | 等太阳下山，天黑了 | 把星星的光盖住了
- 星星晚上才飞到天上 ~opposite
- 晚上星星变大了 ~unsaid
?2 “出来”为什么加上引号？ | Why is 出来 in quotation marks?
≈ 星星本来就在天上，不是真的出来 | 星星就又“出来”了 | 其实，星星白天也在天上
- 星星真的从家里走出来 ~opposite
- 这是星星说的话 ~unsaid

# 根喝水
花草树木要喝水，它们没有嘴，靠的是长在土里的根。根上有很多小小的根毛，能把土里的水吸进来，再送到叶子里。所以，给花浇水要浇在土里，不要只浇在叶子上。
?1 花草树木靠什么喝水？ | What do plants drink with?
= 长在土里的根 | 靠的是长在土里的根
- 叶子 ~unsaid
- 花 ~unsaid
?1 根上有什么？ | What is on the roots?
= 很多小小的根毛 | 根上有很多小小的根毛
- 很多小叶子 ~unsaid
- 很多小花 ~unsaid
?1 给花浇水要浇在哪里？ | Where should flowers be watered?
= 土里 | 给花浇水要浇在土里
- 只浇在叶子上 ~opposite
- 花上 ~unsaid
?2 为什么浇水要浇在土里？ | Why water the soil?
= 根在土里，根毛能把土里的水吸进来 | 能把土里的水吸进来
- 叶子不喜欢水 ~unsaid
- 土里的水好看 ~unsaid
?2 根吸进来的水送到了哪里？ | Where does the water drawn up go?
= 叶子里 | 再送到叶子里
- 只留在根里 ~opposite
- 送回土里 ~unsaid
?2 花草为什么不用嘴喝水？ | Why do plants not drink with a mouth?
= 它们没有嘴 | 它们没有嘴
- 它们不需要水 ~opposite
- 它们的嘴太小了 ~opposite

# 太阳从东边升起
每天早上，太阳从东边升起来；到了晚上，太阳从西边落下去。其实太阳并没有走动，是我们住的地球在不停地转。地球转到朝着太阳的一面，就是白天；转到背着太阳的一面，就是晚上。
?1 太阳每天从哪边升起来？ | From where does the sun rise each day?
= 东边 | 太阳从东边升起来
- 西边 ~other
- 南边 ~unsaid
?1 晚上太阳从哪边落下去？ | Where does the sun set?
= 西边 | 太阳从西边落下去
- 东边 ~other
- 北边 ~unsaid
?1 地球朝着太阳的一面是什么时候？ | What time is it on the side facing the sun?
= 白天 | 转到朝着太阳的一面，就是白天
- 晚上 ~other
- 半夜 ~unsaid
?2 为什么我们看到太阳东升西落？ | Why do we see the sun rise and set?
= 地球在不停地转 | 是我们住的地球在不停地转
- 太阳每天绕着我们走 ~opposite
- 风把太阳吹走了 ~unsaid
?2 为什么会有白天和晚上？ | Why are there day and night?
= 地球转着，一面朝着太阳，一面背着太阳 | 转到朝着太阳的一面，就是白天；转到背着太阳的一面，就是晚上
- 太阳晚上去睡觉了 ~unsaid
- 月亮把太阳挡住了 ~unsaid
?2 太阳真的从东边走到西边了吗？ | Does the sun really travel east to west?
= 没有，太阳并没有走动 | 其实太阳并没有走动
- 是的，太阳每天走一圈 ~opposite
- 太阳只在白天走 ~opposite
`;
