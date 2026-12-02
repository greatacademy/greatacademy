// Grade 10, SL.9-10.3: evaluate a speaker's point of view, reasoning, and use of evidence and rhetoric, identifying any
// fallacious reasoning or exaggerated or distorted evidence. Six recorded speeches by adults, each heard and not seen,
// each with one fallacy and one piece of evidence that is exaggerated or distorted, its flaw audible in the speech.

import type { SpeakerSpec } from "./kit.ts";

/** speakerGrade10 is the speaker topic of grade 10. */
export const speakerGrade10: SpeakerSpec = {
  id: "evaluating-a-recorded-speech",
  title: ["Evaluating a Recorded Speech", "评估演讲录音"],
  summary: [
    "Listen to a recorded speech without the text, judge the speaker's point of view and reasoning, name a fallacy, and catch evidence that is exaggerated or distorted.",
    "不看原文听一段演讲录音，判断讲话人的立场和推理，指出其中的谬误，识别被夸大或歪曲的证据。",
  ],
  intro: [
    "Speeches are built to be heard once and believed. A politician, a spokesperson or an activist speaks with confidence and at speed, and a fallacy or a bent number sounds just as solid as a fair one. Evaluating a speech means listening on two levels at once: to **what** is argued and to **how**. Who is speaking, and what do they stand to gain? Does the reasoning hold, or does it lean on a fallacy? And is the evidence what it seems, or has it been stretched?",
    "演讲本来就是让人听一遍就信服的。政治人物、发言人或活动人士讲得自信而流畅，一个谬误、一个被扭曲的数字，听起来和公正的论证一样扎实。评估演讲要同时在两个层面上听：听**论证了什么**，也听**是怎么论证的**。讲话人是谁，能从中得到什么？推理站得住，还是靠谬误撑着？证据是它看上去的样子，还是被拉伸过了？",
  ],
  prerequisites: ["how-numbers-can-mislead", "logical-fallacies"],
  anchor: "how-numbers-can-mislead",
  steps: [
    {
      id: "point-of-view-and-fallacies-heard",
      title: ["Point of View and Fallacies", "立场与谬误"],
      explanation: [
        "A speaker's **point of view** is where they stand and why: a shop owner arguing against a new tax speaks from her own interest, which does not make her wrong but tells you what to check. Then listen to the **reasoning**. Common fallacies sound like this: a **slippery slope** (*first bike lanes, next a ban on cars*); a **false choice** (*either we build the stadium or the town dies*); an **attack on the person** (*my opponents are just people who hate change*); a **straw man**, which twists the other side's view into one easier to knock down; the **bandwagon** (*millions of teens can't be wrong*); and a **hasty generalization**, a sweeping rule drawn from one case.\n\n> **Watch out.** Name a fallacy by what the reasoning does, not by its topic. A speech about many people is not a bandwagon unless it argues that something is right *because* many people do it.",
        "讲话人的**立场**是指他们站在哪一边、为什么：一位反对新税的店主，是从自身利益出发讲话的，这不说明她错了，但提醒你该核查什么。接着听**推理**。常见的谬误听起来是这样的：**滑坡谬误**（*先修自行车道，接下来就要禁车了*）；**虚假两难**（*要么建体育场，要么小镇完蛋*）；**人身攻击**（*反对我的人不过是讨厌改变*）；**稻草人**，把对方的观点扭曲成更容易驳倒的样子；**从众**（*几百万青少年不会错*）；以及**以偏概全**，从一个例子得出笼统的规律。\n\n> **注意。** 判断谬误要看推理做了什么，而不是看话题。一段讲到很多人的演讲不一定是从众谬误，除非它论证某件事是对的，*理由是*很多人都这样做。",
      ],
      ask: ["Which fallacy does the speaker commit?", "讲话人犯了哪种谬误？"],
    },
    {
      id: "exaggerated-or-distorted-evidence",
      title: ["Exaggerated or Distorted Evidence", "被夸大或歪曲的证据"],
      explanation: [
        "Evidence is **exaggerated** when a small fact is inflated (*crime has doubled* when burglaries went from two to four) and **distorted** when it is bent to mean what it does not: a study of night-shift pilots offered as proof about students, one shop's bad year blamed on a cause the speaker himself says was not the only one, or a summer month compared with a school month. Listen for the details speakers include and hope you will not weigh: the small starting number, who was studied, what else was happening, and which months were compared.\n\n> **Watch out.** A distorted figure can be perfectly accurate. *Scores rose forty percent* may be true; the distortion is in calling a two-point gain on one quiz a *leap*.",
        "证据被**夸大**，是指把一个小事实吹大（*犯罪翻了一倍*，其实入室盗窃是从两起变成四起）；被**歪曲**，是指把证据扭成它原本没有的意思：拿一项夜班飞行员的研究当作关于学生的证明，把一家店糟糕的一年归咎于某个原因，而讲话人自己也说过那不是唯一原因，或者拿暑假的一个月和上学期间的一个月作比较。留意讲话人说了、却希望你别细想的细节：起点数字有多小、研究对象是谁、同时还发生了什么、比较的是哪几个月。\n\n> **注意。** 被歪曲的数字本身可能完全准确。*分数提高了百分之四十* 也许是真的；歪曲在于把一次小测验上提高两分称为*飞跃*。",
      ],
      ask: ["Which piece of evidence in the speech is exaggerated or distorted?", "演讲中哪条证据被夸大或歪曲了？"],
    },
  ],
  talks: [
    {
      who: ["a recorded speech by a city council member", "一位市议员的演讲录音"],
      text: `I've run the hardware store on Main Street for twenty-two years, and I'm here today as your council member to say no to the bike lanes.

Look at what happened in Riverton. Last year they put bike lanes on Elm Street, and sales at the bakery there fell by half. Now, the street was torn up for construction for most of that spring, but the lesson is plain: bike lanes cut business in half.

And make no mistake about where this ends. First it's bike lanes. Next they'll take away our parking. Then they'll ban cars from downtown altogether, and Main Street will be a ghost town.

The people of this town drive to our shops. Let's keep it that way. Vote no.`,
      questions: [
        [
          {
            right: "A slippery slope: bike lanes will lead step by step to banning cars and an empty downtown.",
            wrong: [
              [
                "An attack on the person: she insults the people who want bike lanes.",
                "She never describes or insults the supporters; listen to the chain of *first*, *next*, *then*.",
                "她没有描述或侮辱支持者；留意 *first*、*next*、*then* 串起来的那条链。",
              ],
              [
                "The bandwagon: she says the plan is wrong because most towns reject bike lanes.",
                "She mentions no other towns rejecting them; her fallacy is the chain of consequences.",
                "她没有提到别的镇拒绝自行车道；她的谬误在于那一连串后果。",
              ],
            ],
            why: [
              "She offers no evidence that each step leads to the next; she just lines them up until the last one sounds inevitable.",
              "她没有给出证据说明每一步会导致下一步，只是把它们排成一串，让最后一步听起来不可避免。",
            ],
          },
          {
            ask: ["Which statement best describes the speaker's point of view?", "哪一项最准确地描述了讲话人的立场？"],
            right: "As a shop owner on Main Street, she has a personal stake in keeping car traffic and parking.",
            wrong: [
              [
                "As a cyclist, she worries that the lanes are not safe enough.",
                "She never says she cycles; she says she has run a store on Main Street for twenty-two years.",
                "她从没说自己骑车；她说的是自己在主街开了二十二年店。",
              ],
              [
                "She has no personal connection to the decision and speaks only for the council.",
                "She opens by naming her store on the very street in question.",
                "她一开口就提到了自己在这条街上开的店。",
              ],
            ],
            why: [
              "Her stake does not make her wrong, but it is a reason to check her evidence closely, which turns out to be weak.",
              "她有切身利益并不说明她错了，但这提醒我们要仔细核查她的证据，而她的证据确实很弱。",
            ],
          },
        ],
        [
          {
            right: "Sales at one bakery fell by half while its street was torn up for construction.",
            wrong: [
              [
                "The people of the town drive to its shops.",
                "That is a claim she makes, not a piece of evidence she has stretched.",
                "这是她提出的说法，不是被她拉伸过的证据。",
              ],
              [
                "She has run the hardware store for twenty-two years.",
                "That is a fact about her, and it is not exaggerated; it tells you her point of view.",
                "这是关于她本人的事实，没有被夸大；它说明了她的立场。",
              ],
            ],
            why: [
              "She turns one shop during months of construction into a rule that bike lanes cut every business in half.",
              "她把一家店在施工数月期间的情况，变成了“自行车道会让所有生意减半”的规律。",
            ],
          },
          {
            ask: [
              "Why is the speaker's evidence about the bakery in Riverton misleading?",
              "讲话人关于里弗顿那家面包店的证据为什么有误导性？",
            ],
            right: "Construction on the street, which she herself mentions, could explain the drop, and it is only one shop.",
            wrong: [
              [
                "Riverton is a much larger town than this one.",
                "She says nothing about the size of Riverton; the problem is in what she does say.",
                "她没说里弗顿有多大；问题出在她说了的内容里。",
              ],
              [
                "Bakery sales always fall in the spring.",
                "Nothing in the speech says so; listen to what else was happening on Elm Street.",
                "演讲里没有这样说；留意榆树街上当时还发生了什么。",
              ],
            ],
            why: [
              "A street torn up for most of the spring keeps customers away whatever is built on it, and one bakery cannot speak for a whole street.",
              "一条街整个春天大部分时间都在施工，不管建的是什么都会让顾客却步；而且一家面包店代表不了整条街。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a recorded speech by an energy drink company's spokesperson", "一位能量饮料公司发言人的演讲录音"],
      text: `Good evening. I'm here on behalf of Volt Energy, and we'd love to put Volt vending machines in your high school.

Science is on our side. A university study found that caffeine sharpened focus and reaction time. That study, by the way, looked at airline pilots working through the night, but focus is focus, and students need it too.

More than three million teenagers drink Volt every week. Three million young people can't all be wrong about what helps them get through the day.

And every machine comes with a donation to your athletics program. Give your students the energy they deserve.`,
      questions: [
        [
          {
            right: "The bandwagon: Volt must be good because millions of teenagers drink it.",
            wrong: [
              [
                "A slippery slope: one machine will lead to drinks in every classroom.",
                "He predicts no chain of steps; listen to how he uses the three million.",
                "他没有预言一连串的步骤；留意他怎么用“三百万”这个数字。",
              ],
              [
                "A straw man: he twists what parents who object have said.",
                "He never mentions anyone who objects, so he does not twist their view.",
                "他从没提到任何反对的人，也就谈不上歪曲他们的观点。",
              ],
            ],
            why: [
              "*Three million young people can't all be wrong* argues that a thing is good because it is popular, which is no evidence that it helps.",
              "*三百万年轻人不可能全错* 是在论证一样东西好是因为它受欢迎，这并不能证明它有帮助。",
            ],
          },
          {
            ask: ["Which statement best describes the speaker's point of view?", "哪一项最准确地描述了讲话人的立场？"],
            right: "He speaks for a company that would profit from selling drinks in the school.",
            wrong: [
              [
                "He is a scientist reporting new research on caffeine.",
                "He cites one study but says he is there on behalf of Volt Energy.",
                "他引用了一项研究，但他说自己是代表伏特能量公司来的。",
              ],
              [
                "He is a coach hoping to raise money for the athletics program.",
                "The donation is something he offers, not who he is.",
                "捐款是他开出的条件，而不是他的身份。",
              ],
            ],
            why: [
              "He opens by saying he is there for the company; every point he makes serves selling its drinks.",
              "他一开口就说自己代表公司；他说的每一点都是为了卖公司的饮料。",
            ],
          },
        ],
        [
          {
            right: "A study of airline pilots working at night is offered as proof about students.",
            wrong: [
              [
                "More than three million teenagers drink Volt every week.",
                "That number may well be accurate; the fault is in what he concludes from it, not in the figure.",
                "这个数字可能完全准确；毛病出在他从中得出的结论上，而不是数字本身。",
              ],
              [
                "Every machine comes with a donation to the athletics program.",
                "That is an offer, not evidence, and nothing suggests it is overstated.",
                "这是一个条件，不是证据，也看不出有夸大。",
              ],
            ],
            why: [
              "He admits who was studied, then waves it away with *focus is focus*; tired adult pilots at night tell us little about teenagers in class.",
              "他承认了研究对象是谁，接着用*专注就是专注*一笔带过；夜里疲惫的成年飞行员，几乎说明不了课堂上的青少年。",
            ],
          },
          {
            ask: ["Why is the speaker's evidence about caffeine misleading?", "讲话人关于咖啡因的证据为什么有误导性？"],
            right: "It comes from adults staying awake through the night, not from students during a school day.",
            wrong: [
              [
                "The study was paid for by Volt Energy.",
                "He does not say who paid for it; the problem he does reveal is who was studied.",
                "他没说研究是谁资助的；他自己透露出来的问题是研究对象是谁。",
              ],
              [
                "Caffeine has no effect on focus at all.",
                "The study may be right about pilots; the distortion is in applying it to students.",
                "这项研究对飞行员来说可能没错；歪曲在于把它套用到学生身上。",
              ],
            ],
            why: [
              "What helps a pilot stay alert at three in the morning is not evidence about what helps a rested teenager learn.",
              "能帮飞行员在凌晨三点保持清醒的东西，不能作为证据说明什么能帮一个休息充足的青少年学习。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a recorded campaign speech by a candidate for mayor", "一位市长候选人竞选演讲的录音"],
      text: `Friends, this election comes down to one question. Either we build the new stadium, or this town slowly dies. There is no third way.

Look at our streets. Crime in this town has doubled. Last year we had two burglaries downtown; this year we've had four. Families don't feel safe, and a stadium brings people, lights and life back to the center of town.

My opponent says we should spend the money on schools and roads instead. But schools and roads won't fill our restaurants on a Friday night.

A stadium means jobs, it means visitors, and it means pride. On election day, choose life for this town. Choose the stadium.`,
      questions: [
        [
          {
            right: "A false choice: the town must either build the stadium or die.",
            wrong: [
              [
                "A hasty generalization: one town's stadium is taken as proof for all towns.",
                "He names no other town's stadium; listen to how he frames the question at the start.",
                "他没有提到别的镇的体育场；留意他开头是怎么设定问题的。",
              ],
              [
                "An attack on the person: he says his opponent cannot be trusted.",
                "He describes his opponent's plan, not her character.",
                "他讲的是对手的计划，而不是对手的人品。",
              ],
            ],
            why: [
              "He offers two options as if they were the only ones, though his own opponent proposes a third: spending on schools and roads.",
              "他把两个选项说得好像只有这两个，可他的对手恰恰提出了第三个：把钱花在学校和道路上。",
            ],
          },
          {
            ask: ["How does the speaker handle his opponent's view?", "讲话人是怎样对待对手的观点的？"],
            right: "He states it, then dismisses it with a point about restaurants instead of answering it.",
            wrong: [
              [
                "He agrees with part of it and changes his plan.",
                "He agrees with none of it; he moves straight on to restaurants.",
                "他一点都不赞同，直接转到了餐馆的话题。",
              ],
              [
                "He refutes it with evidence about school budgets.",
                "He gives no evidence about schools at all.",
                "他根本没有给出任何关于学校的证据。",
              ],
            ],
            why: [
              "Whether restaurants fill on Friday nights does not show that schools and roads are the worse use of the money.",
              "周五晚上餐馆满不满座，并不能说明把钱花在学校和道路上更不划算。",
            ],
          },
        ],
        [
          {
            right: "Crime has doubled, based on burglaries rising from two to four.",
            wrong: [
              [
                "His opponent wants to spend the money on schools and roads.",
                "That is a fair summary of the other side, not stretched evidence.",
                "这是对对方观点的公正概括，不是被拉伸过的证据。",
              ],
              [
                "A stadium brings people and lights to the center of town.",
                "That is a prediction he makes, not a figure he has inflated.",
                "这是他的预测，不是被他吹大的数字。",
              ],
            ],
            why: [
              "*Doubled* sounds alarming, but two more burglaries in a year is a tiny change, and one kind of crime is not all crime.",
              "*翻了一倍* 听起来吓人，但一年多两起入室盗窃是极小的变化，而且一类犯罪也不代表全部犯罪。",
            ],
          },
          {
            ask: ["Why is the speaker's claim that crime has doubled misleading?", "讲话人说犯罪翻了一倍，为什么有误导性？"],
            right: "The numbers are so small that a change of two burglaries makes it sound like a crisis.",
            wrong: [
              [
                "The figures come from another town.",
                "He says they are this town's downtown burglaries; the problem is their size.",
                "他说的是本镇市中心的入室盗窃；问题在于数字太小。",
              ],
              [
                "Burglaries actually fell this year.",
                "He reports a rise from two to four, and nothing in the speech contradicts it.",
                "他报告的是从两起增加到四起，演讲中没有任何内容与之矛盾。",
              ],
            ],
            why: [
              "With a starting number of two, a doubling is just two more cases; the percentage hides how small the change is.",
              "起点只有两起，翻倍也不过多了两起；用倍数一说，就把变化有多小掩盖了。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a recorded speech by a parent activist", "一位家长活动人士的演讲录音"],
      text: `Thank you all for coming. I'm here to call for an end to homework in our high school.

Our students are drowning. I surveyed the students in the honors chemistry class, and they reported three hours of homework a night. Three hours, every night, for every student in this school.

Now, who defends homework? Mostly teachers who have assigned the same worksheets for twenty years and simply don't want to change. Their opinion should not decide our children's lives.

Our kids need time to rest, to play sports, to be with their families. End homework now.`,
      questions: [
        [
          {
            right: "An attack on the person: she dismisses homework's defenders as lazy teachers instead of answering them.",
            wrong: [
              [
                "A false choice: students must either do homework or have a life.",
                "She does not set up two options; listen to what she says about the people on the other side.",
                "她没有设定两个选项；留意她怎么说站在对立面的人。",
              ],
              [
                "The bandwagon: homework is wrong because most parents oppose it.",
                "She cites no count of parents; her fallacy is aimed at the teachers.",
                "她没有引用家长人数；她的谬误针对的是老师。",
              ],
            ],
            why: [
              "She attacks the motives of the people who disagree, which tells us nothing about whether their reasons for homework are good.",
              "她攻击持不同意见者的动机，这对他们支持作业的理由是否成立毫无说明。",
            ],
          },
          {
            ask: ["Which statement best describes the speaker's point of view?", "哪一项最准确地描述了讲话人的立场？"],
            right: "As a parent, she sees homework as taking time students need for rest, sports and family.",
            wrong: [
              [
                "As a teacher, she wants fewer papers to grade.",
                "She speaks against teachers, not as one; she says *our children*.",
                "她是在反对老师，而不是以老师身份讲话；她说的是*我们的孩子*。",
              ],
              [
                "As a researcher, she weighs studies on both sides.",
                "She cites only her own survey of one class and weighs no other side.",
                "她只引用了自己对一个班的调查，没有权衡另一方。",
              ],
            ],
            why: [
              "Her closing lists what she believes homework takes from children; it is a fair concern, but her case for it is weak.",
              "她的结尾列出了她认为作业从孩子那里夺走的东西；这个担忧有道理，但她的论证很弱。",
            ],
          },
        ],
        [
          {
            right: "Three hours a night, from one honors class, applied to every student in the school.",
            wrong: [
              [
                "Students need time to rest, play sports and be with their families.",
                "That is a value she holds, not a figure she has stretched.",
                "这是她秉持的观念，不是被她拉伸过的数字。",
              ],
              [
                "Some teachers have assigned the same worksheets for twenty years.",
                "That is part of her attack on teachers, not the evidence for how much homework there is.",
                "这是她攻击老师的一部分，不是关于作业量的证据。",
              ],
            ],
            why: [
              "An honors chemistry class likely has far more homework than most; she turns its answer into a fact about every student.",
              "荣誉化学班的作业很可能比大多数班多得多；她却把这个班的回答说成了全校每个学生的情况。",
            ],
          },
          {
            ask: ["Why is the speaker's figure of three hours a night misleading?", "讲话人说每晚三小时作业，为什么有误导性？"],
            right: "It comes from one demanding class, not from a sample of the whole school.",
            wrong: [
              [
                "Students always exaggerate how long homework takes.",
                "Nothing in the speech shows that; the problem she reveals is which students she asked.",
                "演讲中没有任何内容表明这一点；她自己透露出来的问题是她问的是哪些学生。",
              ],
              [
                "Three hours is how long homework takes in a week, not a night.",
                "She says *a night*, and nothing contradicts it; the problem is who was asked.",
                "她说的是*每晚*，没有任何内容与之矛盾；问题在于问的是谁。",
              ],
            ],
            why: [
              "To speak for the school she would need students from every grade and level, not one honors class.",
              "要代表全校，她需要问各个年级、各个层次的学生，而不是一个荣誉班。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a recorded speech by a school board member", "一位学校董事会成员的演讲录音"],
      text: `Good evening. I'm speaking tonight against the proposal to expand the school library.

The supporters of this plan want to spend millions of dollars filling a room with beanbags and video games so students can hang out. That is not what a school is for.

And the library isn't even being used. In July, library visits were down eighty percent from March. Eighty percent! Students have moved on.

I was a student here myself, and we did just fine with the library we had. Let's spend our money on what matters and vote this proposal down.`,
      questions: [
        [
          {
            right: "A straw man: he recasts the expansion as a plan for beanbags and video games.",
            wrong: [
              [
                "A slippery slope: expanding the library will lead to closing classrooms.",
                "He predicts no chain of steps; listen to how he describes what the supporters want.",
                "他没有预言一连串的步骤；留意他怎样描述支持者想要的东西。",
              ],
              [
                "The bandwagon: most board members already oppose the plan.",
                "He does not count who opposes it; his fallacy is about the supporters' plan.",
                "他没有统计谁反对；他的谬误在于对支持者计划的描述。",
              ],
            ],
            why: [
              "He never quotes the actual plan; he knocks down a silly version of it that is easier to reject.",
              "他从没引用真正的计划，而是驳倒了一个更容易否定的荒唐版本。",
            ],
          },
          {
            ask: [
              "What does the speaker rely on when he says *we did just fine with the library we had*?",
              "讲话人说*我们当年有那个图书馆就挺好*时，依靠的是什么？",
            ],
            right: "His own experience as a student, offered as if it settled what students need now.",
            wrong: [
              [
                "A survey of today's students.",
                "He reports no survey of students; he speaks of when he was one.",
                "他没有报告任何对学生的调查；他讲的是自己当学生的时候。",
              ],
              ["Figures on how other schools use their libraries.", "He names no other schools.", "他没有提到任何其他学校。"],
            ],
            why: [
              "One person's school days, years ago, are not evidence about what today's students need from a library.",
              "一个人多年前的求学经历，不能作为证据说明今天的学生需要什么样的图书馆。",
            ],
          },
        ],
        [
          {
            right: "Library visits in July were down eighty percent from March.",
            wrong: [
              [
                "He was a student at the school himself.",
                "That is a fact about him, not stretched evidence; its weakness is that it is one person's experience.",
                "这是关于他本人的事实，不是被拉伸的证据；它的弱点在于只是一个人的经历。",
              ],
              [
                "The plan would cost millions of dollars.",
                "He gives no figure to check; the evidence he plainly distorts is the comparison of visits.",
                "他没有给出可以核对的数字；他明显歪曲的证据是借阅人次的比较。",
              ],
            ],
            why: [
              "July falls in the summer break, when hardly any students are at school; comparing it with March makes ordinary summer quiet sound like a collapse.",
              "七月是暑假，学校里几乎没有学生；拿它和三月比，就把正常的暑期冷清说成了崩溃。",
            ],
          },
          {
            ask: ["Why is the speaker's comparison of July and March misleading?", "讲话人拿七月和三月作比较，为什么有误导性？"],
            right: "July is in the summer break, so visits would fall whether or not students still use the library.",
            wrong: [
              [
                "The library was closed for repairs in March.",
                "He says nothing about repairs; think about when July falls in the school year.",
                "他没有提到维修；想想七月在学年中是什么时候。",
              ],
              [
                "Eighty percent is too large a number to be real.",
                "The figure may well be accurate; the distortion is in the months compared.",
                "这个数字可能完全准确；歪曲在于比较的月份。",
              ],
            ],
            why: [
              "A fair comparison would set March against another month of school, or this March against last March.",
              "公平的比较应该拿三月和另一个上学的月份比，或者拿今年三月和去年三月比。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a recorded keynote by the head of an education technology company", "一家教育科技公司负责人的主旨演讲录音"],
      text: `Thank you. I'm the founder of TutorBright, and today I want to tell you that the age of the classroom teacher is ending.

When my daughter started using TutorBright, she fell in love with learning. She practices every night without being asked. If it works for her, it will work for every student in the country.

And the results speak for themselves. In our pilot, on one practice quiz, scores rose from five to seven out of ten. That's a forty percent leap in a single week!

Schools that want to stay ahead will replace their tutoring programs, and soon their teachers, with TutorBright. The future is already here.`,
      questions: [
        [
          {
            right: "A hasty generalization: because it works for his daughter, it will work for every student.",
            wrong: [
              [
                "A false choice: schools must choose TutorBright or close.",
                "He does not offer two options only; listen to how he moves from his daughter to the country.",
                "他没有只给两个选项；留意他怎样从女儿一下子说到全国。",
              ],
              [
                "An attack on the person: he says teachers are lazy.",
                "He predicts teachers will be replaced but never attacks them; his fallacy is about his daughter.",
                "他预言老师会被取代，但没有攻击老师；他的谬误跟他女儿有关。",
              ],
            ],
            why: [
              "One child, and the founder's own, cannot show how millions of different students will learn.",
              "一个孩子，而且是创始人自己的孩子，说明不了数百万各不相同的学生会怎样学习。",
            ],
          },
          {
            ask: ["Which statement best describes the speaker's point of view?", "哪一项最准确地描述了讲话人的立场？"],
            right: "As the company's founder, he stands to profit if schools buy TutorBright.",
            wrong: [
              [
                "As a teacher, he hopes the tool will lighten his workload.",
                "He is not a teacher; he says he founded TutorBright.",
                "他不是老师；他说自己是 TutorBright 的创始人。",
              ],
              [
                "As an independent researcher, he has tested many tools fairly.",
                "He tested only his own product, on one quiz.",
                "他只在一次小测验上测试了自己的产品。",
              ],
            ],
            why: [
              "He opens by naming his company, and the speech ends by telling schools to buy it.",
              "他一开口就报出了自己的公司，演讲最后又让学校购买它。",
            ],
          },
        ],
        [
          {
            right: "Scores on one practice quiz rose from five to seven out of ten: a forty percent leap.",
            wrong: [
              [
                "His daughter practices every night without being asked.",
                "That is one child's story, a weakness of its own, but he does not inflate a number with it.",
                "这是一个孩子的故事，本身就是弱点，但他没有借此吹大某个数字。",
              ],
              [
                "Schools that want to stay ahead will replace their teachers.",
                "That is a prediction, not a piece of evidence.",
                "这是一个预测，不是证据。",
              ],
            ],
            why: [
              "Two more points on a single practice quiz, in one week, is dressed up as a *forty percent leap*.",
              "一次练习小测验、一周之内多得两分，被包装成了*百分之四十的飞跃*。",
            ],
          },
          {
            ask: ["Why is the speaker's *forty percent leap* misleading?", "讲话人说的*百分之四十的飞跃*为什么有误导性？"],
            right: "The percentage is accurate but makes a two-point gain on one quiz sound dramatic.",
            wrong: [
              [
                "The math is wrong: five to seven is a twenty percent rise.",
                "Two is forty percent of five, so the math is right; the distortion is in how it is presented.",
                "二是五的百分之四十，计算没错；歪曲在于呈现方式。",
              ],
              [
                "The quiz was taken by teachers, not students.",
                "Nothing in the speech says so; the problem is how small and narrow the result is.",
                "演讲中没有这样说；问题在于这个结果太小、太窄。",
              ],
            ],
            why: [
              "A percentage of a small score on a single practice quiz says little about learning; he hopes the word *leap* will do the work.",
              "单次练习测验上一个小分数的百分比，几乎说明不了学习效果；他指望*飞跃*这个词替他撑场面。",
            ],
          },
        ],
      ],
    },
  ],
};
