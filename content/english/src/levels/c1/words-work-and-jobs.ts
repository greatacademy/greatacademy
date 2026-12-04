// C1 words of work and jobs: how people work and the trades and professions they follow
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const working = vocabularyTopic({
  id: "c1-words-work-and-jobs-1",
  title: t("Work and jobs, 1", "工作与职业（一）"),
  summary: t(
    "Ways of working and trades: occupational, professionalism, clerical, paperwork, a workaholic, a freelancer, a carpenter, carpentry, a housekeeper and a gardener.",
    "工作方式与行当：职业的、专业精神、文书的、文书工作、工作狂、自由职业者、木匠、木工活、管家和园丁。",
  ),
  intro: t(
    "Anything that comes with a job is **occupational**, and doing a job with skill and good manners is **professionalism**. **Clerical** work is office work such as filing, and **paperwork** is the forms and letters a job brings. A **workaholic** cannot stop working, and a **freelancer** works for many clients instead of one employer. A **carpenter** makes things from wood, and that craft is **carpentry**. A **housekeeper** looks after a house or a hotel's rooms, and a **gardener** looks after plants.",
    "随工作而来的东西是 **occupational**（职业的），工作娴熟有礼是 **professionalism**（专业精神）。**clerical**（文书的）工作是归档之类的办公室工作，**paperwork**（文书工作）是工作带来的表格和信件。**workaholic**（工作狂）停不下工作，**freelancer**（自由职业者）为许多客户工作而不受雇于一家。**carpenter**（木匠）用木头做东西，这门手艺是 **carpentry**（木工活）。**housekeeper**（管家、客房服务员）照管房子或酒店房间，**gardener**（园丁）照料植物。",
  ),
  prerequisites: ["c1-words-companies-and-trade-2", "b2-words-employment"],
  words: [
    word(
      "occupational",
      "connected with a job or with work",
      "职业的；与工作有关的",
      "Hearing loss is a common {occupational} problem for builders who work with loud machines.|clerical monetary | {Occupational} health experts check that workplaces are safe.|Clerical Monetary | Miners face {occupational} dangers deep underground.|clerical monetary",
      "clerical monetary",
    ),
    word(
      "professionalism",
      "doing a job with skill, care and good behavior",
      "专业精神；职业素养",
      "The nurse's calm {professionalism} made the patients feel safe.|paperwork carpentry | {Professionalism} means arriving on time and treating customers with respect.|Paperwork Carpentry | We were impressed by the {professionalism} of the hotel staff.|paperwork carpentry",
      "paperwork carpentry",
    ),
    word(
      "clerical",
      "connected with office work such as keeping records and writing letters",
      "文书的；办事员的",
      "She does {clerical} work, filing papers and answering letters.|occupational monetary | The wrong date on the form was just a {clerical} error made while typing.|occupational monetary | The office hired two {clerical} workers to keep the records.|occupational monetary",
      "occupational monetary",
    ),
    word(
      "paperwork",
      "the forms, letters and reports that are part of a job or a task",
      "文书工作；书面材料",
      "Teachers spend hours on {paperwork}, filling in forms and reports.|professionalism carpentry | Moving house means lots of {paperwork}: contracts, bills and letters.|professionalism carpentry | The {paperwork} for the visa took three weeks.|professionalism carpentry",
      "professionalism carpentry",
    ),
    word(
      "workaholic workaholics",
      "a person who works too much and finds it hard to stop",
      "工作狂",
      "A {workaholic}, he stays at the office until midnight and works at weekends.|gardener housekeeper | My aunt is a {workaholic} who never takes a holiday.|gardener housekeeper | Being a {workaholic} can harm your health and your family life.|gardener housekeeper",
      "gardener housekeeper",
    ),
    word(
      "freelancer freelancers",
      "a person who works for several companies and is paid for each piece of work, not employed by one",
      "自由职业者",
      "As a {freelancer}, she writes for several magazines and chooses her own hours.|carpenter gardener | The company hires {freelancers} to translate its website.|carpenters gardeners | {Freelancers} are not employees, so they must find their own clients.|Carpenters Gardeners",
      "carpenter gardener",
    ),
    word(
      "carpenter carpenters",
      "a person whose job is making and repairing wooden things",
      "木匠；木工",
      "The {carpenter} cut the wood and built a new staircase.|gardener housekeeper | The {carpenter} measured the wood twice before cutting it.|gardener housekeeper | {Carpenters} made the wooden roof of the old temple.|Gardeners Housekeepers",
      "gardener housekeeper",
    ),
    word(
      "carpentry",
      "the work or skill of making and repairing wooden things",
      "木工活；木工手艺",
      "He learned {carpentry} and now makes tables and chairs.|paperwork professionalism | The old house needs some {carpentry}: new doors and window frames.|paperwork professionalism | She took a {carpentry} class and built a wooden shelf.|paperwork professionalism",
      "paperwork professionalism",
    ),
    word(
      "housekeeper housekeepers",
      "a person whose job is to look after a house or the rooms of a hotel",
      "管家；客房服务员",
      "The hotel {housekeeper} cleans the rooms and changes the sheets.|gardener carpenter | The family's {housekeeper} cooks, cleans and does the shopping.|gardener carpenter | The {housekeeper} keeps the keys to every room in the big house.|gardener carpenter",
      "gardener carpenter",
    ),
    word(
      "gardener gardeners",
      "a person who looks after a garden, as a job or for pleasure",
      "园丁；园艺爱好者",
      "The {gardener} planted roses and cut the grass.|carpenter housekeeper | A keen {gardener}, my grandfather grows his own vegetables.|carpenter housekeeper | The park's {gardeners} water the flowers every morning.|carpenters housekeepers",
      "carpenter housekeeper",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Clerical* work is office work and *paperwork* its forms; a *carpenter* does *carpentry*; a *housekeeper* looks after rooms and a *gardener* plants.",
        "*clerical* 工作是办公室工作，*paperwork* 是其表格；*carpenter* 做 *carpentry*；*housekeeper* 照管房间，*gardener* 照料植物。",
      ),
      meaning: t(
        "*Occupational* means connected with a job; *professionalism* is doing a job well; a *workaholic* cannot stop working; a *freelancer* works for many clients.",
        "*occupational* 是与职业有关的；*professionalism* 是把工作做好；*workaholic* 停不下工作；*freelancer* 为许多客户工作。",
      ),
      spell: t(
        "*Workaholic* is one word ending *-aholic*; *carpentry* drops the *-er* of *carpenter*; *professionalism* has one f and double s.",
        "*workaholic* 是一个词，以 *-aholic* 结尾；*carpentry* 去掉 *carpenter* 的 *-er*；*professionalism* 一个 f，双写 s。",
      ),
    },
    notes: `
      occupational|loud machines and hearing;safe workplaces;dangers underground|occupational is about a job; professional is about a skilled job done well|occupational 是职业的；professional 是专业的|clerical=clerical is about office work only, not every kind of job=clerical 是文书的;monetary=monetary is about money, not about work and its risks=monetary 是货币的|occupational health · an occupational risk|*occupation* + *-al*|*occupation* 加 *-al*
      professionalism|a calm nurse;on time and respectful;hotel staff|professionalism is how well a job is done; a profession is the job itself|professionalism 是专业精神；profession 是职业|paperwork=paperwork is forms and reports, not the skill and care of a worker=paperwork 是文书工作;carpentry=carpentry is woodwork, not good behavior at work=carpentry 是木工活|show professionalism · a high level of professionalism|one f, double s: pro · FESH · uh · nuh · liz · um|一个 f，双写 s
      clerical|filing papers;the wrong date on a form;records in an office|clerical work is office work; manual work is done with the hands|clerical 是文书的；manual 是体力的|occupational=occupational is about any job, while the point here is office work such as filing=occupational 是职业的;monetary=monetary is about money, not about office tasks=monetary 是货币的|clerical work · a clerical error|*clerk* becomes *cleric-* before *-al*|*clerk* 变为 *cleric-* 再加 *-al*
      paperwork|forms and reports for teachers;contracts and bills;a visa|paperwork is forms and letters; homework is school work done at home|paperwork 是文书工作；homework 是家庭作业|professionalism=professionalism is doing a job well, not forms to fill in=professionalism 是专业精神;carpentry=carpentry is making things of wood, not paper forms=carpentry 是木工活|do the paperwork · piles of paperwork|*paperwork* is one word and has no plural|*paperwork* 是一个词，没有复数
      workaholic|until midnight and weekends;never a holiday;health and family life|a workaholic cannot stop working; a hard worker simply works hard|workaholic 是工作狂；hard worker 是勤劳的人|gardener=a gardener looks after plants, not someone who cannot stop working=gardener 是园丁;housekeeper=a housekeeper looks after a house, not someone addicted to work=housekeeper 是管家|a real workaholic · a self-confessed workaholic|*work* + *-aholic*, one word|*work* 加 *-aholic*，写成一个词
      freelancer|several magazines and her own hours;a website translated;finding their own clients|a freelancer works for many clients; an employee works for one employer|freelancer 是自由职业者；employee 是雇员|carpenter/carpenters=a carpenter makes things of wood, not someone paid by many clients for each task=carpenter 是木匠;gardener/gardeners=a gardener looks after gardens, not someone who writes or translates for many clients=gardener 是园丁|work as a freelancer · hire freelancers|*freelance* drops its e before *-er*|*freelance* 去 e 加 *-er*
      carpenter|a new staircase;wood measured twice;a temple's wooden roof|a carpenter works with wood; a plumber works with pipes|carpenter 是木匠；plumber 是水管工|gardener=a gardener looks after plants, not someone who builds with wood=gardener 是园丁;housekeeper=a housekeeper cleans and runs a house, not someone who cuts wood=housekeeper 是管家|a skilled carpenter · hire a carpenter|*carpenter* ends *-er*|*carpenter* 以 *-er* 结尾
      carpentry|tables and chairs;doors and window frames;a wooden shelf|carpentry is the craft; a carpenter is the person|carpentry 是木工活；carpenter 是木匠|paperwork=paperwork is forms and letters, not making things of wood=paperwork 是文书工作;professionalism=professionalism is good behavior at work, not woodwork=professionalism 是专业精神|learn carpentry · a carpentry class|*carpenter* drops its *-er* before *-ry*|*carpenter* 去 *-er* 加 *-ry*
      housekeeper|rooms and sheets in a hotel;cooking and shopping for a family;keys to every room|a housekeeper looks after a house; a housewife runs her own home|housekeeper 是管家；housewife 是家庭主妇|gardener=a gardener works outside with plants, not cleaning rooms=gardener 是园丁;carpenter=a carpenter makes wooden things, not cooking and cleaning=carpenter 是木匠|the hotel housekeeper · work as a housekeeper|*house* + *keeper*, one word|*house* 加 *keeper*，写成一个词
      gardener|roses and grass;his own vegetables;flowers in the park|a gardener looks after plants; a farmer grows crops to sell|gardener 是园丁；farmer 是农民|carpenter/carpenters=a carpenter makes wooden things, not someone who grows plants=carpenter 是木匠;housekeeper/housekeepers=a housekeeper looks after a house inside, not a garden=housekeeper 是管家|a keen gardener · a professional gardener|*garden* + *-er*|*garden* 加 *-er*
    `,
  },
});

const trades = vocabularyTopic({
  id: "c1-words-work-and-jobs-2",
  title: t("Work and jobs, 2", "工作与职业（二）"),
  summary: t(
    "Trades and professions: a jeweler, a stylist, a florist, a surveyor, a newscaster, a translator, an interviewer, a planner, a locksmith and a bricklayer.",
    "行当与职业：珠宝商、造型师、编剧、广播员、新闻播音员、翻译、面试官、规划者、锁匠和砌砖工。",
  ),
  intro: t(
    "A **jeweler** makes and sells rings and necklaces, and a **stylist** cuts hair or chooses clothes. A **florist** sells and arranges flowers, and a **surveyor** measures land and checks buildings. A **newscaster** reads the news on radio or TV. A **translator** puts writing from one language into another, and an **interviewer** asks the questions in an interview. A **planner** plans towns or events, a **locksmith** makes and mends locks and keys, and a **bricklayer** builds walls of brick.",
    "**jeweler**（珠宝商）制作和出售戒指、项链，**stylist**（造型师、发型师）剪发或搭配服装。**florist**（花商）出售和插摆鲜花，**surveyor**（测量员）测量土地、检查房屋。**newscaster**（新闻播音员）在电台或电视上播报新闻。**translator**（翻译）把一种语言的文字译成另一种，**interviewer**（面试官、采访者）在面试或采访中提问。**planner**（规划者）规划城镇或活动，**locksmith**（锁匠）制作和修理锁与钥匙，**bricklayer**（砌砖工）用砖砌墙。",
  ),
  prerequisites: ["c1-words-work-and-jobs-1"],
  words: [
    word(
      "jeweler jewelers",
      "a person who makes, repairs or sells jewelry",
      "珠宝商；珠宝匠",
      "The {jeweler} made a gold ring with a small diamond.|locksmith bricklayer | The {jeweler} repaired my grandmother's silver necklace.|locksmith bricklayer | A {jeweler} checked whether the pearls were real.|locksmith bricklayer",
      "locksmith bricklayer",
    ),
    word(
      "stylist stylists",
      "a person whose job is cutting hair or choosing clothes and looks for people",
      "造型师；发型师",
      "My hair {stylist} cut and colored my hair.|translator locksmith | The film's {stylist} chose the actors' clothes.|translator locksmith | A fashion {stylist} helps people choose clothes that suit them.|translator locksmith",
      "translator locksmith",
    ),
    word(
      "florist florists",
      "a person who sells flowers or arranges them, or a shop that sells them",
      "花商；花店",
      "The {florist} made a bunch of roses and lilies for the wedding.|surveyor locksmith | The {florist} keeps the flowers fresh in buckets of cold water.|surveyor locksmith | We ordered the wedding flowers from a local {florist}.|surveyor locksmith",
      "surveyor locksmith",
    ),
    word(
      "surveyor surveyors",
      "a person whose job is measuring land or checking the condition of buildings",
      "测量员；勘测员；房屋鉴定师",
      "A {surveyor} measured the land before the new road was built.|stylist newscaster | The {surveyor} checked the house for cracks before we bought it.|stylist newscaster | {Surveyors} make careful maps of the land and its heights.|Stylists Newscasters",
      "stylist newscaster",
    ),
    word(
      "newscaster newscasters",
      "a person who reads the news on radio or TV",
      "新闻播音员",
      "The {newscaster} read the evening news on TV.|translator jeweler | Every night at seven, the same {newscaster} reads the headlines.|translator jeweler | The {newscaster} smiled at the camera and said good evening.|translator jeweler",
      "translator jeweler",
    ),
    word(
      "translator translators",
      "a person who changes writing or speech from one language into another",
      "翻译；译者",
      "The {translator} turned the Chinese novel into English.|interviewer stylist | At the meeting, the {translator} helped the two leaders understand each other.|interviewer stylist | The {translator} put the instructions into five languages.|interviewer stylist",
      "interviewer stylist",
    ),
    word(
      "interviewer interviewers",
      "a person who asks the questions in an interview",
      "面试官；采访者",
      "The {interviewer} asked me why I wanted the job.|translator jeweler | The {interviewer} took notes on each answer the candidate gave.|translator jeweler | A good {interviewer} listens carefully and asks follow-up questions.|translator jeweler",
      "translator jeweler",
    ),
    word(
      "planner planners",
      "a person who plans something, such as towns or events; a book for planning your days",
      "规划者；策划人；计划本",
      "City {planners} decided where the new park and roads would go.|bricklayers locksmiths | A wedding {planner} organized the flowers, the food and the music.|bricklayer locksmith | I write my homework in a weekly {planner}.|bricklayer locksmith",
      "bricklayer locksmith",
    ),
    word(
      "locksmith locksmiths",
      "a person whose job is making and repairing locks and keys",
      "锁匠",
      "I locked myself out, so I called a {locksmith}.|jeweler bricklayer | The {locksmith} changed the locks after the keys were lost.|jeweler bricklayer | A {locksmith} cut a copy of my front door key.|jeweler bricklayer",
      "jeweler bricklayer",
    ),
    word(
      "bricklayer bricklayers",
      "a person whose job is building walls and buildings with bricks",
      "砌砖工；瓦工",
      "The {bricklayer} built the wall one brick at a time.|locksmith jeweler | Two {bricklayers} built the garden wall in a day.|locksmiths jewelers | A {bricklayer} spreads cement between the bricks.|locksmith jeweler",
      "locksmith jeweler",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *jeweler* makes rings, a *locksmith* makes keys and a *bricklayer* builds walls; a *translator* changes languages; a *planner* plans towns or events.",
        "*jeweler* 做戒指，*locksmith* 配钥匙，*bricklayer* 砌墙；*translator* 转换语言；*planner* 规划城镇或活动。",
      ),
      meaning: t(
        "A *newscaster* reads the news; a *florist* sells flowers and a *surveyor* measures land; a *stylist* does hair or clothes; an *interviewer* asks the questions.",
        "*newscaster* 播报新闻；*florist* 卖花，*surveyor* 测量土地；*stylist* 打理发型或服装；*interviewer* 提问。",
      ),
      spell: t(
        "American *jeweler* has one l, British *jeweller* two; *translator* ends *-or*; *planner* doubles the n of *plan*.",
        "美式 *jeweler* 一个 l，英式 *jeweller* 两个；*translator* 以 *-or* 结尾；*planner* 双写 *plan* 的 n。",
      ),
    },
    notes: `
      jeweler|a gold ring with a diamond;a silver necklace;real pearls|a jeweler works with jewelry; a goldsmith works only with gold|jeweler 是珠宝商；goldsmith 是金匠|locksmith=a locksmith makes keys and locks, not rings and necklaces=locksmith 是锁匠;bricklayer=a bricklayer builds walls, not jewelry=bricklayer 是砌砖工|a jeweler's shop · a skilled jeweler|American *jeweler*, British *jeweller*|美式 *jeweler*，英式 *jeweller*
      stylist|hair cut and colored;actors' clothes;clothes that suit people|a stylist chooses looks; a designer creates the clothes|stylist 是造型师；designer 是设计师|translator=a translator changes languages, not hair or clothes=translator 是翻译;locksmith=a locksmith works with locks, not looks=locksmith 是锁匠|a hair stylist · a fashion stylist|*style* drops its e before *-ist*|*style* 去 e 加 *-ist*
      florist|roses and lilies for a wedding;buckets of cold water;wedding flowers ordered|a florist sells flowers; a gardener grows them|florist 是花商；gardener 是园丁|surveyor=a surveyor measures land and checks buildings, not arranges flowers=surveyor 是测量员;locksmith=a locksmith makes keys, not bunches of flowers=locksmith 是锁匠|a local florist · the florist's shop|*florist* comes from *flora*, plants: FLOR · ist|*florist* 来自 *flora*（植物）
      surveyor|land measured before a road;cracks in a house;maps of the land|a surveyor measures land and buildings; an architect designs buildings|surveyor 是测量员；architect 是建筑师|stylist/stylists=a stylist does hair or clothes, not measures land=stylist 是造型师;newscaster/newscasters=a newscaster reads the news, not checks buildings=newscaster 是新闻播音员|a land surveyor · a building surveyor|*survey* + *-or*, not *-er*|*survey* 加 *-or*，不是 *-er*
      newscaster|the evening news;the headlines at seven;good evening to the camera|a newscaster reads the news; a reporter goes out and finds it|newscaster 是新闻播音员；reporter 是记者|translator=a translator changes languages, not reads the news on TV=translator 是翻译;jeweler=a jeweler makes rings, not reads headlines=jeweler 是珠宝商|a TV newscaster · the evening newscaster|*news* + *caster*, one word|*news* 加 *caster*，写成一个词
      translator|a novel into English;two leaders;five languages|a translator works with writing; an interpreter speaks between people at once|translator 是笔译；interpreter 是口译|interviewer=an interviewer asks questions, not changes words into another language=interviewer 是面试官;stylist=a stylist does hair or clothes, not languages=stylist 是造型师|a professional translator · work as a translator|*translator* ends *-or*|*translator* 以 *-or* 结尾
      interviewer|why I wanted the job;notes on each answer;follow-up questions|an interviewer asks the questions; an interviewee answers them|interviewer 是提问者；interviewee 是被采访者|translator=a translator changes languages, not asks the questions=translator 是翻译;jeweler=a jeweler makes jewelry, not asks about a job=jeweler 是珠宝商|a job interviewer · the interviewer asked|*interview* + *-er*|*interview* 加 *-er*
      planner|a new park and roads;flowers, food and music for a wedding;homework in a book|a planner plans; an organizer makes the plan happen|planner 是规划者；organizer 是组织者|bricklayer/bricklayers=a bricklayer builds walls, not decides where roads go=bricklayer 是砌砖工;locksmith/locksmiths=a locksmith mends locks, not plans weddings=locksmith 是锁匠|a city planner · a wedding planner|*plan* doubles its n before *-er*|*plan* 加 *-er* 时双写 n
      locksmith|locked out;new locks;a copy of a key|a locksmith works with locks; a blacksmith works with iron|locksmith 是锁匠；blacksmith 是铁匠|jeweler=a jeweler makes jewelry, not keys=jeweler 是珠宝商;bricklayer=a bricklayer builds walls, not mends locks=bricklayer 是砌砖工|call a locksmith · a local locksmith|*lock* + *smith*, one word|*lock* 加 *smith*，写成一个词
      bricklayer|one brick at a time;a garden wall in a day;cement between bricks|a bricklayer builds with bricks; a carpenter builds with wood|bricklayer 是砌砖工；carpenter 是木匠|locksmith/locksmiths=a locksmith makes keys, not walls=locksmith 是锁匠;jeweler/jewelers=a jeweler makes rings, not builds with bricks=jeweler 是珠宝商|a skilled bricklayer · work as a bricklayer|*brick* + *layer*, one word|*brick* 加 *layer*，写成一个词
    `,
  },
});

/** topics are the word topics of work and jobs. */
export const topics: readonly TopicDef[] = [working, trades].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [working, trades].map((v) => v.batch);
