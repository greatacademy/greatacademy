// C1 words of moving the body: ways of moving on the feet, and moving the body where you are
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const feet = vocabularyTopic({
  id: "c1-words-the-body-moving-1",
  title: t("Moving the body, 1", "身体的动作（一）"),
  summary: t(
    "Ways of moving on the feet: crawl, kneel, tiptoe and stride; prance, pounce, prowl and tread; trample and stumble.",
    "用脚移动的方式：爬、跪、踮着脚走和大步走；欢跳、猛扑、潜行和踩；践踏和绊倒。",
  ),
  intro: t(
    "A baby **crawls** on hands and knees, a gardener **kneels** to pull weeds, you **tiptoe** past someone sleeping, and a captain **strides** onto the field with long steps. A pony **prances** happily, a cat **pounces** on a toy, a fox **prowls** quietly at night, and you **tread** carefully on ice. Cows **trample** crops under their feet, and you **stumble** when you trip and nearly fall.",
    "宝宝用手和膝盖 **crawls**（爬），园丁 **kneels**（跪下）拔草，你从熟睡的人身边 **tiptoe**（踮着脚走过），队长迈着大步 **strides**（大步走）上场。小马 **prances**（欢跳），猫 **pounces**（猛扑）玩具，狐狸夜里 **prowls**（潜行），你在冰上小心地 **tread**（踩）。牛群 **trample**（践踏）庄稼，你被绊了一下差点摔倒就是 **stumble**（绊倒）。",
  ),
  prerequisites: ["c1-words-hands-2"],
  words: [
    word(
      "crawl crawls crawled crawling",
      "to move on your hands and knees, or to move very slowly",
      "爬；缓慢行进",
      "The baby {crawled} across the floor to reach her toy.|flew sailed | Traffic {crawled} along the road in the snow.|raced zoomed | An ant {crawled} up my leg.|swam galloped",
      "crowd brawl",
    ),
    word(
      "kneel kneels knelt kneeling",
      "to go down or stay with your knees on the ground",
      "跪；跪下",
      "She {knelt} down to tie her little brother's shoe.|galloped flew | The gardener was {kneeling} on a cushion while she pulled weeds.|swimming flying | {Kneel} by the stream to fill your bottle.|Fly Sail",
      "knee feel",
    ),
    word(
      "tiptoe tiptoes tiptoed tiptoeing",
      "to walk quietly on the front of your feet, or the tips of your toes",
      "踮着脚走；脚尖",
      "We {tiptoed} past the sleeping baby.|stomped thundered | She {tiptoed} up the stairs so she wouldn't wake anyone.|marched stamped | He stood on {tiptoe} to reach the top shelf.|elbows knees",
      "tiptop topple",
    ),
    word(
      "stride strides strode striding",
      "to walk with long, confident steps, or one long step",
      "大步走；一大步",
      "The captain {strode} confidently onto the field.|crept shuffled | With her long legs, she can cross the path in a few {strides}.|naps blinks | The winner {strode} up to the stage to collect her prize.|crawled slept",
      "stripe strive",
    ),
    word(
      "prance prances pranced prancing",
      "to move with high, lively steps",
      "欢跳；昂首阔步",
      "The pony {pranced} happily around the field.|slept sank | The children {pranced} around in their party costumes.|wept slumped | The horses {pranced} proudly in the parade.|limped dozed",
      "prince France",
    ),
    word(
      "pounce pounces pounced pouncing",
      "to jump suddenly onto something to catch it",
      "猛扑；突然袭击",
      "The cat {pounced} on the toy mouse.|slept yawned | The fox waited quietly in the grass, then {pounced}.|retreated sneezed | The kitten {pounces} on anything that moves.|naps sits",
      "bounce pounds",
    ),
    word(
      "prowl prowls prowled prowling",
      "to move around quietly, especially when hunting",
      "潜行；徘徊觅食",
      "A fox {prowled} around the henhouse at night.|slept danced | The tiger {prowls} through the long grass looking for food.|bathes sings | We heard a cat {prowling} in the garden after dark.|swimming snoring",
      "growl prow",
    ),
    word(
      "tread treads trod trodden treading",
      "to put your foot down on something, or to walk",
      "踩；踏；行走",
      "Be careful not to {tread} on the flowers.|water plant | He {trod} on a toy brick in the dark and yelled.|slept wrote | {Tread} carefully on the icy path.|Swim Sing",
      "thread treat",
    ),
    word(
      "trample tramples trampled trampling",
      "to step heavily on something and damage it",
      "践踏；踩坏",
      "The cows {trampled} the farmer's crops.|watered harvested | Don't {trample} the flower beds when you fetch the ball.|water weed | The crowd {trampled} the grass flat at the concert.|watered painted",
      "tremble sample",
    ),
    word(
      "stumble stumbles stumbled stumbling",
      "to trip and almost fall, or to make mistakes when speaking",
      "绊倒；结结巴巴地说",
      "She {stumbled} over a tree root and nearly fell.|danced floated | He {stumbled} over the long words when he read aloud.|breezed sang | In the dark, I {stumbled} up the stairs.|flew raced",
      "tumble rumble",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *crawl* on hands and knees, *kneel* on your knees, *tiptoe* quietly, *stride* with long steps, and *prance* with high, lively steps.",
        "*crawl* 是手膝着地爬，*kneel* 是跪，*tiptoe* 是轻手轻脚踮脚走，*stride* 是迈大步，*prance* 是高抬腿欢跳。",
      ),
      meaning: t(
        "Animals *pounce* to catch and *prowl* to hunt; you *tread* on things, *trample* them flat, and *stumble* when you trip.",
        "动物 *pounce* 是扑上去抓，*prowl* 是悄悄觅食；*tread* 是踩上去，*trample* 是踩坏，*stumble* 是被绊。",
      ),
      spell: t(
        "*Kneel* has a silent k and its past is *knelt*; *stride* becomes *strode*; *tread* becomes *trod*.",
        "*kneel* 的 k 不发音，过去式是 *knelt*；*stride* 变 *strode*；*tread* 变 *trod*。",
      ),
    },
    notes: `
      crawl|a baby reaching a toy;traffic in the snow;an ant on a leg|crawl moves on hands and knees; brawl is a rough fight|crawl 是爬；brawl 是斗殴|flew=a baby on the floor can't fly=fly 是飞;sailed=a baby doesn't cross the floor by boat=sail 是航行;raced=traffic in snow moves slowly=race 是飞驰;zoomed=snowy roads don't let cars go very fast=zoom 是疾驰;swam=an ant on a leg isn't in water=swim 是游;galloped=an ant has no hooves to run like a horse=gallop 是疾驰|crawl along · crawl on all fours|*crawl* has *aw*|*crawl* 含 *aw*
      kneel|tying a brother's shoe;a gardener on a cushion;filling a bottle at a stream|kneel is to go down on your knees; knee is the joint|kneel 是跪；knee 是膝盖|galloped=you don't gallop down to tie a shoe=gallop 是飞奔;flew=tying a shoe needs you low on the ground=fly 是飞;swimming=a gardener on a cushion isn't in water=swim 是游泳;flying=pulling weeds happens on the ground=fly 是飞;fly/Fly=you can't fly by a stream to fill a bottle=fly 是飞;sail/Sail=filling a bottle by a stream isn't sailing=sail 是航行|kneel down · on bended knee|silent k, past *knelt*|k 不发音，过去式 *knelt*
      tiptoe|past a sleeping baby;up the stairs quietly;reaching the top shelf|tiptoe is walking quietly on your toes; tiptop is excellent|tiptoe 是踮着脚走；tiptop 是一流的|stomped=walking past a sleeping baby is quiet=stomp 是重踏;thundered=thundering past would wake the baby=thunder 是轰隆地走;marched=marching up stairs is loud=march 是齐步走;stamped=stamping would wake everyone=stamp 是跺脚;elbows=you can't stand on your elbows to reach higher=elbow 是肘;knees=standing on your knees makes you lower=knee 是膝盖|on tiptoe · tiptoe past|*tip* + *toe*|*tip* 加 *toe*
      stride|a captain onto the field;crossing a path;a winner to the stage|stride is long confident steps; strive is to try hard|stride 是大步走；strive 是努力|crept=walking confidently isn't moving quietly to hide=creep 是蹑手蹑脚;shuffled=confident steps aren't dragging your feet=shuffle 是拖着脚走;naps=long legs cross a path in steps, not sleeps=nap 是小睡;blinks=you can't cross a path in eye movements=blink 是眨眼;crawled=a winner collecting a prize walks proudly=crawl 是爬;slept=you can't collect a prize asleep=sleep 是睡|stride across · in a few strides|past *strode*, past participle *stridden*|过去式 *strode*，过去分词 *stridden*
      prance|a pony in a field;children in costumes;horses in a parade|prance is lively high steps; prince is a king's son|prance 是欢跳；prince 是王子|slept=a happy pony moving around isn't asleep=sleep 是睡;sank=a pony in a field doesn't sink=sink 是下沉;wept=children in party costumes aren't crying=weep 是哭泣;slumped=lively children aren't sinking down tired=slump 是瘫坐;limped=proud horses in a parade aren't hurt=limp 是跛行;dozed=horses in a parade aren't napping=doze 是打盹|prance around · prance proudly|*prance* ends in *-nce*|*prance* 以 *-nce* 结尾
      pounce|a toy mouse;a fox in the grass;anything that moves|pounce jumps on to catch; bounce springs back up|pounce 是猛扑；bounce 是弹起|slept=a cat catching a toy mouse isn't asleep=sleep 是睡;yawned=yawning doesn't catch a mouse=yawn 是打哈欠;retreated=a fox waiting to attack doesn't move back=retreat 是撤退;sneezed=a fox ready to jump doesn't sneeze at prey=sneeze 是打喷嚏;naps=a kitten chasing movement isn't sleeping=nap 是小睡;sits=sitting doesn't catch moving things=sit 是坐|pounce on · ready to pounce|*pounce* rhymes with *bounce*|*pounce* 和 *bounce* 押韵
      prowl|a fox at night;a tiger in long grass;a cat after dark|prowl moves quietly to hunt; growl is a low angry sound|prowl 是潜行；growl 是低吼|slept=a fox around a henhouse at night is hunting=sleep 是睡;danced=a fox near hens isn't dancing=dance 是跳舞;bathes=a tiger looking for food isn't washing=bathe 是洗澡;sings=tigers hunting are silent=sing 是唱;swimming=a cat in the garden isn't in water=swim 是游泳;snoring=a moving cat isn't asleep=snore 是打鼾|prowl around · on the prowl|*prowl* has *ow*|*prowl* 含 *ow*
      tread|flowers;a toy brick in the dark;an icy path|tread is to put your foot down; thread is a thin string|tread 是踩；thread 是线|water=being careful not to step on flowers isn't watering=water 是浇水;plant=you don't plant on flowers=plant 是种;slept=yelling in the dark comes from stepping on something sharp=sleep 是睡;wrote=you don't write on a toy brick in the dark=write 是写;swim/Swim=you can't swim on an icy path=swim 是游泳;sing/Sing=singing isn't how you walk on ice=sing 是唱|tread on · tread carefully|past *trod*, past participle *trodden*|过去式 *trod*，过去分词 *trodden*
      trample|cows and crops;flower beds and a ball;a crowd and grass|trample damages by stepping; tremble is to shake|trample 是践踏；tremble 是颤抖|watered=cows and a crowd crush what they walk on, they don't water it=water 是浇水;harvested=cows don't gather crops in=harvest 是收割;water=running for a ball, you might crush flowers, not water them=water 是浇水;weed=you don't clear weeds while fetching a ball=weed 是除草;painted=a crowd doesn't paint grass flat=paint 是涂|trample on · trampled flat|*tramp* + *-le*|*tramp* 加 *-le*
      stumble|a tree root;long words read aloud;stairs in the dark|stumble trips or makes mistakes; tumble falls over|stumble 是绊倒；tumble 是跌倒|danced=tripping on a root isn't dancing=dance 是跳舞;floated=nearly falling isn't floating=float 是漂浮;breezed=struggling with long words isn't doing it easily=breeze 是轻松通过;sang=reading aloud isn't singing=sing 是唱;flew=climbing stairs in the dark isn't flying=fly 是飞;raced=in the dark you can't run fast=race 是飞奔|stumble over · stumble across|*stumble* ends in *-ble*|*stumble* 以 *-ble* 结尾
    `,
  },
});

const body = vocabularyTopic({
  id: "c1-words-the-body-moving-2",
  title: t("Moving the body, 2", "身体的动作（二）"),
  summary: t(
    "Moving the body where you are: hover, sag, droop and stiffen; shrug, wink, gulp and sniff; stoop and slouch.",
    "原地活动身体：悬停、下垂、耷拉和变僵硬；耸肩、眨眼示意、大口吞咽和嗅；弯腰和无精打采地坐。",
  ),
  intro: t(
    "A hummingbird **hovers** in the air over a flower, an old sofa **sags** in the middle, flowers **droop** without water, and a cat **stiffens** when it sees a dog. You **shrug** your shoulders when you don't know, **wink** to show you're joking, **gulp** down milk, and **sniff** milk to see if it's fresh. You **stoop** to pick up a coin, and you **slouch** in a chair when you're bored.",
    "蜂鸟在花上 **hovers**（悬停），旧沙发中间 **sags**（下陷），花缺水会 **droop**（耷拉），猫见到狗身体 **stiffens**（变僵硬）。不知道时你会 **shrug**（耸肩），开玩笑时 **wink**（眨眼示意），把牛奶 **gulp**（大口吞下），**sniff**（嗅）牛奶看是否新鲜。你 **stoop**（弯腰）捡硬币，无聊时在椅子上 **slouch**（懒散地坐着）。",
  ),
  prerequisites: ["c1-words-the-body-moving-1"],
  words: [
    word(
      "hover hovers hovered hovering",
      "to stay in the air in one place, or to wait near someone or something",
      "悬停；徘徊",
      "A hummingbird {hovered} over the flower.|sank swam | The helicopter {hovered} above the field before it landed.|crashed dived | The teacher {hovered} by the door, waiting to speak.|napped melted",
      "cover however",
    ),
    word(
      "sag sags sagged sagging",
      "to sink or bend downward, especially in the middle",
      "下陷；下垂",
      "The old sofa {sags} in the middle.|shines grows | The shelf {sagged} under the weight of the books.|rose floated | His shoulders {sagged} when he heard the bad news.|lifted danced",
      "saga bag",
    ),
    word(
      "droop droops drooped drooping",
      "to hang down because of weakness or tiredness",
      "耷拉；下垂",
      "The flowers {drooped} because nobody watered them.|bloomed sparkled | Her eyelids began to {droop} as the long film went on.|sparkle twinkle | The puppy's ears {droop} when he is sad.|sing glow",
      "drop troop",
    ),
    word(
      "stiffen stiffens stiffened stiffening",
      "to become stiff, firm or hard to move",
      "变僵硬；变硬",
      "The cat's body {stiffened} when it saw the dog.|relaxed melted | My legs {stiffen} if I sit too long.|grow lengthen | The cream {stiffens} when you whisk it.|melts spills",
      "soften listen",
    ),
    word(
      "shrug shrugs shrugged shrugging",
      "to lift your shoulders to show you don't know or don't care",
      "耸肩",
      "When I asked where the keys were, he just {shrugged}.|cheered sneezed | She {shrugged} her shoulders and said she didn't know.|washed painted | He gave a {shrug} to show he didn't care.|cheer bow",
      "shrub smug",
    ),
    word(
      "wink winks winked winking",
      "to close one eye quickly as a sign, or to shine on and off",
      "眨眼示意；闪烁",
      "Grandpa {winked} at me to show he was joking.|frowned glared | She gave him a {wink} across the room to say all was well.|scowl yell | The stars seemed to {wink} in the night sky.|shout roar",
      "wing link",
    ),
    word(
      "gulp gulps gulped gulping",
      "to swallow quickly or in large amounts, or because you are nervous",
      "大口吞咽；紧张地咽",
      "He {gulped} down his milk and ran to school.|sipped spilled | She {gulped} nervously before going on stage.|laughed sneezed | He drank the water in one {gulp}.|bite stir",
      "gull golf",
    ),
    word(
      "sniff sniffs sniffed sniffing",
      "to breathe in through your nose to smell something, or because you have a cold",
      "嗅；吸鼻子",
      "The dog {sniffed} the grass for a long time.|painted read | She {sniffed} the milk to see if it was still fresh.|stirred shook | He had a cold and kept {sniffing} all through class.|singing whistling",
      "snuff stiff",
    ),
    word(
      "stoop stoops stooped stooping",
      "to bend the top half of your body forward and down",
      "弯腰；驼背",
      "He {stooped} to pick up a coin from the floor.|jumped climbed | The old man {stoops} as he walks with his stick.|leaps gallops | Tall people have to {stoop} to get through the low door.|stretch jump",
      "stop scoop",
    ),
    word(
      "slouch slouches slouched slouching",
      "to sit, stand or walk with your shoulders bent forward in a lazy way",
      "无精打采地坐；懒散地站",
      "Sit up straight and don't {slouch} at your desk.|sing paint | He {slouched} in his chair, looking bored.|stood marched | Teenagers often {slouch} when they are tired.|sprint salute",
      "couch pouch",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Things *hover* in the air, *sag* in the middle, *droop* when weak, and *stiffen* when tense; you *shrug* when you don't know.",
        "东西在空中 *hover*，中间 *sag*，无力时 *droop*，紧张时 *stiffen*；不知道时你会 *shrug*。",
      ),
      meaning: t(
        "You *wink* with one eye, *gulp* quickly, *sniff* through your nose, *stoop* to bend down, and *slouch* in a lazy way.",
        "*wink* 是眨一只眼，*gulp* 是大口吞，*sniff* 是用鼻子嗅，*stoop* 是弯下腰，*slouch* 是懒散地坐或站。",
      ),
      spell: t(
        "*Sag*, *shrug* and *gulp*: only *sag* and *shrug* double the last letter (*sagged*, *shrugged*); *gulp* gives *gulped*; *sniff* has a double f.",
        "*sag* 和 *shrug* 要双写词尾（*sagged*、*shrugged*），*gulp* 变 *gulped*；*sniff* 有两个 f。",
      ),
    },
    notes: `
      hover|a hummingbird over a flower;a helicopter before landing;a teacher by the door|hover stays in the air in one place; cover is to put something over|hover 是悬停；cover 是覆盖|sank=a hummingbird stays up, not down=sink 是下沉;swam=a bird over a flower isn't in water=swim 是游;crashed=a helicopter that then landed didn't crash=crash 是坠毁;dived=staying in place before landing isn't plunging=dive 是俯冲;napped=a teacher waiting to speak is awake=nap 是小睡;melted=a teacher doesn't turn to liquid=melt 是融化|hover over · hover nearby|*hover* has one v|*hover* 只有一个 v
      sag|an old sofa;a shelf of books;shoulders at bad news|sag sinks in the middle; a saga is a long story|sag 是下陷；saga 是长篇故事|shines=an old sofa isn't bright=shine 是发光;grows=a sofa doesn't get bigger=grow 是长大;rose=heavy books push a shelf down, not up=rise 是升起;floated=a shelf under weight doesn't float=float 是漂浮;lifted=shoulders fall at bad news, not rise=lift 是抬起;danced=shoulders don't dance at bad news=dance 是跳舞|sag in the middle · sagging shoulders|*sag*, *sagged*, *sagging*|*sag* 变 *sagged*、*sagging*
      droop|flowers without water;eyelids in a long film;a sad puppy's ears|droop hangs down weakly; drop falls|droop 是耷拉；drop 是掉落|bloomed=flowers nobody watered don't open up=bloom 是开花;sparkled=thirsty flowers don't shine=sparkle 是闪耀;sparkle=tired eyelids don't shine=sparkle 是闪烁;twinkle=sleepy eyelids don't twinkle=twinkle 是闪烁发光;sing=ears can't sing=sing 是唱;glow=a sad puppy's ears don't shine=glow 是发光|drooping flowers · droop with tiredness|*droop* has *oo*|*droop* 含 *oo*
      stiffen|a cat seeing a dog;legs after sitting;whisked cream|stiffen becomes stiff; soften becomes soft|stiffen 是变僵硬；soften 是变软|relaxed=a cat facing a dog becomes tense=relax 是放松;melted=a cat's body doesn't turn liquid=melt 是融化;grow=legs don't get bigger from sitting=grow 是长大;lengthen=sitting doesn't make legs longer=lengthen 是变长;melts=whisking cream doesn't make it liquid=melt 是融化;spills=whisked cream stays in the bowl=spill 是洒出|stiffen with fear · stiffen up|*stiff* + *-en*|*stiff* 加 *-en*
      shrug|being asked about keys;saying you don't know;not caring|shrug lifts the shoulders; a shrub is a small bush|shrug 是耸肩；shrub 是灌木|cheered=not knowing where the keys are isn't a cause to cheer=cheer 是欢呼;sneezed=a sneeze isn't an answer=sneeze 是打喷嚏;washed=you don't wash your shoulders to say you don't know=wash 是洗;painted=painting shoulders doesn't answer=paint 是涂色;cheer=a cheer shows you do care=cheer 是欢呼;bow=a bow is a polite greeting, not not caring=bow 是鞠躬|shrug your shoulders · with a shrug|*shrug*, *shrugged*|*shrug* 变 *shrugged*
      wink|grandpa joking;all is well across a room;stars at night|wink closes one eye as a sign; a wing is for flying|wink 是眨眼示意；wing 是翅膀|frowned=a joking grandpa isn't looking cross=frown 是皱眉;glared=you don't stare angrily when joking=glare 是怒视;scowl=saying all is well isn't an angry look=scowl 是怒容;yell=across a room a silent sign isn't a shout=yell 是喊叫;shout=stars can't shout=shout 是喊;roar=stars don't roar=roar 是咆哮|wink at · give a wink|*wink* ends in *-nk*|*wink* 以 *-nk* 结尾
      gulp|milk before school;nerves before going on stage;water in one go|gulp swallows quickly; a gull is a seabird|gulp 是大口吞；gull 是海鸥|sipped=rushing to school isn't drinking slowly=sip 是小口喝;spilled=you drink it down before running, not spill it=spill 是洒;laughed=nervousness before the stage isn't laughter=laugh 是笑;sneezed=nerves make you swallow, not sneeze=sneeze 是打喷嚏;bite=you don't drink water in a bite=bite 是咬;stir=drinking in one go isn't stirring=stir 是搅拌|gulp down · in one gulp|*gulp* ends in *-lp*|*gulp* 以 *-lp* 结尾
      sniff|a dog in the grass;checking milk;a cold in class|sniff breathes in through the nose; stiff is hard to bend|sniff 是嗅；stiff 是僵硬的|painted=a dog doesn't paint grass=paint 是涂色;read=dogs can't read=read 是读;stirred=you check freshness by smelling, not stirring=stir 是搅拌;shook=shaking milk doesn't tell you if it's fresh=shake 是摇;singing=a cold makes your nose run, not you sing=sing 是唱;whistling=whistling through a class isn't caused by a cold=whistle 是吹口哨|sniff the air · keep sniffing|*sniff* has a double f|*sniff* 有两个 f
      stoop|a coin on the floor;an old man with a stick;a low door|stoop bends down; scoop lifts with a spoon|stoop 是弯腰；scoop 是舀|jumped=you bend down for a coin, not jump=jump 是跳;climbed=picking up from the floor isn't climbing=climb 是爬;leaps=an old man with a stick doesn't jump=leap 是跳跃;gallops=a man with a stick doesn't run like a horse=gallop 是飞奔;stretch=stretching makes you taller for a low door=stretch 是伸展;jump=jumping would hit your head on a low door=jump 是跳|stoop down · walk with a stoop|*stoop* has *oo*|*stoop* 含 *oo*
      slouch|sitting up straight;bored in a chair;tired teenagers|slouch sits lazily bent; a couch is a sofa|slouch 是懒散地坐；couch 是沙发|sing=sitting up straight is about posture, not singing=sing 是唱;paint=sitting straight has nothing to do with painting=paint 是画;stood=slumped in a chair isn't standing=stand 是站;marched=bored in a chair isn't marching=march 是行进;sprint=tired teenagers don't run fast=sprint 是冲刺;salute=tired teenagers don't stand smartly=salute 是敬礼|don't slouch · slouch in a chair|*slouch* has *ou*|*slouch* 含 *ou*
    `,
  },
});

/** topics are the word topics of moving the body. */
export const topics: readonly TopicDef[] = [feet, body].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [feet, body].map((v) => v.batch);
