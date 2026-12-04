// C1 words of more actions: what the mouth and eyes do, and pulling, carrying and placing things
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const mouthAndEyes = vocabularyTopic({
  id: "c1-words-more-actions-1",
  title: t("More actions, 1", "更多动作（一）"),
  summary: t(
    "The mouth and the eyes: lick, gnaw, nibble and munch; slurp and suck; glance, squint, gaze and peep.",
    "嘴和眼睛的动作：舔、啃、小口咬和大声嚼；啜吸和吮吸；瞥、眯眼、凝视和偷看。",
  ),
  intro: t(
    "A puppy **licks** your face, a dog **gnaws** a bone, a rabbit **nibbles** a carrot, and children **munch** popcorn. You **slurp** noodle soup noisily and **suck** juice through a straw. You **glance** quickly at your watch, **squint** in bright sunlight, **gaze** at the stars for a long time, and **peep** through a keyhole.",
    "小狗 **licks**（舔）你的脸，狗 **gnaws**（啃）骨头，兔子 **nibbles**（小口咬）胡萝卜，孩子们 **munch**（大声嚼）爆米花。你 **slurp**（呼噜地喝）面汤，用吸管 **suck**（吸）果汁。你 **glance**（瞥）一眼手表，在强光下 **squint**（眯眼），长久地 **gaze**（凝视）星空，从钥匙孔 **peep**（偷看）。",
  ),
  prerequisites: ["c1-words-going-and-coming-2"],
  words: [
    word(
      "lick licks licked licking",
      "to move your tongue over something",
      "舔",
      "The puppy {licked} my face to say hello.|bit scratched | She {licked} the spoon after stirring the cake mix.|washed dropped | Flames {licked} at the logs in the fireplace.|froze soaked",
      "lack lock",
    ),
    word(
      "gnaw gnaws gnawed gnawing",
      "to keep biting something hard, or to worry someone for a long time",
      "啃；折磨",
      "The dog {gnawed} on a bone for hours.|barked sneezed | Mice had {gnawed} a hole in the sack of rice.|sewn painted | A worry {gnawed} at her all through the exam.|smiled sang",
      "gnat claw",
    ),
    word(
      "nibble nibbles nibbled nibbling",
      "to eat something with small, quick bites",
      "小口咬；一点点地吃",
      "The rabbit {nibbled} a carrot.|swallowed roasted | She {nibbled} at her sandwich because she wasn't hungry.|gobbled devoured | Little fish {nibbled} at our toes in the shallow water.|kicked stamped",
      "nimble pebble",
    ),
    word(
      "munch munches munched munching",
      "to eat something noisily and steadily",
      "大声地嚼；津津有味地吃",
      "The children {munched} popcorn during the film.|poured drank | The horse {munched} happily on the hay.|slept galloped | He was {munching} an apple on the way to school.|drinking throwing",
      "lunch bunch",
    ),
    word(
      "slurp slurps slurped slurping",
      "to drink or eat something noisily",
      "呼噜呼噜地喝",
      "He {slurped} his noodle soup noisily.|sliced baked | Please don't {slurp} your drink: it's rude.|freeze bake | The dog {slurped} water from its bowl.|barked dug",
      "slump slur",
    ),
    word(
      "suck sucks sucked sucking",
      "to pull liquid or air into your mouth, or to pull something in",
      "吸；吮",
      "The baby {sucked} her thumb as she fell asleep.|bit washed | She {sucked} the juice through a straw.|poured spilled | The vacuum cleaner {sucks} up the dust.|paints spills",
      "duck sock",
    ),
    word(
      "glance glances glanced glancing",
      "to look at something quickly, or a quick look",
      "瞥；扫视",
      "She {glanced} at her watch and hurried off.|stared gaped | He took a quick {glance} at the map.|nap bite | I {glanced} up and saw a rainbow.|slept sneezed",
      "glimpse dance",
    ),
    word(
      "squint squints squinted squinting",
      "to look with your eyes partly closed",
      "眯眼；眯着眼看",
      "She {squinted} in the bright sunlight.|yawned shouted | He {squinted} at the tiny writing on the label.|laughed whistled | Without his glasses, Grandpa has to {squint} to read.|sing hop",
      "squirt squid",
    ),
    word(
      "gaze gazes gazed gazing",
      "to look at something for a long time, or such a look",
      "凝视；注视",
      "We lay on the grass and {gazed} at the stars.|barked shouted | She {gazed} out of the window, lost in thought.|jumped shouted | He couldn't take his {gaze} off the beautiful painting.|hat coat",
      "graze glaze",
    ),
    word(
      "peep peeps peeped peeping",
      "to look quickly and secretly, or to come slowly into view",
      "偷看；探出",
      "The children {peeped} through the keyhole.|kicked painted | The sun {peeped} out from behind the clouds.|roared fell | Take a {peep} at the baby: she's asleep.|shout jump",
      "deep keep",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *lick* with your tongue, *gnaw* hard things, *nibble* in small bites, *munch* noisily, and *slurp* drinks loudly.",
        "*lick* 是用舌头舔，*gnaw* 是啃硬东西，*nibble* 是小口咬，*munch* 是大声嚼，*slurp* 是大声喝。",
      ),
      meaning: t(
        "You *suck* through a straw, *glance* quickly, *squint* with eyes half-closed, *gaze* for a long time, and *peep* secretly.",
        "*suck* 是用吸管吸，*glance* 是快速一瞥，*squint* 是眯眼看，*gaze* 是久久凝视，*peep* 是偷偷看。",
      ),
      spell: t(
        "*Gnaw* has a silent g; *nibble* has a double b; *slurp* is spelled with *ur*.",
        "*gnaw* 的 g 不发音；*nibble* 有两个 b；*slurp* 用 *ur* 拼写。",
      ),
    },
    notes: `
      lick|a puppy's hello;a spoon after cake mix;flames at logs|lick moves the tongue over; lock closes with a key|lick 是舔；lock 是锁|bit=a friendly hello isn't a bite=bite 是咬;scratched=saying hello isn't scratching=scratch 是抓;washed=you taste the cake mix off a spoon=wash 是洗;dropped=you clean a spoon with your tongue, not drop it=drop 是掉;froze=flames don't freeze=freeze 是冻;soaked=flames don't soak=soak 是浸湿|lick your lips · lick the spoon|*lick* ends in *-ck*|*lick* 以 *-ck* 结尾
      gnaw|a dog and a bone;mice and a sack;a worry in an exam|gnaw keeps biting; claw is a sharp nail|gnaw 是啃；claw 是爪|barked=you bark at a bone, not on it for hours=bark 是吠;sneezed=a dog doesn't sneeze on a bone for hours=sneeze 是打喷嚏;sewn=mice don't sew=sew 是缝;painted=mice can't paint=paint 是画;smiled=a worry doesn't smile=smile 是微笑;sang=worry doesn't sing=sing 是唱|gnaw on a bone · gnawing worry|silent g in *gnaw*|*gnaw* 的 g 不发音
      nibble|a rabbit and a carrot;a sandwich when not hungry;fish at toes|nibble eats in small bites; nimble is quick and light|nibble 是小口咬；nimble 是灵活的|swallowed=a rabbit takes small bites, not one swallow=swallow 是吞;roasted=a rabbit doesn't cook=roast 是烤;gobbled=not being hungry means eating little=gobble 是狼吞虎咽;devoured=someone who isn't hungry doesn't eat hungrily=devour 是吞食;kicked=fish have no feet=kick 是踢;stamped=fish can't stamp=stamp 是跺|nibble at · have a nibble|*nibble* has a double b|*nibble* 有两个 b
      munch|popcorn in a film;a horse on hay;an apple on the way to school|munch eats noisily; lunch is a midday meal|munch 是大声嚼；lunch 是午餐|poured=popcorn isn't poured into your mouth=pour 是倒;drank=popcorn isn't a drink=drink 是喝;slept=a happy horse eating hay isn't asleep=sleep 是睡;galloped=a horse eating hay isn't running=gallop 是飞奔;drinking=you don't drink an apple=drink 是喝;throwing=eating on the way isn't throwing=throw 是扔|munch on · munch an apple|*munch* ends in *-nch*|*munch* 以 *-nch* 结尾
      slurp|noodle soup;a drink and good manners;a dog at a bowl|slurp drinks noisily; slump falls heavily|slurp 是呼噜地喝；slump 是瘫倒|sliced=you don't slice soup=slice 是切;baked=you don't bake soup noisily=bake 是烤;freeze=freezing a drink isn't rude=freeze 是冷冻;bake=you can't bake a drink=bake 是烤;barked=a dog drinks water from a bowl=bark 是吠;dug=a dog doesn't dig water=dig 是挖|slurp soup · a noisy slurp|*slurp* has *ur*|*slurp* 含 *ur*
      suck|a baby's thumb;juice through a straw;a vacuum cleaner|suck pulls in; sock is for your foot|suck 是吸；sock 是袜子|bit=a sleepy baby doesn't bite her thumb=bite 是咬;washed=a baby falling asleep isn't washing=wash 是洗;poured=a straw pulls juice in, not pours=pour 是倒;spilled=juice through a straw goes into your mouth=spill 是洒;paints=a vacuum cleaner doesn't paint=paint 是涂;spills=a vacuum cleaner picks dust up=spill 是洒出|suck through a straw · suck up|*suck* ends in *-ck*|*suck* 以 *-ck* 结尾
      glance|a watch before hurrying;a quick look at a map;a rainbow|glance is a quick look; glimpse is a short sight|glance 是瞥；glimpse 是瞥见|stared=someone in a hurry looks quickly, not long=stare 是盯着;gaped=hurrying off isn't staring with an open mouth=gape 是目瞪口呆;nap=you don't take a nap at a map=nap 是小睡;bite=you can't bite at a map=bite 是咬;slept=you can't see a rainbow asleep=sleep 是睡;sneezed=you don't sneeze up to see a rainbow=sneeze 是打喷嚏|glance at · at a glance|*glance* ends in *-nce*|*glance* 以 *-nce* 结尾
      squint|bright sunlight;tiny writing;reading without glasses|squint looks with half-closed eyes; squid is a sea animal|squint 是眯眼；squid 是鱿鱼|yawned=bright light makes you narrow your eyes, not yawn=yawn 是打哈欠;shouted=sunlight doesn't make you shout=shout 是喊;laughed=tiny writing makes you look hard, not laugh=laugh 是笑;whistled=you don't whistle at tiny writing=whistle 是吹口哨;sing=singing doesn't help you read=sing 是唱;hop=hopping doesn't help you read=hop 是单脚跳|squint at · squint in the sun|*squint* has *qu*|*squint* 含 *qu*
      gaze|stars from the grass;a window, lost in thought;a beautiful painting|gaze is a long look; graze is to eat grass|gaze 是凝视；graze 是吃草|barked=people don't bark at the stars=bark 是吠;shouted=lying on the grass looking at stars is quiet=shout 是喊;jumped=someone lost in thought is still=jump 是跳;shouted=lost in thought isn't shouting=shout 是喊;hat=you can't take your hat off a painting=hat 是帽子;coat=you don't take your coat off a painting=coat 是外套|gaze at · a long gaze|*gaze* ends in *-ze*|*gaze* 以 *-ze* 结尾
      peep|a keyhole;the sun behind clouds;a sleeping baby|peep looks secretly; deep goes far down|peep 是偷看；deep 是深的|kicked=you look through a keyhole=kick 是踢;painted=you don't paint through a keyhole=paint 是涂;roared=the sun is silent=roar 是咆哮;fell=the sun coming out doesn't fall=fall 是落下;shout=a sleeping baby needs quiet=shout 是喊;jump=you don't jump at a sleeping baby=jump 是跳|peep through · take a peep|*peep* has *ee*|*peep* 含 *ee*
    `,
  },
});

const moving = vocabularyTopic({
  id: "c1-words-more-actions-2",
  title: t("More actions, 2", "更多动作（二）"),
  summary: t(
    "Pulling, carrying and placing: tug, yank, haul and heave; hoist, lug and tow; stack, scatter and drain.",
    "拉、搬与放：拽、猛拉、拖和用力举；吊起、费力地拖和拖拽；堆叠、撒开和排水。",
  ),
  intro: t(
    "A little boy **tugs** at his mother's sleeve, you **yank** a door open, fishermen **haul** a heavy net, and you **heave** a suitcase onto a truck. Sailors **hoist** the sails, you **lug** a heavy bag to the station, and a truck **tows** a broken car. You **stack** plates neatly, pigeons **scatter** in all directions, and you **drain** the water from pasta.",
    "小男孩 **tugs**（拽）妈妈的袖子，你 **yank**（猛拉）开门，渔民 **haul**（拖）起沉重的渔网，你把箱子 **heave**（用力举）上卡车。水手 **hoist**（升起）船帆，你把重包 **lug**（费力地拖）到车站，卡车 **tows**（拖走）坏车。你把盘子整齐地 **stack**（堆叠），鸽子 **scatter**（四散），你把意面的水 **drain**（沥干）。",
  ),
  prerequisites: ["c1-words-more-actions-1"],
  words: [
    word(
      "tug tugs tugged tugging",
      "to pull something quickly and hard, or such a pull",
      "拽；拉",
      "The little boy {tugged} at his mother's sleeve.|ironed folded | The dog {tugged} hard on its lead.|slept sat | The game of {tug} of war ended when the rope snapped.|chess tag",
      "tag rug",
    ),
    word(
      "yank yanks yanked yanking",
      "to pull something suddenly and hard",
      "猛拉；猛拽",
      "He {yanked} the door open.|tapped stroked | She {yanked} the weeds out of the ground.|planted watered | My brother {yanked} the blanket off me to wake me up.|folded ironed",
      "rank yarn",
    ),
    word(
      "haul hauls hauled hauling",
      "to pull or carry something heavy with effort, or a long hard journey",
      "拖；拉；长途",
      "The fishermen {hauled} the heavy net onto the boat.|painted sewed | We {hauled} the old sofa down the stairs.|folded tickled | It's a long {haul} to the top of the mountain.|nap song",
      "hall howl",
    ),
    word(
      "heave heaves heaved heaving",
      "to lift or pull something heavy with great effort, or to let out a sigh",
      "用力举起；发出（叹息）",
      "They {heaved} the heavy suitcase onto the truck.|whispered tasted | She {heaved} a sigh of relief when the exam was over.|sang painted | With one big {heave}, they pulled the boat onto the sand.|nap whisper",
      "heaven leave",
    ),
    word(
      "hoist hoists hoisted hoisting",
      "to lift something up, often with ropes or a machine",
      "吊起；升起",
      "The sailors {hoisted} the sails as the wind picked up.|sank buried | A crane {hoisted} the steel beams to the top of the building.|buried painted | They {hoisted} the flag at sunrise.|ate buried",
      "host moist",
    ),
    word(
      "lug lugs lugged lugging",
      "to carry or pull something heavy with difficulty",
      "费力地拖；吃力地搬",
      "I had to {lug} my heavy bag all the way to the station.|fold eat | They {lugged} the boxes up to the attic.|sang painted | He {lugs} his guitar everywhere he goes.|eats washes",
      "log lung",
    ),
    word(
      "tow tows towed towing",
      "to pull a vehicle or boat behind another one",
      "拖；拖拽",
      "A truck {towed} our broken car to the garage.|painted ate | The boat was {towing} a water-skier.|eating painting | Our car was {towed} away because it was parked in the wrong place.|sung baked",
      "toe two",
    ),
    word(
      "stack stacks stacked stacking",
      "to put things on top of each other in a neat pile, or such a pile",
      "堆叠；一摞",
      "{Stack} the plates neatly after you dry them.|Throw Drop | There's a {stack} of books on my desk.|puddle flock | The chairs were {stacked} against the wall.|melted planted",
      "stick snack",
    ),
    word(
      "scatter scatters scattered scattering",
      "to throw things in different directions, or to move quickly apart",
      "撒；（使）四散",
      "The pigeons {scattered} when the dog ran at them.|gathered slept | She {scattered} seeds across the garden.|glued ironed | Toys were {scattered} all over the floor.|frozen sewn",
      "chatter scanner",
    ),
    word(
      "drain drains drained draining",
      "to let liquid flow away, or to make someone very tired",
      "排水；沥干；使精疲力竭",
      "{Drain} the pasta and add the sauce.|Freeze Peel | The water {drained} slowly from the bath.|grew climbed | After the long hike, I felt completely {drained}.|refreshed energized",
      "drawn brain",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *tug* at a sleeve, *yank* something suddenly, *haul* a heavy net, *heave* a heavy case, and *hoist* sails up.",
        "*tug* 是拽袖子，*yank* 是猛拉，*haul* 是拖重网，*heave* 是用力举重箱，*hoist* 是升帆。",
      ),
      meaning: t(
        "You *lug* a heavy bag with difficulty, a truck *tows* a car, you *stack* in a pile, *scatter* in all directions, and *drain* the water away.",
        "*lug* 是吃力地拖着重包，卡车 *tows* 车，*stack* 是堆成一摞，*scatter* 是向四处撒，*drain* 是把水排掉。",
      ),
      spell: t(
        "*Tug* and *lug* double to *tugged* and *lugged*; *haul* has *au*; *hoist* has *oi*.",
        "*tug* 和 *lug* 双写成 *tugged*、*lugged*；*haul* 含 *au*；*hoist* 含 *oi*。",
      ),
    },
    notes: `
      tug|a mother's sleeve;a dog on its lead;a rope game|tug pulls quickly; a rug covers a floor|tug 是拽；rug 是地毯|ironed=a little boy wanting attention pulls a sleeve=iron 是熨;folded=a boy doesn't fold his mother's sleeve=fold 是叠;slept=a dog pulling hard isn't asleep=sleep 是睡;sat=a dog sitting doesn't pull hard=sit 是坐;chess=a rope game isn't chess=chess 是国际象棋;tag=the rope game is tug of war=tag 是捉人游戏|tug at · tug of war|*tug*, *tugged*|*tug* 变 *tugged*
      yank|a door open;weeds from the ground;a blanket off a sleeper|yank pulls suddenly; yarn is thread for knitting|yank 是猛拉；yarn 是纱线|tapped=a light tap doesn't open a door=tap 是轻敲;stroked=stroking a door doesn't open it=stroke 是抚摸;planted=pulling weeds out isn't planting=plant 是种;watered=you don't water weeds out of the ground=water 是浇水;folded=to wake you, he pulled the blanket away=fold 是叠;ironed=ironing a blanket doesn't wake you=iron 是熨|yank open · yank out|*yank* ends in *-nk*|*yank* 以 *-nk* 结尾
      haul|a fishing net;an old sofa down stairs;the top of a mountain|haul pulls with effort; a hall is a big room|haul 是拖；hall 是大厅|painted=fishermen pull a heavy net in=paint 是涂;sewed=fishermen pull a net onto the boat, not sew it=sew 是缝;folded=you carry a sofa down stairs=fold 是折叠;tickled=you can't tickle a sofa down stairs=tickle 是挠痒;nap=a mountain climb isn't a short sleep=nap 是小睡;song=a mountain climb isn't a song=song 是歌|haul up · a long haul|*haul* has *au*|*haul* 含 *au*
      heave|a suitcase onto a truck;a sigh after an exam;a boat onto the sand|heave lifts with effort; heaven is the sky above|heave 是用力举；heaven 是天堂|whispered=a heavy suitcase needs force=whisper 是低语;tasted=you don't taste a suitcase=taste 是尝;sang=you don't sing a sigh=sing 是唱;painted=you can't paint a sigh=paint 是画;nap=a nap doesn't pull a boat=nap 是小睡;whisper=a whisper doesn't move a boat=whisper 是低语|heave a sigh · with a heave|*heave* has *ea*|*heave* 含 *ea*
      hoist|sails in the wind;steel beams by a crane;a flag at sunrise|hoist lifts up; a host welcomes guests|hoist 是吊起；host 是主人|sank=sailors put up sails, not sink them=sink 是使沉;buried=sails aren't buried=bury 是埋;buried=a crane lifts beams to the top=bury 是埋;painted=a crane doesn't paint=paint 是涂;ate=you don't eat a flag=eat 是吃;buried=a flag at sunrise is raised=bury 是埋|hoist the sails · hoist a flag|*hoist* has *oi*|*hoist* 含 *oi*
      lug|a heavy bag to a station;boxes to an attic;a guitar everywhere|lug carries with difficulty; log is a piece of wood|lug 是费力地拖；log 是原木|fold=you carry a bag, not fold it all the way=fold 是折叠;eat=you don't eat a heavy bag=eat 是吃;sang=boxes aren't sung up to an attic=sing 是唱;painted=you carry boxes up, not paint them=paint 是涂;eats=you can't eat a guitar=eat 是吃;washes=you don't wash a guitar everywhere=wash 是洗|lug around · lug a bag|*lug*, *lugged*|*lug* 变 *lugged*
      tow|a broken car to a garage;a water-skier;a car parked wrongly|tow pulls a vehicle; toe is on your foot|tow 是拖；toe 是脚趾|painted=a truck takes a broken car to the garage=paint 是涂;ate=trucks don't eat cars=eat 是吃;eating=a boat doesn't eat a skier=eat 是吃;painting=a boat pulls a skier=paint 是画;sung=a car isn't sung away=sing 是唱;baked=baking is for food, not cars=bake 是烤|tow away · tow truck|*tow* sounds like *toe*|*tow* 读音同 *toe*
      stack|plates after drying;books on a desk;chairs against a wall|a stack is a neat pile; a snack is a small meal|stack 是堆叠；snack 是零食|throw/Throw=neat plates aren't thrown=throw 是扔;drop/Drop=you put plates away neatly, not drop them=drop 是掉;puddle=books on a desk aren't water=puddle 是水坑;flock=books aren't birds=flock 是一群;melted=chairs against a wall don't melt=melt 是融化;planted=chairs aren't planted=plant 是种|a stack of · stack up|*stack* ends in *-ck*|*stack* 以 *-ck* 结尾
      scatter|pigeons and a dog;seeds in a garden;toys on a floor|scatter goes in all directions; chatter is fast talk|scatter 是四散；chatter 是闲聊|gathered=pigeons flee from a dog, not come together=gather 是聚集;slept=birds running from a dog are awake=sleep 是睡;glued=seeds aren't glued to soil=glue 是粘;ironed=you don't iron seeds=iron 是熨;frozen=toys on a floor aren't frozen=freeze 是冻;sewn=toys aren't sewn to the floor=sew 是缝|scatter seeds · scattered all over|*scatter* has a double t|*scatter* 有两个 t
      drain|pasta and sauce;water from a bath;feeling after a long hike|drain lets water flow away; a brain thinks|drain 是排水；brain 是大脑|freeze/Freeze=pasta before the sauce is drained, not frozen=freeze 是冷冻;peel/Peel=pasta has no skin=peel 是剥;grew=bath water flowing away doesn't grow=grow 是增加;climbed=water doesn't climb from a bath=climb 是爬;refreshed=a long hike makes you tired=refreshed 是精神焕发的;energized=a long hike doesn't fill you with energy=energized 是充满活力的|drain the pasta · feel drained|*drain* has *ai*|*drain* 含 *ai*
    `,
  },
});

/** topics are the word topics of more actions. */
export const topics: readonly TopicDef[] = [mouthAndEyes, moving].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [mouthAndEyes, moving].map((v) => v.batch);
