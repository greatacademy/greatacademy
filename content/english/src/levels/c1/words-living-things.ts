// C1 words of living things: small and young life and how it is studied, and how animals feed and
// live (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const small = vocabularyTopic({
  id: "c1-words-living-things-1",
  title: t("Living things, 1", "生物（一）"),
  summary: t(
    "Small and young life: microscopic, microscopy and biotechnology; a larva, a pupa, a cocoon, a spore, algae, a hatchling and spawn.",
    "微小和幼小的生命：微观的、显微技术和生物技术；幼虫、蛹、茧、孢子、藻类、刚孵出的幼崽和产卵。",
  ),
  intro: t(
    "Some life is **microscopic**, too small to see without a microscope; **microscopy** is the study of things that small, and **biotechnology** uses living cells to make useful things. A butterfly begins as a **larva**, a caterpillar, then rests as a **pupa** inside a **cocoon** before it flies. A fungus spreads by tiny **spores**, and **algae** turn ponds green. Fish **spawn**, laying their eggs in water, and a baby turtle just out of its egg is a **hatchling**.",
    "有些生命是 **microscopic**（微观的），不用显微镜就看不见；**microscopy**（显微技术）研究如此微小的东西，**biotechnology**（生物技术）利用活细胞制造有用的东西。蝴蝶起初是 **larva**（幼虫），即毛毛虫，然后在 **cocoon**（茧）里化为 **pupa**（蛹），最后飞出。真菌靠微小的 **spore**（孢子）传播，**algae**（藻类）让池塘变绿。鱼在水里 **spawn**（产卵），刚破壳而出的小海龟是 **hatchling**（刚孵出的幼崽）。",
  ),
  prerequisites: ["c1-words-mind-and-brain-2", "b2-words-ecosystems"],
  words: [
    word(
      "microscopic",
      "so small that it can only be seen with a microscope; very small",
      "微观的；极小的",
      "A drop of pond water is full of {microscopic} life.|enormous visible | Germs are {microscopic}, so you can't see them on your hands.|enormous visible | The print on the label was almost {microscopic}.|enormous visible",
      "tiny microscope",
    ),
    word(
      "microscopy",
      "the use of microscopes to study very small things",
      "显微技术；显微镜检查",
      "{Microscopy} lets scientists see the inside of a cell.|Algae Spawn | Modern {microscopy} can show a single molecule.|algae spawn | She learned {microscopy} in the biology lab.|algae spawn",
      "microscope biology",
    ),
    word(
      "biotechnology",
      "using living cells or tiny organisms to make medicines, food and other useful things",
      "生物技术",
      "{Biotechnology} uses living cells to make medicines.|Algae Spawn | Insulin made by {biotechnology} has helped millions of people.|algae spawn | The city has a growing {biotechnology} industry.|algae spawn",
      "technology biology",
    ),
    word(
      "larva larvae",
      "the young form of an insect, like a worm, after it hatches from its egg",
      "幼虫",
      "A caterpillar is the {larva} of a butterfly.|spore cocoon | The {larvae} of mosquitoes live in still water.|spores algae | The beetle {larva} feeds on rotting wood.|spore hatchling",
      "pupa worm",
    ),
    word(
      "pupa pupae",
      "the stage of an insect's life when it rests inside a case and changes into an adult",
      "蛹",
      "Inside the cocoon, the {pupa} slowly turns into a moth.|spore hatchling | The {pupa} doesn't eat or move.|spore hatchling | After two weeks as a {pupa}, the butterfly came out.|spore hatchling",
      "larva cocoon",
    ),
    word(
      "cocoon cocoons",
      "a silky case that some insects spin around themselves before changing into adults",
      "茧",
      "The caterpillar spun a silk {cocoon} around itself.|spore hatchling | Silk is made from the {cocoons} of silkworms.|spores hatchlings | He stayed in his warm {cocoon} of blankets all morning.|spore hatchling",
      "pupa nest",
    ),
    word(
      "spore spores",
      "a tiny cell, like a seed, from which a fungus or fern can grow",
      "孢子",
      "Mushrooms spread by releasing millions of tiny {spores}.|cocoons hatchlings | A fern has {spores} under its leaves instead of seeds.|cocoons hatchlings | Mold grows when {spores} land on damp bread.|cocoons hatchlings",
      "seed pollen",
    ),
    word(
      "algae",
      "very simple plants without roots or leaves that grow in water",
      "藻类",
      "Green {algae} covered the surface of the pond.|larvae pupae | Seaweed is a kind of {algae}.|larva pupa | Fish feed on the {algae} that grow on rocks.|larvae pupae",
      "seaweed moss",
    ),
    word(
      "hatchling hatchlings",
      "a young animal that has just come out of its egg",
      "刚孵出的幼崽",
      "Each sea turtle {hatchling} races to the water at night.|pupa cocoon | The {hatchlings} stayed in the nest while their parents brought food.|cocoons pupae | A crocodile {hatchling} is only about twenty centimeters long.|cocoon spore",
      "chick egg",
    ),
    word(
      "spawn spawns spawned spawning",
      "to lay eggs in water, as fish and frogs do; the eggs of fish or frogs; to cause something to appear",
      "产卵；卵；引发",
      "Salmon swim up the river to {spawn}.|hatch pupate | We found frog {spawn} in the pond.|cocoon algae | The film's success {spawned} a whole series of games.|hatched larva",
      "hatch breed",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Microscopic* things need a microscope; *microscopy* is studying them; *biotechnology* puts living cells to work.",
        "*microscopic* 的东西要用显微镜看；*microscopy* 是研究它们的技术；*biotechnology* 利用活细胞。",
      ),
      meaning: t(
        "An insect goes from *larva* to *pupa*, often in a *cocoon*; fungi spread by *spores*; *algae* grow in water; a *hatchling* has just left its egg; fish *spawn*.",
        "昆虫从 *larva* 变成 *pupa*，常在 *cocoon* 中；真菌靠 *spores* 传播；*algae* 长在水中；*hatchling* 刚出壳；鱼会 *spawn*。",
      ),
      spell: t(
        "*Larva* becomes *larvae* and *pupa* becomes *pupae*; *algae* is plural and takes *are*.",
        "*larva* 复数 *larvae*，*pupa* 复数 *pupae*；*algae* 是复数，用 *are*。",
      ),
    },
    notes: `
      microscopic|pond water;germs on hands;tiny print|microscopic means too small to see without a microscope; tiny means very small|microscopic 是微观的；tiny 是很小的|enormous=life in a drop of water can't be enormous, germs aren't, and the print was hard to read=enormous 是巨大的;visible=germs aren't visible, so you can't see them=visible 是可见的|microscopic life · almost microscopic|*micro-* means small, *-scopic* means seeing|*micro-* 意为微小，*-scopic* 意为看
      microscopy|inside a cell;a single molecule;the biology lab|microscopy is using microscopes; a microscope is the instrument|microscopy 是显微技术；microscope 是显微镜|Algae/algae=water plants don't let scientists see inside cells or show molecules=algae 是藻类;Spawn/spawn=fish eggs can't show a molecule or be learned in a lab=spawn 是鱼卵|modern microscopy · electron microscopy|*microscopy* is my · KROS · kuh · pee|*microscopy* 读 my · KROS · kuh · pee
      biotechnology|medicines from cells;insulin;a growing industry|biotechnology uses living cells to make things; biology studies life|biotechnology 是生物技术；biology 是生物学|Algae/algae=water plants don't make insulin or form an industry by themselves=algae 是藻类;Spawn/spawn=*a spawn industry* or *insulin made by spawn* isn't English=spawn 是鱼卵|biotechnology industry · advances in biotechnology|*bio-* means life|*bio-* 意为生命
      larva|a caterpillar;mosquitoes in water;a beetle in wood|a larva is the young, feeding stage; a pupa is the resting stage|larva 是幼虫；pupa 是蛹|spore=a caterpillar isn't a fungus's seed=spore 是孢子;cocoon=a caterpillar spins a cocoon but isn't one=cocoon 是茧;spores=mosquitoes don't have spores=spore 是孢子;algae=algae are plants, not young mosquitoes=algae 是藻类;hatchling=a hatchling is a young animal from an egg, not a beetle's worm-like stage=hatchling 是刚孵出的幼崽|the larva of · insect larvae|plural *larvae*: LAR · vee|复数 *larvae*
      pupa|inside the cocoon;not eating or moving;two weeks before a butterfly|a pupa is the resting stage; a cocoon is the case around it|pupa 是蛹；cocoon 是茧|spore=a spore grows into a fungus, not a moth=spore 是孢子;hatchling=a hatchling has left its egg and moves=hatchling 是刚孵出的幼崽|the pupa stage · pupa of a moth|plural *pupae*: PYOO · pee|复数 *pupae*
      cocoon|silk spun by a caterpillar;silkworms;blankets all morning|a cocoon is the silky case; a nest is a home built by birds|cocoon 是茧；nest 是巢|spore=a caterpillar doesn't spin a spore=spore 是孢子;hatchling=a caterpillar doesn't spin a young animal=hatchling 是刚孵出的幼崽;spores=silk isn't made from spores=spore 是孢子;hatchlings=silk isn't made from young animals=hatchling 是刚孵出的幼崽|spin a cocoon · a cocoon of blankets|*cocoon* is kuh · KOON|*cocoon* 读 kuh · KOON
      spore|mushrooms;ferns under the leaves;mold on bread|a spore is a fungus's or fern's seed-like cell; pollen is from flowers|spore 是孢子；pollen 是花粉|cocoons=mushrooms don't release silk cases=cocoon 是茧;hatchlings=mushrooms and ferns don't release young animals=hatchling 是刚孵出的幼崽|release spores · fern spores|a *spore* is not a *sport*|*spore* 不是 *sport*
      algae|a green pond;seaweed;fish feeding on rocks|algae are simple water plants; moss grows on land|algae 是藻类；moss 是苔藓|larvae/larva=young insects don't cover a pond in green or make seaweed=larva 是幼虫;pupae/pupa=resting insects don't grow on rocks or turn a pond green=pupa 是蛹|green algae · algae grow|*algae* is AL · jee, and plural|*algae* 读 AL · jee，复数
      hatchling|turtles racing to water;a nest of young;a small crocodile|a hatchling has just come from an egg; a chick is a young bird|hatchling 是刚孵出的幼崽；chick 是雏鸟|pupa=a pupa can't race to the water=pupa 是蛹;cocoon=a cocoon can't race or be twenty centimeters as a crocodile=cocoon 是茧;cocoons=parents don't feed cocoons in a nest=cocoon 是茧;pupae=birds don't bring food to pupae in a nest=pupa 是蛹;spore=a crocodile doesn't come from a spore=spore 是孢子|a turtle hatchling · newly hatched|*hatch* + *-ling*: a young one|*hatch* 加 *-ling*
      spawn|salmon up a river;frog eggs in a pond;a series of games|to spawn is to lay eggs in water; to hatch is to come out of an egg|spawn 是产卵；hatch 是孵化|hatch=salmon swim upriver to lay eggs, not to come out of them=hatch 是孵化;pupate=fish don't become pupae=pupate 是化蛹;cocoon=frogs don't make cocoons=cocoon 是茧;algae=*frog algae* isn't English=algae 是藻类;hatched=*hatched a series of games* isn't English=hatch 是孵化;larva=*larva a whole series* isn't English=larva 是幼虫|frog spawn · spawn a series|*spawn* as a verb also means to cause|*spawn* 作动词也指引发
    `,
  },
});

const feeding = vocabularyTopic({
  id: "c1-words-living-things-2",
  title: t("Living things, 2", "生物（二）"),
  summary: t(
    "How animals feed and live: nourishment, starvation, metabolic and parasitic; carnivorous, herbivorous, amphibious and mammalian; a rodent and a marsupial.",
    "动物如何进食和生活：营养、饥饿、新陈代谢的和寄生的；食肉的、食草的、两栖的和哺乳动物的；啮齿动物和有袋动物。",
  ),
  intro: t(
    "Every animal needs **nourishment**, the food that keeps it alive; without it, **starvation** follows. **Carnivorous** animals eat meat, and **herbivorous** ones eat plants. A **parasitic** worm lives inside another animal and feeds on it. An animal's **metabolic** rate is how fast its body uses energy. Frogs are **amphibious**: they live both in water and on land. **Mammalian** mothers feed their babies milk. A **rodent**, such as a mouse or a squirrel, has sharp front teeth, and a **marsupial**, such as a kangaroo, carries its baby in a pouch.",
    "每种动物都需要 **nourishment**（营养），即维持生命的食物；没有它，就会 **starvation**（饥饿）。**carnivorous**（食肉的）动物吃肉，**herbivorous**（食草的）动物吃植物。**parasitic**（寄生的）蠕虫生活在别的动物体内，以它为食。动物的 **metabolic**（新陈代谢的）速率是身体消耗能量的快慢。青蛙是 **amphibious**（两栖的）：既能在水中也能在陆地生活。**mammalian**（哺乳动物的）母亲用乳汁喂养幼崽。**rodent**（啮齿动物），如老鼠和松鼠，有锋利的门牙；**marsupial**（有袋动物），如袋鼠，用育儿袋带着幼崽。",
  ),
  prerequisites: ["c1-words-living-things-1"],
  words: [
    word(
      "nourishment",
      "the food that living things need to grow and stay healthy",
      "营养；食物",
      "Plants take their {nourishment} from the soil.|starvation marsupial | A baby gets all its {nourishment} from milk.|starvation rodent | Fast food gives little real {nourishment}.|starvation rodent",
      "nutrition starvation",
    ),
    word(
      "starvation",
      "serious illness or death caused by having no food",
      "饥饿；饿死",
      "During the long winter, many deer died of {starvation}.|nourishment marsupial | Aid workers brought food to save the village from {starvation}.|nourishment rodent | The lost hikers were close to {starvation} when they were found.|nourishment rodent",
      "hunger famine",
    ),
    word(
      "metabolic metabolically",
      "about the chemical processes in the body that turn food into energy",
      "新陈代谢的",
      "A hummingbird has a very high {metabolic} rate: it burns energy fast.|amphibious marsupial | Exercise speeds up your {metabolic} processes.|amphibious herbivorous | Some {metabolic} illnesses affect how the body uses sugar.|amphibious carnivorous",
      "metabolism mechanical",
    ),
    word(
      "parasitic",
      "living on or in another living thing and taking food from it",
      "寄生的",
      "A {parasitic} worm can live inside a dog's gut.|herbivorous mammalian | Mistletoe is a {parasitic} plant that grows on trees.|carnivorous mammalian | Ticks are {parasitic}: they feed on the blood of other animals.|herbivorous amphibious",
      "parasite infectious",
    ),
    word(
      "carnivorous",
      "eating meat",
      "食肉的",
      "Lions and wolves are {carnivorous}: they eat other animals.|herbivorous amphibious | Some {carnivorous} plants trap and digest insects.|herbivorous mammalian | Sharks are {carnivorous} hunters of the sea.|herbivorous metabolic",
      "herbivorous carnivore",
    ),
    word(
      "herbivorous",
      "eating only plants",
      "食草的",
      "Cows and rabbits are {herbivorous}: they eat only plants.|carnivorous parasitic | Most large dinosaurs were {herbivorous} and ate leaves.|carnivorous parasitic | {Herbivorous} animals often have flat teeth for chewing grass.|Carnivorous Parasitic",
      "carnivorous herbal",
    ),
    word(
      "amphibious",
      "able to live both on land and in water; able to move on land and in water",
      "两栖的；水陆两用的",
      "Frogs are {amphibious}: they live in water and on land.|herbivorous mammalian | The army used {amphibious} vehicles that could drive into the sea.|herbivorous parasitic | Crocodiles lead an {amphibious} life in rivers and on the banks.|herbivorous mammalian",
      "amphibian aquatic",
    ),
    word(
      "mammalian",
      "about mammals, the animals that feed their babies on milk",
      "哺乳动物的",
      "All {mammalian} mothers feed their young on milk.|amphibious parasitic | The whale is the largest {mammalian} species in the sea.|amphibious parasitic | Hair is a {mammalian} feature: birds and fish don't have it.|amphibious parasitic",
      "mammal maternal",
    ),
    word(
      "rodent rodents",
      "a small animal with sharp front teeth for gnawing, such as a mouse, rat or squirrel",
      "啮齿动物",
      "Mice, rats and squirrels are all {rodents}.|marsupials hatchlings | A {rodent} chewed through the wires in the attic.|marsupial hatchling | Beavers are large {rodents} that cut down trees with their teeth.|marsupials larvae",
      "reptile marsupial",
    ),
    word(
      "marsupial marsupials",
      "an animal, such as a kangaroo or koala, that carries its babies in a pouch",
      "有袋动物",
      "A kangaroo is a {marsupial}: it carries its baby in a pouch.|rodent hatchling | Most {marsupials} live in Australia.|rodents larvae | The koala is a slow, sleepy {marsupial}.|rodent hatchling",
      "mammal rodent",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Nourishment* keeps a body alive, and its lack is *starvation*; *metabolic* is about burning energy; *parasitic* life feeds on others.",
        "*nourishment* 维持生命，缺乏则是 *starvation*；*metabolic* 与消耗能量有关；*parasitic* 生物靠别的生物为生。",
      ),
      meaning: t(
        "*Carnivorous* eats meat, *herbivorous* eats plants, *amphibious* lives in water and on land, *mammalian* feeds on milk; a *rodent* gnaws and a *marsupial* has a pouch.",
        "*carnivorous* 吃肉，*herbivorous* 吃植物，*amphibious* 水陆两栖，*mammalian* 哺乳；*rodent* 啃咬，*marsupial* 有育儿袋。",
      ),
      spell: t(
        "*Carnivorous* and *herbivorous* end *-vorous*, eating; *amphibious* has ph; *marsupial* ends *-ial*.",
        "*carnivorous* 和 *herbivorous* 以 *-vorous*（吃）结尾；*amphibious* 含 ph；*marsupial* 以 *-ial* 结尾。",
      ),
    },
    notes: `
      nourishment|plants and soil;a baby and milk;fast food|nourishment is the food that keeps you alive; nutrition is the science of it|nourishment 是营养、食物；nutrition 是营养学|starvation=plants don't take hunger from the soil, and milk doesn't give starvation=starvation 是饥饿;marsupial=plants don't take a kangaroo from the soil=marsupial 是有袋动物;rodent=milk and fast food don't give a mouse=rodent 是啮齿动物|get nourishment from · little nourishment|*nourish* + *-ment*|*nourish* 加 *-ment*
      starvation|deer in a long winter;aid workers and food;lost hikers|starvation is having no food at all; hunger is wanting food|starvation 是饥饿致死；hunger 是饿|nourishment=deer don't die of food=nourishment 是营养;marsupial=*died of marsupial* isn't English=marsupial 是有袋动物;rodent=food doesn't save a village from a mouse=rodent 是啮齿动物|die of starvation · close to starvation|*starve* + *-ation*|*starve* 加 *-ation*
      metabolic|a hummingbird burning energy;exercise;illnesses of sugar|metabolic is the adjective; metabolism is the noun|metabolic 是形容词；metabolism 是名词|amphibious=living in water and on land isn't about burning energy=amphibious 是两栖的;marsupial=*a marsupial rate* isn't English=marsupial 是有袋动物;herbivorous=exercise doesn't speed up plant-eating=herbivorous 是食草的;carnivorous=illnesses of sugar aren't about eating meat=carnivorous 是食肉的|metabolic rate · a metabolic illness|*metabolism* gives *metabolic*|*metabolism* 派生 *metabolic*
      parasitic|a worm in a dog's gut;mistletoe on trees;ticks and blood|parasitic means feeding on another living thing; infectious means spreading disease|parasitic 是寄生的；infectious 是传染性的|herbivorous=a worm in a gut and ticks drinking blood don't eat plants=herbivorous 是食草的;mammalian=worms and ticks aren't mammals=mammalian 是哺乳动物的;carnivorous=mistletoe doesn't eat meat=carnivorous 是食肉的;amphibious=ticks don't live in water=amphibious 是两栖的|a parasitic worm · parasitic plants|*parasite* gives *parasitic*|*parasite* 派生 *parasitic*
      carnivorous|lions and wolves;plants that trap insects;sharks|carnivorous means meat-eating; herbivorous means plant-eating|carnivorous 是食肉的；herbivorous 是食草的|herbivorous=lions, insect-trapping plants and sharks don't eat only plants=herbivorous 是食草的;amphibious=lions and wolves don't live in water=amphibious 是两栖的;mammalian=plants aren't mammals=mammalian 是哺乳动物的;metabolic=*metabolic hunters* isn't English=metabolic 是新陈代谢的|carnivorous animals · carnivorous plants|*carni-* means meat, *-vorous* means eating|*carni-* 意为肉，*-vorous* 意为吃
      herbivorous|cows and rabbits;dinosaurs eating leaves;flat teeth for grass|herbivorous means plant-eating; herbal means made from herbs|herbivorous 是食草的；herbal 是草药的|carnivorous=cows and leaf-eating dinosaurs don't eat meat=carnivorous 是食肉的;parasitic=cows don't feed on another animal's body=parasitic 是寄生的;Carnivorous=meat-eaters don't have flat teeth for grass=carnivorous 是食肉的;Parasitic=*parasitic animals with teeth for grass* isn't the meaning=parasitic 是寄生的|herbivorous animals · mainly herbivorous|*herbi-* means plant, *-vorous* means eating|*herbi-* 意为植物，*-vorous* 意为吃
      amphibious|frogs;vehicles driving into the sea;crocodiles on banks|amphibious means living on land and in water; aquatic means living in water only|amphibious 是两栖的；aquatic 是水生的|herbivorous=frogs and crocodiles don't eat only plants, and vehicles don't eat=herbivorous 是食草的;mammalian=frogs and crocodiles aren't mammals=mammalian 是哺乳动物的;parasitic=*parasitic vehicles* isn't English=parasitic 是寄生的|amphibious vehicles · an amphibious life|*amphi-* means both|*amphi-* 意为两者
      mammalian|mothers feeding milk;the whale;hair|mammalian is the adjective; mammal is the noun|mammalian 是形容词；mammal 是名词|amphibious=feeding young on milk isn't about land and water=amphibious 是两栖的;parasitic=whales and milk-feeding mothers don't live on another animal=parasitic 是寄生的|mammalian species · a mammalian feature|*mammal* gives *mammalian*|*mammal* 派生 *mammalian*
      rodent|mice, rats and squirrels;wires in the attic;beavers and trees|a rodent gnaws with sharp front teeth; a reptile has scales|rodent 是啮齿动物；reptile 是爬行动物|marsupials/marsupial=mice and beavers have no pouch=marsupial 是有袋动物;hatchlings/hatchling=mice and squirrels aren't just-hatched animals=hatchling 是刚孵出的幼崽;larvae=beavers aren't young insects=larva 是幼虫|a rodent problem · small rodents|*rodent* comes from Latin *gnawing*|*rodent* 源自拉丁语“啃”
      marsupial|a kangaroo's pouch;Australia;a koala|a marsupial carries babies in a pouch; a mammal feeds on milk|marsupial 是有袋动物；mammal 是哺乳动物|rodent/rodents=a kangaroo isn't a mouse-like gnawer=rodent 是啮齿动物;hatchling=a koala isn't just out of an egg=hatchling 是刚孵出的幼崽;larvae=*most larvae live in Australia* is about young insects, not pouched animals=larva 是幼虫|a marsupial pouch · Australian marsupials|*marsupial* is mar · SOO · pee · ul|*marsupial* 读 mar · SOO · pee · ul
    `,
  },
});

/** topics are the word topics of living things. */
export const topics: readonly TopicDef[] = [small, feeding].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [small, feeding].map((v) => v.batch);
