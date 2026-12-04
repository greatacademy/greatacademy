// C1 words of the farm and the garden: barns, crops and tools, the young and the females of farm animals, and
// the plants and flowers of a garden (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const farm = vocabularyTopic({
  id: "c1-words-farm-and-garden-1",
  title: t("Farm and garden, 1", "农场与花园（一）"),
  summary: t(
    "Crops, tools and young cattle: barn, hay, barley and flax; rye, soybean and harrow; scythe, calf and heifer.",
    "庄稼、农具与小牛：谷仓、干草、大麦和亚麻；黑麦、大豆和耙；长柄大镰刀、小牛和小母牛。",
  ),
  intro: t(
    "A **barn** is a large farm building for animals or crops, and **hay** is dried grass fed to animals. **Barley** is a grain used in soup and bread, and **flax** is a plant with blue flowers whose stems are made into linen. **Rye** is a grain that makes dark bread, and a **soybean** is a bean used to make tofu and soy sauce. A **harrow** breaks up the soil after plowing, and a **scythe** is a tool with a long curved blade for cutting grass. A **calf** is a young cow, and a **heifer** is a young cow that has not yet had a calf.",
    "**barn**（谷仓）是存放动物或庄稼的大型农舍，**hay**（干草）是喂动物的晒干的草。**barley**（大麦）是用来煮汤、做面包的谷物，**flax**（亚麻）是开蓝花的植物，茎可以织成亚麻布。**rye**（黑麦）是做黑面包的谷物，**soybean**（大豆）用来做豆腐和酱油。**harrow**（耙）在犁地后把土弄碎，**scythe**（长柄大镰刀）是带长弯刀刃的割草工具。**calf**（小牛）是幼小的牛，**heifer**（小母牛）是还没生过小牛的年轻母牛。",
  ),
  prerequisites: ["c1-words-animals-2"],
  words: [
    word(
      "barn barns",
      "a large farm building for keeping animals, crops or machines",
      "谷仓；牲口棚",
      "The cows sleep in the {barn} during the winter.|attic cellar | We stored the hay in the old red {barn}.|attic cellar | The farmer's {barns} were full after a good harvest.|attics cellars",
      "barren bar",
    ),
    word(
      "hay",
      "grass that has been cut and dried to feed animals",
      "干草",
      "The horses ate {hay} all winter.|sand pebbles | Farmers cut and dry {hay} in early summer.|rice coal | Make {hay} while the sun shines.|soup tea",
      "hey straw",
    ),
    word(
      "barley",
      "a grain used for food, animal feed and making malt",
      "大麦",
      "My grandmother puts {barley} in her vegetable soup.|cotton wool | Fields of golden {barley} waved in the wind.|cotton wool | {Barley} grows well in cool, dry places.|Cotton Wool",
      "barely parley",
    ),
    word(
      "flax",
      "a plant with blue flowers, grown for the fibers of its stem, which make linen, and for its seeds",
      "亚麻",
      "Linen is made from the stems of the {flax} plant.|tomato mint | The field of {flax} was blue with flowers.|wheat corn | People add {flax} seeds to bread and cereal.|grass mint",
      "flex flask",
    ),
    word(
      "rye",
      "a grain like wheat that is used to make dark bread and animal feed",
      "黑麦",
      "{Rye} bread is darker and heavier than white bread.|Rice Corn | The farmer grows {rye} in fields where wheat won't grow.|tea coffee | We bought a loaf of {rye} at the bakery.|rice corn",
      "wry rice",
    ),
    word(
      "soybean soybeans soya",
      "a bean grown for food and oil, from which tofu and soy sauce are made",
      "大豆；黄豆",
      "Tofu is made from {soybeans}.|peanuts almonds | Soy sauce comes from {soybeans} and salt.|peanuts almonds | Brazil grows huge amounts of {soybeans}.|peanuts almonds",
      "string~bean sorghum",
    ),
    word(
      "harrow harrows",
      "a farm tool with sharp teeth that is pulled over plowed land to break up the soil",
      "耙",
      "After plowing, the farmer pulled a {harrow} over the field to break up the soil.|ladder bucket | The tractor dragged a {harrow} across the muddy field.|ladder bucket | Old {harrows} had wooden frames and iron teeth.|ladders buckets",
      "arrow harrowing",
    ),
    word(
      "scythe scythes",
      "a tool with a long curved blade on a long handle, used for cutting grass or crops",
      "长柄大镰刀",
      "He cut the long grass with a {scythe}.|spoon broom | Before machines, farmers cut wheat with {scythes}.|spoons brooms | The {scythe} has a long, curved blade.|spoon broom",
      "sickle soothe",
    ),
    word(
      "calf calves",
      "a young cow; the back of the leg below the knee",
      "小牛；小腿肚",
      "The {calf} drank milk from its mother.|puppy chick | The cow gave birth to twin {calves} this spring.|puppies chicks | I hurt the {calf} of my left leg while running.|chin thumb",
      "half cough",
    ),
    word(
      "heifer heifers",
      "a young female cow that has not yet had a calf",
      "小母牛（未生育过）",
      "The {heifer} will have her first calf next spring.|bull ox | The farmer bought two young {heifers} at the market.|bulls oxen | A {heifer} is a young cow that has not had a calf.|bull ox",
      "heir heater",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *barn* stores animals and crops, *hay* is dried grass, *barley* is a grain for soup, *flax* makes linen, and *rye* makes dark bread.",
        "*barn* 存放动物和庄稼，*hay* 是干草，*barley* 是煮汤用的谷物，*flax* 用来织亚麻布，*rye* 用来做黑面包。",
      ),
      meaning: t(
        "A *soybean* makes tofu, a *harrow* breaks up soil, a *scythe* cuts grass, a *calf* is a young cow, and a *heifer* has not yet had a calf.",
        "*soybean* 可做豆腐，*harrow* 把土弄碎，*scythe* 割草，*calf* 是小牛，*heifer* 是还没生过小牛的母牛。",
      ),
      spell: t(
        "*Barley* is not *barely*; the plural of *calf* is *calves*; *scythe* has a silent c and ends in *-the*.",
        "*barley* 不是 *barely*；*calf* 的复数是 *calves*；*scythe* 中的 c 不发音，以 *-the* 结尾。",
      ),
    },
    notes: `
      barn|cows in winter;storing hay;a good harvest|a barn is a farm building; a bar sells drinks|barn 是谷仓；bar 是酒吧|attic/attics=an attic is the room under a house's roof, too small for cows or a harvest=attic 是阁楼;cellar/cellars=a cellar is under a house, not a farm building for cows and hay=cellar 是地窖|an old barn · in the barn|*barn* is not *bar*|*barn* 不是 *bar*
      hay|horses in winter;cutting and drying;the sun shining|hay is dried grass for food; straw is the dry stems left after grain is taken|hay 是干草；straw 是秸秆|sand=horses can't eat sand=sand 是沙子;pebbles=pebbles are small stones, not food=pebble 是鹅卵石;rice=rice isn't cut and dried in a field as grass=rice 是大米;coal=coal is dug from the ground, not cut and dried=coal 是煤;soup=*make soup while the sun shines* isn't the saying=soup 是汤;tea=the saying is about drying cut grass in good weather=tea 是茶|make hay · a bale of hay|*hay* is not *hey*|*hay* 不是 *hey*
      barley|vegetable soup;golden fields;cool, dry places|barley is a grain; barely means only just|barley 是大麦；barely 是几乎不|cotton/Cotton=cotton is a fiber for clothes, not put in soup=cotton 是棉花;wool/Wool=wool comes from sheep, not fields of grain=wool 是羊毛|barley soup · fields of barley|*barley* is not *barely*|*barley* 不是 *barely*
      flax|linen from stems;a blue field;seeds in bread|flax is a plant for linen; flex is to bend a muscle|flax 是亚麻；flex 是弯曲|tomato=tomato stems are soft and green, and linen isn't made from them=tomato 是番茄;mint=mint leaves give flavor, and its seeds are not added to bread and cereal=mint 是薄荷;wheat=a field of wheat is golden, not blue with flowers=wheat 是小麦;corn=a field of corn is green and yellow, not blue=corn 是玉米;grass=grass seeds are for lawns, not for eating in bread=grass 是草|flax seeds · linen from flax|*flax* rhymes with *wax*|*flax* 与 *wax* 押韵
      rye|darker bread;where wheat won't grow;a loaf at the bakery|rye is a grain; wry is dry and a little funny|rye 是黑麦；wry 是揶揄的|Rice/rice=rice bread isn't the dark, heavy loaf, and you don't buy a loaf of rice=rice 是大米;Corn/corn=corn bread is yellow, not dark=corn 是玉米;tea=tea is a bush, not a grain grown in wheat fields=tea 是茶;coffee=coffee grows in hot countries, not in fields where wheat won't grow=coffee 是咖啡|rye bread · a loaf of rye|*rye* sounds like *wry*|*rye* 与 *wry* 同音
      soybean|tofu;soy sauce;Brazil's harvests|a soybean makes tofu; a string bean is a green pod|soybean 是大豆；string bean 是四季豆|peanuts=tofu and soy sauce are not made from peanuts=peanut 是花生;almonds=almonds are nuts, not the bean of tofu=almond 是杏仁|made from soybeans · grow soybeans|British *soya*|英式也称 *soya*
      harrow|after plowing;a muddy field;wooden frames and iron teeth|a harrow breaks up soil; an arrow is shot from a bow|harrow 是耙；arrow 是箭|ladder/ladders=a ladder is for climbing, not pulled over a field=ladder 是梯子;bucket/buckets=a bucket carries water and has no iron teeth=bucket 是水桶|pull a harrow · a harrow's teeth|*harrow* has double r|*harrow* 有两个 r
      scythe|long grass;wheat before machines;a long, curved blade|a scythe has a long handle; a sickle is small and held in one hand|scythe 是长柄大镰刀；sickle 是小镰刀|spoon/spoons=a spoon can't cut long grass=spoon 是勺子;broom/brooms=a broom sweeps and has no blade=broom 是扫帚|cut with a scythe · a curved scythe|*scythe* has a silent c|*scythe* 中的 c 不发音
      calf|milk from its mother;twins born to a cow;a leg while running|a calf is a young cow; a half is one of two parts|calf 是小牛；half 是一半|puppy/puppies=a puppy is a young dog, so its mother isn't a cow=puppy 是小狗;chick/chicks=a chick hatches from an egg, and a cow doesn't give birth to it=chick 是小鸡;chin=your chin is on your face, not your leg=chin 是下巴;thumb=your thumb is on your hand=thumb 是拇指|a newborn calf · the calf of the leg|plural: *calves*, the l silent|复数：*calves*，l 不发音
      heifer|a first calf next spring;two at the market;never had a calf|a heifer is a young female cow; a bull is male|heifer 是小母牛；bull 是公牛|bull/bulls=a bull is male and can't have a calf=bull 是公牛;ox/oxen=an ox is a male used for pulling, not a cow that has calves=ox 是拉车的阉牛，不会生小牛|a young heifer · heifers at the market|*heifer* is HEF · er|*heifer* 读作 HEF · er
    `,
  },
});

const garden = vocabularyTopic({
  id: "c1-words-farm-and-garden-2",
  title: t("Farm and garden, 2", "农场与花园（二）"),
  summary: t(
    "Farm animals and garden plants: ewe, ox, ram and paw; seedling, bud and blooming; orchid, tulip and dandelion.",
    "家畜与园中植物：母羊、牛、公羊和爪子；幼苗、花蕾和盛开的；兰花、郁金香和蒲公英。",
  ),
  intro: t(
    "A **ewe** is a female sheep, an **ox** is a large male cow used for pulling carts, and a **ram** is a male sheep with curled horns. A **paw** is the foot of an animal such as a dog or a cat. A **seedling** is a very young plant grown from a seed, and a **bud** is a small part of a plant that opens into a flower or a leaf. A **blooming** plant is covered with flowers. An **orchid** is a beautiful, delicate flower, a **tulip** is a cup-shaped spring flower, and a **dandelion** is a yellow wild flower that turns into a white ball of seeds.",
    "**ewe**（母羊）是雌性的羊，**ox**（公牛）是用来拉车的大型雄牛，**ram**（公羊）是长着弯角的雄性绵羊。**paw**（爪子）是狗、猫等动物的脚。**seedling**（幼苗）是由种子长出的很小的植物，**bud**（花蕾）是会长成花或叶子的植物小部分。**blooming**（盛开的）植物开满了花。**orchid**（兰花）是美丽娇弱的花，**tulip**（郁金香）是杯状的春季花卉，**dandelion**（蒲公英）是会变成白色种子球的黄色野花。",
  ),
  prerequisites: ["c1-words-farm-and-garden-1"],
  words: [
    word(
      "ewe ewes",
      "a female sheep",
      "母羊",
      "The {ewe} licked her newborn lamb.|ram ox | In spring, the {ewes} have their lambs.|rams oxen | A {ewe} usually has one or two lambs at a time.|ram ox",
      "eve yew",
    ),
    word(
      "ox oxen",
      "a large male cow used for pulling carts or plows",
      "（阉）公牛",
      "Two {oxen} pulled the heavy cart along the road.|ewes lambs | The farmer plowed the field with an {ox}.|ewe lamb | He is as strong as an {ox}.|ewe lamb",
      "fox box",
    ),
    word(
      "ram rams rammed",
      "a male sheep; to hit something hard with force",
      "公羊；猛撞",
      "The {ram} had big curled horns.|ewe lamb | Two {rams} butted heads in the field.|ewes lambs | The truck {rammed} into the gate and broke it.|sipped whispered",
      "rim ran",
    ),
    word(
      "paw paws pawed",
      "the foot of an animal that has claws, such as a dog or cat; to touch or scratch with that foot",
      "爪子；用爪子扒",
      "The dog gave me its {paw} to shake.|hoof wing | The cat licked its {paws} clean.|hooves wings | The puppy {pawed} at the door to be let in.|sang slept",
      "claw pow",
    ),
    word(
      "seedling seedlings",
      "a young plant that has grown from a seed",
      "幼苗；秧苗",
      "We planted the tomato {seedlings} in the garden in May.|branches trunks | Water the {seedlings} gently, or they will break.|branches trunks | Each {seedling} had only two tiny leaves.|branch trunk",
      "seed sapling",
    ),
    word(
      "bud buds budding",
      "a small part of a plant that grows into a flower or leaf; beginning to develop",
      "芽；花蕾；崭露头角的",
      "The rose has a pink {bud} that will open tomorrow.|root thorn | In spring, green {buds} appear on the trees.|roots thorns | She is a {budding} artist who has just sold her first painting.|retired fading",
      "bug bed",
    ),
    word(
      "blooming",
      "having flowers that are open; full of health and happiness",
      "盛开的；健康的",
      "The {blooming} cherry trees turned the park pink.|bare leafless | Our garden is {blooming} with roses this summer.|wilting leafless | She looked {blooming} after her holiday in the sun.|exhausted gloomy",
      "booming blushing",
    ),
    word(
      "orchid orchids",
      "a plant with beautiful, unusual flowers, many of which grow in warm, wet places",
      "兰花",
      "The {orchid} on my desk has white and purple flowers.|cactus fern | Wild {orchids} grow on the trees in the rainforest.|cacti ferns | An {orchid} needs warm, damp air to flower.|cactus fern",
      "orchard orchestra",
    ),
    word(
      "tulip tulips",
      "a flower shaped like a cup, which grows from a bulb in spring",
      "郁金香",
      "The Netherlands is famous for its fields of {tulips}.|cacti mushrooms | We planted {tulip} bulbs in the autumn.|cactus mushroom | A red {tulip} opened in the spring sunshine.|cactus mushroom",
      "tutor lip",
    ),
    word(
      "dandelion dandelions",
      "a wild plant with a yellow flower that turns into a white ball of seeds",
      "蒲公英",
      "She blew on the {dandelion} and the seeds floated away.|daisy rose | {Dandelions} cover the lawn with yellow flowers in spring.|Roses Orchids | The fluffy white {dandelion} heads drifted in the wind.|daisy rose",
      "dandruff lion",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *ewe* is a female sheep, an *ox* pulls carts, a *ram* is a male sheep, a *paw* is an animal's foot, and a *seedling* is a young plant.",
        "*ewe* 是母羊，*ox* 拉车，*ram* 是公羊，*paw* 是动物的爪子，*seedling* 是幼苗。",
      ),
      meaning: t(
        "A *bud* opens into a flower, *blooming* is in flower, an *orchid* is a delicate flower, a *tulip* is a cup-shaped flower, and a *dandelion* turns into seeds.",
        "*bud* 会开成花，*blooming* 是盛开的，*orchid* 是娇弱的花，*tulip* 是杯状的花，*dandelion* 会变成种子球。",
      ),
      spell: t(
        "*Ewe* sounds like *you*; the plural of *ox* is *oxen*; *dandelion* hides the word *lion*.",
        "*ewe* 与 *you* 同音；*ox* 的复数是 *oxen*；*dandelion* 里藏着 *lion*。",
      ),
    },
    notes: `
      ewe|a newborn lamb;lambs in spring;one or two at a time|a ewe is a female sheep; a ram is a male sheep|ewe 是母羊；ram 是公羊|ram/rams=a ram is male and can't have lambs=ram 是公羊;ox/oxen=an ox is a male cow and doesn't have lambs=ox 是公牛|a ewe and her lamb · ewes in spring|*ewe* sounds like *you*|*ewe* 与 *you* 同音
      ox|a heavy cart;plowing a field;as strong as|an ox pulls carts; a fox is a wild animal|ox 是公牛；fox 是狐狸|ewes/ewe=a ewe is a female sheep, too small to pull a cart or a plow=ewe 是母羊;lambs/lamb=a lamb is a baby sheep and can't pull carts=lamb 是羊羔|as strong as an ox · a team of oxen|plural: *oxen*|复数：*oxen*
      ram|big curled horns;butting heads;a truck and a gate|a ram is a male sheep or hits hard; a rim is an edge|ram 是公羊或猛撞；rim 是边缘|ewe/ewes=females don't have big curled horns or butt heads like this=ewe 是母羊;lamb/lambs=lambs are babies and don't have big curled horns=lamb 是羊羔;sipped=a truck can't drink=sip 是小口喝;whispered=a truck that broke a gate didn't speak softly=whisper 是低语|ram into · a ram's horns|past: *rammed*, double m|过去式：*rammed*，双写 m
      paw|shaking hands with a dog;a cat licking;a puppy at the door|a paw is an animal's foot; a claw is the sharp nail on it|paw 是爪子；claw 是爪尖|hoof/hooves=a dog and a cat have paws, not hooves like a horse=hoof 是蹄;wing/wings=dogs and cats don't have wings=wing 是翅膀;sang=a puppy that wants to be let in scratches, it doesn't sing=sing 是唱歌;slept=a puppy asleep isn't asking to be let in=sleep 是睡觉|give a paw · paw at the door|*paw* has *aw*|*paw* 中是 *aw*
      seedling|tomatoes planted in May;gentle watering;two tiny leaves|a seedling is a young plant; a sapling is a young tree|seedling 是幼苗；sapling 是小树|branches/branch=you plant young plants, not branches, and branches have many leaves=branch 是树枝;trunks/trunk=a trunk is the thick stem of a tree, not a tiny plant=trunk 是树干|tomato seedlings · plant seedlings|*seed* + *-ling*|*seed* 加 *-ling*
      bud|a pink rose opening tomorrow;green on trees in spring;a new artist|a bud is a flower not yet open; a bug is an insect|bud 是花蕾；bug 是虫子|root/roots=roots are under the ground and don't open into flowers=root 是根;thorn/thorns=thorns are sharp points that never open=thorn 是刺;retired=an artist who has just sold her first painting is starting, not stopping=retired 是退休的;fading=her first sale shows she is growing, not fading=fading 是逐渐消失的|a rose bud · a budding artist|*budding* doubles the d|*budding* 双写 d
      blooming|cherry trees and a pink park;roses this summer;back from a holiday|blooming is in flower; booming is loud or growing fast|blooming 是盛开的；booming 是兴旺的|bare=bare trees have no flowers to turn a park pink=bare 是光秃秃的;leafless=leafless trees and gardens can't be full of roses=leafless 是无叶的;wilting=a garden full of roses isn't drooping and dying=wilt 是枯萎;exhausted=after a holiday in the sun she looks healthy, not very tired=exhausted 是筋疲力尽的;gloomy=a happy, healthy look isn't sad=gloomy 是忧郁的|blooming trees · looking blooming|*bloom* + *-ing*|*bloom* 加 *-ing*
      orchid|white and purple on a desk;rainforest trees;warm, damp air|an orchid is a flower; an orchard is a field of fruit trees|orchid 是兰花；orchard 是果园|cactus/cacti=a cactus likes dry air and doesn't grow on rainforest trees=cactus 是仙人掌;fern/ferns=a fern has leaves but no white and purple flowers=fern 是蕨类植物|an orchid flowers · wild orchids|*orchid* has *ch* sounding like k|*orchid* 中 *ch* 读 k
      tulip|fields in the Netherlands;bulbs in autumn;red in spring sun|a tulip grows from a bulb; a tutor teaches|tulip 是郁金香；tutor 是家庭教师|cacti/cactus=a cactus doesn't grow from a bulb, and the Netherlands isn't famous for cactus fields=cactus 是仙人掌;mushrooms/mushroom=mushrooms grow from spores, not bulbs, and they don't open in the sun=mushroom 是蘑菇|tulip bulbs · fields of tulips|*tulip* is TOO · lip|*tulip* 读作 TOO · lip
      dandelion|blowing the seeds;yellow on the lawn;fluffy white heads|a dandelion turns into seeds; a daisy is a small white flower|dandelion 是蒲公英；daisy 是雏菊|daisy=a daisy doesn't turn into seeds you can blow away=daisy 是雏菊;rose=a rose has petals, not a fluffy ball of seeds=rose 是玫瑰;Roses=roses don't grow wild over a lawn in spring=rose 是玫瑰;Orchids=orchids need warm, damp air and don't cover a lawn=orchid 是兰花|blow a dandelion · dandelion seeds|*dandelion* hides *lion*|*dandelion* 中藏着 *lion*
    `,
  },
});

/** topics are the word topics of the farm and the garden. */
export const topics: readonly TopicDef[] = [farm, garden].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [farm, garden].map((v) => v.batch);
