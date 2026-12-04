// C1 words of markets and money: how money and shares are traded, and renting, paying and owing
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const markets = vocabularyTopic({
  id: "c1-words-markets-and-money-1",
  title: t("Markets and money, 1", "市场与金钱（一）"),
  summary: t(
    "Money and trading: monetary, an economist, the stock market, a portfolio, a stake, a bid, an auction, bankruptcy, a banker and a broker.",
    "金钱与交易：货币的、经济学家、股票市场、投资组合、股份、出价、拍卖、破产、银行家和经纪人。",
  ),
  intro: t(
    "Anything about money is **monetary**, and an **economist** studies how money moves. Shares of companies are traded on the **stock market**, usually through a **broker**, and the shares a person owns make up a **portfolio**; a **stake** is a share in a business. At an **auction**, things go to the highest **bid**. A **banker** works in a bank and lends money, and when a person or a company cannot pay its debts, the result is **bankruptcy**.",
    "与金钱有关的是 **monetary**（货币的），**economist**（经济学家）研究金钱的流动。公司股份在 **stock market**（股票市场）交易，通常通过 **broker**（经纪人），一个人持有的股份构成 **portfolio**（投资组合）；**stake**（股份）是在企业中的份额。在 **auction**（拍卖）上，东西归出价最高的 **bid**（出价）。**banker**（银行家）在银行工作并放贷，个人或公司无力偿债时就是 **bankruptcy**（破产）。",
  ),
  prerequisites: ["b2-words-economy"],
  words: [
    word(
      "monetary",
      "of money, especially the money of a country",
      "货币的；金钱的",
      "The central bank controls {monetary} policy, deciding interest rates and how much money there is.|indebted rental | The old letters are worth little in {monetary} terms, but they mean a lot to the family.|indebted rental | The euro is the {monetary} unit of many European countries.|indebted rental",
      "indebted rental",
    ),
    word(
      "economist economists",
      "a person who studies how money, trade and work are organized in a society",
      "经济学家",
      "{Economists} study how people and countries make, spend and share money.|Bankers Brokers | The {economist} wrote a book explaining why some countries grow rich.|banker broker | The government's chief {economist} advises on taxes and jobs.|banker broker",
      "banker broker",
    ),
    word(
      "stock~market stock~markets",
      "the place or system where shares in companies are bought and sold",
      "股票市场；股市",
      "Shares in the company are bought and sold on the {stock market}.|bankruptcy economist | The {stock market} fell sharply when the news broke.|bankruptcy economist | She made money by investing in the {stock market} for thirty years.|bankruptcy economist",
      "bankruptcy economist",
    ),
    word(
      "portfolio portfolios",
      "a set of drawings or work that shows what someone can do; all the shares someone owns; a minister's area of work",
      "作品集；投资组合；部长职责",
      "The artist showed her {portfolio} of drawings to the art school.|auction bankruptcy | His {portfolio} includes shares in twenty different companies.|auction bankruptcy | The minister's {portfolio} covers schools and universities.|auction bankruptcy",
      "auction bankruptcy",
    ),
    word(
      "stake stakes",
      "a share of a business that someone owns; something that can be won or lost",
      "股份；利害关系；赌注",
      "She owns a 30 percent {stake} in the company.|auction banker | With the title at {stake}, both teams played their hardest.|auction banker | Selling his {stake} in the firm made him rich.|auction banker",
      "auction banker",
    ),
    word(
      "bid bids bidding",
      "an offer of a price for something, especially at an auction; an attempt to do or win something",
      "出价；投标；争取",
      "At the auction, a collector made a {bid} of one million dollars for the painting.|stake portfolio | Their {bid} to host the Olympic Games failed.|stake portfolio | The highest {bid} wins the antique clock.|stake portfolio",
      "stake portfolio",
    ),
    word(
      "auction auctions",
      "a public sale where each thing goes to the person who offers the most money",
      "拍卖",
      "The house was sold at {auction} to the highest bidder.|portfolio stake | The charity {auction} raised money from the singer's old guitars.|portfolio stake | Online {auctions} let anyone bid for goods from home.|portfolios stakes",
      "portfolio stake",
    ),
    word(
      "bankruptcy bankruptcies",
      "being unable to pay what you owe, so that a court takes control of your money",
      "破产",
      "After years of losses, the company filed for {bankruptcy}.|auction economist | Too much debt drove the family business into {bankruptcy}.|auction economist | {Bankruptcy} means a person or a company cannot pay what it owes.|Auction Economist",
      "auction economist",
    ),
    word(
      "banker bankers",
      "a person who owns or runs a bank, or has an important job in one",
      "银行家；银行业者",
      "The {banker} agreed to lend them money to buy the shop.|economist broker | The {banker} looked at our savings and offered us a loan.|economist broker | In the past, rich {bankers} lent money to kings.|economists brokers",
      "economist broker",
    ),
    word(
      "broker brokers",
      "a person who buys and sells things, such as shares or insurance, for other people",
      "经纪人；中间人",
      "A {broker} bought the shares for her and took a small fee.|banker economist | We bought our house through a local {broker}.|banker economist | An insurance {broker} helps you find the best policy.|banker economist",
      "banker economist",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Shares are traded on the *stock market* through a *broker*; at an *auction* the highest *bid* wins; a *stake* is a share you own.",
        "股份通过 *broker* 在 *stock market* 交易；在 *auction* 上最高的 *bid* 胜出；*stake* 是你持有的股份。",
      ),
      meaning: t(
        "An *economist* studies money and a *banker* lends it; a *portfolio* is a collection; *bankruptcy* is being unable to pay; *monetary* means about money.",
        "*economist* 研究金钱，*banker* 放贷；*portfolio* 是一组收藏；*bankruptcy* 是无力偿债；*monetary* 是与货币有关的。",
      ),
      spell: t(
        "*Bankruptcy* keeps the p of *bankrupt*; *bid* doubles its d in *bidding*; *stock market* is two words.",
        "*bankruptcy* 保留 *bankrupt* 的 p；*bid* 变 *bidding* 时双写 d；*stock market* 是两个词。",
      ),
    },
    notes: `
      monetary|interest rates and how much money there is;old letters worth little;the euro|monetary is about money; financial is about money and how it is managed|monetary 是货币的；financial 是金融的|indebted=indebted means owing money or thanks, not about money in general=indebted 是负债的;rental=rental is about paying to use something, not money as a whole=rental 是租赁的|monetary policy · in monetary terms|*money* changes to *monet-* before *-ary*|*money* 变为 *monet-* 再加 *-ary*
      economist|how people and countries use money;why some countries grow rich;taxes and jobs|an economist studies the economy; an accountant keeps a company's accounts|economist 是经济学家；accountant 是会计|banker/bankers=a banker runs or works in a bank, not someone who studies how economies work=banker 是银行家;broker/brokers=a broker buys and sells for other people, not someone who explains the economy=broker 是经纪人|a leading economist · chief economist|*economy* drops its y before *-ist*|*economy* 去 y 加 *-ist*
      stock market|shares bought and sold;a sharp fall at the news;thirty years of investing|the stock market trades shares; a market sells goods|stock market 是股市；market 是集市|bankruptcy=bankruptcy is being unable to pay debts, not a place where shares are traded=bankruptcy 是破产;economist=an economist is a person who studies money, not where shares are bought and sold=economist 是经济学家|invest in the stock market · the stock market fell|*stock market* is two words|*stock market* 是两个词
      portfolio|drawings for an art school;shares in twenty companies;schools and universities|a portfolio is a collection of work, shares or duties; a folder is just a cover for papers|portfolio 是作品集、投资组合；folder 是文件夹|auction=an auction is a sale to the highest bidder, not a set of works, shares or duties=auction 是拍卖;bankruptcy=bankruptcy is being unable to pay debts, not a collection someone owns or manages=bankruptcy 是破产|a portfolio of · an investment portfolio|*portfolio* ends with *-io*: port · FOH · lee · oh|*portfolio* 以 *-io* 结尾
      stake|30 percent of a company;a title to be won;selling a share in a firm|a stake is a share or what is at risk; a profit is money gained|stake 是股份、利害；profit 是利润|auction=an auction is a sale where people bid, not a share you own or something at risk=auction 是拍卖;banker=a banker is a person who works in a bank, not a share in a company=banker 是银行家|a stake in · at stake|*stake* sounds like *steak*, the meat|*stake* 与 *steak*（牛排）同音
      bid|a million for a painting;the Olympic Games;an antique clock|a bid is an offer of a price; a price is what is asked|bid 是出价；price 是要价|stake=a stake is a share you own or what you risk, not an offer of a price=stake 是股份;portfolio=a portfolio is a collection of works or shares, not an offer made at a sale=portfolio 是投资组合|make a bid · the highest bid|*bid* doubles its d in *bidding*|*bid* 变 *bidding* 时双写 d
      auction|a house to the highest bidder;old guitars for charity;bidding from home|an auction sells to the highest offer; a sale sells at fixed prices|auction 是拍卖；sale 是销售|portfolio/portfolios=a portfolio is a collection someone keeps, not a sale where people bid=portfolio 是作品集、投资组合;stake/stakes=a stake is a share you own or what you risk, not a public sale=stake 是股份|sold at auction · a charity auction|*auction* is AWK · shun|*auction* 读 AWK · shun
      bankruptcy|years of losses;too much debt;unable to pay what is owed|bankruptcy is being unable to pay debts; a loss is spending more than you earn|bankruptcy 是破产；loss 是亏损|auction=an auction is a sale to the highest bidder, not being unable to pay debts=auction 是拍卖;economist=an economist studies the economy and can't be something a company files for=economist 是经济学家|file for bankruptcy · face bankruptcy|*bankrupt* keeps its p before *-cy*|*bankrupt* 加 *-cy* 时保留 p
      banker|a loan for a shop;savings and a loan;money lent to kings|a banker works in a bank and lends; a cashier hands out money at a counter|banker 是银行家；cashier 是出纳员|economist/economists=an economist studies the economy and doesn't lend money=economist 是经济学家;broker/brokers=a broker buys and sells for others rather than lending money from a bank=broker 是经纪人|a banker lends · investment banker|*bank* + *-er*|*bank* 加 *-er*
      broker|shares for a small fee;a house bought;the best insurance policy|a broker buys and sells for others; a dealer buys and sells for himself|broker 是经纪人；dealer 是交易商|banker=a banker runs a bank and lends money, not someone who buys and sells for clients for a fee=banker 是银行家;economist=an economist studies the economy, not someone who arranges deals for others=economist 是经济学家|an insurance broker · a stock broker|*broker* ends *-er*|*broker* 以 *-er* 结尾
    `,
  },
});

const paying = vocabularyTopic({
  id: "c1-words-markets-and-money-2",
  title: t("Markets and money, 2", "市场与金钱（二）"),
  summary: t(
    "Renting, paying and owing: a debit card, a lease, a rental, real estate, a markup, incur, indebted, a brokerage, inflationary and a payout.",
    "租赁、支付和负债：借记卡、租约、租赁、房地产、加价、招致、负债的、经纪公司、通货膨胀的和支付款。",
  ),
  intro: t(
    "Land and buildings are **real estate**. To use a flat or a car without buying it, you sign a **lease** or pay for a **rental**. A **debit card** spends the money already in your bank account. A shop sells at a **markup**, the amount added to what it paid. A **brokerage** is a firm that buys and sells for its customers. When you **incur** a cost, you become responsible for paying it, and someone who owes a lot is **indebted**. A **payout** is a large sum paid to you, and anything that pushes prices up is **inflationary**.",
    "土地和建筑是 **real estate**（房地产）。不买而使用公寓或汽车，就要签 **lease**（租约）或付 **rental**（租金、租赁）。**debit card**（借记卡）花的是你银行账户里已有的钱。商店按 **markup**（加价）出售，即在进价上加的钱。**brokerage**（经纪公司）替客户买卖。**incur**（招致、承担）一笔费用就是要负责支付它，欠很多钱的人是 **indebted**（负债的）。**payout**（支付款、赔付）是付给你的一大笔钱，推高物价的东西是 **inflationary**（通货膨胀的）。",
  ),
  prerequisites: ["c1-words-markets-and-money-1"],
  words: [
    word(
      "debit~card debit~cards",
      "a bank card that takes money straight from your bank account when you pay",
      "借记卡",
      "I paid with my {debit card}, so the money left my account at once.|markup payout | You need your {debit card} and PIN to take money from the machine.|markup payout | Unlike a credit card, a {debit card} only spends money you already have.|markup payout",
      "markup payout",
    ),
    word(
      "lease leases leased leasing",
      "a contract for renting a building, land or a car for a period of time; to rent something this way",
      "租约；租赁",
      "We signed a two-year {lease} on the flat.|markup payout | The {lease} on the shop runs out next year, and the rent will go up.|markup payout | Under the {lease}, tenants may not keep pets.|markup payout",
      "markup payout",
    ),
    word(
      "rental rentals",
      "paying money to use something that belongs to someone else; the money paid",
      "租赁；租金；出租",
      "We drove a {rental} car around the island.|markup brokerage | Bike {rental} costs ten dollars a day.|markup brokerage | The {rental} on the flat is due on the first of each month.|markup brokerage",
      "markup brokerage",
    ),
    word(
      "real~estate",
      "land and buildings, or the business of selling them",
      "房地产；不动产",
      "The price of {real estate} in the city center has doubled.|payout markup | She works in {real estate}, selling houses and offices.|payout markup | Land is the most valuable {real estate} in a crowded city.|payout markup",
      "payout markup",
    ),
    word(
      "markup markups",
      "the amount added to the cost of something to set the price it is sold at",
      "加价；涨价幅度",
      "The shop sells shoes at a {markup} of 50 percent over what it paid.|payout lease | Restaurants often put a large {markup} on drinks.|payout lease | Without a {markup}, a shop could not pay its staff.|payout lease",
      "payout lease",
    ),
    word(
      "incur incurs incurred incurring",
      "to become responsible for a cost, a fine or something bad because of what you do",
      "招致；承担；蒙受",
      "If you return the book late, you will {incur} a fine.|lease auction | The company {incurred} heavy losses last year.|leased auctioned | Any costs {incurred} on the trip will be paid back.|leased auctioned",
      "lease auction",
    ),
    word(
      "indebted",
      "owing money; very grateful to someone for their help",
      "负债的；感激的",
      "The family became deeply {indebted} after borrowing to pay for the house.|inflationary monetary | I am {indebted} to my teacher for all her help.|inflationary monetary | Many poor countries are heavily {indebted} to foreign banks.|inflationary monetary",
      "inflationary monetary",
    ),
    word(
      "brokerage brokerages",
      "a company that buys and sells shares or other things for its customers",
      "经纪公司；经纪业务",
      "She opened an account with an online {brokerage} to buy shares.|rental payout | The {brokerage} charges a small fee for every trade.|rental payout | He started a {brokerage} that helps people buy and sell ships.|rental payout",
      "rental payout",
    ),
    word(
      "inflationary",
      "causing prices to rise",
      "通货膨胀的；引起通胀的",
      "Printing too much money is {inflationary}: prices go up.|indebted monetary | Rising oil prices put {inflationary} pressure on the economy.|indebted monetary | The bank raised interest rates to fight {inflationary} trends.|indebted monetary",
      "indebted monetary",
    ),
    word(
      "payout payouts",
      "a large amount of money paid to someone, for example by an insurance company",
      "支付款；赔付；分红",
      "The insurance {payout} paid for a new roof after the storm.|markup lease | Shareholders received a {payout} of two dollars a share.|markup lease | Workers who lost their jobs got a {payout} from the company.|markup lease",
      "markup lease",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *lease* is a contract to rent and a *rental* the renting itself; a *markup* is added to a price; a *payout* is paid to you; to *incur* a cost is to bring it on yourself.",
        "*lease* 是租约，*rental* 是租赁本身；*markup* 加在价格上；*payout* 付给你；*incur* 一笔费用是自己招来它。",
      ),
      meaning: t(
        "*Real estate* is land and buildings; a *debit card* spends money you have; a *brokerage* trades for customers; *indebted* means owing; *inflationary* pushes prices up.",
        "*real estate* 是土地和建筑；*debit card* 花你已有的钱；*brokerage* 替客户交易；*indebted* 是负债的；*inflationary* 推高物价。",
      ),
      spell: t(
        "*Indebted* has a silent b; *incur* doubles its r in *incurred*; *markup* and *payout* are each one word.",
        "*indebted* 中的 b 不发音；*incur* 变 *incurred* 时双写 r；*markup* 和 *payout* 都写成一个词。",
      ),
    },
    notes: `
      debit card|money leaving an account at once;a PIN at a machine;unlike a credit card|a debit card spends your own money; a credit card borrows|debit card 是借记卡；credit card 是信用卡|markup=a markup is the amount added to a price, not a card you pay with=markup 是加价;payout=a payout is money paid to you, not a card for paying=payout 是支付款|pay by debit card · a debit card and PIN|*debit card* is two words; *debit* is DEB · it|*debit card* 是两个词
      lease|two years on a flat;a shop and a rent rise;pets and tenants|a lease is a long renting contract; a loan is borrowed money|lease 是租约；loan 是贷款|markup=a markup is an amount added to a price, not a contract for renting a place=markup 是加价;payout=a payout is a sum paid out, not an agreement to rent=payout 是支付款|sign a lease · the lease runs out|*lease* rhymes with *peace*|*lease* 与 *peace* 押韵
      rental|a car on an island;bikes by the day;money due each month|a rental is paying to use; a purchase is buying to own|rental 是租赁；purchase 是购买|markup=a markup is extra added to a price when selling, not paying to use something=markup 是加价;brokerage=brokerage is the business of buying and selling for others, not renting=brokerage 是经纪业务|a rental car · car rental|*rent* + *-al*|*rent* 加 *-al*
      real estate|prices in a city center;selling houses and offices;land in a crowded city|real estate is land and buildings; property is anything owned|real estate 是房地产；property 是财产|payout=a payout is money paid to someone, not land and buildings=payout 是支付款;markup=a markup is what a seller adds to a price, not property itself=markup 是加价|real estate agent · work in real estate|*real estate* is two words|*real estate* 是两个词
      markup|shoes at 50 percent;drinks in restaurants;paying shop staff|a markup is added to the cost; a discount is taken off the price|markup 是加价；discount 是折扣|payout=a payout is money paid out to someone, not extra added to a price=payout 是支付款;lease=a lease is a contract to rent, not an amount added to a price=lease 是租约|a markup of · a large markup|*mark* + *up*, one word as a noun|名词 *markup* 写成一个词
      incur|a late book;heavy losses;costs on a trip|to incur is to bring a cost on yourself; to pay is to give the money|incur 是招致；pay 是支付|lease/leased=to lease is to rent out or rent something, not to bring a cost on yourself=lease 是租赁;auction/auctioned=to auction is to sell to the highest bidder, not to become responsible for a cost=auction 是拍卖|incur a fine · incur costs|*incur* doubles its r in *incurred* and *incurring*|*incur* 变 *incurred*、*incurring* 时双写 r
      indebted|borrowing for a house;a helpful teacher;poor countries and foreign banks|indebted means owing; grateful means thankful|indebted 是负债的、感激的；grateful 是感激的|inflationary=inflationary means pushing prices up, not owing money or thanks=inflationary 是通货膨胀的;monetary=monetary means about money in general, not owing it to someone=monetary 是货币的|indebted to · heavily indebted|*indebted* has a silent b: in · DET · id|*indebted* 中的 b 不发音
      brokerage|an online account for shares;a fee for every trade;buying and selling ships|a brokerage trades for customers; a bank keeps their money|brokerage 是经纪公司；bank 是银行|rental=a rental is paying to use something, not a business that trades for others=rental 是租赁;payout=a payout is money paid out, not a firm that buys and sells for clients=payout 是支付款|an online brokerage · brokerage fees|*broker* + *-age*|*broker* 加 *-age*
      inflationary|printing too much money;oil prices;interest rates against rising prices|inflationary pushes prices up; deflationary pushes them down|inflationary 是通货膨胀的；deflationary 是通货紧缩的|indebted=indebted means owing money, not causing prices to rise=indebted 是负债的;monetary=monetary means about money in general, while here the point is prices going up=monetary 是货币的|inflationary pressure · inflationary effect|*inflation* + *-ary*|*inflation* 加 *-ary*
      payout|a new roof after a storm;two dollars a share;workers who lost their jobs|a payout is money paid to you; a payment is any money paid|payout 是赔付、分红；payment 是付款|markup=a markup is what a seller adds to a price, not money paid to you=markup 是加价;lease=a lease is a contract to rent, not a sum of money received=lease 是租约|an insurance payout · a big payout|*pay* + *out*, one word as a noun|名词 *payout* 写成一个词
    `,
  },
});

/** topics are the word topics of markets and money. */
export const topics: readonly TopicDef[] = [markets, paying].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [markets, paying].map((v) => v.batch);
