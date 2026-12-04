// C1 words of buying and owning: what people own, give and get rid of, what things cost, and how rich
// or poor they look (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const owning = vocabularyTopic({
  id: "c1-words-buying-and-owning-1",
  title: t("Buying and owning, 1", "购买与拥有（一）"),
  summary: t(
    "Owning, giving and paying: belongings, a donation, a giveaway, complimentary, bestow, a pawnshop, an outlet, disposal, economical and overpriced.",
    "拥有、给予和付钱：随身物品、捐赠、赠品、免费赠送的、授予、当铺、商店、处理、节约的和定价过高的。",
  ),
  intro: t(
    "The things you own and carry are your **belongings**. A **donation** is given to help others, a **giveaway** is handed out free, and something **complimentary** costs nothing. To **bestow** is to give an honor or a gift formally. A **pawnshop** lends money in return for valuable things, and an **outlet** is a shop that sells a company's goods. **Disposal** is getting rid of something. An **economical** choice saves money, and an **overpriced** one costs more than it is worth.",
    "你拥有和携带的东西是你的 **belongings**（随身物品）。**donation**（捐赠）是为帮助他人而给的，**giveaway**（赠品）免费发放，**complimentary**（免费赠送的）东西不花钱。**bestow**（授予）是正式赠予荣誉或礼物。**pawnshop**（当铺）以贵重物品作抵押放贷，**outlet**（商店、出口）是出售某公司商品的店。**disposal**（处理、清除）是除掉某物。**economical**（节约的）选择省钱，**overpriced**（定价过高的）东西贵得不值。",
  ),
  prerequisites: ["c1-words-managing-2", "b2-words-comfort-faults-and-possessions"],
  words: [
    word(
      "belongings",
      "the things that a person owns, especially ones they can carry",
      "随身物品；财物",
      "Please take all your {belongings} with you when you leave the train.|outlets pawnshops | The flood damaged the family's {belongings}, but everyone was safe.|outlets pawnshops | He packed his {belongings} into two suitcases and moved to the city.|outlets pawnshops",
      "outlet pawnshop",
    ),
    word(
      "donation donations",
      "something, especially money, that is given to help a person or an organization",
      "捐赠；捐款；捐赠物",
      "The library received a {donation} of 500 books.|disposal pawnshop | Every {donation}, however small, helps the children's hospital.|disposal pawnshop | She made a {donation} to the animal shelter.|disposal pawnshop",
      "disposal pawnshop",
    ),
    word(
      "giveaway giveaways",
      "something given free, often to advertise a product; something that shows a secret without meaning to",
      "赠品；免费品；泄露秘密的事物",
      "The magazine came with a free {giveaway}: a pair of sunglasses.|disposal pawnshop | The shop's {giveaway} of free pens brought in many customers.|disposal pawnshop | Her red face was a {giveaway}: she had eaten the cake.|disposal pawnshop",
      "disposal pawnshop",
    ),
    word(
      "complimentary",
      "given free; saying nice things about someone",
      "免费赠送的；赞美的",
      "Breakfast is {complimentary}, so guests pay nothing extra for it.|economical overpriced | The critics were very {complimentary} about her first film, praising every scene.|economical overpriced | Each passenger gets {complimentary} drinks and snacks at no cost.|economical overpriced",
      "economical overpriced",
    ),
    word(
      "bestow bestows bestowed bestowing",
      "to give someone an honor, a gift or a title, formally",
      "授予；赠予；给予",
      "The university {bestowed} an honorary degree on the famous scientist.|authorized certified | The queen {bestowed} a medal on the brave firefighter.|authorized certified | The prize is {bestowed} each year on the best young writer.|authorized certified",
      "authorize certify",
    ),
    word(
      "pawnshop pawnshops",
      "a shop that lends money in return for valuable things, which it sells if the money is not paid back",
      "当铺",
      "He left his watch at the {pawnshop} in return for a small loan.|outlet giveaway | The {pawnshop} sells the jewelry if the owner never comes back to pay.|outlet giveaway | She bought an old guitar cheaply from the {pawnshop} on the corner.|outlet giveaway",
      "outlet giveaway",
    ),
    word(
      "outlet outlets",
      "a shop that sells the goods of one company; a way of expressing feelings; a place where something flows out",
      "商店；专卖店；发泄途径；出口",
      "The factory {outlet} sells last year's shoes at half price.|pawnshop disposal | For her, painting is the best {outlet} for strong feelings.|pawnshop disposal | The coffee chain has 200 {outlets}, each selling the same drinks.|pawnshops disposals",
      "pawnshop disposal",
    ),
    word(
      "disposal",
      "getting rid of something; at your disposal means available for you to use",
      "处理；清除；处置",
      "The safe {disposal} of old batteries protects the soil.|giveaway outlet | The town pays for the {disposal} of household rubbish.|giveaway outlet | The hotel's car is at your {disposal} during your stay.|giveaway outlet",
      "giveaway outlet",
    ),
    word(
      "economical",
      "using money, fuel or time without waste; not spending more than needed",
      "节约的；经济的；省钱的",
      "Small cars are more {economical}: they use less fuel.|complimentary overpriced | Buying a big bag of rice is more {economical} than buying small ones.|complimentary overpriced | She is {economical} with her words and never says more than she needs.|complimentary overpriced",
      "complimentary overpriced",
    ),
    word(
      "overpriced",
      "costing more than it is worth",
      "定价过高的；要价太高的",
      "The café is {overpriced}: ten dollars for a small cup of tea!|economical complimentary | Drinks at the stadium are badly {overpriced}.|economical complimentary | Many people think the new phone is {overpriced} for what it does.|economical complimentary",
      "economical complimentary",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Your *belongings* are what you own; a *donation* helps others; a *giveaway* is free; to *bestow* is to give an honor; a *pawnshop* lends against valuables; an *outlet* sells a firm's goods.",
        "*belongings* 是你拥有的东西；*donation* 帮助他人；*giveaway* 是免费的；*bestow* 是授予荣誉；*pawnshop* 以贵重物品抵押放贷；*outlet* 出售某公司的商品。",
      ),
      meaning: t(
        "*Complimentary* means free or full of praise; *economical* means saving money; *overpriced* means too expensive; *disposal* is getting rid of something.",
        "*complimentary* 是免费的或赞美的；*economical* 是节约的；*overpriced* 是定价过高的；*disposal* 是除掉某物。",
      ),
      spell: t(
        "*Complimentary* with an i means free or praising; *complementary* with an e means going well together. *Economical* saves money; *economic* is about the economy.",
        "带 i 的 *complimentary* 是免费的、赞美的；带 e 的 *complementary* 是互补的。*economical* 是省钱的；*economic* 是经济上的。",
      ),
    },
    notes: `
      belongings|leaving the train;a flood and a family;two suitcases|belongings are what you own and carry; property is often land and buildings|belongings 是随身物品；property 是财产|outlet/outlets=an outlet is a shop selling a firm's goods, not the things you own=outlet 是商店;pawnshop/pawnshops=a pawnshop is a shop that lends money, not your own things=pawnshop 是当铺|personal belongings · pack your belongings|*belongings* is always plural|*belongings* 总用复数
      donation|500 books for a library;help for a children's hospital;an animal shelter|a donation is given to help; a loan must be paid back|donation 是捐赠；loan 是贷款|disposal=disposal is getting rid of something, not giving it to help others=disposal 是处理;pawnshop=a pawnshop lends money against valuables, not a gift=pawnshop 是当铺|make a donation · a generous donation|*donate* drops its e before *-ion*|*donate* 去 e 加 *-ion*
      giveaway|sunglasses with a magazine;free pens for customers;a red face after the cake|a giveaway is handed out free; a prize is won|giveaway 是赠品；prize 是奖品|disposal=disposal is getting rid of rubbish, not a free gift=disposal 是处理;pawnshop=a pawnshop is a shop that lends money, not something handed out free=pawnshop 是当铺|a free giveaway · a dead giveaway|*give* + *away*, one word as a noun|名词 *giveaway* 写成一个词
      complimentary|breakfast with nothing extra;critics praising a film;drinks and snacks at no cost|complimentary with an i is free or praising; complementary with an e means going well together|complimentary 是免费的、赞美的；complementary 是互补的|economical=economical means saving money, not given free or full of praise=economical 是节约的;overpriced=overpriced means too expensive, the opposite of free=overpriced 是定价过高的|complimentary tickets · complimentary about|*compliment* with an i + *-ary*|带 i 的 *compliment* 加 *-ary*
      bestow|an honorary degree;a medal for a firefighter;a yearly prize|to bestow is to give an honor formally; to lend is to give for a time|bestow 是授予；lend 是借出|authorize/authorized=to authorize is to permit something, not to give someone an honor=authorize 是授权;certify/certified=to certify is to state something officially, not to hand over an honor=certify 是证明|bestow an honor on · bestowed upon|*bestow* rhymes with *know*|*bestow* 与 *know* 押韵
      pawnshop|a watch for a small loan;jewelry sold if not paid back;a cheap guitar|a pawnshop lends against valuables; a bank lends against a promise to pay|pawnshop 是当铺；bank 是银行|outlet=an outlet sells one company's goods, not lends money against them=outlet 是商店;giveaway=a giveaway is something free, not a shop that lends money=giveaway 是赠品|at the pawnshop · a pawnshop owner|*pawn* + *shop*, one word|*pawn* 加 *shop*，写成一个词
      outlet|last year's shoes at half price;painting for strong feelings;200 coffee shops|an outlet sells one firm's goods; a market sells many people's|outlet 是商店、专卖店；market 是市场|pawnshop/pawnshops=a pawnshop lends money against valuables, not a shop for one firm's goods=pawnshop 是当铺;disposal/disposals=disposal is getting rid of something, not a shop or a way to let out feelings=disposal 是处理|a factory outlet · an outlet for|*out* + *let*, one word|*out* 加 *let*，写成一个词
      disposal|old batteries;household rubbish;a hotel car at your service|disposal is getting rid of something; storage is keeping it|disposal 是处理；storage 是储存|giveaway=a giveaway is something handed out free, not rubbish removed=giveaway 是赠品;outlet=an outlet is a shop or a way out, not getting rid of things=outlet 是商店|waste disposal · at your disposal|*dispose* drops its e before *-al*|*dispose* 去 e 加 *-al*
      economical|small cars and fuel;a big bag of rice;few words|economical saves money; economic is about the economy|economical 是节约的；economic 是经济上的|complimentary=complimentary means free, not careful with money=complimentary 是免费的;overpriced=overpriced means too expensive, the opposite of saving money=overpriced 是定价过高的|economical with · more economical|*economic* + *-al*: e · kuh · NOM · ih · kul|*economic* 加 *-al*
      overpriced|ten dollars for tea;drinks at the stadium;a new phone|overpriced costs more than it is worth; expensive just costs a lot|overpriced 是定价过高的；expensive 是昂贵的|economical=economical means saving money, the opposite of costing too much=economical 是节约的;complimentary=complimentary means free, not too expensive=complimentary 是免费的|badly overpriced · an overpriced café|*over* + *priced*, one word|*over* 加 *priced*，写成一个词
    `,
  },
});

const looks = vocabularyTopic({
  id: "c1-words-buying-and-owning-2",
  title: t("Buying and owning, 2", "购买与拥有（二）"),
  summary: t(
    "Rich and poor looks, high and low prices: extravagance, showy, posh, classy, lavish, shabby, prohibitive, upmarket, secondhand and pricey.",
    "贵与贱的样子，高与低的价格：奢侈、炫耀的、高档的、有品位的、奢华的、破旧的、贵得买不起的、高端的、二手的和价格偏高的。",
  ),
  intro: t(
    "**Extravagance** is spending far more than is needed. Something **showy** is bright and made to be noticed. A **posh** place is smart and for rich people, a **classy** one is stylish and of high quality, and a **lavish** party is large and costly. A **shabby** coat is old and worn. A **prohibitive** price is too high to pay, an **upmarket** shop sells to richer customers, and a **pricey** one is rather expensive. A **secondhand** thing has been owned by someone else before.",
    "**extravagance**（奢侈）是花费远超所需。**showy**（炫耀的）东西鲜艳惹眼。**posh**（高档的）地方体面、面向富人，**classy**（有品位的）地方时尚高质，**lavish**（奢华的）宴会规模大、花费高。**shabby**（破旧的）外套又旧又破。**prohibitive**（贵得买不起的）价格高得付不起，**upmarket**（高端的）商店面向较富裕的顾客，**pricey**（价格偏高的）商店有点贵。**secondhand**（二手的）东西曾被别人拥有过。",
  ),
  prerequisites: ["c1-words-buying-and-owning-1"],
  words: [
    word(
      "extravagance extravagances",
      "spending much more money than is needed or sensible",
      "奢侈；铺张；浪费",
      "Buying a new car every year is pure {extravagance}.|disposal giveaway | The wedding was a display of {extravagance}, with a thousand guests and gold plates.|disposal giveaway | After years of {extravagance}, the family had no savings left.|disposal giveaway",
      "disposal giveaway",
    ),
    word(
      "showy",
      "bright and colorful, or made to attract attention",
      "炫耀的；艳丽的；惹眼的",
      "He drives a {showy} red sports car to impress people.|shabby prohibitive | The garden is full of {showy} flowers in bright colors.|shabby prohibitive | The singer's {showy} costume was covered in sparkles and feathers.|shabby prohibitive",
      "shabby prohibitive",
    ),
    word(
      "posh",
      "smart, expensive and used by rich people; sounding like someone from a rich family",
      "高档的；豪华的；上流社会的",
      "They had dinner at a {posh} hotel with silver spoons and white tablecloths.|shabby secondhand | He speaks with a {posh} accent, like someone from a rich family.|shabby secondhand | The {posh} part of town has big houses and quiet streets.|shabby secondhand",
      "shabby secondhand",
      "upmarket classy",
    ),
    word(
      "classy",
      "stylish and of high quality; behaving with grace",
      "有品位的；高雅的；有格调的",
      "She wore a {classy} black dress to the opening night.|shabby prohibitive | The restaurant is small but {classy}, with soft music and fine food.|shabby prohibitive | It was a {classy} move to thank the losing team.|shabby prohibitive",
      "shabby prohibitive",
      "posh",
    ),
    word(
      "lavish",
      "large, costly and generous",
      "奢华的；丰盛的；慷慨的",
      "The king held a {lavish} feast for a thousand guests.|secondhand prohibitive | They received {lavish} praise for their work.|secondhand prohibitive | The hotel has {lavish} rooms with marble floors.|secondhand prohibitive",
      "secondhand prohibitive",
    ),
    word(
      "shabby shabbier shabbiest",
      "old and in bad condition from long use; unfair or unkind",
      "破旧的；寒酸的；卑劣的",
      "He wore a {shabby} coat with holes in the elbows.|showy posh | The hotel looked {shabby}, with peeling paint and old carpets.|showy posh | It was {shabby} treatment to let him go without a word of thanks.|showy posh",
      "showy posh",
    ),
    word(
      "prohibitive",
      "so high that people cannot pay; stopping people from doing something",
      "贵得买不起的；禁止性的",
      "The cost of the medicine is {prohibitive} for poor families.|showy posh | Rents in the city center have become {prohibitive}.|showy posh | {Prohibitive} prices keep most people away from the island.|Showy Posh",
      "showy posh",
    ),
    word(
      "upmarket",
      "expensive and made for richer customers",
      "高端的；高档的",
      "The {upmarket} shop sells handbags that cost thousands.|shabby prohibitive | The neighborhood has become {upmarket}, with expensive cafés and galleries.|shabby prohibitive | The company moved {upmarket}, selling fewer but finer watches.|shabby prohibitive",
      "shabby prohibitive",
      "posh pricey",
    ),
    word(
      "secondhand",
      "already owned or used by someone else; heard from someone else, not directly",
      "二手的；间接的",
      "He bought a {secondhand} bike for half the price of a new one.|showy lavish | The shop sells {secondhand} books and old records.|showy lavish | I heard the news {secondhand}, from a friend of a friend.|showy lavish",
      "showy lavish",
    ),
    word(
      "pricey pricier priciest",
      "rather expensive",
      "价格偏高的；有点贵的",
      "The restaurant is a bit {pricey}, so we only go there on birthdays.|shabby showy | Fresh fruit gets {pricey} in winter, when it comes from far away.|shabby showy | The tickets were {pricier} than we expected, so we bought only two.|shabbier showier",
      "shabby showy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *prohibitive* price stops you buying; a *pricey* thing is rather dear; an *upmarket* shop is for richer people; a *secondhand* thing was someone else's; a *shabby* thing is worn out.",
        "*prohibitive* 的价格让你买不起；*pricey* 的东西有点贵；*upmarket* 商店面向富人；*secondhand* 的东西属于别人过；*shabby* 的东西已经破旧。",
      ),
      meaning: t(
        "*Extravagance* is spending too much; *showy* is made to be noticed; *posh* is smart and rich; *classy* is stylish; *lavish* is large and costly.",
        "*extravagance* 是花钱太多；*showy* 是为了惹眼；*posh* 是体面富贵的；*classy* 是有品位的；*lavish* 是大而昂贵的。",
      ),
      spell: t(
        "*Pricey* becomes *pricier*; *shabby* becomes *shabbier*; *extravagance* ends *-ance*; *secondhand* and *upmarket* are each one word in American English.",
        "*pricey* 变为 *pricier*；*shabby* 变为 *shabbier*；*extravagance* 以 *-ance* 结尾；美式英语中 *secondhand* 和 *upmarket* 都写成一个词。",
      ),
    },
    notes: `
      extravagance|a new car every year;a thousand guests and gold plates;no savings left|extravagance is spending too much; generosity is giving freely to others|extravagance 是奢侈；generosity 是慷慨|disposal=disposal is getting rid of something, not spending too much=disposal 是处理;giveaway=a giveaway is something free, not wasteful spending=giveaway 是赠品|pure extravagance · a moment of extravagance|*extravagant* drops its t before *-ce*|*extravagant* 去 t 加 *-ce*
      showy|a red car to impress;bright flowers;sparkles and feathers|showy is made to be noticed; bright is just full of light or color|showy 是炫耀的；bright 是明亮的|shabby=shabby means old and worn, not bright and eye-catching=shabby 是破旧的;prohibitive=prohibitive means too expensive to pay, not colorful=prohibitive 是贵得买不起的|a showy car · showy flowers|*show* + *-y*|*show* 加 *-y*
      posh|silver spoons;an accent of a rich family;big houses and quiet streets|posh is smart and rich; rich is simply having money|posh 是高档的；rich 是富有的|shabby=shabby means old and worn, the opposite of smart and rich=shabby 是破旧的;secondhand=secondhand means owned before, not smart and expensive=secondhand 是二手的|a posh hotel · a posh accent|*posh* is informal; it rhymes with *wash*|*posh* 是非正式用语，与 *wash* 押韵
      classy|a black dress;soft music and fine food;thanking the losing team|classy is stylish and graceful; fancy is decorated and showy|classy 是有品位的；fancy 是花哨的|shabby=shabby means worn and poor, not stylish=shabby 是破旧的;prohibitive=prohibitive means too expensive, not stylish=prohibitive 是贵得买不起的|a classy restaurant · a classy move|*class* + *-y*|*class* 加 *-y*
      lavish|a feast for a thousand;much praise;marble floors|lavish is large and costly; generous is giving freely|lavish 是奢华的；generous 是慷慨的|secondhand=secondhand means owned before, not large and costly=secondhand 是二手的;prohibitive=prohibitive means too expensive to pay, not rich and generous=prohibitive 是贵得买不起的|a lavish party · lavish praise|*lavish* ends *-ish*|*lavish* 以 *-ish* 结尾
      shabby|holes in the elbows;peeling paint;no word of thanks|shabby is worn from use; dirty is just not clean|shabby 是破旧的；dirty 是脏的|showy=showy means bright and eye-catching, not old and worn=showy 是炫耀的;posh=posh means smart and rich, the opposite of worn out=posh 是高档的|a shabby coat · shabby treatment|*shabby* doubles its b; y changes to i in *shabbier*|*shabby* 双写 b；*shabbier* 中 y 变 i
      prohibitive|medicine for poor families;city-center rents;an island few can visit|prohibitive prices stop people buying; high prices just cost a lot|prohibitive 是贵得买不起的；high 是高的|showy=showy means made to be noticed, not too expensive=showy 是炫耀的;posh=posh means smart and rich, not priced out of reach=posh 是高档的|prohibitive cost · prohibitively expensive|*prohibit* + *-ive*|*prohibit* 加 *-ive*
      upmarket|handbags that cost thousands;expensive cafés and galleries;finer watches|upmarket aims at richer buyers; downmarket aims at cheaper ones|upmarket 是高端的；downmarket 是低端的|shabby=shabby means worn out, not aimed at rich customers=shabby 是破旧的;prohibitive=prohibitive means too expensive to pay, not just aimed at the rich=prohibitive 是贵得买不起的|an upmarket shop · move upmarket|*up* + *market*, one word|*up* 加 *market*，写成一个词
      secondhand|half the price of a new bike;old books and records;news from a friend of a friend|secondhand was owned before; new has never been owned|secondhand 是二手的；new 是新的|showy=showy means made to be noticed, not owned before=showy 是炫耀的;lavish=lavish means large and costly, not used before=lavish 是奢华的|a secondhand car · hear secondhand|American *secondhand*, British often *second-hand*|美式 *secondhand*，英式常写 *second-hand*
      pricey|only on birthdays;fruit in winter;only two tickets|pricey is rather expensive; priceless is worth more than any price|pricey 是价格偏高的；priceless 是无价的|shabby/shabbier=shabby means old and worn, not rather expensive=shabby 是破旧的;showy/showier=showy means bright and eye-catching, not costly=showy 是炫耀的|a bit pricey · rather pricey|*pricey* keeps its e but becomes *pricier*|*pricey* 保留 e，比较级是 *pricier*
    `,
  },
});

/** topics are the word topics of buying and owning. */
export const topics: readonly TopicDef[] = [owning, looks].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [owning, looks].map((v) => v.batch);
