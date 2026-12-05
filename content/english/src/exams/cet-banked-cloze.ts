// CET banked cloze: the paper gives a text with ten gaps and a bank of fifteen words. Here every item is one gap in a
// short paragraph with five words of a bank, so that each can be explained on its own: first the kind of word the gap
// needs decides, then its meaning. Every text is written for this course.

import { joinText, same, type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { filled, type GapItem, gapGenerator, shownGap } from "./cambridge-first-use-of-english.ts";
import { examTopic, quote } from "./kit.ts";

/** BankItem is a gap of a banked cloze: the text, the right word, four wrong words of the bank and what decides it. */
export type BankItem = readonly [shown: string, right: string, wrong: readonly [string, string, string, string], clue: Text];

/** capital starts a clause with a capital letter. */
const capital = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/** bankGap turns a gap of a banked cloze into a typed item whose solution says what decides it. */
export const bankGap = ([shown, right, wrong, clue]: BankItem): GapItem => ({
  shown: `${shownGap(shown)}\n\n**Words:** ${[right, ...wrong].sort().join(" · ")}`,
  accepted: [right],
  canonical: right,
  wrong: [wrong[0]],
  whyNot: (w) => t(`*${w}* is in the bank but does not fit here: ${clue.en}`, `*${w}* 在词库里，但不适合这里：${clue["zh-CN"]}`),
  solution: joinText([
    t(`${capital(clue.en)} So the gap takes **${right}**.`, `${clue["zh-CN"]}所以空格填 **${right}**。`),
    same(quote(filled(shown, right))),
    t(
      `**Check.** Read the sentence with **${right}** in place: the kind of word and its form fit the words around the gap, and the meaning fits the text.`,
      `**检验。** 把 **${right}** 代回去读一遍：词性和形式与空格前后的词相配，意思也符合上下文。`,
    ),
  ]),
});

/** bankQuestion is the question of every banked-cloze item. */
export const bankQuestion = t(
  "Type the word from the bank that best fits the gap. Each word in a bank is used once at most.",
  "从词库中选出最适合填入空格的词并输入。词库中的每个词最多用一次。",
);

const kinds: readonly BankItem[] = [
  [
    "Many students find it hard to ___ on their work when their phones are close by.",
    "concentrate",
    ["concentration", "concentrated", "efficient", "regularly"],
    t(
      "after *to* the gap needs a verb in its base form, and *on their work* follows it.",
      "*to* 后面需要动词原形，后面还接 *on their work*。",
    ),
  ],
  [
    "The new library has become ___ popular with older people, who use its computers to keep in touch with their families.",
    "increasingly",
    ["increase", "increasing", "popularity", "contact"],
    t("the gap comes before the adjective *popular*, so it needs an adverb.", "空格在形容词 *popular* 前面，需要副词。"),
  ],
  [
    "Scientists have found that regular exercise has a positive ___ on memory.",
    "effect",
    ["affect", "effective", "effectively", "remember"],
    t("after the adjective *positive* and the article *a*, the gap needs a noun.", "冠词 *a* 和形容词 *positive* 之后需要名词。"),
  ],
  [
    "Small businesses play an ___ role in creating jobs in the countryside.",
    "essential",
    ["essence", "essentially", "create", "employment"],
    t(
      "between *an* and the noun *role* the gap needs an adjective that begins with a vowel sound.",
      "*an* 和名词 *role* 之间需要一个以元音开头的形容词。",
    ),
  ],
  [
    "The city has ___ improved its public transport over the past ten years.",
    "greatly",
    ["great", "greatness", "improvement", "public"],
    t(
      "the gap sits between *has* and the past participle *improved*, so it needs an adverb.",
      "空格在 *has* 和过去分词 *improved* 之间，需要副词。",
    ),
  ],
  [
    "Online courses allow people to study at their own ___, without fixed timetables.",
    "pace",
    ["paced", "slowly", "allow", "flexible"],
    t("after the possessive *their own* the gap needs a noun.", "物主代词 *their own* 之后需要名词。"),
  ],
  [
    "Volunteers ___ more than two thousand trees along the river last spring.",
    "planted",
    ["plant", "planting", "green", "environment"],
    t("the sentence has no verb yet, and *last spring* asks for the past tense.", "句子还缺谓语动词，*last spring* 要求过去时。"),
  ],
  [
    "Good sleep is ___ to the health of young people, yet many get less than seven hours a night.",
    "vital",
    ["vitally", "vitality", "sleep", "health"],
    t(
      "after *is* and before *to* the gap needs an adjective: *be vital to* something.",
      "*is* 之后、*to* 之前需要形容词：*be vital to* 某事。",
    ),
  ],
  [
    "The company tries to reduce waste by ___ its packaging.",
    "recycling",
    ["recycle", "recycled", "waste", "rubbish"],
    t("after the preposition *by* a verb takes the *-ing* form.", "介词 *by* 之后的动词要用 *-ing* 形式。"),
  ],
  [
    "Researchers are still trying to ___ why some birds travel thousands of kilometres each year.",
    "explain",
    ["explanation", "explanatory", "distance", "seasonal"],
    t("*trying to* needs a verb in its base form, and *why* begins its object.", "*trying to* 后面需要动词原形，*why* 引出它的宾语。"),
  ],
  [
    "Her speech was short but deeply ___, and many in the audience were in tears.",
    "moving",
    ["moved", "move", "movement", "audience"],
    t(
      "after *deeply* and *was* the gap needs an adjective; the speech causes the feeling, so the *-ing* form.",
      "*was deeply* 之后需要形容词；是演讲引起感情，所以用 *-ing* 形式。",
    ),
  ],
  [
    "The museum offers free ___ to students on Wednesday afternoons.",
    "admission",
    ["admit", "admitted", "freely", "visit"],
    t("after the adjective *free* and before *to students* the gap needs a noun.", "形容词 *free* 之后、*to students* 之前需要名词。"),
  ],
  [
    "Farmers in the area depend ___ on rain, as there are few rivers nearby.",
    "heavily",
    ["heavy", "weight", "depend", "rain"],
    t(
      "the gap follows the verb *depend* and describes how much, so it needs an adverb.",
      "空格跟在动词 *depend* 之后，说明程度，需要副词。",
    ),
  ],
  [
    "A balanced diet should ___ fruit, vegetables, grains and some protein.",
    "include",
    ["inclusion", "including", "balance", "diet"],
    t("after the modal *should* the gap needs a verb in its base form.", "情态动词 *should* 之后需要动词原形。"),
  ],
  [
    "Many young people now see working from home as a ___ choice rather than a necessity.",
    "personal",
    ["person", "personally", "personality", "choose"],
    t("between *a* and the noun *choice* the gap needs an adjective.", "*a* 和名词 *choice* 之间需要形容词。"),
  ],
  [
    "The government has promised to make public services more ___ to people with disabilities.",
    "accessible",
    ["access", "accessibly", "promise", "service"],
    t(
      "after *more* and before *to* the gap needs an adjective: *accessible to* people.",
      "*more* 之后、*to* 之前需要形容词：*accessible to* 某人。",
    ),
  ],
  [
    "Without careful ___, even a small trip can become stressful.",
    "planning",
    ["plan", "planned", "carefully", "stress"],
    t(
      "after the adjective *careful* the gap needs a noun, and *planning* names the activity.",
      "形容词 *careful* 之后需要名词，*planning* 表示这一活动。",
    ),
  ],
  [
    "The two cities are ___ by a high-speed railway that takes less than an hour.",
    "connected",
    ["connect", "connection", "speedily", "railway"],
    t("after *are* and before *by* the gap needs a past participle: the passive.", "*are* 之后、*by* 之前需要过去分词，构成被动语态。"),
  ],
  [
    "Teachers report that students who read for pleasure tend to write more ___.",
    "fluently",
    ["fluent", "fluency", "pleasure", "report"],
    t("the gap describes how they *write*, so it needs an adverb.", "空格说明怎样 *write*，需要副词。"),
  ],
  [
    "The ___ of electric cars has risen sharply as their prices have fallen.",
    "popularity",
    ["popular", "popularly", "rise", "sharp"],
    t("after *The* and before *of* the gap needs a noun.", "*The* 之后、*of* 之前需要名词。"),
  ],
  [
    "Many parents ___ that their children spend too much time on games.",
    "complain",
    ["complaint", "complaining", "spend", "much"],
    t(
      "after the subject *Many parents* the gap is the main verb, in the present tense.",
      "主语 *Many parents* 之后需要谓语动词，用一般现在时。",
    ),
  ],
  [
    "A ___ number of graduates now start their own companies instead of looking for jobs.",
    "growing",
    ["grow", "growth", "grown", "jobs"],
    t(
      "between *A* and *number* the gap needs an adjective; a number that keeps rising is *growing*.",
      "*A* 和 *number* 之间需要形容词；不断增加的数量是 *growing*。",
    ),
  ],
  [
    "The report ___ several reasons for the fall in the number of visitors.",
    "identifies",
    ["identity", "identification", "reasonable", "visitors"],
    t(
      "*The report* needs a main verb, and a singular subject in the present takes *-s*.",
      "*The report* 需要谓语动词，单数主语一般现在时加 *-s*。",
    ),
  ],
  [
    "It is ___ to drink enough water during hot weather.",
    "advisable",
    ["advice", "advise", "advisably", "weather"],
    t("in *It is ___ to do*, the gap needs an adjective.", "在 *It is ___ to do* 句型中，空格需要形容词。"),
  ],
  [
    "The festival attracts visitors from all over the world, ___ in the summer months.",
    "especially",
    ["special", "specialty", "attract", "world"],
    t("the gap adds a comment to *in the summer months*, so it needs an adverb.", "空格修饰 *in the summer months*，需要副词。"),
  ],
  [
    "Some experts ___ that the new rules will reduce traffic in the city centre.",
    "predict",
    ["prediction", "predictable", "reduction", "traffic"],
    t(
      "after *Some experts* the gap is the main verb, and *that* begins its object.",
      "*Some experts* 之后需要谓语动词，*that* 引出宾语从句。",
    ),
  ],
  [
    "Learning a second language can improve ___ skills such as memory and attention.",
    "mental",
    ["mentally", "mind", "improve", "attention"],
    t("before the noun *skills* the gap needs an adjective.", "名词 *skills* 前面需要形容词。"),
  ],
  [
    "The bridge was ___ damaged in the storm and had to be closed for a month.",
    "badly",
    ["bad", "damage", "storm", "closed"],
    t("between *was* and the participle *damaged* the gap needs an adverb.", "*was* 和分词 *damaged* 之间需要副词。"),
  ],
  [
    "After years of ___, the scientists finally found a way to store solar energy cheaply.",
    "research",
    ["researched", "cheap", "find", "solar"],
    t("after *years of* the gap needs a noun.", "*years of* 之后需要名词。"),
  ],
  [
    "Students are ___ to hand in their essays by Friday.",
    "required",
    ["require", "requirement", "hand", "essay"],
    t(
      "after *are* and before *to hand in* the gap needs a past participle: *be required to* do.",
      "*are* 之后、*to hand in* 之前需要过去分词：*be required to* 做某事。",
    ),
  ],
  [
    "The guide spoke so ___ that even the children understood the history of the castle.",
    "clearly",
    ["clear", "clarity", "history", "understand"],
    t("after *so* the gap describes how the guide *spoke*, so it needs an adverb.", "*so* 后面的空格说明导游怎样 *spoke*，需要副词。"),
  ],
  [
    "Rising prices have made it ___ for young couples to buy a home.",
    "difficult",
    ["difficulty", "difficultly", "price", "buy"],
    t("in *make it ___ for someone to do*, the gap needs an adjective.", "在 *make it ___ for someone to do* 结构中，空格需要形容词。"),
  ],
];

const meanings: readonly BankItem[] = [
  [
    "Although the plan seemed simple, putting it into practice proved far more ___ than anyone expected.",
    "complicated",
    ["convenient", "obvious", "familiar", "relaxing"],
    t(
      "*Although ... seemed simple* sets up a contrast: it proved the opposite of simple.",
      "*Although ... seemed simple* 构成转折：实际情况与“简单”相反。",
    ),
  ],
  [
    "The shop lowered its prices, and as a ___, sales doubled within a month.",
    "result",
    ["reason", "method", "problem", "purpose"],
    t("the doubled sales come after the lower prices: *as a result*.", "销量翻倍发生在降价之后，是结果：*as a result*。"),
  ],
  [
    "Rather than ___ the old factory, the town turned it into a museum of local history.",
    "destroying",
    ["visiting", "building", "opening", "repairing"],
    t(
      "*Rather than* contrasts with keeping the factory as a museum, so the other choice was to pull it down.",
      "*Rather than* 与把工厂改成博物馆相对，另一个选择是拆掉它。",
    ),
  ],
  [
    "Doctors ___ that adults walk at least 7,000 steps a day to stay healthy.",
    "recommend",
    ["forbid", "doubt", "regret", "deny"],
    t("doctors give this as advice *to stay healthy*.", "医生为了 *stay healthy* 给出的是建议。"),
  ],
  [
    "The weather was so ___ that the flight was delayed for six hours.",
    "severe",
    ["pleasant", "mild", "calm", "pure"],
    t("*so ... that the flight was delayed* needs bad weather.", "*so ... that the flight was delayed* 需要恶劣的天气。"),
  ],
  [
    "At first the students were ___ about the new timetable, but after a few weeks most of them liked it.",
    "doubtful",
    ["enthusiastic", "certain", "grateful", "curious"],
    t(
      "*At first ... but ... liked it* shows that their first feeling was the opposite of liking.",
      "*At first ... but ... liked it* 说明他们起初的感受与喜欢相反。",
    ),
  ],
  [
    "Because the instructions were written in plain language, even beginners could ___ them easily.",
    "follow",
    ["ignore", "change", "forget", "translate"],
    t("plain language makes instructions easy to follow.", "浅显的语言让说明容易照着做。"),
  ],
  [
    "The museum's collection is ___: it has over two million objects from every continent.",
    "enormous",
    ["modest", "fragile", "ancient", "private"],
    t("the colon explains the word: two million objects is a very large collection.", "冒号后面解释这个词：两百万件藏品是非常大的收藏。"),
  ],
  [
    "Online shopping saves time; ___, it can lead people to buy things they do not need.",
    "however",
    ["therefore", "moreover", "similarly", "otherwise"],
    t("the second clause gives a disadvantage after an advantage, so a word of contrast.", "后一分句在优点之后讲缺点，需要表示转折的词。"),
  ],
  [
    "The team's success was not luck; it was the ___ of months of hard training.",
    "outcome",
    ["origin", "cause", "beginning", "absence"],
    t("success comes after months of training: it is what the training led to.", "成功出现在数月训练之后，是训练带来的结果。"),
  ],
  [
    "The village is so ___ that the nearest shop is a two-hour drive away.",
    "remote",
    ["crowded", "modern", "central", "noisy"],
    t("a two-hour drive to the nearest shop means the village is far from everything.", "开车两小时才到最近的商店，说明村子很偏远。"),
  ],
  [
    "Many people ___ their success to the support of their families.",
    "owe",
    ["lend", "refuse", "compare", "limit"],
    t(
      "*___ something to someone* meaning that someone made it possible is *owe*.",
      "表示“某事归功于某人”的是 *owe something to someone*。",
    ),
  ],
  [
    "The new medicine has fewer side effects, which makes it ___ for children.",
    "suitable",
    ["harmful", "expensive", "rare", "useless"],
    t("fewer side effects make a medicine better for children, not worse.", "副作用少使药物更适合儿童，而不是更差。"),
  ],
  [
    "She ___ the job offer because it would have meant moving away from her parents.",
    "declined",
    ["accepted", "welcomed", "created", "advertised"],
    t(
      "*because it would have meant moving away* gives a reason for saying no.",
      "*because it would have meant moving away* 是拒绝的理由。",
    ),
  ],
  [
    "Unlike his quiet brother, Tom is ___ and loves meeting new people.",
    "outgoing",
    ["shy", "patient", "modest", "anxious"],
    t(
      "*Unlike his quiet brother* and *loves meeting new people* call for the opposite of quiet.",
      "*Unlike his quiet brother* 和 *loves meeting new people* 要求与“安静”相反的词。",
    ),
  ],
  [
    "The fire spread ___ because of the strong wind, and soon the whole hill was burning.",
    "rapidly",
    ["gently", "rarely", "partly", "calmly"],
    t(
      "*strong wind* and *soon the whole hill* tell us the fire moved fast.",
      "*strong wind* 和 *soon the whole hill* 说明火势蔓延得很快。",
    ),
  ],
  [
    "To ___ energy, the school turns off the heating in empty classrooms.",
    "conserve",
    ["consume", "produce", "waste", "measure"],
    t("turning off heating in empty rooms is done to save energy.", "关掉空教室的暖气是为了节约能源。"),
  ],
  [
    "The experiment had to be ___ because some of the equipment was broken.",
    "postponed",
    ["completed", "praised", "copied", "published"],
    t("broken equipment means it could not go ahead as planned.", "设备坏了，实验无法按计划进行。"),
  ],
  [
    "Reading widely helps you ___ your vocabulary without studying word lists.",
    "expand",
    ["reduce", "test", "hide", "repeat"],
    t("reading widely makes your vocabulary larger.", "广泛阅读使词汇量变大。"),
  ],
  [
    "The two reports came to ___ conclusions: one said prices would rise, the other that they would fall.",
    "opposite",
    ["similar", "careful", "final", "useful"],
    t("the colon shows one said *rise* and the other *fall*.", "冒号后说明一份说 *rise*，另一份说 *fall*。"),
  ],
  [
    "Mobile payment has become so ___ in China that some young people rarely carry cash.",
    "common",
    ["rare", "strange", "costly", "risky"],
    t("*so ... that ... rarely carry cash* means it is used everywhere.", "*so ... that ... rarely carry cash* 说明它非常普遍。"),
  ],
  [
    "The volunteers worked through the night, and by morning they were completely ___.",
    "exhausted",
    ["refreshed", "excited", "ashamed", "surprised"],
    t("working all night leaves people very tired.", "通宵工作会让人筋疲力尽。"),
  ],
  [
    "Good teachers ___ their students to ask questions instead of only memorizing answers.",
    "encourage",
    ["prevent", "warn", "force", "forbid"],
    t(
      "*to ask questions instead of only memorizing* is something good teachers want, so they support it.",
      "*to ask questions instead of only memorizing* 是好老师所希望的，所以是鼓励。",
    ),
  ],
  [
    "The price of fresh vegetables tends to ___ in winter, when less is grown locally.",
    "rise",
    ["fall", "stay", "end", "vary"],
    t(
      "*when less is grown locally* means fewer vegetables, so they cost more.",
      "*when less is grown locally* 说明供应减少，所以价格上涨。",
    ),
  ],
  [
    "Most of the old houses in the street have been ___ and now look as they did a hundred years ago.",
    "restored",
    ["removed", "replaced", "abandoned", "rented"],
    t(
      "*now look as they did a hundred years ago* means they were brought back to their old state.",
      "*now look as they did a hundred years ago* 说明它们被修复回原样。",
    ),
  ],
  [
    "The speaker gave several ___ examples, which made her argument easy to understand.",
    "concrete",
    ["abstract", "vague", "general", "endless"],
    t("examples that make an argument easy to understand are real and specific.", "让论点容易理解的例子是具体的。"),
  ],
  [
    "Although the hotel was cheap, it was clean and ___, so we had no complaints.",
    "comfortable",
    ["crowded", "noisy", "dirty", "dark"],
    t("*clean and ___* and *no complaints* call for something good.", "*clean and ___* 和 *no complaints* 需要一个褒义词。"),
  ],
  [
    "The old man lives alone, so his neighbours ___ on him every day to make sure he is all right.",
    "check",
    ["depend", "insist", "comment", "count"],
    t(
      "*to make sure he is all right* means they go to see how he is: *check on*.",
      "*to make sure he is all right* 说明他们去看望他：*check on*。",
    ),
  ],
  [
    "Traffic in the city centre has fallen by a ___ since cars were banned on weekends.",
    "third",
    ["number", "level", "rate", "rule"],
    t("*has fallen by a ___* needs an amount: *by a third*.", "*has fallen by a ___* 需要一个数量：*by a third*。"),
  ],
  [
    "Because the river is ___ in summer, boats cannot use it between July and September.",
    "shallow",
    ["deep", "wide", "clear", "busy"],
    t("boats cannot use a river that has little water.", "河水太浅，船无法通行。"),
  ],
];

/** cetBankedCloze is the banked cloze of CET-4, one gap at a time. */
export const cetBankedCloze: TopicDef = examTopic({
  id: "cet-4-banked-cloze",
  title: t("Banked Cloze", "选词填空"),
  summary: t(
    "Choose the word from a bank that fits a gap, as in the banked cloze of CET-4: first by the kind of word the gap needs, then by its meaning.",
    "按照大学英语四级选词填空的形式，从词库中选出适合空格的词：先看空格需要的词性，再看意思。",
  ),
  intro: t(
    "The bank holds words of every kind: nouns, verbs in several forms, adjectives and adverbs. Decide first what kind the gap needs from the words around it; that leaves only two or three words, and the meaning of the text picks one.",
    "词库里各种词都有：名词、几种形式的动词、形容词和副词。先根据空格前后的词判断需要什么词性，这样只剩两三个候选词，再根据上下文的意思选定一个。",
  ),
  strand: "vocabulary",
  prerequisites: ["suffixes-that-change-word-class", "choosing-transitions"],
  encompasses: [],
  xp: 10,
  points: [
    point(
      "cet-4-banked-cloze-kinds",
      t("The kind of word", "判断词性"),
      t(
        "Look at the words just before and after the gap. After *a*, *the* or an adjective comes a noun; before a noun, an adjective; after *to* or *can*, a verb in its base form; after a preposition, the *-ing* form; beside a verb or an adjective, an adverb. A sentence with no main verb needs one, in the tense its time words ask for.\n\n> **Watch out.** The bank often holds a whole word family, *effect*, *effective* and *effectively*: the meaning fits all three, so only the kind of word decides.",
        "看空格前后的词。*a*、*the* 或形容词之后是名词；名词前是形容词；*to* 或 *can* 之后是动词原形；介词之后是 *-ing* 形式；修饰动词或形容词的是副词。句子缺少谓语时，要按时间词填入相应时态的动词。\n\n> **注意。** 词库里常有同一词族的几个词，如 *effect*、*effective* 和 *effectively*：意思都对得上，只能靠词性来决定。",
      ),
      gapGenerator("word-form", bankQuestion, kinds.map(bankGap)),
    ),
    point(
      "cet-4-banked-cloze-meanings",
      t("The meaning", "判断词义"),
      t(
        "When several words of the right kind remain, the text decides. Look for words that show how the ideas link: *although* and *but* turn to the opposite, *so*, *because* and *as a result* join a cause and its result, and a colon explains what came before. Then choose the word that agrees with that link.\n\n> **Watch out.** A word that often goes with the words beside the gap may still say the opposite of what the text means: test it against the link word, not only against its neighbours.",
        "如果剩下几个词性相同的词，要靠上下文来决定。找表示意思关系的词：*although*、*but* 表示转折，*so*、*because*、*as a result* 连接原因和结果，冒号解释前面的内容。然后选出与这种关系一致的词。\n\n> **注意。** 一个常与空格旁边的词搭配的词，意思仍可能与上下文相反：要用表示关系的词来检验，而不只是看它和前后的词是否搭配。",
      ),
      gapGenerator("word-form", bankQuestion, meanings.map(bankGap)),
    ),
  ],
});
