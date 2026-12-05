// Cambridge A2 Key Reading Part 2: three short texts on one subject, A to C, and seven questions, each about one of
// them. Here each set has three people who write about the same thing, with four questions about what they did and
// four about what they think or feel. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type LabelledItem, labelGenerator } from "./kit.ts";

/** Matched is a question, the index of the person it is about, and their words that decide it. */
type Matched = readonly [question: string, person: number, evidence: string];

/** KeySet is a subject, three people's texts, four questions about facts and four about feelings and views. */
interface KeySet {
  readonly subject: string;
  readonly people: readonly [string, string, string];
  readonly facts: readonly [Matched, Matched, Matched, Matched];
  readonly views: readonly [Matched, Matched, Matched, Matched];
}

const letters = ["A", "B", "C"] as const;

const sets: readonly KeySet[] = [
  {
    subject: "Three young people write about their weekend jobs.",
    people: [
      "**Daniel** I work in my uncle's café on Saturdays. I wash cups and clean the tables, and sometimes I make sandwiches. The money isn't great, but I eat lunch for free! I'd like to learn to make coffee next.",
      "**Chloe** I walk dogs for three families in my street on Sunday mornings. I started last summer. It's a good way to get exercise, and I love animals. One of the dogs is very big, and at first I was a bit afraid of him.",
      "**Amir** I help at a market on Saturday afternoons. I sell fruit and vegetables and talk to lots of people. It can be cold in winter, so I wear two jackets. I'm saving my money for a new laptop.",
    ],
    facts: [
      ["Who works for someone in their family?", 0, "I work in my uncle's café on Saturdays."],
      ["Who works outside even when the weather is cold?", 2, "It can be cold in winter, so I wear two jackets."],
      ["Who has done this job since last year?", 1, "I started last summer."],
      ["Who gets a meal at work?", 0, "I eat lunch for free!"],
    ],
    views: [
      ["Who was nervous at the beginning?", 1, "at first I was a bit afraid of him"],
      ["Who wants to learn a new skill at work?", 0, "I'd like to learn to make coffee next."],
      ["Who is keeping their pay to buy something?", 2, "I'm saving my money for a new laptop."],
      ["Who thinks the pay is not very good?", 0, "The money isn't great"],
    ],
  },
  {
    subject: "Three students write about a school trip.",
    people: [
      "**Ruby** Our class went to the science museum. We watched a show about the planets, and then we did experiments with water and light. The bus journey took two hours, which was boring, but the day was really interesting.",
      "**Kenji** We visited a farm. I fed the young sheep and helped to collect eggs. It rained all afternoon and my shoes got very dirty! I didn't mind, though. I'd love to live on a farm one day.",
      "**Lena** My class went to the theatre to see a play of a book we're reading in English. I understood more than I expected. Afterwards, we met the actors and asked them questions. I was too shy to speak, but my friend asked one for me.",
    ],
    facts: [
      ["Who met the people who worked there?", 2, "we met the actors and asked them questions"],
      ["Who did some work with animals?", 1, "I fed the young sheep and helped to collect eggs."],
      ["Who had a long journey?", 0, "The bus journey took two hours"],
      ["Who saw something connected to their lessons?", 2, "a play of a book we're reading in English"],
    ],
    views: [
      ["Who was not worried about the bad weather?", 1, "It rained all afternoon ... I didn't mind, though."],
      ["Who found the trip easier to follow than they thought?", 2, "I understood more than I expected."],
      ["Who did not enjoy one part of the day?", 0, "The bus journey took two hours, which was boring"],
      ["Who hopes to have a different home in the future?", 1, "I'd love to live on a farm one day."],
    ],
  },
  {
    subject: "Three people write about their favourite place in their town.",
    people: [
      "**Oscar** My favourite place is the old bridge over the river. I go there with my camera in the early morning, when it's quiet. I've taken hundreds of photos of it, in every season. In autumn it's the most beautiful.",
      "**Priya** I love the new sports centre. It opened last year, and it has a climbing wall and a big pool. I go three times a week with my sister. It isn't cheap, but students pay less.",
      "**Felix** The best place for me is a small bookshop near the station. The owner always knows which books I'll like. There are some comfortable chairs, so I often sit and read for an hour before I buy anything.",
    ],
    facts: [
      ["Who goes to their place with a family member?", 1, "I go three times a week with my sister."],
      ["Who spends time in their place before paying for something?", 2, "I often sit and read for an hour before I buy anything."],
      ["Who goes to their place when few people are there?", 0, "in the early morning, when it's quiet"],
      ["Whose place has not been open for long?", 1, "It opened last year"],
    ],
    views: [
      ["Who thinks their place looks best at one time of year?", 0, "In autumn it's the most beautiful."],
      ["Who likes the help they get from someone?", 2, "The owner always knows which books I'll like."],
      ["Who thinks the place costs quite a lot?", 1, "It isn't cheap, but students pay less."],
      ["Who has never got tired of looking at their place?", 0, "I've taken hundreds of photos of it, in every season."],
    ],
  },
  {
    subject: "Three people write about learning to play an instrument.",
    people: [
      "**Hana** I started the piano when I was six. My mother is a music teacher, so she taught me at home. I practised every day, even when I wanted to play outside. Now I'm glad she made me do it.",
      "**Marco** I taught myself the guitar with videos on the internet. It took me a long time to play my first song. Now I play in a band with three friends, and we've played at two school parties.",
      "**Zoe** I've played the violin for only a year. I have a lesson every Wednesday after school. It's much harder than I thought, and my family says it sounds terrible! But my teacher says I'm getting better.",
    ],
    facts: [
      ["Who learned without a teacher?", 1, "I taught myself the guitar with videos on the internet."],
      ["Who has played in front of an audience?", 1, "we've played at two school parties"],
      ["Who started playing as a young child?", 0, "I started the piano when I was six."],
      ["Who has lessons on the same day every week?", 2, "I have a lesson every Wednesday after school."],
    ],
    views: [
      ["Who found the instrument more difficult than they expected?", 2, "It's much harder than I thought"],
      ["Who did not always want to practise?", 0, "I practised every day, even when I wanted to play outside."],
      ["Who is happy about a decision someone else made?", 0, "Now I'm glad she made me do it."],
      ["Who is told that they are improving?", 2, "my teacher says I'm getting better"],
    ],
  },
  {
    subject: "Three people write about the way they get to school or work.",
    people: [
      "**Sofia** I cycle to school every day, except when it snows. It takes twenty minutes, and there's a special road for bikes most of the way. I feel awake when I arrive, and I never have to wait for a bus.",
      "**Liam** I take the train to work. It's often full, so I usually have to stand. I listen to music or learn Spanish on my phone. The journey is the only time in the day when I can relax.",
      "**Grace** I walk to school with my little brother because our mum starts work early. It's only ten minutes, but he's very slow! On the way, we buy bread for breakfast at the baker's.",
    ],
    facts: [
      ["Who goes with a younger person?", 2, "I walk to school with my little brother"],
      ["Who often cannot sit down on the way?", 1, "It's often full, so I usually have to stand."],
      ["Who does some shopping on the way?", 2, "we buy bread for breakfast at the baker's"],
      ["Who changes the way they travel in bad weather?", 0, "every day, except when it snows"],
    ],
    views: [
      ["Who enjoys not depending on public transport?", 0, "I never have to wait for a bus."],
      ["Who thinks the journey gives them a rest?", 1, "The journey is the only time in the day when I can relax."],
      ["Who feels someone takes too long?", 2, "he's very slow!"],
      ["Who feels more awake after the journey?", 0, "I feel awake when I arrive"],
    ],
  },
];

const shownSet = (s: KeySet) => `*${s.subject}*\n\n${s.people.map((p, i) => `**${letters[i]}** ${p}`).join("\n\n")}`;

/** end gives the period a quoted piece of evidence needs when it has no closing punctuation of its own. */
const end = (evidence: string) => (/[.!?]$/u.test(evidence) ? "" : ".");

function items(matched: (s: KeySet) => readonly Matched[], view: boolean): readonly LabelledItem[] {
  return interleave(
    sets.map((s) =>
      matched(s).map(([question, person, evidence]) => ({
        shown: `${shownSet(s)}\n\n**${question}**`,
        right: person,
        whyNot: (label: number) =>
          view
            ? t(
                `Text **${letters[label]}** does not say this about how the writer thinks or feels. Find the words that show the feeling in the question.`,
                `短文 **${letters[label]}** 没有表达题目中的这种想法或感受。找出表现这种感受的原话。`,
              )
            : t(
                `Text **${letters[label]}** does not say this. Check every part of the question against it.`,
                `短文 **${letters[label]}** 没有这样说。把题目的每一部分和它对照。`,
              ),
        solution: view
          ? t(
              `**${letters[person]}**: "${evidence}${end(evidence)}" The question names a feeling or a view in other words, so look for words that show it, not only for the same subject.\n\n**Check.** Read the words again and ask whether they show the same feeling as the question. Another writer may talk about the same thing but feel differently about it.`,
              `**${letters[person]}**：“${evidence}${end(evidence)}”题目用别的话说出一种感受或看法，所以要找表现这种感受的原话，而不只是相同的话题。\n\n**检验。** 再读一遍原话，看它表达的感受是否和题目一样。别的作者可能谈到同一件事，感受却不同。`,
            )
          : t(
              `**${letters[person]}**: "${evidence}${end(evidence)}" The question says the same thing in other words.\n\n**Check.** Match every part of the question with these words: who, what and when. Another text may share one word with the question but not its meaning.`,
              `**${letters[person]}**：“${evidence}${end(evidence)}”题目换了说法，意思相同。\n\n**检验。** 把题目的每一部分（谁、做什么、什么时候）和原话对照。别的短文可能和题目有一个相同的词，意思却不同。`,
            ),
      })),
    ),
  );
}

const question = t("Choose the person, A, B or C.", "选择对应的人：A、B 或 C。");

/** keyMatching is the Cambridge A2 Key topic of matching questions to three short texts. */
export const keyMatching: TopicDef = examTopic({
  id: "key-matching",
  title: t("Three Short Texts", "三篇短文匹配"),
  summary: t(
    "Read three short texts on one subject and decide which one each question is about, as in Part 2 of A2 Key Reading and Writing.",
    "按照 A2 Key 阅读与写作第 2 部分的形式，阅读同一话题的三篇短文，判断每道题说的是哪一篇。",
  ),
  intro: t(
    "Three people write about a weekend job, and the question asks *Who gets a meal at work?* The answer is the one who says *I eat lunch for free*. In Part 2 of A2 Key the texts share a subject, so the right one says the same thing in other words.",
    "三个人都写自己的周末工作，题目问 *Who gets a meal at work?*，答案是说 *I eat lunch for free* 的那个人。A2 Key 第 2 部分的三篇短文话题相同，正确的那篇会换个说法表达同样的意思。",
  ),
  strand: "reading",
  prerequisites: ["supporting-details"],
  encompasses: [{ topic: "supporting-details", weight: 0.3 }],
  xp: 8,
  points: [
    point(
      "key-matching-facts",
      t("What people did", "人们做了什么"),
      t(
        "Read the question and underline its key words: *a family member*, *since last year*, *outside*. Then look for the same meaning in the texts: *my uncle's café*, *I started last summer*, *it can be cold in winter*. Two texts may talk about a similar thing, so check that every part of the question fits the one you choose.\n\n> **Watch out.** Do not choose a text only because it has the same word as the question; the right text often uses different words.",
        "读题并划出关键词：*a family member*、*since last year*、*outside*。然后在短文中找相同的意思：*my uncle's café*、*I started last summer*、*it can be cold in winter*。两篇短文可能谈到相似的事，所以要核对题目的每一部分都符合你选的那篇。\n\n> **注意。** 不要只因为短文里有和题目相同的词就选它；正确的短文往往用不同的词。",
      ),
      labelGenerator(
        question,
        letters,
        items((s) => s.facts, false),
      ),
    ),
    point(
      "key-matching-views",
      t("What people think and feel", "人们的想法和感受"),
      t(
        "Some questions ask about a feeling or an opinion: *Who was nervous?*, *Who didn't enjoy one part?*. The writer may not use the same word: *I was a bit afraid* means *nervous*, and *which was boring* shows that one part was not enjoyable. Words such as *but*, *though*, *at first* and *now* often show how someone feels.\n\n> **Watch out.** Look at when the feeling happens: *at first I was afraid* is about the beginning, and *now I'm glad* is about today.",
        "有些题目问的是感受或看法：*Who was nervous?*、*Who didn't enjoy one part?*。作者不一定用同一个词：*I was a bit afraid* 就是 *nervous*，*which was boring* 说明有一部分不好玩。*but*、*though*、*at first*、*now* 这样的词常常表现一个人的感受。\n\n> **注意。** 注意感受发生在什么时候：*at first I was afraid* 说的是开始时，*now I'm glad* 说的是现在。",
      ),
      labelGenerator(
        question,
        letters,
        items((s) => s.views, true),
      ),
    ),
  ],
});
