// CET-4 long reading: a text of about 1,000 words in lettered paragraphs and ten statements, each to be matched to
// the paragraph it comes from; a paragraph may give two statements or none. Here each text has six shorter paragraphs
// and six statements, three of a detail and three that sum up a paragraph. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type LabelledItem, labelGenerator } from "./kit.ts";

/** Statement is a statement of a lettered text: what it says, the index of its paragraph and the words it rests on. */
export type Statement = readonly [statement: string, paragraph: number, evidence: string];

/** LetteredText is a text of six paragraphs with statements of a detail and statements that sum up a paragraph. */
export interface LetteredText {
  readonly title: string;
  readonly paragraphs: readonly string[];
  readonly details: readonly Statement[];
  readonly sums: readonly Statement[];
}

/** letters are the labels of the paragraphs. */
export const letters = ["A", "B", "C", "D", "E", "F"] as const;

const shown = (text: LetteredText, statement: string) =>
  `**${text.title}**\n\n${text.paragraphs.map((p, i) => `**${letters[i]}** ${p}`).join("\n\n")}\n\n**Statement:** ${statement}`;

/** statementItems turns the statements of a text into items, after checking that each rests on its paragraph. */
export function statementItems(text: LetteredText, kind: "detail" | "sum"): readonly LabelledItem[] {
  return (kind === "detail" ? text.details : text.sums).map(([statement, at, evidence]) => {
    if (!text.paragraphs[at]?.includes(evidence)) throw new Error(`"${evidence}" is not in paragraph ${at} of ${text.title}`);
    const letter = letters[at] as string;
    return {
      shown: shown(text, statement),
      right: at,
      whyNot: (label: number) =>
        kind === "detail"
          ? t(
              `Paragraph ${letters[label]} may share a word with the statement, but it does not give this detail. Find the sentence that says the same thing in other words.`,
              `段落 ${letters[label]} 也许和这句话有相同的词，但没有给出这个细节。要找用别的说法表达同一意思的句子。`,
            )
          : t(
              `Paragraph ${letters[label]} has its own point; the statement sums up another paragraph. Ask what all the sentences of a paragraph say together.`,
              `段落 ${letters[label]} 讲的是别的内容；这句话概括的是另一段。要问一段中所有句子合起来说了什么。`,
            ),
      solution:
        kind === "detail"
          ? t(
              `Paragraph ${letter} says: "${evidence}" The statement gives this detail in other words.\n\n**Check.** Put the statement beside that sentence: they match in who, what and how much, not only in a shared word.`,
              `段落 ${letter} 说："${evidence}" 这句话用别的说法表达了这个细节。\n\n**检验。** 把这句话和原句放在一起比较：两者在谁、什么、多少上都一致，而不只是有一个相同的词。`,
            )
          : t(
              `Paragraph ${letter} as a whole makes this point; its key sentence is: "${evidence}" The statement sums it up.\n\n**Check.** Every sentence of paragraph ${letter} supports the statement, not just one of them.`,
              `段落 ${letter} 整段都在表达这个意思，关键句是："${evidence}" 这句话是对它的概括。\n\n**检验。** 段落 ${letter} 的每一句都支持这句话，而不只是其中一句。`,
            ),
    };
  });
}

const texts: readonly LetteredText[] = [
  {
    title: "Part-Time Jobs at University",
    paragraphs: [
      "For many university students, a part-time job is now as normal as attending lectures. Some work in cafes or shops near the campus, others tutor school pupils in the evenings, and a growing number find short tasks online. Surveys at several universities suggest that more than half of all students do some paid work during term time.",
      "The most obvious reason is money. Living costs in big cities have risen faster than the support most families can give, and students who pay their own rent or phone bills feel they have little choice. For some, the job is also a way to avoid borrowing money that they would have to pay back after graduation.",
      "Yet money is not the whole story. Many students say they want experience that will look good to employers. A student who has served customers, managed a small team or handled complaints can show skills that grades alone cannot prove, and some companies now ask about work experience in their first interview.",
      "Part-time work can also teach lessons that classrooms do not. Students learn to arrive on time, to follow instructions and to deal politely with difficult people. One student who worked in a hotel said the job taught her more about patience than any book she had read.",
      "However, the benefits have limits. Students who work more than about fifteen hours a week often report that they are tired in class and fall behind with reading. Some miss lectures to take extra shifts, and their marks suffer. Teachers worry that the short-term gain of a wage may cost students the long-term value of their degree.",
      "The answer, most advisers agree, is balance. A job of a few hours a week, ideally one connected to a student's future career, brings most of the benefits with few of the costs. Universities can help by offering jobs on campus, such as work in libraries and laboratories, whose hours fit around lectures.",
    ],
    details: [
      [
        "Some students work so that they will not end up in debt after they graduate.",
        1,
        "avoid borrowing money that they would have to pay back after graduation",
      ],
      ["Working in a hotel made one student more patient.", 3, "the job taught her more about patience than any book she had read"],
      ["Jobs inside the university can be arranged around students' classes.", 5, "whose hours fit around lectures"],
    ],
    sums: [
      ["Paid work while studying has become common among students.", 0, "a part-time job is now as normal as attending lectures"],
      [
        "Work experience can show employers abilities that marks do not.",
        2,
        "Many students say they want experience that will look good to employers.",
      ],
      ["Working too many hours can harm students' studies.", 4, "However, the benefits have limits."],
    ],
  },
  {
    title: "Learning Online",
    paragraphs: [
      "Ten years ago, a university course was something you attended in a room with a teacher. Today, millions of people follow courses on their phones and laptops, from short lessons in cooking to full degrees in engineering. The change began slowly, but it sped up sharply when schools around the world had to close their doors during the pandemic.",
      "The greatest advantage of online learning is freedom. Learners can study at any hour, repeat a difficult lecture as often as they like and move quickly through parts they already understand. For people with jobs or young children, this freedom may be the only way they can study at all.",
      "Online courses can also reach people that universities never could. A farmer in a mountain village can attend a lecture by a famous professor without travelling to the city. Courses are often free or cheap, which opens education to people who could never pay the cost of a campus degree.",
      "But studying alone is hard. Without classmates beside them and a teacher watching, many learners lose interest. Some studies of free online courses found that only a small share of those who signed up reached the final lesson. Learners who succeed are usually those who set fixed times for study and stick to them.",
      "Another problem is that some skills are difficult to learn through a screen. A nurse must practise on real patients, and a chemist needs a laboratory. Teachers also say that discussion online, where people take turns to speak and often turn off their cameras, is rarely as lively as discussion in a room.",
      "For these reasons, many universities now mix the two forms. Students watch lectures online at their own pace and then meet in small groups to discuss, practise and ask questions. This blended model, its supporters argue, keeps the freedom of online study while saving what is most valuable about learning together.",
    ],
    details: [
      ["Learners can watch a hard lecture again as many times as they need.", 1, "repeat a difficult lecture as often as they like"],
      [
        "Few of the people who join free online courses finish them.",
        3,
        "only a small share of those who signed up reached the final lesson",
      ],
      ["People taking part in online discussions often switch their cameras off.", 4, "often turn off their cameras"],
    ],
    sums: [
      [
        "Online courses bring education to people far from universities or with little money.",
        2,
        "Online courses can also reach people that universities never could.",
      ],
      ["Combining online and classroom study keeps the best of both.", 5, "many universities now mix the two forms"],
      [
        "Learning on screens grew from a slow start to a sudden rise.",
        0,
        "it sped up sharply when schools around the world had to close their doors",
      ],
    ],
  },
  {
    title: "Gardens on City Roofs",
    paragraphs: [
      "Look down from a tall building in many cities today and you may see something surprising: vegetables, flowers and even small trees growing on the roofs below. Roof gardens, once rare, have spread quickly over the past twenty years, from New York to Singapore to Shanghai.",
      "Their supporters point first to the climate. A roof covered in plants stays far cooler in summer than one of bare concrete, and the rooms below need less air conditioning. When many buildings in an area have green roofs, the whole neighbourhood can become slightly cooler on hot days.",
      "Green roofs also help with heavy rain. Instead of running straight off the roof and into the drains, much of the water is held by the soil and the plants and released slowly. In cities whose drains often overflow during storms, this can reduce flooding in the streets.",
      "There are benefits for wildlife and for people too. Bees and birds find food on roofs where there was none before. Office workers who can take a break in a roof garden say they feel calmer, and some schools use their roofs to teach pupils how food is grown.",
      "Building a roof garden is not simple, however. Soil and water are heavy, so engineers must first check that the roof is strong enough. Roofs must be protected from leaks, and plants need regular care. All this makes green roofs more expensive than ordinary ones, at least at the start.",
      "Some cities have decided the benefits are worth the cost. They offer money to owners who plant their roofs, and a few now require green roofs on large new buildings. As more roofs turn green, builders gain experience, and the price is slowly falling.",
    ],
    details: [
      ["Rainwater kept by roof plants leaves them gradually.", 2, "held by the soil and the plants and released slowly"],
      [
        "Before a garden is built, experts must make sure the roof can carry the weight.",
        4,
        "engineers must first check that the roof is strong enough",
      ],
      ["Some city governments pay building owners to put plants on their roofs.", 5, "They offer money to owners who plant their roofs"],
    ],
    sums: [
      ["Roof gardens make buildings and whole areas cooler.", 1, "Their supporters point first to the climate."],
      ["Roof gardens are good for animals and for people's well-being.", 3, "There are benefits for wildlife and for people too."],
      [
        "Plants on roofs have become a common sight in many cities.",
        0,
        "Roof gardens, once rare, have spread quickly over the past twenty years",
      ],
    ],
  },
  {
    title: "Why Students Lose Sleep",
    paragraphs: [
      "Ask a group of college students how much they slept last night, and few will say eight hours. Many go to bed after midnight and get up early for classes, and some sleep less than six hours on most nights. Doctors say that young adults need seven to nine hours to stay healthy.",
      "Part of the reason is the body itself. In the teenage years, the body clock moves later, so young people naturally feel sleepy later at night than children or older adults. Early morning classes go against this clock, and students drag themselves out of bed before their bodies are ready.",
      "Screens make matters worse. Many students check messages, watch videos or play games in bed. The bright light of a phone tells the brain that it is still day, and the content itself keeps the mind active. One message often leads to another, and an hour can pass without the student noticing.",
      "Lack of sleep has a price. Tired students find it harder to pay attention and to remember what they learned. They are more likely to feel anxious or low, and they catch colds more easily. Some even fall asleep at the wheel when driving home late at night.",
      "Students often believe they can make up for lost sleep at the weekend. Sleeping late on Saturday and Sunday does help a little, but it also pushes the body clock even later, so that Monday morning feels harder still. Experts compare this to flying across time zones every week.",
      "The best advice is simple, if not always easy. Go to bed and get up at about the same time every day, keep phones out of reach at night, and avoid coffee in the late afternoon. Some universities have also moved their first classes later, and students there report feeling more awake.",
    ],
    details: [
      [
        "Light from a phone screen makes the brain think it is daytime.",
        2,
        "The bright light of a phone tells the brain that it is still day",
      ],
      [
        "Experts say sleeping in at weekends is like taking a long flight every week.",
        4,
        "Experts compare this to flying across time zones every week.",
      ],
      ["Students at some universities feel more alert since classes began later.", 5, "students there report feeling more awake"],
    ],
    sums: [
      ["Young people's bodies are made to fall asleep later than other people's.", 1, "Part of the reason is the body itself."],
      ["Too little sleep harms learning, mood and health.", 3, "Lack of sleep has a price."],
      ["Most students sleep less than doctors advise.", 0, "few will say eight hours"],
    ],
  },
  {
    title: "Shared Bikes",
    paragraphs: [
      "A few years ago, brightly colored bikes suddenly appeared on street corners across Chinese cities. Anyone with a smartphone could unlock one by scanning a code, ride it across town and leave it near their destination. Within months, millions of people were using them every day.",
      "For short trips, the bikes solved a real problem. Many people live or work a little too far from a subway station to walk comfortably. A shared bike covers that last kilometre quickly and cheaply, and it saves the time spent waiting for a bus.",
      "The bikes also brought benefits to the city as a whole. Each trip by bike instead of by car means less traffic and cleaner air, and many riders said they enjoyed the exercise. Some people who had not cycled for years rediscovered the pleasure of riding.",
      "But growth came too fast. Companies competing for customers put far more bikes on the streets than were needed. Bikes blocked pavements, piled up outside stations and were thrown into rivers. Some companies ran out of money and disappeared, leaving users unable to get back the deposits they had paid.",
      "Cities responded with rules. They limited how many bikes each company could place, marked areas where bikes must be parked and fined users who left them elsewhere. Companies began to use maps on their apps to guide riders to the right places.",
      "Today the shared bike is a normal part of city life, though in smaller numbers than at its peak. Its story shows both the power of a simple idea and the need for planning when a new service spreads faster than the rules that govern it.",
    ],
    details: [
      ["Users could start a ride simply by scanning a code with their phones.", 0, "unlock one by scanning a code"],
      [
        "Some riders took up cycling again after a long break.",
        2,
        "Some people who had not cycled for years rediscovered the pleasure of riding.",
      ],
      ["Riders who parked in the wrong place could be made to pay.", 4, "fined users who left them elsewhere"],
    ],
    sums: [
      [
        "Shared bikes are useful for the short distance between home and the subway.",
        1,
        "For short trips, the bikes solved a real problem.",
      ],
      ["Too many bikes caused disorder and some companies failed.", 3, "But growth came too fast."],
      [
        "The story teaches that new services need planning.",
        5,
        "the need for planning when a new service spreads faster than the rules that govern it",
      ],
    ],
  },
  {
    title: "The Problem with Plastic",
    paragraphs: [
      "Plastic is everywhere in modern life. It wraps our food, holds our drinks, forms our phones and fills our cupboards. It is cheap, light and strong, which is exactly why it became so popular, and exactly why it has become such a problem.",
      "Most plastic is used only once. A bottle may be in our hands for ten minutes before it is thrown away, yet it can stay in the environment for hundreds of years. Only a small part of the plastic ever made has been recycled; much of the rest lies in rubbish sites or has escaped into nature.",
      "The oceans have suffered most. Rivers carry plastic waste into the sea, where currents gather it into huge floating areas. Seabirds and turtles mistake pieces of plastic for food, and many die with their stomachs full of it.",
      "As plastic breaks down, it becomes tiny pieces, smaller than a grain of rice. Scientists have found these pieces in sea salt, in tap water and even in the air. They are still studying what this means for human health, but many are concerned.",
      "Governments have begun to act. Many countries charge for plastic bags in shops or have banned them, and some have banned plastic straws and cups. Companies are designing packaging that can be reused or that breaks down safely, though these materials often cost more.",
      "Individuals can help too. Carrying a cloth bag and a water bottle, saying no to plastic straws and sorting rubbish properly may seem like small steps. But when millions of people take them, the amount of plastic reaching the sea can fall a great deal.",
    ],
    details: [
      ["Plastic pieces have been discovered even in the air we breathe.", 3, "even in the air"],
      ["Sea animals sometimes eat plastic, thinking it is food.", 2, "mistake pieces of plastic for food"],
      ["New kinds of packaging are often more expensive than plastic.", 4, "these materials often cost more"],
    ],
    sums: [
      ["The qualities that made plastic popular also made it a problem.", 0, "exactly why it has become such a problem"],
      ["Plastic is used briefly but lasts for centuries.", 1, "Most plastic is used only once."],
      ["Small personal actions can add up to a big difference.", 5, "Individuals can help too."],
    ],
  },
  {
    title: "Volunteer Teachers in the Countryside",
    paragraphs: [
      "Every summer, thousands of Chinese university students leave their campuses for villages in the mountains and the west of the country. They go to teach in rural schools, where there are often too few teachers and where some subjects, such as English, art and music, may hardly be taught at all.",
      "For the children, the volunteers bring new subjects and new ideas. A student from a big city can tell pupils about life far beyond their village, about jobs they had never heard of and about the universities they might one day attend. Many pupils say these talks made them work harder.",
      "The volunteers often gain as much as they give. Living in a village without the comforts of the city, they learn to cope with simple food, cold water and long walks. Many say they return home more grateful for their own education and clearer about what they want to do in life.",
      "Yet short visits have limits. A volunteer who stays for a few weeks cannot replace a teacher who stays for years. Children may grow attached to a young teacher and feel sad when the summer ends, and lessons can lack continuity when each group of volunteers starts again from the beginning.",
      "Some programmes have responded by asking volunteers to stay longer, sometimes for a full year, and by working closely with local teachers. Others train volunteers before they leave, so that their lessons fit the school's own plan instead of repeating what the pupils already know.",
      "Experts agree that the long-term answer is to make rural teaching an attractive career, with better pay and housing. Until then, volunteers fill an important gap, and the best programmes show how short visits can support, rather than replace, the work of local schools.",
    ],
    details: [
      ["Some subjects are barely taught in rural schools.", 0, "may hardly be taught at all"],
      ["Children can become sad when a volunteer teacher leaves.", 3, "feel sad when the summer ends"],
      ["Some volunteers are trained so that their lessons follow the school's plan.", 4, "so that their lessons fit the school's own plan"],
    ],
    sums: [
      ["Volunteers widen the world of the children they teach.", 1, "For the children, the volunteers bring new subjects and new ideas."],
      ["Volunteering changes the volunteers themselves.", 2, "The volunteers often gain as much as they give."],
      [
        "Lasting change depends on making rural teaching a good job.",
        5,
        "the long-term answer is to make rural teaching an attractive career",
      ],
    ],
  },
  {
    title: "Do We Still Read Books?",
    paragraphs: [
      "It is often said that young people no longer read. They spend hours on their phones, the argument goes, scrolling through short posts and videos, and have lost the patience for a long book. Libraries are quieter than they were, and some bookshops have closed.",
      "The truth is more complicated. Young people today probably read more words than any earlier generation; they simply read them on screens and in short pieces. Messages, news, comments and online stories all involve reading, even if they do not look like a book.",
      "What has changed is the kind of reading. Researchers say screen reading tends to be fast and jumpy: the eye moves quickly down the page, looking for key words, and the reader often switches to another task. This is useful for finding information but less suited to following a long argument or story.",
      "Deep reading, by contrast, takes time and attention. When we follow a novel over many hours, we learn to see the world through other people's eyes. Some studies suggest that people who read fiction regularly are better at understanding other people's feelings.",
      "Paper books still have loyal readers. Many people say they remember more from a printed page and find it easier to concentrate without notifications. Sales of printed books have stayed steady in several countries, and some young readers share their favourite books online, creating new fans for old titles.",
      "The challenge, then, is not to choose between screens and books but to keep both kinds of reading alive. Schools can set time aside for quiet reading, families can keep books at home, and readers of every age can switch off their phones for an hour and give a good book their full attention.",
    ],
    details: [
      ["Some shops that sold books have shut down.", 0, "some bookshops have closed"],
      [
        "Regular readers of novels may understand others' emotions better.",
        3,
        "people who read fiction regularly are better at understanding other people's feelings",
      ],
      ["Young people recommend books on the internet, bringing old books new readers.", 4, "creating new fans for old titles"],
    ],
    sums: [
      ["Young people read a great deal, but mostly on screens.", 1, "The truth is more complicated."],
      ["Reading on screens is quick and broken, good for facts but not long texts.", 2, "What has changed is the kind of reading."],
      ["We should keep both screen reading and book reading.", 5, "keep both kinds of reading alive"],
    ],
  },
  {
    title: "Robots in the Workplace",
    paragraphs: [
      "Robots have worked in factories for decades, welding cars and moving heavy parts. What is new is that machines are now entering offices, hospitals, shops and warehouses, doing tasks that once seemed to need a human being.",
      "Many people fear that robots will take their jobs. History offers some comfort. When machines replaced farm workers in the last century, people moved into factories and offices, and new kinds of work appeared that no one had imagined before.",
      "Still, the change can be painful for those it affects. A worker who has packed boxes for twenty years may not easily become a computer programmer. Without help to learn new skills, some workers may be left behind, even if the economy as a whole grows.",
      "Robots are best at tasks that are repeated again and again in the same way. They struggle with work that needs creativity, judgement or care for other people. A robot can carry medicine around a hospital, but it cannot comfort a frightened patient.",
      "For this reason, many experts expect people and machines to work side by side. In some warehouses, robots bring shelves to workers, who then pick the goods by hand. Doctors use computer programs to study scans, but they make the final decisions themselves.",
      "Preparing for this future means changing education. Schools will need to teach not only facts but also the skills robots lack: solving new problems, working in teams and communicating well. Adults, too, may need to keep learning throughout their working lives.",
    ],
    details: [
      ["A long-time packing worker may find it hard to switch to programming.", 2, "may not easily become a computer programmer"],
      ["In some warehouses, machines carry shelves to the people who pick the items.", 4, "robots bring shelves to workers"],
      ["Machines can move medicine but cannot calm a scared patient.", 3, "it cannot comfort a frightened patient"],
    ],
    sums: [
      ["The past suggests that new technology creates new jobs.", 1, "History offers some comfort."],
      ["Education must change to teach what machines cannot do.", 5, "Preparing for this future means changing education."],
      [
        "Robots have moved beyond factories into many other workplaces.",
        0,
        "machines are now entering offices, hospitals, shops and warehouses",
      ],
    ],
  },
  {
    title: "Saving Old Neighbourhoods",
    paragraphs: [
      "In many fast-growing cities, old neighbourhoods have disappeared under new roads, towers and shopping centres. Narrow streets, courtyard houses and small family shops have given way to wide avenues and glass buildings, and with them has gone a way of life.",
      "Those who want to save old areas argue that they hold a city's memory. Their buildings show how people lived, worked and celebrated in the past. Once they are gone, they cannot be brought back, and the city loses part of what makes it different from every other.",
      "Old neighbourhoods also have a social value. Neighbours who have lived side by side for decades know and help one another. Elderly residents can buy food from shops within walking distance, and children play safely in lanes where cars rarely pass.",
      "On the other hand, many old houses are in poor condition. Some lack proper kitchens or bathrooms, and their wiring may be dangerous. Residents who have lived without these comforts for years are often glad to move to modern flats, and cities need land for growing populations.",
      "A middle way is possible. Some cities now repair old buildings instead of knocking them down, adding modern bathrooms while keeping the walls, roofs and streets as they were. Residents are asked for their views, and some areas have opened cafes and small museums that attract visitors.",
      "This approach is slower and often more expensive than building new towers. But supporters say it is worth it: a city that keeps its old streets alive gives both residents and visitors a sense of place that no new shopping centre can offer.",
    ],
    details: [
      ["Some old houses have no proper bathroom.", 3, "Some lack proper kitchens or bathrooms"],
      ["Older people in old areas can walk to the shops.", 2, "Elderly residents can buy food from shops within walking distance"],
      ["People living in old areas are consulted about the changes.", 4, "Residents are asked for their views"],
    ],
    sums: [
      ["Old areas keep a record of a city's past.", 1, "they hold a city's memory"],
      [
        "Many old neighbourhoods have been replaced by new buildings.",
        0,
        "old neighbourhoods have disappeared under new roads, towers and shopping centres",
      ],
      [
        "Repairing old areas costs more but gives a city its character.",
        5,
        "This approach is slower and often more expensive than building new towers.",
      ],
    ],
  },
];

const question = t(
  "Which paragraph, **A** to **F**, does the statement below the text come from? A paragraph may give more than one statement, or none.",
  "短文下方的这句话出自哪一段，**A** 到 **F**？一段可能对应不止一句，也可能一句都不对应。",
);

/** cet4Matching is the long reading of CET-4: matching statements to paragraphs. */
export const cet4Matching: TopicDef = examTopic({
  id: "cet-4-paragraph-matching",
  title: t("Matching Statements to Paragraphs", "长篇阅读：段落信息匹配"),
  summary: t(
    "Find the paragraph of a long text that a statement comes from, as in the long reading of CET-4: first statements of a detail, then statements that sum up a paragraph.",
    "按照大学英语四级长篇阅读的形式，找出一句话出自长文的哪一段：先是细节句，再是概括段落的句子。",
  ),
  intro: t(
    "The statements never copy the text: they say the same thing in other words, and they come in no order. Read the statement first, pick out its key idea, then scan the paragraphs for that idea rather than for the same words.",
    "这些句子从不照抄原文：它们用别的说法表达同一意思，而且不按段落顺序排列。先读句子，抓住核心意思，再在各段中找这个意思，而不是找相同的词。",
  ),
  strand: "reading",
  prerequisites: ["ielts-matching-headings"],
  encompasses: [
    { topic: "main-idea", weight: 0.2 },
    { topic: "supporting-details", weight: 0.2 },
  ],
  xp: 12,
  points: [
    point(
      "cet-4-matching-details",
      t("Statements of a detail", "细节句匹配"),
      t(
        "Most statements give one detail: a reason, a number, an example or what someone said. Underline the words that would be hard to change, names, numbers and unusual nouns, then look for them or their synonyms. When you find the place, read the whole sentence and check that it says the same thing.\n\n> **Watch out.** A paragraph that repeats a word of the statement is often a trap: the matching paragraph usually says the idea in different words.",
        "大多数句子给出一个细节：一个原因、一个数字、一个例子或某人说的话。先划出难以替换的词，如人名、数字和不常见的名词，再找它们或它们的同义说法。找到位置后，读完整句，确认它表达的是同一意思。\n\n> **注意。** 重复句子中某个词的段落往往是陷阱：真正对应的段落通常用不同的词表达这个意思。",
      ),
      labelGenerator(question, [...letters], interleave(texts.map((text) => statementItems(text, "detail")))),
    ),
    point(
      "cet-4-matching-sums",
      t("Statements that sum up a paragraph", "概括句匹配"),
      t(
        "Some statements sum up a whole paragraph. Read the first and last sentences of each paragraph and say in a few words what it is about; then match the statement to the paragraph whose point it gives. Words such as *however*, *yet* and *on the other hand* often begin a paragraph with a new point.\n\n> **Watch out.** A statement that sums up must cover the whole paragraph: if it fits only one sentence, look again.",
        "有些句子概括整段的意思。读每段的首句和尾句，用几个词说出这段讲什么；再把句子和要点一致的那一段对应起来。*however*、*yet*、*on the other hand* 等词常在段首引出新的要点。\n\n> **注意。** 概括句必须覆盖整段：如果它只对应其中一句，就要重新找。",
      ),
      labelGenerator(question, [...letters], interleave(texts.map((text) => statementItems(text, "sum")))),
    ),
  ],
});
