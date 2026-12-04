// C1 words of companies and trade: the people and firms that make, move and sell goods, and how firms
// grow, shrink and pay their way (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const firms = vocabularyTopic({
  id: "c1-words-companies-and-trade-1",
  title: t("Companies and trade, 1", "公司与贸易（一）"),
  summary: t(
    "People and firms in trade: an executive, personnel, a consultancy, a contractor, a distributor, a retailer, a seller, a salesperson, a wholesaler and a subsidiary.",
    "贸易中的人和公司：高管、全体人员、咨询公司、承包商、经销商、零售商、卖方、销售员、批发商和子公司。",
  ),
  intro: t(
    "An **executive** helps run a company, and all the people who work for it are its **personnel**. A **consultancy** gives firms advice for a fee, and a **contractor** is paid to do a job such as building. Goods go from a factory to a **wholesaler** or a **distributor**, who supplies the shops, and a **retailer** sells them to the public. A **seller** is anyone who sells something, and a **salesperson** sells as a job. A **subsidiary** is a company owned by a bigger one.",
    "**executive**（高管）帮助经营公司，公司全部员工是它的 **personnel**（全体人员）。**consultancy**（咨询公司）收费为公司提供建议，**contractor**（承包商）受雇做建筑之类的工作。货物从工厂到 **wholesaler**（批发商）或 **distributor**（经销商），再供给商店，**retailer**（零售商）卖给公众。**seller**（卖方）是任何卖东西的人，**salesperson**（销售员）以销售为职业。**subsidiary**（子公司）是由更大公司拥有的公司。",
  ),
  prerequisites: ["c1-words-markets-and-money-2", "b2-words-companies"],
  words: [
    word(
      "executive executives",
      "a person with an important job running a company or organization",
      "高管；经理；主管",
      "The company's chief {executive} announced the new plan.|retailer wholesaler | The board appointed a new {executive} to run the company.|retailer wholesaler | As a senior {executive}, she makes decisions for the whole company.|retailer wholesaler",
      "retailer wholesaler",
    ),
    word(
      "personnel",
      "the people who work for a company, an organization or an army",
      "全体人员；员工",
      "Only medical {personnel} may enter the operating room.|consultancy subsidiary | The army moved its {personnel} and equipment to the new base.|consultancy subsidiary | The airline cut its {personnel} by a tenth to save money.|consultancy subsidiary",
      "consultancy subsidiary",
    ),
    word(
      "consultancy consultancies",
      "a company that gives expert advice to other companies for a fee; the work of giving such advice",
      "咨询公司；咨询业务",
      "She left her job to start a {consultancy} that advises schools.|retailer wholesaler | The government paid a {consultancy} to review its plans.|retailer wholesaler | He works in management {consultancy}, telling firms how to cut costs.|retailer wholesaler",
      "retailer wholesaler",
    ),
    word(
      "contractor contractors",
      "a person or company paid to do a job, such as building, for another company or person",
      "承包商；承包人",
      "A building {contractor} fixed our roof.|executive retailer | The city hired a private {contractor} to collect the rubbish.|executive retailer | The {contractor} brought his own workers and tools to build the wall.|executive retailer",
      "executive retailer",
    ),
    word(
      "distributor distributors",
      "a person or company that supplies goods to shops and other businesses",
      "经销商；分销商；发行商",
      "The film's {distributor} decided which cinemas would show it.|salesperson consultancy | The company is the only {distributor} of the drink in Asia; it delivers it to every shop.|salesperson consultancy | As the region's {distributor}, the firm moves the books from the printer to bookshops.|salesperson consultancy",
      "salesperson consultancy",
    ),
    word(
      "retailer retailers",
      "a business that sells goods to the public, usually in a shop",
      "零售商",
      "Online {retailers} sell clothes straight to shoppers.|contractors executives | The {retailer} sells its shoes in 300 shops across the country.|contractor executive | Supermarkets are the country's biggest food {retailers}.|contractors executives",
      "contractor executive",
    ),
    word(
      "seller sellers",
      "a person who sells something",
      "卖方；卖主",
      "The {seller} of the bike asked for fifty dollars, but the buyer offered forty.|personnel consultancy | Every {seller} at the market sets up a stall at dawn.|personnel consultancy | The {seller} handed over the keys once the buyer had paid.|personnel consultancy",
      "personnel consultancy",
    ),
    word(
      "salesperson salespeople",
      "a person whose job is to sell things, especially in a shop",
      "销售员；售货员",
      "The {salesperson} showed us three cars and explained the prices.|consultancy subsidiary | A good {salesperson} listens to what the customer needs.|consultancy subsidiary | She works as a {salesperson} in a shoe shop.|consultancy subsidiary",
      "consultancy subsidiary",
    ),
    word(
      "wholesaler wholesalers",
      "a person or company that sells goods in large amounts to shops, not to the public",
      "批发商",
      "A {wholesaler} sells goods in large amounts to shops, not to the public.|consultancy personnel | The restaurant buys its rice from a {wholesaler} at a lower price than in the shops.|consultancy personnel | Fruit goes from the farm to a {wholesaler}, then to the shops.|consultancy personnel",
      "consultancy personnel",
    ),
    word(
      "subsidiary subsidiaries",
      "a company that is owned and controlled by a larger company",
      "子公司；附属公司",
      "The company has {subsidiaries} in ten countries, all owned by the parent firm.|executives salespeople | The bank sold its insurance {subsidiary} to a rival.|executive salesperson | Each {subsidiary} reports its profits to the head office.|executive salesperson",
      "executive salesperson",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *wholesaler* or *distributor* supplies shops and a *retailer* sells to the public; a *contractor* is hired for a job; a *consultancy* gives advice.",
        "*wholesaler* 或 *distributor* 供货给商店，*retailer* 卖给公众；*contractor* 受雇做一项工作；*consultancy* 提供建议。",
      ),
      meaning: t(
        "An *executive* runs a company and its *personnel* work for it; a *subsidiary* is owned by a bigger company; a *seller* sells anything and a *salesperson* sells as a job.",
        "*executive* 经营公司，*personnel* 为它工作；*subsidiary* 归更大的公司所有；*seller* 卖任何东西，*salesperson* 以销售为职业。",
      ),
      spell: t(
        "*Personnel* has double n and ends *-el*, unlike *personal*; *salesperson* is one word, plural *salespeople*; *subsidiary* has *-iary*.",
        "*personnel* 双写 n，以 *-el* 结尾，不同于 *personal*；*salesperson* 是一个词，复数 *salespeople*；*subsidiary* 以 *-iary* 结尾。",
      ),
    },
    notes: `
      executive|the chief announcing a plan;appointed to run a company;decisions for the whole company|an executive runs a company; an employee works for one|executive 是高管；employee 是雇员|retailer=a retailer is a business that sells to the public, not a person who runs a company=retailer 是零售商;wholesaler=a wholesaler sells goods in bulk, not a manager of a company=wholesaler 是批发商|chief executive · a senior executive|*execute* drops its e before *-ive*|*execute* 去 e 加 *-ive*
      personnel|medical staff in an operating room;an army's people and equipment;an airline's staff cut|personnel are the people who work somewhere; personal means of one person|personnel 是全体人员；personal 是个人的|consultancy=a consultancy is a firm that gives advice, not the people who work somewhere=consultancy 是咨询公司;subsidiary=a subsidiary is a company owned by another, not a group of workers=subsidiary 是子公司|military personnel · medical personnel|*personnel* has double n and stresses the end: per · suh · NEL|*personnel* 双写 n，重音在末尾
      consultancy|advice for schools;a review of plans;how firms can cut costs|a consultancy gives advice for a fee; a charity helps for free|consultancy 是咨询公司；charity 是慈善机构|retailer=a retailer sells goods in shops, not advice to firms=retailer 是零售商;wholesaler=a wholesaler sells goods in bulk, not expert advice=wholesaler 是批发商|a management consultancy · start a consultancy|*consultant* drops its t before *-cy*|*consultant* 去 t 加 *-cy*
      contractor|a roof fixed;rubbish collected for a city;workers and tools for a wall|a contractor is hired for a job; an employee works for a firm all the time|contractor 是承包商；employee 是雇员|executive=an executive runs a company, not someone hired to do building work=executive 是高管;retailer=a retailer sells goods to the public, not a builder hired for a job=retailer 是零售商|a building contractor · hire a contractor|*contract* + *-or*|*contract* 加 *-or*
      distributor|cinemas for a film;a drink delivered to every shop in Asia;books from printer to bookshops|a distributor supplies goods to shops; a retailer sells them to the public|distributor 是经销商；retailer 是零售商|salesperson=a salesperson sells to customers in person, not a firm that supplies shops=salesperson 是销售员;consultancy=a consultancy sells advice, not goods supplied to shops=consultancy 是咨询公司|the sole distributor · a film distributor|*distribute* drops its e before *-or*|*distribute* 去 e 加 *-or*
      retailer|clothes straight to shoppers;shoes in 300 shops;supermarkets selling food|a retailer sells to the public; a wholesaler sells to shops|retailer 是零售商；wholesaler 是批发商|contractor/contractors=a contractor is hired to do a job, not a business that sells goods in shops=contractor 是承包商;executive/executives=an executive is a person who runs a company, not a seller of goods to the public=executive 是高管|an online retailer · a food retailer|*retail* + *-er*|*retail* 加 *-er*
      seller|fifty dollars for a bike;a stall at the market;keys handed over|a seller sells; a buyer buys|seller 是卖方；buyer 是买方|personnel=personnel are all the workers of a company, not one person selling something=personnel 是全体人员;consultancy=a consultancy is a firm that gives advice, not someone selling a bike or a house=consultancy 是咨询公司|buyer and seller · a market seller|*sell* + *-er*; a *cellar* is a room under a house|*sell* 加 *-er*；*cellar* 是地窖
      salesperson|three cars and their prices;what the customer needs;a shoe shop|a salesperson sells as a job; a customer buys|salesperson 是销售员；customer 是顾客|consultancy=a consultancy is a firm that gives advice, not a person selling in a shop=consultancy 是咨询公司;subsidiary=a subsidiary is a company owned by another, not a person who sells=subsidiary 是子公司|a car salesperson · work as a salesperson|*salesperson* is one word; the plural is *salespeople*|*salesperson* 是一个词，复数是 *salespeople*
      wholesaler|large amounts to shops;cheaper rice for a restaurant;fruit from the farm|a wholesaler sells in bulk to shops; a retailer sells to the public|wholesaler 是批发商；retailer 是零售商|consultancy=a consultancy sells advice, not goods in bulk=consultancy 是咨询公司;personnel=personnel are the staff of a company, not a firm selling goods in bulk=personnel 是全体人员|buy from a wholesaler · a food wholesaler|*whole* + *sale* + *-r*: the e of *whole* stays|*whole* 的 e 保留
      subsidiary|ten countries and a parent firm;an insurance business sold;profits reported to head office|a subsidiary is owned by a parent company; a branch is part of the same company|subsidiary 是子公司；branch 是分支机构|executive/executives=an executive is a person who runs a company, not a company owned by another=executive 是高管;salesperson/salespeople=a salesperson is a person who sells, not a company owned by a bigger one=salesperson 是销售员|a wholly owned subsidiary · a foreign subsidiary|*subsidiary* ends *-iary*: sub · SID · ee · air · ee|*subsidiary* 以 *-iary* 结尾
    `,
  },
});

const running = vocabularyTopic({
  id: "c1-words-companies-and-trade-2",
  title: t("Companies and trade, 2", "公司与贸易（二）"),
  summary: t(
    "How firms work and grow: catering, shipping, a refinery, productivity, productive, enterprising, cost-effective, downsize, sponsorship and a conglomerate.",
    "公司如何运作和发展：餐饮服务、运输、精炼厂、生产率、多产的、有进取心的、划算的、缩减规模、赞助和企业集团。",
  ),
  intro: t(
    "**Catering** is providing food for events, and **shipping** is sending goods. A **refinery** makes raw materials such as oil or sugar pure. **Productivity** is how much is made for the work put in; a **productive** worker or field makes a lot. An **enterprising** person is full of new ideas for making money, and a **cost-effective** plan gives good results for the money. A firm that has to cut jobs will **downsize**. A company that pays for a team or an event in return for advertising gives it **sponsorship**, and a **conglomerate** is a large group of companies in different industries.",
    "**catering**（餐饮服务）是为活动提供食物，**shipping**（运输、航运）是寄送货物。**refinery**（精炼厂）把石油、糖等原料提纯。**productivity**（生产率）是投入工作所得的产出；**productive**（多产的）工人或土地产出很多。**enterprising**（有进取心的）人充满赚钱的新点子，**cost-effective**（划算的）计划花钱少而效果好。公司不得不裁员时会 **downsize**（缩减规模）。公司为球队或活动出钱以换取广告，就是 **sponsorship**（赞助），**conglomerate**（企业集团）是跨多个行业的大型公司集团。",
  ),
  prerequisites: ["c1-words-companies-and-trade-1"],
  words: [
    word(
      "catering",
      "providing food and drink for meetings, parties or other events",
      "餐饮服务；承办酒席",
      "The hotel does the {catering} for weddings, cooking food for 200 guests.|shipping sponsorship | The school's {catering} staff cook lunch for 800 pupils.|shipping sponsorship | She studied {catering} and now runs a restaurant kitchen.|shipping sponsorship",
      "shipping sponsorship",
    ),
    word(
      "shipping",
      "sending goods from one place to another; ships as a group",
      "运输；运送；船舶",
      "Free {shipping} is offered on orders over fifty dollars.|catering sponsorship | The port is busy with {shipping} from all over the world.|catering sponsorship | The price includes {shipping}, so the parcel arrives at no extra cost.|catering sponsorship",
      "catering sponsorship",
    ),
    word(
      "refinery refineries",
      "a factory where something such as oil or sugar is made pure",
      "精炼厂；提炼厂",
      "An oil {refinery} turns crude oil into fuel.|sponsorship productivity | The sugar {refinery} turns brown sugar into white.|sponsorship productivity | Smoke rose from the chimneys of the {refinery}.|sponsorship productivity",
      "sponsorship productivity",
    ),
    word(
      "productivity",
      "how much a person, a machine or a factory produces for the work put in",
      "生产率；生产力",
      "New machines raised the factory's {productivity}: more goods with the same workers.|sponsorship catering | Tired workers have lower {productivity}.|sponsorship catering | Good sleep improves a student's {productivity}.|sponsorship catering",
      "sponsorship catering",
    ),
    word(
      "productive",
      "making or growing a lot; getting good results",
      "多产的；富有成效的",
      "It was a very {productive} morning, and I finished all my homework.|enterprising cost-effective | This land is {productive}: it grows two crops of rice a year.|enterprising cost-effective | Bees are busy and {productive}, making honey all summer.|enterprising cost-effective",
      "enterprising cost-effective",
    ),
    word(
      "enterprising",
      "full of new ideas and willing to try new things, especially to make money",
      "有进取心的；有事业心的",
      "Never afraid to try something new, the {enterprising} girl sold lemonade at the fair.|productive cost-effective | Two {enterprising} brothers turned their garage into a bicycle shop.|productive cost-effective | She is {enterprising}: when the shop closed, she started her own.|productive cost-effective",
      "productive cost-effective",
    ),
    word(
      "cost-effective",
      "giving good results for the money spent",
      "划算的；成本效益高的",
      "Buses are a {cost-effective} way to move many people cheaply.|productive enterprising | LED lights are more {cost-effective} than old bulbs: they cost more but save money.|productive enterprising | Buying in bulk is {cost-effective} for a big school.|productive enterprising",
      "productive enterprising",
    ),
    word(
      "downsize downsizes downsized downsizing",
      "to make a company smaller by cutting jobs; to move to something smaller",
      "缩减规模；裁员；换小",
      "The company decided to {downsize} its staff from 500 to 300.|incur lease | After their children left home, they {downsized} to a smaller flat.|incurred leased | Many firms are {downsizing}, and thousands have lost their jobs.|incurring leasing",
      "incur lease",
    ),
    word(
      "sponsorship sponsorships",
      "money given to pay for an event, a team or a person, often in return for advertising",
      "赞助；资助",
      "The bank's {sponsorship} pays for the team's travel and kits.|productivity refinery | The charity race got {sponsorship} from local shops.|productivity refinery | She ran ten kilometers and raised money through {sponsorship} from her friends.|productivity refinery",
      "productivity refinery",
    ),
    word(
      "conglomerate conglomerates",
      "a large company made up of many companies in different industries",
      "企业集团；联合大企业",
      "The family firm grew into a {conglomerate} making everything from phones to ships.|refinery sponsorship | The {conglomerate} owns banks, hotels and TV channels.|refinery sponsorship | {Conglomerates} own companies in many different industries.|Refineries Sponsorships",
      "refinery sponsorship",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Catering* is food for events and *shipping* is sending goods; a *refinery* makes oil or sugar pure; *sponsorship* is paying for a team or an event; a firm cutting jobs will *downsize*.",
        "*catering* 是活动的餐饮，*shipping* 是寄送货物；*refinery* 提纯石油或糖；*sponsorship* 是为球队或活动出钱；裁员的公司会 *downsize*。",
      ),
      meaning: t(
        "*Productive* means making a lot and *productivity* is how much is made; *enterprising* means full of new ideas; *cost-effective* means worth the money; a *conglomerate* is a group of companies.",
        "*productive* 是多产的，*productivity* 是产出多少；*enterprising* 是有进取心的；*cost-effective* 是划算的；*conglomerate* 是企业集团。",
      ),
      spell: t(
        "*Cost-effective* has a hyphen; *shipping* doubles the p of *ship*; *refinery* keeps the e of *refine*.",
        "*cost-effective* 有连字符；*shipping* 双写 *ship* 的 p；*refinery* 保留 *refine* 的 e。",
      ),
    },
    notes: `
      catering|food for 200 wedding guests;lunch for 800 pupils;a restaurant kitchen|catering provides food for events; cooking is making food|catering 是餐饮服务；cooking 是烹饪|shipping=shipping is sending goods, not providing food for events=shipping 是运输;sponsorship=sponsorship is paying for an event, not cooking for it=sponsorship 是赞助|a catering company · do the catering|*cater* + *-ing*|*cater* 加 *-ing*
      shipping|free over fifty dollars;a busy port;a parcel at no extra cost|shipping is sending goods; shopping is buying them|shipping 是运输；shopping 是购物|catering=catering is providing food for events, not sending goods=catering 是餐饮服务;sponsorship=sponsorship is paying for a team or event, not sending parcels=sponsorship 是赞助|free shipping · shipping costs|*ship* doubles its p before *-ing*|*ship* 加 *-ing* 时双写 p
      refinery|crude oil into fuel;brown sugar into white;smoking chimneys|a refinery makes things pure; a factory makes all kinds of goods|refinery 是精炼厂；factory 是工厂|sponsorship=sponsorship is money for a team or event, not a place that makes oil pure=sponsorship 是赞助;productivity=productivity is how much is produced, not a factory=productivity 是生产率|an oil refinery · a sugar refinery|*refine* keeps its e before *-ry*|*refine* 加 *-ry* 时保留 e
      productivity|new machines in a factory;tired workers;good sleep for a student|productivity is how much is made; production is the making itself|productivity 是生产率；production 是生产|sponsorship=sponsorship is money given for an event, not how much someone produces=sponsorship 是赞助;catering=catering is providing food, not output for the work put in=catering 是餐饮服务|raise productivity · low productivity|*productive* drops its e before *-ity*|*productive* 去 e 加 *-ity*
      productive|homework finished in a morning;two crops of rice a year;honey all summer|productive means making a lot; busy means having much to do|productive 是多产的；busy 是忙碌的|enterprising=enterprising means full of new ideas for business, not making a lot=enterprising 是有进取心的;cost-effective=cost-effective means worth the money spent, not producing a lot=cost-effective 是划算的|a productive day · highly productive|*product* + *-ive*|*product* 加 *-ive*
      enterprising|lemonade at the fair;a garage turned into a shop;her own shop|enterprising means full of new ideas; hardworking means working hard|enterprising 是有进取心的；hardworking 是勤奋的|productive=productive means making a lot, not full of new ideas=productive 是多产的;cost-effective=cost-effective describes a plan worth its cost, not a person full of ideas=cost-effective 是划算的|an enterprising young woman · enterprising students|*enterprise* drops its e before *-ing*|*enterprise* 去 e 加 *-ing*
      cost-effective|buses moving many people;LED lights that save money;buying in bulk|cost-effective means good value for money; cheap means low in price|cost-effective 是划算的；cheap 是便宜的|productive=productive means making a lot, not worth the money spent=productive 是多产的;enterprising=enterprising describes people with new ideas, not a plan worth its cost=enterprising 是有进取心的|a cost-effective way · more cost-effective|*cost-effective* has a hyphen|*cost-effective* 有连字符
      downsize|staff cut from 500 to 300;a smaller flat;thousands of lost jobs|to downsize is to become smaller; to expand is to grow bigger|downsize 是缩减规模；expand 是扩张|incur/incurred/incurring=to incur a cost is to bring it on yourself, not to cut jobs or move somewhere smaller=incur 是招致;lease/leased/leasing=to lease is to rent something, not to make a company smaller=lease 是租赁|downsize the staff · downsize to a smaller home|*down* + *size*, one word|*downsize* 写成一个词
      sponsorship|travel and kits for a team;a charity race;ten kilometers for money|sponsorship pays for something in return for advertising; a donation asks for nothing back|sponsorship 是赞助；donation 是捐赠|productivity=productivity is how much is produced, not money given for a team=productivity 是生产率;refinery=a refinery is a factory, not money paid for an event=refinery 是精炼厂|a sponsorship deal · get sponsorship|*sponsor* + *-ship*|*sponsor* 加 *-ship*
      conglomerate|phones to ships;banks, hotels and TV channels;many industries|a conglomerate owns firms in many industries; a company may do just one thing|conglomerate 是企业集团；company 是公司|refinery/refineries=a refinery is one factory that makes oil or sugar pure, not a group of companies=refinery 是精炼厂;sponsorship/sponsorships=sponsorship is money for a team or event, not a group of firms=sponsorship 是赞助|a media conglomerate · a huge conglomerate|*conglomerate* is con · GLOM · er · it|*conglomerate* 读 con · GLOM · er · it
    `,
  },
});

/** topics are the word topics of companies and trade. */
export const topics: readonly TopicDef[] = [firms, running].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [firms, running].map((v) => v.batch);
