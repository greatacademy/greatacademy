// The reading unit of the A2 theme Sports and Games: matches, races, rules and players, with adverbs and could.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-sports",
  "a2-words-competition",
  "a2-words-movement",
  "a2-words-games",
  "a2-words-adverbs",
  "adverbs-of-manner",
  "could-for-past-ability",
]);

/** readingSports is the reading unit of the theme Sports and Games. */
export const readingSports: ReadingUnitDef = {
  id: "a2-reading-sports",
  title: t("Sports and Games", "运动和游戏"),
  passages: [
    passage({
      id: "a2-sports-the-ping-pong-champion",
      title: ["The Ping-Pong Champion", "乒乓球冠军"],
      body: `Wang Fang is fourteen years old, and she is the ping-pong champion of her city. She started to play when she was six. At first she couldn't hit the ball over the table, but she practiced every day after school.

Now she practices for three hours a day, six days a week. Her coach, Mr. Liu, says she plays very fast and very carefully. "She can see where the ball will go before it gets there," he says.

Last month Wang Fang played in the city final against a girl of seventeen. The other player was taller and stronger, and she won the first two games easily. But Wang Fang didn't stop. She played more slowly and carefully, and she won the next three games. The fans cheered loudly.

After the match she held her medal and smiled. "I was worried after the first two games," she said. "But my coach always says: play the ball, not the player."

Now Wang Fang has a new dream: to play for China one day.`,
      grammar: ["adverbs-of-manner", "could-for-past-ability"],
      names: ["Wang", "Fang", "Mr", "Liu", "China"],
      questions: [
        [
          ["How old was Wang Fang when she started to play?", "王芳几岁开始打乒乓球？"],
          ["Six", "六岁"],
          [
            ["Fourteen", "十四岁"],
            ["Seventeen", "十七岁"],
          ],
          ['The passage says: "She started to play when she was six."', "她六岁开始打球；十四岁是她现在的年龄，十七岁是决赛对手的年龄。"],
        ],
        [
          ["How did Wang Fang win the final?", "王芳是怎样赢得决赛的？"],
          ["She played more slowly and carefully", "她打得更慢、更仔细"],
          [
            ["She was taller and stronger", "她更高更壮"],
            ["The other girl was ill", "另一个女孩生病了"],
          ],
          [
            'The passage says: "She played more slowly and carefully, and she won the next three games."',
            "输掉前两局后，她打得更慢、更仔细，赢了后三局。更高更壮的是对手。",
          ],
        ],
        [
          ["What is Wang Fang's new dream?", "王芳的新梦想是什么？"],
          ["To play for China", "代表中国打球"],
          [
            ["To be a coach", "当教练"],
            ["To win the city final", "赢得市决赛"],
          ],
          [
            'The last sentence says: "Now Wang Fang has a new dream: to play for China one day."',
            "她已经赢了市决赛，新的梦想是有一天代表中国打球。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-a-race-in-the-rain",
      title: ["A Race in the Rain", "雨中赛跑"],
      body: `Last Saturday our school had its big race: two times around the park. It rained all morning, and the paths were wet and dangerous.

Two hundred students ran. At the start everyone ran fast, but after ten minutes many people were tired. My friend Ali was near the front. He was running easily, and he looked strong.

Then, near the lake, Ali slipped on the wet ground and fell. He hurt his knee, and many students went past him. I stopped and helped him up. "Go on," he said. "You can still win!" But I didn't want to leave him. We walked and ran slowly together to the end.

We came last. But when we arrived, all the other students were waiting for us, and they cheered loudly. Our teacher gave us a prize for helping a friend.

I didn't win the race, but that prize is the one I remember.`,
      grammar: ["adverbs-of-manner", "past-continuous"],
      names: ["Ali"],
      questions: [
        [
          ["What was the weather like on the day of the race?", "赛跑那天天气怎么样？"],
          ["It rained all morning", "下了一上午雨"],
          [
            ["It was hot and sunny", "又热又晴"],
            ["It snowed", "下雪了"],
          ],
          ['The passage says: "It rained all morning, and the paths were wet and dangerous."', "那天下了一上午雨，路又湿又危险。"],
        ],
        [
          ["What happened to Ali?", "阿里怎么了？"],
          ["He slipped and hurt his knee", "他滑倒伤了膝盖"],
          [
            ["He won the race", "他赢了比赛"],
            ["He got lost in the park", "他在公园里迷路了"],
          ],
          ['The passage says: "Ali slipped on the wet ground and fell. He hurt his knee."', "阿里在湿地上滑倒，伤了膝盖。"],
        ],
        [
          ["Why did the writer get a prize?", "作者为什么得了奖？"],
          ["For helping a friend", "因为帮助了朋友"],
          [
            ["For coming first", "因为得了第一"],
            ["For running in the rain", "因为冒雨跑步"],
          ],
          ['The passage says: "Our teacher gave us a prize for helping a friend."', "他们得了最后一名，但老师因为作者帮助朋友而给了奖。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-why-fans-cheer",
      title: ["Why Fans Cheer", "球迷为什么欢呼"],
      body: `Every weekend millions of people go to watch sports. They sing, shout, cheer and sometimes cry. Why do fans care so much?

One reason is that sports are interesting. In a match anything can happen. A team can lose for eighty minutes and then win in the last two. No one knows the end.

Another reason is that fans feel like part of a group. When you wear the colors of your team and sing with hundreds of other fans, you are not alone. You are part of something big. Many fans follow the same team all their lives, like their parents and grandparents before them.

Fans also think that their cheering helps, and they may be right! Players often say that loud fans make them play harder, and teams win more often at home than in other cities.

But the life of a fan is not always fun. When your team loses, you feel terrible. But the next week you hope again. That is what fans do.`,
      grammar: ["comparatives-and-superlatives"],
      questions: [
        [
          ["What is one reason that sports are interesting?", "运动有趣的一个原因是什么？"],
          ["Anything can happen in a match", "比赛中什么都可能发生"],
          [
            ["The best team always wins", "最好的球队总是赢"],
            ["Matches are short", "比赛时间很短"],
          ],
          [
            'The passage says: "In a match anything can happen... No one knows the end."',
            "一支球队可能输了八十分钟，却在最后两分钟赢了，没人知道结局。",
          ],
        ],
        [
          ["How do fans feel when they sing with other fans?", "和其他球迷一起唱歌时，球迷有什么感觉？"],
          ["Part of something big", "自己是一个大集体的一部分"],
          [
            ["Lonely", "孤独"],
            ["Bored", "无聊"],
          ],
          [
            'The passage says: "you are not alone. You are part of something big."',
            "和几百个球迷一起唱歌时，你不是一个人，而是一个大集体的一部分。",
          ],
        ],
        [
          ["What do players say about loud fans?", "球员们怎么说大声的球迷？"],
          ["They make them play harder", "让他们打得更卖力"],
          [
            ["They make them tired", "让他们很累"],
            ["They make them play badly", "让他们打得很差"],
          ],
          ['The passage says: "Players often say that loud fans make them play harder."', "球员们常说，大声的球迷让他们打得更卖力。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-our-teams-last-match",
      title: ["Our Team's Last Match", "我们队的最后一场比赛"],
      body: `On Friday our school football team played its last match of the year against Hill Park School. It was the final, and the whole school came to watch.

Hill Park were the champions last year, and they were very good. After ten minutes they scored the first goal. Their players were faster than ours, and they kicked the ball very well. At half time the score was two to zero.

In the break our coach, Ms. Lopez, talked to us quietly. "You're playing too fast," she said. "Slow down, hold the ball and work together."

In the second half we played much better. Sam scored with his head, and then Mia scored from far out. Two to two! The fans cheered and shouted. With one minute to go, the ball came to me. I kicked it hard, and it hit the side of the goal and went in!

We won three to two. For a moment I couldn't speak. It was the best moment of my life.`,
      grammar: ["adverbs-of-manner", "could-for-past-ability", "comparatives-and-superlatives"],
      names: ["Hill", "Park", "Ms", "Lopez", "Sam", "Mia"],
      questions: [
        [
          ["What was the score at half time?", "半场时比分是多少？"],
          ["Two to zero for Hill Park", "希尔帕克学校二比零领先"],
          [
            ["Two to two", "二比二"],
            ["Three to two", "三比二"],
          ],
          [
            'The passage says: "At half time the score was two to zero."',
            "上半场结束时希尔帕克学校二比零领先；二比二和三比二是下半场的比分。",
          ],
        ],
        [
          ["What did the coach tell the players?", "教练对队员们说了什么？"],
          ["Slow down, hold the ball and work together", "放慢速度、控住球、互相配合"],
          [
            ["Play faster and kick harder", "踢得更快更用力"],
            ["Stop and go home", "别踢了，回家吧"],
          ],
          ['Ms. Lopez says: "Slow down, hold the ball and work together."', "洛佩斯老师说他们踢得太快了，要放慢、控球、配合。"],
        ],
        [
          ["Who scored the last goal?", "谁进了最后一个球？"],
          ["The writer", "作者"],
          [
            ["Sam", "萨姆"],
            ["Mia", "米娅"],
          ],
          [
            'The writer says: "the ball came to me. I kicked it hard, and it hit the side of the goal and went in!"',
            "萨姆和米娅各进一球，最后一个球是作者踢进的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-rules-of-a-new-game",
      title: ["The Rules of a New Game", "一个新游戏的规则"],
      body: `Last month our class made a new board game. We call it Island Run. Here are the rules.

You need the board, one dice and a small toy animal for each player. Two to four people can play, alone or with a partner.

Every player starts on the beach. Throw the dice and move your animal. If you stop on a blue square, you must answer a question about English. If your answer is right, you can throw again. If it is wrong, you lose your next turn.

There are three levels on the board: the beach, the forest and the mountain. To go up a level, you have to answer a difficult question. The first player who arrives at the mountain wins.

There is one more rule: no cheating! If you cheat, you must go back to the beach.

We played it last Friday. It was fair, it was fun, and we learned a lot of words. Our teacher says we can play it every Friday afternoon.`,
      grammar: ["have-to", "should-and-must", "imperatives"],
      names: ["Island", "Run"],
      questions: [
        [
          ["How many people can play the game?", "这个游戏可以几个人玩？"],
          ["Two to four", "二到四人"],
          [
            ["Only one", "只能一个人"],
            ["Six or more", "六个人或更多"],
          ],
          [
            'The rules say: "Two to four people can play, alone or with a partner."',
            "规则说二到四人可以玩，可以单独玩，也可以和搭档一起。",
          ],
        ],
        [
          ["What happens if your answer is wrong?", "答错了会怎样？"],
          ["You lose your next turn", "下一轮停一次"],
          [
            ["You go back to the beach", "回到海滩"],
            ["You throw the dice again", "再掷一次骰子"],
          ],
          ['The rules say: "If it is wrong, you lose your next turn."', "答对可以再掷一次；答错就失去下一轮。回到海滩是作弊的惩罚。"],
        ],
        [
          ["What happens if you cheat?", "作弊会怎样？"],
          ["You must go back to the beach", "必须回到海滩"],
          [
            ["You win the game", "赢得游戏"],
            ["Nothing happens", "什么也不会发生"],
          ],
          ['The rules say: "If you cheat, you must go back to the beach."', "规则说作弊的人必须回到起点海滩。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-skating-on-the-lake",
      title: ["Skating on the Lake", "在湖上滑冰"],
      body: `When I was a child, the winters in my village were very cold. In January the lake froze, and the ice was hard and strong. Every afternoon after school, all the children went skating.

Grandpa taught me to skate when I was five. At first I couldn't stand on the ice. I fell again and again, and I cried. Grandpa held my hands and pulled me slowly across the lake. "Look up, not down," he said. "And don't be afraid to fall."

By the end of that winter I could skate easily. By the next winter I could skate faster than my older brother. We played games on the ice and skated until it was dark.

Now I live in a big city, and the winters are warmer. The lake near my apartment doesn't freeze, and children skate in a big building in the city center. It's safer, but it's not the same. I still remember the cold air, the white hills and Grandpa holding my hands.`,
      grammar: ["could-for-past-ability", "adverbs-of-manner"],
      questions: [
        [
          ["Who taught the writer to skate?", "谁教作者滑冰？"],
          ["Grandpa", "爷爷"],
          [
            ["An older brother", "哥哥"],
            ["A teacher at school", "学校的老师"],
          ],
          ['The passage says: "Grandpa taught me to skate when I was five."', "作者五岁时爷爷教会了她滑冰；哥哥后来被她超过了。"],
        ],
        [
          ["What did Grandpa tell the writer?", "爷爷对作者说了什么？"],
          ["Look up, not down", "往上看，别往下看"],
          [
            ["Skate faster", "滑快点"],
            ["Never fall", "永远别摔倒"],
          ],
          ['Grandpa says: "Look up, not down. And don\'t be afraid to fall."', "爷爷让作者往上看，不要怕摔倒。"],
        ],
        [
          ["Why don't children skate on the lake near the writer's apartment?", "为什么孩子们不在作者公寓附近的湖上滑冰？"],
          ["It doesn't freeze", "湖面不结冰"],
          [
            ["It is dangerous", "那里很危险"],
            ["It is too far", "那里太远了"],
          ],
          ['The passage says: "The lake near my apartment doesn\'t freeze."', "城市的冬天更暖和，湖不结冰，孩子们在大楼里滑冰。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-a-medal-for-the-slowest-runner",
      title: ["A Medal for the Slowest Runner", "给跑得最慢的人的奖牌"],
      body: `Every year our town has a race for children. Last year a boy called Toby joined it. Toby is ten, and he has a problem with his legs. He can walk and run, but slowly.

The race was two times around the park. When it started, the other children ran quickly, and soon Toby was alone at the back. His legs hurt, but he didn't stop.

After twenty minutes all the other children finished, and people started to leave. Then someone shouted, "Look! He's still running!" Everyone turned. Toby was coming slowly around the lake, with a red face.

The people came back. They stood along the path and cheered for him. Some of the other children ran the last part of the race with him. When Toby finished, the crowd shouted his name.

The race leader gave Toby a medal, the same as the winner. "You didn't run the fastest," she said, "but you didn't stop, and that is the most important thing."`,
      grammar: ["adverbs-of-manner", "past-continuous"],
      names: ["Toby"],
      questions: [
        [
          ["Why does Toby run slowly?", "托比为什么跑得慢？"],
          ["He has a problem with his legs", "他的腿有毛病"],
          [
            ["He is very young", "他年纪很小"],
            ["He didn't practice", "他没有练习"],
          ],
          ['The passage says: "he has a problem with his legs. He can walk and run, but slowly."', "托比的腿有问题，能走能跑，但很慢。"],
        ],
        [
          ["Why did the people come back?", "人们为什么又回来了？"],
          ["Someone saw that Toby was still running", "有人看到托比还在跑"],
          [
            ["They wanted their medals", "他们想要奖牌"],
            ["It started to rain", "开始下雨了"],
          ],
          ["The passage says: \"someone shouted, 'Look! He's still running!'\"", "有人喊托比还在跑，人们就回来为他加油。"],
        ],
        [
          ["What did Toby get?", "托比得到了什么？"],
          ["A medal, the same as the winner", "一枚和冠军一样的奖牌"],
          [
            ["A smaller prize", "一个小一点的奖品"],
            ["Nothing", "什么也没有"],
          ],
          [
            'The passage says: "The race leader gave Toby a medal, the same as the winner."',
            "比赛负责人给了托比一枚和冠军一样的奖牌，因为他坚持跑完了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-coachs-advice",
      title: ["The Coach's Advice", "教练的建议"],
      body: `Hi team,

Next Saturday we have the most important race of the year. Here is my advice for the week.

1. Sleep well. Go to bed early every night this week, not only on Friday.

2. Eat well. Have a good breakfast on Saturday morning, but not too much. Don't eat anything new on the day of the race.

3. Practice, but not too hard. On Monday, Tuesday and Wednesday we will practice for two hours. On Thursday and Friday we will run slowly, and only for an hour. You have to be fresh, not tired.

4. Think about yourself, not the others. Run your own race, and don't look at the players next to you.

5. Have fun! You can't win every race, but you can try your hardest.

Last year some of you couldn't finish the long race. This year I know you can. You are stronger and faster than ever.

See you on Saturday at seven o'clock at the park gate.

Coach Anna`,
      grammar: ["have-to", "imperatives", "could-for-past-ability"],
      names: ["Anna"],
      questions: [
        [
          ["When should the players go to bed early?", "队员们应该什么时候早睡？"],
          ["Every night this week", "这周的每个晚上"],
          [
            ["Only on Friday", "只在星期五"],
            ["Only on Saturday", "只在星期六"],
          ],
          ['The coach writes: "Go to bed early every night this week, not only on Friday."', "教练说这周每晚都要早睡，不只是星期五。"],
        ],
        [
          ["Why will they run slowly on Thursday and Friday?", "为什么星期四和星期五要慢跑？"],
          ["So they are fresh, not tired", "让他们精力充沛而不累"],
          [
            ["Because the coach is busy", "因为教练很忙"],
            ["Because it will rain", "因为会下雨"],
          ],
          ['The coach writes: "You have to be fresh, not tired."', "赛前两天减少训练，是为了比赛时精力充沛。"],
        ],
        [
          ["What happened last year?", "去年发生了什么？"],
          ["Some players couldn't finish the long race", "一些队员没能跑完长距离比赛"],
          [
            ["The team won every race", "队伍赢了每一场比赛"],
            ["The coach was ill", "教练病了"],
          ],
          ['The coach writes: "Last year some of you couldn\'t finish the long race."', "couldn't 表示过去没能做到：去年有些队员没跑完。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-learning-to-swim",
      title: ["Learning to Swim", "学游泳"],
      body: `When Anna was nine, she still could not swim. Most of her friends could, so she felt embarrassed. At the pool, she always stayed in the part where the water was not deep, and she never put her face in the water.

One summer, her mom found a swimming class at the sports center. The teacher was a young man called Mr. Hill. On the first day, he did not ask anyone to swim. Instead, he asked them to hold the side of the pool and blow into the water. "Make lots of noise," he said. Anna laughed. It was easy.

Every lesson, they learned one new skill. First, they learned to put their faces in the water. Then they learned to lie on top of the water with their arms open. After that, they learned to kick their legs.

After four weeks, the class had a small test. Each child had to swim from one side of the pool to the other. Anna was nervous. Her arms felt heavy, and she drank some water by mistake. But she did not stop. When she touched the other side, everyone cheered.

Now Anna is eleven, and she swims twice a week. "The hardest part was not the swimming," she says. "It was starting to try."`,
      names: ["Anna", "Hill"],
      questions: [
        [
          ["How did Anna feel because she could not swim?", "安娜因为不会游泳有什么感受？"],
          ["Embarrassed", "难为情"],
          [
            ["Excited", "兴奋"],
            ["Angry", "生气"],
          ],
          ['"Most of her friends could, so she felt embarrassed."', "她的大多数朋友都会游泳，所以她觉得难为情。"],
        ],
        [
          ["What did Mr. Hill ask the children to do on the first day?", "第一天希尔老师让孩子们做什么？"],
          ["Hold the side of the pool and blow into the water", "扶着泳池边往水里吹气"],
          [
            ["Swim from one side of the pool to the other", "从泳池一边游到另一边"],
            ["Jump into the deep part of the pool", "跳进泳池的深水区"],
          ],
          ['"He asked them to hold the side of the pool and blow into the water."', "他让他们扶着泳池边往水里吹气。"],
        ],
        [
          ["What happened during the test?", "测试时发生了什么？"],
          ["Anna drank some water but kept swimming to the other side", "安娜呛了些水，但坚持游到了对面"],
          [
            ["Anna stopped in the middle and held the side", "安娜游到一半停下来扶住池边"],
            ["Mr. Hill had to help Anna finish", "希尔老师不得不帮安娜游完"],
          ],
          [
            '"She drank some water by mistake. But she did not stop. When she touched the other side, everyone cheered."',
            "她不小心喝了些水，但没有停下来。她碰到对面时，大家都欢呼起来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-our-school-sports-day",
      title: ["Our School Sports Day", "我们学校的运动会"],
      body: `Every October, our school has a sports day. Every class sits together on the grass around the field, with a flag and lots of snacks.

There are many different races. The fastest students run the 100 meters, and the strongest ones run the 1,500 meters. There is also the long jump and the high jump. Students who do not want to run can still help. Some carry water to the children who run, and some write short news reports for the school radio.

This year, my class had a problem. Our fastest boy, Liu Yang, hurt his foot two days before sports day. Nobody else wanted to run the 800 meters in his place. In the end, our class teacher asked me. I am not fast, but I said yes.

I was last for most of the race. But my whole class stood up and shouted my name. In the last hundred meters, I passed two boys. I finished sixth out of eight. I was so tired that I lay down on the grass.

Our class did not win the most points that day. But we won the rope game, where two classes pull a long rope against each other. Everyone pulled together, and Liu Yang shouted louder than anyone.`,
      names: ["Liu", "Yang"],
      questions: [
        [
          ["How can students help if they do not want to run?", "不想跑步的学生可以怎样帮忙？"],
          ["They can carry water or write news reports", "他们可以送水或写新闻稿"],
          [
            ["They can sell snacks to other classes", "他们可以卖零食给别的班"],
            ["They can choose the winners", "他们可以评选获胜者"],
          ],
          [
            '"Some carry water to the children who run, and some write short news reports for the school radio."',
            "有的给运动员送水，有的给学校广播站写简短的新闻稿。",
          ],
        ],
        [
          ["Why did the writer run the 800 meters?", "作者为什么去跑八百米？"],
          ["Liu Yang hurt his foot and nobody else wanted to run", "刘洋脚受伤了，又没人愿意跑"],
          [
            ["The writer was the fastest runner in the class", "作者是班上跑得最快的"],
            ["The writer wanted to win a prize", "作者想赢奖品"],
          ],
          [
            '"Our fastest boy, Liu Yang, hurt his foot ... Nobody else wanted to run the 800 meters in his place."',
            "我们最好的运动员刘洋脚受伤了……没有别人愿意替他跑八百米。",
          ],
        ],
        [
          ["What did the class win?", "这个班赢了什么？"],
          ["The rope game", "拔河比赛"],
          [
            ["The most points of the day", "当天的总分第一"],
            ["The 800-meter race", "八百米赛跑"],
          ],
          ['"Our class did not win the most points that day. But we won the rope game."', "那天我们班总分不是最多，但我们赢了拔河。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-jogging-with-mom",
      title: ["Jogging with Mom", "和妈妈一起慢跑"],
      body: `Last spring, my mom went to the doctor for a check. The doctor told her she needed more exercise. That evening, she bought a pair of running shoes. "I am going to start jogging," she said. "Do you want to come with me?"

I said yes, but I did not know how hard it would be. On our first evening, we tried to jog around the park. It is only one kilometer, but we had to stop and walk three times. My legs hurt, and my face was red. Mom laughed. "We are not very fit, are we?"

We made a plan. Three evenings a week, we jogged a little and walked a little. Every week, we jogged a bit more and walked a bit less. We also talked a lot while we ran. I told her about my friends and school, and she told me stories about when she was a girl.

After two months, we could run five kilometers without stopping. So we joined a race in our city. There were thousands of people, and some of them wore funny costumes. We did not run fast, but we finished together, holding hands.

Now jogging is our special time. Mom feels healthier, and we talk more than ever.`,
      questions: [
        [
          ["Why did Mom start jogging?", "妈妈为什么开始慢跑？"],
          ["The doctor said she needed more exercise", "医生说她需要多运动"],
          [
            ["She wanted to win a race", "她想在比赛中获胜"],
            ["Her friends asked her to join a club", "朋友们邀请她加入俱乐部"],
          ],
          ['"The doctor told her she needed more exercise."', "医生告诉她需要多运动。"],
        ],
        [
          ["What happened on their first evening?", "第一天晚上发生了什么？"],
          ["They had to stop and walk three times in one kilometer", "一公里里他们停下来走了三次"],
          [
            ["They ran five kilometers without stopping", "他们不停地跑了五公里"],
            ["They got lost in the park", "他们在公园里迷了路"],
          ],
          ['"It is only one kilometer, but we had to stop and walk three times."', "只有一公里，可我们不得不停下来走了三次。"],
        ],
        [
          ["How did they get better?", "他们是怎样进步的？"],
          ["Each week they jogged a bit more and walked a bit less", "每周多跑一点，少走一点"],
          [
            ["They jogged every morning for two hours", "他们每天早上跑两个小时"],
            ["A coach taught them how to run", "一位教练教他们跑步"],
          ],
          ['"Every week, we jogged a bit more and walked a bit less."', "每周我们都多跑一点，少走一点。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-first-olympic-games",
      title: ["The First Olympic Games", "最早的奥运会"],
      body: `The Olympic Games are the biggest sports event in the world. But they started a very long time ago, in a small place in Greece called Olympia.

The first Olympic Games that we know about happened almost three thousand years ago. At first, there was only one event: a short race of about two hundred meters. Later, there were more sports, like longer races, jumping, throwing and fighting.

Only men could take part. The winners did not get gold medals. Instead, they got a ring of leaves to wear on their heads. But they became famous, and their home cities often gave them money and gifts.

The games happened every four years for more than a thousand years. Then they stopped.

Many centuries later, a man from France wanted to bring the games back. His name was Pierre de Coubertin. In 1896, the first modern Olympic Games took place in Athens, in Greece. Only about two hundred and forty athletes from fourteen countries took part.

Today, more than ten thousand athletes come from over two hundred countries. Women compete too. But the idea is still the same. People from different places meet in peace and do their best.`,
      names: ["Greece", "Olympia", "Pierre", "de", "Coubertin", "Athens"],
      questions: [
        [
          ["What was the only event at the first Olympic Games?", "最早的奥运会只有什么项目？"],
          ["A short race", "一场短跑"],
          [
            ["A fight", "一场格斗"],
            ["A long jump", "跳远"],
          ],
          ['"At first, there was only one event: a short race of about two hundred meters."', "起初只有一个项目：约两百米的短跑。"],
        ],
        [
          ["What did the winners get in the old games?", "古代奥运会的获胜者得到什么？"],
          ["A ring of leaves to wear on their heads", "戴在头上的叶子环"],
          [
            ["A gold medal", "一枚金牌"],
            ["A house in Olympia", "奥林匹亚的一所房子"],
          ],
          [
            '"The winners did not get gold medals. Instead, they got a ring of leaves to wear on their heads."',
            "获胜者得到的不是金牌，而是戴在头上的叶子环。",
          ],
        ],
        [
          ["Where were the first modern Olympic Games?", "第一届现代奥运会在哪里举行？"],
          ["In Athens, in Greece", "在希腊雅典"],
          [
            ["In Olympia, in France", "在法国奥林匹亚"],
            ["In Paris, in France", "在法国巴黎"],
          ],
          ['"In 1896, the first modern Olympic Games took place in Athens, in Greece."', "1896年，第一届现代奥运会在希腊雅典举行。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-before-you-start-to-run",
      title: ["Before You Start to Run", "跑步之前"],
      body: `Before a race or a game, good athletes never just start running fast. First, they warm up. Many young people forget about this, or they think it is boring. But it is very important.

Your muscles are the parts of your body that help you move. When you are sitting still, they are cool and not ready for hard work. If you suddenly run fast or jump high, you can hurt them. A warm muscle is softer and stronger, and it is less likely to get hurt.

A good warm up takes about ten minutes. Start slowly. Walk fast or jog for three or four minutes. Your heart will beat faster, and more blood will go to your muscles. Then move your arms, legs and body in big circles. Kick your legs forward and back. Finally, do some short, quick runs to get ready for the real thing.

After the game, do not just sit down. Walk slowly for a few minutes and let your heart become slower. This helps your body to rest.

Coach Liu trains a school football team. "In my team, nobody plays before they warm up," he says. "Since we started doing it every time, very few of my players have been hurt."`,
      names: ["Liu"],
      glossed: ["muscles", "muscle"],
      questions: [
        [
          ["Why can you hurt your muscles if you start too fast?", "为什么一开始就跑得太快会伤到肌肉？"],
          ["They are cool and not ready for hard work", "它们还是凉的，没准备好做剧烈运动"],
          [
            ["They are too warm and too soft", "它们太热太软了"],
            ["They have too much blood in them", "它们里面的血太多"],
          ],
          ['"When you are sitting still, they are cool and not ready for hard work."', "你坐着不动时，肌肉是凉的，还没准备好做剧烈运动。"],
        ],
        [
          ["How long does a good warm up take?", "好的热身需要多长时间？"],
          ["About ten minutes", "大约十分钟"],
          [
            ["About one minute", "大约一分钟"],
            ["About half an hour", "大约半小时"],
          ],
          ['"A good warm up takes about ten minutes."', "好的热身大约需要十分钟。"],
        ],
        [
          ["What has happened since Coach Liu's team started to warm up every time?", "刘教练的球队坚持每次热身以后，有什么变化？"],
          ["Very few players have been hurt", "很少有球员受伤"],
          [
            ["The team has won every game", "球队每场都赢了"],
            ["The players run more slowly", "球员跑得更慢了"],
          ],
          ['"Since we started doing it every time, very few of my players have been hurt."', "自从我们每次都热身，我的球员很少受伤了。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-climbing-wall",
      title: ["The Climbing Wall", "攀岩墙"],
      body: `Our new sports center has a climbing wall. It is twelve meters high and covered in plastic rocks of many colors. When I first saw it, I thought, "No way. That is too high for me."

My friend Ella asked me to try it with her. Before we started, a coach gave us special shoes and helped us put on a belt with a rope. "If you fall, the rope will hold you," she said. "You are safe."

The first few meters were easy. But after five meters, the rocks became smaller, and there were not many of them. I looked down, and my legs began to shake.

"Don't look down!" Ella shouted. "Look for the next rock." The coach told me to use my legs, not just my arms. "Your legs are stronger," she said.

I took a deep breath and moved up slowly, one rock at a time. My arms hurt, and my hands were wet. But finally I touched the top! Then the coach let the rope down slowly, and I came back to the ground.

Now I go climbing with Ella every Saturday. I am still a bit afraid of high places, but I am learning to be brave.`,
      names: ["Ella"],
      questions: [
        [
          ["What did the coach say about the rope?", "教练对绳子说了什么？"],
          ["It will hold you if you fall", "如果你掉下来，它会拉住你"],
          [
            ["It will pull you to the top", "它会把你拉到顶上"],
            ["It is only for children", "它只给孩子用"],
          ],
          ['"If you fall, the rope will hold you," she said. "You are safe."', '她说："如果你掉下来，绳子会拉住你，你很安全。"'],
        ],
        [
          ["When did the legs of the writer begin to shake?", "作者的腿什么时候开始发抖？"],
          ["When the writer looked down after five meters", "爬过五米后往下看的时候"],
          [
            ["When the writer touched the top", "碰到顶部的时候"],
            ["When the writer put on the special shoes", "穿上特制鞋子的时候"],
          ],
          [
            '"But after five meters, the rocks became smaller ... I looked down, and my legs began to shake."',
            "但过了五米，岩点变小了……我往下一看，腿就开始发抖。",
          ],
        ],
        [
          ["Why did the coach tell the writer to use the legs?", "教练为什么让作者多用腿？"],
          ["Legs are stronger than arms", "腿比胳膊更有力"],
          [
            ["The arms of the writer were hurt", "作者的胳膊受伤了"],
            ["The rocks were only for feet", "岩点只能用脚踩"],
          ],
          [
            "\"The coach told me to use my legs, not just my arms. 'Your legs are stronger,' she said.\"",
            '教练让我用腿，别只用胳膊，她说："你的腿更有力。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-how-basketball-began",
      title: ["How Basketball Began", "篮球是怎样诞生的"],
      body: `Basketball is one of the most popular sports in the world. But it is not very old. It was invented in 1891 by a teacher called James Naismith.

Naismith taught PE at a college in the United States. The winters there were long and cold, and his students could not play sports outside. His boss asked him to invent a new game that they could play inside, in the gym.

Naismith wanted a game that was not too dangerous. He decided that players could not run with the ball. They had to throw it to each other. To score, they had to throw the ball into a basket high above the floor.

He used two old fruit baskets and put them on the walls at each end of the gym, about three meters high. The baskets still had bottoms, so every time someone scored, a person had to climb up and take the ball out!

The first game was played in December 1891. There were nine players on each team, and the final score was one to zero.

The new game spread quickly, and later people cut holes in the bottom of the baskets. In 1936, basketball became an Olympic sport. Today, millions of people play it all over the world.`,
      names: ["James", "Naismith", "United", "States"],
      questions: [
        [
          ["Why did Naismith invent a new game?", "奈史密斯为什么发明一种新游戏？"],
          ["His students needed a game to play inside in the cold winter", "学生们在寒冷的冬天需要一种室内游戏"],
          [
            ["He wanted to become famous", "他想出名"],
            ["His students did not like football", "他的学生不喜欢足球"],
          ],
          [
            '"The winters there were long and cold, and his students could not play sports outside."',
            "那里冬天又长又冷，学生们没法在户外运动。",
          ],
        ],
        [
          ["What did Naismith use as the first baskets?", "奈史密斯用什么做最早的篮筐？"],
          ["Two old fruit baskets", "两个旧水果篮"],
          [
            ["Two metal rings", "两个金属圈"],
            ["Two boxes from the gym", "体育馆的两个箱子"],
          ],
          [
            '"He used two old fruit baskets and put them on the walls at each end of the gym."',
            "他用了两个旧水果篮，挂在体育馆两头的墙上。",
          ],
        ],
        [
          ["What was the score of the first game?", "第一场比赛的比分是多少？"],
          ["One to zero", "一比零"],
          [
            ["Nine to nine", "九比九"],
            ["Thirty-six to one", "三十六比一"],
          ],
          ['"The final score was one to zero."', "最后的比分是一比零。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-learning-to-ski",
      title: ["Learning to Ski", "学滑雪"],
      body: `Last winter, Zhang Wei went skiing for the first time. His family drove to a ski center in the mountains in the north of China. Skiing has become very popular in China, especially since the Winter Olympics in Beijing in 2022.

First, they got their skis and heavy boots. The boots were very hard, and Zhang Wei could only walk like a robot. His little sister laughed at him.

Then they had a lesson with a teacher called Miss Zhou on a small, almost flat hill. "First, you must learn to stop," she said. She showed them how to put the fronts of their skis close together, like a slice of pizza. "If you go too fast, make a pizza!"

Zhang Wei fell down many times. Once he went straight into the soft snow at the side. But Miss Zhou was patient.

By the afternoon, he could go down the small hill and stop without falling. He felt very proud, although his sister learned even faster than him.

On the last day, they went up a bigger hill in a ski lift. Zhang Wei was scared, but he made it to the bottom. "Next year," he said, "I want to try the big mountain!"`,
      names: ["Zhang", "Wei", "Zhou", "Beijing"],
      questions: [
        [
          ["What did Miss Zhou teach first?", "周老师首先教了什么？"],
          ["How to stop", "怎样停下来"],
          [
            ["How to go very fast", "怎样滑得很快"],
            ["How to use the ski lift", "怎样坐缆车"],
          ],
          ['"First, you must learn to stop," she said.', '她说："首先，你们必须学会停下来。"'],
        ],
        [
          ['What does "make a pizza" mean in the lesson?', "课上“做个披萨”是什么意思？"],
          ["Put the fronts of the skis close together to slow down", "把雪板前端靠拢来减速"],
          [
            ["Stop and eat lunch", "停下来吃午饭"],
            ["Fall down into the soft snow", "摔进软雪里"],
          ],
          [
            "\"She showed them how to put the fronts of their skis close together, like a slice of pizza. 'If you go too fast, make a pizza!'\"",
            "她教他们把雪板前端靠拢，像一块披萨的形状。“滑得太快，就做个披萨！”",
          ],
        ],
        [
          ["What could Zhang Wei do by the afternoon?", "到下午张伟能做到什么？"],
          ["Go down the small hill and stop without falling", "从小坡上滑下来并且不摔倒地停住"],
          [
            ["Go down the big mountain", "从大山上滑下来"],
            ["Ski faster than his sister", "滑得比妹妹快"],
          ],
          [
            '"By the afternoon, he could go down the small hill and stop without falling."',
            "到了下午，他能从小坡上滑下来，并且停住不摔倒。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-paralympic-games",
      title: ["The Paralympic Games", "残奥会"],
      body: `Every four years, a few weeks after the Olympic Games, there is another big sports event in the same city. It is called the Paralympic Games. The athletes in these games have a disability. Some cannot see. Some cannot walk, or they have lost an arm or a leg.

The story of the Paralympics started in England after the Second World War. Many soldiers had come home from the war, and some could not walk any more. A doctor called Ludwig Guttmann believed that sport could help them get strong and feel happy again. In 1948, he started a small sports event at his hospital.

The idea grew quickly. In 1960, the first Paralympic Games took place in Rome, Italy, with about four hundred athletes. Today, more than four thousand take part.

In basketball, players move very fast in special chairs with wheels. In football for athletes who cannot see, the ball makes a noise, so the players can hear where it is. Some athletes who cannot see run with a guide, and the two are joined by a short rope.

The athletes train just as hard as Olympic athletes. Their message to the world is clear: what you can do matters more than what you cannot do.`,
      names: ["Paralympic", "Paralympics", "Ludwig", "Guttmann", "Rome", "Italy"],
      glossed: ["disability"],
      questions: [
        [
          ["When are the Paralympic Games held?", "残奥会什么时候举行？"],
          ["A few weeks after the Olympic Games", "奥运会结束几周后"],
          [
            ["A few weeks before the Olympic Games", "奥运会开始前几周"],
            ["Every two years in England", "每两年在英国"],
          ],
          [
            '"Every four years, a few weeks after the Olympic Games, there is another big sports event in the same city."',
            "每四年，在奥运会结束几周后，同一座城市还会举办另一场大型体育盛会。",
          ],
        ],
        [
          ["Who did Ludwig Guttmann want to help?", "路德维希·古特曼想帮助谁？"],
          ["Soldiers who could not walk after the war", "战后不能走路的士兵"],
          [
            ["Olympic runners", "奥运会赛跑选手"],
            ["Children who could not swim", "不会游泳的孩子"],
          ],
          [
            '"Many soldiers had come home from the war, and some could not walk any more."',
            "许多士兵从战场回家，其中一些人再也不能走路了。",
          ],
        ],
        [
          ["How do football players who cannot see know where the ball is?", "看不见的足球运动员怎样知道球在哪里？"],
          ["The ball makes a noise", "球会发出声音"],
          [
            ["The ball is very big", "球非常大"],
            ["A guide holds the ball", "领跑员拿着球"],
          ],
          [
            '"In football for athletes who cannot see, the ball makes a noise, so the players can hear where it is."',
            "在盲人足球中，球会发出声音，这样运动员就能听出球在哪里。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-world-loves-football",
      title: ["The World Loves Football", "全世界都爱足球"],
      body: `Football is the most popular sport in the world. Huge numbers of people watch it and play it in more than two hundred countries. In America, people call it soccer.

Why do so many people love it? One reason is that it is easy to start. You do not need expensive things. You only need a ball, and even that can be made of old paper or plastic bags. Children play it on streets, beaches and in fields everywhere.

The rules are also simple. Two teams of eleven players try to kick the ball into the goal of the other team. Only one player in each team, the goalkeeper, can touch the ball with their hands.

The modern rules of football were written in England in 1863. But people played games with a ball and their feet much earlier. In China, more than two thousand years ago, people played a game called cuju.

The biggest football event is the World Cup. It takes place every four years, and the first one was in Uruguay in 1930. Brazil has won it more times than any other country: five times.

Football can bring people together. When their country plays, strangers in the street cheer and sing together, even if they speak different languages.`,
      names: ["Uruguay", "Brazil", "cuju"],
      glossed: ["soccer", "goalkeeper"],
      questions: [
        [
          ["What do you need to start playing football?", "开始踢足球需要什么？"],
          ["Only a ball", "只要一个球"],
          [
            ["Expensive shoes and clothes", "昂贵的鞋子和衣服"],
            ["A big stadium", "一个大体育场"],
          ],
          ['"You do not need expensive things. You only need a ball."', "你不需要昂贵的东西，只需要一个球。"],
        ],
        [
          ["Who can touch the ball with their hands?", "谁能用手碰球？"],
          ["Only the goalkeeper", "只有守门员"],
          [
            ["Every player", "每个队员"],
            ["Nobody", "没人能"],
          ],
          [
            '"Only one player in each team, the goalkeeper, can touch the ball with their hands."',
            "每队只有一名队员，也就是守门员，可以用手碰球。",
          ],
        ],
        [
          ["Which country has won the World Cup the most times?", "哪个国家赢得世界杯的次数最多？"],
          ["Brazil", "巴西"],
          [
            ["Uruguay", "乌拉圭"],
            ["England", "英格兰"],
          ],
          ['"Brazil has won it more times than any other country: five times."', "巴西赢得世界杯的次数比任何国家都多，一共五次。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-story-of-kung-fu",
      title: ["The Story of Kung Fu", "功夫的故事"],
      body: `Kung fu is the name that many people around the world use for Chinese fighting arts. In Chinese, it is often called wushu. There are hundreds of different styles. Some are fast and strong. Others, like tai chi, are slow and soft.

The most famous place for kung fu is the Shaolin Temple in Henan. It was built about one thousand five hundred years ago. The people who lived there spent many hours every day sitting still and thinking. To keep their bodies strong, they began to practice exercises. Over many years, these exercises became Shaolin kung fu. Today, the temple is visited by millions of people.

Kung fu became famous around the world through films about fifty years ago. Bruce Lee and, later, Jackie Chan made millions of people want to learn it.

But kung fu is not only about fighting. Teachers say that it is about controlling your body and your mind. Students learn to be patient, to work hard and to respect others. A good student never uses kung fu to hurt people without a reason.

Learning kung fu takes a long time. Students practice the same moves again and again, for months or years.`,
      names: ["Shaolin", "Henan", "Bruce", "Lee", "Jackie", "Chan", "wushu"],
      glossed: ["kung", "fu", "tai", "chi", "temple"],
      questions: [
        [
          ["What are two kinds of kung fu styles?", "功夫有哪两类风格？"],
          ["Fast and strong, or slow and soft like tai chi", "快而有力的，或像太极那样慢而柔的"],
          [
            ["Only fast and strong styles", "只有快而有力的风格"],
            ["Styles with balls and nets", "用球和网的风格"],
          ],
          ['"Some are fast and strong. Others, like tai chi, are slow and soft."', "有的快而有力，有的像太极一样慢而柔。"],
        ],
        [
          ["Why did the people at the Shaolin Temple begin to practice exercises?", "少林寺里的人为什么开始练功？"],
          ["To keep their bodies strong", "为了保持身体强壮"],
          [
            ["To win prizes in films", "为了在电影里得奖"],
            ["To fight other countries", "为了和别的国家打仗"],
          ],
          ['"To keep their bodies strong, they began to practice exercises."', "为了保持身体强壮，他们开始练功。"],
        ],
        [
          ["What do teachers say kung fu is about?", "老师们说功夫的意义是什么？"],
          ["Controlling your body and your mind", "控制自己的身体和心"],
          [
            ["Hurting other people", "伤害别人"],
            ["Becoming famous in films", "在电影里成名"],
          ],
          ['"Teachers say that it is about controlling your body and your mind."', "老师们说，功夫在于控制自己的身体和心。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-fastest-sport",
      title: ["The Fastest Sport", "最快的运动"],
      body: `In the park on a summer evening, you can often see people playing badminton. It is one of the most popular sports in China. Millions of people play it around the world.

Badminton is easy to start. You need two light rackets and a shuttlecock. A shuttlecock is a small round piece of cork with about sixteen feathers. You can play it in a garden, on a beach or in a park, if there is not much wind.

But at the top level, badminton is very fast and very hard. In fact, it is the fastest sport with a racket in the world. Top players can hit the shuttlecock very hard. It can fly at more than four hundred kilometers an hour! The feathers make it slow down quickly, so players must run, jump and turn all the time.

The game got its name from a big house in England, Badminton House. People played it there about one hundred and fifty years ago. It became an Olympic sport in 1992 in Barcelona.

Since then, players from Asia have won most of the medals.

Badminton is also a great way to stay fit.`,
      names: ["Badminton", "House", "Barcelona", "Asia"],
      glossed: ["badminton", "rackets", "racket", "shuttlecock", "cork", "feathers"],
      questions: [
        [
          ["What is a shuttlecock made of?", "羽毛球是用什么做的？"],
          ["Cork with about sixteen feathers", "软木加大约十六根羽毛"],
          [
            ["Hard plastic only", "只有硬塑料"],
            ["Glass and metal", "玻璃和金属"],
          ],
          [
            '"A shuttlecock is a small round piece of cork with about sixteen feathers."',
            "羽毛球是一小块圆形软木，上面插着大约十六根羽毛。",
          ],
        ],
        [
          ["How fast can a shuttlecock fly?", "羽毛球能飞多快？"],
          ["More than four hundred kilometers an hour", "每小时四百多公里"],
          [
            ["About forty kilometers an hour", "每小时约四十公里"],
            ["About four kilometers an hour", "每小时约四公里"],
          ],
          ['"It can fly at more than four hundred kilometers an hour!"', "它的速度可以超过每小时四百公里！"],
        ],
        [
          ["When did badminton become an Olympic sport?", "羽毛球什么时候成为奥运项目？"],
          ["In 1992", "1992年"],
          [
            ["In 1870", "1870年"],
            ["In 2008", "2008年"],
          ],
          ['"It became an Olympic sport in 1992 in Barcelona."', "它在1992年巴塞罗那奥运会上成为奥运项目。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-only-girl-on-the-team",
      title: ["The Only Girl on the Team", "队里唯一的女孩"],
      body: `When Lucy was ten, she wanted to join the football team at her school. But there was no team for girls, only one for boys.

Lucy asked the coach, Mr. Grant, if she could try. Some of the boys laughed. "Girls cannot play football," one of them said. Mr. Grant did not laugh. "Come to practice on Tuesday," he said. "Everyone gets the same chance."

On Tuesday, Lucy was nervous. The boys did not pass the ball to her. But she did not give up. She ran faster than anyone, and she never stopped trying. At the end, she took the ball from the best player and scored a goal.

Mr. Grant put Lucy on the team. At first, some boys still did not pass to her. But after she scored two goals in her first match, everything changed.

By the end of the year, Lucy was one of the best players. The boy who laughed at her first was now her best friend on the team.

The next year, six more girls from the school asked to play. Mr. Grant started a team for girls, and Lucy became its captain.

Today, football for women is growing fast all over the world. "One day," Lucy says, "I want to play for my country."`,
      names: ["Lucy", "Grant"],
      glossed: ["scored", "captain"],
      questions: [
        [
          ["What did Mr. Grant say when Lucy asked to try?", "露西请求试训时格兰特老师说了什么？"],
          ["Come to practice on Tuesday; everyone gets the same chance", "星期二来训练，每个人机会一样"],
          [
            ["Girls cannot play football", "女孩不能踢足球"],
            ["The team is already full", "队里已经满了"],
          ],
          ['"Come to practice on Tuesday," he said. "Everyone gets the same chance."', "他说：“星期二来训练吧，每个人的机会都一样。”"],
        ],
        [
          ["When did everything change for Lucy on the team?", "露西在队里的情况什么时候改变了？"],
          ["After she scored two goals in her first match", "她在第一场比赛进了两个球之后"],
          [
            ["After the coach shouted at the boys", "教练对男孩们大喊之后"],
            ["After she bought new boots", "她买了新球鞋之后"],
          ],
          ['"But after she scored two goals in her first match, everything changed."', "但她在第一场比赛进了两个球后，一切都变了。"],
        ],
        [
          ["What happened the next year?", "第二年发生了什么？"],
          ["A team for girls started, and Lucy was captain", "成立了女子队，露西当了队长"],
          [
            ["Lucy left the school", "露西离开了学校"],
            ["Lucy stopped playing football", "露西不再踢足球了"],
          ],
          ['"Mr. Grant started a team for girls, and Lucy became its captain."', "格兰特老师成立了女子队，露西当了队长。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-learning-to-lose",
      title: ["Learning to Lose", "学会输"],
      body: `Max is twelve, and he loves tennis. He practices four times a week, and he usually wins against other boys at his club. But Max has one big problem: he hates losing.

Last month, he played in a competition in another city. In the final, he played against a boy called Daniel. Max won the first set easily. But then Daniel started to play better. He hit the ball harder and ran faster. Max began to make mistakes. He got angry and shouted at himself. Once, he even threw his racket on the ground.

Daniel won the match. At the end, Daniel walked to the net to shake hands. But Max did not want to. He walked away with his head down.

On the way home, his coach, Mrs. Taylor, talked to him. "Everyone loses sometimes," she said. "Even the best players in the world lose many matches. What matters is how you lose. Daniel played well today. You should be the first to say so."

Max thought about it all night. The next day, he sent Daniel a message: "Well played. Sorry I did not shake your hand. Can we play again?"

Daniel wrote back at once: "Sure! Next Saturday?" Now they practice together every week, and they are good friends.`,
      names: ["Max", "Daniel", "Taylor"],
      glossed: ["competition", "final", "set", "racket", "net"],
      questions: [
        [
          ["What is the big problem of Max?", "麦克斯的大问题是什么？"],
          ["He hates losing", "他讨厌输"],
          [
            ["He cannot hit the ball", "他打不到球"],
            ["He does not like practice", "他不喜欢训练"],
          ],
          ['"But Max has one big problem: he hates losing."', "但麦克斯有个大问题：他讨厌输。"],
        ],
        [
          ["What did Max do when the match ended?", "比赛结束时麦克斯做了什么？"],
          ["He walked away and did not shake hands", "他走开了，没有握手"],
          [
            ["He shook hands and smiled", "他握手并微笑"],
            ["He asked Daniel to play again", "他请丹尼尔再比一场"],
          ],
          ['"But Max did not want to. He walked away with his head down."', "但麦克斯不愿意，他低着头走开了。"],
        ],
        [
          ["What did Max write to Daniel the next day?", "第二天麦克斯给丹尼尔写了什么？"],
          ["Well played, sorry, and can we play again", "打得好，对不起，能再比一场吗"],
          [
            ["You were lucky", "你只是运气好"],
            ["I will never play you again", "我再也不和你比了"],
          ],
          ['"Well played. Sorry I did not shake your hand. Can we play again?"', "打得好。对不起，我没和你握手。我们能再打一场吗？"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-what-athletes-eat",
      title: ["What Athletes Eat", "运动员吃什么"],
      body: `Top athletes train for many hours every day. To do this, they need the right food. In fact, food is so important that many teams have their own doctors who only work on what the athletes eat.

Athletes need a lot of energy. An athlete who swims for four or five hours a day can need more than five thousand calories a day. That is about twice as much as a normal adult.

Most of their energy comes from food like rice, noodles, bread and potatoes. These foods give the body energy that lasts a long time. Athletes also eat lots of meat, fish, eggs, beans and milk. These help their muscles grow and repair after hard training.

Water is very important too. During a long race or a hot game, an athlete can lose two or three liters of water as sweat. If they do not drink enough, they get tired quickly and cannot think clearly.

Timing matters as well. Many athletes eat a big meal about three or four hours before a game, and a small snack, like a banana, an hour before.

You do not need to eat like an Olympic athlete. But if you play sports, eat well, and always drink water before you feel thirsty.`,
      glossed: ["athletes", "athlete", "calories", "adult", "pasta", "lasts", "muscles", "repair", "liters", "sweat", "clearly", "timing"],
      questions: [
        [
          ["How much energy can a swimmer need every day?", "一个游泳运动员每天可能需要多少能量？"],
          ["More than five thousand calories", "五千多卡路里"],
          [
            ["About five hundred calories", "大约五百卡路里"],
            ["About fifty calories", "大约五十卡路里"],
          ],
          [
            '"An athlete who swims for four or five hours a day can need more than five thousand calories a day."',
            "每天训练四五个小时的游泳运动员一天可能需要五千多卡路里。",
          ],
        ],
        [
          ["What do meat, fish, eggs and beans help with?", "肉、鱼、蛋和豆类有什么帮助？"],
          ["They help muscles grow and repair", "帮助肌肉生长和修复"],
          [
            ["They help athletes sleep", "帮助运动员睡觉"],
            ["They make athletes lose water", "让运动员流失水分"],
          ],
          ['"These help their muscles grow and repair after hard training."', "它们帮助肌肉在艰苦训练后生长和修复。"],
        ],
        [
          ["When do many athletes eat a big meal before a game?", "许多运动员比赛前什么时候吃大餐？"],
          ["About three or four hours before", "大约提前三四个小时"],
          [
            ["Ten minutes before", "提前十分钟"],
            ["The night before only", "只在前一天晚上"],
          ],
          ['"Many athletes eat a big meal about three or four hours before a game."', "许多运动员在比赛前大约三四个小时吃一顿大餐。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-swimming-at-sixty",
      title: ["Swimming at Sixty", "六十岁学游泳"],
      body: `My grandmother, Wang Hua, was sixty years old when she learned to swim. When she was young, there was no pool in her village, and the river was too dangerous. So she never learned. For many years, she was afraid of deep water.

Last year, her doctor told her that she needed more exercise for her back. "Swimming is perfect," he said. "It is easy on the body." Grandma was nervous, but she decided to try.

She joined a class for adults at the pool near our home. The teacher, a young man called Mr. Deng, was very patient. On the first day, Grandma only stood in the water and held the side. On the second day, she put her face in the water and blew bubbles. Everyone cheered.

Step by step, she learned to float, then to kick, and then to move her arms. It took her three months to swim from one side of the pool to the other. When she did it, she cried, and so did I.

Now Grandma swims three times a week. Her back feels much better, and she has made new friends at the pool.

"It is never too late to learn something new," she tells me. "The only thing you need is to start."`,
      names: ["Wang", "Hua", "Deng"],
      glossed: ["adults", "bubbles", "float"],
      questions: [
        [
          ["Why did Grandma never learn to swim when she was young?", "奶奶年轻时为什么没学游泳？"],
          ["There was no pool, and the river was too dangerous", "没有游泳池，河又太危险"],
          [
            ["She did not like water", "她不喜欢水"],
            ["She was too busy at school", "她上学太忙"],
          ],
          [
            '"When she was young, there was no pool in her village, and the river was too dangerous."',
            "她年轻时，村里没有游泳池，河又太危险。",
          ],
        ],
        [
          ["Why did her doctor tell her to swim?", "医生为什么让她游泳？"],
          ["She needed more exercise for her back", "她的背需要更多锻炼"],
          [
            ["She wanted to win a race", "她想赢一场比赛"],
            ["She wanted to be a teacher", "她想当老师"],
          ],
          ['"Her doctor told her that she needed more exercise for her back."', "医生告诉她，她的背需要更多锻炼。"],
        ],
        [
          ["How long did it take her to swim across the pool?", "她用了多久才能游过整个泳池？"],
          ["Three months", "三个月"],
          [
            ["Three days", "三天"],
            ["Three years", "三年"],
          ],
          ['"It took her three months to swim from one side of the pool to the other."', "她花了三个月才能从泳池一边游到另一边。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-long-race",
      title: ["The Long Race", "长跑比赛"],
      body: `The marathon is one of the hardest races in the world. Runners must run 42.195 kilometers.

The name comes from an old Greek story. About two and a half thousand years ago, there was a big battle near a town called Marathon. After the battle, a man ran all the way to Athens to tell people the good news. When he arrived, he said, "We won!" and then he fell down and died. Historians are not sure that this story is true, but it is very famous.

The first modern marathon was at the Olympic Games in Athens in 1896. At first, the distance was about forty kilometers. Then, at the 1908 Olympics in London, the race was made a little longer, so it could finish in front of the royal family. Later, this became the official distance.

Today, there are marathons in hundreds of cities. In some big cities, like Beijing, Shanghai, London and New York, many thousands of people run every year. The best runners finish in about two hours. Most people take four or five hours.

Many people train for months for their first marathon. For them, the goal is not to win. It is just to finish.`,
      names: ["Marathon", "Greek", "Athens", "London", "Beijing", "Shanghai", "New", "York"],
      glossed: ["marathon", "marathons", "runners", "distance", "battle", "historians", "royal", "official"],
      questions: [
        [
          ["How long is a marathon?", "马拉松有多长？"],
          ["42.195 kilometers", "42.195公里"],
          [
            ["4.2 kilometers", "4.2公里"],
            ["100 kilometers", "100公里"],
          ],
          ['"Runners must run 42.195 kilometers."', "选手必须跑42.195公里。"],
        ],
        [
          ["Why was the race made longer in 1908?", "1908年比赛为什么加长了？"],
          ["So it could finish in front of the royal family", "好让终点在王室成员面前"],
          [
            ["The runners asked for it", "选手们要求的"],
            ["The road was too short", "路太短了"],
          ],
          [
            '"The race was made a little longer, so it could finish in front of the royal family."',
            "比赛稍微加长了，好在王室成员面前结束。",
          ],
        ],
        [
          ["What is the goal for many people in their first marathon?", "许多人跑第一个马拉松的目标是什么？"],
          ["Just to finish", "只是跑完"],
          [
            ["To win a prize", "赢得奖品"],
            ["To finish in two hours", "两小时内跑完"],
          ],
          ['"For them, the goal is not to win. It is just to finish."', "对他们来说，目标不是获胜，而只是跑完。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-jumping-rope",
      title: ["Jumping Rope", "跳绳"],
      body: `In playgrounds all over China, you can see children jumping rope. It is one of the most popular sports in Chinese schools, and in many places it is part of the sports test for students.

Jumping rope is simple. You need only a rope and a little space. You hold one end of the rope in each hand, turn it over your head and jump each time it comes under your feet. It sounds easy, but doing it fast and for a long time is hard work.

It is also great exercise. Ten minutes of fast jumping rope is about as good as thirty minutes of slow running. It makes your heart and legs strong, and it helps your balance.

There are many ways to jump. You can turn the rope two times for each jump, called a "double under". In some games, two people turn a long rope, and others run in and jump.

At the top level, jumping rope is a real competitive sport, with world championships. The best athletes are amazingly fast. Some can jump more than one hundred times in just thirty seconds!

If you want to start, begin slowly. Wear good shoes, jump on a soft floor and keep your jumps low.`,
      glossed: ["rope", "balance", "athletes", "double", "competitive", "championships", "amazingly"],
      questions: [
        [
          ["What do you need to jump rope?", "跳绳需要什么？"],
          ["Only a rope and a little space", "只要一根绳子和一点空间"],
          [
            ["A big field and a ball", "一大片场地和一个球"],
            ["Special shoes and a teacher", "特殊的鞋和一位老师"],
          ],
          ['"You need only a rope and a little space."', "你只需要一根绳子和一点空间。"],
        ],
        [
          ["Ten minutes of fast jumping rope is as good as what?", "十分钟快速跳绳相当于什么？"],
          ["About thirty minutes of slow running", "大约三十分钟慢跑"],
          [
            ["About ten hours of walking", "大约十小时步行"],
            ["About one minute of swimming", "大约一分钟游泳"],
          ],
          [
            '"Ten minutes of fast jumping rope is about as good as thirty minutes of slow running."',
            "十分钟快速跳绳大约相当于三十分钟慢跑。",
          ],
        ],
        [
          ['What is a "double under"?', "什么是“双摇”？"],
          ["Turning the rope two times for each jump", "每跳一次绳子转两圈"],
          [
            ["Jumping with two people", "两个人一起跳"],
            ["Jumping on one foot", "单脚跳"],
          ],
          ["\"You can turn the rope two times for each jump, called a 'double under'.\"", "你可以每跳一次让绳子转两圈，这叫“双摇”。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-shuttlecock",
      title: ["The Fastest Ball Is Not a Ball", "最快的“球”不是球"],
      body: `In most sports, players hit a ball. In badminton, they hit a shuttlecock. It is a small round piece of cork with sixteen feathers. The best ones use feathers from geese.

A shuttlecock is very light. It weighs only about five grams. But when a top player hits it hard, it can fly faster than four hundred kilometers an hour. That makes badminton the fastest racket sport in the world. The feathers slow it down very quickly, so it never flies too far.

Because the shuttlecock is so light, the wind can easily push it. That is why badminton is almost always played inside.

The game got its name from a large house in England called Badminton House. Rich families played it there about two hundred years ago. But games like it are much older. In China, people have kicked a shuttlecock with their feet for more than two thousand years. Many people still play this game in parks today.

Badminton became an Olympic sport in 1992. Players from Asia, especially China, Indonesia and Korea, have won many medals.

You do not need much to start. Two rackets, a shuttlecock and a friend are enough. You can play in a school hall or a small garden on a calm day.`,
      names: ["England", "Badminton House", "China", "Indonesia", "Korea", "Asia"],
      glossed: [
        "badminton",
        "shuttlecock",
        "cork",
        "feathers",
        "geese",
        "weighs",
        "grams",
        "racket",
        "rackets",
        "especially",
        "calm",
        "Olympic",
      ],
      questions: [
        [
          ["How many feathers does a shuttlecock have?", "羽毛球有多少根羽毛？"],
          ["Sixteen", "十六根"],
          [
            ["Six", "六根"],
            ["Four hundred", "四百根"],
          ],
          ['"It is a small round piece of cork with sixteen feathers."', "它是一小块圆形软木，上面插着十六根羽毛。"],
        ],
        [
          ["Why is badminton almost always played inside?", "羽毛球为什么几乎总在室内打？"],
          ["The wind can easily push the light shuttlecock", "风很容易吹动很轻的羽毛球"],
          [
            ["It is too loud", "太吵了"],
            ["The rules say so", "规则这样规定"],
          ],
          [
            '"Because the shuttlecock is so light, the wind can easily push it. That is why badminton is almost always played inside."',
            "因为羽毛球很轻，风很容易吹动它，所以羽毛球几乎总在室内打。",
          ],
        ],
        [
          ["When did badminton become an Olympic sport?", "羽毛球哪一年成为奥运项目？"],
          ["In 1992", "1992年"],
          [
            ["In 1800", "1800年"],
            ["Two thousand years ago", "两千年前"],
          ],
          ['"Badminton became an Olympic sport in 1992."', "羽毛球在1992年成为奥运项目。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-perfect-ten",
      title: ["The Perfect Ten", "满分十分"],
      body: `In gymnastics, the judges give each performance a score. For many years, the highest score was ten. Everyone thought that a perfect ten was not possible.

Then came the Olympic Games of 1976 in Montreal. A girl from Romania called Nadia Comaneci was only fourteen years old. She was small and quiet, but on the bars she flew, turned and came down without a single mistake. The judges gave her a ten.

But there was a problem. The scoreboard could not show a ten. Nobody expected it, so the machine could only show three numbers, like 9.95. On the board, her score looked like 1.00. For a moment, the crowd did not understand. Then they cheered and cheered.

By the end of the Games, Nadia had seven perfect scores and three gold medals. Around the world, many young girls and boys started gymnastics because of her.

Gymnastics is very hard. Gymnasts start young and train for many hours a week. They need to be strong, but also brave. The beam, for example, is only ten centimeters wide, and they jump and turn on it more than one meter above the floor.

Today the scores are different, and there is no top score of ten. But people still remember the girl who was perfect.`,
      names: ["Montreal", "Romania", "Nadia", "Comaneci"],
      glossed: [
        "gymnastics",
        "gymnasts",
        "judges",
        "performance",
        "score",
        "scores",
        "scoreboard",
        "Olympic",
        "bars",
        "crowd",
        "beam",
        "centimeters",
        "meter",
        "expected",
      ],
      questions: [
        [
          ["How old was Nadia Comaneci in 1976?", "1976年纳迪娅·科马内奇几岁？"],
          ["Fourteen", "十四岁"],
          [
            ["Ten", "十岁"],
            ["Nineteen", "十九岁"],
          ],
          ['"A girl from Romania called Nadia Comaneci was only fourteen years old."', "一个名叫纳迪娅·科马内奇的罗马尼亚女孩只有十四岁。"],
        ],
        [
          ["What did the scoreboard show for her ten?", "记分牌上她的十分显示成什么？"],
          ["It showed 1.00", "显示为 1.00"],
          [
            ["It showed 10.00", "显示为 10.00"],
            ["It showed 9.95", "显示为 9.95"],
          ],
          ['"On the board, her score looked like 1.00."', "在记分牌上，她的分数看起来是1.00。"],
        ],
        [
          ["How wide is the beam?", "平衡木有多宽？"],
          ["Ten centimeters", "十厘米"],
          [
            ["One meter", "一米"],
            ["Fourteen centimeters", "十四厘米"],
          ],
          ['"The beam, for example, is only ten centimeters wide."', "比如说，平衡木只有十厘米宽。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-hitting-the-center",
      title: ["Hitting the Center", "正中靶心"],
      body: `Archery is one of the oldest sports in the world. For thousands of years, people used a bow and arrow to hunt animals and to fight in wars. Today, archery is a sport, and it has been part of the Olympic Games for more than one hundred years.

In Olympic archery, the target is seventy meters away. That is longer than a football field is wide. The target has ten rings of color: white, black, blue, red and yellow. The yellow center is only about twelve centimeters across, as small as a CD. Hitting it gives ten points.

Archery looks easy, but it is very hard. The archer must pull the string with about twenty kilos of force and hold the bow very still. Then she must let the arrow go at just the right moment. Even her breathing and her heartbeat can move the arrow. The wind is a problem too.

So archers train their minds as well as their bodies. They practice staying calm when thousands of people are watching.

One country has been the best for many years: South Korea. Korean women have won the team gold medal at every Olympic Games since 1988.

Many towns have archery clubs. If you want to try, find a good club near you.`,
      names: ["South", "Korea", "Korean"],
      glossed: [
        "archery",
        "archer",
        "archers",
        "bow",
        "arrow",
        "wars",
        "Olympic",
        "target",
        "meters",
        "field",
        "rings",
        "centimeters",
        "CD",
        "string",
        "kilos",
        "force",
        "breathing",
        "heartbeat",
        "calm",
        "clubs",
        "club",
      ],
      questions: [
        [
          ["How far away is the target in Olympic archery?", "奥运射箭的靶子有多远？"],
          ["Seventy meters", "七十米"],
          [
            ["Twelve meters", "十二米"],
            ["Seven hundred meters", "七百米"],
          ],
          ['"In Olympic archery, the target is seventy meters away."', "奥运射箭比赛中，靶子在七十米外。"],
        ],
        [
          ["How many points does the yellow center give?", "黄色靶心是几分？"],
          ["Ten", "十分"],
          [
            ["Seventy", "七十分"],
            ["One", "一分"],
          ],
          ['"Hitting it gives ten points."', "射中靶心得十分。"],
        ],
        [
          ["Which country's women have won the team gold since 1988?", "自1988年以来，哪个国家的女子队一直赢得团体金牌？"],
          ["South Korea", "韩国"],
          [
            ["China", "中国"],
            ["Japan", "日本"],
          ],
          [
            '"Korean women have won the team gold medal at every Olympic Games since 1988."',
            "自1988年以来，韩国女子队在每届奥运会上都赢得了团体金牌。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-riding-the-waves",
      title: ["Riding the Waves", "乘风破浪"],
      body: `Surfing is the sport of riding a wave on a board. It looks easy on TV, but it is one of the hardest sports to learn.

People in Hawaii were surfing hundreds of years ago. For them, it was more than a sport. Kings and queens surfed, and the best surfers were famous. About one hundred years ago, a Hawaiian swimmer called Duke Kahanamoku traveled the world and showed people how to surf.

A surfer lies on the board and paddles out to sea with her arms. When a good wave comes, she turns, paddles fast toward the beach and then jumps up to stand. If she gets it right, the wave pushes the board forward. The hardest part is that moment of standing up. Most beginners fall again and again.

Surfers must know the sea well. They need to understand waves, wind, tides and rocks. They must be strong swimmers, because they often fall into deep water.

In 2021, surfing was part of the Olympic Games for the first time, in Japan.

If you want to try, take a lesson with a teacher. Start on a big, soft board on small waves. You will fall a lot, but the first time you stand up, you will want to do it again.`,
      names: ["Hawaii", "Hawaiian", "Duke", "Kahanamoku", "Japan"],
      glossed: [
        "surfing",
        "surfed",
        "surfers",
        "surfer",
        "surf",
        "wave",
        "waves",
        "board",
        "queens",
        "paddles",
        "toward",
        "beginners",
        "tides",
        "swimmers",
        "deep",
        "Olympic",
        "swimmer",
        "lies",
      ],
      questions: [
        [
          ["Where did surfing come from?", "冲浪起源于哪里？"],
          ["Hawaii", "夏威夷"],
          [
            ["Japan", "日本"],
            ["China", "中国"],
          ],
          ['"People in Hawaii were surfing hundreds of years ago."', "几百年前，夏威夷人就在冲浪了。"],
        ],
        [
          ["What is the hardest part for beginners?", "初学者最难的是哪一步？"],
          ["Standing up on the board", "在板上站起来"],
          [
            ["Lying on the board", "趴在板上"],
            ["Carrying the board", "扛着板"],
          ],
          ['"The hardest part is that moment of standing up."', "最难的是站起来的那一刻。"],
        ],
        [
          ["When was surfing first part of the Olympic Games?", "冲浪什么时候第一次进入奥运会？"],
          ["In 2021", "2021年"],
          [
            ["In 1990", "1990年"],
            ["Hundreds of years ago", "几百年前"],
          ],
          [
            '"In 2021, surfing was part of the Olympic Games for the first time, in Japan."',
            "2021年，冲浪第一次成为奥运会项目，比赛在日本举行。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-black-and-white-stones",
      title: ["Black and White Stones", "黑白棋子"],
      body: `Weiqi, also called Go, is one of the oldest board games in the world. People in China were playing it more than two thousand five hundred years ago.

The game is very simple to learn. The board has nineteen lines across and nineteen lines down. One player has black stones and the other has white. They take turns to put one stone on a point where two lines cross. The stones never move after that. The aim is to make walls with your stones and to take as much of the board as you can.

But the game is very hard to play well. There are more ways to play a game of weiqi than there are tiny pieces in the whole universe. Top players often start when they are five or six.

Weiqi is very popular in China, Japan and Korea. In these countries, there are professional players, TV programs and big competitions.

For a long time, people thought that computers could never beat the best weiqi players. Then, in 2016, a computer program called AlphaGo beat one of the best players in the world, Lee Sedol, four games to one.

Still, millions of people enjoy playing against each other, in parks, in clubs and online.`,
      names: ["Weiqi", "Go", "China", "Japan", "Korea", "AlphaGo", "Lee", "Sedol"],
      glossed: [
        "weiqi",
        "aim",
        "universe",
        "popular",
        "professional",
        "programs",
        "program",
        "competitions",
        "clubs",
        "online",
        "stones",
        "stone",
      ],
      questions: [
        [
          ["How old is weiqi?", "围棋有多少年历史？"],
          ["More than two thousand five hundred years", "两千五百多年"],
          [
            ["About one hundred years", "大约一百年"],
            ["About nineteen years", "大约十九年"],
          ],
          ['"People in China were playing it more than two thousand five hundred years ago."', "两千五百多年前，中国人就在下围棋了。"],
        ],
        [
          ["How many lines go across the board?", "棋盘上横着有几条线？"],
          ["Nineteen", "十九条"],
          [
            ["Nine", "九条"],
            ["Sixteen", "十六条"],
          ],
          ['"The board has nineteen lines across and nineteen lines down."', "棋盘横竖各有十九条线。"],
        ],
        [
          ["What happened in 2016?", "2016年发生了什么？"],
          ["A computer program beat a top player", "一个电脑程序打败了顶尖棋手"],
          [
            ["Weiqi became an Olympic sport", "围棋成为奥运项目"],
            ["Weiqi was played for the first time", "第一次下围棋"],
          ],
          [
            '"Then, in 2016, a computer program called AlphaGo beat one of the best players in the world, Lee Sedol, four games to one."',
            "2016年，一个叫AlphaGo的电脑程序以四比一打败了世界顶尖棋手之一李世石。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-four-bases-and-a-bat",
      title: ["Four Bases and a Bat", "四个垒和一根球棒"],
      body: `Baseball is a very popular sport in the United States, Japan, Korea and many countries in Central America. Two teams of nine players play it.

The field has four bases in the shape of a diamond. One player, the pitcher, throws the ball very fast toward a player from the other team, the batter. The batter tries to hit the ball with a long wooden bat. Hitting it is very hard.

If the batter hits the ball and it is not caught, he runs. He tries to get to first base, then second, then third, and then back home. When a player gets all the way home, his team gets one point, called a run. The best hit is a home run. The ball flies out of the field, and the batter can walk around all four bases.

The other team tries to stop him. Players catch the ball and throw it to the bases. If the ball gets there first, the runner is out.

A game has nine parts, called innings. In each one, both teams can bat. The team with more runs at the end wins.

There is no clock, so a game can be long.`,
      names: ["United", "States", "Japan", "Korea", "Central", "America"],
      glossed: [
        "baseball",
        "popular",
        "field",
        "bases",
        "base",
        "diamond",
        "pitcher",
        "toward",
        "batter",
        "wooden",
        "bat",
        "runner",
        "innings",
      ],
      questions: [
        [
          ["How many players are on a baseball team?", "一支棒球队有几名球员？"],
          ["Nine", "九名"],
          [
            ["Eleven", "十一名"],
            ["Four", "四名"],
          ],
          ['"Two teams of nine players play it."', "这是两支各九名队员的球队之间的比赛。"],
        ],
        [
          ["What does the pitcher do?", "投手做什么？"],
          ["He throws the ball toward the batter", "把球投向击球手"],
          [
            ["He hits the ball with a bat", "用球棒击球"],
            ["He runs around the bases", "绕着垒跑"],
          ],
          [
            '"One player, the pitcher, throws the ball very fast toward a player from the other team, the batter."',
            "一名球员，也就是投手，把球快速投向对方的一名球员，也就是击球手。",
          ],
        ],
        [
          ["What happens in a home run?", "本垒打是怎么回事？"],
          ["The ball flies out of the field", "球飞出了场地"],
          [
            ["The batter falls down", "击球手摔倒了"],
            ["The game stops", "比赛停止了"],
          ],
          ['"The ball flies out of the field, and the batter can walk around all four bases."', "球飞出场地，击球手可以走完全部四个垒。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-fast-on-the-ice",
      title: ["Fast on the Ice", "冰上飞驰"],
      body: `Ice hockey is one of the fastest team sports in the world. Players move on skates at up to forty kilometers an hour, and they hit a small black disk called a puck with long sticks.

The modern game began in Canada about one hundred and fifty years ago. It is also loved in the United States, Russia, Sweden and Finland.

Each team has six players on the ice: five skaters and a goalkeeper. They try to hit the puck into the goal of the other team. The goalkeeper wears very thick clothes and a mask, because the puck can fly at more than one hundred and fifty kilometers an hour.

The puck is made of hard rubber. Before a game, it is kept in a freezer. A frozen puck does not jump around so much on the ice.

The game is so fast and hard that players get tired very quickly. So teams change their players about every minute. The game does not stop while they change.

Ice hockey can be a rough sport. Players often crash into each other, so they wear helmets.

Many children in Canada learn to skate almost as soon as they can walk.`,
      names: ["Canada", "United", "States", "Russia", "Sweden", "Finland"],
      glossed: [
        "hockey",
        "skates",
        "skate",
        "skaters",
        "disk",
        "puck",
        "modern",
        "goalkeeper",
        "thick",
        "mask",
        "rubber",
        "freezer",
        "frozen",
        "rough",
        "crash",
        "helmets",
      ],
      questions: [
        [
          ["What do players hit in ice hockey?", "冰球运动员击打什么？"],
          ["A small black disk called a puck", "一个叫冰球的小黑圆盘"],
          [
            ["A white ball", "一个白球"],
            ["A shuttlecock", "一个羽毛球"],
          ],
          [
            '"Players move on skates at up to forty kilometers an hour, and they hit a small black disk called a puck with long sticks."',
            "球员穿着冰鞋以每小时四十公里的速度滑行，用长杆击打一个叫冰球的小黑圆盘。",
          ],
        ],
        [
          ["Why is the puck kept in a freezer?", "冰球为什么放在冰柜里？"],
          ["A frozen puck does not jump around so much", "冻过的冰球不会到处乱跳"],
          [
            ["To make it white", "让它变白"],
            ["To make it heavier", "让它变重"],
          ],
          ['"A frozen puck does not jump around so much on the ice."', "冻过的冰球在冰上不会跳得那么厉害。"],
        ],
        [
          ["How often do teams change their players?", "球队多久换一次人？"],
          ["About every minute", "大约每分钟"],
          [
            ["Every hour", "每小时"],
            ["Only once a game", "每场只换一次"],
          ],
          ['"So teams change their players about every minute."', "所以球队大约每分钟换一次人。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-learning-to-ride-a-horse",
      title: ["Learning to Ride a Horse", "学骑马"],
      body: `Last summer, Lucy started riding lessons at a farm outside her town. She loved horses, but she had never been on one.

Her teacher, Sarah, did not let her ride on the first day. "First, you need to get to know the horse," she said. Lucy learned to brush the horse and clean its feet. She also learned an important rule: never walk right behind a horse. If it is scared, it can kick very hard. Always walk next to it, so it can see you.

Her horse was called Pepper. He was old, gentle and patient, perfect for a beginner. Before every lesson, Lucy put on a hard hat and boots. Riders must always wear a hard hat, because falls can happen to anyone.

On her second lesson, Lucy finally sat on Pepper. At first, Sarah held a long rope and Pepper just walked in a circle. Lucy learned to sit up straight, hold the reins and look where she wanted to go.

Horses have four speeds: walk, trot, canter and gallop. After two months, Lucy could trot. It was bumpy, and she bounced a lot. After six months, she could canter around the field.

"Riding is not about making the horse do things," Sarah says. "It is about working together."`,
      names: ["Lucy", "Sarah", "Pepper"],
      glossed: [
        "riding",
        "brush",
        "rule",
        "kick",
        "gentle",
        "patient",
        "beginner",
        "boots",
        "riders",
        "rope",
        "circle",
        "straight",
        "reins",
        "speeds",
        "trot",
        "canter",
        "gallop",
        "bumpy",
        "bounced",
        "field",
      ],
      questions: [
        [
          ["Why should you never walk right behind a horse?", "为什么绝不要走在马的正后方？"],
          ["It can kick very hard if it is scared", "它受惊时会狠狠地踢"],
          [
            ["It will run away", "它会跑掉"],
            ["It cannot hear you", "它听不见你"],
          ],
          ['"If it is scared, it can kick very hard."', "如果它受惊，会狠狠地踢。"],
        ],
        [
          ["What must riders always wear?", "骑手必须一直戴什么？"],
          ["A hard hat", "头盔"],
          [
            ["Gloves", "手套"],
            ["A coat", "外套"],
          ],
          ['"Riders must always wear a hard hat, because falls can happen to anyone."', "骑手必须一直戴头盔，因为谁都可能摔下来。"],
        ],
        [
          ["What could Lucy do after six months?", "六个月后露西能做什么？"],
          ["Canter around the field", "在场地里慢跑"],
          [
            ["Gallop in a race", "参加赛马"],
            ["Only walk", "只能慢走"],
          ],
          ['"After six months, she could canter around the field."', "六个月后，她能在场地里慢跑了。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-surfing-on-the-street",
      title: ["Surfing on the Street", "街头冲浪"],
      body: `Skateboarding began in California about seventy years ago. Surfers wanted something to do when there were no waves. So they put wheels on small wooden boards and "surfed" on the streets. At first, people called it sidewalk surfing.

About twenty years later, the sport changed. Skaters found empty swimming pools and rode up and down the curved walls. Then a young skater invented a jump called the ollie. He hit the back of the board with his foot and jumped, and the board came up into the air with him. Almost every trick today starts with an ollie.

For many years, some people thought skateboarding was not a real sport. But it became more and more popular, and cities built skate parks.

In 2021, skateboarding was part of the Olympic Games for the first time, in Tokyo. Some of the winners were very young. A girl from Japan won the gold medal at only thirteen years old.

If you want to try, start on flat, smooth ground. Wear a helmet and pads for your knees, elbows and wrists. You will fall, so learn how to fall safely: bend your knees and roll.

Most of all, be patient.`,
      names: ["California", "Tokyo", "Japan"],
      glossed: [
        "skateboarding",
        "surfers",
        "waves",
        "wheels",
        "wooden",
        "boards",
        "board",
        "surfed",
        "sidewalk",
        "surfing",
        "skaters",
        "skater",
        "curved",
        "invented",
        "ollie",
        "trick",
        "popular",
        "skate",
        "Olympic",
        "flat",
        "smooth",
        "helmet",
        "pads",
        "knees",
        "elbows",
        "wrists",
        "safely",
        "bend",
        "roll",
        "patient",
      ],
      questions: [
        [
          ["Who started skateboarding?", "谁发明了滑板运动？"],
          ["Surfers in California", "加利福尼亚的冲浪者"],
          [
            ["Students in Tokyo", "东京的学生"],
            ["Swimmers in pools", "游泳池里的游泳者"],
          ],
          ['"Surfers wanted something to do when there were no waves."', "冲浪者想在没有浪的时候找点事做。"],
        ],
        [
          ["What is an ollie?", "什么是豚跳？"],
          ["A jump where the board comes up with you", "带着滑板一起跳起来的动作"],
          [
            ["A kind of wheel", "一种轮子"],
            ["A skate park", "一个滑板公园"],
          ],
          [
            '"He hit the back of the board with his foot and jumped, and the board came up into the air with him."',
            "他用脚踩滑板的后端跳起来，滑板就跟着他一起飞到空中。",
          ],
        ],
        [
          ["How old was the girl who won the gold medal?", "获得金牌的女孩几岁？"],
          ["Thirteen", "十三岁"],
          [
            ["Twenty-one", "二十一岁"],
            ["Seven", "七岁"],
          ],
          ['"A girl from Japan won the gold medal at only thirteen years old."', "一个日本女孩只有十三岁就获得了金牌。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-tug-of-war",
      title: ["The Tug of War", "拔河"],
      body: `Every year at our school sports day, the most exciting event is not running or jumping. It is the tug of war.

The rules are simple. Two teams hold a long, thick rope. In the middle of the rope, there is a red mark. On the ground, there are two lines. When the teacher blows the whistle, both teams pull as hard as they can. If a team pulls the red mark over the line on its side, it wins.

This year, our class had to pull against the class next door. They were bigger and stronger than us. Everyone said we would lose. But our PE teacher, Mr Zhou, gave us some advice. "Strength is not everything," he said. "Hold the rope low. Put your feet in front of you and lean back. And most important, pull together at the same time."

During the match, our captain shouted, "One, two, pull! One, two, pull!" We all pulled at the same moment. Slowly, the red mark moved toward our side. The other team pulled hard, but they did not pull together. After two minutes, we won!

Did you know that the tug of war was once an Olympic sport? It was part of the Olympic Games from 1900 to 1920.`,
      names: ["PE", "Mr", "Zhou", "Olympic", "Games"],
      glossed: ["tug", "rope", "mark", "whistle", "strength", "lean", "captain"],
      questions: [
        [
          ["How does a team win the tug of war?", "拔河怎样算赢？"],
          ["By pulling the red mark over the line on its side", "把红色标记拉过自己一方的线"],
          [
            ["By running faster", "跑得更快"],
            ["By dropping the rope", "松开绳子"],
          ],
          ['"If a team pulls the red mark over the line on its side, it wins."', "如果一队把红色标记拉过自己这边的线，就赢了。"],
        ],
        [
          ["What was the most important advice from Mr Zhou?", "周老师最重要的建议是什么？"],
          ["Pull together at the same time", "同时一起用力"],
          [
            ["Hold the rope high", "把绳子举高"],
            ["Shout as loudly as possible", "尽量大声喊"],
          ],
          ['"And most important, pull together at the same time."', "最重要的是，大家同时一起拉。"],
        ],
        [
          ["When was the tug of war an Olympic sport?", "拔河什么时候是奥运会项目？"],
          ["From 1900 to 1920", "1900 年到 1920 年"],
          [
            ["From 1990 to 2000", "1990 年到 2000 年"],
            ["It was never an Olympic sport", "从来不是奥运项目"],
          ],
          ['"It was part of the Olympic Games from 1900 to 1920."', "1900 年到 1920 年，它是奥运会的项目。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-tennis-on-the-grass",
      title: ["Tennis on the Grass", "草地上的网球"],
      body: `Every summer, the best tennis players in the world go to a small part of London called Wimbledon. There, they play in the oldest tennis competition in the world. It started in 1877.

Wimbledon is special for many reasons. It is the only one of the four biggest tennis competitions that is played on grass. Grass is fast and low, so the ball moves quickly and does not bounce high. Players must be quick on their feet.

Wimbledon also has old rules about clothes. Players must wear almost all white. Even their shoes and socks must be white.

Another famous tradition is the food. Every year, visitors eat strawberries with cream while they watch. They eat more than one hundred and fifty thousand bowls of them in two weeks.

Tennis has a strange way of counting points. The first point is fifteen, the second is thirty, and the third is forty. If you win the next point, you win the game. Nobody is completely sure why the numbers are like this.

The weather in London is often wet. When it rains, workers quickly cover the grass. Today, the two biggest courts also have roofs that can close.

Winning Wimbledon is the dream of almost every young tennis player.`,
      names: ["London", "Wimbledon"],
      glossed: [
        "tennis",
        "competition",
        "competitions",
        "bounce",
        "quick",
        "rules",
        "socks",
        "tradition",
        "visitors",
        "strawberries",
        "cream",
        "completely",
        "courts",
      ],
      questions: [
        [
          ["When did Wimbledon start?", "温布尔登网球赛是哪一年开始的？"],
          ["In 1877", "1877年"],
          [
            ["In 1977", "1977年"],
            ["In 1817", "1817年"],
          ],
          ['"It started in 1877."', "它开始于1877年。"],
        ],
        [
          ["What color must players wear?", "球员必须穿什么颜色？"],
          ["Almost all white", "几乎全白"],
          [
            ["Green", "绿色"],
            ["Any color", "任何颜色"],
          ],
          ['"Players must wear almost all white."', "球员必须几乎全身穿白色。"],
        ],
        [
          ["What is the first point in tennis called?", "网球的第一分叫什么？"],
          ["Fifteen", "十五"],
          [
            ["One", "一"],
            ["Forty", "四十"],
          ],
          ['"The first point is fifteen, the second is thirty, and the third is forty."', "第一分是十五，第二分是三十，第三分是四十。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-rowing-together",
      title: ["Rowing Together", "齐心划船"],
      body: `Last summer, I joined the rowing club at our school.

On my first day, the coach, Ms Li, showed us the boat. It was long and thin, with eight seats for rowers and one small seat at the back for the cox. The cox does not row. She steers the boat and tells the rowers what to do.

"Rowing is not about your arms," Ms Li said. "The power comes from your legs." She showed us how to push with our legs, then pull with our bodies and finally with our arms.

The hardest thing was rowing at the same time as everyone else. If one person was too early or too late, the boat moved from side to side, and sometimes our oars hit the water badly and made a big splash. The cox called "In, out, in, out" to help us.

We practiced three mornings a week, starting at six o'clock, when the river was quiet. My hands got sore, and I was often tired at school. But slowly, we got better. The boat began to move smoothly and quickly, like a fish.

In October, we took part in our first race. We did not win, but we finished third. Ms Li said she was proud of us, because we rowed as one team.`,
      names: ["Ms", "Li", "October"],
      glossed: ["rowing", "rowers", "row", "rowed", "cox", "steers", "oars", "splash", "sore", "smoothly"],
      questions: [
        [
          ["What does the cox do?", "舵手做什么？"],
          ["Steers the boat and tells the rowers what to do", "掌舵并指挥划手"],
          [
            ["Rows faster than everyone", "比所有人划得都快"],
            ["Sits at the front and sleeps", "坐在前面睡觉"],
          ],
          ['"She steers the boat and tells the rowers what to do."', "她掌舵并告诉划手们该怎么做。"],
        ],
        [
          ["Where does the power in rowing come from?", "划船的力量来自哪里？"],
          ["Your legs", "腿"],
          [
            ["Your arms", "手臂"],
            ["Your hands", "手"],
          ],
          ['"The power comes from your legs."', "力量来自你的腿。"],
        ],
        [
          ["Why was Ms Li proud of the team?", "李老师为什么为队伍骄傲？"],
          ["They rowed as one team", "他们像一个整体一样划船"],
          [
            ["They won the race", "他们赢了比赛"],
            ["They practiced in the evening", "他们在晚上训练"],
          ],
          ['"Ms Li said she was proud of us, because we rowed as one team."', "李老师说她为我们骄傲，因为我们像一个整体一样划船。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-a-game-that-lasts-five-days",
      title: ["A Game That Lasts Five Days", "一场比赛打五天"],
      body: `Cricket is one of the most popular sports in the world. More than a billion people follow it, mostly in India, Pakistan, England, Australia, South Africa and the Caribbean.

Cricket is played with a bat and a hard ball by two teams of eleven players. In the middle of a big grass field, there is a long strip called the pitch. At each end of the pitch, there are three wooden sticks in the ground, called the wicket.

One player, the bowler, runs and throws the ball toward the wicket. A player from the other team, the batter, stands in front of the wicket and tries to hit the ball. If the batter hits it far, he can run between the two ends and score runs. If the ball hits the wicket, or someone catches the ball before it touches the ground, the batter is out.

The most surprising thing about cricket is time. The oldest kind of match, called a Test match, can last for five days. The players stop for lunch and for tea every day. And after five days, the game can still end with no winner!

Shorter games are popular today. A game called Twenty20 takes only about three hours, and it is fast and exciting.`,
      names: ["India", "Pakistan", "England", "Australia", "South", "Africa", "Caribbean", "Test", "Twenty20"],
      glossed: [
        "cricket",
        "popular",
        "billion",
        "mostly",
        "bat",
        "field",
        "strip",
        "pitch",
        "wooden",
        "sticks",
        "wicket",
        "bowler",
        "toward",
        "batter",
        "score",
        "runs",
        "surprising",
        "shorter",
        "exciting",
      ],
      questions: [
        [
          ["How many players are on a cricket team?", "板球队有多少名队员？"],
          ["Eleven", "十一名"],
          [
            ["Nine", "九名"],
            ["Five", "五名"],
          ],
          [
            '"Cricket is played with a bat and a hard ball by two teams of eleven players."',
            "板球由两支各十一名队员的球队用球拍和硬球进行比赛。",
          ],
        ],
        [
          ["How long can a Test match last?", "板球对抗赛能打多久？"],
          ["Five days", "五天"],
          [
            ["Three hours", "三个小时"],
            ["One week", "一周"],
          ],
          ['"The oldest kind of match, called a Test match, can last for five days."', "最古老的比赛形式叫对抗赛，可以打五天。"],
        ],
        [
          ["How long does a Twenty20 game take?", "二十二十赛打多久？"],
          ["About three hours", "大约三个小时"],
          [
            ["About twenty minutes", "大约二十分钟"],
            ["Five days", "五天"],
          ],
          [
            '"A game called Twenty20 takes only about three hours, and it is fast and exciting."',
            "一种叫“二十二十赛”的比赛只需要大约三个小时，节奏快又刺激。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-volleyball-on-the-beach",
      title: ["Volleyball on the Beach", "沙滩排球"],
      body: `Last summer, at the beach, I saw two teams playing volleyball on the sand. It looked like so much fun that I asked if I could join. Now I play every weekend.

Beach volleyball is a little different from normal volleyball. In normal volleyball, there are six players on each team. In beach volleyball, there are only two. This means each player has to cover a lot of space and touch the ball often.

The rules are simple. A net goes across the middle of the court. Each team can touch the ball up to three times before it must go back over the net. A team wins a point when the ball lands on the sand on the other side. The first team to win twenty-one points wins the set.

Playing on sand is very hard. When you run or jump, your feet sink into the sand, so you get tired quickly. But the sand is also soft, so it does not hurt when you fall. Players often dive to save the ball.

Beach volleyball started on the beaches of California about one hundred years ago. It became an Olympic sport in 1996. Today, people play it all over the world, even in cities far from the sea, on courts with sand brought in by trucks.`,
      names: ["California", "Olympic"],
      glossed: ["volleyball", "net", "court", "courts", "lands", "set", "sink", "dive", "trucks"],
      questions: [
        [
          ["How many players are on a beach volleyball team?", "沙滩排球每队有几个人？"],
          ["Two", "两个"],
          [
            ["Six", "六个"],
            ["Eleven", "十一个"],
          ],
          ['"In beach volleyball, there are only two."', "沙滩排球每队只有两人。"],
        ],
        [
          ["Why do players get tired quickly?", "为什么球员很快就累了？"],
          ["Their feet sink into the sand", "脚陷进沙子里"],
          [
            ["The ball is very heavy", "球很重"],
            ["The games are very long", "比赛很长"],
          ],
          [
            '"When you run or jump, your feet sink into the sand, so you get tired quickly."',
            "你跑或跳时，脚会陷进沙子里，所以很快就累了。",
          ],
        ],
        [
          ["When did beach volleyball become an Olympic sport?", "沙滩排球何时成为奥运项目？"],
          ["In 1996", "1996 年"],
          [
            ["One hundred years ago", "一百年前"],
            ["In 1900", "1900 年"],
          ],
          ['"It became an Olympic sport in 1996."', "它在 1996 年成为奥运项目。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-big-men-of-sumo",
      title: ["The Big Men of Sumo", "相扑大力士"],
      body: `Sumo is a kind of wrestling from Japan. It is more than a thousand years old, and it is still very popular there today.

Two wrestlers fight in a round ring of hard clay. The ring is a little more than four and a half meters wide. To win, a wrestler must push the other man out of the ring, or make him touch the ground with any part of his body except the bottoms of his feet. Many fights last only a few seconds.

Before a fight, the wrestlers do old ceremonies. They stamp their feet hard on the ground. They also throw salt into the ring to make it clean and pure.

Sumo wrestlers are very big. Many weigh more than one hundred and fifty kilos. But they are not just big. They are strong, fast and flexible.

Young wrestlers live together in training houses called stables. They get up early and train hard before breakfast. Then they eat a big stew full of meat, fish and vegetables, and they take a long sleep after lunch.

There are six big competitions every year, each fifteen days long. The best wrestlers can reach the top rank, called yokozuna. In more than three hundred years, only about seventy men have reached it.`,
      names: ["Japan"],
      glossed: [
        "sumo",
        "wrestling",
        "popular",
        "wrestlers",
        "wrestler",
        "clay",
        "meters",
        "bottoms",
        "ceremonies",
        "stamp",
        "salt",
        "pure",
        "weigh",
        "kilos",
        "flexible",
        "stables",
        "stew",
        "competitions",
        "rank",
        "yokozuna",
      ],
      questions: [
        [
          ["How can a wrestler win?", "相扑手怎样获胜？"],
          ["Push the other man out of the ring", "把对手推出圈外"],
          [
            ["Throw salt at the other man", "向对手撒盐"],
            ["Run faster than the other man", "跑得比对手快"],
          ],
          [
            '"To win, a wrestler must push the other man out of the ring, or make him touch the ground with any part of his body except the bottoms of his feet."',
            "要获胜，相扑手必须把对手推出圈外，或者让对手脚底以外的身体任何部位碰到地面。",
          ],
        ],
        [
          ["Why do wrestlers throw salt into the ring?", "相扑手为什么往圈里撒盐？"],
          ["To make it clean and pure", "让它干净纯洁"],
          [
            ["To make it wet", "让它变湿"],
            ["To make the crowd laugh", "让观众笑"],
          ],
          ['"They also throw salt into the ring to make it clean and pure."', "他们还往圈里撒盐，让它干净纯洁。"],
        ],
        [
          ["What is the top rank in sumo called?", "相扑的最高等级叫什么？"],
          ["Yokozuna", "横纲"],
          [
            ["Stable", "相扑部屋"],
            ["Ring", "土俵"],
          ],
          ['"The best wrestlers can reach the top rank, called yokozuna."', "最好的相扑手可以达到最高等级，叫“横纲”。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-dragon-boat-race",
      title: ["The Dragon Boat Race", "龙舟赛"],
      body: `Every year at the Dragon Boat Festival, our town has a dragon boat race on the river. This year, for the first time, my dad was on one of the teams.

A dragon boat is long and narrow. At the front, there is a wooden dragon head, and at the back there is a tail. About twenty people sit in pairs and paddle. At the front, one person sits and beats a big drum. At the back, another person stands and steers the boat.

For two months before the race, my dad and his team practiced three evenings a week. "The drum is the heart of the boat," he told me. "Everyone must paddle at the same time as the drum. If one person is late, the boat loses speed."

On the day of the race, thousands of people stood along the river. The boats waited in a line. When the start signal came, the drums began to beat, and the boats shot forward. The water flew everywhere. Everyone on the bank shouted and cheered.

Dad and his team came second. They were very happy, and that night we ate zongzi together, the traditional food of the festival. Next year, my dad wants to win. Maybe I will join the team for children.`,
      names: ["Dragon", "Boat", "Festival"],
      glossed: ["dragon", "narrow", "pairs", "paddle", "beats", "drum", "drums", "steers", "signal", "bank", "zongzi", "traditional"],
      questions: [
        [
          ["What does the person at the front do?", "前面的人做什么？"],
          ["Beats a big drum", "敲一面大鼓"],
          [
            ["Steers the boat", "掌舵"],
            ["Sleeps", "睡觉"],
          ],
          ['"At the front, one person sits and beats a big drum."', "前面坐着一个人敲大鼓。"],
        ],
        [
          ['What is "the heart of the boat"?', '什么是"船的心脏"？'],
          ["The drum", "鼓"],
          [
            ["The dragon head", "龙头"],
            ["The river", "河"],
          ],
          ['"The drum is the heart of the boat," he told me.', '他告诉我："鼓是船的心脏。"'],
        ],
        [
          ["Where did the team finish?", "这个队得了第几名？"],
          ["Second", "第二名"],
          [
            ["First", "第一名"],
            ["Last", "最后一名"],
          ],
          ['"Dad and his team came second."', "爸爸的队得了第二名。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-game-of-cricket",
      title: ["The Game of Cricket", "板球"],
      body: `My new classmate, Arjun, comes from India. On his first day, I asked him about his favorite sport. "Cricket!" he said. I did not know anything about cricket, so he taught me.

Cricket is played with a bat and a hard ball. There are two teams of eleven players. In the middle of a big grass field, there is a long, flat area called the pitch. At each end of the pitch, there are three small wooden sticks standing in the ground. These are called the wickets.

One player, the bowler, throws the ball toward the wicket. A player from the other team, the batter, stands in front of the wicket and tries to hit the ball. After hitting, the batters run between the two wickets to score runs. If the ball goes over the edge of the field, the team gets four or six runs. If the bowler hits the wicket, the batter is out.

Some cricket matches are short and last only three hours. But the longest kind of match, called a test match, can last five days!

Cricket is very popular in India, Pakistan, England, Australia and South Africa. In India, it is almost like a religion. Arjun says that more than one billion people follow it.`,
      names: ["Arjun", "India", "Pakistan", "England", "Australia", "South", "Africa"],
      glossed: [
        "cricket",
        "bat",
        "pitch",
        "wickets",
        "wicket",
        "bowler",
        "batter",
        "batters",
        "score",
        "runs",
        "edge",
        "matches",
        "religion",
        "billion",
      ],
      questions: [
        [
          ["What are the wickets?", "三柱门是什么？"],
          ["Three small wooden sticks at each end of the pitch", "球场两端的三根小木桩"],
          [
            ["The players", "球员"],
            ["The ball", "球"],
          ],
          [
            '"At each end of the pitch, there are three small wooden sticks standing in the ground. These are called the wickets."',
            "球场两端各有三根插在地上的小木桩，叫做三柱门。",
          ],
        ],
        [
          ["When is the batter out?", "击球手什么时候出局？"],
          ["If the bowler hits the wicket", "投球手击中三柱门时"],
          [
            ["When the batter runs", "击球手跑动时"],
            ["After one hour", "一个小时后"],
          ],
          ['"If the bowler hits the wicket, the batter is out."', "如果投球手击中三柱门，击球手就出局了。"],
        ],
        [
          ["How long can a test match last?", "一场测试赛能持续多久？"],
          ["Five days", "五天"],
          [
            ["Three hours", "三个小时"],
            ["One month", "一个月"],
          ],
          ['"The longest kind of match, called a test match, can last five days!"', "最长的比赛叫测试赛，可以持续五天！"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-a-game-for-tired-workers",
      title: ["A Game for Tired Workers", "给疲惫上班族的运动"],
      body: `In 1895, William Morgan was a sports teacher at a club in the United States. Many of the men at his club were businessmen. They wanted to exercise after work, but basketball was too rough and tiring for them. So Morgan invented a new, gentler game. Today we call it volleyball.

In volleyball, two teams of six players stand on two sides of a high net. They hit the ball over the net with their hands and arms. Each team can touch the ball three times before it must go back over. Usually the first touch stops the ball, the second sends it up, and the third hits it hard. If the ball touches the ground on your side, the other team gets a point.

Players must work together, because nobody can play the ball alone. Tall players are useful near the net, but small, quick players are important too.

Volleyball became an Olympic sport in 1964. The team of Chinese women is one of the best in the world. They have won the Olympic gold three times.

There is also beach volleyball. It is played on sand, with only two players on each team, and it is very popular in summer.`,
      names: ["William", "Morgan", "United", "States", "Olympic", "Chinese"],
      glossed: ["club", "businessmen", "exercise", "rough", "tiring", "invented", "gentler", "volleyball", "net", "popular"],
      questions: [
        [
          ["Who was volleyball made for at first?", "排球最初是为谁设计的？"],
          ["Businessmen who wanted a gentler game", "想要更温和运动的商人"],
          [
            ["Young children", "小孩子"],
            ["Olympic players", "奥运选手"],
          ],
          ['"So Morgan invented a new, gentler game."', "于是摩根发明了一种新的、更温和的运动。"],
        ],
        [
          ["How many times can a team touch the ball?", "一个队可以触球几次？"],
          ["Three times", "三次"],
          [
            ["Once", "一次"],
            ["Six times", "六次"],
          ],
          ['"Each team can touch the ball three times before it must go back over."', "每个队在把球打回去之前可以触球三次。"],
        ],
        [
          ["How many players are on a beach volleyball team?", "沙滩排球每队有几名队员？"],
          ["Two", "两名"],
          [
            ["Six", "六名"],
            ["Three", "三名"],
          ],
          [
            '"It is played on sand, with only two players on each team, and it is very popular in summer."',
            "它在沙子上进行，每队只有两名队员，在夏天很受欢迎。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-three-weeks-on-a-bike",
      title: ["Three Weeks on a Bike", "骑车三周"],
      body: `Every July, about one hundred and seventy riders start the most famous bike race in the world, the Tour de France. For three weeks, they ride around France. In all, they ride about three thousand five hundred kilometers.

The race began in 1903. A newspaper started it to sell more papers. It was a huge success, and it has happened almost every year since then.

The race has twenty-one stages, one for almost every day. There are only two rest days. Some stages are flat and fast. Others go up very high mountains, like the Alps. Riders climb for hours and then race down the other side at more than eighty kilometers an hour.

The person with the lowest total time after all the stages wins. During the race, the leader wears a yellow shirt. Everyone can see him easily.

Riders are part of teams. Most team members do not try to win. Instead, they help their leader. They ride in front of him so that he can rest behind them, out of the wind. They also bring him food and water.

Millions of people stand by the roads to watch. The race ends in Paris, on its most famous street.`,
      names: ["Tour", "de", "France", "Alps", "Paris"],
      glossed: ["riders", "kilometers", "newspaper", "success", "stages", "total", "leader", "members"],
      questions: [
        [
          ["How long is the Tour de France?", "环法自行车赛有多长？"],
          ["About three thousand five hundred kilometers", "大约三千五百公里"],
          [
            ["About three hundred kilometers", "大约三百公里"],
            ["About thirty-five kilometers", "大约三十五公里"],
          ],
          ['"In all, they ride about three thousand five hundred kilometers."', "他们一共要骑大约三千五百公里。"],
        ],
        [
          ["Why did the race begin?", "比赛为什么开始？"],
          ["A newspaper wanted to sell more papers", "一家报社想多卖报纸"],
          [
            ["The king wanted a race", "国王想看比赛"],
            ["Riders wanted to see France", "车手想看看法国"],
          ],
          ['"A newspaper started it to sell more papers."', "一家报社创办了它，为了多卖报纸。"],
        ],
        [
          ["What does the leader wear?", "领先者穿什么？"],
          ["A yellow shirt", "黄色上衣"],
          [
            ["A red hat", "红帽子"],
            ["A white shirt", "白色上衣"],
          ],
          ['"During the race, the leader wears a yellow shirt."', "比赛期间，领先者穿黄色上衣。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-eighteen-holes",
      title: ["Eighteen Holes", "十八个洞"],
      body: `In golf, players hit a small white ball with a long club. They try to hit it into a small hole in the ground, far away. The player who uses the fewest hits wins.

Golf began in Scotland more than five hundred years ago. The town of St Andrews is often called the home of golf. People have played there since the fifteenth century.

A golf course is a large area of grass. A normal course has eighteen holes. For each hole, a player starts in one place and hits the ball toward a flag. The flag shows where the hole is. The first hit can send the ball more than two hundred meters. The last hits are short and gentle, on very smooth grass called the green.

The course is not easy. There are trees, lakes and areas of sand. If your ball goes into the sand or the water, it is much harder to play.

Golf is unusual in one way: players often count their own hits, and they must be honest. Good players also stay quiet when others are hitting.

People of all ages can play golf. It is not fast, and you walk a lot. A round of eighteen holes can take about four hours.`,
      names: ["Scotland", "St", "Andrews"],
      glossed: [
        "golf",
        "club",
        "fewest",
        "hits",
        "fifteenth",
        "century",
        "course",
        "area",
        "areas",
        "normal",
        "toward",
        "flag",
        "meters",
        "gentle",
        "smooth",
        "unusual",
        "honest",
        "ages",
        "round",
      ],
      questions: [
        [
          ["How do you win at golf?", "高尔夫怎样才能赢？"],
          ["Use the fewest hits", "用最少的杆数"],
          [
            ["Hit the ball the farthest", "把球打得最远"],
            ["Finish first", "最先打完"],
          ],
          ['"The player who uses the fewest hits wins."', "用杆数最少的人赢。"],
        ],
        [
          ["Where did golf begin?", "高尔夫起源于哪里？"],
          ["In Scotland", "苏格兰"],
          [
            ["In China", "中国"],
            ["In America", "美国"],
          ],
          ['"Golf began in Scotland more than five hundred years ago."', "高尔夫五百多年前起源于苏格兰。"],
        ],
        [
          ["How long can a round of eighteen holes take?", "打一轮十八洞要多久？"],
          ["About four hours", "大约四个小时"],
          [
            ["About forty minutes", "大约四十分钟"],
            ["Two days", "两天"],
          ],
          ['"A round of eighteen holes can take about four hours."', "打一轮十八洞大约要四个小时。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-hiking-in-the-hills",
      title: ["Hiking in the Hills", "山间徒步"],
      body: `My uncle loves hiking. Last month, he took me on my first real hike in the hills outside our city. It was twelve kilometers long.

The night before, he helped me pack my backpack. "The most important things are water, food, a rain jacket and good shoes," he said. We also took a map, sun cream and a small first aid kit. "Never go hiking without telling someone where you are going," he said. So we told my mom our route.

We started at seven in the morning, when it was still cool. The path went up through a forest. It was steep, and soon I was breathing hard. My uncle said, "Walk slowly and take small steps. It is not a race." We stopped often to drink water.

After three hours, we reached the top of the hill. The view was wonderful. We could see our whole city, the river and other hills far away. We sat on a rock and ate our sandwiches.

On the way down, my uncle taught me the names of some trees and birds. He also picked up some rubbish that other people had left. "Leave nothing but footprints," he said.

When we got home, my legs were tired, but I felt great. Next month, we will try a longer hike.`,
      glossed: [
        "hiking",
        "hike",
        "backpack",
        "jacket",
        "cream",
        "kit",
        "route",
        "steep",
        "breathing",
        "steps",
        "view",
        "sandwiches",
        "rubbish",
        "footprints",
      ],
      questions: [
        [
          ["What did the uncle say are the most important things?", "叔叔说最重要的东西是什么？"],
          ["Water, food, a rain jacket and good shoes", "水、食物、雨衣和好鞋"],
          [
            ["A phone and a camera", "手机和相机"],
            ["Money and toys", "钱和玩具"],
          ],
          [
            '"The most important things are water, food, a rain jacket and good shoes," he said.',
            '他说："最重要的是水、食物、雨衣和好鞋。"',
          ],
        ],
        [
          ["Why did they tell Mom their route?", "他们为什么把路线告诉妈妈？"],
          ["You should never hike without telling someone where you go", "徒步一定要告诉别人去向"],
          [
            ["Mom wanted to come", "妈妈想来"],
            ["Mom had the map", "妈妈拿着地图"],
          ],
          ['"Never go hiking without telling someone where you are going," he said.', '他说："去徒步一定要告诉别人你去哪里。"'],
        ],
        [
          ['What does "Leave nothing but footprints" mean?', '"除了脚印什么也别留下"是什么意思？'],
          ["Do not leave rubbish in nature", "不要在大自然里留下垃圾"],
          [
            ["Walk without shoes", "光脚走路"],
            ["Run very fast", "跑得很快"],
          ],
          [
            "\"He also picked up some rubbish that other people had left. 'Leave nothing but footprints,' he said.\"",
            '他还捡起别人留下的垃圾，说："除了脚印什么也别留下。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-ten-meters-to-the-water",
      title: ["Ten Meters to the Water", "离水面十米"],
      body: `Imagine standing on a platform ten meters above a swimming pool. That is as high as a tall house. Then you jump, turn in the air two, three or even four times, and go into the water with almost no splash. This is diving.

Divers can jump from two boards. The springboard is one or three meters high, and it bends to push the diver up. The platform is hard and does not move. The highest one is ten meters.

From ten meters, divers hit the water at about fifty kilometers an hour. They have less than two seconds in the air. In that short time, they must do all their turns and then make their body straight.

Judges give points for each dive. They look at the start, the turns in the air and the entry into the water. A perfect entry makes very little splash. Divers call it a rip entry, because it sounds like someone tearing paper.

China is very strong in diving. For more than forty years, Chinese divers have won most of the Olympic gold medals in diving.

Divers start young, and they train very hard. They practice their turns on trampolines and in dry training halls before they try them over the water.`,
      names: ["China", "Chinese", "Olympic"],
      glossed: [
        "tearing",
        "imagine",
        "platform",
        "meters",
        "pool",
        "splash",
        "diving",
        "divers",
        "springboard",
        "bends",
        "diver",
        "kilometers",
        "straight",
        "judges",
        "dive",
        "entry",
        "perfect",
        "rip",
        "medals",
        "trampolines",
        "halls",
      ],
      questions: [
        [
          ["How high is the highest platform?", "最高的跳台有多高？"],
          ["Ten meters", "十米"],
          [
            ["Three meters", "三米"],
            ["One meter", "一米"],
          ],
          ['"The highest one is ten meters."', "最高的是十米。"],
        ],
        [
          ["How long are divers in the air from ten meters?", "从十米高处跳下，运动员在空中多久？"],
          ["Less than two seconds", "不到两秒"],
          [
            ["About ten seconds", "大约十秒"],
            ["About one minute", "大约一分钟"],
          ],
          ['"They have less than two seconds in the air."', "他们在空中不到两秒钟。"],
        ],
        [
          ["What does a perfect entry make?", "完美的入水会产生什么？"],
          ["Very little splash", "很小的水花"],
          [
            ["A big wave", "一个大浪"],
            ["A loud bang", "一声巨响"],
          ],
          ['"A perfect entry makes very little splash."', "完美的入水水花很小。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-badminton-in-the-park",
      title: ["Badminton in the Park", "公园里打羽毛球"],
      body: `In China, badminton is one of the most popular sports. You can see people playing it everywhere: in parks, in schoolyards and even in the street, with no net at all.

My dad and I play badminton in the park every Sunday morning. We bring two rackets and a few shuttlecocks. A shuttlecock is a small, light ball with feathers. A good one has sixteen goose feathers. Because it is so light, the wind can easily blow it away. That is why real games are played inside.

In a real game, there is a net in the middle of the court. You hit the shuttlecock over the net, and you win a point if it lands on the floor on the other side. The first player to get twenty-one points wins the game.

Badminton may look gentle, but it can be very fast. Top players hit the shuttlecock at more than four hundred kilometers an hour. That is faster than a racing car! Players must run, jump and turn very quickly.

Badminton has been an Olympic sport since 1992, and Chinese players have won many gold medals.

My dad is better than me, but last Sunday, I won a game for the first time. Next year, I want to join the school badminton club.`,
      names: ["China", "Olympic", "Chinese"],
      glossed: [
        "badminton",
        "schoolyards",
        "net",
        "rackets",
        "shuttlecocks",
        "shuttlecock",
        "feathers",
        "goose",
        "easily",
        "court",
        "lands",
        "gentle",
        "racing",
        "medals",
      ],
      questions: [
        [
          ["What is a good shuttlecock made with?", "好的羽毛球是用什么做的？"],
          ["Sixteen goose feathers", "十六根鹅毛"],
          [
            ["Plastic only", "只用塑料"],
            ["Paper", "纸"],
          ],
          ['"A good one has sixteen goose feathers."', "好的羽毛球有十六根鹅毛。"],
        ],
        [
          ["Why are real games played inside?", "正式比赛为什么在室内进行？"],
          ["The wind can easily blow the shuttlecock away", "风容易把球吹走"],
          [
            ["It is too hot outside", "外面太热"],
            ["People want to watch TV", "人们想看电视"],
          ],
          [
            '"Because it is so light, the wind can easily blow it away. That is why real games are played inside."',
            "因为它很轻，风很容易把它吹走，所以正式比赛在室内进行。",
          ],
        ],
        [
          ["How many points do you need to win a game?", "赢一局需要多少分？"],
          ["Twenty-one", "二十一分"],
          [
            ["Sixteen", "十六分"],
            ["Four hundred", "四百分"],
          ],
          ['"The first player to get twenty-one points wins the game."', "先得到二十一分的选手赢得这一局。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-swords-and-masks",
      title: ["Swords and Masks", "剑与面罩"],
      body: `Fencing is a sport of fighting with swords. Hundreds of years ago, people in Europe fought with real swords. Today, the swords are thin and have no sharp edges, and fencing is a safe sport.

Two fencers stand face to face on a long, narrow strip. They wear white clothes, a thick jacket and a mask made of metal net. They try to touch each other with the tip of the sword. Each touch gets a point.

Fencers can use three swords. With the foil and the épée, you score by touching with the tip. With the sabre, you can also score by touching with the side of the sword. The rules about where you can touch are different for each sword. With the épée, you can touch any part of the body, even the foot.

The touches are often too fast for people to see. So the swords and the jackets are connected by wires to a machine. When a fencer scores, a light comes on.

Fencing needs a fast body and a fast mind. Fencers must think a few moves ahead, like in chess. That is why people sometimes call it "physical chess".

Fencing has been in every modern Olympic Games since the first one in 1896.`,
      names: ["Europe", "Olympic", "Games"],
      glossed: [
        "swords",
        "fencing",
        "sword",
        "sharp",
        "edges",
        "fencers",
        "fencer",
        "narrow",
        "strip",
        "jacket",
        "jackets",
        "mask",
        "metal",
        "net",
        "tip",
        "foil",
        "épée",
        "sabre",
        "score",
        "scores",
        "rules",
        "connected",
        "wires",
        "machine",
        "moves",
        "ahead",
        "physical",
        "modern",
      ],
      questions: [
        [
          ["How do fencers get a point?", "击剑运动员怎样得分？"],
          ["They touch the other fencer with the sword", "用剑碰到对手"],
          [
            ["They push the other fencer out", "把对手推出去"],
            ["They take the sword of the other fencer", "夺走对手的剑"],
          ],
          ['"They try to touch each other with the tip of the sword."', "他们试图用剑尖碰到对方。"],
        ],
        [
          ["Why are the swords connected to a machine?", "剑为什么连着一台机器？"],
          ["The touches are too fast to see", "刺中的动作太快，看不清"],
          [
            ["To make the swords heavier", "让剑更重"],
            ["To play music", "播放音乐"],
          ],
          ['"The touches are often too fast for people to see."', "刺中的动作常常快得人看不清。"],
        ],
        [
          ['Why do people call fencing "physical chess"?', "人们为什么把击剑叫“身体的象棋”？"],
          ["Fencers must think a few moves ahead", "运动员要提前想好几步"],
          [
            ["It is played on a chess board", "在棋盘上比赛"],
            ["Fencers sit down", "运动员坐着"],
          ],
          ['"Fencers must think a few moves ahead, like in chess."', "击剑运动员要像下棋一样提前想好几步。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-ten-pins-and-a-heavy-ball",
      title: ["Ten Pins and a Heavy Ball", "十个瓶和一个重球"],
      body: `On Saturday afternoons, the bowling center near my home is always full. Families, friends and old people all come to play. It is an easy sport to start, and it is fun for everyone.

In bowling, you roll a heavy ball down a long, smooth lane. At the end of the lane, there are ten white pins standing in a triangle. You try to knock down as many pins as you can.

The ball has three holes, for your thumb and two fingers. Balls have different weights, so you can choose one that is right for you. Everyone wears special shoes, because normal shoes can damage the shiny floor.

A game has ten frames. In each frame, you have two tries to knock down all ten pins. If you knock them all down with your first ball, it is called a strike. If you need both balls, it is called a spare. Strikes and spares give you extra points. The highest possible score is three hundred. To get it, you need twelve strikes in a row!

There are gutters on both sides of the lane. If your ball goes into one, you get no points. For young children, the center can put up bumpers, so the ball always stays on the lane.`,
      glossed: [
        "bowling",
        "roll",
        "smooth",
        "lane",
        "pins",
        "triangle",
        "knock",
        "thumb",
        "weights",
        "normal",
        "damage",
        "shiny",
        "frames",
        "frame",
        "tries",
        "strike",
        "spare",
        "strikes",
        "spares",
        "extra",
        "possible",
        "score",
        "row",
        "gutters",
        "bumpers",
      ],
      questions: [
        [
          ["How many pins are there?", "有多少个球瓶？"],
          ["Ten", "十个"],
          [
            ["Three", "三个"],
            ["Twelve", "十二个"],
          ],
          ['"At the end of the lane, there are ten white pins standing in a triangle."', "球道尽头有十个白色球瓶，排成三角形。"],
        ],
        [
          ["What is a strike?", "全中是什么？"],
          ["Knocking down all the pins with the first ball", "第一球就打倒所有球瓶"],
          [
            ["Missing all the pins", "一个球瓶都没打中"],
            ["Putting the ball in the gutter", "球掉进边沟"],
          ],
          ['"If you knock them all down with your first ball, it is called a strike."', "如果你第一球就把它们全部打倒，叫作全中。"],
        ],
        [
          ["Why does everyone wear special shoes?", "为什么每个人都穿专用的鞋？"],
          ["Normal shoes can damage the floor", "普通的鞋会损坏地板"],
          [
            ["They make you run fast", "让你跑得快"],
            ["They look nice", "好看"],
          ],
          [
            '"Everyone wears special shoes, because normal shoes can damage the shiny floor."',
            "每个人都穿专用的鞋，因为普通的鞋会损坏光亮的地板。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-learning-archery",
      title: ["Learning Archery", "学射箭"],
      body: `This summer, I took an archery class at the sports center. Archery is shooting arrows with a bow at a target. It is one of the oldest sports in the world. Long ago, people used bows and arrows to hunt and to fight. Today, it is an Olympic sport.

On the first day, our coach, Ms Wang, told us the safety rules. "Never point an arrow at a person. Only shoot when I say so. And never run to get your arrows until everyone has finished." Then she showed us how to stand: feet apart, body turned to the side, head turned to the target.

The target has ten rings. The small yellow center is worth ten points. The other rings are worth less. At first, we stood only ten meters from the target. My first arrow did not even hit it! It went into the grass. Ms Wang said, "Don't pull with your arm. Use your back."

By the end of the week, I could hit the target almost every time, and once I hit the yellow center. Everyone clapped!

In the Olympics, archers shoot from seventy meters away. That is longer than half a football field. To hit the center from there, you need strong muscles, good eyes and a very calm mind.`,
      names: ["Ms", "Wang", "Olympic", "Olympics"],
      glossed: [
        "archery",
        "arrows",
        "arrow",
        "bow",
        "bows",
        "target",
        "hunt",
        "coach",
        "safety",
        "apart",
        "rings",
        "worth",
        "clapped",
        "archers",
        "muscles",
        "calm",
      ],
      questions: [
        [
          ["What is archery?", "什么是射箭？"],
          ["Shooting arrows with a bow at a target", "用弓把箭射向靶子"],
          [
            ["Throwing a ball into a net", "把球扔进网里"],
            ["Running around a field", "绕着场地跑"],
          ],
          ['"Archery is shooting arrows with a bow at a target."', "射箭就是用弓把箭射向靶子。"],
        ],
        [
          ["Which is one of the safety rules?", "下面哪一条是安全规则？"],
          ["Never point an arrow at a person", "永远不要用箭对着人"],
          [
            ["Always run to get your arrows", "总是跑去捡箭"],
            ["Shoot whenever you want", "想射就射"],
          ],
          ['"Never point an arrow at a person."', "永远不要用箭对着人。"],
        ],
        [
          ["How far away do Olympic archers shoot from?", "奥运会射箭选手在多远处射箭？"],
          ["Seventy meters", "七十米"],
          [
            ["Ten meters", "十米"],
            ["Half a meter", "半米"],
          ],
          ['"In the Olympics, archers shoot from seventy meters away."', "在奥运会上，射箭选手在七十米外射箭。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-the-way-of-the-foot-and-fist",
      title: ["The Way of the Foot and Fist", "脚与拳之道"],
      body: `Taekwondo is a martial art from Korea. Its name means "the way of the foot and fist". It is famous for its high, fast kicks. Today, about eighty million people practice it in more than two hundred countries.

In taekwondo, you use your hands and feet, but kicks are the most important. Players learn kicks to the front, to the side and behind them. Some kicks are done while turning or jumping.

Students wear a white uniform and a belt. A beginner wears a white belt. As students learn more, they get yellow, green, blue and red belts. A black belt shows that a student has studied for many years.

Taekwondo is not only about fighting. Students learn respect. They bow to their teacher and to each other. They also learn to control their bodies and their minds.

In competitions, two players wear helmets and body protectors. These have sensors inside. When a kick or a punch hits the body protector hard enough, it gives a point. Kicks to the head give more points.

Taekwondo has been an Olympic sport since 2000.

Many children start when they are five or six years old. It makes them stronger, more flexible and more confident.`,
      names: ["Korea", "Olympic"],
      glossed: [
        "taekwondo",
        "fist",
        "martial",
        "kicks",
        "uniform",
        "belt",
        "beginner",
        "belts",
        "respect",
        "bow",
        "control",
        "competitions",
        "helmets",
        "protectors",
        "protector",
        "sensors",
        "kick",
        "punch",
        "flexible",
        "confident",
      ],
      questions: [
        [
          ["What is taekwondo famous for?", "跆拳道以什么出名？"],
          ["High, fast kicks", "又高又快的踢腿"],
          [
            ["Throwing people", "摔人"],
            ["Swimming", "游泳"],
          ],
          ['"It is famous for its high, fast kicks."', "它以又高又快的踢腿而出名。"],
        ],
        [
          ["What belt does a beginner wear?", "初学者系什么颜色的腰带？"],
          ["A white belt", "白带"],
          [
            ["A black belt", "黑带"],
            ["A red belt", "红带"],
          ],
          ['"A beginner wears a white belt."', "初学者系白带。"],
        ],
        [
          ["How do the protectors give points?", "护具怎样计分？"],
          ["They have sensors inside", "里面有感应器"],
          [
            ["A judge writes on them", "裁判在上面写字"],
            ["They change color", "它们会变色"],
          ],
          ['"These have sensors inside."', "它们里面有感应器。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-ultimate-frisbee",
      title: ["Ultimate Frisbee", "极限飞盘"],
      body: `When people hear "frisbee", they often think of a dog catching a plastic disc in the park. But there is also a team sport with a frisbee. It is called Ultimate, and it is becoming popular in schools around the world.

Two teams of seven players play on a long field with an end zone at each end. To score a point, you must catch the disc in the end zone of the other team. There is one big rule: you cannot run with the disc. When you catch it, you must stop and throw it to a teammate within ten seconds. The other team tries to catch it or knock it down.

Ultimate has another special thing. In most games, there is no referee! The players decide on fouls themselves. If you think someone pushed you, you call "Foul!" and the two players talk about it. Players must be honest and fair. This is called the "spirit of the game". At the end of a game, teams often stand in a circle and talk about the game together.

Our PE teacher started an Ultimate club last year. At first, I could not throw the disc straight. Now I can throw it thirty meters. I love it because everyone must work together, and nobody can win alone.`,
      names: ["Ultimate", "PE"],
      glossed: [
        "frisbee",
        "plastic",
        "disc",
        "zone",
        "score",
        "teammate",
        "knock",
        "referee",
        "fouls",
        "foul",
        "honest",
        "spirit",
        "straight",
      ],
      questions: [
        [
          ["How do you score a point in Ultimate?", "极限飞盘怎样得分？"],
          ["Catch the disc in the end zone of the other team", "在对方的得分区接住飞盘"],
          [
            ["Kick the disc into a goal", "把飞盘踢进球门"],
            ["Run with the disc to the line", "拿着飞盘跑到线上"],
          ],
          ['"To score a point, you must catch the disc in the end zone of the other team."', "要得分，你必须在对方的得分区接住飞盘。"],
        ],
        [
          ["What must you do when you catch the disc?", "接住飞盘后必须怎么做？"],
          ["Stop and throw it to a teammate within ten seconds", "停下并在十秒内传给队友"],
          [
            ["Run as fast as you can", "尽快跑"],
            ["Give it to the referee", "交给裁判"],
          ],
          ['"When you catch it, you must stop and throw it to a teammate within ten seconds."', "接住后你必须停下，并在十秒内传给队友。"],
        ],
        [
          ["Who decides on fouls in most games?", "大多数比赛中谁来判犯规？"],
          ["The players themselves", "球员自己"],
          [
            ["The referee", "裁判"],
            ["The teachers", "老师"],
          ],
          ['"In most games, there is no referee! The players decide on fouls themselves."', "大多数比赛没有裁判！球员自己判定犯规。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-one-breath-in-kabaddi",
      title: ["One Breath in Kabaddi", "卡巴迪的一口气"],
      body: `Kabaddi is a very old sport from India. It does not need a ball, a net or any special equipment. You only need a flat field and two teams of seven players. It is very popular in India, Bangladesh, Pakistan and Iran.

The game is a mix of tag and wrestling. The field is divided into two halves. One player, called the raider, runs into the half of the other team. While he is there, he must keep saying "kabaddi, kabaddi, kabaddi" without stopping to breathe. This shows that he is holding his breath.

The raider tries to touch one or more players of the other team, and then run back to his own half. For each player he touches, his team gets a point. The other team tries to catch him and hold him down, so that he cannot get back. If they stop him, they get a point.

The raider must get back before he runs out of breath. In modern games, there is also a time limit of thirty seconds for each raid.

Kabaddi needs speed, strength and teamwork. The players must be very fit.

Today, kabaddi has professional leagues, and big games are shown on TV to millions of people.`,
      names: ["India", "Bangladesh", "Pakistan", "Iran"],
      glossed: [
        "kabaddi",
        "breath",
        "net",
        "equipment",
        "field",
        "popular",
        "tag",
        "wrestling",
        "divided",
        "halves",
        "raider",
        "breathe",
        "modern",
        "limit",
        "raid",
        "strength",
        "teamwork",
        "fit",
        "professional",
        "leagues",
      ],
      questions: [
        [
          ["How many players are on a kabaddi team?", "卡巴迪每队有几名队员？"],
          ["Seven", "七名"],
          [
            ["Eleven", "十一名"],
            ["Five", "五名"],
          ],
          ['"You only need a flat field and two teams of seven players."', "你只需要一块平地和两支各七人的队伍。"],
        ],
        [
          ['Why does the raider keep saying "kabaddi"?', "进攻者为什么一直说“卡巴迪”？"],
          ["It shows he is holding his breath", "表明他在屏住呼吸"],
          [
            ["It is the name of his team", "那是他队伍的名字"],
            ["To make people laugh", "为了逗人笑"],
          ],
          ['"This shows that he is holding his breath."', "这表明他在屏住呼吸。"],
        ],
        [
          ["How long can each raid last in modern games?", "现代比赛中每次进攻能持续多久？"],
          ["Thirty seconds", "三十秒"],
          [
            ["Three minutes", "三分钟"],
            ["Ten seconds", "十秒"],
          ],
          ['"In modern games, there is also a time limit of thirty seconds for each raid."', "现代比赛中，每次进攻还有三十秒的时间限制。"],
        ],
      ],
    }),
    passage({
      id: "a2-sports-passing-backwards",
      title: ["Passing Backwards", "向后传球"],
      body: `Rugby is a team game that started in England almost two hundred years ago. It is now popular in many countries, like New Zealand, South Africa, Wales, France and Fiji.

Rugby is played with a ball like an egg. There are fifteen players on each team. Players can run with the ball in their hands, and they can kick it. To score, a player must carry the ball over the line at the end of the field and touch it down on the ground. This is called a try, and it gets five points. Teams can also score by kicking the ball between two tall posts.

The strangest rule is about passing. You can throw the ball to a teammate, but only backwards or to the side, never forwards. So the team must move forward as a line, together.

Players stop each other with tackles. They grab the player with the ball and pull him to the ground. Players must learn to tackle safely.

But rugby has a strong tradition of respect. Players must not argue with the referee. After the game, the two teams often shake hands, and sometimes they eat together.

New Zealand players are famous for the haka, a Maori dance they do before games.`,
      names: ["England", "New", "Zealand", "South", "Africa", "Wales", "France", "Fiji", "Maori"],
      glossed: [
        "rugby",
        "popular",
        "kick",
        "score",
        "field",
        "try",
        "posts",
        "strangest",
        "rule",
        "passing",
        "teammate",
        "backwards",
        "forwards",
        "forward",
        "tackles",
        "grab",
        "tackle",
        "safely",
        "tradition",
        "respect",
        "argue",
        "referee",
        "haka",
      ],
      questions: [
        [
          ["How many players are on a rugby team?", "橄榄球队有多少名队员？"],
          ["Fifteen", "十五名"],
          [
            ["Eleven", "十一名"],
            ["Seven", "七名"],
          ],
          ['"There are fifteen players on each team."', "每队有十五名队员。"],
        ],
        [
          ["Which way can you throw the ball?", "球可以往哪个方向传？"],
          ["Only backwards or to the side", "只能向后或向旁边"],
          [
            ["Only forwards", "只能向前"],
            ["Any way", "任何方向"],
          ],
          [
            '"You can throw the ball to a teammate, but only backwards or to the side, never forwards."',
            "你可以把球传给队友，但只能向后或向旁边，绝不能向前。",
          ],
        ],
        [
          ["What is the haka?", "哈卡舞是什么？"],
          ["A Maori dance before games", "赛前跳的毛利舞蹈"],
          [
            ["A kind of kick", "一种踢法"],
            ["The name of the ball", "球的名字"],
          ],
          [
            '"New Zealand players are famous for the haka, a Maori dance they do before games."',
            "新西兰队员以哈卡舞闻名，这是他们赛前跳的一种毛利舞蹈。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-sports-riding-the-snow",
      title: ["Riding the Snow", "在雪上滑行"],
      body: `Snowboarding is like surfing, but on snow. You stand on one wide board with both feet, and you ride down a mountain. It is younger than skiing, but it is very popular, especially with young people.

The first snowboards were made in the United States about sixty years ago. People wanted to bring the feeling of surfing to the mountains in winter.

On a snowboard, your feet are fixed to the board with bindings. You stand sideways, not facing forward. To turn, you lean on your toes or your heels. This moves the edge of the board into the snow.

Learning to snowboard can be hard at first. You will fall many times, and it can hurt. That is why beginners should wear a helmet and wrist guards. Many people say the first two or three days are difficult, but after that, it becomes much easier and great fun.

Snowboarders do different things. Some riders race down the mountain. Others do jumps and tricks in a snow park. In the halfpipe, riders go up the walls of a long U-shaped channel of snow, fly into the air and turn.

Snowboarding became an Olympic sport in 1998.`,
      names: ["United", "States", "Olympic"],
      glossed: [
        "snowboarders",
        "snowboarding",
        "surfing",
        "skiing",
        "popular",
        "especially",
        "snowboards",
        "bindings",
        "sideways",
        "facing",
        "forward",
        "lean",
        "toes",
        "heels",
        "edge",
        "snowboard",
        "beginners",
        "helmet",
        "wrist",
        "guards",
        "riders",
        "tricks",
        "halfpipe",
        "U-shaped",
        "channel",
      ],
      questions: [
        [
          ["How do you stand on a snowboard?", "在单板上怎样站？"],
          ["Sideways", "侧着站"],
          [
            ["Facing forward", "面朝前"],
            ["On one foot", "单脚站"],
          ],
          ['"You stand sideways, not facing forward."', "你侧着站，不是面朝前。"],
        ],
        [
          ["What should beginners wear?", "初学者应该戴什么？"],
          ["A helmet and wrist guards", "头盔和护腕"],
          [
            ["A swimsuit", "泳衣"],
            ["A big coat only", "只穿一件大衣"],
          ],
          ['"That is why beginners should wear a helmet and wrist guards."', "所以初学者应该戴头盔和护腕。"],
        ],
        [
          ["When did snowboarding become an Olympic sport?", "单板滑雪什么时候成为奥运项目？"],
          ["In 1998", "1998年"],
          [
            ["In 1960", "1960年"],
            ["Last year", "去年"],
          ],
          ['"Snowboarding became an Olympic sport in 1998."', "单板滑雪在1998年成为奥运项目。"],
        ],
      ],
    }),
  ],
};
