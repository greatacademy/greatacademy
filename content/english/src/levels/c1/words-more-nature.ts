// C1 words of more of nature: land and its look, animals and trees, the long ages of the past, and how plants
// grow, lose and come back (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const land = vocabularyTopic({
  id: "c1-words-more-nature-1",
  title: t("More of nature, 1", "更多自然（一）"),
  summary: t(
    "Land, animals and trees: acre, moonscape, polar bear and beagle; birdcage and pine; rocky, muddy, winding and surroundings.",
    "土地、动物与树木：英亩、荒凉景象、北极熊和比格犬；鸟笼和松树；多岩石的、泥泞的、蜿蜒的和周围环境。",
  ),
  intro: t(
    "An **acre** is a measure of land of about 4,000 square meters, and a **moonscape** is a bare, empty land that looks like the surface of the moon. A **polar bear** is a large white bear of the Arctic, and a **beagle** is a small hunting dog with long ears. A **birdcage** is a cage for a pet bird, and a **pine** is an evergreen tree with needles and cones. A **rocky** path is covered with rocks, a **muddy** field is wet and soft with mud, and a **winding** road has many bends. Your **surroundings** are the place and things around you.",
    "**acre**（英亩）是约四千平方米的土地面积单位，**moonscape**（荒凉景象）是像月球表面一样光秃空旷的土地。**polar bear**（北极熊）是北极的大白熊，**beagle**（比格犬）是长耳朵的小猎犬。**birdcage**（鸟笼）是养宠物鸟的笼子，**pine**（松树）是长着针叶和松果的常绿树。**rocky**（多岩石的）小路布满岩石，**muddy**（泥泞的）田地又湿又软，**winding**（蜿蜒的）道路弯道很多。**surroundings**（周围环境）是你周围的地方和事物。",
  ),
  prerequisites: ["c1-words-fruit-and-food-2"],
  words: [
    word(
      "acre acres",
      "a measure of land of about 4,047 square meters",
      "英亩",
      "The farm covers three hundred {acres}.|liters minutes | They bought an {acre} of land to build a house on.|hour ounce | Thousands of {acres} of forest burned in the dry summer.|liters minutes",
      "ache acne",
    ),
    word(
      "moonscape moonscapes",
      "an area of land that is bare and empty, like the surface of the moon",
      "（月球般的）荒凉景象",
      "After the mine closed, the hills were a gray {moonscape}.|paradise jungle | The volcano left a {moonscape} of black rock.|paradise jungle | Nothing grows in that dusty {moonscape}.|paradise jungle",
      "moonlight landscape",
    ),
    word(
      "polar~bear polar~bears",
      "a large white bear that lives in the Arctic",
      "北极熊",
      "A {polar bear} waited by a hole in the ice for a seal.|brown~bear panda | Melting sea ice makes it harder for {polar bears} to hunt.|pandas koalas | The {polar bear} has thick white fur that keeps it warm.|panda koala",
      "polar~star teddy~bear",
    ),
    word(
      "beagle beagles",
      "a small dog with short legs, long ears and a black, brown and white coat, first bred for hunting",
      "比格犬",
      "Our {beagle} follows every smell in the park with its nose.|parrot hamster | {Beagles} have long, floppy ears.|Parrots Hamsters | The {beagle} barked at the cat next door.|parrot hamster",
      "bagel eagle",
    ),
    word(
      "birdcage birdcages",
      "a cage for keeping a pet bird",
      "鸟笼",
      "The parrot sat on a swing in its {birdcage}.|aquarium kennel | She opened the {birdcage} door and the canary flew out.|aquarium kennel | An old {birdcage} hung by the window.|aquarium kennel",
      "birdsong bird~bath",
    ),
    word(
      "pine pines",
      "a tall evergreen tree with long, thin needles and cones",
      "松树",
      "The {pine} trees stay green all winter.|maple oak | The forest smelled of {pine} after the rain.|maple oak | We collected {pine} cones for the fire.|maple oak",
      "pin spine",
    ),
    word(
      "rocky rockier rockiest",
      "covered with or made of rocks; difficult and full of problems",
      "多岩石的；困难重重的",
      "We climbed up a steep, {rocky} path to the top.|grassy muddy | Goats live on the {rocky} slopes of the mountain.|grassy muddy | Their friendship got off to a {rocky} start.|smooth cheerful",
      "rocket rockery",
    ),
    word(
      "muddy muddier muddiest",
      "wet and soft with mud; covered in mud",
      "泥泞的；沾满泥的",
      "Take your {muddy} boots off before you come in.|polished clean | After the storm, the field was too {muddy} to play football on.|dry dusty | The river was brown and {muddy} after the rain.|clear sparkling",
      "moody buddy",
    ),
    word(
      "winding",
      "having many curves and bends",
      "蜿蜒的；曲折的",
      "A {winding} road led up the mountain.|straight direct | The river follows a {winding} path to the sea.|straight direct | We walked down the narrow, {winding} streets of the old town.|straight direct",
      "windy wounded",
    ),
    word(
      "surroundings",
      "the place and things that are around a person or thing",
      "周围环境",
      "Animals in the zoo should live in {surroundings} like their natural home.|ingredients belongings | The hotel is in beautiful {surroundings}, close to a lake.|ingredients belongings | It took the new student a few days to get used to her {surroundings}.|ingredients belongings",
      "surrender suburbs",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *acre* measures land, a *moonscape* is bare like the moon, a *polar bear* lives in the Arctic, a *beagle* is a hunting dog, and a *birdcage* holds a pet bird.",
        "*acre* 是土地单位，*moonscape* 像月球一样荒凉，*polar bear* 生活在北极，*beagle* 是猎犬，*birdcage* 装宠物鸟。",
      ),
      meaning: t(
        "A *pine* has needles and cones, *rocky* is full of rocks, *muddy* is wet with mud, *winding* has many bends, and your *surroundings* are around you.",
        "*pine* 有针叶和松果，*rocky* 布满岩石，*muddy* 满是泥，*winding* 弯道很多，*surroundings* 是你周围的环境。",
      ),
      spell: t(
        "*Acre* ends in *-re*; *muddy* doubles the d of *mud*; *beagle* is not *bagel*.",
        "*acre* 以 *-re* 结尾；*muddy* 双写 *mud* 的 d；*beagle* 不是 *bagel*。",
      ),
    },
    notes: `
      acre|a farm of three hundred;land for a house;forest burned in summer|an acre measures land; an ache is a pain|acre 是英亩；ache 是疼痛|liters=a liter measures liquid, not a farm or a forest=liter 是升;minutes=a minute measures time, not land=minute 是分钟;hour=you can't build a house on a measure of time=hour 是小时;ounce=an ounce is a small weight, not land=ounce 是盎司|three hundred acres · an acre of land|*acre* ends in *-re*|*acre* 以 *-re* 结尾
      moonscape|hills after a mine closed;black rock from a volcano;nothing growing|a moonscape is bare land; a landscape is any view of land|moonscape 是荒凉景象；landscape 是风景|paradise=a gray land where nothing grows is not a perfect, beautiful place=paradise 是天堂;jungle=a jungle is full of plants, not bare and dusty=jungle 是丛林|a gray moonscape · a moonscape of rock|*moon* + *scape*|*moon* 加 *scape*
      polar bear|a seal and a hole in the ice;melting sea ice;thick white fur|a polar bear lives in the Arctic; a teddy bear is a toy|polar bear 是北极熊；teddy bear 是泰迪熊|brown bear=a brown bear lives in forests, not by holes in the sea ice hunting seals=brown bear 是棕熊;panda/pandas=a panda eats bamboo in China and has black and white fur=panda 是大熊猫;koala/koalas=a koala lives in Australian trees and doesn't hunt on ice=koala 是考拉|a polar bear cub · polar bears hunt|two words|两个词
      beagle|smells in a park;floppy ears;barking at a cat|a beagle is a hunting dog; a bagel is a ring of bread|beagle 是比格犬；bagel 是百吉饼|parrot/Parrots=a parrot has a beak and feathers, not long ears or a nose for smells=parrot 是鹦鹉;hamster/Hamsters=a hamster doesn't bark or have floppy ears=hamster 是仓鼠|a pet beagle · beagles bark|*beagle* is not *bagel*|*beagle* 不是 *bagel*
      birdcage|a parrot on a swing;a canary flying out;hanging by a window|a birdcage holds a bird; birdsong is a bird singing|birdcage 是鸟笼；birdsong 是鸟鸣|aquarium=an aquarium holds fish in water, not a parrot on a swing=aquarium 是水族箱;kennel=a kennel is for a dog, and it doesn't hang by a window=kennel 是狗窝|an open birdcage · in its birdcage|*bird* + *cage*|*bird* 加 *cage*
      pine|green all winter;a smell after rain;cones for the fire|a pine has needles and cones; a spine is your backbone|pine 是松树；spine 是脊柱|maple=a maple loses its leaves in autumn and has no cones=maple 是枫树;oak=an oak has acorns, not cones, and drops its leaves=oak 是橡树|pine trees · pine cones|*pine* is not *pin*|*pine* 不是 *pin*
      rocky|a steep path;goats on slopes;a friendship's start|rocky is full of rocks; a rockery is a garden of stones|rocky 是多岩石的；rockery 是假山园|grassy=a steep climb where goats live is rocks, not soft grass=grassy 是长满草的;muddy=mud is wet soil, not rocks=muddy 是泥泞的;smooth=a rocky start had problems, it wasn't easy=smooth 是顺利的;cheerful=*a cheerful start* to a friendship isn't one full of problems=cheerful 是愉快的|a rocky path · a rocky start|*rock* + *-y*|*rock* 加 *-y*
      muddy|boots taken off;a field after a storm;a brown river|muddy is wet with mud; moody changes feeling often|muddy 是泥泞的；moody 是喜怒无常的|polished=you don't take off clean, shiny boots before coming in=polished 是擦亮的;clean=clean boots don't need to come off at the door=clean 是干净的;dry=a field after a storm isn't dry=dry 是干的;dusty=storm rain makes fields wet, not dusty=dusty 是多灰尘的;clear=a brown river is not clear=clear 是清澈的;sparkling=a brown river after rain doesn't sparkle=sparkling 是闪闪发光的|muddy boots · a muddy field|*mud* doubles its d|*mud* 双写 d
      winding|a mountain road;a river to the sea;narrow old streets|winding has many bends; windy has a lot of wind|winding 是蜿蜒的；windy 是多风的|straight=a road up a mountain and a river's path to the sea curve, they aren't straight=straight 是笔直的;direct=narrow old streets wander, they don't go the shortest way=direct 是直接的|a winding road · a winding path|*winding* rhymes with *finding*|*winding* 与 *finding* 押韵
      surroundings|a zoo like a natural home;a hotel near a lake;a new student|surroundings are what is around you; suburbs are areas at the edge of a city|surroundings 是周围环境；suburbs 是郊区|ingredients=animals don't live in the parts of a recipe=ingredient 是配料;belongings=a hotel close to a lake isn't in the things someone owns=belongings 是随身物品|beautiful surroundings · get used to your surroundings|always plural|总是用复数
    `,
  },
});

const ages = vocabularyTopic({
  id: "c1-words-more-nature-2",
  title: t("More of nature, 2", "更多自然（二）"),
  summary: t(
    "Long ages and growing plants: lifetime, antiquity, prehistoric and primeval; sap, shed and revive; wilt, rim and bare.",
    "漫长的岁月与生长的植物：一生、古代、史前的和原始的；树液、脱落和复苏；枯萎、边缘和光秃秃的。",
  ),
  intro: t(
    "A **lifetime** is the length of time that someone lives, and **antiquity** is the ancient past, especially of Greece and Rome. **Prehistoric** means from the time before history was written down, and a **primeval** forest has been there since the earliest times. **Sap** is the liquid that carries food inside a plant. To **shed** is to let something fall off, as trees shed leaves, and to **revive** is to bring back to life or strength. Plants **wilt** when they droop from lack of water. A **rim** is the outer edge of something round, and **bare** means not covered.",
    "**lifetime**（一生）是人活着的时间长度，**antiquity**（古代）是遥远的过去，尤指古希腊和古罗马。**prehistoric**（史前的）指文字记载历史之前的时代，**primeval**（原始的）森林从最早的时候就在那里。**sap**（树液）是植物体内输送养分的液体。**shed**（使脱落）是让东西掉落，比如树木落叶，**revive**（使复苏）是让东西恢复生机或力量。植物缺水下垂就是 **wilt**（枯萎）。**rim**（边缘）是圆形物体的外缘，**bare**（光秃秃的）指没有遮盖。",
  ),
  prerequisites: ["c1-words-more-nature-1"],
  words: [
    word(
      "lifetime lifetimes",
      "the length of time that someone is alive or that something lasts",
      "一生；寿命",
      "My grandfather saw many changes in his {lifetime}.|lunchtime weekend | A trip to the Antarctic is a once-in-a-{lifetime} chance.|lunchtime weekend | Some tortoises have a {lifetime} of more than a hundred years.|lunchtime weekend",
      "lifestyle lifeline",
    ),
    word(
      "antiquity antiquities",
      "the ancient past, especially the time of ancient Greece and Rome; an old object from that time",
      "古代；古物",
      "The temple has stood since {antiquity}.|yesterday tomorrow | Rome was the greatest city of {antiquity}.|tomorrow yesterday | The museum shows {antiquities} from Egypt.|novelties gadgets",
      "antique iniquity",
    ),
    word(
      "prehistoric",
      "from the time before history was written down",
      "史前的",
      "{Prehistoric} people painted animals on the walls of caves.|Modern Futuristic | Dinosaurs were {prehistoric} animals.|modern futuristic | Archaeologists found {prehistoric} stone tools in the valley.|modern futuristic",
      "historic premature",
    ),
    word(
      "primeval primaeval",
      "from the earliest times in the history of the world; very ancient",
      "原始的；远古的",
      "Some {primeval} forests have never been cut by people.|newly~planted modern | Giant ferns covered the {primeval} earth.|modern recent | The lake looks wild and {primeval} in the mist.|modern recent",
      "primary medieval",
    ),
    word(
      "sap saps sapped",
      "the liquid that carries food through a plant; to weaken someone's strength slowly",
      "树液；削弱",
      "Maple syrup is made from the {sap} of maple trees.|bark root | Sticky {sap} ran down the trunk where the branch broke.|bark dust | The long, hot walk {sapped} our energy.|boosted refilled",
      "sip sop",
    ),
    word(
      "shed sheds shedding",
      "to let something fall off, such as leaves, skin or hair; a small building for tools",
      "使脱落；蜕；棚屋",
      "Trees {shed} their leaves in autumn.|grow sprout | A snake {sheds} its skin several times a year.|grows paints | We keep the garden tools in the {shed}.|attic oven",
      "shade shred",
    ),
    word(
      "revive revives revived reviving",
      "to come or bring back to life, health or strength; to make popular again",
      "使复苏；使恢复；重新流行",
      "A good rain {revived} the dry garden.|ruined flattened | The cold water {revived} the tired runners.|exhausted weakened | The town is trying to {revive} old crafts and festivals.|forget abolish",
      "review revise",
    ),
    word(
      "wilt wilts wilted wilting",
      "to droop and become weak because of heat or lack of water",
      "枯萎；打蔫",
      "The flowers {wilted} in the hot sun.|bloomed sprouted | Lettuce {wilts} quickly if it isn't kept cool.|ripens sweetens | We were {wilting} in the heat after an hour of walking.|thriving shivering",
      "will wit",
    ),
    word(
      "rim rims",
      "the outer edge of something round, such as a cup, a wheel or a crater",
      "边缘；轮辋",
      "There was a chip on the {rim} of my cup.|handle bottom | We walked along the {rim} of the volcano's crater.|floor center | Her glasses have thin gold {rims}.|lenses hinges",
      "ram brim",
    ),
    word(
      "bare barer barest",
      "not covered by clothes, leaves or anything else; the most basic",
      "光秃秃的；赤裸的；最基本的",
      "The trees were {bare} after the autumn wind.|leafy blooming | He walked across the hot sand in {bare} feet.|woolen leather | We packed only the {barest} needs for one night.|richest fanciest",
      "bear barely",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *lifetime* is how long you live, *antiquity* is the ancient past, *prehistoric* is before written history, *primeval* is from the earliest times, and *sap* is a plant's liquid.",
        "*lifetime* 是一生，*antiquity* 是古代，*prehistoric* 是有文字记载以前，*primeval* 是远古的，*sap* 是植物的汁液。",
      ),
      meaning: t(
        "To *shed* is to let fall, to *revive* is to bring back, to *wilt* is to droop, a *rim* is an edge, and *bare* is uncovered.",
        "*shed* 是使脱落，*revive* 是使复苏，*wilt* 是枯萎下垂，*rim* 是边缘，*bare* 是光秃秃的。",
      ),
      spell: t(
        "*Primeval* is also spelled *primaeval*; *shed* stays *shed* in the past; *bare* is not *bear*.",
        "*primeval* 也写作 *primaeval*；*shed* 的过去式仍是 *shed*；*bare* 不是 *bear*。",
      ),
    },
    notes: `
      lifetime|a grandfather's many changes;a trip to the Antarctic;tortoises over a hundred years|a lifetime is how long you live; a lifestyle is how you live|lifetime 是一生；lifestyle 是生活方式|lunchtime=you can't see many changes in a lunch break or live a hundred years in one=lunchtime 是午饭时间;weekend=a trip to the Antarctic isn't a once-in-a-weekend chance, and tortoises don't live for one weekend=weekend 是周末|in his lifetime · once in a lifetime|*life* + *time*|*life* 加 *time*
      antiquity|a temple standing long;Rome's greatness;objects from Egypt|antiquity is the ancient past; an antique is an old object you can buy|antiquity 是古代；antique 是古董|yesterday=*since yesterday* is far too short for an ancient temple=yesterday 是昨天;tomorrow=Rome's greatness is in the past, not tomorrow=tomorrow 是明天;novelties=a novelty is new and unusual, not ancient=novelty 是新奇的东西;gadgets=modern little machines are not old objects from Egypt=gadget 是小装置|since antiquity · the cities of antiquity|*antique* gives *antiquity*|*antique* 派生 *antiquity*
      prehistoric|cave paintings;dinosaurs;stone tools in a valley|prehistoric is before written history; historic is famous in history|prehistoric 是史前的；historic 是有历史意义的|Modern/modern=cave paintings, dinosaurs and stone tools are from long ago, not today=modern 是现代的;Futuristic/futuristic=dinosaurs and stone tools aren't from the future=futuristic 是未来派的|prehistoric people · prehistoric tools|*pre-* + *historic*|*pre-* 加 *historic*
      primeval|forests never cut;giant ferns on the early earth;a wild lake in mist|primeval is from the earliest times; medieval is from the Middle Ages|primeval 是原始的；medieval 是中世纪的|newly planted=a forest never cut by people wasn't just planted=newly planted 是新种植的;modern=giant ferns on the early earth and a wild ancient lake aren't modern=modern 是现代的;recent=the earliest earth isn't recent=recent 是最近的|primeval forest · the primeval earth|also *primaeval*|也写作 *primaeval*
      sap|maple syrup;sticky by a broken branch;a long, hot walk|sap is a plant's liquid; to sip is to drink a little|sap 是树液；sip 是小口喝|bark=bark is the hard outside of a tree, it isn't made into syrup or runs down=bark 是树皮;root=syrup isn't made from roots=root 是根;dust=dust isn't sticky and doesn't run from a broken branch=dust 是灰尘;boosted=a long, hot walk doesn't increase your energy=boost 是提升;refilled=a hot walk empties your energy, it doesn't fill it again=refill 是重新装满|maple sap · sap your energy|past: *sapped*, double p|过去式：*sapped*，双写 p
      shed|leaves in autumn;a snake's skin;garden tools|to shed is to let fall; to shred is to tear into strips|shed 是使脱落；shred 是撕碎|grow=trees lose leaves in autumn, they don't grow them=grow 是生长;sprout=new leaves sprout in spring, not autumn=sprout 是发芽;grows=a snake doesn't grow a new skin several times on its own like this=grow 是长出;paints=a snake can't paint=paint 是涂漆;attic=garden tools are kept in a garden building, not under the roof=attic 是阁楼;oven=you don't keep tools in an oven=oven 是烤箱|shed leaves · a garden shed|past: *shed*|过去式：*shed*
      revive|rain on a dry garden;cold water for runners;old crafts and festivals|revive brings back to life; revise changes and improves|revive 是使复苏；revise 是修改|ruined=a good rain doesn't destroy a dry garden=ruin 是毁坏;flattened=gentle rain doesn't press a garden flat=flatten 是压平;exhausted=cold water refreshes tired runners rather than tiring them=exhaust 是使筋疲力尽;weakened=cold water doesn't make runners weaker=weaken 是削弱;forget=a town *trying to* keep traditions doesn't forget them=forget 是忘记;abolish=trying to end old festivals is the opposite=abolish 是废除|revive a garden · revive old crafts|*re-* + *vive*, life|*re-* 加表示“生命”的 *vive*
      wilt|flowers in hot sun;lettuce not kept cool;an hour of walking|to wilt is to droop; to wit is an old word for *namely*|wilt 是枯萎；wit 是机智|bloomed=flowers don't open better in burning sun without water=bloom 是开花;sprouted=flowers already grown don't sprout in the heat=sprout 是发芽;ripens=lettuce isn't a fruit that ripens=ripen 是成熟;sweetens=warm lettuce doesn't become sweeter=sweeten 是变甜;thriving=people tired in the heat aren't doing well=thrive 是茁壮成长;shivering=you shiver from cold, not heat=shiver 是发抖|flowers wilt · wilting in the heat|*wilt* is not *will*|*wilt* 不是 *will*
      rim|a chip on a cup;a volcano's crater;gold on glasses|a rim is the edge of something round; a brim is the edge of a hat|rim 是边缘；brim 是帽檐|handle=a chip on a cup is on its round edge, where you drink, not the handle=handle 是把手;bottom=a chip is noticed at the edge where your lips go=bottom 是底部;floor=walking *along* the crater means its edge, not its bottom=floor 是底;center=you can't walk along the center of a crater=center 是中心;lenses=lenses are the glass, not thin gold edges=lens 是镜片;hinges=hinges join the arms, they aren't the gold frames=hinge 是铰链|the rim of a cup · gold rims|*rim* is not *ram*|*rim* 不是 *ram*
      bare|trees after the wind;feet on hot sand;needs for one night|bare is uncovered; a bear is an animal|bare 是光秃秃的；bear 是熊|leafy=trees after the autumn wind have lost their leaves=leafy 是多叶的;blooming=trees after the autumn wind aren't in flower=blooming 是盛开的;woolen=feet aren't made of wool, and the hot sand is felt on skin=woolen 是羊毛的;leather=feet aren't made of leather=leather 是皮革的;richest=packing for one night means only the basic needs=richest 是最丰富的;fanciest=only what you need isn't the fanciest=fanciest 是最花哨的|bare feet · the bare minimum|*bare* sounds like *bear*|*bare* 与 *bear* 同音
    `,
  },
});

/** topics are the word topics of more of nature. */
export const topics: readonly TopicDef[] = [land, ages].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [land, ages].map((v) => v.batch);
