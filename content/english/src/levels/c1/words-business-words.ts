// C1 business words: planning, starting and growing a business, and what it costs and earns
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const growing = vocabularyTopic({
  id: "c1-words-business-words-1",
  title: t("Business words, 1", "商务词汇（一）"),
  summary: t(
    "Planning and growing: an analyst, consult, strategic, innovate, industrialize, preindustrial, entrepreneurial, prospective, scalable and a rollout.",
    "规划与发展：分析师、咨询、战略的、创新、工业化、工业化以前的、创业的、预期的、可扩展的和推出。",
  ),
  intro: t(
    "An **analyst** studies figures to explain what is happening, and to **consult** is to ask an expert or look something up. A **strategic** plan serves a long-term aim. Firms **innovate** with new ideas, and countries **industrialize** by building factories; life before that was **preindustrial**. An **entrepreneurial** person is good at starting businesses, and a **prospective** customer is one who may buy soon. A **scalable** business can grow easily, and a **rollout** is the launch of something new, step by step.",
    "**analyst**（分析师）研究数据来解释正在发生的事，**consult**（咨询、查阅）是请教专家或查找资料。**strategic**（战略的）计划服务于长远目标。公司用新点子 **innovate**（创新），国家通过建工厂 **industrialize**（工业化）；之前的生活是 **preindustrial**（工业化以前的）。**entrepreneurial**（创业的）人善于创办企业，**prospective**（预期的、潜在的）顾客可能很快购买。**scalable**（可扩展的）企业容易壮大，**rollout**（推出）是逐步推出新事物。",
  ),
  prerequisites: ["c1-words-buying-and-owning-2", "b2-words-innovation"],
  words: [
    word(
      "analyst analysts",
      "a person whose job is to study information closely and explain it",
      "分析师；分析员",
      "A financial {analyst} studies company figures and predicts share prices.|nominee locksmith | {Analysts} expect oil prices to rise next year.|Nominees Locksmiths | The {analyst} wrote a report on why sales had fallen.|nominee locksmith",
      "nominee locksmith",
    ),
    word(
      "consult consults consulted consulting",
      "to ask an expert for advice; to look in a book or a list for information",
      "咨询；请教；查阅",
      "You should {consult} a doctor if the pain continues.|innovate industrialize | I {consulted} the dictionary to check the spelling.|innovated industrialized | The council {consults} residents before building new roads.|innovates industrializes",
      "innovate industrialize",
    ),
    word(
      "strategic",
      "planned to reach a long-term aim; important for winning or succeeding",
      "战略的；战略上的",
      "The company made a {strategic} decision to sell online only.|preindustrial scalable | The port is in a {strategic} position, close to three countries' trade routes.|preindustrial scalable | Chess is a game of {strategic} thinking.|preindustrial scalable",
      "preindustrial scalable",
    ),
    word(
      "innovate innovates innovated innovating",
      "to bring in new ideas, methods or products",
      "创新；革新",
      "Companies must {innovate} to stay ahead of their rivals.|consult industrialize | The firm {innovates} by testing hundreds of new ideas each year.|consults industrializes | Young engineers {innovated} by building a phone charger powered by the sun.|consulted industrialized",
      "consult industrialize",
    ),
    word(
      "industrialize industrializes industrialized industrializing",
      "to develop industries and factories in a country or a region",
      "工业化；使工业化",
      "Britain was the first country to {industrialize}, in the 1700s and 1800s.|consult incur | As the region {industrialized}, farmers moved to the towns to work in factories.|consulted incurred | Countries that {industrialize} quickly often suffer from dirty air.|consult incur",
      "consult incur",
    ),
    word(
      "preindustrial",
      "of the time before factories and machines were widely used",
      "工业化以前的；前工业化的",
      "In {preindustrial} times, most people farmed and made goods by hand.|strategic entrepreneurial | {Preindustrial} villages made their own cloth, tools and bread.|Strategic Entrepreneurial | The museum shows {preindustrial} life, before steam engines and factories.|strategic entrepreneurial",
      "strategic entrepreneurial",
    ),
    word(
      "entrepreneurial",
      "having the skills and spirit needed to start businesses and take risks",
      "创业的；有企业家精神的",
      "With her {entrepreneurial} spirit, she started three companies before she was thirty.|preindustrial scalable | The course teaches {entrepreneurial} skills such as finding customers and raising money.|preindustrial scalable | The city encourages {entrepreneurial} young people to open small shops.|preindustrial scalable",
      "preindustrial scalable",
    ),
    word(
      "prospective",
      "likely to become something soon; expected in the future",
      "预期的；潜在的；未来的",
      "The school showed {prospective} students around the classrooms.|strategic preindustrial | {Prospective} buyers looked round the house all weekend.|Strategic Preindustrial | She met her {prospective} boss at the interview.|strategic preindustrial",
      "strategic preindustrial",
    ),
    word(
      "scalable",
      "able to grow or be made larger easily",
      "可扩展的；可扩大规模的",
      "The app is {scalable}: it works for ten users or ten million.|prospective preindustrial | Investors want a {scalable} business that can grow fast.|prospective preindustrial | Solar power is {scalable}, from one roof to a whole field of panels.|prospective preindustrial",
      "prospective preindustrial",
    ),
    word(
      "rollout rollouts",
      "the introduction of a new product or service, often in stages",
      "推出；（分阶段）推行",
      "The {rollout} of the new trains will take two years.|benchmark payroll | The vaccine {rollout} began with the oldest people.|benchmark payroll | After a slow {rollout}, the app is now in every country.|benchmark payroll",
      "benchmark payroll",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *consult* is to ask or look up; firms *innovate* and countries *industrialize*; a *rollout* brings in something new; an *analyst* explains figures.",
        "*consult* 是请教或查阅；公司 *innovate*，国家 *industrialize*；*rollout* 是推出新事物；*analyst* 解释数据。",
      ),
      meaning: t(
        "*Strategic* serves a long-term aim; *preindustrial* is before factories; *entrepreneurial* is good at starting businesses; *prospective* means likely soon; *scalable* means able to grow.",
        "*strategic* 服务于长远目标；*preindustrial* 是工厂出现以前的；*entrepreneurial* 是善于创业的；*prospective* 是即将可能的；*scalable* 是能扩展的。",
      ),
      spell: t(
        "*Entrepreneurial* keeps the French *-eur-*; *innovate* has double n; *preindustrial* and *rollout* are each one word.",
        "*entrepreneurial* 保留法语的 *-eur-*；*innovate* 双写 n；*preindustrial* 和 *rollout* 都写成一个词。",
      ),
    },
    notes: `
      analyst|share prices predicted;oil prices next year;a report on falling sales|an analyst studies and explains information; an accountant keeps the accounts|analyst 是分析师；accountant 是会计|nominee/nominees=a nominee is a person put forward for a post, not someone who studies figures=nominee 是被提名人;locksmith/locksmiths=a locksmith makes keys, not reports on prices=locksmith 是锁匠|a financial analyst · analysts expect|*analyst* ends *-yst*, like *analysis*|*analyst* 以 *-yst* 结尾
      consult|a doctor for pain;a dictionary for spelling;residents before new roads|to consult is to ask an expert or look up; to advise is to give the advice|consult 是请教；advise 是提供建议|innovate/innovated/innovates=to innovate is to bring in new ideas, not to ask for advice=innovate 是创新;industrialize/industrialized/industrializes=to industrialize is to build up industry, not to look something up=industrialize 是工业化|consult a doctor · consult a map|*consult* is con · SULT|*consult* 读 con · SULT
      strategic|selling online only;a port near trade routes;chess|strategic serves a long-term aim; tactical serves a short-term step|strategic 是战略的；tactical 是战术的|preindustrial=preindustrial means before factories, not planned for a long-term aim=preindustrial 是工业化以前的;scalable=scalable means able to grow easily, not planned for a goal=scalable 是可扩展的|a strategic decision · strategic thinking|*strategy* changes y to *-ic*|*strategy* 去 y 加 *-ic*
      innovate|staying ahead of rivals;hundreds of new ideas;a charger powered by the sun|to innovate is to bring in something new; to invent is to make it for the first time|innovate 是创新；invent 是发明|consult/consults/consulted=to consult is to ask for advice, not to bring in new ideas=consult 是咨询;industrialize/industrializes/industrialized=to industrialize is to build factories, not to try new ideas=industrialize 是工业化|innovate to survive · keep innovating|*innovate* has double n|*innovate* 双写 n
      industrialize|Britain first;farmers moving to factories;dirty air|to industrialize is to build up factories; to modernize is to make up to date|industrialize 是工业化；modernize 是现代化|consult/consulted=to consult is to ask for advice, not to build factories=consult 是咨询;incur/incurred=to incur a cost is to bring it on yourself, not to develop industry=incur 是招致|industrialize quickly · an industrialized country|*industrial* + *-ize*|*industrial* 加 *-ize*
      preindustrial|farming and making goods by hand;villages making their own cloth;life before steam engines|preindustrial is before factories; ancient is very long ago|preindustrial 是工业化以前的；ancient 是古代的|strategic=strategic means planned for a long-term aim, not before factories=strategic 是战略的;entrepreneurial=entrepreneurial means good at starting businesses, not belonging to an earlier age=entrepreneurial 是创业的|preindustrial society · in preindustrial times|*pre-* + *industrial*, one word|*pre-* 加 *industrial*，写成一个词
      entrepreneurial|three companies before thirty;finding customers and raising money;young people opening shops|entrepreneurial is about starting businesses; commercial is about buying and selling|entrepreneurial 是创业的；commercial 是商业的|preindustrial=preindustrial means before factories, not good at starting businesses=preindustrial 是工业化以前的;scalable=scalable describes a business that can grow, not a person's spirit=scalable 是可扩展的|entrepreneurial spirit · entrepreneurial skills|*entrepreneur* keeps the French *-eur-*: on · truh · pruh · NUR · ee · ul|*entrepreneur* 保留法语的 *-eur-*
      prospective|students shown around;buyers looking round a house;a boss met at an interview|prospective means likely to become; perspective is a way of seeing|prospective 是预期的；perspective 是视角|strategic=strategic means planned for a long-term aim, not likely to become something=strategic 是战略的;preindustrial=preindustrial means before factories, not expected in the future=preindustrial 是工业化以前的|prospective students · a prospective buyer|*prospective* starts *pro-*; *perspective* starts *per-*|*prospective* 以 *pro-* 开头；*perspective* 以 *per-* 开头
      scalable|ten users or ten million;a business that grows fast;one roof to a field of panels|scalable can grow easily; flexible can change easily|scalable 是可扩展的；flexible 是灵活的|prospective=prospective means likely to happen, not able to grow=prospective 是预期的;preindustrial=preindustrial means before factories, not able to grow=preindustrial 是工业化以前的|a scalable business · highly scalable|*scale* drops its e before *-able*|*scale* 去 e 加 *-able*
      rollout|new trains over two years;the oldest people first;the app in every country|a rollout brings something in by stages; a launch is the first day|rollout 是分阶段推出；launch 是发布|benchmark=a benchmark is a standard to compare with, not the bringing in of something new=benchmark 是基准;payroll=a payroll is a list of paid staff, not the launch of a service=payroll 是工资名单|the rollout of · a slow rollout|*roll* + *out*, one word as a noun|名词 *rollout* 写成一个词
    `,
  },
});

const earning = vocabularyTopic({
  id: "c1-words-business-words-2",
  title: t("Business words, 2", "商务词汇（二）"),
  summary: t(
    "Shops, partners and money: a fixture, a collector, a shopkeeper, collaboration, collaborative, turnover, overheads, profitability, viability and an outlay.",
    "商店、合作与钱：固定装置、收藏家、店主、合作、合作的、营业额、经营费用、盈利能力、可行性和开支。",
  ),
  intro: t(
    "A **fixture** is fixed in a building, such as a bath, and also a sports match on a set date. A **collector** gathers things such as stamps or tickets, and a **shopkeeper** owns or runs a small shop. Working together is **collaboration**, and work done together is **collaborative**. A firm's **turnover** is the business it does in a year, its **overheads** are the regular costs of running it, and an **outlay** is money spent to start something. **Profitability** is how much profit it makes, and **viability** is whether a plan can work at all.",
    "**fixture**（固定装置、比赛）是固定在建筑里的东西，比如浴缸，也指定期举行的体育比赛。**collector**（收藏家、收集者）收集邮票、车票等，**shopkeeper**（店主）拥有或经营一家小店。一起工作是 **collaboration**（合作），共同完成的工作是 **collaborative**（合作的）。公司的 **turnover**（营业额）是一年的生意总额，**overheads**（经营费用）是日常经营开支，**outlay**（开支）是开办某事所花的钱。**profitability**（盈利能力）是赚多少利润，**viability**（可行性）是计划能否行得通。",
  ),
  prerequisites: ["c1-words-business-words-1"],
  words: [
    word(
      "fixture fixtures",
      "something fixed in a building, such as a bath or a light; a sports match on a set date; someone always present",
      "固定装置；（定期）比赛；常客",
      "The flat is sold with all its {fixtures}, including the bath and the lights.|turnovers outlays | The team's next home {fixture} is against the champions.|turnover outlay | The old man is a {fixture} at the café, there every morning.|turnover outlay",
      "turnover outlay",
    ),
    word(
      "collector collectors",
      "a person who collects things as a hobby; a person whose job is to collect money or tickets",
      "收藏家；收集者；收款员",
      "My uncle is a stamp {collector} with thousands of stamps.|shopkeeper analyst | A ticket {collector} checked our tickets on the train.|shopkeeper analyst | The painting was bought by a private {collector}.|shopkeeper analyst",
      "shopkeeper analyst",
    ),
    word(
      "shopkeeper shopkeepers",
      "a person who owns or runs a small shop",
      "店主；零售商",
      "The {shopkeeper} knew every customer in the village by name.|collector analyst | The {shopkeeper} pulled up the shutters at eight and opened for the day.|collector analyst | Small {shopkeepers} find it hard to compete with big supermarkets.|collectors analysts",
      "collector analyst",
    ),
    word(
      "collaboration collaborations",
      "working together with others to make or do something",
      "合作；协作；合作成果",
      "The film was a {collaboration} between two directors.|turnover viability | The bridge was built in {collaboration} with engineers from Japan.|turnover viability | Science depends on {collaboration} among researchers in many countries.|turnover viability",
      "turnover viability",
    ),
    word(
      "collaborative",
      "done by people working together",
      "合作的；协作的",
      "The project was {collaborative}: everyone shared ideas and tasks.|scalable preindustrial | {Collaborative} learning lets pupils solve problems in groups.|Scalable Preindustrial | Writing the book was a {collaborative} effort by ten authors.|scalable preindustrial",
      "scalable preindustrial",
    ),
    word(
      "turnover turnovers",
      "the total business a company does in a period; how fast workers leave and are replaced",
      "营业额；人员流动率",
      "The shop has a yearly {turnover} of two million dollars.|fixture viability | High staff {turnover} means the café is always training new workers.|fixture viability | The company's {turnover} rose by ten percent last year.|fixture viability",
      "fixture viability",
    ),
    word(
      "overhead overheads",
      "the regular costs of running a business, such as rent and electricity",
      "经营费用；日常开支",
      "Rent and electricity are the shop's biggest {overheads}.|fixtures shopkeepers | Working from home keeps {overheads} low, since there is no office to pay for.|fixtures shopkeepers | The firm moved to a cheaper building to cut its {overheads}.|fixtures shopkeepers",
      "fixture shopkeeper",
    ),
    word(
      "profitability",
      "how much profit a business makes, or whether it makes one",
      "盈利能力；收益性",
      "Cutting waste improved the factory's {profitability}.|fixture outlay | Investors look at a firm's {profitability} before buying its shares.|fixture outlay | The airline returned to {profitability} after three years of losses.|fixture outlay",
      "fixture outlay",
    ),
    word(
      "viability",
      "being able to work or succeed; being able to live and grow",
      "可行性；生存能力",
      "The bank checked the {viability} of the plan before lending money.|fixture collaboration | Rising costs threaten the {viability} of the small farm.|fixture collaboration | Tests showed the {viability} of the seeds: most of them grew.|fixture collaboration",
      "fixture collaboration",
      "profitability",
    ),
    word(
      "outlay outlays",
      "an amount of money spent to start or buy something",
      "开支；支出；投入",
      "The first {outlay} for the shop was fifty thousand dollars.|fixture collaboration | Solar panels need a large {outlay}, but they save money later.|fixture collaboration | For a small {outlay}, you can start growing your own vegetables.|fixture collaboration",
      "fixture collaboration",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *fixture* is fixed in place or a set match; a *collector* gathers things; a *shopkeeper* runs a shop; *turnover* is business done; *overheads* are running costs; an *outlay* starts something.",
        "*fixture* 是固定装置或定期比赛；*collector* 收集东西；*shopkeeper* 经营商店；*turnover* 是营业额；*overheads* 是经营费用；*outlay* 是开办所需的钱。",
      ),
      meaning: t(
        "*Collaboration* is working together and *collaborative* describes work done together; *profitability* is making a profit; *viability* is being able to work at all.",
        "*collaboration* 是合作，*collaborative* 是合作的；*profitability* 是盈利能力；*viability* 是可行性。",
      ),
      spell: t(
        "*Collaboration* has double l; *turnover*, *outlay* and *shopkeeper* are each one word; *viability* keeps the i of *viable*.",
        "*collaboration* 双写 l；*turnover*、*outlay* 和 *shopkeeper* 都写成一个词；*viability* 保留 *viable* 中的 i。",
      ),
    },
    notes: `
      fixture|a bath and lights in a flat;a home match;a man at the café every morning|a fixture is fixed in place; furniture can be moved|fixture 是固定装置；furniture 是家具|turnover/turnovers=turnover is the business a firm does, not something fixed in a building=turnover 是营业额;outlay/outlays=an outlay is money spent, not a bath or a match=outlay 是开支|fixtures and fittings · a home fixture|*fix* + *-ture*|*fix* 加 *-ture*
      collector|thousands of stamps;tickets on a train;a painting bought privately|a collector gathers things; a seller gets rid of them|collector 是收藏家；seller 是卖方|shopkeeper=a shopkeeper runs a shop, not someone who gathers stamps or tickets=shopkeeper 是店主;analyst=an analyst studies figures, not collects things=analyst 是分析师|a stamp collector · an art collector|*collect* + *-or*, not *-er*|*collect* 加 *-or*，不是 *-er*
      shopkeeper|every customer by name;shutters at eight;big supermarkets|a shopkeeper runs a small shop; a customer buys in it|shopkeeper 是店主；customer 是顾客|collector=a collector gathers things such as stamps, not runs a shop=collector 是收藏家;analyst=an analyst studies figures, not opens a shop each morning=analyst 是分析师|a village shopkeeper · small shopkeepers|*shop* + *keeper*, one word|*shop* 加 *keeper*，写成一个词
      collaboration|a film by two directors;a bridge with engineers from Japan;researchers in many countries|collaboration is working together; competition is working against each other|collaboration 是合作；competition 是竞争|turnover=turnover is the business a firm does, not working together=turnover 是营业额;viability=viability is whether a plan can work, not people working together=viability 是可行性|in collaboration with · a collaboration between|*collaborate* drops its e before *-ion*; double l|*collaborate* 去 e 加 *-ion*，双写 l
      collaborative|shared ideas and tasks;problems solved in groups;ten authors|collaborative is done together; individual is done alone|collaborative 是合作的；individual 是个人的|scalable=scalable means able to grow, not done by people together=scalable 是可扩展的;preindustrial=preindustrial means before factories, not done together=preindustrial 是工业化以前的|a collaborative effort · collaborative learning|*collaborate* drops its e before *-ive*|*collaborate* 去 e 加 *-ive*
      turnover|two million dollars a year;always training new workers;ten percent up|turnover is all the business done; profit is what is left after costs|turnover 是营业额；profit 是利润|fixture=a fixture is fixed in a building or a set match, not business done=fixture 是固定装置;viability=viability is whether a plan can work, not money taken in=viability 是可行性|annual turnover · staff turnover|*turn* + *over*, one word as a noun|名词 *turnover* 写成一个词
      overhead|rent and electricity;working from home;a cheaper building|overheads are regular running costs; an outlay is spent once to start|overheads 是经营费用；outlay 是开办支出|fixture/fixtures=a fixture is something fixed in a building, not a running cost=fixture 是固定装置;shopkeeper/shopkeepers=a shopkeeper is a person, not a cost of running a business=shopkeeper 是店主|cut overheads · low overheads|British *overheads* is plural; American often says *overhead*|英式 *overheads* 用复数；美式常说 *overhead*
      profitability|cutting waste;investors before buying shares;three years of losses|profitability is making a profit; popularity is being liked|profitability 是盈利能力；popularity 是受欢迎程度|fixture=a fixture is something fixed in place, not how much profit a firm makes=fixture 是固定装置;outlay=an outlay is money spent, not profit made=outlay 是开支|return to profitability · improve profitability|*profitable* changes *-able* to *-ability*|*profitable* 变 *-able* 为 *-ability*
      viability|a plan before a loan;a small farm and rising costs;seeds that grew|viability is whether something can work; possibility is whether it can happen|viability 是可行性；possibility 是可能性|fixture=a fixture is something fixed in a building, not whether a plan can work=fixture 是固定装置;collaboration=collaboration is working together, not being able to succeed=collaboration 是合作|the viability of · economic viability|*viable* changes *-able* to *-ability*|*viable* 变 *-able* 为 *-ability*
      outlay|fifty thousand to open a shop;solar panels saving later;growing vegetables|an outlay is money spent to start; income is money coming in|outlay 是开支；income 是收入|fixture=a fixture is a bath or a set match, not money spent=fixture 是固定装置;collaboration=collaboration is working together, not money paid out=collaboration 是合作|a large outlay · initial outlay|*out* + *lay*, one word|*out* 加 *lay*，写成一个词
    `,
  },
});

/** topics are the word topics of business words. */
export const topics: readonly TopicDef[] = [growing, earning].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [growing, earning].map((v) => v.batch);
