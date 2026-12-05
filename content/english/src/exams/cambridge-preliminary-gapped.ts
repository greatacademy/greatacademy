// Cambridge B1 Preliminary Reading Part 4: a text with five sentences taken out and eight sentences to choose from,
// three of which fit no gap. A learner first fills the gap of a single paragraph, using the words that link it to the
// sentences around it, and then works through the whole text. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type SolvedChoice, solvedChoiceGenerator } from "./kit.ts";

/** Gap is a paragraph with a sentence taken out: what comes before it, the sentence, what comes after, and why it fits. */
type Gap = readonly [before: string, removed: string, after: string, why: readonly [string, string]];

/** Gapped is a text of five paragraphs, each with one gap, and three sentences that fit none of them. */
interface Gapped {
  readonly title: string;
  readonly gaps: readonly [Gap, Gap, Gap, Gap, Gap];
  readonly extras: readonly [string, string, string];
}

const texts: readonly Gapped[] = [
  {
    title: "My year without a phone",
    gaps: [
      [
        "Last January, I decided to stop using my smartphone for a whole year.",
        "I was spending more than five hours a day on it, mostly looking at other people's photos.",
        "That seemed like a terrible waste of time, so I bought an old phone that could only make calls and send texts.",
        [
          "*That* in the next sentence needs something to point to: the five hours a day are the *terrible waste of time*.",
          "后一句的 *That* 需要有所指：每天五个小时就是那个 *terrible waste of time*。",
        ],
      ],
      [
        "The first few weeks were hard.",
        "I kept reaching into my pocket for a phone that wasn't there.",
        "My friends also found it annoying, because they couldn't send me messages on the apps they used.",
        [
          "It gives an example of why the first weeks were *hard*, and *also* in the next sentence adds a second problem.",
          "这句举例说明头几周为什么 *hard*，后一句的 *also* 又加上了第二个问题。",
        ],
      ],
      [
        "After about a month, though, things began to change.",
        "I started reading again, something I hadn't done since I was a child.",
        "By the summer I had finished twenty books, and I had started to learn the guitar as well.",
        [
          "*Things began to change* is followed by the first change, and *twenty books* in the next sentence continues the reading.",
          "*Things began to change* 后面接第一个变化，后一句的 *twenty books* 接着讲读书。",
        ],
      ],
      [
        "There were some practical problems.",
        "Without a map on my phone, I got lost more than once in a city I didn't know.",
        "In the end I bought a paper map and kept it in my bag, which made me feel very old-fashioned.",
        [
          "It gives the practical problem, and *a paper map* in the next sentence is the answer to getting lost.",
          "这句说出实际问题，后一句的 *a paper map* 正是解决迷路的办法。",
        ],
      ],
      [
        "Now the year is over, and I have my smartphone back.",
        "However, I use it very differently.",
        "I've removed most of the apps, and I never take it into my bedroom at night.",
        [
          "*However* turns from having the phone back to using it in a new way, which the next sentence describes.",
          "*However* 从“拿回手机”转到“用法不同”，后一句具体描述了新的用法。",
        ],
      ],
    ],
    extras: [
      "I had always loved taking photos with it.",
      "My parents were the first to buy me a smartphone.",
      "I didn't miss reading at all.",
    ],
  },
  {
    title: "The village that saved its shop",
    gaps: [
      [
        "Two years ago, the only shop in the village of Allerton was going to close.",
        "The owner, Mrs Price, was seventy and wanted to stop working.",
        "Nobody wanted to buy the business, because it made very little money.",
        [
          "It gives the reason for closing, and *the business* in the next sentence is the shop she owned.",
          "这句说明关门的原因，后一句的 *the business* 就是她开的这家店。",
        ],
      ],
      [
        "For many people in the village, this was serious news.",
        "The nearest supermarket is twelve miles away, and there is only one bus a day.",
        "Older people without cars would find it very difficult to buy food.",
        [
          "It explains why the news was *serious*, and the next sentence says who it would hurt most.",
          "这句解释消息为什么 *serious*，后一句说明受影响最大的是谁。",
        ],
      ],
      [
        "So a group of villagers held a meeting in the church hall.",
        "They decided to buy the shop together and run it themselves.",
        "Each family paid what they could, and in three months they had enough money.",
        [
          "*Together* leads to *each family paid*, which explains how they bought it.",
          "*together* 引出了后一句的 *each family paid*，说明了他们怎样买下这家店。",
        ],
      ],
      [
        "Today the shop is run by volunteers, who work a few hours each week.",
        "Some of them are retired, and others are teenagers who help after school.",
        "Working together has helped young and old people in the village to get to know each other.",
        [
          "*Some of them* refers to the volunteers, and *young and old people* in the next sentence sums up the two groups.",
          "*Some of them* 指志愿者，后一句的 *young and old people* 概括了这两类人。",
        ],
      ],
      [
        "The shop has also changed what it sells.",
        "It now offers bread, eggs and vegetables from local farms.",
        "These are more expensive than in the supermarket, but people say they taste much better.",
        [
          "*These* in the next sentence needs things to point to: the bread, eggs and vegetables.",
          "后一句的 *These* 需要有所指：就是面包、鸡蛋和蔬菜。",
        ],
      ],
    ],
    extras: [
      "Mrs Price decided to keep the shop open after all.",
      "The supermarket offered to send a bus every day.",
      "None of the volunteers are paid more than the others.",
    ],
  },
  {
    title: "Learning to swim at forty",
    gaps: [
      [
        "When I was a child, I was always afraid of water.",
        "My parents tried to take me to lessons, but I cried so much that they gave up.",
        "So I reached the age of forty without ever learning to swim.",
        [
          "*Gave up* explains the *So* that follows: because the lessons stopped, the writer never learned.",
          "*gave up* 解释了后面的 *So*：因为没再上课，所以作者一直没学会。",
        ],
      ],
      [
        "Last spring, my daughter asked me to go swimming with her on holiday.",
        "I didn't want to tell her the truth, so I made an excuse.",
        "Afterwards I felt terrible about it, and I decided it was time to do something.",
        [
          "*Made an excuse* is what *it* refers to in *felt terrible about it*.",
          "后一句 *felt terrible about it* 中的 *it* 指的就是 *made an excuse*。",
        ],
      ],
      [
        "I found an adult class at the local pool.",
        "There were six of us, and we were all nervous.",
        "Our teacher, Sam, was very patient, and on the first day we just stood in the water and talked.",
        [
          "*Six of us* tells us about the class, and *we* in the next sentence goes on with the same group.",
          "*six of us* 介绍班上的人，后一句的 *we* 接着说这群人。",
        ],
      ],
      [
        "Progress was slow.",
        "It took me three weeks before I could put my face in the water.",
        "But by the end of the course, I could swim a whole length of the pool without stopping.",
        [
          "It gives an example of *slow* progress, and *But by the end* turns to the success.",
          "这句举例说明进步很慢，后一句的 *But by the end* 转向了成功。",
        ],
      ],
      [
        "In August I went on holiday with my daughter, as she had asked.",
        "This time, I went into the sea with her.",
        "She didn't know how hard it had been for me, but I was proud of myself.",
        [
          "*This time* contrasts with the excuse in the spring, and *it* in the next sentence refers to going into the sea.",
          "*This time* 与春天找借口形成对比，后一句的 *it* 指下海游泳这件事。",
        ],
      ],
    ],
    extras: [
      "Sam had been a swimming teacher for only a year.",
      "My daughter is a much faster swimmer than me.",
      "I never told anyone that I had started lessons.",
    ],
  },
  {
    title: "A different kind of school trip",
    gaps: [
      [
        "Every year, Year 9 students at our school go on a trip to a city abroad.",
        "This year, our teachers decided to try something different.",
        "Instead of flying to Rome, we spent a week working on an organic farm in Wales.",
        [
          "*Something different* is explained by *Instead of flying to Rome* in the next sentence.",
          "*something different* 由后一句的 *Instead of flying to Rome* 具体说明。",
        ],
      ],
      [
        "At first, many students were disappointed.",
        "They had been looking forward to the museums and the shopping.",
        "A few even asked their parents to let them stay at home.",
        [
          "It explains why they were *disappointed*, and *even* in the next sentence goes one step further.",
          "这句解释了他们为什么 *disappointed*，后一句的 *even* 更进一步。",
        ],
      ],
      [
        "The work on the farm started at seven every morning.",
        "We fed the animals, collected eggs and picked vegetables.",
        "In the afternoons we learned how the farm protects the soil and the river near it.",
        [
          "It lists the morning work, and *In the afternoons* in the next sentence continues the timetable.",
          "这句列出上午的工作，后一句的 *In the afternoons* 接着讲日程安排。",
        ],
      ],
      [
        "The evenings were the best part.",
        "There was no wi-fi, so we played games and told stories around a fire.",
        "Students who had never spoken to each other at school became good friends.",
        [
          "It shows why the evenings were *the best part*, and the friendships in the next sentence came from that time together.",
          "这句说明晚上为什么最好，后一句的友谊就来自一起度过的这些时光。",
        ],
      ],
      [
        "When we got home, the school asked us what we thought of the trip.",
        "Almost everyone said it was better than they had expected.",
        "Next year's Year 9 will go to the farm as well.",
        [
          "*Better than expected* is the result of the survey, and it explains why next year's students will go too.",
          "*better than expected* 是调查结果，也解释了为什么明年的学生也会去。",
        ],
      ],
    ],
    extras: [
      "The flight to Rome was cancelled because of the weather.",
      "We were allowed to use our phones in the evenings.",
      "The farm was too far from the school to visit.",
    ],
  },
];

/** paragraph shows one gap's paragraph with the gap marked. */
const paragraph = ([before, , after]: Gap) => [before, "___", after].join(" ");

/** whole shows a text with all its gaps numbered. */
const whole = (g: Gapped) =>
  `**${g.title}**\n\n${g.gaps.map(([before, , after], i) => [before, `**(${i + 1})** ___`, after].join(" ")).join("\n\n")}`;

function items(g: Gapped, wholeText: boolean): readonly SolvedChoice[] {
  const all = [...g.gaps.map(([, removed]) => removed), ...g.extras];
  return g.gaps.map((gap, i) => {
    const [, removed, , [en, zh]] = gap;
    const others = all.filter((s) => s !== removed);
    // Each gap offers three of the other seven sentences, turning through them so that the extras come up as often as the rest.
    const wrong = [0, 1, 2].map((k) => others[(i * 3 + k * 2) % others.length] as string);
    return {
      shown: wholeText ? `${whole(g)}\n\n**Gap ${i + 1}**` : paragraph(gap),
      right: removed,
      wrong,
      whyNot: wrong.map((w) => {
        const clean = w.replace(/\.$/u, "");
        return g.extras.includes(w)
          ? t(
              `"${clean}" is one of the sentences that fit no gap: it does not agree with the text, or nothing around any gap leads to it.`,
              `“${clean}”是哪个空格都不适合的句子：它与文章不符，或者没有哪个空格的前后文能接上它。`,
            )
          : t(
              `"${clean}" belongs in another gap: it does not link to the sentences before and after this one.`,
              `“${clean}”属于另一个空格：它和这个空格前后的句子接不上。`,
            );
      }),
      solution: t(
        `**${removed}** ${en}\n\n**Check.** Read the sentence before the gap, your sentence and the sentence after it together, and make sure every word such as *this*, *they*, *so* or *however* has something to refer to.`,
        `**${removed}** ${zh}\n\n**检验。** 把空格前一句、你选的句子和空格后一句连起来读，确认 *this*、*they*、*so*、*however* 这样的词都有所指。`,
      ),
    };
  });
}

/** petGappedText is the Cambridge B1 Preliminary topic of the gapped text. */
export const petGappedText: TopicDef = examTopic({
  id: "pet-gapped-text",
  title: t("Sentences Taken Out", "段落填句"),
  summary: t(
    "Put sentences back into a text, as in Part 4 of B1 Preliminary Reading: five gaps and eight sentences, three of which fit nowhere.",
    "按照 B1 Preliminary 阅读第 4 部分的形式，把句子放回文章：五个空格，八个句子，其中三句哪里都不适合。",
  ),
  intro: t(
    "If the sentence after a gap begins *These are more expensive*, the missing sentence must name the things that *these* means. Part 4 of B1 Preliminary takes five sentences out of a text, and the words that point backwards and forwards show where each one goes.",
    "如果空格后一句以 *These are more expensive* 开头，被抽掉的那句就必须说出 *these* 指的是什么。B1 Preliminary 第 4 部分从文章中抽出五个句子，前后呼应的词会告诉你每一句该放在哪里。",
  ),
  strand: "reading",
  prerequisites: ["choosing-transitions"],
  encompasses: [
    { topic: "ordering-sentences-in-a-paragraph", weight: 0.3 },
    { topic: "choosing-transitions", weight: 0.2 },
  ],
  xp: 10,
  points: [
    point(
      "pet-filling-one-gap",
      t("Linking a sentence to its neighbours", "让句子与前后衔接"),
      t(
        "The right sentence links to the sentence before the gap and to the one after it. Look for words that point back or forward: *this*, *that*, *these*, *they*, *it*; linking words such as *so*, *but*, *however*, *also*, *instead*; and ideas that come up again, such as a problem and its answer. If the sentence after the gap says *These are more expensive*, the missing sentence must name the things.\n\n> **Watch out.** A sentence on the right subject can still be wrong. Check that it agrees with the text: a writer who started reading again cannot say *I didn't miss reading at all*.",
        "正确的句子要与空格前一句和后一句都衔接。寻找向前或向后指的词：*this*、*that*、*these*、*they*、*it*；连接词，如 *so*、*but*、*however*、*also*、*instead*；以及反复出现的意思，比如一个问题和它的解决办法。如果空格后一句说 *These are more expensive*，被抽掉的那句就必须说出是哪些东西。\n\n> **注意。** 话题对的句子也可能是错的。要核对它与文章是否一致：一个重新开始读书的作者不会说 *I didn't miss reading at all*。",
      ),
      solvedChoiceGenerator(
        t("Choose the sentence that fills the gap.", "选出填入空格的句子。"),
        interleave(texts.map((g) => items(g, false))),
      ),
    ),
    point(
      "pet-working-through-a-text",
      t("Working through a whole text", "完成整篇填句"),
      t(
        "In the test, five sentences are missing and there are eight to choose from. Read the whole text first to follow the story. Then fill the gaps you are surest of, and cross those sentences off, so that fewer remain for the harder gaps. Three sentences fit nowhere: they often talk about the same people or things, but say something the text does not, or the opposite of it.\n\n> **Watch out.** When you have finished, read the whole text again with your sentences in it: a sentence that seemed right for one gap may fit another one better.",
        "考试中缺了五个句子，有八个句子可选。先通读全文，弄清故事的脉络。然后先填最有把握的空格，并把用过的句子划掉，这样难的空格剩下的选择就少了。有三个句子哪里都不适合：它们常常提到同样的人或事，说的却是文章没说的，甚至相反的内容。\n\n> **注意。** 做完后把句子放进去，再把全文读一遍：看似适合某个空格的句子，也许更适合另一个空格。",
      ),
      solvedChoiceGenerator(
        t("Choose the sentence that fills the gap named below the text.", "选出填入短文下方指定空格的句子。"),
        interleave(texts.map((g) => items(g, true))),
      ),
    ),
  ],
});
