// C1 words of law and crime: the people and acts of the law at work, and everyday crimes and wrongdoing
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const atWork = vocabularyTopic({
  id: "c1-words-law-and-crime-1",
  title: t("Law and crime, 1", "法律与犯罪（一）"),
  summary: t(
    "The law at work: enforcement, a juror, sue, infringe, an infringement, unauthorized, an investigator, an inspector, an accusation and a confession.",
    "法律的运作：执行、陪审员、起诉、侵犯、侵权、未经授权的、调查员、检查员、指控和供认。",
  ),
  intro: t(
    "Police officers work in law **enforcement**: they make sure laws are obeyed. An **investigator** finds out the facts of a case, and an **inspector** checks that rules are kept in kitchens, schools or trains. Someone who breaks a rule or a right **infringes** it, and the act is an **infringement**; doing something without permission is **unauthorized**. To **sue** someone is to take them to court. An **accusation** says that someone did wrong, a **confession** is admitting your own wrong, and each **juror** on a jury listens to both sides before the verdict.",
    "警察从事法律 **enforcement**（执行）工作：确保法律得到遵守。**investigator**（调查员）查明案件事实，**inspector**（检查员）检查厨房、学校或火车上的规定是否被遵守。违反规定或侵害权利是 **infringe**（侵犯），这种行为是 **infringement**（侵权、违反）；未经允许做事是 **unauthorized**（未经授权的）。**sue**（起诉）某人就是把他告上法庭。**accusation**（指控）是说别人做错了事，**confession**（供认）是承认自己的错，陪审团中的每位 **juror**（陪审员）在裁决前听取双方陈述。",
  ),
  prerequisites: ["c1-words-government-2", "b2-words-law"],
  words: [
    word(
      "enforcement",
      "making sure that people obey a law or a rule",
      "（法律的）执行；实施",
      "Law {enforcement} is the work of police officers who make sure laws are obeyed.|accusation confession | Strict {enforcement} of the speed limit has made the roads safer.|accusation confession | The city hired more officers for the {enforcement} of parking rules.|accusation confession",
      "accusation confession",
    ),
    word(
      "juror jurors",
      "a member of a jury, who listens to a court case and helps decide the verdict",
      "陪审员",
      "Each {juror} listened carefully to the witnesses before the jury decided.|inspector investigator | Twelve {jurors} must agree on the verdict.|inspectors investigators | She was called to court to serve as one of the {jurors}.|inspectors investigators",
      "inspector investigator",
    ),
    word(
      "sue sues sued suing",
      "to take someone to court to get money or put right a wrong",
      "起诉；控告",
      "The singer {sued} the newspaper for printing lies about her.|infringed confessed | If the builder doesn't fix the roof, we will {sue} him.|infringe confess | The company is being {sued} by its customers for selling unsafe toys.|infringed confessed",
      "infringe confess",
    ),
    word(
      "infringe infringes infringed infringing",
      "to break a law or a rule, or to take away someone's right",
      "侵犯；违反",
      "Copying the film without permission {infringes} copyright law.|enforces confesses | Searching a phone without permission {infringes} the owner's privacy.|enforces confesses | Companies must not {infringe} the rights of their workers.|enforce confess",
      "enforce confess",
    ),
    word(
      "infringement infringements",
      "an act that breaks a law or a rule, or takes away someone's right",
      "侵权；违反",
      "Using someone's photo without asking can be an {infringement} of copyright.|enforcement accusation | The court found that the shoes were a clear {infringement} of the design.|enforcement accusation | Reading private letters is an {infringement} of privacy.|enforcement accusation",
      "enforcement accusation",
    ),
    word(
      "unauthorized",
      "done without official permission",
      "未经授权的；未经许可的",
      "No {unauthorized} visitors are allowed past this door: you need a pass.|unemployed unconscious | He was fined for {unauthorized} use of the company's computers.|unemployed unconscious | Someone made an {unauthorized} copy of the key.|unemployed unconscious",
      "unemployed unconscious",
    ),
    word(
      "investigator investigators",
      "a person whose job is to find out the facts about a crime or an accident",
      "调查员；侦探",
      "A private {investigator} was hired to find the missing painting.|juror intruder | {Investigators} are still trying to find out what caused the fire.|Jurors Intruders | The {investigator} questioned every witness.|juror intruder",
      "juror intruder",
    ),
    word(
      "inspector inspectors",
      "a person whose job is to check that rules are kept; in Britain, a police officer of middle rank",
      "检查员；视察员；（英国）警督",
      "A health {inspector} checks that restaurant kitchens are clean.|juror shoplifter | The ticket {inspector} asked to see our train tickets.|juror shoplifter | A school {inspector} watched our lessons and wrote a report.|juror shoplifter",
      "juror shoplifter",
    ),
    word(
      "accusation accusations",
      "a statement that someone has done something wrong",
      "指控；谴责",
      "She denied the {accusation} that she had cheated in the test.|confession enforcement | He made a serious {accusation} against his neighbor, saying he had taken the money.|confession enforcement | Both sides made angry {accusations}, each blaming the other.|confessions infringements",
      "confession enforcement",
    ),
    word(
      "confession confessions",
      "a statement in which you admit that you did something wrong",
      "供认；坦白",
      "After hours of questioning, he made a full {confession}: he had taken the money.|accusation enforcement | Here's my {confession}: I ate the last biscuit.|accusation enforcement | The police said the {confession} was written by the thief himself.|accusation enforcement",
      "accusation enforcement",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *sue* is to take someone to court; to *infringe* is to break a rule or a right, and the act is an *infringement*; *enforcement* makes people obey.",
        "*sue* 是告上法庭；*infringe* 是违反规定或侵害权利，这种行为是 *infringement*；*enforcement* 是让人遵守。",
      ),
      meaning: t(
        "An *accusation* blames someone else, a *confession* admits your own wrong; an *investigator* finds facts, an *inspector* checks rules, a *juror* decides a verdict.",
        "*accusation* 指责别人，*confession* 承认自己的错；*investigator* 查明事实，*inspector* 检查规定，*juror* 参与裁决。",
      ),
      spell: t(
        "*Unauthorized* has *au* and a z; *sue* keeps its e in *sued* and drops it in *suing*; *juror* ends *-or*.",
        "*unauthorized* 含 *au* 和 z；*sue* 在 *sued* 中保留 e，在 *suing* 中去掉 e；*juror* 以 *-or* 结尾。",
      ),
    },
    notes: `
      enforcement|police officers;the speed limit;parking rules|enforcement makes people obey a law; legislation makes the law|enforcement 是执行；legislation 是立法|accusation=an accusation says someone did wrong, not making people obey a law=accusation 是指控;confession=a confession is admitting a wrong, not keeping rules in force=confession 是供认|law enforcement · strict enforcement|*enforce* + *-ment*|*enforce* 加 *-ment*
      juror|witnesses before the jury decides;twelve who agree on a verdict;serving in court|a juror is one member of a jury; a judge leads the trial|juror 是陪审员；judge 是法官|inspector/inspectors=an inspector checks that rules are followed and isn't part of a jury=inspector 是检查员;investigator/investigators=an investigator finds out the facts before a trial and doesn't decide the verdict=investigator 是调查员|serve as a juror · twelve jurors|*juror* ends *-or*: JOOR · er|*juror* 以 *-or* 结尾
      sue|lies in a newspaper;a roof not fixed;unsafe toys|to sue is to take someone to court; to accuse is to say they did wrong|sue 是起诉；accuse 是指责|infringe/infringed=to infringe is to break a rule or a right, and you can't infringe a person=infringe 是侵犯;confess/confessed=to confess is to admit your own wrong, not to take someone to court=confess 是供认|sue for · be sued by|*sue* gives *sued* and *suing*|*sue* 变为 *sued* 和 *suing*
      infringe|copying a film;a phone searched without permission;the rights of workers|to infringe is to break a rule or a right; to enforce is to make people keep it|infringe 是侵犯；enforce 是执行|enforce/enforces=to enforce a law is to make people obey it, the opposite of breaking it=enforce 是执行;confess/confesses=to confess is to admit a wrong you did, which a rule or a copy can't do=confess 是供认|infringe copyright · infringe a right|*infringe* ends with a soft g: in · FRINJ|*infringe* 的 g 读软音
      infringement|a photo used without asking;a copied design;private letters|an infringement breaks a rule or a right; an accusation only says it happened|infringement 是侵权；accusation 是指控|enforcement=enforcement makes people keep a rule, not breaking it=enforcement 是执行;accusation=an accusation says someone did wrong, but the wrong itself is the breaking of a right=accusation 是指控|copyright infringement · an infringement of|*infringe* keeps its e before *-ment*|*infringe* 加 *-ment* 时保留 e
      unauthorized|visitors without a pass;the company's computers;a copy of a key|unauthorized means without permission; illegal means against the law|unauthorized 是未经授权的；illegal 是违法的|unemployed=unemployed means without a job, which has nothing to do with permission=unemployed 是失业的;unconscious=unconscious means not awake, not without permission=unconscious 是失去知觉的|unauthorized use · unauthorized access|*un-* + *authorized*; British *unauthorised*|*un-* 加 *authorized*，英式拼作 *unauthorised*
      investigator|a missing painting;the cause of a fire;questioning witnesses|an investigator finds out the facts; an inspector checks rules|investigator 是调查员；inspector 是检查员|juror/jurors=a juror sits on a jury and decides a verdict rather than searching for facts=juror 是陪审员;intruder/intruders=an intruder enters a place without permission and doesn't find out facts=intruder 是闯入者|a private investigator · accident investigators|*investigate* + *-or*|*investigate* 去 e 加 *-or*
      inspector|restaurant kitchens;train tickets;lessons and a report|an inspector checks that rules are kept; a detective solves crimes|inspector 是检查员；detective 是侦探|juror=a juror decides a court case and doesn't check kitchens, tickets or lessons=juror 是陪审员;shoplifter=a shoplifter steals from shops, the opposite of checking rules=shoplifter 是商店扒手|a health inspector · a ticket inspector|*inspect* + *-or*|*inspect* 加 *-or*
      accusation|a denied claim of cheating;a neighbor and money;both sides blaming|an accusation blames someone else; a confession admits your own wrong|accusation 是指控；confession 是供认|confession/confessions=a confession admits your own wrong, while this blames someone else=confession 是供认;enforcement=enforcement makes people obey a law and isn't something said against a person=enforcement 是执行;infringement/infringements=an infringement is the breaking of a rule itself, not blaming someone for it=infringement 是侵权|make an accusation · deny an accusation|*accuse* drops its e before *-ation*|*accuse* 去 e 加 *-ation*
      confession|questions and a full admission;the last biscuit;written by the thief himself|a confession admits your own wrong; an apology says you are sorry|confession 是供认；apology 是道歉|accusation=an accusation blames someone else, while here people admit it themselves=accusation 是指控;enforcement=enforcement is making people obey laws, not admitting what you did=enforcement 是执行|make a confession · a full confession|*confess* + *-ion*: double s|*confess* 加 *-ion*，有两个 s
    `,
  },
});

const wrongs = vocabularyTopic({
  id: "c1-words-law-and-crime-2",
  title: t("Law and crime, 2", "法律与犯罪（二）"),
  summary: t(
    "Crimes and wrongdoing: an intruder, an intrusion, burgle, shoplifting, a shoplifter, piracy, a pirate, trespass, misconduct and wrongdoing.",
    "犯罪与不当行为：闯入者、侵扰、入室盗窃、商店行窃、商店扒手、盗版、海盗、擅自进入、不当行为和违法行为。",
  ),
  intro: t(
    "An **intruder** enters a place without permission, and an **intrusion** is any unwelcome entry, even into someone's private life. To **trespass** is to walk onto land where you may not go; to **burgle** a house is to break in and steal. **Shoplifting** is taking goods from a shop without paying, and the thief is a **shoplifter**. A **pirate** robs ships at sea, and **piracy** today also means copying films or software illegally. **Misconduct** is bad behavior at work or in a game, and **wrongdoing** is any act that breaks the law or the rules.",
    "**intruder**（闯入者）未经允许进入某地，**intrusion**（侵扰）是任何不受欢迎的闯入，甚至是闯入别人的私生活。**trespass**（擅自进入）是走进不许进入的土地；**burgle**（入室盗窃）是破门而入偷东西。**shoplifting**（商店行窃）是从商店拿东西不付钱，小偷是 **shoplifter**（商店扒手）。**pirate**（海盗）在海上抢劫船只，如今 **piracy**（海盗行为、盗版）也指非法复制电影或软件。**misconduct**（不当行为）是工作或比赛中的不良行为，**wrongdoing**（违法行为、坏事）是任何违反法律或规定的行为。",
  ),
  prerequisites: ["c1-words-law-and-crime-1"],
  words: [
    word(
      "intruder intruders",
      "a person who enters a place without permission, often to steal",
      "闯入者；入侵者",
      "The alarm went off when the {intruder} climbed through the window.|shoplifter pirate | The dog barked to warn us about the {intruder} in the garden.|shoplifter pirate | The guards make sure no {intruders} get into the palace.|shoplifters pirates",
      "shoplifter pirate",
    ),
    word(
      "intrusion intrusions",
      "coming into a place or a situation where you are not wanted",
      "侵扰；闯入",
      "She found the reporters' questions about her family an unwelcome {intrusion}.|piracy misconduct | Cameras in the changing room would be a serious {intrusion} on privacy.|piracy misconduct | Phone calls at dinner time are a constant {intrusion} into family life.|piracy misconduct",
      "piracy misconduct",
    ),
    word(
      "burgle burgles burgled burgling",
      "to break into a building and steal from it",
      "入室盗窃",
      "Our house was {burgled} while we were on holiday.|trespassed sued | Thieves {burgled} the shop and took all the phones.|trespassed sued | Lock your windows so nobody can {burgle} your flat.|trespass sue",
      "trespass sue",
    ),
    word(
      "shoplifting",
      "stealing goods from a shop while it is open",
      "商店行窃",
      "Cameras in the store help stop {shoplifting}.|piracy trespass | The store loses thousands of dollars a year to {shoplifting}.|piracy trespass | Taking a sweet without paying is {shoplifting}, even if it is small.|piracy trespass",
      "piracy trespass",
    ),
    word(
      "shoplifter shoplifters",
      "a person who steals goods from a shop while it is open",
      "商店扒手",
      "The security guard stopped the {shoplifter} at the shop door with stolen clothes.|intruder pirate | {Shoplifters} hide goods in their bags and leave without paying.|Intruders Pirates | The store's sign says that all {shoplifters} will be reported to the police.|intruders pirates",
      "intruder pirate",
    ),
    word(
      "piracy",
      "robbing ships at sea; copying films, music or software illegally",
      "海盗行为；盗版",
      "Downloading films illegally is a kind of {piracy}.|shoplifting misconduct | Ships in some seas still face {piracy}, so they travel with guards.|shoplifting misconduct | Software {piracy} costs computer companies billions each year.|shoplifting misconduct",
      "shoplifting misconduct",
    ),
    word(
      "pirate pirates",
      "a person who robs ships at sea; someone who copies things illegally",
      "海盗；盗版者",
      "{Pirates} once attacked ships in the Caribbean.|Intruders Shoplifters | The {pirate} captain buried his treasure on an island.|intruder shoplifter | The {pirate} ship flew a black flag.|intruder shoplifter",
      "intruder shoplifter",
    ),
    word(
      "trespass trespasses trespassed trespassing",
      "to go onto someone's land or into a building without permission",
      "擅自进入；非法侵入",
      "A sign on the gate says: no {trespassing}.|burgling suing | The hikers {trespassed} on a farmer's land without knowing it.|burgled sued | You will be fined if you {trespass} on the railway lines.|burgle sue",
      "burgle sue",
    ),
    word(
      "misconduct",
      "bad or dishonest behavior by someone at work or in a position of trust",
      "不当行为；渎职",
      "The doctor lost her job for professional {misconduct}.|piracy shoplifting | The referee sent the player off for serious {misconduct} on the field.|piracy shoplifting | Any {misconduct} by staff, such as rudeness to customers, will be reported to the manager.|piracy shoplifting",
      "piracy shoplifting",
    ),
    word(
      "wrongdoing wrongdoings",
      "behavior that is illegal or against the rules",
      "违法行为；不正当行为",
      "The company denied any {wrongdoing}, saying it had followed every rule.|intrusion piracy | The report found no evidence of {wrongdoing} by the mayor.|intrusion piracy | He apologized for his {wrongdoing} and paid back the money.|intrusion piracy",
      "intrusion piracy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *burgle* is to break in and steal; to *trespass* is only to go where you may not; *shoplifting* happens in an open shop.",
        "*burgle* 是破门而入偷东西；*trespass* 只是去了不该去的地方；*shoplifting* 发生在营业中的商店。",
      ),
      meaning: t(
        "An *intruder* gets into a place, an *intrusion* disturbs privacy; *piracy* is at sea or in copies; *misconduct* is bad behavior in a job, *wrongdoing* any wrong act.",
        "*intruder* 闯入某地，*intrusion* 侵扰隐私；*piracy* 发生在海上或复制品中；*misconduct* 是工作中的不当行为，*wrongdoing* 是任何错误行为。",
      ),
      spell: t(
        "*Burgle* ends *-gle*; *trespass* has double s; *shoplifting* and *wrongdoing* are each one word.",
        "*burgle* 以 *-gle* 结尾；*trespass* 有两个 s；*shoplifting* 和 *wrongdoing* 都写成一个词。",
      ),
    },
    notes: `
      intruder|a window and an alarm;a barking dog in the garden;the guards of a palace|an intruder enters without permission; a visitor is invited|intruder 是闯入者；visitor 是访客|shoplifter/shoplifters=a shoplifter steals goods from an open shop rather than getting into a home or a palace=shoplifter 是商店扒手;pirate/pirates=a pirate robs ships or copies things illegally, not someone in a garden or a palace=pirate 是海盗|catch an intruder · an armed intruder|*intrude* drops its e before *-er*|*intrude* 去 e 加 *-er*
      intrusion|reporters' questions;cameras and privacy;phone calls at dinner|an intrusion is unwelcome entry; an invasion is a large forced entry|intrusion 是侵扰；invasion 是入侵|piracy=piracy is robbing ships or copying films illegally, not unwelcome entry into private life=piracy 是海盗行为、盗版;misconduct=misconduct is bad behavior at work, not something that disturbs privacy=misconduct 是不当行为|an intrusion into · an intrusion on privacy|*intrude* becomes *intrusion*: the d turns into s|*intrude* 变成 *intrusion*，d 变为 s
      burgle|a house during a holiday;a shop's phones;locked windows|to burgle is to break in and steal; to rob is to steal from a person, often with threats|burgle 是入室盗窃；rob 是抢劫|trespass/trespassed=to trespass is to walk onto land without permission, not to break in and steal=trespass 是擅自进入;sue/sued=to sue is to take someone to court, not to steal from a house=sue 是起诉|be burgled · burgle a house|*burgle* is British, and Americans also say *burglarize*|*burgle* 是英式说法，美式也说 *burglarize*
      shoplifting|cameras in a store;money lost each year;a sweet not paid for|shoplifting is stealing from an open shop; burglary is breaking in|shoplifting 是商店行窃；burglary 是入室盗窃|piracy=piracy happens at sea or with copied films, not taking goods from a store=piracy 是海盗行为、盗版;trespass=trespass is entering land without permission, not stealing goods=trespass 是擅自进入|caught shoplifting · stop shoplifting|*shop* + *lifting*, one word|*shop* 加 *lifting*，写成一个词
      shoplifter|a guard at the shop door;goods hidden in bags;a sign in a store|a shoplifter steals from shops; a burglar breaks into buildings|shoplifter 是商店扒手；burglar 是入室窃贼|intruder/intruders=an intruder breaks into a place, while this person takes goods from a shop during opening hours=intruder 是闯入者;pirate/pirates=a pirate attacks ships or copies films, not hiding goods in a bag in a shop=pirate 是海盗|catch a shoplifter · shoplifters will be reported|*shoplift* + *-er*|*shoplift* 加 *-er*
      piracy|films downloaded illegally;ships with guards;copied software|piracy is robbery at sea or illegal copying; theft is any stealing|piracy 是海盗行为、盗版；theft 是盗窃|shoplifting=shoplifting is stealing goods from shops, not copying films or attacking ships=shoplifting 是商店行窃;misconduct=misconduct is bad behavior by someone at work, not robbery at sea or illegal copies=misconduct 是不当行为|software piracy · piracy at sea|*pirate* drops *-te* and adds *-cy*|*pirate* 去 *-te* 加 *-cy*
      pirate|ships in the Caribbean;buried treasure;a black flag|a pirate robs at sea; a thief steals anywhere|pirate 是海盗；thief 是小偷|intruder/intruders=an intruder enters a building on land, not a ship at sea=intruder 是闯入者;shoplifter/shoplifters=a shoplifter steals from shops and has no ship or captain=shoplifter 是商店扒手|a pirate ship · pirate copies|*pirate* is PY · rit|*pirate* 读 PY · rit
      trespass|a sign on a gate;a farmer's land;railway lines|to trespass is to go where you may not; to burgle is to break in and steal|trespass 是擅自进入；burgle 是入室盗窃|burgle/burgling/burgled=to burgle is to break into a building and steal, not just to walk on land=burgle 是入室盗窃;sue/suing/sued=to sue is to take someone to court, not to walk where you shouldn't=sue 是起诉|no trespassing · trespass on|*trespass* has double s|*trespass* 有两个 s
      misconduct|a doctor's job;a player sent off;rudeness to customers|misconduct is bad behavior in a role; a crime is against the law|misconduct 是不当行为；crime 是犯罪|piracy=piracy is robbing ships or copying illegally, not bad behavior in a job or a game=piracy 是海盗行为、盗版;shoplifting=shoplifting is stealing from a shop, and rudeness or a foul isn't stealing=shoplifting 是商店行窃|professional misconduct · serious misconduct|*mis-* + *conduct*|*mis-* 加 *conduct*
      wrongdoing|a company that followed every rule;the mayor in a report;money paid back|wrongdoing is any wrong act; misconduct is wrong behavior in a job|wrongdoing 是违法行为；misconduct 是不当行为|intrusion=an intrusion is unwelcome entry into someone's privacy, not breaking rules in general=intrusion 是侵扰;piracy=piracy is a particular crime at sea or with copies, not any wrong act=piracy 是海盗行为、盗版|deny any wrongdoing · evidence of wrongdoing|*wrong* + *doing*, one word|*wrong* 加 *doing*，写成一个词
    `,
  },
});

/** topics are the word topics of law and crime. */
export const topics: readonly TopicDef[] = [atWork, wrongs].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [atWork, wrongs].map((v) => v.batch);
