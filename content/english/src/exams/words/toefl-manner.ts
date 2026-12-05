// TOEFL words of manner: the adverbs of academic writing that say how exactly, how alone and how much something is
// done, which TOEFL lectures and passages use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen
// from the New Academic Word List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const method = vocabularyTopic({
  id: "toefl-words-manner-1",
  title: t("TOEFL Words: Manner, 1", "托福词汇：方式（一）"),
  summary: t(
    "How work is done: accurately, correctly, critically, actively, freely, independently, individually, separately, simultaneously and strictly.",
    "做事的方式：精确地、正确地、批判地、积极地、自由地、独立地、逐个地、分别地、同时地和严格地。",
  ),
  intro: t(
    "Lectures and passages describe how work is done. **Accurately** is exactly, **correctly** is without mistakes, and **critically** is with careful judgment, or very seriously. **Actively** is by taking part, and **freely** is without being stopped. **Independently** is without help, **individually** is one by one, and **separately** is apart. **Simultaneously** is at the same time, and **strictly** is exactly as the rules say.",
    "讲座和文章常描述做事的方式。**accurately**（精确地）是准确无误，**correctly**（正确地）是没有错误，**critically**（批判地；严重地）是仔细判断或非常严重。**actively**（积极地）是主动参与，**freely**（自由地）是不受阻拦。**independently**（独立地）是不靠帮助，**individually**（逐个地）是一个一个地，**separately**（分别地）是分开。**simultaneously**（同时地）是在同一时间，**strictly**（严格地）是完全按规则。",
  ),
  prerequisites: ["b2-words-research-2", "exam-words-manner-and-comment-1"],
  words: [
    word(
      "accurately",
      "exactly, with no mistakes in the details",
      "精确地；准确地",
      "The new scale measures weight very {accurately}.|freely separately | Please copy the numbers {accurately} into the table.|freely simultaneously | Nobody can predict the weather {accurately} a month ahead.|separately individually",
      "freely separately",
    ),
    word(
      "correctly",
      "in the right way, without mistakes",
      "正确地",
      "She answered all twenty questions {correctly} and got full marks.|actively freely | Make sure the plug is {correctly} fitted before you switch on.|freely critically | If I remember {correctly}, the test starts at nine.|independently strictly",
      "actively freely",
    ),
    word(
      "critically",
      "in a way that judges carefully what is good and bad; very seriously",
      "批判地；严重地",
      "The patient is {critically} ill and in hospital.|freely actively | Good students read {critically} and question what they are told.|simultaneously strictly | Water is {critically} important for all living things.|separately individually",
      "freely actively",
    ),
    word(
      "actively",
      "by taking part and doing things, not just watching",
      "积极地；主动地",
      "She {actively} takes part in every class discussion.|separately strictly | The school is {actively} looking for new teachers.|accurately correctly | Children learn best when they are {actively} involved.|strictly accurately",
      "separately strictly",
    ),
    word(
      "freely",
      "without being stopped, limited or controlled; without having to pay",
      "自由地；免费地",
      "In the park, the dogs can run {freely}.|accurately critically | The information is {freely} available on the internet.|critically accurately | Oxygen moves {freely} through the thin wall of the cell.|strictly correctly",
      "accurately critically",
    ),
    word(
      "independently",
      "without help or control from others; on its own",
      "独立地；自主地",
      "The two scientists made the same discovery {independently}.|accurately strictly | By the age of ten, many children can travel to school {independently}.|critically correctly | The results were checked {independently} by another lab.|freely actively",
      "accurately strictly",
    ),
    word(
      "individually",
      "one at a time, each on its own",
      "逐个地；单独地",
      "The teacher spoke to each student {individually}.|critically accurately | The sweets are {individually} wrapped.|critically freely | Work {individually} first, and then compare answers with a partner.|strictly critically",
      "critically accurately",
    ),
    word(
      "separately",
      "apart, not together",
      "分别地；分开地",
      "Wash dark and white clothes {separately}.|critically actively | The two brothers arrived {separately}, one by bus and one by train.|accurately strictly | Each topic is tested {separately} in the exam.|freely actively",
      "critically actively",
    ),
    word(
      "simultaneously",
      "at the same time",
      "同时地",
      "The two runners crossed the line {simultaneously}.|strictly critically | Our brains find it hard to do two things {simultaneously}.|strictly critically | The film opens {simultaneously} in fifty countries.|correctly accurately",
      "strictly critically",
    ),
    word(
      "strictly",
      "exactly, as a rule demands; completely",
      "严格地；完全地",
      "Phones are {strictly} forbidden during the exam.|freely actively | {Strictly} speaking, a tomato is a fruit.|freely individually | The safety rules are {strictly} followed in the lab.|freely separately",
      "freely actively",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: *strictly speaking*, *if I remember correctly*, *critically ill*, *freely available*, *individually wrapped*.",
        "有些用在固定说法里：*strictly speaking*、*if I remember correctly*、*critically ill*、*freely available*、*individually wrapped*。",
      ),
      meaning: t(
        "*Individually* is one by one, *separately* is apart, and *independently* is without help; *simultaneously* is at the same time.",
        "*individually* 是逐个，*separately* 是分开，*independently* 是不靠帮助；*simultaneously* 是同时。",
      ),
      spell: t(
        "*Accurately* has double c and *-ately*; *critically* and *individually* keep *-al* before *-ly*; *simultaneously* ends in *-eously*.",
        "*accurately* 有两个 c，以 *-ately* 结尾；*critically* 和 *individually* 在 *-ly* 前保留 *-al*；*simultaneously* 以 *-eously* 结尾。",
      ),
    },
    notes: `
      accurately|a new scale;numbers in a table;the weather a month ahead|accurately means exactly; roughly means about but not exactly|accurately 是精确地；roughly 是大约地|freely=a scale doesn't measure *freely*, and copying *freely* means changing the numbers=freely 是自由地;separately=*measures weight separately* or *predict separately* isn't about exactness=separately 是分别地;simultaneously=*copy the numbers simultaneously* isn't the point of a careful copy=simultaneously 是同时地;individually=*predict the weather individually* isn't about getting it right=individually 是逐个地|measure accurately · predict accurately|*accurately* has double c and ends in *-ately*|*accurately* 有两个 c，以 *-ately* 结尾
      correctly|full marks;a plug;remembering a time|correctly means without mistakes; wrongly means with mistakes|correctly 是正确地；wrongly 是错误地|actively=*answered actively* doesn't explain full marks=actively 是积极地;freely=*answered freely* or *freely fitted* doesn't explain full marks or a safe plug=freely 是自由地;critically=*critically fitted* isn't English=critically 是严重地;independently=*if I remember independently* isn't the set phrase=independently 是独立地;strictly=*if I remember strictly* is not said in English=strictly 是严格地|answer correctly · if I remember correctly|*correctly* has double r|*correctly* 有两个 r
      critically|a patient in hospital;good readers;water|critically means very seriously or with careful judgment; slightly means only a little|critically 是严重地、批判地；slightly 是轻微地|freely=*freely ill* isn't English=freely 是自由地;actively=*actively ill* is not said in English=actively 是积极地;simultaneously=*read simultaneously and question* isn't how good readers judge=simultaneously 是同时地;strictly=*read strictly* isn't about questioning what you are told=strictly 是严格地;separately=*separately important* doesn't work in English=separately 是分别地;individually=*individually important for all* isn't a phrase English uses=individually 是逐个地|critically ill · read critically|*critically* keeps *-al*: *critical* plus *-ly*|*critically* 保留 *-al*
      actively|class discussions;a school hiring;children learning|actively means by taking part; passively means only watching or receiving|actively 是积极地；passively 是被动地|separately=*separately takes part* isn't English=separately 是分别地;strictly=*strictly takes part* isn't about joining in=strictly 是严格地;accurately=*accurately looking for teachers* is not said in English=accurately 是精确地;correctly=*correctly looking for teachers* doesn't work in English=correctly 是正确地|actively involved · actively looking for|*actively*: *active* plus *-ly*, keeping the e|*actively* 保留 e
      freely|dogs in a park;information online;oxygen and a cell|freely means without limits; strictly means within firm limits|freely 是自由地；strictly 是严格地|accurately=*run accurately* or *accurately available* isn't English=accurately 是精确地;critically=*run critically* or *critically available* is not said in English=critically 是批判地;strictly=*moves strictly through the wall* isn't how gas moves=strictly 是严格地;correctly=*moves correctly through the wall* isn't about moving without limits=correctly 是正确地|freely available · move freely|*freely*: *free* plus *-ly*, with double e|*freely* 有两个 e
      independently|the same discovery;children going to school;a second lab|independently means without help from others; jointly means together|independently 是独立地；jointly 是共同地|accurately=*made the same discovery accurately* misses that they didn't work together=accurately 是精确地;strictly=*made the discovery strictly* isn't English=strictly 是严格地;critically=*travel to school critically* is not said in English=critically 是严重地;correctly=*travel correctly* isn't what age ten brings=correctly 是正确地;freely=*checked freely by another lab* isn't the point=freely 是自由地;actively=*checked actively by another lab* isn't the point of a second lab=actively 是积极地|work independently · independently of|*independently* ends in *-ently*|*independently* 以 *-ently* 结尾
      individually|a teacher and each student;sweets;work before a partner|individually means one at a time; together means as a group|individually 是逐个地；together 是一起|critically=*spoke critically to each student* or *critically wrapped* isn't about one at a time=critically 是批判地;accurately=*spoke accurately to each student* misses the one by one=accurately 是精确地;freely=*freely wrapped* isn't English=freely 是自由地;strictly=*work strictly first, then with a partner* isn't the contrast=strictly 是严格地|individually wrapped · work individually|*individually* keeps *-al*: *individual* plus *-ly*|*individually* 保留 *-al*
      separately|washing clothes;two brothers;topics in an exam|separately means apart; together means at the same place or time|separately 是分别地；together 是一起|critically=*wash clothes critically* isn't English=critically 是批判地;actively=*wash clothes actively* or *tested actively* isn't about apart=actively 是积极地;accurately=*arrived accurately* is not said in English=accurately 是精确地;strictly=*arrived strictly* doesn't work in English=strictly 是严格地;freely=*tested freely* isn't a phrase English uses=freely 是自由地|wash separately · tested separately|*separately* has *-par-*: a rat in sep a rate|*separately* 中间是 *-par-*
      simultaneously|two runners;two things at once;fifty countries|simultaneously means at the same time; in turn means one after another|simultaneously 是同时地；in turn 是依次|strictly=*crossed the line strictly* or *do two things strictly* isn't English=strictly 是严格地;critically=*crossed the line critically* is not said in English=critically 是严重地;correctly=*opens correctly in fifty countries* doesn't work in English=correctly 是正确地;accurately=*opens accurately* isn't a phrase English uses=accurately 是精确地|happen simultaneously · simultaneously in|*simultaneously* ends in *-eously*|*simultaneously* 以 *-eously* 结尾
      strictly|phones in an exam;a tomato;rules in a lab|strictly means exactly as a rule says; loosely means not exactly|strictly 是严格地；loosely 是宽松地|freely=*freely forbidden* says the opposite=freely 是自由地;actively=*actively forbidden* isn't English=actively 是积极地;individually=*individually speaking* isn't the set phrase=individually 是逐个地;separately=*rules are separately followed* isn't about how closely=separately 是分别地|strictly speaking · strictly forbidden|*strictly* has *-ct-*: *strict* plus *-ly*|*strictly* 中有 *-ct-*
    `,
  },
});

const extent = vocabularyTopic({
  id: "toefl-words-manner-2",
  title: t("TOEFL Words: Manner, 2", "托福词汇：方式（二）"),
  summary: t(
    "How much and how soon: broadly, commonly, enormously, importantly, incredibly, interestingly, partially, purely, readily and shortly.",
    "程度与时间：大体上、通常、极大地、重要的是、难以置信地、有趣的是、部分地、纯粹地、容易地和不久。",
  ),
  intro: t(
    "Academic writers say how much, how often and how soon. **Broadly** is in general, **commonly** is often, and **enormously** is very much. **Importantly** marks what matters most, **incredibly** is extremely, and **interestingly** marks a surprising fact. **Partially** is not completely, **purely** is only, **readily** is easily or willingly, and **shortly** is soon.",
    "学术写作常说明程度、频率和时间。**broadly**（大体上）是总体而言，**commonly**（通常）是常常，**enormously**（极大地）是非常。**importantly**（重要的是）标出最要紧的事，**incredibly**（难以置信地）是极其，**interestingly**（有趣的是）引出意外的事实。**partially**（部分地）是不完全，**purely**（纯粹地）是仅仅，**readily**（容易地；乐意地）是轻松或乐意，**shortly**（不久）是很快。",
  ),
  prerequisites: ["toefl-words-manner-1"],
  words: [
    word(
      "broadly",
      "in general, without the details; widely, as a smile",
      "大体上；广泛地",
      "{Broadly} speaking, the plan was a success.|shortly readily | Experts {broadly} agree that the climate is warming.|shortly purely | She smiled {broadly} when she heard the news.|partially purely",
      "shortly readily",
    ),
    word(
      "commonly",
      "often, or by many people",
      "通常；普遍地",
      "Rice is {commonly} eaten in Asia.|shortly interestingly | This is a {commonly} used word.|shortly enormously | Flu is most {commonly} spread in winter.|incredibly purely",
      "shortly interestingly",
    ),
    word(
      "enormously",
      "very much; to a very great degree",
      "极大地；非常",
      "The city has grown {enormously} in the last ten years.|purely shortly | The film was {enormously} popular with teenagers.|shortly partially | Prices vary {enormously} from one shop to another.|readily shortly",
      "purely shortly",
    ),
    word(
      "importantly",
      "used to point to the fact that matters most",
      "重要的是",
      "Sleep well, and more {importantly}, eat breakfast.|shortly purely | Most {importantly}, check your answers before the end.|purely partially | {Importantly}, the study included children from many countries.|shortly partially",
      "shortly purely",
    ),
    word(
      "incredibly",
      "extremely; in a way that is hard to believe",
      "难以置信地；极其",
      "The view from the top was {incredibly} beautiful.|shortly readily | Cheetahs can run {incredibly} fast.|commonly partially | The exam was {incredibly} hard this year.|shortly purely",
      "shortly readily",
    ),
    word(
      "interestingly",
      "used to introduce a fact that is surprising or worth noticing",
      "有趣的是",
      "{Interestingly}, the youngest students did best in the test.|purely shortly | {Interestingly} enough, cats sleep for about fifteen hours a day.|readily shortly | The book is {interestingly} written, with many short stories.|shortly readily",
      "purely shortly",
    ),
    word(
      "partially",
      "not completely; only in part",
      "部分地",
      "The road is {partially} closed for repairs.|commonly readily | The moon was {partially} hidden by clouds.|commonly enormously | The report is only {partially} true.|commonly shortly",
      "commonly readily",
    ),
    word(
      "purely",
      "only, and for no other reason",
      "纯粹地；仅仅",
      "We met {purely} by chance.|shortly enormously | The decision was made {purely} for practical reasons.|shortly commonly | She reads {purely} for pleasure.|enormously shortly",
      "shortly enormously",
    ),
    word(
      "readily",
      "easily, without difficulty; willingly and quickly",
      "容易地；乐意地",
      "The book is {readily} available in libraries.|purely interestingly | He {readily} agreed to help.|purely enormously | Sugar dissolves {readily} in warm water.|broadly importantly",
      "purely interestingly",
    ),
    word(
      "shortly",
      "soon; a little time before or after",
      "不久；很快",
      "The train will arrive {shortly}.|purely broadly | {Shortly} after the test began, the lights went out.|purely partially | The doctor will see you {shortly}.|broadly enormously",
      "purely broadly",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: *broadly speaking*, *more importantly*, *most commonly*, *interestingly enough*, *readily available*, *shortly after*.",
        "有些用在固定说法里：*broadly speaking*、*more importantly*、*most commonly*、*interestingly enough*、*readily available*、*shortly after*。",
      ),
      meaning: t(
        "*Shortly* is about time, soon, not about length; *partially* is not completely, and *purely* is only.",
        "*shortly* 说的是时间，很快，不是长度；*partially* 是不完全，*purely* 是仅仅。",
      ),
      spell: t(
        "*Incredibly* drops the e of *-ble* to *-bly*; *readily* changes y to i; *partially* keeps *-al* before *-ly*.",
        "*incredibly* 把 *-ble* 变成 *-bly*；*readily* 把 y 变成 i；*partially* 在 *-ly* 前保留 *-al*。",
      ),
    },
    notes: `
      broadly|a plan's success;experts and the climate;a happy smile|broadly means in general; precisely means in exact detail|broadly 是大体上；precisely 是精确地|shortly=*shortly speaking* or *shortly agree* isn't English=shortly 是不久;readily=*readily speaking* is not said in English=readily 是容易地;purely=*purely agree* doesn't work in English=purely 是纯粹地;partially=*smiled partially* isn't a smile of good news=partially 是部分地|broadly speaking · broadly agree|*broadly*: *broad* plus *-ly*|*broadly* 是 *broad* 加 *-ly*
      commonly|rice in Asia;a word;flu in winter|commonly means often or by many; rarely means seldom|commonly 是通常；rarely 是很少|shortly=*shortly eaten* or *a shortly used word* isn't English=shortly 是不久;interestingly=*rice is interestingly eaten* isn't about how often=interestingly 是有趣的是;enormously=*an enormously used word* is not said in English=enormously 是极大地;incredibly=*most incredibly spread* doesn't work in English=incredibly 是难以置信地;purely=*most purely spread* isn't a phrase English uses=purely 是纯粹地|commonly used · most commonly|*commonly* has double m: *common* plus *-ly*|*commonly* 有两个 m
      enormously|a growing city;a popular film;prices in shops|enormously means very much; slightly means a little|enormously 是极大地；slightly 是稍微|purely=*grown purely* isn't English=purely 是纯粹地;shortly=*grown shortly* or *shortly popular* is not said in English=shortly 是不久;partially=*partially popular* doesn't work in English=partially 是部分地;readily=*vary readily* isn't about how much=readily 是容易地|enormously popular · vary enormously|*enormously* ends in *-ously*|*enormously* 以 *-ously* 结尾
      importantly|sleep and breakfast;checking answers;a study's children|importantly marks what matters most; incidentally marks a side point|importantly 标出最要紧的事；incidentally 引出顺带的话|shortly=*more shortly, eat breakfast* or *Shortly, the study included* isn't English=shortly 是不久;purely=*more purely* or *most purely* is not said in English=purely 是纯粹地;partially=*most partially* or *Partially, the study included* doesn't work in English=partially 是部分地|more importantly · most importantly|*importantly* ends in *-antly*|*importantly* 以 *-antly* 结尾
      incredibly|a view from the top;cheetahs;a hard exam|incredibly means extremely; fairly means only somewhat|incredibly 是极其；fairly 是相当|shortly=*shortly beautiful* or *shortly hard* isn't English=shortly 是不久;readily=*readily beautiful* is not said in English=readily 是容易地;commonly=*run commonly fast* doesn't work in English=commonly 是通常;partially=*partially fast* isn't a phrase English uses=partially 是部分地;purely=*purely hard* isn't English=purely 是纯粹地|incredibly fast · incredibly hard|*incredibly* changes *-ble* to *-bly*|*incredibly* 把 *-ble* 变成 *-bly*
      interestingly|young students in a test;cats sleeping;a book of stories|interestingly marks a surprising fact; as expected marks a usual one|interestingly 引出意外的事实；as expected 是不出所料|purely=*Purely, the youngest students did best* isn't English=purely 是纯粹地;shortly=*Shortly enough* or *shortly written* is not said in English=shortly 是不久;readily=*Readily enough* or *readily written* doesn't work in English=readily 是容易地|interestingly enough · interestingly written|*interestingly*: *interesting* plus *-ly*|*interestingly* 是 *interesting* 加 *-ly*
      partially|a road under repair;a cloudy moon;a report|partially means only in part; completely means in every part|partially 是部分地；completely 是完全地|commonly=*commonly closed for repairs* or *commonly hidden* isn't English=commonly 是通常;readily=*readily closed* is not said in English=readily 是容易地;enormously=*enormously hidden* doesn't work in English=enormously 是极大地;shortly=*only shortly true* isn't a phrase English uses=shortly 是不久|partially closed · only partially|*partially* keeps *-al*: *partial* plus *-ly*|*partially* 保留 *-al*
      purely|meeting by chance;practical reasons;reading for pleasure|purely means only; partly means in part with other reasons|purely 是纯粹地；partly 是部分地|shortly=*met shortly by chance* or *made shortly for reasons* isn't English=shortly 是不久;enormously=*met enormously by chance* or *reads enormously for pleasure* is not said in English=enormously 是极大地;commonly=*made commonly for practical reasons* doesn't work in English=commonly 是通常|purely by chance · purely for|*purely*: *pure* plus *-ly*, keeping the e|*purely* 保留 e
      readily|books in libraries;agreeing to help;sugar in water|readily means easily or willingly; reluctantly means not willingly|readily 是容易地、乐意地；reluctantly 是不情愿地|purely=*purely available* or *purely agreed* isn't English=purely 是纯粹地;interestingly=*interestingly available* is not said in English=interestingly 是有趣的是;enormously=*enormously agreed* doesn't work in English=enormously 是极大地;broadly=*dissolves broadly* isn't a phrase English uses=broadly 是大体上;importantly=*dissolves importantly* isn't English=importantly 是重要的是|readily available · readily agree|*readily* changes the y of *ready* to i|*readily* 把 *ready* 的 y 变成 i
      shortly|a train;a test and the lights;a doctor|shortly means soon; later means after more time|shortly 是不久；later 是之后|purely=*arrive purely* or *Purely after the test began* isn't English=purely 是纯粹地;broadly=*arrive broadly* or *see you broadly* is not said in English=broadly 是大体上;partially=*Partially after the test began* doesn't work in English=partially 是部分地;enormously=*see you enormously* isn't a phrase English uses=enormously 是极大地|shortly after · see you shortly|*shortly* is about time, not about being short|*shortly* 说时间，不是说长短
    `,
  },
});

/** topics are the TOEFL word topics of manner. */
export const topics: readonly TopicDef[] = [method, extent].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [method, extent].map((v) => v.batch);
