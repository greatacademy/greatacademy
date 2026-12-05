// Exam words of ideas: the abstract nouns of work and rules, and of being, weighing and signs, which the test subjects
// use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service List; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const work = vocabularyTopic({
  id: "exam-words-ideas-1",
  title: t("Exam Words: Ideas, 1", "考试词汇：概念（一）"),
  summary: t(
    "Work and rules: management, employment, requirement, permission, limitation, assistance, announcement, ownership and capability.",
    "工作与规则：管理、就业、要求、许可、限制、帮助、公告、所有权和能力。",
  ),
  intro: t(
    "Work and rules have their own nouns. **Management** is running a business, and **employment** is paid work. A **requirement** is something you must have, **permission** lets you do something, and a **limitation** stops you doing more. **Assistance** is help, an **announcement** tells everyone the news, **ownership** is owning, and a **capability** is what you are able to do.",
    "工作与规则有自己的名词。**management**（管理）是经营企业，**employment**（就业）是有薪工作。**requirement**（要求）是必须具备的东西，**permission**（许可）让你可以做某事，**limitation**（限制）让你不能做得更多。**assistance**（帮助）是援手，**announcement**（公告）告诉大家消息，**ownership**（所有权）是拥有，**capability**（能力）是你能做到的事。",
  ),
  prerequisites: ["b2-words-abstract-nouns", "b2-words-rules-and-limits"],
  words: [
    word(
      "management",
      "the control and organization of a business or of something; the people who run a company",
      "管理；管理层",
      "Good time {management} helps students finish their work.|ownership permission | The hotel is under new {management}, and the rooms are much cleaner.|permission assistance | She studied business {management} at university.|permission limitation",
      "ownership permission",
    ),
    word(
      "employment",
      "having paid work; the work itself",
      "就业；工作；雇用",
      "After college, he found {employment} as a teacher.|permission ownership | The new factory will bring {employment} to the town.|limitation permission | Full-time {employment} means about 40 hours a week.|ownership announcement",
      "permission ownership",
    ),
    word(
      "requirement requirements",
      "something that you must have or do",
      "要求；必要条件",
      "A passport is a {requirement} for travel abroad.|management ownership | What are the entry {requirements} for this course?|announcements capabilities | Plants have basic {requirements}: light, water and air.|announcements limitations",
      "management ownership",
    ),
    word(
      "permission",
      "the act of allowing someone to do something",
      "许可；准许",
      "You need your parents' {permission} to go on the trip.|management capability | Ask for {permission} before you use the lab.|limitation ownership | The film was made with {permission} from the writer.|limitation management",
      "management capability",
    ),
    word(
      "limitation limitations",
      "a rule or fact that limits something; something you can't do well",
      "限制；局限",
      "There is a {limitation} on how many books you can borrow.|assistance ownership | Every study has its {limitations}, such as a small number of people.|announcements requirements | Know your own {limitations} and ask for help when you need it.|announcements permissions",
      "assistance ownership",
    ),
    word(
      "assistance",
      "help, often given to someone in need",
      "帮助；援助",
      "Can I be of any {assistance}?|employment permission | The village needs {assistance} after the flood.|ownership limitation | With the {assistance} of a guide, we reached the top.|ownership requirement",
      "employment permission",
    ),
    word(
      "announcement announcements",
      "a public statement that tells people something",
      "公告；宣布",
      "The head teacher made an {announcement} about the school trip.|ownership assistance | Listen to the {announcements} at the station.|requirements limitations | The {announcement} of the winners will be at noon.|ownership capability",
      "ownership assistance",
    ),
    word(
      "ownership",
      "the fact of owning something",
      "所有权；拥有",
      "The {ownership} of the land passed to her son.|announcement assistance | Home {ownership} is falling among young people.|announcement capability | Students should take {ownership} of their own learning.|requirement announcement",
      "announcement assistance",
    ),
    word(
      "capability capabilities",
      "the power or skill to do something",
      "能力；性能",
      "This phone has the {capability} to translate speech.|ownership employment | The new computer has amazing {capabilities}.|announcements limitations | The task is well within your {capability}.|announcement permission",
      "ownership employment",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: time *management*, find *employment*, entry *requirements*, ask for *permission*, of any *assistance*, take *ownership* of.",
        "有些用在固定说法里：time *management*、find *employment*、entry *requirements*、ask for *permission*、of any *assistance*、take *ownership* of。",
      ),
      meaning: t(
        "A *requirement* must be met, *permission* allows, and a *limitation* stops; *capability* is being able, and *ownership* is owning.",
        "*requirement* 必须满足，*permission* 允许，*limitation* 限制；*capability* 是能做到，*ownership* 是拥有。",
      ),
      spell: t(
        "*Permission* has double s; *assistance* ends in *-ance*; *announcement* has double n; *capability* changes *-ble* to *-bility*.",
        "*permission* 有两个 s；*assistance* 以 *-ance* 结尾；*announcement* 有两个 n；*capability* 把 *-ble* 变成 *-bility*。",
      ),
    },
    notes: `
      management|students and time;a hotel;a university subject|management is running and organizing; the staff are the people who do the work|management 是管理；staff 是员工|ownership=*good time ownership* isn't English=ownership 是所有权;permission=*time permission* or *business permission* is not said in English=permission 是许可;assistance=*under new assistance* doesn't work in English=assistance 是帮助;limitation=*business limitation* isn't a subject=limitation 是限制|time management · under new management|*management*: *manage* plus *-ment*, keeping the e|*management* 保留 e：*manage* 加 *-ment*
      employment|a teacher after college;a new factory;40 hours a week|employment is paid work; unemployment is having none|employment 是就业；unemployment 是失业|permission=*found permission as a teacher* isn't English=permission 是许可;ownership=*found ownership as a teacher* is not said in English=ownership 是所有权;limitation=*bring limitation to the town* isn't what a factory brings=limitation 是限制;announcement=*full-time announcement* doesn't work in English=announcement 是公告|find employment · full-time employment|*employment*: *employ* plus *-ment*|*employment* 是 *employ* 加 *-ment*
      requirement|a passport;entry to a course;what plants need|a requirement must be met; an option may be chosen|requirement 是要求；option 是选择|management=*a passport is a management* isn't English=management 是管理;ownership=*an ownership for travel* is not said in English=ownership 是所有权;announcements=*entry announcements* aren't what you need for a course=announcement 是公告;capabilities=*entry capabilities* doesn't work in English=capability 是能力;limitations=*light, water and air* are needs, not limits=limitation 是限制|entry requirements · a requirement for|*requirement*: *require* plus *-ment*, keeping the e|*requirement* 保留 e
      permission|parents and a trip;a lab;a writer and a film|permission allows something; a ban stops it|permission 是许可；ban 是禁令|management=*your parents' management to go* isn't English=management 是管理;capability=*your parents' capability to go* is not said in English=capability 是能力;limitation=*ask for limitation* doesn't work in English=limitation 是限制;ownership=*ask for ownership before you use the lab* isn't a phrase English uses=ownership 是所有权|ask for permission · with permission|*permission* has double s: per · MISH · un|*permission* 有两个 s
      limitation|borrowing books;a study;asking for help|a limitation limits; a freedom lets you do more|limitation 是限制；freedom 是自由|assistance=*an assistance on how many books* isn't English=assistance 是帮助;ownership=*an ownership on how many books* is not said in English=ownership 是所有权;announcements=*every study has its announcements, such as a small number of people* isn't a weakness=announcement 是公告;requirements=a small number of people is a weakness, not a need=requirement 是要求;permissions=*know your own permissions* isn't about what you can't do=permission 是许可|a limitation on · know your limitations|*limitation*: *limit* plus *-ation*|*limitation* 是 *limit* 加 *-ation*
      assistance|offering help;a village after a flood;a guide on a mountain|assistance is help; a hindrance gets in the way|assistance 是帮助；hindrance 是妨碍|employment=*be of any employment* isn't English=employment 是就业;permission=*be of any permission* is not said in English=permission 是许可;ownership=*needs ownership after the flood* isn't help=ownership 是所有权;limitation=*needs limitation after the flood* says it needs limits, not help=limitation 是限制;requirement=*with the requirement of a guide* doesn't work in English=requirement 是要求|of any assistance · with the assistance of|*assistance* ends in *-ance*, with double s|*assistance* 以 *-ance* 结尾，有两个 s
      announcement|a school trip;a station;winners at noon|an announcement tells everyone; a secret is kept from them|announcement 是公告；secret 是秘密|ownership=*made an ownership* isn't English=ownership 是所有权;assistance=*made an assistance* is not said in English=assistance 是帮助;requirements=*listen to the requirements at the station* doesn't work in English=requirement 是要求;limitations=*listen to the limitations at the station* isn't a phrase English uses=limitation 是限制;capability=*the capability of the winners* isn't when they are named=capability 是能力|make an announcement · station announcements|*announcement* has double n: *announce* plus *-ment*|*announcement* 有两个 n
      ownership|land passing to a son;homes and young people;students and learning|ownership is owning; renting is paying to use|ownership 是所有权；renting 是租用|announcement=*the announcement of the land passed to her son* isn't English=announcement 是公告;assistance=*the assistance of the land passed* is not said in English=assistance 是帮助;capability=*home capability is falling* doesn't work in English=capability 是能力;requirement=*take requirement of their learning* isn't a phrase English uses=requirement 是要求|take ownership of · home ownership|*ownership*: *owner* plus *-ship*|*ownership* 是 *owner* 加 *-ship*
      capability|a phone that translates;a new computer;a task|a capability is what you can do; an inability is what you can't|capability 是能力；inability 是无能|ownership=*the ownership to translate speech* isn't English=ownership 是所有权;employment=*the employment to translate* is not said in English=employment 是就业;announcements=*amazing announcements* isn't what a computer can do=announcement 是公告;limitations=amazing limitations isn't praise for a computer=limitation 是限制;announcement=*within your announcement* doesn't work in English=announcement 是公告;permission=*within your permission* isn't about what you can do=permission 是许可|the capability to · within your capability|*capability*: *capable* changes *-ble* to *-bility*|*capability* 把 *capable* 的 *-ble* 变 *-bility*
    `,
  },
});

const being = vocabularyTopic({
  id: "exam-words-ideas-2",
  title: t("Exam Words: Ideas, 2", "考试词汇：概念（二）"),
  summary: t(
    "Being, weighing and signs: relation, importance, presence, consideration, appearance, existence, weakness, indication, excess and sake.",
    "存在、权衡与迹象：关系、重要性、存在、考虑、外表、存在、弱点、迹象、过量和缘故。",
  ),
  intro: t(
    "These nouns help us weigh ideas. A **relation** connects two things, and **importance** is how much something matters. **Presence** is being there, **consideration** is careful thought, and **appearance** is how something looks. **Existence** is being real, a **weakness** is a fault, and an **indication** is a sign. An **excess** is too much, and we do something for the **sake** of someone, to help them.",
    "这些名词帮助我们权衡观点。**relation**（关系）把两件事联系起来，**importance**（重要性）是某事有多要紧。**presence**（在场）是在那里，**consideration**（考虑）是仔细的思考，**appearance**（外表）是看起来的样子。**existence**（存在）是真实存在，**weakness**（弱点）是缺点，**indication**（迹象）是征兆。**excess**（过量）是太多，为了某人的 **sake**（缘故）做事是为了帮助他。",
  ),
  prerequisites: ["exam-words-ideas-1"],
  words: [
    word(
      "relation relations",
      "a connection between two or more things; a member of your family",
      "关系；联系；亲戚",
      "Scientists study the {relation} between diet and health.|excess sake | She is a distant {relation} of mine.|indication weakness | Good {relations} between countries help trade.|indications weaknesses",
      "excess sake",
    ),
    word(
      "importance",
      "the quality of mattering a lot",
      "重要性",
      "Teachers stress the {importance} of reading every day.|sake excess | This decision is of great {importance}.|presence appearance | Never forget the {importance} of sleep.|sake indication",
      "sake excess",
    ),
    word(
      "presence",
      "being in a place; the fact that something is there",
      "在场；存在",
      "The test showed the {presence} of sugar in the water.|importance sake | The prize was given in the {presence} of the queen.|existence sake | Your {presence} at the meeting is important.|sake weakness",
      "importance sake",
    ),
    word(
      "consideration considerations",
      "careful thought; something to think about before deciding; kindness to others",
      "考虑；需要考虑的因素；体贴",
      "After careful {consideration}, we chose the cheaper flight.|appearance presence | Cost is an important {consideration} when you choose a university.|appearance existence | Show {consideration} for others by keeping your music quiet.|excess presence",
      "appearance presence",
    ),
    word(
      "appearance appearances",
      "the way someone or something looks; the act of arriving or being seen",
      "外表；外貌；出现",
      "Don't judge people by their {appearance}.|existence consideration | The singer made a surprise {appearance} at the festival.|existence importance | The old house has a sad {appearance}.|existence sake",
      "existence consideration",
    ),
    word(
      "existence",
      "the state of being real or alive",
      "存在；生存",
      "Do you believe in the {existence} of life on other planets?|importance consideration | The theatre has been in {existence} for 200 years.|appearance presence | Many small shops have gone out of {existence}.|appearance consideration",
      "appearance importance",
    ),
    word(
      "weakness weaknesses",
      "the state of not being strong; a fault or a weak point",
      "虚弱；弱点；缺点",
      "After the illness, she felt a {weakness} in her legs.|relation presence | Everyone has strengths and {weaknesses}.|relations indications | His main {weakness} is that he talks too much.|indication relation",
      "relation presence",
    ),
    word(
      "indication indications",
      "a sign that something is true or will happen",
      "迹象；表明",
      "There is every {indication} that the weather will improve.|relation sake | Dark clouds are an {indication} of rain.|excess importance | She gave no {indication} that she was unhappy.|presence relation",
      "relation sake",
    ),
    word(
      "excess",
      "more than is needed, allowed or healthy",
      "过量；过度；多余的",
      "An {excess} of sugar is bad for your teeth.|indication importance | The body stores {excess} fat.|relation sake | Don't eat to {excess}.|sake indication",
      "indication importance",
    ),
    word(
      "sake",
      "the good of someone or something, when you do a thing to help or keep it",
      "缘故；利益",
      "Please drive slowly for the {sake} of the children.|excess relation | Stop smoking for your health's {sake}.|excess presence | Don't change the plan just for the {sake} of change.|excess weakness",
      "excess relation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some live in fixed frames: *for the sake of*, *in the presence of*, *in existence*, *to excess*, *of great importance*, *every indication that*.",
        "有些用在固定框架里：*for the sake of*、*in the presence of*、*in existence*、*to excess*、*of great importance*、*every indication that*。",
      ),
      meaning: t(
        "*Presence* is being there, *existence* is being real, and *appearance* is how it looks; an *indication* is a sign, and an *excess* is too much.",
        "*presence* 是在场，*existence* 是真实存在，*appearance* 是外表；*indication* 是迹象，*excess* 是过量。",
      ),
      spell: t(
        "*Existence* and *presence* end in *-ence*, but *appearance* and *importance* end in *-ance*; *excess* has *xc* and double s.",
        "*existence* 和 *presence* 以 *-ence* 结尾，*appearance* 和 *importance* 以 *-ance* 结尾；*excess* 中有 *xc* 和两个 s。",
      ),
    },
    notes: `
      relation|diet and health;a distant family member;countries and trade|a relation is a connection or a family member; a stranger is no relation|relation 是关系、亲戚；stranger 是陌生人|excess=*the excess between diet and health* isn't English=excess 是过量;sake=*the sake between diet and health* is not said in English=sake 是缘故;indication/indications=*a distant indication of mine* isn't a family member=indication 是迹象;weakness/weaknesses=*good weaknesses between countries* doesn't work in English=weakness 是弱点|the relation between · a distant relation|*relation* comes from *relate*|*relation* 来自 *relate*
      importance|reading every day;a decision;sleep|importance is how much something matters; unimportance is mattering little|importance 是重要性；unimportance 是不重要|sake=*stress the sake of reading* isn't English=sake 是缘故;excess=*stress the excess of reading* says too much, not that it matters=excess 是过量;presence=*of great presence* is not said in English=presence 是存在;appearance=*of great appearance* doesn't work in English=appearance 是外表;indication=*the indication of sleep* isn't how much it matters=indication 是迹象|the importance of · of great importance|*importance* ends in *-ance*|*importance* 以 *-ance* 结尾
      presence|sugar in water;a prize and the queen;a meeting|presence is being there; absence is not being there|presence 是在场、存在；absence 是缺席|importance=*the test showed the importance of sugar* isn't what a test finds=importance 是重要性;sake=*the test showed the sake of sugar* isn't English=sake 是缘故;existence=*in the existence of the queen* is not said in English=existence 是存在;weakness=*your weakness at the meeting is important* isn't sense=weakness 是弱点|in the presence of · your presence|*presence* ends in *-ence*: PREZ · uns|*presence* 以 *-ence* 结尾
      consideration|choosing a flight;choosing a university;quiet music|consideration is careful thought or kindness; carelessness is no thought|consideration 是考虑、体贴；carelessness 是粗心|appearance=*after careful appearance* isn't English=appearance 是外表;presence=*after careful presence* or *show presence for others* is not said in English=presence 是存在;existence=*an important existence when you choose* doesn't work in English=existence 是存在;excess=*show excess for others* isn't a phrase English uses=excess 是过量|after careful consideration · show consideration for|*consideration*: *consider* plus *-ation*|*consideration* 是 *consider* 加 *-ation*
      appearance|judging people;a singer at a festival;an old house|appearance is how something looks; character is what someone is like inside|appearance 是外表；character 是性格|existence=*judge people by their existence* isn't English=existence 是存在;consideration=*judge people by their consideration* isn't about looks=consideration 是体贴;importance=*made a surprise importance* is not said in English=importance 是重要性;sake=*a sad sake* doesn't work in English=sake 是缘故|by their appearance · make an appearance|*appearance* ends in *-ance*, with double p|*appearance* 有两个 p，以 *-ance* 结尾
      existence|life on other planets;a theatre for 200 years;small shops closing|existence is being real or alive; extinction is no longer existing|existence 是存在；extinction 是灭绝|importance=*believe in the importance of life on other planets* doesn't ask if it is real=importance 是重要性;consideration=*believe in the consideration of life* isn't English=consideration 是考虑;appearance=*in appearance for 200 years* is not said in English=appearance 是外表;presence=*in presence for 200 years* doesn't work in English=presence 是存在|in existence · the existence of|*existence* ends in *-ence*, not *-ance*|*existence* 以 *-ence* 结尾，不是 *-ance*
      weakness|legs after illness;strengths and their opposite;talking too much|a weakness is a weak point; a strength is a strong one|weakness 是弱点；strength 是优点|relation/relations=*a relation in her legs* or *strengths and relations* isn't English=relation 是关系;presence=*a presence in her legs* isn't how illness feels=presence 是存在;indications/indication=*strengths and indications* isn't the opposite pair=indication 是迹象|strengths and weaknesses · a main weakness|*weakness* is *weak* plus *-ness*|*weakness* 是 *weak* 加 *-ness*
      indication|better weather;dark clouds;someone unhappy|an indication is a sign; proof makes it certain|indication 是迹象；proof 是证据|relation=*every relation that the weather will improve* isn't English=relation 是关系;sake=*every sake that* is not said in English=sake 是缘故;excess=*an excess of rain* is too much rain, not a sign of it=excess 是过量;importance=*an importance of rain* doesn't work in English=importance 是重要性;presence=*gave no presence that* isn't a phrase English uses=presence 是存在|every indication that · an indication of|*indication* comes from *indicate*|*indication* 来自 *indicate*
      excess|sugar and teeth;fat in the body;eating too much|an excess is too much; a shortage is too little|excess 是过量；shortage 是短缺|indication=*an indication of sugar is bad* isn't English=indication 是迹象;importance=*an importance of sugar* is not said in English=importance 是重要性;relation=*stores relation fat* doesn't work in English=relation 是关系;sake=*eat to sake* isn't a phrase English uses=sake 是缘故|an excess of · to excess|*excess* has *xc* and double s: ik · SES|*excess* 有 *xc* 和两个 s
      sake|children on the road;your health;change itself|for the sake of means to help or keep something; at the cost of means losing it|sake 是缘故；cost 是代价|excess=*for the excess of the children* isn't English=excess 是过量;relation=*for the relation of the children* is not said in English=relation 是关系;presence=*for your health's presence* doesn't work in English=presence 是存在;weakness=*for the weakness of change* isn't a phrase English uses=weakness 是弱点|for the sake of · for your health's sake|*sake* ends in silent e: SAYK|*sake* 以不发音的 e 结尾
    `,
  },
});

/** topics are the exam word topics of ideas. */
export const topics: readonly TopicDef[] = [work, being].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [work, being].map((v) => v.batch);
