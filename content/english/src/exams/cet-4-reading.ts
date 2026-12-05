// The reading unit of CET-4, careful reading: six texts of 300 to 350 words in the words of B2 and below, each with
// five multiple-choice questions on details, inferences, the writer's view and the meaning of words, as the paper
// sets them. Every text is written for this course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/b2/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const facts = ["main-idea", "supporting-details"];
const reasons = ["making-inferences", "authors-purpose"];

/** cet4Reading is the reading unit of the CET-4 course. */
export const cet4Reading: ReadingUnitDef = {
  id: "cet-4-reading",
  title: t("CET-4 Careful Reading", "四级仔细阅读"),
  passages: [
    passage({
      id: "cet-4-reading-the-value-of-boredom",
      title: ["The Value of Boredom", "无聊的价值"],
      body: `Most of us try hard to avoid boredom. The moment we have nothing to do, while waiting for a bus or standing in a queue, we reach for our phones. Yet a number of psychologists now argue that boredom is not something to escape but something we need.

Their reasoning is simple. When the mind is not busy with a task, it begins to wander. It connects memories, imagines the future and plays with ideas. This is exactly the state in which many people report their most creative thoughts. In one well-known experiment, people who first did a dull task, copying numbers from a telephone book, later came up with more original uses for a pair of plastic cups than people who had not been bored.

Boredom may also push us to change our lives. The uncomfortable feeling tells us that what we are doing has no meaning for us, and it encourages us to look for something better: a new hobby, a new goal or a new job. Seen in this way, boredom is a signal, much like hunger or pain.

The problem is that we rarely allow ourselves to feel it. Phones offer an endless supply of short entertainment, and every empty minute can be filled. As a result, the mind never wanders, and the signal is never heard. Some researchers worry that children, who grow up with screens always within reach, may never learn how to amuse themselves.

None of this means we should seek out boredom for its own sake. Long periods of it, especially in work that we cannot change, can be harmful. But the next time you find yourself with nothing to do, you might try leaving your phone in your pocket. You may be surprised by where your thoughts take you.`,
      grammar: reasons,
      questions: [
        [
          ["What do many people do when they feel bored, according to the first paragraph?", "根据第一段，很多人感到无聊时会怎么做？"],
          ["Pick up their phones.", "拿起手机。"],
          [
            ["Start a new hobby.", "开始一项新爱好。"],
            ["Talk to strangers.", "和陌生人聊天。"],
            ["Read a book.", "读一本书。"],
          ],
          [
            'The text says that "the moment we have nothing to do ... we reach for our phones".',
            "文中说“一旦无事可做……我们就伸手拿手机”。",
          ],
        ],
        [
          ["What did the experiment with plastic cups show?", "关于塑料杯的实验说明了什么？"],
          ["People who had been bored thought of more original ideas.", "感到过无聊的人想出了更有新意的点子。"],
          [
            ["Copying numbers is good training for the memory.", "抄写数字是很好的记忆训练。"],
            ["Bored people are less able to finish tasks.", "无聊的人更难完成任务。"],
            ["Plastic cups have very few uses.", "塑料杯的用途很少。"],
          ],
          [
            "Those who first did the dull task later found more original uses for the cups than those who had not been bored.",
            "先做了枯燥任务的人，后来想出的杯子用途比没有感到无聊的人更有新意。",
          ],
        ],
        [
          ["Why does the writer compare boredom to hunger or pain?", "作者为什么把无聊比作饥饿或疼痛？"],
          ["Because all of them tell us that something needs to change.", "因为它们都在提示我们需要改变些什么。"],
          [
            ["Because all of them are harmful to health.", "因为它们都有害健康。"],
            ["Because all of them can be cured by doctors.", "因为它们都能由医生治好。"],
            ["Because all of them are felt mostly by children.", "因为主要是孩子会感到它们。"],
          ],
          [
            "Boredom tells us that what we are doing has no meaning and pushes us to look for something better; it is a signal, as hunger and pain are.",
            "无聊告诉我们正在做的事没有意义，促使我们去寻找更好的事；它和饥饿、疼痛一样是一种信号。",
          ],
        ],
        [
          ["What are some researchers worried about?", "一些研究者担心什么？"],
          ["Children may never learn to entertain themselves.", "孩子们可能永远学不会自己找乐子。"],
          [
            ["Children spend too little time on screens.", "孩子们看屏幕的时间太少。"],
            ["Phones are becoming too expensive.", "手机变得太贵了。"],
            ["Adults are more bored than ever before.", "成年人比以往任何时候都更无聊。"],
          ],
          [
            'The text says children who always have screens nearby "may never learn how to amuse themselves".',
            "文中说，身边总有屏幕的孩子“可能永远学不会自娱自乐”。",
          ],
        ],
        [
          ["What is the writer's advice in the last paragraph?", "作者在最后一段提出了什么建议？"],
          ["Let your mind wander instead of using your phone.", "不用手机，让思绪自由飘荡。"],
          [
            ["Look for boring jobs on purpose.", "故意去找无聊的工作。"],
            ["Avoid all kinds of entertainment.", "避免一切娱乐。"],
            ["Spend long periods doing nothing.", "长时间什么都不做。"],
          ],
          [
            "The writer warns that long periods of boredom can be harmful, but suggests leaving the phone in your pocket the next time you have nothing to do.",
            "作者提醒长时间的无聊可能有害，但建议下次无事可做时把手机留在口袋里。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-4-reading-cities-for-walking",
      title: ["Cities for Walking", "适合步行的城市"],
      body: `For most of the last century, cities were designed around the car. Wide roads cut through old neighbourhoods, shopping centres were built far from where people lived, and walking became something people did only between the car park and the door. Today, a growing number of planners believe this was a mistake.

The case for cities that are good for walking rests on several benefits. The first is health. People who live in areas where shops, schools and parks are within walking distance walk more, without even trying, and they are less likely to be overweight. The second is the environment: every short trip made on foot instead of by car means less traffic and cleaner air.

There are economic benefits too. Studies in several cities have found that people who arrive on foot visit local shops more often than drivers and spend more money there over a month, even if they spend less on each visit. Streets full of people also feel safer, which attracts more visitors and businesses.

Making a city good for walking is not only a matter of building pavements. People will walk only if the walk is safe, interesting and not too long. This means slowing traffic, planting trees for shade, putting benches along the way and mixing homes, shops and offices so that daily needs are close by.

Some changes have been dramatic. A number of cities have closed main streets to cars and turned them into squares. At first, shop owners often protest, fearing that they will lose customers. In many cases, however, their sales have risen after the change.

Of course, not every trip can be made on foot, and people in the countryside still need cars. But in cities, where most of the world's people now live, planners are learning an old lesson again: cities are for people, not for cars.`,
      grammar: facts,
      questions: [
        [
          ["What does the writer think about the way cities were planned in the last century?", "作者怎样看待上个世纪的城市规划方式？"],
          ["It gave too much importance to cars.", "它过于重视汽车。"],
          [
            ["It made walking easier.", "它让步行更容易了。"],
            ["It protected old neighbourhoods.", "它保护了老街区。"],
            ["It put shops close to homes.", "它把商店建得离住宅很近。"],
          ],
          [
            "Cities were designed around the car, and many planners now believe this was a mistake.",
            "城市是围绕汽车设计的，现在很多规划者认为这是一个错误。",
          ],
        ],
        [
          ["What do studies say about shoppers who come on foot?", "研究对步行而来的顾客有什么发现？"],
          ["They spend more in a month than drivers do.", "他们一个月花的钱比开车来的人多。"],
          [
            ["They spend more on each visit than drivers.", "他们每次花的钱比开车来的人多。"],
            ["They visit shops less often than drivers.", "他们去商店的次数比开车来的人少。"],
            ["They prefer large shopping centres.", "他们更喜欢大型购物中心。"],
          ],
          [
            "People on foot visit local shops more often and spend more over a month, even if they spend less on each visit.",
            "步行者光顾本地商店更频繁，一个月花的钱更多，尽管每次花得少一些。",
          ],
        ],
        [
          ["According to the fourth paragraph, what makes people willing to walk?", "根据第四段，什么能让人们愿意步行？"],
          ["A walk that is safe, pleasant and short enough.", "一段安全、舒适而且不太长的路。"],
          [
            ["Wide roads with fast traffic.", "车流快速的宽阔道路。"],
            ["Shops that are far from homes.", "离住宅很远的商店。"],
            ["New pavements and nothing more.", "只修新的人行道。"],
          ],
          [
            'People will walk "only if the walk is safe, interesting and not too long", which needs more than pavements.',
            "人们“只有在路途安全、有趣而且不太长时”才会步行，这不是只修人行道就能做到的。",
          ],
        ],
        [
          ["What often happens when a main street is closed to cars?", "主街禁止汽车通行后常常会怎样？"],
          ["Shop owners first complain, but later their sales go up.", "店主起初抗议，后来销售额却上升了。"],
          [
            ["Shops lose most of their customers.", "商店失去了大部分顾客。"],
            ["Traffic becomes worse in the area.", "这一带的交通变得更糟。"],
            ["The street is soon opened to cars again.", "这条街很快又允许汽车通行。"],
          ],
          [
            "Shop owners often protest at first, fearing they will lose customers, but in many cases their sales have risen afterwards.",
            "店主们起初常常抗议，担心失去顾客，但在很多情况下，之后他们的销售额上升了。",
          ],
        ],
        [
          ["What is the main idea of the passage?", "这篇文章的主旨是什么？"],
          ["Cities should be planned for people on foot.", "城市应该为步行的人来规划。"],
          [
            ["People in the countryside should stop driving.", "乡村居民应该停止开车。"],
            ["Shopping centres are bad for health.", "购物中心有害健康。"],
            ["Cars will soon disappear from cities.", "汽车很快会从城市中消失。"],
          ],
          [
            'The passage gives the health, environmental and economic benefits of cities that are good for walking and ends: "cities are for people, not for cars".',
            "文章讲了适合步行的城市在健康、环境和经济方面的好处，结尾说“城市是为人而建的，不是为汽车”。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-4-reading-learning-by-teaching",
      title: ["Learning by Teaching", "以教促学"],
      body: `Teachers have long said, half seriously, that the best way to learn something is to teach it. Research now suggests that the saying contains a good deal of truth.

In a series of studies, students were asked to learn a short text. Some were told they would be tested on it later; others were told they would have to teach it to another student. In fact, none of them taught anyone; all of them simply took the same test. Yet those who expected to teach remembered more and understood the main ideas better.

Why should this be so? One explanation is that people prepare differently when they expect to teach. Instead of trying to memorise facts, they look for the structure of the material, asking what is most important and how the parts fit together. They also think about questions a learner might ask, which makes them notice the gaps in their own understanding.

The benefits grow when people actually teach. Explaining an idea out loud forces us to put it into our own words, and we quickly discover what we cannot explain. When the learner looks confused, we must find another way to say it, and in doing so we understand it more deeply ourselves.

This effect has practical uses. Some schools ask older students to help younger ones with reading or mathematics, and both groups often improve. University students who form study groups and take turns explaining topics to one another tend to do better in exams than those who only reread their notes.

You do not even need a real learner. Some people explain what they have learned to an imaginary student, or record themselves giving a short lesson. The key is to move from taking information in to giving it out, because that is when real learning happens.`,
      grammar: reasons,
      questions: [
        [
          ["What was surprising about the students who expected to teach?", "预期要去教别人的学生有什么令人意外之处？"],
          ["They learned better although they never taught anyone.", "他们虽然没有真的教任何人，却学得更好。"],
          [
            ["They taught other students very well.", "他们把别的学生教得很好。"],
            ["They took a harder test than the others.", "他们参加的考试比别人难。"],
            ["They remembered less than the others.", "他们记住的比别人少。"],
          ],
          [
            "None of them actually taught; they took the same test, yet those who expected to teach remembered and understood more.",
            "他们其实都没有教人，参加的是同样的考试，但预期要教别人的学生记得更多、理解得更好。",
          ],
        ],
        [
          ["How do people prepare when they expect to teach?", "人们预期要教别人时会怎样准备？"],
          ["They look for how the material is organised.", "他们寻找材料的结构。"],
          [
            ["They try to memorise every fact.", "他们努力记住每个事实。"],
            ["They read the text many times quickly.", "他们快速地把文章读很多遍。"],
            ["They ask a teacher for the answers.", "他们向老师要答案。"],
          ],
          [
            "Instead of memorising facts, they look for the structure of the material: what matters most and how the parts fit together.",
            "他们不是去记事实，而是寻找材料的结构：什么最重要，各部分如何联系在一起。",
          ],
        ],
        [
          ["According to the fourth paragraph, what happens when a learner looks confused?", "根据第四段，学习者显得困惑时会发生什么？"],
          ["The teacher has to explain in a new way and understands better.", "讲解的人必须换一种说法，自己也理解得更深。"],
          [
            ["The teacher gives up and moves on.", "讲解的人放弃并继续往下讲。"],
            ["The learner is asked to leave the group.", "学习者被要求离开小组。"],
            ["The teacher repeats the same words more loudly.", "讲解的人更大声地重复同样的话。"],
          ],
          [
            "We must find another way to say it, and in doing so we understand it more deeply ourselves.",
            "我们必须找另一种说法，而在这样做的过程中，我们自己也理解得更深。",
          ],
        ],
        [
          ["What is true of university study groups, according to the passage?", "根据文章，大学学习小组有什么特点？"],
          ["Members who explain topics to each other do better in exams.", "互相讲解的成员考试成绩更好。"],
          [
            ["They are less useful than rereading notes.", "它们不如重读笔记有用。"],
            ["They help only the weakest students.", "它们只帮助最差的学生。"],
            ["They are used mainly by younger students.", "主要是年龄小的学生使用它们。"],
          ],
          [
            "Students who take turns explaining topics to one another tend to do better than those who only reread their notes.",
            "轮流互相讲解的学生，成绩往往比只重读笔记的学生好。",
          ],
        ],
        [
          ["What is the key to learning, according to the last paragraph?", "根据最后一段，学习的关键是什么？"],
          ["Giving information out, not only taking it in.", "把知识讲出来，而不只是接收。"],
          [
            ["Finding a real student to teach.", "找一个真正的学生来教。"],
            ["Recording every lesson you attend.", "把每节课都录下来。"],
            ["Reading as much as possible.", "尽可能多地阅读。"],
          ],
          [
            "You do not need a real learner; the key is to move from taking information in to giving it out.",
            "你不需要真正的学习者；关键是从接收信息转向输出信息。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-4-reading-the-rise-of-second-hand",
      title: ["The Rise of Second-Hand Shopping", "二手购物的兴起"],
      body: `Not long ago, buying used clothes or furniture was something people did only when they could not afford anything new. Today, it has become fashionable. Online platforms for used goods are growing quickly, and many young shoppers say they would rather buy a used item than a new one.

Price is part of the reason. A used coat or bicycle can cost half or less of its original price, and for students and young workers with limited budgets, that difference matters. But many buyers say that saving money is not their main motive.

For a growing number, the environment comes first. Making new clothes uses large amounts of water and energy, and much of what is bought is worn only a few times before being thrown away. Buying used goods keeps goods in use for longer and reduces the demand for new production. Some shoppers describe it as a way to enjoy fashion without feeling guilty.

Others are attracted by the search itself. Markets for used goods are full of surprises, from old jackets of excellent quality to unusual items no longer made. Finding something special among ordinary goods gives shoppers a sense of achievement that a normal shop cannot offer.

The trend has been noticed by businesses. Some well-known brands now buy back their own used products, repair them and sell them again. Others offer to rent clothes for special occasions instead of selling them.

Buying used goods is not without problems. Buyers cannot always be sure of the condition of an item, and some online sellers are not honest about their goods. Platforms are responding with checks and return policies. Still, the shift in attitude seems likely to last. For many young people, an item with a past is no longer second best; it is a smart and responsible choice.`,
      grammar: facts,
      questions: [
        [
          ["How was second-hand shopping seen in the past?", "过去人们怎样看待二手购物？"],
          ["As something for people with little money.", "那是没钱的人才做的事。"],
          [
            ["As a fashionable hobby.", "一种时髦的爱好。"],
            ["As a way to protect the environment.", "一种保护环境的方式。"],
            ["As a popular online activity.", "一种流行的网上活动。"],
          ],
          [
            "Not long ago, people bought second-hand goods only when they could not afford anything new.",
            "不久以前，人们只有在买不起新东西时才会买二手货。",
          ],
        ],
        [
          ["What do many buyers say about price?", "很多买家怎样看待价格？"],
          ["It is not the main reason they buy second-hand.", "它不是他们买二手货的主要原因。"],
          [
            ["It is the only reason they buy second-hand.", "它是他们买二手货的唯一原因。"],
            ["Second-hand goods are too expensive.", "二手货太贵了。"],
            ["New goods are better value.", "新货更划算。"],
          ],
          ['The text says "many buyers say that saving money is not their main motive".', "文中说“很多买家表示省钱不是他们的主要动机”。"],
        ],
        [
          ["Why does buying second-hand help the environment?", "为什么买二手货有利于环境？"],
          ["It means fewer new goods need to be made.", "这意味着需要生产的新产品更少。"],
          [
            ["Used clothes need less washing.", "旧衣服需要洗的次数更少。"],
            ["Second-hand shops use less energy.", "二手商店用电更少。"],
            ["Old clothes are made of better materials.", "旧衣服的材料更好。"],
          ],
          [
            "Buying used goods keeps goods in use for longer and reduces the demand for new production, which uses much water and energy.",
            "买二手货让物品使用得更久，减少了对新产品的需求，而生产新产品要耗费大量的水和能源。",
          ],
        ],
        [
          ["What have some brands started to do?", "一些品牌开始做什么？"],
          ["Buy back, repair and resell their used products.", "回收、修理并再次出售自己的旧产品。"],
          [
            ["Stop selling new clothes altogether.", "完全停止出售新衣服。"],
            ["Open second-hand markets in the street.", "在街上开设二手市场。"],
            ["Lower the price of all their goods.", "降低所有商品的价格。"],
          ],
          [
            "Some well-known brands now buy back their own used products, repair them and sell them again.",
            "一些知名品牌现在回购自己的旧产品，修理后再次出售。",
          ],
        ],
        [
          ["What does the writer believe about the future of second-hand shopping?", "作者认为二手购物的未来会怎样？"],
          ["It is likely to remain popular.", "它可能会一直受欢迎。"],
          [
            ["It will disappear because of dishonest sellers.", "它会因为不诚实的卖家而消失。"],
            ["It will be used only by students.", "只有学生会使用它。"],
            ["It will replace all new shopping.", "它将取代所有的新品购物。"],
          ],
          ['Despite the problems, "the shift in attitude seems likely to last".', "尽管存在问题，“这种态度的转变似乎会持续下去”。"],
        ],
      ],
    }),
    passage({
      id: "cet-4-reading-why-we-procrastinate",
      title: ["Why We Put Things Off", "我们为什么拖延"],
      body: `Almost everyone has done it: a report is due next week, but instead of starting, we clean the room, check messages or watch just one more video. Putting things off, or procrastination, is often seen as a sign of laziness. Psychologists, however, say the real cause is usually something else.

According to recent research, procrastination is mainly a problem of feelings, not of time. We delay tasks that make us feel bad: tasks that are boring, difficult or likely to show that we are not as good as we hope. Avoiding the task makes the bad feeling go away for a while, so the brain learns to repeat the habit.

This explains why people who care a great deal about doing well often procrastinate the most. A student who fears producing a poor essay may find it easier not to start at all. As long as the essay is not written, it cannot be judged.

Sadly, the relief is short. As the deadline comes closer, stress grows, and the work done at the last minute is often worse than it could have been. Studies have linked long-term procrastination with poorer health and lower grades.

So what helps? Since the problem is emotional, simply making a better timetable is rarely enough. Experts suggest making the first step very small: write one sentence, open the book, or work for just five minutes. Once started, people usually find the task less unpleasant than they feared and continue.

It also helps to be kind to yourself. People who forgive themselves for putting things off in the past procrastinate less in the future, perhaps because they feel less anxious about failing again. Blaming yourself, by contrast, only adds to the bad feelings that caused the delay in the first place.`,
      grammar: reasons,
      questions: [
        [
          ["What do psychologists say about the cause of procrastination?", "心理学家怎样看待拖延的原因？"],
          ["It is usually not laziness.", "它通常不是因为懒惰。"],
          [
            ["It is always caused by laziness.", "它总是由懒惰引起的。"],
            ["It is caused by too much free time.", "它是由空闲时间太多引起的。"],
            ["It is caused by poor timetables.", "它是由时间表安排不好引起的。"],
          ],
          [
            "Procrastination is often seen as laziness, but psychologists say the real cause is usually something else.",
            "拖延常被看作懒惰，但心理学家说真正的原因通常是别的东西。",
          ],
        ],
        [
          ["Why does the brain learn to repeat the habit of delay?", "为什么大脑会学会反复拖延？"],
          ["Avoiding the task removes a bad feeling for a while.", "回避任务能暂时消除不好的感受。"],
          [
            ["Delaying a task makes it easier.", "拖延会让任务变得更容易。"],
            ["People enjoy working under stress.", "人们喜欢在压力下工作。"],
            ["The task disappears if it is delayed.", "任务拖着就会消失。"],
          ],
          [
            "Avoiding the task makes the bad feeling go away for a while, so the brain learns to repeat it.",
            "回避任务能让不好的感受暂时消失，所以大脑学会了重复这样做。",
          ],
        ],
        [
          ["Why may a student who wants to do well delay writing an essay?", "为什么一个想取得好成绩的学生可能会拖着不写论文？"],
          ["An essay that is not written cannot be judged.", "没写出来的论文就不会被评判。"],
          [
            ["The student does not care about grades.", "这个学生不在乎成绩。"],
            ["The student has already finished it.", "这个学生已经写完了。"],
            ["The essay is too easy to start.", "这篇论文太容易开头。"],
          ],
          [
            "A student who fears a poor essay may not start, because as long as the essay is unwritten, it cannot be judged.",
            "害怕写不好的学生可能干脆不开始，因为只要论文还没写，就不会被评判。",
          ],
        ],
        [
          ["What do experts suggest to stop procrastinating?", "专家建议怎样克服拖延？"],
          ["Make the first step very small.", "把第一步定得很小。"],
          [
            ["Work only at the last minute.", "只在最后一刻工作。"],
            ["Make a more detailed timetable.", "制定更详细的时间表。"],
            ["Do the hardest part first.", "先做最难的部分。"],
          ],
          [
            "Since the problem is emotional, a better timetable is rarely enough; experts suggest a very small first step, such as working for five minutes.",
            "由于问题出在情绪上，更好的时间表往往不够；专家建议迈出很小的第一步，比如只做五分钟。",
          ],
        ],
        [
          ["What does the last paragraph suggest about forgiving yourself?", "最后一段对原谅自己有什么看法？"],
          ["It can reduce procrastination in the future.", "它能减少今后的拖延。"],
          [
            ["It makes people lazier.", "它让人更懒。"],
            ["It is less useful than blaming yourself.", "它不如责怪自己有用。"],
            ["It has no effect on behaviour.", "它对行为没有影响。"],
          ],
          [
            "People who forgive themselves for past delays procrastinate less in the future; blaming yourself only adds to the bad feelings.",
            "原谅自己过去拖延的人今后拖延得更少；责怪自己只会加重不好的感受。",
          ],
        ],
      ],
    }),
    passage({
      id: "cet-4-reading-the-power-of-small-talk",
      title: ["The Power of Small Talk", "闲聊的力量"],
      body: `Many people dislike small talk. Chatting about the weather with a neighbour or exchanging a few words with a shop assistant can seem a waste of time, especially for those who prefer deep conversations. Yet research suggests that these brief exchanges matter more than we think.

In one study, people were asked to count how many short conversations they had each day, with friends, colleagues and strangers. On days when they had more of these exchanges, they reported feeling happier and more connected to others. Interestingly, the conversations with people they hardly knew counted as much as those with close friends.

Another experiment took place in coffee shops. Some customers were asked to smile and have a short chat with the person serving them; others were asked to be as quick as possible. Those who chatted left the shop in a better mood and felt a stronger sense of belonging, even though they had spent only a minute or two longer.

Why should such small moments matter? Humans are social animals, and being recognised by others, even briefly, tells us that we are part of a community. Small talk also opens doors. A casual chat with a stranger at a conference can lead to a new job, and a few friendly words with a new classmate can be the start of a friendship.

Many of us avoid talking to strangers because we expect it to be awkward or not welcome. Studies show we are usually wrong: most people enjoy these conversations more than they expected, and the other person enjoys them too.

So the next time you are standing in a lift or waiting for a train, consider saying hello. It costs nothing, and it may do more for your happiness, and someone else's, than you imagine.`,
      grammar: facts,
      questions: [
        [
          ["What did people report on days with more short conversations?", "在短暂交谈更多的日子里，人们有什么感受？"],
          ["They felt happier and closer to others.", "他们感到更快乐，与他人更亲近。"],
          [
            ["They felt more tired than usual.", "他们比平时更累。"],
            ["They had less time for their work.", "他们工作的时间变少了。"],
            ["They preferred to be alone.", "他们更喜欢独处。"],
          ],
          [
            "On days with more of these exchanges, they reported feeling happier and more connected to others.",
            "在这类交谈更多的日子里，他们表示感到更快乐，与他人联系更紧密。",
          ],
        ],
        [
          ["What was interesting about conversations with people they hardly knew?", "与不太熟的人交谈有什么有趣之处？"],
          ["They were as valuable as those with close friends.", "它们和与好友的交谈同样有益。"],
          [
            ["They made people feel worse.", "它们让人感觉更糟。"],
            ["They were longer than other conversations.", "它们比其他交谈时间更长。"],
            ["They were not counted in the study.", "它们没有被计入研究。"],
          ],
          [
            "The conversations with people they hardly knew counted as much as those with close friends.",
            "与几乎不认识的人的交谈，作用和与好友的交谈一样大。",
          ],
        ],
        [
          ["What happened to the customers who chatted in the coffee shop?", "在咖啡店里聊了几句的顾客怎么样了？"],
          ["They left in a better mood.", "他们离开时心情更好。"],
          [
            ["They had to wait much longer.", "他们不得不等更久。"],
            ["They bought more coffee.", "他们买了更多咖啡。"],
            ["They felt more awkward.", "他们感到更尴尬。"],
          ],
          [
            "Those who chatted left in a better mood and felt a stronger sense of belonging, though they spent only a minute or two longer.",
            "聊了几句的人离开时心情更好，归属感更强，尽管只多花了一两分钟。",
          ],
        ],
        [
          ["Why do many people avoid talking to strangers?", "为什么很多人不愿和陌生人交谈？"],
          ["They expect it to be uncomfortable.", "他们以为会很尴尬。"],
          [
            ["They have been told not to.", "有人叫他们不要这样做。"],
            ["They have no time at all.", "他们根本没有时间。"],
            ["Strangers never answer them.", "陌生人从不回应他们。"],
          ],
          [
            "Many people avoid it because they expect it to be awkward or not welcome, though studies show they are usually wrong.",
            "很多人回避是因为以为会尴尬或不受欢迎，但研究表明他们通常想错了。",
          ],
        ],
        [
          ["What is the writer's purpose in this passage?", "作者写这篇文章的目的是什么？"],
          ["To encourage readers to try small talk.", "鼓励读者尝试闲聊。"],
          [
            ["To warn readers about strangers.", "提醒读者提防陌生人。"],
            ["To describe how coffee shops work.", "介绍咖啡店怎样经营。"],
            ["To explain how to have deep conversations.", "说明怎样进行深入的交谈。"],
          ],
          [
            "The writer shows the benefits of brief exchanges and ends by asking readers to say hello the next time they wait for a train.",
            "作者说明了简短交谈的好处，最后请读者下次等火车时打个招呼。",
          ],
        ],
      ],
    }),
  ],
};
