// C1 words of character: confidence, knowledge and skill, and the ways a person meets the world
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const confidence = vocabularyTopic({
  id: "c1-words-character-1",
  title: t("Character, 1", "性格（一）"),
  summary: t(
    "Confidence and knowledge: headstrong, self-confident, self-conscious, self-worth and insecure; competent and inexperienced; knowledgeable, insightful and bookish.",
    "自信与学识：任性的、自信的、难为情的、自我价值和缺乏安全感的；能干的和缺乏经验的；知识渊博的、有洞察力的和爱读书的。",
  ),
  intro: t(
    "A **headstrong** person does what they want and won't listen. A **self-confident** person trusts their own abilities, while a **self-conscious** one worries about what others think. **Self-worth** is a feeling that you matter, and an **insecure** person lacks it. A **competent** worker does the job well, and an **inexperienced** one has not done it much. A **knowledgeable** guide knows a lot, an **insightful** comment shows deep understanding, and a **bookish** child loves reading.",
    "**headstrong**（任性的）人想做什么就做什么，不听劝。**self-confident**（自信的）人相信自己的能力，而 **self-conscious**（难为情的）人总担心别人怎么想。**self-worth**（自我价值感）是觉得自己重要的感觉，**insecure**（缺乏安全感的）人缺少这种感觉。**competent**（能干的）员工把工作做得好，**inexperienced**（缺乏经验的）员工做得还不多。**knowledgeable**（知识渊博的）导游懂得很多，**insightful**（有洞察力的）评论显示出深刻的理解，**bookish**（爱读书的）孩子喜欢阅读。",
  ),
  prerequisites: ["b2-words-personality-types"],
  words: [
    word(
      "headstrong",
      "doing what you want and refusing to listen to advice",
      "任性的；固执的",
      "She is {headstrong} and never listens to advice.|insecure bookish | The {headstrong} boy swam out even though the flag was red.|insecure self-conscious | Their {headstrong} daughter insisted on doing everything her own way.|insecure bookish",
      "stubborn headache",
    ),
    word(
      "self-confident self-confidence",
      "sure of your own abilities; the feeling of being sure of them",
      "自信的；自信",
      "She is {self-confident} enough to speak in front of the whole school.|insecure self-conscious | Winning the prize gave him more {self-confidence}.|insecurity inexperience | A {self-confident} speaker looks at the audience and smiles.|insecure self-conscious",
      "confident self-conscious",
    ),
    word(
      "self-conscious",
      "worried about how you look or what others think of you",
      "难为情的；不自然的",
      "He felt {self-conscious} about his new glasses and kept taking them off.|self-confident headstrong | Teenagers are often {self-conscious} about their looks.|self-confident knowledgeable | She gave a {self-conscious} laugh when everyone looked at her.|self-confident headstrong",
      "conscious self-confident",
    ),
    word(
      "self-worth",
      "the feeling that you are a good person who deserves respect",
      "自我价值感；自尊",
      "Kind words from her teacher raised her sense of {self-worth}.|insecurity inexperience | Bullying can damage a child's {self-worth}.|insecurity inexperience | Helping others gave him a feeling of {self-worth}.|insecurity inexperience",
      "self-esteem worth",
    ),
    word(
      "insecure insecurity",
      "not confident about yourself; the feeling of not being confident",
      "缺乏安全感的；不安全感",
      "She feels {insecure} about her English and rarely speaks.|self-confident headstrong | {Insecure} people sometimes boast to hide their fears.|Self-confident Competent | His {insecurity} made him jealous of his friends.|self-confidence self-worth",
      "unsafe secure",
    ),
    word(
      "competent",
      "able to do something well enough",
      "有能力的；能胜任的",
      "She is a {competent} driver who has never had an accident.|inexperienced untalented | You need to be {competent} in English to study abroad.|inexperienced insecure | He is {competent} at his job, but not brilliant.|inexperienced untalented",
      "competitive capable",
    ),
    word(
      "inexperienced inexperience",
      "having little practice or knowledge of something; a lack of practice",
      "缺乏经验的；缺乏经验",
      "The {inexperienced} driver stalled the car at the lights.|competent knowledgeable | The team is young and {inexperienced}, but they work hard.|competent knowledgeable | Everyone makes mistakes when they are {inexperienced}.|competent knowledgeable",
      "experienced unexperienced",
    ),
    word(
      "knowledgeable",
      "knowing a lot about something",
      "知识渊博的；有见识的",
      "Our guide was very {knowledgeable} about the history of the castle.|inexperienced insecure | Ask Grandpa: he's {knowledgeable} about birds.|inexperienced self-conscious | She is {knowledgeable} and can answer almost any question.|inexperienced insecure",
      "knowledge acknowledged",
    ),
    word(
      "insightful",
      "showing a deep and clear understanding",
      "有洞察力的；有深刻见解的",
      "Her {insightful} comments helped us understand the poem.|headstrong self-conscious | It was an {insightful} book about how children learn.|inexperienced insecure | The teacher asked an {insightful} question that made us think.|inexperienced insecure",
      "insight inside",
    ),
    word(
      "bookish",
      "liking to read and study more than to do active things",
      "爱读书的；书生气的",
      "The {bookish} girl spent every break in the library.|headstrong competent | He was a quiet, {bookish} child who loved reading.|headstrong self-confident | His glasses gave him a {bookish} look.|headstrong competent",
      "booked studious",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Headstrong* won't listen; *self-confident* trusts itself, *self-conscious* worries about others, and *insecure* lacks *self-worth*.",
        "*headstrong* 不听劝；*self-confident* 相信自己，*self-conscious* 在意别人的看法，*insecure* 缺少 *self-worth*。",
      ),
      meaning: t(
        "*Competent* does it well enough, *inexperienced* hasn't done it much; *knowledgeable* knows a lot, *insightful* understands deeply, and *bookish* loves books.",
        "*competent* 做得够好，*inexperienced* 做得还少；*knowledgeable* 懂得多，*insightful* 理解深刻，*bookish* 爱读书。",
      ),
      spell: t(
        "*Self-confident*, *self-conscious* and *self-worth* keep the hyphen; *knowledgeable* keeps the e of *knowledge*.",
        "*self-confident*、*self-conscious* 和 *self-worth* 都有连字符；*knowledgeable* 保留了 *knowledge* 的 e。",
      ),
    },
    notes: `
      headstrong|never listening to advice;swimming out under a red flag;doing everything her own way|headstrong won't listen; stubborn won't change its mind|headstrong 是任性的；stubborn 是固执的|insecure=a person who never listens and insists on her own way isn't unsure of herself=insecure 是缺乏安全感的;bookish=loving books doesn't explain ignoring advice or doing things her own way=bookish 是爱读书的;self-conscious=a boy worried about others wouldn't ignore the red flag in front of everyone=self-conscious 是难为情的|headstrong and stubborn · a headstrong child|*head* + *strong*|*head* 加 *strong*
      self-confident|speaking in front of the school;more after a prize;smiling at the audience|self-confident trusts itself; self-conscious worries about others|self-confident 是自信的；self-conscious 是难为情的|insecure=an unsure person wouldn't speak to the whole school or smile at the audience=insecure 是缺乏安全感的;self-conscious=worrying about others doesn't help you speak to a crowd=self-conscious 是难为情的;insecurity=winning a prize doesn't make you less sure of yourself=insecurity 是不安全感;inexperience=a prize doesn't give you a lack of practice=inexperience 是缺乏经验|self-confident enough · full of self-confidence|*self-* + *confident*|*self-* 加 *confident*
      self-conscious|new glasses taken off;teenagers and looks;a laugh when everyone looks|self-conscious worries about others; conscious is awake or aware|self-conscious 是难为情的；conscious 是有意识的|self-confident=someone sure of himself wouldn't keep taking his glasses off or laugh nervously=self-confident 是自信的;headstrong=refusing advice has nothing to do with glasses or a nervous laugh=headstrong 是任性的;knowledgeable=knowing a lot isn't how teenagers feel about their looks=knowledgeable 是知识渊博的|feel self-conscious · self-conscious about|*self-* + *conscious*|*self-* 加 *conscious*
      self-worth|kind words from a teacher;damaged by bullying;helping others|self-worth is feeling you matter; self-esteem is how much you like yourself|self-worth 是自我价值感；self-esteem 是自尊|insecurity=kind words and helping others don't raise your fears, and bullying doesn't damage them=insecurity 是不安全感;inexperience=a teacher's kind words don't raise a lack of practice=inexperience 是缺乏经验|a sense of self-worth · low self-worth|*self-* + *worth*|*self-* 加 *worth*
      insecure|rarely speaking English;boasting to hide fears;jealous of friends|insecure lacks confidence; unsafe is in danger|insecure 是缺乏安全感的；unsafe 是不安全的|self-confident/Self-confident=sure people speak up and have no fears to hide=self-confident 是自信的;headstrong=a headstrong person speaks up whatever others think=headstrong 是任性的;Competent=being good at something isn't why people boast to hide fears=competent 是能干的;self-confidence=being sure of yourself doesn't make you jealous=self-confidence 是自信;self-worth=feeling you matter doesn't make you jealous of friends=self-worth 是自我价值感|feel insecure · deep insecurity|*in-* + *secure*|*in-* 加 *secure*
      competent|a driver with no accidents;English for study abroad;at a job, not brilliant|competent is good enough; competitive wants to win|competent 是能胜任的；competitive 是好胜的|inexperienced=a driver with no accidents and a person you need for study abroad have practice=inexperienced 是缺乏经验的;untalented=*untalented at his job, but not brilliant* has no contrast=untalented 是没有天赋的;insecure=you don't need to be unsure of English to study abroad=insecure 是缺乏安全感的|a competent driver · competent in English|*compete* gives *competitive*, not *competent*|*competent* 与 *competitive* 不同
      inexperienced|stalling at the lights;a young team;everyone makes mistakes|inexperienced lacks practice; experienced has a lot|inexperienced 是缺乏经验的；experienced 是有经验的|competent=a competent driver doesn't stall, and being able doesn't explain mistakes=competent 是能干的;knowledgeable=*young and knowledgeable, but they work hard* has the wrong contrast=knowledgeable 是知识渊博的|an inexperienced driver · young and inexperienced|*in-* + *experienced*, not *un-*|用 *in-*，不是 *un-*
      knowledgeable|a castle's history;birds;answering any question|knowledgeable knows a lot; acknowledged is accepted as true|knowledgeable 是知识渊博的；acknowledged 是公认的|inexperienced=a guide who knows the history isn't new to it=inexperienced 是缺乏经验的;insecure=answering almost any question isn't being unsure=insecure 是缺乏安全感的;self-conscious=you ask Grandpa because he knows, not because he worries=self-conscious 是难为情的|knowledgeable about · very knowledgeable|*knowledge* + *-able*, keep the e|*knowledge* 加 *-able*，保留 e
      insightful|comments on a poem;a book on how children learn;a question that made us think|insightful understands deeply; insight is the noun|insightful 是有洞察力的；insight 是名词|headstrong=comments that help us understand don't refuse advice=headstrong 是任性的;self-conscious=helpful comments aren't worried about others=self-conscious 是难为情的;inexperienced=*an inexperienced book* or question isn't one that makes us think=inexperienced 是缺乏经验的;insecure=a book or a question can't be unsure of itself=insecure 是缺乏安全感的|an insightful comment · deeply insightful|*insight* + *-ful*|*insight* 加 *-ful*
      bookish|every break in the library;a quiet child who loved reading;glasses|bookish loves books; studious works hard at study|bookish 是爱读书的；studious 是好学的|headstrong=a girl in the library and a quiet child aren't refusing advice=headstrong 是任性的;competent=*a competent look* isn't what glasses give, and it doesn't explain the library=competent 是能干的;self-confident=a quiet child who loves reading isn't described by sure of himself=self-confident 是自信的|a bookish child · a bookish look|*book* + *-ish*|*book* 加 *-ish*
    `,
  },
});

const ways = vocabularyTopic({
  id: "c1-words-character-2",
  title: t("Character, 2", "性格（二）"),
  summary: t(
    "How people meet the world: worldly, unworldly and unconventional; skillful and untalented; level-headed, strong-willed, even-tempered, good-natured and big-hearted.",
    "人们怎样面对世界：老于世故的、不谙世事的和不落俗套的；技术娴熟的和没有天赋的；头脑冷静的、意志坚强的、性情平和的、和善的和慷慨的。",
  ),
  intro: t(
    "A **worldly** person has seen a lot of life, and an **unworldly** one knows little of it. An **unconventional** idea is different from the usual way. A **skillful** player is very good, and an **untalented** one has no natural gift. A **level-headed** person stays calm and sensible, and a **strong-willed** one won't give up. An **even-tempered** person rarely gets angry, a **good-natured** one is friendly, and a **big-hearted** one is generous and kind.",
    "**worldly**（老于世故的）人见多识广，**unworldly**（不谙世事的）人对世事知道得很少。**unconventional**（不落俗套的）想法与通常的做法不同。**skillful**（技术娴熟的）运动员很出色，**untalented**（没有天赋的）人缺少天生的才能。**level-headed**（头脑冷静的）人保持冷静和理智，**strong-willed**（意志坚强的）人不肯放弃。**even-tempered**（性情平和的）人很少生气，**good-natured**（和善的）人友好，**big-hearted**（慷慨的）人大方又善良。",
  ),
  prerequisites: ["c1-words-character-1"],
  words: [
    word(
      "worldly",
      "having a lot of experience of life and people",
      "老于世故的；见多识广的",
      "After years of travel, she is {worldly} and hard to surprise.|unworldly naive | He gave the {worldly} advice of someone who had seen a lot of life.|unworldly naive | Her {worldly} friends knew all the best restaurants in Paris.|unworldly naive",
      "worldwide unworldly",
    ),
    word(
      "unworldly",
      "knowing little about life, money or people; not interested in them",
      "不谙世事的；超脱尘世的",
      "The {unworldly} professor didn't know how to buy a train ticket.|worldly level-headed | She was young and {unworldly} and trusted everyone.|worldly level-headed | The monks lead {unworldly} lives, far from money and fashion.|worldly glamorous",
      "otherworldly worldly",
    ),
    word(
      "unconventional",
      "different from the usual way of doing things",
      "不落俗套的；非常规的",
      "She has {unconventional} ideas: she teaches math through dance.|level-headed good-natured | Their wedding was {unconventional}: it took place on a mountain.|level-headed even-tempered | He took an {unconventional} path and became a chef after studying law.|even-tempered untalented",
      "conventional unusual",
    ),
    word(
      "skillful skillfully skilful",
      "very good at doing something",
      "技术娴熟的；熟练的",
      "A {skillful} player can score from anywhere.|untalented unworldly | The surgeon's {skillful} hands saved the boy's life.|untalented unworldly | It takes a {skillful} cook to make perfect bread.|untalented big-hearted",
      "skilled skill",
    ),
    word(
      "untalented",
      "having no natural ability",
      "没有天赋的；无才能的",
      "He was {untalented} at singing, but he loved it anyway.|skillful worldly | No one is {untalented}: everyone is good at something.|skillful big-hearted | The {untalented} actor forgot his lines and couldn't act.|skillful level-headed",
      "talented unskilled",
    ),
    word(
      "level-headed",
      "calm and sensible, especially in difficult times",
      "头脑冷静的；明智的",
      "Stay {level-headed} in an emergency and call for help.|headstrong unworldly | She is {level-headed} and makes calm, sensible choices.|headstrong unconventional | We need a {level-headed} leader in a crisis.|headstrong untalented",
      "even-tempered headstrong",
    ),
    word(
      "strong-willed",
      "determined to do what you want and not easily stopped",
      "意志坚强的；倔强的",
      "The {strong-willed} girl refused to give up until she could swim.|even-tempered unworldly | He is {strong-willed}: once he decides, nothing changes his mind.|good-natured unworldly | Toddlers can be very {strong-willed} at bedtime.|level-headed even-tempered",
      "willing strong",
    ),
    word(
      "even-tempered",
      "calm and not easily made angry",
      "性情平和的",
      "She is {even-tempered} and almost never gets angry.|strong-willed unconventional | Our dog is {even-tempered} and gentle with children.|strong-willed untalented | The {even-tempered} nurse stayed calm with every patient.|strong-willed untalented",
      "bad-tempered level-headed",
    ),
    word(
      "good-natured",
      "friendly and kind, not easily upset",
      "和善的；脾气好的",
      "He took the joke in a {good-natured} way and laughed too.|strong-willed unworldly | The {good-natured} giant helped the villagers.|untalented unworldly | It was a {good-natured} match, with lots of smiles and handshakes.|strong-willed unconventional",
      "natural good-looking",
    ),
    word(
      "big-hearted",
      "very kind and generous",
      "慷慨的；宽厚的",
      "The {big-hearted} farmer gave food to every hungry family.|untalented unworldly | She is {big-hearted} and always helps people in trouble.|untalented strong-willed | Thanks to {big-hearted} neighbors, the family had a new home.|untalented unconventional",
      "big-headed kind-hearted",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Worldly* has seen a lot of life, *unworldly* hasn't, and *unconventional* does things differently; *skillful* is very good and *untalented* has no gift.",
        "*worldly* 见多识广，*unworldly* 不谙世事，*unconventional* 做事与众不同；*skillful* 很出色，*untalented* 没有天赋。",
      ),
      meaning: t(
        "*Level-headed* stays sensible, *strong-willed* won't give up, *even-tempered* rarely gets angry, *good-natured* is friendly, and *big-hearted* is generous.",
        "*level-headed* 保持理智，*strong-willed* 不肯放弃，*even-tempered* 很少生气，*good-natured* 友好，*big-hearted* 慷慨。",
      ),
      spell: t(
        "*Skillful* is *skilful* in British English; *level-headed*, *strong-willed*, *even-tempered*, *good-natured* and *big-hearted* keep the hyphen.",
        "*skillful* 英式拼作 *skilful*；*level-headed*、*strong-willed*、*even-tempered*、*good-natured* 和 *big-hearted* 都有连字符。",
      ),
    },
    notes: `
      worldly|years of travel;advice from a lot of life;the best restaurants in Paris|worldly knows life; worldwide is everywhere|worldly 是老于世故的；worldwide 是全世界的|unworldly=someone who knows little of life is easy to surprise, not full of experience=unworldly 是不谙世事的;naive=years of travel make you less, not more, easily fooled=naive 是天真的|worldly wisdom · worldly and experienced|*world* + *-ly*|*world* 加 *-ly*
      unworldly|a professor and a train ticket;trusting everyone;monks far from money|unworldly knows little of life; otherworldly seems to belong to another world|unworldly 是不谙世事的；otherworldly 是超凡脱俗的|worldly=someone who knows life can buy a ticket and doesn't trust everyone=worldly 是老于世故的;level-headed=a sensible person would manage a train ticket and wouldn't trust everyone=level-headed 是头脑冷静的;glamorous=monks far from money and fashion don't live in glamour=glamorous 是光彩照人的|young and unworldly · an unworldly life|*un-* + *worldly*|*un-* 加 *worldly*
      unconventional|math through dance;a wedding on a mountain;a chef after law|unconventional is unusual in method; conventional is the usual way|unconventional 是非常规的；conventional 是传统的|level-headed=teaching math through dance isn't about staying calm and sensible=level-headed 是头脑冷静的;good-natured=*good-natured ideas* isn't what makes math through dance unusual=good-natured 是和善的;even-tempered=a wedding or a path can't be slow to anger=even-tempered 是性情平和的;untalented=a path can't have no natural ability=untalented 是没有天赋的|unconventional ideas · an unconventional path|*un-* + *conventional*|*un-* 加 *conventional*
      skillful|scoring from anywhere;a surgeon's hands;perfect bread|skillful is very good at it; skilled has training|skillful 是技术娴熟的；skilled 是受过训练的|untalented=a player who scores from anywhere and hands that saved a life have great ability=untalented 是没有天赋的;unworldly=knowing little of life doesn't help you score or operate=unworldly 是不谙世事的;big-hearted=kindness doesn't make perfect bread=big-hearted 是慷慨的|a skillful player · skillfully made|British *skilful*|英式拼作 *skilful*
      untalented|singing he loved anyway;everyone is good at something;an actor who couldn't act|untalented has no natural gift; unskilled has no training|untalented 是没有天赋的；unskilled 是没有技术的|skillful=*skillful at singing, but he loved it anyway* has no contrast=skillful 是技术娴熟的;worldly=knowing life isn't about singing=worldly 是老于世故的;big-hearted=*no one is big-hearted* contradicts everyone being good at something=big-hearted 是慷慨的;level-headed=a calm actor wouldn't forget his lines=level-headed 是头脑冷静的|untalented at · not untalented|*un-* + *talented*|*un-* 加 *talented*
      level-headed|an emergency;calm, sensible choices;a leader in a crisis|level-headed stays sensible; headstrong refuses advice|level-headed 是头脑冷静的；headstrong 是任性的|headstrong=refusing advice isn't calm and sensible in an emergency or a crisis=headstrong 是任性的;unworldly=knowing little of life doesn't make you calm in an emergency=unworldly 是不谙世事的;unconventional=being unusual isn't the same as making calm choices=unconventional 是非常规的;untalented=a leader in a crisis needs calm, not no talent=untalented 是没有天赋的|stay level-headed · a level-headed leader|*level* + *headed*|*level* 加 *headed*
      strong-willed|refusing to give up swimming;nothing changes his mind;toddlers at bedtime|strong-willed won't be stopped; willing is ready to do something|strong-willed 是意志坚强的；willing 是愿意的|even-tempered=calm and slow to anger doesn't explain refusing to give up or bedtime fights=even-tempered 是性情平和的;unworldly=knowing little of life isn't refusing to give up=unworldly 是不谙世事的;good-natured=friendliness isn't why nothing changes his mind=good-natured 是和善的;level-headed=toddlers fighting bedtime aren't calm and sensible=level-headed 是头脑冷静的|strong-willed and determined · a strong-willed child|*strong* + *willed*|*strong* 加 *willed*
      even-tempered|almost never angry;a gentle dog;a calm nurse|even-tempered rarely gets angry; bad-tempered often does|even-tempered 是性情平和的；bad-tempered 是脾气坏的|strong-willed=refusing to give up isn't the same as never getting angry=strong-willed 是意志坚强的;unconventional=being unusual doesn't explain never getting angry=unconventional 是非常规的;untalented=a dog or a nurse with no talent isn't gentle or calm=untalented 是没有天赋的|even-tempered and gentle · an even-tempered dog|*even* + *tempered*|*even* 加 *tempered*
      good-natured|taking a joke and laughing;a giant who helped;smiles and handshakes|good-natured is friendly; natural is from nature|good-natured 是和善的；natural 是自然的|strong-willed=laughing at a joke and smiling at a match aren't about being determined=strong-willed 是意志坚强的;unworldly=a giant helping villagers isn't about knowing little of life=unworldly 是不谙世事的;untalented=having no talent doesn't make a giant helpful=untalented 是没有天赋的;unconventional=smiles and handshakes are the usual way, not unusual=unconventional 是非常规的|good-natured fun · a good-natured smile|*good* + *natured*|*good* 加 *natured*
      big-hearted|food for every hungry family;helping people in trouble;neighbors giving a new home|big-hearted is generous; big-headed is proud|big-hearted 是慷慨的；big-headed 是自负的|untalented=giving food and a home is kindness, not a lack of talent=untalented 是没有天赋的;unworldly=knowing little of life doesn't mean giving food to the hungry=unworldly 是不谙世事的;strong-willed=helping people in trouble is kindness, not determination=strong-willed 是意志坚强的;unconventional=helping neighbors is kind, not unusual=unconventional 是非常规的|big-hearted neighbors · a big-hearted gift|*big* + *hearted*, not *big-headed*|*big* 加 *hearted*，不是 *big-headed*
    `,
  },
});

/** topics are the word topics of character. */
export const topics: readonly TopicDef[] = [confidence, ways].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [confidence, ways].map((v) => v.batch);
