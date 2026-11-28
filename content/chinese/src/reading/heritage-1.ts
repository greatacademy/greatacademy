// More reading units of heritage bridge 1 (docs/chinese-curriculum.md §8.2): passages for children and adults who speak
// Chinese, in the characters the bridge has taught, each with a short check.

import { question, unitAfter } from "./kit.ts";

/** bridgeOneDays is the first bridge's reading unit about school days and work days. */
const bridgeOneDays = unitAfter(
  "heritage-sound-alike",
  "chinese-reading-heritage-1-days",
  ["上学和上班", "School Days and Work Days"],
  [
    {
      id: "chinese-the-school-bus",
      title: ["校车", "The School Bus"],
      body: `每天早上七点，我和妹妹在家门口等校车。校车是黄色的，开车的是一个老人，他每天都笑着说：“早上好！”

下雨的时候，妈妈给我们拿伞。我们坐在车上，看着窗外的雨，听同学们说话。

到了学校，老人对我们说：“好好学习，下午见！”我们也大声说：“谢谢您，下午见！”`,
      xp: 2,
      questions: [
        question(
          ["我们每天早上在哪里等校车？", "Where do the children wait for the school bus every morning?"],
          ["在家门口", "At their front door"],
          [
            ["在学校门口", "At the school gate"],
            ["在地铁站", "At the underground station"],
            ["在公园里", "In the park"],
          ],
          ["第一句说：“我和妹妹在家门口等校车。”", "The first sentence says they wait for the bus at their front door."],
        ),
        question(
          ["开校车的老人每天早上说什么？", "What does the old driver say every morning?"],
          ["“早上好！”", '"Good morning!"'],
          [
            ["“下午见！”", '"See you this afternoon!"'],
            ["“好好学习！”", '"Study hard!"'],
            ["“谢谢您！”", '"Thank you!"'],
          ],
          [
            "他每天都笑着说：“早上好！”“好好学习，下午见！”是到了学校以后才说的。",
            'Every morning he says "Good morning!"; "study hard, see you this afternoon" comes only when they reach school.',
          ],
        ),
        question(
          ["下雨的时候，谁给我们拿伞？", "Who brings the umbrellas when it rains?"],
          ["妈妈", "Mum"],
          [
            ["开车的老人", "The old driver"],
            ["老师", "The teacher"],
            ["妹妹", "The little sister"],
          ],
          ["文中说：“下雨的时候，妈妈给我们拿伞。”", "The text says Mum brings the umbrellas when it rains."],
        ),
      ],
    },
    {
      id: "chinese-dad-works-at-night",
      title: ["爸爸上夜班", "Dad Works at Night"],
      body: `我爸爸是医生，在一家大医院工作。有的时候，他晚上也要去上班。

爸爸晚上上班，第二天早上才回家。他回来的时候，我已经去学校了。妈妈说：“爸爸很累，你们放学回家要安静一点儿。”

下午我回到家，爸爸已经睡醒了。他问我：“今天在学校过得怎么样？”我把今天学的字写给他看。`,
      xp: 2,
      questions: [
        question(
          ["爸爸在哪里工作？", "Where does Dad work?"],
          ["在一家大医院", "At a big hospital"],
          [
            ["在学校", "At a school"],
            ["在饭馆", "At a restaurant"],
            ["在商店", "At a shop"],
          ],
          ["第一句说：“我爸爸是医生，在一家大医院工作。”", "The first sentence says Dad is a doctor at a big hospital."],
        ),
        question(
          ["爸爸晚上上班，什么时候回家？", "When Dad works at night, when does he come home?"],
          ["第二天早上", "The next morning"],
          [
            ["当天晚上", "The same evening"],
            ["第二天下午", "The next afternoon"],
            ["第二天中午", "The next noon"],
          ],
          ["文中说：“爸爸晚上上班，第二天早上才回家。”", "The text says he comes home only the next morning."],
        ),
        question(
          ["为什么放学回家要安静一点儿？", "Why should the children be quiet when they come home?"],
          ["因为爸爸上了夜班，很累", "Because Dad worked all night and is tired"],
          [
            ["因为妹妹在睡觉", "Because the little sister is asleep"],
            ["因为妈妈在工作", "Because Mum is working"],
            ["因为要写作业", "Because they have homework"],
          ],
          [
            "妈妈说：“爸爸很累，你们放学回家要安静一点儿。”爸爸上了一夜的班，白天要睡觉。",
            "Mum says Dad is tired: he worked all night and sleeps by day.",
          ],
        ),
      ],
    },
    {
      id: "chinese-the-first-day-at-work",
      title: ["上班第一天", "The First Day at Work"],
      body: `今天是我第一天去新的地方上班。我早上六点就起床了，换了好几件衣服，最后穿上了那件白色的。

到了办公室，大家都很客气。一个同事带我去看我的桌子，又给了我一杯茶。

中午我们一起去吃饭。她问我：“你是哪里人？”我说我是中国人，可是在这里长大。她笑着说：“我也是！”`,
      xp: 2,
      questions: [
        question(
          ["上班第一天，我早上几点起床？", "What time does the writer get up on the first day?"],
          ["六点", "Six"],
          [
            ["七点", "Seven"],
            ["八点", "Eight"],
            ["五点", "Five"],
          ],
          ["文中说：“我早上六点就起床了。”", "The text says the writer got up at six."],
        ),
        question(
          ["一个同事给了我什么？", "What does a colleague give the writer?"],
          ["一杯茶", "A cup of tea"],
          [
            ["一本书", "A book"],
            ["一杯牛奶", "A glass of milk"],
            ["一件衣服", "A piece of clothing"],
          ],
          ["同事带我去看桌子，“又给了我一杯茶”。", "The colleague shows the writer the desk and gives a cup of tea."],
        ),
        question(
          ["中午那个同事说“我也是”，意思是什么？", 'At lunch, what does the colleague mean by "me too"?'],
          ["她也是在这里长大的中国人", "She too is Chinese and grew up here"],
          [
            ["她也是第一天上班", "She too is new at work"],
            ["她也喜欢穿白色的衣服", "She too likes white clothes"],
            ["她也六点起床", "She too gets up at six"],
          ],
          [
            "我说我是中国人，可是在这里长大；她说“我也是”，说的就是这一点。",
            'The writer says they are Chinese but grew up here, and "me too" answers just that.',
          ],
        ),
      ],
    },
    {
      id: "chinese-homework-with-grandpa",
      title: ["和爷爷写作业", "Homework with Grandpa"],
      body: `放学以后，我和爷爷一起写作业。爷爷不认识外文，可是他认识很多中国字。

我写汉字的时候，爷爷坐在我身边。他说：“这个字写得太大了，那个字少了一点。”我就把它们写了一遍又一遍。

写完作业，爷爷给我讲故事。他小时候没有钱买书，只能听老人讲故事。现在他把这些故事讲给我听。`,
      xp: 2,
      questions: [
        question(
          ["放学以后，我和谁一起写作业？", "Who does the child do homework with after school?"],
          ["爷爷", "Grandpa"],
          [
            ["奶奶", "Grandma"],
            ["妈妈", "Mum"],
            ["哥哥", "An older brother"],
          ],
          ["第一句说：“放学以后，我和爷爷一起写作业。”", "The first sentence says the child does homework with Grandpa."],
        ),
        question(
          ["爷爷说那个字怎么了？", "What does Grandpa say is wrong with that character?"],
          ["少了一点", "It is missing a dot"],
          [
            ["写得太大了", "It is written too big"],
            ["写错了一个字", "It is the wrong character"],
            ["写得太小了", "It is written too small"],
          ],
          [
            "爷爷说：“这个字写得太大了，那个字少了一点。”太大的是“这个字”。",
            "Grandpa says this character is too big and that one is missing a dot; the big one is the other.",
          ],
        ),
        question(
          ["爷爷小时候为什么听老人讲故事？", "Why did Grandpa listen to old people's stories as a child?"],
          ["因为没有钱买书", "Because he had no money for books"],
          [
            ["因为他不认识字", "Because he could not read"],
            ["因为他不喜欢书", "Because he did not like books"],
            ["因为学校很远", "Because school was far away"],
          ],
          ["文中说：“他小时候没有钱买书，只能听老人讲故事。”", "The text says he had no money for books, so he listened to stories."],
        ),
      ],
    },
    {
      id: "chinese-the-old-man-in-the-shop",
      title: ["店里的老人", "The Old Man in the Shop"],
      body: `我在一家大商店工作。有一天，一个老人走进店里，他只会说中文，别的店员都听不懂他的话。

我走过去问他：“您好，我能帮您吗？”老人很高兴，说他要给家里的小孩子买一双鞋。

我帮他找到了一双红色的鞋。老人走的时候说：“谢谢你！在这里能听到中文，真好。”`,
      xp: 2,
      questions: [
        question(
          ["别的店员为什么不能帮老人？", "Why can the other staff not help the old man?"],
          ["他们听不懂中文", "They do not understand Chinese"],
          [
            ["他们太忙了", "They are too busy"],
            ["他们不在店里", "They are not in the shop"],
            ["他们不喜欢老人", "They do not like old people"],
          ],
          ["文中说老人“只会说中文，别的店员都听不懂他的话”。", "The text says he speaks only Chinese, which the others cannot understand."],
        ),
        question(
          ["老人要买什么？", "What does the old man want to buy?"],
          ["一双鞋", "A pair of shoes"],
          [
            ["一件衣服", "A piece of clothing"],
            ["一个帽子", "A hat"],
            ["一本书", "A book"],
          ],
          ["老人说他要给家里的小孩子买一双鞋。", "He says he wants a pair of shoes for a child at home."],
        ),
        question(
          ["老人走的时候为什么说“真好”？", 'Why does the old man say "how nice" as he leaves?'],
          ["在这里能听到中文", "He could hear Chinese there"],
          [
            ["鞋不贵", "The shoes were not dear"],
            ["店里人很多", "The shop was busy"],
            ["红色的鞋很好看", "The red shoes looked good"],
          ],
          ["他说：“在这里能听到中文，真好。”", "He says it is nice to hear Chinese there."],
        ),
      ],
    },
    {
      id: "chinese-the-day-mum-was-ill",
      title: ["妈妈生病的那天", "The Day Mum Was Ill"],
      body: `有一天早上，妈妈生病了，头很疼，还发烧。爸爸已经去上班了，家里只有我和弟弟。

我给妈妈拿来水和药，又给弟弟做了早饭：两个鸡蛋和一杯牛奶。弟弟说：“哥哥做的饭真好吃！”

晚上爸爸回来了，妈妈对他说：“今天孩子们长大了。”我听了，心里很高兴。`,
      xp: 2,
      questions: [
        question(
          ["妈妈怎么了？", "What is wrong with Mum?"],
          ["头疼，还发烧", "She has a headache and a fever"],
          [
            ["脚疼", "Her foot hurts"],
            ["肚子疼", "She has a stomach ache"],
            ["牙疼", "She has toothache"],
          ],
          ["文中说：“妈妈生病了，头很疼，还发烧。”", "The text says she has a headache and a fever."],
        ),
        question(
          ["我给弟弟做了什么早饭？", "What breakfast does the child make for the brother?"],
          ["两个鸡蛋和一杯牛奶", "Two eggs and a glass of milk"],
          [
            ["一碗面条和一杯茶", "A bowl of noodles and a cup of tea"],
            ["两个包子和一杯水", "Two buns and a glass of water"],
            ["米饭和鱼", "Rice and fish"],
          ],
          ["文中说早饭是“两个鸡蛋和一杯牛奶”。", "The text says breakfast was two eggs and a glass of milk."],
        ),
        question(
          ["妈妈为什么说“孩子们长大了”？", "Why does Mum say the children have grown up?"],
          ["我帮妈妈拿药，还给弟弟做了饭", "The child brought her medicine and made the brother's breakfast"],
          [
            ["我们长高了", "They have grown taller"],
            ["我们自己去了学校", "They went to school on their own"],
            ["我们考试考得很好", "They did well in a test"],
          ],
          ["那天爸爸不在家，是我给妈妈拿水和药，又给弟弟做早饭。", "Dad was out, and the child looked after Mum and the brother."],
        ),
      ],
    },
  ],
);

/** bridgeOneFood is the first bridge's reading unit about food at home and out. */
const bridgeOneFood = unitAfter(
  "heritage-sound-alike",
  "chinese-reading-heritage-1-food",
  ["家里的饭，外面的饭", "Eating In, Eating Out"],
  [
    {
      id: "chinese-making-buns-with-grandma",
      title: ["和奶奶包包子", "Making Buns with Grandma"],
      body: `星期天，奶奶教我包包子。她先把面和好，又把肉和菜放在一个大碗里。

我包的包子有大有小，样子很丑。奶奶笑着说：“没关系，第一次都是这样。”

包子做好了，我吃了三个。我说：“我包的包子最好吃！”大家都笑了。`,
      xp: 2,
      questions: [
        question(
          ["星期天，谁教我包包子？", "Who teaches the child to make buns on Sunday?"],
          ["奶奶", "Grandma"],
          [
            ["妈妈", "Mum"],
            ["爷爷", "Grandpa"],
            ["爸爸", "Dad"],
          ],
          ["第一句说：“星期天，奶奶教我包包子。”", "The first sentence says Grandma teaches the child."],
        ),
        question(
          ["我包的包子怎么样？", "What are the child's buns like?"],
          ["有大有小，样子很丑", "Some big, some small, and ugly"],
          [
            ["又大又好看", "Big and handsome"],
            ["都很小", "All small"],
            ["一个也没包好", "Not one was made"],
          ],
          ["文中说：“我包的包子有大有小，样子很丑。”", "The text says they were uneven and ugly."],
        ),
        question(
          ["奶奶说“第一次都是这样”，意思是什么？", 'What does Grandma mean by "the first time is always like this"?'],
          ["第一次包得不好没关系", "It does not matter that the first try is not good"],
          [
            ["第一次包得最好", "The first try is the best"],
            ["以后不用再包了", "There is no need to make them again"],
            ["我应该少吃一点", "The child should eat less"],
          ],
          ["她先说“没关系”，是说第一次包得不好很平常。", "She says it does not matter: a poor first try is normal."],
        ),
      ],
    },
    {
      id: "chinese-the-menu-without-pictures",
      title: ["没有图片的菜单", "The Menu without Pictures"],
      body: `我会说中文，可是认识的字不多。有一次，我和朋友去一家中国饭馆吃饭，菜单上都是汉字，没有图片。

我看了很久，只认识“鸡”“鱼”和“米饭”。最后我点了一个有“鸡”字的菜、一个有“鱼”字的菜和两碗米饭。

菜来了，一个很辣，一个很甜。朋友问我：“你点的是什么？”我说：“我也不知道。”从那天起，我每天学十个字。`,
      xp: 2,
      questions: [
        question(
          ["菜单上有什么？", "What is on the menu?"],
          ["只有汉字，没有图片", "Only characters, no pictures"],
          [
            ["有很多图片", "Lots of pictures"],
            ["有中文也有外文", "Chinese and a foreign language"],
            ["只有图片", "Only pictures"],
          ],
          ["文中说：“菜单上都是汉字，没有图片。”", "The text says the menu was all characters, with no pictures."],
        ),
        question(
          ["我认识菜单上的哪些字？", "Which characters on the menu can the writer read?"],
          ["“鸡”“鱼”和“米饭”", "鸡, 鱼 and 米饭"],
          [
            ["“肉”“菜”和“汤”", "肉, 菜 and 汤"],
            ["“牛”“羊”和“面”", "牛, 羊 and 面"],
            ["一个也不认识", "None at all"],
          ],
          ["文中说：“我看了很久，只认识‘鸡’‘鱼’和‘米饭’。”", "The text says the writer could read only those."],
        ),
        question(
          ["从那天起，我做了什么？", "What does the writer do from that day on?"],
          ["每天学十个字", "Learns ten characters a day"],
          [
            ["不再去中国饭馆", "Stops going to Chinese restaurants"],
            ["每次都让朋友点菜", "Always lets the friend order"],
            ["只吃米饭", "Eats only rice"],
          ],
          ["最后一句说：“从那天起，我每天学十个字。”", "The last sentence says the writer learns ten characters a day."],
        ),
      ],
    },
    {
      id: "chinese-a-peach-at-the-market",
      title: ["市场里的桃子", "A Peach at the Market"],
      body: `星期六早上，妈妈带我去市场买菜。市场里人很多，有卖鱼的，有卖肉的，还有卖水果的。

卖水果的人问妈妈：“您要什么？”妈妈说：“我要五个苹果。”他给了我们五个苹果，又送给我一个小桃子。

回家的路上，我问妈妈：“他为什么送我桃子？”妈妈说：“因为你每次都对他笑，还说‘谢谢’。”`,
      xp: 2,
      questions: [
        question(
          ["我们星期六去市场做什么？", "Why do they go to the market on Saturday?"],
          ["买菜", "To buy food"],
          [
            ["卖水果", "To sell fruit"],
            ["看朋友", "To see friends"],
            ["吃早饭", "To have breakfast"],
          ],
          ["第一句说：“妈妈带我去市场买菜。”", "The first sentence says they go to buy food."],
        ),
        question(
          ["卖水果的人送给我什么？", "What does the fruit seller give the child?"],
          ["一个小桃子", "A small peach"],
          [
            ["一个苹果", "An apple"],
            ["五个苹果", "Five apples"],
            ["一个西瓜", "A watermelon"],
          ],
          ["苹果是妈妈买的，他“又送给我一个小桃子”。", "The apples were bought; the small peach was a gift."],
        ),
        question(
          ["妈妈说他为什么送我桃子？", "Why does Mum say he gave the peach?"],
          ["因为我每次都对他笑，还说“谢谢”", "Because the child always smiles at him and says thank you"],
          [
            ["因为桃子不好卖了", "Because the peaches were not selling"],
            ["因为妈妈买了很多", "Because Mum bought a lot"],
            ["因为今天是我的生日", "Because it is the child's birthday"],
          ],
          ["妈妈说：“因为你每次都对他笑，还说‘谢谢’。”", "Mum says it is because the child always smiles and thanks him."],
        ),
      ],
    },
    {
      id: "chinese-cooking-for-my-parents",
      title: ["给爸爸妈妈做饭", "Cooking for My Parents"],
      body: `我小时候，每天都是妈妈做饭。长大以后我一个人住，才知道做饭不是一件小事。

上个月，爸爸妈妈来看我。我给他们做了一个鱼、一个汤，还有妈妈最爱吃的青菜。鱼做得太老了。

妈妈吃了一口，说：“很好吃。”可是我看见她笑的时候，眼里有一点儿水。爸爸小声对我说：“你妈妈是高兴。”`,
      xp: 2,
      questions: [
        question(
          ["我什么时候才知道做饭不是小事？", "When did the writer learn that cooking is no small thing?"],
          ["长大以后一个人住的时候", "On living alone as a grown-up"],
          [
            ["小时候", "As a child"],
            ["上个月", "Last month"],
            ["爸爸妈妈来的时候", "When the parents came"],
          ],
          ["文中说：“长大以后我一个人住，才知道做饭不是一件小事。”", "The text says the writer learned it on living alone."],
        ),
        question(
          ["我给爸爸妈妈做了哪些菜？", "What does the writer cook for the parents?"],
          ["一个鱼、一个汤和青菜", "A fish, a soup and greens"],
          [
            ["鸡肉和米饭", "Chicken and rice"],
            ["面条和鸡蛋", "Noodles and eggs"],
            ["包子和汤", "Buns and soup"],
          ],
          ["文中说：“我给他们做了一个鱼、一个汤，还有妈妈最爱吃的青菜。”", "The text lists a fish, a soup and the greens Mum likes."],
        ),
        question(
          ["爸爸说“你妈妈是高兴”，是想说什么？", 'What does Dad mean by "your mum is happy"?'],
          ["妈妈眼里有水，不是因为难过", "The tears in Mum's eyes are not sadness"],
          [
            ["鱼做得不好吃", "The fish was not good"],
            ["妈妈生病了", "Mum is ill"],
            ["妈妈想回家", "Mum wants to go home"],
          ],
          ["我看见妈妈眼里有水，爸爸告诉我那是因为高兴。", "The writer sees tears, and Dad explains they come from happiness."],
        ),
      ],
    },
    {
      id: "chinese-noodles-for-a-birthday",
      title: ["生日的面条", "Birthday Noodles"],
      body: `我的同学过生日，都要吃甜甜的东西。可是在我家，每年生日奶奶都给我做一碗面条。

奶奶说：“面条很长，吃了面条，就能健康长大。”

今年，我请同学们来我家，奶奶给每个人都做了一碗面。同学们说：“这个生日真有意思！”`,
      xp: 2,
      questions: [
        question(
          ["在我家，每年生日奶奶给我做什么？", "What does Grandma make on the child's birthday?"],
          ["一碗面条", "A bowl of noodles"],
          [
            ["甜的东西", "Something sweet"],
            ["一个鸡蛋", "An egg"],
            ["一碗米饭", "A bowl of rice"],
          ],
          [
            "文中说：“每年生日奶奶都给我做一碗面条。”吃甜的东西的是同学们。",
            "Grandma makes noodles; the sweet things are the classmates' custom.",
          ],
        ),
        question(
          ["奶奶说吃面条有什么好？", "What good does Grandma say the noodles do?"],
          ["能健康长大", "One grows up healthy"],
          [
            ["能长得很高", "One grows tall"],
            ["能学习好", "One does well at school"],
            ["能有很多朋友", "One has many friends"],
          ],
          ["奶奶说：“吃了面条，就能健康长大。”", "Grandma says they help one grow up healthy."],
        ),
        question(
          ["今年生日，同学们觉得怎么样？", "What do the classmates think of this year's birthday?"],
          ["很有意思", "It is interesting"],
          [
            ["面条不好吃", "The noodles are not good"],
            ["太累了", "It is tiring"],
            ["没有甜的东西，不高兴", "They are unhappy with nothing sweet"],
          ],
          ["同学们说：“这个生日真有意思！”", "The classmates say it is an interesting birthday."],
        ),
      ],
    },
    {
      id: "chinese-tea-with-my-father",
      title: ["和爸爸喝茶", "Tea with My Father"],
      body: `我爸爸住在中国，今年七十岁了。他最喜欢下午坐在窗前喝茶，一边喝茶，一边看外面的树。

我住在外国，每年回去看他一次。每次回去，我都给他带一些这里的茶。他喝了说：“好是好，可是没有家里的茶香。”

今年我没有带茶，只是坐在他身边，和他一起喝了一个下午的茶。他说：“今天的茶最香。”`,
      xp: 2,
      questions: [
        question(
          ["爸爸最喜欢下午做什么？", "What does the father like to do in the afternoon?"],
          ["坐在窗前喝茶", "Sit by the window drinking tea"],
          [
            ["去公园走路", "Walk in the park"],
            ["看电视", "Watch television"],
            ["睡觉", "Sleep"],
          ],
          ["第一段说他“最喜欢下午坐在窗前喝茶”。", "The first paragraph says he likes tea by the window."],
        ),
        question(
          ["爸爸觉得我带去的茶怎么样？", "What does the father think of the tea the writer brings?"],
          ["好是好，可是没有家里的茶香", "Good, but not as fragrant as tea from home"],
          [
            ["比家里的茶香", "More fragrant than tea from home"],
            ["一点儿也不好", "Not good at all"],
            ["太贵了", "Too dear"],
          ],
          ["他说：“好是好，可是没有家里的茶香。”", "He says it is good but not as fragrant as home's."],
        ),
        question(
          ["爸爸为什么说“今天的茶最香”？", "Why does the father say today's tea is the best?"],
          ["因为我和他一起喝了一个下午", "Because the writer spent the afternoon drinking it with him"],
          [
            ["因为今天的茶是新买的", "Because today's tea is new"],
            ["因为我带了最好的茶", "Because the writer brought the best tea"],
            ["因为他今天很渴", "Because he is thirsty today"],
          ],
          [
            "今年我没有带茶，只是和他一起喝了一个下午；茶香，是因为有人陪他。",
            "No tea was brought this year: the tea was best because they drank it together.",
          ],
        ),
      ],
    },
  ],
);

/** bridgeOneSeasons is the first bridge's reading unit about the four seasons. */
const bridgeOneSeasons = unitAfter(
  "heritage-sound-alike",
  "chinese-reading-heritage-1-seasons",
  ["一年四季", "The Four Seasons"],
  [
    {
      id: "chinese-the-first-snow",
      title: ["第一场雪", "The First Snow"],
      body: `昨天晚上下雪了。早上起床，我看见外面都是白的，树上、车上、房子上都有雪。

我和弟弟穿上大衣和帽子，跑到外面去玩。我们用雪做了一个雪人，又给它找了两个黑石头做眼睛。

妈妈叫我们回家吃饭。弟弟说：“雪人一个人在外面，它冷不冷？”`,
      xp: 2,
      questions: [
        question(
          ["早上起床，我看见了什么？", "What does the child see on getting up?"],
          ["外面都是白的", "Everything outside is white"],
          [
            ["外面在下雨", "It is raining outside"],
            ["树上开了花", "The trees are in flower"],
            ["太阳很大", "The sun is strong"],
          ],
          ["文中说：“我看见外面都是白的，树上、车上、房子上都有雪。”", "The text says everything outside was white with snow."],
        ),
        question(
          ["我们用什么做雪人的眼睛？", "What are the snowman's eyes made of?"],
          ["两个黑石头", "Two black stones"],
          [
            ["两个苹果", "Two apples"],
            ["两个小球", "Two small balls"],
            ["两片叶子", "Two leaves"],
          ],
          ["文中说：“又给它找了两个黑石头做眼睛。”", "The text says they found two black stones for its eyes."],
        ),
        question(
          ["弟弟最后问了什么？", "What does the little brother ask at the end?"],
          ["雪人冷不冷", "Whether the snowman is cold"],
          [
            ["什么时候吃饭", "When dinner is"],
            ["明天还下不下雪", "Whether it will snow tomorrow"],
            ["雪人能不能进家", "Whether the snowman can come in"],
          ],
          ["弟弟说：“雪人一个人在外面，它冷不冷？”", "He asks whether the snowman, alone outside, is cold."],
        ),
      ],
    },
    {
      id: "chinese-spring-in-the-north",
      title: ["北方的春天", "Spring in the North"],
      body: `我住在南方的一个城市，这里一年四季都不太冷，冬天也能看见绿的树和红的花。

我小时候住在北方，那里的冬天很长，常常下雪。春天来的时候，河里的冰化了，草绿了，大家都走出家门，去公园看花。

现在我每年都有花看，可是我常常想起北方的春天：等了一个冬天，春天来了，才更让人高兴。`,
      xp: 2,
      questions: [
        question(
          ["我现在住的城市冬天怎么样？", "What is winter like where the writer lives now?"],
          ["不太冷，也有绿树和红花", "Not very cold, with green trees and red flowers"],
          [
            ["很长，常常下雪", "Long, with frequent snow"],
            ["很冷，河里有冰", "Cold, with ice on the river"],
            ["一年四季都在下雨", "Rainy all year"],
          ],
          [
            "第一段说这里“冬天也能看见绿的树和红的花”。下雪的是北方。",
            "The first paragraph describes green trees and flowers; the snow is the north's.",
          ],
        ),
        question(
          ["北方的春天来了，大家做什么？", "What do people in the north do when spring comes?"],
          ["去公园看花", "Go to the park to see the flowers"],
          [
            ["在家里休息", "Rest at home"],
            ["去河上玩冰", "Play on the river ice"],
            ["去南方旅游", "Travel south"],
          ],
          ["文中说：“大家都走出家门，去公园看花。”", "The text says everyone went out to see the flowers."],
        ),
        question(
          ["我为什么常常想起北方的春天？", "Why does the writer often think of spring in the north?"],
          ["等了一个冬天，春天来了更让人高兴", "After a long winter, spring brings more joy"],
          [
            ["北方的花更多", "The north has more flowers"],
            ["北方的春天更暖和", "Spring in the north is warmer"],
            ["我不喜欢南方", "The writer dislikes the south"],
          ],
          ["最后一句说：“等了一个冬天，春天来了，才更让人高兴。”", "The last sentence says spring after a long wait is the greater joy."],
        ),
      ],
    },
    {
      id: "chinese-a-rainy-sunday",
      title: ["下雨的星期天", "A Rainy Sunday"],
      body: `星期天，我们一家人要去山上玩。可是早上起来，外面下起了大雨。

弟弟很不高兴，坐在窗前不说话。爸爸说：“我们在家里也能玩。”他把一条大布放在客厅的地上，妈妈拿来水果、面包和茶。

我们坐在布上吃东西、讲故事、唱歌，就像在山上一样。弟弟笑着说：“下雨天也很好玩！”`,
      xp: 2,
      questions: [
        question(
          ["我们本来要去哪里？", "Where had the family planned to go?"],
          ["山上", "Up the hill"],
          [
            ["海边", "To the seaside"],
            ["公园", "To the park"],
            ["市场", "To the market"],
          ],
          ["第一句说：“我们一家人要去山上玩。”", "The first sentence says they meant to go up the hill."],
        ),
        question(
          ["爸爸把大布放在哪里？", "Where does Dad lay the big cloth?"],
          ["客厅的地上", "On the living-room floor"],
          [
            ["山上", "On the hill"],
            ["窗前", "By the window"],
            ["床上", "On the bed"],
          ],
          ["文中说：“他把一条大布放在客厅的地上。”", "The text says he spread it on the living-room floor."],
        ),
        question(
          ["弟弟最后觉得怎么样？", "How does the little brother feel at the end?"],
          ["下雨天也很好玩", "Even a rainy day is fun"],
          [
            ["还是很不高兴", "Still unhappy"],
            ["还想去山上", "Still wants to go up the hill"],
            ["想睡觉", "Wants to sleep"],
          ],
          ["弟弟笑着说：“下雨天也很好玩！”", "He laughs and says a rainy day is fun too."],
        ),
      ],
    },
    {
      id: "chinese-summer-at-grandmas",
      title: ["在奶奶家过夏天", "Summer at Grandma's"],
      body: `今年夏天，我回中国，在奶奶家住了一个月。奶奶家在一个小城里，门前有一条小河。

每天早上，我和邻居家的孩子一起去河边玩。我们看鱼，捉小鱼。他们说我的中文有点儿怪，可是都喜欢跟我玩。

走的那天，他们送我到车站，问我：“明年夏天你还来吗？”我说：“一定来！”`,
      xp: 2,
      questions: [
        question(
          ["奶奶家门前有什么？", "What is in front of Grandma's house?"],
          ["一条小河", "A small river"],
          [
            ["一个公园", "A park"],
            ["一个大市场", "A big market"],
            ["一条大街", "A wide street"],
          ],
          ["第一段说：“门前有一条小河。”", "The first paragraph says a small river runs past the door."],
        ),
        question(
          ["邻居家的孩子觉得我的中文怎么样？", "What do the neighbours' children think of the child's Chinese?"],
          ["有点儿怪", "A bit odd"],
          [
            ["很好", "Very good"],
            ["听不懂", "They cannot understand it"],
            ["跟他们一样", "Just like theirs"],
          ],
          ["文中说：“他们说我的中文有点儿怪，可是都喜欢跟我玩。”", "The text says they found it a bit odd but liked playing anyway."],
        ),
        question(
          ["走的那天，他们问我什么？", "What do they ask on the day the child leaves?"],
          ["明年夏天还来不来", "Whether the child will come back next summer"],
          [
            ["什么时候回家", "When the child goes home"],
            ["中文是谁教的", "Who taught the child Chinese"],
            ["外国好不好玩", "Whether abroad is fun"],
          ],
          ["他们问：“明年夏天你还来吗？”", "They ask whether the child will come again next summer."],
        ),
      ],
    },
    {
      id: "chinese-red-leaves-for-grandma",
      title: ["给奶奶的红叶子", "Red Leaves for Grandma"],
      body: `秋天到了，我家门前的树叶都黄了，有的还是红的。风来了，叶子一片一片地飘下来。

我拿了几片最好看的红叶子，放在一本书里。过了两个星期，叶子干了。我把它们贴在一张纸上，写上“奶奶，秋天好！”，放在给奶奶的信里。

奶奶打电话来说：“我没有看见外国的秋天，可是我看见了你的秋天。”`,
      xp: 2,
      questions: [
        question(
          ["风来了，树叶怎么样？", "What do the leaves do when the wind comes?"],
          ["一片一片地飘下来", "They float down one by one"],
          [
            ["都还是绿的", "They are still green"],
            ["一下子都不见了", "They vanish at once"],
            ["都在树上不动", "They stay still on the tree"],
          ],
          ["文中说：“风来了，叶子一片一片地飘下来。”", "The text says the leaves float down one by one."],
        ),
        question(
          ["我先把红叶子放在哪里？", "Where does the child first put the red leaves?"],
          ["一本书里", "Inside a book"],
          [
            ["桌子上", "On the desk"],
            ["盒子里", "In a box"],
            ["信里", "In the letter"],
          ],
          ["叶子先“放在一本书里”，干了以后才贴在纸上，放进信里。", "The leaves go into a book first, and into the letter only once dry."],
        ),
        question(
          ["奶奶说“看见了你的秋天”，说的是什么？", 'What does Grandma mean by "I saw your autumn"?'],
          ["我送给她的红叶子", "The red leaves the child sent"],
          [
            ["外国秋天的照片", "Photos of autumn abroad"],
            ["电视里的秋天", "Autumn on television"],
            ["她门前的树", "The tree outside her door"],
          ],
          ["奶奶没有去外国，看见的是信里我贴的红叶子。", "Grandma never went abroad: she saw the leaves in the letter."],
        ),
      ],
    },
    {
      id: "chinese-new-year-on-the-phone",
      title: ["电话里的新年", "New Year on the Phone"],
      body: `春节前一天的晚上，我一个人在外国。这里不过春节，我和每天一样下班回家。

回到家，我给自己做了一碗面，又打电话给爸爸妈妈。电话里很热闹，有电视里的歌声，有哥哥姐姐的笑声，还有小孩子在喊“新年好”。

妈妈问我：“你那里冷不冷？吃饭了吗？”我说：“都好。”放下电话，我打开电视看中国的春节晚会，一边吃面，一边和他们一起过年。`,
      xp: 2,
      questions: [
        question(
          ["春节前一天，我在哪里？", "Where is the writer on the eve of New Year?"],
          ["一个人在外国", "Alone abroad"],
          [
            ["在爸爸妈妈家", "At the parents' home"],
            ["在哥哥家", "At an older brother's"],
            ["在飞机上", "On a plane"],
          ],
          ["第一句说：“春节前一天的晚上，我一个人在外国。”", "The first sentence says the writer is alone abroad."],
        ),
        question(
          ["电话里能听到什么？", "What can be heard on the phone?"],
          ["电视里的歌声和大家的笑声", "The television and everyone laughing"],
          [
            ["下雨声", "Rain"],
            ["很安静，什么也听不到", "Silence"],
            ["火车声", "A train"],
          ],
          ["文中说电话里“有电视里的歌声，有哥哥姐姐的笑声”。", "The text names the television and the brother's and sister's laughter."],
        ),
        question(
          ["我是怎么“和他们一起过年”的？", 'How does the writer spend New Year "with them"?'],
          ["一边看中国的春节晚会，一边吃面", "Watching the Chinese New Year gala while eating noodles"],
          [
            ["坐飞机回家", "Flying home"],
            ["请朋友来家里", "Inviting friends round"],
            ["和他们说了一晚上的话", "Talking with them all night"],
          ],
          [
            "放下电话以后，我“一边吃面，一边和他们一起过年”，看的是同一个春节晚会。",
            "After the call the writer watches the same gala while eating noodles.",
          ],
        ),
      ],
    },
  ],
);

/** bridgeOneReading are the further reading units of heritage bridge 1. */
export const bridgeOneReading = [bridgeOneDays, bridgeOneFood, bridgeOneSeasons];
