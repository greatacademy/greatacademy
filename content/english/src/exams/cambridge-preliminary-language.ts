// Cambridge B1 Preliminary Reading Parts 5 and 6: a text with six gaps and four words to choose from for each, and a
// text with six gaps to fill with one word. Here every item is one gap in a sentence or two, so that each can be
// explained on its own. Every sentence is written for this course in the words of B1.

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

// Part 5: four words for each gap.

const phrases: readonly Collocation[] = [
  ["I'd like to ___ a complaint about the noise from the flat upstairs.", "make", ["do", "give", "put"], "make a complaint"],
  ["We need to ___ a decision about the trip by Friday.", "make", ["take up", "do", "put"], "make a decision"],
  ["The new sports center will ___ place in the old factory.", "take", ["make", "have", "get"], "take place"],
  ["You should ___ advantage of the free lessons while they last.", "take", ["make", "get", "use"], "take advantage of"],
  ["Our class ___ a lot of money for the animal hospital.", "raised", ["rose", "grew", "lifted"], "raise money"],
  ["Could you ___ an eye on my bag while I buy a ticket?", "keep", ["hold", "put", "have"], "keep an eye on"],
  ["The bad weather ___ a lot of damage to the farm.", "caused", ["made", "did up", "gave up"], "cause damage"],
  ["I've ___ up my mind: I'm going to study art.", "made", ["done", "taken", "put"], "make up your mind"],
  ["He always ___ the truth, even when it is difficult.", "tells", ["says", "speaks", "talks"], "tell the truth"],
  ["Please ___ attention, because I will only explain this once.", "pay", ["give", "take", "put"], "pay attention"],
  ["My grandmother ___ a lot of pleasure from her garden.", "gets", ["takes on", "makes", "does"], "get pleasure from"],
  ["We had to ___ the plan when it started to rain.", "change", ["turn", "move", "switch on"], "change a plan"],
  ["She ___ her best in the race and came third.", "did", ["made", "gave up", "took"], "do your best"],
  ["It's a good idea to ___ a break every hour when you study.", "take", ["do", "make", "put"], "take a break"],
  ["I can't ___ the difference between the two songs.", "tell", ["say", "see to", "know"], "tell the difference"],
  ["The museum ___ free entry to students on Wednesdays.", "offers", ["lets", "accepts", "opens"], "offer something to someone"],
];

const meanings: readonly Collocation[] = [
  ["The concert was so popular that all the tickets were ___ in an hour.", "sold", ["bought", "spent", "paid"], "tickets were sold"],
  ["You need to ___ the form before you can join the club.", "complete", ["finish up", "end", "close"], "complete a form"],
  ["The weather forecast ___ that it would rain all weekend.", "said", ["told", "spoke", "talked"], "the forecast said"],
  ["It's not ___ to swim in the sea when the waves are this high.", "safe", ["secure", "sure", "careful"], "safe to do something"],
  ["The bus was ___, so I had to stand all the way home.", "full", ["complete", "busy", "whole"], "a full bus"],
  ["My brother is very good ___ fixing bikes.", "at", ["in", "on", "for"], "good at"],
  ["The hotel is ___ for its beautiful views of the lake.", "famous", ["known as", "popular with", "well"], "famous for"],
  ["I'm not used ___ getting up so early.", "to", ["for", "with", "of"], "used to doing"],
  ["She ___ her keys on the train and had to call her mom.", "left", ["forgot", "missed", "lost out"], "leave something somewhere"],
  ["We ___ the bus by two minutes and had to wait for the next one.", "missed", ["lost", "left", "failed"], "miss a bus"],
  ["Can you ___ me how to get to the library?", "tell", ["say", "explain", "speak"], "tell someone how"],
  ["The price of the trip ___ meals and a guide.", "includes", ["contains", "holds", "involves"], "the price includes"],
  ["He was so ___ in the book that he didn't hear the phone.", "interested", ["interesting", "bored", "keen"], "interested in"],
  ["Our team ___ the final, so we were very happy.", "won", ["beat", "gained", "earned"], "win a final"],
  ["Thanks for the advice. It was really ___.", "useful", ["used", "usual", "careful"], "useful advice"],
  ["The film was ___ on a true story about a young climber.", "based", ["made", "put", "built"], "based on"],
];

const choiceQuestion: Text = t("Choose the word that fits the gap.", "选出适合填入空格的词。");

/** petVocabularyCloze is the Cambridge B1 Preliminary topic of choosing the word for a gap from four. */
export const petVocabularyCloze: TopicDef = examTopic({
  id: "pet-vocabulary-cloze",
  title: t("Choosing the Word from Four", "四选一填空"),
  summary: t(
    "Choose the one word of four that fits a gap, as in Part 5 of B1 Preliminary Reading: verbs that go with nouns in fixed phrases, then words of close meaning and the little words after them.",
    "按照 B1 Preliminary 阅读第 5 部分的形式，从四个词中选出适合空格的一个：先是和名词构成固定短语的动词，再是意思相近的词和它们后面的小词。",
  ),
  intro: t(
    "You *make* a decision but *take* a break, and an event *takes place*. Part 5 of B1 Preliminary gives a short text with six gaps and four words for each, and the words are often close in meaning, so the answer depends on the words around the gap.",
    "做决定用 *make a decision*，休息用 *take a break*，活动举行用 *take place*。B1 Preliminary 第 5 部分给出一篇有六个空格的短文，每空四个选项，选项的意思常常相近，答案取决于空格前后的词。",
  ),
  strand: "vocabulary",
  prerequisites: ["key-vocabulary-cloze", "b1-words-common-words"],
  encompasses: [
    { topic: "key-vocabulary-cloze", weight: 0.3 },
    { topic: "b1-words-common-words", weight: 0.2 },
  ],
  xp: 7,
  points: [
    point(
      "pet-fixed-phrases",
      t("Verbs in fixed phrases", "固定短语里的动词"),
      t(
        "Many B1 gaps are a verb that goes with a noun: *make a decision*, *take place*, *raise money*, *pay attention*, *keep an eye on*, *do your best*. Read the noun after the gap, and sometimes the word after that, then ask which verb English uses with them. Two or three of the options could mean the action, but only one is said.\n\n> **Watch out.** *Say* and *tell* are close, but *tell* takes a person or *the truth*, *a story*, *the difference*; *say* takes the words themselves.",
        "B1 的很多空格考和名词连用的动词：*make a decision*、*take place*、*raise money*、*pay attention*、*keep an eye on*、*do your best*。先读空格后的名词，有时还要读再后面一个词，再问英语里和它们连用的是哪个动词。两三个选项都可能表示这个动作，但英语只这样说一种。\n\n> **注意。** *say* 和 *tell* 意思相近，但 *tell* 后面接人，或接 *the truth*、*a story*、*the difference*；*say* 后面接说的话本身。",
      ),
      solvedChoiceGenerator(choiceQuestion, phrases.map(solvedCollocation)),
    ),
    point(
      "pet-close-meanings",
      t("Words of close meaning", "意思相近的词"),
      t(
        "Other gaps give four words of close meaning, and the sentence decides. You *miss* a bus but *lose* a key; a bus is *full*, not *complete*; advice is *useful*, not *usual*. Look also at the little word after the gap, because many words always take the same one: *good at*, *famous for*, *based on*, *used to*.\n\n> **Watch out.** *Interested* is how a person feels and *interesting* is what a thing is: *He was interested in the book*, because *the book was interesting*.",
        "另一些空格给出四个意思相近的词，由句子决定选哪个。错过公共汽车用 *miss*，丢了钥匙用 *lose*；公共汽车满了说 *full*，不说 *complete*；建议有用说 *useful*，不说 *usual*。还要看空格后的小词，很多词总和同一个小词连用：*good at*、*famous for*、*based on*、*used to*。\n\n> **注意。** *interested* 说的是人的感受，*interesting* 说的是事物本身：*He was interested in the book*，因为 *the book was interesting*。",
      ),
      solvedChoiceGenerator(choiceQuestion, meanings.map(solvedCollocation)),
    ),
  ],
});

// Part 6: one word for each gap.

const grammarWords: readonly OpenGap[] = [
  ["I've been learning the guitar ___ I was ten.", ["since"], ["for", "from"], "preposition"],
  ["My sister is good ___ math, but I prefer history.", ["at"], ["in", "on"], "preposition"],
  ["The film was ___ boring that I fell asleep.", ["so"], ["such", "very"], "fixed"],
  ["It was ___ a hot day that we stayed indoors.", ["such"], ["so", "very"], "fixed"],
  ["This is the ___ interesting book I've read this year.", ["most"], ["more", "best"], "fixed"],
  ["My new phone is much cheaper ___ my old one.", ["than"], ["that", "then"], "fixed"],
  ["The bridge ___ built more than a hundred years ago.", ["was"], ["is", "has"], "auxiliary"],
  ["If I ___ more time, I would learn another language.", ["had"], ["have", "would"], "auxiliary"],
  ["By the time we arrived, the film ___ already started.", ["had"], ["has", "was"], "auxiliary"],
  ["We ___ better leave now, or we'll miss the train.", ["had", "'d"], ["have", "would"], "auxiliary"],
  ["You ___ wear a helmet when you ride a bike here. It's the law.", ["must", "should"], ["can", "may"], "auxiliary"],
  ["Have you ever been ___ a concert in the park?", ["to"], ["in", "at"], "preposition"],
  ["___ of my parents speak Spanish, so we use it at home.", ["both"], ["all", "each"], "quantifier"],
  ["There's very ___ milk left, so I'll buy some more.", ["little"], ["few", "much"], "quantifier"],
  [
    "I enjoy ___ new places with my friends.",
    ["visiting", "exploring", "seeing", "discovering", "finding", "trying"],
    ["visit", "to visit"],
    "fixed",
  ],
  ["She taught ___ to cook by watching videos.", ["herself"], ["her", "she"], "pronoun"],
];

const linkingWords: readonly OpenGap[] = [
  ["___ it was raining, we went for a walk.", ["although", "though"], ["despite", "because"], "linker"],
  ["We stayed inside ___ of the storm.", ["because"], ["since", "so"], "fixed"],
  ["I'll call you ___ soon as I get to the station.", ["as"], ["so", "when"], "fixed"],
  ["Take an umbrella in ___ it rains later.", ["case"], ["order", "fact"], "fixed"],
  ["She practices every day ___ that she can join the team.", ["so"], ["such", "for"], "linker"],
  ["You can't go in ___ you have a ticket.", ["unless"], ["if", "except"], "linker"],
  ["The man ___ car was parked outside came to move it.", ["whose"], ["who", "which"], "relative"],
  ["That was the summer ___ we first went camping.", ["when"], ["which", "what"], "relative"],
  ["The town, ___ is near the coast, is popular with tourists.", ["which"], ["that", "what"], "relative"],
  ["I don't know ___ to do about my broken bike.", ["what"], ["which", "that"], "relative"],
  [
    "He was tired. ___, he finished his homework before bed.",
    ["however", "still", "nevertheless", "anyway"],
    ["although", "but"],
    "linker",
  ],
  ["I'm looking forward ___ hearing from you.", ["to"], ["for", "at"], "fixed"],
  ["Thanks ___ the photos you sent last week!", ["for"], ["to", "of"], "preposition"],
  ["It depends ___ the weather, so let's decide tomorrow.", ["on"], ["of", "from"], "preposition"],
  ["___ you like it or not, the test is on Monday.", ["whether"], ["if", "either"], "linker"],
  ["Neither my brother ___ I can swim very well.", ["nor"], ["or", "and"], "fixed"],
];

/** notes say why the wrong words of each gap do not fit, keyed by the sentence. */
const notes: Readonly<Record<string, readonly [string, string]>> = {
  "I've been learning the guitar ___ I was ten.": [
    "*Since* gives the point when something began, here *I was ten*; *for* gives a length of time (*for five years*), and *from* needs *to* or *until* after it.",
    "*since* 引出开始的时间点，这里是 *I was ten*；*for* 后面接一段时间（*for five years*），*from* 后面要有 *to* 或 *until* 呼应。",
  ],
  "My sister is good ___ math, but I prefer history.": [
    "We say *good at* a subject or skill; *good in* and *good on* are not used this way.",
    "擅长某门学科或技能说 *good at*；不说 *good in* 或 *good on*。",
  ],
  "The film was ___ boring that I fell asleep.": [
    "Before an adjective alone, *so … that* gives a result; *such* needs a noun (*such a boring film*), and *very* cannot take *that* after it.",
    "形容词单独出现时用 *so … that* 表示结果；*such* 后面要有名词（*such a boring film*），*very* 后面不能接 *that* 从句。",
  ],
  "It was ___ a hot day that we stayed indoors.": [
    "Before *a* and a noun, *such … that* gives a result; *so* goes before an adjective alone, and *very a hot day* is not English.",
    "*a* 加名词前用 *such … that* 表示结果；*so* 用在单独的形容词前，*very a hot day* 不合英语语法。",
  ],
  "This is the ___ interesting book I've read this year.": [
    "*The* and *this year* show a superlative, and a long adjective takes *most*; *more* is a comparative, and *best* is the superlative of *good*, not of *interesting*.",
    "*the* 和 *this year* 表明这里是最高级，长形容词用 *most*；*more* 是比较级，*best* 是 *good* 的最高级，不能修饰 *interesting*。",
  ],
  "My new phone is much cheaper ___ my old one.": [
    "A comparative such as *cheaper* is followed by *than*; *then* means *next* or *at that time*, and *that* does not compare.",
    "比较级如 *cheaper* 后面接 *than*；*then* 意思是“然后”或“那时”，*that* 不表示比较。",
  ],
  "The bridge ___ built more than a hundred years ago.": [
    "*A hundred years ago* is the past, and the bridge did not build itself, so the past passive needs *was*; *is built* is the present, and *has built* is active.",
    "*a hundred years ago* 是过去，桥是被建造的，所以要用一般过去时的被动语态 *was*；*is built* 是现在时，*has built* 是主动语态。",
  ],
  "If I ___ more time, I would learn another language.": [
    "*Would learn* shows an imagined present, which takes the past form *had* after *if*; *have* belongs to a real possibility, and *would* does not go after *if* here.",
    "*would learn* 表示与现在事实相反的假设，*if* 从句要用过去式 *had*；*have* 用于真实可能的条件，这里 *if* 后面也不用 *would*。",
  ],
  "By the time we arrived, the film ___ already started.": [
    "The film started before another past event, *we arrived*, so it takes the past perfect *had*; *has* is present, and *was started* would make the film the thing started by someone.",
    "电影开始发生在另一个过去动作 *we arrived* 之前，要用过去完成时 *had*；*has* 是现在时，*was started* 则成了被动语态。",
  ],
  "We ___ better leave now, or we'll miss the train.": [
    "The fixed phrase for advice is *had better* (often *'d better*), even about now; *have better* and *would better* are not English.",
    "表示建议的固定说法是 *had better*（常缩写为 *'d better*），即使说的是现在；没有 *have better* 和 *would better* 的说法。",
  ],
  "You ___ wear a helmet when you ride a bike here. It's the law.": [
    "*It's the law* shows a duty, so *must* (or *should*) fits; *can* and *may* only give permission.",
    "*It's the law* 表明这是义务，所以用 *must*（或 *should*）；*can* 和 *may* 只表示允许。",
  ],
  "Have you ever been ___ a concert in the park?": [
    "*Been to* means *gone and come back*, so it is used for places and events you have visited; *been in* and *been at* describe where you were, not a visit.",
    "*been to* 表示“去过”，用于去过的地方和参加过的活动；*been in* 和 *been at* 说的是待在哪里，不是去过。",
  ],
  "___ of my parents speak Spanish, so we use it at home.": [
    "There are two parents, and *both* is used for two; *all* is for three or more, and *each* takes a singular verb (*each of them speaks*).",
    "父母是两个人，指两者用 *both*；*all* 用于三者或以上，*each* 后面的动词用单数（*each of them speaks*）。",
  ],
  "There's very ___ milk left, so I'll buy some more.": [
    "*Milk* cannot be counted, so *little* fits; *few* goes with plurals, and *very much milk left* would not explain why I'll buy more.",
    "*milk* 不可数，所以用 *little*；*few* 修饰复数名词，*very much milk left* 也说不出为什么要再买。",
  ],
  "I enjoy ___ new places with my friends.": [
    "*Enjoy* is followed by an *-ing* form, such as *visiting*; *enjoy visit* and *enjoy to visit* are not English.",
    "*enjoy* 后面接 *-ing* 形式，如 *visiting*；不说 *enjoy visit* 或 *enjoy to visit*。",
  ],
  "She taught ___ to cook by watching videos.": [
    "She taught the same person she is, so the reflexive *herself* is needed; *her* would mean another woman, and *she* cannot be an object.",
    "她教的是她自己，所以要用反身代词 *herself*；*her* 会指另一个女性，*she* 不能作宾语。",
  ],
  "___ it was raining, we went for a walk.": [
    "The two ideas contrast and the gap begins a clause, so *although* fits; *despite* needs a noun or an *-ing* form, not a clause, and *because* would make the rain the reason for the walk.",
    "两个意思是转折关系，空格后是一个从句，所以用 *although*；*despite* 后面接名词或 *-ing* 形式，不接从句，*because* 会把下雨说成散步的原因。",
  ],
  "We stayed inside ___ of the storm.": [
    "Before *of* and a noun, the reason is given by *because of*; *since* and *so* do not go before *of*.",
    "*of* 加名词前，表示原因要用 *because of*；*since* 和 *so* 不能放在 *of* 前面。",
  ],
  "I'll call you ___ soon as I get to the station.": [
    "The phrase is *as soon as*, meaning *immediately when*; *so soon as* and *when soon as* are not used.",
    "固定短语是 *as soon as*，意思是“一……就……”；没有 *so soon as* 或 *when soon as* 的说法。",
  ],
  "Take an umbrella in ___ it rains later.": [
    "*In case* means *because it might*; *in order* needs *to* after it, and *in fact* means *really*, which does not link the two ideas.",
    "*in case* 意思是“以防”；*in order* 后面要接 *to*，*in fact* 意思是“事实上”，不能连接这两个意思。",
  ],
  "She practices every day ___ that she can join the team.": [
    "*So that* gives a purpose; *such that* is not used for a purpose, and *for that* does not begin a clause of purpose.",
    "*so that* 表示目的；*such that* 不表示目的，*for that* 也不能引导目的从句。",
  ],
  "You can't go in ___ you have a ticket.": [
    "The meaning is *if you do not have a ticket*, which is *unless*; *if* gives the opposite meaning, and *except* does not begin a clause like this.",
    "意思是“如果没有票就不能进”，要用 *unless*；*if* 意思正好相反，*except* 不能这样引导从句。",
  ],
  "The man ___ car was parked outside came to move it.": [
    "The car belongs to the man, and *whose* shows belonging; *who* would need a verb after it, and *which* is for things.",
    "车是那个人的，表示所属要用 *whose*；*who* 后面要接动词，*which* 指物。",
  ],
  "That was the summer ___ we first went camping.": [
    "After a time such as *the summer*, *when* begins the clause; *which* would need a missing object in the clause, and *what* does not follow a noun.",
    "*the summer* 这样的时间名词后用 *when* 引导从句；用 *which* 时从句里要缺宾语，*what* 不能接在名词后。",
  ],
  "The town, ___ is near the coast, is popular with tourists.": [
    "Commas around the clause make it extra information, which takes *which*, not *that*; *what* does not follow a noun.",
    "从句两边有逗号，是补充说明，要用 *which* 而不是 *that*；*what* 不能接在名词后。",
  ],
  "I don't know ___ to do about my broken bike.": [
    "*What to do* asks about an action; *which to do* needs a choice of things named before, and *that to do* is not English.",
    "*what to do* 问的是该做什么；*which to do* 要先有可选的事物，*that to do* 不合英语语法。",
  ],
  "He was tired. ___, he finished his homework before bed.": [
    "After a full stop and before a comma, a contrast is shown by *however*; *although* and *but* join two parts of one sentence instead.",
    "句号之后、逗号之前表示转折，用 *however*；*although* 和 *but* 是在同一个句子里连接两部分的。",
  ],
  "I'm looking forward ___ hearing from you.": [
    "The phrase is *look forward to*, and here *to* is a preposition, so *hearing* follows; *for* and *at* do not go with it.",
    "固定短语是 *look forward to*，这里的 *to* 是介词，所以后面接 *hearing*；不用 *for* 或 *at*。",
  ],
  "Thanks ___ the photos you sent last week!": [
    "We thank someone *for* something; *thanks to* means *because of*, and *thanks of* is not used.",
    "感谢某事用 *thanks for*；*thanks to* 意思是“多亏”，没有 *thanks of* 的说法。",
  ],
  "It depends ___ the weather, so let's decide tomorrow.": [
    "The verb *depend* takes *on*; *depend of* and *depend from* are not English.",
    "动词 *depend* 后接 *on*；不说 *depend of* 或 *depend from*。",
  ],
  "___ you like it or not, the test is on Monday.": [
    "*Or not* after the clause gives the pattern *whether … or not*; *if … or not* does not begin a sentence this way, and *either* needs *or* between two choices.",
    "从句后有 *or not*，构成 *whether … or not*；*if … or not* 不能这样放在句首，*either* 要和 *or* 连接两个选项。",
  ],
  "Neither my brother ___ I can swim very well.": [
    "*Neither* is paired with *nor*; *or* goes with *either*, and *and* goes with *both*.",
    "*neither* 和 *nor* 搭配；*or* 和 *either* 搭配，*and* 和 *both* 搭配。",
  ],
};

/** petGap is an open-cloze item whose wrong words are explained by its note. */
const petGap = (gap: OpenGap): GapItem => {
  const note = notes[gap[0]];
  if (!note) throw new Error(`no note for ${gap[0]}`);
  return { ...openGap(gap), whyNot: () => t(...note) };
};

/** petOpenCloze is the Cambridge B1 Preliminary topic of typing the one word of a gap. */
export const petOpenCloze: TopicDef = examTopic({
  id: "pet-open-cloze",
  title: t("One Word for Each Gap at B1", "B1 每空填一个词"),
  summary: t(
    "Type the one word that a gap in a text needs, with no options, as in Part 6 of B1 Preliminary Reading: prepositions, helping verbs, comparisons and pronouns, then linking words, relative words and fixed phrases.",
    "按照 B1 Preliminary 阅读第 6 部分的形式，在短文中没有选项的空格里填一个词：先是介词、助动词、比较和代词，再是连接词、关系词和固定短语。",
  ),
  intro: t(
    "*The bridge ___ built a hundred years ago* needs *was*, and *___ it was raining, we went for a walk* needs *although*. Part 6 of B1 Preliminary gives a text with six gaps and no words to choose from; the missing words are grammar words, and the sentence around each gap decides which one.",
    "*The bridge ___ built a hundred years ago* 要填 *was*，*___ it was raining, we went for a walk* 要填 *although*。B1 Preliminary 第 6 部分给出一篇有六个空格的短文，没有备选词；缺的都是语法词，由空格所在的句子决定填哪个。",
  ),
  strand: "grammar",
  prerequisites: ["key-open-cloze", "relative-clauses", "past-perfect"],
  encompasses: [
    { topic: "key-open-cloze", weight: 0.3 },
    { topic: "relative-clauses", weight: 0.2 },
  ],
  xp: 7,
  points: [
    point(
      "pet-grammar-words",
      t("Prepositions, helping verbs, comparisons and pronouns", "介词、助动词、比较和代词"),
      t(
        "Ask what the sentence is missing. A verb may need a helping verb for its tense or the passive: *was built*, *had started*, *if I had*. An adjective may need *so*, *such*, *most* or *than*. A noun or an *-ing* form may need a preposition that the word before it always takes: *good at*, *been to*. Type one word only, and spell it carefully.\n\n> **Watch out.** *So* goes before an adjective alone (*so boring*); *such* goes before a noun (*such a hot day*).",
        "先问句子缺什么。动词可能缺构成时态或被动语态的助动词：*was built*、*had started*、*if I had*。形容词可能缺 *so*、*such*、*most* 或 *than*。名词或 *-ing* 形式前可能缺前面那个词固定搭配的介词：*good at*、*been to*。只填一个词，并注意拼写。\n\n> **注意。** *so* 用在单独的形容词前（*so boring*）；*such* 用在名词前（*such a hot day*）。",
      ),
      gapGenerator("word-form", openQuestion, grammarWords.map(petGap)),
    ),
    point(
      "pet-linking-words",
      t("Linking words, relative words and fixed phrases", "连接词、关系词和固定短语"),
      t(
        "Other gaps join two ideas. Find how they are linked: a contrast inside one sentence takes *although*, and across two sentences *however*; a condition that is negative takes *unless*; a purpose takes *so that*; a precaution takes *in case*. After a noun, *whose* shows belonging, *when* follows a time, and *which* follows a comma. Many gaps finish a phrase: *as soon as*, *because of*, *depend on*, *neither … nor*.\n\n> **Watch out.** *Although* begins a clause (*although it was raining*), but *despite* takes a noun (*despite the rain*).",
        "另一些空格连接两个意思。先看它们的关系：同一句里的转折用 *although*，跨两句的转折用 *however*；否定的条件用 *unless*；目的用 *so that*；以防万一用 *in case*。名词后，*whose* 表示所属，时间名词后用 *when*，逗号后用 *which*。很多空格是补全短语：*as soon as*、*because of*、*depend on*、*neither … nor*。\n\n> **注意。** *although* 后面接从句（*although it was raining*），*despite* 后面接名词（*despite the rain*）。",
      ),
      gapGenerator("word-form", openQuestion, linkingWords.map(petGap)),
    ),
  ],
});
