// Grade 11, SL.11-12.4: present information, findings and supporting evidence, conveying a clear and distinct
// perspective, so that listeners can follow the line of reasoning and alternative or opposing perspectives are addressed.
// The learner takes a position from notes of evidence on both sides, answers the other side fairly and signposts the way.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present your perspective: should schools move to a four-day week?",
    source:
      "Notes:\n- hundreds of US school districts, many rural, use a four-day week\n- districts often adopt it to save money or attract teachers\n- a 2021 RAND Corporation study found students in four-day districts made slightly smaller gains in achievement than similar students\n- families must find care for younger children on the fifth day",
    model:
      "My perspective is that schools should not move to a four-day week unless they protect learning time. Let me first explain the appeal. Hundreds of US districts, many of them rural, already use a four-day week, often to save money or to attract teachers. Those are real problems, and I understand why districts try this. However, the evidence on learning is a warning. A 2021 study by the RAND Corporation found that students in four-day districts made slightly smaller gains in achievement than similar students on five-day schedules. There is also a cost to families, who must find care for younger children on the fifth day. To sum up, the four-day week solves budget problems by moving costs onto students and families. A district should only adopt it if it adds enough hours to the remaining days to make up the difference.",
  },
  {
    task: "Present your perspective: should countries build more nuclear power plants?",
    source:
      "Notes:\n- nuclear power produces very low carbon emissions over its life cycle, similar to wind\n- it runs day and night, whatever the weather\n- serious accidents at Chernobyl in 1986 and Fukushima in 2011 forced people from their homes\n- long-term storage of radioactive waste is still being worked out in most countries\n- new plants are often expensive and slow to build",
    model:
      "My position is that countries trying to cut carbon emissions should keep nuclear power as part of the mix, despite its serious drawbacks. First, the case for it. Over its life cycle, nuclear power produces very low carbon emissions, similar to wind. And unlike wind or solar, it runs day and night, whatever the weather. Now, the other side, which deserves to be stated fairly. The accidents at Chernobyl in 1986 and Fukushima in 2011 forced many people from their homes. Most countries are still working out how to store radioactive waste for the long term. And new plants are often expensive and slow to build. These are strong objections. However, they argue for careful regulation and for keeping existing plants running safely, not for giving up a reliable source of clean power. In short, nuclear has costs, but so does every alternative.",
  },
  {
    task: "Present your perspective: should schools run all year, with shorter breaks instead of a long summer?",
    source:
      "Notes:\n- in most year-round calendars, the total number of school days stays the same\n- shorter breaks may reduce how much students forget over the summer\n- research on year-round calendars has found mixed effects on achievement\n- long summers allow summer jobs, camps and family travel",
    model:
      "My perspective is that year-round school is a reasonable idea, but the evidence does not justify making every school switch. To begin, it is important to understand what the change does and does not do. In most year-round calendars, students do not go to school more days. The same days are spread out, with shorter breaks. The hope is that shorter breaks reduce how much students forget. That is a sensible reason. On the other hand, research on year-round calendars has found mixed effects on achievement, not a clear gain. And long summers have real value. They allow summer jobs, camps and family travel, which matter to many students. Weighing both sides, I conclude that schools should offer year-round calendars as a choice where families want them, rather than replacing the summer for everyone without strong evidence.",
  },
  {
    task: "Present your perspective: should self-driving cars be allowed on public roads?",
    source:
      "Notes:\n- human error is a factor in most crashes\n- some companies have published data reporting fewer injury crashes than human drivers in the cities where they operate\n- independent data are still limited, and the cars have mostly been tested in certain cities and weather\n- it is not always clear who is responsible when a self-driving car crashes",
    model:
      "My position is that self-driving cars should be allowed on public roads, but only step by step, city by city, with strict reporting. Here is the reasoning in favor. Human error is a factor in most crashes, so a machine that does not get tired or distracted could save lives. Some companies have published data reporting fewer injury crashes than human drivers in the cities where they operate. Turning to the concerns, which are serious. Independent data are still limited, and most testing has happened in certain cities and certain weather. A car that drives well in sunny streets may not drive well in snow. It is also not always clear who is responsible when one crashes. These concerns do not mean we should ban the cars. They mean we should expand slowly, require companies to share their data, and settle responsibility in law first.",
  },
  {
    task: "Present your perspective: should phones be banned in schools?",
    source:
      "Notes:\n- UNESCO's 2023 Global Education Monitoring Report urged that phones be allowed in schools only when they support learning\n- phone notifications can interrupt attention\n- research on the effect of bans on grades has found mixed results\n- some parents want to reach their children during the day\n- phones can be useful for learning, for example for research or translation",
    model:
      "My perspective is that schools should keep phones away during lessons, but a total ban is not necessary. Let me start with the problem. Phone notifications interrupt attention, and attention is what learning depends on. That is part of why UNESCO's 2023 Global Education Monitoring Report urged that phones be allowed in schools only when they support learning. At the same time, I want to be fair to the other side. Research on whether bans improve grades has found mixed results, so we should not promise more than the evidence shows. Some parents want to reach their children during the day, and phones can be useful tools for research or translation. So my conclusion is a middle path. Phones should be put away during lessons by default, and teachers should allow them when a task really needs them.",
  },
  {
    task: "Present your perspective: should colleges require standardized test scores for admission?",
    source:
      "Notes:\n- many US colleges stopped requiring test scores during the COVID-19 pandemic\n- some, including MIT in 2022 and Dartmouth in 2024, brought the requirement back, saying scores helped them identify talented students from less advantaged schools\n- critics say scores reflect access to test preparation and family income\n- grades vary in meaning from school to school",
    model:
      "My position is that colleges should consider test scores, but scores should never decide admission on their own. First, the history. During the COVID-19 pandemic, many American colleges stopped requiring test scores. Since then, some have brought the requirement back, including MIT in 2022 and Dartmouth in 2024. Their reasoning is worth hearing. They said scores helped them identify talented students from less advantaged schools, because grades mean different things at different schools. Now, the opposing view. Critics argue that scores reflect access to test preparation and family income, and that is partly true. However, the same criticism applies to many other parts of an application, like expensive activities. Taken together, the evidence suggests that a score is one useful piece of information. It should be read in context, next to grades and the opportunities a student actually had.",
  },
  {
    task: "Present your perspective: should governments test a universal basic income?",
    source:
      "Notes:\n- a universal basic income gives every adult a regular payment with no conditions\n- Finland ran a trial in 2017 and 2018, paying 2,000 unemployed people 560 euros a month\n- people who received the payment reported better well-being and less stress\n- the effect on employment was small\n- critics worry about the cost and about people working less",
    model:
      "My perspective is that governments should keep testing universal basic income in careful trials before anyone adopts it fully. To explain the idea: a universal basic income gives every adult a regular payment, with no conditions attached. Finland ran one of the best-known trials in 2017 and 2018. It paid 2,000 unemployed people 560 euros a month. The people who received the payment reported better well-being and less stress. However, the effect on employment was small. Payments did not get many more people into work. Turning to the critics, they make two points. The cost of paying every adult would be enormous, and some worry people would work less. The Finland results do not support the second fear, but they cannot answer the first. That is why I conclude that more trials, of different designs, should come before any decision.",
  },
  {
    task: "Present your perspective: should cities charge drivers to enter crowded downtown areas?",
    source:
      "Notes:\n- London began a congestion charge in 2003; Stockholm made its charge permanent in 2007 after a trial\n- in Stockholm, traffic across the charge zone fell by about 20 percent\n- the money can fund public transport\n- critics say the charge is unfair to people with lower incomes who must drive\n- New York City began congestion pricing in 2025",
    model:
      "My position is that crowded cities should charge drivers to enter their centers, as long as the money improves public transport. Let me begin with the evidence. London introduced a congestion charge in 2003. Stockholm tried one in 2006 and made it permanent the next year, and traffic across its charge zone fell by about 20 percent. New York City began its own congestion pricing in 2025. Now, the strongest objection. Critics argue that the charge is unfair to people with lower incomes who must drive. I take that seriously. A flat charge does take a larger share of a smaller income. But many lower-income workers already travel by bus or train, and they benefit when the money funds better service. So the fairness of the charge depends on how its money is spent. Spent on transport, it helps the people critics worry about.",
  },
  {
    task: "Present your perspective: are genetically modified crops safe and useful?",
    source:
      "Notes:\n- a 2016 report by the US National Academies of Sciences, Engineering, and Medicine found no substantiated evidence that genetically engineered crops on the market were less safe to eat than conventional crops\n- some crops are engineered to resist insects, which can reduce insecticide use\n- heavy use of herbicide-tolerant crops has helped herbicide-resistant weeds spread\n- some people worry that a few companies control the seeds",
    model:
      "My perspective is that genetically modified crops are safe to eat, but they raise farming and economic questions that deserve attention. First, safety. In 2016, the US National Academies of Sciences, Engineering, and Medicine reviewed the research. It found no substantiated evidence that genetically engineered crops on the market were less safe to eat than conventional crops. Some crops are also useful. Crops engineered to resist insects can reduce the use of insecticides. However, there is another side, and it is not about safety. Heavy use of crops that tolerate herbicides has helped herbicide-resistant weeds spread. And some people worry, with reason, that a few companies control the seeds farmers depend on. In conclusion, the debate is often framed as a question about food safety, where the evidence is reassuring. The harder questions are about farming practice and who controls the seeds.",
  },
  {
    task: "Present your perspective: should more people work from home?",
    source:
      "Notes:\n- Nicholas Bloom and colleagues studied a Chinese travel company, Ctrip, in a study published in 2015\n- call-center staff who worked from home were about 13 percent more productive\n- they also quit less often\n- some workers felt lonely, and about half of those who worked from home chose to return to the office after the study\n- some kinds of work need people in the same place",
    model:
      "My position is that employers should offer working from home where the job allows, but as a choice, not a rule. The key evidence comes from a study by Nicholas Bloom and his colleagues, published in 2015. They studied call-center staff at a Chinese travel company, Ctrip. Staff who worked from home were about 13 percent more productive, and they quit less often. That is a strong result. However, the same study shows the other side. Some workers felt lonely, and about half of those who had worked from home chose to go back to the office when the study ended. And of course, some kinds of work, like nursing or building, need people in the same place. So the evidence does not say home is better for everyone. It says that people work best when they can choose.",
  },
  {
    task: "Present your perspective: should countries stop changing the clocks twice a year?",
    source:
      "Notes:\n- many countries move clocks forward in spring and back in autumn\n- the American Academy of Sleep Medicine supports permanent standard time, saying it fits the body's clock better\n- permanent daylight saving time would mean darker winter mornings\n- the United States tried permanent daylight saving time in 1974 and ended it within a year, partly because of dark mornings",
    model:
      "My perspective is that countries should stop changing their clocks, and should keep standard time all year. To begin, most people agree on one thing: switching twice a year is disruptive. The real debate is which time to keep. Many people prefer permanent daylight saving time, because they like light in the evening. I understand that. However, the American Academy of Sleep Medicine supports permanent standard time, saying it fits the body's clock better. History also offers a lesson. The United States tried permanent daylight saving time in 1974, and ended it within a year, partly because people disliked dark winter mornings, when children walked to school in the dark. Considering both sides, evening light is pleasant, but morning light matters more for health and safety. So permanent standard time is the better choice.",
  },
  {
    task: "Present your perspective: should schools pay students for good grades?",
    source:
      "Notes:\n- economist Roland Fryer ran experiments in several US cities, published in 2011\n- paying students for results, such as test scores, had little effect\n- paying students for actions they could control, such as reading books, had some positive effects\n- critics worry that payments may weaken students' own interest in learning",
    model:
      "My position is that schools should not pay students for grades, though the research suggests a narrower idea could work. The best evidence comes from experiments by the economist Roland Fryer, published in 2011, in several American cities. Paying students for results, such as higher test scores, had little effect. Students wanted the money, but many did not know how to raise their scores. Paying students for actions they could control, such as reading books, had some positive effects. That is an important difference. Critics raise another concern: that paying students may weaken their own interest in learning. That worry is reasonable, and it is one more reason to avoid paying for grades. So my conclusion is this. Paying for grades does not work. If schools try incentives at all, they should reward clear actions, like reading, and watch the effects closely.",
  },
  {
    task: "Present your perspective: should the minimum wage be raised?",
    source:
      "Notes:\n- the US Congressional Budget Office studied a federal minimum of 15 dollars an hour in 2019\n- it estimated the pay of about 17 million workers would rise\n- its central estimate was that about 1.3 million workers would lose their jobs, with a wide range of uncertainty\n- economists disagree about how much job loss a higher minimum causes",
    model:
      "My perspective is that the minimum wage should be raised, but gradually, so that the effects can be measured. The most useful evidence I found comes from the US Congressional Budget Office, which studied a federal minimum of fifteen dollars an hour in 2019. It estimated that the pay of about seventeen million workers would rise. That is the strongest argument in favor. The other side is also in that report. Its central estimate was that about 1.3 million workers would lose their jobs, though the range of uncertainty was wide. Economists genuinely disagree about how much job loss a higher minimum causes. Both numbers matter. Millions would gain, but some would lose their jobs entirely. That is why I conclude that the increase should come in steps, checking at each step whether jobs are being lost.",
  },
  {
    task: "Present your perspective: are electric cars better for the climate?",
    source:
      "Notes:\n- electric cars produce no exhaust while driving\n- making their batteries produces more emissions than making a petrol car\n- studies, including by the International Energy Agency, find that over their whole lives electric cars produce lower emissions on average\n- the benefit is larger where electricity comes from clean sources and smaller where it comes from coal",
    model:
      "My position is that electric cars are better for the climate than petrol cars in most places, but not by the same amount everywhere. First, the obvious advantage. Electric cars produce no exhaust while driving. However, critics point out something true. Making an electric car's battery produces more emissions than making a petrol car, so an electric car starts life with a bigger carbon debt. The question is whether it pays that debt back. Studies, including those by the International Energy Agency, find that over their whole lives, electric cars produce lower emissions on average. But the size of the benefit depends on the electricity. Where power comes from clean sources, the benefit is large. Where it comes mainly from coal, it is much smaller. So the full answer is that electric cars help, and cleaner power makes them help more.",
  },
  {
    task: "Present your perspective: should voting be compulsory?",
    source:
      "Notes:\n- Australia made voting compulsory in federal elections in 1924\n- turnout in Australian federal elections is usually around 90 percent\n- in many countries without compulsory voting, turnout is much lower, especially among young people\n- critics argue that the freedom to vote should include the freedom not to vote\n- Australians who do not vote may pay a small fine",
    model:
      "My perspective is that compulsory voting has clear benefits, but I would not adopt it without keeping a way to say no. The main evidence comes from Australia, which made voting compulsory in federal elections in 1924. Turnout there is usually around 90 percent. In many countries without compulsory voting, turnout is much lower, especially among young people, so governments hear less from them. Compulsory voting makes elections reflect the whole population. Now, the opposing argument, which I find strong. Critics argue that the freedom to vote should include the freedom not to vote. Forcing people to the polls, even with a small fine, limits that freedom. There is a way to respect both sides. Voters can be required to attend, but allowed to submit a blank ballot. That raises turnout while protecting the right not to choose.",
  },
  {
    task: "Present your perspective: should governments set a minimum age for social media?",
    source:
      "Notes:\n- in 2024 Australia passed a law requiring social media platforms to stop children under 16 from having accounts\n- supporters cite concerns about sleep, bullying and harmful content\n- critics question whether ages can be checked reliably without collecting private data\n- some young people use social media to find support and community",
    model:
      "My position is that governments are right to set a minimum age for social media, but they must solve the problem of checking age without harming privacy. Consider the most important example so far. In 2024, Australia passed a law requiring social media platforms to stop children under sixteen from having accounts. Supporters point to concerns about sleep, bullying and harmful content, and many parents share these concerns. Turning to the critics, they raise two fair points. First, it is not clear that ages can be checked reliably without collecting private data, such as identity documents. Second, some young people use social media to find support and community, especially if they feel alone at home. A good law has to answer both. In short, a minimum age is reasonable, but only with privacy-protecting age checks and other ways for young people to find support.",
  },
  {
    task: "Present your perspective: are single-sex schools better for students?",
    source:
      "Notes:\n- some parents and schools believe students learn better without the other sex in class\n- Erin Pahlke, Janet Shibley Hyde and Carlie Allison, Psychological Bulletin, 2014, reviewed studies of millions of students\n- in well-controlled studies, they found little or no academic advantage for single-sex schooling\n- studies without good controls often showed advantages, because the students differed in background",
    model:
      "My perspective is that single-sex schools do not offer the academic advantage that many people believe. I understand the belief. Some parents and schools feel students learn better without the other sex in the room, and some single-sex schools have strong results. However, the key question is why. In 2014, Erin Pahlke, Janet Shibley Hyde and Carlie Allison published a review in Psychological Bulletin that combined studies of millions of students. In well-controlled studies, which compared similar students, they found little or no academic advantage. Studies without good controls often showed advantages, but those students often came from different backgrounds to begin with. That is the reasoning that matters. Strong results at some single-sex schools probably come from who attends them. Families may choose these schools for other reasons, but not for a proven academic advantage.",
  },
  {
    task: "Present your perspective: should high schools require community service to graduate?",
    source:
      "Notes:\n- Maryland has required community service for high school graduation since the 1990s, currently 75 hours\n- service can build skills and a sense of responsibility\n- critics argue that required service is not truly voluntary\n- students with jobs or family duties may find it harder to complete the hours",
    model:
      "My position is that high schools can require community service, if they design the requirement so that every student can meet it. To start, this is not a new idea. Maryland has required community service for high school graduation since the 1990s, and the requirement is currently seventy-five hours. Supporters say service builds skills and a sense of responsibility, and many students discover interests through it. Now let me turn to the objections. Critics argue that required service is not truly voluntary. That is a fair point, but schools require many things that are good for students, like physical education. A stronger objection is about fairness. Students with jobs or family duties may struggle to find the hours. So my conclusion is that a requirement is reasonable only if schools offer service during the school day, so that no student is left behind.",
  },
  {
    task: "Present your perspective: should companies move to a four-day working week?",
    source:
      "Notes:\n- in a 2022 trial in the United Kingdom, 61 companies moved to a four-day week with no loss of pay\n- of these, 56 continued the four-day week after the trial\n- employees reported less stress and burnout\n- the companies chose to take part, so they may have been well suited to it\n- some jobs, such as hospital care, need staff every day",
    model:
      "My perspective is that the four-day working week deserves to be tried more widely, but the evidence so far comes with an important limit. The best-known evidence is a 2022 trial in the United Kingdom. Sixty-one companies moved to a four-day week with no loss of pay. Afterward, fifty-six of them continued it, and employees reported less stress and burnout. Those results are impressive. However, I need to point out a weakness. The companies chose to take part, so they may have been the kind of companies best suited to it. We cannot assume every company would see the same results. In addition, some jobs, like hospital care, need staff every day, so a four-day week would mean hiring more people. In conclusion, the evidence justifies more trials across more kinds of work, not yet a rule for everyone.",
  },
  {
    task: "Present your perspective: should students be allowed to use AI tools for schoolwork?",
    source:
      "Notes:\n- AI tools can explain ideas, give feedback and answer questions at any hour\n- they can also produce whole essays and answers, which a student might hand in without learning\n- AI tools sometimes state false information confidently\n- many workplaces now use AI tools",
    model:
      "My position is that students should be taught to use AI tools for some schoolwork, under clear rules, rather than being banned from them. Let me first acknowledge the main concern. AI tools can produce whole essays and answers, and a student could hand them in without learning anything. That is a real risk to learning, not just to honesty. They also sometimes state false information confidently. However, a ban ignores the other side. These tools can explain ideas, give feedback and answer questions at any hour, which is a kind of help many students never had. And many workplaces now use them, so students need to learn to use them well. Putting this together, schools should allow AI tools for explanation and feedback, require students to check their facts, and keep important work, like tests and some essays, written without them.",
  },
];

/** talkGrade11 is the talk of grade 11: presenting a perspective. */
export const talkGrade11: TalkSpec = {
  id: "presenting-a-perspective",
  title: t("Presenting a Perspective", "陈述立场"),
  summary: t(
    "Present a clear, distinct perspective aloud, with evidence, a fair account and answer of the opposing view, and signposts that let listeners follow your reasoning.",
    "开口陈述一个清晰鲜明的立场：有证据，公正地复述并回应对立观点，用路标语让听众跟上你的推理。",
  ),
  intro: t(
    "Kenji presents: *My position is that cities should keep their public libraries open late. First, the evidence: many students have no quiet place to study at home. Now, the other side. Critics argue that late hours cost money, and that is true. However, the cost is small compared with what students gain. In short, late hours are worth paying for.* His **perspective** is clear from the first sentence, he gives **evidence**, states the **opposing view fairly** and answers it, and **signposts** each step: *First*, *Now, the other side*, *In short*. Now you will present your perspective.",
    "贤治陈述：*My position is that cities should keep their public libraries open late. First, the evidence: many students have no quiet place to study at home. Now, the other side. Critics argue that late hours cost money, and that is true. However, the cost is small compared with what students gain. In short, late hours are worth paying for.* 他的**立场**从第一句就很清楚，给出**证据**，**公正地陈述对立观点**并回应，每一步都用**路标语**：*First*、*Now, the other side*、*In short*。现在你来陈述你的立场。",
  ),
  prerequisites: ["signposting-in-academic-writing", "summarizing-an-opposing-view-fairly"],
  criteria: ["talk-g11-perspective", "talk-g11-evidence", "talk-g11-opposing", "talk-g11-audience"],
  kp: {
    id: "signpost-the-other-side",
    title: t("Signpost the Other Side", "用路标语引出另一方"),
    explanation: t(
      "Say your position in the first sentence, so listeners know where you stand: *My position is that...* Give your evidence, with sources where you have them. Then turn to the other side and say so plainly: *Now, the opposing view.* State it as its supporters would, at its strongest, and admit what is true in it. Then answer it: show why your position still holds, or how you limit it. Listeners cannot look back, so signpost each turn: *First*, *However*, *Turning to the critics*, *In conclusion*.\n\n> **Watch out.** A weak version of the other side convinces no one who holds it. If the opposing view sounds silly when you say it, you have probably not stated it fairly.",
      "第一句就说出你的立场，让听众知道你站在哪边：*My position is that...* 给出你的证据，有出处就说出处。然后转向另一方，并明说：*Now, the opposing view.* 像它的支持者那样，以最有力的形式陈述它，承认其中正确的地方。然后回应它：说明你的立场为什么仍然成立，或者你如何给它加上限定。听众无法回头看，所以每一次转折都要用路标语：*First*、*However*、*Turning to the critics*、*In conclusion*。\n\n> **注意。** 把另一方说得很弱，持这种观点的人谁也说服不了。如果你说出来的对立观点听上去很可笑，那你多半没有公正地陈述它。",
    ),
  },
  question: t(
    "Present your perspective aloud in English: say where you stand, give evidence, state the opposing view fairly and answer it, and signpost each step.",
    "用英语开口陈述你的立场：说出你站在哪边，给出证据，公正地陈述对立观点并回应，每一步都用路标语。",
  ),
  bank,
  limits: talkLimits(120, 120),
  check: [
    "Did you state your perspective at the start, support it with evidence, give the opposing view at its strongest and answer it, and signpost each turn so listeners could follow?",
    "你一开始就说出立场了吗？用证据支持了吗？以最有力的形式陈述了对立观点并回应了吗？每次转折都用了路标语、让听众跟得上吗？",
  ],
  anchor: "signposting-in-academic-writing",
};
