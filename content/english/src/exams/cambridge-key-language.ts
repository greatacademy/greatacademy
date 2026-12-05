// Cambridge A2 Key Reading Parts 4 and 5: a text with six gaps and three words to choose from for each, and an email
// with six gaps to fill with one word. Here every item is one gap in a sentence or two, so that each can be explained
// on its own. Every sentence is written for this course in the words of A2.

import { type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import {
  type Collocation,
  type GapItem,
  gapGenerator,
  type OpenGap,
  openGap,
  openQuestion,
  solvedCollocation,
} from "./cambridge-first-use-of-english.ts";
import { examTopic, solvedChoiceGenerator } from "./kit.ts";

// Part 4: three words for each gap.

const partners: readonly Collocation[] = [
  ["Can I ___ a photo of you and your friends?", "take", ["make", "do"], "take a photo"],
  ["We ___ our homework together after school.", "do", ["make", "take"], "do homework"],
  ["Please don't ___ so much noise; the baby is asleep.", "make", ["do", "have"], "make a noise"],
  ["Did you ___ a good time at the party?", "have", ["make", "spend"], "have a good time"],
  ["Let's ___ shopping on Saturday morning.", "go", ["do", "make"], "go shopping"],
  ["I'm sorry, I ___ a mistake in your name.", "made", ["did", "took"], "make a mistake"],
  ["My grandfather ___ a walk in the park every morning.", "takes", ["makes", "goes"], "take a walk"],
  ["Can you ___ me a favour and carry this bag?", "do", ["make", "give"], "do someone a favour"],
  ["We ___ a lot of money on our holiday last year.", "spent", ["paid", "used"], "spend money on"],
  ["She ___ the bus to school when it rains.", "takes", ["goes", "drives"], "take the bus"],
  ["Don't forget to ___ your teeth before bed.", "brush", ["wash", "clean"], "brush your teeth"],
  ["Could you ___ the light on, please? It's dark in here.", "turn", ["open", "make"], "turn on the light"],
  ["I ___ a terrible dream last night.", "had", ["made", "saw"], "have a dream"],
  ["Can I ___ a question about the homework?", "ask", ["say", "make"], "ask a question"],
  ["Our team ___ the match by two goals.", "won", ["beat", "got"], "win a match"],
  ["My little brother can't ___ the time yet.", "tell", ["say", "speak"], "tell the time"],
];

const meanings: readonly Collocation[] = [
  ["I'm ___ because I didn't sleep well last night.", "tired", ["bored", "busy"], "be tired"],
  ["The museum is ___ on Mondays, so we'll go on Tuesday.", "closed", ["empty", "finished"], "be closed"],
  ["This bag is too ___ for me. Can you help me carry it?", "heavy", ["hard", "strong"], "a heavy bag"],
  ["Please ___ for me outside the cinema at seven.", "wait", ["stay", "stop"], "wait for someone"],
  ["I can't ___ my keys. Have you seen them?", "find", ["look", "search"], "find something"],
  ["My sister is ___ in dancing and goes to classes twice a week.", "interested", ["interesting", "pleased"], "interested in"],
  ["We ___ to the radio while we cook dinner.", "listen", ["hear", "sound"], "listen to"],
  ["Could you ___ me your pen for a minute?", "lend", ["borrow", "keep"], "lend someone something"],
  ["It was a very ___ film, and we laughed a lot.", "funny", ["fun", "happy"], "a funny film"],
  ["The weather was ___ cold, so we stayed at home.", "too", ["very much", "enough"], "too cold"],
  ["He's afraid ___ big dogs.", "of", ["from", "with"], "afraid of"],
  ["We arrived ___ the station just in time.", "at", ["to", "on"], "arrive at"],
  ["The shop is ___ to the bank, on the left.", "next", ["near", "close"], "next to"],
  ["I ___ my umbrella at home, so I got wet.", "left", ["forgot", "lost"], "leave something somewhere"],
  ["The teacher ___ us a story about a brave girl.", "told", ["said", "spoke"], "tell someone a story"],
  ["We need to ___ the 8 o'clock train, so hurry up!", "catch", ["take up", "get on"], "catch a train"],
];

const choiceQuestion: Text = t("Choose the word that fits the gap.", "选出适合填入空格的词。");

/** keyVocabularyCloze is the Cambridge A2 Key topic of choosing the word for a gap. */
export const keyVocabularyCloze: TopicDef = examTopic({
  id: "key-vocabulary-cloze",
  title: t("Choosing the Word", "选词填空"),
  summary: t(
    "Choose the one word of three that fits a gap, as in Part 4 of A2 Key Reading and Writing: words that go together, then words of close meaning and the little words after them.",
    "按照 A2 Key 阅读与写作第 4 部分的形式，从三个词中选出适合空格的一个：先是常常连用的词，再是意思相近的词和它们后面的小词。",
  ),
  intro: t(
    "You *take* a photo but *make* a mistake, and you *lend* a pen to a friend but *borrow* one from them. Part 4 of A2 Key gives three words that look possible and asks which one English uses with the words around the gap.",
    "照相用 *take a photo*，犯错用 *make a mistake*；把笔借给朋友用 *lend*，向朋友借用 *borrow*。A2 Key 第 4 部分给出三个看起来都可以的词，问英语里和空格前后的词连用的是哪一个。",
  ),
  strand: "vocabulary",
  prerequisites: ["a2-words-common-words"],
  encompasses: [{ topic: "a2-words-common-words", weight: 0.2 }],
  xp: 6,
  points: [
    point(
      "key-word-partners",
      t("Words that go together", "常常连用的词"),
      t(
        "Some verbs go with some nouns, and the pairs are learned whole: *take a photo*, *do homework*, *make a mistake*, *have a good time*, *go shopping*. When you choose, read the noun after the gap and ask which verb English says with it. Thinking about the meaning alone is not enough, because *make*, *do* and *take* can all mean a kind of action.\n\n> **Watch out.** Do not put a Chinese pair word for word into English: we say *take a photo*, not *make a photo*, and *have a dream*, not *see a dream*.",
        "有些动词总和某些名词连用，要整体记忆：*take a photo*、*do homework*、*make a mistake*、*have a good time*、*go shopping*。选词时，先看空格后的名词，问英语里和它连用的是哪个动词。只想意思是不够的，因为 *make*、*do*、*take* 都可以表示某种动作。\n\n> **注意。** 不要把中文搭配逐字搬进英语：照相说 *take a photo*，不说 *make a photo*；做梦说 *have a dream*，不说 *see a dream*。",
      ),
      solvedChoiceGenerator(choiceQuestion, partners.map(solvedCollocation)),
    ),
    point(
      "key-close-meanings",
      t("Words of close meaning", "意思相近的词"),
      t(
        "Often the three words have close meanings, and only one fits the sentence. Look at the words just before and after the gap. *Listen* takes *to*, but *hear* does not; you *lend* something to someone and *borrow* it from them; *interested* is how you feel, and *interesting* is what something is. Many gaps are also a little word that a word always takes: *afraid of*, *arrive at*, *next to*.\n\n> **Watch out.** Read the whole sentence before you choose: *too cold* means more than you want, so *we stayed at home*, but *very* would not explain why.",
        "三个词的意思常常相近，只有一个符合句子。看空格紧前和紧后的词。*listen* 后面接 *to*，*hear* 不接；把东西借给别人用 *lend*，向别人借用 *borrow*；*interested* 说的是人的感受，*interesting* 说的是事物本身。还有很多空格考的是某个词固定搭配的小词：*afraid of*、*arrive at*、*next to*。\n\n> **注意。** 选之前读完整个句子：*too cold* 表示冷得超出了限度，所以 *we stayed at home*；用 *very* 就说不出这个原因。",
      ),
      solvedChoiceGenerator(choiceQuestion, meanings.map(solvedCollocation)),
    ),
  ],
});

// Part 5: one word for each gap.

const grammarWords: readonly OpenGap[] = [
  ["I've got ___ brother and two sisters.", ["a", "one"], ["an", "the"], "article"],
  ["My aunt is ___ artist, and she paints animals.", ["an"], ["a", "the"], "article"],
  ["We went to ___ cinema last night and saw a funny film.", ["the"], ["a", "an"], "article"],
  ["My birthday is ___ May, so it's soon.", ["in"], ["on", "at"], "preposition"],
  ["The party starts ___ eight o'clock.", ["at"], ["in", "on"], "preposition"],
  ["We always go to the beach ___ Sunday.", ["on"], ["in", "at"], "preposition"],
  ["I've lived here ___ three years.", ["for"], ["since", "from"], "preposition"],
  ["Thank you ___ your email. It was great to hear from you.", ["for"], ["to", "of"], "preposition"],
  ["___ you like the present I sent you?", ["did", "do"], ["are", "were"], "auxiliary"],
  ["I ___ never been to London, but I'd love to go.", ["have", "'ve"], ["had", "was"], "auxiliary"],
  ["We ___ watching TV when the lights went out.", ["were"], ["was", "are"], "auxiliary"],
  ["What ___ you doing at the moment?", ["are"], ["do", "is"], "auxiliary"],
  ["___ is a new café near my house.", ["there"], ["it", "this"], "pronoun"],
  ["My friends and I enjoyed ___ at the festival.", ["ourselves"], ["us", "we"], "pronoun"],
  ["This isn't my pen. Is it ___?", ["yours"], ["your", "you"], "pronoun"],
  ["It's cold today, so wear ___ coat.", ["your"], ["you", "yours"], "pronoun"],
];

const linkingWords: readonly OpenGap[] = [
  ["I wanted to go swimming, ___ it was too cold.", ["but"], ["so", "because"], "linker"],
  ["I stayed at home ___ I was ill.", ["because", "as", "since"], ["so", "but"], "linker"],
  ["It was raining, ___ we took the bus.", ["so"], ["because", "but"], "linker"],
  ["Call me ___ you get home, please.", ["when", "after", "once"], ["what", "where"], "linker"],
  ["We can go to the park ___ it doesn't rain.", ["if"], ["so", "but"], "linker"],
  ["The girl ___ sits next to me is from Spain.", ["who", "that"], ["which", "she"], "relative"],
  ["This is the book ___ I told you about.", ["that", "which"], ["who", "what"], "relative"],
  ["That's the café ___ we met for the first time.", ["where"], ["which", "what"], "relative"],
  ["There aren't ___ eggs left. Can you buy some?", ["any"], ["some", "much"], "quantifier"],
  ["How ___ money do you need for the trip?", ["much"], ["many", "lot"], "quantifier"],
  ["___ of my friends like football, but I prefer tennis.", ["most", "all", "some", "many", "both"], ["much", "every"], "quantifier"],
  ["I'm looking forward ___ seeing you next week.", ["to"], ["for", "at"], "fixed"],
  ["See you ___ Saturday! Have a good week.", ["on"], ["in", "at"], "preposition"],
  ["My best friend lives ___ to me, so we walk to school together.", ["next"], ["near", "close"], "fixed"],
  ["Would you like to come ___ dinner on Friday?", ["for", "to"], ["at", "on"], "fixed"],
  ["Write ___ soon and tell me all your news!", ["back"], ["again", "to"], "fixed"],
];

/** notes say why the wrong words of each gap do not fit, keyed by the sentence. */
const notes: Readonly<Record<string, readonly [string, string]>> = {
  "I've got ___ brother and two sisters.": [
    "*An* goes before a vowel sound, and *the* would mean a brother the reader already knows; this is one of several people.",
    "*an* 用在元音音素前；*the* 表示读者已经知道的那一个，而这里只是介绍有一个哥哥或弟弟。",
  ],
  "My aunt is ___ artist, and she paints animals.": [
    "*Artist* begins with a vowel sound, so it takes *an*, not *a*; and a job takes the article for one of many, not *the*.",
    "*artist* 以元音音素开头，要用 *an* 而不是 *a*；说职业时用表示“众多之一”的冠词，不用 *the*。",
  ],
  "We went to ___ cinema last night and saw a funny film.": [
    "We say *go to the cinema* for going to see a film, as with *the theatre*; *a* or *an* would mean any one of many cinemas.",
    "表示去看电影时说 *go to the cinema*，和 *the theatre* 一样；用 *a* 或 *an* 就成了随便哪家电影院。",
  ],
  "My birthday is ___ May, so it's soon.": [
    "Months take *in*; *on* is for days and dates, and *at* is for times.",
    "月份前用 *in*；*on* 用于某天或日期，*at* 用于钟点。",
  ],
  "The party starts ___ eight o'clock.": [
    "Clock times take *at*; *in* is for months and years, and *on* is for days.",
    "钟点前用 *at*；*in* 用于月份和年份，*on* 用于某天。",
  ],
  "We always go to the beach ___ Sunday.": [
    "Days take *on*; *in* is for months and *at* is for clock times.",
    "星期几前用 *on*；*in* 用于月份，*at* 用于钟点。",
  ],
  "I've lived here ___ three years.": [
    "A length of time takes *for*; *since* needs a starting point, such as *since 2020*, and *from* needs *to* after it.",
    "表示一段时间用 *for*；*since* 后面接起点，如 *since 2020*，*from* 要和 *to* 连用。",
  ],
  "Thank you ___ your email. It was great to hear from you.": [
    "We say *thank you for* something; *to* and *of* do not follow *thank you*.",
    "英语说 *thank you for* 某事；*thank you* 后面不接 *to* 或 *of*。",
  ],
  "___ you like the present I sent you?": [
    "A question with *like* needs *do* or *did*; *are* and *were* go with *-ing* forms or adjectives, not with *like*.",
    "含 *like* 的疑问句要用 *do* 或 *did*；*are* 和 *were* 接 -ing 形式或形容词，不能和 *like* 连用。",
  ],
  "I ___ never been to London, but I'd love to go.": [
    "*Been* needs *have* for the present perfect; *had* would put it in the past before another past event, and *was* cannot go before *been*.",
    "*been* 前要用 *have* 构成现在完成时；用 *had* 就成了过去某事之前，*was* 不能放在 *been* 前面。",
  ],
  "We ___ watching TV when the lights went out.": [
    "*We* takes *were* in the past continuous; *was* goes with *I*, *he*, *she* and *it*, and *are* is present.",
    "*we* 的过去进行时用 *were*；*was* 用于 *I*、*he*、*she*、*it*，*are* 是现在时。",
  ],
  "What ___ you doing at the moment?": [
    "*At the moment* and *doing* show the present continuous, which takes *are* with *you*; *do* does not go before *doing*, and *is* goes with *he*, *she* and *it*.",
    "*at the moment* 和 *doing* 说明用现在进行时，*you* 要配 *are*；*do* 不能放在 *doing* 前，*is* 用于 *he*、*she*、*it*。",
  ],
  "___ is a new café near my house.": [
    "*There is* says that something exists; *it* and *this* would need to point to something already named.",
    "*there is* 表示“有”；*it* 和 *this* 要指代前面已经提到的东西。",
  ],
  "My friends and I enjoyed ___ at the festival.": [
    "*Enjoy* needs an object, and when the people enjoy their own time it is *ourselves*; *us* and *we* are not used after *enjoyed* in this meaning.",
    "*enjoy* 后面要有宾语，表示自己玩得开心时用 *ourselves*；这个意思不用 *us* 或 *we*。",
  ],
  "This isn't my pen. Is it ___?": [
    "The word stands alone at the end, so it is *yours*; *your* needs a noun after it, and *you* would mean the person.",
    "这个词单独放在句末，所以用 *yours*；*your* 后面要接名词，*you* 指的是人本身。",
  ],
  "It's cold today, so wear ___ coat.": [
    "*Your* goes before a noun such as *coat*; *yours* stands alone, and *you* cannot go before a noun.",
    "*your* 放在 *coat* 这样的名词前；*yours* 单独使用，*you* 不能放在名词前。",
  ],
  "I wanted to go swimming, ___ it was too cold.": [
    "The two ideas are a contrast, so we use *but*; *so* would give a result and *because* a reason.",
    "两个意思是转折关系，所以用 *but*；*so* 引出结果，*because* 引出原因。",
  ],
  "I stayed at home ___ I was ill.": [
    "Being ill is the reason, so it takes *because*; *so* would come before the result, and *but* gives a contrast.",
    "生病是原因，所以用 *because*；*so* 放在结果前，*but* 表示转折。",
  ],
  "It was raining, ___ we took the bus.": [
    "Taking the bus is the result of the rain, so it takes *so*; *because* would need the reason after it, and *but* gives a contrast.",
    "坐公交是下雨的结果，所以用 *so*；*because* 后面要接原因，*but* 表示转折。",
  ],
  "Call me ___ you get home, please.": [
    "The gap gives a time, so it takes *when*; *what* and *where* do not begin a clause of time.",
    "空格表示时间，所以用 *when*；*what* 和 *where* 不能引导时间从句。",
  ],
  "We can go to the park ___ it doesn't rain.": [
    "Not raining is a condition, so it takes *if*; *so* gives a result and *but* a contrast.",
    "不下雨是条件，所以用 *if*；*so* 表示结果，*but* 表示转折。",
  ],
  "The girl ___ sits next to me is from Spain.": [
    "After a person, a relative clause begins with *who* or *that*; *which* is for things, and *she* would make two sentences.",
    "指人的定语从句用 *who* 或 *that*；*which* 用于指物，用 *she* 就成了两个句子。",
  ],
  "This is the book ___ I told you about.": [
    "After a thing, a relative clause begins with *that* or *which*; *who* is for people, and *what* does not follow a noun.",
    "指物的定语从句用 *that* 或 *which*；*who* 用于指人，*what* 不能放在名词后。",
  ],
  "That's the café ___ we met for the first time.": [
    "After a place, *where* begins the clause; *which* would need *in* at the end, and *what* does not follow a noun.",
    "地点后面用 *where* 引导从句；用 *which* 句末还要加 *in*，*what* 不能放在名词后。",
  ],
  "There aren't ___ eggs left. Can you buy some?": [
    "A negative sentence takes *any*; *some* is for positive sentences, and *much* is for things you cannot count, not eggs.",
    "否定句用 *any*；*some* 用于肯定句，*much* 修饰不可数名词，不能修饰 eggs。",
  ],
  "How ___ money do you need for the trip?": [
    "*Money* cannot be counted, so it takes *much*; *many* is for plurals, and *how lot* is not English.",
    "*money* 不可数，所以用 *much*；*many* 修饰复数名词，没有 *how lot* 的说法。",
  ],
  "___ of my friends like football, but I prefer tennis.": [
    "Before *of* and a plural, we use *most*, *some*, *many* or *all*; *much* is for things you cannot count, and *every* does not take *of*.",
    "*of* 加复数名词之前用 *most*、*some*、*many* 或 *all*；*much* 修饰不可数名词，*every* 后面不接 *of*。",
  ],
  "I'm looking forward ___ seeing you next week.": [
    "The phrase is *look forward to*; *for* and *at* do not go with it.",
    "固定短语是 *look forward to*，不用 *for* 或 *at*。",
  ],
  "See you ___ Saturday! Have a good week.": [
    "Days take *on*; *in* is for months and *at* is for clock times.",
    "星期几前用 *on*；*in* 用于月份，*at* 用于钟点。",
  ],
  "My best friend lives ___ to me, so we walk to school together.": [
    "The phrase is *next to*; *near* and *close* would not take *to* here in the same way, and *near to me* is not the usual form.",
    "固定短语是 *next to*；*near* 一般不加 *to*，*close* 要说 *close to*，但空格后的意思是“紧挨着”。",
  ],
  "Would you like to come ___ dinner on Friday?": [
    "We say *come for dinner* or *come to dinner*; *at* and *on* do not go before a meal.",
    "英语说 *come for dinner* 或 *come to dinner*；餐名前不用 *at* 或 *on*。",
  ],
  "Write ___ soon and tell me all your news!": [
    "The phrase that ends an email is *write back soon*; *write again* is possible English but does not fit *soon and tell me your news* as well, and *write to* needs a person after it.",
    "邮件结尾的固定说法是 *write back soon*；*write to* 后面要接人。",
  ],
};

/** keyGap is an open-cloze item whose wrong words are explained by its note. */
const keyGap = (gap: OpenGap): GapItem => {
  const note = notes[gap[0]];
  if (!note) throw new Error(`no note for ${gap[0]}`);
  return { ...openGap(gap), whyNot: () => t(...note) };
};

/** keyOpenCloze is the Cambridge A2 Key topic of typing the one word of a gap. */
export const keyOpenCloze: TopicDef = examTopic({
  id: "key-open-cloze",
  title: t("One Word for Each Gap", "每空填一个词"),
  summary: t(
    "Type the one word that a gap in an email needs, with no options, as in Part 5 of A2 Key Reading and Writing: articles, prepositions, helping verbs and pronouns, then linking words, relative words, quantifiers and phrases.",
    "按照 A2 Key 阅读与写作第 5 部分的形式，在邮件中没有选项的空格里填一个词：先是冠词、介词、助动词和代词，再是连接词、关系词、数量词和固定短语。",
  ),
  intro: t(
    "*Thank you ___ your email* needs *for*, and *___ is a new café near my house* needs *there*. Part 5 of A2 Key gives an email with gaps and no words to choose from, and almost every missing word is a small grammar word that the sentence around it decides.",
    "*Thank you ___ your email* 要填 *for*，*___ is a new café near my house* 要填 *there*。A2 Key 第 5 部分给出一封带空格的邮件，没有备选词，缺的几乎都是由前后句子决定的语法小词。",
  ),
  strand: "grammar",
  prerequisites: ["coordinating-conjunctions", "possessive-pronouns"],
  encompasses: [
    { topic: "coordinating-conjunctions", weight: 0.2 },
    { topic: "possessive-pronouns", weight: 0.2 },
  ],
  xp: 6,
  points: [
    point(
      "key-grammar-words",
      t("Articles, prepositions, helping verbs and pronouns", "冠词、介词、助动词和代词"),
      t(
        "Ask what the sentence is missing. Before a noun, it may need *a*, *an* or *the*, or a preposition of time such as *in May*, *on Sunday*, *at eight*. Next to a verb, it may need *do*, *did*, *have* or *are* to make a question or a tense. At the start of a sentence, *there* says that something exists. Type one word only, and spell it carefully.\n\n> **Watch out.** *Your* comes before a noun (*your coat*); *yours* stands alone (*Is it yours?*).",
        "先问句子缺什么。名词前可能缺 *a*、*an*、*the*，或者时间介词，如 *in May*、*on Sunday*、*at eight*。动词旁可能缺 *do*、*did*、*have*、*are*，用来构成疑问句或时态。句首的 *there* 表示“有”。只填一个词，并注意拼写。\n\n> **注意。** *your* 放在名词前（*your coat*）；*yours* 单独使用（*Is it yours?*）。",
      ),
      gapGenerator("word-form", openQuestion, grammarWords.map(keyGap)),
    ),
    point(
      "key-linking-words",
      t("Linking words, relative words, quantifiers and phrases", "连接词、关系词、数量词和固定短语"),
      t(
        "Other gaps join two ideas or finish a phrase. Find how the ideas are linked: a contrast takes *but*, a reason *because*, a result *so*, a condition *if*, a time *when*. After a person, *who* begins a clause; after a thing, *that* or *which*; after a place, *where*. Before a noun, *much* goes with things you cannot count and *many* with plurals, and *any* comes in questions and negatives. Emails also use fixed phrases: *looking forward to*, *write back soon*, *next to*.\n\n> **Watch out.** *Because* gives the reason and *so* gives the result: *I stayed at home because I was ill*, but *I was ill, so I stayed at home*.",
        "另一些空格连接两个意思，或补全一个短语。先看两个意思是什么关系：转折用 *but*，原因用 *because*，结果用 *so*，条件用 *if*，时间用 *when*。指人用 *who* 引导从句，指物用 *that* 或 *which*，指地点用 *where*。名词前，*much* 修饰不可数名词，*many* 修饰复数名词，*any* 用于疑问句和否定句。邮件里还常用固定短语：*looking forward to*、*write back soon*、*next to*。\n\n> **注意。** *because* 引出原因，*so* 引出结果：*I stayed at home because I was ill*，而 *I was ill, so I stayed at home*。",
      ),
      gapGenerator("word-form", openQuestion, linkingWords.map(keyGap)),
    ),
  ],
});
