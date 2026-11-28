// The texts of the reading topics of grade 1 (docs/chinese-curriculum.md §18.9), written for this subject. The format is that of parsePieces in topic-kit.ts: a
// question's wrong options carry the reason they are wrong.

/** RHYMES are the nursery rhymes and children's verse of reading-1-rhymes. */
export const RHYMES = `
# 小花猫
小花猫，喵喵叫，
天天早上睡懒觉。
妈妈叫它快起床，
它说：“再睡一会儿好。”
?1 小花猫天天早上做什么？ | What does the little cat do every morning?
= 睡懒觉 | 天天早上睡懒觉
- 吃小鱼 ~life
- 洗脸 ~unsaid
?1 谁叫小花猫起床？ | Who tells the little cat to get up?
= 妈妈 | 妈妈叫它快起床
- 爸爸 ~who
- 小花猫自己 ~who
?1 小花猫想怎么样？ | What does the little cat want?
= 再睡一会儿 | 再睡一会儿好
- 快快起床 ~opposite
- 去吃早饭 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 叫、觉、好 | 天天早上睡懒觉
- 叫、床、好 ~mixed
- 猫、天、上 ~notend
?2 和“叫”押韵的是哪个字？ | Which character rhymes with 叫?
= 觉 | 天天早上睡懒觉
- 床 ~rhyme
- 妈 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ao | 小花猫，喵喵叫
- ang ~final
- a ~final

# 下雨了
下雨了，下雨了，
小狗小鸡回到家。
小狗说：“我不怕。”
小鸡说：“我要找妈妈。”
?1 下雨了，谁回到了家？ | It rains; who goes home?
= 小狗和小鸡 | 小狗小鸡回到家
- 小猫和小鸟 ~who
- 只有小狗 ~part
?1 谁说“我不怕”？ | Who says it is not afraid?
= 小狗 | 小狗说：“我不怕。”
- 小鸡 ~who
- 妈妈 ~who
?1 小鸡想做什么？ | What does the chick want to do?
= 找妈妈 | 我要找妈妈
- 去玩水 ~unsaid
- 回到家 ~other
?2 和“家”押韵的是哪个字？ | Which character rhymes with 家?
= 怕 | 小狗说：“我不怕。”
- 雨 ~rhyme
- 鸡 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 家、怕、妈 | 小狗小鸡回到家
- 了、家、怕 ~mixed
- 狗、说、鸡 ~notend
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= a | 小狗小鸡回到家
- e ~final
- i ~final

# 月亮
月亮高高在天上，
照着小河照着窗。
小河里面有月亮，
我的窗前也有光。
?1 月亮在哪里？ | Where is the moon?
= 天上 | 月亮高高在天上
- 树上 ~unsaid
- 小河里 ~other
?1 月亮照着什么？ | What does the moon shine on?
= 小河和窗 | 照着小河照着窗
- 只有小河 ~part
- 小船 ~unsaid
?1 窗前有什么？ | What is in front of the window?
= 光 | 我的窗前也有光
- 小河 ~unsaid
- 小船 ~unsaid
?2 和“光”押韵的是哪个字？ | Which character rhymes with 光?
= 窗 | 照着小河照着窗
- 河 ~rhyme
- 前 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 上、窗、亮、光 | 月亮高高在天上
- 高、河、面、前 ~notend
- 上、河、亮、光 ~mixed
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ang | 月亮高高在天上
- an ~final
- a ~final

# 小鸟
小鸟小鸟起得早，
飞到树上叫叫叫。
叫醒小草和小花，
大家一起来做操。
?1 小鸟飞到了哪里？ | Where does the little bird fly?
= 树上 | 飞到树上叫叫叫
- 河边 ~unsaid
- 草地上 ~unsaid
?1 小鸟叫醒了谁？ | Whom does the little bird wake up?
= 小草和小花 | 叫醒小草和小花
- 只有小花 ~part
- 小猫 ~who
?1 大家一起来做什么？ | What do they all do together?
= 做操 | 大家一起来做操
- 唱歌 ~unsaid
- 叫叫叫 ~other
?2 哪几个字押韵？ | Which characters rhyme?
= 早、叫、操 | 小鸟小鸟起得早
- 早、花、操 ~mixed
- 鸟、草、到 ~notend
?2 哪一句末尾的字不押韵？ | Which line does not end in the rhyme?
= 叫醒小草和小花 | 叫醒小草和小花
- 小鸟小鸟起得早 ~rhymes
- 大家一起来做操 ~rhymes
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ao | 小鸟小鸟起得早
- ou ~final
- a ~final

# 春天来
春天来，天气暖，
小草绿，花儿鲜。
小朋友，去公园，
跑跑跳跳真好玩。
?1 春天来了，天气怎么样？ | What is the weather like when spring comes?
= 天气暖 | 春天来，天气暖
- 天气冷 ~opposite
- 天天下雨 ~unsaid
?1 小朋友去了哪里？ | Where do the children go?
= 公园 | 小朋友，去公园
- 学校 ~unsaid
- 河边 ~unsaid
?1 小朋友在公园里做什么？ | What do the children do in the park?
= 跑跑跳跳 | 跑跑跳跳真好玩
- 看书 ~unsaid
- 种花 ~unsaid
?2 和“园”押韵的是哪个字？ | Which character rhymes with 园?
= 玩 | 跑跑跳跳真好玩
- 来 ~rhyme
- 绿 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 暖、鲜、园、玩 | 春天来，天气暖
- 来、绿、友、跳 ~notend
- 暖、鲜、绿、玩 ~mixed
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= an | 跑跑跳跳真好玩
- ang ~final
- ai ~final

# 我的家
我的家，真不大，
有爸爸，有妈妈。
还有一只小花猫，
天天陪我说说话。
?1 我的家大不大？ | Is my home big?
= 不大 | 我的家，真不大
- 很大 ~opposite
- 有很多房间 ~unsaid
?1 家里还有一只什么？ | What animal is also at home?
= 小花猫 | 还有一只小花猫
- 小白兔 ~unsaid
- 小黄狗 ~unsaid
?1 小花猫天天做什么？ | What does the cat do every day?
= 陪我说话 | 天天陪我说说话
- 吃小鱼 ~life
- 睡大觉 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 大、妈、话 | 我的家，真不大
- 大、猫、话 ~mixed
- 家、爸、花 ~notend
?2 哪一句末尾的字不押韵？ | Which line does not end in the rhyme?
= 还有一只小花猫 | 还有一只小花猫
- 有爸爸，有妈妈 ~rhymes
- 天天陪我说说话 ~rhymes
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= a | 天天陪我说说话
- ao ~final
- e ~final

# 叶子
秋天到，叶子红，
叶子飞在半空中。
飞呀飞，飞不动，
躺在地上睡一冬。
?1 秋天到了，叶子是什么颜色？ | In autumn, what colour are the leaves?
= 红色 | 秋天到，叶子红
- 黄色 ~life
- 绿色 ~unsaid
?1 叶子飞在哪里？ | Where do the leaves fly?
= 半空中 | 叶子飞在半空中
- 小河里 ~unsaid
- 树上 ~unsaid
?1 叶子最后躺在哪里？ | Where do the leaves lie at last?
= 地上 | 躺在地上睡一冬
- 半空中 ~other
- 河里 ~unsaid
?2 和“红”押韵的是哪个字？ | Which character rhymes with 红?
= 冬 | 躺在地上睡一冬
- 天 ~rhyme
- 子 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 红、中、动、冬 | 秋天到，叶子红
- 到、红、中、冬 ~mixed
- 天、子、飞、上 ~notend
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ong | 叶子飞在半空中
- en ~final
- o ~final

# 小红笔
我有一支小红笔，
写字画画都可以。
写个一，写个七，
画只小鸟画只鸡。
?1 我有一支什么笔？ | What pen do I have?
= 小红笔 | 我有一支小红笔
- 小黄笔 ~unsaid
- 大黑笔 ~unsaid
?1 这支笔可以做什么？ | What can the pen do?
= 写字画画 | 写字画画都可以
- 只能写字 ~part
- 唱歌 ~unsaid
?1 我画了什么？ | What do I draw?
= 小鸟和鸡 | 画只小鸟画只鸡
- 只画了小鸟 ~part
- 一和七 ~other
?2 和“笔”押韵的是哪个字？ | Which character rhymes with 笔?
= 鸡 | 画只小鸟画只鸡
- 鸟 ~rhyme
- 字 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 笔、以、七、鸡 | 我有一支小红笔
- 笔、画、七、鸡 ~mixed
- 有、字、个、鸟 ~notend
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= i | 画只小鸟画只鸡
- u ~final
- ü ~final

# 小黄牛
小黄牛，慢慢走，
走到河边点点头。
河边小草多又多，
吃饱喝足不想走。
?1 小黄牛走得怎么样？ | How does the little ox walk?
= 慢慢地走 | 小黄牛，慢慢走
- 走得很快 ~opposite
- 跑跑跳跳 ~unsaid
?1 小黄牛走到了哪里？ | Where does the little ox walk to?
= 河边 | 走到河边点点头
- 山上 ~unsaid
- 家里 ~unsaid
?1 河边有什么？ | What is by the river?
= 很多小草 | 河边小草多又多
- 很多小鱼 ~life
- 很多小花 ~unsaid
?2 和“头”押韵的是哪个字？ | Which character rhymes with 头?
= 走 | 小黄牛，慢慢走
- 多 ~rhyme
- 草 ~rhyme
?2 哪一句末尾的字不押韵？ | Which line does not end in the rhyme?
= 河边小草多又多 | 河边小草多又多
- 走到河边点点头 ~rhymes
- 吃饱喝足不想走 ~rhymes
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ou | 走到河边点点头
- uo ~final
- ao ~final

# 快快来
小朋友，快快来，
一起拍手站一排。
你唱歌，我跳舞，
大家都说真可爱。
?1 小朋友站成了什么样子？ | How do the children stand?
= 一排 | 一起拍手站一排
- 一圈 ~unsaid
- 两排 ~unsaid
?1 谁跳舞？ | Who dances?
= 我 | 你唱歌，我跳舞
- 你 ~who
- 大家 ~who
?1 大家都说什么？ | What does everyone say?
= 真可爱 | 大家都说真可爱
- 真好玩 ~unsaid
- 快快来 ~other
?2 和“来”押韵的是哪个字？ | Which character rhymes with 来?
= 排 | 一起拍手站一排
- 舞 ~rhyme
- 歌 ~rhyme
?2 哪几个字押韵？ | Which characters rhyme?
= 来、排、爱 | 小朋友，快快来
- 来、舞、爱 ~mixed
- 拍、手、歌 ~notend
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ai | 大家都说真可爱
- a ~final
- ei ~final

# 小青蛙
小青蛙，大嘴巴，
坐在荷叶上说话。
天天唱歌不回家，
晚上睡在荷叶下。
?1 小青蛙坐在哪里说话？ | Where does the little frog sit and talk?
= 荷叶上 | 坐在荷叶上说话
- 大树上 ~unsaid
- 河边 ~unsaid
?1 小青蛙天天做什么？ | What does the little frog do every day?
= 唱歌 | 天天唱歌不回家
- 捉小鱼 ~unsaid
- 回家睡觉 ~opposite
?1 小青蛙晚上睡在哪里？ | Where does the little frog sleep at night?
= 荷叶下 | 晚上睡在荷叶下
- 家里 ~opposite
- 荷叶上 ~other
?2 哪几个字押韵？ | Which characters rhyme?
= 巴、话、家、下 | 坐在荷叶上说话
- 巴、话、歌、下 ~mixed
- 蛙、叶、天 ~notend
?2 和“家”押韵的是哪个字？ | Which character rhymes with 家?
= 下 | 晚上睡在荷叶下
- 歌 ~rhyme
- 天 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= a | 小青蛙，大嘴巴
- e ~final
- ao ~final

# 小白兔
小白兔，白又白，
一跳一跳跑过来。
爱吃青草爱吃菜，
大家看了都喜爱。
?1 小白兔是什么颜色的？ | What colour is the little rabbit?
= 白色的 | 小白兔，白又白
- 黑色的 ~unsaid
- 黄色的 ~unsaid
?1 小白兔怎样跑过来？ | How does the little rabbit come?
= 一跳一跳 | 一跳一跳跑过来
- 慢慢地爬 ~unsaid
- 飞过来 ~unsaid
?1 小白兔爱吃什么？ | What does the little rabbit like to eat?
= 青草和菜 | 爱吃青草爱吃菜
- 只爱吃青草 ~part
- 小鱼 ~life
?2 哪几个字押韵？ | Which characters rhyme?
= 白、来、菜、爱 | 一跳一跳跑过来
- 白、来、草、爱 ~mixed
- 兔、跳、吃 ~notend
?2 和“来”押韵的是哪个字？ | Which character rhymes with 来?
= 菜 | 爱吃青草爱吃菜
- 草 ~rhyme
- 跳 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ai | 小白兔，白又白
- ao ~final
- u ~final

# 大公鸡
大公鸡，有力气，
天还没亮就早起。
叫醒太阳叫醒我，
我和公鸡比一比。
?1 大公鸡什么时候起来？ | When does the rooster get up?
= 天还没亮的时候 | 天还没亮就早起
- 太阳下山的时候 ~unsaid
- 中午的时候 ~unsaid
?1 大公鸡叫醒了谁？ | Whom does the rooster wake?
= 太阳和我 | 叫醒太阳叫醒我
- 只有太阳 ~part
- 小花猫 ~who
?1 “我”要和谁比一比？ | With whom will the speaker have a contest?
= 公鸡 | 我和公鸡比一比
- 太阳 ~who
- 妈妈 ~who
?2 哪几个字押韵？ | Which characters rhyme?
= 气、起、比 | 天还没亮就早起
- 气、起、我 ~mixed
- 鸡、亮、阳 ~notend
?2 和“起”押韵的是哪个字？ | Which character rhymes with 起?
= 比 | 我和公鸡比一比
- 我 ~rhyme
- 亮 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= i | 大公鸡，有力气
- o ~final
- ang ~final

# 小星星
小星星，亮又明，
好像天上的眼睛。
晚上出来看着我，
我也抬头看星星。
?1 小星星怎么样？ | What are the little stars like?
= 亮又明 | 小星星，亮又明
- 黑黑的 ~unsaid
- 红红的 ~unsaid
?1 小星星好像什么？ | What are the little stars like, the verse says?
= 天上的眼睛 | 好像天上的眼睛
- 天上的灯 ~changed
- 小花 ~unsaid
?1 小星星什么时候出来？ | When do the little stars come out?
= 晚上 | 晚上出来看着我
- 早上 ~unsaid
- 中午 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 明、睛、星 | 好像天上的眼睛
- 明、睛、我 ~mixed
- 天、出、抬 ~notend
?2 和“明”押韵的是哪个字？ | Which character rhymes with 明?
= 星 | 我也抬头看星星
- 我 ~rhyme
- 天 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ing | 小星星，亮又明
- ang ~final
- an ~final

# 花伞
下雨了，打花伞，
我和妹妹走得慢。
雨水打在伞上面，
大家都说真好看。
?1 下雨了，“我”打着什么？ | It rains; what does the speaker hold up?
= 花伞 | 下雨了，打花伞
- 雨衣 ~unsaid
- 帽子 ~unsaid
?1 “我”和谁一起走？ | With whom does the speaker walk?
= 妹妹 | 我和妹妹走得慢
- 妈妈 ~who
- 哥哥 ~who
?1 雨水打在哪里？ | Where does the rain fall?
= 伞上面 | 雨水打在伞上面
- 头上 ~unsaid
- 窗户上 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 伞、慢、面、看 | 我和妹妹走得慢
- 伞、慢、水、看 ~mixed
- 雨、妹、打 ~notend
?2 和“伞”押韵的是哪个字？ | Which character rhymes with 伞?
= 慢 | 我和妹妹走得慢
- 了 ~rhyme
- 雨 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= an | 下雨了，打花伞
- a ~final
- u ~final

# 水里的小鱼
小鱼小鱼水里游，
游来游去点点头。
小鸟飞来说你好，
我们一起做朋友。
?1 小鱼在哪里游？ | Where does the little fish swim?
= 水里 | 小鱼小鱼水里游
- 天上 ~unsaid
- 树上 ~unsaid
?1 谁飞来说你好？ | Who flies over and says hello?
= 小鸟 | 小鸟飞来说你好
- 小鱼 ~who
- 小猫 ~who
?1 小鱼和小鸟要做什么？ | What will the fish and the bird be?
= 做朋友 | 我们一起做朋友
- 一起睡觉 ~unsaid
- 一起吃饭 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 游、头、友 | 游来游去点点头
- 游、头、好 ~mixed
- 鱼、点、飞 ~notend
?2 和“头”押韵的是哪个字？ | Which character rhymes with 头?
= 友 | 我们一起做朋友
- 好 ~rhyme
- 鱼 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ou | 小鱼小鱼水里游
- ao ~final
- u ~final

# 红灯绿灯
红灯亮，停一停，
绿灯亮了再前行。
小朋友，要记清，
过马路时看灯明。
?1 红灯亮了要怎么做？ | What does one do at a red light?
= 停一停 | 红灯亮，停一停
- 快快走 ~opposite
- 跑过去 ~opposite
?1 什么时候可以往前走？ | When may one go ahead?
= 绿灯亮了 | 绿灯亮了再前行
- 红灯亮了 ~opposite
- 天黑了 ~unsaid
?1 过马路的时候要看什么？ | What does one watch when crossing the road?
= 灯 | 过马路时看灯明
- 小鸟 ~unsaid
- 天空 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 停、行、清、明 | 绿灯亮了再前行
- 停、行、友、明 ~mixed
- 灯、亮、朋 ~notend
?2 和“行”押韵的是哪个字？ | Which character rhymes with 行?
= 清 | 小朋友，要记清
- 友 ~rhyme
- 路 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ing | 红灯亮，停一停
- ang ~final
- ou ~final

# 我的小书包
小书包，真可爱，
书和笔都放进来。
天天背它上学去，
我和书包不分开。
?1 小书包怎么样？ | What is the school bag like?
= 真可爱 | 小书包，真可爱
- 很旧了 ~unsaid
- 很重 ~unsaid
?1 什么放进了书包？ | What goes into the bag?
= 书和笔 | 书和笔都放进来
- 只有书 ~part
- 苹果 ~unsaid
?1 “我”天天背着书包去哪里？ | Where does the speaker carry the bag every day?
= 上学 | 天天背它上学去
- 去公园 ~unsaid
- 去外婆家 ~unsaid
?2 哪几个字押韵？ | Which characters rhyme?
= 爱、来、开 | 书和笔都放进来
- 爱、来、去 ~mixed
- 包、笔、学 ~notend
?2 和“爱”押韵的是哪个字？ | Which character rhymes with 爱?
= 开 | 我和书包不分开
- 去 ~rhyme
- 包 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ai | 小书包，真可爱
- ao ~final
- u ~final

# 太阳
太阳出来红又亮，
照着高山照着房。
小鸟醒来把歌唱，
我也醒来下了床。
?1 太阳出来是什么样子？ | What is the sun like when it rises?
= 红又亮 | 太阳出来红又亮
- 白白的 ~unsaid
- 黑黑的 ~unsaid
?1 太阳照着什么？ | What does the sun shine on?
= 高山和房 | 照着高山照着房
- 只有高山 ~part
- 小河 ~unsaid
?1 小鸟醒来做什么？ | What does the bird do on waking?
= 唱歌 | 小鸟醒来把歌唱
- 吃虫子 ~life
- 下了床 ~other
?2 哪几个字押韵？ | Which characters rhyme?
= 亮、房、唱、床 | 照着高山照着房
- 亮、房、来、床 ~mixed
- 阳、山、鸟 ~notend
?2 和“房”押韵的是哪个字？ | Which character rhymes with 房?
= 床 | 我也醒来下了床
- 来 ~rhyme
- 山 ~rhyme
?2 押韵的字，读起来末尾都是哪个音？ | The characters that rhyme all end in which sound?
= ang | 太阳出来红又亮
- an ~final
- ai ~final

# 拍手歌
你拍一，我拍一，
我们都是好朋友。
你拍二，我拍二，
大家一起拍拍手。
?1 “我们”都是什么？ | What are “we” all?
= 好朋友 | 我们都是好朋友
- 好兄弟 ~changed
- 小老师 ~unsaid
?1 拍到二，大家做什么？ | At the count of two, what does everyone do?
= 一起拍拍手 | 大家一起拍拍手
- 坐下来休息 ~unsaid
- 一起去吃饭 ~unsaid
?1 这首儿歌里，大家在做什么游戏？ | What game is played in the verse?
= 拍手 | 你拍一，我拍一
- 跳绳 ~unsaid
- 捉迷藏 ~unsaid
?2 和“友”押韵的是哪个字？ | Which character rhymes with 友?
= 手 | 大家一起拍拍手
- 一 ~rhyme
- 二 ~rhyme
?2 第二句和第四句末尾押韵的是哪两个字？ | Which two characters rhyme at the ends of lines two and four?
= 友、手 | 我们都是好朋友
- 友、二 ~mixed
- 们、家 ~notend
?2 “友”和“手”读起来末尾都是哪个音？ | 友 and 手 both end in which sound?
= ou | 大家一起拍拍手
- i ~final
- er ~final
`;

/** STORIES are the short stories of reading-1-stories. */
export const STORIES = `
# 一把伞
下雨了，小兔没有带伞。小熊看见了，说：“我们一起打我的伞吧！”小兔笑着说：“谢谢你！”两个好朋友打着一把伞，一起走回家。
?1 下雨了，谁没有带伞？ | It rains; who has no umbrella?
= 小兔 | 小兔没有带伞
- 小熊 ~who
- 小猫 ~who
?1 小熊说了什么？ | What does the little bear say?
= 我们一起打我的伞吧 | 我们一起打我的伞吧
- 谢谢你 ~other
- 你快回家吧 ~unsaid
?1 最后它们怎么回家？ | How do they go home in the end?
= 打着一把伞，一起走回家 | 打着一把伞，一起走回家
- 一个一个跑回家 ~unsaid
- 坐车回家 ~unsaid
?2 “小兔没有带伞”，“带”是什么意思？ | In this sentence, what does 带 mean?
= 随身拿着 | 小兔没有带伞
- 走在前面领着 ~sense
- 一条带子 ~sense
?2 “笑着说”是怎么说？ | How does one speak when one 笑着说?
= 高高兴兴地说 | 小兔笑着说
- 哭着说 ~opposite
- 大声地喊 ~sense
?2 “两个好朋友”说的是谁？ | Who are the two good friends?
≈ 小兔和小熊 | 两个好朋友 | 小兔没有带伞 | 小熊看见了
- 小兔和小猫 ~who
- 小熊和妈妈 ~who

# 找虫子
早上，小鸡跟着妈妈去草地上找虫子。小鸡找了很久，一条也没找到。妈妈说：“别急，看看草下面。”小鸡低头一看，真的有一条小虫子！
?1 小鸡跟着谁去找虫子？ | Whom does the chick go with to look for worms?
= 妈妈 | 小鸡跟着妈妈
- 爸爸 ~who
- 小狗 ~who
?1 小鸡去哪里找虫子？ | Where does the chick look for worms?
= 草地上 | 去草地上找虫子
- 河边 ~unsaid
- 树上 ~unsaid
?1 最后小鸡在哪里找到了虫子？ | Where does the chick find a worm in the end?
= 草下面 | 看看草下面
- 树下面 ~unsaid
- 河里 ~unsaid
?2 “找了很久”是什么意思？ | What does 找了很久 mean?
= 找了很长时间 | 小鸡找了很久
- 找了一会儿 ~opposite
- 找到了很多 ~sense
?2 “别急”是什么意思？ | What does 别急 mean?
= 不要着急 | 别急
- 别走 ~sense
- 快一点 ~opposite
?2 “低头一看”，是往哪里看？ | Where does one look when one 低头一看?
= 往下看 | 小鸡低头一看
- 往上看 ~opposite
- 往后看 ~sense

# 大苹果
秋天，小熊在山上找到一个大苹果。苹果太大了，小熊搬不动。小猴、小兔都跑来帮忙，大家一起把苹果搬回了家。小熊说：“我们一起吃吧！”
?1 小熊在哪里找到了苹果？ | Where does the little bear find the apple?
= 山上 | 小熊在山上找到一个大苹果
- 河边 ~unsaid
- 家里 ~unsaid
?1 小熊为什么搬不动苹果？ | Why can the little bear not move the apple?
= 苹果太大了 | 苹果太大了
- 小熊生病了 ~unsaid
- 苹果太小了 ~opposite
?1 谁来帮小熊？ | Who comes to help the little bear?
= 小猴和小兔 | 小猴、小兔都跑来帮忙
- 只有小猴 ~part
- 小鸡和小狗 ~who
?2 “搬不动”是什么意思？ | What does 搬不动 mean?
= 没有力气把它搬走 | 小熊搬不动
- 不想搬 ~sense
- 搬得很快 ~opposite
?2 “帮忙”是什么意思？ | What does 帮忙 mean?
= 帮着一起做 | 都跑来帮忙
- 一起去玩 ~sense
- 来看一看 ~sense
?2 “大家一起把苹果搬回了家”，“大家”是谁？ | Who are 大家 in this sentence?
≈ 小熊、小猴和小兔 | 大家一起把苹果搬回了家 | 小熊搬不动 | 小猴、小兔都跑来帮忙
- 小猴和小兔 ~part
- 小熊和妈妈 ~who

# 小鱼和小鸟
小鱼住在河里，小鸟住在树上。小鱼说：“河里真好，我可以游来游去。”小鸟说：“天上真好，我可以飞来飞去。”它们都很喜欢自己的家。
?1 小鱼住在哪里？ | Where does the little fish live?
= 河里 | 小鱼住在河里
- 树上 ~other
- 天上 ~unsaid
?1 小鸟说天上哪里好？ | Why does the little bird say the sky is good?
= 可以飞来飞去 | 我可以飞来飞去
- 可以游来游去 ~other
- 有很多虫子 ~unsaid
?1 它们喜欢什么？ | What do they like?
= 自己的家 | 它们都很喜欢自己的家
- 别人的家 ~opposite
- 一起玩 ~unsaid
?2 “游来游去”是什么意思？ | What does 游来游去 mean?
= 一会儿游到这边，一会儿游到那边 | 我可以游来游去
- 游过来就不动了 ~sense
- 只往前面游 ~sense
?2 “它们都很喜欢自己的家”，“它们”是谁？ | Who are 它们 in this sentence?
≈ 小鱼和小鸟 | 它们都很喜欢自己的家 | 小鱼住在河里，小鸟住在树上
- 只有小鱼 ~part
- 小鸟和小猫 ~who
?2 “河里真好”，“真好”是什么意思？ | What does 真好 mean here?
= 非常好 | 河里真好
- 不太好 ~opposite
- 是真的吗 ~sense

# 小黄狗
明明在公园里踢球。球一下子飞到了花的后面，明明找不到了。一只小黄狗跑过去，把球带了回来。明明高兴地说：“谢谢你，小黄狗！”
?1 明明在哪里踢球？ | Where does Mingming play football?
= 公园里 | 明明在公园里踢球
- 学校里 ~unsaid
- 家门口 ~unsaid
?1 球飞到了哪里？ | Where does the ball fly to?
= 花的后面 | 球一下子飞到了花的后面
- 树上 ~unsaid
- 河里 ~unsaid
?1 谁把球带了回来？ | Who brings the ball back?
= 小黄狗 | 一只小黄狗跑过去
- 明明 ~who
- 小花猫 ~who
?2 “一下子”是什么意思？ | What does 一下子 mean?
= 很快，时间很短 | 球一下子飞到了花的后面
- 慢慢地 ~opposite
- 一个下午 ~sense
?2 “把球带了回来”是什么意思？ | What does 把球带了回来 mean?
= 拿着球送回来 | 把球带了回来
- 把球拿走了 ~opposite
- 走在前面领路 ~sense
?2 “高兴地说”是怎么说？ | How does one speak when one 高兴地说?
= 开开心心地说 | 明明高兴地说
- 难过地说 ~opposite
- 小声地说 ~sense

# 下雪了
早上，小红打开窗，看见外面一片白。下雪了！她和弟弟穿上大衣，跑到外面去堆雪人。雪人有大大的头，还有红红的鼻子。
?1 小红打开窗，看见了什么？ | What does Xiaohong see when she opens the window?
= 外面一片白 | 看见外面一片白
- 太阳出来了 ~unsaid
- 一只小鸟 ~unsaid
?1 小红和谁一起去堆雪人？ | With whom does Xiaohong make a snowman?
= 弟弟 | 她和弟弟穿上大衣
- 妹妹 ~who
- 妈妈 ~who
?1 雪人的鼻子是什么颜色的？ | What colour is the snowman's nose?
= 红色 | 还有红红的鼻子
- 白色 ~unsaid
- 黑色 ~unsaid
?2 “外面一片白”是什么意思？ | What does 外面一片白 mean?
= 外面到处都是白色 | 看见外面一片白
- 外面有一张白纸 ~sense
- 外面只有一点白 ~opposite
?2 “大大的头”是说头怎么样？ | What does 大大的头 say about the head?
= 很大 | 雪人有大大的头
- 很小 ~opposite
- 很高 ~sense
?2 “跑到外面去”，“外面”是哪里？ | Where is 外面 here?
= 家的外面 | 跑到外面去堆雪人
- 窗子里面 ~opposite
- 学校里面 ~sense

# 门前的小树
春天，爸爸和我在门前种了小树。我天天给它浇水。小树一天天长高了，长出了绿绿的叶子。我和小树都长大了。
?1 小树种在哪里？ | Where is the little tree planted?
= 门前 | 在门前种了小树
- 河边 ~unsaid
- 山上 ~unsaid
?1 谁和我一起种树？ | Who plants the tree with me?
= 爸爸 | 爸爸和我
- 妈妈 ~who
- 爷爷 ~who
?1 我天天为小树做什么？ | What do I do for the tree every day?
= 给它浇水 | 我天天给它浇水
- 给它唱歌 ~unsaid
- 摘它的叶子 ~unsaid
?2 “一天天长高了”是什么意思？ | What does 一天天长高了 mean?
= 每天都长高一点 | 小树一天天长高了
- 一天就长得很高 ~sense
- 一天比一天矮 ~opposite
?2 “绿绿的叶子”是什么样的叶子？ | What are 绿绿的叶子 like?
= 颜色很绿的叶子 | 长出了绿绿的叶子
- 黄黄的叶子 ~sense
- 很大的叶子 ~sense
?2 “我和小树都长大了”，“都”是什么意思？ | What does 都 mean in this sentence?
= 两个全是这样 | 我和小树都长大了
- 只有一个 ~opposite
- 首都的“都” ~sense

# 排队
课间，同学们排队喝水。小明来晚了，他没有走到前面去，站到了最后面。老师看见了，笑着说：“小明真懂事！”
?1 同学们排队做什么？ | What do the pupils queue for?
= 喝水 | 同学们排队喝水
- 上课 ~unsaid
- 吃饭 ~unsaid
?1 小明站到了哪里？ | Where does Xiaoming stand?
= 最后面 | 站到了最后面
- 最前面 ~opposite
- 中间 ~unsaid
?1 谁说小明真懂事？ | Who says Xiaoming is sensible?
= 老师 | 老师看见了
- 同学们 ~who
- 妈妈 ~who
?2 “来晚了”是什么意思？ | What does 来晚了 mean?
= 来得比别人迟 | 小明来晚了
- 晚上才来 ~sense
- 来得很早 ~opposite
?2 “懂事”是什么意思？ | What does 懂事 mean?
= 明白道理，做得对 | 小明真懂事
- 会做很多事 ~sense
- 事情很多 ~sense
?2 “课间”是什么时候？ | When is 课间?
= 两节课中间休息的时候 | 课间，同学们排队喝水
- 上课的时候 ~sense
- 放学以后 ~sense

# 一张画
今天是奶奶的生日。我画了一张画送给奶奶，画上有奶奶，还有我。奶奶看了，笑得合不上嘴，说：“这是我最喜欢的礼物！”
?1 今天是谁的生日？ | Whose birthday is it today?
= 奶奶 | 今天是奶奶的生日
- 爷爷 ~who
- 我 ~who
?1 我送给奶奶什么？ | What do I give Grandma?
= 一张画 | 我画了一张画送给奶奶
- 一个蛋糕 ~life
- 一本书 ~unsaid
?1 画上有谁？ | Who is in the picture?
= 奶奶和我 | 画上有奶奶，还有我
- 只有奶奶 ~part
- 爷爷和我 ~who
?2 “笑得合不上嘴”是什么意思？ | What does 笑得合不上嘴 mean?
= 非常高兴 | 笑得合不上嘴
- 嘴巴疼 ~sense
- 有点难过 ~opposite
?2 “礼物”是什么？ | What is a 礼物?
= 送给别人的东西 | 这是我最喜欢的礼物
- 买来吃的东西 ~sense
- 画画用的笔 ~sense
?2 “最喜欢”是什么意思？ | What does 最喜欢 mean?
= 比别的都喜欢 | 这是我最喜欢的礼物
- 有一点喜欢 ~sense
- 不喜欢 ~opposite

# 过河
小羊要过河，可是河上没有桥。老黄牛走过来说：“坐到我的背上来吧！”小羊坐在老黄牛背上，一会儿就过了河。
?1 小羊要做什么？ | What does the little sheep want to do?
= 过河 | 小羊要过河
- 找妈妈 ~unsaid
- 吃草 ~life
?1 小羊为什么过不了河？ | Why can the little sheep not cross?
= 河上没有桥 | 可是河上没有桥
- 河水太冷了 ~unsaid
- 小羊太小了 ~unsaid
?1 谁帮小羊过了河？ | Who helps the little sheep cross?
= 老黄牛 | 老黄牛走过来说
- 小熊 ~who
- 小狗 ~who
?2 “可是河上没有桥”，“可是”是什么意思？ | What does 可是 mean here?
= 但是 | 可是河上没有桥
- 可以 ~sense
- 是的 ~sense
?2 “一会儿”是什么意思？ | What does 一会儿 mean?
= 很短的时间 | 一会儿就过了河
- 一整天 ~opposite
- 一次 ~sense
?2 “坐到我的背上来吧”，“背上”是哪里？ | Where is 背上 here?
= 后背的上面 | 坐到我的背上来吧
- 背书的时候 ~sense
- 头的上面 ~sense

# 小猫找朋友
小猫一个人在家，觉得很没意思。它走到门外，看见小狗在草地上玩球。小猫问：“我可以和你一起玩吗？”小狗说：“好啊！”两个好朋友玩了一下午，玩得很开心。
?1 小猫在家觉得怎么样？ | How does the kitten feel at home?
= 很没意思 | 觉得很没意思
- 很开心 ~other
- 很害怕 ~unsaid
?1 小狗在草地上做什么？ | What is the puppy doing on the grass?
= 玩球 | 看见小狗在草地上玩球
- 睡觉 ~unsaid
- 吃饭 ~unsaid
?1 它们玩了多久？ | How long do they play?
= 一下午 | 两个好朋友玩了一下午
- 一会儿 ~changed
- 一个晚上 ~changed
?2 “一个人在家”是什么意思？ | What does 一个人在家 mean?
= 家里只有小猫自己 | 小猫一个人在家
- 家里有很多人 ~opposite
- 小猫变成了人 ~sense
?2 “好啊”说明小狗怎么样？ | What does 好啊 show about the puppy?
= 愿意一起玩 | 小狗说：“好啊！”
- 不想一起玩 ~opposite
- 想回家睡觉 ~sense
?2 “两个好朋友”说的是谁？ | Who are the two good friends?
≈ 小猫和小狗 | 两个好朋友 | 小猫问 | 小狗说
- 小猫和小鸟 ~who
- 小狗和妈妈 ~who

# 种花
春天到了，奶奶给了我一些花的种子。我把种子种在门前，天天给它加水。过了很多天，绿绿的小叶子出来了。夏天，门前开满了红红的花，奶奶笑着说：“你种得真好！”
?1 谁给了“我”花的种子？ | Who gives the speaker the flower seeds?
= 奶奶 | 奶奶给了我一些花的种子
- 妈妈 ~who
- 老师 ~who
?1 “我”把种子种在哪里？ | Where does the speaker sow the seeds?
= 门前 | 我把种子种在门前
- 山上 ~unsaid
- 河边 ~unsaid
?1 夏天，门前怎么样了？ | What is it like by the door in summer?
= 开满了红红的花 | 门前开满了红红的花
- 长出了大树 ~unsaid
- 什么也没有 ~opposite
?2 “天天给它加水”，“天天”是什么意思？ | What does 天天 mean here?
= 每一天 | 天天给它加水
- 天空 ~sense
- 有一天 ~sense
?2 “小叶子出来了”，“出来”是什么意思？ | What does 出来 mean of the leaves?
= 从土里长出来 | 绿绿的小叶子出来了
- 从家里走出来 ~sense
- 跑出门外 ~sense
?2 奶奶说“你种得真好”，是什么意思？ | What does Grandma mean by 你种得真好?
≈ 夸“我”花种得好 | 你种得真好 | 门前开满了红红的花
- 说“我”种得不好 ~opposite
- 让“我”去买花 ~sense

# 大黄牛和小鸡
小鸡要到河对面去。小鸡说：“我不会游水，怎么过河呢？”大黄牛说：“你坐在我的背上吧！”大黄牛背着小鸡，慢慢地走过了河。小鸡说：“谢谢你，大黄牛！”
?1 谁不会游水？ | Who cannot swim?
= 小鸡 | 我不会游水
- 大黄牛 ~who
- 小狗 ~who
?1 小鸡坐在哪里过河？ | Where does the chick sit to cross the river?
= 大黄牛的背上 | 你坐在我的背上吧
- 船上 ~unsaid
- 大黄牛的头上 ~changed
?1 大黄牛怎样走过了河？ | How does the ox cross?
= 慢慢地 | 慢慢地走过了河
- 很快地 ~opposite
- 跳着 ~unsaid
?2 “河对面”是什么地方？ | What is 河对面?
= 河的那一边 | 要到河对面去
- 河的下面 ~sense
- 河的里面 ~sense
?2 “背着小鸡”，“背”是什么意思？ | What does 背 mean here?
= 让小鸡在自己的背上 | 大黄牛背着小鸡
- 把书背下来 ~sense
- 转过身去 ~sense
?2 小鸡说“谢谢你”，心里怎么样？ | When the chick says thank you, how does it feel?
≈ 很感谢大黄牛 | 谢谢你，大黄牛 | 大黄牛背着小鸡
- 很生气 ~opposite
- 很害怕 ~sense

# 雪人
冬天，下了一场大雪。地上白白的，树上也白白的。哥哥和我跑到外面，一起做了一个大雪人。我们把红帽子放在雪人头上，雪人好像在对我们笑。
?1 这件事发生在什么时候？ | When does this happen?
= 冬天 | 冬天，下了一场大雪
- 夏天 ~opposite
- 秋天 ~unsaid
?1 “我”和谁一起做雪人？ | With whom does the speaker make the snowman?
= 哥哥 | 哥哥和我跑到外面
- 姐姐 ~who
- 爸爸 ~who
?1 雪人头上有什么？ | What is on the snowman's head?
= 红帽子 | 我们把红帽子放在雪人头上
- 黑帽子 ~changed
- 红衣服 ~changed
?2 “地上白白的”，为什么是白白的？ | Why is the ground white?
≈ 地上都是雪 | 地上白白的 | 下了一场大雪
- 地上开满了白花 ~sense
- 地上的纸很多 ~sense
?2 “跑到外面”，“外面”是哪里？ | Where is 外面?
= 家门外 | 哥哥和我跑到外面
- 家里 ~opposite
- 学校里 ~sense
?2 “雪人好像在对我们笑”，雪人真的会笑吗？ | Can the snowman really smile?
≈ 不会，是看起来像在笑 | 雪人好像在对我们笑 | 好像
- 会，雪人真的笑了 ~opposite
- 雪人在哭 ~opposite

# 小熊过生日
今天是小熊的生日。小兔送来一个苹果，小狗送来一个大桃子，小鸟唱了歌。小熊说：“谢谢大家！今天我最开心了！”大家一起吃了苹果和桃子，玩得真好。
?1 今天是谁的生日？ | Whose birthday is it?
= 小熊 | 今天是小熊的生日
- 小兔 ~who
- 小狗 ~who
?1 小狗送来了什么？ | What does the puppy bring?
= 一个大桃子 | 小狗送来一个大桃子
- 一个苹果 ~other
- 唱歌 ~other
?1 小鸟做了什么？ | What does the bird do?
= 唱了歌 | 小鸟唱了歌
- 送来一个苹果 ~who
- 跳了一个舞 ~unsaid
?2 “送来”是什么意思？ | What does 送来 mean?
= 拿来给小熊 | 小兔送来一个苹果
- 拿走 ~opposite
- 买来自己吃 ~sense
?2 “我最开心了”，是说小熊怎么样？ | What does 我最开心了 say about the bear?
= 非常开心 | 今天我最开心了
- 有一点儿不开心 ~opposite
- 很想睡觉 ~sense
?2 “大家”说的是谁？ | Who are 大家?
≈ 小熊、小兔、小狗和小鸟 | 大家一起吃了苹果和桃子 | 小兔送来一个苹果 | 小狗送来一个大桃子 | 小鸟唱了歌
- 只有小熊 ~part
- 小熊的爸爸妈妈 ~who

# 小红的笔
上课了，小明找不到自己的笔。同桌小红看见了，把自己的笔给他用。小明说：“谢谢你！”下课了，小明把笔还给了小红。
?1 上课的时候，小明怎么了？ | What happens to Xiaoming in class?
= 找不到自己的笔 | 小明找不到自己的笔
- 书本丢了 ~unsaid
- 肚子疼了 ~unsaid
?1 谁把笔给小明用？ | Who lets Xiaoming use a pen?
= 小红 | 同桌小红看见了，把自己的笔给他用
- 老师 ~who
- 小明的妈妈 ~who
?1 下课了，小明做了什么？ | What does Xiaoming do after class?
= 把笔还给小红 | 小明把笔还给了小红
- 把笔带回家 ~opposite
- 去外面玩 ~unsaid
?2 “同桌”是什么人？ | Who is a 同桌?
= 坐在一张桌子的同学 | 同桌小红看见了
- 一张桌子 ~sense
- 小明的姐姐 ~sense
?2 小红是把笔送给小明了吗？ | Did Xiaohong give the pen away?
≈ 没有，只是给他用一下 | 把自己的笔给他用 | 小明把笔还给了小红
- 是的，送给他了 ~opposite
- 是卖给他的 ~sense
?2 “还给了小红”，“还”是什么意思？ | What does 还 mean here?
= 把用过的东西送回去 | 小明把笔还给了小红
- 还要 ~sense
- 又一次 ~sense

# 弯弯的月亮
晚上，我坐在窗前看月亮。弯弯的月亮像一条小船。我想：要是能坐上月亮船，就可以去看星星了。想着想着，我就睡着了。
?1 “我”在哪里看月亮？ | Where does the speaker watch the moon?
= 窗前 | 我坐在窗前看月亮
- 门外 ~unsaid
- 山上 ~unsaid
?1 弯弯的月亮像什么？ | What does the curved moon look like?
= 一条小船 | 弯弯的月亮像一条小船
- 一个大球 ~changed
- 一把伞 ~changed
?1 “我”想坐上月亮船去做什么？ | What would the speaker do aboard the moon boat?
= 去看星星 | 就可以去看星星了
- 去找妈妈 ~unsaid
- 去河边玩 ~unsaid
?2 “弯弯的月亮”，“弯弯的”是什么样子？ | What shape is 弯弯的?
= 不直，像小船那样 | 弯弯的月亮像一条小船
- 圆圆的 ~opposite
- 长长直直的 ~opposite
?2 “想着想着”是什么意思？ | What does 想着想着 mean?
= 一直在想 | 想着想着，我就睡着了
- 想了一下就不想了 ~opposite
- 想要睡觉 ~sense
?2 “我”真的坐上了月亮船吗？ | Does the speaker really board the moon boat?
≈ 没有，只是在想 | 我想：要是能坐上月亮船 | 我就睡着了
- 坐上了，还看到了星星 ~opposite
- 坐上了，又回来了 ~opposite

# 分果子
妈妈买回来五个苹果。小红先给爷爷一个，再给奶奶一个，又给爸爸和妈妈一人一个，最后自己留了一个。妈妈说：“小红真懂事！”
?1 妈妈买回来几个苹果？ | How many apples does Mother bring home?
= 五个 | 妈妈买回来五个苹果
- 三个 ~changed
- 十个 ~changed
?1 小红先把苹果给了谁？ | Whom does Xiaohong give an apple first?
= 爷爷 | 小红先给爷爷一个
- 奶奶 ~other
- 自己 ~opposite
?1 最后小红给自己留了几个？ | How many does Xiaohong keep for herself?
= 一个 | 最后自己留了一个
- 两个 ~changed
- 一个也没有 ~opposite
?2 “留了一个”，“留”是什么意思？ | What does 留 mean here?
= 放着不给别人 | 最后自己留了一个
- 走了 ~sense
- 丢了 ~sense
?2 妈妈说小红“懂事”，是什么意思？ | What does Mother mean by 懂事?
≈ 小红知道先想着家里的人 | 小红真懂事 | 小红先给爷爷一个
- 小红很会读书 ~sense
- 小红很爱吃苹果 ~sense
?2 “一人一个”是什么意思？ | What does 一人一个 mean?
= 每个人一个 | 又给爸爸和妈妈一人一个
- 只给一个人 ~sense
- 两个人一共一个 ~sense

# 小树叶
秋天到了，风来了，树上的叶子一片一片飞下来。小狗拿一片叶子当帽子，小鸟拿一片叶子当伞。小树叶说：“我还能帮大家，真好！”
?1 这件事发生在什么时候？ | When does this happen?
= 秋天 | 秋天到了
- 春天 ~unsaid
- 冬天 ~unsaid
?1 小鸟拿叶子当什么？ | What does the bird use a leaf as?
= 伞 | 小鸟拿一片叶子当伞
- 帽子 ~other
- 床 ~unsaid
?1 谁拿叶子当帽子？ | Who uses a leaf as a hat?
= 小狗 | 小狗拿一片叶子当帽子
- 小鸟 ~who
- 小鱼 ~who
?2 “一片一片飞下来”，是怎样下来的？ | How do the leaves come down?
= 一片接着一片地下来 | 树上的叶子一片一片飞下来
- 一下子全下来 ~sense
- 往天上飞 ~opposite
?2 “当伞”，“当”是什么意思？ | What does 当 mean here?
= 把它作为 | 小鸟拿一片叶子当伞
- 应当 ~sense
- 当时 ~sense
?2 小树叶说“真好”，心里怎么样？ | How does the leaf feel when it says 真好?
≈ 很高兴 | 我还能帮大家，真好 | 我还能帮大家
- 很伤心 ~opposite
- 很害怕 ~sense

# 等一等
放学了，小明跑得很快。这时，他听见后面有人叫他，原来是小刚走得慢。小明停下来说：“我等你，我们一起走。”两个人说着话一起回家了。
?1 放学了，谁跑得很快？ | Who runs fast after school?
= 小明 | 小明跑得很快
- 小刚 ~who
- 老师 ~who
?1 小刚为什么叫小明？ | Why does Xiaogang call Xiaoming?
≈ 小刚走得慢，跟不上 | 原来是小刚走得慢 | 后面有人叫他
- 小刚的书丢了 ~unsaid
- 小刚要先走 ~opposite
?1 最后两个人怎样回家？ | How do the two go home?
= 说着话一起回家 | 两个人说着话一起回家了
- 一个先走，一个后走 ~opposite
- 坐车 ~unsaid
?2 “原来是小刚”，“原来”是什么意思？ | What does 原来 mean here?
= 一看才知道 | 原来是小刚走得慢
- 以前的 ~sense
- 本来不在 ~sense
?2 “停下来”是什么意思？ | What does 停下来 mean?
= 不再往前跑 | 小明停下来说
- 跑得更快 ~opposite
- 坐下来休息 ~sense
?2 小明为什么要等小刚？ | Why does Xiaoming wait for Xiaogang?
≈ 想和小刚一起走 | 我等你，我们一起走 | 原来是小刚走得慢
- 小明累了 ~sense
- 小明忘了路 ~sense
`;

/** SIGNS are the signs, labels, timetables and calendars of reading-1-signs. */
export const SIGNS = `
# 公园门口
开门时间：早上六点到晚上十点
请不要摘花
请不要在草地上走
?1 公园早上几点开门？ | At what time does the park open in the morning?
= 六点 | 早上六点
- 十点 ~other
- 八点 ~unsaid
?1 在公园里不能做什么？ | What must one not do in the park?
= 摘花 | 请不要摘花
- 看花 ~opposite
- 在路上走 ~unsaid
?1 公园晚上几点关门？ | At what time does the park close in the evening?
= 十点 | 晚上十点
- 六点 ~other
- 九点 ~unsaid

# 图书馆
请安静
看完的书请放回原来的地方
不能在这里吃东西
?1 在图书馆里要怎么样？ | How must one be in the library?
= 安安静静的 | 请安静
- 大声说话 ~opposite
- 跑来跑去 ~unsaid
?1 看完的书要怎么办？ | What does one do with a book one has read?
= 放回原来的地方 | 看完的书请放回原来的地方
- 带回家 ~unsaid
- 放在桌子上 ~unsaid
?1 在图书馆里不能做什么？ | What must one not do in the library?
= 吃东西 | 不能在这里吃东西
- 看书 ~opposite
- 写字 ~unsaid

# 牛奶
打开以后请放进冰箱
要在当天喝完
不要喝冷的，可以热一热再喝
?1 牛奶打开以后要放在哪里？ | Where does the milk go once opened?
= 冰箱里 | 请放进冰箱
- 桌子上 ~unsaid
- 书包里 ~unsaid
?1 打开的牛奶要什么时候喝完？ | By when must opened milk be drunk?
= 当天 | 要在当天喝完
- 第二天 ~unsaid
- 一个星期以后 ~unsaid
?1 冷的牛奶可以怎么样？ | What can one do with cold milk?
= 热一热再喝 | 可以热一热再喝
- 放进冰箱 ~other
- 马上喝 ~opposite

# 教室门口
一年级二班
上课时请不要进来
下课十分钟，请到外面走一走
?1 这是哪个班的教室？ | Which class's classroom is this?
= 一年级二班 | 一年级二班
- 二年级一班 ~unsaid
- 一年级一班 ~unsaid
?1 什么时候请不要进来？ | When should one not come in?
= 上课的时候 | 上课时请不要进来
- 下课的时候 ~opposite
- 放学以后 ~unsaid
?1 下课十分钟，要做什么？ | What should one do in the ten minutes between lessons?
= 到外面走一走 | 请到外面走一走
- 在教室里写作业 ~unsaid
- 回家 ~unsaid

# 马路边
小心车辆
红灯停，绿灯行
过马路请走人行横道
?1 红灯亮了，要怎么样？ | What does one do at a red light?
= 停下来 | 红灯停
- 快点走过去 ~opposite
- 往回走 ~unsaid
?1 绿灯亮了，要怎么样？ | What does one do at a green light?
= 可以走 | 绿灯行
- 停下来 ~opposite
- 跑到马路中间 ~unsaid
?1 过马路要走哪里？ | Where does one cross the road?
= 人行横道 | 过马路请走人行横道
- 马路中间 ~unsaid
- 车的旁边 ~unsaid

# 动物园
请不要给动物吃东西
熊猫馆在左边，小猴山在右边
小朋友要跟着大人
?1 熊猫馆在哪边？ | On which side is the panda house?
= 左边 | 熊猫馆在左边
- 右边 ~other
- 前边 ~unsaid
?1 在动物园里不能做什么？ | What must one not do at the zoo?
= 给动物吃东西 | 请不要给动物吃东西
- 看动物 ~opposite
- 和大人一起走 ~opposite
?1 小朋友要跟着谁？ | Whom must children stay with?
= 大人 | 小朋友要跟着大人
- 小动物 ~unsaid
- 别的小朋友 ~unsaid

# 水果店
苹果　一个两元
桃子　一个三元
西瓜　今天卖完了
?1 苹果多少钱一个？ | How much is one apple?
= 两元 | 苹果　一个两元
- 三元 ~other
- 十元 ~unsaid
?1 什么水果今天卖完了？ | Which fruit is sold out today?
= 西瓜 | 西瓜　今天卖完了
- 苹果 ~who
- 桃子 ~who
?1 桃子多少钱一个？ | How much is one peach?
= 三元 | 桃子　一个三元
- 两元 ~other
- 一元 ~unsaid

# 洗手间
洗手间在二楼
男洗手间在左边，女洗手间在右边
洗完手请关好水
?1 洗手间在几楼？ | On which floor are the toilets?
= 二楼 | 洗手间在二楼
- 一楼 ~unsaid
- 三楼 ~unsaid
?1 女洗手间在哪边？ | On which side is the women's toilet?
= 右边 | 女洗手间在右边
- 左边 ~other
- 楼下 ~unsaid
?1 洗完手要做什么？ | What should one do after washing one's hands?
= 关好水 | 洗完手请关好水
- 让水开着 ~opposite
- 再洗一次 ~unsaid

# 学校门口
星光小学
上学时间：早上七点半
放学时间：下午四点
请家长在门外等候
?1 早上几点上学？ | At what time does school start?
= 七点半 | 上学时间：早上七点半
- 四点 ~other
- 八点 ~unsaid
?1 下午几点放学？ | At what time does school end?
= 四点 | 放学时间：下午四点
- 七点半 ~other
- 五点 ~unsaid
?1 家长要在哪里等？ | Where do parents wait?
= 门外 | 请家长在门外等候
- 教室里 ~unsaid
- 门里面 ~opposite

# 小卖部
饮料在左边
面包在右边
今天休息，明天早上八点开门
?1 面包在哪边？ | On which side is the bread?
= 右边 | 面包在右边
- 左边 ~other
- 后边 ~unsaid
?1 小卖部今天开门吗？ | Is the shop open today?
= 不开门，今天休息 | 今天休息
- 开门 ~opposite
- 晚上开门 ~unsaid
?1 明天几点开门？ | At what time does it open tomorrow?
= 早上八点 | 明天早上八点开门
- 晚上八点 ~unsaid
- 早上七点 ~unsaid

# 星期一的课程表
第一节　语文
第二节　数学
第三节　音乐
第四节　体育
下午第一节　美术
下午第二节　语文
?2 第一节是什么课？ | What is the first lesson?
= 语文 | 第一节　语文
- 数学 ~other
- 音乐 ~other
?2 第三节是什么课？ | What is the third lesson?
= 音乐 | 第三节　音乐
- 体育 ~other
- 美术 ~other
?2 星期一有几节语文课？ | How many Chinese lessons are there on Monday?
≈ 两节 | 下午第二节　语文 | 第一节　语文
% 课程表上没有直接写语文课有几节，要自己数。第一节写着“语文”，下午第二节也写着“语文”，别的几节是数学、音乐、体育和美术。写着语文的有两处，所以星期一有两节语文课。 | The timetable does not say how many Chinese lessons there are; you count them. The first lesson is Chinese, and so is the second lesson of the afternoon; the others are maths, music, PE and art. Chinese stands in two places, so there are two Chinese lessons on Monday.
- 一节 ~part
- 三节 ~unsaid
?2 体育课是第几节？ | Which lesson is PE?
= 第四节 | 第四节　体育
- 第三节 ~other
- 下午第一节 ~other
?2 下午第一节是什么课？ | What is the first lesson of the afternoon?
= 美术 | 下午第一节　美术
- 语文 ~other
- 体育 ~other

# 星期三的课程表
第一节　数学
第二节　语文
第三节　科学
第四节　道德与法治
下午第一节　体育
下午第二节　书法
?2 第二节是什么课？ | What is the second lesson?
= 语文 | 第二节　语文
- 数学 ~other
- 科学 ~other
?2 科学课是第几节？ | Which lesson is science?
= 第三节 | 第三节　科学
- 第二节 ~other
- 第四节 ~other
?2 下午第二节是什么课？ | What is the second lesson of the afternoon?
= 书法 | 下午第二节　书法
- 体育 ~other
- 语文 ~other
?2 体育课在上午还是下午？ | Is PE in the morning or the afternoon?
= 下午 | 下午第一节　体育
- 上午 ~opposite
- 晚上 ~unsaid
?2 星期三第一节是什么课？ | What is the first lesson on Wednesday?
= 数学 | 第一节　数学
- 语文 ~other
- 书法 ~other

# 十月的日历
十月一日　星期三　国庆节，放假
十月五日　星期日　去奶奶家
十月八日　星期三　上学
?2 国庆节是几月几日？ | What is the date of National Day?
= 十月一日 | 十月一日　星期三　国庆节
- 十月五日 ~other
- 十月八日 ~other
?2 十月一日是星期几？ | What day of the week is the first of October?
= 星期三 | 十月一日　星期三
- 星期日 ~other
- 星期一 ~unsaid
?2 哪一天去奶奶家？ | On which day do we visit Grandma?
= 十月五日 | 十月五日　星期日　去奶奶家
- 十月一日 ~other
- 十月八日 ~other
?2 十月八日要做什么？ | What happens on the eighth of October?
= 上学 | 十月八日　星期三　上学
- 去奶奶家 ~other
- 放假 ~other
?2 十月五日是星期几？ | What day of the week is the fifth of October?
= 星期日 | 十月五日　星期日
- 星期三 ~other
- 星期六 ~unsaid

# 小明一天的时间
七点　起床
七点半　上学
十二点　吃午饭
下午四点　放学
晚上八点半　睡觉
?2 小明几点起床？ | At what time does Xiaoming get up?
= 七点 | 七点　起床
- 七点半 ~other
- 八点半 ~other
?2 小明几点吃午饭？ | At what time does Xiaoming have lunch?
= 十二点 | 十二点　吃午饭
- 七点 ~other
- 下午四点 ~other
?2 下午四点，小明做什么？ | What does Xiaoming do at four in the afternoon?
= 放学 | 下午四点　放学
- 上学 ~other
- 睡觉 ~other
?2 小明晚上几点睡觉？ | At what time does Xiaoming go to bed?
= 八点半 | 晚上八点半　睡觉
- 七点半 ~other
- 十点 ~unsaid
?2 小明几点上学？ | At what time does Xiaoming go to school?
= 七点半 | 七点半　上学
- 七点 ~other
- 十二点 ~other

# 8路公共汽车
第一班车　早上六点
最后一班车　晚上九点
每十分钟一班
?2 这是几路车？ | Which bus route is this?
= 8路 | 8路公共汽车
- 6路 ~unsaid
- 9路 ~unsaid
?2 第一班车是几点？ | At what time is the first bus?
= 早上六点 | 第一班车　早上六点
- 晚上九点 ~other
- 早上七点 ~unsaid
?2 最后一班车是几点？ | At what time is the last bus?
= 晚上九点 | 最后一班车　晚上九点
- 早上六点 ~other
- 晚上十点 ~unsaid
?2 多长时间来一班车？ | How often does a bus come?
= 十分钟 | 每十分钟一班
- 一个小时 ~unsaid
- 六分钟 ~unsaid
?2 晚上十点还能坐上这路车吗？ | Can one still catch this bus at ten in the evening?
≈ 不能，最后一班车是晚上九点 | 最后一班车　晚上九点
% 时刻表上没有写晚上十点，要自己推。最后一班车是晚上九点，九点以后就没有车了；晚上十点比九点晚，所以坐不上这路车。 | The timetable says nothing about ten in the evening; you work it out. The last bus is at nine, and after it there is none; ten is later than nine, so there is no bus to catch.
- 能 ~opposite
- 能，每十分钟一班 ~part

# 值日表
星期一　小红　小明
星期二　小方　小江
星期三　小东　小花
星期四　小山　小月
星期五　小文　小林
?2 星期一谁值日？ | Who is on duty on Monday?
= 小红和小明 | 星期一　小红　小明
- 小方和小江 ~other
- 只有小红 ~part
?2 小江星期几值日？ | On which day is Xiaojiang on duty?
= 星期二 | 星期二　小方　小江
- 星期一 ~other
- 星期三 ~other
?2 星期五谁值日？ | Who is on duty on Friday?
= 小文和小林 | 星期五　小文　小林
- 小山和小月 ~other
- 只有小林 ~part
?2 小月和谁一起值日？ | With whom is Xiaoyue on duty?
= 小山 | 星期四　小山　小月
- 小花 ~other
- 小林 ~other
?2 小花星期几值日？ | On which day is Xiaohua on duty?
= 星期三 | 星期三　小东　小花
- 星期四 ~other
- 星期五 ~other

# 星期五的课程表
第一节　语文
第二节　数学
第三节　体育
第四节　语文
下午第一节　音乐
下午第二节　班会
?2 第二节是什么课？ | What is the second lesson?
= 数学 | 第二节　数学
- 语文 ~other
- 体育 ~other
?2 星期五上午有几节语文课？ | How many Chinese lessons are there on Friday morning?
≈ 两节 | 第一节　语文 | 第四节　语文
- 一节 ~part
- 三节 ~unsaid
?2 下午第二节是什么课？ | What is the second lesson of the afternoon?
= 班会 | 下午第二节　班会
- 音乐 ~other
- 数学 ~other
?2 音乐课是第几节？ | Which lesson is music?
= 下午第一节 | 下午第一节　音乐
- 第三节 ~other
- 第四节 ~other
?2 第三节是什么课？ | What is the third lesson?
= 体育 | 第三节　体育
- 语文 ~other
- 音乐 ~other

# 一月的日历
一月一日　星期四　新年，放假
一月十日　星期六　去爷爷家
一月二十日　星期二　考试
?2 新年是几月几日？ | What is the date of New Year's Day?
= 一月一日 | 一月一日　星期四　新年
- 一月十日 ~other
- 一月二十日 ~other
?2 一月十日要做什么？ | What happens on the tenth of January?
= 去爷爷家 | 一月十日　星期六　去爷爷家
- 考试 ~other
- 放假 ~other
?2 哪一天考试？ | On which day is the test?
= 一月二十日 | 一月二十日　星期二　考试
- 一月一日 ~other
- 一月十日 ~other
?2 一月一日是星期几？ | What day of the week is the first of January?
= 星期四 | 一月一日　星期四
- 星期六 ~other
- 星期一 ~unsaid
?2 一月二十日是星期几？ | What day of the week is the twentieth of January?
= 星期二 | 一月二十日　星期二
- 星期四 ~other
- 星期日 ~unsaid

# 小红星期六的时间
八点　起床
九点　去公园
十二点　吃午饭
下午三点　画画
晚上九点　睡觉
?2 星期六小红几点起床？ | At what time does Xiaohong get up on Saturday?
= 八点 | 八点　起床
- 九点 ~other
- 七点 ~unsaid
?2 小红几点去公园？ | At what time does Xiaohong go to the park?
= 九点 | 九点　去公园
- 八点 ~other
- 十二点 ~other
?2 下午三点，小红做什么？ | What does Xiaohong do at three in the afternoon?
= 画画 | 下午三点　画画
- 去公园 ~other
- 睡觉 ~other
?2 小红晚上几点睡觉？ | At what time does Xiaohong go to bed?
= 九点 | 晚上九点　睡觉
- 八点 ~other
- 十点 ~unsaid
?2 小红几点吃午饭？ | At what time does Xiaohong have lunch?
= 十二点 | 十二点　吃午饭
- 九点 ~other
- 下午三点 ~other

# 图书馆开门时间
星期一　不开门
星期二到星期五　早上九点到下午五点
星期六、星期日　早上十点到下午四点
?2 图书馆星期几不开门？ | On which day is the library shut?
= 星期一 | 星期一　不开门
- 星期二 ~other
- 星期日 ~other
?2 星期三图书馆几点开门？ | At what time does the library open on Wednesday?
≈ 早上九点 | 星期二到星期五　早上九点到下午五点 | 星期二到星期五
% 表上没有单写星期三。星期三在星期二和星期五中间，所以要看“星期二到星期五”那一行：早上九点开门。 | Wednesday has no line of its own. It falls between Tuesday and Friday, so the line for Tuesday to Friday applies: it opens at nine.
- 早上十点 ~other
- 不开门 ~other
?2 星期日图书馆几点关门？ | At what time does the library close on Sunday?
= 下午四点 | 星期六、星期日　早上十点到下午四点
- 下午五点 ~other
- 早上十点 ~other
?2 星期二到星期五，图书馆几点关门？ | At what time does the library close Tuesday to Friday?
= 下午五点 | 星期二到星期五　早上九点到下午五点
- 下午四点 ~other
- 早上九点 ~other
?2 星期六图书馆几点开门？ | At what time does the library open on Saturday?
= 早上十点 | 星期六、星期日　早上十点
- 早上九点 ~other
- 下午四点 ~other

# 游泳池
开放时间：下午两点到晚上八点
请先洗一洗再下水
小朋友要有大人陪着
?1 游泳池下午几点开放？ | At what time does the pool open in the afternoon?
= 两点 | 下午两点
- 八点 ~other
- 一点 ~unsaid
?1 下水以前要做什么？ | What must one do before getting in?
= 洗一洗 | 请先洗一洗再下水
- 吃东西 ~unsaid
- 睡觉 ~unsaid
?1 小朋友要和谁一起来？ | With whom must children come?
= 大人 | 小朋友要有大人陪着
- 同学 ~unsaid
- 小狗 ~unsaid

# 医院
请先在一楼拿号
看病请到二楼
不要大声说话
?1 看病要到几楼？ | To which floor does one go to see a doctor?
= 二楼 | 看病请到二楼
- 一楼 ~unsaid
- 三楼 ~unsaid
?1 看病以前要先做什么？ | What does one do before seeing the doctor?
= 在一楼拿号 | 请先在一楼拿号
- 回家 ~unsaid
- 买药 ~unsaid
?1 在医院里不能做什么？ | What must one not do in the hospital?
= 大声说话 | 不要大声说话
- 小声说话 ~opposite
- 拿号 ~other

# 饼干
做好的日子：九月一日
放在干的地方
打开以后要早点吃完
?1 这包饼干是哪天做的？ | On what day were these biscuits made?
= 九月一日 | 做好的日子：九月一日
- 一月九日 ~unsaid
- 九月十日 ~unsaid
?1 饼干要放在哪里？ | Where are the biscuits kept?
= 干的地方 | 放在干的地方
- 水里 ~opposite
- 冰箱里 ~unsaid
?1 饼干打开以后要怎么样？ | What should one do once the packet is open?
= 早点吃完 | 打开以后要早点吃完
- 放很久再吃 ~opposite
- 送给别人 ~unsaid

# 电影院
放电影的时候请不要大声说话
请把手机关上
请不要站起来走来走去
?1 看电影的时候手机要怎么样？ | What happens to phones during the film?
= 关上 | 请把手机关上
- 打开 ~opposite
- 放在门口 ~unsaid
?1 放电影的时候不能做什么？ | What must one not do while the film is on?
= 大声说话 | 放电影的时候请不要大声说话
- 看电影 ~opposite
- 坐着 ~unsaid
?1 看电影的时候还不能做什么？ | What else must one not do during the film?
= 站起来走来走去 | 请不要站起来走来走去
- 坐着看 ~opposite
- 吃东西 ~unsaid

# 教室里
请把书放好
走的时候请关上门
不要在教室里跑
?1 书要怎么样？ | What should one do with the books?
= 放好 | 请把书放好
- 带回家 ~unsaid
- 放在地上 ~unsaid
?1 走的时候要做什么？ | What should one do on leaving?
= 关上门 | 走的时候请关上门
- 打开门 ~opposite
- 关上窗 ~unsaid
?1 在教室里不能做什么？ | What must one not do in the classroom?
= 跑 | 不要在教室里跑
- 慢慢走 ~opposite
- 看书 ~unsaid

# 商店
早上八点开门
晚上九点关门
买东西请到门口给钱
?1 商店早上几点开门？ | At what time does the shop open in the morning?
= 八点 | 早上八点开门
- 九点 ~other
- 七点 ~unsaid
?1 商店晚上几点关门？ | At what time does the shop close at night?
= 九点 | 晚上九点关门
- 八点 ~other
- 十点 ~unsaid
?1 买了东西要到哪里给钱？ | Where does one pay?
= 门口 | 买东西请到门口给钱
- 楼上 ~unsaid
- 后边 ~unsaid

# 火车站
进站请先买票
三号口去北京
四号口去上海
?1 进站以前要做什么？ | What must one do before going in?
= 买票 | 进站请先买票
- 上车 ~unsaid
- 吃饭 ~unsaid
?1 去北京要走几号口？ | Which gate is for Beijing?
= 三号口 | 三号口去北京
- 四号口 ~other
- 一号口 ~unsaid
?1 四号口去哪里？ | Where does gate four go?
= 上海 | 四号口去上海
- 北京 ~other
- 南京 ~unsaid

# 药盒
一天吃三次
一次吃两片
吃饭以后再吃
?1 这个药一天吃几次？ | How many times a day is it taken?
= 三次 | 一天吃三次
- 两次 ~other
- 一次 ~unsaid
?1 这个药一次吃几片？ | How many tablets a time?
= 两片 | 一次吃两片
- 三片 ~other
- 一片 ~unsaid
?1 什么时候吃这个药？ | When is the medicine taken?
= 吃饭以后 | 吃饭以后再吃
- 吃饭以前 ~opposite
- 睡觉以前 ~unsaid

# 饭店门口
开门时间：中午十一点到晚上十点
今天有鱼
请在门口等一等，会有人带您进去
?1 饭店中午几点开门？ | At what time does the restaurant open at noon?
= 十一点 | 中午十一点
- 十点 ~other
- 十二点 ~unsaid
?1 今天饭店有什么？ | What does the restaurant have today?
= 鱼 | 今天有鱼
- 鸡 ~unsaid
- 面条 ~unsaid
?1 来吃饭的人先要做什么？ | What do diners do first?
= 在门口等一等 | 请在门口等一等
- 自己进去坐 ~opposite
- 马上点菜 ~unsaid

# 草地边
小草在睡觉
请不要在我身上走
请把吃完的东西带走
?1 这块牌子请大家不要做什么？ | What does this sign ask people not to do?
= 在小草上走 | 请不要在我身上走
- 看小草 ~opposite
- 走大路 ~unsaid
?1 牌子上说小草在做什么？ | What does the sign say the grass is doing?
= 睡觉 | 小草在睡觉
- 唱歌 ~unsaid
- 喝水 ~unsaid
?1 吃完的东西要怎么办？ | What should one do with what is left from eating?
= 带走 | 请把吃完的东西带走
- 放在草地上 ~opposite
- 送给小草 ~unsaid

# 星期二的课程表
第一节　数学
第二节　语文
第三节　体育
第四节　语文
下午第一节　音乐
?2 第一节是什么课？ | What is the first lesson?
= 数学 | 第一节　数学
- 语文 ~other
- 体育 ~other
?2 体育课是第几节？ | Which lesson is PE?
= 第三节 | 第三节　体育
- 第二节 ~other
- 第四节 ~other
?2 下午第一节是什么课？ | What is the first lesson of the afternoon?
= 音乐 | 下午第一节　音乐
- 数学 ~other
- 美术 ~unsaid
?2 星期二有几节语文课？ | How many Chinese lessons are there on Tuesday?
≈ 两节 | 第二节　语文 | 第四节　语文
% 课程表上没有直接写语文课有几节，要自己数。第二节是语文，第四节也是语文，别的几节是数学、体育和音乐。写着语文的有两处，所以星期二有两节语文课。 | The timetable does not say how many Chinese lessons there are; you count them. The second lesson is Chinese, and so is the fourth; the others are maths, PE and music. Chinese stands in two places, so there are two Chinese lessons on Tuesday.
- 一节 ~part
- 三节 ~unsaid

# 五月的日历
五月一日　星期四　劳动节，放假
五月四日　星期日　去公园
五月六日　星期二　上学
?2 劳动节是几月几日？ | What is the date of Labour Day?
= 五月一日 | 五月一日　星期四　劳动节
- 五月四日 ~other
- 五月六日 ~other
?2 哪一天去公园？ | On which day do we go to the park?
= 五月四日 | 五月四日　星期日　去公园
- 五月一日 ~other
- 五月六日 ~other
?2 五月六日是星期几？ | What day of the week is the sixth of May?
= 星期二 | 五月六日　星期二
- 星期四 ~other
- 星期日 ~other
?2 五月六日要做什么？ | What happens on the sixth of May?
= 上学 | 五月六日　星期二　上学
- 去公园 ~other
- 放假 ~other

# 小方一个星期的事
星期一　学写字
星期二　去打球
星期三　学画画
星期四　去看奶奶
星期五　和同学去公园
?2 小方星期几去打球？ | On which day does Xiaofang play ball?
= 星期二 | 星期二　去打球
- 星期一 ~other
- 星期四 ~other
?2 星期三小方做什么？ | What does Xiaofang do on Wednesday?
= 学画画 | 星期三　学画画
- 学写字 ~other
- 去看奶奶 ~other
?2 小方哪天去看奶奶？ | On which day does Xiaofang visit Grandma?
= 星期四 | 星期四　去看奶奶
- 星期三 ~other
- 星期五 ~other
?2 星期五小方和谁去公园？ | With whom does Xiaofang go to the park on Friday?
= 同学 | 星期五　和同学去公园
- 奶奶 ~other
- 妈妈 ~unsaid

# 火车时间
到北京的车　早上八点开
到上海的车　中午十二点开
到南京的车　下午三点开
?2 到北京的车几点开？ | When does the train to Beijing leave?
= 早上八点 | 到北京的车　早上八点开
- 中午十二点 ~other
- 下午三点 ~other
?2 中午十二点开的车到哪里？ | Where does the noon train go?
= 上海 | 到上海的车　中午十二点开
- 北京 ~other
- 南京 ~other
?2 到南京的车几点开？ | When does the train to Nanjing leave?
= 下午三点 | 到南京的车　下午三点开
- 早上八点 ~other
- 下午五点 ~unsaid
?2 哪一班车开得最早？ | Which train leaves earliest?
≈ 到北京的车 | 到北京的车　早上八点开
% 表上没有直接写哪班车最早，要自己比一比。早上八点比中午十二点早，也比下午三点早，所以到北京的车开得最早。 | The table does not say which train is earliest; you compare. Eight in the morning is before noon and before three in the afternoon, so the Beijing train leaves first.
- 到南京的车 ~opposite
- 到上海的车 ~other

# 我家的生日
爸爸　三月十日
妈妈　七月二日
我　十一月五日
?2 妈妈的生日是几月几日？ | When is Mother's birthday?
= 七月二日 | 妈妈　七月二日
- 三月十日 ~other
- 十一月五日 ~other
?2 谁的生日是三月十日？ | Whose birthday is the tenth of March?
= 爸爸 | 爸爸　三月十日
- 妈妈 ~other
- 我 ~other
?2 我的生日是几月几日？ | When is my birthday?
= 十一月五日 | 我　十一月五日
- 七月二日 ~other
- 十月五日 ~unsaid
?2 一年里谁先过生日？ | Whose birthday comes first in the year?
≈ 爸爸 | 爸爸　三月十日
% 表上没有直接写谁先过生日，要比一比月份。三月比七月早，也比十一月早，所以爸爸先过生日。 | The table does not say whose birthday comes first; compare the months. March is before July and before November, so Father's comes first.
- 我 ~opposite
- 妈妈 ~other

# 一个星期的午饭
星期一　米饭　鸡
星期二　面条　鱼
星期三　米饭　鸡蛋
星期四　饺子
?2 星期二的午饭吃什么？ | What is lunch on Tuesday?
= 面条和鱼 | 星期二　面条　鱼
- 米饭和鸡 ~other
- 饺子 ~other
?2 哪一天吃饺子？ | On which day are there dumplings?
= 星期四 | 星期四　饺子
- 星期三 ~other
- 星期一 ~other
?2 星期三吃米饭和什么？ | Rice and what on Wednesday?
= 鸡蛋 | 星期三　米饭　鸡蛋
- 鸡 ~other
- 鱼 ~other
?2 星期一吃什么？ | What is lunch on Monday?
= 米饭和鸡 | 星期一　米饭　鸡
- 米饭和鸡蛋 ~other
- 面条和鱼 ~other

# 小东星期日的时间
八点　起床
九点　写作业
十一点　和爸爸去买东西
下午三点　去同学家玩
晚上九点　睡觉
?2 小东星期日几点起床？ | At what time does Xiaodong get up on Sunday?
= 八点 | 八点　起床
- 九点 ~other
- 十一点 ~other
?2 九点小东做什么？ | What does Xiaodong do at nine?
= 写作业 | 九点　写作业
- 睡觉 ~other
- 去同学家玩 ~other
?2 小东和谁去买东西？ | With whom does Xiaodong go shopping?
= 爸爸 | 十一点　和爸爸去买东西
- 妈妈 ~unsaid
- 同学 ~other
?2 小东下午几点去同学家？ | At what time does Xiaodong go to his classmate's?
= 下午三点 | 下午三点　去同学家玩
- 十一点 ~other
- 晚上九点 ~other

# 星期四的课程表
第一节　语文
第二节　语文
第三节　数学
第四节　美术
下午第一节　体育
?2 美术课是第几节？ | Which lesson is art?
= 第四节 | 第四节　美术
- 第三节 ~other
- 下午第一节 ~other
?2 第三节是什么课？ | What is the third lesson?
= 数学 | 第三节　数学
- 语文 ~other
- 美术 ~other
?2 下午第一节是什么课？ | What is the first lesson of the afternoon?
= 体育 | 下午第一节　体育
- 美术 ~other
- 音乐 ~unsaid
?2 星期四上午第一节和第二节都是什么课？ | What are the first and second lessons on Thursday morning?
= 语文 | 第一节　语文
- 数学 ~other
- 体育 ~other

# 6路公共汽车
第一班车　早上五点半
最后一班车　晚上十点
每十五分钟一班
?2 第一班车是几点？ | At what time is the first bus?
= 早上五点半 | 第一班车　早上五点半
- 晚上十点 ~other
- 早上六点 ~unsaid
?2 最后一班车是几点？ | At what time is the last bus?
= 晚上十点 | 最后一班车　晚上十点
- 早上五点半 ~other
- 晚上九点 ~unsaid
?2 多长时间来一班车？ | How often does a bus come?
= 十五分钟 | 每十五分钟一班
- 五分钟 ~unsaid
- 一个小时 ~unsaid
?2 早上五点能坐上这路车吗？ | Can one catch this bus at five in the morning?
≈ 不能，第一班车是五点半 | 第一班车　早上五点半
% 时刻表上没有写早上五点，要自己推。第一班车是早上五点半，五点比五点半早，那时还没有车，所以坐不上。 | The timetable says nothing about five; you work it out. The first bus is at half past five, and five is earlier, when there is no bus yet, so you cannot catch it.
- 能 ~opposite
- 能，每十五分钟一班 ~part

# 游泳课
星期二　下午四点到五点
星期六　上午十点到十一点
每次一个小时
?2 星期二几点上游泳课？ | When is the swimming lesson on Tuesday?
= 下午四点 | 星期二　下午四点到五点
- 上午十点 ~other
- 下午五点 ~part
?2 星期六的游泳课几点下课？ | When does Saturday's lesson end?
= 上午十一点 | 星期六　上午十点到十一点
- 上午十点 ~part
- 下午五点 ~other
?2 每次游泳课上多长时间？ | How long is each lesson?
= 一个小时 | 每次一个小时
- 两个小时 ~unsaid
- 半个小时 ~unsaid
?2 一个星期有几次游泳课？ | How many lessons are there a week?
≈ 两次 | 星期二　下午四点到五点 | 星期六　上午十点到十一点
% 表上没有直接写一个星期有几次课，要自己数。星期二有一次，星期六有一次，一共两次。 | The table does not say how many lessons there are a week; you count. There is one on Tuesday and one on Saturday, two in all.
- 一次 ~part
- 三次 ~unsaid
`;
