// The reading unit of Cambridge A2 Key: six longer texts of about 200 words in the words of A2 and below, each with
// five questions of three options, as in Part 3 of A2 Key Reading and Writing: an interview, a magazine article and
// stories of young people. Every text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/a2/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const facts = ["supporting-details", "main-idea"];
const reasons = ["making-inferences", "supporting-details"];

/** keyReading is the reading unit of the Cambridge A2 Key course. */
export const keyReading: ReadingUnitDef = {
  id: "key-reading",
  title: t("A2 Key Reading", "A2 Key 阅读"),
  passages: [
    passage({
      id: "key-reading-young-chef",
      title: ["The Young Cook", "小厨师"],
      names: ["Ella"],
      body: `Ella is fifteen, and she has already won a cooking competition for young people. We asked her about it.

**When did you start cooking?**

When I was about nine. My dad works late, so I started helping my mom in the kitchen. At first I only washed the vegetables, but soon I was making simple soups and salads.

**How did you hear about the competition?**

My cooking teacher at school told me about it. I didn't want to enter because I thought the other cooks would be much better than me. But my teacher said, "Just try it. You'll learn something."

**What did you cook?**

Fish with rice and a sauce made from oranges. I practiced it at home six times. My family ate fish every night for a week, and they were very tired of it by the end!

**How did you feel when you won?**

I couldn't believe it. I was sure that a boy who made a chocolate cake would win. His cake was beautiful.

**What are your plans now?**

I want to work in a restaurant in the summer holidays. One day I'd like to have a small café of my own.`,
      grammar: facts,
      questions: [
        [
          ["Why did Ella start cooking?", "埃拉为什么开始做饭？"],
          ["She helped her mother in the kitchen.", "她在厨房里帮妈妈。"],
          [
            ["Her father taught her.", "爸爸教她。"],
            ["She took lessons at school.", "她在学校上课学习。"],
          ],
          [
            '"My dad works late, so I started helping my mom in the kitchen." Her father was at work.',
            "“我爸爸工作到很晚，所以我开始在厨房帮妈妈。”爸爸那时在上班。",
          ],
        ],
        [
          ["Why didn't Ella want to enter the competition at first?", "埃拉起初为什么不想参加比赛？"],
          ["She thought she was not good enough.", "她觉得自己不够好。"],
          [
            ["She didn't have time to practise.", "她没有时间练习。"],
            ["Her teacher said it was too difficult.", "老师说比赛太难了。"],
          ],
          [
            '"I thought the other cooks would be much better than me." Her teacher wanted her to try.',
            "“我觉得其他参赛者会比我好得多。”老师是鼓励她去试试的。",
          ],
        ],
        [
          ["What does Ella say about her family?", "埃拉是怎么说她的家人的？"],
          ["They ate the same food too often.", "他们吃同一种菜吃得太多了。"],
          [
            ["They helped her choose the dish.", "他们帮她选了这道菜。"],
            ["They didn't like fish at all.", "他们一点也不喜欢吃鱼。"],
          ],
          [
            '"My family ate fish every night for a week, and they were very tired of it by the end!"',
            "“我家人一个星期每晚都吃鱼，到最后都吃腻了！”",
          ],
        ],
        [
          ["Who did Ella think would win?", "埃拉原以为谁会赢？"],
          ["A boy who made a cake.", "一个做蛋糕的男孩。"],
          [
            ["Her cooking teacher.", "她的烹饪老师。"],
            ["A girl who made a fish dish.", "一个做鱼的女孩。"],
          ],
          ['"I was sure that a boy who made a chocolate cake would win."', "“我确信做巧克力蛋糕的那个男孩会赢。”"],
        ],
        [
          ["What would Ella like to do in the future?", "埃拉将来想做什么？"],
          ["Open her own café.", "开一家自己的咖啡馆。"],
          [
            ["Teach cooking at a school.", "在学校教烹饪。"],
            ["Enter another competition.", "再参加一次比赛。"],
          ],
          [
            '"One day I\'d like to have a small café of my own." The restaurant is only for the summer.',
            "“有一天我想开一家自己的小咖啡馆。”去餐馆只是暑假的打算。",
          ],
        ],
      ],
    }),
    passage({
      id: "key-reading-island-school",
      title: ["A School on an Island", "岛上的学校"],
      names: ["Tom"],
      body: `There are only twelve students at the school on Green Island, and they are all between five and eleven years old. There is one classroom and one teacher, Mrs Gray. She has taught there for twenty years.

Every morning, the children walk to school along the beach. There are no cars on the island, and the only shop is open three days a week. When the students finish primary school, they have to leave the island. They take a boat to a bigger school in the town, and they stay there from Monday to Friday.

"The older children help the younger ones," says Mrs Gray. "A boy of ten might read a story to a girl of six. They learn a lot from each other."

The school has a small garden where the students grow vegetables, and they cook them for lunch. On Fridays they often have lessons outside. They study birds, plants and the sea.

Some people think that a school with twelve students is too small. But the students don't agree. "Everyone is my friend here," says Tom, who is nine. "I'm a bit worried about the big school in town. It has six hundred students!"`,
      grammar: facts,
      questions: [
        [
          ["How many teachers are there at the school?", "这所学校有几位老师？"],
          ["One.", "一位。"],
          [
            ["Twelve.", "十二位。"],
            ["Twenty.", "二十位。"],
          ],
          [
            '"There is one classroom and one teacher, Mrs Gray." Twelve is the number of students.',
            "“只有一间教室、一位老师——格雷夫人。”十二是学生人数。",
          ],
        ],
        [
          ["What happens when students finish primary school?", "学生读完小学后会怎样？"],
          ["They go to a school in the town during the week.", "他们平日去镇上的学校上学。"],
          [
            ["They stay at the island school until they are fifteen.", "他们留在岛上的学校读到十五岁。"],
            ["They go home on the boat every evening.", "他们每天晚上坐船回家。"],
          ],
          [
            '"They take a boat to a bigger school in the town, and they stay there from Monday to Friday."',
            "“他们坐船去镇上一所更大的学校，从周一到周五都住在那里。”",
          ],
        ],
        [
          ["What does Mrs Gray say about the students?", "格雷夫人是怎么说她的学生的？"],
          ["Older and younger children learn together.", "大孩子和小孩子一起学习。"],
          [
            ["The younger children are better at reading.", "小孩子阅读更好。"],
            ["They should study in different classrooms.", "他们应该在不同的教室上课。"],
          ],
          ['"The older children help the younger ones ... They learn a lot from each other."', "“大孩子帮助小孩子……他们互相学到很多。”"],
        ],
        [
          ["What do the students do on Fridays?", "学生们星期五做什么？"],
          ["They often study outdoors.", "他们常常在户外学习。"],
          [
            ["They go shopping in the town.", "他们去镇上买东西。"],
            ["They cook lunch for their families.", "他们给家人做午饭。"],
          ],
          ['"On Fridays they often have lessons outside."', "“星期五他们常常在户外上课。”"],
        ],
        [
          ["How does Tom feel about the school in town?", "汤姆对镇上的学校有什么感觉？"],
          ["A little nervous.", "有点紧张。"],
          [
            ["Very excited.", "非常兴奋。"],
            ["Angry.", "生气。"],
          ],
          ['"I\'m a bit worried about the big school in town."', "“我对镇上那所大学校有点担心。”"],
        ],
      ],
    }),
    passage({
      id: "key-reading-lost-phone",
      title: ["The Lost Phone", "丢失的手机"],
      names: ["Ben", "Rosa"],
      body: `Last Saturday Ben took the train to the city to buy a birthday present for his sister. The train was busy, so he stood near the door and listened to music on his phone.

When he got off, he went to a big store that sells books. He chose a book about horses, because his sister loves them. But when he went to pay, he couldn't find his phone. He looked in all his pockets and in his bag. It wasn't there.

Ben felt terrible. His money was in his pocket, but all his photos were on the phone. He went back to the station and asked at the office. "Nobody has brought a phone today," said the man. "But leave your name and number." Ben gave him the number of his mother.

Ben bought the book and went home sadly. That evening his mother got a call. It was a woman called Rosa. She found the phone on the train seat and took it home. She lived only two streets away from Ben!

The next morning Ben went to her house to get his phone. He took her some flowers to say thank you.`,
      grammar: reasons,
      questions: [
        [
          ["Why did Ben go to the city?", "本为什么去城里？"],
          ["To buy a present.", "去买礼物。"],
          [
            ["To visit his sister.", "去看他姐姐。"],
            ["To buy a new phone.", "去买新手机。"],
          ],
          ['"Ben took the train to the city to buy a birthday present for his sister."', "“本坐火车去城里给姐姐买生日礼物。”"],
        ],
        [
          ["When did Ben find out that he did not have his phone?", "本什么时候发现手机不见了？"],
          ["In the store.", "在书店里。"],
          [
            ["On the train.", "在火车上。"],
            ["At home.", "在家里。"],
          ],
          ['"But when he went to pay, he couldn\'t find his phone."', "“但他去付钱的时候，找不到手机了。”"],
        ],
        [
          ["Why was Ben so worried about the phone?", "本为什么那么担心手机？"],
          ["His photos were on it.", "他的照片都在手机里。"],
          [
            ["His money was on it.", "他的钱在手机里。"],
            ["It was very expensive.", "手机很贵。"],
          ],
          [
            '"His money was in his pocket, but all his photos were on the phone." The money was safe.',
            "“他的钱在口袋里，但他所有的照片都在手机里。”钱没有丢。",
          ],
        ],
        [
          ["Where did Rosa find the phone?", "罗莎在哪里找到了手机？"],
          ["On the train.", "在火车上。"],
          [
            ["In the store.", "在书店里。"],
            ["At the station office.", "在车站办公室。"],
          ],
          ['"She found the phone on the train seat and took it home."', "“她在火车座位上发现了手机，把它带回了家。”"],
        ],
        [
          ["What did Ben do the next day?", "第二天本做了什么？"],
          ["He thanked Rosa with a present.", "他送礼物感谢罗莎。"],
          [
            ["He bought a book for Rosa.", "他给罗莎买了一本书。"],
            ["He called Rosa on his new phone.", "他用新手机给罗莎打电话。"],
          ],
          ['"He took her some flowers to say thank you."', "“他给她带了些花表示感谢。”"],
        ],
      ],
    }),
    passage({
      id: "key-reading-mountain-bike",
      title: ["Cycling to the Top", "骑车上山顶"],
      names: ["Lin"],
      body: `Lin is fourteen. Last year she decided to cycle to the top of Black Mountain, near her home. It is the highest mountain in the area, and the road to the top is very steep.

"The first time I tried, I only got halfway," she says. "My legs hurt and I had to walk with my bike. I was really disappointed."

After that, Lin made a plan. She cycled to school every day instead of taking the bus, and at weekends she went on long rides with her uncle. He is a good cyclist, and he showed her how to breathe and when to change gear. She also started eating better: more fruit and vegetables and fewer sweets.

Three months later, she tried again. It was a cold, windy morning, and her uncle came with her. It took her two hours, and she stopped twice to drink some water. But she got to the top!

"The view was amazing," Lin says. "I could see the whole town and the sea. I felt so proud." Now she wants to cycle across the country with her uncle next summer.`,
      grammar: reasons,
      questions: [
        [
          ["What happened the first time Lin tried?", "林第一次尝试时发生了什么？"],
          ["She didn't reach the top.", "她没能到达山顶。"],
          [
            ["She fell off her bike.", "她从车上摔了下来。"],
            ["She got to the top slowly.", "她慢慢地到了山顶。"],
          ],
          ['"The first time I tried, I only got halfway."', "“第一次尝试时，我只骑到了一半。”"],
        ],
        [
          ["How did Lin get ready for her second try?", "林怎样为第二次尝试做准备？"],
          ["She cycled more often.", "她骑车更多了。"],
          [
            ["She bought a new bike.", "她买了一辆新车。"],
            ["She took the bus to school.", "她坐公交车上学。"],
          ],
          [
            '"She cycled to school every day instead of taking the bus, and at weekends she went on long rides."',
            "“她每天骑车上学，不再坐公交，周末还骑很远的路。”",
          ],
        ],
        [
          ["What did her uncle do?", "她叔叔做了什么？"],
          ["He gave her useful advice.", "他给了她有用的建议。"],
          [
            ["He told her to eat more sweets.", "他让她多吃糖。"],
            ["He made a plan for her.", "他为她做了计划。"],
          ],
          [
            '"He showed her how to breathe and when to change gear." Lin made the plan herself.',
            "“他教她怎样呼吸、什么时候换挡。”计划是林自己制订的。",
          ],
        ],
        [
          ["What was the weather like on the second day?", "第二次那天天气怎么样？"],
          ["Cold and windy.", "又冷风又大。"],
          [
            ["Warm and sunny.", "温暖晴朗。"],
            ["Rainy.", "下雨。"],
          ],
          ['"It was a cold, windy morning."', "“那是一个寒冷、刮风的早晨。”"],
        ],
        [
          ["How did Lin feel at the top?", "林到达山顶时有什么感觉？"],
          ["Proud.", "自豪。"],
          [
            ["Tired and sad.", "又累又难过。"],
            ["Worried.", "担心。"],
          ],
          ['"I felt so proud."', "“我感到非常自豪。”"],
        ],
      ],
    }),
    passage({
      id: "key-reading-library-cafe",
      title: ["A New Kind of Library", "一种新式图书馆"],
      names: ["Westbridge", "Sarah"],
      body: `The library in Westbridge was very quiet for many years. Not many people came, and most of them were over sixty. Then, two years ago, the library changed.

Now there is a café on the ground floor, and you can drink coffee while you read. On Tuesday evenings there is a film club, and on Saturday mornings a man from the town teaches young people to play chess. There is also a room with computers where people can learn new skills for free.

The library still has lots of books, of course. But now it also lends other things: games, musical instruments and even tools for the garden. "Why buy something you only need once?" says Sarah Green, who works at the library. "You can borrow it here."

The changes have been very popular. Four times more people visit the library now, and many of them are teenagers. Some older visitors were unhappy at first because the library was noisier. So the library made a quiet room on the top floor, where nobody can talk.

"Everyone can find what they need here," says Sarah. "That's what a library is for."`,
      grammar: facts,
      questions: [
        [
          ["Who usually went to the library before the changes?", "改变之前通常是谁去图书馆？"],
          ["Mostly older people.", "大多是老年人。"],
          [
            ["Mostly teenagers.", "大多是青少年。"],
            ["People who wanted coffee.", "想喝咖啡的人。"],
          ],
          ['"Not many people came, and most of them were over sixty."', "“去的人不多，大部分都在六十岁以上。”"],
        ],
        [
          ["What can young people do on Saturday mornings?", "年轻人星期六上午可以做什么？"],
          ["Learn to play a game.", "学一种棋类游戏。"],
          [
            ["Watch a film.", "看电影。"],
            ["Learn to play an instrument.", "学一种乐器。"],
          ],
          [
            '"On Saturday mornings a man from the town teaches young people to play chess." The film club is on Tuesdays.',
            "“星期六上午镇上一位男士教年轻人下国际象棋。”电影俱乐部在星期二。",
          ],
        ],
        [
          ["Why does the library lend tools?", "图书馆为什么出借工具？"],
          ["So that people don't buy things they rarely use.", "这样人们就不用买很少用的东西。"],
          [
            ["Because it has no more space for books.", "因为没有地方放书了。"],
            ["Because it wants to sell them later.", "因为以后要把它们卖掉。"],
          ],
          ['"Why buy something you only need once? ... You can borrow it here."', "“只用一次的东西何必去买？……在这里借就行了。”"],
        ],
        [
          ["Why were some older visitors unhappy?", "为什么有些年长的读者不高兴？"],
          ["The library was not as quiet as before.", "图书馆不像以前那么安静了。"],
          [
            ["The café was too expensive.", "咖啡馆太贵了。"],
            ["There were fewer books.", "书变少了。"],
          ],
          [
            '"Some older visitors were unhappy at first because the library was noisier."',
            "“一些年长的读者起初不高兴，因为图书馆变吵了。”",
          ],
        ],
        [
          ["What is the text mainly about?", "这篇文章主要讲什么？"],
          ["How a library changed for its visitors.", "一家图书馆如何为读者做出改变。"],
          [
            ["Why people stopped reading books.", "人们为什么不再读书。"],
            ["How to open a café in a library.", "怎样在图书馆开咖啡馆。"],
          ],
          [
            "The text tells what the library added and how more people came, so it is about how the library changed.",
            "文章讲图书馆增加了什么、来的人如何变多，所以主题是这家图书馆的变化。",
          ],
        ],
      ],
    }),
    passage({
      id: "key-reading-penguin-volunteer",
      title: ["A Summer with Penguins", "和企鹅一起的夏天"],
      names: ["Jack"],
      body: `Jack is eighteen, and last summer he worked as a volunteer at a centre that looks after sea birds. Most of the birds there are penguins.

"Some of the penguins come to us because they are ill," Jack explains. "Others have got oil on their feathers from ships, so they can't swim or keep warm. We wash them carefully with warm water. It can take an hour to wash one bird."

Jack started work at seven every morning. First he cleaned the pools, and then he helped to feed the birds. "They eat a lot of fish," he says. "The smell was terrible at first, but after a week I didn't notice it."

The best day, he says, was when the centre took ten penguins back to the beach. "We opened the boxes, and they walked straight into the sea. Everyone was cheering. Some of the workers were crying."

The work wasn't easy, and the volunteers didn't get any money. But Jack says it was the best summer of his life. Next year he wants to study animal science at university.`,
      grammar: reasons,
      questions: [
        [
          ["Why do some penguins need help?", "为什么有些企鹅需要帮助？"],
          ["They have oil on their feathers.", "它们的羽毛上沾了油。"],
          [
            ["They can't find any fish.", "它们找不到鱼。"],
            ["They are too old to swim.", "它们太老了游不动。"],
          ],
          [
            '"Others have got oil on their feathers from ships, so they can\'t swim or keep warm."',
            "“还有些企鹅羽毛上沾了船上漏出的油，所以不能游泳，也不能保暖。”",
          ],
        ],
        [
          ["What was Jack's first job every morning?", "杰克每天早上的第一项工作是什么？"],
          ["Cleaning the pools.", "清洗水池。"],
          [
            ["Feeding the birds.", "喂鸟。"],
            ["Washing the penguins.", "给企鹅洗澡。"],
          ],
          ['"First he cleaned the pools, and then he helped to feed the birds."', "“他先清洗水池，然后帮忙喂鸟。”"],
        ],
        [
          ["What does Jack say about the smell?", "杰克是怎么说那股气味的？"],
          ["He got used to it.", "他慢慢习惯了。"],
          [
            ["He never liked it.", "他一直不喜欢。"],
            ["It made him ill.", "它让他生病了。"],
          ],
          ['"The smell was terrible at first, but after a week I didn\'t notice it."', "“一开始气味很难闻，但一周后我就注意不到了。”"],
        ],
        [
          ["What happened on Jack's best day?", "杰克最开心的那天发生了什么？"],
          ["Some penguins went back to the sea.", "一些企鹅回到了大海。"],
          [
            ["He washed ten penguins.", "他给十只企鹅洗了澡。"],
            ["He got his first pay.", "他拿到了第一份工资。"],
          ],
          [
            '"The centre took ten penguins back to the beach ... they walked straight into the sea."',
            "“中心把十只企鹅送回海滩……它们径直走进了大海。”",
          ],
        ],
        [
          ["What does Jack want to do next?", "杰克接下来想做什么？"],
          ["Go to university.", "上大学。"],
          [
            ["Work at the centre again.", "再去中心工作。"],
            ["Get a job on a ship.", "在船上找份工作。"],
          ],
          ['"Next year he wants to study animal science at university."', "“明年他想去大学学习动物科学。”"],
        ],
      ],
    }),
  ],
};
