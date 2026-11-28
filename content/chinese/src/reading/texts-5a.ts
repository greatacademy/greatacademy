// The texts of the first reading topics of grade 5 (docs/chinese-curriculum.md §18.9): narratives written for this
// subject, classical poems in the public domain with notes written for it, and expository texts written for it. The
// format is that of parsePieces in topic-kit.ts: a question's wrong options carry the reason they are wrong.

/** NARRATIVES_5 are the narratives of reading-5-narrative: their outline, and what their details show. */
export const NARRATIVES_5 = `
# 爷爷的修车摊
爷爷退休以后，在小区门口摆了一个修车摊。他的工具箱是一个旧木箱，里面的扳手、钳子摆得整整齐齐。谁的自行车坏了，推过来，爷爷戴上老花镜，蹲在地上，一会儿就修好了。补一个胎，他只收两块钱；要是学生来修，他干脆不收钱。
有一年冬天，一个送外卖的叔叔在雪地里摔了一跤，车链子断了。那天已经很晚，爷爷正要收摊，看见叔叔急得直搓手，又把工具箱打开了。雪落在爷爷的帽子上，他的手冻得通红，修了半个多小时。叔叔要多给钱，爷爷摆摆手说：“快去送吧，人家还等着吃饭呢。”
后来爷爷年纪大了，蹲不下去了，只好收了摊。可是小区里的人见了他，还是亲热地叫他“修车爷爷”。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 爷爷退休后摆修车摊，收钱少、热心肠，雪夜帮外卖员修车，收摊后大家仍叫他“修车爷爷” | 还是亲热地叫他“修车爷爷” | 在小区门口摆了一个修车摊 | 补一个胎，他只收两块钱 | 有一年冬天，一个送外卖的叔叔在雪地里摔了一跤 | 只好收了摊
- 爷爷在雪夜里帮一个送外卖的叔叔修好了车链子 ~narrow
- 爷爷是小区里最有名的人，大家都很尊敬老人 ~broad
- 爷爷退休后摆修车摊，修车收钱很多，大家都不愿意找他，后来连送外卖的叔叔也不来了，他只好收了摊 ~reversed
?1 那个冬天的晚上，爷爷为什么又把工具箱打开了？ | Why did Grandpa open his toolbox again that winter night?
= 看见送外卖的叔叔车链子断了，急得直搓手 | 看见叔叔急得直搓手，又把工具箱打开了 | 车链子断了
- 爷爷还没有修完别人的车，想趁着晚上把活儿全干完 ~unsaid
- 叔叔答应多给他钱 ~opposite
?1 爷爷后来为什么收了摊？ | Why did Grandpa close his stall in the end?
= 年纪大了，蹲不下去了 | 爷爷年纪大了，蹲不下去了，只好收了摊
- 小区里已经没有人骑车，也没有人找他修车了 ~unsaid
- 他的工具箱坏了 ~unsaid
?2 “扳手、钳子摆得整整齐齐”这个细节表现了爷爷什么？ | What does the detail of the neatly laid-out tools show of Grandpa?
≈ 做事认真、仔细 | 里面的扳手、钳子摆得整整齐齐 | 一会儿就修好了
- 工具很新很贵 ~opposite
- 他其实不常修车，工具很少用 ~unsaid
?2 “雪落在爷爷的帽子上，他的手冻得通红，修了半个多小时”，这个细节说明了什么？ | What does the detail of the snow and his red hands show?
≈ 爷爷不怕冷不怕累，一心帮人 | 雪落在爷爷的帽子上，他的手冻得通红，修了半个多小时 | 那天已经很晚，爷爷正要收摊
- 爷爷修车的本领不高 ~sense
- 那天晚上其实没有下雪，天气并不冷 ~opposite
?2 爷爷摆摆手说“快去送吧”，表现了他怎样的想法？ | What does Grandpa's wave and “off you go” show?
≈ 不肯多收钱，替等着吃饭的人着想 | 快去送吧，人家还等着吃饭呢 | 叔叔要多给钱，爷爷摆摆手说
- 嫌叔叔给的钱太少 ~opposite
- 天太晚了，他想早点收摊回家休息 ~unsaid

# 一封迟到的信
六年前，姐姐在山区支教，教过一个叫阿木的男孩。阿木家里穷，常常一边放羊一边看书。姐姐走的时候，把自己的一本字典送给了他，说：“有不认识的字，就问它。”
上个星期，姐姐收到了一封信，信封上的字写得工工整整。信是阿木寄来的。他说他考上了县里最好的高中，那本字典已经翻得卷了边，他用胶带一页一页地粘好，还带在身边。他在信的最后写道：“老师，我以后也想当一名老师，回到山里去。”
姐姐读着信，读着读着就笑了，笑着笑着眼睛又湿了。她把信夹进了自己的日记本里。那天晚上，她在灯下给阿木写了一封很长很长的回信。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 姐姐支教时送给阿木一本字典，六年后阿木来信说考上了高中，也想当老师，姐姐感动地回了信 | 她在灯下给阿木写了一封很长很长的回信 | 把自己的一本字典送给了他 | 他说他考上了县里最好的高中 | 我以后也想当一名老师
- 阿木家里很穷，常常一边放羊一边看书 ~narrow
- 姐姐支教时送给阿木一本字典，六年后收到阿木的信，她读完就把信扔了，也没有回信，很快就忘了这件事 ~reversed
- 山区的孩子都很喜欢读书 ~broad
?1 阿木在信里说了哪几件事？ | What did Amu tell in his letter?
= 考上了高中，字典还带在身边，以后想当老师 | 他说他考上了县里最好的高中 | 那本字典已经翻得卷了边，他用胶带一页一页地粘好，还带在身边 | 我以后也想当一名老师
- 考上了大学，字典早就丢了，以后想当一名医生 ~changed
- 想请姐姐再送他一本字典 ~unsaid
?1 姐姐读完信以后做了什么？ | What did the sister do after reading the letter?
= 把信夹进日记本，晚上写了很长的回信 | 她把信夹进了自己的日记本里 | 她在灯下给阿木写了一封很长很长的回信
- 第二天一早就马上回到山里去看阿木，还带了很多书 ~unsaid
- 把字典寄回给阿木 ~unsaid
?2 “字典已经翻得卷了边，他用胶带一页一页地粘好”，这个细节说明了什么？ | What does the detail of the worn, taped dictionary show?
≈ 阿木常常用这本字典，十分珍惜它 | 那本字典已经翻得卷了边，他用胶带一页一页地粘好 | 还带在身边
- 这本字典质量不好，纸太薄，一翻就坏 ~sense
- 阿木不爱护书 ~opposite
?2 “读着读着就笑了，笑着笑着眼睛又湿了”，表现了姐姐怎样的心情？ | What does “she smiled as she read, and her eyes grew wet as she smiled” show?
≈ 又高兴又感动 | 读着读着就笑了，笑着笑着眼睛又湿了 | 我以后也想当一名老师，回到山里去
- 很生气，很失望 ~mismatch
- 很害怕 ~mismatch
?2 信封上的字“写得工工整整”，可以看出阿木怎样？ | What does the neat handwriting on the envelope show of Amu?
≈ 写信很认真，尊敬老师 | 信封上的字写得工工整整 | 老师，我以后也想当一名老师
- 写字很匆忙，随便写写就寄出去了 ~opposite
- 不会写字 ~opposite

# 楼道里的灯
我家住的老楼没有电梯，楼道里的灯坏了很久，一到晚上就黑乎乎的。三楼的王奶奶腿脚不好，天一黑就不敢出门。
一天放学，我看见爸爸提着一个小箱子回来，里面是新灯泡和电线。他吃完饭就搬着梯子出去了。我拿着手电筒帮他照着，看他一层一层地换灯泡、接电线，忙得满头是汗。邻居们听到声音，有的端来一杯水，有的帮忙扶梯子。
到了九点多，楼道里的灯一盏一盏地亮了。王奶奶扶着门框站在门口，看了好一会儿，说：“亮了，亮了，我明天可以下楼去买菜了。”爸爸擦了擦汗，笑了。从那以后，谁家门口的灯坏了，邻居们都会自己动手修一修。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 老楼楼道的灯坏了，爸爸和邻居一起修好了灯，王奶奶能下楼了，从此大家都主动修灯 | 邻居们都会自己动手修一修 | 楼道里的灯坏了很久 | 有的帮忙扶梯子 | 我明天可以下楼去买菜了
- 王奶奶腿脚不好，天一黑就不敢出门 ~narrow
- 老楼楼道的灯坏了，爸爸买了很多新灯泡，却一直放在家里没有装，王奶奶还是不敢下楼，邻居们都很着急 ~reversed
- 老楼里住的都是老人 ~never
?1 这件事的起因是什么？ | What started it all?
= 楼道的灯坏了很久，王奶奶晚上不敢出门 | 楼道里的灯坏了很久 | 天一黑就不敢出门
- 爸爸早就想学修电灯，正好找个机会练练手 ~unsaid
- 老楼要装电梯 ~opposite
?1 修灯的时候，邻居们做了什么？ | What did the neighbours do while the lights were mended?
= 有的端来水，有的帮忙扶梯子 | 有的端来一杯水，有的帮忙扶梯子
- 都站在旁边看热闹 ~unsaid
- 邻居们嫌修灯的声音太吵，开门让爸爸快点停下 ~opposite
?2 王奶奶“扶着门框站在门口，看了好一会儿”，这个细节表现了什么？ | What does Granny Wang standing a long while at the door show?
≈ 她看到灯亮了，又惊喜又感激 | 王奶奶扶着门框站在门口，看了好一会儿 | 亮了，亮了，我明天可以下楼去买菜了
- 她在门口等着，想让爸爸顺便把她家的门也修一修 ~unsaid
- 她不喜欢楼道太亮 ~opposite
?2 “忙得满头是汗”这个细节，写出了爸爸怎样？ | What does “sweating all over” show of Father?
≈ 修灯很辛苦，他却一直在认真地干 | 忙得满头是汗 | 看他一层一层地换灯泡、接电线
- 那天天气特别热，楼道里又闷又不透风 ~unsaid
- 他身体不舒服 ~unsaid
?2 文章最后一句写邻居们都会自己动手修灯，说明了什么？ | What does the last sentence show?
≈ 爸爸的做法带动了邻居们 | 从那以后，谁家门口的灯坏了，邻居们都会自己动手修一修 | 他吃完饭就搬着梯子出去了 | 有的端来一杯水，有的帮忙扶梯子
- 邻居们都是电工 ~unsaid
- 楼里的灯以后再也不会坏了 ~sense

# 第一次当裁判
学校举行足球赛，体育老师让我当一场比赛的裁判。我高兴极了，前一天晚上把规则读了三遍。
比赛开始了，我们班对五班。下半场，我们班的球员把五班的一个同学绊倒了。我的心怦怦直跳：吹不吹？场边，我们班的同学都在喊：“没犯规！没犯规！”我咬了咬嘴唇，还是吹响了哨子，判五班罚球。五班进了球，最后赢了我们班。
回到教室，有几个同学不理我，我心里很难受。放学的时候，体育老师拍拍我的肩膀说：“你今天判得很公正，好裁判就该这样。”第二天，班长也来找我，说：“我们想了想，那个球确实犯规了。”我们俩相视一笑。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 我第一次当裁判，公正地判了本班犯规，班级输了球，我受了委屈，后来得到老师和同学的理解 | 我们俩相视一笑 | 体育老师让我当一场比赛的裁判 | 判五班罚球 | 有几个同学不理我 | 你今天判得很公正
- 我们班和五班踢了一场足球赛，五班赢了 ~narrow
- 我第一次当裁判，偏向了自己班，五班犯规我没有判，我们班赢了球，大家都说我不公平，我很得意 ~reversed
- 当裁判是世界上最难的事 ~broad
?1 比赛前一天晚上，我做了什么？ | What did I do the night before?
= 把规则读了三遍 | 前一天晚上把规则读了三遍
- 和同学一起练习踢球 ~unsaid
- 早早地睡觉了 ~unsaid
?1 我判了罚球以后，结果怎样？ | What came of the penalty I gave?
= 五班进了球，赢了我们班 | 五班进了球，最后赢了我们班
- 我们班进了球，赢了五班 ~opposite
- 比赛停了下来，没有踢完 ~unsaid
?2 “我咬了咬嘴唇，还是吹响了哨子”，这个细节表现了什么？ | What does “I bit my lip and still blew the whistle” show?
≈ 我心里很为难，最后还是选择了公正 | 我咬了咬嘴唇，还是吹响了哨子 | 我的心怦怦直跳：吹不吹 | 你今天判得很公正
- 我的嘴唇受伤了 ~sense
- 我心里很想让我们班赢，所以故意吹响了哨子 ~opposite
?2 文中写场边同学喊“没犯规！没犯规！”，有什么作用？ | What does the shouting from the side add?
≈ 写出我当时受到的压力，更显出我判得公正 | 我们班的同学都在喊 | 我的心怦怦直跳：吹不吹 | 还是吹响了哨子，判五班罚球
- 说明那个球真的没有犯规，是我自己判错了 ~opposite
- 说明同学们都很喜欢足球 ~unsaid
?2 “我们俩相视一笑”，说明了什么？ | What does our shared smile show?
≈ 班长理解了我，我们之间的不愉快消除了 | 我们俩相视一笑 | 我们想了想，那个球确实犯规了 | 有几个同学不理我，我心里很难受
- 我们俩在笑别的同学 ~unsaid
- 班长还在生我的气，笑只是装出来给别人看的 ~opposite

# 妈妈的菜园
妈妈在阳台上种了一个小菜园。几个泡沫箱里装满了土，种着小葱、青菜和西红柿。
每天早上，妈妈上班前都要给菜浇水；下班回来，她顾不上换鞋，先去阳台看一看。有一次刮大风，她连夜把几个箱子搬进了屋里，自己却着了凉，咳嗽了好几天。我笑她：“几棵菜，用得着这么费劲吗？”妈妈说：“菜也是有命的，你对它好，它就对你好。”
到了夏天，西红柿结了一串又一串，红红的，像一个个小灯笼。妈妈摘下最大的几个，送给了楼下的邻居。那天晚饭，我吃着妈妈种的西红柿炒鸡蛋，觉得比哪一次都香。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 妈妈在阳台种菜，用心照顾，夏天西红柿丰收，她送给邻居，我吃得特别香 | 我吃着妈妈种的西红柿炒鸡蛋 | 妈妈在阳台上种了一个小菜园 | 有一次刮大风，她连夜把几个箱子搬进了屋里 | 西红柿结了一串又一串 | 送给了楼下的邻居
- 妈妈刮大风那天着了凉，咳嗽了好几天 ~narrow
- 妈妈在阳台种菜，可她不会种，忘了浇水又不管虫子，菜一棵一棵都死了，最后一个西红柿也没结 ~reversed
- 种菜是一件很有意思的事，人人都应该种菜 ~broad
?1 妈妈的菜园里种了什么？ | What grew in Mother's garden?
= 小葱、青菜和西红柿 | 种着小葱、青菜和西红柿
- 小葱、黄瓜和茄子，还有几棵辣椒 ~changed
- 只有西红柿 ~part
?1 西红柿成熟以后，妈妈做了什么？ | What did Mother do with the ripe tomatoes?
= 摘下最大的几个送给了邻居 | 妈妈摘下最大的几个，送给了楼下的邻居
- 全部拿到市场上去卖 ~unsaid
- 一个也舍不得摘，全都留在藤上慢慢看 ~opposite
?2 “她顾不上换鞋，先去阳台看一看”，这个细节表现了什么？ | What does the detail of her not even changing her shoes show?
≈ 妈妈非常牵挂她种的菜 | 她顾不上换鞋，先去阳台看一看 | 每天早上，妈妈上班前都要给菜浇水
- 妈妈的鞋子坏了 ~sense
- 妈妈下班回来很累，不想动 ~opposite
?2 妈妈说“菜也是有命的”，表达了她怎样的想法？ | What does Mother mean by “vegetables have lives too”?
≈ 对菜要用心爱护，付出就有回报 | 你对它好，它就对你好 | 菜也是有命的 | 西红柿结了一串又一串
- 菜不能吃 ~sense
- 种菜太费劲了，花这么多工夫不值得 ~opposite
?2 “我”觉得西红柿炒鸡蛋“比哪一次都香”，是因为什么？ | Why did the dish taste better than ever to me?
≈ 这是妈妈用心种出来的菜 | 我吃着妈妈种的西红柿炒鸡蛋 | 觉得比哪一次都香 | 她连夜把几个箱子搬进了屋里，自己却着了凉
- 那天妈妈多放了盐 ~unsaid
- 我那天放学回来特别饿，吃什么都香 ~unsaid

# 借伞
放学的时候，天下起了大雨。我站在校门口，看着雨发愁。这时，传达室的李伯伯走过来，把一把黑伞递给我：“拿去用吧，明天还我。”
我撑着伞回了家。第二天早上，天晴了，我却忘了带伞。第三天，我又忘了。到了第四天，我才想起来，赶紧把伞擦干净，跑到传达室。李伯伯正在扫地，他接过伞，笑着说：“我还以为你不来了呢。”我的脸一下子红到了耳朵根。
从那以后，借了别人的东西，我都用一张小纸条记下来，贴在书桌前，还了就撕掉。我明白了，说好的事，就要说到做到。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 雨天李伯伯借伞给我，我拖了几天才还，感到惭愧，从此借东西都记下来按时还 | 说好的事，就要说到做到 | 把一把黑伞递给我 | 到了第四天，我才想起来 | 我的脸一下子红到了耳朵根 | 我都用一张小纸条记下来
- 放学的时候下起了大雨，我站在校门口发愁 ~narrow
- 雨天李伯伯借伞给我，我把伞拿回家以后就一直没有还，李伯伯也没有来要，后来这件事就慢慢忘了 ~reversed
- 下雨天出门一定要带伞 ~never
?1 我是第几天才把伞还给李伯伯的？ | On which day did I return the umbrella?
= 第四天 | 到了第四天，我才想起来
- 第二天 ~changed
- 第三天 ~changed
?1 从那以后，我借了别人的东西会怎么做？ | What do I do with borrowed things since then?
= 用纸条记下来，还了就撕掉 | 我都用一张小纸条记下来，贴在书桌前，还了就撕掉
- 从此再也不向别人借东西，什么都自己准备好 ~unsaid
- 借了就送给别人 ~unsaid
?2 “我的脸一下子红到了耳朵根”，表现了我怎样的心情？ | What does my face turning red to the ears show?
≈ 非常惭愧 | 我的脸一下子红到了耳朵根 | 我还以为你不来了呢 | 到了第四天，我才想起来
- 非常生气 ~mismatch
- 跑得太累了 ~sense
?2 “赶紧把伞擦干净”这个细节，说明了什么？ | What does my wiping the umbrella clean show?
≈ 我想到自己还晚了，想弥补一点 | 赶紧把伞擦干净，跑到传达室 | 到了第四天，我才想起来
- 伞已经坏了 ~unsaid
- 我其实不想还伞，擦干净是想自己留着用 ~opposite
?2 李伯伯说“我还以为你不来了呢”时“笑着”，可以看出他怎样？ | What does Uncle Li's smile show of him?
≈ 宽厚，并没有责怪我 | 他接过伞，笑着说 | 我还以为你不来了呢
- 很生气，在笑着批评我来得太晚了 ~opposite
- 不记得借过伞 ~opposite

# 小巷里的书店
我家附近的小巷里，有一家很小的书店。店主是一位戴眼镜的阿姨，她从来不赶看书的孩子走。冬天，她在门口放一个小炉子；夏天，她给孩子们倒凉开水。我在那里看完了好多本书。
有一天，我看见门上贴了一张纸：“本店下月关门。”原来，来买书的人越来越少，房租却越来越贵。我心里空落落的。最后一天，我和几个小伙伴凑了零花钱，买了一本书送给阿姨，在扉页上写着：“谢谢您的书店。”
阿姨接过书，半天说不出话来。她让我们每人挑一本书带走，说：“书要有人读，才算活着。”
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 小巷书店的阿姨让孩子们免费看书，书店要关门时，我们送书感谢她，她也把书送给了我们 | 她让我们每人挑一本书带走 | 她从来不赶看书的孩子走 | 本店下月关门 | 买了一本书送给阿姨
- 书店门上贴了一张纸，说下月关门 ~narrow
- 小巷书店的阿姨不喜欢孩子们在店里看书，常常把他们赶走，书店关门那天，也没有一个孩子去送她 ~reversed
- 现在的人都不爱看书了 ~broad
?1 书店为什么要关门？ | Why was the shop to close?
= 买书的人越来越少，房租越来越贵 | 来买书的人越来越少，房租却越来越贵 | 本店下月关门
- 阿姨要搬到别的城市去住，店只好不开了 ~unsaid
- 书都卖完了 ~opposite
?1 最后一天，我和小伙伴们做了什么？ | What did we do on the last day?
= 凑钱买了一本书送给阿姨 | 我和几个小伙伴凑了零花钱，买了一本书送给阿姨
- 帮阿姨把书搬走 ~unsaid
- 把以前看过的书都整整齐齐地还给阿姨 ~unsaid
?2 冬天放炉子、夏天倒凉开水，这些细节表现了阿姨怎样？ | What do the stove and the cool water show of her?
≈ 关心爱护来看书的孩子 | 冬天，她在门口放一个小炉子 | 夏天，她给孩子们倒凉开水 | 她从来不赶看书的孩子走
- 想让孩子们多来店里，多买一些书 ~unsaid
- 店里的生意很好 ~opposite
?2 “我心里空落落的”，表现了怎样的心情？ | What feeling does “empty inside” show?
≈ 舍不得书店，感到失落 | 我心里空落落的 | 本店下月关门 | 我在那里看完了好多本书
- 很轻松，很自在，终于不用天天去书店了 ~mismatch
- 很得意 ~mismatch
?2 阿姨说“书要有人读，才算活着”，意思是什么？ | What does she mean by “a book lives only when it is read”?
≈ 书只有被人读，才有它的价值 | 书要有人读，才算活着 | 她让我们每人挑一本书带走
- 书是有生命的东西，会自己长大、会动 ~literal
- 书放在店里不会坏 ~sense

# 奶奶学手机
奶奶七十岁了，最近非要学用智能手机。她说：“你们都在外地，我想天天看见你们。”
教奶奶可不容易。她总是分不清哪个是返回键，按着按着就不知道跑到哪里去了。我教了一遍又一遍，有点不耐烦了。奶奶却不着急，她拿出一个小本子，把每一步都画下来：先按哪个圆圈，再点哪个绿色的小方块，旁边还写上大大的字。
一个月以后，我在学校接到了一个视频电话。屏幕上，奶奶举着手机，脸几乎贴到了镜头上，大声说：“你看见我了吗？我学会了！”我看着她，心里又好笑又感动。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 奶奶为了常看到家人学用手机，我教得不耐烦，她用本子记下步骤，一个月后学会了，给我打来视频电话 | 我学会了 | 你们都在外地，我想天天看见你们 | 我教了一遍又一遍，有点不耐烦了 | 她拿出一个小本子，把每一步都画下来 | 一个月以后，我在学校接到了一个视频电话
- 奶奶总是分不清哪个是返回键 ~narrow
- 奶奶为了常看到家人学用手机，可学了一个月还是不会，她嫌太难就不学了，后来一直只用那部旧的老人手机打电话 ~reversed
- 老人都喜欢用智能手机 ~broad
?1 奶奶为什么要学用智能手机？ | Why did Granny want to learn?
= 家人在外地，她想天天看见他们 | 你们都在外地，我想天天看见你们 | 最近非要学用智能手机
- 她想用智能手机看新闻、听戏曲 ~unsaid
- 邻居们都在用 ~unsaid
?1 奶奶是怎样学会的？ | How did Granny learn?
= 把每一步都画在小本子上，写上大字 | 她拿出一个小本子，把每一步都画下来 | 旁边还写上大大的字
- 去老年大学上课 ~unsaid
- 一直让我坐在旁边，每一步都帮她按 ~unsaid
?2 “脸几乎贴到了镜头上”，这个细节写出了奶奶怎样？ | What does her face almost touching the lens show?
≈ 刚学会用，还不熟练，又特别兴奋 | 脸几乎贴到了镜头上 | 你看见我了吗 | 她总是分不清哪个是返回键
- 手机的屏幕坏了，她只好凑近了才看得清 ~unsaid
- 奶奶不想让我看见她 ~opposite
?2 奶奶在本子上“旁边还写上大大的字”，说明了什么？ | What do the big characters in her notebook show?
≈ 她年纪大，眼睛不好，却想尽办法学 | 旁边还写上大大的字 | 奶奶七十岁了 | 她拿出一个小本子，把每一步都画下来
- 她写字写得不好，想趁这个机会练练字 ~sense
- 她不想学了 ~opposite
?2 文章写“我”教得“有点不耐烦了”，有什么作用？ | What does my growing impatience add?
≈ 和奶奶的不着急对比，更显出她学习的决心 | 奶奶却不着急 | 我教了一遍又一遍，有点不耐烦了 | 她拿出一个小本子，把每一步都画下来
- 说明奶奶太笨了，不管我怎么耐心地教，她也学不会 ~sense
- 说明我不喜欢奶奶 ~opposite

# 那盆仙人掌
新学期开学，同桌小林带来一盆仙人掌，放在我们两人的桌子中间。我不喜欢它，浑身是刺，一不小心就会扎手。我说：“把它拿走吧。”小林没说话，把花盆往他那边挪了挪。
有一次，我生病请了一个星期的假。回到学校，发现我的书桌干干净净，每天的作业都抄好了，整整齐齐地放在抽屉里。仙人掌又挪回了桌子中间，顶上开了一朵小小的黄花。小林说：“它一直在等你回来。”
我看着那朵花，忽然觉得，那些刺也没那么讨厌了。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 我嫌同桌的仙人掌扎手，我生病时同桌帮我抄好作业，我回来看到仙人掌开花，对它和同桌有了新的感受 | 那些刺也没那么讨厌了 | 我不喜欢它，浑身是刺 | 每天的作业都抄好了 | 顶上开了一朵小小的黄花
- 我生病请了一个星期的假 ~narrow
- 小林很生气，把仙人掌带回了家，我生病回来时桌上空空的，作业也没有人帮我抄，我们俩一直到期末都没有和好 ~reversed
- 仙人掌是最好养的植物 ~never
?1 我开始为什么不喜欢仙人掌？ | Why did I dislike the cactus at first?
= 它浑身是刺，容易扎手 | 浑身是刺，一不小心就会扎手 | 我不喜欢它
- 它长得太高了，挡住了我的视线 ~unsaid
- 它的花不好看 ~unsaid
?1 我回到学校时，看到了什么？ | What did I find when I came back?
= 书桌干干净净，作业都抄好了，仙人掌开了花 | 回到学校，发现我的书桌干干净净 | 每天的作业都抄好了，整整齐齐地放在抽屉里 | 顶上开了一朵小小的黄花
- 仙人掌被小林拿走了，书桌上乱七八糟的，落满了灰 ~opposite
- 同桌换了一个人 ~unsaid
?2 “小林没说话，把花盆往他那边挪了挪”，表现了小林怎样？ | What does Xiaolin quietly moving the pot show?
≈ 宽容，体谅我的感受 | 把花盆往他那边挪了挪 | 小林没说话 | 把它拿走吧
- 很生气，不想理我，故意把花盆挪开 ~opposite
- 想把仙人掌藏起来 ~unsaid
?2 “它一直在等你回来”，这句话表达了什么？ | What does “it was waiting for you” express?
≈ 小林一直盼着我回来 | 它一直在等你回来 | 每天的作业都抄好了，整整齐齐地放在抽屉里
- 仙人掌真的会等人，它知道我生病了 ~literal
- 小林不想让我回来 ~opposite
?2 结尾“那些刺也没那么讨厌了”，说明我有了什么变化？ | What change does the last line show in me?
≈ 我感受到同桌的关心，对仙人掌和他的看法都变了 | 我看着那朵花，忽然觉得，那些刺也没那么讨厌了 | 我不喜欢它 | 每天的作业都抄好了
- 仙人掌上的刺都被小林剪掉了，再也不会扎到我的手了 ~literal
- 我还是讨厌仙人掌 ~opposite

# 一张奖状
期末，我得了一张“劳动小能手”的奖状。我把它拿回家，想让爸爸看看。可是爸爸加班，很晚才回来，我等着等着就睡着了。
第二天早上醒来，我发现奖状已经贴在了客厅最显眼的墙上，四个角都用透明胶粘得平平整整。爸爸早已上班去了，桌上留着一张纸条：“儿子，你真棒！爸爸为你骄傲。”
那天放学，我做的第一件事，是把家里的地拖得干干净净。晚上爸爸回来，看见亮亮的地板，摸摸我的头，什么也没说，可我看见他笑得眼睛都眯成了一条缝。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 我得了劳动奖状，爸爸加班没看到，却悄悄把它贴上墙、留了纸条，我拖干净地来回应，爸爸很高兴 | 我看见他笑得眼睛都眯成了一条缝 | 我得了一张“劳动小能手”的奖状 | 爸爸加班 | 奖状已经贴在了客厅最显眼的墙上 | 把家里的地拖得干干净净
- 我等爸爸回来，等着等着就睡着了 ~narrow
- 我得了劳动奖状，爸爸看了一眼就把它收进抽屉，觉得它没什么用，我很失望，从此再也不想拖地了 ~reversed
- 每个孩子都应该得奖状 ~broad
?1 我拿回奖状那天，为什么没有让爸爸看到？ | Why did Father not see the certificate that night?
= 爸爸加班，很晚才回来，我睡着了 | 可是爸爸加班，很晚才回来 | 我等着等着就睡着了
- 爸爸出差去了外地，要过好几天才能回来 ~unsaid
- 我把奖状弄丢了 ~unsaid
?1 那天放学，我做的第一件事是什么？ | What did I do first after school that day?
= 把家里的地拖得干干净净 | 把家里的地拖得干干净净
- 先跑到爸爸的单位去找他，告诉他得奖的事 ~unsaid
- 又贴了一张奖状 ~unsaid
?2 奖状“四个角都用透明胶粘得平平整整”，说明了什么？ | What do the neatly taped corners show?
≈ 爸爸很珍视我的奖状 | 四个角都用透明胶粘得平平整整 | 贴在了客厅最显眼的墙上 | 爸爸为你骄傲
- 透明胶很好用 ~sense
- 爸爸贴得很随便，随手一贴就算了 ~opposite
?2 爸爸“什么也没说”却“笑得眼睛都眯成了一条缝”，表现了什么？ | What does his silent, wide smile show?
≈ 爸爸心里非常高兴、满意 | 笑得眼睛都眯成了一条缝 | 看见亮亮的地板，摸摸我的头，什么也没说
- 爸爸加班太累了，眼睛都睁不开 ~sense
- 爸爸对我不满意 ~opposite
?2 我放学后拖地，是想表达什么？ | What did I mean to say by mopping the floor?
≈ 用行动回应爸爸的鼓励，不辜负这张奖状 | 那天放学，我做的第一件事 | 把家里的地拖得干干净净 | 我得了一张“劳动小能手”的奖状 | 儿子，你真棒
- 我想再得一张奖状 ~unsaid
- 地太脏了，妈妈让我拖的，我只好不情愿地拖了一遍 ~unsaid

# 送报的阿姨
我家楼下每天早上都有一位送报的阿姨。不管刮风下雨，六点半，报纸一定会放进门口的信箱里。爸爸说，他订了十年报，阿姨一次也没送晚过。
去年冬天，下了一场大雪，路上的车都停了。我想，今天的报纸一定送不来了。可是六点半，楼下又响起了熟悉的车铃声。我跑到窗口一看，阿姨推着车，一步一滑地走过来，车上的报纸用塑料布包得好好的，她自己的头发上却全是雪。
后来我才知道，阿姨的女儿和我一样大，在老家上学，一年只能见一次面。从那以后，每天早上听到车铃声，我都会跑下楼，对她说一声：“阿姨，早上好！”
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 送报的阿姨十年不晚，大雪天也推车送来报纸，“我”被感动，每天向她问好 | 阿姨一次也没送晚过 | 阿姨推着车，一步一滑地走过来 | 我都会跑下楼，对她说一声
- 大雪天，送报的阿姨推着车一步一滑地走来 ~narrow
- 送报的人都很辛苦，我们要尊敬每一个劳动的人 ~broad
- 送报的阿姨常常送晚，大雪天干脆没来，“我”很生气，再也不理她 ~reversed
?1 大雪那天，“我”为什么以为报纸送不来了？ | Why did "I" think the paper would not come in the snow?
= 下了大雪，路上的车都停了 | 下了一场大雪，路上的车都停了
- 阿姨说过那天不送报 ~unsaid
- 报纸那天没有印出来 ~unsaid
?1 “我”后来为什么每天都跑下楼向阿姨问好？ | Why did "I" go down every day to greet her?
≈ 被阿姨的认真感动，也心疼她见不到女儿 | 她自己的头发上却全是雪 | 阿姨的女儿和我一样大，在老家上学，一年只能见一次面
- 爸爸让“我”这样做 ~unsaid
- 想早点拿到报纸看 ~unsaid
?2 “车上的报纸用塑料布包得好好的，她自己的头发上却全是雪”，这个细节说明了什么？ | What does the wrapped paper against her snowy hair show?
≈ 阿姨护着报纸，却顾不上自己，做事很负责 | 车上的报纸用塑料布包得好好的，她自己的头发上却全是雪
% 报纸包得好好的，人却满头是雪，两样放在一起，说明她心里先想着别人的报纸，没顾上自己。 | The paper is snug while she is covered in snow: set side by side, they show she put the readers' papers before herself.
- 阿姨忘了带帽子 ~sense
- 那天雪下得不大 ~opposite
?2 “一步一滑地走过来”写出了什么？ | What does "slipping at every step" show?
≈ 路很滑，阿姨走得很艰难，还是坚持送来了 | 一步一滑地走过来 | 下了一场大雪
- 阿姨在雪地里玩 ~literal
- 阿姨走得很轻松 ~opposite
?2 “阿姨一次也没送晚过”表现了阿姨怎样的品质？ | What quality does "never once late" show?
= 认真负责，守时 | 爸爸说，他订了十年报，阿姨一次也没送晚过
- 跑得很快 ~sense
- 不爱说话 ~unsaid

# 奶奶学写字
奶奶小时候家里穷，没有上过学，一个字也不认识。去年，七十岁的奶奶说要跟我学写字。我笑她：“奶奶，您都这么大年纪了，还学什么呀？”奶奶说：“我想自己看看你写的作文。”
从那以后，每天晚上我写作业，奶奶就坐在旁边，戴着老花镜，一笔一画地写。她的手不稳，写出来的字歪歪扭扭的，一个“家”字写了一整页。我教她的字，她第二天常常忘了，可她从来不生气，忘了就再写。
今年我过生日，奶奶送给我一张卡片，上面写着：“孙子，生日快乐。”字还是歪歪扭扭的，可我把它夹在了日记本里，一直留着。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 不识字的奶奶七十岁跟“我”学写字，天天坚持练习，“我”生日时她亲手写了贺卡 | 七十岁的奶奶说要跟我学写字 | 一笔一画地写 | 奶奶送给我一张卡片
- 奶奶的字写得歪歪扭扭的 ~narrow
- 老人也应该学习新的本领 ~broad
- 奶奶学写字学了几天就不学了，“我”生日时她买了一张贺卡 ~reversed
?1 奶奶为什么要学写字？ | Why did Grandma want to learn to write?
= 想自己看看“我”写的作文 | 我想自己看看你写的作文
- 想去上老年大学 ~unsaid
- 爸爸让她学 ~unsaid
?1 奶奶小时候为什么不识字？ | Why could Grandma not read as a child?
= 家里穷，没有上过学 | 奶奶小时候家里穷，没有上过学
- 她不想上学 ~unsaid
- 那时候没有学校 ~unsaid
?2 “一个‘家’字写了一整页”说明了什么？ | What does a whole page of 家 show?
≈ 奶奶学得很认真，肯下功夫 | 一个“家”字写了一整页 | 一笔一画地写
- 奶奶只会写“家”字 ~sense
- 奶奶的本子太小 ~unsaid
?2 “忘了就再写”表现了奶奶怎样的品质？ | What does "forgot, so wrote again" show?
= 有耐心，不怕困难 | 可她从来不生气，忘了就再写
- 记性很好 ~opposite
- 爱发脾气 ~opposite
?2 “我”为什么把卡片一直留着？ | Why does "I" keep the card?
≈ 卡片是奶奶辛苦学会写字后亲手写的，“我”很珍惜 | 字还是歪歪扭扭的，可我把它夹在了日记本里，一直留着 | 一笔一画地写
- 卡片很漂亮 ~unsaid
- 卡片很值钱 ~unsaid

# 一次失败的实验
科学课上，老师让我们回家种豆芽。我把豆子泡在水里，放进一个小碗，每天看三次，可是过了五天，豆子不但没发芽，还发出了一股臭味。我难过得想把碗扔掉。
同桌的豆芽已经长得白白胖胖的了。我去问他是怎么种的，他说：“豆子不能一直泡在水里，要盖上湿布，每天换水，还要放在黑的地方。”我这才明白，豆子也要呼吸，一直泡着，它就闷坏了。
我又试了一次，这一回，我照着同桌说的做。第四天，碗里冒出了一片小小的豆芽。我高兴地把它拿给老师看。老师说：“失败了不要紧，找到原因，就离成功不远了。”
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ “我”第一次种豆芽失败了，请教同桌找到原因，第二次种成功了 | 豆子不但没发芽，还发出了一股臭味 | 我去问他是怎么种的 | 碗里冒出了一片小小的豆芽
- 同桌的豆芽长得白白胖胖的 ~narrow
- 做实验总会失败 ~broad
- “我”第一次就种出了豆芽，同桌却失败了 ~reversed
?1 第一次种豆芽为什么失败了？ | Why did the first try fail?
= 豆子一直泡在水里，闷坏了 | 豆子也要呼吸，一直泡着，它就闷坏了
- 豆子放在太阳下晒坏了 ~unsaid
- “我”忘了给豆子浇水 ~opposite
?1 第二次“我”是怎样种的？ | How did "I" grow them the second time?
= 照着同桌说的，盖湿布、每天换水、放在黑的地方 | 这一回，我照着同桌说的做 | 要盖上湿布，每天换水，还要放在黑的地方
- 还是把豆子泡在水里 ~opposite
- 请妈妈帮“我”种 ~unsaid
?2 “每天看三次”说明“我”怎么样？ | What does checking three times a day show?
≈ 很盼着豆子快点发芽，很上心 | 每天看三次 | 我难过得想把碗扔掉
- “我”没有别的事做 ~unsaid
- “我”不关心豆子 ~opposite
?2 老师的话是什么意思？ | What do the teacher's words mean?
≈ 失败了要找原因，找到原因就能成功 | 失败了不要紧，找到原因，就离成功不远了
% “不要紧”是说失败不可怕，“找到原因”才是关键，找到了就“离成功不远”。 | "Doesn't matter" says failure is no disaster; finding the cause is the key, and then success is "not far".
- 失败了也没关系，不用再试 ~sense
- 成功很远，很难做到 ~opposite
?2 “白白胖胖”写出了豆芽的什么？ | What does 白白胖胖 tell of the sprouts?
= 豆芽长得很好、很壮 | 同桌的豆芽已经长得白白胖胖的了
- 豆芽长成了胖娃娃 ~literal
- 豆芽长坏了 ~opposite

# 门卫刘伯伯
学校门口的传达室里，住着一位门卫刘伯伯。他个子不高，背有一点驼，说话的声音却很大。早上，他总是第一个站在校门口，看着我们一个个走进学校。
有一次放学，下起了大雨，很多同学没带伞。刘伯伯把传达室里的伞一把一把地借给我们，伞不够了，他就把自己的雨衣也拿了出来。最后一个同学走了，他才发现自己没有东西挡雨，只好顶着一张报纸跑回了家。第二天，他感冒了，可还是一大早就站在了校门口。
我们毕业那天，大家一起给刘伯伯写了一封信。他看着信，眼睛红了，嘴里不停地说：“好孩子，好孩子。”
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 门卫刘伯伯每天守在校门口，雨天把伞和雨衣借给学生，自己淋雨感冒了，毕业时大家给他写信感谢 | 他总是第一个站在校门口 | 刘伯伯把传达室里的伞一把一把地借给我们 | 大家一起给刘伯伯写了一封信
- 刘伯伯顶着一张报纸跑回了家 ~narrow
- 学校里的每个人都在关心学生 ~broad
- 刘伯伯不肯借伞，同学们都淋了雨，毕业时谁也不理他 ~reversed
?1 刘伯伯为什么只好顶着报纸跑回家？ | Why did he run home under a newspaper?
= 伞和雨衣都借给了同学，自己没有东西挡雨 | 他才发现自己没有东西挡雨
- 他喜欢在雨里跑 ~unsaid
- 他的伞坏了 ~unsaid
?1 毕业那天，同学们做了什么？ | What did the class do on graduation day?
= 一起给刘伯伯写了一封信 | 大家一起给刘伯伯写了一封信
- 给刘伯伯买了一把伞 ~unsaid
- 请刘伯伯吃饭 ~unsaid
?2 “第二天，他感冒了，可还是一大早就站在了校门口”说明了什么？ | What does turning up early though ill show?
= 刘伯伯对工作很负责 | 可还是一大早就站在了校门口
- 刘伯伯的病不重 ~sense
- 刘伯伯不想在家休息 ~unsaid
?2 “他看着信，眼睛红了”，刘伯伯心里怎么样？ | What does his reddened eyes show?
= 很感动 | 他看着信，眼睛红了
- 眼睛生病了 ~literal
- 很生气 ~opposite
?2 刘伯伯是一个怎样的人？ | What kind of man is Uncle Liu?
≈ 关心学生，宁可自己吃亏也要帮助别人 | 伞不够了，他就把自己的雨衣也拿了出来 | 只好顶着一张报纸跑回了家
- 很凶，不喜欢学生 ~opposite
- 只关心自己 ~opposite

# 阳台角落的仙人掌
搬进新家的时候，妈妈买了很多花，只有一盆仙人掌是邻居王爷爷送的。我不喜欢它，觉得它身上都是刺，一点也不好看，就把它放在阳台的角落里，很少给它浇水。
暑假我们出去玩了一个月。回来一看，家里的花都干死了，叶子黄黄的，只有那盆仙人掌还是绿绿的，顶上竟然开出了一朵黄色的小花。我蹲下来，看了很久。
王爷爷说：“仙人掌不怕旱，就是因为它把水都存在了身体里，刺也能让它少丢水。”我把仙人掌搬到了窗台上，每天都要看看它。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ “我”不喜欢邻居送的仙人掌，一个月没人浇水，别的花死了，它却开了花，“我”从此喜欢上了它 | 我不喜欢它 | 只有那盆仙人掌还是绿绿的 | 我把仙人掌搬到了窗台上
- 王爷爷送了“我们”一盆仙人掌 ~narrow
- 植物都需要人好好照顾 ~broad
- 仙人掌最先干死了，别的花都开得很好 ~reversed
?1 开始时“我”为什么不喜欢仙人掌？ | Why did "I" dislike the cactus at first?
= 觉得它身上都是刺，不好看 | 觉得它身上都是刺，一点也不好看
- 它是王爷爷送的 ~unsaid
- 它长得太大了 ~unsaid
?1 仙人掌为什么不怕旱？ | Why does the cactus bear drought?
= 它把水存在身体里，刺也能让它少丢水 | 就是因为它把水都存在了身体里，刺也能让它少丢水
- 它不需要水 ~opposite
- 有人偷偷给它浇水 ~unsaid
?2 “我蹲下来，看了很久”，“我”心里怎么样？ | What does crouching to look long show?
≈ 很吃惊，也对仙人掌有了新的看法 | 顶上竟然开出了一朵黄色的小花 | 我蹲下来，看了很久
- 很害怕仙人掌的刺 ~unsaid
- 想把仙人掌扔掉 ~opposite
?2 “竟然”一词表达了什么？ | What does 竟然 express?
= 没想到，很意外 | 顶上竟然开出了一朵黄色的小花
- 早就知道会这样 ~opposite
- 很生气 ~mismatch
?2 “我把仙人掌搬到了窗台上”说明了什么？ | What does moving it to the sill show?
≈ “我”喜欢上了仙人掌 | 我把仙人掌搬到了窗台上，每天都要看看它
% 从前把它放在角落、很少浇水，现在搬到窗台、天天看，对它的态度变了。 | Once left in a corner and rarely watered, now moved to the sill and looked at daily: the attitude has changed.
- 阳台太冷了 ~unsaid
- 窗台上放不下别的花 ~unsaid

# 公交车上的座位
星期天，我坐公交车去少年宫。车上人很多，我好不容易抢到了一个座位，心里很得意。
过了两站，上来一位抱着孩子的阿姨。她一手抱着孩子，一手拉着扶手，车一晃，她就跟着晃一下。我低下头，假装没看见，可是心里像有只小兔在跳。这时，坐在我前面的一位老奶奶站了起来，把座位让给了阿姨。老奶奶的腿不好，扶着椅背站着。
我的脸一下子红了，赶快站起来，扶老奶奶坐到我的座位上。老奶奶笑着说：“谢谢你，好孩子。”下车的时候，我觉得自己的腿虽然站酸了，心里却很轻松。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ “我”抢到座位不肯让，看到腿不好的老奶奶给抱孩子的阿姨让座，“我”惭愧地把座位让给了老奶奶 | 我低下头，假装没看见 | 老奶奶站了起来，把座位让给了阿姨 | 扶老奶奶坐到我的座位上
- 星期天“我”坐公交车去少年宫 ~narrow
- 坐公交车要讲文明 ~broad
- “我”一上车就把座位让给了阿姨 ~reversed
?1 “我”的脸为什么一下子红了？ | Why did "my" face flush?
≈ 腿不好的老奶奶都让座了，“我”却假装没看见，感到惭愧 | 我低下头，假装没看见 | 老奶奶的腿不好，扶着椅背站着 | 我的脸一下子红了
- 车上太热了 ~unsaid
- 老奶奶批评了“我” ~unsaid
?1 是谁先把座位让给了阿姨？ | Who first gave the mother a seat?
= 坐在“我”前面的老奶奶 | 坐在我前面的一位老奶奶站了起来，把座位让给了阿姨
- “我” ~opposite
- 司机叔叔 ~unsaid
?2 “心里像有只小兔在跳”说明“我”怎么样？ | What does "a rabbit leaping in my heart" show?
= 心里很不安 | 可是心里像有只小兔在跳
- 心里很高兴 ~opposite
- “我”抱着一只小兔 ~literal
?2 “车一晃，她就跟着晃一下”写出了什么？ | What does swaying with the bus show?
≈ 阿姨抱着孩子站不稳，很辛苦 | 她一手抱着孩子，一手拉着扶手，车一晃，她就跟着晃一下
% 两只手都占着，车一晃人就跟着晃，说明她站不稳，抱着孩子很吃力。 | Both hands are taken and she sways with every jolt, so she cannot stand steady and holding the child is hard.
- 阿姨在跳舞 ~literal
- 阿姨站得很稳 ~opposite
?2 “腿虽然站酸了，心里却很轻松”表达了“我”怎样的心情？ | What does "legs aching but heart light" express?
= 做了对的事，心里很舒坦 | 心里却很轻松
- 后悔让了座 ~opposite
- 腿酸得很难受，想坐下 ~mismatch

# 小镇上的书店
小镇的街角有一家小书店，店主是一位姓陈的老先生。书店不大，书架却一直顶到屋顶。我放学以后常去那里，一站就是一个多小时。陈先生从来不赶我，还给我搬来一个小板凳。
有一天，我看中了一本《海底两万里》，可是身上的钱不够。陈先生说：“你先拿去看，钱以后再给。”我捧着书跑回家，一个星期就看完了。我把攒了很久的零花钱送去，他只收了一半，说：“爱看书的孩子，打个折。”
后来，小镇上开了一家大超市，书店的生意越来越不好，终于关了门。关门那天，陈先生把一箱书送给了我。现在，那些书还摆在我的书架上。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 小镇书店的陈先生让“我”在店里看书、先拿书后给钱，书店关门时还送了“我”一箱书 | 陈先生从来不赶我 | 你先拿去看，钱以后再给 | 陈先生把一箱书送给了我
- 小镇上开了一家大超市 ~narrow
- 小镇上的人都爱读书 ~broad
- 陈先生不让“我”在店里看书，“我”再也不去了 ~reversed
?1 书店后来为什么关了门？ | Why did the shop close?
= 开了大超市，书店生意越来越不好 | 小镇上开了一家大超市，书店的生意越来越不好，终于关了门
- 陈先生搬走了 ~unsaid
- 书都卖光了 ~unsaid
?1 “我”送去零花钱，陈先生收了多少？ | How much did Mr Chen take?
= 一半 | 他只收了一半
- 全部 ~changed
- 一分也没收 ~changed
?2 “书架却一直顶到屋顶”写出了书店的什么？ | What does shelves to the ceiling tell of the shop?
= 书店虽小，书很多 | 书店不大，书架却一直顶到屋顶
- 书店的屋顶很低 ~sense
- 书店里的书很少 ~opposite
?2 “还给我搬来一个小板凳”表现了陈先生怎样的品质？ | What does fetching a stool show of Mr Chen?
= 爱护喜欢读书的孩子 | 陈先生从来不赶我，还给我搬来一个小板凳
- 想让“我”多买书 ~unsaid
- 嫌“我”站着碍事 ~opposite
?2 “那些书还摆在我的书架上”表达了“我”怎样的感情？ | What does keeping the books show?
≈ 怀念陈先生和那家书店 | 现在，那些书还摆在我的书架上 | 陈先生把一箱书送给了我
- 那些书没有人要 ~unsaid
- “我”不爱看那些书 ~opposite

# 第一次值日
开学第一周，轮到我当值日生。放学后，同学们都走了，教室里只剩下我一个人。我扫了地，擦了黑板，觉得已经很干净了，就背起书包准备回家。
走到门口，我看见王老师正弯着腰，把桌子底下的纸屑一张一张捡起来，又把歪了的桌椅一排一排摆整齐。我站在门口，脸上发烫，赶快放下书包，跑过去帮忙。老师没有批评我，只是说：“干净，要连看不见的地方也干净。”
那天我们干到天快黑了才走。从那以后，每次值日，我都会蹲下来看看桌子底下。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ “我”第一次值日打扫得马虎，看到老师弯腰捡纸屑，赶快帮忙，从此值日都很认真 | 觉得已经很干净了 | 王老师正弯着腰 | 每次值日，我都会蹲下来看看桌子底下
- “我”扫了地，擦了黑板 ~narrow
- 当值日生很辛苦 ~broad
- 老师狠狠批评了“我”，“我”再也不想值日了 ~reversed
?1 “我”为什么准备回家了？ | Why did "I" get ready to leave?
= 觉得已经很干净了 | 觉得已经很干净了，就背起书包准备回家
- 天黑了 ~unsaid
- 老师让“我”回家 ~unsaid
?1 老师在做什么？ | What was the teacher doing?
= 捡桌子底下的纸屑，把歪了的桌椅摆整齐 | 把桌子底下的纸屑一张一张捡起来，又把歪了的桌椅一排一排摆整齐
- 批改作业 ~unsaid
- 擦黑板 ~unsaid
?2 “脸上发烫”说明“我”心里怎么样？ | What does a burning face show?
= 感到惭愧 | 我站在门口，脸上发烫
- 生病发烧了 ~literal
- 很得意 ~opposite
?2 老师的话是什么意思？ | What do the teacher's words mean?
≈ 打扫要认真，连看不见的角落也要干净 | 干净，要连看不见的地方也干净
% “看不见的地方”指桌子底下这样的角落，老师是说打扫不能只做表面。 | "Places you cannot see" means corners like under the desks; she means cleaning must not stop at the surface.
- 看不见的地方不用打扫 ~opposite
- 打扫要快 ~sense
?2 “我都会蹲下来看看桌子底下”说明了什么？ | What does crouching to check under desks show?
= “我”记住了老师的话，做事变得认真了 | 每次值日，我都会蹲下来看看桌子底下
- “我”在找东西 ~unsaid
- 桌子底下有小动物 ~unsaid

# 给远方的笔友
四年级时，老师给我们每人介绍了一个笔友。我的笔友叫阿依，住在新疆。她写来的第一封信里，夹着一片葡萄叶子，信上说：“我们这里的葡萄又大又甜，等你来吃。”
我们一封一封地写信。她给我讲草原和雪山，我给她讲大海和渔船。有一次，我在信里说我考试没考好，很难过。没过多久，我收到了她的回信，还有一张她自己画的画：一个小女孩站在山顶，手里举着一面红旗。她写道：“下一次，你一定能爬上山顶。”
我们还没有见过面，可是我知道，在很远的地方，有一个好朋友一直在为我加油。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ “我”和新疆的笔友阿依通信，互相讲家乡，“我”难过时她寄画鼓励“我”，两人成了好朋友 | 我们一封一封地写信 | 还有一张她自己画的画 | 有一个好朋友一直在为我加油
- 阿依的信里夹着一片葡萄叶子 ~narrow
- 交朋友要多写信 ~broad
- “我”和阿依见了面，从此不再写信 ~reversed
?1 阿依住在哪里？ | Where does Ayi live?
= 新疆 | 住在新疆
- 海边 ~unsaid
- 北京 ~unsaid
?1 阿依为什么给“我”寄画？ | Why did Ayi send a picture?
= “我”考试没考好，很难过，她想鼓励“我” | 我在信里说我考试没考好，很难过 | 下一次，你一定能爬上山顶
- “我”让她画的 ~unsaid
- 她想当画家 ~unsaid
?2 画上的小女孩站在山顶举着红旗，有什么意思？ | What does the girl on the peak with a flag mean?
≈ 鼓励“我”不怕困难，下次一定能成功 | 一个小女孩站在山顶，手里举着一面红旗 | 下一次，你一定能爬上山顶
- 阿依真的爬上了山顶 ~literal
- 阿依喜欢红旗 ~sense
?2 “她给我讲草原和雪山，我给她讲大海和渔船”说明了什么？ | What does trading tales of steppe and sea show?
= 两个人住的地方很不一样，互相介绍自己的家乡 | 她给我讲草原和雪山，我给她讲大海和渔船
- 两个人住在一起 ~opposite
- 两个人都住在海边 ~opposite
?2 最后一段表达了“我”怎样的感情？ | What feeling does the last paragraph express?
≈ 珍惜和感谢这份友谊 | 有一个好朋友一直在为我加油 | 我们还没有见过面
- 很想快点和阿依断了联系 ~opposite
- 觉得没见过面就不是朋友 ~opposite

# 爸爸的旧自行车
我家有一辆旧自行车，是爸爸二十年前买的。车身上的漆掉了好几块，骑起来“吱呀吱呀”地响。我说：“爸爸，换一辆新的吧！”爸爸摇摇头，说还能骑。
每天早上，爸爸骑着它送我上学。我坐在后座上，抱着他的腰。下雨天，他把雨衣披在我身上，自己的衣服湿了一大半。有一次，车链掉了，爸爸蹲在路边修了好久，手上全是黑油，可他还是笑着说：“没事，马上就好。”
今年我上了五年级，自己学会了骑车。爸爸给我买了一辆新车，自己还骑着那辆旧车。我这才明白，爸爸不是舍不得换车，他是把钱都留给了我。
?1 下面哪一项最适合作为这篇文章的梗概？ | Which is the best outline of the text?
≈ 爸爸一直骑着旧自行车送“我”上学，给“我”买了新车，自己却舍不得换，“我”明白了爸爸的爱 | 爸爸骑着它送我上学 | 爸爸给我买了一辆新车，自己还骑着那辆旧车 | 他是把钱都留给了我
- 车链掉了，爸爸在路边修车 ~narrow
- 父母都很爱自己的孩子 ~broad
- 爸爸早就换了新车，把旧车送给了“我” ~reversed
?1 爸爸为什么一直不换车？ | Why did Dad never change his bike?
≈ 想把钱省下来留给“我” | 他是把钱都留给了我 | 爸爸给我买了一辆新车，自己还骑着那辆旧车
- 旧车骑起来比新车快 ~unsaid
- 爸爸不会骑新车 ~unsaid
?1 下雨天，爸爸怎样做？ | What did Dad do on rainy days?
= 把雨衣披在“我”身上，自己的衣服湿了一大半 | 他把雨衣披在我身上，自己的衣服湿了一大半
- 让“我”自己走路上学 ~unsaid
- 买了两件雨衣 ~unsaid
?2 “手上全是黑油，可他还是笑着说”表现了爸爸什么？ | What does smiling with oily hands show?
≈ 不怕辛苦，不想让“我”担心 | 手上全是黑油，可他还是笑着说：“没事，马上就好。”
% 修了好久、满手黑油，本来很辛苦，爸爸却笑着说“没事”，是不想让“我”着急担心。 | Long at it with oily hands, the work was hard, yet he smiles and says it is nothing, so that "I" will not worry.
- 爸爸喜欢修车 ~sense
- 车链很好修 ~opposite
?2 “吱呀吱呀”写出了什么？ | What does the creaking tell?
= 自行车很旧了 | 骑起来“吱呀吱呀”地响 | 车身上的漆掉了好几块
- 自行车是新买的 ~opposite
- 爸爸在唱歌 ~literal
?2 “我这才明白”说明“我”的想法发生了什么变化？ | What change does "only then did I understand" mark?
≈ 从以为爸爸舍不得换车，到懂得爸爸的爱 | 我这才明白，爸爸不是舍不得换车 | 他是把钱都留给了我
- 从喜欢旧车到讨厌旧车 ~mismatch
- “我”一直都明白 ~opposite
`;

/** POEMS_5 are the classical poems of reading-5-poems, in the public domain, with notes written for this subject. */
export const POEMS_5 = `
# 鸟鸣涧（唐·王维）
人闲桂花落，夜静春山空。
月出惊山鸟，时鸣春涧中。
注：涧，山间的小溪。时，时时、不时。
?1 诗人是在什么时候写下这些景物的？ | At what time does the poet picture these sights?
= 春天的夜里 | 夜静春山空 | 鸟鸣涧
- 秋天的早上 ~changed
- 夏天的中午 ~changed
?1 山鸟为什么被“惊”动了？ | What startled the mountain birds?
= 月亮升起来了 | 月出惊山鸟 | 时鸣春涧中
- 有人在山里砍柴 ~unsaid
- 打起了大雷 ~unsaid
?1 “人闲桂花落”写出了一种怎样的环境？ | What setting does “桂花 falls while one is idle” picture?
≈ 非常安静，连花落下都能觉察 | 人闲桂花落 | 夜静春山空
% 桂花很小，落下来几乎没有声音，诗人却觉察到了。能注意到这么轻的事，说明人很闲，四周也很静；下半句“夜静春山空”正好说出了这份静。 | Osmanthus flowers are tiny and fall almost without a sound, yet the poet notices them. To notice so slight a thing one must be at ease and all around must be still; the next words, “the night is still, the spring hills empty”, say just that stillness.
- 风很大，把桂花一朵一朵都吹落了 ~unsaid
- 人们正忙着摘花 ~opposite
?2 这首诗表达了诗人怎样的心情？ | What feeling does the poem express?
≈ 悠闲、宁静 | 人闲桂花落，夜静春山空 | 时鸣春涧中
- 焦急不安 ~nomood
- 悲伤，难过 ~nomood
?2 诗中写鸟叫，是为了说明什么？ | Why does the poem tell of birdsong?
≈ 用鸟叫声衬托出山里的静 | 时鸣春涧中 | 夜静春山空 | 时，时时、不时
% 山里静得连月亮升起都能惊动山鸟，鸟儿只是不时地叫几声。在一片安静里，偶尔的鸟叫听得格外清楚，反而让人更觉出山里的静：这是用声音衬托安静。 | The hills are so still that the rising moon startles the birds, which call now and then. In such quiet an odd call is heard all the more clearly and makes the stillness felt the more: sound sets off silence.
- 说明山里鸟很多，非常热闹 ~opposite
- 说明鸟儿饿了 ~unsaid
?2 读这首诗，你眼前会出现怎样的画面？ | What picture does the poem bring to mind?
≈ 月光下，静静的春山里，鸟儿偶尔在溪边鸣叫 | 时鸣春涧中 | 月出惊山鸟 | 夜静春山空
- 大雨中，人们在山路上奔跑 ~never
- 白天里，孩子们在山间的小溪边打水仗、捉小鱼 ~never

# 秋浦歌（唐·李白）
白发三千丈，缘愁似个长。
不知明镜里，何处得秋霜。
注：缘，因为。似个，像这样。秋霜，指白发。
?1 “白发三千丈”是真的有三千丈长吗？ | Is the white hair really three thousand zhang long?
≈ 不是，是夸张，说愁多 | 白发三千丈，缘愁似个长 | 缘，因为
% 人的头发不可能有三千丈长。诗人接着说“缘愁似个长”，白发是因为愁才这样长，所以“三千丈”是夸张，说的是愁有多么多、多么长。 | No one's hair could be three thousand zhang long. The poet goes on: “for sorrow it grows so long”, so the length comes of sorrow, and the three thousand zhang is an overstatement telling how much and how long the sorrow is.
- 是的，诗人的头发真的这么长 ~literal
- 不是，说的是一条白色的河 ~unsaid
?1 诗人在哪里看见了自己的白发？ | Where did the poet see his white hair?
= 镜子里 | 不知明镜里 | 何处得秋霜
- 河水里 ~unsaid
- 朋友的画里 ~unsaid
?1 诗中的“秋霜”指的是什么？ | What does 秋霜 stand for in the poem?
≈ 白发 | 不知明镜里，何处得秋霜 | 白发三千丈，缘愁似个长
% 诗人是在照镜子，镜子里照出的是他自己，不会有真的霜落在里面。开头一句说的正是“白发三千丈”，白发和霜一样白，所以“秋霜”是拿秋天的霜比他满头的白发。 | The poet is looking in a mirror, which shows only himself; no real frost could settle there. The opening line speaks of “white hair three thousand zhang”, and white hair is as white as frost, so 秋霜 likens his white hair to autumn frost.
- 秋天早上的霜 ~literal
- 镜子上的灰 ~unsaid
?2 这首诗表达了诗人怎样的心情？ | What feeling does the poem express?
≈ 忧愁很深 | 缘愁似个长 | 白发三千丈
- 非常快乐 ~nomood
- 十分骄傲 ~nomood
?2 “不知明镜里，何处得秋霜”，表现了诗人看到镜子时怎样？ | What does the last couplet show of the poet at the mirror?
≈ 吃惊又感叹，不知不觉就老了 | 不知明镜里，何处得秋霜 | 秋霜，指白发
- 很高兴自己终于长了满头的白发 ~nomood
- 在问别人镜子是从哪里买的 ~literal
?2 诗人用“三千丈”来写白发，好在哪里？ | What is gained by “three thousand zhang”?
≈ 用夸张把看不见的愁写得可以看见 | 白发三千丈 | 缘愁似个长
- 说明诗人很爱留长发，头发长得特别长 ~literal
- 说明诗人会计算长度 ~sense

# 山行（唐·杜牧）
远上寒山石径斜，白云生处有人家。
停车坐爱枫林晚，霜叶红于二月花。
注：寒山，深秋时节的山。石径，石头铺的小路。斜，古音读 xiá，和家、花押韵。坐，因为。霜叶，深秋经过霜打的枫叶。
?1 诗人在山路上看到了哪些景物？ | What does the poet see on the mountain road?
= 石头小路、白云、人家和枫林 | 远上寒山石径斜 | 白云生处有人家 | 停车坐爱枫林晚
- 小溪和瀑布 ~unsaid
- 开满桃花的山坡和清清的小溪流水 ~unsaid
?1 “停车坐爱枫林晚”中的“坐”是什么意思？ | What does 坐 mean?
≈ 因为 | 停车坐爱枫林晚 | 霜叶红于二月花
% 诗人走在山路上，忽然把车停下了。为什么停？后一句说经霜的枫叶比二月的花还红，他爱这傍晚的枫林，才停下车来。“坐”把停车和爱枫林连在一起：因为喜爱，所以停车，“坐”就是因为。讲成“坐下”“乘坐”，诗里只说停车，并没有坐下或乘坐什么的事，和“爱枫林晚”也连不起来。 | Walking the mountain road, the poet suddenly stops his carriage. Why? The next line says the frosted maple leaves are redder than spring flowers: he loves the maple wood at dusk, so he stops. 坐 joins the stopping to the loving: he stops because he loves it, so 坐 is “because”. Read as “sit down” or “ride in”, the poem tells of no sitting or riding, and neither joins with loving the evening maples.
- 坐下 ~modern
- 乘坐 ~modern
?1 “霜叶红于二月花”是什么意思？ | What does the last line mean?
≈ 经过霜打的枫叶，比二月的花还要红 | 霜叶红于二月花 | 霜叶，深秋经过霜打的枫叶
% “霜叶”是注释里说的经霜的枫叶，“于”在这里是“比”，“红于二月花”就是比二月的花还红。诗人在深秋看枫叶，拿春天二月的花来比，说枫叶更红。讲成“二月的花比枫叶红”，就把比较的两样东西说反了。 | 霜叶 are the frosted maple leaves of the note, and 于 here means “than”: 红于二月花 is “redder than the flowers of the second month”. Watching maples in late autumn, the poet sets them beside spring flowers and finds the leaves redder. To say the flowers are redder turns the comparison round.
- 二月里开的花，比经霜的枫叶还要红得多 ~opposite
- 枫叶是二月长出来的 ~misread
?2 诗人最喜爱的是什么景物？ | Which sight does the poet love most?
= 傍晚的枫林 | 停车坐爱枫林晚 | 霜叶红于二月花
- 白云下面的人家 ~part
- 弯弯的石头小路 ~part
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem express?
≈ 对深秋山林美景的喜爱 | 停车坐爱枫林晚 | 霜叶红于二月花
- 秋天来了，心里悲凉 ~nomood
- 走山路太累，想早点回家 ~nomood
?2 这首诗写出的秋天是怎样的？ | What kind of autumn does the poem show?
≈ 色彩鲜艳，充满生机 | 霜叶红于二月花 | 白云生处有人家
% 诗里有白云、人家，还有比春花更红的枫叶。诗人不写落叶飘零，而写满山红叶像春天的花一样鲜艳，所以这首诗里的秋天色彩鲜艳，充满生机。 | The poem has white clouds, homes, and maple leaves redder than spring flowers. The poet writes no falling, scattered leaves but a hillside of red as bright as spring blossom, so his autumn is vivid and full of life.
- 冷清凄凉，到处一片枯黄 ~opposite
- 下着大雪 ~unsaid

# 秋思（唐·张籍）
洛阳城里见秋风，欲作家书意万重。
复恐匆匆说不尽，行人临发又开封。
注：家书，写给家里的信。意万重，要说的话很多。复恐，又怕。行人，送信的人。开封，把封好的信打开。
?1 诗人为什么要写家书？ | Why does the poet write home?
≈ 看见秋风，想念家乡 | 洛阳城里见秋风，欲作家书意万重 | 家书，写给家里的信
- 家里来信催他回去，他急着回信 ~unsaid
- 他要搬到洛阳去住 ~unsaid
?1 送信的人要出发了，诗人做了什么？ | What does the poet do as the messenger leaves?
= 又把封好的信打开 | 行人临发又开封
- 把信撕掉了 ~unsaid
- 自己跟着送信的人一起回家了 ~unsaid
?1 “意万重”是什么意思？ | What does 意万重 mean?
≈ 想说的话很多很多 | 欲作家书意万重 | 复恐匆匆说不尽
% “意万重”是诗人要写家书时心里的意思，“万重”是一层又一层，多得数不清。下一句说他又怕匆匆忙忙“说不尽”，正因为想说的话太多才怕说不完，所以“意万重”是想说的话很多很多。 | 意万重 is what fills the poet's mind as he sets out to write home, and 万重 is layer on layer, past counting. The next line says he fears that in his haste he has not said it all: he fears it because he has so much to say. So 意万重 is a great many things to say.
- 信写了一万多张纸，非常非常多 ~literal
- 信非常重 ~literal
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem express?
≈ 对家乡和亲人深深的思念 | 欲作家书意万重 | 复恐匆匆说不尽，行人临发又开封
- 对秋天景色的喜爱和赞美 ~nomood
- 对送信人的不满 ~nomood
?2 “又开封”这个动作，写出了诗人怎样的心理？ | What does reopening the letter show of the poet's mind?
≈ 怕有话没说完，牵挂家人 | 复恐匆匆说不尽 | 行人临发又开封 | 开封，把封好的信打开
- 刚才忘了把信装进信封里去 ~unsaid
- 不想让家人看信 ~opposite
?2 这首诗写思乡，是从哪里写起的？ | Where does the poem start its homesickness?
≈ 从写家书这件小事写起 | 欲作家书意万重 | 行人临发又开封
- 从回家路上的风景写起 ~never
- 从和家人见面写起 ~never

# 山中送别（唐·王维）
山中相送罢，日暮掩柴扉。
春草明年绿，王孙归不归？
注：罢，完了。掩，关上。柴扉，用树枝做的门。王孙，这里指远去的朋友。
?1 诗人送别朋友以后做了什么？ | What does the poet do after the parting?
= 傍晚关上了柴门 | 日暮掩柴扉 | 柴扉，用树枝做的门
- 跟着朋友一起走了 ~unsaid
- 在门口一直坐到天亮 ~unsaid
?1 送别是在什么地方？ | Where is the parting?
= 山中 | 山中相送罢
- 江边 ~changed
- 城门口 ~changed
?1 “春草明年绿”说的是什么时候？ | When is “the spring grass green” said of?
= 明年春天 | 春草明年绿 | 王孙归不归
- 今天傍晚 ~changed
- 去年秋天 ~changed
?2 “王孙归不归？”表达了诗人怎样的感情？ | What feeling is in “will you come back?”
≈ 盼着朋友早日回来 | 王孙归不归 | 春草明年绿 | 王孙，这里指远去的朋友
- 不希望朋友再回来了 ~opposite
- 对朋友很生气 ~nomood
?2 送别以后“掩柴扉”，透露出诗人怎样的心情？ | What does shutting the door reveal of his heart?
≈ 朋友走了，心里有些寂寞 | 日暮掩柴扉 | 山中相送罢
- 很高兴朋友走了，终于可以安静了 ~nomood
- 害怕有人来偷东西 ~unsaid
?2 这首诗的感情是从哪里看出来的？ | Where is the feeling seen?
≈ 从送别后的动作和对明年的问话里 | 春草明年绿，王孙归不归 | 日暮掩柴扉
- 从诗人送别朋友时拉着手放声大哭的样子里 ~unsaid
- 从诗里写的宴会里 ~never

# 劳劳亭（唐·李白）
天下伤心处，劳劳送客亭。
春风知别苦，不遣柳条青。
注：劳劳亭，古代送别的地方。遣，让。古人送别时常折柳相送。
?1 劳劳亭是一个什么样的地方？ | What place is the Laolao pavilion?
= 古人送别的地方 | 劳劳亭，古代送别的地方
- 专门卖柳条给路人的地方 ~unsaid
- 读书的地方 ~unsaid
?1 诗中的春风做了什么？ | What does the spring wind do in the poem?
= 不让柳条变青 | 不遣柳条青 | 遣，让
- 把柳条吹断了 ~unsaid
- 让柳条变得更绿 ~opposite
?1 诗人为什么说劳劳亭是“天下伤心处”？ | Why is it “the saddest place under heaven”?
≈ 人们在这里分别 | 劳劳送客亭 | 劳劳亭，古代送别的地方
- 这里的风景不好看 ~unsaid
- 这里常常有人生病 ~unsaid
?2 这首诗表达了怎样的感情？ | What feeling does the poem express?
≈ 离别的痛苦 | 春风知别苦 | 天下伤心处
- 春天到来的欢喜 ~nomood
- 对风景的赞美 ~nomood
?2 “春风知别苦，不遣柳条青”，诗人这样写，好在哪里？ | What is fine in the wind that “knows the pain of parting”?
≈ 把春风当作人来写，连春风都不忍心看人分别 | 春风知别苦，不遣柳条青 | 古人送别时常折柳相送
- 说明那年春天特别冷，柳树到现在还没有发芽 ~literal
- 说明柳树生病了 ~literal
?2 诗的第一句“天下伤心处”，一开头就写出了什么？ | What does the opening line, “the saddest place under heaven”, set down at once?
≈ 一开头就点出离别的伤心 | 天下伤心处 | 劳劳送客亭
% “天下伤心处”说这里是天下最让人伤心的地方，下一句就说这里是“劳劳送客亭”，是送别客人的亭子。两句连起来，诗一开头就点明了：让人伤心的是离别。 | The opening line calls this the saddest place under heaven, and the next names it the pavilion of seeing guests off. Taken together, the poem says from its first words that what grieves here is parting.
- 一开头就写出亭子里风景的美 ~never
- 一开头就写出春天来了的欢喜 ~opposite

# 望天门山（唐·李白）
天门中断楚江开，碧水东流至此回。
两岸青山相对出，孤帆一片日边来。
注：天门，天门山，在长江两岸，两座山隔江相对，像一道门。楚江，长江流经古代楚国的一段。孤帆，一只船。日边，太阳那边。
?1 “天门中断楚江开”写的是什么景象？ | What sight does the first line paint?
≈ 长江从天门山中间冲开，奔流而过 | 天门中断楚江开 | 天门，天门山，在长江两岸，两座山隔江相对，像一道门
% 注释说天门山是隔江相对的两座山，像一道门。“中断”是从中间断开，“楚江开”是长江把它冲开了：江水从两座山中间奔流过去，好像是江水把一座山劈成了两半。讲成“天上的门打开了”，是只看字面，没有读注释。 | The note says Tianmen is two hills facing each other across the river, like a gate. 中断 is “broken in the middle”, and 楚江开 says the river split it: the water rushes between the two hills, as if it had cut one mountain in two. “A gate in the sky opened” reads only the surface, not the note.
- 天上的一道门突然打开了，江水从天上流下来 ~literal
- 山崩塌了，堵住了江水 ~opposite
?1 “两岸青山相对出”中，青山为什么像是“出”来的？ | Why do the green hills seem to come out?
≈ 诗人坐船前行，两岸的山好像一座座迎面走出来 | 两岸青山相对出 | 孤帆一片日边来
% 山本来不会动。诗人在船上，船顺着江水向前走，两岸的山一座接一座迎面而来，看上去就像从两边“走出来”一样。下一句写“孤帆一片日边来”，说明诗人正是在船上看山。 | Hills do not move. The poet is on a boat going downstream, and the hills on both banks come at him one after another, as if stepping out from either side. The next line, a lone sail coming from the sun, shows he is watching from a boat.
- 山真的在慢慢地移动，一座接着一座地朝着诗人的船走过来 ~literal
- 山是从江水里长出来的 ~literal
?1 诗人是在哪里看天门山的？ | Where does the poet watch the hills from?
≈ 江中行驶的船上 | 孤帆一片日边来 | 两岸青山相对出
% 诗人看到两岸的山“相对出”，迎面而来，只有人在江上行进，才会看到这样的景象；最后一句又写一只船从太阳那边驶来，诗人看的是江上的情景，他正在船上。 | The poet sees the hills on both banks come towards him, which only someone moving on the river would see; the last line has a boat sailing in from the sun. He is watching the river, from a boat.
- 天门山最高的山顶上 ~unsaid
- 家里的窗前 ~unsaid
?2 这首诗写出了天门山怎样的特点？ | What is Tianmen like in the poem?
≈ 雄伟壮丽 | 天门中断楚江开 | 两岸青山相对出
- 小巧秀丽 ~opposite
- 荒凉冷清 ~opposite
?2 “碧水东流至此回”写出了江水怎样的情形？ | What does the second line show of the water?
≈ 江水被山挡住，在这里打着旋转了方向，水势很大 | 碧水东流至此回 | 天门中断楚江开
- 江水一下子干了 ~unsaid
- 江水平平静静，一点也不流动，像一面大镜子一样照着两岸的青山 ~opposite
?2 诗人看到这样的景色，心情怎样？ | How does the poet feel at the sight?
≈ 开阔、愉快 | 孤帆一片日边来 | 两岸青山相对出
% 诗人坐船顺流而下，青山迎面而来，一只船从太阳那边驶来，画面明亮开阔。“孤帆”只是说一只船，诗里没有一句写孤单难过，诗人看到这壮美的江山，心情开阔愉快。 | Sailing downstream, the poet sees hills coming to meet him and a boat sailing in from the sun: a bright, open picture. 孤帆 only means “one sail”, and no line tells of loneliness; seeing such grand scenery, he feels open and glad.
- 孤单，寂寞 ~misread
- 害怕翻船 ~nomood

# 问刘十九（唐·白居易）
绿蚁新醅酒，红泥小火炉。
晚来天欲雪，能饮一杯无？
注：绿蚁，新酿的米酒面上浮着的绿色泡沫。醅，酿。无，吗。
?1 诗人准备了什么来招待朋友？ | What has the poet ready for his friend?
= 新酿的酒和红泥小火炉 | 绿蚁新醅酒 | 红泥小火炉
- 一桌好菜和刚泡好的新茶 ~unsaid
- 新买的书和笔 ~never
?1 这是一个什么样的傍晚？ | What evening is it?
= 天快要下雪了 | 晚来天欲雪 | 问刘十九
- 正下着大雨 ~changed
- 太阳很好，很暖和 ~opposite
?1 诗的最后一句是在做什么？ | What does the last line do?
≈ 邀请朋友来喝一杯 | 能饮一杯无 | 无，吗 | 问刘十九
- 劝朋友不要喝酒 ~opposite
- 问朋友今天喝了几杯酒 ~literal
?2 这首诗表达了诗人对朋友怎样的感情？ | What feeling for the friend is in the poem?
≈ 亲切热情，盼着朋友来 | 能饮一杯无 | 绿蚁新醅酒，红泥小火炉
- 冷淡，其实不太想见朋友 ~opposite
- 生气，责怪朋友 ~nomood
?2 诗中“红泥小火炉”和“天欲雪”放在一起，给人什么感觉？ | What do the stove and the coming snow give together?
≈ 外面寒冷，屋里温暖 | 晚来天欲雪 | 红泥小火炉
- 屋里也很冷 ~opposite
- 火炉太热，让人难受 ~unsaid
?2 这首诗读起来像什么？ | What does the poem read like?
≈ 一张写给朋友的亲切的请帖 | 能饮一杯无 | 问刘十九 | 绿蚁新醅酒，红泥小火炉
- 一封告别的信 ~nomood
- 一篇向朋友说明怎样酿出好酒的文章 ~never

# 出塞（唐·王昌龄）
秦时明月汉时关，万里长征人未还。
但使龙城飞将在，不教胡马度阴山。
注：关，边关。但使，只要。龙城飞将，指汉代名将李广。不教，不让。胡马，敌人的骑兵。度，越过。阴山，北方的山，古时的边防要地。
?1 这首诗写的是哪里的事？ | Where is the poem set?
≈ 边关 | 秦时明月汉时关 | 不教胡马度阴山
% 第一句就写到“关”，注释说是边关；最后一句说不让敌人的骑兵越过阴山，阴山是北方的边防要地。诗里写的是守卫边关的事。 | The first line names 关, which the note calls the frontier pass; the last says enemy horsemen must not cross the Yin Mountains, a northern stronghold. The poem is about guarding the frontier.
- 江南水乡 ~unsaid
- 京城的皇宫 ~unsaid
?1 “万里长征人未还”是什么意思？ | What does the second line mean?
≈ 到万里之外去打仗的人，还没有回来 | 万里长征人未还 | 秦时明月汉时关
% “长征”在这里是走远路去出征，“万里”说路远，“人未还”是人还没有回来。连着上一句的边关看，是说到万里之外守边打仗的人，一直没能回家。讲成红军的长征，是用今天的意思去读古诗。 | 长征 here is setting out on a long campaign, 万里 says how far, and 人未还 that the men have not come back. With the frontier pass of the line before, it says those sent far off to guard the border have never come home. Reading it as the Red Army's Long March reads a modern sense into an old poem.
- 红军长征的人走了一万里，到现在还没有全部回来 ~modern
- 人们走了一万里，回到了家 ~opposite
?1 “不教胡马度阴山”中的“度”是什么意思？ | What does 度 mean?
≈ 越过 | 不教胡马度阴山 | 但使龙城飞将在
% 阴山是北方的边防要地，敌人的骑兵要打进来，先得过这座山；“不教”是不让，只要有名将守着，就不让敌人的马从阴山过来。所以“度”是越过。讲成“温度”“度过时间”，都和马、和山连不起来。 | The Yin Mountains are a northern stronghold, and enemy horsemen must get over them to invade; 不教 is “not let”, so with a great general on guard the horses are not let past the mountains. 度 is “cross”. “Temperature” or “spend time” join with neither horse nor mountain.
- 温度 ~modern
- 度过时间 ~sense
?2 “但使龙城飞将在”表达了诗人怎样的愿望？ | What wish does the third line express?
≈ 盼望有李广那样的良将守卫边疆 | 但使龙城飞将在 | 不教胡马度阴山 | 龙城飞将，指汉代名将李广
- 想自己去当一名守卫边疆的将军 ~unsaid
- 希望打败李广 ~opposite
?2 “人未还”里包含着诗人怎样的感情？ | What feeling is in “the men have not returned”?
≈ 同情长年守边、不能回家的将士 | 万里长征人未还 | 秦时明月汉时关
% 从秦汉到诗人的时候，明月还是那轮明月，边关还是那座边关，守边的人一代代去了万里之外，没能回来。诗人写“人未还”，是在为这些离家的将士难过。 | From Qin and Han to the poet's day the moon and the pass are the same, and generation after generation of soldiers has gone far away and not come back. Writing 人未还, the poet grieves for these men far from home.
- 埋怨出征的人在外面过得太好，一直不肯回家 ~nomood
- 为将士回家而高兴 ~opposite
?2 全诗表达了诗人怎样的感情？ | What feeling does the whole poem express?
≈ 盼望早日平定边患，让将士和百姓过上安宁的日子 | 但使龙城飞将在，不教胡马度阴山 | 万里长征人未还
- 对边塞风景的喜爱，觉得那里的明月和关口又高又美，值得一看再看 ~part
- 对打仗的向往 ~nomood

# 芙蓉楼送辛渐（唐·王昌龄）
寒雨连江夜入吴，平明送客楚山孤。
洛阳亲友如相问，一片冰心在玉壶。
注：芙蓉楼，在今江苏镇江。辛渐，诗人的朋友，要去洛阳。吴，指镇江一带，古时属吴地。平明，天刚亮。客，指辛渐。楚山，镇江一带的山，古时也属楚地。冰心，像冰一样纯洁的心。
?1 “平明送客楚山孤”中的“平明”指什么时候？ | When is 平明?
≈ 天刚亮的时候 | 平明送客楚山孤 | 寒雨连江夜入吴
% 前一句说冷雨在夜里下进吴地，雨下了一夜；接着诗人“送客”，是过了这一夜，第二天清早送朋友上路。“明”是天亮，“平明”就是天刚亮的时候。讲成中午、傍晚，就和前一句的“夜”接不上。 | The line before says the cold rain came into Wu by night and fell all night; then the poet sees his guest off, after that night, early the next day. 明 is daylight, so 平明 is “at first light”. Noon or dusk would not follow on from the night of the line before.
- 中午太阳最高的时候 ~sense
- 傍晚的时候 ~sense
?1 “寒雨连江夜入吴”写出了怎样的景象？ | What sight does the first line paint?
≈ 夜里冷雨下个不停，和江面连成一片 | 寒雨连江夜入吴 | 平明送客楚山孤
% “寒雨”是冷雨，“连江”是雨和江水连在一起，一眼望去分不清，“夜入吴”是夜里下进了吴地。一夜冷雨，满江烟雨，第二天清早诗人就在这样的天气里送朋友。 | 寒雨 is cold rain, 连江 is rain and river merging so one cannot tell them apart, 夜入吴 is that it came into Wu by night. A night of cold rain over the whole river: in such weather the poet sees his friend off next morning.
- 晴朗的夜里，江面很平静，月光照在水上 ~opposite
- 江上下着大雪 ~unsaid
?1 “一片冰心在玉壶”中的“冰心”是什么意思？ | What does 冰心 mean?
≈ 像冰一样纯洁的心 | 一片冰心在玉壶 | 洛阳亲友如相问
% 这是诗人请朋友带给洛阳亲友的话：如果他们问起我，就说我的心像玉壶里的冰。冰和玉都洁白透明，诗人用它们说自己的心干净纯洁，一直没有变。讲成“冰冷的心”，就成了诗人对亲友冷淡，和他托朋友带话的情意不合。 | It is the message the poet sends his family in Luoyang: if they ask about me, say my heart is ice in a jade pot. Ice and jade are clear and white, and with them he says his heart is clean and pure and has not changed. “A cold heart” would make him cool towards his family, at odds with the care of the message.
- 冰冷无情、不近人情的心 ~literal
- 一块冰 ~literal
?2 “楚山孤”中的“孤”，写出了诗人怎样的心情？ | What does 孤 show of the poet's mood?
≈ 送走朋友后的孤单 | 平明送客楚山孤 | 寒雨连江夜入吴
% 山本身无所谓孤单。朋友上路了，诗人一个人对着冷雨中的楚山，觉得山也孤零零的：这是把自己的孤单写到了山上。 | A mountain is not lonely in itself. His friend gone, the poet faces the hills in the cold rain alone and finds them lonely too: he lends them his own loneliness.
- 楚山只有孤零零的一座 ~literal
- 心里很高兴 ~nomood
?2 诗人托朋友给洛阳亲友带去什么话？ | What message does he send to Luoyang?
= 自己的心像玉壶里的冰一样纯洁 | 洛阳亲友如相问，一片冰心在玉壶
- 让洛阳的亲友赶快坐船来江边看他，再带些钱来 ~unsaid
- 让亲友给他寄钱 ~unsaid
?2 这首诗表达了诗人怎样的感情？ | What feeling does the poem express?
≈ 离别的不舍，和坚守纯洁品格的心意 | 平明送客楚山孤 | 一片冰心在玉壶
- 对洛阳亲友的埋怨 ~nomood
- 对江南下雨时江上景色的喜爱，觉得冷雨连江的夜晚很美 ~part

# 江雪（唐·柳宗元）
千山鸟飞绝，万径人踪灭。
孤舟蓑笠翁，独钓寒江雪。
注：绝，没有了。径，小路。踪，脚印。翁，老人。
?1 诗中写的是什么季节？ | What season does the poem picture?
= 冬天 | 独钓寒江雪 | 江雪
- 春天 ~changed
- 秋天 ~changed
?1 “千山鸟飞绝，万径人踪灭”是什么意思？ | What do the first two lines mean?
= 所有的山上都不见鸟飞，所有的小路上都没有人的脚印 | 千山鸟飞绝，万径人踪灭 | 绝，没有了 | 踪，脚印
- 千座山上的鸟都飞走去找人了 ~misread
- 山上的鸟正在一千只一千只地飞 ~literal
?1 江上的老人在做什么？ | What is the old man on the river doing?
= 一个人坐在小船上钓鱼 | 孤舟蓑笠翁，独钓寒江雪
- 划着船去看朋友 ~unsaid
- 在船上睡觉 ~unsaid
?2 诗中的画面给人什么感觉？ | What feeling does the scene give?
≈ 寂静、冷清 | 千山鸟飞绝，万径人踪灭 | 独钓寒江雪
- 热闹、欢快 ~nomood
- 着急、害怕 ~nomood
?2 诗人先写“千山”“万径”，再写一个“孤舟”，有什么作用？ | Why set "a thousand hills, ten thousand paths" before one lone boat?
≈ 用广大空寂的天地衬托出老人的孤独 | 千山鸟飞绝，万径人踪灭 | 孤舟蓑笠翁
% 天地这样大，却连一只鸟、一个脚印都没有，只剩一条小船、一个老人。大和小放在一起，越显出老人的孤单。 | So vast a world without a bird or a footprint, and only one small boat and one old man: set large against small, his loneliness shows the more.
- 说明江上的船很多 ~opposite
- 说明老人喜欢爬山 ~unsaid
?2 读这首诗，眼前会出现怎样的画面？ | What picture does the poem bring to mind?
≈ 大雪覆盖的山和江上，一位老人独自坐在小船上钓鱼 | 孤舟蓑笠翁，独钓寒江雪 | 千山鸟飞绝
- 江边很多人一起在雪地里堆雪人 ~never
- 春天的江边，老人坐在花丛中钓鱼 ~never

# 寻隐者不遇（唐·贾岛）
松下问童子，言师采药去。
只在此山中，云深不知处。
注：隐者，住在山里、不愿出来做官的人。言，说。
?1 诗人去山里做什么？ | Why did the poet go into the hills?
= 去找一位隐者 | 寻隐者不遇
- 去采药 ~misread
- 去看松树 ~unsaid
?1 诗人在哪里问童子？ | Where did the poet ask the boy?
= 松树下 | 松下问童子
- 山顶上 ~unsaid
- 屋子里 ~unsaid
?1 隐者到哪里去了？ | Where had the hermit gone?
= 到山里采药去了 | 言师采药去 | 只在此山中
- 下山回家了 ~opposite
- 去城里看病了 ~unsaid
?2 诗题中的“不遇”是什么意思？ | What does 不遇 in the title mean?
≈ 没有见到要找的人 | 寻隐者不遇 | 云深不知处
- 不认识路 ~unsaid
- 不喜欢山里 ~unsaid
?2 “云深不知处”写出了什么？ | What does "deep in clouds, where none can tell" show?
≈ 山高云深，隐者的去处找不到 | 只在此山中，云深不知处
% 童子只知道师父在这座山里，可山上云雾很厚，具体在哪儿谁也说不清，所以诗人找不到他。 | The boy knows only that his master is on this hill; with the clouds so thick no one can say where, so the poet cannot find him.
- 云彩不知道自己在哪儿 ~literal
- 天马上要下雨了 ~unsaid
?2 诗人没见到隐者，心情怎样？ | How does the poet feel at missing the hermit?
≈ 有些失望，也对隐者更加敬慕 | 寻隐者不遇 | 云深不知处 | 只在此山中
- 非常生气 ~nomood
- 十分高兴 ~nomood

# 池上（唐·白居易）
小娃撑小艇，偷采白莲回。
不解藏踪迹，浮萍一道开。
注：小娃，小孩子。艇，小船。不解，不懂得。踪迹，留下的痕迹。浮萍，浮在水面上的小草。
?1 小娃去做什么了？ | What did the child go to do?
= 偷偷去采白莲 | 偷采白莲回
- 去池里抓鱼 ~unsaid
- 去池边洗衣服 ~unsaid
?1 “不解藏踪迹”是什么意思？ | What does 不解藏踪迹 mean?
= 不懂得把自己留下的痕迹藏起来 | 不解藏踪迹 | 不解，不懂得
- 不会把白莲藏起来 ~misread
- 很会藏自己 ~opposite
?1 诗中的“一道开”说的是什么？ | What does "parts in a line" refer to?
= 小船划过，水面的浮萍分开了一条路 | 浮萍一道开 | 小娃撑小艇
- 白莲花一朵一朵开了 ~misread
- 池上有一道门开了 ~literal
?2 这首诗写出了小娃怎样的特点？ | What is the child like?
≈ 天真、调皮 | 偷采白莲回 | 不解藏踪迹
- 胆小、害怕 ~opposite
- 认真、稳重 ~opposite
?2 “偷采”一词好在哪里？ | What is good about 偷采?
≈ 写出了小娃想悄悄行动，又显得调皮可爱 | 偷采白莲回 | 不解藏踪迹
- 说明小娃是坏孩子 ~nomood
- 说明白莲很贵 ~unsaid
?2 读这首诗，你会想到怎样的画面？ | What picture comes to mind?
≈ 小孩撑着小船采了白莲回来，船后浮萍分开一条水路 | 小娃撑小艇，偷采白莲回 | 浮萍一道开
- 大人们在池边一起钓鱼 ~never
- 冬天的池塘结了冰 ~never

# 宿新市徐公店（宋·杨万里）
篱落疏疏一径深，树头新绿未成阴。
儿童急走追黄蝶，飞入菜花无处寻。
注：疏疏，稀稀的。新绿，新长出来的绿叶。
?1 诗中写的是什么季节？ | What season is it?
≈ 春天 | 树头新绿未成阴 | 飞入菜花无处寻
- 冬天 ~changed
- 秋天 ~changed
?1 孩子们在做什么？ | What are the children doing?
= 快跑着追黄色的蝴蝶 | 儿童急走追黄蝶
- 在菜地里拔草 ~unsaid
- 在树下乘凉 ~opposite
?1 孩子们为什么找不到蝴蝶了？ | Why can the children not find the butterfly?
≈ 黄蝴蝶飞进了黄色的菜花里，分不出来 | 追黄蝶，飞入菜花无处寻
% 菜花是黄的，蝴蝶也是黄的，蝴蝶飞进菜花中间，颜色一样，就看不出来了。 | The flowers are yellow and so is the butterfly; once among them it matches their colour and cannot be seen.
- 蝴蝶飞到天上去了 ~unsaid
- 菜花把蝴蝶吃了 ~literal
?2 “急走”写出了孩子们怎样的样子？ | What does "running fast" show?
≈ 活泼、着急想抓住蝴蝶 | 儿童急走追黄蝶
% “急走”是快跑，孩子们一看见黄蝶就快跑着去追，可见他们活泼，又很想把蝴蝶抓到手。 | 急走 is running fast: the children dash after the butterfly as soon as they see it, lively and eager to catch it.
- 很害怕，在逃跑 ~nomood
- 走路慢吞吞的 ~opposite
?2 前两句写了什么？ | What do the first two lines describe?
= 稀稀的篱落、一条小路和刚长出新叶的树 | 篱落疏疏一径深，树头新绿未成阴
- 孩子们追蝴蝶 ~part
- 一大片黄色的菜花 ~part
?2 这首诗描绘了一幅怎样的画面？ | What scene does the poem paint?
≈ 春天的乡村里，孩子们追着蝴蝶跑进菜花地 | 儿童急走追黄蝶，飞入菜花无处寻 | 树头新绿未成阴
- 雪后的乡村，孩子们在打雪仗 ~never
- 热闹的城里，孩子们在逛街 ~never

# 枫桥夜泊（唐·张继）
月落乌啼霜满天，江枫渔火对愁眠。
姑苏城外寒山寺，夜半钟声到客船。
注：泊，停船。乌，乌鸦。渔火，渔船上的灯火。姑苏，苏州。客船，诗人坐的船。
?1 诗人在什么地方过夜？ | Where does the poet spend the night?
= 停在枫桥边的船上 | 枫桥夜泊 | 夜半钟声到客船
- 寒山寺里 ~misread
- 苏州城里的店里 ~unsaid
?1 诗中写了哪些声音？ | What sounds does the poem name?
= 乌鸦的叫声和寺里的钟声 | 月落乌啼霜满天 | 夜半钟声到客船
- 小鸟的歌声和流水声 ~unsaid
- 船上人们的说笑声 ~unsaid
?1 钟声是什么时候传到船上的？ | When does the bell reach the boat?
= 半夜 | 夜半钟声到客船
- 早上 ~changed
- 中午 ~changed
?2 诗中的“愁”字表达了诗人怎样的心情？ | What mood does 愁 express?
≈ 孤单、忧愁，睡不着觉 | 江枫渔火对愁眠 | 夜半钟声到客船
- 快乐、轻松 ~nomood
- 骄傲、得意 ~nomood
?2 “夜半钟声到客船”有什么作用？ | What does the midnight bell add?
≈ 用钟声衬托夜的安静，也让人更觉孤单 | 夜半钟声到客船 | 对愁眠
- 说明寺里很热闹 ~opposite
- 告诉诗人该起床了 ~unsaid
?2 第一句写了哪些景物？ | What sights does the first line give?
= 落下的月亮、啼叫的乌鸦和满天的霜 | 月落乌啼霜满天
- 江边的枫树和渔火 ~part
- 寒山寺 ~part

# 夜宿山寺（唐·李白）
危楼高百尺，手可摘星辰。
不敢高声语，恐惊天上人。
注：危楼，很高的楼。百尺，形容很高。星辰，星星。恐，怕。
?1 诗人晚上住在哪里？ | Where does the poet stay the night?
= 山上的寺里 | 夜宿山寺
- 江边的船上 ~unsaid
- 城里的家中 ~unsaid
?1 “手可摘星辰”是什么意思？ | What does "the hand could pluck the stars" mean?
≈ 楼太高了，好像伸手就能摘到星星 | 危楼高百尺，手可摘星辰
% 人不可能真的摘到星星。前半句说楼有“百尺”高，后半句说伸手能摘星，是用夸张说楼高得好像挨着天。 | No one can really pick stars. The first half says the tower is a hundred feet tall, so the plucking is an overstatement that it seems to touch the sky.
- 诗人真的摘下了星星 ~literal
- 诗人在楼上画星星 ~unsaid
?1 诗人为什么不敢大声说话？ | Why does the poet not dare speak loud?
= 怕惊动天上的人 | 不敢高声语，恐惊天上人 | 恐，怕
- 怕吵醒寺里的人 ~unsaid
- 嗓子哑了 ~unsaid
?2 这首诗主要写出了山寺的什么特点？ | What feature of the temple does the poem stress?
≈ 楼非常高 | 危楼高百尺 | 手可摘星辰 | 恐惊天上人
- 寺里人很多 ~unsaid
- 寺很旧 ~unsaid
?2 “不敢高声语，恐惊天上人”有什么好处？ | What is gained by the last two lines?
≈ 用想象写出楼高得挨近天，又写出夜里的安静 | 不敢高声语，恐惊天上人
% 怕说话声被“天上人”听见，说明楼离天很近；不敢高声，也让人感到四周非常安静。 | Fearing those in heaven might hear shows the tower is near the sky; not daring to raise one's voice also makes the night feel very still.
- 说明诗人很胆小 ~literal
- 说明天上真的住着人 ~literal
?2 读这首诗，你会感到诗人怎样的心情？ | What feeling does the poem give?
≈ 惊奇、新鲜 | 手可摘星辰 | 恐惊天上人
- 难过、伤心 ~nomood
- 着急、生气 ~nomood

# 梅花（宋·王安石）
墙角数枝梅，凌寒独自开。
遥知不是雪，为有暗香来。
注：凌寒，冒着寒冷。遥，远远地。暗香，淡淡的香气。
?1 梅花开在什么地方？ | Where do the plum flowers bloom?
= 墙角 | 墙角数枝梅
- 山顶 ~unsaid
- 河边 ~unsaid
?1 梅花在什么时候开放？ | When do they bloom?
= 寒冷的冬天 | 凌寒独自开 | 凌寒，冒着寒冷
- 温暖的春天 ~changed
- 炎热的夏天 ~changed
?1 诗人远远地怎么知道那不是雪？ | How does the poet know from afar it is not snow?
= 闻到了淡淡的香气 | 遥知不是雪，为有暗香来 | 暗香，淡淡的香气
- 看见雪已经化了 ~unsaid
- 别人告诉他的 ~unsaid
?2 诗人为什么拿梅花和雪相比？ | Why compare the plum to snow?
≈ 梅花像雪一样洁白 | 遥知不是雪 | 墙角数枝梅
% 远远看去分不出是梅还是雪，可见梅花和雪一样白；要靠香气才分得出来。 | From afar one cannot tell plum from snow, so the flowers are as white as snow; only the scent tells them apart.
- 梅花和雪一样冷 ~literal
- 梅花被雪盖住了 ~unsaid
?2 “凌寒独自开”写出了梅花怎样的品格？ | What character does "blooming alone against the cold" give the plum?
≈ 不怕寒冷，坚强 | 凌寒独自开 | 凌寒，冒着寒冷
- 怕冷，躲在墙角 ~opposite
- 喜欢热闹 ~opposite
?2 这首诗表达了诗人对梅花怎样的感情？ | How does the poet feel toward the plum?
≈ 喜爱和赞美 | 凌寒独自开 | 为有暗香来
- 讨厌 ~nomood
- 同情 ~nomood

# 竹石（清·郑燮）
咬定青山不放松，立根原在破岩中。
千磨万击还坚劲，任尔东西南北风。
注：咬定，紧紧咬住。破岩，裂开的山石。坚劲，坚强有力。任，随便。尔，你。
?1 竹子长在什么地方？ | Where does the bamboo grow?
= 裂开的山石中 | 立根原在破岩中 | 破岩，裂开的山石
- 肥沃的田里 ~unsaid
- 河水里 ~unsaid
?1 “咬定青山不放松”写的是竹子的什么？ | What part of the bamboo does the first line show?
≈ 竹子的根紧紧扎在山石里 | 咬定青山不放松，立根原在破岩中 | 咬定，紧紧咬住
- 竹子用嘴咬着山 ~literal
- 竹子的叶子很绿 ~unsaid
?1 “任尔东西南北风”是什么意思？ | What does the last line mean?
= 随便你从哪个方向刮来的风 | 任尔东西南北风 | 任，随便 | 尔，你
- 竹子想往四面八方走 ~misread
- 只有东风才能吹动竹子 ~unsaid
?2 诗人借竹子赞美了什么？ | What does the poet praise through the bamboo?
≈ 坚定、不怕困难的品格 | 千磨万击还坚劲 | 咬定青山不放松
- 竹子长得快 ~unsaid
- 竹子很好看 ~unsaid
?2 “千磨万击”说明了什么？ | What does "a thousand grindings, ten thousand blows" show?
≈ 竹子经受了很多很多的磨难 | 千磨万击还坚劲
% “千”和“万”不是真数，是说磨难非常多；就是这样，竹子还是坚强有力。 | 千 and 万 are not counts but mean very many; even so, the bamboo stays firm.
- 竹子被打了一千次 ~literal
- 竹子很容易被打倒 ~opposite
?2 读这首诗，你感受到怎样的心情？ | What mood does the poem carry?
≈ 坚定、有力量 | 千磨万击还坚劲，任尔东西南北风
% 竹子经受了千万次磨打还是坚强有力，随便哪里来的风也不怕，读起来让人感到坚定有力。 | Through countless blows the bamboo stays firm and fears wind from any side; the lines read firm and strong.
- 害怕、发抖 ~nomood
- 伤心、失望 ~nomood

# 游子吟（唐·孟郊）
慈母手中线，游子身上衣。
临行密密缝，意恐迟迟归。
谁言寸草心，报得三春晖。
注：游子，离家远行的人。临行，快要出发时。意恐，心里担心。寸草心，小草的心。三春晖，春天的阳光。
?1 母亲在做什么？ | What is the mother doing?
= 为快出远门的孩子缝衣服 | 临行密密缝 | 慈母手中线，游子身上衣
- 在洗衣服 ~unsaid
- 在织布卖钱 ~unsaid
?1 母亲为什么缝得“密密”的？ | Why does she sew so close?
= 担心孩子很久才能回来 | 临行密密缝，意恐迟迟归 | 意恐，心里担心
- 线太多了用不完 ~unsaid
- 想让衣服更好看 ~unsaid
?1 诗中的“三春晖”比的是什么？ | What does 三春晖 stand for?
≈ 母亲的爱 | 谁言寸草心，报得三春晖 | 慈母手中线
- 春天的天气 ~literal
- 三个春天 ~literal
?2 “谁言寸草心，报得三春晖”表达了什么？ | What do the last two lines express?
≈ 儿女难以报答母亲深厚的爱 | 谁言寸草心，报得三春晖 | 意恐迟迟归
% 小草那么小，春天的阳光却那么大，小草怎么也报答不了阳光；这是说儿女的心意报答不完母亲的爱。 | A blade of grass is tiny and spring sunshine vast; the grass can never repay it, as children can never repay a mother's love.
- 小草不需要阳光 ~literal
- 儿女很容易报答母亲 ~opposite
?2 这首诗表达了怎样的感情？ | What feeling does the poem express?
≈ 对母亲的感激和爱 | 慈母手中线 | 报得三春晖
- 对远行的兴奋 ~nomood
- 对母亲的不满 ~nomood
?2 前四句写了什么事？ | What do the first four lines tell?
= 母亲在孩子出门前一针一线地缝衣服 | 慈母手中线，游子身上衣 | 临行密密缝，意恐迟迟归
- 小草报答阳光 ~part
- 孩子回到了家 ~unsaid

# 小池（宋·杨万里）
泉眼无声惜细流，树阴照水爱晴柔。
小荷才露尖尖角，早有蜻蜓立上头。
注：泉眼，泉水流出来的小洞。惜，爱惜。晴柔，晴天里柔和的风光。
?1 诗中写的是什么季节？ | What season is it?
≈ 初夏 | 小荷才露尖尖角 | 树阴照水
- 冬天 ~changed
- 深秋 ~changed
?1 “小荷才露尖尖角”写的是什么？ | What does "the little lotus just shows its sharp tip" show?
= 荷叶刚刚从水里露出尖尖的一角 | 小荷才露尖尖角
- 荷花开得正好 ~opposite
- 小荷长出了牛角 ~literal
?1 泉水是怎样流的？ | How does the spring flow?
= 没有声音，细细地流 | 泉眼无声惜细流
- 哗哗地大声流着 ~opposite
- 泉水不流了 ~unsaid
?2 诗中“惜”“爱”两个字写出了什么？ | What do 惜 and 爱 give the scene?
≈ 把泉眼和树阴写得像人一样有感情 | 泉眼无声惜细流，树阴照水爱晴柔 | 惜，爱惜
% 泉眼和树阴本来不会爱惜什么，诗人却说泉眼“惜”细流、树阴“爱”晴柔，好像它们也懂得珍爱这片美景。 | A spring and a tree's shade cannot cherish anything, yet the poet says they do, as if they too loved the scene.
- 说明泉眼很小气 ~literal
- 说明诗人不喜欢小池 ~nomood
?2 最后一句写蜻蜓，有什么作用？ | Why end on the dragonfly?
≈ 让安静的小池有了生气，显得更有趣 | 早有蜻蜓立上头
% 前三句写的泉水、树阴、小荷都是静的，最后一只蜻蜓停在荷叶尖上，静中有了动，小池就活了起来。 | Spring, shade and lotus in the first three lines are all still; a dragonfly alighting on the tip brings movement and life to the pond.
- 说明小池里蜻蜓太多 ~unsaid
- 说明蜻蜓把荷叶压坏了 ~unsaid
?2 读这首诗，你会想到怎样的画面？ | What picture comes to mind?
≈ 安静的小池边，刚露出水的荷叶尖上停着一只蜻蜓 | 小荷才露尖尖角，早有蜻蜓立上头
% 荷叶刚露出尖尖的一角，蜻蜓就停在了上头，把这两句连起来，就是一幅小池边的画。 | The leaf has just shown its tip and a dragonfly already stands on it: together the lines make a small picture by the pond.
- 大雨中，荷叶被打得东倒西歪 ~never
- 孩子们在池里游泳 ~never
`;

/** EXPOSITORY_5 are the expository texts of reading-5-expository: their points, and the methods by which they explain. */
export const EXPOSITORY_5 = `
# 蜂鸟
蜂鸟是世界上最小的鸟。最小的蜂鸟只有五厘米长，体重不到两克，和一只大蜜蜂差不多。
蜂鸟的翅膀扇得非常快，每秒钟能扇五十次以上，快得人眼都看不清，只能听到“嗡嗡”的声音，它的名字就是这么来的。蜂鸟还是唯一能向后飞的鸟，它能像直升机一样停在空中，把长长的嘴伸进花里吸花蜜。
蜂鸟吃得很多。它每天吃下的花蜜，比它自己的体重还要多。因为它飞得太费力气了，必须不停地吃东西。
?1 第一段主要说明了蜂鸟的什么特点？ | What point does the first paragraph make?
≈ 非常小 | 蜂鸟是世界上最小的鸟 | 最小的蜂鸟只有五厘米长，体重不到两克
- 飞得很快 ~elsewhere
- 吃得很多 ~elsewhere
?1 蜂鸟为什么叫“蜂鸟”？ | Why is it called the bee bird?
= 翅膀扇得快，发出“嗡嗡”的声音 | 只能听到“嗡嗡”的声音，它的名字就是这么来的 | 蜂鸟的翅膀扇得非常快
- 它爱吃蜂蜜，常常和蜜蜂一起飞来飞去，住在一块儿 ~unsaid
- 它住在蜂窝里 ~unsaid
?1 蜂鸟为什么必须不停地吃东西？ | Why must it keep eating?
= 飞得太费力气 | 因为它飞得太费力气了，必须不停地吃东西
- 花蜜一点也不甜 ~unsaid
- 它的嘴很长 ~other
?2 “最小的蜂鸟只有五厘米长，体重不到两克”，用了什么说明方法？ | What method explains “only five centimetres and under two grams”?
≈ 列数字 | 最小的蜂鸟只有五厘米长，体重不到两克
% “最小的蜂鸟只有五厘米长，体重不到两克”用确切的数字来说明，这种说明方法叫列数字。 | “最小的蜂鸟只有五厘米长，体重不到两克” gives exact figures: that method is giving figures.
- 打比方 ~nolikening
- 下定义 ~nodefine
?2 “和一只大蜜蜂差不多”，用了什么说明方法？ | What method is “about the size of a big bee”?
≈ 作比较 | 和一只大蜜蜂差不多
% “和一只大蜜蜂差不多”拿两样东西放在一起比，这种说明方法叫作比较。 | “和一只大蜜蜂差不多” sets two things side by side: that method is comparison.
- 举例子 ~noexample
- 分类别 ~nokinds
?2 “它能像直升机一样停在空中”，用了什么说明方法？ | What method is “hangs in the air like a helicopter”?
≈ 打比方 | 它能像直升机一样停在空中
% “它能像直升机一样停在空中”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “它能像直升机一样停在空中” likens the thing explained to something familiar: that method is analogy.
- 列数字 ~nonumber
- 分类别 ~nokinds

# 珊瑚
很多人以为珊瑚是一种石头，或者是一种植物，其实，我们看到的珊瑚，是由许许多多叫珊瑚虫的小动物造出来的。
珊瑚虫只有米粒那么大，它们一群一群地生活在温暖的浅海里。每个珊瑚虫都会分泌出一种石灰质的东西，把自己包起来。老的珊瑚虫死了，新的又在上面长出来，一代一代地堆积，就形成了各种形状的珊瑚，有的像鹿角，有的像蘑菇，有的像人的脑子。
珊瑚长得很慢，一年只能长几毫米到几厘米。大片的珊瑚连在一起，叫作珊瑚礁。澳大利亚东边的大堡礁，长两千多公里，是世界上最大的珊瑚礁。
?1 这篇短文主要说明了什么？ | What does the text chiefly explain?
≈ 珊瑚是珊瑚虫造出来的，以及它是怎样形成的 | 我们看到的珊瑚，是由许许多多叫珊瑚虫的小动物造出来的 | 一代一代地堆积，就形成了各种形状的珊瑚
- 珊瑚是一种好看的石头，是海浪把石头冲成这样的 ~opposite
- 大堡礁在澳大利亚 ~narrow
?1 珊瑚虫生活在哪里？ | Where do coral polyps live?
= 温暖的浅海里 | 它们一群一群地生活在温暖的浅海里
- 寒冷的深海里 ~opposite
- 河流和湖泊里 ~unsaid
?1 珊瑚是怎样一代一代堆积起来的？ | How does coral build up?
= 老的珊瑚虫死了，新的又在上面长出来 | 老的珊瑚虫死了，新的又在上面长出来
- 海浪一年又一年地把海底的石头冲过来，一块块堆在一起 ~unsaid
- 人们把珊瑚种在海里 ~unsaid
?2 “珊瑚虫只有米粒那么大”，用了什么说明方法？ | What method is “as big as a grain of rice”?
≈ 作比较 | 珊瑚虫只有米粒那么大
% “珊瑚虫只有米粒那么大”拿两样东西放在一起比，这种说明方法叫作比较。 | “珊瑚虫只有米粒那么大” sets two things side by side: that method is comparison.
- 列数字 ~nonumber
- 下定义 ~nodefine
?2 “有的像鹿角，有的像蘑菇，有的像人的脑子”，用了什么说明方法？ | What method is “some like antlers, some like mushrooms”?
≈ 打比方 | 有的像鹿角，有的像蘑菇，有的像人的脑子
% “有的像鹿角，有的像蘑菇，有的像人的脑子”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “有的像鹿角，有的像蘑菇，有的像人的脑子” likens the thing explained to something familiar: that method is analogy.
- 列数字 ~nonumber
- 下定义 ~nodefine
?2 “大片的珊瑚连在一起，叫作珊瑚礁”，用了什么说明方法？ | What method is “joined coral is called a reef”?
≈ 下定义 | 大片的珊瑚连在一起，叫作珊瑚礁
% “大片的珊瑚连在一起，叫作珊瑚礁”用简明的话说清楚它是什么，这种说明方法叫下定义。 | “大片的珊瑚连在一起，叫作珊瑚礁” says plainly what the thing is: that method is defining.
- 打比方 ~nolikening
- 举例子 ~noexample

# 竹子的用处
竹子的用处很多，可以分成几类来说。
第一类是吃的。春天刚从土里冒出来的竹笋，又嫩又鲜，是一道好菜。第二类是用的。竹子可以编成篮子、席子、扇子，还可以做成筷子、竹椅。第三类是建房子的。在南方一些地方，人们用竹子搭房子，又结实又凉快。
竹子长得特别快。有一种毛竹，在雨季里一天能长高一米左右，几十天就能长到二十多米高。比起要长几十年的松树，竹子真是快多了。
?1 第二段主要说明了竹子的什么？ | What does the second paragraph explain?
≈ 竹子的几类用处 | 竹子的用处很多，可以分成几类来说 | 第一类是吃的 | 第二类是用的 | 第三类是建房子的
- 竹子长得特别快 ~elsewhere
- 竹笋又嫩又鲜 ~narrow
?1 文中说，南方一些地方的人用竹子搭房子，有什么好处？ | What is good about bamboo houses?
= 又结实又凉快 | 人们用竹子搭房子，又结实又凉快
- 又便宜又好看 ~changed
- 一天就能搭好 ~unsaid
?1 毛竹在雨季里长得有多快？ | How fast does mao bamboo grow in the rains?
= 一天能长高一米左右 | 在雨季里一天能长高一米左右
- 一年能长高一米 ~changed
- 一天能长高二十多米 ~figure
?2 “第一类是吃的……第二类是用的……第三类是建房子的”，用了什么说明方法？ | What method sorts the uses into first, second and third?
≈ 分类别 | 第一类是吃的
% “第一类是吃的”把事物分成几类，一类一类地说明，这种说明方法叫分类别。 | “第一类是吃的” sorts things into kinds and explains them kind by kind: that method is classifying.
- 打比方 ~nolikening
- 作比较 ~nocompare
?2 “比起要长几十年的松树，竹子真是快多了”，用了什么说明方法？ | What method sets bamboo beside the pine?
≈ 作比较 | 比起要长几十年的松树，竹子真是快多了
% “比起要长几十年的松树，竹子真是快多了”拿两样东西放在一起比，这种说明方法叫作比较。 | “比起要长几十年的松树，竹子真是快多了” sets two things side by side: that method is comparison.
- 举例子 ~noexample
- 下定义 ~nodefine
?2 “竹子可以编成篮子、席子、扇子”，用了什么说明方法？ | What method names baskets, mats and fans?
≈ 举例子 | 竹子可以编成篮子、席子、扇子
% “竹子可以编成篮子、席子、扇子”举出具体的事物来说明，这种说明方法叫举例子。 | “竹子可以编成篮子、席子、扇子” gives real examples: that method is giving examples.
- 列数字 ~nonumber
- 打比方 ~nolikening

# 冰川
冰川是在寒冷的高山和两极地区，由多年积雪变成的、能够缓慢流动的巨大冰体。
冰川看起来一动不动，其实它一直在流动，只是流得很慢，有的一天只移动几厘米，像一条凝固的大河在悄悄地往下走。
冰川是地球上最大的淡水库。地球上的淡水，有三分之二以上都存在冰川里。我国西部的高山上也有很多冰川，长江、黄河的源头，就有冰川的融水。
可是，这些年地球变暖，很多冰川正在变小。保护冰川，就是保护我们的水。
?1 冰川是由什么变成的？ | What is a glacier made from?
= 多年的积雪 | 由多年积雪变成的
- 海水结成的冰 ~unsaid
- 雨水 ~unsaid
?1 第三段主要说明了冰川的什么？ | What does the third paragraph explain?
= 冰川是地球上最大的淡水库 | 冰川是地球上最大的淡水库
- 冰川流动得很慢，一天只走几厘米 ~elsewhere
- 冰川正在变小 ~elsewhere
?1 很多冰川为什么正在变小？ | Why are many glaciers shrinking?
= 地球变暖 | 这些年地球变暖，很多冰川正在变小
- 人们把冰拿去用了 ~unsaid
- 冰川流到了海里 ~unsaid
?2 第一句“冰川是……巨大冰体”，用了什么说明方法？ | What method is the first sentence?
≈ 下定义 | 能够缓慢流动的巨大冰体
% “能够缓慢流动的巨大冰体”用简明的话说清楚它是什么，这种说明方法叫下定义。 | “能够缓慢流动的巨大冰体” says plainly what the thing is: that method is defining.
- 打比方 ~nolikening
- 列数字 ~nonumber
?2 “像一条凝固的大河在悄悄地往下走”，用了什么说明方法？ | What method is “like a frozen river creeping down”?
≈ 打比方 | 像一条凝固的大河在悄悄地往下走
% “像一条凝固的大河在悄悄地往下走”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “像一条凝固的大河在悄悄地往下走” likens the thing explained to something familiar: that method is analogy.
- 作比较 ~nocompare
- 分类别 ~nokinds
?2 “地球上的淡水，有三分之二以上都存在冰川里”，用了什么说明方法？ | What method is “over two thirds of fresh water”?
≈ 列数字 | 有三分之二以上都存在冰川里
% “有三分之二以上都存在冰川里”用确切的数字来说明，这种说明方法叫列数字。 | “有三分之二以上都存在冰川里” gives exact figures: that method is giving figures.
- 举例子 ~noexample
- 下定义 ~nodefine

# 种子怎样去旅行
植物不会走路，可是它们的种子会想办法去很远的地方安家。
有的种子靠风。蒲公英的种子带着一把把白色的小伞，风一吹，就飘到了远方。有的种子靠动物。苍耳的种子身上长满了小钩，挂在动物的毛上，被带到别的地方。有的种子靠水。椰子掉进海里，能在水上漂流几千公里，漂到别的海岛上发芽。还有的种子靠自己。豆荚晒干以后，“啪”的一声裂开，把种子弹出去。
种子去旅行，是为了找到更好的地方生长，不和妈妈抢阳光和水分。
?1 这篇短文主要说明了什么？ | What does the text chiefly explain?
≈ 种子靠风、动物、水和自己去远处安家 | 有的种子靠风 | 有的种子靠动物 | 有的种子靠水 | 还有的种子靠自己 | 去很远的地方安家
- 蒲公英的种子长着一把把小伞，风一吹就能飞到很远的地方 ~narrow
- 植物都会走路 ~opposite
?1 苍耳的种子是怎样旅行的？ | How does the cocklebur travel?
= 挂在动物的毛上被带走 | 挂在动物的毛上，被带到别的地方
- 被风吹起来带到远处去 ~other
- 在水上漂流 ~other
?1 种子为什么要去旅行？ | Why do seeds travel?
= 为了找到更好的地方生长 | 种子去旅行，是为了找到更好的地方生长
- 为了看看远方各地的风景 ~unsaid
- 因为妈妈不要它们了 ~unsaid
?2 “有的种子靠风……有的种子靠动物……有的种子靠水……还有的种子靠自己”，用了什么说明方法？ | What method lists wind, animals, water and themselves?
≈ 分类别 | 还有的种子靠自己
% “还有的种子靠自己”把事物分成几类，一类一类地说明，这种说明方法叫分类别。 | “还有的种子靠自己” sorts things into kinds and explains them kind by kind: that method is classifying.
- 列数字 ~nonumber
- 下定义 ~nodefine
?2 写蒲公英、苍耳、椰子和豆荚，用了什么说明方法？ | What method are the dandelion, cocklebur, coconut and pod?
≈ 举例子 | 蒲公英的种子带着一把把白色的小伞
% “蒲公英的种子带着一把把白色的小伞”举出具体的事物来说明，这种说明方法叫举例子。 | “蒲公英的种子带着一把把白色的小伞” gives real examples: that method is giving examples.
- 作比较 ~nocompare
- 下定义 ~nodefine
?2 “能在水上漂流几千公里”，用了什么说明方法？ | What method is “drifting thousands of kilometres”?
≈ 列数字 | 能在水上漂流几千公里
% “能在水上漂流几千公里”用确切的数字来说明，这种说明方法叫列数字。 | “能在水上漂流几千公里” gives exact figures: that method is giving figures.
- 打比方 ~nolikening
- 分类别 ~nokinds

# 骆驼的驼峰
很多人以为骆驼的驼峰里装的是水，其实，驼峰里装的是脂肪。
一个大驼峰里的脂肪，可以有四十多千克。在沙漠里找不到吃的时候，骆驼就靠驼峰里的脂肪过日子，驼峰就会慢慢变小、变软，甚至倒向一边。等骆驼吃饱了，驼峰又会重新鼓起来。
驼峰就像一个随身带着的“粮仓”。有了它，骆驼可以好多天不吃东西，在沙漠里走很远的路。
骆驼有两种，背上有一个驼峰的叫单峰驼，有两个驼峰的叫双峰驼。
?1 驼峰里装的是什么？ | What is in the hump?
= 脂肪 | 驼峰里装的是脂肪
- 水 ~opposite
- 空气 ~unsaid
?1 骆驼找不到吃的时候，驼峰会怎样？ | What happens to the hump when food runs out?
= 慢慢变小、变软，甚至倒向一边 | 驼峰就会慢慢变小、变软，甚至倒向一边
- 越来越大，越来越硬，最后高高地鼓起来 ~opposite
- 一点也不变 ~opposite
?1 骆驼分哪两种？ | What are the two kinds of camel?
= 单峰驼和双峰驼 | 背上有一个驼峰的叫单峰驼，有两个驼峰的叫双峰驼 | 骆驼有两种
- 大骆驼和小骆驼 ~unsaid
- 沙漠骆驼和草原骆驼 ~unsaid
?2 “驼峰就像一个随身带着的‘粮仓’”，用了什么说明方法？ | What method is “a granary it carries with it”?
≈ 打比方 | 驼峰就像一个随身带着的“粮仓”
% “驼峰就像一个随身带着的‘粮仓’”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “驼峰就像一个随身带着的‘粮仓’” likens the thing explained to something familiar: that method is analogy.
- 下定义 ~nodefine
- 列数字 ~nonumber
?2 “一个大驼峰里的脂肪，可以有四十多千克”，用了什么说明方法？ | What method is “over forty kilograms”?
≈ 列数字 | 一个大驼峰里的脂肪，可以有四十多千克
% “一个大驼峰里的脂肪，可以有四十多千克”用确切的数字来说明，这种说明方法叫列数字。 | “一个大驼峰里的脂肪，可以有四十多千克” gives exact figures: that method is giving figures.
- 作比较 ~nocompare
- 举例子 ~noexample
?2 最后一段说骆驼有两种，用了什么说明方法？ | What method is the last paragraph?
≈ 分类别 | 背上有一个驼峰的叫单峰驼，有两个驼峰的叫双峰驼
% “背上有一个驼峰的叫单峰驼，有两个驼峰的叫双峰驼”把事物分成几类，一类一类地说明，这种说明方法叫分类别。 | “背上有一个驼峰的叫单峰驼，有两个驼峰的叫双峰驼” sorts things into kinds and explains them kind by kind: that method is classifying.
- 打比方 ~nolikening
- 举例子 ~noexample

# 赵州桥的拱
河北赵州有一座石桥，已经有一千四百多年了，是世界上现存最早的大石拱桥之一。
赵州桥只有一个大拱，像一道弯弯的彩虹横在河上。大拱的两头，各有两个小拱。这种设计很巧妙：发大水的时候，水可以从小拱里流过去，减轻大水对桥身的冲击；同时，小拱也让桥身轻了很多。
一千多年里，赵州桥经历了多次洪水和地震，至今还站在那里。比起后来修的许多石桥，它的设计更加巧妙。
?1 赵州桥已经有多少年了？ | How old is the Zhaozhou bridge?
= 一千四百多年 | 已经有一千四百多年了
- 一百四十多年 ~figure
- 四百多年 ~figure
?1 大拱两头的小拱有什么用处？ | What are the small arches for?
= 让水流过去、减轻冲击，还让桥身变轻 | 水可以从小拱里流过去，减轻大水对桥身的冲击 | 小拱也让桥身轻了很多
- 让过路的人们在里面坐下来休息、躲雨和乘凉 ~unsaid
- 只是为了好看 ~unsaid
?1 这篇短文主要说明了赵州桥的什么？ | What does the text chiefly explain?
≈ 赵州桥历史悠久，设计巧妙 | 这种设计很巧妙 | 已经有一千四百多年了 | 至今还站在那里
- 赵州桥在河北，横跨在河上 ~narrow
- 中国有很多石桥 ~broad
?2 “像一道弯弯的彩虹横在河上”，用了什么说明方法？ | What method is “like a rainbow over the river”?
≈ 打比方 | 像一道弯弯的彩虹横在河上
% “像一道弯弯的彩虹横在河上”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “像一道弯弯的彩虹横在河上” likens the thing explained to something familiar: that method is analogy.
- 举例子 ~noexample
- 列数字 ~nonumber
?2 “比起后来修的许多石桥，它的设计更加巧妙”，用了什么说明方法？ | What method sets it beside later bridges?
≈ 作比较 | 比起后来修的许多石桥，它的设计更加巧妙
% “比起后来修的许多石桥，它的设计更加巧妙”拿两样东西放在一起比，这种说明方法叫作比较。 | “比起后来修的许多石桥，它的设计更加巧妙” sets two things side by side: that method is comparison.
- 分类别 ~nokinds
- 下定义 ~nodefine
?2 “大拱的两头，各有两个小拱”，主要是在说明什么？ | What does “two small arches at each end” explain?
≈ 赵州桥拱的样子 | 大拱的两头，各有两个小拱 | 赵州桥只有一个大拱
- 赵州桥有多长 ~unsaid
- 赵州桥是谁修的 ~unsaid

# 雷电
夏天的雷雨中，我们常常先看到闪电，过一会儿才听到雷声。其实，闪电和雷声是同时发生的。
这是因为光跑得比声音快得多。光一秒钟能跑三十万千米，声音一秒钟只能跑三百四十米左右。所以，闪电一出现我们就看到了，雷声却要走一会儿才能传到我们的耳朵里。
我们可以用这个道理算出雷雨离我们有多远：看到闪电后，数一数过了几秒钟才听到雷声，再乘以三百四十米。比如过了三秒钟，雷雨大约就在一千米以外。
打雷的时候，不要站在大树下，也不要在空旷的地方打伞。
?1 为什么我们先看到闪电，后听到雷声？ | Why do we see lightning before we hear thunder?
= 光跑得比声音快得多 | 这是因为光跑得比声音快得多 | 闪电和雷声是同时发生的
- 闪电比雷声先发生，雷声后来才响 ~opposite
- 我们的耳朵不灵 ~unsaid
?1 怎样算出雷雨离我们有多远？ | How do we work out how far the storm is?
= 数出闪电和雷声隔了几秒，再乘以三百四十米 | 看到闪电后，数一数过了几秒钟才听到雷声，再乘以三百四十米 | 算出雷雨离我们有多远
- 看闪电有多亮，闪电越亮，雷雨就离我们越近，越暗就越远 ~unsaid
- 听雷声有多大 ~unsaid
?1 打雷的时候要注意什么？ | What must one mind in a thunderstorm?
= 不站在大树下，不在空旷的地方打伞 | 不要站在大树下，也不要在空旷的地方打伞
- 赶快跑到大树下躲雨，等雨停了再走 ~opposite
- 打着伞到空地上去 ~opposite
?2 “光一秒钟能跑三十万千米，声音一秒钟只能跑三百四十米左右”，用了哪两种说明方法？ | Which two methods are in the speeds of light and sound?
≈ 列数字和作比较 | 光一秒钟能跑三十万千米，声音一秒钟只能跑三百四十米左右
% “光一秒钟能跑三十万千米，声音一秒钟只能跑三百四十米左右”用确切的数字来说明，这种说明方法叫列数字；它又拿两样东西放在一起比，这种说明方法叫作比较。 | “光一秒钟能跑三十万千米，声音一秒钟只能跑三百四十米左右” gives exact figures: that method is giving figures. It also sets two things side by side: that method is comparison.
- 打比方和下定义 ~nolikening
- 分类别和举例子 ~nokinds
?2 “比如过了三秒钟，雷雨大约就在一千米以外”，用了什么说明方法？ | What method is “say three seconds pass”?
≈ 举例子 | 比如过了三秒钟，雷雨大约就在一千米以外
% “比如过了三秒钟，雷雨大约就在一千米以外”举出具体的事物来说明，这种说明方法叫举例子。 | “比如过了三秒钟，雷雨大约就在一千米以外” gives real examples: that method is giving examples.
- 打比方 ~nolikening
- 下定义 ~nodefine
?2 文中“大约”一词能不能去掉？为什么？ | Can 大约 be dropped?
≈ 不能，算出来的只是一个接近的数 | 雷雨大约就在一千米以外 | 声音一秒钟只能跑三百四十米左右
% 声音的速度写的是“三百四十米左右”，本身就是一个接近的数，用它算出来的距离也只能是接近的。加上“大约”，说法才准确；去掉了，就成了正好一千米，和实际不符。 | The speed of sound is given as “about three hundred and forty metres”, itself a near figure, so any distance worked from it is near too. With “about” the statement is exact; without it, it would claim exactly a thousand metres, which is not so.
- 能，去掉以后算出来的数更准确，说明的意思也更清楚 ~sense
- 能，这个词没有意思 ~sense

# 企鹅
企鹅是一种不会飞的鸟，大多数生活在地球的最南边——南极。
企鹅的翅膀很短，像两只小船桨，不能用来飞，却是游泳的好帮手。它在水里游得飞快，一小时能游二三十千米。
南极非常冷，企鹅怎么不怕冷呢？原来，它的身上有一层厚厚的脂肪，外面还有密密的羽毛，就像穿了一件又厚又不透水的大衣。
企鹅有很多种。帝企鹅是最大的一种，站起来有一米多高；最小的小蓝企鹅，只有三十多厘米高。
?1 企鹅大多数生活在哪里？ | Where do most penguins live?
= 南极 | 大多数生活在地球的最南边——南极
- 北极 ~opposite
- 热带的海边 ~unsaid
?1 企鹅为什么不怕冷？ | Why does the penguin not mind the cold?
= 身上有厚厚的脂肪和密密的羽毛 | 它的身上有一层厚厚的脂肪，外面还有密密的羽毛 | 企鹅怎么不怕冷呢
- 它常常晒太阳，身上总是暖暖的 ~unsaid
- 它住在山洞里 ~unsaid
?1 企鹅的翅膀有什么用？ | What are its wings good for?
= 帮助游泳 | 却是游泳的好帮手 | 不能用来飞
- 用来飞 ~opposite
- 用来抓鱼 ~unsaid
?2 “就像穿了一件又厚又不透水的大衣”，用了什么说明方法？ | What method is “like a thick waterproof coat”?
≈ 打比方 | 就像穿了一件又厚又不透水的大衣
% “就像穿了一件又厚又不透水的大衣”把要说明的东西比作另一样常见的东西，说得形象，这种说明方法叫打比方。 | “就像穿了一件又厚又不透水的大衣” likens the thing explained to something familiar: that method is analogy.
- 举例子 ~noexample
- 列数字 ~nonumber
?2 “帝企鹅……有一米多高；最小的小蓝企鹅，只有三十多厘米高”，用了哪两种说明方法？ | Which two methods are in the two penguins' heights?
≈ 列数字和作比较 | 帝企鹅是最大的一种，站起来有一米多高；最小的小蓝企鹅，只有三十多厘米高
% “帝企鹅是最大的一种，站起来有一米多高；最小的小蓝企鹅，只有三十多厘米高”用确切的数字来说明，这种说明方法叫列数字；它又拿两样东西放在一起比，这种说明方法叫作比较。 | “帝企鹅是最大的一种，站起来有一米多高；最小的小蓝企鹅，只有三十多厘米高” gives exact figures: that method is giving figures. It also sets two things side by side: that method is comparison.
- 打比方和分类别 ~nolikening
- 下定义和举例子 ~nodefine
?2 第一句“企鹅是一种不会飞的鸟”，用了什么说明方法？ | What method is the first sentence?
≈ 下定义 | 企鹅是一种不会飞的鸟
% “企鹅是一种不会飞的鸟”用简明的话说清楚它是什么，这种说明方法叫下定义。 | “企鹅是一种不会飞的鸟” says plainly what the thing is: that method is defining.
- 作比较 ~nocompare
- 打比方 ~nolikening

# 古代的计时工具
古时候没有钟表，人们是怎样知道时间的呢？
最早，人们看太阳。后来，人们发明了日晷：在一个石盘中间立一根针，太阳照着针，影子落在石盘上，影子走到哪个刻度，就是什么时辰。可是，到了阴天和晚上，日晷就不管用了。
于是，人们又发明了漏刻。在一个铜壶的底部开一个小孔，水一滴一滴地漏出来，壶里有一根刻着刻度的木箭，水少了，箭就往下降，看箭上的刻度，就知道时间。漏刻不怕阴天，白天晚上都能用。
从看太阳到用漏刻，可以看出古人的聪明才智。
?1 日晷有什么不足？ | What was the sundial's weakness?
= 阴天和晚上不管用 | 到了阴天和晚上，日晷就不管用了
- 太重了，搬不动 ~unsaid
- 只能在晚上用，白天不管用 ~opposite
?1 漏刻是靠什么来计时的？ | What does the water clock go by?
= 水漏出后箭下降，看箭上的刻度 | 水一滴一滴地漏出来 | 水少了，箭就往下降，看箭上的刻度，就知道时间
- 看太阳照下来的影子，影子指到哪里就是什么时间 ~other
- 听铜壶发出的声音 ~unsaid
?1 这篇短文是按什么顺序介绍计时工具的？ | In what order are the tools told?
≈ 按出现的先后 | 最早，人们看太阳 | 后来，人们发明了日晷 | 于是，人们又发明了漏刻 | 从看太阳到用漏刻
- 按大小 ~wrongorder
- 按好看不好看的顺序 ~wrongorder
?2 写日晷“影子走到哪个刻度，就是什么时辰”，主要在说明什么？ | What does the shadow on the dial explain?
≈ 日晷是怎样计时的 | 影子走到哪个刻度，就是什么时辰 | 太阳照着针，影子落在石盘上
- 日晷是用什么做的 ~unsaid
- 日晷有多大 ~unsaid
?2 拿日晷和漏刻比，说漏刻“不怕阴天，白天晚上都能用”，用了什么说明方法？ | What method sets the water clock beside the sundial?
≈ 作比较 | 漏刻不怕阴天，白天晚上都能用
% “漏刻不怕阴天，白天晚上都能用”拿两样东西放在一起比，这种说明方法叫作比较。 | “漏刻不怕阴天，白天晚上都能用” sets two things side by side: that method is comparison.
- 打比方 ~nolikening
- 列数字 ~nonumber
?2 “水一滴一滴地漏出来”，这样写有什么好处？ | What is gained by “drop by drop”?
≈ 写出漏水又慢又均匀，才能用来计时 | 水一滴一滴地漏出来 | 水少了，箭就往下降，看箭上的刻度，就知道时间
- 说明铜壶已经坏了，壶底有洞，水一直在往外漏 ~sense
- 说明水很脏 ~unsaid

# 会发光的萤火虫
萤火虫是一种会发光的小虫子。夏天的夜晚，在草丛和小河边，常常能看到一点一点的亮光飞来飞去，那就是萤火虫。
萤火虫的光是从肚子后面发出来的。它的肚子里有一种能发光的东西，和空气一碰，就会亮起来。这种光一点也不热，所以人们叫它“冷光”。一般的电灯，大部分的电都变成了热，只有很少一部分变成光；萤火虫却能把九成以上的力气都变成光。
萤火虫发光，主要是为了找朋友。不同的萤火虫，闪光的快慢不一样，它们就是靠这个来认出自己的同伴的。
?1 萤火虫的光是从哪里发出来的？ | Where does the light come from?
= 肚子后面 | 萤火虫的光是从肚子后面发出来的
- 翅膀上 ~unsaid
- 眼睛里 ~unsaid
?1 萤火虫的光为什么叫“冷光”？ | Why is it called cold light?
= 这种光一点也不热 | 这种光一点也不热，所以人们叫它“冷光”
- 它只在冬天发光 ~unsaid
- 它的光是蓝色的 ~unsaid
?1 第三段主要说明了什么？ | What does the third paragraph explain?
≈ 萤火虫发光是为了找同伴 | 萤火虫发光，主要是为了找朋友 | 它们就是靠这个来认出自己的同伴的
- 萤火虫的光不热 ~elsewhere
- 萤火虫住在草丛里 ~elsewhere
?2 “一般的电灯……萤火虫却能把九成以上的力气都变成光”，用了什么说明方法？ | What method is the comparison with an electric lamp?
≈ 作比较 | 一般的电灯，大部分的电都变成了热，只有很少一部分变成光；萤火虫却能把九成以上的力气都变成光
% 这句话把电灯和萤火虫放在一起比，看谁变成的光多，这种说明方法叫作比较。 | It sets the lamp beside the firefly to see which turns more into light: that method is comparison.
- 打比方 ~nolikening
- 下定义 ~nodefine
?2 “萤火虫是一种会发光的小虫子”，用了什么说明方法？ | What method is "the firefly is a small insect that glows"?
≈ 下定义 | 萤火虫是一种会发光的小虫子
% 这句话用“是一种……”说清楚萤火虫是什么东西，这种说明方法叫下定义。 | It says plainly what a firefly is, with "is a kind of…": that method is definition.
- 举例子 ~noexample
- 列数字 ~nonumber
?2 “九成以上”用了什么说明方法？ | What method is "over ninety per cent"?
≈ 列数字 | 萤火虫却能把九成以上的力气都变成光
% “九成以上”用数字说明萤火虫把多少力气变成了光，这种说明方法叫列数字。 | "Over nine tenths" uses a figure to say how much becomes light: that method is giving figures.
- 分类别 ~nokinds
- 打比方 ~nolikening

# 森林医生啄木鸟
啄木鸟被人们叫作“森林医生”，因为它专门吃藏在树干里的害虫。
啄木鸟的嘴又尖又硬，像一把小凿子。它用嘴在树上敲，听到里面有空的声音，就知道有虫子，于是一下一下地把树皮啄开。它的舌头很长，舌尖上还有小钩子，能伸进洞里，把虫子钩出来。
一只啄木鸟一天能吃掉几百条害虫。一片三十多亩的树林，只要有一对啄木鸟，就不太会被虫子害死。所以，我们要好好保护啄木鸟。
?1 啄木鸟为什么被叫作“森林医生”？ | Why is it called the forest doctor?
= 它专门吃藏在树干里的害虫 | 因为它专门吃藏在树干里的害虫
- 它会给小动物看病 ~unsaid
- 它住在树林里 ~other
?1 啄木鸟怎样知道树里有虫子？ | How does it know there are grubs?
= 用嘴敲树，听到有空的声音 | 它用嘴在树上敲，听到里面有空的声音，就知道有虫子
- 用眼睛看到的 ~unsaid
- 闻到了虫子的味道 ~unsaid
?1 第二段主要说明了什么？ | What does the second paragraph explain?
≈ 啄木鸟怎样捉虫子 | 一下一下地把树皮啄开 | 能伸进洞里，把虫子钩出来
- 啄木鸟一天吃多少虫子 ~elsewhere
- 我们要保护啄木鸟 ~elsewhere
?2 “像一把小凿子”用了什么说明方法？ | What method is "like a little chisel"?
≈ 打比方 | 啄木鸟的嘴又尖又硬，像一把小凿子
% 这句话把啄木鸟的嘴比作小凿子，让人一下子明白它又尖又硬，这种说明方法叫打比方。 | It likens the beak to a little chisel so one sees at once how sharp and hard it is: that method is analogy.
- 作比较 ~nocompare
- 下定义 ~nodefine
?2 “一只啄木鸟一天能吃掉几百条害虫”用了什么说明方法？ | What method is "several hundred pests a day"?
≈ 列数字 | 一只啄木鸟一天能吃掉几百条害虫
% 这句话用“几百条”这样的数字说明啄木鸟吃虫多，这种说明方法叫列数字。 | It gives a figure, "several hundred", to show how many it eats: that method is giving figures.
- 举例子 ~noexample
- 分类别 ~nokinds
?2 最后一句“所以，我们要好好保护啄木鸟”是怎样得出来的？ | How does the last sentence follow?
≈ 因为啄木鸟能吃很多害虫，保护树林 | 一只啄木鸟一天能吃掉几百条害虫 | 就不太会被虫子害死
- 因为啄木鸟长得好看 ~unsaid
- 因为啄木鸟快没有了 ~unsaid

# 变色龙
变色龙是一种会改变身体颜色的小动物。它的皮肤里有很多能变色的小细胞，所以它的颜色能跟着光线、温度和心情变来变去。
变色龙变色，有时是为了把自己藏起来。它趴在绿叶上，身体就变得绿绿的；爬到树枝上，又变得和树皮一样，敌人很难发现它。有时变色是为了“说话”：两只变色龙相遇，生气的一方会变得颜色很深，害怕的一方就变得很浅。
变色龙的眼睛也很特别。它的两只眼睛能分开转，一只往前看，一只往后看，像两台小小的照相机。它的舌头比身体还长，一伸出去，就能把远处的虫子粘回来。
?1 变色龙为什么能变色？ | Why can it change colour?
= 皮肤里有很多能变色的小细胞 | 它的皮肤里有很多能变色的小细胞
- 它吃了不同颜色的虫子 ~unsaid
- 它会涂颜色 ~unsaid
?1 变色龙变色有什么用？ | What is the colour change for?
≈ 把自己藏起来，也用来和同伴“说话” | 变色龙变色，有时是为了把自己藏起来 | 有时变色是为了“说话”
- 让自己变得更漂亮 ~unsaid
- 让身体暖和起来 ~unsaid
?1 第三段主要说明了什么？ | What does the third paragraph explain?
≈ 变色龙的眼睛和舌头很特别 | 变色龙的眼睛也很特别 | 它的舌头比身体还长
- 变色龙怎样变色 ~elsewhere
- 变色龙变色的用处 ~elsewhere
?2 “像两台小小的照相机”用了什么说明方法？ | What method is "like two little cameras"?
≈ 打比方 | 像两台小小的照相机
% 这句话把变色龙的眼睛比作照相机，说明它们能各自转动去看，这种说明方法叫打比方。 | It likens the eyes to cameras that each turn and look on their own: that method is analogy.
- 列数字 ~nonumber
- 分类别 ~nokinds
?2 “它的舌头比身体还长”用了什么说明方法？ | What method is "the tongue is longer than the body"?
≈ 作比较 | 它的舌头比身体还长
% 这句话拿舌头和身体比长短，说明舌头很长，这种说明方法叫作比较。 | It measures the tongue against the body to show how long it is: that method is comparison.
- 下定义 ~nodefine
- 举例子 ~noexample
?2 “它趴在绿叶上，身体就变得绿绿的；爬到树枝上，又变得和树皮一样”用了什么说明方法？ | What method is the leaf-and-branch sentence?
≈ 举例子 | 它趴在绿叶上，身体就变得绿绿的；爬到树枝上，又变得和树皮一样
% 为了说明变色龙变色能把自己藏起来，这句话举了趴在绿叶上和爬到树枝上两个例子，这种说明方法叫举例子。 | To show colour hides it, the sentence gives two instances, the leaf and the branch: that method is giving examples.
- 打比方 ~nolikening
- 列数字 ~nonumber

# 火山
火山是地下很热的岩浆从地面的裂口喷出来以后形成的山。
地球的里面非常热，有的地方温度有一千多度，能把石头熔化成红红的岩浆。岩浆往上挤，遇到地面上薄弱的地方，就冲了出来。喷出来的岩浆一层一层地冷下来，越堆越高，就成了一座山。
火山可以分成三类：正在喷发或者常常喷发的，叫活火山；很久没有喷发、但以后还可能喷发的，叫休眠火山；很早很早以前喷发过、以后不会再喷发的，叫死火山。
?1 火山是怎样形成的？ | How is a volcano formed?
= 岩浆冲出地面，一层一层冷下来越堆越高 | 喷出来的岩浆一层一层地冷下来，越堆越高，就成了一座山
- 是人们用石头堆起来的 ~unsaid
- 是大风吹来的沙子堆成的 ~unsaid
?1 第三段主要说明了什么？ | What does the third paragraph explain?
≈ 火山的种类 | 火山可以分成三类 | 叫活火山 | 叫死火山
- 火山是怎样形成的 ~elsewhere
- 地球里面很热 ~elsewhere
?1 很久没有喷发、以后还可能喷发的火山叫什么？ | What is a volcano long quiet but able to erupt again?
= 休眠火山 | 很久没有喷发、但以后还可能喷发的，叫休眠火山
- 死火山 ~other
- 活火山 ~other
?2 第三段用了什么说明方法？ | What method does the third paragraph use?
≈ 分类别 | 火山可以分成三类
% 第三段按喷发的情况把火山分成活火山、休眠火山和死火山三类，一类一类地说，这种说明方法叫分类别。 | It sorts volcanoes by eruption into active, dormant and extinct and takes them in turn: that method is classification.
- 打比方 ~nolikening
- 作比较 ~nocompare
?2 “温度有一千多度”用了什么说明方法？ | What method is "over a thousand degrees"?
≈ 列数字 | 有的地方温度有一千多度
% 这句话用“一千多度”这个数字说明地球里面有多热，这种说明方法叫列数字。 | It uses the figure "over a thousand degrees" to show the heat: that method is giving figures.
- 下定义 ~nodefine
- 举例子 ~noexample
?2 第一句用了什么说明方法？ | What method is the first sentence?
≈ 下定义 | 火山是地下很热的岩浆从地面的裂口喷出来以后形成的山
% 第一句用“火山是……的山”说清楚了什么是火山，这种说明方法叫下定义。 | It says plainly what a volcano is: that method is definition.
- 分类别 ~nokinds
- 列数字 ~nonumber

# 海水为什么是咸的
到海边游过泳的人都知道，海水又苦又咸，不能喝。那么，海水为什么是咸的呢？
原来，海水里有很多盐。地上的雨水流过山石和土地，把里面的盐一点一点带进了小河，小河又流进大河，最后流进大海。海水被太阳一晒，水变成水汽飞走了，盐却留了下来。就这样，过了很多很多年，海里的盐越来越多。
海里的盐有多少呢？有人算过，如果把海里的盐全部拿出来，铺在陆地上，能铺一百五十多米厚，比五十层的楼还高。
?1 海里的盐是从哪里来的？ | Where does the salt in the sea come from?
= 雨水把山石和土地里的盐带进河里，河又流进大海 | 把里面的盐一点一点带进了小河，小河又流进大河，最后流进大海
- 是人们倒进海里的 ~unsaid
- 是鱼带来的 ~unsaid
?1 为什么海里的盐会越来越多？ | Why does the salt build up?
= 水被晒成水汽飞走了，盐却留了下来 | 水变成水汽飞走了，盐却留了下来
- 海水越来越少 ~unsaid
- 天上会下盐 ~unsaid
?1 第一段起什么作用？ | What does the first paragraph do?
≈ 提出问题，引出下文 | 那么，海水为什么是咸的呢 | 原来，海水里有很多盐
- 说明盐从哪里来 ~elsewhere
- 说明海里的盐有多少 ~elsewhere
?2 “能铺一百五十多米厚”用了什么说明方法？ | What method is "over a hundred and fifty metres thick"?
≈ 列数字 | 能铺一百五十多米厚
% 这句话用“一百五十多米”这个数字说明海里的盐很多，这种说明方法叫列数字。 | The figure shows how much salt there is: that method is giving figures.
- 打比方 ~nolikening
- 分类别 ~nokinds
?2 “比五十层的楼还高”用了什么说明方法？ | What method is "higher than a fifty-storey building"?
≈ 作比较 | 比五十层的楼还高
% 这句话拿铺开的盐和五十层的楼比高低，让人更容易想象盐有多少，这种说明方法叫作比较。 | It sets the salt against a tall building so one can picture the amount: that method is comparison.
- 下定义 ~nodefine
- 举例子 ~noexample
?2 第二段开头的“原来”说明了什么？ | What does 原来 at the start of paragraph two signal?
≈ 下面要回答前面提出的问题 | 原来，海水里有很多盐 | 那么，海水为什么是咸的呢
- 海水原来是甜的 ~sense
- 作者忘了前面说的话 ~unsaid

# 蚕的一生
蚕的一生要经过四个时期：卵、幼虫、蛹和成虫。
蚕卵只有芝麻那么大。过了十来天，卵里钻出黑黑的小蚕。小蚕只吃桑叶，吃得很多，长得很快，要脱四次皮才能长大。长大的蚕有手指那么长，身体白白的。
大约一个月后，蚕不吃也不动了，开始吐丝，把自己包起来，做成一个茧。在茧里，蚕变成了蛹。再过十几天，蛹变成了蛾，咬破茧飞出来。蛾产下卵，就死去了。人们用的丝，就是从蚕茧上抽出来的。
?1 蚕的一生要经过哪几个时期？ | What stages does a silkworm pass through?
= 卵、幼虫、蛹和成虫 | 蚕的一生要经过四个时期：卵、幼虫、蛹和成虫
- 卵、幼虫和蛾 ~narrow
- 蚕、茧和丝 ~other
?1 小蚕吃什么？ | What do young silkworms eat?
= 桑叶 | 小蚕只吃桑叶
- 各种树叶 ~unsaid
- 小虫子 ~unsaid
?1 人们用的丝是从哪里来的？ | Where does silk come from?
= 从蚕茧上抽出来的 | 人们用的丝，就是从蚕茧上抽出来的
- 从桑叶里来的 ~unsaid
- 从蛾的翅膀上来的 ~unsaid
?2 “蚕卵只有芝麻那么大”用了什么说明方法？ | What method is "as small as a sesame seed"?
≈ 作比较 | 蚕卵只有芝麻那么大
% 这句话拿蚕卵和芝麻比大小，说明蚕卵很小，这种说明方法叫作比较。 | It sets the egg beside a sesame seed to show its size: that method is comparison.
- 下定义 ~nodefine
- 分类别 ~nokinds
?2 “要脱四次皮才能长大”用了什么说明方法？ | What method is "moults four times"?
≈ 列数字 | 要脱四次皮才能长大
% 这句话用“四次”这个数字准确地说明了蚕长大的过程，这种说明方法叫列数字。 | It gives an exact figure, four times: that method is giving figures.
- 打比方 ~nolikening
- 举例子 ~noexample
?2 这篇短文是按什么顺序来说明的？ | In what order is the text set out?
≈ 按蚕生长的先后顺序 | 蚕卵只有芝麻那么大 | 长大的蚕有手指那么长 | 在茧里，蚕变成了蛹 | 蛹变成了蛾
- 按从远到近的顺序 ~sense
- 先说成虫，后说卵 ~unsaid

# 北极熊
北极熊生活在北极的冰天雪地里，是陆地上最大的吃肉的动物。一只大北极熊站起来有三米多高，比两个大人加起来还高。
北极熊能在那么冷的地方生活，是因为它有好几件“法宝”。它的毛又厚又密，毛下面的皮是黑色的，能吸收太阳的热；皮下面还有一层厚厚的油，像一件棉衣，能挡住寒冷。
北极熊很会游泳，能在冰冷的海水里一口气游几十公里。它最爱吃海豹，常常趴在冰洞旁边，一动不动地等上好几个小时，等海豹上来换气，就一把抓住它。
?1 北极熊为什么能在很冷的地方生活？ | Why can it live in such cold?
≈ 毛又厚又密，黑皮能吸收热，皮下有一层厚油 | 它的毛又厚又密 | 能吸收太阳的热 | 皮下面还有一层厚厚的油
- 它会生火取暖 ~unsaid
- 它住在暖和的山洞里 ~unsaid
?1 北极熊是怎样捉海豹的？ | How does it catch seals?
= 趴在冰洞旁边等海豹上来换气，就一把抓住 | 常常趴在冰洞旁边，一动不动地等上好几个小时，等海豹上来换气，就一把抓住它
- 在海里追着海豹游 ~unsaid
- 跟在海豹后面跑 ~unsaid
?1 第二段主要说明了什么？ | What does the second paragraph explain?
≈ 北极熊不怕冷的原因 | 北极熊能在那么冷的地方生活，是因为它有好几件“法宝” | 能挡住寒冷
- 北极熊怎样捉海豹 ~elsewhere
- 北极熊有多大 ~elsewhere
?2 “像一件棉衣”用了什么说明方法？ | What method is "like a padded coat"?
≈ 打比方 | 像一件棉衣，能挡住寒冷
% 这句话把北极熊皮下的油比作棉衣，说明它能挡住寒冷，这种说明方法叫打比方。 | It likens the layer of fat to a padded coat that keeps out cold: that method is analogy.
- 列数字 ~nonumber
- 下定义 ~nodefine
?2 “比两个大人加起来还高”用了什么说明方法？ | What method is "taller than two grown-ups together"?
≈ 作比较 | 比两个大人加起来还高
% 这句话拿北极熊和两个大人比高低，让人更容易想象它有多大，这种说明方法叫作比较。 | It sets the bear against two grown-ups so one can picture its size: that method is comparison.
- 分类别 ~nokinds
- 举例子 ~noexample
?2 “好几件‘法宝’”的引号表示什么？ | What do the quotation marks round 法宝 show?
≈ 不是真的宝贝，指北极熊身上不怕冷的本领 | 它有好几件“法宝” | 它的毛又厚又密
- 北极熊真的有宝贝 ~sense
- 这是别人说的话 ~unsaid

# 人人不同的指纹
每个人的手指头上都有一圈一圈的细纹，这就是指纹。
指纹在人还没有出生的时候就长好了，长大以后，手指变粗了，指纹的样子却不会变。世界上有几十亿人，可是找不到两个指纹完全一样的人，就连双胞胎的指纹也不一样。
因为指纹人人不同，又一辈子不变，所以它的用处很大。警察可以根据留下的指纹找到坏人；现在很多手机和门锁，也能靠指纹认出主人，手指一按，就打开了。
?1 指纹有什么特点？ | What is special about fingerprints?
≈ 人人不同，一辈子不变 | 因为指纹人人不同，又一辈子不变 | 指纹的样子却不会变
- 越长越大，样子会变 ~opposite
- 双胞胎的指纹一样 ~opposite
?1 第三段主要说明了什么？ | What does the third paragraph explain?
≈ 指纹的用处 | 所以它的用处很大 | 警察可以根据留下的指纹找到坏人
- 指纹是什么时候长好的 ~elsewhere
- 指纹人人不同 ~elsewhere
?1 指纹是什么时候长好的？ | When do fingerprints form?
= 人还没有出生的时候 | 指纹在人还没有出生的时候就长好了
- 上学的时候 ~unsaid
- 长大以后 ~opposite
?2 “世界上有几十亿人”用了什么说明方法？ | What method is "billions of people"?
≈ 列数字 | 世界上有几十亿人
% 这句话用“几十亿”这个数字说明人非常多，人这样多，指纹却没有完全一样的，这种说明方法叫列数字。 | It uses a figure for how many people there are: that method is giving figures.
- 打比方 ~nolikening
- 分类别 ~nokinds
?2 “警察可以根据留下的指纹找到坏人；现在很多手机和门锁，也能靠指纹认出主人”用了什么说明方法？ | What method is the police-and-phone sentence?
≈ 举例子 | 警察可以根据留下的指纹找到坏人 | 现在很多手机和门锁，也能靠指纹认出主人
- 下定义 ~nodefine
- 作比较 ~nocompare
?2 “就连双胞胎的指纹也不一样”中的“就连”说明了什么？ | What does 就连 stress?
≈ 长得最像的双胞胎都不一样，别人就更不会一样了 | 就连双胞胎的指纹也不一样 | 找不到两个指纹完全一样的人
- 双胞胎的指纹最特别 ~sense
- 只有双胞胎的指纹不一样 ~sense

# 六个角的雪花
雪花是天上的小水滴冻成冰以后形成的。冬天，云里的温度很低，小水滴就冻成了很小很小的冰，这些冰越长越大，变成了雪花，从天上飘下来。
雪花大多是六个角的，像一颗颗小星星。科学家拍过几十万张雪花的照片，发现几乎每一片的样子都不一样：有的像树叶，有的像小花，有的像一根根小针。
雪对庄稼的好处很大。厚厚的雪盖在地上，像一床大棉被，能让下面的麦苗不被冻坏。第二年春天，雪化成了水，又能给庄稼喝。所以农民说：“今冬麦盖三层被，来年枕着馒头睡。”
?1 雪花大多是什么形状的？ | What shape are most snowflakes?
= 六个角的 | 雪花大多是六个角的
- 圆圆的 ~unsaid
- 四个角的 ~changed
?1 第三段主要说明了什么？ | What does the third paragraph explain?
≈ 雪对庄稼的好处 | 雪对庄稼的好处很大 | 能让下面的麦苗不被冻坏
- 雪花的形状 ~elsewhere
- 雪花是怎样形成的 ~elsewhere
?1 农民的话是什么意思？ | What does the farmers' saying mean?
≈ 冬天雪下得多，第二年就会有好收成 | 今冬麦盖三层被，来年枕着馒头睡 | 雪对庄稼的好处很大
- 冬天要给麦子盖三层被子 ~figure
- 第二年要枕着馒头睡觉 ~figure
?2 “像一床大棉被”用了什么说明方法？ | What method is "like a thick quilt"?
≈ 打比方 | 像一床大棉被，能让下面的麦苗不被冻坏
% 这句话把盖在地上的雪比作棉被，说明雪能给麦苗保暖，这种说明方法叫打比方。 | It likens the snow to a quilt that keeps the shoots warm: that method is analogy.
- 列数字 ~nonumber
- 作比较 ~nocompare
?2 “科学家拍过几十万张雪花的照片”用了什么说明方法？ | What method is "hundreds of thousands of photographs"?
≈ 列数字 | 科学家拍过几十万张雪花的照片
% 这句话用“几十万张”这个数字说明拍的照片很多，看得多，说雪花各不相同才可信，这种说明方法叫列数字。 | The figure shows how many were photographed, which makes the claim believable: that method is giving figures.
- 下定义 ~nodefine
- 分类别 ~nokinds
?2 “有的像树叶，有的像小花，有的像一根根小针”用了什么说明方法？ | What method is "some like leaves, some like flowers, some like needles"?
≈ 打比方 | 有的像树叶，有的像小花，有的像一根根小针
% 这句话把各种雪花分别比作树叶、小花和小针，让人看得见雪花的样子，这种说明方法叫打比方。 | It likens the flakes to leaves, flowers and needles so their shapes can be seen: that method is analogy.
- 举例子 ~noexample
- 分类别 ~nokinds

# 向着太阳的花
向日葵是一种很高的花，有的能长到三米高。它的花盘很大，像一个圆圆的盘子，中间长满了瓜子。
向日葵小的时候，花盘会跟着太阳转：早上朝着东边，中午朝着南边，到了晚上又转向西边，第二天天亮前再慢慢转回东边。这是因为花盘下面的茎里有一种东西，见了光就会躲开，背着太阳的一边长得快，向着太阳的一边长得慢，花盘就被推着歪向了太阳。
等到花盘长大了，瓜子越来越多，花盘变得很重，就不再转了，一直朝着东边。
?1 向日葵小的时候，花盘为什么会跟着太阳转？ | Why does the young head follow the sun?
= 背着太阳的一边长得快，向着太阳的一边长得慢 | 背着太阳的一边长得快，向着太阳的一边长得慢，花盘就被推着歪向了太阳
- 花盘喜欢看太阳 ~figure
- 风把花盘吹着转 ~unsaid
?1 花盘长大以后为什么不再转了？ | Why does the grown head stop turning?
= 瓜子越来越多，花盘变得很重 | 瓜子越来越多，花盘变得很重，就不再转了
- 太阳不出来了 ~unsaid
- 向日葵死了 ~unsaid
?1 第二段主要说明了什么？ | What does the second paragraph explain?
≈ 小向日葵的花盘怎样跟着太阳转，以及为什么转 | 向日葵小的时候，花盘会跟着太阳转 | 这是因为花盘下面的茎里有一种东西
- 向日葵有多高 ~elsewhere
- 长大的花盘朝着东边 ~elsewhere
?2 “像一个圆圆的盘子”用了什么说明方法？ | What method is "like a round plate"?
≈ 打比方 | 它的花盘很大，像一个圆圆的盘子
% 这句话把向日葵的花盘比作盘子，让人看得出它又大又圆，这种说明方法叫打比方。 | It likens the head to a plate so one sees it is big and round: that method is analogy.
- 列数字 ~nonumber
- 分类别 ~nokinds
?2 “有的能长到三米高”用了什么说明方法？ | What method is "up to three metres tall"?
≈ 列数字 | 有的能长到三米高
% 这句话用“三米”这个数字说明向日葵很高，这种说明方法叫列数字。 | The figure three metres shows how tall it is: that method is giving figures.
- 打比方 ~nolikening
- 下定义 ~nodefine
?2 第二段“早上……中午……到了晚上……”是按什么顺序说明的？ | In what order does paragraph two run?
≈ 按时间先后的顺序 | 早上朝着东边，中午朝着南边，到了晚上又转向西边
% “早上”“中午”“晚上”“第二天天亮前”一个接一个，是按一天里时间的先后来说的。 | Morning, noon, evening and before the next dawn follow one another: the order of time in a day.
- 按从大到小的顺序 ~sense
- 按从里到外的顺序 ~sense
`;
