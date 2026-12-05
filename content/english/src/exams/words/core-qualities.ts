// Exam words of qualities: the adjectives that judge a thing and say how far, how often or how clearly it is so, which
// the test subjects use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General
// Service List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const judging = vocabularyTopic({
  id: "exam-words-qualities-1",
  title: t("Exam Words: Qualities, 1", "考试词汇：性质（一）"),
  summary: t(
    "Judging a thing: effective, powerful, attractive, acceptable, competitive, considerable, keen, exact, actual and mere.",
    "评判事物：有效的、强大的、有吸引力的、可接受的、竞争的、相当大的、热衷的、精确的、实际的和仅仅的。",
  ),
  intro: t(
    "Adjectives judge what we describe. An **effective** way works, a **powerful** storm is strong, and an **attractive** park is pleasant to see. **Acceptable** work is good enough, and a **competitive** test has many people trying to win. A **considerable** amount is large, a **keen** student wants to learn, and the **exact** time is correct in every detail. The **actual** cost is the real one, and a **mere** second is only a second.",
    "形容词用来评判所描述的事物。**effective**（有效的）方法管用，**powerful**（强大的）风暴力量大，**attractive**（有吸引力的）公园看着舒服。**acceptable**（可接受的）作业够好，**competitive**（竞争的）考试有很多人争。**considerable**（相当大的）数量很大，**keen**（热衷的）学生渴望学习，**exact**（精确的）时间分毫不差。**actual**（实际的）费用是真实的，**mere**（仅仅的）一秒只有一秒。",
  ),
  prerequisites: ["b2-words-assessment", "b2-words-complex-rare-and-intense"],
  words: [
    word(
      "effective",
      "working well and giving the result that is wanted",
      "有效的；起作用的",
      "Exercise is an {effective} way to reduce stress.|considerable competitive | Soap is very {effective} at killing germs.|mere actual | Our teacher found an {effective} way to keep the class quiet.|keen mere",
      "mere keen",
    ),
    word(
      "powerful",
      "having great strength, force or control",
      "强大的；有力的",
      "The {powerful} storm knocked down hundreds of trees.|mere acceptable | The president is the most {powerful} person in the country.|exact acceptable | A {powerful} engine helps the truck climb steep hills.|mere keen",
      "mere acceptable",
    ),
    word(
      "attractive",
      "pleasant to look at; good enough to make people want it",
      "有吸引力的；诱人的",
      "The city has many {attractive} parks and old buildings.|considerable exact | A high salary makes the job very {attractive}.|actual keen | The shop window was full of {attractive} cakes.|competitive mere",
      "mere exact",
    ),
    word(
      "acceptable",
      "good enough to be allowed or agreed to",
      "可接受的；可以容许的",
      "Is it {acceptable} to use your phone in class?|powerful keen | Your work is {acceptable}, but it could be better.|keen mere | Hitting other people is never {acceptable}.|competitive keen",
      "powerful keen",
    ),
    word(
      "competitive",
      "with people trying to win or be better than others; as good as others, as a price",
      "竞争的；好胜的；有竞争力的",
      "Getting into a good university is very {competitive}.|considerable exact | She is very {competitive} and hates losing at cards.|acceptable mere | The shop sells phones at {competitive} prices.|powerful effective",
      "mere exact",
    ),
    word(
      "considerable",
      "large in size, amount or degree",
      "相当大的；可观的",
      "The project took a {considerable} amount of time.|keen attractive | The storm caused {considerable} damage to the farms.|competitive exact | She has {considerable} experience as a nurse.|mere exact",
      "keen attractive",
    ),
    word(
      "keen",
      "wanting to do something very much; very interested; sharp, as a sense",
      "热衷的；渴望的；敏锐的",
      "My brother is {keen} on football.|exact mere | The students were {keen} to start the experiment.|exact actual | Dogs have a {keen} sense of smell.|mere actual",
      "exact mere",
    ),
    word(
      "exact",
      "completely correct in every detail",
      "精确的；确切的",
      "What is the {exact} time of the meeting?|keen mere | Please tell me the {exact} words she used.|keen powerful | The two pictures look the same, but they are not {exact} copies.|keen competitive",
      "keen mere",
    ),
    word(
      "actual",
      "real, not imagined or guessed",
      "实际的；真实的",
      "The {actual} cost was much higher than we expected.|keen mere | The film is based on {actual} events.|keen competitive | She looks young, but her {actual} age is fifty.|keen powerful",
      "keen mere",
    ),
    word(
      "mere",
      "only; nothing more than",
      "仅仅的；只不过的",
      "The insect is a {mere} two millimetres long.|keen exact | She won the race by a {mere} second.|powerful attractive | The {mere} thought of spiders makes him shiver.|keen effective",
      "keen exact",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some take a set word: *keen on*, *effective at*, *considerable damage*, *competitive prices*, *a mere second*, *the exact time*.",
        "有些词有固定搭配：*keen on*、*effective at*、*considerable damage*、*competitive prices*、*a mere second*、*the exact time*。",
      ),
      meaning: t(
        "*Effective* works and *powerful* is strong; *considerable* is large but *mere* is only a little; *exact* is correct in detail and *actual* is real.",
        "*effective* 是有效，*powerful* 是强大；*considerable* 是相当大，*mere* 是仅仅；*exact* 是分毫不差，*actual* 是真实的。",
      ),
      spell: t(
        "*Acceptable* and *considerable* end in *-able*; *effective* has double f; *attractive* has double t; *keen* has double e.",
        "*acceptable* 和 *considerable* 以 *-able* 结尾；*effective* 有两个 f；*attractive* 有两个 t；*keen* 有两个 e。",
      ),
    },
    notes: `
      effective|exercise and stress;soap and germs;a quiet class|effective means working well; useless means not working at all|effective 是有效的；useless 是无用的|mere=mere means only, and *a mere way to keep the class quiet* isn't sense=mere 是仅仅的;keen=keen means eager, and a way can't be eager=keen 是热衷的;considerable=*a considerable way to reduce stress* isn't English=considerable 是相当大的;competitive=competitive is about trying to win, not about working well=competitive 是竞争的;actual=*actual at killing germs* is not said in English=actual 是实际的|an effective way · effective at|*effective* has double f: ih · FEK · tiv|*effective* 有两个 f
      powerful|a storm and trees;a president;a truck's engine|powerful means having great strength or control; weak means having little|powerful 是强大的；weak 是虚弱的|mere=mere means only, not strong enough to knock down trees=mere 是仅仅的;acceptable=acceptable means good enough, not strong or in control=acceptable 是可接受的;exact=*the most exact person* isn't about control of a country=exact 是精确的;keen=*a keen engine* isn't English=keen 是热衷的|a powerful storm · the most powerful|*powerful* has one l: *power* plus *-ful*|*powerful* 只有一个 l
      attractive|parks and buildings;a high salary;cakes in a window|attractive means pleasant to see or want; ugly means unpleasant to see|attractive 是有吸引力的；ugly 是丑陋的|considerable=*many considerable parks* isn't English=considerable 是相当大的;mere=*full of mere cakes* is not said in English=mere 是仅仅的;exact=*exact parks* doesn't work in English=exact 是精确的;actual=*makes the job very actual* isn't a phrase English uses=actual 是实际的;keen=*makes the job very keen* isn't English=keen 是热衷的;competitive=*competitive cakes* is not said in English=competitive 是竞争的|attractive parks · very attractive|*attractive* has double t: *attract* plus *-ive*|*attractive* 有两个 t
      acceptable|a phone in class;work that could be better;hitting people|acceptable means good enough to allow; wrong means not allowed|acceptable 是可接受的；wrong 是不对的|powerful=*powerful to use your phone* isn't English=powerful 是强大的;keen=keen means eager, and *it is keen to* is not said in English=keen 是热衷的;mere=*your work is mere* doesn't work in English=mere 是仅仅的;competitive=*never competitive* isn't about what is allowed=competitive 是竞争的|acceptable to · never acceptable|*acceptable* has double c and ends in *-able*|*acceptable* 两个 c，以 *-able* 结尾
      competitive|getting into a university;a girl who hates losing;the price of phones|competitive means people try to win, or a price is as good as others; easy means needing little effort|competitive 是竞争的；easy 是容易的|considerable=*very considerable* isn't about many people wanting the same place=considerable 是相当大的;mere=*very mere* isn't English=mere 是仅仅的;exact=*very exact* doesn't say many people want the same place=exact 是精确的;acceptable=acceptable means good enough, not hating to lose=acceptable 是可接受的;powerful=*powerful prices* is not said in English=powerful 是强大的;effective=*effective prices* doesn't work in English=effective 是有效的|very competitive · competitive prices|*competitive* comes from *compete*: kum · PET · ih · tiv|*competitive* 来自 *compete*
      considerable|time on a project;storm damage;a nurse's experience|considerable means large; slight means small|considerable 是相当大的；slight 是轻微的|keen=*a keen amount* isn't English=keen 是热衷的;competitive=*competitive damage* is not said in English=competitive 是竞争的;attractive=*an attractive amount of time* doesn't work in English=attractive 是有吸引力的;exact=*caused exact damage* or *exact experience* isn't a phrase English uses=exact 是精确的;mere=*mere experience as a nurse* doesn't fit=mere 是仅仅的|a considerable amount · considerable damage|*considerable*: *consider* plus *-able*|*considerable* 是 *consider* 加 *-able*
      keen|a brother and football;starting an experiment;a dog's nose|keen means eager or sharp; uninterested means not wanting to|keen 是热衷的、敏锐的；uninterested 是不感兴趣的|exact=*exact on football* or *exact to start* isn't English=exact 是精确的;mere=*mere on football* is not said in English=mere 是仅仅的;actual=*actual to start* or *an actual sense of smell* isn't what dogs have=actual 是实际的|keen on · keen to|*keen* has double e|*keen* 有两个 e
      exact|a meeting time;her words;copies of a picture|exact means correct in every detail; rough means not exact|exact 是精确的；rough 是粗略的|keen=keen means eager, not correct in detail=keen 是热衷的;mere=*the mere time of the meeting* isn't English=mere 是仅仅的;powerful=*powerful words she used* isn't asking for them word for word=powerful 是强大的;competitive=*competitive copies* is not said in English=competitive 是竞争的|the exact time · exact copies|*exact* has *x* said as gz: ig · ZAKT|*exact* 的 x 读 gz
      actual|a cost;a film based on events;a woman's age|actual means real; imagined means only in the mind|actual 是实际的；imagined 是想象的|keen=*the keen cost* isn't English=keen 是热衷的;mere=*the mere cost was much higher* doesn't fit=mere 是仅仅的;competitive=*competitive events* isn't what a film is based on=competitive 是竞争的;powerful=*her powerful age* is not said in English=powerful 是强大的|actual cost · actual events|*actual* has a c before the t: AK · choo · ul|*actual* 中 t 前有 c
      mere|an insect's length;winning a race;the thought of spiders|mere means only, nothing more; huge means very big|mere 是仅仅的；huge 是巨大的|keen=*a keen two millimetres* isn't English=keen 是热衷的;exact=*an exact two millimetres* isn't how a small size is stressed=exact 是精确的;powerful=*a powerful second* is not said in English=powerful 是强大的;attractive=*an attractive second* doesn't work in English=attractive 是有吸引力的;effective=*the effective thought of spiders* isn't a phrase English uses=effective 是有效的|a mere second · the mere thought|*mere* ends in e: MEER|*mere* 以 e 结尾
    `,
  },
});

const scope = vocabularyTopic({
  id: "exam-words-qualities-2",
  title: t("Exam Words: Qualities, 2", "考试词汇：性质（二）"),
  summary: t(
    "When, how often, how much and how clearly: immediate, frequent, additional, continuous, universal, unknown, unclear, unable, unlike, weird and rough.",
    "时间、频率、多少与清晰度：立即的、频繁的、额外的、连续的、普遍的、未知的、不清楚的、不能的、不像、奇怪的和粗糙的。",
  ),
  intro: t(
    "Some adjectives say when, how often and how sure. **Immediate** help comes now, **frequent** buses come often, **additional** costs come on top, and **continuous** noise never stops. A **universal** language is for everyone. An **unknown** author is not known, **unclear** instructions are hard to understand, and if you are **unable** to sleep, you can't. **Unlike** her brother, she is different. A **weird** noise is very strange, and a **rough** surface is not smooth.",
    "有些形容词说明时间、频率和确定程度。**immediate**（立即的）帮助马上到，**frequent**（频繁的）公交车来得勤，**additional**（额外的）费用是另加的，**continuous**（连续的）噪音从不停。**universal**（普遍的）语言属于所有人。**unknown**（未知的）作者无人知晓，**unclear**（不清楚的）说明难以理解，**unable**（不能的）入睡就是睡不着。**unlike**（不像）她哥哥，她与众不同。**weird**（奇怪的）声音很怪，**rough**（粗糙的）表面不光滑。",
  ),
  prerequisites: ["exam-words-qualities-1"],
  words: [
    word(
      "immediate",
      "happening now, without waiting; closest, as family",
      "立即的；最亲近的",
      "The injured man needs {immediate} help.|unclear weird | There was no {immediate} answer to my email.|unable rough | Only her {immediate} family came to the small wedding.|frequent unclear",
      "unclear weird",
    ),
    word(
      "frequent",
      "happening often",
      "频繁的；经常的",
      "There are {frequent} buses to the airport, every ten minutes.|immediate unknown | She is a {frequent} visitor to the library.|unable universal | Headaches are more {frequent} when you don't drink enough water.|unlike unable",
      "immediate unknown",
    ),
    word(
      "additional",
      "more than was there before or was planned; extra",
      "额外的；附加的",
      "The hotel charges an {additional} ten dollars for breakfast.|unknown weird | Students who finish early can try the {additional} questions on the back.|unclear unlike | For {additional} information, please visit our website.|rough unable",
      "unknown weird",
    ),
    word(
      "continuous",
      "going on without stopping",
      "连续不断的",
      "The machine makes a {continuous} noise all day.|unable unlike | We had three days of {continuous} rain.|immediate unable | Learning a language is a {continuous} process.|unlike unknown",
      "unable unlike",
    ),
    word(
      "universal",
      "for or by everyone or everything; found everywhere",
      "普遍的；全体的",
      "Music is a {universal} language.|rough unable | There is {universal} agreement that clean water matters.|unlike rough | Free school for all is a {universal} right in many countries.|rough unclear",
      "rough unable",
    ),
    word(
      "unknown",
      "not known",
      "未知的；不出名的",
      "The cause of the fire is still {unknown}.|unable unlike | The poem was written by an {unknown} author.|immediate unable | Much of the deep sea remains {unknown} to scientists.|unable frequent",
      "unable unlike",
    ),
    word(
      "unclear",
      "not easy to understand or see; not certain",
      "不清楚的；不确定的",
      "The instructions were {unclear}, so we made mistakes.|unable unlike | It is {unclear} why the dinosaurs died out.|unable frequent | The photo is {unclear} because the camera moved.|universal unable",
      "unable unlike",
    ),
    word(
      "unable",
      "not able to do something",
      "不能的；无法的",
      "I was {unable} to sleep because of the noise.|unclear unlike | Many birds are {unable} to fly in strong wind.|unknown universal | He was {unable} to answer the last question.|unclear frequent",
      "unclear unlike",
    ),
    word(
      "unlike",
      "different from; not usual for",
      "不像；与……不同",
      "{Unlike} her brother, she loves maths.|unable unclear | Whales are mammals, {unlike} sharks.|unable unknown | It's {unlike} him to be late; he's always on time.|unknown unable",
      "unable unclear",
    ),
    word(
      "weird",
      "very strange",
      "奇怪的；怪异的",
      "I heard a {weird} noise in the kitchen last night.|unable universal | It's {weird} that the shop is closed on a Monday.|unable frequent | Some deep-sea fish look really {weird}.|unable continuous",
      "unable universal",
    ),
    word(
      "rough",
      "not smooth; not exact; with big waves, as the sea",
      "粗糙的；粗略的；波涛汹涌的",
      "The bark of the tree feels {rough} under your hand.|unable unlike | Give me a {rough} idea of the cost.|frequent unable | The sea was {rough}, so the boat stayed in the harbour.|unable unclear",
      "unable unlike",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Unable* is followed by *to* and a verb, and *unlike* by a noun; *immediate* help comes now, and *frequent* buses come often.",
        "*unable* 后接 *to* 加动词，*unlike* 后接名词；*immediate* 帮助马上到，*frequent* 公交车来得勤。",
      ),
      meaning: t(
        "*Unknown* is not known, but *unclear* is hard to understand; *continuous* never stops, but *frequent* happens often; *universal* is for everyone.",
        "*unknown* 是没人知道，*unclear* 是难以理解；*continuous* 从不停止，*frequent* 是经常发生；*universal* 属于所有人。",
      ),
      spell: t(
        "*Weird* has *ei*, not *ie*; *rough* ends in *-ough* said as uff; *immediate* has double m; *continuous* ends in *-uous*.",
        "*weird* 是 *ei* 不是 *ie*；*rough* 以 *-ough* 结尾，读 uff；*immediate* 两个 m；*continuous* 以 *-uous* 结尾。",
      ),
    },
    notes: `
      immediate|an injured man;an email;a small wedding|immediate means happening now or closest; delayed means coming later|immediate 是立即的；delayed 是延迟的|unclear=unclear means hard to understand, not help that comes now=unclear 是不清楚的;weird=weird means strange, but the man needs help now=weird 是奇怪的;unable=*an unable answer* isn't English=unable 是不能的;rough=*no rough answer* isn't about how soon it came=rough 是粗略的;frequent=*her frequent family* is not said in English=frequent 是频繁的|immediate help · immediate family|*immediate* has double m: ih · MEE · dee · ut|*immediate* 有两个 m
      frequent|buses to the airport;a library visitor;headaches and water|frequent means happening often; rare means happening seldom|frequent 是频繁的；rare 是罕见的|immediate=*immediate buses every ten minutes* isn't English=immediate 是立即的;unknown=unknown buses would not come every ten minutes=unknown 是未知的;unable=*an unable visitor* is not said in English=unable 是不能的;universal=*a universal visitor* doesn't work in English=universal 是普遍的;unlike=*more unlike* isn't about how often=unlike 是不像|frequent buses · a frequent visitor|*frequent* has *qu*: FREE · kwunt|*frequent* 中有 *qu*
      additional|breakfast at a hotel;questions on the back;information on a website|additional means extra, on top of what there is; basic means the part that comes first|additional 是额外的；basic 是基本的|unknown=*an unknown ten dollars* isn't a charge on top=unknown 是未知的;weird=*a weird ten dollars* isn't English=weird 是奇怪的;unclear=unclear questions are hard to understand, not extra ones for early finishers=unclear 是不清楚的;unlike=*the unlike questions* is not said in English=unlike 是不像;rough=*for rough information, visit our website* isn't the set phrase=rough 是粗略的;unable=*for unable information* doesn't work in English=unable 是不能的|an additional charge · for additional information|*additional*: *addition* plus *-al*, with double d|*additional* 有两个 d：*addition* 加 *-al*
      continuous|a noisy machine;three days of rain;learning a language|continuous means without stopping; occasional means only sometimes|continuous 是连续的；occasional 是偶尔的|unable=*an unable noise* isn't English=unable 是不能的;unlike=*an unlike noise* is not said in English=unlike 是不像;immediate=*days of immediate rain* doesn't work in English=immediate 是立即的;unknown=*an unknown process* isn't about never stopping=unknown 是未知的|continuous noise · a continuous process|*continuous* ends in *-uous*|*continuous* 以 *-uous* 结尾
      universal|music;clean water;free school|universal means for everyone or everywhere; local means for one place|universal 是普遍的；local 是当地的|rough=*a rough language* isn't about everyone understanding it=rough 是粗糙的;unable=*an unable language* isn't English=unable 是不能的;unlike=*unlike agreement* is not said in English=unlike 是不像;unclear=*an unclear right* isn't a right for all=unclear 是不清楚的|universal language · universal agreement|*universal* comes from *universe*|*universal* 来自 *universe*
      unknown|the cause of a fire;a poem's author;the deep sea|unknown means not known; famous means known by many people|unknown 是未知的；famous 是著名的|unable=*still unable* needs *to* and a verb=unable 是不能的;unlike=*still unlike* needs a noun after it=unlike 是不像;immediate=*an immediate author* isn't English=immediate 是立即的;frequent=*remains frequent to scientists* is not said in English=frequent 是频繁的|still unknown · an unknown author|*unknown*: *un-* plus *known*, with a silent k|*unknown* 中的 k 不发音
      unclear|instructions;why dinosaurs died;a photo|unclear means hard to understand or see; clear means easy to understand|unclear 是不清楚的；clear 是清楚的|unable=*the instructions were unable* isn't English=unable 是不能的;unlike=*the instructions were unlike* needs a noun after it=unlike 是不像;frequent=*it is frequent why* is not said in English=frequent 是频繁的;universal=*the photo is universal* isn't about the camera moving=universal 是普遍的|it is unclear why · unclear instructions|*unclear* is *un-* plus *clear*|*unclear* 是 *un-* 加 *clear*
      unable|noise and sleep;birds in wind;a last question|unable means not able; able means having the power to do it|unable 是不能的；able 是能够的|unclear=*unclear to sleep* isn't English=unclear 是不清楚的;unlike=*unlike to sleep* is not said in English=unlike 是不像;unknown=*unknown to fly* doesn't work in English=unknown 是未知的;universal=*universal to fly* isn't a phrase English uses=universal 是普遍的;frequent=*frequent to answer* isn't English=frequent 是频繁的|unable to · was unable to|*unable* is *un-* plus *able*|*unable* 是 *un-* 加 *able*
      unlike|a girl and her brother;whales and sharks;someone always on time|unlike means different from; like means similar to|unlike 是不像；like 是像|unable=*unable her brother* isn't English=unable 是不能的;unclear=*unclear her brother* is not said in English=unclear 是不清楚的;unknown=*unknown sharks* doesn't compare whales with sharks=unknown 是未知的|unlike her brother · it's unlike him|*unlike* is *un-* plus *like*|*unlike* 是 *un-* 加 *like*
      weird|a noise in the kitchen;a shop closed on Monday;deep-sea fish|weird means very strange; normal means as usual|weird 是奇怪的；normal 是正常的|unable=*an unable noise* or *look really unable* isn't English=unable 是不能的;universal=*a universal noise in the kitchen* is not said in English=universal 是普遍的;frequent=*it's frequent that the shop is closed* isn't about strangeness=frequent 是频繁的;continuous=*look really continuous* doesn't work in English=continuous 是连续的|a weird noise · look weird|*weird* has *ei*, breaking the i before e rule|*weird* 是 *ei*，不守 i 在 e 前的规则
      rough|tree bark;the cost;the sea|rough means not smooth, not exact, or with big waves; smooth means even and flat|rough 是粗糙的、粗略的；smooth 是光滑的|unable=*feels unable* or *the sea was unable* isn't English=unable 是不能的;unlike=*feels unlike* needs a noun after it=unlike 是不像;frequent=*a frequent idea of the cost* is not said in English=frequent 是频繁的;unclear=an unclear sea isn't why a boat stays in harbour=unclear 是不清楚的|a rough idea · rough sea|*rough* ends in *-ough*, said as uff|*rough* 以 *-ough* 结尾，读 uff
    `,
  },
});

/** topics are the exam word topics of qualities. */
export const topics: readonly TopicDef[] = [judging, scope].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [judging, scope].map((v) => v.batch);
