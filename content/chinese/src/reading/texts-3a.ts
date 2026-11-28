// The texts of the first reading topics of grade 3 (docs/chinese-curriculum.md §18.9): fairy tales and poems written for
// this subject, and fables retold from old tales in the public domain. The format is that of parsePieces in
// topic-kit.ts: a question's wrong options carry the reason they are wrong.

/** FAIRY_TALES_3 are the fairy tales of reading-3-fairy-tales, written for the subject. */
export const FAIRY_TALES_3 = `
# 小刺猬的礼物
秋天到了，小刺猬在树林里捡了很多红红的果子，背在身上的刺上，高高兴兴地往家走。路上，他看见小松鼠坐在树下哭。原来小松鼠的家被大风吹坏了，存的果子全掉进了河里。小刺猬想了想，把背上的果子一个一个摘下来，送给了小松鼠。小松鼠擦干眼泪，笑了。小刺猬背上空空的，心里却满满的，他觉得这是最快乐的一天。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小刺猬把自己捡的果子送给了伤心的小松鼠 | 把背上的果子一个一个摘下来，送给了小松鼠
- 小刺猬在树林里捡了很多果子，高高兴兴地回家 ~onepart
- 小松鼠的家被大风吹坏了 ~detail
?1 下面哪一句按顺序讲清了故事？ | Which retelling keeps the order of the story?
= 小刺猬捡果子回家，路上遇到哭着的小松鼠，就把果子送给了它 | 路上，他看见小松鼠坐在树下哭
- 小刺猬把果子送给了小松鼠，然后才又回到树林里去捡果子回家 ~order
- 小松鼠送给小刺猬果子，小刺猬笑了 ~who
?1 小松鼠为什么哭？ | Why was the squirrel crying?
= 家被大风吹坏了，存的果子掉进了河里 | 原来小松鼠的家被大风吹坏了，存的果子全掉进了河里
- 它找不到小刺猬了，一个人在路边很害怕 ~unsaid
- 它的果子被小刺猬拿走了 ~unsaid
?2 小刺猬往家走的时候，心情怎么样？ | How did the hedgehog feel on his way home?
= 很高兴 | 高高兴兴地往家走
- 很伤心 ~opposite
- 很害怕 ~unsaid
?2 小松鼠收到果子以后，心情有什么变化？ | How did the squirrel's feelings change once it had the fruit?
= 从伤心变得高兴了 | 小松鼠擦干眼泪，笑了 | 小松鼠坐在树下哭
- 从高兴变得伤心了 ~opposite
- 一直很伤心 ~opposite
?2 “背上空空的，心里却满满的”，说明小刺猬心里怎么样？ | What does "his back empty, his heart full" show about the hedgehog?
≈ 帮助了别人，心里很快乐 | 他觉得这是最快乐的一天 | 把背上的果子一个一个摘下来，送给了小松鼠 | 小刺猬背上空空的，心里却满满的
- 果子没有了，心里很难过 ~opposite
- 背着果子太累了 ~unsaid

# 不想长大的小树
山坡上有一棵小树，他总是说：“我才不要长大呢，长大了要挡风，还要被鸟儿踩，多麻烦呀！”一年夏天，下了一场大雨，山坡上的泥土一块一块往下滑。旁边的大树伸开长长的根，紧紧抓住泥土，护住了山下的小屋。小树看呆了，他小声说：“原来长大了能做这么多事。”从那以后，小树天天喝足雨水，晒足太阳，努力地往上长。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小树看到大树护住了小屋，从不想长大变得努力长大 | 从那以后，小树天天喝足雨水，晒足太阳，努力地往上长
- 山坡上下了一场大雨 ~detail
- 小树一直不想长大，看到大树护住了小屋也一点儿不在乎 ~reversed
?1 大雨来的时候，大树做了什么？ | What did the big tree do in the rain?
= 用根抓住泥土，护住了山下的小屋 | 旁边的大树伸开长长的根，紧紧抓住泥土，护住了山下的小屋
- 把小树挡在自己的身后，不让雨淋着 ~unsaid
- 被雨水冲倒了 ~opposite
?1 故事的结果是什么？ | How does the story end?
= 小树努力地往上长 | 小树天天喝足雨水，晒足太阳，努力地往上长
- 小树还是不想长大 ~opposite
- 小树搬到了山下 ~unsaid
?2 开头小树说“多麻烦呀”，说明他觉得长大怎么样？ | When the tree says "what a bother", how does it feel about growing up?
≈ 不愿意，觉得长大很麻烦 | 我才不要长大呢 | 长大了要挡风，还要被鸟儿踩，多麻烦呀
- 很想快点长大，觉得长大好玩 ~opposite
- 长大了很好玩 ~opposite
?2 看到大树护住小屋，小树的心情怎么样？ | How did the little tree feel watching the big tree save the house?
≈ 很吃惊，也很佩服 | 小树看呆了 | 原来长大了能做这么多事
- 很生气 ~unsaid
- 一点儿也不在意，照样睡觉 ~opposite
?2 “小树天天喝足雨水，晒足太阳”，表现了小树怎样的心情？ | What does "drinking its fill of rain and sun every day" show?
≈ 他盼着快点长大 | 努力地往上长 | 原来长大了能做这么多事
- 他怕长大 ~opposite
- 他觉得太阳太热 ~unsaid

# 云朵的旅行
一朵白云想去看看大海。她飘过高高的山，山上的小草说：“白云姐姐，给我们一点雨吧！”白云下了一阵小雨，草儿绿了。她飘过干干的田野，农民伯伯抬头望着天，白云又下了一阵雨，小苗挺直了腰。等飘到大海上空的时候，白云已经变得又小又薄了。可她一点也不后悔，她说：“我把雨送给了需要它的地方，这比看大海还开心。”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 白云去看大海的路上，把雨送给了需要的地方 | 我把雨送给了需要它的地方
- 白云飘过了高高的山，一直飘到了蓝蓝的大海边上 ~onepart
- 白云看到了蓝蓝的大海 ~never
?1 白云先飘过哪里？ | Where did the cloud float first?
= 高高的山 | 她飘过高高的山
- 干干的田野 ~other
- 大海 ~other
?1 白云飘到大海上空时，变成了什么样？ | What was the cloud like by the time it reached the sea?
= 又小又薄 | 白云已经变得又小又薄了
- 又大又厚 ~opposite
- 变成了黑云 ~unsaid
?2 小草求白云给点雨时，心里怎么想？ | What was on the grass's mind when it asked for rain?
≈ 盼着能下雨 | 白云姐姐，给我们一点雨吧 | 白云下了一阵小雨，草儿绿了
- 怕下雨 ~opposite
- 想去看大海 ~who
?2 变小以后，白云后悔吗？ | Did the cloud regret growing smaller?
= 不后悔，她很开心 | 可她一点也不后悔
- 很后悔，她不想变小 ~opposite
- 很生气 ~unsaid
?2 白云为什么觉得开心？ | Why was the cloud happy?
= 她把雨送给了需要它的地方 | 我把雨送给了需要它的地方
- 她终于看到了一直想看的大海 ~unsaid
- 她变得又小又薄 ~other

# 爱生气的小青蛙
小青蛙住在池塘边，他有个毛病，一点小事就生气，一生气肚子就鼓得圆圆的。小鸭子不小心溅了他一身水，他鼓起肚子；小鱼游过来想跟他玩，他也鼓起肚子。慢慢地，没有人愿意来找他了。小青蛙一个人坐在荷叶上，觉得好孤单。老乌龟慢慢爬过来，对他说：“生气的时候，先数到十，再说话。”小青蛙照着做了，后来他的朋友越来越多。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 爱生气的小青蛙学会了不乱生气，交到了朋友 | 后来他的朋友越来越多
- 小鸭子溅了小青蛙一身水 ~detail
- 小青蛙一直没有朋友，因为它总是爱乱生气，大家都躲着它 ~reversed
?1 为什么慢慢地没有人来找小青蛙了？ | Why did nobody come to see the frog any more?
= 他一点小事就生气 | 一点小事就生气
- 他搬到别的池塘去了 ~unsaid
- 他总是睡觉 ~unsaid
?1 老乌龟教了小青蛙什么办法？ | What did the old turtle teach the frog?
= 生气的时候先数到十，再说话 | 生气的时候，先数到十，再说话
- 生气的时候先跳进水里，再说话 ~unsaid
- 生气的时候鼓起肚子 ~opposite
?2 一个人坐在荷叶上时，小青蛙心情怎么样？ | How did the frog feel alone on the lily pad?
= 很孤单 | 觉得好孤单
- 很开心 ~opposite
- 很得意 ~opposite
?2 小青蛙“鼓起肚子”的时候，他心里怎么样？ | How did the frog feel when he puffed up his belly?
= 在生气 | 一生气肚子就鼓得圆圆的
- 很高兴 ~opposite
- 吃得太饱了 ~life
?2 朋友越来越多的时候，小青蛙会是什么心情？ | How would the frog feel with more and more friends?
≈ 不再孤单，很快乐 | 后来他的朋友越来越多 | 觉得好孤单
- 更孤单了 ~reversed
- 还是爱生气，朋友又走了 ~opposite

# 月亮上的灯
小兔子晚上睡不着，问妈妈：“月亮那么亮，是谁在上面点了一盏灯吗？”妈妈笑着说：“你自己去问问月亮吧。”小兔子跳上最高的山，大声喊：“月亮，你的灯是谁点的？”月亮回答：“我自己不会发光，是太阳照在我身上，我才亮起来的。”小兔子明白了。回到家，他说：“原来月亮是借了太阳的光呀！”说完，他放心地睡着了。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小兔子去问月亮，知道了月亮的光是太阳照的 | 原来月亮是借了太阳的光呀
- 小兔子晚上睡不着，就一个人跑到山上去看天上的星星 ~onepart
- 小兔子跳上了最高的山 ~detail
?1 小兔子是在哪里问月亮的？ | Where did the rabbit ask the moon?
= 最高的山上 | 小兔子跳上最高的山
- 自己家的门口 ~unsaid
- 河边 ~unsaid
?1 月亮为什么会亮？ | Why does the moon shine?
= 太阳照在它身上 | 是太阳照在我身上，我才亮起来的
- 有人在上面点了灯 ~opposite
- 它自己会发光 ~opposite
?2 小兔子问妈妈时，心里怎么样？ | How did the rabbit feel when he asked his mother?
≈ 很好奇，想知道答案 | 是谁在上面点了一盏灯吗 | 小兔子晚上睡不着
- 很害怕月亮，想躲起来 ~unsaid
- 很生气 ~unsaid
?2 小兔子在山上“大声喊”，说明他怎么样？ | What does his shouting on the mountain show?
≈ 他很想弄明白 | 大声喊 | 小兔子跳上最高的山 | 月亮，你的灯是谁点的
- 他很生月亮的气 ~unsaid
- 他迷路了 ~unsaid
?2 最后小兔子为什么能放心地睡着？ | Why could the rabbit fall asleep at ease?
≈ 他弄明白了月亮为什么亮 | 小兔子明白了 | 原来月亮是借了太阳的光呀 | 说完，他放心地睡着了
- 妈妈给他点了一盏亮亮的灯 ~unsaid
- 他跑累了 ~life

# 小水桶
井边有两只水桶，一只新，一只旧。新水桶看着旧水桶身上的裂缝，笑着说：“你每次打水，走到家就漏掉一半，真没用！”旧水桶听了，难过地低下头。主人听见了，带它们走了一遍回家的路。路的一边光秃秃的，另一边却开满了小花。主人说：“这一边的花，都是旧水桶漏下的水浇大的。”新水桶红了脸，旧水桶第一次觉得自己也很有用。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 新水桶笑旧水桶漏水，主人让它们知道漏下的水浇开了花 | 这一边的花，都是旧水桶漏下的水浇大的
- 井边的两只水桶每天都一起去河边打水，从来也不吵架拌嘴 ~detail
- 旧水桶身上有裂缝 ~onepart
?1 路的两边有什么不同？ | How do the two sides of the path differ?
= 一边光秃秃的，一边开满了小花 | 路的一边光秃秃的，另一边却开满了小花
- 两边都开满了小花 ~part
- 两边都光秃秃的，什么花也没有长 ~part
?1 是谁带水桶走了一遍回家的路？ | Who took the buckets along the path home?
= 主人 | 主人听见了，带它们走了一遍回家的路
- 新水桶 ~who
- 旧水桶 ~who
?2 新水桶说“真没用”时，旧水桶心情怎么样？ | How did the old bucket feel when the new one said "how useless"?
= 很难过 | 旧水桶听了，难过地低下头
- 很得意 ~opposite
- 很生气 ~unsaid
?2 “新水桶红了脸”，说明它心里怎么样？ | What does "the new bucket blushed" show?
≈ 觉得不好意思了 | 新水桶红了脸 | 你每次打水，走到家就漏掉一半，真没用 | 这一边的花，都是旧水桶漏下的水浇大的
- 被太阳晒红了，觉得很热 ~life
- 很高兴 ~unsaid
?2 最后，旧水桶的心情有什么变化？ | How did the old bucket's feelings change in the end?
= 从难过变成觉得自己有用 | 旧水桶第一次觉得自己也很有用 | 旧水桶听了，难过地低下头
- 从高兴变得难过 ~opposite
- 一直觉得自己没用，很难过 ~opposite

# 风筝和线
一只风筝在天上飞，越飞越高。她低头看看牵着她的线，不高兴地说：“都是你拉着我，要不然我能飞到云上去！”线听了，轻轻地松开了手。风筝高兴极了，可是没过一会儿，她就在风里打起转来，一头栽进了树枝里。风筝挂在树上，又冷又怕。她这才明白，是线让她飞得又高又稳。小主人把她取下来，重新系好了线，风筝又稳稳地飞上了天。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 风筝嫌线拉着她，离开线以后掉了下来，才明白线的好处 | 是线让她飞得又高又稳
- 风筝在天上越飞越高 ~detail
- 风筝离开线以后一下子飞到了云上，再也不想回到小主人身边 ~reversed
?1 线松开以后，风筝怎么样了？ | What happened to the kite once the string let go?
= 在风里打转，栽进了树枝里 | 她就在风里打起转来，一头栽进了树枝里
- 一下子飞到了高高的白云上 ~opposite
- 稳稳地落在了地上 ~unsaid
?1 最后风筝是怎样又飞上天的？ | How did the kite fly again in the end?
= 小主人把她取下来，重新系好了线 | 小主人把她取下来，重新系好了线
- 一阵大风又把她吹了起来，飞上天 ~unsaid
- 她自己飞了起来 ~unsaid
?2 风筝说“都是你拉着我”时，心情怎么样？ | How did the kite feel when she said "it's all because you hold me"?
= 不高兴，嫌线拉着她 | 不高兴地说
- 很感谢线，舍不得离开 ~opposite
- 很害怕 ~other
?2 线松开时，风筝的心情怎么样？ | How did the kite feel when the string let go?
= 高兴极了 | 风筝高兴极了
- 很伤心，哭了 ~opposite
- 很害怕 ~other
?2 挂在树上时，风筝心情怎么样？ | How did the kite feel caught in the tree?
= 又冷又怕 | 风筝挂在树上，又冷又怕
- 高兴极了 ~other
- 很得意 ~opposite

# 会唱歌的石头
小河边有一块灰灰的石头，他很羡慕河里的小鱼会唱歌，也很羡慕树上的小鸟会唱歌。“我又笨又重，什么也不会。”他常常这样叹气。有一天，河水涨起来，从他身上流过，发出“叮咚、叮咚”的声音。小鱼游过来说：“石头哥哥，你唱得真好听！”石头愣住了，原来他也能唱歌。从那以后，他天天和河水一起唱，再也不叹气了。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 以为自己什么也不会的石头，发现自己也能和河水一起唱歌 | 原来他也能唱歌
- 爱唱歌的小鸟在树上唱歌，石头在下面一动不动地听得入了迷 ~never
- 石头常常叹气 ~reversed
?1 石头是怎样“唱歌”的？ | How did the stone "sing"?
= 河水从他身上流过，发出叮咚的声音 | 河水涨起来，从他身上流过，发出“叮咚、叮咚”的声音
- 他自己张开了嘴巴，大声地唱起了歌 ~unsaid
- 小鱼教会了他 ~unsaid
?1 是谁先说石头唱得好听？ | Who first said the stone sang well?
= 小鱼 | 小鱼游过来说
- 小鸟 ~who
- 河水 ~who
?2 开头，石头为什么常常叹气？ | Why did the stone often sigh at first?
= 他羡慕别人，觉得自己什么也不会 | 我又笨又重，什么也不会 | 他很羡慕河里的小鱼会唱歌
- 他被河水冲走了，再也找不到家了 ~unsaid
- 他不喜欢小鱼 ~unsaid
?2 “石头愣住了”，说明他心里怎么样？ | What does "the stone was stunned" show?
≈ 很吃惊，没想到自己能唱歌 | 石头愣住了，原来他也能唱歌 | 我又笨又重，什么也不会
- 很生气 ~unsaid
- 很伤心，觉得自己真是太没用了 ~opposite
?2 从那以后，石头的心情怎么样？ | How did the stone feel from then on?
≈ 很快乐，不再叹气 | 再也不叹气了 | 他天天和河水一起唱
- 还是常常叹气 ~opposite
- 更羡慕小鸟了，还在叹气 ~opposite

# 小蜗牛的家
小蜗牛总觉得背上的壳太重了，他对妈妈说：“我想把壳放下，像毛毛虫一样轻轻松松地爬。”妈妈说：“你试试吧。”小蜗牛爬出了壳，觉得身子轻多了。可是太阳一出来，他的身子就被晒得干干的；一只小鸟飞过，他吓得不知往哪儿躲。小蜗牛急忙爬回壳里，长长地出了一口气：“还是有壳好，它是我随身带着的家呀！”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小蜗牛嫌壳重，离开壳以后才知道壳是他的家 | 还是有壳好，它是我随身带着的家呀
- 小蜗牛想像毛毛虫一样爬，就去找毛毛虫学本领 ~onepart
- 一只小鸟飞了过去 ~detail
?1 爬出壳以后，小蜗牛遇到了什么事？ | What happened to the snail out of its shell?
= 被太阳晒干，看见小鸟吓得没处躲 | 他的身子就被晒得干干的
- 和毛毛虫做了朋友 ~unsaid
- 找到了一个新家，比原来的壳还要舒服 ~unsaid
?1 小蜗牛为什么想放下壳？ | Why did the snail want to put down its shell?
= 他觉得壳太重了 | 小蜗牛总觉得背上的壳太重了
- 他的壳被碰坏了 ~unsaid
- 妈妈叫他放下 ~who
?2 刚爬出壳时，小蜗牛觉得怎么样？ | How did the snail feel just out of the shell?
= 身子轻多了，很轻松 | 觉得身子轻多了
- 又冷又怕，想马上回家 ~other
- 很后悔 ~other
?2 小鸟飞过时，小蜗牛心情怎么样？ | How did the snail feel when the bird flew past?
= 很害怕 | 他吓得不知往哪儿躲
- 很高兴 ~opposite
- 很好奇 ~unsaid
?2 小蜗牛“长长地出了一口气”，说明他怎么样？ | What does his long sigh show?
≈ 回到壳里，他放心了 | 长长地出了一口气 | 他吓得不知往哪儿躲 | 还是有壳好
- 他累得喘不过气来了 ~life
- 他很生妈妈的气 ~unsaid

# 种星星的小熊
小熊听说种下什么就能长出什么，就把妈妈给他的一颗亮晶晶的糖埋进土里，他想：“长出来的一定是星星。”他天天浇水，天天等。一个月过去了，土里什么也没长出来。小熊难过极了。这天晚上，妈妈带他来到院子里，原来他浇过水的地方长出了一片小草，小草上的露水在月光下一闪一闪的，真像满地的星星。小熊拍着手笑了。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小熊想种出星星，最后看到小草上的露水像满地的星星 | 小草上的露水在月光下一闪一闪的，真像满地的星星
- 妈妈给了小熊一颗糖 ~detail
- 小熊天天浇水，最后真的在地里种出了满地亮晶晶的星星 ~never
?1 小熊种下了什么？ | What did the little bear plant?
= 一颗亮晶晶的糖 | 把妈妈给他的一颗亮晶晶的糖埋进土里
- 一颗亮晶晶的星星 ~life
- 一棵小草 ~other
?1 一个月过去，土里怎么样了？ | What had come up after a month?
= 什么也没长出来 | 土里什么也没长出来
- 长出了星星 ~opposite
- 长出了一棵大树 ~unsaid
?2 小熊天天浇水、天天等，说明他心里怎么样？ | What does his daily watering and waiting show?
≈ 他盼着种出星星 | 长出来的一定是星星 | 他天天浇水，天天等
- 他觉得太累，不想种了 ~opposite
- 他很害怕 ~unsaid
?2 什么也没长出来，小熊心情怎么样？ | How did the bear feel when nothing grew?
= 难过极了 | 小熊难过极了
- 高兴极了 ~opposite
- 一点也不在意 ~opposite
?2 最后小熊为什么拍着手笑了？ | Why did the bear clap and laugh at the end?
≈ 他看到了像星星一样的露水 | 真像满地的星星 | 小熊拍着手笑了 | 长出来的一定是星星
- 他又从妈妈那里得到了一颗糖 ~unsaid
- 妈妈给他摘了一颗星星 ~unsaid

# 借尾巴的小壁虎
小壁虎在墙上捉蚊子，一条蛇咬住了他的尾巴。小壁虎一挣，尾巴断了，他逃走了。没有尾巴多难看啊！他去向小鱼借尾巴，小鱼说：“我要用尾巴拨水呢。”他去向老牛借尾巴，老牛说：“我要用尾巴赶蚊子呢。”小壁虎很难过，只好爬回家。妈妈笑着说：“你转过身看看。”小壁虎一看，原来自己又长出了一条新尾巴，他高兴得叫了起来。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小壁虎断了尾巴，去借尾巴没借到，最后自己长出了新尾巴 | 原来自己又长出了一条新尾巴
- 小壁虎在墙上捉蚊子 ~onepart
- 小鱼把尾巴借给了小壁虎 ~reversed
?1 小壁虎的尾巴是怎么断的？ | How did the gecko lose its tail?
= 蛇咬住了它的尾巴，它一挣，尾巴断了 | 一条蛇咬住了他的尾巴。小壁虎一挣，尾巴断了
- 它在墙上摔了一跤 ~unsaid
- 老牛踩断了它的尾巴 ~unsaid
?1 老牛为什么不借尾巴？ | Why would the ox not lend its tail?
= 它要用尾巴赶蚊子 | 我要用尾巴赶蚊子呢
- 它要用尾巴拨水 ~who
- 它的尾巴太短了 ~unsaid
?2 没借到尾巴，小壁虎心情怎么样？ | How did the gecko feel when no one would lend a tail?
= 很难过 | 小壁虎很难过
- 很得意 ~opposite
- 很生气，骂了小鱼和老牛 ~unsaid
?2 看到自己长出新尾巴，小壁虎心情怎么样？ | How did the gecko feel on seeing its new tail?
= 非常高兴 | 他高兴得叫了起来
- 很害怕 ~unsaid
- 还是很难过 ~opposite
?2 妈妈“笑着说”，说明妈妈心里怎么样？ | What does Mother's smile show?
≈ 她知道尾巴会长出来，一点儿也不着急 | 妈妈笑着说 | 原来自己又长出了一条新尾巴
- 她很着急，不知道怎么办 ~opposite
- 她在笑小壁虎难看 ~unsaid

# 想飞的小乌龟
小乌龟看见大雁在天上飞，羡慕极了。他求大雁带他一起飞。两只大雁想了个办法：它们咬住一根木棍的两头，让小乌龟咬住木棍的中间，千万不要开口。大雁飞起来了，小乌龟也飞上了天。地上的小动物看见了，都喊：“快看，乌龟飞起来了！”小乌龟得意极了，张开嘴说：“是我想的……”话还没说完，他就从天上掉了下来，掉进了池塘里。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小乌龟靠大雁飞上了天，因为得意张开了嘴，掉了下来 | 小乌龟得意极了，张开嘴说
- 大雁在天上飞 ~detail
- 小乌龟一直咬住木棍，最后平平安安地飞到了南方 ~reversed
?1 大雁想了什么办法带小乌龟飞？ | How did the geese plan to carry the tortoise?
= 大雁咬住木棍两头，小乌龟咬住木棍中间 | 它们咬住一根木棍的两头，让小乌龟咬住木棍的中间
- 让小乌龟坐在大雁的背上 ~unsaid
- 给小乌龟做了一对翅膀 ~unsaid
?1 小乌龟为什么掉了下来？ | Why did the tortoise fall?
= 它张开嘴说话，松开了木棍 | 张开嘴说：“是我想的……”话还没说完，他就从天上掉了下来
- 大雁把木棍放开了 ~who
- 木棍断了 ~unsaid
?2 小乌龟看见大雁在天上飞，心里怎么样？ | How did the tortoise feel watching the geese?
= 非常羡慕 | 羡慕极了
- 很害怕 ~unsaid
- 一点儿也不在意 ~opposite
?2 听到小动物们喊，小乌龟心情怎么样？ | How did the tortoise feel hearing the animals shout?
= 得意极了 | 小乌龟得意极了
- 很难过 ~opposite
- 很害羞，一句话也不说 ~opposite
?2 小乌龟说“是我想的”，可以看出他是一个怎样的小动物？ | What does "it was my idea" show about the tortoise?
≈ 爱面子、爱夸自己 | 小乌龟得意极了 | 是我想的
- 很谦虚 ~opposite
- 很胆小 ~unsaid

# 小熊的小木屋
小熊自己盖了一座小木屋。下雨天，小兔跑来躲雨，小熊让她进来了。刮风天，小鸟飞来避风，小熊也让她进来了。下雪天，小鹿冻得直打哆嗦，小熊又让他进来了。小木屋太小，大家挤在一起。第二年春天，小兔、小鸟和小鹿一起来帮小熊，把小木屋盖得又高又大。小熊站在新屋子前面，乐得合不拢嘴。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小熊让大家进屋躲风雨雪，大家后来帮小熊盖了大屋子 | 小兔、小鸟和小鹿一起来帮小熊，把小木屋盖得又高又大
- 下雨天小兔来躲雨 ~onepart
- 小熊把大家都关在了门外 ~reversed
?1 下面哪一句按顺序讲清了故事？ | Which retelling keeps the order of the story?
= 小兔、小鸟、小鹿先后来躲风雨雪，春天大家帮小熊盖了大屋子 | 第二年春天
- 大家先帮小熊盖了大屋子，后来才来躲雨 ~order
- 小熊去小兔家躲雨 ~who
?1 下雪天谁来了？ | Who came on the snowy day?
= 小鹿 | 下雪天，小鹿冻得直打哆嗦
- 小兔 ~other
- 小鸟 ~other
?2 小鹿来的时候是什么样子？ | What state was the deer in when it came?
= 冻得直打哆嗦 | 小鹿冻得直打哆嗦
- 高高兴兴地唱着歌 ~unsaid
- 热得满头大汗 ~opposite
?2 看到新屋子，小熊心情怎么样？ | How did the bear feel at the new house?
= 非常高兴 | 乐得合不拢嘴
- 很伤心 ~opposite
- 很生气 ~unsaid
?2 小兔、小鸟和小鹿为什么来帮小熊？ | Why did the animals come to help the bear?
≈ 它们感谢小熊帮助过它们 | 小熊让她进来了 | 小熊又让他进来了 | 一起来帮小熊
- 小熊给了它们很多钱 ~unsaid
- 它们想把小熊赶走 ~opposite

# 太阳公公的花园
太阳公公有一个大花园，可是花园里一朵花也没有。他请风伯伯帮忙。风伯伯把种子吹到了花园里，可是种子不发芽。他又请雨姐姐帮忙，雨姐姐洒下细细的雨，种子喝饱了水。太阳公公天天照着花园，没过多久，种子发芽了，开出了红的、黄的、白的花。太阳公公说：“这是我们大家的花园。”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 风、雨和太阳一起努力，让花园开满了花 | 这是我们大家的花园
- 风伯伯把种子吹到了花园里 ~onepart
- 太阳公公一个人种出了花 ~reversed
?1 种子为什么开始不发芽？ | Why did the seeds not sprout at first?
≈ 种子还没有喝到水 | 可是种子不发芽 | 雨姐姐洒下细细的雨，种子喝饱了水
- 种子被风吹走了 ~unsaid
- 太阳太热，把种子晒坏了 ~unsaid
?1 雨姐姐是怎么帮忙的？ | How did Sister Rain help?
= 洒下细细的雨 | 雨姐姐洒下细细的雨
- 把种子吹到花园里 ~who
- 天天照着花园 ~who
?2 太阳公公为什么请风伯伯帮忙？ | Why did Grandpa Sun ask the wind for help?
= 花园里一朵花也没有 | 可是花园里一朵花也没有
- 花园里花太多了 ~opposite
- 风伯伯想看花 ~unsaid
?2 花开了，太阳公公心里怎么样？ | How did Grandpa Sun feel when the flowers opened?
≈ 很高兴，也很感谢大家 | 开出了红的、黄的、白的花 | 这是我们大家的花园
- 很生气 ~unsaid
- 很得意，觉得都是自己的功劳 ~opposite
?2 “这是我们大家的花园”说明了什么？ | What does "this garden is all of ours" show?
≈ 花园是大家一起种出来的 | 这是我们大家的花园 | 风伯伯把种子吹到了花园里 | 雨姐姐洒下细细的雨
- 太阳公公不要花园了 ~unsaid
- 花园是太阳公公一个人的 ~opposite

# 胆小的小老鼠
小老鼠胆子很小，听见一点儿声音就躲进洞里。一天晚上，他看见猫来了，正要去抓睡着的小老鼠们。小老鼠的心怦怦直跳，可是他还是跑出洞，大喊一声：“猫来了！”大家都醒了，一下子都跑进了洞里，猫一只也没抓到。大家围着小老鼠说：“你真勇敢！”小老鼠红着脸说：“其实我也很害怕。”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 胆小的小老鼠在猫来时大胆喊醒了大家 | 他还是跑出洞，大喊一声
- 小老鼠听见一点儿声音就躲进洞里 ~onepart
- 小老鼠一个人躲进洞里，大家都被猫抓走了 ~reversed
?1 小老鼠看见猫来了，做了什么？ | What did the mouse do on seeing the cat?
= 跑出洞，大喊“猫来了” | 他还是跑出洞，大喊一声：“猫来了！”
- 马上躲进洞里 ~opposite
- 和猫打了一架 ~unsaid
?1 故事的结果是什么？ | How does the story end?
= 大家都跑进了洞里，猫一只也没抓到 | 猫一只也没抓到
- 猫抓到了很多小老鼠 ~opposite
- 小老鼠被猫抓走了 ~unsaid
?2 看见猫来了，小老鼠心里怎么样？ | How did the mouse feel when it saw the cat?
= 很紧张，心怦怦直跳 | 小老鼠的心怦怦直跳
- 一点儿也不怕 ~opposite
- 很高兴 ~unsaid
?2 大家夸小老鼠时，小老鼠是什么样子？ | How did the mouse look when praised?
= 红着脸 | 小老鼠红着脸说
- 得意地大笑 ~opposite
- 生气地跑开了 ~unsaid
?2 小老鼠说“其实我也很害怕”，可以看出什么？ | What does "I was scared too" show?
≈ 他虽然害怕，还是为了大家去做了 | 其实我也很害怕 | 他还是跑出洞
- 他一点儿也不害怕 ~opposite
- 他不想救大家 ~opposite

# 小河和小草
小河在山下流过，小草长在小河边。小河说：“小草，你真没用，只会站在这里。”小草没说话。一年夏天，天很久不下雨，小河的水越来越少，岸边的泥土被太阳晒得裂开了。小草把根扎进土里，牢牢地抓住泥土，没让泥土落进河里。小河红着脸说：“小草，谢谢你，原来你也这么有用。”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小河看不起小草，后来小草护住了泥土，小河明白了小草也有用 | 原来你也这么有用
- 天很久不下雨 ~detail
- 小草一直看不起小河 ~who
?1 小草是怎么帮小河的？ | How did the grass help the river?
= 把根扎进土里，抓住泥土，没让泥土落进河里 | 小草把根扎进土里，牢牢地抓住泥土，没让泥土落进河里
- 给小河送来了雨水 ~unsaid
- 把小河的水喝光了 ~opposite
?1 天很久不下雨，小河怎么样了？ | What happened to the river in the long dry spell?
= 水越来越少 | 小河的水越来越少
- 水越来越多 ~opposite
- 水变成了冰 ~unsaid
?2 开头小河觉得小草怎么样？ | What did the river think of the grass at first?
= 很没用 | 小草，你真没用
- 很了不起 ~opposite
- 很漂亮 ~unsaid
?2 小河最后“红着脸”，说明它心里怎么样？ | What does the river's blush show at the end?
≈ 为自己说过的话感到不好意思 | 小河红着脸说 | 小草，你真没用
- 被太阳晒红了 ~life
- 很生气 ~unsaid
?2 被小河说没用，小草是怎么做的？ | What did the grass do when called useless?
= 没说话 | 小草没说话
- 和小河大吵了一架 ~opposite
- 哭着跑开了 ~unsaid

# 会讲故事的小书
小书住在书架的最高层，好久没有人来看他了，他身上落满了灰。他很孤单，每天都盼着有人把他拿下来。一天，小明踩着凳子，把小书拿了下来，擦干净灰，一页一页地读起来。小书高兴极了，把自己的故事全都讲给小明听。从那以后，小明每天放学都来读小书，小书再也不孤单了。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 孤单的小书被小明拿下来读，从此不再孤单 | 小书再也不孤单了
- 小书住在书架的最高层 ~detail
- 小明把小书放到了书架最高层 ~reversed
?1 下面哪一句按顺序讲清了故事？ | Which retelling keeps the order of the story?
= 小书很孤单，小明把它拿下来读，以后天天来读 | 一天，小明踩着凳子，把小书拿了下来
- 小明天天来读小书，后来小书才变得孤单 ~order
- 小书自己跳下书架去找小明 ~unsaid
?1 小书身上为什么落满了灰？ | Why was the book covered in dust?
= 好久没有人来看他了 | 好久没有人来看他了，他身上落满了灰
- 小明把灰撒在了他身上 ~unsaid
- 风把灰吹进了屋子 ~unsaid
?2 没有人来看的时候，小书心里怎么样？ | How did the book feel when nobody came?
= 很孤单 | 他很孤单
- 很快乐 ~opposite
- 很生气 ~unsaid
?2 小明读小书的时候，小书心情怎么样？ | How did the book feel when Xiaoming read it?
= 高兴极了 | 小书高兴极了
- 很害怕 ~unsaid
- 很难过 ~opposite
?2 “每天都盼着有人把他拿下来”，说明小书心里想什么？ | What does the book long for?
≈ 他很想有人来读他 | 每天都盼着有人把他拿下来 | 小书高兴极了，把自己的故事全都讲给小明听
- 他想一直待在书架上 ~opposite
- 他想变成一张纸 ~unsaid

# 小蚂蚁过河
小蚂蚁要到河对岸去找妈妈，可是河太宽了，他过不去，急得在岸边团团转。一片树叶从树上落下来，飘到了河边。小蚂蚁爬上树叶，树叶像一只小船，慢慢地漂到了对岸。小蚂蚁跳上岸，看见了妈妈，高兴地扑进妈妈怀里。他回过头，对着树叶大声说：“谢谢你，小船！”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小蚂蚁坐着树叶过了河，找到了妈妈 | 树叶像一只小船，慢慢地漂到了对岸
- 一片树叶从树上落下来 ~onepart
- 妈妈坐着树叶过河来找小蚂蚁 ~who
?1 小蚂蚁为什么过不去河？ | Why could the ant not cross?
= 河太宽了 | 可是河太宽了，他过不去
- 河里有大鱼 ~unsaid
- 天太黑了 ~unsaid
?1 小蚂蚁是怎么过河的？ | How did the ant cross?
= 爬上一片树叶，树叶漂到了对岸 | 小蚂蚁爬上树叶，树叶像一只小船，慢慢地漂到了对岸
- 游过去的 ~unsaid
- 妈妈把他背过去的 ~unsaid
?2 过不去河时，小蚂蚁心里怎么样？ | How did the ant feel when it could not cross?
= 很着急 | 急得在岸边团团转
- 很开心 ~opposite
- 一点儿也不在意 ~opposite
?2 看见妈妈时，小蚂蚁心情怎么样？ | How did the ant feel on seeing its mother?
= 很高兴 | 高兴地扑进妈妈怀里
- 很害怕 ~unsaid
- 很难过 ~opposite
?2 小蚂蚁为什么叫树叶“小船”？ | Why does the ant call the leaf a little boat?
≈ 树叶像船一样把他送过了河 | 树叶像一只小船 | 慢慢地漂到了对岸
- 树叶真的是一只船 ~life
- 他不知道树叶的名字 ~unsaid

# 不爱分享的小松鼠
秋天，小松鼠存了满满一屋子松果，谁来借他都不给。冬天到了，下了一场大雪，小松鼠的屋顶被雪压坏了，他冻得发抖。他去敲小兔的门，心里想：我没有借给她松果，她一定不让我进去。没想到小兔打开门，把他拉进屋，还给他端来一碗热汤。小松鼠低下头，说：“明天我请你吃松果。”
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 不爱分享的小松鼠得到了小兔的帮助，愿意分享了 | 明天我请你吃松果
- 小松鼠存了满满一屋子松果 ~onepart
- 小兔不让小松鼠进门 ~reversed
?1 小松鼠为什么去敲小兔的门？ | Why did the squirrel knock at the rabbit's door?
= 他的屋顶被雪压坏了，他冻得发抖 | 小松鼠的屋顶被雪压坏了，他冻得发抖
- 他想去借松果 ~unsaid
- 小兔请他去吃饭 ~unsaid
?1 小兔是怎么做的？ | What did the rabbit do?
= 把他拉进屋，给他端来一碗热汤 | 把他拉进屋，还给他端来一碗热汤
- 关上门不理他 ~opposite
- 向他要松果 ~unsaid
?2 敲门的时候，小松鼠心里怎么想？ | What did the squirrel think as it knocked?
= 担心小兔不让他进去 | 她一定不让我进去
- 相信小兔一定会欢迎他 ~opposite
- 想着要吃小兔的萝卜 ~unsaid
?2 小松鼠“低下头”，说明他心里怎么样？ | What does the squirrel lowering its head show?
≈ 为以前不肯借松果感到不好意思 | 小松鼠低下头 | 谁来借他都不给
- 他很冷，想睡觉 ~unsaid
- 他很得意 ~opposite
?2 小兔开门的时候，小松鼠心里怎么样？ | How did the squirrel feel when the rabbit opened the door?
= 没想到，很吃惊 | 没想到小兔打开门
- 早就知道会这样 ~opposite
- 很生气 ~unsaid

# 小灯笼
小灯笼挂在门口，每天晚上都亮着。他觉得自己的光太小了，比不上天上的月亮。一天晚上，天上没有月亮，也没有星星，路上黑黑的。一个小女孩迷了路，正在哭。她看见了小灯笼的光，就顺着光走到了家门口。妈妈抱住她，对小灯笼说：“谢谢你给我们照亮了路。”小灯笼听了，觉得自己的光一点儿也不小。
?1 这个故事主要讲了什么？ | What is the story mainly about?
= 小灯笼的光帮迷路的小女孩找到了家，他不再觉得自己没用 | 小灯笼听了，觉得自己的光一点儿也不小
- 小灯笼挂在门口，每天晚上都亮着 ~onepart
- 月亮帮小女孩找到了家 ~who
?1 小女孩是怎么回到家的？ | How did the girl get home?
= 顺着小灯笼的光走到了家门口 | 她看见了小灯笼的光，就顺着光走到了家门口
- 看着月亮找到了家 ~opposite
- 妈妈出来找到了她 ~unsaid
?1 那天晚上路上为什么黑黑的？ | Why was the road dark that night?
= 天上没有月亮，也没有星星 | 天上没有月亮，也没有星星，路上黑黑的
- 小灯笼没有亮 ~opposite
- 下了大雨 ~unsaid
?2 开头小灯笼觉得自己怎么样？ | What did the lantern think of itself at first?
= 光太小，比不上月亮 | 他觉得自己的光太小了，比不上天上的月亮
- 比月亮还亮 ~opposite
- 光太大了 ~opposite
?2 迷路的时候，小女孩心里怎么样？ | How did the girl feel when lost?
≈ 很害怕，很着急 | 一个小女孩迷了路，正在哭 | 路上黑黑的
- 很开心 ~opposite
- 很得意 ~unsaid
?2 小灯笼最后为什么觉得自己的光一点儿也不小？ | Why does the lantern stop thinking its light small?
≈ 它的光帮别人找到了家 | 谢谢你给我们照亮了路 | 就顺着光走到了家门口
- 它的光变得和月亮一样大了 ~unsaid
- 天上的月亮不见了 ~other
`;

/** FABLES_3 are the fables of reading-3-fables, retold for the subject from old tales. */
export const FABLES_3 = `
# 自相矛盾
古时候，楚国有个卖矛和盾的人。他先举起盾，对大家说：“我的盾最坚固，什么东西都刺不穿它！”接着又举起矛说：“我的矛最快，什么东西都能刺穿！”一个人问他：“用你的矛去刺你的盾，会怎么样呢？”那个人张着嘴，一句话也答不上来。
?1 这个人卖的是什么？ | What was the man selling?
= 矛和盾 | 有个卖矛和盾的人
- 刀和剑 ~unsaid
- 弓和箭 ~unsaid
?1 他是怎样夸他的盾的？ | How did he praise his shield?
= 什么东西都刺不穿它 | 我的盾最坚固，什么东西都刺不穿它
- 什么东西都能被它刺穿 ~other
- 又轻又好看 ~unsaid
?1 有人问了他什么？ | What was he asked?
= 用你的矛去刺你的盾，会怎么样 | 用你的矛去刺你的盾，会怎么样呢
- 你的矛卖多少钱 ~unsaid
- 你的矛和你的盾都是从哪里买来的 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 说话做事要前后一致，不能自己打自己的嘴巴 | 那个人张着嘴，一句话也答不上来 | 我的盾最坚固，什么东西都刺不穿它 | 我的矛最快，什么东西都能刺穿
- 盾要做得很坚固 ~detail
- 买东西要买最便宜的，一分钱也不能多花，不然就是吃亏 ~never
?2 这个人错在哪里？ | Where did the man go wrong?
≈ 他前后说的话互相抵触 | 我的矛最快，什么东西都能刺穿 | 我的盾最坚固，什么东西都刺不穿它
- 他的矛不够快，刺不穿盾 ~never
- 他卖东西时声音太小 ~never
?2 他为什么答不上来？ | Why could he not answer?
≈ 不管怎么回答，他总有一句话是错的 | 一句话也答不上来 | 用你的矛去刺你的盾，会怎么样呢 | 我的盾最坚固，什么东西都刺不穿它
% 两句夸口放在一起就出了问题：如果矛刺穿了盾，“什么东西都刺不穿”的盾就说错了；如果矛刺不穿盾，“什么东西都能刺穿”的矛就说错了。不管怎么答，总有一句是错的，所以他答不上来。 | Put his two boasts together and the trouble shows: if the spear pierces the shield, the shield “nothing can pierce” was a lie; if it does not, the spear that “pierces anything” was. Either way one of his words is wrong, so he has no answer.
- 他没有听清楚别人问的到底是什么话 ~never
- 他的盾被刺穿了 ~never

# 掩耳盗铃
从前有个人，看见别人家门上挂着一只大铃，很想把它偷走。可是铃一碰就会响，响了就会被人发现。他想了一个“好办法”：用手按住自己的耳朵，听不见响声，别人也就听不见了。他按住耳朵，伸手去摘铃。铃“丁零零”响了起来，主人跑出来，一下子就把他抓住了。
?1 这个人想偷什么？ | What did the man want to steal?
= 门上的铃 | 看见别人家门上挂着一只大铃
- 门上的锁 ~unsaid
- 家里的钱 ~unsaid
?1 他想出的“好办法”是什么？ | What was his "clever idea"?
= 按住自己的耳朵 | 用手按住自己的耳朵
- 把铃包起来 ~unsaid
- 等主人睡着了再去 ~unsaid
?1 最后怎么样了？ | What happened in the end?
= 铃响了，他被主人抓住了 | 主人跑出来，一下子就把他抓住了
- 他偷走了铃，没有人发现 ~opposite
- 铃一点声音也没有 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 自己骗自己，事实不会因此改变 | 铃“丁零零”响了起来 | 用手按住自己的耳朵，听不见响声，别人也就听不见了 | 一下子就把他抓住了
- 铃一碰就会响 ~detail
- 想要什么东西，就要想办法拿到它 ~reversed
?2 这个人错在哪里？ | Where did the man go wrong?
≈ 以为自己听不见，别人也就听不见 | 听不见响声，别人也就听不见了 | 主人跑出来，一下子就把他抓住了
- 他的耳朵不好 ~never
- 他去偷铃的时候，天还太亮了，被人看见 ~never
?2 他的办法为什么没有用？ | Why did his trick fail?
≈ 他按住的是自己的耳朵，铃声还是会被别人听见 | 主人跑出来 | 用手按住自己的耳朵 | 铃“丁零零”响了起来
- 铃太大太重了，他一个人怎么用力也拿不动，只好放下 ~never
- 主人一直站在门口 ~never

# 南辕北辙
古时候，有个人要到南方的楚国去，可是赶着马车一直往北走。路人提醒他：“楚国在南边，你怎么往北走呢？”他说：“我的马跑得快！”路人说：“马再快，方向错了也到不了。”他又说：“我带的钱很多，我的车夫赶车的本领也很高！”说完，他催着马车继续往北跑。他的条件越好，离楚国就越远。
?1 这个人要到哪里去？ | Where was the man going?
= 南方的楚国 | 有个人要到南方的楚国去
- 北方的一个国家 ~opposite
- 他自己的家 ~unsaid
?1 他说了自己的哪些好条件？ | What advantages did he say he had?
= 马快，钱多，车夫本领高 | 我带的钱很多，我的车夫赶车的本领也很高 | 我的马跑得快
- 只有马跑得快 ~part
- 他认识去楚国的路，不会走错 ~unsaid
?1 听了路人的提醒，他怎么做的？ | What did he do after the passer-by warned him?
= 继续往北跑 | 他催着马车继续往北跑
- 掉头往南走 ~opposite
- 停下来问路 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 做事先要看准方向，方向错了，条件越好离目标越远 | 他的条件越好，离楚国就越远 | 赶着马车一直往北走 | 马再快，方向错了也到不了
- 赶远路一定要有一匹跑得快的好马，才能早一点儿到楚国 ~detail
- 出门要多带一些钱 ~onepart
?2 这个人错在哪里？ | Where did the man go wrong?
≈ 方向错了还不肯改 | 他催着马车继续往北跑 | 楚国在南边，你怎么往北走呢
- 他的马跑得太慢了 ~never
- 他带的钱不够 ~reversed
?2 路人的话说明了什么？ | What do the passer-by's words show?
≈ 方向错了，跑得再快也到不了 | 马再快，方向错了也到不了 | 他的条件越好，离楚国就越远
- 马跑得越快，就能越早到楚国 ~reversed
- 楚国离得很近 ~never

# 滥竽充数
古时候，齐宣王喜欢听吹竽，每次都要三百个人一起吹。有个南郭先生，根本不会吹竽，也混进了这支队伍。别人吹的时候，他就捧着竽，摇头晃脑，装出很会吹的样子。后来齐宣王死了，他的儿子当了国王。新国王也爱听吹竽，可他喜欢一个一个地听。南郭先生知道混不下去了，只好偷偷地逃走了。
?1 齐宣王喜欢怎样听吹竽？ | How did King Xuan like to hear the yu?
= 三百个人一起吹 | 每次都要三百个人一起吹
- 一个一个地听 ~other
- 只听南郭先生吹 ~unsaid
?1 南郭先生在队伍里怎样做？ | What did Mr Nanguo do in the band?
= 捧着竽装样子 | 装出很会吹的样子
- 跟着大家认真地吹 ~opposite
- 教别人吹 ~unsaid
?1 南郭先生最后怎么样了？ | What became of Mr Nanguo?
= 偷偷地逃走了 | 只好偷偷地逃走了
- 当上了国王 ~unsaid
- 跟别人学会了吹竽 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 没有真本领，靠装是混不长久的 | 南郭先生知道混不下去了，只好偷偷地逃走了 | 根本不会吹竽 | 装出很会吹的样子
- 国王都很喜欢听很多人一起吹竽 ~detail
- 只要装得像，就能一直混下去 ~reversed
?2 南郭先生为什么混不下去了？ | Why could Mr Nanguo not get by any longer?
≈ 新国王一个一个地听，他不会吹就会被发现 | 可他喜欢一个一个地听 | 根本不会吹竽 | 别人吹的时候，他就捧着竽
- 新国王一点儿也不喜欢听吹竽，把乐队都赶走了 ~never
- 他的竽坏了 ~never
?2 南郭先生应该怎么做？ | What should Mr Nanguo have done?
≈ 认真学好真本领 | 根本不会吹竽 | 只好偷偷地逃走了
- 找一个更大的队伍混进去 ~reversed
- 吹得更响一点 ~never

# 杞人忧天
古时候，杞国有个人，整天担心天会掉下来，地会陷下去，自己没有地方躲。他愁得吃不下饭，睡不着觉。有个朋友去开导他：“天是一团气，到处都有，怎么会掉下来呢？地是一块块土，四面八方都是，怎么会陷呢？”这个人听了，放下心来，高兴地笑了。
?1 这个杞国人担心什么？ | What was the man of Qi afraid of?
= 天会掉下来，地会陷下去 | 整天担心天会掉下来，地会陷下去
- 家里没有饭吃，会饿肚子 ~unsaid
- 朋友不理他 ~unsaid
?1 他担心得怎么样？ | How badly did he worry?
= 吃不下饭，睡不着觉 | 他愁得吃不下饭，睡不着觉
- 天天出去玩 ~opposite
- 只是有一点儿担心，照样吃饭睡觉 ~part
?1 朋友是怎样开导他的？ | How did his friend reason with him?
= 天是一团气，地是一块块土，不会掉下来，也不会陷下去 | 天是一团气，到处都有，怎么会掉下来呢 | 地是一块块土，四面八方都是，怎么会陷呢
- 叫他搬到别的地方去住，那里的天不会掉下来，地也不会陷 ~unsaid
- 送给他一间房子 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要为没有根据的事白白担心 | 这个人听了，放下心来，高兴地笑了 | 整天担心天会掉下来，地会陷下去 | 天是一团气，到处都有，怎么会掉下来呢
- 杞国有个人 ~detail
- 天真的有一天会塌下来，要早做准备 ~reversed
?2 这个人错在哪里？ | Where did the man go wrong?
≈ 他为不会发生的事整天发愁 | 整天担心天会掉下来 | 他愁得吃不下饭，睡不着觉 | 怎么会掉下来呢
- 他吃得太少 ~never
- 他不愿意和身边的人交朋友 ~never
?2 朋友的话起了什么作用？ | What did the friend's words do?
≈ 让他明白担心是多余的，放下心来 | 这个人听了，放下心来 | 天是一团气，到处都有，怎么会掉下来呢
- 让他更加担心了，整天整夜睡不着觉 ~reversed
- 让他搬了家 ~never

# 郑人买履
郑国有个人想买一双新鞋。他在家先用绳子量好自己脚的大小，可是出门时忘了带。到了集市，他拿起鞋子才发现量好的绳子没带，就说：“我忘了带尺码！”他跑回家去拿，等他再赶回来，集市已经散了，鞋子没有买成。有人问他：“你为什么不用自己的脚试一试呢？”他说：“我宁可相信量好的尺码，也不相信自己的脚。”
?1 他是怎样量脚的大小的？ | How did he measure his foot?
= 用绳子量 | 他在家先用绳子量好自己脚的大小
- 用尺子量 ~unsaid
- 请别人帮他量 ~unsaid
?1 到了集市，他发现了什么？ | What did he find at the market?
= 量好的绳子没带 | 量好的绳子没带
- 鞋子都已经卖完了 ~unsaid
- 钱忘了带 ~unsaid
?1 最后他买到鞋子了吗？ | Did he buy the shoes in the end?
= 没有，集市已经散了 | 集市已经散了，鞋子没有买成
- 买到了一双合脚的新鞋 ~opposite
- 买到了一双旧鞋 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 做事要看实际，不能死守老办法 | 我宁可相信量好的尺码，也不相信自己的脚 | 等他再赶回来，集市已经散了，鞋子没有买成
- 买鞋要先量好脚 ~onepart
- 出门不能忘带东西，要先检查一遍 ~detail
?2 这个人错在哪里？ | Where did the man go wrong?
= 他只信量好的尺码，不信自己的脚 | 我宁可相信量好的尺码，也不相信自己的脚
- 他走路太慢 ~never
- 他家离集市太远，走到时天都黑了 ~never
?2 他本来可以怎样做？ | What could he have done instead?
= 用自己的脚试一试 | 你为什么不用自己的脚试一试呢
- 再跑回家拿一次绳子 ~reversed
- 明天再来买 ~never

# 叶公好龙
古时候有个叶公，说自己最喜欢龙。他家的墙上画着龙，柱子上刻着龙，衣服上也画着龙。天上的真龙知道了，很受感动，就飞到叶公家来，把头伸进窗户里看他。叶公一看见真龙，吓得脸色发白，转身就跑。原来，叶公喜欢的只是画上的龙，并不是真的龙。
?1 叶公家里哪些地方有龙？ | Where in Lord Ye's house were dragons?
= 墙上、柱子上和衣服上 | 他家的墙上画着龙，柱子上刻着龙，衣服上也画着龙
- 只有墙上 ~part
- 院子里养着一条真的龙 ~unsaid
?1 真龙为什么来叶公家？ | Why did the real dragon come?
≈ 它听说叶公喜欢龙，很受感动 | 天上的真龙知道了，很受感动 | 说自己最喜欢龙
- 它迷路了 ~unsaid
- 是叶公派人把它请到家里来做客的 ~unsaid
?1 叶公看见真龙后怎么做？ | What did Lord Ye do when he saw the real dragon?
= 吓得转身就跑 | 吓得脸色发白，转身就跑
- 高兴地请它进屋 ~opposite
- 给它画了一张像 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不能只是嘴上说喜欢，心里并不是真的喜欢 | 叶公喜欢的只是画上的龙，并不是真的龙 | 说自己最喜欢龙 | 吓得脸色发白，转身就跑
- 龙会飞到人家里来 ~detail
- 叶公是真心喜欢龙的，只是突然看见真龙被吓了一跳 ~reversed
?2 叶公错在哪里？ | Where did Lord Ye go wrong?
≈ 他说喜欢龙，其实只是喜欢龙的样子 | 原来，叶公喜欢的只是画上的龙 | 说自己最喜欢龙 | 他家的墙上画着龙
- 他画在墙上和柱子上的龙一点也不好看 ~never
- 他家的窗户太小 ~never
?2 叶公“转身就跑”说明了什么？ | What does his running away show?
≈ 他并不是真的喜欢龙 | 并不是真的龙 | 吓得脸色发白，转身就跑 | 说自己最喜欢龙
- 他想去找更多的画 ~never
- 他跑去请朋友来看龙 ~never

# 鹬蚌相争
一只河蚌张开壳，在河滩上晒太阳。一只鹬飞过来，伸出长嘴去啄蚌肉。河蚌急忙合上壳，紧紧夹住了鹬的嘴。鹬说：“今天不下雨，明天不下雨，你就会干死！”河蚌说：“今天不放你，明天不放你，你就会饿死！”它们谁也不让谁。这时，一个渔夫走过来，毫不费力地把它们一起捉走了。
?1 河蚌是怎样夹住鹬的？ | How did the clam catch the snipe?
= 急忙合上壳，夹住了鹬的嘴 | 河蚌急忙合上壳，紧紧夹住了鹬的嘴
- 用脚夹住了鹬 ~unsaid
- 一下子用力把鹬拉进了水里 ~unsaid
?1 鹬对河蚌说了什么？ | What did the snipe say to the clam?
= 不下雨，你就会干死 | 今天不下雨，明天不下雨，你就会干死
- 不放我，我就会饿死 ~who
- 我们一起回家吧 ~unsaid
?1 最后谁得到了好处？ | Who gained in the end?
≈ 渔夫 | 一个渔夫走过来，毫不费力地把它们一起捉走了 | 它们谁也不让谁
- 鹬 ~opposite
- 河蚌 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 双方互不相让，结果让别人得了好处 | 毫不费力地把它们一起捉走了 | 它们谁也不让谁
- 河蚌喜欢晒太阳 ~detail
- 只要坚持到底，死死不肯放手，最后就能赢 ~reversed
?2 鹬和河蚌错在哪里？ | Where did the snipe and the clam go wrong?
= 它们谁也不让谁 | 它们谁也不让谁
- 它们说话的声音太大 ~never
- 河蚌的壳不够硬 ~never
?2 渔夫为什么能“毫不费力”？ | Why was it so easy for the fisherman?
≈ 鹬和河蚌争个不停，谁也走不了 | 它们谁也不让谁 | 紧紧夹住了鹬的嘴
- 渔夫带了很大的网 ~never
- 鹬和河蚌自己跳进了渔夫的篮子 ~never

# 惊弓之鸟
古时候，有个叫更羸的射箭能手。一天，一只大雁从天上飞过，更羸对魏王说：“我不用箭，只拉一下弓，就能让它掉下来。”他拉开弓，大雁果然掉了下来。魏王很奇怪。更羸说：“它飞得很慢，叫声也很悲惨，可见这只大雁受过箭伤，伤口还没好。它一听见弓弦响，就害怕得拼命往高处飞，伤口裂开，就掉下来了。”
?1 更羸是怎样让大雁掉下来的？ | How did Geng Lei bring the goose down?
= 不用箭，只拉了一下弓 | 我不用箭，只拉一下弓
- 射了一支箭 ~opposite
- 扔了一块石头，打中了它 ~unsaid
?1 更羸从哪里看出大雁受过伤？ | How did Geng Lei tell the goose was hurt?
= 它飞得慢，叫声悲惨 | 它飞得很慢，叫声也很悲惨
- 它的羽毛有一块是红的 ~unsaid
- 魏王告诉他的 ~who
?1 大雁为什么会掉下来？ | Why did the goose fall?
= 听见弓响，拼命往高处飞，伤口裂开了 | 伤口裂开，就掉下来了
- 被更羸射出的箭射中了，一下子掉了下来 ~opposite
- 飞得太累了 ~life
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 仔细观察、认真分析，才能看清事情的原因 | 这只大雁受过箭伤，伤口还没好 | 它飞得很慢，叫声也很悲惨 | 它一听见弓弦响
- 大雁会从天上飞过 ~detail
- 射大雁一定要准备很多支箭，只用一支是不够的 ~never
?2 更羸为什么能做到这件事？ | Why could Geng Lei do it?
≈ 他仔细观察了大雁，知道它受过伤 | 这只大雁受过箭伤 | 它飞得很慢，叫声也很悲惨
- 他的弓特别大 ~never
- 他运气好，正好碰上那只大雁飞累了 ~reversed
?2 魏王“很奇怪”，是因为什么？ | Why was the King of Wei puzzled?
≈ 没有用箭，大雁却掉了下来 | 大雁果然掉了下来 | 我不用箭，只拉一下弓
- 大家都知道更羸根本不会射箭 ~never
- 大雁会说话 ~never

# 塞翁失马
从前，边塞上住着一位老人。有一天，他家的马跑丢了，邻居们来安慰他，他却说：“这不一定是坏事。”过了几个月，丢了的马自己回来了，还带回了一匹好马。邻居们来祝贺他，他又说：“这不一定是好事。”后来，他的儿子骑这匹好马，摔断了腿。邻居们又来安慰，他还是说：“这不一定是坏事。”不久打仗了，年轻人都要去当兵，他的儿子因为腿伤留在了家里，保住了性命。
?1 老人家的马跑丢后，邻居们做了什么？ | What did the neighbours do when the horse ran off?
= 来安慰他 | 邻居们来安慰他
- 来祝贺他 ~other
- 帮他去找马 ~unsaid
?1 跑丢的马回来时，带回了什么？ | What did the lost horse bring back?
= 一匹好马 | 还带回了一匹好马
- 一头牛 ~unsaid
- 老人的儿子 ~unsaid
?1 打仗时，老人的儿子为什么没去当兵？ | Why did his son not go to war?
= 他的腿摔伤了 | 他的儿子因为腿伤留在了家里
- 他年纪太小 ~unsaid
- 他骑马跑走了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 好事和坏事在一定条件下会互相转变 | 他的儿子因为腿伤留在了家里，保住了性命 | 还带回了一匹好马 | 摔断了腿
- 骑马一定会摔断腿 ~never
- 丢了东西一定是坏事，不会变成好事 ~reversed
?2 老人为什么总说“不一定”？ | Why did the old man always say "not necessarily"?
≈ 他明白事情还会变化，不能只看眼前 | 这不一定是坏事 | 这不一定是好事 | 保住了性命
- 他耳朵不太好，总是听不清邻居说的话 ~never
- 他不喜欢邻居 ~never
?2 儿子摔断腿后，结果怎么样？ | How did the son's broken leg turn out?
= 反而让他保住了性命 | 保住了性命 | 他的儿子因为腿伤留在了家里
- 让他再也不能回家 ~reversed
- 让他被叫去当了兵，再也没回来 ~reversed

# 纪昌学射
古时候，纪昌想学射箭，去拜一位射箭的高手为老师。老师说：“你先学会盯住东西不眨眼。”纪昌回家躺在织布机下面，看着上下动的梭子，练了两年，就算针尖刺到眼前，他也不眨眼。老师又说：“你还要学会把小东西看成大东西。”纪昌把一只虱子挂在窗口，天天看着它，三年以后，小小的虱子在他眼里像车轮那么大。这时他拿起弓箭一射，正好射中了虱子。
?1 老师先让纪昌学什么？ | What did the teacher have Ji Chang learn first?
= 盯住东西不眨眼 | 你先学会盯住东西不眨眼
- 拉弓射箭 ~unsaid
- 把小东西看成大东西 ~other
?1 纪昌是怎么练不眨眼的？ | How did Ji Chang train himself not to blink?
= 躺在织布机下面，看着上下动的梭子 | 纪昌回家躺在织布机下面，看着上下动的梭子
- 天天盯着太阳看 ~unsaid
- 盯着挂在窗口的虱子 ~other
?1 练了三年以后，虱子在纪昌眼里有多大？ | How big did the louse look after three years?
= 像车轮那么大 | 小小的虱子在他眼里像车轮那么大
- 像针尖那么小 ~opposite
- 像一座房子那么大 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 学本领要先打好基本功，下苦功夫 | 练了两年 | 三年以后 | 正好射中了虱子
- 纪昌把虱子挂在窗口 ~detail
- 学射箭只要多拉弓就行，用不着练眼力 ~reversed
?2 纪昌为什么最后能射中虱子？ | Why could Ji Chang hit the louse in the end?
≈ 他按老师说的，花了很多年练好了眼力 | 练了两年 | 三年以后，小小的虱子在他眼里像车轮那么大
- 虱子真的变成了车轮那么大 ~never
- 他的弓箭特别好 ~never
?2 下面哪一项最能说明纪昌学得很用心？ | Which best shows how hard Ji Chang worked?
= 就算针尖刺到眼前，他也不眨眼 | 就算针尖刺到眼前，他也不眨眼
- 纪昌想学射箭 ~onepart
- 老师说话不算话 ~never

# 铁杵磨针
传说李白小时候不爱读书，常常跑出去玩。一天，他在小河边看见一位老奶奶，正拿着一根粗粗的铁棒在石头上磨。李白问她磨铁棒做什么，老奶奶说：“我要把它磨成一根针。”李白说：“铁棒这么粗，什么时候才能磨成针呢？”老奶奶说：“只要天天磨，铁棒越磨越细，总有一天会磨成针。”李白听了，很受感动，回去以后就用心读书了。
?1 老奶奶在河边做什么？ | What was the old woman doing by the stream?
= 拿着一根铁棒在石头上磨 | 正拿着一根粗粗的铁棒在石头上磨
- 在河边洗衣服 ~unsaid
- 在河边钓鱼 ~unsaid
?1 老奶奶要把铁棒磨成什么？ | What did she mean to grind the bar into?
= 一根针 | 我要把它磨成一根针
- 一把刀 ~unsaid
- 一根铁棒 ~opposite
?1 李白小时候是什么样的？ | What was Li Bai like as a boy?
= 不爱读书，常常跑出去玩 | 李白小时候不爱读书，常常跑出去玩
- 天天用心读书 ~opposite
- 天天去河边磨铁棒 ~who
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 只要有恒心，天天坚持，难事也能做成 | 只要天天磨，铁棒越磨越细，总有一天会磨成针 | 回去以后就用心读书了
- 老奶奶在河边磨铁棒 ~detail
- 难事做不成，就别去做了 ~reversed
?2 李白为什么后来用心读书了？ | Why did Li Bai start studying hard?
≈ 老奶奶的话让他明白了天天坚持就能成功 | 只要天天磨 | 李白听了，很受感动，回去以后就用心读书了
- 老奶奶送给他一根针 ~never
- 他不想再去河边玩了，因为河边太冷 ~never
?2 “铁棒越磨越细”说明了什么？ | What does "the bar gets thinner" show?
= 每天做一点，事情就会一点点变成 | 铁棒越磨越细，总有一天会磨成针
- 铁棒是软的 ~never
- 磨一天就能磨成针 ~reversed

# 卖油翁
古时候，有个人射箭很准，十支箭能射中八九支，他很得意。一个卖油的老人看了，只是点点头。射箭的人不高兴地问：“你也会射箭吗？我射得不好吗？”老人说：“没什么，只是手熟罢了。”说着，他把一个葫芦放在地上，在葫芦口上放一枚有孔的铜钱，拿起一碗油，从高处倒下去。油像一条线，从钱孔里流进了葫芦，铜钱一点儿也没湿。老人说：“我也没什么，只是手熟罢了。”射箭的人笑着让他走了。
?1 那个人射箭射得怎么样？ | How well did the archer shoot?
= 十支箭能射中八九支 | 十支箭能射中八九支
- 一支也射不中 ~opposite
- 十支只能射中一两支 ~opposite
?1 卖油的老人看那个人射箭，有什么表现？ | How did the old man react to the archery?
= 只是点点头 | 一个卖油的老人看了，只是点点头
- 拍手叫好 ~unsaid
- 大笑起来 ~unsaid
?1 老人倒油的时候，铜钱怎么样？ | What happened to the coin as he poured?
= 一点儿也没湿 | 铜钱一点儿也没湿
- 全被油弄湿了 ~opposite
- 掉进了葫芦里 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 熟能生巧，本领是天天练出来的 | 只是手熟罢了 | 我也没什么，只是手熟罢了
- 卖油的老人比射箭的人射得准 ~never
- 有了本领就可以看不起别人 ~reversed
?2 老人为什么要倒油给射箭的人看？ | Why did the old man pour the oil?
≈ 说明自己的本领也是手熟练出来的，射箭也是一样 | 只是手熟罢了 | 油像一条线，从钱孔里流进了葫芦
- 他想把油卖给射箭的人 ~never
- 他想让射箭的人也去卖油 ~never
?2 下面哪一句是这个故事想说的？ | Which sentence says what the story means?
= 只是手熟罢了 | 只是手熟罢了
- 那个人射箭很准 ~detail
- 老人把一个葫芦放在地上 ~detail

# 黔驴技穷
古时候，黔这个地方没有驴。有个人用船运来一头驴，放在山下。老虎看见这个大家伙，以为是神，躲在树林里偷偷看。有一天，驴大叫一声，老虎吓得逃得远远的。过了几天，老虎走近一些，发现驴也没什么本领，就去碰它。驴生气了，抬起脚来踢老虎。老虎高兴地想：“原来它只有这点本领！”就扑上去把驴吃了。
?1 老虎第一次看见驴，以为它是什么？ | What did the tiger think the donkey was at first?
= 神 | 以为是神
- 一头小牛 ~unsaid
- 一只老虎 ~unsaid
?1 驴大叫一声，老虎怎么样？ | What did the tiger do when the donkey brayed?
= 吓得逃得远远的 | 老虎吓得逃得远远的
- 扑上去把驴吃了 ~other
- 也大叫了一声 ~unsaid
?1 驴生气了，做了什么？ | What did the angry donkey do?
= 抬起脚来踢老虎 | 抬起脚来踢老虎
- 大叫着逃进了树林 ~unsaid
- 坐船走了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 没有真本领，样子再大也会被人看穿 | 发现驴也没什么本领 | 原来它只有这点本领
- 黔这个地方没有驴 ~detail
- 个子大的就一定很厉害 ~reversed
?2 老虎为什么最后敢吃驴？ | Why did the tiger dare eat the donkey in the end?
≈ 它看出驴只会叫和踢，没有别的本领 | 驴大叫一声 | 抬起脚来踢老虎 | 原来它只有这点本领
- 驴睡着了 ~never
- 驴把老虎当成了朋友 ~never
?2 老虎是怎样一步步了解驴的？ | How did the tiger come to know the donkey?
= 先偷偷看，再走近，最后去碰它 | 躲在树林里偷偷看 | 老虎走近一些，发现驴也没什么本领，就去碰它
- 一看见驴就扑上去 ~reversed
- 一直躲在树林里不出来 ~onepart

# 画龙点睛
古时候，有个画家很会画龙。有一次，他在墙上画了四条龙，画得活灵活现，可是都没有画眼睛。人们问他为什么，他说：“画上眼睛，龙就会飞走。”大家都不信，一定要他画。画家只好拿起笔，给两条龙点上了眼睛。忽然，天上打起雷来，那两条龙从墙上飞了起来，飞上了天。没有点眼睛的两条龙，还留在墙上。
?1 画家在墙上画了几条龙？ | How many dragons did the painter paint?
= 四条 | 他在墙上画了四条龙
- 两条 ~part
- 一条 ~unsaid
?1 画家为什么不给龙画眼睛？ | Why did the painter leave out the eyes?
= 画上眼睛，龙就会飞走 | 画上眼睛，龙就会飞走
- 他不会画眼睛 ~unsaid
- 他的笔没有墨了 ~unsaid
?1 点上眼睛的龙怎么样了？ | What happened to the dragons given eyes?
= 从墙上飞了起来，飞上了天 | 那两条龙从墙上飞了起来，飞上了天
- 还留在墙上 ~other
- 从墙上掉了下来 ~unsaid
?2 “画龙点睛”现在常用来比喻什么？ | What does 画龙点睛 now describe?
≈ 在关键的地方加上一笔，让整个东西更加生动 | 给两条龙点上了眼睛 | 那两条龙从墙上飞了起来
- 画家在墙上画了四条龙 ~detail
- 画画时最不要紧的就是眼睛 ~reversed
?2 这个故事里，最重要的一笔是什么？ | Which stroke mattered most in the story?
= 龙的眼睛 | 给两条龙点上了眼睛
- 龙的尾巴 ~never
- 龙身上的鳞 ~never
?2 没有点眼睛的龙为什么还留在墙上？ | Why did the eyeless dragons stay?
≈ 没有眼睛，龙就活不起来 | 没有点眼睛的两条龙，还留在墙上 | 画上眼睛，龙就会飞走
- 它们不想飞 ~never
- 画家把它们擦掉了 ~never

# 杯弓蛇影
古时候，有个人请朋友到家里喝酒。朋友端起杯子，看见杯子里好像有一条小蛇，心里很害怕，可是又不好意思不喝，只好喝了下去。回到家，他就病倒了。主人知道了，到喝酒的屋子里一看，原来墙上挂着一张弓，弓的影子正好照在杯子里，样子像一条蛇。主人又请朋友来，让他坐在原来的地方，朋友一看，杯里又有“蛇”。主人指着墙上的弓说明了原因，朋友一下子明白了，病也马上好了。
?1 朋友在杯子里看见了什么？ | What did the friend see in his cup?
= 好像有一条小蛇 | 看见杯子里好像有一条小蛇
- 一片树叶 ~unsaid
- 一只小虫子 ~unsaid
?1 杯子里的“蛇”其实是什么？ | What was the "snake" really?
= 墙上挂着的弓的影子 | 弓的影子正好照在杯子里，样子像一条蛇
- 一条真的小蛇 ~opposite
- 一根绳子 ~unsaid
?1 朋友回到家以后怎么样了？ | What happened to the friend at home?
= 病倒了 | 回到家，他就病倒了
- 高高兴兴地睡觉了 ~opposite
- 又去喝酒了 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要疑神疑鬼，弄清事情的真相就不会白白害怕 | 朋友一下子明白了，病也马上好了 | 原来墙上挂着一张弓
- 墙上挂着一张弓 ~detail
- 看见可怕的东西，不用弄清楚，躲开就好了 ~reversed
?2 朋友的病为什么马上就好了？ | Why did the friend recover at once?
≈ 他知道了杯里没有蛇，不再害怕了 | 主人指着墙上的弓说明了原因 | 朋友一下子明白了，病也马上好了
- 主人给他吃了药 ~never
- 他把那只杯子扔掉了 ~never
?2 主人为什么请朋友坐在原来的地方？ | Why seat the friend in the same place?
≈ 让他亲眼看到“蛇”是从哪里来的 | 让他坐在原来的地方 | 杯里又有“蛇” | 主人指着墙上的弓说明了原因
- 那个地方最暖和 ~never
- 主人想再吓他一次 ~never

# 买椟还珠
古时候，楚国有个人要卖一颗珍珠。他用木头做了一个漂亮的盒子，用香料把盒子熏得香香的，又在盒子上装饰了很多美玉。一个郑国人看见了，很喜欢这个盒子，就买了下来。可是他打开盒子，把里面的珍珠拿出来，还给了卖珍珠的人，只拿着空盒子高高兴兴地走了。
?1 楚国人要卖什么？ | What was the man of Chu selling?
= 一颗珍珠 | 楚国有个人要卖一颗珍珠
- 一个木头盒子 ~unsaid
- 一块美玉 ~unsaid
?1 郑国人买下了以后做了什么？ | What did the man of Zheng do after buying?
= 把珍珠还给了卖珍珠的人，只拿走了盒子 | 把里面的珍珠拿出来，还给了卖珍珠的人
- 把盒子还了回去，只拿走了珍珠 ~opposite
- 把珍珠和盒子都拿走了 ~unsaid
?1 那个盒子是什么样的？ | What was the box like?
= 香香的，装饰了很多美玉 | 用香料把盒子熏得香香的，又在盒子上装饰了很多美玉
- 又旧又破 ~opposite
- 是用铁做的 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 不要只看外表，丢掉了真正有价值的东西 | 只拿着空盒子高高兴兴地走了 | 把里面的珍珠拿出来，还给了卖珍珠的人
- 楚国人用木头做了一个盒子 ~detail
- 盒子比里面的东西更重要 ~reversed
?2 郑国人错在哪里？ | Where did the man of Zheng go wrong?
= 只看中了好看的盒子，却不要更贵重的珍珠 | 很喜欢这个盒子 | 只拿着空盒子高高兴兴地走了
- 他买东西花的钱太少 ~never
- 他不该到楚国去 ~never
?2 卖珍珠的人把盒子做得太漂亮，结果怎么样？ | What came of the box being so fine?
≈ 买的人只看见了盒子，没看重珍珠 | 很喜欢这个盒子 | 把里面的珍珠拿出来，还给了卖珍珠的人
- 珍珠卖了更多的钱 ~never
- 大家都夸珍珠好 ~never

# 邯郸学步
古时候，燕国有个少年，听说赵国邯郸的人走路姿势特别好看，就跑到邯郸去学。他看见小孩走路，就学小孩；看见老人走路，就学老人；看见女子走路，又学女子。学了很久，邯郸人走路的样子他没学会，连自己原来怎么走路也忘了，最后只好爬着回了家。
?1 少年为什么要去邯郸？ | Why did the youth go to Handan?
= 听说邯郸人走路姿势特别好看 | 听说赵国邯郸的人走路姿势特别好看
- 去邯郸买东西 ~unsaid
- 去邯郸看朋友 ~unsaid
?1 少年在邯郸都学了谁走路？ | Whose walks did he copy?
= 小孩、老人和女子 | 看见小孩走路，就学小孩；看见老人走路，就学老人；看见女子走路，又学女子
- 只学了小孩 ~part
- 学了马和牛 ~unsaid
?1 少年最后是怎么回家的？ | How did he get home in the end?
= 爬着回了家 | 最后只好爬着回了家
- 坐车回了家 ~unsaid
- 用邯郸人的姿势走回了家 ~opposite
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 一味地照搬别人，会连自己原来的本领也丢掉 | 连自己原来怎么走路也忘了 | 看见小孩走路，就学小孩
- 少年是燕国人 ~detail
- 只要多学别人，什么都能学会 ~reversed
?2 少年为什么没学会邯郸人走路？ | Why did he fail to learn?
≈ 他看见谁就学谁，没有自己的想法 | 看见小孩走路，就学小孩 | 看见老人走路，就学老人 | 看见女子走路，又学女子
- 邯郸人不让他学 ~never
- 他在邯郸只待了一天 ~never
?2 “连自己原来怎么走路也忘了”说明了什么？ | What does forgetting his own walk show?
= 他丢掉了自己本来会的本领 | 连自己原来怎么走路也忘了
- 他学会了邯郸人走路 ~reversed
- 他的脚受伤了 ~never

# 盲人摸象
从前，有几个看不见的人想知道大象是什么样子，就一起去摸大象。一个人摸到了象牙，说：“大象像一根又光又滑的大木棍。”一个人摸到了耳朵，说：“大象像一把大扇子。”一个人摸到了腿，说：“大象像一根柱子。”一个人摸到了尾巴，说：“大象像一根绳子。”他们争个不停，谁也不服谁。
?1 摸到耳朵的人说大象像什么？ | What did the one who felt the ear say?
= 一把大扇子 | 一个人摸到了耳朵，说：“大象像一把大扇子。”
- 一根柱子 ~other
- 一根绳子 ~other
?1 说大象像柱子的人摸到了什么？ | What had the one who said "pillar" felt?
= 腿 | 一个人摸到了腿，说：“大象像一根柱子。”
- 尾巴 ~other
- 象牙 ~other
?1 他们最后怎么样了？ | How did it end?
= 争个不停，谁也不服谁 | 他们争个不停，谁也不服谁
- 大家一下子想明白了 ~opposite
- 一起把大象牵回了家 ~unsaid
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 只看到一部分，就不能弄清楚整个东西的样子 | 一个人摸到了象牙 | 一个人摸到了尾巴 | 他们争个不停，谁也不服谁
- 摸到尾巴的人说大象像绳子 ~detail
- 摸到一点儿，就能知道大象的全部样子 ~reversed
?2 他们为什么说得都不一样？ | Why did they all say different things?
≈ 每个人只摸到了大象的一部分 | 一个人摸到了象牙 | 一个人摸到了耳朵 | 一个人摸到了腿
- 他们摸的是不同的大象 ~never
- 大象一直在变样子 ~never
?2 要知道大象真正的样子，他们应该怎么做？ | How should they have found out what an elephant is like?
≈ 把大象全身都摸一摸，再把大家摸到的合起来 | 一个人摸到了象牙 | 他们争个不停，谁也不服谁
- 只摸大象的鼻子 ~onepart
- 谁的声音大就听谁的 ~never

# 朝三暮四
从前，有个老人养了很多猴子。后来家里粮食不多了，他就对猴子们说：“以后每天早上给你们三颗果子，晚上给四颗，好不好？”猴子们一听，都跳起来，很不高兴。老人又说：“那么早上给四颗，晚上给三颗，好不好？”猴子们听了，都高兴地拍起手来。
?1 老人第一次说早上给几颗果子？ | How many fruits did he first offer each morning?
= 三颗 | 每天早上给你们三颗果子，晚上给四颗
- 四颗 ~other
- 七颗 ~unsaid
?1 听了老人第一次的话，猴子们怎么样？ | How did the monkeys take the first offer?
= 都跳起来，很不高兴 | 猴子们一听，都跳起来，很不高兴
- 高兴地拍起手来 ~other
- 一句话也不说 ~unsaid
?1 老人为什么要少给猴子果子？ | Why did the old man cut the fruit?
= 家里粮食不多了 | 后来家里粮食不多了
- 猴子们吃得太胖了 ~unsaid
- 猴子们不听话 ~unsaid
?2 两次说的，猴子们每天得到的果子一样多吗？ | Did the two offers give the same total?
≈ 一样多，都是一天七颗 | 早上给你们三颗果子，晚上给四颗 | 早上给四颗，晚上给三颗
- 第二次多了很多 ~never
- 第一次比第二次多 ~never
?2 这个故事告诉我们什么道理？ | What does the story teach?
≈ 要看清事情的实质，不要被说法的变化弄糊涂 | 早上给四颗，晚上给三颗 | 猴子们听了，都高兴地拍起手来
- 老人养了很多猴子 ~detail
- 先多后少，就一定比先少后多得到的多 ~reversed
?2 猴子们第二次为什么高兴了？ | Why were the monkeys pleased the second time?
≈ 它们只看到早上多了一颗，没想到晚上少了一颗 | 早上给四颗，晚上给三颗 | 都高兴地拍起手来
- 老人给了它们更多的果子 ~never
- 它们不饿了 ~never
`;

/** POEMS_3 are the children's poems of reading-3-poems, written for the subject. */
export const POEMS_3 = `
# 春雨
春雨轻轻地下，
落在柳树上，柳枝绿了；
落在桃树上，桃花红了；
落在田野里，小苗长高了。
春雨说：“我没有颜色，
可我把颜色送给了大家。”
?1 春雨落在桃树上，桃树怎么样了？ | What became of the peach tree when the spring rain fell on it?
= 桃花红了 | 落在桃树上，桃花红了
- 柳枝绿了 ~other
- 小苗长高了 ~other
?1 诗里写了春雨落在哪些地方？ | Where does the rain fall in the poem?
= 柳树上、桃树上和田野里 | 落在柳树上，柳枝绿了 | 落在桃树上，桃花红了 | 落在田野里，小苗长高了
- 只落在柳树上 ~part
- 落在屋顶上和门前的小河里 ~unsaid
?1 读这首诗，眼前是一幅怎样的画面？ | What picture does the poem bring to mind?
≈ 春雨中，柳绿花红，小苗长高 | 落在柳树上，柳枝绿了 | 落在桃树上，桃花红了 | 落在田野里，小苗长高了 | 春雨轻轻地下
- 大雪纷飞，到处白茫茫 ~unsaid
- 秋风吹落了满地黄叶，田野空空的 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 春雨让万物变得五颜六色 | 可我把颜色送给了大家
- 春雨落在柳树上，柳树发芽了 ~narrow
- 春雨下得很大很急 ~never
?2 “我没有颜色，可我把颜色送给了大家”是什么意思？ | What do the rain's words mean?
= 春雨自己没有颜色，却让万物有了颜色 | 我没有颜色
- 春雨自己想要很多颜色，把万物的颜色拿走 ~reversed
- 春雨是红色的 ~never
?2 这首诗表达了怎样的感情？ | What feeling does the poem show?
= 对春雨的喜爱和赞美 | 可我把颜色送给了大家
- 对春雨的讨厌和埋怨 ~reversed
- 对冬天的想念 ~never

# 秋天的信
秋风是邮递员，
送来一封封黄色的信。
信飞到小松鼠家，
小松鼠忙着把松果藏好；
信飞到大雁的窝里，
大雁排好队飞向南方。
信上写着：“冬天要来了，
大家快快准备好！”
?1 诗里“黄色的信”指的是什么？ | What are the "yellow letters" of the poem?
≈ 秋天的落叶 | 送来一封封黄色的信 | 秋风是邮递员 | 冬天要来了
% 诗题是“秋天的信”，送信的是秋风，信是黄色的，一封封飞来飞去。秋天里，被秋风吹得一片片飞的黄色东西是落叶，所以“黄色的信”指的是秋天的落叶；信上写着“冬天要来了”，正是落叶告诉大家的事。 | The poem is “Autumn's Letters”; the autumn wind brings them, they are yellow, and they fly about one by one. What is yellow and blown about by the autumn wind is fallen leaves, so the “yellow letters” are the leaves of autumn; and what they say, “winter is coming”, is what falling leaves tell everyone.
- 邮递员送的真信 ~life
- 小松鼠的松果 ~other
?1 收到信后，小松鼠做了什么？ | What did the squirrel do once it had a letter?
= 忙着把松果藏好 | 小松鼠忙着把松果藏好
- 排好队飞向南方 ~who
- 给秋风写了回信 ~unsaid
?1 大雁收到信后怎么做？ | What did the wild geese do with the letter?
= 排好队飞向南方 | 大雁排好队飞向南方
- 把松果藏好 ~who
- 留在窝里，准备过冬 ~opposite
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 秋天到了，动物们忙着准备过冬 | 大家快快准备好
- 小松鼠忙着把一个个松果藏进树洞里 ~narrow
- 冬天的大雪 ~never
?2 秋风送来的“信”告诉大家什么？ | What do the autumn wind's "letters" tell?
= 冬天要来了，快做准备 | 冬天要来了
- 春天要来了，快去玩吧 ~reversed
- 邮递员要放假了 ~never
?2 把秋风写成邮递员，让诗读起来怎么样？ | What does making the wind a postman do for the poem?
= 生动有趣，好像秋风也是一个人 | 秋风是邮递员
- 秋风真的会像邮递员一样给动物送信 ~life
- 让诗变得很难懂 ~never

# 小河
小河弯弯，
走过青青的山脚，
穿过金黄的稻田，
流过村口的小桥。
它一路唱着歌，
从不停下脚步，
因为大海
在远方等着它。
?1 小河流过了哪些地方？ | Where does the stream flow?
= 山脚、稻田和小桥 | 走过青青的山脚 | 穿过金黄的稻田 | 流过村口的小桥
- 只流过了一片稻田 ~part
- 城市和高楼 ~unsaid
?1 诗里的稻田是什么颜色？ | What colour are the rice fields?
= 金黄 | 穿过金黄的稻田
- 青青 ~other
- 雪白 ~unsaid
?1 小河一路上在做什么？ | What does the stream do along the way?
= 唱着歌，不停地流 | 它一路唱着歌 | 从不停下脚步
- 停下来休息，不想流了 ~opposite
- 往山上流 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 小河不停地流向远方的大海 | 在远方等着它
- 小河绕过了山脚，又流进了稻田 ~narrow
- 大海里有很多鱼 ~never
?2 小河为什么从不停下脚步？ | Why does the stream never stop?
= 大海在远方等着它 | 因为大海
- 它被山追着跑 ~never
- 它不喜欢村口的小桥 ~never
?2 这首诗让我们感受到小河怎样的样子？ | What sort of stream does the poem show?
= 快乐，一直向着目标前进 | 它一路唱着歌
- 很累，想停下来，不再往前走了 ~reversed
- 很害怕大海 ~reversed

# 夜晚的路灯
天黑了，
路灯睁开了眼睛，
一个，两个，三个……
排成长长的队伍。
它们照着回家的人，
照着晚归的小猫，
一直站到天亮，
才悄悄地闭上眼睛。
?1 路灯什么时候“睁开眼睛”？ | When do the street lamps "open their eyes"?
= 天黑了 | 天黑了 | 路灯睁开了眼睛
- 天亮了 ~other
- 中午 ~unsaid
?1 路灯照着谁？ | What do the lamps shine on?
= 回家的人和晚归的小猫 | 它们照着回家的人 | 照着晚归的小猫
- 天上的星星 ~unsaid
- 只照着那些赶路回家的人 ~part
?1 诗里的路灯是怎样排的？ | How do the lamps stand?
= 排成长长的队伍 | 排成长长的队伍
- 围成了一个圆圈 ~unsaid
- 只有一盏 ~opposite
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 路灯整夜为大家照亮回家的路 | 一直站到天亮
- 一只晚归的小猫在路灯下找家 ~narrow
- 天亮以后的街道 ~never
?2 “悄悄地闭上眼睛”指的是什么？ | What does "quietly close their eyes" mean?
= 天亮了，路灯关了 | 才悄悄地闭上眼睛
- 路灯坏了 ~never
- 路灯睡着了，不再亮了一整夜 ~reversed
?2 诗人对路灯有怎样的感情？ | How does the poet feel about the lamps?
= 喜爱和感谢 | 它们照着回家的人
- 讨厌路灯太亮 ~reversed
- 害怕夜晚的路灯 ~never

# 下雪的早晨
推开窗，
哇，世界变白了！
屋顶戴上了白帽子，
大树穿上了白棉衣，
小路盖上了白被子。
我跑出门去，
在雪地上留下
一串小小的脚印。
?1 屋顶变成了什么样子？ | What do the roofs look like?
= 戴上了白帽子 | 屋顶戴上了白帽子
- 穿上了白棉衣 ~other
- 盖上了白被子 ~other
?1 “小路盖上了白被子”，写的是什么？ | What does "the path has a white carpet" describe?
≈ 小路上积满了雪 | 小路盖上了白被子 | 世界变白了 | 下雪的早晨
- 有人在路上放了被子 ~life
- 小路上开满了白花 ~unsaid
?1 “我”跑出门后做了什么？ | What did "I" do on running out?
= 在雪地上留下一串脚印 | 在雪地上留下 | 一串小小的脚印
- 在雪地上堆了一个大雪人 ~unsaid
- 回到屋里睡觉 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 下雪的早晨，到处变白了，“我”很高兴 | 哇，世界变白了
- 屋顶上、大树上都盖着一层厚厚的白雪，冷极了 ~narrow
- 雪化了，小路很湿 ~never
?2 “哇，世界变白了！”表达了“我”怎样的心情？ | What feeling does "Wow, the world has turned white!" show?
= 惊喜 | 哇，世界变白了
- 难过 ~reversed
- 害怕 ~never
?2 诗里把屋顶、大树、小路写得像人一样穿戴，好在哪里？ | Why write the roofs, trees and paths as if dressed?
= 让雪后的景色更生动、更可爱 | 大树穿上了白棉衣
- 告诉我们大树、小路也怕冷，要穿衣服 ~life
- 说明下雪很危险 ~never

# 我是一片叶子
我是一片叶子，
春天，我是嫩嫩的绿；
夏天，我为大家撑起绿伞；
秋天，我换上黄衣服，
飘呀飘，落到树妈妈的脚下。
我变成泥土，
明年春天，
又会回到枝头。
?1 夏天叶子做了什么？ | What does the leaf do in summer?
= 为大家撑起绿伞 | 夏天，我为大家撑起绿伞
- 换上黄衣服 ~other
- 落到树妈妈的脚下 ~other
?1 秋天叶子是什么颜色？ | What colour is the leaf in autumn?
= 黄色 | 秋天，我换上黄衣服
- 嫩绿色 ~other
- 红色 ~unsaid
?1 叶子落下以后变成了什么？ | What does the leaf become once it falls?
= 泥土 | 我变成泥土
- 一只蝴蝶 ~unsaid
- 一把真的伞 ~life
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 叶子在一年四季里的变化 | 春天，我是嫩嫩的绿
- 夏天叶子像一把绿色的大伞 ~narrow
- 冬天下大雪 ~never
?2 “明年春天，又会回到枝头”是什么意思？ | What does "come back to the branch next spring" mean?
= 落叶变成养料，帮大树明年长出新叶 | 我变成泥土
- 同一片叶子到了明年春天会自己飞回树上去 ~life
- 叶子永远不会再长 ~reversed
?2 诗里的叶子把树叫作“树妈妈”，表达了什么？ | What does calling the tree "Mother Tree" show?
= 叶子和大树像孩子和妈妈一样亲 | 落到树妈妈的脚下
- 叶子不喜欢大树，一心想离开大树 ~reversed
- 大树会说话 ~never

# 风在哪里
谁也没有看见过风，
可是风来了——
风车转起来了，
那是风在推它；
小旗飘起来了，
那是风在拉它；
湖水起了波纹，
那是风在跟它玩。
?1 风车为什么转起来了？ | Why does the windmill turn?
= 风在推它 | 那是风在推它
- 风在拉它 ~other
- 有人在用手转 ~unsaid
?1 “湖水起了波纹”，写的是什么？ | What does "wrinkles on the lake" describe?
≈ 风吹过，湖面起了小波纹 | 湖水起了波纹 | 那是风在跟它玩
- 湖水变老了 ~life
- 有人往湖里扔了一块石头 ~unsaid
?1 诗里写了风让哪些东西动了起来？ | What does the wind set moving in the poem?
= 风车、小旗和湖水 | 风车转起来了 | 小旗飘起来了 | 湖水起了波纹
- 只有风车在不停地转 ~part
- 大树和小草 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 看不见风，却能从东西的变化知道风来了 | 谁也没有看见过风
- 小旗在风里飘来飘去，一会儿也不肯停下来，很好看 ~narrow
- 风会把房子吹倒 ~never
?2 “谁也没有看见过风”，那我们怎样知道风来了？ | If no one has seen the wind, how do we know it has come?
= 看东西被风吹动的样子 | 谁也没有看见过风
- 用眼睛直接就能看到风 ~opposite
- 听天气预报 ~never
?2 诗里写风“跟湖水玩”，让人觉得风怎么样？ | What does the wind "playing with the lake" make it seem?
= 像一个调皮的孩子 | 那是风在跟它玩
- 很凶，很可怕 ~reversed
- 风真的会和湖水玩游戏 ~life

# 奶奶的扇子
夏天的夜晚，
奶奶摇着大扇子，
摇来一阵阵凉风，
摇来满天的星星，
也摇来一个个
好听的故事。
我在凉风里睡着了，
扇子还在轻轻地摇。
?1 奶奶在什么时候摇扇子？ | When does Grandmother wave her fan?
= 夏天的夜晚 | 夏天的夜晚
- 冬天的早上 ~unsaid
- 秋天的中午 ~unsaid
?1 诗里说扇子摇来了什么？ | What does the fan bring, the poem says?
= 凉风、星星和故事 | 摇来一阵阵凉风 | 摇来满天的星星 | 好听的故事
- 只有一阵阵的凉风 ~part
- 蚊子和雨点 ~unsaid
?1 “我”睡着以后，扇子怎么样？ | What does the fan do once "I" am asleep?
= 还在轻轻地摇 | 扇子还在轻轻地摇
- 一下子停了下来 ~opposite
- 掉到了地上 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 夏夜里奶奶摇着扇子陪“我”入睡 | 我在凉风里睡着了
- 夏天的星星很多 ~narrow
- 奶奶在夏天买了一把很漂亮的新扇子 ~never
?2 “我”睡着了，扇子还在摇，说明了什么？ | What does the fan still waving after "I" fall asleep show?
= 奶奶一直在照顾“我” | 扇子还在轻轻地摇
- 奶奶忘了停下来 ~never
- 奶奶也累得一下子睡着了 ~reversed
?2 这首诗表达了怎样的感情？ | What feeling does the poem show?
= 对奶奶的爱和想念 | 奶奶摇着大扇子
- 讨厌夏天太热太闷 ~reversed
- 想快点长大 ~never

# 一颗种子
一颗种子睡在泥土里，
春雷响了，叫醒了它。
它伸伸腰，
探出小小的脑袋：
“外面的世界真亮啊！”
它喝着雨水，晒着太阳，
一天一天，
长成了一棵小苗。
?1 是什么叫醒了种子？ | What woke the seed?
= 春雷 | 春雷响了，叫醒了它
- 雨水 ~other
- 太阳 ~other
?1 种子探出脑袋后说了什么？ | What did the seed say when it peeped out?
= 外面的世界真亮啊 | 外面的世界真亮啊
- 泥土里面真暖和啊 ~unsaid
- 我要回去睡觉 ~opposite
?1 种子靠什么长大？ | What does the seed grow by?
= 喝雨水，晒太阳 | 它喝着雨水，晒着太阳
- 吃泥土里的小虫子 ~unsaid
- 只靠睡觉 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 一颗种子在春天醒来，长成小苗 | 长成了一棵小苗
- 春雷的声音很大，把种子吓醒了 ~narrow
- 秋天种子落进了泥土 ~never
?2 “外面的世界真亮啊！”表现了种子怎样的心情？ | What feeling does "How bright it is out here!" show?
= 新奇和高兴 | 外面的世界真亮啊
- 害怕和难过 ~reversed
- 生气 ~never
?2 “一天一天”说明了什么？ | What does "day after day" show?
= 种子是慢慢长大的 | 一天一天
- 种子一下子就长大了 ~reversed
- 种子不会长大 ~reversed

# 我想
我想把小手
安在桃树枝上，
带着一串小花，
在阳光里摇啊摇。
我想把小脚
接在柳树根上，
在春天的泥土里，
悄悄地长啊长。
?1 “我”想把小手安在哪里？ | Where would "I" like to fix my hands?
= 桃树枝上 | 安在桃树枝上
- 柳树根上 ~other
- 小河边上 ~unsaid
?1 “我”想把脚丫接在哪里？ | Where would "I" like to join my feet?
= 柳树根上 | 接在柳树根上
- 桃树枝上 ~other
- 小草中间 ~unsaid
?1 诗里写的是什么季节？ | What season is it in the poem?
= 春天 | 在春天的泥土里
- 冬天 ~unsaid
- 秋天 ~unsaid
?2 这首诗主要写了什么？ | What is the poem mainly about?
= “我”想象自己和春天的花草树木长在一起 | 我想把小手
- 桃树上有小花 ~narrow
- “我”在春天和爸爸妈妈一起种下了一棵小桃树 ~never
?2 “我想”的这些事，是真的能做到的吗？ | Can the things "I" wish for really be done?
= 不能，是“我”的想象 | 我想
- 能，小手真的能安在树上 ~life
- 能，“我”已经做到了 ~reversed
?2 这首诗表达了“我”怎样的感情？ | What feeling does the poem show?
= 对春天的喜爱 | 在阳光里摇啊摇
- 害怕春天的雨 ~reversed
- 想念冬天 ~never

# 夏夜
夏天的夜晚，
萤火虫提着小灯笼，
在草丛里飞来飞去；
青蛙在池塘边唱歌，
星星在天上眨眼睛。
我躺在竹床上，
听着，看着，
慢慢地睡着了。
?1 诗里的萤火虫在做什么？ | What are the fireflies doing in the poem?
= 提着小灯笼，在草丛里飞来飞去 | 萤火虫提着小灯笼，
- 在池塘边唱歌 ~other
- 在天上眨眼睛 ~other
?1 诗里写了夏夜的哪些景物？ | Which things of the summer night are in the poem?
= 萤火虫、青蛙和星星 | 萤火虫提着小灯笼， | 青蛙在池塘边唱歌， | 星星在天上眨眼睛。
- 只写了星星 ~part
- 太阳和白云 ~unsaid
?1 “萤火虫提着小灯笼”写的是什么？ | What is "the firefly carrying a lantern" really?
= 萤火虫身上一闪一闪的光 | 萤火虫提着小灯笼，
- 萤火虫真的提着一个灯笼 ~life
- 有人提着灯笼找萤火虫 ~who
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 夏天夜晚安静美好的景色 | 夏天的夜晚，
- 青蛙在池塘边唱歌 ~narrow
- 夏天中午很热，大家都睡不着 ~never
?2 最后一句“慢慢地睡着了”，说明“我”心里怎么样？ | What does "slowly fell asleep" show about the speaker?
≈ 很舒服，很安心 | 慢慢地睡着了。 | 我躺在竹床上，
- 很害怕，不敢睡 ~reversed
- 很生气 ~never
?2 这首诗表达了怎样的感情？ | What feeling does the poem show?
= 对夏夜的喜爱 | 夏天的夜晚，
- 对夏夜的讨厌 ~reversed
- 对冬天的盼望 ~never

# 雨点
雨点落进池塘里，
在池塘里睡觉；
雨点落进小溪里，
在小溪里散步；
雨点落进江河里，
在江河里奔跑；
雨点落进大海里，
在大海里跳舞。
?1 雨点在小溪里做什么？ | What does the raindrop do in the stream?
= 散步 | 在小溪里散步；
- 睡觉 ~other
- 跳舞 ~other
?1 雨点在大海里做什么？ | What does the raindrop do in the sea?
= 跳舞 | 在大海里跳舞。
- 奔跑 ~other
- 散步 ~other
?1 诗里写了雨点落进哪些地方？ | Where does the rain fall in the poem?
= 池塘、小溪、江河和大海 | 雨点落进池塘里， | 雨点落进小溪里， | 雨点落进江河里， | 雨点落进大海里，
- 只有池塘 ~part
- 山上和树林里 ~unsaid
?2 “在池塘里睡觉”说明池塘里的水怎么样？ | What does "sleeping in the pond" say about the pond water?
≈ 很平静，不怎么流动 | 在池塘里睡觉； | 在江河里奔跑；
- 流得很急 ~reversed
- 很热 ~never
?2 诗里雨点的样子为什么一次次变了？ | Why does the raindrop act differently each time?
≈ 落进的地方不同，水流动的样子也不同 | 在池塘里睡觉； | 在小溪里散步； | 在江河里奔跑； | 在大海里跳舞。
- 雨点越来越累了 ~never
- 雨点一直在睡觉 ~reversed
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 雨点落进不同的地方，有不同的样子 | 雨点落进池塘里，
- 雨点在大海里跳舞 ~narrow
- 雨下得太大，淹没了田地 ~never

# 我家的小花猫
我家有只小花猫，
白天爱睡大懒觉，
太阳晒着它的背，
它把眼睛眯成线。
到了晚上它最忙，
屋里屋外到处跑，
老鼠一见它就逃，
谁说小猫爱睡觉？
?1 白天小花猫在做什么？ | What does the cat do by day?
= 睡大懒觉 | 白天爱睡大懒觉，
- 到处跑 ~other
- 捉老鼠 ~other
?1 晒太阳的时候，小花猫的眼睛是什么样子？ | What are the cat's eyes like in the sun?
= 眯成一条线 | 它把眼睛眯成线。
- 睁得圆圆的 ~opposite
- 一直在哭 ~unsaid
?1 老鼠看见小花猫会怎么样？ | What do mice do when they see the cat?
= 赶快逃跑 | 老鼠一见它就逃，
- 和它一起玩 ~unsaid
- 追着它跑 ~who
?2 “谁说小猫爱睡觉”是什么意思？ | What does "who says the cat only sleeps" mean?
≈ 小猫不是只爱睡觉，晚上它很能干 | 谁说小猫爱睡觉？ | 到了晚上它最忙，
- 小猫白天晚上都在睡觉 ~reversed
- 小猫想睡觉，可是睡不着 ~never
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 小花猫白天睡觉，晚上很忙 | 白天爱睡大懒觉， | 到了晚上它最忙，
- 小花猫白天晒太阳 ~narrow
- 小花猫被老鼠吓跑了 ~reversed
?2 这首诗表达了“我”对小花猫怎样的感情？ | How does the speaker feel about the cat?
= 喜爱 | 我家有只小花猫，
- 讨厌 ~reversed
- 害怕 ~never

# 山的那边
山的那边是什么？
妈妈说，是另一座山。
另一座山的那边呢？
妈妈说，是一条大河。
大河的那边呢？
妈妈笑着说：
等你长大了，
自己去看一看。
?1 妈妈说山的那边是什么？ | What does Mother say is beyond the mountain?
= 另一座山 | 妈妈说，是另一座山。
- 一条大河 ~other
- 一片大海 ~unsaid
?1 妈妈说另一座山的那边是什么？ | What is beyond the next mountain, Mother says?
= 一条大河 | 妈妈说，是一条大河。
- 另一座山 ~other
- 一个大城市 ~unsaid
?1 问到大河的那边，妈妈是怎么说的？ | What does Mother say when asked beyond the river?
= 等你长大了，自己去看一看 | 等你长大了， | 自己去看一看。
- 那边什么也没有 ~unsaid
- 不许你再问了 ~opposite
?2 诗里的孩子是一个怎样的孩子？ | What kind of child is in the poem?
≈ 好奇，爱问问题 | 山的那边是什么？ | 另一座山的那边呢？ | 大河的那边呢？
- 什么都不想知道 ~reversed
- 很胆小，不敢说话 ~never
?2 妈妈最后的话有什么意思？ | What does Mother's last answer mean?
≈ 鼓励孩子长大后自己去看外面的世界 | 等你长大了， | 自己去看一看。
- 让孩子永远不要离开家 ~reversed
- 妈妈不喜欢回答问题 ~never
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 孩子一次次问山那边是什么，妈妈鼓励他长大自己去看 | 自己去看一看。
- 山的那边是另一座山 ~narrow
- 妈妈带孩子爬上了山 ~never

# 小草
春风一吹，
小草从土里钻出来，
探出绿绿的小脑袋。
人们走过，
把它踩弯了腰，
人们走了，
它又慢慢地站起来。
小草不怕踩，
它一年一年地绿着。
?1 春风吹来，小草怎么样？ | What does the grass do when the spring wind blows?
= 从土里钻出来 | 小草从土里钻出来，
- 被踩弯了腰 ~other
- 变黄了 ~unsaid
?1 人们走过的时候，小草怎么样了？ | What happens to the grass when people walk by?
= 被踩弯了腰 | 把它踩弯了腰，
- 长得更高了 ~opposite
- 开出了花 ~unsaid
?1 人们走了以后，小草怎么样？ | What does the grass do after people leave?
= 又慢慢地站起来 | 它又慢慢地站起来。
- 一直弯着腰 ~opposite
- 被风吹走了 ~unsaid
?2 这首诗写出了小草怎样的特点？ | What quality of the grass does the poem show?
≈ 不怕困难，顽强地生长 | 小草不怕踩， | 它又慢慢地站起来。 | 它一年一年地绿着。
- 很娇气，一碰就死 ~reversed
- 长得很高很大 ~never
?2 “探出绿绿的小脑袋”写出了小草怎样的样子？ | What does "poking out a green head" show?
= 刚长出来，小小的，很可爱 | 探出绿绿的小脑袋。
- 小草长出了一个真的脑袋 ~life
- 小草已经很老了 ~reversed
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 小草被踩弯了还能站起来，年年都绿 | 它一年一年地绿着。
- 春风吹来了 ~narrow
- 人们在草地上玩 ~narrow

# 一双粗手
爷爷的手，
像老树皮，
粗粗的，硬硬的。
这双手，
种出了一地的麦子，
盖起了我们的家。
我拉着爷爷的手，
觉得暖暖的。
?1 爷爷的手像什么？ | What is Grandpa's hand like?
= 老树皮 | 像老树皮，
- 棉花 ~unsaid
- 小石头 ~unsaid
?1 爷爷的手摸起来怎么样？ | How does Grandpa's hand feel?
= 粗粗的，硬硬的 | 粗粗的，硬硬的。
- 又细又软 ~opposite
- 冰冰的 ~opposite
?1 爷爷的这双手做过哪些事？ | What have Grandpa's hands done?
= 种出了麦子，盖起了家 | 种出了一地的麦子， | 盖起了我们的家。
- 只种了麦子 ~part
- 画了很多画 ~unsaid
?2 爷爷的手为什么像老树皮？ | Why is Grandpa's hand like old bark?
≈ 爷爷一辈子辛苦地干活 | 种出了一地的麦子， | 盖起了我们的家。 | 粗粗的，硬硬的。
- 爷爷的手生病了 ~never
- 爷爷常常摸树 ~never
?2 “觉得暖暖的”表达了“我”怎样的感情？ | What feeling does "it feels warm" show?
= 对爷爷的爱和感谢 | 觉得暖暖的。
- 觉得爷爷的手太热了 ~life
- 不喜欢爷爷的手 ~reversed
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 爷爷的手粗糙，却为家里做了很多事，让“我”觉得温暖 | 我拉着爷爷的手，
- 爷爷种出了一地的麦子 ~narrow
- 爷爷的手很好看 ~reversed

# 秋天的树叶
秋天来了，
树叶黄了，
一片一片飘下来。
有的像蝴蝶，
在空中跳舞；
有的像小船，
在水里漂；
有的落在地上，
给大地盖上一床金色的被子。
?1 秋天来了，树叶怎么样？ | What happens to the leaves in autumn?
= 黄了，一片一片飘下来 | 树叶黄了， | 一片一片飘下来。
- 绿了 ~opposite
- 长得更多了 ~unsaid
?1 像蝴蝶的树叶在做什么？ | What do the butterfly leaves do?
= 在空中跳舞 | 有的像蝴蝶， | 在空中跳舞；
- 在水里漂 ~other
- 落在地上 ~other
?1 落在地上的树叶像什么？ | What are the fallen leaves like?
= 一床金色的被子 | 给大地盖上一床金色的被子。
- 小船 ~other
- 蝴蝶 ~other
?2 “给大地盖上一床金色的被子”是什么意思？ | What does "a golden quilt over the earth" mean?
= 落下的黄叶铺满了地面 | 给大地盖上一床金色的被子。
- 有人给大地盖了一床被子 ~life
- 地上下满了雪 ~never
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 秋天的黄叶飘落下来的样子 | 一片一片飘下来。
- 树叶在水里漂 ~narrow
- 春天的树叶长出来了 ~never
?2 这首诗表达了怎样的感情？ | What feeling does the poem show?
= 对秋天美景的喜爱 | 秋天来了，
- 对秋天的害怕 ~reversed
- 对夏天的想念 ~never

# 我和影子
太阳出来了，
影子跟着我。
我走，它也走，
我跳，它也跳。
早上它长长的，
中午它短短的，
到了晚上，
它和我一起回家，
不见了。
?1 我跳的时候，影子怎么样？ | What does the shadow do when the speaker jumps?
= 也跳 | 我跳，它也跳
- 一动不动 ~opposite
- 跑开了 ~unsaid
?1 中午的影子是什么样子？ | What is the shadow like at noon?
= 短短的 | 中午它短短的，
- 长长的 ~other
- 不见了 ~other
?1 到了晚上，影子怎么样了？ | What becomes of the shadow at night?
= 不见了 | 不见了。
- 长长的 ~other
- 变成了两个 ~unsaid
?2 影子为什么早上长、中午短？ | Why is the shadow long in the morning and short at noon?
≈ 太阳的位置不一样 | 早上它长长的， | 中午它短短的，
- 影子早上没睡醒 ~life
- 影子中午不想动 ~never
?2 “它和我一起回家”写出了影子怎样的特点？ | What does "it goes home with me" show?
= 影子一直跟着“我” | 影子跟着我。
- 影子比我先回家 ~reversed
- 影子不喜欢我 ~never
?2 这首诗主要写了什么？ | What is the poem mainly about?
= 影子跟着“我”，一天里长短不同 | 影子跟着我。 | 早上它长长的，
- 太阳出来了 ~narrow
- 影子和我吵了一架 ~never

# 雪娃娃
下雪了，
我和弟弟堆了一个雪娃娃。
黑石头是眼睛，
红萝卜是鼻子，
戴上一顶旧帽子。
太阳出来了，
雪娃娃流下了眼泪，
一天比一天小，
我们说：明年冬天再见！
?1 雪娃娃的眼睛是用什么做的？ | What are the snowman's eyes made of?
= 黑石头 | 黑石头是眼睛，
- 红萝卜 ~other
- 旧帽子 ~other
?1 是谁堆的雪娃娃？ | Who built the snowman?
= 我和弟弟 | 我和弟弟堆了一个雪娃娃。
- 爸爸和妈妈 ~who
- 我一个人 ~part
?1 太阳出来以后，雪娃娃怎么样了？ | What happens to the snowman when the sun comes out?
= 一天比一天小 | 一天比一天小，
- 一天比一天大 ~opposite
- 跑到别的地方去了 ~unsaid
?2 “雪娃娃流下了眼泪”写的是什么？ | What is the snowman's "crying" really?
= 雪娃娃被太阳晒化了 | 太阳出来了， | 雪娃娃流下了眼泪，
- 雪娃娃真的很伤心 ~life
- 雪娃娃在洗脸 ~never
?2 “明年冬天再见”表达了“我们”怎样的心情？ | What does "see you next winter" show?
≈ 舍不得雪娃娃，盼着明年再堆 | 我们说：明年冬天再见！ | 一天比一天小，
- 很高兴雪娃娃不见了 ~reversed
- 不想再堆雪娃娃了 ~reversed
?2 这首诗主要写了什么？ | What is the poem mainly about?
= “我们”堆雪娃娃，看着它慢慢化了 | 我和弟弟堆了一个雪娃娃。 | 一天比一天小，
- 雪娃娃戴着一顶旧帽子 ~narrow
- 冬天下了一场雨 ~never

# 小路
门前有一条小路，
弯弯曲曲伸向远方。
小路的这一头，是我的家；
小路的那一头，是我的学校。
每天早上，
我和小鸟一起走上小路；
每天傍晚，
我和夕阳一起走回家。
?1 小路的这一头是什么？ | What is at this end of the path?
= 我的家 | 小路的这一头，是我的家；
- 我的学校 ~other
- 一条大河 ~unsaid
?1 每天早上“我”和谁一起走上小路？ | Who walks the path with the speaker each morning?
= 小鸟 | 我和小鸟一起走上小路；
- 夕阳 ~other
- 妈妈 ~unsaid
?1 诗里的小路是什么样子的？ | What is the path like?
= 弯弯曲曲伸向远方 | 弯弯曲曲伸向远方。
- 又直又宽 ~opposite
- 又短又小，一下子就走完了 ~unsaid
?2 “我和夕阳一起走回家”说明“我”什么时候回家？ | When does the speaker go home?
= 傍晚，太阳快落山的时候 | 每天傍晚， | 我和夕阳一起走回家。
- 早上 ~reversed
- 中午 ~never
?2 这首诗主要写了什么？ | What is the poem mainly about?
= “我”每天走小路上学、回家 | 每天早上， | 每天傍晚，
- 小路弯弯曲曲 ~narrow
- “我”在小路上迷了路 ~never
?2 这首诗表达了“我”对小路怎样的感情？ | How does the speaker feel about the path?
≈ 喜爱，小路连着家和学校，天天陪着我 | 小路的这一头，是我的家； | 小路的那一头，是我的学校。 | 我和小鸟一起走上小路；
- 讨厌小路，不想走 ~reversed
- 害怕小路 ~never
`;
