// The reading unit of the B1 theme Education and Learning: how people learn, remember and study, at school, outdoors and after.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const tenses = "present-perfect-or-past-simple";

const passage = passageMaker(readingWords, [
  "b1-words-school-life",
  "b1-words-learning",
  "b1-words-school-people",
  "b1-words-subjects-2",
  "b1-words-thinking",
  "b1-words-qualities",
  "b1-words-study-skills",
  "b1-words-little-words-4",
  tenses,
]);

/** readingEducation is the reading unit of the theme Education and Learning. */
export const readingEducation: ReadingUnitDef = {
  id: "b1-reading-education",
  title: t("Education and Learning", "教育与学习"),
  passages: [
    passage({
      id: "b1-education-learning-a-language-at-sixty",
      title: ["Learning a Language at Sixty", "六十岁学外语"],
      body: `Elena Ruiz stopped working when she was sixty. She was a nurse for thirty-five years, and she was ready for a quieter life. But after a few months at home, she felt bored. "I need something new to think about," she told her husband.

Her daughter lives in Japan with her family. Elena visits them every summer, but she could never really talk to the children of her daughter, because they speak Japanese and she didn't. So she decided to learn it.

She enrolled in an evening class at the local college. On the first day she was nervous. Most of the other students were young, and they looked very confident. The first semester was hard. Elena couldn't memorize the new words, and she often forgot them by the next lesson.

Her tutor, a patient young man called Kenji, gave her some advice. "Don't try to learn everything at once. Learn ten words a day, and repeat them before you go to sleep." He also told her to stop worrying about mistakes. "Everyone makes mistakes. That is how we learn."

Elena followed his advice. She wrote new words on small cards and put them on the walls of her kitchen. She listened to Japanese songs while she cooked. Slowly, she made progress.

Last summer Elena visited her daughter again. At dinner, the youngest child asked her a question in Japanese, and she answered him. Everybody at the table laughed and cheered.

"It has taken me two years," Elena says, "and I still make lots of mistakes. But I have learned something important: you are never too old to learn."`,
      grammar: [tenses],
      names: ["Elena", "Ruiz", "Japan", "Japanese", "Kenji"],
      questions: [
        [
          ["Why did Elena decide to learn Japanese?", "埃琳娜为什么决定学日语？"],
          ["To talk to her daughter's children", "为了和女儿的孩子们交谈"],
          [
            ["To find a new job in Japan", "为了在日本找一份新工作"],
            ["Because her tutor asked her to", "因为她的辅导老师让她学"],
          ],
          [
            "The passage says she \"could never really talk to her daughter's children, because they speak Japanese and she didn't. So she decided to learn it.\"",
            "她的外孙们说日语，她听不懂，所以决定学日语。",
          ],
        ],
        [
          ["What was Kenji's advice?", "健二给了什么建议？"],
          ["Learn ten words a day and repeat them before sleep", "每天学十个词，睡前复习"],
          [
            ["Study for many hours every night", "每天晚上学习好几个小时"],
            ["Never make a mistake in class", "上课时绝不犯错"],
          ],
          ['Kenji says: "Learn ten words a day, and repeat them before you go to sleep."', "他还让她别担心犯错，因为人人都会犯错。"],
        ],
        [
          ["What is the main idea of Elena's story?", "埃琳娜的故事主要想说明什么？"],
          ["You are never too old to learn", "学习永远不嫌晚"],
          [
            ["Japanese is easy for older people", "日语对老年人来说很容易"],
            ["Young students always learn faster", "年轻学生总是学得更快"],
          ],
          ['Elena ends with the lesson of her story: "you are never too old to learn."', "故事的最后一句点明了主旨：活到老，学到老。"],
        ],
      ],
    }),
    passage({
      id: "b1-education-why-we-forget",
      title: ["Why We Forget", "我们为什么会忘记"],
      body: `Have you ever studied hard for a test and then forgotten almost everything a week later? You are not alone. Scientists have studied memory for more than a hundred years, and they have found that we forget new information very quickly.

More than a hundred and forty years ago, a German scientist called Hermann Ebbinghaus checked his own memory. He memorised hundreds of short words that had no meaning. Then he checked how many he could remember after an hour, a day and a week. What he found surprised him. After one hour, more than half of the words were gone. After a day, he remembered only about a third of them.

Why does this happen? Every day we see and hear thousands of things, and most of them do not matter. Our memory cannot keep everything, so it keeps what we use and lets the rest go.

The good thing is that we can forget less. Ebbinghaus found that repeating helps. When he went back to the words a day later, he learned them again faster, and he forgot them more slowly. Each time he repeated them, they stayed in his memory longer.

Today, many students learn in this way. They revise new material after one day, then after three days, then after a week. Sleep matters too. While we sleep, our memory works on what we have learned during the day. So if you stay up all night before an exam, you might remember less, not more.

Forgetting is not a problem with your memory; it is how memory works. The important thing is to come back to what you learn, again and again.`,
      grammar: [tenses],
      names: ["German", "Hermann", "Ebbinghaus"],
      questions: [
        [
          ["What did Ebbinghaus find after one hour?", "艾宾浩斯发现一小时后会怎样？"],
          ["More than half of the words were gone", "一半以上的词已经忘了"],
          [
            ["He remembered almost all of the words", "他几乎记得所有的词"],
            ["He remembered only a third of the words", "他只记得三分之一的词"],
          ],
          [
            'The passage says: "After one hour, more than half of the words were gone." Only a third were left after a day.',
            "一小时后忘了一半以上；一天后只剩约三分之一。",
          ],
        ],
        [
          ["Why does our memory let things go, according to the passage?", "根据文章，记忆为什么会放掉一些东西？"],
          ["Most of what we see and hear does not matter", "我们看到听到的大多数东西并不重要"],
          [
            ["We sleep too little", "我们睡得太少"],
            ["We learn too many languages", "我们学了太多种语言"],
          ],
          [
            'The passage says: "most of them do not matter. Our memory cannot keep everything, so it keeps what we use and lets the rest go."',
            "记忆装不下一切，所以只留下我们用得到的。",
          ],
        ],
        [
          ["What does the passage suggest to remember more?", "文章建议怎样记得更多？"],
          ["Revise after a day, three days and a week", "隔一天、三天、一周各复习一次"],
          [
            ["Stay up all night before the exam", "考试前熬一个通宵"],
            ["Learn everything once, very carefully", "认真地把一切只学一遍"],
          ],
          [
            "Coming back to what you learn helps it stay longer; staying up all night may make you remember less.",
            "反复回顾所学的内容能让记忆更持久；通宵反而可能记得更少。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-a-school-without-exams",
      title: ["A School Without Exams", "没有考试的学校"],
      body: `Riverside School, in a small town in Norway, has not given its pupils any exams for ten years. Pupils do not get grades or marks either. So how do the teachers know if the pupils are learning?

Every pupil works on projects. Last term, one class studied the river near the school. The pupils took photos of the birds and fish, checked the water, and talked to farmers about how the river has changed. At the end of the term, they gave a presentation to their parents and to people from the town.

The teachers write notes about the progress of each pupil: what they are good at, where they need more effort, and what they should try next. Pupils also write about their own work. "At my old school I memorized things for tests and forgot them a week later," says Ida, who is fourteen. "Here I have learned how to ask questions and find the answers myself."

Not everyone agrees with this way of learning. Some parents worry that their children will have problems later, when they go to university and have to pass exams. "My son is confident and creative," says one father, "but can he write an essay in two hours with no help?"

The principal, Anders Berg, understands the worry. "We are not against exams," he says. "Our older pupils practice them before they leave. But we believe that learning is more than a mark on a piece of paper." So far, most pupils who have left Riverside have done well at university.`,
      grammar: [tenses],
      names: ["Riverside", "Norway", "Ida", "Anders", "Berg"],
      questions: [
        [
          ["How do the pupils of Riverside show what they have learned?", "河畔学校的学生怎样展示所学？"],
          ["With projects and presentations", "通过项目和展示"],
          [
            ["With exams at the end of each term", "通过每学期末的考试"],
            ["With grades from their parents", "通过父母给的分数"],
          ],
          [
            'The passage says: "Every pupil works on projects", and at the end of the term "they gave a presentation".',
            "学校没有考试和分数，学生做项目，学期末做展示。",
          ],
        ],
        [
          ["What worries some parents?", "一些家长担心什么？"],
          ["Their children may have problems with exams later", "孩子以后考试可能会有困难"],
          [
            ["Their children do not like the river project", "孩子不喜欢河流项目"],
            ["The teachers do not write notes", "老师不写评语"],
          ],
          [
            'Some parents worry that their children "will have problems later, when they go to university and have to pass exams."',
            "家长担心孩子上大学后要考试时会吃亏。",
          ],
        ],
        [
          ["What does the principal believe?", "校长相信什么？"],
          ["Learning is more than a mark on paper", "学习不只是纸上的一个分数"],
          [
            ["Exams are always bad for pupils", "考试对学生总是有害"],
            ["Older pupils do not need to practice exams", "高年级学生不需要练习考试"],
          ],
          [
            'Anders Berg says: "We are not against exams... But we believe that learning is more than a mark on a piece of paper."',
            "他并不反对考试，高年级学生也会练习考试。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-the-scholarship-letter",
      title: ["The Scholarship Letter", "奖学金通知"],
      body: `Hi Tom,

How are you? I'm sorry I haven't written for so long. The last two months have been really busy, but something exciting has happened, and you are the first person I want to tell.

Do you remember the scholarship I told you about? It's for students who want to study engineering at the University of Toronto. I wrote an essay for it in March and sent it with my grades and a note from my physics teacher. Then in April I had an interview online. I was so nervous that I forgot my own address! I was sure I had failed.

Yesterday morning an email arrived from the university. At first I didn't want to open it, and my hands were shaking. When I finally read it, I shouted so loudly that my mom ran in from the kitchen. I have won the scholarship! It will pay for my classes for four years, and for a room in a dormitory on campus.

I haven't decided everything yet. I have to choose my courses before the deadline in June, and I'm wondering whether to take chemistry or economics in my first semester. You studied economics, didn't you? What do you think? Was it difficult?

Why don't we meet before I leave? I'll be in your city for a week in July. We could go to that noodle restaurant near the station, and I'll pay this time!

Write soon,
Mei`,
      grammar: [tenses, "writing-an-informal-email"],
      names: ["Tom", "Toronto", "Mei"],
      questions: [
        [
          ["Why is Mei writing to Tom?", "梅为什么给汤姆写信？"],
          ["To tell him she has won a scholarship", "告诉他自己获得了奖学金"],
          [
            ["To tell him she failed her interview", "告诉他面试没通过"],
            ["To ask him for money for her classes", "向他借钱交学费"],
          ],
          [
            'Mei writes: "I have won the scholarship!" She thought she had failed, but she was wrong.',
            "她以为面试失败了，结果却获得了奖学金。",
          ],
        ],
        [
          ["What will the scholarship pay for?", "奖学金将支付什么？"],
          ["Her classes for four years and a room on campus", "四年的课程费用和校内的宿舍"],
          [
            ["Her flight to Toronto", "她飞往多伦多的机票"],
            ["Her first year only", "只有第一年的费用"],
          ],
          [
            'Mei writes: "It will pay for my classes for four years, and for a room in a dormitory on campus."',
            "奖学金包括四年学费和校园宿舍。",
          ],
        ],
        [
          ["What does Mei suggest at the end?", "梅在信的结尾提议什么？"],
          ["Meeting at a noodle restaurant in July", "七月在一家面馆见面"],
          [
            ["Studying economics together", "一起学经济学"],
            ["Visiting her in Toronto in June", "六月去多伦多看她"],
          ],
          [
            "Mei writes: \"Why don't we meet before I leave? I'll be in your city for a week in July.\"",
            "她会在七月去汤姆的城市，提议一起去车站附近的面馆。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-how-to-revise-for-a-test",
      title: ["How to Revise for a Test", "如何为考试复习"],
      body: `Many students revise by reading their notes again and again. It feels useful, but scientists who study learning say it is one of the weakest ways to learn. Here are five better ways to revise.

1. Test yourself. Close your book and try to write down everything you remember. Then check your notes and correct your mistakes. Remembering is hard work, and that effort is what helps your memory.

2. Start early. Do not leave everything until the night before the exam. Revise a little every day for two weeks, and come back to each part more than once. Short times of study on many days work better than one long night.

3. Explain it to someone. Imagine that you are the teacher. If you can explain an idea to a friend so that they understand it, you really know it. If you cannot, you have found what you need to study again.

4. Make a plan and focus. Write an outline of what you need to revise, and give each part a time. Switch off your phone while you study, because even one message on the screen can break your focus.

5. Look after yourself. Sleep, food and exercise matter as much as books. Take a short break every forty minutes: walk around, drink some water and rest your eyes.

Revising well is not about working longer. It is about working in a better way. Try one of these ideas this week, and see what happens to your marks.`,
      grammar: ["identifying-topic-sentences"],
      questions: [
        [
          ["What should you do after you test yourself?", "自测之后应该做什么？"],
          ["Check your notes and correct your mistakes", "对照笔记，改正错误"],
          [
            ["Read your notes again and again", "一遍又一遍地读笔记"],
            ["Stop studying for the day", "当天不再学习"],
          ],
          ['The first idea says: "Then check your notes and correct your mistakes."', "第一条方法：自测后对照笔记改错。"],
        ],
        [
          ["Why does explaining an idea to a friend help?", "为什么给朋友讲解有帮助？"],
          ["It shows you whether you really understand it", "它能让你知道自己是否真的懂了"],
          [
            ["Your friend can do the test for you", "朋友能替你考试"],
            ["It makes the exam shorter", "它能让考试变短"],
          ],
          [
            'The passage says: "If you can explain an idea to a friend so that they understand it, you really know it. If you cannot, you have found what you need to study again."',
            "讲得出来说明真懂了，讲不出来就知道该复习什么。",
          ],
        ],
        [
          ["What is the main idea of the article?", "这篇文章的主旨是什么？"],
          ["Revise in a better way, not for longer", "用更好的方法复习，而不是复习更久"],
          [
            ["Reading notes is the best way to revise", "读笔记是最好的方法"],
            ["Phones help you revise", "手机能帮你复习"],
          ],
          [
            'The article ends: "Revising well is not about working longer. It is about working in a better way."',
            "结尾一句点明主旨：复习的关键在于方法。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-two-ways-to-learn-math",
      title: ["Two Ways to Learn Math", "学数学的两种方法"],
      body: `Leo and Sam are classmates, and both of them are good at math. But they learn it in very different ways.

Leo likes to understand why. When his teacher shows the class a new way to solve a problem, he wants to know where it comes from. He draws pictures, tries examples and asks questions until he really understands. At first he is slow. On a test with many short questions, he sometimes runs out of time. But when a problem is new and difficult, he can usually solve it, because he can see how the parts connect.

Sam prefers practice. He memorizes the way to do it and then does fifty exercises, one after another, until he can do them without thinking. He is fast, and he almost never makes mistakes with numbers. But when a question looks different from the exercises in the book, he sometimes doesn't know where to begin.

Their teacher, Ms. Okafor, believes that both ways are important. "If you only practice, you can follow the rules, but you can't think about them," she says. "If you only try to understand, you know the idea, but you are too slow to use it." So in her class, students first discuss a new idea in groups, and then they practice it.

This term, Leo and Sam have started to study together. Leo explains the ideas, and Sam shows him faster ways to work out the answers. Both of them have improved. "I thought Leo was just slow," Sam says, laughing. "Now I realize he was thinking."`,
      grammar: [tenses],
      names: ["Leo", "Sam", "Ms", "Okafor"],
      questions: [
        [
          ["How does Leo learn math?", "利奥怎样学数学？"],
          ["He asks why and tries examples until he understands", "他追问原因、尝试例子，直到弄懂"],
          [
            ["He does fifty exercises without thinking", "他不假思索地做五十道练习"],
            ["He memorizes the answers in the book", "他背下书里的答案"],
          ],
          [
            'The passage says Leo "draws pictures, tries examples and asks questions until he really understands."',
            "做大量练习的是萨姆，不是利奥。",
          ],
        ],
        [
          ["When does Sam have a problem?", "萨姆在什么时候会遇到困难？"],
          ["When a question looks different from the exercises", "题目和练习不一样的时候"],
          [
            ["When a test has many short questions", "考试有很多简短题目的时候"],
            ["When he works with numbers", "做数字计算的时候"],
          ],
          [
            'The passage says: "when a question looks different from the exercises in the book, he sometimes doesn\'t know where to begin."',
            "题目很多时出问题的是利奥；萨姆计算很少出错。",
          ],
        ],
        [
          ["What does Ms. Okafor believe?", "奥卡福老师相信什么？"],
          ["Practice and understanding are both important", "练习和理解都很重要"],
          [
            ["Practice is more important than understanding", "练习比理解更重要"],
            ["Students should always work alone", "学生应该总是独立学习"],
          ],
          [
            'She "believes that both ways are important", so her students discuss a new idea first and then practice it.',
            "她的课先分组讨论，再做练习。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-life-in-a-dormitory",
      title: ["Life in a Dormitory", "宿舍生活"],
      body: `When I left home to study biology at university, I had never shared a room with another person. Now I have lived in a dormitory for a whole semester, and I have learned a lot, and not only about biology.

My room is small. There are two beds, two desks, two cupboards and one window. I share it with a girl called Priya, who studies law. In the first week we didn't talk much. She went to bed at ten; I liked to study until midnight with my lamp on. She was upset, and I felt bad. So we sat down and made some rules: no lights after eleven from Monday to Thursday, no phone calls in the room after ten, and we clean the room together on Sundays. After that, everything was easier, and now we are good friends.

There are forty students on our floor, and we share a kitchen and two bathrooms. The kitchen is the heart of the dormitory. Someone is always cooking something, and people stop to chat. I have tasted food from ten different countries this semester. On Friday nights we sometimes have a party, and the music is very loud.

Of course, there are problems too. The internet is slow, the bathrooms are always busy in the morning, and someone keeps taking my milk from the kitchen. Some nights it is too noisy to concentrate, so I go to the library.

But I am glad I chose to live on campus. I have become more independent and more responsible. I cook for myself, I wash my own clothes, and I have made friends who will be my friends for life.`,
      grammar: [tenses],
      names: ["Priya"],
      questions: [
        [
          ["What problem did the writer and Priya have at first?", "作者和普丽娅一开始有什么问题？"],
          ["Priya went to bed early, and the writer studied late with a light on", "普丽娅睡得早，作者却开着灯学到很晚"],
          [
            ["Priya played loud music at night", "普丽娅晚上放很响的音乐"],
            ["They did not want to clean the kitchen", "她们都不想打扫厨房"],
          ],
          [
            'The writer says: "She went to bed at ten; I liked to study until midnight with my lamp on."',
            "她们定了规矩之后，一切就容易多了。",
          ],
        ],
        [
          ["Why does the writer call the kitchen the heart of the dormitory?", "作者为什么说厨房是宿舍的中心？"],
          ["People cook there and stop to chat", "大家在那里做饭、停下来聊天"],
          [
            ["It is the only quiet room", "那是唯一安静的房间"],
            ["It is where students study", "那是学生学习的地方"],
          ],
          ['The passage says: "Someone is always cooking something, and people stop to chat."', "作者在厨房尝到了十个国家的食物。"],
        ],
        [
          ["How has the writer changed?", "作者有了什么变化？"],
          ["She has become more independent and responsible", "她变得更独立、更有责任感"],
          [
            ["She has become lazier", "她变得更懒了"],
            ["She has stopped studying biology", "她不再学生物了"],
          ],
          [
            'The writer says: "I have become more independent and more responsible. I cook for myself, I wash my own clothes."',
            "她自己做饭、洗衣服，还交到了一辈子的朋友。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-curious-minds",
      title: ["Curious Minds", "好奇的头脑"],
      body: `Young children ask a lot of questions. Some scientists believe that a child of four asks about a hundred questions a day. Why is the sky blue? Where does the sun go at night? Why can't dogs talk? Parents sometimes get tired of all these questions, but each one is a small piece of learning.

As children get older, many of them stop asking. At school they learn that the teacher asks the questions and the pupils give the answers. They worry that a question will make them look less clever than their classmates. So they stay quiet, even when they do not understand.

This is a problem, because wondering is where knowledge begins. Many great inventors and scientists were people who never stopped asking "why?" They noticed something that didn't fit what they already knew, and they didn't stop until they understood it.

How can we keep that wonder alive? Teachers can help by asking questions that have more than one answer, and by giving pupils time to think before the first answer. They can also thank pupils for good questions, not only for right answers. Parents can say, "That's a good question. I don't know. Let's find out together."

And all of us can try something small. Every day, notice one thing that you don't understand, and ask a question about it. You might be surprised where the answer takes you.`,
      questions: [
        [
          [
            "How many questions does a child of four ask a day, according to some scientists?",
            "根据一些科学家的说法，四岁的孩子一天问多少个问题？",
          ],
          ["About a hundred", "大约一百个"],
          [
            ["About ten", "大约十个"],
            ["About a thousand", "大约一千个"],
          ],
          ['The passage says: "a child of four asks about a hundred questions a day."', "文章说四岁的孩子一天大约问一百个问题。"],
        ],
        [
          ["Why do many older pupils stop asking questions?", "为什么很多大一点的学生不再提问？"],
          ["They worry about looking less clever", "他们担心显得不够聪明"],
          [
            ["They already know all the answers", "他们已经知道所有答案"],
            ["Their teachers do not allow it", "老师不允许他们提问"],
          ],
          [
            'The passage says: "They worry that a question will make them look less clever than their classmates."',
            "所以即使不懂，他们也保持沉默。",
          ],
        ],
        [
          ["What can parents say, according to the passage?", "根据文章，家长可以怎么说？"],
          ["\"I don't know. Let's find out together.\"", "“我不知道。我们一起去查吧。”"],
          [
            ['"Stop asking so many questions."', "“别问那么多问题了。”"],
            ['"Ask your teacher, not me."', "“去问老师，别问我。”"],
          ],
          [
            "The passage says parents can say: \"That's a good question. I don't know. Let's find out together.\"",
            "家长可以和孩子一起寻找答案。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-a-school-in-the-forest",
      title: ["A School in the Forest", "森林里的学校"],
      body: `In a small town in Denmark, a group of children of five are having their lessons. There are no desks, no walls and no board. The children are sitting on the ground under the trees, and their teacher is showing them how to make a fire without getting hurt. This is a forest school, and the children spend almost every day outside, whatever the weather.

Forest schools began in Scandinavia about seventy years ago, and today there are thousands of them around the world. The idea is simple: children learn best when they can explore, touch and try things for themselves. In the forest, they count leaves instead of numbers on a page, they learn about animals by following their tracks, and they get better at speaking by telling each other stories around the fire.

Teachers say that the children become more confident and more independent. They learn to judge risks for themselves: how high is too high to climb, and how thin is too thin to walk on the ice. They also learn to work together, because building a little house from sticks is too hard for one child alone.

Parents were worried at first. Would their children be cold? Would they get hurt? Would they fall behind in reading and numbers? But research has shown that most forest school children do as well as other children when they start primary school, and many of them are healthier, because they spend so much time moving.

Not everyone agrees, of course. Some experts say that young children also need quiet time inside with books, and that a forest is not the right place for every child. Many schools now try to mix the two: a few hours in the classroom, and a few hours in the woods.

As one teacher puts it, "The forest is the best classroom I know. It changes every day, and it never gets boring."`,
      names: ["Denmark", "Scandinavia"],
      questions: [
        [
          ["Where do the children of a forest school spend most of their time?", "森林学校的孩子大部分时间在哪里？"],
          ["Outside, whatever the weather", "在户外，不管天气如何"],
          [
            ["In a classroom with a view of the trees", "在能看到树的教室里"],
            ["Indoors when it rains and outside when it is sunny", "下雨待在室内，晴天待在户外"],
          ],
          ['"The children spend almost every day outside, whatever the weather."', "孩子们几乎每天都在户外，不管天气如何。"],
        ],
        [
          ["Why do the children learn to work together?", "孩子们为什么学会合作？"],
          ["Some jobs, such as building a little house, are too hard for one child", "有些事情，比如搭建棚子，一个孩子做不了"],
          [
            ["Their teachers give them a prize for working in groups", "老师会奖励分组合作的孩子"],
            ["They are not allowed to play alone in the forest", "他们不准在森林里独自玩耍"],
          ],
          ['"Building a shelter is too hard for one child alone."', "用树枝搭小房子，一个孩子做不了。"],
        ],
        [
          ["What did research show about forest-school children?", "研究对森林学校的孩子有什么发现？"],
          ["Most do as well as other children at primary school", "大多数在小学里和其他孩子一样好"],
          [
            ["Most of them fall behind in reading and maths", "大多数在阅读和数学上落后"],
            ["They all prefer to stay in the forest after the age of six", "他们六岁以后都更愿意留在森林里"],
          ],
          [
            'Research "has shown that most forest school children do as well as other children when they start primary school."',
            "研究表明，大多数森林学校的孩子上小学后和其他孩子一样好。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-learning-by-teaching",
      title: ["Learning by Teaching", "在教中学"],
      body: `Imagine you have a test next week. You could read your notes again and again, or you could try something different: explain the lesson to a friend, a younger brother or even your cat. Many teachers now believe that the second way is much better. They call it "learning by teaching".

The idea is very old. More than two thousand years ago, a writer in ancient Rome said that people learn while they teach. Modern research agrees with him. In one study, two groups of students read the same text about science. The first group were told that they would take a test on it. The second group were told that they would have to teach it to other students. In the end, nobody taught anything, and both groups took the same test. But the second group did better, simply because they had expected to teach.

Why does it work? When you plan to explain something, you read in a different way. You look for the main points, you put them in order, and you think about the questions other people might ask. When you actually explain it, you quickly discover the parts you do not really understand. You might start a sentence and then stop, because you suddenly realise that you cannot finish it. That moment is useful: it shows you exactly what to study next.

Some schools have turned this idea into a system. Older students help younger ones with reading or math once a week. The younger students get extra attention, and the older ones often learn as much as the children they are helping.

You do not need a classroom to try it. After you finish a chapter, close the book and explain it out loud in your own words, as if to a person who has never heard of it. If you get stuck, open the book again and find the answer. It may feel strange at first, but it is one of the best ways to make knowledge stay in your head.`,
      names: ["Rome"],
      questions: [
        [
          ["In the study, which group did better on the test?", "在那项研究中，哪一组考得更好？"],
          ["The students who expected to teach the text", "以为要讲授课文的学生"],
          [
            ["The students who read the text twice", "把课文读了两遍的学生"],
            ["The students who actually taught other students", "真的给别的学生讲了课的学生"],
          ],
          [
            'Nobody taught anything, but "the second group did better, simply because they had expected to teach."',
            "其实没人真讲课，但第二组考得更好，只因为他们以为要讲。",
          ],
        ],
        [
          ["Why is the moment when you cannot finish a sentence useful?", "为什么说不出完整句子的那一刻有用？"],
          ["It shows you what you need to study next", "它告诉你接下来该学什么"],
          [
            ["It makes the listener ask more questions", "它让听的人提出更多问题"],
            ["It proves that you have studied enough", "它证明你已经学够了"],
          ],
          ['"That moment is useful: it shows you exactly what to study next."', "这一刻有用，因为它准确地告诉你接下来该学什么。"],
        ],
        [
          ["What does the writer suggest you do after finishing a chapter?", "作者建议你读完一章后做什么？"],
          ["Close the book and explain it out loud in your own words", "合上书，用自己的话大声讲出来"],
          [
            ["Read the chapter again from the beginning", "从头再读一遍这一章"],
            ["Write down every sentence you remember", "把记得的每一句都写下来"],
          ],
          ['"Close the book and explain it out loud in your own words."', "合上书，用自己的话大声讲出来。"],
        ],
      ],
    }),
    passage({
      id: "b1-education-the-gap-year",
      title: ["A Year Between School and University", "高中和大学之间的一年"],
      body: `When Tom finished school at eighteen, he had a place at university to study engineering. But instead of starting in September, he asked the university if he could wait a year. His parents were worried. Would he lose the habit of studying? Would he ever go back? Tom promised that he would, and he kept his promise.

In some countries, taking a year off between school and university is quite common. Young people call it a "gap year". Some of them work and save money. Some travel. Others volunteer to help in hospitals, schools or farms, at home or abroad. A few use the year to try something they have always wanted to do, such as learning to cook or to play an instrument.

Tom spent the first six months working in a supermarket and living with his parents. It was not exciting, but he saved most of what he earned. Then he flew to South America, where he worked as a volunteer on a project that was building a small school in a village in the mountains. He carried bricks, mixed cement and learned enough Spanish to talk with the families.

"It was the hardest work I have ever done," he says, "and the best year of my life. For the first time, I had to solve problems without my parents or my teachers. I learned that I could manage on my own."

The experience also changed his plans. Watching the workers in the village, he became interested in designing houses that are cheap and strong. When he finally started university, he knew exactly why he was there, and he worked harder than many of his classmates.

Not everyone agrees that a gap year is a good idea. Some students find it hard to go back to studying, and a year of travel can be expensive. Experts say that the best gap years have a clear plan and a mix of work and new experiences. A year without any plan can easily turn into a year on the sofa.`,
      names: ["Tom", "South", "America", "Spanish"],
      glossed: ["cement", "bricks"],
      questions: [
        [
          ["What did Tom's parents worry about?", "汤姆的父母担心什么？"],
          ["That he might not go back to studying", "他可能不再回去读书"],
          [
            ["That he would spend too much money abroad", "他会在国外花太多钱"],
            ["That the university would not let him wait", "大学不会让他推迟入学"],
          ],
          ['"Would he lose the habit of studying? Would he ever go back?"', "他会不会失去学习的习惯？他还会回去吗？"],
        ],
        [
          ["What did Tom do in South America?", "汤姆在南美洲做了什么？"],
          ["He helped to build a school as a volunteer", "他当志愿者帮忙建学校"],
          [
            ["He worked in a supermarket to save money", "他在超市打工攒钱"],
            ["He studied Spanish at a university", "他在大学学西班牙语"],
          ],
          [
            '"He worked as a volunteer on a project that was building a small school in a village in the mountains."',
            "他在一个项目里当志愿者，帮山区的一个村子建小学校。",
          ],
        ],
        [
          ["According to experts, what makes a good gap year?", "专家认为，怎样的间隔年才好？"],
          ["A clear plan and a mix of work and new experiences", "有明确的计划，把工作和新体验结合起来"],
          [
            ["As much travel as possible to many countries", "尽可能多地去许多国家旅行"],
            ["A long rest at home before university", "上大学前在家好好休息"],
          ],
          [
            '"The best gap years have a clear plan and a mix of work and new experiences."',
            "最好的间隔年有明确的计划，把工作和新体验结合起来。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-the-library-that-came-by-boat",
      title: ["The Library That Comes by Boat", "坐船来的图书馆"],
      body: `In parts of Bangladesh, the land floods for several months every year. Roads disappear under the water, and many children cannot reach their schools. For a long time, this meant that they simply stopped learning during the rainy season. Then an architect called Mohammed Rezwan had an idea. If the children could not come to school, the school would go to the children, by boat.

Rezwan had grown up in the area, and he knew the problem well. In 2002, he started an organisation with a small amount of money and one boat. He designed it himself, using the same wood and methods that local boatbuilders had used for centuries, but he added a roof with solar panels. The panels gave the boat electricity for lights and computers, even in villages with no electricity at all.

Every morning, the boat travels along the river and stops at several villages to collect children. When it is full, it stops by the bank, and lessons begin on board. In the afternoon, it takes the children home and collects a second group. Some boats are libraries, with hundreds of books that children and adults can borrow. Others teach farmers new ways of growing food that can survive the floods.

Today, there are dozens of these boats, and they have helped many thousands of children. Girls, in particular, have been helped. In some families, parents did not want their daughters to walk long distances to school, but they are happy for them to study on a boat near their home. Some of the first students have now finished university.

The idea has spread to other countries where floods are common. It is a good example of how a problem can be solved by looking at it in a different way. Rezwan did not try to stop the floods, which was impossible. He accepted them, and he designed a school that could stay on top of the water.`,
      names: ["Bangladesh", "Mohammed", "Rezwan"],
      glossed: ["architect", "boatbuilders", "panels"],
      questions: [
        [
          ["Why could many children not go to school in the rainy season?", "为什么许多孩子在雨季不能上学？"],
          ["The roads disappeared under the flood water", "道路被洪水淹没了"],
          [
            ["The schools closed for the harvest", "学校因收割而停课"],
            ["The teachers went home to their villages", "老师们回村里去了"],
          ],
          ['"Roads disappear under the water, and many children cannot reach their schools."', "道路被水淹没，许多孩子到不了学校。"],
        ],
        [
          ["What did Rezwan add to the traditional boats?", "雷兹万给传统的船加了什么？"],
          ["A roof with solar panels for electricity", "一个装有太阳能板、能发电的顶棚"],
          [
            ["A large engine to make them faster", "一台让船更快的大发动机"],
            ["A kitchen to cook meals for the children", "一个给孩子们做饭的厨房"],
          ],
          [
            '"He added a roof with solar panels. The panels gave the boat electricity for lights and computers."',
            "他加了一个装有太阳能板的顶棚，为船上的灯和电脑提供电。",
          ],
        ],
        [
          ["Why have girls in particular benefited?", "为什么女孩尤其受益？"],
          ["Parents are happy for them to study on a boat near home", "父母愿意让她们在家附近的船上学习"],
          [
            ["The boats only teach girls", "船上只教女孩"],
            ["Girls are better at swimming than boys", "女孩比男孩更会游泳"],
          ],
          [
            '"Parents did not want their daughters to walk long distances to school, but they are happy for them to study on a boat near their home."',
            "父母不愿女儿走远路上学，却乐意让她们在家附近的船上学习。",
          ],
        ],
      ],
    }),
    passage({
      id: "b1-education-why-handwriting-still-matters",
      title: ["Why Handwriting Still Matters", "为什么手写仍然重要"],
      body: `In many classrooms today, students type their notes on laptops and tablets, and some schools have stopped teaching joined-up writing completely. Typing is faster, and the notes are easy to search and share. So is there still any reason to write by hand?

A growing amount of research says yes. In a famous study in the United States, students watched a lecture and took notes, some on laptops and some with pen and paper. Later, they took a test on what they had learned. Both groups remembered the facts just as well as each other. But when they were asked questions that needed real understanding, the students who had written by hand did much better.

The researchers think they know why. Typing is so fast that students often copy the words of the speaker exactly, without thinking about them. Writing by hand is slower, so you cannot write everything. You have to listen, decide what is important and put it in your own words. That extra thinking helps you understand and remember.

Other studies have looked at young children who are learning to read. Children who practice writing letters by hand recognise them more quickly than children who practice typing them. Scientists who scanned the brains of these children found that writing by hand made more parts of the brain active at the same time.

This does not mean that computers have no place in the classroom. For long pieces of writing, typing makes it much easier to change and improve your work. Many students also find it hard to read what they have written by hand. And for students with certain difficulties, a computer can be a great help.

The best answer, many teachers say, is to use both. Take notes by hand in lessons, then type them up later if you want. When you are trying to learn something new, pick up a pen. When you need to write a long essay, use the keyboard. Your brain, and perhaps your teachers, will thank you.`,
      names: ["United", "States"],
      glossed: ["joined-up", "lecture", "scanned"],
      questions: [
        [
          ["In the study, when did the students who wrote by hand do better?", "在研究中，手写笔记的学生在什么时候表现更好？"],
          ["When the questions needed real understanding", "当问题需要真正理解时"],
          [
            ["When they had to remember simple facts", "当他们要记简单事实时"],
            ["When they had to type an essay", "当他们要打字写文章时"],
          ],
          [
            '"When they were asked questions that needed real understanding, the students who had written by hand did much better."',
            "遇到需要真正理解的问题时，手写笔记的学生表现好得多。",
          ],
        ],
        [
          ["Why does writing by hand help understanding?", "为什么手写有助于理解？"],
          ["You have to decide what is important and use your own words", "你得判断什么重要，并用自己的话写"],
          [
            ["You can copy every word the speaker says", "你可以抄下讲话人说的每个字"],
            ["It makes your notes easy to search", "它让笔记方便检索"],
          ],
          [
            '"You have to listen, decide what is important and put it in your own words."',
            "你得认真听，判断什么重要，并用自己的话写下来。",
          ],
        ],
        [
          ["What do many teachers say is the best answer?", "许多老师认为最好的做法是什么？"],
          ["Use both handwriting and typing", "手写和打字都用"],
          [
            ["Stop using computers in class", "课堂上不再用电脑"],
            ["Only write by hand from now on", "从现在起只用手写"],
          ],
          ['"The best answer, many teachers say, is to use both."', "许多老师说，最好的做法是两者都用。"],
        ],
      ],
    }),
  ],
};
