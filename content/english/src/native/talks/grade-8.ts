// Grade 8, SL.8.4: present claims and findings, emphasizing salient points in a focused, coherent manner with relevant
// evidence, sound valid reasoning and well-chosen details. The learner argues a qualified claim from notes of evidence,
// statistics included.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present an argument: should middle schools start later in the morning?",
    source:
      "Notes:\n- the American Academy of Pediatrics recommends that middle and high schools start at 8:30 a.m. or later\n- during puberty, the body's clock shifts, so teens tend to fall asleep later\n- teens need about 8 to 10 hours of sleep\n- later starts can make bus schedules and after-school activities harder to arrange",
    model:
      "I will argue that most middle schools should start at 8:30 or later, even though the change has real costs. Start with the science. During puberty, the body's clock shifts, so teenagers tend to fall asleep later at night. Yet they still need about eight to ten hours of sleep. If school starts at 7:30, a student who cannot fall asleep before eleven gets far too little. That is why the American Academy of Pediatrics recommends that middle and high schools start at 8:30 or later. Now, the costs. Later starts can make bus schedules and after-school activities harder to arrange. Those are real problems, but they are problems of planning, while sleep is a matter of health. Therefore, schools should move start times later and solve the scheduling problems that follow.",
  },
  {
    task: "Present an argument: should cities plant more trees along streets?",
    source:
      "Notes:\n- trees give shade, and shaded surfaces can be many degrees cooler than surfaces in full sun\n- trees take in carbon dioxide as they grow\n- roots can crack sidewalks if trees are planted in small spaces\n- young trees need watering for their first few years",
    model:
      "My claim is that cities should plant many more trees along their streets, as long as they plant them with care. The strongest evidence is heat. Shaded surfaces can be many degrees cooler than surfaces in full sun, so a street lined with trees is cooler for everyone who walks there. As cities grow hotter in summer, that shade protects people's health. Trees also take in carbon dioxide as they grow, which helps a little with climate change. However, trees are not free of problems. Their roots can crack sidewalks if they are planted in spaces that are too small, and young trees need watering for their first few years. These problems explain why planting must be planned, not why it should be avoided. With good planning, street trees are worth it.",
  },
  {
    task: "Present an argument: should students be allowed to use calculators in math class?",
    source:
      "Notes:\n- calculators save time on long arithmetic\n- students still need to estimate to catch wrong answers\n- many standardized tests allow calculators on some sections\n- students who rely on calculators may not learn basic facts",
    model:
      "I will argue that students should use calculators in math class, but only after they have learned to do the arithmetic themselves. My first point is that calculators save time. On a problem with long arithmetic, a calculator lets a student spend time on the idea, not on the multiplying. That is one reason many standardized tests allow calculators on some sections. However, my claim has a limit. Students who rely on calculators too early may never learn their basic facts, and without those facts, they cannot estimate. Estimating is how you catch a wrong answer, like a typing mistake that gives a total ten times too large. So the reasoning leads to a balance. Teach the facts first, then allow the calculator. That way, students get both speed and understanding.",
  },
  {
    task: "Present an argument: should plastic bags be banned in stores?",
    source:
      "Notes:\n- plastic bags are used for minutes but can last for centuries\n- in England, a charge on single-use plastic bags led to a drop of more than 90 percent in the main supermarkets' sales of them\n- bags in the ocean can harm sea turtles, which may mistake them for jellyfish\n- reusable bags must be used many times to make up for the energy used to make them",
    model:
      "My claim is that stores should stop giving out single-use plastic bags, and that the best first step is a charge rather than a complete ban. Here is the problem. A plastic bag is used for minutes, but it can last for centuries. Bags that reach the ocean can harm sea turtles, which may mistake them for jellyfish. Now here is the evidence that a charge works. In England, a small charge on single-use plastic bags led to a drop of more than 90 percent in the main supermarkets' sales of them. People changed their habits quickly. One caution: reusable bags take more energy to make, so they must be used many times to be better. That means people must actually reuse them. A charge pushes people to do exactly that.",
  },
  {
    task: "Present an argument: should schools teach students how to manage money?",
    source:
      "Notes:\n- many adults say they wish they had learned about money in school\n- interest on credit card debt can make a small purchase cost much more over time\n- saving early lets interest grow over many years\n- the school day is already full",
    model:
      "I will argue that schools should teach students how to manage money, even if it means making room in a full schedule. Consider what happens without this knowledge. Interest on credit card debt can make a small purchase cost much more over time. Someone who does not understand interest can fall into debt without realizing how it happened. On the other side, saving early is powerful, because interest on savings grows over many years. A student who learns this at fourteen has decades of advantage. It is not surprising that many adults say they wish they had learned about money in school. I admit the school day is already full. But a skill that affects every adult's life deserves a place. Schools should teach personal finance, even as a short required course.",
  },
  {
    task: "Present an argument: should we explore space when there are problems on Earth?",
    source:
      "Notes:\n- satellites are used for weather forecasts, GPS and watching crops\n- technologies first developed for space, such as better water filters and scratch-resistant lenses, are now used on Earth\n- space programs cost billions of dollars\n- money spent on space is a small share of most governments' budgets",
    model:
      "Some people say we should solve problems on Earth before we spend money in space. I will argue that space exploration helps solve problems on Earth. The clearest evidence is above our heads. Satellites give us weather forecasts that warn of storms, GPS that guides drivers and ambulances, and images that help farmers watch their crops. None of that would exist without space programs. In addition, technologies first developed for space, such as better water filters and scratch-resistant lenses, are now used in everyday life. It is true that space programs cost billions of dollars. But that money is a small share of most governments' budgets, and it pays back in useful tools. Space exploration is not a choice against Earth. It is one of the ways we take care of it.",
  },
  {
    task: "Present an argument: should zoos exist?",
    source:
      "Notes:\n- some zoos run breeding programs for endangered species\n- the California condor fell to 27 birds in 1987 and recovered through breeding in zoos, with hundreds alive today\n- some zoo animals show signs of stress in small spaces\n- many people first learn about wildlife at a zoo",
    model:
      "My claim is that zoos should exist, but only those that put conservation and the animals' well-being first. The strongest evidence for zoos is what they can do for endangered species. In 1987, the California condor had fallen to just 27 birds. Every one was captured, and zoos bred them. Today, hundreds of condors are alive, many of them flying free. Without zoos, that species would probably be gone. Zoos also teach. Many people first learn about wildlife by seeing an animal up close. However, not every zoo deserves to exist. Some animals show signs of stress in small spaces, and a zoo that keeps them that way does harm. So the answer is not to close all zoos. It is to keep the good ones and change or close the rest.",
  },
  {
    task: "Present an argument: should students wear school uniforms?",
    source:
      "Notes:\n- uniforms can make it harder to tell which students have expensive clothes\n- uniforms cost money, though families may spend less on other clothes\n- some students feel uniforms limit how they express themselves\n- research on whether uniforms improve behavior or grades has found mixed results",
    model:
      "I will argue that schools should not require uniforms, although I understand why some choose to. Supporters make a fair point. Uniforms can make it harder to tell which students have expensive clothes, and that may reduce teasing. But the evidence for bigger claims is weak. Research on whether uniforms improve behavior or grades has found mixed results, so we cannot say they make students learn more. Meanwhile, the costs are real. Uniforms cost money, even if families spend less on other clothes, and some students feel that uniforms limit how they express who they are. When a rule has costs and its benefits are unproven, the rule should not be required. Schools that worry about clothing should try a simple dress code first. That solves the problem with less loss.",
  },
  {
    task: "Present an argument: should sugary drinks be taxed?",
    source:
      "Notes:\n- sugary drinks are a leading source of added sugar in many diets\n- after Mexico added a tax on sugary drinks in 2014, purchases of taxed drinks fell\n- a tax costs poorer families a larger share of their income\n- money from the tax can be spent on health programs",
    model:
      "My claim is that governments should tax sugary drinks, provided the money goes back to public health. The reasoning starts with sugar. Sugary drinks are a leading source of added sugar in many people's diets, and too much sugar is linked to health problems such as tooth decay. A tax makes these drinks more expensive, so people buy fewer of them. There is evidence that this works. After Mexico added a tax on sugary drinks in 2014, purchases of the taxed drinks fell. The main objection is fairness. A tax on drinks costs poorer families a larger share of their income. That is a serious point, and it is why the money matters. If the tax pays for health programs, such as free water fountains in schools, the families who pay it also benefit.",
  },
  {
    task: "Present an argument: should video games count as a sport?",
    source:
      "Notes:\n- top esports players train for many hours a day\n- esports require fast reactions, planning and teamwork\n- esports involve little physical exertion compared with most sports\n- some colleges offer scholarships for esports",
    model:
      "I will argue that competitive video games, or esports, deserve respect as a competition, but they should not be called a sport in the same sense as football or swimming. On one hand, the case for esports is strong. Top players train for many hours a day, and the games demand fast reactions, careful planning and teamwork. Some colleges now offer scholarships for esports players. That shows real skill is involved. On the other hand, most definitions of a sport include physical exertion, and esports involve very little compared with most sports. Chess also requires skill and planning, yet we usually call it a game, not a sport. So the reasoning points to a middle answer. Esports are serious competitions that deserve support, but they are a different kind of thing from sports.",
  },
  {
    task: "Present an argument: should towns build more public swimming pools or teach swimming in schools?",
    source:
      "Notes:\n- according to the World Health Organization, drowning is among the leading causes of death for children and young people worldwide\n- formal swimming lessons can lower the risk of drowning for young children\n- lessons in schools reach children whose families cannot pay for them\n- pools are expensive to build and run",
    model:
      "My claim is that every school should teach swimming, even if towns cannot afford new pools. The evidence is serious. According to the World Health Organization, drowning is among the leading causes of death for children and young people around the world. And there is evidence that formal swimming lessons can lower the risk of drowning for young children. If lessons protect children, then the question is how to reach all of them. Private lessons cost money, so the children of poorer families often miss out. Lessons in schools reach every child, whatever their family can pay. I admit that pools are expensive to build and run, and not every school has one. But schools can share a town pool or bus students to one. The goal is that no child leaves school unable to swim.",
  },
  {
    task: "Present an argument: should libraries lend more than books, such as tools and instruments?",
    source:
      "Notes:\n- some libraries lend tools, musical instruments, cameras and games\n- many tools are used only a few times a year\n- borrowing lets people try something before buying it\n- lending objects needs space and staff to check items for damage",
    model:
      "I will argue that public libraries should lend useful objects, such as tools and instruments, alongside books, where they have room to do so. The first reason is simple economics. Many tools are used only a few times a year. It makes little sense for every family on a street to own its own drill when one shared drill would do. A library can share it. The second reason is opportunity. Borrowing lets people try something before they buy it. A child can borrow a violin for a month before a family spends money on one. Some libraries already lend tools, instruments, cameras and games. This idea does have costs. Lending objects needs space, and staff must check items for damage. So libraries should start small, with the items people ask for most.",
  },
  {
    task: "Present an argument: should schools have gardens?",
    source:
      "Notes:\n- garden lessons can teach science, such as plant life cycles and soil\n- students who grow vegetables are often more willing to taste them\n- gardens need care over the summer break\n- a garden can be as small as a few raised beds",
    model:
      "My claim is that most schools should have a garden, even a small one. The first piece of evidence is learning. A garden lets students see science happen, from plant life cycles to how soil holds water, and things you see for yourself are easier to remember. The second piece of evidence is food. Students who grow vegetables are often more willing to taste them, and that can change what they eat. Critics raise a fair problem. Gardens need care over the summer, when students are away. But this problem can be solved. Families can take turns watering, or the garden can grow crops that finish before summer. And a garden does not need much space. A few raised beds will do. A small garden gives a lot of learning for its cost.",
  },
  {
    task: "Present an argument: should people be required to wear seat belts?",
    source:
      "Notes:\n- according to the US National Highway Traffic Safety Administration, seat belts reduce the risk of death for front-seat passengers in a crash by about half\n- some people say adults should decide for themselves\n- injured people often need care paid for by others\n- most countries require seat belts",
    model:
      "I will argue that the law should require everyone in a car to wear a seat belt. The evidence is strong. According to the US National Highway Traffic Safety Administration, seat belts reduce the risk of death for front-seat passengers in a crash by about half. Few safety measures do so much for so little cost. Some people say adults should be free to decide for themselves. That argument deserves an answer. If a person's choice harmed only that person, it might be fair. But injured people often need hospital care that others help pay for, and their families pay a cost too. And an unbelted passenger can be thrown into other people in a crash. Because the choice affects others, the law has a reason to make it. That is why most countries require seat belts.",
  },
  {
    task: "Present an argument: should students have homework every night?",
    source:
      "Notes:\n- some studies find that homework helps older students more than younger students\n- practice helps students remember new skills\n- too much homework can cut into sleep and family time\n- many teachers follow a guideline of about ten minutes per grade level each night",
    model:
      "My claim is that students should have homework on most nights, but only a limited amount. Here is the case for homework. Practice helps students remember new skills, and some studies find that homework helps older students more than younger ones. A middle school student who practices a math skill at home is more likely to keep it. But the amount matters. Too much homework can cut into sleep and family time, and a tired student learns less the next day. That is why many teachers follow a guideline of about ten minutes per grade level each night. For an eighth grader, that means about eighty minutes. My reasoning leads to a clear rule. Homework should be regular, useful and limited, never just busy work, and never so much that it costs a night's sleep.",
  },
  {
    task: "Present an argument: should towns put solar panels on public buildings?",
    source:
      "Notes:\n- solar panels make electricity from sunlight with no exhaust\n- the price of solar panels has dropped by about 90 percent since 2010\n- panels produce less in cloudy weather and none at night\n- schools and libraries have large flat roofs",
    model:
      "I will argue that towns should put solar panels on the roofs of their public buildings, where the roofs get enough sun. The first reason is cost. The price of solar panels has dropped by about 90 percent since 2010, so a project that was too expensive ten years ago now pays for itself much sooner. The second reason is clean air. Solar panels make electricity from sunlight with no exhaust. The third reason is space. Schools and libraries have large, flat roofs that sit empty. Of course, panels produce less in cloudy weather and none at night, so the buildings will still need power from the grid. But solar does not have to provide everything to be worth it. Every hour of sunlight it uses is power the town does not have to buy.",
  },
  {
    task: "Present an argument: should the voting age be lowered to sixteen?",
    source:
      "Notes:\n- Austria lowered its voting age to 16 for national elections in 2007\n- sixteen-year-olds can work and pay taxes in many countries\n- people who vote in their first election are more likely to keep voting\n- some say sixteen-year-olds are too young to follow politics",
    model:
      "My claim is that the voting age for local elections should be lowered to sixteen, as a first step. Consider the evidence. In many countries, sixteen-year-olds can work and pay taxes, yet they have no say in how that money is spent. That seems unfair. In addition, research suggests that people who vote in their first election are more likely to keep voting. If young people vote first at sixteen, while many still live at home and study civics at school, they may build a lifelong habit. Austria lowered its voting age to sixteen for national elections in 2007, so this is not just an idea. Some say sixteen-year-olds are too young to follow politics. That is why I suggest local elections first. Let us test it where the issues are close to home.",
  },
  {
    task: "Present an argument: should restaurants be required to show calories on their menus?",
    source:
      "Notes:\n- since 2018, chain restaurants in the United States with 20 or more locations have had to post calories on menus\n- some studies found that people chose slightly fewer calories after labels appeared\n- calories alone do not show whether food is healthy\n- small restaurants may find it costly to measure calories",
    model:
      "I will argue that large chain restaurants should be required to show calories on their menus, but small restaurants should not. This is already the rule in the United States, where chain restaurants with twenty or more locations have had to post calories since 2018. The main reason is information. People cannot make a choice they do not have the facts for. Some studies found that, after labels appeared, people chose slightly fewer calories. The effect is small, but it costs diners nothing. I should admit a limit. Calories alone do not show whether food is healthy, since a salad and a soda can have the same number. Still, it is useful information. As for small restaurants, measuring calories may be costly for them, so it is fair to require labels only of large chains.",
  },
  {
    task: "Present an argument: should more students learn to code?",
    source:
      "Notes:\n- coding teaches breaking a problem into small steps\n- many jobs now use computers, even outside technology\n- not every student will become a programmer\n- free online courses teach the basics",
    model:
      "My claim is that every student should learn the basics of coding, even though most will never become programmers. The reason is that coding teaches a way of thinking. To write a program, you must break a big problem into small, exact steps, and that skill helps in science, writing and planning, not just in computers. Coding also prepares students for work. Many jobs now use computers, even jobs outside technology, like farming and design, and a person who understands how software works can use it better. Critics point out that not every student will become a programmer. That is true, but not every student becomes a writer, and we still teach writing. The cost is low, too, because free online courses teach the basics. A short coding course belongs in every school.",
  },
  {
    task: "Present an argument: should people buy food grown locally?",
    source:
      "Notes:\n- local food can be fresher because it travels a shorter distance\n- buying from local farmers keeps money in the community\n- transport is often a small part of a food's total environmental impact; how it is grown usually matters more\n- local food may cost more and be available only in some seasons",
    model:
      "I will argue that buying local food is worthwhile, but not for the reason most people think. Many people believe local food is better for the planet because it travels less. However, transport is often a small part of a food's total environmental impact. How the food is grown usually matters more. So distance alone is a weak argument. The strong arguments are different. Local food can be fresher, because it reaches you sooner after it is picked. And buying from local farmers keeps money in your community, which helps farms survive. Local food may cost more, and some of it is available only in certain seasons. So my conclusion is limited but clear. Buy local food when you can, for freshness and your community, and do not assume it is always the greener choice.",
  },
];

/** talkGrade8 is the talk of grade 8: presenting an argument. */
export const talkGrade8: TalkSpec = {
  id: "presenting-an-argument",
  title: t("Presenting an Argument", "陈述论证"),
  summary: t(
    "Present an argument aloud: a qualified claim, relevant evidence including numbers, reasoning that links them, and a conclusion that follows.",
    "开口陈述一个论证：有限定的观点，相关的证据（包括数字），把二者连起来的推理，以及顺理成章的结论。",
  ),
  intro: t(
    "Mateo argues: *I will argue that most schools should replace some paper textbooks with digital ones, though not all of them. Digital books can be updated as soon as facts change, while a paper textbook may stay in use for years. But studies suggest many people understand long texts better on paper. So schools should go digital for reference books and keep paper for long reading.* His **claim is qualified** (*most*, *some*), his **evidence** is relevant, his **reasoning** says what the evidence means, and his **conclusion** follows from both. Now you will present an argument.",
    "马特奥论证：*I will argue that most schools should replace some paper textbooks with digital ones, though not all of them. Digital books can be updated as soon as facts change, while a paper textbook may stay in use for years. But studies suggest many people understand long texts better on paper. So schools should go digital for reference books and keep paper for long reading.* 他的**观点有限定**（*most*、*some*），**证据**切题，**推理**说明了证据意味着什么，**结论**由二者自然得出。现在你来陈述一个论证。",
  ),
  prerequisites: ["qualifying-a-claim", "using-statistics-in-a-sentence"],
  criteria: ["talk-g8-claim", "talk-g8-evidence", "talk-g8-reasoning", "talk-g8-conclusion"],
  kp: {
    id: "evidence-then-reasoning",
    title: t("Evidence, Then Reasoning", "先给证据，再讲推理"),
    explanation: t(
      "State a claim you can defend, qualified where the evidence calls for it: *most schools*, *in most cases*, *as long as*. Give relevant evidence and say where it comes from when you can: *According to the American Academy of Pediatrics...* Say numbers clearly, and round them so listeners can hold them: *about half*, *more than 90 percent*. After each piece of evidence, give the reasoning: say what it shows and why it supports the claim. Name the strongest objection and answer it. End with a conclusion that follows from what you showed.\n\n> **Watch out.** Evidence does not speak for itself. A number followed by the next number, with no *this shows that*, leaves listeners to guess the link.",
      "说出一个你能为之辩护的观点，证据要求时就加上限定：*most schools*、*in most cases*、*as long as*。给出相关的证据，能说明出处就说明：*According to the American Academy of Pediatrics...* 数字要说清楚，并取整，让听众记得住：*about half*、*more than 90 percent*。每给一条证据，都接着讲推理：说明它表明了什么、为什么支持观点。点出最有力的反对意见并回应它。最后得出由你所讲内容推出的结论。\n\n> **注意。** 证据不会自己说话。一个数字接着另一个数字，中间没有 *this shows that*，听众只能自己去猜其中的联系。",
    ),
  },
  question: t(
    "Present your argument aloud in English: a qualified claim, relevant evidence, reasoning that links them, an answer to an objection, and a conclusion.",
    "用英语开口陈述你的论证：有限定的观点，相关的证据，把二者连起来的推理，对反对意见的回应，以及结论。",
  ),
  bank,
  limits: talkLimits(110, 120),
  check: [
    "Did you qualify your claim where needed, give relevant evidence with clear numbers, explain what each piece shows, answer an objection, and end with a conclusion that follows?",
    "需要时你给观点加了限定吗？证据切题、数字说得清楚吗？每条证据都说明了它表明什么吗？回应了反对意见吗？结论是顺理成章得出的吗？",
  ],
  anchor: "qualifying-a-claim",
};
