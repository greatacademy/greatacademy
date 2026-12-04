// C1 words of texts and publishing: the kinds of printed text, and making, copying and judging them
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const kinds = vocabularyTopic({
  id: "c1-words-texts-and-publishing-1",
  title: t("Texts and Publishing, 1", "文本与出版（一）"),
  summary: t(
    "Kinds of printed text: a publication, a synopsis, an overview, a commentary, a preface, a booklet, a catalog, a textbook and a bestseller.",
    "各类印刷文本：出版物、梗概、概述、评论、序言、小册子、目录、教科书和畅销书。",
  ),
  intro: t(
    "A **publication** is anything printed for the public, from a book to a magazine. A **synopsis** sums up a story's plot, and an **overview** gives the main points of a subject. A **commentary** explains or describes something as it happens, and a **preface** opens a book with the author's own words. A **booklet** is a small book of a few pages, and a **catalog** lists things in order. A **textbook** is used to study a subject, and a **bestseller** is a book that sells very well.",
    "**publication**（出版物）是印给公众看的任何东西，从书到杂志。**synopsis**（梗概）概括故事情节，**overview**（概述）给出一个题目的要点。**commentary**（评论、解说）解释某事或实时描述它，**preface**（序言）是作者在书开头说的话。**booklet**（小册子）是只有几页的小书，**catalog**（目录）按顺序列出东西。**textbook**（教科书）用来学习一门学科，**bestseller**（畅销书）是卖得很好的书。",
  ),
  prerequisites: ["c1-words-punctuation-and-forms-2"],
  words: [
    word(
      "publication publications",
      "the act of printing a book or magazine for the public; something printed this way",
      "出版；出版物",
      "The {publication} of her first novel made her famous.|synopsis preface | The magazine is a weekly {publication} for young scientists.|synopsis overview | The results will be ready for {publication} next spring.|booklet catalog",
      "commentary textbook",
    ),
    word(
      "synopsis synopses",
      "a short description of the main events of a story, film or play",
      "梗概；概要",
      "The back cover gives a short {synopsis} of the story.|bestseller textbook | Write a one-paragraph {synopsis} of the film's plot.|preface catalog | Before the play, read the {synopsis} so you can follow the plot.|bestseller catalog",
      "overview preface",
    ),
    word(
      "overview overviews",
      "a short description of a subject that gives its main points",
      "概述；概况",
      "This map gives a quick {overview} of the city.|preface bestseller | The teacher began with a brief {overview} of the topic before going into detail.|catalog bestseller | For a general {overview}, read the summary on page one.|catalog bestseller",
      "synopsis commentary",
    ),
    word(
      "commentary commentaries",
      "a spoken description of an event as it happens; a written set of notes explaining a text",
      "实况解说；评注",
      "A sports {commentary} describes the match as it happens.|preface synopsis | The book includes a {commentary} on each poem, explaining the hard lines.|bestseller catalog | She listened to the radio {commentary} of the race.|textbook catalog",
      "overview synopsis",
    ),
    word(
      "preface prefaces",
      "a short introduction at the start of a book, written by its author",
      "序言；前言",
      "In the {preface}, the author explains why she wrote the book.|catalog bestseller | The {preface} comes before the first chapter.|bestseller catalog | The {preface} of the dictionary explains how to use it.|bestseller textbook",
      "synopsis overview",
    ),
    word(
      "booklet booklets",
      "a small thin book with a paper cover, giving information",
      "小册子",
      "The museum gives every visitor a free {booklet} with a map and twelve pages of facts.|synopsis preface | The instructions come in a small {booklet} inside the box.|preface bestseller | Each student received a {booklet} of practice questions.|preface synopsis",
      "catalog textbook",
    ),
    word(
      "catalog catalogs catalogue catalogues",
      "a complete list of things, such as books in a library or goods for sale",
      "目录；商品目录",
      "The library {catalog} lists every book and where to find it.|preface synopsis | We chose a sofa from the furniture {catalog}.|preface commentary | The shop sends out a new {catalog} every spring.|preface synopsis",
      "booklet overview",
    ),
    word(
      "textbook textbooks",
      "a book used to study a subject at school or university; typical, as in a textbook case",
      "教科书；典型的",
      "Open your science {textbook} at page 40.|bestseller commentary | The {textbook} has exercises at the end of every chapter.|bestseller preface | This is a {textbook} example of how not to plan a trip.|bestseller preface",
      "booklet catalog",
    ),
    word(
      "bestseller bestsellers bestselling",
      "a book or other product that sells in very large numbers",
      "畅销书；畅销品",
      "Her first novel became a {bestseller}, selling a million copies.|preface synopsis | The {bestseller} list shows the most popular books of the week.|preface synopsis | The cookbook was the shop's top {bestseller} last year.|preface synopsis",
      "publication textbook",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *synopsis* sums up a plot, an *overview* the main points of a subject, and a *commentary* explains or describes as it happens. A *preface* opens a book.",
        "*synopsis* 概括情节，*overview* 概述一个题目的要点，*commentary* 解释或实时解说。*preface* 是书的开头语。",
      ),
      meaning: t(
        "A *publication* is anything printed for the public; a *booklet* is a small book; a *catalog* is a full list; a *textbook* is for study; a *bestseller* sells very well.",
        "*publication* 是出版物；*booklet* 是小册子；*catalog* 是完整的目录；*textbook* 用来学习；*bestseller* 卖得很好。",
      ),
      spell: t(
        "American *catalog*, British *catalogue*; the plural of *synopsis* is *synopses*; *preface* is PREF · is.",
        "美式 *catalog*，英式 *catalogue*；*synopsis* 的复数是 *synopses*；*preface* 读 PREF · is。",
      ),
    },
    notes: `
      publication|her first novel made her famous;a weekly magazine;results ready next spring|publication is printing for the public, or the thing printed; a copy is one item of it|publication 是出版或出版物；copy 是一册|synopsis=a short summary of the plot doesn't make an author famous=synopsis 是梗概;preface=a short introduction doesn't make a novelist famous=preface 是序言;overview=an overview is a summary, not a magazine that comes out every week=overview 是概述;booklet=*ready for booklet* isn't English=booklet 是小册子;catalog=a catalog lists things, and results aren't ready for one=catalog 是目录|the publication of · a weekly publication|*publication* comes from *publish*|*publication* 来自 *publish*
      synopsis|the back cover;a film's plot;following a play|a synopsis sums up a story; a review judges it|synopsis 是梗概；review 是评论|bestseller=a back cover can't give a bestseller, and you can't read one before a play to follow it=bestseller 是畅销书;textbook=a textbook is a book for study, not a summary on a cover=textbook 是教科书;preface=a preface introduces a book, not a film's plot=preface 是序言;catalog=a catalog lists goods or books, not a plot=catalog 是目录|a short synopsis · a synopsis of|plural *synopses*: sih · NOP · seez|复数 *synopses*
      overview|a map of the city;a brief start before detail;the summary on page one|an overview gives the main points; a detail is one small part|overview 是概述；detail 是细节|preface=a map has no preface=preface 是序言;bestseller=a map can't give a bestseller=bestseller 是畅销书;catalog=a catalog is a list, not the main points of a lesson=catalog 是目录|a brief overview · give an overview|*over* + *view*: a view from above|*over* 加 *view*，俯瞰
      commentary|a sports match;notes on each poem;a radio race|a commentary explains or describes as it happens; a summary only shortens|commentary 是解说、评注；summary 是摘要|preface=a preface opens a book, it doesn't describe a match=preface 是序言;synopsis=a synopsis sums up afterwards, it doesn't describe as it happens=synopsis 是梗概;bestseller=a bestseller is a popular book, not notes on a poem=bestseller 是畅销书;catalog=a catalog lists items, it doesn't explain lines=catalog 是目录;textbook=*the radio textbook of the race* isn't English=textbook 是教科书|a running commentary · a commentary on|*commentary* is KOM · un · teh · ree|*commentary* 读 KOM · un · teh · ree
      preface|why the author wrote the book;before the first chapter;how to use a dictionary|a preface is written by the author before the text; a foreword is often written by someone else|preface 是作者序言；foreword 常是他人写的序|catalog=a catalog lists things, it doesn't explain why a book was written=catalog 是目录;bestseller=a bestseller is a whole book, not part of one=bestseller 是畅销书;textbook=*the textbook of the dictionary* isn't English=textbook 是教科书|in the preface · a short preface|*preface* is PREF · is, not pre · FACE|*preface* 读 PREF · is
      booklet|a free museum guide;instructions in a box;practice questions|a booklet is a small book of a few pages; a leaflet is one folded sheet|booklet 是小册子；leaflet 是单页传单|synopsis=a synopsis is a plot summary, not a twelve-page museum guide=synopsis 是梗概;preface=a preface is part of a book, not something given free or put in a box=preface 是序言;bestseller=instructions in a box aren't a bestseller=bestseller 是畅销书|a free booklet · a booklet of|*-let* means small, as in *piglet*|*-let* 表示小
      catalog|every book in a library;a furniture shop;a new one every spring|a catalog is a full list of items; a list can be short or informal|catalog 是完整目录；list 是清单|preface=a preface doesn't list every book or sofa=preface 是序言;synopsis=a synopsis sums up a plot, it doesn't list books=synopsis 是梗概;commentary=a commentary explains, it doesn't offer sofas=commentary 是评论|a library catalog · a mail-order catalog|American *catalog*, British *catalogue*|美式 *catalog*，英式 *catalogue*
      textbook|science at page 40;exercises after each chapter;a typical example|a textbook is for study; a novel is a story|textbook 是教科书；novel 是小说|bestseller=you don't open a science bestseller for class, and *a bestseller example* isn't English=bestseller 是畅销书;commentary=*your science commentary* isn't a school book=commentary 是评论;preface=a preface has no exercises, and *a preface example* isn't English=preface 是序言|a science textbook · a textbook case|*textbook* as an adjective means typical|*textbook* 作形容词意为典型的
      bestseller|a million copies;the most popular books;the shop's top seller|a bestseller sells very well; a classic is read for a long time|bestseller 是畅销书；classic 是经典|preface=a preface is part of a book, it doesn't sell a million copies=preface 是序言;synopsis=a synopsis isn't sold or put on a list of popular books=synopsis 是梗概|a bestseller list · become a bestseller|*best* + *seller*: also *best-selling*|*best* 加 *seller*
    `,
  },
});

const making = vocabularyTopic({
  id: "c1-words-texts-and-publishing-2",
  title: t("Texts and Publishing, 2", "文本与出版（二）"),
  summary: t(
    "Making, copying and judging texts: to reprint, rewrite and transcribe; a transcription, an essayist, prose, leaflets and handouts; readable and quotable.",
    "制作、复制和评价文本：重印、改写和转录；转录稿、散文家、散文、传单和讲义；可读的和值得引用的。",
  ),
  intro: t(
    "Texts are made and remade. A popular book is **reprinted**; a weak essay is **rewritten**; a recording is **transcribed**, and the **transcription** is the written text. An **essayist** writes essays, usually in **prose**, ordinary writing that is not poetry. A **leaflet** is a printed sheet given out to the public, and a **handout** is a sheet given out in class. Good writing is **readable**, easy and pleasant to read, and the best lines are **quotable**, worth repeating.",
    "文本被不断制作和再制作。受欢迎的书会 **reprint**（重印）；写得不好的文章要 **rewrite**（改写）；录音要 **transcribe**（转录），**transcription**（转录稿）就是写出来的文字。**essayist**（散文家）写散文，通常用 **prose**（散文体），即非诗歌的普通文字。**leaflet**（传单）是发给公众的印刷单页，**handout**（讲义）是课堂上发的材料。好文章 **readable**（易读的），最好的句子 **quotable**（值得引用的）。",
  ),
  prerequisites: ["c1-words-texts-and-publishing-1"],
  words: [
    word(
      "reprint reprints reprinted reprinting",
      "to print a book again; a book printed again without changes",
      "重印；重印本",
      "The book was so popular that it was {reprinted} five times.|transcribed handout | The publisher will {reprint} the old novel with a new cover.|transcribe readable | This is a {reprint} of the 1950 edition, with the same pages.|handout essayist",
      "rewrite transcribe",
    ),
    word(
      "rewrite rewrites rewrote rewritten rewriting",
      "to write something again in a different or better way",
      "改写；重写",
      "My teacher asked me to {rewrite} the essay more clearly.|reprint transcribe | He {rewrote} the ending three times before he was happy with it.|reprinted transcribed | The film is a {rewrite} of an old fairy tale for modern times.|transcription leaflet",
      "reprint transcribe",
    ),
    word(
      "transcribe transcribes transcribed transcribing",
      "to write down exactly what is said in a recording or a speech",
      "转录；誊写",
      "The secretary {transcribed} the recording of the meeting.|rewrote reprinted | Students {transcribe} the interview word for word.|reprint rewrite | It took weeks to {transcribe} the old handwritten letters into typed text.|reprint readable",
      "rewrite translate",
    ),
    word(
      "transcription transcriptions",
      "a written copy of something spoken; the act of writing it down",
      "转录稿；转录",
      "A {transcription} of the speech is on the school website.|essayist prose | Dictionaries show the {transcription} of each word in sound symbols.|prose handout | The {transcription} of the interview filled ten pages.|essayist prose",
      "translation reprint",
    ),
    word(
      "essayist essayists",
      "a writer of essays, short pieces of writing on one subject",
      "散文家；随笔作家",
      "The {essayist} writes short pieces about everyday life.|leaflet transcription | Every week, the newspaper's {essayist} shares her thoughts on a new topic.|handout prose | A good {essayist} can make a small subject interesting.|leaflet handout",
      "novelist poet",
    ),
    word(
      "prose",
      "ordinary written language, not in the form of poetry",
      "散文；散文体",
      "Most novels are written in {prose}, not in verse.|essayist handout | The writer's {prose} style is clear and simple.|transcribe reprint | Poetry has a rhythm that ordinary {prose} lacks.|essayist handout",
      "poetry verse",
    ),
    word(
      "readable",
      "easy and enjoyable to read; clear enough to be read",
      "易读的；可辨认的",
      "The book is long but very {readable}.|quotable transcribe | Large print makes the menu more {readable}.|quotable rewrite | Her notes were hardly {readable}: the writing was too messy.|quotable reprinted",
      "quotable legible",
    ),
    word(
      "quotable",
      "worth quoting, because it is clever, funny or well said",
      "值得引用的",
      "The speech was full of {quotable} lines that everyone repeated.|readable transcribed | Grandpa is always {quotable}: everyone repeats his funny sayings.|readable prose | The reporter looked for a short, {quotable} sentence to put in the headline.|readable transcribed",
      "readable memorable",
    ),
    word(
      "leaflet leaflets",
      "a printed sheet of paper, often folded, given out free to give information",
      "传单；单页宣传品",
      "A man handed out {leaflets} about the new park in the street.|essayists transcriptions | The {leaflet} is one sheet, folded in three.|prose essayist | Read the {leaflet} inside the medicine box before use.|essayist prose",
      "booklet handout",
    ),
    word(
      "handout handouts",
      "a sheet of information given to students in a class or lecture",
      "讲义；分发的材料",
      "The teacher gave out a {handout} with the main points of the lesson.|prose essayist | Keep this week's {handouts} in your folder.|transcribe rewrite | The lecture {handout} lists the key dates.|prose essayist",
      "leaflet booklet",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *reprint* is to print again unchanged, to *rewrite* is to write again better, and to *transcribe* is to write down what was said; the *transcription* is that written text.",
        "*reprint* 是原样重印，*rewrite* 是改写得更好，*transcribe* 是把说的话写下来；*transcription* 是写下来的文字。",
      ),
      meaning: t(
        "An *essayist* writes essays in *prose*, not verse. A *leaflet* is given to the public, a *handout* in class. *Readable* writing is easy to read, and *quotable* lines are worth repeating.",
        "*essayist* 用 *prose*（散文体）写散文。*leaflet* 发给公众，*handout* 在课堂上发。*readable* 的文字容易读，*quotable* 的句子值得引用。",
      ),
      spell: t(
        "*Rewrite* goes *rewrote*, *rewritten*; *transcribe* gives *transcription* with a p; *prose* has no plural in this sense.",
        "*rewrite* 的变化是 *rewrote*、*rewritten*；*transcribe* 派生 *transcription*，有 p；*prose* 在此义上没有复数。",
      ),
    },
    notes: `
      reprint|popular enough for five printings;an old novel with a new cover;the 1950 edition with the same pages|to reprint is to print again unchanged; to rewrite is to change the words|reprint 是原样重印；rewrite 是改写|transcribed=transcribing writes down speech, and popularity doesn't make a book be written down=transcribe 是转录;handout=*was handout five times* isn't English=handout 是讲义;transcribe=nothing spoken is written down for a new cover=transcribe 是转录;readable=*will readable* isn't English=readable 是易读的;essayist=an essayist is a person, not a copy of an edition=essayist 是散文家|reprint a book · a cheap reprint|*re-* means again|*re-* 意为再
      rewrite|an essay made clearer;an ending changed three times;an old fairy tale for modern times|to rewrite is to write again with changes; to edit is to make small corrections|rewrite 是重写；edit 是编辑修改|reprint/reprinted=printing again doesn't make the essay clearer or change an ending=reprint 是重印;transcribe/transcribed=transcribing writes down speech, it doesn't change the essay or the ending=transcribe 是转录;transcription=a transcription copies speech, it doesn't update a tale=transcription 是转录稿;leaflet=a leaflet is a printed sheet, not a new version of a tale=leaflet 是传单|rewrite an essay · a complete rewrite|past *rewrote*, past participle *rewritten*|过去式 *rewrote*，过去分词 *rewritten*
      transcribe|a recording of a meeting;an interview word for word;old handwritten letters|to transcribe is to write down exactly what is said or written; to translate is to put it in another language|transcribe 是转录；translate 是翻译|rewrote=rewriting changes words, but a recording is written down as it is=rewrite 是改写;reprinted/reprint=printing again isn't writing down an interview=reprint 是重印;rewrite=word for word means no changes=rewrite 是改写;readable=*to readable* isn't English=readable 是易读的|transcribe a recording · transcribe word for word|*trans-* + *scribe*, to write across|*trans-* 加 *scribe*（写）
      transcription|a speech on the school website;sound symbols in dictionaries;an interview of ten pages|a transcription writes down what was said; a translation puts it in another language|transcription 是转录稿；translation 是译文|essayist=an essayist is a person, not a written copy of a speech or interview=essayist 是散文家;prose=*a prose of the speech* isn't English=prose 是散文;handout=a handout is a class sheet, not a word's sound symbols=handout 是讲义|a transcription of · a phonetic transcription|*transcribe* gives *transcription*: the b becomes p|*transcribe* 变 *transcription*，b 变 p
      essayist|everyday life;a newspaper's weekly thoughts;a small subject made interesting|an essayist writes essays; a novelist writes novels|essayist 是散文家；novelist 是小说家|leaflet=a leaflet is a sheet of paper, and it can't write=leaflet 是传单;transcription=a transcription is a text, not a writer=transcription 是转录稿;handout=a handout can't share thoughts=handout 是讲义;prose=prose is a kind of writing, not a person who writes=prose 是散文|a famous essayist · a newspaper essayist|*essayist* is ESS · ay · ist|*essayist* 读 ESS · ay · ist
      prose|novels not in verse;a clear style;the rhythm of poetry|prose is ordinary writing; verse is writing with lines and rhythm, like poetry|prose 是散文体；verse 是韵文|essayist=a novel is not written in a person=essayist 是散文家;handout=*written in handout* isn't English=handout 是讲义;transcribe=*the writer's transcribe style* isn't English, as *transcribe* is a verb=transcribe 是转录;reprint=a reprint is a printed copy, not a way of writing=reprint 是重印|written in prose · prose style|*prose* rhymes with *rose*|*prose* 和 *rose* 押韵
      readable|a long book;large print on a menu;messy notes|readable means easy or possible to read; quotable means worth repeating|readable 是易读的；quotable 是值得引用的|quotable=a long book or a menu is not praised as worth quoting, and messy notes are a problem of reading=quotable 是值得引用的;transcribe=*very transcribe* isn't English=transcribe 是转录;rewrite=*more rewrite* isn't English=rewrite 是改写;reprinted=*hardly reprinted* is about printing, but messy writing is about reading=reprint 是重印|very readable · easily readable|*read* + *-able*: able to be read|*read* 加 *-able*
      quotable|lines everyone repeated;funny sayings;a sentence for the headline|quotable means worth repeating; readable means easy to read|quotable 是值得引用的；readable 是易读的|readable=lines that everyone repeated are worth quoting, not merely easy to read=readable 是易读的;transcribed=*transcribed lines that everyone repeated* misses why people repeat them=transcribe 是转录;prose=*always prose* isn't English=prose 是散文|a quotable line · highly quotable|*quote* drops its e before *-able*|*quote* 去 e 加 *-able*
      leaflet|a new park in the street;one sheet folded in three;inside a medicine box|a leaflet is one printed sheet given out free; a booklet has several pages|leaflet 是传单；booklet 是小册子|essayists=essayists are writers, not things handed out in the street=essayist 是散文家;transcriptions=transcriptions are written copies of speech, not sheets about a park=transcription 是转录稿;prose=prose is a kind of writing, not a folded sheet=prose 是散文;essayist=an essayist is a person, not a sheet in a box=essayist 是散文家|hand out leaflets · an information leaflet|*-let* means small, as in *booklet*|*-let* 表示小
      handout|the main points of a lesson;this week's sheets in a folder;key dates of a lecture|a handout is given out in class; a leaflet is given out to the public|handout 是讲义；leaflet 是传单|prose=*a prose with the main points* isn't English=prose 是散文;essayist=an essayist is a person, not a sheet with points or dates=essayist 是散文家;transcribe=*transcribe* is a verb, not a sheet you keep=transcribe 是转录;rewrite=a rewrite is a new version of a text, not a class sheet=rewrite 是改写|a handout on · give out handouts|*hand* + *out*: what is handed out|*hand* 加 *out*
    `,
  },
});

/** topics are the word topics of texts and publishing. */
export const topics: readonly TopicDef[] = [kinds, making].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [kinds, making].map((v) => v.batch);
