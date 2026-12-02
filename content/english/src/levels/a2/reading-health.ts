// The reading unit of the A2 theme Health and the Body: visits to the doctor, accidents and good habits.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-health",
  "a2-words-body-2",
  "a2-words-staying-well",
  "a2-words-at-the-doctor",
  "should-and-must",
  "have-to",
]);

/** readingHealth is the reading unit of the theme Health and the Body. */
export const readingHealth: ReadingUnitDef = {
  id: "a2-reading-health",
  title: t("Health and the Body", "健康和身体"),
  passages: [
    passage({
      id: "a2-health-a-visit-to-the-dentist",
      title: ["A Visit to the Dentist", "看牙医"],
      body: `Last Tuesday I had a toothache, so Mom made an appointment with the dentist. I was worried, because I don't like dentists.

The dentist, Dr. Wong, was a friendly woman with a big smile. She asked me to sit in a large chair and open my mouth. Then she checked all my teeth carefully.

"You have a small problem here," she said. "This tooth is not healthy. It isn't serious, but I must fix it today." She fixed my tooth in twenty minutes, and it didn't hurt very much.

After that, she gave me some advice. "You should brush your teeth two times a day, for two minutes. And you should not eat a lot of candy. Come back in six months."

Now I brush my teeth every morning and every night, and I eat fruit after school, not candy. I'm not afraid of the dentist now.`,
      grammar: ["should-and-must", "past-simple-irregular"],
      names: ["Dr", "Wong"],
      questions: [
        [
          ["Why did the writer go to the dentist?", "作者为什么去看牙医？"],
          ["Because of a toothache", "因为牙疼"],
          [
            ["Because of a headache", "因为头疼"],
            ["For a check at school", "为了学校的体检"],
          ],
          ['The first sentence says: "Last Tuesday I had a toothache."', "第一句说作者牙疼，所以妈妈预约了牙医。"],
        ],
        [
          ["How long did it take to fix the tooth?", "补牙用了多长时间？"],
          ["Twenty minutes", "二十分钟"],
          [
            ["Two minutes", "两分钟"],
            ["An hour", "一个小时"],
          ],
          ['The passage says: "She fixed my tooth in twenty minutes."', "文中说她用二十分钟补好了牙；两分钟是刷牙的时间。"],
        ],
        [
          ["What advice did the dentist give?", "牙医给了什么建议？"],
          ["Brush your teeth two times a day", "每天刷两次牙"],
          [
            ["Never eat fruit", "永远不要吃水果"],
            ["Come back next week", "下周再来"],
          ],
          [
            'The dentist says: "You should brush your teeth two times a day, for two minutes."',
            "牙医用 should 给出建议：每天刷两次牙，每次两分钟；她让作者六个月后再来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-need-sleep",
      title: ["Why We Need Sleep", "我们为什么需要睡觉"],
      body: `Everyone needs sleep, but many people don't sleep enough. Children like you should sleep for nine to eleven hours every night. Older people need seven to nine hours.

When you sleep, your body rests and grows. Your heart works more slowly, and your body repairs itself. Your head is busy too. It works on the things you learned during the day, so you can remember them.

If you don't sleep enough, you feel tired and weak. You can't think well at school, and you get ill more easily. Some people also feel angry or sad.

So how can you sleep better? Here is some advice. You should go to bed at the same time every night. You should not use your phone or watch TV in bed, because their light makes it difficult to sleep. You should also get some exercise during the day, but not late in the evening. And don't drink coffee or tea after lunch!

Sleep is not lost time. It is one of the most important things you can do for your health.`,
      grammar: ["should-and-must"],
      questions: [
        [
          ["How many hours should children sleep every night?", "孩子每晚应该睡几个小时？"],
          ["Nine to eleven", "九到十一个小时"],
          [
            ["Seven to nine", "七到九个小时"],
            ["Five to six", "五到六个小时"],
          ],
          [
            'The passage says: "Children like you should sleep for nine to eleven hours every night."',
            "七到九个小时是年纪大一些的人需要的睡眠。",
          ],
        ],
        [
          ["What does your head do while you sleep?", "睡觉时你的大脑在做什么？"],
          ["It works on the things you learned", "处理你白天学到的东西"],
          [
            ["It stops working", "停止工作"],
            ["It makes your heart work faster", "让心脏跳得更快"],
          ],
          [
            'The passage says: "It works on the things you learned during the day, so you can remember them."',
            "文中说睡觉时大脑也很忙，会处理白天学到的东西，让你记住。心脏反而跳得更慢。",
          ],
        ],
        [
          ["Why shouldn't you use your phone in bed?", "为什么不应该在床上用手机？"],
          ["Its light makes it difficult to sleep", "它的光让人难以入睡"],
          [
            ["It is bad for your bones", "对骨头不好"],
            ["Your parents get angry", "父母会生气"],
          ],
          ['The passage says: "because their light makes it difficult to sleep."', "because 后面给出了原因：手机和电视的光让人难以入睡。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-bike-accident",
      title: ["The Bike Accident", "自行车事故"],
      body: `Last Friday my friend Omar had an accident on his bike. We were riding home from school down a big hill. Omar was going very fast, and he didn't see a stone on the road. His bike hit the stone, and he fell.

I stopped and ran to him. His knee was red with blood, and he couldn't move his arm. "It hurts," he said. "It really hurts." I was scared, but I called his mother on my phone, and she came in her car ten minutes later.

They went to the hospital. A doctor checked his arm and said that a bone was broken. Omar had to rest his arm for six weeks.

He couldn't play football or write with his right hand for a long time, and he was bored. I visited him every day after school and helped him with his homework.

Now his arm is fine again, and we ride our bikes together. But Omar always rides slowly down the hill, and he looks carefully at the road.`,
      grammar: ["have-to", "past-simple-irregular"],
      names: ["Omar"],
      questions: [
        [
          ["Why did Omar fall?", "奥马尔为什么摔倒了？"],
          ["His bike hit a stone", "他的自行车撞上了一块石头"],
          [
            ["A car hit him", "一辆车撞了他"],
            ["His bike was broken", "他的自行车坏了"],
          ],
          [
            'The passage says: "he didn\'t see a stone on the road. His bike hit the stone, and he fell."',
            "他骑得太快，没看见路上的石头，车撞上石头后摔倒了。",
          ],
        ],
        [
          ["What did the writer do after the accident?", "事故发生后作者做了什么？"],
          ["Called Omar's mother", "给奥马尔的妈妈打电话"],
          [
            ["Took Omar to the hospital", "把奥马尔送到医院"],
            ["Rode home alone", "一个人骑车回家"],
          ],
          ['The writer says: "I called his mother on my phone."', "作者打电话叫来了奥马尔的妈妈，是妈妈开车送他去的医院。"],
        ],
        [
          ["How long did Omar have to rest his arm?", "奥马尔的胳膊要休养多久？"],
          ["Six weeks", "六周"],
          [
            ["Ten days", "十天"],
            ["Six months", "六个月"],
          ],
          ['The passage says: "Omar had to rest his arm for six weeks."', "文中用 had to 说他必须让胳膊休养六周。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-healthy-habits-for-school-days",
      title: ["Healthy Habits for School Days", "上学日的健康习惯"],
      body: `A healthy day starts in the morning. Here are five habits for school days.

1. Have breakfast. Your body needs food after the night. Eggs, bread, fruit and milk are all good.

2. Drink water. You should drink six to eight glasses of water a day, so take a bottle of water to school.

3. Move your body. You don't have to play a sport, but you should exercise for an hour every day. You can walk to school, ride a bike or dance in your room.

4. Wash your hands. Wash them before you eat and after you use the bathroom. It helps you stay healthy.

5. Take a break from your books. Every hour, stand up and look out of the window for a minute. It's good for your eyes and your neck.

These habits are easy, and they are free. Try them for a week, and see how you feel!`,
      grammar: ["should-and-must", "have-to"],
      questions: [
        [
          ["How much water should you drink a day?", "一天应该喝多少水？"],
          ["Six to eight glasses", "六到八杯"],
          [
            ["One bottle", "一瓶"],
            ["Two glasses", "两杯"],
          ],
          ['Habit 2 says: "You should drink six to eight glasses of water a day."', "第二条习惯说每天应该喝六到八杯水。"],
        ],
        [
          ["Do you have to play a sport?", "你必须参加一项运动吗？"],
          ["No, but you should exercise every day", "不必，但应该每天锻炼"],
          [
            ["Yes, every day after school", "是的，每天放学后"],
            ["Yes, but only at school", "是的，但只在学校"],
          ],
          [
            'Habit 3 says: "You don\'t have to play a sport, but you should exercise for an hour every day."',
            "don't have to 表示“不必”：不一定要运动项目，走路、骑车、跳舞都可以。",
          ],
        ],
        [
          ["Why should you look out of the window every hour?", "为什么每小时要看看窗外？"],
          ["It is good for your eyes and your neck", "对眼睛和脖子有好处"],
          [
            ["To see the weather", "为了看天气"],
            ["To rest your hands", "为了让手休息"],
          ],
          ['Habit 5 says: "It\'s good for your eyes and your neck."', "第五条习惯说看看窗外对眼睛和脖子有好处。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-a-fever-before-the-big-game",
      title: ["A Fever Before the Big Game", "大赛前发烧"],
      body: `On Thursday night Lucy felt terrible. Her head hurt, her throat hurt, and she was very hot. Her father checked her temperature: thirty-nine degrees. She had a fever.

Lucy was worried. On Saturday her basketball team had the most important game of the year, and she was their best player.

The next morning they went to the doctor. "You have a bad cold," said Dr. Hill. "You must stay at home and rest for three days. Take one of these pills every morning, and drink a lot of water. You should not play basketball this weekend."

Lucy cried. "But it's the big game!" she said. "I'm sorry," said the doctor, "but your health is more important than a game."

On Saturday Lucy watched the game on her computer in bed. Her team played well without her and won by two points. After the game, the players called her and sang a song for her. Lucy felt much better.`,
      grammar: ["should-and-must", "past-simple-irregular"],
      names: ["Lucy", "Dr", "Hill"],
      questions: [
        [
          ["What was Lucy's temperature?", "露西的体温是多少？"],
          ["Thirty-nine degrees", "三十九度"],
          [
            ["Thirty-seven degrees", "三十七度"],
            ["Forty degrees", "四十度"],
          ],
          ['The passage says: "Her father checked her temperature: thirty-nine degrees."', "爸爸给她量了体温：三十九度。"],
        ],
        [
          ["What did the doctor say Lucy must do?", "医生说露西必须做什么？"],
          ["Stay at home and rest for three days", "在家休息三天"],
          [
            ["Play only half of the game", "只打半场比赛"],
            ["Go to the hospital", "去医院"],
          ],
          [
            'The doctor says: "You must stay at home and rest for three days."',
            "医生用 must 说明她必须在家休息三天，并且这个周末不该打球。",
          ],
        ],
        [
          ["What happened in the game?", "比赛结果怎样？"],
          ["Lucy's team won by two points", "露西的球队赢了两分"],
          [
            ["Lucy's team lost", "露西的球队输了"],
            ["Lucy played for ten minutes", "露西上场打了十分钟"],
          ],
          [
            'The passage says: "Her team played well without her and won by two points."',
            "露西在床上用电脑看比赛，她的球队没有她也赢了两分。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-strong-bones",
      title: ["Strong Bones", "强壮的骨骼"],
      body: `There are more than two hundred bones in your body. They hold you up, they protect your heart and other important parts of your body, and they help you move.

Bones are alive. They grow when you are young, and they keep growing until you are about twenty-five. After that, they slowly get weaker, so it is important to build strong bones when you are young.

How can you do that? First, you need the right food. Milk, beans, fish and green vegetables are all good for your bones. Second, you need exercise. When you run, jump, dance or climb, your bones get stronger. Swimming is good for your heart, but running and jumping are better for your bones. Third, you need the sun. Your skin uses the sun to help your bones, so you should play outside every day.

Bones can break in an accident, but young bones repair themselves quickly. So eat well, move a lot and go outside!`,
      grammar: ["should-and-must"],
      questions: [
        [
          ["How many bones are there in your body?", "你身体里有多少块骨头？"],
          ["More than two hundred", "两百多块"],
          [
            ["About twenty-five", "大约二十五块"],
            ["About one hundred", "大约一百块"],
          ],
          [
            'The first sentence says: "There are more than two hundred bones in your body."',
            "第一句说身体里有两百多块骨头；二十五是骨头停止生长的年龄。",
          ],
        ],
        [
          ["Until what age do your bones grow?", "骨头长到多少岁？"],
          ["About twenty-five", "大约二十五岁"],
          [
            ["About ten", "大约十岁"],
            ["About fifty", "大约五十岁"],
          ],
          ['The passage says: "they keep growing until you are about twenty-five."', "文中说骨头一直长到大约二十五岁，之后慢慢变弱。"],
        ],
        [
          ["Which is better for your bones?", "哪种运动对骨头更好？"],
          ["Running and jumping", "跑和跳"],
          [
            ["Swimming", "游泳"],
            ["Sleeping a lot", "多睡觉"],
          ],
          [
            'The passage says: "Swimming is good for your heart, but running and jumping are better for your bones."',
            "游泳对心脏好，跑和跳对骨头更好。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-night-of-the-ambulance",
      title: ["The Night of the Ambulance", "救护车来的那一夜"],
      body: `It was two o'clock in the morning when I woke up. Someone was shouting in the apartment next to ours. It was our neighbor, Mrs. Chen. "Help! Please help!"

My mother ran to her door. Mr. Chen was on the kitchen floor. He couldn't speak, and he had a terrible pain near his heart.

Mom called the emergency number and told them what was wrong. "Don't move him," they said. "An ambulance is coming." I stayed with Mrs. Chen and held her hand. She was very worried.

Eight minutes later, the ambulance arrived. Two people in green ran up the stairs. They checked his heart and gave him some medicine, and then they carried him down to the ambulance. Mrs. Chen went with them to the hospital.

Mr. Chen stayed in the hospital for two weeks. When he came home, he came to our apartment with flowers. "Thank you," he said. "You called quickly, and that is why I am alive."`,
      grammar: ["past-simple-irregular"],
      names: ["Mrs", "Mr", "Chen"],
      questions: [
        [
          ["When did this happen?", "这件事是什么时候发生的？"],
          ["At two o'clock in the morning", "凌晨两点"],
          [
            ["At two o'clock in the afternoon", "下午两点"],
            ["At eight o'clock in the evening", "晚上八点"],
          ],
          ['The first sentence says: "It was two o\'clock in the morning when I woke up."', "第一句说那是凌晨两点。"],
        ],
        [
          ["What did the writer's mother do?", "作者的妈妈做了什么？"],
          ["She called the emergency number", "拨打了急救电话"],
          [
            ["She drove Mr. Chen to the hospital", "开车送陈先生去医院"],
            ["She gave Mr. Chen some medicine", "给陈先生吃药"],
          ],
          ['The passage says: "Mom called the emergency number and told them what was wrong."', "妈妈打了急救电话；给药的是救护车上的人。"],
        ],
        [
          ["How long did Mr. Chen stay in the hospital?", "陈先生在医院住了多久？"],
          ["Two weeks", "两周"],
          [
            ["Eight minutes", "八分钟"],
            ["Two days", "两天"],
          ],
          ['The passage says: "Mr. Chen stayed in the hospital for two weeks."', "八分钟是救护车赶到的时间，陈先生在医院住了两周。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-grandpas-new-diet",
      title: ["Grandpa's New Diet", "爷爷的新饮食"],
      body: `Last month my grandpa went to the doctor for a check. The doctor listened to his heart and said that it was weak. "You must start a new diet," she said.

Grandpa loves food. For breakfast he always had fried eggs and bread with a lot of butter. For lunch he ate meat with rice, and in the evening he had noodles with a salty sauce. He also drank three cups of coffee with sugar every day.

Now he has a new diet. He has to eat fish and chicken, not red meat. He eats a lot of vegetables and fruit, and he cooks with a little oil, not butter. He has only one cup of coffee in the morning, without sugar.

At first Grandpa was not happy. "This food is boring!" he said. But Grandma found some new recipes, and now he says that some of them are delicious. He also walks in the park with his dog every morning.

Last week the doctor checked him again. "Your heart is stronger," she said. Grandpa smiled. "Good. Can I have some cake now?" "No," said the doctor and Grandma together.`,
      grammar: ["have-to", "should-and-must"],
      questions: [
        [
          ["What did the doctor say about Grandpa's heart at first?", "医生起初说爷爷的心脏怎么样？"],
          ["It was weak", "很弱"],
          [
            ["It was strong", "很强"],
            ["It was too big", "太大了"],
          ],
          [
            'The passage says: "The doctor listened to his heart and said that it was weak."',
            "医生听了他的心脏，说心脏很弱，要开始新的饮食。",
          ],
        ],
        [
          ["What does Grandpa drink now?", "爷爷现在喝什么？"],
          ["One cup of coffee without sugar", "一杯不加糖的咖啡"],
          [
            ["Three cups of coffee with sugar", "三杯加糖的咖啡"],
            ["Tea with honey", "加蜂蜜的茶"],
          ],
          [
            'The passage says: "He has only one cup of coffee in the morning, without sugar."',
            "三杯加糖咖啡是他以前的习惯，现在只在早上喝一杯不加糖的。",
          ],
        ],
        [
          ["What did the doctor say last week?", "上周医生说了什么？"],
          ["His heart is stronger", "他的心脏更强了"],
          [
            ["He can eat cake again", "他又可以吃蛋糕了"],
            ["He must go to the hospital", "他必须去医院"],
          ],
          [
            'The doctor says: "Your heart is stronger." Then she and Grandma both say no to the cake.',
            "医生说他的心脏更强了；至于蛋糕，医生和奶奶一起说“不行”。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-drinking-enough-water",
      title: ["Drinking Enough Water", "喝足够的水"],
      body: `More than half of your body is water. It is in your blood, your brain, your skin and even your bones. Every day, you lose some of this water. You lose it when you go to the toilet, and you lose a lot through your skin when you are hot or when you exercise. So you need to drink again and again during the day.

If you do not drink enough, you may get a headache. You may feel tired, and it may be hard to focus in class. Some people think they are hungry when they are really thirsty.

How much should you drink? Doctors say that most children need about six to eight cups a day. You need more on hot days and after sports. Food helps too. Fruit and vegetables such as watermelon, oranges and cucumbers have lots of water in them. Soup is also a good choice.

What is the best drink? Usually it is just water. Sweet drinks and juice have a lot of sugar, and sugar is bad for your teeth. Milk is a healthy choice too.

Here is an easy habit. Keep a bottle of water on your desk at school, and drink a little at every break. If your mouth feels dry, do not wait. Drink something!`,
      questions: [
        [
          ["What may happen if you do not drink enough water?", "如果喝水不够，可能会怎样？"],
          ["You may get a headache and feel tired", "你可能会头疼、感到疲倦"],
          [
            ["You may feel very full after meals", "你饭后可能会觉得很撑"],
            ["Your teeth may become weak", "你的牙齿可能会变坏"],
          ],
          ['"If you do not drink enough, you may get a headache. You may feel tired."', "如果喝得不够，你可能会头疼，可能会觉得累。"],
        ],
        [
          ["Which food is given as an example of food with lots of water?", "文中举了哪种食物作为含水多的例子？"],
          ["Watermelon", "西瓜"],
          [
            ["Bread", "面包"],
            ["Rice", "米饭"],
          ],
          [
            '"Fruit and vegetables such as watermelon, oranges and cucumbers have lots of water in them."',
            "西瓜、橙子和黄瓜这类水果蔬菜含有大量水分。",
          ],
        ],
        [
          ["Why are sweet drinks not the best choice?", "为什么甜饮料不是最好的选择？"],
          ["They have a lot of sugar, which is bad for your teeth", "它们含糖多，对牙齿不好"],
          [
            ["They make you hungry very quickly", "它们会让你很快就饿"],
            ["They have less water than milk", "它们含的水比牛奶少"],
          ],
          ['"Sweet drinks and juice have a lot of sugar, and sugar is bad for your teeth."', "甜饮料和果汁含糖多，糖对牙齿不好。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-a-broken-arm",
      title: ["A Broken Arm", "胳膊骨折了"],
      body: `Last month, Tom fell during a basketball game at school. He put out his hand when he fell, and he heard a strange sound. Then his arm began to hurt very badly.

His dad drove him to the hospital. A doctor looked at his arm and sent him for an X-ray. The X-ray showed that one of the bones in his arm was broken. "Don't worry," the doctor said. "Young bones get better quickly."

The doctor covered his arm in something hard and white, from his hand almost to his shoulder. It kept the bone still, so it could grow back together. He had to wear it for six weeks.

The first few days were difficult. He could not put on his clothes alone, and he could not play any sports. Worst of all, it was his right arm, and he usually writes with his right hand. So he started to write with his left hand. At first his letters were big and ugly, but slowly they got better.

His friends wrote their names and drew funny pictures on the white cover. "I felt like a famous person," Tom says.

After six weeks, the doctor took the cover off. His arm looked thin and weak, but the bone was fine again.`,
      names: ["Tom"],
      questions: [
        [
          ["How did the doctor find out that the bone was broken?", "医生是怎么发现骨头断了的？"],
          ["From an X-ray", "通过X光片"],
          [
            ["From Tom's teacher", "从汤姆的老师那里"],
            ["By asking Tom to move his arm", "让汤姆活动胳膊"],
          ],
          ['"The X-ray showed that one of the bones in his arm was broken."', "X光片显示他胳膊里的一根骨头断了。"],
        ],
        [
          ["Why was the hard white cover on his arm?", "他胳膊上为什么有硬硬的白色外壳？"],
          ["To keep the bone still so it could grow back together", "让骨头保持不动，好重新长在一起"],
          [
            ["To keep his arm warm in winter", "让胳膊在冬天保暖"],
            ["So his friends could write on it", "让朋友们可以在上面写字"],
          ],
          ['"It kept the bone still, so it could grow back together."', "它让骨头保持不动，好重新长在一起。"],
        ],
        [
          ["What did Tom learn to do while his arm was broken?", "胳膊骨折期间，汤姆学会了做什么？"],
          ["Write with his left hand", "用左手写字"],
          [
            ["Play basketball with one hand", "用一只手打篮球"],
            ["Draw funny pictures", "画有趣的画"],
          ],
          [
            '"So he started to write with his left hand. At first his letters were big and ugly, but slowly they got better."',
            "于是他开始用左手写字，起初字又大又难看，但慢慢变好了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-taking-care-of-your-eyes",
      title: ["Taking Care of Your Eyes", "保护你的眼睛"],
      body: `Your eyes work hard all day. They help you read, play, cross the road and see the faces of your friends. So it is important to take care of them.

Today, many children cannot see things far away clearly. They need glasses to see the blackboard. Doctors say there are two main reasons. First, children spend many hours looking at things that are very close, like books, phones and tablets. Second, they spend too little time outside.

Here are some simple ways to protect your eyes.

Go outside every day. Doctors say that about two hours outside each day can help the eyes of children stay healthy. You can play sports, take a walk or just look at things far away.

Take breaks. When you read or use a screen, stop every twenty minutes. Look at something far away for twenty seconds.

Do not hold your book or your phone too close to your face. Also, make sure there is good light. Do not read in the dark, or in bed with only the light of a phone.

Finally, see an eye doctor once a year. If you have trouble seeing the board at school, tell your parents or your teacher.`,
      questions: [
        [
          ["What are the two main reasons why many children cannot see far away?", "许多孩子看不清远处的两个主要原因是什么？"],
          ["They look at close things for hours and spend too little time outside", "他们长时间看近处的东西，户外时间太少"],
          [
            ["They eat too much sugar and sleep too little", "他们吃糖太多，睡觉太少"],
            ["They read too fast and in very bright light", "他们读得太快，光线又太亮"],
          ],
          [
            '"First, children spend many hours looking at things that are very close ... Second, they spend too little time outside."',
            "第一，孩子们长时间看很近的东西……第二，他们在户外的时间太少。",
          ],
        ],
        [
          ["What should you do every twenty minutes when you use a screen?", "用屏幕时每二十分钟应该做什么？"],
          ["Look at something far away for twenty seconds", "看远处的东西二十秒"],
          [
            ["Close your eyes for twenty minutes", "闭眼二十分钟"],
            ["Go outside for two hours", "去户外两个小时"],
          ],
          ['"Stop every twenty minutes. Look at something far away for twenty seconds."', "每二十分钟停一下，看远处的东西二十秒。"],
        ],
        [
          ["How often should you see an eye doctor?", "应该多久看一次眼科医生？"],
          ["Once a year", "一年一次"],
          [
            ["Once a month", "一个月一次"],
            ["Only when your eyes hurt", "只在眼睛疼的时候"],
          ],
          ['"Finally, see an eye doctor once a year."', "最后，每年看一次眼科医生。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-too-much-sugar",
      title: ["Too Much Sugar", "糖吃得太多"],
      body: `Sugar tastes good. It is in cakes, candy, ice cream and juice. But it is also in many foods that do not taste very sweet, like bread, sauces and even some soups. Most people eat much more sugar than they need.

Why is too much sugar a problem? First, it is bad for your teeth. Tiny living things in your mouth love sugar. When they eat it, they make something that slowly makes holes in your teeth.

Second, sugar gives you a lot of energy very quickly, but the energy does not last. After a sweet snack, you may feel full of energy for a short time. Then you suddenly feel tired and hungry again.

Third, eating too much sugar for many years can make people fat and ill.

Doctors say that people should eat less than six small spoons of added sugar a day. That is not much. One bottle of a sweet drink can have more than eight spoons of sugar in it!

Here are some easy ways to eat less sugar. Drink water or milk instead of sweet drinks. Eat fresh fruit when you want something sweet. Read the information on food packets. And keep cakes and candy for special days, like birthdays.`,
      questions: [
        [
          ["How does sugar make holes in your teeth?", "糖是怎样让牙齿出现洞的？"],
          ["Tiny living things in your mouth eat it and make something that hurts your teeth", "嘴里的微小生物吃糖后产生损坏牙齿的东西"],
          [
            ["Sugar is very hard and breaks your teeth", "糖很硬，会把牙齿弄坏"],
            ["Sugar makes your teeth too cold", "糖让牙齿太凉"],
          ],
          [
            '"Tiny living things in your mouth love sugar. When they eat it, they make something that slowly makes holes in your teeth."',
            "嘴里的微小生物爱吃糖，它们吃糖后产生的东西会慢慢在牙上弄出洞来。",
          ],
        ],
        [
          ["How do you often feel some time after a sweet snack?", "吃甜食后过一会儿，人往往会有什么感觉？"],
          ["Tired and hungry again", "又累又饿"],
          [
            ["Full of energy for the whole day", "一整天精力充沛"],
            ["Very thirsty and cold", "很渴而且很冷"],
          ],
          ['"Then you suddenly feel tired and hungry again."', "然后你会突然又觉得累又觉得饿。"],
        ],
        [
          ["What is one way to eat less sugar?", "少吃糖的一个办法是什么？"],
          ["Eat fresh fruit when you want something sweet", "想吃甜的时就吃新鲜水果"],
          [
            ["Drink juice instead of water", "用果汁代替水"],
            ["Eat cake only in the morning", "只在早上吃蛋糕"],
          ],
          ['"Eat fresh fruit when you want something sweet."', "想吃甜的东西时，就吃新鲜水果。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-feeling-nervous-before-exams",
      title: ["Feeling Nervous Before Exams", "考试前的紧张"],
      body: `It is normal to feel nervous before an exam. Your heart beats fast, your hands feel cold, and you may not want to eat. Some students cannot sleep the night before. A little stress can help you focus, but too much stress makes it hard to think.

Here are some ways to feel calmer.

Start early. If you study a little every day for two weeks, you will feel much more ready than if you study all night before the exam.

Sleep well. Your brain needs sleep to remember what you learned. Going to bed late to study more usually does not help.

Take slow, deep breaths. Count to four as the air comes in, and count to four again as it goes out. Do this five times. It really helps your body to relax.

Move your body. A short walk or some exercise can make you feel better.

Talk about it. Tell a friend, a parent or a teacher how you feel. You will probably find that they felt the same at your age.

Finally, remember that one exam is only one exam. It does not decide your whole life. Do your best, and be kind to yourself.`,
      questions: [
        [
          ["What can too much stress do?", "压力太大会怎样？"],
          ["It makes it hard to think", "让人难以思考"],
          [
            ["It helps you remember more", "让你记住更多"],
            ["It makes you sleep longer", "让你睡得更久"],
          ],
          [
            '"A little stress can help you focus, but too much stress makes it hard to think."',
            "一点压力能帮你集中注意力，但压力太大会让人难以思考。",
          ],
        ],
        [
          ["Why should you sleep well before an exam?", "考试前为什么要睡好？"],
          ["Your brain needs sleep to remember what you learned", "大脑需要睡眠来记住学过的东西"],
          [
            ["You can study more in the morning", "早上可以多学一会儿"],
            ["Exams always start very early", "考试总是很早开始"],
          ],
          ['"Your brain needs sleep to remember what you learned."', "大脑需要睡眠来记住学过的内容。"],
        ],
        [
          ["How should you breathe when you feel nervous?", "紧张时应该怎样呼吸？"],
          ["Slowly, counting to four in and four out", "慢慢地，吸气数到四，呼气再数到四"],
          [
            ["Very fast, ten times", "很快地呼吸十次"],
            ["Hold your breath for one minute", "屏住呼吸一分钟"],
          ],
          ['"Count to four as the air comes in, and count to four again as it goes out."', "吸气时数到四，呼气时再数到四。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-breakfast-matters",
      title: ["Why Breakfast Matters", "为什么早餐很重要"],
      body: `Have you ever gone to school without breakfast? Some get up late, some are not hungry in the morning, and some think it will help them stay slim. But doctors say that breakfast is a very important meal.

When you wake up, you have not eaten for ten or twelve hours. Your body needs energy, and so does your brain. Studies show that students who eat breakfast usually focus better in class. They remember more, and they feel less tired in the morning.

Students who miss breakfast are often very hungry before lunch. Then they may buy sweet or fried snacks, which are not healthy. So missing breakfast does not really help people stay slim.

What is a good breakfast? It does not need to be big or take a long time. Try to have some food that gives you energy, like bread, rice, noodles or porridge. Add something that helps you grow, like an egg, milk, yogurt or beans.

Here are some quick ideas: a boiled egg, a glass of milk and a banana; porridge with a little honey; or bread with cheese and an apple.

If you are never hungry in the morning, start small. Even a glass of milk is better than nothing.`,
      questions: [
        [
          ["How does breakfast help students in class?", "早餐对学生上课有什么帮助？"],
          ["They focus better and remember more", "他们更专注，记住的更多"],
          [
            ["They can stay awake all night", "他们能整夜不睡"],
            ["They do not need to eat lunch", "他们不用吃午饭"],
          ],
          ['"Students who eat breakfast usually focus better in class. They remember more."', "吃早餐的学生上课通常更专注，记住的也更多。"],
        ],
        [
          ["Why does missing breakfast not help people stay slim?", "为什么不吃早餐并不能帮人保持苗条？"],
          ["They get very hungry and may eat unhealthy snacks", "他们会很饿，可能去吃不健康的零食"],
          [
            ["Breakfast has no energy in it", "早餐里没有能量"],
            ["They sleep more in the morning", "他们早上睡得更多"],
          ],
          [
            '"Students who miss breakfast are often very hungry before lunch. Then they may buy sweet or fried snacks."',
            "不吃早餐的学生午饭前常常很饿，于是可能去买甜的或油炸的零食。",
          ],
        ],
        [
          ["What does the text suggest if you are never hungry in the morning?", "如果早上从来不饿，文中建议怎么做？"],
          ["Start small, for example with a glass of milk", "从少量开始，比如喝一杯牛奶"],
          [
            ["Eat a very big breakfast anyway", "无论如何都吃一顿丰盛的早餐"],
            ["Wait and eat a big lunch", "等着吃一顿丰盛的午饭"],
          ],
          [
            '"If you are never hungry in the morning, start small. Even a glass of milk is better than nothing."',
            "如果早上从来不饿，就从少量开始，哪怕一杯牛奶也比什么都不吃强。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-colds-and-the-flu",
      title: ["Colds and the Flu", "感冒和流感"],
      body: `Every winter, many people get a cold or the flu. They are both illnesses caused by viruses, but they are not the same.

A cold is usually not serious. You may have a sore throat, a cough and a nose that will not stop running. Most people feel better after about a week. The flu is stronger, and it often comes on suddenly. You may have a high fever, a headache and pain all over your body. You may feel so tired that you cannot get out of bed for several days.

Viruses spread from person to person. When an ill person coughs, tiny drops fly into the air. Other people take them in with the air, or they touch something with the virus on it and then touch their face.

There are some easy ways to protect yourself. Wash your hands often, especially before you eat. Do not touch your eyes, nose and mouth. Get enough sleep, and eat lots of fruit and vegetables.

If you are ill, stay at home and rest. Drink lots of water. Cover your mouth when you cough, so you do not give the illness to other people. Most medicine cannot kill a cold virus, but some medicine can help you feel better while your body fights it.`,
      questions: [
        [
          ["How is the flu different from a cold?", "流感和感冒有什么不同？"],
          ["The flu is stronger and often comes on suddenly", "流感更严重，常常突然发作"],
          [
            ["The flu is not caused by a virus", "流感不是病毒引起的"],
            ["The flu only lasts one day", "流感只持续一天"],
          ],
          ['"The flu is stronger, and it often comes on suddenly."', "流感更厉害，而且常常突然发作。"],
        ],
        [
          ["How do viruses spread when an ill person coughs?", "病人咳嗽时，病毒是怎样传播的？"],
          ["Tiny drops fly into the air", "微小的飞沫飞到空气中"],
          [
            ["The virus goes into the water", "病毒进入水里"],
            ["The cough makes the room cold", "咳嗽让房间变冷"],
          ],
          ['"When an ill person coughs, tiny drops fly into the air."', "病人咳嗽时，微小的飞沫会飞到空气中。"],
        ],
        [
          ["What should you do when you cough?", "咳嗽时应该怎么做？"],
          ["Cover your mouth", "捂住嘴"],
          [
            ["Open the window", "打开窗户"],
            ["Drink some medicine", "喝点药"],
          ],
          ['"Cover your mouth when you cough, so you do not give the illness to other people."', "咳嗽时捂住嘴，免得把病传给别人。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-staying-safe-in-the-sun",
      title: ["Staying Safe in the Sun", "晒太阳要注意安全"],
      body: `The sun is good for us. It makes us feel happy, and it helps our bodies make something that our bones need to stay strong. But too much sun can be dangerous.

The sun sends out a kind of light that we cannot see, called UV light. It can burn your skin, even on a cloudy day. Skin that is burned becomes red, and it hurts. After many years, too much sun can also make skin look old early, and it can cause skin cancer.

The sun is strongest in the middle of the day, from about ten in the morning to four in the afternoon. In summer, try to stay out of the sun at this time.

When you are outside, wear a hat and sunglasses to protect your face and eyes. Light clothes that cover your arms and legs are also useful. Put sun cream on any skin that is not covered. Put it on again every two hours, and after swimming.

Drink lots of water too. On hot days, your body loses water quickly, and you may get a headache or feel ill.

Remember that the sun is strong in the mountains and on snow too, not only at the beach. People who go skiing can get burned as well.`,
      glossed: ["UV"],
      questions: [
        [
          ["Can UV light burn your skin on a cloudy day?", "阴天时紫外线会晒伤皮肤吗？"],
          ["Yes, it can", "会"],
          [
            ["No, only on sunny days", "不会，只有晴天才会"],
            ["Only if you are swimming", "只有游泳时才会"],
          ],
          ['"It can burn your skin, even on a cloudy day."', "即使在阴天，它也会晒伤你的皮肤。"],
        ],
        [
          ["When is the sun strongest?", "太阳什么时候最强？"],
          ["From about ten in the morning to four in the afternoon", "大约上午十点到下午四点"],
          [
            ["Early in the morning", "一大早"],
            ["In the evening", "傍晚"],
          ],
          [
            '"The sun is strongest in the middle of the day, from about ten in the morning to four in the afternoon."',
            "太阳在一天中间最强，大约从上午十点到下午四点。",
          ],
        ],
        [
          ["How often should you put on sun cream?", "应该多久涂一次防晒霜？"],
          ["Every two hours and after swimming", "每两小时一次，游泳后也要涂"],
          [
            ["Once a day in the morning", "每天早上一次"],
            ["Only when your skin is red", "只在皮肤发红时"],
          ],
          ['"Put it on again every two hours, and after swimming."', "每两小时再涂一次，游泳后也要涂。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-need-exercise",
      title: ["Why We Need Exercise", "我们为什么需要运动"],
      body: `Doctors say that young people should be active for about one hour every day. This does not have to be a sport. Walking quickly, riding a bike, dancing and playing games in the playground are all good exercise.

Why is exercise so important? First, it makes your heart stronger. Your heart works all the time, and it gets stronger when you use it. A strong heart can send blood around your body more easily.

Second, exercise is good for your bones. When you run and jump, your bones grow thicker and harder. This helps to protect them for the rest of your life.

Exercise is also good for your brain. After exercise, many people find it easier to think and remember things.

It can also help you feel happier. When you exercise, your body makes things that help you feel good.

Finally, people who exercise often sleep better at night.

You do not need to do all your exercise at one time. Ten minutes in the morning, twenty at lunch and half an hour after school is fine. The most important thing is to find something you enjoy, so you want to do it every day.`,
      questions: [
        [
          ["How long should children be active every day?", "孩子们每天应该活动多久？"],
          ["About one hour", "大约一小时"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About three hours", "大约三小时"],
          ],
          ['"Doctors say that young people should be active for about one hour every day."', "医生说，年轻人每天应该活动大约一小时。"],
        ],
        [
          ["Why does exercise make your heart stronger?", "为什么运动能让心脏更强壮？"],
          ["The heart gets stronger when you use it", "心脏越用越强壮"],
          [
            ["Exercise makes the heart bigger than the brain", "运动让心脏比大脑还大"],
            ["Exercise stops the heart from working", "运动让心脏停止工作"],
          ],
          ['"Your heart works all the time, and it gets stronger when you use it."', "心脏一直在工作，越用越强壮。"],
        ],
        [
          ["Must you do all your exercise at one time?", "运动必须一次做完吗？"],
          ["No, you can do it in a few short parts", "不必，可以分几次做"],
          [
            ["Yes, always in the morning", "是的，总是在早上"],
            ["Yes, always after school", "是的，总是在放学后"],
          ],
          ['"You do not need to do all your exercise at one time."', "你不需要一次做完所有的运动。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-take-care-of-your-ears",
      title: ["Take Care of Your Ears", "保护你的耳朵"],
      body: `We use our ears all day long, to talk with friends, listen to music and hear danger, like a car behind us. But many people do not take care of them.

Inside your ear, there are thousands of very small hairs. When sound comes into your ear, these hairs move and send messages to your brain. Very loud sounds can hurt these hairs. If they are hurt too much or too often, they cannot grow back. Then you lose some of your hearing forever.

How loud is too loud? But loud music, very busy roads and some machines can be dangerous if you hear them for a long time. Many young people listen to music in their ears for hours every day, often very loudly.

Here is a simple rule. If someone one meter away cannot hear you when you speak in a normal voice, the music is too loud. Doctors also say you should not listen at more than about sixty percent of the top level, and you should give your ears a rest after an hour.

If you go to a concert, do not stand next to the big speakers. And if your ears ring after a loud noise, it means they need a rest.`,
      glossed: ["hairs", "speakers"],
      questions: [
        [
          ["What happens to the small hairs in your ear when they are hurt too often?", "耳朵里的细毛常常受伤会怎样？"],
          ["They cannot grow back", "它们不能再长出来"],
          [
            ["They grow longer", "它们会长得更长"],
            ["They move to the brain", "它们会移到大脑"],
          ],
          ['"If they are hurt too much or too often, they cannot grow back."', "如果它们受伤太重或太频繁，就不能再长出来。"],
        ],
        [
          ["How can you tell if your music is too loud?", "怎样判断音乐太响了？"],
          ["Someone one meter away cannot hear your normal voice", "一米外的人听不见你正常说话"],
          [
            ["The music makes you want to dance", "音乐让你想跳舞"],
            ["Your phone battery goes down quickly", "手机电量下降得很快"],
          ],
          [
            '"If someone one meter away cannot hear you when you speak in a normal voice, the music is too loud."',
            "如果一米外的人听不见你正常说话，那音乐就太响了。",
          ],
        ],
        [
          ["What does it mean if your ears ring after a loud noise?", "很响的声音后耳朵嗡嗡响说明什么？"],
          ["Your ears need a rest", "耳朵需要休息"],
          [
            ["Your ears are very healthy", "耳朵非常健康"],
            ["You need to clean your ears", "你需要清洁耳朵"],
          ],
          ['"And if your ears ring after a loud noise, it means they need a rest."', "如果很响的声音后耳朵嗡嗡响，说明它们需要休息了。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-keeping-cool-on-hot-days",
      title: ["Keeping Cool on Hot Days", "炎热天气如何保持凉爽"],
      body: `In many places, summers are getting hotter. Very hot weather can be dangerous, especially for babies, old people and people who work or play sports outside.

Our bodies need to stay at about thirty-seven degrees. When it is hot, we lose water through our skin, and this helps us to cool down. But if we lose too much water and do not drink enough, the body gets too hot. A person may get a bad headache, feel weak or sick, or even fall down. This can be very serious.

Here are some ways to stay safe. First, drink water often, even when you are not thirsty. Sweet drinks are not as good. Second, wear light clothes in light colors. Dark colors take in more heat. Third, try to stay inside in the hottest part of the day, from about noon to four o'clock. If you go out, wear a hat.

At home, close the curtains during the day to keep the sun out, and open the windows at night when the air is cooler. A cool shower can also help.

Never leave a child or a pet in a car on a hot day, not even for a few minutes. A car can become very hot inside very quickly.`,
      glossed: ["curtains"],
      questions: [
        [
          ["Who is very hot weather especially dangerous for?", "酷热天气对谁特别危险？"],
          ["Babies, old people and people who work or play sports outside", "婴儿、老人和在户外工作或运动的人"],
          [
            ["Only teenagers", "只有青少年"],
            ["People who live near the sea", "住在海边的人"],
          ],
          [
            '"Very hot weather can be dangerous, especially for babies, old people and people who work or play sports outside."',
            "它还可能有危险，尤其是对婴儿、老人和在户外工作或运动的人。",
          ],
        ],
        [
          ["Why should you wear clothes in light colors?", "为什么要穿浅色衣服？"],
          ["Dark colors take in more heat", "深色吸收更多热量"],
          [
            ["Light colors are cheaper", "浅色更便宜"],
            ["Light colors keep you dry", "浅色让你保持干燥"],
          ],
          ['"Second, wear light clothes in light colors. Dark colors take in more heat."', "第二，穿浅色的轻薄衣服，深色会吸收更多热量。"],
        ],
        [
          ["When should you open the windows?", "什么时候应该开窗？"],
          ["At night when the air is cooler", "晚上空气凉一些的时候"],
          [
            ["In the middle of the day", "正午"],
            ["Never", "永远不要"],
          ],
          ['"Open the windows at night when the air is cooler."', "晚上空气凉一些时把窗户打开。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-clean-hands-stop-illness",
      title: ["Clean Hands Stop Illness", "干净的手能防病"],
      body: `Our hands touch many things every day: doors, phones, money, desks and other people. On many of these things, there are tiny living things called germs. They are too small to see, but some of them can make us ill.

When we touch our eyes, nose or mouth with dirty hands, germs can get inside our bodies. This is one of the most common ways that people catch a cold, the flu or illnesses of the stomach.

Washing your hands is one of the easiest ways to stay healthy. But you need to do it the right way. Water alone is not enough. First, make your hands wet. Then use soap and rub your hands together for at least twenty seconds. That is about as long as singing the "Happy Birthday" song two times. Do not forget the back of your hands, between your fingers and under your nails. Then wash off the soap with clean water and dry your hands with a clean towel.

When should you wash your hands? Always before you eat or cook, after you use the toilet, after you play outside or touch animals, and after you cough or blow your nose.

Doctors say that washing hands well can stop many illnesses.`,
      glossed: ["germs", "soap", "rub", "nails", "towel"],
      questions: [
        [
          ["How do germs get inside our bodies?", "细菌是怎样进入我们身体的？"],
          ["When we touch our eyes, nose or mouth with dirty hands", "我们用脏手摸眼睛、鼻子或嘴巴时"],
          [
            ["When we drink clean water", "我们喝干净的水时"],
            ["When we sleep too much", "我们睡得太多时"],
          ],
          [
            '"When we touch our eyes, nose or mouth with dirty hands, germs can get inside our bodies."',
            "我们用脏手摸眼睛、鼻子或嘴巴时，细菌就可能进入身体。",
          ],
        ],
        [
          ["How long should you rub your hands with soap?", "应该用肥皂搓手多长时间？"],
          ["At least twenty seconds", "至少二十秒"],
          [
            ["Two seconds", "两秒"],
            ["Ten minutes", "十分钟"],
          ],
          ['"Then use soap and rub your hands together for at least twenty seconds."', "然后用肥皂搓手至少二十秒。"],
        ],
        [
          ["Which is one time you should wash your hands?", "下面哪个时候应该洗手？"],
          ["Before you eat", "吃饭前"],
          [
            ["Before you go to sleep only", "只在睡觉前"],
            ["After you read a book only", "只在读书后"],
          ],
          [
            '"Always before you eat or cook, after you use the toilet, after you play outside or touch animals."',
            "吃饭或做饭前、上厕所后、在外面玩或摸动物后，都要洗手。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-do-not-sit-too-long",
      title: ["Do Not Sit Too Long", "别久坐"],
      body: `How many hours do you sit every day? Think about it. You sit at breakfast, on the bus, in class, while you do your homework and while you watch TV or play games. Many students sit for more than ten hours a day.

Our bodies are made to move. When we sit for a long time without a break, our blood moves more slowly, and our muscles do not work. Over many years, sitting too much can make people gain weight, and it can cause problems with the heart.

Sitting in a bad way can also hurt your back and neck. Many people bend forward to look at their phones or computers. This puts a lot of pressure on the neck.

So what can you do? First, stand up and move around every thirty minutes. Walk to get a drink of water, or stretch your arms and legs. Second, sit up straight, with your feet flat on the floor and your back against the chair. Third, keep your screen at the same height as your eyes, so you do not need to look down.

Finally, try to walk or ride a bike to school, and spend some of your free time outside.`,
      glossed: ["muscles", "gain", "weight", "bend", "forward", "stretch", "height"],
      questions: [
        [
          ["How long do many students sit every day?", "许多学生每天坐多久？"],
          ["More than ten hours", "超过十个小时"],
          [
            ["About one hour", "大约一个小时"],
            ["Less than three hours", "不到三个小时"],
          ],
          ['"Many students sit for more than ten hours a day."', "许多学生每天坐超过十个小时。"],
        ],
        [
          ["Why can looking at your phone hurt your neck?", "为什么看手机会伤脖子？"],
          ["People bend forward, which puts pressure on the neck", "人们向前低头，给脖子带来压力"],
          [
            ["Phones are too heavy", "手机太重"],
            ["The light from phones is too bright", "手机的光太亮"],
          ],
          [
            '"Many people bend forward to look at their phones or computers. This puts a lot of pressure on the neck."',
            "很多人向前低头看手机或电脑，这给脖子带来很大压力。",
          ],
        ],
        [
          ["How often should you stand up and move?", "应该多久起身活动一次？"],
          ["Every thirty minutes", "每三十分钟"],
          [
            ["Every three hours", "每三个小时"],
            ["Once a day", "每天一次"],
          ],
          ['"First, stand up and move around every thirty minutes."', "第一，每三十分钟站起来走动一下。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-smoke-hurts-everyone",
      title: ["Smoke Hurts Everyone", "吸烟伤害每个人"],
      body: `Smoking is one of the biggest causes of illness in the world. Every year, it kills about eight million people. Doctors have known this for more than seventy years, but many people still smoke.

Why is smoking so bad? When people smoke, they take in smoke that has thousands of chemicals. Many of them are poisonous, and dozens of them can cause cancer. Smoke hurts the lungs, the heart and almost every part of the body. People who smoke are much more likely to have heart problems and cancer.

Smoke also hurts people who do not smoke. When someone smokes in a room or a car, everyone there takes in the smoke too. This is especially bad for children, because their bodies are still growing. Children who live with smokers get ill more often.

That is why many countries do not allow smoking in restaurants, schools, hospitals, trains and other public places.

Why do people start? Many start when they are teenagers, because their friends smoke or because they think it looks cool. But smoking is very hard to stop. The body soon wants more and more.

The best way to stay safe is simple: never start. And if someone in your family smokes, you can tell them that you worry about them.`,
      glossed: ["chemicals", "poisonous", "dozens", "lungs", "likely", "smokers", "public", "teenagers"],
      questions: [
        [
          ["How many people does smoking kill every year?", "吸烟每年导致多少人死亡？"],
          ["About eight million", "大约八百万"],
          [
            ["About eight thousand", "大约八千"],
            ["About eighty", "大约八十"],
          ],
          ['"Every year, it kills about eight million people."', "它每年导致大约八百万人死亡。"],
        ],
        [
          ["Why is smoke especially bad for children?", "为什么烟对孩子特别有害？"],
          ["Their bodies are still growing", "他们的身体还在发育"],
          [
            ["They breathe more slowly", "他们呼吸更慢"],
            ["They do not like the smell", "他们不喜欢那味道"],
          ],
          ['"This is especially bad for children, because their bodies are still growing."', "这对孩子特别有害，因为他们的身体还在发育。"],
        ],
        [
          ["What is the best way to stay safe from smoking?", "远离吸烟危害的最好方法是什么？"],
          ["Never start", "从不开始"],
          [
            ["Smoke only outside", "只在外面吸"],
            ["Smoke only a little", "只吸一点"],
          ],
          ['"The best way to stay safe is simple: never start."', "最好的方法很简单：永远不开始。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-eat-every-color",
      title: ["Eat Every Color", "吃遍各种颜色"],
      body: `Doctors often say, "Eat lots of fruit and vegetables." They also say: try to eat many colors every day. Why does color matter?

Fruit and vegetables get their colors from natural things inside them. Different colors often mean different things that are good for your body.

Red fruit and vegetables, like tomatoes, strawberries and red peppers, are good for your heart.

Orange and yellow ones, like carrots, oranges and corn, help your eyes and your skin. Carrots really can help you see well, but they will not let you see in the dark!

Green ones, like broccoli, spinach and green beans, help your bones and your blood.

Blue and purple ones, like grapes, may help your brain.

White and brown ones, like garlic, onions and mushrooms, can help your body fight illness.

No single fruit or vegetable has everything you need. That is why color is a simple guide. Look at your plate at dinner. If it is all brown and white, like rice, bread and meat, try to add some colors. A good goal is about five portions of fruit and vegetables a day. One portion is about as much as you can hold in your hand.`,
      glossed: ["natural", "broccoli", "spinach", "grapes", "mushrooms", "portions", "portion"],
      questions: [
        [
          ["What are red fruit and vegetables good for?", "红色的水果和蔬菜对什么有好处？"],
          ["Your heart", "心脏"],
          [
            ["Your hair", "头发"],
            ["Your teeth", "牙齿"],
          ],
          [
            '"Red fruit and vegetables, like tomatoes, strawberries and red peppers, are good for your heart."',
            "红色的水果和蔬菜，比如番茄、草莓和红辣椒，对心脏有好处。",
          ],
        ],
        [
          ["Can carrots help you see in the dark?", "胡萝卜能让你在黑暗中看见东西吗？"],
          ["No, but they help you see well", "不能，但它们有助于视力"],
          [
            ["Yes, if you eat a lot", "能，如果吃很多"],
            ["Yes, but only at night", "能，但只在夜里"],
          ],
          [
            '"Carrots really can help you see well, but they will not let you see in the dark!"',
            "胡萝卜确实有助于视力，但不能让你在黑暗中看见东西！",
          ],
        ],
        [
          ["How much is one portion?", "一份大概是多少？"],
          ["About as much as you can hold in your hand", "大约一手能拿住的量"],
          [
            ["A whole plate", "一整盘"],
            ["One small seed", "一粒小种子"],
          ],
          ['"One portion is about as much as you can hold in your hand."', "一份大约是你一只手能拿住的量。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-tai-chi-in-the-morning",
      title: ["Tai Chi in the Morning", "清晨打太极"],
      body: `Early in the morning, in parks all over China, you can see groups of people moving slowly and quietly together. They are doing tai chi, a kind of exercise that started in China hundreds of years ago.

Tai chi looks very easy. People move their arms and legs slowly, like water, and they breathe deeply. But it is not as easy as it looks. You need to control your body carefully and stand on one leg for a long time.

Doctors around the world have studied tai chi. It is very good for health, especially for older people.

First, it helps balance. As people get older, they often fall more easily. Falls can be very dangerous for old people, because their bones break more easily. Tai chi helps to make the legs stronger and improves balance, so people fall less.

Second, it is gentle. People with weak knees or a bad back can usually do it, because there is no running or jumping.

Third, it helps the mind. The movements are slow, and you think about each one. So many people feel calm after tai chi.

Many parks have free groups. Why not join one?`,
      glossed: ["tai", "chi", "breathe", "deeply", "balance", "improves", "gentle", "knees", "movements", "calm", "relaxed"],
      questions: [
        [
          ["How do people move when they do tai chi?", "打太极时人们怎样运动？"],
          ["Slowly, like water", "慢慢地，像水一样"],
          [
            ["Very fast, like runners", "很快，像跑步者一样"],
            ["By jumping high", "高高跳起"],
          ],
          [
            '"People move their arms and legs slowly, like water, and they breathe deeply."',
            "人们慢慢地移动手臂和腿，像水一样，并深深地呼吸。",
          ],
        ],
        [
          ["Why is tai chi especially good for older people?", "为什么太极对老年人特别好？"],
          ["It helps balance, so they fall less", "它有助于平衡，让他们少摔跤"],
          [
            ["It makes them run faster", "它让他们跑得更快"],
            ["It helps them sleep all day", "它让他们整天睡觉"],
          ],
          [
            '"Tai chi helps to make the legs stronger and improves balance, so people fall less."',
            "太极能让腿更有力，改善平衡，所以人们摔跤更少。",
          ],
        ],
        [
          ["Why can people with weak knees do tai chi?", "为什么膝盖不好的人也能打太极？"],
          ["There is no running or jumping", "没有跑跳动作"],
          [
            ["They can sit down all the time", "他们可以一直坐着"],
            ["They use special shoes", "他们穿特殊的鞋"],
          ],
          [
            '"People with weak knees or a bad back can usually do it, because there is no running or jumping."',
            "膝盖不好或背不好的人通常也能打，因为没有跑跳动作。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-cough",
      title: ["Why We Cough", "我们为什么咳嗽"],
      body: `Everyone coughs sometimes. But a cough is actually your body protecting you.

When something gets into your throat or the tubes that carry air to your chest, your body wants to push it out. It could be a small piece of food or some smoke. So your body pushes air out very fast, at more than one hundred kilometers an hour. That is a cough.

Many coughs come with a cold or the flu. When you are ill, your body makes extra liquid in your nose and throat. Coughing helps to clear it. These coughs usually go away by themselves in one to three weeks. Drinking warm water and honey can help. But never give honey to babies under one year old.

When you cough, tiny drops fly out of your mouth. They can carry illness to other people. So always cover your mouth. The best way is to cough into a tissue or into the inside of your arm, not into your hand. If you use your hand, you can pass the illness to everything you touch. Then wash your hands.

See a doctor if your cough lasts more than three weeks, if you cough up blood, or if it is hard to breathe.`,
      glossed: ["actually", "throat", "tubes", "chest", "extra", "liquid", "coughing", "tissue", "lasts", "breathe"],
      questions: [
        [
          ["What is a cough really doing?", "咳嗽实际上在做什么？"],
          ["Protecting your body by pushing things out", "通过把东西排出来保护身体"],
          [
            ["Making you hungry", "让你饥饿"],
            ["Making your throat bigger", "让喉咙变大"],
          ],
          ['"But a cough is actually your body protecting you."', "但咳嗽其实是身体在保护你。"],
        ],
        [
          ["Where is the best place to cough?", "咳嗽时最好对着哪里？"],
          ["Into a tissue or the inside of your arm", "对着纸巾或手臂内侧"],
          [
            ["Into your hand", "对着手"],
            ["Into the air", "对着空中"],
          ],
          [
            '"The best way is to cough into a tissue or into the inside of your arm, not into your hand."',
            "最好对着纸巾或手臂内侧咳嗽，而不是对着手。",
          ],
        ],
        [
          ["When should you see a doctor?", "什么时候应该去看医生？"],
          ["If your cough lasts more than three weeks", "如果咳嗽超过三周"],
          [
            ["After every cough", "每次咳嗽后"],
            ["Only if you cough at night", "只在晚上咳嗽时"],
          ],
          [
            '"See a doctor if your cough lasts more than three weeks, if you cough up blood, or if it is hard to breathe."',
            "如果咳嗽超过三周、咳血或呼吸困难，就要去看医生。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-two-minutes-twice-a-day",
      title: ["Two Minutes, Twice a Day", "每天两次，每次两分钟"],
      body: `Your teeth have to last for your whole life. Children lose their first teeth, but the second teeth are the last ones. So it is very important to take care of them.

The main danger for teeth is something called plaque. Plaque is a soft, sticky layer that forms on your teeth every day. It is full of tiny living things. When you eat sugar, these living things make acid, and the acid makes holes in your teeth. Plaque can also make your gums red and sore.

The good news is that brushing removes plaque. Dentists say you should brush your teeth twice a day, in the morning and before bed, for two minutes each time. Two minutes is longer than most people think. Try using a timer or a song.

Brush gently, in small circles. Do not forget the teeth at the very back of your mouth. Change your toothbrush every three months, or when it starts to look old.

After you brush at night, do not eat or drink anything except water. Also try not to eat sweet snacks between meals.

Finally, visit a dentist once or twice a year, even if your teeth do not hurt. Small problems are much easier to fix early.`,
      glossed: [
        "plaque",
        "sticky",
        "layer",
        "forms",
        "acid",
        "gums",
        "sore",
        "brushing",
        "removes",
        "dentists",
        "brush",
        "timer",
        "gently",
        "circles",
        "toothbrush",
        "except",
        "dentist",
      ],
      questions: [
        [
          ["What is plaque?", "牙菌斑是什么？"],
          ["A soft, sticky layer on your teeth", "牙齿上一层软而黏的东西"],
          [
            ["A kind of sweet", "一种糖"],
            ["A part of your toothbrush", "牙刷的一部分"],
          ],
          ['"Plaque is a soft, sticky layer that forms on your teeth every day."', "牙菌斑是每天在牙齿上形成的一层软而黏的东西。"],
        ],
        [
          ["How long should you brush each time?", "每次应该刷多久？"],
          ["Two minutes", "两分钟"],
          [
            ["Thirty seconds", "三十秒"],
            ["Ten minutes", "十分钟"],
          ],
          [
            '"Dentists say you should brush your teeth twice a day, in the morning and before bed, for two minutes each time."',
            "牙医说，每天应该刷两次牙，早上和睡前各一次，每次两分钟。",
          ],
        ],
        [
          ["How often should you change your toothbrush?", "多久应该换一次牙刷？"],
          ["Every three months", "每三个月"],
          [
            ["Every week", "每周"],
            ["Every five years", "每五年"],
          ],
          [
            '"Change your toothbrush every three months, or when it starts to look old."',
            "每三个月换一次牙刷，或者在它看起来旧了的时候换。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-when-food-makes-you-ill",
      title: ["When Food Makes You Ill", "食物过敏"],
      body: `Most people can eat peanuts, eggs or milk with no problem. But for some people, these foods are dangerous. These people have a food allergy.

When you have an allergy, your body makes a mistake. It thinks a normal food is an enemy, and it starts to fight it. This fight causes the problems.

The signs of an allergy can be small or very serious. Some people get red spots on their skin, and the skin itches. Their lips or face may get bigger. Some people feel sick in the stomach. In the worst cases, a person cannot breathe well. This is an emergency, and they need a doctor at once.

The most common foods that cause allergies are peanuts and other nuts, milk, eggs, fish, shellfish, wheat and soy. Many children have allergies to milk or eggs, and some of them grow out of it when they get older. Allergies to peanuts often last for life.

People with a serious allergy must be very careful. They read the label on every packet of food. When they eat in a restaurant, they tell the waiter about their allergy. Some carry special medicine with them all the time.

If a friend has an allergy, never give them food without checking first.`,
      glossed: [
        "spots",
        "lips",
        "peanuts",
        "allergy",
        "allergies",
        "normal",
        "enemy",
        "causes",
        "cause",
        "itches",
        "stomach",
        "breathe",
        "emergency",
        "nuts",
        "shellfish",
        "wheat",
        "soy",
        "label",
        "packet",
        "checking",
      ],
      questions: [
        [
          ["What happens when you have an allergy?", "过敏时会发生什么？"],
          ["Your body thinks a normal food is an enemy", "身体把普通食物当成敌人"],
          [
            ["Your body cannot find any food", "身体找不到食物"],
            ["You get taller", "你长高了"],
          ],
          ['"It thinks a normal food is an enemy, and it starts to fight it."', "身体把普通食物当成敌人，开始和它斗争。"],
        ],
        [
          ["Which allergy often lasts for life?", "哪种过敏常常持续一生？"],
          ["An allergy to peanuts", "花生过敏"],
          [
            ["An allergy to milk", "牛奶过敏"],
            ["An allergy to eggs", "鸡蛋过敏"],
          ],
          ['"Allergies to peanuts often last for life."', "花生过敏常常持续一生。"],
        ],
        [
          ["What do people with a serious allergy do in a restaurant?", "严重过敏的人在饭店里怎么做？"],
          ["They tell the waiter about their allergy", "告诉服务员自己过敏"],
          [
            ["They only drink water", "只喝水"],
            ["They cook their own food", "自己做饭"],
          ],
          ['"When they eat in a restaurant, they tell the waiter about their allergy."', "他们在饭店吃饭时，会告诉服务员自己过敏。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-small-cuts-and-scrapes",
      title: ["Small Cuts", "小伤口"],
      body: `Everyone gets small cuts. You can cut your finger with a knife or a piece of paper. You can fall off your bike and hurt your knee. Most small cuts are not dangerous, and you can take care of them at home.

First, wash your hands with soap. Your hands may have germs on them, and germs can make a cut worse.

Next, clean the cut. Hold it under clean, cool water for a few minutes. Wash away any dirt or small stones. You do not need strong medicine. Clean water is usually enough.

If the cut is bleeding, press on it with a clean cloth. Press for a few minutes and do not lift the cloth to look. Most small cuts stop bleeding quickly.

Then cover the cut with a plaster. This keeps it clean while it heals. Change the plaster every day, or when it gets wet or dirty.

Do not pick at the dry, hard top of the cut. It protects the new skin under it.

Sometimes a cut needs a doctor. Go to a doctor if it is deep, if it does not stop bleeding after ten minutes, or if an animal bit you. Also see a doctor if, after a few days, the cut gets red, hot and more painful.`,
      glossed: [
        "cuts",
        "cut",
        "knee",
        "soap",
        "germs",
        "dirt",
        "bleeding",
        "cloth",
        "lift",
        "plaster",
        "heals",
        "pick",
        "protects",
        "deep",
        "bit",
        "painful",
      ],
      questions: [
        [
          ["What should you do first?", "第一步应该做什么？"],
          ["Wash your hands with soap", "用肥皂洗手"],
          [
            ["Put on a plaster", "贴创可贴"],
            ["Call a doctor", "给医生打电话"],
          ],
          ['"First, wash your hands with soap."', "首先，用肥皂洗手。"],
        ],
        [
          ["How should you stop the bleeding?", "怎样止血？"],
          ["Press on it with a clean cloth", "用干净的布按住"],
          [
            ["Put it in hot water", "放进热水里"],
            ["Run around", "跑来跑去"],
          ],
          ['"If the cut is bleeding, press on it with a clean cloth."', "如果伤口流血，用干净的布按住。"],
        ],
        [
          ["When should you see a doctor?", "什么时候应该去看医生？"],
          ["If an animal bit you", "被动物咬伤时"],
          [
            ["If the cut is very small", "伤口很小时"],
            ["If you used a plaster", "用了创可贴时"],
          ],
          [
            '"Go to a doctor if it is deep, if it does not stop bleeding after ten minutes, or if an animal bit you."',
            "如果伤口很深、十分钟后还流血，或者是被动物咬的，就去看医生。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-hardest-working-muscle",
      title: ["Your Hard-Working Heart", "勤劳的心脏"],
      body: `Make a fist with your hand. Your heart is about the same size. It sits in your chest, a little to the left. It is a muscle, and it never stops working.

The job of the heart is to push blood around your body. Blood carries air and food to every part of you, from your brain to your feet. The heart pushes the blood through long tubes. If you put all these tubes from one person in a line, they would go around the world more than twice.

Each push is one heartbeat. When an adult is resting, the heart beats about sixty to one hundred times a minute. That is about one hundred thousand times a day, every day of your life.

You can feel your heartbeat. Put two fingers on the inside of your wrist and count for one minute. Then run up and down the stairs and count again. Your heart beats faster, because your muscles need more blood when you move.

How can you keep your heart healthy? Move your body every day. Running, swimming, cycling and even fast walking make the heart stronger. Eat lots of fruit and vegetables, and not too much salt. And never start smoking.

Your heart works hard for you. Be kind to it.`,
      glossed: ["fist", "chest", "muscle", "muscles", "tubes", "heartbeat", "adult", "resting", "beats", "wrist", "cycling", "smoking"],
      questions: [
        [
          ["How big is your heart?", "你的心脏有多大？"],
          ["About the size of your fist", "和拳头差不多大"],
          [
            ["About the size of your head", "和头差不多大"],
            ["About the size of a finger", "和手指差不多大"],
          ],
          ['"Make a fist with your hand. Your heart is about the same size."', "握紧拳头，你的心脏差不多就这么大。"],
        ],
        [
          ["How often does an adult's heart beat when resting?", "成年人休息时心跳多快？"],
          ["About sixty to one hundred times a minute", "每分钟约六十到一百次"],
          [
            ["About ten times a minute", "每分钟约十次"],
            ["About one thousand times a minute", "每分钟约一千次"],
          ],
          [
            '"When an adult is resting, the heart beats about sixty to one hundred times a minute."',
            "成年人休息时，心脏每分钟跳六十到一百次左右。",
          ],
        ],
        [
          ["Why does your heart beat faster when you run?", "为什么跑步时心跳会加快？"],
          ["Your muscles need more blood", "肌肉需要更多血液"],
          [
            ["You are scared", "你害怕"],
            ["Your heart gets smaller", "心脏变小了"],
          ],
          [
            '"Your heart beats faster, because your muscles need more blood when you move."',
            "你的心跳加快，是因为运动时肌肉需要更多血液。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-how-vaccines-protect-you",
      title: ["Teaching Your Body to Fight", "教身体去战斗"],
      body: `When germs get into your body, your body fights them. It makes special fighters that attack the germs. After it wins, it remembers that germ. If the same germ comes again, your body knows it and can fight it very quickly. This is why many people get some illnesses only once.

A vaccine uses this clever idea. It shows your body a germ, but in a safe way. The germ in a vaccine is dead or very weak, or it is only a small part of the germ. It cannot make you really ill. But your body still learns what the germ looks like, and it gets ready to fight.

Later, if the real germ comes, your body is ready. You do not get ill, or you get only a little ill.

The first vaccine was made in 1796 by an English doctor, Edward Jenner. It protected people from a terrible illness called smallpox. Smallpox killed millions of people. Thanks to vaccines, it was gone from the whole world by 1980.

Today, most children get vaccines against many illnesses. A vaccine can hurt a little. Your arm may feel sore for a day or two. But it protects you, and it also protects the people around you, like babies and old people.`,
      names: ["Edward", "Jenner", "English"],
      glossed: [
        "germs",
        "germ",
        "fighters",
        "attack",
        "illnesses",
        "illness",
        "vaccine",
        "vaccines",
        "protected",
        "protects",
        "terrible",
        "smallpox",
        "sore",
      ],
      questions: [
        [
          ["What happens after your body wins against a germ?", "身体战胜病菌后会怎样？"],
          ["It remembers that germ", "它会记住那种病菌"],
          [
            ["It forgets the germ", "它忘记病菌"],
            ["It gets weaker", "它变弱了"],
          ],
          ['"After it wins, it remembers that germ."', "它获胜后，会记住那种病菌。"],
        ],
        [
          ["Who made the first vaccine?", "谁制作了第一种疫苗？"],
          ["Edward Jenner", "爱德华·詹纳"],
          [
            ["A doctor in 1980", "1980年的一位医生"],
            ["A nurse in China", "中国的一位护士"],
          ],
          ['"The first vaccine was made in 1796 by an English doctor, Edward Jenner."', "第一种疫苗是1796年由英国医生爱德华·詹纳制作的。"],
        ],
        [
          ["What happened to smallpox by 1980?", "到1980年，天花怎么样了？"],
          ["It was gone from the whole world", "在全世界消失了"],
          [
            ["It killed more people", "害死了更多的人"],
            ["It became a vaccine", "变成了疫苗"],
          ],
          ['"Thanks to vaccines, it was gone from the whole world by 1980."', "多亏了疫苗，到1980年天花已经在全世界消失了。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-most-dangerous-insect",
      title: ["A Small Bite, a Big Danger", "小小一口，大大危险"],
      body: `Which animal kills the most people every year? It is not the shark, the lion or the snake. It is the mosquito.

Only female mosquitoes bite. They need blood to make their eggs. A mosquito finds you by the air you breathe out, the heat of your body and your smell. That is why mosquitoes often come close to your face at night.

Most bites are only a small problem. The skin gets red and itchy for a few days. Try not to scratch it, because the skin can break and get dirty.

But in some hot countries, mosquitoes carry serious illnesses. When a mosquito bites an ill person, it takes the illness with the blood. Then it bites another person and passes the illness on. Every year, these illnesses kill hundreds of thousands of people, many of them young children.

How can you stop mosquitoes? They lay their eggs in still water, even in a small pot or an old tire. So do not leave water standing outside your home. At night, sleep under a net. In the evening, wear long sleeves and long trousers, and use a cream that keeps mosquitoes away.

If you travel to a hot country, ask a doctor before you go. You may need medicine or a vaccine.`,
      glossed: [
        "mosquito",
        "mosquitoes",
        "female",
        "bite",
        "bites",
        "breathe",
        "smell",
        "itchy",
        "scratch",
        "illnesses",
        "illness",
        "lay",
        "tire",
        "net",
        "sleeves",
        "cream",
        "vaccine",
      ],
      questions: [
        [
          ["Which mosquitoes bite?", "哪些蚊子会咬人？"],
          ["Only female mosquitoes", "只有雌蚊子"],
          [
            ["Only male mosquitoes", "只有雄蚊子"],
            ["Only young mosquitoes", "只有小蚊子"],
          ],
          ['"Only female mosquitoes bite."', "只有雌蚊子咬人。"],
        ],
        [
          ["How does a mosquito find you?", "蚊子怎么找到你？"],
          ["By your breath, heat and smell", "靠你的呼气、体温和气味"],
          [
            ["By your voice", "靠你的声音"],
            ["By the light in your room", "靠你房间的灯光"],
          ],
          [
            '"A mosquito finds you by the air you breathe out, the heat of your body and your smell."',
            "蚊子靠你呼出的气、体温和气味找到你。",
          ],
        ],
        [
          ["Where do mosquitoes lay their eggs?", "蚊子在哪里产卵？"],
          ["In still water", "在不流动的水里"],
          [
            ["In trees", "在树上"],
            ["In the sand", "在沙子里"],
          ],
          [
            '"They lay their eggs in still water, even in a small pot or an old tire."',
            "它们在不流动的水里产卵，甚至是小盆或旧轮胎里的水。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-using-medicine-the-right-way",
      title: ["Using Medicine the Right Way", "正确用药"],
      body: `Medicine can make us better when we are ill. But if we use it in the wrong way, it can also hurt us.

First, always read the label or listen carefully to the doctor. The label tells you how much to take and how often. Taking more does not make you better faster. Too much can be dangerous, even if you buy it in a shop.

Second, never take medicine that a doctor gave to another person. And do not give your medicine to others.

Third, some medicines only work for some illnesses. For example, antibiotics kill bacteria, but they do not work against the viruses that cause a cold or the flu. Do not take them when you do not need them. Then they may not work when you do.

Fourth, finish the medicine if the doctor tells you to, even when you feel better.

Fifth, look at the date on the box. Old medicine may not work. It can even make you ill.

Finally, keep all medicine high up, where small children cannot reach it. Children may think it is candy.

If you are not sure, ask a doctor.`,
      glossed: ["label", "illnesses", "medicines", "antibiotics", "bacteria", "viruses", "cause", "flu", "reach"],
      questions: [
        [
          ["Does taking more medicine make you better faster?", "多吃药会好得更快吗？"],
          ["No, it can be dangerous", "不会，反而可能有危险"],
          [
            ["Yes, always", "会，总是这样"],
            ["Only in winter", "只在冬天"],
          ],
          ['"Taking more does not make you better faster."', "多吃并不会让你好得更快。"],
        ],
        [
          ["What do antibiotics NOT work against?", "抗生素对什么没有用？"],
          ["The viruses that cause a cold or the flu", "引起感冒和流感的病毒"],
          [
            ["Bacteria", "细菌"],
            ["All illnesses", "所有疾病"],
          ],
          [
            '"For example, antibiotics kill bacteria, but they do not work against the viruses that cause a cold or the flu."',
            "例如，抗生素能杀死细菌，但对引起感冒和流感的病毒没有用。",
          ],
        ],
        [
          ["Where should you keep medicine?", "药应该放在哪里？"],
          ["High up, where small children cannot reach it", "放在高处，小孩够不着的地方"],
          [
            ["On the kitchen table", "厨房桌子上"],
            ["In the garden", "花园里"],
          ],
          ['"Finally, keep all medicine high up, where small children cannot reach it."', "最后，把所有药放在高处，小孩够不着的地方。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-a-bag-that-is-too-heavy",
      title: ["A Bag That Is Too Heavy", "太重的书包"],
      body: `Many students carry a lot to school every day: books, notebooks, a water bottle, lunch and sports clothes. Some school bags are so heavy that they can hurt your back.

Doctors say a school bag should weigh no more than about one tenth of your body weight. If you weigh forty kilos, your bag should weigh four kilos or less. Many students carry much more than this.

A bag that is too heavy pulls your body back. To keep your balance, you lean forward. This puts stress on your back, your neck and your shoulders. Over time, it can cause pain.

Here are some ways to carry your bag safely.

Use a backpack with two wide straps, and always wear it on both shoulders. Carrying it on one shoulder pulls your body to one side.

Make the straps short enough so the bag sits close to your back. The bottom of the bag should not be lower than your waist.

Put the heaviest things, like big books, closest to your back.

Each evening, check your bag. Take out anything you do not need the next day. Many students carry old papers, toys and other things for weeks without noticing.

If your back hurts often, tell your parents or a doctor.`,
      glossed: [
        "notebooks",
        "weigh",
        "tenth",
        "weight",
        "kilos",
        "balance",
        "lean",
        "stress",
        "shoulders",
        "shoulder",
        "cause",
        "pain",
        "safely",
        "backpack",
        "straps",
        "waist",
        "heaviest",
        "closest",
        "noticing",
      ],
      questions: [
        [
          ["How heavy should a school bag be?", "书包应该多重？"],
          ["About one tenth of your body weight or less", "不超过体重的十分之一左右"],
          [
            ["Half of your body weight", "体重的一半"],
            ["Forty kilos", "四十公斤"],
          ],
          [
            '"Doctors say a school bag should weigh no more than about one tenth of your body weight."',
            "医生说，书包的重量不应超过体重的十分之一左右。",
          ],
        ],
        [
          ["Why should you not carry your bag on one shoulder?", "为什么不要单肩背书包？"],
          ["It pulls your body to one side", "会把身体拉向一边"],
          [
            ["It looks bad", "不好看"],
            ["The bag will break", "书包会坏"],
          ],
          ['"Carrying it on one shoulder pulls your body to one side."', "单肩背书包会把身体拉向一边。"],
        ],
        [
          ["Where should you put the heaviest things?", "最重的东西应该放在哪里？"],
          ["Closest to your back", "最靠近后背的地方"],
          [
            ["At the very top", "最上面"],
            ["In a pocket outside", "外面的口袋里"],
          ],
          ['"Put the heaviest things, like big books, closest to your back."', "把最重的东西，比如大书，放在最靠近后背的地方。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-talking-about-feelings",
      title: ["Talking About Feelings", "说出你的感受"],
      body: `Everyone has bad days. Sometimes we feel sad, angry, worried or lonely. These feelings are normal. Everyone has them. But when we keep them inside for a long time, they can grow bigger and heavier.

One of the best things you can do is talk. Tell someone you trust how you feel. It can be a parent, a friend, a teacher or a school nurse. Often, just saying "I feel worried" makes the feeling a little smaller. The other person may also have good ideas.

It helps to give your feeling a name. "I feel bad" is hard to understand. "I feel angry because my friend did not invite me" is much clearer. When you know what you feel and why, it is easier to do something about it.

There are other things that help too. Go outside and move your body. A walk, a bike ride or a game of football can make you feel calmer. Get enough sleep, and do not spend all evening on your phone. Write your thoughts in a notebook, or draw them.

Sometimes sad or worried feelings do not go away for weeks. Then it is important to tell an adult. Asking for help is not weak. It is brave.`,
      glossed: ["feelings", "feeling", "lonely", "normal", "trust", "invite", "clearer", "calmer", "thoughts", "notebook", "adult", "weak"],
      questions: [
        [
          ["What can happen if we keep feelings inside for a long time?", "如果把感受长时间憋在心里会怎样？"],
          ["They can grow bigger and heavier", "它们会变得更大更重"],
          [
            ["They go away at once", "马上就消失"],
            ["We get taller", "我们会长高"],
          ],
          [
            '"But when we keep them inside for a long time, they can grow bigger and heavier."',
            "但如果长时间把它们憋在心里，它们会变得更大更沉重。",
          ],
        ],
        [
          ["Why is it good to give your feeling a name?", "为什么给感受起个名字有好处？"],
          ["It is easier to do something about it", "更容易想办法解决"],
          [
            ["It makes you famous", "让你出名"],
            ["It makes the feeling stronger", "让感受更强烈"],
          ],
          [
            '"When you know what you feel and why, it is easier to do something about it."',
            "当你知道自己的感受和原因时，就更容易想办法解决。",
          ],
        ],
        [
          ["What does the writer say about asking for help?", "作者怎么看待寻求帮助？"],
          ["It is brave", "这是勇敢的"],
          [
            ["It is weak", "这是软弱的"],
            ["It is not needed", "没有必要"],
          ],
          ['"Asking for help is not weak. It is brave."', "寻求帮助不是软弱，而是勇敢。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-your-lungs",
      title: ["Every Breath You Take", "你的每一次呼吸"],
      body: `Breathe in slowly. Now breathe out. You just used your lungs. You do this about fifteen times a minute, more than twenty thousand times a day.

You have two lungs, one on each side of your chest. They are soft and pink, a bit like sponges. The left lung is a little smaller than the right one, because it needs to make space for the heart.

When you breathe in, air goes through your nose or mouth and down a tube into your lungs. The tube divides again and again into smaller and smaller tubes, like the branches of a tree. At the end of the smallest branches, there are millions of tiny bags of air. Here, the good part of the air passes into your blood. Then the blood carries it to every part of your body. At the same time, waste from the blood goes into the lungs, and you breathe it out.

How can you keep your lungs healthy? The most important thing is never to smoke. Smoke damages the lungs, and the damage often cannot be fixed.

Exercise is good for your lungs. When you run, swim or dance, you breathe deeper and faster, and your lungs get stronger.`,
      glossed: [
        "breathe",
        "lungs",
        "lung",
        "chest",
        "pink",
        "sponges",
        "tube",
        "tubes",
        "divides",
        "branches",
        "waste",
        "smoke",
        "damages",
        "damage",
        "exercise",
        "deeper",
      ],
      questions: [
        [
          ["How many times a minute do you usually breathe?", "你通常每分钟呼吸多少次？"],
          ["About fifteen", "大约十五次"],
          [
            ["About two", "大约两次"],
            ["About one hundred", "大约一百次"],
          ],
          [
            '"You do this about fifteen times a minute, more than twenty thousand times a day."',
            "你每分钟大约这样做十五次，一天超过两万次。",
          ],
        ],
        [
          ["Why is the left lung a little smaller?", "左肺为什么小一点？"],
          ["It makes space for the heart", "为心脏让出空间"],
          [
            ["It is newer", "它更新"],
            ["We use it less", "我们用得少"],
          ],
          [
            '"The left lung is a little smaller than the right one, because it needs to make space for the heart."',
            "左肺比右肺小一点，因为它要给心脏让出空间。",
          ],
        ],
        [
          ["What is the most important thing for healthy lungs?", "保持肺部健康最重要的是什么？"],
          ["Never to smoke", "永远不吸烟"],
          [
            ["To eat more sugar", "多吃糖"],
            ["To sleep less", "少睡觉"],
          ],
          ['"The most important thing is never to smoke."', "最重要的是永远不吸烟。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-sneeze",
      title: ["Why We Sneeze", "我们为什么打喷嚏"],
      body: `Achoo! Everyone sneezes. But why do we do it?

A sneeze is the way your body cleans your nose. The inside of your nose has very small hairs and a wet layer. They catch dust, pollen and germs from the air before they go into your lungs. When something annoys the inside of your nose, a message goes to your brain. The brain tells the muscles in your chest to push air out very fast through your nose and mouth. This is a sneeze.

A sneeze is very fast. The air can leave your nose at more than fifty kilometers an hour. When you sneeze, tiny drops of water fly out too, and they can travel a few meters. If you have a cold, these drops carry germs, and other people can get ill. That is why you should sneeze into a tissue or into your arm, not into your hands. Then wash your hands.

Some people sneeze when they go out into bright sunlight. Scientists are not sure why this happens. People with allergies sneeze a lot in spring, because there is a lot of pollen in the air.

Here is one more interesting fact: you cannot keep your eyes open when you sneeze. Try it next time!`,
      glossed: [
        "hairs",
        "achoo",
        "sneeze",
        "sneezes",
        "layer",
        "dust",
        "pollen",
        "germs",
        "lungs",
        "annoys",
        "muscles",
        "chest",
        "tissue",
        "sunlight",
        "allergies",
      ],
      questions: [
        [
          ["What is a sneeze for?", "打喷嚏有什么作用？"],
          ["To clean your nose", "清洁鼻子"],
          [
            ["To make you sleep", "让你睡觉"],
            ["To warm your body", "让身体变暖"],
          ],
          ['"A sneeze is the way your body cleans your nose."', "打喷嚏是身体清洁鼻子的方式。"],
        ],
        [
          ["Where should you sneeze?", "应该往哪里打喷嚏？"],
          ["Into a tissue or into your arm", "打在纸巾里或手臂上"],
          [
            ["Into your hands", "打在手里"],
            ["At other people", "对着别人"],
          ],
          [
            '"That is why you should sneeze into a tissue or into your arm, not into your hands."',
            "所以你应该把喷嚏打在纸巾里或手臂上，而不是手里。",
          ],
        ],
        [
          ["Why do people with allergies sneeze a lot in spring?", "过敏的人为什么在春天常打喷嚏？"],
          ["There is a lot of pollen in the air", "空气中有很多花粉"],
          [
            ["It is very cold", "天气很冷"],
            ["They eat too much", "他们吃得太多"],
          ],
          [
            '"People with allergies sneeze a lot in spring, because there is a lot of pollen in the air."',
            "过敏的人春天常打喷嚏，因为空气中有很多花粉。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-when-your-nose-bleeds",
      title: ["When Your Nose Bleeds", "流鼻血的时候"],
      body: `A nosebleed can be scary. But most nosebleeds are not serious, and they stop in a few minutes.

The inside of your nose has many tiny blood vessels very close to the surface. They break easily. Nosebleeds often happen when the air is very dry, for example in winter when the heating is on. They can also happen when you pick your nose.

Here is what to do.

Sit down and lean forward a little. Do not lean back or lie down. That makes the blood run down your throat, and it can make you feel sick.

Then pinch the soft part of your nose, just below the hard bone, with your finger and thumb. Breathe through your mouth. Keep pinching for ten to fifteen minutes without stopping to look.

If it is still bleeding, pinch for ten more minutes.

After it stops, do not pick or blow your nose for a day.

When should you see a doctor? Go if the bleeding does not stop after twenty minutes, if there is a lot of blood, or if it started after a hard hit on the head. Also see a doctor if you get nosebleeds very often.`,
      glossed: [
        "nosebleed",
        "nosebleeds",
        "scary",
        "vessels",
        "surface",
        "heating",
        "pick",
        "lean",
        "throat",
        "pinch",
        "pinching",
        "thumb",
        "breathe",
        "bleeding",
      ],
      questions: [
        [
          ["When do nosebleeds often happen?", "什么时候常流鼻血？"],
          ["When the air is very dry", "空气很干燥时"],
          [
            ["When you eat too much", "吃太多时"],
            ["When you sleep", "睡觉时"],
          ],
          [
            '"Nosebleeds often happen when the air is very dry, for example in winter when the heating is on."',
            "空气很干燥时常常会流鼻血，比如冬天开暖气的时候。",
          ],
        ],
        [
          ["Why should you not lean back?", "为什么不要往后仰？"],
          ["The blood runs down your throat", "血会流进喉咙"],
          [
            ["Your nose will get bigger", "鼻子会变大"],
            ["You will fall asleep", "你会睡着"],
          ],
          ['"That makes the blood run down your throat, and it can make you feel sick."', "这样会让血流进喉咙，让你觉得恶心。"],
        ],
        [
          ["How long should you pinch your nose?", "应该捏鼻子多久？"],
          ["Ten to fifteen minutes", "十到十五分钟"],
          [
            ["One minute", "一分钟"],
            ["One hour", "一个小时"],
          ],
          ['"Keep pinching for ten to fifteen minutes without stopping to look."', "持续捏十到十五分钟，中间不要停下来看。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-power-of-walking",
      title: ["The Power of Walking", "走路的力量"],
      body: `Many people think that exercise means running, swimming or going to the gym. But one of the best ways to exercise is free, easy and good for almost everyone: walking.

Doctors say that walking for about thirty minutes a day is very good for your health. It makes your heart and lungs stronger. It helps you keep a healthy weight. It also makes your bones and muscles strong, which is important when you get older.

Walking is good for your mind, too. Studies show that people who walk often feel happier and less worried. A short walk outside can help you think more clearly. Some famous writers and scientists liked to walk when they had a difficult problem to solve.

It is easy to walk more every day. You can walk to school instead of taking the car. You can use the stairs instead of the lift. You can get off the bus one stop early. After dinner, you can go for a walk with your family. This is also a good time to talk together.

Some people like to count their steps with a phone or a watch. Many people try to walk ten thousand steps a day. But you do not need to walk that many. Every walk, even a short one, is better than sitting still.`,
      glossed: ["gym", "lungs", "weight", "muscles", "solve", "stairs", "lift"],
      questions: [
        [
          ["How long do doctors say you should walk each day?", "医生说每天应该走多久？"],
          ["About thirty minutes", "大约三十分钟"],
          [
            ["About five hours", "大约五个小时"],
            ["Ten minutes a week", "每周十分钟"],
          ],
          [
            '"Doctors say that walking for about thirty minutes a day is very good for your health."',
            "医生说每天走大约三十分钟对健康很有好处。",
          ],
        ],
        [
          ["How does walking help your mind?", "走路怎样帮助你的头脑？"],
          ["People feel happier and think more clearly", "人们感觉更快乐，思路更清晰"],
          [
            ["It makes you sleep in class", "让你在课上睡觉"],
            ["It makes you forget things", "让你忘记事情"],
          ],
          [
            '"People who walk often feel happier and less worried. A short walk outside can help you think more clearly."',
            "常走路的人感觉更快乐、更少焦虑。到户外短短走一走能帮你思路更清晰。",
          ],
        ],
        [
          ["What is one easy way to walk more?", "多走路的一个简单方法是什么？"],
          ["Use the stairs instead of the lift", "走楼梯而不坐电梯"],
          [
            ["Take the car everywhere", "到哪儿都坐车"],
            ["Sit after dinner", "晚饭后坐着"],
          ],
          ['"You can use the stairs instead of the lift."', "你可以走楼梯而不坐电梯。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-keeping-food-safe",
      title: ["Keeping Food Safe", "食品安全"],
      body: `Food can make you ill if it is not stored or cooked in the right way. Tiny living things called bacteria grow on food, and some of them are dangerous. You cannot always see them or smell them. But a few simple rules can keep you and your family safe.

Clean. Wash your hands with soap before you cook and before you eat. Wash fruit and vegetables under running water. Keep the kitchen table and your knives clean.

Separate. Raw meat, chicken and fish can carry bacteria. Keep them away from food that you will not cook, like bread and salad. Use a different board and knife for raw meat, or wash them well after you use them.

Cook. Cook meat and chicken all the way through. Chicken should not be pink in the middle. Heat food until it is very hot, not just warm.

Chill. Bacteria grow fastest in warm food. So put leftovers in the fridge within two hours. On a hot day, do it sooner. Keep your fridge colder than five degrees.

When you are not sure if food is still good, do not taste it to check. Remember this simple saying: "If in doubt, throw it out."`,
      glossed: [
        "stored",
        "bacteria",
        "smell",
        "rules",
        "soap",
        "separate",
        "raw",
        "pink",
        "chill",
        "fastest",
        "leftovers",
        "fridge",
        "within",
        "sooner",
        "degrees",
        "saying",
        "doubt",
      ],
      questions: [
        [
          ["Why is raw meat a problem?", "生肉有什么问题？"],
          ["It can carry bacteria", "它可能带有细菌"],
          [
            ["It is too expensive", "太贵了"],
            ["It tastes bad", "味道不好"],
          ],
          ['"Raw meat, chicken and fish can carry bacteria."', "生肉、鸡肉和鱼可能带有细菌。"],
        ],
        [
          ["When should you put leftovers in the fridge?", "剩菜应该什么时候放进冰箱？"],
          ["Within two hours", "两个小时之内"],
          [
            ["The next day", "第二天"],
            ["After a week", "一周以后"],
          ],
          ['"So put leftovers in the fridge within two hours."', "所以要在两小时内把剩菜放进冰箱。"],
        ],
        [
          ["What should you do if you are not sure food is good?", "如果不确定食物是否还能吃，应该怎么做？"],
          ["Throw it out", "扔掉"],
          [
            ["Taste it to check", "尝一尝"],
            ["Give it to a friend", "给朋友"],
          ],
          ['"If in doubt, throw it out."', "拿不准，就扔掉。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-hiccups",
      title: ["Hiccups", "打嗝"],
      body: `Hic! Hic! Hic! Everyone has had hiccups. They usually start suddenly and stop after a few minutes. But what are they, and why do we get them?

Under your lungs, there is a large, flat muscle called the diaphragm. When you breathe in, it moves down. When you breathe out, it moves up. Usually, it moves smoothly. But sometimes it suddenly jumps. When this happens, you breathe in very quickly, and a small part of your throat closes. This makes the "hic" sound.

Many things can cause hiccups. Eating too fast, eating too much, drinking fizzy drinks or feeling very excited can all start them. Sometimes they come for no reason at all.

People around the world have many ideas for stopping hiccups. Some people drink a glass of water very slowly. Some hold their breath for a few seconds. Some eat a spoon of sugar. Other people try to make a friend jump with a sudden "Boo!" Scientists are not sure that any of these really work, but they are not dangerous, so you can try them.

Hiccups are usually not a problem. But one man in the United States, Charles Osborne, had hiccups for sixty-eight years! If you have hiccups for more than two days, you should see a doctor.`,
      names: ["Hic", "United", "States", "Charles", "Osborne", "Boo"],
      glossed: ["hiccups", "lungs", "muscle", "diaphragm", "breathe", "smoothly", "throat", "fizzy", "breath", "spoon"],
      questions: [
        [
          ["What is the diaphragm?", "横膈膜是什么？"],
          ["A large, flat muscle under your lungs", "肺下面一块大而扁平的肌肉"],
          [
            ["A part of your ear", "耳朵的一部分"],
            ["A kind of drink", "一种饮料"],
          ],
          ['"Under your lungs, there is a large, flat muscle called the diaphragm."', "肺的下方有一块大而扁平的肌肉，叫横膈膜。"],
        ],
        [
          ["What can cause hiccups?", "什么会引起打嗝？"],
          ["Eating too fast or drinking fizzy drinks", "吃得太快或喝汽水"],
          [
            ["Sleeping too long", "睡得太久"],
            ["Reading a book", "读书"],
          ],
          [
            '"Eating too fast, eating too much, drinking fizzy drinks or feeling very excited can all start them."',
            "吃得太快、吃得太多、喝汽水或过于兴奋都会引起打嗝。",
          ],
        ],
        [
          ["When should you see a doctor?", "什么时候应该去看医生？"],
          ["If you have hiccups for more than two days", "打嗝超过两天"],
          [
            ["After one hiccup", "打一个嗝之后"],
            ["Never", "永远不需要"],
          ],
          ['"If you have hiccups for more than two days, you should see a doctor."', "如果打嗝超过两天，就应该去看医生。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-get-hiccups",
      title: ["Why We Get Hiccups", "我们为什么会打嗝"],
      body: `"Hic!" Everyone gets hiccups sometimes. They can be funny, but they can also be annoying. So what are they?

Under your lungs, there is a big, flat muscle called the diaphragm. When you breathe in, it moves down and pulls air into your lungs. Usually, it moves smoothly. But sometimes it suddenly jumps. Air rushes into your throat, and a small part of your throat closes very fast. That makes the "hic" sound.

Many things can start hiccups. Eating too fast, eating too much, drinking fizzy drinks and feeling very excited are common causes. Babies get hiccups often, even before they are born.

Most hiccups stop by themselves after a few minutes. People have many ideas to stop them faster. Some people hold their breath. Others drink a glass of cold water slowly, or eat a spoon of sugar. Some people try to scare the person with hiccups! Scientists are not sure that any of these really work, but they are safe to try.

Hiccups are usually harmless. But one man in the United States, Charles Osborne, had hiccups for sixty-eight years! They started in 1922 and stopped in 1990.

If your hiccups last for more than two days, you should see a doctor.`,
      names: ["United", "States", "Charles", "Osborne"],
      glossed: [
        "hic",
        "breathe",
        "hiccups",
        "annoying",
        "lungs",
        "muscle",
        "diaphragm",
        "smoothly",
        "suddenly",
        "rushes",
        "throat",
        "fizzy",
        "excited",
        "causes",
        "breath",
        "scare",
        "scientists",
        "harmless",
      ],
      questions: [
        [
          ["What is the diaphragm?", "横膈膜是什么？"],
          ["A flat muscle under the lungs", "肺下面一块扁平的肌肉"],
          [
            ["A part of the stomach", "胃的一部分"],
            ["A bone in the throat", "喉咙里的一块骨头"],
          ],
          ['"Under your lungs, there is a big, flat muscle called the diaphragm."', "在肺的下面，有一块又大又扁的肌肉，叫横膈膜。"],
        ],
        [
          ["How long did Charles Osborne have hiccups?", "查尔斯·奥斯本打嗝打了多久？"],
          ["Sixty-eight years", "六十八年"],
          [
            ["Two days", "两天"],
            ["Twenty-two years", "二十二年"],
          ],
          [
            '"But one man in the United States, Charles Osborne, had hiccups for sixty-eight years!"',
            "但美国有一个叫查尔斯·奥斯本的人，打嗝打了六十八年！",
          ],
        ],
        [
          ["When should you see a doctor?", "什么时候应该去看医生？"],
          ["If hiccups last more than two days", "打嗝超过两天"],
          [
            ["After every hiccup", "每次打嗝后"],
            ["If hiccups last ten minutes", "打嗝十分钟"],
          ],
          ['"If your hiccups last for more than two days, you should see a doctor."', "如果打嗝持续两天以上，你应该去看医生。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-yawn",
      title: ["Why We Yawn", "我们为什么打哈欠"],
      body: `Have you ever seen someone yawn and then yawned too? It happens to almost everyone. Yawning is a strange thing that people and many animals do, but scientists still do not fully understand it.

When you yawn, you open your mouth very wide and take a long, deep breath. Your eyes may close, and sometimes they fill with tears. A yawn usually takes about six seconds.

We often yawn when we are tired or bored, and when we wake up in the morning. For a long time, people thought we yawned because our bodies needed more oxygen. But scientists tested this idea, and it does not seem to be true.

One newer idea is that yawning cools the brain. When you take a big breath, cool air goes into your body, and this may help your brain work better. Some studies show that people yawn more when their head is warm.

Yawns are also catching. If you see, hear or even read about yawning, you may start to yawn. Scientists think this is connected to how we feel what other people feel. Interestingly, people catch yawns more often from family and friends than from strangers. Dogs can even catch yawns from their owners!

Are you yawning now?`,
      glossed: [
        "yawn",
        "yawned",
        "yawning",
        "yawns",
        "fully",
        "breath",
        "tears",
        "oxygen",
        "tested",
        "cools",
        "catching",
        "interestingly",
        "strangers",
        "owners",
      ],
      questions: [
        [
          ["How long does a yawn usually last?", "一个哈欠通常持续多久？"],
          ["About six seconds", "大约六秒"],
          [
            ["About one minute", "大约一分钟"],
            ["About one second", "大约一秒"],
          ],
          ['"A yawn usually takes about six seconds."', "一个哈欠通常持续大约六秒。"],
        ],
        [
          ["What is one newer idea about yawning?", "关于打哈欠的一个新观点是什么？"],
          ["It cools the brain", "它给大脑降温"],
          [
            ["It gives us more oxygen", "它给我们更多氧气"],
            ["It makes us hungry", "它让我们饿"],
          ],
          ['"One newer idea is that yawning cools the brain."', "一个较新的观点是，打哈欠能给大脑降温。"],
        ],
        [
          ["Who do people catch yawns from most often?", "人们最常被谁传染哈欠？"],
          ["Family and friends", "家人和朋友"],
          [
            ["Strangers", "陌生人"],
            ["Teachers", "老师"],
          ],
          ['"People catch yawns more often from family and friends than from strangers."', "人们更常被家人和朋友而不是陌生人传染哈欠。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-what-to-do-for-a-nosebleed",
      title: ["What to Do for a Nosebleed", "流鼻血怎么办"],
      body: `Last week, in the middle of a math lesson, my nose suddenly started to bleed. I was scared, and some of my classmates were too. But our teacher stayed calm. She knew exactly what to do.

Nosebleeds are very common, especially in children. Inside your nose, there are many tiny blood vessels very close to the skin. They can break easily, for example when the air is dry, when you have a cold, when you pick your nose or when you hit it. Most nosebleeds are not serious.

Here is what to do. First, sit down and stay calm. Lean your head forward a little, not back. Many people think you should put your head back, but this is wrong. The blood can go down your throat and make you feel sick.

Next, pinch the soft part of your nose, just below the hard bone, with your thumb and finger. Breathe through your mouth. Keep pinching for ten minutes without stopping. A cold cloth on the back of the neck or the nose may also help.

After the bleeding stops, do not blow your nose or play hard sports for a few hours.

If the bleeding does not stop after twenty minutes, or if it happened after a bad hit on the head, see a doctor.`,
      glossed: [
        "bleed",
        "bleeding",
        "nosebleed",
        "nosebleeds",
        "scared",
        "calm",
        "exactly",
        "blood",
        "vessels",
        "lean",
        "forward",
        "throat",
        "pinch",
        "pinching",
        "bone",
        "thumb",
        "breathe",
        "cloth",
        "neck",
        "blow",
      ],
      questions: [
        [
          ["Why can nosebleeds happen easily?", "为什么容易流鼻血？"],
          ["Tiny blood vessels in the nose break easily", "鼻子里的微小血管容易破裂"],
          [
            ["The nose has no blood", "鼻子里没有血"],
            ["Children eat too much", "孩子吃得太多"],
          ],
          [
            '"Inside your nose, there are many tiny blood vessels very close to the skin. They can break easily."',
            "鼻子里有很多靠近皮肤的微小血管，很容易破裂。",
          ],
        ],
        [
          ["Why should you not put your head back?", "为什么不应该把头往后仰？"],
          ["Blood can go down your throat and make you feel sick", "血会流进喉咙，让你恶心"],
          [
            ["It makes the nose bigger", "会让鼻子变大"],
            ["It hurts your back", "会伤到背"],
          ],
          ['"The blood can go down your throat and make you feel sick."', "血会流进喉咙，让你感到恶心。"],
        ],
        [
          ["How long should you pinch your nose?", "应该捏住鼻子多久？"],
          ["Ten minutes", "十分钟"],
          [
            ["Ten seconds", "十秒"],
            ["Two hours", "两个小时"],
          ],
          ['"Keep pinching for ten minutes without stopping."', "不停地捏住十分钟。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-sneezing-in-spring",
      title: ["Sneezing in Spring", "春天的喷嚏"],
      body: `For many people, spring is a wonderful time. The weather gets warm, and flowers open. But for some people, spring brings red eyes, a runny nose and lots of sneezing. They have hay fever.

Hay fever has nothing to do with hay, and it does not give you a fever. It is an allergy to pollen. Pollen is a fine yellow powder that comes from trees, grass and flowers. The wind carries it through the air. When people with hay fever breathe it in, their body thinks it is dangerous. It fights back, and that causes the sneezing, the itchy eyes and the blocked nose.

Hay fever is very common. In some countries, about one person in four has it. It often starts in childhood.

There is no cure, but you can feel better. Check the pollen level on a weather app. On high days, stay inside more and keep your windows closed. Wear sunglasses outside to protect your eyes. When you come home, wash your face and change your clothes, because pollen sticks to them. A doctor can also give you medicine to stop the sneezing.

With a little care, you can still enjoy the spring.`,
      glossed: [
        "sneezing",
        "runny",
        "hay",
        "fever",
        "allergy",
        "pollen",
        "fine",
        "powder",
        "breathe",
        "causes",
        "itchy",
        "blocked",
        "childhood",
        "cure",
        "level",
        "app",
        "sunglasses",
        "protect",
        "sticks",
      ],
      questions: [
        [
          ["What is hay fever?", "花粉症是什么？"],
          ["An allergy to pollen", "对花粉过敏"],
          [
            ["A fever from hot weather", "天热引起的发烧"],
            ["An illness from eating hay", "吃干草得的病"],
          ],
          ['"It is an allergy to pollen."', "它是对花粉的过敏。"],
        ],
        [
          ["How many people have hay fever in some countries?", "在一些国家，有多少人有花粉症？"],
          ["About one person in four", "大约四个人中有一个"],
          [
            ["Almost everyone", "几乎每个人"],
            ["One person in a hundred", "一百个人中有一个"],
          ],
          ['"In some countries, about one person in four has it."', "在一些国家，大约四个人中就有一个人有。"],
        ],
        [
          ["Why should you change your clothes when you come home?", "为什么回家后要换衣服？"],
          ["Pollen sticks to them", "花粉会粘在上面"],
          [
            ["They are wet", "衣服湿了"],
            ["They are too warm", "衣服太热了"],
          ],
          [
            '"When you come home, wash your face and change your clothes, because pollen sticks to them."',
            "回家后要洗脸换衣服，因为花粉会粘在上面。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-slow-down-when-you-eat",
      title: ["Slow Down When You Eat", "吃饭慢一点"],
      body: `Do you finish your lunch in five minutes? Many people eat very fast, often while they look at a phone or a screen. But eating slowly is better for your body.

When you eat, your stomach sends messages to your brain. These messages say, "I am getting full." But they are slow. It takes about twenty minutes for your brain to understand that you have had enough. If you eat very fast, you can eat too much before the message arrives. Later, you feel heavy and uncomfortable.

Eating slowly also helps your stomach. When you chew your food well, it is easier for your body to break it down. Big pieces of food are harder work.

There is another good reason. When you eat slowly, you enjoy your food more. You notice the taste, the smell and the colors.

Here are some easy ideas. Put your spoon or chopsticks down between bites. Chew each bite many times. Turn off the TV and put your phone away. Talk with your family at the table. Drink some water during the meal.

Try it at your next meal. Notice when you start to feel full, and stop there. You may be surprised how little food you really need.`,
      glossed: [
        "screen",
        "stomach",
        "brain",
        "uncomfortable",
        "chew",
        "reason",
        "notice",
        "smell",
        "chopsticks",
        "bites",
        "bite",
        "surprised",
      ],
      questions: [
        [
          ["How long does the brain take to know you have had enough?", "大脑需要多久才知道你吃饱了？"],
          ["About twenty minutes", "大约二十分钟"],
          [
            ["About two minutes", "大约两分钟"],
            ["About two hours", "大约两个小时"],
          ],
          [
            '"It takes about twenty minutes for your brain to understand that you have had enough."',
            "大脑大约需要二十分钟才明白你已经吃够了。",
          ],
        ],
        [
          ["What can happen if you eat very fast?", "吃得很快会怎样？"],
          ["You can eat too much", "你可能会吃太多"],
          [
            ["You will be hungry all day", "你会整天饿"],
            ["Your food will get cold", "你的饭会变凉"],
          ],
          ['"If you eat very fast, you can eat too much before the message arrives."', "如果吃得很快，在消息到达之前你可能已经吃太多了。"],
        ],
        [
          ["What should you do between bites?", "每吃一口之间应该做什么？"],
          ["Put your spoon or chopsticks down", "把勺子或筷子放下"],
          [
            ["Look at your phone", "看手机"],
            ["Stand up and walk", "站起来走走"],
          ],
          ['"Put your spoon or chopsticks down between bites."', "每吃一口之间把勺子或筷子放下。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-get-goosebumps",
      title: ["Why We Get Goosebumps", "为什么会起鸡皮疙瘩"],
      body: `Have you ever felt cold, and then seen small bumps all over your arms? These bumps are called goosebumps, because your skin looks like the skin of a goose with no feathers.

Every hair on your body grows from a tiny hole in your skin. Next to each hair, there is a very small muscle. When you feel cold, these muscles get tight. They pull the hairs up so that they stand straight. The skin around each hair is pushed up into a little bump.

Why does this happen? Scientists think it comes from long ago, when our animal relatives had thick hair. You can see the same thing in a cat or a dog today. When a cat is cold, its fur stands up. Air is caught between the hairs, and this keeps the animal warm. When a cat is scared, its fur stands up too. This makes it look bigger to an enemy.

Humans have very little hair, so goosebumps do not keep us warm anymore. But our bodies still do it.

You can also get goosebumps when you are very happy, sad or excited. Some people get them when they hear beautiful music, or when they watch an exciting film.`,
      glossed: [
        "goosebumps",
        "bumps",
        "bump",
        "goose",
        "feathers",
        "muscle",
        "muscles",
        "tight",
        "hairs",
        "straight",
        "scientists",
        "relatives",
        "fur",
        "scared",
        "enemy",
        "humans",
        "anymore",
        "exciting",
      ],
      questions: [
        [
          ["What pulls the hairs up?", "是什么让汗毛竖起来？"],
          ["Tiny muscles next to each hair", "每根汗毛旁边的小肌肉"],
          [
            ["The wind", "风"],
            ["Cold water", "冷水"],
          ],
          ['"When you feel cold, these muscles get tight."', "你感到冷的时候，这些肌肉会收紧。"],
        ],
        [
          ["How does standing fur help a cat in the cold?", "竖起的毛怎样帮猫御寒？"],
          ["Air is caught between the hairs", "毛之间留住了空气"],
          [
            ["It makes the cat run faster", "让猫跑得更快"],
            ["It makes the cat sleep", "让猫睡觉"],
          ],
          ['"Air is caught between the hairs, and this keeps the animal warm."', "毛之间留住了空气，让动物保暖。"],
        ],
        [
          ["When else can people get goosebumps?", "人们在其他什么时候会起鸡皮疙瘩？"],
          ["When they hear beautiful music", "听到美妙的音乐时"],
          [
            ["When they eat", "吃饭时"],
            ["When they sleep", "睡觉时"],
          ],
          [
            '"Some people get them when they hear beautiful music, or when they watch an exciting film."',
            "有些人听到美妙的音乐或看激动人心的电影时会起鸡皮疙瘩。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-sitting-up-straight",
      title: ["Sitting Up Straight", "坐直"],
      body: `Many students sit at a desk for six or seven hours a day. Then they go home and sit again to do homework or use a phone. How you sit is important for your body.

When you sit with your back bent and your head forward, it puts a lot of pressure on your neck and back. Your head is heavy, about five kilograms. When you look down at a phone, your neck has to hold much more weight. Over time, this can cause pain in your neck, shoulders and back.

Here are some tips for good posture. Sit with your back against the chair. Keep your feet flat on the floor. Your knees should be at about the same height as your hips. Hold your book or screen at the level of your eyes, so your neck does not have to go down. Keep your shoulders relaxed, not up near your ears.

But even good sitting is not enough. Our bodies are made to move. Doctors say you should stand up and move around every thirty to forty-five minutes. You can stretch your arms, walk to get a glass of water or do a few simple exercises.

Good posture also helps you breathe better and feel more awake. So sit up straight, and don't forget to move!`,
      glossed: [
        "straight",
        "bent",
        "forward",
        "pressure",
        "neck",
        "kilograms",
        "weight",
        "shoulders",
        "tips",
        "posture",
        "knees",
        "height",
        "hips",
        "level",
        "relaxed",
        "stretch",
        "breathe",
        "awake",
      ],
      questions: [
        [
          ["Why is looking down at a phone bad for your neck?", "为什么低头看手机对脖子不好？"],
          ["Your neck has to hold much more weight", "脖子要承受更多重量"],
          [
            ["The phone is too bright", "手机太亮"],
            ["Your eyes get tired", "眼睛累了"],
          ],
          ['"When you look down at a phone, your neck has to hold much more weight."', "低头看手机时，脖子要承受多得多的重量。"],
        ],
        [
          ["Where should you hold your book or screen?", "书或屏幕应该放在哪里？"],
          ["At the level of your eyes", "和眼睛同高"],
          [
            ["On your knees", "放在膝盖上"],
            ["On the floor", "放在地上"],
          ],
          [
            '"Hold your book or screen at the level of your eyes, so your neck does not have to go down."',
            "把书或屏幕放在和眼睛同高的位置，这样就不用弯脖子。",
          ],
        ],
        [
          ["How often should you stand up and move?", "应该多久站起来活动一下？"],
          ["Every thirty to forty-five minutes", "每三十到四十五分钟"],
          [
            ["Once a day", "每天一次"],
            ["Every five hours", "每五个小时"],
          ],
          ['"You should stand up and move around every thirty to forty-five minutes."', "你应该每三十到四十五分钟站起来活动一下。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-colors-of-a-bruise",
      title: ["The Colors of a Bruise", "瘀青的颜色"],
      body: `You hit your leg on the corner of a table. It hurts, and the next day there is a dark mark on your skin. This is a bruise.

Under your skin, there are many very small blood vessels. When you hit something hard, some of them break. A little blood comes out and stays under the skin. The skin is not cut, so the blood cannot get out. You see it through the skin as a dark patch.

Over the next two weeks, a bruise changes color like a rainbow. At first, it is red. Then it becomes blue or purple, because the blood is losing oxygen. After about a week, it often turns green, and then yellow or brown. These colors appear because your body is slowly breaking down the blood and taking it away. Finally, the skin is normal again.

Most bruises are not serious. To help a new bruise, put something cold on it for about fifteen minutes. A bag of frozen peas in a towel works well. The cold makes the blood vessels smaller, so less blood comes out.

But if you get many bruises without hitting anything, or if a bruise is very large and painful, tell an adult and see a doctor.`,
      glossed: [
        "bruise",
        "bruises",
        "mark",
        "blood",
        "vessels",
        "patch",
        "rainbow",
        "purple",
        "oxygen",
        "appear",
        "finally",
        "normal",
        "serious",
        "frozen",
        "peas",
        "towel",
        "painful",
        "adult",
      ],
      questions: [
        [
          ["What is a bruise?", "瘀青是什么？"],
          ["Blood under the skin", "皮肤下面的血"],
          [
            ["A cut in the skin", "皮肤上的伤口"],
            ["A kind of rash", "一种皮疹"],
          ],
          ['"A little blood comes out and stays under the skin."', "一点血流出来，留在皮肤下面。"],
        ],
        [
          ["What color is a bruise after about a week?", "大约一周后瘀青是什么颜色？"],
          ["Often green", "常常是绿色"],
          [
            ["Red", "红色"],
            ["White", "白色"],
          ],
          ['"After about a week, it often turns green, and then yellow or brown."', "大约一周后，它常常变成绿色，然后变成黄色或褐色。"],
        ],
        [
          ["Why does cold help a new bruise?", "冷敷为什么对新瘀青有帮助？"],
          ["It makes the blood vessels smaller", "让血管变细"],
          [
            ["It makes the skin thicker", "让皮肤变厚"],
            ["It makes the bruise yellow", "让瘀青变黄"],
          ],
          ['"The cold makes the blood vessels smaller, so less blood comes out."', "冷让血管变细，流出的血就少了。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-need-vitamins",
      title: ["Why We Need Vitamins", "我们为什么需要维生素"],
      body: `Our bodies need many things from food. We need energy, and we need protein to grow. We also need very small amounts of special things called vitamins. Without them, we can get ill.

Long ago, sailors on long trips often got a terrible illness. Their gums bled, their teeth fell out, and they felt very weak. Many of them died. In the eighteenth century, a doctor called James Lind found that lemons and oranges helped. Today we know why: these fruits have lots of vitamin C, and the sailors did not get any on their ships.

Vitamin C also helps your body heal cuts. You can find it in oranges, kiwis, tomatoes, peppers and many green vegetables.

Vitamin A is good for your eyes, especially in the dark. Carrots, sweet potatoes, eggs and green leafy vegetables have a lot of it.

Vitamin D helps you build strong bones. It is special, because your body can make it when sunlight touches your skin. Fish and eggs also have some.

So how can you get all the vitamins you need? Doctors say the best way is to eat many different foods, especially fruit and vegetables of different colors. Try to eat a "rainbow" every day! Most children who eat well do not need vitamin pills.`,
      names: ["James", "Lind"],
      glossed: [
        "vitamins",
        "vitamin",
        "c",
        "d",
        "sunlight",
        "protein",
        "amounts",
        "sailors",
        "illness",
        "gums",
        "bled",
        "heal",
        "kiwis",
        "peppers",
        "especially",
        "leafy",
        "pills",
      ],
      questions: [
        [
          ["What helped the sailors?", "什么帮助了水手？"],
          ["Lemons and oranges", "柠檬和橙子"],
          [
            ["More meat", "更多的肉"],
            ["Cold water", "冷水"],
          ],
          ['"A doctor called James Lind found that lemons and oranges helped."', "一位叫詹姆斯·林德的医生发现柠檬和橙子有帮助。"],
        ],
        [
          ["Which vitamin can your body make from sunlight?", "身体能借阳光制造哪种维生素？"],
          ["Vitamin D", "维生素 D"],
          [
            ["Vitamin A", "维生素 A"],
            ["Vitamin C", "维生素 C"],
          ],
          ['"It is special, because your body can make it when sunlight touches your skin."', "它很特别，因为阳光照到皮肤时身体能制造它。"],
        ],
        [
          ["What is the best way to get all the vitamins you need?", "获取所需维生素的最好办法是什么？"],
          ["Eat many different foods, especially fruit and vegetables", "吃多种食物，尤其是水果和蔬菜"],
          [
            ["Take vitamin pills every day", "每天吃维生素片"],
            ["Eat only oranges", "只吃橙子"],
          ],
          [
            '"Doctors say the best way is to eat many different foods, especially fruit and vegetables of different colors."',
            "医生说最好的办法是吃多种食物，尤其是不同颜色的水果和蔬菜。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-when-your-head-hurts",
      title: ["When Your Head Hurts", "头疼的时候"],
      body: `Almost everyone gets a headache sometimes. Your head may feel tight, as if there is a band around it. Or it may hurt on one side, or behind your eyes. Most headaches are not serious, and they go away by themselves. But it helps to know what causes them.

One common cause is not drinking enough water. When your body is short of water, your head can hurt. So if you have a headache, try drinking a big glass of water first.

Tiredness is another cause. If you do not sleep enough, or if you study for hours without a break, your head can hurt. Looking at a screen for a long time can also cause headaches, because your eyes work hard.

Hunger can cause headaches too. Skipping breakfast or lunch is a bad idea. Stress and worry are also common causes, for example before a big exam.

What can you do? Drink water. Rest in a quiet, dark room. Go outside for some fresh air. Put a cool, wet cloth on your forehead. Do not take medicine without asking an adult.

If you often get headaches, keep a diary. Write down when they happen. This can help you and your doctor find the cause.`,
      glossed: [
        "headache",
        "headaches",
        "tight",
        "band",
        "serious",
        "causes",
        "cause",
        "tiredness",
        "break",
        "screen",
        "hunger",
        "skipping",
        "stress",
        "cloth",
        "forehead",
        "adult",
        "diary",
      ],
      questions: [
        [
          ["What should you try first when you have a headache?", "头疼时应该先试什么？"],
          ["Drink a big glass of water", "喝一大杯水"],
          [
            ["Watch TV", "看电视"],
            ["Eat some sweets", "吃糖"],
          ],
          ['"So if you have a headache, try drinking a big glass of water first."', "所以如果头疼，先试着喝一大杯水。"],
        ],
        [
          ["Why can screens cause headaches?", "为什么屏幕会引起头疼？"],
          ["Your eyes work hard", "眼睛很累"],
          [
            ["They are too loud", "声音太大"],
            ["They are too cold", "太凉了"],
          ],
          [
            '"Looking at a screen for a long time can also cause headaches, because your eyes work hard."',
            "长时间看屏幕也会引起头疼，因为眼睛很累。",
          ],
        ],
        [
          ["Why should you keep a diary if you often get headaches?", "经常头疼为什么要记日记？"],
          ["To help find the cause", "帮助找到原因"],
          [
            ["To forget the pain", "忘掉疼痛"],
            ["To show your friends", "给朋友看"],
          ],
          ['"This can help you and your doctor find the cause."', "这能帮你和医生找到原因。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-lift-with-your-legs",
      title: ["Lift with Your Legs", "用腿发力"],
      body: `Every day, we lift things: a heavy school bag, a box of books, a bag of rice, a little brother. Most of the time, we do not think about how we do it. But lifting in the wrong way is one of the most common causes of back pain.

The wrong way is to keep your legs straight and bend from your waist. This puts a lot of force on the lower part of your back. Your back muscles are not made for this kind of work. Your leg muscles are much bigger and stronger.

Here is the right way. First, stand close to the thing you want to lift, with your feet a little apart. Then bend your knees, not your back. Keep your back straight, and hold the object close to your body. Now stand up slowly, and let your legs do the work. Do not twist your body while you lift. If you need to turn, move your feet.

Before you lift, think. Is it too heavy for one person? Then ask for help. Can you take some things out of the box first? Can you use a trolley?

Your back has to last your whole life. Treat it well.`,
      glossed: [
        "lift",
        "lifting",
        "causes",
        "pain",
        "straight",
        "bend",
        "waist",
        "force",
        "lower",
        "muscles",
        "apart",
        "knees",
        "object",
        "twist",
        "trolley",
        "treat",
      ],
      questions: [
        [
          ["What is the wrong way to lift?", "错误的搬东西方法是什么？"],
          ["Legs straight and bending from the waist", "腿伸直，从腰部弯下"],
          [
            ["Bending your knees", "弯曲膝盖"],
            ["Holding things close", "把东西贴近身体"],
          ],
          ['"The wrong way is to keep your legs straight and bend from your waist."', "错误的方法是腿伸直，从腰部弯下去。"],
        ],
        [
          ["Why should your legs do the work?", "为什么应该用腿发力？"],
          ["Leg muscles are bigger and stronger", "腿部肌肉更大更有力"],
          [
            ["Legs never get tired", "腿永远不会累"],
            ["It is faster", "这样更快"],
          ],
          ['"Your leg muscles are much bigger and stronger."', "你的腿部肌肉大得多，也有力得多。"],
        ],
        [
          ["What should you do if you need to turn?", "需要转身时应该怎么做？"],
          ["Move your feet", "移动双脚"],
          [
            ["Twist your body", "扭转身体"],
            ["Throw the box", "把箱子扔出去"],
          ],
          ['"If you need to turn, move your feet."', "如果需要转身，就移动双脚。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-power-of-thank-you",
      title: ["The Power of Thank You", "谢谢的力量"],
      body: `"Thank you" is one of the first things children learn to say. But saying thank you, and really feeling thankful, may be good for your health too.

Scientists call this feeling gratitude. In some studies, people were asked to write down three good things every evening. The good things could be very small: a friend shared a snack, the bus came on time, or the sky was beautiful. After a few weeks, many of these people said they felt happier and less worried.

Why does it help? Our brains often notice bad things more than good things. If you had a nice day but one small problem, you may think about the problem all evening. Writing down good things helps your brain to notice them too.

Gratitude also helps friendships. When you thank someone and tell them exactly why, they feel good, and they often want to help again. My teacher told our class to write a card to say thank you to someone at school. I wrote to the woman who cleans our classroom. The next day, she smiled at me and said it made her day.

You can try it tonight. Before you sleep, think of three good things from your day. Then, tomorrow, say thank you to one person, and mean it.`,
      glossed: ["thankful", "gratitude", "snack", "worried", "brains", "notice", "friendships", "exactly"],
      questions: [
        [
          ["What were people in the studies asked to do?", "研究中的人被要求做什么？"],
          ["Write down three good things every evening", "每天晚上写下三件好事"],
          [
            ["Run every morning", "每天早上跑步"],
            ["Stop using phones", "停止用手机"],
          ],
          [
            '"In some studies, people were asked to write down three good things every evening."',
            "在一些研究中，人们被要求每天晚上写下三件好事。",
          ],
        ],
        [
          ["Why does writing down good things help?", "为什么写下好事有帮助？"],
          ["It helps your brain notice good things too", "它帮助大脑也注意到好事"],
          [
            ["It makes bad things go away", "它让坏事消失"],
            ["It helps you write faster", "它让你写得更快"],
          ],
          ['"Writing down good things helps your brain to notice them too."', "写下好事能帮助大脑也注意到它们。"],
        ],
        [
          ["Who did the writer send a thank-you card to?", "作者把感谢卡送给了谁？"],
          ["The woman who cleans the classroom", "打扫教室的阿姨"],
          [
            ["The headteacher", "校长"],
            ["A classmate", "一位同学"],
          ],
          ['"I wrote to the woman who cleans our classroom."', "我写给了打扫我们教室的阿姨。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-the-sailors-and-the-lemons",
      title: ["The Sailors and the Lemons", "水手和柠檬"],
      body: `Three hundred years ago, sailors on long trips often became very ill. Their gums bled, their teeth fell out, and they felt weak and tired. Many of them died. The illness was called scurvy. On some long trips, more sailors died of scurvy than in battles.

Nobody knew what caused it. In 1747, a Scottish doctor called James Lind did a test on a ship. He took twelve sailors who had scurvy and put them into six pairs. Each pair got a different extra food or drink. One pair got two oranges and a lemon every day. Within a week, those two sailors were much better. The other sailors did not get better.

Today we know why. Scurvy comes from a lack of vitamin C. Our bodies cannot make vitamin C, so we must get it from food. On long trips, sailors ate dry bread and salty meat for months. They had no fresh fruit or vegetables.

Later, ships carried lemons and limes for their sailors, and scurvy disappeared from the ships.

Vitamin C is in many fruits and vegetables: oranges, kiwis, strawberries, peppers and broccoli. If you eat some every day, you will get enough. Scurvy is very rare today.`,
      names: ["Scottish", "James", "Lind", "C"],
      glossed: [
        "sailors",
        "lemons",
        "gums",
        "bled",
        "weak",
        "illness",
        "scurvy",
        "battles",
        "caused",
        "pairs",
        "pair",
        "extra",
        "oranges",
        "lemon",
        "within",
        "lack",
        "vitamin",
        "salty",
        "limes",
        "disappeared",
        "fruits",
        "kiwis",
        "strawberries",
        "peppers",
        "broccoli",
        "rare",
      ],
      questions: [
        [
          ["What was scurvy?", "坏血病是什么？"],
          ["An illness of sailors on long trips", "长途航行中水手得的病"],
          [
            ["A kind of ship", "一种船"],
            ["A big storm", "一场大风暴"],
          ],
          ['"The illness was called scurvy."', "这种病叫作坏血病。"],
        ],
        [
          ["Which sailors got better in the test?", "实验中哪些水手好转了？"],
          ["The two who got oranges and a lemon", "吃橙子和柠檬的两个人"],
          [
            ["The two who got bread", "吃面包的两个人"],
            ["All twelve", "全部十二个人"],
          ],
          ['"One pair got two oranges and a lemon every day."', "有一对每天吃两个橙子和一个柠檬。"],
        ],
        [
          ["What causes scurvy?", "坏血病是什么引起的？"],
          ["A lack of vitamin C", "缺乏维生素C"],
          [
            ["Too much salt", "盐太多"],
            ["Cold water", "冷水"],
          ],
          ['"Scurvy comes from a lack of vitamin C."', "坏血病是缺乏维生素C引起的。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-trying-yoga",
      title: ["Trying Yoga", "尝试瑜伽"],
      body: `My aunt does yoga every morning. Last month, she invited me to try a class with her. I thought it would be easy. I was wrong!

Yoga comes from India, and people there have practiced it for thousands of years. In yoga, you hold your body in different positions, called poses, and you breathe slowly and deeply. Many poses have the names of animals or things in nature.

The class was in a quiet room with soft music. Everyone had a mat. The teacher said, "Listen to your body. Do not push too hard." First, we did the tree pose. You stand on one leg and put the other foot on the inside of your leg. Then you put your hands together above your head. I wobbled and nearly fell over! The teacher said, "Look at one spot on the wall. It helps." She was right.

Then we did the cat pose. You are on your hands and knees, and you make your back round like an angry cat, and then flat again. It felt good for my back.

At the end, we lay down with our eyes closed and just breathed for five minutes. I felt calm and relaxed.

Doctors say yoga can help your balance, make your body less stiff and help you feel calm.`,
      names: ["India"],
      glossed: [
        "yoga",
        "positions",
        "poses",
        "pose",
        "breathe",
        "deeply",
        "mat",
        "wobbled",
        "nearly",
        "spot",
        "knees",
        "breathed",
        "calm",
        "relaxed",
        "balance",
        "stiff",
      ],
      questions: [
        [
          ["Where does yoga come from?", "瑜伽来自哪里？"],
          ["India", "印度"],
          [
            ["China", "中国"],
            ["Japan", "日本"],
          ],
          ['"Yoga comes from India, and people there have practiced it for thousands of years."', "瑜伽来自印度，那里的人练了几千年。"],
        ],
        [
          ["What helped the writer stand on one leg?", "什么帮助作者单腿站立？"],
          ["Looking at one spot on the wall", "盯着墙上的一个点"],
          [
            ["Holding the teacher's hand", "拉着老师的手"],
            ["Closing the eyes", "闭上眼睛"],
          ],
          ['"Look at one spot on the wall. It helps."', "看着墙上的一个点，这有帮助。"],
        ],
        [
          ["What did they do at the end of the class?", "课程结束时他们做了什么？"],
          ["Lay down and breathed for five minutes", "仰面躺下呼吸了五分钟"],
          [
            ["Ran around the room", "绕着房间跑"],
            ["Did the tree pose again", "又做了一次树式"],
          ],
          [
            '"At the end, we lay down with our eyes closed and just breathed for five minutes."',
            "最后，我们闭眼仰面躺下，只是呼吸了五分钟。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-health-how-fast-hair-and-nails-grow",
      title: ["How Fast Hair and Nails Grow", "头发和指甲长得多快"],
      body: `Your hair and your nails never stop growing. You cut them, and they come back. But how fast do they grow?

The hair on your head grows about one centimeter a month. That is about twelve centimeters a year. Each hair grows for a few years. Then it stops, rests and falls out, and a new hair starts to grow in the same place. That is why we lose about fifty to one hundred hairs every day. It is completely normal.

Your fingernails grow about three millimeters a month. Your toenails are much slower. They grow about one millimeter a month. Nails on your writing hand often grow a little faster. And nails grow faster in summer than in winter.

Hair and nails are made of the same material, called keratin. The part that you can see is not alive. That is why it does not hurt when you cut it. But the root, under the skin, is alive.

Your hair and nails can tell a doctor about your health. Very weak nails or a lot of hair loss can be a sign that the body needs better food or more rest.

So keep them healthy. Eat well, sleep well and cut your nails straight across.`,
      glossed: [
        "nails",
        "centimeter",
        "centimeters",
        "rests",
        "hairs",
        "completely",
        "normal",
        "fingernails",
        "millimeters",
        "toenails",
        "millimeter",
        "material",
        "keratin",
        "root",
        "weak",
        "loss",
        "sign",
        "straight",
      ],
      questions: [
        [
          ["How fast does the hair on your head grow?", "头发长得多快？"],
          ["About one centimeter a month", "每月大约一厘米"],
          [
            ["About one centimeter a day", "每天大约一厘米"],
            ["About one centimeter a year", "每年大约一厘米"],
          ],
          ['"The hair on your head grows about one centimeter a month."', "头发每月大约长一厘米。"],
        ],
        [
          ["Why does it not hurt when you cut your nails?", "剪指甲为什么不疼？"],
          ["The part you can see is not alive", "你能看到的部分不是活的"],
          [
            ["Nails are very soft", "指甲很软"],
            ["You cut them quickly", "你剪得很快"],
          ],
          ['"The part that you can see is not alive."', "你能看到的部分不是活的。"],
        ],
        [
          ["When do nails grow faster?", "指甲什么时候长得更快？"],
          ["In summer", "夏天"],
          [
            ["In winter", "冬天"],
            ["At night", "晚上"],
          ],
          ['"And nails grow faster in summer than in winter."', "指甲夏天比冬天长得快。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-cool-water-for-burns",
      title: ["Cool Water for Burns", "烫伤用凉水冲"],
      body: `Burns are one of the most common accidents at home. A child touches a hot pan. Someone spills a cup of hot tea. Hot water from a kettle splashes on an arm. Knowing what to do in the first few minutes can make a big difference.

The most important thing is cool running water. Put the burn under a cool tap at once. Keep it there for twenty minutes. This may feel like a long time, but it is important. The water takes the heat out of the skin and stops the burn from getting deeper. It also helps with the pain.

While the water is running, take off rings, watches and tight clothes near the burn, because the skin may swell. But if clothes are stuck to the skin, do not pull them off.

There are also some things you must not do. Do not use ice. It can hurt the skin even more. Do not put butter, oil or toothpaste on a burn. These old ideas are wrong, and they keep the heat in. Do not break any blisters.

After cooling, cover the burn loosely with clean plastic food wrap.

If a burn is bigger than your hand, or if it is on the face, call for help or see a doctor.`,
      glossed: [
        "burns",
        "burn",
        "accidents",
        "pan",
        "spills",
        "kettle",
        "splashes",
        "difference",
        "tap",
        "deeper",
        "pain",
        "rings",
        "tight",
        "swell",
        "stuck",
        "toothpaste",
        "blisters",
        "cooling",
        "loosely",
        "plastic",
        "wrap",
      ],
      questions: [
        [
          ["How long should you keep a burn under cool water?", "烫伤要在凉水下冲多久？"],
          ["Twenty minutes", "二十分钟"],
          [
            ["Two minutes", "两分钟"],
            ["Two hours", "两个小时"],
          ],
          ['"Keep it there for twenty minutes."', "要冲二十分钟。"],
        ],
        [
          ["Why should you not use ice?", "为什么不能用冰？"],
          ["It can hurt the skin even more", "会更伤皮肤"],
          [
            ["It is too expensive", "太贵了"],
            ["It melts too fast", "化得太快"],
          ],
          ['"It can hurt the skin even more."', "它会更伤皮肤。"],
        ],
        [
          ["What can you cover a burn with?", "可以用什么盖住烫伤处？"],
          ["Clean plastic food wrap", "干净的保鲜膜"],
          [
            ["Butter", "黄油"],
            ["Toothpaste", "牙膏"],
          ],
          ['"After cooling, cover the burn loosely with clean plastic food wrap."', "冷却以后，用干净的保鲜膜松松地盖住烫伤处。"],
        ],
      ],
    }),
    passage({
      id: "a2-health-why-we-shiver",
      title: ["Why We Shiver", "我们为什么会发抖"],
      body: `You come out of the sea on a windy day, and suddenly your whole body starts to shake. Your teeth hit each other. You cannot stop it. This is shivering. It may not feel nice, but your body is doing it to help you.

Your body likes to stay at about thirty-seven degrees inside. When it gets too cold, your brain notices. It sends messages to your muscles, telling them to tighten and relax very fast, many times a second. All this movement makes heat. Shivering can make your body produce several times more heat than when you are resting.

Shivering is one of the ways your body fights the cold. It also makes the blood vessels in your skin smaller, so less warm blood comes near the cold air. That is why your fingers and lips can look pale or a little blue.

Shivering is an important warning. It means you are losing heat faster than you can make it. When you start to shiver, it is time to get warm. Put on dry clothes, a hat and gloves. Have a warm drink. Move around.

If someone is very cold and stops shivering, this can be dangerous. Their body may be too cold to shiver. Call for help at once.`,
      glossed: [
        "shiver",
        "windy",
        "suddenly",
        "shivering",
        "degrees",
        "brain",
        "notices",
        "muscles",
        "tighten",
        "relax",
        "movement",
        "produce",
        "several",
        "blood",
        "vessels",
        "lips",
        "pale",
        "warning",
        "gloves",
      ],
      questions: [
        [
          ["What does the brain tell the muscles to do?", "大脑让肌肉做什么？"],
          ["Tighten and relax very fast", "快速收紧和放松"],
          [
            ["Stop moving", "停止活动"],
            ["Go to sleep", "睡觉"],
          ],
          [
            '"It sends messages to your muscles, telling them to tighten and relax very fast, many times a second."',
            "它向肌肉发出信息，让它们快速收紧和放松，每秒很多次。",
          ],
        ],
        [
          ["Why can fingers and lips look pale or blue?", "手指和嘴唇为什么会发白或发紫？"],
          ["Less warm blood comes near the skin", "靠近皮肤的热血变少了"],
          [
            ["They are dirty", "它们脏了"],
            ["They are wet", "它们湿了"],
          ],
          [
            '"It also makes the blood vessels in your skin smaller, so less warm blood comes near the cold air."',
            "它还让皮肤里的血管变细，这样靠近冷空气的热血就少了。",
          ],
        ],
        [
          ["Why is it dangerous if a very cold person stops shivering?", "一个很冷的人不再发抖为什么危险？"],
          ["Their body may be too cold to shiver", "他们的身体可能冷得抖不动了"],
          [
            ["They are too hot", "他们太热了"],
            ["They are asleep", "他们睡着了"],
          ],
          ['"Their body may be too cold to shiver."', "他们的身体可能冷得抖不动了。"],
        ],
      ],
    }),
  ],
};
