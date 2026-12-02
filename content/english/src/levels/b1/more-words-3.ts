// More words of B1, third part: the last senior required words of the Ministry of Education's list (curriculum
// §16.5) that no level taught, in topics placed in the B1 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const degree = vocabularyTopic({
  id: "b1-words-how-much-and-how-soon",
  title: t("How Much and How Soon", "程度和快慢"),
  summary: t(
    "Entirely and extremely; fortunately, frequently and immediately; further and to some extent; ought to; specific.",
    "完全地和极其；幸运地、经常和立即；更远和在某种程度上；应该；具体的。",
  ),
  intro: t(
    "I felt **extremely** ill, so **fortunately** my mother took me to the doctor **immediately**. 'You **ought** to rest,' the doctor said. 'Come back if you need **further** help.' These words say how much, how often and how soon.",
    "我觉得 **extremely**（极其）不舒服，**fortunately**（幸好）妈妈 **immediately**（立即）带我去看医生。医生说：“你 **ought** to（应该）休息。如需 **further**（更多的）帮助再来。”这些词说明程度、频率和快慢。",
  ),
  prerequisites: ["b1-words-linking-and-degree"],
  words: [
    word(
      "entirely",
      "completely; in every way",
      "完全地",
      "The house was {entirely} destroyed by the fire: nothing was left. | It's {entirely} your decision: I won't tell you what to do. | The meal was made {entirely} from vegetables, with no meat at all.",
      "frequently fortunately",
    ),
    word(
      "extremely",
      "very, very much",
      "极其",
      "It was {extremely} cold: minus 30 degrees. | She was {extremely} happy to win the gold medal.|frequently immediately | The road is {extremely} dangerous in winter, so drive slowly.|immediately further",
      "frequently fortunately",
    ),
    word(
      "fortunately",
      "luckily; used to say that something good happened",
      "幸运地",
      "I lost my wallet, but {fortunately} someone found it. | {Fortunately}, nobody was hurt in the accident.|Extremely Entirely | It started to rain, but {fortunately} we had umbrellas.|extremely frequently",
      "extremely entirely",
    ),
    word(
      "frequently",
      "often; many times",
      "经常",
      "The buses run {frequently}, every five minutes. | He is {frequently} late for class: three times this week.|entirely fortunately | These are the most {frequently} asked questions.|entirely extremely",
      "entirely extremely",
    ),
    word(
      "immediately",
      "at once, without waiting",
      "立即",
      "Call an ambulance {immediately}! | She answered the email {immediately}, within a minute. | If you feel ill, stop running {immediately}.",
      "frequently entirely",
    ),
    word(
      "further",
      "more; additional; at a greater distance",
      "更多的；更远地",
      "For {further} information, please call us. | I can't walk any {further}: my feet hurt. | The station is {further} away than I thought.|entirely extent",
      "extent entirely",
    ),
    word(
      "extent",
      "how large, important or serious something is",
      "程度；范围",
      "To some {extent} I agree with you, but not completely.|further option | We don't yet know the full {extent} of the damage.|further specific | To what {extent} is the story true?|further basis",
      "further option",
    ),
    word(
      "ought",
      "ought to: should; used to say what is right or sensible",
      "应该（ought to）",
      "You {ought} to see a doctor about that cough. | We {ought} to leave now, or we'll miss the train. | You {ought} not to drive so fast in the rain.",
      "should must",
      "should",
    ),
    word(
      "specific",
      "exact and clear; for one particular thing, not in general",
      "具体的；特定的",
      "Can you be more {specific}? What time exactly?|further entirely | This medicine is for a {specific} illness, not for every pain.|further extremely | Each room has a {specific} use: one for sleeping, one for working.|further entirely",
      "further entirely",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Frequently* is about how often, *immediately* about how soon, and *extremely* and *entirely* about how much. *Fortunately* tells you that the news is good. After *ought* comes *to*: *you ought to go*.",
        "*frequently* 说频率，*immediately* 说快慢，*extremely* 和 *entirely* 说程度。*fortunately* 表示消息是好的。*ought* 后面接 *to*：*you ought to go*。",
      ),
      meaning: t(
        "*Further* means more or farther, and *extent* is how large or serious something is: *to some extent*. *Specific* means exact, or for one thing only.",
        "*further* 是更多、更远，*extent* 是程度：*to some extent*（在某种程度上）。*specific* 是具体的、特定的。",
      ),
      spell: t(
        "*Immediately* has a double m, *extremely* keeps the e of *extreme*, and *ought* rhymes with *taught*.",
        "*immediately* 有两个 m，*extremely* 保留 *extreme* 的 e，*ought* 和 *taught* 押韵。",
      ),
    },
    notes: `
      entirely|a house with nothing left;your decision only;vegetables with no meat|entirely means completely; frequently means often|entirely 是完全地；frequently 是经常|frequently=frequently means often, but a house is destroyed only once=frequently 是经常，和完全不同;fortunately=fortunately means luckily, and losing a whole house is not lucky=fortunately 是幸运地|entirely different · entirely made of|*entirely* is *entire* + -ly|*entirely* 是 *entire* 加 -ly
      extremely|minus 30 degrees;winning a gold medal;a road in winter|extremely means very, very much; frequently means often|extremely 是极其；frequently 是经常|frequently=frequently means often, not how cold or how happy=frequently 是经常，不表示程度;fortunately=fortunately means luckily, and minus 30 is not lucky=fortunately 是幸运地;immediately=immediately means at once, not how happy or dangerous=immediately 是立即;further=further means more or farther, and we don't say *further dangerous*=further 是更远、更多|extremely cold · extremely important|*extremely* keeps the e of *extreme*: extreme + -ly|*extremely* 保留 *extreme* 的 e
      fortunately|a wallet someone found;nobody hurt in an accident;umbrellas in the rain|fortunately means luckily; extremely means very|fortunately 是幸运地；extremely 是极其|extremely/Extremely=extremely means very and goes before a word like *cold*, not before a whole good piece of news=extremely 是极其;entirely/Entirely=entirely means completely, not luckily=entirely 是完全地;frequently=frequently means often, not that something good happened=frequently 是经常|fortunately for me · but fortunately|*fortunately* is *fortunate* + -ly, and *unfortunately* is its opposite|*fortunately* 的反义词是 *unfortunately*
      frequently|buses every five minutes;late three times this week;questions people ask most|frequently means often; entirely means completely|frequently 是经常；entirely 是完全地|entirely=entirely means completely, not how often buses run or questions are asked=entirely 是完全地;extremely=extremely means very, not many times=extremely 是极其;fortunately=fortunately means luckily, and being late is not lucky=fortunately 是幸运地|frequently asked questions · visit frequently|*frequently* has qu, and ends in -ently|*frequently* 有 qu，以 -ently 结尾
      immediately|calling an ambulance;an answer within a minute;feeling ill while running|immediately means at once; frequently means often|immediately 是立即；frequently 是经常|frequently=frequently means often, but you call an ambulance once, at once=frequently 是经常;entirely=entirely means completely, not without waiting=entirely 是完全地|immediately after · leave immediately|*immediately* has a double m and ends in -ately|*immediately* 有两个 m，以 -ately 结尾
      further|more information;tired feet;a station far away|further means more or farther; extent means how big or serious something is|further 是更多、更远；extent 是程度|extent=extent is a noun about how big or serious something is, not *more* or *farther*=extent 是名词，表示程度;entirely=entirely means completely, and we don't say *any entirely* or *entirely away*=entirely 是完全地|further information · any further|*further* has ur twice in its sound: FUR · ther|*further* 读作 FUR · ther
      extent|agreeing but not completely;damage not yet known;how true a story is|extent means how large or serious something is; further means more or farther|extent 是程度；further 是更多、更远|further=further means more or farther, and we say *to some extent*, not *to some further*=further 是更远、更多;option=an option is a choice, not how far you agree=option 是选择;specific=specific means exact, and it is not a noun after *the full*=specific 是具体的，不是名词;basis=a basis is the starting facts, and we ask *to what extent*, not *to what basis*=basis 是基础|to some extent · the extent of|*extent* is *ex* + *tent*: ex · TENT|*extent* 是 ex 加 tent
      ought|seeing a doctor;leaving now for the train;driving fast in the rain|*ought to* means *should*, and it always has *to* after *ought*; *should* and *must* take no *to*|ought to 意为“应该”，ought 后总有 to；should、must 后不加 to|should=*should* means the same, but we say *should see*, not *should to see*=should 后不加 to;must=*must* is stronger, and we say *must leave*, not *must to leave*=must 语气更强，且不接 to|ought to · ought not to|*ought* has ough said like *or*: it rhymes with *taught*|*ought* 的 ough 读 or，和 *taught* 押韵
      specific|asking what time exactly;medicine for one illness;a use for each room|specific means exact or for one particular thing; general means for most things|specific 是具体的、特定的；general 是一般的|further=further means more or farther, and we don't say *be more further*=further 是更多、更远;entirely=entirely means completely, and it is not an adjective before *use*=entirely 是副词，完全地;extremely=extremely means very, and it is not an adjective before *illness*=extremely 是副词，极其|a specific time · be more specific|*specific* has c twice, said s then k: spe · CI · fic|*specific* 的两个 c 先读 s 后读 k
    `,
  },
});

const plans = vocabularyTopic({
  id: "b1-words-plans-and-choices",
  title: t("Plans and Choices", "计划和选择"),
  summary: t(
    "Intending and desiring; options, arrangements and guidelines; annual, formal and limited; attracting.",
    "打算和渴望；选择、安排和准则；每年的、正式的和有限的；吸引。",
  ),
  intro: t(
    "Our school's **annual** art show **attracts** hundreds of visitors. There is **limited** space, so we follow clear **guidelines**: each class has two **options**, and we make all the **arrangements** in advance. These words help you talk about plans and choices.",
    "我们学校 **annual**（一年一度的）画展 **attracts**（吸引）几百位参观者。场地 **limited**（有限），所以我们遵守清楚的 **guidelines**（准则）：每班有两个 **options**（选择），所有 **arrangements**（安排）都提前做好。这些词帮你谈论计划和选择。",
  ),
  prerequisites: ["b1-words-plans-and-trade"],
  words: [
    word(
      "intend intends intended intending",
      "to plan or mean to do something",
      "打算；意图",
      "I {intend} to study medicine at university.|attract gather | What do you {intend} to do after you leave school?|attract gather | The book is {intended} for children aged 8 to 12.|attracted gathered",
      "attract gather",
    ),
    word(
      "desire desires desired",
      "a strong wish to have or do something",
      "渴望；欲望",
      "She has a strong {desire} to travel the world.|option guideline | Her {desire} to win made her train every day.|option arrangement | I have no {desire} to go out in this rain.|guideline arrangement",
      "option guideline",
    ),
    word(
      "option options",
      "a thing that you can choose",
      "选择；选项",
      "We have three {options}: the bus, a taxi or walking.|desires guidelines | Taking the train is the cheapest {option}.|desire guideline | You have the {option} of paying now or later.|desire guideline",
      "desire guideline",
      "choice",
    ),
    word(
      "arrangement arrangements",
      "a plan for how something will happen; things put in a pleasing order",
      "安排；布置",
      "We made {arrangements} to meet at the station at six.|options guidelines | The flower {arrangement} on the table was beautiful.|option guideline | Travel {arrangements}, such as tickets and hotels, are made by the office.|desires guidelines",
      "option guideline",
    ),
    word(
      "guideline guidelines",
      "a piece of advice or a rule on how to do something",
      "指导方针；准则",
      "The school has clear {guidelines} on using phones in class.|desires options | Follow these {guidelines} to keep your password safe.|desires arrangements | Health {guidelines} say adults should walk for 30 minutes a day.|desires options",
      "desire option",
    ),
    word(
      "annual",
      "happening once a year; for one year",
      "每年的；年度的",
      "The school holds an {annual} sports day every June. | His {annual} salary is 100,000 yuan. | The festival is an {annual} event, held each spring.",
      "formal limited",
    ),
    word(
      "formal",
      "serious and official; following the correct rules",
      "正式的",
      "You should wear {formal} clothes, like a suit, to the interview. | Write a {formal} letter to the manager, not a chat message. | 'Dear Sir' is a {formal} way to start a letter.",
      "annual limited",
    ),
    word(
      "limited",
      "small in number or amount; not much",
      "有限的",
      "There are only a {limited} number of seats, so book early. | We have {limited} time, so let's start now. | The museum has {limited} space, so it can't show all its paintings.",
      "annual formal",
    ),
    word(
      "attract attracts attracted attracting",
      "to make people or animals come to something or want it",
      "吸引",
      "The Great Wall {attracts} millions of tourists every year.|intends desires | Bright flowers {attract} bees.|intend desire | The new shop {attracted} a lot of customers on its first day.|intended desired",
      "intend desire",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *intend* is to plan to do something yourself, but to *attract* is to make others come. A *desire* is a strong wish, an *option* a choice, an *arrangement* a plan and a *guideline* a piece of advice.",
        "*intend* 是自己打算做某事，*attract* 是吸引别人来。*desire* 是渴望，*option* 是选择，*arrangement* 是安排，*guideline* 是指导。",
      ),
      meaning: t(
        "*Annual* means once a year, *formal* means serious and official, and *limited* means small in amount.",
        "*annual* 是每年的，*formal* 是正式的，*limited* 是有限的。",
      ),
      spell: t(
        "*Annual* has a double n, *attract* a double t, and *arrangement* a double r.",
        "*annual* 有两个 n，*attract* 有两个 t，*arrangement* 有两个 r。",
      ),
    },
    notes: `
      intend|studying medicine;plans after school;a book for children 8 to 12|to intend is to plan to do something; to attract is to make people come|intend 是打算；attract 是吸引|attract/attracted=to attract is to make people want to come, not to plan to study=attract 是吸引;gather/gathered=to gather is to come together or collect, not to plan or mean=gather 是聚集|intend to · be intended for|*intend* has *tend* in it: in · TEND|*intend* 里有 *tend*
      desire|travelling the world;training every day to win;staying in from the rain|a desire is a strong wish; an option is one of several choices|desire 是渴望；option 是选择|option=an option is one of several choices, not a strong wish to travel or win=option 是选择，不是渴望;guideline=a guideline is advice on how to do something, not a wish=guideline 是指导方针;arrangement=an arrangement is a plan for how something will happen, not a wish to win=arrangement 是安排|a strong desire · the desire to|*desire* ends in -ire: de · SIRE|*desire* 以 -ire 结尾
      option|bus, taxi or walking;the cheapest way;paying now or later|an option is a thing you can choose; a desire is a strong wish|option 是选择；desire 是渴望|desire/desires=a desire is a strong wish, and we don't call the bus a desire=desire 是渴望;guideline/guidelines=a guideline is advice on how to act, not one of several ways to travel=guideline 是指导方针|have the option of · the best option|*option* ends in -tion: OP · tion|*option* 以 -tion 结尾
      arrangement|meeting at the station at six;flowers on a table;tickets and hotels|an arrangement is a plan for how something will happen; an option is a choice|arrangement 是安排；option 是选择|option/options=an option is one choice, but you make arrangements, not options, to meet=option 是选择;guideline/guidelines=a guideline is advice, not flowers on a table or a meeting plan=guideline 是指导方针;desire/desires=a desire is a wish, not tickets and hotels=desire 是渴望|make arrangements · a flower arrangement|*arrangement* is *arrange* + -ment, with a double r|*arrangement* 是 *arrange* 加 -ment，有两个 r
      guideline|phones in class;keeping a password safe;walking 30 minutes a day|a guideline is advice or a rule on how to do something; a desire is a wish|guideline 是指导方针；desire 是渴望|desire/desires=desires are wishes, and you don't follow wishes to keep a password safe=desire 是渴望;option/options=options are choices, not rules that say what adults should do=option 是选择;arrangement/arrangements=arrangements are plans for an event, not advice on phones=arrangement 是安排|follow the guidelines · clear guidelines|*guideline* is *guide* + *line*|*guideline* 是 *guide* 加 *line*
      annual|a sports day every June;pay for one year;a festival each spring|annual means once a year or for a year; formal means serious and official|annual 是每年的；formal 是正式的|formal=formal means serious and official, not every June or each spring=formal 是正式的;limited=limited means small in amount, not once a year=limited 是有限的|an annual event · annual salary|*annual* has a double n, from the Latin for year|*annual* 有两个 n
      formal|a suit for an interview;a letter to a manager;starting with 'Dear Sir'|formal means serious and official; informal means relaxed, as with friends|formal 是正式的；informal 是非正式的|annual=annual means once a year, not the kind of clothes for an interview=annual 是每年的;limited=limited means small in amount, not serious and official=limited 是有限的|formal clothes · a formal letter|*formal* is *form* + -al, and *informal* is its opposite|*formal* 的反义词是 *informal*
      limited|few seats;little time;not enough space for all the paintings|limited means small in amount; annual means once a year|limited 是有限的；annual 是每年的|annual=annual means once a year, not a small number of seats=annual 是每年的;formal=formal means serious and official, not a small amount of time=formal 是正式的|limited time · a limited number of|*limited* is *limit* + -ed, with one t|*limited* 是 *limit* 加 -ed，只有一个 t
      attract|millions of tourists;bees and flowers;customers on the first day|to attract is to make people come or want something; to intend is to plan|attract 是吸引；intend 是打算|intend/intended/intends=to intend is to plan to do something yourself, not to make tourists or bees come=intend 是打算;desire/desired/desires=to desire is to want something strongly, but flowers don't want bees=desire 是渴望|attract tourists · attract attention|*attract* has a double t: at · TRACT|*attract* 有两个 t
    `,
  },
});

const bases = vocabularyTopic({
  id: "b1-words-bases-figures-and-images",
  title: t("Bases, Figures and Images", "基础、数字和图像"),
  summary: t(
    "Bases and bases of ideas; addition and advance; existing; figures, images and lengths; broad.",
    "底座和基础；加法和前进；存在；数字、图像和长度；宽阔的。",
  ),
  intro: t(
    "The film is **based** on a true story. Look at the **figures**: the bridge is 500 meters in **length**, and the river is very **broad**. In **addition**, there are old **images** of the city before the bridge **existed**. These words help you talk about how things are built and measured.",
    "这部电影 **based** on（根据）真实故事。看这些 **figures**（数字）：桥 **length**（长度）500 米，河很 **broad**（宽）。**In addition**（此外），还有桥 **existed**（存在）之前城市的旧 **images**（图像）。这些词帮你谈论事物如何建成和测量。",
  ),
  prerequisites: ["b1-words-numbers-and-amounts"],
  words: [
    word(
      "base bases based basing",
      "the bottom part of something; a main place where an army or a company works; to use as a starting point",
      "底部；基地；以……为基础",
      "The lamp has a heavy {base}, so it won't fall over.|basis length | The army has a {base} near the coast.|basis length | The film is {based} on a true story.|added existed",
      "basis length",
    ),
    word(
      "basis",
      "the facts or ideas from which something develops; the way something is regularly done",
      "基础；根据",
      "Trust is the {basis} of a good friendship.|length image | Rice is the {basis} of many Asian meals.|length image | We meet on a weekly {basis}, every Monday.|base length",
      "length image",
    ),
    word(
      "addition additions",
      "adding numbers together; something that is added",
      "加法；增加的人或物",
      "Children learn {addition} before they learn to divide.|figure image | In {addition} to English, she speaks French and Spanish.|base basis | The new baby is a happy {addition} to the family.|length basis",
      "figure image",
    ),
    word(
      "advance advances advancing",
      "to move forward; with *in*: before the time when something happens",
      "前进；预先（in advance）",
      "Book your tickets in {advance}, because they sell out quickly.|addition basis | The soldiers began to {advance} slowly towards the city.|exist base | Please pay one month's rent in {advance}.|addition basis",
      "addition basis",
    ),
    word(
      "exist exists existed existing",
      "to be real; to be present in the world",
      "存在",
      "Do ghosts really {exist}?|advance base | Dinosaurs {existed} millions of years ago.|based added | This kind of bird no longer {exists}: it died out.|advances bases",
      "advance base",
    ),
    word(
      "figure figures",
      "a number; an important person; the shape of a person's body",
      "数字；人物；身材",
      "Sales {figures} rose by 10% this year.|images lengths | Confucius is an important {figure} in Chinese history.|image length | I can't read the last {figure}: is it a 7 or a 1?|image length",
      "image length",
    ),
    word(
      "image images",
      "a picture, especially on a screen or in the mind; the idea people have of someone or something",
      "图像；形象",
      "The camera takes clear {images} even at night.|lengths bases | The company wants to improve its {image} after the bad news.|length basis | Look at the {image} on the screen and describe it.|length basis",
      "length basis",
    ),
    word(
      "length lengths",
      "how long something is from one end to the other; how long something lasts",
      "长度；时长",
      "The {length} of the bridge is 500 meters.|image basis | She swam the {length} of the pool without stopping.|image figure | The film is two hours in {length}.|image base",
      "image basis",
    ),
    word(
      "broad broader broadest",
      "wide; covering many different things",
      "宽阔的；广泛的",
      "The river is very {broad} here: two kilometers from side to side.|specific limited | He is tall, with {broad} shoulders.|specific limited | The course covers a {broad} range of subjects, from art to science.|annual formal",
      "specific limited",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *base* is a real bottom part or place, but a *basis* is the idea something is built on. *In addition* means as well, and *in advance* means before. To *exist* is to be real.",
        "*base* 是实际的底座或基地，*basis* 是抽象的基础。*in addition* 是此外，*in advance* 是提前。*exist* 是存在。",
      ),
      meaning: t(
        "A *figure* is a number or an important person, an *image* is a picture, and *length* is how long something is. *Broad* means wide.",
        "*figure* 是数字或人物，*image* 是图像，*length* 是长度。*broad* 是宽阔的。",
      ),
      spell: t(
        "*Addition* has a double d, *exist* has x said like gz, and *length* is the noun of *long*.",
        "*addition* 有两个 d，*exist* 的 x 读 gz，*length* 是 *long* 的名词。",
      ),
    },
    notes: `
      base|a heavy lamp;an army near the coast;a film from a true story|a base is a bottom part or a main place, and *based on* means coming from; a basis is the facts or ideas that something comes from|base 是底部、基地；basis 是基础|basis=a basis is an idea or facts something grows from, not the bottom of a lamp or an army's place=basis 是抽象的基础;length=length is how long something is, not a part of a lamp=length 是长度;add/added=*added on* doesn't say where a story comes from=add 是添加;exist/existed=*existed on a story* is not English=exist 是存在|based on · an army base|*base* rhymes with *case* and *face*|*base* 和 *case*、*face* 押韵
      basis|trust and friendship;rice in Asian meals;meeting every Monday|a basis is the main idea or thing something is built on; a base is a bottom part or a place|basis 是基础；base 是底部、基地|base=a base is a bottom part or a place, and we say *on a weekly basis*=base 是具体的底座或基地;length=length is how long something is, not what a friendship is built on=length 是长度;image=an image is a picture, not what meals are built on=image 是图像|on a daily basis · the basis of|*basis* has the plural *bases*, said BAY · seez|*basis* 的复数是 *bases*
      addition|learning before dividing;English and more languages;a new baby|addition is adding numbers, and *in addition to* means as well as; a figure is a number|addition 是加法、增加；figure 是数字|figure=a figure is one number, but children learn adding, not *a figure*, before dividing=figure 是数字;image=an image is a picture, not a way of working with numbers=image 是图像;base=*in base to* is not English: say *in addition to*=base 是底部;basis=*in basis to* is not English=basis 是基础;length=length is how long something is, not a new person in a family=length 是长度|in addition to · a new addition|*addition* is *add* + -ition, with a double d|*addition* 是 *add* 加 -ition，有两个 d
      advance|booking tickets early;soldiers moving toward a city;paying rent before the month|to advance is to move forward, and *in advance* means before; *in addition* means as well|advance 是前进，in advance 是预先；in addition 是此外|addition=*in addition* means as well, not before the time=in addition 是此外，不是提前;basis=*in basis* is not English=basis 是基础;exist=to exist is to be, and soldiers can't *begin to exist* towards a city=exist 是存在;base=*to base* means to use as a starting point, not to move forward=base 是以……为基础|in advance · advance towards|*advance* ends in -ance: ad · VANCE|*advance* 以 -ance 结尾
      exist|ghosts;dinosaurs millions of years ago;a bird that died out|to exist is to be real or to be in the world; to advance is to move forward|exist 是存在；advance 是前进|advance/advances=to advance is to move forward, not to be real=advance 是前进;base/bases/based=to base is to use as a starting point, and it needs *on* after it=base 是以……为基础;add/added=to add is to put more, not to be alive long ago=add 是添加|still exist · no longer exist|*exist* has x said like gz: ig · ZIST|*exist* 的 x 读 gz
      figure|sales rising by 10%;Confucius;a 7 or a 1|a figure is a number, an important person or a body shape; an image is a picture|figure 是数字、人物；image 是图像|image/images=an image is a picture, not a number that rises or a 7=image 是图像;length/lengths=length is how long something is, not an important person=length 是长度|sales figures · a public figure|*figure* ends in -ure: FIG · ure|*figure* 以 -ure 结尾
      image|a camera at night;a company after bad news;something on a screen to describe|an image is a picture, or the idea people have of someone; length is how long something is|image 是图像、形象；length 是长度|length/lengths=length is how long something is, not a picture a camera takes=length 是长度;basis=a basis is the idea something grows from, not a picture on a screen=basis 是基础;base/bases=a base is a bottom part, not a picture=base 是底部|a clear image · improve its image|*image* has a said like i: IM · ij|*image* 的 a 读 i
      length|a bridge of 500 meters;swimming the pool;a film of two hours|length is how long something is; an image is a picture|length 是长度；image 是图像|image=an image is a picture, not how many meters a bridge is=image 是图像;basis=a basis is the idea something comes from, not 500 meters=basis 是基础;figure=a figure is a number or person, and you swim the length, not the figure, of a pool=figure 是数字、人物;base=a base is a bottom part, not how long a film lasts=base 是底部|the length of · in length|*length* is the noun of *long*: long → length|*length* 是 *long* 的名词
      broad|a river two kilometers wide;tall with big shoulders;art to science|broad means wide or covering many things; specific means about one exact thing|broad 是宽阔的、广泛的；specific 是具体的|specific=specific means about one exact thing, not wide from side to side=specific 是具体的;limited=limited means small, not wide shoulders or many subjects=limited 是有限的;annual=annual means once a year, not many subjects=annual 是每年的;formal=formal means serious and official, not covering art to science=formal 是正式的|broad shoulders · a broad range|*broad* has oa said like *or*: it rhymes with *road*? No, with *lord*|*broad* 的 oa 读 or，和 *lord* 押韵
    `,
  },
});

const publicLife = vocabularyTopic({
  id: "b1-words-people-and-public-life",
  title: t("People and Public Life", "人和公共生活"),
  summary: t(
    "Addicts and affairs; failure and defence; gathering; former, external and passive; sex on a form.",
    "上瘾者和事务；失败和防御；聚集；以前的、外部的和被动的；表格上的性别。",
  ),
  intro: t(
    "A crowd **gathered** to hear the **former** minister of foreign **affairs**. She spoke about **defence**, and said that **failure** is part of learning. These words help you talk about people and public life.",
    "一群人 **gathered**（聚集）来听 **former**（前任）外交 **affairs**（事务）部长讲话。她谈到 **defence**（国防），还说 **failure**（失败）是学习的一部分。这些词帮你谈论人和公共生活。",
  ),
  prerequisites: ["b1-words-government-and-society"],
  words: [
    word(
      "addict addicts",
      "a person who cannot stop doing or taking something",
      "上瘾者；迷",
      "He's a computer game {addict}: he plays all night. | Doctors help drug {addicts} to stop.|affairs failures | My sister is a TV {addict}: she watches it all day.|affair failure",
      "affair failure",
    ),
    word(
      "affair affairs",
      "an event or a matter, especially of public interest",
      "事务；事情",
      "The minister of foreign {affairs} visited China.|addicts failures | Current {affairs} are the important events in the news now.|addicts failures | The wedding was a big family {affair}.|addict failure",
      "addict failure",
    ),
    word(
      "failure failures",
      "not succeeding; a stop in working",
      "失败；故障",
      "The plan was a complete {failure}: nothing worked. | {Failure} is part of learning, so don't give up.|Defence Affair | The crash was caused by engine {failure}.|affair defence",
      "affair addict",
    ),
    word(
      "defence defense defences defenses",
      "protecting against attack; the players in a team who try to stop goals",
      "防御；防守",
      "The country spends a lot of money on {defence}.|failure affair | Our team's {defense} was strong: we didn't let in a goal.|affair addict | Exercise is a good {defence} against illness.|failure affair",
      "failure affair",
    ),
    word(
      "gather gathers gathered",
      "to come together in a group; to collect things",
      "聚集；收集",
      "A crowd {gathered} to watch the street dancers.|intended existed | We {gathered} wood to make a fire.|existed intended | The whole family {gathers} for dinner at Spring Festival.|exists intends",
      "exist intend",
    ),
    word(
      "former",
      "earlier; that used to be something but is not now",
      "以前的；前任的",
      "He met his {former} teacher at the station. | The {former} president gave a speech at the university. | The museum is in a {former} factory.",
      "external passive",
    ),
    word(
      "external",
      "on the outside; coming from outside",
      "外部的",
      "The {external} walls of the house are painted white.|former passive | This cream is for {external} use only: don't eat it.|former passive | The company asked an {external} expert for advice.|passive annual",
      "former passive",
    ),
    word(
      "passive",
      "accepting what happens without acting; in grammar, with the subject that receives the action",
      "被动的",
      "Don't be {passive} in class: ask questions! | In the sentence 'The cake was eaten', the verb is {passive}. | Watching TV is a {passive} activity, but playing sport is active.",
      "former external",
    ),
    word(
      "sex sexes",
      "being male or female",
      "性别",
      "Please write your name, age and {sex} on the form. | Animals of both {sexes} take care of the babies.|affairs addicts | The doctor can tell the {sex} of a baby before it is born.|failure affair",
      "affair addict",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *addict* is a person, an *affair* is a matter, *failure* is not succeeding and *defence* is protection. To *gather* is to come together or collect.",
        "*addict* 是人，*affair* 是事情，*failure* 是失败，*defence* 是防御。*gather* 是聚集或收集。",
      ),
      meaning: t(
        "*Former* means that used to be, *external* means on the outside, and *passive* means not acting. *Sex* on a form means male or female.",
        "*former* 是以前的，*external* 是外部的，*passive* 是被动的。表格上的 *sex* 是性别。",
      ),
      spell: t(
        "*Defence* is British and *defense* American; *affair* has a double f and *passive* a double s.",
        "*defence* 是英式拼法，*defense* 是美式；*affair* 有两个 f，*passive* 有两个 s。",
      ),
    },
    notes: `
      addict|playing games all night;doctors helping drug users;watching TV all day|an addict is a person who cannot stop doing something; a failure is not succeeding|addict 是上瘾者；failure 是失败|affair/affairs=an affair is an event or a matter, not a person who plays all night=affair 是事务;failure/failures=a failure is not succeeding, not a person who watches TV all day=failure 是失败|a game addict · drug addicts|*addict* has a double d: AD · dict|*addict* 有两个 d
      affair|a minister visiting China;events in the news;a family wedding|an affair is an event or a matter; an addict is a person who can't stop something|affair 是事务、事情；addict 是上瘾者|addict/addicts=an addict is a person, not a matter that a minister deals with=addict 是上瘾者;failure/failures=a failure is not succeeding, not events in the news or a wedding=failure 是失败|foreign affairs · current affairs|*affair* has a double f and ends in -air|*affair* 有两个 f，以 -air 结尾
      failure|a plan where nothing worked;not giving up;a crash and an engine|failure is not succeeding or not working; success is the opposite|failure 是失败；success 是成功|affair=an affair is an event or matter, not a plan that didn't work=affair 是事务;addict=an addict is a person, not a plan=addict 是上瘾者;defence/Defence=defence is protecting against attack, not part of learning or a broken engine=defence 是防御|a complete failure · engine failure|*failure* is *fail* + -ure|*failure* 是 *fail* 加 -ure
      defence|money a country spends;a team with no goals let in;exercise against illness|defence is protecting against attack; failure is not succeeding|defence 是防御；failure 是失败|failure=failure is not succeeding, but a country doesn't spend money on it, and exercise doesn't fail against illness=failure 是失败;affair=an affair is a matter or an event, not a team's players or protection=affair 是事务;addict=an addict is a person who can't stop, not the players who stop goals=addict 是上瘾者|national defence · defence against|*defence* is British and *defense* American, from *defend*|*defence* 是英式拼法，*defense* 是美式
      gather|a crowd watching dancers;wood for a fire;family dinner at Spring Festival|to gather is to come together or collect; to exist is to be real|gather 是聚集、收集；exist 是存在|exist/existed/exists=to exist is to be real, not to come together or collect wood=exist 是存在;intend/intended/intends=to intend is to plan, and it needs *to do* after it=intend 是打算|gather together · gather wood|*gather* has th like *father*: GA · ther|*gather* 的 th 和 *father* 一样
      former|a teacher from before;a president who no longer leads;a museum in an old factory|former means that used to be; external means on the outside|former 是以前的；external 是外部的|external=external means on the outside, not from the past=external 是外部的;passive=passive means not acting, not a teacher you used to have=passive 是被动的|former president · a former teacher|*former* comes from *fore*, meaning before|*former* 来自 *fore*（之前）
      external|walls of a house;cream not to eat;an expert from outside|external means on or from the outside; internal means inside|external 是外部的；internal 是内部的|former=former means that used to be, not on the outside of a house=former 是以前的;passive=passive means not acting, not the outside walls=passive 是被动的;annual=annual means once a year, not from outside the company=annual 是每年的|external walls · for external use|*external* is *ex-* (out) + *ternal*|*external* 的 *ex-* 意为“外”
      passive|asking questions in class;a cake that was eaten;watching TV|passive means not acting; active means doing things|passive 是被动的；active 是主动的、活跃的|former=former means that used to be, not not acting in class=former 是以前的;external=external means on the outside, not about a verb or watching TV=external 是外部的|the passive voice · a passive activity|*passive* has a double s and ends in -ive|*passive* 有两个 s，以 -ive 结尾
      sex|name, age and this on a form;both male and female animals;a baby before it is born|sex means being male or female; age is how old you are|sex 是性别；age 是年龄|affair/affairs=an affair is a matter or event, not male or female=affair 是事务;addict/addicts=an addict is a person who can't stop, not male or female=addict 是上瘾者;failure=failure is not succeeding, not whether a baby is a boy or a girl=failure 是失败|both sexes · male or female sex|*sex* ends in x, and its plural is *sexes*|*sex* 以 x 结尾，复数 *sexes*
    `,
  },
});

/** topics are the word topics this file adds to B1. */
export const topics: readonly TopicDef[] = [degree, plans, bases, publicLife].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [degree, plans, bases, publicLife].map((v) => v.batch);
