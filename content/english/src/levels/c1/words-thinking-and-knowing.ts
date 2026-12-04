// C1 words of thinking and knowing: thinkers and their views, moments of understanding, and the verbs of thought
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const thinkers = vocabularyTopic({
  id: "c1-words-thinking-and-knowing-1",
  title: t("Thinking and Knowing, 1", "思考与知晓（一）"),
  summary: t(
    "Thinkers and views: theorist, thinker, worldview, point of view, realization, revelation and intent; philosophical, speculative and reflective.",
    "思想者与观点：理论家、思想家、世界观、观点、领悟、揭示和意图；哲学的、推测的和沉思的。",
  ),
  intro: t(
    "A **thinker** thinks deeply, and a **theorist** builds theories. Your **worldview** is your whole way of seeing life, and your **point of view** is how you see one thing. A **realization** is the moment you understand, and a **revelation** is a surprising thing made known. Your **intent** is what you mean to do. A **philosophical** question asks about life itself, a **speculative** idea is a guess, and a **reflective** mood is quiet and thoughtful.",
    "**thinker**（思想家）深入思考，**theorist**（理论家）建立理论。**worldview**（世界观）是你看待人生的整体方式，**point of view**（观点）是你看待某件事的角度。**realization**（领悟）是你明白过来的那一刻，**revelation**（揭示）是被披露的惊人之事。**intent**（意图）是你打算做的事。**philosophical**（哲学的）问题追问人生本身，**speculative**（推测的）想法是一种猜测，**reflective**（沉思的）心情安静而深思。",
  ),
  prerequisites: ["c1-words-weighing-ideas-2", "b2-words-belief"],
  words: [
    word(
      "theorist theorists",
      "a person who develops ideas and theories about a subject",
      "理论家",
      "A music {theorist} studies how melodies and chords work.|revelation worldview | The {theorists} said the machine should work, but the engineers found it did not.|revelations realizations | She is a {theorist} rather than a practical teacher.|revelation intent",
      "revelation worldview",
      "thinker",
    ),
    word(
      "thinker thinkers",
      "a person who thinks deeply, especially one famous for their ideas",
      "思想家；思考者",
      "Confucius was one of the great {thinkers} of ancient China.|revelations worldviews | She is a quick {thinker} and always has an answer.|revelation realization | Good puzzles turn children into careful {thinkers}.|revelations worldviews",
      "revelation worldview",
    ),
    word(
      "worldview worldviews",
      "a person's whole way of understanding life and the world",
      "世界观",
      "Living abroad for a year changed his {worldview}.|thinker theorist | Growing up on a farm shaped her {worldview}.|theorist revelation | Two people with different {worldviews} may read the same news in different ways.|theorists revelations",
      "thinker theorist",
      "point~of~view",
    ),
    word(
      "point~of~view points~of~view",
      "a way of thinking about something; the position from which a story is told",
      "观点；视角",
      "Try to see the problem from your sister's {point of view}.|intent revelation | The story is told from the dog's {point of view}.|revelation thinker | From a scientific {point of view}, the idea makes no sense.|revelation intent",
      "intent revelation",
    ),
    word(
      "realization realizations realisation",
      "the moment when you suddenly understand something; the act of making a plan or a dream real",
      "意识到；领悟；实现",
      "The {realization} that she had left her bag on the bus came too late.|intent thinker | Opening the school was the {realization} of a lifelong dream.|intent worldview | Slowly, the {realization} grew that we were lost.|thinker worldview",
      "intent thinker",
      "revelation",
    ),
    word(
      "revelation revelations",
      "a surprising fact that is made known; something or someone surprisingly good",
      "揭露；启示；令人惊喜的人或事",
      "The {revelation} that the old painting was real surprised everyone.|intent thinker | Her singing was a {revelation}: nobody knew she had such a voice.|worldview theorist | The old diary contained {revelations} about the family's past.|thinkers theorists",
      "intent thinker",
    ),
    word(
      "intent intents",
      "what you plan or mean to do (formal)",
      "意图；目的",
      "The letter's {intent} was to thank, not to complain.|worldview revelation | He broke the window by accident, with no {intent} to harm anyone.|realization worldview | Her {intent} was clear: she wanted to win.|thinker theorist",
      "worldview revelation",
    ),
    word(
      "philosophical",
      "relating to philosophy and the big questions of life; calm about something bad that cannot be changed",
      "哲学的；达观的",
      "She was {philosophical} about losing the match: there is always next year.|speculative worldview | Students read {philosophical} texts by thinkers such as Confucius and Plato.|speculative realization | Asking whether we have free will is a {philosophical} question.|revelation intent",
      "speculative worldview",
    ),
    word(
      "speculative",
      "based on guessing rather than on facts",
      "推测的；猜测的",
      "Without any evidence, the article was purely {speculative}.|reflective realization | Any talk of life on that planet is still {speculative}.|reflective intent | The film gives a {speculative} picture of what cities might look like in 2200.|reflective thinker",
      "reflective realization",
    ),
    word(
      "reflective",
      "thinking deeply and quietly; sending back light",
      "沉思的；反光的",
      "Cyclists wear {reflective} jackets so that drivers can see them at night.|speculative philosophical | After the long trip, she was in a quiet, {reflective} mood.|speculative worldview | Keeping a {reflective} diary helps you learn from your mistakes.|speculative intent",
      "speculative philosophical",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *thinker* thinks deeply, a *theorist* builds theories; a *worldview* is how you see all of life, a *point of view* how you see one thing; *intent* is what you mean to do.",
        "*thinker* 深入思考，*theorist* 构建理论；*worldview* 是你对整个人生的看法，*point of view* 是你对一件事的看法；*intent* 是你打算做的事。",
      ),
      meaning: t(
        "A *realization* happens in your own mind; a *revelation* is something surprising made known to others. *Philosophical* is about big questions, *speculative* is a guess, and *reflective* is thoughtful or sends back light.",
        "*realization* 是自己心里明白过来；*revelation* 是被披露给众人的惊人之事。*philosophical* 关乎重大问题，*speculative* 是猜测，*reflective* 是沉思的或反光的。",
      ),
      spell: t(
        "*Realization* is also spelled *realisation*; *worldview* is one word, but *point of view* is three; *philosophical* has ph twice.",
        "*realization* 也拼作 *realisation*；*worldview* 是一个词，*point of view* 是三个词；*philosophical* 有两个 ph。",
      ),
    },
    notes: `
      theorist|melodies and chords;a machine that did not work;a practical teacher|a theorist builds ideas and theories; a practitioner does the work in practice|theorist 是理论家；practitioner 是实践者|revelation/revelations=a revelation is a surprising fact made known, not a person who studies music=revelation 是揭示;worldview=a worldview is a way of seeing life, not a person=worldview 是世界观;realizations=realizations are moments of understanding, and they say nothing about machines=realization 是领悟;intent=an intent is a plan, not a kind of teacher=intent 是意图|a music theorist · a political theorist|*theorist* comes from *theory*: THEER · ist|*theorist* 来自 *theory*
      thinker|ancient China;a quick answer;children and puzzles|a thinker thinks deeply; a doer acts rather than thinks|thinker 是思想家；doer 是实干者|revelations/revelation=revelations are surprising facts, not great people of China=revelation 是揭示;worldviews=worldviews are ways of seeing life, not people who think=worldview 是世界观;realization=a realization is a moment of understanding, not someone who always has an answer=realization 是领悟|a great thinker · a quick thinker|*thinker* is *think* plus *-er*|*thinker* 是 *think* 加 *-er*
      worldview|a year abroad;growing up on a farm;reading the news|a worldview is your whole way of seeing life; an opinion is a view on one matter|worldview 是世界观；opinion 是看法|thinker=a thinker is a person, and *changed his thinker* isn't English=thinker 是思想家;theorist/theorists=a theorist is a person who builds theories, not a way of seeing=theorist 是理论家;revelation/revelations=a revelation is a surprising fact, and *shaped her revelation* isn't the meaning=revelation 是揭示|shape a worldview · a scientific worldview|*worldview* is one word: *world* plus *view*|*worldview* 是一个词
      point of view|a sister's view;a story told by a dog;science|a point of view is how you see something; a fact is true whatever your view|point of view 是观点、视角；fact 是事实|intent=an intent is a plan, and *from your sister's intent* isn't how we say her view=intent 是意图;revelation=a revelation is a surprising fact, not the eyes a story is told through=revelation 是揭示;thinker=*from the dog's thinker* isn't English=thinker 是思想家|from my point of view · point of view|*point of view* is three words, plural *points of view*|*point of view* 是三个词，复数 *points of view*
      realization|a bag left on a bus;a lifelong dream;being lost|a realization is the moment you understand; a mistake is something done wrong|realization 是领悟；mistake 是错误|intent=an intent is a plan, and *the intent that she had left her bag* isn't the meaning=intent 是意图;thinker=a thinker is a person, not a moment of understanding=thinker 是思想家;worldview=a worldview is a way of seeing life, not making a dream come true=worldview 是世界观|come to the realization · the realization of a dream|American *-ization*, British also *-isation*|美式 *-ization*，英式也作 *-isation*
      revelation|an old painting;a surprising voice;a family diary|a revelation is a surprising fact made known; a secret is kept hidden|revelation 是揭示；secret 是秘密|intent=an intent is a plan, not a surprising fact about a painting=intent 是意图;thinker=a thinker is a person, and *the thinker that the painting was real* isn't English=thinker 是思想家;worldview=a worldview is a way of seeing life, not a surprising voice=worldview 是世界观;theorist=a theorist builds theories, and the point is that her voice surprised everyone=theorist 是理论家;thinkers=thinkers are people, and a diary contains facts, not people=thinker 是思想家;theorists=theorists are people, not things written in a diary=theorist 是理论家|a revelation to · shocking revelations|*revelation* comes from *reveal*: rev · uh · LAY · shun|*revelation* 来自 *reveal*
      intent|a letter of thanks;a window broken by accident;wanting to win|intent is what you mean to do; result is what actually happens|intent 是意图；result 是结果|worldview=a worldview is a way of seeing life, not the purpose of one letter=worldview 是世界观;revelation=a revelation is a surprising fact, and *the letter's revelation was to thank* isn't English=revelation 是揭示;realization=*no realization to harm anyone* isn't English=realization 是领悟;thinker=a thinker is a person, and *her thinker was clear* isn't English=thinker 是思想家;theorist=a theorist is a person, not what she wanted=theorist 是理论家|with intent to · the intent of|*intent* is the noun of *intend*|*intent* 是 *intend* 的名词
      philosophical|losing a match calmly;Confucius and Plato;free will|philosophical means about the big questions of life, or calm about bad luck; practical means about doing|philosophical 是哲学的、达观的；practical 是实际的|speculative=speculative means based on guessing, and the texts and the calm are not guesses=speculative 是推测的;worldview=a worldview is a noun, and *she was worldview* isn't English=worldview 是世界观;realization=*realization texts* isn't English=realization 是领悟;revelation=*a revelation question* isn't English=revelation 是揭示;intent=*an intent question* isn't English=intent 是意图|philosophical question · be philosophical about|*philosophical* has ph twice: fil · uh · SOF · ih · kul|*philosophical* 有两个 ph
      speculative|an article without evidence;life on another planet;cities in 2200|speculative means based on guessing; factual means based on facts|speculative 是推测的；factual 是事实的|reflective=reflective means thoughtful or sending back light, not guessed=reflective 是沉思的;realization=a realization is a noun, and *purely realization* isn't English=realization 是领悟;intent=intent is a noun, and *is still intent* isn't the meaning=intent 是意图;thinker=*a thinker picture* isn't English=thinker 是思想家|purely speculative · speculative fiction|*speculative* is SPEK · yuh · luh · tiv|*speculative* 读 SPEK · yuh · luh · tiv
      reflective|jackets at night;a mood after a trip;a diary of mistakes|reflective means sending back light or thinking deeply; dull means not shining|reflective 是反光的、沉思的；dull 是暗淡的|speculative=speculative means guessed, and a jacket or diary is not a guess=speculative 是推测的;philosophical=*philosophical jackets* don't help drivers see=philosophical 是哲学的;worldview=*a reflective mood* needs an adjective, and worldview is a noun=worldview 是世界观;intent=*an intent diary* isn't English=intent 是意图|reflective jackets · in a reflective mood|*reflective* comes from *reflect*|*reflective* 来自 *reflect*
    `,
  },
});

const verbs = vocabularyTopic({
  id: "c1-words-thinking-and-knowing-2",
  title: t("Thinking and Knowing, 2", "思考与知晓（二）"),
  summary: t(
    "The verbs of thought: to contemplate, daydream, preoccupy, mystify, reckon, suffice, pertain and invoke; and knowingly.",
    "思考的动词：沉思、做白日梦、使全神贯注、使困惑、认为、足够、关于和援引；以及故意地。",
  ),
  intro: t(
    "The mind is always busy. To **contemplate** is to think long and carefully, and to **daydream** is to let your thoughts drift. A worry can **preoccupy** you, and a puzzle can **mystify** you. To **reckon** is to think or guess. When something will **suffice**, it is enough, and rules that **pertain** to you are about you. To **invoke** a rule is to call on it for support, and to do something **knowingly** is to do it on purpose.",
    "头脑总是很忙。**contemplate**（沉思）是长久而仔细地思考，**daydream**（做白日梦）是任思绪飘荡。担忧会 **preoccupy**（使全神贯注于）你，谜题会 **mystify**（使困惑）你。**reckon**（认为）是想或猜。某物 **suffice**（足够）就是够用，**pertain**（关于）你的规定与你有关。**invoke**（援引）规则是借它来支持自己，**knowingly**（故意地）做事是明知故犯。",
  ),
  prerequisites: ["c1-words-thinking-and-knowing-1"],
  words: [
    word(
      "contemplate contemplates contemplated contemplating",
      "to think about something carefully for a long time; to consider doing something",
      "沉思；仔细考虑；打算",
      "She sat by the lake, {contemplating} the view.|pertaining sufficing | He {contemplated} leaving the team but decided to stay.|sufficed pertained | The idea of a whole summer without friends was too sad to {contemplate}.|pertain suffice",
      "pertain suffice",
    ),
    word(
      "daydream daydreams daydreamed daydreaming",
      "to have pleasant thoughts that take your mind away from what you are doing",
      "做白日梦；空想",
      "Stop {daydreaming} and finish your homework.|pertaining sufficing | She often {daydreams} about being an astronaut.|pertains suffices | I {daydreamed} through the whole lesson and missed the instructions.|sufficed invoked",
      "pertain suffice",
    ),
    word(
      "preoccupy preoccupies preoccupied",
      "to fill someone's thoughts so that they think of little else",
      "使全神贯注；使忧心",
      "He was so {preoccupied} with his phone that he missed his stop.|invoked sufficed | Worries about the exam {preoccupied} her all week.|invoked pertained | The idea of building a robot {preoccupied} him for months.|sufficed pertained",
      "invoke suffice",
    ),
    word(
      "mystify mystifies mystified",
      "to confuse someone completely because they cannot understand or explain something",
      "使迷惑；使困惑",
      "The magician's trick {mystified} the whole audience.|pertained sufficed | His strange answer {mystified} the teacher.|invoked sufficed | It {mystifies} me why anyone would get up at four in the morning.|suffices pertains",
      "pertain suffice",
    ),
    word(
      "reckon reckons reckoned",
      "to think or believe something (informal); to calculate roughly",
      "认为；估计",
      "I {reckon} it will rain later.|suffice pertain | Experts {reckon} the old bridge is about 500 years old.|pertain suffice | What do you {reckon} we should do?|pertain invoke",
      "suffice pertain",
    ),
    word(
      "suffice suffices sufficed",
      "to be enough (formal)",
      "足够；满足需要",
      "A short note will {suffice}; you don't need to write a long letter.|pertain invoke | One example should {suffice} to show the idea.|pertain mystify | {Suffice} it to say, we never went camping there again.|pertain invoke",
      "pertain invoke",
    ),
    word(
      "pertain pertains pertaining",
      "to be connected with or about something, usually followed by *to*",
      "关于；与……有关",
      "These rules {pertain} to all students, not just the new ones.|reckon mystify | Please ask only questions {pertaining} to today's lesson.|daydreaming invoking | The old papers {pertain} to the history of the bridge.|suffice daydream",
      "reckon mystify",
    ),
    word(
      "invoke invokes invoked invoking",
      "to mention a law, a rule or an idea to support what you say or do; to call on for help",
      "援引；求助于；唤起",
      "She {invoked} the school rules to stop the argument.|mystified daydreamed | The speaker {invoked} the memory of the town's founders.|preoccupied sufficed | You can {invoke} your right to stay silent.|suffice mystify",
      "mystify daydream",
    ),
    word(
      "knowingly",
      "with full knowledge of what you are doing; in a way that shows you know a secret",
      "故意地；明知地；会意地",
      "He would never {knowingly} break the rules.|daydream reckon | She smiled {knowingly}, as if she already knew about the surprise.|sufficed pertained | The shop {knowingly} sold fake watches.|reckon suffice",
      "daydream reckon",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *contemplate* is to think long, to *daydream* is to drift, to *preoccupy* is to fill someone's mind, and to *mystify* is to puzzle. Things *pertain to* a subject, and one thing will *suffice*.",
        "*contemplate* 是沉思，*daydream* 是走神空想，*preoccupy* 是占据心思，*mystify* 是使困惑。某事 *pertain to* 某主题，一样东西就 *suffice*（足够）。",
      ),
      meaning: t(
        "To *reckon* is to think or guess, to *invoke* a rule is to call on it, and to act *knowingly* is to act on purpose, knowing what you do.",
        "*reckon* 是认为、估计，*invoke* 规则是援引它，*knowingly* 是明知故做。",
      ),
      spell: t(
        "*Mystify* and *preoccupy* change y to i before *-es* and *-ed*; *suffice* has double f; *daydream* is one word.",
        "*mystify* 和 *preoccupy* 加 *-es*、*-ed* 时 y 变 i；*suffice* 有两个 f；*daydream* 是一个词。",
      ),
    },
    notes: `
      contemplate|the view by a lake;leaving the team;a summer without friends|to contemplate is to think long and carefully; to glance is to look quickly|contemplate 是沉思；glance 是瞥一眼|pertaining/pertained/pertain=to pertain is to be about something, and a person doesn't pertain a view or a plan=pertain 是关于;sufficing/sufficed/suffice=to suffice is to be enough, and it takes no object such as a view or leaving=suffice 是足够|contemplate the future · contemplate doing|*contemplate* is KON · tum · playt|*contemplate* 读 KON · tum · playt
      daydream|homework not done;being an astronaut;a whole lesson|to daydream is to let your thoughts drift; to concentrate is to keep your mind on one thing|daydream 是做白日梦；concentrate 是集中注意|pertaining/pertains=to pertain is to be about something, and *stop pertaining* isn't English=pertain 是关于;sufficing/suffices/sufficed=to suffice is to be enough, and a person doesn't suffice through a lesson=suffice 是足够;invoked=to invoke is to call on a rule, and *invoked through the lesson* isn't English=invoke 是援引|daydream about · stop daydreaming|*daydream* is one word: *day* plus *dream*|*daydream* 是一个词
      preoccupy|a phone and a missed stop;worries before an exam;a robot to build|to preoccupy is to fill someone's thoughts; to distract is to pull attention away for a moment|preoccupy 是使全神贯注；distract 是分散注意|invoked=to invoke is to call on a rule, and *invoked with his phone* isn't English=invoke 是援引;sufficed=to suffice is to be enough, and it takes no person as object=suffice 是足够;pertained=to pertain needs *to*, and worries don't pertain a person=pertain 是关于|preoccupied with · preoccupy someone|*preoccupy* is *pre-* plus *occupy*, y to i in *preoccupied*|*preoccupy* 是 *pre-* 加 *occupy*，*preoccupied* 中 y 变 i
      mystify|a magician's trick;a strange answer;getting up at four|to mystify is to confuse completely; to explain is to make clear|mystify 是使困惑；explain 是解释|pertained/pertains=to pertain needs *to* and means to be about something, not to confuse someone=pertain 是关于;sufficed/suffices=to suffice is to be enough, and a trick doesn't suffice an audience=suffice 是足够;invoked=to invoke is to call on a rule, and an answer doesn't invoke a teacher=invoke 是援引|it mystifies me · completely mystified|*mystify* comes from *mystery*, y to i in *mystified*|*mystify* 来自 *mystery*
      reckon|rain later;the age of a bridge;what to do|to reckon is to think or guess; to know is to be sure|reckon 是认为、估计；know 是知道|suffice=to suffice is to be enough, and *I suffice it will rain* isn't English=suffice 是足够;pertain=to pertain is to be about something, and it can't take a whole opinion=pertain 是关于;invoke=to invoke is to call on a rule, and *what do you invoke we should do* isn't English=invoke 是援引|I reckon · reckon that|*reckon* has ck: REK · un|*reckon* 有 ck
      suffice|a short note;one example;never camping again|to suffice is to be enough; to lack is not to have enough|suffice 是足够；lack 是缺乏|pertain=to pertain is to be about something and needs *to*, so *a note will pertain* isn't complete=pertain 是关于;invoke=to invoke needs an object, so *a short note will invoke* isn't complete=invoke 是援引;mystify=to mystify is to confuse, but one example is meant to explain=mystify 是使困惑|suffice it to say · will suffice|*suffice* has double f: suh · FYCE|*suffice* 有两个 f
      pertain|rules for all students;questions on today's lesson;papers about a bridge|to pertain to is to be about or belong to; to apply to is to have an effect on|pertain 是关于、与……有关；apply 是适用|reckon=to reckon is to think, and *rules reckon to all students* isn't English=reckon 是认为;mystify=to mystify is to confuse, and it takes no *to*=mystify 是使困惑;daydreaming=*questions daydreaming to today's lesson* isn't English=daydream 是做白日梦;invoking=to invoke is to call on a rule, and it never takes *to* after it=invoke 是援引;suffice=to suffice is to be enough, and papers don't suffice to a history=suffice 是足够;daydream=papers can't daydream=daydream 是做白日梦|pertain to · pertaining to|*pertain* is per · TAYN, followed by *to*|*pertain* 后接 *to*
      invoke|school rules in an argument;the town's founders;the right to stay silent|to invoke is to call on a rule or an idea for support; to ignore is to pay no attention|invoke 是援引；ignore 是忽视|mystified/mystify=to mystify is to confuse, and you don't confuse rules to stop an argument=mystify 是使困惑;daydreamed=to daydream is to let thoughts drift, and it takes no object such as rules=daydream 是做白日梦;preoccupied=to preoccupy is to fill a person's mind, not a speech about founders=preoccupy 是使全神贯注;sufficed/suffice=to suffice is to be enough, and it takes no object such as a memory or a right=suffice 是足够|invoke a rule · invoke the right to|*invoke* is in · VOHK, from Latin *call*|*invoke* 源自拉丁语“召唤”
      knowingly|never breaking rules;a smile about a surprise;selling fake watches|knowingly means on purpose, knowing what you do; accidentally means by mistake|knowingly 是故意地；accidentally 是意外地|daydream=daydream is a verb, and *would never daydream break* isn't English=daydream 是做白日梦;reckon=reckon is a verb, and *the shop reckon sold* isn't English=reckon 是认为;sufficed=*smiled sufficed* isn't English=suffice 是足够;pertained=pertained is a past verb meaning was about, not a word for how she smiled=pertain 是关于;suffice=*the shop suffice sold* isn't English=suffice 是足够|knowingly break · smile knowingly|*knowingly* is *knowing* plus *-ly*, silent k|*knowingly* 的 k 不发音
    `,
  },
});

/** topics are the word topics of thinking and knowing. */
export const topics: readonly TopicDef[] = [thinkers, verbs].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [thinkers, verbs].map((v) => v.batch);
