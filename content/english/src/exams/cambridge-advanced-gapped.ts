// Cambridge C1 Advanced Reading Part 7: a text from which six paragraphs have been taken out, with one more paragraph
// that fits no gap. A learner first fills one gap between the paragraphs around it, and then works through the whole
// text, where every other removed paragraph is a possible answer. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type SolvedChoice, solvedChoiceGenerator } from "./kit.ts";

/** Removed is a paragraph taken out of a text and why it fits between its neighbours, in English and Chinese. */
type Removed = readonly [paragraph: string, en: string, zh: string];

/** Feature is a text of seven paragraphs that stay, six that were taken out between them, and one that fits nowhere. */
interface Feature {
  readonly title: string;
  readonly kept: readonly [string, string, string, string, string, string, string];
  readonly removed: readonly [Removed, Removed, Removed, Removed, Removed, Removed];
  readonly extra: string;
}

const features: readonly Feature[] = [
  {
    title: "The Clock in the Attic",
    kept: [
      "When my grandfather died, he left me a wall clock that had not worked for as long as anyone could remember. It hung in his attic, covered in dust, its hands stopped at twenty past four. My family assumed I would sell it. Instead, I decided to make it work again, although I knew nothing about clocks.",
      "That was the first lesson: a clock is not one machine but several, each depending on the others. The spring stores energy, the wheels pass it along, and a small part called the escapement lets it out in regular steps. If one of them fails, the whole thing stops.",
      "Mr. Okafor, as I came to call him, had repaired clocks for forty years in a shop the size of a large cupboard. He looked at mine for a long time without speaking. Then he said that he would not fix it for me, but that he would show me how to fix it myself, if I came every Saturday.",
      "The cleaning alone took two months. Every wheel had to be taken out, washed and dried, and every hole checked for wear. Mr. Okafor insisted that I draw each part before I removed it. At the time this seemed a waste of effort; later, it saved me more than once.",
      "The problem, it turned out, was a single tooth missing from one small wheel. Mr. Okafor showed me how to cut a new one from a piece of brass and fit it in place. It took me four attempts, and the third one broke as I was filing it.",
      "It ran for six hours and then stopped. I was close to giving up. Mr. Okafor, however, seemed pleased. A clock that runs for six hours, he said, is a clock that wants to run; now we only had to find out what it needed.",
      "The clock now hangs in my kitchen, and it keeps better time than my phone, or so I like to believe. Each Saturday I still go to the little shop, though now I bring my own clocks to work on.",
    ],
    removed: [
      [
        "I began by opening the case and staring at what was inside. There were dozens of wheels, springs and tiny screws, and I had no idea what any of them did. I took photographs, read whatever I could find, and slowly began to understand how the parts worked together.",
        "*That was the first lesson* needs something before it from which a lesson came: the writer's first look inside the clock and the slow discovery that the parts work together.",
        "*That was the first lesson* 前面需要有得出这一教训的经历：作者第一次打开钟，慢慢明白各个零件是协同工作的。",
      ],
      [
        "Understanding was not the same as repairing, however. After a month of reading, I still did not dare to touch anything. A friend suggested I visit an old repairer who worked near the station, and one wet afternoon I carried the clock there in a blanket.",
        "*However* turns from understanding to the fear of touching anything, and the old repairer introduced here is the man the next paragraph calls *Mr. Okafor*.",
        "*however* 从“明白了原理”转到“仍然不敢动手”，这里引出的老修理师就是下一段所说的 *Mr. Okafor*。",
      ],
      [
        "So began a routine that lasted almost a year. Every Saturday morning I sat at a corner of his bench while he worked on other people's clocks. He rarely explained anything directly. Instead, he would hand me a tool and wait until I worked out what it was for.",
        "*So began a routine* follows from his offer to teach the writer *every Saturday*, and the slow way of learning leads into *The cleaning alone took two months*.",
        "*So began a routine* 承接他每周六教作者的提议，这种慢慢摸索的学法又引出下一段的 *The cleaning alone took two months*。",
      ],
      [
        "Once everything was clean, I put the clock back together and wound it. Nothing happened. Mr. Okafor listened to it with his eyes closed, then took it apart again, and we began to look for the fault one wheel at a time.",
        "*Once everything was clean* follows the cleaning, and the search for the fault leads to *The problem, it turned out, was a single tooth*.",
        "*Once everything was clean* 接在清洗之后，寻找故障的过程又引出 *The problem, it turned out, was a single tooth*。",
      ],
      [
        "When the fourth tooth was finally in place, I put the wheel back and wound the spring. This time the clock began to tick, slowly at first and then steadily. I remember standing in the shop, unable to stop smiling.",
        "*The fourth tooth* continues the *four attempts*, and the clock starting to tick is what *It ran for six hours and then stopped* refers to.",
        "*The fourth tooth* 接着上一段的 *four attempts*，钟开始走动，正是下一段 *It ran for six hours and then stopped* 所说的“它”。",
      ],
      [
        "What it needed, in the end, was patience and a little oil in the right places. Over the next few weeks we adjusted it a fraction at a time, until it ran for a day, then a week, and finally without stopping.",
        "*What it needed* answers *what it needed* at the end of the paragraph before, and a clock that runs without stopping can then hang in the kitchen.",
        "*What it needed* 回答了上一段结尾的 *what it needed*，钟能一直走了，才有下一段挂在厨房里的结局。",
      ],
    ],
    extra:
      "In the end I decided that the clock was too difficult to repair and sold it to a collector, who promised to look after it. I have sometimes regretted that decision.",
  },
  {
    title: "Counting the River",
    kept: [
      "For three years, I spent one weekend a month standing in a cold river with a net. I was one of about forty volunteers taking part in a project to measure the health of a river by counting the small creatures that live in it. None of us were scientists, and most of us had never looked closely at a river before.",
      "The idea behind the project was simple. Different insects and other small animals need different conditions. Some can live almost anywhere, while others survive only in clean water rich in oxygen. Find out which ones are present, and you know a great deal about the river.",
      "Our training lasted a single weekend. A biologist from the local university showed us how to kick the stones on the river bed for exactly three minutes, catching whatever was washed into the net downstream. We then sorted the catch in white trays, using a simple chart to name each group.",
      "Accuracy was a constant worry. The biologist checked a sample of our results every season, and to our relief, our counts were usually close to hers. Where they were not, the mistakes were almost always the same: tiny creatures missed because they kept still.",
      "Then, in our second summer, the numbers at one site fell sharply. Several of the sensitive groups disappeared within a month. We reported the change, and the river authority sent an officer to look at the site.",
      "The source was a pipe from a building site upstream, which was letting muddy water into the river after every rainstorm. The company fixed the problem within weeks, and by the following spring the missing creatures had returned.",
      "The project continues, with new volunteers each year. When people ask me what I gained from it, I tell them that I learned to read a river. I can no longer walk past one without wondering what is living under the stones.",
    ],
    removed: [
      [
        "We were asked to do something that, at first, sounded both easy and a little absurd. Once a month, at the same places, we would catch and count the insects, snails and worms in the water, and send our results to a scientist at the end of each season.",
        "This explains what the volunteers did, and *the idea behind the project* in the next paragraph then explains why counting small creatures matters.",
        "这一段说明志愿者要做什么，下一段的 *the idea behind the project* 再解释为什么要数这些小动物。",
      ],
      [
        "Mayflies, for example, are a good sign: their young are found only where the water is clean. Certain worms, by contrast, can survive in water with very little oxygen, so a river full of them and nothing else is probably in trouble.",
        "*For example* gives cases of the general rule that some creatures need clean water and others do not, before the next paragraph turns to how the volunteers were trained.",
        "*For example* 为上一段“有的生物只能活在干净水里，有的哪里都能活”的规律举例，接着下一段才讲志愿者的培训。",
      ],
      [
        "It sounds simple, but it took months before I could tell one small brown creature from another with any confidence. In the first few weeks, I sent the biologist so many photographs that she joked about charging me for her time.",
        "*It sounds simple* looks back at the method just described, and the writer's early doubts lead into *Accuracy was a constant worry*.",
        "*It sounds simple* 回顾刚讲过的方法，作者早期的不确定又引出下一段 *Accuracy was a constant worry*。",
      ],
      [
        "For two years, the results were reassuringly dull. The numbers rose and fell with the seasons, as they should, but the river seemed healthy. Some of the volunteers began to wonder whether our work was really necessary.",
        "*Reassuringly dull* results set up the contrast of *Then, in our second summer, the numbers … fell sharply*.",
        "“平淡得令人安心”的结果为下一段 *Then, in our second summer, the numbers … fell sharply* 的转折做了铺垫。",
      ],
      [
        "The officer agreed that something was wrong, but could find nothing obvious. It was only when he walked a mile upstream, following a trail of cloudy water, that he discovered the cause.",
        "The officer sent to the site is the same *officer*, and *he discovered the cause* leads to *The source was a pipe*.",
        "这里的 *officer* 就是上一段派来的那位官员，*he discovered the cause* 引出下一段 *The source was a pipe*。",
      ],
      [
        "Without our counts, the damage might have gone unnoticed for years. The river authority later told us that it simply did not have enough staff to check every stretch of every river regularly.",
        "*Without our counts* reflects on the pipe being found and fixed, and the value of volunteers explains why *the project continues*.",
        "*Without our counts* 回顾了排水管被发现和修好这件事，志愿者的价值也说明了为什么 *the project continues*。",
      ],
    ],
    extra:
      "The scientists soon decided that the volunteers' results were too unreliable to use, and the project was closed at the end of the first year.",
  },
  {
    title: "A Choir for People Who Cannot Sing",
    kept: [
      "Four years ago, a music teacher in our town put a notice in the library window. It invited anyone who had ever been told they could not sing to come to the church hall on Thursday evening. Twelve people turned up, most of them looking as if they expected to be sent home.",
      "She began with breathing. For the whole of the first evening, we did not sing a single word. We learned to stand, to breathe deeply and to let out a long, steady sound, all together, without worrying about whether it was the right note.",
      "Slowly, the group began to grow. People brought friends, and friends brought their husbands, wives and grown-up children. Within a year, there were more than sixty of us, and the church hall was too small.",
      "Not everyone was happy with the way the choir developed. A few of the more confident singers wanted to enter competitions, which would have meant auditions and a much higher standard. The teacher refused.",
      "Instead, the choir sings in places where people are rarely sung to: hospitals, care homes and, once, a bus station on a cold December evening. The audiences are small and often surprised, but their reactions are what keep many of us coming back.",
      "There is good research suggesting that singing in a group can lift people's mood and help them feel connected to others. I do not need research to believe it. I have watched shy people become brave, and lonely people find friends.",
      "As for me, I still cannot sing very well. But I no longer believe that I cannot sing at all, and that, I think, was the point.",
    ],
    removed: [
      [
        "I was one of them. A teacher at my primary school had once asked me to move my lips without making a sound during a concert, and I had not sung in public since. I almost turned round at the door.",
        "*I was one of them* places the writer among the twelve nervous people, and the teacher's first lesson follows in the next paragraph.",
        "*I was one of them* 说明作者就是那十二个紧张的人之一，下一段接着讲老师的第一堂课。",
      ],
      [
        "By the third week, she had us singing simple songs in two parts, and something surprising happened: the sound was not bad. It was not beautiful, either, but it was ours, and several people left the hall that evening humming.",
        "This moves from the breathing of the first evening to the first songs, and the choir's success explains why *the group began to grow*.",
        "这一段从第一个晚上的呼吸练习推进到第一批歌曲，合唱团的起色也解释了下一段为什么 *the group began to grow*。",
      ],
      [
        "We moved to the school gym, where the sound bounced off the walls, and then to a small theater that lent us its stage on weekday evenings. By then we had started to give the occasional concert.",
        "*We moved* follows *the church hall was too small*, and the first concerts lead to the disagreement about competitions.",
        "*We moved* 承接 *the church hall was too small*，第一次开音乐会又引出关于参赛的分歧。",
      ],
      [
        "The whole point of the choir, she said, was that nobody would ever be turned away for not being good enough. A few people left, but most of us were relieved.",
        "*The whole point … she said* gives the teacher's reason for refusing, and *Instead* in the next paragraph says what the choir does in place of competitions.",
        "*The whole point … she said* 说明老师拒绝的理由，下一段的 *Instead* 再说合唱团不比赛而做什么。",
      ],
      [
        "At one care home, an old man who had not spoken for weeks began to sing along to a song from his childhood. The nurses told us afterwards that they had never heard his voice before.",
        "This is an example of the audiences' *reactions*, and it supports the claim that singing helps people, which the next paragraph makes.",
        "这是上一段所说观众 *reactions* 的一个例子，也支持了下一段“唱歌对人有益”的说法。",
      ],
      [
        "Our teacher retired last year, but the choir carries on under one of its first members, a retired nurse who had once been told, like me, to sing more quietly.",
        "After the research and what the writer has seen, the choir's future leads to the writer's own ending, *As for me*.",
        "在研究和作者的所见之后，讲合唱团的未来，再引出作者自己的结尾 *As for me*。",
      ],
    ],
    extra:
      "Within a few months, the choir had won its first regional competition, and the teacher began to hold auditions for new members.",
  },
  {
    title: "Learning to See in the Dark",
    kept: [
      "The first time I joined the astronomy club's monthly night walk, I saw almost nothing. We drove an hour from the city to a field without streetlights, and I stood there looking up at what seemed to be a handful of stars. I was disappointed, and a little cold.",
      "The club's oldest member, a retired engineer, explained that my eyes simply had not adjusted. Moving from bright light to darkness, the eye needs time to become more sensitive, and the full change takes around half an hour. Every glance at a phone screen starts the process again.",
      "So the next month I tried again, this time following the rules. I left my phone in the car, used a dim red torch to find my way, and waited. After twenty minutes, the sky I had thought was empty was crowded with stars.",
      "The engineer also taught me to look slightly to one side of a faint object rather than straight at it. The center of the eye is good at seeing detail in daylight, but the edges are better at catching faint light in the dark.",
      "Over the following year, I learned to find my way around the sky. I could name the brighter constellations, follow the planets as they moved against the stars, and recognize a satellite by its steady path across the sky.",
      "Light pollution is a growing problem. Lights from towns and roads now make the night sky brighter for a large share of the world's population, and many people have never seen the Milky Way at all. Some towns have started to use lights that point downward and switch off late at night.",
      "I still go out with the club every month, and I still feel the same small thrill when the sky slowly fills with stars. It has made me patient in a way that nothing else ever has.",
    ],
    removed: [
      [
        "When I said so to one of the other members, she laughed kindly and told me to put my phone away. I had been checking it every few minutes, she pointed out, and every time I did, I was undoing the work my eyes were trying to do.",
        "*When I said so* refers to the writer's disappointment, and the phone she mentions prepares for the engineer's explanation of how eyes adjust.",
        "*When I said so* 指作者表达失望，她提到的手机又为下一段工程师解释眼睛如何适应黑暗做了铺垫。",
      ],
      [
        "Red light, he added, is less harmful to this adjustment than white light, which is why the club's members carry torches covered with red film. I had wondered why everyone's lights looked so strange.",
        "*He added* continues the engineer's explanation, and the red torch is the one the writer uses in the next paragraph.",
        "*He added* 接着工程师的解释，红光手电正是下一段作者使用的那种。",
      ],
      [
        "Even then, some objects remained hard to see. The engineer pointed to a faint patch of light, which he said was another galaxy, and I could only just make it out, or so I thought.",
        "*Even then* follows the crowded sky, and the faint galaxy explains the trick in the next paragraph of looking to one side.",
        "*Even then* 承接满天繁星的景象，那团暗淡的星系又引出下一段“往旁边看”的技巧。",
      ],
      [
        "I tried it, and the faint patch grew suddenly clearer, like a light being switched on. When I looked directly at it again, it almost disappeared.",
        "*I tried it* tests the trick of looking to one side, and the writer's growing skill leads to the year of learning the sky.",
        "*I tried it* 试验了“往旁边看”的技巧，作者技能的增长又引出下一段学认星空的一年。",
      ],
      [
        "But I also became aware of how lucky we were to have a dark field within an hour's drive. On several walks, the glow of a new shopping center on the horizon made the faintest stars impossible to see.",
        "*But* turns from what the writer learned to the problem of light, and the glow on the horizon introduces *light pollution*.",
        "*But* 从作者学到的东西转向光的问题，地平线上的光晕引出下一段的 *light pollution*。",
      ],
      [
        "Our club has written to the council about the lights at the new shopping center. It is a small step, but the members who live nearby say they can already see a few more stars.",
        "The club's letter is one of the responses to light pollution, and it comes before the writer's closing thoughts.",
        "俱乐部写信是应对光污染的举措之一，放在作者的结尾感想之前。",
      ],
    ],
    extra:
      "After the first walk, I decided that astronomy was best done through a telescope at home, where the city lights were no real problem.",
  },
];

/** joinGap shows the paragraphs either side of one gap. */
const oneGap = (f: Feature, i: number) => `${f.kept[i]}\n\n___\n\n${f.kept[i + 1]}`;

/** wholeText shows a feature with all its gaps numbered. */
const wholeText = (f: Feature) =>
  `**${f.title}**\n\n${f.kept.map((p, i) => (i < f.removed.length ? `${p}\n\n**(${i + 1})** ___` : p)).join("\n\n")}`;

/** shortly cuts a paragraph to its first words, to name it in feedback. */
const shortly = (p: string) => `${p.split(" ").slice(0, 8).join(" ")} …`;

function items(f: Feature, whole: boolean): readonly SolvedChoice[] {
  const all = [...f.removed.map(([p]) => p), f.extra];
  return f.removed.map(([removed, en, zh], i) => {
    const others = all.filter((p) => p !== removed);
    // Each gap offers three of the other paragraphs, turning through them so that the extra one comes up as often as the rest.
    const wrong = [0, 1, 2].map((k) => others[(i + k * 2) % others.length] as string);
    return {
      shown: whole ? `${wholeText(f)}\n\n**Gap ${i + 1}**` : oneGap(f, i),
      right: removed,
      wrong,
      whyNot: wrong.map((w) =>
        w === f.extra
          ? t(
              `"${shortly(w)}" is the paragraph that fits no gap: it contradicts what the text says happened.`,
              `“${shortly(w)}”是哪个空格都不适合的段落：它与文章所说的经过相矛盾。`,
            )
          : t(
              `"${shortly(w)}" belongs at another point in the text: what it refers back to or leads into is not around this gap.`,
              `“${shortly(w)}”属于文章别处：它承接或引出的内容不在这个空格前后。`,
            ),
      ),
      solution: t(
        `${en}\n\n**Check.** Read the paragraph before the gap, your paragraph and the paragraph after it together, and make sure every name, *this*, *then* or *however* has something to refer to.`,
        `${zh}\n\n**检验。** 把空格前一段、你选的段落和空格后一段连起来读，确认每个名字以及 *this*、*then*、*however* 这样的词都有所指。`,
      ),
    };
  });
}

/** caeGappedText is Part 7 of C1 Advanced Reading and Use of English: paragraphs taken out of a text. */
export const caeGappedText: TopicDef = examTopic({
  id: "cae-gapped-text",
  title: t("Paragraphs Taken Out", "段落还原"),
  summary: t(
    "Put paragraphs back into a text, as in Part 7 of C1 Advanced Reading and Use of English: six paragraphs have been taken out, and one more fits nowhere.",
    "按照 C1 Advanced 阅读与英语运用第 7 部分的形式，把段落放回文章：文中抽去了六个段落，另有一个段落哪里都不适合。",
  ),
  intro: t(
    "At B2 a sentence goes back into its gap; at C1 a whole paragraph does. The links are the same kind, a name, a *this* or a *however*, but they may sit at the start or the end of a long paragraph, and the extra paragraph often fits the subject while saying the opposite of the text.",
    "在 B2 是把一个句子放回空格，到了 C1 是把整个段落放回去。衔接的线索还是同一类：一个名字、一个 *this* 或一个 *however*，但它们可能在长段落的开头或结尾，而多出的那一段常常话题相符，说的却和文章相反。",
  ),
  strand: "reading",
  prerequisites: ["fce-gapped-text"],
  encompasses: [{ topic: "fce-gapped-text", weight: 0.3 }],
  xp: 12,
  points: [
    point(
      "cae-filling-one-gap",
      t("A paragraph between its neighbours", "段落与前后段的衔接"),
      t(
        "A paragraph that fits a gap links to the **end** of the paragraph before it and the **start** of the paragraph after it. Read those two places closely. Look for a person or thing named before and referred to after (*the officer*, *Mr. Okafor*), a question answered (*what it needed* … *What it needed*), and a turn signaled by *however*, *instead*, *then* or *so*. Then read the three paragraphs together to check that the story or argument moves forward in order.\n\n> **Watch out.** Do not match on the subject alone: every paragraph in the set is about the same thing, so only the links at the edges decide.",
        "能填入空格的段落要和前一段的**结尾**、后一段的**开头**都衔接得上。仔细读这两处。寻找前面提到、后面又指代的人或事（*the officer*、*Mr. Okafor*），前面提出、后面回答的问题（*what it needed* … *What it needed*），以及 *however*、*instead*、*then*、*so* 表示的转折。再把三段连起来读，确认故事或论证按顺序推进。\n\n> **注意。** 不要只按话题匹配：这组段落讲的都是同一件事，只有段落边缘的衔接才能决定答案。",
      ),
      solvedChoiceGenerator(
        t("Choose the paragraph that fills the gap.", "选出填入空格的段落。"),
        interleave(features.map((f) => items(f, false))),
      ),
    ),
    point(
      "cae-working-through-a-feature",
      t("Working through a whole text", "完成整篇段落还原"),
      t(
        "In the test, read the whole text with its gaps first, to follow how the events or ideas unfold. Then read every removed paragraph once. Fill the gaps you are surest of first; each paragraph you place leaves fewer for the rest. The extra paragraph usually uses the words of the text but says something the text contradicts, such as an ending that did not happen.\n\n> **Watch out.** Check the extra paragraph against the facts of the text: if the writer kept the clock, a paragraph that says it was sold cannot fit anywhere.",
        "考试时，先读一遍带空格的全文，把握事件或观点如何展开。再把抽出的每个段落读一遍。先填最有把握的空格，每放好一段，剩下的选择就少一些。多出的那一段通常用的是文章里的词，说的却是文章否定的内容，比如一个并没有发生的结局。\n\n> **注意。** 用文章的事实核对多出的那一段：如果作者留下了那座钟，说钟被卖掉的段落就放在哪里都不对。",
      ),
      solvedChoiceGenerator(
        t("Choose the paragraph that fills the gap named below the text.", "选出填入短文下方指定空格的段落。"),
        interleave(features.map((f) => items(f, true))),
      ),
    ),
  ],
});
