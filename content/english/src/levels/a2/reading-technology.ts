// The reading unit of the A2 theme Technology: phones, computers, robots and machines, with just, already and yet.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const perfect = "present-perfect-with-just-already-and-yet";

const passage = passageMaker(readingWords, [
  "a2-words-technology",
  "a2-words-using-tech",
  "a2-words-communication",
  "a2-words-machines",
  perfect,
]);

/** readingTechnology is the reading unit of the theme Technology. */
export const readingTechnology: ReadingUnitDef = {
  id: "a2-reading-technology",
  title: t("Technology", "科技"),
  passages: [
    passage({
      id: "a2-tech-the-first-telephone",
      title: ["The First Telephone", "第一部电话"],
      body: `Today almost everyone has a phone in their pocket. But a hundred and fifty years ago there were no phones at all. To speak to someone in another city, you had to travel there, or you had to write to them and wait for days.

In 1876 a young Scottish man in America, Alexander Graham Bell, invented the first phone. He was a teacher, and he spent years working on one idea: a machine that could carry words from one room to another.

On March 10, 1876, the machine worked for the first time. Bell was in one room, and his partner, Thomas Watson, was in another. Bell spoke into the machine: "Mr. Watson, come here. I want to see you." In the other room Watson heard every word. He ran to Bell, and they both laughed.

At first many people thought the phone was just a toy. "Who will want to talk to a machine?" they asked. But they were wrong. Ten years later there were more than a hundred thousand phones in America. Today there are more phones in the world than people!`,
      grammar: ["past-simple-irregular", "could-for-past-ability"],
      names: ["Scottish", "America", "Alexander", "Graham", "Bell", "Thomas", "Watson", "Mr"],
      questions: [
        [
          ["Before phones, how did people speak to someone in another city?", "有电话以前，人们怎样和另一个城市的人说话？"],
          ["They traveled there, or wrote and waited for days", "去那里，或者写信再等好几天"],
          [
            ["They sent photos", "寄照片"],
            ["They used computers", "用电脑"],
          ],
          [
            'The passage says: "you had to travel there, or you had to write to them and wait for days."',
            "那时要么亲自去，要么写信然后等上好几天。",
          ],
        ],
        [
          ["What were the first words on the phone?", "电话里说的第一句话是什么？"],
          ['"Mr. Watson, come here. I want to see you."', "“沃森先生，过来，我想见你。”"],
          [
            ['"Hello, can you hear me?"', "“你好，你能听见吗？”"],
            ['"This is a toy."', "“这是个玩具。”"],
          ],
          [
            'The passage says: Bell spoke into the machine: "Mr. Watson, come here. I want to see you."',
            "贝尔对着机器说的第一句话是让沃森过来。",
          ],
        ],
        [
          ["What did many people think of the phone at first?", "起初很多人怎么看电话？"],
          ["It was just a toy", "它只是个玩具"],
          [
            ["It was dangerous", "它很危险"],
            ["It was too expensive", "它太贵了"],
          ],
          ['The passage says: "At first many people thought the phone was just a toy."', "起初很多人认为电话只是个玩具，但他们错了。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-a-robot-in-the-kitchen",
      title: ["A Robot in the Kitchen", "厨房里的机器人"],
      body: `Last month my uncle bought a robot for his kitchen. It is about as tall as a child, and it has two arms, a screen for a face and wheels, not legs.

The robot can do a lot of things. It can wash the dishes, clean the floor and cut vegetables. It can also cook easy meals. You choose a recipe on its screen and put the food on the table, and the robot does the rest.

When I visited my uncle last weekend, the robot made us lunch: noodles with vegetables. It cut the vegetables very quickly and carefully, much faster than my uncle. The noodles were good, but my grandma makes better ones.

There are some problems. The robot is very expensive, and it is slow when it cleans. Last week it dropped three plates. And one evening my uncle forgot to charge it, so it stopped while it was making dinner. My uncle had to finish the soup himself!

"Has it made your life easier?" I asked him. He thought for a moment. "Yes," he said. "But I still haven't learned how to make it wash the windows."`,
      grammar: [perfect, "past-continuous", "one-and-ones"],
      questions: [
        [
          ["What can the robot do?", "这个机器人能做什么？"],
          ["Wash dishes, clean the floor, cut vegetables and cook", "洗碗、扫地、切菜和做饭"],
          [
            ["Drive a car", "开车"],
            ["Wash the windows", "擦窗户"],
          ],
          [
            'The passage says: "It can wash the dishes, clean the floor and cut vegetables. It can also cook easy meals."',
            "机器人能洗碗、扫地、切菜，还能做简单的饭；擦窗户叔叔还没学会让它做。",
          ],
        ],
        [
          ["What happened when the uncle forgot to charge the robot?", "叔叔忘了给机器人充电时发生了什么？"],
          ["It stopped while it was making dinner", "它做晚饭时停住了"],
          [
            ["It dropped three plates", "它摔了三个盘子"],
            ["It cleaned the floor very slowly", "它扫地很慢"],
          ],
          [
            'The passage says: "my uncle forgot to charge it, so it stopped while it was making dinner."',
            "没充电，机器人做晚饭做到一半就停了，叔叔只好自己做完汤。",
          ],
        ],
        [
          ["What hasn't the uncle learned yet?", "叔叔还没学会什么？"],
          ["How to make it wash the windows", "怎样让它擦窗户"],
          [
            ["How to cook noodles", "怎样煮面条"],
            ["How to charge it", "怎样给它充电"],
          ],
          [
            'The uncle says: "But I still haven\'t learned how to make it wash the windows."',
            "haven't learned ... yet 的意思是“还没学会”。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-too-much-screen-time",
      title: ["Too Much Screen Time", "看屏幕的时间太多了"],
      body: `How many hours a day do you spend in front of a screen? If you add your phone, your computer, your tablet and the television together, the answer may surprise you. Many young people spend more than seven hours a day on screens, and that is without homework.

Screens are useful. We use them to learn, to chat with friends and to relax. But too much screen time can be bad for you. Your eyes get tired, and your neck and back can hurt. If you use a screen late at night, it is difficult to sleep. And when you are always online, you have less time for sport, books and friends in real life.

Doctors say that young people should spend less than two hours a day on screens in their free time. Here are some ideas to help. Switch off your phone during meals. Don't take it to bed. Go outside every day. And try a day with no screens once a week.

Last month our class tried it. On our first Sunday with no screens, I was bored for the first hour. Then I played football, read a book and helped my dad cook. It was the best Sunday I have had in a long time.`,
      grammar: ["should-and-must", "too-and-enough", "imperatives"],
      questions: [
        [
          ["What can happen if you use a screen late at night?", "深夜看屏幕会怎样？"],
          ["It is difficult to sleep", "难以入睡"],
          [
            ["Your eyes get better", "眼睛变好"],
            ["You sleep for longer", "睡得更久"],
          ],
          ['The passage says: "If you use a screen late at night, it is difficult to sleep."', "深夜看屏幕会让人难以入睡。"],
        ],
        [
          ["How much screen time in their free time do doctors say is right for young people?", "医生说年轻人业余时间看屏幕多久合适？"],
          ["Less than two hours a day", "每天少于两小时"],
          [
            ["Seven hours a day", "每天七小时"],
            ["As much as they want", "想看多久就看多久"],
          ],
          [
            'The passage says: "young people should spend less than two hours a day on screens in their free time."',
            "七小时是很多年轻人实际看屏幕的时间，医生建议业余时间少于两小时。",
          ],
        ],
        [
          ["What did the writer do on the Sunday with no screens?", "没有屏幕的那个星期天作者做了什么？"],
          ["Played football, read a book and helped Dad cook", "踢足球、看书、帮爸爸做饭"],
          [
            ["Slept all day", "睡了一整天"],
            ["Went shopping", "去购物"],
          ],
          [
            'The passage says: "Then I played football, read a book and helped my dad cook."',
            "作者头一个小时很无聊，后来踢了足球、看了书、帮爸爸做饭。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-battery-works",
      title: ["How a Battery Works", "电池是怎样工作的"],
      body: `Phones, laptops, cars and even some toys need batteries. But what does a battery do?

A battery keeps power and gives it back when you need it. Every battery has two different ends. When you connect the two ends to a machine, tiny bits called electrons travel from one end, through the machine, to the other end. This is electric power, and it makes the machine work.

When the electrons have all moved, the battery is empty. Some batteries, like the ones in old clocks and toys, are then dead, and you have to buy new ones. But the batteries in phones and laptops can be charged again. When you connect your phone to the wall, power pushes the electrons back to the first end, and the battery is full again.

Batteries are getting better every year. Phone batteries last longer and charge faster, and electric cars can now travel all day without charging. But old batteries can hurt the earth, so never put them with your other old things. Take them back to the shop.`,
      grammar: ["one-and-ones", "present-simple"],
      glossed: ["electrons"],
      questions: [
        [
          ["What is electric power in a battery?", "电池里的电力是什么？"],
          ["Electrons that travel through the machine", "穿过机器移动的电子"],
          [
            ["Heat from the sun", "太阳的热量"],
            ["Water in the battery", "电池里的水"],
          ],
          [
            'The passage says electrons "travel from one end, through the machine, to the other end. This is electric power."',
            "电子从电池一端经过机器到另一端，这就是电力。",
          ],
        ],
        [
          ["What happens when you connect your phone to the wall?", "把手机接到墙上的插座会怎样？"],
          ["Power pushes the electrons back, and the battery is full again", "电力把电子推回去，电池又满了"],
          [
            ["The battery is dead", "电池没用了"],
            ["The battery gets empty", "电池变空了"],
          ],
          [
            'The passage says: "power pushes the electrons back to the first end, and the battery is full again."',
            "充电就是把电子推回原来那一端，电池又充满了。",
          ],
        ],
        [
          ["What should you do with old batteries?", "旧电池应该怎么处理？"],
          ["Take them back to the shop", "拿回商店"],
          [
            ["Keep them in a clock", "放在钟里"],
            ["Put them with other old things", "和其他旧东西放在一起"],
          ],
          [
            'The passage says: "never put them with your other old things. Take them back to the shop."',
            "旧电池会伤害地球，应该拿回商店。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-password-problem",
      title: ["The Password Problem", "密码难题"],
      body: `Last week my mom had a problem. She wanted to open her email on her new laptop, but she couldn't remember her password.

She tried her birthday. Wrong. She tried the name of our dog. Wrong. She tried 123456. Wrong again. After five wrong passwords, the website stopped her. "Please try again in one hour," it said.

Mom was upset. "I have so many passwords," she said. "One for the bank, one for email, one for shopping, one for work. How can I remember them all?"

My brother, who studies computers at college, explained a few things to her. "First, your passwords should not be easy, like your birthday. Those are the first things that bad people try. Second, you should use a different password for every website. Then if someone finds one password, they can't open everything. Third, use a password app. It remembers all your passwords for you, so you only need to remember one."

Mom has already downloaded the app, and she has changed all her passwords. But she hasn't told us her one big password yet. "That one is only for me," she says.`,
      grammar: [perfect, "should-and-must", "one-and-ones"],
      questions: [
        [
          ["Why couldn't Mom open her email?", "妈妈为什么打不开邮箱？"],
          ["She couldn't remember her password", "她想不起密码了"],
          [
            ["Her laptop was broken", "她的笔记本电脑坏了"],
            ["There was no internet", "没有网络"],
          ],
          ['The passage says: "she couldn\'t remember her password."', "妈妈想不起密码，试了五次都错了。"],
        ],
        [
          ["Why should you use a different password for every website?", "为什么每个网站都要用不同的密码？"],
          ["Then one lost password can't open everything", "这样丢了一个密码也打不开所有东西"],
          [
            ["Websites don't let you use the same one", "网站不允许用同一个"],
            ["It is easier to remember", "这样更容易记住"],
          ],
          [
            'The brother says: "Then if someone finds one password, they can\'t open everything."',
            "每个网站密码不同，别人找到一个也打不开其他的。",
          ],
        ],
        [
          ["What has Mom already done?", "妈妈已经做了什么？"],
          ["Downloaded the app and changed her passwords", "下载了应用并改了所有密码"],
          [
            ["Told everyone her big password", "把总密码告诉了大家"],
            ["Bought a new laptop", "买了一台新笔记本电脑"],
          ],
          [
            'The passage says: "Mom has already downloaded the app, and she has changed all her passwords."',
            "has already downloaded 表示“已经下载了”；总密码她还没告诉家人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-grandma-sends-her-first-message",
      title: ["Grandma Sends Her First Message", "奶奶发出第一条消息"],
      body: `My grandma is seventy-five, and until last month she used her phone only for calls. She always said, "I'm too old for these new things."

Then my cousin moved abroad to study, and Grandma wanted to see her photos. So I visited Grandma every Saturday and taught her to use the phone.

First I showed her how to open the message app. Then we practiced typing. Her fingers were slow, and she often clicked the wrong button. "This screen is too small!" she said. We made the words on the screen bigger, and that helped.

After three weeks she was ready. She typed a message to my cousin: "Hello dear, how are you? I miss you. Love, Grandma." Then she added a photo of her cat and clicked "Send".

Ten minutes later a reply arrived, with a photo of my cousin in front of a big old building. Grandma laughed and laughed.

Now Grandma sends messages every day. She has already learned to make video calls, and yesterday she sent me a joke. I haven't told her yet, but it wasn't very funny.`,
      grammar: [perfect, "too-and-enough", "past-simple-irregular"],
      questions: [
        [
          ["Why did Grandma want to learn to use her phone?", "奶奶为什么想学用手机？"],
          ["To see the photos of her granddaughter abroad", "为了看在国外的孙女的照片"],
          [
            ["For her job", "为了工作"],
            ["Because she was bored", "因为她很无聊"],
          ],
          [
            'The passage says: "my cousin moved abroad to study, and Grandma wanted to see her photos."',
            "表姐出国留学，奶奶想看她的照片，所以开始学用手机。",
          ],
        ],
        [
          ["What problem did Grandma have at first?", "奶奶一开始遇到了什么困难？"],
          ["Her fingers were slow, and the screen was too small", "手指慢，屏幕太小"],
          [
            ["She had no internet", "她没有网络"],
            ["Her phone was broken", "她的手机坏了"],
          ],
          [
            "The passage says: \"Her fingers were slow, and she often clicked the wrong button. 'This screen is too small!'\"",
            "她手指慢、常点错按钮，还嫌屏幕太小，后来把字调大就好了。",
          ],
        ],
        [
          ["What has Grandma already learned?", "奶奶已经学会了什么？"],
          ["To make video calls", "打视频电话"],
          [
            ["To write emails on a laptop", "用笔记本电脑写邮件"],
            ["To make videos", "拍视频"],
          ],
          ['The passage says: "She has already learned to make video calls."', "has already learned 表示“已经学会了”。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-a-town-without-internet",
      title: ["A Town Without Internet", "没有网络的小镇"],
      body: `Last summer our family spent two weeks in Green Bank, a small town in the mountains of America. Green Bank is special: there is almost no internet, and phones can't connect there.

Why? Near the town there is a huge telescope, a machine that listens to space. It can hear very small things from very far, and phones and the internet stop it from working well. So the people in the town don't use them.

At first I was upset. I couldn't text my friends or watch videos. But after a few days, something changed. We played board games in the evenings and went for long walks. The children in the town played outside all day, and I joined them. People talked to each other in the shops and in the street.

When we left, I switched my phone on again. I had two hundred messages! But I didn't want to read them. I wanted to go back to Green Bank.`,
      grammar: ["could-for-past-ability", "past-simple-irregular"],
      names: ["Green", "Bank", "America"],
      glossed: ["telescope"],
      questions: [
        [
          ["Why can't phones connect in Green Bank?", "为什么格林班克的手机连不上网？"],
          ["Phones stop the telescope from working well", "手机会影响望远镜正常工作"],
          [
            ["The town has no money", "小镇没有钱"],
            ["The mountains are too high", "山太高了"],
          ],
          [
            'The passage says: "phones and the internet stop it from working well. So the people in the town don\'t use them."',
            "镇旁有一台监听太空的巨型望远镜，手机和网络会干扰它。",
          ],
        ],
        [
          ["What did the family do in the evenings?", "这家人晚上做什么？"],
          ["Played board games", "玩桌游"],
          [
            ["Watched videos", "看视频"],
            ["Texted their friends", "给朋友发短信"],
          ],
          [
            'The passage says: "We played board games in the evenings and went for long walks."',
            "没有网络，他们晚上玩桌游，还去散了很长时间的步。",
          ],
        ],
        [
          ["How did the writer feel at the end?", "最后作者有什么感受？"],
          ["The writer wanted to go back", "想回去"],
          [
            ["The writer was happy to leave", "很高兴离开"],
            ["The writer was bored", "很无聊"],
          ],
          ['The last sentence says: "I wanted to go back to Green Bank."', "作者一开始很不高兴，但最后想再回格林班克。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-machines-that-help-farmers",
      title: ["Machines That Help Farmers", "帮助农民的机器"],
      body: `A hundred years ago, work on a farm was very hard. Farmers worked from sunrise until dark, and they did almost everything with their hands or with horses. Today machines do a lot of that work.

Big machines with huge wheels can plant seeds, give water to the plants and pick the corn in a few hours. One farmer with one machine can do the work of fifty people.

Now farmers are also using new machines. Small flying machines called drones fly over the fields and take photos. The photos show the farmer which plants are ill or need more water. Some farms have robots that pick fruit, and some cows wear small computers that tell the farmer when they are ill.

These machines save time and money, and they help farmers grow more food with less water. But they are expensive, and many small farmers can't buy them yet. Some people also worry that machines will take the jobs of farm workers.

Still, the world needs more food every year, and machines will probably be an important part of the answer.`,
      grammar: [perfect, "will-for-the-future"],
      glossed: ["drones"],
      questions: [
        [
          ["How much work can one farmer with one big machine do?", "一个农民用一台大机器能做多少工作？"],
          ["The work of fifty people", "五十个人的工作"],
          [
            ["The work of five people", "五个人的工作"],
            ["The work of one horse", "一匹马的工作"],
          ],
          ['The passage says: "One farmer with one machine can do the work of fifty people."', "一个农民加一台机器能干五十个人的活。"],
        ],
        [
          ["What do the drones do?", "无人机做什么？"],
          ["They take photos of the fields", "给田地拍照"],
          [
            ["They pick fruit", "摘水果"],
            ["They give water to cows", "给奶牛喂水"],
          ],
          [
            'The passage says: "Small flying machines called drones fly over the fields and take photos."',
            "无人机在田地上空飞，拍照告诉农民哪些作物病了或缺水；摘水果的是机器人。",
          ],
        ],
        [
          ["What is one problem with the new machines?", "新机器的一个问题是什么？"],
          ["They are expensive", "它们很贵"],
          [
            ["They use too much water", "它们用水太多"],
            ["They are too slow", "它们太慢"],
          ],
          [
            'The passage says: "But they are expensive, and many small farmers can\'t buy them yet."',
            "机器很贵，很多小农户还买不起；也有人担心机器会抢走农场工人的工作。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-technology-a-video-call-from-canada",
      title: ["A Video Call from Canada", "来自加拿大的视频通话"],
      body: `Sun Hao has an older brother called Kai. Last year, Kai went to study at a university in Canada. Canada is very far from China, and the time there is different. When it is evening in China, it is early morning where Kai lives.

The family misses him a lot, so every Saturday evening they have a video call. Their mom puts the tablet on the table, and everyone sits in front of it. Kai is usually still in bed, with his hair in a mess. They all laugh at him.

During the call, Kai tells them about his classes and his new friends. Hao tells him about his school and shows him his new bike.

Sometimes the internet is slow. Then the picture stops, and Kai looks like a statue with his mouth open. Everyone waits until it starts again.

Grandpa does not understand computers, but he loves these calls. He always sits very close to the screen and speaks very loudly, as if Kai cannot hear him. "You can use your normal voice, Grandpa," Hao tells him. "Kai is far away, but the tablet is not."

At the end of every call, they all wave goodbye. It is not the same as a real hug, but it helps a lot.`,
      names: ["Sun", "Hao", "Kai"],
      questions: [
        [
          ["Why is Kai usually still in bed during the call?", "视频通话时凯为什么通常还在床上？"],
          ["It is early morning where he lives", "他那里是清晨"],
          [
            ["He is ill and cannot get up", "他病了起不来"],
            ["He studies all night", "他整夜学习"],
          ],
          ['"When it is evening in China, it is early morning where Kai lives."', "中国是晚上时，凯那里是清晨。"],
        ],
        [
          ["What happens when the internet is slow?", "网速慢的时候会怎样？"],
          ["The picture stops and everyone waits", "画面卡住，大家都等着"],
          [
            ["Kai sends them a message instead", "凯改发消息给他们"],
            ["Grandpa turns off the tablet", "爷爷把平板关掉"],
          ],
          [
            '"Then the picture stops, and Kai looks like a statue ... Everyone waits until it starts again."',
            "画面停住，凯看上去像一座雕像……大家等到它恢复。",
          ],
        ],
        [
          ["Why does Hao tell Grandpa to use his normal voice?", "浩为什么让爷爷用平常的声音说话？"],
          ["Grandpa speaks too loudly, but Kai can hear him well", "爷爷说话太大声，其实凯听得很清楚"],
          [
            ["Grandpa speaks too quietly for Kai to hear", "爷爷声音太小，凯听不见"],
            ["The tablet does not work when people shout", "人一喊平板就不工作了"],
          ],
          ['"He ... speaks very loudly, as if Kai cannot hear him."', "他说话很大声，好像凯听不见似的。"],
        ],
      ],
    }),
    passage({
      id: "a2-technology-the-printer-that-would-not-work",
      title: ["The Printer That Would Not Work", "不肯工作的打印机"],
      body: `It was nine o'clock on Sunday evening. Max had just finished his history project on the computer. It was due the next morning, and his teacher wanted it on paper. "Easy," he thought. He clicked "Print" and went to get a drink.

When he came back, there was nothing in the printer. A small light was red. He opened it and saw that there was no paper inside. He found some paper in his desk and tried again.

This time, a message appeared on his screen: "Cannot connect to printer." Max turned the printer off and on again. He did the same with the computer. Nothing changed. It was now almost ten o'clock, and he was starting to feel worried.

He went to ask his dad. His dad thought for a moment. Then he said, "Oh no. Yesterday I changed the password for our home network. I forgot about the printer!" He typed the new password into the printer, and a minute later it started to work.

Max watched the pages come out one by one. Then he put them in his schoolbag and went to bed.

The next day, he told his teacher the story. She laughed. "Next time," she said, "print it on Saturday."`,
      names: ["Max"],
      glossed: ["printer"],
      questions: [
        [
          ["What was the first problem with the printer?", "打印机的第一个问题是什么？"],
          ["There was no paper in it", "里面没有纸"],
          [
            ["The red light was broken", "红灯坏了"],
            ["It could not connect to the computer", "它连不上电脑"],
          ],
          ['"He opened it and saw that there was no paper inside."', "他打开一看，里面没有纸。"],
        ],
        [
          ["Why could the printer not connect?", "打印机为什么连不上？"],
          ["Dad had changed the password for the home network", "爸爸改了家里网络的密码"],
          [
            ["The computer was too old", "电脑太旧了"],
            ["Max had typed the wrong password", "马克斯输错了密码"],
          ],
          [
            '"Yesterday I changed the password for our home network. I forgot about the printer!"',
            "昨天我改了家里网络的密码，把打印机给忘了！",
          ],
        ],
        [
          ["What did the teacher suggest?", "老师给了什么建议？"],
          ["Print the work earlier next time", "下次早点打印"],
          [
            ["Send the work by email next time", "下次用电子邮件交作业"],
            ["Buy a new printer", "买一台新打印机"],
          ],
          ['"Next time," she said, "print it on Saturday."', '她说："下次星期六就打印好。"'],
        ],
      ],
    }),
    passage({
      id: "a2-technology-staying-safe-online",
      title: ["Staying Safe Online", "上网安全"],
      body: `The internet is a wonderful place. You can learn, play games, watch videos and talk to friends. But just like in the real world, there are some dangers online. Here are some simple rules to keep you safe.

Keep your personal information private. Do not share your full name, your address, your school or your phone number with people you do not know. Be careful with photos too. A photo of you in your school uniform can show people where you go to school.

Remember that people online may not be who they say they are. Someone who says he is a boy of ten may really be an adult. Never agree to meet a person you only know from the internet unless a parent comes with you.

Use strong passwords, and do not tell them to anyone except your parents. A good password is long and has letters, numbers and symbols.

Think before you post. When you put something online, it can stay there forever. Do not post anything that you would not want your teacher or your grandma to see.

Finally, if anything online makes you feel scared or upset, stop and tell an adult you trust. You will not be in trouble for asking for help.`,
      questions: [
        [
          ["Why should you be careful with a photo of you in your school uniform?", "为什么穿校服的照片要小心？"],
          ["It can show people where you go to school", "它会让别人知道你在哪里上学"],
          [
            ["It may not look very nice", "它可能不好看"],
            ["Teachers do not allow it", "老师不允许"],
          ],
          ['"A photo of you in your school uniform can show people where you go to school."', "穿校服的照片能让别人知道你在哪里上学。"],
        ],
        [
          ["What does the text say about meeting people from the internet?", "关于和网友见面，文中怎么说？"],
          ["Never meet them unless a parent comes with you", "除非父母陪同，否则绝不见面"],
          [
            ["Meet them only in the daytime", "只在白天见面"],
            ["Meet them if they are the same age as you", "如果和你同龄就可以见面"],
          ],
          [
            '"Never agree to meet a person you only know from the internet unless a parent comes with you."',
            "除非有父母陪同，绝不要答应和只在网上认识的人见面。",
          ],
        ],
        [
          ["What makes a good password?", "怎样的密码才是好密码？"],
          ["It is long and has letters, numbers and symbols", "长，并且含有字母、数字和符号"],
          [
            ["It is your name and your birthday", "你的名字加生日"],
            ["It is short and easy to remember", "短而好记"],
          ],
          ['"A good password is long and has letters, numbers and symbols."', "好的密码很长，包含字母、数字和符号。"],
        ],
      ],
    }),
    passage({
      id: "a2-technology-electric-cars",
      title: ["Electric Cars", "电动汽车"],
      body: `For more than a hundred years, most cars have used gas. They burn the gas to make the car move, and this makes smoke that is bad for the air. Today, more and more people are driving electric cars instead.

An electric car has a very big battery. The battery gives power to a motor, and the motor turns the wheels. When the battery is empty, you charge it, just like a phone. You can charge it at home or at a charging station.

Electric cars have many good points. They do not make smoke, so the air in cities can be cleaner. They are also very quiet. Some people say it feels strange to drive a car that makes almost no noise. And charging the battery often costs less than buying gas.

But there are also some problems. Charging can take a long time, from half an hour to many hours. Most cars with a full battery can only go a few hundred kilometers, so long trips need careful planning. The batteries are expensive too. And the electric power has to come from somewhere. If power stations burn things that make smoke, electric cars are not as clean as they look.

Today, China sells more electric cars than any other country in the world.`,
      questions: [
        [
          ["What turns the wheels of an electric car?", "什么带动电动汽车的轮子转动？"],
          ["A motor that gets power from a battery", "由电池供电的电动机"],
          [
            ["Gas that burns inside the car", "车里燃烧的汽油"],
            ["The wind when the car moves", "车行驶时的风"],
          ],
          ['"The battery gives power to a motor, and the motor turns the wheels."', "电池给电动机供电，电动机带动轮子转。"],
        ],
        [
          ["What is one good point of electric cars?", "电动汽车的一个优点是什么？"],
          ["They do not make smoke", "它们不冒烟"],
          [
            ["They can charge in one minute", "它们一分钟就能充好电"],
            ["Their batteries are cheap", "它们的电池很便宜"],
          ],
          ['"They do not make smoke, so the air in cities can be cleaner."', "它们不冒烟，所以城市的空气可以更干净。"],
        ],
        [
          ["When are electric cars not as clean as they look?", "电动汽车什么时候没有看上去那么环保？"],
          ["When power stations burn things that make smoke", "发电站燃烧会冒烟的东西时"],
          [
            ["When they drive very fast", "它们开得很快时"],
            ["When they are charged at home", "在家充电时"],
          ],
          [
            '"If power stations burn things that make smoke, electric cars are not as clean as they look."',
            "如果发电站燃烧会冒烟的东西，电动汽车就没有看上去那么干净。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-technology-a-robot-car-on-mars",
      title: ["A Robot Car on Mars", "火星上的机器人车"],
      body: `Mars is the red planet next to the Earth. No human has ever been there. It is too far, too cold and too dangerous. But for many years, scientists have sent robots there to explore it.

The trip to Mars takes about seven months. When a robot arrives, it has to come down to the ground very carefully. Then it drives slowly across the ground on six wheels, like a small car. It takes photos, studies rocks and soil, and sends information back to the Earth.

In 2021, China sent its first robot car to Mars. Its name is Zhurong, after an old Chinese god of fire. It gets its power from the sun.

Driving a robot on Mars is not easy. Mars is so far away that a message from the Earth can take up to twenty minutes to arrive. So the people who control the robot cannot drive it like a toy car. They must send their plans and then wait. The robot must also make some choices by itself, for example how to go around a big rock.

Robots like Zhurong have taught us a lot about Mars. They have found signs that there was water on Mars long ago. Maybe one day, people will follow them there.`,
      names: ["Mars", "Zhurong"],
      questions: [
        [
          ["How long does the trip to Mars take?", "去火星要多长时间？"],
          ["About seven months", "大约七个月"],
          [
            ["About seven days", "大约七天"],
            ["About twenty minutes", "大约二十分钟"],
          ],
          ['"The trip to Mars takes about seven months."', "去火星的旅程大约需要七个月。"],
        ],
        [
          ["Why can people not drive the robot like a toy car?", "人们为什么不能像开玩具车那样驾驶这个机器人？"],
          ["A message from the Earth can take up to twenty minutes to arrive", "地球发出的信息最多要二十分钟才能到达"],
          [
            ["The robot has no wheels", "机器人没有轮子"],
            ["The robot is too heavy to move", "机器人太重了，开不动"],
          ],
          [
            '"A message from the Earth can take up to twenty minutes to arrive. So the people who control the robot cannot drive it like a toy car."',
            "地球发的信息最多要二十分钟才能到达，所以控制机器人的人不能像开玩具车那样开它。",
          ],
        ],
        [
          ["What have robots like Zhurong found?", "祝融号这样的机器人发现了什么？"],
          ["Signs that there was water on Mars long ago", "火星很久以前有水的迹象"],
          [
            ["People living on Mars", "生活在火星上的人"],
            ["Trees and plants on Mars", "火星上的树和植物"],
          ],
          ['"They have found signs that there was water on Mars long ago."', "它们发现了火星很久以前有水的迹象。"],
        ],
      ],
    }),
    passage({
      id: "a2-technology-my-first-computer-game",
      title: ["My First Computer Game", "我的第一个电脑游戏"],
      body: `Last term, our computer teacher, Mr. Wu, said, "Today, you are not going to play games. You are going to make one."

We used a free program called Scratch. In Scratch, you do not need to type difficult computer words. Instead, you move blocks of different colors on the screen and put them together, like pieces of a puzzle. Each block tells the computer to do one thing, like "move ten steps" or "say hello".

My game was about a cat that catches fish. First, I chose a cat and drew some fish. Then I used blocks to make the cat move left and right when I used the keys. Next, I made the fish fall from the top of the screen. Every time the cat touched a fish, the score went up by one.

It did not work the first time. The fish fell through the cat, and the score did not change. I wanted to give up. But Mr. Wu said, "Every program has mistakes at first. Finding them is part of the job." I checked my blocks one by one and found the problem. I had put one block in the wrong place.

When my game finally worked, I felt like an inventor. My little brother played it for an hour.`,
      names: ["Wu", "Scratch"],
      questions: [
        [
          ["How do you tell the computer what to do in Scratch?", "在Scratch里怎样告诉电脑做什么？"],
          ["You put blocks together on the screen", "在屏幕上把积木块拼在一起"],
          [
            ["You type difficult computer words", "输入难懂的电脑语言"],
            ["You speak to the computer", "对着电脑说话"],
          ],
          [
            '"Instead, you move blocks of different colors on the screen and put them together, like pieces of a puzzle."',
            "你只要在屏幕上移动不同颜色的积木块，像拼图一样把它们拼起来。",
          ],
        ],
        [
          ["What was the problem with the game at first?", "游戏一开始出了什么问题？"],
          ["The fish fell through the cat and the score did not change", "鱼从猫身上穿过去，分数也不变"],
          [
            ["The cat could not move at all", "猫完全动不了"],
            ["The fish did not fall from the top", "鱼没有从上面掉下来"],
          ],
          ['"The fish fell through the cat, and the score did not change."', "鱼从猫身上穿了过去，分数也没变。"],
        ],
        [
          ["What did Mr. Wu say about mistakes?", "吴老师怎么看待错误？"],
          ["Every program has them at first, and finding them is part of the job", "每个程序起初都有错误，找出它们是工作的一部分"],
          [
            ["Good students never make mistakes", "好学生从不犯错"],
            ["It is better to start again than to look for mistakes", "与其找错不如重做"],
          ],
          ['"Every program has mistakes at first. Finding them is part of the job."', "每个程序一开始都有错误，找出它们是工作的一部分。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-paying-with-a-phone",
      title: ["Paying with a Phone", "用手机付钱"],
      body: `In many cities in China today, people seldom use cash. Instead, they pay with their phones. You can pay for almost anything this way: food at a market, a bus ticket, a meal in a restaurant or a bike to ride.

How does it work? Most shops have a small black and white square called a QR code. The customer opens a money app on the phone and holds the camera over the square. Then the customer types in the price and a password, and the money moves from the bank account of the customer to the shop. It takes only a few seconds.

Sometimes it works the other way. The customer shows a code on the phone, and the cashier reads it with a machine.

Paying with a phone is fast and easy. You do not need to carry a wallet or count change.

But there are some problems too. Some old people do not have phones like this, or they find the apps hard to use. So it is important that shops still take cash. Also, if your phone is lost or the battery is dead, you cannot pay. And you must keep your password secret, so that nobody else can use your money.`,
      glossed: ["QR", "code"],
      questions: [
        [
          ["What do most shops have for phone payment?", "大多数商店用什么来收手机付款？"],
          ["A small black and white square called a QR code", "一个叫二维码的黑白小方块"],
          [
            ["A big screen on the wall", "墙上的一个大屏幕"],
            ["A box of coins", "一盒硬币"],
          ],
          ['"Most shops have a small black and white square called a QR code."', "大多数商店都有一个叫二维码的黑白小方块。"],
        ],
        [
          ["How long does paying with a phone take?", "用手机付钱需要多长时间？"],
          ["Only a few seconds", "只要几秒钟"],
          [
            ["About ten minutes", "大约十分钟"],
            ["A whole day", "一整天"],
          ],
          ['"It takes only a few seconds."', "只需要几秒钟。"],
        ],
        [
          ["Why is it important that shops still take cash?", "为什么商店仍然收现金很重要？"],
          ["Some old people find the apps hard to use", "有些老人觉得这些应用很难用"],
          [
            ["Cash is faster than phones", "现金比手机快"],
            ["Phones cannot pay for food", "手机不能买食物"],
          ],
          [
            '"Some old people do not have phones like this, or they find the apps hard to use. So it is important that shops still take cash."',
            "有些老人没有这样的手机，或者觉得应用很难用，所以商店仍收现金很重要。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-a-robot-that-cleans-floors",
      title: ["A Robot That Cleans Floors", "扫地机器人"],
      body: `Last month, Liu Ming and his family bought a robot that cleans floors. It is round and flat, like a big plate, and it can go under beds and sofas.

Every morning at ten o'clock, when everyone is at school or work, the robot starts by itself. It moves slowly around each room and picks up hair and bits of food from the floor.

How does it know where to go? It has a small camera. It knows when it is near a wall, a chair or the stairs. So it does not fall down the stairs. After a few days, it makes a map of the apartment, so it can clean faster.

When its battery is low, it goes back to its home by itself and charges.

The robot is very useful, but it is not perfect. It cannot clean the corners very well, and sometimes it cannot get out from under the sofa. Once, it took a sock from the floor and stopped working.

The family cat was afraid of it at first. Now the cat sometimes sits on top of it and rides around the apartment! The mother of Liu Ming says the robot saves her about half an hour every day.`,
      names: ["Liu", "Ming"],
      questions: [
        [
          ["When does the robot start cleaning?", "机器人什么时候开始打扫？"],
          ["At ten o'clock every morning", "每天上午十点"],
          [
            ["At night when everyone is asleep", "晚上大家睡着时"],
            ["Only when someone pushes a button", "只有有人按按钮时"],
          ],
          [
            '"Every morning at ten o\'clock, when everyone is at school or work, the robot starts by itself."',
            "每天上午十点，大家上学上班的时候，机器人会自己启动。",
          ],
        ],
        [
          ["What does the robot do when its battery is low?", "电量低时机器人会怎么做？"],
          ["It goes back to its home by itself and charges", "它自己回到充电座充电"],
          [
            ["It stops in the middle of the room", "它停在房间中间"],
            ["It calls the family on the phone", "它给家人打电话"],
          ],
          ['"When its battery is low, it goes back to its home by itself and charges."', "电量低时，它会自己回去充电。"],
        ],
        [
          ["What is one problem with the robot?", "机器人有什么问题？"],
          ["It cannot clean the corners very well", "它角落打扫得不太好"],
          [
            ["It falls down the stairs", "它会从楼梯上摔下去"],
            ["It is too big to go under beds", "它太大，钻不到床底下"],
          ],
          [
            '"It cannot clean the corners very well, and sometimes it cannot get out from under the sofa."',
            "它角落打扫得不太好，有时还会卡在沙发底下出不来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-flying-cameras",
      title: ["Flying Cameras", "会飞的相机"],
      body: `A drone is a small flying machine with no pilot inside. Most drones have four small fans on top, and many of them carry a camera. A person on the ground controls the drone, often with a phone.

At first, drones were used by armies. But in the last fifteen years, they have become cheap and easy to use, and now many people use them.

Drones can take amazing photos and videos from the sky. People who make films use them to film mountains, cities and sports. Farmers use them to check their fields and to spray water or medicine on plants. After a flood or an earthquake, drones can fly over places that are too dangerous for people and help to find those who need help.

In some places, drones even deliver things. They can carry medicine to villages in the mountains much faster than a car can.

But drones also bring problems. They can be noisy, and some people use them to take photos of others without asking. A drone near an airport can be very dangerous for planes. So in many countries, there are rules.

Before you fly a drone, always check the rules where you live.`,
      glossed: ["drone", "drones", "armies", "spray", "deliver"],
      questions: [
        [
          ["Who controls a drone?", "谁控制无人机？"],
          ["A person on the ground", "地面上的人"],
          [
            ["A pilot inside it", "机内的飞行员"],
            ["Nobody, it flies by itself", "没有人，它自己飞"],
          ],
          ['"A person on the ground controls the drone, often with a phone."', "地面上的人控制无人机，通常用手机。"],
        ],
        [
          ["How can drones help after an earthquake?", "地震后无人机怎样提供帮助？"],
          ["They fly over dangerous places to find people who need help", "它们飞越危险地区寻找需要帮助的人"],
          [
            ["They build new houses", "它们建造新房子"],
            ["They stop the earthquake", "它们阻止地震"],
          ],
          [
            '"After a flood or an earthquake, drones can fly over places that are too dangerous for people and help to find those who need help."',
            "洪水或地震后，无人机能飞越对人来说太危险的地方，帮忙寻找需要帮助的人。",
          ],
        ],
        [
          ["Why must people not fly drones near airports?", "为什么不能在机场附近飞无人机？"],
          ["It can be very dangerous for planes", "这对飞机非常危险"],
          [
            ["The drone will lose its camera", "无人机会丢掉相机"],
            ["Airports are too noisy", "机场太吵"],
          ],
          ['"A drone near an airport can be very dangerous for planes."', "机场附近的无人机对飞机来说非常危险。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-maps-on-your-phone-work",
      title: ["How Maps on Your Phone Work", "手机地图是怎样工作的"],
      body: `Today, many people never get lost. They open a map on their phone, and a little blue dot shows exactly where they are. But how does the phone know?

The answer is high up in space. About twenty thousand kilometers above the Earth, there are many satellites going around our planet. The American one, called GPS, has about thirty of them. China has its own too, called BeiDou.

Each satellite sends out signals all the time. Each signal says, "I am here, and this is the time now." Your phone listens for these signals. Some satellites are nearer to you than others. So their signals take different times to arrive. Your phone uses this to work out how far away each satellite is.

With signals from at least four satellites, the phone can find your place on Earth.

The phone then puts your place on a map. It can also find the fastest road, tell you when to turn and even warn you about traffic.

Inside some big shopping centers or under the ground, the signals are weak. That is why your blue dot sometimes jumps around.

Before this, people used paper maps and asked other people the way.`,
      names: ["GPS", "BeiDou", "Earth"],
      glossed: ["satellites", "satellite", "signals", "signal", "dot"],
      questions: [
        [
          ["Where are the satellites?", "卫星在哪里？"],
          ["About twenty thousand kilometers above the Earth", "地球上空大约两万公里处"],
          [
            ["On top of tall buildings", "在高楼顶上"],
            ["Inside your phone", "在你的手机里"],
          ],
          [
            '"About twenty thousand kilometers above the Earth, there are many satellites going around our planet."',
            "在地球上空大约两万公里处，有许多卫星绕着地球转。",
          ],
        ],
        [
          ["How many satellites does a phone need to find your place?", "手机需要几颗卫星才能找到你的位置？"],
          ["At least four", "至少四颗"],
          [
            ["Only one", "只要一颗"],
            ["About thirty", "大约三十颗"],
          ],
          [
            '"With signals from at least four satellites, the phone can find your place on Earth."',
            "有了至少四颗卫星的信号，手机就能找到你在地球上的位置。",
          ],
        ],
        [
          ["Why does the blue dot sometimes jump around?", "蓝点为什么有时会乱跳？"],
          ["The signals are weak in some places", "在某些地方信号很弱"],
          [
            ["The map is too old", "地图太旧了"],
            ["The phone battery is low", "手机快没电了"],
          ],
          ['"Inside some big shopping centers or under the ground, the signals are weak."', "在一些大商场里或地下，信号很弱。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-printing-in-three-dimensions",
      title: ["Printing Things You Can Hold", "打印出能拿在手里的东西"],
      body: `Most printers print on paper. But some printers are different. It can make real things that you can hold in your hand, like a cup, a toy or a part for a machine.

How does it work? First, someone makes a design of the object on a computer. Then the computer cuts the design into hundreds of very thin layers, like the pages of a book. The printer makes the object one layer at a time. Usually, it melts plastic and puts it down in very thin lines, a little like toothpaste coming out of a tube. Each layer goes on top of the last one, and the plastic quickly becomes hard again. A small toy can take an hour. A bigger object can take a whole day.

These printers are used in many ways. Doctors use them to make new teeth and special parts for people who have lost an arm or a leg. These parts can fit each person perfectly. Engineers use them to test new ideas quickly. Some companies have even printed small houses with special concrete.

At school, students can design and print their own things.

The first printer like this was made more than forty years ago. Today, a small one costs about the same as a phone.`,
      glossed: ["printer", "printers", "design", "object", "layers", "layer", "toothpaste", "tube", "engineers", "concrete"],
      questions: [
        [
          ["What can these printers make?", "这种打印机能做出什么？"],
          ["Real things you can hold, like a cup or a toy", "能拿在手里的真实物品，比如杯子或玩具"],
          [
            ["Only pictures on paper", "只有纸上的图片"],
            ["Only food", "只有食物"],
          ],
          [
            '"It can make real things that you can hold in your hand, like a cup, a toy or a part for a machine."',
            "它能做出能拿在手里的真实物品，比如杯子、玩具或机器零件。",
          ],
        ],
        [
          ["How does the printer make an object?", "打印机怎样做出物品？"],
          ["One thin layer at a time", "一次做一薄层"],
          [
            ["All at once in one second", "一秒钟一下子做完"],
            ["By cutting a big piece of wood", "通过切割一大块木头"],
          ],
          ['"The printer makes the object one layer at a time."', "打印机一次做一层。"],
        ],
        [
          ["How do doctors use these printers?", "医生怎样使用这种打印机？"],
          ["To make new teeth and special parts for people", "为人们制作新牙齿和特殊部件"],
          [
            ["To print medicine", "打印药品"],
            ["To print hospital beds", "打印病床"],
          ],
          [
            '"Doctors use them to make new teeth and special parts for people who have lost an arm or a leg."',
            "医生用它们制作新牙齿，并给失去手臂或腿的人做特殊部件。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-can-you-believe-that-photo",
      title: ["Can You Believe That Photo?", "你能相信那张照片吗？"],
      body: `Last week, Li Hao saw a photo online of a shark swimming down a street in his city after heavy rain. He almost sent it to all his friends. But then he stopped and thought, "Is this real?"

Today, it is very easy to change photos. With free apps, anyone can make a person look thinner, change the sky or put a shark in a street. New computer programs can even make photos and videos of things that never happened. They can look completely real.

So how can we check? Here are some ideas.

First, look carefully. Are there strange shadows? Do hands have the wrong number of fingers?

Second, ask where it came from. Who shared it first? Is it from a news company that people trust?

Third, search for it. You can search for a photo online to see where else it has appeared. Li Hao did this. He found the same shark photo in a different city, from five years ago. It was a joke.

Finally, think before you share. If a photo makes you very angry or very surprised, be careful. Some people make these photos on purpose because they want lots of shares.

Li Hao did not send it. Instead, he told his friends how to check.`,
      names: ["Li", "Hao"],
      glossed: ["shark", "programs", "completely", "shadows", "purpose", "shares"],
      questions: [
        [
          ["What did Li Hao see online?", "李浩在网上看到了什么？"],
          ["A photo of a shark in a street", "一张街上有鲨鱼的照片"],
          [
            ["A video of his school", "一段他学校的视频"],
            ["A message from his friend", "一条朋友发来的信息"],
          ],
          [
            '"Li Hao saw a photo online of a shark swimming down a street in his city after heavy rain."',
            "李浩在网上看到一张照片，照片上大雨后一条鲨鱼在他所在城市的街上游。",
          ],
        ],
        [
          ["What did Li Hao find when he searched for the photo?", "李浩搜索这张照片时发现了什么？"],
          ["The same photo from a different city five years ago", "五年前另一座城市的同一张照片"],
          [
            ["The shark was in a zoo", "鲨鱼在动物园里"],
            ["Nobody else had the photo", "别人都没有这张照片"],
          ],
          ['"He found the same shark photo in a different city, from five years ago."', "他找到了五年前另一座城市的同一张鲨鱼照片。"],
        ],
        [
          ["What should you do if a photo makes you very angry or surprised?", "如果一张照片让你非常生气或惊讶，你应该怎么做？"],
          ["Be careful before you share it", "分享前要小心"],
          [
            ["Share it at once", "立刻分享"],
            ["Delete your phone apps", "删除手机应用"],
          ],
          ['"If a photo makes you very angry or very surprised, be careful."', "如果一张照片让你非常生气或非常惊讶，就要小心。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-speaker-that-listens",
      title: ["The Speaker That Listens", "会听话的音箱"],
      body: `For her birthday, Grandma Liu got a smart speaker from her grandson. It is a small, round machine that you can talk to. At first, she did not want it. "I do not need a machine to talk to," she said. But now she uses it every day.

In the morning, she asks, "What is the weather today?" and the speaker tells her. Then she asks it to play her favorite old songs or the news on the radio. When she cooks, she says, "Set a timer for ten minutes," so she does not burn the rice.

How does it work? The speaker has small microphones, and it is always listening for a special word, like its name. When it hears this word, it starts to record what you say. It sends your voice through the internet to big computers. They change your voice into words, find the answer and send it back in less than a second.

Smart speakers are useful, especially for people who cannot see well or cannot use a phone easily. But some people worry about privacy. The speaker hears everything in the room, so it is important to check the settings and turn off the microphone when you do not need it.`,
      names: ["Liu"],
      glossed: ["smart", "speaker", "speakers", "timer", "microphones", "microphone", "record", "privacy", "settings"],
      questions: [
        [
          ["How did Grandma Liu feel about the speaker at first?", "刘奶奶一开始对音箱有什么看法？"],
          ["She did not want it", "她不想要"],
          [
            ["She loved it at once", "她马上就爱上了"],
            ["She was afraid of it", "她害怕它"],
          ],
          ['"At first, she did not want it."', "起初她并不想要。"],
        ],
        [
          ["Why does she set a timer when she cooks?", "她做饭时为什么设定时器？"],
          ["So she does not burn the rice", "这样米饭不会烧焦"],
          [
            ["So she can sleep", "这样她可以睡觉"],
            ["So the speaker can cook", "这样音箱能做饭"],
          ],
          [
            "\"When she cooks, she says, 'Set a timer for ten minutes,' so she does not burn the rice.\"",
            "做饭时她说“定时十分钟”，这样就不会把米饭烧焦。",
          ],
        ],
        [
          ["Why do some people worry about smart speakers?", "为什么有些人担心智能音箱？"],
          ["The speaker hears everything in the room", "音箱能听到房间里的一切"],
          [
            ["They are too expensive", "它们太贵了"],
            ["They play music too loudly", "它们放音乐太响"],
          ],
          [
            '"The speaker hears everything in the room, so it is important to check the settings."',
            "音箱能听到房间里的一切，所以检查设置很重要。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-school-on-a-screen",
      title: ["School on a Screen", "屏幕上的学校"],
      body: `Last winter, Liang Yu broke her leg while skating. The doctor said she could not walk for six weeks. Liang Yu was worried. "What about school? I will miss so much!"

But her teacher had an idea. The school had a camera in the classroom, so Liang Yu could join her class online from home. Every morning at eight, she turned on her computer, and there was her classroom on the screen. She could see the teacher and the board, and her classmates waved at her.

At first, it was strange. Sometimes the sound was bad, or the picture stopped. When she wanted to ask a question, she had to put up her hand on the camera and wait. It was also hard to concentrate at home.

But there were good things too. Her teacher sent her all the homework online, and she could watch some lessons again if she did not understand. Her friends talked to her in video calls at lunch, so she did not feel alone. In art class, they even showed her their pictures through the camera.

After six weeks, Liang Yu walked back into school. Everyone cheered. "Online school is useful," she said. "But nothing is better than school with real people."`,
      names: ["Liang", "Yu"],
      glossed: ["concentrate", "classmates"],
      questions: [
        [
          ["Why could Liang Yu not go to school?", "梁雨为什么不能去上学？"],
          ["She broke her leg while skating", "她滑冰时摔断了腿"],
          [
            ["She had a bad cold", "她得了重感冒"],
            ["Her school was closed", "她的学校关了"],
          ],
          ['"Last winter, Liang Yu broke her leg while skating."', "去年冬天，梁雨滑冰时摔断了腿。"],
        ],
        [
          ["What was one problem with online school?", "网课有什么问题？"],
          ["Sometimes the sound was bad, or the picture stopped", "有时声音不好，或画面卡住"],
          [
            ["The teacher never spoke to her", "老师从不和她说话"],
            ["She had no homework", "她没有作业"],
          ],
          ['"Sometimes the sound was bad, or the picture stopped."', "有时声音不好，或者画面卡住。"],
        ],
        [
          ["How did her friends help her not feel alone?", "朋友们怎样让她不觉得孤单？"],
          ["They talked to her in video calls at lunch", "午饭时和她视频通话"],
          [
            ["They visited her every evening", "每天晚上去看她"],
            ["They sent her presents", "给她寄礼物"],
          ],
          [
            '"Her friends talked to her in video calls at lunch, so she did not feel alone."',
            "午饭时朋友们和她视频聊天，所以她不觉得孤单。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-what-happens-to-old-phones",
      title: ["What Happens to Old Phones?", "旧手机去哪了？"],
      body: `Do you have an old phone in a box at home? Many people buy a new phone every two or three years. Every year, the world throws away millions of tonnes of old electronics, like phones, computers and TVs. Much of it is never recycled.

This is a big problem. Old phones contain small amounts of dangerous metals. If they are thrown away with normal rubbish, these metals can get into the soil and water and make people and animals ill.

But old phones also contain valuable things. Inside every phone, there are tiny amounts of gold, silver and copper. In fact, a tonne of old phones has much more gold than a tonne of rock from a gold mine! When phones are recycled correctly, these metals can be used again. This means less digging in the ground.

So what can you do with an old phone? First, if it still works, give it to someone who needs it, or sell it. Second, if it is broken, take it to a phone shop or a special place that collects electronics.

Before you give away your phone, remember to delete your photos and messages, and take out the SIM card.

Finally, before you buy a new phone, ask yourself: do I really need it?`,
      glossed: [
        "tonnes",
        "tonne",
        "electronics",
        "recycled",
        "contain",
        "amounts",
        "metals",
        "valuable",
        "silver",
        "copper",
        "mine",
        "correctly",
        "collects",
        "delete",
        "SIM",
      ],
      questions: [
        [
          ["Why is throwing old phones in normal rubbish a problem?", "把旧手机扔进普通垃圾为什么是个问题？"],
          ["Dangerous metals can get into the soil and water", "有害金属会进入土壤和水"],
          [
            ["The phones can start to ring", "手机会开始响"],
            ["Rubbish bins are too small", "垃圾桶太小"],
          ],
          [
            '"If they are thrown away with normal rubbish, these metals can get into the soil and water."',
            "如果和普通垃圾一起扔掉，这些金属会进入土壤和水中。",
          ],
        ],
        [
          ["What valuable things are inside every phone?", "每部手机里有什么贵重的东西？"],
          ["Tiny amounts of gold, silver and copper", "微量的金、银和铜"],
          [
            ["Small diamonds", "小钻石"],
            ["Old coins", "旧硬币"],
          ],
          ['"Inside every phone, there are tiny amounts of gold, silver and copper."', "每部手机里都有微量的金、银和铜。"],
        ],
        [
          ["What should you do before you give away your phone?", "送掉手机前应该做什么？"],
          ["Delete your photos and messages and take out the SIM card", "删除照片和信息，取出SIM卡"],
          [
            ["Break the screen", "把屏幕打碎"],
            ["Charge it for a week", "给它充一周电"],
          ],
          [
            '"Before you give away your phone, remember to delete your photos and messages, and take out the SIM card."',
            "送掉手机前，记得删除照片和信息，并取出SIM卡。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-internet-under-the-sea",
      title: ["The Internet Under the Sea", "海底的互联网"],
      body: `When you send a message to a friend in another country, how does it get there? Many people think it goes through space, by satellite. But in fact, almost all of it travels under the sea.

On the floor of the oceans, there are long cables that connect the countries of the world. There are more than five hundred of them, and together they are more than one million kilometers long. That is long enough to go around the Earth twenty-five times!

These cables are about as thick as a garden hose. Inside, there are very thin glass lines. Your message travels through them as light, very, very fast. A message can go from China to America in less than a tenth of a second.

Special ships put the cables on the sea floor. In deep water, the cables just lie on the bottom. Near the coast, they are put under the sand, so ships and boats do not hurt them.

Sometimes, cables break. Earthquakes, ships and even sharks have damaged them! When this happens, a special ship goes out to find and fix the broken part.

The first cable under the sea for messages was laid in 1850, between England and France. Today, these cables carry almost everything we do online.`,
      names: ["Earth", "England", "France"],
      glossed: ["satellite", "cables", "cable", "connect", "hose", "coast", "sharks", "damaged", "laid"],
      questions: [
        [
          ["How do most international messages travel?", "大多数国际信息是怎样传输的？"],
          ["Through cables under the sea", "通过海底电缆"],
          [
            ["By satellite in space", "通过太空中的卫星"],
            ["By plane", "通过飞机"],
          ],
          ['"But in fact, almost all of it travels under the sea."', "但事实上，几乎所有信息都是通过海底传输的。"],
        ],
        [
          ["How thick are the cables?", "电缆有多粗？"],
          ["About as thick as a garden hose", "和花园浇水管差不多粗"],
          [
            ["As thick as a tree", "和树一样粗"],
            ["As thin as a hair", "和头发一样细"],
          ],
          ['"These cables are about as thick as a garden hose."', "这些电缆和花园浇水管差不多粗。"],
        ],
        [
          ["Why are cables put under the sand near the coast?", "为什么近岸的电缆要埋在沙子里？"],
          ["So ships and boats do not hurt them", "免得被船只损坏"],
          [
            ["So fish can live on them", "让鱼住在上面"],
            ["So they stay warm", "让它们保暖"],
          ],
          [
            '"Near the coast, they are put under the sand, so ships and boats do not hurt them."',
            "在近岸处，电缆埋在沙子里，这样船只和渔船就不会损坏它们。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-cars-that-drive-themselves",
      title: ["Cars That Drive Themselves", "自动驾驶汽车"],
      body: `Think about this. You get into a car and tell it where to go. Then you read a book while it drives. This is not a dream any more. In some cities in China and America, taxis with no driver already carry people.

How can a car drive itself? It uses many cameras and other special parts that "see" everything around it: other cars, people, bikes, traffic lights and signs. A computer in the car looks at all of this many times a second. Then it decides when to go, stop, turn or slow down.

People who make these cars say they can be safer than human drivers. Computers do not get tired, they do not look at their phones, and they do not drink and drive. Most car accidents happen because of human mistakes.

But there are still problems. Heavy rain, snow and fog can make it hard for the cameras to see. Busy roads with lots of people are hard too. And if there is an accident, who must pay: the passenger or the company?

There are also questions about jobs. Millions of people work as drivers of taxis, buses and trucks.

Many people think these cars will be common one day. But it will take many years.`,
      glossed: ["human", "accidents"],
      questions: [
        [
          ["Where are taxis with no driver already working?", "无人驾驶出租车已经在哪里运营？"],
          ["In some cities in China and America", "在中国和美国的一些城市"],
          [
            ["Only in films", "只在电影里"],
            ["In every city in the world", "在世界上每座城市"],
          ],
          [
            '"In some cities in China and America, taxis with no driver already carry people."',
            "在中国和美国的一些城市，无人驾驶出租车已经在载客了。",
          ],
        ],
        [
          ["Why might computers be safer than human drivers?", "为什么电脑可能比人类司机更安全？"],
          ["They do not get tired or look at phones", "它们不会疲劳，也不会看手机"],
          [
            ["They drive very fast", "它们开得很快"],
            ["They never need power", "它们从不需要电"],
          ],
          [
            '"Computers do not get tired, they do not look at their phones, and they do not drink and drive."',
            "电脑不会累，不会看手机，也不会酒驾。",
          ],
        ],
        [
          ["What can make it hard for the cameras to see?", "什么会让摄像头难以看清？"],
          ["Heavy rain, snow and fog", "大雨、大雪和雾"],
          [
            ["Bright sunny days", "明亮的晴天"],
            ["Traffic lights", "红绿灯"],
          ],
          ['"Heavy rain, snow and fog can make it hard for the cameras to see."', "大雨、大雪和雾会让摄像头难以看清。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-can-video-games-be-good",
      title: ["Can Video Games Be Good?", "电子游戏能有好处吗？"],
      body: `Many parents worry about video games. They think games are a waste of time and bad for children. Too much gaming can certainly cause problems. But scientists have also found that some games can be good for us.

First, some games can train the brain. In fast action games, players must notice many things at once and make quick decisions. Studies show that these players are often better at paying attention to several things at the same time.

Second, puzzle and building games can help with problem solving. In some games, players build whole cities, plan farms or design machines. They need to plan and try again when things go wrong.

Third, many games are social. Friends play together online, talk and work as a team. For some shy children, games can be an easy way to make friends.

Some doctors even use games to help patients. There are special games that help people move their arms again after an accident.

But there are dangers too. Playing for many hours means less time for sleep, homework, sport and real friends.

So what is the answer? Most experts agree that games are fine in small amounts. Choose good games, set a time limit, and always put the phone or controller down before bed.`,
      glossed: [
        "waste",
        "gaming",
        "certainly",
        "action",
        "decisions",
        "studies",
        "attention",
        "puzzle",
        "solving",
        "design",
        "social",
        "patients",
        "experts",
        "amounts",
        "limit",
        "controller",
      ],
      questions: [
        [
          ["What can fast action games help with?", "快节奏动作游戏有什么帮助？"],
          ["Paying attention to several things at once", "同时注意多件事"],
          [
            ["Sleeping better", "睡得更好"],
            ["Learning to cook", "学做饭"],
          ],
          [
            '"Studies show that these players are often better at paying attention to several things at the same time."',
            "研究表明，这些玩家往往更擅长同时注意几件事。",
          ],
        ],
        [
          ["How can games help shy children?", "游戏怎样帮助害羞的孩子？"],
          ["They can be an easy way to make friends", "它们是交朋友的简便方式"],
          [
            ["They help them speak louder", "帮他们说话更大声"],
            ["They keep them away from people", "让他们远离人群"],
          ],
          ['"For some shy children, games can be an easy way to make friends."', "对一些害羞的孩子来说，游戏是交朋友的简便方式。"],
        ],
        [
          ["What do most experts agree about games?", "大多数专家对游戏有什么共识？"],
          ["They are fine in small amounts", "适量玩是可以的"],
          [
            ["They are always bad", "它们总是有害的"],
            ["Children should play all day", "孩子应该整天玩"],
          ],
          ['"Most experts agree that games are fine in small amounts."', "大多数专家认为，适量玩游戏是可以的。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-light-bulb",
      title: ["The Light Bulb", "电灯泡"],
      body: `Two hundred years ago, nights were dark. People used candles and oil lamps. They gave little light, they smelled bad, and they often started fires.

About two hundred years ago, many inventors tried to make light with electricity. The idea was simple: send electricity through a very thin wire, and the wire gets so hot that it glows. The problem was that the wire burned out very quickly.

In 1879, Thomas Edison and his team in America made a bulb that worked for many hours. In England, Joseph Swan made a good bulb at about the same time. Edison tried thousands of materials for the thin wire. In the end, he used a thin piece of burned bamboo, and later bulbs could work for more than one thousand hours.

Electric light changed the world. Streets became safer at night. Factories could work late. Children could read after dark.

But the old bulbs had a big problem. Most of the electricity turned into heat, not light. It could burn your fingers.

Today, most homes use LED lights. They use much less electricity, they stay cool, and they can last for more than ten years. The light bulb has changed a lot, but the idea is the same: light at the touch of a button.`,
      names: ["Thomas", "Edison", "Joseph", "Swan", "America", "England"],
      glossed: [
        "bulb",
        "bulbs",
        "candles",
        "lamps",
        "inventors",
        "electricity",
        "electric",
        "wire",
        "glows",
        "materials",
        "factories",
        "LED",
      ],
      questions: [
        [
          ["What was the problem with the first bulbs?", "最早的灯泡有什么问题？"],
          ["The wire burned out very quickly", "灯丝很快就烧断了"],
          [
            ["They were too bright", "太亮了"],
            ["They were too big", "太大了"],
          ],
          ['"The problem was that the wire burned out very quickly."', "问题是灯丝很快就烧断了。"],
        ],
        [
          ["What did Edison use in the end for the thin wire?", "爱迪生最后用什么做灯丝？"],
          ["A thin piece of burned bamboo", "一小根烧过的竹子"],
          [
            ["Gold", "金子"],
            ["Glass", "玻璃"],
          ],
          ['"In the end, he used a thin piece of burned bamboo."', "最后，他用了一小根烧过的竹子。"],
        ],
        [
          ["Why are LED lights better than the old bulbs?", "为什么LED灯比老式灯泡好？"],
          ["They use less electricity and last longer", "更省电，用得更久"],
          [
            ["They are hotter", "更热"],
            ["They are made of bamboo", "是竹子做的"],
          ],
          [
            '"They use much less electricity, they stay cool, and they can last for more than ten years."',
            "它们省电得多，不发烫，能用十年以上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-black-and-white-squares",
      title: ["The Black and White Squares", "黑白方块"],
      body: `You can see them everywhere: on menus, on posters, on tickets and in shop windows. They are QR codes, little squares full of black and white dots.

The QR code was invented in Japan in 1994 by a company that made car parts. Workers needed a fast way to follow thousands of parts in the factory. The old barcodes, with their black lines, could only hold a little information. A QR code can hold much more, because it uses two directions: across and down. "QR" means "quick response", because a machine can read it very fast.

Look at a QR code carefully. In three of the corners, there are big squares. These help the camera find the code and see which way is up.

A QR code has another clever trick. Even if part of it is dirty or broken, a phone can usually still read it. The code saves the same information more than once.

QR codes became very popular when smartphones arrived. In China today, people use them to pay in shops, to get on buses and even to give money at weddings.

But be careful. A QR code can send you to any website. Before you scan a code in the street, make sure it comes from someone you trust.`,
      names: ["Japan", "China"],
      glossed: [
        "dots",
        "QR",
        "codes",
        "code",
        "menus",
        "posters",
        "invented",
        "factory",
        "barcodes",
        "information",
        "directions",
        "quick",
        "response",
        "trick",
        "popular",
        "smartphones",
        "website",
        "scan",
        "trust",
      ],
      questions: [
        [
          ["Where was the QR code invented?", "二维码是在哪里发明的？"],
          ["In Japan", "在日本"],
          [
            ["In China", "在中国"],
            ["In America", "在美国"],
          ],
          [
            '"The QR code was invented in Japan in 1994 by a company that made car parts."',
            "二维码是1994年由日本一家生产汽车零件的公司发明的。",
          ],
        ],
        [
          ["What do the big squares in the corners do?", "角上的大方块有什么用？"],
          ["They help the camera find the code", "帮助相机找到二维码"],
          [
            ["They make it pretty", "让它更好看"],
            ["They show the price", "显示价格"],
          ],
          ['"These help the camera find the code and see which way is up."', "它们帮助相机找到二维码，并分清哪边朝上。"],
        ],
        [
          ["Why can a phone read a code that is partly dirty?", "二维码脏了一部分，为什么手机还能读？"],
          ["The code saves the same information more than once", "同样的信息保存了不止一次"],
          [
            ["The phone cleans it", "手机把它擦干净"],
            ["Dirt helps the camera", "灰尘能帮助相机"],
          ],
          ['"The code saves the same information more than once."', "二维码把同样的信息保存了不止一次。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-power-from-the-sun",
      title: ["Power from the Sun", "来自太阳的电"],
      body: `Look at the roofs in many towns today, and you will see dark blue or black panels. These are solar panels. They turn sunlight into electricity.

How do they work? A solar panel is made of many small cells. Each cell has thin layers of a special material, usually made from sand. When sunlight hits the cell, it makes tiny parts inside the material move. This movement makes electricity. There is no noise, no smoke and no fire.

Solar panels have many good points. Sunlight is free, and it will not run out. The panels can last for twenty-five years or more. They work in big fields in the desert and on small roofs in the city. They even power satellites in space.

But there are some problems too. Solar panels only make electricity in the day, and they make less when the sky is cloudy. So people need batteries to keep some electricity for the night.

Twenty years ago, solar panels were very expensive. Today they cost much less, and the world uses them more every year. China makes most of the solar panels in the world.

Some people now have panels on their roof, a battery in their garage and an electric car outside. On sunny days, they drive for free.`,
      names: ["China"],
      glossed: [
        "panels",
        "panel",
        "solar",
        "sunlight",
        "electricity",
        "cells",
        "cell",
        "layers",
        "material",
        "movement",
        "fields",
        "satellites",
        "batteries",
        "battery",
        "garage",
        "electric",
      ],
      questions: [
        [
          ["What do solar panels do?", "太阳能板有什么用？"],
          ["They turn sunlight into electricity", "把阳光变成电"],
          [
            ["They make the roof warm", "让屋顶变暖"],
            ["They keep the rain out", "挡雨"],
          ],
          ['"They turn sunlight into electricity."', "它们把阳光变成电。"],
        ],
        [
          ["Why do people need batteries?", "为什么人们需要电池？"],
          ["To keep electricity for the night", "为了把电留到晚上用"],
          [
            ["To make the panels clean", "为了让面板干净"],
            ["To make the panels cheaper", "为了让面板更便宜"],
          ],
          ['"So people need batteries to keep some electricity for the night."', "所以人们需要电池把一些电留到晚上用。"],
        ],
        [
          ["How long can solar panels last?", "太阳能板能用多久？"],
          ["Twenty-five years or more", "二十五年或更久"],
          [
            ["Two years", "两年"],
            ["One summer", "一个夏天"],
          ],
          ['"The panels can last for twenty-five years or more."', "太阳能板可以用二十五年或更久。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-chocolate-that-melted",
      title: ["The Chocolate That Melted", "融化的巧克力"],
      body: `Many great inventions happened by accident. The microwave oven is one of them.

In 1945, an American engineer called Percy Spencer was working with a machine that made radio waves. One day, he noticed something strange. The chocolate bar in his pocket had melted, but he did not feel hot.

Spencer was curious. He put some corn near the machine, and it turned into popcorn. Then he tried an egg. It got so hot that it broke open in the face of a worker who was watching.

Spencer understood that these waves could cook food. Two years later, his company sold the first microwave oven. It was almost two meters tall and very expensive. Today, most kitchens have a small one.

How does it work? Most food has water in it. The waves in the oven make the tiny parts of water move very fast, millions of times a second. This movement makes heat, and the heat cooks the food from the inside.

There are some rules. Never put metal in a microwave, because it can make sparks. Do not heat eggs in their shell. And stir your food halfway, because microwaves do not heat everything evenly. Some parts can be very hot while others are still cold.`,
      names: ["American", "Percy", "Spencer"],
      glossed: [
        "bar",
        "inventions",
        "accident",
        "microwave",
        "microwaves",
        "oven",
        "engineer",
        "radio",
        "waves",
        "noticed",
        "curious",
        "corn",
        "popcorn",
        "meters",
        "movement",
        "rules",
        "metal",
        "sparks",
        "shell",
        "stir",
        "halfway",
        "evenly",
        "melted",
      ],
      questions: [
        [
          ["What happened to the chocolate in the pocket of Spencer?", "斯潘塞口袋里的巧克力怎么了？"],
          ["It melted", "融化了"],
          [
            ["It got hard", "变硬了"],
            ["It was gone", "不见了"],
          ],
          ['"The chocolate bar in his pocket had melted, but he did not feel hot."', "他口袋里的巧克力融化了，但他并没有觉得热。"],
        ],
        [
          ["How does a microwave cook food?", "微波炉怎么加热食物？"],
          ["It makes the water in food move very fast", "让食物里的水快速运动"],
          [
            ["It uses fire", "用火"],
            ["It adds hot water", "加热水"],
          ],
          [
            '"The waves in the oven make the tiny parts of water move very fast, millions of times a second."',
            "炉子里的波让水的微小部分每秒运动几百万次。",
          ],
        ],
        [
          ["Why should you stir your food halfway?", "为什么要在中途搅拌食物？"],
          ["Microwaves do not heat everything evenly", "微波炉加热不均匀"],
          [
            ["It makes the food sweet", "让食物变甜"],
            ["It keeps the oven clean", "保持炉子干净"],
          ],
          ['"And stir your food halfway, because microwaves do not heat everything evenly."', "还要在中途搅拌食物，因为微波炉加热不均匀。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-machines-in-the-sky",
      title: ["Machines in the Sky", "天上的机器"],
      body: `Look up at the night sky. Some of the small moving lights are not stars or planes. They are satellites, machines that go around the Earth high above us.

The first satellite was called Sputnik. It went into space in 1957. It was only as big as a beach ball. But it changed the world. Today there are thousands of satellites above us.

How does a satellite stay up? It moves very fast, often about twenty-eight thousand kilometers an hour. At this speed, it falls toward the Earth, but the Earth curves away below it. So it keeps going around and never hits the ground.

Satellites help us every day. Weather satellites take photos of clouds and storms, so we know if it will rain tomorrow. Other satellites send TV programs and phone calls around the world. When you use a map on your phone, it gets your position from several satellites at once.

Some satellites look out into space, and they take beautiful pictures of stars and faraway galaxies.

But there is a problem. Old and broken satellites stay up there too, along with many small pieces. This space rubbish is dangerous, because it can hit working satellites. Scientists are looking for ways to clean it up.`,
      names: ["Sputnik", "Earth"],
      glossed: [
        "satellites",
        "satellite",
        "speed",
        "toward",
        "curves",
        "storms",
        "programs",
        "position",
        "several",
        "faraway",
        "galaxies",
        "rubbish",
        "scientists",
      ],
      questions: [
        [
          ["When did the first satellite go into space?", "第一颗卫星什么时候进入太空？"],
          ["In 1957", "1957年"],
          [
            ["In 1975", "1975年"],
            ["In 2000", "2000年"],
          ],
          ['"It went into space in 1957."', "它在1957年进入太空。"],
        ],
        [
          ["What do weather satellites do?", "气象卫星做什么？"],
          ["They take photos of clouds and storms", "拍摄云和风暴的照片"],
          [
            ["They make rain", "制造雨"],
            ["They send phone calls", "传送电话"],
          ],
          [
            '"Weather satellites take photos of clouds and storms, so we know if it will rain tomorrow."',
            "气象卫星拍摄云和风暴的照片，让我们知道明天会不会下雨。",
          ],
        ],
        [
          ["Why is space rubbish dangerous?", "太空垃圾为什么危险？"],
          ["It can hit working satellites", "它可能撞上正在工作的卫星"],
          [
            ["It can fall on houses every day", "它每天都会掉到房子上"],
            ["It makes the stars dark", "它让星星变暗"],
          ],
          [
            '"This space rubbish is dangerous, because it can hit working satellites."',
            "这些太空垃圾很危险，因为它可能撞上正在工作的卫星。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-giants-that-catch-the-wind",
      title: ["The Giants That Catch the Wind", "捕风的巨人"],
      body: `On hills, on farms and even out at sea, you can see tall white towers with three long arms that turn in the wind. These are wind turbines. They make electricity from the wind.

People have used the wind for thousands of years. Old windmills used it to make flour from grain. A wind turbine works in a similar way, but it makes electricity instead.

When the wind blows, it pushes the long arms, called blades, and they turn. The blades turn a machine inside the top of the tower. This machine changes the turning into electricity. The electricity then travels through wires to homes, schools and factories.

Modern wind turbines are enormous. One blade can be longer than a football field. A single big turbine can make enough electricity for thousands of homes.

Wind power is clean. It makes no smoke, and the wind will never run out. Today, China makes more electricity from the wind than any other country.

But wind turbines have some problems. When there is no wind, they make no electricity. Some people think they are noisy or ugly. That is why many new turbines are built far out at sea, where the wind is strong and nobody lives.`,
      names: ["China"],
      glossed: [
        "towers",
        "turbines",
        "turbine",
        "electricity",
        "windmills",
        "flour",
        "grain",
        "similar",
        "blades",
        "blade",
        "wires",
        "factories",
        "modern",
        "enormous",
        "field",
        "single",
        "ugly",
      ],
      questions: [
        [
          ["What do wind turbines make?", "风力发电机生产什么？"],
          ["Electricity", "电"],
          [
            ["Flour", "面粉"],
            ["Wind", "风"],
          ],
          ['"They make electricity from the wind."', "它们用风来发电。"],
        ],
        [
          ["What is one problem of wind turbines?", "风力发电机有什么问题？"],
          ["They make no electricity when there is no wind", "没风时不发电"],
          [
            ["They make a lot of smoke", "产生大量烟"],
            ["The wind will run out", "风会用完"],
          ],
          ['"When there is no wind, they make no electricity."', "没有风的时候，它们就不发电。"],
        ],
        [
          ["Why are many new turbines built out at sea?", "为什么很多新的风力发电机建在海上？"],
          ["The wind is strong and nobody lives there", "风大而且没人住"],
          [
            ["The sea makes them cheaper", "海让它们更便宜"],
            ["Fish need electricity", "鱼需要电"],
          ],
          [
            '"That is why many new turbines are built far out at sea, where the wind is strong and nobody lives."',
            "所以很多新的风力发电机建在远海，那里风大，也没人住。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-a-translator-in-your-pocket",
      title: ["A Translator in Your Pocket", "口袋里的翻译"],
      body: `Last year, Kim went to Spain with her family. She did not speak any Spanish. But in a small restaurant, she held up her phone, spoke in English, and the phone said her words in Spanish. The waiter smiled and answered. The phone turned his answer into English. They had a real conversation.

Translation apps can do many things. You can speak or type, and the app gives you the words in another language. You can point your camera at a menu or a sign, and the words change into your language on the screen.

How do they work? The apps learn from millions of texts that people have already translated. A computer studies these texts and finds out how the two languages work.

These apps are very useful, but they are not perfect. They often make mistakes with jokes, songs and words with two meanings. For important things, like a visit to a doctor, a human translator is still better.

Some people ask: "Do we still need to learn languages?" Most teachers say yes. When you speak to people in their own language, you understand them and their culture much better. A phone cannot do that for you.`,
      names: ["Kim", "Spain", "Spanish", "English"],
      glossed: [
        "translator",
        "conversation",
        "translation",
        "apps",
        "app",
        "type",
        "menu",
        "screen",
        "texts",
        "translated",
        "perfect",
        "jokes",
        "meanings",
        "human",
        "culture",
      ],
      questions: [
        [
          ["What did the phone of Kim do in the restaurant?", "金的手机在饭店里做了什么？"],
          ["It said her words in Spanish", "把她的话说成西班牙语"],
          [
            ["It ordered food", "点了菜"],
            ["It paid the bill", "付了账"],
          ],
          [
            '"But in a small restaurant, she held up her phone, spoke in English, and the phone said her words in Spanish."',
            "她举起手机说英语，手机就用西班牙语说出了她的话。",
          ],
        ],
        [
          ["How do translation apps learn?", "翻译应用怎么学习？"],
          ["From millions of texts people have translated", "从人们翻译过的数百万篇文本中"],
          [
            ["From a teacher in the phone", "从手机里的老师那里"],
            ["From the weather", "从天气中"],
          ],
          [
            '"The apps learn from millions of texts that people have already translated."',
            "这些应用从人们已经翻译过的数百万篇文本中学习。",
          ],
        ],
        [
          ["When is a human translator still better?", "什么时候人工翻译还是更好？"],
          ["For important things, like a visit to a doctor", "重要的事，比如看医生"],
          [
            ["For reading a menu", "看菜单"],
            ["For saying hello", "打招呼"],
          ],
          [
            '"For important things, like a visit to a doctor, a human translator is still better."',
            "遇到重要的事，比如看医生，人工翻译还是更好。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-a-computer-on-your-wrist",
      title: ["A Computer on Your Wrist", "手腕上的电脑"],
      body: `A hundred years ago, a watch only told the time. Today, many people wear a smart watch, a small computer on their wrist.

A smart watch connects to your phone. When you get a message or a call, the watch shakes a little and shows it on its screen. You do not need to take your phone out of your bag.

Smart watches are also very popular for health. They count your steps every day. Many people try to walk ten thousand steps. The watch can also measure your heartbeat. It uses tiny green lights on the back that shine into your skin. When you sleep, it can tell you how long and how well you slept.

Some smart watches can do even more. If an old person falls and does not move, the watch can call for help.

But smart watches are not perfect. The numbers are not always exactly right, and the battery often needs charging every day or two. Some people also feel that the watch never lets them rest. It shakes for every message, even at dinner.

A smart watch is a useful tool. But you are the boss, not the watch.`,
      glossed: [
        "smart",
        "wrist",
        "connects",
        "screen",
        "popular",
        "measure",
        "heartbeat",
        "shine",
        "perfect",
        "battery",
        "charging",
        "tool",
        "boss",
      ],
      questions: [
        [
          ["What does a smart watch do when you get a message?", "收到消息时智能手表会怎样？"],
          ["It shakes a little and shows it on its screen", "轻轻震动并在屏幕上显示"],
          [
            ["It plays loud music", "播放很响的音乐"],
            ["It turns off", "关机"],
          ],
          [
            '"When you get a message or a call, the watch shakes a little and shows it on its screen."',
            "收到消息或电话时，手表会轻轻震动，并在屏幕上显示出来。",
          ],
        ],
        [
          ["How does the watch measure your heartbeat?", "手表怎么测心跳？"],
          ["With tiny green lights on the back", "用背面的小绿灯"],
          [
            ["With a small camera on the front", "用正面的小相机"],
            ["By listening to your voice", "听你的声音"],
          ],
          ['"It uses tiny green lights on the back that shine into your skin."', "它用背面的小绿灯照进你的皮肤。"],
        ],
        [
          ["What can some watches do if an old person falls?", "老人摔倒时有些手表能做什么？"],
          ["Call for help", "呼叫求助"],
          [
            ["Make the person stand up", "让人站起来"],
            ["Play a song", "放一首歌"],
          ],
          ['"If an old person falls and does not move, the watch can call for help."', "如果老人摔倒后一动不动，手表可以呼叫求助。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-computer-that-filled-a-room",
      title: ["The Computer That Filled a Room", "占满一个房间的电脑"],
      body: `The phone in your pocket is a powerful computer. But the first computers looked very different.

One of the first electronic computers was called ENIAC. It was built in the United States and finished in 1945. It filled a large room. It weighed about twenty-seven tons, as much as five elephants. It had about eighteen thousand glass tubes, a bit like light bulbs, and thousands of wires.

ENIAC used so much electricity that people said the lights in the city went dim when it was turned on. That story is probably not true, but it shows how big the machine was. The tubes often burned out, and workers had to find and change them.

There was no keyboard and no screen. To give ENIAC a new job, people had to move hundreds of wires and switches by hand. This could take days. Many of the first programmers were women.

But ENIAC was fast for its time. It could do about five thousand sums in one second. A person with paper and a pencil needed hours for the same work.

Since then, computers have become smaller, faster and cheaper every year. Today, a cheap phone is millions of times more powerful than ENIAC. And you can hold it in your hand.`,
      names: ["ENIAC", "United", "States"],
      glossed: [
        "powerful",
        "electronic",
        "weighed",
        "tons",
        "tubes",
        "bulbs",
        "wires",
        "electricity",
        "dim",
        "probably",
        "keyboard",
        "screen",
        "switches",
        "programmers",
        "sums",
        "pencil",
      ],
      questions: [
        [
          ["How heavy was ENIAC?", "埃尼阿克有多重？"],
          ["About twenty-seven tons", "大约二十七吨"],
          [
            ["About seven kilos", "大约七公斤"],
            ["About five tons", "大约五吨"],
          ],
          ['"It weighed about twenty-seven tons, as much as five elephants."', "它重约二十七吨，和五头大象一样重。"],
        ],
        [
          ["How did people give ENIAC a new job?", "人们怎么给埃尼阿克安排新任务？"],
          ["They moved wires and switches by hand", "用手移动电线和开关"],
          [
            ["They typed on a keyboard", "用键盘打字"],
            ["They talked to it", "对它说话"],
          ],
          [
            '"To give ENIAC a new job, people had to move hundreds of wires and switches by hand."',
            "要给埃尼阿克安排新任务，人们得用手移动几百根电线和开关。",
          ],
        ],
        [
          ["How many sums could ENIAC do in one second?", "埃尼阿克一秒能做多少道算术？"],
          ["About five thousand", "大约五千道"],
          [
            ["About five", "大约五道"],
            ["Millions", "几百万道"],
          ],
          ['"It could do about five thousand sums in one second."', "它一秒钟能做大约五千道算术。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-microwave-heats-food",
      title: ["How a Microwave Heats Food", "微波炉怎样加热食物"],
      body: `Many kitchens have a microwave oven. You put in cold food, press a button, and two minutes later the food is hot. But how does it work?

A microwave oven makes a kind of invisible wave called a microwave. These waves move around inside the oven. When they go into food, they make the very small pieces of water inside the food move very fast. When these tiny pieces move, they rub against each other, and this makes heat.

This is why food with more water, such as soup or vegetables, heats up quickly. It is also why a plate can stay cool while the food on it gets hot. Sometimes the outside of the food is hot but the middle is still cold, so it is a good idea to stir food and wait a minute before you eat it.

You must never put metal in a microwave oven. Metal sends the waves back, and it can make sparks and start a fire. Use glass or special plastic dishes instead.

The microwave oven was invented by accident. In 1945, an American engineer, Percy Spencer, was working with radar machines. He noticed that some chocolate in his pocket had melted. He began to test the idea, and soon the first microwave oven was made.`,
      names: ["American", "Percy", "Spencer"],
      glossed: [
        "microwave",
        "microwaves",
        "oven",
        "invisible",
        "wave",
        "waves",
        "tiny",
        "rub",
        "stir",
        "metal",
        "sparks",
        "plastic",
        "radar",
        "melted",
      ],
      questions: [
        [
          ["What makes the food hot?", "是什么让食物变热？"],
          ["Tiny pieces of water moving and rubbing against each other", "微小的水分子运动并互相摩擦"],
          [
            ["Fire inside the oven", "炉子里的火"],
            ["The hot plate", "热盘子"],
          ],
          [
            '"When these tiny pieces move, they rub against each other, and this makes heat."',
            "这些微小的颗粒运动时互相摩擦，就产生了热。",
          ],
        ],
        [
          ["Why must you never put metal in a microwave?", "为什么绝不能把金属放进微波炉？"],
          ["It can make sparks and start a fire", "它会产生火花并引起火灾"],
          [
            ["It makes the food cold", "它让食物变冷"],
            ["It makes the oven too quiet", "它让微波炉太安静"],
          ],
          ['"Metal sends the waves back, and it can make sparks and start a fire."', "金属会把微波反射回去，可能产生火花并引起火灾。"],
        ],
        [
          ["What did Percy Spencer notice?", "珀西·斯宾塞注意到了什么？"],
          ["Some chocolate in his pocket had melted", "他口袋里的巧克力化了"],
          [
            ["His radar machine was broken", "他的雷达坏了"],
            ["His soup was cold", "他的汤凉了"],
          ],
          ['"He noticed that some chocolate in his pocket had melted."', "他注意到口袋里的巧克力化了。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-from-eight-hours-to-one-click",
      title: ["From Eight Hours to One Click", "从八小时到一按"],
      body: `Today, you can take a photo in less than a second with your phone. But the first photos took a very long time.

The oldest photo that we still have is from France. A man called Nicephore Niepce made it in about 1827. To make it, he left his camera open for many hours, perhaps more than eight. The picture is not clear. But for the first time, a camera kept a picture of the world.

Over the next years, cameras got better and faster. But for a long time, they were big, heavy and cost a lot. Only experts used them.

In 1888, an American company called Kodak sold a small, cheap camera. It came with film for one hundred photos. When the film was finished, you sent the whole camera back to the company. They made your photos. Then they sent the camera back with new film. Soon, ordinary families could take photos of birthdays, holidays and their children.

Later came color film, and then, around the year 2000, digital cameras. You could see your photo at once on a small screen.

Today, most photos are taken with phones. Billions are taken every single day.`,
      names: ["France", "Nicephore", "Niepce", "American", "Kodak"],
      glossed: ["perhaps", "experts", "film", "ordinary", "digital", "screen", "billions", "single"],
      questions: [
        [
          ["How long did Niepce leave his camera open?", "尼埃普斯让相机开了多久？"],
          ["Many hours, perhaps more than eight", "好几个小时，也许超过八小时"],
          [
            ["One second", "一秒钟"],
            ["Ten minutes", "十分钟"],
          ],
          [
            '"To make it, he left his camera open for many hours, perhaps more than eight."',
            "为了拍这张照片，他让相机开了好几个小时，也许超过八个小时。",
          ],
        ],
        [
          ["What happened when the Kodak film was finished?", "柯达胶卷用完后会怎样？"],
          ["You sent the whole camera back to the company", "把整台相机寄回公司"],
          [
            ["You threw the camera away", "把相机扔掉"],
            ["You bought a new phone", "买一部新手机"],
          ],
          ['"When the film was finished, you sent the whole camera back to the company."', "胶卷用完后，你要把整台相机寄回公司。"],
        ],
        [
          ["When did digital cameras come?", "数码相机什么时候出现的？"],
          ["Around the year 2000", "大约2000年"],
          [
            ["In 1888", "1888年"],
            ["In 1827", "1827年"],
          ],
          [
            '"Later came color film, and then, around the year 2000, digital cameras."',
            "后来有了彩色胶卷，然后在2000年左右出现了数码相机。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-cameras-in-our-pockets",
      title: ["Cameras in Our Pockets", "口袋里的相机"],
      body: `Today, almost everyone has a camera in their pocket, because almost every phone has one. People take a huge number of photos every day. But taking a photo was not always so easy.

The first photo that we still have was made in France in about 1826. The camera had to look at the same place for many hours to make one picture. For a long time after that, cameras were big and heavy, and taking photos was expensive. People usually went to a special shop to have their photo taken.

In 1888, an American company called Kodak sold a small, cheap camera. Its message was: "You press the button, we do the rest." People took photos on film, and then they sent the camera back to the company. The company printed the photos and sent them back. Suddenly, normal families could take their own pictures.

For more than one hundred years, people used film. You could not see your photo until it was printed. Then, around 1995, digital cameras arrived. People could see their photos at once on a small screen. In 2000, the first phones with cameras appeared in Japan.

Now we can take as many photos as we want. Some people say that photos are less special today, because there are so many.`,
      names: ["France", "American", "Kodak", "Japan"],
      glossed: ["film", "printed", "digital"],
      questions: [
        [
          ["Why was it hard to make the first photo?", "为什么拍第一张照片很难？"],
          ["The camera had to look at the same place for many hours", "相机得对着同一个地方很多个小时"],
          [
            ["There was no light", "没有光"],
            ["Phones were too expensive", "手机太贵"],
          ],
          [
            '"The camera had to look at the same place for many hours to make one picture."',
            "相机得对着同一个地方很多个小时才能拍出一张照片。",
          ],
        ],
        [
          ["What did Kodak promise?", "柯达承诺了什么？"],
          ['"You press the button, we do the rest"', '"你按快门，其余的我们来做"'],
          [
            ["Free phones for everyone", "人人免费手机"],
            ["Photos in one second", "一秒钟出照片"],
          ],
          ["\"Its message was: 'You press the button, we do the rest.'\"", '它的口号是："你按快门，其余的我们来做。"'],
        ],
        [
          ["What could people do with digital cameras?", "有了数码相机，人们能做什么？"],
          ["See their photos at once on a small screen", "立刻在小屏幕上看到照片"],
          [
            ["Print photos without paper", "不用纸打印照片"],
            ["Take only one photo a day", "每天只能拍一张"],
          ],
          ['"People could see their photos at once on a small screen."', "人们可以立刻在小屏幕上看到照片。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-talking-to-a-computer",
      title: ["Talking to a Computer", "和电脑聊天"],
      body: `Today, you can type a question to a computer and get an answer in a few seconds. You can ask it to explain a maths problem, write a poem or plan a trip. These programs are called chatbots, and they use artificial intelligence, or AI.

How do they work? A chatbot learns from a huge amount of text: books, websites, articles and more. It does not understand the world like a person. Instead, it learns patterns in language. When you ask a question, it guesses which words should come next, one after another, very fast. The answers often sound clever and natural.

Chatbots can be very useful. They can explain hard ideas in simple words, help you practice a new language or give you ideas when you are stuck.

But they also have problems. Sometimes a chatbot gives an answer that is completely wrong, but it sounds very sure. It may even invent facts, names or books that do not exist. So always check important facts in other places.

Do not give a chatbot private information, like your address, your password or your phone number. And if you use one for homework, tell your teacher. Copying an answer is not learning.

A chatbot is a tool. You still need your own brain.`,
      glossed: [
        "type",
        "explain",
        "maths",
        "poem",
        "programs",
        "chatbots",
        "chatbot",
        "artificial",
        "intelligence",
        "AI",
        "amount",
        "text",
        "websites",
        "articles",
        "patterns",
        "guesses",
        "natural",
        "stuck",
        "completely",
        "invent",
        "facts",
        "exist",
        "private",
        "information",
        "address",
        "password",
        "homework",
        "copying",
        "tool",
      ],
      questions: [
        [
          ["How does a chatbot learn?", "聊天机器人怎么学习？"],
          ["From a huge amount of text", "从海量的文字中"],
          [
            ["From a teacher in a school", "从学校的老师那里"],
            ["From watching TV", "从看电视中"],
          ],
          [
            '"A chatbot learns from a huge amount of text: books, websites, articles and more."',
            "聊天机器人从海量的文字中学习：书、网站、文章等等。",
          ],
        ],
        [
          ["What is one problem with chatbots?", "聊天机器人有什么问题？"],
          ["They can give wrong answers that sound very sure", "会给出听起来很肯定的错误答案"],
          [
            ["They are very slow", "它们很慢"],
            ["They only speak one language", "它们只会说一种语言"],
          ],
          [
            '"Sometimes a chatbot gives an answer that is completely wrong, but it sounds very sure."',
            "有时聊天机器人给出的答案完全错误，听起来却很肯定。",
          ],
        ],
        [
          ["What should you not give a chatbot?", "不应该告诉聊天机器人什么？"],
          ["Private information, like your address", "私人信息，比如你的地址"],
          [
            ["Your questions", "你的问题"],
            ["The name of a book", "一本书的名字"],
          ],
          [
            '"Do not give a chatbot private information, like your address, your password or your phone number."',
            "不要把私人信息告诉聊天机器人，比如你的地址、密码或电话号码。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-lift-works",
      title: ["How a Lift Works", "电梯是怎样工作的"],
      body: `Every day, millions of people use lifts. In the United States, people call them elevators. Without lifts, it would be very hard to live and work in tall buildings. But how does a lift go up and down?

Most lifts in tall buildings work with strong steel ropes. The car, the box where people stand, hangs from these ropes. The ropes go over a big wheel at the top of the building, and on the other side they hold a heavy weight called a counterweight. The counterweight is about as heavy as the car with half of its passengers. When the car goes up, the counterweight goes down. This means the motor does not need to lift the whole weight of the car, so it uses less energy.

Many people are afraid that the ropes will break. But this almost never happens. There are several ropes, and each one is strong enough to hold the car alone. Lifts also have special brakes. If the car moves too fast, the brakes hold it against the rails at the side.

Today, computers control most lifts. When many people press buttons on different floors, the computer decides which car should stop where.

The fastest lifts in the world, in China, can travel at more than seventy kilometers an hour.`,
      names: ["United", "States", "China"],
      glossed: [
        "buildings",
        "lifts",
        "lift",
        "elevators",
        "steel",
        "ropes",
        "hangs",
        "weight",
        "counterweight",
        "motor",
        "energy",
        "brakes",
        "rails",
      ],
      questions: [
        [
          ["What is a counterweight?", "什么是配重？"],
          ["A heavy weight on the other side of the ropes", "钢缆另一头的重物"],
          [
            ["The box where people stand", "人站的厢体"],
            ["A kind of button", "一种按钮"],
          ],
          ['"On the other side they hold a heavy weight called a counterweight."', "钢缆另一头挂着一个叫配重的重物。"],
        ],
        [
          ["Why does the counterweight help?", "配重有什么作用？"],
          ["The motor uses less energy", "电机用的能量更少"],
          [
            ["It makes the lift slower", "让电梯更慢"],
            ["It opens the doors", "它开门"],
          ],
          [
            '"This means the motor does not need to lift the whole weight of the car, so it uses less energy."',
            "这意味着电机不必提起整个轿厢的重量，所以耗能更少。",
          ],
        ],
        [
          ["What happens if the car moves too fast?", "如果轿厢移动太快会怎样？"],
          ["Special brakes hold it against the rails", "特殊刹车把它卡在导轨上"],
          [
            ["The ropes break", "钢缆断了"],
            ["The lights go out", "灯灭了"],
          ],
          [
            '"If the car moves too fast, the brakes hold it against the rails at the side."',
            "如果轿厢移动太快，刹车会把它卡在两侧的导轨上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-headphones-that-make-silence",
      title: ["Headphones That Make Silence", "制造安静的耳机"],
      body: `On a plane, a train or a busy street, there is always noise. Some headphones can make most of that noise disappear. They are called noise-cancelling headphones. How do they work?

Sound travels through the air in waves. Each wave has high parts and low parts, a little like waves in the sea. Noise-cancelling headphones have tiny microphones on the outside. These microphones listen to the noise around you. Then a small computer chip makes a new sound. This new sound is the exact opposite of the noise. Where the noise wave goes up, the new wave goes down.

When the two waves meet, they cancel each other out. You hear much less noise, but you can still hear your music clearly.

These headphones work best with steady, low sounds, like the engine of a plane or a train. They are not so good with sudden sounds or voices.

The idea is old. An American engineer, Amar Bose, started to work on it after a noisy flight in 1978. At first, only pilots used these headphones. Today, many people have them.

But be careful. When you walk near roads, you need to hear cars and bikes. So take them off, or turn on the mode that lets outside sounds in.`,
      names: ["American", "Amar", "Bose"],
      glossed: [
        "headphones",
        "noise-cancelling",
        "disappear",
        "cancelling",
        "waves",
        "wave",
        "microphones",
        "chip",
        "exact",
        "opposite",
        "cancel",
        "clearly",
        "steady",
        "engine",
        "sudden",
        "voices",
        "engineer",
        "noisy",
        "pilots",
        "mode",
      ],
      questions: [
        [
          ["What do the microphones on the headphones do?", "耳机上的麦克风有什么作用？"],
          ["They listen to the noise around you", "收听你周围的噪音"],
          [
            ["They record your voice", "录你的声音"],
            ["They play music", "播放音乐"],
          ],
          ['"These microphones listen to the noise around you."', "这些麦克风收听你周围的噪音。"],
        ],
        [
          ["What sounds do these headphones work best with?", "这种耳机对什么声音效果最好？"],
          ["Steady, low sounds like engines", "稳定低沉的声音，比如发动机声"],
          [
            ["Voices", "说话声"],
            ["Sudden sounds", "突然的声音"],
          ],
          [
            '"These headphones work best with steady, low sounds, like the engine of a plane or a train."',
            "这种耳机对稳定低沉的声音效果最好，比如飞机或火车的发动机声。",
          ],
        ],
        [
          ["Why should you be careful near roads?", "为什么在路边要小心？"],
          ["You need to hear cars and bikes", "你需要听到汽车和自行车"],
          [
            ["The headphones may break", "耳机可能会坏"],
            ["The music is too loud for others", "音乐太吵了"],
          ],
          ['"When you walk near roads, you need to hear cars and bikes."', "在路边走时，你需要听到汽车和自行车的声音。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-washing-machine",
      title: ["The Machine That Gave Us Time", "给我们时间的机器"],
      body: `Imagine washing all the clothes of your family by hand. A hundred years ago, that is what most people did. Washing day was usually once a week, and it was hard work. People had to carry water, heat it on a fire, rub the clothes on a board, then wring the water out by hand.

The first washing machines were made of wood, and people turned them by hand. In the early twentieth century, inventors added electric motors. At first, these machines were expensive and sometimes dangerous. But they slowly became cheaper and safer. By the middle of the century, many families in rich countries had one.

A modern washing machine does everything by itself. You put in the clothes and some soap and press a button. The machine fills with water, heats it, turns the clothes around and around, then empties the water. At the end, it spins very fast to push the water out of the clothes.

Some people say the washing machine changed the world as much as the internet. Before it, many women spent many hours a week washing clothes. With a machine, they had more time for work, study and rest. Today, washing machines are still not common in some parts of the world, and many people still wash clothes by hand.`,
      glossed: ["rub", "wring", "inventors", "electric", "motors", "soap", "empties", "spins"],
      questions: [
        [
          ["How often was washing day a hundred years ago?", "一百年前多久洗一次衣服？"],
          ["Usually once a week", "通常每周一次"],
          [
            ["Every day", "每天"],
            ["Once a year", "一年一次"],
          ],
          ['"Washing day was usually once a week, and it was hard work."', "洗衣日通常每周一次，而且很辛苦。"],
        ],
        [
          ["What does the machine do at the end?", "洗衣机最后做什么？"],
          ["It spins very fast to push the water out", "高速旋转把水甩出"],
          [
            ["It heats the clothes", "加热衣服"],
            ["It folds the clothes", "叠衣服"],
          ],
          ['"At the end, it spins very fast to push the water out of the clothes."', "最后它高速旋转，把水从衣服里甩出去。"],
        ],
        [
          ["How did washing machines change life for many women?", "洗衣机怎样改变了许多女性的生活？"],
          ["They had more time for work, study and rest", "她们有了更多时间工作、学习和休息"],
          [
            ["They had to work longer", "她们得工作更久"],
            ["They stopped wearing clothes", "她们不再穿衣服"],
          ],
          ['"With a machine, they had more time for work, study and rest."', "有了洗衣机，她们有了更多时间工作、学习和休息。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-zipper",
      title: ["The Zipper", "拉链"],
      body: `Look at your clothes and bags. How many zippers can you find? Zippers are everywhere: on jackets, trousers, bags and tents. They are so common that we rarely think about them. But the zipper took many years to invent.

Before zippers, people used buttons, hooks and laces to close their clothes and shoes. These took a long time to open and close. In 1893, an American man called Whitcomb Judson showed a "clasp locker" for shoes. It was a good idea, but it did not work well. It often opened by itself.

In 1913, an engineer called Gideon Sundback made a much better design. His zipper had two rows of small metal teeth. A small slider moves up and down between the rows. When it goes up, it pushes the teeth together so they lock into each other. When it goes down, it pulls them away from each other.

At first, people used zippers for boots and bags. The name "zipper" came from a company that made rubber boots around 1923. It came from the "zip" sound the slider made. Later, zippers were used on clothes too.

Today, factories make billions of zippers every year. Many of them are made in one city in China, Qiaotou, which some people call "the zipper capital of the world".`,
      names: ["American", "Whitcomb", "Judson", "Gideon", "Sundback", "China", "Qiaotou"],
      glossed: [
        "zipper",
        "zippers",
        "jackets",
        "trousers",
        "tents",
        "rarely",
        "hooks",
        "laces",
        "clasp",
        "locker",
        "design",
        "rows",
        "metal",
        "slider",
        "lock",
        "boots",
        "rubber",
        "zip",
        "billions",
        "capital",
      ],
      questions: [
        [
          ['What was the problem with Judson\'s "clasp locker"?', '贾德森的"扣锁"有什么问题？'],
          ["It often opened by itself", "它常常自己打开"],
          [
            ["It was too beautiful", "它太漂亮"],
            ["It was made of wood", "它是木头做的"],
          ],
          ['"It was a good idea, but it did not work well. It often opened by itself."', "想法不错，但不好用，常常自己打开。"],
        ],
        [
          ["What does the slider do when it goes up?", "拉头往上走时做什么？"],
          ["Pushes the teeth together so they lock", "把链齿推到一起扣紧"],
          [
            ["Pulls the teeth apart", "把链齿拉开"],
            ["Makes a light", "发出光"],
          ],
          ['"When it goes up, it pushes the teeth together so they lock into each other."', "往上走时，它把链齿推到一起互相扣紧。"],
        ],
        [
          ['Where did the name "zipper" come from?', '"拉链"这个名字从哪里来？'],
          ['The "zip" sound the slider made', '拉头发出的"zip"声'],
          [
            ["The name of the inventor", "发明者的名字"],
            ["A city in China", "中国的一座城市"],
          ],
          ["\"It came from the 'zip' sound the slider made.\"", '它来自拉头发出的"zip"声。'],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-fridge-stays-cold",
      title: ["How a Fridge Stays Cold", "冰箱怎样保持低温"],
      body: `Before fridges, people kept food cold in cellars, in cold rivers or with blocks of ice. Today, almost every kitchen has a fridge. But how does it make cold?

A fridge does not really make cold. It moves heat. It takes heat from inside the box and puts it outside.

It works with a special liquid that goes around and around in thin pipes. This liquid turns into a gas at a very low temperature. When a liquid turns into a gas, it takes in heat. You can feel this on your own skin. When you get out of a swimming pool, the water dries on your skin and you feel cold.

Inside the fridge, the liquid turns into gas and takes heat from the food. Then a pump called a compressor pushes the gas to the back of the fridge. There, the gas turns back into a liquid and gives out its heat. That is why the back of a fridge feels warm.

To help your fridge, do not put hot food in it. Close the door quickly. Do not fill it too full, because cold air needs space to move.

A good fridge keeps food fresh for many days.`,
      glossed: [
        "fridges",
        "fridge",
        "cellars",
        "blocks",
        "liquid",
        "pipes",
        "gas",
        "temperature",
        "pool",
        "dries",
        "pump",
        "compressor",
        "space",
      ],
      questions: [
        [
          ["What does a fridge really do?", "冰箱实际上做什么？"],
          ["It moves heat from inside to outside", "把热量从里面搬到外面"],
          [
            ["It makes ice from air", "用空气造冰"],
            ["It blows cold wind from outside", "从外面吹冷风进来"],
          ],
          ['"It takes heat from inside the box and puts it outside."', "它把箱子里面的热量拿出来放到外面。"],
        ],
        [
          ["Why does the back of a fridge feel warm?", "冰箱后面为什么摸起来是热的？"],
          ["The gas gives out its heat there", "气体在那里放出热量"],
          [
            ["The light is there", "灯在那里"],
            ["The food is there", "食物在那里"],
          ],
          ['"There, the gas turns back into a liquid and gives out its heat."', "在那里，气体变回液体，放出热量。"],
        ],
        [
          ["Why should you not fill a fridge too full?", "为什么冰箱不能装得太满？"],
          ["Cold air needs space to move", "冷空气需要流动的空间"],
          [
            ["The door will break", "门会坏"],
            ["The food will freeze", "食物会冻住"],
          ],
          ['"Do not fill it too full, because cold air needs space to move."', "不要装得太满，因为冷空气需要流动的空间。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-lines-on-every-box",
      title: ["The Lines on Every Box", "每个盒子上的线条"],
      body: `Look at almost anything you buy in a shop: a box of cereal, a book, a bottle of water. Somewhere on it, you will find a group of black and white lines with numbers under them. This is a barcode.

A barcode is a way to write a number that a machine can read very fast. The lines have different widths, and the spaces between them are different too. Each pattern means a number.

At the checkout, the cashier moves the product over a scanner. The scanner shines a red light on the barcode. The black lines take in the light, and the white spaces send it back. The machine reads the pattern and finds the number. Then the shop computer looks up that number and finds the name and price of the product. All this happens in less than a second.

Barcodes made shopping much faster. Before, cashiers had to type every price by hand. Barcodes also help shops know what they have sold, so they know what to order.

The first product with a barcode was scanned in a shop in the United States in 1974. It was a pack of chewing gum. Today, barcodes are scanned billions of times every day.`,
      names: ["United", "States"],
      glossed: [
        "cereal",
        "barcode",
        "barcodes",
        "machine",
        "widths",
        "spaces",
        "pattern",
        "checkout",
        "cashier",
        "cashiers",
        "product",
        "scanner",
        "shines",
        "type",
        "scanned",
        "pack",
        "chewing",
        "gum",
        "billions",
      ],
      questions: [
        [
          ["What is a barcode?", "条形码是什么？"],
          ["A way to write a number for a machine", "让机器读的一种写数字的方法"],
          [
            ["A kind of price", "一种价格"],
            ["The name of a shop", "一家商店的名字"],
          ],
          ['"A barcode is a way to write a number that a machine can read very fast."', "条形码是一种机器能很快读懂的写数字的方法。"],
        ],
        [
          ["What does the scanner shine on the barcode?", "扫描器往条形码上照什么？"],
          ["A red light", "红光"],
          [
            ["A blue light", "蓝光"],
            ["Hot air", "热风"],
          ],
          ['"The scanner shines a red light on the barcode."', "扫描器往条形码上照一束红光。"],
        ],
        [
          ["What was the first product with a barcode?", "第一个带条形码的商品是什么？"],
          ["A pack of chewing gum", "一包口香糖"],
          [
            ["A box of cereal", "一盒麦片"],
            ["A bottle of water", "一瓶水"],
          ],
          ['"It was a pack of chewing gum."', "那是一包口香糖。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-touchscreen-feels-your-finger",
      title: ["How a Touchscreen Feels Your Finger", "触摸屏怎样感觉到你的手指"],
      body: `Every day, we touch the screens of our phones and tablets hundreds of times. We tap, swipe and zoom. But how does the screen know where your finger is?

Most phones today use a kind of touchscreen that works with electricity. Under the glass, there is a very thin grid of lines that you cannot see. A tiny electric field covers the whole screen.

Your body can carry electricity too. When your finger touches the glass, it changes the electric field at that point. The phone measures the change on the lines. It can tell exactly where the change is, so it knows where you touched. It checks the whole screen many times every second. That is how it can follow your finger when you swipe.

This also explains some strange things. Have you tried to use your phone with winter gloves? Usually, it does not work, because the gloves stop the electricity. Some gloves have special fingertips with metal threads, so they work on screens. A pen made of plastic does not work either. But a special pen with a soft tip that carries electricity does.

Water drops can confuse the screen too. That is why phones act strangely in the rain.`,
      glossed: [
        "touchscreen",
        "screens",
        "tablets",
        "tap",
        "swipe",
        "zoom",
        "electricity",
        "grid",
        "electric",
        "field",
        "measures",
        "exactly",
        "explains",
        "gloves",
        "fingertips",
        "metal",
        "threads",
        "plastic",
        "tip",
        "drops",
        "confuse",
        "strangely",
      ],
      questions: [
        [
          ["What is under the glass of the screen?", "屏幕玻璃下面有什么？"],
          ["A thin grid of lines", "一层很细的网格线"],
          [
            ["A small camera", "一个小摄像头"],
            ["Water", "水"],
          ],
          ['"Under the glass, there is a very thin grid of lines that you cannot see."', "玻璃下面有一层看不见的很细的网格线。"],
        ],
        [
          ["Why do winter gloves often not work?", "为什么冬天的手套常常不管用？"],
          ["They stop the electricity", "它们挡住了电"],
          [
            ["They are too warm", "太暖和了"],
            ["They are too big", "太大了"],
          ],
          ['"Usually, it does not work, because the gloves stop the electricity."', "通常不管用，因为手套挡住了电。"],
        ],
        [
          ["Why do phones act strangely in the rain?", "为什么手机在雨中反应奇怪？"],
          ["Water drops confuse the screen", "水滴让屏幕判断出错"],
          [
            ["The phone gets cold", "手机变冷了"],
            ["The battery gets wet", "电池湿了"],
          ],
          ['"Water drops can confuse the screen too."', "水滴也会让屏幕判断出错。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-traffic-lights-work",
      title: ["Red, Yellow, Green", "红、黄、绿"],
      body: `Every day, traffic lights tell millions of cars, bikes and people when to stop and when to go. Red means stop, green means go, and yellow means the light is about to change. But how do traffic lights know when to change?

The first traffic light was put up in London in 1868. It was outside the Houses of Parliament, and a police officer had to turn it by hand. Sadly, it exploded a few weeks later and hurt the police officer.

The first electric traffic lights came in the United States in the early twentieth century. At first, they only had red and green. Later, people added yellow, so drivers had time to slow down.

Simple traffic lights change on a timer. For example, green for forty seconds, yellow for three seconds, then red. But many modern traffic lights are smarter. Some have sensors in the road or cameras that can see how many cars are waiting. If there are many cars on one road and none on the other, the light stays green longer for the busy road.

In some cities, a computer controls all the traffic lights together, so that cars can go through many green lights in a row. There are also buttons for people who want to cross the road.`,
      names: ["London", "Houses", "Parliament", "United", "States"],
      glossed: ["traffic", "sadly", "exploded", "electric", "timer", "smarter", "sensors", "row"],
      questions: [
        [
          ["What does yellow mean?", "黄灯是什么意思？"],
          ["The light is about to change", "灯马上要变了"],
          [
            ["Go faster", "开快点"],
            ["Turn left", "左转"],
          ],
          ['"Yellow means the light is about to change."', "黄灯表示灯马上要变了。"],
        ],
        [
          ["What happened to the first traffic light in London?", "伦敦的第一个交通灯怎样了？"],
          ["It exploded a few weeks later", "几周后爆炸了"],
          [
            ["It worked for a hundred years", "用了一百年"],
            ["Nobody used it", "没人用"],
          ],
          ['"Sadly, it exploded a few weeks later and hurt the police officer."', "不幸的是，几周后它爆炸了，伤到了那位警察。"],
        ],
        [
          ["How do some modern traffic lights know how many cars are waiting?", "一些现代交通灯怎样知道有多少车在等？"],
          ["With sensors in the road or cameras", "用路面传感器或摄像头"],
          [
            ["Drivers call them", "司机打电话"],
            ["They guess", "它们猜"],
          ],
          [
            '"Some have sensors in the road or cameras that can see how many cars are waiting."',
            "有些装有路面传感器或摄像头，能看到有多少车在等。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-alarm-that-smells-smoke",
      title: ["The Alarm That Smells Smoke", "能闻到烟的报警器"],
      body: `Most fires in homes start at night, when people are asleep. Smoke is very dangerous. It can make people sleep more deeply, and it can kill them before the fire reaches them. That is why a smoke alarm is one of the most important machines in a home.

A smoke alarm is a small round box, usually on the ceiling. Smoke rises, so the ceiling is the best place for it. Inside the box, there is a small chamber. A tiny light or a beam of electricity crosses it. When smoke gets into the chamber, it changes the light or the electricity. The alarm notices this and makes a very loud, high sound. It is loud enough to wake people up.

Smoke alarms are cheap, and they save many lives. But they only work if they work! Here are some rules.

Test your alarm once a month. Most alarms have a test button. Press it and listen for the sound.

Change the battery when the alarm starts to beep quietly. Never take the battery out to use it for something else.

Do not cover the alarm or paint it.

Make a plan with your family. Where will you meet outside if the alarm sounds at night?`,
      glossed: [
        "alarm",
        "smoke",
        "deeply",
        "machines",
        "ceiling",
        "rises",
        "chamber",
        "beam",
        "electricity",
        "notices",
        "rules",
        "button",
        "press",
        "battery",
        "beep",
        "quietly",
      ],
      questions: [
        [
          ["Why is the ceiling the best place for a smoke alarm?", "为什么天花板是装烟雾报警器的最佳位置？"],
          ["Smoke rises", "烟往上升"],
          [
            ["It is safe from children", "孩子够不着"],
            ["It looks nice there", "那里看起来好看"],
          ],
          ['"Smoke rises, so the ceiling is the best place for it."', "烟会往上升，所以天花板是最好的位置。"],
        ],
        [
          ["How often should you test your alarm?", "应该多久测试一次报警器？"],
          ["Once a month", "每月一次"],
          [
            ["Once a year", "每年一次"],
            ["Every day", "每天"],
          ],
          ['"Test your alarm once a month."', "每月测试一次报警器。"],
        ],
        [
          ["When should you change the battery?", "什么时候应该换电池？"],
          ["When the alarm starts to beep quietly", "报警器开始轻轻地嘀嘀响时"],
          [
            ["Every week", "每周"],
            ["When there is a fire", "着火时"],
          ],
          ['"Change the battery when the alarm starts to beep quietly."', "报警器开始轻轻地嘀嘀响时，就换电池。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-an-elevator-works",
      title: ["Going Up", "上楼喽"],
      body: `Every day, people take elevators up and down tall buildings. Without elevators, there could be no skyscrapers. Nobody wants to walk up eighty floors!

An elevator is a box, called a car, that moves inside a long, tall space in the building. Most elevators hang on strong steel cables. The cables go up to the top of the building, over a big wheel, and down to a heavy weight on the other side. An electric motor turns the wheel. When the car goes up, the weight goes down, and when the car goes down, the weight goes up. Because of this weight, the motor does not need to work very hard.

Long ago, people were afraid to use elevators. What would happen if the cable broke? In 1854, in New York, an American called Elisha Otis showed his answer. He stood in an elevator high above the crowd, and he told a man to cut the cable. The crowd was shocked. But the elevator stopped after falling only a little. Otis had invented a safety brake. Soon, elevators were in buildings everywhere.

Modern elevators are very fast. Some elevators in tall buildings in China can travel about twenty meters in one second. They also have many safety systems, so they are one of the safest ways to travel.`,
      names: ["New", "York", "American", "Elisha", "Otis", "China"],
      glossed: [
        "elevator",
        "elevators",
        "buildings",
        "systems",
        "skyscrapers",
        "steel",
        "cables",
        "cable",
        "weight",
        "electric",
        "motor",
        "crowd",
        "shocked",
        "invented",
        "brake",
        "safest",
      ],
      questions: [
        [
          ["What is on the other side of the cables?", "钢缆的另一端是什么？"],
          ["A heavy weight", "一个重物"],
          [
            ["Another car", "另一个轿厢"],
            ["Nothing", "什么也没有"],
          ],
          [
            '"The cables go up to the top of the building, over a big wheel, and down to a heavy weight on the other side."',
            "钢缆一直通到楼顶，绕过一个大轮子，再下到另一侧的一个重物上。",
          ],
        ],
        [
          ["What did Elisha Otis tell a man to do?", "奥的斯让一个人做什么？"],
          ["Cut the cable", "剪断钢缆"],
          [
            ["Push the elevator", "推电梯"],
            ["Run away", "跑开"],
          ],
          ['"He stood in an elevator high above the crowd, and he told a man to cut the cable."', "他站在高高的电梯里，让一个人剪断钢缆。"],
        ],
        [
          ["What did Otis invent?", "奥的斯发明了什么？"],
          ["A safety brake", "安全刹车"],
          [
            ["The skyscraper", "摩天楼"],
            ["The electric motor", "电动机"],
          ],
          ['"Otis had invented a safety brake."', "奥的斯发明了一种安全刹车。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-invisible-waves-of-wi-fi",
      title: ["The Invisible Waves of Wi-Fi", "看不见的无线网络"],
      body: `At home, you can watch videos on a tablet in the kitchen, in the bedroom or in the garden. There are no cables. How does the internet get to your tablet? The answer is Wi-Fi.

In most homes, the internet comes into the house through a cable. The cable goes to a small box called a router. The router changes the information into radio waves and sends them out in all directions. Your phone, tablet and computer catch these waves and turn them back into information. They also send waves back to the router. All this happens very fast, many times every second.

You cannot see or feel Wi-Fi waves. They are the same kind of waves as radio, but they carry much more information.

Wi-Fi does not reach very far. It usually works well in one home and a little outside it. Thick walls, floors and metal can make the signal weaker. If the Wi-Fi is slow in your bedroom, the router may be too far away. Putting it in the middle of the home, up high, often helps.

Always use a password for your Wi-Fi. Without one, strangers nearby can use your internet. They might even see what you are doing online.`,
      names: ["Wi-Fi"],
      glossed: [
        "waves",
        "tablet",
        "cables",
        "internet",
        "cable",
        "router",
        "information",
        "radio",
        "directions",
        "thick",
        "metal",
        "signal",
        "weaker",
        "password",
        "strangers",
        "nearby",
        "online",
      ],
      questions: [
        [
          ["What does the router do?", "路由器有什么作用？"],
          ["It changes information into radio waves", "把信息变成无线电波"],
          [
            ["It charges your phone", "给手机充电"],
            ["It makes the internet faster", "让网速变快"],
          ],
          [
            '"The router changes the information into radio waves and sends them out in all directions."',
            "路由器把信息变成无线电波，向四面八方发出去。",
          ],
        ],
        [
          ["What can make the signal weaker?", "什么会让信号变弱？"],
          ["Thick walls, floors and metal", "厚墙、楼板和金属"],
          [
            ["Sunshine", "阳光"],
            ["Music", "音乐"],
          ],
          ['"Thick walls, floors and metal can make the signal weaker."', "厚墙、楼板和金属会让信号变弱。"],
        ],
        [
          ["Why should you use a password for your Wi-Fi?", "为什么要给无线网络设密码？"],
          ["So strangers cannot use your internet", "这样陌生人用不了你的网络"],
          [
            ["So it looks nice", "为了好看"],
            ["So the router stays cool", "让路由器保持凉爽"],
          ],
          ['"Without one, strangers nearby can use your internet."', "没有密码，附近的陌生人就能用你的网络。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-vacuum-cleaner-works",
      title: ["How a Vacuum Cleaner Works", "吸尘器怎样工作"],
      body: `Before vacuum cleaners, people cleaned carpets by taking them outside and hitting them with a stick. It was hard, dusty work. The first powered vacuum cleaner was made in Britain in 1901. It was so big that horses pulled it through the streets, and workers pushed long pipes through the windows of houses.

Today, vacuum cleaners are small and light. How do they work?

Inside, there is an electric motor that turns a fan very fast. The fan pushes air out of the back of the machine. This makes the air pressure inside the machine lower than the air pressure outside. Air always moves from high pressure to low pressure. So air rushes in through the hole at the front, and it carries dust and small pieces of dirt with it.

You can try something similar with a drinking straw. When you suck on the straw, you lower the air pressure inside it, and the drink comes up.

The dirty air goes into a bag or a box. A filter catches the dust, and clean air goes out again.

Many homes now have robot vacuum cleaners. They move around by themselves, and they go back to charge when they are finished.`,
      names: ["Britain"],
      glossed: [
        "vacuum",
        "cleaners",
        "cleaner",
        "carpets",
        "stick",
        "dusty",
        "powered",
        "pipes",
        "electric",
        "motor",
        "fan",
        "machine",
        "pressure",
        "lower",
        "rushes",
        "dust",
        "dirt",
        "similar",
        "straw",
        "suck",
        "filter",
        "robot",
        "charge",
      ],
      questions: [
        [
          ["How did people clean carpets before vacuum cleaners?", "有吸尘器之前人们怎样清洁地毯？"],
          ["They took them outside and hit them", "拿到外面拍打"],
          [
            ["They washed them in the river", "在河里洗"],
            ["They threw them away", "扔掉"],
          ],
          [
            '"Before vacuum cleaners, people cleaned carpets by taking them outside and hitting them with a stick."',
            "有吸尘器之前，人们把地毯拿到外面用棍子拍打。",
          ],
        ],
        [
          ["What pulled the first powered vacuum cleaner?", "第一台电动吸尘器由什么拉着？"],
          ["Horses", "马"],
          [
            ["Cars", "汽车"],
            ["Children", "孩子"],
          ],
          ['"It was so big that horses pulled it through the streets."', "它太大了，要马拉着它走街串巷。"],
        ],
        [
          ["What does the filter do?", "过滤器有什么作用？"],
          ["It catches the dust", "挡住灰尘"],
          [
            ["It makes the air hot", "让空气变热"],
            ["It turns the fan", "转动风扇"],
          ],
          ['"A filter catches the dust, and clean air goes out again."', "过滤器挡住灰尘，干净的空气再出去。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-watch-keeps-time",
      title: ["How a Watch Keeps Time", "手表怎样计时"],
      body: `A watch is a small machine on your wrist. Every second, it must move forward by exactly one second. How does it do that?

Old watches are mechanical. Inside, there is a spring that you wind up by turning a small knob. The spring slowly unwinds and gives power to the watch. But power is not enough. The watch also needs something that moves at a steady speed. In a mechanical watch, this is a tiny wheel that swings from side to side, usually several times every second. Each swing lets the gears move forward by a tiny step. A good mechanical watch has more than one hundred small parts, and many are made by hand.

Most watches today are quartz watches. Quartz is a kind of crystal. When a battery sends electricity through a tiny piece of quartz, it shakes very fast, exactly 32,768 times every second. A small computer chip counts the shakes. When it reaches 32,768, it moves the watch forward by one second. Quartz watches are cheap and very correct, and a battery can last for years.

Smart watches can do even more. They connect to the internet or to signals from space, and they check the correct time again and again. They can also count your steps and check your heart.`,
      glossed: [
        "wrist",
        "exactly",
        "mechanical",
        "spring",
        "wind",
        "knob",
        "unwinds",
        "steady",
        "tiny",
        "swings",
        "swing",
        "gears",
        "quartz",
        "crystal",
        "battery",
        "electricity",
        "shakes",
        "chip",
        "signals",
      ],
      questions: [
        [
          ["What gives power to a mechanical watch?", "什么为机械表提供动力？"],
          ["A spring that slowly unwinds", "慢慢松开的发条"],
          [
            ["A battery", "电池"],
            ["The sun", "太阳"],
          ],
          ['"The spring slowly unwinds and gives power to the watch."', "发条慢慢松开，为手表提供动力。"],
        ],
        [
          ["How many times does the quartz shake every second?", "石英每秒振动多少次？"],
          ["32,768 times", "32,768 次"],
          [
            ["One time", "一次"],
            ["One hundred times", "一百次"],
          ],
          ['"It shakes very fast, exactly 32,768 times every second."', "它振动得非常快，每秒正好 32,768 次。"],
        ],
        [
          ["How do smart watches check the correct time?", "智能手表怎样核对准确时间？"],
          ["They connect to the internet or to signals from space", "连接互联网或来自太空的信号"],
          [
            ["They ask the person wearing them", "问佩戴的人"],
            ["They look at the sun", "看太阳"],
          ],
          [
            '"They connect to the internet or to signals from space, and they check the correct time again and again."',
            "它们连接互联网或来自太空的信号，一次次地核对准确时间。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-the-journey-of-an-email",
      title: ["The Journey of an Email", "一封电子邮件的旅程"],
      body: `You write a message to your cousin in Canada and click "Send". One second later, it is in her inbox, more than ten thousand kilometers away. How does it get there so fast?

First, your email goes to a mail server. A server is a big computer that is always on. Your email company has many of them. The server reads the address. The part after the @ sign tells it which company your cousin uses.

Then your server sends the email to the server of that company. On the way, the email does not travel in one piece. It is broken into many small packets. The packets travel through the internet along different paths. They go through cables under the ground and under the sea. At the end, the packets are put together again in the right order.

The server of your cousin keeps the email until she opens her app. Then her phone or computer downloads it.

The first email was sent in 1971 by an American engineer, Ray Tomlinson. He chose the @ sign for addresses.

Today, people send more than three hundred billion emails every day. But be careful. Emails are not always private. And once you send a message, you cannot get it back.`,
      names: ["Canada", "American", "Ray", "Tomlinson"],
      glossed: [
        "email",
        "emails",
        "cousin",
        "click",
        "inbox",
        "kilometers",
        "server",
        "address",
        "addresses",
        "sign",
        "packets",
        "internet",
        "cables",
        "order",
        "app",
        "downloads",
        "engineer",
        "billion",
        "private",
      ],
      questions: [
        [
          ["What does the part after the @ sign tell the server?", "@后面的部分告诉服务器什么？"],
          ["Which company your cousin uses", "你表姐用哪家公司"],
          [
            ["Her age", "她的年龄"],
            ["Her phone number", "她的电话号码"],
          ],
          ['"The part after the @ sign tells it which company your cousin uses."', "@后面的部分告诉它你表姐用的是哪家公司。"],
        ],
        [
          ["How does an email travel?", "电子邮件是怎样传送的？"],
          ["In many small packets", "分成很多小包"],
          [
            ["In one big piece", "整个一大块"],
            ["By plane", "坐飞机"],
          ],
          ['"It is broken into many small packets."', "它被分成很多小包。"],
        ],
        [
          ["Who sent the first email?", "谁发出了第一封电子邮件？"],
          ["Ray Tomlinson", "雷·汤姆林森"],
          [
            ["A student in Canada", "加拿大的一个学生"],
            ["A teacher in China", "中国的一位老师"],
          ],
          [
            '"The first email was sent in 1971 by an American engineer, Ray Tomlinson."',
            "第一封电子邮件是1971年由美国工程师雷·汤姆林森发出的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-barcode-works",
      title: ["Black and White Lines", "黑白线条"],
      body: `Look at a bottle of water, a book or a box of cereal. Somewhere on it, you will find a small rectangle of black and white lines with numbers under it. This is a barcode.

A barcode is a way of writing numbers that a machine can read quickly. The lines are different widths, and so are the white spaces between them. Each pattern of lines and spaces stands for a number. Most barcodes in shops have thirteen numbers. They show which country the product was registered in, which company made it, and which product it is.

At the supermarket, the cashier passes each thing over a scanner. The scanner shines a red light on the barcode. Black lines take in the light, and white spaces send it back. The scanner reads the pattern and sends the number to a computer. The computer finds the name and price of the product in a second.

The first product to be sold with a barcode was a packet of chewing gum, in the United States in 1974.

Today, we also see square codes made of small black squares. A Japanese engineer invented them in 1994 to keep track of car parts. Now we use them with our phones to pay, to order food and to share contact details.`,
      names: ["United", "States", "Japanese"],
      glossed: [
        "cereal",
        "spaces",
        "rectangle",
        "barcode",
        "barcodes",
        "widths",
        "pattern",
        "product",
        "registered",
        "supermarket",
        "cashier",
        "scanner",
        "shines",
        "packet",
        "chewing",
        "gum",
        "codes",
        "squares",
        "engineer",
        "invented",
        "track",
        "contact",
        "details",
        "quickly",
      ],
      questions: [
        [
          ["What does each pattern of lines and spaces stand for?", "每组线条和空白代表什么？"],
          ["A number", "一个数字"],
          [
            ["A color", "一种颜色"],
            ["A price", "一个价格"],
          ],
          ['"Each pattern of lines and spaces stands for a number."', "每组线条和空白代表一个数字。"],
        ],
        [
          ["What happens to the red light on the black lines?", "红光照到黑线上会怎样？"],
          ["The black lines take in the light", "黑线吸收光"],
          [
            ["The black lines send it back", "黑线把光反射回去"],
            ["The light turns green", "光变成绿色"],
          ],
          ['"Black lines take in the light, and white spaces send it back."', "黑线吸收光，白色空白把光反射回去。"],
        ],
        [
          ["What was the first product sold with a barcode?", "第一个带条形码出售的商品是什么？"],
          ["A packet of chewing gum", "一包口香糖"],
          [
            ["A bottle of water", "一瓶水"],
            ["A car part", "一个汽车零件"],
          ],
          ['"The first product to be sold with a barcode was a packet of chewing gum."', "第一个带条形码出售的商品是一包口香糖。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-stairs-that-move",
      title: ["Stairs That Move", "会动的楼梯"],
      body: `In shopping malls, airports and subway stations, millions of people ride escalators every day. These moving stairs carry people up and down without any effort. But how do they work?

An escalator is like a long loop. The steps are joined together in a chain that goes around and around. At the top, there is an electric motor that pulls the chain. The steps come up from under the floor at the bottom, travel up to the top and then go back down underneath, upside down, to start again.

Each step has small wheels on two tracks. Near the top and the bottom, the tracks change shape so that the steps become flat. That is why you can get on and off easily. In the middle, the steps form stairs.

The handrail moves at the same speed as the steps. It helps you keep your balance.

The first working escalator was built in the United States more than a hundred years ago, as a ride at a beach park. People thought it was very exciting.

To stay safe on an escalator, hold the handrail and stand still. Keep your feet away from the edges of the steps. Be careful with long scarves and shoe laces. And never run up an escalator that is going down!`,
      names: ["United", "States"],
      glossed: [
        "stairs",
        "malls",
        "airports",
        "subway",
        "stations",
        "escalators",
        "effort",
        "escalator",
        "loop",
        "joined",
        "chain",
        "electric",
        "motor",
        "underneath",
        "upside",
        "wheels",
        "tracks",
        "form",
        "handrail",
        "balance",
        "exciting",
        "edges",
        "scarves",
        "laces",
      ],
      questions: [
        [
          ["What pulls the chain of steps?", "什么拉动台阶链条？"],
          ["An electric motor at the top", "顶部的电动机"],
          [
            ["People walking", "走路的人"],
            ["Water", "水"],
          ],
          ['"At the top, there is an electric motor that pulls the chain."', "顶部有一台电动机拉动链条。"],
        ],
        [
          ["Why do the steps become flat near the top and bottom?", "台阶为什么在顶部和底部变平？"],
          ["So you can get on and off easily", "这样上下很方便"],
          [
            ["So they can stop", "这样它们能停下"],
            ["So they look nice", "这样好看"],
          ],
          ['"That is why you can get on and off easily."', "所以你能轻松上下。"],
        ],
        [
          ["What should you do on an escalator?", "乘扶梯时应该怎么做？"],
          ["Hold the handrail and stand still", "扶好扶手，站稳"],
          [
            ["Run up and down", "跑上跑下"],
            ["Sit on the steps", "坐在台阶上"],
          ],
          ['"To stay safe on an escalator, hold the handrail and stand still."', "为了安全，乘扶梯时要扶好扶手，站稳。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-thermometer-reads-heat",
      title: ["How a Thermometer Reads Heat", "温度计怎样测量温度"],
      body: `When you feel ill, your parents may check your temperature with a thermometer. A normal body temperature is about thirty-seven degrees. If it is higher than thirty-eight, you have a fever. This often means that your body is fighting an illness. But how does a thermometer know?

Old thermometers are thin glass tubes with a red or blue liquid inside. When liquid gets warmer, it takes up a little more space. So it goes up in the tube. When it gets colder, it takes up less space and goes down. Numbers on the side of the tube show the temperature.

In the past, many used mercury. It is a silver metal, but it is a liquid. But mercury is poisonous, and if the glass breaks, it is dangerous. So today most countries do not use mercury thermometers anymore.

Digital thermometers use a small sensor. Heat changes it a little. A tiny chip reads the change and shows a number on the screen. Many of them beep when they are ready.

Some thermometers do not even need to touch you. You point them at your forehead or your ear. They read the heat that comes from your body. These are very fast.`,
      glossed: [
        "tubes",
        "thermometer",
        "thermometers",
        "temperature",
        "normal",
        "degrees",
        "fever",
        "tube",
        "liquid",
        "warmer",
        "space",
        "mercury",
        "silver",
        "metal",
        "poisonous",
        "anymore",
        "digital",
        "sensor",
        "chip",
        "screen",
        "beep",
        "forehead",
      ],
      questions: [
        [
          ["What is a normal body temperature?", "正常体温是多少？"],
          ["About thirty-seven degrees", "大约三十七度"],
          [
            ["About forty-five degrees", "大约四十五度"],
            ["About twenty degrees", "大约二十度"],
          ],
          ['"A normal body temperature is about thirty-seven degrees."', "正常体温大约是三十七度。"],
        ],
        [
          ["Why does the liquid go up in the tube?", "液体为什么在管子里上升？"],
          ["Warm liquid takes up more space", "液体变热后占的空间更大"],
          [
            ["The tube gets shorter", "管子变短了"],
            ["Someone pushes it", "有人推它"],
          ],
          ['"When liquid gets warmer, it takes up a little more space."', "液体变热时，占的空间会大一点。"],
        ],
        [
          ["Why do most countries not use mercury thermometers anymore?", "为什么大多数国家不再用水银温度计？"],
          ["Mercury is poisonous", "水银有毒"],
          [
            ["Mercury is too expensive", "水银太贵"],
            ["Mercury is too slow", "水银太慢"],
          ],
          ['"But mercury is poisonous, and if the glass breaks, it is dangerous."', "但水银有毒，如果玻璃破了，就很危险。"],
        ],
      ],
    }),
    passage({
      id: "a2-tech-how-a-plane-stays-up",
      title: ["How a Plane Stays Up", "飞机怎样停留在空中"],
      body: `A big passenger plane can weigh more than three hundred tonnes. That is as heavy as a whole herd of elephants. So how can it fly?

The secret is in the wings. If you look at a wing from the side, the top is curved, and the front is a little higher than the back. When the plane moves forward fast, air flows over and under the wing. The shape of the wing pushes air down. When air is pushed down, the wing is pushed up. This upward push is called lift.

You can feel this yourself. When you are in a car, hold your hand flat out of the window. Then turn the front of your hand up a little. You will feel your hand go up.

But a plane only gets lift if it moves fast. That is why planes need long runways. They must reach a speed of about two hundred and fifty kilometers an hour before they can leave the ground. The engines push the plane forward to get this speed.

To land, the pilot slows the plane down. There is less lift, and the plane comes down gently.

Flying is one of the safest ways to travel. Millions of people fly safely every day.`,
      glossed: [
        "passenger",
        "weigh",
        "tonnes",
        "herd",
        "secret",
        "wings",
        "wing",
        "curved",
        "forward",
        "flows",
        "upward",
        "lift",
        "runways",
        "speed",
        "kilometers",
        "engines",
        "pilot",
        "slows",
        "gently",
        "safest",
        "safely",
      ],
      questions: [
        [
          ["What is lift?", "升力是什么？"],
          ["The upward push on the wing", "机翼受到的向上的推力"],
          [
            ["The engine of the plane", "飞机的发动机"],
            ["The weight of the plane", "飞机的重量"],
          ],
          ['"This upward push is called lift."', "这种向上的推力叫作升力。"],
        ],
        [
          ["Why do planes need long runways?", "飞机为什么需要长跑道？"],
          ["They must reach a high speed first", "必须先达到很高的速度"],
          [
            ["They are very long", "它们很长"],
            ["The pilots like to drive", "飞行员喜欢开车"],
          ],
          ['"That is why planes need long runways."', "所以飞机需要长跑道。"],
        ],
        [
          ["How fast must a plane go to leave the ground?", "飞机要多快才能离地？"],
          ["About two hundred and fifty kilometers an hour", "每小时大约两百五十公里"],
          [
            ["About twenty-five kilometers an hour", "每小时大约二十五公里"],
            ["About two thousand kilometers an hour", "每小时大约两千公里"],
          ],
          [
            '"They must reach a speed of about two hundred and fifty kilometers an hour before they can leave the ground."',
            "它们必须达到每小时大约两百五十公里的速度才能离地。",
          ],
        ],
      ],
    }),
  ],
};
