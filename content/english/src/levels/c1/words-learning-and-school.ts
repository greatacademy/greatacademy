// C1 words of learning and school: ways of studying and reading, and the words for learners and schooling
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const studying = vocabularyTopic({
  id: "c1-words-learning-and-school-1",
  title: t("Learning and School, 1", "学习与学校（一）"),
  summary: t(
    "Ways of studying and reading: to hone, familiarize, skim, scan, recap and plagiarize; mastery, rudiments, rote and minutiae.",
    "学习和阅读的方法：磨炼、熟悉、略读、扫读、回顾和抄袭；精通、基础、死记硬背和细节。",
  ),
  intro: t(
    "Learning has its own words. You start with the **rudiments**, the basics, and work towards **mastery**, complete skill, as you **hone** your skills by practice. Before a test you **familiarize** yourself with its rules. To **skim** a text is to read it fast for the main idea, and to **scan** it is to look quickly for one fact. To **recap** is to repeat the main points. Learning by **rote** is repeating until you remember. Don't get lost in the **minutiae**, the tiny details, and never **plagiarize**, or copy someone's work as your own.",
    "学习有它自己的词。你从 **rudiments**（基础）开始，通过练习 **hone**（磨炼）技能，走向 **mastery**（精通）。考试前要 **familiarize**（熟悉）规则。**skim**（略读）是快速读文章抓大意，**scan**（扫读）是快速找某一事实。**recap**（回顾）是重复要点。**rote**（死记硬背）学习是反复重复直到记住。不要陷在 **minutiae**（细枝末节）里，也绝不要 **plagiarize**（抄袭）别人的作品。",
  ),
  prerequisites: ["c1-words-meaning-and-symbols-2", "b2-words-learning-2"],
  words: [
    word(
      "hone hones honed honing",
      "to make a skill better by practicing it",
      "磨炼；提高（技能）",
      "She {honed} her writing skills by keeping a diary every day.|skimmed plagiarized | Practice matches help players {hone} their skills.|skim recap | He spent years {honing} his piano technique.|skimming recapping",
      "polish improve",
    ),
    word(
      "familiarize familiarizes familiarized familiarizing familiarise familiarised",
      "to learn about something or teach someone about it so that it becomes familiar",
      "使熟悉",
      "{Familiarize} yourself with the rules before the exam.|Hone Recap | New students spend a day getting {familiarized} with the school.|honed skimmed | The guide helps visitors {familiarize} themselves with the museum.|hone plagiarize",
      "hone acquaint",
    ),
    word(
      "skim skims skimmed skimming",
      "to read something quickly to get the main idea",
      "略读；浏览",
      "{Skim} the article first to get the main idea.|Hone Plagiarize | I only {skimmed} the book, so I can't tell you the details.|honed familiarized | She {skimmed} the headlines over breakfast.|honed plagiarized",
      "scan browse",
    ),
    word(
      "scan scans scanned scanning",
      "to look quickly through a text or a place to find one particular thing",
      "扫读；细看寻找",
      "{Scan} the timetable to find the next train to Beijing.|Hone Recap | He {scanned} the crowd for his sister's face.|honed recapped | Quickly {scan} the list for your name.|hone recap",
      "skim search",
    ),
    word(
      "recap recaps recapped recapping",
      "to repeat the main points of something; a short summary of them",
      "回顾要点；概述",
      "Let's {recap} the main points of today's lesson.|hone plagiarize | At the end, the teacher gave a short {recap} of the story so far.|mastery rote | To {recap}: we need water, a map and a torch.|hone skim",
      "summarize review",
    ),
    word(
      "mastery",
      "great skill or complete knowledge of something",
      "精通；掌握",
      "She has complete {mastery} of three languages.|rote minutiae | {Mastery} of a skill takes years of practice.|Rote Rudiments | The course moves to a new topic only after {mastery} of the last one.|rote minutiae",
      "rudiments skill",
    ),
    word(
      "rudiments",
      "the most basic parts of a subject, learned first",
      "基础；基本原理",
      "In the first week, we learned the {rudiments} of chess: how each piece moves.|minutiae mastery | She knows only the {rudiments} of cooking: she can boil an egg.|minutiae mastery | The book teaches the {rudiments} of drawing to beginners.|minutiae mastery",
      "basics minutiae",
    ),
    word(
      "rote",
      "learning by repeating something until you remember it, often without understanding it",
      "死记硬背",
      "Learning by {rote} means repeating something until you remember it.|mastery recap | {Rote} learning of times tables can be useful.|Hone Skim | He knew the poem by {rote} but did not understand it.|mastery recap",
      "heart mastery",
    ),
    word(
      "minutiae",
      "very small and exact details",
      "细节；细枝末节",
      "Don't get lost in the {minutiae}; look at the big picture.|rudiments mastery | She checks the {minutiae} of every report, down to the commas.|rudiments rote | Some fans love the {minutiae} of the team's history: every score of every match.|rudiments rote",
      "details rudiments",
    ),
    word(
      "plagiarize plagiarizes plagiarized plagiarizing plagiarise plagiarised",
      "to copy another person's words or ideas and pretend they are your own",
      "抄袭；剽窃",
      "Copying a friend's essay and calling it your own is to {plagiarize}.|recap hone | The student was caught because he had {plagiarized} a whole page from a website.|skimmed honed | Never {plagiarize}: always say where your ideas come from.|recap skim",
      "copy quote",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *hone* is to sharpen a skill, to *familiarize* is to get to know, to *skim* is to read fast for the main idea, to *scan* is to look for one thing, to *recap* is to repeat the main points, and to *plagiarize* is to copy as your own.",
        "*hone* 是磨炼，*familiarize* 是熟悉，*skim* 是略读抓大意，*scan* 是扫读找信息，*recap* 是回顾要点，*plagiarize* 是抄袭。",
      ),
      meaning: t(
        "The *rudiments* are the basics and *mastery* is complete skill; *rote* is repeating to remember, and *minutiae* are tiny details.",
        "*rudiments* 是基础，*mastery* 是精通；*rote* 是死记硬背，*minutiae* 是细节。",
      ),
      spell: t(
        "*Minutiae* is plural, my · NOO · shee · ee; *skim* and *scan* double their last letter: *skimmed*, *scanned*; American *-ize*, British also *-ise*.",
        "*minutiae* 是复数，读 my · NOO · shee · ee；*skim*、*scan* 双写末字母：*skimmed*、*scanned*；美式 *-ize*，英式也作 *-ise*。",
      ),
    },
    notes: `
      hone|a diary every day;practice matches;years at the piano|to hone is to sharpen a skill by practice; to learn is to gain it for the first time|hone 是磨炼；learn 是学会|skimmed/skimming=reading fast doesn't improve a skill over years=skim 是略读;plagiarized=copying doesn't make your own writing better=plagiarize 是抄袭;skim=*skim their skills* isn't English=skim 是略读;recap/recapping=repeating main points isn't practicing a skill=recap 是回顾|hone your skills · finely honed|*hone* rhymes with *bone*; a hone is a sharpening stone|*hone* 和 *bone* 押韵
      familiarize|rules before an exam;a first day at school;a museum guide|to familiarize is to get to know something; to master is to know it completely|familiarize 是熟悉；master 是精通|Hone/hone=*hone yourself with the rules* isn't English=hone 是磨炼;Recap=*recap yourself* isn't English=recap 是回顾;honed=*honed with the school* isn't English=hone 是磨炼;skimmed=you skim a text, not a whole school=skim 是略读;plagiarize=visitors don't copy themselves with a museum=plagiarize 是抄袭|familiarize yourself with · get familiarized|*familiar* + *-ize*|*familiar* 加 *-ize*
      skim|the main idea first;no details;headlines at breakfast|to skim is to read fast for the main idea; to scan is to look for one fact|skim 是略读；scan 是扫读|Hone/honed=you hone a skill, not an article or a book=hone 是磨炼;Plagiarize/plagiarized=copying an article doesn't give you its main idea, and you don't copy headlines over breakfast=plagiarize 是抄袭;familiarized=*I only familiarized the book* isn't English=familiarize 是熟悉|skim through · skim a text|*skim* also means taking cream off milk|*skim* 也指撇去奶油
      scan|the next train;a sister in a crowd;your name on a list|to scan is to look quickly for one thing; to skim is to read fast for the main idea|scan 是扫读；skim 是略读|Hone/honed/hone=you hone a skill, not a timetable, a crowd or a list=hone 是磨炼;Recap/recapped/recap=repeating main points doesn't find a train or a face=recap 是回顾|scan for · scan a list|*scan* also means to copy into a computer|*scan* 也指扫描
      recap|today's lesson;the story so far;water, a map and a torch|to recap is to repeat the main points; to review can mean to study again|recap 是回顾要点；review 是复习|hone=you hone a skill, not the points of a lesson=hone 是磨炼;plagiarize=the teacher doesn't copy her own lesson as someone else's=plagiarize 是抄袭;mastery=*a short mastery of the story* isn't English=mastery 是精通;rote=rote is learning by repeating, not a summary=rote 是死记硬背;skim=*to skim:* can't introduce a list of points=skim 是略读|to recap · a quick recap|*recap* is short for *recapitulate*|*recap* 是 *recapitulate* 的缩写
      mastery|three languages;years of practice;moving to a new topic|mastery is complete skill; knowledge can be partial|mastery 是精通；knowledge 可以是部分的|rote=*complete rote of three languages* isn't English=rote 是死记硬背;minutiae=minutiae are tiny details, not a skill you have=minutiae 是细节;Rote=*rote of a skill* isn't English=rote 是死记硬背;Rudiments=the basics come quickly, they don't take years=rudiments 是基础|mastery of · gain mastery|*master* + *-y*|*master* 加 *-y*
      rudiments|how each chess piece moves;boiling an egg;drawing for beginners|rudiments are the first basics; minutiae are the tiny details|rudiments 是基础；minutiae 是细节|minutiae=how each piece moves and boiling an egg are basics, not tiny details=minutiae 是细节;mastery=boiling an egg is not complete skill, and beginners don't start with mastery=mastery 是精通|the rudiments of · learn the rudiments|*rudiments* is always plural in this sense|此义下 *rudiments* 总用复数
      rote|repeating until you remember;times tables;a poem not understood|rote is repeating to remember; understanding is knowing why|rote 是死记硬背；understanding 是理解|mastery=*learning by mastery* isn't the meaning of repeating, and mastery means understanding too=mastery 是精通;recap=*by recap* isn't English=recap 是回顾;Hone=*hone learning* isn't English=hone 是磨炼;Skim=skimming is reading fast, not repeating to remember=skim 是略读|by rote · rote learning|*rote* sounds like *wrote*|*rote* 与 *wrote* 同音
      minutiae|lost instead of the big picture;every comma;every score of every match|minutiae are tiny details; rudiments are the basics|minutiae 是细节；rudiments 是基础|rudiments=the opposite of the big picture is tiny details, not basics, and commas and every score are details=rudiments 是基础;mastery=*get lost in the mastery* isn't English=mastery 是精通;rote=*the rote of every report* isn't English=rote 是死记硬背|the minutiae of · lost in the minutiae|*minutiae* is plural: my · NOO · shee · ee|*minutiae* 是复数
      plagiarize|a friend's essay as your own;a whole page from a website;where ideas come from|to plagiarize is to copy as your own; to quote is to copy and say who wrote it|plagiarize 是抄袭；quote 是注明出处的引用|recap=repeating main points isn't copying an essay as your own=recap 是回顾;hone=improving a skill is not copying=hone 是磨炼;skimmed=reading a page fast doesn't get you caught=skim 是略读;honed=you can't hone a page from a website=hone 是磨炼;skim=*never skim, always say where your ideas come from* misses the point=skim 是略读|plagiarize an essay · accused of plagiarizing|*plagiarize* is PLAY · juh · rize|*plagiarize* 读 PLAY · juh · rize
    `,
  },
});

const schooling = vocabularyTopic({
  id: "c1-words-learning-and-school-2",
  title: t("Learning and School, 2", "学习与学校（二）"),
  summary: t(
    "Learners and schooling: elementary, educated, scholastic, proficient, illiterate, numerate and alphabetical; proficiency, pedagogy and truancy.",
    "学习者与教育：初级的、受过教育的、学业的、熟练的、不识字的、会算术的和按字母顺序的；熟练程度、教学法和逃学。",
  ),
  intro: t(
    "**Elementary** knowledge is basic, and an **educated** person has learned a great deal. **Scholastic** success is success at school. A **proficient** speaker is skilled, and a test measures your **proficiency**. An **illiterate** person cannot read or write, and a **numerate** one is good with numbers. Dictionaries are in **alphabetical** order. **Pedagogy** is the study and art of teaching, and **truancy** is staying away from school without permission.",
    "**elementary**（初级的）知识是基础的，**educated**（受过教育的）人学识丰富。**scholastic**（学业的）成功是学校里的成功。**proficient**（熟练的）说话者技能娴熟，测试衡量你的 **proficiency**（熟练程度）。**illiterate**（不识字的）人不能读写，**numerate**（会算术的）人擅长数字。词典按 **alphabetical**（字母的）顺序排列。**pedagogy**（教学法）是研究教学的学问和艺术，**truancy**（逃学）是未经允许不去上学。",
  ),
  prerequisites: ["c1-words-learning-and-school-1"],
  words: [
    word(
      "elementary",
      "basic and simple; of the first stage of education",
      "基础的；初级的",
      "These are {elementary} questions; any beginner can answer them.|scholastic numerate | She teaches at an {elementary} school.|illiterate educated | Adding 2 and 2 is {elementary} maths.|proficient scholastic",
      "basic advanced",
    ),
    word(
      "educated",
      "having learned a lot at school or university; based on some knowledge",
      "受过教育的；有根据的",
      "She is a highly {educated} woman with two degrees.|illiterate elementary | Her parents were {educated} at good universities.|illiterate numerate | If you don't know the answer, make an {educated} guess.|illiterate alphabetical",
      "learned illiterate",
    ),
    word(
      "scholastic",
      "to do with schools and studying",
      "学业的；学校的",
      "The school is proud of its {scholastic} record: top marks every year.|illiterate alphabetical | {Scholastic} achievement is not the only kind of success.|Alphabetical Illiterate | The award honors {scholastic} excellence.|alphabetical illiterate",
      "academic educated",
    ),
    word(
      "proficient",
      "skilled at something through practice",
      "熟练的；精通的",
      "She is {proficient} in English and French.|alphabetical elementary | You need to be {proficient} at typing for this job.|illiterate alphabetical | After a year of lessons he became quite {proficient} on the guitar.|illiterate alphabetical",
      "fluent skilled",
    ),
    word(
      "proficiency",
      "a high level of skill or ability",
      "熟练程度；精通",
      "The test measures your {proficiency} in English.|pedagogy truancy | A certificate of language {proficiency} is needed to study abroad.|truancy pedagogy | Her {proficiency} with computers impressed the interviewers.|truancy pedagogy",
      "fluency mastery",
    ),
    word(
      "illiterate illiteracy",
      "not able to read or write; knowing little about a subject",
      "不识字的；文盲的；外行的",
      "In the past, many farmers were {illiterate}: they could not read or write.|proficient scholastic | Today, being computer {illiterate} makes life difficult.|proficient numerate | Few adults in the country are still {illiterate}, thanks to free schools.|proficient numerate",
      "literate educated",
    ),
    word(
      "numerate",
      "able to understand and work with numbers",
      "有计算能力的",
      "To work in a bank you must be {numerate}, good with numbers.|illiterate alphabetical | Schools aim to make every child literate and {numerate}.|alphabetical illiterate | Readers who are {numerate} can spot a misleading graph.|alphabetical illiterate",
      "literate numerical",
    ),
    word(
      "alphabetical alphabetically",
      "arranged in the order of the letters of the alphabet",
      "按字母顺序的",
      "The names are listed in {alphabetical} order.|scholastic elementary | Put the words in {alphabetical} order, from A to Z.|numerate scholastic | The dictionary is {alphabetical}, so *apple* comes before *bread*.|numerate proficient",
      "numerical alphabet",
    ),
    word(
      "pedagogy",
      "the study of teaching and how people learn; a way of teaching",
      "教学法；教育学",
      "Good {pedagogy} starts from what learners already know.|truancy proficiency | The course teaches young teachers about {pedagogy}, the art of teaching.|truancy proficiency | Her {pedagogy} uses games to teach grammar.|truancy proficiency",
      "teaching curriculum",
    ),
    word(
      "truancy",
      "staying away from school without permission",
      "逃学；旷课",
      "{Truancy} means staying away from school without permission.|Pedagogy Proficiency | The school called his parents because of his {truancy}.|pedagogy proficiency | Rates of {truancy} fell when lessons became more interesting.|pedagogy proficiency",
      "absence pedagogy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Elementary* means basic, *educated* means having learned a lot, *scholastic* means to do with school, and *proficient* means skilled; *proficiency* is the skill itself.",
        "*elementary* 是基础的，*educated* 是受过教育的，*scholastic* 是学业的，*proficient* 是熟练的；*proficiency* 是熟练程度。",
      ),
      meaning: t(
        "*Illiterate* means unable to read or write; *numerate* means good with numbers; *alphabetical* means in the order of the letters; *pedagogy* is the art of teaching; *truancy* is staying away from school.",
        "*illiterate* 是不识字的；*numerate* 是有计算能力的；*alphabetical* 是按字母顺序的；*pedagogy* 是教学法；*truancy* 是逃学。",
      ),
      spell: t(
        "*Illiterate* has double l and *-ate*; *pedagogy* is PED · uh · goj · ee; *proficient* ends *-cient*.",
        "*illiterate* 有两个 l，以 *-ate* 结尾；*pedagogy* 读 PED · uh · goj · ee；*proficient* 以 *-cient* 结尾。",
      ),
    },
    notes: `
      elementary|questions for any beginner;a school for young children;2 and 2|elementary means basic or of the first stage; advanced means of a high level|elementary 是初级的；advanced 是高级的|scholastic=*scholastic questions* would be about school, not easy ones=scholastic 是学业的;numerate=questions aren't numerate, people are=numerate 是有计算能力的;illiterate=a school can't be illiterate=illiterate 是不识字的;educated=*an educated school* isn't the name of a kind of school=educated 是受过教育的;proficient=*proficient maths* isn't English=proficient 是熟练的|elementary school · elementary mistakes|*elementary* is el · uh · MEN · tuh · ree|*elementary* 读 el · uh · MEN · tuh · ree
      educated|a woman with two degrees;parents at good universities;a guess with some knowledge|educated means having learned a lot; intelligent means quick to understand|educated 是受过教育的；intelligent 是聪明的|illiterate=a woman with two degrees can read, and an illiterate guess isn't the phrase=illiterate 是不识字的;elementary=*a highly elementary woman* isn't English=elementary 是初级的;numerate=*were numerate at universities* isn't how we say they studied there=numerate 是有计算能力的;alphabetical=*an alphabetical guess* isn't English=alphabetical 是按字母顺序的|highly educated · an educated guess|*educated* comes from *educate*|*educated* 来自 *educate*
      scholastic|top marks every year;achievement at school;an award for excellence|scholastic is about school and study; educational is about teaching and learning in general|scholastic 是学业的；educational 是教育的|illiterate=top marks aren't an illiterate record=illiterate 是不识字的;alphabetical=marks aren't in the order of letters=alphabetical 是按字母顺序的;Alphabetical=achievement can't be in the order of letters=alphabetical 是按字母顺序的;Illiterate=*illiterate achievement* is a contradiction=illiterate 是不识字的|scholastic record · scholastic achievement|*scholastic* comes from *school*: skuh · LAS · tik|*scholastic* 与 *school* 同源
      proficient|English and French;typing;the guitar|proficient means skilled; fluent means speaking easily|proficient 是熟练的；fluent 是流利的|alphabetical=a person isn't alphabetical in a language=alphabetical 是按字母顺序的;elementary=*elementary in English* isn't English=elementary 是初级的;illiterate=a job needs skill at typing, not inability to read=illiterate 是不识字的|proficient in · proficient at|*proficient* ends *-cient*|*proficient* 以 *-cient* 结尾
      proficiency|a test of English;a certificate to study abroad;computers and interviewers|proficiency is a high level of skill; ability can be any level|proficiency 是熟练程度；ability 可以是任何水平|pedagogy=a test doesn't measure your art of teaching=pedagogy 是教学法;truancy=a test can't measure staying away from school in English=truancy 是逃学|language proficiency · proficiency in|*proficient* gives *proficiency*|*proficient* 派生 *proficiency*
      illiterate|farmers who could not read;being computer illiterate;adults and free schools|illiterate means unable to read or write; uneducated means without much schooling|illiterate 是不识字的；uneducated 是未受教育的|proficient=*could not read or write* is the opposite of skilled, and free schools reduce the unskilled=proficient 是熟练的;scholastic=farmers aren't scholastic=scholastic 是学业的;numerate=being good with numbers doesn't make life difficult=numerate 是有计算能力的|computer illiterate · illiterate adults|*il-* + *literate*: not able to read|*il-* 加 *literate*
      numerate|a bank;literate and numerate;a misleading graph|numerate means good with numbers; literate means able to read and write|numerate 是有计算能力的；literate 是识字的|illiterate=a bank needs people who can work, not people who can't read, and schools don't aim for illiteracy=illiterate 是不识字的;alphabetical=people aren't in the order of letters=alphabetical 是按字母顺序的|literate and numerate · highly numerate|*numerate* is NOO · muh · rut, from *number*|*numerate* 读 NOO · muh · rut
      alphabetical|names in a list;A to Z;apple before bread|alphabetical means in the order of letters; numerical means in the order of numbers|alphabetical 是按字母顺序的；numerical 是按数字顺序的|scholastic=*scholastic order* isn't English=scholastic 是学业的;elementary=*elementary order* isn't the order of A to Z=elementary 是初级的;numerate=a dictionary can't be good with numbers=numerate 是有计算能力的;proficient=a dictionary can't be skilled=proficient 是熟练的|alphabetical order · in alphabetical order|*alphabet* + *-ical*|*alphabet* 加 *-ical*
      pedagogy|starting from what learners know;the art of teaching;games for grammar|pedagogy is the art and study of teaching; a curriculum is what is taught|pedagogy 是教学法；curriculum 是课程|truancy=staying away from school doesn't start from what learners know=truancy 是逃学;proficiency=*good proficiency starts from what learners know* isn't the meaning, and her skill doesn't use games=proficiency 是熟练程度|modern pedagogy · the pedagogy of|*pedagogy* is PED · uh · goj · ee|*pedagogy* 读 PED · uh · goj · ee
      truancy|staying away without permission;a call to his parents;rates falling|truancy is staying away from school without permission; absence can be for any reason|truancy 是逃学；absence 是缺席|Pedagogy/pedagogy=the art of teaching doesn't mean staying away, and a school doesn't call parents about it=pedagogy 是教学法;Proficiency/proficiency=skill doesn't mean staying away, and rates of skill don't fall with better lessons=proficiency 是熟练程度|rates of truancy · play truant|a *truant* is a pupil who stays away|*truant* 是逃学的学生
    `,
  },
});

/** topics are the word topics of learning and school. */
export const topics: readonly TopicDef[] = [studying, schooling].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [studying, schooling].map((v) => v.batch);
