// CET-6 long reading: as in CET-4, statements matched to the lettered paragraphs of a text, here on subjects of
// science, society and the economy in the words of C1. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { type LetteredText, letters, statementItems } from "./cet-4-matching.ts";
import { examTopic, interleave, labelGenerator } from "./kit.ts";

const texts: readonly LetteredText[] = [
  {
    title: "The Gig Economy",
    paragraphs: [
      'A decade ago, few people had heard the phrase "gig economy". Today, millions of workers deliver meals, drive passengers and complete small tasks through apps that match them with customers. They are paid by the job rather than by the hour, and they are usually classed as independent contractors rather than employees.',
      "For many, the appeal lies in flexibility. A student can work between lectures, a parent can choose hours that fit around school, and someone between jobs can earn money immediately without a lengthy application process. Surveys consistently find that a majority of gig workers value being able to decide when, and how much, they work.",
      "The arrangement suits the platforms too. By treating workers as contractors, companies avoid many of the costs that come with employment, such as sick pay, holiday pay and pension contributions. This allows them to offer low prices to customers and to expand rapidly into new cities.",
      "Critics argue that the flexibility is partly an illusion. Algorithms decide which jobs a worker is offered, and those who turn down too many may find that offers dry up. Pay can fall without warning when a platform changes its rates, and workers who are injured on the job may have no income at all while they recover.",
      "Courts and governments in several countries have begun to intervene. Some have ruled that drivers who must follow detailed rules set by a platform are, in effect, employees and are entitled to a minimum wage. Others have created a new middle category of worker with some, but not all, of the rights of employees.",
      "The debate is unlikely to be settled soon, because both sides have a point. What seems clear is that labour laws written for factories and offices fit poorly with work organised by software, and that new rules will be needed if flexibility is not to come at the cost of security.",
    ],
    details: [
      ["Workers who refuse many tasks may be offered fewer in future.", 3, "those who turn down too many may find that offers dry up"],
      ["Some courts have decided that certain drivers should receive at least the legal minimum pay.", 4, "are entitled to a minimum wage"],
      ["Gig work lets people earn without going through a long hiring process.", 1, "without a lengthy application process"],
    ],
    sums: [
      ["Treating workers as contractors keeps costs down for the companies.", 2, "The arrangement suits the platforms too."],
      [
        "Existing labour laws were not designed for work managed by apps.",
        5,
        "labour laws written for factories and offices fit poorly with work organised by software",
      ],
      ["Gig workers are paid per task and are not normally employees.", 0, "They are paid by the job rather than by the hour"],
    ],
  },
  {
    title: "Why False Stories Spread",
    paragraphs: [
      "False stories have always existed, but social media has given them a speed and reach that earlier rumours never had. A misleading claim posted in the morning can be read by millions before lunch, long before anyone has had time to check it.",
      "One large study of stories shared on a social network found that false news travelled further and faster than true news. The researchers concluded that this was not mainly the work of automated accounts; ordinary people were more likely to share falsehoods than facts.",
      "Why should this be? Part of the answer is novelty. False stories tend to be more surprising than true ones, and surprising information grabs attention and invites sharing. They also tend to provoke strong emotions, such as anger or fear, which push people to react before they reflect.",
      "Our own beliefs play a role as well. People are more willing to accept and pass on a claim that fits what they already think, and less likely to question it. Online, where we often follow people who share our views, such claims can circulate for a long time without meeting any challenge.",
      "Correcting false stories is harder than it sounds. A correction rarely travels as far as the original claim, and repeating a myth in order to deny it can make it more familiar and therefore, oddly, more believable. Some researchers recommend leading with the facts rather than with the myth.",
      "A more promising approach may be prevention. Short online games that show people the common tricks used in misleading posts appear to make them better at spotting such posts later. The idea is similar to a vaccine: a small, harmless dose of the technique builds resistance to the real thing.",
    ],
    details: [
      [
        "Repeating a false claim to correct it can make people more likely to believe it.",
        4,
        "repeating a myth in order to deny it can make it more familiar",
      ],
      ["Automated accounts were not the main reason false news spread.", 1, "this was not mainly the work of automated accounts"],
      ["Strong feelings lead people to share before thinking.", 2, "push people to react before they reflect"],
    ],
    sums: [
      ["People readily accept claims that match their existing views.", 3, "Our own beliefs play a role as well."],
      ["Teaching people the tricks of false posts in advance may protect them.", 5, "A more promising approach may be prevention."],
      [
        "Social media lets false stories reach huge numbers of people very quickly.",
        0,
        "social media has given them a speed and reach that earlier rumours never had",
      ],
    ],
  },
  {
    title: "An Ageing World",
    paragraphs: [
      "Across much of the world, populations are growing older. People are living longer, thanks to better medicine and nutrition, while families are having fewer children. In several countries, people over sixty-five already outnumber those under fifteen.",
      "Longer lives are, above all, a triumph. Many older people remain healthy and active well into their seventies, working, volunteering and caring for grandchildren. The common image of old age as a time of weakness and dependence fits a shrinking share of older people.",
      "Nonetheless, an ageing population poses real challenges for public finances. Pensions and health care for the elderly are paid for largely by taxes on people of working age. As the ratio of workers to retirees falls, governments must raise taxes, cut benefits or find other sources of money.",
      "One response has been to raise the age at which people can claim a state pension. Such changes are rarely popular, especially among those in physically demanding jobs, who may find it hard to keep working into their late sixties.",
      "Another is to make better use of older workers. Employers who offer flexible hours, part-time roles and training in new skills often find that older employees are loyal and experienced. Some companies deliberately mix generations in teams so that knowledge passes in both directions.",
      "Cities and homes will also need to adapt. Ramps, benches, clear signs and reliable public transport allow older residents to stay independent for longer. Planners increasingly argue that a city designed for an eighty-year-old works better for everyone, including parents with young children.",
    ],
    details: [
      [
        "In some countries, there are already more people over 65 than children under 15.",
        0,
        "people over sixty-five already outnumber those under fifteen",
      ],
      [
        "Workers with physically hard jobs may struggle with a later pension age.",
        3,
        "who may find it hard to keep working into their late sixties",
      ],
      ["Some firms build teams of different ages so that knowledge is shared.", 4, "Some companies deliberately mix generations in teams"],
    ],
    sums: [
      ["Living longer should be seen mainly as an achievement.", 1, "Longer lives are, above all, a triumph."],
      [
        "Fewer workers for each retired person puts pressure on government budgets.",
        2,
        "an ageing population poses real challenges for public finances",
      ],
      ["Changes to cities that help older people help others too.", 5, "a city designed for an eighty-year-old works better for everyone"],
    ],
  },
  {
    title: "When Antibiotics Stop Working",
    paragraphs: [
      "When antibiotics were introduced in the middle of the twentieth century, they transformed medicine. Infections that had once been a death sentence could be cured in days, and surgery, childbirth and cancer treatment all became far safer.",
      "But bacteria evolve. Each time an antibiotic is used, the bacteria that happen to survive it pass on their resistance. Over time, drugs that once worked reliably begin to fail, and some infections can now be treated by only one or two medicines, or by none at all.",
      "Human behaviour has accelerated the process. Antibiotics are often prescribed for colds and other illnesses caused by viruses, against which they are useless. Patients stop taking them as soon as they feel better instead of finishing the course, and in many countries the drugs can be bought without a prescription.",
      "Farming is another major source of the problem. In some places, large quantities of antibiotics are given to healthy animals to make them grow faster or to prevent disease in crowded conditions. Resistant bacteria can then reach people through food, water and soil.",
      "Developing new antibiotics would help, but few companies are investing in them. A new drug takes years and enormous sums to develop, and because doctors are urged to keep new antibiotics in reserve for the most serious cases, sales are likely to be small. The business case is weak.",
      "Experts therefore call for action on several fronts at once: using existing drugs more carefully, limiting their use in farming, improving hygiene to prevent infections in the first place, and finding new ways to reward companies that develop antibiotics, regardless of how much they sell.",
    ],
    details: [
      [
        "Doctors sometimes give antibiotics for illnesses they cannot cure.",
        2,
        "Antibiotics are often prescribed for colds and other illnesses caused by viruses",
      ],
      [
        "Bacteria that resist drugs can pass from farms to people through what they eat and drink.",
        3,
        "Resistant bacteria can then reach people through food, water and soil.",
      ],
      [
        "New antibiotics are kept back for the worst cases, so they earn little.",
        4,
        "keep new antibiotics in reserve for the most serious cases",
      ],
    ],
    sums: [
      ["Antibiotics once made many areas of medicine much safer.", 0, "they transformed medicine"],
      ["Resistance develops naturally as bacteria survive treatment.", 1, "But bacteria evolve."],
      ["The problem needs several kinds of action at the same time.", 5, "action on several fronts at once"],
    ],
  },
  {
    title: "The Four-Day Week",
    paragraphs: [
      "The five-day working week, with two days of rest, became standard in many countries during the twentieth century. Now a growing number of companies are experimenting with a further step: a four-day week with no loss of pay.",
      "The idea is not simply to work longer hours on fewer days. In most trials, staff work around thirty-two hours instead of forty, and are expected to produce the same results. The bet is that people who are well rested and less stressed will work more efficiently.",
      "Early results have been encouraging. In several large trials, most participating companies reported that productivity stayed the same or rose, while staff reported less exhaustion and better health. The great majority of companies chose to continue with the shorter week after the trial ended.",
      "To make it work, firms often had to rethink how time was spent. Meetings were shortened or cancelled, constant email was discouraged, and periods of uninterrupted work were protected. Many managers said the trial exposed how much time had previously been wasted.",
      "Sceptics point out that the trials involved mostly office-based companies that chose to take part, and may not reflect what would happen elsewhere. In hospitals, schools and shops, where someone must be present at all times, fewer hours per worker could simply mean hiring more staff.",
      "Even so, the experiments have reopened an old question: whether the benefits of rising productivity should come as more money or as more free time. A century ago, the answer was more time, and the shorter week was won. Some economists believe the next step is due.",
    ],
    details: [
      ["In trials, employees usually work about thirty-two hours a week.", 1, "staff work around thirty-two hours instead of forty"],
      [
        "Most companies kept the four-day week once the experiment was over.",
        2,
        "The great majority of companies chose to continue with the shorter week after the trial ended.",
      ],
      [
        "Workplaces that must always be staffed might need more employees.",
        4,
        "fewer hours per worker could simply mean hiring more staff",
      ],
    ],
    sums: [
      ["Companies had to change how they used working time.", 3, "To make it work, firms often had to rethink how time was spent."],
      [
        "The trials raise the question of whether gains should bring money or leisure.",
        5,
        "whether the benefits of rising productivity should come as more money or as more free time",
      ],
      ["Some firms are testing a shorter week at full pay.", 0, "a four-day week with no loss of pay"],
    ],
  },
  {
    title: "Bringing Nature Back",
    paragraphs: [
      "For most of the last century, conservation meant protecting what was left: drawing lines around forests and wetlands and keeping people out. In recent decades a bolder idea has gained ground. Known as rewilding, it aims not just to protect nature but to restore it.",
      "Rewilding often begins with animals. Large animals such as wolves, beavers and bison shape the land around them in ways that benefit many other species. Beavers, for instance, build dams that create ponds, slow floods and provide homes for fish, insects and birds.",
      "The return of wolves to one famous national park is often cited as an example. With wolves present, deer changed their behaviour and avoided certain valleys, allowing young trees to grow again along the rivers. Some scientists caution, however, that the story is more complex than the popular version suggests.",
      "Rewilding is not without conflict. Farmers worry about the loss of livestock to predators, and landowners may resent restrictions on how they use their land. Successful projects usually involve local communities from the start and compensate those who suffer losses.",
      "Supporters argue that rewilding can also bring economic benefits. Wild places attract visitors who spend money in nearby villages, and restored wetlands and forests store carbon and reduce the risk of flooding downstream, saving money that would otherwise be spent on defences.",
      "Not every place can or should be returned to wilderness. But even small steps, such as letting a strip of farmland grow wild or removing an old dam from a river, can bring surprising numbers of species back within a few years.",
    ],
    details: [
      ["Beaver dams can reduce flooding.", 1, "build dams that create ponds, slow floods"],
      [
        "Some experts warn that a well-known success story has been simplified.",
        2,
        "the story is more complex than the popular version suggests",
      ],
      ["Restored land can reduce the money needed for flood protection.", 4, "saving money that would otherwise be spent on defences"],
    ],
    sums: [
      ["Rewilding goes further than older ways of protecting nature.", 0, "it aims not just to protect nature but to restore it"],
      ["Rewilding projects can cause disputes with people who live nearby.", 3, "Rewilding is not without conflict."],
      ["Modest changes can quickly bring wildlife back.", 5, "even small steps"],
    ],
  },
  {
    title: "The Price of Free Services",
    paragraphs: [
      "Search engines, social networks, maps and email are among the most useful tools ever invented, and most of them cost their users nothing. Yet the companies behind them are among the most valuable in the world. The explanation lies in data.",
      "Every search, click and purchase reveals something about the person who makes it. Companies collect this information and use it to build detailed profiles of their users' interests, habits and even moods, which allow advertisers to target their messages with great precision.",
      "Many users accept this exchange willingly, or say they do. They value the services and believe they have nothing to hide. Surveys, however, show that most people do not read the terms they agree to and have little idea how much is known about them.",
      "Privacy advocates warn of risks beyond advertising. Data can be stolen in security breaches, sold to other companies or used to make decisions about loans, insurance or jobs in ways that people cannot see or challenge. Information shared casually today may be used in unexpected ways years later.",
      "In response, some governments have passed laws requiring companies to explain clearly what data they collect, to ask for consent and to delete information on request. Companies that break the rules can face large fines, though critics say enforcement has been slow.",
      "Ultimately, the question is what kind of bargain societies want to strike. Some propose that users should be able to pay a small fee for services without tracking. Others believe that data about individuals should be treated as their property, to be shared only on their own terms.",
    ],
    details: [
      ["Few people actually read the conditions they accept.", 2, "most people do not read the terms they agree to"],
      ["Personal data may be used to decide whether someone gets a loan.", 3, "used to make decisions about loans, insurance or jobs"],
      ["Some laws give people the right to have their data removed.", 4, "delete information on request"],
    ],
    sums: [
      ["Free services make money from information about their users.", 0, "The explanation lies in data."],
      [
        "Companies build detailed pictures of users to help advertisers.",
        1,
        "build detailed profiles of their users' interests, habits and even moods",
      ],
      ["Societies must decide what deal they want over personal data.", 5, "what kind of bargain societies want to strike"],
    ],
  },
  {
    title: "Science by Everyone",
    paragraphs: [
      "Science is often imagined as the work of experts in laboratories. Yet some of the most useful data in fields such as ecology and astronomy are now collected by ordinary people, in projects known as citizen science.",
      "The idea is not new. For more than a century, bird watchers have counted birds on a particular day each winter, producing one of the longest records of wildlife populations in existence. What has changed is the scale: smartphones and the internet allow millions of people to take part.",
      "Volunteers photograph plants and insects, record the arrival of spring flowers, measure rainfall in their gardens and classify images of distant galaxies on their computers. In one online project, volunteers have classified millions of galaxies, a task that would have taken professional astronomers many years.",
      "Scientists were initially sceptical about the quality of data gathered by amateurs. Studies have shown, however, that with clear instructions and simple checks, volunteers can be as accurate as professionals for many tasks, and their numbers allow them to cover areas that no research team could reach.",
      "Citizen science benefits the volunteers too. Participants report learning a great deal about the subjects they study, and many say they feel more connected to nature or more confident in their ability to understand science. Some go on to study the subject formally.",
      "There are limits. Volunteers tend to record what is easy to see and to visit places that are easy to reach, which can bias the data. Projects must be carefully designed to correct for this. Used wisely, however, citizen science extends the reach of research far beyond what professionals alone could achieve.",
    ],
    details: [
      ["Bird watchers have kept counts for over a hundred years.", 1, "For more than a century, bird watchers have counted birds"],
      ["Volunteers in one project sorted millions of pictures of galaxies.", 2, "volunteers have classified millions of galaxies"],
      ["Some volunteers later take up formal study of the subject.", 4, "Some go on to study the subject formally."],
    ],
    sums: [
      ["Data from amateurs can be as reliable as experts' data.", 3, "volunteers can be as accurate as professionals for many tasks"],
      ["Volunteer data can be uneven, so projects must allow for this.", 5, "There are limits."],
      [
        "Ordinary people now collect much scientific data.",
        0,
        "some of the most useful data in fields such as ecology and astronomy are now collected by ordinary people",
      ],
    ],
  },
  {
    title: "The Attention Economy",
    paragraphs: [
      "In a world of abundant information, the scarce resource is attention. This observation, made by an economist decades ago, has become the business model of much of the internet: apps and websites compete not for our money directly but for our time.",
      "To win that competition, designers use techniques drawn from psychology. Feeds that never end remove natural stopping points. Notifications arrive at unpredictable moments, which makes checking for them more compelling, in the same way that unpredictable rewards keep people playing slot machines.",
      "The effects on users are debated. Some studies link heavy use of social media with anxiety and poor sleep, particularly among teenagers, while others find the effects small and dependent on how the platforms are used. Researchers agree that more evidence is needed.",
      "What is less disputed is that constant interruptions harm concentration. Even a brief glance at a phone can break the train of thought, and it may take many minutes to return fully to a demanding task. Knowledge workers, in particular, report spending their days in fragments.",
      "Some former designers of these technologies have become their critics, arguing that products should be built to respect users' time rather than to capture as much of it as possible. A few companies now offer tools that show how long people spend on an app and let them set limits.",
      "Individuals can also take steps: turning off non-essential notifications, keeping phones out of the bedroom and setting aside periods for focused work. Such habits are simple to describe but hard to keep, precisely because the products are designed to make them hard.",
    ],
    details: [
      [
        "Unpredictable alerts work like the rewards of gambling machines.",
        1,
        "in the same way that unpredictable rewards keep people playing slot machines",
      ],
      [
        "After looking at a phone, it can take a long time to concentrate fully again.",
        3,
        "it may take many minutes to return fully to a demanding task",
      ],
      ["Some apps now let users see and limit their time on them.", 4, "let them set limits"],
    ],
    sums: [
      ["Online businesses compete for people's time and attention.", 0, "the scarce resource is attention"],
      ["The evidence on harm to users' well-being is still mixed.", 2, "The effects on users are debated."],
      ["Good habits help but are hard to keep because of how apps are designed.", 5, "Such habits are simple to describe but hard to keep"],
    ],
  },
  {
    title: "Learning a Language as an Adult",
    paragraphs: [
      "It is widely believed that children learn languages effortlessly while adults struggle. There is some truth in this, but the full picture is more interesting, and more encouraging for adult learners.",
      "Children do have one clear advantage: accent. Those who begin a language young are far more likely to sound like native speakers. Studies of grammar suggest an advantage for early starters too, though it emerges only after many years of exposure.",
      "In the short term, however, adults often learn faster. They can understand explanations of grammar, use reading to expand their vocabulary and apply strategies they have developed in other areas of learning. In classroom studies, older learners frequently overtake younger ones in the first months.",
      "The difference lies partly in circumstances. A young child abroad is surrounded by the language all day, at school and at play, for years. An adult learner may manage a few hours a week, squeezed between work and family. Given the same amount of exposure, the gap narrows considerably.",
      "Motivation matters a great deal. Adults who learn a language for a clear purpose, such as a job, a partner or a move abroad, tend to persist and progress further than those who study out of vague interest. Using the language for real communication, rather than only practising it, also speeds progress.",
      "The conclusion for adult learners is not that it is too late but that they should play to their strengths: use their ability to analyse, read widely, seek out conversation and accept that a foreign accent is no barrier to being understood.",
    ],
    details: [
      [
        "Young starters are more likely to speak with a native accent.",
        1,
        "Those who begin a language young are far more likely to sound like native speakers.",
      ],
      [
        "Adults learning in classes often get ahead of children at first.",
        2,
        "older learners frequently overtake younger ones in the first months",
      ],
      ["Adult learners usually have only a few hours each week for study.", 3, "may manage a few hours a week"],
    ],
    sums: [
      [
        "The common belief about age and language learning is only partly true.",
        0,
        "There is some truth in this, but the full picture is more interesting",
      ],
      ["A real reason for learning helps adults make more progress.", 4, "Motivation matters a great deal."],
      ["Adults should use their own advantages as learners.", 5, "they should play to their strengths"],
    ],
  },
];

const question = t(
  "Which paragraph, **A** to **F**, does the statement below the text come from? A paragraph may give more than one statement, or none.",
  "短文下方的这句话出自哪一段，**A** 到 **F**？一段可能对应不止一句，也可能一句都不对应。",
);

/** cet6Matching is the long reading of CET-6: matching statements to paragraphs. */
export const cet6Matching: TopicDef = examTopic({
  id: "cet-6-paragraph-matching",
  title: t("CET-6 Long Reading", "六级长篇阅读"),
  summary: t(
    "Find the paragraph that a statement comes from in the longer texts of CET-6 on science, society and the economy: first statements of a detail, then statements that sum up.",
    "在六级关于科学、社会和经济的较长文章中，找出句子出自哪一段：先是细节句，再是概括句。",
  ),
  intro: t(
    "The method is that of CET-4, but the statements change more of the wording and often join two ideas of one paragraph. Expect few shared words: match the meaning.",
    "方法与四级相同，但六级的句子改写得更多，还常把一段中的两个意思合在一起。不要指望有相同的词：要对应意思。",
  ),
  strand: "reading",
  prerequisites: ["cet-4-paragraph-matching"],
  encompasses: [{ topic: "cet-4-paragraph-matching", weight: 0.3 }],
  xp: 12,
  points: [
    point(
      "cet-6-matching-details",
      t("Details in other words", "改写的细节"),
      t(
        "At this level a statement may turn a whole sentence around: a passive for an active, a noun for a verb, *more than a century* for *over a hundred years*. Decide what the statement claims, then look for the paragraph where that claim is made, whatever its words.\n\n> **Watch out.** Numbers and names are the fastest way in, but check the claim around them: a paragraph may give the same number for a different point.",
        "在这个级别，句子可能把原句整个改写：主动换成被动，动词换成名词，*more than a century* 换成 *over a hundred years*。先弄清句子说的是什么，再找表达这一意思的段落，不管它用的是什么词。\n\n> **注意。** 数字和名称是最快的切入点，但要核对它们周围的意思：同一个数字可能出现在讲别的要点的段落里。",
      ),
      labelGenerator(question, [...letters], interleave(texts.map((text) => statementItems(text, "detail")))),
    ),
    point(
      "cet-6-matching-sums",
      t("The point of a paragraph", "段落要点"),
      t(
        "A statement that sums up gives a paragraph's point, which is often in its first sentence but sometimes only in its last. Before reading the statements, note each paragraph's point in three or four words; the statements are then quick to place.\n\n> **Watch out.** Two paragraphs may share a subject but make different points, one the problem and one the answer: match the point, not the subject.",
        "概括句给出的是一段的要点，它常在首句，有时却只在尾句。读句子之前，先用三四个词记下每段的要点，这样放置句子就很快。\n\n> **注意。** 两段可能话题相同而要点不同，一段讲问题，一段讲对策：要对应要点，而不是话题。",
      ),
      labelGenerator(question, [...letters], interleave(texts.map((text) => statementItems(text, "sum")))),
    ),
  ],
});
