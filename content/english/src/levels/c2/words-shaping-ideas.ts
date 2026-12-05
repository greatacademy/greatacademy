// C2 words of shaping ideas: verbs of what ideas take in, gain and lose, and the pictures that argument borrows, from a
// gambit to a nutshell (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const takingShape = vocabularyTopic({
  id: "c2-words-shaping-ideas-1",
  title: t("Shaping ideas, 1", "观念的成形（一）"),
  summary: t(
    "How ideas take shape: embody, encompass, materialize, accrue, detract, gravitate, demystify, unravel, temper and clinch.",
    "观念如何成形：体现、包含、实现、积累、减损、被吸引、揭开神秘面纱、解开、缓和和确定。",
  ),
  intro: t(
    "A person or a thing can **embody** an idea, giving it a visible form, and a theory can **encompass** many cases, including them all. A hope may **materialize**, becoming real, or never appear. Interest and benefits **accrue**, building up over time, while a flaw can **detract** from a fine piece of work. People **gravitate** toward what attracts them. A good teacher can **demystify** a hard subject, making it clear, and a detective may **unravel** a mystery. You **temper** a harsh judgment by making it milder, and you **clinch** an argument or a match by settling it at last.",
    "一个人或一件事可以 **embody**（体现）一种观念，使它有了看得见的形式；一种理论可以 **encompass**（包含）许多情况。希望可能 **materialize**（实现），也可能落空。利息和好处会 **accrue**（积累），而一个缺点会 **detract**（减损）一件好作品的价值。人们会 **gravitate**（被吸引）到吸引他们的事物上。好老师能 **demystify**（揭开……的神秘面纱）一门难学的科目，侦探会 **unravel**（解开）谜团。你 **temper**（缓和）严厉的评判，使它温和些；你 **clinch**（确定）一场争论或比赛，最终定局。",
  ),
  prerequisites: ["c1-words-reasoning-2"],
  words: [
    word(
      "embody embodies embodied embodying embodiment embodiments",
      "to show an idea or quality clearly in a person, thing or action",
      "体现；使具体化",
      "For many people, the old doctor {embodied} kindness and patience.|accrued detracted | The new library is designed to {embody} the town's love of learning.|accrue detract | The statue {embodies} the spirit of freedom.|accrues detracts",
      "accrue detract",
    ),
    word(
      "encompass encompasses encompassed encompassing all-encompassing",
      "to include many different things within it",
      "包含；涵盖",
      "The course will {encompass} history, art and music from the same century.|detract gravitate | Her job {encompasses} everything from writing reports to teaching new staff.|detracts gravitates | The park {encompassed} two lakes and a forest.|detracted gravitated",
      "detract gravitate",
    ),
    word(
      "materialize materializes materialized materializing materialization materialise",
      "to become real or actually happen; to appear suddenly",
      "实现；突然出现",
      "The promised rain never {materialized}, and the crops dried out.|encompassed embodied | A taxi {materialized} out of the fog just as we gave up.|encompassed embodied | If the new jobs {materialize}, the town will grow again.|encompass embody",
      "encompass embody",
    ),
    word(
      "accrue accrues accrued accruing",
      "to grow in amount little by little over time",
      "积累；逐渐增加",
      "Interest will {accrue} on the savings every month.|unravel demystify | The benefits of reading {accrue} slowly, over years.|unravel demystify | She had {accrued} so many days off that she took a whole month.|unraveled demystified",
      "unravel demystify",
    ),
    word(
      "detract detracts detracted detracting",
      "to make something seem less good or valuable than it is",
      "减损；贬低",
      "One spelling mistake should not {detract} from such a clever essay.|accrue materialize | The noisy road {detracts} from the beauty of the beach.|accrues materializes | Nothing {detracted} from the joy of the wedding day.|accrued materialized",
      "accrue materialize",
    ),
    word(
      "gravitate gravitates gravitated gravitating",
      "to be drawn toward a person, place or thing",
      "被吸引；倾向于",
      "At parties, the children always {gravitate} toward the kitchen.|temper clinch | Young writers {gravitated} to the city, where the publishers were.|tempered clinched | Shoppers tend to {gravitate} toward the cheapest brands.|temper clinch",
      "temper clinch",
    ),
    word(
      "demystify demystifies demystified demystifying demystification",
      "to make something hard or strange easy to understand",
      "使易于理解；揭开神秘面纱",
      "The museum's show sets out to {demystify} the science of black holes.|accrue gravitate | Her clear videos {demystified} algebra for thousands of students.|accrued gravitated | A good guide {demystifies} the rules of the game.|accrues gravitates",
      "accrue gravitate",
    ),
    word(
      "unravel unravels unraveled unraveling unravelled unravelling",
      "to solve or explain something mysterious; to come apart, like threads",
      "解开；阐明；瓦解",
      "The detective finally {unraveled} the mystery of the missing painting.|encompassed accrued | Scientists are trying to {unravel} how birds find their way home.|encompass accrue | When the captain left, the team's plans began to {unravel}.|encompass accrue",
      "encompass accrue",
    ),
    word(
      "temper tempers tempered tempering",
      "to make something less harsh or strong by adding something milder",
      "缓和；调和",
      "She {tempered} her criticism with warm praise for the hard work.|gravitated materialized | Teachers try to {temper} strict rules with kindness.|gravitate materialize | The sea breeze {tempers} the heat of the summer.|gravitates materializes",
      "gravitate materialize",
    ),
    word(
      "clinch clinches clinched clinching",
      "to settle something at last, such as a deal, a victory or an argument",
      "确定；赢得",
      "A goal in the final minute {clinched} the championship.|detracted tempered | The photos {clinched} the argument: the bridge was unsafe.|detracted tempered | They hope to {clinch} the deal before the end of the week.|detract temper",
      "detract temper",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Benefits *accrue*; a flaw *detracts from* something; people *gravitate toward* it; a hope *materializes*; a mystery is *unraveled*; a deal or a victory is *clinched*.",
        "好处 *accrue*；缺点 *detract from*；人们 *gravitate toward*；希望 *materialize*；谜团被 *unravel*；交易或胜利被 *clinch*。",
      ),
      meaning: t(
        "To *embody* is to give an idea a form; to *encompass* is to include; to *demystify* is to make clear; to *temper* is to make milder.",
        "*embody* 是使观念具体化；*encompass* 是包含；*demystify* 是使易懂；*temper* 是使缓和。",
      ),
      spell: t(
        "*Accrue* has a double c; *unraveled* keeps one l in American spelling; *materialize* ends *-ize*; *embody* changes y to i: *embodies*.",
        "*accrue* 有两个 c；美式拼写 *unraveled* 只有一个 l；*materialize* 以 *-ize* 结尾；*embody* 变 y 为 i：*embodies*。",
      ),
    },
    notes: `
      embody|an old doctor;a new library;a statue|to embody is to give an idea a visible form; to contain is simply to hold|embody 是体现；contain 是容纳|accrue/accrued/accrues=to accrue is to build up over time, not to show a quality=accrue 是积累;detract/detracted/detracts=to detract is to make something seem worse, not to show a quality in a person=detract 是减损|embody the spirit of · embody kindness|*em-* + *body*: y becomes i in *embodies*|*em-* 加 *body*，*embodies* 中 y 变 i
      encompass|a course of history, art and music;a job from reports to teaching;a park with lakes and forest|to encompass is to include many things; to surround is to be all around|encompass 是包含；surround 是环绕|detract/detracts/detracted=to detract is to make something seem worse, not to include=detract 是减损;gravitate/gravitates/gravitated=to gravitate is to be drawn toward, not to include=gravitate 是被吸引|encompass a wide range · all-encompassing|*en-* + *compass*, double s|*en-* 加 *compass*，两个 s
      materialize|rain that never came;a taxi out of the fog;new jobs for a town|to materialize is to become real; to appear can mean only to seem|materialize 是实现、出现；appear 是出现、似乎|encompass/encompassed=to encompass is to include, and rain or a taxi does not include anything here=encompass 是包含;embody/embodied=to embody is to show a quality, not to arrive or come true=embody 是体现|fail to materialize · suddenly materialize|*material* + *-ize*|*material* 加 *-ize*
      accrue|interest on savings;the benefits of reading;days off from work|to accrue is to build up slowly; to gain is to get more of something|accrue 是逐渐积累；gain 是获得|unravel/unraveled=to unravel is to solve or come apart, not to build up=unravel 是解开;demystify/demystified=to demystify is to make clear, not to grow in amount=demystify 是使易懂|interest accrues · accrued days|double c: uh · KROO|两个 c
      detract|a spelling mistake in an essay;a noisy road by a beach;a wedding day|to detract from is to take away value; to distract is to take attention away|detract 是减损；distract 是分散注意力|accrue/accrues/accrued=to accrue is to build up, the opposite of taking value away=accrue 是积累;materialize/materializes/materialized=to materialize is to become real, and it takes no from=materialize 是实现|detract from · nothing detracts from|*de-* + *tract*, always with *from*|*de-* 加 *tract*，常与 *from* 连用
      gravitate|children at parties;young writers and the city;shoppers and cheap brands|to gravitate is to be drawn toward something; to migrate is to move to another place to live|gravitate 是被吸引；migrate 是迁徙|temper/tempered=to temper is to make milder, and it takes no toward=temper 是缓和;clinch/clinched=to clinch is to settle at last, not to be drawn toward=clinch 是确定|gravitate toward · gravitate to|*gravity* is the force that pulls|*gravity* 是引力
      demystify|a museum show on black holes;videos on algebra;a guide to the rules|to demystify is to make easy to understand; to simplify is to make less complicated|demystify 是使易懂；simplify 是简化|accrue/accrued/accrues=to accrue is to build up, not to make something clear=accrue 是积累;gravitate/gravitated/gravitates=to gravitate is to be drawn toward, not to explain=gravitate 是被吸引|demystify science · help demystify|*de-* + *mystify*: y becomes i in *demystified*|*de-* 加 *mystify*
      unravel|a missing painting;how birds find home;a team's plans after the captain left|to unravel is to solve or come apart; to untie is to undo a knot|unravel 是解开、瓦解；untie 是解开绳结|encompass/encompassed=to encompass is to include, not to solve or fall apart=encompass 是包含;accrue/accrued=to accrue is to build up, the opposite of coming apart=accrue 是积累|unravel a mystery · begin to unravel|American *unraveled* has one l|美式 *unraveled* 只有一个 l
      temper|criticism and praise;strict rules and kindness;summer heat and a breeze|to temper is to make milder; to calm is to make quiet|temper 是缓和；calm 是使平静|gravitate/gravitated/gravitates=to gravitate is to be drawn toward, not to make milder=gravitate 是被吸引;materialize/materialized/materializes=to materialize is to become real, not to soften=materialize 是实现|temper criticism with · tempered by|the verb looks like the noun *temper*, a mood|动词与名词 *temper*（脾气）同形
      clinch|a goal in the final minute;photos of an unsafe bridge;a deal before the weekend|to clinch is to settle for certain; to win is to come first|clinch 是确定、赢得；win 是获胜|detract/detracted=to detract is to make something seem worse, not to settle it=detract 是减损;temper/tempered=to temper is to make milder, not to win or settle=temper 是缓和|clinch the title · clinch a deal|*clinch* ends *-nch*, like *pinch*|*clinch* 以 *-nch* 结尾
    `,
  },
});

const imagesOfArgument = vocabularyTopic({
  id: "c2-words-shaping-ideas-2",
  title: t("Shaping ideas, 2", "观念的成形（二）"),
  summary: t(
    "Pictures that argument borrows: a gambit, a minefield, the floodgates, a cornerstone, a pinnacle, a gateway, a downfall, a standstill, the wayside and a nutshell.",
    "论证借用的意象：开局策略、雷区、闸门、基石、顶峰、门户、垮台、停顿、路边和果壳。",
  ),
  intro: t(
    "Arguments borrow pictures. An opening move made to gain an advantage is a **gambit**, and a subject full of hidden dangers is a **minefield**. To **open the floodgates** is to let a great many things happen at once. A **cornerstone** is the most important part on which the rest is built, and a **pinnacle** is the highest point of success. A **gateway** leads to something new; a **downfall** is a loss of power or success. When everything stops, it comes to a **standstill**; ideas that are dropped **fall by the wayside**; and to say something **in a nutshell** is to say it in very few words.",
    "论证常借用意象。为取得优势而走的第一步是 **gambit**（开局策略）；充满隐患的话题是 **minefield**（雷区）。**open the floodgates**（打开闸门）是让大量事情一下子发生。**cornerstone**（基石）是其他一切赖以建立的最重要部分；**pinnacle**（顶峰）是成功的最高点。**gateway**（门户）通向新事物；**downfall**（垮台）是失去权力或成功。一切停下来就是 **come to a standstill**（陷入停顿）；被放弃的想法 **fall by the wayside**（半途而废）；**in a nutshell**（简言之）就是用极少的话说清楚。",
  ),
  prerequisites: ["c2-words-shaping-ideas-1", "c1-words-meaning-and-symbols-1"],
  words: [
    word(
      "gambit gambits",
      "a clever move or remark made at the start to gain an advantage",
      "开局策略；花招",
      "Her opening {gambit} was a joke that made the whole room relax.|standstill nutshell | Offering free samples was a clever {gambit} to bring in new customers.|standstill nutshell | In chess, a {gambit} gives up a piece early to win a better position.|standstill nutshell",
      "standstill nutshell",
    ),
    word(
      "minefield minefields",
      "a situation full of hidden dangers or problems; an area where bombs are hidden in the ground",
      "雷区；充满隐患的局面",
      "Choosing who to invite to the wedding was a family {minefield}.|pinnacle gateway | The rules about copying music online are a legal {minefield}.|pinnacle gateway | Soldiers cleared the old {minefield} so farmers could use the land again.|pinnacle gateway",
      "pinnacle gateway",
    ),
    word(
      "floodgates",
      "gates that hold back the water of a river; opened in a phrase, letting a great many things happen at once",
      "闸门；（打开）闸门般的泛滥",
      "If the school allows one late essay, it will open the {floodgates}, and everyone will ask.|cornerstone pinnacle | The first lawsuit opened the {floodgates} to thousands more.|cornerstone pinnacle | Heavy rain forced the town to open the {floodgates} on the river.|cornerstones pinnacles",
      "cornerstone pinnacle",
    ),
    word(
      "cornerstone cornerstones",
      "the most important part on which everything else is built",
      "基石；基础",
      "Trust is the {cornerstone} of any friendship.|wayside downfall | Free schools were a {cornerstone} of the new government's plans.|minefield wayside | The mayor laid the {cornerstone} of the new hospital.|wayside downfall",
      "wayside downfall",
    ),
    word(
      "pinnacle pinnacles",
      "the highest point of success or achievement",
      "顶峰；巅峰",
      "Winning the world title was the {pinnacle} of her career.|downfall standstill | For a young actor, a part in that theater is the {pinnacle} of success.|downfall standstill | The climbers rested below the rocky {pinnacle} of the mountain.|downfall standstill",
      "downfall standstill",
    ),
    word(
      "gateway gateways",
      "a way into something new; an opening with a gate",
      "门户；途径",
      "For many students, a library card was the {gateway} to a world of books.|nutshell standstill | The port city has long been a {gateway} to the rest of Asia.|nutshell standstill | They walked through the stone {gateway} into the castle garden.|nutshell standstill",
      "nutshell standstill",
    ),
    word(
      "downfall",
      "a sudden loss of power, success or good fortune, or what causes it",
      "垮台；衰落的原因",
      "Pride was the king's {downfall}: he would not listen to anyone.|cornerstone gambit | The scandal led to the {downfall} of the company.|cornerstone gambit | His love of sweets was his {downfall} when he tried to eat well.|cornerstone gambit",
      "cornerstone gambit",
    ),
    word(
      "standstill",
      "a state in which all movement or progress has stopped",
      "停顿；停滞",
      "The snowstorm brought the whole city to a {standstill}.|gateway pinnacle | Traffic was at a {standstill} for two hours after the accident.|gateway pinnacle | Talks between the two sides have come to a {standstill}.|gateway pinnacle",
      "gateway pinnacle",
    ),
    word(
      "wayside",
      "the edge of a road; to fall by it is to be dropped or given up",
      "路边；（半途）被放弃",
      "Many of our New Year plans fell by the {wayside} by February.|gateway minefield | Hard projects often fall by the {wayside} when money runs short.|gateway minefield | Wild flowers grew along the {wayside} all the way to the village.|gateway minefield",
      "gateway minefield",
    ),
    word(
      "nutshell",
      "the hard case of a nut; in a phrase, saying something in very few words",
      "果壳；（简言之）",
      "In a {nutshell}, the plan is to save more and spend less.|gambit minefield | The teacher put the whole theory in a {nutshell}: energy is never lost.|gambit minefield | The squirrel cracked the {nutshell} open with its teeth.|gambit minefield",
      "gambit minefield",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "These words live in phrases: *open the floodgates*, *come to a standstill*, *fall by the wayside*, *in a nutshell*, *the pinnacle of*, *the cornerstone of*.",
        "这些词常在固定短语里：*open the floodgates*、*come to a standstill*、*fall by the wayside*、*in a nutshell*、*the pinnacle of*、*the cornerstone of*。",
      ),
      meaning: t(
        "A *pinnacle* is the top and a *downfall* the fall; a *cornerstone* is the base; a *gateway* leads in; a *gambit* is an opening move; a *minefield* is full of hidden danger.",
        "*pinnacle* 是顶点，*downfall* 是垮台；*cornerstone* 是基础；*gateway* 是入口；*gambit* 是开局一招；*minefield* 充满隐患。",
      ),
      spell: t(
        "All but *gambit* and *pinnacle* are one word made of two: *mine* + *field*, *flood* + *gates*, *corner* + *stone*, *gate* + *way*, *down* + *fall*, *stand* + *still*, *way* + *side*, *nut* + *shell*.",
        "除 *gambit* 和 *pinnacle* 外，都是两个词合成一个词：*mine* + *field*、*flood* + *gates*、*corner* + *stone*、*gate* + *way*、*down* + *fall*、*stand* + *still*、*way* + *side*、*nut* + *shell*。",
      ),
    },
    notes: `
      gambit|a joke that relaxed a room;free samples for customers;a chess opening|a gambit is a planned opening move; a trick deceives someone|gambit 是开局策略；trick 是诡计|standstill=a standstill is a stop in all movement, not a clever move=standstill 是停顿;nutshell=a nutshell is the case of a nut, not a move to gain an advantage=nutshell 是果壳|an opening gambit · a clever gambit|*gambit* ends *-it*, one b|*gambit* 以 *-it* 结尾
      minefield|choosing wedding guests;rules on copying music;land cleared by soldiers|a minefield is full of hidden dangers; an obstacle is one thing in the way|minefield 是雷区；obstacle 是障碍|pinnacle=a pinnacle is the highest point of success, not a place of hidden danger=pinnacle 是顶峰;gateway=a gateway is a way in, not a dangerous situation=gateway 是门户|a legal minefield · a political minefield|*mine* + *field*, one word|*mine* 加 *field*，写成一个词
      floodgates|one late essay;the first lawsuit;rain on a river|to open the floodgates is to let many things happen at once; a dam holds water back|open the floodgates 是开闸泛滥；dam 是水坝|cornerstone/cornerstones=a cornerstone is a base, and you cannot open one to let things through=cornerstone 是基石;pinnacle/pinnacles=a pinnacle is a high point, not something that holds back water=pinnacle 是顶峰|open the floodgates · the floodgates open|*flood* + *gates*, always plural here|*flood* 加 *gates*，此处总用复数
      cornerstone|trust in friendship;free schools in a plan;a new hospital|a cornerstone is what everything rests on; a milestone marks progress|cornerstone 是基石；milestone 是里程碑|wayside=the wayside is the edge of a road, not what everything rests on=wayside 是路边;downfall=a downfall is a loss of power, the opposite of a firm base=downfall 是垮台;minefield=a minefield is full of danger, not a firm base=minefield 是雷区|the cornerstone of · lay the cornerstone|*corner* + *stone*, one word|*corner* 加 *stone*，写成一个词
      pinnacle|a world title;a part in a theater;a rocky mountain top|a pinnacle is the very top; a peak is a top of a mountain or of a level|pinnacle 是顶峰；peak 是山峰、高峰|downfall=a downfall is a fall from success, the opposite of its highest point=downfall 是垮台;standstill=a standstill is a stop, not a high point=standstill 是停顿|the pinnacle of success · reach the pinnacle|double n, one c: PIN · uh · kul|两个 n，一个 c
      gateway|a library card;a port city;a stone entrance to a castle|a gateway leads to something new; a doorway is the space of a door|gateway 是门户；doorway 是门口|nutshell=a nutshell is the case of a nut, not a way in=nutshell 是果壳;standstill=a standstill is a stop, not a way into something=standstill 是停顿|a gateway to · the gateway of|*gate* + *way*, one word|*gate* 加 *way*，写成一个词
      downfall|a proud king;a company scandal;a love of sweets|a downfall is a loss of power or its cause; a failure is a lack of success|downfall 是垮台；failure 是失败|cornerstone=a cornerstone is a firm base, the opposite of what ruins someone=cornerstone 是基石;gambit=a gambit is a clever move, not what brings someone down=gambit 是开局策略|lead to the downfall of · be someone's downfall|*down* + *fall*, one word|*down* 加 *fall*，写成一个词
      standstill|a city in a snowstorm;traffic after an accident;talks between two sides|a standstill is a complete stop; a delay is lateness|standstill 是停顿；delay 是延误|gateway=a gateway is a way in, and nothing comes to a gateway here=gateway 是门户;pinnacle=a pinnacle is a high point, not a stop=pinnacle 是顶峰|come to a standstill · bring to a standstill|*stand* + *still*, one word with a double l|*stand* 加 *still*，写成一个词
      wayside|New Year plans;projects without money;wild flowers by a road|to fall by the wayside is to be given up; to fall behind is to go slower than others|fall by the wayside 是半途而废；fall behind 是落后|gateway=a gateway is a way in, and the phrase is fall by the wayside=gateway 是门户;minefield=a minefield is full of danger, not the side of a road=minefield 是雷区|fall by the wayside · along the wayside|*way* + *side*, one word|*way* 加 *side*，写成一个词
      nutshell|a plan to save more;a theory of energy;a squirrel's teeth|in a nutshell means very briefly; in short means the same, more plainly|in a nutshell 是简言之；in short 是总之|gambit=a gambit is a clever move, and the phrase is in a nutshell=gambit 是开局策略;minefield=a minefield is full of danger, not something said briefly=minefield 是雷区|in a nutshell · put it in a nutshell|*nut* + *shell*, double l|*nut* 加 *shell*，两个 l
    `,
  },
});

/** topics are the word topics of shaping ideas. */
export const topics: readonly TopicDef[] = [takingShape, imagesOfArgument].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [takingShape, imagesOfArgument].map((v) => v.batch);
