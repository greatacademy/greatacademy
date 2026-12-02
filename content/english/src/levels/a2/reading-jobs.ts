// The reading unit of the A2 theme Jobs and Dreams: people at work, how they got there and what they hope for.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const questionsGrammar = "subject-and-object-questions";

const passage = passageMaker(readingWords, ["a2-words-jobs-2", "a2-words-work-life", "a2-words-ambitions", questionsGrammar]);

/** readingJobs is the reading unit of the theme Jobs and Dreams. */
export const readingJobs: ReadingUnitDef = {
  id: "a2-reading-jobs",
  title: t("Jobs and Dreams", "职业与梦想"),
  passages: [
    passage({
      id: "a2-jobs-a-pilots-long-day",
      title: ["A Pilot's Long Day", "飞行员漫长的一天"],
      body: `Sara is a pilot. She flies big planes for a company in Canada, and yesterday was a long day.

She woke up at four in the morning. She washed quickly, put on her uniform and drove to the airport. At five she met the other pilot and the rest of the staff. Together they checked the weather and the plan for the day: three flights, to New York, then to Chicago, and then home.

The first flight was easy. The weather was good, and the passengers were quiet. But on the second flight there was a storm near Chicago. The plane shook, and some passengers were scared. Sara stayed calm and spoke to them: "Please stay in your seats. We will be on the ground in twenty minutes." She brought the plane down, and everybody was safe. The passengers cheered.

Sara got home at ten in the evening, very tired. "Who wants to be a pilot?" people sometimes ask her. "It is hard work, and the hours are long," she says. "But when I see the sunrise from the sky, I know I have the best job in the world."`,
      grammar: [questionsGrammar, "past-simple-irregular", "adverbs-of-manner"],
      names: ["Sara", "Canada", "New", "York", "Chicago"],
      questions: [
        [
          ["What time did Sara wake up?", "萨拉几点起床的？"],
          ["At four in the morning", "早上四点"],
          [
            ["At five in the morning", "早上五点"],
            ["At ten in the evening", "晚上十点"],
          ],
          ['The passage says: "She woke up at four in the morning."', "她四点起床，五点她和同事见面，晚上十点才到家。"],
        ],
        [
          ["What happened on the second flight?", "第二趟航班发生了什么？"],
          ["There was a storm, and the plane shook", "遇到暴风雨，飞机颠簸"],
          [
            ["A passenger was ill", "一位乘客生病了"],
            ["The plane was late", "飞机晚点了"],
          ],
          [
            'The passage says: "on the second flight there was a storm near Chicago. The plane shook."',
            "第二趟航班在芝加哥附近遇到暴风雨。",
          ],
        ],
        [
          ["Why does Sara love her job?", "萨拉为什么热爱她的工作？"],
          ["She sees the sunrise from the sky", "她能在天上看日出"],
          [
            ["The hours are short", "工作时间短"],
            ["It is easy", "工作很轻松"],
          ],
          [
            'Sara says: "when I see the sunrise from the sky, I know I have the best job in the world."',
            "工作辛苦，但在天上看日出让她觉得这是最好的工作。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-chef-who-was-a-scientist",
      title: ["The Chef Who Was a Scientist", "当过科学家的厨师"],
      body: `When Hana was at university, she studied science. She was very good at it, and after she graduated she got a job as a scientist at a big food company. Her job was to find out why some foods taste better than others.

Hana earned a good salary, but she wasn't happy. She spent all day with computers and numbers. "I want to cook food, not study it," she told her husband.

So at thirty-two she did something difficult: she left her job and went back to college to study cooking. Her family was worried. "What will you do if you fail?" her father asked. Hana didn't know, but she wanted to try.

After the course she worked in a restaurant kitchen for three years. The work was hard and the salary was low, but she learned a lot. Then she opened her own small restaurant.

Today Hana's restaurant is one of the most famous in the city. Her science helps her every day. She knows how hot the oil must be and how long to cook the meat. "My two careers are really one career," she says with a smile.`,
      grammar: ["verbs-followed-by-to", "past-simple-irregular", "will-for-the-future"],
      names: ["Hana", "Hana's"],
      questions: [
        [
          ["What was Hana's first job?", "哈娜的第一份工作是什么？"],
          ["A scientist at a food company", "食品公司的科学家"],
          [
            ["A waiter in a restaurant", "餐馆服务员"],
            ["A teacher at a college", "大学老师"],
          ],
          ['The passage says: "she got a job as a scientist at a big food company."', "哈娜毕业后在一家大食品公司当科学家。"],
        ],
        [
          ["Why wasn't Hana happy in her first job?", "哈娜为什么在第一份工作中不开心？"],
          ["She wanted to cook food, not study it", "她想做饭，而不是研究食物"],
          [
            ["Her salary was low", "工资低"],
            ["Her boss was angry", "老板很凶"],
          ],
          ['Hana says: "I want to cook food, not study it."', "她工资不错，但整天对着电脑和数字，她想亲自做饭。"],
        ],
        [
          ["How does science help Hana now?", "科学现在怎样帮助哈娜？"],
          ["She knows how hot the oil must be and how long to cook the meat", "她知道油要多热、肉要做多久"],
          [
            ["She sells her food to scientists", "她把食物卖给科学家"],
            ["She uses computers in her kitchen", "她在厨房用电脑"],
          ],
          [
            'The passage says: "She knows how hot the oil must be and how long to cook the meat."',
            "她的科学知识帮助她精确掌握火候和时间。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-my-first-interview",
      title: ["My First Interview", "我的第一次面试"],
      body: `Last summer I wanted a part-time job, so I sent my information to a bookstore near my home. Two days later the manager called me. "Can you come for an interview on Friday?" she asked.

I was very nervous. I had never had an interview before. My mom helped me to get ready. "Think about the questions they will ask," she said. "Why do you want this job? What skills do you have? What are you good at?" I wrote my answers on a piece of paper and practiced them in my bedroom.

On Friday I put on my best shirt and arrived ten minutes early. The manager, Mrs. Okafor, was friendly. She asked me about school, about my favorite books and about my experience. I didn't have much experience, but I told her that I love books and that I am hard-working.

Then she asked a difficult question: "Who usually helps customers at your school library?" I said, "I do. I help there every Wednesday." She smiled.

The next day she called me again. I got the job! I learned that the most important thing in an interview is to be yourself.`,
      grammar: [questionsGrammar, "present-perfect-with-ever-and-never", "verbs-followed-by-to"],
      names: ["Mrs", "Okafor"],
      questions: [
        [
          ["Who helped the writer to get ready for the interview?", "谁帮作者准备面试？"],
          ["The writer's mom", "作者的妈妈"],
          [
            ["The manager", "经理"],
            ["A teacher", "一位老师"],
          ],
          ['The passage says: "My mom helped me to get ready."', "妈妈帮作者想可能的问题并练习回答。"],
        ],
        [
          ["What did the writer tell the manager?", "作者告诉经理什么？"],
          ["That they love books and are hard-working", "自己热爱书籍而且很勤奋"],
          [
            ["That they have a lot of experience", "自己经验丰富"],
            ["That they need a lot of money", "自己需要很多钱"],
          ],
          ['The passage says: "I told her that I love books and that I am hard-working."', "作者经验不多，但说了自己爱书又勤奋。"],
        ],
        [
          ["What did the writer learn?", "作者学到了什么？"],
          ["The most important thing is to be yourself", "最重要的是做你自己"],
          [
            ["You should always arrive late", "应该总是迟到"],
            ["You need a lot of experience", "需要很多经验"],
          ],
          ['The passage says: "the most important thing in an interview is to be yourself."', "作者的体会是面试时要做真实的自己。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-from-waiter-to-manager",
      title: ["From Waiter to Manager", "从服务员到经理"],
      body: `When Tom was eighteen, he didn't want to go to university. He wanted to earn money, so he got a job as a waiter in a big hotel restaurant.

The work was hard. He worked long hours, often until midnight, and he was on his feet all day. Some customers were rude, and the boss was often angry. But Tom was hard-working, and he always smiled at the guests. He learned the names of the customers who came often and remembered what they liked to eat.

After two years, the manager of the restaurant noticed him. "You are good with people," she said. "Do you want to learn more?" She gave Tom more jobs: he taught new waiters, ordered food and planned the hours of the staff. Tom got things wrong at first, but he improved quickly.

When the manager moved to another hotel, the company gave her job to Tom. He was only twenty-four. Some of his colleagues were older than him, and at first it wasn't easy. But they knew him, and they knew he was fair.

Today Tom is the manager of three restaurants. "Many people think that working as a waiter is not a real career," he says. "They are wrong. I learned everything I know about my job when I was carrying plates."`,
      grammar: ["past-simple-irregular", "comparatives-and-superlatives", "subordinating-conjunctions"],
      names: ["Tom"],
      questions: [
        [
          ["Why did Tom get a job at eighteen?", "汤姆为什么十八岁就去工作？"],
          ["He wanted to earn money", "他想挣钱"],
          [
            ["His family told him to", "家人让他去"],
            ["He failed at university", "他大学没读好"],
          ],
          ['The passage says: "He wanted to earn money, so he got a job as a waiter."', "汤姆不想上大学，想挣钱，于是当了服务员。"],
        ],
        [
          ["What did the manager notice about Tom?", "经理注意到汤姆什么？"],
          ["He was good with people", "他擅长和人打交道"],
          [
            ["He was very fast", "他非常快"],
            ["He was a good cook", "他很会做饭"],
          ],
          ['The manager says: "You are good with people."', "汤姆总是对客人微笑，还记得常客的名字和喜好。"],
        ],
        [
          ["How old was Tom when he became the manager?", "汤姆当上经理时多大？"],
          ["Twenty-four", "二十四岁"],
          [
            ["Eighteen", "十八岁"],
            ["Twenty", "二十岁"],
          ],
          ['The passage says: "the company gave her job to Tom. He was only twenty-four."', "汤姆二十四岁就当上了经理。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-firefighters-at-work",
      title: ["Firefighters at Work", "工作中的消防员"],
      body: `What do firefighters do all day? Most people think they only stop fires. But fires are only a small part of their work.

Ali is a firefighter in a big city. He works for twenty-four hours, then he has two days at home. During his twenty-four hours, he and his colleagues live at the fire station. They cook together, eat together and sleep there.

On most days, they get about eight calls. Some are fires, but many are car accidents, people who are ill, or people who can't get out of a lift. Once Ali helped a cat that was too scared to come down from a tree. "The cat didn't even say thanks," he says with a laugh.

When there are no calls, the firefighters are not resting. They check their machines and tools, exercise and visit schools. At the schools, they teach children what to do if there is a fire at home.

Who can become a firefighter? "You have to be strong and healthy," Ali says. "But the most important skill is to stay calm. People are afraid, and they need someone who isn't."`,
      grammar: [questionsGrammar, "have-to", "too-and-enough"],
      names: ["Ali"],
      glossed: ["fire", "fires"],
      questions: [
        [
          ["How long does Ali work before he has two days at home?", "阿里工作多久后能回家休息两天？"],
          ["Twenty-four hours", "二十四小时"],
          [
            ["Eight hours", "八小时"],
            ["Two days", "两天"],
          ],
          ['The passage says: "He works for twenty-four hours, then he has two days at home."', "阿里工作二十四小时，然后休息两天。"],
        ],
        [
          ["What do the firefighters do when there are no calls?", "没有求助电话时消防员做什么？"],
          ["Check their machines, practice and visit schools", "检查设备、训练、去学校"],
          [
            ["They sleep all day", "整天睡觉"],
            ["They go home", "回家"],
          ],
          ['The passage says: "They check their machines and tools, exercise and visit schools."', "没有出警时他们也不休息。"],
        ],
        [
          ["What is the most important skill for a firefighter, says Ali?", "阿里说消防员最重要的技能是什么？"],
          ["To stay calm", "保持冷静"],
          [
            ["To run fast", "跑得快"],
            ["To cook well", "做饭好"],
          ],
          ['Ali says: "the most important skill is to stay calm."', "人们在害怕时，需要一个不慌张的人。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-dream-that-came-true",
      title: ["A Dream That Came True", "梦想成真"],
      body: `When Mei was seven, her grandpa gave her an old guitar. From that day, she had one dream: she wanted to become a singer.

Her parents loved her music, but they were worried. "It is very difficult to succeed as a singer," her mother said. "You should study something useful too." So Mei studied hard at school, and in the evenings she practiced the guitar and wrote songs.

At eighteen she went to university to study science. But she never forgot her dream. Every weekend she sang in small coffee shops. Sometimes only five people listened. Sometimes the people didn't even look at her. She failed many times, and she often wanted to stop.

Then one evening a man from a music company heard her in a coffee shop. He liked her songs and asked her to sing them for his company. A year later Mei's first song came out, and soon millions of people were listening to it on their phones.

Today Mei sings in concerts all over the world. "Who helped you most?" someone asked her in an interview last month. Mei thought about it. "My grandpa," she said. "He gave me the guitar. And he told me never to give up."`,
      grammar: [questionsGrammar, "past-simple-irregular", "should-and-must"],
      names: ["Mei", "Mei's"],
      questions: [
        [
          ["What did Mei's grandpa give her?", "梅的爷爷给了她什么？"],
          ["An old guitar", "一把旧吉他"],
          [
            ["A piano", "一架钢琴"],
            ["A computer", "一台电脑"],
          ],
          ['The passage says: "her grandpa gave her an old guitar."', "七岁时爷爷给了她一把旧吉他。"],
        ],
        [
          ["What did Mei study at university?", "梅在大学学什么？"],
          ["Science", "理科"],
          [
            ["Music", "音乐"],
            ["Business", "商科"],
          ],
          ['The passage says: "At eighteen she went to university to study science."', "她在大学学理科，但周末去咖啡馆唱歌。"],
        ],
        [
          ["Who heard Mei sing in a coffee shop?", "谁在咖啡馆听到了梅唱歌？"],
          ["A man from a music company", "一位音乐公司的人"],
          [
            ["Her grandpa", "她的爷爷"],
            ["A teacher", "一位老师"],
          ],
          [
            'The passage says: "one evening a man from a music company heard her in a coffee shop."',
            "音乐公司的人听了她的歌，请她录唱片。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-mechanics-daughter",
      title: ["The Mechanic's Daughter", "机修工的女儿"],
      body: `Lucy's father is a mechanic. When she was little, she spent every Saturday with him at his small shop, where he fixed cars. Other girls played with toys, but Lucy played with tools.

When she was twelve, she could change a wheel and check the oil faster than the colleagues of her father. "You're a better mechanic than me!" her father said with a laugh.

At school Lucy was good at math and science, and her teachers told her to become an engineer. She studied science at university. She was one of only five women in her class of sixty, but she was the best student in her year.

After she graduated, Lucy got a job at a big car company. She builds electric cars. Her team has just finished a new car that can travel from one city to another on one charge.

Last month the company showed the car for the first time. Lucy's father was there. When the car came out, he stood up and cheered louder than everybody.

"Who taught you everything?" a colleague asked her. Lucy looked at her father. "He did," she said. "In a small shop, on Saturdays."`,
      grammar: [questionsGrammar, "present-perfect-with-just-already-and-yet", "comparatives-and-superlatives"],
      names: ["Lucy", "Lucy's"],
      questions: [
        [
          ["Where did Lucy spend her Saturdays when she was little?", "露西小时候星期六在哪里度过？"],
          ["At her father's shop", "在爸爸的修车铺"],
          [
            ["At the park with other girls", "和其他女孩在公园"],
            ["At her grandmother's house", "在奶奶家"],
          ],
          [
            'The passage says: "she spent every Saturday with him at his small shop, where he fixed cars."',
            "露西每个星期六都在爸爸的修车铺度过。",
          ],
        ],
        [
          ["What does Lucy do now?", "露西现在做什么？"],
          ["She builds electric cars", "她制造电动汽车"],
          [
            ["She fixes cars in a small shop", "她在小店修车"],
            ["She teaches science", "她教科学"],
          ],
          ['The passage says: "She builds electric cars."', "露西在一家大汽车公司制造电动汽车。"],
        ],
        [
          ["Who taught Lucy everything, she says?", "露西说谁教会了她一切？"],
          ["Her father", "她的爸爸"],
          [
            ["Her teachers", "她的老师们"],
            ["Her colleagues", "她的同事们"],
          ],
          ['Lucy looked at her father. "He did," she said.', "这是对主语提问的问题：Who taught you? 答案是 He did。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-jobs-that-robots-cant-do",
      title: ["Jobs That Robots Can't Do", "机器人做不了的工作"],
      body: `Robots and computers are doing more jobs every year. They build cars, answer phone calls, drive trains and even write stories. Many people are worried. Will there be any jobs for us in the future?

Scientists say that some jobs will probably be lost. But they also say that there are many jobs that robots can't do well, and these jobs will be important in the future.

First, jobs where you care for people. A robot can give a sick person a pill, but it can't really understand how the person feels. Nurses, doctors and teachers need to listen and to be kind.

Second, jobs where you make new things. Robots are good at following rules, but people are better at new ideas. Artists, writers and scientists will always be important.

Third, jobs where you work with your hands in different places every day. A mechanic or a firefighter has a different problem at every job, and that is very difficult for a robot.

So what should young people do? Scientists say: learn to work with other people, never stop learning, and use robots as tools, not as a problem.`,
      grammar: ["will-for-the-future", "should-and-must", "comparatives-and-superlatives"],
      questions: [
        [
          ["Why are many people worried?", "为什么很多人担心？"],
          ["Robots and computers are doing more jobs", "机器人和电脑做的工作越来越多"],
          [
            ["Robots are dangerous", "机器人很危险"],
            ["Robots are too expensive", "机器人太贵"],
          ],
          [
            'The passage says: "Robots and computers are doing more jobs every year... Many people are worried."',
            "人们担心将来没有工作可做。",
          ],
        ],
        [
          ["Why do nurses, doctors and teachers have jobs robots can't do?", "为什么护士、医生和老师的工作机器人做不了？"],
          ["They need to understand how people feel and to be kind", "他们要理解人的感受并且友善"],
          [
            ["They work at night", "他们晚上工作"],
            ["They use a lot of tools", "他们用很多工具"],
          ],
          [
            'The passage says a robot "can\'t really understand how the person feels. Nurses, doctors and teachers need to listen and to be kind."',
            "照顾人的工作需要倾听和善意。",
          ],
        ],
        [
          ["What do scientists say young people should do?", "科学家建议年轻人做什么？"],
          ["Work with others, keep learning and use robots as tools", "与人合作、不断学习、把机器人当工具"],
          [
            ["Stop using computers", "不再用电脑"],
            ["Build their own robots", "自己造机器人"],
          ],
          [
            'The passage says: "learn to work with other people, never stop learning, and use robots as tools, not as a problem."',
            "科学家的三条建议。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-day-with-a-nurse",
      title: ["A Day with a Nurse", "护士的一天"],
      body: `Zhang Li is a nurse at a hospital for children. Her day starts at seven in the morning, when she meets the nurses from the night team. They tell her about each patient: who slept well, who had a fever, and who needs special care.

Then she visits her patients. She checks their temperature and gives them their medicine. Many of the children are scared, so she always smiles and talks to them first. Sometimes she tells a joke. "When a child laughs, the pain often feels smaller," she says.

A nurse also writes a lot. After she does anything for a patient, Zhang Li must write it down. The doctors read her notes before they decide what to do next.

The job is not easy. She is on her feet for most of the day, and she often has no time for lunch. Some days are sad, when a child is very ill. But other days are wonderful. Last week, a girl who had been in the hospital for two months finally went home. Before she left, she gave Zhang Li a picture she had drawn.

"That picture is on my fridge now," Zhang Li says. "It reminds me why I do this job."`,
      names: ["Zhang", "Li"],
      questions: [
        [
          ["What does Zhang Li do at the start of her day?", "张丽一天开始时做什么？"],
          ["She meets the night nurses and hears about each patient", "她和夜班护士见面，了解每位病人的情况"],
          [
            ["She gives every child a funny video", "她给每个孩子放搞笑视频"],
            ["She reads the notes of the doctors", "她看医生写的记录"],
          ],
          [
            '"Her day starts at seven in the morning, when she meets the nurses from the night team. They tell her about each patient."',
            "她早上七点开始工作，和夜班护士见面，她们告诉她每位病人的情况。",
          ],
        ],
        [
          ["Why does Zhang Li tell jokes to the children?", "张丽为什么给孩子们讲笑话？"],
          ["Laughing makes the pain feel smaller", "笑能让疼痛感觉轻一些"],
          [
            ["The doctors ask her to do it", "医生要求她这样做"],
            ["She wants to become a famous actor", "她想成为有名的演员"],
          ],
          ['"When a child laughs, the pain often feels smaller."', "孩子笑的时候，疼痛往往感觉轻一些。"],
        ],
        [
          ["Why are the notes of a nurse important?", "护士的记录为什么重要？"],
          ["The doctors read them before they decide what to do", "医生在做决定前要看这些记录"],
          [
            ["The parents need them to pay the hospital", "家长要靠它们付医院的费用"],
            ["The children read them before bed", "孩子们睡前要读它们"],
          ],
          ['"The doctors read her notes before they decide what to do next."', "医生在决定下一步怎么做之前会看她的记录。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-why-i-want-to-be-a-vet",
      title: ["Why I Want to Be a Vet", "我为什么想当兽医"],
      body: `When I grow up, I want to be a vet. A vet is a doctor for animals. I have wanted this job since I was seven.

It started with our dog, Bean. One night, Bean ate some chocolate from the table. Chocolate is dangerous for dogs, and soon he was very ill. We took him to an animal hospital, and a young vet helped him. She was calm and kind, and she explained everything to me. The next morning, Bean was fine.

Since then, I have learned a lot about the job. I asked our vet many questions when we went back for a check. She told me that in our country, vets study for five years at university. They learn about many different animals, from cats and dogs to cows and horses.

She also told me that the job can be hard. Animals cannot tell you where it hurts. Some of them bite. And sometimes a vet cannot save an animal, and that is very sad.

But I still want to do it. I am good at science, and I am not afraid of blood. Every weekend, I help at an animal center near my home. One day, I hope I can help a scared family, just like that vet helped us.`,
      names: ["Bean"],
      questions: [
        [
          ["Why did Bean become ill?", "豆豆为什么生病了？"],
          ["He ate some chocolate", "他吃了巧克力"],
          [
            ["He was bitten by another dog", "他被另一只狗咬了"],
            ["He ate too much dog food", "他吃了太多狗粮"],
          ],
          ['"Bean ate some chocolate from the table. Chocolate is dangerous for dogs."', "豆豆吃了桌上的巧克力，巧克力对狗很危险。"],
        ],
        [
          ["According to the vet, why can the job be hard?", "据那位兽医说，这份工作为什么会很辛苦？"],
          ["Animals cannot say where it hurts, and some bite", "动物说不出哪里疼，有的还会咬人"],
          [
            ["Vets must work in zoos at night", "兽医必须晚上在动物园工作"],
            ["Vets do not earn any money", "兽医挣不到钱"],
          ],
          ['"Animals cannot tell you where it hurts. Some of them bite."', "动物没法告诉你哪里疼，有的还会咬人。"],
        ],
        [
          ["What does the writer do every weekend?", "作者每个周末做什么？"],
          ["Helps at an animal center", "在动物中心帮忙"],
          [
            ["Studies at a university", "在大学学习"],
            ["Works at the zoo with the vet", "和兽医一起在动物园工作"],
          ],
          ['"Every weekend, I help at an animal center near my home."', "每个周末，我都在家附近的动物中心帮忙。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-year-of-a-rice-farmer",
      title: ["A Year of a Rice Farmer", "稻农的一年"],
      body: `Mr. Huang is a rice farmer in the south of China. His family has grown rice on the same land for more than a hundred years. Each season brings different work.

In spring, he gets the fields ready. He fills them with water and turns the soil. Then he plants the young rice plants in long, straight rows. In the past, people did this by hand, and it was very hard work. Now Mr. Huang uses a machine, so the work is much faster.

In summer, the rice grows tall and green. Mr. Huang checks the fields every morning. He looks for insects and makes sure there is enough water. It is very hot, so he starts work at five in the morning and rests in the middle of the day.

In autumn, the rice turns yellow, and it is time to cut it. This is the busiest time of the year. A big machine cuts the rice and separates the seeds from the plants. Then Mr. Huang dries the rice in the sun.

In winter, the fields are empty and quiet. Mr. Huang repairs his machines and plans for next year.

"It is hard work," he says, "but when I see my rice on the tables of other families, I feel proud."`,
      names: ["Huang"],
      questions: [
        [
          ["How is planting rice different now from in the past?", "现在插秧和过去有什么不同？"],
          ["Mr. Huang uses a machine instead of doing it by hand", "黄先生用机器，而不是用手插"],
          [
            ["Mr. Huang plants the rice in autumn now", "黄先生现在秋天插秧"],
            ["Mr. Huang does not need water any more", "黄先生不再需要水了"],
          ],
          [
            '"In the past, people did this by hand ... Now Mr. Huang uses a machine, so the work is much faster."',
            "过去人们用手插秧……现在黄先生用机器，快多了。",
          ],
        ],
        [
          ["Why does Mr. Huang start work at five in the morning in summer?", "夏天黄先生为什么早上五点开始干活？"],
          ["It is very hot later in the day", "白天晚些时候很热"],
          [
            ["The machines only work in the morning", "机器只在早上工作"],
            ["The insects sleep in the morning", "虫子早上在睡觉"],
          ],
          [
            '"It is very hot, so he starts work at five in the morning and rests in the middle of the day."',
            "天很热，所以他早上五点开始干活，中午休息。",
          ],
        ],
        [
          ["What is the busiest time of the year?", "一年中最忙的时候是什么时候？"],
          ["Autumn, when the rice is cut", "割稻子的秋天"],
          [
            ["Winter, when he repairs his machines", "修机器的冬天"],
            ["Spring, when he gets the fields ready", "整田的春天"],
          ],
          [
            '"In autumn, the rice turns yellow, and it is time to cut it. This is the busiest time of the year."',
            "秋天稻子黄了，该收割了，这是一年中最忙的时候。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-school-librarian",
      title: ["The School Librarian", "学校图书管理员"],
      body: `Mrs. Clark has been the librarian at a primary school for fifteen years. "Many people think my job is just giving out books," she says with a smile. "But it is much more than that."

Every morning, she checks the books that students have returned and puts them back on the shelves. There are more than eight thousand books in the library, and each one has its own place. "If a book is in the wrong place, it is lost," she says.

Then classes come in. Mrs. Clark helps students find books that are right for them. "A child who hates reading usually just has not found the right book yet," she says. She asks them about their hobbies. If a boy likes football, she gives him a story about football. If a girl likes animals, she gives her a book about wolves or whales.

She also teaches students how to use the library computers and how to find good information online. Once a week, she reads stories aloud to the youngest children.

The library does not have much money, so Mrs. Clark has to choose new books carefully. Every year, she asks students what they want.

Her favorite moment? "When a child comes back and says, 'Do you have another book like that one?'"`,
      names: ["Clark"],
      questions: [
        [
          ["Why must each book be in its own place?", "为什么每本书都必须放在固定的位置？"],
          ["A book in the wrong place is as good as lost", "放错位置的书就等于丢了"],
          [
            ["The students like to see the shelves tidy", "学生们喜欢看整齐的书架"],
            ["The library has too many books", "图书馆的书太多了"],
          ],
          ['"If a book is in the wrong place, it is lost," she says.', '她说："书放错了地方，就等于丢了。"'],
        ],
        [
          ["What does Mrs. Clark believe about children who hate reading?", "克拉克太太怎样看待讨厌读书的孩子？"],
          ["They have not found the right book yet", "他们只是还没找到合适的书"],
          [
            ["They should read more difficult books", "他们应该读更难的书"],
            ["They are not good at school", "他们学习不好"],
          ],
          ['"A child who hates reading usually just has not found the right book yet."', "讨厌读书的孩子通常只是还没找到合适的书。"],
        ],
        [
          ["How does Mrs. Clark choose a book for a child?", "克拉克太太怎样为孩子选书？"],
          ["She asks about the hobbies of the child", "她询问孩子的爱好"],
          [
            ["She gives every child the same book", "她给每个孩子同一本书"],
            ["She chooses the newest book", "她选最新的书"],
          ],
          [
            '"She asks them about their hobbies. If a boy likes football, she gives him a story about football."',
            "她问他们的爱好。如果男孩喜欢足球，她就给他一本关于足球的故事书。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-working-at-the-zoo",
      title: ["Working at the Zoo", "在动物园工作"],
      body: `Li Jun works at a zoo. He looks after five giraffes. "People think my job is just giving the animals food," he says. "But there is much more to it."

His day starts at seven o'clock. First, he checks each giraffe carefully. Are its eyes bright? Does it walk well? Is it eating? Giraffes cannot tell him when they feel ill, so he has to notice small changes.

Then he cleans the inside of their house. This is the dirtiest part of the job, but it is very important. A clean home keeps the animals healthy.

Giraffes eat a lot of leaves. Li Jun hangs branches high up, so the giraffes have to reach up with their long necks, just like in the wild. He also gives them special food that has everything they need.

In the afternoon, he often talks to people who visit the zoo. He tells them interesting facts. For example, a baby giraffe falls about two meters to the ground when it is born, but it can stand up in less than an hour.

The hardest part of the job? "Saying goodbye," he says. "Sometimes our animals move to other zoos. You love them like family, so it is sad to see them go."`,
      names: ["Li", "Jun"],
      questions: [
        [
          ["Why does Li Jun have to notice small changes in the giraffes?", "李军为什么必须留意长颈鹿的细小变化？"],
          ["Giraffes cannot tell him when they feel ill", "长颈鹿不舒服时没法告诉他"],
          [
            ["The giraffes change color every day", "长颈鹿每天都变颜色"],
            ["The people who visit ask him many questions", "游客问他很多问题"],
          ],
          [
            '"Giraffes cannot tell him when they feel ill, so he has to notice small changes."',
            "长颈鹿不舒服时没法告诉他，所以他必须留意细小的变化。",
          ],
        ],
        [
          ["Why does Li Jun hang branches high up?", "李军为什么把树枝挂得高高的？"],
          ["So the giraffes reach up with their necks, like in the wild", "让长颈鹿像在野外一样伸长脖子去够"],
          [
            ["So the people who visit cannot touch them", "让游客碰不到"],
            ["So the leaves stay dry", "让叶子保持干燥"],
          ],
          [
            '"Li Jun hangs branches high up, so the giraffes have to reach up with their long necks, just like in the wild."',
            "李军把树枝挂得高高的，让长颈鹿像在野外一样伸长脖子去够。",
          ],
        ],
        [
          ["What is the hardest part of the job for Li Jun?", "对李军来说，这份工作最难的是什么？"],
          ["Saying goodbye when animals move to other zoos", "动物搬到别的动物园时与它们告别"],
          [
            ["Cleaning the house of the giraffes", "打扫长颈鹿的屋子"],
            ["Starting work at seven o'clock", "早上七点开始上班"],
          ],
          ['"Saying goodbye ... Sometimes our animals move to other zoos."', "最难的是告别……有时我们的动物会搬到别的动物园。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-delivery-driver",
      title: ["The Delivery Driver", "外卖骑手"],
      body: `Zhao Lei delivers food in a big city. Every day, he rides his electric motorbike from restaurants to homes and offices. He takes food to about forty customers a day.

His day starts at ten in the morning. He checks his motorbike, charges his phone and puts on his yellow jacket. Lunch time is the busiest part of the day. From eleven to one, orders come in one after another. An app on his phone tells him where to go and how much time he has. If he is late, customers may give him a bad review, and he earns less.

The job is not easy. In summer, it is very hot, and in winter, his hands get cold. When it rains, the roads are dangerous, but people order even more food. Sometimes it is hard to find an address in a big apartment building, and he has to run up the stairs.

But Zhao Lei also enjoys parts of his job. He likes to be free,. Most customers are polite, and some are very kind. Last winter, an old woman gave him a cup of hot tea when he brought her soup.

He has a dream. He is saving money to open his own small restaurant one day.`,
      names: ["Zhao", "Lei"],
      questions: [
        [
          ["What is the busiest time of the day for Zhao Lei?", "赵磊一天中最忙的是什么时候？"],
          ["Lunch time, from eleven to one", "午饭时间，十一点到一点"],
          [
            ["Early in the morning, before ten", "一大早，十点以前"],
            ["Late at night", "深夜"],
          ],
          [
            '"Lunch time is the busiest part of the day. From eleven to one, orders come in one after another."',
            "午饭时间是一天中最忙的，从十一点到一点，订单一个接一个。",
          ],
        ],
        [
          ["What happens if he is late?", "如果他送晚了会怎样？"],
          ["Customers may give a bad review, and he earns less", "顾客可能给差评，他挣得更少"],
          [
            ["The restaurant gives him a day off", "餐馆给他放一天假"],
            ["He has to pay for the food", "他得赔饭钱"],
          ],
          ['"If he is late, customers may give him a bad review, and he earns less."', "如果送晚了，顾客可能给他差评，他就挣得少。"],
        ],
        [
          ["What is the dream of Zhao Lei?", "赵磊的梦想是什么？"],
          ["To open his own small restaurant", "开一家自己的小餐馆"],
          [
            ["To buy a new motorbike", "买一辆新摩托车"],
            ["To move to a smaller city", "搬到一个小一点的城市"],
          ],
          ['"He is saving money to open his own small restaurant one day."', "他在攒钱，打算有一天开一家自己的小餐馆。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-police-officer",
      title: ["A Police Officer", "一名警察"],
      body: `Wang Hai has been a police officer for twelve years. He works in a busy part of the city.

"People think police work is like the movies," he says. "They think we chase bad people all day. But most of my work is helping people."

His day starts at eight o'clock with a short meeting. The officers talk about what happened the night before. Then Wang Hai goes out on the streets, sometimes in a car and sometimes on foot.

Every day is different. In the morning, he might help an old man who cannot find his way home. At noon, he might stop a fight between two drivers after a small accident. In the afternoon, he often stands outside a primary school when the children go home, to keep them safe on the road.

He also visits schools to teach children about safety. He tells them never to go with strangers and to call 110 in an emergency.

The job can be dangerous, and he often works at night or on holidays. But he likes it. "Last year, I found a little girl who was lost in a market," he says. "When I took her back to her mother, they both cried. That is why I do this job."`,
      names: ["Wang", "Hai"],
      questions: [
        [
          ["What does Wang Hai say about most of his work?", "王海说他的大部分工作是什么？"],
          ["It is helping people", "是帮助别人"],
          [
            ["It is chasing bad people", "是追捕坏人"],
            ["It is like the movies", "像电影里一样"],
          ],
          ['"But most of my work is helping people."', "但我的大部分工作是帮助别人。"],
        ],
        [
          ["Why does he stand outside a primary school in the afternoon?", "他下午为什么站在小学门口？"],
          ["To keep the children safe on the road", "保护孩子们在路上的安全"],
          [
            ["To teach a PE class", "上体育课"],
            ["To meet his own children", "接自己的孩子"],
          ],
          [
            '"He often stands outside a primary school when the children go home, to keep them safe on the road."',
            "孩子们放学时，他常站在小学门口，保护他们路上的安全。",
          ],
        ],
        [
          ["What does he tell children to do in an emergency?", "他告诉孩子们遇到紧急情况怎么做？"],
          ["Call 110", "拨打110"],
          [
            ["Go with a stranger", "跟陌生人走"],
            ["Run to the market", "跑到市场去"],
          ],
          [
            '"He tells them never to go with strangers and to call 110 in an emergency."',
            "他告诉孩子们不要跟陌生人走，遇到紧急情况拨打110。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-bus-driver",
      title: ["A Bus Driver", "公交车司机"],
      body: `Mr. Liu has driven the number 23 bus in his city for fifteen years. Every day, he drives from the train station to the university and back, about eight times.

He starts work at six o'clock in the morning. Before he leaves, he checks the bus carefully: the lights, the doors and the wheels. "A bus carries many people, so it must be safe," he says.

The busiest times are in the morning and in the late afternoon, when people go to work and school. Sometimes the bus is so full that people cannot move. Mr. Liu must drive carefully and stop slowly, so nobody falls.

He knows many of his passengers. There is a student who always says good morning, and an old woman who gets on at the market with bags of vegetables. He always waits for her to sit down before he starts.

The job is not always easy. Traffic can be terrible, and some passengers are rude when the bus is late.

But Mr. Liu likes his job. Last year, a passenger left her bag on the bus with her passport and money in it. Mr. Liu took it to the bus office. The woman came the next day to thank him with a big box of fruit.`,
      names: ["Liu"],
      questions: [
        [
          ["What does Mr. Liu do before he leaves in the morning?", "刘师傅早上出发前做什么？"],
          ["He checks the bus carefully", "他仔细检查公交车"],
          [
            ["He cleans the bus station", "他打扫公交站"],
            ["He drinks tea with the passengers", "他和乘客一起喝茶"],
          ],
          [
            '"Before he leaves, he checks the bus carefully: the lights, the doors and the wheels."',
            "出发前，他仔细检查车灯、车门和车轮。",
          ],
        ],
        [
          ["Why does Mr. Liu wait before he starts?", "刘师傅开车前为什么要等一下？"],
          ["He waits for the old woman to sit down", "他等那位老奶奶坐好"],
          [
            ["He waits for the traffic lights", "他等红绿灯"],
            ["He waits for the student to say good morning", "他等那个学生说早上好"],
          ],
          ['"He always waits for her to sit down before he starts."', "他总是等她坐下才开车。"],
        ],
        [
          ["What did Mr. Liu do with the bag a woman left on the bus?", "一位女士把包落在车上，刘师傅怎么做？"],
          ["He took it to the bus office", "他把包送到了公交公司办公室"],
          [
            ["He kept the money in it", "他留下了里面的钱"],
            ["He threw it away", "他把它扔了"],
          ],
          ['"Mr. Liu took it to the bus office."', "刘师傅把它送到了公交公司办公室。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-day-as-a-translator",
      title: ["A Day as a Translator", "翻译的一天"],
      body: `Wang Fang is a translator. Her job is to change words from one language into another. She speaks Chinese, English and Spanish.

Most days, she works at home. In the morning, she translates writing: business letters, website pages and sometimes a book. She needs to understand not only the words, but also the meaning behind them. "Some jokes do not work in another language," she says. "Then I have to find a new joke that means the same thing."

Some days, she works with people from different countries when they meet. She sits with them and changes what they say into the other language. This is very hard work. She must listen and speak at the same time, and she cannot stop to look in a dictionary. After two hours, her head feels tired.

Wang Fang started to learn English at school when she was nine years old. She learned Spanish at university and lived in Mexico for a year. "The best way to learn a language is to live with it," she says.

Many people think that computers will do this job soon. Wang Fang uses translation apps, but she checks everything they write. "Apps are fast," she says, "but they often make mistakes with jokes and polite words. People still need people."`,
      names: ["Wang", "Fang", "Spanish", "Mexico"],
      glossed: ["translator", "translates", "translation"],
      questions: [
        [
          ["Which languages does Wang Fang speak?", "王芳会说哪些语言？"],
          ["Chinese, English and Spanish", "汉语、英语和西班牙语"],
          [
            ["Chinese and Japanese", "汉语和日语"],
            ["English and French", "英语和法语"],
          ],
          ['"She speaks Chinese, English and Spanish."', "她会说汉语、英语和西班牙语。"],
        ],
        [
          ["Why is her work hard when people meet?", "为什么人们会面时她的工作很难？"],
          ["She must listen and speak at the same time", "她必须同时听和说"],
          [
            ["The meetings are always at night", "会议总在晚上"],
            ["Nobody talks to her", "没人和她说话"],
          ],
          [
            '"She must listen and speak at the same time, and she cannot stop to look in a dictionary."',
            "她必须边听边说，而且不能停下来查词典。",
          ],
        ],
        [
          ["What does Wang Fang think about translation apps?", "王芳怎样看待翻译软件？"],
          ["They are fast but often make mistakes", "它们很快，但常出错"],
          [
            ["They are better than people", "它们比人强"],
            ["Nobody should use them", "谁都不该用它们"],
          ],
          [
            '"Apps are fast," she says, "but they often make mistakes with jokes and polite words."',
            "她说：“软件很快，但在玩笑和礼貌用语上常出错。”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-teacher-in-the-mountains",
      title: ["A Teacher in the Mountains", "山里的老师"],
      body: `After Zhou Lan finished university, all her friends looked for jobs in big cities. But Zhou Lan had a different plan. She went to teach at a small school in the mountains of Yunnan.

The school is in a village two hours by car from the nearest town. The last part of the road is very narrow, and in the rainy season it is often closed. The school has only forty students and four teachers. Zhou Lan teaches English and music.

Life is simple there. Her room is next to the school. There is no shop in the village, so every Saturday she takes a bus to the town to buy food. In winter, the classrooms are cold, and the children wear their coats in class.

At first, many children were shy, and some had never heard English before. Zhou Lan used songs and games to help them. Now they sing English songs every morning, and they love to talk to her.

Some of her students walk for an hour to get to school. Many of their parents work in faraway cities, so the children live with their grandparents.

"Some days are very hard," Zhou Lan says. "But when a child understands something new and smiles at me, I know why I am here."`,
      names: ["Zhou", "Lan", "Yunnan"],
      glossed: ["faraway"],
      questions: [
        [
          ["Where did Zhou Lan go to teach?", "周兰去哪里教书？"],
          ["A small school in the mountains of Yunnan", "云南山区的一所小学校"],
          [
            ["A big school in the city", "城里的一所大学校"],
            ["A university abroad", "国外的一所大学"],
          ],
          ['"She went to teach at a small school in the mountains of Yunnan."', "她去了云南山区的一所小学校教书。"],
        ],
        [
          ["How did Zhou Lan help the shy children learn English?", "周兰怎样帮助害羞的孩子学英语？"],
          ["She used songs and games", "她用歌曲和游戏"],
          [
            ["She gave them long tests", "她给他们做长测验"],
            ["She took them to the city", "她带他们去城里"],
          ],
          ['"Zhou Lan used songs and games to help them."', "周兰用歌曲和游戏帮助他们。"],
        ],
        [
          ["Why do many children live with their grandparents?", "为什么许多孩子和祖父母住在一起？"],
          ["Their parents work in faraway cities", "他们的父母在遥远的城市工作"],
          [
            ["Their parents are teachers", "他们的父母是老师"],
            ["Their grandparents live next to the school", "他们的祖父母住在学校旁边"],
          ],
          [
            '"Many of their parents work in faraway cities, so the children live with their grandparents."',
            "他们的许多父母在遥远的城市打工，所以孩子们和祖父母住在一起。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-life-on-the-sea",
      title: ["A Life on the Sea", "海上的生活"],
      body: `Lao Chen is a fisherman in a small town on the coast of Fujian. His father and his grandfather were fishermen too.

His day starts very early. At three in the morning, when the town is still asleep, he and two other men take his boat out to sea. They put out long nets and wait. At about eight, they pull the nets in. On a good day, the nets are full of fish, crabs and shrimps. On a bad day, there is almost nothing.

The work is hard and sometimes dangerous. The boat moves up and down on the waves, and the nets are very heavy. When a storm is coming, they must get back to the coast quickly. Lao Chen always checks the weather before he goes out.

In the afternoon, his wife sells the fish at the market. People come early, because they know the fish is very fresh.

Every year, from May to August, nobody is allowed to fish in this part of the sea. This gives young fish time to grow. During these months, Lao Chen fixes his boat and his nets.

"There are not as many fish now as when I was young," he says. "If we take too many, there will be none for our children."`,
      names: ["Lao", "Chen", "Fujian"],
      glossed: ["coast", "fishermen", "nets", "crabs", "shrimps"],
      questions: [
        [
          ["When does Lao Chen go out to sea?", "老陈什么时候出海？"],
          ["At three in the morning", "凌晨三点"],
          [
            ["At eight in the morning", "早上八点"],
            ["In the afternoon", "下午"],
          ],
          [
            '"At three in the morning, when the town is still asleep, he and two other men take his boat out to sea."',
            "凌晨三点，镇上的人还在睡觉，他和另外两个人就开船出海了。",
          ],
        ],
        [
          ["Why do people come early to buy his fish?", "人们为什么一早来买他的鱼？"],
          ["The fish is very fresh", "鱼非常新鲜"],
          [
            ["The fish is very cheap", "鱼非常便宜"],
            ["The market closes at nine", "市场九点关门"],
          ],
          ['"People come early, because they know the fish is very fresh."', "人们来得很早，因为他们知道鱼非常新鲜。"],
        ],
        [
          ["Why is nobody allowed to fish from May to August?", "为什么五月到八月不许捕鱼？"],
          ["To give young fish time to grow", "让小鱼有时间长大"],
          [
            ["The weather is too hot", "天气太热"],
            ["The boats are too old", "船太旧了"],
          ],
          [
            '"Every year, from May to August, nobody is allowed to fish in this part of the sea. This gives young fish time to grow."',
            "每年五月到八月，这片海域禁止捕鱼，好让小鱼有时间长大。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-mountain-postman",
      title: ["The Mountain Postman", "山里的邮递员"],
      body: `Every Monday morning, Mr. Yang leaves the post office in a small mountain town with a big green bag on his back. He is a postman, and he takes letters, newspapers and packages to six villages in the mountains.

There is no road to some of these villages, only a narrow path. So Mr. Yang walks. Each trip takes four days, and he walks more than one hundred kilometers. At night, he stays with families in the villages.

The path is not easy. In summer, it is hot, and there can be snakes. In the rainy season, the path is wet and slippery. In winter, it is very cold, and sometimes there is snow.

The people in the villages are always happy to see him. He brings them letters from children who work in faraway cities, medicine and newspapers. Some old people cannot read, so he reads their letters to them. Sometimes he helps them write back.

Today, many people use phones, so there are not as many letters. But people now buy things online, so Mr. Yang carries more packages than before.

Mr. Yang has done this job for twenty years. "My legs are getting old," he says. "But the people need me. When they smile, I forget I am tired."`,
      names: ["Yang"],
      glossed: ["postman", "packages", "slippery", "faraway"],
      questions: [
        [
          ["Why does Mr. Yang walk to some villages?", "杨师傅为什么步行去一些村子？"],
          ["There is no road, only a narrow path", "没有公路，只有一条小路"],
          [
            ["He does not have a car", "他没有车"],
            ["Walking is faster", "步行更快"],
          ],
          [
            '"There is no road to some of these villages, only a narrow path. So Mr. Yang walks."',
            "去其中一些村子没有公路，只有一条小路，所以杨师傅步行。",
          ],
        ],
        [
          ["How does he help old people who cannot read?", "他怎样帮助不识字的老人？"],
          ["He reads their letters to them", "他给他们读信"],
          [
            ["He teaches them at school", "他在学校教他们"],
            ["He gives them a phone", "他给他们一部手机"],
          ],
          ['"Some old people cannot read, so he reads their letters to them."', "有些老人不识字，他就把信读给他们听。"],
        ],
        [
          ["Why does he carry more packages than before?", "为什么他现在带的包裹比以前多？"],
          ["People now buy things online", "人们现在网购"],
          [
            ["People write more letters", "人们写更多的信"],
            ["The villages are bigger", "村子变大了"],
          ],
          [
            '"But people now buy things online, so Mr. Yang carries more packages than before."',
            "但现在人们网购，所以杨师傅带的包裹比以前多。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-working-at-the-bottom-of-the-world",
      title: ["Working at the Bottom of the World", "在世界尽头工作"],
      body: `Wu Jing is a scientist who studies ice. Last year, she spent fourteen months in Antarctica, the coldest place on Earth.

China has several research stations in Antarctica. Wu Jing lived at one of them with about twenty other people: scientists, doctors, cooks and engineers.

Her job was to take long pieces of ice from deep under the ground. The ice in Antarctica is very old. Some of it is hundreds of thousands of years old. Tiny bubbles of air are inside it. By studying this old air, scientists can learn about the weather of the past and understand how the earth is changing today.

Life in Antarctica is not easy. In winter, it can be colder than minus sixty degrees, and the wind is very strong. In the middle of winter, the sun does not come up for weeks. In summer, it does not go down at all.

There is no shop, no cinema and no family. Fresh fruit and vegetables come only a few times a year, by ship. So people grow some vegetables inside the station.

"The hardest part was missing my family," Wu Jing says. "But when I saw the penguins and the light in the sky, I knew I was very lucky."`,
      names: ["Wu", "Jing", "Antarctica", "Earth"],
      glossed: ["research", "engineers", "bubbles", "minus"],
      questions: [
        [
          ["How long did Wu Jing spend in Antarctica?", "吴静在南极待了多久？"],
          ["Fourteen months", "十四个月"],
          [
            ["Four months", "四个月"],
            ["Forty months", "四十个月"],
          ],
          [
            '"Last year, she spent fourteen months in Antarctica, the coldest place on Earth."',
            "去年，她在地球上最冷的地方南极待了十四个月。",
          ],
        ],
        [
          ["Why do scientists study the air in old ice?", "科学家为什么研究古老冰层里的空气？"],
          ["To learn about the weather of the past", "了解过去的气候"],
          [
            ["To make drinking water", "制造饮用水"],
            ["To find new animals", "寻找新动物"],
          ],
          [
            '"By studying this old air, scientists can learn about the weather of the past."',
            "通过研究这些古老的空气，科学家能了解过去的气候。",
          ],
        ],
        [
          ["How do people at the station get fresh vegetables?", "站里的人怎样得到新鲜蔬菜？"],
          ["They grow some inside the station", "他们在站里种一些"],
          [
            ["They buy them at a shop", "他们在商店买"],
            ["They find them in the snow", "他们在雪里找到"],
          ],
          ['"So people grow some vegetables inside the station."', "所以人们在站里种些蔬菜。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-making-cooking-videos",
      title: ["Making Cooking Videos", "做美食视频"],
      body: `Three years ago, Zhao Lei worked in an office. He was not happy. In his free time, he loved cooking food from his home town. One day, he filmed himself making noodles and put the video online. A few hundred people watched it.

He made another video, and then another. He learned to use better light and a better camera. He learned to tell a story in each video, not just show the cooking. After one year, more than a hundred thousand people were watching his videos every week.

Now, making videos is his full-time job. It is much harder than people think. To make one video of ten minutes, Zhao Lei spends about three days. First, he plans the dish and buys the food. Then he cooks it and films it many times, from different sides. After that, he spends a whole day choosing the best parts and putting them together on his computer.

Companies now pay him to show their kitchen things in his videos. But he only shows things that he really likes. "If I lie, people will stop trusting me," he says.

The best part of the job? "People write to me from all over the world," he says. "They tell me they cooked my noodles, and they were delicious."`,
      names: ["Zhao", "Lei"],
      glossed: ["filmed", "full-time", "trusting", "delicious"],
      questions: [
        [
          ["What did Zhao Lei do before he made videos?", "赵磊做视频之前做什么工作？"],
          ["He worked in an office", "他在办公室工作"],
          [
            ["He was a chef in a restaurant", "他是餐馆厨师"],
            ["He was a teacher", "他是老师"],
          ],
          ['"Three years ago, Zhao Lei worked in an office."', "三年前，赵磊在一家办公室工作。"],
        ],
        [
          ["How long does it take to make one video of ten minutes?", "做一个十分钟的视频要多久？"],
          ["About three days", "大约三天"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About one hour", "大约一小时"],
          ],
          ['"To make one video of ten minutes, Zhao Lei spends about three days."', "做一个十分钟的视频，赵磊要花大约三天。"],
        ],
        [
          ["Why does he only show things he really likes?", "他为什么只展示自己真正喜欢的东西？"],
          ["If he lies, people will stop trusting him", "如果他说谎，人们就不再信任他"],
          [
            ["The companies tell him to", "公司让他这样做"],
            ["He has no money", "他没有钱"],
          ],
          ['"If I lie, people will stop trusting me," he says.', "他说：“如果我说谎，大家就不会再信任我了。”"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-tour-guide-in-beijing",
      title: ["A Tour Guide in Beijing", "北京的导游"],
      body: `Liu Yang is a tour guide in Beijing. Every day, she takes groups of tourists to famous places like the Forbidden City, the Temple of Heaven and the Great Wall.

Her day often starts at seven o'clock. She meets her group at their hotel and checks that everyone is there. Then they get on a bus.

At the Forbidden City, she holds up a small flag so her group can find her in the crowd. She tells them stories about the emperors who lived there for almost five hundred years. She also answers lots of questions. "Some questions are very hard," she says. "Once, a child asked me how many rooms there are. I said about nine thousand. Then he asked which one was the bathroom!"

A good guide needs to know a lot of history. But that is not enough. She must also be patient, friendly and good at solving problems. People sometimes get lost, feel ill or lose their passports.

The job is tiring. She walks more than fifteen kilometers on some days, and she has to talk all day. But she loves it. "Every day I meet new people from all over the world," she says. "And I help them fall in love with my city."`,
      names: ["Liu", "Yang", "Beijing", "Forbidden", "City", "Temple", "Heaven", "Great", "Wall"],
      glossed: ["tour", "guide", "crowd", "emperors", "solving", "passports", "tiring"],
      questions: [
        [
          ["Why does Liu Yang hold up a small flag?", "刘洋为什么举着一面小旗？"],
          ["So her group can find her in the crowd", "让她的团在人群中找到她"],
          [
            ["To show which country she is from", "表明她来自哪个国家"],
            ["Because it is a festival", "因为那天是节日"],
          ],
          ['"She holds up a small flag so her group can find her in the crowd."', "她举着一面小旗，好让团员在人群中找到她。"],
        ],
        [
          ["What did a child ask her after the question about rooms?", "问完房间的问题后，一个孩子又问了什么？"],
          ["Which room was the bathroom", "哪个房间是厕所"],
          [
            ["How old the emperors were", "皇帝们多大年纪"],
            ["Where the bus was", "大巴在哪里"],
          ],
          ['"Then he asked which one was the bathroom!"', "然后他问哪一间是厕所！"],
        ],
        [
          ["Besides history, what does a good guide need?", "除了历史知识，好导游还需要什么？"],
          ["To be patient, friendly and good at solving problems", "耐心、友好、善于解决问题"],
          [
            ["A big car", "一辆大汽车"],
            ["To speak ten languages", "会说十种语言"],
          ],
          ['"She must also be patient, friendly and good at solving problems."', "她还必须有耐心、友好，并善于解决问题。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-building-a-bridge-across-the-sea",
      title: ["Building a Bridge Across the Sea", "在海上造桥"],
      body: `Lin Feng is an engineer. For eight years, he worked on one of the longest bridges across the sea in the world: the Hong Kong–Zhuhai–Macao Bridge. It opened in 2018, and it is about fifty-five kilometers long.

The bridge connects three cities in the south of China. Before it opened, the trip from Hong Kong to Zhuhai took about four hours by car. Now it takes less than one hour.

Building the bridge was very difficult. Big ships use that part of the sea, so the bridge could not block them. The answer was a tunnel. In the middle, the road goes down onto an island made by people, then under the sea for almost seven kilometers, and then up onto another island and back onto the bridge.

The engineers also had to think about typhoons, strong waves and even big ships hitting the bridge. They made it strong enough to last for one hundred and twenty years.

Lin Feng worked on the tunnel. "Everything had to be perfect," he says. "A small mistake could be a big disaster."

The best day was when the bridge opened. Lin Feng drove across it with his wife and daughter. "When I looked at the sea from the bridge," he says, "I felt very proud."`,
      names: ["Lin", "Feng", "Hong", "Kong", "Zhuhai", "Macao"],
      glossed: ["engineer", "engineers", "connects", "block", "tunnel", "typhoons", "last", "disaster"],
      questions: [
        [
          ["How long is the bridge?", "这座桥有多长？"],
          ["About fifty-five kilometers", "大约五十五公里"],
          [
            ["About five kilometers", "大约五公里"],
            ["About five hundred kilometers", "大约五百公里"],
          ],
          ['"It opened in 2018, and it is about fifty-five kilometers long."', "它于2018年通车，全长约五十五公里。"],
        ],
        [
          ["Why did the road go under the sea in the middle?", "为什么中间的路要走海底？"],
          ["So big ships could pass", "让大船能通过"],
          [
            ["Because it was cheaper", "因为更便宜"],
            ["Because the bridge was too heavy", "因为桥太重了"],
          ],
          [
            '"Big ships use that part of the sea, so the bridge could not block them. The answer was a tunnel."',
            "大船要经过那片海域，桥不能挡住它们，于是办法就是修隧道。",
          ],
        ],
        [
          ["What did Lin Feng do when the bridge opened?", "大桥通车时林峰做了什么？"],
          ["He drove across it with his family", "他和家人开车过桥"],
          [
            ["He went on holiday alone", "他独自去度假"],
            ["He started a new bridge", "他开始建另一座桥"],
          ],
          ['"Lin Feng drove across it with his wife and daughter."', "林峰和妻子、女儿一起开车过了桥。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-tea-farmer",
      title: ["A Tea Farmer", "茶农"],
      body: `Mrs. He grows tea on a hill in Fujian, in the south-east of China. Her family has grown tea here for more than a hundred years. The hill is covered with long green rows of tea plants, and on misty mornings it looks like a painting.

Tea comes from the leaves of a plant. The best tea is made from the young leaves at the very top of each plant, usually two leaves and a bud. In spring, when the new leaves grow, Mrs. He and the workers start picking very early in the morning. They pick by hand, quickly and carefully.

Then the leaves must be made into tea. This is a skill that takes many years to learn. For green tea, the leaves are heated quickly in a big hot pan to stop them from changing. For black tea, the leaves are left for some time before heating, so they turn dark. Mrs. He does much of this work by hand, at night, with her husband.

The work is hard, and the weather is always a worry. Too much rain or a late frost can damage the young leaves.

But Mrs. He loves her job. "When people drink my tea," she says, "they taste the spring on our hill."`,
      names: ["He", "Fujian"],
      glossed: ["south-east", "misty", "bud", "skill", "heated", "heating", "husband", "frost", "damage"],
      questions: [
        [
          ["Which leaves make the best tea?", "哪些叶子能做出最好的茶？"],
          ["The young leaves at the top of each plant", "每株茶树顶端的嫩叶"],
          [
            ["The old leaves at the bottom", "底部的老叶"],
            ["Leaves that fall on the ground", "落在地上的叶子"],
          ],
          ['"The best tea is made from the young leaves at the very top of each plant."', "最好的茶是用每株茶树最顶端的嫩叶做的。"],
        ],
        [
          ["How is green tea made?", "绿茶是怎样制作的？"],
          ["The leaves are heated quickly in a hot pan", "叶子在热锅里快速加热"],
          [
            ["The leaves are left until they turn dark", "叶子放到变深色"],
            ["The leaves are put in cold water", "叶子放进冷水里"],
          ],
          [
            '"For green tea, the leaves are heated quickly in a big hot pan to stop them from changing."',
            "做绿茶时，叶子在大热锅里快速加热，以阻止它们变化。",
          ],
        ],
        [
          ["What can damage the young leaves?", "什么会损害嫩叶？"],
          ["Too much rain or a late frost", "雨太多或晚霜"],
          [
            ["Too many visitors", "游客太多"],
            ["Bright sunlight", "强烈的阳光"],
          ],
          ['"Too much rain or a late frost can damage the young leaves."', "雨太多或晚霜都会损害嫩叶。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-old-hair-shop",
      title: ["The Old Hair Shop", "老理发店"],
      body: `Mr. Tang has cut hair in the same small shop on our street for forty years. His shop has one big chair, one mirror and an old radio.

He learned to cut hair from his father when he was sixteen.

A haircut in his shop costs twenty-five yuan. In the new shops in the shopping center, it costs more than one hundred. But Mr. Tang does not want to charge more. "My customers are my neighbors," he says. "Many of them are old and do not have much money."

He knows exactly how each customer likes their hair. He has cut the hair of three generations in some families: the grandfather, the father and the son. Some old customers cannot walk to the shop any more, so Mr. Tang goes to their homes on Monday mornings, when the shop is closed.

While he works, he listens. People tell him about their children, their health and their worries. "My job is part doctor, part friend," he says.

Mr. Tang is sixty-four now. His son works in an office and does not want the shop. "When I stop, maybe the shop will close," he says sadly. "But not yet. My hands are still good."`,
      names: ["Tang"],
      glossed: ["haircut", "yuan", "charge", "customers", "customer", "generations", "worries", "sadly"],
      questions: [
        [
          ["How long has Mr. Tang cut hair in the shop?", "唐师傅在这家店理发多久了？"],
          ["Forty years", "四十年"],
          [
            ["Sixteen years", "十六年"],
            ["Four years", "四年"],
          ],
          [
            '"Mr. Tang has cut hair in the same small shop on our street for forty years."',
            "唐师傅在我们街上的同一家小店理发已经四十年了。",
          ],
        ],
        [
          ["Why does Mr. Tang not want to charge more?", "唐师傅为什么不想涨价？"],
          ["His customers are neighbors, and many do not have much money", "他的顾客是邻居，很多人钱不多"],
          [
            ["Nobody comes to his shop", "没人来他的店"],
            ["His father told him not to", "他父亲不让"],
          ],
          [
            '"My customers are my neighbors," he says. "Many of them are old and do not have much money."',
            "他说：“我的顾客都是邻居，很多人年纪大了，没什么钱。”",
          ],
        ],
        [
          ["What does Mr. Tang do on Monday mornings?", "唐师傅星期一上午做什么？"],
          ["He cuts hair in the homes of old customers", "他去老顾客家里理发"],
          [
            ["He goes fishing", "他去钓鱼"],
            ["He works in an office", "他在办公室上班"],
          ],
          [
            '"Some old customers cannot walk to the shop any more, so Mr. Tang goes to their homes on Monday mornings."',
            "一些老顾客走不动了，唐师傅就在星期一上午去他们家里。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-lifeguard",
      title: ["Eyes on the Water", "救生员"],
      body: `Ben is twenty-two. Every summer, he works as a lifeguard on a busy beach in Australia. He sits in a tall chair and watches the water for hours.

"People think my job is easy," he says. "They think I just sit in the sun. But I cannot stop looking at the water for one second."

To get the job, Ben had to pass hard tests. He had to swim four hundred meters in less than nine minutes. He had to run on the sand, pull a heavy person out of the water and learn first aid.

The most important thing he learned is a surprise to many people. A person in trouble in the water usually does not shout or wave. They cannot, because they are fighting to keep their head above the water. They are often very quiet. So Ben looks for heads low in the water and people who are not moving forward.

On the beach, Ben puts up two red and yellow flags. People must swim between the flags. Outside the flags, strong currents can pull swimmers out to sea.

Last summer, Ben saved a boy of ten. "His father thanked me again and again," Ben says. "That day I knew my job really matters."`,
      names: ["Ben", "Australia"],
      glossed: ["lifeguard", "meters", "aid", "wave", "flags", "currents", "swimmers", "matters"],
      questions: [
        [
          ["How far did Ben have to swim in his test?", "本在测试中要游多远？"],
          ["Four hundred meters", "四百米"],
          [
            ["Nine meters", "九米"],
            ["Four kilometers", "四公里"],
          ],
          ['"He had to swim four hundred meters in less than nine minutes."', "他要在九分钟内游完四百米。"],
        ],
        [
          ["What does a person in trouble in the water usually do?", "在水里遇险的人通常会怎样？"],
          ["They are often very quiet", "常常很安静"],
          [
            ["They shout very loudly", "大声喊叫"],
            ["They wave both arms", "挥动双臂"],
          ],
          ['"A person in trouble in the water usually does not shout or wave."', "在水里遇险的人通常不会喊叫或挥手。"],
        ],
        [
          ["Where must people swim?", "人们必须在哪里游泳？"],
          ["Between the red and yellow flags", "在红黄旗之间"],
          [
            ["Far out at sea", "远离海岸"],
            ["Near the rocks", "在岩石附近"],
          ],
          ['"People must swim between the flags."', "人们必须在旗子之间游泳。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-baker-who-starts-at-three",
      title: ["Up Before the Sun", "比太阳起得早"],
      body: `Most people are asleep at three o'clock in the morning. But that is when Maria starts work. She is a baker in a small town in Italy.

Her day begins in the quiet, dark bakery. First she mixes flour, water, salt and yeast to make dough. Then she waits. The dough needs time to rise, often two or three hours. While it rises, she makes cakes and sweet breads.

At five o'clock, she shapes the dough into long loaves and round rolls. They go into a big hot oven. Soon the whole street smells of fresh bread.

At seven, the shop opens. The first customers are workers on their way to the office and old people who want bread for breakfast. By ten o'clock, most of the bread is gone.

Maria finishes work at about one in the afternoon. Then she has lunch and sleeps for two hours. She goes to bed at nine every night.

"It is a hard life," she says. "I work on Saturdays and Sundays too, and I cannot go out late with my friends."

So why does she do it? Maria smiles. "Because people need bread every day. When I see a child eating my bread on the way to school, I am happy."`,
      names: ["Maria", "Italy"],
      glossed: ["baker", "bakery", "flour", "yeast", "dough", "rise", "rises", "shapes", "loaves", "rolls", "oven", "customers"],
      questions: [
        [
          ["What time does Maria start work?", "玛丽亚几点开始工作？"],
          ["At three o'clock in the morning", "凌晨三点"],
          [
            ["At seven o'clock", "七点"],
            ["At one in the afternoon", "下午一点"],
          ],
          [
            '"Most people are asleep at three o\'clock in the morning. But that is when Maria starts work."',
            "凌晨三点大多数人还在睡觉，但玛丽亚就在这时开始工作。",
          ],
        ],
        [
          ["How long does the dough need to rise?", "面团需要发多久？"],
          ["Often two or three hours", "常常两三个小时"],
          [
            ["Ten minutes", "十分钟"],
            ["All day", "一整天"],
          ],
          ['"The dough needs time to rise, often two or three hours."', "面团需要时间发酵，常常要两三个小时。"],
        ],
        [
          ["Why does Maria do this hard job?", "玛丽亚为什么做这份辛苦的工作？"],
          ["People need bread every day", "人们每天都需要面包"],
          [
            ["It pays a lot of money", "赚很多钱"],
            ["She likes to sleep late", "她喜欢睡懒觉"],
          ],
          ['"Because people need bread every day."', "因为人们每天都需要面包。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-drawing-houses-before-they-exist",
      title: ["Drawing Houses That Are Not There Yet", "画还不存在的房子"],
      body: `Before anyone builds a house, a school or a bridge, somebody has to plan it. That person is often an architect.

Lin is an architect in Shanghai. She is thirty-four, and she has worked for eight years. "I design places where people live, learn and work," she says.

Her work begins with questions. Who will use the building? How many people? How much money is there? Then she visits the place. She looks at the sun, the wind, the trees and the streets around it.

Next she draws. She starts with quick pictures on paper. Then she makes careful plans on the computer. She also makes small models of the building from card and wood, so people can see it from every side.

An architect needs many skills. You need to draw well and have good ideas. But you also need math, because the building must be strong and safe. And you must listen to people and work with engineers and builders.

To become an architect, Lin studied for five years at university. Then she worked for two more years before she got her license.

Her favorite project was a small school in a village. "When I saw the children run into the classrooms for the first time," she says, "I almost cried."`,
      names: ["Lin", "Shanghai"],
      glossed: ["architect", "design", "quick", "models", "card", "skills", "engineers", "builders", "license", "project"],
      questions: [
        [
          ["Where does Lin work?", "林在哪里工作？"],
          ["In Shanghai", "在上海"],
          [
            ["In a village", "在一个村子"],
            ["In Beijing", "在北京"],
          ],
          ['"Lin is an architect in Shanghai."', "林是上海的一名建筑师。"],
        ],
        [
          ["Why does an architect need maths?", "建筑师为什么需要数学？"],
          ["The building must be strong and safe", "建筑必须坚固安全"],
          [
            ["To count the money", "为了数钱"],
            ["To draw pictures", "为了画画"],
          ],
          ['"But you also need math, because the building must be strong and safe."', "但你还需要数学，因为建筑必须坚固安全。"],
        ],
        [
          ["What was Lin's favorite project?", "林最喜欢的项目是什么？"],
          ["A small school in a village", "村里的一所小学校"],
          [
            ["A tall office in the city", "城里的一栋高楼"],
            ["A bridge over a river", "河上的一座桥"],
          ],
          ['"Her favorite project was a small school in a village."', "她最喜欢的项目是村里的一所小学校。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-news-reporter",
      title: ["Is It True?", "这是真的吗？"],
      body: `Tom works as a news reporter for a newspaper and its website in London. Every day, he writes stories about what is happening in the city.

His day often begins with a phone call or a message. Maybe there was a fire, a new law or a problem at a hospital. Tom goes to the place and talks to people. He asks questions, takes notes and records what people say.

The most important part of his job is checking facts. "Anyone can write something on the internet," Tom says. "But a reporter must be sure it is true." Before he writes a story, he tries to find at least two people who can tell him the same thing. He also checks numbers, names and dates very carefully.

Then he writes the story quickly. News must be fresh. Sometimes he has only one hour before his editor needs it. The editor reads it, asks questions and sometimes makes him change it.

The job is not always easy. Sometimes people do not want to talk. And news does not stop at five o'clock, so he often works late.

But Tom loves it. "People have a right to know what is happening," he says. "My job is to tell them the truth."`,
      names: ["Tom", "London"],
      glossed: ["reporter", "website", "law", "notes", "records", "checking", "facts", "editor", "truth", "internet"],
      questions: [
        [
          ["What is the most important part of the job of Tom?", "汤姆工作中最重要的部分是什么？"],
          ["Checking facts", "核实事实"],
          [
            ["Taking photos", "拍照"],
            ["Answering phone calls", "接电话"],
          ],
          ['"The most important part of his job is checking facts."', "他工作中最重要的部分是核实事实。"],
        ],
        [
          ["How many people does Tom try to find before he writes a story?", "写报道前汤姆会尽量找几个人确认？"],
          ["At least two", "至少两个"],
          [
            ["Only one", "只有一个"],
            ["At least ten", "至少十个"],
          ],
          [
            '"Before he writes a story, he tries to find at least two people who can tell him the same thing."',
            "在写报道之前，他会尽量找到至少两个说法一致的人。",
          ],
        ],
        [
          ["Why does Tom often work late?", "汤姆为什么经常加班？"],
          ["News does not stop at five o'clock", "新闻不会在五点钟停止"],
          [
            ["He starts work at noon", "他中午才开始工作"],
            ["His office is far away", "他的办公室很远"],
          ],
          ['"And news does not stop at five o\'clock, so he often works late."', "新闻不会在五点停下，所以他经常工作到很晚。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-keeper-of-bees",
      title: ["A Keeper of Bees", "养蜂人"],
      body: `Every morning, Mr. Li puts on a white suit, thick gloves and a hat with a net over his face. Then he walks to the edge of the forest, where he keeps fifty wooden boxes. Each box is home to more than ten thousand bees. Mr. Li is a beekeeper.

"People think I am brave," he says, laughing. "But bees are not angry animals. They only sting when they feel in danger."

Before he opens a box, he uses a little smoke. The smoke makes the bees calm. Then he lifts out the wooden frames one by one. He checks that the queen bee is healthy and laying eggs. He looks for illness and makes sure the bees have enough food.

In summer, the frames fill with honey. Mr. Li takes some of it, but he always leaves enough for the bees to eat in winter. One box can give more than twenty kilos of honey in a good year.

Honey is not the most important thing that bees do. When bees fly from flower to flower, they carry pollen. This helps plants make fruit and seeds. Without bees, we would have far fewer apples, strawberries and many other foods.

"My bees work for everyone," Mr. Li says. "I just look after them."`,
      names: ["Mr", "Li"],
      glossed: [
        "suit",
        "thick",
        "gloves",
        "net",
        "edge",
        "wooden",
        "beekeeper",
        "sting",
        "calm",
        "lifts",
        "frames",
        "queen",
        "laying",
        "illness",
        "kilos",
        "pollen",
        "fewer",
        "strawberries",
      ],
      questions: [
        [
          ["When do bees sting?", "蜜蜂什么时候蜇人？"],
          ["When they feel in danger", "感到危险时"],
          [
            ["Every morning", "每天早上"],
            ["When they are hungry", "饿的时候"],
          ],
          ['"They only sting when they feel in danger."', "它们只在感到危险时才蜇人。"],
        ],
        [
          ["What does the smoke do?", "烟有什么作用？"],
          ["It makes the bees calm", "让蜜蜂平静"],
          [
            ["It kills the bees", "杀死蜜蜂"],
            ["It makes the honey sweet", "让蜂蜜变甜"],
          ],
          ['"The smoke makes the bees calm."', "烟让蜜蜂平静下来。"],
        ],
        [
          ["Why are bees important for fruit?", "蜜蜂为什么对水果很重要？"],
          ["They carry pollen from flower to flower", "它们在花间传播花粉"],
          [
            ["They eat bad fruit", "它们吃掉坏水果"],
            ["They make fruit sweet with honey", "它们用蜂蜜让水果变甜"],
          ],
          ['"When bees fly from flower to flower, they carry pollen."', "蜜蜂从一朵花飞到另一朵花时，会带着花粉。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-guarding-the-forest",
      title: ["Guarding the Forest", "守护森林"],
      body: `Zhou Wei works as a forest ranger in a national park in the mountains of Yunnan. The park is full of tall trees, rivers and wild animals.

His working day starts early. He puts on strong boots, takes his radio and walks for hours along the paths. He looks for broken trees, fallen rocks and anything strange. He also looks for hunters.

In the dry season, his most important job is watching for fire. A small fire can become a huge one very quickly. Zhou Wei climbs a tall tower every afternoon and looks across the forest. If he sees smoke, he calls for help at once.

He also counts animals. The park has cameras on trees that take a photo when an animal walks past. Zhou Wei collects the photos every month. Last year, the cameras showed a rare cat that nobody had seen in the park for ten years. "That was a great day," he says.

Visitors come to the park too. Zhou Wei teaches them the rules: stay on the paths, take your rubbish home and never feed the animals.

"The forest cannot speak," he says. "So I speak for it."`,
      names: ["Zhou", "Wei", "Yunnan"],
      glossed: ["ranger", "national", "boots", "radio", "hunters", "season", "tower", "collects", "rare", "visitors", "rules", "rubbish"],
      questions: [
        [
          ["What is his most important job in the dry season?", "旱季他最重要的工作是什么？"],
          ["Watching for fire", "防火瞭望"],
          [
            ["Feeding the animals", "喂动物"],
            ["Building roads", "修路"],
          ],
          ['"In the dry season, his most important job is watching for fire."', "旱季时，他最重要的工作是防火瞭望。"],
        ],
        [
          ["How does Zhou Wei count the animals?", "周伟怎么统计动物？"],
          ["With cameras on trees", "用树上的相机"],
          [
            ["He catches them", "抓住它们"],
            ["Visitors tell him", "游客告诉他"],
          ],
          ['"The park has cameras on trees that take a photo when an animal walks past."', "公园在树上装了相机，动物走过时就会拍照。"],
        ],
        [
          ["What did the cameras show last year?", "去年相机拍到了什么？"],
          ["A rare cat", "一种罕见的猫科动物"],
          [
            ["A lost visitor", "一名迷路的游客"],
            ["A big fire", "一场大火"],
          ],
          [
            '"Last year, the cameras showed a rare cat that nobody had seen in the park for ten years."',
            "去年，相机拍到了一种十年没在公园里出现过的罕见猫科动物。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-safety-in-the-sky",
      title: ["Safety in the Sky", "空中的安全"],
      body: `Many people think that flight attendants just serve food and drinks on planes. Emma has been a flight attendant for six years, and she says that is only a small part of the job.

"My main job is safety," she says. "I am there to look after people if something goes wrong."

Before Emma could fly, she had weeks of hard training. She learned first aid, how to put out a fire on a plane and how to help people in the water. She also learned how to get everyone off a plane very quickly. In an emergency, all the passengers must be able to leave in ninety seconds.

Before each flight, Emma checks the safety equipment. When the passengers get on, she helps them find their seats and checks that bags are stored safely. Then she shows them what to do in an emergency.

On long flights, she works for more than twelve hours. She serves meals and helps people who feel ill.

The job has good points and bad points. Emma has visited more than forty countries. But she often works on holidays and sleeps in hotels far from home.

"Every flight is different," she says. "I never get bored."`,
      names: ["Emma"],
      glossed: [
        "flight",
        "flights",
        "attendants",
        "attendant",
        "serve",
        "serves",
        "main",
        "aid",
        "emergency",
        "passengers",
        "equipment",
        "stored",
        "safely",
        "bored",
      ],
      questions: [
        [
          ["What is the main job of Emma?", "艾玛的主要工作是什么？"],
          ["Safety", "安全"],
          [
            ["Selling food", "卖食物"],
            ["Flying the plane", "开飞机"],
          ],
          ['"My main job is safety," she says.', "她说：“我的主要工作是安全。”"],
        ],
        [
          ["How quickly must all passengers be able to leave in an emergency?", "紧急情况下所有乘客必须在多短时间内离开？"],
          ["In ninety seconds", "九十秒内"],
          [
            ["In ten minutes", "十分钟内"],
            ["In one hour", "一小时内"],
          ],
          ['"In an emergency, all the passengers must be able to leave in ninety seconds."', "紧急情况下，所有乘客必须能在九十秒内离开。"],
        ],
        [
          ["What is a bad point of the job?", "这份工作有什么不好的地方？"],
          ["She often works on holidays", "她经常在节假日工作"],
          [
            ["She never travels", "她从不旅行"],
            ["She is always bored", "她总是很无聊"],
          ],
          ['"But she often works on holidays and sleeps in hotels far from home."', "但她经常在节假日工作，住在离家很远的酒店里。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-tomorrow-will-be-sunny",
      title: ["Tomorrow Will Be Sunny", "明天晴天"],
      body: `Every evening on TV, Helen tells millions of people what the weather will be like tomorrow. Helen is a meteorologist, a weather scientist.

Her day starts early, with numbers. Weather information comes in from all over the world. Satellites take photos of clouds from space. Weather stations on land and on ships measure the temperature, the wind and the rain. Twice a day, balloons go up high into the sky with small machines that send back information.

All this information goes into huge computers. The computers use it to show what the air will probably do over the next days. But computers are not perfect. Helen and her team look at the results, compare them and decide what to say.

"A forecast for tomorrow is right most of the time," she says. "For three days, it is still very good. But after about a week, nobody can be sure."

Her job is important. Farmers need to know when to plant. When a big storm is coming, her warnings can save lives.

To do this job, Helen studied maths and science at university. "I loved clouds when I was a child," she says. "I still do."`,
      names: ["Helen"],
      glossed: [
        "meteorologist",
        "scientist",
        "information",
        "satellites",
        "stations",
        "measure",
        "temperature",
        "balloons",
        "probably",
        "perfect",
        "results",
        "compare",
        "forecast",
        "storm",
        "warnings",
        "maths",
        "science",
      ],
      questions: [
        [
          ["What is a meteorologist?", "气象学家是什么？"],
          ["A weather scientist", "研究天气的科学家"],
          [
            ["A TV star", "电视明星"],
            ["A pilot", "飞行员"],
          ],
          ['"Helen is a meteorologist, a weather scientist."', "海伦是一名气象学家，也就是研究天气的科学家。"],
        ],
        [
          ["How often do the balloons go up?", "气球多久放一次？"],
          ["Twice a day", "一天两次"],
          [
            ["Once a week", "一周一次"],
            ["Every hour", "每小时"],
          ],
          [
            '"Twice a day, balloons go up high into the sky with small machines that send back information."',
            "每天两次，气球带着小仪器升上高空，把信息传回来。",
          ],
        ],
        [
          ["How good is a forecast after about a week?", "一周后的天气预报准不准？"],
          ["Nobody can be sure", "谁也说不准"],
          [
            ["It is always right", "总是准的"],
            ["It is better than tomorrow", "比明天的更准"],
          ],
          ['"But after about a week, nobody can be sure."', "但大约一周以后，谁也说不准。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-carpenter",
      title: ["Measure Twice, Cut Once", "量两次，切一次"],
      body: `David is a carpenter. He makes and fixes things made of wood: tables, chairs, doors, stairs and kitchen cupboards. His workshop is behind his house.

He learned the job from an old carpenter when he was eighteen. For four years, he worked next to him every day. "At first, I only swept the floor and carried wood," he says. "Then slowly he let me use the tools."

The most important rule in his job is very old: measure twice, cut once. "If you cut a piece of wood too short, you cannot make it longer," David says. "So you check and check again."

Every kind of wood is different. Oak is hard and strong. Pine is soft and light. David knows them all by their color, their smell and how they feel.

He uses machines for some work, but he still does a lot by hand. He shows me a table with no metal at all. The pieces fit together so well that it does not need any.

The job can be dangerous. David wears glasses and ear protectors, and he is always careful with the saws.

"I like making things that last," he says. "This table will be here after I am gone."`,
      names: ["David"],
      glossed: [
        "carpenter",
        "cupboards",
        "workshop",
        "swept",
        "tools",
        "rule",
        "measure",
        "oak",
        "pine",
        "smell",
        "metal",
        "protectors",
        "saws",
      ],
      questions: [
        [
          ["How long did David work with the old carpenter?", "大卫跟老木匠干了多久？"],
          ["Four years", "四年"],
          [
            ["Eighteen years", "十八年"],
            ["One year", "一年"],
          ],
          ['"For four years, he worked next to him every day."', "四年来，他每天都在老木匠身边干活。"],
        ],
        [
          ["What is the most important rule in his job?", "他工作中最重要的规矩是什么？"],
          ["Measure twice, cut once", "量两次，切一次"],
          [
            ["Work fast", "干得快"],
            ["Use only machines", "只用机器"],
          ],
          ['"The most important rule in his job is very old: measure twice, cut once."', "他工作中最重要的规矩很古老：量两次，切一次。"],
        ],
        [
          ["What is special about the table he shows?", "他展示的桌子有什么特别？"],
          ["It has no metal at all", "完全没有用金属"],
          [
            ["It is made of glass", "是玻璃做的"],
            ["It is very old", "非常古老"],
          ],
          ['"He shows me a table with no metal at all."', "他给我看一张完全没用金属的桌子。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-train-driver",
      title: ["The Train Driver", "火车司机"],
      body: `Wang Lei is a train driver. He drives fast trains between two big cities. The journey is about five hundred kilometers, and the train goes at three hundred kilometers an hour.

His day often starts very early. Before every trip, he checks the train with other workers. They look at the brakes, the doors and the computer screens. Then Wang Lei sits in the cab at the front of the train. He talks to the control center on the radio. When the light is green, he starts the train.

"People think the computer drives the train," he says. "The computer helps a lot, but I must watch everything all the time. I look at the track, the signals and the weather. If there is a problem, I have to act in a second."

To become a fast train driver, Wang Lei studied for many years. First, he drove slow trains. Then he took difficult tests and practiced on a special machine that is like a real cab. He still has tests every year.

The job is not always easy. He often works at night and at weekends, and he is sometimes away from his family during holidays. But he loves it. "Every day, I take hundreds of people home safely," he says. "That makes me happy."`,
      names: ["Wang", "Lei"],
      glossed: ["brakes", "cab", "track", "signals", "safely"],
      questions: [
        [
          ["What does Wang Lei check before every trip?", "王磊每次出车前检查什么？"],
          ["The brakes, the doors and the computer screens", "刹车、车门和电脑屏幕"],
          [
            ["The tickets of the passengers", "乘客的车票"],
            ["The food on the train", "车上的食物"],
          ],
          ['"They look at the brakes, the doors and the computer screens."', "他们检查刹车、车门和电脑屏幕。"],
        ],
        [
          ["Does the computer drive the train alone?", "是电脑独自开火车吗？"],
          ["No, he must watch everything all the time", "不是，他必须时刻注意一切"],
          [
            ["Yes, he only sits and rests", "是的，他只是坐着休息"],
            ["Yes, there is no driver", "是的，没有司机"],
          ],
          ['"The computer helps a lot, but I must watch everything all the time."', "电脑帮了很多忙，但我必须时刻注意一切。"],
        ],
        [
          ["What makes Wang Lei happy?", "什么让王磊开心？"],
          ["Taking hundreds of people home safely", "每天把数百人安全送回家"],
          [
            ["Working at night", "晚上工作"],
            ["Being away from his family", "不在家人身边"],
          ],
          [
            '"Every day, I take hundreds of people home safely," he says. "That makes me happy."',
            '他说："每天我把几百人安全地送回家，这让我很开心。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-taxi-driver-who-knows-every-street",
      title: ["The Driver Who Knows Every Street", "认得每条街的司机"],
      body: `Peter drives a black taxi in London. He never uses a map on his phone at work. He knows every street in the center of the city.

To drive a black taxi in London, you must pass one of the hardest tests in the world. It is called "the Knowledge". Drivers must learn about twenty-five thousand streets, and thousands of famous places, hotels, hospitals, theaters and restaurants. They must know the quickest way between any two places, without looking at a map.

Peter studied for almost four years. Every day, he rode around London on a small motorbike in the rain and the cold. He learned the streets one by one. At night, he studied maps at the kitchen table. Many people stop before they finish.

Scientists have studied London taxi drivers. They found that one part of the brain, the part that helps us remember places, gets bigger while the drivers learn the Knowledge.

Today, many people use phones to find their way. But Peter says a phone cannot think like a driver. "I know where the traffic is bad at five o'clock. I know which street is closed for a market on Saturday," he says.

"In my taxi, the map is in my head."`,
      names: ["Peter", "London"],
      glossed: ["theaters", "quickest", "motorbike", "scientists", "traffic"],
      questions: [
        [
          ['What is "the Knowledge"?', "“伦敦知识”是什么？"],
          ["A very hard test for London taxi drivers", "伦敦出租车司机的一项很难的考试"],
          [
            ["A famous school", "一所有名的学校"],
            ["A map on a phone", "手机上的地图"],
          ],
          ['"It is called "the Knowledge"."', "它叫“伦敦知识”。"],
        ],
        [
          ["How long did Peter study?", "彼得学了多久？"],
          ["Almost four years", "将近四年"],
          [
            ["Four weeks", "四周"],
            ["Twenty-five years", "二十五年"],
          ],
          ['"Peter studied for almost four years."', "彼得学了将近四年。"],
        ],
        [
          ["What did scientists find about the drivers?", "科学家对司机们有什么发现？"],
          ["One part of their brain gets bigger", "大脑的某一部分会变大"],
          [
            ["They sleep less", "他们睡得更少"],
            ["They forget their names", "他们会忘记名字"],
          ],
          [
            '"They found that one part of the brain, the part that helps us remember places, gets bigger while the drivers learn the Knowledge."',
            "他们发现，司机们学习“伦敦知识”时，大脑中帮助我们记住地点的那部分会变大。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-game-designer",
      title: ["The Game Designer", "游戏设计师"],
      body: `Many children love playing video games, and some dream of making them. Zhang Yu is a game designer. He works for a company that makes games for phones.

"People think I play games all day," he says, laughing. "That is not true! I spend most of my time thinking, writing and talking to people."

A new game starts with an idea. Zhang Yu and his team ask questions. Who will play the game? What is the goal? What makes it fun? Then he writes a long plan called a design document. It explains the rules, the levels and the characters.

Next, artists draw the characters and the world, and programmers write the code that makes the game work. Zhang Yu checks everything. He plays early versions of the game many times. Often, something is too easy or too difficult, so the team changes it.

Before a game comes out, the company asks real players to test it. "Players always surprise us," says Zhang Yu. "They do things we never imagined." Making one game can take one or two years.

To become a game designer, he studied computer science at university. "But you also need to know about people," he says. "A good game is like a good story. It makes people feel something."`,
      names: ["Zhang", "Yu"],
      glossed: [
        "designer",
        "goal",
        "design",
        "document",
        "characters",
        "artists",
        "programmers",
        "code",
        "versions",
        "imagined",
        "science",
      ],
      questions: [
        [
          ["How does Zhang Yu spend most of his time?", "张宇大部分时间在做什么？"],
          ["Thinking, writing and talking to people", "思考、写作和与人交谈"],
          [
            ["Playing games all day", "整天玩游戏"],
            ["Drawing characters", "画角色"],
          ],
          ['"I spend most of my time thinking, writing and talking to people."', "我大部分时间在思考、写作和与人交谈。"],
        ],
        [
          ["Who writes the code?", "谁写代码？"],
          ["Programmers", "程序员"],
          [
            ["Artists", "美术师"],
            ["Players", "玩家"],
          ],
          ['"Programmers write the code that makes the game work."', "程序员编写让游戏运行的代码。"],
        ],
        [
          ["What does Zhang Yu say a good game is like?", "张宇说好游戏像什么？"],
          ["A good story", "一个好故事"],
          [
            ["A hard test", "一场难考试"],
            ["A long holiday", "一个长假"],
          ],
          ['"A good game is like a good story. It makes people feel something."', "好游戏就像一个好故事，能让人有所感受。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-pharmacist",
      title: ["More Than Selling Medicine", "不只是卖药"],
      body: `Many people think a pharmacist just gives out medicine. Sophie works in a hospital pharmacy. She says her job is about keeping people safe.

When a doctor writes a prescription, it comes to Sophie. She checks it very carefully. Is it the right medicine for the illness? Is the amount right for the age and weight of the patient? Is the patient taking other medicines? Some medicines are dangerous when you take them together. If Sophie finds a problem, she calls the doctor at once.

"Doctors are very busy," she says. "Sometimes they make small mistakes. My job is to catch them before they reach the patient."

Sophie also talks to patients. She explains how and when to take their medicine. Should they take it before or after food? Can they drive after they take it? What should they do if they forget a dose?

To become a pharmacist, Sophie studied at university for five years. She learned about the body, about illnesses and about how every medicine works. Then she worked for one more year as a trainee.

"Every day, I learn about new medicines," she says. "It never gets boring."

So the next time you collect medicine, remember that someone has checked it carefully for you.`,
      names: ["Sophie"],
      glossed: [
        "pharmacist",
        "pharmacy",
        "prescription",
        "illness",
        "amount",
        "patient",
        "patients",
        "weight",
        "medicines",
        "reach",
        "explains",
        "dose",
        "illnesses",
        "trainee",
        "boring",
        "collect",
      ],
      questions: [
        [
          ["What does Sophie check on a prescription?", "索菲在处方上检查什么？"],
          ["If the medicine and amount are right", "药和剂量是否正确"],
          [
            ["If the paper is clean", "纸是否干净"],
            ["The price", "价格"],
          ],
          ['"Is it the right medicine for the illness?"', "这是治这种病的正确的药吗？"],
        ],
        [
          ["What does Sophie do if she finds a problem?", "索菲发现问题时怎么做？"],
          ["She calls the doctor at once", "马上给医生打电话"],
          [
            ["She throws the medicine away", "把药扔掉"],
            ["She tells the patient to go home", "让病人回家"],
          ],
          ['"If Sophie finds a problem, she calls the doctor at once."', "如果索菲发现问题，她会马上给医生打电话。"],
        ],
        [
          ["How long did Sophie study at university?", "索菲在大学学了多久？"],
          ["Five years", "五年"],
          [
            ["One year", "一年"],
            ["Ten years", "十年"],
          ],
          ['"To become a pharmacist, Sophie studied at university for five years."', "为了成为药剂师，索菲在大学学了五年。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-sign-language-interpreter",
      title: ["Talking with Hands", "用手说话"],
      body: `Chen Jing has an unusual job. She is a sign language interpreter. She helps deaf people and hearing people understand each other.

Deaf people cannot hear, or they can hear very little. Many of them use sign language. In sign language, people talk with their hands, faces and bodies. It is a real language, with its own grammar. Different countries have different sign languages. Chinese Sign Language is different from American Sign Language, for example.

The parents of Chen Jing are both deaf, so she learned sign language at home when she was a baby. "Sign language was my first language," she says. "I learned to speak Chinese at school."

Now she works in many places. In hospitals, she helps deaf patients talk to doctors. In courts, she helps deaf people understand what is happening. Sometimes she works on television. You can see her in a small box in the corner of the screen during the news.

"The job is hard," she says. "I have to listen and sign at the same time, and I must not make mistakes. After an hour, my brain is very tired."

Chen Jing thinks more people should learn some sign language. "Even saying 'hello' and 'thank you' in sign language can make a deaf person feel welcome."`,
      names: ["Chen", "Jing", "Chinese", "Sign", "Language", "American"],
      glossed: ["unusual", "sign", "interpreter", "deaf", "hearing", "grammar", "courts"],
      questions: [
        [
          ["What does Chen Jing do?", "陈静做什么工作？"],
          ["She is a sign language interpreter", "她是手语翻译"],
          [
            ["She is a doctor", "她是医生"],
            ["She is a news reporter", "她是新闻记者"],
          ],
          ['"She is a sign language interpreter."', "她是手语翻译。"],
        ],
        [
          ["How did Chen Jing learn sign language?", "陈静是怎样学会手语的？"],
          ["At home, from her deaf parents", "在家里跟聋人父母学的"],
          [
            ["At university", "在大学"],
            ["On television", "在电视上"],
          ],
          [
            '"The parents of Chen Jing are both deaf, so she learned sign language at home when she was a baby."',
            "陈静的父母都是聋人，所以她小时候就在家里学会了手语。",
          ],
        ],
        [
          ["What does Chen Jing think more people should do?", "陈静认为更多人应该做什么？"],
          ["Learn some sign language", "学一些手语"],
          [
            ["Watch more television", "多看电视"],
            ["Talk more loudly", "说话更大声"],
          ],
          ['"Chen Jing thinks more people should learn some sign language."', "陈静认为更多人应该学一些手语。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-cleaning-windows-high-in-the-sky",
      title: ["Cleaning Windows High in the Sky", "高空擦窗"],
      body: `Most people clean their windows with a cloth and a bucket of water. But Leo cleans windows three hundred meters above the ground. He is a window cleaner on tall towers in the city.

Leo works on a small platform that hangs from the roof on strong steel ropes. A machine moves it slowly up and down the side of the tower. Sometimes he hangs on ropes alone, in a seat like a swing. He always wears a safety belt, and he checks every rope twice before he starts.

"People ask me if I am scared," he says. "I was scared on my first day. Now I just think about the glass in front of me."

The job is not only about height. The weather is very important. If the wind is too strong, Leo cannot work. Rain stops work too. In summer, the sun on the glass is very hot.

Cleaning a tall tower takes a long time. The tallest tower in the world, in Dubai, has more than twenty thousand windows. A team of cleaners needs about three months to clean all of them. When they finish, it is time to start again!

Leo loves his job. "I have the best view in the city," he says.`,
      names: ["Leo", "Dubai"],
      glossed: [
        "cloth",
        "bucket",
        "meters",
        "towers",
        "tower",
        "platform",
        "steel",
        "ropes",
        "rope",
        "swing",
        "belt",
        "scared",
        "glass",
        "height",
        "tallest",
        "cleaners",
        "view",
      ],
      questions: [
        [
          ["Where does Leo work?", "利奥在哪里工作？"],
          ["On the outside of tall towers", "在高楼外面"],
          [
            ["In a kitchen", "在厨房里"],
            ["On a ship", "在船上"],
          ],
          ['"He is a window cleaner on tall towers in the city."', "他是城里高楼的擦窗工。"],
        ],
        [
          ["What stops Leo from working?", "什么会让利奥停工？"],
          ["Strong wind or rain", "大风或下雨"],
          [
            ["Hot sun", "大太阳"],
            ["Cold mornings", "寒冷的早晨"],
          ],
          ['"If the wind is too strong, Leo cannot work."', "如果风太大，利奥就不能工作。"],
        ],
        [
          ["How long does it take to clean all the windows of the tallest tower?", "清洁最高楼的所有窗户要多久？"],
          ["About three months", "大约三个月"],
          [
            ["About three days", "大约三天"],
            ["About three years", "大约三年"],
          ],
          ['"A team of cleaners needs about three months to clean all of them."', "一个清洁队大约需要三个月才能把它们全部擦完。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-island-doctor",
      title: ["The Island Doctor", "海岛医生"],
      body: `Dr Lin is the only doctor on a small island in the East China Sea. About two thousand people live on the island. Most of them are fishermen and their families. The nearest hospital is two hours away by boat.

Every morning, Dr Lin opens her small clinic at eight o'clock. People come with colds, coughs, cuts and back pain. She also checks babies and visits old people at home. "I know everyone on the island," she says. "I know their families and their history. That helps me a lot."

It is not easy to be the only doctor. She cannot ask a colleague for help when she is not sure. So she often talks to doctors in the city hospital on a video call. They look at photos and test results together.

The hardest days are when there is an emergency, such as a heart attack or a bad accident. In good weather, a fast boat can take the patient to the hospital. But when there is a storm, boats cannot go out. Then Dr Lin must look after the patient alone until the storm ends. Sometimes a helicopter comes.

Dr Lin grew up on the island. "When I was a child, we had no doctor here," she says. "I wanted to change that."`,
      names: ["Dr", "Lin", "East", "China", "Sea"],
      glossed: ["colds", "fishermen", "clinic", "coughs", "colleague", "emergency", "attack", "helicopter"],
      questions: [
        [
          ["How far is the nearest hospital?", "最近的医院有多远？"],
          ["Two hours away by boat", "坐船两个小时"],
          [
            ["Ten minutes on foot", "走路十分钟"],
            ["On the island", "就在岛上"],
          ],
          ['"The nearest hospital is two hours away by boat."', "最近的医院坐船要两个小时。"],
        ],
        [
          ["How does Dr Lin get help when she is not sure?", "林医生拿不准时怎样寻求帮助？"],
          ["She talks to city doctors on a video call", "她通过视频电话和城里的医生交流"],
          [
            ["She asks the fishermen", "她问渔民"],
            ["She reads old books only", "她只看旧书"],
          ],
          ['"She often talks to doctors in the city hospital on a video call."', "她常通过视频电话和城里医院的医生交流。"],
        ],
        [
          ["Why did Dr Lin become the island doctor?", "林医生为什么成为海岛医生？"],
          ["There was no doctor when she was a child", "她小时候岛上没有医生"],
          [
            ["She wanted to go fishing", "她想去钓鱼"],
            ["The city was too noisy", "城市太吵"],
          ],
          [
            '"When I was a child, we had no doctor here," she says. "I wanted to change that."',
            '她说："我小时候这里没有医生，我想改变这一点。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-dog-trainer",
      title: ["The Dog Trainer", "训狗师"],
      body: `Liu Yang is a dog trainer. She teaches dogs to behave well, and she also teaches their owners.

"Most people think I train dogs," she says. "But really, I train people. Dogs learn quickly. People are slower!"

Many owners come to her because their dogs have problems. Some dogs pull hard on the lead during walks. Some bark all day or jump on visitors. Some are afraid of other dogs. Liu Yang watches the dog and the owner together. Often, the owner is doing something wrong without knowing it.

She uses rewards, not punishment. When a dog does something good, it gets a small treat or a kind word. "Dogs want to please us," she says. "If we show them clearly what we want, they will do it."

She also trains special dogs. Some of them help blind people cross roads. Others visit hospitals to make sick children happy. Training these dogs can take two years.

To become a dog trainer, Liu Yang studied animal behavior and worked with an experienced trainer for three years. She has two dogs of her own, called Mango and Tofu.

"The best part of my job," she says, "is when a family that was having a hard time with their dog finally feels happy together."`,
      names: ["Liu", "Yang", "Mango", "Tofu"],
      glossed: [
        "visitors",
        "trainer",
        "behave",
        "owners",
        "lead",
        "bark",
        "rewards",
        "punishment",
        "treat",
        "please",
        "blind",
        "behavior",
        "experienced",
      ],
      questions: [
        [
          ["Who does Liu Yang say she really trains?", "刘洋说她其实在训练谁？"],
          ["People", "人"],
          [
            ["Cats", "猫"],
            ["Horses", "马"],
          ],
          ['"But really, I train people."', "但其实，我在训练人。"],
        ],
        [
          ["What does she use to train dogs?", "她用什么训练狗？"],
          ["Rewards, not punishment", "奖励而不是惩罚"],
          [
            ["Loud shouting", "大声喊叫"],
            ["Long walks only", "只靠长距离散步"],
          ],
          ['"She uses rewards, not punishment."', "她用奖励，而不是惩罚。"],
        ],
        [
          ["What is the best part of her job?", "她工作中最好的部分是什么？"],
          ["When a family feels happy with their dog", "一家人和狗快乐相处的时候"],
          [
            ["When she gets a new dog", "她得到一只新狗时"],
            ["When the dogs bark", "狗叫的时候"],
          ],
          [
            '"When a family that was having a hard time with their dog finally feels happy together."',
            "一个和狗相处困难的家庭终于其乐融融的时候。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-voice-in-the-tower",
      title: ["The Voice in the Tower", "塔台里的声音"],
      body: `At a big airport, a plane takes off or lands every minute or two. Who makes sure they do not hit each other? Air traffic controllers do. Maria is one of them.

Maria works in the tall control tower at the airport. From the top, she can see the runways. She also has screens that show every plane in the sky near the airport.

Pilots cannot see all the other planes around them. So they listen to Maria. She tells them when to take off, when to land, which way to fly and how high to go. She speaks clearly and quickly. Pilots answer and repeat her words, so everyone is sure.

All over the world, pilots and controllers use English, even when they are not English speakers. This means a pilot from Brazil and a controller in Japan can understand each other.

The job needs a calm mind. In bad weather, many planes may need to land at the same time. Maria must make quick decisions and keep everyone safe.

Because the job is so stressful, controllers take regular breaks. They also train for many hours in a computer room that looks like a real tower.

"When the last plane lands safely," Maria says, "I feel very proud."`,
      names: ["Maria", "English", "Brazil", "Japan"],
      glossed: [
        "traffic",
        "controllers",
        "controller",
        "tower",
        "runways",
        "screens",
        "pilots",
        "clearly",
        "repeat",
        "speakers",
        "calm",
        "decisions",
        "stressful",
        "regular",
        "breaks",
        "safely",
        "proud",
      ],
      questions: [
        [
          ["What can Maria see from the tower?", "玛丽亚从塔台上能看到什么？"],
          ["The runways", "跑道"],
          [
            ["The whole city", "整个城市"],
            ["The sea", "大海"],
          ],
          ['"From the top, she can see the runways."', "从塔顶，她能看到跑道。"],
        ],
        [
          ["Why do pilots repeat the words of Maria?", "飞行员为什么要重复玛丽亚的话？"],
          ["So everyone is sure", "让大家都确定无误"],
          [
            ["Because they like her voice", "因为他们喜欢她的声音"],
            ["Because they forget fast", "因为他们忘得快"],
          ],
          ['"Pilots answer and repeat her words, so everyone is sure."', "飞行员回答并重复她的话，这样大家都能确定。"],
        ],
        [
          ["What language do pilots and controllers use?", "飞行员和管制员用什么语言？"],
          ["English", "英语"],
          [
            ["The language of each country", "各国自己的语言"],
            ["Japanese", "日语"],
          ],
          [
            '"All over the world, pilots and controllers use English, even when they are not English speakers."',
            "全世界的飞行员和管制员都用英语，即使他们的母语不是英语。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-doctor-for-old-paintings",
      title: ["A Doctor for Old Paintings", "古画医生"],
      body: `Elena works in a big art museum, but she does not sell tickets or guide visitors. She is a conservator. Her job is to look after old paintings and repair them.

Paintings get old, just like people. After hundreds of years, the colors become dark and yellow because of dirt and old varnish. Varnish is a clear layer that painters put on top of their work. Paint can crack. Sometimes small pieces fall off.

Before Elena touches a painting, she studies it carefully. She uses a microscope, and she takes pictures with special lights. These pictures can show things under the paint, like the first drawing of the artist.

Then she starts to clean. She uses tiny cotton swabs and special liquids. She cleans a space as small as a coin, very slowly. It can take months to clean one large painting. When the dirt comes off, bright colors appear. "It is like opening a window," she says.

If paint is missing, she fills the space. But there is an important rule: everything she adds must be easy to remove in the future. She never paints over the work of the artist.

"I am not an artist," Elena says. "My job is to help the artist speak again."`,
      names: ["Elena"],
      glossed: [
        "paintings",
        "dirt",
        "museum",
        "guide",
        "visitors",
        "conservator",
        "repair",
        "varnish",
        "layer",
        "painters",
        "crack",
        "microscope",
        "artist",
        "cotton",
        "swabs",
        "liquids",
        "space",
        "appear",
        "rule",
        "remove",
      ],
      questions: [
        [
          ["What is the job of Elena?", "埃琳娜的工作是什么？"],
          ["She looks after and repairs old paintings", "保护和修复古画"],
          [
            ["She sells tickets", "卖票"],
            ["She paints new pictures", "画新画"],
          ],
          ['"Her job is to look after old paintings and repair them."', "她的工作是保护和修复古画。"],
        ],
        [
          ["How long can it take to clean one large painting?", "清洁一幅大画要多久？"],
          ["Months", "几个月"],
          [
            ["One hour", "一个小时"],
            ["One day", "一天"],
          ],
          ['"It can take months to clean one large painting."', "清洁一幅大画可能要几个月。"],
        ],
        [
          ["What is the important rule?", "重要的规则是什么？"],
          ["Everything she adds must be easy to remove", "她加上去的东西都必须容易去掉"],
          [
            ["She must work very fast", "她必须做得很快"],
            ["She must use new colors", "她必须用新颜色"],
          ],
          [
            '"But there is an important rule: everything she adds must be easy to remove in the future."',
            "但有一条重要的规则：她加上去的一切将来都必须容易去掉。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-tailor-on-the-corner",
      title: ["The Tailor on the Corner", "街角的裁缝"],
      body: `In a small shop on the corner of our street, there is a woman with a measuring tape around her neck. Her name is Mrs. Chen, and she is a tailor. She makes and fixes clothes.

Most people buy clothes in big shops today. But Mrs. Chen is always busy. "Clothes from shops are made for an average body," she says. "But nobody has an average body. Everyone is a little different."

Her most common job is to make clothes fit. She makes trousers shorter, and she makes dresses smaller at the waist. She also fixes broken zips, sews on buttons and repairs holes.

Sometimes, people ask her to make something new, like a wedding dress or a suit. First, she takes many measurements: the neck, the shoulders, the arms, the waist and much more. Then she draws a pattern on paper and cuts the cloth. The customer comes back two or three times to try it on. A suit can take her forty hours.

Mrs. Chen learned the job from her mother when she was fifteen. She has worked in the shop for thirty years.

"A good shirt can last for ten years if you fix it," she says. "Throwing clothes away is a waste."`,
      names: ["Mrs", "Chen"],
      glossed: [
        "tailor",
        "measuring",
        "tape",
        "average",
        "fit",
        "trousers",
        "waist",
        "zips",
        "sews",
        "buttons",
        "repairs",
        "wedding",
        "suit",
        "measurements",
        "shoulders",
        "pattern",
        "cloth",
        "customer",
        "waste",
      ],
      questions: [
        [
          ["Why is Mrs. Chen always busy?", "陈太太为什么总是很忙？"],
          ["Shop clothes do not fit everyone", "商店的衣服并不适合每个人"],
          [
            ["Her shop is very big", "她的店很大"],
            ["She sells cheap clothes", "她卖便宜衣服"],
          ],
          ['"Clothes from shops are made for an average body,"', "商店的衣服是按普通身材做的。"],
        ],
        [
          ["How long can a suit take her?", "做一套西装要多久？"],
          ["Forty hours", "四十个小时"],
          [
            ["Four hours", "四个小时"],
            ["Fourteen days", "十四天"],
          ],
          ['"A suit can take her forty hours."', "一套西装要花她四十个小时。"],
        ],
        [
          ["Who taught Mrs. Chen the job?", "谁教陈太太这门手艺？"],
          ["Her mother", "她的妈妈"],
          [
            ["A teacher at school", "学校的老师"],
            ["Her husband", "她的丈夫"],
          ],
          ['"Mrs. Chen learned the job from her mother when she was fifteen."', "陈太太十五岁时跟她妈妈学了这门手艺。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-volcano-scientist",
      title: ["The Volcano Scientist", "火山科学家"],
      body: `Dr Sofia Ramos has one of the most exciting jobs in the world. She is a volcanologist, a scientist who studies volcanoes. She works in Chile, a country in South America with almost one hundred active volcanoes.

Her main job is to watch volcanoes and warn people before they erupt. "We cannot stop a volcano," she says. "But if we know an eruption is coming, people can leave in time."

How does she know? Volcanoes usually give signs before they erupt. The ground may shake with many small earthquakes. The mountain may get a little bigger, as hot rock moves up inside it. The volcano may also send out more gas. Dr Ramos and her team put special instruments on the volcanoes to measure these things. The instruments send information to their office all day and all night.

Sometimes she must climb the volcanoes herself. She wears a helmet, thick boots and sometimes a gas mask. Near the top, the ground can be very hot, and the air smells of bad eggs.

"The job can be dangerous," she says, "but I love it. Volcanoes are the Earth talking to us. I want to understand what it is saying."

When she was a child, she saw a volcano erupt from her window. She never forgot it.`,
      names: ["Dr", "Sofia", "Ramos", "Chile", "South", "America", "Earth"],
      glossed: [
        "volcano",
        "volcanoes",
        "volcanologist",
        "active",
        "erupt",
        "eruption",
        "earthquakes",
        "gas",
        "instruments",
        "measure",
        "helmet",
        "boots",
        "mask",
      ],
      questions: [
        [
          ["What is Dr Ramos's main job?", "拉莫斯博士的主要工作是什么？"],
          ["To watch volcanoes and warn people before they erupt", "监测火山，在喷发前提醒人们"],
          [
            ["To stop volcanoes", "阻止火山喷发"],
            ["To teach children", "教孩子"],
          ],
          ['"Her main job is to watch volcanoes and warn people before they erupt."', "她的主要工作是监测火山，在喷发前提醒人们。"],
        ],
        [
          ["What is one sign that a volcano may erupt?", "火山可能喷发的一个迹象是什么？"],
          ["Many small earthquakes", "许多小地震"],
          [
            ["More rain", "雨更多"],
            ["More birds", "鸟更多"],
          ],
          ['"The ground may shake with many small earthquakes."', "地面可能因许多小地震而晃动。"],
        ],
        [
          ["Why did she become a volcanologist?", "她为什么成为火山学家？"],
          ["She saw a volcano erupt as a child", "她小时候看到过火山喷发"],
          [
            ["Her father told her to", "她父亲让她做"],
            ["She wanted to be rich", "她想发财"],
          ],
          [
            '"When she was a child, she saw a volcano erupt from her window. She never forgot it."',
            "她小时候从窗口看到过火山喷发，一直没有忘记。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-last-lighthouse-keeper",
      title: ["The Last Lighthouse Keeper", "最后的灯塔看守人"],
      body: `For hundreds of years, lighthouses have helped ships at night. They stand on rocks and coasts, and their bright lights tell sailors, "Danger! Rocks here!" Each lighthouse has its own pattern of flashes, so sailors know exactly where they are.

In the past, every lighthouse needed a keeper. Old Tom was one of them. For twenty-five years, he lived in a small lighthouse on an island, far from any town.

His most important job was to keep the light working all night, every night. Before electricity, the light came from an oil lamp. Tom had to carry oil up more than one hundred steps, clean the big glass lenses and cut the wick. If the light went out, a ship could hit the rocks.

When fog came, he also used a loud horn. Sometimes, ships still got into trouble. Then Tom called for help on the radio.

Life was lonely. A boat brought food once a week, but in storms it could not come. Tom read many books, and he grew vegetables in a small garden.

Today, almost all lighthouses work by themselves, with computers. The keepers are gone. But Tom says, "I miss the sea, and I miss the light."`,
      names: ["Tom"],
      glossed: [
        "lighthouse",
        "lighthouses",
        "coasts",
        "sailors",
        "pattern",
        "flashes",
        "exactly",
        "keeper",
        "keepers",
        "island",
        "electricity",
        "lamp",
        "lenses",
        "wick",
        "fog",
        "horn",
        "trouble",
        "radio",
        "lonely",
        "storms",
      ],
      questions: [
        [
          ["Why does each lighthouse have its own pattern of flashes?", "为什么每座灯塔都有自己的闪光方式？"],
          ["So sailors know exactly where they are", "让水手确切知道自己在哪"],
          [
            ["To look beautiful", "为了好看"],
            ["To save oil", "为了省油"],
          ],
          [
            '"Each lighthouse has its own pattern of flashes, so sailors know exactly where they are."',
            "每座灯塔都有自己的闪光方式，这样水手就能确切知道自己在哪。",
          ],
        ],
        [
          ["What did Tom do when fog came?", "起雾时汤姆做什么？"],
          ["He used a loud horn", "拉响响亮的号角"],
          [
            ["He went to sleep", "去睡觉"],
            ["He took a boat to town", "坐船进城"],
          ],
          ['"When fog came, he also used a loud horn."', "起雾时，他还会拉响响亮的号角。"],
        ],
        [
          ["How do lighthouses work today?", "灯塔现在怎样工作？"],
          ["By themselves, with computers", "用电脑自动工作"],
          [
            ["With many keepers", "靠很多看守人"],
            ["With oil lamps", "用油灯"],
          ],
          ['"Today, almost all lighthouses work by themselves, with computers."', "今天，几乎所有的灯塔都靠电脑自动工作。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-plumber",
      title: ["The Plumber", "水管工"],
      body: `When water comes out of a pipe where it should not, or the toilet will not flush, people call Mr Zhao. He is a plumber.

A plumber works with water pipes. Mr Zhao puts in new pipes, sinks, showers and toilets in new homes. But most of his work is fixing things. "Water always finds a way out," he says. "A very small hole can make a very big problem."

Every morning, he checks his phone for messages. Then he loads his van with tools: wrenches of different sizes, a saw for pipes, tape, a torch and many small parts. One day he may be under a kitchen sink. The next day he may be in a basement full of water.

The hardest part of the job is emergencies. "Once, at two o'clock in the morning, a pipe broke in an old building," he says. "Water was coming down through three floors! The first thing to do is always to turn off the main water."

He also gives advice. "Every family should know where their main water switch is," he says. "And never put oil down the kitchen sink. It gets hard in the pipes."

His son is learning the job now. "People will always need water," says Mr Zhao. "So they will always need plumbers."`,
      names: ["Mr", "Zhao"],
      glossed: [
        "plumber",
        "plumbers",
        "pipe",
        "pipes",
        "toilet",
        "toilets",
        "flush",
        "sinks",
        "sink",
        "showers",
        "loads",
        "van",
        "wrenches",
        "saw",
        "tape",
        "torch",
        "basement",
        "emergencies",
        "advice",
        "switch",
      ],
      questions: [
        [
          ["What is most of Mr Zhao's work?", "赵师傅的大部分工作是什么？"],
          ["Fixing things", "修理东西"],
          [
            ["Selling toilets", "卖马桶"],
            ["Building houses", "盖房子"],
          ],
          ['"But most of his work is fixing things."', "但他的大部分工作是修理东西。"],
        ],
        [
          ["What is the first thing to do when a pipe breaks?", "水管破裂时首先要做什么？"],
          ["Turn off the main water", "关掉总水阀"],
          [
            ["Call the police", "报警"],
            ["Open the windows", "打开窗户"],
          ],
          ['"The first thing to do is always to turn off the main water."', "首先总是要关掉总水阀。"],
        ],
        [
          ["Why should you never put oil down the kitchen sink?", "为什么不能把油倒进厨房水槽？"],
          ["It gets hard in the pipes", "它会在管子里变硬"],
          [
            ["It smells bad", "它很难闻"],
            ["It is too expensive", "太贵了"],
          ],
          ['"And never put oil down the kitchen sink. It gets hard in the pipes."', "千万别把油倒进厨房水槽，它会在管子里变硬。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-a-doctor-for-trees",
      title: ["A Doctor for Trees", "树木医生"],
      body: `Some people are doctors for people, and some are doctors for animals. Kai is a doctor for trees. He is an arborist.

Trees in cities have a hard life. Their roots are under roads, cars hit them, and people cut them in the wrong way. Kai checks trees in parks and streets to see if they are healthy and safe.

He looks for many things: dead branches, holes, cracks, mushrooms at the bottom of the trunk. Mushrooms can mean that the wood inside is rotting. He also knocks on the trunk with a small hammer. A hollow sound can mean the tree is empty inside.

If a tree is ill, Kai tries to save it. He cuts off dead or dangerous branches. He gives the tree space and food. Sometimes he puts strong cables between big branches to stop them from breaking.

Much of his work is high up. He climbs trees with ropes and a harness, and he uses a small saw. He always wears a helmet. When a tree is too dangerous, his team must cut it down. Kai says that is the saddest part of his job.

"A big old tree took a hundred years to grow," he says. "We should not lose it without a good reason."`,
      names: ["Kai"],
      glossed: [
        "arborist",
        "roots",
        "branches",
        "cracks",
        "mushrooms",
        "trunk",
        "rotting",
        "knocks",
        "hammer",
        "hollow",
        "space",
        "cables",
        "ropes",
        "harness",
        "saw",
        "helmet",
        "saddest",
        "reason",
      ],
      questions: [
        [
          ["What is an arborist?", "树艺师是做什么的？"],
          ["A doctor for trees", "树木医生"],
          [
            ["A doctor for animals", "动物医生"],
            ["A painter", "画家"],
          ],
          ['"Kai is a doctor for trees."', "凯是一名树木医生。"],
        ],
        [
          ["What can mushrooms at the bottom of a tree mean?", "树底下长蘑菇可能意味着什么？"],
          ["The wood inside is rotting", "里面的木头在腐烂"],
          [
            ["The tree is very healthy", "树很健康"],
            ["It rained last night", "昨晚下了雨"],
          ],
          ['"Mushrooms can mean that the wood inside is rotting."', "蘑菇可能意味着里面的木头在腐烂。"],
        ],
        [
          ["What is the saddest part of the job of Kai?", "凯工作中最难过的部分是什么？"],
          ["Cutting down a dangerous tree", "砍倒危险的树"],
          [
            ["Climbing trees", "爬树"],
            ["Wearing a helmet", "戴头盔"],
          ],
          ['"Kai says that is the saddest part of his job."', "凯说那是他工作中最难过的部分。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-referee",
      title: ["The Person in the Middle", "场中间的人"],
      body: `In a football match, twenty-two players run after the ball. But there is one more person on the field. She does not play for either team. She is the referee.

Sara has been a football referee for ten years. Her job is to make sure that the players follow the rules. She watches for fouls, like kicking or pushing another player. When she sees one, she blows her whistle and stops the game. If a foul is serious, she shows the player a yellow card. Two yellow cards, or one red card, and the player must leave the field.

"A referee must be fit," Sara says. In one match, she runs more than ten kilometers. She trains four times a week. She also studies the rules carefully, because they change a little every year.

The hardest part is making decisions very quickly. "I have less than a second to decide," she says. "And thousands of people are watching." Players and fans often shout at her. Sometimes they are very angry.

"I must stay calm," Sara says. "I cannot make everyone happy. One team will always think I am wrong."

Why does she do it? "I love football," she says. "And without a referee, there is no game."`,
      names: ["Sara"],
      glossed: [
        "field",
        "either",
        "referee",
        "rules",
        "fouls",
        "foul",
        "blows",
        "whistle",
        "serious",
        "fit",
        "kilometers",
        "decisions",
        "calm",
      ],
      questions: [
        [
          ["What happens after two yellow cards?", "两张黄牌后会怎样？"],
          ["The player must leave the field", "球员必须离场"],
          [
            ["The team gets a point", "球队得一分"],
            ["The game ends", "比赛结束"],
          ],
          ['"Two yellow cards, or one red card, and the player must leave the field."', "两张黄牌或一张红牌，球员就必须离场。"],
        ],
        [
          ["How far does Sara run in one match?", "萨拉在一场比赛中跑多远？"],
          ["More than ten kilometers", "十多公里"],
          [
            ["About one kilometer", "大约一公里"],
            ["About fifty kilometers", "大约五十公里"],
          ],
          ['"In one match, she runs more than ten kilometers."', "在一场比赛中，她要跑十多公里。"],
        ],
        [
          ["What is the hardest part of the job?", "这份工作最难的部分是什么？"],
          ["Making decisions very quickly", "很快地做决定"],
          [
            ["Running", "跑步"],
            ["Learning to blow a whistle", "学吹哨子"],
          ],
          ['"The hardest part is making decisions very quickly."', "最难的是很快地做决定。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-optician",
      title: ["The Optician", "验光师"],
      body: `When you cannot see the board at school clearly, you may need to visit an optician. An optician tests your eyes and helps you get the right glasses.

"Many children come to me now," says Ms Li, an optician. "They spend a lot of time looking at books and screens, and their eyes find it hard to see things far away."

First, she asks some questions. "Is it hard to see the board?" Then she does some tests. In one test, you look at a chart on the wall. It has big letters at the top and smaller letters at the bottom. You read the letters until they are too small to see. In another test, you look through a big machine, and Ms Li changes the lenses one by one. She asks, "Is this one better, or this one?"

After the tests, she knows what kind of lenses you need. Then you choose your frames.

Ms Li also gives advice to protect your eyes. "Spend time outside every day. Daylight is good for your eyes. When you read or use a screen, look at something far away every twenty minutes."

"The best part of my job," she says, "is when a child puts on new glasses and says, 'Wow, I can see the leaves on the trees!'"`,
      names: ["Ms", "Li"],
      glossed: ["optician", "clearly", "glasses", "chart", "lenses", "frames", "advice", "protect", "daylight"],
      questions: [
        [
          ["Why do many children need glasses now, according to Ms Li?", "李女士认为为什么现在很多孩子需要眼镜？"],
          ["They spend a lot of time looking at books and screens", "他们花很多时间看书和屏幕"],
          [
            ["They eat too much sugar", "他们吃太多糖"],
            ["They sleep too much", "他们睡得太多"],
          ],
          [
            '"They spend a lot of time looking at books and screens, and their eyes find it hard to see things far away."',
            "他们花很多时间看书和屏幕，眼睛很难看清远处的东西。",
          ],
        ],
        [
          ["What is on the chart on the wall?", "墙上的视力表上有什么？"],
          ["Big letters at the top and smaller letters at the bottom", "上面是大字母，下面是小字母"],
          [
            ["Pictures of animals", "动物图片"],
            ["Numbers only", "只有数字"],
          ],
          ['"It has big letters at the top and smaller letters at the bottom."', "它上面是大字母，下面是小字母。"],
        ],
        [
          ["What advice does Ms Li give?", "李女士给了什么建议？"],
          ["Spend time outside every day", "每天到户外活动"],
          [
            ["Never read books", "永远不要看书"],
            ["Wear sunglasses at night", "晚上戴墨镜"],
          ],
          ['"Spend time outside every day. Daylight is good for your eyes."', "每天到户外活动，日光对眼睛有好处。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-before-the-city-wakes-up",
      title: ["Before the City Wakes Up", "城市醒来之前"],
      body: `At four o'clock in the morning, most people are asleep. But Mr. Zhao is already at work. He is a street cleaner. When the city wakes up, the streets look clean, and most people never think about why.

Mr. Zhao is responsible for two long streets near the center of the city. He starts with the pavements. He sweeps up leaves, paper, plastic bottles and cigarette ends. He empties the bins and changes the bags. On some days, a small cleaning truck sprays water on the road.

The job changes with the seasons. In autumn, there are mountains of leaves. In winter, he clears snow and puts salt on the ice so people do not fall. In summer, the heat is hard, so he drinks lots of water and rests in the shade.

The hardest part, he says, is the rubbish that people drop. "A bin is never more than fifty meters away," he says. "But some people still throw things on the ground."

Mr. Zhao has done this job for eighteen years. He is proud of it. "A clean street makes people happy, even when they do not notice it," he says.

When you see a street cleaner, say good morning. It means a lot to them.`,
      names: ["Mr", "Zhao"],
      glossed: [
        "responsible",
        "pavements",
        "sweeps",
        "plastic",
        "cigarette",
        "empties",
        "bins",
        "truck",
        "sprays",
        "seasons",
        "clears",
        "shade",
        "rubbish",
        "meters",
        "proud",
        "notice",
      ],
      questions: [
        [
          ["When does Mr. Zhao start work?", "赵先生几点开始工作？"],
          ["At four in the morning", "凌晨四点"],
          [
            ["At nine in the morning", "早上九点"],
            ["At noon", "中午"],
          ],
          ['"At four o\'clock in the morning, most people are asleep."', "凌晨四点，大多数人还在睡觉。"],
        ],
        [
          ["What does he do in winter?", "他冬天做什么？"],
          ["He clears snow and puts salt on the ice", "扫雪，在冰上撒盐"],
          [
            ["He sweeps leaves", "扫树叶"],
            ["He takes a long holiday", "休长假"],
          ],
          ['"In winter, he clears snow and puts salt on the ice so people do not fall."', "冬天，他扫雪，在冰上撒盐，这样人们就不会摔倒。"],
        ],
        [
          ["What is the hardest part of the job?", "这份工作最难的是什么？"],
          ["Rubbish that people drop", "人们乱扔的垃圾"],
          [
            ["The early mornings", "早起"],
            ["The cleaning truck", "清洁车"],
          ],
          ['"The hardest part, he says, is the rubbish that people drop."', "他说，最难的是人们乱扔的垃圾。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-museum-guard",
      title: ["The Museum Guard", "博物馆保安"],
      body: `Mr Wu works at a big history museum. He is a guard. Every day, he walks through the rooms, watches the visitors and makes sure the old treasures are safe.

"People think my job is boring," he says. "They think I just stand in the corner. But I have to watch everything."

His day starts at eight thirty, before the museum opens. He checks that all the cases are locked and the alarms are working. When the doors open at nine, the visitors come in.

He has a few important rules to keep. Visitors must not touch the objects. They must not use a flash when they take photos, because strong light can damage old paintings and cloth. And they must not eat or drink in the rooms.

"Most visitors are very good," he says. "But children sometimes forget and put their hands on the glass. I just smile and remind them."

He also helps people in other ways. He shows them the way to the toilets, finds lost children and answers questions. "Sometimes visitors ask me about a bowl or a sword, and I can tell them its story," he says proudly.

When the museum closes at five, he checks every room again before he goes home.`,
      names: ["Mr", "Wu"],
      glossed: [
        "museum",
        "guard",
        "visitors",
        "treasures",
        "boring",
        "cases",
        "locked",
        "alarms",
        "objects",
        "flash",
        "damage",
        "paintings",
        "cloth",
        "glass",
        "remind",
        "toilets",
        "sword",
        "proudly",
      ],
      questions: [
        [
          ["What does Mr Wu do before the museum opens?", "博物馆开门前吴先生做什么？"],
          ["Checks that the cases are locked and the alarms work", "检查展柜是否锁好、警报是否正常"],
          [
            ["Sells tickets", "卖票"],
            ["Cleans the floors", "擦地板"],
          ],
          ['"He checks that all the cases are locked and the alarms are working."', "他检查所有展柜是否锁好、警报是否正常。"],
        ],
        [
          ["Why must visitors not use a flash?", "为什么参观者不能用闪光灯？"],
          ["Strong light can damage old paintings and cloth", "强光会损坏古画和织物"],
          [
            ["It makes too much noise", "太吵"],
            ["It is bad for the camera", "对相机不好"],
          ],
          [
            '"They must not use a flash when they take photos, because strong light can damage old paintings and cloth."',
            "拍照时不能用闪光灯，因为强光会损坏古画和织物。",
          ],
        ],
        [
          ["What does Mr Wu do when children touch the glass?", "孩子们碰玻璃时吴先生怎么做？"],
          ["He smiles and reminds them", "他微笑着提醒他们"],
          [
            ["He shouts at them", "冲他们大喊"],
            ["He calls their parents", "给他们父母打电话"],
          ],
          ['"I just smile and remind them."', "我只是微笑着提醒他们。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-voice-on-the-radio",
      title: ["The Voice on the Radio", "电台里的声音"],
      body: `Every morning from six to nine, thousands of people in their cars, kitchens and shops hear the same friendly voice. It belongs to Anna. She presents the morning show on a local radio station.

Anna gets up at four. By five, she is at the station. She reads the news of the night, checks the weather and the traffic, and plans the show with her producer.

On the air, Anna plays music, reads the news and talks to guests. Some guests come to the studio. Others talk on the phone. Listeners also call in, or send messages, about traffic jams, lost dogs or happy birthdays. Anna reads many of them on the air.

The job looks easy, but it is not. Anna must watch the clock all the time. The news starts at exactly the right second. She must speak clearly and never stop for long, because silence on the radio sounds very strange. And if something goes wrong, she must stay calm, because thousands of people are listening.

"The best part," Anna says, "is that I feel I am a friend to many people. Some listeners are old and live alone. They tell me that my voice is the first one they hear every day."

After the show, Anna plans tomorrow.`,
      names: ["Anna"],
      glossed: [
        "belongs",
        "presents",
        "local",
        "radio",
        "station",
        "traffic",
        "producer",
        "air",
        "guests",
        "studio",
        "listeners",
        "jams",
        "exactly",
        "clearly",
        "silence",
        "calm",
      ],
      questions: [
        [
          ["When is the show of Anna?", "安娜的节目在什么时间？"],
          ["From six to nine in the morning", "早上六点到九点"],
          [
            ["From six to nine in the evening", "晚上六点到九点"],
            ["At midnight", "午夜"],
          ],
          [
            '"Every morning from six to nine, thousands of people in their cars, kitchens and shops hear the same friendly voice."',
            "每天早上六点到九点，成千上万的人在车里、厨房里和店里听到同一个友好的声音。",
          ],
        ],
        [
          ["Why must Anna never stop for long?", "安娜为什么不能停太久？"],
          ["Silence on the radio sounds strange", "电台里没声音听起来很奇怪"],
          [
            ["She will lose her job", "她会丢掉工作"],
            ["The music will stop", "音乐会停"],
          ],
          [
            '"She must speak clearly and never stop for long, because silence on the radio sounds very strange."',
            "她必须说得清楚，不能停太久，因为电台里没声音听起来很奇怪。",
          ],
        ],
        [
          ["What is the best part of the job for Anna?", "对安娜来说，这份工作最好的部分是什么？"],
          ["She feels like a friend to many people", "她觉得自己是很多人的朋友"],
          [
            ["She meets famous singers", "她见到著名歌手"],
            ["She can sleep late", "她可以睡懒觉"],
          ],
          [
            '"The best part," Anna says, "is that I feel I am a friend to many people."',
            "安娜说：“最好的部分是，我觉得自己是很多人的朋友。”",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-the-shoe-doctor",
      title: ["The Shoe Doctor", "鞋医生"],
      body: `In a tiny shop near the market, Mr. Rossi sits at a workbench covered with tools, leather and glue. The air smells of polish. Mr. Rossi is a cobbler. He repairs shoes.

His most common job is new heels. Heels wear down fast, especially on shoes for women. He takes off the old heel and puts on a new one in a few minutes. He also changes soles, sews up torn leather and stretches shoes that are too tight. He can fix bags, belts and suitcases too.

"People throw away shoes too quickly," he says. "A good pair of leather shoes can last twenty years if you look after them."

Mr. Rossi learned the job from his father, who learned it from his grandfather. The family has repaired shoes in this town for almost a hundred years.

Today, there are not many cobblers. Many shoes are cheap, and people buy new ones instead of repairing them. But Mr. Rossi says business is getting better. More young people want to save money and waste less.

His advice? Clean your shoes often and polish leather shoes. Do not wear the same pair every day. Let them rest. And when the heels start to wear down, bring them in early.`,
      names: ["Mr", "Rossi"],
      glossed: [
        "workbench",
        "tools",
        "leather",
        "glue",
        "smells",
        "polish",
        "cobbler",
        "repairs",
        "heels",
        "especially",
        "heel",
        "soles",
        "sews",
        "torn",
        "stretches",
        "tight",
        "belts",
        "suitcases",
        "pair",
        "cobblers",
        "repairing",
        "business",
        "waste",
        "advice",
      ],
      questions: [
        [
          ["What is the most common job of Mr. Rossi?", "罗西先生最常做的活是什么？"],
          ["New heels", "换新鞋跟"],
          [
            ["New shoes", "做新鞋"],
            ["Washing shoes", "洗鞋"],
          ],
          ['"His most common job is new heels."', "他最常做的活是换新鞋跟。"],
        ],
        [
          ["How long can good leather shoes last?", "好的皮鞋能穿多久？"],
          ["Twenty years", "二十年"],
          [
            ["Two years", "两年"],
            ["Two months", "两个月"],
          ],
          ['"A good pair of leather shoes can last twenty years if you look after them."', "好的皮鞋如果保养得好，能穿二十年。"],
        ],
        [
          ["Why is business getting better?", "生意为什么越来越好？"],
          ["More young people want to save money and waste less", "更多年轻人想省钱、少浪费"],
          [
            ["Shoes are more expensive", "鞋更贵了"],
            ["He moved to a bigger shop", "他搬到更大的店"],
          ],
          ['"More young people want to save money and waste less."', "更多年轻人想省钱、少浪费。"],
        ],
      ],
    }),
    passage({
      id: "a2-jobs-pictures-for-picture-books",
      title: ["Pictures for Picture Books", "为绘本画画"],
      body: `When you were small, you probably loved picture books. Someone wrote the words, and someone drew the pictures. Mei draws the pictures. She is an illustrator of books for children.

When Mei gets a new story, she reads it many times. She thinks about the characters. What do they look like? What do they wear? Then she draws many small, quick pictures in a notebook. These are called sketches. She shows them to the writer and the editor, and they talk about them.

Next, she plans every page. Where will the words go? What is the most important moment on this page? A picture book usually has about thirty-two pages, so she must choose carefully.

Then she makes the final pictures. Some illustrators work on a computer. Mei likes to paint with watercolors on paper. One page can take her two or three days. A whole book can take six months or more.

The hardest part, Mei says, is the characters. "The little bear must look the same on every page," she says. "Children notice everything!"

Her favorite part is visiting schools. Children show her their own drawings. "Some of them are better than mine," she says, laughing.`,
      names: ["Mei"],
      glossed: [
        "probably",
        "illustrator",
        "characters",
        "notebook",
        "sketches",
        "editor",
        "moment",
        "final",
        "illustrators",
        "watercolors",
        "notice",
        "drawings",
      ],
      questions: [
        [
          ["What is the job of Mei?", "梅是做什么的？"],
          ["She draws pictures for books for children", "她为儿童书画画"],
          [
            ["She writes stories", "她写故事"],
            ["She sells books", "她卖书"],
          ],
          ['"She is an illustrator of books for children."', "她是儿童书的插画师。"],
        ],
        [
          ["What are sketches?", "草图是什么？"],
          ["Small, quick pictures", "小而快的画"],
          [
            ["Final pictures", "最终的画"],
            ["Photos", "照片"],
          ],
          ['"These are called sketches."', "这些叫作草图。"],
        ],
        [
          ["What is the hardest part for Mei?", "对梅来说最难的是什么？"],
          ["The characters must look the same on every page", "角色每页都要画得一样"],
          [
            ["Choosing colors", "选颜色"],
            ["Visiting schools", "参观学校"],
          ],
          ['"The hardest part, Mei says, is the characters."', "梅说，最难的是角色。"],
        ],
      ],
    }),
  ],
};
