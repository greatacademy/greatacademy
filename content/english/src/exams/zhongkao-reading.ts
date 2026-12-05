// The reading unit of Zhongkao English: eight texts of about 200 to 300 words in the words of A2 and below, each
// with four multiple-choice questions like those of the reading comprehension of the paper: a notice, an email,
// stories, and texts on school life, nature and science. Every text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/a2/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const facts = ["main-idea", "supporting-details"];
const reasons = ["making-inferences", "supporting-details"];

/** zhongkaoReading is the reading unit of the Zhongkao English course. */
export const zhongkaoReading: ReadingUnitDef = {
  id: "zhongkao-reading",
  title: t("Zhongkao Reading", "中考阅读"),
  passages: [
    passage({
      id: "zhongkao-reading-sports-day",
      title: ["Sports Day at Green Hill School", "绿山学校运动会"],
      body: `Green Hill School will hold its Sports Day on Friday, October 18. All students are welcome to take part.

**Events**

There are running races of 100 meters, 400 meters and 800 meters, the long jump and the high jump. Each class will also send a team of four students to the relay race at the end of the day. Every student may join no more than two events.

**Time and Place**

The games will start at 8:30 in the morning on the school playground and finish at about 4:00 in the afternoon. Lunch will be served in the dining hall from 12:00 to 1:00.

**What to Bring**

Please wear your school sports clothes and running shoes. Bring a bottle of water and a hat, because it may be sunny. Don't bring your mobile phone to the playground.

**How to Join**

Give your name to your PE teacher before Friday, October 11. Students who don't take part in any event can help as volunteers. They will give out water, write down the results or help the teachers at the finish line.

If it rains, Sports Day will move to the next Monday. Let's have a happy and safe day together!`,
      grammar: facts,
      questions: [
        [
          ["When should students give their names to the PE teacher?", "学生应该在什么时候之前把名字交给体育老师？"],
          ["Before October 11.", "10 月 11 日之前。"],
          [
            ["Before October 18.", "10 月 18 日之前。"],
            ["On the morning of Sports Day.", "运动会当天上午。"],
            ["After the relay race.", "接力赛之后。"],
          ],
          [
            'The notice says: "Give your name to your PE teacher before Friday, October 11." October 18 is Sports Day itself.',
            "通知说：“在 10 月 11 日星期五之前把名字交给体育老师。”10 月 18 日是运动会当天。",
          ],
        ],
        [
          ["How many events can one student join at most?", "一名学生最多可以参加几个项目？"],
          ["Two.", "两个。"],
          [
            ["One.", "一个。"],
            ["Three.", "三个。"],
            ["Four.", "四个。"],
          ],
          [
            '"Every student may join no more than two events." Four is the number of students in a relay team.',
            "文中说“每名学生最多参加两个项目”。四是接力队的人数，不是项目数。",
          ],
        ],
        [
          ["What can students who don't run or jump do on Sports Day?", "不参加跑跳比赛的学生运动会那天可以做什么？"],
          ["Help as volunteers.", "当志愿者帮忙。"],
          [
            ["Stay at home.", "待在家里。"],
            ["Use their phones on the playground.", "在操场上用手机。"],
            ["Have lunch at 11:00.", "11 点吃午饭。"],
          ],
          [
            'The notice says such students "can help as volunteers": they give out water, write down results or help at the finish line.',
            "通知说这些学生“可以当志愿者”：发水、记录成绩或在终点帮老师。",
          ],
        ],
        [
          ["What will happen if it rains on October 18?", "如果 10 月 18 日下雨会怎样？"],
          ["Sports Day will move to the next Monday.", "运动会改到下周一。"],
          [
            ["The games will be held in the dining hall.", "比赛改在食堂举行。"],
            ["Only the relay race will take place.", "只举行接力赛。"],
            ["Sports Day will be cancelled.", "运动会取消。"],
          ],
          ['The last part says: "If it rains, Sports Day will move to the next Monday."', "最后一段说：“如果下雨，运动会改到下周一。”"],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-the-new-student",
      title: ["The New Student", "新同学"],
      body: `When Lily moved to a new city with her parents, she had to change schools in the middle of the year. On her first day, she sat at the back of the classroom and said nothing. Everyone already had friends, and nobody seemed to notice her.

At lunch she ate alone. In the afternoon there was an art lesson, and the teacher asked the students to draw their favorite place. Lily drew the small river near her old home, with her grandfather fishing under a tree. She worked quietly and carefully.

When the lesson ended, a girl called Mei walked over. "Wow, your picture is beautiful," she said. "Did you learn to draw somewhere?" Lily smiled for the first time that day. "My grandfather taught me," she answered. "He says you should look at a thing for a long time before you draw it."

Mei told Lily about the school art club. It met every Wednesday after school, and they needed someone to help paint the walls of the library. "Why don't you come with me?" Mei asked.

That Wednesday, Lily went to the club. By the end of the month she had four new friends, and her painting of the river was on the library wall. She still missed her old home, but the new school didn't feel so strange anymore.`,
      grammar: reasons,
      names: ["Lily", "Mei"],
      questions: [
        [
          ["How did Lily feel on her first day?", "莉莉第一天感觉怎样？"],
          ["Lonely.", "孤单。"],
          [
            ["Excited.", "兴奋。"],
            ["Angry.", "生气。"],
            ["Proud.", "骄傲。"],
          ],
          [
            "She sat at the back, said nothing and ate lunch alone, and nobody seemed to notice her. All of this shows she felt lonely.",
            "她坐在最后、一言不发、独自吃午饭，没人注意到她。这些都说明她很孤单。",
          ],
        ],
        [
          ["Who taught Lily to draw?", "谁教莉莉画画？"],
          ["Her grandfather.", "她的爷爷。"],
          [
            ["Mei.", "梅。"],
            ["Her art teacher.", "她的美术老师。"],
            ["Her mother.", "她的妈妈。"],
          ],
          ['Lily answers Mei: "My grandfather taught me."', "莉莉回答梅：“是我爷爷教我的。”"],
        ],
        [
          ["Why did Mei ask Lily to come to the art club?", "梅为什么请莉莉参加美术社？"],
          ["She liked Lily's picture, and the club needed help.", "她喜欢莉莉的画，而且社团需要人帮忙。"],
          [
            ["Lily asked her to.", "莉莉请她这样做。"],
            ["The teacher told her to.", "老师让她这样做。"],
            ["Lily had no lunch.", "莉莉没有午饭吃。"],
          ],
          [
            'Mei praised the picture, then said the club "needed someone to help paint the walls of the library".',
            "梅先称赞了那幅画，然后说社团“需要有人帮忙画图书馆的墙”。",
          ],
        ],
        [
          ["What is the story mainly about?", "这个故事主要讲了什么？"],
          ["How a new student found friends through drawing.", "一个新同学怎样通过画画交到朋友。"],
          [
            ["How to draw a river.", "怎样画一条河。"],
            ["Why Lily's family moved.", "莉莉一家为什么搬家。"],
            ["How a library was built.", "一座图书馆是怎样建成的。"],
          ],
          [
            "The story begins with Lily alone and ends with four new friends; her drawing is what changes things. The other choices are small parts or not in the story.",
            "故事开头莉莉孤身一人，结尾有了四个新朋友，改变这一切的是她的画。其他选项只是小细节或文中没有。",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-busy-bees",
      title: ["Busy Bees", "忙碌的蜜蜂"],
      body: `Bees are small, but they are very important to people. About one third of the food we eat depends on them.

When a bee visits a flower, it drinks a sweet liquid inside the flower. At the same time, a fine yellow powder from the flower sticks to its body. When the bee flies to the next flower, some of this powder falls off. This helps the plant make seeds and fruit. Without bees, many fruits and vegetables, such as apples, strawberries and tomatoes, would be hard to grow.

Bees live together in large groups. One group can have more than fifty thousand bees, but only one of them is the queen. Her job is to lay eggs. The other bees clean the home, look after the babies, protect the group and collect food.

Bees also have a clever way to share information. When a bee finds a field of flowers, it flies back home and does a special "dance". The dance tells the other bees which way to fly and how far to go.

Sadly, the number of bees is falling in many parts of the world. People are cutting down wild areas, and some chemicals used on farms can kill bees. We can help them by planting flowers in our gardens and on our balconies, and by not using chemicals on our plants.`,
      grammar: facts,
      questions: [
        [
          ["How much of our food depends on bees?", "我们的食物有多少依靠蜜蜂？"],
          ["About one third.", "大约三分之一。"],
          [
            ["About half.", "大约一半。"],
            ["Almost all.", "几乎全部。"],
            ["Very little.", "很少。"],
          ],
          [
            'The first paragraph says: "About one third of the food we eat depends on them."',
            "第一段说：“我们吃的食物大约三分之一依靠它们。”",
          ],
        ],
        [
          ["What is the queen bee's job?", "蜂王的工作是什么？"],
          ["To lay eggs.", "产卵。"],
          [
            ["To collect food.", "采集食物。"],
            ["To clean the home.", "打扫蜂巢。"],
            ["To protect the group.", "保护蜂群。"],
          ],
          [
            'The text says of the queen: "Her job is to lay eggs." The other jobs belong to the other bees.',
            "文中说蜂王“的工作是产卵”，其他工作由别的蜜蜂做。",
          ],
        ],
        [
          ['Why does a bee do a "dance"?', "蜜蜂为什么“跳舞”？"],
          ["To show other bees where the flowers are.", "告诉其他蜜蜂花在哪里。"],
          [
            ["To make the queen happy.", "让蜂王高兴。"],
            ["To keep warm in winter.", "冬天取暖。"],
            ["To frighten other animals.", "吓走别的动物。"],
          ],
          [
            "The dance tells the other bees which way to fly and how far to go, that is, where the field of flowers is.",
            "舞蹈告诉其他蜜蜂往哪个方向飞、飞多远，也就是花田在哪里。",
          ],
        ],
        [
          ["What does the writer want readers to do in the last paragraph?", "作者在最后一段希望读者做什么？"],
          ["Help protect bees.", "帮助保护蜜蜂。"],
          [
            ["Keep bees at home.", "在家养蜜蜂。"],
            ["Stop eating fruit.", "不再吃水果。"],
            ["Buy more chemicals.", "多买化学品。"],
          ],
          [
            "After saying bee numbers are falling, the writer tells us how we can help them: plant flowers and use no chemicals.",
            "作者先说蜜蜂数量在减少，然后告诉我们怎样帮助它们：种花、不用化学品。",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-an-email-from-london",
      title: ["An Email from London", "来自伦敦的邮件"],
      body: `Dear Wang Fang,

Thank you for your last email and the photos of your school. Your classroom looks very bright!

I want to tell you about my school day here in London. School starts at 8:45, so I get up at 7:30. I usually walk to school with my brother, because it is only ten minutes away. We have five lessons a day. My favorite subject is history, because our teacher tells us stories about kings and queens of long ago. I'm not very good at science, but I'm getting better.

At lunchtime, most students eat in the school dining room. Some bring sandwiches from home. I usually have pasta or soup. After lunch we have a short break, and my friends and I play football on the field.

School finishes at 3:30. On Tuesdays I stay for the music club, where I'm learning the violin. On Thursdays I go swimming with my mother.

You told me that you have classes on Saturday mornings. Is that true? We don't have school at the weekend, so I often visit my grandparents or go to the park.

Next summer my family is going to visit China. I hope we can meet then! Could you tell me some places I should see in your city?

Best wishes,
Emma`,
      grammar: reasons,
      names: ["Wang", "Fang", "Emma"],
      questions: [
        [
          ["How does Emma usually go to school?", "艾玛通常怎样去上学？"],
          ["On foot.", "步行。"],
          [
            ["By bus.", "坐公交车。"],
            ["By car.", "坐汽车。"],
            ["By bike.", "骑自行车。"],
          ],
          ['Emma writes: "I usually walk to school with my brother."', "艾玛写道：“我通常和弟弟走路去上学。”"],
        ],
        [
          ["Why does Emma like history?", "艾玛为什么喜欢历史？"],
          ["The teacher tells stories about the past.", "老师讲过去的故事。"],
          [
            ["It is the easiest subject.", "它是最容易的科目。"],
            ["She is very good at science.", "她科学很好。"],
            ["It is her first lesson.", "它是她的第一节课。"],
          ],
          [
            'She says it is her favorite "because our teacher tells us stories about kings and queens of long ago".',
            "她说喜欢历史“是因为老师给我们讲很久以前国王和王后的故事”。",
          ],
        ],
        [
          ["What does Emma do on Thursdays after school?", "艾玛星期四放学后做什么？"],
          ["She goes swimming.", "去游泳。"],
          [
            ["She learns the violin.", "学小提琴。"],
            ["She plays football.", "踢足球。"],
            ["She visits her grandparents.", "看望祖父母。"],
          ],
          [
            '"On Thursdays I go swimming with my mother." The violin is on Tuesdays, and she visits her grandparents at the weekend.',
            "“星期四我和妈妈去游泳。”小提琴在星期二，看望祖父母是在周末。",
          ],
        ],
        [
          ["What does Emma ask Wang Fang for at the end?", "艾玛在信的最后请王芳做什么？"],
          ["Ideas of places to visit in her city.", "推荐她所在城市值得去的地方。"],
          [
            ["Photos of her family.", "她家人的照片。"],
            ["Help with science homework.", "帮忙做科学作业。"],
            ["A plan for her summer holiday.", "她的暑假计划。"],
          ],
          [
            'Emma ends: "Could you tell me some places I should see in your city?"',
            "艾玛在结尾问：“你能告诉我你们城市里有哪些地方值得去吗？”",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-why-we-need-sleep",
      title: ["Why We Need Sleep", "我们为什么需要睡眠"],
      body: `We spend about one third of our lives asleep. But what does sleep do for us?

First, sleep helps our body grow and get better. While we sleep, the body repairs itself after a busy day. This is why doctors say that young people, who are still growing, need more sleep than adults. Students of your age need about nine hours every night.

Second, sleep is important for learning. During the day our brain takes in a lot of new information. At night it sorts this information and keeps the important parts. Scientists found that students who slept well after a lesson remembered more the next day than students who stayed up late.

Third, sleep affects how we feel. After a bad night, people are more easily angry or sad, and they find it hard to pay attention in class.

Many students today don't get enough sleep. They do homework late, or they look at their phones in bed. The light from the screen tells the brain that it is still daytime, so it becomes harder to fall asleep.

Here are some simple tips. Go to bed at the same time every night, even at the weekend. Put your phone away an hour before bed. Don't drink coffee or tea in the evening. A good night's sleep is one of the best things you can do for your health and your studies.`,
      grammar: facts,
      questions: [
        [
          ["How many hours of sleep do students need every night?", "学生每晚需要睡几个小时？"],
          ["About nine hours.", "大约九个小时。"],
          [
            ["About six hours.", "大约六个小时。"],
            ["About seven hours.", "大约七个小时。"],
            ["About twelve hours.", "大约十二个小时。"],
          ],
          [
            'The second paragraph says: "Students of your age need about nine hours every night."',
            "第二段说：“你们这个年龄的学生每晚需要大约九个小时。”",
          ],
        ],
        [
          ["What did scientists find about sleep and learning?", "科学家发现睡眠和学习有什么关系？"],
          ["Students who slept well remembered more.", "睡得好的学生记住的更多。"],
          [
            ["Students learn best late at night.", "学生深夜学得最好。"],
            ["Sleep makes students forget lessons.", "睡觉让学生忘记所学。"],
            ["Adults remember more than students.", "成年人比学生记得多。"],
          ],
          [
            "Students who slept well after a lesson remembered more the next day than those who stayed up late.",
            "课后睡得好的学生第二天比熬夜的学生记住的更多。",
          ],
        ],
        [
          ["Why is it bad to look at a phone in bed?", "为什么在床上看手机不好？"],
          ["Its light makes it harder to fall asleep.", "它的光让人更难入睡。"],
          [
            ["It makes the phone too hot.", "它让手机太烫。"],
            ["It uses too much money.", "它花太多钱。"],
            ["It wakes up the family.", "它会吵醒家人。"],
          ],
          [
            "The light from the screen tells the brain that it is still daytime, so it becomes harder to fall asleep.",
            "屏幕的光告诉大脑现在还是白天，所以更难入睡。",
          ],
        ],
        [
          ["What is the best title for the passage?", "哪一项最适合作本文的标题？"],
          ["Sleep: Good for Body and Mind", "睡眠：有益身心"],
          [
            ["How to Use Your Phone", "怎样使用手机"],
            ["Doctors and Their Work", "医生和他们的工作"],
            ["Coffee or Tea?", "咖啡还是茶？"],
          ],
          [
            "The passage gives three ways sleep helps us (the body, learning, feelings) and tips for sleeping well. The other titles name only small details or things the text does not discuss.",
            "文章讲了睡眠的三种好处（身体、学习、情绪）和睡好觉的建议。其他标题只涉及小细节或文中没有讨论的内容。",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-the-dragon-boat-race",
      title: ["The Dragon Boat Race", "龙舟赛"],
      body: `Every year on the fifth day of the fifth month of the Chinese calendar, people in many parts of China celebrate the Dragon Boat Festival. The most exciting part of the festival is the dragon boat race.

A dragon boat is long and thin, with the head of a dragon at the front and a tail at the back. About twenty people sit in two lines and move the boat through the water together. One person sits at the front and beats a big drum. The drum helps everyone keep the same speed. If the team does not work together, the boat goes slowly or even turns in circles.

This year, the village where my uncle lives had its own race on the river. I watched from the bank with hundreds of other people. When the race started, the drums were so loud that I could feel them in my chest. The team of my uncle was behind at first, but they didn't give up. In the last hundred meters they moved faster and faster and won by half a boat!

After the race, we went home and ate zongzi, rice wrapped in leaves. My grandmother told me that people started the festival over two thousand years ago to remember a poet called Qu Yuan.

For me, the race is not only about winning. It shows that when people work as one team, they can do great things.`,
      grammar: reasons,
      names: ["Qu", "Yuan", "zongzi"],
      questions: [
        [
          ["What does the person with the drum do?", "敲鼓的人起什么作用？"],
          ["Helps the team keep the same speed.", "帮助全队保持同样的速度。"],
          [
            ["Tells the team which way to go.", "告诉队员往哪个方向划。"],
            ["Makes the audience happy.", "让观众高兴。"],
            ["Gives the start of the race.", "宣布比赛开始。"],
          ],
          ['The text says: "The drum helps everyone keep the same speed."', "文中说：“鼓声帮助每个人保持同样的速度。”"],
        ],
        [
          ["How did the uncle's team win?", "叔叔的队是怎样赢的？"],
          ["They went faster near the end.", "他们在快到终点时加速。"],
          [
            ["They were first from the start.", "他们一开始就领先。"],
            ["The other boat turned in circles.", "另一条船在原地打转。"],
            ["They had more people.", "他们人更多。"],
          ],
          [
            'They "were behind at first", but "in the last hundred meters they moved faster and faster and won".',
            "他们“一开始落后”，但“在最后一百米越划越快，赢了比赛”。",
          ],
        ],
        [
          ["Why did people start the festival, according to the grandmother?", "据奶奶说，人们为什么开始过这个节日？"],
          ["To remember a poet.", "为了纪念一位诗人。"],
          [
            ["To celebrate the new year.", "为了庆祝新年。"],
            ["To thank the river.", "为了感谢河流。"],
            ["To welcome summer rain.", "为了迎接夏天的雨。"],
          ],
          [
            'The grandmother says people started it "to remember a poet called Qu Yuan".',
            "奶奶说人们开始过这个节日是“为了纪念一位叫屈原的诗人”。",
          ],
        ],
        [
          ["What does the writer learn from the race?", "作者从龙舟赛中学到了什么？"],
          ["Teamwork makes great things possible.", "团队合作能成就大事。"],
          [
            ["Winning is the most important thing.", "赢是最重要的。"],
            ["Drums are too loud.", "鼓声太吵。"],
            ["Boats are hard to make.", "船很难造。"],
          ],
          [
            'The last paragraph says the race "is not only about winning" and shows that people working as one team "can do great things".',
            "最后一段说比赛“不只是为了赢”，它说明大家团结一心“能做成大事”。",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-the-book-corner",
      title: ["The Book Corner", "图书角"],
      body: `Zhou Jing is fifteen years old, and she lives in a small town. Two years ago she noticed that many children in her neighborhood had few books at home. Their parents worked long hours, and the nearest library was an hour away by bus.

Zhou Jing loved reading, and she had about sixty books of her own. "Why not share them?" she thought. She asked the owner of the shop next to her home if she could use a small corner of the shop. The owner agreed, and Zhou Jing put her books on two old shelves. She wrote a simple sign: "Free books. Take one, read it, bring it back."

At first only a few children came. But soon more and more visited the corner after school. Some parents gave books too, and a teacher from her school helped her put the books in order. Now the corner has more than five hundred books.

Every Saturday afternoon, Zhou Jing reads stories to the younger children. "Some of them couldn't read well before," she says. "Now they come to me and ask for harder books. That makes me really happy."

Running the book corner is not always easy. Some books are lost, and Zhou Jing has to plan her time carefully because she has a lot of homework. But she has no plans to stop. "A book can open a door to a whole new world," she says. "Every child should have that chance."`,
      grammar: facts,
      names: ["Zhou", "Jing"],
      questions: [
        [
          ["Why did Zhou Jing start the book corner?", "周静为什么开设图书角？"],
          ["Many children nearby had few books.", "附近很多孩子家里书很少。"],
          [
            ["She wanted to sell her books.", "她想卖掉自己的书。"],
            ["Her teacher asked her to.", "老师让她这样做。"],
            ["The library was closed.", "图书馆关门了。"],
          ],
          [
            "She noticed that many children in her neighborhood had few books at home, and the library was far away.",
            "她注意到附近很多孩子家里书很少，而图书馆又很远。",
          ],
        ],
        [
          ["How many books does the corner have now?", "图书角现在有多少本书？"],
          ["More than five hundred.", "五百多本。"],
          [
            ["About sixty.", "大约六十本。"],
            ["About one hundred.", "大约一百本。"],
            ["Two shelves of sixty.", "两个书架共六十本。"],
          ],
          [
            '"Now the corner has more than five hundred books." Sixty was the number she started with.',
            "“现在图书角有五百多本书。”六十本是她最开始的数量。",
          ],
        ],
        [
          ["What makes Zhou Jing really happy?", "什么让周静非常开心？"],
          ["Children who read badly now ask for harder books.", "以前读不好的孩子现在要更难的书。"],
          [
            ["She has less homework.", "她的作业少了。"],
            ["The shop owner pays her.", "店主付钱给她。"],
            ["No books are ever lost.", "从来没有书丢失。"],
          ],
          [
            'She says some children "couldn\'t read well before" but now "ask for harder books. That makes me really happy."',
            "她说有些孩子“以前读得不好”，现在却“要更难的书，这让我真的很开心”。",
          ],
        ],
        [
          ["Which word best describes Zhou Jing?", "哪个词最能描述周静？"],
          ["Caring.", "有爱心的。"],
          [
            ["Lazy.", "懒惰的。"],
            ["Shy.", "害羞的。"],
            ["Careless.", "粗心的。"],
          ],
          [
            "She shares her own books, reads to younger children every week and keeps going even when it is hard, so she cares about others.",
            "她分享自己的书，每周给小孩子读故事，困难时也坚持下去，可见她很关心别人。",
          ],
        ],
      ],
    }),
    passage({
      id: "zhongkao-reading-lost-on-the-mountain",
      title: ["Lost on the Mountain", "山中迷路"],
      body: `Last October, Tom and his father went hiking in the mountains. The weather was fine when they started, and they planned to come back before dark.

After three hours they reached the top and had lunch. The view was wonderful. But on the way down, a thick fog came in very quickly. Soon they couldn't see more than a few meters in front of them, and they lost the path.

Tom was frightened. "Let's run down quickly," he said. But his father said no. "When you are lost, the first thing to do is to stop and stay calm," he explained. "If we run in the fog, we may fall or go the wrong way."

They sat down under a big rock and put on their warm jackets. His father checked his phone. There was a weak signal, so he called the mountain rescue team and told them what he could see around them. Then they waited and drank some hot water from their bottle.

About two hours later, they heard voices and saw lights. The rescue team had found them! The team walked them slowly down the mountain to the village.

Tom learned a lot that day. Now, before every trip, he checks the weather, tells someone where he is going and takes warm clothes, water and a charged phone. "The mountain is beautiful," he says, "but you must respect it."`,
      grammar: reasons,
      names: ["Tom"],
      questions: [
        [
          ["Why did Tom and his father lose the path?", "汤姆和爸爸为什么迷了路？"],
          ["Fog came in and they couldn't see far.", "起雾了，他们看不远。"],
          [
            ["It was already dark.", "天已经黑了。"],
            ["Their phone stopped working.", "他们的手机坏了。"],
            ["They fell asleep after lunch.", "他们午饭后睡着了。"],
          ],
          [
            "On the way down, a thick fog came in, they couldn't see more than a few meters, and they lost the path.",
            "下山时起了大雾，他们只能看到几米远，于是迷了路。",
          ],
        ],
        [
          ["What did Tom want to do at first?", "汤姆一开始想怎么做？"],
          ["Run down the mountain.", "跑下山。"],
          [
            ["Call the rescue team.", "打电话给救援队。"],
            ["Sit under a rock.", "坐在石头下面。"],
            ["Go back to the top.", "回到山顶。"],
          ],
          ['Tom said: "Let\'s run down quickly." His father said no.', "汤姆说：“我们快跑下山吧。”爸爸不同意。"],
        ],
        [
          ["What does Tom's father think you should do first when you are lost?", "汤姆的爸爸认为迷路时首先该做什么？"],
          ["Stop and stay calm.", "停下来，保持冷静。"],
          [
            ["Run to find the path.", "跑着去找路。"],
            ["Shout as loudly as you can.", "尽量大声喊。"],
            ["Walk down in the fog.", "在雾中走下山。"],
          ],
          ['"When you are lost, the first thing to do is to stop and stay calm."', "“迷路时，首先要做的是停下来，保持冷静。”"],
        ],
        [
          ["What can we learn from the story?", "我们能从故事中学到什么？"],
          ["Be careful and well prepared in the mountains.", "在山里要小心，做好准备。"],
          [
            ["Never go hiking.", "永远不要去远足。"],
            ["Always walk fast in fog.", "雾中总要走得快。"],
            ["Phones are not useful outdoors.", "手机在户外没有用。"],
          ],
          [
            'Tom now checks the weather and takes warm clothes, water and a charged phone, and says you "must respect" the mountain.',
            "汤姆现在出发前查看天气，带上保暖衣服、水和充好电的手机，他说必须“敬畏”大山。",
          ],
        ],
      ],
    }),
  ],
};
