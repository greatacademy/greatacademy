// C1 words of managing: running people and work, and choosing, approving and keeping them
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const running = vocabularyTopic({
  id: "c1-words-managing-1",
  title: t("Managing, 1", "管理（一）"),
  summary: t(
    "Running work: oversee, supervision, allocation, a liaison, a payroll, organizational, reorganize, streamline, standby and achievable.",
    "管理工作：监督、监管、分配、联络、工资名单、组织的、重组、精简、待命和可实现的。",
  ),
  intro: t(
    "A manager may **oversee** a team, keeping it under **supervision**. The **allocation** of work and money decides who gets what, and a **liaison** keeps two groups in touch. The **payroll** lists everyone a company pays. **Organizational** matters are about how a group is arranged; to **reorganize** is to arrange it again, and to **streamline** is to make it simpler. People or machines on **standby** are ready in case they are needed, and an **achievable** goal is one that can be reached.",
    "经理可以 **oversee**（监督）一个团队，使其处于 **supervision**（监管）之下。工作和钱的 **allocation**（分配）决定谁得到什么，**liaison**（联络、联络人）让两个团体保持沟通。**payroll**（工资名单）列出公司要付薪的每个人。**organizational**（组织的）事务关乎团体如何安排；**reorganize**（重组）是重新安排，**streamline**（精简）是使之更简单高效。处于 **standby**（待命）的人或机器随时备用，**achievable**（可实现的）目标是能够达到的。",
  ),
  prerequisites: ["c1-words-work-and-jobs-2", "b2-words-management"],
  words: [
    word(
      "oversee oversees oversaw overseen overseeing",
      "to watch over work or people to make sure that everything is done correctly",
      "监督；监管；主管",
      "A head teacher {oversees} the whole school, making sure everything runs well.|incurs leases | An engineer {oversaw} the building of the bridge from start to finish.|incurred leased | Her job is to {oversee} the training of new staff.|incur lease",
      "incur lease",
    ),
    word(
      "supervision",
      "watching over a person or an activity to make sure it is done safely and correctly",
      "监督；监管；指导",
      "Young children must swim under adult {supervision}.|allocation standby | Students do experiments under the {supervision} of a teacher.|allocation standby | The new workers need close {supervision} for the first month.|allocation standby",
      "allocation standby",
    ),
    word(
      "allocation allocations",
      "giving out an amount of something for a purpose; the amount given",
      "分配；配给；拨款",
      "The government's {allocation} of money for schools has risen.|liaison standby | The fair {allocation} of tasks gave each pupil one job.|liaison standby | Each team gets the same {allocation} of time on the court.|liaison standby",
      "liaison standby",
    ),
    word(
      "liaison liaisons",
      "keeping two groups in touch so that they work well together; a person who does this",
      "联络；联系；联络人",
      "She acts as a {liaison} between the school and the parents.|supervision standby | Close {liaison} between the two teams helped the project finish on time.|supervision standby | The hospital's {liaison} talks to patients' families and passes their questions to the doctors.|supervision standby",
      "supervision standby",
    ),
    word(
      "payroll payrolls",
      "the list of people a company employs and the pay each one gets",
      "工资名单；在职员工名单；工资总额",
      "The company has 300 people on its {payroll}.|liaison standby | The {payroll} office pays every worker on the last day of the month.|liaison standby | Wages are the biggest cost on the hotel's {payroll}.|liaison standby",
      "liaison standby",
    ),
    word(
      "organizational",
      "connected with how a group or a piece of work is arranged and run",
      "组织的；组织上的",
      "She has great {organizational} skills: her files are always in order.|achievable monetary | The club made big {organizational} changes, with new leaders and new rules.|achievable monetary | {Organizational} problems meant that nobody knew who was in charge.|Achievable Monetary",
      "achievable monetary",
    ),
    word(
      "reorganize reorganizes reorganized reorganizing",
      "to arrange or run something in a new way",
      "重组；改组；重新整理",
      "The teacher {reorganized} the classroom, moving the desks into groups.|oversaw incurred | The company plans to {reorganize} its offices into three new departments.|oversee incur | I {reorganize} my bookshelf every year, putting the books in a new order.|oversee incur",
      "oversee incur",
    ),
    word(
      "streamline streamlines streamlined streamlining",
      "to make a system or a process simpler and quicker",
      "精简；使效率更高",
      "The bank {streamlined} its forms, so opening an account takes five minutes.|oversaw incurred | We need to {streamline} the process and remove needless steps.|oversee incur | The new software {streamlines} ordering by cutting out paperwork.|oversees incurs",
      "oversee incur",
    ),
    word(
      "standby",
      "being ready to be used or to act if needed",
      "待命；备用",
      "Two nurses are on {standby} in case anyone is hurt.|supervision allocation | The {standby} generator gives power if the main supply fails.|supervision allocation | We flew {standby}, taking two empty seats at the last minute.|supervision allocation",
      "supervision allocation",
    ),
    word(
      "achievable",
      "possible to do or to reach",
      "可实现的；可达到的",
      "Running five kilometers is {achievable} for most beginners.|organizational monetary | Set goals that are {achievable}, not impossible.|organizational monetary | The target of 100 new members is {achievable} if we all help.|organizational monetary",
      "organizational monetary",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *oversee* is to watch over work; to *reorganize* is to arrange it again; to *streamline* is to make it simpler; people on *standby* are ready if needed.",
        "*oversee* 是监督工作；*reorganize* 是重新安排；*streamline* 是使之更简单；处于 *standby* 的人随时待命。",
      ),
      meaning: t(
        "*Supervision* is watching over people; *allocation* is sharing out; a *liaison* links two groups; the *payroll* lists who is paid; *organizational* is about arrangement; *achievable* means possible.",
        "*supervision* 是监管人；*allocation* 是分配；*liaison* 联系两个团体；*payroll* 列出领薪的人；*organizational* 关乎安排；*achievable* 是可实现的。",
      ),
      spell: t(
        "*Liaison* has i before and after the a; *oversee* becomes *oversaw* and *overseen*; *achievable* drops the e of *achieve*.",
        "*liaison* 中 a 前后各有一个 i；*oversee* 变为 *oversaw*、*overseen*；*achievable* 去掉 *achieve* 的 e。",
      ),
    },
    notes: `
      oversee|a whole school running well;a bridge from start to finish;training new staff|to oversee is to watch over work; to overlook is to miss something|oversee 是监督；overlook 是忽视|incur/incurs/incurred=to incur a cost is to bring it on yourself, not to watch over work=incur 是招致;lease/leases/leased=to lease is to rent something, not to supervise it=lease 是租赁|oversee the work · oversee a project|*oversee*, *oversaw*, *overseen*, like *see*|*oversee*、*oversaw*、*overseen*，同 *see* 的变化
      supervision|swimming children;experiments with a teacher;new workers in their first month|supervision is watching over people; inspection is checking things|supervision 是监管；inspection 是检查|allocation=allocation is sharing something out, not watching over people=allocation 是分配;standby=standby is being ready if needed, not watching over others=standby 是待命|under supervision · close supervision|*supervise* drops its e before *-ion*|*supervise* 去 e 加 *-ion*
      allocation|money for schools;one job for each pupil;time on the court|allocation is sharing out; collection is gathering in|allocation 是分配；collection 是收集|liaison=a liaison keeps groups in touch, not an amount shared out=liaison 是联络;standby=standby is being ready to act, not a share given out=standby 是待命|the allocation of · a fair allocation|*allocate* drops its e before *-ion*; double l|*allocate* 去 e 加 *-ion*，双写 l
      liaison|between school and parents;two teams finishing on time;passing families' questions to doctors|a liaison links two groups; a leader directs one|liaison 是联络人；leader 是领导|supervision=supervision is watching over people, not linking two groups=supervision 是监管;standby=standby is being ready to act, not passing messages between groups=standby 是待命|act as a liaison · close liaison|*liaison* has i on both sides of the a: lee · AY · zon|*liaison* 中 a 两侧各有 i
      payroll|300 people;paid on the last day of the month;wages for a hotel|the payroll lists who is paid; a salary is what one person earns|payroll 是工资名单；salary 是薪水|liaison=a liaison links two groups, not a list of paid staff=liaison 是联络人;standby=standby is being ready, not a list of workers=standby 是待命|on the payroll · the payroll office|*pay* + *roll*, one word|*pay* 加 *roll*，写成一个词
      organizational|files always in order;new leaders and new rules;nobody in charge|organizational is about arrangement; organic is about living things|organizational 是组织的；organic 是有机的|achievable=achievable means possible to reach, not about how a group is arranged=achievable 是可实现的;monetary=monetary is about money, not about arrangement=monetary 是货币的|organizational skills · an organizational change|*organization* + *-al*; British spelling has *s*|*organization* 加 *-al*；英式拼写用 *s*
      reorganize|desks into groups;three new departments;a bookshelf in a new order|to reorganize is to arrange again; to organize is to arrange the first time|reorganize 是重组；organize 是组织|oversee/oversaw=to oversee is to watch over work, not to arrange it again=oversee 是监督;incur/incurred=to incur a cost is to bring it on yourself, not to rearrange=incur 是招致|reorganize the office · reorganize into|*re-* + *organize*, no hyphen|*re-* 加 *organize*，不用连字符
      streamline|five-minute forms;needless steps removed;ordering without paperwork|to streamline is to make simpler; to simplify is to make easier to understand|streamline 是精简；simplify 是简化|oversee/oversees/oversaw=to oversee is to watch over work, not to make it simpler=oversee 是监督;incur/incurs/incurred=to incur a cost is to bring it on yourself, not to cut steps=incur 是招致|streamline the process · a streamlined system|*stream* + *line*, one word|*stream* 加 *line*，写成一个词
      standby|nurses ready in case;a generator if the power fails;empty seats at the last minute|standby is being ready if needed; a backup is a copy kept in case|standby 是待命；backup 是备份|supervision=supervision is watching over people, not being ready to act=supervision 是监管;allocation=allocation is sharing out, not waiting ready=allocation 是分配|on standby · a standby generator|*stand* + *by*, one word as a noun|名词 *standby* 写成一个词
      achievable|five kilometers for beginners;goals that are not impossible;100 new members|achievable means possible to reach; achieved means already reached|achievable 是可实现的；achieved 是已实现的|organizational=organizational is about how a group is arranged, not whether a goal can be reached=organizational 是组织的;monetary=monetary is about money, not about what is possible=monetary 是货币的|an achievable goal · realistic and achievable|*achieve* drops its e before *-able*|*achieve* 去 e 加 *-able*
    `,
  },
});

const choosing = vocabularyTopic({
  id: "c1-words-managing-2",
  title: t("Managing, 2", "管理（二）"),
  summary: t(
    "Choosing, approving and keeping: a shortlist, a nominee, certify, certification, authorize, attainment, attainable, retention, resignation and a benchmark.",
    "挑选、批准和留用：入围名单、被提名人、证明、认证、授权、达到、可达到的、保留、辞职和基准。",
  ),
  intro: t(
    "Before a final choice, the best candidates go on a **shortlist**, and a person put forward for a prize or a post is a **nominee**. To **certify** is to state officially that something is true or good enough, and the paper that does so is a **certification**. To **authorize** is to give official permission. **Attainment** is reaching a goal, and a goal that can be reached is **attainable**. **Retention** is keeping something, such as staff, and **resignation** is leaving a job of your own choice. A **benchmark** is a standard to measure others against.",
    "最终选择之前，最好的候选人进入 **shortlist**（入围名单），被推举角逐奖项或职位的人是 **nominee**（被提名人）。**certify**（证明）是正式声明某事属实或合格，证明它的文件是 **certification**（认证、证书）。**authorize**（授权）是正式准许。**attainment**（达到、成就）是达到目标，能达到的目标是 **attainable**（可达到的）。**retention**（保留）是留住某物，比如员工，**resignation**（辞职）是主动离职。**benchmark**（基准）是用来衡量其他事物的标准。",
  ),
  prerequisites: ["c1-words-managing-1"],
  words: [
    word(
      "shortlist shortlists shortlisted",
      "a short list of the best people or things, from which the final choice is made",
      "入围名单；候选名单",
      "Five books made the {shortlist} for the prize.|benchmark certification | Her name is on the {shortlist} of three people for the job.|benchmark certification | The judges drew up a {shortlist} of ten paintings.|benchmark certification",
      "benchmark certification",
    ),
    word(
      "nominee nominees",
      "a person who has been formally suggested for a prize or a post",
      "被提名人；被任命者",
      "The {nominee} for best actor thanked her family.|benchmark certification | Each {nominee} gave a short speech before the vote.|benchmark certification | The party chose a young {nominee} to run for mayor.|benchmark certification",
      "benchmark certification",
    ),
    word(
      "certify certifies certified certifying",
      "to say officially that something is true, correct or good enough",
      "证明；证实；颁发证书",
      "The doctor {certified} that he was fit to work.|reorganized streamlined | The inspectors {certified} the food as organic.|reorganized streamlined | Only a qualified engineer can {certify} that the lift is safe.|reorganize streamline",
      "reorganize streamline",
    ),
    word(
      "certification certifications",
      "official proof that someone or something has reached a standard",
      "认证；证明；证书",
      "Divers need {certification} before they can dive alone.|retention resignation | The factory got {certification} for its safety standards.|retention resignation | The course ends with a test and a {certification}.|retention resignation",
      "retention resignation",
    ),
    word(
      "authorize authorizes authorized authorizing",
      "to give official permission for something",
      "授权；批准；准许",
      "Only the manager can {authorize} a refund.|reorganize streamline | Parents must {authorize} the school trip by signing a form.|reorganize streamline | Nobody {authorized} him to spend the club's money.|reorganized streamlined",
      "reorganize streamline",
    ),
    word(
      "attainment attainments",
      "reaching a goal or a level; what someone has achieved",
      "达到；获得；成就",
      "Pupils' {attainment} in maths has improved, with higher test scores.|resignation benchmark | Her {attainment} of a black belt took eight years.|resignation benchmark | Good teaching raises pupils' {attainment}.|resignation benchmark",
      "resignation benchmark",
    ),
    word(
      "attainable",
      "possible to reach or to get",
      "可达到的；可获得的",
      "With hard work, the goal is {attainable}.|organizational occupational | Is a perfect score really {attainable}?|organizational occupational | They set {attainable} targets for each pupil.|organizational occupational",
      "organizational occupational",
    ),
    word(
      "retention",
      "keeping something, such as staff, water or what you have learned",
      "保留；保持；记忆",
      "The company improved staff {retention} by raising pay, so fewer people left.|resignation certification | Reviewing notes helps the {retention} of new words in memory.|resignation certification | The camel's {retention} of water lets it cross the desert.|resignation certification",
      "resignation certification",
    ),
    word(
      "resignation resignations",
      "leaving a job or a post of your own choice; a letter saying you are leaving",
      "辞职；辞呈",
      "His {resignation} from the team came as a surprise.|retention attainment | She handed in her {resignation} and left the company a month later.|retention attainment | The minister announced his {resignation} after the election.|retention attainment",
      "retention attainment",
    ),
    word(
      "benchmark benchmarks",
      "a standard that other things can be measured or judged against",
      "基准；标准；参照",
      "The new phone sets a {benchmark} for battery life.|shortlist nominee | The test results give a {benchmark} for measuring progress.|shortlist nominee | Her record time became the {benchmark} for other runners.|shortlist nominee",
      "shortlist nominee",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *certify* is to state officially and to *authorize* is to permit; a *shortlist* holds the best few; a *nominee* is put forward; a *benchmark* is a standard to compare with.",
        "*certify* 是正式证明，*authorize* 是准许；*shortlist* 列出最好的几个；*nominee* 是被提名的人；*benchmark* 是用来比较的标准。",
      ),
      meaning: t(
        "*Retention* is keeping and *resignation* is leaving; *attainment* is reaching a goal and *attainable* means it can be reached; *certification* is official proof.",
        "*retention* 是保留，*resignation* 是辞职；*attainment* 是达到目标，*attainable* 是能达到的；*certification* 是正式证明。",
      ),
      spell: t(
        "*Certify* changes y to i in *certified*; *nominee* ends in double e; *shortlist* is one word.",
        "*certify* 变 *certified* 时 y 变 i；*nominee* 以双写 e 结尾；*shortlist* 是一个词。",
      ),
    },
    notes: `
      shortlist|five books for a prize;three people for a job;ten paintings|a shortlist is the best few; a list can be any length|shortlist 是入围名单；list 是任何清单|benchmark=a benchmark is a standard to measure against, not the few chosen=benchmark 是基准;certification=a certification is official proof, not a list of candidates=certification 是认证|make the shortlist · draw up a shortlist|*shortlist* is one word|*shortlist* 是一个词
      nominee|best actor;a speech before the vote;running for mayor|a nominee is put forward; a winner is chosen in the end|nominee 是被提名人；winner 是获胜者|benchmark=a benchmark is a standard, not a person put forward for a prize=benchmark 是基准;certification=a certification is official proof, not a candidate=certification 是认证|an award nominee · the party's nominee|*nominee* ends in double e, stressed at the end|*nominee* 以双 e 结尾，重音在末尾
      certify|fit to work;organic food;a safe lift|to certify is to state officially that something is true; to verify is to check that it is|certify 是证明；verify 是核实|reorganize/reorganized=to reorganize is to arrange again, not to state something officially=reorganize 是重组;streamline/streamlined=to streamline is to make simpler, not to declare something true=streamline 是精简|certify that · certified as|*certify* changes y to i before *-ed*|*certify* 加 *-ed* 时 y 变 i
      certification|divers before diving alone;safety standards;a test at the end of a course|certification is official proof; training is learning the skill|certification 是认证；training 是培训|retention=retention is keeping something, not proof of a standard=retention 是保留;resignation=resignation is leaving a job, not official proof=resignation 是辞职|get certification · safety certification|*certify* changes y to *-ication*|*certify* 去 y 加 *-ication*
      authorize|a refund;a school trip with a form;the club's money|to authorize is to give permission; to allow is the everyday word|authorize 是授权；allow 是允许|reorganize/reorganized=to reorganize is to arrange again, not to give permission=reorganize 是重组;streamline/streamlined=to streamline is to make simpler, not to permit=streamline 是精简|authorize a payment · authorized by|*author* + *-ize*; British spelling has *s*|*author* 加 *-ize*；英式拼写用 *s*
      attainment|higher test scores;a black belt after eight years;pupils taught well|attainment is reaching a level; effort is the work put in|attainment 是达到；effort 是努力|resignation=resignation is leaving a job, not reaching a goal=resignation 是辞职;benchmark=a benchmark is a standard to compare with, not what someone has achieved=benchmark 是基准|educational attainment · the attainment of|*attain* + *-ment*|*attain* 加 *-ment*
      attainable|a goal with hard work;a perfect score;targets for each pupil|attainable means can be reached; available means can be had now|attainable 是可达到的；available 是可得到的|organizational=organizational is about how a group is arranged, not whether a goal can be reached=organizational 是组织的;occupational=occupational is about a job, not about what is possible=occupational 是职业的|an attainable goal · easily attainable|*attain* + *-able*|*attain* 加 *-able*
      retention|staff kept by raising pay;new words in memory;a camel's water|retention is keeping; recruitment is taking new people on|retention 是保留；recruitment 是招聘|resignation=resignation is leaving a job, the opposite of keeping staff=resignation 是辞职;certification=certification is official proof, not keeping something=certification 是认证|staff retention · water retention|*retain* becomes *retent-* before *-ion*|*retain* 变为 *retent-* 再加 *-ion*
      resignation|a surprise for the team;a month's notice;a minister after an election|resignation is leaving by choice; dismissal is being made to leave|resignation 是辞职；dismissal 是解雇|retention=retention is keeping staff, not leaving a job=retention 是保留;attainment=attainment is reaching a goal, not leaving a post=attainment 是达到|hand in your resignation · announce a resignation|*resign* keeps its silent g, but the g is heard in *resignation*|*resign* 中 g 不发音，*resignation* 中 g 发音
      benchmark|battery life;measuring progress;a record time for runners|a benchmark is a standard to compare with; a target is a goal to reach|benchmark 是基准；target 是目标|shortlist=a shortlist is the best few to choose from, not a standard=shortlist 是入围名单;nominee=a nominee is a person put forward, not a standard to measure by=nominee 是被提名人|set a benchmark · a benchmark for|*bench* + *mark*, one word|*bench* 加 *mark*，写成一个词
    `,
  },
});

/** topics are the word topics of managing. */
export const topics: readonly TopicDef[] = [running, choosing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [running, choosing].map((v) => v.batch);
