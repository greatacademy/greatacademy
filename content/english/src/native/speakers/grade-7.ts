// Grade 7, SL.7.3: delineate a speaker's argument and specific claims, evaluating the soundness of the reasoning and
// the relevance and sufficiency of the evidence. Six talks, each heard and not seen; each has an overall argument, three
// specific claims and support of uneven strength.

import type { SpeakerSpec } from "./kit.ts";

/** speakerGrade7 is the speaker topic of grade 7. */
export const speakerGrade7: SpeakerSpec = {
  id: "delineating-a-speakers-argument",
  title: ["Delineating a Speaker's Argument", "理清讲话人的论证"],
  summary: [
    "Listen to an argument without the text, separate the overall argument from its specific claims, and judge how well each claim is supported.",
    "不看原文听一段论证，把总的论点和各个具体主张分开，并判断每个主张的支撑有多牢靠。",
  ],
  intro: [
    "A talk that argues for something is built in layers. At the top is the **argument**, what the speaker wants you to accept or do: *the library should open on Saturdays*. Under it are **specific claims**, the reasons it rests on: *students need a quiet place to study*, *it would cost little*. Under each claim is **evidence**. When you only hear a talk, the layers run together. This topic trains you to pull them apart as you listen, and then to ask of each claim whether its evidence is **relevant**, whether there is **enough** of it, and whether the reasoning from one to the other is **sound**.",
    "一段为某件事辩护的讲话是分层搭起来的。最上面是**论点**，即讲话人要你接受或去做的事：*图书馆应该周六开放*。论点下面是**具体主张**，即论点所依靠的理由：*学生需要安静的学习场所*、*这花不了多少钱*。每个主张下面是**证据**。只靠耳朵听，这几层很容易混在一起。本课训练你边听边把它们拆开，再对每个主张问：证据**相关**吗、**够**吗、从证据到主张的推理**站得住**吗。",
  ],
  prerequisites: ["relevant-and-sufficient-evidence"],
  anchor: "relevant-and-sufficient-evidence",
  steps: [
    {
      id: "the-argument-and-its-claims-heard",
      title: ["The Argument and Its Specific Claims", "论点与具体主张"],
      explanation: [
        "To delineate an argument is to trace its outline. Listen first for the **argument**: it is usually said near the start and again at the end, and it names an action or a position, *the school should start a composting program*. Then listen for the **specific claims**: each answers *why?* about the argument, *the cafeteria throws away a lot of food*, *compost would help the garden*. Last, match each piece of **evidence** to the claim it supports: *ninety kilograms of scraps in one week* supports the claim about waste, not the one about the garden.\n\n> **Watch out.** A specific claim can sound like the whole point because the speaker spends the longest on it. The argument is the one sentence every claim is there to support.",
        "理清一个论证，就是描出它的轮廓。先听**论点**：它通常在开头说一次、结尾再说一次，说的是一个行动或一个立场，比如*学校应该开展堆肥项目*。再听**具体主张**：每个主张都回答“为什么？”，比如*食堂扔掉了很多食物*、*堆肥对菜园有好处*。最后把每条**证据**对到它所支撑的主张上：*一周九十公斤的剩菜*支撑的是关于浪费的主张，而不是关于菜园的主张。\n\n> **注意。** 讲话人在某个具体主张上花的时间最长，它就可能听起来像整段讲话的重点。论点是那一句话：其他每个主张都是为了支撑它。",
      ],
      ask: ["What is the speaker's overall argument?", "讲话人总的论点是什么？"],
    },
    {
      id: "judging-the-support-for-each-claim",
      title: ["Judging the Support for Each Claim", "判断每个主张的支撑"],
      explanation: [
        "Once the claims are apart, judge each on its own. Evidence is **relevant** when it bears on that claim, and **sufficient** when there is enough of it, gathered widely enough, to carry the claim. The reasoning is **sound** when the claim follows from the evidence. A talk is rarely all strong or all weak: one claim may rest on records from two hundred students, the next on what one cousin said, a third on a feeling that is taken as proof. Ask of each claim **where its support comes from** and **how far it reaches**.\n\n> **Watch out.** A strong claim does not lend its strength to the weak one beside it. Judge each claim by its own evidence, even when the speaker runs them together.",
        "把主张分开以后，逐个判断。证据和这个主张有关，就是**相关**的；证据数量够、来源够广，足以撑起这个主张，就是**充分**的。主张确实能从证据推出来，推理就**站得住**。一段讲话很少全强或全弱：一个主张可能靠两百个学生的记录，下一个只靠一个表亲的话，第三个则把一种感觉当成了证明。对每个主张都问：**支撑来自哪里**，**能说明到什么程度**。\n\n> **注意。** 一个有力的主张不会把力量借给旁边那个薄弱的主张。即使讲话人把它们连在一起说，也要按每个主张自己的证据来判断。",
      ],
      ask: ["Which of the speaker's claims is least well supported?", "讲话人的哪个主张支撑最弱？"],
    },
  ],
  talks: [
    {
      who: ["Ava's talk to the student council", "艾娃在学生会上的讲话"],
      text: `Hi, everyone. I'm Ava, and I'm asking the council to keep our school library open on Saturday mornings.

First, a lot of us need a quiet place to study on weekends. I surveyed two hundred students in the seventh and eighth grades, and sixty-four percent said they have no quiet place to work at home.

Second, Saturday hours would get students reading more. My cousin's town opened its library on Saturdays, and she says she reads way more now.

Third, it would cost the school very little. Twelve students from the high school have already signed up to staff the desk as volunteer hours, and the librarian has agreed to train them.

So please, vote to open the library on Saturday mornings.`,
      questions: [
        [
          {
            right: "The school library should open on Saturday mornings.",
            wrong: [
              [
                "Many students have no quiet place to study at home.",
                "This is one of Ava's specific claims, a reason given for opening the library.",
                "这是艾娃的一个具体主张，是支持开放图书馆的一个理由。",
              ],
              [
                "High school volunteers will staff the library desk.",
                "This is evidence for her claim about cost, not the point of the talk.",
                "这是关于花费那个主张的证据，不是整段讲话的重点。",
              ],
            ],
            why: [
              "Ava opens and closes with it, and each of her three claims is a reason to do it.",
              "艾娃开头和结尾都说了这一句，她的三个主张都是做这件事的理由。",
            ],
          },
          {
            ask: ["Which claim does the survey of two hundred students support?", "两百名学生的调查支撑的是哪个主张？"],
            right: "Students need a quiet place to study on weekends.",
            wrong: [
              [
                "Saturday hours would cost the school very little.",
                "The volunteers support that claim; the survey says nothing about cost.",
                "支撑这个主张的是志愿者；调查和花费无关。",
              ],
              [
                "Saturday hours would get students reading more.",
                "The survey asked about places to study, not about how much students read.",
                "调查问的是学习的地方，不是学生读多少书。",
              ],
            ],
            why: [
              "The survey found that sixty-four percent have no quiet place to work at home, which is exactly the need the claim names.",
              "调查发现百分之六十四的学生在家没有安静的地方学习，这正是这个主张所说的需要。",
            ],
          },
        ],
        [
          {
            right: "That Saturday hours would get students reading more.",
            wrong: [
              [
                "That students need a quiet place to study on weekends.",
                "This rests on a survey of two hundred students, the strongest support in the talk.",
                "这个主张有两百名学生的调查作支撑，是讲话里最有力的支撑。",
              ],
              [
                "That Saturday hours would cost very little.",
                "Twelve volunteers have signed up and the librarian will train them, which bears directly on cost.",
                "十二名志愿者已经报名、图书管理员也同意培训他们，这和花费直接相关。",
              ],
            ],
            why: [
              "It rests on one cousin in another town saying she reads more, which is a single example and a feeling, not a count.",
              "它只靠另一个镇上一个表亲说自己读得更多了，这是一个例子、一种感觉，而不是统计。",
            ],
          },
          {
            ask: ["Which added evidence would best support Ava's claim about reading?", "补充哪条证据最能支撑艾娃关于阅读的主张？"],
            right: "Book loans at schools before and after they opened on Saturdays.",
            wrong: [
              [
                "A second survey asking students where they study at home.",
                "That would support the claim about a quiet place, which is already well supported.",
                "这支撑的是安静场所那个主张，而它的支撑已经很充分。",
              ],
              [
                "The names of the twelve high school volunteers.",
                "That bears on staffing and cost, not on how much students read.",
                "这和人手、花费有关，和学生读多少书无关。",
              ],
            ],
            why: [
              "Counts of borrowed books from many schools would show whether Saturday hours really change reading, which one cousin cannot.",
              "许多学校的借书数量能说明周六开放是否真的改变了阅读，这是一个表亲的话做不到的。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Marcus's talk at a school assembly", "马库斯在学校集会上的讲话"],
      text: `Good morning. I'm Marcus from Mr. Chen's science class, and I think our school should start a composting program for cafeteria scraps.

Our cafeteria throws away a lot of food. For one week, our class weighed every tray of scraps after lunch. The total was ninety kilograms, and almost all of it was fruit, vegetables and bread that could be composted.

Compost would also help the school garden. Ms. Ruiz, who runs the garden club, tested our soil last spring. She told us it is low in nutrients, and compost adds exactly what it lacks.

And students would gladly take part. I asked everyone at my lunch table, and every one of them said they would sort their scraps.

Ninety kilograms a week is too much to waste. Let's start composting.`,
      questions: [
        [
          {
            right: "The school should start a composting program for cafeteria scraps.",
            wrong: [
              [
                "The cafeteria throws away a lot of food.",
                "This is a specific claim Marcus makes in support of composting.",
                "这是马库斯为支持堆肥提出的一个具体主张。",
              ],
              [
                "The school garden's soil is low in nutrients.",
                "This is evidence for the claim that compost would help the garden.",
                "这是“堆肥对菜园有好处”这个主张的证据。",
              ],
            ],
            why: [
              "Marcus states it at the start and repeats it at the end; waste, the garden and willing students are all reasons for it.",
              "马库斯开头说了它，结尾又重复了一次；浪费、菜园和愿意参与的学生都是它的理由。",
            ],
          },
          {
            ask: ["Which claim does Ms. Ruiz's soil test support?", "鲁伊斯老师的土壤检测支撑的是哪个主张？"],
            right: "Compost would help the school garden.",
            wrong: [
              [
                "The cafeteria throws away a lot of food.",
                "The week of weighing trays supports that claim, not the soil test.",
                "支撑这个主张的是一周的称重，不是土壤检测。",
              ],
              [
                "Students would gladly take part.",
                "That claim rests on the lunch table, not on anything about soil.",
                "这个主张靠的是同桌的同学，和土壤无关。",
              ],
            ],
            why: [
              "The test found the soil low in nutrients that compost supplies, which is why compost would help the garden.",
              "检测发现土壤缺少养分，而堆肥正好能补上，这就是堆肥对菜园有好处的原因。",
            ],
          },
        ],
        [
          {
            right: "That students would gladly take part.",
            wrong: [
              [
                "That the cafeteria throws away a lot of food.",
                "A full week of weighing every tray is careful, relevant evidence for this.",
                "整整一周称量每一盘剩菜，是支撑这个主张的细致而相关的证据。",
              ],
              [
                "That compost would help the school garden.",
                "A soil test by the garden teacher bears directly on this claim.",
                "菜园老师的土壤检测和这个主张直接相关。",
              ],
            ],
            why: [
              "He asked only the friends at his own lunch table, a handful of people who may think as he does, so the sample is too small and too narrow for the whole school.",
              "他只问了自己那一桌的朋友，人数很少，想法可能和他一样，这个样本太小、太窄，代表不了全校。",
            ],
          },
          {
            ask: [
              "What is the problem with Marcus's evidence that students would take part?",
              "马库斯关于“学生愿意参与”的证据有什么问题？",
            ],
            right: "He asked only his lunch table, which is too few people and not a fair mix of the school.",
            wrong: [
              [
                "It is about soil, not about students.",
                "That describes the soil test; the evidence for this claim is the lunch table.",
                "这说的是土壤检测；这个主张的证据是同桌的同学。",
              ],
              [
                "It was gathered over only one week.",
                "The week of weighing scraps belongs to the claim about waste.",
                "一周的称重属于关于浪费的那个主张。",
              ],
            ],
            why: [
              "A handful of friends cannot speak for hundreds of students; a survey of every grade would be needed.",
              "几个朋友代表不了几百名学生；需要对每个年级都做调查才行。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Lena's speech to the town council", "莉娜在镇议会上的演讲"],
      text: `Good evening, council members. My name is Lena, and I'm a seventh grader at Westfield Middle School. I'm here to ask you to paint a crosswalk and put up a crossing light at the corner of Elm Street and Fifth Avenue.

That corner is dangerous. The town's own records show seven accidents there in the last two years, more than at any other corner within a mile of our school.

Many students cross there. Last Tuesday, I stood on the corner from seven thirty to eight and counted one hundred and forty students crossing on their way to school.

And a crosswalk would fix the problem. When the town painted a crosswalk on Main Street last year, my mom said she felt much safer walking there.

Please make Elm and Fifth safe before someone gets hurt.`,
      questions: [
        [
          {
            right: "The town should put a crosswalk and a crossing light at Elm and Fifth.",
            wrong: [
              [
                "The corner of Elm and Fifth is dangerous.",
                "This is a specific claim, one reason for the crosswalk.",
                "这是一个具体主张，是修人行横道的一个理由。",
              ],
              [
                "One hundred and forty students cross there each morning.",
                "This is evidence for the claim that many students cross there.",
                "这是“很多学生从那里过马路”这个主张的证据。",
              ],
            ],
            why: [
              "Lena asks for it at the start and the end, and her three claims about danger, students and results are the reasons.",
              "莉娜开头和结尾都提出了这个请求，她关于危险、学生和效果的三个主张都是理由。",
            ],
          },
          {
            ask: ["Which claim do the town's accident records support?", "镇上的事故记录支撑的是哪个主张？"],
            right: "The corner of Elm and Fifth is dangerous.",
            wrong: [
              [
                "Many students cross at that corner.",
                "Lena's own count of students supports that claim.",
                "支撑这个主张的是莉娜自己数的学生人数。",
              ],
              [
                "A crosswalk would fix the problem.",
                "That claim rests on the Main Street crosswalk, not on the records for this corner.",
                "这个主张靠的是主街的人行横道，不是这个路口的记录。",
              ],
            ],
            why: [
              "Seven accidents in two years, more than any corner near the school, is a measure of danger at that corner.",
              "两年七起事故，比学校附近任何路口都多，这衡量的正是这个路口有多危险。",
            ],
          },
        ],
        [
          {
            right: "That a crosswalk would fix the problem.",
            wrong: [
              [
                "That the corner is dangerous.",
                "This rests on two years of the town's own accident records.",
                "这个主张有镇上两年的事故记录作支撑。",
              ],
              ["That many students cross there.", "Lena counted the students herself, for a full half hour.", "莉娜自己整整数了半个小时。"],
            ],
            why: [
              "Its only support is one person feeling safer on a different street; a feeling is not a count of accidents.",
              "它唯一的支撑是一个人在另一条街上觉得更安全了；感觉不等于事故数量。",
            ],
          },
          {
            ask: [
              "Which added evidence would best support Lena's claim that a crosswalk would fix the problem?",
              "补充哪条证据最能支撑莉娜“人行横道能解决问题”的主张？",
            ],
            right: "Accident counts on Main Street before and after its crosswalk was painted.",
            wrong: [
              [
                "A second morning of counting students at Elm and Fifth.",
                "That would add to the claim about how many cross, which is already supported.",
                "这补充的是过马路人数那个主张，而它已经有支撑了。",
              ],
              [
                "More people saying they feel safer on Main Street.",
                "More feelings would still not show whether accidents fell.",
                "再多的感觉也说明不了事故是否减少。",
              ],
            ],
            why: [
              "Accident records from before and after would show what a crosswalk actually changed, in the same terms as her evidence of danger.",
              "前后的事故记录能说明人行横道实际改变了什么，而且和她证明危险时用的是同一种证据。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Jordan's talk to the principal and teachers", "乔丹对校长和老师们的讲话"],
      text: `Thank you for hearing me. I'm Jordan, and I'm proposing that our school offer a coding elective next year.

Coding is a skill the future needs. The government's labor report projects that jobs in software will grow much faster than the average for all jobs over the next ten years.

Students want this class. Our petition for a coding elective has three hundred and twelve signatures, and there are about six hundred students in the school.

And every student can succeed at it. I taught myself to code in one summer, using free videos, so anyone can.

A coding elective would prepare us for the jobs that are coming. Please add it to next year's schedule.`,
      questions: [
        [
          {
            right: "The school should offer a coding elective next year.",
            wrong: [
              [
                "Jobs in software will grow faster than average.",
                "This is evidence from a labor report, used for the claim that the future needs coding.",
                "这是劳工报告里的证据，用来支撑“未来需要编程”这个主张。",
              ],
              [
                "Every student can succeed at coding.",
                "This is one of Jordan's specific claims, not the action he asks for.",
                "这是乔丹的一个具体主张，不是他要求采取的行动。",
              ],
            ],
            why: [
              "It is the proposal Jordan opens with and asks for at the end; his three claims are reasons for it.",
              "这是乔丹开头提出、结尾再次请求的提议；他的三个主张都是它的理由。",
            ],
          },
          {
            ask: ["Which claim does the petition support?", "请愿书支撑的是哪个主张？"],
            right: "Students want a coding class.",
            wrong: [
              [
                "Every student can succeed at coding.",
                "Signing a petition shows interest, not ability; that claim rests on Jordan's own summer.",
                "在请愿书上签名说明的是兴趣，不是能力；那个主张靠的是乔丹自己的暑假。",
              ],
              [
                "Coding is a skill the future needs.",
                "That claim rests on the labor report, not on the petition.",
                "那个主张靠的是劳工报告，不是请愿书。",
              ],
            ],
            why: [
              "Three hundred and twelve signatures from about six hundred students shows that over half the school wants the class.",
              "约六百名学生中有三百一十二人签名，说明全校一半以上的人想上这门课。",
            ],
          },
        ],
        [
          {
            right: "That every student can succeed at coding.",
            wrong: [
              [
                "That students want a coding class.",
                "More than half the school signed the petition, which is strong, relevant support.",
                "全校一半以上的人签了请愿书，这是有力而相关的支撑。",
              ],
              [
                "That coding is a skill the future needs.",
                "A government labor report is a wide and relevant source for this.",
                "政府的劳工报告是支撑这个主张的广泛而相关的来源。",
              ],
            ],
            why: [
              "It rests on Jordan alone: one student who taught himself says nothing about whether every student can.",
              "它只靠乔丹一个人：一个自学成功的学生说明不了每个学生都能做到。",
            ],
          },
          {
            ask: [
              "What kind of weak reasoning is behind Jordan's claim that every student can succeed?",
              "乔丹“每个学生都能学会”这个主张背后是哪种薄弱的推理？",
            ],
            right: "He takes a single example, himself, as proof of a rule for everyone.",
            wrong: [
              [
                "He asked only people who already agreed with him.",
                "That describes a biased survey; this claim rests on no survey at all.",
                "这说的是有偏差的调查；这个主张根本没有依靠调查。",
              ],
              [
                "His evidence is about jobs, not about students.",
                "That would be true of the labor report, which supports a different claim.",
                "这适用于劳工报告，而它支撑的是另一个主张。",
              ],
            ],
            why: [
              'Going from "I could" to "anyone can" stretches one example into a rule.',
              "从“我能做到”跳到“谁都能做到”，是把一个例子扩大成了规律。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Hana's speech at a parent-teacher meeting", "哈娜在家长教师会上的演讲"],
      text: `Hello, I'm Hana, and I'm in the seventh grade. I'd like the parent-teacher association to raise money to plant shade trees around our playground.

The playground gets dangerously hot. On five June afternoons, I measured the blacktop with a thermometer from science class. It reached fifty-four degrees Celsius in the sun, but only thirty-three degrees under the one tree we have.

The heat is hurting students. The school nurse let me read her log, with names left out. Last year, she treated nineteen students for heat sickness after recess, and every visit was in June or September.

And trees would raise our test scores. I read that schools with more trees have higher test scores than schools with fewer.

Shade trees would keep us safe at recess. Please help us plant them.`,
      questions: [
        [
          {
            right: "The parent-teacher association should raise money to plant shade trees.",
            wrong: [
              [
                "The playground gets dangerously hot.",
                "This is a specific claim, one of Hana's reasons.",
                "这是一个具体主张，是哈娜的理由之一。",
              ],
              [
                "Nineteen students were treated for heat sickness.",
                "This is evidence from the nurse's log for the claim that heat hurts students.",
                "这是护士记录中的证据，支撑“高温伤害学生”这个主张。",
              ],
            ],
            why: [
              "It is the request Hana makes at the start and the end, and her claims about heat, sickness and scores are reasons for it.",
              "这是哈娜开头和结尾提出的请求，她关于高温、生病和成绩的主张都是理由。",
            ],
          },
          {
            ask: ["Which claim does the nurse's log support?", "护士的记录支撑的是哪个主张？"],
            right: "The heat is hurting students.",
            wrong: [
              [
                "Trees would raise test scores.",
                "That claim rests on something Hana read about other schools, not on the nurse's log.",
                "那个主张靠的是哈娜读到的关于别的学校的说法，不是护士的记录。",
              ],
              [
                "The playground gets dangerously hot.",
                "Hana's thermometer readings support that claim; the log shows what the heat does to students.",
                "支撑那个主张的是哈娜的温度测量；记录说明的是高温对学生造成了什么。",
              ],
            ],
            why: [
              "Nineteen visits for heat sickness, all in the hottest months, show students being harmed.",
              "十九次因中暑就诊，而且都在最热的月份，说明学生确实受到了伤害。",
            ],
          },
        ],
        [
          {
            right: "That trees would raise test scores.",
            wrong: [
              [
                "That the playground gets dangerously hot.",
                "Five afternoons of readings in sun and shade bear directly on this.",
                "五个下午在阳光下和树荫下的测量，和这个主张直接相关。",
              ],
              [
                "That the heat is hurting students.",
                "A year of the nurse's records is strong support for this.",
                "护士一整年的记录是这个主张的有力支撑。",
              ],
            ],
            why: [
              "Schools with more trees may differ in many ways, such as money; that they also score higher does not show that the trees caused it.",
              "树多的学校可能在很多方面都不同，比如经费；它们成绩也更高，并不能说明是树带来的。",
            ],
          },
          {
            ask: ["Why is Hana's evidence about test scores weak?", "为什么哈娜关于成绩的证据很薄弱？"],
            right: "Two things found together do not show that one causes the other.",
            wrong: [
              [
                "It comes from only five afternoons.",
                "The five afternoons are her temperature readings, which support a different claim.",
                "五个下午是她的温度测量，支撑的是另一个主张。",
              ],
              [
                "It is about one tree instead of many.",
                "The one tree appears in her temperature readings, not in the evidence about scores.",
                "那一棵树出现在她的温度测量里，不在关于成绩的证据里。",
              ],
            ],
            why: [
              "Schools with more trees might have more money, smaller classes or newer buildings; any of these could explain higher scores.",
              "树多的学校可能经费更多、班级更小或者校舍更新；这些都可能解释成绩更高。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Diego's talk to the cafeteria committee", "迭戈对食堂委员会的讲话"],
      text: `Thanks for letting me speak. I'm Diego, and I'm asking the committee to add a vegetarian main dish to the cafeteria menu every day.

Lots of students would choose it. I asked the members of our school's vegetarian club, and all forty of them said they would buy it every day.

It's better for our health. A large study of adults that followed people for more than ten years found that those who ate more beans and vegetables had lower rates of heart disease.

And it would save money. Ms. Patel, the cafeteria manager, told me that a serving of bean chili costs about half as much to make as a serving of chicken.

A daily vegetarian dish would be healthy, popular and cheap. Please add it to the menu.`,
      questions: [
        [
          {
            right: "The cafeteria should offer a vegetarian main dish every day.",
            wrong: [
              [
                "A vegetarian dish would save money.",
                "This is one of Diego's specific claims, a reason for his request.",
                "这是迭戈的一个具体主张，是他请求的理由之一。",
              ],
              [
                "Bean chili costs half as much as chicken to make.",
                "This is evidence from the manager for the claim about money.",
                "这是食堂经理提供的证据，支撑关于花费的主张。",
              ],
            ],
            why: [
              "Diego asks for it at the start and the end; health, popularity and cost are his reasons.",
              "迭戈开头和结尾都提出了这个请求；健康、受欢迎和省钱是他的理由。",
            ],
          },
          {
            ask: ["Which claim does the study of adults support?", "那项针对成年人的研究支撑的是哪个主张？"],
            right: "A vegetarian dish is better for students' health.",
            wrong: [
              [
                "Lots of students would choose it.",
                "That claim rests on the vegetarian club, not on the study.",
                "那个主张靠的是素食社团，不是这项研究。",
              ],
              [
                "It would save the cafeteria money.",
                "The manager's costs support that claim; the study is about heart disease.",
                "支撑那个主张的是经理说的成本；研究讲的是心脏病。",
              ],
            ],
            why: [
              "The study links eating more beans and vegetables with less heart disease, which is a claim about health.",
              "研究把多吃豆类和蔬菜与较少患心脏病联系起来，这是关于健康的主张。",
            ],
          },
        ],
        [
          {
            right: "That lots of students would choose the dish.",
            wrong: [
              [
                "That it would save the cafeteria money.",
                "The cafeteria manager's own costs bear directly on this.",
                "食堂经理自己的成本数字和这个主张直接相关。",
              ],
              [
                "That it is better for students' health.",
                "A large study over ten years is relevant support, though it studied adults.",
                "一项持续十多年的大型研究是相关的支撑，尽管研究对象是成年人。",
              ],
            ],
            why: [
              "He asked only the vegetarian club, the students most certain to want the dish, so their answer says little about everyone else.",
              "他只问了素食社团，而这些学生最肯定会想要这道菜，所以他们的回答说明不了其他人的想法。",
            ],
          },
          {
            ask: [
              "What is wrong with Diego's evidence that lots of students would choose the dish?",
              "迭戈关于“很多学生会选这道菜”的证据有什么问题？",
            ],
            right: "He asked only students who were sure to say yes.",
            wrong: [
              [
                "It comes from a study of adults, not students.",
                "That is a fair point about the health claim, not about how many would choose it.",
                "这一点适用于健康那个主张，而不是有多少人会选它。",
              ],
              [
                "It is only one person's opinion about costs.",
                "The cost evidence comes from the manager and belongs to a different claim.",
                "成本的证据来自经理，属于另一个主张。",
              ],
            ],
            why: [
              "Forty members of a vegetarian club are a biased sample; a survey of the whole school would show real demand.",
              "素食社团的四十名成员是有偏差的样本；对全校做调查才能看出真正的需求。",
            ],
          },
        ],
      ],
    },
  ],
};
