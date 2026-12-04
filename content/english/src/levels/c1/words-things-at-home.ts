// C1 words of things at home: what serves, holds and cleans in the kitchen and bathroom, and the tools and
// small things that build, fasten and mend (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const kitchen = vocabularyTopic({
  id: "c1-words-things-at-home-1",
  title: t("Things at home, 1", "家中物品（一）"),
  summary: t(
    "Kitchen and bathroom: tray, teaspoon, silverware and tub; washtub, stool and lid; torch, comb and rag.",
    "厨房与浴室：托盘、茶匙、银餐具和浴缸；洗衣盆、凳子和盖子；手电筒、梳子和抹布。",
  ),
  intro: t(
    "A **tray** is a flat board with raised edges for carrying cups and plates, a **teaspoon** is a small spoon, and **silverware** is knives, forks and spoons. A **tub** is a bath or a round container, and a **washtub** is a large tub for washing clothes. A **stool** is a seat without a back or arms, and a **lid** is the cover of a pot or box. A **torch** is a small electric light you hold in your hand, a **comb** is a thin strip with teeth for tidying hair, and a **rag** is an old piece of cloth for cleaning.",
    "**tray**（托盘）是带凸边、用来端杯盘的平板，**teaspoon**（茶匙）是小勺子，**silverware**（银餐具）指刀、叉和勺。**tub**（浴缸）是浴盆或圆形容器，**washtub**（洗衣盆）是洗衣服用的大盆。**stool**（凳子）是没有靠背和扶手的座位，**lid**（盖子）是锅或盒子的盖。**torch**（手电筒）是手拿的小电灯，**comb**（梳子）是带齿、用来梳理头发的细条，**rag**（抹布）是用来擦洗的旧布。",
  ),
  prerequisites: ["c1-words-family-and-home-2"],
  words: [
    word(
      "tray trays",
      "a flat piece of wood, metal or plastic with raised edges, used for carrying food and drinks",
      "托盘",
      "The waiter carried six glasses on a {tray}.|lid comb | She brought me breakfast in bed on a {tray}.|lid comb | Stack the dirty plates on the {trays}.|lids combs",
      "tree stray",
    ),
    word(
      "teaspoon teaspoons",
      "a small spoon for stirring tea or coffee; the amount it holds, used as a measure in cooking",
      "茶匙；一茶匙的量",
      "Add a {teaspoon} of salt to the soup.|tray tub | He stirred his tea with a {teaspoon}.|tray tub | The recipe needs two {teaspoons} of sugar.|trays tubs",
      "teapot tablespoon",
    ),
    word(
      "silverware",
      "knives, forks and spoons, especially ones made of or covered with silver",
      "银餐具；餐具",
      "Please set the table with plates and {silverware}.|underwear hardware | My grandmother polishes the {silverware} before every holiday.|underwear hardware | The restaurant's {silverware} shone in the candlelight.|underwear hardware",
      "silversmith software",
    ),
    word(
      "tub tubs",
      "a bath; a round container, often for food",
      "浴缸；桶；盆",
      "The baby splashed happily in the {tub}.|tray lid | We bought a {tub} of ice cream to share.|tray lid | She planted herbs in old wooden {tubs}.|trays lids",
      "tube tab",
    ),
    word(
      "washtub washtubs",
      "a large container for washing clothes by hand",
      "洗衣盆；洗衣桶",
      "Long ago, people scrubbed their clothes in a {washtub}.|teapot birdcage | She filled the {washtub} with soapy water.|teapot birdcage | Old metal {washtubs} make good flower pots.|teapots birdcages",
      "washbasin bathtub",
    ),
    word(
      "stool stools",
      "a seat with legs but no back or arms",
      "凳子",
      "He stood on a {stool} to reach the top shelf.|tray rug | The kitchen has three tall {stools} at the counter.|trays rugs | She sat on a {stool} to milk the cow.|tray rug",
      "tool school",
    ),
    word(
      "lid lids",
      "the cover of a container that can be lifted or taken off",
      "盖子",
      "Put the {lid} on the pot so the soup cooks faster.|handle spoon | I can't get the {lid} off this jar.|handle spoon | Keep the {lids} on the paint cans when you're not using them.|handles spoons",
      "lit lad",
    ),
    word(
      "torch torches",
      "a small electric light that you hold in your hand; a flashlight in American English; a burning stick carried to give light",
      "手电筒；火把",
      "We used a {torch} to find our way in the dark tent.|mirror pillow | The batteries in my {torch} are dead.|mirror pillow | Runners carry the Olympic {torch} from city to city.|mirror pillow",
      "porch touch",
    ),
    word(
      "comb combs combed combing",
      "a thin strip with a row of teeth for making hair tidy; to make hair tidy with one",
      "梳子；梳",
      "She ran a {comb} through her wet hair.|spoon sponge | He {combed} his hair before the photo.|stirred painted | The police {combed} the woods for the lost dog.|ignored avoided",
      "comma tomb",
    ),
    word(
      "rag rags",
      "an old piece of cloth, used for cleaning",
      "抹布；破布",
      "He wiped the oil off his hands with a {rag}.|rug cushion | Use an old {rag} to dust the shelves.|rug cushion | The poor boy was dressed in {rags}.|crowns jewels",
      "rug rack",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *tray* carries cups, a *teaspoon* stirs tea, *silverware* is knives and forks, a *tub* is a bath or a box, and a *washtub* washes clothes.",
        "*tray* 用来端杯子，*teaspoon* 用来搅茶，*silverware* 是刀叉餐具，*tub* 是浴缸或盒子，*washtub* 用来洗衣服。",
      ),
      meaning: t(
        "A *stool* has no back, a *lid* covers a pot, a *torch* is a hand light, a *comb* tidies hair, and a *rag* is a cleaning cloth.",
        "*stool* 没有靠背，*lid* 盖住锅，*torch* 是手电筒，*comb* 梳理头发，*rag* 是擦洗用的布。",
      ),
      spell: t(
        "*Comb* has a silent b; a *torch* is a *flashlight* in American English; *tub* is not *tube*.",
        "*comb* 中的 b 不发音；*torch* 在美式英语中叫 *flashlight*；*tub* 不是 *tube*。",
      ),
    },
    notes: `
      tray|six glasses;breakfast in bed;dirty plates|a tray carries cups and plates; a stray is a lost animal|tray 是托盘；stray 是流浪动物|lid/lids=a lid covers a pot, it can't hold six glasses or plates=lid 是盖子;comb/combs=a comb is for hair, not for carrying breakfast=comb 是梳子|on a tray · a tea tray|*tray* is not *tree*|*tray* 不是 *tree*
      teaspoon|salt in soup;stirring tea;sugar in a recipe|a teaspoon is a small spoon; a teapot holds tea|teaspoon 是茶匙；teapot 是茶壶|tray/trays=a tray of salt would ruin the soup, and you don't stir tea with one=tray 是托盘;tub/tubs=a whole tub of sugar is far too much for a recipe, and you can't stir tea with it=tub 是桶|a teaspoon of salt · two teaspoons|*tea* + *spoon*|*tea* 加 *spoon*
      silverware|setting a table;polishing before a holiday;shining by candlelight|silverware is knives, forks and spoons; software is computer programs|silverware 是银餐具；software 是软件|underwear=underwear is clothes, not put on a table=underwear 是内衣;hardware=hardware means tools or computer parts, not knives and forks=hardware 是五金或硬件|polish the silverware · plates and silverware|*silver* + *ware*|*silver* 加 *ware*
      tub|a baby splashing;ice cream to share;herbs in wooden ones|a tub is a bath or round container; a tube is a long pipe|tub 是浴缸或盆；tube 是管子|tray/trays=a baby can't splash in a flat tray, and herbs need deep soil=tray 是托盘;lid/lids=a lid is a cover and holds no ice cream or soil=lid 是盖子|in the tub · a tub of ice cream|*tub* is not *tube*|*tub* 不是 *tube*
      washtub|scrubbing clothes long ago;soapy water;old metal flower pots|a washtub is for washing clothes; a bathtub is for washing yourself|washtub 是洗衣盆；bathtub 是浴缸|teapot/teapots=you can't scrub clothes in a teapot=teapot 是茶壶;birdcage/birdcages=a birdcage has bars and can't hold soapy water=birdcage 是鸟笼|scrub in a washtub · an old washtub|*wash* + *tub*|*wash* 加 *tub*
      stool|reaching a top shelf;tall seats at a counter;milking a cow|a stool is a seat without a back; a tool is for doing work|stool 是凳子；tool 是工具|tray/trays=you can't stand on a tray or sit at a counter on one=tray 是托盘;rug/rugs=a rug lies flat on the floor and doesn't lift you to a shelf=rug 是小地毯|stand on a stool · a kitchen stool|*stool* is not *school*|*stool* 不是 *school*
      lid|soup cooking faster;a jar;paint cans|a lid covers a container; lit means lighted|lid 是盖子；lit 是点燃的|handle/handles=putting a handle on a pot doesn't make soup cook faster, and paint cans need a cover=handle 是把手;spoon/spoons=you don't take a spoon off a jar=spoon 是勺子|put the lid on · get the lid off|*lid* is not *lit*|*lid* 不是 *lit*
      torch|a dark tent;dead batteries;the Olympic one|a torch is a hand light; a porch is a covered entrance|torch 是手电筒；porch 是门廊|mirror=a mirror gives no light of its own in the dark and has no batteries=mirror 是镜子;pillow=a pillow is for sleeping, not for light, and Olympic runners don't carry one=pillow 是枕头|a torch in the dark · the Olympic torch|American: *flashlight*|美式：*flashlight*
      comb|wet hair;before a photo;searching the woods|a comb tidies hair; a tomb is a grave|comb 是梳子；tomb 是坟墓|spoon=you don't run a spoon through your hair=spoon 是勺子;sponge=a sponge is for washing, it doesn't tidy hair=sponge 是海绵;stirred=you stir soup, not hair=stir 是搅拌;painted=you don't paint your hair before a photo=paint 是涂漆;ignored=police looking for a lost dog search, they don't ignore the woods=ignore 是忽视;avoided=you can't find a dog in woods you avoid=avoid 是避开|comb your hair · comb the woods|the b is silent|b 不发音
      rag|oily hands;dusting shelves;a poor boy's clothes|a rag is an old cloth; a rug is on the floor|rag 是抹布；rug 是小地毯|rug=you don't wipe your hands or dust shelves with a floor carpet=rug 是小地毯;cushion=a cushion is for sitting, not wiping oil=cushion 是坐垫;crowns=a poor boy doesn't wear crowns=crown 是王冠;jewels=jewels are for the rich, not a poor boy=jewel 是宝石|an old rag · dressed in rags|*rag* is not *rug*|*rag* 不是 *rug*
    `,
  },
});

const tools = vocabularyTopic({
  id: "c1-words-things-at-home-2",
  title: t("Things at home, 2", "家中物品（二）"),
  summary: t(
    "Tools and small things: hammer, chisel, ax and blade; pin, peg and patch; sack, pad and zip.",
    "工具与小物件：锤子、凿子、斧头和刀刃；别针、挂钩和补丁；麻袋、垫子和拉链。",
  ),
  intro: t(
    "A **hammer** is a tool for hitting nails, a **chisel** is a tool with a sharp end for cutting wood or stone, and an **ax** is a tool with a heavy blade for chopping wood. A **blade** is the flat, sharp part of a knife or tool, and also a thin leaf of grass. A **pin** is a thin piece of metal with a sharp point for holding cloth or paper, and a **peg** is a small piece of wood or plastic for hanging things or holding clothes on a line. A **patch** is a piece of cloth sewn over a hole. A **sack** is a large bag of strong cloth, a **pad** is a thick piece of soft material or a block of paper, and a **zip** fastens clothes and bags with two rows of teeth.",
    "**hammer**（锤子）是敲钉子的工具，**chisel**（凿子）是一端锋利、用来凿木头或石头的工具，**ax**（斧头）是刃很重、用来砍柴的工具。**blade**（刀刃）是刀或工具扁平锋利的部分，也指一片草叶。**pin**（别针）是用来别住布或纸的尖头细金属，**peg**（挂钩；衣夹）是用来挂东西或把衣服夹在绳上的小木块或塑料。**patch**（补丁）是缝在破洞上的布块。**sack**（麻袋）是结实的布做的大袋子，**pad**（垫子；便笺本）是厚软的材料或一叠纸，**zip**（拉链）用两排齿把衣服和包合上。",
  ),
  prerequisites: ["c1-words-things-at-home-1"],
  words: [
    word(
      "hammer hammers hammered",
      "a tool with a heavy metal head on a handle, for hitting nails; to hit with one",
      "锤子；锤打",
      "He used a {hammer} to knock the nail into the wall.|comb teaspoon | She {hammered} the tent pegs into the ground.|combed stirred | Rain {hammered} on the tin roof all night.|whispered tiptoed",
      "hammock hamper",
    ),
    word(
      "chisel chisels",
      "a tool with a long blade and a sharp flat end, used for cutting and shaping wood or stone",
      "凿子",
      "The sculptor shaped the stone with a {chisel}.|sponge pillow | He cut a neat hole in the door with a {chisel}.|sponge pillow | A good carpenter keeps his {chisels} sharp.|sponges pillows",
      "cheese easel",
    ),
    word(
      "ax axe axes",
      "a tool with a heavy blade on a long handle, used for chopping wood",
      "斧头",
      "Grandpa chopped the logs with an {ax}.|eraser umbrella | Firefighters use an {axe} to break through doors.|eraser umbrella | The woodcutter sharpened his {axes}.|erasers umbrellas",
      "ox tax",
    ),
    word(
      "blade blades",
      "the flat, sharp part of a knife or tool; a long, thin leaf of grass",
      "刀刃；叶片",
      "The {blade} of this knife is very sharp.|handle lid | The fan's {blades} spun faster and faster.|lids handles | A single {blade} of grass grew between the stones.|bucket hammer",
      "blame bald",
    ),
    word(
      "pin pins pinned",
      "a thin piece of metal with a sharp point, used to hold cloth or paper; to fix with one",
      "大头针；别针；钉住",
      "She held the two pieces of cloth together with a {pin}.|sack ax | He {pinned} the notice to the board.|poured sliced | I have {pins} and needles in my foot.|sacks axes",
      "pen pine",
    ),
    word(
      "peg pegs pegged",
      "a small piece of wood, metal or plastic for hanging things or holding clothes on a line",
      "挂钩；衣夹；桩",
      "Hang your coat on the {peg} by the door.|sack blade | She {pegged} the wet sheets on the washing line.|poured sliced | We pushed the tent {pegs} into the ground.|sacks blades",
      "pig beg",
    ),
    word(
      "patch patches patched",
      "a small piece of cloth sewn over a hole; a small area that is different from what is around it; to mend",
      "补丁；小块；修补",
      "Mom sewed a {patch} over the hole in my jeans.|zip peg | There were {patches} of ice on the road.|pegs zips | He {patched} the bicycle tire himself.|inflated painted",
      "batch pitch",
    ),
    word(
      "sack sacks",
      "a large bag made of strong cloth or paper, for carrying or storing things",
      "麻袋；大袋子",
      "The farmer carried a {sack} of potatoes on his back.|pin peg | {Sacks} of flour were piled in the bakery.|Pins Pegs | The children raced each other in {sacks} at the fair.|pins pegs",
      "sock snack",
    ),
    word(
      "pad pads padded",
      "a thick piece of soft material that protects something; a block of paper for writing",
      "护垫；便笺本；垫衬",
      "Skaters wear knee {pads} in case they fall.|pins pegs | Write the phone number on this {pad}.|pin peg | The chair has a {padded} seat.|pinned pegged",
      "pod paddle",
    ),
    word(
      "zip zips zipped zipper zippers",
      "a fastener with two rows of teeth that you pull together; a zipper in American English; to close with one",
      "拉链；拉上拉链",
      "The {zip} on my jacket is stuck.|patch peg | She {zipped} up her bag and ran for the bus.|pegged patched | My coat has a long {zipper} down the front.|peg patch",
      "zap zero",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *hammer* hits nails, a *chisel* shapes wood or stone, an *ax* chops logs, a *blade* is the sharp part or a leaf of grass, and a *pin* holds cloth.",
        "*hammer* 敲钉子，*chisel* 凿木头或石头，*ax* 砍柴，*blade* 是刀刃或草叶，*pin* 别住布。",
      ),
      meaning: t(
        "A *peg* holds or hangs things, a *patch* covers a hole, a *sack* is a large bag, a *pad* protects or holds paper, and a *zip* fastens.",
        "*peg* 用来夹或挂东西，*patch* 盖住破洞，*sack* 是大袋子，*pad* 起保护作用或是一叠纸，*zip* 用来扣合。",
      ),
      spell: t(
        "*Ax* is American and *axe* British; *zip* is British and *zipper* American; *pin*, *peg* and *pad* double their last letter before *-ed*.",
        "*ax* 是美式，*axe* 是英式；*zip* 是英式，*zipper* 是美式；*pin*、*peg*、*pad* 加 *-ed* 前双写末尾字母。",
      ),
    },
    notes: `
      hammer|a nail in the wall;tent pegs;rain on a tin roof|a hammer hits nails; a hammock is a hanging bed|hammer 是锤子；hammock 是吊床|comb=a comb tidies hair and can't knock in a nail=comb 是梳子;teaspoon=a teaspoon is too small and light to drive a nail=teaspoon 是茶匙;combed=you comb hair, not tent pegs into the ground=comb 是梳理;stirred=stirring doesn't push pegs into the ground=stir 是搅拌;whispered=heavy rain on a tin roof is loud, not soft=whisper 是低语;tiptoed=rain beating all night isn't quiet like tiptoeing=tiptoe 是踮着脚走|hammer a nail · rain hammered|*hammer* has double m|*hammer* 有两个 m
      chisel|a sculptor's stone;a hole in a door;a carpenter's sharp tools|a chisel cuts wood or stone; cheese is food|chisel 是凿子；cheese 是奶酪|sponge/sponges=a soft sponge can't shape stone or be kept sharp=sponge 是海绵;pillow/pillows=a pillow is soft and can't cut a hole in a door=pillow 是枕头|a sharp chisel · shape with a chisel|*chisel* ends in *-sel*|*chisel* 以 *-sel* 结尾
      ax|chopping logs;breaking through doors;a woodcutter sharpening|an ax chops wood; a tax is money paid to the state|ax 是斧头；tax 是税|eraser/erasers=an eraser rubs out pencil marks and can't chop logs or be sharpened like a blade=eraser 是橡皮;umbrella/umbrellas=an umbrella keeps off rain and can't break through a door=umbrella 是雨伞|chop with an ax · sharpen an axe|British *axe*, plural *axes*|英式 *axe*，复数 *axes*
      blade|a sharp knife;a fan spinning;grass between stones|a blade is the sharp part; blame is saying who is at fault|blade 是刀刃；blame 是责备|handle=the handle is where you hold a knife, it isn't sharp=handle 是把手;lid=a knife and a fan have no lid that cuts or spins=lid 是盖子;handles=a fan's handles don't spin=handle 是把手;lids=a fan has no lids to spin=lid 是盖子;bucket=a bucket doesn't grow between stones=bucket 是水桶;hammer=a hammer doesn't grow as grass=hammer 是锤子|a sharp blade · a blade of grass|*blade* ends in *-ade*|*blade* 以 *-ade* 结尾
      pin|two pieces of cloth;a notice on a board;a tingling foot|a pin holds cloth; a pen writes|pin 是别针；pen 是钢笔|sack=a big bag can't join two pieces of cloth=sack 是麻袋;ax=an ax chops wood and would ruin cloth=ax 是斧头;poured=you can't pour a notice onto a board=pour 是倒;sliced=slicing a notice cuts it, it doesn't fix it to a board=slice 是切片;sacks=*sacks and needles* isn't the saying for a tingling foot=sack 是麻袋;axes=*axes and needles* isn't the saying=ax 是斧头|pin it up · pins and needles|*pinned* doubles the n|*pinned* 双写 n
      peg|a coat by the door;wet sheets on a line;a tent|a peg hangs or holds things; a pig is a farm animal|peg 是挂钩或衣夹；pig 是猪|sack/sacks=you can't hang a coat on a sack, and you don't push sacks into the ground for a tent=sack 是麻袋;blade/blades=a coat hangs on a hook, not on a sharp blade=blade 是刀刃;poured=you don't pour sheets onto a line=pour 是倒;sliced=cutting wet sheets doesn't hang them on a line=slice 是切片|a coat peg · tent pegs|*pegged* doubles the g|*pegged* 双写 g
      patch|a hole in jeans;ice on a road;a bicycle tire|a patch mends a hole; a batch is a group made at one time|patch 是补丁；batch 是一批|zip/zips=a zip fastens, it doesn't cover a hole, and ice doesn't come in zips=zip 是拉链;peg/pegs=you can't sew a peg over a hole, and ice doesn't lie in pegs=peg 是衣夹;inflated=pumping air into a tire with a hole doesn't fix it=inflate 是充气;painted=painting a tire doesn't mend the hole=paint 是涂漆|a patch of ice · patch a tire|*patch* ends in *-tch*|*patch* 以 *-tch* 结尾
      sack|potatoes on a farmer's back;flour in a bakery;a race at a fair|a sack is a large bag; a sock is worn on a foot|sack 是麻袋；sock 是袜子|pin/Pins/pins=a pin is too small to hold potatoes or flour, and children can't race in pins=pin 是别针;peg/Pegs/pegs=you can't carry potatoes or race in a peg=peg 是挂钩|a sack of potatoes · a sack race|*sack* ends in *-ck*|*sack* 以 *-ck* 结尾
      pad|knee pads for skaters;a phone number;a soft chair seat|a pad protects or holds paper; a pod holds seeds|pad 是垫子或便笺本；pod 是豆荚|pins/pin=pins are sharp and don't protect knees or hold a phone number=pin 是别针;pegs/peg=a peg doesn't protect knees, and you can't write a number on one=peg 是挂钩;pinned=a seat fixed with pins isn't soft=pin 是钉住;pegged=a pegged seat isn't one made soft=peg 是用钉固定|knee pads · a padded seat|*padded* doubles the d|*padded* 双写 d
      zip|a stuck jacket;a bag before the bus;a long one down a coat|a zip fastens; a zap is a sudden hit of energy|zip 是拉链；zap 是猛击|patch=a patch doesn't get stuck or close a jacket=patch 是补丁;peg=a coat doesn't fasten with a peg down the front=peg 是衣夹;pegged=you don't peg a bag shut before running=peg 是用夹子夹;patched=mending a bag isn't closing it quickly=patch 是修补|zip up · a stuck zip|American *zipper*|美式 *zipper*
    `,
  },
});

/** topics are the word topics of things at home. */
export const topics: readonly TopicDef[] = [kitchen, tools].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [kitchen, tools].map((v) => v.batch);
