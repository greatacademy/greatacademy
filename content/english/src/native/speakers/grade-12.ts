// Grades 11 and 12, SL.11-12.3: evaluate a speaker's point of view, reasoning, and use of evidence and rhetoric,
// assessing the stance, premises, links among ideas, word choice, points of emphasis, and tone used. Taught once, in
// grade 12, as SL.9-10.3 is in grade 10. Six speeches by adults, each heard and not seen.

import type { SpeakerSpec } from "./kit.ts";

/** speakerGrade12 is the speaker topic of grades 11 and 12, taught in grade 12. */
export const speakerGrade12: SpeakerSpec = {
  id: "evaluating-a-speakers-stance-and-rhetoric",
  title: ["Evaluating a Speaker's Stance and Rhetoric", "评估讲话人的立场与修辞"],
  summary: [
    "Listen to a speech without the text, name the stance and the premises it rests on, test the links between its ideas, and judge what its word choice, emphasis and tone are doing.",
    "不看原文听一篇演讲，说出它的立场和所依靠的前提，检验观点之间的衔接，并判断它的用词、强调和语气在起什么作用。",
  ],
  intro: [
    "By now you can tell a claim from its evidence. A speech that matters asks more of a listener. Every speaker stands somewhere, and the **stance**, where they stand and what they stand to gain, shapes what they say. Every argument rests on **premises**, some said and some left for you to supply. Every step from one idea to the next is a **link** that may or may not hold. And around all of it is **rhetoric**: the words a speaker picks, what they say three times and what they mention once, the **tone** that tells you how to feel. Heard once, rhetoric works on you before you can weigh it. This topic trains you to weigh it as it goes by.",
    "到现在，你已经能把主张和证据分开了。一篇有分量的演讲对听者要求更高。每个讲话人都站在某个位置上，**立场**，即他们站在哪里、能从中得到什么，决定了他们说什么。每个论证都依靠一些**前提**，有的说出来，有的留给你自己补上。从一个观点到下一个观点的每一步，都是一个**衔接**，它可能站得住，也可能站不住。包裹着这一切的是**修辞**：讲话人挑选的词，说了三遍的和只提一次的，以及告诉你该有什么感受的**语气**。只听一遍，修辞会在你来得及掂量之前就起作用。本课训练你在演讲进行时就掂量它。",
  ],
  prerequisites: ["tone-and-register-at-work", "unstated-assumptions"],
  anchor: "tone-and-register-at-work",
  steps: [
    {
      id: "stance-premises-and-links-heard",
      title: ["Stance, Premises and Links", "立场、前提与衔接"],
      explanation: [
        "Start with the **stance**: who is speaking, for whom, and what they want. A fishing association arguing against a marine reserve speaks for people whose income depends on the answer; that does not make them wrong, but it tells you which costs they will weigh heavily. Then find the **premises**. Some are stated; the one that matters most is often unstated, such as *fish stocks will recover on their own*. Ask what must be true for the conclusion to follow. Last, test each **link**: *the reserve will close forty percent of our grounds, so our town will die* jumps from one fact to a large conclusion unless the speaker shows the step between them.\n\n> **Watch out.** An unstated premise is not hidden by accident. The premise a speaker leaves out is often the one least likely to survive being said aloud.",
        "先看**立场**：谁在讲、替谁讲、想要什么。一个反对设立海洋保护区的渔业协会，代表的是收入取决于这个结果的人；这并不说明他们错了，但能告诉你他们会格外看重哪些代价。然后找**前提**。有的前提说出来了；最要紧的那个却常常没说，比如*鱼群自己会恢复*。问一问：结论要成立，什么必须为真？最后检验每个**衔接**：*保护区会关闭我们百分之四十的渔场，所以我们的镇子会垮掉*，从一个事实一下跳到了一个很大的结论，除非讲话人说明了中间那一步。\n\n> **注意。** 没说出来的前提并不是碰巧漏掉的。讲话人略过的前提，往往正是最经不起大声说出来的那一个。",
      ],
      ask: ["Which unstated premise does the speaker's argument depend on?", "讲话人的论证依靠的是哪个没有说出来的前提？"],
    },
    {
      id: "word-choice-emphasis-and-tone-heard",
      title: ["Word Choice, Emphasis and Tone", "用词、强调与语气"],
      explanation: [
        "Rhetoric is the set of choices that make a listener feel the argument before judging it. **Word choice**: calling a reserve *locking up the ocean* rather than *protecting a breeding ground* takes a side before any evidence is heard. **Emphasis**: what a speaker repeats, opens with, or spends the longest on is what they want you to remember, and what they mention once, quickly, is often what they would rather you forgot. **Tone**: warm, grave, mocking or urgent, it tells you how to take the speaker's claims, and a shift in tone usually marks the point the speaker cares most about. For each choice, ask **what it makes you feel** and **whether the evidence earns that feeling**.\n\n> **Watch out.** Strong rhetoric is not a flaw in itself; great speeches use it. The flaw is rhetoric that does work the evidence cannot do.",
        "修辞是一组选择，让听者在作出判断之前，先对论证有了感受。**用词**：把保护区叫作*把海洋锁起来*，而不是*保护繁殖地*，在任何证据出现之前就已经选了边。**强调**：讲话人反复说的、开头说的、花时间最长的，是他们想让你记住的；只匆匆提一次的，往往是他们希望你忘掉的。**语气**：温和、庄重、嘲讽还是急切，它告诉你该怎样看待讲话人的主张；语气的转变通常标出讲话人最在意的地方。对每个选择都问：**它让我有什么感受**，**证据配得上这种感受吗**。\n\n> **注意。** 有力的修辞本身不是缺点，伟大的演讲都会用它。缺点在于修辞做了证据做不到的事。",
      ],
      ask: ["What is the speaker's word choice doing?", "讲话人的用词在起什么作用？"],
    },
  ],
  talks: [
    {
      who: ["the speech of a fishing association's president at a public hearing", "渔业协会会长在公开听证会上的演讲"],
      text: `I have fished these waters for thirty-one years, as my father did before me, and I speak tonight for the four hundred families of the Harbor Fishermen's Association.

The state proposes to lock up forty percent of our fishing grounds in a marine reserve. Forty percent. That is not a reserve. That is a fence around our livelihoods.

We are told the cod are in decline. Our catches were low two years running, it is true. But the sea has its cycles. My father saw lean years in the seventies, and the fish came back.

Close forty percent of our grounds, and you close forty percent of our boats. Close our boats, and you close the shops, the school and the church that depend on them. This town will not survive it.

We are not asking for favors. We are asking you to trust the people who know this water best. Vote no on the reserve.`,
      questions: [
        [
          {
            right: "That the fish will come back on their own, as they did before.",
            wrong: [
              [
                "That the speaker has fished these waters for thirty-one years.",
                "This is stated outright, not left for the listener to supply.",
                "这是明说出来的，不需要听者自己补上。",
              ],
              [
                "That catches were low for two years running.",
                "He states this, and concedes it, rather than assuming it.",
                "他明说了这一点，而且承认了它，并不是暗中假定的。",
              ],
            ],
            why: [
              "His case against the reserve only holds if the decline is a passing cycle; he points to one good recovery in the past and never says that this decline will end the same way.",
              "只有当这次减少是暂时的周期，他反对保护区的理由才成立；他只举了过去一次恢复，却从没说明这一次会同样结束。",
            ],
          },
          {
            ask: ["Where does the link between two of his ideas break?", "他的哪两个观点之间的衔接断了？"],
            right: "From closing forty percent of the grounds to the town not surviving.",
            wrong: [
              [
                "From his father's fishing to his own.",
                "That is background about his experience, not a step in the argument.",
                "这是关于他经历的背景，不是论证中的一步。",
              ],
              [
                "From low catches to the state's proposal.",
                "He does not argue that the low catches caused the proposal; he only reports the state's reason.",
                "他并没有论证捕获量低导致了这个提议，只是转述了州政府的理由。",
              ],
            ],
            why: [
              "He chains grounds to boats to shops to the whole town, but never shows that losing some grounds means losing that share of boats, or that boats could not fish the other sixty percent.",
              "他从渔场推到渔船、推到商店、再推到整个镇子，却从没说明失去一部分渔场就等于失去同样比例的渔船，也没说明渔船不能去剩下百分之六十的渔场捕鱼。",
            ],
          },
        ],
        [
          {
            right: "Calling the reserve a fence around livelihoods makes it sound like an attack before any evidence is weighed.",
            wrong: [
              [
                "It gives the exact size of the reserve so listeners can judge it.",
                "He does repeat forty percent, but the phrase about a fence adds feeling, not measurement.",
                "他确实重复了百分之四十，但“篱笆”这个说法添的是情绪，不是数据。",
              ],
              [
                "It shows respect for the scientists who proposed the reserve.",
                "He never mentions the scientists, and the phrase is hostile to the proposal.",
                "他从未提到科学家，而且这个说法对提议充满敌意。",
              ],
            ],
            why: [
              "*Lock up* and *a fence around our livelihoods* cast the state as a jailer, so the listener feels the reserve as a threat before hearing why it was proposed.",
              "*锁起来*和*把我们的生计围起来的篱笆*把州政府说成了看守，让听者还没听到设立保护区的理由，就先把它当成了威胁。",
            ],
          },
          {
            ask: ["What does he emphasize, and what does he pass over quickly?", "他强调了什么，又匆匆带过了什么？"],
            right: "He repeats the forty percent and the town's survival, and mentions the falling catches only once.",
            wrong: [
              [
                "He dwells on the falling catches and mentions the town only once.",
                "It is the other way round; the town's survival is his climax.",
                "恰恰相反；镇子的存亡是他讲话的高潮。",
              ],
              [
                "He gives equal time to the reserve's costs and its benefits.",
                "He never names a single benefit of the reserve.",
                "他一个保护区的好处都没有提到。",
              ],
            ],
            why: [
              "The decline is the reason for the reserve, so he concedes it in one sentence and moves on, while the cost to the town is said again and again.",
              "鱼群减少正是设立保护区的原因，所以他用一句话承认就跳过了，而镇子要付出的代价却一说再说。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a university president's commencement address", "一位大学校长的毕业典礼致辞"],
      text: `Graduates, today you leave with a degree that you earned. But you do not leave owing nothing.

The roads you drove here on, the labs you worked in, the grants that paid many of your tuitions: the public paid for them. You are, every one of you, in debt.

So I ask you to repay it. Spend your first two years in public service. Teach in a school that cannot find teachers. Work in a county clinic. Join a city planning office.

Some of you will say you have loans to pay, offers to accept, families to help. I understand. But a debt is a debt. A society that educates its young and asks nothing back will not educate the next generation.

I know you will answer that call. I have watched you for four years, and I have never been prouder of a class. Go, and pay it forward.`,
      questions: [
        [
          {
            right: "That public service jobs are the right way to repay what the public gave.",
            wrong: [
              [
                "That the public paid for the roads, labs and grants.",
                "She states this outright as her main evidence.",
                "她把这一点当作主要证据明说了出来。",
              ],
              [
                "That some graduates have loans to pay.",
                "She raises this herself, as an objection she answers.",
                "这是她自己提出的反对意见，并作了回应。",
              ],
            ],
            why: [
              "Graduates could repay society through taxes, work in private companies, or service later in life; her call for two years of public jobs right now depends on assuming that only this form counts.",
              "毕业生可以通过纳税、在私营企业工作或日后服务来回报社会；她要求立刻做两年公共服务，前提是只有这一种方式才算数。",
            ],
          },
          {
            ask: ["Which link in her argument is weakest?", "她论证中最薄弱的衔接是哪一个？"],
            right: "From a society asking nothing back to it failing to educate the next generation.",
            wrong: [
              [
                "From the public paying for labs to graduates owing a debt.",
                "This is the premise of her whole speech, and she does support it with examples.",
                "这是整篇致辞的前提，她也举例作了支撑。",
              ],
              [
                "From watching the class for four years to being proud of it.",
                "That is a personal statement, not a step in the argument.",
                "这是个人感受，不是论证中的一步。",
              ],
            ],
            why: [
              "She asserts that schools will fail without this repayment but gives no reason or evidence; graduates who pay taxes already fund the next generation's schools.",
              "她断言没有这种回报，教育就会失败，却没有给出理由或证据；纳税的毕业生已经在为下一代的学校出钱了。",
            ],
          },
        ],
        [
          {
            right: "Calling what graduates received a debt turns a gift into an obligation they must repay.",
            wrong: [
              [
                "It describes the graduates' student loans precisely.",
                "She uses debt for what the public gave, not for the loans, which she treats as an objection.",
                "她用“债”指的是公众给予的东西，不是助学贷款；贷款被她当作反对意见。",
              ],
              [
                "It makes her request sound optional and light.",
                "*A debt is a debt* makes it sound required, not optional.",
                "“债就是债”让它听起来是必须的，而不是可选的。",
              ],
            ],
            why: [
              "Once the public's support is a *debt*, refusing public service sounds like not paying what you owe, which settles the question by naming it.",
              "一旦把公众的支持叫作*债*，不去做公共服务听起来就像欠债不还，命名本身就替问题下了结论。",
            ],
          },
          {
            ask: ["How does her tone shift at the end, and what does that do?", "她的语气在结尾怎样转变，起了什么作用？"],
            right: "It turns warm and proud, so that refusing her call would feel like letting her down.",
            wrong: [
              [
                "It turns angry, to warn graduates who refuse.",
                "Her ending is warm praise, not a warning.",
                "她的结尾是温暖的赞扬，不是警告。",
              ],
              [
                "It turns neutral, so that she can list the evidence.",
                "She gives no evidence at the end; she speaks of her pride.",
                "她在结尾没有给出证据，讲的是她的自豪。",
              ],
            ],
            why: [
              "After the stern *a debt is a debt*, *I have never been prouder* recasts the demand as a matter of personal trust, which adds pressure no argument has earned.",
              "在严厉的“债就是债”之后，“我从没这么自豪过”把要求变成了个人信任的问题，加上了论证并未赢得的压力。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a company founder's talk at a business conference", "一位公司创始人在商业会议上的讲话"],
      text: `A year ago, my company moved to a four-day work week. Same pay, one day less. Today I'm here to tell you that every company in this room should do the same.

The results were extraordinary. Output per employee rose eleven percent. Sick days fell by a third. Not one person quit all year.

People told me it couldn't work. They said customers would leave, that deadlines would slip. They were wrong. Our customers barely noticed.

Yes, we are a team of forty people who write software, and we can work from anywhere. But the lesson is universal: rested people do better work.

The five-day week is a habit from the factory age. It's time to let it go. Make the change, and watch your people thrive.`,
      questions: [
        [
          {
            right: "That what worked for forty software workers will work for every kind of company.",
            wrong: [
              [
                "That output per employee rose eleven percent.",
                "She states this result outright; it is evidence, not an assumption.",
                "这个结果她是明说的；它是证据，不是假设。",
              ],
              [
                "That customers barely noticed the change.",
                "She says this directly, as an answer to her critics.",
                "她直接说了这一点，作为对批评者的回答。",
              ],
            ],
            why: [
              "Her evidence comes from one small software firm, yet she tells every company to change; that only follows if hospitals, factories and shops would respond the same way.",
              "她的证据来自一家小软件公司，却要求每家公司都改变；只有医院、工厂和商店也会有同样的反应，这个结论才推得出来。",
            ],
          },
          {
            ask: ["What is the speaker's stance, and why does it matter?", "讲话人的立场是什么，为什么值得注意？"],
            right: "She leads a company that made the change, so she has reason to present its results in the best light.",
            wrong: [
              [
                "She is a researcher who studied many companies, so her view is neutral.",
                "She speaks only of her own company, as its founder.",
                "她只讲了自己的公司，以创始人的身份。",
              ],
              [
                "She is a critic of the four-day week who changed her mind.",
                "She chose the four-day week herself and has argued for it from the start.",
                "四天工作制是她自己选的，她一开始就在为它辩护。",
              ],
            ],
            why: [
              "A founder who made a bold change is invested in its success; her figures may be true, but they come from the person with most to lose if they were not.",
              "一个做出大胆改变的创始人，与这个改变的成败利害相关；她的数字也许是真的，但出自最输不起的人之口。",
            ],
          },
        ],
        [
          {
            ask: ["What does she emphasize, and what does she pass over quickly?", "她强调了什么，又匆匆带过了什么？"],
            right: "She dwells on the striking results and mentions in one sentence that her firm is small and remote.",
            wrong: [
              [
                "She dwells on the size of her firm and barely mentions the results.",
                "It is the other way round; the results fill most of the talk.",
                "恰恰相反；结果占了讲话的大部分。",
              ],
              [
                "She gives equal weight to the results and to the limits of her evidence.",
                "The limits get one sentence that begins *Yes*, and she moves straight on.",
                "局限只有一句以“是的”开头的话，她随即就跳过了。",
              ],
            ],
            why: [
              "The one fact that most limits her conclusion, a forty-person team that can work anywhere, is conceded briefly and then waved away as if it changed nothing.",
              "最能限制她结论的那个事实，一个四十人、可以在任何地方工作的团队，被简短地承认后就一笔带过，好像什么都没改变。",
            ],
          },
          {
            right: "Calling the five-day week a habit from the factory age makes it sound outdated rather than chosen for reasons.",
            wrong: [
              [
                "It gives the history of the five-day week as evidence.",
                "She offers no history, only a label that makes the old way sound old.",
                "她没有给出历史，只贴了一个让旧做法显得过时的标签。",
              ],
              [
                "It praises factory workers for their hard work.",
                "The phrase looks down on the five-day week; it does not praise anyone.",
                "这个说法是在贬低五天工作制，并没有赞扬任何人。",
              ],
            ],
            why: [
              "*A habit from the factory age* casts the old schedule as unthinking and dated, so changing it feels like progress before any reason for keeping it is heard.",
              "*工厂时代的习惯*把旧的作息说成了不假思索、早已过时的东西，于是在听到任何保留它的理由之前，改变就已经让人觉得是进步。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a museum director's lecture on returning artifacts", "一位博物馆馆长关于归还文物的讲座"],
      text: `Thank you all for coming. There have been calls, lately, for our museum to return the bronze figures in our West Gallery to the country where they were made, more than a century ago.

I understand the feeling behind those calls. But let me be clear about our role. We are not owners. We are stewards.

These figures are kept at a steady temperature and humidity, watched by trained conservators, and seen by nearly a million visitors a year. Objects like these are fragile. Moved and handled, they crack.

Sending them away would put them at risk. And it would deprive the world of the chance to see them side by side with works from every other culture, which is what a great museum is for.

We will keep caring for them, as we have for a hundred years, for everyone.`,
      questions: [
        [
          {
            right: "That the figures would not be cared for as well in the country they came from.",
            wrong: [
              [
                "That nearly a million people visit the museum each year.",
                "She states this number openly as evidence.",
                "她把这个数字当作证据公开说了出来。",
              ],
              ["That objects like these can crack when moved.", "She states this risk directly.", "她直接说出了这个风险。"],
            ],
            why: [
              "Her case rests on the risk of moving them and on her museum's care, but it only holds if the other country could not provide the same climate, conservators and visitors, which she never says or shows.",
              "她的理由依靠搬运的风险和本馆的保护，但只有对方国家提供不了同样的环境、修复师和观众，这个理由才成立；她从没说过，也没证明过。",
            ],
          },
          {
            ask: ["What is the director's stance, and what does it leave out?", "馆长的立场是什么，略过了什么？"],
            right: "She speaks for the museum that holds the figures, and she never addresses how they were taken.",
            wrong: [
              [
                "She speaks for the country of origin and leaves out the museum's view.",
                "She argues for keeping the figures, which is the museum's side.",
                "她主张留下这些铜像，这是博物馆一方的立场。",
              ],
              [
                "She is a neutral expert and leaves out nothing important.",
                "She leads the museum whose collection is in question, so she is not neutral.",
                "她领导的正是收藏受到质疑的博物馆，所以并不中立。",
              ],
            ],
            why: [
              "The calls for return are about how the figures left their country a century ago; by speaking only of care and visitors, she answers a question no one asked.",
              "要求归还针对的是一个世纪前这些铜像是怎样离开本国的；她只谈保护和观众，回答的是一个没人提出的问题。",
            ],
          },
        ],
        [
          {
            right: "Calling the museum a steward rather than an owner makes keeping the figures sound like a duty instead of a claim.",
            wrong: [
              [
                "It admits that the museum has no right to the figures.",
                "She uses the word to justify keeping them, not to give them up.",
                "她用这个词是为了说明应该留下它们，不是放弃它们。",
              ],
              [
                "It describes the museum's legal title to the figures.",
                "*Steward* avoids the question of title altogether.",
                "“看护人”这个词恰恰回避了所有权问题。",
              ],
            ],
            why: [
              "A steward looks after something for others, so the word makes possession sound selfless and turns away the question of who should own them.",
              "看护人是替别人照管东西的人，这个词让占有听起来无私，也把“谁应该拥有它们”的问题挡了回去。",
            ],
          },
          {
            ask: ["What is the effect of her calm, gracious tone?", "她平静、温和的语气起了什么作用？"],
            right: "It makes the museum sound reasonable and the calls for return sound like mere feeling.",
            wrong: [
              [
                "It shows that she agrees with the calls for return.",
                "She is polite to the critics, but she argues against them.",
                "她对批评者很客气，但她是在反驳他们。",
              ],
              [
                "It makes the speech sound urgent and alarmed.",
                "Her tone is measured throughout; nothing in it sounds alarmed.",
                "她的语气始终很克制，没有任何惊慌。",
              ],
            ],
            why: [
              "*I understand the feeling* treats the other side as emotion and her own as calm judgment, a contrast the tone creates without any evidence.",
              "*我理解这种感情*把对方当作情绪，把自己当作冷静的判断；这种对比是语气造成的，没有任何证据。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a state senator's floor speech on widening a highway", "一位州参议员在议会就拓宽高速公路发表的演讲"],
      text: `Mr. President, every morning, forty thousand people in my district sit on Route 9, going nowhere. Parents miss dinner. Nurses are late for their shifts. Trucks burn fuel standing still.

This bill adds two lanes in each direction between Millbrook and the capital. Two more lanes, and the gridlock nightmare is over.

Some of my colleagues have read studies claiming that new lanes simply fill with new cars. I've read them too. But I didn't come here to represent studies. I came here to represent people stuck in traffic.

The people of my district want to get home. They want their freedom back. That's what this bill gives them.

I urge every member to vote yes.`,
      questions: [
        [
          {
            right: "That more lanes will mean less traffic and not just more cars.",
            wrong: [
              [
                "That forty thousand people use Route 9 every morning.",
                "He states this number outright to show the scale of the problem.",
                "他明说了这个数字，用来说明问题有多大。",
              ],
              [
                "That the bill adds two lanes in each direction.",
                "This is the content of the bill, which he states plainly.",
                "这是议案的内容，他说得很清楚。",
              ],
            ],
            why: [
              "His promise that the gridlock is over depends on new lanes staying clear, the very point the studies he dismisses call into question.",
              "他承诺拥堵会结束，前提是新车道能一直保持畅通，而这正是被他打发掉的那些研究所质疑的。",
            ],
          },
          {
            ask: ["How does he answer the evidence against his bill?", "他怎样回应反对他议案的证据？"],
            right: "He sets studies against people, as if the evidence were not about the same drivers.",
            wrong: [
              [
                "He shows that the studies were badly done.",
                "He says nothing about how the studies were done.",
                "他对这些研究是怎样做的只字未提。",
              ],
              ["He offers newer studies that find the opposite.", "He offers no studies at all.", "他一项研究都没有拿出来。"],
            ],
            why: [
              "The studies are about what happens to drivers like his; *I didn't come here to represent studies* dodges them by changing the subject rather than answering them.",
              "这些研究讲的正是像他选民那样的司机会遇到什么；“我不是来代表研究的”是通过转移话题来回避，而不是回答。",
            ],
          },
        ],
        [
          {
            right: "Calling traffic a gridlock nightmare and wider roads freedom turns a planning question into a moral one.",
            wrong: [
              [
                "It measures how long each commute takes.",
                "He gives no commute times; the words carry feeling, not measurement.",
                "他没有给出通勤时间；这些词带的是情绪，不是测量。",
              ],
              [
                "It admits that the bill may not work.",
                "The words do the opposite, promising that the problem will end.",
                "这些词恰恰相反，是在保证问题会结束。",
              ],
            ],
            why: [
              "*Nightmare* and *freedom* make a vote against the lanes sound like a vote against people's liberty, before anyone asks whether the lanes would work.",
              "*噩梦*和*自由*让投票反对拓宽听起来像是投票反对人们的自由，而这时还没有人问过拓宽到底有没有用。",
            ],
          },
          {
            ask: ["Why does he open with parents, nurses and trucks?", "他为什么用父母、护士和卡车开场？"],
            right: "To make the listener feel the cost of traffic before hearing any argument about the solution.",
            wrong: [
              [
                "To give evidence that wider roads reduce traffic.",
                "These scenes show the problem; they say nothing about whether the solution works.",
                "这些场景说明的是问题；它们对解决办法是否有效什么也没说。",
              ],
              [
                "To show that he has studied the research on highways.",
                "He brushes the research aside later; these are scenes, not research.",
                "他后来把研究一笔带过；这些是场景，不是研究。",
              ],
            ],
            why: [
              "Opening with sympathetic people puts emphasis on the problem, which no one disputes, so that the disputed step, that lanes will fix it, rides on that sympathy.",
              "用让人同情的人开场，把重点放在没人争议的问题上，让有争议的那一步，即拓宽就能解决问题，搭上了这份同情。",
            ],
          },
        ],
      ],
    },
    {
      who: ["a county librarian's statement to the budget committee", "一位县图书馆馆长对预算委员会的陈述"],
      text: `Chair Wallace, members of the committee. The proposed budget cuts the library's evening hours, closing every branch at five o'clock instead of eight.

I won't pretend the numbers are easy. The county must cut six percent, and we have been asked to take our share. I respect that.

But I want you to know who uses the library after five. Our sign-in records show that two thirds of evening visitors are adults who work during the day, and students. Last year, more than three hundred people used our evening computers to apply for jobs.

A library open only while people are at work is a library for people who don't need one.

I'm asking you to find these savings somewhere else, and to keep our doors open until eight.`,
      questions: [
        [
          {
            right: "That the evening hours matter more than whatever else the six percent would come from.",
            wrong: [
              ["That the county must cut six percent of its budget.", "She states and accepts this openly.", "她公开说明并接受了这一点。"],
              [
                "That three hundred people used the evening computers to apply for jobs.",
                "This is a figure from her records, stated as evidence.",
                "这是她记录里的数字，作为证据说了出来。",
              ],
            ],
            why: [
              "She asks the committee to cut elsewhere, which only makes sense if the evening hours are worth more than the services that would be cut instead, something she assumes but does not compare.",
              "她请委员会从别处削减，这只有在晚间开放比被换掉的那些服务更有价值时才说得通；她假定了这一点，却没有比较。",
            ],
          },
          {
            ask: ["How does her stance shape the way she argues?", "她的立场怎样影响了她的论证方式？"],
            right: "She runs the library, so she concedes the county's need before arguing for her own share.",
            wrong: [
              [
                "She is a taxpayer who wants the whole budget cut.",
                "She argues against one cut; she does not ask for more cuts.",
                "她反对的是其中一项削减，并没有要求削减更多。",
              ],
              [
                "She is a neutral auditor reporting on the budget.",
                "She speaks for the library and asks for its hours to be kept.",
                "她代表图书馆发言，要求保留开放时间。",
              ],
            ],
            why: [
              "As the head of a department facing cuts, she has an interest in the outcome; granting that the cuts are needed lets her sound fair before she defends her own budget.",
              "作为面临削减的部门负责人，她与结果利害相关；先承认削减有必要，能让她在维护自己的预算之前显得公允。",
            ],
          },
        ],
        [
          {
            ask: ["What makes her closing line effective?", "她结尾那句话为什么有力？"],
            right: "Its reversal makes cutting the hours sound like it defeats the library's purpose.",
            wrong: [
              [
                "It gives a new statistic about evening visitors.",
                "The line has no number in it; its force is in its wording.",
                "这句话里没有数字；它的力量在于措辞。",
              ],
              [
                "It threatens the committee with protests.",
                "Nothing in the line is a threat; it is a turn of phrase.",
                "这句话里没有任何威胁，只是一种巧妙的说法。",
              ],
            ],
            why: [
              "*A library for people who don't need one* turns the cut back on itself, so the listener remembers the point after the figures are forgotten; her records give it weight.",
              "*给不需要图书馆的人开的图书馆*让削减自相矛盾，听者忘了数字也会记住这一点；她的记录让这句话有分量。",
            ],
          },
          {
            right: "Its measured, respectful tone makes her request sound reasonable rather than defensive.",
            wrong: [
              [
                "Its angry tone shows how badly the cuts will hurt.",
                "She stays calm throughout; she even says she respects the need for cuts.",
                "她自始至终都很平静，甚至说她尊重削减的必要。",
              ],
              [
                "Its joking tone makes the committee relax.",
                "She makes no jokes; the tone is serious and polite.",
                "她没有开玩笑；语气严肃而礼貌。",
              ],
            ],
            why: [
              "By granting the committee's problem and keeping her voice even, she presents herself as a partner in the budget, which makes her one request easier to grant; here the tone fits evidence she actually gives.",
              "她承认委员会的难处、语调平稳，把自己摆成预算上的合作者，让她唯一的请求更容易被接受；在这里，语气与她实际给出的证据相称。",
            ],
          },
        ],
      ],
    },
  ],
};
