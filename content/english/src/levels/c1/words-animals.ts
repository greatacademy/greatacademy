// C1 words of animals: wild animals of land and water and small creatures, and the birds and insects of
// fields and towns (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const wild = vocabularyTopic({
  id: "c1-words-animals-1",
  title: t("Animals, 1", "动物（一）"),
  summary: t(
    "Wild animals and small creatures: rhinoceros, leopard, crocodile and zebra; otter, hedgehog and hibernation; snail, worm and crab.",
    "野生动物与小动物：犀牛、豹、鳄鱼和斑马；水獭、刺猬和冬眠；蜗牛、蠕虫和螃蟹。",
  ),
  intro: t(
    "A **rhinoceros** is a huge animal with one or two horns on its nose, a **leopard** is a big wild cat with dark spots, a **crocodile** is a large reptile with strong jaws that lives in rivers, and a **zebra** is an African wild horse with black and white stripes. An **otter** swims in rivers and eats fish, and a **hedgehog** is a small animal covered with spines. **Hibernation** is a long sleep through the winter. A **snail** carries a shell on its back, a **worm** is a long, thin creature that lives in soil, and a **crab** walks sideways on the beach.",
    "**rhinoceros**（犀牛）是鼻子上长着一两只角的庞大动物，**leopard**（豹）是带深色斑点的大型野猫，**crocodile**（鳄鱼）是生活在河里、颌部有力的大型爬行动物，**zebra**（斑马）是带黑白条纹的非洲野马。**otter**（水獭）在河里游泳、吃鱼，**hedgehog**（刺猬）是浑身长刺的小动物。**hibernation**（冬眠）是整个冬天的长眠。**snail**（蜗牛）背着壳，**worm**（蠕虫）是生活在土里的细长动物，**crab**（螃蟹）在沙滩上横着走。",
  ),
  prerequisites: ["c1-words-land-and-water-2"],
  words: [
    word(
      "rhinoceros rhinoceroses rhino rhinos",
      "a very large, heavy animal from Africa or Asia with thick skin and one or two horns on its nose",
      "犀牛",
      "The {rhinoceros} lowered its horn and charged at the jeep.|giraffe ostrich | Rangers protect the {rhinos} from people who hunt them for their horns.|giraffes ostriches | A {rhinoceros} has very thick, gray skin.|giraffe ostrich",
      "hippopotamus rhinestone",
    ),
    word(
      "leopard leopards",
      "a large wild cat with yellow fur and dark spots",
      "豹",
      "The {leopard} dragged its meal up into a tree.|hippo buffalo | A {leopard} can't change its spots.|hippo buffalo | {Leopards} hunt alone, mostly at night.|Hippos Buffaloes",
      "leper leotard",
    ),
    word(
      "crocodile crocodiles",
      "a large reptile with a long body, thick skin and strong jaws, which lives in rivers and lakes",
      "鳄鱼",
      "A {crocodile} lay still in the mud, waiting for a fish.|tortoise ostrich | The river is full of {crocodiles}, so nobody swims there.|tortoises ostriches | The {crocodile} snapped its huge jaws shut.|tortoise ostrich",
      "cockatoo crocus",
    ),
    word(
      "zebra zebras",
      "an African wild animal like a horse, with black and white stripes",
      "斑马",
      "A {zebra} has black and white stripes, and no two are the same.|camel donkey | Herds of {zebras} cross the river every year.|camels donkeys | The lion chased a young {zebra} across the plain.|camel donkey",
      "cobra zero",
    ),
    word(
      "otter otters",
      "a small animal with brown fur that swims well and eats fish",
      "水獭",
      "The {otter} floated on its back and cracked a shell on its chest.|mole hedgehog | Sea {otters} hold hands while they sleep so they don't drift apart.|moles hedgehogs | An {otter} dived into the river and came up with a fish.|mole hedgehog",
      "otherwise utter",
    ),
    word(
      "hedgehog hedgehogs",
      "a small animal with a body covered in sharp spines, which rolls into a ball when afraid",
      "刺猬",
      "The {hedgehog} rolled into a prickly ball when the dog came near.|otter frog | {Hedgehogs} come out at night to eat beetles and slugs.|Otters Frogs | A {hedgehog} is covered with sharp spines.|otter frog",
      "hedge groundhog",
    ),
    word(
      "hibernation",
      "a long sleep that some animals go into through the winter",
      "冬眠",
      "Bears eat a lot in autumn to get ready for {hibernation}.|migration celebration | The tortoise came out of {hibernation} in early spring.|migration celebration | During {hibernation}, a hedgehog's heart beats very slowly.|migration celebration",
      "hibernate habitation",
    ),
    word(
      "snail snails",
      "a small, slow creature with a soft body and a round shell on its back",
      "蜗牛",
      "The {snail} left a silver trail across the path.|beetle spider | {Snails} come out after rain and eat garden leaves.|Beetles Spiders | A {snail} hides inside its shell when it is in danger.|beetle spider",
      "slug nail",
    ),
    word(
      "worm worms",
      "a long, thin creature with no bones or legs that lives in soil",
      "蠕虫；蚯蚓",
      "The early bird catches the {worm}.|bee fly | {Worms} make the soil rich by eating dead leaves.|Bees Flies | A robin pulled a {worm} out of the wet ground.|bee fly",
      "warm word",
    ),
    word(
      "crab crabs",
      "a sea creature with a hard shell, eight legs and two large claws, which walks sideways",
      "螃蟹",
      "A small {crab} ran sideways across the sand.|squid jellyfish | The fishermen pulled up a cage full of {crabs}.|squid jellyfish | The {crab} pinched my toe with its claw.|squid jellyfish",
      "grab crib",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *rhinoceros* has a horn on its nose, a *leopard* has spots, a *crocodile* has strong jaws, a *zebra* has stripes, and an *otter* swims and eats fish.",
        "*rhinoceros* 鼻子上有角，*leopard* 身上有斑点，*crocodile* 颌部有力，*zebra* 身上有条纹，*otter* 游泳、吃鱼。",
      ),
      meaning: t(
        "A *hedgehog* has spines, *hibernation* is a winter sleep, a *snail* carries a shell, a *worm* lives in soil, and a *crab* walks sideways.",
        "*hedgehog* 浑身长刺，*hibernation* 是冬眠，*snail* 背着壳，*worm* 生活在土里，*crab* 横着走。",
      ),
      spell: t(
        "*Rhinoceros* has a silent h after the r and is often shortened to *rhino*; *leopard* has a silent o; *crocodile* has two c's and one d.",
        "*rhinoceros* 的 r 后有不发音的 h，常缩写为 *rhino*；*leopard* 中的 o 不发音；*crocodile* 有两个 c、一个 d。",
      ),
    },
    notes: `
      rhinoceros|a horn and a jeep;rangers and horns;thick, gray skin|a rhinoceros has horns on its nose; a hippopotamus lives in rivers and has no horn|rhinoceros 是犀牛；hippopotamus 是河马|giraffe/giraffes=a giraffe has no horn to charge with and isn't hunted for horns=giraffe 是长颈鹿;ostrich/ostriches=an ostrich is a bird with feathers, not horns or thick gray skin=ostrich 是鸵鸟|a charging rhinoceros · protect the rhinos|*rhino* is short for *rhinoceros*|*rhino* 是 *rhinoceros* 的简称
      leopard|a meal up a tree;spots it can't change;hunting alone at night|a leopard is a spotted wild cat; a leotard is a tight piece of dancing clothes|leopard 是豹；leotard 是紧身连衣裤|hippo/Hippos=a hippo can't climb a tree and has no spots=hippo 是河马;buffalo/Buffaloes=a buffalo eats grass, it doesn't hunt at night=buffalo 是水牛|a leopard's spots · leopards hunt|the o is silent: LEP · erd|o 不发音：LEP · erd
      crocodile|lying still in the mud;a river where nobody swims;huge jaws|a crocodile is a big river reptile; a cockatoo is a parrot|crocodile 是鳄鱼；cockatoo 是凤头鹦鹉|tortoise/tortoises=a tortoise lives on land and doesn't make a river dangerous for swimmers=tortoise 是陆龟;ostrich/ostriches=an ostrich is a bird and has no huge jaws=ostrich 是鸵鸟|crocodile jaws · full of crocodiles|*croc* + *o* + *dile*|*croc* 加 *o* 加 *dile*
      zebra|black and white stripes;herds crossing a river;a lion's chase|a zebra is a striped wild horse; a cobra is a snake|zebra 是斑马；cobra 是眼镜蛇|camel/camels=a camel has no stripes and lives in the desert=camel 是骆驼;donkey/donkeys=donkeys are farm animals, not striped herds crossing rivers=donkey 是驴|a herd of zebras · a young zebra|*zebra* ends in a|*zebra* 以 a 结尾
      otter|cracking a shell on its chest;holding hands asleep at sea;diving for a fish|an otter swims and eats fish; a mole digs under the ground|otter 是水獭；mole 是鼹鼠|mole/moles=a mole digs tunnels and doesn't float on the sea=mole 是鼹鼠;hedgehog/hedgehogs=a hedgehog can't dive into a river for fish=hedgehog 是刺猬|a sea otter · an otter dived|*otter* has two t's|*otter* 有两个 t
      hedgehog|a prickly ball;beetles and slugs at night;sharp spines|a hedgehog has spines; a hedge is a row of bushes|hedgehog 是刺猬；hedge 是树篱|otter/Otters=an otter has smooth fur, not spines=otter 是水獭;frog/Frogs=a frog has smooth skin and can't roll into a prickly ball=frog 是青蛙|a hedgehog rolled up · hedgehogs come out|*hedge* + *hog*|*hedge* 加 *hog*
      hibernation|bears in autumn;a tortoise in spring;a slow heartbeat|hibernation is a winter sleep; hibernate is the verb|hibernation 是冬眠；hibernate 是动词|migration=bears don't travel far away for the winter=migration 是迁徙;celebration=coming out in spring and a slow heartbeat are not a party=celebration 是庆祝|go into hibernation · come out of hibernation|*hibernate* gives *hibernation*|*hibernate* 派生 *hibernation*
      snail|a silver trail;garden leaves after rain;hiding in its shell|a snail carries a shell; a slug has no shell|snail 是蜗牛；slug 是鼻涕虫|beetle/Beetles=a beetle leaves no silver trail and has no shell to hide in=beetle 是甲虫;spider/Spiders=a spider spins a web and has no shell=spider 是蜘蛛|a snail's shell · a snail's pace|*snail* is not *nail*|*snail* 不是 *nail*
      worm|the early bird;rich soil;a robin and wet ground|a worm lives in soil; a word is a unit of language|worm 是蠕虫；word 是单词|bee/Bees=bees fly to flowers, they don't live in the ground eating dead leaves=bee 是蜜蜂;fly/Flies=a robin doesn't pull a fly out of the ground=fly 是苍蝇|catch the worm · an earthworm|*worm* sounds like *werm*|*worm* 读作 werm
      crab|running sideways;a cage pulled up;a pinched toe|a crab walks sideways; a crib is a baby's bed|crab 是螃蟹；crib 是婴儿床|squid=a squid swims with arms and has no claws to pinch=squid 是鱿鱼;jellyfish=a jellyfish can't run across sand or pinch with a claw=jellyfish 是水母|a crab's claw · walk like a crab|*crab* is not *grab*|*crab* 不是 *grab*
    `,
  },
});

const birds = vocabularyTopic({
  id: "c1-words-animals-2",
  title: t("Animals, 2", "动物（二）"),
  summary: t(
    "Birds and an insect: peacock, swan, sparrow and skylark; lark, hawk and goose; vulture, pigeon and wasp.",
    "鸟和一种昆虫：孔雀、天鹅、麻雀和云雀；百灵、鹰和鹅；秃鹫、鸽子和黄蜂。",
  ),
  intro: t(
    "A **peacock** spreads a huge, colorful tail, a **swan** is a large white bird with a long neck, and a **sparrow** is a small brown bird found in towns. A **skylark** sings as it flies high in the sky, and a **lark** is any of these singing birds; a lark is also something done just for fun. A **hawk** hunts small animals, and a **goose** is a large water bird that honks. A **vulture** eats dead animals, a **pigeon** is a gray bird seen in city squares, and a **wasp** is a striped flying insect that can sting.",
    "**peacock**（孔雀）展开巨大的彩色尾巴，**swan**（天鹅）是长脖子的大白鸟，**sparrow**（麻雀）是城镇里常见的棕色小鸟。**skylark**（云雀）边飞向高空边歌唱，**lark**（百灵）泛指这类鸣禽；lark 也指为了好玩而做的事。**hawk**（鹰）捕食小动物，**goose**（鹅）是会嘎嘎叫的大型水鸟。**vulture**（秃鹫）吃动物的尸体，**pigeon**（鸽子）是城市广场常见的灰色鸟，**wasp**（黄蜂）是会蜇人的带条纹飞虫。",
  ),
  prerequisites: ["c1-words-animals-1"],
  words: [
    word(
      "peacock peacocks",
      "a large male bird with a long, bright blue and green tail that it spreads out like a fan",
      "孔雀；雄孔雀",
      "The {peacock} spread its tail like a giant green fan.|crow pigeon | {Peacocks} walk around the palace gardens.|Crows Pigeons | The {peacock} screamed loudly from the garden wall.|crow pigeon",
      "peanut woodpecker",
    ),
    word(
      "swan swans",
      "a large white water bird with a long neck",
      "天鹅",
      "A white {swan} glided across the lake.|hawk vulture | {Swans} bend their long necks to feed under water.|Hawks Vultures | The ugly duckling grew up to be a beautiful {swan}.|hawk vulture",
      "swam swing",
    ),
    word(
      "sparrow sparrows",
      "a small, common brown or gray bird",
      "麻雀",
      "A {sparrow} hopped across the table to pick up crumbs.|swan peacock | {Sparrows} chirp in the bushes outside my window.|Swans Peacocks | The little {sparrow} built a nest under the roof.|swan peacock",
      "arrow spare",
    ),
    word(
      "skylark skylarks",
      "a small brown bird that sings as it flies high into the sky",
      "云雀",
      "A {skylark} sang high above the wheat field.|goose turkey | We could hear the {skylark} but could hardly see it in the sky.|goose turkey | {Skylarks} rise straight up from the grass, singing as they climb.|Geese Turkeys",
      "skyline sky-high",
    ),
    word(
      "lark larks",
      "a small brown singing bird; something done just for fun",
      "百灵鸟；玩乐",
      "We heard a {lark} singing at dawn.|vulture goose | He's an early riser who's up with the {lark}.|owl moon | They painted their faces just for a {lark}.|lecture lesson",
      "dark lurk",
    ),
    word(
      "hawk hawks",
      "a bird with sharp claws and good eyes that hunts small animals",
      "鹰；隼",
      "A {hawk} circled above the field, looking for mice.|swan duck | The {hawk} dived and caught a rabbit in its claws.|swan duck | She watched the children like a {hawk} at the pool.|swan duck",
      "hook hawker",
    ),
    word(
      "goose geese",
      "a large water bird with a long neck that makes a loud honking sound",
      "鹅",
      "A flock of {geese} flew south for the winter.|sparrows hawks | The farmer's {goose} hissed at us and flapped its wings.|sparrow hawk | {Geese} honk loudly as they fly in a V shape.|Sparrows Hawks",
      "loose moose",
    ),
    word(
      "vulture vultures",
      "a large bird with a bare head that eats dead animals",
      "秃鹫",
      "{Vultures} circled above the dead zebra.|Swans Sparrows | A {vulture} has a bare head and neck.|swan sparrow | The {vulture} waited on a branch while the lions ate.|swan sparrow",
      "culture venture",
    ),
    word(
      "pigeon pigeons",
      "a gray bird often seen in towns; in the past it carried messages",
      "鸽子",
      "{Pigeons} gathered around the old man feeding them bread.|Vultures Hawks | Long ago, {pigeons} carried messages over long distances.|vultures hawks | A {pigeon} landed on the statue in the square.|vulture hawk",
      "pidgin piglet",
    ),
    word(
      "wasp wasps",
      "a flying insect with black and yellow stripes that can sting",
      "黄蜂",
      "A {wasp} stung me on the arm at the picnic.|moth snail | {Wasps} built a paper nest under the roof.|Moths Snails | Keep your drink covered, or a {wasp} may crawl inside.|moth snail",
      "wisp gasp",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *peacock* has a fan tail, a *swan* is a white water bird, a *sparrow* is small and brown, a *skylark* sings high up, and a *lark* sings or is a bit of fun.",
        "*peacock* 有扇形尾巴，*swan* 是白色水鸟，*sparrow* 小而呈棕色，*skylark* 在高空歌唱，*lark* 是鸣禽，也指玩乐。",
      ),
      meaning: t(
        "A *hawk* hunts, a *goose* honks, a *vulture* eats dead animals, a *pigeon* lives in towns, and a *wasp* stings.",
        "*hawk* 捕猎，*goose* 嘎嘎叫，*vulture* 吃动物尸体，*pigeon* 生活在城镇，*wasp* 会蜇人。",
      ),
      spell: t(
        "The plural of *goose* is *geese*; *pigeon* has *-geon*, not *pidgin*; *vulture* ends in *-ture* like *culture*.",
        "*goose* 的复数是 *geese*；*pigeon* 以 *-geon* 结尾，不是 *pidgin*；*vulture* 像 *culture* 一样以 *-ture* 结尾。",
      ),
    },
    notes: `
      peacock|a giant green fan;palace gardens;a loud scream from a wall|a peacock spreads its tail; a woodpecker pecks wood|peacock 是孔雀；woodpecker 是啄木鸟|crow/Crows=a crow is black and has no fan tail=crow 是乌鸦;pigeon/Pigeons=a pigeon has a small gray tail, not a giant fan=pigeon 是鸽子|a proud peacock · a peacock's tail|*pea* + *cock*|*pea* 加 *cock*
      swan|gliding on a lake;long necks under water;the ugly duckling|a swan is a white water bird; swam is the past of swim|swan 是天鹅；swam 是 swim 的过去式|hawk/Hawks=a hawk hunts from the sky, it doesn't glide on a lake or feed under water=hawk 是鹰;vulture/Vultures=a vulture eats dead animals and isn't the beautiful bird in the story=vulture 是秃鹫|a white swan · swans glide|*swan* is not *swam*|*swan* 不是 *swam*
      sparrow|crumbs on a table;chirping in bushes;a nest under the roof|a sparrow is a small brown bird; an arrow is shot from a bow|sparrow 是麻雀；arrow 是箭|swan/Swans=a swan is too big to hop on a table or nest under a roof=swan 是天鹅;peacock/Peacocks=a peacock is large and doesn't chirp in bushes=peacock 是孔雀|a little sparrow · sparrows chirp|*sparrow* has double r|*sparrow* 有两个 r
      skylark|high above wheat;heard but hardly seen;rising from grass|a skylark sings high up; a skyline is the outline of buildings|skylark 是云雀；skyline 是天际线|goose/Geese=a goose honks and doesn't sing high above a field=goose 是鹅;turkey/Turkeys=a turkey can hardly fly and doesn't sing=turkey 是火鸡|a singing skylark · skylarks rise|*sky* + *lark*|*sky* 加 *lark*
      lark|singing at dawn;an early riser;painted faces for fun|a lark sings at dawn, or is something done for fun; to lurk is to wait hidden|lark 是百灵鸟或玩乐；lurk 是潜伏|vulture=a vulture doesn't sing at dawn=vulture 是秃鹫;goose=a goose honks rather than sings=goose 是鹅;owl=an owl is up at night, so an early riser isn't up with it=owl 是猫头鹰;moon=the moon is up at night, not with an early riser=moon 是月亮;lecture=painting your face isn't done for a talk at school=lecture 是讲座;lesson=painting faces just for fun isn't a lesson=lesson 是课|up with the lark · for a lark|*lark* is not *dark*|*lark* 不是 *dark*
      hawk|looking for mice;a rabbit in its claws;watching children at a pool|a hawk hunts; a hook catches fish|hawk 是鹰；hook 是钩子|swan/swans=a swan doesn't hunt mice or catch rabbits=swan 是天鹅;duck/ducks=a duck eats plants and small water creatures, not rabbits, and *watch like a duck* isn't said=duck 是鸭子|watch like a hawk · a hawk circled|*hawk* has *aw*|*hawk* 中是 *aw*
      goose|flying south;a hissing farm bird;a V shape|a goose honks; a moose is a large deer|goose 是鹅；moose 是驼鹿|sparrows/Sparrows/sparrow=sparrows don't honk or fly south in a V, and a sparrow can't frighten you by hissing=sparrow 是麻雀;hawks/Hawks/hawk=hawks hunt alone, not in V-shaped flocks, and farmers don't keep them=hawk 是鹰|a flock of geese · a goose honks|plural: *geese*|复数：*geese*
      vulture|a dead zebra;a bare head and neck;waiting while lions eat|a vulture eats dead animals; culture is a way of life|vulture 是秃鹫；culture 是文化|Swans/swan=swans eat water plants, not a dead zebra, and they have feathered heads=swan 是天鹅;Sparrows/sparrow=a sparrow is too small to wait for what lions leave=sparrow 是麻雀|vultures circled · a vulture waited|*vulture* ends in *-ture*|*vulture* 以 *-ture* 结尾
      pigeon|bread from an old man;messages long ago;a statue in a square|a pigeon lives in towns; pidgin is a simple mixed language|pigeon 是鸽子；pidgin 是混杂语言|Vultures/vultures/vulture=vultures don't take bread from people in a square or carry messages=vulture 是秃鹫;Hawks/hawks/hawk=hawks hunt, they don't gather around for bread or carry letters=hawk 是鹰|feed the pigeons · a carrier pigeon|*pigeon* ends in *-geon*|*pigeon* 以 *-geon* 结尾
      wasp|a sting at a picnic;a paper nest;a covered drink|a wasp stings; a wisp is a thin piece of hair or smoke|wasp 是黄蜂；wisp 是一缕|moth/Moths=a moth doesn't sting or build paper nests=moth 是飞蛾;snail/Snails=a snail can't sting or fly up to a roof=snail 是蜗牛|a wasp sting · a wasps' nest|*wasp* is not *wisp*|*wasp* 不是 *wisp*
    `,
  },
});

/** topics are the word topics of animals. */
export const topics: readonly TopicDef[] = [wild, birds].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [wild, birds].map((v) => v.batch);
