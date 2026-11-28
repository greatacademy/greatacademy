// More reading units of heritage bridge 3 (docs/chinese-curriculum.md §8.2): passages for children and adults who speak
// Chinese, in the characters the bridge has taught, each with a short check.

import { question, unitAfter } from "./kit.ts";

/** bridgeThreeCity is the third bridge's reading unit about living in the city. */
const bridgeThreeCity = unitAfter(
  "heritage-register",
  "chinese-reading-heritage-3-society",
  ["生活在城市里", "Living in the City"],
  [
    {
      id: "chinese-the-night-market-stall",
      title: ["夜市的小摊", "The Night Market Stall"],
      body: `我叔叔在城里的夜市摆了一个小摊，卖他自己做的烧饼。每天下午五点，他推着车出门，一直忙到半夜才回家。

刚开始的时候，生意不太好。叔叔想了一个办法：他在车上挂了一块牌子，用中文和英文写着“现做现卖，不好吃不要钱”。没过多久，来买烧饼的人就排起了长队。

有一天，一位老奶奶吃完以后对他说：“这个味道，和我小时候在家乡吃的一模一样。”叔叔说，那天晚上他特别累，可是心里特别甜。`,
      xp: 2,
      questions: [
        question(
          ["叔叔的小摊卖什么？", "What does the uncle's stall sell?"],
          ["他自己做的烧饼", "Sesame cakes he makes himself"],
          [
            ["从店里买来的面包", "Bread bought from a shop"],
            ["水果和茶", "Fruit and tea"],
            ["家乡的小菜", "Side dishes from home"],
          ],
          ["第一段说他“卖他自己做的烧饼”。", "The first paragraph says he sells sesame cakes he makes himself."],
        ),
        question(
          ["生意不好的时候，叔叔想了什么办法？", "What does the uncle do when business is slow?"],
          ["挂了一块用两种文字写的牌子", "He hangs up a sign written in two languages"],
          [
            ["把价钱降得很低", "He cuts his prices very low"],
            ["换到另一个地方去卖", "He moves to another spot"],
            ["请朋友来帮忙", "He asks a friend to help"],
          ],
          [
            "他在车上挂了一块牌子，“用中文和英文写着”。价钱和地方文中都没有说变了。",
            "He hangs a sign in Chinese and English; the text never says the price or the place changed.",
          ],
        ),
        question(
          ["为什么那天晚上叔叔“心里特别甜”？", "Why does the uncle feel so sweet inside that night?"],
          ["老奶奶说他的烧饼有家乡的味道", "The old woman says his sesame cakes taste of home"],
          [
            ["那天他卖了很多钱", "He earned a lot that day"],
            ["他早早就回家了", "He got home early"],
            ["老奶奶送了他一块糖", "The old woman gave him a sweet"],
          ],
          [
            "老奶奶说味道“和我小时候在家乡吃的一模一样”，这句话让他很高兴。",
            "The old woman says it tastes exactly like home, and that pleases him.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-community-garden",
      title: ["小区里的菜园", "The Community Garden"],
      body: `我们小区后面有一块空地，以前没有人管，长满了野草。去年春天，住在这里的几家人一起把它变成了一个菜园。

大家分成了几块地，每家种自己喜欢的菜。张阿姨种了番茄，李爷爷种了黄瓜，我们家种了很多小白菜。夏天的时候，菜园里红的、绿的、黄的，特别好看。

最有意思的是，大家常常把自己种的菜送给别人。以前，我们住在一个楼里，见面也不说话；现在，大家成了好朋友。`,
      xp: 2,
      questions: [
        question(
          ["菜园以前是什么样子的？", "What was the garden like before?"],
          ["一块长满野草的空地", "An empty lot full of weeds"],
          [
            ["一个小公园", "A small park"],
            ["一个停车的地方", "A car park"],
            ["一片树林", "A wood"],
          ],
          ["文中说那里“以前没有人管，长满了野草”。", "The text says no one looked after it and it was full of weeds."],
        ),
        question(
          ["我们家在菜园里种了什么？", "What does the narrator's family grow?"],
          ["小白菜", "Small bok choy"],
          [
            ["番茄", "Tomatoes"],
            ["黄瓜", "Cucumbers"],
            ["土豆", "Potatoes"],
          ],
          [
            "文中说“我们家种了很多小白菜”。番茄是张阿姨种的，黄瓜是李爷爷种的。",
            "The family grows bok choy; the tomatoes and cucumbers belong to neighbours.",
          ],
        ),
        question(
          ["菜园给小区带来了什么变化？", "What has the garden changed in the neighbourhood?"],
          ["邻居们从不说话变成了好朋友", "Neighbours who never spoke became good friends"],
          [
            ["大家不用再去买菜了", "Nobody needs to buy vegetables any more"],
            ["小区里的人越来越少了", "Fewer people live there"],
            ["大家开始在菜园里卖菜", "People started selling vegetables"],
          ],
          [
            "最后一段说：“以前……见面也不说话；现在，大家成了好朋友。”",
            "The last paragraph says neighbours who never spoke are now friends.",
          ],
        ),
      ],
    },
    {
      id: "chinese-mum-goes-back-to-school",
      title: ["妈妈又上学了", "Mum Goes Back to School"],
      body: `妈妈今年四十二岁，她决定再去大学读书。她白天在公司上班，晚上去上课，周末还要写作业。

有一次，我看见妈妈在书房里学到很晚，就问她：“您都这么大了，为什么还要学习？”妈妈笑着说：“学习没有早晚。我年轻的时候没有机会，现在有了，就不想错过。”

两年以后，妈妈毕业了。那天，我们全家都去了她的学校。妈妈穿着黑色的衣服，手里拿着一张纸，笑得像个孩子。`,
      xp: 2,
      questions: [
        question(
          ["妈妈什么时候去上课？", "When does Mum go to class?"],
          ["晚上", "In the evening"],
          [
            ["白天", "In the daytime"],
            ["只在周末", "Only at weekends"],
            ["早上上班以前", "Before work in the morning"],
          ],
          ["文中说：“她白天在公司上班，晚上去上课。”", "The text says she works by day and goes to class in the evening."],
        ),
        question(
          ["妈妈为什么还要学习？", "Why does Mum still want to study?"],
          ["年轻时没有机会，现在不想错过", "She had no chance when young and won't miss it now"],
          [
            ["公司要她去学", "Her company requires it"],
            ["她想换一个工作", "She wants a new job"],
            ["她想帮我做作业", "She wants to help with homework"],
          ],
          [
            "妈妈说：“我年轻的时候没有机会，现在有了，就不想错过。”",
            "Mum says she had no chance when young and does not want to miss it now.",
          ],
        ),
        question(
          ["妈妈毕业那天“笑得像个孩子”，说明什么？", 'What does "smiling like a child" on graduation day show?'],
          ["她非常高兴", "She is overjoyed"],
          [
            ["她看起来很年轻", "She looks young"],
            ["她不太明白发生了什么", "She doesn't understand what is happening"],
            ["她觉得毕业很好笑", "She finds graduating funny"],
          ],
          ["像孩子一样笑，是说她心里非常高兴。", "Smiling like a child means she is very happy."],
        ),
      ],
    },
    {
      id: "chinese-the-delivery-rider",
      title: ["送外卖的小王", "Xiao Wang the Delivery Rider"],
      body: `小王是送外卖的，每天骑着电动车在城里跑来跑去。不管刮风还是下雨，他都要准时把饭送到。

有一次，下着大雨，他给一位老人送饭。老人一个人住在七楼，楼里没有电梯。小王把饭送上去，发现老人生病了，躺在床上起不来。他马上打电话叫了医生，一直等到医生来了才走。

那天他晚送了好几单，被扣了钱。可是第二天，老人的儿子专门打电话到公司来感谢他。公司知道以后，不但没有扣他的钱，还给了他一个奖。`,
      xp: 2,
      questions: [
        question(
          ["那位老人住在哪里？", "Where does the old man live?"],
          ["一个人住在七楼，楼里没有电梯", "Alone on the seventh floor, with no lift"],
          [
            ["和儿子一起住在一楼", "With his son on the ground floor"],
            ["住在医院里", "In a hospital"],
            ["住在小王家旁边", "Next door to Xiao Wang"],
          ],
          ["文中说：“老人一个人住在七楼，楼里没有电梯。”", "The text says he lives alone on the seventh floor with no lift."],
        ),
        question(
          ["小王发现老人生病以后做了什么？", "What does Xiao Wang do when he finds the man ill?"],
          ["打电话叫医生，等医生来了才走", "He calls a doctor and waits until the doctor arrives"],
          [
            ["把饭放下就走了", "He leaves the food and goes"],
            ["打电话给老人的儿子", "He phones the man's son"],
            ["把老人背到楼下", "He carries the man downstairs"],
          ],
          [
            "他“马上打电话叫了医生，一直等到医生来了才走”。是老人的儿子第二天打电话来的。",
            "He calls a doctor and waits; it is the son who phones the next day.",
          ],
        ),
        question(
          ["最后，公司是怎么做的？", "What does the company do in the end?"],
          ["没有扣他的钱，还给了他一个奖", "It returns the deduction and gives him an award"],
          [
            ["扣了他的钱", "It docks his pay"],
            ["让他以后不要再送那么远", "It tells him not to go so far again"],
            ["给了他一辆新车", "It gives him a new scooter"],
          ],
          ["最后一句说公司“不但没有扣他的钱，还给了他一个奖”。", "The last sentence says the company kept his pay and gave him an award."],
        ),
      ],
    },
    {
      id: "chinese-grandpa-learns-to-pay-by-phone",
      title: ["爷爷学用手机付钱", "Grandpa Learns to Pay by Phone"],
      body: `爷爷七十多岁了，一直用现金买东西。回国以后，他发现大家都用手机付钱，连菜市场里卖菜的阿姨都在小摊上贴着一张二维码。

爷爷不服气，说：“我也要学。”我教了他三遍：先打开手机，再对着二维码，然后写上多少钱，最后按一下。爷爷戴着老花镜，一步一步地记在小本子上。

第二天，他一个人去买菜，回来以后得意地说：“今天我一分现金都没带！”可是奶奶在旁边小声说：“你买的那把葱，多付了十块钱。”`,
      xp: 2,
      questions: [
        question(
          ["爷爷以前怎么买东西？", "How did Grandpa use to pay?"],
          ["用现金", "With cash"],
          [
            ["用手机", "By phone"],
            ["用银行卡", "By bank card"],
            ["让奶奶付钱", "He let Grandma pay"],
          ],
          ["第一句说爷爷“一直用现金买东西”。", "The first sentence says he always paid cash."],
        ),
        question(
          ["爷爷是怎么记住付钱的步骤的？", "How does Grandpa remember the steps?"],
          ["一步一步记在小本子上", "He writes them step by step in a notebook"],
          [
            ["让我每次都陪着他", "He has the narrator come every time"],
            ["在手机上录了下来", "He records them on the phone"],
            ["看了一遍就会了", "He learns it at a glance"],
          ],
          [
            "文中说他“一步一步地记在小本子上”。我教了他三遍，不是一遍。",
            "He writes each step in a notebook; the narrator had to teach it three times.",
          ],
        ),
        question(
          ["奶奶最后那句话说明了什么？", "What does Grandma's last remark show?"],
          ["爷爷还不太熟练，付错了钱", "Grandpa isn't quite there yet and paid too much"],
          [
            ["葱太贵了", "The spring onions were too dear"],
            ["奶奶也想学用手机", "Grandma wants to learn too"],
            ["爷爷带了现金", "Grandpa took cash after all"],
          ],
          ["奶奶说他“多付了十块钱”，说明他还没有完全学会。", "Grandma says he paid ten yuan too much: he has not quite learned it yet."],
        ),
      ],
    },
    {
      id: "chinese-the-volunteer-at-the-library",
      title: ["图书馆里的志愿者", "The Volunteer at the Library"],
      body: `我们城里的图书馆每个星期六下午都有一个中文故事会。讲故事的是一位退休的中文老师，大家都叫她陈老师。

陈老师讲故事的时候，声音一会儿大，一会儿小，还会学小动物叫。孩子们坐在地上，听得眼睛都不眨一下。故事讲完了，她还会教大家写故事里的一个字。

我问陈老师，为什么每个星期都来，又不拿钱。她说：“我教了一辈子书，看见孩子们喜欢中文，就是对我最好的回报。”`,
      xp: 2,
      questions: [
        question(
          ["中文故事会在什么时候？", "When is the Chinese story hour?"],
          ["每个星期六下午", "Every Saturday afternoon"],
          [
            ["每个星期天早上", "Every Sunday morning"],
            ["每天放学以后", "Every day after school"],
            ["每个月一次", "Once a month"],
          ],
          ["第一句说故事会在“每个星期六下午”。", "The first sentence says it is every Saturday afternoon."],
        ),
        question(
          ["故事讲完以后，陈老师还做什么？", "What does Teacher Chen do after the story?"],
          ["教大家写故事里的一个字", "She teaches a character from the story"],
          [
            ["给孩子们发糖", "She hands out sweets"],
            ["让孩子们自己讲故事", "She has the children tell stories"],
            ["带孩子们去借书", "She takes them to borrow books"],
          ],
          ["文中说：“故事讲完了，她还会教大家写故事里的一个字。”", "After the story she teaches a character from it."],
        ),
        question(
          ["陈老师觉得什么是“最好的回报”？", "What does Teacher Chen call her best reward?"],
          ["看见孩子们喜欢中文", "Seeing children love Chinese"],
          [
            ["图书馆给她的钱", "The library's pay"],
            ["孩子们送给她的花", "Flowers from the children"],
            ["别人叫她老师", "Being called teacher"],
          ],
          [
            "她说：“看见孩子们喜欢中文，就是对我最好的回报。”她来讲故事“又不拿钱”。",
            "She says seeing children love Chinese is her best reward; she takes no pay.",
          ],
        ),
      ],
    },
  ],
);

/** bridgeThreeCulture is the third bridge's reading unit about old customs and new. */
const bridgeThreeCulture = unitAfter(
  "heritage-register",
  "chinese-reading-heritage-3-culture",
  ["老故事，新故事", "Old Stories, New Stories"],
  [
    {
      id: "chinese-the-shadow-puppets",
      title: ["皮影戏", "The Shadow Puppets"],
      body: `寒假的时候，我跟爸爸回到了他的老家。村子里正好来了一个皮影戏班子，晚上在村口演戏。

一块白布挂在台上，后面点着灯。老艺人一边用手拿着小小的皮人动来动去，一边唱，白布上就出现了会走路、会打仗的人。台下的大人孩子看得哈哈大笑。

演完以后，老艺人让我到后台看。原来，那些皮人是用牛皮做的，上面画着漂亮的颜色。他说：“现在学这个的年轻人越来越少了。”我听了，心里有点难过。`,
      xp: 2,
      questions: [
        question(
          ["皮影戏是在哪里演的？", "Where is the shadow play performed?"],
          ["村口", "At the village entrance"],
          [
            ["城里的大剧院", "In a big city theatre"],
            ["学校的操场上", "On the school playground"],
            ["爸爸的家里", "In Dad's house"],
          ],
          ["第一段说戏班子“晚上在村口演戏”。", "The first paragraph says they perform at the village entrance."],
        ),
        question(
          ["皮人是用什么做的？", "What are the puppets made of?"],
          ["牛皮", "Cowhide"],
          [
            ["纸", "Paper"],
            ["木头", "Wood"],
            ["布", "Cloth"],
          ],
          ["文中说“那些皮人是用牛皮做的”。白布是挂在台上的。", "The puppets are cowhide; the cloth is the screen."],
        ),
        question(
          ["我为什么“心里有点难过”？", "Why does the narrator feel a little sad?"],
          ["学皮影戏的年轻人越来越少", "Fewer and fewer young people learn the art"],
          [
            ["戏不好看", "The play was dull"],
            ["老艺人生气了", "The old performer was angry"],
            ["寒假快结束了", "The holiday is nearly over"],
          ],
          [
            "老艺人说：“现在学这个的年轻人越来越少了。”我听了才难过。",
            "The old performer says fewer young people learn it, and that saddens the narrator.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-story-of-the-calendar-animals",
      title: ["十二种动物的故事", "The Story of the Twelve Animals"],
      body: `我的同学问我：“为什么中国人说自己属什么？”我就给他讲了奶奶讲给我听的故事。

很久以前，天上的大王说要选十二种动物，按到达的先后排名。老鼠个子小，就跳到牛的背上。快到的时候，它一下子跳下来，跑到了牛的前面，得了第一名。猫睡过了头，没有赶上，所以猫和老鼠到现在还是不和。

同学听完哈哈大笑，问我属什么。我说我属牛。他说：“那你可要小心老鼠！”`,
      xp: 2,
      questions: [
        question(
          ["老鼠是怎么得第一名的？", "How does the rat come first?"],
          ["跳到牛背上，快到时跳到牛前面", "It rides on the ox and jumps ahead at the end"],
          [
            ["它跑得最快", "It runs fastest"],
            ["它最早出门", "It sets off earliest"],
            ["大王最喜欢它", "The king likes it best"],
          ],
          ["文中说老鼠“跳到牛的背上”，快到时“跑到了牛的前面”。", "The rat rides on the ox and leaps ahead just before the end."],
        ),
        question(
          ["为什么十二种动物里没有猫？", "Why is the cat not among the twelve?"],
          ["猫睡过了头，没有赶上", "It overslept and missed it"],
          [
            ["猫不想去", "It did not want to go"],
            ["猫被牛挡住了", "The ox blocked it"],
            ["大王不喜欢猫", "The king disliked cats"],
          ],
          ["文中说：“猫睡过了头，没有赶上。”", "The text says the cat overslept and missed it."],
        ),
        question(
          ["同学说“那你可要小心老鼠”，是因为什么？", "Why does the friend tell the narrator to watch out for rats?"],
          ["我属牛，故事里老鼠骗了牛", "The narrator is an ox, and the rat tricked the ox"],
          [
            ["我家里有老鼠", "There are rats at home"],
            ["我很怕老鼠", "The narrator fears rats"],
            ["我属猫", "The narrator is a cat"],
          ],
          [
            "我说“我属牛”，而故事里老鼠跳在牛的背上，跑到了牛的前面，所以同学开玩笑。",
            "The narrator is an ox, and in the story the rat rode on the ox and beat it, hence the joke.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-tea-house",
      title: ["老茶馆", "The Old Teahouse"],
      body: `爸爸带我去了成都的一家老茶馆。茶馆里放着很多竹椅子，老人们坐在一起，一边喝茶，一边聊天，有的还在下棋。

一个师傅拿着长长的铜壶走过来，离茶碗还有一米远，就把热水倒了进去，一滴都没有洒出来。我看呆了，爸爸说：“这是真功夫。”

爸爸说，他小时候常常跟着爷爷来这里。那时候一碗茶只要几毛钱，现在贵了一些，可是这里的声音和味道，一点都没有变。`,
      xp: 2,
      questions: [
        question(
          ["茶馆里的老人们在做什么？", "What are the old people doing in the teahouse?"],
          ["喝茶、聊天、下棋", "Drinking tea, chatting and playing chess"],
          [
            ["唱歌、跳舞", "Singing and dancing"],
            ["看书、写字", "Reading and writing"],
            ["吃饭、睡觉", "Eating and sleeping"],
          ],
          ["文中说他们“一边喝茶，一边聊天，有的还在下棋”。", "They drink tea, chat, and some play chess."],
        ),
        question(
          ["为什么我“看呆了”？", "Why is the narrator spellbound?"],
          ["师傅隔着一米远倒水，一滴都没有洒", "The man pours from a metre away without spilling a drop"],
          [
            ["茶馆里的人太多了", "The teahouse is too crowded"],
            ["茶的颜色很奇怪", "The tea is a strange colour"],
            ["爸爸下棋赢了", "Dad won at chess"],
          ],
          ["师傅“离茶碗还有一米远”就倒水，“一滴都没有洒出来”。", "He pours from a metre away without spilling a drop."],
        ),
        question(
          ["爸爸觉得茶馆哪里没有变？", "What does Dad say has not changed?"],
          ["这里的声音和味道", "Its sounds and smells"],
          [
            ["茶的价钱", "The price of tea"],
            ["倒茶的师傅", "The man pouring the tea"],
            ["爷爷常坐的椅子", "Grandpa's usual chair"],
          ],
          [
            "爸爸说茶“现在贵了一些，可是这里的声音和味道，一点都没有变”。",
            "Dad says the tea costs more now, but the sounds and smells are unchanged.",
          ],
        ),
      ],
    },
    {
      id: "chinese-writing-with-a-brush",
      title: ["第一次写毛笔字", "Writing with a Brush for the First Time"],
      body: `中文学校新开了一门书法课。第一节课，老师先教我们怎么拿毛笔：手要直，笔要立，手心里像握着一个鸡蛋。

我写的第一个字是“永”。老师说，这个字里有写字最重要的几种笔画。我写了好几遍，不是太粗，就是太歪，纸上还滴了好多墨。

老师看了我的字，没有批评我，只是说：“写字和做人一样，要一笔一画，慢慢来。”回家以后，我把写得最好的一张贴在了床头。`,
      xp: 2,
      questions: [
        question(
          ["老师说拿毛笔的时候，手心里像握着什么？", "What does the teacher say the palm should feel like it holds?"],
          ["一个鸡蛋", "An egg"],
          [
            ["一个苹果", "An apple"],
            ["一块石头", "A stone"],
            ["一张纸", "A sheet of paper"],
          ],
          ["老师说“手心里像握着一个鸡蛋”。", "The teacher says the palm should feel as if holding an egg."],
        ),
        question(
          ["为什么第一个字写“永”？", "Why is 永 the first character?"],
          ["它有写字最重要的几种笔画", "It holds the most important kinds of stroke"],
          [
            ["它的笔画最少", "It has the fewest strokes"],
            ["它是我的名字", "It is the narrator's name"],
            ["它最好看", "It is the prettiest"],
          ],
          ["老师说，“永”字里有写字最重要的几种笔画。", "The teacher says 永 contains the most important strokes."],
        ),
        question(
          ["老师那句话是什么意思？", "What does the teacher's remark mean?"],
          ["做事要认真，不能着急", "Do things carefully and don't rush"],
          [
            ["我的字写得太差了", "The writing is terrible"],
            ["以后不要再写了", "Stop writing"],
            ["写字比做人难", "Writing is harder than being a good person"],
          ],
          [
            "老师说要“一笔一画，慢慢来”，是让我认真、不着急。他“没有批评我”。",
            "The teacher means take care and go slowly; there is no criticism.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-wedding-in-the-village",
      title: ["村里的婚礼", "The Village Wedding"],
      body: `表哥要结婚了，我们全家从国外飞回去参加他的婚礼。婚礼在表哥的老家，村子里的人几乎都来了。

院子里摆了二十多张桌子，大人们忙着做饭，孩子们跑来跑去。门上贴着大红的“喜”字，表哥穿着新衣服，脸上一直在笑。

最热闹的是吃饭的时候。一道菜接着一道菜，好像永远也上不完。一位不认识的老人拉着我的手说：“你就是从外国回来的那个孩子吧？长这么大了！”我这才知道，村子里的人都记得我们家。`,
      xp: 2,
      questions: [
        question(
          ["我们为什么回国？", "Why does the family fly back?"],
          ["参加表哥的婚礼", "For the cousin's wedding"],
          [
            ["过春节", "For the Spring Festival"],
            ["看生病的奶奶", "To see a sick grandmother"],
            ["去村子里旅游", "For a holiday in the village"],
          ],
          ["第一句说：“我们全家从国外飞回去参加他的婚礼。”", "The first sentence says they fly back for the cousin's wedding."],
        ),
        question(
          ["门上贴着什么字？", "What character is on the door?"],
          ["“喜”", "喜, joy"],
          [
            ["“福”", "福, fortune"],
            ["“春”", "春, spring"],
            ["“家”", "家, home"],
          ],
          ["文中说“门上贴着大红的‘喜’字”。", "The text says a big red 喜 is on the door."],
        ),
        question(
          ["从老人的话里，我知道了什么？", "What does the old man's remark tell the narrator?"],
          ["村子里的人都记得我们家", "The village remembers the family"],
          [
            ["老人是我的爷爷", "He is the narrator's grandfather"],
            ["我长得不像中国人", "The narrator doesn't look Chinese"],
            ["老人想去外国", "He wants to go abroad"],
          ],
          ["最后一句说：“我这才知道，村子里的人都记得我们家。”", "The last sentence says the narrator learns the village remembers them."],
        ),
      ],
    },
    {
      id: "chinese-grandmas-old-songs",
      title: ["奶奶的老歌", "Grandma's Old Songs"],
      body: `奶奶年轻的时候在工厂里工作，下班以后最喜欢唱歌。她会唱很多老歌，有的歌比我爸爸的年纪还大。

我小时候，奶奶每天晚上都给我唱歌，我常常没听完就睡着了。后来我长大了，去外国读书，就很少听到她唱了。

上个月，我在网上找到了一首奶奶常唱的歌，放给她听。奶奶听着听着，就跟着唱了起来，眼睛里有泪光。她说：“这首歌，我已经三十年没有听到了。”`,
      xp: 2,
      questions: [
        question(
          ["奶奶年轻的时候在哪里工作？", "Where did Grandma work when young?"],
          ["工厂", "In a factory"],
          [
            ["学校", "At a school"],
            ["医院", "At a hospital"],
            ["商店", "In a shop"],
          ],
          ["第一句说：“奶奶年轻的时候在工厂里工作。”", "The first sentence says she worked in a factory."],
        ),
        question(
          ["为什么后来我很少听到奶奶唱歌？", "Why did the narrator rarely hear her sing later?"],
          ["我去外国读书了", "The narrator went abroad to study"],
          [
            ["奶奶不会唱了", "Grandma forgot how to sing"],
            ["奶奶生病了", "Grandma fell ill"],
            ["我不喜欢听了", "The narrator stopped liking it"],
          ],
          ["文中说：“后来我长大了，去外国读书，就很少听到她唱了。”", "The narrator went abroad to study and rarely heard her."],
        ),
        question(
          ["奶奶听歌的时候，为什么眼睛里有泪光？", "Why are there tears in Grandma's eyes?"],
          ["三十年没听到的老歌让她想起了过去", "A song unheard for thirty years brings back the past"],
          [
            ["歌声太大了", "The song is too loud"],
            ["她不喜欢这首歌", "She dislikes the song"],
            ["她唱错了", "She sang it wrong"],
          ],
          [
            "奶奶说：“这首歌，我已经三十年没有听到了。”老歌让她想起了以前的日子。",
            "She has not heard the song in thirty years; it brings back old days.",
          ],
        ),
      ],
    },
  ],
);

/** bridgeThreeNature is the third bridge's reading unit about nature around us. */
const bridgeThreeNature = unitAfter(
  "heritage-register",
  "chinese-reading-heritage-3-nature",
  ["身边的自然", "Nature Around Us"],
  [
    {
      id: "chinese-the-swallows-return",
      title: ["燕子回来了", "The Swallows Come Back"],
      body: `每年春天，都有一对燕子飞到外公家的屋顶下面做窝。外公说，它们已经连着来了五年了。

燕子用嘴衔来泥和小草，一点一点地把窝做好。过了不久，窝里就多了几只小燕子，它们张着黄黄的小嘴，等着爸爸妈妈喂。

到了秋天，天气冷了，燕子一家就飞到南方去了。外公每年都在等它们。他说：“只要燕子回来了，春天就真的来了。”`,
      xp: 2,
      questions: [
        question(
          ["燕子在哪里做窝？", "Where do the swallows build their nest?"],
          ["外公家的屋顶下面", "Under the eaves of Grandpa's house"],
          [
            ["院子里的大树上", "In the big tree in the yard"],
            ["河边的草地里", "In the grass by the river"],
            ["学校的房顶上", "On the school roof"],
          ],
          ["第一句说燕子“飞到外公家的屋顶下面做窝”。", "The first sentence says they nest under Grandpa's eaves."],
        ),
        question(
          ["燕子用什么做窝？", "What do the swallows build with?"],
          ["泥和小草", "Mud and grass"],
          [
            ["树叶和花", "Leaves and flowers"],
            ["小石头", "Pebbles"],
            ["外公给的布", "Cloth from Grandpa"],
          ],
          ["文中说燕子“用嘴衔来泥和小草”。", "They carry mud and grass in their beaks."],
        ),
        question(
          ["秋天的时候，燕子为什么飞走？", "Why do the swallows leave in autumn?"],
          ["天气冷了，它们飞到南方去", "It turns cold and they fly south"],
          [
            ["外公把窝拿走了", "Grandpa removed the nest"],
            ["小燕子长大了不要家了", "The young no longer want a home"],
            ["它们找到了新的家", "They found a new home"],
          ],
          ["文中说：“到了秋天，天气冷了，燕子一家就飞到南方去了。”", "When it turns cold in autumn they fly south."],
        ),
      ],
    },
    {
      id: "chinese-why-the-leaves-change-colour",
      title: ["叶子为什么会变色", "Why Leaves Change Colour"],
      body: `秋天到了，公园里的树叶有的变黄了，有的变红了。妹妹问我：“叶子为什么会变颜色？”

我在书上看到过。叶子里有一种绿色的东西，能帮树把阳光变成养料。夏天阳光多，叶子是绿的。到了秋天，天气变冷，白天变短，这种绿色的东西就慢慢少了，叶子里本来就有的黄色和红色就露了出来。

妹妹听完，拾起一片红叶子，说：“原来它一直都是红的，只是以前藏起来了。”`,
      xp: 2,
      questions: [
        question(
          ["夏天的时候，叶子为什么是绿的？", "Why are leaves green in summer?"],
          ["叶子里有很多绿色的东西", "They are full of a green substance"],
          [
            ["树喜欢绿色", "Trees like green"],
            ["夏天下雨多", "It rains a lot in summer"],
            ["有人给叶子上了颜色", "Someone painted them"],
          ],
          ["文中说叶子里有一种绿色的东西，“夏天阳光多，叶子是绿的”。", "A green substance fills the leaves in the sunny summer."],
        ),
        question(
          ["秋天叶子变色，是因为什么？", "Why do leaves change colour in autumn?"],
          ["绿色的东西少了，黄色和红色露了出来", "The green fades and the yellow and red show"],
          [
            ["叶子生病了", "The leaves are ill"],
            ["秋天的雨是红色的", "Autumn rain is red"],
            ["树要把叶子送给别人", "The trees give their leaves away"],
          ],
          [
            "秋天“这种绿色的东西就慢慢少了”，叶子里本来就有的黄色和红色“就露了出来”。",
            "The green fades, revealing the yellow and red already there.",
          ],
        ),
        question(
          ["妹妹说“以前藏起来了”，指的是什么？", 'What does the sister mean by "hidden before"?'],
          ["红色本来就在叶子里，只是被绿色盖住了", "The red was always in the leaf, covered by the green"],
          [
            ["有人把红叶子藏起来了", "Someone hid the red leaves"],
            ["红叶子以前在树后面", "The red leaf was behind the tree"],
            ["她以前没来过公园", "She had never been to the park"],
          ],
          [
            "黄色和红色是“叶子里本来就有的”，以前被绿色盖住了，所以看不见。",
            "The colours were in the leaf all along, hidden by the green.",
          ],
        ),
      ],
    },
    {
      id: "chinese-a-night-of-stars",
      title: ["看星星的夜晚", "A Night of Stars"],
      body: `暑假，我们一家去山里住了两天。城里晚上灯太亮，很难看见星星；可是在山里，天一黑，满天都是星星。

爸爸指着天上说：“那七颗星连在一起，像一把汤匙，叫北斗七星。”他又告诉我，从汤匙口上那两颗星往前看，就能找到北极星。以前的人在夜里走路，就是看着北极星找方向的。

那天晚上，我躺在草地上，看了很久很久。我想，几千年前的人看见的，也是这样的星空吧。`,
      xp: 2,
      questions: [
        question(
          ["为什么在城里很难看见星星？", "Why are stars hard to see in the city?"],
          ["城里晚上灯太亮", "City lights are too bright at night"],
          [
            ["城里的天总是下雨", "It always rains in the city"],
            ["城里没有星星", "There are no stars over the city"],
            ["城里的楼太高", "The buildings are too tall"],
          ],
          ["第一段说：“城里晚上灯太亮，很难看见星星。”", "The first paragraph says city lights are too bright."],
        ),
        question(
          ["北斗七星像什么？", "What does the Big Dipper look like?"],
          ["一把汤匙", "A ladle"],
          [
            ["一条河", "A river"],
            ["一只鸟", "A bird"],
            ["一个碗", "A bowl"],
          ],
          ["爸爸说那七颗星“连在一起，像一把汤匙”。", "Dad says the seven stars together look like a ladle."],
        ),
        question(
          ["以前的人怎么在夜里找方向？", "How did people find their way at night long ago?"],
          ["看北极星", "By the Pole Star"],
          [
            ["看月亮", "By the moon"],
            ["看地图", "By a map"],
            ["问路上的人", "By asking passers-by"],
          ],
          ["文中说：“以前的人在夜里走路，就是看着北极星找方向的。”", "People used the Pole Star to find their way."],
        ),
      ],
    },
    {
      id: "chinese-the-ants-move-house",
      title: ["蚂蚁搬家", "The Ants Move House"],
      body: `放学的路上，我看见地上有一长队蚂蚁，每只都背着一点白色的东西，往高处走。

我蹲下来看了很久。奶奶走过来说：“蚂蚁搬家，大雨要来了。”我不太相信，可是到了晚上，天上真的下起了大雨。

第二天，我问科学老师这是为什么。老师说，下雨以前，空气里的水多了，蚂蚁能感觉到，就会把家搬到高的地方，不让雨水把家冲坏。奶奶没有学过科学，可是她从生活里知道了这个道理。`,
      xp: 2,
      questions: [
        question(
          ["蚂蚁背着东西往哪里走？", "Where are the ants carrying things?"],
          ["往高处", "Uphill, to higher ground"],
          [
            ["往河边", "To the river"],
            ["往我家里", "Into the narrator's house"],
            ["往低处", "Downhill"],
          ],
          ["第一句说蚂蚁“往高处走”。", "The first sentence says they go to higher ground."],
        ),
        question(
          ["蚂蚁为什么在下雨以前搬家？", "Why do ants move before rain?"],
          ["怕雨水把家冲坏", "So the rain won't wash their home away"],
          [
            ["它们找到了更多的吃的", "They found more food"],
            ["它们不喜欢旧家", "They dislike their old home"],
            ["有人把它们的家拿走了", "Someone took their home"],
          ],
          [
            "老师说，蚂蚁“就会把家搬到高的地方，不让雨水把家冲坏”。",
            "The teacher says they move high so the rain won't wash their home away.",
          ],
        ),
        question(
          ["最后一句说明了什么？", "What does the last sentence show?"],
          ["奶奶从生活里懂得了科学的道理", "Grandma learned the science from life"],
          [
            ["奶奶的话都是对的", "Everything Grandma says is right"],
            ["科学老师不如奶奶", "The teacher knows less than Grandma"],
            ["奶奶上过科学课", "Grandma took a science class"],
          ],
          ["文中说：“奶奶没有学过科学，可是她从生活里知道了这个道理。”", "Grandma never studied science but learned this from life."],
        ),
      ],
    },
    {
      id: "chinese-the-tree-dad-planted",
      title: ["爸爸种的树", "The Tree Dad Planted"],
      body: `我出生那年，爸爸在院子里种了一棵小树。他说，这棵树和我一样大。

我每长高一点，那棵树也长高一点。我五岁的时候，它已经比我高了；我十岁的时候，它已经比房子高了。夏天，我们在树下吃西瓜；秋天，我们一起扫地上的叶子。

今年我要去外地上大学了。走以前，我和爸爸在树下照了一张相。爸爸说：“你走了，它还在这里，替我们看着这个家。”`,
      xp: 2,
      questions: [
        question(
          ["爸爸是什么时候种的这棵树？", "When did Dad plant the tree?"],
          ["我出生那年", "The year the narrator was born"],
          [
            ["我五岁的时候", "When the narrator was five"],
            ["我十岁的时候", "When the narrator was ten"],
            ["我上大学那年", "The year the narrator started university"],
          ],
          ["第一句说：“我出生那年，爸爸在院子里种了一棵小树。”", "The first sentence says he planted it the year the narrator was born."],
        ),
        question(
          ["我十岁的时候，树长得怎么样了？", "How big was the tree when the narrator was ten?"],
          ["比房子还高", "Taller than the house"],
          [
            ["和我一样高", "As tall as the narrator"],
            ["还没有我高", "Shorter than the narrator"],
            ["被风吹倒了", "Blown over by the wind"],
          ],
          [
            "文中说：“我十岁的时候，它已经比房子高了。”比我高是五岁的时候。",
            "At ten it was taller than the house; at five it was taller than the narrator.",
          ],
        ),
        question(
          ["爸爸最后那句话是什么意思？", "What does Dad's last remark mean?"],
          ["树会一直留在家里，像家人一样", "The tree stays at home, like one of the family"],
          [
            ["爸爸想把树卖了", "Dad wants to sell the tree"],
            ["树会跟着我去上大学", "The tree will follow the narrator"],
            ["爸爸不想让我走", "Dad doesn't want the narrator to go"],
          ],
          ["爸爸说树会“替我们看着这个家”，像家里的一个人一样留下来。", "Dad says the tree will watch over the home, staying like family."],
        ),
      ],
    },
    {
      id: "chinese-the-cleanest-beach",
      title: ["最干净的海边", "The Cleanest Beach"],
      body: `放假的时候，我们去海边玩。沙子很白，海水很蓝，可是沙滩上有很多塑料瓶和袋子。

一位老人提着一个大口袋，一边走，一边拾地上的垃圾。我问他是不是在这里工作，他说不是，他只是住在附近，每天早上都来拾一个小时。

我和弟弟也拿了一个口袋，跟着他一起拾。一个早上，我们拾了满满两袋。老人说：“海是大家的，每个人拾一点，它就会干净很多。”那天下午，我觉得那里的海比哪里都美。`,
      xp: 2,
      questions: [
        question(
          ["沙滩上有什么不好的地方？", "What is wrong with the beach?"],
          ["有很多塑料瓶和袋子", "It is littered with plastic bottles and bags"],
          [
            ["沙子太黑了", "The sand is too dark"],
            ["海水太冷了", "The water is too cold"],
            ["人太多了", "It is too crowded"],
          ],
          ["第一段说：“沙滩上有很多塑料瓶和袋子。”", "The first paragraph says there are many plastic bottles and bags."],
        ),
        question(
          ["那位老人是做什么的？", "Who is the old man?"],
          ["住在附近，每天自己来拾垃圾", "A local who picks up litter each day on his own"],
          [
            ["在海边工作的人", "A beach worker"],
            ["卖东西的人", "A vendor"],
            ["我们的外公", "The narrator's grandfather"],
          ],
          [
            "他说他不在这里工作，“只是住在附近，每天早上都来拾一个小时”。",
            "He says he is not paid; he lives nearby and comes every morning.",
          ],
        ),
        question(
          ["为什么我觉得那里的海“比哪里都美”？", "Why does the beach seem the most beautiful?"],
          ["我们自己出力让它变干净了", "The narrator helped make it clean"],
          [
            ["那天下午天气特别好", "The afternoon weather was lovely"],
            ["那里的沙子最白", "Its sand is whitest"],
            ["老人送了我一个口袋", "The old man gave a bag"],
          ],
          [
            "我们“拾了满满两袋”，自己出了力，所以觉得这片海特别美。",
            "Having filled two bags themselves, the narrator sees the beach as most beautiful.",
          ],
        ),
      ],
    },
  ],
);

/** bridgeThreeReading are the further reading units of heritage bridge 3. */
export const bridgeThreeReading = [bridgeThreeCity, bridgeThreeCulture, bridgeThreeNature];
