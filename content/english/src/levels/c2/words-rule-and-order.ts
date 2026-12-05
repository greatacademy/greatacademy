// C2 words of rule and order: how power is placed and shared out, and the words of narrow views, old wars and those who
// carry and show the way (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const placingPower = vocabularyTopic({
  id: "c2-words-rule-and-order-1",
  title: t("Rule and order, 1", "规则与秩序（一）"),
  summary: t(
    "Placing and sharing power: centralized, decentralize, a lawmaker, an intermediary, punitive, a requisition, allot, consign, a remit and individualism.",
    "权力的集中与分配：集中的、分散权力、立法者、中间人、惩罚性的、征用、分配、托付、职权范围和个人主义。",
  ),
  intro: t(
    "Power can be **centralized**, held in one place, or you can **decentralize** it, handing it out to regions and towns. A **lawmaker** writes and votes on laws, and an **intermediary** stands between two sides to help them deal. A **punitive** measure is meant to punish. A **requisition** is a formal demand for supplies, and to **allot** is to give out a share. To **consign** is to hand something over, or to send it somewhere to be forgotten. A **remit** is the area of work someone is in charge of, and **individualism** is the belief that each person should be free to think and act alone.",
    "权力可以是 **centralized**（集中的），握在一处；也可以 **decentralize**（分散权力），交给地区和城镇。**lawmaker**（立法者）起草法律并投票；**intermediary**（中间人）站在双方之间帮助交涉。**punitive**（惩罚性的）措施意在惩罚。**requisition**（征用、申领）是对物资的正式要求；**allot**（分配）是分给一份。**consign**（托付、打发）是把东西交出去，或把它丢到被遗忘的地方。**remit**（职权范围）是某人负责的工作范围；**individualism**（个人主义）认为每个人都应自由地独立思考和行事。",
  ),
  prerequisites: ["c1-words-government-2"],
  words: [
    word(
      "centralized centralize centralizes centralizing centralization centralise",
      "kept or controlled in one main place, not spread out",
      "集中的；集权的",
      "The country has a {centralized} government, with every decision made in the capital.|punitive solitary | The library keeps a {centralized} list of every book in the city.|punitive solitary | The company plans to {centralize} its offices in one building.|allot remit",
      "punitive intermediary",
    ),
    word(
      "decentralize decentralizes decentralized decentralizing decentralise",
      "to move power or work away from one center to many smaller places",
      "分散权力；去中心化",
      "The new law will {decentralize} power, giving towns more say over schools.|consign remit | Some firms {decentralize} so that each branch can make its own choices.|consign allot | The internet was built to be {decentralized}, with no single point of control.|consigned punitive",
      "consign remit",
    ),
    word(
      "lawmaker lawmakers",
      "a member of a group that makes laws, such as a parliament",
      "立法者；议员",
      "{Lawmakers} voted to raise the age for driving.|Intermediaries Requisitions | The {lawmaker} spent months writing a bill to protect forests.|intermediary requisition | Students wrote letters to their local {lawmakers} about clean water.|intermediaries requisitions",
      "intermediary requisition",
    ),
    word(
      "intermediary intermediaries",
      "a person or group that passes messages between two sides or helps them agree",
      "中间人；调解人",
      "A neutral country acted as an {intermediary} in the peace talks.|individualism allotment | The two companies dealt through an {intermediary} and never met.|individualism allotment | Travel agents are {intermediaries} between hotels and travelers.|requisitions remits",
      "requisition remit",
    ),
    word(
      "punitive",
      "meant to punish",
      "惩罚性的",
      "The court ordered {punitive} damages to warn other firms.|decentralized individual | Some say {punitive} taxes on sugar will make people healthier.|centralized intermediary | The teacher wanted to help, not to take {punitive} action.|centralized intermediary",
      "centralized intermediary",
    ),
    word(
      "requisition requisitions requisitioned",
      "a formal written demand for supplies; to take something officially for public use",
      "征用；申领单",
      "The nurse filled in a {requisition} for more bandages.|remit lawmaker | During the war, the army {requisitioned} farm horses.|allotted remitted | Send a {requisition} to the office if you need paper.|remit lawmaker",
      "remit lawmaker",
    ),
    word(
      "allot allots allotted allotting allotment allotments",
      "to give someone a share of something, such as time, money or land",
      "分配；拨给",
      "Each speaker is {allotted} five minutes.|consigned decentralized | The city will {allot} land for a new park.|consign requisition | They grew beans on their {allotment} at the edge of town.|remit intermediary",
      "consign requisition",
    ),
    word(
      "consign consigns consigned consigning consignment consignments",
      "to hand something over to someone's care; to send away or put out of mind",
      "托付；交付；打发",
      "The old letters were {consigned} to a box in the attic.|allotted centralized | She {consigned} her paintings to a gallery to sell.|allotted remitted | A {consignment} of medicine arrived by ship.|remit lawmaker",
      "allot remit",
    ),
    word(
      "remit remits",
      "the area of work or the task that someone has been given",
      "职权范围；职责",
      "Road repairs fall outside the school board's {remit}.|consignment allotment | Her {remit} is to make the museum open to children.|consignment requisition | The team's {remit} was to find out why the bridge failed.|consignment requisition",
      "consignment requisition",
    ),
    word(
      "individualism",
      "the belief that each person should be free to think and act for themselves",
      "个人主义",
      "The story praises {individualism}: the hero follows her own path.|intermediary requisition | Some cultures value the family more than {individualism}.|centralization intermediary | {Individualism} can lead to great ideas, but also to loneliness.|Intermediary Requisition",
      "intermediary requisition",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Power is *centralized* in one place, or you *decentralize* it; you *allot* a share; you *consign* something to a box or to someone's care; a *requisition* asks for supplies.",
        "权力 *centralized* 于一处，或被 *decentralize*；*allot* 是分一份；*consign* 是交付或丢到一边；*requisition* 是申领物资。",
      ),
      meaning: t(
        "A *lawmaker* makes laws; an *intermediary* stands between two sides; *punitive* means meant to punish; a *remit* is the work you are in charge of; *individualism* puts each person first.",
        "*lawmaker* 立法；*intermediary* 居中调停；*punitive* 是惩罚性的；*remit* 是职责范围；*individualism* 把个人放在首位。",
      ),
      spell: t(
        "*Allot* doubles its t: *allotted*; *centralize* is *centralise* in British spelling; *intermediary* ends *-ary*.",
        "*allot* 双写 t：*allotted*；*centralize* 英式拼作 *centralise*；*intermediary* 以 *-ary* 结尾。",
      ),
    },
    notes: `
      centralized|a capital that decides;a list of every book;offices in one building|centralized means held in one center; decentralized means spread among many|centralized 是集中的；decentralized 是分散的|punitive=punitive means meant to punish, not held in one place=punitive 是惩罚性的;intermediary=an intermediary is a go-between, not a way of holding power=intermediary 是中间人;solitary=solitary means alone, and a list is not lonely=solitary 是孤独的;allot=to allot is to give out shares, not to bring together=allot 是分配;remit=a remit is an area of work, not an action=remit 是职权范围|a centralized system · centralize control|*central* + *-ize*|*central* 加 *-ize*
      decentralize|towns and schools;each branch;the internet|to decentralize is to spread power out; to delegate is to give one task to someone else|decentralize 是分散权力；delegate 是委派|consign/consigned=to consign is to hand over or put away, not to spread power=consign 是托付;remit=a remit is an area of work, not an action=remit 是职权范围;allot=to allot is to give out a share, not to spread control=allot 是分配;punitive=punitive means meant to punish, not spread out=punitive 是惩罚性的|decentralize power · a decentralized network|*de-* + *centralize*|*de-* 加 *centralize*
      lawmaker|the age for driving;a bill for forests;letters about clean water|a lawmaker makes laws; a lawyer uses laws in court|lawmaker 是立法者；lawyer 是律师|intermediary/intermediaries=an intermediary passes messages, it does not vote on laws=intermediary 是中间人;requisition/requisitions=a requisition is a demand for supplies, not a person=requisition 是申领单|local lawmakers · lawmakers voted|*law* + *maker*, one word|*law* 加 *maker*，写成一个词
      intermediary|peace talks;two companies;hotels and travelers|an intermediary carries between two sides; a representative speaks for one side|intermediary 是中间人；representative 是代表|individualism=individualism is a belief, not a go-between=individualism 是个人主义;allotment=an allotment is a share or a garden plot, not a go-between=allotment 是分配的份额;requisitions=a requisition is a demand for supplies, not a go-between=requisition 是申领单;remits=a remit is an area of work, not a go-between=remit 是职权范围|act as an intermediary · through an intermediary|*inter-* means between; ends *-ary*|*inter-* 表示之间
      punitive|damages to warn firms;taxes on sugar;help, not punishment|punitive means meant to punish; strict means firm about rules|punitive 是惩罚性的；strict 是严格的|decentralized=decentralized means spread out, not meant to punish=decentralized 是分散的;individual=individual means of one person, not meant to punish=individual 是个人的;centralized=centralized means held in one place, not meant to punish=centralized 是集中的;intermediary=an intermediary is a go-between, not a kind of action=intermediary 是中间人|punitive damages · punitive action|*puni-* as in *punish*|与 *punish* 同源
      requisition|bandages;farm horses in war;paper from the office|a requisition is a formal demand; a request is any polite asking|requisition 是正式征用、申领；request 是请求|remit=a remit is an area of work, not a form for supplies=remit 是职权范围;lawmaker=a lawmaker makes laws, not a form=lawmaker 是立法者;allotted=to allot is to give out, not to take for the army=allot 是分配;remitted=to remit is to send money, not to take horses=remit 是汇款|fill in a requisition · requisition supplies|*re-* + *quisition*, as in *acquisition*|与 *acquisition* 同形
      allot|five minutes for each;land for a park;beans at the edge of town|to allot is to give out a set share; to allow is to let something happen|allot 是分配；allow 是允许|consign/consigned=to consign is to hand over or put away, not to give out shares=consign 是托付;decentralized=decentralized means spread out, not given a share=decentralized 是分散的;requisition=a requisition is a demand, not a share given out=requisition 是申领单;remit=a remit is an area of work, not a plot of land=remit 是职权范围;intermediary=an intermediary is a go-between, not a plot of land=intermediary 是中间人|allot time · an allotment garden|double t in *allotted*|*allotted* 中 t 双写
      consign|old letters in the attic;paintings to a gallery;medicine by ship|to consign is to hand over or put away; to assign is to give a task|consign 是托付、打发；assign 是指派|allotted=to allot is to give out a share, not to put away=allot 是分配;centralized=centralized means held in one place, not put away=centralized 是集中的;remitted=to remit is to send money, not to hand over paintings=remit 是汇款;remit=a remit is an area of work, not goods on a ship=remit 是职权范围;lawmaker=a lawmaker makes laws, not goods=lawmaker 是立法者|consign to history · a consignment of goods|*con-* + *sign*; the g is silent|g 不发音
      remit|road repairs;a museum for children;a failed bridge|a remit is the work you are given; a limit is how far you may go|remit 是职权范围；limit 是限度|consignment=a consignment is goods sent, not an area of work=consignment 是一批货物;allotment=an allotment is a share or a garden plot, not a task=allotment 是分配的份额;requisition=a requisition is a demand for supplies, not a task=requisition 是申领单|outside our remit · within her remit|stress on *re-* as a noun|作名词时重音在前
      individualism|a hero on her own path;family first;great ideas and loneliness|individualism puts each person first; selfishness thinks only of oneself|individualism 是个人主义；selfishness 是自私|intermediary=an intermediary is a go-between, not a belief=intermediary 是中间人;requisition=a requisition is a demand for supplies, not a belief=requisition 是申领单;centralization=centralization is holding power in one place, not a belief in each person=centralization 是集中化|rugged individualism · value individualism|*individual* + *-ism*|*individual* 加 *-ism*
    `,
  },
});

const viewsAndGuards = vocabularyTopic({
  id: "c2-words-rule-and-order-2",
  title: t("Rule and order, 2", "规则与秩序（二）"),
  summary: t(
    "Narrow views, old wars and those who show the way: sexism, puritanical, parochial, aboriginal, a blitz, a sword, a lance, a turret, a messenger and an usher.",
    "狭隘的观念、古代战争与引路人：性别歧视、清教徒式的、狭隘的、原住民的、闪电战、剑、长矛、塔楼、信使和引座员。",
  ),
  intro: t(
    "This topic gathers words from the edges of how societies keep order: narrow views, old weapons and walls, and the people who carry word and lead the way. **Sexism** is unfair treatment because someone is a man or a woman. **Puritanical** people are very strict about pleasure, and **parochial** views care only about one's own small area. **Aboriginal** people are the first people to live in a land. A **blitz** is a sudden, heavy attack, or a burst of effort. A **sword** has a long sharp blade and a **lance** a long pole with a point; a **turret** is a small tower on a castle. A **messenger** carries messages, and an **usher** shows people to their seats.",
    "本主题收集社会秩序边缘的一些词：狭隘的观念、古代的兵器和城墙，以及传递消息、引领方向的人。**sexism**（性别歧视）是因性别而不公对待他人。**puritanical**（清教徒式的）人对享乐极其严苛；**parochial**（狭隘的）眼光只关心自己的小地方。**aboriginal**（原住民的）人是最早生活在某片土地上的人。**blitz**（闪电战、突击）是突然猛烈的进攻，或一阵集中的努力。**sword**（剑）有长而锋利的刃，**lance**（长矛）是带尖的长杆；**turret**（塔楼）是城堡上的小塔。**messenger**（信使）传递消息，**usher**（引座员）领人入座。",
  ),
  prerequisites: ["c2-words-rule-and-order-1", "c1-words-power-and-control-2"],
  words: [
    word(
      "sexism",
      "unfair treatment of people because they are male or female",
      "性别歧视",
      "Paying women less for the same work is a clear case of {sexism}.|blitz turret | The book shows how {sexism} kept girls out of science for years.|blitz turret | The school has a policy against {sexism} and racism.|blitz turret",
      "blitz turret",
    ),
    word(
      "puritanical",
      "very strict about pleasure and right behavior, thinking that fun is wrong",
      "清教徒式的；道德上极严格的",
      "Her {puritanical} uncle thought dancing was wicked.|aboriginal transatlantic | The town had {puritanical} rules that banned music on Sundays.|aboriginal transatlantic | He found the school's attitude to fashion rather {puritanical}.|aboriginal transatlantic",
      "aboriginal parochial",
    ),
    word(
      "parochial",
      "interested only in your own small area, not the wider world",
      "狭隘的；只顾本地的",
      "The newspaper was so {parochial} that it never reported foreign news.|aboriginal transatlantic | Travel cured him of his {parochial} views.|aboriginal transatlantic | We must not be {parochial}; the river flows through three countries.|aboriginal transatlantic",
      "aboriginal puritanical",
    ),
    word(
      "aboriginal Aboriginal",
      "belonging to the first people who lived in a land, especially Australia",
      "原住民的；土著的",
      "{Aboriginal} people have lived in Australia for over fifty thousand years.|Puritanical Parochial | The museum shows {aboriginal} rock paintings.|puritanical parochial | She studies the {aboriginal} languages of the north.|puritanical parochial",
      "puritanical parochial",
    ),
    word(
      "blitz blitzes blitzed",
      "a sudden heavy attack, especially from the air; a short burst of hard work",
      "闪电战；突击",
      "Many homes were destroyed in the {blitz} on the city.|turret lance | We had a cleaning {blitz} before the guests arrived.|turret lance | The team launched an advertising {blitz} for the new game.|turret lance",
      "turret lance",
    ),
    word(
      "sword swords",
      "a weapon with a long, sharp metal blade and a handle",
      "剑；刀",
      "The knight drew his {sword} and stepped forward.|turret usher | A {sword} hung above the fireplace in the old hall.|turret usher | The queen touched his shoulder with a {sword} to make him a knight.|turret usher",
      "turret usher",
    ),
    word(
      "lance lances",
      "a long pole with a sharp point, carried by soldiers on horseback",
      "长矛",
      "The knights rode at each other, each holding a {lance}.|turret messenger | His {lance} broke against the other rider's shield.|turret messenger | Soldiers on horseback once fought with the {lance}.|turret messenger",
      "turret messenger",
      "sword",
    ),
    word(
      "turret turrets",
      "a small tower on a castle or large building; the part of a tank that turns",
      "塔楼；炮塔",
      "The princess waved from the castle {turret}.|lance sword | Guards watched the valley from the {turrets}.|lances swords | The tank's {turret} turned slowly toward the hill.|messenger usher",
      "lance sword",
    ),
    word(
      "messenger messengers",
      "a person who carries a message or goods from one person to another",
      "信使；送信人",
      "The king sent a {messenger} on a fast horse.|turret sword | A bike {messenger} rushed the papers across the city.|turret sword | Don't blame the {messenger} for the bad news.|turret lance",
      "turret sword",
      "usher",
    ),
    word(
      "usher ushers ushered ushering",
      "a person who shows people to their seats; to lead someone somewhere",
      "引座员；引领",
      "The {usher} showed us to our seats in the dark theater.|sword turret | The guide {ushered} the visitors into the hall.|blitzed lanced | At the wedding, his brothers were the {ushers}.|swords turrets",
      "sword turret",
      "messenger",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *sword* is drawn, a *lance* is carried on horseback, a castle has *turrets*; a *messenger* is sent, an *usher* shows you to your seat; a *blitz* comes suddenly.",
        "*sword* 拔出，*lance* 骑马持握，城堡有 *turret*；*messenger* 被派出，*usher* 引你入座；*blitz* 突然而至。",
      ),
      meaning: t(
        "*Sexism* is unfairness by sex; *puritanical* is strict against pleasure; *parochial* looks only at one's own small place; *aboriginal* means of the first people of a land.",
        "*sexism* 是性别歧视；*puritanical* 是反对享乐般严苛；*parochial* 是只顾本地；*aboriginal* 是原住民的。",
      ),
      spell: t(
        "*Sword* has a silent w; *turret* has a double r; *Aboriginal* takes a capital for the people of Australia; *usher* has one s.",
        "*sword* 中 w 不发音；*turret* 有两个 r；指澳大利亚原住民时 *Aboriginal* 大写；*usher* 只有一个 s。",
      ),
    },
    notes: `
      sexism|paying women less;girls kept from science;a school policy|sexism is unfairness by sex; racism is unfairness by race|sexism 是性别歧视；racism 是种族歧视|blitz=a blitz is a sudden attack, not unfair treatment=blitz 是闪电战;turret=a turret is a small tower, not unfairness=turret 是塔楼|fight sexism · everyday sexism|*sex* + *-ism*|*sex* 加 *-ism*
      puritanical|an uncle and dancing;no music on Sundays;a school and fashion|puritanical means strict against pleasure; modest means not showy|puritanical 是清教徒式的；modest 是谦逊、朴素的|aboriginal=aboriginal means of the first people, not strict=aboriginal 是原住民的;transatlantic=transatlantic means across the ocean, not strict=transatlantic 是横跨大西洋的;parochial=parochial means narrow and local, not strict about fun=parochial 是狭隘的|a puritanical streak · puritanical rules|from the *Puritans*, a strict religious group|源自清教徒 *Puritans*
      parochial|no foreign news;views cured by travel;a river through three countries|parochial means caring only for one's small area; local simply means nearby|parochial 是狭隘的；local 是本地的|aboriginal=aboriginal means of the first people, not narrow in view=aboriginal 是原住民的;transatlantic=transatlantic means across the ocean, the opposite of local=transatlantic 是横跨大西洋的;puritanical=puritanical means strict against pleasure, not narrow in view=puritanical 是清教徒式的|parochial views · a parochial attitude|from *parish*, a church's small area|源自 *parish*（教区）
      aboriginal|fifty thousand years;rock paintings;languages of the north|aboriginal means of the first people of a land; native means born in a place|aboriginal 是原住民的；native 是本地出生的|puritanical/Puritanical=puritanical means strict against pleasure, not of the first people=puritanical 是清教徒式的;parochial/Parochial=parochial means narrow and local, not of the first people=parochial 是狭隘的|Aboriginal people · aboriginal art|capital *A* for the people of Australia|指澳大利亚原住民时大写
      blitz|bombs on a city;cleaning before guests;advertising for a game|a blitz is sudden and heavy; a raid is a short attack|blitz 是闪电战、突击；raid 是突袭|turret/Turret=a turret is a tower, not an attack=turret 是塔楼;lance/Lance=a lance is a weapon, not an attack=lance 是长矛|a bombing blitz · a cleaning blitz|from German *Blitz*, lightning|源自德语"闪电"
      sword|a knight stepping forward;above the fireplace;a queen making a knight|a sword has a long blade; a dagger is a short knife|sword 是剑；dagger 是匕首|turret=a turret is a tower, it cannot be drawn or held=turret 是塔楼;usher=an usher is a person, not a weapon=usher 是引座员;lance=a lance is a pole with a point, not drawn from a belt=lance 是长矛|draw a sword · a sword fight|silent w: *sword* sounds like *sord*|w 不发音
      lance|knights riding at each other;against a shield;soldiers on horseback|a lance is a long pole with a point; a spear is shorter and can be thrown|lance 是长矛；spear 是矛|turret=a turret is a tower, it cannot be held while riding=turret 是塔楼;messenger=a messenger is a person, not a pole=messenger 是信使|hold a lance · a broken lance|*lance* ends *-ance*|以 *-ance* 结尾
      turret|a princess waving;guards over the valley;a tank|a turret is a small tower on a building; a tower may stand alone|turret 是塔楼；tower 是塔|lance/lances=a lance is a weapon, you cannot wave from it=lance 是长矛;sword/swords=a sword is a weapon, you cannot stand in it=sword 是剑;messenger=a messenger is a person, not part of a tank=messenger 是信使;usher=an usher is a person, not part of a tank=usher 是引座员|a castle turret · a gun turret|double r: *tur-ret*|两个 r
      messenger|a king's fast horse;papers across the city;bad news|a messenger carries messages; a messenger is sent, an usher leads people in|messenger 是信使；usher 是引座员|turret=a turret is a tower, it cannot carry news=turret 是塔楼;sword=a sword is a weapon, it cannot be sent with papers=sword 是剑;lance=a lance is a weapon, it brings no news=lance 是长矛|send a messenger · shoot the messenger|*message* + *-nger*, with an n|*message* 加 *n* 加 *-ger*
      usher|a dark theater;visitors into a hall;a wedding|an usher shows people to seats; a guard keeps people out|usher 是引座员；guard 是守卫|sword/swords=a sword is a weapon, not a person who shows seats=sword 是剑;turret/turrets=a turret is a tower, not a person=turret 是塔楼;blitzed=to blitz is to attack, not to lead visitors in=blitz 是突击;lanced=to lance is to cut open, not to lead in=lance 是刺破|usher in · an usher at a wedding|one s: *usher*|只有一个 s
    `,
  },
});

/** topics are the word topics of rule and order. */
export const topics: readonly TopicDef[] = [placingPower, viewsAndGuards].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [placingPower, viewsAndGuards].map((v) => v.batch);
