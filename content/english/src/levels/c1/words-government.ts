// C1 words of government: the offices of a state and the people in them, and the words for how a state makes its
// laws (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const offices = vocabularyTopic({
  id: "c1-words-government-1",
  title: t("Government, 1", "政府（一）"),
  summary: t(
    "Offices and the people in them: presidential, a presidency, a prime minister, a chancellor, a senator, a legislator, a deputy, a superintendent, a commissioner and a spokesperson.",
    "职位和任职的人：总统的、总统任期、首相、总理、参议员、立法者、副手、主管、专员和发言人。",
  ),
  intro: t(
    "A president's term of office is a **presidency**, and anything that belongs to it is **presidential**. In Britain and Japan the government is led by a **prime minister**, and in Germany by a **chancellor**. A **senator** sits in a senate, and any **legislator** helps make the laws. A **deputy** is second in charge and takes over when the leader is away. A **superintendent** looks after a building, a police area or the schools of a district, a **commissioner** runs a public body such as a police force, and a **spokesperson** speaks for a group to the press.",
    "总统的任期是 **presidency**（总统任期），属于它的东西是 **presidential**（总统的）。英国和日本的政府由 **prime minister**（首相）领导，德国由 **chancellor**（总理）领导。**senator**（参议员）在参议院任职，**legislator**（立法者）参与制定法律。**deputy**（副手）位居第二，领导不在时代为负责。**superintendent**（主管、督学）管理一栋楼、一个警区或一个学区的学校，**commissioner**（专员）负责警队等公共机构，**spokesperson**（发言人）代表一个团体对媒体讲话。",
  ),
  prerequisites: ["b2-words-government"],
  words: [
    word(
      "presidential",
      "of or belonging to a president or a president's office",
      "总统的",
      "The {presidential} palace is where the president lives and works.|advisory liberal | Two candidates are running in this year's {presidential} election, and the winner will lead the country.|advisory liberal | Every {presidential} term in the United States lasts four years.|advisory liberal",
      "advisory liberal",
    ),
    word(
      "presidency presidencies",
      "the job of a president, or the time someone is president",
      "总统职位；总统任期",
      "During her {presidency}, she visited forty countries.|directive nationalism | He won the {presidency} in a close election.|directive nationalism | {Presidencies} in the United States last four years at a time.|Directives Nationalism",
      "directive nationalism",
    ),
    word(
      "prime~minister prime~ministers",
      "the leader of the government in countries such as Britain, Japan and India",
      "首相；总理",
      "The {prime minister} leads the government of the United Kingdom.|superintendent spokesperson | The king asked the leader of the largest party to become {prime minister}.|superintendent spokesperson | In Japan, the {prime minister} is chosen by the parliament, called the Diet.|superintendent spokesperson",
      "superintendent spokesperson",
    ),
    word(
      "chancellor chancellors",
      "the head of government in some countries such as Germany; in Britain, the minister in charge of money; the head of some universities",
      "总理；（英国）财政大臣；（大学）校长",
      "The {chancellor} is the head of the government of Germany.|senator spokesperson | In Britain, the {chancellor} decides how much tax people pay.|senator spokesperson | At the graduation, the university's {chancellor} handed out the degrees.|senator spokesperson",
      "senator spokesperson",
    ),
    word(
      "senator senators",
      "a member of a senate, such as the US Senate",
      "参议员",
      "Each US state elects two {senators} to Congress.|chancellors commissioners | The {senator} voted against the new law in the Senate.|chancellor commissioner | In ancient Rome, a {senator} was a member of the Senate.|chancellor commissioner",
      "chancellor commissioner",
    ),
    word(
      "legislator legislators",
      "a member of a group that makes laws",
      "立法者；立法机构成员",
      "{Legislators} are the people who make the laws.|Superintendents Commissioners | Every {legislator} in the parliament voted for the bill.|superintendent commissioner | The citizens wrote to their {legislators}, asking for a law on clean air.|superintendents commissioners",
      "superintendent commissioner",
    ),
    word(
      "deputy deputies",
      "the person second in charge, who acts for the leader when the leader is away",
      "副手；代理人",
      "When the head teacher is away, her {deputy} runs the school.|spokesperson senator | He is the {deputy} manager, second only to the manager.|spokesperson senator | The {deputy} leader takes over if the leader resigns.|spokesperson senator",
      "spokesperson senator",
    ),
    word(
      "superintendent superintendents",
      "a person in charge of a building, a police area or the schools of a district",
      "主管；督学；（英国）警司",
      "The {superintendent} of schools visited every classroom in the district.|senator legislator | Ask the building's {superintendent} to fix the broken heating.|senator legislator | A police {superintendent} is a senior officer in Britain.|senator legislator",
      "senator legislator",
    ),
    word(
      "commissioner commissioners",
      "a person in charge of a public body or a government department, or of a special task",
      "专员；长官",
      "The police {commissioner} is in charge of the whole police force of the city.|legislator chancellor | The government named a {commissioner} to look into the problems of the hospital.|legislator chancellor | As the city's fire {commissioner}, she runs every fire station.|legislator chancellor",
      "legislator chancellor",
    ),
    word(
      "spokesperson spokespeople",
      "a person who speaks for a group or an organization to the public",
      "发言人",
      "The {spokesperson} for the team read a statement to reporters.|superintendent chancellor | The government's {spokesperson} answers questions from the press every day.|superintendent chancellor | As the group's {spokesperson}, he speaks for all its members.|superintendent chancellor",
      "superintendent chancellor",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *prime minister* leads the government in Britain or Japan and a *chancellor* in Germany; a *senator* and a *legislator* make laws; a *deputy* is second in charge.",
        "*prime minister* 领导英国或日本的政府，*chancellor* 领导德国政府；*senator* 和 *legislator* 制定法律；*deputy* 位居第二。",
      ),
      meaning: t(
        "*Presidential* describes what belongs to a president and a *presidency* is the term itself; a *superintendent* and a *commissioner* run services, and a *spokesperson* only speaks for others.",
        "*presidential* 形容属于总统的事物，*presidency* 是任期本身；*superintendent* 和 *commissioner* 管理公共事务，*spokesperson* 只代表别人发言。",
      ),
      spell: t(
        "*Chancellor* has double l; *superintendent* ends *-ent*; *commissioner* has double m and double s; *deputy* becomes *deputies*.",
        "*chancellor* 有两个 l；*superintendent* 以 *-ent* 结尾；*commissioner* 有两个 m 和两个 s；*deputy* 复数是 *deputies*。",
      ),
    },
    notes: `
      presidential|the president's palace;an election for a leader;a term in the United States|presidential means of a president; parliamentary means of a parliament|presidential 是总统的；parliamentary 是议会的|advisory=advisory means only giving advice, not belonging to a president=advisory 是咨询性的;liberal=liberal is about open, free ideas, not about the head of state=liberal 是自由主义的|a presidential election · the presidential palace|*president* + *-ial*: the t sounds like sh|*president* 加 *-ial*，t 读作 sh
      presidency|forty countries visited;a close election;four years at a time|a presidency is the office or term of a president; a president is the person|presidency 是总统任期；president 是总统本人|directive/directives=a directive is an official order, not a time in office=directive 是指令;nationalism=nationalism is love of one's nation, not an office someone wins=nationalism 是民族主义|during his presidency · win the presidency|*presidency* ends *-ency*|*presidency* 以 *-ency* 结尾
      prime minister|the UK government;the largest party;the Diet in Japan|a prime minister leads a parliament's government; a president is usually elected by the people directly|prime minister 是首相；president 是总统|superintendent=a superintendent is in charge of a building, a police area or schools, not a country=superintendent 是主管;spokesperson=a spokesperson speaks for a group but doesn't lead the government=spokesperson 是发言人|the Prime Minister · become prime minister|*prime minister* is two words|*prime minister* 是两个词
      chancellor|the German government;taxes in Britain;a university graduation|a chancellor heads a government, a treasury or a university; a senator is a member of a senate|chancellor 是总理、财政大臣或校长；senator 是参议员|senator=a senator is one member of a senate, not the head of a government, the money or a university=senator 是参议员;spokesperson=a spokesperson speaks for others but doesn't set taxes or hand out degrees=spokesperson 是发言人|the German chancellor · Chancellor of the Exchequer|*chancellor* has double l: CHAN · suh · ler|*chancellor* 有两个 l
      senator|two per US state;a vote in the Senate;ancient Rome|a senator sits in a senate; a chancellor leads a government|senator 是参议员；chancellor 是总理|chancellor=a chancellor leads a whole government or a university and isn't elected two per state=chancellor 是总理、校长;commissioner=a commissioner runs a public body and isn't a member who votes in the Senate=commissioner 是专员|a US senator · senator for Ohio|*senator* ends *-or*|*senator* 以 *-or* 结尾
      legislator|people who make laws;a vote on a bill;letters about clean air|a legislator makes laws; a judge applies them|legislator 是立法者；judge 是法官|superintendent=a superintendent manages a place or a school district, not making laws=superintendent 是主管;commissioner=a commissioner carries out the rules and has no vote on bills=commissioner 是专员|state legislators · a legislator votes|*legislate* + *-or*|*legislate* 加 *-or*
      deputy|a school without its head;second to the manager;taking over from the leader|a deputy is second in charge; an assistant only helps|deputy 是副手；assistant 是助手|spokesperson=a spokesperson speaks for a leader but doesn't take the leader's place=spokesperson 是发言人;senator=a senator sits in a senate and isn't second in charge of a school or a team=senator 是参议员|deputy head · the deputy leader|*deputy* becomes *deputies*|*deputy* 复数为 *deputies*
      superintendent|schools of a district;broken heating;a police officer in Britain|a superintendent is in charge of a place or a service; a supervisor watches over workers|superintendent 是主管；supervisor 是监督者|senator=a senator is elected to make laws, not to look after schools, buildings or police=senator 是参议员;legislator=a legislator votes on laws and doesn't fix heating or lead officers=legislator 是立法者|superintendent of schools · police superintendent|*superintendent* ends *-ent*: soo · per · in · TEN · dent|*superintendent* 以 *-ent* 结尾
      commissioner|the police force of a city;the problems of a hospital;every fire station|a commissioner runs a public body or a task; a commission is the body itself|commissioner 是专员；commission 是委员会|legislator=a legislator votes on laws and isn't put in charge of a force or an inquiry=legislator 是立法者;chancellor=a chancellor leads a government or a university, not police or fire stations=chancellor 是总理、校长|police commissioner · a commissioner for|*commissioner* has double m and double s|*commissioner* 有两个 m 和两个 s
      spokesperson|a statement to reporters;questions from the press;speaking for all members|a spokesperson speaks for a group; a leader decides for it|spokesperson 是发言人；leader 是领导者|superintendent=a superintendent manages a building or a district rather than speaking to the press for a group=superintendent 是主管;chancellor=a chancellor heads a government or a university, and speaking for others isn't the job=chancellor 是总理、校长|a spokesperson for · a government spokesperson|*spokesperson* becomes *spokespeople*|*spokesperson* 复数为 *spokespeople*
    `,
  },
});

const lawmaking = vocabularyTopic({
  id: "c1-words-government-2",
  title: t("Government, 2", "政府（二）"),
  summary: t(
    "How a state makes its laws and the ideas behind it: governmental, legislative, legislate, parliamentary, a commonwealth, a directive, advisory, liberal, nationalism and capitalism.",
    "国家如何立法以及背后的理念：政府的、立法的、立法、议会的、联邦、指令、咨询性的、自由主义的、民族主义和资本主义。",
  ),
  intro: t(
    "What the state does is **governmental**. Parliaments **legislate**: their work is **legislative**, and in a **parliamentary** system the government needs the support of parliament. A **directive** is an official order, and an **advisory** body only gives advice. A **commonwealth** is a group of nations or a state run for the good of all. Ideas shape governments too: **liberal** ideas favor freedom, **nationalism** is a strong love of one's nation, and **capitalism** is an economy of private business and free markets.",
    "国家所做的事是 **governmental**（政府的）。议会 **legislate**（立法）：它的工作是 **legislative**（立法的），在 **parliamentary**（议会的）制度里政府需要议会支持。**directive**（指令）是正式命令，**advisory**（咨询性的）机构只提供建议。**commonwealth**（联邦、共同体）是国家的联合，或为全民福祉而治理的国家。理念也塑造政府：**liberal**（自由主义的）理念崇尚自由，**nationalism**（民族主义）是对本民族的强烈热爱，**capitalism**（资本主义）是私营企业和自由市场的经济。",
  ),
  prerequisites: ["c1-words-government-1"],
  words: [
    word(
      "governmental",
      "of or done by a government",
      "政府的",
      "A non-{governmental} organization, or NGO, is not run by the state.|advisory liberal | Schools, hospitals and other {governmental} services are paid for by taxes.|advisory liberal | The plan needs {governmental} approval before building can start.|advisory liberal",
      "advisory liberal",
    ),
    word(
      "legislative",
      "about making laws, or having the power to make them",
      "立法的",
      "Parliament is the {legislative} branch: it makes the laws.|advisory presidential | The new rules went through a long {legislative} process before they became law.|advisory presidential | Congress holds {legislative} power in the United States.|advisory presidential",
      "advisory presidential",
    ),
    word(
      "legislate legislates legislated legislating",
      "to make a law about something",
      "立法；制定法律",
      "Parliament {legislated} to ban smoking in restaurants.|elected inspected | The government plans to {legislate} for a higher minimum wage.|elect inspect | Only Congress has the power to {legislate} in this area.|elect inspect",
      "elect inspect",
    ),
    word(
      "parliamentary",
      "of a parliament, or having a government chosen from a parliament",
      "议会的",
      "After the {parliamentary} elections, the party with the most seats forms the government.|presidential advisory | The prime minister answers questions in the weekly {parliamentary} session.|presidential advisory | The new law was passed by a large {parliamentary} majority.|presidential advisory",
      "presidential advisory",
    ),
    word(
      "commonwealth commonwealths",
      "a group of nations that work together; a state run for the good of all its people",
      "联邦；共同体",
      "Britain, India and Canada belong to a {commonwealth} of nations that work together.|nationalism capitalism | Four US states, such as Virginia, call themselves a {commonwealth}.|nationalism capitalism | The idea of a {commonwealth} is a state run for the good of all its people.|nationalism capitalism",
      "nationalism capitalism",
    ),
    word(
      "directive directives",
      "an official order or instruction",
      "指令；指示",
      "The manager sent a {directive} telling all staff to wear name badges.|commonwealth capitalism | Under a new EU {directive}, all phone chargers must fit the same plug.|commonwealth capitalism | The school followed the ministry's {directive} to close during the storm.|commonwealth capitalism",
      "commonwealth capitalism",
    ),
    word(
      "advisory advisories",
      "giving advice only, without the power to decide; a warning notice",
      "咨询性的；顾问的；（官方）警告通知",
      "The committee's role is only {advisory}: it gives advice but cannot decide.|legislative presidential | Scientists sit on the {advisory} board that helps the minister decide.|legislative presidential | The weather service issued a travel {advisory} warning drivers about ice.|legislative presidential",
      "legislative presidential",
    ),
    word(
      "liberal liberals",
      "open to new ideas and in favor of personal freedom; generous, given in large amounts",
      "自由主义的；开明的；大方的",
      "Her parents are quite {liberal} and let her make her own choices.|presidential governmental | The {liberal} party wants more personal freedom and fewer rules.|presidential governmental | The cook was {liberal} with the salt: there was far too much.|presidential governmental",
      "presidential governmental",
    ),
    word(
      "nationalism",
      "a strong love of one's own nation, or the wish of a people to have their own state",
      "民族主义；国家主义",
      "{Nationalism} is a strong love of one's own nation.|Capitalism Commonwealth | A wave of {nationalism} spread across Europe in the 1800s, as peoples wanted their own states.|capitalism commonwealth | Too much {nationalism} can make people distrust other countries.|capitalism commonwealth",
      "capitalism commonwealth",
    ),
    word(
      "capitalism",
      "an economic system in which businesses are owned privately and run for profit",
      "资本主义",
      "Under {capitalism}, most businesses are owned by private people, not the state.|nationalism commonwealth | {Capitalism} depends on free markets and competition.|Nationalism Commonwealth | Critics say {capitalism} makes some people very rich and leaves others poor.|nationalism commonwealth",
      "nationalism commonwealth",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Parliaments *legislate*, so their work is *legislative*; a *parliamentary* system answers to parliament; *governmental* means done by the state.",
        "议会 *legislate*，所以它的工作是 *legislative*；*parliamentary* 制度对议会负责；*governmental* 是由国家做的。",
      ),
      meaning: t(
        "A *directive* is an order, while *advisory* means only advising; *nationalism* is about the nation, *capitalism* about private business, and a *commonwealth* is a group of nations.",
        "*directive* 是命令，*advisory* 只是建议；*nationalism* 关乎民族，*capitalism* 关乎私营企业，*commonwealth* 是国家的联合。",
      ),
      spell: t(
        "*Parliamentary* keeps the *ia* of *parliament*; *legislative* ends *-ive*; *governmental* keeps the n of *government*.",
        "*parliamentary* 保留 *parliament* 中的 *ia*；*legislative* 以 *-ive* 结尾；*governmental* 保留 *government* 的 n。",
      ),
    },
    notes: `
      governmental|an NGO;services paid by taxes;approval before building|governmental means of the state; official means approved by those in authority|governmental 是政府的；official 是官方的|advisory=advisory means only giving advice, not belonging to the state=advisory 是咨询性的;liberal=liberal describes open, tolerant ideas, not the state that runs services=liberal 是自由主义的|a non-governmental organization · governmental approval|*government* + *-al*|*government* 加 *-al*
      legislative|the branch that makes laws;a long process before a law;the power of Congress|legislative is about making laws; executive is about carrying them out|legislative 是立法的；executive 是行政的|advisory=advisory bodies only give advice and don't make laws=advisory 是咨询性的;presidential=presidential means of the president, who doesn't make the laws in Parliament or Congress=presidential 是总统的|legislative power · the legislative branch|*legislative* is LEJ · is · lay · tiv|*legislative* 读 LEJ · is · lay · tiv
      legislate|a ban on smoking;a higher minimum wage;the power of Congress|to legislate is to make a law; to enforce is to make people obey it|legislate 是立法；enforce 是执行|elect/elected=to elect is to choose someone by voting, not to make a law=elect 是选举;inspect/inspected=to inspect is to look at something closely, not to pass laws=inspect 是检查|legislate for · legislate against|*legislate* is LEJ · is · late|*legislate* 读 LEJ · is · late
      parliamentary|seats after elections;the prime minister's weekly questions;a large majority for a law|parliamentary is of a parliament; presidential is of a president|parliamentary 是议会的；presidential 是总统的|presidential=presidential means of a president, but seats and majorities belong to a parliament=presidential 是总统的;advisory=advisory bodies only advise, while this is about the members of a parliament=advisory 是咨询性的|parliamentary elections · a parliamentary majority|*parliamentary* keeps the *ia* of *parliament*: par · luh · MEN · tuh · ree|*parliamentary* 保留 *parliament* 中的 *ia*
      commonwealth|nations that work together;Virginia;a state for the good of all|a commonwealth is a group of nations or a state; a federation is states under one central government|commonwealth 是联邦、共同体；federation 是联邦制国家|nationalism=nationalism is a feeling of love for one's nation, not a group of nations or a state=nationalism 是民族主义;capitalism=capitalism is an economic system, not a group of countries or a state you belong to=capitalism 是资本主义|the Commonwealth · a commonwealth of nations|*common* + *wealth*, one word|*common* 加 *wealth*，写成一个词
      directive|name badges for staff;phone chargers in the EU;a school closed in a storm|a directive is an official order; advice can be ignored|directive 是指令；advice 是建议|commonwealth=a commonwealth is a group of nations or a state, not an order someone sends=commonwealth 是联邦、共同体;capitalism=capitalism is a system of private business, not an instruction to follow=capitalism 是资本主义|issue a directive · under a directive|*direct* + *-ive*|*direct* 加 *-ive*
      advisory|a committee that can't decide;a board of scientists;a travel warning about ice|advisory means giving advice; legislative means making laws|advisory 是咨询性的；legislative 是立法的|legislative=legislative bodies make laws, while this one only advises or warns=legislative 是立法的;presidential=presidential means belonging to a president, not giving advice=presidential 是总统的|an advisory board · a travel advisory|*advisory* ends *-ory*, not *-ary*|*advisory* 以 *-ory* 结尾
      liberal|parents who let her choose;a party for freedom;too much salt|liberal means open-minded or generous; conservative means preferring old ways|liberal 是开明的、大方的；conservative 是保守的|presidential=presidential means of a president, not open-minded or generous=presidential 是总统的;governmental=governmental means run by the state, and parents or a cook can't be that=governmental 是政府的|liberal views · liberal with|*liberal* comes from Latin *liber*, free|*liberal* 源于拉丁语 *liber*，意为自由
      nationalism|love of one's nation;Europe in the 1800s;distrust of other countries|nationalism is a strong love of one's nation; patriotism is love of one's country without looking down on others|nationalism 是民族主义；patriotism 是爱国主义|capitalism=capitalism is about private business and profit, not loving one's nation=capitalism 是资本主义;commonwealth=a commonwealth is a group of nations, not a feeling=commonwealth 是联邦、共同体|a wave of nationalism · rising nationalism|*nation* + *-al* + *-ism*|*nation* 加 *-al* 再加 *-ism*
      capitalism|private owners of businesses;free markets;some rich and others poor|capitalism is private ownership for profit; socialism is shared ownership|capitalism 是资本主义；socialism 是社会主义|nationalism=nationalism is love of one's nation, not a system of private business=nationalism 是民族主义;commonwealth=a commonwealth is a state or a group of nations, not an economic system of markets=commonwealth 是联邦、共同体|under capitalism · free-market capitalism|*capital* + *-ism*|*capital* 加 *-ism*
    `,
  },
});

/** topics are the word topics of government. */
export const topics: readonly TopicDef[] = [offices, lawmaking].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [offices, lawmaking].map((v) => v.batch);
