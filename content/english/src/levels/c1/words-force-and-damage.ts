// C1 words of force and damage: breaking and knocking, and liquids and the marks they leave
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const breaking = vocabularyTopic({
  id: "c1-words-force-and-damage-1",
  title: t("Force and damage, 1", "力量与破坏（一）"),
  summary: t(
    "Breaking and knocking: slam, bang, burst and crack; smash, shatter, wreck and dent; crumple and topple.",
    "破碎与撞击：砰地关上、重重地撞、爆裂和破裂；打碎、粉碎、毁坏和凹陷；揉皱和倒塌。",
  ),
  intro: t(
    "You **slam** a door shut, **bang** your head on a shelf, a balloon **bursts**, and ice **cracks** under your feet. A ball **smashes** a window, a vase **shatters** into tiny pieces, a storm **wrecks** boats, and a ball leaves a **dent** in a car. You **crumple** paper into a ball, and a strong wind **topples** an old tree.",
    "你 **slam**（砰地关上）门，头 **bang**（撞）到架子上，气球 **bursts**（爆裂），冰在脚下 **cracks**（裂开）。球 **smashes**（打碎）窗户，花瓶 **shatters**（摔得粉碎），风暴 **wrecks**（毁坏）船只，球在车上留下 **dent**（凹痕）。你把纸 **crumple**（揉皱）成团，大风 **topples**（刮倒）老树。",
  ),
  prerequisites: ["c1-words-the-body-moving-2"],
  words: [
    word(
      "slam slams slammed slamming",
      "to shut something hard and loudly, or to put or push something with force",
      "砰地关上；猛地放下",
      "Please don't {slam} the door: the baby is asleep.|paint polish | He {slammed} on the brakes when a dog ran into the road.|sang knitted | The wind {slammed} the gate shut.|watered painted",
      "slim clam",
    ),
    word(
      "bang bangs banged banging",
      "to hit something hard, making a loud noise, or a sudden loud noise",
      "重重地撞；砰的一声",
      "He {banged} his head on the low shelf.|combed washed | The door {banged} shut in the wind.|whispered melted | We heard a loud {bang} when the balloon popped.|whisper hum",
      "bank band",
    ),
    word(
      "burst bursts bursting",
      "to break open suddenly, or to start doing something suddenly",
      "爆裂；突然……起来",
      "The balloon {burst} when it touched the hot lamp.|grew floated | The river {burst} its banks after a week of rain.|painted froze | She {burst} into tears when she heard the news.|walked climbed",
      "bust boast",
    ),
    word(
      "crack cracks cracked cracking",
      "to break so that a line appears on the surface, or to break open",
      "破裂；打开（蛋）",
      "The ice {cracked} under his feet.|sang hardened | I dropped my phone and {cracked} the screen.|cleaned charged | {Crack} two eggs into a bowl.|Fry Boil",
      "crash creak",
    ),
    word(
      "smash smashes smashed smashing",
      "to break something into many pieces with great force, or to hit hard",
      "打碎；猛撞",
      "The ball flew through the window and {smashed} the glass.|cleaned polished | He {smashed} the old tiles to make a mosaic.|washed stacked | The waves {smashed} against the rocks.|whispered slept",
      "smack mash",
    ),
    word(
      "shatter shatters shattered shattering",
      "to break suddenly into very small pieces, or to destroy completely",
      "粉碎；破灭",
      "The vase fell and {shattered} into tiny pieces.|bounced melted | The loud noise {shattered} the silence.|kept deepened | Her hopes of winning were {shattered} when she hurt her ankle.|raised kept",
      "chatter scatter",
    ),
    word(
      "wreck wrecks wrecked wrecking",
      "to damage or spoil something badly, or the remains of a ship or vehicle",
      "毁坏；残骸",
      "The storm {wrecked} the fishing boats in the harbor.|painted repaired | The rain {wrecked} our plans for a picnic.|helped made | Divers explored the {wreck} of an old ship.|flag sail",
      "wreath wrack",
    ),
    word(
      "dent dents dented denting",
      "a hollow in a surface made by a hit, or to make one",
      "凹痕；使凹陷",
      "The ball left a {dent} in the car door.|sticker shine | He {dented} his bike when he rode into a wall.|polished painted | The metal pan was {dented} after it fell off the shelf.|sharpened folded",
      "dentist tent",
    ),
    word(
      "crumple crumples crumpled crumpling",
      "to crush paper or cloth into folds, or for a face to fold up before crying",
      "揉皱；（脸）皱起",
      "She {crumpled} the paper into a ball and threw it away.|smoothed framed | His face {crumpled} and he began to cry.|brightened beamed | The paper cup {crumpled} when he squeezed it.|swelled grew",
      "rumple crumb",
    ),
    word(
      "topple topples toppled toppling",
      "to fall over, or to make something fall, or to remove someone from power or first place",
      "倒塌；推翻；击败",
      "The tall stack of books {toppled} over.|grew rose | The strong wind {toppled} the old tree.|watered planted | A young player {toppled} the champion in the first round.|cheered crowned",
      "topic tumble",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *slam* a door, *bang* your head, a balloon *bursts*, ice *cracks*, and a ball *smashes* a window.",
        "*slam* 是砰地关门，*bang* 是撞到头，气球 *bursts*，冰 *cracks*，球 *smashes* 窗户。",
      ),
      meaning: t(
        "Glass *shatters* into tiny pieces, a storm *wrecks* boats, a hit leaves a *dent*, you *crumple* paper, and the wind *topples* trees.",
        "玻璃 *shatters* 成碎片，风暴 *wrecks* 船，撞击留下 *dent*，你 *crumple* 纸，风 *topples* 树。",
      ),
      spell: t(
        "*Burst* stays *burst* in the past; *slam* doubles to *slammed*; *wreck* has a silent w.",
        "*burst* 的过去式仍是 *burst*；*slam* 双写成 *slammed*；*wreck* 的 w 不发音。",
      ),
    },
    notes: `
      slam|a door and a sleeping baby;brakes for a dog;a gate in the wind|slam shuts hard and loudly; slim is thin|slam 是砰地关上；slim 是苗条的|paint=painting a door wouldn't wake a baby=paint 是油漆;polish=polishing a door makes no noise=polish 是擦亮;sang=a dog in the road needs a quick stop, not a song=sing 是唱;knitted=you don't knit with brakes=knit 是编织;watered=wind doesn't water a gate=water 是浇水;painted=wind doesn't paint a gate shut=paint 是涂漆|slam the door · slam on the brakes|*slam*, *slammed*, *slamming*|*slam* 变 *slammed*、*slamming*
      bang|a head on a low shelf;a door in the wind;a balloon popping|bang hits with a loud noise; bank keeps money|bang 是撞；bank 是银行|combed=hitting your head on a shelf isn't combing=comb 是梳;washed=a low shelf isn't where you wash your head=wash 是洗;whispered=a door in the wind is loud=whisper 是低语;melted=a door doesn't melt=melt 是融化;whisper=a popping balloon is loud=whisper 是低语;hum=a popping balloon doesn't hum=hum 是嗡嗡声|bang your head · a loud bang|*bang* ends in *-ng*|*bang* 以 *-ng* 结尾
      burst|a balloon and a hot lamp;a river after rain;tears at the news|burst breaks open suddenly; boast is to brag|burst 是爆裂；boast 是吹嘘|grew=a balloon that touches something hot breaks=grow 是变大;floated=a balloon touching a hot lamp doesn't fly off=float 是飘;painted=a river doesn't paint its banks=paint 是涂;froze=a week of rain doesn't freeze a river=freeze 是结冰;walked=you can't walk into tears=walk 是走;climbed=you don't climb into tears=climb 是爬|burst into tears · burst its banks|past *burst*, no *-ed*|过去式还是 *burst*，不加 *-ed*
      crack|ice under feet;a dropped phone;eggs into a bowl|crack makes a line or breaks open; creak is a squeaking sound|crack 是破裂；creak 是嘎吱声|sang=ice doesn't sing=sing 是唱;hardened=ice breaking under feet isn't getting harder=harden 是变硬;cleaned=dropping a phone doesn't clean it=clean 是清洁;charged=dropping a phone doesn't charge it=charge 是充电;fry/Fry=you open eggs into a bowl, not fry them in it=fry 是煎;boil/Boil=eggs into a bowl aren't boiled=boil 是煮|crack an egg · a cracked screen|*crack* ends in *-ck*|*crack* 以 *-ck* 结尾
      smash|a ball through a window;old tiles for a mosaic;waves on rocks|smash breaks into pieces with force; mash crushes soft food|smash 是打碎；mash 是捣碎|cleaned=a ball through a window breaks it=clean 是擦;polished=a ball doesn't make glass shine=polish 是擦亮;washed=a mosaic needs broken pieces=wash 是洗;stacked=piling tiles doesn't make a mosaic=stack 是堆;whispered=waves against rocks are loud and strong=whisper 是低语;slept=waves don't sleep=sleep 是睡|smash the glass · smash against|*smash* ends in *-sh*|*smash* 以 *-sh* 结尾
      shatter|a falling vase;a loud noise in silence;hopes after an injury|shatter breaks into tiny pieces; chatter is fast talk|shatter 是粉碎；chatter 是闲聊|bounced=tiny pieces show it broke=bounce 是弹起;melted=a vase doesn't melt when it falls=melt 是融化;kept=a loud noise ends silence=keep 是保持;deepened=a loud noise doesn't make silence deeper=deepen 是加深;raised=hurting her ankle didn't increase her hopes=raise 是提高;kept=an injury doesn't keep hopes alive=keep 是保持|shatter into pieces · shattered hopes|*shatter* has a double t|*shatter* 有两个 t
      wreck|boats in a storm;picnic plans in the rain;an old ship for divers|wreck damages badly; wreath is a ring of flowers|wreck 是毁坏；wreath 是花环|painted=a storm doesn't paint boats=paint 是涂;repaired=a storm breaks, not fixes=repair 是修理;helped=rain spoils a picnic=help 是帮助;made=rain doesn't make picnic plans=make 是制定;flag=divers explore the remains of a ship, not a flag=flag 是旗;sail=divers explore a sunken ship, not its sail=sail 是帆|wreck the plans · a ship's wreck|silent w in *wreck*|*wreck* 的 w 不发音
      dent|a ball on a car door;a bike into a wall;a fallen pan|a dent is a hollow from a hit; a tent is for camping|dent 是凹痕；tent 是帐篷|sticker=a ball hitting a door leaves a mark, not a sticker=sticker 是贴纸;shine=a hit doesn't make a door shine=shine 是光泽;polished=riding into a wall damages a bike=polish 是擦亮;painted=a wall doesn't paint a bike=paint 是涂;sharpened=a falling pan isn't made sharp=sharpen 是磨快;folded=metal pans don't fold when they fall=fold 是折叠|leave a dent · a dented car|*dent*, *dented*|*dent* 变 *dented*
      crumple|paper thrown away;a face before crying;a squeezed cup|crumple crushes into folds; crumb is a tiny piece of bread|crumple 是揉皱；crumb 是面包屑|smoothed=paper thrown away isn't flattened=smooth 是弄平;framed=you don't frame paper you throw away=frame 是装框;brightened=a face before crying doesn't light up=brighten 是变得明亮;beamed=a big smile doesn't come before crying=beam 是笑容满面;swelled=a squeezed cup gets smaller=swell 是膨胀;grew=squeezing doesn't make a cup bigger=grow 是变大|crumple the paper · crumpled clothes|*crumple* ends in *-ple*|*crumple* 以 *-ple* 结尾
      topple|a stack of books;an old tree in wind;a champion in round one|topple falls over or is knocked down; tumble is to fall and roll|topple 是倒塌；tumble 是翻滚|grew=a stack of books doesn't get taller as it falls=grow 是长高;rose=books toppling over go down=rise 是升起;watered=wind doesn't water trees=water 是浇水;planted=wind doesn't plant trees=plant 是种植;cheered=beating the champion isn't cheering for them=cheer 是欢呼;crowned=a young player who beat the champion didn't make him king=crown 是加冕|topple over · topple the champion|*topple* has a double p|*topple* 有两个 p
    `,
  },
});

const liquids = vocabularyTopic({
  id: "c1-words-force-and-damage-2",
  title: t("Force and damage, 2", "力量与破坏（二）"),
  summary: t(
    "Liquids and their marks: splash, splatter, soak and drench; drip, squirt, sprinkle and smear; smudge and ooze.",
    "液体与痕迹：溅、飞溅、浸泡和淋透；滴、喷射、撒和涂抹；弄脏和渗出。",
  ),
  intro: t(
    "Children **splash** in puddles, mud **splatters** your boots, you **soak** beans overnight, and a storm **drenches** you to the skin. Water **drips** from a tap, juice **squirts** from an orange, you **sprinkle** sugar on a cake, and a baby **smears** yogurt on her face. Rain **smudges** chalk drawings, and honey **oozes** slowly from a broken jar.",
    "孩子们在水坑里 **splash**（溅水），泥巴 **splatters**（溅）到靴子上，你把豆子 **soak**（浸泡）一夜，暴雨把你 **drenches**（淋透）。水从龙头 **drips**（滴落），橙汁 **squirts**（喷出），你在蛋糕上 **sprinkle**（撒）糖，宝宝把酸奶 **smears**（抹）在脸上。雨水 **smudges**（弄花）粉笔画，蜂蜜从破罐子里慢慢 **oozes**（渗出）。",
  ),
  prerequisites: ["c1-words-force-and-damage-1"],
  words: [
    word(
      "splash splashes splashed splashing",
      "to make water fly about in drops, or the sound or act of doing this",
      "溅；溅水声",
      "The children {splashed} in the puddles.|slept read | A passing bus {splashed} water all over my coat.|ironed folded | He jumped into the pool with a big {splash}.|whisper smile",
      "flash plush",
    ),
    word(
      "splatter splatters splattered splattering",
      "to hit a surface in big wet drops, making a mess",
      "飞溅；溅污",
      "Mud {splattered} our boots on the farm walk.|polished dried | The paint {splattered} all over the floor when the can fell.|stayed hid | Rain {splattered} against the window.|smiled hummed",
      "splutter platter",
    ),
    word(
      "soak soaks soaked soaking",
      "to leave something in liquid, to make very wet, or to take in liquid",
      "浸泡；湿透；吸收",
      "{Soak} the beans in water overnight.|Fry Grind | We got {soaked} in the sudden rain.|warm dried | The towel {soaked} up the spilled juice.|painted cooked",
      "soap sock",
    ),
    word(
      "drench drenches drenched drenching",
      "to make someone or something completely wet",
      "淋透；浸湿",
      "The firefighters' hose {drenched} the hot wall.|dried heated | We were {drenched} by a sudden storm on the hike.|warmed sunburned | The sprinklers {drench} the football field every evening.|mow paint",
      "trench wrench",
    ),
    word(
      "drip drips dripped dripping",
      "to fall in small drops, or to let liquid fall in drops",
      "滴；滴下",
      "Water {dripped} from the leaking tap all night.|flew blew | Sweat {dripped} down his face as he ran.|climbed jumped | The melting ice cream began to {drip} on my shoes.|sing freeze",
      "drop trip",
    ),
    word(
      "squirt squirts squirted squirting",
      "to force liquid out in a thin fast stream, or to come out this way",
      "喷射；喷出",
      "She {squirted} ketchup on her fries.|sliced peeled | The children {squirted} each other with water bottles in the garden.|fed hugged | Juice {squirted} into my eye when I cut the orange.|walked slept",
      "squirrel skirt",
    ),
    word(
      "sprinkle sprinkles sprinkled sprinkling",
      "to scatter small drops or bits over something, or to rain lightly",
      "撒；下小雨",
      "{Sprinkle} some sugar on top of the cake.|Bake Freeze | She {sprinkled} the seeds over the soil.|painted ironed | It's only {sprinkling}, so we don't need an umbrella.|pouring storming",
      "sparkle wrinkle",
    ),
    word(
      "smear smears smeared smearing",
      "to spread something soft or oily over a surface, or a mark made this way",
      "涂抹；污迹",
      "The baby {smeared} yogurt all over her face.|combed washed | He {smeared} butter on his toast.|poured froze | There was a {smear} of paint on the window.|hole bird",
      "smell shear",
    ),
    word(
      "smudge smudges smudged smudging",
      "to make a mark dirty or unclear by rubbing it, or a dirty mark",
      "弄脏；污迹",
      "Don't touch the drawing: the ink will {smudge}.|freeze bounce | There was a {smudge} of chocolate on his cheek.|kiss scar | The rain {smudged} the chalk drawings on the path.|sharpened framed",
      "fudge smug",
    ),
    word(
      "ooze oozes oozed oozing",
      "to flow out slowly because it is thick, or to be full of it",
      "渗出；充满",
      "Honey {oozed} from the broken jar.|flew bounced | Mud {oozed} between my toes.|whistled sang | The cake was {oozing} with chocolate sauce.|dry crisp",
      "doze snooze",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Water *splashes* in drops, mud *splatters* in wet lumps, you *soak* things in water, a storm *drenches* you, and a tap *drips*.",
        "水 *splashes* 成水花，泥巴 *splatters* 溅成一团团，*soak* 是泡在水里，暴雨 *drenches* 你，龙头 *drips*。",
      ),
      meaning: t(
        "Juice *squirts* in a thin stream, you *sprinkle* small bits, *smear* soft things, *smudge* ink by rubbing, and honey *oozes* slowly.",
        "果汁 *squirts* 成细流，*sprinkle* 是撒细小的东西，*smear* 是抹软东西，*smudge* 是蹭花墨迹，蜂蜜 *oozes* 慢慢渗出。",
      ),
      spell: t(
        "*Drip* doubles to *dripped*; *ooze* has a double o; *squirt* is spelled with *ir*.",
        "*drip* 双写成 *dripped*；*ooze* 有两个 o；*squirt* 用 *ir* 拼写。",
      ),
    },
    notes: `
      splash|children in puddles;a bus and a coat;jumping into a pool|splash makes water fly in drops; flash is a quick bright light|splash 是溅；flash 是闪光|slept=children in puddles are playing=sleep 是睡;read=you don't read in puddles=read 是读;ironed=a passing bus doesn't iron your coat=iron 是熨;folded=a bus doesn't fold a coat=fold 是叠;whisper=jumping into water is loud=whisper 是低语;smile=water makes a splash, not a smile=smile 是微笑|splash in puddles · make a splash|*splash* ends in *-sh*|*splash* 以 *-sh* 结尾
      splatter|mud on boots;paint from a fallen can;rain on a window|splatter hits in wet drops; a platter is a large plate|splatter 是飞溅；platter 是大浅盘|polished=mud doesn't make boots shine=polish 是擦亮;dried=mud makes boots wet=dry 是弄干;stayed=paint from a fallen can spreads out=stay 是留下;hid=paint all over the floor isn't hidden=hide 是藏;smiled=rain can't smile=smile 是微笑;hummed=rain on glass hits, it doesn't hum a tune=hum 是哼唱|splatter with mud · splattered paint|*splatter* has a double t|*splatter* 有两个 t
      soak|beans overnight;sudden rain;a towel and juice|soak makes very wet; soap is for washing|soak 是浸泡；soap 是肥皂|fry/Fry=beans left in water overnight aren't fried=fry 是煎;grind/Grind=you don't grind beans in water overnight=grind 是磨;warm=sudden rain doesn't make you warm=warm 是暖和的;dried=rain doesn't dry you=dry 是干;painted=a towel takes up juice, it doesn't paint=paint 是涂;cooked=a towel doesn't cook juice=cook 是煮|soak overnight · get soaked|*soak* has *oa*|*soak* 含 *oa*
      drench|a hose on a hot wall;a storm on a hike;sprinklers on a field|drench makes completely wet; a trench is a long ditch|drench 是淋透；trench 是沟|dried=a hose makes things wet=dry 是弄干;heated=water from a hose cools=heat 是加热;warmed=a storm doesn't warm you=warm 是使暖和;sunburned=storms bring rain, not sun=sunburn 是晒伤;mow=sprinklers don't cut grass=mow 是割草;paint=sprinklers don't paint a field=paint 是涂|drenched to the skin · drench the field|*drench* ends in *-nch*|*drench* 以 *-nch* 结尾
      drip|a leaking tap;sweat while running;melting ice cream|drip falls in drops; drop is one drop or to fall|drip 是滴；drop 是落下|flew=water from a tap doesn't fly=fly 是飞;blew=water doesn't blow=blow 是吹;climbed=sweat runs down=climb 是爬;jumped=sweat doesn't jump=jump 是跳;sing=ice cream can't sing=sing 是唱;freeze=melting ice cream isn't freezing=freeze 是冻结|drip from · a dripping tap|*drip*, *dripped*, *dripping*|*drip* 变 *dripped*、*dripping*
      squirt|ketchup on fries;water bottles in a garden;juice from an orange|squirt forces out a thin stream; a squirrel is an animal|squirt 是喷射；squirrel 是松鼠|sliced=you can't slice ketchup=slice 是切;peeled=ketchup has no skin=peel 是剥;fed=children with water bottles are playing, not feeding=feed 是喂;hugged=water bottles aren't used to hug=hug 是拥抱;walked=juice doesn't walk=walk 是走;slept=juice can't sleep=sleep 是睡|squirt ketchup · squirt water|*squirt* has *ir*|*squirt* 含 *ir*
      sprinkle|sugar on a cake;seeds over soil;light rain|sprinkle scatters small bits; sparkle shines|sprinkle 是撒；sparkle 是闪耀|bake/Bake=sugar on top goes on after baking=bake 是烤;freeze/Freeze=you don't freeze sugar on a cake=freeze 是冻;painted=seeds aren't painted onto soil=paint 是涂;ironed=you don't iron seeds=iron 是熨;pouring=heavy rain needs an umbrella=pour 是倾盆而下;storming=a storm needs an umbrella=storm 是起风暴|sprinkle sugar · a sprinkling of|*sprinkle* ends in *-kle*|*sprinkle* 以 *-kle* 结尾
      smear|yogurt on a baby's face;butter on toast;paint on a window|smear spreads something soft; smell is to notice an odor|smear 是涂抹；smell 是闻|combed=yogurt isn't combed=comb 是梳;washed=yogurt all over a face isn't washing=wash 是洗;poured=solid butter isn't poured=pour 是倒;froze=you spread butter on toast, not freeze it=freeze 是冻;hole=paint makes a mark, not a hole=hole 是洞;bird=paint isn't a bird=bird 是鸟|smear on · a smear of paint|*smear* has *ea*|*smear* 含 *ea*
      smudge|touching wet ink;chocolate on a cheek;rain on chalk|smudge makes a mark unclear; fudge is a soft sweet|smudge 是弄花；fudge 是软糖|freeze=touching ink doesn't freeze it=freeze 是冻;bounce=ink doesn't bounce=bounce 是弹;kiss=chocolate on a cheek is a dirty mark=kiss 是吻;scar=chocolate doesn't leave a scar=scar 是伤疤;sharpened=rain doesn't sharpen drawings=sharpen 是使清晰;framed=rain doesn't put drawings in frames=frame 是装框|smudge the ink · a smudge on|*smudge* ends in *-dge*|*smudge* 以 *-dge* 结尾
      ooze|honey from a broken jar;mud between toes;a cake with sauce|ooze flows out slowly; doze is a short sleep|ooze 是渗出；doze 是打盹|flew=honey moves slowly, it doesn't fly=fly 是飞;bounced=honey doesn't bounce=bounce 是弹;whistled=mud doesn't whistle=whistle 是吹口哨;sang=mud doesn't sing=sing 是唱;dry=a cake full of sauce isn't dry=dry 是干的;crisp=a cake full of sauce isn't crunchy=crisp 是脆的|ooze out · oozing with|double o: *ooze*|双写 o：*ooze*
    `,
  },
});

/** topics are the word topics of force and damage. */
export const topics: readonly TopicDef[] = [breaking, liquids].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [breaking, liquids].map((v) => v.batch);
