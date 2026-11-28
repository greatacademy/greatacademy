// The informational texts of the Gaokao's reading of modern texts: arguments and expositions written for the subject,
// each with two questions on what it says, two on how it reasons, and two to answer in a few sentences.

import { t } from "@ga/content";

import type { ModernPassage } from "./modern.ts";

/** informationalPassages are the informational texts of the Gaokao's reading of modern texts, written for the subject. */
export const informationalPassages: readonly ModernPassage[] = [
  {
    title: "误差里的发现",
    body: `说起科学测量，人们往往希望得到一个“准确无误”的数字。可是，任何一次真实的测量都不可能绝对准确。尺子的刻度有粗细，仪器的反应有快慢，读数的人眼睛会疲劳，环境的温度和气流也在悄悄变化。测得的数值与真实的数值之间，总会存在或大或小的差距，这就是误差。误差不同于错误：错误是本可以避免的失误，比如看错刻度、记错数字；误差却是测量本身无法完全消除的伴随者。

既然误差无法消除，科学家为什么还能相信自己的测量？关键在于，他们不是假装误差不存在，而是想办法认识它、估计它、控制它。一种常见的做法是重复测量。同一个量测上许多次，每次的结果会有细小的差别，但这些差别往往有偏大也有偏小，取平均值后，偶然因素的影响就会相互抵消一部分。另一种做法是改进仪器和方法，使误差变得更小。比如用秒表测量单摆摆动一次的时间，人按下按钮总有快慢，误差相对较大；如果测量摆动三十次的总时间再求平均，人的反应带来的误差就被分摊到每一次上，结果会准确得多。还有一种更重要的做法，是在报告结果时如实写出误差的范围，告诉别人：真实的数值大概落在哪里，这个结论有多大的把握。

误差有两类，需要区别对待。一类是偶然误差，它时大时小、时正时负，靠多次测量取平均可以减小；另一类是系统误差，它总朝同一个方向偏，比如用一把本身就短了一点的尺子去量，无论量多少次，结果都会偏大。系统误差不能靠重复来消除，只能靠找出原因、校正仪器来解决。一个只会机械重复而不追问原因的人，可能把同一个偏差重复一百次，还以为自己的结果十分可靠。

更有意思的是，误差不仅是需要控制的对象，有时还是发现的入口。当测量结果与理论预言之间出现差距时，科学家首先要问：这个差距是否超出了误差的范围？如果没有超出，就不能轻易说理论错了；如果明显超出，就说明背后可能藏着尚未认识的东西。十七世纪初，开普勒研究火星的运动，他所依据的观测数据与按圆形轨道计算的结果之间相差约八角分。这个差距很小，但他相信这些观测足够精密，不应把它归为误差。正是对这八角分的认真对待，使他放弃了沿袭已久的圆形轨道设想，最终得出行星沿椭圆轨道运行的结论。

由此可见，对待误差的态度，正体现了科学的品格。把误差当作耻辱而加以掩盖，是不诚实的；把一切不符合预期的结果都推给误差，又是懒惰的。真正的科学态度是：既承认认识总有局限，又不放过任何一个值得追问的差距。一个标明了误差范围的结论，看上去不如“绝对准确”那样有气势，却更值得信赖，因为它清楚地说明了自己知道什么、不知道什么。

对于学习科学的人来说，学会面对误差也是一种重要的训练。做实验时，结果和课本上的数值不完全一样，并不一定意味着实验失败；重要的是分析差距从何而来，是偶然的波动，还是方法上的偏差。与其悄悄修改数据去“凑”出标准答案，不如如实记录，认真找出原因。养成这样的习惯，人在面对其他问题时，也会更加谨慎而诚实：既不轻信一个看似完美的数字，也不轻易放过一个看似微小的差距。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "系统误差总朝同一方向偏离，单靠重复测量不能消除，需要找出原因、校正仪器",
        wrong: [
          "误差和错误一样，只要测量的人足够细心，都是可以完全避免的",
          "多次测量取平均值，可以使偶然误差和系统误差全部相互抵消",
          "测量结果与理论预言一旦出现差距，就说明理论中藏着未知的问题",
        ],
        ground: "系统误差不能靠重复来消除，只能靠找出原因、校正仪器来解决。",
        reasons: [
          t(
            "Confuses two terms: paragraph 1 says mistakes can be avoided but error cannot be wholly removed; the option makes them the same.",
            "混淆概念：第一段说错误“本可以避免”，误差却“是测量本身无法完全消除的伴随者”，选项把误差和错误说成了一样。",
          ),
          t(
            "Widens the scope: averaging helps only random error, and only “in part”; paragraph 3 says systematic error is not removed by repetition.",
            "扩大范围：取平均只对偶然误差有效，而且只抵消“一部分”；第三段明说系统误差“不能靠重复来消除”。",
          ),
          t(
            "Drops a condition: paragraph 4 first asks whether the gap exceeds the error; if not, the theory is not to be blamed.",
            "漏掉条件：第四段说先要问差距是否超出误差范围，没有超出就“不能轻易说理论错了”，选项把有条件的判断说成了无条件。",
          ),
        ],
        check: t(
          "Check against the end of paragraph 3: someone who only repeats may repeat one bias a hundred times and think it reliable, a warning that would make no sense if repetition removed systematic error.",
          "用第三段末句再对：只会机械重复而不追问原因的人，会把同一个偏差重复一百次还以为可靠；要是重复能消除系统误差，这句警告就无从说起。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "作者认为，标明误差范围的结论更可信，因为它说清了自己知道什么、不知道什么",
        wrong: [
          "开普勒认为八角分的差距属于误差范围，因而坚持了圆形轨道的设想",
          "作者认为，把不符合预期的结果都推给误差，是一种不诚实的做法",
          "实验结果与课本上的数值不一致，说明实验方法上一定存在偏差",
        ],
        ground: "一个标明了误差范围的结论，看上去不如“绝对准确”那样有气势，却更值得信赖，因为它清楚地说明了自己知道什么、不知道什么。",
        reasons: [
          t(
            "The reverse of the text: Kepler would not call it error, and so gave up circular orbits.",
            "与原文相反：第四段说开普勒认为“不应把它归为误差”，正因此放弃了圆形轨道设想。",
          ),
          t(
            "Swaps the labels: hiding error is “dishonest”, blaming everything on error is “lazy”.",
            "张冠李戴：第五段说掩盖误差是“不诚实的”，把一切推给误差是“懒惰的”，选项把两种评价对调了。",
          ),
          t(
            "Turns a possibility into a certainty: the last paragraph says a mismatch may be chance or method; the option insists on method.",
            "把可能说成必然：末段说不一致“并不一定意味着实验失败”，要分析是偶然波动还是方法偏差，选项一口咬定是后者。",
          ),
        ],
        check: t(
          "Check against the end of paragraph 2: the writer calls stating the error range the more important practice, since it tells others how far to trust the result; paragraph 5 echoes it.",
          "用第二段末句再对：作者把“如实写出误差的范围”称为“更重要的做法”，因为它告诉别人这个结论有多大的把握，和第五段的判断前后呼应。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "文章以开普勒研究火星运动为例，论证了误差有时可以成为科学发现的入口",
        wrong: [
          "文章开篇列举尺子、仪器等因素，意在证明测量中的错误都难以避免",
          "第三段以“短了一点的尺子”作类比，说明了偶然误差时大时小的特点",
          "第五段运用对比论证，说明掩盖误差比把结果推给误差的危害更大",
        ],
        ground: "正是对这八角分的认真对待，使他放弃了沿袭已久的圆形轨道设想，最终得出行星沿椭圆轨道运行的结论。",
        reasons: [
          t(
            "Confuses terms: the opening list shows error is unavoidable; mistakes, the text says, can be avoided.",
            "混淆概念：开篇列举尺子、仪器、读数的人和环境，说明的是误差不可避免；原文恰恰说错误“本可以避免”。",
          ),
          t(
            "Wrong target: the short ruler illustrates systematic error, not random error, and it is an example, not an analogy.",
            "张冠李戴：第三段“短了一点的尺子”说明的是系统误差总朝同一方向偏，不是偶然误差的时大时小，而且那是举例，不是类比。",
          ),
          t(
            "Invents a comparison: paragraph 5 sets the two attitudes side by side without ranking them.",
            "无中生有：第五段把掩盖误差和推给误差并列为两种不对的态度，没有比较哪一种危害更大。",
          ),
        ],
        check: t(
          "Check against the start of paragraph 4: the claim that a gap beyond the error may hide something unknown comes first, and Kepler follows to prove it.",
          "用第四段开头再对：先说差距明显超出误差范围，“背后可能藏着尚未认识的东西”，紧接着才举开普勒，可见事例是为证明误差可以成为发现的入口。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先辨析误差与错误，再谈控制误差的方法，进而指出误差可成为发现的入口，最后落到科学态度和学习上",
        wrong: [
          "文章先提出“误差是科学发现的入口”这一中心论点，再从正反两面论证，最后以开普勒的事例总结全文",
          "文章第二段和第三段是因果关系，第二段说明误差产生的原因，第三段说明误差造成的结果",
          "文章最后一段是对前文的简单重复，强调做实验时结果必须与课本上的数值保持一致",
        ],
        ground: "更有意思的是，误差不仅是需要控制的对象，有时还是发现的入口。",
        reasons: [
          t(
            "Wrong order: the “way to discovery” comes only in paragraph 4, and so does Kepler, not at the end.",
            "顺序错乱：开篇讲的是测量不可能绝对准确、误差不同于错误，“发现的入口”到第四段才提出；开普勒的事例也在第四段，不在结尾。",
          ),
          t(
            "Wrong relation: paragraph 2 gives methods of control, paragraph 3 two kinds of error; they are not cause and effect.",
            "关系判断错：第二段讲控制误差的几种办法，第三段区分两类误差，两段不是“原因”和“结果”。",
          ),
          t(
            "Misreads: the last paragraph extends the point to learners and warns against forcing the textbook value.",
            "曲解内容：末段把话题推到学习科学的人身上，是延伸不是重复；它说的恰恰是不必凑出课本上的标准答案。",
          ),
        ],
        check: t(
          "Check by the links that open the paragraphs: “since error cannot be removed”, “more interesting still”, “it follows”, “for those learning science” follow the same order as the right option.",
          "看各段开头的关联语：“既然误差无法消除”转入控制，“更有意思的是”转入发现，“由此可见”收束为态度，“对于学习科学的人来说”落到学习，顺序和正确选项一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，科学家是怎样对待测量中的误差的？请简要概括。",
        model:
          "①承认误差存在，不假装测量绝对准确；②重复测量取平均值，减小偶然误差；③改进仪器和方法，找出原因、校正仪器，解决系统误差；④报告结果时如实写明误差范围；⑤认真追问明显超出误差范围的差距。",
      },
      {
        ask: "文章说误差“有时还是发现的入口”，请结合开普勒的例子简要分析。",
        model:
          "测量与理论的差距明显超出误差范围时，往往说明背后藏着未被认识的东西。开普勒相信观测足够精密，没有把火星观测与圆形轨道计算之间约八角分的差距归为误差，而是认真追问，因而放弃圆形轨道设想，得出行星沿椭圆轨道运行的结论。",
      },
    ],
  },
  {
    title: "被推荐的世界",
    body: `打开手机上的新闻或视频应用，人们常常发现，屏幕上出现的内容越来越合自己的口味：喜欢看篮球的，推送里篮球越来越多；爱看美食的，美食视频一条接着一条。这背后是推荐算法在工作。它记录用户点开了什么、停留了多久、点赞了什么，据此推测用户的兴趣，再从海量信息中挑出“你可能喜欢”的内容。

应当承认，推荐算法解决了一个真实的问题。今天的信息多到任何人都无法一一浏览，如果没有筛选，人们很容易淹没在信息的洪流里。算法替人完成了一部分筛选工作，节省了寻找的时间，也让许多原本不容易被看到的作品找到了自己的读者。对一个想要了解某个专门领域的人来说，持续而集中的推荐，有时能帮助他较快地入门。从这个角度看，推荐算法就像一位熟悉读者口味的店员，能在琳琅满目的货架前替人省去不少工夫。

然而，便利的背后也隐藏着值得警惕的倾向。算法推荐的依据，主要是一个人过去的选择。它擅长回答“你曾经喜欢什么”，却不太擅长回答“你还可能需要什么”。一个人点开某类内容越多，这类内容就推送得越多；推送得越多，他点开得也越多。如此循环，他看到的世界可能越来越窄，而他自己未必察觉。人们有时用“信息茧房”来形容这种状态：每个人都住在用自己的喜好织成的茧里，舒适、熟悉，却很少接触不同的东西。

视野变窄的影响，不只在于少知道一些事情。阅读的意义之一，在于遇见意料之外的东西：一本原本不打算读的书，一种与自己不同的观点，一个陌生领域里的有趣问题。这些“意外”常常让人跳出原有的想法，重新审视自己。如果一个人接触的总是与自己想法一致的内容，他的看法就容易在不断的重复中变得固执，面对不同意见时也更难以平心静气地倾听和思考。一个社会需要成员之间彼此理解、相互讨论，而这种理解，正是建立在愿意了解不同看法的基础之上的。

那么，是不是应该拒绝推荐算法呢？恐怕也不必。问题不在于工具本身，而在于人怎样使用工具。算法是根据人的行为来推荐的，人改变了自己的选择，推荐的结果也会随之改变。一个有意识的读者，可以主动搜索自己不熟悉的话题，可以有计划地阅读整本的经典著作，也可以多去图书馆和书店，在书架之间随意翻看。这些做法，都是在算法之外为自己保留一扇窗。

对于正在成长的青少年来说，培养这种主动性尤其重要。中学阶段正是形成兴趣和看法的时期，如果过早地被困在狭窄的信息圈里，就可能错过许多本该遇见的东西。学校和家庭可以引导学生了解推荐的原理，让他们知道屏幕上的内容是怎样被挑选出来的；学生自己也应当时常问一问：我今天看到的，是我主动寻找的，还是别人替我挑选的？

说到底，信息的选择权应当握在人自己手中。让算法做助手，而不是做主人，我们才能既享受技术带来的便利，又保有开阔的视野和独立的判断。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "推荐算法主要依据用户过去的选择来推测兴趣，擅长回答“你曾经喜欢什么”",
        wrong: [
          "推荐算法能够准确判断用户的全部需要，因而节省了寻找信息的时间",
          "只要使用推荐算法，人就必然会陷入“信息茧房”而且无法自拔",
          "推荐算法让所有原本不容易被看到的作品都找到了自己的读者",
        ],
        ground: "算法推荐的依据，主要是一个人过去的选择。它擅长回答“你曾经喜欢什么”",
        reasons: [
          t(
            "The reverse: paragraph 3 says it is poor at guessing what you may still need.",
            "与原文相反：第三段说算法“不太擅长回答‘你还可能需要什么’”，选项却说它能判断“全部需要”。",
          ),
          t(
            "Possibility made certain: the world “may” narrow, and changing one's choices changes the feed.",
            "把可能说成必然：原文说视野“可能越来越窄”，第五段又说人改变选择推荐也会改变，选项说成“必然”“无法自拔”。",
          ),
          t("Widens the scope: “many” works, not “all”.", "扩大范围：第二段说让“许多”原本不容易被看到的作品找到读者，选项改成了“所有”。"),
        ],
        check: t(
          "Check by the loop in paragraph 3: it arises only because the feed rests on past choices; if it could see what you may still need, it would not narrow.",
          "用第三段的循环再对：点开越多推送越多、推送越多点开越多，这个循环正因为算法依据过去的选择才会形成；它若能看出“你还可能需要什么”，就不会越推越窄。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "作者认为，人改变自己的选择，推荐结果也会随之改变，问题在于怎样使用工具",
        wrong: [
          "作者认为，推荐算法弊大于利，青少年应当尽量远离各类手机应用",
          "作者认为，视野变窄的主要影响，在于人们知道的事情比过去少了",
          "正因为一个人的看法变得固执，算法才更多地向他推送同类内容",
        ],
        ground: "问题不在于工具本身，而在于人怎样使用工具。算法是根据人的行为来推荐的，人改变了自己的选择，推荐的结果也会随之改变。",
        reasons: [
          t(
            "Misstates the view: the writer says there is no need to reject it, only to keep it as a helper.",
            "曲解观点：第五段说不必拒绝算法，作者主张“让算法做助手”，既没说弊大于利，也没让青少年远离应用。",
          ),
          t(
            "Wrong emphasis: paragraph 4 says the harm is “not only” knowing less.",
            "轻重颠倒：第四段说影响“不只在于少知道一些事情”，更要紧的是遇不到意外、看法变得固执。",
          ),
          t(
            "Cause and effect swapped: repetition makes views rigid, not the other way round.",
            "因果倒置：原文是同类内容推得越多，看法越容易在重复中变得固执，选项把结果说成了原因。",
          ),
        ],
        check: t(
          "Check by the remedies in paragraph 5: searching unfamiliar topics, reading whole classics and browsing libraries all change one's own choices, which is how the tool is used differently.",
          "用第五段的对策再对：主动搜索陌生的话题、读整本的经典、去图书馆书店翻看，都是靠人改变自己的选择来改变推荐，正是“问题在于怎样使用工具”的落实。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "文章先肯定推荐算法的作用，再指出它的隐患，体现了辩证分析的态度",
        wrong: [
          "文章第一段列举篮球、美食的例子，意在论证推荐算法弊大于利",
          "第三段引用“信息茧房”的说法，是为了驳斥这一说法的片面性",
          "第五段运用对比论证，说明图书馆和书店比手机应用更加可靠",
        ],
        ground: "然而，便利的背后也隐藏着值得警惕的倾向。",
        reasons: [
          t(
            "Wrong function: the basketball and food examples introduce the topic; they prove no harm.",
            "作用说错：第一段的篮球、美食是引出话题，描述推送越来越合口味的现象，没有论证弊大于利。",
          ),
          t(
            "The reverse: paragraph 3 borrows the phrase to describe the narrowing, it does not refute it.",
            "与原文相反：第三段借“信息茧房”来形容视野变窄，是认同并借用这个说法，不是驳斥。",
          ),
          t(
            "Invents a comparison: libraries are one way to keep a window open, not compared for reliability.",
            "无中生有：第五段把去图书馆、书店列为在算法之外“保留一扇窗”的做法，没有和手机应用比较可靠与否。",
          ),
        ],
        check: t(
          "Check by the paragraphs' roles: “it must be granted” praises, “however” turns to the risks, and “not necessarily” refuses outright rejection; both sides are kept.",
          "看段落的分工再对：第二段以“应当承认”肯定作用，第三、四段以“然而”转入隐患，第五段又说拒绝算法“恐怕也不必”，两面都顾到，正是辩证分析。",
        ),
      },
      {
        ask: "下列对文章结构的分析，正确的一项是",
        right: "第五段以设问引出下文，否定了拒绝算法的做法，并提出主动选择的对策",
        wrong: [
          "第四段与第三段是转折关系，第四段否定了第三段视野变窄的说法",
          "第六段转换了话题，开始讨论中学阶段学生考试负担过重的问题",
          "最后一段提出了一个新的论点，与前文的论述没有直接的联系",
        ],
        ground: "那么，是不是应该拒绝推荐算法呢？恐怕也不必。",
        reasons: [
          t(
            "Wrong relation: paragraph 4 goes further than paragraph 3; it does not deny it.",
            "关系判断错：第四段承接第三段，说视野变窄的影响“不只在于少知道一些事情”，是递进，不是否定。",
          ),
          t(
            "Invented topic: paragraph 6 is about initiative; exams are never mentioned.",
            "无中生有：第六段说的是青少年要培养主动选择信息的能力，文中没有提到考试负担。",
          ),
          t(
            "Wrong relation: the last paragraph sums up the argument.",
            "关系判断错：最后一段“让算法做助手，而不是做主人”收束全文、点明观点，和前文紧密相连。",
          ),
        ],
        check: t(
          "Check by what follows: paragraph 6 on cultivating initiative and the close on keeping the algorithm a helper both build on the active choice raised in paragraph 5.",
          "看第五段之后的内容：第六段讲青少年要培养主动性，末段讲“让算法做助手，而不是做主人”，都承接第五段提出的主动选择，可见设问确实引出了下文的对策。",
        ),
      },
    ],
    answers: [
      {
        ask: "文章认为，推荐算法可能使人的视野变窄，其原因和影响分别是什么？请简要概括。",
        model:
          "原因：算法主要依据人过去的选择推荐，点开越多推送越多，循环往复，看到的世界越来越窄而不易察觉。影响：①少知道一些事情；②难以遇见意料之外的书、观点和问题，难以跳出原有想法；③看法容易变得固执，难以平心静气地倾听不同意见。",
      },
      {
        ask: "结合原文，谈谈中学生应当怎样做，才能“让算法做助手，而不是做主人”。",
        model:
          "①了解推荐的原理，知道屏幕上的内容是怎样被挑选出来的；②主动搜索不熟悉的话题，有计划地阅读整本的经典著作；③多去图书馆和书店随意翻看，在算法之外保留一扇窗；④时常反问自己，看到的内容是主动寻找的还是别人替自己挑选的。",
      },
    ],
  },
  {
    title: "节气在今天还有用吗",
    body: `二十四节气是古人认识一年中时令、气候和物候变化规律而形成的知识体系。从立春到大寒，二十四个名称排成一年的循环，有的标示季节的开始，如立春、立夏；有的反映气温的变化，如小暑、大寒；有的记录降水，如雨水、谷雨；还有的描述万物的动静，如惊蛰、小满。2016年，“二十四节气”被列入联合国教科文组织人类非物质文化遗产代表作名录。

很多人以为节气属于“阴历”，其实不然。节气是按照太阳在一年中的位置来划分的：太阳在黄道上每移动十五度，就到了一个新的节气。正因为如此，节气在公历中的日期相当稳定，每年大致落在同样的几天里。比如在北半球，冬至前后白天最短、黑夜最长，夏至前后则正好相反。古人把以月亮圆缺定月份的办法和以太阳定节气的办法结合起来，既照顾了月相，又照顾了寒暑，这正是传统历法的精巧之处。

二十四节气最初的用途在农业生产。在没有天气预报的年代，农民要知道什么时候播种、什么时候收割，主要依靠代代相传的经验。节气把这些经验固定在一个个时间点上，又通过大量农谚流传开来，比如“清明前后，种瓜点豆”。节气不仅提醒农时，也提醒人们注意天气的变化，比如到了小暑、大暑时节要注意防暑，到了霜降前后要注意防寒。可以说，节气是农耕社会的一张“时间表”，它把天文、气候和农事紧紧联系在了一起。

那么，在城市化和农业机械化的今天，这张时间表还有没有用？有人认为，现代农业有了精确的气象资料和科学的种植技术，节气已经完成了历史使命，只能作为一种文化符号保存在博物馆里。这种看法有一定道理，却失之简单。

首先，节气所包含的观察自然的方法并没有过时。古人确定节气，靠的是长期而细致的观察：看日影的长短，看草木的荣枯，看鸟兽的来去。这种从现象中寻找规律的态度，与今天的科学精神是相通的。其次，节气仍在影响人们的生活。立春时吃春饼，冬至时吃饺子或汤圆，这些习俗让人在忙碌中感受到时间的节奏和季节的变化。再次，节气还连接着丰富的文学和艺术传统，许多诗词都以节气为题，读懂节气，也就多了一把打开古典文化的钥匙。这三个方面说明，节气的价值并不只在于指导耕种。

当然，继承节气文化，不等于把它原封不动地照搬。二十四节气主要形成于黄河流域，它所描述的物候与南方、西北等地并不完全一致。历史上，各地的人们早就根据本地的气候，对农时和农谚作了调整，南方一些地方农谚所说的播种时间，就往往与北方不尽相同。这说明，节气从来不是僵死的条文，而是在使用中不断变化的活的传统。今天，一些学校带学生在节气前后观察校园里的植物，记录气温和日出时间；有的社区举办与节气有关的活动，这些都是让节气重新进入生活的尝试。

传统文化的生命力，不在于被人们供奉，而在于被人们使用。二十四节气之所以能够流传两千多年，正是因为它一直与人们的生活息息相关。只要我们愿意抬头看看天空，低头看看草木，节气就不会离我们远去。它不必被高高供起，也不会因为时代的变化而失去意义。`,
    understanding: [
      {
        ask: "下列关于二十四节气的理解，正确的一项是",
        right: "节气按太阳在黄道上的位置划分，所以每年在公历中的日期大致稳定",
        wrong: [
          "节气是按照月亮的圆缺来划分的，因而属于“阴历”的一部分",
          "二十四个节气的名称，都是用来反映一年中气温的冷暖变化的",
          "节气形成于黄河流域，因而对其他地区的农业生产毫无用处",
        ],
        ground:
          "节气是按照太阳在一年中的位置来划分的：太阳在黄道上每移动十五度，就到了一个新的节气。正因为如此，节气在公历中的日期相当稳定",
        reasons: [
          t(
            "The reverse: paragraph 2 denies the solar terms are lunar; the moon sets months, the sun sets terms.",
            "与原文相反：第二段开头说“很多人以为节气属于‘阴历’，其实不然”，月亮圆缺定的是月份，节气按太阳划分。",
          ),
          t(
            "Part for whole: only some terms, like Minor Heat and Major Cold, mark temperature.",
            "以偏概全：第一段说节气有的标示季节、有的反映气温、有的记录降水、有的描述物候，反映气温的只是小暑、大寒一类。",
          ),
          t(
            "Overreaches: paragraph 6 says other regions adapted the terms, not that they were useless.",
            "推断绝对化：第六段说各地根据本地气候对农时和农谚作了调整，说明节气是改着用，不是“毫无用处”。",
          ),
        ],
        check: t(
          "Check by the solstices in paragraph 2: the shortest and longest days are set by the sun, which is why the dates hold in the solar calendar; by the moon they would wander.",
          "用第二段的冬至、夏至再对：冬至前后白天最短、夏至前后白天最长，这是由太阳的位置决定的，所以节气在公历里日子稳定；若按月亮圆缺划分，日期就会年年游移。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "作者认为“节气只能保存在博物馆里”的看法有一定道理，却失之简单",
        wrong: [
          "作者赞同现代农业不再需要节气，认为节气已经完成了历史使命",
          "因为被列入非物质文化遗产名录，节气才能够流传两千多年",
          "各地调整农时和农谚，说明节气在南方等地已被完全放弃",
        ],
        ground: "这种看法有一定道理，却失之简单。",
        reasons: [
          t(
            "Wrong speaker: “its mission is done” is what “some people” say; the writer calls it too simple.",
            "张冠李戴：“已经完成了历史使命”是第四段转述的“有人认为”，作者紧接着说它“失之简单”。",
          ),
          t(
            "Wrong cause: listing came in 2016; the terms lasted because they stayed part of life.",
            "因果错位：列入名录是2016年的事；末段说节气流传两千多年，是因为“一直与人们的生活息息相关”。",
          ),
          t(
            "Misreads: adjusting means using; nothing says they were abandoned.",
            "曲解原文：第六段说各地“调整”农时和农谚，正说明一直在用；“完全放弃”在文中找不到。",
          ),
        ],
        check: t(
          "Check by what follows: paragraph 5 lists the value that remains while saying it lies “not only” in farming, granting part of the claim, exactly “some truth, but too simple”.",
          "看作者接下来的写法：第五段一面列出节气今天的价值，一面说它的价值“并不只在于指导耕种”，承认了它不再主要用于耕种的一面，正是“有一定道理，却失之简单”。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第五段用“首先”“其次”“再次”，从方法、生活、文化三方面论证节气今天仍有价值",
        wrong: [
          "第三段引用农谚，意在论证节气在现代农业生产中仍然不可替代",
          "第四段运用类比论证，把二十四节气比作博物馆里收藏的文物",
          "第六段列举学校和社区的活动，证明节气已完全融入现代生活",
        ],
        ground: "首先，节气所包含的观察自然的方法并没有过时。",
        reasons: [
          t(
            "Wrong era: the proverbs show the original farming use, before forecasts.",
            "时代错位：第三段的农谚说明节气“最初的用途在农业生产”，讲的是没有天气预报的年代，不是现代农业。",
          ),
          t(
            "No analogy: “kept in a museum” is the quoted view, not the writer's comparison.",
            "无中生有：第四段是转述一种看法，“保存在博物馆里”是那种看法自己的说法，作者没有在作类比。",
          ),
          t(
            "Overstates: these are “attempts”, not complete success.",
            "夸大：第六段说学校、社区的活动是“让节气重新进入生活的尝试”，选项把“尝试”说成“已完全融入”。",
          ),
        ],
        check: t(
          "Check by where each point lands: a method akin to science, customs that mark time's rhythm, poems that open classical culture.",
          "看三层各自的落点：观察自然的方法“与今天的科学精神是相通的”，习俗让人“感受到时间的节奏”，诗词是“打开古典文化的钥匙”，正好是方法、生活、文化三方面。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先介绍节气的内容与划分依据，再说明其原初用途，然后针对“已过时”的看法展开辩驳，最后点明观点",
        wrong: [
          "文章开篇即提出中心论点，接着全部用事例证明节气是农耕社会的“时间表”，最后总结全文",
          "文章第二段纠正“节气属于阴历”的误解，这一段是全文中心论点所在，其余各段都围绕它展开",
          "文章各段之间是并列关系，分别介绍二十四节气在黄河流域、南方和西北等地的流传情况",
        ],
        ground: "那么，在城市化和农业机械化的今天，这张时间表还有没有用？",
        reasons: [
          t(
            "Wrong outline: the opening defines the terms, the timetable is paragraph 3, and the core is the rebuttal after it.",
            "思路说错：开篇介绍节气是什么，“时间表”只是第三段对原初用途的概括；全文的重点在第四段以后的辩驳，并非全部用事例。",
          ),
          t(
            "Wrong thesis: paragraph 2 corrects a misconception; the thesis is in paragraphs 5 to 7.",
            "中心论点找错：第二段只是纠正一个常识误解；全文观点是节气今天仍有价值、要在使用中传承，在第五至七段。",
          ),
          t(
            "Wrong structure: the regions appear only in paragraph 6; the paragraphs run introduction, use, rebuttal, conclusion.",
            "结构说错：黄河流域、南方、西北只在第六段一处提到，各段依次是介绍、用途、辩驳、结论，不是并列的地域介绍。",
          ),
        ],
        check: t(
          "Check by paragraph 4's role: it states the “mission accomplished” view and calls it too simple; paragraphs 5 and 6 rebut it, and the last states the view.",
          "看第四段的作用：它先摆出节气“已经完成了历史使命”的看法，再判为“失之简单”，第五、六段才逐层辩驳，末段说传统文化的生命力“在于被人们使用”，点明观点，与正确选项的顺序一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "文章认为二十四节气在今天仍有价值，理由有哪些？请简要概括。",
        model:
          "①节气包含的长期细致观察自然、从现象中寻找规律的方法，与今天的科学精神相通；②节气习俗仍在影响生活，让人感受时间的节奏和季节的变化；③节气连接着丰富的文学艺术传统，有助于读懂古典文化。",
      },
      {
        ask: "文章说节气是“在使用中不断变化的活的传统”，请结合原文简要分析。",
        model:
          "①节气主要形成于黄河流域，物候与各地不完全一致，历史上各地早已根据本地气候调整农时和农谚；②今天学校带学生观察记录、社区举办节气活动，让节气重新进入生活。可见节气不是僵死的条文，而是在使用中不断适应和更新。",
      },
    ],
  },
  {
    title: "被低估的湿地",
    body: `在许多人的印象中，湿地不过是一片泥泞的洼地：走不进去，种不了庄稼，还容易滋生蚊虫。过去很长一段时间里，人们把排干湿地、开垦农田或修建房屋看作改造自然的成就。随着认识的加深，人们逐渐发现，这些看似“无用”的土地，其实承担着许多别的土地难以替代的功能。保护湿地，也渐渐从少数专家的呼吁，变成了越来越多人的共识。

什么是湿地？简单说来，湿地是陆地和水域之间的过渡地带，土壤长期或季节性地被水浸泡，生长着适应潮湿环境的植物。沼泽、滩涂、河流、湖泊、红树林、泥炭地都属于湿地；按照国际上通行的定义，水库、稻田等人工水域也可以算作湿地。1971年，一些国家在伊朗的拉姆萨尔签订了保护湿地的国际公约，此后，每年的2月2日被定为世界湿地日。

湿地常被称为“地球之肾”，这是因为它有净化水质的本领。水流进入湿地后速度变慢，所携带的泥沙逐渐沉积下来；湿地中的植物和微生物还能吸收、分解水中的一部分污染物。经过湿地的“过滤”，流出的水往往比流入时清澈。因此，一些地方会在污水处理厂的下游建设人工湿地，让处理过的水再经过一段“自然的过滤”。当然，这种净化能力是有限度的，如果排入的污染物太多，超过了湿地的承受能力，湿地本身也会遭到破坏。

湿地还像一块巨大的海绵，能够调节水量。雨季时，它吸收和储存大量雨水，减缓洪峰；旱季时，它又把储存的水慢慢释放出来，补充河流和地下水。沿海的红树林和滩涂则能削弱风浪，减轻风暴潮对海岸的冲击。从这个意义上说，保护湿地也是在为人类自身减少灾害。

湿地又是生物多样性丰富的地方。水、土和阳光在这里交汇，养育了大量的水生植物、鱼类、两栖动物和昆虫，也为鸟类提供了食物和栖息地。湿地中的芦苇、香蒲等植物，还为许多小动物提供了藏身和筑巢的地方。许多候鸟每年在繁殖地和越冬地之间长途迁徙，途中需要在湿地停歇、补充能量。一片停歇地消失，就可能影响整条迁徙路线上的鸟群。

此外，湿地在储存碳方面也有重要作用。在一些长期积水的湿地里，植物死后不易完全分解，残体一层层堆积，逐渐形成泥炭，其中的碳便被长期封存起来。泥炭地的面积虽然不大，储存的碳却相当可观。一旦排水开垦，泥炭暴露在空气中加速分解，原本封存的碳就会重新释放出来。这也是泥炭地的保护越来越受到重视的原因之一。

湿地的这些功能，平时并不显眼，人们往往在失去它之后才意识到它的价值：洪水来得更猛了，河水变得浑浊了，熟悉的鸟儿不再飞来。正因为湿地的价值大多不能直接换成粮食或房屋，它才长期被低估。一片湿地一旦被填平，要想恢复往往需要很长的时间和很高的代价，有些损失甚至无法挽回。今天，越来越多的地方开始退耕还湿、修复湿地，这说明人们看待土地的眼光正在改变：一块土地的价值，不仅在于它能生产什么，还在于它为整个自然系统做了什么。`,
    understanding: [
      {
        ask: "下列关于湿地的理解，正确的一项是",
        right: "按照国际上通行的定义，水库、稻田等人工水域也可以算作湿地",
        wrong: [
          "湿地的净化能力没有限度，可以容纳任意多的污染物而不受损",
          "湿地被称为“地球之肾”，是因为它能吸收和储存大量的雨水",
          "泥炭地的面积十分广大，因此其中储存的碳也相当可观",
        ],
        ground: "按照国际上通行的定义，水库、稻田等人工水域也可以算作湿地。",
        reasons: [
          t(
            "The reverse: paragraph 3 says the cleaning power has limits.",
            "与原文相反：第三段说“这种净化能力是有限度的”，污染物超过承受能力，湿地本身也会遭到破坏。",
          ),
          t(
            "Wrong label: “kidney” is about cleaning water; storing rain is the “sponge”.",
            "张冠李戴：“地球之肾”说的是净化水质；吸收、储存雨水是第四段“海绵”的比喻。",
          ),
          t(
            "The reverse: peatlands are small in area but store much carbon.",
            "与原文相反：第六段说泥炭地“面积虽然不大，储存的碳却相当可观”。",
          ),
        ],
        check: t(
          "Check by the wording: natural wetlands are listed first, then “by the international definition” adds man-made waters; the option keeps “may also count”, not “are”.",
          "看句子的说法再对：前面先列沼泽、滩涂、河流等天然湿地，再用“按照国际上通行的定义”把人工水域加进来，原文说的是“也可以算作”，选项保留了“也可以”，没有说成“都是”。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "泥炭地一旦被排水开垦，原本封存在泥炭中的碳就会重新释放出来",
        wrong: [
          "一片停歇地消失，必然导致整条迁徙路线上的鸟群全部消失",
          "湿地长期被低估，是因为它容易滋生蚊虫，而且种不了庄稼",
          "1971年签订湿地公约时，各国当即把2月2日定为世界湿地日",
        ],
        ground: "一旦排水开垦，泥炭暴露在空气中加速分解，原本封存的碳就会重新释放出来。",
        reasons: [
          t(
            "Possibility made certain: it “may affect” the flocks, not destroy them all.",
            "把可能说成必然：第五段说一片停歇地消失“就可能影响”整条迁徙路线上的鸟群，选项改成“必然”“全部消失”。",
          ),
          t(
            "Wrong cause: mosquitoes are the popular image; the cause given is that value is not turned into grain or houses.",
            "原因找错：蚊虫、种不了庄稼是第一段“许多人的印象”；末段说被低估是因为价值“大多不能直接换成粮食或房屋”。",
          ),
          t(
            "Wrong time: the day was set “later”, not at once.",
            "时间混淆：第二段说签约“此后”才把2月2日定为世界湿地日，选项改成了“当即”。",
          ),
        ],
        check: t(
          "Check by the last sentence of paragraph 6: this is a reason peatland protection draws attention; if draining released no carbon, there would be no such reason.",
          "用第六段末句再对：作者说这“也是泥炭地的保护越来越受到重视的原因之一”；如果排水开垦不会放出封存的碳，就谈不上为此保护泥炭地。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文说明和论证的分析，正确的一项是",
        right: "文章把湿地比作“巨大的海绵”，形象地说明了它雨季储水、旱季释水的作用",
        wrong: [
          "第二段提到湿地公约，是为了证明湿地的净化能力是有限度的",
          "第五段举候鸟迁徙的例子，意在说明湿地具有调节水量的功能",
          "第三段运用对比论证，说明湿地中泥沙的作用比植物更为重要",
        ],
        ground: "湿地还像一块巨大的海绵，能够调节水量。",
        reasons: [
          t(
            "Wrong function: the convention shows international concern; the limit on cleaning is in paragraph 3.",
            "作用张冠李戴：第二段提公约是交代湿地受到国际重视；净化能力有限是第三段末尾说的，与公约无关。",
          ),
          t(
            "Wrong function: migrating birds show biodiversity, not water control.",
            "功能张冠李戴：候鸟迁徙在第五段，说明的是湿地维持生物多样性、为鸟类提供停歇地。",
          ),
          t(
            "Invents a comparison: silt and plants are listed together, not ranked.",
            "无中生有：第三段依次说泥沙沉积和植物、微生物分解，两者并列，没有比较谁更重要。",
          ),
        ],
        check: t(
          "Check by the sponge's two powers: it soaks up water and gives it back, matching storage in the rainy season and slow release in the dry season.",
          "用海绵的两种本事再对：海绵能吸水，一挤又把水放出来，正对应原文“雨季时，它吸收和储存大量雨水”和“旱季时，它又把储存的水慢慢释放出来”，比喻的两面都在下文落实了。",
        ),
      },
      {
        ask: "下列对文章结构的分析，正确的一项是",
        right: "第三至六段分别说明湿地净化水质、调节水量、维持生物多样性和储存碳的功能，是并列关系",
        wrong: [
          "第一段先肯定排干湿地的做法，以下各段再逐一论证这种做法的合理性，最后总结全文",
          "第二段介绍了湿地的定义和国际公约，这一段是全文的中心论点所在，统领以下各段",
          "最后一段与前文是转折关系，指出湿地的种种功能平时并不显眼，因而其实并不重要",
        ],
        ground: "此外，湿地在储存碳方面也有重要作用。",
        reasons: [
          t(
            "The reverse: draining is the old view, which the passage overturns.",
            "与原文相反：第一段说排干湿地是“过去”的看法，随后笔锋一转说湿地的功能难以替代，全文是否定这种做法的。",
          ),
          t(
            "Wrong thesis: paragraph 2 defines wetlands; the thesis is in the last paragraph.",
            "中心论点找错：第二段只交代湿地的定义和公约；全文观点在末段，即土地的价值还在于它为整个自然系统做了什么。",
          ),
          t(
            "Misreads: “not conspicuous” explains why wetlands are undervalued, not that they matter little.",
            "曲解：末段说功能“平时并不显眼”、失去后才知道价值，是要说明湿地重要却被低估，不是“并不重要”。",
          ),
        ],
        check: t(
          "Check by the openings “is often called”, “is also like”, “is moreover”, “besides”: each brings one function, side by side, none derived from another.",
          "看四段开头的词：“湿地常被称为”“湿地还像”“湿地又是”“此外”，一段引出一种功能，彼此不分先后、也不互相推导，正是并列关系。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，湿地有哪些功能？请简要概括。",
        model:
          "①净化水质：减缓水流使泥沙沉积，植物和微生物吸收、分解部分污染物；②调节水量：雨季储水减缓洪峰，旱季释水补充河流和地下水，沿海湿地还能削弱风浪；③维持生物多样性，为鸟类提供食物、栖息地和迁徙停歇地；④储存碳，泥炭长期封存碳。",
      },
      {
        ask: "文章认为湿地长期被低估的原因是什么？最后一段说人们“看待土地的眼光正在改变”，应当怎样理解？",
        model:
          "原因：湿地的功能平时不显眼，价值大多不能直接换成粮食或房屋，人们往往失去后才意识到。理解：过去只以能生产什么来衡量土地，如今退耕还湿、修复湿地，说明人们认识到土地的价值还在于它为整个自然系统做了什么。",
      },
    ],
  },
  {
    title: "词语也有一生",
    body: `词语像人一样，也有自己的一生。它们诞生，成长，有的变换了模样，有的悄悄退场，有的在新的时代里又获得了新的生命。我们今天习以为常的许多词语，如果翻开古书去查一查，常常会发现它们原来的意思与今天大不相同。

词义变化的一种常见情形是范围扩大。“江”和“河”在上古时期原本是专名，“江”指长江，“河”指黄河。后来，这两个字渐渐用来泛指较大的河流，人们才有了“珠江”“淮河”这样的说法。与此相反的情形是范围缩小。“臭”字原来泛指各种气味，香的、难闻的都可以叫“臭”；后来它的意思缩小，只指难闻的气味，原来的泛称就由“气味”一类的词来承担了。“丈人”在古代可以泛称年长的男子，后来常用来专指妻子的父亲，也是词义范围缩小的例子。

还有一种情形是词义的转移，也就是一个词由指称这种事物或动作，变为指称另一种相关的事物或动作。古汉语里的“走”是跑的意思，“守株待兔”的故事里，兔子就是“走”着撞上树桩的，那是在奔跑。而古人表示今天“走”的意思，常用的是“行”字。读古书时如果用今天的意思去理解，就会把一只狂奔的兔子想象成慢慢踱步的样子。又如“闻”字，本义是听见，后来才多用来表示用鼻子嗅。

词语的感情色彩也会改变。“爪牙”一词，在很早的诗歌里用来比喻勇武的得力助手，带有称赞的意味；后来它渐渐专指坏人的帮凶，变成了贬义词。“牺牲”最初指古代祭祀时用的牲畜，后来引申为为了正义的目的舍弃自己的生命，意思变得庄重而崇高。同一个词语，在不同的时代可以带给人截然不同的感受。

词义为什么会变化？原因是多方面的。社会生活变了，新的事物不断出现，旧的事物逐渐消失，语言就要随之调整；人们的认识深化了，原有的说法不够用了，也会推动词义的发展。此外，人们在说话时常常借用比喻、引申等方式，使一个词的用法不断延伸，久而久之，延伸出来的意思可能取代原来的意思。有些变化来自一时的误用，用的人多了，也就被大家接受下来。语言是交流的工具，它的变化归根到底是为了更好地满足人们交流的需要。

了解词义的变化，对我们有什么用处呢？最直接的用处，是帮助我们读懂古书。很多误读，正是由于用今天的意思去理解古代的词语，也就是所谓“以今释古”。了解了词语的来龙去脉，读古文时就会多一分警惕，遇到熟悉的字眼也不急于下结论，而是结合上下文推敲它在当时的含义。即使在今天的阅读中，了解一个词的本义，也常常能帮助我们更准确地体会它的引申义，用起词来也更有分寸。

更深一层说，词语的历史也是文化的历史。一个词怎样诞生，怎样变化，往往记录着当时人们的生活方式和思想观念。追溯词语的一生，就像打开一扇窗，可以看见古人怎样生活、怎样思考。比如“牺牲”的本义，就让我们看到祭祀在古人生活中占有多么重要的位置。从这个意义上说，查字典不只是一项学习任务，也可以是一次有趣的文化旅行。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解，正确的一项是",
        right: "“江”“河”由专指长江、黄河变为泛指较大的河流，属于词义范围的扩大",
        wrong: [
          "“臭”由泛指各种气味变为专指难闻的气味，属于词义的转移",
          "古汉语中的“走”和“行”意思相同，都表示今天“走”的意思",
          "“牺牲”一词由褒义变为贬义，说明词语的感情色彩会改变",
        ],
        ground: "“江”和“河”在上古时期原本是专名，“江”指长江，“河”指黄河。后来，这两个字渐渐用来泛指较大的河流",
        reasons: [
          t(
            "Wrong category: 臭 is narrowing; shift is 走 and 闻.",
            "类别混淆：第二段把“臭”列为“范围缩小”的例子；词义转移是第三段“走”“闻”一类。",
          ),
          t(
            "The reverse: in old Chinese 走 meant run and 行 meant walk.",
            "与原文相反：第三段说古汉语的“走”是跑，表示今天“走”的意思用“行”，两字意思不同。",
          ),
          t(
            "Wrong word: 爪牙 turned bad; 牺牲 grew solemn and noble.",
            "张冠李戴：由褒变贬的是“爪牙”；“牺牲”是从祭祀的牲畜变得“庄重而崇高”。",
          ),
        ],
        check: t(
          "Check by “in contrast” in the same paragraph: “smell” and “father-in-law” come under narrowing, the opposite of the two rivers, so the rivers are widening.",
          "用同段的“与此相反”再对：“臭”和“丈人”被放在“与此相反的情形是范围缩小”之下，和“江”“河”一缩一扩，可见“江”“河”属于扩大。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "用今天的意思去理解古代的词语，是造成误读古书的一个原因",
        wrong: [
          "词义变化的根本原因，在于人们说话时喜欢借用比喻和引申",
          "只要了解了词语的来龙去脉，就一定能读懂所有的古代典籍",
          "词语延伸出来的意思，久而久之一定会取代它原来的意思",
        ],
        ground: "很多误读，正是由于用今天的意思去理解古代的词语，也就是所谓“以今释古”。",
        reasons: [
          t(
            "Part for whole: figures of speech are one cause among several; at root it is the need to communicate.",
            "以偏概全：第五段说原因是多方面的，比喻引申只是“此外”的一条；“归根到底”是为了满足交流的需要。",
          ),
          t(
            "Absolute claim: knowing changes makes one more careful, not able to read everything.",
            "绝对化：第六段说了解词义变化会让人“多一分警惕”，还要结合上下文推敲，没有说一定能读懂所有古籍。",
          ),
          t(
            "Possibility made certain: “may replace”, not “will”.",
            "把可能说成必然：第五段说延伸出来的意思“可能取代原来的意思”，选项改成“一定会”。",
          ),
        ],
        check: t(
          "Check by the hare in paragraph 3: reading the old word for “run” as “walk” turns a racing hare into a stroller, a live case of the misreading paragraph 6 describes.",
          "用第三段的兔子再对：读者若把“走”当成今天的步行，就会把狂奔的兔子想成慢慢踱步，这正是以今释古造成误读的实例，第六段的判断有了着落。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "文章举“守株待兔”中兔子奔跑的例子，具体说明以今义理解“走”会造成误读",
        wrong: [
          "文章开篇把词语比作人，运用了对比论证，突出词语与人的不同之处",
          "第四段列举“爪牙”“牺牲”两例，都是为了说明词义范围的缩小",
          "第五段引用古书中的原话，论证了词义变化有多方面的复杂原因",
        ],
        ground: "“守株待兔”的故事里，兔子就是“走”着撞上树桩的，那是在奔跑。",
        reasons: [
          t(
            "Wrong method: the opening likens words to people; it does not contrast them.",
            "方法说错：开篇说词语“像人一样，也有自己的一生”，是比喻二者相似，不是对比二者的不同。",
          ),
          t(
            "Wrong category: paragraph 4 is about connotation; narrowing is in paragraph 2.",
            "类别混淆：第四段两例说明的是感情色彩的改变；范围缩小是第二段的“臭”“丈人”。",
          ),
          t("Invented: paragraph 5 quotes no old text.", "无中生有：第五段直接分析原因，没有引用古书原话。"),
        ],
        check: t(
          "Check by the second example in the paragraph: a word for hearing that came to mean smelling sits beside “zou” as transfer, so the hare shows the old and new senses of one word.",
          "用同段的“闻”再对：“闻”本义是听见，后来多指用鼻子嗅，和“走”同属词义的转移；两例并举，说明这一段讲的是转移，兔子一例是要具体显出“走”的古今之别。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先分类说明词义变化的几种情形，再分析变化的原因，最后阐述了解词义变化的意义",
        wrong: [
          "文章先分析词义变化的原因，再举例加以说明，最后号召人们保护古代的词语不被改变",
          "第二段到第四段是层层递进的关系，后一种变化情形都以前一种变化情形为基础",
          "最后一段否定了前一段的观点，认为读懂古书并不重要，查字典只是一次文化旅行",
        ],
        ground: "词义为什么会变化？原因是多方面的。",
        reasons: [
          t(
            "Wrong order and view: types come first, causes in paragraph 5, and no one is told to stop change.",
            "顺序和观点都错：文章先分类举例，第五段才讲原因；作者说变化是为了满足交流需要，并没有号召阻止词语变化。",
          ),
          t(
            "Wrong relation: paragraphs 2 to 4 are parallel types.",
            "关系判断错：第二至四段分别说范围、转移、感情色彩几种情形，是并列，后一种不以前一种为基础。",
          ),
          t(
            "The reverse: “going deeper” builds on the previous paragraph.",
            "与原文相反：末段用“更深一层说”承接上段，在读懂古书之外再进一层讲文化意义，不是否定。",
          ),
        ],
        check: t(
          "Check by the openings: paragraphs 2 to 4 sort the kinds of change, paragraph 5 asks why, and paragraphs 6 and 7 ask what use it is, the order of the right option.",
          "看各段的开头：第二至四段以“一种常见情形”“还有一种情形”“感情色彩也会改变”分类，第五段“为什么会变化”讲原因，第六、七段“有什么用处”“更深一层说”讲意义，顺序与正确选项一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，词义的变化有哪几种情形？请结合文中的例子简要概括。",
        model:
          "①范围扩大，如“江”“河”由专指长江、黄河变为泛指较大的河流；②范围缩小，如“臭”由泛指气味变为只指难闻的气味；③词义转移，如“走”由跑变为今天的走；④感情色彩改变，如“爪牙”由褒变贬，“牺牲”变得庄重崇高。",
      },
      {
        ask: "文章认为了解词义的变化有哪些用处？请简要概括。",
        model:
          "①最直接的是帮助读懂古书，避免以今释古，读古文时结合上下文推敲词语在当时的含义；②更深一层，词语的历史记录着当时人们的生活方式和思想观念，追溯词语的变化可以了解古人怎样生活、怎样思考。",
      },
    ],
  },
  {
    title: "园林里的借景",
    body: `中国古典园林的面积往往不大，尤其是江南的私家园林，许多只占城中一角，却能让人觉得山重水复、意趣无穷。造园者是怎样在有限的空间里创造出丰富的景致的？其中一个重要的办法，就是“借”。

明代末年的造园家计成在《园冶》中说：“园林巧于因借，精在体宜。”所谓“因”，是依循地势和环境，因地制宜；所谓“借”，是把园外的景物纳入园内的视野。园墙能够围住一块土地，却围不住人的目光。造园者正是看到了这一点，才不把园子的边界当作视野的边界。远处的山峦、塔影，邻家的树木，天上的云霞，都可以被巧妙地“借”进园中，成为园景的一部分。

借景的方式多种多样。最常被人提起的是远借，即把远处的景物借入园中。在苏州拙政园的一些地方向西望去，可以看到园外远处的北寺塔，塔影仿佛就立在园中的树木和水面之上，使园子在视觉上向远方延伸。北京的颐和园也把玉泉山上的塔和更远的西山借入景中，园内园外连成一片。除了远借，还有借邻家景物的邻借，抬头看高处、低头看下方的仰借和俯借，以及借四季、晨昏变化入景的应时而借。这些借景的方式，让园子的边界在人的感受中变得模糊，园子也就显得比实际更加开阔。

与借景相辅相成的，是对视线的精心安排。园中的墙上常开着形状各异的门洞和窗洞，人从这里望出去，看到的是被框起来的一幅画：一丛竹子，一块山石，或者半面池塘。这种手法常被称为框景。还有一些窗户用砖瓦拼出镂空的图案，景物在花纹之间若隐若现，让人生出走过去看个究竟的愿望。园林中的道路也很少笔直，而是曲折迂回，人每走几步，眼前的景象就有所变化，这就是所谓的“移步换景”。框景让人停下来细看，移步换景则引人不断向前，一静一动之间，小小的园子仿佛变得深不可测。

借景并不是看见什么就借什么。“精在体宜”中的“宜”字十分要紧：借来的景物要与园内的景致相协调，位置、大小、远近都要恰到好处。《园冶》中还有“俗则屏之，嘉则收之”的说法，意思是，不美的景物要设法遮挡，美好的景物才收入眼中。比如，园外若有杂乱的房屋，造园者便会用树木、假山或高墙把它挡住，而把远山、塔影留在视线之中。可见，借景既需要开放的眼光，也需要严格的取舍。

借景背后，体现的是一种看待人与自然、局部与整体的态度。造园者不把园子看成与外界隔绝的封闭空间，而是把它放在更大的山水环境中去构思，让有限的园子与无限的天地相通。园林中的一草一木、一墙一窗，都不是孤立的存在，而是在与周围景物的关系中显出意义。这种思想，在今天仍然有启发意义。现代城市里的建筑和公园，有时只顾自身的造型，而不考虑与周围环境的关系，结果彼此遮挡、互不相干。如果设计者也能学一学古人的“借”，在规划时留出视线的通道，让建筑与山水、与城市彼此照应，我们的城市也许会更加和谐，人们在其中生活，也会更多地感受到自然的气息。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解，正确的一项是",
        right: "“借”是把园外的景物纳入园内的视野，使有限的园子在视觉上得以延伸",
        wrong: [
          "“因”和“借”意思相同，都是指把园外的景物纳入园内的视野",
          "江南私家园林的面积都很大，因此能让人觉得山重水复、意趣无穷",
          "借景就是看见什么就借什么，园外的一切景物都可以借入园中",
        ],
        ground: "所谓“借”，是把园外的景物纳入园内的视野。",
        reasons: [
          t(
            "Confuses terms: 因 follows the site; 借 draws in outside scenery.",
            "混淆概念：第二段说“因”是依循地势和环境、因地制宜，“借”才是把园外景物纳入视野，两者不同。",
          ),
          t("The reverse: the gardens are usually small.", "与原文相反：第一段说园林面积“往往不大”，许多私家园林“只占城中一角”。"),
          t(
            "The reverse: paragraph 5 says not everything is borrowed.",
            "与原文相反：第五段开头说“借景并不是看见什么就借什么”，还要“俗则屏之，嘉则收之”。",
          ),
        ],
        check: t(
          "Check by the Humble Administrator's Garden in paragraph 3: the pagoda outside seems to stand among the garden's trees and water, the outside taken into the view and the garden stretched outward.",
          "用第三段的拙政园再对：从园中向西望能看到园外的北寺塔，“塔影仿佛就立在园中的树木和水面之上”，这正是把园外景物纳入园内视野，使园子向远方延伸。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "框景是借助门洞、窗洞把景物框起来，使人看到如画一般的景致",
        wrong: [
          "拙政园和颐和园都把北寺塔借入园中，使园内园外连成一片",
          "园林中的道路曲折迂回，主要是为了遮挡园外那些不美的景物",
          "现代城市建筑彼此遮挡，是因为设计者完全不了解古典园林",
        ],
        ground: "人从这里望出去，看到的是被框起来的一幅画",
        reasons: [
          t(
            "Wrong garden: the Humble Administrator's Garden borrows the North Temple Pagoda; the Summer Palace borrows Jade Spring Hill and the Western Hills.",
            "张冠李戴：借北寺塔的是苏州拙政园，颐和园借的是玉泉山上的塔和西山。",
          ),
          t(
            "Wrong purpose: winding paths change the view; trees, rockeries and walls hide ugliness.",
            "目的说错：道路曲折是为了“移步换景”、引人向前；遮挡不美的景物靠的是树木、假山或高墙。",
          ),
          t(
            "Invented cause: the text faults designers' focus, not their ignorance.",
            "无中生有：末段说现代建筑有时只顾自身造型、不考虑周围环境，没有说设计者完全不了解古典园林。",
          ),
        ],
        check: t(
          "Check by “stillness and motion” in the same paragraph: framing “makes one stop and look”, set against the shifting views that draw one on; a framed scene holds the eye like a picture.",
          "用同段的“一静一动”再对：作者说框景“让人停下来细看”，和移步换景“引人不断向前”相对，被框起来的景物让人驻足观看，正像在看一幅画。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "文章引用《园冶》中的话，既解释了“因借”的含义，又为论述借景的取舍提供了依据",
        wrong: [
          "第三段列举拙政园和颐和园的例子，意在说明北方园林比江南园林更善于借景",
          "第四段运用比喻论证，把园林比作一幅画，论证了框景比借景更为重要",
          "最后一段运用对比论证，说明现代城市的设计已经全面超越了古典园林",
        ],
        ground: "明代末年的造园家计成在《园冶》中说：“园林巧于因借，精在体宜。”",
        reasons: [
          t(
            "Invents a comparison: both gardens illustrate distant borrowing.",
            "无中生有：两例一南一北，都用来说明远借，文中没有比较哪方更善于借景。",
          ),
          t("Wrong relation: framing and borrowing complement each other.", "关系说错：第四段说框景与借景“相辅相成”，没有说哪个更重要。"),
          t(
            "The reverse: modern cities should learn from the old gardens.",
            "与原文相反：末段说现代城市有时彼此遮挡，主张向古人学“借”，不是现代超越了古典。",
          ),
        ],
        check: t(
          "Check by the two uses of the treatise: paragraph 2 explains the two words, and paragraph 5 returns to “fitness” and adds “screen the vulgar, take in the fine” to ground the choosing.",
          "看《园冶》两处引文的用途：第二段用“巧于因借，精在体宜”解释“因”和“借”，第五段又回到“宜”字，并引“俗则屏之，嘉则收之”说明借景要有取舍，一处释义，一处立据。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由园林面积小而景致丰富的现象引出“借”，再阐释其含义、方式和原则，最后联系现代城市建设",
        wrong: [
          "文章先批评现代城市建筑彼此遮挡的现象，再以古典园林为例，提出改进城市设计的具体办法",
          "第四段与第三段是转折关系，第四段介绍框景和移步换景，否定了第三段所说借景的作用",
          "第五段是全文的总结，指出借景只需要开放的眼光，园外的景物越多，园子就越显得丰富",
        ],
        ground: "造园者是怎样在有限的空间里创造出丰富的景致的？其中一个重要的办法，就是“借”。",
        reasons: [
          t(
            "Wrong order: modern cities come only at the end.",
            "顺序颠倒：文章从园林的现象写起，到最后一段才联系现代城市，现代城市不是开头。",
          ),
          t(
            "Wrong relation: paragraph 4 adds to borrowing, it does not deny it.",
            "关系判断错：第四段开头说框景等手法“与借景相辅相成”，是补充，不是否定。",
          ),
          t(
            "Part for whole: borrowing needs both openness and selection; the summary is the last paragraph.",
            "以偏概全：第五段说借景“既需要开放的眼光，也需要严格的取舍”，不美的要遮挡；全文的总结也在最后一段，不在第五段。",
          ),
        ],
        check: t(
          "Check by the opening and the close: the first paragraph's question leads to borrowing, the last brings it to modern cities, and meaning, methods and principle come between.",
          "看首尾是否相应：首段用问句从“有限的空间”引出“借”，末段说“如果设计者也能学一学古人的‘借’”，联系现代城市，中间依次是含义、方式、原则，与正确选项一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，古典园林是怎样在有限的空间里创造丰富景致的？请简要概括。",
        model:
          "①借景：通过远借、邻借、仰借、俯借和应时而借，把园外景物纳入园内视野；②框景：用门洞、窗洞把景物框成一幅画；③用镂空的窗户使景物若隐若现，引人前往；④道路曲折迂回，移步换景。",
      },
      {
        ask: "结合原文，谈谈古人的“借”对今天的城市建设有什么启发。",
        model:
          "古人不把园子看成封闭空间，而是放在更大的山水环境中构思，使局部与整体、人与自然相通；借景又讲究“体宜”，收佳屏俗。今天的城市规划也应考虑建筑与周围环境的关系，留出视线通道，让建筑与山水、城市彼此照应，避免彼此遮挡、互不相干。",
      },
    ],
  },
  {
    title: "凌阴里的冰",
    body: `炎热的夏天，从冰箱里取出一块冰，在今天是再平常不过的事。可是在没有制冷机器的年代，人们想在夏天用上冰，只有一个办法：冬天把冰存起来，留到夏天。这件事听起来简单，做起来却要和时间、和热量反复较量。

我国藏冰的历史很早。《诗经·豳风·七月》里写道：“二之日凿冰冲冲，三之日纳于凌阴。”意思是寒冬时节到河上凿冰，再把冰块送进专门的冰窖。“凌阴”就是古人对冰窖的称呼。据《周礼》记载，周代还设有“凌人”一职，专门掌管取冰、藏冰和用冰。可见至迟在那个时候，藏冰已经不是个别人家的小事，而是一项有人负责的公共事务。

冰存得住，靠的不是冷，而是隔热。冰本身并不会“产生”寒冷，它只是在吸收外界热量的过程中慢慢融化。藏冰的全部学问，就在于尽量减少传到冰上的热量。古人的冰窖大多挖在地下，因为地下深处的温度一年中变化不大，夏天远比地面凉爽。冰块入窖时，层与层之间、冰与窖壁之间，要铺上厚厚的稻草、谷糠或芦席。这些材料松软多孔，里面存着许多不流动的空气，而静止的空气恰恰是很差的导热体。窖口则用土层封严，减少开启的次数。有的冰窖还在底部设有排水的通道，让融化的水及时流走，不让它泡着冰块加快融化。

这样做，损耗仍然不小。冬天藏进去的冰，到了夏天往往只剩下一部分，所以古人藏冰总要多藏一些，以备消耗。正因为不易，夏天的冰一向珍贵。在很长的时间里，它主要供宫廷祭祀、保存食物和防暑之用，普通百姓难得享用。到了明清时期，北京一带官办和民办的冰窖都有不少，每到夏季，有人专门在街头卖冰，冰才渐渐走进寻常人家。

今天，电冰箱和冷库早已取代了冰窖，但古人藏冰的道理并没有过时。冰箱的箱壁里填着保温材料，冷库的墙体做得又厚又密，运输生鲜的冷藏车也要尽量少开车门，这些做法的用意，和在冰块之间铺稻草、把窖口封严是一致的：不是制造更多的冷，而是不让热量进来。只不过，今天的人们多了一样古人没有的手段，那就是用机器把热量从低温的地方“搬”到高温的地方去。

回头看，藏冰这件事最可贵的，不只是具体的技术，更是背后那种顺应自然、精打细算的思路。古人无法改变冬冷夏热的规律，就借冬天的寒冷为夏天作准备；无法阻止冰的融化，就千方百计让它化得慢一些。在能源日益紧张的今天，与其一味依靠消耗更多的电力去换取凉爽，不如先在保温、隔热上多下功夫。这或许是凌阴留给我们的一点启示。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "冰能存到夏天，关键在于减少传到冰上的热量，而不是冰本身能产生寒冷",
        wrong: [
          "《诗经》中的“凌阴”是周代专门掌管取冰、藏冰和用冰的官职",
          "古人在冰块之间铺稻草，是因为稻草本身温度很低，能使冰块保持寒冷",
          "古人的冰窖设计得十分周密，冬天藏进的冰到夏天几乎没有损耗",
        ],
        ground: "冰本身并不会“产生”寒冷，它只是在吸收外界热量的过程中慢慢融化。",
        reasons: [
          t(
            "Mixes up two names: 凌阴 is the ice cellar; the office was called 凌人.",
            "张冠李戴：“凌阴”是古人对冰窖的称呼，掌管取冰、藏冰和用冰的官职叫“凌人”。",
          ),
          t(
            "Wrong cause: straw is loose and holds still air, which carries heat badly; it is not cold in itself.",
            "原因说错：稻草松软多孔，存着不流动的空气，而静止的空气导热很差；它本身并不冷。",
          ),
          t(
            "The reverse of the text: paragraph 4 says the loss was still large, so more was stored than needed.",
            "与原文相反：第四段说“损耗仍然不小”，到夏天往往只剩一部分，所以总要多藏一些。",
          ),
        ],
        check: t(
          "Check against the start of paragraph 3: ice keeps not by cold but by insulation, and the whole art is to cut the heat reaching it.",
          "用第三段首句再对：“冰存得住，靠的不是冷，而是隔热”，接着又说藏冰的全部学问在于“尽量减少传到冰上的热量”。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "明清时期北京一带冰窖增多，夏季街头有人卖冰，冰逐渐走进寻常人家",
        wrong: [
          "周代设有凌人，说明当时家家户户都已经能在夏天用上冰",
          "冰窖挖在地下，是因为地下深处的温度一年四季都保持在零度以下",
          "现代冷库与古代冰窖的原理完全相同，都只靠隔热来保持低温",
        ],
        ground: "到了明清时期，北京一带官办和民办的冰窖都有不少，每到夏季，有人专门在街头卖冰，冰才渐渐走进寻常人家。",
        reasons: [
          t(
            "Widens the scope: the office shows a public duty; for a long time ice served mainly the court, and common people rarely had it.",
            "扩大范围：设凌人说明藏冰是有人负责的公共事务；第四段说很长时间里冰主要供宫廷等用，普通百姓“难得享用”。",
          ),
          t(
            "Invents a fact: the text says only that the deep ground changes little and is far cooler than the surface in summer.",
            "无中生有：原文只说地下深处温度“一年中变化不大”，夏天“远比地面凉爽”，没有说保持在零度以下。",
          ),
          t(
            "Leaves out a difference: paragraph 5 says people now also have machines that move heat out, which the ancients lacked.",
            "以偏概全：第五段说今天还多了一样古人没有的手段，用机器把热量“搬”出去，并不只靠隔热。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 4: for a long time ice was for the court and rarely for common people, so 才渐渐 marks that it spread only in Ming and Qing.",
          "用第四段前文再对：前面说夏天的冰很长时间里主要供宫廷祭祀等用，“普通百姓难得享用”，“才渐渐”正说明到明清才普及开来。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第二段引用《诗经》和《周礼》，证明我国藏冰历史久远，而且早已成为有人负责的公共事务",
        wrong: [
          "第三段把冰窖与冰箱进行对比，突出古代藏冰技术比现代更为高明",
          "第四段列举宫廷祭祀等用途，意在说明古人藏冰主要是为了享乐",
          "第五段运用比喻，把制冷机器比作稻草，说明二者的作用完全相同",
        ],
        ground: "可见至迟在那个时候，藏冰已经不是个别人家的小事，而是一项有人负责的公共事务。",
        reasons: [
          t(
            "Wrong place and wrong point: the fridge comes in paragraph 5, and the text shows a shared principle, not which is better.",
            "位置和意图都错：冰箱在第五段才出现，而且是说二者用意一致，没有比较谁更高明。",
          ),
          t(
            "Misreads the purpose: the uses show how precious ice was and how rarely common people had it.",
            "曲解意图：列举这些用途，是说明夏天的冰珍贵、普通百姓难得享用，不是说为了享乐。",
          ),
          t(
            "Invents a device: there is no such metaphor; machines are named as a means the ancients lacked.",
            "无中生有：第五段没有这个比喻；机器恰恰是古人“没有的手段”，与稻草作用不同。",
          ),
        ],
        check: t(
          "Check by the two quotations: the Book of Songs shows ice was cut and stored early; the Rites of Zhou shows an office in charge, so they prove “long” and “public” in turn.",
          "用两条引文再对：《诗经》写凿冰、纳于凌阴，说明藏冰早有其事；《周礼》说设“凌人”专管其事，说明有人负责，两条引文分别落在“久远”和“公共事务”上。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由夏天取冰引出话题，追溯藏冰的历史，说明它的原理和做法，再写冰的珍贵与普及，最后联系今天谈启示",
        wrong: [
          "文章开篇就提出“与其消耗电力，不如注重保温”的观点，然后逐段加以证明",
          "第三段和第四段是并列关系，分别介绍古代冰窖的两种不同建造方法",
          "最后一段完全否定了现代制冷技术，主张回到古人藏冰的方法",
        ],
        ground: "回头看，藏冰这件事最可贵的，不只是具体的技术，更是背后那种顺应自然、精打细算的思路。",
        reasons: [
          t(
            "Wrong order: that view comes only in the last paragraph; the opening introduces the topic.",
            "顺序错乱：这一观点在末段才提出；开篇是由冰箱取冰引出藏冰的话题。",
          ),
          t(
            "Wrong relation: paragraph 3 explains the principle and the methods, paragraph 4 the loss and the value of ice.",
            "关系判断错：第三段讲藏冰的原理和做法，第四段讲损耗、珍贵和普及，不是两种建造方法。",
          ),
          t(
            "Overstates: “rather than relying only on more power” urges insulation first; it does not reject refrigeration.",
            "说得过头：末段说“与其一味……不如先……”，是主张先在保温隔热上下功夫，并没有否定现代制冷技术。",
          ),
        ],
        check: t(
          "Check by the openings: “storing ice goes back far”, “ice keeps not by cold”, “even so the loss was large”, “today fridges have replaced cellars”, “looking back”; the same order.",
          "看各段开头：“我国藏冰的历史很早”“冰存得住，靠的不是冷”“这样做，损耗仍然不小”“今天，电冰箱和冷库早已取代了冰窖”“回头看”，次序和正确选项一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "古人是怎样让冰保存到夏天的？请根据原文简要概括。",
        model:
          "①把冰窖挖在地下，利用地下温度变化小、夏天凉爽的特点；②在冰块之间、冰与窖壁之间铺稻草、谷糠或芦席，借不流动的空气隔热；③用土层封严窖口，减少开启次数；④在底部设排水通道，及时排走融水；⑤多藏一些冰，以备损耗。",
      },
      {
        ask: "文章认为凌阴留给我们的启示是什么？请结合全文简要分析。",
        model:
          "启示是顺应自然、精打细算，先在保温隔热上下功夫，而不是一味消耗能源换取凉爽。古人借冬天的寒冷为夏天作准备，又千方百计让冰化得慢些；今天的冰箱、冷库、冷藏车同样靠隔热不让热量进来，可见这个道理没有过时，在能源紧张的今天更值得重视。",
      },
    ],
  },
  {
    title: "记忆不是录像",
    body: `许多人相信，人的记忆像一台录像机，经历过的事情被完整地录下来，存在脑子里，需要时再原样播放出来。想不起来，只是因为“带子”找不到了。这种看法很自然，却与心理学的许多发现不符。越来越多的研究表明，回忆不是播放，而更像是一次重新建构。

二十世纪三十年代，英国心理学家巴特莱特做过一个有名的实验。他让英国的被试读一个来自北美印第安人的民间故事，过一段时间后再让他们复述。故事里有许多对英国人来说陌生的情节和说法。结果发现，被试复述出来的故事越来越短，陌生的细节常常被省略，或者被换成他们熟悉的东西，情节也被改得更合乎他们自己的逻辑。被试并没有故意编造，他们真诚地相信自己讲的就是原来的故事。巴特莱特据此认为，人们记住的往往不是事情的全部细节，而是一个大致的框架，回忆时再用自己已有的知识把空白填上。

后来的研究进一步发现，记忆还会受到事后信息的影响。在一类常见的实验里，研究者先让被试观看一段车祸的录像，然后提问。问题的措辞只差一个词：问一部分人“两车相撞时车速大约多少”，问另一部分人“两车猛撞时车速大约多少”。听到“猛撞”的人，估计的车速明显更高；一周以后，他们中还有更多的人说自己在录像里看见了碎玻璃，而录像里其实并没有。一个词，就悄悄改写了他们的记忆。

为什么记忆会这样“不可靠”？一个重要的原因是，大脑要处理的信息太多，不可能也没有必要把每个细节都保存下来。保留要点、忽略枝节，再借助经验和常识去补全，这在大多数时候是一种高效的办法。我们能迅速认出熟悉的街道，能根据只言片语推想一件事的来龙去脉，靠的正是这种能力。可见，记忆的“重建”并非缺陷，而是大脑节省力气的代价。

认识到这一点，有很实际的意义。在司法活动中，证人的证言曾被视为最有力的证据之一，可是证人在事后反复接受询问、接触各种说法，他的记忆可能已经在不知不觉中改变。因此，询问证人应当尽量及早进行，提问时避免带有暗示的措辞，并且要用其他证据来相互印证。在日常生活中也是这样：两个人为一件往事争得面红耳赤，各自都“记得清清楚楚”，其实很可能谁的记忆都不完全准确。

当然，说记忆会重建，并不是说记忆全不可信。绝大多数时候，我们对生活中重要事情的记忆，大体上是准确的，否则人就无法正常生活。重要的是对记忆保持一份清醒：既依靠它，又不迷信它；遇到要紧的事，及时记录，多方核对。知道自己的记忆可能出错，正是减少出错的开始。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "巴特莱特认为，人们回忆时会用自己已有的知识，填补记忆框架中的空白",
        wrong: [
          "巴特莱特实验中的被试为了让故事更好听，有意改动了故事的情节",
          "听到“猛撞”的被试，一周以后都说自己在录像里看见了碎玻璃",
          "大脑把经历过的每个细节都完整保存了下来，只是回忆时常常找不到",
        ],
        ground: "巴特莱特据此认为，人们记住的往往不是事情的全部细节，而是一个大致的框架，回忆时再用自己已有的知识把空白填上。",
        reasons: [
          t(
            "The reverse of the text: the subjects did not invent on purpose; they sincerely believed they told the original.",
            "与原文相反：第二段说被试“并没有故意编造”，他们真诚地相信自己讲的就是原来的故事。",
          ),
          t(
            "Widens the scope: the text says more of them did, not all of them.",
            "扩大范围：原文说的是听到“猛撞”的人中“还有更多的人”这样说，不是全都这样说。",
          ),
          t(
            "Takes the view the writer refutes: the brain cannot and need not keep every detail.",
            "把作者反驳的看法当成了结论：第四段说大脑“不可能也没有必要把每个细节都保存下来”。",
          ),
        ],
        check: t(
          "Check against the results in paragraph 2: the retellings grew shorter, strange details were dropped or replaced by familiar ones, and the plot was bent to their own logic, which is filling gaps with what one knows.",
          "用第二段的实验结果再对：复述的故事越来越短，陌生细节被省略或换成熟悉的东西，情节被改得合乎自己的逻辑，正是用已有的知识去填补空白。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "作者认为，记忆的重建不是缺陷，而是大脑为节省力气付出的代价",
        wrong: [
          "证人的证言容易受事后信息的影响，因此在司法活动中不应再采用",
          "既然记忆会重建，人们对生活中重要事情的记忆大多是不准确的",
          "两人为往事争执时，自称记得更清楚的一方，说法一定更准确",
        ],
        ground: "可见，记忆的“重建”并非缺陷，而是大脑节省力气的代价。",
        reasons: [
          t(
            "Goes too far: paragraph 5 asks for early questioning, no leading words and other evidence to match, not for dropping testimony.",
            "说得过头：第五段主张及早询问、避免暗示、用其他证据相互印证，并没有说不再采用证言。",
          ),
          t(
            "The reverse of the text: the last paragraph says such memories are on the whole accurate.",
            "与原文相反：末段说对生活中重要事情的记忆“大体上是准确的”。",
          ),
          t(
            "Invents a conclusion: the text says quite possibly neither memory is wholly accurate.",
            "无中生有：第五段说“很可能谁的记忆都不完全准确”，没有说哪一方一定更准确。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 4: keeping the gist and filling in by experience is “most of the time an efficient way”, as in knowing a familiar street at once; so rebuilding is a useful power.",
          "用第四段前文再对：保留要点、借经验补全，“在大多数时候是一种高效的办法”，还举了迅速认出熟悉街道的例子，可见重建是有用的能力，不是毛病。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段以车祸录像的实验为例，论证了记忆还会受到事后信息的影响",
        wrong: [
          "第一段先摆出“记忆像录像机”的看法，再用实验证明这一看法是正确的",
          "第二段运用类比论证，把记忆比作民间故事，说明二者都会越传越短",
          "第五段列举司法和日常生活的例子，意在证明记忆全都不可信",
        ],
        ground: "后来的研究进一步发现，记忆还会受到事后信息的影响。",
        reasons: [
          t(
            "The reverse of the text: the view is set up to be refuted; the writer says it does not fit the findings.",
            "与原文相反：第一段摆出这种看法是为了反驳，作者说它“与心理学的许多发现不符”。",
          ),
          t(
            "Wrong method: the folk tale is the material of an experiment, an example, not an analogy for memory.",
            "论证方法说错：民间故事是巴特莱特实验的材料，这里是举例论证，不是拿记忆和故事作类比。",
          ),
          t(
            "Misreads the purpose: paragraph 5 shows what the finding means in practice, and the last paragraph says memory is not wholly untrustworthy.",
            "曲解意图：第五段谈的是这一认识的实际意义；末段还明说“并不是说记忆全不可信”。",
          ),
        ],
        check: t(
          "Check against the result in paragraph 3: the questions differ by one word, and those who heard 猛撞 guessed faster and later “saw” glass that was not there; words heard after the film rewrote the memory.",
          "用第三段的实验结果再对：问题只差“相撞”和“猛撞”一个词，听到“猛撞”的人估计车速更高，还说看见了并不存在的碎玻璃，看录像之后才听到的措辞改写了记忆。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先否定“记忆像录像”的常见看法，再用实验说明回忆是重建，接着分析原因、指出意义，最后提出对待记忆的态度",
        wrong: [
          "第二段和第三段是因果关系，第二段的实验导致了第三段实验结果的出现",
          "第四段分析记忆不可靠的原因，认为这是由于人们回忆时不够细心",
          "最后一段与前文观点相矛盾，表明作者最终放弃了记忆会重建的看法",
        ],
        ground: "越来越多的研究表明，回忆不是播放，而更像是一次重新建构。",
        reasons: [
          t(
            "Wrong relation: “later research found further” marks a step forward, two separate findings, not cause and effect.",
            "关系判断错：“后来的研究进一步发现”表示递进，两个实验各说明一点，不是因果关系。",
          ),
          t(
            "Wrong cause: paragraph 4 blames the sheer amount the brain must handle, not carelessness.",
            "原因说错：第四段说的是大脑要处理的信息太多，没有说人们不够细心。",
          ),
          t(
            "Misreads: the last paragraph qualifies the point so that it is not pushed too far; it does not withdraw it.",
            "曲解内容：末段是补充限定，防止把观点推向极端，并没有放弃前文的看法。",
          ),
        ],
        check: t(
          "Check by the links: “later research found further”, “why is memory so”, “knowing this”, “of course”; the same order as the right option.",
          "看段落间的关联语：“后来的研究进一步发现”是递进，“为什么记忆会这样”转入原因，“认识到这一点”转入意义，“当然”转入补充，和正确选项的思路一致。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，记忆为什么会发生“重建”？请简要概括。",
        model:
          "①大脑要处理的信息太多，不可能也没有必要保存每个细节，只保留要点和大致框架；②回忆时要借助已有的知识、经验和常识去填补空白；③事后接触到的信息，比如提问的措辞，也会悄悄改写记忆。",
      },
      {
        ask: "了解记忆会“重建”，对我们有什么实际意义？请结合原文简要分析。",
        model:
          "①在司法活动中，证人的记忆可能被事后询问和各种说法改变，所以询问要及早进行，避免暗示性的措辞，并用其他证据相互印证。②在日常生活中，不必为往事争个输赢，因为各自的记忆都可能不准确。③对记忆既依靠又不迷信，要紧的事及时记录、多方核对。",
      },
    ],
  },
  {
    title: "整旧如旧",
    body: `一部宋代刻本，书页被虫蛀得千疮百孔；一卷明代写经，纸张脆得一碰就掉渣。面对这样的古籍，修复师要做的，并不是让它“焕然一新”，而是让它在保持原貌的前提下，能够继续保存下去、被人翻阅。古籍修复界常说的“整旧如旧”，讲的就是这个道理。

所谓“整旧如旧”，首先是尊重古籍原有的样子。一部古籍流传到今天，它的纸张、墨色、装帧，乃至历代藏书人留下的印章和批注，都是历史的见证。修复如果只图好看，把发黄的书页漂白，把残缺的字迹描补完整，看上去整齐了，承载的历史信息却被抹去了，这样的“修复”其实是另一种破坏。因此，修复师宁可让书页留着岁月的痕迹，也不轻易改动原件上的任何内容。

其次是“最少干预”。能不修的地方就不修，能小修的就不大修。一页书只是边角有破损，就只补边角；一册书的装订线松了，换线即可，不必把整本书拆开重装。每多一次拆解和处理，原件就多一分受损的风险。修复的目的是让古籍“延年益寿”，而不是替它“改头换面”。

再次是“可逆”。修复所用的材料和方法，应当在将来需要时能够去除，而不伤及原件。古籍修复常用小麦淀粉调制的浆糊，就是因为它黏性适中，日后用水润湿便可揭开，不会像某些化学胶水那样渗入纸张、无法清除。补纸的选择也有讲究，要尽量在质地、厚薄、颜色上与原书页接近，但又要能让后人分辨出哪里是原件、哪里是补上的。这样，后人如果有了更好的技术，还可以重新修复；研究者也能清楚地知道，哪些是古籍原本的样子。

这些原则说起来简单，做起来全凭耐心和功夫。修补一页虫蛀严重的书，往往要先把书页在湿润中小心展平，再对着光一个洞一个洞地补，补纸的边缘要撕出毛茬，与原纸搭接得恰到好处，既牢固又不显厚。一部破损严重的古籍，修复上几个月甚至更长时间，并不稀奇。修复师还要为每一部经手的古籍建立档案，记下修复前的状况、所用的材料和每一步做法。这份档案本身，也成了古籍历史的一部分。

近年来，科技手段越来越多地进入古籍修复。纸张纤维可以在显微镜下分析，酸碱度可以精确测定，破损的情况可以拍照存档，还可以通过数字化让读者在屏幕上翻阅古籍，减少对原件的触碰。但是，科技再先进，也替代不了修复师的判断：哪里该修，修到什么程度，用什么纸，都需要依据对古籍的深入了解作出选择。技术是手段，“整旧如旧”的原则才是方向。

古籍修复看起来是一门手艺，实际上体现了一种对待历史的态度：不以今天的眼光去“美化”过去，而是让过去以本来的面目留存下来。我们从古籍中读到的，不只是书上的文字，还有它一路走来的痕迹。守护这些痕迹，就是守护历史的真实。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "修复所用的材料和方法应能在将来去除而不伤原件，以便后人用更好的技术重新修复",
        wrong: [
          "为了便于阅读，修复时应把发黄的书页漂白，把残缺的字迹描补完整",
          "补纸要与原书页完全一样，让人看不出哪里是后来修补过的",
          "古籍上历代藏书人的印章和批注不属于原件，修复时可以去除",
        ],
        ground: "修复所用的材料和方法，应当在将来需要时能够去除，而不伤及原件。",
        reasons: [
          t(
            "The reverse of the text: paragraph 2 calls such tidying another kind of damage.",
            "与原文相反：第二段说这样做抹去了历史信息，“其实是另一种破坏”。",
          ),
          t(
            "Misreads: the patch should be close to the page yet still let later readers tell it apart.",
            "曲解内容：补纸要在质地、厚薄、颜色上接近原书页，“但又要能让后人分辨出”哪里是补上的。",
          ),
          t(
            "The reverse of the text: seals and notes are named among the witnesses of history.",
            "与原文相反：第二段把历代藏书人的印章和批注列为“历史的见证”，不能随意去除。",
          ),
        ],
        check: t(
          "Check against the rest of paragraph 4: the paste lifts with water, the patch can be told apart, and later hands with better skill can mend again; all say a repair must be undoable.",
          "用第四段后文再对：浆糊“用水润湿便可揭开”，补纸能让后人分辨，后人有了更好的技术“还可以重新修复”，说的都是修复要能撤回。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "“最少干预”要求能小修的不大修，因为每多一次处理，原件就多一分受损的风险",
        wrong: [
          "古籍的装订线松了，最好把整本书拆开，重新装订一遍",
          "数字化等科技手段的发展，使修复师的判断变得不再重要",
          "修复师建立的档案只是工作记录，与古籍本身的历史无关",
        ],
        ground: "每多一次拆解和处理，原件就多一分受损的风险。",
        reasons: [
          t(
            "The reverse of the text: a new thread is enough, with no need to take the book apart.",
            "与原文相反：第三段说装订线松了“换线即可，不必把整本书拆开重装”。",
          ),
          t(
            "The reverse of the text: paragraph 6 says technology cannot replace the restorer's judgment.",
            "与原文相反：第六段说“科技再先进，也替代不了修复师的判断”。",
          ),
          t(
            "The reverse of the text: the record itself becomes part of the book's history.",
            "与原文相反：第五段说“这份档案本身，也成了古籍历史的一部分”。",
          ),
        ],
        check: t(
          "Check by the examples of paragraph 3: mend only the corner of a torn corner, only rethread a loose binding; each is the smaller repair.",
          "用第三段的例子再对：边角破损只补边角，装订线松了只换线，都是能小修就不大修。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第四段以浆糊和补纸为例，具体说明了“可逆”原则的要求",
        wrong: [
          "第二段运用比喻论证，把古籍比作历史，说明二者同样珍贵",
          "第五段列举修补的具体工序，意在说明古籍修复不需要遵循原则",
          "第六段把科技与修复师相对比，得出科技手段弊大于利的结论",
        ],
        ground: "古籍修复常用小麦淀粉调制的浆糊，就是因为它黏性适中，日后用水润湿便可揭开，不会像某些化学胶水那样渗入纸张、无法清除。",
        reasons: [
          t(
            "Wrong method: paragraph 2 says paper, ink and seals bear witness to history; it is not a metaphor.",
            "论证方法说错：第二段说纸张、墨色、印章批注“都是历史的见证”，是直接说明，不是比喻论证。",
          ),
          t(
            "Misreads the purpose: the steps show that the principles take patience to carry out.",
            "曲解意图：第五段说这些原则“做起来全凭耐心和功夫”，列举工序是说明落实原则之难，不是说不需要原则。",
          ),
          t(
            "Invents a conclusion: technology is called a means and the principle the direction; nothing is said of harm.",
            "无中生有：第六段说“技术是手段”，原则才是方向，并没有说科技弊大于利。",
          ),
        ],
        check: t(
          "Check against the start of paragraph 4: the rule that materials must come away without harm comes first; the paste and the patch carry it out.",
          "用第四段首句再对：先提出材料和方法“在将来需要时能够去除，而不伤及原件”，紧接着才说浆糊和补纸，事例正为这条原则服务。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "第二、三、四段用“首先”“其次”“再次”领起，分层阐述“整旧如旧”的具体要求",
        wrong: [
          "文章开篇提出“科技是古籍修复的方向”这一中心论点，全文围绕它展开",
          "第五段与前三段是转折关系，说明这些原则在实践中根本无法做到",
          "最后一段由修复转谈读书方法，与前文内容关系不大",
        ],
        ground: "所谓“整旧如旧”，首先是尊重古籍原有的样子。",
        reasons: [
          t(
            "Wrong thesis: the opening sets out “mend the old as old”; the text says the principle, not technology, is the direction.",
            "中心论点说错：开篇引出的是“整旧如旧”；第六段明说技术是手段，原则才是方向。",
          ),
          t(
            "Wrong relation: paragraph 5 says the principles take patience and skill, not that they cannot be done.",
            "关系判断错：第五段承接前文，说原则“做起来全凭耐心和功夫”，不是说根本做不到。",
          ),
          t(
            "Misreads: the last paragraph lifts the craft to an attitude toward history, which sums up the whole.",
            "曲解内容：末段把修复提升为“对待历史的态度”，是全文的升华，并非转谈读书方法。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 2 to 4: respect for the original look, then least intervention, then reversibility; three requirements in turn, each explaining the opening phrase.",
          "看第二至第四段的开头：先说尊重原有的样子，再说“最少干预”，又说“可逆”，三层要求依次展开，都是在解释开篇的“整旧如旧”。",
        ),
      },
    ],
    answers: [
      {
        ask: "“整旧如旧”包括哪些具体要求？请根据原文简要概括。",
        model:
          "①尊重古籍原貌，不漂白书页、不描补字迹，保留纸张、墨色、装帧和印章批注等历史痕迹；②最少干预，能不修就不修，能小修就不大修；③可逆，所用材料和方法将来能去除而不伤原件，补纸接近原纸又能让人分辨。",
      },
      {
        ask: "文章最后说“守护这些痕迹，就是守护历史的真实”，请结合全文谈谈你的理解。",
        model:
          "古籍的纸张、墨色、装帧、印章批注乃至破损，都记录着它的来历，是历史的见证。修复如果只图好看而美化原貌，就会抹去这些信息。整旧如旧、最少干预、可逆，都是为了让古籍以本来面目留存，让后人读到真实的过去，所以守护痕迹就是守护历史的真实。",
      },
    ],
  },
  {
    title: "几点钟的约定",
    body: `今天，人们出门看一眼手机，就知道现在是几点几分，而且相信全国的人看到的都是同一个时间。这在我们看来理所当然，可在一百多年前，“现在几点”却是一个各地答案不同的问题。

在很长的时间里，人们依据太阳来定时间。太阳升到天空最高处的时候，就是当地的正午。由于地球自西向东转，东边的地方总比西边的地方先迎来正午。经度每相差一度，正午的时刻大约相差四分钟。于是，每座城市都有自己的“地方时”：东边城市的钟表，总比西边城市的走得快一些。在人们出行主要靠步行和马车的年代，这种差别几乎不会带来什么麻烦，一个人一天走不了多远，到了新的地方，把表拨一拨就是了。

改变这一切的是铁路。十九世纪，铁路在一些国家迅速铺开，火车一天可以跑上几百公里，穿过许多座各用各的时间的城市。编制列车时刻表成了一件令人头痛的事：同一趟车在不同车站的出发和到达时刻，究竟按哪个地方的时间来写？乘客常常弄不清，误车的事时有发生。更严重的是，在单线铁路上，两列相向而行的火车要靠时刻表在指定的车站会车，时间一旦对不上，就可能造成相撞的事故。铁路公司于是开始统一使用某一个城市的时间，各条铁路线也先后有了自己的“铁路时间”。

但是，各家铁路公司各用各的标准，问题并没有彻底解决。一个车站可能同时挂着几只钟，分别显示几家公司的时间。人们逐渐认识到，需要一个更大范围的统一办法。十九世纪末，一个国际会议议定以经过英国格林尼治天文台的经线作为本初子午线。在这个基础上，世界逐渐采用了按经度划分时区的做法：大体上每十五度经度为一个时区，相邻时区相差一小时；同一时区内使用统一的时间。这样，既照顾了各地的日出日落，又使时间的换算变得简单明了。

时区的划分并不完全按照经线笔直地切开。一个国家或地区出于管理和生活的方便，常常会让自己的标准时间跨越几个时区。我国东西跨度很大，按经度本可分为好几个时区，现在全国统一使用北京时间。这样做便于全国的交通、通信和各种事务协调一致，但在西部一些地方，北京时间的上午八点，天才刚刚亮，当地人的作息往往会相应地往后安排。

回顾标准时间的由来，可以发现一个有意思的道理：时间看起来是自然给定的，但“几点钟”其实是人为约定的结果。太阳的运行没有改变，改变的是人们的生活方式。当人们的联系越来越紧密、活动的范围越来越大，就需要越来越统一的约定。今天，卫星导航、电子支付、网络通信，都依赖精确到极小单位的统一时间，这正是那场由火车引发的变革的延续。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "按太阳确定的地方时，东边城市的钟表总比西边城市的走得快一些",
        wrong: [
          "在步行和马车的年代，各地地方时的差别给人们出行带来了很大麻烦",
          "铁路公司统一使用某一城市的时间以后，时间混乱的问题就彻底解决了",
          "时区严格按照经线划分，每个国家都只使用一个时区的时间",
        ],
        ground: "于是，每座城市都有自己的“地方时”：东边城市的钟表，总比西边城市的走得快一些。",
        reasons: [
          t(
            "The reverse of the text: the difference caused almost no trouble; one simply reset the watch.",
            "与原文相反：第二段说这种差别“几乎不会带来什么麻烦”，到了新地方把表拨一拨就是了。",
          ),
          t(
            "The reverse of the text: paragraph 4 says each company kept its own standard, so the problem was not solved.",
            "与原文相反：第四段说各家公司各用各的标准，“问题并没有彻底解决”。",
          ),
          t(
            "Goes against paragraph 5: zones are not cut straight along meridians, and a country's time often spans several zones.",
            "与原文不符：第五段说时区“并不完全按照经线笔直地切开”，一国的标准时间常常跨越几个时区。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 2: the earth turns west to east, so the east reaches noon first, and its clocks run ahead.",
          "用第二段前文再对：地球自西向东转，“东边的地方总比西边的地方先迎来正午”，正午先到，钟表自然走在前面。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "单线铁路上相向而行的火车靠时刻表会车，时间对不上就可能相撞",
        wrong: [
          "国际会议议定，以经过北京的经线作为本初子午线",
          "我国全国统一使用北京时间，是因为我国东西跨度很小",
          "作者认为，“几点钟”是由太阳的运行直接决定的，与人无关",
        ],
        ground: "更严重的是，在单线铁路上，两列相向而行的火车要靠时刻表在指定的车站会车，时间一旦对不上，就可能造成相撞的事故。",
        reasons: [
          t(
            "Mixes up places: the prime meridian passes through Greenwich in England.",
            "张冠李戴：本初子午线是经过英国格林尼治天文台的经线。",
          ),
          t(
            "Wrong cause: China is very wide from east to west; one time is used so that affairs agree across the country.",
            "因果错误：原文说我国东西跨度“很大”，统一使用北京时间是为了全国事务协调一致。",
          ),
          t(
            "The reverse of the text: the last paragraph says the hour is a human agreement.",
            "与原文相反：末段说“几点钟”其实是“人为约定的结果”。",
          ),
        ],
        check: t(
          "Check by “more serious still”: set against passengers missing trains, it names the graver result, trains failing to pass and colliding.",
          "用“更严重的是”再对：和前面乘客弄不清时刻、误车相比，它说的是更危险的后果，即会车失误、列车相撞。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第二段指出步行和马车年代地方时的差别无碍出行，为下文写铁路带来的变化作铺垫",
        wrong: [
          "第三段运用假设论证，设想如果没有铁路，时区就永远不会出现",
          "第四段写车站挂着几只钟，运用夸张手法，讽刺铁路公司管理混乱",
          "第五段以我国为例，说明一个国家只能使用一个时区的时间",
        ],
        ground: "在人们出行主要靠步行和马车的年代，这种差别几乎不会带来什么麻烦，一个人一天走不了多远，到了新的地方，把表拨一拨就是了。",
        reasons: [
          t(
            "Invents a method: paragraph 3 sets out what happened; it supposes nothing.",
            "无中生有：第三段叙述的是铁路铺开后发生的事实，没有作假设。",
          ),
          t(
            "Wrong device and purpose: the clocks are a plain example of the many standards, not exaggeration or satire.",
            "手法和意图都错：几只钟显示几家公司的时间，是如实举例说明标准不统一，不是夸张，也没有讽刺。",
          ),
          t(
            "Misreads: the example shows zones are not cut straight along meridians; a country may span several zones.",
            "曲解意图：第五段举我国为例，是说明时区不完全按经线划分，一国的标准时间可以跨越几个时区。",
          ),
        ],
        check: t(
          "Check against the start of paragraph 3: “what changed all this was the railway”; 这一切 points back to the harmless local times, so the two are set against each other.",
          "用第三段首句再对：“改变这一切的是铁路”，“这一切”正指前文各用各的时间也不碍事的状况，前后对照，突出铁路带来的变化。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章按时间顺序，从地方时写到铁路时间，再写到时区，最后揭示“几点钟”是人为约定的道理",
        wrong: [
          "文章采用总分总结构，开头和结尾都强调铁路是人类最伟大的发明",
          "第四段和第五段是因果关系，时区不按经线划分导致了国际会议的召开",
          "最后一段与前文关系不大，转而介绍卫星导航的工作原理",
        ],
        ground: "回顾标准时间的由来，可以发现一个有意思的道理：时间看起来是自然给定的，但“几点钟”其实是人为约定的结果。",
        reasons: [
          t(
            "Invents a claim: the passage never ranks the railway among inventions.",
            "无中生有：文章没有说铁路是“人类最伟大的发明”，开头和结尾谈的都是统一的时间。",
          ),
          t(
            "Wrong relation: the conference came first; paragraph 5 adds that zones bend to each country.",
            "关系判断错：国际会议在前，第五段是补充说明时区划分的灵活处理，二者不是因果关系。",
          ),
          t(
            "Misreads: the last paragraph draws the lesson and names satellites only as the change carried on.",
            "曲解内容：末段是总结道理，提到卫星导航只是说明变革的延续，并没有介绍它的原理。",
          ),
        ],
        check: t(
          "Check by the marks of time: “for a long time”, “the nineteenth century”, “the end of the century”, “today”; and the last paragraph opens with “looking back”.",
          "看各段的时间标志：“很长的时间里”“十九世纪”“十九世纪末”“今天”，从过去写到现在，末段用“回顾”收束出道理。",
        ),
      },
    ],
    answers: [
      {
        ask: "铁路为什么促使人们统一时间？请根据原文简要概括。",
        model:
          "①火车一天跑几百公里，穿过许多使用不同地方时的城市；②各地时间不同，列车时刻表难以编制，乘客弄不清时刻，常常误车；③单线铁路上相向而行的火车靠时刻表会车，时间对不上就会造成相撞事故。",
      },
      {
        ask: "文章说今天的许多技术是“那场由火车引发的变革的延续”，请结合全文简要分析。",
        model:
          "火车把相距遥远的城市紧密联系起来，迫使人们由各用地方时走向统一时间，进而形成时区制度。今天卫星导航、电子支付、网络通信把联系扩展到全世界，更依赖精确统一的时间。二者都是联系越紧密、越需要统一约定的结果，所以说是延续。",
      },
    ],
  },
  {
    title: "给种子留个家",
    body: `一粒种子很小，却承载着一个物种延续下去的全部希望。人们为种子建起专门的“银行”，把它们收集起来、妥善保存，以备将来之需。这样的种子库，如今在世界上已有许多座。

为什么要保存种子？首先是因为物种正在以令人担忧的速度减少。开垦土地、修建道路、气候变化，都可能让一些野生植物失去生存的地方。有些植物还没有被人们认识，就已经消失了。种子库把它们的种子收集起来，等于为这些物种保留了一条退路。其次，农作物的“老品种”也在减少。为了追求高产，许多地方的农民改种少数几个新品种，那些世代相传的地方品种渐渐无人种植。这些老品种产量也许不高，却可能带着抗旱、抗病、耐盐碱等宝贵的特性。一旦失去，再想找回就难了。

保存种子，并不是把它们装进袋子里那么简单。大多数种子在干燥、低温的条件下，生命活动会变得十分缓慢，寿命因此大大延长。种子库通常先把种子的含水量降到很低，再密封起来，放在零下十几摄氏度的冷库里。在这样的条件下，许多作物的种子可以保存几十年甚至更久。不过，并不是所有种子都能这样保存。有些植物的种子一旦失去水分就会死去，经不起干燥和冷冻，人们只好想别的办法，比如保存它们的枝芽，或者在实验室里培养它们的组织。

种子存进去以后，也不能一放了之。即使在冷库里，种子的活力也会慢慢下降。工作人员要定期取出一部分种子做发芽试验，看看它们是否还“活着”。一旦发现发芽率降到一定程度，就要把这批种子种到地里，让它们长大、开花、结出新的种子，再存回库里。这个过程叫做“更新”。可以说，种子库不是一座仓库，而更像一个需要长期照料的园子。

有人问：既然有了种子库，是不是就可以不在乎野外的植物了？答案是否定的。种子库里的种子是“静止”的，而野外的植物生活在不断变化的环境中，不断适应着新的气候和新的病虫害。一个物种如果只剩下库里的种子，它就失去了在自然中继续演变的机会。况且，再大的种子库，也只能收集到一个物种的一小部分遗传多样性。因此，种子库只是保护的一道后备防线，保护植物最根本的办法，还是保护它们生长的地方。

在一些人眼里，种子库储存的是看不见的未来。今天被冷落的一个老品种，也许正是明天培育抗病新品种的关键；今天在野外濒临消失的一种小草，也许藏着人类还不知道的价值。我们无法准确预知将来需要什么，正因为如此，才要尽可能多地为将来留下选择的余地。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "老品种产量也许不高，却可能带有抗旱、抗病等宝贵特性，一旦失去就难以找回",
        wrong: [
          "所有植物的种子都能在干燥、低温的条件下保存几十年甚至更久",
          "种子存入冷库以后，活力就不会再下降，可以一直保存下去",
          "有了种子库，保护野外的植物就不那么重要了",
        ],
        ground: "这些老品种产量也许不高，却可能带着抗旱、抗病、耐盐碱等宝贵的特性。",
        reasons: [
          t(
            "Widens the scope: paragraph 3 says some seeds die once dried and cannot be stored so.",
            "扩大范围：第三段说“并不是所有种子都能这样保存”，有些种子失去水分就会死去。",
          ),
          t(
            "The reverse of the text: even in the cold store the seeds slowly lose their vigour.",
            "与原文相反：第四段说“即使在冷库里，种子的活力也会慢慢下降”。",
          ),
          t(
            "The reverse of the text: paragraph 5 answers no; protecting where plants grow is the root of it.",
            "与原文相反：第五段对这一问题的回答是“否定的”，保护生长的地方才是最根本的办法。",
          ),
        ],
        check: t(
          "Check against the sentence that follows: “once lost, they are hard to find again”; their worth lies in what they carry, not in their yield.",
          "用第二段后文再对：作者紧接着说“一旦失去，再想找回就难了”，可见老品种的价值不在产量，而在它们所带的特性。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "“更新”是把活力下降的种子种到地里，收获新的种子后再存回库里",
        wrong: [
          "工作人员要把库里的种子全部取出做发芽试验，检查它们是否还活着",
          "经不起干燥和冷冻的种子无法存进冷库，人们只好放弃保存",
          "规模足够大的种子库，能够收集一个物种全部的遗传多样性",
        ],
        ground: "一旦发现发芽率降到一定程度，就要把这批种子种到地里，让它们长大、开花、结出新的种子，再存回库里。",
        reasons: [
          t(
            "Widens the scope: only a part of the seeds is taken out for the test.",
            "扩大范围：第四段说的是“定期取出一部分种子”做发芽试验，不是全部取出。",
          ),
          t(
            "The reverse of the text: shoots are kept or tissue is grown in the laboratory instead.",
            "与原文相反：第三段说人们会想别的办法，保存枝芽或在实验室里培养组织，并没有放弃。",
          ),
          t(
            "The reverse of the text: even the largest bank holds only a small part of that diversity.",
            "与原文相反：第五段说再大的种子库“也只能收集到一个物种的一小部分遗传多样性”。",
          ),
        ],
        check: t(
          "Check against the end of paragraph 4: the bank is likened to a garden that needs long care, because its seeds are tested, sown and gathered again.",
          "用第四段末句再对：作者把种子库比作“需要长期照料的园子”，正因为种子要定期检测、播种、再收回，才不像只管存放的仓库。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第五段先设问后作答，从种子“静止”和遗传多样性有限两方面论证种子库只是后备防线",
        wrong: [
          "第二段运用对比论证，说明野生植物比农作物的老品种更加重要",
          "第四段把种子库比作园子，意在说明种子库应当建在野外",
          "最后一段列举大量数据，证明老品种一定能培育出抗病的新品种",
        ],
        ground: "因此，种子库只是保护的一道后备防线，保护植物最根本的办法，还是保护它们生长的地方。",
        reasons: [
          t(
            "Invents a comparison: “first” and “second” give two reasons side by side without ranking them.",
            "无中生有：第二段用“首先”“其次”并列两条理由，没有比较哪个更重要。",
          ),
          t(
            "Misreads the metaphor: the garden stands for long care, not for where the bank is built.",
            "曲解比喻：“园子”比喻种子库需要长期照料，与建在哪里无关。",
          ),
          t(
            "Wrong method and certainty: the last paragraph gives no figures and says only “perhaps”.",
            "方法和语气都错：末段没有列举数据，用的是“也许”，并没有说“一定能”。",
          ),
        ],
        check: t(
          "Check by “moreover” in paragraph 5: after the loss of a chance to evolve comes a second reason, the small share of diversity; the two together give the conclusion.",
          "用第五段的“况且”再对：前面说只剩库里的种子就失去在自然中演变的机会，“况且”再推进一层说只能收集一小部分遗传多样性，两层理由合起来得出结论。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先说明为什么要保存种子，再介绍怎样保存和更新，然后指出种子库的局限，最后点明它为将来留下选择的意义",
        wrong: [
          "第二段用“首先”“其次”，介绍了保存种子的两种技术方法",
          "第三段和第四段是转折关系，第四段否定了第三段介绍的保存方法",
          "文章的结论是，种子库可以完全代替对野外植物的保护",
        ],
        ground: "我们无法准确预知将来需要什么，正因为如此，才要尽可能多地为将来留下选择的余地。",
        reasons: [
          t(
            "Wrong content: paragraph 2 gives two reasons for keeping seeds; the methods come in paragraph 3.",
            "内容说错：第二段的“首先”“其次”是保存种子的两个原因，保存的方法在第三段。",
          ),
          t(
            "Wrong relation: paragraph 4 goes on to what happens after storing; it rejects nothing.",
            "关系判断错：第四段承接第三段，写种子存进去以后的照料，并没有否定保存方法。",
          ),
          t(
            "The reverse of the text: the bank is only a fallback; protecting where plants grow comes first.",
            "与原文相反：第五段说种子库“只是保护的一道后备防线”，最根本的还是保护植物生长的地方。",
          ),
        ],
        check: t(
          "Check by the openings: “why keep seeds”, “keeping seeds is not so simple”, “once stored”, “some ask”, “in some eyes”; reason, method, renewal, limit, meaning.",
          "看各段开头：“为什么要保存种子”“保存种子，并不是……那么简单”“种子存进去以后”“有人问”“在一些人眼里”，由原因到方法、到更新、到局限、到意义，层层推进。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，为什么要建立种子库保存种子？请简要概括。",
        model:
          "①物种正在快速减少，开垦、修路、气候变化让一些野生植物失去生存之地，种子库为它们保留退路；②农作物的老品种渐渐无人种植，它们可能带有抗旱、抗病、耐盐碱等特性，失去就难再找回；③将来需要什么无法预知，保存种子能为将来留下选择的余地。",
      },
      {
        ask: "作者为什么说种子库“只是保护的一道后备防线”？请结合原文简要分析。",
        model:
          "①库里的种子是静止的，野外植物却在变化的环境中不断适应新的气候和病虫害，只剩库存的物种就失去了在自然中继续演变的机会；②再大的种子库也只能收集一个物种的一小部分遗传多样性。所以保护植物最根本的办法是保护它们生长的地方。",
      },
    ],
  },
  {
    title: "从句读到标点",
    body: `今天我们读书，句子之间有逗号、句号，引语加着引号，疑问的地方标着问号，读起来一目了然。可是翻开古代刻印的书，往往满页都是连在一起的字，没有分段，也没有标点。古人是怎样读这样的书的？

古人读书，要自己判断哪里该停、哪里该断，这叫做“句读”。语意完整的地方叫“句”，语意未完、需要稍作停顿的地方叫“读”。初学读书的孩子，老师要先教他们断句，有时用笔在句末画一个圈，在停顿处点一个点。能不能正确断句，被看作读懂一本书的第一步。古人常把“离经辨志”并提，“离经”指的就是给经书断句，可见断句在古代教育中的分量。

断句看似简单，其实大有学问。同样一串字，断法不同，意思可能完全不同。有一个流传很广的笑话：一位客人借住在朋友家，主人想让他走，就在墙上写了“下雨天留客天留我不留”。主人的意思是“下雨天留客，天留，我不留”，客人却读成“下雨天，留客天，留我不？留！”，逐客的话反倒成了挽留。这虽是笑话，却说明了一个道理：标点不只是形式，它直接关系到意思。在古籍整理中，因为断句不同而对同一段文字作出不同解释的情形，并不少见。

既然断句如此重要，古人为什么不在书上统一加上标点呢？原因是多方面的。一是古人认为，断句本是读书人应有的功夫，书上若都替人断好了，反而显得轻视读者。二是古代刻书、抄书成本很高，多加符号就多费工夫。三是古代汉语的书面语讲究对仗和句式，熟悉的人凭语感就能大致断开。当然，这也使得读书的门槛变高了，没有经过训练的人，面对一页不加标点的文字，常常不知从何读起。

二十世纪初，随着新式教育和白话文的推广，人们越来越感到需要一套统一而明确的标点符号。新式标点符号逐渐在我国推行开来，后来又经过多次修订完善。有了标点，文章的语气、结构和层次都能直接显示出来，读者不必先花大量功夫去断句，就可以把精力集中在理解内容上。这对于普及教育、传播知识，起了很大的作用。尤其是对刚开始读书的人来说，一篇加了标点的文章，读起来要容易得多。

不过，标点的普及并不意味着断句的本领可以丢掉。今天的人要阅读未经整理的古籍、碑刻和书信，仍然需要断句的能力；即使读的是加了标点的古书，也应当明白，那些标点是整理者加上去的，代表的是一种理解，未必没有可以商榷之处。懂得这一点，读书时就会多一分思考，而不只是被动地接受。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "古人把语意完整的地方叫“句”，把语意未完、需要稍作停顿的地方叫“读”",
        wrong: [
          "古人刻书时普遍加有统一的标点，只是所用的符号与今天不同",
          "“离经辨志”中的“离经”，指的是离开经书、独立思考",
          "“下雨天留客天留我不留”的笑话，说明标点只是一种形式",
        ],
        ground: "语意完整的地方叫“句”，语意未完、需要稍作停顿的地方叫“读”。",
        reasons: [
          t(
            "The reverse of the text: old printed books mostly ran on with no stops, and paragraph 4 asks why no marks were added.",
            "与原文相反：第一段说古代刻印的书往往“没有分段，也没有标点”，第四段还专门分析古人为什么不加标点。",
          ),
          t("Misreads a term: 离经 means marking the stops of the classics.", "曲解词义：原文说“离经”指的是“给经书断句”。"),
          t(
            "The reverse of the text: the joke shows punctuation is not mere form but bears on meaning.",
            "与原文相反：第三段说这个笑话说明“标点不只是形式，它直接关系到意思”。",
          ),
        ],
        check: t(
          "Check against the rest of paragraph 2: the teacher draws a circle at the end of a sentence and a dot at a pause; the circle marks 句, the dot 读.",
          "用第二段后文再对：老师在句末画圈、在停顿处点点，圈对应语意完整的“句”，点对应需要停顿的“读”。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "古人认为断句是读书人应有的功夫，书上若都替人断好，反而显得轻视读者",
        wrong: [
          "古代汉语的书面语不讲究对仗和句式，所以古人不需要标点",
          "新式标点符号在我国推行以后，就再没有经过修订",
          "有了标点，今天的人就不再需要断句的能力了",
        ],
        ground: "一是古人认为，断句本是读书人应有的功夫，书上若都替人断好了，反而显得轻视读者。",
        reasons: [
          t(
            "The reverse of the text: the written language valued parallel lines and set patterns, which helped readers break it by ear.",
            "与原文相反：第四段说古代书面语“讲究对仗和句式”，熟悉的人正是凭这一点大致断开。",
          ),
          t(
            "The reverse of the text: the marks were revised several times afterwards.",
            "与原文相反：第五段说新式标点推行后“又经过多次修订完善”。",
          ),
          t(
            "The reverse of the text: the last paragraph says the skill is still needed for unedited books, carvings and letters.",
            "与原文相反：末段说阅读未经整理的古籍、碑刻和书信，“仍然需要断句的能力”。",
          ),
        ],
        check: t(
          "Check by the question that opens paragraph 4: why did the ancients not add marks? The first of the reasons is that stopping was the reader's own skill.",
          "用第四段的设问再对：作者问古人为什么不统一加标点，“一是”给出的第一个原因，正是把断句看作读书人自己的本事。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段以“下雨天留客”的笑话为例，论证了标点直接关系到文意",
        wrong: [
          "第二段引用“离经辨志”，意在说明古人读书不重视断句",
          "第四段分析古人不加标点的三个原因，并认为这样做没有任何坏处",
          "第五段运用对比论证，说明白话文比文言文更有价值",
        ],
        ground: "这虽是笑话，却说明了一个道理：标点不只是形式，它直接关系到意思。",
        reasons: [
          t(
            "The reverse of the text: the phrase shows how much weight stopping carried in old schooling.",
            "与原文相反：引用“离经辨志”是为了说明断句“在古代教育中的分量”。",
          ),
          t(
            "Leaves out a point: the paragraph adds that reading grew harder for the untrained.",
            "以偏概全：第四段末尾说这样做“使得读书的门槛变高了”，并非没有坏处。",
          ),
          t(
            "Invents a comparison: paragraph 5 tells how punctuation spread and what it did; it ranks no styles.",
            "无中生有：第五段介绍新式标点的推行和作用，没有比较白话文和文言文谁更有价值。",
          ),
        ],
        check: t(
          "Check by the two readings in paragraph 3: the host's stops send the guest away, the guest's stops keep him; the same characters, opposite meanings.",
          "用第三段的两种读法再对：照主人的断法是逐客，照客人的断法却成了挽留，同一串字，意思正好相反。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由古书无标点的现象发问，解释句读及其重要，分析古人不加标点的原因，再写新式标点的推行，最后强调断句能力仍不可丢",
        wrong: [
          "文章开篇就提出“标点不只是形式”的中心论点，然后逐段加以论证",
          "第五段和第六段是并列关系，分别介绍标点在今天的两种用法",
          "最后一段主张读古书时不必理会整理者所加的标点",
        ],
        ground: "不过，标点的普及并不意味着断句的本领可以丢掉。",
        reasons: [
          t(
            "Wrong place: the opening asks a question; the point about form comes in paragraph 3.",
            "位置说错：开篇提出的是“古人是怎样读这样的书的”这个问题，“标点不只是形式”在第三段。",
          ),
          t(
            "Wrong relation: “however” turns the last paragraph against overrating punctuation.",
            "关系判断错：末段用“不过”转折，补充断句本领仍不可丢，不是并列介绍两种用法。",
          ),
          t(
            "Misreads: the reader should know the marks are one reading among others and think, not ignore them.",
            "曲解内容：末段说要明白标点“代表的是一种理解”，读书时多一分思考，并不是不必理会。",
          ),
        ],
        check: t(
          "Check by the question ending paragraph 1 and the “however” opening the last: the passage starts from a question and ends with a turn that keeps it from going too far.",
          "看第一段末尾的问句和末段开头的“不过”：文章由一个问题引出，最后用转折补充，避免把标点的作用说过头。",
        ),
      },
    ],
    answers: [
      {
        ask: "古人为什么不在书上统一加标点？请根据原文简要概括。",
        model:
          "①古人认为断句是读书人应有的功夫，书上替人断好反而轻视读者；②古代刻书、抄书成本高，多加符号就多费工夫；③古代书面语讲究对仗和句式，熟悉的人凭语感就能大致断开。",
      },
      {
        ask: "作者认为，在标点普及的今天，断句的本领为什么仍然不能丢？请结合原文简要分析。",
        model:
          "①阅读未经整理的古籍、碑刻和书信，仍要自己断句。②古书上的标点是整理者加的，只代表一种理解，未必没有可商榷之处，而断句不同，意思可能完全不同。③懂得这一点，读书时才会多一分思考，而不是被动接受。",
      },
    ],
  },
  {
    title: "蜜蜂的舞蹈",
    body: `一只蜜蜂在远处发现了一片开满鲜花的草地，飞回蜂巢后不久，许多同伴便径直朝那片草地飞去。它们是怎样知道花在哪里的？这个问题曾经长期困扰着研究者。二十世纪上半叶，奥地利动物学家弗里希通过多年的观察和实验，揭开了其中的秘密：蜜蜂会用“舞蹈”传递信息。

弗里希在玻璃蜂箱旁设置了喂食点，给来采食的蜜蜂做上记号，再观察它们回巢后的举动。他发现，找到食物的蜜蜂回到巢里，会在竖直的巢脾上跳起舞来，周围的同伴紧紧跟随，用触角触碰它。不久，这些同伴就飞出蜂巢，找到了喂食点。

蜜蜂的舞蹈主要有两种。当食物离蜂巢很近时，蜜蜂跳的是“圆舞”：在原地一会儿向左、一会儿向右地转圈。这种舞只告诉同伴“附近有食物”，并不指明方向，同伴们便在蜂巢周围四处寻找。当食物在较远的地方时，蜜蜂改跳“摆尾舞”：它先沿直线快速前进，同时左右摆动腹部，然后转一个半圈回到起点，再沿直线摆尾前进，再从另一侧转回来，路线像一个“8”字。

摆尾舞的奥妙在于那段直线。弗里希发现，直线的方向表示食物的方向。巢脾是竖直的，蜜蜂以竖直向上代表太阳所在的方向：如果直线笔直向上，就表示食物在太阳的方向；如果直线偏向竖直方向右边四十度，就表示食物在太阳方向右边四十度的地方。而摆尾直线持续的时间，则与食物的远近有关：食物越远，摆尾的时间越长。这样，一段舞蹈就同时说明了“往哪里飞”和“飞多远”。

太阳在天空中是不断移动的，蜜蜂怎么办？研究发现，蜜蜂能够根据时间的推移校正太阳的位置。即使在阴天，只要天空中有一小片蓝天，它们也能借助人眼看不见的偏振光判断太阳的方位。

弗里希的发现起初并没有被所有人接受。有的研究者认为，同伴找到食物，可能只是靠气味的引导，跟舞蹈未必有关。为了检验这种看法，后来的研究者设计了各种实验，比如让舞蹈的信息与气味的线索指向不同地方，观察同伴到底飞往何处；甚至制造会跳舞的模型蜜蜂，看它能否把同伴“指挥”到指定的地点。这些实验表明，气味在近处确实起作用，而舞蹈传递的方向和距离信息同样真实可靠。一九七三年，弗里希与另外两位研究动物行为的科学家共同获得了诺贝尔生理学或医学奖。

蜜蜂的舞蹈告诉我们，动物之间的交流远比人们过去想象的复杂。同时，弗里希的工作也展示了科学研究的一种可贵品质：从一个看似平常的现象出发，耐心观察，大胆设想，再用严谨的实验去检验，并且经得起别人的质疑。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "圆舞只告诉同伴附近有食物，并不指明食物的方向",
        wrong: [
          "食物越远，蜜蜂摆尾舞中那段直线持续的时间就越短",
          "摆尾舞中的直线笔直向下，表示食物在太阳所在的方向",
          "阴天时，蜜蜂完全无法判断太阳的方位，只能待在巢里",
        ],
        ground: "这种舞只告诉同伴“附近有食物”，并不指明方向，同伴们便在蜂巢周围四处寻找。",
        reasons: [
          t("The reverse of the text: the farther the food, the longer the waggle.", "与原文相反：第四段说“食物越远，摆尾的时间越长”。"),
          t(
            "The reverse of the text: straight up, not down, stands for the sun.",
            "与原文相反：蜜蜂以“竖直向上”代表太阳所在的方向，直线笔直向上才表示食物在太阳的方向。",
          ),
          t(
            "The reverse of the text: with a patch of blue sky they use polarised light.",
            "与原文相反：第五段说阴天只要有一小片蓝天，蜜蜂也能借助偏振光判断太阳的方位。",
          ),
        ],
        check: t(
          "Check by how the others respond: they search all round the hive, which they would not need to do if the dance gave a direction.",
          "用同伴的反应再对：同伴们要在蜂巢周围四处寻找，要是这种舞指明了方向，它们就不必四处寻找了。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "后来的实验表明，气味在近处起作用，舞蹈传递的方向和距离信息也真实可靠",
        wrong: [
          "弗里希的发现一经提出，就得到了所有研究者的承认",
          "后来的实验证明，同伴找到食物完全是靠气味的引导",
          "弗里希独自获得了一九七三年的诺贝尔生理学或医学奖",
        ],
        ground: "这些实验表明，气味在近处确实起作用，而舞蹈传递的方向和距离信息同样真实可靠。",
        reasons: [
          t("The reverse of the text: at first not everyone accepted it.", "与原文相反：第六段开头说他的发现“起初并没有被所有人接受”。"),
          t(
            "Widens the scope: smell works nearby, and the dance carries real information too.",
            "扩大范围：实验表明气味只是在近处起作用，舞蹈的信息“同样真实可靠”，并非完全靠气味。",
          ),
          t(
            "Invents a fact: he shared the prize with two other scientists.",
            "与原文不符：他是“与另外两位研究动物行为的科学家共同获得”的。",
          ),
        ],
        check: t(
          "Check by how the experiments were built: dance and smell were made to point different ways, and a model bee danced; the two cues were tested apart, so each was found to work.",
          "用实验的设计再对：让舞蹈和气味指向不同地方、用模型蜜蜂指挥同伴，都是为了把两种线索分开检验，结论因此是两者各有作用。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第六段写弗里希的发现受到质疑以及后人的检验，表明科学结论要经得起检验",
        wrong: [
          "第二段运用比喻，把蜜蜂的舞蹈比作人类的语言，说明二者完全相同",
          "第四段先说摆尾的时间表示距离，再说直线的方向表示方向",
          "第五段说明蜜蜂只有在晴天才能利用太阳辨别方向",
        ],
        ground: "为了检验这种看法，后来的研究者设计了各种实验",
        reasons: [
          t(
            "Invents a device: paragraph 2 records what Frisch saw at the feeding place; it likens the dance to nothing.",
            "无中生有：第二段记叙弗里希设喂食点、做记号、观察回巢蜜蜂的经过，并没有把舞蹈比作人类语言。",
          ),
          t(
            "Wrong order: direction is explained first and distance after.",
            "顺序说反：第四段先说“直线的方向表示食物的方向”，后说摆尾的时间与远近有关。",
          ),
          t(
            "The reverse of the text: on cloudy days a patch of blue sky is enough.",
            "与原文相反：第五段说即使在阴天，有一小片蓝天它们也能判断太阳的方位。",
          ),
        ],
        check: t(
          "Check against the last paragraph: in summing up Frisch's work the writer names standing up to others' doubts, which answers paragraph 6.",
          "用末段再对：作者总结弗里希的工作时，特意说到要“经得起别人的质疑”，与第六段写质疑和检验前后呼应。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由蜜蜂怎样知道花在哪里的问题开头，依次写观察、两种舞蹈、摆尾舞的含义，再写质疑与检验，最后总结启示",
        wrong: [
          "文章按空间顺序，从蜂巢内部一路写到蜂巢外面的花丛",
          "第三段和第四段是并列关系，分别介绍圆舞和摆尾舞",
          "第五段与上文无关，插入了一段关于偏振光的知识",
        ],
        ground: "它们是怎样知道花在哪里的？",
        reasons: [
          t(
            "Wrong order: the passage follows the logic of a question being answered, not places.",
            "顺序说错：文章按提出问题、解答问题的逻辑顺序展开，不是空间顺序。",
          ),
          t(
            "Wrong relation: paragraph 3 introduces both dances; paragraph 4 goes deeper into the waggle run.",
            "关系判断错：第三段已介绍圆舞和摆尾舞两种，第四段专门深入解释摆尾舞的直线，是层层深入，不是并列。",
          ),
          t(
            "Misreads: paragraph 5 answers the doubt the moving sun raises about paragraph 4.",
            "曲解内容：第五段承接上文，回答太阳不断移动时舞蹈如何仍然准确的疑问，并非与上文无关。",
          ),
        ],
        check: t(
          "Check by the links: paragraph 3 ends on the figure eight, paragraph 4 opens on its straight run, paragraph 5 asks about the moving sun; each goes one step deeper.",
          "看段落间的衔接：第三段末写到“8”字路线，第四段开头说“奥妙在于那段直线”，第五段又追问太阳移动怎么办，一层深入一层。",
        ),
      },
    ],
    answers: [
      {
        ask: "蜜蜂的摆尾舞是怎样传递食物信息的？请根据原文简要概括。",
        model:
          "①蜜蜂在竖直的巢脾上沿直线摆尾前进，再转回起点，路线像“8”字；②直线的方向表示食物的方向，竖直向上代表太阳方向，直线偏离竖直方向多少度，食物就偏离太阳方向多少度；③摆尾直线持续的时间表示距离，食物越远，时间越长。",
      },
      {
        ask: "文章最后说弗里希的工作展示了“科学研究的一种可贵品质”，请结合全文简要分析。",
        model:
          "①从平常现象出发：由蜜蜂如何找到花这一常见现象提出问题。②耐心观察：设喂食点、给蜜蜂做记号，多年观察回巢后的舞蹈。③大胆设想、严谨检验：提出舞蹈传递方向和距离的看法，经受住了气味说的质疑，后人用分开线索的实验和模型蜜蜂证实了它。",
      },
    ],
  },
  {
    title: "无字的史书",
    body: `走在一座城市里，留心一下路牌，常会发现一些耐人寻味的名字：有的叫“骡马市”，那里早已不见骡马；有的叫“水井巷”，巷子里却找不到一口井；有的叫“城墙根”，城墙已经拆去多年。这些地名就像化石，保存着一个地方往日的样子。

地名首先记录了自然环境的变化。许多地名与山水地形有关，如带“湾”“滩”“洲”“坝”的地名，大多和河流湖泊有关；带“岗”“坡”“岭”的地名，往往处在地势较高的地方。一个地方叫“某某滩”，如今却远离江河，这常常意味着河道已经改变，昔日的河滩变成了陆地。研究历史地理的学者，就常常借助地名，推断古代河流的走向和海岸线的位置。

地名也记录了人们的生产和生活。以某种行业命名的街巷，如“铁匠营”“染坊街”“缸瓦市”，告诉我们这里曾经聚集过什么样的手艺人；以“仓”“驿”“铺”“店”为名的地方，可能是旧时的粮仓、驿站或者路边歇脚的店铺。把一座城市里这类地名标在地图上，就能大致看出它往日的商业格局。有的城市里，“米市”“菜市”“鱼市”相距不远，可以想见当年买卖的热闹。

地名还记录了人口的迁徙。在一些地区，许多村子以姓氏命名，如“张庄”“李家寨”，反映了同族聚居的传统。有些地名则与外地的地名相同或相似，这往往是迁徙而来的人们怀念故土，用家乡的名字来称呼新的居住地。有的地方还流传着祖先从远方迁来的传说，正好与这些地名相互印证。顺着这些线索，研究者可以追寻历史上人口流动的路线。

正因为地名承载着丰富的历史信息，随意更改地名，就可能割断一个地方与过去的联系。有的地方为了追求所谓的“响亮”“气派”，把用了几百年的老地名改成空洞的新名字；有的新建小区和道路，起名一味求洋求大，与当地的历史文化毫无关系。这样做，看上去焕然一新，实际上却让一个地方失去了记忆，也给人们寻找历史留下了困难。

当然，保护地名并不是说地名一个也不能改。有些地名重复太多，容易混淆；有些地名用字生僻，难读难写；还有一些地名含有不尊重他人的意味。对这些地名作适当的调整，是合理的。关键在于，改不改、怎么改，要经过认真的研究和论证，充分考虑地名的历史价值和群众的意见，而不能凭一时的好恶随意决定。

地名是一部无字的史书。每一个老地名的背后，都可能藏着一段故事。在城市快速变化的今天，楼房会翻新，道路会拓宽，但如果能把那些有来历的地名留下来，人们就仍然能从中读到这片土地的过去。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "一个叫“某某滩”的地方如今远离江河，常常意味着河道已经改变",
        wrong: [
          "带“岗”“坡”“岭”的地名，大多和河流湖泊有关",
          "以姓氏命名的村子，都是迁徙而来的人用家乡的名字起的",
          "作者认为，所有老地名都应当原样保留，一个也不能改",
        ],
        ground: "一个地方叫“某某滩”，如今却远离江河，这常常意味着河道已经改变，昔日的河滩变成了陆地。",
        reasons: [
          t(
            "Mixes up two groups: names with 湾, 滩, 洲 and 坝 go with water; 岗, 坡 and 岭 mark higher ground.",
            "张冠李戴：和河流湖泊有关的是带“湾”“滩”“洲”“坝”的地名，带“岗”“坡”“岭”的往往地势较高。",
          ),
          t(
            "Mixes up two kinds: surnames show families living together; names shared with other places show migrants.",
            "混淆概念：以姓氏命名反映同族聚居；与外地地名相同或相似的，才往往是迁徙者用家乡的名字起的。",
          ),
          t(
            "The reverse of the text: paragraph 6 says protection does not mean no name may ever change.",
            "与原文相反：第六段说保护地名“并不是说地名一个也不能改”。",
          ),
        ],
        check: t(
          "Check against the end of paragraph 2: scholars trace old rivers by place names, because names with 滩 keep where a river once ran.",
          "用第二段末句再对：学者借助地名推断古代河流的走向，正因为带“滩”这类字的地名记下了河流原来的位置。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "改不改地名、怎么改，要经过认真研究论证，考虑历史价值和群众意见",
        wrong: [
          "把老地名改成响亮气派的新名字，能让一个地方焕发新的活力",
          "以行业命名的街巷，说明那里至今仍聚集着同类的手艺人",
          "地名用字生僻、难读难写，不能作为调整地名的理由",
        ],
        ground: "关键在于，改不改、怎么改，要经过认真的研究和论证，充分考虑地名的历史价值和群众的意见，而不能凭一时的好恶随意决定。",
        reasons: [
          t(
            "Misreads the stance: the writer says such renaming makes a place lose its memory.",
            "曲解态度：第五段批评这种做法“看上去焕然一新”，实际上让一个地方“失去了记忆”。",
          ),
          t(
            "Invents a fact: such names tell who once gathered there; the opening shows names outlive what they named.",
            "无中生有：原文说这里“曾经”聚集过手艺人；开头的“骡马市”早已不见骡马，可见地名不说明现状。",
          ),
          t(
            "The reverse of the text: rare characters are one of the reasons paragraph 6 gives for adjusting a name.",
            "与原文相反：第六段把“用字生僻，难读难写”列为可以适当调整的情形之一。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 6: the writer first allows that some names may be changed, then asks for study; he opposes careless change, not all change.",
          "用第六段前文再对：作者先承认重复、生僻或不尊重人的地名可以调整，再强调要经过论证，可见他反对的是随意改，不是一切改动。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第二至四段分别从自然环境、生产生活、人口迁徙三方面，论证地名记录了历史",
        wrong: [
          "第一段列举“骡马市”等地名，意在说明这些地名名不副实，应当更改",
          "第五段把老地名和新地名相对比，说明新起的地名都很空洞",
          "第六段转而否定前文观点，认为地名可以随意更改",
        ],
        ground: "地名也记录了人们的生产和生活。",
        reasons: [
          t(
            "Misreads the purpose: the names are likened to fossils that keep how a place once was.",
            "曲解意图：第一段把这些地名比作“化石”，说明它们保存着往日的样子，不是说应当更改。",
          ),
          t(
            "Widens the scope: the writer blames names that chase the foreign and grand, not every new name.",
            "扩大范围：第五段批评的是“一味求洋求大”、与当地历史无关的起名，并没有说新起的地名都很空洞。",
          ),
          t(
            "The reverse of the text: paragraph 6 limits the point and still rules out careless renaming.",
            "与原文相反：第六段是补充限定，仍然强调“不能凭一时的好恶随意决定”。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 2 to 4: “first … natural surroundings”, “also … work and life”, “further … migration”; three sides joined by 首先, 也 and 还.",
          "看第二至四段的首句：“首先记录了自然环境的变化”“也记录了人们的生产和生活”“还记录了人口的迁徙”，用“首先”“也”“还”串起三个方面。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章举例引出话题，分三方面论述地名记录历史，然后批评随意改名，接着作出限定，最后总结地名是无字的史书",
        wrong: [
          "文章开头提出“地名一个也不能改”，结尾又推翻了这一观点",
          "第五段和第六段是因果关系，随意改名导致了地名用字生僻",
          "文章的结论是，城市不应再翻新楼房、拓宽道路",
        ],
        ground: "地名是一部无字的史书。",
        reasons: [
          t(
            "Invents a claim: the opening gives examples of names that outlived their meaning; it states no such view.",
            "无中生有：开头举的是名称与现状不符的地名，引出话题，并没有提出“一个也不能改”。",
          ),
          t(
            "Wrong relation: paragraph 6 qualifies paragraph 5; rare characters are not caused by renaming.",
            "关系判断错：第六段对第五段作限定，用字生僻是可以调整的情形之一，不是随意改名造成的。",
          ),
          t(
            "Misreads: the writer accepts that buildings and roads change and asks only that old names stay.",
            "曲解内容：末段说楼房会翻新、道路会拓宽，只希望把有来历的地名留下来，并不反对城市建设。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 5 and 6: “precisely because” draws the case against careless renaming from the three sides, and “of course” then limits it before the close.",
          "看第五、六段的开头：“正因为”承上三方面得出不能随意改名，“当然”再作限定，避免把话说绝，最后一段才收束全文。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，地名记录了哪些方面的历史信息？请简要概括。",
        model:
          "①自然环境的变化，如带“滩”的地名远离江河，说明河道已经改变；②人们的生产和生活，如以行业命名的街巷和以仓、驿为名的地方；③人口的迁徙，如以姓氏命名的村子和与外地同名的地名。",
      },
      {
        ask: "作者对更改地名持什么态度？请结合原文简要分析。",
        model:
          "作者反对随意改名，但不反对一切改动。他批评为求响亮气派而改掉老地名、给新小区一味求洋求大地起名，认为这会让地方失去记忆。同时他认为重复、生僻或不尊重人的地名可以调整，但改不改、怎么改要认真论证，考虑历史价值和群众意见。",
      },
    ],
  },
  {
    title: "译事三难",
    body: `一八九八年，严复翻译的《天演论》正式出版。他在书前的《译例言》中写道：“译事三难：信、达、雅。”这句话后来流传极广，成了许多人谈论翻译时首先想到的标准。

所谓“信”，是忠实于原文，不歪曲、不遗漏，也不随意增添；所谓“达”，是译文通顺明白，让读者读得懂；所谓“雅”，严复的本意是用文辞古雅的文言来翻译，使译文能被当时的读书人所接受。三者之中，“信”是根本。严复自己就说，译文如果不能忠实于原文，即使通顺，也等于没有翻译。一篇译文写得再漂亮，如果意思与原文不符，就失去了翻译的意义。

可是，做到“信”远比想象中困难。不同的语言，词语的含义很难一一对应。一个词在原文里可能带着特定的感情色彩或文化联想，换成另一种语言，字面意思对了，那层言外之意却可能丢掉了。句子的结构也各有习惯，如果一个字一个字地照搬，译文往往生硬拗口，读者看不懂，“达”便无从谈起。因此，好的译者既不能死扣字面，又不能脱离原文自由发挥，要在两种语言之间反复掂量，寻找最恰当的表达。有时为了译好一个词，译者要翻查许多资料，琢磨好几天。

正是在这一点上，“信”和“达”并不矛盾。有人以为，越是逐字对照，就越是忠实；其实，一句话如果译得读者完全不懂，原文的意思并没有真正传达过去，也就谈不上忠实。真正的忠实，不是忠实于原文的每一个字，而是忠实于原文的意思、语气和风格。从这个意义上说，“达”是实现“信”的必要条件。

至于“雅”，后人的理解有了很大的变化。今天很少有人主张用文言翻译外国作品，人们更多地把“雅”理解为译文的文采和风格。可是原文的风格各不相同：有的庄重，有的幽默，有的朴素，有的华丽。如果不管原文是什么风格，一律译得辞藻华丽，看似“雅”了，实际上却违背了“信”。所以，有人主张，“雅”应当理解为与原文风格相称：原文朴素，译文也应朴素；原文典雅，译文才应典雅。

一百多年来，许多翻译家对“信、达、雅”提出过补充和修正，也有人提出了新的标准。但这三个字之所以能长久流传，是因为它抓住了翻译中最基本的几对关系：译文与原文的关系，译文与读者的关系，以及内容与表达的关系。不同时代的人可以对它们作出不同的解释，但只要有翻译存在，这些关系就始终需要处理。

翻译是一座桥梁，一头连着原作，一头连着读者。桥要架得稳，两头都不能落空。这或许就是“译事三难”的“难”处所在，也正是翻译的魅力所在。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "严复所说的“雅”，本意是用文辞古雅的文言翻译，使译文能被当时的读书人接受",
        wrong: [
          "在“信、达、雅”三者之中，“雅”是根本，“信”和“达”都为它服务",
          "今天人们普遍主张用文言翻译外国作品，以保持译文的典雅",
          "严复认为，译文只要通顺，即使不忠实于原文，也有它的价值",
        ],
        ground: "所谓“雅”，严复的本意是用文辞古雅的文言来翻译，使译文能被当时的读书人所接受。",
        reasons: [
          t(
            "Swaps the terms: paragraph 2 says faithfulness is the root of the three.",
            "张冠李戴：第二段说“三者之中，‘信’是根本”，不是“雅”。",
          ),
          t(
            "The reverse of the text: few today ask for translation into the classical language.",
            "与原文相反：第五段说“今天很少有人主张用文言翻译外国作品”。",
          ),
          t(
            "The reverse of the text: Yan Fu said an unfaithful version, however smooth, is no translation at all.",
            "与原文相反：严复说译文不能忠实于原文，“即使通顺，也等于没有翻译”。",
          ),
        ],
        check: t(
          "Check against paragraph 5: later readers' sense of 雅 “changed greatly”, and few now ask for the classical language, so that was Yan Fu's own sense in his day.",
          "用第五段再对：后人对“雅”的理解“有了很大的变化”，今天很少有人主张用文言翻译，可见用文言是严复当时的本意。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "真正的忠实不是忠实于原文的每个字，而是忠实于原文的意思、语气和风格",
        wrong: [
          "越是逐字对照地翻译，译文就越能忠实于原文",
          "无论原文是什么风格，译文都应当译得辞藻华丽",
          "“信、达、雅”早已过时，一百多年来已经没有人再提起",
        ],
        ground: "真正的忠实，不是忠实于原文的每一个字，而是忠实于原文的意思、语气和风格。",
        reasons: [
          t(
            "Takes the view the writer refutes: word-for-word may leave readers lost, which is not faithful.",
            "把作者反驳的看法当成结论：第四段说“有人以为”逐字对照就越忠实，作者随即指出译得读者不懂就谈不上忠实。",
          ),
          t(
            "The reverse of the text: ornate wording for a plain original goes against faithfulness.",
            "与原文相反：第五段说不管原文风格一律译得华丽，“实际上却违背了‘信’”。",
          ),
          t(
            "The reverse of the text: paragraph 6 says the three words have lasted, though others have added to them.",
            "与原文相反：第六段说许多翻译家对它作过补充和修正，而这三个字“能长久流传”。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 4: a version readers cannot follow has not carried the meaning over, so faithfulness must be to the meaning, not to each word.",
          "用第四段前文再对：一句话译得读者完全不懂，原文的意思就没有传达过去，可见忠实的对象应是意思，而不是每一个字。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第四段先摆出“逐字对照才忠实”的看法再加以驳斥，论证“达”是实现“信”的必要条件",
        wrong: [
          "第二段引用严复的话，意在证明“雅”是翻译中最重要的标准",
          "第三段运用比喻论证，把词语比作桥梁，说明翻译的困难",
          "第五段列举原文的四种风格，证明译文一律华丽才算“雅”",
        ],
        ground: "从这个意义上说，“达”是实现“信”的必要条件。",
        reasons: [
          t(
            "Swaps the terms: the quotation supports faithfulness as the root.",
            "张冠李戴：第二段引用严复的话，是证明“信”是根本，不是“雅”。",
          ),
          t(
            "Wrong place and target: the bridge comes in the last paragraph and stands for translation itself.",
            "位置和对象都错：桥梁的比喻在末段，比的是翻译本身，第三段没有用比喻。",
          ),
          t(
            "The reverse of the text: the four styles show that 雅 should match the original.",
            "与原文相反：列举四种风格，是为了说明“雅”应当与原文风格相称，一律华丽反而违背了“信”。",
          ),
        ],
        check: t(
          "Check by the reasoning in paragraph 4: from “a version readers cannot follow is not faithful” the writer draws “in this sense”; he refutes first, then states his point.",
          "用第四段的推理再对：先由“译得读者完全不懂……也就谈不上忠实”驳倒逐字对照的看法，再用“从这个意义上说”得出结论，是先破后立。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由严复的“译事三难”引出话题，阐释信、达、雅及其相互关系，再说明它长久流传的原因，最后以桥梁作比收束",
        wrong: [
          "文章按信、达、雅的顺序各用一段平均论述，三段之间没有联系",
          "第六段与前文是转折关系，表明作者最终否定了“信、达、雅”",
          "文章最后一段运用排比，列举了翻译的多种具体方法",
        ],
        ground: "翻译是一座桥梁，一头连着原作，一头连着读者。",
        reasons: [
          t(
            "Misreads: paragraphs 3 to 5 keep tying the three together, faithfulness with clarity and elegance with faithfulness.",
            "曲解内容：第三至五段始终在谈三者的关系，“信”与“达”并不矛盾，“雅”不当又会违背“信”，并非各说各的。",
          ),
          t(
            "The reverse of the text: paragraph 6 explains why the three words have lasted.",
            "与原文相反：第六段说明这三个字“之所以能长久流传”的原因，是肯定，不是否定。",
          ),
          t(
            "Invents a device: the last paragraph is a metaphor of a bridge and lists no methods.",
            "无中生有：末段用的是桥梁的比喻，并没有排比，也没有列举具体方法。",
          ),
        ],
        check: t(
          "Check by the links of paragraphs 3 to 5: faithfulness is hard, faithfulness and clarity agree, ornate elegance betrays faithfulness; the three are always tied.",
          "看第三至五段的衔接：先说做到“信”很难，再说“信”和“达”并不矛盾，又说华丽的“雅”会违背“信”，三者始终相互关联。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，翻译中做到“信”为什么困难？请简要概括。",
        model:
          "①不同语言的词语含义难以一一对应，字面意思对了，原文的感情色彩和文化联想却可能丢失；②句子结构各有习惯，逐字照搬会生硬拗口，读者看不懂；③译者既不能死扣字面，又不能自由发挥，要在两种语言之间反复掂量。",
      },
      {
        ask: "作者认为“信、达、雅”为什么能够长久流传？请结合原文简要分析。",
        model:
          "因为它抓住了翻译中最基本的几对关系：“信”关乎译文与原文，“达”关乎译文与读者，“雅”关乎内容与表达。不同时代的人可以对这三个字作出不同解释，比如把“雅”从用文言改解为与原文风格相称，但只要有翻译，这些关系就始终需要处理。",
      },
    ],
  },
  {
    title: "街边的一片树荫",
    body: `夏日午后，走在没有遮挡的柏油路上，热浪从脚下升起，令人难以忍受；一拐进两旁种满大树的街道，立刻觉得凉快了许多。这种感受并不只是心理作用。许多城市的测量都表明，在炎热的晴天，浓密树荫下的地面温度，可以比阳光直射的路面低十几摄氏度甚至更多。

城市比周围的郊区更热，这种现象被称为“城市热岛”。造成热岛的原因很多。城市里大片的柏油路面、水泥建筑和屋顶，白天大量吸收太阳的热量，到了夜晚又慢慢释放出来，使城市在夜里也难以凉下来。高楼密集，空气流通不畅，热量不容易散开。汽车、空调和工厂又在不断地排出热量。而在郊区，田野、树林和水面较多，情况就大不相同了。

树木之所以能给城市降温，主要有两个原因。一是遮挡阳光。树冠像一把把大伞，挡住了大部分照向地面和墙壁的阳光，被遮住的路面和建筑吸收的热量少了，自然就不那么烫了。二是蒸腾作用。树木从根部吸收水分，再通过叶片把水分散发到空气中。水由液态变为气态时要吸收热量，这就像人出汗后会觉得凉快一样。一棵枝叶茂盛的大树，在夏天的一个白天里可以散发出大量的水分，对周围的空气起到明显的降温作用。

不过，树木降温的效果，与种什么树、怎么种关系很大。树冠宽大、枝叶浓密的树，遮阴效果好；树冠窄小、叶子稀疏的树，作用就有限。同样数量的树，如果零零散散地种在各处，每棵树下只有一小片阴凉；如果连成一片，形成连续的树荫，降温的效果往往更好。此外，树木长大需要时间。一棵小树要长成能为整条街遮阴的大树，往往需要十几年甚至几十年。如果为了一时的整齐美观，把多年的大树砍掉，换上新栽的小树，城市就要等上很多年，才能重新得到那片树荫。

有人会问：既然树木这么有用，在城市里多种树不就行了吗？问题并没有这么简单。城市的地下布满了各种管线，地面上的空间十分紧张，树木的根系往往没有足够的地方生长；路面硬化，雨水难以渗入土中，树木容易缺水；一些树种还会在春天飘絮，给居民带来困扰。因此，城市种树不仅要考虑数量，还要选择适合本地气候和环境的树种，为树木留出足够的生长空间，并且长期地养护管理。

近年来，一些城市在规划中开始把树荫当作一种公共资源来对待：测量各个街区的树冠覆盖情况，优先在树荫稀少、行人较多的地方补种；在修路和建房时，尽量保留原有的大树。这些做法说明，人们逐渐认识到，树木不只是城市的装饰，而是城市应对炎热的一种基础设施。

一片树荫看似平常，却凝聚着时间和用心。它既需要城市在规划时有长远的眼光，也需要每个人对身边的树多一分爱护。等到盛夏来临，走在浓荫下的人们，会感受到这份长远眼光带来的清凉。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "城市的柏油路面和建筑白天吸收大量热量、夜晚慢慢释放，使城市夜里也难以凉下来",
        wrong: [
          "树荫下比阳光直射处凉快，主要是人们的一种心理作用",
          "树木蒸腾散发水分时会放出热量，因而能使周围的空气降温",
          "同样数量的树，零散地种在各处，比连成一片降温效果更好",
        ],
        ground: "城市里大片的柏油路面、水泥建筑和屋顶，白天大量吸收太阳的热量，到了夜晚又慢慢释放出来，使城市在夜里也难以凉下来。",
        reasons: [
          t(
            "The reverse of the text: paragraph 1 says the feeling is not only in the mind, as measurements show.",
            "与原文相反：第一段说这种感受“并不只是心理作用”，还有测量为证。",
          ),
          t(
            "Wrong cause: water turning to vapour takes heat in, like sweat cooling a person.",
            "原理说反：水由液态变为气态时要“吸收热量”，就像人出汗后觉得凉快，不是放出热量。",
          ),
          t(
            "The reverse of the text: shade joined up into one usually cools better.",
            "与原文相反：第四段说连成一片、形成连续的树荫，“降温的效果往往更好”。",
          ),
        ],
        check: t(
          "Check by the contrast that ends paragraph 2: the suburbs, with fields, woods and water, are “quite different”, which ties the heat island to the hard surfaces that soak up heat.",
          "用第二段末句的对比再对：郊区田野、树林和水面较多，“情况就大不相同了”，反过来说明热岛与大片吸热的硬化地面和建筑有关。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "把多年的大树砍掉换上小树，城市要等很多年，才能重新得到那片树荫",
        wrong: [
          "只要在城市里多种树，就能彻底解决城市热岛的问题",
          "树冠窄小、叶子稀疏的树，遮阴降温的效果最好",
          "一些城市在规划中已经不再修路建房，以便保留原有的大树",
        ],
        ground: "如果为了一时的整齐美观，把多年的大树砍掉，换上新栽的小树，城市就要等上很多年，才能重新得到那片树荫。",
        reasons: [
          t(
            "The reverse of the text: paragraph 5 says it is not so simple, and nothing is said of solving the problem wholly.",
            "与原文相反：第五段说“问题并没有这么简单”，文中也没有说能“彻底解决”热岛问题。",
          ),
          t(
            "The reverse of the text: such trees do little; broad, dense crowns shade well.",
            "与原文相反：第四段说树冠窄小、叶子稀疏的树“作用就有限”，宽大浓密的才遮阴效果好。",
          ),
          t(
            "Goes too far: the cities keep old trees as far as they can when they build.",
            "说得过头：第六段说的是修路和建房时“尽量保留原有的大树”，并没有不再修路建房。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 4: a young tree takes ten or twenty years or more to shade a street, so the loss of an old one is not soon made good.",
          "用第四段前文再对：小树长成能为整条街遮阴的大树“往往需要十几年甚至几十年”，所以砍掉大树的损失短时间内补不回来。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段把树冠比作大伞，把蒸腾比作人出汗，形象地说明了树木降温的两个原因",
        wrong: [
          "第二段运用对比论证，说明郊区比城市更适合人们居住",
          "第五段先设问后作答，论证城市里根本不应该种树",
          "第六段列举一些城市的做法，意在说明树木只是城市的装饰",
        ],
        ground: "树冠像一把把大伞，挡住了大部分照向地面和墙壁的阳光",
        reasons: [
          t(
            "Invents a conclusion: the suburbs are named to explain the heat island, not as a better place to live.",
            "无中生有：第二段提到郊区，是为了说明热岛的成因，并没有比较哪里更适合居住。",
          ),
          t(
            "The reverse of the text: the answer is that planting needs care and the right trees, not that it should stop.",
            "与原文相反：第五段的回答是种树要选树种、留空间、长期养护，并不是不应该种树。",
          ),
          t(
            "The reverse of the text: the cities' moves show trees are more than ornament, a kind of infrastructure.",
            "与原文相反：第六段说树木“不只是城市的装饰，而是城市应对炎热的一种基础设施”。",
          ),
        ],
        check: t(
          "Check by “first” and “second” in paragraph 3: shading goes with the umbrella and transpiration with sweating; each figure explains one cause.",
          "用第三段的“一是”“二是”再对：遮挡阳光对应“大伞”，蒸腾作用对应“出汗后会觉得凉快”，两个比喻各解释一个原因。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由生活体验引出话题，说明热岛的成因、树木降温的原理和条件，再分析城市种树的难处，最后写城市的新做法并总结",
        wrong: [
          "第三段和第四段是转折关系，第四段否定了树木能够降温的说法",
          "文章开头用测量数据提出中心论点：城市应当禁止使用柏油路面",
          "最后一段与前文关系不大，只是号召人们夏天多到树荫下行走",
        ],
        ground: "一片树荫看似平常，却凝聚着时间和用心。",
        reasons: [
          t(
            "Misreads: “however” in paragraph 4 adds the conditions on which the cooling depends; it denies nothing.",
            "曲解内容：第四段的“不过”是补充降温效果的条件，并没有否定树木能够降温。",
          ),
          t(
            "Invents a thesis: the figures show shade really cools; nothing calls for banning asphalt.",
            "无中生有：开头的测量数据说明树荫确实降温，文中没有主张禁止使用柏油路面。",
          ),
          t(
            "Misreads: the last paragraph sums up the need for foresight and care for trees.",
            "曲解内容：末段总结树荫需要长远的规划和每个人的爱护，是全文的收束，并非与前文无关。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 4 and 5: “however” adds the conditions, “some will ask” turns to the difficulties; the argument deepens before the close.",
          "看第四、五段的开头：“不过”补充降温效果的条件，“有人会问”转入种树的难处，说理由浅入深，最后一段才收束全文。",
        ),
      },
    ],
    answers: [
      {
        ask: "树木为什么能给城市降温？降温效果又受哪些因素影响？请根据原文简要概括。",
        model:
          "原因：①树冠遮挡阳光，路面和建筑吸收的热量减少；②蒸腾作用中水分变为气态要吸收热量，使周围空气降温。影响因素：①树种，树冠宽大、枝叶浓密的遮阴好；②种法，连成一片形成连续树荫效果更好；③树龄，大树要多年才能长成。",
      },
      {
        ask: "文章说树木是“城市应对炎热的一种基础设施”，请结合全文简要分析。",
        model:
          "基础设施要长期规划、建设和维护，树木也是这样。它能遮阳、蒸腾，实实在在地缓解热岛；它要选适合的树种、留出生长空间、长期养护；大树要十几年甚至几十年才能长成，砍了难以补回。所以城市要把树荫当作公共资源来规划，而不只当作装饰。",
      },
    ],
  },
  {
    title: "会计时的碳",
    body: `考古学家在一处遗址里挖出一块木炭、几粒炭化的稻谷，常常能说出它们大约是多少年前的东西。他们依据的，往往是一种叫做“放射性碳测年”的方法。这种方法在二十世纪四十年代末由美国化学家利比提出，后来被广泛应用于考古学、地质学等领域，利比也因此获得了诺贝尔化学奖。

这种方法的原理并不复杂。自然界中的碳，绝大部分是稳定的碳十二，另有极少量的碳十四。碳十四是一种放射性的碳，它会自发地衰变，变成别的元素。大气上层不断有新的碳十四产生，同时又有碳十四不断衰变，两者大体平衡，所以空气中碳十四所占的比例长期保持相对稳定。植物通过光合作用吸收二氧化碳，动物又以植物为食，因此，活着的生物体内，碳十四所占的比例与大气中大致相同。

关键在于生物死亡之后。生物一旦死去，就不再从外界吸收碳，体内原有的碳十四却仍在一刻不停地衰变，数量越来越少。碳十四衰变有一个固定的规律：大约每过五千七百多年，剩下的碳十四就减少一半。这个时间叫做碳十四的“半衰期”。这样，只要测出一件古代生物遗存中碳十四还剩下多少，再与活着的生物相比较，就能推算出它死去了多长时间。好比一个沙漏，沙子漏下的速度是固定的，看看还剩多少沙，就知道已经过去了多久。

这种方法也有它的限度。首先，它只能用于曾经活过的东西，如木头、骨头、种子、贝壳、皮革等，对于石器、陶器本身，就无法直接测定，只能测定与它们一同出土的有机物。其次，碳十四越来越少，到了五万年左右，剩下的已经少到难以准确测量，所以这种方法一般只适用于测定五万年以内的年代。再次，大气中碳十四的比例在历史上并非一成不变，而是有过一些波动。如果简单地假定它始终不变，推算出的年代就会有偏差。

为了解决最后一个问题，科学家想到了树木年轮。树木每年长一圈年轮，一圈一圈数下去，就能准确知道每一圈是哪一年长成的。测出各圈年轮中碳十四的含量，就能知道历史上各个时期大气中碳十四的实际比例。把这些数据汇集起来，就得到一条“校正曲线”。用它来校正测量结果，得出的年代就更加接近真实。后来，人们又用湖底沉积物、洞穴石笋等材料，把校正曲线延伸到了更古老的年代。

值得注意的是，放射性碳测年得出的，总是一个带有误差范围的年代，比如“距今三千年前后一百年”，而不是一个精确到某一年的数字。考古学家在使用这些数据时，还要结合地层的先后、器物的式样、文献的记载等多方面的证据，相互印证，才能得出比较可靠的结论。

从一粒炭化的稻谷到一部人类的历史，放射性碳测年让我们对过去的认识多了一把可靠的尺子。它告诉我们，自然界中本来就藏着许多“时钟”，关键在于人们能否发现它们，并且懂得怎样正确地读取。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "生物死后不再从外界吸收碳，体内的碳十四却仍在衰变，数量越来越少",
        wrong: [
          "活着的生物体内，碳十四所占的比例远远高于大气中的比例",
          "放射性碳测年可以直接测定石器和陶器本身的年代",
          "大气中碳十四的比例在历史上始终不变，所以测年结果没有偏差",
        ],
        ground: "生物一旦死去，就不再从外界吸收碳，体内原有的碳十四却仍在一刻不停地衰变，数量越来越少。",
        reasons: [
          t(
            "The reverse of the text: in the living the share is about the same as in the air.",
            "与原文相反：第二段说活着的生物体内，碳十四的比例“与大气中大致相同”。",
          ),
          t(
            "The reverse of the text: stone and pottery cannot be dated directly, only the organic remains found with them.",
            "与原文相反：第四段说石器、陶器本身“无法直接测定”，只能测定一同出土的有机物。",
          ),
          t(
            "The reverse of the text: the share has varied, and assuming it fixed gives errors.",
            "与原文相反：第四段说这一比例“并非一成不变”，简单假定不变，推算的年代就会有偏差。",
          ),
        ],
        check: t(
          "Check against the rest of paragraph 3: because after death the carbon-14 only falls, measuring what is left and comparing with the living gives the time since death.",
          "用第三段后文再对：正因为死后碳十四只减不增，测出“还剩下多少”，再与活着的生物相比较，才能推算出死去了多久。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "利用树木年轮测出历代大气中碳十四的比例，可以得到校正测年结果的曲线",
        wrong: [
          "碳十四每过五千七百多年，就会全部衰变完",
          "放射性碳测年适用于测定任何年代的生物遗存",
          "有了放射性碳测年，考古学家就不再需要地层和文献等证据",
        ],
        ground: "测出各圈年轮中碳十四的含量，就能知道历史上各个时期大气中碳十四的实际比例。",
        reasons: [
          t(
            "Misreads a term: in each half-life what is left falls by half, not to nothing.",
            "曲解概念：半衰期是剩下的碳十四“减少一半”所用的时间，不是全部衰变完。",
          ),
          t(
            "Widens the scope: it usually serves only for the last fifty thousand years.",
            "扩大范围：第四段说这种方法“一般只适用于测定五万年以内的年代”。",
          ),
          t(
            "The reverse of the text: dates must be checked against layers, styles and records.",
            "与原文相反：第六段说还要结合地层、器物式样、文献记载等证据相互印证。",
          ),
        ],
        check: t(
          "Check against paragraph 5: counting rings gives each ring's year for certain, so they can correct the error made by the changing share in the air.",
          "用第五段再对：年轮“一圈一圈数下去”就能知道每一圈是哪一年长成的，年份确定，所以能拿来校正大气比例波动造成的偏差。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段把碳十四的衰变比作沙漏漏沙，形象地说明了测年的原理",
        wrong: [
          "第一段列举木炭和稻谷，意在说明碳十四只存在于植物之中",
          "第四段运用对比，说明放射性碳测年比其他测年方法都差",
          "第六段举“距今三千年前后一百年”的例子，证明测年结果毫无用处",
        ],
        ground: "好比一个沙漏，沙子漏下的速度是固定的，看看还剩多少沙，就知道已经过去了多久。",
        reasons: [
          t(
            "Misreads the purpose: the finds open the topic; paragraph 2 says animals take in carbon too.",
            "曲解意图：木炭和稻谷是引出话题的例子；第二段还说动物以植物为食，体内同样有碳十四。",
          ),
          t(
            "Invents a comparison: paragraph 4 lists the method's own limits and compares it with no other.",
            "无中生有：第四段只是列出这种方法自身的限度，没有和其他测年方法比较。",
          ),
          t(
            "Misreads: the example shows dates come with a range and must be checked, not that they are useless.",
            "曲解意图：这个例子说明测年结果带有误差范围，要与其他证据相互印证，并不是说毫无用处。",
          ),
        ],
        check: t(
          "Check by the “fixed rule” in paragraph 3: carbon-14 decays at a fixed rate, as the sand runs at a fixed rate, and what is left answers to the sand left.",
          "用第三段的“固定的规律”再对：碳十四衰变的速度固定，正对应沙子漏下的速度固定，剩下的碳十四对应剩下的沙。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先介绍方法的由来，再说明原理，接着指出它的限度和校正的办法，然后提醒使用时要结合其他证据，最后总结",
        wrong: [
          "第四段和第五段是并列关系，分别介绍放射性碳测年的两个优点",
          "文章按时间顺序，介绍了放射性碳测年从提出到被淘汰的过程",
          "最后一段由碳十四谈到沙漏，说明自然界中只有一种“时钟”",
        ],
        ground: "这种方法也有它的限度。",
        reasons: [
          t(
            "Wrong relation: paragraph 4 gives limits and paragraph 5 answers the last of them.",
            "关系判断错：第四段讲的是限度，第五段承接第三个限度讲校正办法，不是两个优点并列。",
          ),
          t(
            "Invents a fact: the method is still in wide use; nothing says it was dropped.",
            "无中生有：原文说这种方法被广泛应用，校正曲线还在不断延伸，没有说被淘汰。",
          ),
          t(
            "Misreads: the last paragraph says nature hides many clocks; the sandglass was in paragraph 3.",
            "曲解内容：末段说自然界中“藏着许多‘时钟’”；沙漏的比喻在第三段。",
          ),
        ],
        check: t(
          "Check by the link of paragraphs 4 and 5: paragraph 4 lists three limits with “first”, “second” and “third”, and paragraph 5 opens “to solve the last problem”.",
          "看第四、五段的衔接：第四段用“首先”“其次”“再次”列出三个限度，第五段开头“为了解决最后一个问题”，正承接第三个限度说校正的办法。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，放射性碳测年有哪些限度？请简要概括。",
        model:
          "①只能用于曾经活过的东西，石器、陶器本身无法直接测定；②到五万年左右碳十四已经太少，难以准确测量，一般只适用于五万年以内；③大气中碳十四的比例历史上有过波动，简单假定不变会使年代出现偏差。",
      },
      {
        ask: "为了让测年结果更加可靠，人们采取了哪些做法？请结合原文简要分析。",
        model:
          "①用树木年轮测出历代大气中碳十四的实际比例，得到校正曲线，又用湖底沉积物、石笋等把曲线延伸到更古老的年代；②给出年代时标明误差范围，而不是精确到某一年；③结合地层先后、器物式样、文献记载等证据相互印证。",
      },
    ],
  },
  {
    title: "一面镜子",
    body: `医生给病人开了一种药，病人服下后，病情有了好转。这是否就能证明那种药有效？乍看起来似乎理所当然，仔细想想却并不一定。病情好转，可能是药物起了作用，也可能是疾病本来就会自行减轻，还可能是病人相信自己得到了治疗，心理上的变化带来了身体上的改善。要弄清楚到底是哪一种原因，就不能只看服药的人，还需要一面“镜子”。

医学上有一个常见的现象：给病人服用一种外观和真药一模一样、却不含任何有效成分的“药片”，比如用淀粉做成的小片，告诉他这是治病的药，不少病人的症状竟然也会有所减轻。这种不含有效成分的东西叫做“安慰剂”，由此产生的改善叫做“安慰剂效应”。安慰剂效应在疼痛、失眠等以主观感受为主的症状上表现得尤其明显。

安慰剂效应的存在，给判断药物是否有效带来了麻烦，也提供了办法。研究者把病情相近的病人随机分成两组，一组服用真正的药物，另一组服用安慰剂，其他条件尽量保持一致。如果两组病人的好转程度差不多，说明所谓的疗效很可能只是安慰剂效应和疾病自然变化的结果；只有服药组的好转明显超过安慰剂组，才能说这种药真的有效。那个服用安慰剂的组，就是用来对照的“镜子”。

为了让这面镜子照得更清楚，研究者还想了许多办法。分组要随机，不能由医生挑选，否则医生可能不自觉地把病情较轻的人分进服药组，使药物显得格外有效。病人不能知道自己服的是真药还是安慰剂，否则他们的期待会影响结果。更进一步，负责观察和记录的医生最好也不知道谁服了什么，因为医生的期待同样可能左右他对病情的判断。病人和医生都不知情的做法，叫做“双盲”。

这些规矩看上去繁琐，背后却是一个朴素的道理：人很容易看到自己想看到的东西。一个满怀希望的病人，会更留意身体好转的迹象；一个对新药寄予厚望的医生，也可能在不知不觉中把模棱两可的变化记作好转。对照、随机、双盲，就是为了尽量排除这些干扰，让事实自己说话。

安慰剂效应的研究也提醒人们，心理状态与身体健康有着密切的关系。医生的耐心解释、温和的态度，能让病人更有信心，这对治疗本身是有益的。但是，这并不意味着可以用安慰剂代替真正的治疗。对于需要药物和手术的疾病，单靠心理作用是远远不够的；如果有人借安慰剂效应夸大某些产品的功效，更是对病人的欺骗。

判断一件事的原因，往往比看到结果难得多。安慰剂告诉我们，在下结论之前，先问一问：如果没有这个因素，结果会不会也一样？学会这样追问，不仅对医学研究有用，对于我们看待生活中的各种说法，也同样有用。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "安慰剂效应在疼痛、失眠等以主观感受为主的症状上表现得尤其明显",
        wrong: [
          "病人服药以后病情好转，就足以证明这种药物是有效的",
          "安慰剂含有少量有效成分，所以能使病人的症状有所减轻",
          "只要服药组的病人有所好转，就能说明这种药真的有效",
        ],
        ground: "安慰剂效应在疼痛、失眠等以主观感受为主的症状上表现得尤其明显。",
        reasons: [
          t(
            "The reverse of the text: paragraph 1 says improvement may come from the illness easing or from belief.",
            "与原文相反：第一段说好转也可能是疾病自行减轻或心理作用带来的，“并不一定”能证明药有效。",
          ),
          t("The reverse of the text: a placebo contains no active ingredient at all.", "与原文相反：安慰剂“不含任何有效成分”。"),
          t(
            "Drops a condition: the drug group must improve clearly more than the placebo group.",
            "漏掉条件：第三段说只有服药组的好转“明显超过安慰剂组”，才能说药真的有效。",
          ),
        ],
        check: t(
          "Check by where the effect comes from: a placebo has nothing active, so the change comes from belief, and pain and sleeplessness are felt symptoms most open to belief.",
          "用安慰剂效应的来由再对：安慰剂不含有效成分，改善来自病人相信自己得到了治疗，而疼痛、失眠主要靠主观感受，最容易受这种信念影响。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "分组若由医生挑选，医生可能不自觉地把病情较轻的人分进服药组，使药物显得格外有效",
        wrong: [
          "“双盲”是指病人和他的家属都不知道病人服用的是什么",
          "作者认为，医生的态度和解释对治疗没有任何作用",
          "既然有安慰剂效应，需要手术的疾病也可以用安慰剂治疗",
        ],
        ground: "分组要随机，不能由医生挑选，否则医生可能不自觉地把病情较轻的人分进服药组，使药物显得格外有效。",
        reasons: [
          t(
            "Mixes up who is blind: it is the patient and the doctor, not the family.",
            "张冠李戴：“双盲”是指病人和负责观察记录的医生都不知情，与家属无关。",
          ),
          t(
            "The reverse of the text: a patient and kindly manner helps the treatment itself.",
            "与原文相反：第六段说医生的耐心解释、温和态度“对治疗本身是有益的”。",
          ),
          t(
            "The reverse of the text: for such illness the mind alone is far from enough.",
            "与原文相反：第六段说对于需要药物和手术的疾病，“单靠心理作用是远远不够的”。",
          ),
        ],
        check: t(
          "Check against paragraph 5: people see what they wish to see, so a hopeful doctor may lean even in choosing groups; chance removes that.",
          "用第五段再对：作者说“人很容易看到自己想看到的东西”，对新药寄予厚望的医生连分组也可能不自觉地偏向，随机正是为了排除这种干扰。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第一段从“病情好转能否证明药有效”的疑问入手，列出几种可能的原因，引出对照的必要",
        wrong: [
          "第二段运用比喻论证，把安慰剂比作淀粉，说明二者成分相同",
          "第四段列举随机、双盲等做法，意在说明医学研究过于繁琐",
          "第六段运用对比论证，说明心理作用比药物和手术更加重要",
        ],
        ground: "要弄清楚到底是哪一种原因，就不能只看服药的人，还需要一面“镜子”。",
        reasons: [
          t(
            "Wrong method: starch is an example of what a placebo may be made of, not a figure.",
            "论证方法说错：淀粉是举例说明安慰剂可以用什么做成，不是比喻。",
          ),
          t(
            "Misreads the purpose: the rules make the mirror clearer; paragraph 5 says they only look fussy.",
            "曲解意图：这些做法是“为了让这面镜子照得更清楚”，第五段说它们只是“看上去繁琐”。",
          ),
          t(
            "The reverse of the text: the mind alone is far from enough where drugs or surgery are needed.",
            "与原文相反：第六段说需要药物和手术时，单靠心理作用“远远不够”。",
          ),
        ],
        check: t(
          "Check against the end of paragraph 3: the writer names the placebo group as the mirror, answering the need raised in paragraph 1.",
          "用第三段末句再对：作者点明“那个服用安慰剂的组，就是用来对照的‘镜子’”，回应了第一段提出的需要。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由一个疑问引出话题，介绍安慰剂效应，说明对照及随机、双盲的做法，揭示背后的道理，再谈它的启示与界限，最后推及生活",
        wrong: [
          "第三段和第四段是转折关系，第四段否定了第三段介绍的分组方法",
          "第五段与前文关系不大，转而讨论病人的心理问题",
          "文章最后一段得出结论：生活中的各种说法都不可相信",
        ],
        ground: "学会这样追问，不仅对医学研究有用，对于我们看待生活中的各种说法，也同样有用。",
        reasons: [
          t(
            "Wrong relation: paragraph 4 refines the comparison of paragraph 3; it rejects nothing.",
            "关系判断错：第四段是在第三段的对照基础上进一步完善，并没有否定分组方法。",
          ),
          t(
            "Misreads: paragraph 5 gives the reason behind the rules, for doctors as much as patients.",
            "曲解内容：第五段揭示这些规矩背后的道理，既说病人也说医生，并非与前文关系不大。",
          ),
          t(
            "Goes too far: the writer asks us to question before concluding, not to believe nothing.",
            "说得过头：末段主张下结论前先追问，并不是说各种说法都不可相信。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 4 and 5: “to make the mirror clearer” carries on from the control group, and “the rules look fussy, but behind them” turns from method to reason.",
          "看第四、五段的开头：“为了让这面镜子照得更清楚”承接上文的对照组，“这些规矩看上去繁琐，背后却是”由做法转入道理，层层深入。",
        ),
      },
    ],
    answers: [
      {
        ask: "为了判断一种药物是否真的有效，研究者采取了哪些做法？请根据原文简要概括。",
        model:
          "①设立对照：把病情相近的病人分成两组，一组服真药，一组服安慰剂，其他条件尽量一致；②随机分组，不由医生挑选；③病人不知道自己服的是什么；④负责观察记录的医生也不知情，即双盲；⑤服药组好转明显超过安慰剂组，才认为药物有效。",
      },
      {
        ask: "作者认为应当怎样看待安慰剂效应？请结合原文简要分析。",
        model:
          "①承认它：安慰剂效应说明心理状态与身体健康关系密切，医生耐心温和的态度对治疗有益。②不夸大它：需要药物和手术的疾病单靠心理作用远远不够，不能用安慰剂代替治疗，借它夸大产品功效更是欺骗。③从中得到启示：下结论前先追问没有这个因素结果是否一样。",
      },
    ],
  },
  {
    title: "站在他身边的人",
    body: `二十世纪五十年代，美国心理学家阿希做过一个简单的实验。他请几个人围坐在一起，给他们看两张卡片：一张上画着一条线段，另一张上画着三条长短不同的线段，要大家说出三条线段中哪一条和第一张卡片上的一样长。这个问题非常容易，单独回答时，几乎没有人会答错。

可是，实验里藏着一个秘密：围坐的人中，只有一个是真正的被试，其余的人都是事先安排好的助手。在某些轮次里，助手们一个接一个，故意说出同一个明显错误的答案。轮到真正的被试时，他面临一个难题：是相信自己的眼睛，还是跟着大家说？结果，在这些轮次中，被试有相当一部分回答跟着多数人错了；在全部被试中，大约四分之三的人至少有一次随大流。

这就是心理学上所说的“从众”。人们为什么会从众？一个原因是，在拿不准的时候，别人的意见是一种有用的信息。到了陌生的城市，看见一家饭馆门口排着长队，我们会猜想它的饭菜不错；遇到紧急情况，看见大家朝一个方向跑，跟着跑往往是明智的。另一个原因是，人们希望被群体接纳，不愿意显得与众不同。在阿希的实验中，事后有些被试说，他们其实看出了答案不对，只是不想和大家唱反调。

从众并不总是坏事。一个社会要正常运转，需要人们在许多事情上遵守共同的规则和习惯，比如排队、遵守交通规则。在缺乏专门知识的问题上，参考多数人的经验，也常常能少走弯路。但是，从众也可能让人放弃自己的判断。当多数人错了的时候，盲目跟随就会让错误越滚越大。历史上，许多荒唐的风潮、对少数人不公正的对待，背后都有从众心理在推波助澜。

值得注意的是，阿希在后来的实验中还发现了另一个现象：只要群体中有一个人说出了正确的答案，哪怕只有一个，真正的被试跟着多数人犯错的情况就会大大减少。一个同伴的存在，让被试有了坚持自己判断的勇气。这说明，打破从众的力量，有时并不需要很大，一个敢于说出不同意见的人，就可能改变整个局面。

由此看来，面对多数人的意见，既不必一概排斥，也不能一味盲从。重要的是分清：这件事我是否有能力作出自己的判断？多数人的意见是基于事实，还是仅仅因为大家都这么说？在有把握的地方，要有坚持的勇气；在别人坚持正确意见的时候，也不妨做那个站在他身边的人。

一个健康的群体，不是人人意见一致的群体，而是能够容纳不同声音、让人敢于说真话的群体。在这样的群体里，少数人的一句真话不会被淹没，多数人也能因此少犯一些错误。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "在阿希的实验中，大约四分之三的被试至少有一次跟着多数人答错",
        wrong: [
          "阿希实验中的问题很难，即使单独回答，也常常有人答错",
          "实验中围坐的人都是真正的被试，他们彼此互不相识",
          "事后所有被试都说，他们真心认为多数人的答案是对的",
        ],
        ground: "在全部被试中，大约四分之三的人至少有一次随大流。",
        reasons: [
          t(
            "The reverse of the text: the question was very easy and almost no one erred alone.",
            "与原文相反：第一段说这个问题“非常容易”，单独回答时“几乎没有人会答错”。",
          ),
          t(
            "The reverse of the text: only one was a real subject; the rest were helpers.",
            "与原文相反：围坐的人中“只有一个是真正的被试”，其余都是事先安排好的助手。",
          ),
          t(
            "Widens the scope and reverses: some said they saw the answer was wrong but would not go against the group.",
            "扩大范围又与原文相反：第三段说“有些被试”事后说他们其实看出了答案不对，只是不想唱反调。",
          ),
        ],
        check: t(
          "Check against what comes before in paragraph 2: the subject must trust his eyes or follow, and the helpers give a plainly wrong answer, so to follow is to err.",
          "用第二段前文再对：被试面临的是“相信自己的眼睛，还是跟着大家说”，而助手们说的是“明显错误的答案”，所以随大流就是跟着答错。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "只要群体中有一个人说出正确答案，被试跟着多数人犯错的情况就会大大减少",
        wrong: [
          "作者认为从众总是坏事，应当一概排斥多数人的意见",
          "看见饭馆门口排长队就猜想饭菜不错，是一种不理智的从众",
          "打破从众需要很大的力量，一个人的不同意见无济于事",
        ],
        ground: "只要群体中有一个人说出了正确的答案，哪怕只有一个，真正的被试跟着多数人犯错的情况就会大大减少。",
        reasons: [
          t(
            "The reverse of the text: conformity is “not always bad”, and the writer would not reject the majority outright.",
            "与原文相反：第四段说“从众并不总是坏事”，第六段说“既不必一概排斥”。",
          ),
          t(
            "Misreads the example: the queue is given as useful information when one is unsure.",
            "曲解例子：排长队的饭馆是用来说明拿不准时别人的意见是“有用的信息”，并非不理智。",
          ),
          t(
            "The reverse of the text: the force needed is sometimes small; one dissenter may change everything.",
            "与原文相反：第五段说打破从众的力量“有时并不需要很大”，一个人就可能改变整个局面。",
          ),
        ],
        check: t(
          "Check against the rest of paragraph 5: one companion gave the subject courage to keep his own judgment, so it was the one right answer that changed things.",
          "用第五段后文再对：作者说“一个同伴的存在，让被试有了坚持自己判断的勇气”，可见改变局面的正是那一个说对答案的人。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段用饭馆排队和紧急时跟着跑的例子，说明拿不准时别人的意见是有用的信息",
        wrong: [
          "第一段详细介绍实验的设计，意在说明阿希的实验存在严重缺陷",
          "第四段运用类比论证，把排队和遵守交通规则类比为荒唐的风潮",
          "第五段列举大量数据，证明一个同伴总能让被试不再犯错",
        ],
        ground: "一个原因是，在拿不准的时候，别人的意见是一种有用的信息。",
        reasons: [
          t(
            "Invents a judgment: the design is told to set up the finding; no flaw is mentioned.",
            "无中生有：第一段介绍实验设计是为了引出后面的发现，文中没有说实验有缺陷。",
          ),
          t(
            "Misreads: queuing and traffic rules are examples of useful conformity, set against the fads.",
            "曲解内容：排队、遵守交通规则是从众有益的例子，与“荒唐的风潮”是正反两面，不是类比。",
          ),
          t(
            "Goes too far: there are no figures, and the text says errors fall greatly, not that they end.",
            "说得过头：第五段没有列举数据，说的是犯错的情况“大大减少”，不是“不再犯错”。",
          ),
        ],
        check: t(
          "Check by what the two examples share: in a strange city and in an emergency one cannot judge for oneself, so following others is often wise.",
          "用两个例子的共同点再对：在陌生城市不知哪家好、遇到紧急情况来不及判断，都是拿不准的时候，所以参考别人的选择往往明智。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章先介绍阿希的实验，再分析从众的原因，辩证看待它的利弊，接着写打破从众的发现，最后提出对待多数意见的态度",
        wrong: [
          "文章开篇提出“健康的群体能容纳不同声音”的论点，然后逐层证明",
          "第四段和第五段是因果关系，从众的坏处导致阿希做了后来的实验",
          "文章最后得出结论：人应当永远坚持自己的意见，不听别人的",
        ],
        ground: "由此看来，面对多数人的意见，既不必一概排斥，也不能一味盲从。",
        reasons: [
          t(
            "Wrong place: that sentence closes the passage; the opening tells of the experiment.",
            "位置说错：这句话在文章结尾；开篇介绍的是阿希的实验。",
          ),
          t(
            "Invents a cause: paragraph 5 adds a further finding, with no cause given for the later work.",
            "无中生有：第五段用“值得注意的是”补充另一个发现，文中没有说后来的实验是因此而做的。",
          ),
          t(
            "Goes too far: the writer asks for courage where one is sure, and for neither rejecting nor following blindly.",
            "说得过头：作者主张“在有把握的地方”坚持，对多数意见既不排斥也不盲从，不是永远不听别人的。",
          ),
        ],
        check: t(
          "Check by “conformity is not always bad” and “but” in paragraph 4: first the good, then the harm, and only in paragraph 6 does “it follows” give the attitude.",
          "看第四段的“从众并不总是坏事”和“但是”：先说益处，再说害处，正反兼顾，到第六段“由此看来”才得出态度。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，人们为什么会从众？请简要概括。",
        model:
          "①在拿不准的时候，别人的意见是一种有用的信息，比如在陌生城市看见排长队的饭馆，紧急时跟着大家跑；②人们希望被群体接纳，不愿意显得与众不同，阿希实验中有些被试看出答案不对，却不想和大家唱反调。",
      },
      {
        ask: "文章说“不妨做那个站在他身边的人”，请结合阿希的实验简要分析。",
        model:
          "阿希后来发现，群体中只要有一个人说出正确答案，被试跟着多数人犯错的情况就会大大减少，因为同伴让他有了坚持判断的勇气。所以当别人坚持正确意见时，我们站到他身边，哪怕只是一个人，也能帮他抵住多数人的压力，改变整个局面。",
      },
    ],
  },
  {
    title: "像海绵一样的城市",
    body: `每逢暴雨，一些城市的街道就变成了“河道”，汽车泡在水里，地下通道被淹，人们戏称为“看海”。按理说，城市修建了大量排水管道，为什么还会出现这样的情况？问题的根子，往往不在雨下得太大，而在城市对待雨水的方式。

在自然状态下，落到地面的雨水，有相当一部分会渗入土壤，被植物吸收，或者慢慢补充到地下水中；还有一部分蓄积在洼地、池塘和湿地里，再缓缓流走。真正在地面上迅速流走的，只是其中的一小部分。城市建起来以后，情况就变了：屋顶、道路、广场大多被不透水的材料覆盖，雨水渗不下去，只能在地面上汇集起来，涌向排水管道。管道的排水能力是按一定的标准设计的，一旦雨量超出了这个能力，积水就不可避免。

过去，人们解决积水的思路，主要是“快排”：把管道修得更粗，把河道挖得更深更直，让雨水尽快排出城市。这种做法在一定程度上是有效的，但也有它的局限。管道不可能无限加粗，改造的成本很高；雨水被迅速排走，城市地下水却得不到补充，到了干旱的季节，又面临缺水的问题。更何况，雨水裹挟着路面的污物一起排进河里，还会污染水体。

于是，一种新的思路逐渐受到重视：让城市像海绵一样，下雨时能够吸水、蓄水、渗水、净水，需要时再把蓄存的水“释放”出来加以利用。具体做法多种多样。用透水的砖铺设人行道和停车场，让雨水能渗到地下；在屋顶种植花草，截留一部分雨水；把路边的绿地修得比路面略低一些，形成“下凹式绿地”，让路面的雨水先流进绿地；在公园里修建雨水花园和湿地，既能蓄水，又能利用植物和土壤净化雨水。这些设施分散在城市各处，每一处蓄下的水也许不多，合起来却相当可观。

不过，海绵城市并不是要取代排水管道。遇到特大暴雨，单靠渗和蓄是不够的，仍然需要管道和河道把多余的水排出去。海绵设施和排水管道相互配合，前者负责消化中小雨量、减缓雨水汇集的速度，后者负责应对超出前者能力的部分，城市应对暴雨的能力才会全面提高。此外，海绵设施建成以后，还需要长期维护。透水砖的缝隙会被泥沙堵塞，绿地里的植物需要养护，如果建而不管，“海绵”很快就会失去吸水的本领。

从“快排”到“海绵”，变化的不只是技术，更是观念。过去，人们把雨水当作需要尽快赶走的麻烦；现在，人们开始把雨水看作一种可以利用的资源，尝试与自然的水循环和谐相处。城市不是自然的对立面，好的城市建设，应当尽量尊重自然原本的规律。`,
    understanding: [
      {
        ask: "下列关于原文内容的理解和分析，正确的一项是",
        right: "城市地面大多被不透水的材料覆盖，雨水渗不下去，只能汇集起来涌向排水管道",
        wrong: [
          "在自然状态下，落到地面的雨水大部分会在地面上迅速流走",
          "城市积水的根本原因，是近年来的雨下得越来越大",
          "“快排”的做法完全无效，应当彻底放弃",
        ],
        ground: "屋顶、道路、广场大多被不透水的材料覆盖，雨水渗不下去，只能在地面上汇集起来，涌向排水管道。",
        reasons: [
          t(
            "The reverse of the text: only a small part runs off quickly in nature.",
            "与原文相反：第二段说自然状态下迅速流走的“只是其中的一小部分”。",
          ),
          t(
            "The reverse of the text: the root lies not in heavy rain but in how the city treats rain.",
            "与原文相反：第一段说问题的根子“往往不在雨下得太大”，而在城市对待雨水的方式。",
          ),
          t(
            "The reverse of the text: draining fast works to a degree, and paragraph 5 still needs pipes.",
            "与原文相反：第三段说“快排”“在一定程度上是有效的”，第五段还说仍然需要管道排水。",
          ),
        ],
        check: t(
          "Check by the contrast in paragraph 2: in nature only a small part runs off fast; once the city is built “things change”, and what changes is that rain cannot sink in.",
          "用第二段前后的对比再对：自然状态下迅速流走的只是一小部分，城市建起来以后“情况就变了”，变的正是雨水不能下渗这一点。",
        ),
      },
      {
        ask: "下列对原文内容的理解，正确的一项是",
        right: "下凹式绿地比路面略低，可以让路面的雨水先流进绿地",
        wrong: [
          "建设海绵城市以后，城市就不再需要排水管道了",
          "海绵设施一旦建成，就能长期发挥作用，不需要维护",
          "每一处海绵设施，都能蓄下大量的雨水",
        ],
        ground: "把路边的绿地修得比路面略低一些，形成“下凹式绿地”，让路面的雨水先流进绿地",
        reasons: [
          t(
            "The reverse of the text: the sponge city does not replace drains; great storms still need them.",
            "与原文相反：第五段说海绵城市“并不是要取代排水管道”，特大暴雨仍需管道排水。",
          ),
          t(
            "The reverse of the text: paving clogs and plants need care; left alone the sponge soon fails.",
            "与原文相反：第五段说海绵设施“还需要长期维护”，建而不管很快就会失去吸水的本领。",
          ),
          t(
            "Widens the scope: each holds perhaps little; together they hold much.",
            "扩大范围：第四段说每一处蓄下的水“也许不多”，合起来才相当可观。",
          ),
        ],
        check: t(
          "Check against the start of paragraph 4: the sponge city takes in, holds and lets rain sink; a sunken green keeps the rain first instead of sending it to the drains.",
          "用第四段开头再对：海绵城市要让雨水能吸、能蓄、能渗，下凹式绿地让雨水先流进绿地，就是先把雨水留住，而不是直接涌进管道。",
        ),
      },
    ],
    analysis: [
      {
        ask: "下列对原文论证的相关分析，正确的一项是",
        right: "第三段先肯定“快排”在一定程度上有效，再从成本、缺水、污染等方面指出它的局限",
        wrong: [
          "第一段用“看海”的说法，说明城市暴雨后的景色十分美丽",
          "第四段把城市比作海绵，意在说明城市应当建在湿地上",
          "第五段运用对比论证，说明排水管道比海绵设施更加重要",
        ],
        ground: "这种做法在一定程度上是有效的，但也有它的局限。",
        reasons: [
          t(
            "Misreads the tone: “watching the sea” is a wry name for flooded streets.",
            "曲解语意：“看海”是人们对街道被淹的戏称，带有无奈和调侃，并不是说景色美丽。",
          ),
          t(
            "Misreads the figure: the sponge stands for taking in and holding water, not for where to build.",
            "曲解比喻：“海绵”比喻城市能吸水、蓄水、渗水、净水，与城市建在哪里无关。",
          ),
          t(
            "Invents a ranking: paragraph 5 says the two work together, each with its own task.",
            "无中生有：第五段说二者“相互配合”、各有分工，没有比较哪个更重要。",
          ),
        ],
        check: t(
          "Check by the layers of paragraph 3: pipes cannot grow without end, groundwater goes unfed, rivers are fouled; all three fall under “limits”.",
          "用第三段的层次再对：“管道不可能无限加粗”说成本，“地下水却得不到补充”说缺水，“还会污染水体”说污染，三点都落在“局限”上。",
        ),
      },
      {
        ask: "下列对文章思路的分析，正确的一项是",
        right: "文章由暴雨积水的现象发问，分析原因，评价“快排”的局限，介绍海绵城市的做法，再作补充说明，最后谈观念的转变",
        wrong: [
          "第四段和第五段是转折关系，第五段否定了海绵城市的做法",
          "文章开篇提出“城市不是自然的对立面”的观点，然后逐段论证",
          "文章按空间顺序，从屋顶写到道路，再写到公园",
        ],
        ground: "从“快排”到“海绵”，变化的不只是技术，更是观念。",
        reasons: [
          t(
            "Misreads: “however” adds that drains are still needed and upkeep matters; it denies nothing.",
            "曲解内容：第五段的“不过”补充说明仍需管道、还要维护，并没有否定海绵城市。",
          ),
          t(
            "Wrong place: that view closes the passage; the opening asks why streets still flood.",
            "位置说错：这一观点在文章结尾；开篇提出的是城市为什么还会积水的问题。",
          ),
          t(
            "Wrong order: roofs, roads and parks are only listed in paragraph 4; the whole follows the logic of a problem and its answer.",
            "顺序说错：屋顶、道路、公园只是第四段列举的做法；全文按提出问题、分析问题、解决问题的逻辑展开。",
          ),
        ],
        check: t(
          "Check by the openings of paragraphs 3 to 5: “in the past”, “so a new way”, “however, it is not to replace drains”; old to new, then a limit, before the close.",
          "看第三至五段的开头：“过去，人们解决积水的思路”“于是，一种新的思路”“不过，海绵城市并不是要取代排水管道”，由旧到新，再作限定，最后才归结到观念。",
        ),
      },
    ],
    answers: [
      {
        ask: "根据原文，“快排”的做法有哪些局限？请简要概括。",
        model:
          "①管道不可能无限加粗，改造的成本很高；②雨水被迅速排走，地下水得不到补充，干旱季节又会缺水；③雨水裹挟路面污物排进河里，会污染水体；④雨量一旦超出管道的设计能力，积水仍然不可避免。",
      },
      {
        ask: "作者为什么说从“快排”到“海绵”，“变化的不只是技术，更是观念”？请结合全文简要分析。",
        model:
          "技术上，城市由修粗管道、挖深河道，改为用透水砖、屋顶花草、下凹式绿地、雨水花园等让雨水渗下、蓄住、净化。观念上，过去把雨水当作要尽快赶走的麻烦，现在把它看作可以利用的资源，尝试与自然的水循环和谐相处，尊重自然原本的规律。",
      },
    ],
  },
];
