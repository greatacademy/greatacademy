// Exam words of degree and frequency: the adverbs that say how much and how often, which the test subjects use and
// no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service List; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const degree = vocabularyTopic({
  id: "exam-words-degree-and-frequency-1",
  title: t("Exam Words: Degree and Frequency, 1", "考试词汇：程度与频率（一）"),
  summary: t(
    "How much: highly, fully, fairly, greatly, deeply, heavily, partly, equally, widely and seriously.",
    "程度多少：高度地、完全地、相当、大大地、深深地、大量地、部分地、同样地、广泛地和严重地。",
  ),
  intro: t(
    "Adverbs of degree say how much. **Highly** means very, **fully** means completely, and **fairly** means quite, or in a way that is fair. **Greatly** means very much, **deeply** is very strongly, and **heavily** is in large amounts. **Partly** is only to some degree, **equally** is to the same degree, **widely** is by many people, and **seriously** is in a bad way or not as a joke.",
    "程度副词说明“有多少”。**highly**（高度地）意为非常，**fully**（完全地）意为彻底，**fairly**（相当；公平地）意为颇为或公平地。**greatly**（大大地）意为非常，**deeply**（深深地）意为强烈地，**heavily**（大量地）意为量多。**partly**（部分地）只到一定程度，**equally**（同样地）程度相同，**widely**（广泛地）指许多人或许多地方，**seriously**（严重地；认真地）指情况严重或不是开玩笑。",
  ),
  prerequisites: ["b2-words-barely-merely-and-somewhat", "b2-words-quantity"],
  words: [
    word(
      "highly",
      "very; to a high level, before words such as *likely*, *skilled* or *successful*",
      "非常；高度地",
      "It is {highly} likely to rain this afternoon.|partly widely | She is a {highly} skilled nurse.|heavily deeply | Our teacher spoke {highly} of his science project.|partly heavily",
      "partly heavily",
      "greatly",
    ),
    word(
      "fully",
      "completely; in every way",
      "完全地；充分地",
      "The hotel is {fully} booked for the summer.|deeply fairly | Read the question {fully} before you answer.|heavily highly | I {fully} agree with your plan.|heavily widely",
      "deeply heavily",
    ),
    word(
      "fairly",
      "quite, but not very; in a way that is right and the same for everyone",
      "相当；公平地",
      "The test was {fairly} easy, so most of us passed.|heavily deeply | A good referee treats both teams {fairly}.|highly deeply | I speak English {fairly} well, but my writing needs work.|widely deeply",
      "heavily deeply",
    ),
    word(
      "greatly",
      "very much, often with verbs such as *improve*, *help* or *differ*",
      "大大地；非常",
      "The new bridge has {greatly} reduced traffic in the town.|deeply fairly | Opinions on the plan differ {greatly}.|fully fairly | Clean water would {greatly} help the village.|heavily deeply",
      "deeply fairly",
      "highly",
    ),
    word(
      "deeply",
      "very strongly, about feelings and beliefs; far down or far in",
      "深深地；深切地",
      "We were {deeply} moved by the film about refugees.|fairly widely | Breathe {deeply} before you start to speak.|widely equally | She cares {deeply} about animals.|highly fairly",
      "fairly widely",
    ),
    word(
      "heavily",
      "in large amounts or with great force; very much, with *depend* or *rely*",
      "大量地；猛烈地；在很大程度上",
      "It rained {heavily} all night.|fairly highly | Many towns depend {heavily} on tourism.|highly widely | She was breathing {heavily} after the race.|highly equally",
      "fairly highly",
    ),
    word(
      "partly",
      "to some degree, but not completely",
      "部分地；在一定程度上",
      "The team's success is {partly} due to their coach.|heavily highly | The sky was {partly} cloudy in the morning.|deeply highly | The fall in sales was {partly} caused by the rainy weather.|widely deeply",
      "heavily highly",
    ),
    word(
      "equally",
      "to the same degree or in the same amounts",
      "同样地；平均地",
      "The money was shared {equally} among the four children.|highly deeply | Both answers are {equally} correct.|heavily widely | Boys and girls should be treated {equally}.|heavily partly",
      "highly heavily",
    ),
    word(
      "widely",
      "by many people or in many places",
      "广泛地；普遍地",
      "English is {widely} spoken around the world.|deeply highly | It is {widely} believed that sleep helps memory.|heavily fairly | The book has been {widely} read in schools.|deeply highly",
      "deeply highly",
    ),
    word(
      "seriously",
      "in a bad or dangerous way; with care, not as a joke",
      "严重地；认真地",
      "Two people were {seriously} hurt in the accident.|widely equally | Please take your homework {seriously}.|highly widely | She is thinking {seriously} about becoming a doctor.|heavily highly",
      "widely highly",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Each adverb has its partners: *highly* likely, *fully* booked, *greatly* improved, *deeply* moved, rain *heavily*, *widely* spoken, *seriously* hurt.",
        "每个副词都有固定搭配：*highly* likely、*fully* booked、*greatly* improved、*deeply* moved、rain *heavily*、*widely* spoken、*seriously* hurt。",
      ),
      meaning: t(
        "*Fully* is completely but *partly* is only some; *equally* is the same amount; *widely* is about how many people or places; *fairly* is quite, or fair.",
        "*fully* 是完全，*partly* 只是部分；*equally* 是同样多；*widely* 说的是人或地方多；*fairly* 是相当，或公平地。",
      ),
      spell: t(
        "Add *-ly* to the adjective: *full* gives *fully* with two l's, *heavy* gives *heavily*, and *serious* gives *seriously*.",
        "在形容词后加 *-ly*：*full* 变 *fully*（两个 l），*heavy* 变 *heavily*，*serious* 变 *seriously*。",
      ),
    },
    notes: `
      highly|rain this afternoon;a skilled nurse;praise for a science project|highly means very or to a high level; slightly means only a little|highly 是非常、高度地；slightly 是稍微|partly=partly means only to some degree, and *partly likely* or *spoke partly of* isn't English=partly 是部分地，不能这样搭配;widely=widely means by many people, and *widely likely* is not said in English=widely 是广泛地;heavily=heavily goes with rain or *depend*, not with *skilled* or *spoke of*=heavily 是大量地，不与 skilled 搭配;deeply=deeply goes with feelings, and *deeply skilled* isn't said=deeply 是深深地|highly likely · speak highly of|*highly* is *high* plus *-ly*, with *gh* silent|*highly* 是 *high* 加 *-ly*，gh 不发音
      fully|a booked hotel;reading a question;agreeing with a plan|fully means completely; partly means only some|fully 是完全地；partly 是部分地|deeply=deeply is about strong feelings, and *deeply booked* isn't English=deeply 是深深地;fairly=fairly means quite, and *fairly booked* isn't said of a hotel=fairly 是相当;heavily=heavily means in large amounts, and *read heavily* or *heavily agree* is not said in English=heavily 是大量地;highly=*read the question highly* doesn't work in English=highly 是非常;widely=widely means by many people, and one person can't *widely agree*=widely 是广泛地|fully booked · fully agree|*fully* has two l's: *full* plus *-y*|*fully* 有两个 l
      fairly|an easy test;a referee and two teams;speaking English well|fairly means quite or in a fair way; very means more than quite|fairly 是相当、公平地；very 是非常|heavily=heavily means in large amounts, not quite easy=heavily 是大量地;deeply=deeply is about strong feelings, and *deeply easy* or *deeply well* isn't English=deeply 是深深地;highly=*treats both teams highly* is not said in English=highly 是非常;widely=*widely well* doesn't work in English=widely 是广泛地|fairly easy · treat fairly|*fairly* comes from *fair* plus *-ly*|*fairly* 来自 *fair* 加 *-ly*
      greatly|a bridge and traffic;opinions on a plan;clean water for a village|greatly means very much, mostly with verbs; slightly means a little|greatly 是大大地；slightly 是稍微|deeply=deeply is about feelings, not about traffic=deeply 是深深地;fairly=fairly means quite, and it does not go with *reduced* or *differ*=fairly 是相当;fully=*differ fully* isn't English=fully 是完全地;heavily=*heavily help* is not said in English=heavily 是大量地|greatly reduced · differ greatly|*greatly* is *great* plus *-ly*|*greatly* 是 *great* 加 *-ly*
      deeply|a film about refugees;breathing before speaking;caring about animals|deeply means very strongly or far down; lightly means gently or a little|deeply 是深深地；lightly 是轻轻地|fairly=fairly means quite, and *fairly moved* or *cares fairly* isn't how strong feeling is said=fairly 是相当;widely=widely means in many places, not how much a film moved us or how we breathe=widely 是广泛地;equally=*breathe equally* isn't English=equally 是同样地;highly=*cares highly* is not said in English=highly 是非常|deeply moved · breathe deeply|*deeply* is *deep* plus *-ly*, with double e|*deeply* 有两个 e
      heavily|rain all night;towns and tourism;breathing after a race|heavily means in large amounts or with force; lightly means in small amounts|heavily 是大量地、猛烈地；lightly 是少量地|fairly=*rained fairly* isn't English=fairly 是相当;highly=*rained highly* or *depend highly* is not said in English=highly 是非常;widely=*depend widely on* doesn't work in English=widely 是广泛地;equally=*breathing equally* isn't how hard breathing is said=equally 是同样地|rain heavily · depend heavily on|*heavy* changes y to i: *heavily*|*heavy* 把 y 变 i：*heavily*
      partly|a team's success;a cloudy sky;sales and rainy weather|partly means to some degree only; wholly means completely|partly 是部分地；wholly 是完全地|heavily=*heavily due to* isn't English=heavily 是大量地;highly=*highly due to* or *highly cloudy* is not said in English=highly 是非常;deeply=*deeply cloudy* doesn't work in English=deeply 是深深地;widely=*widely caused* isn't a phrase English uses=widely 是广泛地|partly due to · partly cloudy|*partly* is *part* plus *-ly*|*partly* 是 *part* 加 *-ly*
      equally|sharing money;two correct answers;boys and girls|equally means to the same degree; unequally means in different amounts|equally 是同样地；unequally 是不均等地|highly=*shared highly* isn't English=highly 是非常;deeply=*shared deeply among* is not said in English=deeply 是深深地;heavily=heavily means a lot, not the same amount for each=heavily 是大量地;widely=*widely correct* doesn't work in English=widely 是广泛地;partly=*treated partly* isn't a phrase English uses=partly 是部分地|share equally · equally important|*equally* has double l: *equal* plus *-ly*|*equally* 有两个 l
      widely|English around the world;sleep and memory;a book in schools|widely means by many people or in many places; rarely means not often|widely 是广泛地；rarely 是很少|deeply=deeply is about strong feelings, not how many people speak a language=deeply 是深深地;highly=*highly spoken* or *highly read* isn't English=highly 是非常;heavily=*heavily believed* is not said in English=heavily 是大量地;fairly=*fairly believed* doesn't work in English=fairly 是相当|widely spoken · widely believed|*widely* keeps the e of *wide*|*widely* 保留 *wide* 的 e
      seriously|an accident;homework;becoming a doctor|seriously means in a bad way or with care; lightly means without much care|seriously 是严重地、认真地；lightly 是轻率地|widely=*widely hurt* isn't English=widely 是广泛地;equally=equally means to the same degree, but here we say how badly=equally 是同样地;highly=*take homework highly* is not said in English=highly 是非常;heavily=*thinking heavily* doesn't work in English=heavily 是大量地|seriously hurt · take seriously|*serious* plus *-ly*: SEER · ee · us · lee|*serious* 加 *-ly*
    `,
  },
});

const frequency = vocabularyTopic({
  id: "exam-words-degree-and-frequency-2",
  title: t("Exam Words: Degree and Frequency, 2", "考试词汇：程度与频率（二）"),
  summary: t(
    "How often and in what order: generally, normally, typically, constantly, occasionally, originally, newly, briefly, firstly and secondly.",
    "频率与顺序：通常、正常地、典型地、不断地、偶尔、起初、新近地、短暂地、首先和其次。",
  ),
  intro: t(
    "Some adverbs say how often or when. **Generally**, **normally** and **typically** mean usually. **Constantly** is all the time, and **occasionally** is sometimes. **Originally** is at first, **newly** is recently, and **briefly** is for a short time or in a few words. **Firstly** and **secondly** list points in order.",
    "有些副词说明频率或时间。**generally**（通常）、**normally**（通常；正常地）和 **typically**（典型地）都表示一般情况。**constantly**（不断地）是一直，**occasionally**（偶尔）是有时。**originally**（起初）是最初，**newly**（新近地）是刚刚，**briefly**（短暂地；简要地）是时间短或话少。**firstly**（首先）和 **secondly**（其次）按顺序列出要点。",
  ),
  prerequisites: ["exam-words-degree-and-frequency-1"],
  words: [
    word(
      "generally",
      "usually; by most people; without the details",
      "通常；普遍地；大体上",
      "Children {generally} learn languages faster than adults.|newly briefly | The plan was {generally} welcomed by the staff.|secondly newly | {Generally} speaking, summers here are dry.|constantly newly",
      "newly briefly",
      "normally typically",
    ),
    word(
      "normally",
      "usually; in the usual or healthy way",
      "通常；正常地",
      "I {normally} walk to school, but today I took the bus.|newly secondly | After the operation, she could breathe {normally} again.|occasionally firstly | Shops here {normally} close at six on Sundays.|newly firstly",
      "newly secondly",
      "generally typically",
    ),
    word(
      "typically",
      "in the way that is usual for a person, thing or place",
      "典型地；通常",
      "Spiders {typically} have eight legs.|newly briefly | The trip {typically} takes three hours by train.|newly firstly | This dish is {typically} served with rice.|newly secondly",
      "newly briefly",
      "generally normally",
    ),
    word(
      "constantly",
      "all the time, or again and again",
      "不断地；一直",
      "The baby cried {constantly} during the flight.|newly originally | Prices are {constantly} changing.|firstly newly | The Earth is {constantly} moving around the sun.|secondly occasionally",
      "newly originally",
    ),
    word(
      "occasionally",
      "sometimes, but not often",
      "偶尔；有时",
      "We {occasionally} eat out, maybe once a month.|constantly newly | It snows here only {occasionally}.|constantly firstly | I see my cousins {occasionally}, at weddings and birthdays.|newly constantly",
      "constantly newly",
    ),
    word(
      "originally",
      "at first, before something changed",
      "起初；原来",
      "The building was {originally} a school, but now it is a museum.|occasionally constantly | Where does your family {originally} come from?|newly briefly | Tomatoes {originally} came from South America.|occasionally newly",
      "occasionally constantly",
    ),
    word(
      "newly",
      "recently; not long ago",
      "新近地；最近",
      "The {newly} built library opened in May.|briefly secondly | A {newly} married couple moved in next door.|constantly typically | {Newly} hatched turtles race to the sea at night.|firstly secondly",
      "briefly secondly",
    ),
    word(
      "briefly",
      "for a short time; in a few words",
      "短暂地；简要地",
      "Let me explain {briefly} how the machine works.|newly occasionally | The power went off {briefly} during the storm.|newly firstly | She {briefly} described the results in one sentence.|newly constantly",
      "newly occasionally",
    ),
    word(
      "firstly",
      "used to bring in the first point of a list",
      "首先；第一",
      "{Firstly}, we need money, and secondly, we need time.|newly briefly | There are two reasons: {firstly}, it is cheap, and secondly, it is quick.|newly typically | {Firstly}, read the instructions, and then begin the test.|newly constantly",
      "newly briefly",
    ),
    word(
      "secondly",
      "used to bring in the second point of a list",
      "其次；第二",
      "Firstly, it is too expensive, and {secondly}, it is too slow.|newly typically | We have two problems: firstly, time, and {secondly}, money.|newly occasionally | My first wish is good health and, {secondly}, a happy family.|newly constantly",
      "newly typically",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Constantly* is all the time and *occasionally* only sometimes; *originally* points back to the start; *newly* sits before a past participle, as in *newly built*.",
        "*constantly* 是一直，*occasionally* 只是偶尔；*originally* 指向最初；*newly* 放在过去分词前，如 *newly built*。",
      ),
      meaning: t(
        "*Generally*, *normally* and *typically* all mean usually; *briefly* is short in time or words; *firstly* and *secondly* order the points of an argument.",
        "*generally*、*normally* 和 *typically* 都表示通常；*briefly* 是时间短或话少；*firstly* 和 *secondly* 给论点排序。",
      ),
      spell: t(
        "*Occasionally* has double c and double l but one s; *originally* and *typically* end in *-ally*.",
        "*occasionally* 两个 c、两个 l、一个 s；*originally* 和 *typically* 以 *-ally* 结尾。",
      ),
    },
    notes: `
      generally|children learning languages;a plan the staff welcomed;dry summers|generally means usually or by most people; specially means for one purpose|generally 是通常、普遍地；specially 是特别地|newly=newly means recently, and it does not go before *learn* or *welcomed* this way=newly 是新近地;briefly=briefly means for a short time, not how most children learn=briefly 是短暂地;secondly=secondly lists a second point, and there is no first one here=secondly 是其次;constantly=*constantly speaking* doesn't mean in general=constantly 是不断地|generally speaking · generally welcomed|*generally* has one n and double l|*generally* 一个 n、两个 l
      normally|walking to school;breathing after an operation;shops on Sundays|normally means usually or in the healthy way; strangely means in an odd way|normally 是通常、正常地；strangely 是奇怪地|newly=newly means recently, and *I newly walk* isn't English=newly 是新近地;secondly=secondly lists a second point, not a habit=secondly 是其次;occasionally=occasionally means sometimes, but after an operation she breathes in the healthy way=occasionally 是偶尔;firstly=firstly lists a first point, and *breathe firstly* or *shops firstly close* is not said in English=firstly 是首先|normally walk · breathe normally|*normally* is *normal* plus *-ly*, with double l|*normally* 有两个 l
      typically|spiders' legs;a trip by train;a dish and rice|typically means in the usual way for that kind; unusually means not as usual|typically 是典型地；unusually 是不寻常地|newly=newly means recently, and spiders didn't recently get legs=newly 是新近地;briefly=briefly means for a short time, not how many legs spiders have=briefly 是短暂地;firstly=*the trip firstly takes* isn't English=firstly 是首先;secondly=*secondly served with rice* is not said in English=secondly 是其次|typically takes · typically served|*typically* has a y after t and ends *-ally*|*typically* 中 t 后是 y，以 *-ally* 结尾
      constantly|a baby on a flight;prices;the Earth and the sun|constantly means all the time; rarely means not often|constantly 是不断地；rarely 是很少|newly=newly means recently, and *cried newly* isn't English=newly 是新近地;originally=originally means at first, not crying the whole flight=originally 是起初;firstly=firstly lists a first point, and prices aren't a list=firstly 是首先;secondly=*secondly moving* is not said in English=secondly 是其次;occasionally=occasionally means sometimes, but the Earth never stops moving=occasionally 是偶尔|constantly changing · constantly moving|*constantly* is *constant* plus *-ly*|*constantly* 是 *constant* 加 *-ly*
      occasionally|eating out once a month;snow;cousins at weddings|occasionally means sometimes but not often; often means many times|occasionally 是偶尔；often 是经常|constantly=constantly means all the time, but once a month is not all the time=constantly 是不断地;newly=*newly eat out* or *see newly* isn't English=newly 是新近地;firstly=firstly lists a first point, not how often it snows=firstly 是首先|only occasionally · occasionally eat out|*occasionally* has double c, one s, double l|*occasionally* 两个 c、一个 s、两个 l
      originally|a school that became a museum;a family's home country;tomatoes|originally means at first, before a change; finally means at the end|originally 是起初；finally 是最后|occasionally=occasionally means sometimes, but a building was a school at its start=occasionally 是偶尔;constantly=constantly means all the time, but it is no longer a school=constantly 是不断地;newly=*newly come from* isn't how we ask about roots=newly 是新近地;briefly=briefly means for a short time, not where a family began=briefly 是短暂地|originally from · was originally|*originally* comes from *origin*: uh · RIJ · ih · nul · ee|*originally* 来自 *origin*
      newly|a library;a married couple;turtles going to the sea|newly means recently, before a past participle; long ago means far in the past|newly 是新近地，放在过去分词前；long ago 是很久以前|briefly=*briefly built* isn't English=briefly 是短暂地;secondly=secondly lists a second point, not a time=secondly 是其次;constantly=*constantly married* is not said in English=constantly 是不断地;typically=typically means as usual, not recently married=typically 是典型地;firstly=*firstly hatched* doesn't work in English=firstly 是首先|newly built · newly married|*newly* is *new* plus *-ly*|*newly* 是 *new* 加 *-ly*
      briefly|how a machine works;the power in a storm;results in one sentence|briefly means for a short time or in few words; at length means for a long time|briefly 是短暂地、简要地；at length 是详细地|newly=newly means recently, and *explain newly* or *went off newly* isn't English=newly 是新近地;occasionally=*let me explain occasionally* is not said in English=occasionally 是偶尔;firstly=*went off firstly* doesn't work in English=firstly 是首先;constantly=constantly means all the time, but one sentence is short=constantly 是不断地|explain briefly · briefly described|*briefly* is *brief* plus *-ly*, i before e|*brief* 中 i 在 e 前
      firstly|money and time;two reasons;reading instructions|firstly brings in the first point; lastly brings in the last|firstly 是首先；lastly 是最后|newly=newly means recently, and it can't start a list=newly 是新近地;briefly=briefly means in few words, but *secondly* later needs a first point=briefly 是简要地;typically=typically means usually, but a list of two reasons needs a first one=typically 是典型地;constantly=*constantly, read the instructions* isn't English=constantly 是不断地|firstly · secondly|*firstly* is *first* plus *-ly*|*firstly* 是 *first* 加 *-ly*
      secondly|a thing too expensive and too slow;time and money;health and a family|secondly brings in the second point; firstly brings in the first|secondly 是其次；firstly 是首先|newly=newly means recently, not a second point=newly 是新近地;typically=typically means usually, not the next point after firstly=typically 是典型地;occasionally=occasionally means sometimes, not the next point of a list=occasionally 是偶尔;constantly=*and, constantly, a happy family* isn't the second wish=constantly 是不断地|firstly · and secondly|*secondly* is *second* plus *-ly*|*secondly* 是 *second* 加 *-ly*
    `,
  },
});

/** topics are the exam word topics of degree and frequency. */
export const topics: readonly TopicDef[] = [degree, frequency].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [degree, frequency].map((v) => v.batch);
