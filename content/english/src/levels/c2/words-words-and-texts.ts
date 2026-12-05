// C2 words of words and texts: people and pieces of writing and talk, from a wordsmith to an ad-lib, and the terms of
// grammar and of learning languages (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const piecesOfText = vocabularyTopic({
  id: "c2-words-words-and-texts-1",
  title: t("Words and texts, 1", "词语与文本（一）"),
  summary: t(
    "Pieces of writing and talk: a wordsmith, a blurb, a snippet, a smattering, a facsimile, a colloquium, a primer, a quiz, a cue and an ad-lib.",
    "文字与言谈的片段：文字高手、简介、片段、一点点、复制品、学术研讨会、入门书、小测验、提示和即兴发挥。",
  ),
  intro: t(
    "A **wordsmith** is someone skilled with words. The short text on the back of a book that praises it is its **blurb**; a short piece of a text or a conversation is a **snippet**; and a little knowledge of something, such as a few words of a language, is a **smattering**. An exact copy of an old document is a **facsimile**. Scholars meet to discuss a subject at a **colloquium**; beginners learn from a **primer**, a simple first book; and a short test is a **quiz**. On stage, a **cue** is the signal to speak or act, and to **ad-lib** is to speak without having prepared.",
    "**wordsmith**（文字高手）是善于运用文字的人。书背面称赞这本书的短文是 **blurb**（简介）；一小段文字或对话是 **snippet**（片段）；对某事略知一二，比如会说几句某种语言，是 **smattering**（一点点）。古老文件的精确复制品是 **facsimile**（复制品）。学者们在 **colloquium**（学术研讨会）上讨论一个课题；初学者用 **primer**（入门书）学习；简短的测试是 **quiz**（小测验）。在舞台上，**cue**（提示）是开口或行动的信号，**ad-lib**（即兴发挥）是没有准备就说。",
  ),
  prerequisites: ["c1-words-texts-and-publishing-2"],
  words: [
    word(
      "wordsmith wordsmiths",
      "a person who is skilled at using words, especially a writer",
      "文字高手；善于写作的人",
      "A real {wordsmith}, she could make a shopping list sound like a poem.|primer colloquium | The company hired a {wordsmith} to write its slogans.|primer colloquium | Great {wordsmiths} choose every word with care.|primers colloquia",
      "primer colloquium",
    ),
    word(
      "blurb blurbs",
      "a short piece of writing that describes and praises a book or product",
      "（书籍等的）简介；推介短文",
      "The {blurb} on the back of the novel promised a thrilling adventure.|cue quiz | Writers often ask famous friends to write a {blurb} for their first book.|cue quiz | I never trust the {blurbs} on video game boxes.|cues quizzes",
      "cue quiz",
    ),
    word(
      "snippet snippets",
      "a small piece of information, talk or writing",
      "片段；零星的信息",
      "I heard only a {snippet} of their conversation as I walked past.|colloquium facsimile | The website shows a {snippet} of each article to help you choose.|colloquium facsimile | She collects {snippets} of old songs from her grandparents.|colloquia facsimiles",
      "colloquium facsimile",
    ),
    word(
      "smattering",
      "a small amount, especially a little knowledge of a language or subject",
      "略知一二；少量",
      "He has a {smattering} of Spanish, enough to order food.|facsimile blurb | Only a {smattering} of people came to the early show.|facsimile blurb | The textbook gives a {smattering} of history before the main chapters.|facsimile blurb",
      "facsimile blurb",
    ),
    word(
      "facsimile facsimiles",
      "an exact copy of a document, picture or object",
      "复制品；摹本",
      "The museum sells a {facsimile} of the ancient map.|snippet cue | Visitors see a {facsimile}, because the real letter is too fragile to show.|snippet cue | The library has {facsimiles} of famous handwritten books.|snippets cues",
      "snippet cue",
    ),
    word(
      "colloquium colloquia colloquiums",
      "a meeting at which experts discuss a subject, often at a university",
      "学术研讨会",
      "Professors from ten countries spoke at the {colloquium} on climate.|blurb smattering | The university holds a weekly {colloquium} where students present their research.|blurb smattering | She organized a {colloquium} on the history of medicine.|blurb smattering",
      "blurb smattering",
    ),
    word(
      "primer primers",
      "a simple book or text for beginners in a subject",
      "入门书；初级读本",
      "My grandfather learned to read from an old {primer} full of pictures.|ad-lib wordsmith | This short {primer} explains the basics of coding for children.|ad-lib wordsmith | Teachers wrote a {primer} on first aid for the summer camp.|ad-lib wordsmith",
      "ad-lib wordsmith",
    ),
    word(
      "quiz quizzes quizzed",
      "a short test of knowledge; to ask someone many questions",
      "小测验；盘问",
      "We have a spelling {quiz} every Friday.|blurb snippet | The teams answered questions on sport in the pub {quiz}.|blurb snippet | Her parents {quizzed} her about the new friends she had made.|blurbed snippeted",
      "blurb snippet",
    ),
    word(
      "cue cues cued",
      "a signal for someone to speak or act, especially in a play",
      "提示；暗示",
      "When the lights went down, that was the actor's {cue} to enter.|primer smattering | She missed her {cue} and came on stage too late.|primer smattering | The rain was our {cue} to pack up the picnic.|primer smattering",
      "primer smattering",
    ),
    word(
      "ad-lib ad-libs ad-libbed ad-libbing",
      "to speak or perform without preparing what to say",
      "即兴发挥；即兴表演",
      "When the actor forgot his lines, he had to {ad-lib}.|quiz cue | The host {ad-libbed} a funny speech when the screen broke.|quizzed cued | Good comedians can {ad-lib} for minutes when something goes wrong.|quiz cue",
      "quiz cue",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *blurb* praises a book; a *snippet* is a small piece; a *smattering* is a little knowledge; a *facsimile* is an exact copy; a *cue* is a signal to speak.",
        "*blurb* 称赞一本书；*snippet* 是一小段；*smattering* 是略知一二；*facsimile* 是精确复制品；*cue* 是说话的信号。",
      ),
      meaning: t(
        "A *wordsmith* is good with words; a *primer* is a first book; a *colloquium* is a meeting of experts; a *quiz* is a short test; to *ad-lib* is to speak unprepared.",
        "*wordsmith* 善于用词；*primer* 是入门书；*colloquium* 是专家研讨会；*quiz* 是小测验；*ad-lib* 是即兴说话。",
      ),
      spell: t(
        "*Quiz* doubles its z: *quizzes*; *ad-lib* has a hyphen and doubles its b: *ad-libbed*; *facsimile* ends *-ile*; *colloquium* has a double l.",
        "*quiz* 的 z 要双写：*quizzes*；*ad-lib* 带连字符，b 双写：*ad-libbed*；*facsimile* 以 *-ile* 结尾；*colloquium* 有两个 l。",
      ),
    },
    notes: `
      wordsmith|a shopping list like a poem;company slogans;choosing every word|a wordsmith is skilled with words; an author is anyone who writes a book|wordsmith 是文字高手；author 是作者|primer/primers=a primer is a book for beginners, not a person=primer 是入门书;colloquium/colloquia=a colloquium is a meeting, not a skilled writer=colloquium 是研讨会|a skilled wordsmith · a born wordsmith|*word* + *smith*, a maker, one word|*word* 加 *smith*（工匠），写成一个词
      blurb|the back of a novel;famous friends and a first book;video game boxes|a blurb praises a book to sell it; a review judges it|blurb 是推介短文；review 是评论|cue/cues=a cue is a signal to speak, not words on a book=cue 是提示;quiz/quizzes=a quiz is a short test, not words that praise a book=quiz 是小测验|the blurb on the back · write a blurb|*blurb* has two b's and one u|*blurb* 有两个 b
      snippet|part of a conversation;part of an article;old songs|a snippet is a small piece of talk or text; a summary gives the main points|snippet 是片段；summary 是摘要|colloquium/colloquia=a colloquium is a meeting of experts, not a small piece of talk=colloquium 是研讨会;facsimile/facsimiles=a facsimile is a whole exact copy, not a small piece=facsimile 是复制品|a snippet of · overhear a snippet|double p: *snip-pet*|两个 p
      smattering|ordering food in Spanish;people at an early show;history before the chapters|a smattering is a little, not much; a wealth is a great amount|smattering 是少量；wealth 是大量|facsimile=a facsimile is an exact copy, not a small amount=facsimile 是复制品;blurb=a blurb praises a book, not a little knowledge=blurb 是简介|a smattering of French · only a smattering|double t: *smat-ter-ing*|两个 t
      facsimile|an ancient map;a fragile letter;handwritten books|a facsimile is an exact copy; a fake is a copy meant to deceive|facsimile 是复制品；fake 是赝品|snippet/snippets=a snippet is a small piece, not a full copy=snippet 是片段;cue/cues=a cue is a signal, not a copy of a map=cue 是提示|a facsimile of · a facsimile edition|fak · SIM · uh · lee: ends *-ile*|以 *-ile* 结尾
      colloquium|professors on climate;students presenting research;the history of medicine|a colloquium is a meeting of experts; a lecture is one person speaking|colloquium 是研讨会；lecture 是讲座|blurb=a blurb is a short text on a book, not a meeting=blurb 是简介;smattering=a smattering is a little knowledge, not an event=smattering 是一点点|hold a colloquium · a colloquium on|double l: kuh · LOH · kwee · um|两个 l
      primer|learning to read with pictures;the basics of coding;first aid for a camp|a primer is a book for beginners; a manual explains how to use something|primer 是入门书；manual 是说明书|ad-lib=to ad-lib is to speak unprepared, not a book=ad-lib 是即兴发挥;wordsmith=a wordsmith is a skilled writer, not a beginners' book=wordsmith 是文字高手|a primer on · a reading primer|*primer* is PRIM · er for the book|作“入门书”讲读 PRIM · er
      quiz|a Friday spelling test;questions on sport;parents asking about friends|a quiz is a short test; an exam is a long, formal one|quiz 是小测验；exam 是考试|blurb/blurbed=a blurb is a short text on a book, not a test or questions=blurb 是简介;snippet/snippeted=a snippet is a small piece of text, not a test=snippet 是片段|a spelling quiz · quiz someone about|*quiz* doubles its z: *quizzes*, *quizzed*|*quiz* 双写 z：*quizzes*、*quizzed*
      cue|lights going down;coming on stage too late;rain at a picnic|a cue is a signal to act; a hint is an indirect clue|cue 是提示信号；hint 是暗示|primer=a primer is a book for beginners, not a signal=primer 是入门书;smattering=a smattering is a little knowledge, not a signal to act=smattering 是一点点|miss your cue · on cue|*cue* sounds like the letter q|*cue* 与字母 q 同音
      ad-lib|forgotten lines;a broken screen;comedians when things go wrong|to ad-lib is to speak unprepared; to recite is to say from memory|ad-lib 是即兴发挥；recite 是背诵|quiz/quizzed=to quiz is to ask questions, not to speak unprepared=quiz 是盘问;cue/cued=to cue is to give a signal, not to make up words=cue 是提示|ad-lib a speech · ad-lib for minutes|hyphen, and the b doubles: *ad-libbed*|带连字符，b 双写：*ad-libbed*
    `,
  },
});

const grammarAndLanguages = vocabularyTopic({
  id: "c2-words-words-and-texts-2",
  title: t("Words and texts, 2", "词语与文本（二）"),
  summary: t(
    "Terms of grammar and of learning languages: a determiner, a predicate, the first, second and third person, a first language, a native speaker, an exclamation point and extracurricular.",
    "语法与语言学习的术语：限定词、谓语、第一人称、第二人称、第三人称、第一语言、母语者、感叹号和课外的。",
  ),
  intro: t(
    "Grammar has names for its parts. A **determiner** comes before a noun, as *the*, *this* or *every*; the **predicate** is what a sentence says about its subject, as *runs fast* in *The dog runs fast*. Writing in the **first person** uses *I* and *we*, in the **second person** *you*, and in the **third person** *he*, *she*, *it* and *they*. Your **first language** is the one you learned first, and a **native speaker** grew up speaking it. An **exclamation point** (!) ends a cry or a strong feeling, and **extracurricular** activities, such as a debate club, happen outside lessons.",
    "语法给各部分起了名字。**determiner**（限定词）位于名词前，如 *the*、*this*、*every*；**predicate**（谓语）是句子对主语的陈述，如 *The dog runs fast* 中的 *runs fast*。用 **first person**（第一人称）写作用 *I* 和 *we*，**second person**（第二人称）用 *you*，**third person**（第三人称）用 *he*、*she*、*it* 和 *they*。**first language**（第一语言）是你最先学会的语言，**native speaker**（母语者）从小说这种语言。**exclamation point**（感叹号 !）用在呼喊或强烈情感之后；**extracurricular**（课外的）活动，比如辩论社，在课堂之外进行。",
  ),
  prerequisites: ["c2-words-words-and-texts-1"],
  words: [
    word(
      "determiner determiners",
      "a word such as the, a, this or every that comes before a noun",
      "限定词",
      "In “every child”, the word “every” is a {determiner}.|predicate native~speaker | A {determiner} such as “some” or “many” tells us how much or how many.|predicate native~speaker | Learners often leave out {determiners} such as “the”.|predicates native~speakers",
      "predicate native~speaker",
    ),
    word(
      "predicate predicates predicative",
      "the part of a sentence that says something about the subject, including the verb",
      "谓语",
      "In “The dog runs fast”, “runs fast” is the {predicate}.|determiner exclamation~point | Every full sentence needs a subject and a {predicate}.|determiner exclamation~point | An adjective after “is”, as in “She is happy”, is used in a {predicative} way.|determiner extracurricular",
      "determiner exclamation~point",
    ),
    word(
      "first~person",
      "the form of words such as I and we, used when the speaker talks about themselves",
      "第一人称",
      "The diary is written in the {first person}: “I woke up late today.”|third~person second~person | A story told in the {first person} lets us see everything through the narrator's eyes.|third~person second~person | “We” is the plural of the {first person}.|third~person second~person",
      "third~person second~person",
    ),
    word(
      "second~person",
      "the form of words such as you, used to speak to the reader or listener directly",
      "第二人称",
      "Instructions are usually in the {second person}: “You open the box and lift the lid.”|first~person third~person | Some adventure books are told in the {second person}, so the reader becomes the hero.|first~person third~person | “You” is the pronoun of the {second person}.|first~person third~person",
      "first~person third~person",
    ),
    word(
      "third~person",
      "the form of words such as he, she, it and they, used to talk about others",
      "第三人称",
      "News reports are written in the {third person}: “She won the race.”|first~person second~person | In the {third person}, the verb often adds an s: “he walks”.|first~person second~person | The novel is told in the {third person}, by a voice outside the story.|first~person second~person",
      "first~person second~person",
    ),
    word(
      "first~language first~languages",
      "the language a person learns first, as a small child",
      "第一语言；母语",
      "Her {first language} is Chinese, but she also speaks English at school.|determiner predicate | Many children in the class have a {first language} other than English.|determiner predicate | Students may answer in their {first languages} if they get stuck.|determiners predicates",
      "determiner predicate",
    ),
    word(
      "native~speaker native~speakers",
      "a person who has spoken a language since early childhood",
      "母语者；说本族语的人",
      "As a {native speaker} of Spanish, he helped his classmates with their homework.|determiner predicate | Even a {native speaker} sometimes makes spelling mistakes.|determiner predicate | The recordings were made by {native speakers} from three countries.|determiners predicates",
      "determiner predicate",
    ),
    word(
      "exclamation~point exclamation~points exclamation~mark exclamation~marks",
      "the mark (!) written after a cry, a command or a strong feeling",
      "感叹号",
      "“Watch out!” ends with an {exclamation point}.|first~language native~speaker | Use an {exclamation point} sparingly, or your writing will seem to shout.|first~language native~speaker | Her message ended with three {exclamation points}.|first~languages native~speakers",
      "first~language native~speaker",
    ),
    word(
      "extracurricular",
      "done outside the usual lessons of a school or college",
      "课外的",
      "Chess club and choir are her favorite {extracurricular} activities.|predicative determiner | The school offers {extracurricular} sports on Wednesday afternoons.|predicative determiner | Universities like students with {extracurricular} interests, such as music or volunteering.|predicative determiner",
      "predicative determiner",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*I* and *we* are the *first person*, *you* the *second person*, and *he*, *she*, *it* and *they* the *third person*; a *determiner* comes before a noun, the *predicate* after the subject.",
        "*I*、*we* 是 *first person*，*you* 是 *second person*，*he*、*she*、*it*、*they* 是 *third person*；*determiner* 在名词前，*predicate* 在主语后。",
      ),
      meaning: t(
        "Your *first language* is the one you learned first; a *native speaker* grew up with a language; an *exclamation point* marks a strong feeling; *extracurricular* means outside lessons.",
        "*first language* 是最先学会的语言；*native speaker* 从小说这种语言；*exclamation point* 表示强烈情感；*extracurricular* 是课外的。",
      ),
      spell: t(
        "*Extracurricular* is one word with two r's after the u: *curr*; *determiner* ends *-er*; American English says *exclamation point*, British English *exclamation mark*.",
        "*extracurricular* 是一个词，u 后有两个 r；*determiner* 以 *-er* 结尾；美式英语说 *exclamation point*，英式英语说 *exclamation mark*。",
      ),
    },
    notes: `
      determiner|the word every;some and many;leaving out the|a determiner comes before a noun to limit it; an adjective describes it|determiner 是限定词；adjective 是形容词|predicate/predicates=a predicate says something about the subject, not a word before a noun=predicate 是谓语;native speaker/native speakers=a native speaker is a person, not a kind of word=native speaker 是母语者|the determiner the · a determiner before a noun|*determine* + *-r*|*determine* 加 *-r*
      predicate|runs fast;a subject and a predicate;an adjective after is|the predicate says something about the subject; the object receives the action|predicate 是谓语；object 是宾语|determiner=a determiner comes before a noun, not after the subject=determiner 是限定词;exclamation point=an exclamation point is a mark, not a part of a sentence's meaning=exclamation point 是感叹号;extracurricular=extracurricular means outside lessons, not a way of using an adjective=extracurricular 是课外的|subject and predicate · used predicatively|PRED · ih · kut for the noun|名词读 PRED · ih · kut
      first person|a diary about waking late;a narrator's eyes;the plural we|the first person is I and we; the third person is he, she and they|first person 是第一人称；third person 是第三人称|third person=the third person is he, she and they, not I or we=third person 是第三人称;second person=the second person is you, not I or we=second person 是第二人称|in the first person · a first-person story|two words, with a hyphen before a noun: *a first-person story*|两个词，作前置定语时加连字符
      second person|instructions with you;a book where the reader is the hero;the pronoun you|the second person is you; the first person is I and we|second person 是第二人称；first person 是第一人称|first person=the first person is I and we, not you=first person 是第一人称;third person=the third person is he, she and they, not you=third person 是第三人称|in the second person · the second-person pronoun|two words, with a hyphen before a noun|两个词，作前置定语时加连字符
      third person|a news report about a race;he walks;a voice outside the story|the third person is he, she, it and they; the second person is you|third person 是第三人称；second person 是第二人称|first person=the first person is I and we, not she=first person 是第一人称;second person=the second person is you, not he or she=second person 是第二人称|in the third person · third-person singular|*third* has *ir*: two words|*third* 中是 *ir*，两个词
      first language|Chinese at home;children in a class;answering when stuck|a first language is learned first; a second language is learned later|first language 是第一语言；second language 是第二语言|determiner/determiners=a determiner is a kind of word, not a language=determiner 是限定词;predicate/predicates=a predicate is a part of a sentence, not a language=predicate 是谓语|her first language · a first language other than English|two words|两个词
      native speaker|helping classmates with Spanish;spelling mistakes;recordings from three countries|a native speaker grew up with a language; a learner is still learning it|native speaker 是母语者；learner 是学习者|determiner/determiners=a determiner is a word, not a person=determiner 是限定词;predicate/predicates=a predicate is part of a sentence, not a person=predicate 是谓语|a native speaker of · native speakers of English|two words|两个词
      exclamation point|watch out;writing that seems to shout;three marks at the end of a message|an exclamation point (!) shows strong feeling; a question mark (?) ends a question|exclamation point 是感叹号；question mark 是问号|first language/first languages=a first language is a language, not a mark=first language 是第一语言;native speaker/native speakers=a native speaker is a person, not a mark=native speaker 是母语者|end with an exclamation point · use exclamation points sparingly|*exclaim* drops its i: *exclamation*|*exclaim* 去掉 i：*exclamation*
      extracurricular|chess club and choir;sports on Wednesdays;music and volunteering|extracurricular is outside lessons; curricular is part of them|extracurricular 是课外的；curricular 是课程内的|predicative=predicative describes how a word is used in a sentence, not school activities=predicative 是表语的;determiner=a determiner is a word before a noun, not a kind of activity=determiner 是限定词|extracurricular activities · extracurricular clubs|*extra-* + *curricular*: one word, *curr*|*extra-* 加 *curricular*，一个词
    `,
  },
});

/** topics are the word topics of words and texts. */
export const topics: readonly TopicDef[] = [piecesOfText, grammarAndLanguages].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [piecesOfText, grammarAndLanguages].map((v) => v.batch);
