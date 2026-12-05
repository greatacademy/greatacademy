// Cambridge C1 Advanced Reading Part 6: cross-text multiple matching. Each set has four short texts, A to D, in which
// four writers give their views on one question. Every point the writers discuss splits them either two against two
// or three against one: a two-two split asks which writer shares a given writer's view, and a three-one split asks
// which writer has a different view from the others, or from a given writer.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type LabelledItem, labelGenerator } from "./kit.ts";

/** Pair is a text in English and in Chinese. */
type Pair = readonly [en: string, zh: string];

/** Aspect is one point the four writers discuss: what it is about, each writer's view, and the side each view is on. */
interface Aspect {
  /** about names the point in English, to end a question such as "Which writer shares A's view on …?". */
  readonly about: Pair;
  readonly sides: readonly [number, number, number, number];
  readonly views: readonly [Pair, Pair, Pair, Pair];
  /** askFrom lists the writers a question is asked from: anchors of a two-two split, the majority writers named in "different from X" questions of a three-one split. */
  readonly askFrom: readonly number[];
}

/** CrossSet is a question, four writers' texts on it, and the points on which they agree and differ. */
interface CrossSet {
  readonly question: string;
  readonly texts: readonly [string, string, string, string];
  readonly aspects: readonly Aspect[];
}

const letters = ["A", "B", "C", "D"] as const;

const written: readonly CrossSet[] = [
  {
    question: "Four teachers give their views on replacing printed textbooks with tablets in schools.",
    texts: [
      "Supporters of tablets are right about one thing: once the devices are bought, schools save a great deal, since digital books cost far less than printed ones and never need reprinting. But we should not pretend that a screen is simply a page that glows. Study after study suggests that students who read long texts on screens remember less and follow arguments less fully than those who read on paper. Add the constant temptation of messages and games, which even the most disciplined teenager finds hard to resist, and the case for caution is strong. My advice is to introduce tablets slowly, subject by subject, keeping printed books wherever deep reading matters most.",
      "I have taught with tablets for three years, and I see no sign that my students understand less than they did with paper; the research on screen reading is far less clear than its critics claim. What worries me is money. The devices break, batteries fail and software must be updated, and the budget that was supposed to fall has risen every year. Distraction is a real problem too, of course; students will always find a way to open a game when the teacher's back is turned. Even so, half-measures make things worse. A school that runs two systems at once doubles the work for everyone, so if we are going to change, we should do it completely and at once.",
      "The promise of cheaper books is mostly an illusion. Tablets have to be replaced every few years, and schools must pay for repairs, security and technical staff, so the total cost is usually higher than that of printed books. I am also unconvinced that reading on a screen is equal to reading on paper; my own students skim on tablets and seem to miss the structure of longer arguments. And it would be foolish to ignore how easily a device full of notifications pulls attention away from the lesson. None of this means tablets have no place in the classroom. But they should be brought in step by step, with time to see what works.",
      "Much of the anxiety about tablets is, in my view, misplaced. Students are no more distracted by a well-managed device than by a window or a friend; teachers can lock apps during lessons, and most of the fuss comes from adults who did not grow up with screens. Nor have I seen convincing evidence that students learn less from a screen than from a page. Where I do agree with supporters is on cost: after the first few years, digital materials are far cheaper and easier to update. That said, no school should switch overnight. Teachers need time to learn, and a careful, gradual change avoids expensive mistakes.",
    ],
    aspects: [
      {
        about: ["whether reading on a screen affects understanding", "在屏幕上阅读是否影响理解"],
        sides: [0, 1, 0, 1],
        views: [
          ["students who read on screens remember and understand less", "在屏幕上阅读的学生记得更少、理解更浅"],
          ["the students understand no less, and the research is unclear", "学生的理解并没有变差，相关研究也不明确"],
          ["students skim on tablets and miss the structure of arguments", "学生在平板上只是略读，抓不住论证的结构"],
          ["there is no convincing evidence that students learn less", "没有令人信服的证据表明学生学得更少"],
        ],
        askFrom: [0, 1, 3],
      },
      {
        about: ["the cost of the change", "这一转变的花费"],
        sides: [0, 1, 1, 0],
        views: [
          ["schools save a great deal once the devices are bought", "设备买好以后，学校能省下很多钱"],
          ["the budget has risen every year because of repairs and updates", "因为维修和更新，预算每年都在增加"],
          ["the total cost is usually higher than that of printed books", "总花费通常比纸质书更高"],
          ["after the first few years, digital materials are far cheaper", "头几年过后，数字教材便宜得多"],
        ],
        askFrom: [0, 2],
      },
      {
        about: ["the risk that tablets distract students", "平板让学生分心的风险"],
        sides: [0, 0, 0, 1],
        views: [
          ["the temptation of messages and games is hard to resist", "信息和游戏的诱惑很难抵挡"],
          ["distraction is a real problem", "分心确实是个问题"],
          ["a device full of notifications pulls attention away", "满是通知的设备会把注意力拉走"],
          ["the worry about distraction is misplaced", "对分心的担忧是多余的"],
        ],
        askFrom: [0, 2],
      },
      {
        about: ["how quickly schools should make the change", "学校应该以多快的速度转变"],
        sides: [0, 1, 0, 0],
        views: [
          ["tablets should be introduced slowly, subject by subject", "应该一科一科地慢慢引入平板"],
          ["the change should be made completely and at once", "应该一次性全面转变"],
          ["tablets should be brought in step by step", "应该一步一步地引入平板"],
          ["no school should switch overnight", "任何学校都不该一夜之间转变"],
        ],
        askFrom: [3],
      },
    ],
  },
  {
    question: "Four writers give their views on whether endangered languages should be protected.",
    texts: [
      "Every language carries knowledge that exists nowhere else: names for plants that local healers use, words for winds and tides that took generations to learn. When a language dies, much of that knowledge dies with it, because it was never recorded in any other form. Yet I am wary of outsiders deciding which languages are worth saving. If a community chooses to switch to a larger language, that is its right, and our job is to support whatever it decides. Nor do I think archives are the answer; a dictionary on a shelf is not a living language, and the money would be better spent on teaching children. Those children, incidentally, lose nothing by growing up with two languages; if anything, they gain.",
      "Linguists estimate that around half of the world's seven thousand or so languages may disappear by the end of this century. Each loss is a loss for science, since languages hold knowledge of local plants, animals and landscapes that cannot be fully translated. Communities can do a great deal, but they cannot do it alone: without government money for schools, teachers and broadcasting in the language, the pull of a national language is simply too strong. Recording the last fluent speakers is also urgent, because once they are gone, nothing can bring their knowledge back. And parents need not fear that two languages will confuse their children; the research suggests the opposite.",
      "It is sad when a language disappears, but I think we exaggerate what is lost. Knowledge about medicinal plants or the weather can be, and often has been, recorded and translated into other languages; a language is a container, not the knowledge itself. That is why I support efforts to document endangered languages fully, in recordings and grammars, while speakers are still alive. What I would resist is any attempt by a government to keep a language alive against the wishes of its own speakers. The decision must be theirs. And there is no evidence that growing up with two languages harms a child in any way.",
      "Governments have a duty to protect the languages within their borders, just as they protect historic buildings, and that means paying for schools and media in those languages. I do not, however, accept the romantic claim that a unique body of knowledge disappears with each language. What people know about their environment can be expressed in any language, and much of it already has been. Documentation by linguists is valuable and should continue. But we should also be honest with parents: children who grow up speaking a small language at home may struggle at school if their command of the national language is weak, and families are right to weigh that.",
    ],
    aspects: [
      {
        about: ["whether knowledge is lost when a language dies", "语言消亡时知识是否随之丧失"],
        sides: [0, 0, 1, 1],
        views: [
          ["much unique knowledge dies with the language", "大量独有的知识随语言一起消亡"],
          [
            "each loss is a loss for science, as the knowledge cannot be fully translated",
            "每次消亡都是科学的损失，因为这些知识无法完全翻译",
          ],
          ["the knowledge can be recorded and translated, so we exaggerate the loss", "知识可以记录和翻译，所以我们夸大了损失"],
          ["what people know can be expressed in any language", "人们的知识可以用任何语言表达"],
        ],
        askFrom: [0, 2, 3],
      },
      {
        about: ["who should decide a language's future", "谁应该决定一种语言的未来"],
        sides: [0, 1, 0, 1],
        views: [
          ["the community itself, not outsiders", "由社群自己而不是外人决定"],
          ["communities need governments to pay for schools and broadcasting", "社群需要政府出钱办学校和广播"],
          ["the speakers, not a government acting against their wishes", "由使用者决定，而不是违背他们意愿的政府"],
          ["governments have a duty to protect and pay for the languages", "政府有责任保护这些语言并为之出钱"],
        ],
        askFrom: [0, 1],
      },
      {
        about: ["the value of recording languages in archives", "把语言记录存档的价值"],
        sides: [0, 1, 1, 1],
        views: [
          ["archives are not the answer; the money should go on teaching children", "存档不是办法，钱应该用来教孩子"],
          ["recording the last fluent speakers is urgent", "为最后一批流利的使用者录音刻不容缓"],
          ["documenting the languages fully is worth supporting", "全面记录这些语言值得支持"],
          ["documentation by linguists is valuable", "语言学家的记录工作很有价值"],
        ],
        askFrom: [1, 3],
      },
      {
        about: ["the effect on children of growing up with two languages", "在两种语言中长大对孩子的影响"],
        sides: [0, 0, 0, 1],
        views: [
          ["children lose nothing and may gain", "孩子不会有损失，反而可能受益"],
          ["research suggests two languages do not confuse children", "研究表明两种语言不会让孩子混乱"],
          ["there is no evidence that it harms a child", "没有证据表明它对孩子有害"],
          ["children may struggle at school, and parents are right to weigh that", "孩子在学校可能吃力，家长考虑这一点是对的"],
        ],
        askFrom: [1],
      },
    ],
  },
  {
    question: "Four writers give their views on whether space exploration is worth its cost.",
    texts: [
      "Critics of space spending often forget how much of daily life depends on it. Weather forecasts, satellite navigation and the communication systems used after natural disasters all grew out of space programs. That said, I find it hard to justify the enormous cost of sending people. Robotic missions have explored Mars for decades at a fraction of the price, and they need no air, food or ride home. One of the most encouraging developments of recent years has been the arrival of private companies, whose reusable rockets have cut the cost of reaching orbit dramatically. And the International Space Station, built and run by former rivals, shows that space can bring countries together.",
      "Defenders of space programs like to list the inventions that came from them, but many of those would have appeared anyway, and more cheaply, if the money had been spent directly on research here on Earth. As for crewed missions, they are mostly about national pride. Robots now do most of the real science, and do it better. I am also skeptical of the talk of cooperation: the new space race is driven by rivalry between nations, each eager to plant its flag first. The one hopeful sign is the private sector. Companies competing for contracts have brought prices down in a way that government agencies never managed.",
      "I am unconvinced by the argument that space research pays for itself through useful inventions; that case has been made too loudly and too often. The real value lies elsewhere. Human explorers can make judgments and respond to surprises in ways no machine can, and the sight of people walking on another world inspires young people to study science like nothing else. Space has also given us rare examples of rivals working side by side, as on the space station. I welcome the involvement of private firms, which have made launches far cheaper, provided governments still set the rules.",
      "It is easy to call space exploration a luxury, but the satellites that warn of hurricanes and guide ships and planes are direct products of it, and they save lives every day. I also believe there are things only human explorers can do; a geologist on the Moon can learn in a day what a robot might take a year to discover. Space has repeatedly brought nations together, from joint missions half a century ago to the space station today. What concerns me is the growing role of private companies. Their goals are profit and publicity, and I am not convinced they should be trusted with something that belongs to all of humanity.",
    ],
    aspects: [
      {
        about: ["the practical benefits of space programs on Earth", "太空计划在地球上的实际好处"],
        sides: [0, 1, 1, 0],
        views: [
          ["weather forecasts and navigation grew out of space programs", "天气预报和导航都源自太空计划"],
          ["the inventions would have come anyway, and more cheaply", "这些发明无论如何都会出现，而且更便宜"],
          ["the claim that space research pays for itself is overstated", "太空研究能“自己回本”的说法被夸大了"],
          ["satellites that save lives are direct products of space exploration", "拯救生命的卫星是太空探索的直接成果"],
        ],
        askFrom: [0, 1, 2],
      },
      {
        about: ["sending people rather than robots", "派人而不是机器人"],
        sides: [0, 0, 1, 1],
        views: [
          ["robots explore at a fraction of the price, so sending people is hard to justify", "机器人探索的花费只是零头，派人难以说得过去"],
          ["robots do the real science better, and crewed missions are about pride", "机器人更能胜任真正的科研，载人任务只是为了面子"],
          ["human explorers can respond to surprises and inspire the young", "人类探险者能应对意外，还能激励年轻人"],
          ["there are things only human explorers can do", "有些事只有人类探险者能做"],
        ],
        askFrom: [1, 3],
      },
      {
        about: ["whether space brings countries together", "太空是否让国家走到一起"],
        sides: [0, 1, 0, 0],
        views: [
          ["the space station shows space can bring countries together", "空间站表明太空能让国家走到一起"],
          ["the new space race is driven by rivalry between nations", "新的太空竞赛是由国家之间的竞争推动的"],
          ["space has given rare examples of rivals working side by side", "太空提供了对手并肩合作的难得例子"],
          ["space has repeatedly brought nations together", "太空一再让国家走到一起"],
        ],
        askFrom: [2, 3],
      },
      {
        about: ["the role of private companies", "私营公司的作用"],
        sides: [0, 0, 0, 1],
        views: [
          ["private companies are an encouraging development", "私营公司的出现令人鼓舞"],
          ["the private sector is the one hopeful sign", "私营部门是唯一的希望所在"],
          ["private firms are welcome, if governments set the rules", "欢迎私营公司，只要政府制定规则"],
          ["private companies should not be trusted with space", "不该把太空交给私营公司"],
        ],
        askFrom: [0],
      },
    ],
  },
  {
    question: "Four writers give their views on closing city centers to cars.",
    texts: [
      "When a city closes its center to cars, the first reaction is almost always anger. Yet in city after city, opposition fades within a year or two, once residents discover how pleasant the streets have become. Shopkeepers who predicted ruin usually find that people on foot stay longer and spend more than drivers who park, shop and leave. The air is noticeably cleaner, too; measurements in several European cities show sharp falls in pollution. The only condition I would insist on is that buses and trains are improved first. Telling people to leave the car at home is unfair if there is no reliable way to get into town without one.",
      "I have watched several car-free schemes from the start, and the pattern is always the same: loud protests, followed by quiet acceptance once people see the results. The improvement in air quality is undeniable, and children in particular benefit. I would be dishonest, however, if I said everyone gains. Small shops that depend on customers driving in from the suburbs often lose trade, and some close. That is why a ban must come after, not before, serious investment in public transportation, so that those customers have another way to reach them.",
      "Supporters of car bans often claim dramatic improvements in air quality, but the traffic does not disappear; much of it moves to the roads around the center, where people also live. Where bans do succeed is in bringing life back to shopping streets, as people on foot browse and return. The real danger is the way such schemes are introduced. When a city council imposes a ban without asking residents, the bitterness can last for years and spoil every later proposal. Consultation takes time, as does improving public transportation, which must happen first; both are worth the wait.",
      "A car-free center is cleaner and quieter, and the evidence on pollution is clear. But councils too often present these schemes as decisions already made, and residents who feel ignored rarely forgive it, however good the results. Local stores, too, have reason to worry: in my town, several family businesses lost customers who had always driven in, and they have not recovered. I disagree with those who say public transportation must be perfect before a ban. In my experience, it is the ban that creates the demand, and better services follow.",
    ],
    aspects: [
      {
        about: ["the effect of a ban on local shops", "禁车对本地商店的影响"],
        sides: [0, 1, 0, 1],
        views: [
          ["people on foot stay longer and spend more", "步行的人逗留更久、花钱更多"],
          ["small shops that depend on drivers often lose trade", "依赖开车顾客的小店常常生意变差"],
          ["bans bring life back to shopping streets", "禁车让购物街重新热闹起来"],
          ["family businesses lost customers and have not recovered", "家庭小店失去了顾客，至今没有恢复"],
        ],
        askFrom: [0, 1, 3],
      },
      {
        about: ["how residents come to feel about a ban", "居民最终对禁车的感受"],
        sides: [0, 0, 1, 1],
        views: [
          ["opposition fades within a year or two", "反对情绪一两年内就会消退"],
          ["protests are followed by quiet acceptance", "抗议之后是默默接受"],
          ["a ban imposed without asking can leave bitterness for years", "不征求意见就强推禁令，怨气会延续多年"],
          ["residents who feel ignored rarely forgive it", "感到被忽视的居民很少会原谅"],
        ],
        askFrom: [1, 2],
      },
      {
        about: ["the effect of a ban on air quality", "禁车对空气质量的影响"],
        sides: [0, 0, 1, 0],
        views: [
          ["the air is noticeably cleaner", "空气明显更干净了"],
          ["the improvement in air quality is undeniable", "空气质量的改善是无可否认的"],
          ["the traffic just moves to the roads around the center", "车流只是转移到了市中心周围的道路"],
          ["the evidence on pollution is clear", "关于污染的证据很明确"],
        ],
        askFrom: [0, 3],
      },
      {
        about: ["whether public transportation must be improved before a ban", "禁车之前是否必须改善公共交通"],
        sides: [0, 0, 0, 1],
        views: [
          ["buses and trains must be improved first", "必须先改善公共汽车和火车"],
          ["a ban must come after serious investment in transportation", "禁令必须在大力投资交通之后"],
          ["improving public transportation must happen first", "必须先改善公共交通"],
          ["the ban creates the demand, and better services follow", "禁令带来需求，更好的服务随之而来"],
        ],
        askFrom: [],
      },
    ],
  },
  {
    question: "Four writers give their views on whether teenagers should have part-time jobs.",
    texts: [
      "A part-time job taught me more about responsibility than any lesson did. Turning up on time, dealing politely with difficult customers and being trusted with the cash register are skills that stay with you. Earning my own money also changed the way I spent it; a pair of sneakers looks different when you know it cost you twelve hours of work. I would add one warning. More than about ten hours a week, and schoolwork starts to suffer; I saw friends whose grades fell sharply. But in the end the decision belongs to the teenager, and parents should support it rather than forbid it.",
      "Employers tell me they value young people who have held a job, and I understand why: a teenager who has worked in a café has learned to communicate, to follow instructions and to stay calm under pressure. Contrary to what many parents fear, the research I have seen finds little harm to schoolwork from a modest number of hours; students with jobs often become better at organizing their time. Having their own income also teaches them that money is limited. Parents should offer advice, but young people are old enough to make this choice themselves.",
      "I worked all through high school without any damage to my grades; if anything, having less free time made me more disciplined. But I would not pretend the job itself taught me much. I spent two years folding clothes in the same store, and the skills involved could be learned in an afternoon. Nor did it teach me the value of money; I spent nearly everything on concert tickets and clothes. Still, working was my own choice, and I am glad my parents respected it.",
      "I am not against teenagers working, but we should be realistic. Most of the jobs open to them are repetitive and teach very few skills that matter later. They do, at least, show young people how hard money is to earn, which is a useful lesson. The danger is to schoolwork: long evening shifts leave students tired, and grades often fall. That is why I think parents have not only the right but the duty to set limits, deciding how many hours, if any, are reasonable.",
    ],
    aspects: [
      {
        about: ["the effect of a job on schoolwork", "打工对学业的影响"],
        sides: [0, 1, 1, 0],
        views: [
          ["more than about ten hours a week harms schoolwork", "每周超过约十小时会影响学业"],
          ["a modest number of hours does little harm", "适量的工作时间几乎没有害处"],
          ["working did no damage and made them more disciplined", "打工没有损害成绩，反而让人更自律"],
          ["long shifts leave students tired, and grades often fall", "长时间轮班让学生疲惫，成绩常常下滑"],
        ],
        askFrom: [0, 1, 2],
      },
      {
        about: ["the skills a job teaches", "工作教会的技能"],
        sides: [0, 0, 1, 1],
        views: [
          ["a job teaches responsibility and dealing with customers", "工作教会责任感和与顾客打交道"],
          ["a job teaches communication and staying calm under pressure", "工作教会沟通和在压力下保持冷静"],
          ["the job taught little that could not be learned in an afternoon", "那份工作教的东西一个下午就能学会"],
          ["most teenage jobs are repetitive and teach few useful skills", "大多数青少年的工作很重复，学不到多少有用的技能"],
        ],
        askFrom: [0, 3],
      },
      {
        about: ["what earning money teaches", "挣钱教会了什么"],
        sides: [0, 0, 1, 0],
        views: [
          ["earning money changed the way they spent it", "自己挣钱改变了花钱的方式"],
          ["an income teaches that money is limited", "有收入让人明白钱是有限的"],
          ["it did not teach the value of money", "它并没有教会金钱的价值"],
          ["it shows how hard money is to earn", "它让人知道挣钱有多难"],
        ],
        askFrom: [0, 1],
      },
      {
        about: ["who should decide whether a teenager works", "谁应该决定青少年是否打工"],
        sides: [0, 0, 0, 1],
        views: [
          ["the decision belongs to the teenager", "决定权在青少年自己"],
          ["young people are old enough to choose", "年轻人已经大到可以自己选择"],
          ["it was their own choice, and their parents respected it", "这是自己的选择，父母尊重了它"],
          ["parents have the duty to set limits", "父母有责任设定限制"],
        ],
        askFrom: [2],
      },
    ],
  },
];

/** Quad is four things, one for each writer. */
type Quad<T> = readonly [T, T, T, T];

/** rotated moves every writer of a set k places along the letters, carrying their text, sides and views with them. */
function rotated(s: CrossSet, k: number): CrossSet {
  const move = <T>(xs: Quad<T>): Quad<T> => [0, 1, 2, 3].map((p) => xs[(p - k + 4) % 4]) as unknown as Quad<T>;
  return {
    question: s.question,
    texts: move(s.texts),
    aspects: s.aspects.map((a) => ({
      about: a.about,
      sides: move(a.sides),
      views: move(a.views),
      askFrom: a.askFrom.map((i) => (i + k) % 4),
    })),
  };
}

/** sets are the written sets, rotated so that the right answers spread over the four letters. */
const sets = written.map((s, i) => rotated(s, [0, 2, 3, 3, 1][i] ?? 0));

/** shownTexts shows a set's question and its four texts. */
const shownTexts = (s: CrossSet) => `*${s.question}*\n\n${s.texts.map((text, i) => `**${letters[i]}** ${text}`).join("\n\n")}`;

/** allViews lists every writer's view on an aspect, in both languages. */
const allViews = (a: Aspect): Pair => [
  a.views.map((v, i) => `**${letters[i]}**: ${v[0]}.`).join(" "),
  a.views.map((v, i) => `**${letters[i]}**：${v[1]}。`).join(" "),
];

/** odd finds the writer alone on their side of a three-one split. */
const odd = (a: Aspect) => a.sides.findIndex((side) => a.sides.filter((s) => s === side).length === 1);

const isTwoTwo = (a: Aspect) => odd(a) < 0;

/** shared asks, for each two-two point, which writer shares an anchor's view. */
function shared(s: CrossSet): readonly LabelledItem[] {
  return s.aspects.filter(isTwoTwo).flatMap((a) =>
    a.askFrom.map((anchor) => {
      const partner = a.sides.findIndex((side, i) => i !== anchor && side === a.sides[anchor]);
      const [en, zh] = allViews(a);
      return {
        shown: `${shownTexts(s)}\n\n**Which writer shares ${letters[anchor]}'s view on ${a.about[0]}?**`,
        right: partner,
        whyNot: (label: number) =>
          label === anchor
            ? t(
                `**${letters[anchor]}** is the writer named in the question; you need a different writer who agrees with them.`,
                `**${letters[anchor]}** 就是题目里提到的作者，你要找的是另一位与之观点相同的作者。`,
              )
            : t(
                `**${letters[label]}** takes the other side on ${a.about[0]}: ${a.views[label]?.[0]}, while **${letters[anchor]}** says ${a.views[anchor]?.[0]}.`,
                `在“${a.about[1]}”上，**${letters[label]}** 站在另一边：${a.views[label]?.[1]}；而 **${letters[anchor]}** 认为${a.views[anchor]?.[1]}。`,
              ),
        solution: t(
          `**${letters[partner]}**. On ${a.about[0]}, **${letters[anchor]}** says ${a.views[anchor]?.[0]}, and **${letters[partner]}** says ${a.views[partner]?.[0]}: the same view in other words. The other two writers take the opposite side.\n\n${en}\n\n**Check.** Find the sentence in each text that deals with ${a.about[0]}, and confirm that only **${letters[partner]}** stands where **${letters[anchor]}** does.`,
          `**${letters[partner]}**。在“${a.about[1]}”上，**${letters[anchor]}** 认为${a.views[anchor]?.[1]}，**${letters[partner]}** 认为${a.views[partner]?.[1]}，换了说法，观点相同。另外两位作者持相反看法。\n\n${zh}\n\n**检验。** 在每篇短文中找出谈“${a.about[1]}”的句子，确认只有 **${letters[partner]}** 和 **${letters[anchor]}** 站在同一边。`,
        ),
      };
    }),
  );
}

/** differing asks, for each three-one point, which writer differs from the others, and from named writers of the majority. */
function differing(s: CrossSet): readonly LabelledItem[] {
  return s.aspects
    .filter((a) => !isTwoTwo(a))
    .flatMap((a) => {
      const right = odd(a);
      const [en, zh] = allViews(a);
      const item = (question: string, named: number | undefined): LabelledItem => ({
        shown: `${shownTexts(s)}\n\n**${question}**`,
        right,
        whyNot: (label: number) =>
          label === named
            ? t(
                `**${letters[label]}** is the writer named in the question; you need a writer whose view differs from theirs.`,
                `**${letters[label]}** 就是题目里提到的作者，你要找的是观点与之不同的作者。`,
              )
            : t(
                `**${letters[label]}** agrees with the majority on ${a.about[0]}: ${a.views[label]?.[0]}.`,
                `在“${a.about[1]}”上，**${letters[label]}** 与多数人看法一致：${a.views[label]?.[1]}。`,
              ),
        solution: t(
          `**${letters[right]}**. On ${a.about[0]}, three writers stand together, but **${letters[right]}** says ${a.views[right]?.[0]}.\n\n${en}\n\n**Check.** Sort the four writers into two sides on ${a.about[0]} only, ignoring their other opinions; **${letters[right]}** should be alone on one side.`,
          `**${letters[right]}**。在“${a.about[1]}”上，三位作者观点一致，而 **${letters[right]}** 认为${a.views[right]?.[1]}。\n\n${zh}\n\n**检验。** 只按“${a.about[1]}”这一点把四位作者分成两边，不管他们的其他观点；**${letters[right]}** 应当独自站在一边。`,
        ),
      });
      return [
        item(`Which writer has a different view from the others on ${a.about[0]}?`, undefined),
        ...a.askFrom.map((named) => item(`Which writer has a different view from ${letters[named]} on ${a.about[0]}?`, named)),
      ];
    });
}

const question = t("Choose the writer, A, B, C or D.", "选择对应的作者：A、B、C 或 D。");

/** caeCrossText is the Cambridge C1 Advanced topic of comparing four writers' views across texts. */
export const caeCrossText: TopicDef = examTopic({
  id: "cae-cross-text",
  title: t("Cross-Text Multiple Matching", "跨文本多项匹配"),
  summary: t(
    "Compare four writers' views on one question and find who agrees or disagrees on a point, as in Part 6 of C1 Advanced Reading.",
    "按照 C1 Advanced 阅读第 6 部分的形式，比较四位作者对同一问题的看法，找出在某一点上谁赞同、谁反对。",
  ),
  intro: t(
    "Four writers answer the same question, and each takes a side on several points. C1 Advanced Part 6 asks you to hold their views side by side: who agrees with whom on cost, who stands alone on risk. Each answer depends on one point, not on the writer's opinion as a whole.",
    "四位作者回答同一个问题，在几个要点上各有立场。C1 Advanced 第 6 部分要求你把他们的看法放在一起比较：谁在花费上与谁一致，谁在风险上独树一帜。每道题只看一个要点，而不是作者的整体立场。",
  ),
  strand: "reading",
  prerequisites: ["fce-multiple-matching"],
  encompasses: [{ topic: "fce-multiple-matching", weight: 0.3 }],
  xp: 10,
  points: [
    point(
      "cae-shared-views",
      t("Finding Writers Who Agree", "找出观点相同的作者"),
      t(
        "A question such as *Which writer shares A's view on cost?* names one writer and one point. First find what **A** says on that point and put it in your own words. Then read the other three texts for the same point only: one writer will say the same thing in different words, and the other two will take the opposite side. Words such as *however*, *that said* and *where I do agree* often mark where a writer turns from one point to the next.\n\n> **Watch out.** Two writers can mention the same subject and still disagree about it: match the opinion, not the topic.",
        "像 *Which writer shares A's view on cost?* 这样的题，点出了一位作者和一个要点。先找出 **A** 在这一点上怎么说，用自己的话概括。然后只针对这一点读另外三篇：有一位作者换了说法表达相同的意思，另外两位站在对面。*however*、*that said*、*where I do agree* 这类词常常标出作者从一个要点转向另一个要点。\n\n> **注意。** 两位作者可能谈到同一件事却意见相反：要匹配的是观点，而不是话题。",
      ),
      labelGenerator(question, letters, interleave(sets.map(shared))),
    ),
    point(
      "cae-differing-views",
      t("Finding the Writer Who Differs", "找出观点不同的作者"),
      t(
        "A question such as *Which writer has a different view from the others on distraction?* means three writers agree on that point and one does not. Note each writer's position on the point in a word or two, such as *real risk* or *exaggerated*, and see which one stands alone. When the question names a writer, *a different view from C*, first decide which side **C** is on.\n\n> **Watch out.** A writer who agrees with the others on most points may still be the odd one out on the point asked about: judge only that point.",
        "像 *Which writer has a different view from the others on distraction?* 这样的题，意思是三位作者在这一点上意见一致，只有一位不同。用一两个词记下每位作者在这一点上的立场，比如*确有风险*或*言过其实*，看谁独自站在一边。题目点名某位作者时，比如 *a different view from C*，先判断 **C** 站在哪一边。\n\n> **注意。** 一位作者在大多数问题上与他人一致，在被问到的那一点上仍可能与众不同：只判断那一点。",
      ),
      labelGenerator(question, letters, interleave(sets.map(differing))),
    ),
  ],
});
