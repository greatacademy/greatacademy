// C1 words of punctuation and the forms of a text: the marks, how a page is set out, and the names of grammatical forms
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const marks = vocabularyTopic({
  id: "c1-words-punctuation-and-forms-1",
  title: t("Punctuation and Forms, 1", "标点与形式（一）"),
  summary: t(
    "The marks of punctuation by name: comma, colon, semicolon, hyphen, dash, parenthesis, bracket, asterisk and ellipsis.",
    "标点符号的名称：逗号、冒号、分号、连字符、破折号、圆括号、方括号、星号和省略号。",
  ),
  intro: t(
    "**Punctuation** is the set of marks that make writing clear. A **comma** (,) separates items in a list. A **colon** (:) introduces a list or an explanation, and a **semicolon** (;) joins two closely linked sentences. A **hyphen** (-) joins parts of a word, as in *well-known*, while a longer **dash** (—) sets off a break in thought. A **parenthesis** adds extra information, in round brackets; a **bracket** may also be square [ ]. An **asterisk** (*) points to a note, and an **ellipsis** (…) shows that words are left out.",
    "**punctuation**（标点）是让文字清楚的符号。**comma**（逗号，,）分隔列举的项目。**colon**（冒号，:）引出列举或解释，**semicolon**（分号，;）连接两个关系紧密的句子。**hyphen**（连字符，-）连接一个词的各部分，如 *well-known*；较长的 **dash**（破折号，—）表示思路的中断。**parenthesis**（圆括号内的插入语）用圆括号补充信息；**bracket**（括号）也可以是方括号 [ ]。**asterisk**（星号，*）指向注释，**ellipsis**（省略号，…）表示省略了词语。",
  ),
  prerequisites: ["c1-words-language-study-2"],
  words: [
    word(
      "punctuation",
      "the marks such as commas and full stops used in writing to make the meaning clear",
      "标点符号；标点用法",
      "Check your {punctuation}: every sentence needs a mark at the end.|asterisk ellipsis | Without {punctuation}, a long text is very hard to read.|hyphen asterisk | Ancient Greek was often written with no {punctuation} or spaces at all.|hyphen colon",
      "comma grammar",
    ),
    word(
      "comma commas",
      "the mark , used to separate items in a list or parts of a sentence",
      "逗号",
      "Put a {comma} between the items in a list: apples, pears and plums.|colon hyphen | *Let's eat, Grandma* needs its {comma}, or it means something else.|asterisk ellipsis | In *Yes, I agree*, a {comma} follows *yes*.|hyphen asterisk",
      "colon semicolon",
    ),
    word(
      "colon colons",
      "the mark : used before a list, an explanation or an example",
      "冒号",
      "Use a {colon} before a list: *You need three things: a pen, paper and a ruler.*|hyphen comma | In the time *9:30*, a {colon} separates hours from minutes.|hyphen comma | A {colon} can introduce an explanation: *She was tired: she had run ten kilometers.*|hyphen asterisk",
      "semicolon comma",
    ),
    word(
      "semicolon semicolons",
      "the mark ; used to join two closely linked sentences",
      "分号",
      "A {semicolon} joins two sentences: *It was late; we went home.*|hyphen asterisk | In *I came; I saw*, the {semicolon} could be replaced by a full stop.|hyphen asterisk | Use {semicolons} to separate long items that already contain commas.|hyphens asterisks",
      "colon comma",
    ),
    word(
      "hyphen hyphens hyphenated",
      "the short mark - used to join words or parts of words, as in well-known",
      "连字符",
      "*Well-known* and *twenty-one* are written with a {hyphen}.|colon semicolon | A {hyphen} joins *ex* and *student* in *ex-student*.|colon semicolon | When a word breaks at the end of a line, add a {hyphen}.|colon semicolon",
      "dash comma",
    ),
    word(
      "dash dashes",
      "the long mark — used to show a break in a sentence or to add a comment",
      "破折号",
      "A {dash} is longer than a hyphen.|comma colon | *My cousin — the tall one — is here*: the {dashes} set off a comment.|asterisks ellipses | Use a {dash} for a sudden break: *I opened the door — and froze.*|asterisk hyphen",
      "hyphen colon",
    ),
    word(
      "parenthesis parentheses",
      "extra words added inside a sentence, usually in round brackets ( ); each of the round brackets",
      "插入语；圆括号",
      "Put the extra fact in {parentheses}: *The Nile (6,650 km) is very long.*|asterisks colons | A {parenthesis} adds information you could leave out.|asterisk hyphen | The year of her birth is given in {parentheses} after her name.|asterisks hyphens",
      "bracket comma",
    ),
    word(
      "bracket brackets bracketed",
      "one of a pair of marks, ( ) or [ ], put around words or numbers",
      "括号",
      "Square {brackets} show words added to a quotation by the writer.|asterisks hyphens | In maths, work out the part in {brackets} first.|commas hyphens | Close the {bracket} after the last word: (like this).|hyphen asterisk",
      "parenthesis dash",
    ),
    word(
      "asterisk asterisks",
      "the star-shaped mark * used to point to a note or to show something left out",
      "星号",
      "An {asterisk} after a price sends you to the small print below.|ellipsis hyphen | The words marked with an {asterisk} are explained at the end.|ellipsis hyphen | On a phone, the {asterisk} key shows a small star.|ellipsis hyphen",
      "ellipsis bracket",
    ),
    word(
      "ellipsis ellipses",
      "the mark … (three dots) showing that words have been left out or that a thought is unfinished",
      "省略号",
      "An {ellipsis} shows that words are missing from a quotation.|asterisk hyphen | Her text ended with an {ellipsis}, as if she had more to say.|asterisk hyphen | An {ellipsis} is three dots in a row.|asterisk hyphen",
      "asterisk dash",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *comma* separates, a *colon* introduces, a *semicolon* joins two sentences, a *hyphen* joins word parts, and a *dash* marks a break.",
        "*comma* 分隔，*colon* 引出，*semicolon* 连接两个句子，*hyphen* 连接构词成分，*dash* 表示中断。",
      ),
      meaning: t(
        "A *parenthesis* is extra information in round brackets; a *bracket* is one of the marks themselves; an *asterisk* is a star; an *ellipsis* is three dots.",
        "*parenthesis* 是圆括号中的补充信息；*bracket* 是括号本身；*asterisk* 是星号；*ellipsis* 是三个点。",
      ),
      spell: t(
        "The plural of *parenthesis* is *parentheses* and of *ellipsis* *ellipses*; *asterisk* ends *-isk*, not *-ix*.",
        "*parenthesis* 的复数是 *parentheses*，*ellipsis* 的复数是 *ellipses*；*asterisk* 以 *-isk* 结尾，不是 *-ix*。",
      ),
    },
    notes: `
      punctuation|a mark at the end of every sentence;a long text hard to read;Ancient Greek with no spaces|punctuation is all the marks of writing; grammar is the rules of how words combine|punctuation 是标点；grammar 是语法|asterisk=one asterisk is a single star, not the marks every sentence needs=asterisk 是星号;ellipsis=an ellipsis is three dots for missing words, not all the marks of a text=ellipsis 是省略号;hyphen=a hyphen is one mark, and *without hyphen* isn't English=hyphen 是连字符;colon=a colon is one mark, not every mark and space=colon 是冒号|check your punctuation · punctuation marks|*punctuation* has a *c* before *t*: punk · choo · AY · shun|*punctuation* 读 punk · choo · AY · shun
      comma|apples, pears and plums;let's eat, Grandma;yes, I agree|a comma separates parts of a sentence; a full stop ends it|comma 是逗号；full stop 是句号|colon=a colon comes before a list, not between its items=colon 是冒号;hyphen=a hyphen joins parts of one word, not items of a list=hyphen 是连字符;asterisk=an asterisk points to a note and doesn't change who is being spoken to=asterisk 是星号;ellipsis=an ellipsis shows missing words, not a pause before a name=ellipsis 是省略号|put a comma · a comma after|*comma* has double m|*comma* 有两个 m
      colon|three things you need;9:30;tired after ten kilometers|a colon introduces what follows; a semicolon joins two equal sentences|colon 是冒号；semicolon 是分号|hyphen=a hyphen joins word parts, not a sentence to its list or hours to minutes=hyphen 是连字符;comma=times are written with a colon, and a comma doesn't introduce a list=comma 是逗号;asterisk=an asterisk points to a note, not to an explanation=asterisk 是星号|use a colon · a colon before a list|*colon* is KOH · lun|*colon* 读 KOH · lun
      semicolon|it was late, we went home;I came, I saw;long items with commas|a semicolon joins two linked sentences; a colon introduces a list or reason|semicolon 是分号；colon 是冒号|hyphen/hyphens=a hyphen joins parts of a word, not two sentences or long list items=hyphen 是连字符;asterisk/asterisks=an asterisk marks a note, and it can't take the place of a full stop=asterisk 是星号|a semicolon joins · use semicolons|*semi-* means half: half a colon, half a comma|*semi-* 意为一半
      hyphen|well-known and twenty-one;ex-student;a word broken at the end of a line|a hyphen is short and joins word parts; a dash is long and breaks a sentence|hyphen 是连字符；dash 是破折号|colon=a colon introduces a list, and *well:known* isn't how it's written=colon 是冒号;semicolon=a semicolon joins sentences, not parts of one word=semicolon 是分号|a hyphenated word · add a hyphen|*hyphen* begins with *hy*: HY · fun|*hyphen* 读 HY · fun
      dash|longer than a hyphen;my cousin, the tall one;opened the door and froze|a dash is a long line for a break in thought; a hyphen is short and joins words|dash 是破折号；hyphen 是连字符|comma=a comma is a small curl, not a line longer than a hyphen=comma 是逗号;colon=a colon is two dots, not a line=colon 是冒号;asterisks=asterisks are stars, not the lines around *the tall one*=asterisk 是星号;ellipses=ellipses are dots for missing words, and nothing is missing here=ellipsis 是省略号;asterisk=an asterisk points to a note, not a sudden break=asterisk 是星号;hyphen=a hyphen joins parts of a word, and *door — and* is a break between words=hyphen 是连字符|a dash before · set off with dashes|*dash* is also a quick run|*dash* 也指猛冲
      parenthesis|the Nile and its length;information you could leave out;the year of her birth|a parenthesis is extra information in round brackets; a footnote is extra information at the bottom of a page|parenthesis 是插入语；footnote 是脚注|asterisks=asterisks are stars, not marks that hold a number inside=asterisk 是星号;colons=colons can't go around a fact=colon 是冒号;asterisk=an asterisk points to a note elsewhere, it adds nothing in place=asterisk 是星号;hyphen=a hyphen joins word parts, it adds no information=hyphen 是连字符;hyphens=hyphens can't hold a year after a name=hyphen 是连字符|in parentheses · a short parenthesis|plural *parentheses*: puh · REN · thuh · seez|复数 *parentheses*
      bracket|words added to a quotation;the part to work out first;close after the last word|a bracket is one of the marks ( ) or [ ]; a parenthesis is the words inside round brackets|bracket 是括号；parenthesis 是插入语|asterisks/asterisk=asterisks are stars, and they aren't square=asterisk 是星号;hyphens/hyphen=hyphens join words, and they don't hold a part of a sum or close an aside=hyphen 是连字符;commas=commas don't come in pairs around a part to work out first=comma 是逗号|square brackets · in brackets|*bracket* also means a group, as in an age bracket|*bracket* 也指等级段，如 age bracket
      asterisk|a price and small print;words explained at the end;a phone key|an asterisk is a star that points to a note; a footnote is the note itself|asterisk 是星号；footnote 是脚注|ellipsis=an ellipsis is three dots for missing words, not a mark that sends you to small print or a key with a star=ellipsis 是省略号;hyphen=a hyphen joins words, and it doesn't mark words to look up or show a star=hyphen 是连字符|marked with an asterisk · the asterisk key|*asterisk* ends *-isk*: AS · tuh · risk, from Greek *aster*, star|*asterisk* 来自希腊语 *aster*（星）
      ellipsis|words missing from a quotation;a text with more to say;three dots|an ellipsis is three dots for something left out; a dash is a line for a break|ellipsis 是省略号；dash 是破折号|asterisk=an asterisk is one star, not three dots for missing words=asterisk 是星号;hyphen=a hyphen is a short line, not three dots=hyphen 是连字符|end with an ellipsis · an ellipsis in a quotation|plural *ellipses*: ih · LIP · seez|复数 *ellipses*
    `,
  },
});

const forms = vocabularyTopic({
  id: "c1-words-punctuation-and-forms-2",
  title: t("Punctuation and Forms, 2", "标点与形式（二）"),
  summary: t(
    "Setting out a text and naming its forms: to italicize, indent and capitalize; footnotes, appendices, citations and abbreviations; plural, singular and subjunctive.",
    "排版文本和给形式命名：用斜体、缩进、大写；脚注、附录、引用和缩写；复数、单数和虚拟语气。",
  ),
  intro: t(
    "A careful writer sets out a page well. You **italicize** the title of a book, **indent** the first line of a paragraph, and **capitalize** names. A **footnote** at the bottom of a page adds a comment, an **appendix** at the end adds extra material, and a **citation** says where an idea came from. An **abbreviation** is a short form, like *Dr* for *Doctor*. Grammar names forms too: a **singular** noun is one, a **plural** noun more than one, and the **subjunctive** is the form in *I wish I were taller*.",
    "认真的作者会把版面安排好。书名要 **italicize**（用斜体），段落首行要 **indent**（缩进），名字要 **capitalize**（大写首字母）。页面底部的 **footnote**（脚注）补充说明，书末的 **appendix**（附录）提供额外材料，**citation**（引用出处）说明观点的来源。**abbreviation**（缩写）是简短形式，如 *Dr* 代表 *Doctor*。语法也给形式命名：**singular**（单数）名词指一个，**plural**（复数）名词指多个，**subjunctive**（虚拟语气）是 *I wish I were taller* 中的形式。",
  ),
  prerequisites: ["c1-words-punctuation-and-forms-1"],
  words: [
    word(
      "italicize italicizes italicized italicizing italicise italicised",
      "to print or write words in italics, the sloping letters used for titles and emphasis",
      "用斜体书写",
      "{Italicize} the titles of books and films in your essay.|Indent Capitalize | The word *never* is {italicized} to show it is stressed.|indented capitalized | Foreign words like *bon appétit* are often {italicized}.|indented capitalized",
      "underline capitalize",
    ),
    word(
      "indent indents indented indenting",
      "to start a line of writing further in from the edge than the other lines",
      "缩进",
      "{Indent} the first line of each new paragraph.|Italicize Capitalize | Long quotations are {indented} from both margins.|capitalized italicized | The poem's second line is {indented} a little.|capitalized italicized",
      "italicize capitalize",
    ),
    word(
      "capitalize capitalizes capitalized capitalizing capitalise capitalised",
      "to write the first letter of a word as a capital letter",
      "大写（首字母）",
      "Always {capitalize} the first word of a sentence.|indent italicize | In English, days of the week are {capitalized}: *Monday*.|indented italicized | Do not {capitalize} *spring* or *summer* in the middle of a sentence.|indent italicize",
      "italicize indent",
    ),
    word(
      "footnote footnotes",
      "a note at the bottom of a page that explains something or gives a source",
      "脚注",
      "The {footnote} at the bottom of the page gives the source of the quotation.|appendix abbreviation | Small numbers in the text lead to {footnotes} below.|appendices abbreviations | Read the {footnote} to find out what the old word means.|appendix singular",
      "appendix citation",
    ),
    word(
      "appendix appendices appendixes",
      "a section of extra information at the end of a book or report",
      "附录",
      "The full survey questions are printed in an {appendix} at the end.|footnote abbreviation | The report has three {appendices} with tables of data.|footnotes abbreviations | See the {appendix} for a list of all the words in the book.|footnote subjunctive",
      "footnote index",
    ),
    word(
      "citation citations",
      "a reference to the book, article or person that an idea or quotation comes from",
      "引用；引文出处",
      "Every quotation in your essay needs a {citation}.|abbreviation appendix | A {citation} gives the author, the title and the year.|subjunctive footnote | The list of {citations} at the end shows the writer's sources.|abbreviations plurals",
      "footnote quotation",
    ),
    word(
      "abbreviation abbreviations",
      "a short form of a word or phrase, such as Dr for Doctor or UN for United Nations",
      "缩写；缩略语",
      "*Mon.* is an {abbreviation} for *Monday*.|appendix citation | *km* is the {abbreviation} of *kilometer*.|appendix footnote | A list of {abbreviations} at the front explains *e.g.* and *etc.*|appendices citations",
      "citation footnote",
    ),
    word(
      "singular",
      "the form of a word that means one person or thing",
      "单数（的）",
      "*Child* is {singular}; *children* is plural.|subjunctive abbreviation | Use a {singular} verb after *everyone*: *Everyone is here.*|subjunctive plural | The {singular} of *mice* is *mouse*.|plural subjunctive",
      "plural subjunctive",
    ),
    word(
      "plural plurals",
      "the form of a word that means more than one",
      "复数（的）",
      "The {plural} of *child* is *children*.|singular subjunctive | Most English nouns form their {plurals} with *-s*.|abbreviations footnotes | *Sheep* has the same form in the singular and the {plural}.|subjunctive citation",
      "singular subjunctive",
    ),
    word(
      "subjunctive",
      "the form of a verb used for wishes, demands and unreal situations, as in if I were you",
      "虚拟语气",
      "In *If I were you*, *were* is the {subjunctive}.|plural appendix | The {subjunctive} appears after *insist*: *She insisted that he be on time.*|plural footnote | English uses the {subjunctive} less often than French or Spanish.|singular abbreviation",
      "conditional plural",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *italicize* is to use sloping letters, to *indent* is to start a line further in, and to *capitalize* is to use a capital letter.",
        "*italicize* 是用斜体，*indent* 是缩进，*capitalize* 是大写首字母。",
      ),
      meaning: t(
        "A *footnote* is at the foot of a page, an *appendix* at the end of a book, a *citation* names a source, and an *abbreviation* is a short form. *Singular* is one, *plural* more than one, and the *subjunctive* is the form for wishes and unreal situations.",
        "*footnote* 在页脚，*appendix* 在书末，*citation* 说明出处，*abbreviation* 是缩写。*singular* 是单数，*plural* 是复数，*subjunctive* 是虚拟语气。",
      ),
      spell: t(
        "American *italicize* and *capitalize* end *-ize*, British also *-ise*; the plural of *appendix* is *appendices*; *abbreviation* has double b.",
        "美式 *italicize*、*capitalize* 以 *-ize* 结尾，英式也作 *-ise*；*appendix* 的复数是 *appendices*；*abbreviation* 有两个 b。",
      ),
    },
    notes: `
      italicize|titles of books and films;never stressed;bon appétit|to italicize is to use sloping letters; to underline is to draw a line under words|italicize 是用斜体；underline 是加下划线|Indent/indented=indenting moves a whole line in, it doesn't mark a title, a stressed word or a foreign word=indent 是缩进;Capitalize/capitalized=titles take capitals anyway, and capitals don't show stress on *never* or mark foreign words=capitalize 是大写|italicize a title · in italics|*italic* comes from Italy, where the letters were first used|*italic* 源于意大利
      indent|the first line of a paragraph;long quotations;a poem's second line|to indent is to start a line further in; to align is to line things up|indent 是缩进；align 是对齐|Italicize/italicized=italic letters slope, but they don't move a line in from the margin=italicize 是用斜体;Capitalize/capitalized=capitals change letters, not where a line starts=capitalize 是大写|indent a line · an indented quotation|*indent* is in · DENT|*indent* 读 in · DENT
      capitalize|the first word of a sentence;Monday;spring and summer|to capitalize is to write a capital letter; to italicize is to use sloping letters|capitalize 是大写；italicize 是用斜体|indent/indented=indenting moves a line in, but days and first words need capital letters=indent 是缩进;italicize/italicized=italics are for titles and stress, not for every sentence's first word or for days=italicize 是用斜体|capitalize a name · capital letters|*capitalize* also means to take advantage: *capitalize on a chance*|*capitalize on* 意为利用
      footnote|the source of a quotation;small numbers in the text;an old word explained|a footnote is at the bottom of a page; an endnote is at the end of a book|footnote 是脚注；endnote 是尾注|appendix/appendices=an appendix is at the end of a book, not at the bottom of a page=appendix 是附录;abbreviation/abbreviations=an abbreviation is a short form, not a note with a source=abbreviation 是缩写;singular=*singular* is a form of a word, not a note=singular 是单数|in a footnote · see the footnote|*foot* + *note*: the note at the foot of the page|*foot* 加 *note*，页脚的注释
      appendix|survey questions at the end;tables of data;a list of all the words|an appendix is extra material at the end; an index is an alphabetical list of topics with page numbers|appendix 是附录；index 是索引|footnote/footnotes=a footnote is at the bottom of one page, too small for full survey questions or tables=footnote 是脚注;abbreviation/abbreviations=an abbreviation is a short form, not a section of a report=abbreviation 是缩写;subjunctive=the subjunctive is a verb form, not a part of a book=subjunctive 是虚拟语气|in an appendix · see the appendix|plural *appendices* or *appendixes*|复数 *appendices* 或 *appendixes*
      citation|every quotation;author, title and year;sources at the end|a citation names where an idea came from; a quotation is the words themselves|citation 是出处；quotation 是引语|abbreviation/abbreviations=an abbreviation is a short form, not a note of a source=abbreviation 是缩写;appendix=an essay doesn't need an appendix for every quotation=appendix 是附录;subjunctive=a verb form can't give an author and year=subjunctive 是虚拟语气;footnote=a footnote is a place on the page, but what gives author, title and year is the citation=footnote 是脚注;plurals=plurals are word forms, not sources=plural 是复数|a citation for · cite a source|*citation* comes from *cite*|*citation* 来自 *cite*
      abbreviation|Mon. for Monday;km for kilometer;e.g. and etc.|an abbreviation is a short form of a word; an acronym is a word made from first letters, like NASA|abbreviation 是缩写；acronym 是首字母缩略词|appendix/appendices=an appendix is a section of a book, not a short form of *Monday*=appendix 是附录;citation/citations=a citation names a source, not a short form=citation 是引用;footnote=a footnote is a note at the bottom of a page, not *km*=footnote 是脚注|an abbreviation for · a list of abbreviations|*abbreviation* has double b, from *brief*|*abbreviation* 有两个 b
      singular|child and children;a verb after everyone;mice and mouse|singular means one; plural means more than one|singular 单数；plural 复数|subjunctive=the subjunctive is a verb form for wishes, not the form of *child*=subjunctive 是虚拟语气;abbreviation=*child* is a whole word, not a short form=abbreviation 是缩写;plural=*everyone* takes a verb for one, and *mouse* is the form for one=plural 是复数|a singular noun · in the singular|*singular* also means unusual: *a singular talent*|*singular* 也指非凡的
      plural|child and children;nouns with -s;sheep in both forms|plural means more than one; singular means one|plural 复数；singular 单数|singular=*children* is more than one, so it's not the singular=singular 是单数;subjunctive=the subjunctive is a verb form, not the form of a noun=subjunctive 是虚拟语气;abbreviations=nouns don't form short forms with *-s*=abbreviation 是缩写;footnotes=footnotes are notes on a page, not word forms=footnote 是脚注;citation=a citation names a source, not a form of *sheep*=citation 是引用|the plural of · plural nouns|*plurals* is the plural of *plural*|*plural* 的复数是 *plurals*
      subjunctive|if I were you;insisted that he be;French and Spanish|the subjunctive is the verb form for wishes and unreal ideas; the conditional is the form with *would*|subjunctive 是虚拟语气；conditional 是条件式|plural=*were* in *if I were you* is not about more than one=plural 是复数;appendix=an appendix is part of a book, not a verb form=appendix 是附录;footnote=a footnote is a note, not a verb form=footnote 是脚注;singular=English uses the singular all the time, and the point is a special verb form=singular 是单数;abbreviation=an abbreviation is a short form, not a mood of a verb=abbreviation 是缩写|the subjunctive mood · in the subjunctive|*subjunctive* is sub · JUNK · tiv|*subjunctive* 读 sub · JUNK · tiv
    `,
  },
});

/** topics are the word topics of punctuation and forms. */
export const topics: readonly TopicDef[] = [marks, forms].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [marks, forms].map((v) => v.batch);
