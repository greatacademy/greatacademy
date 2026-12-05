// C2 words of the lab and the earth: gases, glues, fuels and the ways of mixing and purifying, and the layers, shapes and
// tools of the physical world (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const substances = vocabularyTopic({
  id: "c2-words-lab-and-earth-1",
  title: t("The lab and the earth, 1", "实验室与地球（一）"),
  summary: t(
    "Substances and how they are made: ammonia, carbon dioxide, carbon monoxide, resin, epoxy, emulsify, an additive, distill, an aerosol and kerosene.",
    "物质及其制法：氨、二氧化碳、一氧化碳、树脂、环氧树脂、乳化、添加剂、蒸馏、气雾剂和煤油。",
  ),
  intro: t(
    "Some gases matter in daily life: **ammonia** has a sharp smell and is used in cleaners and fertilizers; we breathe out **carbon dioxide**, which plants take in; **carbon monoxide** is a poisonous gas with no smell, made when fuel burns badly. **Resin** is a sticky substance from trees, and **epoxy** a strong glue made by mixing two parts. To **emulsify** is to mix oil and water so they stay together, as in mayonnaise. An **additive** is something put into food or fuel to improve it. To **distill** a liquid is to boil it and collect the steam to make it pure. An **aerosol** sprays a liquid in a fine mist, and **kerosene** is a fuel for lamps and jet engines.",
    "有些气体与日常生活息息相关：**ammonia**（氨）气味刺鼻，用于清洁剂和化肥；我们呼出 **carbon dioxide**（二氧化碳），植物吸收它；**carbon monoxide**（一氧化碳）是燃料燃烧不充分时产生的无味有毒气体。**resin**（树脂）是树木分泌的黏稠物质，**epoxy**（环氧树脂）是两种成分混合而成的强力胶。**emulsify**（乳化）是让油和水混合而不分离，比如蛋黄酱。**additive**（添加剂）是加进食物或燃料以改善它的东西。**distill**（蒸馏）液体是把它煮沸并收集蒸汽，使其纯净。**aerosol**（气雾剂）把液体喷成细雾，**kerosene**（煤油）是灯和喷气发动机的燃料。",
  ),
  prerequisites: ["c1-words-chemicals-2"],
  words: [
    word(
      "ammonia",
      "a gas with a strong sharp smell, used in cleaning products and fertilizers",
      "氨；氨水",
      "The sharp smell of {ammonia} from the window cleaner made her eyes water.|resin epoxy | Farmers use fertilizers made from {ammonia} to help crops grow.|resin epoxy | Never mix {ammonia} with bleach, because the fumes are dangerous.|resin epoxy",
      "resin epoxy",
    ),
    word(
      "carbon~dioxide",
      "the gas that people and animals breathe out and that plants take in",
      "二氧化碳",
      "Plants take in {carbon dioxide} and give out oxygen.|kerosene epoxy | The bubbles in fizzy drinks are {carbon dioxide}.|kerosene ammonia | Burning coal adds {carbon dioxide} to the air and warms the planet.|kerosene epoxy",
      "kerosene ammonia",
      "carbon~monoxide",
    ),
    word(
      "carbon~monoxide",
      "a poisonous gas with no color or smell, made when fuel burns without enough air",
      "一氧化碳",
      "A faulty heater can fill a room with {carbon monoxide}, so every home needs an alarm.|resin kerosene | Because {carbon monoxide} has no smell, people may not notice it.|resin epoxy | Car engines give off {carbon monoxide}, so never run one in a closed garage.|resin epoxy",
      "resin epoxy",
      "carbon~dioxide",
    ),
    word(
      "resin resins",
      "a thick sticky substance that comes from some trees, or a similar man-made one",
      "树脂",
      "Pine trees ooze a sticky {resin} that smells sweet.|ammonia aerosol | Amber is ancient tree {resin} that has turned hard, sometimes with an insect inside.|ammonia aerosol | The boat was coated with {resin} to keep the water out.|ammonia kerosene",
      "ammonia aerosol",
    ),
    word(
      "epoxy",
      "a very strong glue or coating made by mixing two substances",
      "环氧树脂；环氧胶",
      "Dad mended the broken mug with {epoxy}, and it never came apart again.|ammonia kerosene | Mix the two tubes of {epoxy} and press the pieces together.|ammonia kerosene | The floor of the garage was painted with shiny {epoxy}.|ammonia kerosene",
      "ammonia kerosene",
    ),
    word(
      "emulsify emulsifies emulsified emulsifying emulsifier emulsifiers emulsification",
      "to mix two liquids, such as oil and water, so that they stay together",
      "乳化；使乳化",
      "Egg yolk helps to {emulsify} oil and lemon juice into mayonnaise.|distill aerosol | Whisk quickly, or the sauce will not {emulsify}.|distill aerosol | Soap {emulsifies} grease so that water can wash it away.|distills aerosols",
      "distill aerosol",
    ),
    word(
      "additive additives",
      "a substance added to food or another product to improve it or make it last",
      "添加剂",
      "This bread has no {additives}: just flour, water, salt and yeast.|aerosols resins | Salt was the first food {additive}, used to keep meat from going bad.|aerosol resin | An {additive} in the fuel helps the engine run more smoothly.|aerosol epoxy",
      "aerosol resin",
    ),
    word(
      "distill distills distilled distilling distil",
      "to make a liquid pure by heating it until it becomes steam and then cooling it",
      "蒸馏；提炼",
      "On the island, people {distill} seawater to make it safe to drink.|emulsify ammonia | Car batteries need {distilled} water, with no minerals in it.|emulsified additive | The writer {distilled} years of research into one short book.|emulsified resined",
      "emulsify ammonia",
    ),
    word(
      "aerosol aerosols",
      "a can that sprays a liquid in a fine mist under pressure, or the mist itself",
      "气雾剂；喷雾罐",
      "Keep {aerosol} cans away from heat, as they can burst.|resin epoxy | Many {aerosols} once harmed the ozone layer.|resins additives | She used an {aerosol} to spray the paint evenly.|additive epoxy",
      "resin epoxy",
    ),
    word(
      "kerosene",
      "a clear oil burned in lamps and heaters and used as fuel for jet planes",
      "煤油",
      "Before electricity, the farmhouse was lit by {kerosene} lamps.|ammonia resin | Jet planes burn a kind of {kerosene}.|ammonia resin | The camping stove runs on {kerosene}.|ammonia resin",
      "ammonia resin",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "We breathe out *carbon dioxide*; *carbon monoxide* is the poison from badly burning fuel; *ammonia* is in cleaners; *kerosene* burns in lamps and jets; *resin* comes from trees.",
        "我们呼出 *carbon dioxide*；*carbon monoxide* 是燃料燃烧不充分产生的毒气；*ammonia* 在清洁剂里；*kerosene* 用于灯和喷气机；*resin* 来自树木。",
      ),
      meaning: t(
        "To *emulsify* is to mix oil and water; to *distill* is to purify by boiling; an *additive* is put into a product; *epoxy* is a two-part glue; an *aerosol* sprays a mist.",
        "*emulsify* 是乳化；*distill* 是蒸馏提纯；*additive* 是添加剂；*epoxy* 是双组分胶；*aerosol* 喷出细雾。",
      ),
      spell: t(
        "*Distill* has a double l in American English; *monoxide* is *mono-* + *oxide*, *dioxide* is *di-* + *oxide*; *ammonia* has a double m; *kerosene* ends *-sene*.",
        "美式 *distill* 有两个 l；*monoxide* 是 *mono-* 加 *oxide*，*dioxide* 是 *di-* 加 *oxide*；*ammonia* 有两个 m；*kerosene* 以 *-sene* 结尾。",
      ),
    },
    notes: `
      ammonia|a window cleaner;fertilizers for crops;mixing with bleach|ammonia is a sharp-smelling gas; bleach is a strong liquid that whitens|ammonia 是氨；bleach 是漂白剂|resin=resin is a sticky substance from trees, with no sharp smell=resin 是树脂;epoxy=epoxy is a glue, not something farmers use to grow crops=epoxy 是环氧树脂|the smell of ammonia · ammonia fertilizer|double m: uh · MOH · nee · uh|两个 m
      carbon dioxide|plants and oxygen;bubbles in drinks;burning coal|carbon dioxide is breathed out; carbon monoxide is a poison from bad burning|carbon dioxide 是二氧化碳；carbon monoxide 是一氧化碳|kerosene=kerosene is a liquid fuel, not a gas plants take in=kerosene 是煤油;ammonia=ammonia is a sharp-smelling gas, not the gas in fizzy drinks=ammonia 是氨;epoxy=epoxy is a glue, not a gas=epoxy 是环氧树脂|carbon dioxide emissions · breathe out carbon dioxide|*di-* means two: two oxygens|*di-* 表示二
      carbon monoxide|a faulty heater;a gas with no smell;a car in a garage|carbon monoxide is a deadly gas from bad burning; smoke can be seen|carbon monoxide 是一氧化碳；smoke 是烟|resin=resin is a sticky solid from trees, not a gas=resin 是树脂;kerosene=kerosene is a liquid fuel, not the gas an alarm warns of=kerosene 是煤油;epoxy=epoxy is a glue, not a gas=epoxy 是环氧树脂|carbon monoxide poisoning · a carbon monoxide alarm|*mono-* means one: one oxygen|*mono-* 表示一
      resin|pine trees;amber with an insect;a boat kept dry|resin comes from trees; sap is the liquid inside a plant|resin 是树脂；sap 是树液|ammonia=ammonia is a gas with a sharp smell, not a sticky substance=ammonia 是氨;aerosol=an aerosol is a spray can, not something from trees=aerosol 是气雾剂;kerosene=kerosene is a fuel, not a coating=kerosene 是煤油|tree resin · coated with resin|*resin* is REZ · in|*resin* 读 REZ · in
      epoxy|a broken mug;two tubes mixed;a shiny garage floor|epoxy is a two-part glue; paste is a soft glue for paper|epoxy 是环氧胶；paste 是浆糊|ammonia=ammonia is a gas for cleaning, not a glue=ammonia 是氨;kerosene=kerosene is a fuel, not a glue=kerosene 是煤油|epoxy glue · epoxy resin|*epoxy* ends *-xy*: ih · POK · see|以 *-xy* 结尾
      emulsify|mayonnaise;a sauce that splits;soap and grease|to emulsify is to mix liquids that do not mix; to dissolve is to disappear into a liquid|emulsify 是乳化；dissolve 是溶解|distill/distills=to distill is to purify by boiling, not to mix oil and water=distill 是蒸馏;aerosol/aerosols=an aerosol is a spray can, not something done to a sauce=aerosol 是气雾剂|emulsify oil · an emulsifier|*emulsion* + *-ify*: ih · MUL · sih · fy|y 在 *emulsifies* 中变为 i
      additive|bread with four things;salt for meat;fuel for an engine|an additive is added to a product; an ingredient is any part of a recipe|additive 是添加剂；ingredient 是成分|aerosol/aerosols=an aerosol is a spray can, not something added to bread=aerosol 是气雾剂;resin/resins=resin is a substance from trees, not something added to food=resin 是树脂;epoxy=epoxy is a glue, not something put into fuel=epoxy 是环氧树脂|food additives · free of additives|*add* + *-itive*, double d|两个 d
      distill|seawater on an island;water for batteries;years of research in a book|to distill is to purify by boiling and cooling; to filter is to pass through a fine net|distill 是蒸馏；filter 是过滤|emulsify/emulsified=to emulsify is to mix two liquids, the opposite of making one pure=emulsify 是乳化;ammonia=ammonia is a gas, not a way of making water pure=ammonia 是氨;additive=an additive is put into a product, not a pure kind of water=additive 是添加剂;resined=resin is a tree substance, not a way to sum up research=resin 是树脂|distilled water · distill into|American *distill* has a double l|美式 *distill* 两个 l
      aerosol|cans near heat;the ozone layer;spraying paint|an aerosol sprays a mist; a pump sprays by pressing|aerosol 是气雾剂；pump 是泵|resin/resins=resin is a sticky tree substance, not a spray=resin 是树脂;epoxy=epoxy is a glue, not a spray can=epoxy 是环氧树脂;additive/additives=an additive is put into food, not a can that sprays=additive 是添加剂|an aerosol can · aerosol spray|*aero-* + *sol*: AIR · uh · sol|*aero-* 加 *sol*
      kerosene|lamps in a farmhouse;jet planes;a camping stove|kerosene is a lamp and jet fuel; gasoline is for car engines|kerosene 是煤油；gasoline 是汽油|ammonia=ammonia is a gas for cleaning, not a fuel=ammonia 是氨;resin=resin is a sticky substance, not a fuel=resin 是树脂|a kerosene lamp · run on kerosene|*kerosene* ends *-sene*: KAIR · uh · seen|以 *-sene* 结尾
    `,
  },
});

const layersAndTools = vocabularyTopic({
  id: "c2-words-lab-and-earth-2",
  title: t("The lab and the earth, 2", "实验室与地球（二）"),
  summary: t(
    "Layers, shapes and tools: a substrate, a conduit, a vortex, the stratosphere, sandstone, topography, detritus, hermetic, an electrode and a laser.",
    "层次、形态与工具：基底、管道、旋涡、平流层、砂岩、地形、碎屑、密封的、电极和激光。",
  ),
  intro: t(
    "Scientists name the layers and shapes of the world. A **substrate** is the surface or material on which something lives or grows, and a **conduit** is a pipe or channel that carries something. Water or air that spins round fast makes a **vortex**. The **stratosphere** is the layer of air above the clouds, where the ozone layer lies. **Sandstone** is rock made of sand pressed together, and the **topography** of a place is the shape of its land: hills, valleys and rivers. **Detritus** is the loose bits left when something breaks down. A **hermetic** seal lets no air in or out; an **electrode** carries electricity into or out of a liquid or a body; and a **laser** makes a narrow, powerful beam of light.",
    "科学家为世界的层次和形态命名。**substrate**（基底）是某物生长或附着的表面或材料，**conduit**（管道）是输送东西的管子或通道。快速旋转的水或空气形成 **vortex**（旋涡）。**stratosphere**（平流层）是云层之上的大气层，臭氧层就在那里。**sandstone**（砂岩）是沙粒压紧形成的岩石，一个地方的 **topography**（地形）是它的地貌：山丘、山谷和河流。**detritus**（碎屑）是东西分解后留下的零散碎片。**hermetic**（密封的）封口不让空气进出；**electrode**（电极）把电导入或导出液体或人体；**laser**（激光）发出细而强的光束。",
  ),
  prerequisites: ["c2-words-lab-and-earth-1", "c1-words-materials-and-states-2"],
  words: [
    word(
      "substrate substrates",
      "the surface or material on which a plant or animal lives or grows",
      "基底；底层",
      "Mushrooms grow on a {substrate} of straw and wood chips.|vortex laser | Coral needs a hard {substrate}, such as rock, to attach to.|vortex laser | The scientist tested which {substrate} the moss liked best.|vortex laser",
      "vortex laser",
    ),
    word(
      "conduit conduits",
      "a pipe or channel through which something flows; a way something is passed on",
      "管道；渠道",
      "The wires run through a plastic {conduit} under the floor.|vortex sandstone | Old Roman stone {conduits} carried water to the city.|vortices sandstones | The port was a {conduit} for new ideas from abroad.|vortex sandstone",
      "vortex sandstone",
    ),
    word(
      "vortex vortices vortexes",
      "a mass of water or air that spins round very fast and pulls things toward its center",
      "旋涡；涡流",
      "The draining bath water made a small {vortex} around the plug.|substrate conduit | A tornado is a {vortex} of wind that can lift cars.|substrate conduit | The boat was pulled into a {vortex} near the rocks.|substrate conduit",
      "substrate conduit",
    ),
    word(
      "stratosphere",
      "the layer of the air from about 10 to 50 kilometers above the earth, above the clouds",
      "平流层",
      "Large planes fly near the bottom of the {stratosphere}, above most clouds.|topography detritus | The ozone layer in the {stratosphere} protects us from harmful sunlight.|topography detritus | A weather balloon rose into the {stratosphere} and took photos of the curved earth.|topography detritus",
      "topography detritus",
    ),
    word(
      "sandstone sandstones",
      "rock formed from grains of sand pressed together over a long time",
      "砂岩",
      "The red cliffs are made of soft {sandstone} that the wind slowly wears away.|electrode laser | The old church was built from blocks of yellow {sandstone}.|electrode laser | Dinosaur footprints were found in the {sandstone}.|electrode laser",
      "electrode laser",
    ),
    word(
      "topography topographical topographic",
      "the shape and features of the land, such as hills, valleys and rivers",
      "地形；地貌",
      "The steep {topography} of the island makes farming difficult.|stratosphere detritus | Hikers study a {topographical} map to see how high the hills are.|hermetic electrode | Rivers and glaciers slowly change the {topography} of a valley.|stratosphere detritus",
      "stratosphere detritus",
    ),
    word(
      "detritus",
      "loose pieces of waste or broken material left behind",
      "碎屑；残渣",
      "After the storm, the beach was covered in {detritus}: branches, plastic and seaweed.|topography sandstone | Worms feed on the {detritus} of fallen leaves.|topography stratosphere | The {detritus} of the party lay everywhere: paper cups and burst balloons.|topography stratosphere",
      "topography sandstone",
    ),
    word(
      "hermetic hermetically",
      "closed so tightly that no air can get in or out",
      "密封的；不透气的",
      "Food for astronauts is kept in {hermetic} packs.|topographical solitary | The jar has a {hermetic} seal to keep the coffee fresh.|topographical solitary | The old documents are stored in {hermetically} sealed cases.|topographically solitarily",
      "topographical solitary",
    ),
    word(
      "electrode electrodes",
      "a small piece of metal through which electricity enters or leaves something",
      "电极",
      "The nurse stuck an {electrode} on his chest to check his heartbeat.|aerosol additive | A battery has two {electrodes}, one positive and one negative.|aerosols additives | Electricity passes from one {electrode} to the other through the salt water.|aerosol additive",
      "aerosol additive",
    ),
    word(
      "laser lasers",
      "a device that makes a narrow, very strong beam of light",
      "激光；激光器",
      "The doctor used a {laser} to fix her eyes.|vortex substrate | A {laser} beam can cut through steel.|vortex substrate | At the shop, a {laser} reads the bar code on each box.|vortex substrate",
      "vortex substrate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "The *stratosphere* is above the clouds; *topography* is the shape of the land; *sandstone* is a rock; *detritus* is what is left; a *conduit* carries and a *substrate* holds.",
        "*stratosphere* 在云层之上；*topography* 是地形；*sandstone* 是岩石；*detritus* 是残留的碎屑；*conduit* 输送，*substrate* 承载。",
      ),
      meaning: t(
        "A *vortex* spins; a *laser* is a beam of light; an *electrode* carries electricity; *hermetic* means airtight.",
        "*vortex* 是旋转的漩涡；*laser* 是激光；*electrode* 传导电流；*hermetic* 是密封的。",
      ),
      spell: t(
        "*Vortex* has the plural *vortices*; *conduit* ends *-uit*; *detritus* ends *-us*; *stratosphere* has *ph*; *hermetic* has one t in the middle.",
        "*vortex* 的复数是 *vortices*；*conduit* 以 *-uit* 结尾；*detritus* 以 *-us* 结尾；*stratosphere* 中有 *ph*；*hermetic* 中间只有一个 t。",
      ),
    },
    notes: `
      substrate|mushrooms on straw;coral on rock;moss in a test|a substrate is what something grows on; soil is the earth plants grow in|substrate 是基底；soil 是土壤|vortex=a vortex is spinning water or air, not a surface to grow on=vortex 是旋涡;laser=a laser is a beam of light, not a surface=laser 是激光|grow on a substrate · a hard substrate|*sub-* + *strate*, a layer below|*sub-* 加 *strate*，下层
      conduit|wires under a floor;Roman water channels;a port and new ideas|a conduit carries something through it; a container holds it|conduit 是管道；container 是容器|vortex/vortices=a vortex spins, it does not carry wires or water to a city=vortex 是旋涡;sandstone/sandstones=sandstone is a rock, not a channel=sandstone 是砂岩|a conduit for · electrical conduit|*conduit* ends *-uit*: KON · doo · it|以 *-uit* 结尾
      vortex|bath water at a plug;a tornado;a boat near rocks|a vortex spins round a center; a wave rises and falls|vortex 是旋涡；wave 是波浪|substrate=a substrate is a surface to grow on, not spinning water=substrate 是基底;conduit=a conduit is a pipe, not spinning air=conduit 是管道|a swirling vortex · sucked into a vortex|the plural is *vortices* or *vortexes*|复数是 *vortices* 或 *vortexes*
      stratosphere|large planes above clouds;the ozone layer;a weather balloon|the stratosphere is above the clouds; the atmosphere is all the air around the earth|stratosphere 是平流层；atmosphere 是大气层|topography=topography is the shape of the land, not a layer of air=topography 是地形;detritus=detritus is loose waste, not a layer of air=detritus 是碎屑|in the stratosphere · the upper stratosphere|*strato-* + *sphere*, with *ph*|*strato-* 加 *sphere*
      sandstone|red cliffs in the wind;an old church;dinosaur footprints|sandstone is rock made of sand; sand is loose grains|sandstone 是砂岩；sand 是沙|electrode=an electrode is a piece of metal, not rock=electrode 是电极;laser=a laser is a light beam, not rock=laser 是激光|red sandstone · blocks of sandstone|*sand* + *stone*, one word|*sand* 加 *stone*，写成一个词
      topography|farming on a steep island;a hikers' map;rivers and glaciers|topography is the shape of the land; geography is the study of the earth and its people|topography 是地形；geography 是地理|stratosphere=the stratosphere is a layer of air, not the shape of land=stratosphere 是平流层;detritus=detritus is loose waste, not the shape of land=detritus 是碎屑;hermetic=hermetic means airtight, not about land=hermetic 是密封的;electrode=an electrode carries electricity, not a kind of map=electrode 是电极|the topography of · a topographical map|*topo-* means place: tuh · POG · ruh · fee|*topo-* 表示地方
      detritus|a beach after a storm;fallen leaves;a party|detritus is what is left broken or wasted; rubbish is things thrown away|detritus 是碎屑；rubbish 是垃圾|topography=topography is the shape of land, not waste=topography 是地形;sandstone=sandstone is solid rock, not loose waste=sandstone 是砂岩;stratosphere=the stratosphere is a layer of air, not waste on the ground=stratosphere 是平流层|the detritus of · organic detritus|*detritus* ends *-us*: dih · TRY · tus|以 *-us* 结尾
      hermetic|astronaut food;a coffee jar;old documents|hermetic means airtight; waterproof means keeping water out|hermetic 是密封的；waterproof 是防水的|topographical/topographically=topographical describes land, not a seal=topographical 是地形的;solitary/solitarily=solitary means alone, not airtight=solitary 是独自的|a hermetic seal · hermetically sealed|one t in the middle: her · MET · ik|中间一个 t
      electrode|a heartbeat check;a battery;salt water|an electrode lets electricity in or out; a wire carries it a long way|electrode 是电极；wire 是电线|aerosol/aerosols=an aerosol is a spray can, not a piece of metal for electricity=aerosol 是气雾剂;additive/additives=an additive is put into food or fuel, not a part of a battery=additive 是添加剂|a positive electrode · electrodes on the skin|*electr-* + *-ode*|*electr-* 加 *-ode*
      laser|eye surgery;cutting steel;bar codes|a laser is a narrow strong beam; a lamp gives ordinary light|laser 是激光；lamp 是灯|vortex=a vortex is spinning water or air, not a beam of light=vortex 是旋涡;substrate=a substrate is a surface to grow on, not a tool=substrate 是基底|a laser beam · laser surgery|*laser* began as letters standing for a phrase|*laser* 最初是缩写
    `,
  },
});

/** topics are the word topics of the lab and the earth. */
export const topics: readonly TopicDef[] = [substances, layersAndTools].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [substances, layersAndTools].map((v) => v.batch);
