// CET-6 banked cloze: as in CET-4, one gap at a time with five words of a bank, in longer sentences and the words of
// C1. Every text is written for this course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { gapGenerator } from "./cambridge-first-use-of-english.ts";
import { type BankItem, bankGap, bankQuestion } from "./cet-banked-cloze.ts";
import { examTopic } from "./kit.ts";

const kinds: readonly BankItem[] = [
  [
    "Critics argue that the policy, though well meant, has had the ___ effect of driving small farmers off their land.",
    "unintended",
    ["intention", "intend", "intentionally", "policy"],
    t("between *the* and the noun *effect* the gap needs an adjective.", "*the* 和名词 *effect* 之间需要形容词。"),
  ],
  [
    "The committee will ___ the proposal carefully before making any recommendation.",
    "scrutinize",
    ["scrutiny", "scrutinizing", "careful", "recommendation"],
    t("after the modal *will* the gap needs a verb in its base form.", "情态动词 *will* 之后需要动词原形。"),
  ],
  [
    "Public trust in the media has declined ___ over the past two decades.",
    "steadily",
    ["steady", "steadiness", "decline", "trust"],
    t(
      "the gap follows the verb *has declined* and says how, so it needs an adverb.",
      "空格跟在动词 *has declined* 之后，说明方式，需要副词。",
    ),
  ],
  [
    "The ___ of the new vaccine has been confirmed in trials involving thousands of volunteers.",
    "effectiveness",
    ["effective", "effectively", "confirm", "volunteer"],
    t("after *The* and before *of* the gap needs a noun.", "*The* 之后、*of* 之前需要名词。"),
  ],
  [
    "Rather than ___ the problem, the government chose to set up yet another committee.",
    "addressing",
    ["address", "addressed", "committee", "problematic"],
    t("after *Rather than* in this sentence the verb takes the *-ing* form.", "本句中 *Rather than* 之后的动词用 *-ing* 形式。"),
  ],
  [
    "Many economists remain ___ about the prospects for growth next year.",
    "pessimistic",
    ["pessimism", "pessimistically", "prospect", "growth"],
    t("after *remain* the gap needs an adjective that describes the economists.", "*remain* 之后需要描述经济学家的形容词。"),
  ],
  [
    "The museum's collection was ___ damaged when the roof collapsed during the storm.",
    "severely",
    ["severe", "severity", "collapse", "storm"],
    t("between *was* and the participle *damaged* the gap needs an adverb.", "*was* 和分词 *damaged* 之间需要副词。"),
  ],
  [
    "The two leaders signed an agreement to ___ cooperation in science and education.",
    "strengthen",
    ["strength", "strong", "strongly", "agreement"],
    t("*to* before the object *cooperation* needs a verb in its base form.", "宾语 *cooperation* 前的 *to* 后面需要动词原形。"),
  ],
  [
    "Her ___ to detail made her the obvious choice to edit the final report.",
    "attention",
    ["attend", "attentive", "attentively", "obvious"],
    t(
      "after *Her* and before *to detail* the gap needs a noun: *attention to detail*.",
      "*Her* 之后、*to detail* 之前需要名词：*attention to detail*。",
    ),
  ],
  [
    "The rise in sea levels poses a serious threat to ___ cities around the world.",
    "coastal",
    ["coast", "coastline", "threaten", "seriously"],
    t("before the noun *cities* the gap needs an adjective.", "名词 *cities* 前面需要形容词。"),
  ],
  [
    "Researchers have ___ a link between long working hours and heart disease.",
    "established",
    ["establish", "establishment", "link", "disease"],
    t("after *have* the gap needs a past participle to form the present perfect.", "*have* 之后需要过去分词，构成现在完成时。"),
  ],
  [
    "The reform was intended to make the tax system simpler and more ___.",
    "transparent",
    ["transparency", "transparently", "simplify", "reform"],
    t("after *more* and joined by *and* to *simpler*, the gap needs an adjective.", "*more* 之后，又与 *simpler* 并列，需要形容词。"),
  ],
  [
    "The novel explores, with great ___, the inner life of a woman who has lost her son.",
    "sensitivity",
    ["sensitive", "sensitively", "explore", "inner"],
    t("after *with great* the gap needs a noun.", "*with great* 之后需要名词。"),
  ],
  [
    "Few people ___ how much water is needed to produce a single cotton shirt.",
    "realize",
    ["realization", "realistic", "realistically", "produce"],
    t("after the subject *Few people* the gap is the main verb, in the present tense.", "主语 *Few people* 之后需要一般现在时的谓语动词。"),
  ],
  [
    "The company's profits rose ___ after it moved its sales online.",
    "dramatically",
    ["dramatic", "drama", "profit", "online"],
    t("the gap says how the profits *rose*, so it needs an adverb.", "空格说明利润怎样 *rose*，需要副词。"),
  ],
  [
    "Without proper ___, even the best idea will fail to attract investors.",
    "funding",
    ["fund", "funded", "properly", "attract"],
    t("after the adjective *proper* the gap needs a noun.", "形容词 *proper* 之后需要名词。"),
  ],
  [
    "The government has been ___ for its slow response to the flood.",
    "criticized",
    ["criticism", "critical", "critically", "response"],
    t(
      "after *has been* and before *for* the gap needs a past participle: the passive.",
      "*has been* 之后、*for* 之前需要过去分词，构成被动语态。",
    ),
  ],
  [
    "The study found no ___ difference between the two groups of patients.",
    "significant",
    ["significance", "significantly", "signify", "patient"],
    t("between *no* and the noun *difference* the gap needs an adjective.", "*no* 和名词 *difference* 之间需要形容词。"),
  ],
  [
    "Technology has ___ changed the way people find and keep jobs.",
    "fundamentally",
    ["fundamental", "fundamentals", "technology", "change"],
    t("between *has* and *changed* the gap needs an adverb.", "*has* 和 *changed* 之间需要副词。"),
  ],
  [
    "Volunteers ___ that the old bridge be repaired rather than pulled down.",
    "proposed",
    ["proposal", "proposing", "repair", "bridge"],
    t(
      "the sentence needs a main verb in the past, with *that* beginning its object.",
      "句子需要一个过去时的谓语动词，*that* 引出宾语从句。",
    ),
  ],
  [
    "The ___ of plastic in the oceans is now a concern for scientists in every country.",
    "accumulation",
    ["accumulate", "accumulated", "concern", "ocean"],
    t("after *The* and before *of* the gap needs a noun.", "*The* 之后、*of* 之前需要名词。"),
  ],
  [
    "Some parents are ___ to let their children travel alone on public transport.",
    "reluctant",
    ["reluctance", "reluctantly", "travel", "transport"],
    t(
      "after *are* and before *to let* the gap needs an adjective: *be reluctant to* do.",
      "*are* 之后、*to let* 之前需要形容词：*be reluctant to* 做某事。",
    ),
  ],
  [
    "The new law aims to ___ workers from unfair dismissal.",
    "protect",
    ["protection", "protective", "protectively", "dismissal"],
    t("*aims to* needs a verb in its base form, and *workers* is its object.", "*aims to* 后面需要动词原形，*workers* 是它的宾语。"),
  ],
  [
    "The film's ___ ending left many viewers arguing about what had really happened.",
    "ambiguous",
    ["ambiguity", "ambiguously", "argue", "viewer"],
    t("between *The film's* and the noun *ending* the gap needs an adjective.", "*The film's* 和名词 *ending* 之间需要形容词。"),
  ],
  [
    "Demand for skilled workers far ___ supply in the technology sector.",
    "exceeds",
    ["excess", "excessive", "excessively", "supply"],
    t("*Demand* needs a main verb in the present; a singular subject takes *-s*.", "*Demand* 需要现在时的谓语动词；单数主语加 *-s*。"),
  ],
  [
    "The proposal was rejected on the grounds that it was ___ too expensive.",
    "simply",
    ["simple", "simplicity", "simplify", "reject"],
    t(
      "the gap comes before *too expensive* and strengthens it, so it needs an adverb.",
      "空格在 *too expensive* 前面，加强语气，需要副词。",
    ),
  ],
  [
    "Scientists are still ___ the long-term effects of the chemical on human health.",
    "investigating",
    ["investigation", "investigator", "chemical", "health"],
    t(
      "after *are still* and before the object, the gap needs the *-ing* form: the continuous.",
      "*are still* 之后、宾语之前需要 *-ing* 形式，构成进行时。",
    ),
  ],
  [
    "The city's population has grown ___ because of migration from the countryside.",
    "rapidly",
    ["rapid", "rapidity", "migrate", "population"],
    t("the gap says how the population *has grown*, so it needs an adverb.", "空格说明人口怎样 *has grown*，需要副词。"),
  ],
  [
    "A sense of ___ is essential if a team is to work well together.",
    "belonging",
    ["belong", "belonged", "essential", "together"],
    t(
      "after *A sense of* the gap needs a noun, here the *-ing* form used as a noun.",
      "*A sense of* 之后需要名词，这里是用作名词的 *-ing* 形式。",
    ),
  ],
  [
    "The professor's lectures are famous for being both ___ and entertaining.",
    "informative",
    ["inform", "information", "informatively", "lecture"],
    t(
      "after *both* and joined by *and* to the adjective *entertaining*, the gap needs an adjective.",
      "*both* 之后，又与形容词 *entertaining* 并列，需要形容词。",
    ),
  ],
];

const meanings: readonly BankItem[] = [
  [
    "Far from solving the problem, the new rules have only ___ it, and complaints have doubled.",
    "worsened",
    ["eased", "settled", "explained", "removed"],
    t(
      "*Far from solving* and *complaints have doubled* show the rules made things worse.",
      "*Far from solving* 和 *complaints have doubled* 说明新规让情况更糟。",
    ),
  ],
  [
    "The evidence is ___ at best: a few interviews and one small survey.",
    "thin",
    ["solid", "overwhelming", "reliable", "fresh"],
    t(
      "*at best* and the colon show the evidence is weak: only a few interviews and one survey.",
      "*at best* 和冒号说明证据不足：只有几次访谈和一项小调查。",
    ),
  ],
  [
    "Though she was praised as an overnight success, her career was in fact the product of years of ___ work.",
    "patient",
    ["sudden", "lucky", "careless", "brief"],
    t("*Though ... overnight success* contrasts with long, steady effort.", "*Though ... overnight success* 与多年的坚持形成对比。"),
  ],
  [
    "The two scientists reached the same conclusion ___: neither knew of the other's work.",
    "independently",
    ["jointly", "reluctantly", "publicly", "eventually"],
    t("the colon explains that neither knew of the other, so they worked separately.", "冒号说明两人互不知情，所以是各自独立得出的。"),
  ],
  [
    "Critics dismissed the plan as ___, arguing that it would cost far more than the city could ever afford.",
    "unrealistic",
    ["ambitious", "generous", "modest", "popular"],
    t(
      "*dismissed* and *cost far more than the city could ever afford* show it could never work.",
      "*dismissed* 和 *cost far more than the city could ever afford* 说明计划不切实际。",
    ),
  ],
  [
    "Rising temperatures have ___ the spread of insects into regions that were once too cold for them.",
    "enabled",
    ["prevented", "slowed", "reversed", "measured"],
    t("warmer weather lets insects move into places that were too cold before.", "气温升高使昆虫能进入以前太冷的地区。"),
  ],
  [
    "The minister's speech was deliberately ___, avoiding any firm promise that might later be used against her.",
    "vague",
    ["frank", "detailed", "passionate", "brief"],
    t("*avoiding any firm promise* describes a speech that is not clear on purpose.", "*avoiding any firm promise* 说明讲话有意含糊。"),
  ],
  [
    "Although the medicine relieves the symptoms, it does nothing to ___ the underlying cause of the disease.",
    "treat",
    ["reveal", "describe", "spread", "ignore"],
    t(
      "*Although ... relieves the symptoms* contrasts with dealing with the cause.",
      "*Although ... relieves the symptoms* 与针对病因治疗形成对比。",
    ),
  ],
  [
    "Small businesses, ___ by heavy taxes and slow payments, are closing at an alarming rate.",
    "burdened",
    ["supported", "encouraged", "rewarded", "attracted"],
    t(
      "*heavy taxes and slow payments* and *closing* show a weight that crushes them.",
      "*heavy taxes and slow payments* 和 *closing* 说明是重负。",
    ),
  ],
  [
    "The report's findings were ___ by later studies, which reached exactly the same results.",
    "confirmed",
    ["challenged", "rejected", "ignored", "delayed"],
    t("later studies with *exactly the same results* support the findings.", "后来的研究得出 *exactly the same results*，证实了这些发现。"),
  ],
  [
    "In an age of instant messages, the handwritten letter has become something of a ___.",
    "rarity",
    ["necessity", "habit", "burden", "requirement"],
    t(
      "*In an age of instant messages* means few people write letters by hand now.",
      "*In an age of instant messages* 说明现在很少有人手写信。",
    ),
  ],
  [
    "The scheme proved so ___ that it was soon copied by dozens of other towns.",
    "successful",
    ["costly", "controversial", "confusing", "temporary"],
    t("*so ... that it was soon copied* means it worked well.", "*so ... that it was soon copied* 说明它很成功。"),
  ],
  [
    "Many young graduates are ___ between the security of a government job and the freedom of starting a business.",
    "torn",
    ["united", "fixed", "satisfied", "employed"],
    t(
      "*between the security ... and the freedom* shows a hard choice between two wishes.",
      "*between the security ... and the freedom* 说明在两种愿望之间难以抉择。",
    ),
  ],
  [
    "Her explanation was so ___ that even students who had never studied physics could follow it.",
    "lucid",
    ["obscure", "lengthy", "technical", "hasty"],
    t(
      "*even students who had never studied physics could follow it* means it was very clear.",
      "*even students who had never studied physics could follow it* 说明讲解非常清楚。",
    ),
  ],
  [
    "The new evidence casts ___ on the official account of the accident.",
    "doubt",
    ["light", "praise", "blame", "pressure"],
    t("evidence that questions an account *casts doubt on* it.", "对说法提出质疑的证据是 *casts doubt on*。"),
  ],
  [
    "Because the river had flooded every spring for centuries, the farmers had learned to ___ it.",
    "anticipate",
    ["forget", "resist", "cause", "doubt"],
    t("something that happens every spring can be expected and prepared for.", "每年春天都发生的事，可以预料并做好准备。"),
  ],
  [
    "The book offers a ___ account of the war, giving equal weight to the views of both sides.",
    "balanced",
    ["biased", "brief", "personal", "dramatic"],
    t(
      "*giving equal weight to the views of both sides* defines a fair account.",
      "*giving equal weight to the views of both sides* 说明叙述公正。",
    ),
  ],
  [
    "Online reviews can be ___: some are written by the sellers themselves.",
    "misleading",
    ["helpful", "detailed", "popular", "honest"],
    t(
      "the colon explains that some reviews are written by sellers, so they may give a false picture.",
      "冒号说明有些评论是卖家自己写的，可能误导人。",
    ),
  ],
  [
    "The negotiations broke down after both sides refused to ___ on the question of wages.",
    "compromise",
    ["insist", "comment", "depend", "agree"],
    t("talks *broke down* because neither side would give way.", "谈判 *broke down*，是因为双方都不肯让步。"),
  ],
  [
    "Once a quiet fishing village, the town has been ___ into a busy centre of tourism.",
    "transformed",
    ["preserved", "abandoned", "reduced", "returned"],
    t(
      "*Once a quiet fishing village* and *busy centre* show a complete change.",
      "*Once a quiet fishing village* 和 *busy centre* 说明发生了彻底的变化。",
    ),
  ],
  [
    "The scientist was careful to ___ her claims, admitting that the sample was small.",
    "qualify",
    ["exaggerate", "repeat", "publish", "defend"],
    t(
      "*admitting that the sample was small* means she limited what she claimed.",
      "*admitting that the sample was small* 说明她对结论有所保留。",
    ),
  ],
  [
    "Supporters of the plan say it will create jobs; ___, its opponents warn that it will damage the environment.",
    "meanwhile",
    ["therefore", "similarly", "consequently", "likewise"],
    t(
      "the second clause gives the other side's view at the same time, not a result or a likeness.",
      "后一分句同时给出另一方的看法，而不是结果或相似之处。",
    ),
  ],
  [
    "The poet's early work was largely ___ during her lifetime and only recognized after her death.",
    "overlooked",
    ["celebrated", "published", "translated", "imitated"],
    t(
      "*only recognized after her death* means people paid it little attention before.",
      "*only recognized after her death* 说明她生前作品不受重视。",
    ),
  ],
  [
    "The drought has had a ___ effect on harvests, with some regions losing half their crops.",
    "devastating",
    ["minor", "positive", "gradual", "temporary"],
    t("*losing half their crops* shows the effect was very serious.", "*losing half their crops* 说明影响非常严重。"),
  ],
  [
    "Some experts fear that relying on machines to translate will ___ people's motivation to learn languages.",
    "undermine",
    ["increase", "explain", "reward", "test"],
    t("*fear* shows the effect is a bad one: it weakens motivation.", "*fear* 说明影响是负面的：削弱动力。"),
  ],
  [
    "The company has a ___ record on safety: not a single accident in twenty years.",
    "spotless",
    ["poor", "mixed", "short", "average"],
    t("the colon explains it: no accident in twenty years is a perfect record.", "冒号作了解释：二十年无事故是完美的记录。"),
  ],
  [
    "The old law, which nobody had obeyed for decades, was finally ___ last year.",
    "abolished",
    ["introduced", "enforced", "praised", "extended"],
    t(
      "a law *nobody had obeyed for decades* is one that is *finally* ended.",
      "一条 *nobody had obeyed for decades* 的法律 *finally* 被废除。",
    ),
  ],
  [
    "The professor's ideas, once considered ___, are now taught in every university.",
    "radical",
    ["ordinary", "obvious", "traditional", "outdated"],
    t(
      "*once considered ... are now taught in every university* contrasts a past view of the ideas as extreme with their acceptance today.",
      "*once considered ... are now taught in every university* 把过去被视为激进与今天的普遍接受作对比。",
    ),
  ],
  [
    "Unlike her ___ predecessor, the new director is willing to listen to criticism.",
    "stubborn",
    ["open", "humble", "flexible", "patient"],
    t(
      "*Unlike* and *willing to listen to criticism* call for the opposite of open.",
      "*Unlike* 和 *willing to listen to criticism* 要求与“开明”相反的词。",
    ),
  ],
  [
    "The results were ___ enough to persuade the government to fund a larger study.",
    "promising",
    ["disappointing", "confusing", "ordinary", "doubtful"],
    t(
      "results that *persuade the government to fund a larger study* must look good.",
      "能 *persuade the government to fund a larger study* 的结果一定很有希望。",
    ),
  ],
];

/** cet6BankedCloze is the banked cloze of CET-6, one gap at a time. */
export const cet6BankedCloze: TopicDef = examTopic({
  id: "cet-6-banked-cloze",
  title: t("CET-6 Banked Cloze", "六级选词填空"),
  summary: t(
    "Type the word from a bank that fits a gap in the longer sentences of CET-6: first by the kind of word, then by meaning.",
    "在六级较长的句子里，输入词库中适合空格的词：先看词性，再看词义。",
  ),
  intro: t(
    "The method is the same as in CET-4, but the sentences are longer and the link that decides the meaning may be several words away from the gap: *far from*, *rather than*, *once ... now* or a colon that explains.",
    "方法与四级相同，但句子更长，决定词义的关系词可能离空格有好几个词：*far from*、*rather than*、*once ... now*，或起解释作用的冒号。",
  ),
  strand: "vocabulary",
  prerequisites: ["cet-4-banked-cloze"],
  encompasses: [{ topic: "cet-4-banked-cloze", weight: 0.3 }],
  xp: 10,
  points: [
    point(
      "cet-6-banked-cloze-kinds",
      t("The kind of word in longer sentences", "长句中的词性"),
      t(
        "In a long sentence, find the part around the gap first: the subject and its verb, or the phrase the gap belongs to, and leave the rest aside. Then decide the kind of word as before: a noun after an article or an adjective, an adjective before a noun or after *be* and *remain*, an adverb beside a verb, a participle after *has* or *been*.\n\n> **Watch out.** A phrase set off by commas between the subject and its verb can hide which word the gap belongs to: read the sentence without it.",
        "在长句里，先找出空格所在的部分：主语和谓语，或空格所属的短语，其余部分先放一边。然后像以前一样判断词性：冠词或形容词后是名词，名词前或 *be*、*remain* 后是形容词，动词旁边是副词，*has* 或 *been* 后是分词。\n\n> **注意。** 主语和谓语之间用逗号隔开的插入语会让人看不清空格属于哪个词：去掉插入语再读一遍句子。",
      ),
      gapGenerator("word-form", bankQuestion, kinds.map(bankGap)),
    ),
    point(
      "cet-6-banked-cloze-meanings",
      t("Meaning from links far from the gap", "远距离的意思关系"),
      t(
        "Look for the words that set the direction of the sentence, even when they are far from the gap: *far from*, *rather than* and *unlike* point to an opposite; *once ... now* to a change; *so ... that* to a result; a colon to an explanation of the word itself. Choose the word that agrees with that direction.\n\n> **Watch out.** At this level the bank often holds a word that is right in tone but wrong in direction, *praised* for *criticized*: check whether the sentence is for or against before you choose.",
        "找出决定句子方向的词，即使它们离空格很远：*far from*、*rather than*、*unlike* 指向相反的意思；*once ... now* 指向变化；*so ... that* 指向结果；冒号后面是对这个词本身的解释。选出与这种方向一致的词。\n\n> **注意。** 这个级别的词库里常有语气相当、方向相反的词，比如用 *praised* 冒充 *criticized*：选之前先判断句子是褒还是贬。",
      ),
      gapGenerator("word-form", bankQuestion, meanings.map(bankGap)),
    ),
  ],
});
