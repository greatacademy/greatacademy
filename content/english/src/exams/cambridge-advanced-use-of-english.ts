// Cambridge C1 Advanced Reading and Use of English Parts 1 to 4: the multiple-choice cloze, the open cloze, word
// formation and key word transformations. The test sets the first three as texts with eight gaps; here every item is one
// gap in a sentence, so that each can be explained on its own, and every wrong answer listed has a note of its own.
// Every sentence is written for this course.

import { type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import {
  type Collocation,
  type FormGap,
  formGap,
  formQuestion,
  type GapItem,
  gapGenerator,
  type OpenGap,
  openGap,
  openQuestion,
  solvedCollocation,
  type Transformation,
  transformation,
} from "./cambridge-first-use-of-english.ts";
import { examTopic, solvedChoiceGenerator } from "./kit.ts";

/** Note is why the wrong answers of one item do not fit, in English and Chinese. */
type Note = readonly [en: string, zh: string];

/** noted gives an item the feedback of its note, keyed by the sentence that shows it. */
function noted<T>(build: (item: T) => GapItem, key: (item: T) => string, notes: Readonly<Record<string, Note>>) {
  return (item: T): GapItem => {
    const note = notes[key(item)];
    if (!note) throw new Error(`no note for ${key(item)}`);
    return { ...build(item), whyNot: () => t(...note) };
  };
}

// Part 1: four words for each gap.

const phrases: readonly Collocation[] = [
  ["The report ___ attention to the gap between rich and poor regions.", "draws", ["pays", "takes", "puts"], "draw attention to"],
  ["The proposal met ___ strong opposition from local residents.", "with", ["by", "against", "from"], "meet with opposition"],
  ["Her research ___ the foundations for modern genetics.", "laid", ["made", "gave", "took"], "lay the foundations for"],
  ["It ___ without saying that safety comes first.", "goes", ["comes", "stands", "runs"], "it goes without saying"],
  ["The decision was taken on the ___ of the evidence available.", "basis", ["ground", "base", "reason"], "on the basis of"],
  ["The new rules will ___ effect from January.", "take", ["come", "make", "have"], "take effect"],
  ["She was ___ aware that her decision would be unpopular.", "well", ["deeply", "greatly", "strongly"], "well aware"],
  ["The film ___ a chord with audiences around the world.", "struck", ["hit", "touched", "rang"], "strike a chord with"],
  ["We need to ___ a balance between growth and the environment.", "strike", ["hit", "make", "hold"], "strike a balance"],
  ["The theory was put to the ___ in a series of experiments.", "test", ["exam", "check", "try"], "put to the test"],
  ["His remarks gave ___ to a heated debate.", "rise", ["cause", "start", "growth"], "give rise to"],
  ["The company has come under ___ for the way it treats its workers.", "fire", ["blame", "charge", "heat"], "come under fire"],
  ["The old town is ___ in history.", "steeped", ["soaked", "filled", "drenched"], "steeped in history"],
  ["In ___ of the evidence, the court found him innocent.", "view", ["sight", "sense", "point"], "in view of"],
  ["The discovery ___ doubt on the old theory.", "cast", ["put", "gave", "laid"], "cast doubt on"],
  ["He made no ___ to hide his disappointment.", "attempt", ["try", "trial", "intent"], "make no attempt to"],
];

const meanings: readonly Collocation[] = [
  ["The results were ___ with earlier findings.", "consistent", ["constant", "steady", "regular"], "consistent with"],
  ["___ the heavy rain, the match went ahead.", "Despite", ["Although", "However", "Even"], "despite something"],
  ["The plan is expensive. ___, it may be the only option.", "Nevertheless", ["Although", "Despite", "Whereas"], "nevertheless"],
  ["He agreed to help, ___ that he was paid for it.", "provided", ["unless", "despite", "although"], "provided that"],
  ["___ to popular belief, bats are not blind.", "Contrary", ["Opposite", "Against", "Despite"], "contrary to"],
  ["The policy affects everyone, ___ of their age.", "regardless", ["despite", "apart", "instead"], "regardless of"],
  ["She refused to ___ the blame for the mistakes of others.", "take", ["make", "give", "hold"], "take the blame"],
  ["The figures ___ to a steady rise in demand.", "point", ["show", "indicate", "suggest"], "point to"],
  ["It is ___ noting that the survey was small.", "worth", ["value", "merit", "useful"], "it is worth noting"],
  ["She ___ her success to hard work and a little luck.", "attributes", ["explains", "accounts", "blames"], "attribute something to"],
  ["The new law ___ into force next year.", "comes", ["goes", "gets", "turns"], "come into force"],
  ["There has been a ___ increase in prices this year.", "sharp", ["heavy", "tall", "hard"], "a sharp increase"],
  ["The plan was rejected on the ___ that it was too expensive.", "grounds", ["reasons", "causes", "terms"], "on the grounds that"],
  ["The town's economy ___ heavily on tourism.", "relies", ["trusts", "bases", "holds"], "rely on"],
  ["The museum is ___ to visitors free of charge on Sundays.", "open", ["free", "clear", "allowed"], "open to"],
  ["Few people were ___ of the risks at the time.", "aware", ["known", "careful", "sensible"], "aware of"],
];

const choiceQuestion: Text = t("Choose the word that best fits the gap.", "选出最适合填入空格的词。");

/** caeMultipleChoiceCloze is Part 1 of C1 Advanced Reading and Use of English. */
export const caeMultipleChoiceCloze: TopicDef = examTopic({
  id: "cae-multiple-choice-cloze",
  title: t("Choosing the Word at C1", "C1 四选一填空"),
  summary: t(
    "Choose the one word of four that fits a gap, as in Part 1 of C1 Advanced Reading and Use of English: words in fixed phrases, then linking words and words of close meaning.",
    "按照 C1 Advanced 阅读与英语运用第 1 部分的形式，从四个词中选出适合空格的一个：先是固定短语里的词，再是连接词和意思相近的词。",
  ),
  intro: t(
    "A film *strikes a chord* with its audience, a discovery *casts doubt* on a theory, and a law *comes into force*. At C1 the four options of Part 1 are often all possible words, and only the phrase English uses decides.",
    "电影 *strikes a chord* 引起共鸣，发现 *casts doubt on* 让人怀疑某个理论，法律 *comes into force* 生效。到了 C1，第 1 部分的四个选项常常都是说得通的词，只有英语惯用的说法才能决定答案。",
  ),
  strand: "vocabulary",
  prerequisites: ["fce-multiple-choice-cloze"],
  encompasses: [{ topic: "fce-multiple-choice-cloze", weight: 0.3 }],
  xp: 8,
  points: [
    point(
      "cae-fixed-phrases",
      t("Words in fixed phrases", "固定短语里的词"),
      t(
        "Many C1 gaps are one word of a phrase that is learned whole: *draw attention to*, *lay the foundations for*, *give rise to*, *strike a balance*, *put to the test*, *come under fire*. Read the words on both sides of the gap, and ask which option completes a phrase you know. The other options often mean almost the same thing, but English does not say them in this phrase.\n\n> **Watch out.** Do not choose by meaning alone: *pay attention* and *draw attention* are both English, but only *draw* goes with *attention to* a problem that others should see.",
        "C1 的很多空格是一个整体记忆的短语中的一个词：*draw attention to*、*lay the foundations for*、*give rise to*、*strike a balance*、*put to the test*、*come under fire*。读空格两边的词，问哪个选项能补全一个你认识的短语。其他选项的意思常常几乎相同，但英语在这个短语里不这样说。\n\n> **注意。** 不要只凭意思选：*pay attention* 和 *draw attention* 都是英语，但表示“让别人注意到某个问题”时只能用 *draw attention to*。",
      ),
      solvedChoiceGenerator(choiceQuestion, phrases.map(solvedCollocation)),
    ),
    point(
      "cae-linking-and-meaning",
      t("Linking words and words of close meaning", "连接词和意思相近的词"),
      t(
        "Other gaps test a linking word or a word of close meaning. For a linking word, look at what follows: *despite* takes a noun, *although* a clause, *nevertheless* stands at the start of a sentence after a full stop, and *provided that* gives a condition. For a word of close meaning, look at the little word after the gap: *consistent with*, *regardless of*, *attribute to*, *rely on*, *point to*.\n\n> **Watch out.** *Constant* and *consistent* look alike, but only *consistent* takes *with* and means *in agreement*.",
        "另一些空格考连接词或意思相近的词。连接词要看后面接什么：*despite* 接名词，*although* 接从句，*nevertheless* 放在句号后的句首，*provided that* 表示条件。意思相近的词要看空格后的小词：*consistent with*、*regardless of*、*attribute to*、*rely on*、*point to*。\n\n> **注意。** *constant* 和 *consistent* 长得像，但只有 *consistent* 接 *with*，意思是“一致的”。",
      ),
      solvedChoiceGenerator(choiceQuestion, meanings.map(solvedCollocation)),
    ),
  ],
});

// Part 2: one word for each gap.

const structures: readonly OpenGap[] = [
  ["Not only ___ she win the race, but she also broke the record.", ["did"], ["had", "was"], "auxiliary"],
  ["Hardly had we arrived ___ it started to rain.", ["when"], ["than", "then"], "fixed"],
  ["It was ___ until the next morning that we heard the news.", ["not"], ["only", "just"], "fixed"],
  ["___ it not been for her help, we would have failed.", ["had"], ["if", "was"], "auxiliary"],
  ["The more you practice, the ___ confident you become.", ["more"], ["most", "much"], "fixed"],
  ["She is by ___ the best player in the team.", ["far"], ["much", "all"], "fixed"],
  ["___ though he was tired, he kept working.", ["even"], ["although", "as"], "linker"],
  ["There is no point ___ arguing about it now.", ["in"], ["of", "to"], "preposition"],
  ["He spoke ___ if he knew everything about the subject.", ["as"], ["like", "so"], "fixed"],
  ["___ matter how hard I try, I can't remember her name.", ["no"], ["any", "not"], "fixed"],
  ["The building, ___ walls are covered in ivy, is very old.", ["whose"], ["which", "its"], "relative"],
  ["She was the first woman ___ climb the mountain alone.", ["to"], ["who", "for"], "fixed"],
  ["We had ___ sooner sat down than the phone rang.", ["no"], ["not", "any"], "fixed"],
  ["On no account ___ you open this door.", ["should", "must"], ["don't", "never"], "auxiliary"],
  ["The house was much bigger ___ I had expected.", ["than"], ["that", "as"], "fixed"],
  ["___ to his doctor, he should rest for a week.", ["according"], ["owing", "due"], "fixed"],
];

const connections: readonly OpenGap[] = [
  ["I'll lend you the money ___ long as you pay me back.", ["as", "so"], ["how", "for"], "fixed"],
  ["She took a map ___ case she got lost.", ["in"], ["for", "on"], "fixed"],
  ["He left early ___ as to avoid the traffic.", ["so"], ["such", "in"], "fixed"],
  ["___ the fact that it was raining, we went out.", ["despite"], ["although", "however"], "linker"],
  ["The report, most of ___ was written by students, won a prize.", ["which"], ["it", "that"], "relative"],
  ["This is the town ___ I grew up.", ["where"], ["which", "that"], "relative"],
  ["___ you need anything, just call me.", ["should", "if"], ["would", "unless"], "linker"],
  ["Whoever wins, ___ will be a great match.", ["it"], ["there", "they"], "pronoun"],
  ["She speaks French as well ___ Spanish.", ["as"], ["like", "than"], "fixed"],
  ["I was so tired ___ I fell asleep on the bus.", ["that"], ["as", "so"], "fixed"],
  ["We set off early ___ order to catch the first train.", ["in"], ["for", "on"], "fixed"],
  ["___ of the two answers is correct.", ["neither", "either", "one", "each"], ["none", "both"], "quantifier"],
  ["He is one of those people ___ never give up.", ["who", "that"], ["which", "whose"], "relative"],
  ["There's no telling ___ the weather will be like tomorrow.", ["what"], ["how", "which"], "relative"],
  ["Little ___ they know what was about to happen.", ["did"], ["do", "had"], "auxiliary"],
  ["The team played well, ___ lost the match.", ["yet", "but"], ["although", "however"], "linker"],
];

const openNotes: Readonly<Record<string, Note>> = {
  "Not only ___ she win the race, but she also broke the record.": [
    "*Not only* at the start turns the order round, and *win* is a base form, so the helping verb is *did*; *had* would need *won*, and *was* would need *winning*.",
    "句首的 *not only* 要求倒装，*win* 是原形，所以助动词是 *did*；用 *had* 要接 *won*，用 *was* 要接 *winning*。",
  ],
  "Hardly had we arrived ___ it started to rain.": [
    "*Hardly* is paired with *when*; *than* belongs with *no sooner*, and *then* does not join the two clauses.",
    "*hardly* 和 *when* 搭配；*than* 和 *no sooner* 搭配，*then* 不能连接这两个分句。",
  ],
  "It was ___ until the next morning that we heard the news.": [
    "The pattern *it was not until … that* says when something finally happened; *only until* and *just until* do not make this pattern.",
    "*it was not until … that* 表示某事直到某时才发生；*only until*、*just until* 构不成这个句式。",
  ],
  "___ it not been for her help, we would have failed.": [
    "*Had it not been for* is the inverted form of *if it had not been for*; *if it not been* leaves out the helping verb, and *was* does not make the past perfect.",
    "*had it not been for* 是 *if it had not been for* 的倒装；*if it not been* 漏了助动词，*was* 构不成过去完成时。",
  ],
  "The more you practice, the ___ confident you become.": [
    "*The more …, the more …* uses comparatives in both halves; *most* is a superlative, and *much* is not a comparative.",
    "*the more …, the more …* 两半都用比较级；*most* 是最高级，*much* 不是比较级。",
  ],
  "She is by ___ the best player in the team.": [
    "*By far* makes a superlative stronger; *by much* and *by all* are not used before *the best*.",
    "*by far* 用来加强最高级；*the best* 前不用 *by much* 或 *by all*。",
  ],
  "___ though he was tired, he kept working.": [
    "*Even though* is one linker of two words, and the gap is its first; *although though* and *as though* do not give the contrast.",
    "*even though* 是一个由两个词组成的连接词，空格是第一个词；*although though* 不成立，*as though* 意思是“好像”，不表示转折。",
  ],
  "There is no point ___ arguing about it now.": [
    "The phrase is *there is no point in doing*; *no point of* and *no point to arguing* are not used.",
    "固定说法是 *there is no point in doing*；不说 *no point of* 或 *no point to arguing*。",
  ],
  "He spoke ___ if he knew everything about the subject.": [
    "*As if* introduces how something seems; *like if* is not English, and *so if* does not have this meaning.",
    "*as if* 表示“好像”；*like if* 不合英语语法，*so if* 没有这个意思。",
  ],
  "___ matter how hard I try, I can't remember her name.": [
    "The phrase is *no matter how*; *any matter* and *not matter* are not used.",
    "固定说法是 *no matter how*；不说 *any matter* 或 *not matter*。",
  ],
  "The building, ___ walls are covered in ivy, is very old.": [
    "The walls belong to the building, and *whose* joins a clause of belonging; *which walls* is not used this way, and *its* would make two sentences without a link.",
    "墙属于这座建筑，表示所属的从句用 *whose* 引导；*which walls* 不这样用，用 *its* 就成了两个没有连接的句子。",
  ],
  "She was the first woman ___ climb the mountain alone.": [
    "After *the first*, an infinitive with *to* follows; *who climb* would need *climbed*, and *for climb* is not English.",
    "*the first* 后面接带 *to* 的不定式；*who climb* 要改成 *climbed*，*for climb* 不合英语语法。",
  ],
  "We had ___ sooner sat down than the phone rang.": [
    "The pattern is *no sooner … than*; *not sooner* and *any sooner* do not go with *than* this way.",
    "句式是 *no sooner … than*；*not sooner* 和 *any sooner* 不能这样和 *than* 搭配。",
  ],
  "On no account ___ you open this door.": [
    "*On no account* at the start turns the order round, so a helping verb comes before *you*: *should* or *must*. *Don't* would make a second negative, and *never* is not a helping verb.",
    "句首的 *on no account* 要求倒装，*you* 前要放助动词 *should* 或 *must*；*don't* 会构成双重否定，*never* 不是助动词。",
  ],
  "The house was much bigger ___ I had expected.": [
    "A comparative such as *bigger* takes *than*; *that* does not compare, and *as* goes with *as big as*.",
    "*bigger* 这样的比较级后接 *than*；*that* 不表示比较，*as* 要用在 *as big as* 里。",
  ],
  "___ to his doctor, he should rest for a week.": [
    "*According to* gives the source of what is said; *owing to* and *due to* give a cause, and the doctor is not the cause of the rest.",
    "*according to* 指出说法的来源；*owing to* 和 *due to* 表示原因，而医生不是休息的原因。",
  ],
  "I'll lend you the money ___ long as you pay me back.": [
    "*As long as* or *so long as* gives a condition; *how long* asks a question, and *for long* does not begin a condition.",
    "*as long as* 或 *so long as* 表示条件；*how long* 是疑问，*for long* 不能引导条件。",
  ],
  "She took a map ___ case she got lost.": [
    "*In case* means *because it might happen*; *for case* and *on case* are not used.",
    "*in case* 意思是“以防”；没有 *for case* 和 *on case* 的说法。",
  ],
  "He left early ___ as to avoid the traffic.": [
    "*So as to* gives a purpose; *such as* gives examples, and *in as to* is not English.",
    "*so as to* 表示目的；*such as* 用来举例，*in as to* 不合英语语法。",
  ],
  "___ the fact that it was raining, we went out.": [
    "Before a noun phrase such as *the fact that …*, the contrast takes *despite*; *although* needs a clause directly after it, and *however* needs a comma and a new sentence.",
    "*the fact that …* 这样的名词短语前表示转折要用 *despite*；*although* 后面直接接从句，*however* 要用逗号并另起一句。",
  ],
  "The report, most of ___ was written by students, won a prize.": [
    "After *most of*, a relative clause takes *which* for a thing; *it* would make two sentences joined by commas, and *that* cannot follow a preposition.",
    "*most of* 后面的关系从句指物要用 *which*；用 *it* 会让两个句子只靠逗号相连，*that* 不能放在介词后。",
  ],
  "This is the town ___ I grew up.": [
    "*Grew up* has no object, so the clause needs *where* for the place; *which* and *that* would need *in* at the end (*the town that I grew up in*).",
    "*grew up* 没有宾语，表示地点的从句要用 *where*；用 *which* 或 *that* 句末要加 *in*（*the town that I grew up in*）。",
  ],
  "___ you need anything, just call me.": [
    "*Should* at the start is a polite form of *if*, and *if* itself also fits; *would you need* is not a condition, and *unless* gives the opposite meaning.",
    "句首的 *should* 是 *if* 的委婉倒装形式，*if* 本身也可以；*would you need* 不表示条件，*unless* 意思相反。",
  ],
  "Whoever wins, ___ will be a great match.": [
    "*It* stands for the game as a whole; *there will be a great match* needs *there* with *be* and changes the sentence, and *they* would mean people, not a match.",
    "*it* 指整场比赛；*there* 要构成 *there will be*，会改变句子，*they* 指人而不是比赛。",
  ],
  "She speaks French as well ___ Spanish.": [
    "*As well as* means *and also*; *as well like* and *as well than* are not used.",
    "*as well as* 意思是“以及”；不说 *as well like* 或 *as well than*。",
  ],
  "I was so tired ___ I fell asleep on the bus.": [
    "*So … that* gives a result; *so … as* and *so … so* do not make this pattern.",
    "*so … that* 表示结果；*so … as* 和 *so … so* 构不成这个句式。",
  ],
  "We set off early ___ order to catch the first train.": [
    "The phrase is *in order to*; *for order to* and *on order to* are not used.",
    "固定短语是 *in order to*；不说 *for order to* 或 *on order to*。",
  ],
  "___ of the two answers is correct.": [
    "*Two* answers take *neither*, *either*, *one* or *each*; *none* is for three or more, and *both* would need the plural verb *are*.",
    "两个答案用 *neither*、*either*、*one* 或 *each*；*none* 用于三者及以上，*both* 后面的动词要用复数 *are*。",
  ],
  "He is one of those people ___ never give up.": [
    "*People* takes *who* or *that*; *which* is for things, and *whose* would need a noun after it.",
    "*people* 用 *who* 或 *that*；*which* 指物，*whose* 后面要接名词。",
  ],
  "There's no telling ___ the weather will be like tomorrow.": [
    "*Be like* needs an object, which *what* gives: *what the weather will be like*. *How the weather will be like* mixes two questions, and *which* needs a choice.",
    "*be like* 需要宾语，由 *what* 充当：*what the weather will be like*。*how … be like* 混用了两种问法，*which* 需要有可选范围。",
  ],
  "Little ___ they know what was about to happen.": [
    "*Little* at the start turns the order round, and the story is in the past (*was about to*), so the helping verb is *did*; *do* is present, and *had* would need *known*.",
    "句首的 *little* 要求倒装，而且说的是过去（*was about to*），所以助动词用 *did*；*do* 是现在时，*had* 要接 *known*。",
  ],
  "The team played well, ___ lost the match.": [
    "Before a verb with no subject, the contrast takes *yet* or *but*; *although* and *however* would need a subject (*although they lost*).",
    "后面是没有主语的动词，表示转折用 *yet* 或 *but*；用 *although* 或 *however* 要有主语（*although they lost*）。",
  ],
};

const openItem = noted(openGap, (g: OpenGap) => g[0], openNotes);

/** caeOpenCloze is Part 2 of C1 Advanced Reading and Use of English. */
export const caeOpenCloze: TopicDef = examTopic({
  id: "cae-open-cloze",
  title: t("One Word for Each Gap at C1", "C1 每空填一个词"),
  summary: t(
    "Type the one word a gap needs, with no options, as in Part 2 of C1 Advanced Reading and Use of English: words of inversion, comparison and fixed structures, then linking words, relative words and phrases.",
    "按照 C1 Advanced 阅读与英语运用第 2 部分的形式，在没有选项的空格里填一个词：先是倒装、比较和固定结构中的词，再是连接词、关系词和短语。",
  ),
  intro: t(
    "*Not only ___ she win* needs *did*, and *Hardly had we arrived ___ it rained* needs *when*. Part 2 of C1 Advanced gives a text with eight gaps and no options; at this level many gaps sit inside a structure such as an inversion, a comparison or a fixed phrase.",
    "*Not only ___ she win* 要填 *did*，*Hardly had we arrived ___ it rained* 要填 *when*。C1 Advanced 第 2 部分给出一篇有八个空格、没有选项的短文；在这个水平，很多空格位于倒装、比较或固定短语这样的结构之中。",
  ),
  strand: "grammar",
  prerequisites: ["fce-open-cloze", "inversion-after-negative-adverbs"],
  encompasses: [
    { topic: "fce-open-cloze", weight: 0.3 },
    { topic: "inversion-after-negative-adverbs", weight: 0.2 },
  ],
  xp: 8,
  points: [
    point(
      "cae-structure-words",
      t("Inversion, comparison and fixed structures", "倒装、比较和固定结构"),
      t(
        "Look first at the start of the sentence. A negative word such as *not only*, *hardly*, *no sooner*, *little* or *on no account* turns the order round, so the gap may be a helping verb (*did*, *had*, *should*) or the word that completes the pair (*hardly … when*, *no sooner … than*). Comparisons have their own words: *than*, *by far*, *the more … the more*. Fixed structures include *it was not until … that*, *no matter how* and *as if*.\n\n> **Watch out.** Match the helping verb to the verb after it: *did* + base form (*did she win*), *had* + past participle (*had we arrived*).",
        "先看句首。*not only*、*hardly*、*no sooner*、*little*、*on no account* 这样的否定词会引起倒装，所以空格可能是助动词（*did*、*had*、*should*），也可能是成对结构的另一半（*hardly … when*、*no sooner … than*）。比较有自己的词：*than*、*by far*、*the more … the more*。固定结构有 *it was not until … that*、*no matter how*、*as if*。\n\n> **注意。** 助动词要和后面的动词配套：*did* 加原形（*did she win*），*had* 加过去分词（*had we arrived*）。",
      ),
      gapGenerator("word-form", openQuestion, structures.map(openItem)),
    ),
    point(
      "cae-connecting-words",
      t("Linking words, relative words and phrases", "连接词、关系词和短语"),
      t(
        "Other gaps join ideas. Decide the link first: a condition (*as long as*, *should you need*), a purpose (*so as to*, *in order to*), a precaution (*in case*), a contrast (*despite the fact that*, *yet*). In a relative clause, look at what comes before the gap: *most of which*, *the town where*, *people who*. Many gaps finish a phrase whose other words are already there: *as well as*, *so … that*, *what … like*.\n\n> **Watch out.** *Despite* takes a noun phrase (*despite the fact that*); *although* takes a clause (*although it was raining*).",
        "另一些空格连接不同的意思。先判断关系：条件（*as long as*、*should you need*）、目的（*so as to*、*in order to*）、以防（*in case*）、转折（*despite the fact that*、*yet*）。关系从句要看空格前面是什么：*most of which*、*the town where*、*people who*。很多空格是补全一个其余部分已经给出的短语：*as well as*、*so … that*、*what … like*。\n\n> **注意。** *despite* 后接名词短语（*despite the fact that*）；*although* 后接从句（*although it was raining*）。",
      ),
      gapGenerator("word-form", openQuestion, connections.map(openItem)),
    ),
  ],
});

// Part 3: word formation.

const roots: readonly FormGap[] = [
  ["The ___ of the new drug took ten years.", "DEVELOP", ["development"], ["develop", "developed"], "noun"],
  ["There was a lot of ___ about the results of the exam.", "ANXIOUS", ["anxiety"], ["anxious", "anxiously"], "noun"],
  ["Her ___ to detail made her an excellent editor.", "ATTEND", ["attention"], ["attendance", "attend"], "noun"],
  ["The project was a complete ___.", "SUCCEED", ["success"], ["succeed", "successful"], "noun"],
  ["We were struck by the ___ of the mountains.", "MAJESTIC", ["majesty"], ["majestic", "majestically"], "noun"],
  ["He has a ___ to say the wrong thing at the wrong time.", "TEND", ["tendency"], ["tend", "tender"], "noun"],
  ["The library is famous for its ___ of rare books.", "COLLECT", ["collection"], ["collect", "collective"], "noun"],
  ["Exercise has a ___ effect on mood.", "BENEFIT", ["beneficial"], ["benefit", "benefited"], "adjective"],
  ["The plan was ___ but expensive.", "AMBITION", ["ambitious"], ["ambition", "ambitiously"], "adjective"],
  ["The results were ___ with our predictions.", "CONSIST", ["consistent"], ["consistency", "consisting"], "adjective"],
  ["She gave a ___ account of what had happened.", "DETAIL", ["detailed"], ["detail", "detailing"], "adjective"],
  ["The new law has proved deeply ___.", "CONTROVERSY", ["controversial"], ["controversy", "controversially"], "adjective"],
  ["The government plans to ___ the rules on pollution.", "STRONG", ["strengthen"], ["strong", "strength"], "verb"],
  ["We need to ___ the process to save time.", "SIMPLE", ["simplify"], ["simple", "simplicity"], "verb"],
  ["The town was completely ___ after the war.", "BUILD", ["rebuilt"], ["built", "building"], "verb"],
  ["The bridge was ___ to carry more traffic.", "WIDE", ["widened"], ["widen", "width"], "verb"],
];

const shifts: readonly FormGap[] = [
  ["It is ___ to drive without a license.", "LEGAL", ["illegal"], ["legal", "illegally"], "negative"],
  ["His story was so strange that it seemed completely ___.", "BELIEVE", ["unbelievable"], ["believable", "unbelieving"], "negative"],
  ["Many young people feel ___ with politics.", "SATISFY", ["dissatisfied", "unsatisfied"], ["satisfied", "unsatisfying"], "negative"],
  ["She grew ___ as the train was delayed again.", "PATIENT", ["impatient"], ["patient", "patience"], "negative"],
  [
    "The plan sounded good but proved ___ in practice.",
    "PRACTICE",
    ["impractical", "impracticable"],
    ["practical", "practically"],
    "negative",
  ],
  [
    "The instructions were so unclear that they were easy to ___.",
    "UNDERSTAND",
    ["misunderstand"],
    ["understand", "understanding"],
    "negative",
  ],
  ["___, nobody was injured in the accident.", "FORTUNE", ["fortunately"], ["fortune", "unfortunately"], "adverb"],
  ["The price of rice has risen ___ in the last year.", "DRAMA", ["dramatically"], ["dramatic", "drama"], "adverb"],
  ["She answered the question ___, as if she wasn't sure.", "HESITATE", ["hesitantly"], ["hesitant", "hesitation"], "adverb"],
  ["The two cases are ___ different.", "FUNDAMENT", ["fundamentally"], ["fundamental", "fundamentals"], "adverb"],
  ["He ___ refused to discuss the matter any further.", "POLITE", ["politely"], ["polite", "politeness"], "adverb"],
  ["The data were collected ___ over ten years.", "SYSTEM", ["systematically"], ["systematic", "system"], "adverb"],
  ["We interviewed several ___ for the article.", "SCIENCE", ["scientists"], ["scientist", "scientific"], "plural"],
  ["There are some striking ___ between the two reports.", "SIMILAR", ["similarities"], ["similarity", "similarly"], "plural"],
  ["The ___ of the study were published last month.", "FIND", ["findings"], ["finding", "found"], "plural"],
  ["The new ___ moved into the house next door last week.", "OCCUPY", ["occupants", "occupiers"], ["occupant", "occupation"], "plural"],
];

const formNotes: Readonly<Record<string, Note>> = {
  "The ___ of the new drug took ten years.": [
    "After *the* and before *of*, the gap needs a noun for the process; *develop* is a verb and *developed* a participle.",
    "*the* 之后、*of* 之前需要表示过程的名词；*develop* 是动词，*developed* 是分词。",
  ],
  "There was a lot of ___ about the results of the exam.": [
    "*A lot of* needs a noun, and the noun of *anxious* is *anxiety*; *anxious* is an adjective and *anxiously* an adverb.",
    "*a lot of* 后接名词，*anxious* 的名词是 *anxiety*；*anxious* 是形容词，*anxiously* 是副词。",
  ],
  "Her ___ to detail made her an excellent editor.": [
    "The phrase is *attention to detail*; *attendance* means being present, and *attend* is a verb.",
    "固定说法是 *attention to detail*；*attendance* 指出席，*attend* 是动词。",
  ],
  "The project was a complete ___.": [
    "*A complete* needs a noun: *success*. *Succeed* is a verb, and *successful* an adjective that cannot follow *a complete* alone.",
    "*a complete* 后接名词 *success*；*succeed* 是动词，*successful* 是形容词，不能单独跟在 *a complete* 后。",
  ],
  "We were struck by the ___ of the mountains.": [
    "*The … of* needs a noun, and the noun is *majesty*; *majestic* is an adjective and *majestically* an adverb.",
    "*the … of* 之间需要名词 *majesty*；*majestic* 是形容词，*majestically* 是副词。",
  ],
  "He has a ___ to say the wrong thing at the wrong time.": [
    "*A … to do* needs the noun *tendency*; *tend* is a verb, and *tender* is an adjective meaning *gentle* or *sore*.",
    "*a … to do* 需要名词 *tendency*；*tend* 是动词，*tender* 是形容词，意思是“温柔的”或“疼痛的”。",
  ],
  "The library is famous for its ___ of rare books.": [
    "*Its … of rare books* needs the noun *collection*; *collect* is a verb, and *collective* an adjective.",
    "*its … of rare books* 需要名词 *collection*；*collect* 是动词，*collective* 是形容词。",
  ],
  "Exercise has a ___ effect on mood.": [
    "The gap describes *effect*, so it needs the adjective *beneficial*; *benefit* is a noun or verb, and *benefited* a past form.",
    "空格修饰 *effect*，需要形容词 *beneficial*；*benefit* 是名词或动词，*benefited* 是过去式。",
  ],
  "The plan was ___ but expensive.": [
    "After *was*, and joined to the adjective *expensive*, the gap needs the adjective *ambitious*.",
    "在 *was* 之后、并且和形容词 *expensive* 并列，空格需要形容词 *ambitious*。",
  ],
  "The results were ___ with our predictions.": [
    "After *were* and before *with*, the adjective is *consistent*; *consistency* is a noun, and *consisting* needs *of*.",
    "在 *were* 之后、*with* 之前用形容词 *consistent*；*consistency* 是名词，*consisting* 要接 *of*。",
  ],
  "She gave a ___ account of what had happened.": [
    "An account with many details is a *detailed* account; *detail* is a noun, and *detailing* is an *-ing* form.",
    "细节丰富的叙述是 *detailed account*；*detail* 是名词，*detailing* 是 -ing 形式。",
  ],
  "The new law has proved deeply ___.": [
    "*Proved* and *deeply* call for an adjective: *controversial*. *Controversy* is a noun and *controversially* an adverb.",
    "*proved* 和 *deeply* 后面需要形容词 *controversial*；*controversy* 是名词，*controversially* 是副词。",
  ],
  "The government plans to ___ the rules on pollution.": [
    "After *to*, the gap needs a verb, made with *-en*: *strengthen*. *Strong* is an adjective and *strength* a noun.",
    "*to* 之后需要动词，加 *-en* 构成 *strengthen*；*strong* 是形容词，*strength* 是名词。",
  ],
  "We need to ___ the process to save time.": [
    "After *to*, the gap needs a verb, made with *-ify*: *simplify*. *Simple* is an adjective and *simplicity* a noun.",
    "*to* 之后需要动词，加 *-ify* 构成 *simplify*；*simple* 是形容词，*simplicity* 是名词。",
  ],
  "The town was completely ___ after the war.": [
    "The town was built again, which *re-* says: *rebuilt*. *Built* misses the meaning of *again*, and *building* is not passive.",
    "城镇是被重建的，要加 *re-*：*rebuilt*；*built* 没有“再次”的意思，*building* 不是被动形式。",
  ],
  "The bridge was ___ to carry more traffic.": [
    "*Was … to carry* needs a past participle of a verb: *widened*. *Widen* is the base form, and *width* a noun.",
    "*was … to carry* 需要动词的过去分词 *widened*；*widen* 是原形，*width* 是名词。",
  ],
  "It is ___ to drive without a license.": [
    "Driving without a license is against the law, so the adjective takes *il-*: *illegal*. *Legal* means the opposite, and *illegally* is an adverb.",
    "无照驾驶违法，形容词要加 *il-*：*illegal*；*legal* 意思相反，*illegally* 是副词。",
  ],
  "His story was so strange that it seemed completely ___.": [
    "*So strange* shows that people could not believe it, so the word is *unbelievable*; *believable* means the opposite, and *unbelieving* describes a person who doubts.",
    "*so strange* 表明让人无法相信，所以用 *unbelievable*；*believable* 意思相反，*unbelieving* 形容心存怀疑的人。",
  ],
  "Many young people feel ___ with politics.": [
    "The sentence means *not happy with*, so the adjective needs *dis-* or *un-*; *satisfied* means the opposite, and *unsatisfying* describes the thing, not the people.",
    "句子意思是“不满意”，形容词要加 *dis-* 或 *un-*；*satisfied* 意思相反，*unsatisfying* 形容事物而不是人。",
  ],
  "She grew ___ as the train was delayed again.": [
    "A second delay makes her lose patience, so the word is *impatient*; *patient* means the opposite, and *patience* is a noun.",
    "火车再次晚点让她失去耐心，所以用 *impatient*；*patient* 意思相反，*patience* 是名词。",
  ],
  "The plan sounded good but proved ___ in practice.": [
    "*But* shows the opposite of good, so the adjective needs *im-*: *impractical*. *Practical* means the opposite, and *practically* is an adverb.",
    "*but* 表明结果与“好”相反，形容词要加 *im-*：*impractical*；*practical* 意思相反，*practically* 是副词。",
  ],
  "The instructions were so unclear that they were easy to ___.": [
    "Unclear instructions are easy to understand wrongly, which *mis-* says: *misunderstand*. *Understand* misses the meaning *wrongly*, and *understanding* is not a base verb.",
    "不清楚的说明容易被误解，要加 *mis-*：*misunderstand*；*understand* 没有“错误地”的意思，*understanding* 不是动词原形。",
  ],
  "___, nobody was injured in the accident.": [
    "The gap comments on the whole sentence, so it needs an adverb, and nobody being hurt is good luck: *fortunately*. *Unfortunately* would call it bad luck.",
    "空格评论整个句子，需要副词，没人受伤是幸运的事：*fortunately*；*unfortunately* 会说成不幸。",
  ],
  "The price of rice has risen ___ in the last year.": [
    "The gap describes the verb *risen*, so it needs the adverb *dramatically*; *dramatic* is an adjective and *drama* a noun.",
    "空格修饰动词 *risen*，需要副词 *dramatically*；*dramatic* 是形容词，*drama* 是名词。",
  ],
  "She answered the question ___, as if she wasn't sure.": [
    "The gap describes how she answered, so it needs the adverb *hesitantly*; *hesitant* is an adjective and *hesitation* a noun.",
    "空格描述她回答的方式，需要副词 *hesitantly*；*hesitant* 是形容词，*hesitation* 是名词。",
  ],
  "The two cases are ___ different.": [
    "The gap describes the adjective *different*, so it needs the adverb *fundamentally*; *fundamental* is an adjective and *fundamentals* a noun.",
    "空格修饰形容词 *different*，需要副词 *fundamentally*；*fundamental* 是形容词，*fundamentals* 是名词。",
  ],
  "He ___ refused to discuss the matter any further.": [
    "The gap describes the verb *refused*, so it needs the adverb *politely*; *polite* is an adjective and *politeness* a noun.",
    "空格修饰动词 *refused*，需要副词 *politely*；*polite* 是形容词，*politeness* 是名词。",
  ],
  "The data were collected ___ over ten years.": [
    "The gap describes how the data were collected, so it needs the adverb *systematically*; *systematic* is an adjective and *system* a noun.",
    "空格描述数据的收集方式，需要副词 *systematically*；*systematic* 是形容词，*system* 是名词。",
  ],
  "We interviewed several ___ for the article.": [
    "*Several* needs a plural noun for people: *scientists*. *Scientist* is singular, and *scientific* an adjective.",
    "*several* 后接表示人的复数名词 *scientists*；*scientist* 是单数，*scientific* 是形容词。",
  ],
  "There are some striking ___ between the two reports.": [
    "*There are some* needs a plural noun: *similarities*. *Similarity* is singular, and *similarly* an adverb.",
    "*there are some* 后接复数名词 *similarities*；*similarity* 是单数，*similarly* 是副词。",
  ],
  "The ___ of the study were published last month.": [
    "*Were* shows a plural subject, the results the study found: *findings*. *Finding* is singular, and *found* a verb form.",
    "*were* 表明主语是复数，即研究得出的结果 *findings*；*finding* 是单数，*found* 是动词形式。",
  ],
  "The new ___ moved into the house next door last week.": [
    "The people who live in a house are its *occupants* or *occupiers*, and *moved* here goes with more than one; *occupant* is singular, and *occupation* means a job.",
    "住在房子里的人是 *occupants* 或 *occupiers*，这里指不止一个人；*occupant* 是单数，*occupation* 意思是职业。",
  ],
};

const formItem = noted(formGap, (g: FormGap) => g[0], formNotes);

/** caeWordFormation is Part 3 of C1 Advanced Reading and Use of English. */
export const caeWordFormation: TopicDef = examTopic({
  id: "cae-word-formation",
  title: t("Word Formation at C1", "C1 构词"),
  summary: t(
    "Change a given word so that it fits a gap, as in Part 3 of C1 Advanced Reading and Use of English: nouns, adjectives and verbs from a stem, then negatives, adverbs and plurals.",
    "按照 C1 Advanced 阅读与英语运用第 3 部分的形式，改变所给词的形式使之适合空格：先是由词根构成的名词、形容词和动词，再是否定、副词和复数。",
  ),
  intro: t(
    "*CONTROVERSY* becomes *controversial*, *STRONG* becomes *strengthen*, and *SATISFY* becomes *dissatisfied*. Part 3 of C1 Advanced gives eight stems, and at this level a gap often needs two changes at once: a new word class and a prefix, or an adverb ending on a long word.",
    "*CONTROVERSY* 变成 *controversial*，*STRONG* 变成 *strengthen*，*SATISFY* 变成 *dissatisfied*。C1 Advanced 第 3 部分给出八个词根，在这个水平，一个空格常常同时需要两处变化：换词性并加前缀，或者给长词加副词词尾。",
  ),
  strand: "vocabulary",
  prerequisites: ["fce-word-formation"],
  encompasses: [{ topic: "fce-word-formation", weight: 0.3 }],
  xp: 8,
  points: [
    point(
      "cae-word-classes",
      t("Nouns, adjectives and verbs from a stem", "由词根构成名词、形容词和动词"),
      t(
        "Decide the word class from the words around the gap: after *the*, *a lot of* or *its*, a noun; before a noun or after *be*, *seem* or *prove*, an adjective; after *to* or a modal, a verb, in the form the sentence needs. C1 stems often change inside or take a less common ending: *anxious*, *anxiety*; *majestic*, *majesty*; *strong*, *strengthen*; *simple*, *simplify*.\n\n> **Watch out.** A verb in a passive sentence needs its past participle: *The bridge was widened*, not *widen*.",
        "根据空格前后的词判断词性：在 *the*、*a lot of*、*its* 之后用名词；在名词之前或 *be*、*seem*、*prove* 之后用形容词；在 *to* 或情态动词之后用动词，并用句子需要的形式。C1 的词根常常内部变化或用不常见的词尾：*anxious*、*anxiety*；*majestic*、*majesty*；*strong*、*strengthen*；*simple*、*simplify*。\n\n> **注意。** 被动句中的动词要用过去分词：*The bridge was widened*，不是 *widen*。",
      ),
      gapGenerator("word-form", formQuestion, roots.map(formItem)),
    ),
    point(
      "cae-prefixes-adverbs-plurals",
      t("Negatives, adverbs and plurals", "否定、副词和复数"),
      t(
        "Then read for meaning. If the sentence says the opposite, add the right prefix: *il-* before *l* (*illegal*), *im-* before *p* (*impatient*), *dis-* or *un-* (*dissatisfied*), *mis-* for *wrongly* (*misunderstand*). If the gap describes a verb, an adjective or the whole sentence, make an adverb, and long adjectives in *-ic* take *-ally* (*dramatically*, *systematically*). If the subject or *several* shows more than one, add the plural (*findings*, *similarities*).\n\n> **Watch out.** A sentence adverb must agree with the facts: nobody was hurt, so *fortunately*, not *unfortunately*.",
        "接着看意思。如果句子表达相反的意思，就加上合适的前缀：*l* 前用 *il-*（*illegal*），*p* 前用 *im-*（*impatient*），*dis-* 或 *un-*（*dissatisfied*），表示“错误地”用 *mis-*（*misunderstand*）。如果空格修饰动词、形容词或整个句子，就构成副词，以 *-ic* 结尾的长形容词加 *-ally*（*dramatically*、*systematically*）。如果主语或 *several* 表明不止一个，就加复数词尾（*findings*、*similarities*）。\n\n> **注意。** 修饰全句的副词要符合事实：没有人受伤，所以用 *fortunately*，不用 *unfortunately*。",
      ),
      gapGenerator("word-form", formQuestion, shifts.map(formItem)),
    ),
  ],
});

// Part 4: key word transformations.

const grammarShifts: readonly Transformation[] = [
  [
    "I've never seen such a beautiful sunset.",
    "HAVE",
    "Never ___ such a beautiful sunset.",
    ["have I (ever )seen"],
    ["I have seen", "have seen I"],
    "pattern",
  ],
  [
    "As soon as she arrived, the meeting began.",
    "SOONER",
    "No ___ the meeting began.",
    ["sooner had she arrived than"],
    ["sooner she arrived than", "sooner had she arrived when"],
    "pattern",
  ],
  [
    "We didn't realize how serious the problem was until later.",
    "ONLY",
    "___ how serious the problem was.",
    ["only later did we [realize|realise]"],
    ["only later we realized", "only later did we realized"],
    "pattern",
  ],
  [
    "If you need any help, just ask me.",
    "SHOULD",
    "___ any help, just ask me.",
    ["should you need", "if you should need"],
    ["should you needed", "you should need"],
    "conditional",
  ],
  [
    "People believe that the painting was stolen in 1990.",
    "BELIEVED",
    "The painting ___ in 1990.",
    ["is believed to have been stolen"],
    ["is believed to be stolen", "believed to have been stolen"],
    "passive",
  ],
  [
    "It's possible that she forgot about the meeting.",
    "MAY",
    "She ___ about the meeting.",
    ["may have forgotten"],
    ["may forgot", "may have forgot"],
    "modal",
  ],
  [
    "I regret not telling him the truth.",
    "WISH",
    "I ___ him the truth.",
    ["wish I [had|'d] told"],
    ["wish I told", "wish to have told"],
    "conditional",
  ],
  [
    "Without your advice, I would have made a mistake.",
    "BEEN",
    "If it ___ your advice, I would have made a mistake.",
    ["[had not|hadn't] been for"],
    ["was not for", "had been for"],
    "conditional",
  ],
  ["They made him wait for an hour.", "MADE", "He ___ for an hour.", ["was made to wait"], ["was made wait", "made to wait"], "passive"],
  [
    "A mechanic is going to repair my car tomorrow.",
    "HAVING",
    "I ___ tomorrow.",
    ["am having my car repaired"],
    ["am having repaired my car", "am repairing my car"],
    "passive",
  ],
  [
    "It was wrong of you to shout at her.",
    "SHOULD",
    "You ___ at her.",
    ["[should not|shouldn't] have shouted"],
    ["should not shout", "should have not shouted"],
    "modal",
  ],
  [
    "It wasn't necessary for us to bring food, but we did.",
    "NEED",
    "We ___ food.",
    ["[need not|needn't] have brought"],
    ["didn't need to bring", "need not brought"],
    "modal",
  ],
  [
    "I'm sure he didn't take the money.",
    "HAVE",
    "He ___ the money.",
    ["[can't|cannot|couldn't|could not] have taken"],
    ["mustn't have taken", "can't have took"],
    "modal",
  ],
  [
    "The film was so boring that we left early.",
    "SUCH",
    "It ___ that we left early.",
    ["was such a boring film"],
    ["was so boring film", "was such boring film"],
    "comparison",
  ],
  [
    "She is the most talented singer I have ever heard.",
    "MORE",
    "I have never heard ___ singer.",
    ["a more talented"],
    ["a most talented", "more talented"],
    "comparison",
  ],
  [
    "The last time I saw him was in 2010.",
    "SINCE",
    "I ___ 2010.",
    ["[have not|haven't] seen him since"],
    ["didn't see him since", "have not seen him from"],
    "conditional",
  ],
];

const phraseShifts: readonly Transformation[] = [
  [
    '"I\'ll definitely call you tomorrow," she said to me.',
    "PROMISED",
    "She ___ me the next day.",
    ["promised to call", "promised that she would call", "promised she would call"],
    ["promised calling", "promised me to call"],
    "reported",
  ],
  [
    '"You took my phone!" he said to his brother.',
    "ACCUSED",
    "He ___ his phone.",
    ["accused his brother of taking"],
    ["accused his brother to take", "accused his brother for taking"],
    "reported",
  ],
  [
    '"Why don\'t we go to the beach?" said Tom.',
    "SUGGESTED",
    "Tom ___ to the beach.",
    ["suggested going", "suggested (that )we (should )go"],
    ["suggested to go", "suggested us to go"],
    "reported",
  ],
  [
    '"I didn\'t break the window," said the boy.',
    "DENIED",
    "The boy ___ the window.",
    ["denied breaking", "denied having broken"],
    ["denied to break", "denied that break"],
    "reported",
  ],
  [
    "I'm really looking forward to the holiday.",
    "WAIT",
    "I ___ the holiday.",
    ["[can't|cannot] wait for"],
    ["can't wait to", "can't wait the"],
    "phrasal",
  ],
  [
    "He finally accepted that he had lost.",
    "TERMS",
    "He finally ___ the fact that he had lost.",
    ["came to terms with"],
    ["came in terms with", "came to terms"],
    "phrasal",
  ],
  [
    "The price of the tickets surprised us.",
    "TAKEN",
    "We ___ the price of the tickets.",
    ["were taken aback by"],
    ["were taken back by", "took aback by"],
    "phrasal",
  ],
  [
    "She didn't pay any attention to my advice.",
    "NOTICE",
    "She ___ my advice.",
    ["took no notice of", "[didn't|did not] take any notice of"],
    ["took no notice to", "made no notice of"],
    "phrasal",
  ],
  [
    "It's possible that the match will be cancelled.",
    "CHANCE",
    "There is ___ the match will be cancelled.",
    ["a chance that"],
    ["chance that", "a chance of"],
    "phrasal",
  ],
  [
    "I don't mind which film we watch.",
    "DIFFERENCE",
    "It ___ me which film we watch.",
    ["makes no difference to"],
    ["makes no difference for", "does no difference to"],
    "phrasal",
  ],
  [
    "We must consider the cost of the project.",
    "ACCOUNT",
    "We must ___ the cost of the project.",
    ["take into account", "take account of"],
    ["take in account", "take into account of"],
    "phrasal",
  ],
  [
    "They postponed the meeting because of the storm.",
    "PUT",
    "The meeting ___ because of the storm.",
    ["was put off"],
    ["was put out", "put off"],
    "phrasal",
  ],
  [
    "He is very likely to win the prize.",
    "CHANCES",
    "His ___ the prize are very good.",
    ["chances of winning"],
    ["chances to win", "chances winning"],
    "phrasal",
  ],
  [
    "I didn't know about the change until yesterday.",
    "AWARE",
    "I ___ the change until yesterday.",
    ["[was not|wasn't] aware of"],
    ["was not aware about", "didn't aware of"],
    "phrasal",
  ],
  [
    "She is extremely proud of her achievements.",
    "PRIDE",
    "She ___ her achievements.",
    ["takes (great )pride in"],
    ["takes great pride of", "is great pride in"],
    "phrasal",
  ],
  [
    "Nobody expected the team to win.",
    "CAME",
    "The team's victory ___ everyone.",
    ["came as a surprise to"],
    ["came as surprise to", "came a surprise to"],
    "phrasal",
  ],
];

const transformNotes: Readonly<Record<string, Note>> = {
  "I've never seen such a beautiful sunset.": [
    "*Never* at the start turns the order round, so the helping verb comes before the subject: *have I seen*. *I have seen* keeps the normal order, and *have seen I* puts the subject after the participle.",
    "句首的 *never* 要求倒装，助动词放在主语前：*have I seen*；*I have seen* 是正常语序，*have seen I* 把主语放到了分词后面。",
  ],
  "As soon as she arrived, the meeting began.": [
    "*No sooner* needs the inverted past perfect and *than*: *no sooner had she arrived than*. Without *had* there is no inversion, and *when* belongs with *hardly*.",
    "*no sooner* 后要用倒装的过去完成时并接 *than*：*no sooner had she arrived than*；没有 *had* 就不是倒装，*when* 要和 *hardly* 搭配。",
  ],
  "We didn't realize how serious the problem was until later.": [
    "*Only later* at the start turns the order round: *did we* and then the base form *realize*. *Only later we realized* has no inversion, and *did* cannot take *realized*.",
    "句首的 *only later* 要求倒装：*did we* 加原形 *realize*；*only later we realized* 没有倒装，*did* 后不能接 *realized*。",
  ],
  "If you need any help, just ask me.": [
    "*Should you need* is the inverted form of *if you should need*; *needed* cannot follow *should*, and *you should need* is not a condition.",
    "*should you need* 是 *if you should need* 的倒装；*should* 后不能接 *needed*，*you should need* 不表示条件。",
  ],
  "People believe that the painting was stolen in 1990.": [
    "The theft is earlier than the belief, so the passive takes the perfect infinitive: *is believed to have been stolen*. *To be stolen* would mean now, and without *is* there is no verb.",
    "被盗发生在“人们相信”之前，所以被动结构用完成式不定式：*is believed to have been stolen*；*to be stolen* 指现在，没有 *is* 句子就缺谓语。",
  ],
  "It's possible that she forgot about the meeting.": [
    "A possibility about the past is *may have* and the past participle *forgotten*; *may* cannot take *forgot*, and *forgot* is not the participle.",
    "对过去的推测用 *may have* 加过去分词 *forgotten*；*may* 后不能接 *forgot*，*forgot* 也不是过去分词。",
  ],
  "I regret not telling him the truth.": [
    "A regret about the past takes *wish* and the past perfect: *wish I had told*. *Wish I told* is about the present, and *wish to have told* is not used for regret.",
    "对过去的遗憾用 *wish* 加过去完成时：*wish I had told*；*wish I told* 说的是现在，*wish to have told* 不表示遗憾。",
  ],
  "Without your advice, I would have made a mistake.": [
    "*Would have made* shows an imagined past, so the phrase is *if it had not been for*; *was not for* is the wrong tense, and *had been for* drops the negative.",
    "*would have made* 表示与过去事实相反，所以要用 *if it had not been for*；*was not for* 时态不对，*had been for* 少了否定。",
  ],
  "They made him wait for an hour.": [
    "In the passive, *make* takes *to* before the verb: *was made to wait*. *Was made wait* drops *to*, and without *was* there is no passive.",
    "*make* 用于被动语态时，后面的动词要带 *to*：*was made to wait*；*was made wait* 漏了 *to*，没有 *was* 就不是被动。",
  ],
  "A mechanic is going to repair my car tomorrow.": [
    "Someone else does the work, so the pattern is *have something done*: *am having my car repaired*. The object goes before the participle, and *am repairing* would mean I do it myself.",
    "活是别人干的，所以用 *have something done*：*am having my car repaired*；宾语要放在分词前，*am repairing* 意思是我自己修。",
  ],
  "It was wrong of you to shout at her.": [
    "Criticism of the past is *should not have* and the past participle: *shouldn't have shouted*. *Should not shout* is about now, and *not* goes before *have*.",
    "批评过去的行为用 *should not have* 加过去分词：*shouldn't have shouted*；*should not shout* 说的是现在，*not* 要放在 *have* 前。",
  ],
  "It wasn't necessary for us to bring food, but we did.": [
    "We brought food that was not needed, which only *needn't have brought* says; *didn't need to bring* does not say that we brought it, and *need not brought* has no *have*.",
    "我们带了其实不必带的食物，只有 *needn't have brought* 能表达这层意思；*didn't need to bring* 没说出我们实际带了，*need not brought* 缺了 *have*。",
  ],
  "I'm sure he didn't take the money.": [
    "Being sure that something did not happen is *can't have* or *couldn't have* with the participle *taken*; *mustn't have* is not used for this, and *took* is not the participle.",
    "确信某事没有发生用 *can't have* 或 *couldn't have* 加过去分词 *taken*；*mustn't have* 不这样用，*took* 不是过去分词。",
  ],
  "The film was so boring that we left early.": [
    "Before *a* and a noun, the pattern is *such a boring film*; *so* goes before an adjective alone, and *such boring film* leaves out *a*.",
    "*a* 加名词前用 *such a boring film*；*so* 只用在单独的形容词前，*such boring film* 漏了 *a*。",
  ],
  "She is the most talented singer I have ever heard.": [
    "*Never heard* turns the superlative into a comparative: *a more talented singer*. *A most talented* means *very talented*, and *more talented singer* leaves out *a*.",
    "*never heard* 把最高级变成比较级：*a more talented singer*；*a most talented* 意思是“非常有才华”，*more talented singer* 漏了 *a*。",
  ],
  "The last time I saw him was in 2010.": [
    "From 2010 to now is the present perfect with *since*: *haven't seen him since*. *Didn't see* is the past simple, and *from* needs *to* or *until*.",
    "从 2010 年到现在用现在完成时加 *since*：*haven't seen him since*；*didn't see* 是一般过去时，*from* 要和 *to* 或 *until* 搭配。",
  ],
  '"I\'ll definitely call you tomorrow," she said to me.': [
    "*Promise* takes *to* and a verb, or a *that* clause: *promised to call*. *Promised calling* uses the wrong form, and *promised me to call* is not used.",
    "*promise* 后接 *to* 加动词或 *that* 从句：*promised to call*；*promised calling* 形式不对，*promised me to call* 不这样用。",
  ],
  '"You took my phone!" he said to his brother.': [
    "The pattern is *accuse someone of doing*: *accused his brother of taking*. *Accuse … to take* and *accuse … for taking* are not used.",
    "句式是 *accuse someone of doing*：*accused his brother of taking*；不说 *accuse … to take* 或 *accuse … for taking*。",
  ],
  '"Why don\'t we go to the beach?" said Tom.': [
    "*Suggest* takes an *-ing* form or a *that* clause: *suggested going*. *Suggested to go* and *suggested us to go* are not used.",
    "*suggest* 后接 -ing 形式或 *that* 从句：*suggested going*；不说 *suggested to go* 或 *suggested us to go*。",
  ],
  '"I didn\'t break the window," said the boy.': [
    "*Deny* takes an *-ing* form: *denied breaking* or *denied having broken*. *Denied to break* is not used, and *denied that break* has no subject.",
    "*deny* 后接 -ing 形式：*denied breaking* 或 *denied having broken*；不说 *denied to break*，*denied that break* 缺主语。",
  ],
  "I'm really looking forward to the holiday.": [
    "Before a noun, the phrase is *can't wait for*; *can't wait to* needs a verb after it, and *can't wait the* has no preposition.",
    "名词前用 *can't wait for*；*can't wait to* 后面要接动词，*can't wait the* 缺介词。",
  ],
  "He finally accepted that he had lost.": [
    "The phrase is *come to terms with*; *in terms with* is not used, and without *with* the phrase cannot take *the fact*.",
    "固定短语是 *come to terms with*；没有 *in terms with* 的说法，缺了 *with* 就不能接 *the fact*。",
  ],
  "The price of the tickets surprised us.": [
    "*Taken aback* means surprised; *taken back* means returned or reminded of the past, and *took aback* is active and has no subject's feeling.",
    "*taken aback* 意思是“吃惊”；*taken back* 意思是“被退回”或“想起往事”，*took aback* 是主动形式，表达不了人的感受。",
  ],
  "She didn't pay any attention to my advice.": [
    "The phrase is *take no notice of*; *notice to* and *make no notice* are not used.",
    "固定短语是 *take no notice of*；不说 *notice to* 或 *make no notice*。",
  ],
  "It's possible that the match will be cancelled.": [
    "*There is a chance that* takes a clause; *chance that* needs *a*, and *a chance of* takes a noun or an *-ing* form, not a clause.",
    "*there is a chance that* 后接从句；*chance that* 前要有 *a*，*a chance of* 后接名词或 -ing 形式，不接从句。",
  ],
  "I don't mind which film we watch.": [
    "The phrase is *it makes no difference to someone*; *difference for* is not used here, and the verb is *make*, not *do*.",
    "固定短语是 *it makes no difference to someone*；这里不用 *difference for*，动词用 *make* 不用 *do*。",
  ],
  "We must consider the cost of the project.": [
    "The phrase is *take into account* or *take account of*; *take in account* is not used, and *into account of* mixes the two.",
    "固定短语是 *take into account* 或 *take account of*；不说 *take in account*，*into account of* 把两个说法混在了一起。",
  ],
  "They postponed the meeting because of the storm.": [
    "*Put off* means postpone, and the meeting is put off by someone, so it is *was put off*; *put out* means stop a fire, and without *was* there is no passive.",
    "*put off* 意思是“推迟”，会议是被推迟的，所以用 *was put off*；*put out* 意思是“扑灭”，没有 *was* 就不是被动。",
  ],
  "He is very likely to win the prize.": [
    "*Chances* takes *of* and an *-ing* form: *chances of winning*. *Chances winning* has no *of*, and *chances to win* is not the usual pattern with *good*.",
    "*chances* 后接 *of* 加 -ing 形式：*chances of winning*；*chances winning* 缺 *of*，*chances to win* 不是和 *good* 连用的常见结构。",
  ],
  "I didn't know about the change until yesterday.": [
    "The phrase is *be aware of*; *aware about* is not used, and *aware* is an adjective that needs *be*, not *did*.",
    "固定短语是 *be aware of*；不说 *aware about*，*aware* 是形容词，前面要用 *be* 而不是 *did*。",
  ],
  "She is extremely proud of her achievements.": [
    "The phrase is *take pride in*; *pride of* is not used here, and *is pride in* has no verb that fits.",
    "固定短语是 *take pride in*；这里不用 *pride of*，*is pride in* 动词搭配不对。",
  ],
  "Nobody expected the team to win.": [
    "The phrase is *come as a surprise to*; *surprise* needs *a*, and *come a surprise* leaves out *as*.",
    "固定短语是 *come as a surprise to*；*surprise* 前要有 *a*，*come a surprise* 漏了 *as*。",
  ],
};

const transformItem = noted(transformation, (x: Transformation) => x[0], transformNotes);

const transformQuestion = t(
  "Complete the second sentence so that it means the same as the first. Use the word in capitals without changing it, and type three to six words, including that word.",
  "完成第二个句子，使它与第一个句子意思相同。必须使用大写的词，不能改变它的形式；输入三至六个词，包括这个词。",
);

/** caeKeyWordTransformations is Part 4 of C1 Advanced Reading and Use of English. */
export const caeKeyWordTransformations: TopicDef = examTopic({
  id: "cae-key-word-transformations",
  title: t("Key Word Transformations at C1", "C1 关键词句型转换"),
  summary: t(
    "Rewrite a sentence with a given word in three to six words, as in Part 4 of C1 Advanced Reading and Use of English: inversion, the passive, modals and conditionals, then reporting verbs and fixed phrases.",
    "按照 C1 Advanced 阅读与英语运用第 4 部分的形式，用所给的词以三至六个词改写句子：先是倒装、被动语态、情态动词和条件句，再是转述动词和固定短语。",
  ),
  intro: t(
    "*As soon as she arrived, the meeting began* becomes *No sooner had she arrived than the meeting began*. Part 4 of C1 Advanced gives six such pairs; each answer must keep the meaning, use the given word unchanged and fit in three to six words.",
    "*As soon as she arrived, the meeting began* 改写成 *No sooner had she arrived than the meeting began*。C1 Advanced 第 4 部分给出六组这样的句子；每个答案都必须保持原意、使用所给的词且不改变其形式，并控制在三至六个词。",
  ),
  strand: "grammar",
  prerequisites: ["fce-key-word-transformations", "inversion-after-negative-adverbs"],
  encompasses: [
    { topic: "fce-key-word-transformations", weight: 0.3 },
    { topic: "inversion-after-negative-adverbs", weight: 0.2 },
  ],
  xp: 10,
  points: [
    point(
      "cae-grammar-transformations",
      t("Inversion, the passive, modals and conditionals", "倒装、被动、情态动词和条件句"),
      t(
        "Find what the given word forces. A negative word at the start (*never*, *no sooner*, *only later*) needs inversion. *Believed*, *said* or *made* in the passive needs *to*, and a past event needs the perfect infinitive (*is believed to have been stolen*). *May*, *should*, *need* or *can't* about the past take *have* and a past participle. *Wish* and *if it had not been for* move the tense one step back.\n\n> **Watch out.** Count your words: contractions count as two, and the given word counts as one of the three to six.",
        "先看所给的词要求什么。句首的否定词（*never*、*no sooner*、*only later*）要求倒装。被动语态的 *believed*、*said*、*made* 后面要接 *to*，过去的事要用完成式不定式（*is believed to have been stolen*）。*may*、*should*、*need*、*can't* 说过去时要加 *have* 和过去分词。*wish* 和 *if it had not been for* 要把时态往前推一步。\n\n> **注意。** 数一数词数：缩写算两个词，所给的词也算在三至六个词之内。",
      ),
      gapGenerator("sentence-pattern", transformQuestion, grammarShifts.map(transformItem)),
    ),
    point(
      "cae-phrase-transformations",
      t("Reporting verbs and fixed phrases", "转述动词和固定短语"),
      t(
        "Many C1 pairs turn words into a reporting verb with its own pattern (*accuse someone of doing*, *suggest doing*, *deny doing*, *promise to do*) or into a fixed phrase that means the same (*come to terms with*, *take into account*, *take no notice of*, *come as a surprise to*). Learn each phrase whole, with its preposition, because one wrong small word loses the mark.\n\n> **Watch out.** *Taken aback* means surprised, but *taken back* means returned: one letter changes the meaning.",
        "很多 C1 题要把原句改成带固定结构的转述动词（*accuse someone of doing*、*suggest doing*、*deny doing*、*promise to do*），或者改成意思相同的固定短语（*come to terms with*、*take into account*、*take no notice of*、*come as a surprise to*）。每个短语要连同介词整体记忆，因为一个小词错了就会失分。\n\n> **注意。** *taken aback* 意思是“吃惊”，*taken back* 意思是“被退回”：差一个词，意思就变了。",
      ),
      gapGenerator("sentence-pattern", transformQuestion, phraseShifts.map(transformItem)),
    ),
  ],
});
