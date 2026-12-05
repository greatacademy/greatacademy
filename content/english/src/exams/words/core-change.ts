// Exam words of change: the verbs of movement and shape, and the nouns of making, losing and keeping, which the test
// subjects use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service
// List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const motion = vocabularyTopic({
  id: "exam-words-change-1",
  title: t("Exam Words: Change, 1", "考试词汇：变化（一）"),
  summary: t(
    "Movement and shape: spin, float, twist, leap, stir, fade, lean, strip and curve.",
    "运动与形状：旋转、漂浮、扭转、跳跃、搅拌、褪色、倾斜、剥去和弯曲。",
  ),
  intro: t(
    "Some verbs describe how things move and change shape. The Earth **spins**, and wood **floats** on water. We **twist** a lid, and a frog can **leap** far. We **stir** soup with a spoon, and colours **fade** in the sun. A tower can **lean** to one side. Goats **strip** bark from trees, and a road **curves** to the left.",
    "有些动词描述事物怎样运动、怎样改变形状。地球 **spin**（旋转），木头 **float**（漂浮）在水上。我们 **twist**（拧）瓶盖，青蛙能 **leap**（跳）很远。我们用勺子 **stir**（搅拌）汤，颜色在阳光下 **fade**（褪色）。塔可以向一边 **lean**（倾斜）。山羊 **strip**（剥去）树皮，道路向左 **curve**（弯曲）。",
  ),
  prerequisites: ["b2-words-bending-grabbing-and-staring", "b2-words-change-verbs"],
  words: [
    word(
      "spin spins",
      "to turn round and round quickly; to make thread or a web",
      "旋转；纺；吐丝结网",
      "The Earth {spins} once every 24 hours.|floats leans | The skater began to {spin} faster and faster.|lean strip | Spiders {spin} webs from silk.|stir lean",
      "float lean",
    ),
    word(
      "float floats floated",
      "to stay on the top of water, or to move slowly through the air",
      "漂浮；飘",
      "Wood {floats} on water, but stone sinks.|spins leans | Clouds {floated} across the blue sky.|stirred stripped | Can you {float} on your back in the pool?|stir strip",
      "spin lean",
    ),
    word(
      "twist twists",
      "to turn something round with your hand; to bend into a new shape; to hurt a joint by turning it",
      "拧；扭；扭伤",
      "{Twist} the lid to open the jar.|float fade | Be careful not to {twist} your ankle on the rocks.|float stir | The road {twists} through the mountains.|floats stirs",
      "float fade",
    ),
    word(
      "leap leaps leapt",
      "to jump high or a long way",
      "跳跃；跃过",
      "The cat {leapt} onto the wall.|stirred floated | Salmon {leap} up the river to lay their eggs.|stir fade | A frog can {leap} ten times the length of its body.|stir lean",
      "stir fade",
    ),
    word(
      "stir stirs stirred stirring",
      "to mix a liquid or food by moving a spoon round in it",
      "搅拌；搅动",
      "{Stir} the soup so it doesn't burn.|leap float | She {stirred} sugar into her tea.|leapt floated | Keep {stirring} until the sauce is thick.|leaping floating",
      "leap float",
    ),
    word(
      "fade fades",
      "to become slowly less bright, loud or strong",
      "褪色；逐渐消失",
      "The colours of the curtains {fade} in strong sunlight.|leap spin | The music slowly {fades} at the end of the song.|leaps strips | His smile began to {fade} when he saw his test results.|stir leap",
      "leap spin",
    ),
    word(
      "lean leans leaned",
      "to bend your body in one direction; to rest against something",
      "倾斜；俯身；靠",
      "Don't {lean} out of the window.|stir fade | He {leaned} his bike against the wall.|stirred leapt | The famous tower in Pisa {leans} to one side.|stirs fades",
      "stir fade",
    ),
    word(
      "strip strips stripped",
      "a long narrow piece; to take off a cover or a layer",
      "条；狭长地带；剥去",
      "Cut the paper into thin {strips}.|stirs leans | Goats {stripped} the bark from the young trees.|floated leaned | A {strip} of land runs between the river and the road.|stir lean",
      "stir lean",
    ),
    word(
      "curve curves curved",
      "a line that bends like part of a circle; to bend in this way",
      "曲线；弯曲",
      "The road {curves} gently to the left.|stirs strips | Draw a {curve} on the graph to show the growth.|stir lean | The beach {curved} around the bay.|stirred stripped",
      "stir strip",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Picture the movement: the Earth *spins*, wood *floats*, a cat *leaps*, a spoon *stirs*, colours *fade*, and a tower *leans*.",
        "想象动作：地球 *spins*，木头 *floats*，猫 *leaps*，勺子 *stirs*，颜色 *fade*，塔 *leans*。",
      ),
      meaning: t(
        "*Twist* turns with the hand, *spin* turns round and round, and *curve* bends gently; *strip* takes off a layer; *fade* grows weaker.",
        "*twist* 是用手拧，*spin* 是不停旋转，*curve* 是平缓弯曲；*strip* 是剥去一层；*fade* 是逐渐变弱。",
      ),
      spell: t(
        "*Stir* and *strip* double the last letter: *stirred*, *stripped*; *leap* has the past *leapt*; *curve* and *fade* end in a silent e.",
        "*stir* 和 *strip* 双写末字母：*stirred*、*stripped*；*leap* 的过去式是 *leapt*；*curve* 和 *fade* 以不发音的 e 结尾。",
      ),
    },
    notes: `
      spin|the Earth in a day;a skater;spiders and silk|to spin is to turn round and round; to stand still is not to move|spin 是旋转；stand still 是静止|floats=*the Earth floats once every 24 hours* isn't about turning=float 是漂浮;leans/lean=to lean is to bend to one side, not to turn faster and faster=lean 是倾斜;strip=*began to strip faster* isn't what a skater does=strip 是剥去;stir=*spiders stir webs* isn't English=stir 是搅拌|spin round · spin a web|*spin* doubles the n: *spinning*|*spin* 变 *spinning* 时双写 n
      float|wood and stone;clouds in the sky;lying on your back|to float is to stay on top of water or drift in air; to sink is to go down|float 是漂浮；sink 是下沉|spins=*wood spins on water, but stone sinks* isn't the contrast=spin 是旋转;leans=*wood leans on water* isn't English=lean 是倾斜;stirred=*clouds stirred across the sky* is not said in English=stir 是搅拌;stripped=*clouds stripped across the sky* doesn't work in English=strip 是剥去;stir=*stir on your back* isn't a phrase English uses=stir 是搅拌;strip=*strip on your back in the pool* isn't floating=strip 是剥去|float on water · float on your back|*float* has *oa*: FLOHT|*float* 中是 *oa*
      twist|a jar lid;an ankle on rocks;a mountain road|to twist is to turn with the hand or bend into a shape; to straighten is to make straight|twist 是拧、扭；straighten 是弄直|float/floats=*float the lid* or *the road floats* isn't English=float 是漂浮;fade=*fade the lid* is not said in English=fade 是褪色;stir/stirs=to stir is to mix with a spoon, not to hurt an ankle or wind through mountains=stir 是搅拌|twist the lid · twist your ankle|*twist* has *tw* and ends in *-ist*|*twist* 以 *tw* 开头
      leap|a cat and a wall;salmon in a river;a frog|to leap is to jump high or far; to crawl is to move low and slowly|leap 是跳跃；crawl 是爬|stirred/stir=to stir is to mix with a spoon, not to jump=stir 是搅拌;floated=*floated onto the wall* isn't how a cat gets up=float 是漂浮;fade=*salmon fade up the river* isn't English=fade 是褪色;lean=*lean ten times its length* is not said in English=lean 是倾斜|leap onto · leap up|*leap* has the past *leapt* or *leaped*|*leap* 的过去式是 *leapt* 或 *leaped*
      stir|soup on a stove;sugar in tea;a thick sauce|to stir is to mix with a spoon; to pour is to make a liquid flow|stir 是搅拌；pour 是倒|leap/leapt/leaping=to leap is to jump, not to mix soup or sugar=leap 是跳跃;float/floated/floating=to float is to stay on water, not to mix=float 是漂浮|stir the soup · stir in sugar|*stir* doubles the r: *stirred*, *stirring*|*stir* 双写 r：*stirred*、*stirring*
      fade|curtains in sunlight;the end of a song;a smile at test results|to fade is to grow less bright or strong; to brighten is to grow brighter|fade 是褪色、渐弱；brighten 是变亮|leap/leaps=to leap is to jump, not to lose colour or sound=leap 是跳跃;spin=*colours spin in strong sunlight* isn't English=spin 是旋转;strips=*the music strips at the end* is not said in English=strip 是剥去;stir=*his smile began to stir* isn't losing it=stir 是搅动|fade away · colours fade|*fade* ends in silent e: FAYD|*fade* 以不发音的 e 结尾
      lean|a window;a bike and a wall;a tower in Pisa|to lean is to bend to one side or rest against something; to stand up straight is not to lean|lean 是倾斜、靠；stand straight 是站直|stir/stirred/stirs=to stir is to mix, not to bend out of a window=stir 是搅拌;fade/fades=to fade is to grow weaker, not to bend to one side=fade 是褪色;leapt=*leapt his bike against the wall* isn't English=leap 是跳跃|lean against · lean out of|*lean* has *ea*: LEEN|*lean* 中是 *ea*
      strip|cutting paper;goats and bark;land by a river|a strip is a long narrow piece, and to strip is to take off a layer; to cover is to put one on|strip 是条、剥去；cover 是覆盖|stirs/stir=*thin stirs* or *a stir of land* isn't English=stir 是搅拌;leans/lean=*thin leans* or *a lean of land* is not said in English=lean 是倾斜;floated=*floated the bark from the trees* doesn't work in English=float 是漂浮;leaned=*leaned the bark from the trees* isn't a phrase English uses=lean 是倾斜|a strip of · strip the bark|*strip* doubles the p: *stripped*|*strip* 双写 p：*stripped*
      curve|a road bending left;a graph;a beach round a bay|a curve bends like part of a circle; a straight line doesn't bend|curve 是曲线、弯曲；straight line 是直线|stirs/stirred=to stir is to mix with a spoon, not to bend=stir 是搅拌;strips/stripped=to strip is to take off a layer, not to bend=strip 是剥去;stir=*draw a stir on the graph* isn't English=stir 是搅拌;lean=*draw a lean on the graph* is not said in English=lean 是倾斜|curve to the left · a curve on a graph|*curve* has *ur* and ends in silent e|*curve* 中是 *ur*，以不发音的 e 结尾
    `,
  },
});

const keeping = vocabularyTopic({
  id: "exam-words-change-2",
  title: t("Exam Words: Change, 2", "考试词汇：变化（二）"),
  summary: t(
    "Making, losing and keeping: reduction, creation, destruction, recovery, survival, maintenance, establishment, combination, storage and protection.",
    "创造、失去与保留：减少、创造、破坏、恢复、生存、维护、建立、结合、储存和保护。",
  ),
  intro: t(
    "Many nouns of change end in *-tion* or *-ment*. A **reduction** makes something less, **creation** makes something new, and **destruction** ruins it. **Recovery** is getting well, and **survival** is staying alive. **Maintenance** keeps things working, and the **establishment** of a school is its start. A **combination** joins things, **storage** keeps them, and **protection** keeps them safe.",
    "许多表示变化的名词以 *-tion* 或 *-ment* 结尾。**reduction**（减少）让东西变少，**creation**（创造）造出新东西，**destruction**（破坏）毁掉它。**recovery**（恢复）是好起来，**survival**（生存）是活下去。**maintenance**（维护）让东西正常运转，学校的 **establishment**（建立）是它的开端。**combination**（结合）把东西合在一起，**storage**（储存）把它们存放起来，**protection**（保护）让它们安全。",
  ),
  prerequisites: ["exam-words-change-1"],
  words: [
    word(
      "reduction reductions",
      "the act of making something smaller or less; an amount taken off a price",
      "减少；降低；减价",
      "There has been a big {reduction} in the number of smokers.|storage maintenance | The shop offers a 20% {reduction} on all shoes.|protection creation | {Reductions} in pollution have made the river clean again.|creations combinations",
      "storage maintenance",
    ),
    word(
      "creation creations",
      "the act of making something new; a thing that has been made",
      "创造；创作；作品",
      "The new factory will lead to the {creation} of 500 jobs.|storage maintenance | The cake was the chef's own {creation}.|survival storage | The {creation} of the national park protected many animals.|survival destruction",
      "storage maintenance",
    ),
    word(
      "destruction",
      "the act of damaging something so badly that it can't be used again",
      "破坏；毁灭",
      "The storm caused great {destruction} along the coast.|maintenance establishment | The {destruction} of rainforests puts many animals in danger.|maintenance protection | War brings death and {destruction}.|storage recovery",
      "maintenance establishment",
    ),
    word(
      "recovery recoveries",
      "getting well again after an illness; getting back something that was lost",
      "康复；恢复；找回",
      "She made a quick {recovery} after the operation.|storage combination | The economy is showing signs of {recovery}.|storage establishment | The police helped in the {recovery} of the stolen paintings.|combination survival",
      "storage combination",
    ),
    word(
      "survival",
      "continuing to live or exist, often in spite of danger",
      "生存；幸存",
      "Water is necessary for {survival}.|storage combination | The {survival} of the tiger depends on protecting its forests.|storage combination | Their chances of {survival} in the cold sea were small.|creation storage",
      "storage combination",
    ),
    word(
      "maintenance",
      "the work of keeping something in good condition",
      "维护；保养",
      "Old buildings need a lot of {maintenance}.|survival combination | The pool is closed today for {maintenance}.|survival creation | Regular {maintenance} keeps the car safe.|survival destruction",
      "survival combination",
    ),
    word(
      "establishment establishments",
      "the act of starting an organization or system; an organization such as a shop, a hotel or a school",
      "建立；设立；机构",
      "The {establishment} of the university took ten years.|recovery storage | The hotel is a well-known {establishment} in the city.|survival reduction | Food shops and other {establishments} must follow health rules.|recoveries reductions",
      "recovery storage",
    ),
    word(
      "combination combinations",
      "two or more things mixed or joined together",
      "结合；组合；密码组合",
      "Success comes from a {combination} of hard work and luck.|storage recovery | Red and green is a strange colour {combination}.|survival storage | The lock opens with a four-number {combination}.|protection survival",
      "storage recovery",
    ),
    word(
      "storage",
      "keeping things in a place until they are needed; the space for this",
      "储存；存储空间",
      "We use the attic for {storage}.|survival destruction | This phone has a lot of {storage} for photos.|survival recovery | Cold {storage} keeps vegetables fresh for weeks.|survival creation",
      "survival destruction",
    ),
    word(
      "protection",
      "keeping someone or something safe from harm",
      "保护；防护",
      "Wear sunglasses for {protection} from the sun.|destruction storage | The law gives {protection} to wild birds.|destruction reduction | Helmets offer some {protection} in an accident.|creation storage",
      "destruction storage",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Look at the cause: a storm brings *destruction*, a new factory leads to *creation*, an operation needs *recovery*, and old buildings need *maintenance*.",
        "看原因：风暴带来 *destruction*，新工厂带来 *creation*，手术后需要 *recovery*，旧建筑需要 *maintenance*。",
      ),
      meaning: t(
        "*Creation* makes and *destruction* ruins; *protection* keeps safe, and *storage* keeps until needed; *survival* is staying alive, *recovery* getting well.",
        "*creation* 是创造，*destruction* 是毁坏；*protection* 是保护安全，*storage* 是存放待用；*survival* 是活下来，*recovery* 是康复。",
      ),
      spell: t(
        "*Maintenance* has *-tain-* then *-ance*, not *-tence*; *establishment* keeps the *sh*; *storage* drops the e of *store*.",
        "*maintenance* 是 *-tain-* 加 *-ance*，不是 *-tence*；*establishment* 保留 *sh*；*storage* 去掉 *store* 的 e。",
      ),
    },
    notes: `
      reduction|fewer smokers;a price for shoes;cleaner rivers|a reduction makes less; an increase makes more|reduction 是减少；increase 是增加|storage=*a big storage in the number of smokers* isn't English=storage 是储存;maintenance=*a maintenance in the number* is not said in English=maintenance 是维护;protection=*a 20% protection on all shoes* doesn't work in English=protection 是保护;creation/creations=creation makes something new, not less pollution=creation 是创造;combinations=*combinations in pollution* isn't a phrase English uses=combination 是结合|a reduction in · a 20% reduction|*reduction* comes from *reduce*: drop -ce, add *-ction*|*reduction* 来自 *reduce*
      creation|500 jobs;a chef's cake;a national park|creation is making something new; destruction is ruining it|creation 是创造；destruction 是破坏|storage=*the storage of 500 jobs* isn't English=storage 是储存;maintenance=*the maintenance of 500 jobs* would keep them, not make new ones=maintenance 是维护;survival=*the chef's own survival* isn't a cake=survival 是生存;destruction=*the destruction of the park protected animals* is the opposite=destruction 是破坏|the creation of · his own creation|*creation* comes from *create*|*creation* 来自 *create*
      destruction|a storm on the coast;rainforests;war|destruction ruins something; construction builds it|destruction 是破坏；construction 是建造|maintenance=maintenance keeps things working, and a storm doesn't do that=maintenance 是维护;establishment=*the storm caused great establishment* isn't English=establishment 是建立;protection=the protection of rainforests would help animals, not put them in danger=protection 是保护;storage=*death and storage* is not said in English=storage 是储存;recovery=*war brings death and recovery* isn't the pair=recovery 是恢复|cause destruction · death and destruction|*destruction* comes from *destroy*: de · STRUK · shun|*destruction* 来自 *destroy*
      recovery|an operation;the economy;stolen paintings|recovery is getting well or getting back; decline is getting worse|recovery 是康复、恢复；decline 是衰退|storage=*a quick storage after the operation* isn't English=storage 是储存;combination=*a quick combination after the operation* is not said in English=combination 是结合;establishment=*signs of establishment* doesn't work in English=establishment 是建立;survival=*the survival of the stolen paintings* isn't the police getting them back=survival 是生存|make a recovery · signs of recovery|*recovery* comes from *recover*, plus *-y*|*recovery* 来自 *recover*
      survival|water;tigers and forests;the cold sea|survival is staying alive; death is the end of life|survival 是生存；death 是死亡|storage=*water is necessary for storage* isn't the point=storage 是储存;combination=*necessary for combination* isn't English=combination 是结合;creation=*chances of creation in the cold sea* is not said in English=creation 是创造|chances of survival · the survival of|*survival* comes from *survive*: drop the e, add *-al*|*survival* 来自 *survive*
      maintenance|old buildings;a closed pool;a safe car|maintenance keeps things working; neglect lets them fall apart|maintenance 是维护；neglect 是疏于照管|survival=survival is staying alive, not keeping a building in good condition=survival 是生存;combination=*a lot of combination* isn't English=combination 是结合;creation=*closed for creation* is not said in English=creation 是创造;destruction=*regular destruction keeps the car safe* is the opposite=destruction 是破坏|closed for maintenance · regular maintenance|*maintenance* is *main* · *ten* · *ance*: not *maintainance*|*maintenance* 不是 *maintainance*
      establishment|a university;a hotel;shops and health rules|establishment is starting something or an organization; closure is shutting it|establishment 是建立、机构；closure 是关闭|recovery/recoveries=recovery is getting well, not starting a university=recovery 是恢复;storage=*the storage of the university took ten years* isn't English=storage 是储存;survival=*a well-known survival in the city* is not said in English=survival 是生存;reduction/reductions=*a well-known reduction* isn't a hotel=reduction 是减少|the establishment of · a well-known establishment|*establishment*: *establish* plus *-ment*|*establishment* 是 *establish* 加 *-ment*
      combination|hard work and luck;red and green;a lock|a combination joins things; a separation keeps them apart|combination 是结合；separation 是分离|storage=*a storage of hard work and luck* isn't English=storage 是储存;recovery=*a recovery of hard work and luck* is not said in English=recovery 是恢复;survival=*a strange colour survival* doesn't work in English=survival 是生存;protection=*a four-number protection* isn't what opens a lock=protection 是保护|a combination of · colour combination|*combination* comes from *combine*: drop the e, add *-ation*|*combination* 来自 *combine*
      storage|an attic;a phone and photos;vegetables|storage is keeping things until needed; use is taking them out to work with|storage 是储存；use 是使用|survival=*we use the attic for survival* isn't English=survival 是生存;destruction=*use the attic for destruction* isn't sense=destruction 是破坏;recovery=*a lot of recovery for photos* is not said in English=recovery 是恢复;creation=*cold creation keeps vegetables fresh* doesn't work in English=creation 是创造|cold storage · storage space|*storage* drops the e of *store*|*storage* 去掉 *store* 的 e
      protection|sunglasses;wild birds and the law;helmets|protection keeps safe from harm; danger is the chance of harm|protection 是保护；danger 是危险|destruction=*wear sunglasses for destruction* is the opposite=destruction 是破坏;storage=*for storage from the sun* isn't English=storage 是储存;reduction=*gives reduction to wild birds* is not said in English=reduction 是减少;creation=*helmets offer some creation* doesn't work in English=creation 是创造|protection from · offer protection|*protection* comes from *protect*|*protection* 来自 *protect*
    `,
  },
});

/** topics are the exam word topics of change. */
export const topics: readonly TopicDef[] = [motion, keeping].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [motion, keeping].map((v) => v.batch);
