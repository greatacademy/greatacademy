// Grade 6, SL.6.3: delineate a speaker's argument and specific claims, distinguishing claims that are supported by
// reasons and evidence from claims that are not. Six talks by students, each heard and not seen.

import type { SpeakerSpec } from "./kit.ts";

/** speakerGrade6 is the speaker topic of grade 6. */
export const speakerGrade6: SpeakerSpec = {
  id: "following-a-speakers-argument",
  title: ["Following a Speaker's Argument", "听懂讲话人的论证"],
  summary: [
    "Listen to a talk without the text, find the speaker's claim and the reasons and evidence behind it, and tell a claim that is supported from one that is not.",
    "不看原文听一段讲话，找出讲话人的主张以及背后的理由和证据，分辨哪些说法有支撑、哪些没有。",
  ],
  intro: [
    "When a classmate argues at a meeting, you cannot scroll back up. You have to hold on to the **claim**, what the speaker wants you to believe or do, and catch each **reason** and the **evidence** behind it as it goes past. Some claims come with a fact, a number or an example; others are just said. A good listener hears the difference.",
    "同学在会上发言时，你没法往回翻。你要抓住**主张**，也就是讲话人想让你相信什么、做什么，并在话语经过时接住每个**理由**和它背后的**证据**。有的说法带着事实、数字或例子，有的只是说说而已。会听的人能听出其中的差别。",
  ],
  prerequisites: ["tracing-an-argument"],
  anchor: "tracing-an-argument",
  steps: [
    {
      id: "the-speakers-claim-and-reasons",
      title: ["The Speaker's Claim and Reasons", "讲话人的主张和理由"],
      explanation: [
        "The **claim** is the one idea the whole talk argues for; everything else is there to hold it up. Speakers often say it near the start and again at the end: *Our class should spend its money on a reading corner.* A **reason** answers *why* (*a reading corner gets students reading more*), and **evidence** proves a reason with a fact, a number or an example (*Room 12 checked out twice as many books after building one*). To find the claim, ask what the speaker wants you to believe or do. Words like *first*, *second* and *also* often mark the reasons.\n\n> **Watch out.** A reason or a striking fact can sound like the main point because it is vivid. The claim is the idea the reasons point to, not one of them; and a fact that proves a reason is evidence, not a reason itself.",
        "**主张**是整段讲话要论证的那一个观点，其余内容都是为了撑起它。讲话人常在开头说一次、结尾再说一次：*Our class should spend its money on a reading corner.* **理由**回答“为什么”（*a reading corner gets students reading more*），**证据**用事实、数字或例子证明理由（*Room 12 checked out twice as many books after building one*）。要找主张，就问讲话人想让你相信什么、做什么。*first*、*second*、*also* 这类词常常标出一个个理由。\n\n> **注意。** 一个理由或一个醒目的事实可能因为生动而听起来像重点。主张是各个理由共同指向的那个观点，而不是其中某一个；证明理由的事实是证据，不是理由本身。",
      ],
      ask: ["What is the speaker's main claim?", "讲话人的主要主张是什么？"],
    },
    {
      id: "supported-and-unsupported-claims-heard",
      title: ["Supported and Unsupported Claims", "有支撑和没有支撑的说法"],
      explanation: [
        "A speaker makes more than one claim along the way, and not all of them are backed. A **supported** claim comes with a reason and evidence you could check: *Walking to school is good for us; kids who walk get about twenty more minutes of exercise a day.* An **unsupported** claim is simply said, however sure it sounds: *Everyone knows walking is more fun.* Listen to what follows each claim. A fact, a number, an example or a source means support; moving straight on means none.\n\n> **Watch out.** Saying something loudly or more than once does not support it. Words like *everyone knows* or *obviously* often stand in for evidence that is missing.",
        "讲话人一路上会提出不止一个说法，但并非每个都有支撑。**有支撑**的说法带着可以核实的理由和证据：*Walking to school is good for us; kids who walk get about twenty more minutes of exercise a day.* **没有支撑**的说法只是说出来而已，不管听起来多么肯定：*Everyone knows walking is more fun.* 留意每个说法后面跟着什么：事实、数字、例子或出处，就是有支撑；直接跳到下一句，就是没有。\n\n> **注意。** 大声说、反复说都不等于有支撑。*everyone knows*、*obviously* 这类话，常常是在替缺失的证据打掩护。",
      ],
      ask: [
        "Which claim does the speaker make without giving any reason or evidence for it?",
        "讲话人提出的哪个说法没有给出任何理由或证据？",
      ],
    },
  ],
  talks: [
    {
      who: ["Maya's talk to the student council", "玛雅在学生会上的发言"],
      text: `Hi, I'm Maya, and I'm here to ask for one change: our school should make afternoon recess fifteen minutes longer.

First, longer recess would help us pay attention in class. Last spring, Ms. Ortiz's class tried ten extra minutes outside for a month, and she counted half as many reminders to focus during math.

Second, more time outside means more exercise. Our school nurse told me that doctors want kids to be active for an hour every day, and right now most of us get less than half of that at school.

Some people say we cannot spare the time from lessons. But the morning announcements take twenty minutes, and they could easily be shorter.

Also, recess is the best part of the day for everybody. So please, give us fifteen more minutes.`,
      questions: [
        [
          {
            right: "The school should make afternoon recess fifteen minutes longer.",
            wrong: [
              [
                "Longer recess would help students pay attention in class.",
                "That is one of Maya's reasons. Her claim is the change that all her reasons argue for.",
                "这是玛雅的一个理由。她的主张是所有理由共同支持的那项改变。",
              ],
              [
                "The school cannot spare any time from lessons.",
                "That is what other people say, and Maya answers it. It is the opposite of her claim.",
                "这是别人的说法，玛雅对它作了回应。它和她的主张正好相反。",
              ],
            ],
            why: [
              "Maya says it at the start and asks for it again at the end; her first and second reasons both point to it.",
              "玛雅开头就说了这一点，结尾又再次提出请求；她的第一个和第二个理由都指向它。",
            ],
          },
          {
            ask: ["Which reason does Maya give for her claim?", "玛雅为她的主张给出了哪个理由？"],
            right: "More time outside means more exercise.",
            wrong: [
              [
                "Students need more time to finish their lunch.",
                "Maya never says this. Listen again for the reasons she counts off with first and second.",
                "玛雅没有说过这一点。再听一遍她用 first 和 second 列出的理由。",
              ],
              [
                "Ms. Ortiz counted half as many reminders to focus.",
                "That is evidence: a fact that proves her first reason, not a reason itself.",
                "这是证据：它是证明她第一个理由的事实，而不是理由本身。",
              ],
            ],
            why: [
              "It is her second reason, an answer to why recess should be longer, and she backs it with what doctors recommend.",
              "这是她的第二个理由，回答了课间为什么应该更长，她还用医生的建议来支撑它。",
            ],
          },
        ],
        [
          {
            right: "Recess is the best part of the day for everybody.",
            wrong: [
              [
                "Longer recess would help students pay attention.",
                "Maya backs this one with Ms. Ortiz's count of reminders during math.",
                "玛雅用奥尔蒂斯老师在数学课上统计的提醒次数支撑了这一点。",
              ],
              [
                "More time outside means more exercise.",
                "Maya backs this one with what doctors recommend and how little activity students get now.",
                "玛雅用医生的建议和学生现在活动量有多少支撑了这一点。",
              ],
            ],
            why: [
              "Maya says it near the end and moves straight on: no fact, number or example follows it.",
              "玛雅在快结束时说了这句话就直接往下讲了：后面没有跟任何事实、数字或例子。",
            ],
          },
          {
            ask: [
              "What evidence does Maya give that longer recess helps students pay attention?",
              "玛雅用什么证据说明更长的课间能帮助学生集中注意力？",
            ],
            right: "A class that tried ten extra minutes outside needed half as many reminders to focus.",
            wrong: [
              [
                "Doctors want children to be active for an hour every day.",
                "Maya does say this, but it supports her point about exercise, not about paying attention.",
                "玛雅确实说了这一点，但它支撑的是关于锻炼的理由，不是关于集中注意力的。",
              ],
              [
                "Most students said in a survey that they focus better after recess.",
                "Maya mentions no survey. Listen again for the class that tried the change.",
                "玛雅没有提到任何调查。再听一遍那个试行过这项改变的班级。",
              ],
            ],
            why: [
              "Right after the reason about attention, Maya tells what happened in Ms. Ortiz's class: a fact anyone could check.",
              "玛雅紧接着关于注意力的理由，讲了奥尔蒂斯老师班上发生的事：这是谁都可以核实的事实。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Leo's talk at a school assembly", "利奥在全校集会上的发言"],
      text: `Good morning. I'm Leo from the Green Team, and I believe our cafeteria should start composting its food scraps.

The first reason is that it would cut our trash. Last week the Green Team weighed the cafeteria's garbage, and about a third of it was food: banana peels, crusts and leftover rice.

The second reason is that compost would feed our school garden. Lincoln School, across town, started composting two years ago, and now its garden grows enough lettuce and tomatoes for the salad bar every fall.

I know some of you are worried about the smell. The bins we want have tight lids, and the garden club would empty them twice a week.

Composting is the most important thing any school can do for the planet. Let's start this month.`,
      questions: [
        [
          {
            right: "The cafeteria should start composting its food scraps.",
            wrong: [
              [
                "Compost would feed the school garden.",
                "That is Leo's second reason. His claim is what he wants the school to do.",
                "这是利奥的第二个理由。他的主张是他希望学校去做的事。",
              ],
              [
                "Compost bins would make the cafeteria smell.",
                "That is a worry Leo answers, not what he argues for.",
                "这是利奥回应的一个担忧，不是他要论证的观点。",
              ],
            ],
            why: [
              "Leo says it right after giving his name, and he ends by asking to start this month.",
              "利奥报完名字就说出了这一点，最后又呼吁这个月就开始。",
            ],
          },
          {
            ask: ["Which reason does Leo give for composting?", "利奥为堆肥给出了哪个理由？"],
            right: "It would cut the school's trash.",
            wrong: [
              [
                "It would save the school money on lunches.",
                "Leo never mentions money. His reasons are less trash and food for the garden.",
                "利奥从没提到钱。他的理由是减少垃圾和为菜园提供养料。",
              ],
              [
                "Lincoln School's garden grows lettuce and tomatoes.",
                "That is evidence for his second reason, not a reason of its own.",
                "这是支撑他第二个理由的证据，本身不是一个理由。",
              ],
            ],
            why: [
              "Leo calls it his first reason and backs it with what the Green Team weighed.",
              "利奥说这是他的第一个理由，并用环保小组称重的结果来支撑。",
            ],
          },
        ],
        [
          {
            right: "Composting is the most important thing any school can do for the planet.",
            wrong: [
              [
                "Composting would cut the cafeteria's trash.",
                "Leo backs this with the Green Team's weighing: about a third of the garbage was food.",
                "利奥用环保小组的称重结果支撑了这一点：大约三分之一的垃圾是食物。",
              ],
              [
                "Compost would help the school garden grow food.",
                "Leo backs this with the example of Lincoln School's garden.",
                "利奥用林肯学校菜园的例子支撑了这一点。",
              ],
            ],
            why: [
              "Leo says it at the very end with nothing after it; he compares composting with nothing else a school could do.",
              "利奥在最后才说这句话，后面什么也没跟；他也没有拿堆肥和学校能做的其他事情作比较。",
            ],
          },
          {
            ask: ["What evidence does Leo give that composting would cut the school's trash?", "利奥用什么证据说明堆肥能减少学校的垃圾？"],
            right: "About a third of the cafeteria's garbage, by weight, was food.",
            wrong: [
              [
                "Lincoln School's garden grows enough for its salad bar.",
                "That example backs his reason about the garden, not the one about trash.",
                "这个例子支撑的是关于菜园的理由，不是关于垃圾的。",
              ],
              [
                "The bins have tight lids and would be emptied twice a week.",
                "That answers the worry about smell; it says nothing about how much trash there is.",
                "这是对气味担忧的回应，和垃圾有多少无关。",
              ],
            ],
            why: [
              "Right after his first reason, Leo reports what the Green Team found when it weighed the garbage.",
              "在第一个理由之后，利奥马上报告了环保小组称垃圾时的发现。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Priya's talk to the town library board", "普丽娅在镇图书馆理事会上的发言"],
      text: `Thank you for letting me speak. My name is Priya, and I am asking the board to keep the library open until eight o'clock on weeknights.

Right now the library closes at six, and many students cannot get here before then. I asked the ninety students in my grade, and forty-one said a parent works until six or later, so they have no ride.

The library is also the best place to do homework. The librarian told me that the study tables are full every afternoon until the moment the doors close.

Some people say staying open later would cost too much. But students at the high school need volunteer hours, and many would be glad to help at the desk.

Kids who study at the library get better grades than anyone else. Please give us two more hours.`,
      questions: [
        [
          {
            right: "The library should stay open until eight o'clock on weeknights.",
            wrong: [
              [
                "Many students cannot get to the library before six.",
                "That is a reason Priya gives. Her claim is the change she asks the board for.",
                "这是普丽娅给出的一个理由。她的主张是她请理事会做出的改变。",
              ],
              [
                "Staying open later would cost the library too much.",
                "That is the worry Priya answers, not her claim.",
                "这是普丽娅回应的担忧，不是她的主张。",
              ],
            ],
            why: [
              "Priya states it in her first sentences and asks again for two more hours at the end.",
              "普丽娅在开头几句就说出了这一点，结尾又再次请求多开两个小时。",
            ],
          },
          {
            ask: ["Which reason does Priya give for her claim?", "普丽娅为她的主张给出了哪个理由？"],
            right: "The library is a good place to do homework.",
            wrong: [
              [
                "Forty-one of ninety students said a parent works until six or later.",
                "That is evidence: the number from her survey proves her first reason.",
                "这是证据：她调查得出的数字证明的是她的第一个理由。",
              ],
              [
                "The library needs more books for students.",
                "Priya never says this. Her reasons are about when students can come and what they do there.",
                "普丽娅没有说过这一点。她的理由是关于学生什么时候能来、来了做什么。",
              ],
            ],
            why: [
              "It answers why the library should stay open, and Priya backs it with what the librarian told her.",
              "它回答了图书馆为什么应该开得更晚，普丽娅还用图书管理员告诉她的情况来支撑它。",
            ],
          },
        ],
        [
          {
            right: "Kids who study at the library get better grades than anyone else.",
            wrong: [
              [
                "Many students cannot get to the library before six.",
                "Priya backs this with her survey: forty-one of ninety students have no ride before six.",
                "普丽娅用她的调查支撑了这一点：九十名学生中有四十一人六点前没人接送。",
              ],
              [
                "The study tables are full every afternoon.",
                "Priya backs this with what the librarian told her.",
                "普丽娅用图书管理员告诉她的情况支撑了这一点。",
              ],
            ],
            why: [
              "Priya says it at the end with no grades, study or example behind it.",
              "普丽娅最后说了这句话，背后没有任何成绩、研究或例子。",
            ],
          },
          {
            ask: ["What evidence does Priya give that many students cannot come before six?", "普丽娅用什么证据说明许多学生六点前来不了？"],
            right: "Forty-one of the ninety students in her grade said a parent works until six or later.",
            wrong: [
              [
                "The study tables are full every afternoon until closing.",
                "That backs her point that the library is a good place for homework, not this one.",
                "这支撑的是图书馆适合写作业那一点，不是这一点。",
              ],
              [
                "High school students need volunteer hours.",
                "That answers the worry about cost; it is not about when students can come.",
                "这是对费用担忧的回应，和学生什么时候能来无关。",
              ],
            ],
            why: [
              "Priya asked the students in her grade and reports the number right after the reason.",
              "普丽娅询问了全年级的学生，并在给出理由后马上报出了这个数字。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Sam's talk to his class about the field trip", "萨姆在班上关于春游的发言"],
      text: `Everyone, I want to make the case that our class trip this spring should be to the science museum, not the amusement park.

My first reason is that we would actually learn something. The museum has a hands-on space exhibit right now, and we are studying the solar system in science this month.

My second reason is cost. Museum tickets for students are eight dollars, and amusement park tickets are forty-five. More families could afford the museum.

You might say the amusement park is more fun. But the museum has a flight simulator and a planetarium show, and my cousin's class went last year and talked about it for weeks.

Honestly, nobody remembers an amusement park trip a week later. Vote for the museum!`,
      questions: [
        [
          {
            right: "The class trip should be to the science museum, not the amusement park.",
            wrong: [
              [
                "Museum tickets cost less than amusement park tickets.",
                "That is Sam's second reason. His claim is where the class should go.",
                "这是萨姆的第二个理由。他的主张是全班应该去哪里。",
              ],
              [
                "The amusement park is more fun than the museum.",
                "That is the other side, which Sam answers.",
                "这是对方的观点，萨姆对它作了回应。",
              ],
            ],
            why: [
              "Sam states it first, and both of his reasons are reasons to choose the museum.",
              "萨姆一开口就说出了这一点，他的两个理由都是选择博物馆的理由。",
            ],
          },
          {
            ask: ["Which reason does Sam give for his claim?", "萨姆为他的主张给出了哪个理由？"],
            right: "The class would learn something that fits what it is studying.",
            wrong: [
              [
                "The museum has a flight simulator and a planetarium show.",
                "Sam uses these to answer the point about fun; they are details, not one of his two reasons.",
                "萨姆用这些来回应“好玩”那一点；它们是细节，不是他的两个理由之一。",
              ],
              [
                "The amusement park is too far away.",
                "Sam never talks about distance. Listen again for his first and second reasons.",
                "萨姆从没提到距离。再听一遍他的第一个和第二个理由。",
              ],
            ],
            why: [
              "It is his first reason, backed by the space exhibit that matches the class's unit on the solar system.",
              "这是他的第一个理由，有和班上太阳系单元相吻合的太空展来支撑。",
            ],
          },
        ],
        [
          {
            right: "Nobody remembers an amusement park trip a week later.",
            wrong: [
              [
                "More families could afford the museum.",
                "Sam backs this with the prices: eight dollars against forty-five.",
                "萨姆用价格支撑了这一点：八美元对四十五美元。",
              ],
              [
                "The class would learn something at the museum.",
                "Sam backs this with the space exhibit that matches the science unit.",
                "萨姆用和科学单元相吻合的太空展支撑了这一点。",
              ],
            ],
            why: [
              "Sam says it with *honestly* and moves to his last line; he gives no example of anyone forgetting a trip.",
              "萨姆用 *honestly* 引出这句话就转到了最后一句；他没有举出任何人忘记出游的例子。",
            ],
          },
          {
            ask: ["What evidence does Sam give that the museum costs less?", "萨姆用什么证据说明去博物馆更便宜？"],
            right: "Student tickets are eight dollars at the museum and forty-five at the amusement park.",
            wrong: [
              [
                "His cousin's class talked about the museum for weeks.",
                "That is his answer to the point about fun, not evidence about cost.",
                "这是他对“好玩”那一点的回应，不是关于费用的证据。",
              ],
              [
                "The museum gives classes a free bus.",
                "Sam does not say this. Listen again for the two prices he compares.",
                "萨姆没有这样说。再听一遍他比较的两个价格。",
              ],
            ],
            why: [
              "Sam gives the two prices right after naming cost as his second reason.",
              "萨姆说出第二个理由是费用后，马上给出了两个价格。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Ana's talk to the principal and the parents' group", "安娜在校长和家长会面前的发言"],
      text: `Hello, I'm Ana from Room 9. I'm here because I think our school should put a water refilling station in the main hallway.

A refilling station would cut down on plastic. Our custodian, Mr. Bell, says the recycling bins collect about three hundred plastic bottles every week, and many more end up in the trash.

It would also help students drink more water. Ridge Middle School put one in last year, and its counter showed more than two thousand refills in the first month alone.

The station costs money, I know. But the parents' group raised enough at the fall fair to cover it, with some left over.

Besides, bottled water is always dirtier than tap water. A refilling station is the smart choice.`,
      questions: [
        [
          {
            right: "The school should put a water refilling station in the main hallway.",
            wrong: [
              [
                "The school throws away too many plastic bottles.",
                "That is behind Ana's first reason. Her claim is what she wants the school to do about it.",
                "这是安娜第一个理由背后的事实。她的主张是希望学校为此做什么。",
              ],
              [
                "The parents' group raised money at the fall fair.",
                "That is a detail Ana uses to answer the worry about cost.",
                "这是安娜用来回应费用担忧的一个细节。",
              ],
            ],
            why: [
              "Ana says it in her second sentence and ends by calling it the smart choice.",
              "安娜在第二句话就说出了这一点，最后又称它是明智的选择。",
            ],
          },
          {
            ask: ["Which reason does Ana give for her claim?", "安娜为她的主张给出了哪个理由？"],
            right: "It would help students drink more water.",
            wrong: [
              [
                "Ridge Middle School counted more than two thousand refills.",
                "That is evidence for her second reason, not a reason of its own.",
                "这是支撑她第二个理由的证据，本身不是理由。",
              ],
              [
                "It would make the hallway look nicer.",
                "Ana never says this. Her reasons are about plastic and drinking water.",
                "安娜没有说过这一点。她的理由是关于塑料和喝水的。",
              ],
            ],
            why: [
              "Ana gives it as her second reason with *also*, and backs it with what happened at Ridge Middle School.",
              "安娜用 *also* 引出这个第二个理由，并用里奇中学的情况来支撑它。",
            ],
          },
        ],
        [
          {
            right: "Bottled water is always dirtier than tap water.",
            wrong: [
              [
                "A refilling station would cut down on plastic.",
                "Ana backs this with Mr. Bell's count of bottles in the recycling bins.",
                "安娜用贝尔先生统计的回收箱里的瓶子数量支撑了这一点。",
              ],
              [
                "The parents' group can pay for the station.",
                "Ana backs this with the money raised at the fall fair.",
                "安娜用秋季义卖筹到的钱支撑了这一点。",
              ],
            ],
            why: [
              "Ana says *always* and gives no test, study or source; she goes straight to her last line.",
              "安娜用了 *always*，却没有给出任何检测、研究或出处，接着就说了最后一句。",
            ],
          },
          {
            ask: [
              "What evidence does Ana give that a station would help students drink more water?",
              "安娜用什么证据说明饮水站能让学生多喝水？",
            ],
            right: "Ridge Middle School counted more than two thousand refills in the first month.",
            wrong: [
              [
                "The recycling bins collect about three hundred bottles a week.",
                "That backs her point about plastic, not the one about drinking water.",
                "这支撑的是关于塑料的那一点，不是关于喝水的。",
              ],
              [
                "Students in Room 9 said they are thirsty after gym.",
                "Ana mentions nothing like this. Listen again for the other school she names.",
                "安娜没提过这样的事。再听一遍她提到的另一所学校。",
              ],
            ],
            why: [
              "Ana names Ridge Middle School and the number its counter showed, right after her second reason.",
              "安娜在第二个理由之后，马上说出了里奇中学和那里计数器显示的数字。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Jamal's talk to the after-school committee", "贾马尔在课后活动委员会上的发言"],
      text: `Thanks for listening. I'm Jamal, and I think our school should start a chess club.

Chess helps students think ahead. A study in one city followed students who played chess once a week for a year, and they did better on math puzzles than students who did not play.

A chess club would also bring different grades together. At the library's Saturday club, I play against kids from four different grades, and some of my best friends are older than me.

Some people say no teacher has time to run a club. But Mr. Chen has already offered to stay on Thursdays.

Chess players are the smartest kids in any school. Let's start the club this fall.`,
      questions: [
        [
          {
            right: "The school should start a chess club.",
            wrong: [
              [
                "Chess helps students think ahead.",
                "That is Jamal's first reason. His claim is what he wants the school to start.",
                "这是贾马尔的第一个理由。他的主张是他希望学校开办的东西。",
              ],
              [
                "No teacher has time to run a club.",
                "That is the objection Jamal answers with Mr. Chen's offer.",
                "这是贾马尔用陈老师的提议回应的反对意见。",
              ],
            ],
            why: [
              "Jamal states it first and ends by asking to start the club this fall.",
              "贾马尔一开始就说出了这一点，最后又呼吁今年秋天开办俱乐部。",
            ],
          },
          {
            ask: ["Which reason does Jamal give for his claim?", "贾马尔为他的主张给出了哪个理由？"],
            right: "A chess club would bring different grades together.",
            wrong: [
              [
                "Mr. Chen has offered to stay on Thursdays.",
                "That answers the objection about time; it is not a reason the club is a good idea.",
                "这回应的是关于时间的反对意见，不是说明俱乐部好的理由。",
              ],
              [
                "Chess sets are cheap to buy.",
                "Jamal never mentions cost. Listen again for his two reasons.",
                "贾马尔从没提到费用。再听一遍他的两个理由。",
              ],
            ],
            why: [
              "Jamal gives it with *also* as his second reason and backs it with the library's Saturday club.",
              "贾马尔用 *also* 引出这个第二个理由，并用图书馆周六俱乐部的经历来支撑。",
            ],
          },
        ],
        [
          {
            right: "Chess players are the smartest kids in any school.",
            wrong: [
              [
                "Chess helps students think ahead.",
                "Jamal backs this with the study of students who played chess for a year.",
                "贾马尔用一项对下了一年棋的学生的研究支撑了这一点。",
              ],
              [
                "A chess club would bring different grades together.",
                "Jamal backs this with his own example from the library's club.",
                "贾马尔用自己在图书馆俱乐部的例子支撑了这一点。",
              ],
            ],
            why: [
              "Jamal says it near the end with nothing behind it, about every school at once.",
              "贾马尔在快结束时说了这句话，背后没有任何支撑，而且一下子说到了所有学校。",
            ],
          },
          {
            ask: ["What evidence does Jamal give that chess helps students think ahead?", "贾马尔用什么证据说明下棋能帮助学生提前思考？"],
            right: "Students who played chess weekly for a year did better on math puzzles.",
            wrong: [
              [
                "He plays against kids from four different grades.",
                "That backs his reason about bringing grades together, not this one.",
                "这支撑的是把不同年级聚在一起的理由，不是这一个。",
              ],
              [
                "Famous scientists have all played chess.",
                "Jamal says nothing about scientists. Listen again for the study he describes.",
                "贾马尔没有提到科学家。再听一遍他描述的那项研究。",
              ],
            ],
            why: [
              "Right after his first reason, Jamal describes a study that compared players with students who did not play.",
              "在第一个理由之后，贾马尔马上描述了一项把下棋学生和不下棋学生作比较的研究。",
            ],
          },
        ],
      ],
    },
  ],
};
