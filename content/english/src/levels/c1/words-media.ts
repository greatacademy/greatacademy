// C1 words of the media: how news is made and shown, and the words of fame and attention
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const news = vocabularyTopic({
  id: "c1-words-media-1",
  title: t("Media, 1", "媒体（一）"),
  summary: t(
    "How news is made and shown: journalism and newsworthy; a broadcaster, a newscast, a presenter and airtime; a broadsheet, footage, a roundup and a newsletter.",
    "新闻是怎样制作和播出的：新闻业和有新闻价值的；广播公司、新闻节目、主持人和播出时间；大报、影像片段、综述和简报。",
  ),
  intro: t(
    "**Journalism** is the work of finding and reporting the news, and a **newsworthy** event is interesting enough to report. A **broadcaster** runs radio or TV stations, a **newscast** is a news program, and a **presenter** introduces a show. **Airtime** is the time something gets on radio or TV. A **broadsheet** is a large, serious newspaper. **Footage** is film of an event, a **roundup** sums up the main stories, and a **newsletter** is a short report sent out regularly.",
    "**journalism**（新闻业）是发现和报道新闻的工作，**newsworthy**（有新闻价值的）事件值得报道。**broadcaster**（广播公司）经营电台或电视台，**newscast**（新闻节目）是播报新闻的节目，**presenter**（主持人）介绍节目。**airtime**（播出时间）是某样东西在电台或电视上占的时间。**broadsheet**（大报）是版面大、内容严肃的报纸。**footage**（影像片段）是拍下事件的影片，**roundup**（综述）概括主要新闻，**newsletter**（简报）是定期发出的简短通讯。",
  ),
  prerequisites: ["c1-words-stories-and-drama-2"],
  words: [
    word(
      "journalism",
      "the work of finding, writing and reporting the news",
      "新闻业；新闻工作",
      "She studied {journalism} and now writes for a newspaper.|footage airtime | Good {journalism} checks every fact before printing it.|footage airtime | He has worked in sports {journalism} for twenty years.|footage airtime",
      "journalist journal",
    ),
    word(
      "newsworthy",
      "interesting or important enough to be reported as news",
      "有新闻价值的",
      "A dog that could really talk would be very {newsworthy}.|tedious lackluster | Nothing {newsworthy} happened today, so the paper is thin.|backstage mythological | The editor decides which stories are {newsworthy} enough for the front page.|backstage mythological",
      "noteworthy newsy",
    ),
    word(
      "broadcaster broadcasters",
      "a company or person that sends out radio or TV programs",
      "广播公司；广播员",
      "The {broadcaster} will show the final live on Channel 2.|newsletter footage | The national {broadcaster} runs radio and TV stations.|newsletter broadsheet | {Broadcasters} paid a lot to show the Olympic Games.|Newsletters Broadsheets",
      "broadcast presenter",
    ),
    word(
      "newscast newscasts",
      "a news program on radio or TV",
      "新闻广播；新闻节目",
      "We watched the storm on the evening {newscast}.|broadsheet newsletter | The {newscast} opened with the election results.|broadsheet footage | Each {newscast} lasts thirty minutes.|broadsheet newsletter",
      "broadcast newspaper",
    ),
    word(
      "presenter presenters",
      "a person who introduces a radio or TV show",
      "（节目）主持人",
      "The {presenter} welcomed viewers to the quiz show.|potter screenwriter | She is a TV {presenter} on a children's program.|potter footage | The two {presenters} read the news in turns.|potters screenwriters",
      "present host",
    ),
    word(
      "broadsheet broadsheets",
      "a newspaper with large pages and serious news",
      "大报；大开张报纸",
      "A {broadsheet} is a large newspaper with serious news.|newscast footage | He reads a {broadsheet} on the train, folding its big pages.|newscast podcast | The story was on the front page of every {broadsheet}.|newscast footage",
      "tabloid broadside",
    ),
    word(
      "footage",
      "film of an event",
      "（影片的）片段；镜头",
      "The news showed {footage} of the flood.|newsletter broadsheet | Security cameras caught {footage} of the thief.|newsletter airtime | The film uses old {footage} from the 1960s.|newsletter airtime",
      "footstep film",
    ),
    word(
      "roundup roundups",
      "a short summary of the main news or events",
      "综述；摘要",
      "Here is our {roundup} of today's top stories.|footage airtime | The weekly sports {roundup} gives every result.|footage airtime | The magazine has a {roundup} of the year's best books.|footage airtime",
      "round summary",
    ),
    word(
      "newsletter newsletters",
      "a short report sent regularly to members or readers",
      "简报；通讯",
      "The school sends a {newsletter} to parents every month.|broadcaster footage | Sign up for our free email {newsletter}.|broadcaster footage | The club's {newsletter} lists all the events.|footage airtime",
      "newspaper letter",
    ),
    word(
      "airtime",
      "the time given to something on radio or TV",
      "播出时间",
      "The new song got lots of {airtime} on the radio.|footage journalism | Each party gets equal {airtime} before the election.|footage journalism | Advertisers pay for {airtime} during big matches.|journalism newsletters",
      "air time",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Journalism* is the work of reporting news, and a *newsworthy* event is worth reporting; a *broadcaster* runs stations, a *newscast* is a news show, and a *presenter* hosts it.",
        "*journalism* 是报道新闻的工作，*newsworthy* 的事件值得报道；*broadcaster* 经营电台电视台，*newscast* 是新闻节目，*presenter* 主持节目。",
      ),
      meaning: t(
        "*Airtime* is time on air; a *broadsheet* is a big serious paper; *footage* is film of events; a *roundup* sums up; a *newsletter* is sent regularly.",
        "*airtime* 是播出时间；*broadsheet* 是严肃的大报；*footage* 是事件的影像；*roundup* 是综述；*newsletter* 定期发出。",
      ),
      spell: t(
        "*Footage* has no s and no plural; *newscast*, *newsletter* and *airtime* are each one word.",
        "*footage* 不加 s，没有复数；*newscast*、*newsletter* 和 *airtime* 都是一个词。",
      ),
    },
    notes: `
      journalism|writing for a newspaper;checking every fact;sports for twenty years|journalism is the work; a journalist is the person|journalism 是新闻业；journalist 是记者|footage=you can't study, check facts as, or work in film of an event as a job=footage 是影像片段;airtime=time on the radio isn't a subject to study or a field to work in=airtime 是播出时间|work in journalism · sports journalism|*journal* gives *journalism*|*journal* 派生 *journalism*
      newsworthy|a talking dog;a thin paper;the front page|newsworthy is worth reporting; noteworthy is worth noticing|newsworthy 是有新闻价值的；noteworthy 是值得注意的|tedious=a talking dog wouldn't be boring=tedious 是乏味的;lackluster=a talking dog would be anything but dull=lackluster 是平淡无奇的;backstage=*nothing backstage happened* doesn't explain a thin paper, and editors don't choose front-page stories by that=backstage 是后台的;mythological=today's events and front-page stories don't come from myths=mythological 是神话的|newsworthy events · newsworthy enough|*news* + *worthy*|*news* 加 *worthy*
      broadcaster|the final live on Channel 2;radio and TV stations;paying to show the Olympics|a broadcaster sends out programs; a presenter is on them|broadcaster 是广播公司；presenter 是主持人|newsletter/Newsletters=a short printed report can't show a final live or run stations=newsletter 是简报;footage=film of an event can't show a final or decide anything=footage 是影像片段;broadsheet/Broadsheets=a newspaper doesn't run radio stations or show the Games on TV=broadsheet 是大报|a public broadcaster · the national broadcaster|*broadcast* gives *broadcaster*|*broadcast* 派生 *broadcaster*
      newscast|the storm in the evening;election results first;thirty minutes long|a newscast is on radio or TV; a newspaper is printed|newscast 是新闻节目；newspaper 是报纸|broadsheet=you read a newspaper, you don't watch it, and it doesn't last thirty minutes=broadsheet 是大报;newsletter=a short report sent by post or email isn't watched in the evening=newsletter 是简报;footage=*the footage opened with the election results* isn't a program=footage 是影像片段|the evening newscast · on the newscast|*news* + *cast*, as in *broadcast*|*news* 加 *cast*
      presenter|welcoming viewers to a quiz;a children's program;reading the news in turns|a presenter introduces a show; to present is to give or show|presenter 是主持人；present 是呈现、赠送|potter/potters=a potter makes pots, not welcomes viewers or reads the news=potter 是陶工;screenwriter/screenwriters=a screenwriter writes the words but isn't seen welcoming viewers=screenwriter 是编剧;footage=*a TV footage on a children's program* isn't a person=footage 是影像片段|a TV presenter · a news presenter|*present* + *-er*|*present* 加 *-er*
      broadsheet|a large paper with serious news;big pages on the train;every front page|a broadsheet is big and serious; a tabloid is small and full of gossip|broadsheet 是大报；tabloid 是小报|newscast=a news program isn't a paper with pages to fold or a front page=newscast 是新闻节目;footage=film isn't a newspaper with pages=footage 是影像片段;podcast=a podcast is listened to, it has no pages to fold=podcast 是播客|a serious broadsheet · broadsheet newspapers|*broad* + *sheet*|*broad* 加 *sheet*
      footage|a flood on the news;cameras and a thief;old film from the 1960s|footage is film of events; a photo is a single picture|footage 是影像片段；photo 是照片|newsletter=a short printed report isn't shown as moving pictures or caught by cameras=newsletter 是简报;broadsheet=the news doesn't show a newspaper of the flood=broadsheet 是大报;airtime=cameras don't catch time on air, and a film doesn't use old airtime=airtime 是播出时间|news footage · footage of|*footage* has no plural|*footage* 没有复数
      roundup|today's top stories;every sports result;the year's best books|a roundup sums up many things; a summary sums up one|roundup 是综述；summary 是摘要|footage=film doesn't list the top stories, results or books=footage 是影像片段;airtime=time on air isn't a summary of news or books=airtime 是播出时间|a news roundup · a roundup of|*round* + *up*|*round* 加 *up*
      newsletter|parents every month;signing up by email;a club's events|a newsletter is sent to members; a newspaper is sold to anyone|newsletter 是简报；newspaper 是报纸|broadcaster=a school doesn't send parents a TV company=broadcaster 是广播公司;footage=you don't sign up for film or read a list of events in it=footage 是影像片段;airtime=a club's time on air doesn't list events=airtime 是播出时间|a monthly newsletter · sign up for a newsletter|*news* + *letter*|*news* 加 *letter*
      airtime|a song on the radio;equal time before an election;paying during big matches|airtime is time on air; footage is the film itself|airtime 是播出时间；footage 是影像片段|footage=a song on the radio has no film=footage 是影像片段;journalism=parties and advertisers get time on air, not a profession=journalism 是新闻业;newsletters=advertisers don't buy printed reports during matches=newsletter 是简报|get airtime · equal airtime|*air* + *time*|*air* 加 *time*
    `,
  },
});

const fame = vocabularyTopic({
  id: "c1-words-media-2",
  title: t("Media, 2", "媒体（二）"),
  summary: t(
    "Fame and attention: publicize, popularize and popularity; an icon, idolize and a fanbase; a scandal, hype, stardom and the limelight.",
    "名气与关注：宣传、普及和受欢迎；偶像、崇拜和粉丝群；丑闻、炒作、明星地位和公众瞩目。",
  ),
  intro: t(
    "To **publicize** something is to tell many people about it, and to **popularize** it is to make many people like it. **Popularity** is being liked by many. An **icon** is a famous symbol, or a small picture you click, and to **idolize** someone is to admire them too much. A star's **fanbase** is all their fans. A **scandal** is an event that shocks people, and **hype** is talk that makes something seem better than it is. **Stardom** is being a star, and someone in the **limelight** gets a lot of public attention.",
    "**publicize**（宣传）是告诉很多人某件事，**popularize**（普及）是让很多人喜欢它。**popularity**（受欢迎）是被很多人喜爱。**icon**（偶像；图标）是著名的象征，或者你点击的小图片，**idolize**（崇拜）是过分仰慕某人。明星的 **fanbase**（粉丝群）是他所有的粉丝。**scandal**（丑闻）是令人震惊的事，**hype**（炒作）是把东西说得比实际更好的宣传。**stardom**（明星地位）是成为明星，处在 **limelight**（公众瞩目）中的人受到大量公众关注。",
  ),
  prerequisites: ["c1-words-media-1"],
  words: [
    word(
      "publicize publicizes publicized publicizing publicise publicised",
      "to tell many people about something",
      "宣传；广告",
      "They put up posters to {publicize} the concert.|idolize censor | The charity {publicized} its work on social media.|idolized censored | The singer used her fame to {publicize} the problem of plastic waste.|idolize censor",
      "public advertise",
    ),
    word(
      "popularize popularizes popularized popularizing popularise popularised",
      "to make something liked or known by many people",
      "普及；使流行",
      "The TV show {popularized} cooking at home: soon everyone was trying it.|censored idolized | Who {popularized} jeans as everyday clothes?|censored idolized | Scientists who {popularize} science write books for everyone.|censor idolize",
      "popular publicize",
    ),
    word(
      "popularity",
      "the state of being liked by many people",
      "受欢迎；普及",
      "The band's {popularity} grew after their first hit.|notoriety unpopularity | Cycling is growing in {popularity} in the city.|notoriety unpopularity | The game's {popularity} surprised even its makers.|notoriety unpopularity",
      "population fame",
    ),
    word(
      "icon icons",
      "a famous person or thing that stands for an idea; a small picture you click on a screen",
      "偶像；象征；图标",
      "She became a fashion {icon} in the 1960s.|scandal fanbase | Click the {icon} to open the app.|scandal hype | The panda is the {icon} of the wildlife charity.|scandal hype",
      "idol image",
    ),
    word(
      "idolize idolizes idolized idolizing idolise idolised",
      "to admire someone very much, often too much",
      "崇拜；把……当偶像",
      "Young fans {idolize} the football star and copy his haircut.|censor adorn | As a boy, he {idolized} his older brother.|censored adorned | Don't {idolize} anyone: everyone makes mistakes.|censor adorn",
      "idol idealize",
    ),
    word(
      "fanbase fanbases",
      "all the fans of a person, team or thing",
      "粉丝群；支持者群体",
      "The band has a huge {fanbase} in Japan.|limelight stardom | Her {fanbase} grew quickly online.|limelight icon | The club's loyal {fanbase} fills the stadium every week.|limelight stardom",
      "fan base",
    ),
    word(
      "scandal scandals",
      "an event that shocks people because it is wrong or dishonest",
      "丑闻；丑事",
      "The {scandal} ended the minister's career.|icon fanbase | There was a {scandal} when the judges were caught cheating.|hype limelight | The newspapers love a good {scandal}.|fanbase limelight",
      "scandalous rumor",
    ),
    word(
      "hype hyped",
      "talk that makes something seem better or more important than it is",
      "炒作；大肆宣传",
      "After all the {hype}, the film was a letdown.|icon fanbase | Don't believe the {hype}: the phone isn't that special.|icon fanbase | The new game was {hyped} for months before it came out.|idolized censored",
      "hyper advertising",
    ),
    word(
      "stardom",
      "the state of being a famous star",
      "明星地位；明星身份",
      "The singer shot to {stardom} after one song.|scandal fanbase | Few child actors handle {stardom} well.|hype icon | Her path to {stardom} began in a school play.|scandal icon",
      "star fame",
    ),
    word(
      "limelight",
      "the center of public attention",
      "公众注意的中心",
      "He enjoys being in the {limelight} and loves cameras.|fanbase hype | She prefers to stay out of the {limelight}.|fanbase hype | After the win, the small team was suddenly in the {limelight}.|fanbase icon",
      "spotlight light",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *publicize* is to tell many people; to *popularize* is to make many like it; *popularity* is being liked; an *icon* is a symbol; to *idolize* is to admire too much.",
        "*publicize* 是告诉很多人；*popularize* 是让很多人喜欢；*popularity* 是受欢迎；*icon* 是象征；*idolize* 是过分仰慕。",
      ),
      meaning: t(
        "A *fanbase* is all the fans; a *scandal* shocks; *hype* overpraises; *stardom* is being a star; the *limelight* is public attention.",
        "*fanbase* 是全部粉丝；*scandal* 令人震惊；*hype* 是过度吹捧；*stardom* 是明星地位；*limelight* 是公众关注。",
      ),
      spell: t(
        "*Publicize*, *popularize* and *idolize* end in *-ise* in British English; *stardom* has one r.",
        "*publicize*、*popularize* 和 *idolize* 英式拼作 *-ise*；*stardom* 只有一个 r。",
      ),
    },
    notes: `
      publicize|posters for a concert;a charity on social media;the problem of plastic waste|publicize is to make known; advertise is to pay to sell|publicize 是宣传；advertise 是做广告|idolize/idolized=you don't put up posters to worship a concert or admire a problem too much=idolize 是崇拜;censor/censored=posters and social media spread news, they don't hide it=censor 是审查|publicize an event · widely publicized|*public* gives *publicize*|*public* 派生 *publicize*
      popularize|cooking at home;jeans as everyday clothes;science for everyone|popularize is to make liked by many; publicize is to make known|popularize 是普及；publicize 是宣传|censored/censor=hiding cooking, jeans or science doesn't make everyone try them=censor 是审查;idolized/idolize=you admire people, and admiring jeans doesn't make them everyday clothes=idolize 是崇拜|popularize science · popularized by|*popular* gives *popularize*|*popular* 派生 *popularize*
      popularity|a band after its first hit;cycling in the city;surprising makers|popularity is being liked; fame is being known|popularity 是受欢迎；fame 是名气|notoriety=a hit song or a game people enjoy brings good fame, not fame for something bad=notoriety 是恶名;unpopularity=a hit doesn't make people dislike a band=unpopularity 是不受欢迎|grow in popularity · gain popularity|*popular* gives *popularity*|*popular* 派生 *popularity*
      icon|fashion in the 1960s;clicking to open an app;the panda of a charity|an icon stands for something; an idol is someone people admire|icon 是象征、图标；idol 是偶像|scandal=a shocking event isn't something you click or a symbol of a charity=scandal 是丑闻;fanbase=a person doesn't become all the fans of fashion=fanbase 是粉丝群;hype=you can't click talk, and a panda isn't overpraise=hype 是炒作|a fashion icon · click the icon|*icon* gives *iconic*|*icon* 派生 *iconic*
      idolize|fans copying a haircut;a boy and his older brother;everyone makes mistakes|idolize is to admire too much; idealize is to see as perfect|idolize 是崇拜；idealize 是理想化|censor/censored=fans copying a haircut don't hide the star, and a boy doesn't cut parts out of his brother=censor 是审查;adorn/adorned=fans don't decorate the star, and *don't adorn anyone* doesn't fit mistakes=adorn 是装饰|idolize a star · idolized by fans|*idol* gives *idolize*|*idol* 派生 *idolize*
      fanbase|huge in Japan;growing online;filling a stadium|a fanbase is all the fans; a fan is one person|fanbase 是粉丝群；fan 是一个粉丝|limelight=attention can't be huge in a country or fill a stadium with people=limelight 是公众瞩目;stardom=being a star isn't the people who fill a stadium=stardom 是明星地位;icon=a symbol doesn't grow online like a crowd of fans=icon 是偶像|a loyal fanbase · a huge fanbase|*fan* + *base*, also *fan base*|*fan* 加 *base*，也写作 *fan base*
      scandal|ending a career;judges caught cheating;newspapers' favorite|a scandal is shocking and wrong; a rumor may not be true|scandal 是丑闻；rumor 是谣言|icon=a famous symbol doesn't end a career=icon 是偶像;fanbase=fans don't end a career, and newspapers don't *love a good fanbase*=fanbase 是粉丝群;hype=cheating judges cause shock, not overpraise=hype 是炒作;limelight=*there was a limelight* isn't English=limelight 是公众瞩目|a political scandal · cause a scandal|*scandal* gives *scandalous*|*scandal* 派生 *scandalous*
      hype|a letdown after all the talk;a phone that isn't special;months before a game came out|hype overpraises; advertising pays to sell|hype 是炒作；advertising 是广告|icon=*after all the icon* isn't English, and a letdown follows talk, not a symbol=icon 是偶像;fanbase=you don't *believe the fanbase*=fanbase 是粉丝群;idolized=a game isn't admired like a person for months before anyone sees it=idolize 是崇拜;censored=a game hidden for months isn't being talked up=censor 是审查|all the hype · hyped up|*hype* is short for *hyperbole*|*hype* 是 *hyperbole* 的缩写
      stardom|one song;child actors;a school play|stardom is being a star; fame is being known|stardom 是明星地位；fame 是名气|scandal=one song doesn't shoot someone to a shocking event, and a school play isn't a path to one=scandal 是丑闻;fanbase=you don't *shoot to* your fans=fanbase 是粉丝群;hype=child actors handle being stars, not talk=hype 是炒作;icon=you don't *handle icon* or walk a path to it=icon 是偶像|rise to stardom · shoot to stardom|*star* + *-dom*, one r|*star* 加 *-dom*，一个 r
      limelight|loving cameras;staying out of attention;a small team after a win|the limelight is public attention; a spotlight is a stage light|limelight 是公众瞩目；spotlight 是聚光灯|fanbase=you can't be *in the fanbase* and love cameras=fanbase 是粉丝群;hype=you stay out of attention, not out of talk=hype 是炒作;icon=a small team can't be inside a symbol=icon 是偶像|in the limelight · out of the limelight|*lime* + *light*, from old theater lamps|*lime* 加 *light*，源于旧时剧场灯
    `,
  },
});

/** topics are the word topics of the media. */
export const topics: readonly TopicDef[] = [news, fame].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [news, fame].map((v) => v.batch);
