// The reading unit of Cambridge B1 Preliminary: six longer texts of about 300 words in the words of B1 and below, each
// with five questions of four options, as in Part 3 of B1 Preliminary Reading: a question on the writer's purpose or
// feelings, three on details and meanings, and one on the text as a whole. Every text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/b1/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const views = ["making-inferences", "main-idea"];
const details = ["supporting-details", "making-inferences"];

/** petReading is the reading unit of the Cambridge B1 Preliminary course. */
export const petReading: ReadingUnitDef = {
  id: "pet-reading",
  title: t("B1 Preliminary Reading", "B1 Preliminary 阅读"),
  passages: [
    passage({
      id: "pet-reading-river-cleanup",
      title: ["The River Team", "河流小组"],
      names: ["Maya"],
      body: `When Maya was fourteen, she walked along the river near her home and counted the plastic bottles she could see from the path. She stopped at two hundred. "I was angry," she says, "but mostly I felt that somebody should do something. Then I realized that somebody could be me."

She started small. On the first Saturday, she went down to the river with her younger brother, two pairs of gloves and some large bags. In three hours they filled eleven bags. A woman walking her dog stopped to ask what they were doing, and the next week she came back with her own gloves.

Maya then made a page online and invited people to join her once a month. At first only five or six people came, most of them her friends. But a local newspaper wrote a short story about the group, and the next month more than forty people arrived. "I hadn't brought enough bags," Maya laughs. "We had to borrow them from the shop on the corner."

Today the River Team has about a hundred members of all ages. The town council now lends them equipment and collects the rubbish they find. The group has also started to test the water, with help from a science teacher, and sends the results to the council every season.

Maya, who is now seventeen, is proud of what the team has done, but she is careful not to say the job is finished. "There is less rubbish than before, but people still drop it," she says. "Cleaning is important, but what we really need is for people to stop throwing things away in the first place." The team now visits primary schools to talk to children about this.

She hopes to study environmental science at university. "I used to think that one person couldn't change anything," she says. "Now I know that one person can start something, and other people will help."`,
      grammar: details,
      questions: [
        [
          ["How did Maya feel when she first counted the bottles?", "玛雅第一次数瓶子时有什么感受？"],
          ["She thought she should act herself.", "她觉得应该自己行动。"],
          [
            ["She was too upset to do anything.", "她太难过了，什么也做不了。"],
            ["She wanted the town to clean it up.", "她想让镇上来清理。"],
            ["She was surprised there were so few.", "她惊讶数量这么少。"],
          ],
          [
            '"Mostly I felt that somebody should do something. Then I realized that somebody could be me."',
            "“我主要觉得应该有人做点什么。然后我意识到那个人可以是我自己。”",
          ],
        ],
        [
          ["What happened on the first Saturday?", "第一个星期六发生了什么？"],
          ["A stranger became interested in their work.", "一个陌生人对他们做的事产生了兴趣。"],
          [
            ["Maya's friends came to help her.", "玛雅的朋友来帮她。"],
            ["They didn't have enough bags.", "他们的袋子不够用。"],
            ["A newspaper wrote about them.", "一家报纸报道了他们。"],
          ],
          [
            '"A woman walking her dog stopped to ask what they were doing, and the next week she came back with her own gloves." The bags ran out later, and the newspaper came later too.',
            "“一位遛狗的女士停下来问他们在做什么，下一周她带着自己的手套回来了。”袋子不够和报纸报道都是后来的事。",
          ],
        ],
        [
          ["Why did more than forty people come one month?", "为什么有一个月来了四十多人？"],
          ["They had read about the group.", "他们读到了关于这个小组的报道。"],
          [
            ["Maya had visited their schools.", "玛雅去过他们的学校。"],
            ["The council had asked them to.", "镇议会请他们来的。"],
            ["The shop had given them bags.", "商店给了他们袋子。"],
          ],
          [
            '"A local newspaper wrote a short story about the group, and the next month more than forty people arrived."',
            "“一家当地报纸写了一篇关于这个小组的短文，下个月就来了四十多人。”",
          ],
        ],
        [
          ["What does Maya think is most needed now?", "玛雅认为现在最需要的是什么？"],
          ["People must stop dropping rubbish.", "人们必须不再乱扔垃圾。"],
          [
            ["The team needs more members.", "小组需要更多成员。"],
            ["The water must be tested more often.", "水需要更频繁地检测。"],
            ["The council should pay for cleaning.", "镇议会应该出钱清理。"],
          ],
          [
            '"What we really need is for people to stop throwing things away in the first place."',
            "“我们真正需要的是人们从一开始就不乱扔东西。”",
          ],
        ],
        [
          ["What would be the best title for this text?", "下面哪个最适合作为这篇文章的标题？"],
          ["How one teenager started a group", "一个少年如何发起了一个小组"],
          [
            ["Why our rivers are dirty", "我们的河流为什么脏"],
            ["A science project at school", "学校的一个科学项目"],
            ["A girl who works for the council", "一个为镇议会工作的女孩"],
          ],
          [
            "The text follows Maya from counting bottles alone to a team of about a hundred, and ends with *one person can start something, and other people will help.*",
            "文章从玛雅独自数瓶子写到一个约一百人的小组，结尾说“一个人可以发起一件事，别人会来帮忙”。",
          ],
        ],
      ],
    }),
    passage({
      id: "pet-reading-night-train",
      title: ["Slow Travel", "慢旅行"],
      names: ["Leo"],
      body: `Last summer, my family decided not to fly on our holiday. Instead, we took trains all the way from our home to the coast of Italy, a journey of two days. My friends thought we were crazy. "Why spend two days traveling when you could be there in two hours?" one of them asked. I wasn't sure either, to be honest.

The first train left early in the morning, and I spent most of it asleep. But in the afternoon, I started to look out of the window, and I couldn't stop. We passed lakes, small villages and fields of sunflowers that went on for miles. On a plane you see clouds; on a train you see the country change slowly in front of you.

That night we slept on a night train. Our cabin was tiny, with four narrow beds, one above the other. My younger brother, Leo, was so excited that he didn't sleep at all. I woke up at five and watched the sun come up over the mountains, which was one of the most beautiful things I have ever seen.

Not everything went well. One train was an hour late, and we missed the next one. We had to wait at a small station with nothing to eat except chocolate from a machine. My dad was quite stressed, but my mom said it was part of the adventure.

When we finally arrived, I was tired, but I felt that I had really traveled. I had seen how far away the place was. Flying is faster, and I understand why most people choose it. But next time I go on holiday, I'll ask if we can take the train again. The journey was not just a way to get to the holiday; it was part of it.`,
      grammar: views,
      questions: [
        [
          ["How did the writer feel about the plan at first?", "作者一开始对这个计划有什么感受？"],
          ["Not certain it was a good idea", "不确定这是个好主意"],
          [
            ["Excited about a long journey", "对长途旅行感到兴奋"],
            ["Sure that it was a mistake", "肯定这是个错误"],
            ["Worried about sleeping on a train", "担心在火车上睡觉"],
          ],
          ['"My friends thought we were crazy ... I wasn\'t sure either, to be honest."', "“朋友们觉得我们疯了……说实话，我也不确定。”"],
        ],
        [
          ["What does the writer say about looking out of the window?", "关于看窗外，作者说了什么？"],
          ["You see the country change slowly.", "你能看到风景慢慢变化。"],
          [
            ["It is more boring than a plane.", "这比坐飞机更无聊。"],
            ["The views were mostly of cities.", "看到的大多是城市。"],
            ["It was hard to see much in the morning.", "早上很难看到什么。"],
          ],
          [
            '"On a plane you see clouds; on a train you see the country change slowly in front of you." The writer slept in the morning, but that was not because it was hard to see.',
            "“在飞机上你看到的是云；在火车上你看到国家在眼前慢慢变化。”作者早上在睡觉，但不是因为看不清。",
          ],
        ],
        [
          ["What happened on the night train?", "夜车上发生了什么？"],
          ["The writer saw the sunrise.", "作者看到了日出。"],
          [
            ["Leo slept very well.", "利奥睡得很好。"],
            ["The family had a large cabin.", "一家人有一个很大的包厢。"],
            ["The writer did not sleep at all.", "作者一点也没睡。"],
          ],
          [
            '"I woke up at five and watched the sun come up over the mountains." It was Leo who did not sleep, and the cabin was tiny.',
            "“我五点醒来，看着太阳从山后升起。”没睡觉的是利奥，包厢也很小。",
          ],
        ],
        [
          ["What did the writer's mother think about the delay?", "作者的妈妈对晚点有什么看法？"],
          ["It was something to enjoy, not worry about.", "这是值得享受、不必担心的事。"],
          [
            ["It was the train company's fault.", "这是火车公司的错。"],
            ["They should have flown instead.", "他们应该改坐飞机。"],
            ["They needed to find a restaurant.", "他们需要找一家餐馆。"],
          ],
          ['"My dad was quite stressed, but my mom said it was part of the adventure."', "“爸爸很紧张，但妈妈说这是冒险的一部分。”"],
        ],
        [
          ["What is the writer's main point?", "作者的主要观点是什么？"],
          ["The journey itself can be part of a holiday.", "旅途本身可以是度假的一部分。"],
          [
            ["Trains are always better than planes.", "火车总是比飞机好。"],
            ["Families should travel less often.", "家庭应该少出门旅行。"],
            ["Italy is the best place for a holiday.", "意大利是最好的度假地。"],
          ],
          [
            'The last line says it: "The journey was not just a way to get to the holiday; it was part of it." The writer also says, "I understand why most people choose" flying, so not *always*.',
            "最后一句点明了观点：“旅途不只是到达假期的方式，它本身就是假期的一部分。”作者还说“我理解为什么大多数人选择”坐飞机，所以不是“总是”。",
          ],
        ],
      ],
    }),
    passage({
      id: "pet-reading-bakery",
      title: ["A Baker at Sixteen", "十六岁的面包师"],
      names: ["Noah"],
      body: `Every Saturday morning at five o'clock, while most of his friends are still asleep, Noah, who is sixteen, is already at work. He has a weekend job at a small bakery in his town, and by the time the shop opens at seven, he has helped to make about three hundred loaves of bread.

"People think I must hate getting up so early," Noah says, "and the first few weeks were hard. But now I really like it. The streets are quiet, the bakery is warm, and there's nothing better than the smell of bread coming out of the oven."

Noah got the job almost by accident. He was buying a cake for his grandmother's birthday when he saw a small card in the window: *Help wanted on Saturdays*. He went in and asked about it, although he had never baked anything except cookies at home. The owner, an older woman who had run the bakery for thirty years, gave him a chance.

At first, Noah only cleaned the trays and carried bags of flour. Slowly, the owner taught him how to mix and shape the bread. "She's very strict," he says. "If a loaf isn't the right shape, she makes me do it again. But she always explains why, so I learn something every time."

The job has changed Noah in ways he didn't expect. He used to find it hard to talk to adults, but now he chats easily with customers. He has also become more organized, because in a bakery everything has to be ready at the right time.

Noah isn't sure if he wants to be a baker in the future. He is also interested in engineering. But he says that whatever he does, he will remember what he learned in the bakery: work hard, take care with small things, and never be afraid to ask.`,
      grammar: details,
      questions: [
        [
          ["How does Noah feel about starting work so early now?", "诺亚现在对这么早上班有什么感受？"],
          ["He has come to enjoy it.", "他已经喜欢上了。"],
          [
            ["He still finds it very hard.", "他仍然觉得很难。"],
            ["He wishes the shop opened later.", "他希望商店晚点开门。"],
            ["He does it only for the money.", "他只是为了钱。"],
          ],
          ['"The first few weeks were hard. But now I really like it."', "“头几个星期很辛苦。但现在我真的很喜欢。”"],
        ],
        [
          ["How did Noah find the job?", "诺亚是怎么找到这份工作的？"],
          ["He saw a card while he was in the shop.", "他在店里时看到了一张卡片。"],
          [
            ["His grandmother told him about it.", "他奶奶告诉他的。"],
            ["He replied to an advertisement online.", "他回复了网上的广告。"],
            ["The owner asked him to work there.", "店主请他去那里工作。"],
          ],
          [
            '"He was buying a cake for his grandmother\'s birthday when he saw a small card in the window."',
            "“他在给奶奶买生日蛋糕时，看到窗上贴着一张小卡片。”",
          ],
        ],
        [
          ["What does Noah say about the owner?", "关于店主，诺亚说了什么？"],
          ["She is strict but explains things.", "她很严格，但会解释原因。"],
          [
            ["She lets him make mistakes.", "她允许他犯错不管。"],
            ["She rarely talks to him.", "她很少和他说话。"],
            ["She wants him to clean more.", "她想让他多做清洁。"],
          ],
          [
            '"She\'s very strict ... But she always explains why, so I learn something every time."',
            "“她很严格……但她总会解释原因，所以我每次都能学到东西。”",
          ],
        ],
        [
          ["How has the job changed Noah?", "这份工作让诺亚有了什么变化？"],
          ["He talks more easily with adults.", "他和大人说话更自如了。"],
          [
            ["He has decided to become a baker.", "他决定成为面包师。"],
            ["He has lost interest in engineering.", "他对工程失去了兴趣。"],
            ["He finds it harder to stay organized.", "他更难保持条理了。"],
          ],
          [
            '"He used to find it hard to talk to adults, but now he chats easily with customers." He has become *more* organized, and he is still unsure about baking.',
            "“他过去很难和大人交谈，但现在能轻松地和顾客聊天。”他变得更有条理了，对是否当面包师也还不确定。",
          ],
        ],
        [
          ["What might Noah say about his job?", "诺亚可能会怎样谈论他的工作？"],
          ["It has taught me lessons for any work I do.", "它教给了我做任何工作都用得上的道理。"],
          [
            ["It is too early in the morning for me.", "对我来说早上太早了。"],
            ["I only took it to help my grandmother.", "我接这份工作只是为了帮奶奶。"],
            ["I want to stop now and study instead.", "我现在想辞职去学习。"],
          ],
          [
            'He says "whatever he does, he will remember what he learned in the bakery," which shows the lessons go beyond baking.',
            "他说“无论将来做什么，他都会记住在面包店学到的东西”，说明这些道理不只适用于烤面包。",
          ],
        ],
      ],
    }),
    passage({
      id: "pet-reading-museum-night",
      title: ["A Night at the Museum", "博物馆之夜"],
      names: [],
      body: `Last month our science museum tried something new: a night for families, when children could sleep in the main hall under the skeleton of a giant whale. I went with my daughter, who is eleven, and I'll admit that I expected to spend a long, uncomfortable night on a hard floor. I was wrong about the first part.

We arrived at seven in the evening with our sleeping bags. There were about forty families, and the staff divided us into groups. Each group had a guide, and ours was a young scientist who clearly loved her job. She took us around the museum with flashlights, and the rooms looked completely different in the dark. My daughter, who usually walks quickly past the rocks and stones, spent twenty minutes looking at crystals that shone under a special light.

After that, there were activities. The children built small rockets from paper and tested them, and then made models of the planets. The adults were allowed to join in, and I must say the parents were just as competitive as the children!

At about eleven, the lights went down and we lay in our sleeping bags under the whale. A storyteller told a story about the sea, and many of the children fell asleep before the end. I didn't sleep much, I'm afraid: the floor was as hard as I'd expected, and someone near us was making a lot of noise in their sleep. But lying there in the quiet, looking up at the huge bones above us, was something I won't forget.

In the morning, there was breakfast in the café, and the museum gave each child a small certificate. The evening wasn't cheap, but I think it was worth the money. My daughter has already asked when the next one is. I'll go again, but this time I'll bring something soft to sleep on.`,
      grammar: views,
      questions: [
        [
          ["What did the writer expect before the night?", "作者在活动前有什么预期？"],
          ["That it would be long and uncomfortable", "又漫长又不舒服"],
          [
            ["That her daughter would be bored", "女儿会觉得无聊"],
            ["That there would be few families", "来的家庭会很少"],
            ["That the staff would be unfriendly", "工作人员会不友好"],
          ],
          ['"I expected to spend a long, uncomfortable night on a hard floor."', "“我以为要在坚硬的地板上度过一个漫长而难受的夜晚。”"],
        ],
        [
          ["What surprised the writer about her daughter?", "女儿的什么表现让作者感到意外？"],
          ["She was interested in something she usually ignores.", "她对平时不在意的东西产生了兴趣。"],
          [
            ["She was afraid of the dark rooms.", "她害怕黑暗的展厅。"],
            ["She wanted to go home early.", "她想早点回家。"],
            ["She did not like the guide.", "她不喜欢讲解员。"],
          ],
          [
            '"My daughter, who usually walks quickly past the rocks and stones, spent twenty minutes looking at crystals."',
            "“我女儿平时总是快步走过岩石和矿物展区，这次却花了二十分钟看晶体。”",
          ],
        ],
        [
          ["What does the writer say about the parents during the activities?", "关于活动中的家长，作者说了什么？"],
          ["They wanted to win as much as the children.", "他们和孩子们一样想赢。"],
          [
            ["They were not allowed to take part.", "他们不允许参加。"],
            ["They helped the children too much.", "他们给孩子帮得太多。"],
            ["They preferred to watch quietly.", "他们更喜欢在旁边静静地看。"],
          ],
          [
            '"The adults were allowed to join in, and I must say the parents were just as competitive as the children!"',
            "“大人也可以参加，我得说家长们和孩子们一样好胜！”",
          ],
        ],
        [
          ["Why didn't the writer sleep much?", "作者为什么没怎么睡？"],
          ["The floor was hard and someone was noisy.", "地板很硬，还有人很吵。"],
          [
            ["The storyteller talked until very late.", "讲故事的人讲到很晚。"],
            ["The lights in the hall stayed on.", "大厅的灯一直亮着。"],
            ["Her daughter kept waking her up.", "女儿一直把她弄醒。"],
          ],
          [
            '"The floor was as hard as I\'d expected, and someone near us was making a lot of noise in their sleep."',
            "“地板和我预想的一样硬，旁边还有人在大声打呼噜。”",
          ],
        ],
        [
          ["What is the writer's opinion of the night?", "作者对这个夜晚的看法是什么？"],
          ["It cost a lot, but it was good value.", "花费不少，但物有所值。"],
          [
            ["It was fun, but too expensive.", "很有趣，但太贵了。"],
            ["It was better for adults than children.", "对大人比对孩子更好。"],
            ["She would not want to do it again.", "她不想再参加了。"],
          ],
          [
            "\"The evening wasn't cheap, but I think it was worth the money ... I'll go again.\"",
            "“这个晚上不便宜，但我觉得物有所值……我还会再去。”",
          ],
        ],
      ],
    }),
    passage({
      id: "pet-reading-language-exchange",
      title: ["Learning by Talking", "在交谈中学习"],
      names: ["Lucas"],
      body: `I've been learning English for six years, and for most of that time I was good at grammar tests but terrible at speaking. I knew the rules, but whenever I had to say something, my mind went empty. Then, last year, my teacher suggested a language exchange.

The idea is simple. You meet someone who speaks the language you are learning and who wants to learn yours. You spend half the time speaking one language and half the time speaking the other. My school helped me to find a partner: Lucas, a boy from Canada who was living in our city with his parents and learning Chinese.

Our first meeting was in a café, and it was quite awkward. We were both shy, and there were some long silences. But we soon found something we both loved: basketball. After that, we never ran out of things to say. We started meeting every week, sometimes at a café, sometimes at the basketball court.

What helped me most was that Lucas made mistakes in Chinese too, and he didn't mind. He laughed about them and kept going. I realized that I had been so worried about being perfect that I didn't speak at all. When I stopped worrying, my English improved quickly. I learned words that are never in textbooks, like the ones people use when they're watching a game.

Lucas went back to Canada this summer, but we still have video calls every two weeks. My teacher says my speaking is much better, and I feel more confident in class.

If you're learning a language, I'd recommend trying an exchange. It isn't always easy, and you need to be patient. But a textbook can't laugh at your jokes, and it can't become your friend.`,
      grammar: views,
      questions: [
        [
          ["What was the writer's problem before the exchange?", "参加交流之前，作者有什么问题？"],
          ["He could not speak, although he knew the rules.", "他虽然懂规则，却说不出来。"],
          [
            ["He did badly in grammar tests.", "他的语法测试成绩很差。"],
            ["He did not like his English teacher.", "他不喜欢他的英语老师。"],
            ["He had just started learning English.", "他刚开始学英语。"],
          ],
          [
            '"I was good at grammar tests but terrible at speaking. I knew the rules, but whenever I had to say something, my mind went empty."',
            "“我语法测试考得好，但口语很糟糕。我懂规则，可每次要开口，脑子就一片空白。”",
          ],
        ],
        [
          ["How did the first meeting go?", "第一次见面怎么样？"],
          ["It was difficult until they found a shared interest.", "找到共同爱好之前一直很尴尬。"],
          [
            ["They talked easily from the start.", "他们从一开始就聊得很顺畅。"],
            ["Lucas did not come to the café.", "卢卡斯没有来咖啡馆。"],
            ["They decided not to meet again.", "他们决定不再见面了。"],
          ],
          [
            '"It was quite awkward ... But we soon found something we both loved: basketball. After that, we never ran out of things to say."',
            "“挺尴尬的……但我们很快发现了两个人都喜欢的东西：篮球。从那以后，我们就有说不完的话。”",
          ],
        ],
        [
          ["What did the writer learn from Lucas?", "作者从卢卡斯身上学到了什么？"],
          ["It is fine to make mistakes when speaking.", "说话时犯错没关系。"],
          [
            ["How to play basketball well", "怎样打好篮球"],
            ["How to pass grammar tests", "怎样通过语法测试"],
            ["How to write in Chinese", "怎样用中文写作"],
          ],
          [
            "\"Lucas made mistakes in Chinese too, and he didn't mind ... I realized that I had been so worried about being perfect that I didn't speak at all.\"",
            "“卢卡斯说中文也会犯错，但他不在乎……我意识到自己太担心说得不完美，以至于根本不开口。”",
          ],
        ],
        [
          ["What does the writer say about the words he learned?", "关于学到的词，作者说了什么？"],
          ["They were words that textbooks do not teach.", "是课本里不教的词。"],
          [
            ["They were mostly grammar words.", "大多是语法词。"],
            ["They were too difficult to remember.", "太难记了。"],
            ["They came from Lucas's school books.", "来自卢卡斯的课本。"],
          ],
          [
            '"I learned words that are never in textbooks, like the ones people use when they\'re watching a game."',
            "“我学到了课本里从来没有的词，比如人们看比赛时用的那些。”",
          ],
        ],
        [
          ["What is the writer's advice to other learners?", "作者给其他学习者的建议是什么？"],
          ["Try an exchange, even though it needs patience.", "试试语言交流，尽管需要耐心。"],
          [
            ["Stop using textbooks completely.", "完全不用课本。"],
            ["Find a partner who speaks perfectly.", "找一个说得完美的伙伴。"],
            ["Only meet a partner in person.", "只和伙伴当面见。"],
          ],
          [
            "\"I'd recommend trying an exchange. It isn't always easy, and you need to be patient.\" He still has video calls, so meeting in person is not the only way.",
            "“我建议试试语言交流。它并不总是容易，你需要有耐心。”他们现在还在视频通话，所以当面见并不是唯一的方式。",
          ],
        ],
      ],
    }),
    passage({
      id: "pet-reading-climbing-wall",
      title: ["Up the Wall", "攀岩"],
      names: ["Grace"],
      body: `Grace is fifteen, and she climbs better than almost anyone of her age in her region. But three years ago she was afraid of heights. "I couldn't even stand on a chair to change a light," she says. "My friends thought it was funny that I started climbing."

It started with a birthday party at an indoor climbing center. Grace didn't want to go, but her best friend had invited her and she didn't want to be rude. At first she only watched. Then one of the instructors, a calm man who had climbed mountains all over the world, offered to help her try the easiest wall.

"He told me not to look down, only at the next hold for my hands," Grace remembers. "He said, 'You don't have to get to the top. Just do one more step.' I got about halfway and then I came down, shaking. But I felt amazing."

She went back the next week, and the week after that. Slowly, her fear became smaller, although she says it has never completely gone. "I still feel scared sometimes at the top of a high wall. But I've learned that being scared doesn't mean you have to stop."

Now Grace trains four times a week and takes part in competitions. Last year she came second in a regional competition for people under sixteen. She also helps at the center on Sundays, teaching younger children.

"When a child is frightened, I know exactly how they feel," she says. "I tell them what my instructor told me: just one more step." Her parents, who were worried at first that climbing was dangerous, now come to watch all her competitions. "They've seen how careful everyone is about safety," Grace says. "And they've seen how happy it makes me."`,
      grammar: details,
      questions: [
        [
          ["Why did Grace go to the party?", "格蕾丝为什么去参加那个聚会？"],
          ["She did not want to upset her friend.", "她不想让朋友不高兴。"],
          [
            ["She wanted to try climbing.", "她想试试攀岩。"],
            ["Her parents told her to go.", "她父母让她去的。"],
            ["She knew the instructor already.", "她已经认识那位教练。"],
          ],
          [
            "\"Grace didn't want to go, but her best friend had invited her and she didn't want to be rude.\"",
            "“格蕾丝不想去，但最好的朋友邀请了她，她不想失礼。”",
          ],
        ],
        [
          ["What did the instructor tell Grace?", "教练对格蕾丝说了什么？"],
          ["To think only about the next step", "只想着下一步"],
          [
            ["To climb to the top at once", "一口气爬到顶"],
            ["To look down to check her feet", "往下看看脚的位置"],
            ["To watch the others first", "先看别人爬"],
          ],
          [
            "\"He told me not to look down, only at the next hold ... 'Just do one more step.'\"",
            "“他让我别往下看，只看下一个手点……‘再迈一步就好。’”",
          ],
        ],
        [
          ["What does Grace say about her fear now?", "格蕾丝说她现在的恐惧怎么样了？"],
          ["It is still there, but it does not stop her.", "它还在，但不会让她停下。"],
          [
            ["It has disappeared completely.", "它已经完全消失了。"],
            ["It is worse than before.", "它比以前更严重了。"],
            ["It stops her climbing high walls.", "它让她不敢爬高墙。"],
          ],
          [
            '"I still feel scared sometimes ... But I\'ve learned that being scared doesn\'t mean you have to stop." Her fear "has never completely gone."',
            "“我有时还是会害怕……但我学会了，害怕并不意味着必须停下。”她的恐惧“从未完全消失”。",
          ],
        ],
        [
          ["Why is Grace good at teaching younger children?", "格蕾丝为什么擅长教年幼的孩子？"],
          ["She understands how a frightened child feels.", "她理解害怕的孩子的感受。"],
          [
            ["She has won many competitions.", "她赢过很多比赛。"],
            ["She trains four times a week.", "她每周训练四次。"],
            ["She has climbed real mountains.", "她爬过真正的山。"],
          ],
          [
            '"When a child is frightened, I know exactly how they feel." It was the instructor, not Grace, who climbed mountains.',
            "“孩子害怕时，我完全知道他们的感受。”爬过真正的山的是那位教练，不是格蕾丝。",
          ],
        ],
        [
          ["How have Grace's parents changed?", "格蕾丝的父母有什么变化？"],
          ["They are no longer worried about her climbing.", "他们不再担心她攀岩了。"],
          [
            ["They have started climbing themselves.", "他们自己也开始攀岩了。"],
            ["They want her to stop competing.", "他们想让她别再比赛了。"],
            ["They still think it is dangerous.", "他们仍然认为攀岩很危险。"],
          ],
          [
            '"Her parents, who were worried at first that climbing was dangerous, now come to watch all her competitions." They have seen how careful everyone is about safety.',
            "“她父母起初担心攀岩危险，现在每场比赛都来看。”他们看到了大家对安全有多重视。",
          ],
        ],
      ],
    }),
  ],
};
