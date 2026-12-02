// More words of A2, third part: words of the Ministry of Education's level 3 (curriculum §16.5) that B1 taught,
// brought down into topics placed in the A2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const press = vocabularyTopic({
  id: "a2-words-news-shows-and-books",
  title: t("News, Shows and Books", "新闻、演出和书"),
  summary: t(
    "Newspapers, magazines and articles; the press and publishing; theaters, stages, directors and roles; performing; heroes, novels, poems and poets.",
    "报纸、杂志和文章；新闻界和出版；剧院、舞台、导演和角色；表演；英雄、小说、诗和诗人。",
  ),
  intro: t(
    "I read an **article** in the **newspaper** about a new play. The **director** chose a young actor for the main **role**, and he will **perform** on the **stage** of the city **theater**. These words help you talk about news, shows and books.",
    "我在 **newspaper**（报纸）上读到一篇关于新剧的 **article**（文章）。**director**（导演）选了一位年轻演员演主 **role**（角色），他将在市 **theater**（剧院）的 **stage**（舞台）上 **perform**（表演）。这些词帮你谈论新闻、演出和书。",
  ),
  prerequisites: ["a2-words-music-and-shows"],
  words: [
    word(
      "article articles",
      "a piece of writing in a newspaper, a magazine or on a website",
      "文章",
      "I read the whole {article} about sleep, all three pages of it. | She writes long {articles} for the school magazine.|headlines bulletins | The {article}, in its third paragraph, says that sugar is bad for your brain.",
      "headline bulletin",
    ),
    word(
      "magazine magazines",
      "a thin book with pictures and stories that comes out every week or month",
      "杂志",
      "She reads a fashion {magazine} every month. | I found the recipe in a cooking {magazine} with lots of photos, which comes out every month. | There are old monthly {magazines} with photos in the waiting room.|newspapers novels",
      "newspaper novel",
    ),
    word(
      "newspaper newspapers",
      "large printed sheets of paper with news, sold every day or every week",
      "报纸",
      "My grandfather reads the printed {newspaper}, full of today's news, every morning. | The story was on the front page of every daily {newspaper}. | Fewer people buy printed daily {newspapers} these days.|magazines websites",
      "magazine website",
    ),
    word(
      "press",
      "newspapers and magazines, and the people who write for them; to push",
      "新闻界；按",
      "The singer refused to talk to the {press}, the people who write for newspapers. | {Press} the green button down with your finger to start.|kick wash | The story was in the {press}, in every newspaper, for weeks.",
      "crowd audience",
    ),
    word(
      "publish publishes published publishing",
      "to print a book, a magazine or a newspaper, or put writing online, for people to read",
      "出版；发表",
      "Her first book was {published} in 2020, and it's in every bookshop.|announced broadcast | The newspaper {published} a story about the school on page three.|announced broadcast | The website {publishes} new articles every day.|announces broadcasts",
      "announce broadcast",
    ),
    word(
      "director directors",
      "the person who tells the actors what to do in a film or a play",
      "导演",
      'Zhang Yimou is a well-known film {director} who tells actors where to stand and how to speak. | The {director} shouted "Cut!" and asked the actors to do the scene again. | Many young {directors} learn to run a film set by making short films first.|actors writers',
      "actor writer",
    ),
    word(
      "perform performs performed performing",
      "to act, sing, dance or play music for an audience",
      "表演；演出",
      "The band will {perform} at the festival in front of thousands of fans. | She {performed} a song in front of the whole school.|directed watched | The play has been {performed} on stages all over the world by many different actors.|directed watched",
      "direct watch",
      "rehearse",
    ),
    word(
      "role roles",
      "the character that an actor plays",
      "角色",
      "She plays the {role} of a young doctor. | He got the main {role} in the school play. | One actor played three {roles} in the play: a king, a soldier and a servant.|scenes scripts",
      "scene script",
    ),
    word(
      "stage stages",
      "the raised area in a theater where actors perform",
      "舞台",
      "The actors came onto the {stage} and the audience began to clap. | She was nervous before going on {stage} in front of five hundred people. | The band played on a big {stage} in the park.",
      "theater script",
    ),
    word(
      "theater theaters",
      "a building where people go to watch plays",
      "剧院",
      "We went to the {theater} to see a play. | The {theater} was full on the first night of the play, and every seat was taken. | There are many {theaters} in London's West End, where you can see a different play every night.|cinemas galleries",
      "cinema gallery",
    ),
    word(
      "hero heroes",
      "the main good character in a story; a brave person whom people admire",
      "英雄；男主角",
      "The {hero} of the story saves the city. | The firefighter who saved three children is a local {hero}. | Superheroes are the {heroes} of many films.|villains authors",
      "villain author",
    ),
    word(
      "novel novels",
      "a long written story about people and events that are not real",
      "长篇小说",
      "Dream of the Red Chamber is a famous Chinese {novel}: a long story of more than a hundred chapters about an imagined family. | She's reading a {novel} of five hundred pages about a family that never really lived. | He has written three long {novels}, each with made-up characters and many chapters.|poems biographies",
      "poem biography",
    ),
    word(
      "poem poems",
      "a piece of writing in short lines, often with words that rhyme",
      "诗",
      "Li Bai wrote a short {poem} about the moon in just four lines. | We had to learn a {poem} by heart, eight short lines that rhyme. | Her short {poems} rhyme and are about nature and love.|novels chapters",
      "novel chapter",
    ),
    word(
      "poet poets",
      "a person who writes poems",
      "诗人",
      "Du Fu was a great {poet} of the Tang dynasty. | The {poet} read her poems to the audience. | A {poet} often writes about love, the moon and the seasons.",
      "poem poetry",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You read an *article* in a *newspaper* or *magazine*, and a book is *published*. Actors *perform* on a *stage* in a *theater*, and each one plays a *role*. Look for the place or the action around the gap.",
        "*article* 登在 *newspaper* 或 *magazine* 上，书是 *published*（出版）的。演员在 *theater*（剧院）的 *stage*（舞台）上 *perform*（表演），每人演一个 *role*（角色）。看空格周围说的是地方还是动作。",
      ),
      meaning: t(
        "A *poem* is one short piece of writing in lines, and a *poet* is the person who writes it. A *novel* is a long made-up story, and the *hero* is its main good person. The *press* is newspapers and the reporters who work for them.",
        "*poem* 是一首分行的短作品，*poet* 是写诗的人。*novel* 是长篇虚构故事，*hero* 是其中的主要正面人物。*press* 指报纸和为报纸工作的记者。",
      ),
      spell: t(
        "*Magazine* ends in -ine, *theater* ends in -er (British *theatre*), and *hero* adds -es: *heroes*.",
        "*magazine* 以 -ine 结尾，*theater* 以 -er 结尾（英式写作 *theatre*），*hero* 的复数加 -es：*heroes*。",
      ),
    },
    notes: `
      article|three pages about sleep;long writing for the school magazine;a third paragraph about sugar|an article is a piece of writing; a headline is only its title|article 是文章；headline 是标题|headline/headlines=a headline is only the title in big letters, not pages of writing=headline 只是大字标题，不是几页文字;bulletin/bulletins=a bulletin is a short news program you hear, not writing you read=bulletin 是听的新闻简报，不是读的文字|write an article · a newspaper article|in grammar, *a* and *the* are also called articles|语法里 *a* 和 *the* 也叫 article（冠词）
      magazine|fashion every month;recipes with photos every month;old monthly ones in a waiting room|a magazine is a thin book with pictures, often monthly; a novel is a long story|magazine 是杂志；novel 是小说|newspaper/newspapers=a newspaper comes out every day with the news, not every month with photos=newspaper 每天出新闻，不是每月一期带照片的;novel/novels=a novel is a long story in a book, not a thin book with pictures every month=novel 是长篇小说，不是每月出的薄画册|a fashion magazine · a monthly magazine|stress at the end: *ma-ga-ZINE*|重音在最后：*ma-ga-ZINE*
      newspaper|today's news printed every morning;the front page of every daily one;printed daily news fewer people buy|a newspaper comes out every day with the news; a magazine comes out every week or month|newspaper 是报纸；magazine 是杂志|magazine/magazines=a magazine comes out every week or month with pictures, not every day with the news=magazine 每周或每月出一期，不是每天的新闻;website/websites=a website is on the internet, not printed on paper=website 在网上，不是印在纸上|a daily newspaper · read the newspaper|news + paper, one word|news 加 paper，写成一个词
      press|reporters from the newspapers;a green button pushed with a finger;every newspaper for weeks|the press is newspapers and reporters; a crowd is many people in one place|press 是新闻界、按；crowd 是人群|crowd/crowds=a crowd is many people in one place, not newspapers or reporters=crowd 是一群人，不是报纸或记者;audience=an audience watches a show and does not write the news=audience 是看演出的人，不写新闻;kick/Kick=you kick with your foot, not push a button with your finger=kick 是用脚踢，不是用手指按按钮;wash/Wash=washing makes something clean and does not start a machine=wash 是洗干净，不能启动机器|the press · press the button|*the press* always has *the*|*the press* 总带 *the*
      publish|a book in every bookshop;a story on page three of a newspaper;new articles on a website|to publish is to print or put writing online; to announce is to tell people news|publish 是出版、发表；announce 是宣布|announce/announced/announces=to announce is to tell people news, not to print a book or writing=announce 是宣布消息，不是印刷书或文字;broadcast/broadcasts=to broadcast is to send out on TV or radio, not to print a book or a newspaper story=broadcast 是在电视广播里播出，不是印刷书报|publish a book · be published|a company that publishes books is a *publisher*|出版书的公司叫 *publisher*
      director|telling actors where to stand and how to speak;shouting "Cut!" and asking for the scene again;running a film set after making short films|a director tells the actors what to do; an actor plays a part|director 指导演员；actor 扮演角色|actor/actors=actor plays a part in front of the camera, not the person who tells everyone where to stand and when to stop=actor 在镜头前演角色，不是指挥大家站位、喊停的人;writer/writers=writer writes the words, not the person who runs the filming=writer 写台词，不是负责拍摄现场的人|di · rec · tor|-or at the end, not -er|结尾是 -or，不是 -er
      perform|a band and thousands of fans at a festival;singing a song before the whole school;a play on stages all over the world|you perform in the show for an audience; you rehearse before it to practice|perform 是在观众面前演出；rehearse 是演出前排练|direct/directed=direct means to tell the actors what to do, not to sing, act or play in front of people yourself=direct 是指导演员，不是自己在人前唱、演或奏;watch/watched=watch means to look at a show as one of the audience, not to be the one on stage=watch 是作为观众看演出，不是在台上表演的人|per · form|per- at the start and or in the middle|开头是 per-，中间是 or
      role|playing a young doctor;the main part in a school play;a king, a soldier and a servant played by one actor|a role is the character an actor plays; a scene is a part of the story|role 是演员扮演的角色；scene 是故事中的一段|scene/scenes=scene is a part of the story in one place, not a person that an actor plays=scene 是故事中的一个片段，不是演员扮演的人物;script/scripts=script is the written words of the whole play, not one character in it=script 是整部戏的台词，不是其中一个人物|role|o-e said like long o; *roll*, which sounds the same, means to turn over and over|o-e 读长音 o；同音的 *roll* 意思是翻滚
      stage|actors coming on as the audience claps;nerves before five hundred people;a band playing in the park|the stage is the raised floor where actors stand; the theater is the whole building|stage 是演员站的高台；theater 是整座剧院|theater=theater is the whole building, so you go into it, not onto it or up on it=theater 是整座剧院建筑，只能走进去，不能走上去;script=script is the written words of a play, not a place where people stand and perform=script 是戏剧写下来的台词，不是人站上去表演的地方|stage|a that says its name before the silent e|不发音的 e 前，a 读字母本音
      theater|going to see a play;a full first night with every seat taken;London's West End and a different play every night|a theater shows plays on a stage; a cinema shows films on a screen|theater 在舞台上演戏剧；cinema 在银幕上放电影|cinema/cinemas=cinema is a building where you watch films on a screen, not plays with live actors=cinema 是在银幕上看电影的地方，不是看真人演戏的地方;gallery/galleries=gallery is a building where you look at paintings, not where you sit and watch a play=gallery 是看画的地方，不是坐着看戏的地方|the · a · ter|-er at the end in American English (British *theatre*)|美式结尾是 -er（英式写作 *theatre*）
      hero|saving the city;a firefighter who saved three children;superheroes in many films|the hero is the good main character; the villain is the bad one|hero 是正面主角；villain 是反派|villain/villains=villain is the bad character who does crimes, not the good person who saves people=villain 是作恶的反派，不是救人的好人;author/authors=author is the person who writes a book, not a character who saves people in it=author 是写书的人，不是书中救人的角色|he · ro|-es for more than one: hero**es**|复数加 -es：hero**es**
      novel|a long story of a hundred chapters about an imagined family;five hundred pages about a family that never lived;long books with made-up characters|a novel is a long made-up story; a biography is the true story of a real life|novel 是长篇虚构故事；biography 是真实人物的生平|poem/poems=poem is a short piece of writing in lines, not a long story with many chapters=poem 是分行的短篇作品，不是有很多章的长故事;biography/biographies=biography tells the true life of a real person, not a story about people who never lived=biography 讲真实人物的一生，不是关于虚构人物的故事|nov · el|-el at the end, not -le|结尾是 -el，不是 -le
      poem|four short lines about the moon;eight rhyming lines learned by heart;short rhyming pieces about nature and love|a poem is one short piece in lines; a novel is a long story|poem 是一首分行的短诗；novel 是长篇故事|novel/novels=novel is a long story with many pages and chapters, not a few short lines that rhyme=novel 是有很多页和章节的长篇故事，不是几行押韵的短句;chapter/chapters=chapter is one part of a long book, not a short piece in lines that rhyme=chapter 是长书的一部分，不是押韵的分行短诗|po · em|o and e said apart: po-em|o 和 e 分开读：po-em
      poet|a great writer of the Tang dynasty;reading her own poems to an audience;writing about love, the moon and the seasons|a poet is the person; a poem is what the person writes|poet 是诗人；poem 是诗人写的诗|poem=poem is a piece of writing, not the person who writes it=poem 是一篇作品，不是写诗的人;poetry=poetry is poems in general, not a person who writes them=poetry 是诗歌的总称，不是写诗的人|po · et|-et at the end for the person, -em for the piece|表示人的结尾是 -et，诗是 -em
    `,
  },
});

const whatsNew = vocabularyTopic({
  id: "a2-words-whats-new",
  title: t("What's New", "新鲜事"),
  summary: t(
    "Fashion, style and popular things; reviewing and recommending; recent and sudden; international; positive and negative.",
    "时尚、风格和受欢迎的东西；评论和推荐；最近的和突然的；国际的；积极的和消极的。",
  ),
  intro: t(
    "This **recent** film is very **popular**: it got great **reviews** in **international** newspapers, and my friends **recommend** it. Most comments are **positive**, but a few are **negative**. These words help you talk about what is new and what people think of it.",
    "这部 **recent**（最近的）电影很 **popular**（受欢迎）：**international**（国际）报纸上的 **reviews**（评论）都很好，朋友们也 **recommend**（推荐）它。大多数评价是 **positive**（正面的），也有几条 **negative**（负面的）。这些词帮你谈论新东西以及人们对它的看法。",
  ),
  prerequisites: ["a2-words-machines-and-messages"],
  words: [
    word(
      "fashion fashions",
      "the style of clothes that is popular at a certain time",
      "时尚；流行款式",
      "She wants to work in {fashion} and design clothes for famous models. | Short skirts are back in {fashion}. | In the 1920s, {fashion} for women changed, and short dresses became popular.",
      "leisure celebrity",
      "style",
    ),
    word(
      "popular",
      "liked by many people",
      "受欢迎的；流行的",
      "Basketball is {popular} with young people all over China. | The restaurant is {popular} with students. | It's the most {popular} song with teenagers this year.",
      "famous classic",
    ),
    word(
      "recommend recommends recommended recommending",
      "to say that something is good and that someone should try it",
      "推荐",
      "Can you {recommend} a good restaurant? I want to try somewhere new tonight. | I {recommend} this book to anyone who loves adventure. | The doctor {recommended} more rest.|reviewed entertained",
      "review entertain",
    ),
    word(
      "review reviews reviewed reviewing",
      "to write your opinion of a film, a book or a show; a piece of writing that does this",
      "评论；写评论",
      "The film got very good {reviews} in the newspapers.|contests trends | She writes book {reviews} for a newspaper, saying which new books are good or bad.|contests trends | I always read the {reviews} before I buy something online.|contests trends",
      "contest trend",
    ),
    word(
      "style styles",
      "a particular way of doing or making something; looking fashionable",
      "风格；时髦",
      "I like the {style} of your jacket. | The building is in a traditional Chinese {style}. | She has her own {style} of writing.",
      "trend fame",
      "fashion",
    ),
    word(
      "international",
      "between or among many countries",
      "国际的",
      "English is {international}: people use it in many countries. | The {international} airport, with flights to many countries, is an hour from the city. | She works for a big {international} company with offices in twenty countries.",
      "national local",
    ),
    word(
      "negative",
      "bad or harmful; not hopeful",
      "消极的；负面的",
      "Too much screen time has a {negative} effect on sleep, making it worse. | Don't be so {negative}! It might work. | She gave him some {negative} feedback about his mistakes.",
      "positive happy",
    ),
    word(
      "positive",
      "good or useful; hopeful",
      "积极的；正面的",
      "Try to be {positive}. Things will get better. | The new rules have had a {positive} effect: everyone is happier. | We got lots of {positive} comments about the show, saying how good it was.",
      "negative sad",
    ),
    word(
      "recent",
      "happening a short time ago",
      "最近的",
      "In {recent} years, more people have started working from home. | This photo is {recent}: I took it just last week. | Prices have gone up in {recent} months.",
      "old future",
    ),
    word(
      "sudden",
      "happening quickly when you do not expect it",
      "突然的",
      "There was a {sudden} noise behind me, and I jumped. | The storm was very {sudden}: one minute it was sunny, the next it was raining. | Her {sudden} decision to leave surprised everyone.",
      "slow planned",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Positive* and *negative* are opposites: look for clues like *better* and *happier*, or *worse* and *mistakes*. *Popular* goes with *with*: *popular with students*.",
        "*positive* 和 *negative* 意思相反：找 *better*、*happier* 或 *worse*、*mistakes* 这样的线索。*popular* 后接 *with*：*popular with students*。",
      ),
      meaning: t(
        "A *review* says whether a film or book is good or bad; to *recommend* is to tell someone that a thing is good. *Recent* means a short time ago, and *sudden* means quick and not expected.",
        "*review* 是评价电影或书好不好；*recommend* 是告诉别人某样东西不错。*recent* 是不久前的，*sudden* 是突然的、没料到的。",
      ),
      spell: t(
        "*Recommend* has one c and a double m, and *international* is *inter* + *national*.",
        "*recommend* 有一个 c、两个 m；*international* 是 *inter* 加 *national*。",
      ),
    },
    notes: `
      fashion|designing clothes for models;short skirts coming back;women's clothes in the 1920s|fashion is the popular style of clothes; style is any way of doing or making something|fashion 是流行的服装款式；style 是任何做事或制作的方式|leisure=leisure is free time, not the clothes that are popular=leisure 是空闲时间，不是流行服装;celebrity=celebrity is a famous person, not the style of clothes people wear=celebrity 是名人，不是人们穿的服装款式|fash · ion|sh in the middle, and -ion said like *un*|中间是 sh，结尾 -ion 读作 *un*
      popular|basketball with young people all over China;a restaurant students like;the song teenagers like most this year|popular means liked by many people; famous means known by many people|popular 是很多人喜欢；famous 是很多人知道|famous=famous means known by many people, and you say famous for, not famous with=famous 是很多人知道，要说 famous for，不说 famous with;classic=classic means of high quality and loved for a long time, not liked by a group of people right now=classic 是品质高、长久受喜爱，不是现在受某些人喜欢|pop · u · lar|-ar at the end, not -er|结尾是 -ar，不是 -er
      recommend|trying somewhere new tonight;a book for anyone who loves adventure;a doctor and more rest|to recommend is to tell someone to try something; to review is to write your opinion of it|recommend 是推荐别人尝试；review 是写下自己的看法|review/reviewed=review means to write about a show or a book, not to tell someone what they should try or do=review 是写评论，不是告诉别人该试什么、做什么;entertain/entertained=entertain means to amuse people or have guests, not to tell someone what is good to try=entertain 是让人开心或招待客人，不是推荐好东西|rec · om · mend|one c and a double m|一个 c，双写 m
      review|excellent words in the newspapers;book writing that says which books are good or bad;reading before buying something online|a review gives an opinion of a show or a product; a contest is a competition|review 是对演出或产品的评价；contest 是比赛|contest/contests=contest is a competition, not a piece of writing that gives an opinion=contest 是比赛，不是表达看法的文章;trend/trends=trend is a change in what people do, not an opinion written about a film, a book or a product=trend 是人们行为的变化，不是对电影、书或产品写的看法|re · view|re- + view, with iew said like *you*|re- 加 view，iew 读作 *you*
      style|the way a jacket is made;a traditional Chinese building;a way of writing of her own|a style is a way of making or doing something; a trend is a change many people follow|style 是制作或做事的方式；trend 是很多人跟随的变化|trend=trend is a change in what many people do, not the way one thing is made or done=trend 是很多人行为的变化，不是某件东西的做法;fame=fame is being well known, not the way something is made or done=fame 是出名，不是东西的做法|style|y said like long i: st-**y**-le|y 读长音 i：st-**y**-le
      international|a language used in many countries;flights to many countries;offices in twenty countries|international means among many countries; national means of one country|international 是国际的；national 是全国的|national=national means of one country, not many=national 是一个国家的，不是很多国家的;local=local means of one small area, not many countries=local 是一个小地方的，不是很多国家的|an international airport · international news|inter- means between: between nations|inter- 表示“之间”：国与国之间
      negative|sleep made worse by screens;thinking it won't work;feedback about mistakes|negative means bad or not hopeful; positive means good|negative 是消极的；positive 是积极的|positive=positive means good or hopeful, the opposite of bad=positive 是好的、有希望的，和坏的相反;happy=happy means feeling good, not bad or without hope=happy 是开心，不是坏的或没希望的|a negative effect · negative feedback|*negative* numbers are below zero|*negative* 数是小于零的数
      positive|things that will get better;rules that made everyone happier;comments saying how good a show was|positive means good or hopeful; negative means bad|positive 是积极的；negative 是消极的|negative=negative means bad or not hopeful, the opposite of good=negative 是坏的、不抱希望的，和好的相反;sad=sad means unhappy, not hopeful or good=sad 是难过，不是充满希望或好的|a positive effect · stay positive|in a test, *positive* can mean the thing was found|检测里 *positive* 可指结果呈阳性
      recent|years in which more people work from home;a photo taken just last week;months when prices went up|recent means a short time ago; old means a long time ago|recent 是最近的；old 是旧的|old=old means from a long time ago, not a short time ago=old 是很久以前的，不是不久以前;future=future means coming later, not something that has already happened=future 是将来的，不是已经发生的|in recent years · a recent photo|adverb *recently*|副词 *recently*
      sudden|a noise that made me jump;sun then rain in a minute;a decision that surprised everyone|sudden means happening quickly and unexpectedly; slow means taking a long time|sudden 是突然的；slow 是慢的|slow=slow means taking a long time, not happening quickly=slow 是慢慢来的，不是一下子发生的;planned=planned means decided before, not happening when you don't expect it=planned 是事先决定的，不是没想到就发生|a sudden noise · all of a sudden|*all of a sudden* means suddenly|*all of a sudden* 表示突然
    `,
  },
});

const amounts = vocabularyTopic({
  id: "a2-words-money-and-numbers",
  title: t("Money and Numbers", "金钱和数字"),
  summary: t(
    "Counting, dividing and doubling; averages, totals and percents; value, worth and wealth; charities and donating; spare and necessary.",
    "数数、分和翻倍；平均数、总数和百分比；价值、值得和财富；慈善机构和捐赠；多余的和必要的。",
  ),
  intro: t(
    "We **counted** the money from our school fair: the **total** was 600 dollars, **double** last year's. We **donated** half to a **charity** and **divided** the rest between two classes. These words help you talk about money, amounts and what things are **worth**.",
    "我们 **counted**（数）了学校义卖的钱：**total**（总数）是 600 美元，是去年的 **double**（两倍）。我们把一半 **donated**（捐）给 **charity**（慈善机构），剩下的 **divided**（分）给两个班。这些词帮你谈论钱、数量以及东西 **worth**（值）多少。",
  ),
  prerequisites: ["a2-words-business-and-work"],
  words: [
    word(
      "charity charities",
      "an organization that collects money to help people in need",
      "慈善机构；慈善",
      "She works for a {charity} that helps homeless people.|reward supply | We raised 500 dollars for {charity}.|reward supply | Many {charities} need volunteers.|rewards supplies",
      "chart clarity",
    ),
    word(
      "count counts counted counting",
      "to find the total number of things; to say numbers in order",
      "数；计算",
      "The shop assistant {counted} the money twice to find the total: 85 dollars.|divided spent | Can your little sister {count} the apples and tell us how many there are? | I'm {counting} the days until the holidays.|dividing supplying",
      "divide spend",
    ),
    word(
      "divide divides divided dividing",
      "to separate something into parts or groups",
      "分；分开",
      "The teacher {divided} the class, so half went to the library and half stayed.|counted joined | We {divided} the money equally, so each of us got ten dollars.|counted joined | Ten {divided} by two is five.|multiplied counted",
      "count join",
      "split",
    ),
    word(
      "donate donates donated donating",
      "to give money or things to help people",
      "捐赠；捐献",
      "We {donated} our old clothes to charity and didn't want them back.|owed lent | He {donates} blood every six months to help people in hospital.|owes lends | Would you like to {donate} to the children's hospital? Every gift helps.",
      "owe lend",
    ),
    word(
      "spare sparer sparest",
      "extra, kept in case it is needed; free, not being used",
      "备用的；空闲的",
      "Do you have a {spare} pen I could use? I forgot mine. | We keep a {spare} key under the plant pot, in case we lose ours. | What do you do in your {spare} time, when you aren't working?",
      "faulty valuable",
    ),
    word(
      "necessary",
      "needed in order to do something",
      "必要的；必需的",
      "Do we have to book? Is it {necessary}, or can we just turn up? | Take only what is {necessary}: what you really need for the trip. | Don't buy things that aren't {necessary}: only buy what you need.",
      "valuable worthless",
      "essential",
    ),
    word(
      "value values",
      "how much something is worth; the beliefs that are important to you",
      "价值；价值观",
      "The {value} of the house, the price you could sell it for, has doubled. | This meal is good {value} for money. | Honesty is one of our family {values}.|luxuries fortunes",
      "luxury wealth",
      "worth",
    ),
    word(
      "worth",
      "having a certain value; good enough to do",
      "值……钱；值得",
      "This tiny old coin is {worth} a lot of money to collectors. | The museum is {worth} a visit: you won't regret going. | Is the better phone {worth} the extra money you pay for it?",
      "like near",
      "value",
    ),
    word(
      "wealth",
      "a large amount of money or valuable things",
      "财富",
      "The family's {wealth} came from oil. | Health is more important than {wealth}: being rich isn't everything. | The {wealth} of the country is not shared equally.",
      "poverty value",
      "fortune",
    ),
    word(
      "average averages",
      "the number you get by adding numbers together and dividing by how many there are; usual",
      "平均数；平均的",
      "The {average} age of the students is fifteen: add their ages and divide by the number of students. | Seven hours a night is the {average}: some people sleep more and some less. | Most women are shorter than her: she is well above the {average} height.|total maximum",
      "total minimum",
    ),
    word(
      "double doubles doubled doubling",
      "to become twice as big, or to make something twice as big",
      "翻倍；加倍",
      "The population of the city has {doubled} in thirty years, from one million to two million.|divided totaled | Prices will {double}, from 50 to 100 dollars, if we wait. | The number of cars is {doubling} every ten years: 1,000, then 2,000, then 4,000.|dividing totaling",
      "divide total",
    ),
    word(
      "percent",
      "for or out of every hundred",
      "百分之……",
      "Half of the 100 students, or fifty {percent}, walk to school. | Prices rose by ten {percent}, from 200 to 220 dollars. | Of every 100 liters of water on Earth, only about three are fresh: just three {percent}.",
      "dozen times",
      "percentage",
    ),
    word(
      "total totals",
      "the number you get when you add everything together",
      "总数；总计",
      "The {total} cost of the trip, with hotel, food and flights added together, was 900 dollars. | A {total} of 200 people came to the meeting: 120 adults and 80 children.|maximum minimum | Add up the numbers and write the {total} at the bottom.|average maximum",
      "average minimum",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Worth* comes right before an amount or an -ing word: *worth a lot*, *worth a visit*. *Divided by* and *percent* come after a number: *ten divided by two*, *ten percent*. Look at the words around the gap.",
        "*worth* 后面直接接数量或 -ing 词：*worth a lot*、*worth a visit*。*divided by* 和 *percent* 放在数字后面：*ten divided by two*、*ten percent*。看空格周围的词。",
      ),
      meaning: t(
        "The *total* is all the numbers added together, and the *average* is the total divided by how many numbers there are. *Value* is what something is worth, and *wealth* is a lot of money and things.",
        "*total* 是所有数加起来的总和，*average* 是总和除以数的个数。*value* 是东西的价值，*wealth* 是大量的钱财。",
      ),
      spell: t(
        "*Necessary* has one c and a double s: n-e-c-e-s-s-a-r-y. *Percent* can also be two words: *per cent*.",
        "*necessary* 有一个 c、两个 s：n-e-c-e-s-s-a-r-y。*percent* 也可以写成两个词：*per cent*。",
      ),
    },
    notes: `
      charity|help for homeless people;500 dollars raised;groups that need volunteers|a charity helps people in need; a reward is for doing something good|charity 是慈善机构；reward 是奖励|reward/rewards=a reward is something you get for doing something good, not an organization that helps people=reward 是做好事得到的奖励，不是慈善组织;supply/supplies=a supply is an amount of something available, not an organization that helps people=supply 是供应量，不是慈善组织;chart=a chart is a drawing that shows numbers, not an organization that helps people=chart 是图表，不是慈善机构;clarity=clarity means being clear and easy to understand, not an organization=clarity 是清晰，不是一个机构|give to charity · a charity shop|plural *charities*|复数 *charities*
      count|finding a total of 85 dollars;how many apples there are;days until the holidays|to count is to find the total number; to divide is to separate into parts|count 是数；divide 是分开|divide/divided/dividing=to divide is to separate into parts, not to find the total=divide 是分成几份，不是算总数;spend/spent=to spend is to pay money, not to find the total=spend 是花钱，不是数钱;supplying=to supply is to give people things, not to count days=supply 是供应，不是数日子|count money · count to ten|*count* on someone means trust them|*count on* 是依靠
      divide|half to the library and half staying;ten dollars each;ten by two is five|to divide is to separate into parts; to join is to put together|divide 是分；join 是合|count/counted=to count is to find a total, not to separate into parts=count 是数数，不是分开;join/joined=to join is to put things together, not to separate them=join 是合在一起，不是分开;multiplied=ten multiplied by two is twenty, not five=十乘以二是二十，不是五|divide into groups · divided by|*divide* has i, then i: d-i-v-i-d-e|*divide* 有两个 i
      donate|clothes given away for good;blood every six months;a gift to a children's hospital|to donate is to give to help; to owe is to have to pay back|donate 是捐赠；owe 是欠|owe/owed/owes=to owe is to have to pay back, not to give freely to help=owe 是欠钱要还，不是无偿捐赠;lend/lent/lends=to lend is to give something you will get back, not a free gift=lend 是借出要收回，不是无偿赠送|donate to charity · donate blood|noun *donation*|名词 *donation*
      spare|a pen to borrow;a key in case we lose ours;time when not working|spare means extra or free; faulty means broken|spare 是备用的、空闲的；faulty 是有故障的|faulty=faulty means broken, not extra or free=faulty 是坏的，不是备用或空闲的;valuable=valuable means worth a lot, not extra or free=valuable 是贵重的，不是备用或空闲的|a spare key · spare time|a *spare* room is a room for guests|*spare room* 是客房
      necessary|booking or just turning up;what you really need for a trip;only buying what you need|necessary means needed; valuable means worth a lot|necessary 是必要的；valuable 是贵重的|valuable=valuable means worth a lot, not needed=valuable 是贵重的，不是必需的;worthless=worthless means worth nothing, not needed=worthless 是毫无价值，不是必需的|is it necessary · if necessary|opposite *unnecessary*|反义词 *unnecessary*
      value|the price a house could be sold for;good for money in a meal;honesty in a family|value is how much something is worth; wealth is all the money someone has|value 是价值；wealth 是财富|luxury/luxuries=a luxury is an expensive thing you don't need, not how much something is worth or a belief=luxury 是不必要的昂贵东西，不是价值或价值观;wealth=wealth is all the money a person has, not how much one thing is worth=wealth 是一个人拥有的全部钱财，不是一件东西值多少;fortunes=fortunes are large amounts of money, not beliefs=fortune 是一大笔钱，不是价值观|good value · family values|plural *values* means beliefs|复数 *values* 指价值观
      worth|a tiny coin collectors pay a lot for;a museum you won't regret;a better phone and the extra money|worth tells the value or that something is good enough; like means similar to|worth 是值得；like 是像|like=like means similar to, not having a value or being good enough to do=like 是像，不是值多少或值得;near=near means close to a place, not having a value=near 是在附近，不是值多少|worth a lot · worth visiting|*worth* is followed by an amount or an -ing word|*worth* 后接金额或 -ing 形式
      wealth|a family's money from oil;not as important as health;a country's money not shared equally|wealth is a lot of money; poverty is having very little|wealth 是财富；poverty 是贫穷|poverty=poverty is having very little money, not a large amount of it=poverty 是贫穷，不是很多钱;value=value is how much one thing is worth, not all the money someone has=value 是一件东西的价值，不是一个人所有的钱|great wealth · the wealth of a country|adjective *wealthy*: rich|形容词 *wealthy*：富有的
      average|ages added and divided;more or less than seven hours;taller than most women|the average is the sum divided by how many; the total is the sum|average 是平均数；total 是总数|total=the total is everything added together, not divided by how many=total 是总和，没有除以个数;minimum=the minimum is the smallest allowed, but some people sleep less=minimum 是最小值，但有人睡得更少;maximum=the maximum is the most possible, and no one is above it=maximum 是最大值，没人能超过它|on average · the average age|also an adjective: an average day|也是形容词：an average day
      double|one million to two million;50 to 100 dollars;1,000 then 2,000 then 4,000|to double is to become twice as big; to divide is to split into parts|double 是翻倍；divide 是分开|divide/divided/dividing=to divide is to split into parts, not to become twice as big=divide 是分成几份，不是翻倍;total/totaled/totaling=to total is to add up to a number, not to become twice as big=total 是合计，不是翻倍|double in size · prices doubled|also an adjective: a double room|也是形容词：a double room
      percent|half of 100 students;200 to 220 dollars;three liters in every hundred|percent means out of every hundred; a dozen is twelve|percent 是百分之……；dozen 是一打|dozen=a dozen is twelve things, not a number out of every hundred=dozen 是十二个，不是每一百中的几个;times=times shows how many times bigger, not a number out of every hundred=times 表示倍数，不是百分比|ten percent · fifty percent of|the sign is %|符号是 %
      total|hotel, food and flights added together;120 adults and 80 children;numbers added up|the total is everything added together; the average is the sum divided by how many|total 是总数；average 是平均数|average=an average is the sum divided by how many, not everything added together=average 是平均数，不是总和;minimum=a minimum is the smallest allowed, not everything added together=minimum 是最小值，不是总和;maximum=a maximum is the most allowed, not the number who really came=maximum 是最多允许的人数，不是实际来的人数|in total · a total of|verb too: the bill totaled 50 dollars|也是动词：the bill totaled 50 dollars
    `,
  },
});

const forms = vocabularyTopic({
  id: "a2-words-papers-and-forms",
  title: t("Papers and Forms", "文件和表格"),
  summary: t(
    "Copying, correcting and repeating; notes and instructions; calendars; forms, signing and stamps.",
    "抄写、改正和重复；笔记和说明；日历；表格、签名和邮票。",
  ),
  intro: t(
    "Read the **instructions**, fill in the **form**, **correct** any mistakes, then **sign** it at the bottom and put a **stamp** on the envelope. Mark the date on your **calendar** and make a **note** of it. These words help you deal with papers at school and in an office.",
    "先读 **instructions**（说明），填好 **form**（表格），**correct**（改正）错误，然后在底部 **sign**（签名），在信封上贴 **stamp**（邮票）。在 **calendar**（日历）上标出日期，再记个 **note**（便条）。这些词帮你处理学校和办公室里的文件。",
  ),
  prerequisites: ["a2-words-learning-and-truth"],
  words: [
    word(
      "copy copies copied copying",
      "to write or make something exactly the same as another thing",
      "抄写；复制",
      "{Copy} the new words into your notebook. | He {copied} his friend's homework word for word, and the teacher saw it.|corrected repeated | Can you make three {copies} of this page?|outlines notes",
      "correct repeat",
    ),
    word(
      "correct corrects corrected correcting",
      "to make something right; to mark the mistakes in a piece of work",
      "改正；批改",
      "The teacher {corrected} my spelling mistakes with a red pen, so now they are right.|copied repeated | Please {correct} me if I say something wrong. | Read your essay again and {correct} any mistakes so they are right.",
      "copy repeat",
    ),
    word(
      "instruction instructions",
      "words that tell you how to do something",
      "说明；指示",
      "Read the {instructions} that tell you how to use the machine before you turn it on.|notes outlines | Follow the teacher's {instructions} and do exactly what she says.|notes outlines | The {instructions} that tell you how to build the shelf are in English and Chinese.|notes outlines",
      "note outline",
    ),
    word(
      "note notes",
      "a few words you write down to help you remember",
      "笔记；便条",
      "Take {notes} during the lesson.|certificates deadlines | I left a {note} on the fridge for my mom. | Can I borrow your {notes} from yesterday's class?|certificates deadlines",
      "certificate deadline",
      "outline",
    ),
    word(
      "repeat repeats repeated repeating",
      "to say or do something again",
      "重复",
      "Could you {repeat} that, please? I didn't hear you. | Listen and {repeat} after me. | He had to {repeat} the year because he failed his exams.|copy correct",
      "copy correct",
    ),
    word(
      "calendar calendars",
      "a page or a list that shows the days, weeks and months of a year",
      "日历",
      "I marked her birthday on the {calendar}.|stapler drawer | Let me check my {calendar}. Yes, I'm free on Friday.|stapler stamp | We gave our clients {calendars} with a photo of the city for each month.|staplers invoices",
      "reminder memo",
    ),
    word(
      "form forms",
      "an official paper with spaces where you write information",
      "表格",
      "Please fill in this {form}.|stamp drawer | You can download the application {form} from our website.|stapler drawer | I had to fill in three {forms} at the bank.|staplers drawers",
      "document memo",
    ),
    word(
      "sign signs signed signing",
      "to write your name on something",
      "签名；签署",
      "Please {sign} here: write your name with this pen. | She {signed} the contract with a blue pen.|stamped folded | {Sign} your name on the line in your own handwriting.|Stamp Fold",
      "stamp fold",
    ),
    word(
      "stamp stamps",
      "a small piece of paper you stick on a letter to pay for the post; a tool that prints a mark",
      "邮票；图章",
      "I need a {stamp} for this letter to pay for the post.|memo signature | He collects {stamps} from all over the world.|memos invoices | The officer put a {stamp} in my passport.|memo drawer",
      "signature memo",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *fill in* a *form*, *take* *notes*, *follow* *instructions* and *sign* your name. Look at the verb before the gap.",
        "表格是 *fill in* a *form*，记笔记是 *take* *notes*，照说明做是 *follow* *instructions*，签名是 *sign* your name。看空格前的动词。",
      ),
      meaning: t(
        "To *copy* is to write the same words again, to *repeat* is to say or do something again, and to *correct* is to make it right. A *stamp* pays for a letter, or is a mark put on a paper.",
        "*copy* 是照着再写一遍，*repeat* 是再说或再做一遍，*correct* 是改正。*stamp* 是寄信用的邮票，或盖在文件上的章。",
      ),
      spell: t("*Calendar* ends in -ar, not -er, and *sign* has a silent g.", "*calendar* 以 -ar 结尾，不是 -er；*sign* 里的 g 不发音。"),
    },
    notes: `
      copy|new words into a notebook;a friend's homework word for word;three pages made the same|to copy is to make something exactly the same; to correct is to make it right|copy 是照抄、复制；correct 是改正|correct/corrected=correct means to make something right, not to write it exactly the same=correct 是改对，不是一模一样地照写;repeat/repeated=repeat means to say again, not to write down someone else's work=repeat 是再说一遍，不是抄别人的作业;outline/outlines=outline is a short plan of main points, not a page made exactly the same=outline 是要点提纲，不是一模一样的复印件;note/notes=note is a few words you write to remember, not a page made exactly the same=note 是为记住而写下的几个字，不是复印件|cop · y|copy, copies, copied: y to i|copy → copies → copied，y 变 i
      correct|spelling made right with a red pen;something said wrong;mistakes in an essay made right|to correct is to make something right; to repeat is to do it again|correct 是改正；repeat 是重复|copy/copied=copy means to write something again the same way, not to make the mistakes right=copy 是照样再写，不是把错改对;repeat/repeated=repeat means to say or do something again, not to make it right=repeat 是再做一遍，不是改对|cor · rect|double r; *correct* is also an adjective meaning right|双写 r；*correct* 也可作形容词“正确的”
      instruction|how to use a machine before turning it on;doing exactly what the teacher says;how to build a shelf in two languages|instructions tell you how to do something; notes are what you write to remember|instruction 是操作说明或指示；note 是自己写的笔记|note/notes=note is what you write to help you remember, not words that tell you how to do something=note 是帮自己记住的字，不是告诉你怎么做的说明;outline/outlines=outline is a short plan of main points, not words that tell you what to do=outline 是要点提纲，不是指示你做什么|in · struc · tion|usually plural: follow the instructions|常用复数：follow the instructions
      note|words written during the lesson;a message on the fridge for mom;yesterday's class written down|a note is a few words you write to remember; an instruction tells you what to do|note 是笔记、便条；instruction 是指示|certificate/certificates=certificate is an official paper that shows you passed, not words you write to remember=certificate 是证明通过的正式证书，不是为记住而写的字;deadline/deadlines=deadline is the last day to finish work, not words you write down=deadline 是完成作业的最后一天，不是写下的字|note|take notes · leave a note|take notes 是“记笔记”
      repeat|something not heard the first time;the teacher's words said back;a school year done again after failing|to repeat is to say or do again; to correct is to make something right|repeat 是重复；correct 是改正|copy=copy means to write down the same words, not to say or do something again=copy 是把字照抄下来，不是再说或再做一遍;correct=correct means to make something right, not to do it again the same way=correct 是改对，不是照原样再做一遍|re · peat|repeat after me · repeat a year|repeat after me 是“跟我读”
      calendar|a birthday marked;being free on Friday;a photo for each month|a calendar shows the days and months; a reminder helps you remember one thing|calendar 是日历；reminder 是提醒|stapler/staplers=a stapler joins paper, it does not show the days=stapler 是订书机，不显示日期;drawer=a drawer is a box in a desk, not a page of days=drawer 是抽屉，不是日历;stamp=a stamp goes on a letter, it does not show when you are free=stamp 是邮票，不显示你哪天有空;invoices=invoices are bills, not pages for each month=invoice 是账单，不是每月一页的日历|on the calendar · check my calendar|*-ar*, not *-er*|结尾是 *-ar*，不是 *-er*
      form|filling in;an application from a website;three at the bank|a form is a paper with spaces for information; a document is any official paper|form 是表格；document 是文件|stamp=a stamp goes on a letter, it has no spaces to fill in=stamp 是邮票，没有空格可填;drawer/drawers=a drawer is a box in a desk, not a paper you fill in=drawer 是抽屉，不是表格;stapler/staplers=a stapler joins paper, you cannot download it or fill it in=stapler 是订书机，不能下载或填写|fill in a form · an application form|also means shape or kind|也指形式、形状
      sign|writing your name with a pen;a contract;your own handwriting|to sign is to write your name on something; to stamp is to print a mark on it|sign 是签名；stamp 是盖章|stamp/stamped/Stamp=to stamp is to print a mark with a tool, not to write your name with a pen=stamp 是盖章，不是用笔写名字;fold/folded/Fold=to fold paper is to bend it, not to write your name=fold 是折叠，不是签名|sign here · sign a contract|silent *g*|*g* 不发音
      stamp|paying for the post;collecting from all over the world;a passport|a stamp pays for the post or is a printed mark; a signature is your written name|stamp 是邮票、图章；signature 是签名|memo/memos=a memo is a short office note, not something that pays for the post=memo 是便函，不能付邮费;signature=a signature is your written name, not something you stick on a letter=signature 是签名，不贴在信上;invoices=invoices are bills, people do not collect them from all over the world=invoice 是账单，不是收藏品;drawer=a drawer is a box in a desk, not a mark in a passport=drawer 是抽屉，不是护照上的章|a stamp for a letter · collect stamps|also a verb: to stamp|也是动词：盖章
    `,
  },
});

const eating = vocabularyTopic({
  id: "a2-words-eating-out-and-meeting-people",
  title: t("Eating Out and Meeting People", "外出吃饭和与人见面"),
  summary: t(
    "Menus, bills and serving; chopsticks; greeting people and conversations; accepting and refusing; situations.",
    "菜单、账单和上菜；筷子；打招呼和交谈；接受和拒绝；情况。",
  ),
  intro: t(
    "The waiter **greeted** us, gave us the **menu** and **served** the noodles with **chopsticks**. We had a long **conversation**, and when my friend offered to pay the **bill**, I **refused**, but she wouldn't **accept** no. These words help you eat out and talk with people.",
    "服务员 **greeted**（招呼）我们，递来 **menu**（菜单），**served**（上）了面条和 **chopsticks**（筷子）。我们进行了很长的 **conversation**（交谈）；朋友要付 **bill**（账单）时我 **refused**（拒绝）了，可她不 **accept**（接受）我的拒绝。这些词帮你外出吃饭、和人交谈。",
  ),
  prerequisites: ["a2-words-quantities"],
  words: [
    word(
      "bill bills",
      "a piece of paper that shows how much you must pay for a meal or a service",
      "账单",
      "Could we have the {bill}, please? We'd like to pay. | My dad always pays the whole {bill} for the meal when we eat out. | The {bill} for the dinner, with all the food and drinks, came to over a hundred dollars.",
      "menu tip",
    ),
    word(
      "chopsticks",
      "a pair of thin sticks used for eating, especially in East Asia",
      "筷子",
      "It took me a week to learn to hold two thin {chopsticks} in one hand. | In China, you should never stand your {chopsticks} up in your rice. | In East Asia, most people eat noodles with {chopsticks}, not with a fork.",
      "forks spoons",
    ),
    word(
      "menu menus",
      "a list of the food you can order in a restaurant",
      "菜单",
      "Can we see the {menu}, please? We'd like to order. | There are no vegetarian dishes on this restaurant's {menu}, so we'll eat somewhere else. | Prices on the {menu} include tax, so you know the cost before you order.",
      "recipe receipt",
    ),
    word(
      "serve serves served serving",
      "to give food or drinks to people at a meal",
      "上菜；供应",
      "Breakfast is {served} to hotel guests from seven to ten.|ordered cooked | The waiter {served} us our soup quickly.|ordered cooked | This café {serves} its customers the best coffee in town.|orders cooks",
      "order cook",
    ),
    word(
      "accept accepts accepted accepting",
      "to say yes to something that is offered",
      "接受",
      "She {accepted} the job offer at once and started work on Monday.|refused greeted | Please {accept} this small gift. | Do you {accept} credit cards, or can I only pay in cash?",
      "refuse greet",
    ),
    word(
      "conversation conversations",
      "a talk between two or more people",
      "谈话；对话",
      "I had a long {conversation} with my grandmother.|attitude opportunity | Our {conversation} was hard to hear in the noisy restaurant.|attitude situation | Our English teacher wants us to practice everyday {conversations}.|attitudes opportunities",
      "conservation invitation",
    ),
    word(
      "greet greets greeted greeting",
      "to say hello to someone or welcome them",
      "问候；迎接",
      'Our host {greeted} us at the door and said, "Welcome!"|refused ignored | In Japan, people often {greet} each other with a bow. | She {greets} every customer by name.|refuses ignores',
      "refuse ignore",
    ),
    word(
      "refuse refuses refused refusing",
      "to say no to something; to say you will not do something",
      "拒绝",
      'He {refused} to answer my question and said, "No comment."|agreed offered | I couldn\'t {refuse} such a kind invitation, so I said yes.|accept offer | The child {refuses} to eat vegetables and pushes the plate away.|agrees offers',
      "agree offer",
    ),
    word(
      "situation situations",
      "what is happening at a particular time and place",
      "情况；处境",
      "The {situation} is getting worse every day.|visitor reunion | What would you do in my {situation}?|visitor gossip | We practiced English for real-life {situations}, like ordering food.|visitors reunions",
      "station solution",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Accept* and *refuse* are opposites: you *accept* an offer when you say yes, and *refuse* when you say no. Look for clues like *at once* or *No comment*.",
        "*accept* 和 *refuse* 意思相反：说“好”是 *accept*，说“不”是 *refuse*。找 *at once* 或 *No comment* 这样的线索。",
      ),
      meaning: t(
        "The *menu* lists the food you can order, and the *bill* says how much you must pay. To *serve* is to bring food to people. A *situation* is all that is happening at one time.",
        "*menu* 列出能点的菜，*bill* 写着要付多少钱。*serve* 是给人上菜。*situation* 是某个时候的整体情况。",
      ),
      spell: t(
        "*Chopsticks* is *chop* + *sticks*, and *accept* has a double c: ac · cept.",
        "*chopsticks* 是 *chop* 加 *sticks*；*accept* 有两个 c：ac · cept。",
      ),
    },
    notes: `
      bill|paying at the end of the meal;the whole cost of eating out;all the food and drinks at a dinner|the bill is what you must pay; the menu is the list you order from|bill 是要付的账单；menu 是点菜的单子|menu=menu is the list of food you order from, not what you must pay at the end=menu 是点菜的单子，不是最后要付的钱;tip=tip is extra money you choose to give, not the whole cost of the food=tip 是自愿多给的钱，不是饭菜的全部费用|bill|double l; Americans also say *check* in a restaurant|双写 l；美国人在餐馆也说 *check*
      chopsticks|two thin sticks held in one hand;a pair stood up in rice in China;noodles eaten in East Asia without a fork|chopsticks are two thin sticks for eating; a fork has points on one handle|chopsticks 是两根细棍；fork 是一个柄上带齿|forks=forks are one handle with points, not a pair of thin sticks held in one hand=fork 是带齿的一个叉子，不是一只手拿的两根细棍;spoons=spoons are small bowls on a handle for soup, not a pair of thin sticks=spoon 是带柄的小勺，不是一对细棍|chop · sticks|always a pair: a pair of chopsticks, one chopstick|总是成双：a pair of chopsticks
      menu|what to order in a restaurant;the dishes this restaurant offers;prices before you order|a menu lists the food you can order; a receipt shows what you paid|menu 列出可点的菜；receipt 显示已付的钱|recipe=recipe tells you how to cook one dish, not the list of food a restaurant offers=recipe 讲一道菜怎么做，不是餐馆提供的菜单;receipt=receipt is the paper you get after you pay, not a list you read before you order=receipt 是付款后拿到的收据，不是点菜前看的单子|men · u|e said like *eh*; more than one: menus|e 读作 *eh*；复数是 menus
      serve|breakfast for guests in the dining room;soup from the waiter;the best coffee for a café's customers|to serve is to give food or drinks to people; to cook is to make the food hot and ready|serve 是给人上菜；cook 是做饭|order/ordered/orders=order means to ask for food you want, not to give it to the people eating=order 是点你想吃的，不是把菜端给用餐的人;cook/cooked/cooks=cook means to make food ready with heat, not to bring it to the people at the table=cook 是用火把饭做好，不是把菜端给桌上的人|serve|serve someone something · be served from seven to ten|serve sb sth；被动 be served
      accept|a job offer and work on Monday;a small gift;credit cards or only cash|to accept is to say yes to an offer; to refuse is to say no|accept 是接受；refuse 是拒绝|refuse/refused=to refuse is to say no, not yes to an offer=refuse 是拒绝，不是接受;greet/greeted=to greet is to say hello, not to say yes to an offer=greet 是打招呼，不是接受|accept an offer · accept a gift|*accept* is not *except*, which means but not|*accept* 不是 *except*（除了）
      conversation|a long talk with a grandmother;a noisy restaurant;everyday English|a conversation is a talk between people; a situation is what is happening|conversation 是谈话；situation 是情况|attitude/attitudes=an attitude is how you think, not a talk between people=attitude 是态度，不是谈话;opportunity/opportunities=an opportunity is a chance, not a talk between people=opportunity 是机会，不是谈话;situation=a situation is what is happening, not a talk between people=situation 是情况，不是谈话|have a conversation · a long conversation|*conversation* is not *conservation*, protecting nature|*conversation* 不是 *conservation*（保护自然）
      greet|a host saying "Welcome!";a bow in Japan;every customer by name|to greet is to say hello; to ignore is to pay no attention|greet 是问候；ignore 是不理睬|refuse/refused/refuses=to refuse is to say no, not to say hello and welcome=refuse 是拒绝，不是问候欢迎;ignore/ignored/ignores=to ignore is to pay no attention, not to say hello=ignore 是不理睬，不是问候|greet someone · greet with a smile|noun *greeting*|名词 *greeting*
      refuse|"No comment";a kind invitation answered yes;vegetables pushed away|to refuse is to say no; to agree is to say yes|refuse 是拒绝；agree 是同意|agree/agreed/agrees=to agree is to say yes, not no=agree 是同意，不是拒绝;offer/offered/offers=to offer is to ask if someone wants something, not to say no=offer 是主动提出，不是拒绝;accept=to accept an invitation is to say yes, but here you couldn't say no=accept 是接受；这里说的是没法拒绝|refuse to · refuse an invitation|noun *refusal*|名词 *refusal*
      situation|getting worse every day;in my place;ordering food in real life|a situation is what is happening; a visitor is a person who comes|situation 是情况；visitor 是来访者|visitor/visitors=a visitor is a person who comes to see you, not what is happening=visitor 是来访者，不是情况;reunion/reunions=a reunion is a meeting again, not what is happening=reunion 是重聚，不是情况;gossip=gossip is talk about people, not your position=gossip 是八卦，不是处境;solution=a solution is an answer to a problem, not what is happening=solution 是解决办法，不是处境|a difficult situation · in my situation|*situation* is not *station*|*situation* 不是 *station*
    `,
  },
});

const community = vocabularyTopic({
  id: "a2-words-growing-up-and-community",
  title: t("Growing Up and the Community", "成长和社区"),
  summary: t(
    "Birth, youth and death; teenage years and adults; the community, the public and the government; encouraging and taking action.",
    "出生、青年时代和死亡；青少年时期和成年人；社区、公众和政府；鼓励和采取行动。",
  ),
  intro: t(
    "From **birth** to **death**, we grow up in a **community**. In our **teenage** years, our parents **encourage** us; as **adults**, we can vote for the **government** and take **action** for the **public**. These words help you talk about growing up and the people around you.",
    "从 **birth**（出生）到 **death**（死亡），我们在 **community**（社区）中长大。在 **teenage**（十几岁的）年月里，父母 **encourage**（鼓励）我们；成为 **adults**（成年人）后，我们可以投票选 **government**（政府），为 **public**（公众）采取 **action**（行动）。这些词帮你谈论成长和身边的人。",
  ),
  prerequisites: ["a2-words-rules-and-leaders"],
  words: [
    word(
      "action actions",
      "something that you do, especially to solve a problem",
      "行动",
      "We need to take {action} and do something now, before it's too late. | Stop talking about the problem and start doing something: we need {action}! | The government's {actions}, the things it has done, have reduced pollution.|campaigns responsibilities",
      "campaign responsibility",
    ),
    word(
      "community communities",
      "the people who live in one area, or who share something",
      "社区；群体",
      "The whole {community}, all the people on our island, helped to clean the beach. | We have a strong {community} in our street: neighbors help each other. | A small {community} of people in the mountain villages was cut off by the floods.",
      "public government",
    ),
    word(
      "encourage encourages encouraged encouraging",
      "to give someone the confidence to do something; to make something more likely",
      "鼓励",
      "My teacher {encouraged} me to try the race and told me I could win.|persuaded banned | The city {encourages} people to use public transport with cheap tickets.|persuades bans | Low prices {encourage} people to buy more and make it more likely that they will.|persuade ban",
      "persuade ban",
    ),
    word(
      "government governments",
      "the group of people who rule a country",
      "政府",
      "The {government} of the country has promised to plant a million trees. | The {government} of Kenya has made a law that bans plastic bags. | The {government} plans to build more schools across the country.",
      "community public",
    ),
    word(
      "public",
      "for everyone; people in general",
      "公共的；公众",
      "The library is open to the {public}: anyone can go in. | Take {public} transport, such as buses and trains, instead of driving. | The park is a {public} place where everyone may go.",
      "community government",
    ),
    word(
      "adult adults",
      "a person who is fully grown",
      "成年人",
      "Tickets cost ten dollars for {adults} and five for children and teenagers.|teenagers ancestors | At eighteen, young people become {adults} and can vote.|teenagers ancestors | The film is not for children: it's for {adults} only, people over 18.|teenagers ancestors",
      "teenager ancestor",
    ),
    word(
      "birth births",
      "the time when a baby is born",
      "出生",
      "What is your date of {birth}? | She gave {birth} to twins. | The {birth} of their first child was the happiest day of their lives.",
      "death youth",
    ),
    word(
      "death deaths",
      "the end of a life",
      "死亡",
      "The {death} of his dog made him very sad.|birth youth | Smoking causes many early {deaths}.|births youths | She was with her grandmother until her {death}.|birth youth",
      "dead debt",
    ),
    word(
      "teenage",
      "between thirteen and nineteen years old, or for people of that age",
      "十几岁的；青少年的",
      "They have two {teenage} sons, aged 14 and 16. | Many {teenage} girls at high school read her books. | Her {teenage} years, from 13 to 19, were difficult.",
      "elderly adult",
      "teenager youth",
    ),
    word(
      "youth",
      "the time when someone is young",
      "青年时期；青春",
      "In his {youth}, he was a great runner.|birth funeral | She spent her {youth} in the countryside and moved to the city at 20. | The town built a new {youth} club for teenagers.",
      "birth retirement",
      "teenager teenage",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *take action*, and you *encourage* someone *to* do something. *Teenage* comes before a noun: *teenage sons*. Look at the words before and after the gap.",
        "采取行动是 *take action*；鼓励某人做某事是 *encourage* someone *to* do something。*teenage* 放在名词前：*teenage sons*。看空格前后的词。",
      ),
      meaning: t(
        "*Youth* is the time when you are young, and an *adult* is a person who is fully grown. The *public* is all the people, and the *government* is the group that runs a country.",
        "*youth* 是年轻的时候，*adult* 是成年人。*public* 是全体民众，*government* 是治理国家的一群人。",
      ),
      spell: t(
        "*Government* keeps the n of *govern*: gov-er-**n**-ment, and *encourage* has *courage* inside it.",
        "*government* 保留 *govern* 的 n：gov-er-**n**-ment；*encourage* 里面藏着 *courage*。",
      ),
    },
    notes: `
      action|doing something before it's too late;doing instead of talking;the things a government has done|action is something you do to solve a problem; responsibility is your duty|action 是行动；responsibility 是责任|campaign/campaigns=campaign is a whole plan of events, not simply doing something now=campaign 是整套计划活动，不是马上做点什么;responsibility/responsibilities=responsibility is a duty you have, not something you do=responsibility 是承担的职责，不是做的事|ac · tion|take action|take action 是“采取行动”
      community|all the people on our island;neighbors helping each other;villages cut off by floods|a community is the people who live in one area; the public is people in general|community 是社区群体；public 是大众|public=public is all people in general, not the people of one street or island=public 是所有大众，不是某条街或某个岛上的人;government=government rules a country, not the neighbors of one place=government 治理国家，不是一个地方的邻里|com · mu · ni · ty|double m; y to -ies for more than one|双写 m；复数 y 变 -ies
      encourage|a teacher saying I could win;cheap tickets for public transport;low prices that make buying more likely|to encourage is to give someone confidence or make something more likely; to ban is to forbid it|encourage 是鼓励；ban 是禁止|persuade/persuaded/persuades=persuade means to change someone's mind with reasons, not to give them confidence=persuade 是用理由改变别人想法，不是给人信心;ban/banned/bans=ban means to say something must not be done, the opposite of making it more likely=ban 是禁止，正好和鼓励相反|en · cour · age|encourage someone to do something|encourage sb to do
      government|a country's promise of a million trees;a law against plastic bags in Kenya;schools across the country|the government is the group that rules a country; a community is the people of one area|government 是政府；community 是社区居民|community=community is the people who live in one area, not the group that rules a country=community 是一个地方的居民，不是治理国家的群体;public=public is ordinary people in general, not the group that makes laws=public 是普通大众，不是制定法律的群体|gov · ern · ment|govern + -ment: keep the n|govern 加 -ment，保留 n
      public|a library anyone can go into;buses and trains;a park where everyone may go|public means for everyone; a community is the people of one place|public 是公共的、公众；community 是社区|community=community is the people of one area, not anyone at all=community 是一个地方的人，不是任何人都包括;government=government is the group that rules, not ordinary people in general=government 是治理者，不是普通大众|pub · lic|the public · public transport · in public|in public 是“公开地”
      adult|tickets for grown-ups, not children or teenagers;voting at eighteen;a film for over 18|an adult is a fully grown person; a teenager is 13 to 19|adult 是成年人；teenager 是青少年|teenager/teenagers=a teenager is 13 to 19, not fully grown and over 18=teenager 是十三到十九岁，不是十八岁以上的成年人;ancestor/ancestors=an ancestor lived long ago in your family, not a grown-up today=ancestor 是很久以前的祖先，不是现在的成年人|adults only · become an adult|stress on *a* or *dult*: both are used|重音在 *a* 或 *dult* 都可以
      birth|a date on a form;twins;the happiest day for new parents|birth is when a baby is born; death is the end of a life|birth 是出生；death 是死亡|death=death is the end of a life, not when a baby is born=death 是生命的结束，不是出生;youth=youth is the time when you are young, not the moment a baby is born=youth 是青年时期，不是出生那一刻;funeral=a funeral is a ceremony after someone dies, not when a baby is born=funeral 是葬礼，不是出生;retirement=retirement is when you stop working, not when a baby is born=retirement 是退休，不是出生|date of birth · give birth to|*birth* is not *birthday*, the same day every year|*birth* 不是 *birthday*（每年的生日）
      death|a dog that made him sad;early ones from smoking;with a grandmother until the end|death is the end of a life; birth is the start|death 是死亡；birth 是出生|birth/births=birth is the start of a life, not the end=birth 是生命的开始，不是结束;youth/youths=youth is the time when you are young, not the end of a life=youth 是青年时期，不是生命的结束|the death of · early deaths|adjective *dead*, verb *die*|形容词 *dead*，动词 *die*
      teenage|sons aged 14 and 16;girls at high school;the years from 13 to 19|teenage describes people aged 13 to 19; elderly describes old people|teenage 是十几岁的；elderly 是年长的|elderly=elderly means old, not aged 13 to 19=elderly 是年长的，不是十几岁;adult=adult means fully grown, not aged 13 to 19=adult 是成年的，不是十几岁|teenage years · a teenage boy|adjective; the person is a *teenager*|形容词；人叫 *teenager*
      youth|a great runner when young;the countryside until 20;a club for teenagers|youth is the time when you are young; retirement is when you stop working|youth 是青年时期；retirement 是退休|birth=birth is when a baby is born, not the years when you are young=birth 是出生，不是年轻的那些年;funeral=a funeral is after someone dies, not the time when you are young=funeral 是葬礼，不是青年时期;retirement=retirement is when you are old and stop working, not when you are young=retirement 是年老退休，不是年轻时|in his youth · a youth club|*youth* is not *truth*|*youth* 不是 *truth*
    `,
  },
});

const countries = vocabularyTopic({
  id: "a2-words-countries-and-directions",
  title: t("Countries and Directions", "国家和方向"),
  summary: t(
    "Nations, capitals and citizens; populations; foreign; north, south, east and west; blocks.",
    "国家、首都和公民；人口；外国的；北、南、东、西；街区。",
  ),
  intro: t(
    "Beijing is the **capital** of China, a **nation** with a **population** of over 1.4 billion. Harbin is in the **north**, Hainan in the **south**, and the sun rises in the **east**. These words help you talk about countries and where places are.",
    "北京是中国的 **capital**（首都），中国是一个 **population**（人口）超过 14 亿的 **nation**（国家）。哈尔滨在 **north**（北方），海南在 **south**（南方），太阳从 **east**（东方）升起。这些词帮你谈论国家和地方在哪儿。",
  ),
  prerequisites: ["a2-words-wars-and-disasters"],
  words: [
    word(
      "capital capitals",
      "the city where a country's government is",
      "首都",
      "Canberra is the {capital} of Australia. | Rome is one of the oldest {capitals} in Europe, and the Italian government works there.|continents regions | We spent two days in Beijing, the {capital}, before going north.",
      "continent region",
    ),
    word(
      "citizen citizens",
      "a person who belongs to a country and has rights there",
      "公民",
      "She was born in Spain, but she now has a French passport: she is a French {citizen}. | Every {citizen} has the right to vote. | The city asked its {citizens}, the people who live there, to save water.|tourists visitors",
      "tourist visitor",
    ),
    word(
      "foreign",
      "from or in another country",
      "外国的",
      "Besides your own, can you speak a {foreign} language? | I've never lived abroad in a {foreign} country. | I always exchange money before I travel to a {foreign} country.",
      "native bilingual",
    ),
    word(
      "nation nations",
      "a country and the people who live in it",
      "国家；民族",
      "When our country won, the whole {nation} celebrated together. | The United {Nations} was set up in 1945.|Regions Continents | Leaders of many {nations}, from Brazil to Japan, met in Geneva.|regions continents",
      "region continent",
    ),
    word(
      "population populations",
      "the number of people who live in a place",
      "人口",
      "China has a {population} of over 1.4 billion. | The {population} of the town has doubled in ten years. | In many countries, the {population} is getting older, with more people over sixty.",
      "nation citizen",
    ),
    word(
      "block blocks",
      "a group of buildings with streets on all sides; a large building of flats or offices",
      "街区；大楼",
      "The library is two {blocks} from here: cross two streets and it's on the left.|districts locations | Walk around the {block} and you'll see it. | They live in a tall apartment {block}.",
      "district location",
    ),
    word(
      "east",
      "the direction where the sun rises",
      "东；东方",
      "The sun rises in the {east}. | Shanghai is on the {east} coast of China, facing the Pacific Ocean. | Japan is to the {east} of China, across the sea, where the sun rises first.",
      "west north",
    ),
    word(
      "north",
      "the direction to your left when you face the sunrise; toward the top of a map",
      "北；北方",
      "Harbin is in the {north} of China, at the top of the map, and it's very cold in winter. | In spring, birds fly {north} from warm Africa to cooler Europe. | The North Pole is as far {north} as you can go.",
      "south east",
    ),
    word(
      "south",
      "the direction to your right when you face the sunrise; toward the bottom of a map",
      "南；南方",
      "Hainan is an island in the far {south} of China, where it is warm all year. | Many birds fly {south} to warmer places for the winter. | Australia is {south} of the equator.",
      "north west",
    ),
    word(
      "west",
      "the direction where the sun goes down",
      "西；西方",
      "The sun sets in the {west}. | Xinjiang and Tibet are in the {west} of China, on the left of the map. | We drove {west} toward the setting sun.",
      "east north",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Say *in the north of China*, but *fly north* with no *the*: after a verb of moving, *north*, *south*, *east* and *west* need no *the*. Look at the word before the gap.",
        "说 *in the north of China*，但 *fly north* 不加 *the*：在表示移动的动词后，*north*、*south*、*east*、*west* 不加 *the*。看空格前的词。",
      ),
      meaning: t(
        "A *nation* is a country and its people, and a *citizen* is one person who belongs to it. The *capital* is the city where the government works, and the *population* is how many people live in a place.",
        "*nation* 是一个国家及其人民，*citizen* 是属于这个国家的一个人。*capital* 是政府所在的城市，*population* 是一个地方住了多少人。",
      ),
      spell: t(
        "*Foreign* has a silent g: for-**eign**. *Capital* ends in -al.",
        "*foreign* 里的 g 不发音：for-**eign**。*capital* 以 -al 结尾。",
      ),
    },
    notes: `
      capital|Canberra in Australia;Rome with the Italian government;Beijing before going north|the capital is the city where the government is; a region is a large area|capital 是政府所在的城市；region 是一大片地区|continent/continents=continent is a huge land with many countries, not one city=continent 是包含许多国家的大陆，不是一座城市;region/regions=region is a large area with many towns, not the one city where the government works=region 是包含许多城镇的地区，不是政府所在的那座城市|cap · i · tal|-al at the end; *Capitol* with -ol is one building in Washington|结尾是 -al；带 -ol 的 *Capitol* 是华盛顿的一座建筑
      citizen|a French passport;the right to vote;the people who live in a city|a citizen belongs to a country and has rights there; a tourist only visits|citizen 是有权利的国民；tourist 只是游客|tourist/tourists=tourist is someone visiting for a short time, not someone who belongs to the country and votes there=tourist 是短期游玩的人，不是属于这个国家并有投票权的人;visitor/visitors=visitor is someone who comes for a short stay, not someone who belongs to the place=visitor 是短暂来访的人，不是属于这个地方的人|cit · i · zen|-zen at the end, said like *zun*|结尾 -zen 读作 *zun*
      foreign|a language besides your own;life abroad in another country;exchanging money before travel|foreign means from another country; native means from your own place|foreign 是外国的；native 是本地的、母语的|native=native means from your own place or since birth, the opposite of from another country=native 是本地的、与生俱来的，正好和外国的相反;bilingual=bilingual describes a person who speaks two languages, not a country or a language from abroad=bilingual 形容说两种语言的人，不是形容外国的国家或语言|for · eign|a silent g: for-**eign**|g 不发音：for-**eign**
      nation|the whole country celebrating;the United Nations of 1945;leaders from Brazil to Japan|a nation is a country and its people; a region is one part of a country|nation 是国家及其人民；region 是国家的一部分|region/regions=region is one part of a country or of the world, not a whole country with its own leaders=region 是国家或世界的一部分，不是有自己领导人的整个国家;continent/continents=continent is a huge area of land such as Asia with many countries, not one country=continent 是亚洲这样包含许多国家的大洲，不是一个国家|na · tion|the adjective is *national*, said with a short a|形容词 *national* 里 a 读短音
      population|over 1.4 billion people in China;a town that doubled in ten years;more people over sixty|population is the number of people in a place; a citizen is one person|population 是人口数量；citizen 是一个公民|nation=nation is a country itself, not the number of people in it=nation 是国家本身，不是那里的人数;citizen=citizen is one person, not the number of all the people in a place=citizen 是一个人，不是一个地方的总人数|pop · u · la · tion|a population of 20 million, with *of* before the number|a population of + 数字
      block|two streets to cross before the library;walking around a group of buildings;a tall building of flats|a block is a group of buildings with streets around it; a district is a whole area of a town|block 是四面有街道的一片楼；district 是城市的一整个区|district/districts=district is a whole large area of a town, not the buildings between two streets=district 是城市的一大片区域，不是两条街之间的一片楼;location/locations=location is any place where something is, not a group of buildings with streets around it=location 是任何东西所在的地方，不是被街道围起来的一片楼|block|ck at the end, as in *clock*|结尾是 ck，和 *clock* 一样
      east|where the sun rises;Shanghai's coast facing the Pacific;Japan across the sea where the sun rises first|east is where the sun rises; west is where it goes down|east 是日出的方向；west 是日落的方向|west=west is where the sun goes down, not where it comes up=west 是太阳落下的方向，不是升起的方向;north=north is toward the top of the map and the North Pole, not where the sun rises=north 指地图上方和北极，不是日出的方向|east|ea said like long e, as in *eat*|ea 读长音 e，和 *eat* 一样
      north|Harbin at the top of the map;birds flying from Africa to Europe;the North Pole|north is toward the top of a map; south is toward the bottom|north 指地图的上方；south 指下方|south=south is toward the bottom of the map, where it is warmer, the opposite way from the cold top=south 指地图下方、更暖的方向，与寒冷的上方相反;east=east is where the sun rises, to the right of the map, not toward the top=east 是日出的方向，在地图右边，不是上方|north|or said like *or*, and th at the end|or 读作 *or*，结尾是 th
      south|an island warm all year;birds going to warmer places for the winter;Australia below the equator|south is toward the bottom of a map; north is toward the top|south 指地图下方；north 指上方|north=north is toward the top of the map and the cold North Pole, not toward warm places=north 指地图上方和寒冷的北极，不是温暖的方向;west=west is where the sun goes down, to the left of the map, not toward the bottom=west 是日落的方向，在地图左边，不是下方|south|ou said like *ow*, and th at the end|ou 读作 *ow*，结尾是 th
      west|where the sun sets;Xinjiang and Tibet on the left of the map;driving toward the setting sun|west is where the sun goes down; east is where it comes up|west 是日落的方向；east 是日出的方向|east=east is where the sun comes up in the morning, not where it sets=east 是早上太阳升起的方向，不是落下的方向;north=north is toward the top of the map, not where the sun goes down=north 指地图上方，不是日落的方向|west|short e, and st at the end|短元音 e，结尾是 st
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [press, whatsNew, amounts, forms, eating, community, countries].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [press, whatsNew, amounts, forms, eating, community, countries].map((v) => v.batch);
