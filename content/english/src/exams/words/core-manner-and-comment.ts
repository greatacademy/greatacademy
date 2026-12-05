// Exam words of manner and comment: the adverbs that say how something is done and what the writer thinks of it, which
// the test subjects use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General
// Service List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const manner = vocabularyTopic({
  id: "exam-words-manner-and-comment-1",
  title: t("Exam Words: Manner and Comment, 1", "考试词汇：方式与评述（一）"),
  summary: t(
    "How it is done: directly, closely, properly, firmly, gently, faithfully, differently, automatically, effectively and successfully.",
    "做事的方式：直接地、仔细地、正确地、牢固地、轻轻地、忠实地、不同地、自动地、有效地和成功地。",
  ),
  intro: t(
    "Adverbs of manner say how something is done. **Directly** is straight, with nothing in between, and **closely** is carefully or near. **Properly** is in the right way, **firmly** is strongly, and **gently** is softly. **Faithfully** is loyally or exactly, and **differently** is in another way. **Automatically** is by itself, **effectively** is in a way that works, and **successfully** is with the result that was planned.",
    "方式副词说明事情怎样做。**directly**（直接地）是没有中间环节，**closely**（仔细地；紧密地）是仔细或靠近。**properly**（正确地）是方式得当，**firmly**（牢固地）是用力而稳，**gently**（轻轻地）是轻柔。**faithfully**（忠实地）是忠诚或如实，**differently**（不同地）是换一种方式。**automatically**（自动地）是自己运行，**effectively**（有效地）是起作用，**successfully**（成功地）是达到预定结果。",
  ),
  prerequisites: ["b2-words-behavior", "b2-words-skills"],
  words: [
    word(
      "directly",
      "straight, with nothing or no one in between",
      "直接地；正好",
      "The sun was {directly} above our heads at noon.|gently faithfully | If you have a question, ask the teacher {directly}.|automatically faithfully | Smoking is {directly} linked to many illnesses.|gently differently",
      "gently faithfully",
    ),
    word(
      "closely",
      "carefully and with attention; near, or with a strong link",
      "仔细地；紧密地",
      "Watch {closely} as I mix the two liquids.|faithfully automatically | Diet and health are {closely} connected.|gently faithfully | The puppy followed {closely} behind its mother.|automatically successfully",
      "faithfully automatically",
    ),
    word(
      "properly",
      "correctly, or in the right way",
      "正确地；恰当地",
      "Make sure the seat belt is {properly} fastened.|faithfully differently | If you don't sleep {properly}, it's hard to focus.|faithfully automatically | Wash fruit {properly} before you eat it.|directly faithfully",
      "faithfully differently",
    ),
    word(
      "firmly",
      "strongly, without moving or changing",
      "牢固地；坚定地",
      "Hold the ladder {firmly} while I climb.|differently faithfully | She {firmly} believes that every child should go to school.|automatically directly | Press the button {firmly} until the light comes on.|faithfully successfully",
      "differently faithfully",
    ),
    word(
      "gently",
      "in a soft and careful way, without force",
      "轻轻地；温和地",
      "Hold the baby bird {gently} in your hands.|automatically effectively | The road rises {gently} towards the hills.|automatically faithfully | He {gently} closed the door so as not to wake his sister.|faithfully differently",
      "automatically effectively",
    ),
    word(
      "faithfully",
      "in a loyal way; exactly, as it was or as promised",
      "忠实地；如实地",
      "The dog waited {faithfully} for its owner every evening.|directly automatically | The film follows the book {faithfully}.|gently automatically | A formal letter that starts “Dear Sir” ends with “Yours {faithfully}”.|properly closely",
      "directly automatically",
    ),
    word(
      "differently",
      "in another way; not in the same way",
      "不同地；以不同方式",
      "Twins can think and feel very {differently}.|firmly faithfully | If I could do it again, I would do it {differently}.|closely faithfully | The word is spelled {differently} in British English.|automatically faithfully",
      "firmly faithfully",
    ),
    word(
      "automatically",
      "by itself, without a person controlling it; without thinking",
      "自动地；不假思索地",
      "The doors open {automatically} when you walk towards them.|faithfully firmly | The heating switches off {automatically} at ten.|faithfully closely | After years of practice, she types {automatically}, without looking at the keys.|faithfully closely",
      "faithfully firmly",
    ),
    word(
      "effectively",
      "in a way that works well and gives the result wanted; in fact",
      "有效地；实际上",
      "This medicine works {effectively} against headaches.|closely faithfully | Good teachers use their time {effectively}.|gently faithfully | With the captain injured, the match was {effectively} over.|gently firmly",
      "closely faithfully",
      "successfully",
    ),
    word(
      "successfully",
      "in a way that achieves what was planned",
      "成功地",
      "The rocket was {successfully} launched last night.|faithfully gently | She {successfully} passed all her exams.|gently closely | The doctors {successfully} removed the stone from his kidney.|faithfully closely",
      "faithfully gently",
      "effectively",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Look at the verb: hold *firmly*, close *gently*, watch *closely*, open *automatically*, launched *successfully*, and *Yours faithfully* at the end of a letter.",
        "看动词：hold *firmly*、close *gently*、watch *closely*、open *automatically*、launched *successfully*，信尾用 *Yours faithfully*。",
      ),
      meaning: t(
        "*Firmly* is strong and *gently* is soft; *directly* has nothing in between; *effectively* is about working well, *successfully* about reaching the goal.",
        "*firmly* 是用力，*gently* 是轻柔；*directly* 指中间没有环节；*effectively* 说的是有效，*successfully* 说的是达到目标。",
      ),
      spell: t(
        "*Gently* drops the e of *gentle*; *automatically* and *successfully* have double l; *successfully* also has double c and double s.",
        "*gently* 去掉 *gentle* 的 e；*automatically* 和 *successfully* 都有两个 l；*successfully* 还有两个 c、两个 s。",
      ),
    },
    notes: `
      directly|the sun at noon;a question for the teacher;smoking and illness|directly means straight, with nothing between; indirectly means through something else|directly 是直接地；indirectly 是间接地|gently=gently means softly, and *gently above our heads* or *gently linked* isn't English=gently 是轻轻地;faithfully=faithfully means loyally or exactly, not straight above=faithfully 是忠实地;automatically=automatically means by itself, and asking a teacher is done by you=automatically 是自动地;differently=*differently linked* is not said in English=differently 是不同地|directly above · ask directly|*directly* is *direct* plus *-ly*|*directly* 是 *direct* 加 *-ly*
      closely|mixing two liquids;diet and health;a puppy and its mother|closely means carefully or near; loosely means not tightly or exactly|closely 是仔细地、紧密地；loosely 是松散地|faithfully=*watch faithfully* isn't how careful watching is said=faithfully 是忠实地;automatically=automatically means by itself, but watching here needs attention=automatically 是自动地;gently=*gently connected* isn't English=gently 是轻轻地;successfully=*followed successfully behind* is not said in English=successfully 是成功地|watch closely · closely connected|*closely* keeps the e of *close*|*closely* 保留 *close* 的 e
      properly|a seat belt;sleep and focus;washing fruit|properly means in the right way; badly means in a poor way|properly 是正确地；badly 是糟糕地|faithfully=faithfully means loyally, and a seat belt isn't loyal=faithfully 是忠实地;differently=differently means in another way, but the belt must be fastened right=differently 是不同地;automatically=*sleep automatically* isn't English=automatically 是自动地;directly=*wash fruit directly* isn't the right way=directly 是直接地|properly fastened · sleep properly|*properly* is *proper* plus *-ly*|*properly* 是 *proper* 加 *-ly*
      firmly|holding a ladder;a belief about school;pressing a button|firmly means strongly and steadily; loosely means without holding tight|firmly 是牢固地、坚定地；loosely 是松散地|differently=*hold differently* doesn't make the ladder safe=differently 是不同地;faithfully=faithfully means loyally, not with a strong hold or press=faithfully 是忠实地;automatically=*automatically believes* isn't English=automatically 是自动地;directly=*directly believes* is not said in English=directly 是直接地;successfully=*press successfully until* doesn't work in English=successfully 是成功地|hold firmly · firmly believe|*firmly* is *firm* plus *-ly*|*firmly* 是 *firm* 加 *-ly*
      gently|a baby bird;a road and hills;closing a door quietly|gently means softly and carefully; roughly means with force|gently 是轻轻地；roughly 是粗暴地|automatically=automatically means by itself, and a bird is held by hands=automatically 是自动地;effectively=effectively means in a way that works, not softly=effectively 是有效地;faithfully=*rises faithfully* isn't English=faithfully 是忠实地;differently=*differently closed the door* is not said in English=differently 是不同地|hold gently · rise gently|*gently* drops the e of *gentle*|*gently* 去掉 *gentle* 的 e
      faithfully|a dog and its owner;a film and a book;the end of a formal letter|faithfully means loyally or exactly as it was; freely means changing as you like|faithfully 是忠实地；freely 是随意地|directly=*waited directly* isn't English=directly 是直接地;automatically=automatically means by itself, but the dog waits from loyalty=automatically 是自动地;gently=*follows the book gently* is not said in English=gently 是轻轻地;properly=*Yours properly* isn't how a letter ends=properly 是正确地;closely=*Yours closely* is not a way to sign off a formal letter=closely 是仔细地|wait faithfully · Yours faithfully|*faithfully* is *faith* plus *-fully*|*faithfully* 是 *faith* 加 *-fully*
      differently|twins thinking and feeling;doing it again;British spelling|differently means in another way; similarly means in the same way|differently 是不同地；similarly 是相似地|firmly=*feel very firmly* isn't English=firmly 是坚定地;faithfully=faithfully means loyally or exactly, not in another way=faithfully 是忠实地;closely=*do it closely* is not said in English=closely 是仔细地;automatically=*spelled automatically* doesn't work in English=automatically 是自动地|think differently · spelled differently|*differently* has double f: *different* plus *-ly*|*differently* 有两个 f
      automatically|doors opening;heating at ten;typing without looking|automatically means by itself or without thinking; by hand means done by a person|automatically 是自动地；by hand 是手工|faithfully=faithfully means loyally, and doors are not loyal=faithfully 是忠实地;firmly=*open firmly* isn't how doors that move by themselves are described=firmly 是牢固地;closely=*switches off closely* or *types closely* isn't English=closely 是仔细地|open automatically · switch off automatically|*automatically* ends in *-ically*, with double l|*automatically* 以 *-ically* 结尾，两个 l
      effectively|medicine and headaches;teachers and time;a match that is over|effectively means in a way that works, or in fact; uselessly means without result|effectively 是有效地、实际上；uselessly 是无效地|closely=*works closely against* isn't English=closely 是仔细地;faithfully=faithfully means loyally, not with a good result=faithfully 是忠实地;gently=*use time gently* is not said in English=gently 是轻轻地;firmly=*firmly over* doesn't work in English=firmly 是牢固地|work effectively · effectively over|*effectively* begins with e: *effective* plus *-ly*|*effectively* 以 e 开头
      successfully|a rocket;exams;doctors removing a stone|successfully means reaching the planned result; unsuccessfully means failing|successfully 是成功地；unsuccessfully 是失败地|faithfully=*faithfully launched* isn't English=faithfully 是忠实地;gently=*gently launched* or *gently passed* is not said in English=gently 是轻轻地;closely=*closely passed* or *closely removed* doesn't work in English=closely 是紧密地|successfully launched · successfully passed|*successfully*: double c, double s, double l|*successfully*：两个 c、两个 s、两个 l
    `,
  },
});

const comment = vocabularyTopic({
  id: "exam-words-manner-and-comment-2",
  title: t("Exam Words: Manner and Comment, 2", "考试词汇：方式与评述（二）"),
  summary: t(
    "What we think of it: unfortunately, hopefully, surprisingly, naturally, basically, primarily, possibly, necessarily, truly, reasonably and respectively.",
    "我们的看法：不幸地、但愿、令人惊讶地、自然地、基本上、主要地、可能、必然地、真正地、相当和分别地。",
  ),
  intro: t(
    "Some adverbs comment on a whole sentence. **Unfortunately** is sadly, **hopefully** is what we hope, and **surprisingly** is not as expected. **Naturally** is of course, or not made by people. **Basically** is in the main ways, **primarily** is mainly, **possibly** is perhaps, and **necessarily** is in every case, often after *not*. **Truly** is really, **reasonably** is fairly, and **respectively** matches two lists in order.",
    "有些副词评述整个句子。**unfortunately**（不幸地）是遗憾地，**hopefully**（但愿）是我们希望的，**surprisingly**（令人惊讶地）是出乎意料。**naturally**（自然地；当然）是理所当然，或不是人造的。**basically**（基本上）是从主要方面看，**primarily**（主要地）是主要，**possibly**（可能）是也许，**necessarily**（必然地）是一定，常跟在 *not* 后。**truly**（真正地）是确实，**reasonably**（相当；合理地）是颇为，**respectively**（分别地）按顺序对应两组事物。",
  ),
  prerequisites: ["exam-words-manner-and-comment-1", "b2-words-certainty"],
  words: [
    word(
      "unfortunately",
      "sadly; used when something is bad or not wanted",
      "不幸地；遗憾地",
      "We wanted to swim, but {unfortunately} the pool was closed.|hopefully respectively | {Unfortunately}, the museum does not allow photos.|respectively primarily | He missed the bus and, {unfortunately}, the next one was an hour later.|respectively necessarily",
      "hopefully respectively",
    ),
    word(
      "hopefully",
      "it is hoped that; in a hopeful way",
      "但愿；满怀希望地",
      "{Hopefully}, the rain will stop before the match.|respectively necessarily | The dog looked up {hopefully} at the food on the table.|respectively primarily | We will {hopefully} finish the project by Friday.|respectively necessarily",
      "respectively necessarily",
    ),
    word(
      "surprisingly",
      "in a way that is not expected",
      "令人惊讶地；出人意料地",
      "The test was {surprisingly} easy; I had expected it to be hard.|respectively necessarily | {Surprisingly}, the youngest runner won the race.|respectively primarily | Not {surprisingly}, the students were tired after the long trip.|respectively hopefully",
      "respectively necessarily",
    ),
    word(
      "naturally",
      "of course, as expected; in a way not made or changed by people",
      "当然；自然地；天生地",
      "{Naturally}, the parents were proud of their daughter.|respectively primarily | Her hair is {naturally} curly.|respectively hopefully | Some springs are {naturally} hot because of the volcano below.|respectively necessarily",
      "respectively primarily",
    ),
    word(
      "basically",
      "in the most important ways; simply",
      "基本上；简单地说",
      "The two phones are {basically} the same, but one is cheaper.|respectively hopefully | {Basically}, plants need light, water and air.|respectively hopefully | The plan is {basically} good, though it needs some changes.|respectively unfortunately",
      "respectively hopefully",
    ),
    word(
      "primarily",
      "mainly; mostly",
      "主要地；首要地",
      "The course is {primarily} for beginners.|hopefully respectively | Pandas eat {primarily} bamboo.|surprisingly respectively | The museum is {primarily} visited by school groups.|respectively hopefully",
      "hopefully respectively",
    ),
    word(
      "possibly",
      "perhaps; in any way that can be done",
      "可能；也许；尽可能",
      "The storm could {possibly} reach the coast tonight.|respectively primarily | I'll come as soon as I {possibly} can.|respectively necessarily | This is {possibly} the best book I have ever read.|respectively primarily",
      "respectively primarily",
    ),
    word(
      "necessarily",
      "in every case, as must be so; mostly with *not*",
      "必然地；必定",
      "Expensive shoes are not {necessarily} better.|hopefully respectively | A big house doesn't {necessarily} make a happy family.|respectively hopefully | Being quiet does not {necessarily} mean being shy.|respectively unfortunately",
      "hopefully respectively",
    ),
    word(
      "truly",
      "really; in a way that is real and sincere",
      "真正地；确实",
      "I am {truly} sorry for breaking your vase.|respectively primarily | The view from the mountain was {truly} amazing.|respectively necessarily | A {truly} kind person helps without being asked.|respectively hopefully",
      "respectively primarily",
    ),
    word(
      "reasonably",
      "fairly or quite; in a sensible way",
      "相当；合理地",
      "The hotel was clean and {reasonably} cheap.|respectively hopefully | Please behave {reasonably} and wait your turn.|respectively primarily | I can swim {reasonably} well, but not fast.|respectively necessarily",
      "respectively hopefully",
    ),
    word(
      "respectively",
      "in the same order as the things just named",
      "分别地；各自地",
      "Tom and Ana are ten and twelve, {respectively}.|hopefully primarily | The gold and silver medals went to Kenya and Japan, {respectively}.|necessarily primarily | Water boils and freezes at 100 and 0 degrees, {respectively}.|hopefully necessarily",
      "hopefully primarily",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Not necessarily* and *not surprisingly* are fixed; *respectively* comes last, after two lists; *unfortunately* brings bad news and *hopefully* good hopes.",
        "*not necessarily* 和 *not surprisingly* 是固定说法；*respectively* 放在两组事物之后；*unfortunately* 带来坏消息，*hopefully* 表达希望。",
      ),
      meaning: t(
        "*Basically* is in the main and *primarily* is mainly; *possibly* is perhaps and *necessarily* is in every case; *truly* is really and *reasonably* is fairly.",
        "*basically* 是基本上，*primarily* 是主要地；*possibly* 是也许，*necessarily* 是必定；*truly* 是真正，*reasonably* 是相当。",
      ),
      spell: t(
        "*Truly* drops the e of *true*; *basically* ends in *-ally*; *necessarily* has one c and double s.",
        "*truly* 去掉 *true* 的 e；*basically* 以 *-ally* 结尾；*necessarily* 一个 c、两个 s。",
      ),
    },
    notes: `
      unfortunately|a closed pool;photos in a museum;a missed bus|unfortunately brings bad news; fortunately brings good news|unfortunately 是不幸地；fortunately 是幸运地|hopefully=hopefully says what we hope, but a closed pool is not a hope=hopefully 是但愿;respectively=respectively matches two lists in order, and there are no lists here=respectively 是分别地;primarily=*Primarily, the museum does not allow photos* doesn't comment on bad news=primarily 是主要地;necessarily=*and, necessarily, the next one was later* isn't how bad luck is said=necessarily 是必然地|but unfortunately · unfortunately for|*unfortunately*: *un-* plus *fortunate* plus *-ly*|*unfortunately* 是 *un-* 加 *fortunate* 加 *-ly*
      hopefully|rain before a match;a dog and food;a project by Friday|hopefully says what we hope; unfortunately says what we regret|hopefully 是但愿；unfortunately 是遗憾地|respectively=respectively matches lists in order, and there is no list here=respectively 是分别地;necessarily=*necessarily, the rain will stop* isn't something we can know=necessarily 是必然地;primarily=*looked up primarily* isn't English=primarily 是主要地|hopefully, ... · look up hopefully|*hopefully* has double l: *hopeful* plus *-ly*|*hopefully* 有两个 l
      surprisingly|an easy test;the youngest runner;tired students|surprisingly means not as expected; predictably means as expected|surprisingly 是出人意料地；predictably 是不出所料|respectively=respectively matches two lists, and there is only one test=respectively 是分别地;necessarily=*necessarily easy* doesn't fit a test expected to be hard=necessarily 是必然地;primarily=*Primarily, the youngest runner won* isn't English=primarily 是主要地;hopefully=*not hopefully* is not said in English=hopefully 是但愿|surprisingly easy · not surprisingly|*surprisingly* has an r before the p: sur · PRY · zing · lee|*surprisingly* 中 p 前有 r
      naturally|proud parents;curly hair;hot springs near a volcano|naturally means of course, or not made by people; artificially means made by people|naturally 是当然、天然地；artificially 是人工地|respectively=respectively matches lists in order, not a comment on proud parents=respectively 是分别地;primarily=*Primarily, the parents were proud* isn't English=primarily 是主要地;hopefully=*hopefully curly* is not said in English=hopefully 是但愿;necessarily=*necessarily hot* doesn't say heat comes from nature=necessarily 是必然地|naturally curly · naturally, ...|*naturally* is *natural* plus *-ly*, double l|*naturally* 有两个 l
      basically|two phones;what plants need;a plan that needs changes|basically means in the main ways; in detail means looking at every part|basically 是基本上；in detail 是详细地|respectively=respectively matches two lists in order, and *the same, respectively* isn't sense=respectively 是分别地;hopefully=hopefully says what we hope, not what plants need in the main=hopefully 是但愿;unfortunately=*unfortunately good* isn't sense=unfortunately 是不幸地|basically the same · basically good|*basically* ends in *-ally*, not *-ly*|*basically* 以 *-ally* 结尾
      primarily|a course for beginners;pandas and bamboo;school groups in a museum|primarily means mainly; partly means only to some degree|primarily 是主要地；partly 是部分地|hopefully=hopefully says what we hope, not who a course is mainly for=hopefully 是但愿;respectively=respectively matches two lists, and there is one here=respectively 是分别地;surprisingly=*eat surprisingly bamboo* isn't English=surprisingly 是出人意料地|primarily for · primarily visited|*primarily* comes from *primary*: y changes to i|*primarily* 来自 *primary*，y 变 i
      possibly|a storm reaching the coast;coming as soon as I can;the best book|possibly means perhaps or in any way; certainly means without doubt|possibly 是可能、尽可能；certainly 是肯定|respectively=respectively matches two lists, and there is none here=respectively 是分别地;primarily=*could primarily reach* isn't English=primarily 是主要地;necessarily=*as soon as I necessarily can* is not said in English=necessarily 是必然地|could possibly · as soon as I possibly can|*possibly* drops the e of *possible*|*possibly* 去掉 *possible* 的 e
      necessarily|expensive shoes;a big house;being quiet|necessarily means in every case, mostly after *not*; possibly means perhaps|necessarily 是必然地；possibly 是可能|hopefully=*not hopefully better* isn't English=hopefully 是但愿;respectively=respectively matches two lists in order, not *not ... better*=respectively 是分别地;unfortunately=*does not unfortunately mean* is not said in English=unfortunately 是不幸地|not necessarily · doesn't necessarily|*necessarily*: one c, double s: ne · ses · SAIR · uh · lee|*necessarily* 一个 c、两个 s
      truly|saying sorry;a view from a mountain;a kind person|truly means really and sincerely; falsely means not truly|truly 是真正地；falsely 是虚假地|respectively=respectively matches lists, not how sorry I am=respectively 是分别地;primarily=*primarily sorry* isn't English=primarily 是主要地;necessarily=*necessarily amazing* doesn't say how amazing it was=necessarily 是必然地;hopefully=*a hopefully kind person* is not said in English=hopefully 是但愿|truly sorry · truly amazing|*truly* drops the e of *true*|*truly* 去掉 *true* 的 e
      reasonably|a cheap hotel;waiting your turn;swimming well|reasonably means fairly, or in a sensible way; unreasonably means without good sense|reasonably 是相当、合理地；unreasonably 是不合理地|respectively=respectively matches two lists, and there is only one hotel=respectively 是分别地;hopefully=*hopefully cheap* doesn't say how cheap=hopefully 是但愿;primarily=*behave primarily* isn't English=primarily 是主要地;necessarily=*swim necessarily well* is not said in English=necessarily 是必然地|reasonably cheap · behave reasonably|*reasonably* drops the e of *reasonable*|*reasonably* 去掉 *reasonable* 的 e
      respectively|ages of two children;medals and two countries;boiling and freezing|respectively matches two lists in the same order; together means as one|respectively 是分别地；together 是一起|hopefully=hopefully says what we hope, not which number goes with which child=hopefully 是但愿;primarily=primarily means mainly, but each item matches one name=primarily 是主要地;necessarily=necessarily means in every case, not matching two lists in order=necessarily 是必然地|A and B, respectively|*respectively* is *respective* plus *-ly*|*respectively* 是 *respective* 加 *-ly*
    `,
  },
});

/** topics are the exam word topics of manner and comment. */
export const topics: readonly TopicDef[] = [manner, comment].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [manner, comment].map((v) => v.batch);
