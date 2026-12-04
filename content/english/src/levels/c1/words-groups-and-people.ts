// C1 words of groups and people: where people belong and whom they follow, and people by rank, wealth and role
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const belonging = vocabularyTopic({
  id: "c1-words-groups-and-people-1",
  title: t("Groups and people, 1", "群体与人们（一）"),
  summary: t(
    "Where people belong and whom they follow: a tribe, a villager, an islander, a countryman, an outsider, a devotee, a disciple, a fanatic, a collaborator and an overseer.",
    "人们归属哪里、追随谁：部落、村民、岛民、同胞、局外人、热衷者、门徒、狂热者、合作者和监工。",
  ),
  intro: t(
    "A **tribe** is a people with its own language and customs. A **villager** lives in a village and an **islander** on an island; your **countryman** comes from your own country, while an **outsider** does not belong. A **devotee** is a keen follower of something, a **disciple** follows a teacher, and a **fanatic** is so keen that it goes too far. A **collaborator** works with you on a project, and an **overseer** is in charge of other people's work.",
    "**tribe**（部落）是有自己语言和习俗的族群。**villager**（村民）住在村里，**islander**（岛民）住在岛上；**countryman**（同胞）来自你自己的国家，**outsider**（局外人）则不属于这个群体。**devotee**（热衷者）热爱某事物，**disciple**（门徒）追随一位老师，**fanatic**（狂热者）热衷到过头。**collaborator**（合作者）和你一起做项目，**overseer**（监工）管理别人的工作。",
  ),
  prerequisites: ["c1-words-war-2", "b2-words-groups-and-members"],
  words: [
    word(
      "tribe tribes",
      "a people who share a language, customs and often a leader, living as one community",
      "部落；部族",
      "Each {tribe} in the region has its own language and customs.|outsider devotee | The chief of the {tribe} welcomed the visitors.|outsider devotee | Football fans form their own {tribe}, wearing the same colors and singing the same songs.|outsider devotee",
      "outsider devotee",
    ),
    word(
      "villager villagers",
      "a person who lives in a village",
      "村民",
      "The {villagers} knew each other well, since only two hundred people lived there.|outsiders fanatics | Every {villager} helped rebuild the old bridge across the stream.|outsider fanatic | The {villagers} walked an hour to the nearest town to sell their eggs.|outsiders fanatics",
      "outsider fanatic",
    ),
    word(
      "islander islanders",
      "a person who lives on an island",
      "岛民",
      "The {islanders} take a boat to the mainland once a week to shop.|disciples overseers | Pacific {islanders} have sailed between islands for thousands of years.|disciples overseers | Every {islander} knows the times of the ferry by heart.|disciple overseer",
      "disciple overseer",
    ),
    word(
      "countryman countrymen",
      "a person from the same country as you",
      "同胞；同国人",
      "In the race, he was beaten by his own {countryman}: both runners were from Kenya.|disciple overseer | Abroad, it is nice to meet {countrymen} who speak your language.|disciples overseers | The poet loved his {countrymen} and wrote about the people of his nation.|disciples overseers",
      "disciple overseer",
    ),
    word(
      "outsider outsiders",
      "a person who does not belong to a group; someone not expected to win",
      "局外人；外人；不被看好的参赛者",
      "At her new school she felt like an {outsider}, since everyone else had known each other for years.|islander overseer | The family were seen as {outsiders} because they had moved from the city.|islanders overseers | An {outsider} won the race: nobody had expected her to have a chance.|Islander Overseer",
      "islander overseer",
    ),
    word(
      "devotee devotees",
      "a person who loves something very much and follows it keenly",
      "热衷者；爱好者；信徒",
      "As a {devotee} of jazz, he goes to every concert in town.|villager collaborator | {Devotees} of the singer waited all night for tickets.|Villagers Collaborators | She is a true {devotee} of old films and owns hundreds of them.|villager collaborator",
      "villager collaborator",
    ),
    word(
      "disciple disciples",
      "a follower of a teacher or a leader, who learns from them",
      "门徒；信徒；追随者",
      "The teacher's {disciples} wrote down everything he said.|islanders overseers | Plato, the most famous {disciple} of Socrates, wrote down his ideas.|islander overseer | The great chef's {disciples} now cook in restaurants all over the world.|islanders overseers",
      "islander overseer",
    ),
    word(
      "fanatic fanatics",
      "a person whose interest in something is extreme",
      "狂热者；迷",
      "He's a football {fanatic} who never misses a match.|collaborator countryman | Health {fanatics} count every calorie they eat.|collaborators countrymen | Only a {fanatic} would wait outside the shop for three days for a new phone.|collaborator countryman",
      "collaborator countryman",
    ),
    word(
      "collaborator collaborators",
      "a person who works with others on a piece of work",
      "合作者；协作者",
      "The two scientists were close {collaborators} for twenty years.|fanatics tribes | The writer and her {collaborator} finished the book together.|fanatic tribe | As a {collaborator} on the project, he wrote the music for the film.|fanatic tribe",
      "fanatic tribe",
    ),
    word(
      "overseer overseers",
      "a person in charge of other people's work or of a place",
      "监工；监督者",
      "The {overseer} checked that the workers in the fields kept to their tasks.|devotee tribe | The {overseer} of the building site made sure the work was done safely.|devotee tribe | The museum acts as {overseer} of the old castle and its gardens.|devotee tribe",
      "devotee tribe",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *villager* lives in a village and an *islander* on an island; your *countryman* is from your country; an *outsider* doesn't belong.",
        "*villager* 住在村里，*islander* 住在岛上；*countryman* 来自你的国家；*outsider* 不属于这里。",
      ),
      meaning: t(
        "A *devotee* loves something, a *disciple* follows a teacher, a *fanatic* goes too far; a *collaborator* works with you and an *overseer* is in charge.",
        "*devotee* 热爱某事物，*disciple* 追随老师，*fanatic* 热衷过头；*collaborator* 与你合作，*overseer* 负责管理。",
      ),
      spell: t(
        "*Devotee* and *overseer* end with double e; *disciple* has *sc*; *countryman* becomes *countrymen*.",
        "*devotee* 和 *overseer* 以两个 e 结尾；*disciple* 含 *sc*；*countryman* 复数是 *countrymen*。",
      ),
    },
    notes: `
      tribe|a language and customs;a chief and visitors;football fans in the same colors|a tribe is a people with shared customs; a clan is a group of families|tribe 是部落；clan 是氏族|outsider=an outsider is one person who doesn't belong, not a whole people with a chief=outsider 是局外人;devotee=a devotee is one keen follower, not a people with its own language=devotee 是热衷者|a tribe of · tribal customs|*tribe* gives *tribal*|*tribe* 派生 *tribal*
      villager|two hundred people who knew each other;a bridge over a stream;eggs sold in town|a villager lives in a village; a townsman lives in a town|villager 是村民；townsman 是镇民|outsider/outsiders=outsiders don't belong to the place, while these people live in the village=outsider 是局外人;fanatic/fanatics=a fanatic has extreme enthusiasm for something, which says nothing about living in a village=fanatic 是狂热者|local villagers · the villagers of|*village* drops its e before *-er*|*village* 去 e 加 *-er*
      islander|a boat to the mainland;the Pacific;the times of a ferry|an islander lives on an island; a mainlander lives on the mainland|islander 是岛民；mainlander 是大陆人|disciple/disciples=a disciple follows a teacher's ideas, which isn't about living on an island=disciple 是门徒;overseer/overseers=an overseer watches over workers, not someone living on an island=overseer 是监工|Pacific islanders · the islanders of|*island* has a silent s: EYE · lun · der|*island* 中的 s 不发音
      countryman|two runners from Kenya;meeting people abroad;a poet's nation|a countryman is from your country; a compatriot means the same in formal English|countryman 是同胞；compatriot 是正式说法|disciple/disciples=a disciple follows a teacher, not someone from the same country=disciple 是门徒;overseer/overseers=an overseer is in charge of workers, which has nothing to do with being from the same nation=overseer 是监工|a fellow countryman · my countrymen|*countryman* becomes *countrymen*|*countryman* 复数为 *countrymen*
      outsider|a new school;a family from the city;an unexpected winner|an outsider doesn't belong; a stranger is someone you don't know|outsider 是局外人；stranger 是陌生人|islander/islanders=an islander lives on an island, which doesn't make someone not belong or unlikely to win=islander 是岛民;overseer/overseers=an overseer is in charge of workers, not someone who doesn't fit in=overseer 是监工|feel like an outsider · a rank outsider|*out* + *sider*|*out* 加 *sider*
      devotee|jazz concerts;waiting all night for a singer;hundreds of old films|a devotee loves something keenly; a fanatic goes too far|devotee 是热衷者；fanatic 是狂热者|villager/villagers=a villager lives in a village, not someone keen on jazz, a singer or old films=villager 是村民;collaborator/collaborators=a collaborator works with others on a project, not a keen follower=collaborator 是合作者|a devotee of · devotees of jazz|*devotee* ends with double e: dev · uh · TEE|*devotee* 以两个 e 结尾
      disciple|a teacher's words written down;Plato and Socrates;a great chef's cooks|a disciple follows and learns from a teacher; a student just studies|disciple 是门徒；student 是学生|islander/islanders=an islander lives on an island, not someone who follows a teacher=islander 是岛民;overseer/overseers=an overseer watches over workers rather than learning from a master=overseer 是监工|a disciple of · his disciples|*disciple* has *sc*: dih · SY · pul|*disciple* 含 *sc*
      fanatic|never missing a match;counting every calorie;three days outside a shop|a fanatic is extremely keen; an enthusiast is keen in a healthy way|fanatic 是狂热者；enthusiast 是爱好者|collaborator/collaborators=a collaborator works with others, not someone with extreme enthusiasm=collaborator 是合作者;countryman/countrymen=a countryman is someone from the same country, which says nothing about how keen they are=countryman 是同胞|a football fanatic · a health fanatic|*fanatic* gives the short word *fan*|*fanatic* 缩短为 *fan*
      collaborator|two scientists for twenty years;finishing a book together;music for a film|a collaborator works with you; a competitor works against you|collaborator 是合作者；competitor 是竞争者|fanatic/fanatics=a fanatic is extremely keen on something, not someone working with you=fanatic 是狂热者;tribe/tribes=a tribe is a whole people, not one partner in a project=tribe 是部落|a close collaborator · collaborators on|*collaborate* drops its e before *-or*|*collaborate* 去 e 加 *-or*
      overseer|workers in the fields;a building site;a castle and its gardens|an overseer is in charge of work; a worker does it|overseer 是监工；worker 是工人|devotee=a devotee is a keen follower, not a person in charge of work=devotee 是热衷者;tribe=a tribe is a whole people, not a person who supervises=tribe 是部落|an overseer of · act as overseer|*oversee* + *-r*|*oversee* 加 *-r*
    `,
  },
});

const rank = vocabularyTopic({
  id: "c1-words-groups-and-people-2",
  title: t("Groups and people, 2", "群体与人们（二）"),
  summary: t(
    "People by rank, wealth and role: an occupant, a nobleman, a courtier, royalty, a commoner, a mogul, a millionaire, a keeper, a helper and an organizer.",
    "按地位、财富和角色划分的人：居住者、贵族、朝臣、王室、平民、大亨、百万富翁、看守人、帮手和组织者。",
  ),
  intro: t(
    "Kings, queens and princes are **royalty**. A **nobleman** has a title such as duke or earl, a **courtier** serves at a royal court, and a **commoner** is an ordinary person with no title. Today power often comes from money: a **mogul** owns great businesses, and a **millionaire** has a million or more. Other people are named by what they do: the **occupant** of a house lives in it, a **keeper** looks after animals, a lighthouse or a goal, a **helper** assists, and an **organizer** plans an event.",
    "国王、王后和王子是 **royalty**（王室）。**nobleman**（贵族）有公爵、伯爵等头衔，**courtier**（朝臣）在王宫供职，**commoner**（平民）是没有头衔的普通人。如今权力常来自金钱：**mogul**（大亨）拥有大企业，**millionaire**（百万富翁）有一百万以上的财产。还有人按所做之事命名：房子的 **occupant**（居住者）住在里面，**keeper**（看守人、饲养员、守门员）照看动物、灯塔或球门，**helper**（帮手）提供帮助，**organizer**（组织者）筹划活动。",
  ),
  prerequisites: ["c1-words-groups-and-people-1"],
  words: [
    word(
      "occupant occupants",
      "a person who lives in a building, or who is in a vehicle or a seat",
      "居住者；（车内）乘员",
      "The {occupants} of the flat were asked to leave during the fire drill.|moguls courtiers | The car was badly damaged, but its {occupants} were unhurt.|moguls courtiers | The letter was addressed simply to the {occupant} of the house.|mogul courtier",
      "mogul courtier",
    ),
    word(
      "nobleman noblemen",
      "a man who belongs to a family with a high social rank and a title",
      "贵族（男）",
      "The {nobleman} held the title of duke and owned much of the land.|commoner helper | In the Middle Ages, a {nobleman} was born into a family with a title and land.|commoner helper | The king made him a {nobleman}, with the title of earl.|commoner helper",
      "commoner helper",
    ),
    word(
      "courtier courtiers",
      "a person who served at a royal court, close to a king or a queen",
      "朝臣；廷臣",
      "The king's {courtiers} followed him everywhere in the palace.|commoners moguls | As a {courtier}, she spent her days at the royal palace, advising the queen.|commoner mogul | The {courtiers} wore fine clothes to please the emperor.|commoners moguls",
      "commoner mogul",
    ),
    word(
      "royalty royalties",
      "kings, queens and their families; a payment to a writer for each copy of their work sold",
      "王室成员；版税",
      "The guests were treated like {royalty}, with a red carpet and a feast.|commoners organizers | Kings, queens and princes are all {royalty}.|commoners organizers | Writers earn {royalties} for every copy of their book that is sold.|commoners organizers",
      "commoner organizer",
    ),
    word(
      "commoner commoners",
      "an ordinary person, without a noble title",
      "平民；庶民",
      "In old England, a {commoner} had no title and could not sit in the House of Lords.|nobleman courtier | As a {commoner}, he had to pay taxes that lords did not pay.|nobleman courtier | The prince married a {commoner}: she came from an ordinary family.|nobleman courtier",
      "nobleman courtier",
    ),
    word(
      "mogul moguls",
      "a very rich and powerful person in business or the media",
      "大亨；巨头",
      "The media {mogul} owns three newspapers and a TV channel.|commoner helper | She started with one shop and became a fashion {mogul}.|commoner helper | Hollywood {moguls} decide which films get made.|commoners helpers",
      "commoner helper",
    ),
    word(
      "millionaire millionaires",
      "a person who has a million dollars, pounds or more",
      "百万富翁",
      "He became a {millionaire} after selling his company.|keeper helper | {Millionaires} can afford houses on the beach.|Keepers Helpers | She is a self-made {millionaire}: she earned every penny herself.|keeper helper",
      "keeper helper",
    ),
    word(
      "keeper keepers",
      "a person who looks after animals, a place or a collection; a goalkeeper",
      "看守人；饲养员；守门员",
      "The {keeper} fed the lions at the zoo every morning.|organizer mogul | The lighthouse {keeper} lived alone by the sea.|organizer mogul | Our {keeper} saved the penalty and won the match.|organizer mogul",
      "organizer mogul",
    ),
    word(
      "helper helpers",
      "a person who helps another person with a task",
      "帮手；助手",
      "The teacher chose two {helpers} to hand out the books.|moguls occupants | Volunteers acted as {helpers} at the school sports day.|moguls occupants | The old man's {helper} does his shopping and cleans the house.|mogul occupant",
      "mogul occupant",
    ),
    word(
      "organizer organizers",
      "a person who plans and arranges an event or an activity",
      "组织者；筹办者",
      "The {organizers} of the festival hope for good weather.|occupants commoners | As the {organizer} of the trip, she booked the bus and the hotel.|occupant commoner | The race {organizers} set up the finish line.|occupants commoners",
      "occupant commoner",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Royalty* are kings and queens, a *nobleman* has a title, a *courtier* serves at court, and a *commoner* has no title at all.",
        "*royalty* 是国王和王后，*nobleman* 有头衔，*courtier* 在宫廷供职，*commoner* 没有任何头衔。",
      ),
      meaning: t(
        "A *mogul* is powerful in business and a *millionaire* simply rich; an *occupant* lives in a place, a *keeper* looks after it, a *helper* assists and an *organizer* plans.",
        "*mogul* 在商界有权势，*millionaire* 只是富有；*occupant* 住在某处，*keeper* 照看它，*helper* 帮忙，*organizer* 筹划。",
      ),
      spell: t(
        "*Millionaire* has double l and one n; *organizer* has a z, *organiser* in British English; *nobleman* becomes *noblemen*.",
        "*millionaire* 有两个 l、一个 n；*organizer* 用 z，英式拼作 *organiser*；*nobleman* 复数是 *noblemen*。",
      ),
    },
    notes: `
      occupant|a fire drill in a flat;a damaged car;a letter to a house|an occupant is whoever is in a place; an owner is whoever it belongs to|occupant 是居住者；owner 是所有者|mogul/moguls=a mogul is a powerful business person, not whoever lives in or sits in a place=mogul 是大亨;courtier/courtiers=a courtier serves at a royal court, not someone inside a flat or a car=courtier 是朝臣|the occupants of · the car's occupants|*occupy* gives *occupant*|*occupy* 派生 *occupant*
      nobleman|a duke with land;the Middle Ages;the title of earl|a nobleman has a title by birth or gift; a gentleman is a polite man|nobleman 是贵族；gentleman 是绅士|commoner=a commoner has no noble title, so a duke or an earl can't be one=commoner 是平民;helper=a helper just assists someone, which has nothing to do with titles or land=helper 是帮手|a wealthy nobleman · noblemen and knights|*noble* + *man*, one word|*noble* 加 *man*，写成一个词
      courtier|a king in his palace;advising a queen;fine clothes for an emperor|a courtier serves at court; a servant does housework|courtier 是朝臣；servant 是仆人|commoner/commoners=commoners were ordinary people, not those who lived and served at a royal court=commoner 是平民;mogul/moguls=a mogul is a powerful business person, not someone serving a king or a queen=mogul 是大亨|the king's courtiers · a royal courtier|*court* + *-ier*|*court* 加 *-ier*
      royalty|a red carpet and a feast;kings, queens and princes;money for each book sold|royalty are kings and queens; nobility are lords with titles|royalty 是王室；nobility 是贵族阶层|commoner/commoners=commoners are ordinary people without royal blood or payments from books=commoner 是平民;organizer/organizers=organizers plan events, not kings and queens or money from sales=organizer 是组织者|treated like royalty · earn royalties|*royal* + *-ty*; the plural *royalties* means payments|*royal* 加 *-ty*；复数 *royalties* 指版税
      commoner|the House of Lords;taxes lords didn't pay;a prince's bride from an ordinary family|a commoner has no title; a nobleman has one|commoner 是平民；nobleman 是贵族|nobleman=a nobleman has a title and land, the opposite of an ordinary person=nobleman 是贵族;courtier=a courtier lived at the royal court and often held a title, not an ordinary person=courtier 是朝臣|marry a commoner · a commoner by birth|*common* + *-er*|*common* 加 *-er*
      mogul|newspapers and a TV channel;one shop to a fashion empire;Hollywood films|a mogul is powerful in an industry; a millionaire is simply rich|mogul 是大亨；millionaire 是百万富翁|commoner/commoners=a commoner is an ordinary person without a title, not a powerful owner of businesses=commoner 是平民;helper/helpers=a helper assists others, not someone powerful who owns or decides=helper 是帮手|a media mogul · a business mogul|*mogul* is MOH · gul|*mogul* 读 MOH · gul
      millionaire|selling a company;houses on the beach;earning every penny|a millionaire has a million or more; a billionaire has a thousand million|millionaire 是百万富翁；billionaire 是亿万富翁|keeper/keepers=a keeper looks after something, which doesn't make anyone rich=keeper 是看守人;helper/helpers=a helper assists someone, not someone with a million in money=helper 是帮手|a self-made millionaire · become a millionaire|*millionaire* has double l and one n|*millionaire* 有两个 l、一个 n
      keeper|lions at the zoo;a lighthouse;a penalty saved|a keeper looks after something; an owner possesses it|keeper 是看守人；owner 是主人|organizer=an organizer plans events, not someone who looks after animals or a goal=organizer 是组织者;mogul=a mogul is a powerful business owner, not someone who looks after a lighthouse or a goal=mogul 是大亨|a zoo keeper · a lighthouse keeper|*keep* + *-er*|*keep* 加 *-er*
      helper|books handed out;a school sports day;shopping and cleaning|a helper assists with a task; an expert knows it best|helper 是帮手；expert 是专家|mogul/moguls=a mogul is a powerful business person, not someone who hands out books or does shopping=mogul 是大亨;occupant/occupants=an occupant just lives in or sits in a place, not someone who helps=occupant 是居住者|a willing helper · helpers at|*help* + *-er*|*help* 加 *-er*
      organizer|a festival and the weather;a bus and a hotel booked;a finish line|an organizer plans an event; a participant takes part in it|organizer 是组织者；participant 是参与者|occupant/occupants=an occupant is someone who lives in or sits in a place, not who plans an event=occupant 是居住者;commoner/commoners=a commoner is an ordinary person without a title, which says nothing about planning=commoner 是平民|the organizers of · race organizers|*organize* drops its e before *-er*; British *organiser*|*organize* 去 e 加 *-er*，英式拼作 *organiser*
    `,
  },
});

/** topics are the word topics of groups and people. */
export const topics: readonly TopicDef[] = [belonging, rank].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [belonging, rank].map((v) => v.batch);
