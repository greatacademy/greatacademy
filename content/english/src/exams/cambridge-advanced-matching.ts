// Cambridge C1 Advanced Reading Part 8: multiple matching. Each set has five short texts, A to E, by people writing on
// one subject, and statements that each match one of them: some about what the person did or what happened, some
// about how they feel or what they think. The texts share a subject, so a key word often appears in several of them,
// and only one says what the statement says.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type LabelledItem, labelGenerator } from "./kit.ts";

/** end gives the period a quoted piece of evidence needs when it has no closing punctuation of its own. */
const end = (evidence: string) => (/[.!?…]$/u.test(evidence) ? "" : ".");

/** Matched is a statement, the index of the section it matches, and the words of that section that decide it. */
type Matched = readonly [statement: string, section: number, evidence: string];

/** Section is one text of a set and what it is about, in English and in Chinese. */
type Section = readonly [text: string, aboutEn: string, aboutZh: string];

/** MatchingSet is a subject, five sections, and statements of detail and of attitude about them. */
interface MatchingSet {
  readonly subject: string;
  readonly sections: readonly [Section, Section, Section, Section, Section];
  readonly details: readonly Matched[];
  readonly attitudes: readonly Matched[];
}

const letters = ["A", "B", "C", "D", "E"] as const;

const sets: readonly MatchingSet[] = [
  {
    subject: "Five researchers describe the moment their work changed direction.",
    sections: [
      [
        "I went to the reef to measure how coral responds to warmer water, with sensors that had taken a year to build. Three days after we arrived, a storm tore most of them from the seabed, and the season's work was lost. I was furious, and for a week I could think of nothing else. But the storm had also broken large areas of coral, and since we were stuck there, we began recording how quickly the broken pieces recovered. That accident led to the most widely read study I have written, and I now look back on the storm almost with gratitude.",
        "a storm that destroyed the writer's equipment but led to a better study",
        "一场毁掉了仪器、却促成一项更好研究的风暴",
      ],
      [
        "Our telescope produces more images than any team could examine, so we invited members of the public to classify them online. One of them, a retired schoolteacher who worked through hundreds of images every evening, kept marking a faint object that did not fit any category. I am embarrassed to say that I dismissed her notes as noise for months. When I finally looked properly, it turned out to be a kind of object no one had described before. I learned that an expert's confidence can be the biggest obstacle to seeing something new.",
        "a volunteer who spotted something the writer had ignored",
        "一位志愿者发现了作者曾经忽视的东西",
      ],
      [
        "I was writing about trade in the eighteenth century when a woman contacted me about a box of letters she had found in her grandparents' attic. They were written by a merchant's wife, in handwriting so faded and old-fashioned that I had to spend most of a year learning to read it. They changed my book entirely. Historians love official records, because they are tidy and easy to search, but letters like these, kept for generations by ordinary families, tell us how people actually lived. I think our profession still neglects them.",
        "old family letters that changed the writer's book",
        "改变了作者书稿的旧家书",
      ],
      [
        "For fifteen years I designed large bridges for wealthy cities. Then, on a vacation in a remote valley, I watched children wade across a river on their way to school, because the nearest crossing was hours away. When I came home, I left my firm and began designing simple footbridges that villagers could build themselves. My income fell to a third of what it had been. I have no doubt it was the right decision; my only regret is that it took me so long to make it.",
        "an engineer who left a well-paid job to design simple footbridges",
        "一位辞去高薪工作、转而设计简易人行桥的工程师",
      ],
      [
        "My early experiments suggested that a short exercise could make people more patient. The result was widely reported, and I was proud of it. But when other teams tried to repeat it, they found nothing, and so, eventually, did I. I decided to publish the failed results alongside the original ones. Some colleagues told me privately that I was damaging my own career, and a few were openly dismissive, which I found painful. Still, I am convinced that science only works if we report what we find, not what we hoped to find.",
        "a result that could not be repeated, and the decision to publish the failure",
        "一项无法重复的结果，以及公开这次失败的决定",
      ],
    ],
    details: [
      [
        "Which researcher mentions help from someone with no professional training?",
        1,
        "a retired schoolteacher who worked through hundreds of images every evening",
      ],
      ["Which researcher had to learn a new skill before the work could continue?", 2, "I had to spend most of a year learning to read it"],
      [
        "Which researcher describes the effect of bad weather on their plans?",
        0,
        "a storm tore most of them from the seabed, and the season's work was lost",
      ],
      [
        "Which researcher made a decision after visiting a particular place?",
        3,
        "on a vacation in a remote valley, I watched children wade across a river",
      ],
      [
        "Which researcher made public a result that did not support their original idea?",
        4,
        "I decided to publish the failed results alongside the original ones.",
      ],
      ["Which researcher earned less as a result of a change?", 3, "My income fell to a third of what it had been."],
    ],
    attitudes: [
      [
        "Which researcher admits they were wrong to ignore something at first?",
        1,
        "I am embarrassed to say that I dismissed her notes as noise for months.",
      ],
      [
        "Which researcher now feels thankful for an event that seemed a disaster?",
        0,
        "I now look back on the storm almost with gratitude.",
      ],
      [
        "Which researcher believes being open about failure is part of good science?",
        4,
        "science only works if we report what we find, not what we hoped to find",
      ],
      ["Which researcher wishes they had acted sooner?", 3, "my only regret is that it took me so long to make it"],
      [
        "Which researcher feels that a certain kind of source receives too little attention?",
        2,
        "I think our profession still neglects them.",
      ],
      ["Which researcher was hurt by the reaction of others in their field?", 4, "a few were openly dismissive, which I found painful"],
    ],
  },
  {
    subject: "Five people describe a long journey they made without flying.",
    sections: [
      [
        "I took the train from Moscow to Beijing, a journey of six nights. For the first two days, the slowness drove me mad; I kept checking the time as if that would make us go faster. Then something shifted. I began to enjoy watching the forests go by, and the hours of conversation with the family who shared our compartment, who taught me enough Russian to order tea and say thank you. By the end, I was almost sorry to arrive. I now think the slowness was the whole point.",
        "six nights on a train from Moscow to Beijing",
        "从莫斯科到北京的六夜火车之旅",
      ],
      [
        "I crossed the Atlantic on a cargo ship, the only passenger among twenty crew. There was no internet, and I was seasick for the first three days, after which I read eleven books in two weeks. I chose the ship to avoid the pollution of a flight, but I have since learned that a passenger makes almost no difference to a ship that would sail anyway, and that the ship's own pollution is considerable. I don't regret the trip, but I'm less sure than I was that it was the greener choice.",
        "crossing the Atlantic as the only passenger on a cargo ship",
        "作为唯一的乘客乘货船横渡大西洋",
      ],
      [
        "My plan was to cycle from Amsterdam to Istanbul in three months. In a small town in Serbia, my back wheel broke beyond repair, and I had no idea what to do. A mechanic closed his shop for the afternoon, found a wheel that fit, and refused to take any money. Moments like that kept happening, and they are what I remember most. I have already started planning the next trip, this time along the coast of Portugal.",
        "cycling from Amsterdam to Istanbul",
        "从阿姆斯特丹骑车到伊斯坦布尔",
      ],
      [
        "Traveling by bus from Peru to Argentina sounded romantic, but the reality was less so. Timetables changed without warning, and twice we arrived at a station to find our connection had left, so we had to skip a region I had particularly wanted to see. I did see extraordinary places, and I'm glad I went. But I'd think carefully before recommending it; unless you have weeks to spare and enormous patience, a plane may simply be the more sensible option.",
        "a bus journey from Peru to Argentina with missed connections",
        "从秘鲁到阿根廷、屡次错过转车的巴士旅行",
      ],
      [
        "My father and I walked the five hundred miles of the old pilgrims' route across northern Spain. We had not spent more than a weekend alone together since I was a child. By the second week, my feet were covered in blisters, and he was struggling with his knees, but we talked in a way we never had at home. We still phone each other every Sunday, which we never used to do. Whatever the walk did for our bodies, it did far more for the two of us.",
        "walking five hundred miles across Spain with the writer's father",
        "和父亲一起徒步五百英里穿越西班牙",
      ],
    ],
    details: [
      ["Which person received help without being asked to pay?", 2, "found a wheel that fit, and refused to take any money"],
      ["Which person was the only traveler of their kind on board?", 1, "the only passenger among twenty crew"],
      ["Which person missed part of the route they had planned?", 3, "we had to skip a region I had particularly wanted to see"],
      ["Which person picked up a little of a foreign language?", 0, "who taught me enough Russian to order tea and say thank you"],
      ["Which person traveled with a member of their family?", 4, "My father and I walked the five hundred miles"],
      ["Which person spent much of the journey reading?", 1, "I read eleven books in two weeks"],
    ],
    attitudes: [
      [
        "Which person came to appreciate something they had found annoying?",
        0,
        "For the first two days, the slowness drove me mad ... I now think the slowness was the whole point.",
      ],
      [
        "Which person doubts whether their choice made the difference they hoped?",
        1,
        "I'm less sure than I was that it was the greener choice",
      ],
      ["Which person intends to make a similar journey again?", 2, "I have already started planning the next trip"],
      ["Which person would hesitate to advise others to do the same?", 3, "I'd think carefully before recommending it"],
      [
        "Which person feels the journey improved a relationship?",
        4,
        "Whatever the walk did for our bodies, it did far more for the two of us.",
      ],
      ["Which person was reluctant for the journey to end?", 0, "By the end, I was almost sorry to arrive."],
    ],
  },
  {
    subject: "Five people describe their unusual jobs.",
    sections: [
      [
        "I spent seven years as an apprentice to an old violin maker before he let me sign an instrument. Even now, each violin takes me about three months, and my customers wait two years for one. People ask why I don't use machines to cut the wood, as some workshops now do. In my view, a machine makes every instrument the same, and the whole art lies in responding to the particular piece of wood in front of you. I may be old-fashioned, but I have heard the difference.",
        "making violins by hand",
        "手工制作小提琴",
      ],
      [
        "As a tea taster, I sample up to four hundred teas a day, judging each in a few seconds. I gave up coffee completely when I started, because it dulls the sense of taste. People assume you need a rare gift for this work, but I am sure that's a myth. Almost anyone with normal senses could do it after a few years of practice. What makes a good taster is attention and memory, not a special tongue.",
        "tasting tea for a living",
        "以品茶为职业",
      ],
      [
        "I interpret songs into sign language at concerts, so that deaf fans can follow the lyrics. Before every show, I study the list of songs and practice each one for hours, because the signs must match the rhythm and the feeling, not just the words. After ten years, I still feel sick with nerves before I go on stage. And the hardest moments, a fast song I barely know or a singer who changes the words, are the ones I am proudest of when they go well.",
        "interpreting songs into sign language at concerts",
        "在音乐会上把歌曲译成手语",
      ],
      [
        "I keep twenty hives on the roofs of office buildings in the city. When I started, the people in the neighboring apartments were horrified, and it took months of meetings and free jars of honey to calm them down. I'm stung about once a week, which I hardly notice now. What does worry me is that wild bees are declining all over the world. I feel I have a duty to do what I can, however small, to keep them going.",
        "keeping bees on city roofs",
        "在城市屋顶上养蜂",
      ],
      [
        "I restore clocks at a museum, some of them three hundred years old. The first rule of my work is that nothing original is ever replaced if it can be repaired; a clock with modern parts is no longer the same object. It's slow, careful work, and I love it. What I find hard to bear are the visitors who ignore the signs and open the glass cases to touch the mechanisms. Some days I have to leave the gallery to stay calm.",
        "restoring old clocks at a museum",
        "在博物馆修复古钟",
      ],
    ],
    details: [
      ["Which person had to overcome objections from people living nearby?", 3, "the people in the neighboring apartments were horrified"],
      ["Which person trained for many years under someone else?", 0, "I spent seven years as an apprentice to an old violin maker"],
      ["Which person has given up a drink because of their work?", 1, "I gave up coffee completely when I started"],
      [
        "Which person prepares carefully before each performance?",
        2,
        "Before every show, I study the list of songs and practice each one for hours",
      ],
      ["Which person follows a rule about keeping original parts?", 4, "nothing original is ever replaced if it can be repaired"],
      ["Which person works on objects that are centuries old?", 4, "some of them three hundred years old"],
    ],
    attitudes: [
      [
        "Which person thinks the skill is less rare than people imagine?",
        1,
        "People assume you need a rare gift for this work, but I am sure that's a myth.",
      ],
      ["Which person still feels nervous before working in public?", 2, "I still feel sick with nerves before I go on stage"],
      ["Which person distrusts the use of machines in their work?", 0, "a machine makes every instrument the same"],
      [
        "Which person is irritated by the behavior of members of the public?",
        4,
        "What I find hard to bear are the visitors who ignore the signs",
      ],
      [
        "Which person feels responsible for something under threat?",
        3,
        "I feel I have a duty to do what I can, however small, to keep them going.",
      ],
      [
        "Which person finds the most difficult moments the most rewarding?",
        2,
        "the hardest moments ... are the ones I am proudest of when they go well",
      ],
    ],
  },
  {
    subject: "Five people describe growing their own food in a small space.",
    sections: [
      [
        "My first attempt at growing tomatoes on my balcony was a disaster: every plant died within a month. An elderly neighbor, who had been watching from across the way, eventually came over and explained that I was watering them far too much and that the balcony got too little sun in the morning. This year I moved the pots, followed her advice, and from July to September I didn't buy a single vegetable. I can't tell you how pleased I am with myself.",
        "growing tomatoes on a balcony",
        "在阳台上种番茄",
      ],
      [
        "I waited almost two years for a plot in our community garden, and I've been there every weekend since. The best part isn't the vegetables; it's the people. Where else would a retired judge, a teenage boy and a family who arrived from Syria last year spend an afternoon arguing about compost? There are hundreds of names on the waiting list, though, and I think it's shameful that the city hasn't found more land when so many sites stand empty.",
        "a plot in a community garden",
        "社区菜园里的一块地",
      ],
      [
        "Three years ago, we turned a corner of the school playground into a vegetable garden. Children who wouldn't touch a carrot at lunch now eat peas straight from the plant, and many parents tell me, almost in disbelief, that their children ask for salad at home. My fear is that it won't last. The school's budget has been cut again, and the garden depends on one teacher, me, giving up her lunch breaks.",
        "a vegetable garden at a school",
        "学校里的菜园",
      ],
      [
        "I grow herbs and lettuce indoors, under lights, with the roots in water instead of soil. People assume it saves me money, but honestly, once you count the equipment and the electricity, I'm probably paying more than I would at the supermarket. That's not why I do it. I do it because I love checking on the plants every morning, and because nothing in a store tastes as good as a leaf you picked two minutes ago.",
        "growing herbs and lettuce indoors in water",
        "在室内用水培种香草和生菜",
      ],
      [
        "When my grandfather died, I took over the small plot of land he had rented from the town for forty years. I still follow his methods, written in a notebook in his careful hand, even the ones I suspect are pure superstition. The slugs are a constant battle. But on summer evenings, working the same soil he worked, I feel nearer to him than I do anywhere else.",
        "a plot of land taken over from the writer's grandfather",
        "从祖父那里接手的一块地",
      ],
    ],
    details: [
      ["Which person had to wait a long time for a place?", 1, "I waited almost two years for a plot in our community garden"],
      ["Which person lost every plant on the first attempt?", 0, "every plant died within a month"],
      ["Which person grows plants without soil?", 3, "with the roots in water instead of soil"],
      [
        "Which person describes a change in what other people eat?",
        2,
        "Children who wouldn't touch a carrot at lunch now eat peas straight from the plant",
      ],
      [
        "Which person took over something from a relative?",
        4,
        "I took over the small plot of land he had rented from the town for forty years",
      ],
      [
        "Which person received advice from someone living nearby?",
        0,
        "An elderly neighbor ... explained that I was watering them far too much",
      ],
    ],
    attitudes: [
      ["Which person admits that the activity does not save money?", 3, "I'm probably paying more than I would at the supermarket"],
      ["Which person believes the local authorities should do more?", 1, "I think it's shameful that the city hasn't found more land"],
      ["Which person worries about the future of a project?", 2, "My fear is that it won't last."],
      ["Which person feels close to someone who has died?", 4, "I feel nearer to him than I do anywhere else"],
      ["Which person does the activity mainly for the pleasure of it?", 3, "I do it because I love checking on the plants every morning"],
      ["Which person is proud of what they have achieved?", 0, "I can't tell you how pleased I am with myself."],
    ],
  },
];

/** shownSet shows a set's subject and its five sections. */
const shownSet = (s: MatchingSet) => `*${s.subject}*\n\n${s.sections.map(([text], i) => `**${letters[i]}** ${text}`).join("\n\n")}`;

function items(s: MatchingSet, matched: readonly Matched[], attitude: boolean): readonly LabelledItem[] {
  return matched.map(([statement, section, evidence]) => ({
    shown: `${shownSet(s)}\n\n**${statement}**`,
    right: section,
    whyNot: (label: number) => {
      const [, en, zh] = s.sections[label] ?? ["", "", ""];
      return attitude
        ? t(
            `Section **${letters[label]}**, about ${en}, does not express this feeling or view. Find the words in it that show what the writer feels, and compare them with the statement.`,
            `**${letters[label]}** 段讲的是${zh}，并没有表达这种感受或看法。找出其中表明作者感受的话，与陈述对照。`,
          )
        : t(
            `Section **${letters[label]}**, about ${en}, does not say this. It may share a word or a subject with the statement, but not the whole detail.`,
            `**${letters[label]}** 段讲的是${zh}，并没有说到这一点。它可能和陈述有相同的词或话题，但细节并不全都吻合。`,
          );
    },
    solution: attitude
      ? t(
          `**${letters[section]}**: "${evidence}${end(evidence)}" The statement names the feeling or view in other words; the section shows it through what the writer says about their experience.\n\n**Check.** Read the whole of section **${letters[section]}** again and make sure the attitude is the writer's final one, not a feeling they had at first and left behind.`,
          `**${letters[section]}**："${evidence}${end(evidence)}" 陈述换了说法点出这种感受或看法，这一段则通过作者讲述自己的经历把它表现出来。\n\n**检验。** 把 **${letters[section]}** 段从头到尾再读一遍，确认这是作者最终的态度，而不是起初有过、后来改变了的感受。`,
        )
      : t(
          `**${letters[section]}**: "${evidence}${end(evidence)}" The statement gives the same detail in other words.\n\n**Check.** Split the statement into its parts, such as who, what and when, and confirm that section **${letters[section]}** supports every one of them.`,
          `**${letters[section]}**："${evidence}${end(evidence)}" 陈述换了说法，讲的是同一个细节。\n\n**检验。** 把陈述拆成几个部分，比如谁、做了什么、什么时候，确认 **${letters[section]}** 段每一部分都能对上。`,
        ),
  }));
}

const question = t("Choose the section, A, B, C, D or E.", "选择对应的段落：A、B、C、D 或 E。");

/** caeMultipleMatching is the Cambridge C1 Advanced topic of matching statements to the sections of a text. */
export const caeMultipleMatching: TopicDef = examTopic({
  id: "cae-multiple-matching",
  title: t("Matching Statements to Sections", "陈述与段落匹配"),
  summary: t(
    "Match statements of detail and of attitude to five short texts on one subject, as in Part 8 of C1 Advanced Reading.",
    "按照 C1 Advanced 阅读第 8 部分的形式，把关于细节和态度的陈述与同一话题的五篇短文配对。",
  ),
  intro: t(
    "Five people write about the same kind of experience, so their texts share words and subjects. C1 Advanced Part 8 asks you to find the one section that says what a statement says, often in quite different words, and to tell a passing feeling from a settled view.",
    "五个人写同一类经历，所以他们的短文有很多相同的词和话题。C1 Advanced 第 8 部分要求你找出与陈述意思一致的那一段，而它的措辞常常相差很远；还要分清一时的感受和最终的看法。",
  ),
  strand: "reading",
  prerequisites: ["fce-multiple-matching"],
  encompasses: [{ topic: "fce-multiple-matching", weight: 0.3 }],
  xp: 10,
  points: [
    point(
      "cae-matching-details",
      t("Matching Details to Sections", "把细节与段落配对"),
      t(
        "Read the statement and turn it into a plain question: *Who had to learn a new skill?* Then scan each section for the same idea, not the same words: *I had to spend most of a year learning to read it* is a new skill, even though the word *skill* never appears. When you think you have found it, check each part of the statement, since a section may match half of it.\n\n> **Watch out.** Part 8 sections often share a subject, so a statement's key word may appear in several of them; the answer is the one section where the whole detail is true.",
        "读陈述，把它变成一个简单的问题：*谁不得不学一项新技能？*然后在每一段里找相同的意思，而不是相同的词：*I had to spend most of a year learning to read it* 就是学新技能，虽然 *skill* 这个词根本没出现。觉得找到了，就核对陈述的每一部分，因为有的段落只对得上一半。\n\n> **注意。** 第 8 部分的各段常常话题相同，陈述里的关键词可能在好几段里都出现；答案是整个细节都成立的那一段。",
      ),
      labelGenerator(question, letters, interleave(sets.map((s) => items(s, s.details, false)))),
    ),
    point(
      "cae-matching-attitudes",
      t("Matching Attitudes to Sections", "把态度与段落配对"),
      t(
        "Statements of attitude use words such as *admits*, *doubts*, *is irritated by* or *feels responsible for*. The writers rarely use those words; they show the attitude: *I am embarrassed to say* is an admission, *What I find hard to bear* is irritation. Look for phrases that reveal feeling, such as *honestly*, *my only regret* or *I'm less sure than I was*.\n\n> **Watch out.** A feeling stated at the start of a section may have changed by its end: read the whole section before you match an attitude.",
        "关于态度的陈述会用 *admits*、*doubts*、*is irritated by*、*feels responsible for* 这样的词。作者很少直接用这些词，而是把态度表现出来：*I am embarrassed to say* 就是承认，*What I find hard to bear* 就是恼火。留意 *honestly*、*my only regret*、*I'm less sure than I was* 这类流露感受的说法。\n\n> **注意。** 一段开头说出的感受，到结尾可能已经变了：读完整段再匹配态度。",
      ),
      labelGenerator(question, letters, interleave(sets.map((s) => items(s, s.attitudes, true)))),
    ),
  ],
});
