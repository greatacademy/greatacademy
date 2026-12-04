// C1 words of taste and style: how things look in fashion and design, and the impressions things
// make (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const fashion = vocabularyTopic({
  id: "c1-words-taste-and-style-1",
  title: t("Taste and style, 1", "品味与风格（一）"),
  summary: t(
    "Fashion and taste: tasteful and tasteless; stylish, chic, trendy and glamorous; retro and vintage; unfashionable and dated.",
    "时尚与品味：有品味的和低俗的；时髦的、雅致的、流行的和光彩照人的；复古的和老式经典的；过时的和陈旧的。",
  ),
  intro: t(
    "Something **tasteful** is pleasant and well chosen, and something **tasteless** is ugly, rude or has no flavor. **Stylish** and **chic** clothes look smart and fashionable, **trendy** things are popular right now, and a **glamorous** life is exciting and full of beautiful things. A **retro** design copies the style of the past, while a **vintage** dress really comes from the past. **Unfashionable** things are not popular now, and a **dated** room looks old-fashioned.",
    "**tasteful**（有品味的）东西令人愉快、选得恰当，**tasteless**（低俗的；无味的）东西难看、粗俗或没有味道。**stylish**（时髦的）和 **chic**（雅致的）衣服看起来漂亮又时尚，**trendy**（流行的）东西眼下很受欢迎，**glamorous**（光彩照人的）生活激动人心、充满美好事物。**retro**（复古的）设计模仿过去的风格，而 **vintage**（老式经典的）连衣裙真的来自过去。**unfashionable**（不时髦的）东西现在不受欢迎，**dated**（过时的）房间看起来很老式。",
  ),
  prerequisites: ["c1-words-sport-and-leisure-2"],
  words: [
    word(
      "tasteful tastefully",
      "pleasant, simple and well chosen",
      "有品味的；雅致的",
      "She wore a {tasteful} dress, simple and elegant.|tasteless tacky | The room is {tasteful}: simple furniture and soft colors.|tasteless tacky | It was a {tasteful} wedding, quiet and not showy.|tasteless glamorous",
      "tasty tasteless",
    ),
    word(
      "tasteless",
      "ugly or rude, showing bad judgment; having no flavor",
      "低俗的；无味的",
      "It was a {tasteless} joke about a sad accident.|tasteful stylish | The soup was {tasteless}; it needed salt.|tasteful stylish | Gold taps in a tiny bathroom look {tasteless}.|tasteful understated",
      "tasteful bland",
    ),
    word(
      "stylish stylishly",
      "fashionable and attractive",
      "时髦的；有型的",
      "She always looks {stylish} in her smart coat.|dated unfashionable | The café has a {stylish} new design.|dated unfashionable | He drives a {stylish} little car.|dated dowdy",
      "style styled",
    ),
    word(
      "chic",
      "fashionable and elegant in a simple way",
      "别致的；雅致时髦的",
      "Paris is famous for {chic} women in simple black clothes.|dowdy dated | The shop sells {chic} handbags.|dowdy unfashionable | Her flat is small but {chic}.|dowdy dated",
      "cheap sheikh",
    ),
    word(
      "trendy trendier trendiest",
      "very fashionable and popular right now",
      "时髦的；新潮的",
      "That café is {trendy}: all the young people go there.|unfashionable dated | He wears {trendy} sneakers that everyone wants this year.|dated unfashionable | Bubble tea became {trendy} a few years ago.|antiquated dated",
      "trend tidy",
    ),
    word(
      "glamorous",
      "exciting and attractive, full of beautiful and expensive things",
      "富有魅力的；光彩照人的",
      "The film star lived a {glamorous} life of parties and jewels.|drab dowdy | She looked {glamorous} in a long silver dress.|drab dowdy | Being a pilot sounds {glamorous}, but it is hard work.|drab dowdy",
      "glamour amorous",
    ),
    word(
      "retro",
      "copying the style of the recent past",
      "复古的；怀旧的",
      "The diner has a {retro} 1950s look.|trendy futuristic | She loves {retro} clothes in the style of the 1970s.|futuristic modern | {Retro} games copy the look of old arcade machines.|Futuristic Modern",
      "vintage retreat",
    ),
    word(
      "vintage",
      "old and of good quality, really from an earlier time",
      "老式经典的；古董的",
      "She found a {vintage} dress from the 1940s in a little shop.|modern futuristic | He collects {vintage} cars from the 1930s.|modern futuristic | The museum shows {vintage} posters printed a hundred years ago.|modern futuristic",
      "retro antique",
    ),
    word(
      "unfashionable",
      "not popular or fashionable at the moment",
      "不时髦的；过时的",
      "Those shoes are {unfashionable} now; nobody wears them.|trendy stylish | It's {unfashionable} to like that old band, but I do.|trendy stylish | The {unfashionable} part of town has cheap rents.|trendy chic",
      "fashionable unpopular",
    ),
    word(
      "dated",
      "old-fashioned, belonging to an earlier time",
      "过时的；陈旧的",
      "The kitchen looks {dated}, with its 1980s cupboards.|trendy stylish | The film's special effects seem {dated} today.|trendy futuristic | His ideas about what girls and boys can do are very {dated}.|trendy chic",
      "date outdated",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Tasteful* is well chosen and *tasteless* is ugly or has no flavor; *stylish* and *chic* look smart, *trendy* is popular now, and *glamorous* is exciting and beautiful.",
        "*tasteful* 是选得恰当，*tasteless* 是难看或无味；*stylish* 和 *chic* 看起来漂亮，*trendy* 是眼下流行，*glamorous* 是光彩照人。",
      ),
      meaning: t(
        "*Retro* copies the past, *vintage* really comes from it; *unfashionable* things aren't popular now, and *dated* things look old-fashioned.",
        "*retro* 模仿过去，*vintage* 真的来自过去；*unfashionable* 的东西现在不流行，*dated* 的东西看起来老式。",
      ),
      spell: t(
        "*Chic* is SHEEK, not *cheap*; *glamorous* drops the u of *glamour*; *tasteful* has one l.",
        "*chic* 读 SHEEK，不是 *cheap*；*glamorous* 去掉了 *glamour* 的 u；*tasteful* 只有一个 l。",
      ),
    },
    notes: `
      tasteful|a simple, elegant dress;simple furniture and soft colors;a quiet wedding|tasteful is well chosen; tasty is good to eat|tasteful 是有品味的；tasty 是好吃的|tasteless=a simple, elegant dress or room shows good judgment, not bad=tasteless 是低俗的;tacky=cheap-looking and showy isn't simple and soft=tacky 是俗气的;glamorous=a wedding that isn't showy isn't full of jewels and glamour=glamorous 是光彩照人的|tastefully decorated · a tasteful choice|*taste* + *-ful*, one l|*taste* 加 *-ful*，一个 l
      tasteless|a joke about a sad accident;soup that needs salt;gold taps in a tiny bathroom|tasteless is rude, ugly or has no flavor; bland has little flavor|tasteless 是低俗的、无味的；bland 是清淡无味的|tasteful=a joke about a sad accident shows bad judgment, and soup that needs salt isn't well chosen=tasteful 是有品味的;stylish=soup isn't fashionable, and a rude joke isn't smart-looking=stylish 是时髦的;understated=gold taps are showy, the opposite of quiet and held back=understated 是低调的|a tasteless joke · tasteless food|*taste* + *-less*|*taste* 加 *-less*
      stylish|a smart coat;a café's new design;a little car|stylish is fashionable; styled means arranged|stylish 是时髦的；styled 是被造型的|dated=a smart coat and a new design aren't old-fashioned=dated 是过时的;unfashionable=*always looks unfashionable in her smart coat* doesn't fit smart=unfashionable 是不时髦的;dowdy=a dull, old-looking car isn't stylish=dowdy 是土气的|look stylish · stylishly dressed|*style* + *-ish*|*style* 加 *-ish*
      chic|simple black clothes in Paris;handbags;a small flat|chic is elegant and simple; cheap is low in price|chic 是雅致时髦的；cheap 是便宜的|dowdy=Paris isn't famous for dull, plain clothes, and *small but dowdy* has the wrong contrast=dowdy 是土气的;dated=a famous style of Paris isn't old-fashioned, and *small but dated* misses the praise=dated 是过时的;unfashionable=a shop known for handbags doesn't sell them as unpopular=unfashionable 是不时髦的|effortlessly chic · a chic café|*chic* is SHEEK, from French|*chic* 读 SHEEK，来自法语
      trendy|young people at a café;sneakers everyone wants;bubble tea|trendy is popular now; a trend is what is popular|trendy 是新潮的；trend 是潮流|unfashionable=a café all the young people go to is popular, not unpopular=unfashionable 是不时髦的;dated=sneakers everyone wants this year aren't old-fashioned=dated 是过时的;antiquated=bubble tea didn't become very old a few years ago=antiquated 是陈旧的|a trendy café · trendy clothes|*trend* + *-y*|*trend* 加 *-y*
      glamorous|parties and jewels;a long silver dress;a job that sounds exciting|glamorous is exciting and beautiful; glamour is the noun|glamorous 是光彩照人的；glamour 是名词|drab=a life of parties and jewels isn't dull and gray=drab 是单调的;dowdy=a long silver dress isn't plain and old-fashioned, and *sounds dowdy, but hard work* has no contrast=dowdy 是土气的|a glamorous life · look glamorous|*glamour* drops the u in *glamorous*|*glamorous* 去掉了 *glamour* 的 u
      retro|a 1950s look;in the style of the 1970s;old arcade machines|retro copies the past; vintage is really from the past|retro 是复古的；vintage 是老式经典的|trendy=a café can be trendy, but *trendy 1950s look* misses that it copies the past=trendy 是新潮的;futuristic/Futuristic=futuristic looks like the future, not the 1950s or old arcades=futuristic 是未来派的;modern/Modern=modern is of today, not copying the 1970s or old machines=modern 是现代的|a retro look · retro style|*retro* comes from *retrospective*|*retro* 来自 *retrospective*
      vintage|a dress from the 1940s;cars from the 1930s;posters a hundred years old|vintage really comes from the past; antique is usually over a hundred years old|vintage 是老式经典的；antique 是古董的|modern=something from the 1940s or a hundred years ago isn't modern=modern 是现代的;futuristic=old cars and posters don't look like the future=futuristic 是未来派的|vintage clothes · a vintage car|*vintage* first meant the year a wine was made|*vintage* 原指葡萄酒的酿造年份
      unfashionable|shoes nobody wears;liking an old band;cheap rents|unfashionable is not in fashion; unpopular is not liked|unfashionable 是不时髦的；unpopular 是不受欢迎的|trendy=shoes nobody wears aren't popular now, and *trendy, but I do* has the wrong contrast=trendy 是新潮的;stylish=shoes that nobody wears aren't fashionable and attractive=stylish 是时髦的;chic=a chic part of town wouldn't have cheap rents=chic 是雅致时髦的|unfashionable clothes · deeply unfashionable|*un-* + *fashionable*|*un-* 加 *fashionable*
      dated|1980s cupboards;special effects today;old ideas about girls and boys|dated is old-fashioned; outdated is no longer useful or true|dated 是过时的；outdated 是过时无用的|trendy=1980s cupboards and old ideas aren't the fashion now=trendy 是新潮的;stylish=a kitchen with 1980s cupboards isn't up to date=stylish 是时髦的;futuristic=old special effects don't look like the future=futuristic 是未来派的;chic=old ideas about girls and boys aren't elegant=chic 是雅致时髦的|look dated · a dated idea|*date* gives *dated*|*date* 派生 *dated*
    `,
  },
});

const impressions = vocabularyTopic({
  id: "c1-words-taste-and-style-2",
  title: t("Taste and style, 2", "品味与风格（二）"),
  summary: t(
    "The impressions things make: sentimental, fanciful and quirky; a novelty and nondescript; uninspiring, uplifting and inspirational; atmospheric and panoramic.",
    "事物给人的印象：多愁善感的、异想天开的和古怪有趣的；新奇事物和毫无特色的；乏味的、振奋人心的和鼓舞人心的；有氛围的和全景的。",
  ),
  intro: t(
    "A **sentimental** person is moved by memories, and a **sentimental** film tries too hard to make you cry. A **fanciful** idea comes from the imagination, and a **quirky** café is strange in a nice way. A **novelty** is something new and unusual. Something **nondescript** has nothing special about it, and an **uninspiring** speech is dull. An **uplifting** song makes you feel hopeful, and an **inspirational** teacher makes you want to do better. An **atmospheric** place has a strong mood, and a **panoramic** view shows a wide area.",
    "**sentimental**（多愁善感的）人容易被回忆打动，**sentimental**（煽情的）电影刻意让人流泪。**fanciful**（异想天开的）想法来自想象，**quirky**（古怪有趣的）咖啡馆奇特得可爱。**novelty**（新奇事物）是新鲜而不寻常的东西。**nondescript**（毫无特色的）东西一点也不特别，**uninspiring**（乏味的）演讲平淡无奇。**uplifting**（振奋人心的）歌曲让人充满希望，**inspirational**（鼓舞人心的）老师让你想做得更好。**atmospheric**（有氛围的）地方气氛浓厚，**panoramic**（全景的）景色能看到广阔的地区。",
  ),
  prerequisites: ["c1-words-taste-and-style-1"],
  words: [
    word(
      "sentimental",
      "moved by feelings and memories; trying too hard to make people feel sad or tender",
      "感伤的；多愁善感的",
      "She keeps the old toy for {sentimental} reasons.|panoramic atmospheric | The film is too {sentimental}: every scene tries to make you cry.|uninspiring nondescript | He gets {sentimental} when he looks at old photos.|panoramic nondescript",
      "sensible sensitive",
    ),
    word(
      "fanciful",
      "coming from the imagination rather than from facts",
      "异想天开的；奇特的",
      "The story is {fanciful}: talking cats run the city.|nondescript panoramic | His plan to build a house on the moon is rather {fanciful}.|nondescript atmospheric | The castle has {fanciful} towers like a fairy tale.|nondescript uninspiring",
      "fancy fanatical",
    ),
    word(
      "quirky",
      "strange or unusual in an interesting way",
      "古怪有趣的；离奇的",
      "She has a {quirky} sense of humor that surprises everyone.|nondescript uninspiring | The café is full of {quirky} things, like a bicycle on the ceiling.|nondescript panoramic | He drives a {quirky} little car painted like a ladybird.|nondescript uninspiring",
      "quick quirk",
    ),
    word(
      "novelty novelties",
      "the quality of being new and unusual; a new, unusual thing; a small, cheap fun object",
      "新奇；新奇事物；小玩意",
      "The {novelty} of the new phone soon wore off.|fanbase limelight | Snow is a {novelty} for children who live near the equator.|fanbase limelight | The shop sells {novelty} mugs shaped like cats.|fanbase limelight",
      "novel nobility",
    ),
    word(
      "nondescript",
      "having nothing special or interesting about it",
      "毫无特色的；平淡无奇的",
      "He lives in a {nondescript} gray building that nobody notices.|quirky panoramic | The thief wore {nondescript} clothes so that no one would remember him.|quirky glamorous | The town is {nondescript}, with nothing special to see.|quirky atmospheric",
      "describe ordinary",
    ),
    word(
      "uninspiring",
      "dull, not making people feel interested or excited",
      "乏味的；不鼓舞人心的",
      "The team's performance was {uninspiring}, and they lost.|inspirational refreshing | The food was {uninspiring}: plain rice and cold beans.|refreshing fanciful | The speech was long and {uninspiring}.|inspirational refreshing",
      "uninspired inspiring",
    ),
    word(
      "uplifting",
      "making you feel happier and more hopeful",
      "振奋人心的；令人鼓舞的",
      "The {uplifting} song made everyone smile.|uninspiring nondescript | The news of the rescue was {uplifting}: everyone felt hopeful.|uninspiring nondescript | Sunshine after a long winter is {uplifting}.|uninspiring sentimental",
      "upsetting lifting",
    ),
    word(
      "inspirational",
      "making people want to do something good or do better",
      "鼓舞人心的；激励人的",
      "Her {inspirational} speech made us want to help.|uninspiring nondescript | The coach is {inspirational}: the players work hard for her.|uninspiring nondescript | The film tells the {inspirational} story of a girl who learned to walk again.|uninspiring nondescript",
      "inspiration inspired",
    ),
    word(
      "atmospheric",
      "having a strong mood or feeling; about the air around the earth",
      "有气氛的；大气的",
      "The old castle is very {atmospheric} at night, with candles and shadows.|nondescript uninspiring | The film has {atmospheric} music that makes you feel the cold sea.|nondescript uninspiring | The candlelit café is warm and {atmospheric}.|nondescript panoramic",
      "atmosphere aromatic",
    ),
    word(
      "panoramic",
      "showing a wide view of a large area",
      "全景的",
      "From the tower there is a {panoramic} view of the whole city.|nondescript sentimental | The hotel has {panoramic} windows facing the sea.|sentimental nondescript | She took a {panoramic} photo of the mountains.|sentimental nondescript",
      "panorama dramatic",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Sentimental* is moved by memories, *fanciful* comes from imagination, and *quirky* is unusual in a nice way; a *novelty* is new and *nondescript* is plain.",
        "*sentimental* 被回忆打动，*fanciful* 来自想象，*quirky* 奇特得可爱；*novelty* 是新鲜事物，*nondescript* 平平无奇。",
      ),
      meaning: t(
        "*Uninspiring* is dull, *uplifting* makes you hopeful, *inspirational* makes you want to do better, *atmospheric* has a mood, and *panoramic* shows a wide view.",
        "*uninspiring* 是乏味的，*uplifting* 让人充满希望，*inspirational* 让你想做得更好，*atmospheric* 有氛围，*panoramic* 视野开阔。",
      ),
      spell: t(
        "*Nondescript* is one word; *fanciful* has one l at the end; *atmospheric* keeps the h of *atmosphere*.",
        "*nondescript* 是一个词；*fanciful* 结尾只有一个 l；*atmospheric* 保留了 *atmosphere* 的 h。",
      ),
    },
    notes: `
      sentimental|keeping an old toy;a film that tries to make you cry;old photos|sentimental is moved by feeling; sensible has good judgment|sentimental 是多愁善感的；sensible 是明智的|panoramic=an old toy and old photos have nothing to do with a wide view=panoramic 是全景的;atmospheric=*for atmospheric reasons* isn't why you keep a toy=atmospheric 是有氛围的;uninspiring=a film that tries hard to make you cry isn't dull=uninspiring 是乏味的;nondescript=a film full of tears isn't plain, and you don't *get nondescript*=nondescript 是毫无特色的|sentimental value · get sentimental|*sentiment* gives *sentimental*|*sentiment* 派生 *sentimental*
      fanciful|talking cats run a city;a house on the moon;fairy-tale towers|fanciful comes from imagination; fancy is decorated or expensive|fanciful 是异想天开的；fancy 是花哨的|nondescript=talking cats and fairy-tale towers are anything but plain=nondescript 是毫无特色的;panoramic=a story isn't a wide view=panoramic 是全景的;atmospheric=a plan for the moon isn't full of mood=atmospheric 是有氛围的;uninspiring=fairy-tale towers aren't dull=uninspiring 是乏味的|a fanciful idea · rather fanciful|*fancy* + *-ful*, one l|*fancy* 加 *-ful*，一个 l
      quirky|a surprising sense of humor;a bicycle on the ceiling;a car like a ladybird|quirky is strange in a nice way; quick is fast|quirky 是古怪有趣的；quick 是快的|nondescript=a humor that surprises everyone and a car like a ladybird aren't plain=nondescript 是毫无特色的;uninspiring=surprising humor and a ladybird car aren't dull=uninspiring 是乏味的;panoramic=things in a café aren't a wide view=panoramic 是全景的|a quirky sense of humor · quirky little|*quirk* + *-y*|*quirk* 加 *-y*
      novelty|a new phone wearing off;snow near the equator;mugs shaped like cats|a novelty is new and unusual; a novel is a book|novelty 是新奇；novel 是小说|fanbase=fans don't wear off from a phone, and snow isn't a group of fans=fanbase 是粉丝群;limelight=public attention isn't snow, and mugs aren't *limelight mugs*=limelight 是公众瞩目|the novelty wears off · novelty gifts|*novel* (new) gives *novelty*|*novel*（新的）派生 *novelty*
      nondescript|a gray building nobody notices;clothes nobody remembers;nothing special to see|nondescript is plain; ordinary is usual|nondescript 是毫无特色的；ordinary 是普通的|quirky=a strange and interesting building or clothes would be noticed=quirky 是古怪有趣的;panoramic=a building isn't a wide view=panoramic 是全景的;glamorous=a thief who wants to be forgotten doesn't dress in jewels and silver=glamorous 是光彩照人的;atmospheric=a town full of mood has something special to see=atmospheric 是有氛围的|a nondescript building · nondescript clothes|*non-* + *describe*: hard to describe|*non-* 加 *describe*：难以描述
      uninspiring|a team that lost;plain rice and cold beans;a long speech|uninspiring is dull; uninspired is without new ideas|uninspiring 是乏味的；uninspired 是缺乏灵感的|inspirational=a team that lost and a long dull speech don't make people want to do better=inspirational 是鼓舞人心的;refreshing=a losing team and plain cold food don't feel pleasantly new=refreshing 是令人耳目一新的;fanciful=plain rice and beans aren't imaginative=fanciful 是异想天开的|an uninspiring speech · rather uninspiring|*un-* + *inspiring*|*un-* 加 *inspiring*
      uplifting|a song that made everyone smile;the news of a rescue;sunshine after winter|uplifting makes you happier; upsetting makes you unhappy|uplifting 是振奋人心的；upsetting 是令人不安的|uninspiring=a song that makes everyone smile isn't dull, and good news doesn't leave people bored=uninspiring 是乏味的;nondescript=a song everyone smiles at and the news of a rescue stand out=nondescript 是毫无特色的;sentimental=sunshine doesn't feel memories=sentimental 是多愁善感的|an uplifting song · truly uplifting|*up* + *lifting*: it lifts your spirits|*up* 加 *lifting*：让人精神振奋
      inspirational|a speech that made us help;a coach the players work for;a girl who walked again|inspirational makes people do better; inspired means full of good ideas|inspirational 是鼓舞人心的；inspired 是有灵感的|uninspiring=a speech that made us want to help isn't dull=uninspiring 是乏味的;nondescript=a coach the players work hard for and a girl's brave story stand out=nondescript 是毫无特色的|an inspirational leader · an inspirational story|*inspiration* gives *inspirational*|*inspiration* 派生 *inspirational*
      atmospheric|a castle with candles and shadows;music of the cold sea;a candlelit café|atmospheric has a strong mood; aromatic has a strong smell|atmospheric 是有氛围的；aromatic 是芳香的|nondescript=candles, shadows and music of the sea give a place a strong mood=nondescript 是毫无特色的;uninspiring=music that makes you feel the cold sea isn't dull=uninspiring 是乏味的;panoramic=a small candlelit café doesn't have a wide view=panoramic 是全景的|atmospheric music · an atmospheric old castle|*atmosphere* gives *atmospheric*|*atmosphere* 派生 *atmospheric*
      panoramic|the whole city from a tower;windows facing the sea;mountains in one photo|panoramic shows a wide view; a panorama is the view|panoramic 是全景的；panorama 是全景|nondescript=a view of the whole city isn't plain, and big sea windows aren't dull=nondescript 是毫无特色的;sentimental=a view, windows or a photo of mountains isn't moved by memories=sentimental 是多愁善感的|a panoramic view · panoramic windows|*panorama* gives *panoramic*|*panorama* 派生 *panoramic*
    `,
  },
});

/** topics are the word topics of taste and style. */
export const topics: readonly TopicDef[] = [fashion, impressions].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [fashion, impressions].map((v) => v.batch);
