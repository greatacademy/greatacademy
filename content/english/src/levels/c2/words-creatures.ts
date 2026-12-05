// C2 words of creatures: the science of animals, how they move, sense and grow, and the words of birds and beasts of
// the countryside, fields and harvest (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const animalScience = vocabularyTopic({
  id: "c2-words-creatures-1",
  title: t("Creatures, 1", "生物（一）"),
  summary: t(
    "The science of animals: zoology, avian, a ruminant, echolocation, locomotion, plumage, a chrysalis, venomous, vermin and a maggot.",
    "动物科学：动物学、鸟类的、反刍动物、回声定位、运动、羽毛、蛹、有毒的、害虫和蛆。",
  ),
  intro: t(
    "**Zoology** is the scientific study of animals. **Avian** means to do with birds, and a **ruminant**, such as a cow, chews food it has already swallowed. Bats and dolphins find their way by **echolocation**, sending out sounds and listening for the echoes. **Locomotion** is the power of moving from place to place, by walking, swimming or flying. A bird's **plumage** is all its feathers. A caterpillar turns into a butterfly inside a **chrysalis**. A **venomous** snake can inject poison with its bite. **Vermin** are small animals, such as rats, that do harm, and a **maggot** is the young, worm-like form of a fly.",
    "**zoology**（动物学）是研究动物的科学。**avian**（鸟类的）指与鸟有关的；**ruminant**（反刍动物），比如牛，会把吞下的食物再嚼一遍。蝙蝠和海豚靠 **echolocation**（回声定位）辨别方向，发出声音并听回声。**locomotion**（运动、移动）是靠走、游或飞从一处移到另一处的能力。鸟的 **plumage**（羽毛）是它全身的羽毛。毛毛虫在 **chrysalis**（蛹）里变成蝴蝶。**venomous**（有毒的）蛇咬人时能注入毒液。**vermin**（害虫、害兽）是老鼠等有害的小动物；**maggot**（蛆）是苍蝇的幼虫，像小虫子。",
  ),
  prerequisites: ["c1-words-living-things-2"],
  words: [
    word(
      "zoology zoologist zoologists",
      "the scientific study of animals",
      "动物学",
      "She studied {zoology} because she loved animals.|locomotion plumage | A {zoologist} spent years watching gorillas in the forest.|chrysalis ruminant | The university has a museum of {zoology} full of skeletons.|plumage locomotion",
      "locomotion plumage",
    ),
    word(
      "avian",
      "to do with birds",
      "鸟类的",
      "Scientists are tracking a new {avian} flu that spreads among chickens.|venomous ruminant | The museum's {avian} hall has hundreds of stuffed birds.|venomous ruminant | Feathers are a purely {avian} feature, found in no other living animals.|venomous ruminant",
      "venomous ruminant",
    ),
    word(
      "ruminant ruminants",
      "an animal, such as a cow or sheep, that brings back food from its stomach to chew again",
      "反刍动物",
      "Cows, goats and deer are all {ruminants}.|maggots chrysalises | A {ruminant} has a stomach with four parts.|maggot chrysalis | Like every {ruminant}, the sheep chewed its food twice.|maggot vermin",
      "maggot chrysalis",
    ),
    word(
      "echolocation echolocate echolocates echolocating",
      "finding things by sending out sounds and listening to the echoes that come back",
      "回声定位",
      "Bats hunt insects in the dark using {echolocation}.|plumage zoology | Dolphins {echolocate} to find fish in muddy water.|ruminate perch | Some blind people learn a kind of {echolocation} by clicking their tongues.|plumage zoology",
      "plumage zoology",
    ),
    word(
      "locomotion",
      "the ability to move from one place to another",
      "运动；移动能力",
      "Snakes have no legs, but their {locomotion} is fast and smooth.|plumage zoology | Wheels changed human {locomotion} forever.|plumage zoology | Fins are a fish's tools of {locomotion}.|plumage chrysalis",
      "plumage zoology",
    ),
    word(
      "plumage",
      "all the feathers that cover a bird",
      "（鸟的）全身羽毛",
      "The peacock shows off its bright {plumage}.|locomotion echolocation | In winter, the bird's {plumage} turns white like the snow.|locomotion zoology | Male birds often have more colorful {plumage} than females.|locomotion zoology",
      "locomotion zoology",
    ),
    word(
      "chrysalis chrysalises",
      "the hard case a caterpillar makes around itself while it turns into a butterfly",
      "蛹",
      "After two weeks, a butterfly came out of the {chrysalis}.|ruminant maggot | The caterpillar hung upside down and formed a green {chrysalis}.|ruminant vermin | A {chrysalis} hangs very still, but great changes happen inside.|Ruminant Vermin",
      "ruminant maggot",
    ),
    word(
      "venomous",
      "able to inject poison by biting or stinging",
      "有毒的（能分泌毒液的）",
      "Some spiders are {venomous}, so never pick one up.|avian ruminant | The cobra is one of the most {venomous} snakes in Asia.|avian ruminant | Doctors keep medicine for bites from {venomous} animals.|avian ruminant",
      "avian ruminant",
    ),
    word(
      "vermin",
      "small animals or insects, such as rats or fleas, that are harmful and hard to control",
      "害虫；害兽",
      "The farmer set traps to keep {vermin} out of the grain store.|plumage zoology | Rats and mice are treated as {vermin} in the city.|plumage zoology | The old ship was full of {vermin}, from rats to fleas.|plumage zoology",
      "plumage zoology",
    ),
    word(
      "maggot maggots",
      "the small, soft, worm-like young of a fly",
      "蛆",
      "{Maggots} crawled in the rotten apples.|Ruminants Chrysalises | Fishermen use {maggots} as bait.|ruminants chrysalises | A fly lays eggs, which hatch into {maggots}.|ruminants zoologists",
      "ruminant chrysalis",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *zoologist* studies animals; bats find food by *echolocation*; a peacock shows off its *plumage*; a butterfly comes out of a *chrysalis*; *maggots* crawl in rotten fruit.",
        "*zoologist* 研究动物；蝙蝠靠 *echolocation* 觅食；孔雀炫耀 *plumage*；蝴蝶破 *chrysalis* 而出；*maggots* 在烂水果里爬。",
      ),
      meaning: t(
        "*Avian* means of birds; a *ruminant* chews its food twice; *locomotion* is moving from place to place; *venomous* bites or stings with poison; *vermin* are harmful pests.",
        "*avian* 是鸟类的；*ruminant* 是反刍动物；*locomotion* 是移动；*venomous* 是有毒液的；*vermin* 是害虫害兽。",
      ),
      spell: t(
        "*Zoology* has double o; *chrysalis* begins *chrys-*; *vermin* takes no s; *venomous* is not *poisonous*: venom is injected, poison is eaten or touched.",
        "*zoology* 两个 o；*chrysalis* 以 *chrys-* 开头；*vermin* 不加 s；*venomous* 不同于 *poisonous*：毒液靠注入，毒物靠吃或碰。",
      ),
    },
    notes: `
      zoology|a love of animals;gorillas in the forest;a museum of skeletons|zoology studies animals; botany studies plants|zoology 是动物学；botany 是植物学|locomotion=locomotion is moving, not a subject you study=locomotion 是运动;plumage=plumage is feathers, not a subject=plumage 是羽毛;chrysalis=a chrysalis is a case, not a scientist=chrysalis 是蛹;ruminant=a ruminant is an animal, not a scientist=ruminant 是反刍动物|study zoology · a zoologist|*zoo-* + *-logy*|*zoo-* 加 *-logy*
      avian|flu among chickens;a hall of stuffed birds;feathers|avian is of birds; aquatic is of water|avian 是鸟类的；aquatic 是水生的|venomous=venomous means able to inject poison, not of birds=venomous 是有毒的;ruminant=a ruminant is a cow-like animal, not of birds=ruminant 是反刍动物|avian flu · avian species|*avi-* means bird, as in *aviation*|*avi-* 表示鸟
      ruminant|cows, goats and deer;four parts of a stomach;a sheep chewing twice|a ruminant chews its food again; a carnivore eats meat|ruminant 是反刍动物；carnivore 是食肉动物|maggots/maggot=a maggot is a fly's young, not a cow=maggot 是蛆;chrysalises/chrysalis=a chrysalis is a case, it has no stomach=chrysalis 是蛹;vermin=vermin are pests, not cows and sheep=vermin 是害虫|a ruminant animal · ruminants such as cows|*rumin-* as in *ruminate*|与 *ruminate* 同源
      echolocation|bats in the dark;dolphins in muddy water;blind people clicking|echolocation uses echoes; sonar is a machine that does the same|echolocation 是回声定位；sonar 是声呐|plumage=plumage is feathers, it cannot find insects=plumage 是羽毛;zoology=zoology is a science, not a sense=zoology 是动物学;ruminate=to ruminate is to chew again or think, not to find by echoes=ruminate 是反刍;perch=to perch is to sit on a branch, not to find fish=perch 是栖息|use echolocation · bats echolocate|*echo* + *location*|*echo* 加 *location*
      locomotion|snakes with no legs;wheels;a fish's fins|locomotion is moving from place to place; motion is any movement|locomotion 是移动；motion 是运动|plumage=plumage is feathers, not a way of moving=plumage 是羽毛;zoology=zoology is a science, not moving=zoology 是动物学;chrysalis=a chrysalis hangs still, it is not moving=chrysalis 是蛹|a means of locomotion · animal locomotion|*loco-* + *motion*|*loco-* 加 *motion*
      plumage|a peacock;white in winter;male birds|plumage is all of a bird's feathers; a plume is one large feather|plumage 是全身羽毛；plume 是一根大羽毛|locomotion=locomotion is moving, not feathers=locomotion 是运动;echolocation=echolocation is finding by sound, not feathers=echolocation 是回声定位;zoology=zoology is a science, not feathers=zoology 是动物学|bright plumage · winter plumage|*plum-* + *-age*|*plum-* 加 *-age*
      chrysalis|a butterfly after two weeks;a green case hanging;great changes inside|a chrysalis is a butterfly's case; a cocoon is the silk case of a moth|chrysalis 是蝶蛹；cocoon 是茧|ruminant/Ruminant=a ruminant is a cow-like animal, not a case=ruminant 是反刍动物;maggot=a maggot is a fly's young, not a butterfly's case=maggot 是蛆;vermin/Vermin=vermin are pests, not a case=vermin 是害虫|out of the chrysalis · form a chrysalis|*chrys-* said *kris-*|*chrys-* 读作 *kris-*
      venomous|spiders;a cobra;medicine for bites|venomous injects poison; poisonous harms when eaten or touched|venomous 是有毒液的；poisonous 是有毒的|avian=avian means of birds, not poisonous=avian 是鸟类的;ruminant=a ruminant is an animal that chews twice, not poisonous=ruminant 是反刍动物|a venomous snake · venomous spiders|*venom* + *-ous*|*venom* 加 *-ous*
      vermin|traps in a grain store;rats and mice in a city;an old ship|vermin are harmful pests; pets are kept for company|vermin 是害虫害兽；pet 是宠物|plumage=plumage is feathers, not pests=plumage 是羽毛;zoology=zoology is a science, not pests=zoology 是动物学|keep out vermin · treated as vermin|no s: *vermin*|不加 s
      maggot|rotten apples;fishing bait;a fly's eggs|a maggot is a fly's young; a worm lives in soil|maggot 是蛆；worm 是蠕虫|ruminants/Ruminants=a ruminant is a large animal like a cow, not bait=ruminant 是反刍动物;chrysalises/Chrysalises=a chrysalis hangs still, it does not crawl=chrysalis 是蛹;zoologists=a zoologist is a scientist, not a fly's young=zoologist 是动物学家|maggots in fruit · use maggots as bait|double g: *mag-got*|两个 g
    `,
  },
});

const fieldAndHarvest = vocabularyTopic({
  id: "c2-words-creatures-2",
  title: t("Creatures, 2", "生物（二）"),
  summary: t(
    "Countryside and harvest: a magpie, a buzzard, a mole, perch, a thicket, cull, blight, a sheaf, reap and a whirlwind.",
    "田野与收获：喜鹊、鵟、鼹鼠、栖息、灌木丛、扑杀、枯萎病、一捆、收割和旋风。",
  ),
  intro: t(
    "A **magpie** is a black and white bird said to collect shiny things, and a **buzzard** is a large bird of prey that circles over fields. A **mole** is a small furry animal that digs tunnels underground. Birds **perch** on branches and wires. A **thicket** is a group of bushes growing close together. To **cull** animals is to kill some of them to keep the number down. **Blight** is a disease that makes plants wither, or anything that spoils. A **sheaf** is a bundle of grain stalks tied together, and to **reap** is to cut and gather a crop. A **whirlwind** is a spinning column of air, or a rush of activity.",
    "**magpie**（喜鹊）是黑白相间的鸟，据说喜欢收集亮闪闪的东西；**buzzard**（鵟）是在田野上空盘旋的大型猛禽。**mole**（鼹鼠）是在地下挖隧道的毛茸茸的小动物。鸟儿 **perch**（栖息）在树枝和电线上。**thicket**（灌木丛）是密集生长的一片灌木。**cull**（扑杀、精简）动物是杀掉一部分以控制数量。**blight**（枯萎病、祸害）是使植物枯萎的病害，或任何破坏性的东西。**sheaf**（一捆）是捆在一起的谷物秸秆；**reap**（收割）是割下并收集庄稼。**whirlwind**（旋风）是旋转的气柱，也指一连串的忙碌。",
  ),
  prerequisites: ["c2-words-creatures-1", "c1-words-animals-2"],
  words: [
    word(
      "magpie magpies",
      "a black and white bird with a long tail, said to steal shiny things",
      "喜鹊",
      "A {magpie} took the ring from the windowsill and flew off.|mole thicket | In China, a {magpie} singing near the house is a sign of good news.|mole sheaf | He collects old coins like a {magpie}.|mole thicket",
      "mole buzzard",
    ),
    word(
      "buzzard buzzards",
      "a large bird of prey that circles slowly in the sky looking for small animals",
      "鵟；秃鹰",
      "A {buzzard} circled high above the field, looking for mice.|mole thicket | The {buzzard} spread its wide brown wings and glided away.|mole sheaf | We watched two {buzzards} riding the warm air over the hills.|moles thickets",
      "mole thicket",
    ),
    word(
      "mole moles",
      "a small animal with dark fur and tiny eyes that digs tunnels underground",
      "鼹鼠",
      "A {mole} dug little hills of earth all over the lawn.|magpie buzzard | {Moles} can hardly see, but they have a strong sense of smell.|Magpies Buzzards | The {mole} disappeared back into its tunnel.|magpie buzzard",
      "magpie buzzard",
    ),
    word(
      "perch perches perched perching",
      "to sit on something narrow or high, such as a branch; a branch or bar where a bird rests",
      "栖息；栖木",
      "A robin {perched} on the fence and sang.|reaped culled | The parrot sat on its {perch} and watched us.|sheaf thicket | The village is {perched} on top of a cliff.|reaped culled",
      "reap cull",
    ),
    word(
      "thicket thickets",
      "a group of bushes or small trees growing very close together",
      "灌木丛",
      "The rabbit ran into a {thicket} where the fox couldn't follow.|sheaf whirlwind | We pushed through a {thicket} of thorns.|sheaf whirlwind | Birds build nests deep in the {thicket}.|sheaf blight",
      "sheaf whirlwind",
    ),
    word(
      "cull culls culled culling",
      "to kill some of a group of animals to reduce their number; to choose and take from a large amount",
      "扑杀；精选",
      "The park {culls} some deer each year so the rest have enough food.|perches reaps | The chickens were {culled} to stop the disease from spreading.|perched reaped | She {culled} the best photos from thousands for the album.|perched reaped",
      "perch reap",
    ),
    word(
      "blight blights blighted",
      "a disease that makes plants dry up and die; something that spoils things",
      "枯萎病；祸害",
      "Potato {blight} caused a terrible famine in Ireland.|sheaf thicket | Litter is a {blight} on our beautiful beaches.|sheaf whirlwind | The trees were {blighted} by a fungus.|perched reaped",
      "sheaf thicket",
    ),
    word(
      "sheaf sheaves",
      "a bundle of grain stalks tied together after harvest; a bundle of papers",
      "（谷物的）一捆；一沓",
      "The farmers stood the {sheaves} of wheat in rows to dry.|thickets blights | He carried a {sheaf} of papers into the meeting.|thicket blight | A single {sheaf} of barley was placed on the table for the harvest festival.|thicket whirlwind",
      "thicket blight",
    ),
    word(
      "reap reaps reaped reaping",
      "to cut and gather a crop; to get something as a result of what you have done",
      "收割；获得",
      "In autumn, the farmers {reap} the wheat.|cull perch | She studied hard and {reaped} the rewards in her exams.|culled perched | You {reap} what you sow.|cull perch",
      "cull perch",
    ),
    word(
      "whirlwind whirlwinds",
      "a column of air spinning very fast; a time of very busy, fast activity",
      "旋风；一阵忙乱",
      "A {whirlwind} picked up the dry leaves and spun them into the air.|thicket sheaf | The week before the wedding was a {whirlwind} of plans.|thicket blight | The new teacher swept in like a {whirlwind}.|thicket sheaf",
      "thicket sheaf",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A bird *perches* on a fence; a rabbit runs into a *thicket*; farmers *reap* the wheat and stand the *sheaves* to dry; a *whirlwind* spins the leaves; you *reap* what you sow.",
        "鸟 *perch* 在篱笆上；兔子跑进 *thicket*；农民 *reap* 小麦，把 *sheaves* 立起晾干；*whirlwind* 卷起落叶；种瓜得瓜（*reap* what you sow）。",
      ),
      meaning: t(
        "A *magpie* is black and white; a *buzzard* is a bird of prey; a *mole* digs underground; to *cull* is to kill some to reduce numbers; *blight* withers plants or spoils things.",
        "*magpie* 黑白相间；*buzzard* 是猛禽；*mole* 在地下挖洞；*cull* 是扑杀部分以减少数量；*blight* 使植物枯萎或破坏事物。",
      ),
      spell: t(
        "*Sheaf* becomes *sheaves*; *buzzard* has double z; *thicket* ends *-et*; *whirlwind* is one word.",
        "*sheaf* 复数是 *sheaves*；*buzzard* 两个 z；*thicket* 以 *-et* 结尾；*whirlwind* 是一个词。",
      ),
    },
    notes: `
      magpie|a ring from a windowsill;good news in China;old coins|a magpie is black and white; a crow is all black|magpie 是喜鹊；crow 是乌鸦|mole=a mole lives underground, it cannot fly off=mole 是鼹鼠;thicket=a thicket is bushes, not a bird=thicket 是灌木丛;sheaf=a sheaf is a bundle of grain, it cannot sing=sheaf 是一捆;buzzard=a buzzard hunts mice, it is not said to collect=buzzard 是鵟|a magpie's nest · like a magpie|*mag* + *pie*, one word|*mag* 加 *pie*，写成一个词
      buzzard|mice in a field;wide brown wings;warm air over hills|a buzzard is a large hawk; a vulture eats dead animals|buzzard 是鵟；vulture 是秃鹫|mole/moles=a mole lives underground, it cannot circle in the sky=mole 是鼹鼠;thicket/thickets=a thicket is bushes, it cannot fly=thicket 是灌木丛;sheaf=a sheaf is grain, it has no wings=sheaf 是一捆|a buzzard circling · buzzards overhead|double z: *buz-zard*|两个 z
      mole|little hills on a lawn;a strong sense of smell;back into a tunnel|a mole digs tunnels; a mouse lives above ground|mole 是鼹鼠；mouse 是老鼠|magpie/Magpies=a magpie is a bird, it does not dig=magpie 是喜鹊;buzzard/Buzzards=a buzzard is a bird with sharp eyes, not one that can hardly see=buzzard 是鵟|a mole hill · as blind as a mole|*mole* ends with e|以 e 结尾
      perch|a robin on a fence;a parrot;a village on a cliff|to perch is to sit high or on a narrow edge; to land is to come down|perch 是栖息；land 是降落|reaped/reap=to reap is to gather a crop, not to sit=reap 是收割;culled/cull=to cull is to kill some, not to sit=cull 是扑杀;sheaf=a sheaf is a bundle of grain, not a bar to sit on=sheaf 是一捆;thicket=a thicket is bushes, a parrot in a cage sits on a bar=thicket 是灌木丛|perched on · a bird's perch|*perch* ends *-rch*|以 *-rch* 结尾
      thicket|a rabbit escaping a fox;thorns;nests deep inside|a thicket is thick bushes; a forest is many tall trees|thicket 是灌木丛；forest 是森林|sheaf=a sheaf is a bundle of grain, not bushes=sheaf 是一捆;whirlwind=a whirlwind is spinning air, you cannot hide in it=whirlwind 是旋风;blight=blight is a disease, not a place=blight 是枯萎病|a thicket of thorns · deep in the thicket|*thick* + *-et*|*thick* 加 *-et*
      cull|deer in a park;chickens and disease;the best photos|to cull is to remove some from a group; to hunt is to chase and kill|cull 是扑杀、精选；hunt 是猎杀|perches/perched=to perch is to sit high, not to kill=perch 是栖息;reaps/reaped=to reap is to cut a crop, not to kill animals=reap 是收割|cull deer · a cull of|double l: *cull*|两个 l
      blight|potatoes in Ireland;litter on beaches;a fungus on trees|blight is a plant disease or a spoiling thing; a pest is a harmful animal|blight 是枯萎病、祸害；pest 是害虫|sheaf=a sheaf is a bundle of grain, not a disease=sheaf 是一捆;thicket=a thicket is bushes, not a disease=thicket 是灌木丛;whirlwind=a whirlwind is spinning air, not a lasting spoil=whirlwind 是旋风;perched=to perch is to sit, not to be harmed=perch 是栖息;reaped=to reap is to cut a crop, not to be diseased=reap 是收割|potato blight · a blight on|silent gh: *blight*|gh 不发音
      sheaf|wheat drying in rows;papers for a meeting;a harvest festival|a sheaf is a tied bundle; a stack is a pile|sheaf 是一捆；stack 是一堆|thickets/thicket=a thicket is bushes, not tied grain=thicket 是灌木丛;blights/blight=blight is a disease, not a bundle=blight 是枯萎病;whirlwind=a whirlwind is spinning air, not a bundle=whirlwind 是旋风|a sheaf of wheat · a sheaf of papers|plural *sheaves*|复数 *sheaves*
      reap|wheat in autumn;rewards in exams;what you sow|to reap is to gather a crop or a result; to sow is to plant seeds|reap 是收割；sow 是播种|cull/culled=to cull is to kill some animals, not to gather crops=cull 是扑杀;perch/perched=to perch is to sit high, not to gather=perch 是栖息|reap the rewards · reap what you sow|*reap* rhymes with *keep*|与 *keep* 押韵
      whirlwind|dry leaves spinning;a week before a wedding;a new teacher|a whirlwind spins fast; a breeze is gentle wind|whirlwind 是旋风；breeze 是微风|thicket=a thicket is bushes, it cannot spin leaves=thicket 是灌木丛;sheaf=a sheaf is a bundle of grain, not a rush of activity=sheaf 是一捆;blight=blight is a disease, not a busy time=blight 是枯萎病|a whirlwind of activity · a whirlwind romance|*whirl* + *wind*, one word|*whirl* 加 *wind*，写成一个词
    `,
  },
});

/** topics are the word topics of creatures. */
export const topics: readonly TopicDef[] = [animalScience, fieldAndHarvest].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [animalScience, fieldAndHarvest].map((v) => v.batch);
