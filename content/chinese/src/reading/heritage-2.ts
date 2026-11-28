// More reading units of heritage bridge 2 (docs/chinese-curriculum.md §8.2): passages for children and adults who speak
// Chinese, in the characters the bridge has taught, each with a short check.

import { question, unitAfter } from "./kit.ts";

/** bridgeTwoNeighbours is the second bridge's reading unit about neighbours and friends. */
const bridgeTwoNeighbours = unitAfter(
  "heritage-written-forms",
  "chinese-reading-heritage-2-neighbours",
  ["邻居和朋友", "Neighbours and Friends"],
  [
    {
      id: "chinese-the-new-neighbour",
      title: ["新来的邻居", "The New Neighbour"],
      body: `上个星期，我家对面搬来了一家人。他们有一个男孩，和我一样大，可是他不会说这里的话，每天都一个人在院子里拍球。

妈妈说：“你去和他玩吧，你会说中文呀。”我走过去，用中文问他：“你叫什么名字？”他眼睛一亮，说：“我叫小林！你也会说中文？”

现在，我们每天放学都一起玩。我教他说这里的话，他教我下中国象棋。我们说好了，谁学得快，谁就是老师。`,
      xp: 2,
      questions: [
        question(
          ["小林为什么每天一个人拍球？", "Why does Xiao Lin play ball alone every day?"],
          ["他不会说这里的话", "He cannot speak the local language"],
          [
            ["他不喜欢和别人玩", "He does not like playing with others"],
            ["他的家人不让他出门", "His family keeps him indoors"],
            ["他刚学会拍球", "He has just learned to bounce a ball"],
          ],
          [
            "第一段说他“不会说这里的话，每天都一个人在院子里拍球”。",
            "The first paragraph says he cannot speak the local language and plays alone.",
          ],
        ),
        question(
          ["小林听到我说中文，怎么样？", "How does Xiao Lin react when the narrator speaks Chinese?"],
          ["眼睛一亮，很高兴", "His eyes light up with delight"],
          [
            ["很害怕，跑回了家", "He is scared and runs home"],
            ["没有听懂", "He does not understand"],
            ["不想说话", "He does not want to talk"],
          ],
          ["文中说：“他眼睛一亮，说：‘我叫小林！你也会说中文？’”", "The text says his eyes lit up."],
        ),
        question(
          ["我们“说好了”什么？", "What did the two boys agree on?"],
          ["谁学得快，谁就是老师", "Whoever learns faster becomes the teacher"],
          [
            ["每天都下象棋", "To play chess every day"],
            ["只说中文", "To speak only Chinese"],
            ["一起去上中文课", "To go to Chinese class together"],
          ],
          ["最后一句说：“谁学得快，谁就是老师。”", "The last sentence says whoever learns faster will be the teacher."],
        ),
      ],
    },
    {
      id: "chinese-grandpa-wang-downstairs",
      title: ["楼下的王爷爷", "Grandpa Wang Downstairs"],
      body: `我家楼下住着王爷爷，他一个人住，儿女都在别的城市。王爷爷每天早上在楼前的空地上打太极拳，打完了就坐在那里看书。

有一次，我看见他提着两大袋米，走得很慢。我跑过去说：“王爷爷，我帮您拿吧。”从那以后，我每个星期都帮他买一次东西。

王爷爷说他没有什么能送给我，就教我写毛笔字。现在，我写的“春”字已经贴在他家的门上了。`,
      xp: 2,
      questions: [
        question(
          ["王爷爷为什么一个人住？", "Why does Grandpa Wang live alone?"],
          ["他的儿女都在别的城市", "His children live in other cities"],
          [
            ["他喜欢安静", "He likes quiet"],
            ["他刚搬来", "He has just moved in"],
            ["他没有家人", "He has no family"],
          ],
          ["第一句说：“他一个人住，儿女都在别的城市。”", "The first sentence says his children live in other cities."],
        ),
        question(
          ["我是怎么开始帮王爷爷的？", "How does the narrator start helping Grandpa Wang?"],
          ["看见他提着两大袋米走得很慢", "On seeing him carry two big bags of rice slowly"],
          [
            ["王爷爷请我帮他", "Grandpa Wang asked for help"],
            ["妈妈让我去帮他", "Mum sent the narrator"],
            ["王爷爷生病了", "Grandpa Wang fell ill"],
          ],
          [
            "文中说：“我看见他提着两大袋米，走得很慢。我跑过去说：‘我帮您拿吧。’”",
            "The narrator saw him struggling and offered to carry the rice.",
          ],
        ),
        question(
          ["王爷爷送给我什么？", "What does Grandpa Wang give the narrator?"],
          ["教我写毛笔字", "He teaches brush calligraphy"],
          [
            ["送我一本书", "He gives a book"],
            ["教我打太极拳", "He teaches tai chi"],
            ["送我一袋米", "He gives a bag of rice"],
          ],
          ["文中说：“王爷爷说他没有什么能送给我，就教我写毛笔字。”", "He says he has nothing to give, so he teaches calligraphy."],
        ),
      ],
    },
    {
      id: "chinese-the-group-chat",
      title: ["家里的群", "The Family Group Chat"],
      body: `我们家有一个手机群，群里有爷爷奶奶、爸爸妈妈、叔叔阿姨，还有住在外国的我。每天晚上，群里都很热闹。

奶奶不会打字，就发语音。她说话很快，还带着家乡口音，我常常要听两三遍才明白。有一次她说“明天来吃饭”，我听成了“明天去爬山”，还问她要不要带水。

大家都笑了。现在我听奶奶的语音，已经不用听两遍了。我想，这也是一种学习吧。`,
      xp: 2,
      questions: [
        question(
          ["奶奶为什么发语音？", "Why does Grandma send voice messages?"],
          ["她不会打字", "She cannot type"],
          [
            ["她喜欢听自己说话", "She likes hearing herself"],
            ["她的手机坏了", "Her phone is broken"],
            ["她要练习说普通话", "She is practising Mandarin"],
          ],
          ["文中说：“奶奶不会打字，就发语音。”", "The text says Grandma cannot type, so she sends voice messages."],
        ),
        question(
          ["我把“明天来吃饭”听成了什么？", 'What did the narrator mishear "come to dinner tomorrow" as?'],
          ["明天去爬山", "Go climbing tomorrow"],
          [
            ["明天去买菜", "Go shopping tomorrow"],
            ["明天来学习", "Come to study tomorrow"],
            ["明天来喝茶", "Come for tea tomorrow"],
          ],
          ["文中说：“我听成了‘明天去爬山’，还问她要不要带水。”", 'The narrator heard "go climbing" and asked about water.'],
        ),
        question(
          ["最后一句说“这也是一种学习”，指的是什么？", 'What does "this is a kind of learning too" refer to?'],
          ["听懂奶奶带口音的语音", "Understanding Grandma's accented messages"],
          [
            ["学会打字", "Learning to type"],
            ["学会爬山", "Learning to climb"],
            ["学做饭", "Learning to cook"],
          ],
          [
            "我现在听奶奶的语音不用听两遍了，听懂她的口音就是我学到的东西。",
            "Understanding her accent without replaying is what the narrator has learned.",
          ],
        ),
      ],
    },
    {
      id: "chinese-a-friend-from-school",
      title: ["中文学校的朋友", "A Friend from Chinese School"],
      body: `我每个星期六上午去中文学校。在那里，我认识了好朋友丽丽。她家在城的东边，我家在西边，平时很少见面。

丽丽的中文说得比我好，可是她的字写得没有我好看。每次上课，我们就坐在一起：她帮我练习说话，我帮她写字。

去年丽丽搬到了很远的地方。我们就每个星期用中文写一封信。老师说，我们的信是全班写得最好的作文。`,
      xp: 2,
      questions: [
        question(
          ["我和丽丽平时为什么很少见面？", "Why do the narrator and Lili rarely meet?"],
          ["两家一个在东边，一个在西边", "One lives in the east of town, the other in the west"],
          [
            ["丽丽不喜欢出门", "Lili does not like going out"],
            ["我们不在一个班", "They are in different classes"],
            ["丽丽很忙", "Lili is busy"],
          ],
          ["文中说：“她家在城的东边，我家在西边，平时很少见面。”", "The text says they live on opposite sides of town."],
        ),
        question(
          ["上课的时候，我帮丽丽做什么？", "What does the narrator help Lili with in class?"],
          ["写字", "Writing characters"],
          [
            ["说话", "Speaking"],
            ["读书", "Reading"],
            ["做作业", "Homework"],
          ],
          ["文中说：“她帮我练习说话，我帮她写字。”", "The text says the narrator helps with writing."],
        ),
        question(
          ["丽丽搬走以后，我们怎么联系？", "How do they keep in touch after Lili moves?"],
          ["每个星期用中文写一封信", "They write a letter in Chinese every week"],
          [
            ["每天打电话", "They phone every day"],
            ["每个星期见一次面", "They meet weekly"],
            ["在中文学校见面", "They meet at Chinese school"],
          ],
          ["文中说：“我们就每个星期用中文写一封信。”", "The text says they write a Chinese letter each week."],
        ),
      ],
    },
    {
      id: "chinese-the-parents-meeting",
      title: ["家长会", "The Parents' Evening"],
      body: `女儿的学校开家长会，我去了。老师用这里的话说得很快，我听懂了一半，另一半是女儿在我耳边小声说给我听的。

我以前觉得，女儿只说这里的话，不会说中文也没关系。可是那天回家的路上，女儿问我：“妈妈，你小时候上学是什么样子的？”我用中文讲了很久，她听得很认真。

那天晚上我想明白了：中文是我们两个人之间的一座桥。从那以后，我每天晚上都和她说半个小时中文。`,
      xp: 2,
      questions: [
        question(
          ["家长会上，我是怎么听懂老师的话的？", "How does the mother follow the teacher at the meeting?"],
          ["一半自己听懂，一半靠女儿小声说给我听", "Half on her own, half by her daughter's whispered translation"],
          [
            ["老师说得很慢", "The teacher spoke slowly"],
            ["老师说的是中文", "The teacher spoke Chinese"],
            ["全都没有听懂", "She understood nothing"],
          ],
          [
            "文中说：“我听懂了一半，另一半是女儿在我耳边小声说给我听的。”",
            "The text says she understood half, and her daughter whispered the rest.",
          ],
        ),
        question(
          ["回家的路上，女儿问了我什么？", "What does the daughter ask on the way home?"],
          ["我小时候上学是什么样子的", "What school was like when her mother was a child"],
          [
            ["家长会开得怎么样", "How the meeting went"],
            ["老师说了什么", "What the teacher said"],
            ["晚上吃什么", "What is for dinner"],
          ],
          ["女儿问：“妈妈，你小时候上学是什么样子的？”", "The daughter asks what school was like for her mother."],
        ),
        question(
          ["我说“中文是我们两个人之间的一座桥”，是什么意思？", 'What does "Chinese is a bridge between us" mean?'],
          ["中文能让我和女儿更亲近", "Chinese brings mother and daughter closer"],
          [
            ["中文很难学", "Chinese is hard to learn"],
            ["女儿要去中国上学", "The daughter will study in China"],
            ["我们家门前有一座桥", "There is a bridge outside their home"],
          ],
          [
            "女儿用心听我用中文讲小时候的事，我明白了中文能把我们连在一起。",
            "Hearing her daughter listen to her stories in Chinese, she sees the language joins them.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-chess-players-in-the-park",
      title: ["公园里下棋的人", "The Chess Players in the Park"],
      body: `我家附近的公园里，每天下午都有几位老人下中国象棋。他们说着不同地方的话，有的说广东话，有的说上海话，可是一下起棋来，谁也不说话了。

爸爸以前也常去看。他说，在外国，能和说中文的人坐在一起，就像回到了家乡。

后来爸爸也开始下棋了。他下得不好，常常输，可是每次回家都很开心。妈妈问他：“输了还这么高兴？”爸爸笑着说：“我去又不是为了下棋。”`,
      xp: 2,
      questions: [
        question(
          ["公园里的老人说什么话？", "What do the old men in the park speak?"],
          ["不同地方的话", "Different regional tongues"],
          [
            ["都说普通话", "All speak Mandarin"],
            ["都说这里的话", "All speak the local language"],
            ["都说上海话", "All speak Shanghainese"],
          ],
          ["文中说：“他们说着不同地方的话，有的说广东话，有的说上海话。”", "The text says they speak different regional tongues."],
        ),
        question(
          ["爸爸觉得和他们坐在一起像什么？", "What does sitting with them feel like to Dad?"],
          ["像回到了家乡", "Like being back home"],
          [
            ["像回到了学校", "Like being back at school"],
            ["像在上课", "Like a lesson"],
            ["像在打球", "Like a match"],
          ],
          ["爸爸说：“能和说中文的人坐在一起，就像回到了家乡。”", "Dad says it feels like being home."],
        ),
        question(
          ["爸爸说“我去又不是为了下棋”，意思是什么？", 'What does Dad mean by "I\'m not there for the chess"?'],
          ["他去公园是为了和大家在一起", "He goes for the company"],
          [
            ["他不会下棋", "He cannot play chess"],
            ["他不想再去了", "He will not go again"],
            ["他其实下得最好", "He actually plays best of all"],
          ],
          ["爸爸常常输，回家还很开心，因为他要的是和说中文的人坐在一起。", "He loses but is happy: he goes to be among Chinese speakers."],
        ),
      ],
    },
  ],
);

/** bridgeTwoJourneys is the second bridge's reading unit about journeys away from home. */
const bridgeTwoJourneys = unitAfter(
  "heritage-written-forms",
  "chinese-reading-heritage-2-journeys",
  ["出门在外", "Out and About"],
  [
    {
      id: "chinese-lost-at-the-airport",
      title: ["在机场走丢了", "Lost at the Airport"],
      body: `那年我八岁，和妈妈一起回中国。到了北京的机场，人特别多，我只看了一会儿窗外的飞机，回头就找不到妈妈了。

我很害怕，想哭。这时候，一位穿着蓝衣服的阿姨走过来，用中文问我：“小朋友，你怎么了？”我说：“我找不到妈妈了。”

阿姨带我到服务台，用广播找人。没过多久，妈妈就跑来了。她抱着我说：“以后要拉着妈妈的手。”那天我才知道，会说中文有多重要。`,
      xp: 2,
      questions: [
        question(
          ["我是怎么和妈妈走散的？", "How does the child get separated from Mum?"],
          ["看了一会儿窗外的飞机，回头就找不到她了", "Looking at the planes for a moment, then turning round to find her gone"],
          [
            ["我自己跑去买东西", "Running off to buy something"],
            ["妈妈去打电话了", "Mum went to make a call"],
            ["我在机场睡着了", "Falling asleep at the airport"],
          ],
          [
            "文中说：“我只看了一会儿窗外的飞机，回头就找不到妈妈了。”",
            "The text says the child looked at the planes and lost sight of Mum.",
          ],
        ),
        question(
          ["那位阿姨是怎么帮我找到妈妈的？", "How does the woman help find Mum?"],
          ["带我到服务台，用广播找人", "She takes the child to the desk and has Mum paged"],
          [
            ["带我去机场外面找", "She searches outside"],
            ["给妈妈打电话", "She phones Mum"],
            ["让我在原地等", "She tells the child to wait"],
          ],
          ["文中说：“阿姨带我到服务台，用广播找人。”", "The text says she took the child to the desk to page Mum."],
        ),
        question(
          ["那天我知道了什么？", "What did the child learn that day?"],
          ["会说中文有多重要", "How much speaking Chinese matters"],
          [
            ["机场有多大", "How big the airport is"],
            ["飞机有多快", "How fast planes are"],
            ["北京的人有多少", "How many people live in Beijing"],
          ],
          ["最后一句说：“那天我才知道，会说中文有多重要。”", "The last sentence says the child learned how much Chinese matters."],
        ),
      ],
    },
    {
      id: "chinese-the-night-train",
      title: ["夜里的火车", "The Night Train"],
      body: `去年夏天，我们一家从北京坐火车去西安。火车晚上八点开，第二天早上才到。

车上的床很窄，分上中下三层，我睡在最上面。对面的一位叔叔给我们讲西安的故事：古时候的城墙、钟楼，还有好吃的面食。

夜里我醒了一次，听见火车一直在响，窗外一片黑，只有远处有几点灯光。我想，这些灯下面，也住着和我一样的孩子吧。`,
      xp: 2,
      questions: [
        question(
          ["我们坐火车从哪里到哪里？", "Where does the family travel by train?"],
          ["从北京到西安", "From Beijing to Xi'an"],
          [
            ["从西安到北京", "From Xi'an to Beijing"],
            ["从上海到北京", "From Shanghai to Beijing"],
            ["从北京到上海", "From Beijing to Shanghai"],
          ],
          ["第一句说：“我们一家从北京坐火车去西安。”", "The first sentence says they go from Beijing to Xi'an."],
        ),
        question(
          ["对面的叔叔讲了西安的什么？", "What does the man opposite tell them about Xi'an?"],
          ["城墙、钟楼和面食", "The city wall, the bell tower and its noodle dishes"],
          [
            ["西安的天气", "Its weather"],
            ["西安的学校", "Its schools"],
            ["西安的火车站", "Its station"],
          ],
          ["文中说他讲了“古时候的城墙、钟楼，还有好吃的面食”。", "The text lists the wall, the bell tower and the noodle dishes."],
        ),
        question(
          ["夜里醒来，我看见窗外是什么样子？", "What does the child see outside at night?"],
          ["一片黑，远处有几点灯光", "Darkness, with a few lights far off"],
          [
            ["很多房子和灯", "Many lit houses"],
            ["一个大城市", "A big city"],
            ["天已经亮了", "It is already light"],
          ],
          ["文中说：“窗外一片黑，只有远处有几点灯光。”", "The text says it was dark with a few distant lights."],
        ),
      ],
    },
    {
      id: "chinese-asking-the-way-in-chinese",
      title: ["用中文问路", "Asking the Way in Chinese"],
      body: `我第一次一个人回中国，是去南方的一个小城看外公。下了长途汽车，我拿着写着外公家在哪里的纸条，可是不知道往哪里走。

我问一个卖水果的阿姨。她说的是本地话，我只听懂了“往前走”和“右边”。我又问了一个骑车的学生，他用普通话说：“过了这座桥，右边第三个路口就是。”

我找到外公家的时候，外公正站在门口等我。他说：“你自己找到的？中文没白学！”我心里比吃了糖还甜。`,
      xp: 2,
      questions: [
        question(
          ["我为什么去那个小城？", "Why does the writer go to the small town?"],
          ["去看外公", "To visit Grandpa on Mum's side"],
          [
            ["去上学", "To go to school"],
            ["去找工作", "To look for work"],
            ["去旅游", "For a holiday"],
          ],
          ["第一句说：“我第一次一个人回中国，是去南方的一个小城看外公。”", "The first sentence says the writer went to see Grandpa."],
        ),
        question(
          ["卖水果的阿姨说的话，我为什么只听懂了一点儿？", "Why does the writer understand little of the fruit seller's words?"],
          ["她说的是本地话", "She spoke the local dialect"],
          [
            ["她说得太小声了", "She spoke too softly"],
            ["她说的是外语", "She spoke a foreign language"],
            ["街上太吵了", "The street was too noisy"],
          ],
          ["文中说：“她说的是本地话，我只听懂了‘往前走’和‘右边’。”", "The text says she spoke the local dialect."],
        ),
        question(
          ["外公说“中文没白学”，是什么意思？", 'What does Grandpa mean by "your Chinese wasn\'t learned for nothing"?'],
          ["学中文有用，我自己找到了路", "Learning Chinese paid off: the writer found the way alone"],
          [
            ["我的中文还要多学", "The writer needs more Chinese"],
            ["学中文没有用", "Learning Chinese is useless"],
            ["我应该说本地话", "The writer should speak the dialect"],
          ],
          [
            "我用中文问路，自己找到了外公家，外公说学的中文用上了。",
            "The writer found the house by asking in Chinese, so the Chinese was put to use.",
          ],
        ),
      ],
    },
    {
      id: "chinese-a-taxi-in-chengdu",
      title: ["在成都打车", "A Taxi in Chengdu"],
      body: `我出差到成都，从机场打车去饭店。开车的是个四十多岁的男人，一路上都在和我说话。

他问我是哪里人，我说我在外国长大，他很吃惊：“你的中文说得这么好！”我说我小时候爸爸妈妈只让我在家说中文。他点点头说：“你爸妈做得对。”

快到饭店的时候，他说成都哪家火锅最好吃，还写了一个地方的名字给我。那天晚上我去了，火锅很辣，可是我吃得很开心。`,
      xp: 2,
      questions: [
        question(
          ["我是怎么去饭店的？", "How does the writer get to the hotel?"],
          ["从机场打车", "By taxi from the airport"],
          [
            ["坐地铁", "By underground"],
            ["坐公共汽车", "By bus"],
            ["朋友开车来接", "A friend drives"],
          ],
          ["第一句说：“我出差到成都，从机场打车去饭店。”", "The first sentence says the writer took a taxi."],
        ),
        question(
          ["我的中文为什么说得好？", "Why does the writer speak Chinese well?"],
          ["小时候爸爸妈妈只让我在家说中文", "The parents allowed only Chinese at home"],
          [
            ["我在中国上过大学", "The writer went to university in China"],
            ["我天天看中文电视", "The writer watches Chinese TV daily"],
            ["开车的人教过我", "The driver taught the writer"],
          ],
          ["文中说：“我小时候爸爸妈妈只让我在家说中文。”", "The text says the parents insisted on Chinese at home."],
        ),
        question(
          ["开车的人写了什么给我？", "What does the driver write down?"],
          ["一家火锅店的名字", "The name of a hotpot restaurant"],
          [
            ["他的电话", "His phone number"],
            ["饭店在哪里", "The hotel's address"],
            ["机场的名字", "The airport's name"],
          ],
          [
            "开车的人说哪家火锅最好吃，“还写了一个地方的名字给我”，我晚上就去了那里。",
            "He names the best hotpot and writes it down, and the writer goes there.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-bike-ride-to-school",
      title: ["骑车上学", "Cycling to School"],
      body: `我十岁那年，爸爸给我买了一辆新自行车。从那以后，我每天骑车上学。

一开始，我骑得很慢，看见车多就停下来。爸爸说：“别怕，看好了再走。”他每天骑车跟在我后面，一直送到学校门口。

过了一个月，我骑得又快又稳。有一天，我回头一看，爸爸不在后面了。放学回家，他笑着说：“你已经不用我送了。”我心里又高兴，又有一点儿难过。`,
      xp: 2,
      questions: [
        question(
          ["一开始，我看见车多就怎么样？", "At first, what does the child do when there is a lot of traffic?"],
          ["停下来", "Stops"],
          [
            ["骑得更快", "Rides faster"],
            ["回家", "Goes home"],
            ["叫爸爸", "Calls Dad"],
          ],
          ["文中说：“一开始，我骑得很慢，看见车多就停下来。”", "The text says the child stopped when traffic was heavy."],
        ),
        question(
          ["爸爸每天怎么做？", "What does Dad do every day?"],
          ["骑车跟在我后面，送到学校门口", "Rides behind the child all the way to school"],
          [
            ["开车送我上学", "Drives the child to school"],
            ["在家里等我", "Waits at home"],
            ["教我骑车", "Teaches the child to ride"],
          ],
          ["文中说：“他每天骑车跟在我后面，一直送到学校门口。”", "The text says Dad rode behind to the school gate."],
        ),
        question(
          ["最后我为什么“又有一点儿难过”？", "Why is the child also a little sad at the end?"],
          ["爸爸不再跟在后面送我了", "Dad no longer rides behind"],
          [
            ["我的自行车坏了", "The bicycle broke"],
            ["我骑得太慢了", "The child rides too slowly"],
            ["爸爸生气了", "Dad is cross"],
          ],
          [
            "我能自己骑车了，所以高兴；可是爸爸不再陪我了，所以有一点儿难过。",
            "Riding alone is a joy, but losing Dad's company is a little sad.",
          ],
        ),
      ],
    },
    {
      id: "chinese-a-postcard-from-the-great-wall",
      title: ["长城的明信片", "A Postcard from the Great Wall"],
      body: `亲爱的同学们：

我现在在北京，今天爬了长城。长城很长很长，像一条大龙，在山上弯来弯去，一眼望不到头。

爬长城很累，有的地方很高，我爬几步就要停下来休息。可是到了最高的地方，往下一看，山都是绿的，云就在身边，我觉得一点儿也不累了。

我给你们每个人都买了一张长城的明信片。下个星期见！

你们的朋友 小明`,
      xp: 2,
      questions: [
        question(
          ["小明把长城比作什么？", "What does Xiaoming liken the Great Wall to?"],
          ["一条大龙", "A great dragon"],
          [
            ["一条大河", "A great river"],
            ["一座大山", "A great mountain"],
            ["一条长路", "A long road"],
          ],
          ["文中说：“长城很长很长，像一条大龙。”", "The text says it is like a great dragon."],
        ),
        question(
          ["到了最高的地方，小明觉得怎么样？", "How does Xiaoming feel at the top?"],
          ["一点儿也不累了", "Not tired at all"],
          [
            ["更累了", "More tired"],
            ["很害怕", "Scared"],
            ["想回家", "Wants to go home"],
          ],
          ["文中说：“我觉得一点儿也不累了。”", "The text says he no longer felt tired."],
        ),
        question(
          ["小明给同学们买了什么？", "What has Xiaoming bought for his classmates?"],
          ["每人一张长城的明信片", "A Great Wall postcard each"],
          [
            ["每人一本书", "A book each"],
            ["每人一张照片", "A photo each"],
            ["每人一个小龙", "A toy dragon each"],
          ],
          ["文中说：“我给你们每个人都买了一张长城的明信片。”", "The text says he bought each of them a postcard."],
        ),
      ],
    },
  ],
);

/** bridgeTwoFestivals is the second bridge's reading unit about the festivals. */
const bridgeTwoFestivals = unitAfter(
  "heritage-written-forms",
  "chinese-reading-heritage-2-festivals",
  ["节日的味道", "The Taste of Festivals"],
  [
    {
      id: "chinese-dragon-boats-on-the-river",
      title: ["河上的龙船", "Dragon Boats on the River"],
      body: `每年端午节，我们城里的华人都在河上划龙船。龙船很长，前面有一个龙头，后面有一个龙尾，船上坐着二十个人。

今年，爸爸也参加了。开始了，鼓声响起来，大家一起用力划，龙船像箭一样往前冲。我和妈妈在河边大声喊：“加油！加油！”

爸爸的队得了第二名。回家以后，妈妈给我们做了一桌好吃的。爸爸说：“今天的饭特别香。”`,
      xp: 2,
      questions: [
        question(
          ["龙船上坐着多少人？", "How many people sit in the dragon boat?"],
          ["二十个", "Twenty"],
          [
            ["十个", "Ten"],
            ["两个", "Two"],
            ["一百个", "A hundred"],
          ],
          ["文中说：“船上坐着二十个人。”", "The text says twenty people sit in the boat."],
        ),
        question(
          ["划龙船的时候，我和妈妈在做什么？", "What do the child and Mum do during the race?"],
          ["在河边大声喊“加油”", "Cheer loudly from the bank"],
          [
            ["在船上划龙船", "Paddle in the boat"],
            ["在家里做饭", "Make zongzi at home"],
            ["在河边打鼓", "Beat a drum on the bank"],
          ],
          ["文中说：“我和妈妈在河边大声喊：‘加油！加油！’”", "The text says they cheered from the bank."],
        ),
        question(
          ["爸爸为什么说今天的饭特别香？", "Why does Dad find today's dinner especially good?"],
          ["他划完龙船很高兴", "He is happy after the race"],
          [
            ["饭是新做的", "The dinner is freshly made"],
            ["他得了第一名", "He came first"],
            ["他很久没吃饭了", "He had not eaten for a long time"],
          ],
          [
            "爸爸的队得了第二名，划完龙船心里高兴，所以觉得饭特别香。他们没有得第一名。",
            "His team came second; the joy of the race makes the dinner taste better.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-mid-autumn-moon",
      title: ["中秋的月亮", "The Mid-Autumn Moon"],
      body: `中秋节晚上，我们一家人坐在院子里看月亮。月亮又大又圆，像一个白玉盘。

奶奶给我们讲月亮的故事：很久很久以前，有一个女子吃了一种药，飞到了月亮上，从此一个人住在那里。我问奶奶：“她不想家吗？”奶奶说：“想啊，所以中秋节的月亮特别亮，她在看我们呢。”

我想起了住在中国的外公。我对着月亮说：“外公，中秋快乐！”妈妈说，外公这个时候也在看月亮。`,
      xp: 2,
      questions: [
        question(
          ["中秋节晚上，我们在哪里看月亮？", "Where does the family watch the moon?"],
          ["在院子里", "In the courtyard"],
          [
            ["在楼顶上", "On the roof"],
            ["在公园里", "In the park"],
            ["在河边", "By the river"],
          ],
          ["第一句说：“我们一家人坐在院子里看月亮。”", "The first sentence says they sat in the courtyard."],
        ),
        question(
          ["奶奶说中秋节的月亮为什么特别亮？", "Why does Grandma say the moon is so bright at Mid-Autumn?"],
          ["月亮上的女子想家，在看我们", "The woman on the moon misses home and is watching us"],
          [
            ["天上没有云", "There are no clouds"],
            ["月亮离我们最近", "The moon is closest"],
            ["月亮上的女子点了灯", "The woman on the moon has lit a lamp"],
          ],
          ["奶奶说：“想啊，所以中秋节的月亮特别亮，她在看我们呢。”", "Grandma says the woman on the moon misses home and watches us."],
        ),
        question(
          ["我对着月亮跟谁说“中秋快乐”？", 'To whom does the child say "happy Mid-Autumn" to the moon?'],
          ["住在中国的外公", "Grandpa in China"],
          [
            ["月亮上的女子", "The woman on the moon"],
            ["奶奶", "Grandma beside the child"],
            ["妈妈", "Mum"],
          ],
          ["文中说：“我想起了住在中国的外公。我对着月亮说：‘外公，中秋快乐！’”", "The child thinks of Grandpa in China and speaks to him."],
        ),
      ],
    },
    {
      id: "chinese-the-red-envelope",
      title: ["红包", "The Red Envelope"],
      body: `过年的时候，大人都给孩子发红包。我小时候最喜欢过年，因为能收到很多红包。

今年我十八岁，上大学了，第一次有了自己工作得来的钱。春节回家，我给爷爷奶奶每人包了一个红包。爷爷拿着红包，手有一点儿抖，说：“我们家的孩子长大了。”

奶奶没有打开红包，把它放在了柜子里。妈妈小声对我说，奶奶要一直留着，舍不得用。`,
      xp: 2,
      questions: [
        question(
          ["我小时候为什么最喜欢过年？", "Why did the writer love New Year as a child?"],
          ["能收到很多红包", "Many red envelopes"],
          [
            ["不用上学", "No school"],
            ["能吃很多好东西", "Lots of good food"],
            ["能放鞭炮", "Firecrackers"],
          ],
          ["文中说：“我小时候最喜欢过年，因为能收到很多红包。”", "The text says it was for the red envelopes."],
        ),
        question(
          ["今年我为什么能给爷爷奶奶红包？", "Why can the writer give red envelopes this year?"],
          ["我第一次有了自己工作得来的钱", "The writer has earned money for the first time"],
          [
            ["妈妈给了我钱", "Mum gave money"],
            ["我收到了很多红包", "The writer got many envelopes"],
            ["爷爷奶奶要我给", "The grandparents asked for them"],
          ],
          ["文中说：“今年我十八岁，上大学了，第一次有了自己工作得来的钱。”", "The text says the writer earned money for the first time."],
        ),
        question(
          ["奶奶为什么不打开红包？", "Why does Grandma not open the envelope?"],
          ["她要一直留着，舍不得用", "She wants to keep it and cannot bear to spend it"],
          [
            ["她不需要钱", "She does not need money"],
            ["她忘了", "She forgot"],
            ["她不喜欢红包", "She dislikes red envelopes"],
          ],
          ["妈妈小声对我说，奶奶要一直留着，舍不得用。", "Mum says Grandma will keep it and cannot bear to spend it."],
        ),
      ],
    },
    {
      id: "chinese-lanterns-at-school",
      title: ["学校里的红灯", "Lanterns at School"],
      body: `春节快到了，我想在学校给同学们讲一讲这个节日。妈妈帮我做了一个红灯，上面写着一个大大的“福”字。

我在班上说：“春节是中国人最大的节日。过春节的时候，大家贴春联、吃年夜饭、发红包。”同学们听得很认真。

最后，我出了一个字的问题：“一口吃掉牛尾巴，是什么字？”大家想了很久，没有人想出来。我说：“是‘告’字！”同学们都说：“中文真有意思！”`,
      xp: 2,
      questions: [
        question(
          ["妈妈帮我做的红灯上写着什么字？", "What character is on the lantern Mum helped make?"],
          ["福", "福 (fortune)"],
          [
            ["春", "春 (spring)"],
            ["月", "月 (moon)"],
            ["告", "告"],
          ],
          ["文中说红灯“上面写着一个大大的‘福’字”。“告”是字的问题的答案。", "The lantern bears 福; 告 is the answer to the riddle."],
        ),
        question(
          ["过春节的时候，大家做什么？", "What do people do at the Spring Festival?"],
          ["贴春联、吃年夜饭、发红包", "Put up couplets, eat the reunion dinner and give red envelopes"],
          [
            ["划龙船", "Race dragon boats"],
            ["吃月饼、看月亮", "Eat mooncakes and watch the moon"],
            ["打太极拳", "Do tai chi"],
          ],
          ["文中说：“过春节的时候，大家贴春联、吃年夜饭、发红包。”", "The text lists couplets, the reunion dinner and red envelopes."],
        ),
        question(
          ["“一口吃掉牛尾巴”为什么是“告”字？", "Why is the riddle's answer 告?"],
          ["“牛”字去掉尾巴，下面加一个“口”", "牛 without its tail, with 口 below"],
          [
            ["“告”字里有一个“牛”，还有一个“口”", "告 holds a whole 牛 and a 口"],
            ["“口”和“牛”都是三笔", "口 and 牛 both have three strokes"],
            ["牛吃东西要用口", "A cow eats with its mouth"],
          ],
          ["“牛”的最后一笔像尾巴，把它去掉，下面加上“口”，就是“告”。", "Take the tail-like last stroke off 牛 and add 口 below: 告."],
        ),
      ],
    },
    {
      id: "chinese-qingming-far-from-home",
      title: ["远方的清明", "Qingming from Afar"],
      body: `清明节是中国人去看过世的亲人的日子。我的爷爷奶奶已经过世了，他们在中国的老家，我们住在外国，不能每年都回去。

每到清明，爸爸就在家里摆上一张爷爷奶奶的照片，放上水果和他们生前爱吃的点心。我们一家人站在照片前，安安静静地站一会儿。

爸爸说，爷爷最喜欢听他唱歌。所以每年清明，他都轻轻地唱一首爷爷教他的歌。我听不懂歌里所有的话，可是我听得懂爸爸的想念。`,
      xp: 2,
      questions: [
        question(
          ["我们为什么不能每年清明都回中国？", "Why can the family not go to China every Qingming?"],
          ["我们住在外国", "They live abroad"],
          [
            ["爷爷奶奶搬家了", "The grandparents moved"],
            ["爸爸工作太忙", "Dad is too busy"],
            ["清明节不放假", "There is no holiday"],
          ],
          ["文中说：“我们住在外国，不能每年都回去。”", "The text says they live abroad."],
        ),
        question(
          ["每到清明，爸爸在照片前放什么？", "What does Dad place before the photo each Qingming?"],
          ["水果和爷爷奶奶爱吃的点心", "Fruit and the snacks the grandparents loved"],
          [
            ["鲜花和红包", "Flowers and red envelopes"],
            ["包子和茶", "Buns and tea"],
            ["一封信", "A letter"],
          ],
          ["文中说她“放上水果和他们生前爱吃的点心”。", "The text says fruit and the snacks they loved."],
        ),
        question(
          ["“我听得懂爸爸的想念”是什么意思？", 'What does "I understand Dad\'s longing" mean?'],
          ["虽然歌里的话我听不全懂，但我明白爸爸在想爷爷", "Though not every word is clear, the child knows Dad misses Grandpa"],
          [
            ["我听懂了歌里所有的话", "The child understands every word of the song"],
            ["我会唱这首歌", "The child can sing the song"],
            ["爸爸唱得很好听", "Dad sings beautifully"],
          ],
          [
            "我“听不懂歌里所有的话”，可是从歌声里明白了爸爸对爷爷的想念。",
            "The child does not understand every word, but hears Dad's longing.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-reunion-dinner",
      title: ["年夜饭", "The Reunion Dinner"],
      body: `大年三十晚上，我们全家人都要回到爷爷奶奶家吃年夜饭。今年来了十六个人，屋里坐得满满的。

桌上的菜一个比一个香：红烧肉、白切鸡、一条大鱼，还有奶奶包的包子。奶奶说：“鱼不要吃完，要留一点儿，这叫‘年年有余’。”

吃完饭，大人们一边看电视一边聊天，孩子们到院子里放烟花。十二点的时候，外面响起了鞭炮声，新的一年来了。`,
      xp: 2,
      questions: [
        question(
          ["今年有多少人来吃年夜饭？", "How many people come to the reunion dinner this year?"],
          ["十六个", "Sixteen"],
          [
            ["十个", "Ten"],
            ["六个", "Six"],
            ["二十个", "Twenty"],
          ],
          ["文中说：“今年来了十六个人，屋里坐得满满的。”", "The text says sixteen people came."],
        ),
        question(
          ["奶奶为什么说鱼不要吃完？", "Why does Grandma say not to finish the fish?"],
          ["留一点儿表示“年年有余”", 'Leaving some means "a surplus every year"'],
          [
            ["鱼太多了，吃不完", "There is too much fish"],
            ["鱼要留给奶奶吃", "The fish is for Grandma"],
            ["鱼明天还要吃", "It is for tomorrow"],
          ],
          [
            "奶奶说：“要留一点儿，这叫‘年年有余’。”“鱼”和“余”音同。",
            "Grandma says leaving some means a surplus every year; 鱼 sounds like 余.",
          ],
        ),
        question(
          ["吃完饭，孩子们做什么？", "What do the children do after dinner?"],
          ["到院子里放烟花", "Set off fireworks in the courtyard"],
          [
            ["看电视", "Watch television"],
            ["包包子", "Make buns"],
            ["睡觉", "Go to bed"],
          ],
          ["文中说：“孩子们到院子里放烟花。”看电视聊天的是大人们。", "The children set off fireworks; the adults watch TV and chat."],
        ),
      ],
    },
  ],
);

/** bridgeTwoReading are the further reading units of heritage bridge 2. */
export const bridgeTwoReading = [bridgeTwoNeighbours, bridgeTwoJourneys, bridgeTwoFestivals];
