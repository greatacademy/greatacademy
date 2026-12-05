// C2 words of making a living: trades, owners and those who work for a wage, and the phrasal verbs and nouns of getting
// by (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const tradesAndWork = vocabularyTopic({
  id: "c2-words-making-a-living-1",
  title: t("Making a living, 1", "谋生（一）"),
  summary: t(
    "Trades and those who work: mercantile, proprietary, a breadwinner, a hotelier, an impresario, a workman, a ranger, menial, subsist and a pallet.",
    "行业与劳动者：商业的、专有的、养家者、旅馆老板、经理人、工人、护林员、卑微的、勉强维持生活和货盘。",
  ),
  intro: t(
    "**Mercantile** means to do with trade and merchants, and a **proprietary** product belongs to one company, which alone may make it. The **breadwinner** earns the money a family lives on. A **hotelier** runs a hotel, and an **impresario** puts on shows and concerts. A **workman** does building or repair work with his hands, and a **ranger** looks after a forest or park. **Menial** work is dull and needs little skill. To **subsist** is to stay alive with just enough food or money. A **pallet** is a flat wooden frame on which goods are stacked and moved.",
    "**mercantile**（商业的）指与贸易和商人有关的；**proprietary**（专有的）产品属于某一家公司，只有它可以生产。**breadwinner**（养家者）挣钱维持全家生活。**hotelier**（旅馆老板）经营旅馆；**impresario**（经理人、演出主办人）筹办演出和音乐会。**workman**（工人）用双手做建筑或修理工作；**ranger**（护林员）看护森林或公园。**menial**（卑微的）工作单调、不需要什么技能。**subsist**（勉强维持生活）是靠刚好够用的食物或钱活下去。**pallet**（货盘）是堆放和搬运货物用的扁平木架。",
  ),
  prerequisites: ["c1-words-work-and-jobs-2"],
  words: [
    word(
      "mercantile",
      "to do with trade and merchants",
      "商业的；贸易的",
      "Venice grew rich as a {mercantile} city, trading with the East.|menial idle | The port had a long {mercantile} history of ships and markets.|menial idle | {Mercantile} families built grand houses along the canal.|Menial Idle",
      "menial proprietary",
    ),
    word(
      "proprietary",
      "owned by one company, which alone has the right to make or sell it",
      "专有的；专利的",
      "The printer only works with the maker's {proprietary} ink.|menial mercantile | The recipe for the drink is {proprietary} and kept secret.|menial subsistence | The company sued anyone who copied its {proprietary} software.|menial idle",
      "menial mercantile",
    ),
    word(
      "breadwinner breadwinners",
      "the person in a family who earns the money it lives on",
      "养家糊口的人",
      "After her father fell ill, she became the family {breadwinner}.|pallet ranger | In many homes both parents are {breadwinners}.|pallets rangers | As the only {breadwinner}, he worked two jobs.|pallet hotelier",
      "pallet hotelier",
    ),
    word(
      "hotelier hoteliers",
      "a person who owns or runs a hotel",
      "旅馆老板；旅馆经营者",
      "The {hotelier} greeted each guest by name.|pallet ranger | A local {hotelier} turned the old castle into a place to stay.|pallet workman | {Hoteliers} hope for a busy summer season.|Pallets Workmen",
      "pallet ranger",
    ),
    word(
      "impresario impresarios",
      "a person who organizes and pays for concerts, plays or other shows",
      "（演出的）经理人；主办人",
      "The {impresario} brought the famous ballet to our city.|pallet breadwinner | As an {impresario}, she found new singers and put them on stage.|idler outlet | A wealthy {impresario} paid for the opera house.|pallet workman",
      "pallet breadwinner",
    ),
    word(
      "workman workmen",
      "a man who does building, repair or other work with his hands",
      "工人；工匠",
      "{Workmen} were fixing the roof when it began to rain.|Pallets Impresarios | A {workman} came to mend the broken pipe.|pallet hotelier | The {workmen} left their tools in the hall.|pallets impresarios",
      "pallet impresario",
    ),
    word(
      "ranger rangers",
      "a person whose job is to look after a forest, park or area of land",
      "护林员；园林管理员",
      "A park {ranger} warned us not to feed the bears.|pallet impresario | The {rangers} put out the fire before it spread.|pallets hoteliers | She works as a forest {ranger} in the mountains.|pallet hotelier",
      "pallet impresario",
    ),
    word(
      "menial",
      "of work, dull, needing little skill, and often thought of as lowly",
      "卑微的；不需技能的",
      "He started with {menial} jobs like washing dishes.|mercantile proprietary | No job is too {menial} for her if it helps the team.|mercantile proprietary | Robots now do many {menial} tasks in factories.|mercantile proprietary",
      "mercantile proprietary",
    ),
    word(
      "subsist subsists subsisted subsisting subsistence",
      "to stay alive with only just enough food or money",
      "勉强维持生活；生存",
      "The sailors {subsisted} on fish and rainwater for a month.|palleted ranged | Many families {subsist} on what they grow in their gardens.|pallet range | Farmers grew only enough to eat, a life of {subsistence}.|proprietary breadwinner",
      "pallet range",
    ),
    word(
      "pallet pallets",
      "a flat wooden frame on which goods are stacked so they can be moved by machine",
      "货盘；托盘",
      "A forklift lifted the {pallet} of boxes onto the truck.|ranger hotelier | The warehouse was full of {pallets} piled with rice.|rangers hoteliers | They built a garden bench from old wooden {pallets}.|rangers workmen",
      "ranger hotelier",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *hotelier* runs a hotel; an *impresario* puts on shows; a park *ranger* protects the bears; *workmen* fix the roof; a forklift lifts a *pallet*; people *subsist on* little.",
        "*hotelier* 经营旅馆；*impresario* 筹办演出；公园 *ranger* 保护熊；*workmen* 修屋顶；叉车搬 *pallet*；人们 *subsist on* 很少的东西。",
      ),
      meaning: t(
        "*Mercantile* is of trade; *proprietary* is owned by one firm; the *breadwinner* earns a family's money; *menial* work is dull and lowly.",
        "*mercantile* 是商业的；*proprietary* 是专有的；*breadwinner* 是养家者；*menial* 工作单调卑微。",
      ),
      spell: t(
        "*Workman* becomes *workmen*; *pallet* has a double l, unlike *palate* in the mouth; *proprietary* ends *-ary*.",
        "*workman* 复数为 *workmen*；*pallet* 有两个 l，不同于口腔的 *palate*；*proprietary* 以 *-ary* 结尾。",
      ),
    },
    notes: `
      mercantile|Venice and the East;a port's history;houses on a canal|mercantile is of trade and merchants; commercial is of business in general|mercantile 是商业贸易的；commercial 是商业的|menial/Menial=menial means lowly work, not of trade=menial 是卑微的;idle/Idle=idle means not working, not of trade=idle 是闲置的;proprietary=proprietary means owned by one firm, not of merchants=proprietary 是专有的|a mercantile city · mercantile trade|*merc-* as in *merchant*|与 *merchant* 同源
      proprietary|a printer's ink;a secret drink recipe;copied software|proprietary is owned by one firm; private is not open to the public|proprietary 是专有的；private 是私人的|menial=menial means lowly work, not owned=menial 是卑微的;mercantile=mercantile means of trade, not owned by one firm=mercantile 是商业的;subsistence=subsistence is just staying alive, not ownership=subsistence 是生存;idle=idle means not working, not owned=idle 是闲置的|proprietary software · proprietary rights|*propriet-* as in *proprietor*, the owner|与 *proprietor*（业主）同源
      breadwinner|a father fell ill;both parents;two jobs|a breadwinner earns a family's money; a dependant lives on it|breadwinner 是养家者；dependant 是受养者|pallet/pallets=a pallet is a wooden frame, not a person=pallet 是货盘;ranger/rangers=a ranger looks after a park, not a family's money=ranger 是护林员;hotelier=a hotelier runs a hotel, not a family=hotelier 是旅馆老板|the family breadwinner · the main breadwinner|*bread* + *winner*, one word|*bread* 加 *winner*，写成一个词
      hotelier|guests by name;an old castle;a busy summer|a hotelier owns a hotel; a receptionist works at its desk|hotelier 是旅馆老板；receptionist 是前台|pallet/Pallets=a pallet is a wooden frame, it greets no one=pallet 是货盘;ranger=a ranger looks after land, not guests=ranger 是护林员;workman/Workmen=a workman mends things, he does not run a hotel=workman 是工人|a local hotelier · hoteliers and restaurants|*hotel* + *-ier*|*hotel* 加 *-ier*
      impresario|a famous ballet;new singers;an opera house|an impresario organizes shows; a performer is in them|impresario 是演出经理人；performer 是演员|pallet=a pallet is a wooden frame, it brings no ballet=pallet 是货盘;breadwinner=a breadwinner earns for a family, not for shows=breadwinner 是养家者;idler=an idler does nothing, the opposite of finding singers=idler 是游手好闲的人;outlet=an outlet is a shop or way out, not a person=outlet 是出口;workman=a workman mends things, he does not pay for opera=workman 是工人|a theater impresario · a music impresario|Italian, ends *-ario*|意大利语，以 *-ario* 结尾
      workman|a roof in the rain;a broken pipe;tools in the hall|a workman works with his hands; a worker is anyone with a job|workman 是工人、工匠；worker 是劳动者|pallet/pallets/Pallets=a pallet is a wooden frame, it fixes nothing=pallet 是货盘;impresario/impresarios/Impresarios=an impresario puts on shows, not repairs=impresario 是演出经理人;hotelier=a hotelier runs a hotel, not a pipe=hotelier 是旅馆老板|a skilled workman · workmen on the roof|plural *workmen*|复数 *workmen*
      ranger|bears in a park;a fire;forests in the mountains|a ranger looks after land; a guard watches a building|ranger 是护林员；guard 是保安|pallet/pallets=a pallet is a wooden frame, it warns no one=pallet 是货盘;impresario=an impresario puts on shows, not looks after parks=impresario 是演出经理人;hoteliers/hotelier=a hotelier runs a hotel, not a forest=hotelier 是旅馆老板|a park ranger · a forest ranger|*range* + *-r*|*range* 加 *-r*
      menial|washing dishes;a job for the team;robots in factories|menial is dull and lowly; manual is done by hand|menial 是卑微的；manual 是体力的|mercantile=mercantile means of trade, not dull and lowly=mercantile 是商业的;proprietary=proprietary means owned by one firm, not lowly=proprietary 是专有的|menial work · menial tasks|*menial*, not *manual*|不要与 *manual* 混淆
      subsist|sailors on fish;families and gardens;growing only enough to eat|to subsist is to just stay alive; to thrive is to do very well|subsist 是勉强生存；thrive 是兴旺|palleted/pallet=a pallet is a wooden frame, not a way of staying alive=pallet 是货盘;ranged/range=to range is to vary or wander, not to live on little=range 是变化;proprietary=proprietary means owned by one firm, not a way of life=proprietary 是专有的;breadwinner=a breadwinner is a person, not a way of life=breadwinner 是养家者|subsist on rice · subsistence farming|*sub-* + *sist*, as in *exist*|与 *exist* 同形
      pallet|a forklift;rice in a warehouse;a garden bench|a pallet is a frame for goods; a palette holds a painter's colors|pallet 是货盘；palette 是调色板|ranger/rangers=a ranger is a person, a forklift does not lift him=ranger 是护林员;hotelier/hoteliers=a hotelier is a person, not a frame for rice=hotelier 是旅馆老板;workmen=workmen are people, not a frame for a bench=workman 是工人|a pallet of boxes · wooden pallets|double l: *pal-let*|两个 l
    `,
  },
});

const gettingBy = vocabularyTopic({
  id: "c2-words-making-a-living-2",
  title: t("Making a living, 2", "谋生（二）"),
  summary: t(
    "Getting by: eke out, dole out, idle, bulk up, turn to, a trifle, a bout, a hitch, a liner and a pursuit.",
    "勉强度日：勉强维持、分发、闲着的、增大、求助于、小事、一阵、故障、邮轮和追求。",
  ),
  intro: t(
    "This topic gathers phrasal verbs and short nouns of getting by, of making little go far and filling one's time. To **eke out** a living is to make one with great effort, and to **dole out** is to hand out in small amounts. **Idle** machines or people are not working. To **bulk up** is to grow bigger, and to **turn to** someone is to go to them for help. A **trifle** is something small and unimportant, and a **bout** is a short spell of illness or activity. A **hitch** is a small problem that holds things up. A **liner** is a large passenger ship, and a **pursuit** is an activity you spend time on, or the act of chasing.",
    "本主题收集勉强度日方面的短语动词和简短名词，讲的是让很少的东西尽量够用、打发时间。**eke out**（勉强维持）生计是费尽力气才挣到；**dole out**（分发）是一点点地发给。**idle**（闲置的）机器或人没在工作。**bulk up**（增大、增肌）是变大；**turn to**（求助于）某人是去找他帮忙。**trifle**（小事）是微不足道的东西；**bout**（一阵）是一段短时间的病痛或活动。**hitch**（故障、障碍）是耽误事情的小问题。**liner**（邮轮）是大型客轮；**pursuit**（追求、消遣、追赶）是你花时间做的活动，或追逐的行为。",
  ),
  prerequisites: ["c2-words-making-a-living-1"],
  words: [
    word(
      "eke~out ekes~out eked~out eking~out",
      "to make a small supply last, or to earn a living with great difficulty",
      "勉强维持；节约使用",
      "The family {eked out} a living by selling vegetables at the market.|bulked~up turned~to | They {eked out} the last of the rice until the boat came.|turned~to bulked~up | Artists often {eke out} their income by teaching.|turn~to idle",
      "bulk~up turn~to",
    ),
    word(
      "dole~out doles~out doled~out doling~out",
      "to hand out something in small amounts, often unwillingly",
      "分发；少量发放",
      "Grandma {doled out} sweets, one each after dinner.|turned~to bulked~up | The teacher {doled out} jobs for the class trip.|turned~to bulked~up | The boss {doles out} praise only rarely.|turns~to bulks~up",
      "turn~to bulk~up",
    ),
    word(
      "idle idles idled idling idly",
      "not working or being used; lazy",
      "闲置的；无所事事的",
      "The factory stood {idle} for months after the fire.|menial mercantile | Don't sit {idle} while the others clean up.|menial proprietary | Machines that are left {idle} cost money but make nothing.|menial mercantile",
      "menial mercantile",
    ),
    word(
      "bulk~up bulks~up bulked~up bulking~up",
      "to become or make something bigger, especially by building muscle",
      "增大；增肌",
      "He lifted weights all summer to {bulk up}.|dole~out eke~out | Add some beans to {bulk up} the soup.|dole~out turn~to | The writer {bulked up} the report with long tables.|doled~out turned~to",
      "dole~out eke~out",
    ),
    word(
      "turn~to turns~to turned~to turning~to",
      "to go to someone or something for help or comfort",
      "求助于；转向",
      "When she was sad, she always {turned to} her grandmother.|bulked~up doled~out | Many people {turn to} music to calm down.|bulk~up dole~out | With nowhere else to go, he {turned to} the church for help.|bulked~up eked~out",
      "bulk~up dole~out",
    ),
    word(
      "trifle trifles trifling",
      "something small and of little value or importance",
      "小事；琐事；少量",
      "Don't argue over such a {trifle}.|liner pursuit | The price was a {trifling} sum for such a fine coat.|idle menial | She buys {trifles} for her friends on her travels.|liners bouts",
      "liner hitch",
    ),
    word(
      "bout bouts",
      "a short period of illness or of an activity; a boxing match",
      "一阵；一场",
      "A bad {bout} of flu kept him in bed for a week.|liner hitch | After a {bout} of hard work, they rested on the grass.|liner hitch | The two boxers met for a ten-round {bout}.|liner hitch",
      "liner hitch",
    ),
    word(
      "hitch hitches hitched",
      "a small problem that causes a delay",
      "故障；小障碍",
      "The show went off without a {hitch}.|liner bout | A technical {hitch} stopped the train for an hour.|liner trifle | There's just one {hitch}: we have no key.|liner bout",
      "liner bout",
    ),
    word(
      "liner liners",
      "a large ship that carries passengers on long journeys",
      "（大型）客轮；邮轮",
      "My grandparents crossed the ocean on a great {liner}.|hitch bout | The {liner} had six decks, a pool and a theater.|hitch trifle | Ocean {liners} once took a week to reach New York.|hitches bouts",
      "hitch bout",
    ),
    word(
      "pursuit pursuits",
      "an activity you spend time on; the act of chasing or trying to get something",
      "消遣；追求；追赶",
      "Reading and hiking are her favorite {pursuits}.|hitches liners | The police car raced off in {pursuit} of the thief.|hitch liner | They moved to the city in {pursuit} of work.|hitch liner",
      "hitch liner",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *eke out* a living; you *dole out* sweets; machines stand *idle*; you *bulk up* with weights; you *turn to* a friend; a show goes off *without a hitch*.",
        "*eke out* 生计；*dole out* 糖果；机器 *idle*；举重来 *bulk up*；*turn to* 朋友；演出 *without a hitch*。",
      ),
      meaning: t(
        "A *trifle* is small and unimportant; a *bout* is a short spell; a *liner* is a passenger ship; a *pursuit* is a pastime or a chase.",
        "*trifle* 是小事；*bout* 是一阵；*liner* 是邮轮；*pursuit* 是消遣或追赶。",
      ),
      spell: t(
        "*Eke* becomes *eked* and *eking*; *idle* is not *idol*; *pursuit* has *ui*.",
        "*eke* 变为 *eked*、*eking*；*idle* 不是 *idol*（偶像）；*pursuit* 中是 *ui*。",
      ),
    },
    notes: `
      eke out|vegetables at the market;the last of the rice;teaching on the side|to eke out is to make little last; to save is to keep for later|eke out 是勉强维持；save 是节省|bulked up/bulk up=to bulk up is to grow bigger, not to make little last=bulk up 是增大;turned to/turn to=to turn to is to go for help, not to make little last=turn to 是求助于;idle=idle means not working, not stretching money=idle 是闲置的|eke out a living · eke out supplies|*eke*, *eked*, *eking*|*eke*、*eked*、*eking*
      dole out|sweets after dinner;jobs for a trip;praise from a boss|to dole out is to hand out a little at a time; to distribute is to share out in general|dole out 是少量分发；distribute 是分配|turned to/turns to=to turn to is to go for help, not to hand out=turn to 是求助于;bulked up/bulks up=to bulk up is to grow bigger, not to hand out=bulk up 是增大|dole out money · dole out advice|*dole* ends with e: *doled*|以 e 结尾
      idle|a factory after a fire;others cleaning up;machines that make nothing|idle is not working; lazy means not wanting to work|idle 是闲置的；lazy 是懒惰的|menial=menial means lowly work, not still=menial 是卑微的;mercantile=mercantile means of trade, not still=mercantile 是商业的;proprietary=proprietary means owned by one firm, not doing nothing=proprietary 是专有的|stand idle · sit idle|*idle* is not *idol*|*idle* 不是 *idol*
      bulk up|weights all summer;beans in soup;long tables in a report|to bulk up is to make bigger; to fill up is to make full|bulk up 是增大；fill up 是填满|dole out/doled out=to dole out is to hand out, not to grow=dole out 是分发;eke out=to eke out is to make little last, not to make bigger=eke out 是勉强维持;turn to/turned to=to turn to is to seek help, not to grow=turn to 是求助于|bulk up muscle · bulk up a meal|*bulk* + *up*|*bulk* 加 *up*
      turn to|a grandmother;music to calm down;the church for help|to turn to is to seek help from; to turn into is to become|turn to 是求助于；turn into 是变成|bulked up/bulk up=to bulk up is to grow bigger, not to seek help=bulk up 是增大;doled out/dole out=to dole out is to hand out, not to seek help=dole out 是分发;eked out=to eke out is to make little last, not to seek help=eke out 是勉强维持|turn to a friend · turn to music|*turn to*, not *turn into*|不要与 *turn into* 混淆
      trifle|arguing;a fine coat;gifts from travels|a trifle is small and unimportant; a detail is one small part|trifle 是小事；detail 是细节|liner/liners=a liner is a ship, not a small thing=liner 是邮轮;pursuit=a pursuit is a pastime or a chase, not a small thing=pursuit 是消遣;idle=idle means not working, not small=idle 是闲置的;menial=menial means lowly work, not a sum=menial 是卑微的;bouts=a bout is a spell of illness or a match, not a gift=bout 是一阵;hitch=a hitch is a small problem, not something you buy=hitch 是小障碍|a mere trifle · a trifling sum|*trifle* ends *-fle*|以 *-fle* 结尾
      bout|flu for a week;hard work then rest;two boxers|a bout is a short spell or a match; a round is one part of a match|bout 是一阵、一场；round 是一回合|liner=a liner is a ship, not a spell of illness=liner 是邮轮;hitch=a hitch is a small problem, not a spell of work=hitch 是小障碍|a bout of flu · a boxing bout|*bout* rhymes with *out*|与 *out* 押韵
      hitch|a show;a stopped train;no key|a hitch is a small delay; a disaster is a great one|hitch 是小障碍；disaster 是灾难|liner=a liner is a ship, not a problem=liner 是邮轮;bout=a bout is a spell, not a problem=bout 是一阵;trifle=a trifle is a small thing, it does not stop a train=trifle 是小事|without a hitch · a technical hitch|*hitch* ends *-tch*|以 *-tch* 结尾
      liner|crossing the ocean;six decks and a pool;a week to New York|a liner carries passengers far; a ferry makes short trips|liner 是远洋客轮；ferry 是渡轮|hitch/hitches=a hitch is a problem, not a ship=hitch 是小障碍;bout/bouts=a bout is a spell, not a ship=bout 是一阵;trifle=a trifle is a small thing, it has no decks=trifle 是小事|an ocean liner · a cruise liner|*line* + *-r*|*line* 加 *-r*
      pursuit|reading and hiking;a thief;work in the city|a pursuit is a pastime or a chase; a hobby is only a pastime|pursuit 是消遣、追赶；hobby 是爱好|hitches/hitch=a hitch is a problem, not a pastime or chase=hitch 是小障碍;liners/liner=a liner is a ship, not a pastime or chase=liner 是邮轮|in pursuit of · outdoor pursuits|*ui* in *pursuit*|中间是 *ui*
    `,
  },
});

/** topics are the word topics of making a living. */
export const topics: readonly TopicDef[] = [tradesAndWork, gettingBy].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [tradesAndWork, gettingBy].map((v) => v.batch);
