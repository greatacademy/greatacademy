// C2 words of belief and ritual: wrongdoing, spirits and those who withdraw from the world, and the words of grand
// buildings, memorials and the air that surrounds them (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const spiritsAndSolitude = vocabularyTopic({
  id: "c2-words-belief-and-ritual-1",
  title: t("Belief and ritual, 1", "信仰与仪式（一）"),
  summary: t(
    "Spirits and those who withdraw: sin, a devil, a ghost, an apostle, ordain, a cloister, a hermit, a recluse, incense and infernal.",
    "神灵与隐居者：罪、魔鬼、鬼魂、使徒、授圣职、回廊、隐士、隐居者、香和地狱般的。",
  ),
  intro: t(
    "Many faiths speak of **sin**, an act thought to break a holy law, and stories tell of a **devil**, an evil spirit, and of a **ghost**, the spirit of a dead person seen by the living. An **apostle** is one of the first followers sent to spread a faith, or anyone who strongly backs an idea. To **ordain** is to make someone a priest in a formal ceremony. A **cloister** is a covered walk around a quiet garden in a monastery, and a **cloistered** life is shut away from the world. A **hermit** lives alone, often for religious reasons, and a **recluse** avoids other people. **Incense** gives a sweet smoke when burned, and **infernal** means of hell, or very annoying.",
    "许多信仰都讲 **sin**（罪），即违背神圣律法的行为；故事里有 **devil**（魔鬼），一种邪恶的灵；还有 **ghost**（鬼魂），即生者看到的死者之灵。**apostle**（使徒）是被派去传播信仰的最早追随者，也指某种思想的坚定拥护者。**ordain**（授圣职）是在正式仪式中任命某人为神职人员。**cloister**（回廊）是修道院里环绕安静庭院的有顶走廊，**cloistered**（与世隔绝的）生活远离尘世。**hermit**（隐士）独自生活，常出于宗教原因；**recluse**（隐居者）回避他人。**incense**（香）燃烧时散发甜香的烟；**infernal**（地狱的）指与地狱有关的，或令人极其恼火的。",
  ),
  prerequisites: ["c1-words-belief-2"],
  words: [
    word(
      "sin sins sinned sinning",
      "an act that is thought to break a religious or moral law",
      "罪；罪过",
      "In the old story, telling a lie was a serious {sin}.|cloister hermit | They believed that greed was a {sin}.|cloister hermit | It would be a {sin} to waste such good food.|cloister hermit",
      "cloister hermit",
    ),
    word(
      "devil devils",
      "an evil spirit, or the chief spirit of evil in some religions",
      "魔鬼；恶魔",
      "In the play, a man sells his soul to the {devil}.|hermit cloister | The mask showed a {devil} with horns and red eyes.|hermit cloister | Speak of the {devil}: here he comes now!|hermit cloister",
      "hermit cloister",
      "ghost",
    ),
    word(
      "ghost ghosts",
      "the spirit of a dead person that some people believe can be seen",
      "鬼魂；幽灵",
      "The children told {ghost} stories around the campfire.|cloister sin | People say a {ghost} walks the halls of the castle at night.|cloister sin | She went pale, as if she had seen a {ghost}.|cloister sin",
      "cloister sin",
      "devil",
    ),
    word(
      "apostle apostles",
      "one of the first followers sent out to spread a faith; a strong supporter of an idea",
      "使徒；倡导者",
      "The painting shows the twelve {apostles} at a long table.|incenses recluses | She was an early {apostle} of healthy school meals.|infernal incense | He became the leading {apostle} of solar power in his town.|recluse cloister",
      "recluse cloister",
    ),
    word(
      "ordain ordains ordained ordaining",
      "to make someone a priest or minister in a formal ceremony; to order officially",
      "授予圣职；规定",
      "He was {ordained} as a priest at the age of thirty.|cloistered sinned | The church will {ordain} three new ministers on Sunday.|cloister sin | The law {ordained} that every child should go to school.|cloistered sinned",
      "cloister sin",
    ),
    word(
      "cloister cloisters cloistered",
      "a covered walk around a garden in a monastery; as an adjective, shut away from the world",
      "回廊；与世隔绝的",
      "The monks walked slowly through the {cloister}.|devil incense | Shade from the {cloisters} kept the garden cool.|devils sins | After years of {cloistered} study in the lab, she found parties hard.|ordained incense",
      "devil incense",
    ),
    word(
      "hermit hermits",
      "a person who lives alone, far from others, often for religious reasons",
      "隐士",
      "The {hermit} lived in a cave and ate berries and roots.|devil sin | Monks once lived as {hermits} in the desert.|devils sins | After the war, he became a {hermit} in the hills.|devil sin",
      "devil sin",
      "recluse",
    ),
    word(
      "recluse recluses reclusive",
      "a person who lives alone and avoids other people",
      "隐居者；遁世者",
      "The famous writer became a {recluse} and never gave interviews.|devil sin | Our neighbor is a {recluse} who only comes out to feed the birds.|devil sin | The {reclusive} painter left her house only once a year.|infernal ordained",
      "devil sin",
      "hermit",
    ),
    word(
      "incense",
      "a substance that gives a sweet smell when it is burned",
      "香；熏香",
      "The smell of {incense} filled the temple.|sin cloister | She lit a stick of {incense} before she sat down to read.|sin cloister | Smoke from the {incense} curled up toward the roof.|hermit devil",
      "sin cloister",
    ),
    word(
      "infernal",
      "of hell; very annoying",
      "地狱的；令人厌烦的",
      "Turn off that {infernal} alarm, it has been ringing for an hour!|cloistered ordained | The poem describes the {infernal} fires below the earth.|cloistered reclusive | That {infernal} machine has broken down again.|cloistered reclusive",
      "cloistered ordained",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A priest is *ordained*; monks walk in a *cloister*; you burn *incense*; you sell your soul to the *devil*; you look as if you had seen a *ghost*.",
        "神父被 *ordain*；修士在 *cloister* 散步；点 *incense*；把灵魂卖给 *devil*；脸色像见了 *ghost*。",
      ),
      meaning: t(
        "A *hermit* lives alone, often for faith; a *recluse* simply avoids people; an *apostle* spreads a faith or an idea; *infernal* is of hell, or very annoying.",
        "*hermit* 常因信仰独居；*recluse* 只是回避他人；*apostle* 传播信仰或思想；*infernal* 指地狱的或烦人的。",
      ),
      spell: t(
        "*Apostle* has a silent t; *ghost* has a silent h; *sin* doubles its n: *sinned*.",
        "*apostle* 中 t 不发音；*ghost* 中 h 不发音；*sin* 双写 n：*sinned*。",
      ),
    },
    notes: `
      sin|telling a lie;greed;wasting good food|a sin breaks a religious law; a crime breaks the law of the land|sin 是罪孽；crime 是犯罪|cloister=a cloister is a covered walk, not a wrong act=cloister 是回廊;hermit=a hermit is a person, not a wrong act=hermit 是隐士|commit a sin · a sin to waste|double n in *sinned*|*sinned* 中 n 双写
      devil|selling a soul;horns and red eyes;here he comes now|a devil is an evil spirit; a ghost is a dead person's spirit|devil 是魔鬼；ghost 是鬼魂|hermit=a hermit is a person living alone, not an evil spirit=hermit 是隐士;cloister=a cloister is a covered walk, not a spirit=cloister 是回廊|speak of the devil · the devil's work|*devil* ends *-il*|以 *-il* 结尾
      ghost|campfire stories;the halls of a castle;going pale|a ghost is the spirit of a dead person; a devil is an evil spirit|ghost 是鬼魂；devil 是魔鬼|sin=a sin is a wrong act, not a spirit=sin 是罪;cloister=a cloister is a covered walk, not a spirit=cloister 是回廊|ghost story · see a ghost|silent h: *gh-ost*|h 不发音
      apostle|twelve at a long table;healthy school meals;solar power|an apostle spreads a faith or idea; a disciple follows and learns|apostle 是使徒、倡导者；disciple 是门徒|incenses/incense=incense is a sweet smoke, not people at a table=incense 是香;recluses/recluse=a recluse avoids people, the opposite of spreading an idea=recluse 是隐居者;infernal=infernal means of hell, not a supporter=infernal 是地狱的;cloister=a cloister is a covered walk, not a supporter=cloister 是回廊|the twelve apostles · an apostle of reform|silent t: *apos-le*|t 不发音
      ordain|a priest at thirty;three new ministers;every child at school|to ordain is to make a priest or to order; to appoint is to choose for any job|ordain 是授圣职、规定；appoint 是任命|cloistered/cloister=to be cloistered is to be shut away, not made a priest=cloistered 是与世隔绝的;sinned/sin=to sin is to do wrong, not to be made a priest=sin 是犯罪|ordain a priest · be ordained|*ordain* ends *-ain*|以 *-ain* 结尾
      cloister|monks walking;shade on a garden;years in the lab|a cloister is a covered walk in a monastery; a corridor is any inside passage|cloister 是回廊；corridor 是走廊|devil/devils=a devil is a spirit, not a walk=devil 是魔鬼;incense=incense is a sweet smoke, not a walk=incense 是香;sins=a sin is a wrong act, it gives no shade=sin 是罪;incense=incense is a sweet smoke, not a way of studying=incense 是香;ordained=ordained means made a priest, not shut away=ordained 是被授圣职的|a cloistered life · the cloisters of a college|*clois-* with *oi*|中间是 *oi*
      hermit|a cave and berries;the desert;the hills after a war|a hermit lives alone, often for faith; a nomad moves from place to place|hermit 是隐士；nomad 是游牧者|devil/devils=a devil is an evil spirit, not a person living in a cave=devil 是魔鬼;sin/sins=a sin is a wrong act, not a person=sin 是罪;ghost=a ghost is a spirit, not a living person=ghost 是鬼魂|live as a hermit · a hermit crab|*her* + *mit*|*her* 加 *mit*
      recluse|a writer with no interviews;feeding the birds;a painter once a year|a recluse avoids people; an introvert simply prefers quiet|recluse 是隐居者；introvert 是内向的人|devil=a devil is an evil spirit, not a shy writer=devil 是魔鬼;sin=a sin is a wrong act, not a person=sin 是罪;infernal=infernal means of hell, not shut away=infernal 是地狱的;ordained=ordained means made a priest, not living alone=ordained 是被授圣职的|become a recluse · a reclusive life|*re-* + *cluse*, as in *exclude*|与 *exclude* 同源
      incense|a temple;a stick before reading;smoke curling up|incense is burned for its smell; perfume is put on the skin|incense 是香；perfume 是香水|sin=a sin is a wrong act, it gives no smell=sin 是罪;cloister=a cloister is a covered walk, it cannot be lit=cloister 是回廊;hermit=a hermit is a person, not smoke=hermit 是隐士;devil=a devil is a spirit, not smoke=devil 是魔鬼|burn incense · a stick of incense|*in-* + *cense*|*in-* 加 *cense*
      infernal|an alarm for an hour;fires below the earth;a broken machine|infernal is of hell or annoying; eternal means lasting forever|infernal 是地狱的、恼人的；eternal 是永恒的|cloistered=cloistered means shut away, not annoying=cloistered 是与世隔绝的;ordained=ordained means made a priest, not annoying=ordained 是被授圣职的;reclusive=reclusive means avoiding people, not annoying=reclusive 是隐居的|an infernal noise · infernal fires|*inferno* is a great fire|*inferno* 是大火
    `,
  },
});

const monumentsAndMemory = vocabularyTopic({
  id: "c2-words-belief-and-ritual-2",
  title: t("Belief and ritual, 2", "信仰与仪式（二）"),
  summary: t(
    "Grand buildings and how we honor: a mausoleum, an obituary, a spire, an edifice, a pedestal, a promenade, mystique, artifice, repose and glory in.",
    "宏伟建筑与纪念：陵墓、讣告、尖塔、大厦、基座、海滨步道、神秘感、技巧、安息和以……为荣。",
  ),
  intro: t(
    "A **mausoleum** is a grand building that holds the tomb of someone important, and an **obituary** is a newspaper report of a person's life after they die. A **spire** is a tall, pointed tower on a church, and an **edifice** is any large, impressive building, or a whole system built up over time. A statue stands on a **pedestal**, and to put someone on a pedestal is to admire them too much. A **promenade** is a wide path for walking, often by the sea. **Mystique** is a mysterious charm, and **artifice** is clever skill used to trick. **Repose** is rest or calm, and to **glory in** something is to take great pleasure in it.",
    "**mausoleum**（陵墓）是安放要人墓穴的宏伟建筑；**obituary**（讣告）是人去世后报纸上关于其生平的报道。**spire**（尖塔）是教堂上高而尖的塔；**edifice**（大厦）是任何高大雄伟的建筑，也指长期建起的整套体系。雕像立在 **pedestal**（基座）上，把某人放在基座上就是过分崇拜他。**promenade**（步道）是供散步的宽阔道路，常在海边。**mystique**（神秘感）是神秘的魅力；**artifice**（技巧、诡计）是用来骗人的巧妙手段。**repose**（安息、宁静）是休息或平静；**glory in**（以……为荣）是从某事中获得极大乐趣。",
  ),
  prerequisites: ["c2-words-belief-and-ritual-1", "c1-words-public-life-2"],
  words: [
    word(
      "mausoleum mausoleums",
      "a large, grand building that holds the tomb of a person or family",
      "陵墓",
      "The emperor was buried in a marble {mausoleum}.|promenade pedestal | Visitors came from far away to see the great {mausoleum}.|promenade spire | The family {mausoleum} stood at the top of the hill.|promenade pedestal",
      "promenade pedestal",
    ),
    word(
      "obituary obituaries",
      "a report in a newspaper about the life of someone who has just died",
      "讣告",
      "Her {obituary} said she had taught music for fifty years.|mystique artifice | I read the {obituaries} every morning.|pedestals promenades | The {obituary} described him as a kind and funny man.|mystique artifice",
      "mystique artifice",
    ),
    word(
      "spire spires",
      "a tall, pointed tower on top of a church",
      "尖塔",
      "The church {spire} could be seen from miles away.|repose mystique | Lightning struck the {spire} during the storm.|promenade obituary | The city's skyline is full of old {spires}.|obituaries pedestals",
      "pedestal repose",
    ),
    word(
      "edifice edifices",
      "a large, impressive building; a large system built up over time",
      "大厦；体系",
      "The bank was a grand stone {edifice} with tall columns.|obituary repose | The whole {edifice} of his argument rested on one false fact.|mystique repose | They pulled down the old {edifice} to build a park.|obituary mystique",
      "obituary artifice",
    ),
    word(
      "pedestal pedestals",
      "the base on which a statue stands",
      "基座；底座",
      "The statue of the poet stood on a stone {pedestal}.|promenade obituary | Fans put the singer on a {pedestal} and forgot she was human.|promenade repose | The vase sat on a {pedestal} in the middle of the hall.|promenade spire",
      "promenade spire",
    ),
    word(
      "promenade promenades",
      "a wide path for walking, especially along the sea",
      "海滨步道；散步场所",
      "We walked along the {promenade} and watched the waves.|pedestal mausoleum | Cafés line the {promenade} by the beach.|pedestal mausoleum | On summer evenings the {promenade} is full of families.|pedestal mausoleum",
      "pedestal mausoleum",
    ),
    word(
      "mystique",
      "a mysterious charm that makes something seem special",
      "神秘感；神秘魅力",
      "The old film star kept her {mystique} by never giving interviews.|repose pedestal | Part of the {mystique} of the desert is its silence.|promenade pedestal | Explaining the trick spoiled its {mystique}.|repose pedestal",
      "artifice repose",
    ),
    word(
      "artifice artifices",
      "clever skill, especially when used to trick people",
      "技巧；诡计",
      "The magician's {artifice} fooled everyone in the room.|repose mausoleum | Her paintings look simple, without any {artifice}.|repose mausoleum | The novel's ending felt like {artifice}, too neat to be true.|repose promenade",
      "mystique repose",
    ),
    word(
      "repose reposes reposed",
      "rest, sleep or calm",
      "休息；安宁",
      "In {repose}, her face looked young and peaceful.|artifice mystique | The garden is a place of {repose} in the busy city.|artifice mystique | The cat lay in perfect {repose} by the fire.|artifice mystique",
      "artifice mystique",
    ),
    word(
      "glory~in glories~in gloried~in glorying~in",
      "to take great pride and pleasure in something",
      "以……为荣；陶醉于",
      "The team {gloried in} their victory all evening.|reposed~in ordained~in | She {glories in} her freedom now that school is over.|reposes~in ordains~in | Don't {glory in} other people's mistakes.|repose~in ordain~in",
      "repose~in ordain~in",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Someone is buried in a *mausoleum*; a statue stands on a *pedestal*; you walk along the *promenade*; you see a church *spire* from far away; you *glory in* a win.",
        "人葬在 *mausoleum*；雕像立在 *pedestal*；沿 *promenade* 散步；远远看见教堂 *spire*；*glory in* 胜利。",
      ),
      meaning: t(
        "An *obituary* tells a life after death; an *edifice* is a grand building or system; *mystique* is mysterious charm; *artifice* is clever trickery; *repose* is rest.",
        "*obituary* 是讣告；*edifice* 是大厦或体系；*mystique* 是神秘魅力；*artifice* 是巧妙的诡计；*repose* 是安息。",
      ),
      spell: t(
        "*Mausoleum* begins *mauso-*; *obituary* ends *-ary*; *mystique* ends *-ique*; *glory* becomes *gloried* and *glories*.",
        "*mausoleum* 以 *mauso-* 开头；*obituary* 以 *-ary* 结尾；*mystique* 以 *-ique* 结尾；*glory* 变为 *gloried*、*glories*。",
      ),
    },
    notes: `
      mausoleum|an emperor in marble;visitors from far away;the top of the hill|a mausoleum is a building for tombs; a grave is a hole in the ground|mausoleum 是陵墓；grave 是坟墓|promenade=a promenade is a path for walking, not a tomb=promenade 是步道;pedestal=a pedestal holds a statue, not a body=pedestal 是基座;spire=a spire is a church tower, not a tomb=spire 是尖塔|a marble mausoleum · a family mausoleum|named after King *Mausolus*|源自国王 *Mausolus*
      obituary|fifty years of music;every morning;a kind and funny man|an obituary tells a dead person's life; a biography tells any life in a book|obituary 是讣告；biography 是传记|mystique=mystique is a charm, not a report=mystique 是神秘感;artifice=artifice is clever trickery, not a report=artifice 是技巧;pedestals=a pedestal holds a statue, it is not read=pedestal 是基座;promenades=a promenade is a path, it is not read=promenade 是步道|read the obituaries · write an obituary|*obit-* + *-uary*|以 *-uary* 结尾
      spire|miles away;lightning in a storm;a skyline|a spire is a pointed church tower; a dome is round|spire 是尖塔；dome 是圆顶|repose=repose is rest, not a tower=repose 是安息;mystique=mystique is a charm, it cannot be seen from miles away=mystique 是神秘感;promenade=a promenade is a flat path, lightning would not strike it first=promenade 是步道;obituary=an obituary is a report, not a tower=obituary 是讣告;obituaries/pedestals/pedestal=a skyline is made of towers, not reports or statue bases=spire 是尖塔|a church spire · the spires of the city|*spire* ends *-ire*|以 *-ire* 结尾
      edifice|a bank with columns;an argument resting on one fact;a park in its place|an edifice is a grand building or system; a structure is anything built|edifice 是大厦、体系；structure 是结构|obituary=an obituary is a report, not a building=obituary 是讣告;repose=repose is rest, not a building=repose 是安息;mystique=mystique is a charm, not a system=mystique 是神秘感;artifice=artifice is trickery, not a building=artifice 是技巧|a grand edifice · the edifice of science|*edi-* as in *edify*|与 *edify* 同源
      pedestal|a poet's statue;a singer admired too much;a vase in a hall|a pedestal holds up a statue; a platform holds people|pedestal 是基座；platform 是平台|promenade=a promenade is a path, not a base=promenade 是步道;obituary=an obituary is a report, nothing stands on it=obituary 是讣告;repose=repose is rest, not a base=repose 是安息;spire=a spire is a tower, not a base=spire 是尖塔|put on a pedestal · a stone pedestal|*ped-* means foot, as in *pedal*|*ped-* 表示脚
      promenade|watching the waves;cafés by the beach;summer evenings|a promenade is a wide walking path by the sea; a pier reaches out into the sea|promenade 是海滨步道；pier 是码头|pedestal=a pedestal holds a statue, you cannot walk along it=pedestal 是基座;mausoleum=a mausoleum holds tombs, it has no cafés along it=mausoleum 是陵墓|walk along the promenade · the seafront promenade|ends *-ade*, as in *parade*|以 *-ade* 结尾
      mystique|a film star with no interviews;the silence of the desert;a trick explained|mystique is a charm of mystery; a mystery is something not understood|mystique 是神秘魅力；mystery 是谜|repose=repose is rest, it is not kept by silence=repose 是安息;pedestal=a pedestal holds a statue, not a charm=pedestal 是基座;promenade=a promenade is a path, not a charm=promenade 是步道;artifice=artifice is trickery, not mysterious charm=artifice 是技巧|keep its mystique · an air of mystique|French spelling: *-ique*|法语拼法 *-ique*
      artifice|a magician;simple paintings;a neat ending|artifice is clever trickery; art is any skilled creation|artifice 是技巧、诡计；art 是艺术|repose=repose is rest, it fools no one=repose 是安息;mausoleum=a mausoleum is a tomb building, not a trick=mausoleum 是陵墓;promenade=a promenade is a path, not a trick=promenade 是步道;mystique=mystique is a mysterious charm, not trickery=mystique 是神秘感|without artifice · pure artifice|*arti-* as in *art*, + *-fice*|与 *art* 同源
      repose|a face looking young;a garden in a busy city;a cat by the fire|repose is calm rest; sleep is the state of being asleep|repose 是安息；sleep 是睡眠|artifice=artifice is a trick, not rest=artifice 是技巧;mystique=mystique is a charm, not rest=mystique 是神秘感|in repose · a place of repose|*re-* + *pose*|*re-* 加 *pose*
      glory in|a team after a win;freedom after school;other people's mistakes|to glory in is to delight in; to boast is to talk proudly|glory in 是以……为荣；boast 是吹嘘|reposed in/reposes in/repose in=to repose is to rest, not to delight=repose 是安息;ordained in/ordains in/ordain in=to ordain is to make a priest, not to delight=ordain 是授圣职|glory in a win · glory in freedom|*glory*, *glories*, *gloried*|y 变 i
    `,
  },
});

/** topics are the word topics of belief and ritual. */
export const topics: readonly TopicDef[] = [spiritsAndSolitude, monumentsAndMemory].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [spiritsAndSolitude, monumentsAndMemory].map((v) => v.batch);
