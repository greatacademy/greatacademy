// The reading unit of the A2 theme Neighbors and Community: places, people and helping out, with comparisons and
// possessives.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-neighborhood",
  "a2-words-community-actions",
  "a2-words-people-around",
  "a2-words-describing-places",
  "a2-words-pronouns",
  "comparatives-and-superlatives",
  "possessive-pronouns",
  "apostrophes-and-possessives",
]);

/** readingNeighborhood is the reading unit of the theme Neighbors and Community. */
export const readingNeighborhood: ReadingUnitDef = {
  id: "a2-reading-neighborhood",
  title: t("Neighbors and Community", "邻里和社区"),
  passages: [
    passage({
      id: "a2-neighbors-the-new-bakery-on-the-square",
      title: ["The New Bakery on the Square", "广场上的新面包店"],
      body: `For many years there was an empty shop on the corner of our square. Last spring a young man and his wife, Paul and Rita, opened a bakery there.

Every morning they start work at four o'clock. When I walk to school at seven, the whole square smells of fresh bread. Paul bakes the bread, and Rita makes cakes and cookies. Her lemon cake is the best in town.

The bakery is small, but it is always full. People from the neighborhood meet there for coffee, and old Mr. Kim reads his book there every morning. On Saturdays, children watch Paul through a big window while he works.

The bread is a little more expensive than the bread at the big shop on Main Street, but it is much better. And Paul and Rita are friendly. They know the names of everyone who comes in.

Our square was quiet and a bit boring before. Now it is the busiest and friendliest place in the neighborhood.`,
      grammar: ["comparatives-and-superlatives"],
      names: ["Paul", "Rita", "Mr", "Kim", "Main"],
      questions: [
        [
          ["What was on the corner of the square before the bakery?", "面包店开张前，广场角落里是什么？"],
          ["An empty shop", "一家空着的店"],
          [
            ["A playground", "一个游乐场"],
            ["A bank", "一家银行"],
          ],
          ['The first sentence says: "there was an empty shop on the corner of our square."', "第一句说那里很多年来一直是一家空店。"],
        ],
        [
          ["Who makes the cakes at the bakery?", "面包店里谁做蛋糕？"],
          ["Rita", "丽塔"],
          [
            ["Paul", "保罗"],
            ["Mr. Kim", "金先生"],
          ],
          [
            'The passage says: "Paul bakes the bread, and Rita makes cakes and cookies."',
            "保罗烤面包，丽塔做蛋糕和饼干；金先生是来看书的老人。",
          ],
        ],
        [
          ["How is the bakery's bread different from the bread at the big shop?", "面包店的面包和大商店的面包有什么不同？"],
          ["It costs a little more, but it is much better", "贵一点，但好得多"],
          [
            ["It is cheaper and better", "更便宜也更好"],
            ["It is cheaper, but it is not as good", "更便宜，但没那么好"],
          ],
          [
            'The passage says: "The bread is a little more expensive than the bread at the big shop on Main Street, but it is much better."',
            "more expensive than 说明它更贵，much better 说明它好得多。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-village-that-shares",
      title: ["A Village That Shares", "一个分享的村子"],
      body: `In the small village of Elm Hill, people share many things. Next to the church there is a little house of wood, and it is full of things that people don't use every day: bikes, tents, games, books, a big pan for parties and even a boat.

If you need something, you can take it, use it and bring it back. You don't have to pay. Everyone in the village is a member of the group.

The idea started five years ago. Anna Berg, a teacher, noticed that every family had the same things, and they used them only a few times a year. "Why should every house have its own tent?" she asked. She organized a meeting, and twenty families joined.

Now there are more than sixty members. People also share their time. Young people help old people with their shopping, and old people teach children to cook, paint and repair bikes.

"Our village is small," says Anna, "but we have more than bigger villages, because we share."`,
      grammar: ["comparatives-and-superlatives"],
      names: ["Elm", "Anna", "Berg"],
      questions: [
        [
          ["What is in the little house next to the church?", "教堂旁边的小房子里有什么？"],
          ["Things people can borrow, like bikes and tents", "人们可以借用的东西，比如自行车和帐篷"],
          [
            ["Food from the farms", "农场里的食物"],
            ["Old clothes to sell", "要卖的旧衣服"],
          ],
          [
            'The passage says it is "full of things that people don\'t use every day: bikes, tents, games, books".',
            "小房子里放着大家不常用的东西，可以拿去用再还回来。",
          ],
        ],
        [
          ["Who started the idea?", "这个主意是谁提出的？"],
          ["Anna Berg, a teacher", "老师安娜·伯格"],
          [
            ["The leader of the church", "教堂的负责人"],
            ["The children of the village", "村里的孩子们"],
          ],
          [
            'The passage says: "Anna Berg, a teacher, noticed that every family had the same things."',
            "是一位叫安娜·伯格的老师发现了这个问题并组织了会议。",
          ],
        ],
        [
          ["How many members are there now?", "现在有多少成员？"],
          ["More than sixty", "六十多个"],
          [
            ["Twenty", "二十个"],
            ["Five", "五个"],
          ],
          ['The passage says: "Now there are more than sixty members."', "一开始有二十个家庭加入，现在有六十多个成员；五是年数。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-our-noisy-street",
      title: ["Our Noisy Street", "我们吵闹的街道"],
      body: `I live on Bridge Street, and it is the noisiest street in our town. There is a big school at one end and a bus station at the other end.

Every morning at seven the buses start. At eight, hundreds of children walk past my window, shouting and laughing. In the afternoon the traffic is terrible, and the cars are louder than the buses. Even at night it is not quiet, because the restaurant across the street is open until twelve.

My cousin lives in a village in the mountains. Her street is much quieter than mine. It is also safer and prettier, with flowers in front of every house. When I visit her, I sleep for ten hours!

But my street has good things too. I can walk to school in two minutes. There are shops, a library and a park near my house, and I never feel lonely. My cousin has to take a bus for an hour to get to her school.

So which street is better? I think hers is more peaceful, but mine is more fun.`,
      grammar: ["comparatives-and-superlatives", "possessive-pronouns"],
      names: ["Bridge"],
      questions: [
        [
          ["Why is the street not quiet at night?", "为什么这条街晚上也不安静？"],
          ["A restaurant is open until twelve", "一家餐馆营业到十二点"],
          [
            ["The buses start at night", "公共汽车晚上开始运行"],
            ["The children play outside", "孩子们在外面玩"],
          ],
          [
            'The passage says: "it is not quiet, because the restaurant across the street is open until twelve."',
            "because 后面说明原因：街对面的餐馆开到十二点。",
          ],
        ],
        [
          ["What is better about the cousin's street?", "表妹住的街道哪方面更好？"],
          ["It is quieter, safer and prettier", "更安静、更安全、更漂亮"],
          [
            ["It is nearer to her school", "离她的学校更近"],
            ["It has more shops", "商店更多"],
          ],
          [
            'The passage says her street is "much quieter than mine. It is also safer and prettier".',
            "表妹的街更安静、更安全、更漂亮；但她上学要坐一小时公共汽车。",
          ],
        ],
        [
          ["What does the writer think in the end?", "作者最后是怎么想的？"],
          ["Hers is more peaceful, but mine is more fun", "她的街更宁静，我的街更有趣"],
          [
            ["The writer wants to move to the village", "作者想搬到村子里去"],
            ["Both streets are boring", "两条街都很无聊"],
          ],
          ['The last sentence says: "I think hers is more peaceful, but mine is more fun."', "hers 指表妹的街，mine 指作者自己的街。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-playground-volunteers",
      title: ["The Playground Volunteers", "游乐场志愿者"],
      body: `The playground in our neighborhood was old and ugly. Some of the toys were broken, there were old bottles and papers on the ground, and children didn't want to play there.

Last spring Mr. Brown, the owner of the shoe shop, decided to do something. He put a notice on the door of his shop: "Help us fix our playground! Saturday, nine o'clock."

Forty people came: parents, children, old people and even the police officer from the corner. They worked all day. Some people collected the bottles and papers. Others painted the walls yellow and blue. Two fathers repaired the old toys, and the children planted flowers and small trees.

At five o'clock they finished. The playground looked new. Mr. Brown thanked everyone and gave them pizza.

Now the playground is the busiest place in the neighborhood. The volunteers meet there on the first Saturday of every month to keep it clean and safe.`,
      grammar: ["past-simple-regular", "comparatives-and-superlatives"],
      names: ["Mr", "Brown"],
      questions: [
        [
          ["Who organized the work at the playground?", "谁组织了游乐场的劳动？"],
          ["Mr. Brown, the owner of a shop", "布朗先生，一家店的老板"],
          [
            ["The police officer", "警察"],
            ["The teachers of the school", "学校的老师"],
          ],
          [
            'The passage says: "Mr. Brown, the owner of the shoe shop, decided to do something."',
            "鞋店老板布朗先生在门上贴了通知，召集大家。",
          ],
        ],
        [
          ["What did the children do?", "孩子们做了什么？"],
          ["They planted flowers and small trees", "种花和小树"],
          [
            ["They repaired the old toys", "修旧玩具"],
            ["They painted the walls", "刷墙"],
          ],
          ['The passage says: "the children planted flowers and small trees."', "修玩具的是两位爸爸，刷墙的是其他人，孩子们种了花和小树。"],
        ],
        [
          ["When do the volunteers meet now?", "志愿者现在什么时候见面？"],
          ["On the first Saturday of every month", "每月第一个星期六"],
          [
            ["Every Sunday", "每个星期天"],
            ["Once a year", "每年一次"],
          ],
          ['The last sentence says they "meet there on the first Saturday of every month".', "最后一句说他们每月第一个星期六在那里见面。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-mrs-lees-garden",
      title: ["Mrs. Lee's Garden", "李太太的花园"],
      body: `Mrs. Lee is eighty-two years old, and she lives alone in the house next to ours. Her garden is the prettiest on our street. It has roses, sunflowers and a small lemon tree. She works in it every day, and in summer it is full of color.

Last winter Mrs. Lee fell on the ice and hurt her knee. She couldn't walk well for months, and she couldn't work in her garden. In spring the garden looked sad and empty, and Mrs. Lee looked sad too.

My sister and I wanted to help. After school we went to her house and asked, "Can we work in your garden? You can tell us what to do." She smiled. "That's very kind of you," she said.

Every afternoon for two months we worked in the garden, and Mrs. Lee sat on a chair and told us what to do. We learned a lot about plants. She also told us stories about her life in Korea.

By the summer the garden was beautiful again, and Mrs. Lee's knee was better. Now she says, "This garden isn't only mine. It's ours."`,
      grammar: ["possessive-pronouns", "apostrophes-and-possessives"],
      names: ["Mrs", "Lee", "Lee's", "Korea"],
      questions: [
        [
          ["Why couldn't Mrs. Lee work in her garden?", "李太太为什么不能在花园里干活？"],
          ["She hurt her knee on the ice", "她在冰上摔伤了膝盖"],
          [
            ["She went to Korea", "她去了韩国"],
            ["She was too busy", "她太忙了"],
          ],
          ['The passage says: "Mrs. Lee fell on the ice and hurt her knee."', "去年冬天她在冰上摔倒，伤了膝盖，好几个月走不好路。"],
        ],
        [
          ["What did Mrs. Lee do while the girls worked?", "女孩们干活时李太太在做什么？"],
          ["She sat on a chair and told them what to do", "坐在椅子上告诉她们怎么做"],
          [
            ["She cooked dinner for them", "给她们做晚饭"],
            ["She slept in the house", "在屋里睡觉"],
          ],
          ['The passage says: "Mrs. Lee sat on a chair and told us what to do."', "李太太坐在椅子上指导她们，还讲了自己在韩国的故事。"],
        ],
        [
          ['What does Mrs. Lee mean by "It\'s ours"?', '李太太说 "It\'s ours" 是什么意思？'],
          ["The garden belongs to her and the girls now", "花园现在属于她和两个女孩"],
          [
            ["The garden belongs only to the girls now", "花园现在只属于两个女孩"],
            ["She wants to sell the garden", "她想卖掉花园"],
          ],
          ["She says: \"This garden isn't only mine. It's ours.\"", "ours 是“我们的”，包括她自己和两个女孩，所以说花园不只是她的。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-stranger-at-the-door",
      title: ["A Stranger at the Door", "门口的陌生人"],
      body: `Last Saturday I was at home alone when I heard someone at the door. I looked out of the window. There was a man I didn't know. He was tall, with a gray coat and a big bag.

My parents always say, "Don't open the door to strangers." So I didn't open it. I asked through the door, "Who are you?"

"I'm Peter Novak," the man said. "I'm looking for my sister, Eva. Does she live here?"

"No," I said. "I'm sorry." He looked tired and worried. "I came by train from Prague," he said. "She wrote the name of this street on a card, but maybe it is the wrong street."

Then I remembered that a woman called Eva lived at number twelve. "Try number twelve," I said.

From the window, I watched him walk to number twelve. A woman opened the door, and she cried and laughed at the same time.

Later, Eva came to our house with a cake to thank me. "You were careful and helpful," she said. "That was the right thing to do."`,
      grammar: ["past-simple-irregular"],
      names: ["Peter", "Novak", "Eva", "Prague"],
      questions: [
        [
          ["Why didn't the writer open the door?", "作者为什么没有开门？"],
          ["The parents say not to open the door to strangers", "父母说不要给陌生人开门"],
          [
            ["The door was broken", "门坏了"],
            ["The writer was asleep", "作者在睡觉"],
          ],
          [
            "The passage says: \"My parents always say, 'Don't open the door to strangers.' So I didn't open it.\"",
            "作者记得父母的话，所以隔着门问话。",
          ],
        ],
        [
          ["Who was the man looking for?", "那个男人在找谁？"],
          ["His sister", "他的妹妹"],
          [
            ["His mother", "他的妈妈"],
            ["His friend from Prague", "他在布拉格的朋友"],
          ],
          ['The man says: "I\'m looking for my sister, Eva."', "他说他在找妹妹伊娃。"],
        ],
        [
          ["How did the writer help?", "作者是怎么帮忙的？"],
          ["By telling him to try number twelve", "让他去十二号试试"],
          [
            ["By calling the police", "打电话报警"],
            ["By walking with him to the station", "陪他走到车站"],
          ],
          ['The writer says: "Try number twelve."', "作者想起十二号住着一位叫伊娃的女人，就让他去那里试试。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-quietest-place-in-town",
      title: ["The Quietest Place in Town", "城里最安静的地方"],
      body: `Our town is busy. There are crowded markets, noisy streets and a lot of traffic. But I know the quietest place in town: the old library garden.

It is behind the library, and you go in through a small gate. Not many people know about it. There is a fountain in the center, some old trees and a few chairs. Birds sing in the trees, and you can hear the water of the fountain.

I go there after school on most days. I sit under the biggest tree and read, or I just think. It is the most peaceful place I know.

The garden is safer and cleaner than the park, and it is much quieter than the square. It is also free! There is only one rule: you must speak quietly, because people are reading.

Last week my best friend asked me, "Where do you go every afternoon?" I thought for a moment. Then I said, "Come with me. I'll show you." I hope she doesn't tell everyone!`,
      grammar: ["comparatives-and-superlatives"],
      questions: [
        [
          ["Where is the garden?", "这个花园在哪里？"],
          ["Behind the library", "在图书馆后面"],
          [
            ["Next to the market", "在市场旁边"],
            ["In the park", "在公园里"],
          ],
          ['The passage says: "It is behind the library, and you go in through a small gate."', "花园在图书馆后面，从一扇小门进去。"],
        ],
        [
          ["What is the only rule of the garden?", "花园唯一的规定是什么？"],
          ["You must speak quietly", "必须小声说话"],
          [
            ["You must pay at the gate", "必须在门口付钱"],
            ["Children can't come in", "孩子不能进去"],
          ],
          [
            'The passage says: "There is only one rule: you must speak quietly, because people are reading."',
            "花园是免费的，唯一的规定是小声说话。",
          ],
        ],
        [
          ["How is the garden different from the square?", "花园和广场有什么不同？"],
          ["It is much quieter", "安静得多"],
          [
            ["It is bigger", "更大"],
            ["It is more crowded", "更拥挤"],
          ],
          ['The passage says: "it is much quieter than the square."', "much quieter than 表示“比……安静得多”。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-welcome-to-the-neighborhood",
      title: ["Welcome to the Neighborhood", "欢迎来到我们街区"],
      body: `Hello, new neighbors!

We are the Ortiz family from number nine, and we are happy that you are here on Green Street. Here are some things that are good to know.

The best bakery is on the square, five minutes from here. Go early, because the fresh bread is gone by ten. The market is open on Tuesdays and Saturdays, and the vegetables there are cheaper and fresher than in the shops.

The playground is at the end of the street, and the library is next to the church. The library is free, and it has a corner for children. The bus to the city center stops in front of the bank.

Our street is quiet and safe, and the neighbors are friendly. Mr. Kim at number four is a doctor, and Mrs. Patel at number seven organizes a party in the square every summer. Everyone is invited!

If you need anything, our house is the one with the red door. Please come and say hello. Our son Diego is nine, and he would like a new friend!

Best wishes,
Ana and Luis Ortiz`,
      grammar: ["comparatives-and-superlatives"],
      names: ["Ortiz", "Green", "Mr", "Kim", "Mrs", "Patel", "Diego", "Ana", "Luis"],
      questions: [
        [
          ["When is the market open?", "市场什么时候开？"],
          ["On Tuesdays and Saturdays", "星期二和星期六"],
          [
            ["Every day", "每天"],
            ["On Sundays", "星期天"],
          ],
          ['The note says: "The market is open on Tuesdays and Saturdays."', "便条上说市场星期二和星期六开。"],
        ],
        [
          ["Where does the bus to the city center stop?", "去市中心的公共汽车停在哪里？"],
          ["In front of the bank", "银行门前"],
          [
            ["Next to the church", "教堂旁边"],
            ["At the end of the street", "街道尽头"],
          ],
          [
            'The note says: "The bus to the city center stops in front of the bank."',
            "教堂旁边是图书馆，街道尽头是游乐场，公共汽车停在银行门前。",
          ],
        ],
        [
          ["Who organizes a party every summer?", "谁每年夏天组织聚会？"],
          ["Mrs. Patel", "帕特尔太太"],
          [
            ["Mr. Kim", "金先生"],
            ["The Ortiz family", "奥尔蒂斯一家"],
          ],
          [
            'The note says: "Mrs. Patel at number seven organizes a party in the square every summer."',
            "金先生是医生，帕特尔太太每年夏天在广场组织聚会。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-where-is-lucky",
      title: ["Where Is Lucky?", "“幸运”在哪里？"],
      body: `On Monday morning, Lin Tao saw a notice on the wall next to the bus stop. It had a photo of a white cat with one black ear. "Lost cat," it said. "Her name is Lucky. She is very shy. Please call Mrs. Wang."

Lin Tao read the notice twice. He felt sorry for Mrs. Wang. She was an old woman who lived alone on the third floor of his building.

After school, he walked around the neighborhood and looked for the cat. He looked under cars, behind trees and near the rubbish bins. He called her name, but nothing happened. When it began to get dark, he went home.

That night, he heard a strange noise. It came from the stairs below his apartment. He opened the door quietly. There, in the corner, was a white cat with one black ear. She was shaking and very hungry.

Lin Tao did not try to catch her. Instead, he put some fish on a plate and went to get his mom. Then they called Mrs. Wang. Five minutes later, she came down the stairs as fast as she could. When she saw Lucky, she smiled and held her close.

"Thank you," she said to Lin Tao. "Tomorrow I will make you some dumplings."`,
      names: ["Lin", "Tao", "Wang"],
      questions: [
        [
          ["How could people recognize the lost cat?", "人们怎样认出这只走失的猫？"],
          ["She was white with one black ear", "她是白色的，有一只黑耳朵"],
          [
            ["She was black with one white ear", "她是黑色的，有一只白耳朵"],
            ["She was very big and friendly", "她个子很大，很友好"],
          ],
          ['"It had a photo of a white cat with one black ear."', "通知上有一张照片，是一只长着一只黑耳朵的白猫。"],
        ],
        [
          ["Where did Lin Tao find the cat?", "林涛在哪里找到了猫？"],
          ["On the stairs below his apartment", "在他家楼下的楼梯上"],
          [
            ["Under a car near the bus stop", "在公交站旁的一辆车下面"],
            ["Near the rubbish bins in the street", "在街上的垃圾桶旁边"],
          ],
          [
            '"It came from the stairs below his apartment ... There, in the corner, was a white cat."',
            "声音来自他家楼下的楼梯……角落里有一只白猫。",
          ],
        ],
        [
          ["Why did Lin Tao not try to catch the cat?", "林涛为什么没有去抓猫？"],
          ["The cat was shy and scared, so he gave her food instead", "猫胆小又害怕，所以他改为给她喂吃的"],
          [
            ["He was afraid that the cat would hurt him", "他怕猫会伤到他"],
            ["His mom told him not to touch cats", "妈妈告诉他不要碰猫"],
          ],
          [
            'The notice said "She is very shy," and she "was shaking." "Instead, he put some fish on a plate."',
            "通知上说她很胆小，她当时在发抖，所以他没抓她，而是放了一盘鱼。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-the-chess-players-in-the-park",
      title: ["The Chess Players in the Park", "公园里的下棋人"],
      body: `Every afternoon, a group of old men meets under a big tree in the park near my home. They bring small chairs, bottles of tea and a board for Chinese chess.

When I was eight, I often stopped to watch them on my way home from school. I did not understand the rules, but I liked the noise. The players hit the pieces on the board very hard, and the people watching always gave advice. "Move your horse!" "No, not there!"

One day, an old man called Mr. Zhou saw me watching. "Do you want to learn?" he asked. I nodded. He moved his chair, and I sat down next to him. He showed me how each piece moves. "The soldier can only go forward," he said. "But when it crosses the river, it can also move to the side."

After that, I played with Mr. Zhou almost every day. I lost every game for three months. Then one afternoon, I won. All the old men cheered, and Mr. Zhou laughed louder than anyone.

Now I am twelve. Mr. Zhou moved away last year to live with his daughter, but I still go to the park. Sometimes a younger child stops to watch, and I ask, "Do you want to learn?"`,
      names: ["Zhou"],
      questions: [
        [
          ["Why did the writer like watching the chess games at first?", "作者起初为什么喜欢看下棋？"],
          ["The writer liked the noise", "作者喜欢那热闹的声音"],
          [
            ["The writer understood all the rules", "作者懂得所有规则"],
            ["The old men gave the writer snacks", "老人们给作者零食吃"],
          ],
          ['"I did not understand the rules, but I liked the noise."', "我不懂规则，但我喜欢那种热闹。"],
        ],
        [
          ["What can the soldier do after it crosses the river?", "兵过河以后能怎么走？"],
          ["It can also move to the side", "它也可以横着走"],
          [
            ["It can go back", "它可以后退"],
            ["It can jump over other pieces", "它可以跳过别的棋子"],
          ],
          ['"But when it crosses the river, it can also move to the side."', "但过了河以后，它也可以横着走。"],
        ],
        [
          ["What does the writer do now when a younger child watches?", "现在有小孩来看时，作者会怎么做？"],
          ["Offers to teach the child, like Mr. Zhou did", "像周爷爷那样提出教那个孩子"],
          [
            ["Tells the child to go home", "让那个孩子回家"],
            ["Asks Mr. Zhou to come back", "请周爷爷回来"],
          ],
          [
            "\"Sometimes a younger child stops to watch, and I ask, 'Do you want to learn?'\"",
            '有时会有小一点的孩子停下来看，我就问："你想学吗？"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-the-night-market",
      title: ["The Night Market", "夜市"],
      body: `Near my home, there is a small street that is quiet during the day. But every evening at six o'clock, it changes. People arrive with tables, lights and small trucks. In less than an hour, it becomes a busy night market.

The first thing you notice is the smell. There is meat cooking on sticks, sweet potatoes on the fire, and fried noodles in big pans. My favorite table belongs to an old couple. They sell hot pancakes with egg and green onion, and they have been at the market for more than twenty years.

You can buy other things too: socks, phone covers, toys, plants and even small fish in plastic bags. Some people sell things that they have made themselves, like bags or necklaces.

The market is also a place to meet people. Old friends stop to chat. Young people take photos of the food and post them online.

Some neighbors did not like the market. They said it was too noisy and left a lot of rubbish. So last year, the people who work at the market made a new rule. Every night at ten, they stop selling and clean the street together. By half past ten, the street is quiet and clean again, as if nothing happened.`,
      questions: [
        [
          ["When does the night market start?", "夜市几点开始？"],
          ["At six o'clock in the evening", "晚上六点"],
          [
            ["At ten o'clock at night", "晚上十点"],
            ["Early in the morning", "一大早"],
          ],
          ['"But every evening at six o\'clock, it changes."', "但每天晚上六点，这里就变了样。"],
        ],
        [
          ["What does the old couple sell?", "那对老夫妇卖什么？"],
          ["Hot pancakes with egg and green onion", "加鸡蛋和葱的热煎饼"],
          [
            ["Fried noodles in big pans", "大锅炒面"],
            ["Meat cooked on sticks", "烤肉串"],
          ],
          ['"They sell hot pancakes with egg and green onion."', "他们卖加了鸡蛋和葱的热煎饼。"],
        ],
        [
          ["Why did the market make a new rule?", "夜市为什么定了新规矩？"],
          ["Some neighbors said it was too noisy and left rubbish", "一些邻居说它太吵，还留下很多垃圾"],
          [
            ["The old couple wanted to go home early", "那对老夫妇想早点回家"],
            ["Too many young people took photos", "拍照的年轻人太多了"],
          ],
          [
            '"Some neighbors did not like the market. They said it was too noisy and left a lot of rubbish. So last year ... made a new rule."',
            "一些邻居不喜欢夜市，说它太吵，还留下很多垃圾。所以去年……定了新规矩。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-painting-the-old-wall",
      title: ["Painting the Old Wall", "给旧墙画画"],
      body: `At the end of our street, there was a long gray wall. It was old and dirty, and people often wrote rude words on it.

Last summer, a young artist called Ms. Lin moved into our neighborhood. One day, she knocked on doors with a plan. "Let's paint the wall together," she said. "We can make it beautiful."

The neighborhood office agreed to pay for the paint, so Ms. Lin started. First, she asked everyone for ideas. Children drew pictures, and old people told stories about the street in the past. Then she made one big design that included many of the ideas.

Every weekend for a month, people came to help. Ms. Lin painted the hard parts, and the rest of us filled in the colors. I painted part of a river and three yellow ducks. My grandpa has lived on the street for sixty years. He painted the old bridge that he remembered from when he was a boy.

When the wall was finished, it showed the whole history of our street, from the old village to the busy city today.

Now people stop to take photos. Nobody writes rude words on it any more. "It is our wall now," Grandpa says.`,
      names: ["Lin"],
      questions: [
        [
          ["What was the problem with the wall at first?", "这面墙起初有什么问题？"],
          ["It was old and dirty, with rude words on it", "它又旧又脏，上面写着脏话"],
          [
            ["It was falling down", "它快要倒了"],
            ["It was too high to paint", "它太高，没法画"],
          ],
          ['"It was old and dirty, and people often wrote rude words on it."', "它又旧又脏，人们常在上面写脏话。"],
        ],
        [
          ["How did Ms. Lin get ideas for the design?", "林老师是怎样为设计收集想法的？"],
          ["She asked everyone, and children and old people shared pictures and stories", "她征求大家的意见，孩子们画画，老人们讲故事"],
          [
            ["She copied a famous painting", "她照着一幅名画画"],
            ["She looked at photos online", "她在网上看照片"],
          ],
          [
            '"First, she asked everyone for ideas. Children drew pictures, and old people told stories about the street in the past."',
            "她先征求大家的想法，孩子们画画，老人们讲这条街过去的故事。",
          ],
        ],
        [
          ["What did Grandpa paint?", "爷爷画了什么？"],
          ["The old bridge he remembered from his childhood", "他记忆中小时候的那座老桥"],
          [
            ["Three yellow ducks", "三只黄色的鸭子"],
            ["The busy city today", "今天繁忙的城市"],
          ],
          ['"He painted the old bridge that he remembered from when he was a boy."', "他画了他小时候记得的那座老桥。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-dancing-in-the-square",
      title: ["Dancing in the Square", "广场舞"],
      body: `Every evening at seven o'clock, the square near our apartment fills with music. About fifty women, and a few men, stand in rows and dance together. Most of them are over fifty years old. This is square dancing, and it is very popular in China.

My grandma is one of them. She started two years ago, after she stopped working. "At first I only watched," she told me. "I was shy. But the other women asked me to join, and now they are my best friends."

The group has a leader called Mrs. Zhao. She chooses the music and teaches the new dances. Some dances are slow and traditional. Others use fast, modern songs.

Grandma says the dancing is good for her body and her mind. Her legs are stronger, and she sleeps better. She also has to remember lots of moves.

Not everyone in the neighborhood was happy at first. Some young people said the music was too loud when they wanted to study or sleep. So the group had a meeting with the neighbors. Now they play the music more quietly, and they always stop at eight o'clock.

Last week, Grandma taught me a dance. I was terrible, and all the women laughed. But it was a lot of fun.`,
      names: ["Zhao"],
      questions: [
        [
          ["How did Grandma start square dancing?", "奶奶是怎样开始跳广场舞的？"],
          ["She watched at first, and then the women asked her to join", "她起初只是看，后来那些阿姨邀请她加入"],
          [
            ["Mrs. Zhao was her teacher at school", "赵阿姨是她上学时的老师"],
            ["Her doctor told her to dance", "医生让她跳舞"],
          ],
          ['"At first I only watched ... But the other women asked me to join."', "起初我只是看……可是其他阿姨邀请我加入。"],
        ],
        [
          ["What does Mrs. Zhao do?", "赵阿姨负责什么？"],
          ["She chooses the music and teaches new dances", "她选音乐、教新舞"],
          [
            ["She plays the music on a piano", "她弹钢琴伴奏"],
            ["She tells the group when to go home", "她通知大家什么时候回家"],
          ],
          ['"She chooses the music and teaches the new dances."', "她挑选音乐，教新的舞蹈。"],
        ],
        [
          ["How did the group solve the problem with the neighbors?", "舞蹈队怎样解决了和邻居的问题？"],
          ["They play the music more quietly and stop at eight", "他们把音乐放小声，八点就停"],
          [
            ["They moved to another square", "他们换了一个广场"],
            ["They stopped dancing for a month", "他们停跳了一个月"],
          ],
          [
            '"Now they play the music more quietly, and they always stop at eight o\'clock."',
            "现在他们把音乐放得小声些，而且总在八点停下。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighborhood-the-man-who-fixes-bikes",
      title: ["The Man Who Fixes Bikes", "修自行车的人"],
      body: `On the corner of our street, under a big tree, there is a small table with lots of tools on it. This is where Mr. Qian fixes bikes. He has worked in the same place for more than thirty years.

He does not have a shop. He only has his table, a small chair, a box of tools and an old umbrella for rainy days. But everyone in the neighborhood knows him. When a bike has a problem, people say, "Take it to Mr. Qian."

He can fix almost anything. Last week, there was a hole in the back wheel of my bike. Mr. Qian put the wheel in a bowl of water and looked for the place where the air came out. In five minutes, he found the hole and fixed it. He only asked for a few coins.

People often stop to talk to him while he works. Children ask him to fix their toys, and he often does it for free.

Last month, there was a problem. The city wanted to move small businesses away from the street. But many neighbors wrote letters to help Mr. Qian. In the end, he could stay.

"This corner is my home," he says. "And these people are my family."`,
      names: ["Qian"],
      questions: [
        [
          ["What does Mr. Qian use when it rains?", "下雨时钱师傅用什么？"],
          ["An old umbrella", "一把旧伞"],
          [
            ["A small shop", "一间小店"],
            ["The big tree only", "只靠那棵大树"],
          ],
          [
            '"He only has his table, a small chair, a box of tools and an old umbrella for rainy days."',
            "他只有一张桌子、一把小椅子、一箱工具和一把下雨天用的旧伞。",
          ],
        ],
        [
          ["How did Mr. Qian find the hole in the wheel?", "钱师傅是怎样找到车轮上的洞的？"],
          ["He put the wheel in water and looked for air coming out", "他把车轮放进水里，找漏气的地方"],
          [
            ["He listened to the wheel carefully", "他仔细听车轮的声音"],
            ["He asked the writer where it was", "他问作者洞在哪里"],
          ],
          [
            '"Mr. Qian put the wheel in a bowl of water and looked for the place where the air came out."',
            "钱师傅把车轮放进一盆水里，找漏气的地方。",
          ],
        ],
        [
          ["Why could Mr. Qian stay on the corner?", "钱师傅为什么能留在街角？"],
          ["Many neighbors wrote letters to help him", "许多邻居写信帮他"],
          [
            ["He opened a real shop", "他开了一家真正的店"],
            ["The city gave him a prize", "市里给他颁了奖"],
          ],
          ['"But many neighbors wrote letters to help Mr. Qian. In the end, he could stay."', "但许多邻居写信帮钱师傅，最后他得以留下。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-garden-on-the-roof",
      title: ["The Garden on the Roof", "屋顶上的菜园"],
      body: `Our apartment building is eighteen floors high, and there is not much green around it. For years, the roof was just an empty gray space.

Then last spring, Mr. Fang on the tenth floor had an idea. He was a farmer before he moved to the city, and he missed working with plants. He asked the building manager if people could grow vegetables on the roof. The manager agreed, as long as everyone kept it clean and safe.

Mr. Fang put a notice in the lift, and twelve families wanted to join. Each family got a big wooden box full of soil. My family chose to grow tomatoes, beans and cucumbers. Our neighbors grew peppers and even sunflowers.

Every evening after school, I go up to the roof to water our plants. Mr. Fang is often there. He teaches the children how to plant seeds, how to find insects on the leaves, and when to pick the vegetables.

In summer, the roof was full of color. We had so many tomatoes that we gave some to our neighbors. At the end of the summer, all the families had dinner together on the roof.

"Before the garden, I did not know the names of my neighbors," my mom said. "Now they are my friends."`,
      names: ["Fang"],
      questions: [
        [
          ["Why did Mr. Fang want a garden?", "方先生为什么想要一个菜园？"],
          ["He was a farmer before and missed working with plants", "他以前是农民，怀念种东西的日子"],
          [
            ["He wanted to sell vegetables", "他想卖菜"],
            ["The manager asked him to make one", "经理让他建一个"],
          ],
          [
            '"He was a farmer before he moved to the city, and he missed working with plants."',
            "他搬到城里前是农民，很怀念和植物打交道的日子。",
          ],
        ],
        [
          ["What did each family get?", "每家得到了什么？"],
          ["A big wooden box full of soil", "一个装满土的大木箱"],
          [
            ["A small piece of land in the park", "公园里的一小块地"],
            ["A bag of tomato seeds", "一袋番茄种子"],
          ],
          ['"Each family got a big wooden box full of soil."', "每家得到一个装满土的大木箱。"],
        ],
        [
          ["How did the garden change the life of Mom?", "菜园给妈妈的生活带来了什么变化？"],
          ["Her neighbors became her friends", "邻居们成了她的朋友"],
          [
            ["She stopped buying vegetables", "她不再买菜了"],
            ["She became a farmer", "她成了农民"],
          ],
          [
            '"Before the garden, I did not know the names of my neighbors ... Now they are my friends."',
            "有菜园之前，我连邻居的名字都不知道……现在他们是我的朋友。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-night-the-lights-went-out",
      title: ["The Night the Lights Went Out", "停电的那一夜"],
      body: `Last Tuesday evening, Ma Lin was doing her homework when, suddenly, everything went dark. The lights went off, the fridge stopped, and the TV was silent. She looked out of the window. The whole street was dark.

"There is no power," her dad said. He put some candles on the table, and soon the room was full of soft yellow light.

At first, Ma Lin was worried. She could not finish her homework on the computer, and her phone battery was low. But then she heard voices outside. Many neighbors had come out onto the street. Some were carrying candles, and some were using the lights on their phones.

Ma Lin and her parents went down too. Mrs. Chen from the first floor brought a big bottle of tea and some cups. Two boys played football in the dark. Old Mr. Li told stories about when he was a boy, when there were no electric lights in his village at all.

After two hours, the lights came back on. Everyone cheered, but nobody wanted to go inside right away. "We should turn off the power more often," Mr. Li said with a laugh.

The next day, Ma Lin told her teacher why her homework was late. Her teacher smiled and gave her one more day.`,
      names: ["Ma", "Lin", "Chen", "Li"],
      questions: [
        [
          ["Why could Ma Lin not finish her homework?", "马琳为什么完不成作业？"],
          ["She needed the computer, and there was no power", "她要用电脑，可是停电了"],
          [
            ["She went out to play football", "她出去踢足球了"],
            ["She was too tired", "她太累了"],
          ],
          [
            '"She could not finish her homework on the computer, and her phone battery was low."',
            "她没法在电脑上完成作业，手机也快没电了。",
          ],
        ],
        [
          ["What did Mr. Li talk about?", "李爷爷讲了什么？"],
          ["His village when there were no electric lights", "他村子里还没有电灯的时候"],
          [
            ["How to fix the power", "怎样修好电路"],
            ["The football game of the boys", "男孩们的足球赛"],
          ],
          [
            '"Old Mr. Li told stories about when he was a boy, when there were no electric lights in his village at all."',
            "李爷爷讲他小时候的故事，那时他们村里根本没有电灯。",
          ],
        ],
        [
          ["How did the neighbors feel when the lights came back?", "来电时邻居们感觉怎样？"],
          ["They cheered but did not want to go inside right away", "他们欢呼起来，但谁也不想马上回屋"],
          [
            ["They were angry and went home at once", "他们很生气，马上回家了"],
            ["They were afraid of the dark", "他们怕黑"],
          ],
          ['"Everyone cheered, but nobody wanted to go inside right away."', "大家都欢呼起来，但谁也不想马上回屋。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-little-library-box",
      title: ["The Little Library Box", "小小图书箱"],
      body: `Last spring, Mr. Zhao made a wooden box with a glass door and put it on a post outside his house. Inside, there were two shelves full of books. On the door, he wrote, "Take a book. Leave a book."

At first, people walked past it. Nobody knew what it was. Then one day, a girl called Xiao Yu stopped and opened the door. She took a book about animals and left an old story book of her own.

Soon, more and more people used the box. Children left picture books. A student left books about science. An old woman left a book of recipes with notes in it. Sometimes people left little letters inside the books, like "This story made me cry" or "Page 42 is the best part."

Little library boxes like this started in America in 2009. Today, there are more than one hundred thousand of them in many countries around the world.

The box has changed the street. People stop and talk about books. Mr. Zhao knows the names of many neighbors now.

One night, the box was almost empty. Mr. Zhao was worried. But the next morning, it was full again. Someone had put twenty new books inside, with a note: "Thank you for the box."`,
      names: ["Zhao", "Xiao", "Yu"],
      questions: [
        [
          ["What did Mr. Zhao write on the door of the box?", "赵先生在箱门上写了什么？"],
          ['"Take a book. Leave a book."', "“拿一本书，留一本书。”"],
          [
            ['"Books for sale."', "“图书出售。”"],
            ['"Do not open."', "“请勿打开。”"],
          ],
          ["\"On the door, he wrote, 'Take a book. Leave a book.'\"", "他在门上写着：“拿一本书，留一本书。”"],
        ],
        [
          ["Where did little library boxes like this start?", "这样的小图书箱最早出现在哪里？"],
          ["In America", "美国"],
          [
            ["In China", "中国"],
            ["In England", "英国"],
          ],
          ['"Little library boxes like this started in America in 2009."', "这样的小图书箱2009年起源于美国。"],
        ],
        [
          ["What happened after the box was almost empty?", "箱子快空了以后发生了什么？"],
          ["Someone put twenty new books inside", "有人放进了二十本新书"],
          [
            ["Mr. Zhao took the box away", "赵先生把箱子拿走了"],
            ["Xiao Yu took all the books home", "小雨把书都拿回了家"],
          ],
          [
            "\"Someone had put twenty new books inside, with a note: 'Thank you for the box.'\"",
            "有人放了二十本新书进去，还附了一张纸条：“谢谢你的箱子。”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-week-the-lift-broke",
      title: ["The Week the Lift Broke", "电梯坏了的那一周"],
      body: `Our building has eighteen floors, and we live on the fifteenth. Last Monday morning, there was a sign on the lift: "Out of order. We are sorry." A part had to come from another city, so the lift would not work for a week.

For young people, the stairs were just good exercise. But for some neighbors, it was a real problem. Old Mrs. Wang lives on the twelfth floor, and she has a bad leg. Mr. and Mrs. Gao on the tenth floor had a baby only two months old.

On the first evening, my father knocked on doors. He wrote a list of everyone who needed help. Then the young people in the building made a plan. Every day after school, my friend Leo and I carried bags of shopping up the stairs for Mrs. Wang. A student on the ninth floor helped the Gao family carry things for the baby. Someone else took out the rubbish.

Mrs. Wang could not go out all week, so we visited her every afternoon. She made us tea and told us about the city when she was young.

On Saturday, the lift worked again. That evening, Mrs. Wang left a big plate of cakes in it, with a note: "For all my neighbors. Thank you."`,
      names: ["Wang", "Gao", "Leo"],
      questions: [
        [
          ["Why did the lift not work for a week?", "电梯为什么一周都不能用？"],
          ["A part had to come from another city", "零件要从另一座城市运来"],
          [
            ["Nobody knew how to fix it", "没人会修"],
            ["There was no power in the building", "楼里停电了"],
          ],
          [
            '"A part had to come from another city, so the lift would not work for a week."',
            "一个零件要从别的城市运来，所以电梯一周都不能用。",
          ],
        ],
        [
          ["What did the writer and Leo do for Mrs. Wang?", "作者和利奥为王奶奶做了什么？"],
          ["Carried her shopping up the stairs", "帮她把买的东西搬上楼"],
          [
            ["Took her to the hospital", "带她去医院"],
            ["Fixed the lift", "修好了电梯"],
          ],
          [
            '"Every day after school, my friend Leo and I carried bags of shopping up the stairs for Mrs. Wang."',
            "每天放学后，我和朋友利奥帮王奶奶把一袋袋买的东西搬上楼。",
          ],
        ],
        [
          ["What did Mrs. Wang leave in the lift?", "王奶奶在电梯里留下了什么？"],
          ["A plate of cakes and a thank-you note", "一盘蛋糕和一张感谢纸条"],
          [
            ["Some flowers", "一些花"],
            ["A bag of shopping", "一袋买的东西"],
          ],
          [
            "\"Mrs. Wang left a big plate of cakes in it, with a note: 'For all my neighbors. Thank you.'\"",
            "王奶奶在电梯里放了一大盘蛋糕，附上纸条：“送给所有邻居，谢谢你们。”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-corner-shop",
      title: ["The Corner Shop", "街角小店"],
      body: `On the corner of our street, there is a small shop. It sells everything: milk, bread, rice, batteries, pens and even birthday cards. The owner, Mr. Sun, has run it for thirty years.

Mr. Sun knows everyone in the street. He knows that Mrs. Fang likes one kind of tea and that the boy at number six loves orange ice cream. When old Mr. Ma cannot walk to the shop, Mr. Sun takes his shopping to his door.

The shop is also a place for news. People stop to talk to Mr. Sun and to each other. If you lose your keys, you can ask at the shop.

Last month, there was bad news. A big supermarket opened near the station, and not as many people came to the shop. Mr. Sun told us that he might have to close.

The neighbors had a meeting. "We cannot lose our shop," everyone agreed. So people made a plan. They decided to buy their milk, bread and fruit from Mr. Sun every week, not from the supermarket. Some young people helped him to sell things online too.

Now the shop is busy again. Mr. Sun has a new sign above the door. It says, "Thank you, neighbors. This shop is yours too."`,
      names: ["Sun", "Fang", "Ma"],
      questions: [
        [
          ["How long has Mr. Sun run the shop?", "孙先生经营这家店多久了？"],
          ["Thirty years", "三十年"],
          [
            ["Three years", "三年"],
            ["Thirteen years", "十三年"],
          ],
          ['"The owner, Mr. Sun, has run it for thirty years."', "店主孙先生已经经营它三十年了。"],
        ],
        [
          ["Why did fewer people come to the shop?", "为什么来小店的人变少了？"],
          ["A big supermarket opened near the station", "车站附近开了一家大超市"],
          [
            ["Mr. Sun was often ill", "孙先生经常生病"],
            ["The shop sold only milk", "小店只卖牛奶"],
          ],
          [
            '"A big supermarket opened near the station, and not as many people came to the shop."',
            "车站附近开了一家大超市，来小店的人就少了。",
          ],
        ],
        [
          ["What did the neighbors decide to do?", "邻居们决定做什么？"],
          ["Buy their milk, bread and fruit from Mr. Sun every week", "每周在孙先生的店里买牛奶、面包和水果"],
          [
            ["Close the supermarket", "关掉超市"],
            ["Open a new shop", "开一家新店"],
          ],
          [
            '"They decided to buy their milk, bread and fruit from Mr. Sun every week, not from the supermarket."',
            "他们决定每周在孙先生那儿买牛奶、面包和水果，而不是去超市买。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-four-bins-for-rubbish",
      title: ["Four Bins for Rubbish", "四个垃圾桶"],
      body: `Last year, our building got four new bins for rubbish, in four different colors. There was a sign with the rules. Blue was for things we can use again, like paper, glass and plastic bottles. Green was for food waste. Red was for dangerous things, like old batteries and medicine. Gray was for everything else.

At first, many people did not follow the rules. They were busy, or they did not understand. Every morning, the bins were a mess. Food was in the blue bin, and bottles were in the green one.

So a group of neighbors had an idea. Every evening from seven to eight, someone stood next to the bins to help. Old Mrs. Liu was there on Mondays, my father on Wednesdays, and my friend Jun and I on Saturdays. We showed people where to put things. "Is a dirty pizza box paper or rubbish?" someone asked. (The answer: if it is very dirty, it goes in the gray bin.)

After three months, almost everyone did it right, and we did not need to stand there any more.

Now our building makes much less rubbish. The food waste goes to a farm and becomes food for plants. Jun and I are proud that we helped.`,
      names: ["Liu", "Jun"],
      glossed: ["bins", "waste", "mess"],
      questions: [
        [
          ["What goes in the red bin?", "红色桶里放什么？"],
          ["Dangerous things like batteries and medicine", "电池和药品之类的危险物品"],
          [
            ["Food waste", "厨余垃圾"],
            ["Paper and glass", "纸和玻璃"],
          ],
          ['"Red was for dangerous things, like old batteries and medicine."', "红色的放危险物品，比如旧电池和药。"],
        ],
        [
          ["How did the neighbors help people follow the rules?", "邻居们怎样帮助大家遵守规则？"],
          ["Someone stood next to the bins every evening to help", "每天晚上有人站在垃圾桶旁边帮忙"],
          [
            ["They wrote angry letters", "他们写了生气的信"],
            ["They took the bins away", "他们把垃圾桶拿走了"],
          ],
          ['"Every evening from seven to eight, someone stood next to the bins to help."', "每天晚上七点到八点，都有人站在垃圾桶旁帮忙。"],
        ],
        [
          ["Where does the food waste go now?", "现在厨余垃圾去哪里？"],
          ["To a farm, where it becomes food for plants", "运到农场，变成植物的养料"],
          [
            ["Into the sea", "倒进海里"],
            ["Into the blue bin", "放进蓝色桶"],
          ],
          ['"The food waste goes to a farm and becomes food for plants."', "厨余垃圾运到农场，变成植物的养料。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-wallet-on-the-path",
      title: ["The Wallet on the Path", "小路上的钱包"],
      body: `On Tuesday afternoon, Zhou Yang was walking home from school through the small park in his neighborhood. Next to the path, he saw a brown wallet on the ground.

He picked it up and looked inside. There were four hundred yuan, two bank cards and an ID card with a photo of an old man. Zhou Yang had seen this man before.

For a moment, Zhou Yang thought about the money. He wanted new football boots, and four hundred yuan was a lot. But he knew it was wrong.

The address on the ID card was in the building next to his. So Zhou Yang went there and knocked on the door. A woman opened it. Behind her, the old man was looking everywhere, under the sofa and in his coat.

"Is this yours?" Zhou Yang asked. The face of the old man changed. He was so happy that he could not speak at first. The wallet had a photo of his late wife in it too.

He tried to give Zhou Yang one hundred yuan, but Zhou Yang said no. So the next day, the old man came to the park with a bag of oranges for him. Now, they often feed the birds together.`,
      names: ["Zhou", "Yang"],
      glossed: ["wallet", "yuan", "ID", "address"],
      questions: [
        [
          ["What was in the wallet?", "钱包里有什么？"],
          ["Money, bank cards and an ID card", "钱、银行卡和身份证"],
          [
            ["Only some photos", "只有一些照片"],
            ["Football boots", "足球鞋"],
          ],
          [
            '"There were four hundred yuan, two bank cards and an ID card with a photo of an old man."',
            "里面有四百元、两张银行卡和一张印着一位老人照片的身份证。",
          ],
        ],
        [
          ["How did Zhou Yang find the old man?", "周阳是怎样找到老人的？"],
          ["He used the address on the ID card", "他根据身份证上的地址"],
          [
            ["He asked the police", "他问了警察"],
            ["He waited in the park all night", "他在公园等了一整夜"],
          ],
          ['"The address on the ID card was in the building next to his."', "身份证上的地址就在他家隔壁那栋楼。"],
        ],
        [
          ["What did the old man bring the next day?", "第二天老人带来了什么？"],
          ["A bag of oranges", "一袋橙子"],
          [
            ["One hundred yuan", "一百元"],
            ["New football boots", "新足球鞋"],
          ],
          ['"So the next day, the old man came to the park with a bag of oranges for him."', "于是第二天，老人带着一袋橙子来公园给他。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-old-tree-on-our-street",
      title: ["The Old Tree on Our Street", "街上的老树"],
      body: `At the end of our street, there is a very old tree. Nobody knows exactly how old it is, but Grandpa Lin says it was already big when his own grandfather was a boy. In summer, its leaves keep the street cool. Old people sit under it and play cards, and children climb its low branches.

Last spring, a notice appeared on the tree. The city wanted to make the road wider, and the tree was in the way. It would be cut down in two months.

The neighbors were very sad. "That tree is part of our street," Grandpa Lin said. "We cannot just let it go."

So they made a plan. Mia, a student who lives at number twelve, wrote a letter to the city. More than two hundred neighbors signed it. A man who works for a newspaper wrote a story about it. Many people read it and agreed.

After a month, people from the city came to meet the neighbors. They listened, and then they looked at the plans again. Finally, they decided to make the road go around the tree.

Last week, the neighbors had a small party under the tree to say thank you. Grandpa Lin put a sign on it: "Please take care of me."`,
      names: ["Lin", "Mia"],
      glossed: ["branches", "notice", "signed"],
      questions: [
        [
          ["Why did the city want to cut down the tree?", "市里为什么要砍掉那棵树？"],
          ["They wanted to make the road wider", "他们想拓宽马路"],
          [
            ["The tree was ill", "树生病了"],
            ["The tree was too noisy", "树太吵了"],
          ],
          ['"The city wanted to make the road wider, and the tree was in the way."', "市里想拓宽马路，而那棵树挡了路。"],
        ],
        [
          ["What did Mia do?", "米娅做了什么？"],
          ["She wrote a letter to the city", "她给市里写了一封信"],
          [
            ["She cut a branch of the tree", "她砍了一根树枝"],
            ["She moved to another street", "她搬到了别的街"],
          ],
          ['"Mia, a student who lives at number twelve, wrote a letter to the city."', "住在十二号的学生米娅给市里写了一封信。"],
        ],
        [
          ["What did the city decide in the end?", "市里最后决定怎么做？"],
          ["To make the road go around the tree", "让马路绕开那棵树"],
          [
            ["To cut the tree down anyway", "还是把树砍掉"],
            ["To close the street", "封闭这条街"],
          ],
          ['"Finally, they decided to make the road go around the tree."', "最后，他们决定让马路绕开那棵树。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-morning-of-the-big-snow",
      title: ["The Morning of the Big Snow", "大雪后的早晨"],
      body: `It snowed all night. When people in our small street woke up on Tuesday morning, the snow was almost half a meter deep. Cars were covered, and nobody could open their gates easily.

My father looked outside and said, "We need to clear the path, or nobody can get to work." He found two old snow spades in the garden house, and we went out.

We were not alone. Up and down the street, doors were opening. Mr. Brown from number four came out with a spade. Even little Lily, who is five, helped with her toy spade.

Everyone worked together. We cleaned the snow from the path in front of every house, not just our own. Mrs. Green is eighty years old and lives alone, so we made a path to her door first. Then we put salt on the ground, so the ice would melt and nobody would fall.

After an hour, the street was clear. Mrs. Green opened her door and invited everyone inside for hot tea and biscuits. Her small kitchen was full of cold, happy people with red noses.

"I have lived on this street for fifty years," she said. "In all that time, the best days have always been the snowy days."`,
      names: ["Brown", "Lily", "Green"],
      glossed: ["gates", "spades", "spade", "biscuits"],
      questions: [
        [
          ["How deep was the snow?", "雪有多深？"],
          ["Almost half a meter", "将近半米"],
          [
            ["About one centimeter", "大约一厘米"],
            ["Two meters", "两米"],
          ],
          ['"The snow was almost half a meter deep."', "雪将近半米深。"],
        ],
        [
          ["Why did they make a path to Mrs. Green first?", "他们为什么先清扫通往格林太太家的路？"],
          ["She is eighty years old and lives alone", "她八十岁了，一个人住"],
          [
            ["She asked them to", "她请他们这样做"],
            ["Her house is the biggest", "她的房子最大"],
          ],
          [
            '"Mrs. Green is eighty years old and lives alone, so we made a path to her door first."',
            "格林太太八十岁了，一个人住，所以我们先清扫通往她家门口的路。",
          ],
        ],
        [
          ["Why did they put salt on the ground?", "他们为什么在地上撒盐？"],
          ["So the ice would melt and nobody would fall", "让冰融化，免得有人摔倒"],
          [
            ["To make the snow taste better", "让雪的味道更好"],
            ["To help the plants grow", "帮助植物生长"],
          ],
          [
            '"Then we put salt on the ground, so the ice would melt and nobody would fall."',
            "然后我们在地上撒了盐，让冰融化，免得有人摔倒。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-new-friend-from-brazil",
      title: ["A New Friend from Brazil", "来自巴西的新朋友"],
      body: `In September, a new family moved into the apartment across from ours. They came from Brazil, because the father had a new job at a university in our city. They had a son called Lucas, who was ten, the same age as me.

On the first day, I said hello to Lucas in Chinese. He looked at me and said something in Portuguese. I did not understand anything. He spoke a little English, and so did I, so we tried that.

Lucas went to my school, but he could not understand the lessons. At lunch, he sat alone. I felt sorry for him, so I sat next to him. I taught him Chinese words: "rice", "water", "teacher", "friend". He taught me Portuguese words. We laughed a lot at our mistakes.

After school, I helped him with his homework, and he taught me to play football the Brazilian way. He was amazing. Soon, other boys wanted to play with us too.

My mother invited his family for dinner. His mother brought a Brazilian cake made with corn. My parents made dumplings. We used phone apps, English and our hands to talk.

Now, a year later, Lucas speaks good Chinese. "You were my first friend here," he says. "I will never forget it."`,
      names: ["Brazil", "Lucas", "Portuguese", "Brazilian"],
      questions: [
        [
          ["Why did the family come to the city?", "这家人为什么来这座城市？"],
          ["The father had a new job at a university", "爸爸在一所大学找到了新工作"],
          [
            ["They wanted to learn Chinese", "他们想学中文"],
            ["They were on holiday", "他们在度假"],
          ],
          [
            '"They came from Brazil, because the father had a new job at a university in our city."',
            "他们来自巴西，因为爸爸在我们城市的一所大学找到了新工作。",
          ],
        ],
        [
          ["Which language did the two boys use first?", "两个男孩最先用哪种语言交流？"],
          ["A little English", "一点英语"],
          [
            ["Only Chinese", "只用中文"],
            ["Only Portuguese", "只用葡萄牙语"],
          ],
          ['"He spoke a little English, and so did I, so we tried that."', "他会说一点英语，我也会，所以我们就用英语试试。"],
        ],
        [
          ["What did Lucas teach the writer?", "卢卡斯教了作者什么？"],
          ["Portuguese words and football the Brazilian way", "葡萄牙语单词和巴西式踢法"],
          [
            ["How to make dumplings", "怎样包饺子"],
            ["How to use phone apps", "怎样用手机软件"],
          ],
          ['"He taught me Portuguese words."', "他教我葡萄牙语单词。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-music-under-my-window",
      title: ["The Music Under My Window", "窗下的音乐"],
      body: `Every evening at seven, an old man sits on a small chair at the corner of our street and plays the erhu. The erhu is a Chinese instrument with only two strings. You play it with a long bow, and it can sound happy or very sad.

His name is Mr. Qian, and he is seventy-five. He used to play in an orchestra, but now he plays just for fun. He does not ask for money. Sometimes people try to give him some, but he always says no. "Music is free," he tells them.

At first, some neighbors were not happy. "It is too loud," one man said. But Mr. Qian moved his chair a little further from the windows, and he stopped playing at eight o'clock every night. Soon, people began to come out and listen.

Now, every evening, a small crowd sits around him. Old people ask for songs from when they were young. Children dance.

Last month, Mr. Qian was ill and stayed at home for a week. The street was very quiet. Many neighbors visited him with fruit and soup. One girl brought him a picture of him playing, with the words: "We miss your music."

When he came back, everyone clapped. He smiled and played their favorite song.`,
      names: ["Qian"],
      glossed: ["erhu", "instrument", "strings", "bow", "orchestra", "further", "crowd", "clapped"],
      questions: [
        [
          ["How many strings does an erhu have?", "二胡有几根弦？"],
          ["Two", "两根"],
          [
            ["Four", "四根"],
            ["Six", "六根"],
          ],
          ['"The erhu is a Chinese instrument with only two strings."', "二胡是一种只有两根弦的中国乐器。"],
        ],
        [
          ["What did Mr. Qian do when some neighbors said it was too loud?", "有邻居说太吵时，钱先生怎么做？"],
          ["He moved further from the windows and stopped at eight", "他离窗户远一点，八点就停"],
          [
            ["He stopped playing forever", "他再也不拉了"],
            ["He played louder", "他拉得更响"],
          ],
          [
            '"Mr. Qian moved his chair a little further from the windows, and he stopped playing at eight o\'clock every night."',
            "钱先生把椅子挪得离窗户远一些，每晚八点就停止演奏。",
          ],
        ],
        [
          ["What did a girl bring him when he was ill?", "他生病时一个女孩带给他什么？"],
          ["A picture of him playing", "一幅他演奏的画"],
          [
            ["A new erhu", "一把新二胡"],
            ["Some money", "一些钱"],
          ],
          [
            "\"One girl brought him a picture of him playing, with the words: 'We miss your music.'\"",
            "一个女孩给他带来一幅他演奏的画，上面写着：“我们想念你的音乐。”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-building-chat-group",
      title: ["The Building Chat Group", "楼里的聊天群"],
      body: `Two years ago, a young woman on the fourth floor of our building started a chat group on her phone. She invited all the neighbors to join. Now there are almost two hundred people in it.

At first, people only used it for small things. "Whose blue umbrella is by the lift?" "The water will be off tomorrow from ten to twelve." But soon, the group became much more useful.

When old Mr. Hu fell in his kitchen and could not get up, he sent a message to the group. Within five minutes, two neighbors were at his door, and one of them called an ambulance. The doctor said that the quick help was very important.

During heavy snow last winter, nobody could go shopping. People shared what they had. A family with lots of rice gave some to others. A man who works at a bakery brought bread for everyone.

The group also helps people find lost things. Last month, a little girl lost her favorite toy rabbit in the garden. Someone posted a photo of it, and it was back with her in an hour.

Of course, there are sometimes arguments, about noise or parking. But most people agree: the chat group has made our building feel like a village.`,
      names: ["Hu"],
      glossed: ["chat", "invited", "ambulance", "bakery", "posted", "arguments", "parking"],
      questions: [
        [
          ["How many people are in the chat group now?", "现在聊天群里有多少人？"],
          ["Almost two hundred", "将近两百人"],
          [
            ["About twenty", "大约二十人"],
            ["Almost two thousand", "将近两千人"],
          ],
          ['"Now there are almost two hundred people in it."', "现在群里将近有两百人。"],
        ],
        [
          ["What happened when Mr. Hu fell in his kitchen?", "胡先生在厨房摔倒时发生了什么？"],
          ["Two neighbors came within five minutes", "两位邻居五分钟内就赶到了"],
          [
            ["Nobody saw his message", "没人看到他的消息"],
            ["He waited all night", "他等了一整夜"],
          ],
          [
            '"Within five minutes, two neighbors were at his door, and one of them called an ambulance."',
            "五分钟内，两位邻居就到了他家门口，其中一人叫了救护车。",
          ],
        ],
        [
          ["How did the group help the little girl?", "聊天群怎样帮助了那个小女孩？"],
          ["Someone posted a photo, and her toy came back in an hour", "有人发了照片，一小时内玩具就回来了"],
          [
            ["Someone bought her a new toy", "有人给她买了新玩具"],
            ["Someone gave her a real rabbit", "有人给了她一只真兔子"],
          ],
          ['"Someone posted a photo of it, and it was back with her in an hour."', "有人发了它的照片，一小时内玩具就回到了她手里。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-breakfast-stall",
      title: ["The Breakfast Stall", "早餐摊"],
      body: `Every morning at half past five, Mrs. Zhao opens her breakfast stall at the corner of our street. By six o'clock there is already a line of people.

She sells only three things: hot soy milk, fried dough sticks and steamed buns with meat or vegetables. Everything is fresh. She and her husband start work at four o'clock to make the buns.

The stall is very small. There is one table with four chairs, but most people take their breakfast away. Students eat their buns on the way to school. Workers stop on their bikes and buy two or three for the day.

Mrs. Zhao remembers everyone. When I come, she says, "Two vegetable buns and a small soy milk, right?" and she is always right. She also knows a lot about the neighborhood. She knows who has a new baby, who is sick and who has moved away.

Last winter, the city wanted to close the stall, because it was on the street. The neighbors were very sad. More than two hundred people wrote their names on a letter to the city. In the end, the city gave Mrs. Zhao a small shop next to the old corner.

Now she has a real roof, but the line in the morning is just as long.`,
      names: ["Mrs", "Zhao"],
      glossed: ["stall", "soy", "fried", "dough", "steamed", "buns"],
      questions: [
        [
          ["What time does Mrs. Zhao open her stall?", "赵阿姨几点开早餐摊？"],
          ["At half past five", "五点半"],
          [
            ["At four o'clock", "四点"],
            ["At six o'clock", "六点"],
          ],
          [
            '"Every morning at half past five, Mrs. Zhao opens her breakfast stall at the corner of our street."',
            "每天早上五点半，赵阿姨在我们街角开早餐摊。",
          ],
        ],
        [
          ["Why did the neighbors write a letter to the city?", "邻居们为什么给市里写信？"],
          ["The city wanted to close the stall", "市里想关掉早餐摊"],
          [
            ["The buns were too expensive", "包子太贵"],
            ["Mrs. Zhao was sick", "赵阿姨生病了"],
          ],
          [
            '"Last winter, the city wanted to close the stall, because it was on the street."',
            "去年冬天，因为早餐摊在街上，市里想把它关掉。",
          ],
        ],
        [
          ["Where is Mrs. Zhao now?", "赵阿姨现在在哪里卖早餐？"],
          ["In a small shop next to the old corner", "在原来街角旁边的小店里"],
          [
            ["In a big restaurant", "在一家大饭店"],
            ["At a school", "在一所学校"],
          ],
          ['"In the end, the city gave Mrs. Zhao a small shop next to the old corner."', "最后，市里在原来街角旁边给了赵阿姨一间小店。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-wrong-parcel",
      title: ["The Wrong Parcel", "送错的包裹"],
      body: `One evening, I came home from school and found a big box outside our door. My name was not on it. It was for a Mr. Chen in flat 12. We live in flat 21.

I knocked on the door of flat 12, but nobody answered. I did not know Mr. Chen. I had never seen him in the lift or on the stairs.

"Keep the box in our flat tonight," my mother said. "We can try again tomorrow."

The next day, I knocked again after school. This time an old man opened the door. He walked with a stick and looked tired.

"Is this yours?" I asked. His face changed at once. "My medicine!" he said. "I waited for it all day yesterday. I was very worried."

Mr. Chen asked me to come in. His flat was full of books and old maps. He told me that he was a sea captain for thirty years. He had traveled to more than fifty countries. He lived alone, and his children lived in other cities.

Now I visit Mr. Chen every Saturday. I bring him fruit from the market, and he tells me stories about storms, ports and whales. Sometimes I think the delivery driver made the best mistake in the world.`,
      names: ["Mr", "Chen"],
      glossed: ["flat", "knocked", "lift", "stick", "captain", "storms", "ports", "whales", "delivery"],
      questions: [
        [
          ["Who was the box for?", "包裹是给谁的？"],
          ["Mr. Chen in flat 12", "12号的陈先生"],
          [
            ["The writer", "作者"],
            ["The mother of the writer", "作者的妈妈"],
          ],
          ['"It was for a Mr. Chen in flat 12."', "它是给12号的陈先生的。"],
        ],
        [
          ["What was in the box?", "箱子里是什么？"],
          ["Medicine", "药"],
          [
            ["Books", "书"],
            ["Maps", "地图"],
          ],
          ['"My medicine!" he said.', "他说：“我的药！”"],
        ],
        [
          ["What was Mr. Chen's job before?", "陈先生以前做什么工作？"],
          ["A sea captain", "船长"],
          [
            ["A delivery driver", "快递员"],
            ["A teacher", "老师"],
          ],
          ['"He told me that he was a sea captain for thirty years."', "他告诉我，他当了三十年船长。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-bikes-for-everyone",
      title: ["Bikes for Everyone", "人人都能骑的车"],
      body: `Five years ago, there were very few bikes on our street. Then one morning, rows of yellow and blue bikes appeared on the corner. They were shared bikes.

Using one is easy. You find a bike, open the app on your phone and scan the code on the bike. The lock opens. When you finish, you leave the bike in a parking area and close the lock. You pay about one or two yuan for a short ride.

At first, my neighbors loved them. My father rides one to the subway station every morning. Old Mrs. Wu uses one to go to the market. Students ride them to school.

But soon there were problems. People left bikes everywhere: on the sidewalk, in front of shop doors, even in the river. Some bikes were broken, and nobody fixed them. The sidewalk was so full of bikes that people with baby carriages had to walk in the road.

The neighbors had a meeting. Then the city painted white boxes on the ground for parking. Now, if you leave a bike outside the boxes, the app does not let you stop paying.

Today the street is tidy again, and more people ride than ever. My father says he has lost three kilos since he started cycling.`,
      names: ["Mrs", "Wu"],
      glossed: [
        "rows",
        "appeared",
        "shared",
        "app",
        "scan",
        "code",
        "lock",
        "parking",
        "area",
        "yuan",
        "subway",
        "sidewalk",
        "carriages",
        "kilos",
        "cycling",
        "tidy",
      ],
      questions: [
        [
          ["How much does a short ride cost?", "骑一小段要多少钱？"],
          ["About one or two yuan", "大约一两元"],
          [
            ["About ten yuan", "大约十元"],
            ["It is free", "免费"],
          ],
          ['"You pay about one or two yuan for a short ride."', "骑一小段要付大约一两元。"],
        ],
        [
          ["What was a problem with the bikes?", "共享单车有什么问题？"],
          ["People left them everywhere", "人们到处乱放"],
          [
            ["They were too fast", "太快了"],
            ["They were too expensive", "太贵了"],
          ],
          [
            '"People left bikes everywhere: on the sidewalk, in front of shop doors, even in the river."',
            "人们到处乱放单车：人行道上、店门口，甚至河里。",
          ],
        ],
        [
          ["What did the city paint on the ground?", "市里在地上画了什么？"],
          ["White boxes for parking", "停车用的白框"],
          [
            ["Yellow bikes", "黄色的自行车"],
            ["A map", "一张地图"],
          ],
          ['"Then the city painted white boxes on the ground for parking."', "然后，市里在地上画了停车用的白框。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-swap-day",
      title: ["Bring One, Take One", "带一件，拿一件"],
      body: `In our building, many families had the same problem. Their homes were full of things they did not use: toys, books, clothes that were too small and kitchen things they never needed.

Mrs. Patel on the third floor had an idea. "Let's have a swap day," she said. "Everyone brings things they don't want, and everyone can take things they need. No money."

On a Sunday in May, the neighbors put long tables in the garden behind the building. By ten o'clock, the tables were full. There were books, winter coats, a guitar, plates and cups, a small bike and even a fish tank.

The rules were simple. Bring what you want, and take what you want. Everything left at the end goes to a charity shop.

It was more fun than anyone thought. My little brother found a pile of comics. My mother got a pot for soup. An old man took the guitar, sat on a bench and played for us. People drank tea, talked and laughed. I met neighbors I had never seen before.

At the end of the day, three boxes went to the charity shop, and many things had a new home. Now we have a swap day every spring and every autumn.`,
      names: ["Mrs", "Patel"],
      glossed: ["swap", "guitar", "tank", "rules", "charity", "pile", "comics", "bench"],
      questions: [
        [
          ["Whose idea was the swap day?", "交换日是谁的主意？"],
          ["Mrs. Patel", "帕特尔太太"],
          [
            ["The mother of the writer", "作者的妈妈"],
            ["An old man", "一位老人"],
          ],
          ['"Mrs. Patel on the third floor had an idea."', "三楼的帕特尔太太有个主意。"],
        ],
        [
          ["What happened to the things left at the end?", "最后剩下的东西怎么处理？"],
          ["They went to a charity shop", "送到慈善商店"],
          [
            ["They were thrown away", "被扔掉了"],
            ["They were sold", "被卖掉了"],
          ],
          ['"Everything left at the end goes to a charity shop."', "最后剩下的东西都送到慈善商店。"],
        ],
        [
          ["What did the old man do with the guitar?", "老人拿吉他做了什么？"],
          ["He sat on a bench and played", "坐在长椅上弹奏"],
          [
            ["He gave it to the writer", "送给了作者"],
            ["He put it in a box", "放进了箱子"],
          ],
          ['"An old man took the guitar, sat on a bench and played for us."', "一位老人拿了吉他，坐在长椅上为我们弹奏。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-street-party",
      title: ["The Day We Closed the Street", "封街的那一天"],
      body: `Our street is usually full of cars. But one Saturday last summer, there were no cars at all. There were tables, music and more than one hundred people. It was our first street party.

The idea came from Mr. Brown at number 14. He noticed that most of us did not know our neighbors. "We say hello, but we never talk," he said. So he asked the city if we could close the street for one day. The city said yes.

Every family brought some food. There was rice, curry, pizza, cakes, salads and dumplings. Our street has families from many countries, so the food came from all over the world. My mother made spring rolls, and they were gone in ten minutes.

Children drew pictures on the road with chalk. Some teenagers played football. An old woman taught us a dance from her village in Greece. In the evening, a man from number 3 played the guitar, and everyone sang.

I talked to people I had passed every day for years. I learned that the quiet man at number 22 used to be a famous cook, and the girl across the road goes to my school.

Now neighbors stop and talk in the street. We are already planning the next party.`,
      names: ["Mr", "Brown", "Greece"],
      glossed: ["noticed", "curry", "pizza", "chalk", "teenagers", "guitar", "planning"],
      questions: [
        [
          ["Whose idea was the street party?", "街头聚会是谁的主意？"],
          ["Mr. Brown", "布朗先生"],
          [
            ["The mother of the writer", "作者的妈妈"],
            ["The city", "市政府"],
          ],
          ['"The idea came from Mr. Brown at number 14."', "这个主意来自14号的布朗先生。"],
        ],
        [
          ["Why was the food from all over the world?", "为什么食物来自世界各地？"],
          ["The street has families from many countries", "这条街住着来自许多国家的家庭"],
          [
            ["They bought it in a big shop", "他们在大商店买的"],
            ["A cook made it all", "一个厨师做了全部"],
          ],
          [
            '"Our street has families from many countries, so the food came from all over the world."',
            "我们街上有来自许多国家的家庭，所以食物来自世界各地。",
          ],
        ],
        [
          ["What did the old woman teach them?", "那位老奶奶教了他们什么？"],
          ["A dance from her village", "她家乡村子的一支舞"],
          [
            ["A song", "一首歌"],
            ["How to cook", "怎么做饭"],
          ],
          ['"An old woman taught us a dance from her village in Greece."', "一位老奶奶教我们跳她希腊村子里的一支舞。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-bird-man-of-the-park",
      title: ["The Bird Man of the Park", "公园里的喂鸟老人"],
      body: `Every morning at seven o'clock, an old man sits on the same green bench in the small park near our home. He has a bag of seeds and bread. As soon as he sits down, the birds come. Sparrows and pigeons fly down around his feet.

The children in our street call him the Bird Man.

One day, I sat next to him and asked about the birds. He told me his name was Mr. Yang. He was a biology teacher before he stopped working. He knew the name of every bird in the park. "That sparrow is very old," he said. "And those two pigeons always come together. They are a couple."

He showed me how to sit very still and hold out my hand. After ten minutes, a small sparrow landed on my finger and took a seed.

Mr. Yang also taught me other things. Birds should not eat too much bread, because it is not good for them. Seeds and small pieces of fruit are better. In winter, a dish of clean water helps them a lot.

Now some days, I go to the park with my own bag of seeds. Mr. Yang says that one day I can be the next Bird Man.`,
      names: ["Mr", "Yang"],
      glossed: ["bench", "seeds", "sparrows", "sparrow", "pigeons", "biology", "couple", "landed", "dish"],
      questions: [
        [
          ["When does the old man come to the park?", "老人什么时候来公园？"],
          ["Every morning at seven o'clock", "每天早上七点"],
          [
            ["Every evening", "每天晚上"],
            ["Only on Sundays", "只在星期天"],
          ],
          [
            '"Every morning at seven o\'clock, an old man sits on the same green bench in the small park near our home."',
            "每天早上七点，一位老人坐在我家附近小公园的同一张绿色长椅上。",
          ],
        ],
        [
          ["What was Mr. Yang's job before?", "杨先生以前做什么工作？"],
          ["A biology teacher", "生物老师"],
          [
            ["A farmer", "农民"],
            ["A doctor for animals", "兽医"],
          ],
          ['"He was a biology teacher before he stopped working."', "他退休前是生物老师。"],
        ],
        [
          ["Why should birds not eat too much bread?", "为什么鸟不应该吃太多面包？"],
          ["It is not good for them", "对它们不好"],
          [
            ["It is too expensive", "太贵了"],
            ["They do not like it", "它们不喜欢"],
          ],
          ['"Birds should not eat too much bread, because it is not good for them."', "鸟不应该吃太多面包，因为这对它们不好。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-cat-on-the-roof",
      title: ["The Cat on the Roof", "屋顶上的猫"],
      body: `It started on a cold Tuesday evening. We heard a cat crying somewhere above us. My sister ran outside and looked up. There was a small grey cat on the roof of the building next door, four floors up.

"How did it get there?" she asked. Nobody knew. The cat walked along the edge of the roof and cried again. It looked hungry and scared.

Soon, more neighbors came out. Mr. Ali from the shop brought a ladder, but it was too short. Mrs. Green called the cat by every name she could think of. A boy tried to throw it a piece of fish, but the fish fell back down on his head. Everyone laughed, even him.

Then someone remembered the old woman on the top floor of that building. We knocked on her door. She opened her window, put a bowl of milk on the roof and waited. For a long time, nothing happened. Then, slowly, the cat walked toward the window. The old woman picked it up very gently.

The cat had a collar with a phone number. The owner lived three streets away. When she came to get it, she cried with happiness. The cat had been lost for four days.

That night, the whole street felt like one big family.`,
      names: ["Mr", "Ali", "Mrs", "Green"],
      glossed: ["grey", "edge", "ladder", "knocked", "toward", "gently", "collar", "owner", "happiness"],
      questions: [
        [
          ["Where was the cat?", "猫在哪里？"],
          ["On the roof of the building next door", "在隔壁楼的屋顶上"],
          [
            ["In a tree", "在树上"],
            ["Under a car", "在车底下"],
          ],
          [
            '"There was a small grey cat on the roof of the building next door, four floors up."',
            "隔壁楼的屋顶上有一只小灰猫，在四楼那么高。",
          ],
        ],
        [
          ["Why did the ladder not help?", "梯子为什么没用？"],
          ["It was too short", "太短了"],
          [
            ["It was broken", "坏了"],
            ["Nobody could carry it", "没人搬得动"],
          ],
          ['"Mr. Ali from the shop brought a ladder, but it was too short."', "商店的阿里先生拿来了梯子，但太短了。"],
        ],
        [
          ["How did they find the owner?", "他们怎么找到猫主人的？"],
          ["The cat had a collar with a phone number", "猫的项圈上有电话号码"],
          [
            ["The cat walked home", "猫自己走回家了"],
            ["They put a photo online", "他们在网上发了照片"],
          ],
          ['"The cat had a collar with a phone number."', "猫戴着一个有电话号码的项圈。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-safe-way-across",
      title: ["A Safe Way Across", "安全过马路"],
      body: `There is a busy road between our street and the primary school. Every morning, hundreds of children cross it. For years, there was no crossing and no lights. Cars drove fast, and parents were always worried.

Then one morning last spring, a car almost hit a boy of seven. He was not hurt, but everyone was very scared.

That evening, my mother and some other parents met in the small tea shop on the corner. "We have to do something," said Mrs. Hassan, the mother of the boy. They made a plan.

First, they counted the cars. For one week, they stood by the road every morning and wrote down how many cars passed and how fast they went. More than six hundred cars passed in one hour.

Next, they collected names. More than one thousand neighbors wrote their names on a letter asking for a safe crossing.

Then they went to a meeting at the town hall. My mother showed the numbers.

It took five months, but it worked. Now there is a zebra crossing with lights, and a man in a yellow coat helps the children across every morning. The cars must stop.

"Small people can change things," my mother says, "if they work together."`,
      names: ["Mrs", "Hassan"],
      glossed: ["primary", "crossing", "collected", "hall", "zebra"],
      questions: [
        [
          ["What happened one morning last spring?", "去年春天的一个早上发生了什么？"],
          ["A car almost hit a boy", "一辆车差点撞到一个男孩"],
          [
            ["A car hit the school", "一辆车撞了学校"],
            ["The road was closed", "路被封了"],
          ],
          ['"Then one morning last spring, a car almost hit a boy of seven."', "去年春天的一个早上，一辆车差点撞到一个七岁的男孩。"],
        ],
        [
          ["How many cars passed in one hour?", "一小时有多少辆车经过？"],
          ["More than six hundred", "六百多辆"],
          [
            ["About sixty", "大约六十辆"],
            ["More than six thousand", "六千多辆"],
          ],
          ['"More than six hundred cars passed in one hour."', "一小时有六百多辆车经过。"],
        ],
        [
          ["What is there now?", "现在那里有什么？"],
          ["A zebra crossing with lights", "一条有信号灯的斑马线"],
          [
            ["A new school", "一所新学校"],
            ["A bridge", "一座桥"],
          ],
          [
            '"Now there is a zebra crossing with lights, and a man in a yellow coat helps the children across every morning."',
            "现在那里有一条带信号灯的斑马线，每天早上还有一位穿黄外套的人帮孩子们过马路。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-water-in-the-stairs",
      title: ["Water on the Stairs", "楼梯上的水"],
      body: `At six o'clock on a cold January morning, someone knocked loudly on our door. It was Mr. Park from the flat below. "Water!" he said. "There is water coming through my ceiling!"

My father ran out. Water was pouring down the stairs from the floor above us. A pipe had broken in the night, because it was so cold. The flat upstairs was empty. The family was on holiday.

My father knew what to do. Every building has a main tap that stops all the water. He found it in a small cupboard near the front door and turned it off. Slowly, the water stopped.

But the damage was done. The stairs were wet, and the ceiling in the kitchen of Mr. Park had a big brown spot.

Soon, all the neighbors were out in the stairs in their pajamas. Mrs. Lin brought towels. A student from the top floor called the plumber. We took out buckets of water and helped Mr. Park move his things to a dry room.

The plumber came at nine and fixed the pipe.

Now every neighbor knows where the main tap is. My father put a sign on the cupboard.`,
      names: ["Mr", "Park", "Mrs", "Lin"],
      glossed: [
        "knocked",
        "flat",
        "ceiling",
        "pouring",
        "pipe",
        "upstairs",
        "main",
        "tap",
        "cupboard",
        "damage",
        "spot",
        "pajamas",
        "towels",
        "plumber",
        "buckets",
      ],
      questions: [
        [
          ["Why did the pipe break?", "水管为什么破了？"],
          ["It was very cold", "天气太冷"],
          [
            ["A child broke it", "一个孩子弄坏的"],
            ["It was very old", "它太旧了"],
          ],
          ['"A pipe had broken in the night, because it was so cold."', "夜里水管破了，因为天太冷了。"],
        ],
        [
          ["How did the father stop the water?", "爸爸怎么让水停下来的？"],
          ["He turned off the main tap", "关掉了总阀门"],
          [
            ["He called the police", "打电话报警"],
            ["He fixed the pipe", "修好了水管"],
          ],
          ['"He found it in a small cupboard near the front door and turned it off."', "他在前门旁边的小柜子里找到它，把它关掉了。"],
        ],
        [
          ["Who called the plumber?", "谁给水管工打了电话？"],
          ["A student from the top floor", "顶楼的一个学生"],
          [
            ["Mr. Park", "朴先生"],
            ["Mrs. Lin", "林太太"],
          ],
          ['"A student from the top floor called the plumber."', "顶楼的一个学生给水管工打了电话。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-community-kitchen",
      title: ["The Community Kitchen", "社区厨房"],
      body: `In our neighborhood, there is an old building next to the park. For many years, it was empty. Last year, some people decided to turn it into a community kitchen.

A community kitchen is a place where neighbors cook and eat together. Anyone can come. Some people bring vegetables from their gardens. Some bring rice, flour or eggs. Shops near the kitchen also give food that they cannot sell, such as bread from yesterday.

Every Wednesday and Sunday, volunteers cook a big meal. My mom helps on Sundays, and sometimes I go with her. I wash the vegetables and put out the plates. The cooks come from many different countries, so the food is different every week. One week we had Indian curry, and the next week we had Mexican beans.

Dinner costs nothing, but people can give money if they want. Old people who live alone come to eat and talk. Students come too, and families with small children. Before the kitchen opened, many of these people did not know each other. Now they say hello in the street.

Last month, the kitchen started cooking classes for teenagers. I learned to make bread. I think the kitchen has made our neighborhood a warmer place.`,
      names: ["Indian", "Mexican"],
      glossed: ["community", "flour", "volunteers", "curry", "teenagers"],
      questions: [
        [
          ["Where does the food come from?", "食物从哪里来？"],
          ["From neighbors and shops near the kitchen", "来自邻居和厨房附近的商店"],
          [
            ["From a big hotel", "来自一家大酒店"],
            ["Only from the government", "只来自政府"],
          ],
          [
            '"Some people bring vegetables from their gardens ... Shops near the kitchen also give food that they cannot sell."',
            "有人带来自家菜园的蔬菜，厨房附近的商店也送来卖不掉的食物。",
          ],
        ],
        [
          ["Why is the food different every week?", "为什么每周的饭菜都不一样？"],
          ["The cooks come from many different countries", "厨师来自许多不同的国家"],
          [
            ["The kitchen has no money", "厨房没有钱"],
            ["Nobody likes the same food", "没人喜欢同样的食物"],
          ],
          [
            '"The cooks come from many different countries, so the food is different every week."',
            "厨师来自许多不同的国家，所以每周的饭菜都不一样。",
          ],
        ],
        [
          ["How much does dinner cost?", "晚饭多少钱？"],
          ["Nothing, but people can give money if they want", "免费，但想给钱也可以"],
          [
            ["Ten yuan", "十元"],
            ["It is only for students", "只给学生吃"],
          ],
          ['"Dinner costs nothing, but people can give money if they want."', "晚饭免费，但想给钱也可以。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-big-clean-up",
      title: ["The Big Clean-Up", "大扫除"],
      body: `Behind our building, there is a small river. When my grandfather was young, people swam in it. But last year, it was full of rubbish. There were plastic bottles, bags, old shoes and even a shopping trolley.

One day, a girl from our building, Rosa, posted a message in the neighbors' group: "Who wants to clean the river with me on Saturday?" She was only fourteen. Most people did not answer. Five people said yes.

On Saturday morning, eight people came, with gloves and big black bags. We started at the old bridge and walked slowly along the river, step by step.

People walking past stopped to look. Then an old man went home and came back with his own gloves. Two teenagers joined us after their football game. By lunchtime, there were twenty-five of us.

We filled forty-two bags. The shopping trolley took four people to pull out.

After that day, the city put new bins near the river, and a sign that says "Keep our river clean". Now we clean the river together on the first Saturday of every month.

Last week, I saw a small fish in the water. My grandfather smiled when I told him.`,
      names: ["Rosa"],
      glossed: ["plastic", "trolley", "posted", "message", "gloves", "teenagers", "lunchtime", "bins"],
      questions: [
        [
          ["What was in the river last year?", "去年河里有什么？"],
          ["A lot of rubbish", "很多垃圾"],
          [
            ["Many fish", "很多鱼"],
            ["Boats", "船"],
          ],
          ['"But last year, it was full of rubbish."', "但去年河里全是垃圾。"],
        ],
        [
          ["How many people were there by lunchtime?", "到午饭时有多少人？"],
          ["Twenty-five", "二十五人"],
          [
            ["Five", "五人"],
            ["Eight", "八人"],
          ],
          ['"By lunchtime, there were twenty-five of us."', "到午饭时，我们已经有二十五个人了。"],
        ],
        [
          ["What did the city do after that day?", "那天以后市里做了什么？"],
          ["It put new bins and a sign near the river", "在河边放了新垃圾桶和标牌"],
          [
            ["It closed the river", "把河封了"],
            ["It built a restaurant", "建了一家饭店"],
          ],
          [
            '"After that day, the city put new bins near the river, and a sign that says "Keep our river clean"."',
            "那天以后，市里在河边放了新的垃圾桶，还立了一块写着“保持河流清洁”的牌子。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-repair-cafe",
      title: ["The Repair Café", "修理咖啡馆"],
      body: `On the first Saturday of every month, something special happens in the hall of our community center. It is called the Repair Café.

People bring things that are broken: lamps, toasters, chairs, bikes, toys and clothes. Volunteers who are good at fixing things sit at tables with their tools. They help people repair their things for free. While people wait, they can drink tea or coffee and eat cake.

The idea started in Amsterdam in 2009. A woman called Martine Postma thought that people threw away too many things that could be fixed. Now there are thousands of Repair Café groups around the world.

Last month, I took the old radio of my grandma. It stopped working a year ago, and she was very sad, because my grandpa gave it to her. A volunteer called Mr Liu opened it and looked inside. "A small wire is broken," he said. He showed me how to fix it, and I helped him. After twenty minutes, the radio played music again!

When I gave it back to my grandma, she cried, but she was happy.

The volunteers do not only fix things. They also teach people how to do it themselves. And because people repair things instead of buying new ones, there is less rubbish. Everyone wins.`,
      names: ["Amsterdam", "Martine", "Postma", "Mr", "Liu"],
      glossed: [
        "repair",
        "café",
        "community",
        "lamps",
        "toasters",
        "volunteers",
        "volunteer",
        "fixing",
        "fixed",
        "tools",
        "wire",
        "rubbish",
      ],
      questions: [
        [
          ["Who fixes the broken things?", "谁来修坏了的东西？"],
          ["Volunteers who are good at fixing things", "擅长修理的志愿者"],
          [
            ["A big company", "一家大公司"],
            ["Only the owners", "只有物主自己"],
          ],
          ['"Volunteers who are good at fixing things sit at tables with their tools."', "擅长修理的志愿者带着工具坐在桌旁。"],
        ],
        [
          ["Why did Martine Postma start the idea?", "马蒂娜·波斯特马为什么想出这个主意？"],
          ["People threw away too many things that could be fixed", "人们扔掉了太多可以修好的东西"],
          [
            ["She wanted to sell coffee", "她想卖咖啡"],
            ["She had a broken radio", "她有一台坏收音机"],
          ],
          [
            '"A woman called Martine Postma thought that people threw away too many things that could be fixed."',
            "一位名叫马蒂娜·波斯特马的女士认为，人们扔掉了太多可以修好的东西。",
          ],
        ],
        [
          ["What was wrong with the radio?", "收音机出了什么问题？"],
          ["A small wire was broken", "一根小电线断了"],
          [
            ["It had no batteries", "没有电池"],
            ["It was too old to fix", "太旧修不好了"],
          ],
          ['"A small wire is broken," he said.', '他说："一根小电线断了。"'],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-fruit-seller",
      title: ["The Fruit Seller", "水果摊主"],
      body: `On the corner near my school, there is a small fruit stall. Mr. Huang has sold fruit there for twenty years. His stall is not big, but it is always full of color: red apples, yellow bananas, green grapes and orange mangoes.

Mr. Huang knows the seasons better than anyone. "In spring I have strawberries," he says. "In summer, watermelons and peaches. In autumn, pears and oranges. In winter, apples and dates." He says fruit tastes best in its own season.

He gets up at four every morning to go to the big market in the city. He chooses every box himself. "If I would not eat it, I do not sell it," he says.

Mr. Huang is kind to everyone. When students come after school, he sometimes gives them a small piece of melon to try. When old Mrs. Fang cannot carry her bag, he carries it home for her.

Last month, he was ill for a week, and the stall was closed. The street felt empty. Many neighbors asked where he was. When he came back, people brought him soup and cards. One child drew a picture of him with a big smile and a pile of fruit.

He put the picture on his stall. It is still there today.`,
      names: ["Mr", "Huang", "Mrs", "Fang"],
      glossed: [
        "stall",
        "bananas",
        "grapes",
        "orange",
        "mangoes",
        "seasons",
        "season",
        "strawberries",
        "watermelons",
        "peaches",
        "pears",
        "oranges",
        "dates",
        "melon",
        "pile",
      ],
      questions: [
        [
          ["How long has Mr. Huang sold fruit there?", "黄先生在那里卖水果多久了？"],
          ["Twenty years", "二十年"],
          [
            ["Two years", "两年"],
            ["Four years", "四年"],
          ],
          ['"Mr. Huang has sold fruit there for twenty years."', "黄先生在那里卖了二十年水果。"],
        ],
        [
          ["When does fruit taste best, says Mr. Huang?", "黄先生说水果什么时候最好吃？"],
          ["In its own season", "在它自己的季节"],
          [
            ["In winter", "冬天"],
            ["When it is cold", "冰的时候"],
          ],
          ['"He says fruit tastes best in its own season."', "他说水果在当季时最好吃。"],
        ],
        [
          ["What did one child give Mr. Huang?", "一个孩子送给黄先生什么？"],
          ["A picture of him", "一幅他的画像"],
          [
            ["Some soup", "一些汤"],
            ["A box of fruit", "一箱水果"],
          ],
          [
            '"One child drew a picture of him with a big smile and a pile of fruit."',
            "一个孩子画了一幅他的画，画上他笑得很开心，旁边是一堆水果。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-sharing-the-apple-tree",
      title: ["Sharing the Apple Tree", "分享苹果树"],
      body: `There is a big apple tree in the small garden between our building and the next one. Nobody really owns it. For years, the apples fell on the ground and nobody picked them. They went bad, and the wasps came.

Last autumn, Mrs Wu from the first floor had an idea. She put a note on the door of our building: "Apple picking on Saturday at ten. Everyone is welcome. Please bring a bag!"

On Saturday, about twenty people came, from both buildings. Some people brought ladders. The children climbed up and picked apples from the high branches, and the adults held the ladders and caught the apples. Mr Hassan, who lives on the fourth floor, brought a big basket.

We picked more than two hundred apples. We shared them so that every family got a bag. There were still many left, so Mrs Wu and some other people made apple pies and apple juice. Everyone came back in the afternoon for a little party under the tree.

Before that day, I only knew a few neighbors. Now I know almost everyone. We started a group chat for the two buildings, and we share news, help each other and lend things.

Next autumn, we will pick apples again. Maybe we will plant a pear tree too.`,
      names: ["Mrs", "Wu", "Mr", "Hassan"],
      glossed: ["buildings", "owns", "wasps", "autumn", "ladders", "branches", "adults", "basket", "pies", "pear"],
      questions: [
        [
          ["What happened to the apples before?", "以前苹果怎么样了？"],
          ["They fell on the ground and went bad", "掉在地上烂了"],
          [
            ["Children ate all of them", "孩子们把它们全吃了"],
            ["A shop bought them", "一家商店买走了"],
          ],
          ['"For years, the apples fell on the ground and nobody picked them. They went bad."', "多年来苹果掉在地上没人捡，都烂了。"],
        ],
        [
          ["What did the adults do?", "大人们做什么？"],
          ["Held the ladders and caught the apples", "扶梯子、接苹果"],
          [
            ["Climbed the tree", "爬树"],
            ["Sold the apples", "卖苹果"],
          ],
          ['"The adults held the ladders and caught the apples."', "大人们扶着梯子接苹果。"],
        ],
        [
          ["What changed for the writer after that day?", "那天之后作者有什么变化？"],
          ["The writer knows almost everyone now", "作者现在几乎认识所有人"],
          [
            ["The writer moved to a new building", "作者搬进了新楼"],
            ["The writer stopped eating apples", "作者不再吃苹果"],
          ],
          ['"Before that day, I only knew a few neighbors. Now I know almost everyone."', "那天之前我只认识几个邻居，现在几乎认识所有人。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-car-at-the-gate",
      title: ["The Car at the Gate", "堵在门口的车"],
      body: `One Monday morning, a blue car was parked right in front of the gate of our building. Nobody could drive in or out. Mr. Lin from the third floor needed to take his wife to the hospital for a check-up. A delivery van was waiting in the street. People were getting angry.

There was no phone number in the car. Some people wanted to call the police. One man wanted to let the air out of the tyres.

Then Grandma Zhou had a better idea. She wrote a message in our building chat group: "Does anyone know whose blue car this is?" She added a photo. Within five minutes, a young woman ran out of the building next door. She was very red in the face.

"I am so sorry!" she said. "I just moved here last night. I did not see the gate in the dark." She moved the car at once. Then she said sorry to Mr. Lin and helped him carry his bag.

The next day, she knocked on doors with a box of cakes for everyone. Now she is in our chat group too.

Grandma Zhou said, "Shouting does not move cars. Talking does."`,
      names: ["Mr", "Lin", "Grandma", "Zhou"],
      glossed: ["parked", "gate", "check-up", "delivery", "van", "tyres", "chat", "within", "knocked", "shouting"],
      questions: [
        [
          ["Why was there a problem?", "出了什么问题？"],
          ["A car was parked in front of the gate", "一辆车停在大门前"],
          [
            ["The gate was broken", "大门坏了"],
            ["The street was full of water", "街上全是水"],
          ],
          [
            '"One Monday morning, a blue car was parked right in front of the gate of our building."',
            "一个星期一早上，一辆蓝色的车正好停在我们楼的大门前。",
          ],
        ],
        [
          ["What did Grandma Zhou do?", "周奶奶做了什么？"],
          ["She wrote a message in the chat group", "在群里发了一条消息"],
          [
            ["She called the police", "报了警"],
            ["She let the air out of the tyres", "给轮胎放了气"],
          ],
          [
            '"She wrote a message in our building chat group: "Does anyone know whose blue car this is?""',
            "她在我们楼的群里发了一条消息：“有人知道这辆蓝车是谁的吗？”",
          ],
        ],
        [
          ["Why did the young woman park there?", "那位年轻女士为什么停在那里？"],
          ["She did not see the gate in the dark", "天黑没看到大门"],
          [
            ["She wanted to annoy people", "她想惹人生气"],
            ["There was a sign that said she could", "有牌子说可以停"],
          ],
          ['"I did not see the gate in the dark."', "天黑了，我没看到大门。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-neighbor-who-was-a-teacher",
      title: ["The Neighbor Who Was a Teacher", "当过老师的邻居"],
      body: `Mr Gao lives next door to us. He is eighty years old, and he walks with a stick. For a long time, I only said hello to him on the stairs. I did not know much about him.

One day, I was sitting on the steps outside our building with my math homework. I was almost crying, because I could not understand it. Mr Gao came out with his newspaper. "What's wrong?" he asked. I showed him my homework.

He sat down next to me and looked at it. Then he took a pencil and drew a picture. "Look," he said. "Think of it like this." Suddenly, I understood! He explained the next question too, and then he let me try the last one alone. I got it right.

"How do you know so much about math?" I asked. He smiled. "I was a math teacher for forty years," he said.

Now I visit Mr Gao every Wednesday after school. He helps me with my homework, and I help him with his phone, because he finds it difficult. Sometimes he tells me stories about his students long ago. Some of them are now doctors and engineers.

My grades are better now. But the best thing is that I have a new friend.`,
      names: ["Mr", "Gao"],
      glossed: ["stairs", "steps", "grades"],
      questions: [
        [
          ["Why was the writer almost crying?", "作者为什么快哭了？"],
          ["The writer could not understand the math homework", "作者看不懂数学作业"],
          [
            ["The writer lost a key", "作者丢了钥匙"],
            ["Mr Gao was angry", "高先生生气了"],
          ],
          ['"I was almost crying, because I could not understand it."', "我快哭了，因为我看不懂。"],
        ],
        [
          ["What was Mr Gao's job before?", "高先生以前做什么工作？"],
          ["A math teacher", "数学老师"],
          [
            ["A doctor", "医生"],
            ["An engineer", "工程师"],
          ],
          ['"I was a math teacher for forty years," he said.', '他说："我当了四十年数学老师。"'],
        ],
        [
          ["How does the writer help Mr Gao?", "作者怎样帮助高先生？"],
          ["With his phone", "帮他用手机"],
          [
            ["With his math", "帮他做数学"],
            ["With his shopping", "帮他买东西"],
          ],
          ['"I help him with his phone, because he finds it difficult."', "我帮他用手机，因为他觉得手机很难。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-dog-that-visits-everyone",
      title: ["The Dog That Visits Everyone", "串门的狗"],
      body: `In our street, there is a dog called Biscuit. He is brown and white, with one ear that stands up and one that falls down. He belongs to Mrs Park at number twelve, but really, he belongs to the whole street.

Every morning at eight o'clock, Biscuit goes out for his walk. He goes alone, because Mrs Park is old and cannot walk far. First, he visits the bakery at the corner. The baker gives him a small piece of bread. Then he goes to the school gate and waits for the children. They all stop to say hello. Next, he sits outside the flower shop for a while, and the owner gives him water.

At lunchtime, Biscuit visits the old men who play cards in the park. He lies under their table and sleeps. In the afternoon, he goes home.

Last winter, Biscuit did not come out for three days. Everyone was worried. The baker knocked on the door of Mrs Park. She said that Biscuit was ill and had to stay at home. The next day, the children made a big card for him, and the baker sent some special dog biscuits.

When Biscuit came out again, everyone cheered. Mrs Park says, "He is not just my dog. He is our dog."`,
      names: ["Biscuit", "Mrs", "Park"],
      glossed: ["belongs", "bakery", "baker", "gate", "lunchtime", "cards", "knocked", "biscuits"],
      questions: [
        [
          ["Why does Biscuit walk alone?", "饼干为什么独自散步？"],
          ["Mrs Park is old and cannot walk far", "朴太太年纪大了，走不远"],
          [
            ["He does not like people", "他不喜欢人"],
            ["He is lost", "他迷路了"],
          ],
          ['"He goes alone, because Mrs Park is old and cannot walk far."', "他独自去，因为朴太太年纪大了，走不远。"],
        ],
        [
          ["What does Biscuit do at lunchtime?", "饼干午饭时做什么？"],
          ["He sleeps under the card players' table", "他在打牌老人的桌下睡觉"],
          [
            ["He goes to school", "他去上学"],
            ["He eats at the bakery", "他在面包店吃饭"],
          ],
          ['"He lies under their table and sleeps."', "他趴在他们的桌下睡觉。"],
        ],
        [
          ["What did the children do when Biscuit was ill?", "饼干生病时孩子们做了什么？"],
          ["They made a big card for him", "他们给他做了一张大卡片"],
          [
            ["They took him to the doctor", "他们带他去看医生"],
            ["They found a new dog", "他们找了一只新狗"],
          ],
          ['"The next day, the children made a big card for him."', "第二天，孩子们给他做了一张大卡片。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-writing-with-water",
      title: ["Writing with Water", "用水写字"],
      body: `Every morning at seven, an old man comes to the square near my home. His name is Mr. Gao, and he is seventy-five. He carries a bucket of water and a very long brush made from a stick and a sponge.

He dips the brush in the water and writes Chinese characters on the stone ground. His characters are big and beautiful. Some are poems, and some are old sayings. People stop to watch him. In a few minutes, the sun dries the water, and the words disappear.

One day I asked him, "Why do you write with water? Nobody can keep your work."

He smiled. "That is the point," he said. "I do not worry about mistakes. If one character is bad, it is gone in a minute. I just write the next one."

He was a teacher for forty years. Now he teaches anyone who wants to learn. Last month, he gave me a brush of my own. My characters are still ugly, but they are getting better. Mr. Gao says I hold the brush too hard. "Relax your hand," he tells me. "Let the brush move."

Now, on Saturday mornings, I write next to him. Our words appear and disappear together.`,
      names: ["Mr", "Gao", "Chinese"],
      glossed: [
        "bucket",
        "brush",
        "stick",
        "sponge",
        "dips",
        "characters",
        "character",
        "poems",
        "sayings",
        "dries",
        "disappear",
        "ugly",
        "relax",
        "appear",
      ],
      questions: [
        [
          ["What does Mr. Gao write with?", "高先生用什么写字？"],
          ["Water and a long brush", "水和一支长刷子"],
          [
            ["Ink and paper", "墨和纸"],
            ["A pen and a notebook", "钢笔和本子"],
          ],
          [
            '"He carries a bucket of water and a very long brush made from a stick and a sponge."',
            "他拿着一桶水和一支用棍子和海绵做的很长的刷子。",
          ],
        ],
        [
          ["Why does Mr. Gao like writing with water?", "高先生为什么喜欢用水写字？"],
          ["He does not worry about mistakes", "他不用担心写错"],
          [
            ["Water is cheaper than ink", "水比墨便宜"],
            ["He wants people to keep his work", "他想让人们保存他的作品"],
          ],
          ['"I do not worry about mistakes."', "我不用担心写错。"],
        ],
        [
          ["What does Mr. Gao tell the writer to do?", "高先生让作者怎么做？"],
          ["Relax his hand", "放松手"],
          [
            ["Write faster", "写快一点"],
            ["Use more water", "多用水"],
          ],
          ['""Relax your hand," he tells me."', "“手放松，”他对我说。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-ramp-for-mr-wang",
      title: ["A Ramp for Mr. Wang", "给王先生的坡道"],
      body: `Mr. Wang lives on the ground floor of our building. Last year, he had a bad accident, and now he uses a wheelchair. But there was a big problem. There are four steps at the front door of our building. Mr. Wang could not go out alone. For months, he stayed at home most of the time.

My mother noticed this. She talked to the other neighbors in our chat group. "We need a ramp," she wrote. Everyone agreed.

First, they asked the building manager. He said there was no money for it this year. So the neighbors decided to collect the money themselves. Some gave fifty yuan, some gave a hundred. The children sold cakes and old toys on the street. In three weeks, we had enough.

A builder came and made a smooth ramp next to the steps, with a strong rail on each side. It took two days.

On the first morning, Mr. Wang rolled down the ramp by himself. He went to the park and sat by the lake for an hour. When he came back, he had tears in his eyes. "Thank you," he said. "Today I feel free again."

Now mothers with baby buggies use the ramp too.`,
      names: ["Mr", "Wang"],
      glossed: [
        "yuan",
        "ramp",
        "accident",
        "wheelchair",
        "noticed",
        "chat",
        "manager",
        "collect",
        "builder",
        "smooth",
        "rail",
        "rolled",
        "tears",
        "buggies",
      ],
      questions: [
        [
          ["Why could Mr. Wang not go out alone?", "王先生为什么不能独自出门？"],
          ["There were steps at the front door", "前门有台阶"],
          [
            ["He was too busy", "他太忙了"],
            ["He did not like the park", "他不喜欢公园"],
          ],
          ['"There are four steps at the front door of our building."', "我们楼前门有四级台阶。"],
        ],
        [
          ["How did the neighbors get the money?", "邻居们怎么筹到钱的？"],
          ["They collected it themselves", "他们自己凑的"],
          [
            ["The building manager gave it", "楼管给的"],
            ["Mr. Wang paid for it", "王先生自己付的"],
          ],
          ['"So the neighbors decided to collect the money themselves."', "于是邻居们决定自己凑钱。"],
        ],
        [
          ["Who else uses the ramp now?", "现在还有谁用这个坡道？"],
          ["Mothers with baby buggies", "推婴儿车的妈妈们"],
          [
            ["Delivery drivers", "送货司机"],
            ["Nobody else", "没有别人"],
          ],
          ['"Now mothers with baby buggies use the ramp too."', "现在推婴儿车的妈妈们也用这个坡道。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-ladder-that-goes-around",
      title: ["The Ladder That Goes Around", "轮流使用的梯子"],
      body: `In our street, there is a tall green ladder. Nobody remembers who bought it. It moves from house to house, and everyone uses it.

In March, Mr. Brown used it to clean the leaves out of his roof gutters. Then the Hassan family borrowed it to paint their kitchen. In May, my dad used it to fix a light in our hall. After that, it went to Mrs. Lopez, who wanted to pick cherries from her tree.

One day, my dad had an idea. "Why only a ladder?" he said. Most families own tools that they use only once or twice a year. Why should every house buy its own drill, its own grass cutter and its own big tent?

So he made a list on our street chat group. Everyone wrote what they could lend. In one week, the list was long: a drill, a sewing machine, two tents, a pressure washer, a big cooking pot and lots of garden tools.

There are only two rules. Bring things back clean, and bring them back on time. If something breaks, say so and help to fix it.

Our street saves money, and our houses have more space. And now, when people borrow something, they often stop and talk for a while.`,
      names: ["Mr", "Brown", "Hassan", "Mrs", "Lopez"],
      glossed: [
        "ladder",
        "gutters",
        "borrowed",
        "hall",
        "cherries",
        "tools",
        "drill",
        "cutter",
        "tent",
        "chat",
        "lend",
        "sewing",
        "machine",
        "tents",
        "pressure",
        "washer",
        "rules",
        "space",
        "borrow",
      ],
      questions: [
        [
          ["Who owns the green ladder?", "绿梯子是谁的？"],
          ["Nobody remembers who bought it", "没人记得是谁买的"],
          [
            ["Mr. Brown", "布朗先生"],
            ["The dad of the writer", "作者的爸爸"],
          ],
          ['"Nobody remembers who bought it."', "没人记得是谁买的。"],
        ],
        [
          ["Why did the dad make a list?", "爸爸为什么列了一张清单？"],
          ["Families use many tools only once or twice a year", "很多家庭的工具一年只用一两次"],
          [
            ["He wanted to sell his tools", "他想卖工具"],
            ["The ladder was broken", "梯子坏了"],
          ],
          ['"Most families own tools that they use only once or twice a year."', "大多数家庭都有一年只用一两次的工具。"],
        ],
        [
          ["What should you do if something breaks?", "东西坏了应该怎么做？"],
          ["Say so and help to fix it", "说出来并帮忙修"],
          [
            ["Hide it", "藏起来"],
            ["Buy a new house", "买新房子"],
          ],
          ['"If something breaks, say so and help to fix it."', "如果东西坏了，要说出来，并帮忙修好。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-recycling-day",
      title: ["Recycling Day", "回收日"],
      body: `In our building, the first Sunday of every month is Recycling Day. It was started by a young woman called Xiao Mei, who lives on the third floor.

Before Recycling Day, many people put everything into one rubbish bin. Paper, bottles, cans and old clothes all went to the same place. Xiao Mei thought this was a waste. So she put a notice in the lift: "Let's recycle together! First Sunday, 9 to 11, in front of the building."

On the first Recycling Day, only five people came. But Xiao Mei did not give up. She made colorful signs for different things: paper, plastic, glass, metal and clothes. She also talked to the children in the building, and they told their parents.

Now, every month, more than forty families come. They bring boxes of old newspapers, plastic bottles and cans. A company comes to collect them. Old clothes go to a charity. Old books go to the little library in the park. The children help to sort everything, and they love it.

Xiao Mei also started a small exchange table. People put things they do not need, like toys, plates and lamps, and others can take them for free.

"Our building now throws away much less rubbish," says Xiao Mei. "And we know our neighbors much better."`,
      names: ["Xiao", "Mei"],
      glossed: [
        "recycling",
        "recycle",
        "bin",
        "cans",
        "waste",
        "notice",
        "lift",
        "colorful",
        "plastic",
        "glass",
        "metal",
        "collect",
        "charity",
        "sort",
        "exchange",
        "lamps",
      ],
      questions: [
        [
          ["Why did Xiao Mei start Recycling Day?", "小梅为什么发起回收日？"],
          ["She thought putting everything in one bin was a waste", "她觉得把所有东西扔进一个桶是浪费"],
          [
            ["She wanted to sell old clothes", "她想卖旧衣服"],
            ["The company asked her", "公司让她做"],
          ],
          [
            '"Paper, bottles, cans and old clothes all went to the same place. Xiao Mei thought this was a waste."',
            "纸、瓶子、罐子和旧衣服都扔到同一个地方，小梅认为这是浪费。",
          ],
        ],
        [
          ["How many people came on the first Recycling Day?", "第一次回收日来了多少人？"],
          ["Only five", "只有五个"],
          [
            ["Forty", "四十个"],
            ["Nobody", "没有人"],
          ],
          ['"On the first Recycling Day, only five people came."', "第一次回收日只来了五个人。"],
        ],
        [
          ["Where do old books go?", "旧书送到哪里？"],
          ["To the little library in the park", "送到公园的小图书馆"],
          [
            ["To a charity", "送给慈善机构"],
            ["Into the rubbish bin", "扔进垃圾桶"],
          ],
          ['"Old books go to the little library in the park."', "旧书送到公园的小图书馆。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-knitting-on-the-bench",
      title: ["Knitting on the Bench", "长椅上织毛衣"],
      body: `Every afternoon, if the weather is good, Mrs. Petrova sits on the bench outside our building and knits. She is eighty-two years old, and her hands move very fast. Click, click, click go the needles.

Last winter, I sat down next to her and watched. "Would you like to learn?" she asked. I was not sure. I thought knitting was only for grandmothers. But she gave me two needles and a ball of red wool, and she showed me the first stitch.

It was much harder than it looked. My stitches were too tight, then too loose. I dropped many of them. Mrs. Petrova was very patient. "Slowly," she said. "Your hands will learn."

Soon, other people joined us. A boy from the third floor came. Then two mothers came, and even a young man who works from home. Now about eight people sit on the bench and the chairs around it every Thursday. We talk, laugh and drink tea while we knit.

After three months, I finished my first scarf. It is not perfect. One end is wider than the other. But I made it myself, and I wear it every day.

Mrs. Petrova says, "Knitting is like friendship. You make it one stitch at a time."`,
      names: ["Mrs", "Petrova"],
      glossed: [
        "knitting",
        "bench",
        "knits",
        "click",
        "needles",
        "grandmothers",
        "wool",
        "stitch",
        "stitches",
        "tight",
        "loose",
        "dropped",
        "patient",
        "knit",
        "scarf",
        "perfect",
        "friendship",
      ],
      questions: [
        [
          ["How old is Mrs. Petrova?", "彼得罗娃太太多大年纪？"],
          ["Eighty-two", "八十二岁"],
          [
            ["Sixty-two", "六十二岁"],
            ["Ninety-two", "九十二岁"],
          ],
          ['"She is eighty-two years old, and her hands move very fast."', "她八十二岁了，手动得很快。"],
        ],
        [
          ["What did the writer think about knitting at first?", "作者一开始怎么看织毛衣？"],
          ["It was only for grandmothers", "只是奶奶们做的事"],
          [
            ["It was easy", "很容易"],
            ["It was a sport", "是一种运动"],
          ],
          ['"I thought knitting was only for grandmothers."', "我以为织毛衣只是奶奶们做的事。"],
        ],
        [
          ["What did the writer make first?", "作者第一次织了什么？"],
          ["A scarf", "一条围巾"],
          [
            ["A hat", "一顶帽子"],
            ["A pair of socks", "一双袜子"],
          ],
          ['"After three months, I finished my first scarf."', "三个月后，我织完了第一条围巾。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-too-much-noise",
      title: ["Too Much Noise", "太吵了"],
      body: `Last winter, a new family moved into the flat above ours. They had a boy called Leo, who was about fourteen. A week later, the noise started.

Every evening, from about eight o'clock, we heard loud "boom, boom, boom" sounds from the ceiling. Leo was learning to play the drums! My little sister could not sleep, and my dad could not work. At first, we did not say anything. We did not want to be unfriendly to new neighbors.

But after two weeks, my mom said, "We need to talk to them. But let's be kind." She made some cookies, and we went upstairs together.

The mother of Leo opened the door. My mom said, "Welcome to the building! We brought you some cookies. We wanted to tell you that we can hear the drums very well. My little daughter goes to bed at eight."

She was very sorry. "We did not know!" she said. Leo was a little embarrassed. They talked for a while, and they found a good answer. Leo now practices only from five to seven in the evening, and never on Sundays. His parents also put a thick carpet under the drums.

Now the noise is much quieter. And sometimes, Leo plays the drums at the building party in summer. Everybody dances!`,
      names: ["Leo"],
      glossed: ["noise", "boom", "flat", "ceiling", "drums", "unfriendly", "cookies", "upstairs", "embarrassed", "carpet"],
      questions: [
        [
          ["What was making the noise?", "是什么发出噪音？"],
          ["Leo was learning to play the drums", "利奥在学打鼓"],
          [
            ["A dog was barking", "一只狗在叫"],
            ["People were building a wall", "人们在砌墙"],
          ],
          ['"Leo was learning to play the drums!"', "利奥在学打鼓！"],
        ],
        [
          ["Why did the family wait before talking to the neighbors?", "这家人为什么等了一阵才去找邻居？"],
          ["They did not want to be unfriendly", "他们不想显得不友好"],
          [
            ["They were on holiday", "他们去度假了"],
            ["They liked the noise", "他们喜欢那声音"],
          ],
          ['"We did not want to be unfriendly to new neighbors."', "我们不想对新邻居不友好。"],
        ],
        [
          ["When does Leo practice now?", "利奥现在什么时候练习？"],
          ["From five to seven in the evening, not on Sundays", "晚上五点到七点，周日不练"],
          [
            ["Late at night", "深夜"],
            ["Only on Sundays", "只在周日"],
          ],
          [
            '"Leo now practices only from five to seven in the evening, and never on Sundays."',
            "利奥现在只在晚上五点到七点练习，周日从不练。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-baby-next-door",
      title: ["The Baby Next Door", "隔壁的宝宝"],
      body: `In March, a young couple moved into the flat next to ours. In May, they had a baby girl. And then the crying started.

The baby cried at night, almost every night. Our walls are thin, so we heard everything. At two in the morning, at four in the morning, the crying went on and on. My little brother could not sleep. My dad was tired at work. Some neighbors said we should complain.

My mother had a different idea. "When you were a baby, you cried every night too," she told me. "We were so tired that we almost cried with you."

One afternoon, she knocked on their door with a pot of chicken soup. The young mother opened it. She looked very tired, and her eyes were red. "I am so sorry about the noise," she said quietly. "We try everything, but she does not stop."

My mother went in and held the baby for an hour so the young mother could sleep. After that, she visited every few days. She showed them how to wrap the baby in a blanket, and she sang her old songs.

Slowly, the baby started to sleep better. Now she is one year old, and she waves at me on the stairs.`,
      glossed: ["couple", "flat", "crying", "complain", "knocked", "quietly", "wrap", "blanket", "waves"],
      questions: [
        [
          ["Why could the family hear the baby?", "这家人为什么能听到宝宝哭？"],
          ["The walls are thin", "墙很薄"],
          [
            ["The baby lived with them", "宝宝和他们住在一起"],
            ["The windows were open", "窗户开着"],
          ],
          ['"Our walls are thin, so we heard everything."', "我们的墙很薄，所以什么都听得见。"],
        ],
        [
          ["What did the mother bring to the neighbors?", "妈妈给邻居带了什么？"],
          ["A pot of chicken soup", "一锅鸡汤"],
          [
            ["A cake", "一个蛋糕"],
            ["A letter", "一封信"],
          ],
          ['"One afternoon, she knocked on their door with a pot of chicken soup."', "一天下午，她端着一锅鸡汤敲了他们的门。"],
        ],
        [
          ["Why did the mother hold the baby for an hour?", "妈妈为什么抱了宝宝一个小时？"],
          ["So the young mother could sleep", "让年轻的妈妈能睡一会儿"],
          [
            ["Because the baby was hungry", "因为宝宝饿了"],
            ["Because she wanted a baby", "因为她想要一个宝宝"],
          ],
          [
            '"My mother went in and held the baby for an hour so the young mother could sleep."',
            "妈妈进去抱了宝宝一个小时，好让年轻的妈妈睡一觉。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-drill-next-door",
      title: ["The Drill Next Door", "隔壁的电钻"],
      body: `In September, the family upstairs started to repair their flat. They wanted a new kitchen, a new bathroom and new floors. That meant noise: drills, hammers and saws, all day long.

At first, everyone was patient. But the work went on for weeks. The noise started at seven in the morning, even on Sundays. Mrs. Ahmed, who works at night in a hospital, could not sleep in the day. A baby on the fourth floor cried every time the drilling started. My brother could not do his homework.

People started to complain in the building chat group. Some messages were angry. "This is too much!" one person wrote.

Then Mr. Park, a retired teacher, suggested a meeting. The family from upstairs came, and so did the workers. They said sorry. They did not know about Mrs. Ahmed or the baby.

Together, everyone agreed on some rules. Noisy work only from nine in the morning to twelve, and from two to six in the afternoon. No noisy work on Sundays. The family also promised to finish in one more month.

They kept their promise. When the work was finished, they invited everyone to see their new kitchen, and they gave each family a box of sweets.`,
      names: ["Mrs", "Ahmed", "Mr", "Park"],
      glossed: [
        "upstairs",
        "sweets",
        "repair",
        "flat",
        "drills",
        "hammers",
        "saws",
        "patient",
        "drilling",
        "homework",
        "complain",
        "chat",
        "retired",
        "suggested",
        "rules",
        "noisy",
        "promised",
        "promise",
      ],
      questions: [
        [
          ["Why could Mrs. Ahmed not sleep in the day?", "艾哈迈德太太为什么白天睡不着？"],
          ["She works at night and the noise woke her", "她上夜班，噪音吵醒她"],
          [
            ["She was ill", "她病了"],
            ["Her baby cried", "她的宝宝哭了"],
          ],
          ['"Mrs. Ahmed, who works at night in a hospital, could not sleep in the day."', "艾哈迈德太太在医院上夜班，白天睡不着。"],
        ],
        [
          ["Who suggested a meeting?", "谁建议开个会？"],
          ["Mr. Park, a retired teacher", "退休老师朴先生"],
          [
            ["The family upstairs", "楼上的一家人"],
            ["The workers", "工人们"],
          ],
          ['"Then Mr. Park, a retired teacher, suggested a meeting."', "后来，退休老师朴先生建议开个会。"],
        ],
        [
          ["When was noisy work not allowed?", "什么时候不允许有噪音的施工？"],
          ["On Sundays", "星期天"],
          [
            ["On Mondays", "星期一"],
            ["In the afternoon", "下午"],
          ],
          ['"No noisy work on Sundays."', "星期天不能有噪音的施工。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-shared-bookshelf",
      title: ["The Shared Bookshelf", "共享书架"],
      body: `In the hall on the ground floor of our building, there is a bookshelf. It is not very big, but it is one of my favorite places. It is a shared bookshelf, and anyone in the building can use it.

The idea came from an old man on the sixth floor, Mr Tan. He was a teacher before he retired. When he moved to a smaller flat, he had too many books. He did not want to throw them away. So he asked the building manager if he could put a bookshelf in the hall.

The rules are simple. You can take any book you like. You can keep it, or bring it back when you finish. And if you have books you do not need, you can put them on the shelf for others.

At first, all the books on it came from Mr Tan. But soon, other neighbors started to add books. Now there are picture books for little children, cookbooks, novels, comics and even some English books.

People also leave small notes inside the books, like "This story made me cry!" or "Great book for long train rides." Sometimes I find a note and wonder who wrote it.

Mr Tan sits in the hall every afternoon and talks with anyone who stops at the shelf.`,
      names: ["Mr", "Tan", "English"],
      glossed: ["bookshelf", "shelf", "retired", "flat", "manager", "cookbooks", "novels", "comics", "wonder"],
      questions: [
        [
          ["Who started the shared bookshelf?", "谁发起了共享书架？"],
          ["Mr Tan, a retired teacher", "谭先生，一位退休教师"],
          [
            ["The building manager", "大楼管理员"],
            ["A library", "一家图书馆"],
          ],
          [
            '"The idea came from an old man on the sixth floor, Mr Tan. He was a teacher before he retired."',
            "这个主意来自六楼的一位老人谭先生，他退休前是老师。",
          ],
        ],
        [
          ["What can you do with a book you take?", "拿走的书可以怎样处理？"],
          ["Keep it or bring it back when you finish", "留着，或者看完还回来"],
          [
            ["You must pay for it", "必须付钱"],
            ["You must bring it back the next day", "必须第二天还回来"],
          ],
          ['"You can keep it, or bring it back when you finish."', "你可以留着，也可以看完还回来。"],
        ],
        [
          ["What do people leave inside the books?", "人们在书里留下什么？"],
          ["Small notes", "小纸条"],
          [
            ["Money", "钱"],
            ["Photos of their families", "全家福"],
          ],
          ['"People also leave small notes inside the books."', "人们还在书里留下小纸条。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-flower-box-contest",
      title: ["The Flower Box Contest", "花箱比赛"],
      body: `Our street used to look gray and tired. The houses were old, and there were no trees. Then, last spring, Mrs. Romano had an idea. "Let us have a flower box contest," she said.

The rules were simple. Every home could put flowers on its balcony or by its door. In August, three judges would walk down the street and choose the best one. The prize was a small cup and a dinner at the pizza place on the corner.

At first, only a few families joined. But when people saw the first flowers, more and more families wanted to take part. Neighbors who had never spoken started to talk about seeds and soil. Old Mr. Kowalski, who knows everything about plants, gave advice to everyone. Children helped with the watering.

By July, the street was full of color: red geraniums, purple petunias, yellow sunflowers and green herbs. People from other streets came to walk down ours and take photos.

In August, the judges chose the balcony of the Lee family. It was covered in white and blue flowers that hung down like a waterfall.

But everyone felt like a winner. Our street is not gray anymore. And this year, even more families want to join.`,
      names: ["Mrs", "Romano", "Mr", "Kowalski", "Lee"],
      glossed: [
        "contest",
        "rules",
        "balcony",
        "judges",
        "prize",
        "seeds",
        "soil",
        "advice",
        "watering",
        "geraniums",
        "purple",
        "petunias",
        "sunflowers",
        "herbs",
        "waterfall",
        "anymore",
      ],
      questions: [
        [
          ["What was the prize?", "奖品是什么？"],
          ["A small cup and a dinner", "一个小奖杯和一顿晚餐"],
          [
            ["A big TV", "一台大电视"],
            ["A box of flowers", "一箱花"],
          ],
          ['"The prize was a small cup and a dinner at the pizza place on the corner."', "奖品是一个小奖杯和街角比萨店的一顿晚餐。"],
        ],
        [
          ["Who gave advice about plants?", "谁给大家提供种植建议？"],
          ["Mr. Kowalski", "科瓦尔斯基先生"],
          [
            ["Mrs. Romano", "罗马诺太太"],
            ["The judges", "评委"],
          ],
          [
            '"Old Mr. Kowalski, who knows everything about plants, gave advice to everyone."',
            "对植物无所不知的老科瓦尔斯基先生给每个人提建议。",
          ],
        ],
        [
          ["Whose balcony won?", "谁家的阳台赢了？"],
          ["The balcony of the Lee family", "李家的阳台"],
          [
            ["The balcony of Mrs. Romano", "罗马诺太太家的阳台"],
            ["Nobody won", "没人赢"],
          ],
          ['"In August, the judges chose the balcony of the Lee family."', "八月，评委选了李家的阳台。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-umbrella-stand",
      title: ["The Umbrella Stand", "雨伞架"],
      body: `Have you ever left home in the morning under a blue sky, and then it started to rain in the afternoon? In our neighborhood, we have a simple answer: the umbrella stand.

It stands outside the small shop at the corner of our street. Mrs Fang, who owns the shop, started it three years ago. One rainy day, she saw an old man waiting under the roof of her shop for an hour. He had no umbrella and could not go home. "That gave me the idea," she says.

She put a tall basket outside her shop and filled it with old umbrellas. Then she wrote a sign: "Need an umbrella? Take one! Please bring it back when the rain stops." At first, she thought that people would not bring them back. But most people did. Some people even brought extra umbrellas that they did not need.

Now there are usually fifteen or twenty umbrellas in the basket, in all colors and sizes. Children take the small ones with cartoon pictures. Mrs Fang checks them every week and fixes the broken ones.

Last month, a young woman brought back an umbrella with a box of cakes and a note: "Thank you! You saved my new shoes!"

"A street is like a family," says Mrs Fang. "We look after each other."`,
      names: ["Mrs", "Fang"],
      glossed: ["umbrella", "umbrellas", "stand", "neighborhood", "owns", "basket", "sign", "extra", "sizes", "cartoon"],
      questions: [
        [
          ["What gave Mrs Fang the idea?", "什么让方阿姨想到了这个主意？"],
          ["An old man waited an hour under her roof with no umbrella", "一位老人没带伞，在她店檐下等了一小时"],
          [
            ["She had too many umbrellas to sell", "她有太多伞卖不出去"],
            ["Her friend told her about it", "朋友告诉她的"],
          ],
          [
            '"One rainy day, she saw an old man waiting under the roof of her shop for an hour. He had no umbrella and could not go home."',
            "一个雨天，她看到一位老人在她店檐下等了一个小时，他没带伞，回不了家。",
          ],
        ],
        [
          ["What does the sign ask people to do?", "牌子上请人们做什么？"],
          ["Bring the umbrella back when the rain stops", "雨停后把伞还回来"],
          [
            ["Pay ten yuan", "付十元"],
            ["Buy something in the shop", "在店里买东西"],
          ],
          ['"Please bring it back when the rain stops."', "雨停后请还回来。"],
        ],
        [
          ["What did the young woman bring with the umbrella?", "那位年轻女子还伞时带了什么？"],
          ["A box of cakes and a note", "一盒蛋糕和一张纸条"],
          [
            ["New shoes", "新鞋"],
            ["A new umbrella", "一把新伞"],
          ],
          ['"A young woman brought back an umbrella with a box of cakes and a note."', "一位年轻女子还伞时带了一盒蛋糕和一张纸条。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-board-by-the-lift",
      title: ["The Board by the Lift", "电梯旁的告示板"],
      body: `Next to the lift on the ground floor of our building, there is a small board. At first, it only had boring notices: "Water will be off on Tuesday." But now it is the most interesting place in the building.

It started with a lost glove. Someone found a small red glove on the stairs and pinned it on the board with a note: "Is this yours?" The next day, it was gone. Under it, someone had written: "Thank you! My daughter was very happy."

After that, people began to use the board for everything. Lost keys, lost toys and a lost library card all found their owners. Then people started to offer things. "Free: a baby bed, good as new." "I can help with maths homework." "Does anyone want tomato plants? I have too many."

Some notes were just kind. One said, "To the person who carried my shopping up four floors last week: thank you. You made my day."

My favorite note came in December. A little boy wrote, "I lost my front tooth. If you find it, please give it back. I need it for the tooth fairy."

Everyone laughed. The next morning, someone had pinned a paper tooth on the board.`,
      glossed: ["lift", "boring", "notices", "glove", "pinned", "daughter", "owners", "offer", "maths", "homework", "fairy"],
      questions: [
        [
          ["What was the first lost thing on the board?", "告示板上第一样失物是什么？"],
          ["A small red glove", "一只红色小手套"],
          [
            ["A set of keys", "一串钥匙"],
            ["A library card", "一张借书卡"],
          ],
          [
            '"Someone found a small red glove on the stairs and pinned it on the board with a note: "Is this yours?""',
            "有人在楼梯上捡到一只红色小手套，把它钉在告示板上，附了一张纸条：“这是你的吗？”",
          ],
        ],
        [
          ["What did one note offer?", "有一张纸条提供什么？"],
          ["Help with maths homework", "帮忙辅导数学作业"],
          [
            ["A new car", "一辆新车"],
            ["A free holiday", "一次免费度假"],
          ],
          ['""I can help with maths homework.""', "“我可以帮忙辅导数学作业。”"],
        ],
        [
          ["What did someone pin on the board for the little boy?", "有人在告示板上为小男孩钉了什么？"],
          ["A paper tooth", "一颗纸做的牙齿"],
          [
            ["His real tooth", "他真正的牙齿"],
            ["A toy", "一个玩具"],
          ],
          ['"The next morning, someone had pinned a paper tooth on the board."', "第二天早上，有人在告示板上钉了一颗纸做的牙齿。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-the-forgotten-bikes",
      title: ["The Forgotten Bikes", "被遗忘的自行车"],
      body: `Behind our building, there is a bike shed. For years, it was so full that nobody could use it. There were more than forty bikes inside, and most of them were covered in dust. Their tyres were flat, and some had no seats. Nobody knew who they belonged to.

Last spring, our neighbor Mrs. Kim decided to do something. She put a notice on every bike: "If this is your bike, please take it out by the end of May. If not, we will give it away."

By June, only eight people had taken their bikes. The other bikes were forgotten. Some of the owners had probably moved away years ago.

Then Mrs. Kim had a better idea than throwing them away. Her son, Leo, likes fixing bikes. On Saturdays, he and some other teenagers from our building started to repair them. Older neighbors gave them tools. They fixed the brakes, changed the tyres and painted the frames.

In three months, they repaired twenty-two bikes. They gave them to a school for children from poor families. Some bikes were too broken to fix, so they used the parts for the others.

Now the bike shed has space again. And Leo has started a small bike repair club on Saturdays.`,
      names: ["Mrs", "Kim", "Leo"],
      glossed: [
        "shed",
        "dust",
        "tyres",
        "belonged",
        "notice",
        "owners",
        "probably",
        "teenagers",
        "repair",
        "tools",
        "brakes",
        "frames",
        "repaired",
        "space",
        "club",
      ],
      questions: [
        [
          ["What was the problem with the bike shed?", "自行车棚有什么问题？"],
          ["It was full of old bikes", "堆满了旧自行车"],
          [
            ["It had no roof", "没有屋顶"],
            ["It was locked", "被锁上了"],
          ],
          ['"For years, it was so full that nobody could use it."', "多年来，它满得没人能用。"],
        ],
        [
          ["Who repaired the bikes?", "谁修了这些自行车？"],
          ["Leo and other teenagers", "利奥和其他青少年"],
          [
            ["A bike shop", "一家自行车店"],
            ["The school", "学校"],
          ],
          [
            '"On Saturdays, he and some other teenagers from our building started to repair them."',
            "每个星期六，他和楼里的其他一些青少年开始修理它们。",
          ],
        ],
        [
          ["Where did the repaired bikes go?", "修好的自行车去了哪里？"],
          ["To a school for children from poor families", "一所贫困家庭孩子的学校"],
          [
            ["To a shop", "一家商店"],
            ["Back to the shed", "回到车棚"],
          ],
          ['"They gave them to a school for children from poor families."', "他们把车送给了一所贫困家庭孩子的学校。"],
        ],
      ],
    }),
    passage({
      id: "a2-neighbors-a-bench-at-the-bus-stop",
      title: ["A Bench at the Bus Stop", "车站的长椅"],
      body: `At the bus stop on our street, there was no bench. Every morning, people stood and waited, sometimes for twenty minutes. For young people, that was not a problem. But many old people use that bus to go to the hospital and the market. Some of them had to lean on the wall.

Mr. Ortiz, who lives across the street, watched this every day from his window. He is a retired carpenter. One evening, he went to his garage and started to work.

Two weeks later, there was a new wooden bench at the bus stop. It was strong and simple, painted dark green. On the back, there was a small sign: "Sit down and rest. From your neighbor."

At first, people did not know who made it. But one of the children had seen Mr. Ortiz carrying it across the street early in the morning. Soon everyone knew.

The city office heard about it too. At first, they said the bench was not allowed. But so many people wrote letters that the city changed its mind. The bench could stay. They even fixed it to the ground so it was safe.

Now there are flowers next to the bench. Someone else planted them. Nobody knows who.`,
      names: ["Mr", "Ortiz"],
      glossed: ["bench", "lean", "retired", "carpenter", "garage", "wooden", "simple", "sign", "office", "allowed", "fixed"],
      questions: [
        [
          ["Why was a bench important at this bus stop?", "为什么这个车站需要长椅？"],
          ["Many old people use the bus", "很多老人坐这路车"],
          [
            ["The bus never came", "车从来不来"],
            ["Children liked to play there", "孩子们喜欢在那里玩"],
          ],
          ['"But many old people use that bus to go to the hospital and the market."', "但很多老人坐这路车去医院和市场。"],
        ],
        [
          ["What was the job of Mr. Ortiz?", "奥尔蒂斯先生以前是做什么的？"],
          ["A carpenter", "木匠"],
          [
            ["A bus driver", "公共汽车司机"],
            ["A doctor", "医生"],
          ],
          ['"He is a retired carpenter."', "他是一位退休木匠。"],
        ],
        [
          ["Why did the city let the bench stay?", "城市为什么允许长椅留下？"],
          ["Many people wrote letters", "很多人写了信"],
          [
            ["Mr. Ortiz paid money", "奥尔蒂斯先生付了钱"],
            ["The bench was very old", "长椅很旧"],
          ],
          ['"But so many people wrote letters that the city changed its mind."', "但很多人写了信，所以城市改变了主意。"],
        ],
      ],
    }),
  ],
};
