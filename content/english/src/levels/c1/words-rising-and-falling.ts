// C1 words of rising and falling: going up, coming down and floating, and turning, swinging and
// tumbling (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const upAndDown = vocabularyTopic({
  id: "c1-words-rising-and-falling-1",
  title: t("Rising and falling, 1", "升起与跌落（一）"),
  summary: t(
    "Going up, coming down and floating: soar, plummet, plunge and surge; dwindle, elevate and swoop; glide, drift and bob.",
    "上升、下落与漂浮：翱翔、骤降、跳入和涌动；减少、抬高和俯冲；滑行、漂流和上下浮动。",
  ),
  intro: t(
    "An eagle **soars** high in the sky, temperatures **plummet** overnight, a swimmer **plunges** into a cold lake, and a crowd **surges** forward. Supplies **dwindle** until little is left, you **elevate** an injured foot on a cushion, and an owl **swoops** down on a mouse. A skater **glides** smoothly across the ice, a boat **drifts** slowly down a river, and a little boat **bobs** on the waves.",
    "鹰在高空 **soars**（翱翔），气温一夜之间 **plummet**（骤降），游泳者 **plunges**（跳入）冷湖，人群向前 **surges**（涌动）。物资 **dwindle**（减少）到所剩无几，你把受伤的脚 **elevate**（抬高）放在垫子上，猫头鹰 **swoops**（俯冲）抓老鼠。滑冰者在冰上平稳地 **glides**（滑行），小船顺河 **drifts**（漂流），小艇在浪上 **bobs**（上下浮动）。",
  ),
  prerequisites: ["c1-words-more-actions-2"],
  words: [
    word(
      "soar soars soared soaring",
      "to fly high in the air, or to rise very quickly",
      "翱翔；猛增",
      "The eagle {soared} high above the valley.|crawled sank | Prices {soared} after the storm destroyed the crops.|fell halved | Her spirits {soared} when she heard she had passed.|sank crumbled",
      "sour roar",
    ),
    word(
      "plummet plummets plummeted plummeting",
      "to fall very fast from a high level",
      "骤降；暴跌",
      "The temperature {plummeted} to minus ten overnight.|rose climbed | The kite {plummeted} to the ground when the wind stopped.|floated hovered | Sales of ice cream {plummet} in winter.|boom double",
      "plumber summit",
    ),
    word(
      "plunge plunges plunged plunging",
      "to jump or fall suddenly into something, or to push something into it",
      "跳入；猛插；陷入",
      "He {plunged} into the cold lake.|strolled sat | The room was {plunged} into darkness when the power went out.|lifted painted | She {plunged} her hands into the warm water.|dried clapped",
      "lounge plump",
    ),
    word(
      "surge surges surged surging",
      "to move forward suddenly and strongly, or a sudden increase",
      "涌动；激增",
      "The crowd {surged} forward when the gates opened.|tiptoed dozed | A {surge} of water swept across the road during the flood.|trickle drop | She felt a {surge} of joy when she saw her family.|crumb whisper",
      "urge purge",
    ),
    word(
      "dwindle dwindles dwindled dwindling",
      "to become smaller or fewer little by little",
      "逐渐减少",
      "Our food supplies {dwindled} as the trip went on.|grew doubled | The number of visitors {dwindles} in winter.|booms rises | His hopes {dwindled} as the hours passed.|bloomed brightened",
      "swindle spindle",
    ),
    word(
      "elevate elevates elevated elevating",
      "to lift something to a higher position or level",
      "抬高；提升",
      "Keep your injured foot {elevated} on a cushion.|buried folded | The town was built on {elevated} ground to avoid floods.|sunken flooded | Good music can {elevate} your mood.|ruin lower",
      "evaluate alleviate",
    ),
    word(
      "swoop swoops swooped swooping",
      "to fly down suddenly and fast",
      "俯冲；猛扑",
      "The owl {swooped} down and caught a mouse.|tiptoed yawned | Swallows {swoop} over the field catching insects.|crawl snore | The plane {swooped} low over the crowd at the air show.|crawled sank",
      "swap scoop",
    ),
    word(
      "glide glides glided gliding",
      "to move smoothly and quietly",
      "滑行；滑翔",
      "The skater {glided} across the ice.|stumbled trudged | Swans {glide} across the lake.|stomp crawl | The eagle {glided} on the warm air without flapping its wings.|crashed wobbled",
      "guide slide",
    ),
    word(
      "drift drifts drifted drifting",
      "to be carried slowly by water or air, or to move without a plan",
      "漂流；飘移；走神",
      "The boat {drifted} slowly down the river.|raced zoomed | Snow {drifted} against the door during the night.|melted burned | My mind {drifted} during the long talk.|focused sharpened",
      "draft thrift",
    ),
    word(
      "bob bobs bobbed bobbing",
      "to move up and down quickly on water",
      "上下浮动",
      "The little boat {bobbed} on the waves.|sank froze | Apples {bobbed} in the bucket of water.|melted baked | Ducks {bob} up and down on the pond.|crawl stomp",
      "rob blob",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Eagles *soar*, temperatures *plummet*, you *plunge* into water, crowds *surge* forward, and supplies *dwindle* away.",
        "鹰 *soar*，气温 *plummet*，*plunge* 是跳进水里，人群 *surge* 向前，物资 *dwindle*。",
      ),
      meaning: t(
        "You *elevate* to lift higher, owls *swoop* down, skaters *glide* smoothly, boats *drift* slowly, and floating things *bob* up and down.",
        "*elevate* 是抬高，猫头鹰 *swoop* 俯冲，滑冰者 *glide* 平稳滑行，船 *drift* 慢慢漂，漂浮物 *bob* 上下浮动。",
      ),
      spell: t(
        "*Plummet* has a double m and keeps one t in *plummeted*; *bob* doubles to *bobbed*; *soar* has *oa*.",
        "*plummet* 有两个 m，*plummeted* 只有一个 t；*bob* 双写成 *bobbed*；*soar* 含 *oa*。",
      ),
    },
    notes: `
      soar|an eagle over a valley;prices after a storm;spirits after passing|soar flies high or rises fast; sour tastes sharp|soar 是翱翔；sour 是酸的|crawled=an eagle above a valley flies=crawl 是爬;sank=an eagle high up doesn't sink=sink 是下沉;fell=crops destroyed make prices go up=fall 是下降;halved=less food doesn't make prices half=halve 是减半;sank=passing lifts your spirits=sink 是低落;crumbled=good news doesn't break spirits=crumble 是崩溃|soar into the sky · soaring prices|*soar* has *oa*|*soar* 含 *oa*
      plummet|minus ten overnight;a kite when the wind stops;ice cream in winter|plummet falls fast; a plumber fixes pipes|plummet 是骤降；plumber 是水管工|rose=minus ten is a fall=rise 是上升;climbed=getting colder isn't climbing=climb 是攀升;floated=a kite without wind falls=float 是漂浮;hovered=without wind a kite can't stay up=hover 是悬停;boom=ice cream doesn't sell more in winter=boom 是激增;double=fewer people want ice cream in winter=double 是翻倍|plummet to · plummeting sales|double m: *plummet*|双写 m：*plummet*
      plunge|a cold lake;a room when the power goes;hands in warm water|plunge jumps or pushes into; lounge is to relax|plunge 是跳入；lounge 是闲躺|strolled=you can't walk slowly into a lake and be "into" it suddenly=stroll 是散步;sat=sitting doesn't put you into a lake=sit 是坐;lifted=a power cut puts a room into darkness=lift 是抬起;painted=a room isn't painted into darkness by a power cut=paint 是涂;dried=you put hands into water, not dry them into it=dry 是弄干;clapped=you don't clap hands into water=clap 是拍手|plunge into · plunged into darkness|*plunge* ends in *-nge*|*plunge* 以 *-nge* 结尾
      surge|a crowd at the gates;water in a flood;joy at seeing family|surge moves suddenly and strongly; urge is a strong wish|surge 是涌动；urge 是冲动|tiptoed=a crowd rushing in isn't moving quietly=tiptoe 是踮脚走;dozed=a crowd moving forward isn't asleep=doze 是打盹;trickle=flood water sweeping a road isn't a thin flow=trickle 是细流;drop=a flood isn't one drop=drop 是一滴;crumb=joy at seeing family isn't tiny=crumb 是碎屑;whisper=a strong feeling isn't a whisper=whisper 是耳语|a surge of · surge forward|*surge* ends in *-rge*|*surge* 以 *-rge* 结尾
      dwindle|food on a long trip;visitors in winter;hopes over hours|dwindle gets smaller; swindle cheats|dwindle 是减少；swindle 是诈骗|grew=supplies used up on a trip get smaller=grow 是增长;doubled=supplies don't double as you use them=double 是翻倍;booms=winter visitors become fewer=boom 是激增;rises=visitors in winter don't increase=rise 是增加;bloomed=hopes fading over hours don't grow=bloom 是开花;brightened=hopes over long hours get weaker=brighten 是变得明朗|dwindle away · dwindling supplies|*dwindle* ends in *-dle*|*dwindle* 以 *-dle* 结尾
      elevate|an injured foot;ground safe from floods;music and mood|elevate lifts higher; evaluate judges|elevate 是抬高；evaluate 是评估|buried=an injured foot is lifted, not buried=bury 是埋;folded=a foot can't be folded on a cushion=fold 是折叠;sunken=ground to avoid floods is high, not low=sunken 是凹陷的;flooded=ground chosen to avoid floods isn't flooded=flooded 是被淹的;ruin=good music doesn't ruin your mood=ruin 是毁掉;lower=good music lifts your mood=lower 是降低|elevate your foot · elevated ground|*elevate* gives *elevator*|*elevate* 派生 *elevator*
      swoop|an owl and a mouse;swallows over a field;a plane at an air show|swoop flies down fast; scoop lifts with a spoon|swoop 是俯冲；scoop 是舀|tiptoed=an owl catching a mouse flies down=tiptoe 是踮脚走;yawned=a hunting owl isn't sleepy=yawn 是打哈欠;crawl=swallows catching insects fly=crawl 是爬;snore=swallows catching insects are awake=snore 是打鼾;crawled=a plane at an air show flies low=crawl 是爬;sank=a plane at an air show doesn't sink=sink 是下沉|swoop down · swoop on|*swoop* has *oo*|*swoop* 含 *oo*
      glide|a skater on ice;swans on a lake;an eagle on warm air|glide moves smoothly; slide moves on a surface|glide 是滑行；slide 是滑动|stumbled=a smooth skater doesn't trip=stumble 是绊倒;trudged=a skater doesn't walk heavily=trudge 是跋涉;stomp=swans move smoothly=stomp 是跺脚走;crawl=swans swim, they don't crawl=crawl 是爬;crashed=an eagle on warm air flies smoothly=crash 是坠毁;wobbled=an eagle gliding is steady=wobble 是摇晃|glide across · glide smoothly|*glide* ends in *-de*|*glide* 以 *-de* 结尾
      drift|a boat down a river;snow against a door;a mind in a long talk|drift is carried slowly; a draft is a first version|drift 是漂流；draft 是草稿|raced=a boat moving slowly isn't racing=race 是飞驰;zoomed=a slow boat doesn't zoom=zoom 是疾驰;melted=snow piling against a door didn't melt=melt 是融化;burned=snow doesn't burn=burn 是燃烧;focused=a mind wandering in a long talk isn't focused=focus 是专注;sharpened=a wandering mind isn't sharper=sharpen 是变敏锐|drift away · snowdrift|*drift* ends in *-ft*|*drift* 以 *-ft* 结尾
      bob|a boat on waves;apples in a bucket;ducks on a pond|bob moves up and down on water; rob steals|bob 是上下浮动；rob 是抢|sank=a boat on the waves moving up and down floats=sink 是沉;froze=waves keep a boat moving=freeze 是冻住;melted=apples don't melt in water=melt 是融化;baked=apples in a bucket aren't baked=bake 是烤;crawl=ducks on a pond float=crawl 是爬;stomp=ducks on water can't stomp=stomp 是跺脚|bob up and down · bobbing boats|*bob*, *bobbed*, *bobbing*|*bob* 变 *bobbed*、*bobbing*
    `,
  },
});

const turning = vocabularyTopic({
  id: "c1-words-rising-and-falling-2",
  title: t("Rising and falling, 2", "升起与跌落（二）"),
  summary: t(
    "Turning, swinging and tumbling: revolve, rotate, swivel and twirl; whirl, sway, dangle and flutter; tumble and dip.",
    "旋转、摆动与翻滚：公转、转动、转身和旋转；旋转飞舞、摇摆、悬荡和飘动；跌滚和下沉。",
  ),
  intro: t(
    "The Earth **revolves** around the Sun, a wheel **rotates** as a bike moves, you **swivel** in a chair to face someone, and a dancer **twirls** across a stage. Leaves **whirl** in the wind, trees **sway** from side to side, your legs **dangle** over a pier, and a butterfly **flutters** past a window. Apples **tumble** onto the floor, and the sun **dips** below the horizon.",
    "地球绕太阳 **revolves**（公转），车轮随车 **rotates**（转动），你在椅子上 **swivel**（转身）面对别人，舞者在台上 **twirls**（旋转）。树叶在风中 **whirl**（打旋），树木左右 **sway**（摇摆），你的腿在码头边 **dangle**（悬荡），蝴蝶从窗前 **flutters**（翩翩飞过）。苹果 **tumble**（滚落）到地上，太阳 **dips**（沉）到地平线下。",
  ),
  prerequisites: ["c1-words-rising-and-falling-1"],
  words: [
    word(
      "revolve revolves revolved revolving",
      "to move in a circle around something, or to have something as the main point",
      "旋转；公转；以……为中心",
      "The Earth {revolves} around the Sun.|sleeps lands | The restaurant at the top of the tower slowly {revolves}.|melts sinks | Her whole life {revolves} around her horses.|sneezes slips",
      "revolt resolve",
    ),
    word(
      "rotate rotates rotated rotating",
      "to turn around a center point, or to take turns",
      "转动；轮流",
      "The wheel {rotates} as the bike moves.|melts freezes | {Rotate} the picture so that it is the right way up.|Fold Burn | The players {rotate} positions every ten minutes.|sleep eat",
      "rotten donate",
    ),
    word(
      "swivel swivels swiveled swiveling",
      "to turn around quickly on a fixed point",
      "转动；旋转",
      "She {swiveled} around in her chair to face me.|slept melted | An owl can {swivel} its head almost all the way around.|shave wash | A {swivel} chair turns in a full circle.|soft broken",
      "shovel civil",
    ),
    word(
      "twirl twirls twirled twirling",
      "to spin around quickly, or to turn something around and around",
      "旋转；捻弄",
      "The dancer {twirled} across the stage.|trudged stomped | She {twirled} her hair around her finger.|cut washed | He {twirled} the spaghetti around his fork.|poured sliced",
      "swirl girl",
    ),
    word(
      "whirl whirls whirled whirling",
      "to turn around very fast, or a state of fast, confused activity",
      "旋转；混乱",
      "Leaves {whirled} around in the wind.|slept froze | The fan {whirled} above our heads.|melted dripped | My head was in a {whirl} after the busy day.|nap sandwich",
      "whale wheel",
    ),
    word(
      "sway sways swayed swaying",
      "to move slowly from side to side",
      "摇摆；摇晃",
      "The trees {swayed} in the wind.|melted ran | The crowd {swayed} to the music.|slept froze | The old bridge {swayed} as we walked across.|sang bloomed",
      "stray away",
    ),
    word(
      "dangle dangles dangled dangling",
      "to hang loosely and swing",
      "悬荡；摇晃地悬挂",
      "His legs {dangled} over the edge of the pier.|marched sprinted | A key {dangled} from a string around her neck.|rolled bounced | The monkey was {dangling} from a branch by one arm.|swimming digging",
      "angle tangle",
    ),
    word(
      "flutter flutters fluttered fluttering",
      "to move lightly and quickly in the air, or to move wings quickly",
      "飘动；拍（翅）",
      "A butterfly {fluttered} past the window.|crawled stomped | Flags {fluttered} in the breeze.|melted slept | The little bird {fluttered} its wings.|lost painted",
      "butter flatter",
    ),
    word(
      "tumble tumbles tumbled tumbling",
      "to fall and roll over, or to fall suddenly in amount",
      "跌滚；暴跌",
      "The boy {tumbled} down the grassy hill, laughing.|flew soared | The bag split and apples {tumbled} onto the floor.|climbed grew | Prices {tumbled} after the holidays.|tripled rocketed",
      "humble rumble",
    ),
    word(
      "dip dips dipped dipping",
      "to put something into liquid for a moment, to go down a little, or a short swim",
      "蘸；下沉；短暂游泳",
      "{Dip} the bread in the soup.|Freeze Fold | The sun {dipped} below the horizon.|rose climbed | We went for a quick {dip} in the sea.|nap meal",
      "deep ship",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Planets *revolve* around the Sun, wheels *rotate*, you *swivel* in a chair, dancers *twirl*, and leaves *whirl* in the wind.",
        "行星绕太阳 *revolve*，轮子 *rotate*，你在椅子上 *swivel*，舞者 *twirl*，树叶在风中 *whirl*。",
      ),
      meaning: t(
        "Trees *sway* from side to side, legs *dangle* loosely, butterflies *flutter*, apples *tumble* down, and you *dip* bread into soup.",
        "树木左右 *sway*，腿松松地 *dangle*，蝴蝶 *flutter*，苹果 *tumble* 滚落，你把面包 *dip* 进汤里。",
      ),
      spell: t(
        "*Swivel* keeps one l in American *swiveled*; *dip* doubles to *dipped*; *twirl* and *whirl* have *ir*.",
        "美式 *swiveled* 只有一个 l；*dip* 双写成 *dipped*；*twirl* 和 *whirl* 含 *ir*。",
      ),
    },
    notes: `
      revolve|the Earth around the Sun;a restaurant on a tower;a life about horses|revolve moves in a circle; revolt is to rise up against|revolve 是旋转；revolt 是反抗|sleeps=the Earth keeps moving=sleep 是睡;lands=the Earth doesn't land on the Sun=land 是降落;melts=a restaurant doesn't melt=melt 是融化;sinks=a tower restaurant doesn't sink=sink 是下沉;sneezes=a life doesn't sneeze=sneeze 是打喷嚏;slips=a life centered on horses doesn't slip=slip 是滑倒|revolve around · a revolving door|*revolve* ends in *-lve*|*revolve* 以 *-lve* 结尾
      rotate|a bike wheel;a picture the wrong way up;players changing positions|rotate turns around a center; donate is to give|rotate 是转动；donate 是捐赠|melts=a wheel doesn't melt as you ride=melt 是融化;freezes=a moving wheel doesn't freeze=freeze 是冻;fold/Fold=you turn a picture, not fold it, to fix its direction=fold 是折叠;burn/Burn=burning doesn't put a picture right=burn 是烧;sleep=players changing positions are playing=sleep 是睡;eat=positions aren't eaten=eat 是吃|rotate around · take turns and rotate|*rotate* ends in *-ate*|*rotate* 以 *-ate* 结尾
      swivel|a chair to face someone;an owl's head;a chair that turns|swivel turns on a fixed point; a shovel is for digging|swivel 是转动；shovel 是铁锹|slept=turning to face someone isn't sleeping=sleep 是睡;melted=a person in a chair doesn't melt=melt 是融化;shave=an owl doesn't shave its head=shave 是剃;wash=an owl turns its head, not washes it=wash 是洗;soft=a soft chair doesn't turn in a circle=soft 是柔软的;broken=a broken chair doesn't turn=broken 是坏的|a swivel chair · swivel around|*swivel* ends in *-el*|*swivel* 以 *-el* 结尾
      twirl|a dancer on a stage;hair around a finger;spaghetti on a fork|twirl spins around; swirl moves in circles like water|twirl 是旋转；swirl 是打旋|trudged=a dancer moves lightly=trudge 是跋涉;stomped=a dancer doesn't stamp heavily=stomp 是跺脚走;cut=hair around a finger is wound, not cut=cut 是剪;washed=you don't wash hair around a finger=wash 是洗;poured=spaghetti around a fork is wound=pour 是倒;sliced=you don't slice spaghetti around a fork=slice 是切|twirl around · twirl your hair|*twirl* has *ir*|*twirl* 含 *ir*
      whirl|leaves in the wind;a fan above;a head after a busy day|whirl turns very fast; a wheel is round and turns|whirl 是旋转；wheel 是轮子|slept=leaves in the wind move=sleep 是睡;froze=leaves blown by wind don't freeze=freeze 是冻;melted=a fan doesn't melt=melt 是融化;dripped=a fan doesn't drip=drip 是滴;nap=a busy day leaves your head confused=nap 是小睡;sandwich=your head isn't in a sandwich=sandwich 是三明治|in a whirl · whirl around|*whirl* has *wh* and *ir*|*whirl* 含 *wh* 和 *ir*
      sway|trees in the wind;a crowd to music;an old bridge|sway moves side to side; stray goes away from the group|sway 是摇摆；stray 是走失|melted=trees don't melt=melt 是融化;ran=trees can't run=run 是跑;slept=a crowd moving to music is awake=sleep 是睡;froze=a crowd moving to music isn't still=freeze 是僵住;sang=a bridge doesn't sing=sing 是唱;bloomed=a bridge doesn't flower=bloom 是开花|sway in the wind · sway to the music|*sway* ends in *-ay*|*sway* 以 *-ay* 结尾
      dangle|legs over a pier;a key on a string;a monkey from a branch|dangle hangs loosely; an angle is between two lines|dangle 是悬荡；angle 是角度|marched=legs over a pier hang down=march 是行进;sprinted=you sit on a pier, not run over its edge=sprint 是冲刺;rolled=a key on a string hangs=roll 是滚;bounced=a key around your neck doesn't bounce away=bounce 是弹;swimming=a monkey on a branch isn't in water=swim 是游泳;digging=a monkey hanging by one arm isn't digging=dig 是挖|dangle from · dangling legs|*dangle* ends in *-gle*|*dangle* 以 *-gle* 结尾
      flutter|a butterfly past a window;flags in a breeze;a bird's wings|flutter moves lightly and quickly; flatter is to praise too much|flutter 是飘动；flatter 是奉承|crawled=a butterfly past a window flies=crawl 是爬;stomped=a light butterfly can't stomp=stomp 是跺脚;melted=flags don't melt in a breeze=melt 是融化;slept=flags in a breeze move=sleep 是睡;lost=a bird beating its wings still has them=lose 是丢失;painted=birds don't paint their wings=paint 是涂|flutter by · flutter its wings|*flutter* has a double t|*flutter* 有两个 t
      tumble|a boy down a grassy hill;apples from a split bag;prices after holidays|tumble falls and rolls; humble is modest|tumble 是跌滚；humble 是谦虚的|flew=a boy rolling down a hill isn't flying=fly 是飞;soared=rolling down isn't rising=soar 是翱翔;climbed=apples from a split bag fall=climb 是爬;grew=falling apples don't grow=grow 是长;tripled=prices after holidays come down=triple 是增至三倍;rocketed=prices tumbling don't shoot up=rocket 是飞涨|tumble down · prices tumbled|*tumble* ends in *-ble*|*tumble* 以 *-ble* 结尾
      dip|bread in soup;the sun at the horizon;a quick swim|dip puts in briefly or goes down; deep goes far down|dip 是蘸；deep 是深的|freeze/Freeze=you put bread in soup, not freeze it=freeze 是冷冻;fold/Fold=folding bread doesn't put it in soup=fold 是折叠;rose=the sun going below the horizon goes down=rise 是升起;climbed=going below the horizon isn't climbing=climb 是爬升;nap=a quick time in the sea is a swim=nap 是小睡;meal=you don't eat a meal in the sea=meal 是一餐|dip in · go for a dip|*dip*, *dipped*|*dip* 变 *dipped*
    `,
  },
});

/** topics are the word topics of rising and falling. */
export const topics: readonly TopicDef[] = [upAndDown, turning].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [upAndDown, turning].map((v) => v.batch);
