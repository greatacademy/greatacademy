// B1, unit 4: The Environment. Pollution and waste, living things, green living, damage and rescue, taking action,
// weather and climate, and materials. Its grammar and writing reuse the active and passive voice, choosing transitions
// and writing a paragraph.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const environment = vocabularyTopic({
  id: "b1-words-environment",
  title: t("The Environment", "环境"),
  summary: t(
    "Pollution and trash; global resources; fuel, coal and petrol; extinction; systems.",
    "污染和垃圾；全球的资源；燃料、煤和汽油；灭绝；系统。",
  ),
  intro: t(
    "Burning **coal** and **petrol** causes **pollution**, and too much **trash** harms the land and the sea; some animals now face **extinction**. These words help you talk about the **global** problems of our planet.",
    "燃烧 **coal**（煤）和 **petrol**（汽油）会造成 **pollution**（污染），太多 **trash**（垃圾）会伤害陆地和海洋；一些动物正面临 **extinction**（灭绝）。这些词帮你谈论地球面临的 **global**（全球性的）问题。",
  ),
  prerequisites: ["a2-words-landscape"],
  words: [
    word(
      "pollution",
      "dirty or harmful things in the air, water or land",
      "污染",
      "Air {pollution} is a big problem in many cities. | Cars cause a lot of {pollution} that makes the air dirty. | The river is dying because of {pollution}: chemicals have made the water dirty and harmful.",
      "waste environment",
    ),
    word(
      "trash",
      "things that you throw away because you do not want them",
      "垃圾",
      "Please take out the {trash}. The bin is full. | We put old food in the {trash} because we don't have a garden. | Don't put glass in the {trash}. Recycle it.",
      "litter compost",
    ),
    word(
      "global",
      "of the whole world",
      "全球的",
      "Pollution is a {global} problem that affects every country in the world. | {Global} temperatures all over the world are rising. | The company has {global} customers in sixty countries.",
      "local national",
    ),
    word(
      "resource resources",
      "something useful that a country or a person has, such as water, oil or money",
      "资源",
      "Water is a precious {resource} that every country needs. | The country is rich in natural {resources} like oil and gold.|fuels environments | We must use our {resources}, such as water, forests and money, carefully.|fuels environments",
      "fuel environment",
    ),
    word(
      "fuel fuels",
      "something that is burned to make heat or power, such as oil, gas or wood",
      "燃料",
      "Cars use a lot of {fuel}. | Wood was the first {fuel} people burned to keep warm. | The car ran out of {fuel}, so we stopped at a gas station.",
      "coal energy",
    ),
    word(
      "coal",
      "a hard black stone that is burned to make heat",
      "煤",
      "Old steam trains ran on {coal}, which men threw into the fire with shovels. | Burning black {coal} from the mines pollutes the air. | This power station burns {coal} dug from the mine nearby.",
      "oil gas",
    ),
    word(
      "extinction",
      "the end of a kind of animal or plant, when none of them are left alive",
      "灭绝",
      "Many tigers are hunted, so they are in danger of {extinction}. | The {extinction} of the dinosaurs happened millions of years ago. | Without help, this bird will face {extinction}: only fifty are left.",
      "pollution coal",
    ),
    word(
      "petrol",
      "a liquid burned in car engines, called gas in American English",
      "汽油",
      "We stopped at a garage to buy {petrol} for the car. | This car uses less {petrol}, so it is better for the air. | The price of {petrol} has gone up again.",
      "coal trash",
    ),
    word(
      "system systems",
      "a set of things or parts that work together",
      "系统；体系",
      "The city has a good bus {system}, so we don't need a car. | Our computer {system} stopped working this morning. | The heart pumps blood around the body through a {system} of tubes.",
      "resource fuel",
    ),
    word(
      "agriculture",
      "the science or work of farming",
      "农业",
      "{Agriculture} uses about 70% of the world's fresh water. | Most people in the region work in {agriculture}, growing rice and keeping pigs. | Modern {agriculture} depends on machines such as tractors and combine harvesters.",
      "famine architecture",
      "agricultural",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Pollution*, *trash*, *coal* and *petrol* take no *a*: *a lot of pollution*, *some coal*. Look for *a lot of*, *much* or *less* before the gap.",
        "*pollution*、*trash*、*coal*、*petrol* 前不加 *a*：*a lot of pollution*、*some coal*。看空格前有没有 *a lot of*、*much* 或 *less*。",
      ),
      meaning: t(
        "*Fuel* is anything burned for power, and *petrol* and *coal* are kinds of fuel. *Extinction* is the end of a kind of animal, and a *resource* is something useful, like water or wood.",
        "*fuel* 是用来燃烧产生能量的东西，*petrol* 和 *coal* 都是燃料。*extinction* 是一种动物的灭绝，*resource* 是水、木头这样有用的东西。",
      ),
      spell: t(
        "*Pollution* has double l, *resource* has ou, and British *petrol* is American *gas*.",
        "*pollution* 的 l 双写，*resource* 里是 ou；英式 *petrol* 在美式英语里叫 *gas*。",
      ),
    },
    notes: `
      pollution|dirty air in cities;dirty air from cars;chemicals in a river|pollution is harmful dirt in air, water or land; waste is things thrown away|pollution 是污染；waste 是废物|waste=waste is things that are thrown away, not the harm that makes air and water dirty=waste 是扔掉的东西，不是让空气和水变脏的危害;environment=environment is the air, water and land we live in, not the dirt that harms them=environment 是我们生活的空气、水和土地，不是危害它们的脏东西|pol · lu · tion|double l; no plural|双写 l；没有复数
      trash|a full bin to take out;old food with no garden;glass that should be recycled|trash goes in a bin; litter is dropped on the ground|trash 放进垃圾桶；litter 是扔在地上的|litter=litter is trash dropped on the ground in a public place, not what you put in the kitchen bin=litter 是扔在公共场所地上的垃圾，不是放进厨房垃圾桶的;compost=compost is plant waste that rots in a garden to feed soil, not trash in a bin=compost 是在花园里腐烂肥土的堆肥，不是桶里的垃圾|trash|American English; British English says *rubbish*|美式说法；英式说 *rubbish*
      global|a problem for every country;temperatures all over the world;customers in sixty countries|global means of the whole world; local means of one small area|global 是全球的；local 是本地的|local=local means of one small area, the opposite of the whole world=local 是本地的，正好和全世界相反;national=national means of one country, not the whole world=national 是一国的，不是全世界的|glob · al|globe + -al|globe 去 e 加 -al
      resource|water every country needs;oil and gold;water, forests and money used carefully|a resource is something useful a country or person has; fuel is only what you burn|resource 是资源；fuel 只是燃料|fuel/fuels=fuel is something you burn for power, not water, gold or money=fuel 是燃烧取能的东西，不是水、金子或钱;environment/environments=environment is the world around us, not one useful thing we own and use=environment 是周围的世界，不是拥有并使用的某样东西|re · source|natural resources; usually plural|natural resources，常用复数
      fuel|what cars use a lot of;wood burned to keep warm;a stop at a gas station|fuel is anything burned for heat or power; coal is one kind of fuel|fuel 是燃料；coal 是其中一种|coal=coal is one black stone, not wood or what a car runs on=coal 是一种黑石头，不是木头或汽车用的燃料;energy=energy is the power you get, not the thing you burn to get it=energy 是得到的能量，不是为得到能量而烧的东西|fu · el|run out of fuel|run out of fuel 是“燃料用完”
      coal|shovels feeding old steam trains;black stones from the mines;a power station by the mine|coal is a black stone burned for heat; oil is a thick liquid|coal 是煤；oil 是油|oil=oil is a thick liquid, not hard black stones from a mine=oil 是浓稠的液体，不是矿里挖出的黑石头;gas=gas is like air, not hard black stones you can hold=gas 是像空气一样的气体，不是能拿在手里的黑石头|coal|no plural: a lot of coal, a piece of coal|没有复数：a piece of coal
      extinction|hunted tigers;the dinosaurs;only fifty birds left|extinction is when none of a kind of animal are left; pollution is dirt in the air, water or land|extinction 是灭绝；pollution 是污染|pollution=pollution is dirt in the air and water, not the end of a kind of animal=pollution 是污染，不是一种动物的灭绝;coal=coal is a black rock that is burned for heat, not the end of the dinosaurs=coal 是煤，不是恐龙的消亡|in danger of extinction · face extinction|*extinction* comes from *extinct*: ex · tinc · tion|*extinction* 来自 *extinct*：ex · tinc · tion
      petrol|a garage and a car;a car better for the air;a price going up|petrol is the liquid that makes a car go; coal is a black rock burned for heat|petrol 是汽油；coal 是煤|coal=coal is a black rock burned for heat, and cars do not run on it=coal 是煤，汽车不烧煤;trash=trash is things you throw away, not something a car uses to go=trash 是垃圾，不是汽车用来跑的东西|buy petrol · run out of petrol|British *petrol* is American *gas* or *gasoline*|英式 *petrol* 在美式英语里叫 *gas* 或 *gasoline*
      system|buses in a city;a computer that stopped;blood through tubes|a system is a set of parts that work together; a resource is something useful that people use|system 是系统；resource 是资源|resource=a resource is something useful like water or oil, not a set of buses that work together=resource 是资源，不是一套配合运行的公交;fuel=fuel is what is burned to make power, not a set of parts that work together=fuel 是燃料，不是协同工作的一套部件|a bus system · a computer system|*system* has y after the s: s · y · s · t · e · m|*system* 的 s 后面是 y
      agriculture|fresh water used for farming;work growing rice and keeping pigs;tractors and combine harvesters|agriculture is the work of farming; architecture is the design of buildings|agriculture 是农业；architecture 是建筑设计|famine=famine is a long lack of food, not the work of farming that people do or that uses water and machines=famine 是长期缺粮，不是人们从事、需要用水和机器的农业;architecture=architecture is the design of buildings, not growing crops or keeping animals=architecture 是建筑设计，不是种庄稼或养牲口|ag · ri · cul · ture|-ture at the end, said like *cher*|结尾是 -ture，读作 *cher*
    `,
  },
});

const living = vocabularyTopic({
  id: "b1-words-nature-2",
  title: t("Living Things", "生物"),
  summary: t(
    "Species, habitats and wildlife; rainforests and coral; extinct and endangered animals; ecosystems and creatures; floods, droughts and wildfires.",
    "物种、栖息地和野生动物；雨林和珊瑚；灭绝和濒危的动物；生态系统和生物；洪水、干旱和野火。",
  ),
  intro: t(
    "The **rainforest** is a rich **habitat** for **wildlife**, but **floods**, **droughts** and **wildfires** put many **endangered** **species** at risk of becoming **extinct**. These words help you talk about living things in nature and the dangers they face.",
    "**rainforest**（雨林）是 **wildlife**（野生动植物）丰富的 **habitat**（栖息地），但 **floods**（洪水）、**droughts**（干旱）和 **wildfires**（野火）让许多 **endangered**（濒危的）**species**（物种）面临 **extinct**（灭绝）的危险。这些词帮你谈论大自然中的生物和它们面临的危险。",
  ),
  prerequisites: ["a2-words-wildlife"],
  words: [
    word(
      "species",
      "a group of animals or plants of the same kind",
      "物种",
      "There are more than 10,000 {species}, or kinds, of birds.|creatures habitats | This {species} of frog, a kind with red eyes, lives only in one forest. | Many {species} of animals and plants are in danger of dying out.|creatures habitats",
      "creature habitat",
    ),
    word(
      "habitat habitats",
      "the natural home of an animal or a plant",
      "栖息地",
      "The panda's {habitat}, where it lives, is the bamboo forest. | Many animals are losing their {habitats}, the places where they live.|species ecosystems | Polar bears need a home on the ice: their {habitat} is the Arctic.",
      "species ecosystem",
    ),
    word(
      "wildlife",
      "animals and plants that live in nature",
      "野生动植物",
      "The national park is full of {wildlife}: deer, eagles and bears. | Pollution harms {wildlife} such as birds and fish. | We watched a TV program about African {wildlife} such as lions and elephants.",
      "nature energy",
    ),
    word(
      "rainforest rainforests",
      "a thick forest in a hot place where it rains a lot",
      "雨林",
      "The Amazon {rainforest} is home to millions of species. | {Rainforests} are being cut down for farmland.|Deserts Oceans | Monkeys swing from tree to tree in the {rainforest}.",
      "desert ocean",
    ),
    word(
      "coral corals",
      "a hard, colorful thing in warm seas, made by very small sea animals",
      "珊瑚",
      "Many fish live among the bright {coral}, built by tiny sea animals. | Warm water is killing the {coral} reefs. | The divers swam over bright {corals} that were alive and colorful.|rocks seaweeds",
      "rock seaweed",
    ),
    word(
      "extinct",
      "(of a kind of animal or plant) no longer living anywhere",
      "灭绝的",
      "Dinosaurs have been {extinct} for 66 million years. | The bird became {extinct} in 1900. Nobody has seen one since. | If we don't protect tigers, they may become {extinct} and disappear forever.",
      "endangered wild",
    ),
    word(
      "endangered",
      "(of a kind of animal or plant) in danger of disappearing from the world",
      "濒危的",
      "Pandas are {endangered}: only a few thousand still live in the wild. | There are only a few hundred of these {endangered} gorillas left, so they could soon die out. | This {endangered} turtle is protected by law so that it does not die out.",
      "extinct wild",
    ),
    word(
      "ecosystem ecosystems",
      "all the plants and animals in an area and how they live together",
      "生态系统",
      "A lake is a small {ecosystem}, where fish, plants and insects all depend on each other. | Plastic is damaging ocean {ecosystems}, where every living thing depends on the others.|habitats environments | Every animal has a place in the {ecosystem}, and all of them depend on each other.",
      "habitat environment",
    ),
    word(
      "creature creatures",
      "any living thing that can move, such as an animal or an insect",
      "生物；动物",
      "The octopus is a strange {creature} that moves with eight arms. | Many tiny {creatures} live in the soil.|species plants | Sea {creatures} swim into plastic bags and get caught.|species plants",
      "species plant",
    ),
    word(
      "drought droughts",
      "a long time with little or no rain",
      "干旱",
      "The plants died in the {drought}, because no rain fell for months. | Farmers lost their crops because of the {drought}: it hadn't rained all summer. | {Droughts} are becoming more common in this area, and the rivers are drying up.|Floods Wildfires",
      "flood wildfire",
    ),
    word(
      "wildfire wildfires",
      "a fire that spreads quickly through forests or grassland",
      "野火",
      "The {wildfire} burned for two weeks. | Hot, dry weather makes {wildfires} that burn through forests more likely.|floods droughts | Firefighters fought the {wildfire} with water from planes.",
      "flood drought",
    ),
    word(
      "cattle",
      "cows and bulls kept on a farm",
      "牛（总称）",
      "The {cattle} graze in the fields all summer. | He raises {cattle} for beef. | A herd of {cattle} blocked the road.",
      "crops poultry",
      "livestock dairy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Extinct* and *endangered* are two steps in one story: an *endangered* animal is still alive but in danger, and an *extinct* one is gone forever. Look for words such as "only a few left" or "nobody has seen one since".',
        "*extinct* 和 *endangered* 是同一个过程的两个阶段：*endangered* 的动物还活着但处境危险，*extinct* 的已经永远消失了。留意 “only a few left” 或 “nobody has seen one since” 这样的词。",
      ),
      meaning: t(
        "A *habitat* and an *ecosystem* are both about nature, but a *habitat* is the home of one animal or plant, and an *ecosystem* is all the living things of an area together. Check whether the meaning is about one kind's home or everything living together.",
        "*habitat* 和 *ecosystem* 都和自然有关，但 *habitat* 是某种动植物的家，*ecosystem* 是一个地区所有生物组成的整体。看清释义说的是某一种的家，还是所有生物共同生活。",
      ),
      spell: t(
        "*Species* is the same for one and many: one species, two species. *Drought* ends in -ought but rhymes with *out*.",
        "*species* 单复数同形：one species, two species。*drought* 以 -ought 结尾，却和 *out* 押韵。",
      ),
    },
    notes: `
      species|10,000 kinds of birds;a kind of frog with red eyes;animals and plants dying out|a species is a group of living things of one kind; a creature is one living animal|species 是物种；creature 是一只动物|creature/creatures=creature is one living animal, not a whole kind or group=creature 是一只动物，不是一整个种类;habitat/habitats=habitat is the home where animals live, not a kind of animal=habitat 是动物生活的家，不是动物的种类|spe · cies|same form for one and many: one species, two species|单复数同形
      habitat|the bamboo forest where pandas live;places where animals live;the Arctic for polar bears|a habitat is the natural home of an animal; a species is a kind of animal|habitat 是栖息地；species 是物种|species=species is a kind of animal, not the place where it lives=species 是动物的种类，不是它生活的地方;ecosystem/ecosystems=ecosystem is all the living things of an area together, not one animal's home=ecosystem 是一个地区所有生物的整体，不是某种动物的家|hab · i · tat|-tat at the end; *habit* is something you do often|结尾是 -tat；*habit* 是“习惯”
      wildlife|deer, eagles and bears in a park;birds and fish;lions and elephants in Africa|wildlife is animals and plants living in nature; nature is everything not made by people|wildlife 是野生动植物；nature 是大自然|nature=nature is everything not made by people, such as hills and rivers, not only the animals and plants=nature 是山川河流等一切非人造的东西，不只是动植物;energy=energy is power for work or heat, not animals and plants=energy 是能量，不是动植物|wild · life|wild + life, no plural|wild 加 life，没有复数
      rainforest|the Amazon with millions of species;forests cut down for farmland;monkeys swinging from tree to tree|a rainforest is a thick, wet forest; a desert is a dry place with few plants|rainforest 是湿润茂密的雨林；desert 是干燥少植物的地方|desert/Deserts=desert is a dry place with sand and few plants, not a thick forest full of trees=desert 是少植物的干燥沙地，不是茂密的森林;ocean/Oceans=ocean is a huge area of sea, not a forest on land=ocean 是大海，不是陆地上的森林|rain · for · est|rain + forest, one word|rain 加 forest，写成一个词
      coral|fish among bright sea-animal homes;warm water killing reefs;divers over living, colorful reefs|coral is built by tiny sea animals and is alive; rock is just hard stone|coral 是小海洋动物造的、活的；rock 只是石头|rock/rocks=rock is hard stone that was never alive, not something built by tiny sea animals=rock 是从未活过的石头，不是小海洋动物造的;seaweed/seaweeds=seaweed is a soft plant that moves in the water, not a hard colorful thing built by animals=seaweed 是在水里摆动的软植物，不是动物造的硬珊瑚|cor · al|coral reef · coral reefs|coral reef 是“珊瑚礁”
      extinct|dinosaurs gone for 66 million years;a bird nobody has seen since 1900;tigers disappearing forever|extinct means gone forever; endangered means still alive but in danger|extinct 是已灭绝；endangered 是濒危|endangered=endangered means still alive but in danger, not gone forever=endangered 是还活着但处境危险，不是永远消失;wild=wild means living in nature, not gone forever=wild 是野生的，不是永远消失|ex · tinct|become extinct · the noun is *extinction*|become extinct；名词 *extinction*
      endangered|a few thousand pandas in the wild;a few hundred gorillas left;a turtle protected by law|endangered means in danger of dying out; extinct means already gone|endangered 是濒危；extinct 是已灭绝|extinct=extinct means already gone forever, not still alive with a few left=extinct 是已经永远消失，不是还剩一些;wild=wild means living free in nature, not in danger of disappearing=wild 是野生自由的，不是面临消失|en · dan · gered|en- + danger + -ed|en- 加 danger 加 -ed
      ecosystem|fish, plants and insects in a lake;ocean life where everything depends on everything;every animal with a place|an ecosystem is all the living things of an area together; a habitat is one animal's home|ecosystem 是生态系统；habitat 是栖息地|habitat/habitats=habitat is the home of one kind of animal, not all living things depending on each other=habitat 是某种动物的家，不是相互依存的所有生物;environment/environments=environment is the air, water and land, not living things and how they depend on each other=environment 是空气、水和土地，不是生物之间的相互依存|e · co · sys · tem|eco- + system; y said like *i*|eco- 加 system
      creature|an octopus moving with eight arms;tiny living things in the soil;sea animals caught in bags|a creature is any living thing that can move; a species is a whole kind|creature 是能动的生物；species 是一个物种|species=species is a whole kind of living thing, not one animal that moves=species 是一整个物种，不是一只会动的动物;plant/plants=plant is a living thing that cannot move, such as a tree=plant 是不能移动的生物，比如树|crea · ture|-ture at the end, said like *cher*|结尾 -ture 读作 *cher*
      drought|months with no rain;a summer without rain;rivers drying up|a drought is a long time with little or no rain; a flood is too much water|drought 是干旱；flood 是洪水|flood/Floods=flood is too much water covering the land, the opposite of no rain=flood 是水淹土地，正好和不下雨相反;wildfire/Wildfires=wildfire is a fire in a forest, not a long time with no rain=wildfire 是森林里的火，不是长期不下雨|drought|-ought said like *out*|-ought 读作 *out*
      wildfire|two weeks of burning;fires through forests in hot weather;water from planes|a wildfire is a fire that spreads through forests or grass; a drought is dry weather that can cause one|wildfire 是野火；drought 是干旱|flood/floods=flood is water covering the land, not fire spreading through forests=flood 是洪水淹地，不是蔓延的火;drought/droughts=drought is a long time with no rain, not a fire that burns=drought 是长期不下雨，不是燃烧的火|wild · fire|wild + fire, one word|wild 加 fire，写成一个词
      cattle|animals grazing in the fields all summer;animals raised for beef;a herd blocking the road|cattle are cows and bulls; poultry are chickens and ducks|cattle 是牛；poultry 是鸡鸭等家禽|crops=crops are plants grown in fields, which cannot graze, be raised for beef or block a road as a herd=crops 是田里种的植物，不会吃草，不产牛肉，也不会成群挡路;poultry=poultry are chickens and ducks, which are not raised for beef and do not move in herds=poultry 是鸡鸭等家禽，不产牛肉，也不成群结队地走|cat · tle|the double t, and -le at the end|双写 t，结尾是 -le
    `,
  },
});

const green = vocabularyTopic({
  id: "b1-words-green-living",
  title: t("Green Living", "绿色生活"),
  summary: t(
    "Solar and renewable energy, and electricity; bins and containers; reusing; carbon, emissions and gas; footprints; sustainable ways and compost.",
    "太阳能、可再生能源和电；垃圾桶和容器；再利用；碳、排放和气体；足迹；可持续的方式和堆肥。",
  ),
  intro: t(
    "We put **solar** panels on the roof, **reuse** every **container**, make **compost** from old food and try to cut our carbon **footprint**. These words help you talk about living in a way that is kind to the planet.",
    "我们在屋顶装了 **solar**（太阳能）板，**reuse**（重复使用）每一个 **container**（容器），用剩饭菜做 **compost**（堆肥），努力减少碳 **footprint**（足迹）。这些词帮你谈论对地球友好的生活方式。",
  ),
  prerequisites: ["b1-words-environment"],
  words: [
    word(
      "solar",
      "of or from the sun",
      "太阳的",
      "Our house has {solar} panels on the roof that turn sunlight into power. | {Solar} energy, which comes from the sun, is clean and free. | The {solar} system has eight planets.",
      "renewable sustainable",
    ),
    word(
      "renewable",
      "(of energy) coming from the sun, the wind or water, which never runs out",
      "可再生的",
      "Wind and sun are {renewable} sources of energy that never run out. | Coal is not {renewable}. One day it will run out. | The country gets half its electricity from {renewable} energy such as wind, water and sun.",
      "sustainable solar",
    ),
    word(
      "electricity",
      "the power that makes lights and machines work",
      "电",
      "Turn off the lights to save {electricity}. | The storm cut off the {electricity}, so the lights and the fridge didn't work for two days. | Solar panels make {electricity} from sunlight.",
      "gas fuel",
    ),
    word(
      "container containers",
      "a box, bottle or other thing for keeping something in",
      "容器",
      "Keep the rice in a plastic {container} with a lid so it stays dry. | We take our own {containers} to the shop and fill them with food to avoid packaging.|bins composts | This {container} holds two liters of water.",
      "bin compost",
    ),
    word(
      "reuse reuses reused reusing",
      "to use something again",
      "重新使用",
      "{Reuse} your shopping bags: take the same ones back to the shop next time.|Recycle Waste | We {reused} old jam jars, just as they were, to store our pens.|recycled wasted | Instead of throwing away bottles, try {reusing} them as vases or pen holders.|recycling wasting",
      "recycle waste",
    ),
    word(
      "carbon",
      "a chemical found in coal and in all living things; with oxygen it makes a gas that warms the planet",
      "碳",
      "Planes produce a lot of {carbon} dioxide. | Trees take {carbon} out of the air and store it in their wood.|oxygen gases | The city wants to cut its {carbon} emissions by half.",
      "oxygen gas",
    ),
    word(
      "emission emissions",
      "gas or other things sent out into the air",
      "排放；排放物",
      "Cars send carbon {emissions} out of their pipes.|footprints bins | The new law limits the gas {emissions} that factories send into the air.|footprints bins | We must reduce the {emissions} of gas that we send into the air to slow climate change.|footprints bins",
      "footprint bin",
    ),
    word(
      "footprint footprints",
      "a mark left by a foot; the amount of carbon that a person's way of life sends into the air",
      "脚印；（碳）足迹",
      "There were {footprints} in the snow where someone had walked.|emissions bins | Flying less is the best way to reduce your carbon {footprint}. | The thief left a muddy {footprint} on the floor.",
      "emission bin",
    ),
    word(
      "sustainable",
      "able to continue for a long time without harming the environment",
      "可持续的",
      "We need {sustainable} ways of farming. | Is this fish from {sustainable} sources that will not run out of fish? | Cycling is a {sustainable} way to travel that we can keep up for years without harm.",
      "renewable toxic",
    ),
    word(
      "compost composts",
      "dead plants and food waste that rot and are used to feed soil",
      "堆肥",
      "We put our vegetable waste on the {compost}, where it rots into food for the soil. | Fruit and vegetable waste makes good {compost}. | My grandma uses {compost} in her garden to feed her plants.",
      "bin landfill",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Reuse* and *recycle* both save things from the trash, but you *reuse* a thing as it is, like a jar for pens, and you *recycle* it so that it is made into something new. Ask whether the thing stays the same or becomes something new.",
        "*reuse* 和 *recycle* 都能让东西免于扔掉，但 *reuse* 是原样再用，比如拿罐子放笔；*recycle* 是回收后再造成新东西。想想东西是保持原样，还是变成新的。",
      ),
      meaning: t(
        "*Renewable* and *sustainable* are close: *renewable* energy comes from the sun, wind or water and never runs out, and *sustainable* means a way of doing things that can go on for a long time without harm. Check whether the meaning is about energy that never runs out.",
        "*renewable* 和 *sustainable* 很接近：*renewable* 指来自太阳、风、水、永不枯竭的能源；*sustainable* 指能长期进行而不造成危害的做法。看清释义说的是不是永不枯竭的能源。",
      ),
      spell: t(
        "*Electricity* ends in -city, said like *sity*, and *emission* has a double s: e-mi-**ss**-ion.",
        "*electricity* 以 -city 结尾，读作 *sity*；*emission* 里 s 双写：e-mi-**ss**-ion。",
      ),
    },
    notes: `
      solar|panels turning sunlight into power;energy from the sun;eight planets around the sun|solar means of or from the sun; renewable means it never runs out|solar 是太阳的；renewable 是可再生的|renewable=renewable means energy that never runs out, from wind or water too, not only of the sun=renewable 是永不枯竭的能源，也包括风和水，不只是太阳;sustainable=sustainable means able to go on without harm, not of or from the sun=sustainable 是能长期持续而无害，不是“太阳的”|so · lar|-ar at the end: solar energy · solar system|结尾是 -ar
      renewable|wind and sun that never run out;coal that will run out one day;wind, water and sun for electricity|renewable energy never runs out; solar energy comes only from the sun|renewable 能源永不枯竭；solar 只来自太阳|sustainable=sustainable is a way of doing things that can go on, not the energy itself that never runs out=sustainable 是能长期进行的做法，不是永不枯竭的能源本身;solar=solar means only from the sun, not from wind and water too=solar 只来自太阳，不包括风和水|re · new · a · ble|renew + -able|renew 加 -able
      electricity|lights turned off to save it;lights and fridge not working after a storm;power from sunlight|electricity is the power that makes lights and machines work; gas is burned for heat|electricity 是电；gas 是燃气|gas=gas is burned for cooking and heat, not the power that makes lights and fridges work=gas 是用来做饭取暖的燃气，不是让灯和冰箱运转的电;fuel=fuel is something burned for power, not the power that comes out of solar panels=fuel 是燃烧的燃料，不是太阳能板发出的电|e · lec · tric · i · ty|electric + -ity; c said like *s*|electric 加 -ity，c 读作 *s*
      container|rice kept dry with a lid;food at the shop without packaging;two liters of water|a container is for keeping things in; a bin is for trash|container 是容器；bin 是垃圾桶|bin/bins=bin is for trash you throw away, not for keeping food in=bin 是扔垃圾的，不是保存食物的;compost/composts=compost is rotting plant waste, not something you keep food in=compost 是腐烂的植物废料，不是存放食物的东西|con · tain · er|contain + -er|contain 加 -er
      reuse|the same bags back to the shop;jam jars kept as they were for pens;bottles used as vases|to reuse is to use the same thing again; to recycle is to make it into something new|reuse 是原样再用；recycle 是回收再造|recycle/Recycle/recycled/recycling=recycle means to make old things into new ones, not to use the same thing again as it is=recycle 是把旧物再造成新东西，不是原样再用;waste/Waste/wasted/wasting=waste means to use too much or throw away, the opposite of using again=waste 是浪费、扔掉，正好和再用相反|re · use|re- + use, said *ree-YOOZ*|re- 加 use
      carbon|carbon dioxide from planes;what trees store in their wood;a city's emissions|carbon is a chemical in coal and living things; oxygen is the gas we breathe|carbon 是碳；oxygen 是氧气|oxygen=oxygen is the gas we breathe in, not what trees take out of the air and store=oxygen 是我们吸入的气体，不是树从空气中吸收储存的东西;gas/gases=gas is anything like air, not the one chemical that trees store in wood=gas 是像空气一样的东西，不是树储存在木头里的那种元素|car · bon|carbon dioxide · carbon footprint|carbon dioxide 是二氧化碳
      emission|gas out of car pipes;gas factories send into the air;gas we send into the air|an emission is gas sent out into the air; a footprint is the total your life sends out|emission 是排放物；footprint 是总量足迹|footprint/footprints=footprint is the total carbon a person's life causes, not the gas that comes out of a pipe=footprint 是一个人生活造成的碳总量，不是管子里排出的气体;bin/bins=bin is a container for trash, not gas in the air=bin 是垃圾桶，不是空气中的气体|e · mis · sion|emit + -ssion|emit 变 emission，双写 s
      footprint|marks in the snow;a carbon footprint from flying;a muddy mark on the floor|a footprint is a mark left by a foot, or the carbon a person's life causes|footprint 是脚印或碳足迹|emission/emissions=emission is gas sent into the air, not a mark left by a foot=emission 是排放的气体，不是脚留下的印子;bin/bins=bin is a container for trash, not a mark on the ground=bin 是垃圾桶，不是地上的印子|foot · print|carbon footprint · leave footprints|carbon footprint 是“碳足迹”
      sustainable|ways of farming;fish that will not run out;years of travel without harm|sustainable means able to go on for a long time without harm; toxic means poisonous|sustainable 是可持续的；toxic 是有毒的|renewable=renewable is energy that never runs out, not a way of farming or travel that goes on without harm=renewable 是永不枯竭的能源，不是无害持续的耕种或出行方式;toxic=toxic means poisonous, the opposite of not harming the environment=toxic 是有毒的，正好和不伤害环境相反|sus · tain · a · ble|sustain + -able|sustain 加 -able
      compost|vegetable waste rotting into soil food;fruit and vegetable waste;grandma's garden plants|compost is rotting plant waste that feeds soil; a landfill is where trash is buried|compost 是堆肥；landfill 是垃圾填埋场|bin=bin is a container for trash, not rotting waste that feeds soil=bin 是垃圾桶，不是喂养土壤的腐烂废物;landfill=landfill is a place where trash is buried, not food for garden plants=landfill 是填埋垃圾的地方，不是园子植物的养料|com · post|*compost* is not a *post*; stress on *COM*|重音在 *COM*
    `,
  },
});

const change = vocabularyTopic({
  id: "b1-words-change",
  title: t("Damage and Rescue", "破坏和救援"),
  summary: t(
    "Disappearing, destroying and decreasing; threats, crises and impacts; rescuing; erupting and escaping.",
    "消失、摧毁和减少；威胁、危机和冲击；营救；喷发和逃脱。",
  ),
  intro: t(
    "When the volcano **erupted**, it **destroyed** the village, but most people **escaped** and soldiers **rescued** the rest. The **impact** of the **crisis** lasted for years. These words help you talk about disasters and how people survive them.",
    "火山 **erupted**（喷发）时 **destroyed**（摧毁）了村庄，但大多数人 **escaped**（逃了出来），其余的人被士兵 **rescued**（救出）。这场 **crisis**（危机）的 **impact**（影响）持续了好多年。这些词帮你谈论灾难和人们怎样挺过去。",
  ),
  prerequisites: ["b1-words-environment"],
  words: [
    word(
      "disappear disappears disappeared disappearing",
      "to stop being seen; to stop existing",
      "消失",
      "The sun {disappeared} behind a cloud, and it got dark.|appeared grew | Many forests are {disappearing} as people cut down the trees.|appearing growing | My keys have {disappeared}. Have you seen them?|appeared grown",
      "appear grow",
    ),
    word(
      "destroy destroys destroyed destroying",
      "to damage something so badly that it cannot be used or repaired",
      "摧毁；破坏",
      "The earthquake {destroyed} the old bridge so badly that nothing was left.|rescued built | Pollution is {destroying} the coral reefs, and soon nothing will be left of them.|rescuing building | The fire {destroyed} everything in the house.|rescued built",
      "rescue build",
    ),
    word(
      "decrease decreases decreased decreasing",
      "to become less or smaller",
      "减少；降低",
      "The number of tigers has {decreased} a lot: there are far fewer than before.|risen increased | Prices {decrease} after the holidays, so things get cheaper. | Our energy use is {decreasing} every year, as we use less and less.|rising increasing",
      "rise increase",
    ),
    word(
      "threat threats",
      "something that might cause harm",
      "威胁",
      "Pollution is a {threat} to wildlife that might harm many animals. | Climate change is the biggest {threat} to the planet: it could cause great harm in the future. | Rising seas are a {threat} to coastal towns that could one day flood them.",
      "crisis disaster",
    ),
    word(
      "crisis crises",
      "a very difficult or dangerous time",
      "危机",
      "The country is in an economic {crisis}, a difficult time when many people have lost their jobs. | Leaders met to talk about the climate {crisis}. | The government has dealt with many {crises}, long and difficult times for the country.|disasters threats",
      "disaster threat",
    ),
    word(
      "impact impacts",
      "a strong effect",
      "影响；冲击",
      "Plastic has a terrible {impact} on sea life. | What is the {impact} of tourism on the island? | We studied the {impacts} that climate change has already had.|threats crises",
      "threat crisis",
    ),
    word(
      "rescue rescues rescued rescuing",
      "to save someone or something from danger",
      "营救；救援",
      "Firefighters {rescued} a family from the burning house.|survived destroyed | The boat's crew was {rescued} by a helicopter after two days at sea.|survived destroyed | They work to {rescue} animals from the floods.",
      "survive destroy",
    ),
    word(
      "erupt erupts erupted erupting",
      "of a volcano, to throw out fire, hot rock and smoke suddenly",
      "（火山）喷发",
      "The volcano {erupted} last night, and hot rock ran down its sides.|decreased disappeared | When a volcano {erupts}, people nearby must leave their homes.|decreases rescues | Nobody can say exactly when the volcano will {erupt} again.",
      "decrease rescue",
    ),
    word(
      "escape escapes escaped escaping",
      "to get away from a place or a danger",
      "逃脱；逃跑",
      "The bird {escaped} from its cage and flew out of the window.|destroyed decreased | Everyone {escaped} from the burning house before the roof fell.|decreased rescued | He tried to {escape}, but the door was locked.",
      "decrease rescue",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Escape* goes with *from*, *rescue* goes with a person and *from*, and *impact* goes with *on*: *an impact on our lives*. Look at the small words around the gap.",
        "*escape* 搭配 *from*，*rescue* 后接人再接 *from*，*impact* 搭配 *on*：*an impact on our lives*。看空格前后的小词。",
      ),
      meaning: t(
        "To *escape* is to get away yourself, and to *rescue* is to save someone else. To *destroy* is to break completely, and to *decrease* is to become less.",
        "*escape* 是自己逃走，*rescue* 是救别人。*destroy* 是彻底毁坏，*decrease* 是变少。",
      ),
      spell: t(
        "*Crisis* becomes *crises* in the plural. *Erupt* has one r, and *escape* starts with es-, not ex-.",
        "*crisis* 的复数是 *crises*。*erupt* 只有一个 r；*escape* 以 es- 开头，不是 ex-。",
      ),
    },
    notes: `
      disappear|the sun behind a cloud;forests where trees are cut down;keys nobody can find|to disappear is to stop being seen or stop existing; to appear is to start being seen|disappear 是消失；appear 是出现|appear/appeared/appearing=appear means to start to be seen, the opposite of stopping being seen=appear 是出现，正好和消失相反;grow/grew/growing/grown=grow means to get bigger, not to stop being seen=grow 是变大，不是消失|dis · ap · pear|dis- + appear: one s, double p|dis- 加 appear：一个 s，双写 p
      destroy|an old bridge with nothing left;coral reefs with nothing left soon;everything in the house|to destroy is to damage something so badly it cannot be repaired; to build is to make it|destroy 是摧毁；build 是建造|rescue/rescued/rescuing=rescue means to save from danger, not to damage something badly=rescue 是救出，不是严重损坏;build/built/building=build means to make something, the opposite of damaging it so nothing is left=build 是建造，正好和摧毁相反|de · stroy|destroy, destroyed: oy keeps the y|oy 保留 y
      decrease|far fewer tigers than before;cheaper things after the holidays;less and less energy every year|to decrease is to become less; to increase is to become more|decrease 是减少；increase 是增加|rise/risen/rising=rise means to go up, the opposite of becoming less=rise 是上升，正好和减少相反;increase/increased/increasing=increase means to become more, the opposite of becoming less=increase 是增加，正好和减少相反|de · crease|de- + crease; *increase* is the opposite|de- 加 crease；反义词 *increase*
      threat|harm that might come to many animals;great harm in the future;seas that could one day flood towns|a threat is harm that might come; a disaster is harm that has already happened|threat 是可能的危害；disaster 是已发生的灾难|crisis=crisis is a difficult time that is happening now, not harm that might come later=crisis 是正在经历的困难时期，不是将来可能的危害;disaster=disaster is terrible damage that has already happened, not something that might happen=disaster 是已经发生的严重破坏，不是可能发生的事|threat|th said as in *think*, ea said like *e*|th 读 *think* 的音，ea 读短 e
      crisis|lost jobs in a difficult time;climate leaders meeting;long and difficult times for a country|a crisis is a difficult or dangerous time; a disaster is one terrible event|crisis 是危机时期；disaster 是一次灾难|disaster/disasters=disaster is one terrible event such as an earthquake, not a long difficult time=disaster 是一次可怕的事件，比如地震，不是一段漫长的困难时期;threat/threats=threat is harm that might come, not a difficult time already here=threat 是可能到来的危害，不是已经到来的困难时期|cri · sis|one crisis, two crises|单数 crisis，复数 crises
      impact|plastic and sea life;tourism on the island;climate change already felt|an impact is a strong effect; a threat is something that might cause harm|impact 是强烈的影响；threat 是威胁|threat/threats=threat is something that might cause harm later, not an effect something has had=threat 是将来可能的危害，不是已经产生的影响;crisis/crises=crisis is a difficult time, not the effect one thing has on another=crisis 是困难时期，不是一件事对另一件事的影响|im · pact|have an impact on something|have an impact on…，用 on
      rescue|a family from a burning house;a crew taken by helicopter;animals from floods|to rescue is to save someone from danger; to survive is to stay alive yourself|rescue 是营救；survive 是幸存|survive/survived=survive means to stay alive yourself, not to save someone else=survive 是自己活下来，不是救别人;destroy/destroyed=destroy means to damage badly, the opposite of saving=destroy 是摧毁，正好和拯救相反|res · cue|rescue someone from something|rescue sb from…
      erupt|hot rock down its sides;people leaving their homes;when it will happen again|to erupt is for a volcano to throw out fire and rock; to decrease is to become less|erupt 是喷发；decrease 是减少|decrease/decreased/decreases=to decrease is to become less, not to throw out hot rock=decrease 是减少，不是喷出岩浆;disappear/disappeared=to disappear is to go where nobody can see, not to throw out fire and rock=disappear 是消失，不是喷发;rescue/rescues=to rescue is to save someone, which a volcano does not do=rescue 是营救，火山不会救人|a volcano erupts · erupt again|*erupt* has one r and ends in -upt, like *interrupt*|*erupt* 只有一个 r，以 -upt 结尾，和 *interrupt* 一样
      escape|a bird out of its cage;people out of a burning house;a locked door|to escape is to get away; to rescue is to save someone else|escape 是逃脱；rescue 是营救|destroy/destroyed=to destroy is to break something completely, not to fly away from a cage=destroy 是摧毁，不是飞出笼子;decrease/decreased=to decrease is to become less, not to get away from a place=decrease 是减少，不是逃离;rescue/rescued=to rescue is to save someone else, and it needs a person after it=rescue 是救别人，后面要接被救的人|escape from · try to escape|*escape* starts with es-, not ex-|*escape* 以 es- 开头，不是 ex-
    `,
  },
});

const action = vocabularyTopic({
  id: "b1-words-taking-action",
  title: t("Taking Action", "采取行动"),
  summary: t(
    "Campaigns, protests and petitions; bans; persuading; movements and attempts; awareness and responsibility.",
    "运动、抗议和请愿；禁令；说服；社会运动和尝试；意识和责任。",
  ),
  intro: t(
    "Our town started a **campaign**: we wrote a **petition**, held a **protest** and finally **persuaded** the mayor to **ban** plastic bags on our third **attempt**. These words help you talk about how a **movement** of people works together to change things.",
    "我们镇发起了一场 **campaign**（运动）：我们写了 **petition**（请愿书），举行了 **protest**（抗议），在第三次 **attempt**（尝试）时终于 **persuaded**（说服）镇长 **ban**（禁止）塑料袋。这些词帮你谈论一群人如何结成 **movement**（运动），共同改变事情。",
  ),
  prerequisites: ["a2-words-community-actions"],
  words: [
    word(
      "campaign campaigns",
      "a planned set of activities to reach a goal, such as changing a law",
      "运动；宣传活动",
      "The students started a {campaign} of posters, talks and meetings to save the old park. | The {campaign} against plastic bags, with months of planned events, was a big success. | She has run several {campaigns} for clean water, each planned over many months.|protests petitions",
      "protest petition",
    ),
    word(
      "protest protests protested protesting",
      "to say or show strongly that you do not agree with something; a public event that does this",
      "抗议",
      "Thousands of people {protested} in the streets against the new airport.|encouraged persuaded | There was a noisy {protest} outside the town hall, with people shouting and holding signs.|petition ban | They are {protesting} in the streets about the cuts to schools.|encouraging persuading",
      "encourage persuade",
    ),
    word(
      "petition petitions",
      "a written request signed by many people, asking someone in power to do something",
      "请愿书",
      "Over 5,000 people signed the {petition}. | We sent a {petition} with 300 names on it to the mayor, asking for a new bike path. | Online {petitions} are easy to start: people just add their names.|campaigns protests",
      "campaign protest",
    ),
    word(
      "ban bans banned banning",
      "to say officially that something must not be done or used; an order that does this",
      "禁止；禁令",
      "The city {banned} cars from the center, so now people must walk or cycle.|encouraged allowed | Smoking is {banned} in restaurants: you can get a fine for it.|encouraged allowed | There's a {ban} on fishing in this lake, so nobody may fish here.|protest petition",
      "encourage allow",
    ),
    word(
      "persuade persuades persuaded persuading",
      "to make someone agree to do something by giving reasons",
      "说服",
      "After an hour of good reasons, I {persuaded} my parents to let me go to the concert, though they had said no.|encouraged banned | Can you {persuade} him to come with us? Give him a good reason. | She's trying to {persuade} the school to stop using plastic cups by explaining the harm they do.",
      "encourage ban",
    ),
    word(
      "awareness",
      "knowing about something and thinking it is important",
      "意识；认识",
      "The campaign raised {awareness} of plastic in the ocean. | There is little {awareness} of the problem: most people don't even know about it. | Public {awareness} of climate change is growing: more people know about it.",
      "responsibility action",
    ),
    word(
      "responsibility responsibilities",
      "something that it is your job or your duty to do",
      "责任",
      "It's everyone's {responsibility} to look after the planet. | Taking care of a pet is a big {responsibility}: it's your job to feed it every day. | Parents have many {responsibilities}, such as keeping their children safe.|actions campaigns",
      "awareness action",
    ),
    word(
      "attempt attempts attempted attempting",
      "a try; to try to do something hard",
      "尝试；试图",
      "On his third {attempt}, he passed the driving test. | She {attempted} to climb the mountain, but the weather was too bad.|banned persuaded | They made no {attempt} to help us.",
      "petition ban",
    ),
    word(
      "movement movements",
      "moving; a group of people working together to change something",
      "动作；运动（社会运动）",
      "I saw a small {movement} in the grass: it was a snake. | The women's {movement} fought for the right to vote. | Doctors watch the {movements} of the baby's arms and legs.|awarenesses responsibilities",
      "awareness responsibility",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Encourage* and *persuade* both move people to act, but you *encourage* someone by giving them confidence, and you *persuade* someone who did not agree by giving reasons. Look for "reasons" and a change of mind, or for words like "you can do it".',
        "*encourage* 和 *persuade* 都让人去做事，但 *encourage* 是给人信心，*persuade* 是用理由说服原本不同意的人。留意 “reasons” 和改变主意，还是 “you can do it” 这类话。",
      ),
      meaning: t(
        "A *petition* is not a *protest*: a *petition* is a written request with many names on it, and a *protest* is people showing in public that they disagree. Check whether the meaning is something written or an event.",
        "*petition* 不是 *protest*：*petition* 是许多人签名的书面请求，*protest* 是人们公开表示反对。看释义说的是书面的东西还是一次活动。",
      ),
      spell: t(
        "*Campaign* ends in a silent g: cam-**paign**, and *movement* keeps the e of *move*: move-ment.",
        "*campaign* 结尾的 g 不发音：cam-**paign**；*movement* 保留 *move* 的 e：move-ment。",
      ),
    },
    notes: `
      campaign|posters, talks and meetings to save a park;months of planned events against plastic bags;clean-water work planned over months|a campaign is a planned set of activities over time; a protest is one public event|campaign 是有计划的系列活动；protest 是一次公开抗议|protest/protests=protest is one event of people showing they disagree, not months of planned activities=protest 是一次表示反对的活动，不是几个月的系列计划;petition/petitions=petition is one written request with names, not a set of events over time=petition 是一份签名请求书，不是长期的一系列活动|cam · paign|a silent g: cam-paign, said like *pain*|g 不发音，-paign 读作 *pain*
      protest|thousands in the streets against an airport;shouting and signs outside the town hall;cuts to schools|to protest is to show in public that you disagree; to persuade is to change someone's mind with reasons|protest 是抗议；persuade 是说服|encourage/encouraged/encouraging=encourage means to give someone confidence, not to show in public that you disagree=encourage 是给人信心，不是公开表示反对;persuade/persuaded/persuading=persuade means to change someone's mind with reasons, not to shout in the streets against something=persuade 是用理由说服人，不是上街反对;petition=petition is a written request with names, not people shouting outside=petition 是签名请求书，不是外面喊口号的人;ban=ban is an order that says something is not allowed, not people shouting in public=ban 是禁令，不是公开喊口号的人群|pro · test|the noun is said *PRO-test*, the verb *pro-TEST*|名词重音在前，动词重音在后
      petition|5,000 names signed;300 names sent to the mayor;names added online|a petition is a written request signed by many people; a protest is people showing anger in public|petition 是请愿书；protest 是抗议活动|campaign/campaigns=campaign is a set of planned activities, not one paper with names on it=campaign 是一系列计划的活动，不是一张签名纸;protest/protests=protest is people showing in public that they disagree, not a paper people sign=protest 是公开表示反对，不是人们签字的纸|pe · ti · tion|sign a petition|sign a petition 是“签请愿书”
      ban|cars out of the center;a fine for smoking in restaurants;fishing that nobody may do|to ban is to say officially that something must not be done; to allow is to let it happen|ban 是禁止；allow 是允许|encourage/encouraged=encourage means to make something more likely, the opposite of saying it must not be done=encourage 是鼓励，正好和禁止相反;allow/allowed=allow means to let something happen, the opposite of saying it must not happen=allow 是允许，正好和禁止相反;protest=protest is people showing they disagree, not an order that says no=protest 是表示反对的人群，不是禁令;petition=petition is a request with names, not an order that says no=petition 是签名请求，不是禁令|ban|ban, banned, banning: double n|banned、banning 双写 n
      persuade|an hour of reasons for parents who had said no;a good reason to come with us;explaining the harm of plastic cups|to persuade is to change someone's mind with reasons; to encourage is to give them confidence|persuade 是说服；encourage 是鼓励|encourage/encouraged=encourage means to give someone confidence to do what they want, not to change a "no" into a "yes" with reasons=encourage 是给人信心，不是用理由把“不”变成“好”;ban/banned=ban means to say something must not be done, not to get someone to agree=ban 是禁止，不是让人同意|per · suade|ua said like *way*: per-SWADE|ua 读作 *way*
      awareness|plastic in the ocean;people who don't know about a problem;more people knowing about climate change|awareness is knowing about something; responsibility is your duty to do something|awareness 是意识、认识；responsibility 是责任|responsibility=responsibility is your duty to do something, not knowing about a problem=responsibility 是该尽的责任，不是知道某个问题;action=action is doing something, not knowing about it=action 是采取行动，不是知道这件事|a · ware · ness|aware + -ness; raise awareness|aware 加 -ness；raise awareness
      responsibility|looking after the planet;feeding a pet every day;keeping children safe|a responsibility is your job or duty; awareness is knowing about something|responsibility 是责任；awareness 是意识|awareness=awareness is knowing about something, not your duty to do it=awareness 是知道某事，不是你的职责;action/actions=action is something you do, not a duty you have=action 是做的事，不是你承担的职责;campaign/campaigns=campaign is a set of planned events, not a duty=campaign 是系列活动，不是职责|re · spon · si · bil · i · ty|responsible: -ible becomes -ibility|responsible 的 -ible 变 -ibility
      attempt|a driving test passed the third time;a mountain and bad weather;no help for us|an attempt is a try; a petition is a letter many people sign to ask for change|attempt 是尝试；petition 是请愿书|petition=a petition is a letter many people sign, not a try at a driving test=petition 是请愿书，不是考驾照的一次尝试;ban=a ban is a rule that stops something, not a try=ban 是禁令，不是一次尝试;banned=to ban is to say something is not allowed, which cannot be done to a mountain climb by yourself=ban 是禁止，不是自己去尝试;persuaded=to persuade is to make someone agree, and it needs a person after it=persuade 是说服，后面要接人|make an attempt · attempt to do|*attempt* has double t at the start: at · tempt|*attempt* 开头 t 双写：at · tempt
      movement|a snake in the grass;women fighting for the vote;a baby's arms and legs|a movement is moving, or people working together for change; awareness is knowing about something|movement 是动作或社会运动；awareness 是意识|awareness/awarenesses=awareness is knowing about a problem, and you cannot see it in the grass=awareness 是意识，草丛里看不见;responsibility/responsibilities=a responsibility is a duty, not moving your arms and legs=responsibility 是责任，不是手脚的动作|a small movement · a movement for|*movement* keeps the e of *move*: move · ment|*movement* 保留 *move* 的 e：move · ment
    `,
  },
});

const weather = vocabularyTopic({
  id: "b1-words-weather-and-climate",
  title: t("Weather and Climate", "天气和气候"),
  summary: t(
    "Forecasts; humid and mild days; heatwaves, hurricanes and tornadoes; earthquakes, volcanoes and tsunamis; rainfall, breezes and showers.",
    "天气预报；潮湿和温和的天气；热浪、飓风和龙卷风；地震、火山和海啸；降雨量、微风和阵雨。",
  ),
  intro: t(
    "The **forecast** warned of a **heatwave** and **humid** air, then a **hurricane** off the coast, while news came of an **earthquake** and a **tsunami** far away. These words help you describe weather, from a gentle **breeze** to the strongest storms.",
    "**forecast**（预报）先说有 **heatwave**（热浪）和 **humid**（潮湿的）空气，接着海上来了 **hurricane**（飓风），远方又传来 **earthquake**（地震）和 **tsunami**（海啸）的消息。这些词帮你描述天气，从轻柔的 **breeze**（微风）到最猛烈的风暴。",
  ),
  prerequisites: ["a2-words-weather-2"],
  words: [
    word(
      "forecast forecasts",
      "a statement of what the weather will probably be like",
      "预报",
      "The weather {forecast} says it will rain tomorrow. | Check the {forecast} on TV before you go sailing tomorrow. | The {forecast} was wrong: it said rain, but it was sunny all day.",
      "rainfall shower",
    ),
    word(
      "humid",
      "(of the air) warm and wet",
      "潮湿的",
      "It's hot and {humid} in Hong Kong in summer, and the air feels wet. | {Humid} weather, when the air is warm and wet, makes me feel sticky and tired.|Mild Dry | The air in the rainforest is very {humid}.",
      "mild dry",
    ),
    word(
      "mild milder mildest",
      "not too hot or too cold; not strong",
      "温和的；轻微的",
      "We had a {mild} winter, not too cold, with very little snow. | Winters are {milder} by the sea than in the mountains, so people go there to escape the cold.|colder wetter | I have a {mild} cold, nothing serious.",
      "humid cold",
    ),
    word(
      "heatwave heatwaves",
      "a period of very hot weather",
      "热浪",
      "During the {heatwave}, temperatures reached 40°C. | {Heatwaves} are dangerous for old people because of the great heat.|Droughts Hurricanes | Nobody went out in the {heatwave}: it was far too hot.",
      "drought hurricane",
    ),
    word(
      "hurricane hurricanes",
      "a storm with very strong winds, which starts over the sea",
      "飓风",
      "The {hurricane} came in from the sea with huge winds and destroyed hundreds of houses on the coast. | {Hurricanes}, storms that start over the warm sea, usually hit the area in autumn.|Tornadoes Tsunamis | The {hurricane}, a storm hundreds of kilometers wide that began over the ocean, had winds of 200 kilometers an hour.",
      "tornado tsunami",
    ),
    word(
      "tornado tornadoes",
      "a strong wind that turns very fast in a circle and moves across the land",
      "龙卷风",
      "The {tornado}, a narrow spinning wind, lifted cars into the air. | {Tornadoes} are common in the middle of the USA, far from the sea.|Hurricanes Earthquakes | We hid in the basement when the spinning {tornado} came across the fields.",
      "hurricane earthquake",
    ),
    word(
      "volcano volcanoes",
      "a mountain with a hole at the top that fire and hot rock can come out of",
      "火山",
      "The {volcano} erupted and covered the town in ash. | In Iceland you can see many {volcanoes} with smoke coming out of their tops.|earthquakes tsunamis | We climbed to the top of an old {volcano}.",
      "earthquake tsunami",
    ),
    word(
      "tsunami tsunamis",
      "a very large wave caused by an earthquake under the sea",
      "海啸",
      "The {tsunami}, a huge wave from the sea, washed away whole villages. | Earthquakes under the sea can cause {tsunamis}, huge waves that hit the coast.|hurricanes earthquakes | {Tsunamis}, giant waves, can travel across the ocean very fast.|Hurricanes Earthquakes",
      "hurricane earthquake",
    ),
    word(
      "rainfall",
      "the amount of rain that falls in a place",
      "降雨量",
      "The area gets very little {rainfall}. | {Rainfall} has been low this year: only 200 millimeters of rain.|Shower Forecast | Heavy {rainfall} for a whole month caused floods in the north.",
      "shower forecast",
    ),
    word(
      "breeze breezes",
      "a light, gentle wind",
      "微风",
      "A light, cool {breeze} came from the sea. | The leaves moved gently in the {breeze}. | Gentle {breezes} kept us cool.|hurricanes showers",
      "hurricane shower",
    ),
    word(
      "greenhouse",
      "describing gases, such as carbon dioxide, that trap heat around the earth; a glass building for growing plants",
      "温室（的）",
      "Carbon dioxide is a {greenhouse} gas. | {Greenhouse} gases trap heat in the atmosphere. | She grows tomatoes in a {greenhouse} behind her house.|warehouse glacier",
      "warehouse glacier",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Hurricane* and *tornado* are both terrible winds, but a *hurricane* is a huge storm that starts over the sea, and a *tornado* is a narrow spinning wind that moves across the land. Look for the sea and the coast, or for fields and a spinning column.",
        "*hurricane* 和 *tornado* 都是可怕的风，但 *hurricane* 是在海上形成的巨大风暴，*tornado* 是在陆地上移动的狭窄旋转风。留意句中是海和海岸，还是田野和旋转的风柱。",
      ),
      meaning: t(
        "*Rainfall* is not one short rain: that is a *shower*. *Rainfall* is the amount of rain that falls in a place over a time. Check whether the meaning is an amount or one short rain.",
        "*rainfall* 不是一阵短雨，那是 *shower*。*rainfall* 是一个地方一段时间内的降雨量。看清释义说的是数量，还是一阵短雨。",
      ),
      spell: t(
        "*Tornado* and *volcano* add -es for more than one, *tornadoes*, *volcanoes*, but *tsunami* starts with a t that is not said.",
        "*tornado* 和 *volcano* 的复数加 -es：*tornadoes*、*volcanoes*；*tsunami* 开头的 t 不发音。",
      ),
    },
    notes: `
      forecast|rain tomorrow;TV before sailing;a wrong prediction of rain|a forecast says what the weather will probably be; rainfall is how much rain fell|forecast 是预报；rainfall 是降雨量|rainfall=rainfall is the amount of rain that falls, not a statement about what weather will come=rainfall 是降下的雨量，不是对将来天气的说法;shower=shower is a short rain, not what the TV says will happen=shower 是一阵短雨，不是电视上预告的天气|fore · cast|fore- + cast; the weather forecast|fore- 加 cast
      humid|hot, wet air in Hong Kong;warm, wet air that makes you sticky;the rainforest|humid means warm and wet; dry means with no water in the air|humid 是潮湿闷热；dry 是干燥|mild/Mild=mild means not too hot or cold, not warm and wet=mild 是不冷不热，不是湿热;dry/Dry=dry means with little water in the air, the opposite of wet=dry 是干燥的，正好和潮湿相反|hu · mid|the noun is *humidity*|名词是 *humidity*
      mild|a winter that was not too cold;winters by the sea where people escape the cold;a cold that is nothing serious|mild means not too hot, not too cold, or not strong; cold means low in temperature|mild 是温和、轻微；cold 是寒冷|humid=humid means warm and wet, not gentle or not serious=humid 是湿热，不是温和或轻微;cold/colder=cold means low in temperature, not gentle and not too cold=cold 是寒冷，不是温和;wetter=wetter means with more rain, not less cold=wetter 是更潮湿多雨，不是更暖和|mild|mild, milder, mildest|比较级 milder，最高级 mildest
      heatwave|40°C;danger to old people from heat;far too hot to go out|a heatwave is a period of very hot weather; a drought is a long time without rain|heatwave 是热浪；drought 是干旱|drought/Droughts=drought is a long time without rain, not very hot days=drought 是长期无雨，不是酷热的日子;hurricane/Hurricanes=hurricane is a storm with strong winds, not hot weather=hurricane 是强风暴，不是炎热天气|heat · wave|heat + wave; also written *heat wave*|heat 加 wave
      hurricane|huge winds from the sea onto the coast;storms over the warm sea;a storm hundreds of kilometers wide from the ocean|a hurricane starts over the sea and is huge; a tornado is narrow and moves over land|hurricane 在海上形成，范围巨大；tornado 狭窄，在陆地移动|tornado/Tornadoes=tornado is a narrow spinning wind over land, not a huge storm from the sea=tornado 是陆地上狭窄的旋风，不是来自海上的巨大风暴;tsunami/Tsunamis=tsunami is a giant wave, not a storm of wind=tsunami 是巨浪，不是风暴|hur · ri · cane|double r: hur-ri-cane|双写 r
      tornado|a narrow spinning wind lifting cars;the middle of the USA far from the sea;spinning wind across the fields|a tornado is a narrow spinning wind over land; a hurricane is a huge storm from the sea|tornado 是陆上龙卷风；hurricane 是海上飓风|hurricane/Hurricanes=hurricane is a huge storm that starts over the sea, not a narrow spinning wind over fields=hurricane 是海上形成的巨大风暴，不是田野上狭窄的旋风;earthquake/Earthquakes=earthquake is the ground shaking, not a wind=earthquake 是地面震动，不是风|tor · na · do|tornadoes with -es|复数 tornadoes
      volcano|ash covering a town;smoke from mountaintops in Iceland;a climb to the top of an old one|a volcano is a mountain that fire and hot rock come out of; an earthquake is the ground shaking|volcano 是火山；earthquake 是地震|earthquake/earthquakes=earthquake is the ground shaking, not a mountain with smoke and fire coming out of its top=earthquake 是地面震动，不是顶上冒烟喷火的山;tsunami/tsunamis=tsunami is a giant wave, not a mountain=tsunami 是巨浪，不是山|vol · ca · no|volcanoes with -es|复数 volcanoes
      tsunami|a huge wave washing away villages;a wave caused by an earthquake under the sea;giant waves across the ocean|a tsunami is a giant wave caused by an earthquake; a hurricane is a storm of wind|tsunami 是海啸巨浪；hurricane 是飓风|hurricane/hurricanes/Hurricanes=hurricane is a storm of strong winds, not a giant wave caused by an earthquake=hurricane 是强风暴，不是地震引起的巨浪;earthquake/earthquakes/Earthquakes=earthquake is shaking ground that can cause the wave, not the wave itself=earthquake 是引起巨浪的地震，不是巨浪本身|tsu · na · mi|a silent t at the start: *soo-NAH-mee*|开头 t 不发音
      rainfall|very little in a dry area;200 millimeters of rain this year;a whole month that caused floods|rainfall is the amount of rain in a place; a shower is one short rain|rainfall 是降雨量；shower 是阵雨|shower/Shower=shower is one short rain, not the amount of rain over months=shower 是一阵短雨，不是几个月的雨量;forecast/Forecast=forecast says what weather will come, not how much rain has fallen=forecast 是预报将来的天气，不是已经下了多少雨|rain · fall|rain + fall, no plural|rain 加 fall，没有复数
      breeze|a light, cool wind from the sea;leaves moving gently;gentle winds that kept us cool|a breeze is a light, gentle wind; a hurricane is a terrible storm|breeze 是微风；hurricane 是飓风|hurricane/hurricanes=hurricane is a terrible storm with huge winds, not a light gentle wind=hurricane 是带狂风的可怕风暴，不是轻柔的风;shower/showers=shower is a short rain, not a light wind=shower 是一阵短雨，不是微风|breeze|ee said long, and z said like z|ee 读长音
      greenhouse|carbon dioxide as a kind of gas;gases trapping heat in the atmosphere;tomatoes grown in a building behind a house|a greenhouse gas traps heat around the earth; a glacier is a mass of ice|greenhouse 气体在地球周围吸住热量；glacier 是一大片冰|warehouse=warehouse is a big building for storing goods, not a glass house for plants or a word for heat-trapping gases=warehouse 是存放货物的大仓库，不是种植物的玻璃房，也不用来形容吸热气体;glacier=glacier is a huge mass of slow-moving ice, not a glass building or a kind of gas=glacier 是缓慢移动的巨大冰体，不是玻璃房，也不是一类气体|green · house|green + house, written as one word|green + house，合写成一个词
    `,
  },
});

const materials = vocabularyTopic({
  id: "b1-words-waste",
  title: t("Materials and Waste", "材料和废弃物"),
  summary: t(
    "Cardboard, aluminum and rubber; packaging; toxic waste; dumping and landfills; sewage; leaks and spills; poison and smoke.",
    "纸板、铝和橡胶；包装；有毒废物；倾倒和垃圾填埋场；污水；泄漏和溢出；毒药和烟。",
  ),
  intro: t(
    "**Cardboard** boxes, **aluminum** cans and plastic **packaging** can be recycled, but **toxic** waste, **sewage** and oil **spills** **poison** rivers, and most trash still goes to **landfill**. These words help you talk about what we throw away and where it goes.",
    "**cardboard**（硬纸板）箱、**aluminum**（铝）罐和塑料 **packaging**（包装）都能回收，但 **toxic**（有毒的）废物、**sewage**（污水）和石油 **spills**（泄漏）会 **poison**（毒害）河流，大部分垃圾仍被送去 **landfill**（填埋场）。这些词帮你谈论我们扔掉了什么、它们去了哪里。",
  ),
  prerequisites: ["a2-words-materials", "b1-words-environment"],
  words: [
    word(
      "cardboard",
      "thick, stiff paper used for making boxes",
      "硬纸板",
      "We packed the books in brown {cardboard} boxes from the supermarket. | The children cut and glued {cardboard} to make a castle. | {Cardboard}, like paper, is easy to recycle.|Aluminum Rubber",
      "aluminum rubber",
    ),
    word(
      "aluminum",
      "a light, silver-colored metal",
      "铝",
      "Drink cans are made of {aluminum}. | {Aluminum} cans can be melted and recycled again and again.|Rubber Cardboard | Wrap the fish in {aluminum} foil and cook it.",
      "rubber cardboard",
    ),
    word(
      "rubber",
      "a strong material that stretches, used to make tires",
      "橡胶",
      "Car tires are made of {rubber}. | Wear {rubber} boots in the rain to keep your feet dry. | {Rubber} comes from the white liquid of a tree and stretches easily.|Aluminum Cardboard",
      "aluminum cardboard",
    ),
    word(
      "packaging",
      "the boxes, bags and plastic that things are sold in",
      "包装",
      "When we shop, too much {packaging} around the food ends up in the trash. | The shop sells food without plastic {packaging}. | Recycle the {packaging} that the toy came in after you open it.",
      "cardboard litter",
    ),
    word(
      "toxic",
      "poisonous; harmful to people, animals or plants",
      "有毒的",
      "The factory dumped {toxic} waste into the river. | Some plants are {toxic} to cats and can make them very ill. | Don't breathe the smoke: it's {toxic} and can hurt your lungs.",
      "healthy fresh",
    ),
    word(
      "dump dumps dumped dumping",
      "to throw away or leave something somewhere it should not be; a place for trash",
      "倾倒；垃圾场",
      "Someone {dumped} an old sofa in the woods.|spilled leaked | It's against the law to {dump} bags of trash in the river on purpose. | We took the broken fridge to the {dump}.",
      "spill leak",
    ),
    word(
      "landfill landfills",
      "a place where trash is buried under the ground",
      "垃圾填埋场",
      "Most of our trash ends up buried under the ground in {landfill}. | The town's {landfill} is almost full. | Plastic buried in a {landfill} can stay there for hundreds of years.",
      "sewage compost",
    ),
    word(
      "sewage",
      "dirty water and waste from toilets that is carried away in pipes",
      "污水",
      "{Sewage}, dirty water from toilets, was flowing into the sea.|Landfill Poison | The beach was closed because of {sewage} from the town's toilets in the water. | The city built a new {sewage} system of pipes under the streets.",
      "landfill poison",
    ),
    word(
      "leak leaks leaked leaking",
      "(of a liquid or a gas) to come out through a hole; a hole that does this",
      "泄漏；漏",
      "The roof {leaks} through a small hole when it rains.|spills dumps | I can smell a gas {leak} in the kitchen! | Oil was {leaking} from the car through a small hole.|spilling dumping",
      "spill dump",
    ),
    word(
      "spill spills spilled spilling",
      "to let a liquid fall out of its container by accident; an amount that falls out",
      "洒出；溢出",
      "I {spilled} coffee on my homework when I knocked over my cup.|leaked dumped | The oil {spill} from the ship that turned over killed thousands of sea birds. | Be careful not to {spill} the milk.",
      "leak dump",
    ),
    word(
      "poison poisons",
      "something that can kill or harm you if you eat or drink it",
      "毒药；毒物",
      "Some mushrooms contain {poison}. | Keep {poisons} away from children, because they could kill them.|smoke medicines | The farmer used {poison} to kill the rats.",
      "smoke medicine",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Leak* and *spill* both let a liquid out, but a *leak* comes slowly through a hole, and a *spill* happens when liquid falls out of its container by accident. Look for "hole" or for a cup or bottle knocked over.',
        "*leak* 和 *spill* 都是液体流出来，但 *leak* 是从洞里慢慢漏出，*spill* 是容器不小心打翻洒出来。留意 “hole”，还是被打翻的杯子或瓶子。",
      ),
      meaning: t(
        "*Toxic* is an adjective and *poison* is a noun: *toxic* describes something as poisonous, and *poison* is the thing itself. Check whether the meaning names a thing or describes one.",
        "*toxic* 是形容词，*poison* 是名词：*toxic* 形容东西有毒，*poison* 是毒物本身。看清释义是在说一样东西，还是在描述它。",
      ),
      spell: t(
        "*Aluminum* is spelled with -num in American English and *aluminium* with -nium in British English; *cardboard* is one word, card + board.",
        "美式拼写 *aluminum* 以 -num 结尾，英式 *aluminium* 以 -nium 结尾；*cardboard* 是一个词：card 加 board。",
      ),
    },
    notes: `
      cardboard|brown boxes from the supermarket;a castle cut and glued;recycling like paper|cardboard is thick, stiff paper; aluminum is a light metal|cardboard 是硬纸板；aluminum 是铝|aluminum/Aluminum=aluminum is a light silver metal, not thick brown paper=aluminum 是轻的银色金属，不是厚的褐色纸;rubber/Rubber=rubber is a material that stretches, not stiff paper=rubber 是有弹性的材料，不是硬纸|card · board|card + board, one word|card 加 board，写成一个词
      aluminum|drink cans;cans melted and recycled;foil around fish|aluminum is a light silver metal; rubber stretches|aluminum 是铝；rubber 是橡胶|rubber/Rubber=rubber is a soft material that stretches, not a light silver metal=rubber 是有弹性的软材料，不是轻的银色金属;cardboard/Cardboard=cardboard is thick paper, not a metal that can be melted=cardboard 是厚纸，不是能熔化的金属|a · lu · mi · num|aluminum in American English, aluminium in British English|美式 aluminum，英式 aluminium
      rubber|car tires;boots that keep feet dry;the white liquid of a tree that stretches|rubber is a material that stretches; aluminum is a metal|rubber 是橡胶；aluminum 是铝|aluminum/Aluminum=aluminum is a hard light metal, not a material that stretches=aluminum 是硬的轻金属，不是有弹性的材料;cardboard/Cardboard=cardboard is stiff paper, not a material that stretches and keeps water out=cardboard 是硬纸，不是有弹性又防水的材料|rub · ber|double b; British *rubber* is also an eraser|双写 b；英式 *rubber* 也指橡皮
      packaging|what surrounds food when we shop;food sold without plastic around it;what a toy came in|packaging is the boxes, bags and plastic things are sold in; cardboard is one material|packaging 是包装；cardboard 是一种材料|cardboard=cardboard is one material, thick paper, not all the plastic and boxes around things you buy=cardboard 是一种材料，即厚纸，不是商品外的所有塑料和盒子;litter=litter is trash dropped on the ground, not what things are sold in=litter 是扔在地上的垃圾，不是商品的包装|pack · ag · ing|package + -ing, dropping the e; no plural|package 去 e 加 -ing；没有复数
      toxic|waste dumped in a river;plants that make cats ill;smoke that hurts your lungs|toxic means poisonous and harmful; healthy means good for you|toxic 是有毒的；healthy 是健康的|healthy=healthy means good for your body, the opposite of poisonous=healthy 是对身体好，正好和有毒相反;fresh=fresh means new and clean, not poisonous and harmful=fresh 是新鲜干净，不是有毒有害|tox · ic|x said like *ks*|x 读作 *ks*
      dump|an old sofa in the woods;bags of trash in a river on purpose;a broken fridge taken away|to dump is to throw something away where it should not be; to spill is to let a liquid fall by accident|dump 是乱倒、丢弃；spill 是不小心洒出|spill/spilled=spill means to let a liquid fall out by accident, not to leave big things somewhere on purpose=spill 是不小心洒出液体，不是故意丢下大件东西;leak/leaked=leak means a liquid comes out through a hole, not throwing things away=leak 是液体从洞里漏出，不是丢弃东西|dump|*dump* is also the place for trash: the dump|*dump* 也可指垃圾场
      landfill|trash buried under the ground;a town site that is almost full;plastic buried for hundreds of years|a landfill is where trash is buried; compost is plant waste that feeds soil|landfill 是垃圾填埋场；compost 是堆肥|sewage=sewage is dirty water from toilets, not a place where trash is buried=sewage 是厕所污水，不是填埋垃圾的地方;compost=compost is rotting plant waste for gardens, not where trash is buried=compost 是园子用的腐烂植物，不是填埋垃圾的地方|land · fill|land + fill, one word|land 加 fill，写成一个词
      sewage|dirty water from toilets in the sea;toilets of a town and a closed beach;pipes under the streets|sewage is dirty water from toilets; poison is something that can kill you|sewage 是污水；poison 是毒物|landfill/Landfill=landfill is a place where trash is buried, not dirty water in pipes=landfill 是填埋垃圾的地方，不是管道里的污水;poison/Poison=poison is something that kills if you eat or drink it, not water from toilets=poison 是吃了会致命的东西，不是厕所污水|sew · age|ew said like *oo*: *SOO-ij*; no plural|ew 读作 *oo*；没有复数
      leak|a roof with a small hole in the rain;gas smelled in the kitchen;oil through a small hole in a car|a leak comes out slowly through a hole; a spill falls out by accident|leak 是从洞里漏出；spill 是不小心洒出|spill/spills/spilling=spill means liquid falling out when a cup or bottle is knocked, not coming through a hole=spill 是杯瓶打翻洒出，不是从洞里漏出;dump/dumps/dumping=dump means to throw things away somewhere wrong, not liquid coming through a hole=dump 是乱丢东西，不是液体从洞里漏出|leak|ea said long; *leek* is a vegetable|ea 读长音；*leek* 是韭葱
      spill|coffee from a knocked-over cup;oil from a ship that turned over;milk when you are not careful|to spill is to let liquid fall out by accident; to leak is for liquid to come through a hole|spill 是洒出；leak 是漏出|leak/leaked=leak means liquid comes slowly through a hole, not falling out when a cup is knocked over=leak 是从洞里慢慢漏出，不是杯子打翻洒出;dump/dumped=dump means to throw away on purpose, not by accident=dump 是故意丢弃，不是不小心|spill|spilled or spilt|过去式 spilled 或 spilt
      poison|mushrooms that contain it;things kept away from children because they could kill;what a farmer used on rats|poison is something that can kill or harm if eaten or drunk; medicine makes you better|poison 是毒药；medicine 是药物|smoke=smoke is gray gas from a fire, not something in mushrooms that kills=smoke 是火冒出的烟，不是蘑菇里的毒;medicine/medicines=medicine makes you better, the opposite of something that kills=medicine 是治病的药，正好和致命的毒药相反|poi · son|oi said like *oy*; the adjective is *poisonous*|oi 读作 *oy*；形容词 *poisonous*
    `,
  },
});

/** topics are the topics of the unit The Environment. */
export const topics: readonly TopicDef[] = [
  environment.topic,
  living.topic,
  green.topic,
  change.topic,
  action.topic,
  weather.topic,
  materials.topic,
];

/** vocabulary are the words the unit The Environment teaches. */
export const vocabulary: readonly WordBatch[] = [
  environment.batch,
  living.batch,
  green.batch,
  change.batch,
  action.batch,
  weather.batch,
  materials.batch,
];
