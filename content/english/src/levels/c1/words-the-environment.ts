// C1 words of the environment: the harm done to the planet and how it is kept down, and the sciences that
// study living things, people and the earth (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const harm = vocabularyTopic({
  id: "c1-words-the-environment-1",
  title: t("The environment, 1", "环境（一）"),
  summary: t(
    "Harm to the planet: climate change, global warming, carbon footprint and environmentally friendly; antipollution, unsustainable, degradation and degrade; herbicide and pest.",
    "对地球的伤害：气候变化、全球变暖、碳足迹和环保的；防污染的、不可持续的、退化和使退化；除草剂和害虫。",
  ),
  intro: t(
    "**Climate change** is the change in the world's weather over many years, and **global warming** is the rise in the earth's temperature. Your **carbon footprint** is the carbon dioxide your life puts into the air, and an **environmentally friendly** product does little harm to nature. **Antipollution** laws fight dirty air and water, and an **unsustainable** way of living cannot go on for long. **Degradation** is damage that makes land or water worse, and to **degrade** is to make something worse. A **herbicide** kills weeds, and a **pest** is an insect or animal that damages crops.",
    "**climate change**（气候变化）是世界天气多年来的变化，**global warming**（全球变暖）是地球温度的上升。你的 **carbon footprint**（碳足迹）是你的生活排放到空气中的二氧化碳，**environmentally friendly**（环保的）产品对自然伤害很小。**antipollution**（防污染的）法律对付脏空气和脏水，**unsustainable**（不可持续的）生活方式无法长久。**degradation**（退化）是让土地或水变差的破坏，**degrade**（使退化）是让东西变差。**herbicide**（除草剂）杀死杂草，**pest**（害虫）是损害庄稼的昆虫或动物。",
  ),
  prerequisites: ["b2-words-environmental-action"],
  words: [
    word(
      "climate~change",
      "the change in the world's weather over a long time, especially the warming caused by people",
      "气候变化",
      "Rising sea levels are one result of {climate change}.|daylight gravity | Scientists warn that {climate change} is making heat waves more common.|daylight gravity | Planting trees is one way to slow {climate change}.|daylight gravity",
      "climate~zone weather~change",
    ),
    word(
      "global~warming",
      "the slow rise in the temperature of the earth's air and seas",
      "全球变暖",
      "Melting ice at the poles is a sign of {global warming}.|moonlight tides | {Global warming} is caused mostly by burning coal, oil and gas.|Moonlight Tides | Because of {global warming}, some glaciers have nearly disappeared.|moonlight tides",
      "global~trade warming~up",
    ),
    word(
      "carbon~footprint carbon~footprints",
      "the amount of carbon dioxide that a person, a product or an activity puts into the air",
      "碳足迹",
      "Cycling to school instead of driving cuts your {carbon footprint}.|shoe~size bedtime | Flying long distances greatly increases a traveler's {carbon footprint}.|shoe~size bedtime | The company measured the {carbon footprints} of all its products.|shoe~sizes bedtimes",
      "footprint carbon~copy",
    ),
    word(
      "environmentally~friendly",
      "not harmful to nature",
      "环保的；对环境无害的",
      "Paper bags are more {environmentally friendly} than plastic ones.|expensive fashionable | The school bought {environmentally friendly} cleaning products.|expensive fashionable | Trains are an {environmentally friendly} way to travel.|expensive fashionable",
      "environmental user-friendly",
    ),
    word(
      "antipollution anti-pollution",
      "meant to reduce or prevent pollution",
      "防污染的；反污染的",
      "The city passed {antipollution} laws to clean up its air.|antismoking antitheft | Cyclists in busy streets sometimes wear {antipollution} masks.|antismoking antitheft | New {antipollution} rules forced factories to clean their waste water.|antismoking antitheft",
      "pollution antibiotic",
    ),
    word(
      "unsustainable unsustainably",
      "not able to continue at the same rate for a long time without causing harm",
      "不可持续的",
      "Cutting down forests faster than they can grow back is {unsustainable}.|renewable harmless | The town's water use has reached an {unsustainable} level.|renewable harmless | Some fish are caught {unsustainably}, so their numbers keep falling.|carefully lawfully",
      "sustainable unsuitable",
    ),
    word(
      "degradation",
      "the process of something being damaged or made worse",
      "退化；恶化",
      "Too many sheep led to the {degradation} of the grassland.|recovery celebration | Land {degradation} turns good farmland into dust.|recovery celebration | The report warned of the {degradation} of coral reefs.|recovery celebration",
      "degree gradation",
    ),
    word(
      "degrade degrades degraded degrading",
      "to make something worse in quality; to break down slowly into smaller parts",
      "使退化；降解",
      "Plastic takes hundreds of years to {degrade}.|harden multiply | Heavy traffic has {degraded} the air in the city center.|cleaned freshened | Fallen leaves {degrade} into rich soil.|harden multiply",
      "degree upgrade",
    ),
    word(
      "herbicide herbicides",
      "a chemical used to kill weeds or unwanted plants",
      "除草剂",
      "The farmer sprayed {herbicide} to kill the weeds between the rows.|fertilizer perfume | Some gardeners pull weeds by hand instead of using {herbicides}.|fertilizers perfumes | Too much {herbicide} can harm the insects that live in the fields.|fertilizer perfume",
      "pesticide herbal",
    ),
    word(
      "pest pests",
      "an insect or small animal that damages crops, food or homes",
      "害虫；有害动物",
      "Locusts are a {pest} that can eat a whole field in a day.|pet guest | Ladybirds eat aphids and other garden {pests}.|pets guests | Mice became a {pest} in the old kitchen.|pet guest",
      "past best",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Climate change* is the long change in weather, *global warming* is the rise in heat, your *carbon footprint* is your carbon dioxide, *environmentally friendly* does little harm, and *antipollution* fights dirty air.",
        "*climate change* 是长期的天气变化，*global warming* 是温度上升，*carbon footprint* 是你排放的二氧化碳，*environmentally friendly* 伤害很小，*antipollution* 对付脏空气。",
      ),
      meaning: t(
        "*Unsustainable* cannot go on, *degradation* is damage, to *degrade* is to make worse or break down, a *herbicide* kills weeds, and a *pest* damages crops.",
        "*unsustainable* 无法持续，*degradation* 是退化，*degrade* 是使变差或降解，*herbicide* 杀死杂草，*pest* 损害庄稼。",
      ),
      spell: t(
        "*Herbicide* ends in *-cide*, which kills; *degradation* keeps the *grad* of *degrade*; *environmentally* has *-ally*.",
        "*herbicide* 以表示“杀”的 *-cide* 结尾；*degradation* 保留 *degrade* 中的 *grad*；*environmentally* 以 *-ally* 结尾。",
      ),
    },
    notes: `
      climate change|rising seas;more heat waves;planting trees|climate change is the long change in weather; weather is the change from day to day|climate change 是长期的气候变化；weather 是每天的天气|daylight=daylight is light from the sun, and it doesn't raise the seas or bring heat waves=daylight 是日光;gravity=gravity is the pull of the earth, and trees can't slow it=gravity 是重力|climate change · slow climate change|two words, no hyphen|两个词，不加连字符
      global warming|melting ice at the poles;burning coal, oil and gas;glaciers nearly gone|global warming is the rise in heat; climate change is every change in weather|global warming 是全球变暖；climate change 是所有气候变化|moonlight/Moonlight=moonlight doesn't melt ice or come from burning coal=moonlight 是月光;tides=tides are the daily rise and fall of the sea, not a rise in heat=tides 是潮汐|global warming · because of global warming|*global* has one b|*global* 只有一个 b
      carbon footprint|cycling instead of driving;long flights;a company's products|a carbon footprint is carbon dioxide put out; a footprint is a mark of a foot|carbon footprint 是碳足迹；footprint 是脚印|shoe size/shoe sizes=cycling doesn't make your feet smaller, and products don't have shoe sizes=shoe size 是鞋码;bedtime/bedtimes=a bedtime is when you go to bed, and flights and products don't change it=bedtime 是就寝时间|cut your carbon footprint · a big carbon footprint|*carbon* + *footprint*|*carbon* 加 *footprint*
      environmentally friendly|paper and plastic bags;cleaning products;trains|environmentally friendly does little harm; environmental is about nature|environmentally friendly 是环保的；environmental 是环境的|expensive=paper bags aren't more costly than plastic ones, and the point is nature=expensive 是昂贵的;fashionable=trains aren't chosen for style here=fashionable 是时髦的|environmentally friendly products · more environmentally friendly|*environmentally* ends in *-ally*|*environmentally* 以 *-ally* 结尾
      antipollution|laws for clean air;masks on busy streets;factory waste water|antipollution fights dirty air and water; pollution is the dirt itself|antipollution 是防污染的；pollution 是污染本身|antismoking=laws to clean the city's air and factory waste are not about smoking=antismoking 是反吸烟的;antitheft=masks against dirty air don't stop stealing=antitheft 是防盗的|antipollution laws · an antipollution mask|also *anti-pollution*|也写作 *anti-pollution*
      unsustainable|forests cut faster than they grow;water use;fish numbers falling|unsustainable cannot go on; unsuitable is not right for something|unsustainable 是不可持续的；unsuitable 是不合适的|renewable=forests cut faster than they grow are not being renewed=renewable 是可再生的;harmless=water use at a dangerous level isn't harmless=harmless 是无害的;carefully=fish caught with care wouldn't keep falling in number=carefully 是小心地;lawfully=the falling numbers come from overfishing, not from obeying the law=lawfully 是合法地|an unsustainable level · fished unsustainably|*un-* + *sustainable*|*un-* 加 *sustainable*
      degradation|too many sheep;farmland turning to dust;coral reefs|degradation is damage; gradation is a slow change in steps|degradation 是退化；gradation 是渐变|recovery=grassland eaten by too many sheep doesn't get better=recovery 是恢复;celebration=turning farmland to dust is nothing to celebrate=celebration 是庆祝|land degradation · the degradation of|*degrade* gives *degradation*|*degrade* 派生 *degradation*
      degrade|plastic over hundreds of years;air in a city center;fallen leaves|degrade makes worse or breaks down; upgrade makes better|degrade 是使变差或降解；upgrade 是升级|harden=plastic doesn't take centuries to get hard, and leaves don't become soil by hardening=harden 是变硬;multiply=plastic and leaves don't increase in number=multiply 是增加;cleaned=heavy traffic doesn't make air clean=clean 是清洁;freshened=traffic doesn't make air fresher=freshen 是使清新|degrade slowly · degraded land|*de-* + *grade*|*de-* 加 *grade*
      herbicide|weeds between rows;pulling weeds by hand;insects in fields|a herbicide kills plants; a pesticide kills insects|herbicide 是除草剂；pesticide 是杀虫剂|fertilizer/fertilizers=a fertilizer helps plants grow, it doesn't kill weeds=fertilizer 是肥料;perfume/perfumes=perfume is a sweet smell for people, not sprayed on fields=perfume 是香水|spray herbicide · use herbicides|*herb* + *-cide*: kills plants|*herb* 加 *-cide*：杀死植物
      pest|locusts in a field;aphids in a garden;mice in a kitchen|a pest damages crops or homes; a pet lives with you|pest 是害虫；pet 是宠物|pet/pets=a locust that eats a field isn't kept as a pet, and ladybirds don't eat pets=pet 是宠物;guest/guests=mice in a kitchen aren't invited guests=guest 是客人|a garden pest · pest control|*pest* is not *past*|*pest* 不是 *past*
    `,
  },
});

const sciences = vocabularyTopic({
  id: "c1-words-the-environment-2",
  title: t("The environment, 2", "环境（二）"),
  summary: t(
    "The sciences of life, people and the earth: ecologist, forestry, botany and biologist; anthropology, anthropologist and archaeology; geological, demography and epidemiology.",
    "研究生命、人类和地球的学科：生态学家、林学、植物学和生物学家；人类学、人类学家和考古学；地质的、人口学和流行病学。",
  ),
  intro: t(
    "An **ecologist** studies how plants and animals live together, **forestry** is the work of caring for forests, and **botany** is the science of plants. A **biologist** studies living things. **Anthropology** is the study of human societies and cultures, and an **anthropologist** does this work. **Archaeology** studies the past by digging up old objects. **Geological** means about rocks and the earth, **demography** is the study of populations, and **epidemiology** is the study of how diseases spread.",
    "**ecologist**（生态学家）研究动植物如何共同生存，**forestry**（林学）是照管森林的工作，**botany**（植物学）是研究植物的科学。**biologist**（生物学家）研究生物。**anthropology**（人类学）研究人类社会与文化，**anthropologist**（人类学家）从事这项工作。**archaeology**（考古学）通过挖掘古物来研究过去。**geological**（地质的）指与岩石和地球有关，**demography**（人口学）研究人口，**epidemiology**（流行病学）研究疾病如何传播。",
  ),
  prerequisites: ["c1-words-the-environment-1"],
  words: [
    word(
      "ecologist ecologists",
      "a scientist who studies how plants, animals and their surroundings affect each other",
      "生态学家",
      "The {ecologist} counted the birds that nested near the lake.|economist astronomer | {Ecologists} warn that losing one kind of insect can harm a whole forest.|Economists Astronomers | An {ecologist} studied how the wolves changed the valley.|economist astronomer",
      "ecology economist",
    ),
    word(
      "forestry",
      "the science and work of planting and caring for forests",
      "林学；林业",
      "She studied {forestry} because she wanted to protect old woods.|dentistry chemistry | Jobs in {forestry} include planting trees and fighting fires.|dentistry chemistry | The {forestry} service decides which trees may be cut.|dentistry chemistry",
      "forest foreigner",
    ),
    word(
      "botany",
      "the scientific study of plants",
      "植物学",
      "In {botany} class we learned how leaves make food from sunlight.|geometry astronomy | He has loved {botany} since he grew sunflowers as a boy.|geometry astronomy | A book of {botany} describes thousands of flowers.|geometry astronomy",
      "biology botanical",
    ),
    word(
      "biologist biologists",
      "a scientist who studies living things",
      "生物学家",
      "The marine {biologist} studies whales and dolphins.|geologist accountant | {Biologists} discovered a new kind of frog in the rainforest.|Geologists Accountants | A {biologist} looked at the cells under a microscope.|geologist accountant",
      "biology biography",
    ),
    word(
      "anthropology",
      "the study of human beings, their societies and their cultures",
      "人类学",
      "{Anthropology} looks at how people live in different cultures.|Astronomy Geology | She took a course in {anthropology} and learned about island villages.|astronomy geology | Museums of {anthropology} show tools, clothes and masks from many peoples.|astronomy geology",
      "archaeology anthology",
    ),
    word(
      "anthropologist anthropologists",
      "a person who studies human societies and cultures",
      "人类学家",
      "The {anthropologist} lived with a mountain village for a year.|astronomer architect | {Anthropologists} study how families are organized around the world.|Astronomers Architects | An {anthropologist} recorded the songs and stories of the tribe.|astronomer architect",
      "archaeologist philanthropist",
    ),
    word(
      "archaeology archeology",
      "the study of the past by digging up and examining old objects and buildings",
      "考古学",
      "{Archaeology} has shown us how people lived thousands of years ago.|Astrology Meteorology | She studied {archaeology} and dug up Roman coins.|astrology meteorology | The site is important for {archaeology} because of its ancient tombs.|astrology meteorology",
      "anthropology architecture",
    ),
    word(
      "geological geologically",
      "about rocks, soil and the history of the earth",
      "地质的；地质学的",
      "The canyon shows millions of years of {geological} history.|musical political | A {geological} survey found gold in the hills.|musical political | The area is {geologically} active, with frequent earthquakes.|musically politically",
      "geographical genealogical",
    ),
    word(
      "demography demographics",
      "the study of the size and makeup of populations; the facts about a population",
      "人口学；人口统计",
      "{Demography} shows that many countries have more old people than before.|Botany Geometry | Experts in {demography} study birth rates and life spans.|botany geometry | The {demographics} of the city changed as young families moved in.|botany geometry",
      "democracy geography",
    ),
    word(
      "epidemiology",
      "the study of how diseases spread and how to control them",
      "流行病学",
      "{Epidemiology} helped doctors find the source of the illness.|Archaeology Astronomy | Experts in {epidemiology} track how flu moves from city to city.|archaeology astronomy | She chose {epidemiology} to learn how to stop outbreaks.|archaeology astronomy",
      "epidemic epistemology",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *ecologist* studies living things together, *forestry* cares for forests, *botany* studies plants, a *biologist* studies life, and *anthropology* studies human cultures.",
        "*ecologist* 研究生物之间的关系，*forestry* 照管森林，*botany* 研究植物，*biologist* 研究生命，*anthropology* 研究人类文化。",
      ),
      meaning: t(
        "An *anthropologist* studies peoples, *archaeology* digs up the past, *geological* is about rocks, *demography* studies populations, and *epidemiology* studies the spread of disease.",
        "*anthropologist* 研究各民族，*archaeology* 挖掘过去，*geological* 与岩石有关，*demography* 研究人口，*epidemiology* 研究疾病传播。",
      ),
      spell: t(
        "*Archaeology* has *ae* in British use and also *archeology*; *anthropologist* is *anthropo-* plus *-logist*; *epidemiology* keeps the i of *epidemic*.",
        "*archaeology* 含 *ae*，也写作 *archeology*；*anthropologist* 是 *anthropo-* 加 *-logist*；*epidemiology* 保留 *epidemic* 的 i。",
      ),
    },
    notes: `
      ecologist|birds near a lake;losing one insect;wolves and a valley|an ecologist studies nature as a whole; an economist studies money|ecologist 是生态学家；economist 是经济学家|economist/Economists=birds, insects and wolves are not money and trade=economist 是经济学家;astronomer/Astronomers=birds by a lake and forest insects are not stars=astronomer 是天文学家|a field ecologist · ecologists warn|*ecology* gives *ecologist*|*ecology* 派生 *ecologist*
      forestry|protecting old woods;planting trees and fighting fires;deciding which trees to cut|forestry is caring for forests; a forest is the woods themselves|forestry 是林学；forest 是森林|dentistry=teeth have nothing to do with old woods and tree planting=dentistry 是牙科;chemistry=chemistry studies substances, not which trees may be cut=chemistry 是化学|study forestry · the forestry service|*forest* + *-ry*|*forest* 加 *-ry*
      botany|leaves and sunlight;growing sunflowers;thousands of flowers|botany studies plants; biology studies all living things|botany 是植物学；biology 是生物学|geometry=geometry is about shapes, not leaves and flowers=geometry 是几何;astronomy=astronomy studies stars, not sunflowers=astronomy 是天文学|botany class · a botany book|*botany* has one t|*botany* 只有一个 t
      biologist|whales and dolphins;a new kind of frog;cells under a microscope|a biologist studies life; a geologist studies rocks|biologist 是生物学家；geologist 是地质学家|geologist/Geologists=whales and frogs are living things, not rocks=geologist 是地质学家;accountant/Accountants=an accountant keeps money records, not cells=accountant 是会计|a marine biologist · biologists discovered|*biology* gives *biologist*|*biology* 派生 *biologist*
      anthropology|different cultures;island villages;tools, clothes and masks|anthropology studies peoples; an anthology is a book of collected writings|anthropology 是人类学；anthology 是选集|Astronomy/astronomy=stars are not how people live=astronomy 是天文学;Geology/geology=geology studies rocks, not villages and masks=geology 是地质学|study anthropology · a museum of anthropology|*anthropo-* means human|*anthropo-* 表示“人”
      anthropologist|a year in a mountain village;families around the world;songs and stories|an anthropologist studies cultures; an archaeologist digs up the past|anthropologist 是人类学家；archaeologist 是考古学家|astronomer/Astronomers=an astronomer studies stars, not family life=astronomer 是天文学家;architect/Architects=an architect designs buildings, not records songs=architect 是建筑师|an anthropologist lived with · anthropologists study|*anthropology* gives *anthropologist*|*anthropology* 派生 *anthropologist*
      archaeology|life thousands of years ago;Roman coins;ancient tombs|archaeology digs up the past; architecture designs buildings|archaeology 是考古学；architecture 是建筑学|Astrology/astrology=astrology tells fortunes from stars and shows nothing real about the past=astrology 是占星术;Meteorology/meteorology=meteorology studies weather, not coins and tombs=meteorology 是气象学|study archaeology · important for archaeology|also *archeology*|也写作 *archeology*
      geological|a canyon's history;gold in the hills;frequent earthquakes|geological is about rocks; geographical is about places on a map|geological 是地质的；geographical 是地理的|musical/musically=rocks and earthquakes have nothing to do with music=musical 是音乐的;political/politically=a survey that found gold isn't about government=political 是政治的|geological history · geologically active|*geology* gives *geological*|*geology* 派生 *geological*
      demography|more old people;birth rates and life spans;young families moving in|demography studies populations; democracy is rule by the people|demography 是人口学；democracy 是民主|Botany/botany=botany studies plants, not birth rates or who lives in a city=botany 是植物学;Geometry/geometry=geometry studies shapes, not old people or families=geometry 是几何|experts in demography · the demographics of|*demographics* are the facts of a population|*demographics* 指人口统计数据
      epidemiology|the source of an illness;flu between cities;stopping outbreaks|epidemiology studies the spread of disease; an epidemic is one outbreak|epidemiology 是流行病学；epidemic 是流行病|Archaeology/archaeology=digging up old objects doesn't find the source of an illness=archaeology 是考古学;Astronomy/astronomy=stars don't show how flu spreads=astronomy 是天文学|experts in epidemiology · study epidemiology|*epidemic* + *-ology*|*epidemic* 加 *-ology*
    `,
  },
});

/** topics are the word topics of the environment. */
export const topics: readonly TopicDef[] = [harm, sciences].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [harm, sciences].map((v) => v.batch);
