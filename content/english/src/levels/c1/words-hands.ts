// C1 words of moving the hands: holding and touching, and work done with the hands
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const holding = vocabularyTopic({
  id: "c1-words-hands-1",
  title: t("Moving the hands, 1", "手的动作（一）"),
  summary: t(
    "Holding and touching: clutch, grip, pluck and flick; flip, snap, rub and tickle; squeeze and pinch.",
    "握与碰：紧抓、握紧、摘和轻弹；翻转、折断、揉和挠痒；挤和捏。",
  ),
  intro: t(
    "You **clutch** a teddy bear tightly, **grip** a rope firmly, **pluck** an apple from a tree, and **flick** crumbs away with your fingers. You **flip** a pancake over, a dry branch **snaps**, you **rub** sleepy eyes, and you **tickle** a baby's feet. You **squeeze** a lemon to get the juice, and you **pinch** dough together between finger and thumb.",
    "你 **clutch**（紧紧抓住）泰迪熊，**grip**（握紧）绳子，从树上 **pluck**（摘下）苹果，用手指 **flick**（轻弹）掉碎屑。你把薄饼 **flip**（翻过来），枯树枝 **snaps**（啪地折断），你 **rub**（揉）惺忪的眼睛，**tickle**（挠痒）宝宝的脚。你 **squeeze**（挤）柠檬取汁，用拇指和手指把面团 **pinch**（捏）在一起。",
  ),
  prerequisites: ["b2-words-bending-grabbing-and-staring"],
  words: [
    word(
      "clutch clutches clutched clutching",
      "to hold something tightly, often because you are afraid or worried",
      "紧紧抓住",
      "The little girl {clutched} her teddy bear as she fell asleep.|dropped threw | He {clutched} the railing as the boat rocked.|released kicked | She ran for the bus, {clutching} her school bag.|losing forgetting",
      "clutter crutch",
    ),
    word(
      "grip grips gripped gripping",
      "to hold something very firmly",
      "握紧；抓牢",
      "The climber {gripped} the rope with both hands.|dropped released | {Grip} the handlebars firmly when you ride downhill.|Release Loosen | Good tires {grip} the road even when it rains.|leave miss",
      "grin gripe",
    ),
    word(
      "pluck plucks plucked plucking",
      "to pick or pull something off quickly with your fingers",
      "摘；拨",
      "She {plucked} a ripe apple from the tree.|planted painted | He {plucks} the strings of the guitar softly.|cuts ties | The chef {plucked} a few leaves of mint for the salad.|cooked buried",
      "plug luck",
    ),
    word(
      "flick flicks flicked flicking",
      "to move something with a quick, small movement, often of a finger",
      "轻弹；轻拂",
      "She {flicked} the crumbs off the table with her fingers.|glued painted | He {flicked} the switch and the lights came on.|broke hid | The horse {flicked} its tail to keep the flies away.|cut tied",
      "flock flicker",
    ),
    word(
      "flip flips flipped flipping",
      "to turn something over quickly",
      "翻转；抛",
      "{Flip} the pancake when bubbles appear on top.|Freeze Wash | They {flipped} a coin to decide who would go first.|swallowed hid | She {flipped} the page over to see the answers.|tore glued",
      "flap flop",
    ),
    word(
      "snap snaps snapped snapping",
      "to break suddenly with a sharp noise, or to make a sharp sound with your fingers",
      "啪地折断；打响指",
      "The dry branch {snapped} under his foot.|grew bloomed | She {snapped} her fingers to get the dog's attention.|washed painted | The pencil {snapped} in two when he pressed too hard.|melted stretched",
      "snack snip",
    ),
    word(
      "rub rubs rubbed rubbing",
      "to move your hand or something else backward and forward on a surface while pressing",
      "揉；擦",
      "He {rubbed} his sleepy eyes when he woke up.|kicked tied | {Rub} some cream into your dry hands.|Throw Kick | The cat {rubbed} its head against my leg.|bit chewed",
      "rug rob",
    ),
    word(
      "tickle tickles tickled tickling",
      "to touch someone lightly to make them laugh, or to make a part of the body itch",
      "挠痒；使发痒",
      "Dad {tickled} the baby's feet until she giggled.|kicked hurt | The wool sweater {tickles} my neck, so I keep scratching.|soothes cools | A feather {tickled} his nose and made him sneeze.|hit bit",
      "trickle tackle",
    ),
    word(
      "squeeze squeezes squeezed squeezing",
      "to press something hard from both sides, or to push into a small space",
      "挤；捏；挤进",
      "{Squeeze} the lemon to get the juice out.|Stretch Fold | She {squeezed} her friend's hand to give her courage.|dropped scratched | Ten people {squeezed} into the tiny lift.|spread floated",
      "sneeze freeze",
    ),
    word(
      "pinch pinches pinched pinching",
      "to press something tightly between your finger and thumb, or a small amount you can hold that way",
      "捏；一小撮",
      "He {pinched} his arm to make sure he wasn't dreaming.|stroked washed | {Pinch} the edges of the dough together to close the dumpling.|Pull Spread | Add a {pinch} of salt to the soup.|bucket bottle",
      "punch pitch",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *clutch* what you fear to lose, *grip* firmly, *pluck* off with your fingers, *flick* with a quick finger, and *flip* over.",
        "*clutch* 紧抓怕失去的东西，*grip* 牢牢握住，*pluck* 用手指摘下，*flick* 手指一弹，*flip* 翻过来。",
      ),
      meaning: t(
        "Things *snap* when they break with a crack; you *rub* back and forth, *tickle* to make someone laugh, *squeeze* from both sides, and *pinch* between finger and thumb.",
        "东西 *snap* 时咔嚓一声折断；*rub* 是来回揉，*tickle* 是逗人发笑，*squeeze* 是从两边挤，*pinch* 是用拇指和手指捏。",
      ),
      spell: t(
        "*Grip*, *flip*, *snap* and *rub* double the last letter: *gripped*, *flipped*, *snapped*, *rubbed*.",
        "*grip*、*flip*、*snap* 和 *rub* 要双写词尾：*gripped*、*flipped*、*snapped*、*rubbed*。",
      ),
    },
    notes: `
      clutch|a teddy bear at bedtime;a railing on a rocking boat;a bag while running|clutch holds tightly in worry; clutter is a mess|clutch 是紧抓；clutter 是杂乱|dropped=a girl falling asleep with her bear holds it, not lets it fall=drop 是掉下;threw=you don't throw your teddy as you fall asleep=throw 是扔;released=on a rocking boat you hold on, not let go=release 是松开;kicked=you hold a railing with your hands, not your feet=kick 是踢;losing=running with your bag held tight isn't losing it=lose 是丢失;forgetting=a bag you hold while running isn't left behind=forget 是忘记|clutch a bag · clutch at|*clutch* ends in *-tch*|*clutch* 以 *-tch* 结尾
      grip|a rope with both hands;handlebars downhill;tires on a wet road|grip holds firmly; grin is a wide smile|grip 是握紧；grin 是咧嘴笑|dropped=holding a rope with both hands isn't letting it fall=drop 是掉下;released=a climber with both hands on the rope isn't letting go=release 是松开;release=riding downhill you mustn't let go of the handlebars=release 是松开;loosen=firm hands don't hold more loosely=loosen 是放松;leave=tires stay on the road in the rain=leave 是离开;miss=good tires don't fail to touch the road=miss 是错过|a firm grip · grip the rope|*grip*, *gripped*, *gripping*|*grip* 变 *gripped*、*gripping*
      pluck|an apple from a tree;guitar strings;mint leaves|pluck picks off with fingers; plug fills a hole|pluck 是摘；plug 是塞子|planted=you put seeds in the ground, not take ripe apples=plant 是种植;painted=you don't paint a ripe apple off a tree=paint 是涂色;cuts=you play the strings, not cut them=cut 是剪;ties=soft guitar music doesn't come from tying strings=tie 是系;cooked=leaves for a salad are picked fresh=cook 是烹调;buried=a chef doesn't put mint leaves in the ground=bury 是埋|pluck an apple · pluck the strings|*pluck* ends in *-ck*|*pluck* 以 *-ck* 结尾
      flick|crumbs off a table;a light switch;a horse's tail|flick is a quick small move; flicker is to shine unsteadily|flick 是轻弹；flicker 是闪烁|glued=crumbs moved away aren't stuck down=glue 是粘;painted=fingers moving crumbs aren't coloring them=paint 是涂色;broke=a switch that turns the lights on isn't damaged=break 是打破;hid=lights coming on mean the switch was pressed, not hidden=hide 是藏;cut=a horse moves its tail, not shortens it=cut 是剪;tied=a tail tied up can't drive flies away=tie 是系|flick a switch · flick through|*flick* ends in *-ck*|*flick* 以 *-ck* 结尾
      flip|a pancake with bubbles;a coin to decide;a page to see answers|flip turns over quickly; flop falls down heavily|flip 是翻转；flop 是重重地落下|freeze/Freeze=a pancake on the pan isn't put in the freezer=freeze 是冷冻;wash/Wash=you don't wash a cooking pancake=wash 是洗;swallowed=you don't eat a coin to decide who goes=swallow 是吞;hid=hiding a coin doesn't decide anything=hide 是藏;tore=to see the answers you turn the page, not rip it=tear 是撕;glued=a page glued down can't show the back=glue 是粘|flip a coin · flip over|*flip*, *flipped*, *flipping*|*flip* 变 *flipped*、*flipping*
      snap|a dry branch underfoot;fingers to call a dog;a pencil pressed too hard|snap breaks with a crack; snip is a small cut with scissors|snap 是啪地折断；snip 是剪|grew=a branch stepped on doesn't get bigger=grow 是生长;bloomed=a dry branch doesn't flower=bloom 是开花;washed=you don't call a dog by washing your fingers=wash 是洗;painted=painting your fingers doesn't get a dog's attention=paint 是涂色;melted=a pencil doesn't turn liquid when pressed=melt 是融化;stretched=a pencil broken in two wasn't pulled longer=stretch 是拉长|snap in two · snap your fingers|*snap*, *snapped*, *snapping*|*snap* 变 *snapped*、*snapping*
      rub|sleepy eyes;cream on dry hands;a cat's head on a leg|rub presses back and forth; rob steals|rub 是揉；rob 是抢|kicked=you don't kick your own eyes=kick 是踢;tied=eyes can't be tied=tie 是系;throw/Throw=cream isn't thrown into your hands=throw 是扔;kick/Kick=you don't kick cream into your hands=kick 是踢;bit=a friendly cat isn't biting=bite 是咬;chewed=a cat pressing its head on you isn't chewing=chew 是嚼|rub your eyes · rub in|*rub*, *rubbed*, *rubbing*|*rub* 变 *rubbed*、*rubbing*
      tickle|a baby giggling;a wool sweater;a feather and a sneeze|tickle makes you laugh or itch; trickle is a slow flow|tickle 是挠痒；trickle 是细流|kicked=a dad doesn't kick his baby's feet to make her giggle=kick 是踢;hurt=a giggling baby isn't hurt=hurt 是弄疼;soothes=a sweater that makes you scratch doesn't calm the skin=soothe 是舒缓;cools=wool isn't cooling=cool 是使凉爽;hit=a light feather doesn't strike=hit 是打;bit=a feather has no teeth=bite 是咬|tickle the baby · it tickles|*tickle* ends in *-ckle*|*tickle* 以 *-ckle* 结尾
      squeeze|lemon juice;a friend's hand;ten people in a lift|squeeze presses hard or pushes in; sneeze is a sudden burst from the nose|squeeze 是挤；sneeze 是打喷嚏|stretch=you don't get juice by pulling a lemon longer=stretch 是拉长;fold=you can't fold a lemon to get juice=fold 是折叠;dropped=a friend's hand dropped gives no courage=drop 是掉下;scratched=scratching a hand doesn't comfort=scratch 是抓挠;spread=ten people in a tiny lift can't spread out=spread 是散开;floated=people don't float into a lift=float 是漂浮|squeeze a lemon · squeeze into|*squeeze* has *ee* and ends in *-ze*|*squeeze* 含 *ee*，以 *-ze* 结尾
      pinch|making sure you aren't dreaming;closing a dumpling;salt in soup|pinch presses between finger and thumb; punch hits with a fist|pinch 是捏；punch 是拳击|stroked=a gentle touch doesn't check if you're dreaming=stroke 是抚摸;washed=washing your arm doesn't wake you=wash 是洗;pull/Pull=pulling the edges apart opens the dumpling=pull 是拉;spread/Spread=spreading the edges doesn't close them=spread 是摊开;bucket=a bucket of salt would ruin soup=bucket 是一桶;bottle=a whole bottle of salt is far too much=bottle 是一瓶|a pinch of salt · pinch yourself|*pinch* ends in *-nch*|*pinch* 以 *-nch* 结尾
    `,
  },
});

const handwork = vocabularyTopic({
  id: "c1-words-hands-2",
  title: t("Moving the hands, 2", "手的动作（二）"),
  summary: t(
    "Work done with the hands: scribble, knead, chop and peel; crease, tangle, untangle and untie; wring and fumble.",
    "手上的活儿：乱涂、揉面、切碎和削皮；弄皱、缠住、解开和解结；拧和摸索。",
  ),
  intro: t(
    "A toddler **scribbles** on a wall, a baker **kneads** dough, a cook **chops** onions, and you **peel** potatoes before boiling them. A shirt gets **creased** on a long journey, wires get **tangled** in a bag, you **untangle** a necklace and **untie** your laces. You **wring** water out of a wet towel, and you **fumble** for your keys in the dark.",
    "幼儿在墙上 **scribbles**（乱涂），面包师 **kneads**（揉）面团，厨师 **chops**（切碎）洋葱，煮土豆前你要 **peel**（削皮）。长途旅行后衬衫被 **creased**（弄皱），电线在包里 **tangled**（缠住），你 **untangle**（解开）项链，**untie**（解开）鞋带。你把湿毛巾的水 **wring**（拧干），在黑暗中 **fumble**（摸索）钥匙。",
  ),
  prerequisites: ["c1-words-hands-1"],
  words: [
    word(
      "scribble scribbles scribbled scribbling",
      "to write or draw quickly and carelessly, or marks made this way",
      "乱涂；潦草地写",
      "The toddler {scribbled} on the wall with crayons.|whispered swam | She {scribbled} a quick note and left it on the table.|ate sang | His notebook was full of {scribbles}.|bricks puddles",
      "scrabble dribble",
    ),
    word(
      "knead kneads kneaded kneading",
      "to press and fold dough with your hands",
      "揉（面）",
      "{Knead} the dough for ten minutes until it is smooth.|Freeze Pour | The baker {kneaded} the bread dough with strong hands.|poured drank | The cat {kneads} the blanket with its paws before lying down.|eats paints",
      "need kneel",
    ),
    word(
      "chop chops chopped chopping",
      "to cut something into pieces with a knife or an ax",
      "切碎；砍",
      "{Chop} the onions into small pieces.|Boil Pour | Grandpa {chops} wood for the fire every winter.|paints waters | She {chopped} the carrots for the soup.|froze swallowed",
      "shop chip",
    ),
    word(
      "peel peels peeled peeling",
      "to take the skin off fruit or vegetables, or to come off in thin pieces",
      "削皮；剥落",
      "{Peel} the potatoes before you boil them.|Plant Bury | The paint is {peeling} off the old door.|growing singing | She {peeled} the sticker off her new phone.|painted ate",
      "peal feel",
    ),
    word(
      "crease creases creased creasing",
      "to make a line in cloth or paper by folding or pressing it, or the line itself",
      "弄皱；折痕",
      "His shirt was {creased} after the long journey.|ironed polished | Don't sit on my letter: you'll {crease} it.|read sign | Fold the card and press along the {crease}.|stamp price",
      "cease grease",
    ),
    word(
      "tangle tangles tangled tangling",
      "to twist things together into an untidy mass, or such a mass",
      "缠住；缠结",
      "The kitten {tangled} the wool into a big mess.|ironed sold | My headphone wires always get {tangled} in my bag.|charged polished | Her hair was full of {tangles} after the windy walk.|ribbons flowers",
      "tango angle",
    ),
    word(
      "untangle untangles untangled untangling",
      "to separate things that are twisted together",
      "解开（缠结）",
      "It took me an hour to {untangle} the fishing line.|tighten dye | She carefully {untangled} the necklace chain.|swallowed buried | A wide comb helps {untangle} wet hair.|dry color",
      "untidy unable",
    ),
    word(
      "untie unties untied untying",
      "to open a knot or something tied",
      "解开（结）",
      "{Untie} your shoelaces before you take off your shoes.|Tighten Polish | He {untied} the boat and pushed it into the water.|painted sank | She {untied} the ribbon and opened the present.|wrapped hid",
      "untidy unite",
    ),
    word(
      "wring wrings wrung wringing",
      "to twist something wet to get the water out",
      "拧（干）；绞",
      "{Wring} out the wet towel before you hang it up.|Soak Dip | She {wrung} the water out of her swimsuit.|drank painted | He {wrung} his hands nervously while he waited for the results.|painted fed",
      "ring wrong",
    ),
    word(
      "fumble fumbles fumbled fumbling",
      "to use your hands awkwardly when trying to find or hold something",
      "摸索；笨手笨脚地弄",
      "He {fumbled} for his keys in the dark.|danced sang | Nervous, she {fumbled} with the buttons of her coat.|swam argued | The goalkeeper {fumbled} the ball and it rolled into the net.|caught saved",
      "tumble humble",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *scribble* quickly and messily, *knead* dough, *chop* into pieces, *peel* off a skin, and *crease* cloth or paper with a fold.",
        "*scribble* 是潦草乱涂，*knead* 是揉面，*chop* 是切成块，*peel* 是剥去外皮，*crease* 是把布或纸弄出折痕。",
      ),
      meaning: t(
        "Things *tangle* when they twist together, you *untangle* them and *untie* knots, *wring* out water, and *fumble* with clumsy fingers.",
        "东西缠在一起是 *tangle*，*untangle* 是把它们理开，*untie* 是解结，*wring* 是拧出水，*fumble* 是手指笨拙地摸索。",
      ),
      spell: t(
        "*Knead* has a silent k and sounds like *need*; *wring* has a silent w and its past is *wrung*; *chop* doubles to *chopped*.",
        "*knead* 的 k 不发音，读音同 *need*；*wring* 的 w 不发音，过去式是 *wrung*；*chop* 双写成 *chopped*。",
      ),
    },
    notes: `
      scribble|crayons on a wall;a quick note;a notebook full of marks|scribble is quick, messy writing; scrabble is to scratch about|scribble 是乱涂；scrabble 是乱摸|whispered=crayons on a wall aren't spoken softly=whisper 是低语;swam=a toddler with crayons isn't in water=swim 是游泳;ate=a note left on a table was written, not eaten=eat 是吃;sang=a note to leave is written down=sing 是唱;bricks=a notebook isn't full of building blocks=brick 是砖;puddles=a notebook isn't full of water on the ground=puddle 是水坑|scribble a note · scribble on|*scribble* has a double b|*scribble* 有两个 b
      knead|dough for ten minutes;a baker's strong hands;a cat on a blanket|knead presses dough; need is to require|knead 是揉面；need 是需要|freeze/Freeze=dough becomes smooth by working it, not freezing it=freeze 是冷冻;pour/Pour=solid dough can't be poured=pour 是倒;poured=a baker's strong hands work dough, not pour it=pour 是倒;drank=you don't drink bread dough=drink 是喝;eats=a cat pressing a blanket with its paws isn't eating it=eat 是吃;paints=cats can't paint=paint 是画|knead the dough · knead with your hands|silent k: *knead* sounds like *need*|k 不发音：*knead* 读音同 *need*
      chop|onions into pieces;wood for the fire;carrots for soup|chop cuts into pieces; chip is a small broken bit|chop 是切碎；chip 是碎片|boil/Boil=boiling doesn't make small pieces=boil 是煮;pour/Pour=onions can't be poured into pieces=pour 是倒;paints=firewood isn't painted=paint 是涂色;waters=you don't water wood for a fire=water 是浇水;froze=carrots for soup are cut, not frozen=freeze 是冷冻;swallowed=you don't swallow carrots whole for soup=swallow 是吞|chop onions · chop wood|*chop*, *chopped*, *chopping*|*chop* 变 *chopped*、*chopping*
      peel|potatoes before boiling;paint on an old door;a sticker on a phone|peel takes off a skin; peal is the ringing of bells|peel 是削皮；peal 是钟声|plant/Plant=potatoes you'll boil aren't put into the ground=plant 是种;bury/Bury=you don't bury potatoes before cooking them=bury 是埋;growing=old paint comes off, it doesn't grow=grow 是生长;singing=paint doesn't sing=sing 是唱歌;painted=a sticker taken off isn't painted=paint 是涂色;ate=you don't eat a sticker=eat 是吃|peel potatoes · peeling paint|*peel* has *ee*|*peel* 含 *ee*
      crease|a shirt after a journey;sitting on a letter;folding a card|crease is a fold line; grease is oil|crease 是折痕；grease 是油脂|ironed=a shirt after a long journey isn't smooth=iron 是熨;polished=a shirt isn't made shiny=polish 是擦亮;read=sitting on a letter doesn't read it=read 是读;sign=you can't sign a letter by sitting on it=sign 是签名;stamp=you fold and press along a line, not a stamp=stamp 是邮票;price=you don't fold a card along its price=price 是价格|a creased shirt · along the crease|*crease* has *ea*|*crease* 含 *ea*
      tangle|a kitten and wool;headphone wires in a bag;hair after a windy walk|tangle twists into a mess; angle is the space between two lines|tangle 是缠结；angle 是角|ironed=a kitten doesn't iron wool=iron 是熨;sold=a kitten doesn't sell wool=sell 是卖;charged=wires in a bag get twisted, not charged=charge 是充电;polished=wires aren't made shiny in a bag=polish 是擦亮;ribbons=a windy walk doesn't add ribbons to hair=ribbon 是缎带;flowers=wind doesn't fill hair with flowers=flower 是花|get tangled · a tangle of wires|*tangle* ends in *-gle*|*tangle* 以 *-gle* 结尾
      untangle|a fishing line;a necklace chain;wet hair|untangle separates twisted things; untidy is messy|untangle 是解开；untidy 是凌乱的|tighten=an hour on a fishing line isn't making a knot tighter=tighten 是拉紧;dye=fishing line isn't colored=dye 是染色;swallowed=you don't swallow a necklace=swallow 是吞;buried=a necklace you carefully work on isn't buried=bury 是埋;dry=a comb doesn't dry hair=dry 是弄干;color=a comb doesn't change hair color=color 是染色|untangle the line · untangle hair|*un-* + *tangle*|*un-* 加 *tangle*
      untie|shoelaces;a boat;a ribbon on a present|untie opens a knot; unite joins together|untie 是解开；unite 是联合|tighten/Tighten=to take off shoes you loosen the laces=tighten 是系紧;polish/Polish=you don't polish laces=polish 是擦亮;painted=a boat pushed into water was set free, not painted=paint 是涂色;sank=a boat pushed out isn't sunk=sink 是沉没;wrapped=you open a present by removing the ribbon, not wrapping it=wrap 是包裹;hid=a ribbon you remove isn't hidden=hide 是藏|untie a knot · untie your laces|*untying*: *ie* becomes *y*|*untying*：*ie* 变成 *y*
      wring|a wet towel;a wet swimsuit;hands while waiting|wring twists out water; ring is a sound or circle|wring 是拧；ring 是铃声或戒指|soak/Soak=you squeeze water out, not add more=soak 是浸泡;dip/Dip=dipping a wet towel makes it wetter=dip 是蘸;drank=water squeezed from a swimsuit isn't drunk=drink 是喝;painted=a swimsuit isn't painted=paint 是涂色;fed=worried hands aren't fed=feed 是喂|wring out · wring your hands|silent w, past *wrung*|w 不发音，过去式 *wrung*
      fumble|keys in the dark;coat buttons when nervous;a goalkeeper's mistake|fumble uses hands clumsily; tumble is to fall|fumble 是摸索；tumble 是跌倒|danced=looking for keys in the dark isn't dancing=dance 是跳舞;sang=you search for keys with your hands=sing 是唱;swam=buttons are done up with fingers=swim 是游泳;argued=a nervous girl with buttons isn't quarreling=argue 是争论;caught=a ball that rolled into the net wasn't caught=catch 是接住;saved=a goal means the ball wasn't stopped=save 是扑救|fumble for · fumble the ball|*fumble* ends in *-ble*|*fumble* 以 *-ble* 结尾
    `,
  },
});

/** topics are the word topics of moving the hands. */
export const topics: readonly TopicDef[] = [holding, handwork].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [holding, handwork].map((v) => v.batch);
