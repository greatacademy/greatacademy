// More words of B2, sixth part: words of comparing, time, seeing, groups and rules from the Ministry of Education's
// senior selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const compare = vocabularyTopic({
  id: "b2-words-comparing-and-contrasting",
  title: t("Comparing and Contrasting", "比较和对照"),
  summary: t(
    "Comparison and contrast; differ and vary; distinct and identical; contrary and contradictory; correspond.",
    "比较和对照；不同和变化；截然不同和完全相同；相反和矛盾；相符。",
  ),
  intro: t(
    "The twins look **identical**, but their characters are quite **distinct**. In **contrast** to her brother, she loves sport; their tastes **differ** in food and music too. The two witnesses gave **contradictory** stories, and neither **corresponded** with the facts. These words help you compare things in essays and reports.",
    "这对双胞胎长得 **identical**（一模一样），性格却 **distinct**（截然不同）。与哥哥 **contrast**（相比），她爱运动；两人在饮食和音乐上的口味也 **differ**（不同）。两个证人说法 **contradictory**（矛盾），都不 **corresponded**（符合）事实。这些词帮你在文章和报告中作比较。",
  ),
  prerequisites: ["b2-words-logic"],
  words: [
    word(
      "comparison comparisons",
      "looking at how two or more things are alike or different",
      "比较；对比",
      "In {comparison} with Beijing, our town is very small.|contrast version | The teacher made a {comparison} between the two poems.|definition version | There's no {comparison}: fresh bread is much better.|definition version",
      "definition version",
    ),
    word(
      "contrast contrasts contrasted",
      "a clear difference between things; to compare things to show how they are different",
      "对比；反差；形成对照",
      "There's a big {contrast} between life in the city and in the country.|comparison identity | In {contrast} to her sister, she is very quiet.|comparison correspondence | The essay {contrasts} life now with life 100 years ago.|corresponds differs",
      "identity correspondence",
    ),
    word(
      "differ differs differed",
      "to be different from something else; to disagree",
      "不同；有分歧",
      "The two plans {differ} in cost.|correspond identify | British and American English {differ} in some spellings.|contrast resemble | We {differ} on many things, but we're still friends.|resemble correspond",
      "correspond resemble",
    ),
    word(
      "distinct",
      "clearly different or separate; easy to see, hear or notice",
      "截然不同的；清楚的",
      "The two words sound alike but have {distinct} meanings.|identical contrary | There's a {distinct} smell of smoke in here.|identical contrary | Chinese has several {distinct} dialects.|identical contradictory",
      "identical contrary",
    ),
    word(
      "identical",
      "exactly the same",
      "完全相同的",
      "The twins are {identical}: I can't tell them apart.|distinct contrary | Your answer is {identical} to his. Did you copy?|distinct contrary | The two houses look {identical}.|distinct contradictory",
      "distinct contrary",
    ),
    word(
      "vary varies varied varying",
      "to be different in different situations; to change",
      "变化；不同",
      "Prices {vary} from shop to shop.|identify correspond | The weather here {varies} a lot in spring.|identifies corresponds | Try to {vary} your diet: don't eat the same thing every day.|identify differ",
      "identify correspond",
    ),
    word(
      "contrary",
      "opposite; on the contrary: used to say the opposite is true",
      "相反的；相反",
      '"Are you tired?" "On the {contrary}, I feel great!"|identical distinct | {Contrary} to what people think, bats can see.|Identical Distinct | They hold {contrary} opinions about the plan.|identical visible',
      "identical distinct",
    ),
    word(
      "contradictory",
      "saying opposite things that cannot both be true",
      "矛盾的",
      "The two witnesses gave {contradictory} stories.|identical visible | The news reports are {contradictory}: one says ten died, the other says two.|identical distinct | He gave me {contradictory} advice: first go, then stay.|identical visible",
      "identical visible",
    ),
    word(
      "correspond corresponds corresponded corresponding",
      "to match or be equal to something; to write letters to someone",
      "相符；相当于；通信",
      "Your story doesn't {correspond} with the facts.|vary differ | Each number {corresponds} to a letter of the alphabet.|varies differs | We {corresponded} for years before we met.|varied differed",
      "vary differ",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *comparison* looks at how things are alike or different, and a *contrast* is a clear difference. To *differ* is to be unlike, and to *vary* is to change or be different in different situations.",
        "*comparison* 是比较，*contrast* 是对比、反差。*differ* 是不同，*vary* 是变化。",
      ),
      meaning: t(
        "*Distinct* means clearly different, *identical* means exactly the same, and *contrary* means opposite. *Contradictory* means saying things that can't both be true, and to *correspond* is to match.",
        "*distinct* 是截然不同的，*identical* 是完全相同的，*contrary* 是相反的。*contradictory* 是矛盾的，*correspond* 是相符。",
      ),
      spell: t(
        "*Comparison* drops the e of *compare*, *vary* becomes *varies*, and *contrast* is CON · trast as a noun.",
        "*comparison* 去掉 *compare* 的 e，*vary* 变 *varies*，*contrast* 作名词读 CON · trast。",
      ),
    },
    notes: `
      comparison|Beijing and a small town;two poems;fresh bread|a comparison looks at likeness and difference; a contrast shows only difference|comparison 是比较；contrast 是对比、反差|contrast=*in contrast with* stresses only difference, but the set phrase for measuring two sizes is *in comparison with*=contrast 强调差异;definition=a definition says what a word means, not how two poems are alike=definition 是定义;version=a version is one form of something, and *there's no version* doesn't mean one is far better=version 是版本|in comparison with · make a comparison|*comparison* comes from *compare*, but drops the e: com · PAR · i · son|*comparison* 来自 *compare*，拼写去掉 e
      contrast|city and country;a quiet sister;life now and long ago|a contrast is a clear difference; a similarity is a way things are alike|contrast 是对比、差异；similarity 是相似之处|comparison=*a big comparison between* isn't how we say *a big difference*=comparison 是比较行为;identity=identity is who someone is, not a difference=identity 是身份;correspondence=correspondence is letters or a match, and *in correspondence to her sister* isn't English=correspondence 是通信;corresponds=*corresponds life now with* isn't English=correspond 是相符;differs=*differs* doesn't take an object like *life now*=differ 不接宾语|in contrast to · a sharp contrast|The noun is CON · trast, the verb con · TRAST|名词读 CON · trast，动词读 con · TRAST
      differ|two plans and their cost;British and American spelling;friends who disagree|to differ is to be unlike or to disagree; to resemble is to look like|differ 是不同；resemble 是相似|correspond=to correspond is to match, the opposite of being unlike=correspond 是相符;identify=to identify is to name who someone is, not to be unlike=identify 是认出;contrast=*contrast in* isn't how we say two things are unlike=contrast 后不接 in;resemble=to resemble is to look alike, so friends who resemble on things isn't English=resemble 是像|differ from · differ on|*differ* gives *different* and *difference*|*differ* 派生 *different*、*difference*
      distinct|two words that sound alike;a smell of smoke;Chinese dialects|distinct means clearly different or clear; distinctive means special to one person or thing|distinct 是截然不同的、清楚的；distinctive 是独特的|identical=identical means exactly the same, not clearly different=identical 是完全相同的;contrary=*contrary meanings* would be opposite, but a smell isn't contrary=contrary 是相反的;contradictory=contradictory means saying opposite things, and dialects don't argue=contradictory 是矛盾的|distinct from · a distinct possibility|*distinct* gives *distinction*|*distinct* 的名词是 *distinction*
      identical|twins;an answer like his;two houses|identical means exactly the same; similar means almost the same|identical 是完全相同的；similar 是相似的|distinct=distinct means clearly different, so you could tell them apart=distinct 是截然不同;contrary=contrary means opposite, and a copied answer isn't opposite=contrary 是相反的;contradictory=houses can't contradict each other=contradictory 是矛盾的|identical twins · identical to|*identical* comes from *identity*: i · DEN · ti · cal|*identical* 读 i · DEN · ti · cal
      vary|prices in different shops;spring weather;a diet|to vary is to be different or to change; to remain is to stay the same|vary 是变化；remain 是保持|identify/identifies=to identify is to recognize, not to change from shop to shop=identify 是识别;correspond/corresponds=to correspond is to match, the opposite of changing=correspond 是相符;differ=to differ is to be unlike, and it can't take *your diet* as an object=differ 不及物|vary from · varied interests|*vary* changes y to ie: *varies*, *varied*|*vary* 变 *varies*、*varied*
      contrary|being tired or great;bats seeing;opinions about a plan|*contrary* means opposite, and *on the contrary* says the opposite is true; *contradictory* means saying opposite things|contrary 是相反的；contradictory 是矛盾的|identical/Identical=identical means exactly the same, not opposite=identical 是相同的;distinct/Distinct=*on the distinct* isn't English=distinct 是不同的;visible=visible means can be seen, and an opinion isn't seen=visible 是可见的|on the contrary · contrary to|*on the contrary* answers a question by saying the opposite is true|*on the contrary* 用于说明事实相反
      contradictory|two witnesses;ten or two dead;go then stay|contradictory means saying things that can't both be true; consistent means agreeing|contradictory 是矛盾的；consistent 是一致的|identical=identical stories would be exactly the same, not opposite=identical 是相同的;visible=visible means can be seen, which says nothing of stories that disagree=visible 是可见的;distinct=distinct reports are just different, not impossible together=distinct 是不同的|contradictory evidence · contradictory advice|*contradictory* comes from *contradict*: *contra* against, *dict* say|*contradictory* 来自 *contradict*：*contra* 反，*dict* 说
      correspond|a story and facts;numbers and letters;writing for years|to correspond is to match, or to write letters; to differ is to be unlike|correspond 是相符、通信；differ 是不同|vary/varies/varied=*vary with the facts* or *varies to a letter* isn't how we say matching=vary 是变化;differ/differs/differed=*differs to a letter* isn't English, and *differed for years* means disagreed, not wrote letters=differ 是不同|correspond to · correspond with|*correspond* gives *correspondence*, letters or a match|*correspond* 的名词是 *correspondence*
    `,
  },
});

const time = vocabularyTopic({
  id: "b2-words-before-and-after",
  title: t("Before and After", "之前和之后"),
  summary: t(
    "Initial and prior; subsequent and afterwards; instant; proceed and extend; sessions; secondary.",
    "最初的和之前的；随后的和之后；立即的；继续和延长；会议；次要的。",
  ),
  intro: t(
    "Our **initial** plan was to finish in one **session**, but we had to **extend** the meeting. **Prior** to the break we discussed costs; **afterwards** we **proceeded** to the next question. The **subsequent** meetings were short. These words help you put events in order in formal writing.",
    "我们 **initial**（最初）计划一次 **session**（会议）就结束，后来不得不 **extend**（延长）。休会 **prior**（之前）讨论了成本；**afterwards**（之后）我们 **proceeded**（接着）讨论下一个问题。**subsequent**（随后的）几次会议都很短。这些词帮你在正式写作中按顺序叙述事件。",
  ),
  prerequisites: ["b2-words-transitions"],
  words: [
    word(
      "afterward afterwards",
      "later, after something else has happened",
      "后来；之后",
      "We had dinner, and {afterwards} we went for a walk.|prior initial | He was sick at first, but felt better {afterward}.|prior initial | Let's talk about it {afterwards}, not now.|prior initial",
      "prior initial",
    ),
    word(
      "initial initials",
      "happening at the beginning; the first letters of your names",
      "最初的；首字母",
      "My {initial} plan was to study medicine, but I changed my mind.|subsequent instant | The {initial} cost is low, but you pay more later.|subsequent prior | His {initials} are J.K., for John King.|sessions instants",
      "subsequent prior",
    ),
    word(
      "prior",
      "earlier; followed by *to*, it means before",
      "在先的；在……之前",
      "Please arrive 30 minutes {prior} to the start.|afterward subsequent | You don't need any {prior} experience for this job.|instant subsequent | I can't come: I have a {prior} appointment.|initial instant",
      "afterward subsequent",
    ),
    word(
      "subsequent",
      "coming after something else",
      "随后的；后来的",
      "The first book was a success, and {subsequent} books sold even better.|prior initial | {Subsequent} tests showed that he was healthy.|Prior Initial | In {subsequent} years, the town grew quickly.|prior initial",
      "prior initial",
    ),
    word(
      "instant instants",
      "happening at once; a very short moment",
      "立即的；瞬间",
      "The film was an {instant} success.|initial prior | For an {instant}, I thought I'd lost my keys.|session initial | I'd like a cup of {instant} coffee.|initial prior",
      "initial prior",
    ),
    word(
      "proceed proceeds proceeded proceeding",
      "to continue; to go in a certain direction",
      "继续进行；前往",
      "Please {proceed} to Gate 12.|extend session | After a short break, the meeting {proceeded}.|extended initialed | We can't {proceed} without the boss's approval.|extend initial",
      "extend initial",
    ),
    word(
      "session sessions",
      "a period of time for one activity; a meeting of a court or a parliament",
      "一段时间；会议；开庭",
      "We have a training {session} every Monday.|instant initial | The question-and-answer {session} lasted an hour.|instant initial | Parliament is now in {session}.|instant secondary",
      "instant initial",
    ),
    word(
      "secondary",
      "less important than something else; of school for children aged about 11 to 18",
      "次要的；中等（教育）的",
      "He goes to a {secondary} school.|prior instant | Money is {secondary}: health comes first.|prior instant | The main cause was the rain, and the wind was a {secondary} cause.|prior instant",
      "prior instant",
    ),
    word(
      "extend extends extended extending",
      "to make something longer or bigger; to reach or stretch",
      "延长；扩展；延伸",
      "Can I {extend} my visa for another month?|proceed initial | The road will be {extended} to the next town.|proceeded initialed | The forest {extends} for hundreds of kilometres.|proceeds initials",
      "proceed initial",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Initial* means first, *prior to* means before, and *subsequent* means coming after. *Afterwards* means later, and *instant* means at once or a very short moment.",
        "*initial* 是最初的，*prior to* 是在……之前，*subsequent* 是随后的。*afterwards* 是之后，*instant* 是立即的、瞬间。",
      ),
      meaning: t(
        "To *proceed* is to go on or go to a place, and to *extend* is to make longer. A *session* is a period for one activity, and *secondary* means less important or of school after primary.",
        "*proceed* 是继续、前往，*extend* 是延长。*session* 是一段活动时间或会议，*secondary* 是次要的或中等的。",
      ),
      spell: t(
        "*Proceed* has a double e, *initial* has ti said sh, and *afterward* is American, *afterwards* British.",
        "*proceed* 有两个 e，*initial* 的 ti 读 sh，*afterward* 是美式，*afterwards* 是英式。",
      ),
    },
    notes: `
      afterward|a walk after dinner;feeling better;talking later|*afterwards* means later; *beforehand* means earlier|afterwards 是之后；beforehand 是之前|prior=prior means earlier, and it needs *to* after it=prior 是在先的;initial=initial means first, not later=initial 是最初的|soon afterwards · shortly afterward|*afterward* is American, *afterwards* British|*afterward* 是美式，*afterwards* 是英式
      initial|a first plan;a low first cost;J.K. for John King|initial means first, at the start; final means last|initial 是最初的；final 是最后的|subsequent=subsequent means later, not the plan before a change=subsequent 是随后的;instant=*an instant plan* is a quick one, not a first one=instant 是立即的;prior=*prior* means before and needs *to*, and *the prior cost* doesn't contrast with *later*=prior 意为在……之前;sessions/instants=*sessions* are periods of activity, and *instants* are moments, not letters of a name=session 是会议，instant 是瞬间|initial stage · sign your initials|*initial* has a ti said *sh*: i · NISH · al|*initial* 的 ti 读 sh
      prior|30 minutes before the start;experience for a job;another appointment|*prior to* means before; *subsequent to* means after|prior to 是在……之前；subsequent to 是在……之后|afterward=*afterward to the start* isn't English=afterward 是之后;subsequent=subsequent to the start would mean after it, but you must arrive before=subsequent 是随后的;instant=instant experience isn't English=instant 是立即的;initial=*an initial appointment* is a first one, not one you already have that stops you coming=initial 是最初的|prior to · prior knowledge|*prior* is formal for *before*: prior to the meeting = before the meeting|*prior to* 是 *before* 的正式说法
      subsequent|books after a success;tests that showed health;years in which a town grew|subsequent means coming after; previous means coming before|subsequent 是随后的；previous 是之前的|prior/Prior=prior means earlier, but these books, tests and years came after=prior 是之前的;initial/Initial=initial means first, and the first book can't come after the first book=initial 是最初的|subsequent events · subsequently|*subsequent* has a silent-looking b: SUB · se · quent|*subsequent* 读 SUB · se · quent
      instant|a film's success;a short moment;coffee|instant means at once or a very short moment; a session is a period of time for an activity|instant 是立即的、瞬间；session 是一段时间|initial=an initial success is a first one, and *initial coffee* isn't a kind of coffee=initial 是最初的;prior=*a prior success* happened before, and *prior coffee* isn't English=prior 是之前的;session=a session is a meeting or period, too long for *for a session, I thought*=session 是一段时间|instant noodles · in an instant|*instant* gives *instantly*, at once|*instant* 的副词是 *instantly*
      proceed|Gate 12;a meeting after a break;the boss's approval|to proceed is to go on or go to a place; to precede is to come before|proceed 是继续、前往；precede 是在……之前|extend/extended=to extend is to make longer, and you can't extend to a gate=extend 是延长;session=*session* is a noun, not something you do to a gate=session 是会议;initialed/initial=to initial is to sign with your first letters, not to go on=initial 作动词是签首字母|proceed to · proceed with|*proceed* has a double e, but *procedure* has one|*proceed* 有两个 e，*procedure* 只有一个
      session|training every Monday;questions and answers;parliament|a session is a period for one activity or a meeting; a lesson is a period of teaching|session 是一段活动时间、会议；lesson 是课|instant=an instant is a very short moment, not an hour=instant 是瞬间;initial=initial is an adjective meaning first, not a period of time=initial 是最初的;secondary=*in secondary* isn't English for meeting=secondary 是次要的、中等的|a training session · in session|*session* has a double s twice: SESH · un|*session* 读 SESH · un
      secondary|a school;money and health;the wind after the rain|secondary means less important, or of school after primary; primary means first or main|secondary 是次要的、中等的；primary 是主要的、初等的|prior=prior means earlier, and *a prior school* isn't the school after primary=prior 是之前的;instant=instant means at once, and money isn't instant compared to health=instant 是立即的|secondary school · of secondary importance|*secondary* is from *second*: SEK · un · der · y|*secondary* 来自 *second*
      extend|a visa;a road to the next town;a forest|to extend is to make longer or stretch; to shorten is to make shorter|extend 是延长；shorten 是缩短|proceed/proceeded/proceeds=to proceed is to go on, and you can't *proceed a visa* or *proceed a road*=proceed 是继续;initial/initialed/initials=to initial is to sign with first letters, not to make longer=initial 是签首字母|extend a deadline · extended family|*extend* gives *extension* and *extent*|*extend* 派生 *extension*、*extent*
    `,
  },
});

const see = vocabularyTopic({
  id: "b2-words-seeing-and-showing",
  title: t("Seeing and Showing", "看见和展示"),
  summary: t(
    "Visible, visual and vision; display; blank and plain; spots; versions and formats.",
    "看得见的、视觉的和视力；展示；空白的和朴素的；斑点；版本和格式。",
  ),
  intro: t(
    "The new phone has a bigger **display** and the latest **version** of the app. Its camera **spots** faces in the dark, and its **visual** effects make **plain** photos look like art. Even small details are **visible**. These words help you talk about what you see and how things are shown.",
    "新手机有更大的 **display**（显示屏）和最新 **version**（版本）的应用。它的相机在黑暗中也能 **spots**（识别）人脸，**visual**（视觉）效果让 **plain**（普通）照片像艺术品。连小细节都 **visible**（看得见）。这些词帮你谈论看到的东西和展示的方式。",
  ),
  prerequisites: ["b2-words-online-media"],
  words: [
    word(
      "visible",
      "able to be seen",
      "看得见的",
      "On a clear day, the mountains are {visible} from here.|visual blank | The cut is so small it's hardly {visible}.|visual plain | Put the sign in a {visible} place.|visual blank",
      "visual blank",
    ),
    word(
      "vision visions",
      "the ability to see; a clear idea of what the future could be",
      "视力；远见；愿景",
      "Eagles have excellent {vision}.|display version | She has a {vision} of a world without hunger.|display version | The glasses will improve your {vision}.|display format",
      "display version",
    ),
    word(
      "visual",
      "to do with seeing or sight",
      "视觉的",
      "Some people learn best with {visual} aids, like pictures and charts.|visible blank | The film's {visual} effects were amazing.|visible plain | Art is a {visual} language.|visible blank",
      "visible blank",
    ),
    word(
      "display displays displayed displaying",
      "to show something for people to see; a show of things; the screen of a device",
      "陈列；展示；显示屏",
      "The museum {displays} old Chinese paintings.|formats versions | The shop had a beautiful window {display}.|vision version | The phone has a large {display}.|vision version",
      "vision version",
    ),
    word(
      "blank blanks",
      "with nothing written or printed on it; showing no feeling",
      "空白的；无表情的；空格",
      "Write your name on a {blank} piece of paper.|visible visual | Fill in the {blanks} with the right words.|spots versions | When I asked him, he gave me a {blank} look.|visible visual",
      "visible visual",
    ),
    word(
      "spot spots spotted spotting",
      "a small round mark; a place; to notice or see something",
      "斑点；地点；发现",
      "A leopard has black {spots}.|blanks displays | This is a nice {spot} for a picnic.|blank display | I {spotted} my friend in the crowd.|displayed blanked",
      "blank display",
    ),
    word(
      "plain plains plainer plainest",
      "simple, without decoration; easy to see or understand; a large flat area of land",
      "朴素的；清楚的；平原",
      "She wore a {plain} white dress with no patterns.|visual blank | It's {plain} that he doesn't like her.|visual blank | Herds of animals cross the wide {plains} of Africa.|spots displays",
      "visual blank",
    ),
    word(
      "version versions",
      "one form of something that is slightly different from others",
      "版本",
      "Download the latest {version} of the app.|vision display | The film is a new {version} of an old story.|vision spot | His {version} of what happened is different from hers.|vision display",
      "vision display",
    ),
    word(
      "format formats",
      "the way something is arranged or the shape and size it has",
      "格式；形式",
      "Save the file in PDF {format}.|vision spot | The quiz show has a simple {format}: ten questions, one winner.|vision spot | The book comes in two {formats}: paper and e-book.|visions spots",
      "vision spot",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Visible* means able to be seen, *visual* means to do with sight, and *vision* is the ability to see or an idea of the future. To *display* is to show for people to see.",
        "*visible* 是看得见的，*visual* 是视觉的，*vision* 是视力或愿景。*display* 是展示。",
      ),
      meaning: t(
        "*Blank* means empty, *plain* means simple or clear, and a *spot* is a small mark or a place. A *version* is one form of something, and a *format* is how it is arranged.",
        "*blank* 是空白的，*plain* 是朴素的、清楚的，*spot* 是斑点或地点。*version* 是版本，*format* 是格式。",
      ),
      spell: t(
        "*Vision* and *visual* have the sound zh, *plain* sounds like *plane*, and *spot* doubles t in *spotted*.",
        "*vision* 和 *visual* 有 zh 音，*plain* 和 *plane* 同音，*spot* 双写 t 成 *spotted*。",
      ),
    },
    notes: `
      visible|mountains on a clear day;a small cut;a sign|visible means able to be seen; visual means about seeing|visible 是看得见的；visual 是视觉的|visual=visual means to do with sight, and mountains aren't *visual from here*=visual 是视觉的;blank=blank means empty, and a cut isn't empty=blank 是空白的;plain=plain means simple, and *hardly plain* doesn't say it can't be seen=plain 是朴素的|visible to · clearly visible|*visible* is the opposite of *invisible*|*visible* 的反义词是 *invisible*
      vision|eagles;a world without hunger;glasses|vision is the ability to see, or an idea of the future; a version is one form of something|vision 是视力、愿景；version 是版本|display=a display is a show of things, not an eagle's eyesight=display 是展示;version=a version is one form of something, and glasses can't improve it=version 是版本;format=a format is the shape or plan of something, not what glasses improve=format 是格式|a clear vision · good vision|*vision* has si said like *zh*: VIZH · un|*vision* 读 VIZH · un
      visual|pictures and charts;effects in a film;art|visual means to do with sight; visible means able to be seen|visual 是视觉的；visible 是看得见的|visible=visible aids would just be ones you can see, but the set phrase for teaching with pictures is *visual aids*=visible 只说可被看到;blank=blank means empty, and pictures aren't empty aids=blank 是空白的;plain=plain effects are simple, not amazing=plain 是朴素的|visual aids · visual effects|*visual* has su said like *zh*: VIZH · oo · al|*visual* 读 VIZH · oo · al
      display|a museum's paintings;a shop window;a phone|to display is to show for people to see; to hide is to keep from view|display 是展示；hide 是隐藏|formats=*formats* is a noun here, and a museum can't *formats* paintings=format 是格式，不能作这里的动词;versions=a museum can't *versions* paintings=version 是名词，意为版本;vision=a vision is sight or an idea of the future, not a show in a shop window=vision 是视力;version=a version is one form of something, not a phone's screen=version 是版本|on display · a fireworks display|*display* rhymes with *play*: dis · PLAY|*display* 读 dis · PLAY
      blank|a piece of paper;filling in words;a look|blank means empty, with nothing written, or showing no feeling; full means with no space left|blank 是空白的；full 是满的|visible/visual=visible or visual paper isn't empty paper to write on=visible 和 visual 与看有关;spots=spots are small marks or places, not gaps you write in=spot 是斑点;versions=versions are forms of something, not gaps in a sentence=version 是版本|fill in the blanks · my mind went blank|*blank* rhymes with *bank*|*blank* 和 *bank* 押韵
      spot|a leopard;a picnic place;a friend in a crowd|a spot is a small mark or a place, and to spot is to notice; to miss is to not notice|spot 是斑点、地点、发现；miss 是没注意到|blanks/blank/blanked=blanks are empty spaces, and a leopard's coat isn't empty=blank 是空白;displays/display/displayed=displays are shows, and *displayed my friend* would mean showed him to others=display 是展示|on the spot · spot the difference|*spot* doubles t: *spotted*|*spot* 双写 t：*spotted*
      plain|a white dress;him not liking her;herds in Africa|plain means simple, clear, or a flat land; fancy means decorated|plain 是朴素的、清楚的、平原；fancy 是花哨的|visual=a visual dress isn't English, and *it's visual that* doesn't mean clear=visual 是视觉的;blank=a blank dress isn't English, and *it's blank that* isn't English=blank 是空白的;spots=animals don't cross spots, which are small marks=spot 是斑点;displays=displays are shows, not flat land in Africa=display 是展示|plain clothes · make it plain|*plain* sounds like *plane*|*plain* 和 *plane* 同音
      version|the latest app;a film of an old story;what happened|a version is one form of something; a vision is sight or an idea of the future|version 是版本；vision 是视力、愿景|vision=a vision is sight or a dream of the future, not an app you download=vision 是视力;display=a display is a show or a screen, not a new telling of a story=display 是展示;spot=a spot is a mark or a place, not a new film=spot 是地点|the latest version · the English version|*version* and *vision* look alike: a version is a form, a vision is sight|*version* 是版本，*vision* 是视力
      format|a PDF file;a quiz show;paper and e-book|a format is how something is arranged or its kind; a version is one form that differs a little|format 是格式；version 是版本|vision/visions=a vision is sight or a dream, not how a file is saved=vision 是视力;spot/spots=a spot is a mark or a place, not how a show is arranged=spot 是斑点|file format · in this format|*format* has stress at the start: FOR · mat|*format* 读 FOR · mat
    `,
  },
});

const groups = vocabularyTopic({
  id: "b2-words-groups-and-members",
  title: t("Groups and Members", "团体和成员"),
  summary: t(
    "Agencies, associations and institutes; foundations; membership and leadership; panels; representatives; register.",
    "机构、协会和研究所；基金会；会员资格和领导；评审团；代表；登记。",
  ),
  intro: t(
    "To join the science **association**, you **register** online and pay for **membership**. Under the **leadership** of a famous **institute**, a **panel** of experts judges the students' projects, and a **foundation** gives the winners money. Each school sends a **representative**. These words help you talk about organizations.",
    "加入科学 **association**（协会），要在网上 **register**（登记）并缴纳 **membership**（会费）。在一家知名 **institute**（研究所）的 **leadership**（领导）下，一个专家 **panel**（评审团）评判学生项目，一家 **foundation**（基金会）给获奖者奖金。每所学校派一名 **representative**（代表）。这些词帮你谈论各种组织。",
  ),
  prerequisites: ["b2-words-management"],
  words: [
    word(
      "agency agencies",
      "a business or government office that provides a service",
      "代理机构；机构",
      "We booked our holiday through a travel {agency}.|panel foundation | She found a job through an employment {agency}.|panel membership | The space {agency} launched a new rocket.|panel membership",
      "panel membership",
    ),
    word(
      "association associations",
      "an organization of people with the same interest or job; a link in the mind",
      "协会；联想",
      "She joined the local football {association}.|leadership membership | The word 'red' has an {association} with danger.|agency leadership | Doctors have their own national {association}.|leadership membership",
      "leadership membership",
    ),
    word(
      "institute institutes",
      "an organization for research or teaching",
      "研究所；学院",
      "He works at a cancer research {institute}.|panel agency | The Massachusetts {Institute} of Technology is a famous university.|Panel Membership | She studied at a music {institute}.|panel membership",
      "panel membership",
    ),
    word(
      "membership memberships",
      "being a member of a group; all the members of a group",
      "会员资格；全体会员",
      "{Membership} of the gym costs 200 yuan a month.|Leadership Association | Our club's {membership} has doubled this year.|leadership panel | You need to show your {membership} card.|leadership panel",
      "leadership panel",
    ),
    word(
      "leadership",
      "the position of leading a group; the ability to lead",
      "领导；领导能力",
      "Under her {leadership}, the company grew quickly.|membership foundation | Good {leadership} means listening to people.|membership foundation | The party will choose a new {leadership} next year.|membership panel",
      "membership foundation",
    ),
    word(
      "panel panels",
      "a small group of people chosen to discuss or judge something; a flat piece of a surface",
      "专家小组；评审团；面板",
      "A {panel} of judges chose the winner.|membership leadership | The house has solar {panels} on the roof.|memberships foundations | The {panel} discussed the future of education.|membership agency",
      "membership leadership",
    ),
    word(
      "representative representatives",
      "a person chosen to act or speak for others; typical of a group",
      "代表；有代表性的",
      "Each class chose a {representative} for the student council.|panel foundation | A sales {representative} visited our office.|panel foundation | Is this group {representative} of all students?|membership leadership",
      "panel foundation",
    ),
    word(
      "register registers registered registering",
      "to put your name on an official list; an official list of names",
      "登记；注册；登记簿",
      "You must {register} before you can vote.|represent found | The teacher takes the {register} every morning.|panel foundation | The car is {registered} in my name.|represented founded",
      "represent found",
    ),
    word(
      "foundation foundations",
      "the base that a building stands on; the basic idea something is built on; an organization that gives money to good causes",
      "地基；基础；基金会",
      "The builders are laying the {foundations} of the new school.|panels agencies | Reading is the {foundation} of all learning.|panel agency | The {foundation} gives money to poor students.|panel leadership",
      "panel agency",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *agency* provides a service, an *association* is a group with the same interest, and an *institute* does research or teaching. A *foundation* is a base, a basic idea or a charity.",
        "*agency* 是提供服务的机构，*association* 是协会，*institute* 是研究所、学院。*foundation* 是地基、基础或基金会。",
      ),
      meaning: t(
        "*Membership* is being a member, and *leadership* is leading. A *panel* is a small group chosen to judge or discuss, a *representative* acts for others, and to *register* is to put your name on an official list.",
        "*membership* 是会员资格，*leadership* 是领导。*panel* 是评审团，*representative* 是代表，*register* 是登记。",
      ),
      spell: t(
        "*Membership* and *leadership* end in -ship, *association* has a double s, and *register* gives *registration*.",
        "*membership* 和 *leadership* 以 -ship 结尾，*association* 有两个 s，*register* 的名词是 *registration*。",
      ),
    },
    notes: `
      agency|booking a holiday;finding a job;launching a rocket|an agency is an office that provides a service; an agent is the person who works there|agency 是机构；agent 是代理人|panel=a panel is a group of experts, not where you book a holiday=panel 是专家小组;foundation=a foundation gives money to good causes, it doesn't find you jobs=foundation 是基金会;membership=membership is belonging to a group, and it can't launch rockets=membership 是会员资格|a travel agency · a news agency|*agency* comes from *agent*: AY · jen · see|*agency* 来自 *agent*
      association|joining a football one;red and danger;doctors|an association is a group of people with the same interest, or a link in the mind; membership is belonging to it|association 是协会、联想；membership 是会员资格|leadership=leadership is leading, and you don't join leadership the way you join a club=leadership 是领导;membership=you join a group, not a *membership*, which you get after you join=membership 是会员身份;agency=an agency provides a service, not a link between red and danger=agency 是机构|in association with · the Football Association|*association* has a double s and ci said *s* or *sh*|*association* 有两个 s
      institute|cancer research;Massachusetts and technology;studying music|an institute is an organization for research or teaching; an institution is any big organization|institute 是研究所、学院；institution 是机构|panel/Panel=a panel is a small group of experts, not a place to study=panel 是专家小组;agency=a research agency gives a service, but a place for research and teaching is an institute=agency 是代理机构;membership/Membership=membership is belonging to a group, not a university=membership 是会员资格|a research institute · an institute of technology|*institute* ends in -ute: IN · sti · tute|*institute* 以 -ute 结尾
      membership|a gym;a club that doubled;a card|membership is being a member, or all the members; leadership is leading|membership 是会员资格、全体会员；leadership 是领导|Leadership/leadership=leadership is leading a group, and you don't pay a gym for it=leadership 是领导;Association=an association is the group itself, and a gym isn't one you pay to be=association 是协会;panel=a panel is a small group of experts, it doesn't double each year as a club grows=panel 是小组|membership fee · a membership card|*membership* is *member* + -ship, like *friendship*|*membership* 是 *member* 加 -ship
      leadership|a growing company;listening to people;a party choosing|leadership is leading or the people who lead; membership is belonging to a group|leadership 是领导；membership 是会员资格|membership=membership is belonging, and a company doesn't grow under one person's membership=membership 是会员资格;foundation=a foundation is a base or a charity, not listening to people=foundation 是基础;panel=a party chooses leaders, not a panel, which is a group of experts=panel 是专家小组|under the leadership of · leadership skills|*leadership* is *leader* + -ship|*leadership* 是 *leader* 加 -ship
      panel|judges choosing a winner;solar on a roof;discussing education|a panel is a small group chosen to judge or discuss, or a flat piece; a committee is a group that decides|panel 是评审团、面板；committee 是委员会|membership/memberships=membership is belonging to a group, not a set of judges=membership 是会员资格;leadership=leadership is leading, not a group of judges=leadership 是领导;foundations=foundations hold up a house from below, not catch sun on the roof=foundation 是地基;agency=an agency provides a service, it doesn't discuss the future on stage=agency 是机构|a panel of experts · solar panels|*panel* rhymes with *channel*|*panel* 和 *channel* 押韵
      representative|a class and the council;sales;a typical group|a representative speaks or acts for others; a candidate is someone hoping to be chosen|representative 是代表；candidate 是候选人|panel=a panel is a group, but each class chose one person=panel 是小组;foundation=a foundation is a charity or base, not a person who visits=foundation 是基金会;membership=*membership of all students* is all of them, not a fair sample=membership 是全体会员;leadership=*leadership of all students* means leading them, not being typical=leadership 是领导|a sales representative · representative of|*representative* comes from *represent*|*representative* 来自 *represent*
      register|voting;a teacher in the morning;a car in my name|to register is to put a name on an official list; to represent is to act for others|register 是登记；represent 是代表|represent/represented=to represent is to speak for others, and a car isn't represented in your name=represent 是代表;found/founded=to found is to start a company or school, not to sign up to vote=found 是创建;panel=a panel is a group of judges, not a list a teacher takes=panel 是小组;foundation=a foundation is a base or charity, not a list of names=foundation 是基金会|register for · take the register|*register* gives *registration*|*register* 的名词是 *registration*
      foundation|a new school;reading and learning;money for poor students|a foundation is a base, a basic idea, or a charity; a structure is the whole thing built on it|foundation 是地基、基础、基金会；structure 是结构|panels/panel=panels are flat pieces or groups of judges, not what a school stands on=panel 是面板;agencies/agency=an agency gives a service, not the base of learning=agency 是机构;leadership=leadership is leading, and it doesn't hand out money=leadership 是领导|lay the foundations · a charitable foundation|*foundation* comes from *found*, to start something|*foundation* 来自 *found*（创建）
    `,
  },
});

const rules = vocabularyTopic({
  id: "b2-words-rules-and-limits",
  title: t("Rules and Limits", "规则和限制"),
  summary: t(
    "Restrict and limit; tolerate and approve; entitle and license; appropriate and suitable; rigid.",
    "限制和限度；容忍和批准；使有权和执照；恰当的和合适的；死板的。",
  ),
  intro: t(
    "The school has **rigid** rules. Phones are **restricted** to break time, there's a **limit** on screen time, and teachers won't **tolerate** cheating. Parents must **approve** trips, and only students with a **licence** may ride bikes to school. These words help you talk about rules and what is allowed.",
    "学校规矩 **rigid**（严格）。手机 **restricted**（限于）课间使用，屏幕时间有 **limit**（限度），老师不会 **tolerate**（容忍）作弊。出游要家长 **approve**（批准），只有有 **licence**（执照）的学生才能骑车上学。这些词帮你谈论规则和允许的事。",
  ),
  prerequisites: ["b2-words-rights"],
  words: [
    word(
      "restrict restricts restricted restricting",
      "to keep something within limits",
      "限制",
      "The law {restricts} the number of cars in the city centre.|tolerates approves | Speed is {restricted} to 30 kilometres an hour near schools.|tolerated approved | Don't {restrict} yourself to one kind of food.|approve entitle",
      "tolerate approve",
    ),
    word(
      "limit limits limiting",
      "the greatest amount allowed; to keep below a certain amount",
      "限度；界限；限制",
      "The speed {limit} here is 60.|license approval | There's a {limit} to how much I can carry.|license entitle | We need to {limit} the time spent on phones.|license tolerate",
      "license tolerate",
    ),
    word(
      "tolerate tolerates tolerated tolerating",
      "to accept something you do not like; to be able to bear something",
      "容忍；忍受",
      "The teacher won't {tolerate} cheating.|limit restrict | Some plants can {tolerate} very cold weather.|approve entitle | I can't {tolerate} that noise any longer.|approve license",
      "approve entitle",
    ),
    word(
      "approve approves approved approving",
      "to think something is good or right; to agree officially to something",
      "赞成；批准",
      "My parents don't {approve} of my new haircut.|tolerate restrict | The government {approved} the plan for a new airport.|tolerated restricted | Your visa has been {approved}.|tolerated restricted",
      "tolerate restrict",
    ),
    word(
      "entitle entitles entitling",
      "to give someone the right to have or do something; to give a title to a book or film",
      "使有权；给……命名",
      "This ticket {entitles} you to a free drink.|tolerates restricts | Being over 65 {entitles} you to free bus travel.|tolerates restricts | This card {entitles} members to a 10% discount.|approves licenses",
      "tolerate restrict",
    ),
    word(
      "license licence licenses licences licensed",
      "an official paper that gives you permission to do or own something; to give this permission",
      "执照；许可证；批准",
      "You need a driving {licence} to drive a car.|limit tolerance | Has the shop got a {license} to sell alcohol?|limit restriction | The restaurant is {licensed} to serve wine.|limited tolerated",
      "limit tolerance",
    ),
    word(
      "appropriate",
      "suitable or right for a particular situation",
      "合适的；恰当的",
      "Jeans are not {appropriate} for a job interview.|rigid tolerant | Please choose the {appropriate} answer.|rigid tolerant | Is this film {appropriate} for children?|rigid tolerant",
      "rigid tolerant",
    ),
    word(
      "suitable",
      "right or good for a purpose, a person or a situation",
      "合适的",
      "This book is {suitable} for beginners.|rigid restricted | We're looking for a {suitable} place to camp.|rigid restricted | He isn't {suitable} for the job: he can't speak English.|rigid restricted",
      "rigid restricted",
    ),
    word(
      "rigid",
      "stiff and not able to bend; strict and not willing to change",
      "坚硬的；死板的",
      "The box is made of {rigid} plastic, so it won't break.|suitable appropriate | The school has very {rigid} rules about uniforms.|suitable appropriate | She was {rigid} with fear.|suitable appropriate",
      "suitable appropriate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *restrict* is to keep within limits, and a *limit* is the most allowed. To *tolerate* is to accept something you don't like, and to *approve* is to think good or agree officially.",
        "*restrict* 是限制，*limit* 是限度。*tolerate* 是容忍，*approve* 是赞成、批准。",
      ),
      meaning: t(
        "To *entitle* is to give someone a right, and a *licence* is an official paper giving permission. *Appropriate* means right for a situation, *suitable* means right for a purpose, and *rigid* means stiff or strict.",
        "*entitle* 是使有权，*licence* 是执照。*appropriate* 是恰当的，*suitable* 是合适的，*rigid* 是坚硬的、死板的。",
      ),
      spell: t(
        "*Licence* is the British noun and *license* the verb, *appropriate* has a double p, and *rigid* has g said j.",
        "*licence* 是英式名词，*license* 是动词；*appropriate* 有两个 p；*rigid* 的 g 读 j。",
      ),
    },
    notes: `
      restrict|cars in the city centre;speed near schools;one kind of food|to restrict is to keep within limits; to allow is to let something happen|restrict 是限制；allow 是允许|tolerates/tolerated/tolerate=to tolerate is to accept something you don't like, not to keep it within a number=tolerate 是容忍;approves/approved/approve=to approve is to agree to something, not to limit speed=approve 是批准;entitle=to entitle is to give a right, and *entitle yourself to one kind* isn't English=entitle 是使有权|restricted to · restrict the number|*restrict* gives *restriction*|*restrict* 的名词是 *restriction*
      limit|speed;how much I can carry;time on phones|a limit is the most allowed, and to limit is to keep below it; to restrict is to keep within rules|limit 是限度、限制；restrict 是限制|license=a license is a paper that gives you permission, not a top speed=license 是执照;approval=approval is agreeing, not a top speed=approval 是批准;entitle=*entitle* is a verb, and it can't follow *There's a*=entitle 是动词;tolerate=to tolerate time on phones is to accept it, not to reduce it=tolerate 是容忍|speed limit · within limits|*limit* has i twice: LIM · it|*limit* 读 LIM · it
      tolerate|cheating;plants and cold weather;noise|to tolerate is to accept or bear something unpleasant; to approve is to think it good|tolerate 是容忍；approve 是赞成|limit/restrict=the teacher wouldn't limit cheating, but forbid it=limit 是限制;approve=plants don't approve weather=approve 是赞成;entitle=*entitle cold weather* isn't English=entitle 是使有权;license=*license that noise* would mean give it official permission=license 是许可|tolerate pain · zero tolerance|*tolerate* gives *tolerance* and *tolerant*|*tolerate* 派生 *tolerance*、*tolerant*
      approve|parents and a haircut;a new airport;a visa|to approve is to think good or agree officially; to reject is to say no|approve 是赞成、批准；reject 是拒绝|tolerate/tolerated=*tolerate of* isn't English, and tolerating a visa isn't agreeing to it=tolerate 是容忍;restrict/restricted=*restrict of* isn't English, and a restricted plan is limited, not agreed to=restrict 是限制|approve of · approved by|*approve of* means think good; *approve* alone means agree officially|*approve of* 是赞成；*approve* 是批准
      entitle|a ticket and a drink;free bus travel at 65;a card and a discount|to entitle is to give a right, or a title; to restrict is to limit|entitle 是使有权、命名；restrict 是限制|tolerates=*tolerates you to a free drink* isn't English=tolerate 是容忍;restricts=a ticket restricting you would limit you, not give a drink=restrict 是限制;approves=*approves members to a discount* isn't English=approve 是批准;licenses=*licenses members to a discount* isn't how we give a right to a price=license 是发许可证|be entitled to · entitled|*entitle* has *title* inside it|*entitle* 里有 *title*
      license|driving a car;a shop selling alcohol;a restaurant and wine|a licence is an official paper giving permission; a certificate shows you passed something|licence 是执照；certificate 是证书|limit/limited=a limit is the most allowed, not a paper that lets you drive=limit 是限度;tolerance=tolerance is accepting things, not a paper for driving=tolerance 是容忍;restriction=a restriction limits, it doesn't let a shop sell=restriction 是限制;tolerated=a restaurant tolerated to serve wine isn't English=tolerate 是容忍|a driving licence · licensed to|In British English the noun is *licence* and the verb *license*. American English uses *license* for both|英式名词 *licence*、动词 *license*，美式都用 *license*
      appropriate|jeans at an interview;an answer;a film for children|appropriate means right for the situation; suitable means right for a purpose or person|appropriate 是恰当的；suitable 是合适的|rigid=rigid means hard and not bending, not right for an interview=rigid 是刚性的;tolerant=tolerant means accepting others, and an answer can't be tolerant=tolerant 是宽容的|appropriate for · appropriate action|*appropriate* has a double p: a · PRO · pri · ate|*appropriate* 有两个 p
      suitable|a book for beginners;a place to camp;a job needing English|suitable means right for a purpose or person; appropriate means right for a situation|suitable 是合适的；appropriate 是恰当的|rigid=rigid means stiff or strict, and a book isn't stiff for beginners=rigid 是严格的;restricted=a restricted book is limited to some readers, not right for beginners=restricted 是受限的|suitable for · a suitable time|*suitable* comes from *suit*, to be right for|*suitable* 来自 *suit*
      rigid|a box that won't break;school rules;fear|rigid means stiff, or strict and not changing; flexible means bending easily|rigid 是坚硬的、死板的；flexible 是灵活的|suitable=suitable means right for a purpose, and it doesn't say the plastic won't bend=suitable 是合适的;appropriate=appropriate means right for the situation, not strict, and *appropriate with fear* isn't English=appropriate 是恰当的|rigid rules · a rigid structure|*rigid* has g said *j*: RIJ · id|*rigid* 的 g 读 j
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [compare, time, see, groups, rules].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [compare, time, see, groups, rules].map((v) => v.batch);
