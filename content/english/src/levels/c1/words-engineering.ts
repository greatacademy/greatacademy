// C1 words of engineering and building: the work of building and repairing, and the parts of a
// building (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const building = vocabularyTopic({
  id: "c1-words-engineering-1",
  title: t("Engineering and building, 1", "工程与建筑（一）"),
  summary: t(
    "The work of building and repairing: structural, a bulldozer, a crane, scaffolding, masonry and excavation; demolition, renovate, refurbish and a malfunction.",
    "建造和修缮的工作：结构的、推土机、起重机、脚手架、石砌和挖掘；拆除、翻新、整修和故障。",
  ),
  intro: t(
    "Before building starts, engineers check the **structural** plans, the parts that hold the building up. **Excavation** digs out the ground for the foundations. A **bulldozer** pushes earth flat. A tall **crane** lifts heavy loads, and workers stand on **scaffolding** to reach high walls. **Masonry** is building with stone or brick. An old building may be pulled down in a **demolition**, or saved: people **renovate** it, repairing it, and **refurbish** its rooms with new paint and furniture. A **malfunction** in the lift means it has stopped working properly.",
    "动工之前，工程师要检查 **structural**（结构的）图纸，即支撑建筑的部分。**excavation**（挖掘）为地基挖开地面。**bulldozer**（推土机）把土推平。高高的 **crane**（起重机）吊起重物，工人站在 **scaffolding**（脚手架）上够到高墙。**masonry**（石工、砖石建筑）是用石头或砖建造。旧建筑可能被 **demolition**（拆除），也可能被保留：人们 **renovate**（翻新）它，加以修复，并 **refurbish**（整修）房间，换上新漆和家具。电梯出现 **malfunction**（故障）意味着它不能正常工作了。",
  ),
  prerequisites: ["c1-words-computers-and-the-net-2"],
  words: [
    word(
      "structural structurally",
      "about the parts that hold a building or system together",
      "结构的；结构上的",
      "After the earthquake, engineers checked the bridge for {structural} damage.|architectural functional | The {structural} walls can't be removed, or the house would fall.|functional architectural | The company made {structural} changes to how it works.|functional architectural",
      "structure architectural",
    ),
    word(
      "bulldozer bulldozers bulldoze bulldozed",
      "a heavy machine with a wide blade at the front for pushing earth and rubble; to clear with one",
      "推土机；用推土机推平",
      "A {bulldozer} pushed the earth flat for the new road.|veranda cellar | The {bulldozers} cleared the site in a day.|verandas cellars | The old sheds were {bulldozed} to make room for a playground.|renovated refurbished",
      "crane tractor",
    ),
    word(
      "crane cranes",
      "a tall machine with a long arm for lifting heavy things; a tall bird with long legs",
      "起重机；鹤",
      "A huge {crane} lifted the steel beams to the top floor.|porch cellar | The city skyline was full of {cranes}.|porches cellars | A white {crane} stood in the shallow water.|porch cellar",
      "bulldozer lift",
    ),
    word(
      "scaffolding scaffold",
      "a structure of poles and boards that workers stand on to reach high parts of a building",
      "脚手架",
      "Workers stood on {scaffolding} to paint the tall house.|masonry excavation | The church was covered in {scaffolding} for repairs.|masonry excavation | Teachers give {scaffolding}: support that is taken away as you learn.|masonry demolition",
      "ladder frame",
    ),
    word(
      "masonry",
      "building with stone or brick; the stone or brick parts of a building",
      "石工；砖石结构",
      "The old castle's {masonry} has lasted for centuries.|scaffolding excavation | A piece of loose {masonry} fell from the roof.|scaffolding excavation | He learned {masonry} and now builds stone walls.|excavation demolition",
      "brickwork carpentry",
    ),
    word(
      "excavation excavations",
      "digging out the ground, for building or to find old things",
      "挖掘；发掘",
      "{Excavation} for the new tower began in March.|Masonry Scaffolding | The {excavation} uncovered Roman coins.|masonry scaffolding | Deep {excavations} need walls to stop the earth falling in.|scaffoldings masonries",
      "exploration demolition",
    ),
    word(
      "demolition demolitions",
      "the pulling down of a building",
      "拆除；拆毁",
      "The old factory is due for {demolition} next month.|excavation scaffolding | After the {demolition}, a park was built on the site.|excavation masonry | Local people tried to save the cinema from {demolition}.|excavation masonry",
      "destruction renovation",
    ),
    word(
      "renovate renovates renovated renovating renovation renovations",
      "to repair an old building and make it like new",
      "翻新；修复",
      "They {renovated} the old farmhouse and moved in.|demolished excavated | The school is closed while it is {renovated}.|excavated functional | It cost less to {renovate} the hall than to build a new one.|excavate demolish",
      "refurbish innovate",
    ),
    word(
      "refurbish refurbishes refurbished refurbishing refurbishment",
      "to clean, decorate and improve a room or building",
      "整修；翻新",
      "The hotel {refurbished} its rooms with new carpets and furniture.|excavated demolished | The library will reopen after it is {refurbished}.|excavated functional | A {refurbished} phone is a used one that has been repaired and cleaned.|excavated demolished",
      "renovate furnish",
    ),
    word(
      "malfunction malfunctions malfunctioned malfunctioning",
      "a fault that stops a machine working properly; to fail to work properly",
      "故障；出故障",
      "A {malfunction} in the lift trapped us between floors.|demolition excavation | The traffic lights {malfunctioned}, so a police officer directed the cars.|renovated refurbished | The plane landed early after a small engine {malfunction}.|demolition excavation",
      "breakdown function",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Structural* parts hold a building up; a *bulldozer* pushes earth; a *crane* lifts, *scaffolding* holds workers, and *masonry* is stone or brick.",
        "*structural* 部分支撑建筑；*bulldozer* 推平土地；*crane* 吊起重物，*scaffolding* 供工人站立，*masonry* 是石砌或砖砌。",
      ),
      meaning: t(
        "*Excavation* digs, *demolition* pulls down, *renovate* repairs, *refurbish* decorates, and a *malfunction* is a fault.",
        "*excavation* 是挖掘，*demolition* 是拆除，*renovate* 是修复翻新，*refurbish* 是装修整修，*malfunction* 是故障。",
      ),
      spell: t(
        "*Scaffolding* has double f; *renovate* is not *innovate*; *masonry* comes from *mason*.",
        "*scaffolding* 有双 f；*renovate* 不是 *innovate*；*masonry* 源自 *mason*。",
      ),
    },
    notes: `
      structural|a bridge after an earthquake;walls that can't be removed;how a company works|structural is about the parts that hold something up; architectural is about design|structural 是结构的；architectural 是建筑设计的|architectural=a bridge is checked for damage to what holds it up, not for its design=architectural 是建筑的;functional=*functional damage* isn't damage to what holds a bridge up=functional 是功能的|structural damage · structural changes|*structure* gives *structural*|*structure* 派生 *structural*
      bulldozer|earth for a road;clearing a site;old sheds|a bulldozer pushes earth; a crane lifts loads|bulldozer 是推土机；crane 是起重机|veranda/verandas=a veranda is part of a house, it can't push earth or clear a site=veranda 是游廊;cellar/cellars=an underground room can't push earth flat=cellar 是地窖;renovated=renovated sheds would be repaired, not cleared for a playground=renovate 是翻新;refurbished=refurbished sheds would be decorated, not cleared away=refurbish 是整修|a bulldozer clears · bulldoze a building|*bulldoze* is the verb|*bulldoze* 是动词
      crane|steel beams to the top;a city skyline;a bird in water|a crane lifts heavy things; a lift carries people up and down|crane 是起重机；lift 是电梯|porch/porches=a porch is an entrance shelter, it can't lift beams, fill a skyline or stand in water=porch 是门廊;cellar/cellars=a cellar is under a house, not a lifting machine or a bird=cellar 是地窖|a tower crane · crane your neck|*crane* is also a long-necked bird|*crane* 也是一种长颈鸟
      scaffolding|painting a tall house;a church under repair;support while learning|scaffolding is the whole structure; a ladder is a single frame of steps|scaffolding 是脚手架；ladder 是梯子|masonry=workers don't stand on stone walls to paint, and stone isn't put up for repairs=masonry 是石工;excavation=you can't stand on digging, and a church isn't covered in it=excavation 是挖掘;demolition=teachers don't give pulling down as support=demolition 是拆除|put up scaffolding · covered in scaffolding|*scaffolding* has double f|*scaffolding* 有双 f
      masonry|a castle lasting centuries;a piece falling from a roof;building stone walls|masonry is stone or brick work; carpentry is wood work|masonry 是石工；carpentry 是木工|scaffolding=a castle's poles don't last centuries, and *a piece of loose scaffolding* misses the stone=scaffolding 是脚手架;excavation=digging doesn't last for centuries or fall from a roof=excavation 是挖掘;demolition=you don't learn pulling down to build stone walls=demolition 是拆除|stone masonry · loose masonry|*mason* gives *masonry*|*mason* 派生 *masonry*
      excavation|a new tower;Roman coins;walls against falling earth|excavation is digging out; exploration is searching an area|excavation 是挖掘；exploration 是探索|Masonry/masonry=stone building doesn't begin a tower's dig or uncover coins=masonry 是石工;Scaffolding/scaffolding=poles and boards don't uncover coins or dig a hole=scaffolding 是脚手架;scaffoldings=deep scaffolding isn't digging=scaffolding 是脚手架;masonries=*deep masonries* isn't English=masonry 是石工|an archaeological excavation · excavation work|*ex-* + *cavate*: to hollow out|*ex-* 加 *cavate*，意为挖空
      demolition|an old factory;a park on the site;saving a cinema|demolition pulls down; renovation repairs|demolition 是拆除；renovation 是翻新|excavation=a factory is pulled down, not dug out, and people don't save a cinema from digging=excavation 是挖掘;scaffolding=a factory isn't due for poles and boards=scaffolding 是脚手架;masonry=*after the masonry, a park was built* isn't English=masonry 是石工|due for demolition · a demolition crew|*demolish* gives *demolition*|*demolish* 派生 *demolition*
      renovate|an old farmhouse;a school closed;cheaper than building new|renovate is to repair and restore; innovate is to make something new|renovate 是翻新；innovate 是创新|demolished/demolish=people don't move into a house they pulled down, and pulling down isn't an option for keeping the hall=demolish 是拆除;excavated/excavate=a school isn't dug out while it's closed, and you don't dig out a hall to keep it=excavate 是挖掘;functional=a school isn't closed while it is useful=functional 是功能的|renovate a house · renovation work|*re-* + *novate*: to make new again|*re-* 加 *novate*
      refurbish|carpets and furniture;a library reopening;a used phone|refurbish is to improve and decorate; furnish is to put in furniture|refurbish 是整修；furnish 是配家具|excavated=a hotel's rooms aren't dug out with new carpets=excavate 是挖掘;demolished=a used phone that was pulled down isn't sold as repaired=demolish 是拆除;functional=a library doesn't reopen after it is useful=functional 是功能的|refurbished rooms · a refurbished phone|*re-* + *furbish*: to polish again|*re-* 加 *furbish*
      malfunction|a lift between floors;traffic lights;a plane's engine|a malfunction is a fault in working; a breakdown is a complete stop|malfunction 是故障；breakdown 是停止运转|demolition=a lift isn't pulled down while people are in it=demolition 是拆除;excavation=an engine doesn't have digging=excavation 是挖掘;renovated=traffic lights that were repaired wouldn't need a police officer=renovate 是翻新;refurbished=newly decorated lights wouldn't need a police officer=refurbish 是整修|a technical malfunction · malfunction of|*mal-* means bad|*mal-* 意为坏
    `,
  },
});

const parts = vocabularyTopic({
  id: "c1-words-engineering-2",
  title: t("Engineering and building, 2", "工程与建筑（二）"),
  summary: t(
    "The parts of a building: a porch, a veranda, a doorway, a corridor and a cellar; a chimney, a rafter, a conservatory, brickwork and architectural.",
    "建筑的组成部分：门廊、游廊、门口、走廊和地窖；烟囱、椽子、玻璃暖房、砖砌结构和建筑的。",
  ),
  intro: t(
    "You enter a house through a **doorway**, often under a **porch** that keeps off the rain. A **veranda** runs along the side of some houses, a place to sit outside. Inside, a **corridor** leads to the rooms, and stairs go down to a **cellar** under the ground. Smoke from a fire rises up the **chimney**. Wooden **rafters** hold up the roof, and a **conservatory** is a glass room full of plants. The **brickwork** of old houses can be beautiful, and some streets are famous for their **architectural** style.",
    "你通过 **doorway**（门口）进屋，门口上方常有挡雨的 **porch**（门廊）。有些房子侧面有一条 **veranda**（游廊），可以坐在外面。屋里，**corridor**（走廊）通向各个房间，楼梯往下通到地下的 **cellar**（地窖）。炉火的烟从 **chimney**（烟囱）升起。木头 **rafter**（椽子）撑起屋顶，**conservatory**（玻璃暖房）是满是植物的玻璃房间。老房子的 **brickwork**（砖砌结构）可以很漂亮，有些街道因其 **architectural**（建筑的）风格而闻名。",
  ),
  prerequisites: ["c1-words-engineering-1"],
  words: [
    word(
      "porch porches",
      "a covered entrance outside the door of a house",
      "门廊；门厅",
      "We waited on the {porch} until the rain stopped.|cellar rafter | Leave the parcel in the {porch}.|cellar chimney | Grandpa likes to sit on the front {porch} in the evening.|cellar rafter",
      "veranda doorway",
    ),
    word(
      "veranda verandas",
      "a roofed platform along the outside of a house, often with a rail",
      "游廊；阳台",
      "We had breakfast on the {veranda} overlooking the garden.|cellar chimney | The old house has a wide {veranda} on three sides.|chimney rafter | They hung lanterns along the {veranda}.|chimney cellar",
      "porch balcony",
    ),
    word(
      "doorway doorways",
      "the space where a door opens into a room or building",
      "门口；门道",
      "She stood in the {doorway}, too shy to come in.|rafter chimney | The {doorway} is too narrow for the new sofa.|rafter chimney | Don't block the {doorway} with your bags.|rafter chimney",
      "door hallway",
    ),
    word(
      "corridor corridors",
      "a long passage in a building with doors to rooms",
      "走廊；通道",
      "The classrooms are along a long {corridor}.|chimney rafter | Don't run in the {corridors}.|chimneys rafters | The hospital {corridor} smelled of soap.|chimney rafter",
      "hallway passage",
    ),
    word(
      "cellar cellars",
      "a room under the ground below a house, used for storing things",
      "地窖；地下室",
      "We keep apples and potatoes in the cool {cellar}.|porch veranda | Steep steps lead down to the {cellar}.|veranda chimney | The old {cellar} was dark and damp.|veranda porch",
      "basement attic",
    ),
    word(
      "chimney chimneys",
      "a tall pipe or tower that carries smoke up from a fire",
      "烟囱",
      "Smoke curled out of the {chimney}.|cellar corridor | The factory {chimneys} could be seen for miles.|cellars corridors | Birds built a nest in the old {chimney}.|corridor doorway",
      "fireplace funnel",
    ),
    word(
      "rafter rafters",
      "one of the sloping wooden beams that hold up a roof",
      "椽子",
      "Old wooden {rafters} held up the barn roof.|cellars doorways | Bats were sleeping in the {rafters}.|cellars corridors | The cheering filled the hall to the {rafters}.|cellars doorways",
      "beam pillar",
    ),
    word(
      "conservatory conservatories",
      "a glass room attached to a house, for plants; a school of music",
      "玻璃暖房；音乐学院",
      "Grandma grows tomatoes in her sunny {conservatory}.|cellar corridor | We had tea in the {conservatory} and watched the rain.|cellar chimney | She studied the piano at a {conservatory} in Vienna.|cellar chimney",
      "greenhouse conservation",
    ),
    word(
      "brickwork",
      "the bricks of a wall or building; the way they are laid",
      "砖砌结构；砌砖工程",
      "The old {brickwork} was cleaned until it looked red again.|veranda doorway | Cracks in the {brickwork} let water in.|veranda doorway | The {brickwork} on the church has a lovely pattern.|veranda doorway",
      "masonry bricks",
    ),
    word(
      "architectural architecturally",
      "about the design of buildings",
      "建筑学的；建筑上的",
      "The city is famous for its {architectural} beauty.|structural functional | The old station is an {architectural} gem.|underground external | She won an {architectural} prize for the new library.|structural functional",
      "architect structural",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *porch* covers the door, a *veranda* runs along the side, a *doorway* is the opening, a *corridor* is a long passage, and a *cellar* is below ground.",
        "*porch* 遮住大门，*veranda* 沿房子侧面延伸，*doorway* 是门口，*corridor* 是长走廊，*cellar* 在地下。",
      ),
      meaning: t(
        "Smoke goes up a *chimney*, *rafters* hold the roof, a *conservatory* is a glass room, *brickwork* is the bricks, and *architectural* is about design.",
        "烟从 *chimney* 升起，*rafters* 撑起屋顶，*conservatory* 是玻璃房间，*brickwork* 是砖砌部分，*architectural* 与建筑设计有关。",
      ),
      spell: t(
        "*Veranda* can also be *verandah*; *corridor* ends *-or*; *architectural* has ch said as k.",
        "*veranda* 也可写作 *verandah*；*corridor* 以 *-or* 结尾；*architectural* 中 ch 读 k。",
      ),
    },
    notes: `
      porch|waiting out the rain;a parcel;sitting in the evening|a porch covers the front door; a veranda runs along the side|porch 是门廊；veranda 是游廊|cellar=you can't wait out the rain under the ground at the front, or sit on a cellar=cellar 是地窖;rafter=you can't wait or sit on a roof beam=rafter 是椽子;chimney=a parcel isn't left in a chimney=chimney 是烟囱|on the porch · the front porch|*porch* rhymes with *torch*|*porch* 与 *torch* 押韵
      veranda|breakfast over a garden;three sides of a house;lanterns|a veranda runs along a house; a balcony sticks out from an upper floor|veranda 是游廊；balcony 是阳台|cellar=you don't have breakfast overlooking the garden from underground, or hang lanterns along it=cellar 是地窖;chimney=a house doesn't have a chimney on three sides or breakfast on one=chimney 是烟囱;rafter=*a wide rafter on three sides* isn't a place to sit=rafter 是椽子|on the veranda · a shady veranda|also spelled *verandah*|也拼作 *verandah*
      doorway|too shy to come in;a narrow sofa;bags in the way|a doorway is the opening; a door is what closes it|doorway 是门口；door 是门|rafter=you can't stand in a roof beam or block it with bags=rafter 是椽子;chimney=a sofa doesn't need to fit through a chimney=chimney 是烟囱|in the doorway · block the doorway|*door* + *way*|*door* 加 *way*
      corridor|classrooms along it;no running;a hospital smell|a corridor is a long passage; a hallway is the entrance area|corridor 是走廊；hallway 是门厅|chimney/chimneys=classrooms aren't along a chimney, and you can't run in one=chimney 是烟囱;rafter/rafters=classrooms aren't along a roof beam, and you don't run in rafters=rafter 是椽子|along the corridor · a long corridor|*corridor* ends *-or*|*corridor* 以 *-or* 结尾
      cellar|apples and potatoes;steep steps down;dark and damp|a cellar is below ground; an attic is under the roof|cellar 是地窖；attic 是阁楼|porch=a porch isn't cool storage, and steps don't lead down to it=porch 是门廊;veranda=a veranda is outside in the light, not down steep steps=veranda 是游廊;chimney=steps don't lead down to a chimney=chimney 是烟囱|in the cellar · a wine cellar|*cellar* sounds like *seller*|*cellar* 与 *seller* 同音
      chimney|smoke curling out;factories seen for miles;a bird's nest|a chimney carries smoke up; a fireplace is where the fire burns|chimney 是烟囱；fireplace 是壁炉|cellar/cellars=smoke doesn't curl out of an underground room, and cellars can't be seen for miles=cellar 是地窖;corridor/corridors=smoke doesn't rise out of a passage, and corridors aren't seen for miles=corridor 是走廊;doorway=birds don't nest in an opening for a door=doorway 是门口|a factory chimney · up the chimney|*chimney* is CHIM · nee|*chimney* 读 CHIM · nee
      rafter|a barn roof;sleeping bats;cheering filling a hall|a rafter slopes up to the roof; a beam is any long heavy bar|rafter 是椽子；beam 是梁|cellars=underground rooms don't hold up a roof or fill to the top with cheering=cellar 是地窖;doorways=openings for doors don't hold up a roof, and *to the doorways* isn't the top of a hall=doorway 是门口;corridors=bats don't sleep high up in passages=corridor 是走廊|in the rafters · to the rafters|*filled to the rafters* means completely full|*filled to the rafters* 意为挤满
      conservatory|tomatoes in the sun;tea in the rain;the piano in Vienna|a conservatory is a glass room or a music school; conservation is protecting nature|conservatory 是玻璃暖房、音乐学院；conservation 是保护|cellar=tomatoes don't grow in a dark cellar, and you can't study piano at one=cellar 是地窖;corridor=you don't grow tomatoes in a passage=corridor 是走廊;chimney=you don't have tea in a chimney or study piano at one=chimney 是烟囱|a sunny conservatory · a music conservatory|*conserve* gives *conservatory*|*conserve* 派生 *conservatory*
      brickwork|cleaned until red;cracks letting water in;a pattern on a church|brickwork is the bricks of a wall; masonry includes stone|brickwork 是砖砌结构；masonry 是砖石结构|veranda=a veranda doesn't turn red when cleaned or have cracks of bricks=veranda 是游廊;doorway=*the doorway on the church has a pattern of bricks* isn't the word for the bricks=doorway 是门口|old brickwork · cracks in the brickwork|*brick* + *work*|*brick* 加 *work*
      architectural|a city's beauty;an old station;a prize for a library|architectural is about design; an architect is the designer|architectural 是建筑的；architect 是建筑师|structural=a city isn't famous for the parts that hold it up, and a design prize isn't structural=structural 是结构的;functional=a city isn't famous for being useful, and a design prize isn't for usefulness alone=functional 是功能的;underground=an old station isn't an underground gem of design=underground 是地下的;external=*an external gem* isn't English=external 是外部的|an architectural gem · architectural style|*architect* gives *architectural*|*architect* 派生 *architectural*
    `,
  },
});

/** topics are the word topics of engineering and building. */
export const topics: readonly TopicDef[] = [building, parts].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [building, parts].map((v) => v.batch);
