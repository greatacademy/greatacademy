// Exam words of people: who uses, reads, buys and makes things, and the people of history and stories, which the test
// subjects use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service
// List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const doers = vocabularyTopic({
  id: "exam-words-people-1",
  title: t("Exam Words: People, 1", "考试词汇：人（一）"),
  summary: t(
    "People who do things: user, reader, listener, buyer, dealer, maker, publisher, holder, supporter and adviser.",
    "做事的人：用户、读者、听众、买主、经销商、制造者、出版商、持有者、支持者和顾问。",
  ),
  intro: t(
    "Many nouns for people end in *-er*. A **user** uses something, a **reader** reads, and a **listener** listens. A **buyer** buys, and a **dealer** buys and sells. A **maker** makes things, and a **publisher** prints and sells books. A **holder** has something, such as a ticket. A **supporter** supports a team or an idea, and an **adviser** gives advice.",
    "许多表示人的名词以 *-er* 结尾。**user**（用户）使用东西，**reader**（读者）阅读，**listener**（听众）倾听。**buyer**（买主）购买，**dealer**（经销商）买进卖出。**maker**（制造者）制造东西，**publisher**（出版商）印刷并出售图书。**holder**（持有者）持有某物，比如票。**supporter**（支持者）支持一支球队或一个想法，**adviser**（顾问）提供建议。",
  ),
  prerequisites: ["b2-words-jobs-and-roles", "b2-words-groups-and-members"],
  words: [
    word(
      "user users",
      "a person who uses something, such as a product, a service or a website",
      "用户；使用者",
      "The app has over a million {users}.|publishers dealers | Road {users}, such as drivers and cyclists, must follow the rules.|publishers listeners | Each {user} needs a password to log in.|dealer publisher",
      "publisher dealer",
    ),
    word(
      "reader readers",
      "a person who reads, often one who reads a lot or reads a certain paper",
      "读者",
      "She is a keen {reader} and finishes a book every week.|listener dealer | The newspaper has two million {readers}.|makers advisers | The writer wants the {reader} to feel the hero's fear.|dealer holder",
      "listener dealer",
    ),
    word(
      "listener listeners",
      "a person who listens, often to the radio or to a speaker",
      "听众；倾听者",
      "The radio show has thousands of {listeners}.|buyers makers | A good friend is a good {listener}.|dealer publisher | The speaker kept her {listeners} interested for an hour.|publishers dealers",
      "buyer maker",
    ),
    word(
      "buyer buyers",
      "a person who buys something",
      "买主；买方",
      "The house was sold to a {buyer} from another city.|listener reader | {Buyers} should check the price before they pay.|listeners publishers | The shop gives first-time {buyers} a small gift.|listeners advisers",
      "listener reader",
    ),
    word(
      "dealer dealers",
      "a person who buys and sells one kind of thing, such as cars or art",
      "经销商；商人",
      "My uncle is a car {dealer}; he sells new and used cars.|listener reader | The painting was sold by an art {dealer} in Paris.|listener user | {Dealers} buy old furniture and sell it at higher prices.|listeners readers",
      "listener reader",
    ),
    word(
      "maker makers",
      "a person or company that makes something",
      "制造者；制造商",
      "Japan has some famous car {makers}.|listeners readers | The {maker} of this chair used only wood and glue.|listener reader | The cheese {makers} of the village sell at the market.|listeners supporters",
      "listener reader",
    ),
    word(
      "publisher publishers",
      "a person or company that prepares and sells books, magazines or newspapers",
      "出版商；出版社",
      "The writer sent her first book to five {publishers}.|listeners holders | The {publisher} will print 10,000 copies of the book.|listener user | Most {publishers} now sell e-books as well as paper books.|listeners supporters",
      "listener holder",
    ),
    word(
      "holder holders",
      "a person who owns or has something, such as a ticket or a record; a thing that holds something",
      "持有者；架子",
      "Ticket {holders} can enter the stadium from 6 p.m.|listeners publishers | She is the world record {holder} in the 100 metres.|listener reader | Put your pens in the pencil {holder} on the desk.|supporter listener",
      "listener publisher",
    ),
    word(
      "supporter supporters",
      "a person who supports a team, a person or an idea",
      "支持者；拥护者",
      "Thousands of {supporters} cheered for the team.|publishers dealers | She is a strong {supporter} of free school meals.|dealer listener | The plan has many {supporters} in the town.|publishers listeners",
      "publisher dealer",
    ),
    word(
      "adviser advisers",
      "a person whose job is to give advice",
      "顾问",
      "The president listened to his {advisers} before deciding.|readers buyers | A careers {adviser} helped me choose a university.|buyer holder | She works as a financial {adviser} at a bank.|listener reader",
      "reader buyer",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Read the pair: road *users*, a keen *reader*, a good *listener*, a car *dealer*, ticket *holders*, a careers *adviser*.",
        "看搭配：road *users*、a keen *reader*、a good *listener*、a car *dealer*、ticket *holders*、a careers *adviser*。",
      ),
      meaning: t(
        "A *buyer* only buys, but a *dealer* buys and sells; a *maker* makes things, but a *publisher* makes and sells books.",
        "*buyer* 只买，*dealer* 既买又卖；*maker* 制造东西，*publisher* 出版并出售图书。",
      ),
      spell: t(
        "Add *-er* to the verb: *use* only adds r; *adviser* ends in *-er*, though *advisor* is also seen; *listener* keeps the silent t.",
        "在动词后加 *-er*：*use* 只加 r；*adviser* 以 *-er* 结尾，也可写作 *advisor*；*listener* 中的 t 不发音。",
      ),
    },
    notes: `
      user|an app;drivers and cyclists;a password|a user uses something; a maker makes it|user 是用户；maker 是制造者|publisher/publishers=publishers print books, and an app has people who use it=publisher 是出版商;dealer/dealers=dealers buy and sell, not use an app or log in=dealer 是经销商;listeners=drivers and cyclists aren't listeners of the road=listener 是听众|road users · each user|*user* is *use* plus r|*user* 是 *use* 加 r
      reader|a book every week;a newspaper;a hero's fear|a reader reads; a writer writes|reader 是读者；writer 是作者|listener=a listener listens, not finishes books=listener 是听众;dealer=a dealer buys and sells, and *a keen dealer finishes a book* doesn't fit=dealer 是经销商;makers=a newspaper doesn't have two million makers=maker 是制造者;advisers=a newspaper's millions are not advisers=adviser 是顾问;holder=*the writer wants the holder to feel* isn't who a story is for=holder 是持有者|a keen reader · our readers|*reader* is *read* plus *-er*|*reader* 是 *read* 加 *-er*
      listener|a radio show;a good friend;a speaker|a listener listens; a speaker talks|listener 是听众；speaker 是演讲者|buyers/buyer=a radio show doesn't have buyers but people who hear it=buyer 是买主;makers/maker=a show has people who make it, but thousands hear it=maker 是制造者;dealer/dealers=a dealer buys and sells, not what makes a good friend=dealer 是经销商;publisher/publishers=a speaker doesn't keep publishers interested=publisher 是出版商|a good listener · radio listeners|*listener* keeps the silent t of *listen*|*listener* 保留不发音的 t
      buyer|a house;checking the price;a gift for new customers|a buyer buys; a seller sells|buyer 是买主；seller 是卖主|listener/listeners=a house isn't sold to a listener=listener 是听众;reader=a house is sold to someone who buys it, not a reader=reader 是读者;publishers=publishers sell books, not check the price before paying=publisher 是出版商;advisers=*first-time advisers* don't get a gift for buying=adviser 是顾问|a buyer from · first-time buyers|*buyer* is *buy* plus *-er*, keeping the y|*buyer* 保留 y：*buy* 加 *-er*
      dealer|cars;a painting in Paris;old furniture|a dealer buys and sells for money; a collector buys to keep|dealer 是经销商；collector 是收藏家|listener/listeners=*a car listener* isn't English=listener 是听众;reader/readers=readers read, not buy and sell furniture=reader 是读者;user=*an art user* is not said in English=user 是用户|a car dealer · an art dealer|*dealer* is *deal* plus *-er*|*dealer* 是 *deal* 加 *-er*
      maker|car companies;a chair;cheese in a village|a maker makes something; a user uses it|maker 是制造者；user 是用户|listeners/listener=listeners listen, they don't make cars or chairs=listener 是听众;readers/reader=*the reader of this chair* isn't English=reader 是读者;supporters=*the cheese supporters sell at the market* isn't who makes cheese=supporter 是支持者|car makers · the maker of|*maker* drops the e of *make*|*maker* 去掉 *make* 的 e
      publisher|a first book;copies of a book;e-books|a publisher prepares and sells books; an author writes them|publisher 是出版商；author 是作者|listeners/listener=a writer sends a book to publishers, not listeners=listener 是听众;holders=*sent her book to five holders* isn't English=holder 是持有者;user=a user doesn't print copies=user 是用户;supporters=supporters cheer for a team, they don't sell e-books=supporter 是支持者|a publisher of · send to publishers|*publisher*: *publish* plus *-er*|*publisher* 是 *publish* 加 *-er*
      holder|tickets for a stadium;a world record;pencils on a desk|a holder has something or holds things; a seller gives it to others|holder 是持有者；seller 是卖主|listeners/listener=*ticket listeners* isn't English=listener 是听众;publishers/publisher=*ticket publishers* isn't who enters a stadium=publisher 是出版商;reader=*the world record reader* is not said in English=reader 是读者;supporter=*the pencil supporter* doesn't work in English=supporter 是支持者|ticket holders · record holder|*holder* is *hold* plus *-er*|*holder* 是 *hold* 加 *-er*
      supporter|fans cheering;free school meals;a plan in a town|a supporter is for a team or idea; an opponent is against it|supporter 是支持者；opponent 是反对者|publishers/publisher=publishers print books, they don't cheer for a team=publisher 是出版商;dealers/dealer=*a strong dealer of free school meals* isn't English=dealer 是经销商;listener/listeners=*the plan has many listeners* doesn't say people are for it=listener 是听众|a strong supporter · supporters cheered|*supporter* has double p: *support* plus *-er*|*supporter* 有两个 p
      adviser|a president deciding;choosing a university;a bank|an adviser gives advice; a client gets it|adviser 是顾问；client 是客户|readers/reader=a president listens to people who advise him, not readers=reader 是读者;buyers/buyer=*a careers buyer* isn't English=buyer 是买主;holder=*a careers holder* is not said in English=holder 是持有者;listener=*a financial listener* isn't a job at a bank=listener 是听众|a careers adviser · a financial adviser|*adviser* comes from *advise* with s, not *advice* with c|*adviser* 来自 *advise*，不是 *advice*
    `,
  },
});

const stories = vocabularyTopic({
  id: "exam-words-people-2",
  title: t("Exam Words: People, 2", "考试词汇：人（二）"),
  summary: t(
    "People in history and stories: agent, mate, historian, prisoner, slave, jail, anybody, giant, evil and violent.",
    "历史与故事中的人：代理人、伙伴、历史学家、囚犯、奴隶、监狱、任何人、巨人、邪恶的和暴力的。",
  ),
  intro: t(
    "History and stories have their own people. An **agent** acts for someone, and a **mate** is a friend or an animal's partner. A **historian** studies the past. A **prisoner** is kept in a prison, or **jail**, and a **slave** was owned by another person and forced to work. **Anybody** is any person. A **giant** is very big, **evil** is very bad, and **violent** acts use force to hurt.",
    "历史和故事里有各种人。**agent**（代理人）替别人办事，**mate**（伙伴；配偶）是朋友或动物的配偶。**historian**（历史学家）研究过去。**prisoner**（囚犯）被关在监狱，即 **jail**（监狱）里；**slave**（奴隶）曾被他人占有并被迫劳动。**anybody**（任何人）指任何一个人。**giant**（巨人）非常高大，**evil**（邪恶的）非常坏，**violent**（暴力的）行为用武力伤人。",
  ),
  prerequisites: ["exam-words-people-1"],
  words: [
    word(
      "agent agents",
      "a person who acts or does business for someone else; a substance that causes a change",
      "代理人；经纪人；剂",
      "A travel {agent} booked our flights and hotel.|giant prisoner | The singer's {agent} arranges all her concerts.|historian jail | Soap is a cleaning {agent}.|mate historian",
      "giant prisoner",
    ),
    word(
      "mate mates",
      "a friend; one of a pair of animals that produce young together",
      "伙伴；朋友；配偶",
      "He went to the cinema with his {mates} from school.|agents historians | Swans stay with the same {mate} for life.|agent prisoner | The bird sings to attract a {mate}.|historian agent",
      "agent prisoner",
    ),
    word(
      "historian historians",
      "a person who studies or writes about history",
      "历史学家",
      "{Historians} believe the city was built 3,000 years ago.|prisoners mates | The {historian} wrote a book about the Second World War.|prisoner agent | As a {historian}, she spends hours reading old letters.|agent giant",
      "prisoner agent",
    ),
    word(
      "prisoner prisoners",
      "a person who is kept in a prison or held by an enemy",
      "囚犯；俘虏",
      "The {prisoners} were given books to read in their cells.|historians mates | Nelson Mandela was kept as a {prisoner} for 27 years.|historian giant | Many soldiers were taken {prisoner} during the war.|historian agent",
      "historian mate",
    ),
    word(
      "slave slaves",
      "a person who was owned by another person and forced to work without pay",
      "奴隶",
      "In ancient Rome, many {slaves} worked on farms.|historians mates | Harriet Tubman helped many {slaves} escape to freedom.|historians giants | The museum tells the story of a young {slave} who learned to read in secret.|historian giant",
      "historian giant",
    ),
    word(
      "jail",
      "a prison",
      "监狱；看守所",
      "He spent two years in {jail} for stealing cars.|anybody evil | The thief was sent to {jail}.|mate agent | The old {jail} is now a museum.|agent anybody",
      "anybody evil",
    ),
    word(
      "anybody",
      "any person; it does not matter who",
      "任何人",
      "Is {anybody} home?|evil giant | {Anybody} can learn to swim with practice.|agent jail | I didn't see {anybody} at the park.|jail mate",
      "evil giant",
    ),
    word(
      "giant giants",
      "a very big person in stories; a very large company; very large",
      "巨人；巨头；巨大的",
      "In the story, a friendly {giant} lives at the top of a mountain.|jail anybody | The company is a {giant} of the computer industry.|jail mate | A {giant} wave hit the coast.|jail anybody",
      "jail anybody",
    ),
    word(
      "evil",
      "very bad and cruel; something that is very bad",
      "邪恶的；罪恶",
      "In the story, an {evil} queen tries to hurt the princess.|anybody jail | The film shows a fight between good and {evil}.|giant jail | Many people believe that war is an {evil}.|anybody jail",
      "anybody jail",
    ),
    word(
      "violent",
      "using force to hurt people; very strong and sudden",
      "暴力的；猛烈的",
      "The protest stayed peaceful and never became {violent}.|anybody jail | A {violent} storm destroyed many homes.|anybody jail | Some films are too {violent} for young children.|mate historian",
      "anybody jail",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some take a set phrase: a travel *agent*, taken *prisoner*, sent to *jail*, *Is anybody home?*, good and *evil*, a *violent* storm.",
        "有些有固定说法：a travel *agent*、taken *prisoner*、sent to *jail*、*Is anybody home?*、good and *evil*、a *violent* storm。",
      ),
      meaning: t(
        "A *prisoner* is kept in a *jail*, and the *jail* is the building; a *slave* was owned and forced to work; a *historian* studies the past.",
        "*prisoner* 是被关押的人，*jail* 是监狱这座建筑；*slave* 被人占有并被迫劳动；*historian* 研究过去。",
      ),
      spell: t(
        "*Jail* has *ai*; *giant* starts with a soft g; *historian* comes from *history*, with *-ian* for a person.",
        "*jail* 中是 *ai*；*giant* 的 g 读软音；*historian* 来自 *history*，*-ian* 表示人。",
      ),
    },
    notes: `
      agent|flights and a hotel;a singer's concerts;soap|an agent acts for someone or causes a change; a customer is the one served|agent 是代理人、剂；customer 是顾客|giant=*a travel giant booked our flights* is a big company, not the person who did it=giant 是巨头;prisoner=*a travel prisoner* isn't English=prisoner 是囚犯;historian=a historian studies the past, not arranges concerts=historian 是历史学家;jail=*the singer's jail* doesn't arrange concerts=jail 是监狱;mate=*a cleaning mate* is not said in English=mate 是伙伴|a travel agent · a cleaning agent|*agent* has a soft g: AY · junt|*agent* 的 g 读软音
      mate|friends from school;swans for life;a singing bird|a mate is a friend or an animal's partner; a stranger is someone unknown|mate 是伙伴、配偶；stranger 是陌生人|agents/agent=agents act for others, not go to the cinema as friends or pair with swans=agent 是代理人;historians/historian=*went with his historians* or *attract a historian* isn't sense=historian 是历史学家;prisoner=*the same prisoner for life* isn't about swans=prisoner 是囚犯|a mate for life · school mates|*mate* ends in silent e: MATE|*mate* 以不发音的 e 结尾
      historian|the age of a city;the Second World War;old letters|a historian studies the past; a scientist studies nature|historian 是历史学家；scientist 是科学家|prisoners/prisoner=prisoners are kept in prison, not who dates a city=prisoner 是囚犯;mates=*mates believe the city was built* isn't who studies history=mate 是伙伴;agent=an agent acts for someone, not writes history books=agent 是代理人;giant=*as a giant, she reads old letters* isn't about studying=giant 是巨人|historians believe · as a historian|*historian*: *history* changes y to *-ian*|*historian* 把 *history* 的 y 变成 *-ian*
      prisoner|books in cells;Nelson Mandela;soldiers in a war|a prisoner is kept against their will; a guard keeps them|prisoner 是囚犯；guard 是看守|historians/historian=historians study the past, not live in cells=historian 是历史学家;mates=*mates were given books in their cells* doesn't fit=mate 是伙伴;giant=*kept as a giant* isn't English=giant 是巨人;agent=*taken agent* is not said in English=agent 是代理人|taken prisoner · a prisoner of war|*prisoner* is *prison* plus *-er*|*prisoner* 是 *prison* 加 *-er*
      slave|farms in Rome;escape to freedom;learning to read in secret|a slave was owned and forced to work; a free person chooses their work|slave 是奴隶；free person 是自由人|historians/historian=historians study the past, not work on Roman farms or escape to freedom=historian 是历史学家;mates=*many mates worked on farms* isn't about being owned=mate 是伙伴;giants/giant=*helped giants escape to freedom* isn't the history here=giant 是巨人|free the slaves · a young slave|*slave* ends in silent e|*slave* 以不发音的 e 结尾
      jail|stealing cars;a thief;an old building|a jail is a prison; freedom is not being locked up|jail 是监狱；freedom 是自由|anybody=*two years in anybody* isn't English=anybody 是任何人;evil=*two years in evil* isn't a place=evil 是罪恶;mate=*sent to mate* is not said in English=mate 是伙伴;agent=*sent to agent* doesn't work in English=agent 是代理人|in jail · sent to jail|*jail* has *ai*; British English also writes *gaol*|*jail* 中是 *ai*
      anybody|someone at home;learning to swim;a park|anybody means any person; nobody means no person|anybody 是任何人；nobody 是没有人|evil=*is evil home* isn't English=evil 是邪恶;giant=*is giant home* is not said in English=giant 是巨人;agent=*agent can learn to swim* needs *an*, and means one kind of person=agent 是代理人;jail=*I didn't see jail at the park* isn't sense=jail 是监狱;mate=*I didn't see mate* doesn't work in English=mate 是伙伴|is anybody · didn't see anybody|*anybody* is one word: *any* plus *body*|*anybody* 是一个词
      giant|a friendly one on a mountain;a computer company;a wave|a giant is very big; a dwarf is very small|giant 是巨人；dwarf 是矮人|jail=*a friendly jail lives on a mountain* isn't sense=jail 是监狱;anybody=*a friendly anybody* or *an anybody wave* isn't English=anybody 是任何人;mate=*a mate of the computer industry* isn't a big company=mate 是伙伴|a friendly giant · an industry giant|*giant* has a soft g: JY · unt|*giant* 的 g 读软音
      evil|a queen in a story;good and its opposite;war|evil is very bad and cruel; good is kind and right|evil 是邪恶的；good 是善良的|anybody=*an anybody queen* isn't English=anybody 是任何人;jail=*a jail queen* is not said in English=jail 是监狱;giant=*good and giant* isn't a pair of opposites=giant 是巨人|good and evil · an evil queen|*evil* is EE · vul, with one l|*evil* 只有一个 l
      violent|a peaceful protest;a storm;films for children|violent uses force to hurt or is very strong; peaceful is calm, without fighting|violent 是暴力的；peaceful 是和平的|anybody=*never became anybody* isn't the opposite of peaceful=anybody 是任何人;jail=*became jail* or *a jail storm* isn't English=jail 是监狱;mate=*too mate for children* is not said in English=mate 是伙伴;historian=*too historian* doesn't work in English=historian 是历史学家|a violent storm · too violent|*violent* comes from *violence*: VY · uh · lunt|*violent* 来自 *violence*
    `,
  },
});

/** topics are the exam word topics of people. */
export const topics: readonly TopicDef[] = [doers, stories].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [doers, stories].map((v) => v.batch);
