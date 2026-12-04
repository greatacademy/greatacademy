// C1 words of rights and justice: rights and the ways people are denied them, and how people take part in public
// life (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const dignity = vocabularyTopic({
  id: "c1-words-rights-and-justice-1",
  title: t("Rights and justice, 1", "权利与公正（一）"),
  summary: t(
    "Rights and how people are denied them: human rights, slavery, deprivation, an indignity, humiliation, dehumanize, a humanist, mistreat, unjustly and inequity.",
    "权利以及人们如何被剥夺权利：人权、奴隶制、匮乏、侮辱、羞辱、使失去人性、人文主义者、虐待、不公正地和不公平。",
  ),
  intro: t(
    "**Human rights** are the rights every person has, such as freedom of speech and a fair trial. **Slavery**, owning people, denied them all. **Deprivation** is going without what you need, an **indignity** is treatment that hurts your self-respect, and **humiliation** is the shame it leaves. To **mistreat** people is to treat them badly, and to **dehumanize** them is to treat them as less than human. Someone punished **unjustly** is punished unfairly, and **inequity** is unfairness between groups. A **humanist** believes in human reason, kindness and dignity.",
    "**human rights**（人权）是每个人都享有的权利，如言论自由和公正审判。**slavery**（奴隶制）即占有他人，剥夺了一切权利。**deprivation**（匮乏、剥夺）是缺少所需之物，**indignity**（侮辱、有失尊严的事）是伤害自尊的对待，**humiliation**（羞辱）是它留下的耻辱感。**mistreat**（虐待）是恶劣地对待别人，**dehumanize**（使失去人性）是不把人当人看。被 **unjustly**（不公正地）惩罚就是受到不公的惩罚，**inequity**（不公平）是群体之间的不公。**humanist**（人文主义者）相信人的理性、善良和尊严。",
  ),
  prerequisites: ["c1-words-law-and-crime-2", "b2-words-rights"],
  words: [
    word(
      "human~rights",
      "the basic rights that every person should have, such as freedom and a fair trial",
      "人权",
      "The United Nations set out the basic {human rights} that every person should have.|indignities humiliations | Freedom of speech and the right to a fair trial are {human rights}.|indignities humiliations | Groups that protect {human rights} report on how prisoners are treated.|indignities humiliations",
      "indignities humiliations",
    ),
    word(
      "slavery",
      "the system of owning people and forcing them to work without pay",
      "奴隶制；奴役",
      "{Slavery} was ended in the United States in 1865.|Deprivation Inequity | Under {slavery}, people were owned by others and forced to work without pay.|deprivation inequity | The museum tells the history of {slavery} and how it was abolished.|deprivation inequity",
      "deprivation inequity",
    ),
    word(
      "deprivation deprivations",
      "not having the things you need, such as food, sleep or a right",
      "匮乏；剥夺",
      "Sleep {deprivation} makes it hard to think clearly.|slavery humiliation | Many children in the area grow up in {deprivation}, without enough food or warm clothes.|slavery humiliation | The {deprivation} of a prisoner's right to see a lawyer is against the law.|slavery humiliation",
      "slavery humiliation",
    ),
    word(
      "indignity indignities",
      "treatment that makes you lose respect for yourself or makes you feel foolish",
      "侮辱；有失尊严的事",
      "He suffered the {indignity} of being searched in front of everyone.|slavery deprivation | Old people should not face the {indignity} of being treated like children.|slavery deprivation | She bore every small {indignity} calmly, without losing her temper.|slavery deprivation",
      "slavery deprivation",
    ),
    word(
      "humiliation humiliations",
      "the feeling of being made to look foolish or ashamed in front of others",
      "羞辱；丢脸",
      "The {humiliation} of losing ten to nothing made the team train harder.|inequity deprivation | Laughing at someone's mistake in front of the class causes {humiliation}.|inequity deprivation | She felt deep {humiliation} when her secret was read out loud.|inequity deprivation",
      "inequity deprivation",
    ),
    word(
      "dehumanize dehumanizes dehumanized dehumanizing",
      "to treat people as if they were not human and had no feelings or rights",
      "使失去人性；不把人当人看",
      "Calling people names like *animals* can {dehumanize} them.|humanize empower | Prisoners were {dehumanized}, known only by numbers instead of names.|humanized empowered | Hateful posters {dehumanize} the other side, so people stop seeing them as people.|humanize empower",
      "humanize empower",
    ),
    word(
      "humanist humanists",
      "a person who believes in human reason, kindness and dignity rather than in any god; a scholar of ancient Greek and Roman writing",
      "人文主义者",
      "{Humanists} believe people can lead good lives through reason and kindness.|Pirates Jurors | The Renaissance {humanists} studied the writers of ancient Greece and Rome.|pirates jurors | Her {humanist} view puts human dignity and freedom at the center of everything.|pirate juror",
      "pirate juror",
    ),
    word(
      "mistreat mistreats mistreated mistreating",
      "to treat a person or an animal badly or cruelly",
      "虐待；苛待",
      "Anyone who {mistreats} animals can be punished by law.|sues trespasses | The workers said they had been {mistreated}: paid too little and shouted at.|sued trespassed | It is wrong to {mistreat} people because they are different.|sue trespass",
      "sue trespass",
    ),
    word(
      "unjustly",
      "in a way that is not fair",
      "不公正地；冤枉地",
      "He was {unjustly} accused of a crime he did not commit.|proudly cheerfully | Many people felt the prize was {unjustly} given to the wrong team.|proudly cheerfully | She was {unjustly} punished for something her brother did.|proudly cheerfully",
      "proudly cheerfully",
    ),
    word(
      "inequity inequities",
      "unfairness, especially an unfair difference between groups",
      "不公平；不公正",
      "There is great {inequity} between rich and poor schools in the region.|humiliation slavery | The report showed {inequity} in pay: women earned less for the same work.|humiliation slavery | The new tax was criticized for its {inequity}, since poor families paid more.|humiliation slavery",
      "humiliation slavery",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *mistreat* is to treat badly, to *dehumanize* is to treat as less than human; *unjustly* means unfairly; *slavery* is owning people.",
        "*mistreat* 是恶劣对待，*dehumanize* 是不把人当人；*unjustly* 是不公正地；*slavery* 是占有他人。",
      ),
      meaning: t(
        "An *indignity* is an act that hurts self-respect, *humiliation* the shame you feel, *deprivation* going without, and *inequity* unfairness between groups.",
        "*indignity* 是伤害自尊的行为，*humiliation* 是感到的羞耻，*deprivation* 是缺少所需，*inequity* 是群体间的不公。",
      ),
      spell: t(
        "*Inequity* is not *iniquity*; *dehumanize* is *de-* + *human* + *-ize*; *human rights* is two words.",
        "*inequity* 不是 *iniquity*；*dehumanize* 是 *de-* 加 *human* 加 *-ize*；*human rights* 是两个词。",
      ),
    },
    notes: `
      human rights|what the United Nations set out;free speech and a fair trial;how prisoners are treated|human rights belong to every person; civil rights belong to the citizens of a country|human rights 是人权；civil rights 是公民权利|indignity/indignities=indignities are acts that hurt people's self-respect, the opposite of what everyone should have=indignity 是侮辱;humiliation/humiliations=humiliations make people feel ashamed and aren't rights to protect=humiliation 是羞辱|protect human rights · human rights groups|*human rights* is two words and plural|*human rights* 是两个词，用复数
      slavery|the year 1865;people owned and forced to work;a museum's history|slavery is owning people; forced labor is making people work against their will|slavery 是奴隶制；forced labor 是强迫劳动|deprivation=deprivation is lacking things you need, not being owned by another person=deprivation 是匮乏;inequity=inequity is unfairness in general, not owning people=inequity 是不公平|the end of slavery · abolish slavery|*slave* drops its e before *-ery*|*slave* 去 e 加 *-ery*
      deprivation|lost sleep;children without food or clothes;a prisoner's right to a lawyer|deprivation is going without what you need; poverty is not having enough money|deprivation 是匮乏；poverty 是贫困|slavery=slavery is being owned by another person, not lacking sleep, food or a right=slavery 是奴隶制;humiliation=humiliation is being made to feel ashamed, not going without something you need=humiliation 是羞辱|sleep deprivation · deprivation of|*deprive* drops its e before *-ation*|*deprive* 去 e 加 *-ation*
      indignity|being searched in front of everyone;old people treated like children;small acts borne calmly|an indignity is an act that hurts your self-respect; humiliation is the shame you feel|indignity 是有失尊严的事；humiliation 是羞辱感|slavery=slavery is being owned by others for life, not one moment of lost respect=slavery 是奴隶制;deprivation=deprivation is going without things you need, not an act that hurts your pride=deprivation 是匮乏|suffer the indignity of · a small indignity|*in-* + *dignity*: not *undignity*|*in-* 加 *dignity*
      humiliation|losing ten to nothing;laughing at a mistake;a secret read aloud|humiliation is the shame of looking foolish; embarrassment is a lighter discomfort|humiliation 是羞辱；embarrassment 是尴尬|inequity=inequity is unfair treatment of groups, not the shame one person feels=inequity 是不公平;deprivation=deprivation is lacking what you need, not a feeling of shame=deprivation 是匮乏|feel humiliation · a public humiliation|*humiliate* drops its e before *-ion*|*humiliate* 去 e 加 *-ion*
      dehumanize|calling people names;prisoners known by numbers;hateful posters|to dehumanize is to treat as less than human; to mistreat is to treat badly|dehumanize 是使失去人性；mistreat 是虐待|humanize/humanized=to humanize is to make someone seem more human, the opposite=humanize 是使人性化;empower/empowered=to empower is to give people more power and confidence, not to treat them as less than human=empower 是赋权|dehumanize people · dehumanizing treatment|*de-* + *human* + *-ize*; British *dehumanise*|*de-* 加 *human* 加 *-ize*，英式拼作 *dehumanise*
      humanist|reason and kindness;writers of ancient Greece and Rome;dignity at the center|a humanist trusts human reason and kindness; a humanitarian helps people in need|humanist 是人文主义者；humanitarian 是人道主义者|pirate/pirates=pirates rob ships, which says nothing about ideas of human dignity=pirate 是海盗;juror/jurors=jurors decide one court case, not believing in reason or studying old writers=juror 是陪审员|a humanist view · Renaissance humanists|*human* + *-ist*|*human* 加 *-ist*
      mistreat|animals and the law;workers paid too little;people who are different|to mistreat is to treat badly; to dehumanize is to treat as less than human|mistreat 是虐待；dehumanize 是使失去人性|sue/sues/sued=to sue is to take someone to court, not to treat them cruelly=sue 是起诉;trespass/trespasses/trespassed=to trespass is to go onto land without permission, not to treat someone badly=trespass 是擅自进入|mistreat animals · be mistreated|*mis-* + *treat*, one word|*mis-* 加 *treat*，写成一个词
      unjustly|an accusation of a crime not committed;a prize for the wrong team;a punishment for a brother's act|unjustly means unfairly; unlawfully means against the law|unjustly 是不公正地；unlawfully 是违法地|proudly=proudly means with pride, but being blamed for another's act isn't about pride=proudly 是骄傲地;cheerfully=cheerfully means happily, which doesn't show the unfairness here=cheerfully 是高兴地|unjustly accused · unjustly punished|*un-* + *just* + *-ly*|*un-* 加 *just* 加 *-ly*
      inequity|rich and poor schools;pay for the same work;a tax that hits the poor|inequity is unfairness; inequality is any difference in size or amount|inequity 是不公平；inequality 是不平等|humiliation=humiliation is the shame one person feels, not unfair differences between groups=humiliation 是羞辱;slavery=slavery is owning people, not an unfair gap in pay or schools=slavery 是奴隶制|inequity in · health inequities|*inequity* with e, unlike *iniquity*, which means wickedness|*inequity* 用 e，*iniquity* 意为邪恶
    `,
  },
});

const takingPart = vocabularyTopic({
  id: "c1-words-rights-and-justice-2",
  title: t("Rights and justice, 2", "权利与公正（二）"),
  summary: t(
    "Groups and taking part: unrest, an exodus, a faction, the elite, collective, participation, involvement, a voter, a nomination and electoral.",
    "群体与参与：动乱、大批离去、派系、精英、集体的、参与、参与、选民、提名和选举的。",
  ),
  intro: t(
    "When people are angry with their government there may be **unrest**, and when many leave a place at once there is an **exodus**. A **faction** is a group inside a party that disagrees with the rest, and the **elite** are the richest or most powerful few. What a whole group does together is **collective**. **Participation** and **involvement** both mean taking part. A **voter** chooses in an election, and the **electoral** system decides how votes become seats; a **nomination** puts someone forward for a post or a prize.",
    "人们对政府不满时可能出现 **unrest**（动乱、不安），许多人同时离开某地就是 **exodus**（大批离去）。**faction**（派系）是党内与其他人意见不合的小团体，**elite**（精英）是最富有或最有权力的少数人。整个群体一起做的事是 **collective**（集体的）。**participation** 和 **involvement** 都表示参与。**voter**（选民）在选举中投票，**electoral**（选举的）制度决定选票如何变成议席；**nomination**（提名）是推举某人担任职位或角逐奖项。",
  ),
  prerequisites: ["c1-words-rights-and-justice-1"],
  words: [
    word(
      "unrest",
      "a situation in which many people are angry and protest, sometimes with violence",
      "动乱；不安",
      "Rising food prices led to {unrest} in the cities, with protests every day.|faction elite | After the election there was a week of {unrest}, and shops stayed closed.|faction elite | The government tried to calm the {unrest} by lowering prices.|faction elite",
      "faction elite",
    ),
    word(
      "exodus",
      "a time when a large number of people leave a place together",
      "大批离去；大批出走",
      "The drought caused a mass {exodus} of farmers to the cities.|unrest nomination | Every summer, the {exodus} from the city to the beaches fills the roads.|unrest nomination | After the mine closed, the town saw a steady {exodus} of young people.|unrest nomination",
      "unrest nomination",
    ),
    word(
      "faction factions",
      "a small group within a larger group, such as a party, that disagrees with the rest",
      "派系；派别",
      "The party split into two {factions} that could not agree.|voters nominations | One {faction} of the club wanted to sell the ground; the other wanted to keep it.|voter nomination | Fighting between {factions} weakened the government.|voters nominations",
      "voter nomination",
    ),
    word(
      "elite elites",
      "the small group of people who are the richest, most powerful or best at something",
      "精英；上层人士",
      "The country was run by a small {elite} of rich families.|unrest voter | Only the {elite} could afford to send their children to that school.|unrest voters | She trained with the {elite} athletes of the national team.|unrest voter",
      "unrest voter",
    ),
    word(
      "collective collectives",
      "done or shared by all the members of a group; a business owned and run by its workers",
      "集体的；共同的；集体企业",
      "The plan was a {collective} decision of the whole class.|personal private | Cleaning the beach was a {collective} effort: everyone helped.|personal private | Farmers formed a {collective} to sell their milk together.|personal private",
      "personal private",
    ),
    word(
      "participation",
      "taking part in an activity or an event",
      "参与；参加",
      "Thank you for your {participation} in the survey.|unrest exodus | Sports clubs encourage the {participation} of children of all abilities.|unrest exodus | Voter {participation} fell to its lowest level in years.|unrest exodus",
      "unrest exodus",
      "involvement",
    ),
    word(
      "involvement",
      "taking part in something, or being connected with it",
      "参与；牵连",
      "Parents' {involvement} in school life helps children do better.|nomination faction | He denied any {involvement} in the plan.|nomination faction | Her {involvement} with the charity began when she was a student.|nomination faction",
      "nomination faction",
    ),
    word(
      "voter voters",
      "a person who votes, or who has the right to vote, in an election",
      "选民；投票人",
      "Every {voter} gets one ballot paper.|faction elite | {Voters} lined up outside the polling station.|Factions Elites | The candidate tried to win the support of young {voters}.|factions elites",
      "faction elite",
    ),
    word(
      "nomination nominations",
      "putting someone forward for a post or a prize",
      "提名；推荐",
      "The film received five {nominations} for the top awards.|factions voters | Her {nomination} as party leader was announced on Monday.|faction voter | Each club can send one {nomination} for player of the year.|faction voter",
      "faction voter",
    ),
    word(
      "electoral",
      "of elections or voting",
      "选举的",
      "Your name must be on the {electoral} roll before you can vote.|collective elite | The country changed its {electoral} system so that small parties win more seats.|collective elite | The party's {electoral} defeat meant it lost half its seats.|collective elite",
      "collective elite",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Unrest* is angry protest, an *exodus* is many people leaving, and a *faction* is a group that disagrees inside a party.",
        "*unrest* 是愤怒的抗议，*exodus* 是许多人离开，*faction* 是党内意见不合的小团体。",
      ),
      meaning: t(
        "*Participation* and *involvement* both mean taking part; the *elite* are the powerful few, a *voter* is one person, and *electoral* is about elections.",
        "*participation* 和 *involvement* 都表示参与；*elite* 是有权势的少数人，*voter* 是一个投票的人，*electoral* 与选举有关。",
      ),
      spell: t(
        "*Elite* is ay · LEET with an e at the end; *electoral* ends *-oral*; *exodus* ends *-us*.",
        "*elite* 读 ay · LEET，以 e 结尾；*electoral* 以 *-oral* 结尾；*exodus* 以 *-us* 结尾。",
      ),
    },
    notes: `
      unrest|food prices and protests;a week after an election;lower prices to calm people|unrest is public anger and protest; a riot is violent disorder|unrest 是动乱；riot 是暴乱|faction=a faction is a small group inside a larger one, not a time of angry protests=faction 是派系;elite=the elite are the most powerful few, not a time of public anger=elite 是精英|social unrest · calm the unrest|*un-* + *rest*: no rest|*un-* 加 *rest*
      exodus|farmers during a drought;summer trips to the beaches;young people after a mine closed|an exodus is many leaving at once; migration is moving to live elsewhere|exodus 是大批离去；migration 是迁移|unrest=unrest is angry protest, not people leaving a place in large numbers=unrest 是动乱;nomination=a nomination is putting someone forward for a post or a prize, not people moving away=nomination 是提名|a mass exodus · an exodus from|*exodus* is EK · suh · dus|*exodus* 读 EK · suh · dus
      faction|a party split in two;a club's ground;fighting in a government|a faction is a group that disagrees within a larger one; a party is the whole|faction 是派系；party 是政党|voter/voters=a voter is one person who votes, not a group within a party or a club=voter 是选民;nomination/nominations=a nomination puts someone forward for a post, not a group that disagrees=nomination 是提名|rival factions · a faction of|*faction* ends *-tion*|*faction* 以 *-tion* 结尾
      elite|rich families who rule;an expensive school;athletes of a national team|the elite are the best or most powerful few; the majority are most people|elite 是精英；majority 是大多数|unrest=unrest is angry protest, not the small group with power or the best=unrest 是动乱;voter/voters=voters are ordinary people who vote, not the richest few or the best athletes=voter 是选民|the ruling elite · elite athletes|*elite* is ay · LEET|*elite* 读 ay · LEET
      collective|a decision of the whole class;cleaning a beach;farmers selling milk|collective means done by a whole group; individual means done by one person|collective 是集体的；individual 是个人的|personal=personal means of one person, but here everyone takes part=personal 是个人的;private=private means kept to oneself, not shared by a whole group=private 是私人的|a collective decision · a collective effort|*collect* + *-ive*|*collect* 加 *-ive*
      participation|a survey;sports clubs for children;voters at an election|participation is taking part; attendance is just being there|participation 是参与；attendance 是出席|unrest=unrest is angry protest, not taking part in a survey or a sport=unrest 是动乱;exodus=an exodus is many people leaving a place, not taking part=exodus 是大批离去|participation in · voter participation|*participate* drops its e before *-ion*|*participate* 去 e 加 *-ion*
      involvement|parents and school life;a plan he denied;a charity since student days|involvement is taking part or being connected; commitment is promising effort|involvement 是参与；commitment 是投入|nomination=a nomination puts someone forward for a post, not taking part in something=nomination 是提名;faction=a faction is a group that disagrees with others in the same party, not being part of something=faction 是派系|involvement in · deny any involvement|*involve* keeps its e before *-ment*|*involve* 加 *-ment* 时保留 e
      voter|one ballot paper;a line at the polling station;young people's support|a voter casts a vote; a candidate asks for votes|voter 是选民；candidate 是候选人|faction/factions=a faction is a group inside a party, not one person who votes=faction 是派系;elite/elites=the elite are a small powerful group, not ordinary people casting ballots=elite 是精英|first-time voters · voter turnout|*vote* drops its e before *-er*|*vote* 去 e 加 *-er*
      nomination|five for awards;a party leader;player of the year|a nomination puts someone forward; an election chooses the winner|nomination 是提名；election 是选举|faction/factions=a faction is a group inside a party, not being put forward for a prize or a post=faction 是派系;voter/voters=a voter casts a ballot, while here someone is named as a candidate=voter 是选民|receive a nomination · a nomination for|*nominate* drops its e before *-ion*|*nominate* 去 e 加 *-ion*
      electoral|a roll of names before voting;seats for small parties;a defeat that lost seats|electoral is about elections; political is about government in general|electoral 是选举的；political 是政治的|collective=collective means shared by a group, not about elections=collective 是集体的;elite=elite means the best or most powerful, not to do with voting=elite 是精英的|the electoral roll · electoral system|*electoral* is ih · LEK · tuh · rul|*electoral* 读 ih · LEK · tuh · rul
    `,
  },
});

/** topics are the word topics of rights and justice. */
export const topics: readonly TopicDef[] = [dignity, takingPart].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [dignity, takingPart].map((v) => v.batch);
