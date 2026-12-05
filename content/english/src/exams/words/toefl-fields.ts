// TOEFL words of fields: the adverbs that name the field a claim belongs to, and the words of the body, change and
// expertise, which TOEFL lectures and passages use and no level up to B2 teaches (docs/english-curriculum.md §6.7).
// Chosen from the New Academic Word List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const fields = vocabularyTopic({
  id: "toefl-words-fields-1",
  title: t("TOEFL Words: Fields, 1", "托福词汇：领域（一）"),
  summary: t(
    "In which field: economically, genetically, historically, politically, socially, statistically, locally, traditionally and formally.",
    "从哪个领域说：经济上、遗传上、历史上、政治上、社交上、统计上、本地、传统上和正式地。",
  ),
  intro: t(
    "Academic writers say in which field something is true. **Economically** is about money and trade, **genetically** about genes, **historically** about the past, **politically** about government, **socially** about people together, and **statistically** about numbers. **Locally** is in the nearby area, **traditionally** is as it has long been done, and **formally** is officially, or in a serious way.",
    "学术写作常说明某事在哪个领域成立。**economically**（经济上）关乎金钱与贸易，**genetically**（遗传上）关乎基因，**historically**（历史上）关乎过去，**politically**（政治上）关乎政府，**socially**（社交上；社会上）关乎人与人，**statistically**（统计上）关乎数字。**locally**（在本地）是在附近，**traditionally**（传统上）是一直以来的做法，**formally**（正式地）是官方的或郑重的。",
  ),
  prerequisites: ["b2-words-politics", "exam-words-manner-and-comment-1"],
  words: [
    word(
      "economically",
      "in a way that is about money, trade and industry",
      "经济上",
      "The country grew {economically} after the new port opened.|genetically formally | The region is {economically} poor but rich in culture.|genetically statistically | Many young people are not yet {economically} independent.|genetically traditionally",
      "genetically formally",
    ),
    word(
      "genetically",
      "in a way that is about genes, passed from parents to children",
      "遗传上；基因上",
      "Eye colour is {genetically} passed from parents to children.|politically formally | {Genetically} modified crops can resist insects.|socially locally | Identical twins are {genetically} the same.|economically formally",
      "politically formally",
    ),
    word(
      "historically",
      "in the past, or in a way that is about history",
      "历史上；从历史角度",
      "{Historically}, the town was an important port.|statistically formally | The building is {historically} important, so it can't be knocked down.|genetically formally | The film is {historically} accurate, with real dates and places.|genetically locally",
      "statistically formally",
    ),
    word(
      "politically",
      "in a way that is about government and power",
      "政治上",
      "The country is {politically} stable, with peaceful elections.|genetically statistically | Young people are becoming more {politically} active.|genetically statistically | The question is {politically} sensitive, so the minister avoided it.|genetically locally",
      "genetically statistically",
    ),
    word(
      "socially",
      "in a way that is about being with other people, or about society",
      "社交上；社会上",
      "Some shy students find it hard to mix {socially}.|genetically statistically | Smoking is less {socially} acceptable than it used to be.|genetically formally | Team sports help children develop {socially}.|statistically formally",
      "genetically statistically",
    ),
    word(
      "statistically",
      "in a way that is about numbers and data",
      "统计上",
      "The difference between the two groups was {statistically} significant.|traditionally formally | {Statistically}, flying is safer than driving.|formally locally | The data were analysed {statistically} on a computer.|traditionally socially",
      "traditionally formally",
    ),
    word(
      "locally",
      "in or near the place where you are",
      "在本地；在当地",
      "We buy fruit that is grown {locally}.|genetically formally | The festival is famous {locally} but unknown abroad.|statistically politically | Think globally, act {locally}.|formally genetically",
      "genetically formally",
    ),
    word(
      "traditionally",
      "in the way that has been done for a long time",
      "传统上；按照惯例",
      "{Traditionally}, families eat dumplings at Spring Festival.|statistically genetically | The dance is {traditionally} performed at weddings.|genetically statistically | Boys and girls were {traditionally} taught in separate schools.|economically genetically",
      "statistically genetically",
    ),
    word(
      "formally",
      "officially; in a serious, correct way, not casual",
      "正式地",
      "The new library will be {formally} opened by the mayor.|genetically statistically | For a job interview, dress {formally}.|genetically locally | She was {formally} trained as a nurse.|genetically economically",
      "genetically statistically",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: *genetically* modified, *statistically* significant, *politically* stable, grown *locally*, dress *formally*.",
        "有些用在固定说法里：*genetically* modified、*statistically* significant、*politically* stable、grown *locally*、dress *formally*。",
      ),
      meaning: t(
        "Each names a field: money is *economically*, genes *genetically*, the past *historically*, government *politically*, numbers *statistically*.",
        "每个词说明一个领域：金钱是 *economically*，基因是 *genetically*，过去是 *historically*，政府是 *politically*，数字是 *statistically*。",
      ),
      spell: t(
        "Words in *-ic* add *-ally*: *economically*, *genetically*, *historically*, *politically*; words in *-al* add *-ly*: *locally*, *formally*.",
        "以 *-ic* 结尾的词加 *-ally*：*economically*、*genetically*、*historically*、*politically*；以 *-al* 结尾的词加 *-ly*：*locally*、*formally*。",
      ),
    },
    notes: `
      economically|a new port;a poor region;young people and money|economically means about money and trade; culturally means about art and customs|economically 是经济上；culturally 是文化上|genetically=*grew genetically* or *genetically poor* isn't about a port or money=genetically 是遗传上;formally=*grew formally after the port opened* isn't English=formally 是正式地;statistically=*statistically poor but rich in culture* isn't the contrast=statistically 是统计上;traditionally=*not yet traditionally independent* isn't about earning=traditionally 是传统上|economically independent · grow economically|*economically* adds *-ally* to *economic*|*economically* 是 *economic* 加 *-ally*
      genetically|eye colour;crops and insects;identical twins|genetically means by genes; environmentally means by the world around|genetically 是遗传上；environmentally 是环境上|politically=*politically passed from parents* isn't English=politically 是政治上;formally=*formally passed from parents* or *formally the same* isn't about genes=formally 是正式地;socially=*socially modified crops* is not said in English=socially 是社会上;locally=*locally modified crops* isn't the set phrase=locally 是本地;economically=*twins are economically the same* isn't about genes=economically 是经济上|genetically modified · genetically the same|*genetically* adds *-ally* to *genetic*|*genetically* 是 *genetic* 加 *-ally*
      historically|a port town;an old building;a film with real dates|historically means about the past; currently means now|historically 是历史上；currently 是目前|statistically=*Statistically, the town was a port* isn't about numbers=statistically 是统计上;formally=*Formally, the town was a port* or *formally important* isn't about the past=formally 是正式地;genetically=*genetically important* or *genetically accurate* isn't English=genetically 是遗传上;locally=*locally accurate with real dates* is not said in English=locally 是本地|historically important · historically accurate|*historically* adds *-ally* to *historic*|*historically* 是 *historic* 加 *-ally*
      politically|peaceful elections;active young people;a minister|politically means about government; personally means about yourself|politically 是政治上；personally 是个人地|genetically=*genetically stable with elections* or *genetically active* isn't English=genetically 是遗传上;statistically=*statistically stable, with peaceful elections* or *statistically active* is not said in English=statistically 是统计上;locally=*locally sensitive, so the minister avoided it* isn't the point=locally 是本地|politically active · politically sensitive|*politically* adds *-ally* to *politic*|*politically* 是 *politic* 加 *-ally*
      socially|shy students;smoking;team sports|socially means about being with people; alone means without them|socially 是社交上；alone 是独自|genetically=*mix genetically* or *genetically acceptable* isn't English=genetically 是遗传上;statistically=*mix statistically* or *develop statistically* is not said in English=statistically 是统计上;formally=*less formally acceptable* or *develop formally* isn't about people together=formally 是正式地|mix socially · socially acceptable|*socially* adds *-ly* to *social*|*socially* 是 *social* 加 *-ly*
      statistically|two groups;flying and driving;data on a computer|statistically means by numbers; anecdotally means by stories|statistically 是统计上；anecdotally 是根据传闻|traditionally=*traditionally significant* or *analysed traditionally* isn't about data=traditionally 是传统上;formally=*formally significant* or *Formally, flying is safer* isn't about numbers=formally 是正式地;locally=*Locally, flying is safer* isn't the claim=locally 是本地;socially=*analysed socially on a computer* isn't English=socially 是社交上|statistically significant · statistically, X is safer|*statistically* adds *-ally* to *statistic*|*statistically* 是 *statistic* 加 *-ally*
      locally|fruit;a festival;acting at home|locally means nearby; abroad means in another country|locally 是本地；abroad 是国外|genetically=*grown genetically* or *act genetically* isn't English=genetically 是遗传上;formally=*grown formally* or *act formally* isn't the contrast with globally=formally 是正式地;statistically=*famous statistically* is not said in English=statistically 是统计上;politically=*famous politically but unknown abroad* isn't the contrast=politically 是政治上|grown locally · act locally|*locally* adds *-ly* to *local*, with double l|*locally* 有两个 l
      traditionally|dumplings at Spring Festival;a wedding dance;separate schools|traditionally means as done for a long time; recently means not long ago|traditionally 是传统上；recently 是最近|statistically=*Statistically, families eat dumplings* or *statistically performed* isn't about custom=statistically 是统计上;genetically=*Genetically, families eat dumplings* or *genetically taught* isn't English=genetically 是遗传上;economically=*economically taught in separate schools* is not said in English=economically 是经济上|traditionally performed · traditionally, X|*traditionally* adds *-ly* to *traditional*|*traditionally* 是 *traditional* 加 *-ly*
      formally|a mayor and a library;a job interview;nurse training|formally means officially or seriously; casually means relaxed|formally 是正式地；casually 是随便地|genetically=*genetically opened* or *dress genetically* isn't English=genetically 是遗传上;statistically=*statistically opened by the mayor* is not said in English=statistically 是统计上;locally=*dress locally* isn't how to dress for an interview=locally 是本地;economically=*economically trained as a nurse* doesn't work in English=economically 是经济上|formally opened · dress formally|*formally* is *formal* plus *-ly*, with double l|*formally* 有两个 l
    `,
  },
});

const body = vocabularyTopic({
  id: "toefl-words-fields-2",
  title: t("TOEFL Words: Fields, 2", "托福词汇：领域（二）"),
  summary: t(
    "The body, change and expertise: bodily, physically, painful, disturbance, interfere, progressive, simplify, sophisticate and specialty.",
    "身体、变化与专长：身体的、身体上、疼痛的、干扰、妨碍、渐进的、简化、老于世故的人和特长。",
  ),
  intro: t(
    "Some academic words are about the body, change and expertise. **Bodily** means of the body, **physically** is in the body or by the laws of nature, and **painful** means hurting. A **disturbance** breaks the calm, and to **interfere** is to get in the way. **Progressive** change happens step by step, or favours new ideas, and to **simplify** is to make easier. A **sophisticate** has wide experience and fine taste, and a **specialty** is what someone knows or makes best.",
    "有些学术词汇关于身体、变化与专长。**bodily**（身体的）是属于身体的，**physically**（身体上；按自然规律）是在身体方面或按物理规律，**painful**（疼痛的）是让人痛。**disturbance**（干扰；骚乱）打破平静，**interfere**（妨碍；干涉）是从中作梗。**progressive**（渐进的；进步的）变化一步步发生，或支持新思想，**simplify**（简化）是使变容易。**sophisticate**（老于世故的人）见多识广、品味不俗，**specialty**（特长；特色菜）是某人最擅长的事或做得最好的东西。",
  ),
  prerequisites: ["toefl-words-fields-1"],
  words: [
    word(
      "bodily",
      "of or about the human body",
      "身体的；肉体的",
      "The accident caused no {bodily} harm to anyone.|progressive specialty | Breathing and heartbeat are {bodily} functions.|progressive specialty | {Bodily} fluids such as blood can carry illness.|progressive specialty",
      "progressive specialty",
    ),
    word(
      "physically",
      "in the body, not the mind; by the laws of nature",
      "身体上；按自然规律",
      "Swimming keeps you {physically} fit.|painful progressive | It is {physically} impossible to be in two places at once.|progressive painful | The work was {physically} hard, but she enjoyed it.|simplify progressive",
      "painful progressive",
    ),
    word(
      "painful",
      "causing pain; making you feel very sad",
      "疼痛的；令人痛苦的",
      "My knee is still {painful} after the fall.|progressive bodily | Saying goodbye to old friends can be {painful}.|progressive physically | A {painful} injury kept him out of the game.|progressive sophisticate",
      "progressive bodily",
    ),
    word(
      "disturbance disturbances",
      "something that breaks peace, quiet or the normal order; a noisy fight in public",
      "干扰；打扰；骚乱",
      "Please keep quiet to avoid {disturbance} to others.|specialty sophisticate | The police were called to a {disturbance} in the street.|specialty sophisticate | Building the road caused {disturbance} to wildlife.|specialty bodily",
      "specialty sophisticate",
    ),
    word(
      "interfere interferes",
      "to get in the way of something; to get involved when you are not wanted",
      "妨碍；干涉",
      "Don't let games {interfere} with your homework.|simplify sophisticate | Bright screens can {interfere} with sleep.|simplify specialty | My aunt never {interferes} in my choices.|simplifies sophisticates",
      "simplify sophisticate",
    ),
    word(
      "progressive",
      "happening step by step over time; in favour of new ideas and change",
      "渐进的；进步的",
      "The illness causes a {progressive} loss of sight.|specialty sophisticate | The school has {progressive} ideas about learning.|painful bodily | There has been a {progressive} rise in prices.|bodily specialty",
      "specialty sophisticate",
    ),
    word(
      "simplify simplifies",
      "to make something easier to do or understand",
      "简化",
      "Can you {simplify} the instructions for younger students?|interfere sophisticate | To {simplify} a fraction, divide the top and bottom by the same number.|interfere specialty | A map {simplifies} the real world.|interferes sophisticates",
      "interfere sophisticate",
    ),
    word(
      "sophisticate sophisticates",
      "a person with wide experience of the world and fine taste in art, food and manners",
      "老于世故的人；见多识广的人",
      "My uncle is a real {sophisticate} who knows about art, music and fine food.|specialty disturbance | The film was made for city {sophisticates}, not for children.|specialties disturbances | Even a {sophisticate} can enjoy a simple meal.|disturbance specialty",
      "specialty disturbance",
    ),
    word(
      "specialty specialties",
      "a thing that a person or place knows or makes especially well",
      "特长；专业；特色菜",
      "Fish soup is the {specialty} of this town.|disturbance sophisticate | Her {specialty} is children's heart disease.|disturbance progressive | The bakery's {specialties} include bread with nuts.|disturbances sophisticates",
      "disturbance sophisticate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: *bodily* harm, *physically* fit, *interfere* with, *interfere* in, the *specialty* of the house.",
        "有些用在固定说法里：*bodily* harm、*physically* fit、*interfere* with、*interfere* in、the *specialty* of the house。",
      ),
      meaning: t(
        "*Bodily* is an adjective before a noun, and *physically* an adverb; a *sophisticate* is a person, and a *specialty* is what a person does best.",
        "*bodily* 是形容词，放在名词前，*physically* 是副词；*sophisticate* 是人，*specialty* 是一个人最擅长的事。",
      ),
      spell: t(
        "*Bodily* changes the y of *body* to i; *interfere* ends in *-ere*; *disturbance* ends in *-ance*; *simplifies* changes y to *ie*.",
        "*bodily* 把 *body* 的 y 变成 i；*interfere* 以 *-ere* 结尾；*disturbance* 以 *-ance* 结尾；*simplifies* 把 y 变成 *ie*。",
      ),
    },
    notes: `
      bodily|an accident;breathing and heartbeat;blood|bodily means of the body; mental means of the mind|bodily 是身体的；mental 是心理的|progressive=*no progressive harm* or *progressive functions* or *Progressive fluids* isn't about the body=progressive 是渐进的;specialty=*specialty harm* or *specialty functions* or *Specialty fluids* isn't English=specialty 是特长|bodily harm · bodily functions|*bodily* changes the y of *body* to i|*bodily* 把 *body* 的 y 变成 i
      physically|swimming;two places at once;hard work|physically means in the body or by nature's laws; mentally means in the mind|physically 是身体上；mentally 是心理上|painful=*painful fit* or *painful impossible* isn't English=painful 是疼痛的;progressive=*progressive fit* or *progressive impossible* is not said in English=progressive 是渐进的;simplify=*the work was simplify hard* doesn't work in English=simplify 是简化|physically fit · physically impossible|*physically* begins with *ph* and keeps *-al*|*physically* 以 *ph* 开头，保留 *-al*
      painful|a knee after a fall;goodbyes;an injury|painful means hurting; painless means not hurting|painful 是疼痛的；painless 是无痛的|progressive=*my knee is still progressive* or *a progressive injury kept him out* isn't about hurting=progressive 是渐进的;bodily=*my knee is still bodily* isn't English=bodily 是身体的;physically=*goodbye can be physically* isn't complete=physically 是身体上;sophisticate=*a sophisticate injury* is not said in English=sophisticate 是老于世故的人|a painful injury · painful for|*painful* has one l: *pain* plus *-ful*|*painful* 只有一个 l
      disturbance|keeping quiet;police in the street;wildlife and a road|a disturbance breaks the peace; calm is the peace itself|disturbance 是干扰、骚乱；calm 是平静|specialty=*avoid specialty to others* or *called to a specialty* isn't English=specialty 是特长;sophisticate=*avoid sophisticate to others* or *called to a sophisticate* is not said in English=sophisticate 是老于世故的人;bodily=*caused bodily to wildlife* doesn't work in English=bodily 是身体的|cause a disturbance · disturbance to|*disturbance* ends in *-ance*|*disturbance* 以 *-ance* 结尾
      interfere|games and homework;screens and sleep;an aunt and choices|interfere means get in the way; help means make easier|interfere 是妨碍；help 是帮助|simplify=*simplify with your homework* or *simplify with sleep* isn't English=simplify 是简化;sophisticate=*sophisticate with your homework* is not said in English=sophisticate 是老于世故的人;specialty=*specialty with sleep* doesn't work in English=specialty 是特长;simplifies=*never simplifies in my choices* isn't a phrase English uses=simplify 是简化;sophisticates=*never sophisticates in my choices* isn't English=sophisticate 是老于世故的人|interfere with · interfere in|*interfere* ends in *-ere*: in · ter · FEER|*interfere* 以 *-ere* 结尾
      progressive|loss of sight;a school's ideas;rising prices|progressive means step by step or for change; sudden means all at once|progressive 是渐进的、进步的；sudden 是突然的|specialty=*a specialty loss of sight* or *a specialty rise* isn't English=specialty 是特长;sophisticate=*a sophisticate loss of sight* is not said in English=sophisticate 是老于世故的人;painful=*painful ideas about learning* isn't about new ideas=painful 是令人痛苦的;bodily=*bodily ideas* or *a bodily rise in prices* doesn't work in English=bodily 是身体的|a progressive rise · progressive ideas|*progressive*: *progress* plus *-ive*, double s|*progressive* 有两个 s
      simplify|instructions for younger students;a fraction;a map|simplify means make easier; complicate means make harder|simplify 是简化；complicate 是使复杂|interfere=*interfere the instructions* or *interfere a fraction* isn't English=interfere 是妨碍;sophisticate=*sophisticate the instructions* is not said in English=sophisticate 是老于世故的人;specialty=*to specialty a fraction* doesn't work in English=specialty 是特长;interferes=*a map interferes the real world* isn't a phrase English uses=interfere 是妨碍;sophisticates=*a map sophisticates the real world* isn't English=sophisticate 是老于世故的人|simplify a fraction · simplify the rules|*simplifies* changes y to *ie*|*simplifies* 把 y 变成 *ie*
      sophisticate|an uncle who knows art;a film for city people;a simple meal|a sophisticate has wide experience and fine taste; a beginner has little experience|sophisticate 是见多识广的人；beginner 是新手|specialty=*a real specialty who knows about art* isn't a person=specialty 是特长;disturbance=*a real disturbance who knows art* or *even a disturbance can enjoy a meal* isn't English=disturbance 是干扰;specialties=*made for city specialties* is not said in English=specialty 是特长;disturbances=*made for city disturbances* doesn't work in English=disturbance 是骚乱|a real sophisticate · city sophisticates|*sophisticate* as a person ends in a short *-ut*: suh · FIS · tih · kut|*sophisticate* 作名词时结尾读 *-kut*
      specialty|fish soup in a town;a doctor's field;a bakery|a specialty is what is done best; a weakness is what is done worst|specialty 是特长；weakness 是弱点|disturbance=*fish soup is the disturbance of this town* or *her disturbance is heart disease* isn't English=disturbance 是干扰;sophisticate=*fish soup is the sophisticate of this town* is not said in English=sophisticate 是老于世故的人;progressive=*her progressive is heart disease* doesn't work in English=progressive 是渐进的;disturbances=*the bakery's disturbances include bread* isn't a phrase English uses=disturbance 是干扰;sophisticates=*the bakery's sophisticates include bread* isn't English=sophisticate 是老于世故的人|the specialty of · a local specialty|*specialty* becomes *specialties* in the plural|*specialty* 复数是 *specialties*
    `,
  },
});

/** topics are the TOEFL word topics of fields. */
export const topics: readonly TopicDef[] = [fields, body].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [fields, body].map((v) => v.batch);
