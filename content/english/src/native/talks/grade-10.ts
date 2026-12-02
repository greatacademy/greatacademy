// Grade 10, SL.9-10.4: present information, findings and supporting evidence clearly, concisely and logically, so that
// listeners can follow the line of reasoning, with organization, substance and style suited to purpose, audience and
// task. The learner reports research findings from notes, names the sources aloud and keeps an objective tone.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Present research findings to your class: is it better to take notes by hand or on a laptop?",
    source:
      "Notes:\n- Pam Mueller and Daniel Oppenheimer, Psychological Science, 2014\n- students watched lectures and took notes either by hand or on laptops\n- laptop users tended to copy the lecture word for word\n- on conceptual questions, students who wrote by hand did better\n- later studies trying to repeat the result have found smaller or mixed effects",
    model:
      "Today I will present findings on a question many of us face every day: should we take notes by hand or on a laptop? The best-known study is by Pam Mueller and Daniel Oppenheimer, published in Psychological Science in 2014. Students watched lectures and took notes either by hand or on laptops. The researchers found that laptop users tended to copy the lecture word for word. Students who wrote by hand had to summarize, because they could not write fast enough to copy. On conceptual questions, the handwriting group did better. The reasoning is that summarizing forces you to process ideas. However, later studies trying to repeat this result have found smaller or mixed effects. So the evidence suggests, but does not prove, that summarizing in your own words is what helps, whatever tool you use.",
  },
  {
    task: "Present research findings to your class: does the marshmallow test predict success?",
    source:
      "Notes:\n- Walter Mischel's studies at Stanford began in the late 1960s\n- young children could eat one treat now or wait and get two\n- follow-up studies linked waiting longer with later school success\n- Tyler Watts, Greg Duncan and Haonan Quan, Psychological Science, 2018: a larger, more varied sample\n- the link was much smaller once family background was taken into account",
    model:
      "My topic is the famous marshmallow test, and whether it really predicts success. The original studies were led by Walter Mischel at Stanford, beginning in the late 1960s. Young children were offered one treat right away, or two if they could wait. Follow-up studies linked waiting longer with later success in school, and the idea became famous: self-control as a child predicts success later. But in 2018, Tyler Watts, Greg Duncan and Haonan Quan published a new study in Psychological Science. They used a larger and more varied group of children. They found that the link was much smaller once family background was taken into account. In other words, a child's home circumstances may explain part of both the waiting and the later success. The test tells us something, but much less than people once believed.",
  },
  {
    task: "Present research findings to your class: why do we forget, and how can we remember longer?",
    source:
      "Notes:\n- Hermann Ebbinghaus, 1885, tested his own memory of nonsense syllables\n- he found that forgetting is fastest soon after learning, then slows: the forgetting curve\n- he also found that reviews spread over time led to better memory than the same practice crammed at once\n- this is now called the spacing effect and has been found in many later studies",
    model:
      "Why do we forget so much of what we study, and what can we do about it? Some of the earliest findings come from the German psychologist Hermann Ebbinghaus, who published them in 1885. He tested his own memory by learning lists of nonsense syllables. He found that forgetting is fastest soon after learning, and then it slows down. This pattern is called the forgetting curve. He also found something useful. When he spread his reviews over several days, he remembered more than when he did the same amount of practice all at once. This is now called the spacing effect, and many later studies have found it too. The reasoning for us is direct. Cramming the night before a test fights the forgetting curve at the worst moment. Short reviews spread over weeks work better.",
  },
  {
    task: "Present research findings to your class: does testing yourself help you learn?",
    source:
      "Notes:\n- Henry Roediger and Jeffrey Karpicke, Psychological Science, 2006\n- students read a passage, then either reread it or took a recall test on it\n- after five minutes, rereading looked slightly better\n- after one week, the students who were tested remembered much more\n- the result is called the testing effect or retrieval practice",
    model:
      "I want to present findings that may change how you study. In 2006, Henry Roediger and Jeffrey Karpicke published a study in Psychological Science. Students read a short passage. Then some reread it, and others took a test where they wrote down everything they could remember. On a test five minutes later, the rereading group did slightly better. But on a test one week later, the students who had practiced recalling remembered much more. Researchers call this the testing effect, or retrieval practice. The reasoning is that pulling information out of memory strengthens it, while rereading only makes it feel familiar. That feeling can fool us into thinking we know something. So the practical finding is clear. Instead of rereading your notes, close them and try to recall the material. Then check what you missed.",
  },
  {
    task: "Present research findings to your class: are teenagers active enough?",
    source:
      "Notes:\n- the World Health Organization recommends that young people aged 5 to 17 do an average of 60 minutes of moderate to vigorous activity a day\n- Regina Guthold and colleagues, The Lancet Child & Adolescent Health, 2020: data from 1.6 million students aged 11 to 17 in 146 countries\n- about 81 percent of them did not meet the recommendation\n- girls were less active than boys in most countries",
    model:
      "Are teenagers around the world active enough? The evidence says no. First, the standard. The World Health Organization recommends that young people aged five to seventeen do an average of sixty minutes of moderate to vigorous activity every day. Now, the findings. In 2020, Regina Guthold and her colleagues published a study in The Lancet Child and Adolescent Health. It used survey data from 1.6 million students aged eleven to seventeen in 146 countries. About 81 percent of them did not meet the recommendation. The study also found that girls were less active than boys in most countries. Because the data cover so many countries, this is not a problem of one place or one culture. It is a global pattern. These findings suggest that schools and communities everywhere need to make daily activity easier, especially for girls.",
  },
  {
    task: "Present research findings to your class: is the ozone layer recovering?",
    source:
      "Notes:\n- the ozone layer blocks much of the sun's harmful ultraviolet light\n- chemicals called CFCs, once used in sprays and refrigerators, damaged it\n- the Montreal Protocol of 1987 phased out these chemicals\n- a 2023 assessment by a panel backed by the United Nations and the World Meteorological Organization found the ozone layer on track to recover to 1980 levels over Antarctica around 2066",
    model:
      "My topic is one of the few environmental problems the world has largely solved: the hole in the ozone layer. The ozone layer, high in the atmosphere, blocks much of the sun's harmful ultraviolet light. In the twentieth century, chemicals called CFCs, used in spray cans and refrigerators, were found to be damaging it. In 1987, countries signed the Montreal Protocol, an agreement to phase these chemicals out. The evidence shows that it worked. In 2023, a scientific assessment backed by the United Nations and the World Meteorological Organization found that the ozone layer is on track to recover. Over Antarctica, where the damage was worst, it is expected to return to 1980 levels around 2066. The reasoning is important. A global problem was slowed because nearly every country acted on the science together.",
  },
  {
    task: "Present research findings to your class: what happened when the world stopped using leaded petrol?",
    source:
      "Notes:\n- lead was added to petrol from the 1920s to help engines run smoothly\n- lead is toxic, and children are especially at risk; it can harm brain development\n- countries phased it out over several decades\n- the United Nations Environment Programme announced in 2021 that, after Algeria's last stocks were used up, no country still sold leaded petrol for cars",
    model:
      "Today I will present findings on a public health change that took a century: the end of leaded petrol. From the 1920s, lead was added to petrol because it helped engines run smoothly. The problem is that lead is toxic. Children are especially at risk, because lead can harm brain development, and car exhaust spread lead into the air in cities around the world. Over several decades, countries phased it out, one by one. In 2021, the United Nations Environment Programme announced that the last stocks in Algeria had been used up, so no country still sold leaded petrol for cars. The finding shows two things. First, harmful products can be removed worldwide. Second, it can take a very long time, even after the danger is known. That gap is worth remembering.",
  },
  {
    task: "Present research findings to your class: how was smallpox eradicated?",
    source:
      "Notes:\n- smallpox killed hundreds of millions of people in the twentieth century alone\n- the World Health Organization began an intensified eradication campaign in 1967\n- the strategy included finding cases quickly and vaccinating the people around them, known as ring vaccination\n- the last natural case was in Somalia in 1977\n- the WHO declared smallpox eradicated in 1980",
    model:
      "My presentation is about the only human disease that has ever been eradicated: smallpox. The scale of the disease was enormous. Smallpox killed hundreds of millions of people in the twentieth century alone. In 1967, the World Health Organization began an intensified campaign to end it. A key part of the strategy was not to vaccinate everyone at once, which was impossible. Instead, health workers found new cases quickly and vaccinated the people around each case. This is known as ring vaccination. It stopped the virus from reaching new people. The last natural case was in Somalia in 1977, and in 1980 the WHO declared smallpox eradicated. The reasoning behind the success is clear: a good vaccine, careful tracking of cases and cooperation between countries. Each was needed, and together they ended the disease.",
  },
  {
    task: "Present research findings to your class: what is happening to the world's coral reefs?",
    source:
      "Notes:\n- corals get much of their food from tiny algae living inside them\n- when water stays too warm, corals expel the algae and turn white: bleaching\n- bleached corals can recover if the water cools, but many die if the heat lasts\n- in April 2024, the US National Oceanic and Atmospheric Administration confirmed the fourth global coral bleaching event on record",
    model:
      "My topic is the health of the world's coral reefs. To understand the findings, you need to know one fact about corals: they get much of their food from tiny algae living inside them. When the water stays too warm for too long, corals expel those algae and turn white. This is called bleaching. Bleached corals are not dead yet. They can recover if the water cools. But if the heat lasts, many of them die. In April 2024, the US National Oceanic and Atmospheric Administration confirmed the fourth global coral bleaching event on record. A global event means bleaching is happening in all major ocean basins at once. The reasoning connects these facts. As ocean heat lasts longer, corals have less time to recover between events. That is why scientists are so concerned.",
  },
  {
    task: "Present research findings to your class: are high school students getting enough sleep?",
    source:
      "Notes:\n- the American Academy of Sleep Medicine recommends 8 to 10 hours a night for teenagers aged 13 to 18\n- the Centers for Disease Control and Prevention reported, from a 2015 national survey, that about 73 percent of US high school students did not get enough sleep on school nights\n- too little sleep is linked with poorer attention, mood and safety",
    model:
      "Today I will present findings on how much high school students sleep. First, the recommendation. The American Academy of Sleep Medicine recommends that teenagers aged thirteen to eighteen sleep eight to ten hours a night. Now, the evidence. Using a national survey from 2015, the Centers for Disease Control and Prevention reported that about 73 percent of high school students in the United States did not get enough sleep on school nights. That is nearly three out of four students. This matters because too little sleep is linked with poorer attention, worse mood and more accidents. I should be careful about one point. These are survey answers, so they depend on students reporting their own sleep. Even so, the size of the gap is large. Most students are getting less sleep than experts recommend.",
  },
  {
    task: "Present research findings to your class: how many adults in the world can read?",
    source:
      "Notes:\n- UNESCO, the United Nations' agency for education, collects literacy data\n- in recent UNESCO figures, more than 85 percent of adults worldwide can read and write\n- that still leaves roughly 750 million adults who cannot\n- about two thirds of them are women\n- in 1900, most adults in the world could not read",
    model:
      "My topic is literacy, the ability to read and write, and how it has changed. The findings come from UNESCO, the United Nations agency for education, which collects literacy data from countries around the world. In 1900, most adults in the world could not read. Today, according to recent UNESCO figures, more than 85 percent of adults can read and write. That is one of the great changes in human history. However, the figures also show what remains. Roughly 750 million adults still cannot read, and about two thirds of them are women. The reasoning behind that last number is important. Where girls have had less access to school, the gap continues into adult life. So the evidence shows real progress, and it also shows exactly where the work is not finished.",
  },
  {
    task: "Present research findings to your class: what happened after wolves returned to Yellowstone?",
    source:
      "Notes:\n- wolves were removed from Yellowstone National Park by the 1920s\n- they were reintroduced in 1995 and 1996\n- elk numbers fell, and some researchers reported that willows and aspens grew back in places\n- other researchers argue that the changes were smaller or had other causes, such as drought and bears\n- scientists still debate how far the effects reach",
    model:
      "Today I will present findings on what happened when wolves returned to Yellowstone National Park. By the 1920s, wolves had been removed from the park. In 1995 and 1996, they were brought back. After that, elk numbers fell, and some researchers reported that trees such as willows and aspens grew back in places where elk had been eating them. This became a famous story: wolves changed a whole landscape. However, the evidence is more complicated. Other researchers argue that the changes were smaller than reported, or that other causes, such as drought and more bears, also played a part. Scientists are still debating how far the effects reach. So the fair conclusion is this. The return of wolves did change Yellowstone, but the popular story may be simpler than the science.",
  },
  {
    task: "Present research findings to your class: are people less likely to help when others are around?",
    source:
      "Notes:\n- John Darley and Bibb Latané, Journal of Personality and Social Psychology, 1968\n- students heard over an intercom what seemed to be another student having a seizure\n- when students believed they were the only listener, most went for help quickly\n- when they believed others were listening too, fewer helped, and they took longer\n- this is called the bystander effect",
    model:
      "My topic is a question about human behavior: are people less likely to help when other people are around? A classic study by John Darley and Bibb Latané, published in 1968, tested this. Students talked with others over an intercom, and during the talk they heard what seemed to be another student having a seizure. When students believed they were the only one listening, most went for help quickly. When they believed others were also listening, fewer of them helped, and those who did took longer. This pattern is called the bystander effect. The researchers' reasoning was that responsibility feels shared in a group, so each person feels less of it. The lesson for us is practical. If you are ever in a crowd when someone needs help, do not assume someone else will act.",
  },
  {
    task: "Present research findings to your class: does listening to Mozart make you smarter?",
    source:
      "Notes:\n- Frances Rauscher and colleagues, Nature, 1993\n- college students who listened to a Mozart sonata did better on a spatial task for a short time afterward\n- the effect lasted only about 10 to 15 minutes\n- the media reported it as Mozart making people smarter\n- later studies and reviews found the effect small or hard to repeat",
    model:
      "You may have heard that listening to Mozart makes you smarter. Today I will present what the research actually found. In 1993, Frances Rauscher and her colleagues published a short study in the journal Nature. College students who listened to a Mozart sonata did better on a spatial reasoning task afterward. But the effect lasted only about ten to fifteen minutes, and the study did not measure general intelligence at all. The media, however, reported it as Mozart making people smarter, and the idea spread quickly. Later studies and reviews found the effect to be small or hard to repeat. So the evidence does not support the popular claim. This case also teaches a wider lesson about research. Before repeating a dramatic finding, check what was actually measured, and whether others have found it too.",
  },
  {
    task: "Present research findings to your class: how much time do teenagers spend online?",
    source:
      "Notes:\n- Pew Research Center, a nonpartisan research organization, surveyed US teens aged 13 to 17 in 2022\n- 46 percent said they were online almost constantly\n- in Pew's 2014-15 survey, the figure was 24 percent\n- YouTube was the platform used by the most teens\n- the survey measures what teens report, not time tracked on devices",
    model:
      "My presentation is about how much time teenagers spend online, and how it has changed. The findings come from Pew Research Center, a nonpartisan research organization, which surveyed American teens aged thirteen to seventeen in 2022. Forty-six percent said they were online almost constantly. That number has nearly doubled. In Pew's survey from 2014 and 2015, it was twenty-four percent. YouTube was the platform used by the most teens. Before we draw conclusions, there is one limit to keep in mind. This survey measures what teens report about themselves. It does not track time on their devices. Still, a change this large is hard to ignore. The finding suggests that being online is no longer an activity teens choose at certain times. For many, it has become a constant background to the day.",
  },
  {
    task: "Present research findings to your class: do people who know less overestimate their skill?",
    source:
      "Notes:\n- Justin Kruger and David Dunning, Journal of Personality and Social Psychology, 1999\n- students took tests of logic, grammar and humor, then estimated how well they had done\n- those who scored lowest greatly overestimated their performance\n- the researchers argued that the skills needed to do well are also needed to judge how well you did\n- this became known as the Dunning-Kruger effect; some researchers argue part of the pattern is a statistical artifact",
    model:
      "Today I will present findings on how well people judge their own skills. In 1999, Justin Kruger and David Dunning published a study in the Journal of Personality and Social Psychology. Students took tests of logic, grammar and humor, and then estimated how well they had done. The students who scored lowest greatly overestimated their performance. Many thought they had done better than average. The researchers' explanation was that the skills you need to do well on a task are the same skills you need to judge how well you did. This became known as the Dunning-Kruger effect. However, some researchers have since argued that part of the pattern is a statistical artifact, something that would appear even without the effect. The finding is still useful as a caution. Feeling confident is not the same as being right.",
  },
  {
    task: "Present research findings to your class: what is happening to the sea ice around Antarctica?",
    source:
      "Notes:\n- the US National Snow and Ice Data Center measures sea ice with satellites, with records since 1979\n- Antarctic sea ice changed little, or grew slightly, for decades\n- in February 2023 it reached the lowest minimum on record\n- the winter maximum in 2023 was also by far the lowest on record\n- scientists are still studying how much of the change is natural variation",
    model:
      "My topic is sea ice around Antarctica, which has surprised scientists in recent years. The data come from the US National Snow and Ice Data Center, which has measured sea ice with satellites since 1979. For decades, Antarctic sea ice changed little, and even grew slightly, unlike the ice in the Arctic. Then, in February 2023, it reached the lowest summer minimum on record. In the winter of 2023, its maximum was also the lowest on record, and by a wide margin. These are clear findings. What they mean is less clear. Scientists are still studying how much of the change is natural variation and how much is caused by warming oceans. An objective summary is this: the drop is real and unusual, and its causes are being actively researched.",
  },
  {
    task: "Present research findings to your class: how has human life expectancy changed?",
    source:
      "Notes:\n- life expectancy is the average number of years a newborn is expected to live\n- Our World in Data, a research project based at the University of Oxford, compiles estimates\n- global life expectancy was about 32 years in 1900\n- it is now over 70 years\n- much of the early rise came from fewer deaths of children, through clean water, vaccines and better nutrition",
    model:
      "Today I will present findings on one of the biggest changes in human history: how long we live. First, a definition. Life expectancy is the average number of years a newborn is expected to live. According to estimates compiled by Our World in Data, a research project based at the University of Oxford, global life expectancy was about thirty-two years in 1900. Today it is over seventy. That means it has more than doubled. It is important to understand why. In 1900, many children died young, and those early deaths pulled the average down. Much of the rise came from fewer deaths of children, thanks to clean water, vaccines and better nutrition. So a low average in the past does not mean everyone died at thirty-two. It means many children never grew up.",
  },
  {
    task: "Present research findings to your class: how much plastic is recycled?",
    source:
      "Notes:\n- the OECD, an international organization of mostly wealthy countries, published its Global Plastics Outlook in 2022\n- only about 9 percent of plastic waste worldwide was recycled\n- about half went to landfills, and about a fifth was mismanaged, for example dumped or burned in the open\n- plastic production roughly doubled between 2000 and 2019",
    model:
      "My presentation is about a question many people assume they know the answer to: how much plastic actually gets recycled? The findings come from the OECD, an international organization of mostly wealthy countries, which published its Global Plastics Outlook in 2022. It found that only about nine percent of plastic waste worldwide was recycled. About half went to landfills, and about a fifth was mismanaged, meaning it was dumped or burned in the open. At the same time, plastic production roughly doubled between 2000 and 2019. Put these findings together, and the reasoning is clear. Recycling alone cannot keep up when production is growing so quickly. This does not mean recycling is useless. It means that using less plastic matters at least as much as recycling what we use.",
  },
  {
    task: "Present research findings to your class: do teachers' expectations affect students?",
    source:
      "Notes:\n- Robert Rosenthal and Lenore Jacobson, Pygmalion in the Classroom, 1968\n- teachers were told that certain students, actually chosen at random, were about to bloom intellectually\n- by the end of the year, some of those students, especially younger ones, showed larger gains on a test\n- the study was criticized for its methods\n- later reviews found that expectation effects are real but usually small",
    model:
      "My topic is whether teachers' expectations can affect how students do. A famous study by Robert Rosenthal and Lenore Jacobson, published in 1968 as Pygmalion in the Classroom, tested this. Teachers were told that certain students were about to bloom intellectually. In fact, those students had been chosen at random. By the end of the year, some of them, especially the younger ones, showed larger gains on a test. The study became famous, but it was also criticized for its methods. Later reviews of many studies found that expectation effects are real but usually small. So an objective conclusion is this. What teachers expect can make a difference, but it is one influence among many, not a force that decides a student's future on its own.",
  },
];

/** talkGrade10 is the talk of grade 10: presenting research findings. */
export const talkGrade10: TalkSpec = {
  id: "presenting-findings-grade-10",
  title: t("Presenting Research Findings", "汇报研究发现"),
  summary: t(
    "Present research findings aloud: name the sources as you speak, give the evidence, reason clearly about what it shows and what it does not, and keep an objective tone suited to your audience.",
    "开口汇报研究发现：讲的时候说出来源，给出证据，清楚地推理它说明了什么、没说明什么，保持适合听众的客观语气。",
  ),
  intro: t(
    "Hana presents: *My topic is whether chewing gum helps memory. A 2002 study by a team in Britain, published in the journal Appetite, found that people who chewed gum remembered more words. But later studies by other teams could not repeat the result. So the evidence is mixed, and we cannot say gum helps.* She names her **sources aloud**, reports the **findings**, reasons about **what they show and what they do not**, and stays **objective**: no *amazing*, no *everyone knows*. Now you will present research findings.",
    "哈娜汇报：*My topic is whether chewing gum helps memory. A 2002 study by a team in Britain, published in the journal Appetite, found that people who chewed gum remembered more words. But later studies by other teams could not repeat the result. So the evidence is mixed, and we cannot say gum helps.* 她**开口说出来源**，汇报**发现**，推理**它们说明了什么、没说明什么**，并保持**客观**：不说 *amazing*，不说 *everyone knows*。现在你来汇报研究发现。",
  ),
  prerequisites: ["citing-in-mla-and-apa", "keeping-an-objective-tone"],
  criteria: ["talk-g10-findings", "talk-g10-evidence", "talk-g10-reasoning", "talk-g10-audience"],
  kp: {
    id: "cite-as-you-speak",
    title: t("Cite as You Speak", "边讲边说明来源"),
    explanation: t(
      "Listeners cannot see a works-cited list, so name sources in the sentence: *In 2006, Henry Roediger and Jeffrey Karpicke published a study in Psychological Science.* Say who did the research, when, and where it appeared, as briefly as you can. Lay out the line of reasoning so listeners can follow it: the question, the method in a sentence, the finding, then what it means. Define a term the audience may not know: *This is called the spacing effect.* Keep an objective tone: report limits and disagreements, and let the evidence, not strong adjectives, carry the weight.\n\n> **Watch out.** Saying more than the study found is a common mistake. If a study measured memory after one week, do not say it proves something about whole school years.",
      "听众看不到参考文献列表，所以要在句子里说出来源：*In 2006, Henry Roediger and Jeffrey Karpicke published a study in Psychological Science.* 尽量简短地说出谁做的研究、什么时候、发表在哪里。把推理的线索摆清楚，让听众跟得上：问题，一句话的方法，发现，然后是它的意义。听众可能不懂的术语要解释：*This is called the spacing effect.* 保持客观语气：说出局限和分歧，让证据而不是强烈的形容词来说话。\n\n> **注意。** 说的比研究发现的更多，是常见的错误。如果一项研究测的是一周后的记忆，就不要说它证明了关于整个学年的事。",
    ),
  },
  question: t(
    "Present the findings aloud in English: name your sources as you speak, give the evidence, explain what it shows and its limits, and keep an objective tone.",
    "用英语开口汇报这些发现：讲的时候说出来源，给出证据，说明它表明了什么以及它的局限，保持客观语气。",
  ),
  bank,
  limits: talkLimits(120, 120),
  check: [
    "Did you name your sources aloud, report the findings accurately, explain what they show and what they do not, define terms your audience may not know, and keep an objective tone?",
    "你开口说出来源了吗？准确汇报发现了吗？说明了它们表明什么、不表明什么吗？解释了听众可能不懂的术语吗？保持客观语气了吗？",
  ],
  anchor: "citing-in-mla-and-apa",
};
