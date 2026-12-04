// C1 words of joy and wonder: the many kinds of happiness, and the feelings of surprise and amazement
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const joy = vocabularyTopic({
  id: "c1-words-joy-and-wonder-1",
  title: t("Joy and wonder, 1", "喜悦与惊奇（一）"),
  summary: t(
    "Kinds of happiness: bliss, glee, gaiety, merriment and contentment; exhilarating, overjoyed, giddy and lighthearted; rejoice.",
    "各种快乐：极乐、欢喜、欢乐、欢笑和满足；令人振奋的、欣喜若狂的、兴奋得发晕的和轻松愉快的；欢庆。",
  ),
  intro: t(
    "**Bliss** is perfect happiness, and **glee** is great delight, often loud. **Gaiety** and **merriment** are the fun and laughter of a happy time, and **contentment** is a quiet feeling of being satisfied. An **exhilarating** ride makes you feel very excited, and you are **overjoyed** at wonderful news. You can feel **giddy** with excitement, and a **lighthearted** film is cheerful and not serious. To **rejoice** is to show great happiness.",
    "**bliss**（极乐）是完美的幸福，**glee**（欢喜）是非常高兴，常常很大声。**gaiety**（欢乐）和 **merriment**（欢笑）是快乐时光的乐趣和笑声，**contentment**（满足）是一种安静的满意感。**exhilarating**（令人振奋的）游乐项目让你特别兴奋，听到好消息你会 **overjoyed**（欣喜若狂）。你可能兴奋得 **giddy**（发晕），**lighthearted**（轻松愉快的）电影欢快而不严肃。**rejoice**（欢庆）是表现出极大的快乐。",
  ),
  prerequisites: ["c1-words-bad-character-2"],
  words: [
    word(
      "bliss blissful",
      "perfect happiness; perfectly happy",
      "极乐；极幸福的",
      "Lying in a hammock on a warm day is pure {bliss}.|misery boredom | The newlyweds spent a {blissful} week by the sea.|miserable tedious | After the noisy city, the quiet of the village was {bliss}.|misery boredom",
      "bless blister",
    ),
    word(
      "glee gleeful",
      "great delight, often shown loudly; full of delight",
      "欢喜；高兴的",
      "The children shouted with {glee} when the snow began to fall.|misery boredom | He rubbed his hands with {glee} when he saw the cake.|misery boredom | She gave a {gleeful} laugh as she won the game.|miserable tedious",
      "glue gloat",
    ),
    word(
      "gaiety",
      "a bright, happy, lively feeling",
      "欢乐；快活",
      "The {gaiety} of the festival filled the streets with music and dancing.|misery boredom | Bright flags added {gaiety} to the old town.|misery boredom | Her laughter brought {gaiety} to the quiet house.|misery boredom",
      "gay gaily",
    ),
    word(
      "merriment",
      "fun, laughter and enjoyment",
      "欢笑；欢乐",
      "There was much {merriment} at the party, with games and songs.|dismay gloom | The clown's tricks caused great {merriment}.|dismay gloom | Shouts of {merriment} came from the kitchen.|dismay gloom",
      "merry marriage",
    ),
    word(
      "contentment",
      "a quiet feeling of being happy and satisfied",
      "满足；知足",
      "The cat purred with {contentment} by the fire.|dismay gloom | He found {contentment} in a simple life on the farm.|dismay gloom | A smile of {contentment} spread across her face after dinner.|dismay gloom",
      "content contempt",
    ),
    word(
      "exhilarating exhilaration",
      "making you feel very excited and full of life; that feeling",
      "令人振奋的；兴奋",
      "The roller coaster ride was {exhilarating}.|tedious dreary | Skiing down the mountain was {exhilarating}: the wind, the speed, the snow!|tedious dreary | She felt a rush of {exhilaration} as the plane took off.|gloom dismay",
      "exciting exhausting",
    ),
    word(
      "overjoyed",
      "extremely happy",
      "欣喜若狂的；非常高兴的",
      "She was {overjoyed} to hear that she had passed the exam.|dismayed gloomy | The family were {overjoyed} when the lost dog came home.|dismayed gloomy | We are {overjoyed} at the news of the baby.|dismayed gloomy",
      "joyful overdone",
    ),
    word(
      "giddy",
      "dizzy; so excited that you can't think clearly",
      "头晕的；兴奋得发晕的",
      "The children were {giddy} with excitement on the last day of school.|gloomy dreary | Spinning around made me feel {giddy}.|gloomy dreary | She felt {giddy} with happiness after he said yes.|gloomy dreary",
      "dizzy goofy",
    ),
    word(
      "lighthearted light-hearted",
      "cheerful and not serious",
      "轻松愉快的；无忧无虑的",
      "It was a {lighthearted} film with lots of jokes.|gloomy dreary | He made a {lighthearted} comment to cheer everyone up.|gloomy dreary | Despite the rain, we were in a {lighthearted} mood.|gloomy dreary",
      "lightweight light-headed",
    ),
    word(
      "rejoice rejoices rejoiced rejoicing",
      "to feel or show great happiness",
      "欢庆；高兴",
      "The whole town {rejoiced} when the team won the cup.|grieved despaired | We {rejoice} at your good news.|grieve despair | There was great {rejoicing} when the rain finally came after the long drought.|grieving despairing",
      "enjoy rejoin",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Bliss* is perfect happiness, *glee* is loud delight, *gaiety* and *merriment* are fun and laughter, and *contentment* is quiet satisfaction.",
        "*bliss* 是完美的幸福，*glee* 是大声的欢喜，*gaiety* 和 *merriment* 是欢乐和笑声，*contentment* 是安静的满足。",
      ),
      meaning: t(
        "*Exhilarating* fills you with excitement, *overjoyed* is extremely happy, *giddy* is dizzy with excitement, *lighthearted* is cheerful, and *rejoice* is to show joy.",
        "*exhilarating* 让人振奋，*overjoyed* 是欣喜若狂，*giddy* 是兴奋得发晕，*lighthearted* 是轻松愉快，*rejoice* 是欢庆。",
      ),
      spell: t(
        "*Exhilarating* has a silent h: ig · ZIL · uh · ray · ting; *gaiety* keeps the i of *gay*; *lighthearted* is also *light-hearted*.",
        "*exhilarating* 的 h 不发音：ig · ZIL · uh · ray · ting；*gaiety* 保留了 i；*lighthearted* 也写作 *light-hearted*。",
      ),
    },
    notes: `
      bliss|a hammock on a warm day;newlyweds by the sea;quiet after the city|bliss is perfect happiness; bless is to ask God's help|bliss 是极乐；bless 是祝福|misery=lying in a hammock and quiet after noise aren't great unhappiness=misery 是痛苦;boredom=a warm day in a hammock isn't dull=boredom 是无聊;miserable=newlyweds by the sea aren't very unhappy=miserable 是痛苦的;tedious=a happy week by the sea isn't long and dull=tedious 是乏味的|pure bliss · a blissful week|*bliss* + *-ful*|*bliss* 加 *-ful*
      glee|shouting as snow falls;rubbing hands at cake;laughing at a win|glee is loud delight; to gloat is to be pleased at someone's bad luck|glee 是欢喜；gloat 是幸灾乐祸|misery=shouting when snow falls and seeing cake aren't unhappiness=misery 是痛苦;boredom=you don't rub your hands with dullness=boredom 是无聊;miserable=winning a game doesn't bring a very unhappy laugh=miserable 是痛苦的;tedious=a laugh at winning isn't long and dull=tedious 是乏味的|shout with glee · gleeful laughter|*glee* gives *gleeful*|*glee* 派生 *gleeful*
      gaiety|music and dancing in streets;bright flags;laughter in a quiet house|gaiety is lively happiness; gaily is the adverb|gaiety 是欢乐；gaily 是副词|misery=music and dancing don't fill streets with unhappiness=misery 是痛苦;boredom=bright flags and laughter don't add dullness=boredom 是无聊|the gaiety of · add gaiety|*gay* (happy, old use) gives *gaiety*|*gay*（旧义“快乐的”）派生 *gaiety*
      merriment|games and songs at a party;a clown's tricks;shouts from a kitchen|merriment is fun and laughter; merry is the adjective|merriment 是欢笑；merry 是形容词|dismay=games, songs and a clown don't cause shock and worry=dismay 是惊愕;gloom=shouts of fun aren't sadness and darkness=gloom 是忧郁|much merriment · cause merriment|*merry* + *-ment*, y to i|*merry* 加 *-ment*，y 变 i
      contentment|a cat purring by a fire;a simple life on a farm;a smile after dinner|contentment is quiet satisfaction; contempt is looking down on someone|contentment 是满足；contempt 是轻蔑|dismay=a purring cat isn't shocked and worried=dismay 是惊愕;gloom=a simple life and a smile after dinner aren't sadness=gloom 是忧郁|find contentment · a sigh of contentment|*content* + *-ment*|*content* 加 *-ment*
      exhilarating|a roller coaster;skiing down a mountain;a plane taking off|exhilarating fills you with excitement; exhausting makes you very tired|exhilarating 是令人振奋的；exhausting 是令人筋疲力尽的|tedious=a roller coaster isn't long and dull=tedious 是乏味的;dreary=wind, speed and snow aren't gray and dull=dreary 是沉闷的;gloom=a plane taking off doesn't bring a rush of sadness=gloom 是忧郁;dismay=a rush of shock isn't the feeling of take-off fun=dismay 是惊愕|an exhilarating ride · a rush of exhilaration|silent h: ig · ZIL · uh · ray · ting|h 不发音：ig · ZIL · uh · ray · ting
      overjoyed|passing an exam;a lost dog home;news of a baby|overjoyed is extremely happy; joyful is happy|overjoyed 是欣喜若狂的；joyful 是快乐的|dismayed=passing an exam and a lost dog coming home don't shock and upset you=dismayed 是惊愕的;gloomy=good news of a baby doesn't make you sad=gloomy 是忧郁的|overjoyed to · overjoyed at|*over-* + *joyed*|*over-* 加 *joyed*
      giddy|the last day of school;spinning around;after he said yes|giddy is dizzy or wildly excited; dizzy is only about balance|giddy 是头晕的、兴奋得发晕的；dizzy 是头晕的|gloomy=the last day of school and a yes aren't sad=gloomy 是忧郁的;dreary=spinning around doesn't make you feel dull=dreary 是沉闷的|giddy with excitement · feel giddy|*giddy* has double d|*giddy* 有两个 d
      lighthearted|a film with jokes;a comment to cheer people up;a mood despite rain|lighthearted is cheerful; light-headed is dizzy|lighthearted 是轻松愉快的；light-headed 是头晕的|gloomy=a film with lots of jokes isn't sad=gloomy 是忧郁的;dreary=a comment to cheer people up and a happy mood aren't dull=dreary 是沉闷的|a lighthearted comment · in a lighthearted mood|also *light-hearted*|也写作 *light-hearted*
      rejoice|a town after a cup win;good news;rain after a drought|rejoice is to show great joy; enjoy is to like something|rejoice 是欢庆；enjoy 是享受|grieved/grieve/grieving=a cup win, good news and rain after drought don't make people sad over a loss=grieve 是悲痛;despaired/despair/despairing=winning and good news don't make people lose hope=despair 是绝望|rejoice at · great rejoicing|*re-* + *joice*|*rejoice* 以 *-joice* 结尾
    `,
  },
});

const wonder = vocabularyTopic({
  id: "c1-words-joy-and-wonder-2",
  title: t("Joy and wonder, 2", "喜悦与惊奇（二）"),
  summary: t(
    "Surprise and amazement: awe, wondrous and jaw-dropping; astound, dumbfounded, flabbergasted, speechless and incredulous; mesmerize and enthralled.",
    "惊讶与惊叹：敬畏、奇妙的和令人瞠目结舌的；使震惊、目瞪口呆的、大吃一惊的、说不出话的和不相信的；使着迷和被迷住的。",
  ),
  intro: t(
    "**Awe** is wonder mixed with respect, and a **wondrous** sight fills you with it. A **jaw-dropping** view is so amazing that your mouth falls open. To **astound** someone is to surprise them very much, and if you are **dumbfounded**, **flabbergasted** or **speechless**, you are too surprised to speak. An **incredulous** look shows that you can't believe something. A show can **mesmerize** you so that you can't look away, and an **enthralled** audience is held by every word.",
    "**awe**（敬畏）是夹杂着尊敬的惊叹，**wondrous**（奇妙的）景象会让你产生这种感觉。**jaw-dropping**（令人瞠目结舌的）景色惊人得让你张大嘴巴。**astound**（使震惊）是让人非常吃惊，如果你 **dumbfounded**（目瞪口呆）、**flabbergasted**（大吃一惊）或 **speechless**（说不出话），你就惊讶得说不出话来。**incredulous**（不相信的）表情表示你无法相信某事。表演可以 **mesmerize**（使着迷）你，让你移不开目光，**enthralled**（被迷住的）观众被每一句话吸引。",
  ),
  prerequisites: ["c1-words-joy-and-wonder-1"],
  words: [
    word(
      "awe awestruck",
      "a feeling of great wonder and respect; filled with this feeling",
      "敬畏；惊叹；充满敬畏的",
      "We stood in {awe} at the foot of the huge waterfall.|boredom contempt | The children watched the rocket launch in {awe}.|boredom contempt | He was {awestruck} by the size of the cathedral.|unimpressed unmoved",
      "awful owe",
    ),
    word(
      "wondrous",
      "wonderful and strange",
      "奇妙的；令人惊叹的",
      "The garden was full of {wondrous} flowers from far-off lands.|dreary drab | It was a {wondrous} night: the sky was full of shooting stars.|dreary drab | The museum holds many {wondrous} things from ancient times.|dreary drab",
      "wonderful wandering",
    ),
    word(
      "jaw-dropping",
      "so surprising or impressive that your mouth falls open",
      "令人瞠目结舌的；惊人的",
      "The view from the top of the tower was {jaw-dropping}.|dreary drab | She scored a {jaw-dropping} goal from the halfway line.|dreary drab | The price of the house was {jaw-dropping}: ten times what we expected.|dreary drab",
      "breathtaking dropping",
    ),
    word(
      "astound astounds astounded astounding",
      "to surprise someone very much",
      "使震惊；使惊骇",
      "Her quick progress {astounded} her teachers.|bored disappointed | The view from the top was {astounding}.|boring disappointing | It {astounds} me that he can remember every name.|bores disappoints",
      "astonish sound",
    ),
    word(
      "dumbfounded",
      "so surprised that you cannot speak",
      "目瞪口呆的；惊呆的",
      "She stood {dumbfounded}, staring at the winning ticket.|bored indifferent | He was {dumbfounded} to find a tiger in his garden.|bored indifferent | The magician's trick left the audience {dumbfounded}.|bored indifferent",
      "dumb confused",
    ),
    word(
      "flabbergasted",
      "extremely surprised",
      "大吃一惊的；惊呆的",
      "I was {flabbergasted} when they said the sandwich cost fifty dollars!|unmoved indifferent | She was {flabbergasted} to see her old teacher on TV.|unmoved indifferent | Dad looked {flabbergasted} when we cleaned the whole house without being asked.|unmoved indifferent",
      "flabby gasping",
    ),
    word(
      "speechless",
      "unable to speak because of strong feeling",
      "说不出话的；哑口无言的",
      "The beautiful gift left her {speechless}.|talkative chatty | He was {speechless} with surprise and just stared.|talkative chatty | The view from the mountain left us {speechless}.|talkative chatty",
      "speech voiceless",
    ),
    word(
      "incredulous incredulously",
      "not able or willing to believe something",
      "不相信的；怀疑的",
      'He gave an {incredulous} look when I said I\'d met the president.|indifferent unimpressed | "You read that whole book in one night?" he asked in an {incredulous} voice.|indifferent unimpressed | She stared at the bill, {incredulous}.|indifferent unimpressed',
      "incredible credible",
    ),
    word(
      "mesmerize mesmerizes mesmerized mesmerizing mesmerise",
      "to hold someone's attention so strongly that they cannot look away",
      "使着迷；迷住",
      "The dancing flames {mesmerized} the children.|bored disappointed | We watched the fireworks, {mesmerized}, unable to look away.|bored disappointed | Her voice has a {mesmerizing} quality.|boring disappointing",
      "memorize hypnotize",
    ),
    word(
      "enthralled",
      "giving all your attention to something because it is so exciting or beautiful",
      "被迷住的；着迷的",
      "The children sat {enthralled} as Grandma told the story.|bored restless | The audience was {enthralled} from the first note.|bored restless | He was {enthralled} by the old maps and studied them for hours.|bored restless",
      "enrolled thrilled",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Awe* is wonder and respect, *wondrous* is wonderful and strange, and *jaw-dropping* is so amazing your mouth falls open; to *astound* is to surprise greatly.",
        "*awe* 是惊叹与敬意，*wondrous* 是奇妙的，*jaw-dropping* 惊人得让你张大嘴；*astound* 是使大吃一惊。",
      ),
      meaning: t(
        "*Dumbfounded*, *flabbergasted* and *speechless* are too surprised to speak; *incredulous* can't believe; to *mesmerize* is to hold your eyes; *enthralled* is held by something wonderful.",
        "*dumbfounded*、*flabbergasted* 和 *speechless* 惊得说不出话；*incredulous* 不相信；*mesmerize* 让你移不开眼；*enthralled* 被美好的事物吸引。",
      ),
      spell: t(
        "*Awe* gives *awesome* and *awestruck*; *mesmerize* is not *memorize*; *flabbergasted* has double b.",
        "*awe* 派生 *awesome* 和 *awestruck*；*mesmerize* 不是 *memorize*；*flabbergasted* 有两个 b。",
      ),
    },
    notes: `
      awe|a huge waterfall;a rocket launch;the size of a cathedral|awe is wonder with respect; awful is very bad|awe 是敬畏；awful 是糟糕的|boredom=a huge waterfall and a rocket launch aren't dull=boredom 是无聊;contempt=you don't look down on a rocket launch you watch with wonder=contempt 是轻蔑;unimpressed=*unimpressed by the size* misses the wonder of a cathedral=unimpressed 是不以为然的;unmoved=a huge cathedral that fills you with wonder does move you=unmoved 是无动于衷的|stand in awe · awestruck by|*awe* + *struck*|*awe* 加 *struck*
      wondrous|flowers from far-off lands;shooting stars;ancient things in a museum|wondrous is wonderful and strange; wandering is moving about|wondrous 是奇妙的；wandering 是漫游的|dreary=a sky full of shooting stars isn't gray and dull=dreary 是沉闷的;drab=flowers from far-off lands aren't plain and colorless=drab 是单调的|wondrous things · a wondrous sight|*wonder* + *-ous*, the e dropped|*wonder* 加 *-ous*，去掉 e
      jaw-dropping|a view from a tower;a goal from halfway;a house ten times the price|jaw-dropping is amazing; breathtaking is beautiful|jaw-dropping 是令人瞠目结舌的；breathtaking 是令人惊叹的|dreary=a goal from halfway isn't dull=dreary 是沉闷的;drab=a price ten times what you expected isn't plain=drab 是单调的|a jaw-dropping view · jaw-dropping price|*jaw* + *dropping*|*jaw* 加 *dropping*
      astound|quick progress and teachers;a view from the top;remembering every name|astound is to surprise greatly; astonish is a little weaker|astound 是使震惊；astonish 是使惊讶|bored/boring/bores=quick progress and a view from the top aren't dull=bore 是使厌烦;disappointed/disappointing/disappoints=quick progress and remembering every name are better, not worse, than expected=disappoint 是使失望|astounded by · an astounding view|*astound* is not *astonish*|*astound* 与 *astonish* 不同
      dumbfounded|a winning ticket;a tiger in a garden;a magician's trick|dumbfounded is too surprised to speak; dumb can mean silent or stupid|dumbfounded 是目瞪口呆的；dumb 是哑的|bored=staring at a winning ticket isn't dull=bored 是厌烦的;indifferent=finding a tiger in your garden doesn't leave you not caring=indifferent 是漠不关心的|stand dumbfounded · leave someone dumbfounded|*dumb* + *founded*|*dumb* 加 *founded*
      flabbergasted|a fifty-dollar sandwich;an old teacher on TV;a clean house unasked|flabbergasted is extremely surprised; flabby is soft and fat|flabbergasted 是大吃一惊的；flabby 是松弛的|unmoved=a fifty-dollar sandwich doesn't leave you calm and untouched=unmoved 是无动于衷的;indifferent=seeing your teacher on TV doesn't leave you not caring=indifferent 是漠不关心的|absolutely flabbergasted · flabbergasted to|*flabbergasted* has double b|*flabbergasted* 有两个 b
      speechless|a beautiful gift;staring in surprise;a mountain view|speechless can't speak from feeling; voiceless has no voice|speechless 是说不出话的；voiceless 是无声的|talkative=a gift that leaves you lost for words doesn't make you talk a lot=talkative 是健谈的;chatty=someone who just stared isn't chatting=chatty 是爱闲聊的|leave someone speechless · speechless with|*speech* + *-less*|*speech* 加 *-less*
      incredulous|meeting the president;a whole book in one night;staring at a bill|incredulous can't believe; incredible is hard to believe|incredulous 是不相信的；incredible 是难以置信的|indifferent=*an indifferent look* doesn't show you can't believe what you hear=indifferent 是漠不关心的;unimpressed=staring at a huge bill isn't about not being impressed=unimpressed 是不以为然的|an incredulous look · stare incredulously|*incredulous* is the person, *incredible* the thing|*incredulous* 指人，*incredible* 指事
      mesmerize|dancing flames;fireworks you can't look away from;a voice|mesmerize holds your eyes; memorize learns by heart|mesmerize 是使着迷；memorize 是记住|bored/boring=flames and fireworks you can't look away from aren't dull=bore 是使厌烦;disappointed/disappointing=fireworks that hold your eyes and a lovely voice aren't a letdown=disappoint 是使失望|mesmerized by · a mesmerizing voice|*mesmerize* is not *memorize*|*mesmerize* 不是 *memorize*
      enthralled|Grandma's story;from the first note;old maps for hours|enthralled is held by something wonderful; enrolled is signed up|enthralled 是着迷的；enrolled 是已注册的|bored=children sitting still for a story and hours over maps aren't dull=bored 是厌烦的;restless=an audience held from the first note doesn't fidget=restless 是坐立不安的|sit enthralled · enthralled by|*en-* + *thrall*|*en-* 加 *thrall*
    `,
  },
});

/** topics are the word topics of joy and wonder. */
export const topics: readonly TopicDef[] = [joy, wonder].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [joy, wonder].map((v) => v.batch);
