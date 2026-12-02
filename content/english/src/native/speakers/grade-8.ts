// Grade 8, SL.8.3: delineate a speaker's argument and specific claims, evaluating the soundness of the reasoning and
// the relevance and sufficiency of the evidence and identifying when irrelevant evidence is introduced. Six talks, each
// heard and not seen, and each with one weakness to find.

import type { SpeakerSpec } from "./kit.ts";

/** speakerGrade8 is the speaker topic of grade 8. */
export const speakerGrade8: SpeakerSpec = {
  id: "evaluating-a-speakers-argument",
  title: ["Evaluating a Speaker's Argument", "评估讲话人的论证"],
  summary: [
    "Listen to an argument without the text, pick out evidence that does not bear on the claim, and judge whether the reasoning is sound and the evidence enough.",
    "不看原文听一段论证，找出与主张无关的证据，判断推理是否站得住、证据是否充分。",
  ],
  intro: [
    "A speaker can sound convincing and still argue badly. Facts can be true and still beside the point; one story can be offered as if it proved a rule; a conclusion can reach far past what the evidence shows. Heard once, at speaking speed, these weak links slip by unless you listen for them. This topic trains you to ask three things of every talk: **is this evidence relevant**, **is there enough of it**, and **does the conclusion follow**?",
    "讲话人可能听起来很有说服力，论证却很糟。事实可能是真的，却跟论点不沾边；一个故事可能被当作规律的证明；结论可能远远超出证据所能说明的范围。讲话只听一遍、语速又快，这些薄弱环节不留心就会溜过去。本课训练你对每段讲话问三个问题：**这条证据相关吗**、**证据够不够**、**结论推得出来吗**？",
  ],
  prerequisites: ["evaluating-an-argument-as-a-whole", "irrelevant-evidence"],
  anchor: "evaluating-an-argument-as-a-whole",
  steps: [
    {
      id: "relevant-and-irrelevant-evidence-heard",
      title: ["Relevant and Irrelevant Evidence", "相关证据与无关证据"],
      explanation: [
        "Evidence is **relevant** when, if it were false, the claim would be weaker. A speaker arguing that *the town should build a skate park* gives relevant evidence in *police calls about teenagers fell by a third in a town that built one*. Evidence is **irrelevant** when it is true, perhaps even interesting, but the claim stands or falls the same without it: *skateboarding was invented in California in the 1950s*. Speakers slip in irrelevant evidence because a fact, any fact, makes a talk sound researched.\n\n> **Watch out.** Irrelevant evidence is often about the same subject as the claim. Ask not whether it is about skateboarding, but whether it shows that **this town** should **build this park**.",
        "如果一条证据是假的，主张就会变弱，这条证据就是**相关**的。主张*镇上应该建滑板公园*的讲话人，给出*某个建了滑板公园的镇，涉及青少年的报警电话减少了三分之一*，就是相关证据。如果一条证据是真的，甚至挺有意思，但有没有它主张都一样站得住或站不住，它就是**无关**的：*滑板是二十世纪五十年代在加利福尼亚发明的*。讲话人爱塞进无关证据，因为随便一个事实都能让讲话听起来像做过研究。\n\n> **注意。** 无关证据常常和主张谈的是同一个话题。不要问它是不是在讲滑板，而要问它能不能说明**这个镇**应该**建这个公园**。",
      ],
      ask: ["Which piece of evidence in the talk does not bear on the speaker's claim?", "讲话中哪条证据和讲话人的主张无关？"],
    },
    {
      id: "sound-reasoning-and-sufficient-evidence",
      title: ["Sound Reasoning and Sufficient Evidence", "推理是否站得住，证据是否充分"],
      explanation: [
        "Relevant evidence can still fall short. Evidence is **sufficient** when there is enough of it, from a wide enough range, to carry the claim: one teacher's class is not enough to show what works in every class. Reasoning is **sound** when the conclusion follows from the evidence. Listen for four common gaps: **one example** standing in for a rule; **cause from timing**, where two things happened together so one is said to cause the other; **a conclusion that outruns the evidence**, where the evidence is about sleep but the claim is about grades; and **a biased sample**, where only people likely to agree were asked.\n\n> **Watch out.** A gap in reasoning does not make the claim false. It means the speaker has not yet shown it; better evidence might.",
        "相关的证据也可能不够。证据**充分**，是指数量够、来源范围够广，足以撑起主张：一位老师一个班的情况，不足以说明对所有班级都有效。推理**站得住**，是指结论确实能从证据推出来。听的时候留意四种常见漏洞：**拿一个例子当规律**；**由时间先后推出因果**，两件事同时发生就说一件导致了另一件；**结论超出证据**，证据讲的是睡眠，主张说的却是成绩；以及**样本有偏差**，只问了可能赞同的人。\n\n> **注意。** 推理有漏洞并不说明主张是错的，只说明讲话人还没有证明它；更好的证据也许能证明。",
      ],
      ask: ["What is the main weakness in the speaker's reasoning?", "讲话人的推理最主要的弱点是什么？"],
    },
  ],
  talks: [
    {
      who: ["Tomás's speech to the school board", "托马斯在学校董事会上的演讲"],
      text: `Members of the board, I'm Tomás, an eighth grader, and I urge you to move the start of our school day from eight o'clock to nine.

Doctors who study teenagers recommend that middle and high schools start no earlier than eight thirty, because our bodies are built to fall asleep later than younger children's.

When Seattle moved its high schools to a later start, researchers found that students slept, on average, about thirty-four minutes more each night.

Our school was built in 1962, and its bell schedule has hardly changed since then.

So the answer is clear. A nine o'clock start would raise every student's grades, end lateness for good, and put a stop to falling asleep in class. Please vote yes.`,
      questions: [
        [
          {
            right: "The school was built in 1962 and its bell schedule has hardly changed.",
            wrong: [
              [
                "Doctors recommend that schools start no earlier than eight thirty.",
                "This bears directly on the claim: it says when a school day should begin.",
                "这条证据和主张直接相关：它说明了学校应该几点开始上课。",
              ],
              [
                "Seattle students slept about thirty-four minutes more after a later start.",
                "This is relevant: it shows what a later start actually changed for students.",
                "这条证据是相关的：它说明推迟上课真的给学生带来了变化。",
              ],
            ],
            why: [
              "The age of the building and of its schedule says nothing about whether a later start helps students; the claim would stand or fall the same without it.",
              "学校建筑和作息表有多老，跟推迟上课对学生有没有好处毫无关系；去掉这条，主张照样成立或不成立。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Tomás's claim?", "哪条证据最直接地支撑了托马斯的主张？"],
            right: "Seattle students slept about thirty-four minutes more after their schools started later.",
            wrong: [
              [
                "The school's bell schedule has hardly changed since 1962.",
                "That a schedule is old does not show a new one would be better.",
                "作息表很老，并不能说明新的会更好。",
              ],
              [
                "A later start would end lateness for good.",
                "That is a claim Tomás makes, not evidence for anything.",
                "这是托马斯提出的说法，不是任何东西的证据。",
              ],
            ],
            why: [
              "It reports what actually happened when schools made the very change Tomás asks for.",
              "它报告的是学校做出托马斯所要求的同样改变后，实际发生了什么。",
            ],
          },
        ],
        [
          {
            right: "His conclusion goes far beyond his evidence, which is only about sleep.",
            wrong: [
              [
                "He relies on a single student's story.",
                "Tomás cites doctors and a city-wide study, not one student.",
                "托马斯引用的是医生的建议和一项全市范围的研究，不是某一个学生。",
              ],
              [
                "He only asked people who already agreed with him.",
                "Tomás reports no survey at all, so there is no sample to be biased.",
                "托马斯根本没有报告调查，也就谈不上样本有偏差。",
              ],
            ],
            why: [
              "His evidence shows that students sleep more, yet he concludes that every grade will rise, lateness will end and no one will sleep in class.",
              "他的证据只说明学生睡得更多了，他却得出结论说每个人成绩都会提高、迟到会彻底消失、没人会在课上睡觉。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Tomás's argument?", "补充哪条证据最能加强托马斯的论证？"],
            right: "Grades and attendance from schools before and after they moved to a later start.",
            wrong: [
              [
                "The year the Seattle high schools were built.",
                "Like the age of his own school, this would not bear on the claim.",
                "就像他自己学校的建校年份一样，这和主张无关。",
              ],
              [
                "More doctors saying that teenagers need sleep.",
                "That repeats what he has shown already; his gap is the step from sleep to grades.",
                "这只是重复他已经说明的内容；他的漏洞在于从睡眠到成绩的那一步。",
              ],
            ],
            why: [
              "It would fill the gap between more sleep and the results he promises.",
              "它能填补从“睡得更多”到他所承诺的那些结果之间的空缺。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Ms. Diaz's talk at a parents' meeting", "迪亚兹老师在家长会上的讲话"],
      text: `Good evening. I teach seventh-grade English, and I believe every classroom in this school should collect phones at the door.

This year I started a phone basket in my own room. Since then, my students' test scores have gone up, and I have not had to take a single phone away in the middle of a lesson.

The first smartphone with a touch screen went on sale in 2007, and now most teenagers in the country own one.

Other teachers have told me they are tired of competing with screens.

My one class proves it. A phone basket in every room would mean better scores across the whole school.`,
      questions: [
        [
          {
            right: "The first touch-screen smartphone went on sale in 2007.",
            wrong: [
              [
                "Test scores went up in her class after she started the basket.",
                "This bears on the claim: it is about what the basket changed.",
                "这条证据和主张相关：它讲的是手机篮带来的变化。",
              ],
              [
                "She has not had to take a phone away during a lesson.",
                "This is relevant: it shows the basket ending one kind of disruption.",
                "这条是相关的：它说明手机篮消除了一种干扰。",
              ],
            ],
            why: [
              "When smartphones were invented has nothing to do with whether collecting them helps learning.",
              "智能手机是什么时候发明的，跟收手机对学习有没有帮助毫无关系。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Ms. Diaz's claim?", "哪条证据最直接地支撑了迪亚兹老师的主张？"],
            right: "Her students' test scores went up after she started collecting phones.",
            wrong: [
              [
                "Most teenagers in the country own a smartphone.",
                "That phones are common does not show that collecting them helps.",
                "手机很普遍，并不能说明收手机有帮助。",
              ],
              [
                "A phone basket in every room would mean better scores.",
                "That is her conclusion, not evidence for it.",
                "这是她的结论，不是支撑结论的证据。",
              ],
            ],
            why: ["It is the one result she reports from actually trying the change.", "这是她真正试行这项改变后报告的唯一结果。"],
          },
        ],
        [
          {
            right: "She treats one class as proof of what would happen in every class.",
            wrong: [
              [
                "She ignores the time it would take to collect the phones.",
                "Time is not the gap here; listen to how much evidence she has for how big a claim.",
                "这里的漏洞不在时间上；要听她用多少证据撑起多大的主张。",
              ],
              [
                "She attacks the parents who disagree with her.",
                "She attacks no one; she never mentions parents who disagree.",
                "她没有攻击任何人，也根本没提到反对的家长。",
              ],
            ],
            why: [
              "She says *my one class proves it*, but scores in one room could have risen for many reasons, and other rooms may differ.",
              "她说*我这一个班就证明了*，可一个班的分数可能因为各种原因提高，别的班也可能不一样。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Ms. Diaz's argument?", "补充哪条证据最能加强迪亚兹老师的论证？"],
            right: "Scores from many classes or schools that did and did not collect phones.",
            wrong: [
              [
                "The number of phones in her basket each day.",
                "That says how full the basket is, not whether it helps learning.",
                "这说明的是篮子有多满，不是收手机对学习有没有帮助。",
              ],
              [
                "Quotations from more teachers who dislike phones.",
                "Teachers' feelings do not show results; she needs scores from more rooms.",
                "老师们的感受不能说明结果；她需要更多班级的成绩。",
              ],
            ],
            why: [
              "Many classes compared with others that kept their phones would show whether the basket, not chance, made the difference.",
              "把许多收手机的班级和不收手机的班级相比较，才能说明起作用的是手机篮，而不是偶然。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Mr. Park's speech at a town meeting", "朴先生在镇民大会上的演讲"],
      text: `Neighbors, I'm here to ask the town to turn the empty lot on Oak Street into a dog park.

Our town has more than two thousand registered dogs and not a single place where they can run off the leash.

Dogs have lived alongside people for at least fifteen thousand years.

And look at Millbrook. Three years ago they opened a dog park, and since then the prices of houses there have gone up by twelve percent. A dog park clearly makes a town more valuable.

Finally, the lot is already owned by the town, so we would not have to buy any land. Let's give our dogs, and our town, what they deserve.`,
      questions: [
        [
          {
            right: "Dogs have lived alongside people for at least fifteen thousand years.",
            wrong: [
              [
                "The town has two thousand registered dogs and nowhere to run them off the leash.",
                "This bears directly on the claim: it shows the need for a park.",
                "这条和主张直接相关：它说明了建公园的需要。",
              ],
              [
                "The town already owns the lot.",
                "This is relevant: it shows the plan would cost less.",
                "这条是相关的：它说明这个计划花费会更少。",
              ],
            ],
            why: [
              "How long dogs have lived with people says nothing about whether this town needs a park on this lot.",
              "狗和人一起生活了多久，跟这个镇需不需要在这块空地上建公园毫无关系。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Mr. Park's claim?", "哪条证据最直接地支撑了朴先生的主张？"],
            right: "The town has more than two thousand registered dogs and no off-leash area.",
            wrong: [
              [
                "Dogs have lived alongside people for fifteen thousand years.",
                "True or not, it does not bear on whether to build this park.",
                "不管真假，它都和要不要建这个公园无关。",
              ],
              [
                "A dog park clearly makes a town more valuable.",
                "That is a conclusion he draws, and a weak one, not evidence.",
                "这是他得出的结论，而且站不住，不是证据。",
              ],
            ],
            why: ["It shows a real need in this town, which is what the claim rests on.", "它说明了这个镇确实有需要，这正是主张的依据。"],
          },
        ],
        [
          {
            right: "He assumes the dog park caused house prices to rise because it came first.",
            wrong: [
              [
                "He relies on a survey of dog owners only.",
                "He reports no survey; listen again to what he says about Millbrook.",
                "他没有报告任何调查；再听一遍他关于米尔布鲁克的说法。",
              ],
              [
                "His evidence about Millbrook is irrelevant to dog parks.",
                "It is about a dog park; the problem is the cause he reads into it.",
                "它确实和狗公园有关；问题在于他从中读出的因果关系。",
              ],
            ],
            why: [
              "Prices rose after the park opened, but they may have risen for other reasons, as they do in many towns; timing alone does not show cause.",
              "公园开放后房价上涨了，但房价可能因为别的原因上涨，很多镇都是这样；光凭时间先后说明不了因果。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Mr. Park's argument?", "补充哪条证据最能加强朴先生的论证？"],
            right: "How much use the Millbrook park gets, and what dog owners there say about it.",
            wrong: [
              [
                "How house prices changed in Millbrook over the past three years.",
                "He has already given that, and it is the weakest part of the talk.",
                "这个他已经说过了，而且正是讲话中最薄弱的部分。",
              ],
              [
                "More facts about the history of dogs.",
                "History is irrelevant to the claim, however much of it there is.",
                "历史和主张无关，说再多也没用。",
              ],
            ],
            why: [
              "Evidence that a similar park is used and valued would support the claim directly, without leaning on house prices.",
              "证明一个类似的公园有人用、受欢迎，就能直接支撑主张，而不必依靠房价。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Keiko's speech to the student council", "惠子在学生会上的演讲"],
      text: `Fellow students, I propose that our cafeteria serve only vegetarian meals on Mondays.

Eating less meat is better for the planet. Raising cattle produces a large share of the greenhouse gases that come from farming, and cutting meat one day a week would lower our school's share.

A study of adults in a hospital found that patients who ate a vegetarian diet for a month had lower blood pressure. So meatless Mondays will make our students healthier and more focused in class.

Our cafeteria workers have been at this school longer than any teacher, and they are proud of their cooking.

Several big school districts already have meatless Mondays. We can too.`,
      questions: [
        [
          {
            right: "The cafeteria workers have been at the school longer than any teacher.",
            wrong: [
              [
                "Raising cattle produces a large share of farming's greenhouse gases.",
                "This bears on the claim: it is her reason that less meat helps the planet.",
                "这条和主张相关：它是她认为少吃肉对地球有好处的依据。",
              ],
              [
                "Several big school districts already have meatless Mondays.",
                "This is relevant, if weak: it shows the plan can work in schools.",
                "这条是相关的，尽管不强：它说明这个计划在学校里行得通。",
              ],
            ],
            why: [
              "How long the cooks have worked there has no bearing on whether Mondays should be vegetarian.",
              "厨师在学校工作了多久，跟周一该不该只供应素食毫无关系。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Keiko's claim?", "哪条证据最直接地支撑了惠子的主张？"],
            right: "Raising cattle produces a large share of the greenhouse gases from farming.",
            wrong: [
              [
                "The cafeteria workers are proud of their cooking.",
                "That is true, perhaps, but it does not bear on the claim.",
                "也许是真的，但和主张无关。",
              ],
              [
                "Meatless Mondays will make students more focused.",
                "That is a conclusion she draws, not evidence.",
                "这是她得出的结论，不是证据。",
              ],
            ],
            why: [
              "It backs her first reason directly: one meatless day cuts some of those gases.",
              "它直接支撑了她的第一个理由：一天不吃肉就能减少一部分这类气体。",
            ],
          },
        ],
        [
          {
            right: "She uses a study of adult hospital patients to draw a conclusion about healthy students.",
            wrong: [
              [
                "She relies on her own experience alone.",
                "She cites a study and other districts, not her own experience.",
                "她引用了一项研究和其他学区，不是她自己的经历。",
              ],
              [
                "She assumes that one thing caused another because it came first.",
                "Her gap is not timing; listen to who was in the study and who her claim is about.",
                "她的漏洞不在时间先后；要听研究对象是谁，她的主张又是关于谁的。",
              ],
            ],
            why: [
              "Sick adults eating vegetarian every day for a month are not students eating one meatless lunch a week; and blood pressure is not focus in class.",
              "住院的成年人连续一个月每天吃素，跟学生每周吃一顿素午餐不是一回事；血压也不等于上课专注。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Keiko's argument?", "补充哪条证据最能加强惠子的论证？"],
            right: "Results from schools where students ate meatless lunches once a week.",
            wrong: [
              [
                "The number of years each cafeteria worker has served.",
                "That is the irrelevant detail already in her talk.",
                "这正是她讲话里已经有的那条无关细节。",
              ],
              [
                "A second study of hospital patients.",
                "More of the same kind of study would not close the gap between patients and students.",
                "再多一项同类研究也填补不了病人和学生之间的差距。",
              ],
            ],
            why: [
              "Evidence from students in the same situation she proposes would fit her claim, unlike the hospital study.",
              "来自和她提议情形相同的学生的证据才和她的主张对得上，那项医院研究做不到。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Daniel's speech to the school board", "丹尼尔在学校董事会上的演讲"],
      text: `Good evening. I'm Daniel, and I believe our school should replace its paper textbooks with tablets next year.

Tablets are lighter. Our science, history and math books together weigh about nine pounds, and one tablet weighs about one pound.

Tablets can also be updated. Our history textbook was printed eleven years ago, so its last chapters stop before many events we now study.

The company that makes the most popular school tablet was started by two students in a garage.

Three schools near us have already switched to tablets. If they have done it, we should too, or we will be left behind.`,
      questions: [
        [
          {
            right: "The company that makes the most popular tablet was started in a garage.",
            wrong: [
              [
                "The books together weigh about nine pounds and a tablet about one.",
                "This bears on the claim: it is evidence that tablets are lighter.",
                "这条和主张相关：它是平板更轻的证据。",
              ],
              [
                "The history textbook was printed eleven years ago.",
                "This is relevant: it shows why updates matter.",
                "这条是相关的：它说明了能更新为什么重要。",
              ],
            ],
            why: [
              "How the company began says nothing about whether tablets would serve this school better than books.",
              "这家公司怎么起家，跟平板是否比课本更适合这所学校毫无关系。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Daniel's claim?", "哪条证据最直接地支撑了丹尼尔的主张？"],
            right: "The history textbook was printed eleven years ago and leaves out recent events.",
            wrong: [
              [
                "The tablet company was started by two students in a garage.",
                "An interesting story, but it does not bear on the claim.",
                "这是个有趣的故事，但和主张无关。",
              ],
              [
                "Three nearby schools have already switched.",
                "That other schools did it is not evidence that it works; it is the weakest point of the talk.",
                "别的学校这么做了，并不能证明这样有效；这正是讲话中最薄弱的一点。",
              ],
            ],
            why: [
              "It shows a real problem with the books now in use that tablets could solve.",
              "它说明了现用课本确实存在、而平板能够解决的问题。",
            ],
          },
        ],
        [
          {
            right: "He argues the school should switch mainly because other schools have.",
            wrong: [
              [
                "He draws a rule from a study of adults.",
                "Daniel cites no study of adults; listen again to how he ends.",
                "丹尼尔没有引用任何关于成年人的研究；再听一遍他是怎么收尾的。",
              ],
              [
                "His evidence about weight is irrelevant.",
                "Weight bears on the claim; students carry those books every day.",
                "重量和主张有关；学生每天都要背这些书。",
              ],
            ],
            why: [
              "*If they have done it, we should too* is not a reason; he never says how the switch went at those schools.",
              "*别人做了，我们也该做* 不是理由；他从没说那几所学校换了之后效果如何。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Daniel's argument?", "补充哪条证据最能加强丹尼尔的论证？"],
            right: "How students' learning changed at the three schools after they switched.",
            wrong: [
              [
                "The names of the three schools that switched.",
                "Names show only that they switched, which he has already said.",
                "名字只能说明它们换了，这一点他已经说过了。",
              ],
              ["More about the founders of the tablet company.", "The founders are irrelevant to the claim.", "创始人和主张无关。"],
            ],
            why: [
              "Results from those schools would turn *others did it* into evidence that it works.",
              "那几所学校的结果，能把“别人这么做了”变成“这样做有效”的证据。",
            ],
          },
        ],
      ],
    },
    {
      who: ["Rosa's speech at a city council meeting", "罗莎在市议会会议上的演讲"],
      text: `Council members, my name is Rosa, and I'm asking you to save the Rialto movie theater instead of tearing it down for a parking lot.

Last Saturday I stood outside the Rialto during the evening show and asked people as they came out whether the city should keep it open. Ninety-five percent said yes. The city clearly wants the Rialto.

The Rialto is the only place in town where students can see films for free on the first Sunday of every month.

The theater's very first film, in 1931, was a western.

A parking lot can go anywhere. The Rialto cannot be replaced. Please vote to save it.`,
      questions: [
        [
          {
            right: "The theater's first film, in 1931, was a western.",
            wrong: [
              [
                "Students can see free films there on the first Sunday of each month.",
                "This bears on the claim: it is something the town would lose.",
                "这条和主张相关：这是小镇会失去的东西。",
              ],
              [
                "Ninety-five percent of the people she asked said to keep it open.",
                "This is relevant to the claim, though it has a serious problem.",
                "这条和主张相关，尽管它有严重的问题。",
              ],
            ],
            why: [
              "What film played first, nearly a century ago, does not bear on whether the city should keep the theater now.",
              "将近一百年前放映的第一部电影是什么，跟市里现在该不该保留这家影院无关。",
            ],
          },
          {
            ask: ["Which piece of evidence most directly supports Rosa's claim?", "哪条证据最直接地支撑了罗莎的主张？"],
            right: "It is the only place where students can see films for free each month.",
            wrong: [
              [
                "The theater's first film was a western.",
                "A fact about 1931 does not bear on the vote.",
                "关于1931年的事实和这次投票无关。",
              ],
              [
                "A parking lot can go anywhere.",
                "That is a claim she makes, with nothing behind it.",
                "这是她提出的说法，背后没有任何支撑。",
              ],
            ],
            why: [
              "It names a real loss to the town that a parking lot could not make up for.",
              "它指出了小镇的一项真实损失，这是停车场弥补不了的。",
            ],
          },
        ],
        [
          {
            right: "She asked only people coming out of the theater, who were likely to want it kept.",
            wrong: [
              [
                "She assumes the theater caused something because it came first.",
                "Her gap is not timing; listen to who she asked.",
                "她的漏洞不在时间先后；要听她问的是谁。",
              ],
              [
                "Her conclusion is about parking, but her evidence is about films.",
                "Her evidence and her claim are both about the theater; the problem is in her survey.",
                "她的证据和主张都是关于影院的；问题出在她的调查上。",
              ],
            ],
            why: [
              "People leaving a film are the people most likely to love the theater, so their answers cannot show what the whole city wants.",
              "刚看完电影出来的人，正是最可能喜欢这家影院的人，他们的回答说明不了全市的意愿。",
            ],
          },
          {
            ask: ["Which added evidence would most strengthen Rosa's argument?", "补充哪条证据最能加强罗莎的论证？"],
            right: "A survey of residents chosen from across the whole city.",
            wrong: [
              [
                "A second survey outside the Rialto on another night.",
                "It would ask the same kind of people and keep the same bias.",
                "这次问的还是同一类人，偏差依旧。",
              ],
              [
                "A list of other films the Rialto showed in the 1930s.",
                "More history would still not bear on the vote.",
                "再多的历史也和这次投票无关。",
              ],
            ],
            why: [
              "Asking people from all over the city, not just filmgoers, would show what the city actually wants.",
              "问全市各处的人，而不只是看电影的人，才能说明全市真正的意愿。",
            ],
          },
        ],
      ],
    },
  ],
};
