// C2 words of art and performance: movements in art, dance and music, and the words of games, play and clowning
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const stylesAndStage = vocabularyTopic({
  id: "c2-words-art-and-performance-1",
  title: t("Art and performance, 1", "艺术与表演（一）"),
  summary: t(
    "Styles and the stage: modernism, surrealism, baroque, choreography, acrobatic, staccato, reggae, salsa, showbiz and a showcase.",
    "风格与舞台：现代主义、超现实主义、巴洛克风格、编舞、杂技的、断音、雷鬼音乐、萨尔萨舞、演艺界和展示。",
  ),
  intro: t(
    "**Modernism** broke with old styles in the early twentieth century, and **surrealism** painted strange, dreamlike scenes, such as melting clocks. **Baroque** art and music, from around 1600 to 1750, is grand and richly decorated. **Choreography** is the planning of the steps of a dance, and **acrobatic** moves, such as flips and jumps, need great skill and balance. **Staccato** notes are short and sharply separated. **Reggae** is a kind of music from Jamaica with a strong offbeat, and **salsa** is a lively Latin American dance, as well as a spicy sauce. **Showbiz** is the world of entertainment, and a **showcase** is an event that shows off the best of something.",
    "**modernism**（现代主义）在二十世纪初与旧风格决裂；**surrealism**（超现实主义）描绘奇异如梦的场景，比如融化的钟表。**baroque**（巴洛克风格）艺术和音乐大约在 1600 至 1750 年间，宏伟而装饰繁复。**choreography**（编舞）是设计舞蹈的步法；**acrobatic**（杂技的）动作，比如空翻和跳跃，需要极高的技巧和平衡。**staccato**（断音）音符短促而分明。**reggae**（雷鬼音乐）是源自牙买加、强调反拍的音乐；**salsa**（萨尔萨舞、莎莎酱）是一种活泼的拉丁美洲舞蹈，也是一种辣酱。**showbiz**（演艺界）是娱乐圈；**showcase**（展示）是展现某物精华的活动。",
  ),
  prerequisites: ["c1-words-art-and-design-2"],
  words: [
    word(
      "modernism modernist modernists",
      "a style in art, building and writing of the early twentieth century that broke with old forms",
      "现代主义",
      "{Modernism} swept away the decoration of older buildings.|Staccato Showbiz | The museum has a room of {modernist} paintings in bold shapes.|staccato reggae | Writers of {modernism} played with time and memory in their novels.|staccato showbiz",
      "staccato showbiz",
    ),
    word(
      "surrealism surrealist surrealists surreal",
      "a style of art that shows strange, dreamlike scenes; strange like a dream",
      "超现实主义；超现实的",
      "Dalí's melting clocks are a famous example of {surrealism}.|staccato showbiz | The {surrealist} painter put a train inside a fireplace.|acrobatic staccato | Meeting my favorite singer at the bus stop felt {surreal}.|acrobatic staccato",
      "staccato showbiz",
    ),
    word(
      "baroque Baroque",
      "of the grand, richly decorated style of art and music in Europe from about 1600 to 1750",
      "巴洛克风格的",
      "Bach is the best-known composer of {baroque} music.|acrobatic staccato | The {baroque} church was full of gold angels and painted ceilings.|acrobatic staccato | The orchestra played old {baroque} pieces on period instruments.|acrobatic reggae",
      "acrobatic staccato",
    ),
    word(
      "choreography choreographer choreographers choreographed",
      "the planning and arranging of the steps and movements of a dance",
      "编舞；舞蹈设计",
      "The {choreography} of the ballet was full of leaps and turns.|showcase salsa | A famous {choreographer} taught the dancers every step.|showcase reggae | The fight scenes were {choreographed} like a dance.|showcased staccato",
      "showcase showbiz",
    ),
    word(
      "acrobatic acrobatics",
      "involving difficult and skillful movements such as jumps, flips and balancing",
      "杂技的；特技的",
      "The circus performers did {acrobatic} tricks high above the crowd.|baroque staccato | The goalkeeper made a truly {acrobatic} save, diving through the air.|baroque staccato | Years of training made her {acrobatics} on the beam look easy.|reggae showbiz",
      "baroque staccato",
    ),
    word(
      "staccato",
      "with each sound short and sharply separated from the next",
      "断音的；不连贯的",
      "Play these notes {staccato}, short and crisp.|baroque acrobatic | Her heels made a {staccato} sound on the stone floor.|baroque acrobatic | He spoke in a {staccato} voice, one word at a time.|baroque surrealist",
      "baroque acrobatic",
    ),
    word(
      "reggae",
      "a kind of popular music from Jamaica with a strong, steady offbeat",
      "雷鬼音乐",
      "Bob Marley made {reggae} music known all over the world.|baroque choreography | The band played {reggae} on the beach as the sun set.|choreography showcase | {Reggae} grew out of the music of Jamaica in the 1960s.|Choreography Showcase",
      "salsa baroque",
    ),
    word(
      "salsa",
      "a lively dance from Latin America; a spicy sauce of tomatoes, onions and chili",
      "萨尔萨舞；莎莎酱",
      "They took {salsa} classes and danced every Friday night.|reggae staccato | Dip the chips in the spicy {salsa}.|reggae showcase | The band played {salsa}, and everyone got up to dance.|showcase choreography",
      "reggae staccato",
    ),
    word(
      "showbiz",
      "the business of entertainment, such as films, television and music",
      "演艺界；娱乐圈",
      "She left a small village for the bright lights of {showbiz}.|baroque surrealism | {Showbiz} news fills the back pages of the magazine.|Baroque Staccato | He has worked in {showbiz} for forty years, as an actor and a singer.|baroque staccato",
      "baroque surrealism",
    ),
    word(
      "showcase showcases showcased showcasing",
      "an event or place that shows the best of something; to show off something's good qualities",
      "展示；展示会",
      "The festival is a {showcase} for young musicians.|staccato reggae | The exhibition is a {showcase} of art made by children.|staccato reggae | The fashion show was a {showcase} for clothes made from recycled plastic.|choreography salsa",
      "staccato reggae",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *choreographer* plans the dance; a goalkeeper makes an *acrobatic* save; you play notes *staccato*; you dance the *salsa*; a festival is a *showcase* for young talent.",
        "*choreographer* 编排舞蹈；守门员做出 *acrobatic* 扑救；把音符演奏成 *staccato*；跳 *salsa*；节日是年轻人才的 *showcase*。",
      ),
      meaning: t(
        "*Modernism* broke with old forms; *surrealism* paints dreams; *baroque* is grand and richly decorated; *reggae* comes from Jamaica; *showbiz* is the entertainment world.",
        "*modernism* 与旧形式决裂；*surrealism* 描绘梦境；*baroque* 宏伟繁复；*reggae* 来自牙买加；*showbiz* 是娱乐圈。",
      ),
      spell: t(
        "*Choreography* begins *choreo-*, said *kor-*; *reggae* has double g; *staccato* has double c and one t; *baroque* ends *-que*.",
        "*choreography* 以 *choreo-* 开头，读作 *kor-*；*reggae* 两个 g；*staccato* 两个 c、一个 t；*baroque* 以 *-que* 结尾。",
      ),
    },
    notes: `
      modernism|older buildings;bold shapes;time and memory in novels|modernism broke with tradition; modern simply means of the present|modernism 是现代主义；modern 是现代的|staccato/Staccato=staccato describes sharp notes, not a style of building=staccato 是断音的;showbiz/Showbiz=showbiz is the entertainment world, not an art movement=showbiz 是演艺界;reggae=reggae is music from Jamaica, not paintings=reggae 是雷鬼音乐|modernist architecture · the rise of modernism|*modern* + *-ism*|*modern* 加 *-ism*
      surrealism|Dalí's clocks;a train in a fireplace;a singer at a bus stop|surrealism shows dreamlike scenes; realism shows things as they are|surrealism 是超现实主义；realism 是现实主义|staccato=staccato describes sharp notes, not dreamlike pictures=staccato 是断音的;showbiz=showbiz is the entertainment world, not a style of painting=showbiz 是演艺界;acrobatic=acrobatic means with flips and jumps, not dreamlike=acrobatic 是杂技的|a surreal moment · surrealist art|*sur-* + *realism*|*sur-* 加 *realism*
      baroque|Bach;gold angels;period instruments|baroque is grand and decorated; classical is balanced and plain|baroque 是巴洛克风格的；classical 是古典的|acrobatic=acrobatic means with flips and jumps, not a style of music=acrobatic 是杂技的;staccato=staccato is a way of playing notes, not a period=staccato 是断音的;reggae=reggae is modern music from Jamaica, not old church music=reggae 是雷鬼音乐|baroque music · a baroque church|ends *-que*|以 *-que* 结尾
      choreography|leaps and turns;teaching every step;fight scenes|choreography plans a dance; a routine is the dance itself|choreography 是编舞；routine 是一套舞蹈动作|showcase/showcased=a showcase shows the best of something, it does not plan steps=showcase 是展示;salsa=salsa is a dance, not the planning of one=salsa 是萨尔萨舞;reggae=reggae is music, not the planning of steps=reggae 是雷鬼音乐;staccato=staccato describes sharp notes, not planned fights=staccato 是断音的;showbiz=showbiz is the entertainment world, not a plan of steps=showbiz 是演艺界|the choreography of · a famous choreographer|*choreo-* said *kor-ee-o*|*choreo-* 读作 *kor-ee-o*
      acrobatic|circus tricks;a goalkeeper diving;the beam|acrobatic has flips and jumps; athletic is strong and fit|acrobatic 是杂技的；athletic 是健壮的|baroque=baroque is a grand style, not a kind of trick=baroque 是巴洛克风格的;staccato=staccato describes sharp notes, not a trick=staccato 是断音的;reggae=reggae is music, not movement on a beam=reggae 是雷鬼音乐;showbiz=showbiz is the entertainment world, not movement on a beam=showbiz 是演艺界|an acrobatic save · acrobatic tricks|*acro-* + *batic*|*acro-* 加 *batic*
      staccato|short and crisp notes;heels on a stone floor;one word at a time|staccato is short and separate; legato is smooth and joined|staccato 是断音的；legato 是连奏的|baroque=baroque is a grand style, not short sounds=baroque 是巴洛克风格的;acrobatic=acrobatic means with flips, not short sounds=acrobatic 是杂技的;surrealist=surrealist means dreamlike, not a way of speaking=surrealist 是超现实主义的|play staccato · a staccato voice|double c, one t: *stac-ca-to*|两个 c、一个 t
      reggae|Bob Marley;a beach at sunset;Jamaica in the 1960s|reggae is music from Jamaica; salsa is music and dance from Latin America|reggae 是雷鬼音乐；salsa 是萨尔萨舞曲|baroque=baroque music is from old Europe, not Jamaica=baroque 是巴洛克风格的;choreography/Choreography=choreography is the planning of dance steps, not music=choreography 是编舞;showcase/Showcase=a showcase is an event, not a kind of music=showcase 是展示;salsa=salsa comes from Latin America, not Jamaica=salsa 是萨尔萨舞|reggae music · a reggae band|double g: *reg-gae*|两个 g
      salsa|Friday night classes;chips;everyone dancing|salsa is a dance and a sauce; ketchup is a sweet tomato sauce|salsa 是萨尔萨舞、莎莎酱；ketchup 是番茄酱|reggae=reggae is music, you do not dip chips in it=reggae 是雷鬼音乐;staccato=staccato describes sharp notes, not a dance=staccato 是断音的;showcase=a showcase is an event, not a sauce or dance=showcase 是展示;choreography=choreography is the planning of steps, not music a band plays=choreography 是编舞|salsa dancing · spicy salsa|Spanish for sauce|西班牙语"酱"
      showbiz|bright lights;the back pages of a magazine;forty years as an actor|showbiz is the entertainment world; the arts include painting and books|showbiz 是演艺界；the arts 是艺术|baroque/Baroque=baroque is an old style, not the entertainment business=baroque 是巴洛克风格的;surrealism=surrealism is a style of painting, not a business=surrealism 是超现实主义;staccato/Staccato=staccato describes sharp notes, not a business=staccato 是断音的|in showbiz · showbiz news|short for *show business*|*show business* 的简称
      showcase|young musicians;children's art;recycled plastic clothes|a showcase shows off the best; an exhibition is any public show|showcase 是展示；exhibition 是展览|staccato=staccato describes sharp notes, not an event=staccato 是断音的;reggae=reggae is music, not an event=reggae 是雷鬼音乐;choreography=choreography is the planning of a dance, not an event that shows clothes=choreography 是编舞;salsa=salsa is a dance or sauce, not an event=salsa 是萨尔萨舞|a showcase for · showcase talent|*show* + *case*, one word|*show* 加 *case*，写成一个词
    `,
  },
});

const gamesAndClowning = vocabularyTopic({
  id: "c2-words-art-and-performance-2",
  title: t("Art and performance, 2", "艺术与表演（二）"),
  summary: t(
    "Games, play and clowning: a fiddle, billiards, polo, a seesaw, a snowball, a boxer, antics, frolic, romp and a buffoon.",
    "游戏、玩耍与滑稽：小提琴、台球、马球、跷跷板、雪球、拳击手、滑稽动作、嬉戏、玩闹和小丑。",
  ),
  intro: t(
    "This topic gathers words of games and play, and of people who make others laugh. A **fiddle** is a violin, especially in folk music. **Billiards** is played with a long stick and balls on a cloth-covered table, and **polo** is played on horseback with long mallets. Children go up and down on a **seesaw** and throw a **snowball** in winter; a problem that grows fast is said to snowball. A **boxer** fights with gloves in a ring. **Antics** are silly, funny actions, and to **frolic** or **romp** is to play in a lively, happy way. A **buffoon** is a person who acts the fool.",
    "本主题收集游戏、玩耍和逗人发笑的人方面的词。**fiddle**（小提琴）尤指民间音乐中的小提琴。**billiards**（台球）用长杆在铺布的桌上击球；**polo**（马球）骑在马上用长槌打。孩子们在 **seesaw**（跷跷板）上一上一下，冬天扔 **snowball**（雪球）；问题迅速扩大也说 snowball（滚雪球）。**boxer**（拳击手）戴着手套在台上搏斗。**antics**（滑稽动作）是傻气好笑的举动；**frolic**（嬉戏）和 **romp**（玩闹）是欢快地玩耍。**buffoon**（小丑、蠢人）是装傻逗乐的人。",
  ),
  prerequisites: ["c2-words-art-and-performance-1", "c1-words-stories-and-drama-2"],
  words: [
    word(
      "fiddle fiddles fiddler fiddlers",
      "a violin, especially one played in folk music",
      "小提琴",
      "An old man played a lively tune on his {fiddle}.|seesaw snowball | The {fiddler} stamped his foot as he played.|seesaw billiards | She learned to play the {fiddle} at a summer music camp.|seesaw polo",
      "seesaw polo",
    ),
    word(
      "billiards",
      "a game played on a cloth-covered table, hitting balls with a long stick",
      "台球；桌球",
      "They played {billiards} in the hotel's games room.|antics seesaw | A {billiards} table needs a large, flat floor.|snowball polo | He pushed the {billiards} ball into the corner pocket.|snowball polo",
      "polo antics",
    ),
    word(
      "polo",
      "a game played on horseback, hitting a ball with long wooden hammers",
      "马球",
      "The prince rode in a {polo} match on Sunday.|seesaw billiards | {Polo} players need strong, fast horses.|Seesaw Billiards | The {polo} ponies wore bandages on their legs.|seesaw billiards",
      "billiards seesaw",
    ),
    word(
      "seesaw seesaws seesawed",
      "a long board balanced in the middle that children sit on at each end to go up and down; to go up and down",
      "跷跷板；上下起伏",
      "The twins played on the {seesaw}, one up and one down.|fiddle boxer | Prices {seesawed} all week, rising and falling.|frolicked romped | The playground has swings, a slide and a {seesaw}.|fiddle boxer",
      "fiddle boxer",
    ),
    word(
      "snowball snowballs snowballed snowballing",
      "a ball of snow pressed together and thrown; to grow quickly bigger and bigger",
      "雪球；滚雪球般增大",
      "The children threw {snowballs} at each other in the park.|fiddles boxers | A small lie can {snowball} into a big problem.|frolic romp | Our little club {snowballed} into a group of two hundred.|frolicked romped",
      "fiddle boxer",
    ),
    word(
      "boxer boxers",
      "a person who fights with the fists, wearing thick gloves, as a sport",
      "拳击手",
      "The {boxer} trained every morning for the big fight.|fiddle seesaw | Two {boxers} stepped into the ring.|fiddles seesaws | The young {boxer} won the gold medal.|seesaw buffoon",
      "fiddle seesaw",
    ),
    word(
      "antics",
      "silly, funny or strange behavior",
      "滑稽动作；古怪行为",
      "The clown's {antics} made the children laugh.|billiards polo | We laughed at the puppy's {antics} as it chased its tail.|billiards polo | His {antics} in class got him sent to the head teacher.|billiards polo",
      "billiards polo",
    ),
    word(
      "frolic frolics frolicked frolicking",
      "to play and move about in a lively, happy way",
      "嬉戏；欢跳",
      "Lambs {frolicked} in the spring fields.|seesawed snowballed | The children {frolic} in the waves all afternoon.|seesaw fiddle | Dolphins were {frolicking} beside the boat.|seesawing fiddling",
      "seesaw fiddle",
      "romp",
    ),
    word(
      "romp romps romped romping",
      "to play roughly and noisily; to win easily",
      "嬉闹；轻松获胜",
      "The puppies {romped} together on the grass.|seesawed fiddled | Let the kids {romp} in the garden before bed.|seesaw fiddle | Our team {romped} to a 6-0 win.|seesawed fiddled",
      "seesaw fiddle",
      "frolic",
    ),
    word(
      "buffoon buffoons buffoonery",
      "a person who does silly things to make people laugh; a foolish person",
      "小丑；蠢人",
      "He played the {buffoon} at parties, wearing silly hats.|billiards polo | Stop acting like a {buffoon} and sit down!|seesaw fiddle | The film is full of {buffoonery}, with men falling into ponds.|billiards polo",
      "billiards polo",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You play the *fiddle*, play *billiards* at a table, ride in a *polo* match, go up and down on a *seesaw*, throw *snowballs*; a problem can *snowball*.",
        "拉 *fiddle*，在桌上打 *billiards*，骑马打 *polo*，在 *seesaw* 上一上一下，扔 *snowball*；问题也会 *snowball*。",
      ),
      meaning: t(
        "*Antics* are silly behavior; to *frolic* is to play happily; to *romp* is to play roughly or win easily; a *buffoon* acts the fool; a *boxer* fights in a ring.",
        "*antics* 是滑稽动作；*frolic* 是欢快地嬉戏；*romp* 是嬉闹或轻松获胜；*buffoon* 是装傻的人；*boxer* 是拳击手。",
      ),
      spell: t(
        "*Frolic* adds k before *-ed* and *-ing*: *frolicked*, *frolicking*; *billiards* has double l; *buffoon* has double f and double o.",
        "*frolic* 在 *-ed*、*-ing* 前加 k：*frolicked*、*frolicking*；*billiards* 两个 l；*buffoon* 两个 f、两个 o。",
      ),
    },
    notes: `
      fiddle|a lively tune;a stamping foot;a summer music camp|a fiddle is a violin in folk music; a cello is larger and held between the knees|fiddle 是小提琴；cello 是大提琴|seesaw=a seesaw is playground board, it plays no tune=seesaw 是跷跷板;snowball=a snowball is thrown, it plays no tune=snowball 是雪球;boxer=a boxer fights, he does not stamp to music=boxer 是拳击手;buffoon=a buffoon is a fool, not a player of music=buffoon 是小丑;polo=polo is a game, not an instrument=polo 是马球;billiards=billiards is a game, not a person who plays=billiards 是台球|play the fiddle · fit as a fiddle|*fiddle*, *fiddler*|*fiddle*、*fiddler*
      billiards|a hotel games room;a large flat floor;the corner pocket|billiards is played on a table with a stick; bowling rolls a ball at pins|billiards 是台球；bowling 是保龄球|antics=antics are silly actions, not a table game=antics 是滑稽动作;seesaw=a seesaw is in a playground, not a games room=seesaw 是跷跷板;snowball=a snowball melts, it needs no table=snowball 是雪球;polo=polo is played on horses, not on a table=polo 是马球|play billiards · a billiards table|double l: *bil-liards*|两个 l
      polo|a prince on Sunday;strong fast horses;ponies' legs|polo is played on horseback; hockey is played on foot|polo 是马球；hockey 是曲棍球|seesaw/Seesaw=a seesaw is for children, not ridden on horses=seesaw 是跷跷板;billiards/Billiards=billiards is a table game, not on horseback=billiards 是台球|a polo match · polo ponies|*polo* ends *-o*|以 *-o* 结尾
      seesaw|twins up and down;prices rising and falling;a playground|a seesaw goes up and down; a swing goes back and forth|seesaw 是跷跷板；swing 是秋千|fiddle=a fiddle is an instrument, not a board to sit on=fiddle 是小提琴;boxer=a boxer is a person, not playground equipment=boxer 是拳击手;frolicked=to frolic is to play happily, not to rise and fall=frolic 是嬉戏;romped=to romp is to play roughly, not to rise and fall=romp 是嬉闹|play on the seesaw · prices seesawed|*see* + *saw*, one word|*see* 加 *saw*，写成一个词
      snowball|children in the park;a small lie;a little club|to snowball is to grow faster and faster; to grow is simply to get bigger|snowball 是滚雪球般增大；grow 是增长|fiddles=a fiddle is an instrument, it cannot be thrown in play=fiddle 是小提琴;boxers=a boxer is a person, not thrown=boxer 是拳击手;frolic/frolicked=to frolic is to play happily, not to grow bigger=frolic 是嬉戏;romp/romped=to romp is to play roughly, not to grow bigger=romp 是嬉闹;fiddle=a fiddle is an instrument, not a ball of snow=fiddle 是小提琴;boxer=a boxer is a person, not snow=boxer 是拳击手|throw a snowball · snowball into|*snow* + *ball*, one word|*snow* 加 *ball*，写成一个词
      boxer|morning training for a fight;stepping into a ring;a gold medal|a boxer fights with gloves; a wrestler holds and throws|boxer 是拳击手；wrestler 是摔跤手|fiddle/fiddles=a fiddle is an instrument, it does not train=fiddle 是小提琴;seesaw/seesaws=a seesaw is playground equipment, not a fighter=seesaw 是跷跷板;buffoon=a buffoon is a fool, not a fighter=buffoon 是小丑|a heavyweight boxer · a boxer's gloves|*box* + *-er*|*box* 加 *-er*
      antics|a clown;a puppy chasing its tail;sent to the head teacher|antics are silly actions; tricks are skillful acts|antics 是滑稽动作；tricks 是把戏|billiards=billiards is a table game, not silly behavior=billiards 是台球;polo=polo is a game on horseback, not silly behavior=polo 是马球|the clown's antics · his antics in class|always plural: *antics*|总是复数
      frolic|lambs in spring fields;children in the waves;dolphins by a boat|to frolic is to play happily; to romp is to play roughly|frolic 是嬉戏；romp 是嬉闹|seesawed/seesaw/seesawing=to seesaw is to go up and down, not to play happily=seesaw 是上下起伏;snowballed=to snowball is to grow fast, not to play=snowball 是滚雪球;fiddle/fiddling=to fiddle is to play the violin or fidget, not to leap in play=fiddle 是拉小提琴|frolic in the waves · lambs frolicking|add k: *frolicked*|加 k
      romp|puppies on the grass;kids before bed;a 6-0 win|to romp is to play roughly or win easily; to frolic is to play happily|romp 是嬉闹、轻松获胜；frolic 是嬉戏|seesawed/seesaw=to seesaw is to go up and down, not to play roughly=seesaw 是上下起伏;fiddled/fiddle=to fiddle is to play the violin or fidget, not to play roughly=fiddle 是拉小提琴|romp to victory · romp in the garden|*romp* ends *-mp*|以 *-mp* 结尾
      buffoon|silly hats at parties;sit down;men falling into ponds|a buffoon acts the fool; a clown performs in a circus|buffoon 是小丑、蠢人；clown 是马戏团小丑|billiards=billiards is a game, not a person=billiards 是台球;polo=polo is a sport on horseback, not someone who acts the fool=polo 是马球;seesaw=a seesaw is playground equipment, not a person=seesaw 是跷跷板;fiddle=a fiddle is an instrument, not a person=fiddle 是小提琴|play the buffoon · pure buffoonery|double f, double o: *buf-foon*|两个 f、两个 o
    `,
  },
});

/** topics are the word topics of art and performance. */
export const topics: readonly TopicDef[] = [stylesAndStage, gamesAndClowning].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [stylesAndStage, gamesAndClowning].map((v) => v.batch);
