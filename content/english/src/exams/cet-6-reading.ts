// The reading unit of CET-6, careful reading: six texts of 400 to 450 words in the words of C1 and below, each with
// five multiple-choice questions on details, inferences, the writer's view and purpose, as the paper sets them. Every
// text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/c1/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const facts = ["main-idea", "supporting-details"];
const reasons = ["making-inferences", "authors-purpose"];

/** cet6Reading is the reading unit of the CET-6 course. */
export const cet6Reading: ReadingUnitDef = {
  id: "cet-6-reading",
  title: t("CET-6 Careful Reading", "六级仔细阅读"),
  passages: [
    passage({
      id: "cet-6-reading-the-myth-of-multitasking",
      title: ["The Myth of Multitasking", "多任务处理的神话"],
      body: `Many of us are proud of our ability to do several things at once. We answer emails during meetings, listen to podcasts while studying and check messages while talking to friends. Job advertisements often ask for candidates who can multitask, as if it were a skill like typing. Research on the brain, however, tells a different story.

Strictly speaking, the brain cannot focus on two demanding tasks at the same moment. What feels like multitasking is in fact rapid switching: attention moves from one task to the other and back again. Each switch has a cost. The brain must drop the rules of one task and pick up those of the other, and this takes a fraction of a second. The cost seems small, but it is paid every time, and the switches add up. In laboratory studies, people who switch between tasks take longer to finish them and make more mistakes than people who do the same tasks one after the other.

Surprisingly, those who multitask most are often the worst at it. In one well-known study, researchers compared heavy users of several media at once with light users. The heavy users were more easily distracted by information that had nothing to do with their task and were slower at switching, not faster. Practice, it seems, had not made them better; if anything, it had made them less able to ignore distractions.

There are exceptions. We can combine a demanding task with one that has become automatic, such as walking while talking, and some simple tasks can run side by side without much harm. But when both tasks need thought, such as writing a report while following a conversation, something has to give. Either one task is done badly, or both are done more slowly than they would have been one at a time. Drivers who talk on the phone, even without holding it, react more slowly to danger on the road, which is why many countries warn against the practice.

The consequences go beyond lost minutes. Students who use phones or laptops for other purposes during lectures remember less of the lecture and do worse in later tests. Even the students sitting near them are affected, as a screen full of moving images is hard to ignore.

The lesson is not that we should never do two things at once but that we should choose when to do so. For work that matters, the most efficient approach is often the oldest one: close the other windows, put the phone away and give one task our full attention until it is done.`,
      grammar: reasons,
      questions: [
        [
          ["What does the writer say about job advertisements?", "作者对招聘广告是怎么说的？"],
          ["They treat multitasking as if it were a learned skill.", "它们把多任务处理当作一种可学的技能。"],
          [
            ["They rarely mention the skills a job needs.", "它们很少提到工作所需的技能。"],
            ["They prefer candidates who can type quickly.", "它们偏爱打字快的求职者。"],
            ["They are based on research on the brain.", "它们以脑科学研究为依据。"],
          ],
          [
            'The advertisements ask for people who can multitask "as if it were a skill like typing", which the research then questions.',
            "招聘广告要求会多任务处理的人，“好像它是打字一样的技能”，而研究对此提出了质疑。",
          ],
        ],
        [
          [
            "What happens, according to the second paragraph, when we seem to multitask?",
            "根据第二段，我们看似同时处理多项任务时，实际发生了什么？",
          ],
          ["Our attention moves quickly back and forth between tasks.", "注意力在任务之间快速来回切换。"],
          [
            ["The brain divides its attention equally between tasks.", "大脑把注意力平均分给各项任务。"],
            ["One task is done automatically without thought.", "其中一项任务不用思考就自动完成。"],
            ["The brain stops working for a short time.", "大脑会短暂停止工作。"],
          ],
          [
            'The text says that what feels like multitasking "is in fact rapid switching", with attention moving from one task to the other and back.',
            "文中说，看似多任务处理的情况“实际上是快速切换”，注意力从一项任务转到另一项再转回来。",
          ],
        ],
        [
          ["What did the study of heavy and light media users suggest?", "对重度和轻度媒体使用者的研究表明了什么？"],
          ["Frequent multitasking may weaken the ability to ignore distractions.", "经常多任务处理可能削弱排除干扰的能力。"],
          [
            ["Practice makes people better at switching between tasks.", "练习使人更善于在任务间切换。"],
            ["Light users of media are more easily distracted.", "轻度媒体使用者更容易分心。"],
            ["Heavy users finish their tasks faster but less carefully.", "重度使用者完成任务更快但不够仔细。"],
          ],
          [
            'The heavy users were more easily distracted and slower at switching; practice "had made them less able to ignore distractions".',
            "重度使用者更容易分心，切换也更慢；练习反而“使他们更难排除干扰”。",
          ],
        ],
        [
          ["Why does the writer mention walking while talking?", "作者为什么提到边走路边说话？"],
          [
            "To show that one task can be combined with another if it has become automatic.",
            "说明一项任务若已成为自动的，就可以与另一项同时进行。",
          ],
          [
            ["To prove that all multitasking is harmful.", "证明所有多任务处理都有害。"],
            ["To suggest a way of improving concentration.", "提出一种提高注意力的方法。"],
            ["To show that physical tasks need more thought.", "说明体力任务需要更多思考。"],
          ],
          [
            'The writer gives it as an exception: a demanding task can be combined with one "that has become automatic".',
            "作者把它作为例外：费力的任务可以与“已经变成自动的”任务同时进行。",
          ],
        ],
        [
          [
            "What can be inferred about students who sit near a classmate using a laptop for other purposes?",
            "关于坐在用笔记本电脑做别的事的同学旁边的学生，可以推断出什么？",
          ],
          ["Their learning may suffer even though they are not using screens themselves.", "即使自己不用屏幕，他们的学习也可能受影响。"],
          [
            ["They usually do better in tests than their classmate.", "他们的考试成绩通常比那位同学好。"],
            ["They are likely to start using their own phones.", "他们很可能也开始用自己的手机。"],
            ["They are not affected because they are paying attention.", "他们因为在专心听讲而不受影响。"],
          ],
          [
            'The text says that "even the students sitting near them are affected", because moving images on a screen are hard to ignore.',
            "文中说“连坐在他们旁边的学生也受到影响”，因为屏幕上移动的画面很难忽略。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-6-reading-the-true-cost-of-cheap-clothes",
      title: ["The True Cost of Cheap Clothes", "廉价服装的真实代价"],
      body: `Clothes have never been cheaper. A shirt that would have cost a day's wages a century ago can now be bought for the price of a sandwich, and some shops bring in new designs every week. Over the past twenty years, the number of items of clothing made each year around the world has roughly doubled, while the number of times each one is worn before being thrown away has fallen sharply.

This is the world of fast fashion, and its benefits are real. People on low incomes can dress well for little money, and millions of jobs have been created in the countries where the clothes are made. For some of these countries, the clothing industry has been the first step out of poverty, as it was for many economies in the past. Clothes that were once a luxury have become something ordinary families can easily afford, and few people would wish to return to a time when a new coat was a major expense.

The costs, however, are less visible. Making clothes uses enormous amounts of water and energy. Growing the cotton for a single pair of jeans can take thousands of litres of water, and the dyes used to colour fabrics often end up in rivers. Most cheap clothes are made partly of plastic fibres, which release tiny pieces into the water every time they are washed.

Then there is the question of what happens to clothes we no longer want. A small share is recycled into new clothes, but the great majority is burned or buried. Clothes given to charity shops are often sold abroad, and in some countries markets are overwhelmed by more used clothes than they can use. Much of it ends up as waste.

Working conditions are a further concern. To keep prices low, factories are under pressure to produce quickly and cheaply, and wages in some are too low to live on. Several disasters in poorly built factories have drawn the world's attention to the dangers some workers face.

What can be done? Some companies now offer repair services or take back old clothes, and a few governments are considering making producers pay for the waste their products create. Consumers, too, have a role. The simplest step is also the most effective: to buy fewer clothes, choose ones that last and wear them for longer. An item of clothing worn twice as often has roughly half the environmental cost per wear.`,
      grammar: reasons,
      questions: [
        [
          ["What change does the first paragraph describe?", "第一段描述了什么变化？"],
          ["More clothes are made, but each is worn fewer times.", "衣服生产得更多，但每件穿的次数更少了。"],
          [
            ["Clothes have become more expensive to make.", "衣服的制作成本更高了。"],
            ["Shops bring in new designs less often.", "商店推出新款的次数更少了。"],
            ["People keep their clothes for longer than before.", "人们的衣服比以前穿得更久。"],
          ],
          [
            'The number of garments made has roughly doubled, while the number of times each is worn "has fallen sharply".',
            "服装产量大约翻了一番，而每件被穿的次数“大幅下降”。",
          ],
        ],
        [
          ["Why does the writer mention economies in the past in the second paragraph?", "作者为什么在第二段提到过去的经济体？"],
          ["To show that clothing factories have helped countries develop before.", "说明服装工厂过去也曾帮助国家发展。"],
          [
            ["To compare the quality of old and new clothes.", "比较新旧衣服的质量。"],
            ["To argue that fast fashion has no benefits.", "论证快时尚毫无益处。"],
            ["To explain why clothes were expensive a century ago.", "解释一百年前衣服为什么贵。"],
          ],
          [
            'The industry has been "the first step out of poverty" for some countries, "as it was for many economies in the past".',
            "这一行业是一些国家“摆脱贫困的第一步”，“就像过去许多经济体那样”。",
          ],
        ],
        [
          ["What problem with plastic fibres does the text mention?", "文中提到了塑料纤维的什么问题？"],
          ["They release tiny pieces into the water when washed.", "洗涤时会把细小颗粒释放到水中。"],
          [
            ["They need thousands of litres of water to grow.", "它们需要几千升水来种植。"],
            ["They cannot be coloured with dyes.", "它们无法用染料染色。"],
            ["They make clothes more expensive.", "它们使衣服更贵。"],
          ],
          [
            'The text says plastic fibres "release tiny pieces into the water every time they are washed".',
            "文中说塑料纤维“每次洗涤都会把细小颗粒释放到水中”。",
          ],
        ],
        [
          ["What does the writer suggest about clothes given to charity shops?", "关于捐给慈善商店的衣服，作者暗示了什么？"],
          ["Giving them away does not always stop them becoming waste.", "捐出去并不总能使它们免于成为垃圾。"],
          [
            ["They are usually recycled into new clothes.", "它们通常被回收做成新衣服。"],
            ["They are always sold in the same country.", "它们总是在本国出售。"],
            ["They help solve the problem of overproduction.", "它们有助于解决生产过剩的问题。"],
          ],
          [
            'Many are sold abroad, markets there receive more than they can use, and "much of it ends up as waste".',
            "很多被卖到国外，那里的市场收到的超过了所能消化的，“大部分最终成了垃圾”。",
          ],
        ],
        [
          ["What is the writer's main point in the last paragraph?", "作者在最后一段的主要观点是什么？"],
          ["Buying fewer clothes and wearing them longer is the most effective step.", "少买衣服、穿得更久是最有效的做法。"],
          [
            ["Governments alone can solve the problem.", "只有政府能解决这个问题。"],
            ["Repair services are too expensive for most people.", "修补服务对大多数人来说太贵。"],
            ["People should stop buying cheap clothes completely.", "人们应该完全停止购买廉价衣服。"],
          ],
          [
            'The writer calls buying fewer, longer-lasting clothes and wearing them longer "the simplest step" and "the most effective".',
            "作者称少买耐穿的衣服、穿得更久是“最简单的一步”，也是“最有效的”。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-6-reading-why-cities-are-hotter",
      title: ["Why Cities Are Hotter", "城市为什么更热"],
      body: `On a summer evening, the centre of a large city can be several degrees warmer than the countryside around it. Scientists call this the urban heat island effect, and as cities grow and summers become hotter, it is attracting more and more attention.

The causes are well understood. Dark surfaces such as roads and roofs absorb the sun's energy during the day and release it slowly at night. Concrete and brick store heat far better than soil and plants. Cities also have fewer trees and less open water, which in the countryside cool the air as water evaporates from leaves and lakes. Tall buildings trap warm air and block the wind, and the heat given off by cars, air conditioners and factories adds to the problem. In very large cities, the difference can reach ten degrees on a calm, clear night, when the countryside cools quickly but the streets go on giving off the heat they stored during the day.

The effects are more than uncomfortable. During heat waves, the extra warmth of cities can be dangerous, particularly for older people and those with heart or breathing problems. Hot nights are especially harmful, because the body has no chance to recover from the heat of the day. Higher temperatures also increase the demand for air conditioning, which uses more energy and, in turn, releases more heat into the streets.

Fortunately, there are ways to cool a city. One of the simplest is to change the colour of its surfaces. Roofs painted white or light grey reflect much of the sun's energy instead of absorbing it, and several cities now require them on new buildings. Trees are another powerful tool. A street lined with trees can be several degrees cooler than a bare one, both because the trees provide shade and because water that evaporates from their leaves cools the air.

Some cities have gone further. Parks, green roofs and walls covered in plants not only lower temperatures but also absorb rainwater and provide homes for birds and insects. Rivers that were once covered over by roads have been opened up again, bringing cool air into city centres.

None of these measures is expensive compared with the costs of extreme heat, yet they take time to have an effect. A tree planted today will not give much shade for many years. That, experts say, is the best reason for planting it now.`,
      grammar: facts,
      questions: [
        [
          ["What is the urban heat island effect?", "什么是城市热岛效应？"],
          ["Cities being warmer than the countryside around them.", "城市比周边乡村更温暖。"],
          [
            ["Summers becoming hotter all over the world.", "全世界的夏天变得更热。"],
            ["Cities growing faster than the countryside.", "城市发展得比乡村快。"],
            ["Islands being warmer than the land near them.", "岛屿比附近陆地更温暖。"],
          ],
          [
            "The text describes the centre of a city being several degrees warmer than the countryside around it and says scientists call this the urban heat island effect.",
            "文中描述了城市中心比周边乡村高出几度，并说科学家称之为城市热岛效应。",
          ],
        ],
        [
          ["Which of the following is NOT given as a cause of the effect?", "下列哪一项没有被列为这一效应的原因？"],
          ["Cities receiving more sunlight than the countryside.", "城市比乡村接收更多阳光。"],
          [
            ["Dark surfaces absorbing the sun's energy.", "深色表面吸收太阳能量。"],
            ["Tall buildings blocking the wind.", "高楼挡住了风。"],
            ["Heat given off by cars and air conditioners.", "汽车和空调散发的热量。"],
          ],
          [
            "The text lists dark surfaces, stored heat, few trees, blocked wind and heat from cars and machines; it never says that cities receive more sunlight.",
            "文中列出了深色表面、储存的热量、树木少、风被挡住以及汽车和机器的热量，从没说城市接收的阳光更多。",
          ],
        ],
        [
          ["Why are hot nights especially harmful?", "为什么炎热的夜晚尤其有害？"],
          ["The body cannot recover from the heat of the day.", "身体无法从白天的炎热中恢复。"],
          [
            ["People use less air conditioning at night.", "人们夜里很少用空调。"],
            ["Older people go out more in the evening.", "老年人傍晚更常出门。"],
            ["Roads release all their heat at once.", "道路一下子释放出全部热量。"],
          ],
          [
            'The text says hot nights are harmful "because the body has no chance to recover from the heat of the day".',
            "文中说炎热的夜晚有害，“因为身体没有机会从白天的炎热中恢复”。",
          ],
        ],
        [
          ["How do trees cool a street, according to the text?", "根据文中所说，树木怎样使街道降温？"],
          ["By giving shade and by water evaporating from their leaves.", "通过遮荫，以及叶子上水分的蒸发。"],
          [
            ["By absorbing rainwater from the roads.", "通过吸收路面的雨水。"],
            ["By blocking the heat given off by cars.", "通过挡住汽车散发的热量。"],
            ["By reflecting the sun's energy like white roofs.", "像白色屋顶一样反射太阳能量。"],
          ],
          [
            'A tree-lined street is cooler "both because the trees provide shade and because water that evaporates from their leaves cools the air".',
            "种满树的街道更凉爽，“既因为树木提供了荫凉，也因为叶子蒸发的水分使空气降温”。",
          ],
        ],
        [
          ["What does the writer mean by the last sentence?", "作者最后一句话是什么意思？"],
          ["Because trees take years to help, it is important to plant them without delay.", "因为树木要多年后才起作用，所以要尽早种植。"],
          [
            ["Trees are too slow to be worth planting.", "树木见效太慢，不值得种。"],
            ["Experts disagree about the value of trees.", "专家们对树木的价值看法不一。"],
            ["Other measures should be tried before trees.", "在种树之前应该先尝试别的措施。"],
          ],
          [
            'A tree planted today gives little shade for many years, which, the writer says, is "the best reason for planting it now".',
            "今天种下的树很多年里都不会有多少荫凉，作者说，这正是“现在就种的最好理由”。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-6-reading-the-return-of-the-night-train",
      title: ["The Return of the Night Train", "夜间列车的回归"],
      body: `For much of the last century, night trains carried travellers across Europe. Passengers boarded in one capital in the evening, slept in a small cabin as the train crossed borders and mountains, and woke up in another capital the next morning. By the early years of this century, however, many of these services had disappeared. Cheap flights were faster, and the railway companies found the trains expensive to run.

Now, surprisingly, night trains are coming back. New routes have opened between major cities, old ones have been restored, and some companies have ordered modern carriages with comfortable beds and private bathrooms. What explains this change?

The most important factor is concern about the environment. A journey by train produces only a fraction of the greenhouse gases of the same journey by air, and a growing number of travellers want to reduce the impact of their trips. Some governments have encouraged the change by supporting new services or by making short flights less attractive where a reasonable rail alternative exists.

Night trains also have practical advantages. A traveller who takes a morning flight must often get up very early, travel to an airport outside the city and arrive well before departure. A night train, by contrast, leaves from the city centre in the evening and arrives in another city centre in the morning, saving the cost of a hotel. For many travellers, the journey itself becomes part of the experience rather than time to be wasted. Passengers can read, talk to fellow travellers or simply watch the landscape go by before going to sleep, something that is impossible in the crowded cabin of a plane.

Nevertheless, the challenges are serious. Night trains carry far fewer passengers than day trains of the same length, because beds take up more space than seats, so tickets can be expensive. Each country has its own railway rules and its own charges for using the tracks, which makes running trains across borders complicated. Old carriages break down, and new ones are costly and slow to build. Several new services have been delayed or cancelled for these reasons.

Whether night trains will become a normal way to travel or remain a choice for a minority depends largely on these practical matters. If ticket prices can be brought closer to those of flights and journeys made more reliable, many experts believe the demand is there. The romance of travel by night, it seems, has never really gone away.`,
      grammar: facts,
      questions: [
        [
          ["Why did many night trains disappear in the early years of this century?", "本世纪初许多夜间列车为什么消失了？"],
          ["Flights were cheap and quick, and the trains cost a lot to run.", "航班便宜又快，而列车运营成本高。"],
          [
            ["Passengers found the cabins too small.", "乘客觉得车厢太小。"],
            ["Governments banned trains from crossing borders.", "政府禁止列车跨越国境。"],
            ["Travellers became worried about the environment.", "旅客开始担心环境问题。"],
          ],
          [
            "The text says cheap flights were faster and the railway companies found the trains expensive to run.",
            "文中说廉价航班更快，而铁路公司觉得运营这些列车成本太高。",
          ],
        ],
        [
          ["What is the most important reason for the return of night trains?", "夜间列车回归最重要的原因是什么？"],
          ["Concern about the environmental impact of travel.", "对出行环境影响的关注。"],
          [
            ["New carriages with private bathrooms.", "带独立卫生间的新车厢。"],
            ["A fall in the price of train tickets.", "火车票价格的下降。"],
            ["The closing of airports outside cities.", "城外机场的关闭。"],
          ],
          ['The text names concern about the environment as "the most important factor".', "文中称对环境的关注是“最重要的因素”。"],
        ],
        [
          ["What advantage of night trains does the fourth paragraph mention?", "第四段提到了夜间列车的什么优点？"],
          ["They go from one city centre to another and save a night in a hotel.", "它们从一个市中心开到另一个市中心，还省了一晚住宿。"],
          [
            ["They are faster than morning flights.", "它们比早班航班快。"],
            ["They are cheaper than all flights.", "它们比所有航班都便宜。"],
            ["They allow passengers to get up very early.", "它们让乘客可以很早起床。"],
          ],
          [
            'A night train leaves from the city centre in the evening, arrives in another centre in the morning, and saves "the cost of a hotel".',
            "夜间列车晚上从市中心出发，早上到达另一个市中心，省下了“住酒店的费用”。",
          ],
        ],
        [
          ["Why can tickets for night trains be expensive?", "夜间列车的票价为什么可能很贵？"],
          ["Beds take more space than seats, so fewer passengers can travel.", "床铺比座位占地方，所以能乘车的人更少。"],
          [
            ["The trains travel more slowly than day trains.", "这些列车比日间列车慢。"],
            ["Passengers must also pay for a hotel.", "乘客还得付酒店的钱。"],
            ["Governments add a tax to every ticket.", "政府在每张票上加税。"],
          ],
          [
            'The text says night trains carry far fewer passengers "because beds take up more space than seats, so tickets can be expensive".',
            "文中说夜间列车载客少得多，“因为床铺比座位占地方，所以票价可能很贵”。",
          ],
        ],
        [
          ["What is the writer's attitude towards the future of night trains?", "作者对夜间列车的前景持什么态度？"],
          ["Hopeful, but aware that practical problems must be solved.", "抱有希望，但清楚实际问题必须解决。"],
          [
            ["Certain that they will replace flights.", "确信它们会取代航班。"],
            ["Doubtful that anyone wants them.", "怀疑有人想坐它们。"],
            ["Uninterested in whether they succeed.", "不关心它们能否成功。"],
          ],
          [
            'The writer says their future depends on practical matters and that, if prices and reliability improve, "the demand is there".',
            "作者说它们的前景取决于实际问题，如果价格和可靠性得到改善，“需求是存在的”。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-6-reading-the-limits-of-praise",
      title: ["The Limits of Praise", "表扬的局限"],
      body: `Parents and teachers have long been told that praise is good for children. Telling a child that he or she is clever, the reasoning goes, builds confidence, and confident children learn better. In recent decades, however, researchers have found that the effect of praise depends very much on what is praised.

In a series of well-known experiments, children were given a set of puzzles to solve. Afterwards, some were praised for their intelligence, with words such as "You must be smart at this", while others were praised for their effort: "You must have worked hard." The children were then offered a choice between a harder set of puzzles and an easier one.

The results were striking. Most of the children praised for intelligence chose the easier puzzles, while most of those praised for effort chose the harder ones. When all the children were later given very difficult puzzles, those praised for intelligence enjoyed them less and gave up sooner. In a final, easier round, their scores actually fell, while those of the children praised for effort rose.

The researchers' explanation was that praise for intelligence teaches children that ability is fixed: either you are clever or you are not. Difficult problems then become a threat, because failing might show that you are not clever after all. Praise for effort, by contrast, suggests that ability can grow, so that difficulty becomes a chance to learn rather than a test of worth.

These findings became very popular, and schools in many countries introduced lessons to teach children that their abilities could develop. Later studies, however, produced more mixed results. Some found that such lessons had only small effects on average, and others failed to repeat the original findings. The idea is not wrong, it seems, but simple messages about effort are unlikely to transform a child's learning on their own. Researchers have also pointed out that the original message was sometimes misunderstood, with adults praising effort while ignoring whether the child was actually learning anything.

What, then, should adults say? Most researchers agree that praise works best when it is specific and sincere. Rather than a general "Well done", it helps to name what the child actually did: the strategy they tried, the mistake they corrected or the progress they made. Praise for effort that achieved nothing can ring hollow; children notice when they are being praised for little. The aim is not to praise more or less but to praise in a way that helps children see how to improve.`,
      grammar: reasons,
      questions: [
        [
          ["What were the children offered after they were praised?", "孩子们受到表扬后可以选择什么？"],
          ["A choice between harder and easier puzzles.", "在较难和较易的谜题之间选择。"],
          [
            ["A reward for solving the puzzles.", "解出谜题的奖励。"],
            ["A chance to praise other children.", "表扬其他孩子的机会。"],
            ["A rest before the next round.", "下一轮之前的休息。"],
          ],
          [
            'The text says the children "were then offered a choice between a harder set of puzzles and an easier one".',
            "文中说孩子们“接着可以在一组较难和一组较易的谜题之间选择”。",
          ],
        ],
        [
          [
            "How did the children praised for intelligence do in the final, easier round?",
            "被表扬聪明的孩子在最后较容易的一轮中表现如何？",
          ],
          ["Their scores fell.", "他们的分数下降了。"],
          [
            ["Their scores rose sharply.", "他们的分数大幅上升。"],
            ["They did as well as before.", "他们和之前做得一样好。"],
            ["They refused to take part.", "他们拒绝参加。"],
          ],
          [
            'The text says that in the final round "their scores actually fell", while those of the children praised for effort rose.',
            "文中说在最后一轮“他们的分数反而下降了”，而被表扬努力的孩子分数上升了。",
          ],
        ],
        [
          [
            "According to the researchers, why might praise for intelligence make difficult problems a threat?",
            "根据研究者的解释，为什么表扬聪明会使难题变成威胁？",
          ],
          ["Failing could seem to show that the child is not clever after all.", "失败似乎会证明孩子其实并不聪明。"],
          [
            ["Clever children find difficult problems boring.", "聪明的孩子觉得难题无聊。"],
            ["Difficult problems take too much time to solve.", "难题要花太多时间去解。"],
            ["Adults stop praising children who fail.", "大人不再表扬失败的孩子。"],
          ],
          [
            'Praise for intelligence teaches that ability is fixed, so "failing might show that you are not clever after all".',
            "表扬聪明会让孩子认为能力是固定的，于是“失败可能说明你其实并不聪明”。",
          ],
        ],
        [
          ["What does the fifth paragraph suggest about the later studies?", "第五段对后来的研究暗示了什么？"],
          ["They showed the original idea to be less powerful than many had thought.", "它们表明最初的观点没有很多人想的那么有力。"],
          [
            ["They proved that the original findings were completely wrong.", "它们证明最初的发现完全错误。"],
            ["They found even larger effects than the original experiments.", "它们发现的效果比最初的实验还大。"],
            ["They were carried out only in a single country.", "它们只在一个国家开展。"],
          ],
          [
            'The later studies found only small effects on average, and "the idea is not wrong ... but simple messages about effort are unlikely to transform a child\'s learning on their own".',
            "后来的研究发现平均效果很小，“这个观点并没有错……但关于努力的简单说法本身不太可能改变孩子的学习”。",
          ],
        ],
        [
          ["What kind of praise does the writer recommend?", "作者推荐什么样的表扬？"],
          ["Specific praise for what the child actually did.", "针对孩子实际做法的具体表扬。"],
          [
            ["Frequent praise for the child's intelligence.", "经常表扬孩子聪明。"],
            ['General praise such as "Well done".', "像“做得好”这样笼统的表扬。"],
            ["Praise for effort whatever the result.", "不论结果如何都表扬努力。"],
          ],
          [
            'The writer says praise works best when it is specific and sincere and helps to "name what the child actually did".',
            "作者说表扬具体而真诚时效果最好，要“说出孩子实际做了什么”。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-6-reading-why-we-trust-online-reviews",
      title: ["Why We Trust Online Reviews", "我们为什么相信网上评论"],
      body: `Before booking a hotel, choosing a restaurant or buying a new phone, most people now read what other customers have written online. Surveys suggest that the great majority of shoppers consult reviews before a purchase, and many say they trust them as much as advice from friends. Why should we place so much faith in the opinions of strangers?

Part of the answer is that reviews seem independent. An advertisement is written by a company that wants to sell something; a review appears to come from an ordinary customer with nothing to gain. Reviews also offer a kind of safety in numbers. A single opinion may be unreliable, but when hundreds of people give a product four or five stars, it seems reasonable to conclude that it is good. Reviews also contain details that advertisements leave out, such as how noisy a hotel room is at night or how long the battery of a phone really lasts.

Yet this trust is not always deserved. Because reviews influence sales so strongly, some businesses pay for positive ones or offer free products in exchange for them, and some write negative reviews of their competitors. Studies have estimated that a significant share of reviews on some websites are not genuine, although the exact figure is hard to know.

Even genuine reviews can mislead. People who are very pleased or very angry are much more likely to write a review than those who are simply satisfied, so the opinions we read are not a fair sample of all customers. Early reviews can also shape later ones: readers who see that others loved a product may rate it more highly themselves.

How, then, should we use reviews? Experts suggest several strategies. Rather than looking only at the average score, read a range of reviews, especially the detailed ones in the middle. Be cautious about reviews that are very short, very similar to each other or all posted within a few days. Pay attention to what reviewers actually say: a complaint that the hotel is far from the beach matters only if you care about the beach.

Many websites are now working to detect false reviews, and some countries have made them illegal, with heavy fines for businesses that post them. But no system is perfect. Reviews remain a useful source of information, provided we read them as we would read any other: with interest, but also with a healthy degree of doubt.`,
      grammar: reasons,
      questions: [
        [
          ["What do surveys suggest about online reviews?", "调查对网上评论有什么发现？"],
          [
            "Most shoppers read them and many trust them as much as friends' advice.",
            "大多数购物者会看评论，很多人像信任朋友的建议一样信任它们。",
          ],
          [
            ["Few shoppers read them before buying.", "很少有购物者在购买前看评论。"],
            ["Most shoppers write a review after buying.", "大多数购物者购买后都会写评论。"],
            ["Shoppers trust them less than advertisements.", "购物者对它们的信任不如对广告。"],
          ],
          [
            'The text says the great majority of shoppers consult reviews, and many trust them "as much as advice from friends".',
            "文中说绝大多数购物者会参考评论，很多人对它们的信任“和对朋友建议的信任一样”。",
          ],
        ],
        [
          ['What does the writer mean by "safety in numbers"?', "作者说的“人多保险”是什么意思？"],
          ["Many similar opinions seem more reliable than a single one.", "许多相似的意见似乎比一条意见更可靠。"],
          [
            ["Large companies are safer to buy from.", "从大公司买东西更安全。"],
            ["Products with many buyers are cheaper.", "买的人多的产品更便宜。"],
            ["Reviews with many words are more accurate.", "字数多的评论更准确。"],
          ],
          [
            "The writer explains that one opinion may be unreliable, but when hundreds of people give high ratings, the product seems good.",
            "作者解释说，一条意见可能不可靠，但几百人都给了高分时，产品就显得不错。",
          ],
        ],
        [
          ['Why are the opinions we read "not a fair sample of all customers"?', "为什么我们读到的意见“不能公平地代表所有顾客”？"],
          ["Customers with strong feelings are more likely to write reviews.", "感受强烈的顾客更可能写评论。"],
          [
            ["Companies delete all the negative reviews.", "公司删除了所有差评。"],
            ["Only early customers are allowed to write reviews.", "只有早期顾客可以写评论。"],
            ["Most reviews are written by competitors.", "大多数评论是竞争对手写的。"],
          ],
          [
            "The text says very pleased or very angry people are much more likely to write a review than those who are simply satisfied.",
            "文中说非常满意或非常生气的人比一般满意的人更可能写评论。",
          ],
        ],
        [
          ["Which piece of advice does the writer give?", "作者给出了哪条建议？"],
          ["Read a range of reviews, including detailed ones in the middle.", "阅读各种评论，包括中间那些详细的评论。"],
          [
            ["Look only at the average score.", "只看平均分。"],
            ["Trust reviews that are short and similar.", "相信简短而相似的评论。"],
            ["Ignore what reviewers say about places.", "不理会评论者对地点的评价。"],
          ],
          [
            'Experts suggest reading "a range of reviews, especially the detailed ones in the middle", rather than only the average score.',
            "专家建议阅读“各种评论，尤其是中间那些详细的”，而不是只看平均分。",
          ],
        ],
        [
          ["What is the writer's main purpose in the passage?", "作者写这篇文章的主要目的是什么？"],
          ["To explain why reviews are trusted and how to read them with care.", "解释人们为什么相信评论，以及怎样谨慎地阅读评论。"],
          [
            ["To persuade readers never to trust online reviews.", "说服读者永远不要相信网上评论。"],
            ["To advertise a website that detects false reviews.", "为一个识别虚假评论的网站做广告。"],
            ["To describe how hotels win good reviews.", "描述酒店怎样赢得好评。"],
          ],
          [
            'The writer explains the reasons for trust, the ways reviews mislead and strategies for using them, ending with reading them "with a healthy degree of doubt".',
            "作者说明了信任的原因、评论误导人的方式和使用评论的方法，最后建议“带着适度的怀疑”去读。",
          ],
        ],
      ],
    }),
  ],
};
