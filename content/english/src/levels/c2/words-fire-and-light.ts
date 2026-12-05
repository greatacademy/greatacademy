// C2 words of fire and light: flames, smells, wax and burning, and the words of sight, size, sound and weight in the
// world around us (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const flameAndScent = vocabularyTopic({
  id: "c2-words-fire-and-light-1",
  title: t("Fire and light, 1", "火与光（一）"),
  summary: t(
    "Flames and smells: a flame, a scent, a fragrance, fume, wax, tan, singe, stoke, etch and dim.",
    "火焰与气味：火焰、气味、香气、冒烟、蜡、晒黑、烧焦、添火、蚀刻和昏暗的。",
  ),
  intro: t(
    "A **flame** is the bright, hot gas that rises from a fire, and a candle is made of **wax** that melts as it burns. A **scent** is a smell, often a pleasant one, and a **fragrance** is a sweet smell, or a perfume. **Fumes** are strong, unpleasant gases or smoke, and to **fume** is also to be very angry. The sun can **tan** your skin, making it browner. To **singe** is to burn slightly at the edges, and to **stoke** a fire is to add fuel to keep it burning. To **etch** is to cut a picture into glass or metal. **Dim** light is not bright.",
    "**flame**（火焰）是火上升起的明亮炽热的气体；蜡烛由燃烧时会融化的 **wax**（蜡）制成。**scent**（气味）是一种气味，常是好闻的；**fragrance**（香气）是甜美的气味，或香水。**fumes**（烟雾）是刺鼻难闻的气体或烟；**fume** 也指非常生气。太阳会 **tan**（晒黑）你的皮肤。**singe**（烧焦）是把边缘轻微烧焦；**stoke**（添火）是给火加燃料让它继续燃烧。**etch**（蚀刻）是在玻璃或金属上刻出图案。**dim**（昏暗的）光不明亮。",
  ),
  prerequisites: ["c1-words-light-sound-and-fire-2"],
  words: [
    word(
      "flame flames",
      "the hot, bright, burning gas that you see in a fire",
      "火焰；火苗",
      "The candle {flame} flickered in the wind.|wax scent | The old barn went up in {flames}.|fumes scents | He held the marshmallow over the {flame} until it turned brown.|wax scent",
      "wax scent",
    ),
    word(
      "scent scents scented",
      "a smell, especially a pleasant one; the smell an animal leaves behind",
      "气味；香味；（动物留下的）气味",
      "The {scent} of roses filled the garden.|wax flame | The dogs followed the fox's {scent} through the woods.|wax flame | She bought {scented} candles that smell of vanilla.|singed etched",
      "wax flame",
      "fragrance",
    ),
    word(
      "fragrance fragrances",
      "a sweet or pleasant smell; a perfume",
      "香气；香水",
      "The {fragrance} of fresh bread drifted from the bakery.|wax flame | This soap has a light lemon {fragrance}.|wax flame | The shop sells {fragrances} from all over the world.|flames waxes",
      "wax flame",
      "scent",
    ),
    word(
      "fume fumes fumed",
      "strong, unpleasant gases or smoke; to be very angry",
      "（难闻的）烟雾；生气",
      "The {fumes} from the old bus made us cough.|scents flames | Paint {fumes} can give you a headache, so open the window.|scents flames | He {fumed} when he found his bike had been taken.|tanned stoked",
      "scent flame",
    ),
    word(
      "wax waxes",
      "a soft substance that melts when heated, used to make candles and polish",
      "蜡",
      "Hot {wax} dripped down the side of the candle.|flame fume | She rubbed {wax} on the wooden table to make it shine.|scent fume | Bees make {wax} to build their honeycomb.|scent fragrance",
      "flame fume",
    ),
    word(
      "tan tans",
      "to make skin browner by being in the sun; the brown color skin gets from the sun",
      "晒黑；（皮肤的）晒黑色",
      "She came back from the beach with a deep {tan}.|wax flame | Some people {tan} easily, while others burn.|etch stoke | Fair skin does not {tan}; it turns red.|etch stoke",
      "etch stoke",
    ),
    word(
      "singe singes singed singeing",
      "to burn something slightly, on the edges or the surface",
      "烧焦（边缘或表面）",
      "He leaned too close to the candle and {singed} his eyebrows.|etched tanned | The iron was too hot and {singed} her shirt.|etched dimmed | Careful not to {singe} the edges of the toast.|etch stoke",
      "etch stoke",
    ),
    word(
      "stoke stokes stoked",
      "to add fuel to a fire and stir it so it burns well; to make a feeling stronger",
      "给……添燃料；煽动",
      "Grandpa {stoked} the fire with more logs.|etched tanned | The engineer {stoked} the steam engine with coal.|etched singed | His angry words only {stoked} her fears.|etched tanned",
      "etch tan",
    ),
    word(
      "etch etches etched",
      "to cut lines or a picture into glass, metal or stone; to fix firmly in the memory",
      "蚀刻；铭刻",
      "Their names were {etched} into the glass of the window.|stoked tanned | The artist {etches} birds and flowers onto copper plates.|stokes tans | That day is {etched} in my memory forever.|stoked tanned",
      "stoke tan",
    ),
    word(
      "dim dimmer dimmest",
      "not bright; not clear or easy to see",
      "昏暗的；模糊的",
      "We read by the {dim} light of a single candle.|scented singed | The room was so {dim} that I couldn't see her face.|scented etched | I have only a {dim} memory of my first school.|scented singed",
      "scented singed",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A candle *flame* flickers and its *wax* drips; dogs follow a *scent*; bus *fumes* make you cough; you *stoke* a fire; you *singe* your eyebrows; names are *etched* in glass; you read by *dim* light.",
        "烛 *flame* 摇曳、*wax* 滴落；狗追踪 *scent*；公交车 *fumes* 让人咳嗽；*stoke* 火；*singe* 眉毛；名字 *etched* 在玻璃上；在 *dim* 的光下读书。",
      ),
      meaning: t(
        "A *scent* and a *fragrance* are both pleasant smells, and *fragrance* is also a perfume; to *tan* is to turn brown in the sun; to *fume* is to be very angry.",
        "*scent* 和 *fragrance* 都是好闻的气味，*fragrance* 也指香水；*tan* 是晒黑；*fume* 是非常生气。",
      ),
      spell: t(
        "*Singe* keeps its e before *-ing*: *singeing*, unlike *singing*; *scent* has a silent c; *dim* doubles its m: *dimmer*.",
        "*singe* 加 *-ing* 时保留 e：*singeing*，不同于 *singing*；*scent* 中 c 不发音；*dim* 双写 m：*dimmer*。",
      ),
    },
    notes: `
      flame|a candle in the wind;an old barn;a marshmallow|a flame is the burning gas; a spark is a tiny flying bit of fire|flame 是火焰；spark 是火花|wax=wax melts, it does not flicker as light=wax 是蜡;scent=a scent is a smell, not burning gas=scent 是气味;fumes=fumes are smoke, a barn does not go up in them=fume 是烟雾;scents=scents are smells, not fire=scent 是气味|go up in flames · a candle flame|*flame* ends with e|以 e 结尾
      scent|roses;a fox through the woods;vanilla candles|a scent is a smell; a stench is a very bad one|scent 是气味；stench 是恶臭|wax=wax is a substance, not a smell=wax 是蜡;flame=a flame is fire, not a smell=flame 是火焰;singed=singed means slightly burned, not smelling sweet=singe 是烧焦;etched=etched means cut into glass, not smelling=etch 是蚀刻|the scent of roses · follow a scent|silent c: *scent*|c 不发音
      fragrance|fresh bread;lemon soap;perfumes from the world|a fragrance is a sweet smell or perfume; an odor is any smell|fragrance 是香气；odor 是气味|wax=wax is a substance, it does not drift from a bakery=wax 是蜡;flame=a flame is fire, not a smell=flame 是火焰;flames=flames are fire, not perfumes=flame 是火焰;waxes=wax is not sold as perfume=wax 是蜡|a light fragrance · a fragrance shop|ends *-ance*|以 *-ance* 结尾
      fume|an old bus;paint and a headache;a missing bike|fumes are harmful gases; steam is water vapor|fumes 是有害烟雾；steam 是蒸汽|scents/scent=scents are pleasant smells, they do not make you cough=scent 是气味;flames/flame=flames are fire, not gas from a bus=flame 是火焰;tanned=to tan is to turn brown, not to be angry=tan 是晒黑;stoked=to stoke is to feed a fire, not to be angry=stoke 是添火|exhaust fumes · fume with anger|*fume*, *fumes*, *fumed*|*fume*、*fumes*、*fumed*
      wax|a dripping candle;a shining table;honeycomb|wax melts when heated; oil is a liquid|wax 是蜡；oil 是油|flame=a flame is fire, it does not drip=flame 是火焰;fume=fumes are gases, not a solid=fume 是烟雾;scent=a scent is a smell, you cannot rub it on a table=scent 是气味;fragrance=a fragrance is a smell, bees do not build with it=fragrance 是香气|candle wax · bees' wax|*wax* ends with x|以 x 结尾
      tan|a beach;people who burn;fair skin|to tan is to turn brown in the sun; to burn is to turn red and sore|tan 是晒黑；burn 是晒伤|wax=wax is a substance, not a skin color=wax 是蜡;flame=a flame is fire, not a color=flame 是火焰;etch=to etch is to cut lines, not to turn brown=etch 是蚀刻;stoke=to stoke is to feed a fire, not to turn brown=stoke 是添火|get a tan · a deep tan|*tan* doubles its n: *tanning*|*tanning* 中 n 双写
      singe|eyebrows and a candle;a hot iron;the edges of toast|to singe is to burn lightly; to scorch is to burn more deeply|singe 是烧焦边缘；scorch 是烧焦|etched/etch=to etch is to cut lines, not to burn=etch 是蚀刻;tanned=to tan is to turn brown in the sun, not to burn with a candle=tan 是晒黑;dimmed=to dim is to make less bright, not to burn=dim 是变暗;stoke=to stoke is to feed a fire, not to burn toast=stoke 是添火|singe your hair · singed edges|keeps e: *singeing*|保留 e：*singeing*
      stoke|more logs;a steam engine and coal;her fears|to stoke is to feed a fire or a feeling; to light is to start a fire|stoke 是添火、煽动；light 是点燃|etched=to etch is to cut lines, not to feed a fire=etch 是蚀刻;tanned=to tan is to turn brown, not to feed a fire=tan 是晒黑;singed=to singe is to burn lightly, not to add coal=singe 是烧焦|stoke the fire · stoke fears|*stoke* ends with e|以 e 结尾
      etch|names in a window;birds on copper;a day in memory|to etch is to cut lines into a surface; to paint is to put color on it|etch 是蚀刻；paint 是绘画|stoked/stokes=to stoke is to feed a fire, not to cut lines=stoke 是添火;tanned/tans=to tan is to turn brown, not to cut lines=tan 是晒黑|etched in memory · etch glass|ends *-tch*|以 *-tch* 结尾
      dim|a single candle;a face I couldn't see;my first school|dim is not bright; dark has no light at all|dim 是昏暗的；dark 是黑暗的|scented=scented means having a smell, not low light=scent 是气味;singed=singed means slightly burned, not low light=singe 是烧焦;etched=etched means cut in, the opposite of an unclear memory=etch 是蚀刻|dim light · a dim memory|double m in *dimmer*|*dimmer* 中 m 双写
    `,
  },
});

const sightSizeAndSound = vocabularyTopic({
  id: "c2-words-fire-and-light-2",
  title: t("Fire and light, 2", "火与光（二）"),
  summary: t(
    "Sight, size, sound and weight: blur, swift, erect, dwarf, brim, suffuse, reverberate, whistle, stink and encumber.",
    "视觉、大小、声音与重量：模糊、迅速的、竖立、使显得矮小、边缘、弥漫、回响、口哨、发臭和妨碍。",
  ),
  intro: t(
    "This topic gathers words of how the world looks, sounds and weighs on us. A **blur** is something you cannot see clearly. **Swift** means very fast. To **erect** is to build or put upright. To **dwarf** something is to make it look very small beside something bigger. The **brim** is the top edge of a cup, or the edge of a hat. Light or color can **suffuse** a place, spreading all through it. Sounds **reverberate** when they echo again and again. A **whistle** makes a high sound, from your lips or a small pipe. Things that **stink** smell very bad, and to **encumber** is to weigh down or get in the way.",
    "本主题收集世界如何呈现、发声和压在我们身上的词。**blur**（模糊）是看不清的东西。**swift**（迅速的）是非常快。**erect**（竖立、建造）是建起或立直。**dwarf**（使显得矮小）某物是让它在更大的东西旁显得很小。**brim**（边缘）是杯子的上沿，或帽檐。光或颜色可以 **suffuse**（弥漫）一处，遍布其中。声音 **reverberate**（回响）是一再回荡。**whistle**（口哨、哨子）是用嘴唇或小管发出的尖声。东西 **stink**（发臭）是气味很难闻；**encumber**（妨碍、拖累）是压住或碍事。",
  ),
  prerequisites: ["c2-words-fire-and-light-1", "c1-words-more-nature-2"],
  words: [
    word(
      "blur blurs blurred",
      "something that cannot be seen clearly; to make or become unclear",
      "模糊的东西；使模糊",
      "Without my glasses, the sign is just a {blur}.|brim whistle | The train went past in a {blur} of color.|brim whistle | Tears {blurred} her eyes as she waved goodbye.|erected dwarfed",
      "brim whistle",
    ),
    word(
      "swift swifter swiftest swiftly",
      "happening or moving very fast",
      "迅速的；敏捷的",
      "The police made a {swift} decision to close the road.|erect encumbered | A {swift} river carried the log away.|erect encumbered | The fox was {swift}, crossing the snow in seconds.|erect encumbered",
      "erect encumbered",
    ),
    word(
      "erect erects erected erecting",
      "to build something or put it in an upright position; standing straight up",
      "建造；竖立；直立的",
      "The town {erected} a statue of the famous scientist.|suffused reverberated | Workers {erect} a huge tent for the festival every summer.|suffuse reverberate | The soldier stood {erect}, not moving a muscle.|swift encumbered",
      "suffuse reverberate",
    ),
    word(
      "dwarf dwarfs dwarfed dwarfing",
      "to make something look very small by being much bigger than it",
      "使显得矮小",
      "The new tower {dwarfs} every other building in the city.|suffuses whistles | Our little boat was {dwarfed} by the huge ship.|suffused whistled | The giant trees {dwarf} the people walking below them.|suffuse whistle",
      "suffuse whistle",
    ),
    word(
      "brim brims brimmed brimming",
      "the top edge of a cup or bowl; the flat edge around the bottom of a hat; to be full to the top",
      "边缘；帽檐；满溢",
      "She filled the glass to the {brim}.|blur whistle | He wore a hat with a wide {brim} to keep off the sun.|blur whistle | Her eyes {brimmed} with tears.|whistled dwarfed",
      "blur whistle",
    ),
    word(
      "suffuse suffuses suffused",
      "to spread through something, especially of light, color or a feeling",
      "（光、色、感情）弥漫；充满",
      "The evening sky was {suffused} with pink light.|erected dwarfed | A warm glow {suffused} the room as the sun set.|erected dwarfed | Her letter was {suffused} with love for her family.|erected encumbered",
      "erect dwarf",
    ),
    word(
      "reverberate reverberates reverberated reverberating reverberation",
      "of a sound, to be repeated many times as an echo",
      "回响；回荡",
      "The thunder {reverberated} through the valley.|erected dwarfed | Her footsteps {reverberated} in the empty hall.|erected encumbered | The music {reverberates} off the stone walls of the church.|erects dwarfs",
      "erect dwarf",
    ),
    word(
      "whistle whistles whistled whistling",
      "to make a high sound by blowing through your lips or a small pipe; the pipe itself",
      "吹口哨；哨子",
      "He {whistled} a happy tune as he walked.|dwarfed erected | The referee blew the {whistle} to end the match.|brim blur | The kettle began to {whistle} on the stove.|dwarf erect",
      "dwarf erect",
    ),
    word(
      "stink stinks stank stunk",
      "to have a very strong, bad smell",
      "发臭；有难闻的气味",
      "The old fish {stank} so badly that we opened all the windows.|dwarfed erected | Rotten eggs {stink}.|dwarf erect | The whole bus {stinks} of smoke.|dwarfs erects",
      "dwarf erect",
    ),
    word(
      "encumber encumbers encumbered encumbrance unencumbered",
      "to make it hard for someone to move or act freely, by weighing them down",
      "妨碍；拖累；使负重",
      "The hikers were {encumbered} by heavy bags.|suffused erected | Old rules {encumber} the work of the new team.|suffuse dwarf | Free of luggage, she walked {unencumbered} through the station.|swift suffused",
      "suffuse erect",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A train goes past *in a blur*; you fill a glass *to the brim*; a town *erects* a statue; a ship *dwarfs* a boat; light *suffuses* the sky; thunder *reverberates*; old fish *stinks*.",
        "火车 *in a blur* 地驶过；把杯子倒 *to the brim*；镇上 *erect* 雕像；大船 *dwarf* 小艇；光 *suffuse* 天空；雷声 *reverberate*；臭鱼 *stink*。",
      ),
      meaning: t(
        "*Swift* is very fast; a *whistle* makes a high sound; to *encumber* is to weigh down; *unencumbered* is free of what weighs you down.",
        "*swift* 是迅速的；*whistle* 发出尖声；*encumber* 是拖累；*unencumbered* 是没有负担的。",
      ),
      spell: t(
        "*Stink*, *stank*, *stunk*; *blur* doubles its r: *blurred*; *whistle* has a silent t; *reverberate* has *-ber-*.",
        "*stink*、*stank*、*stunk*；*blur* 双写 r：*blurred*；*whistle* 中 t 不发音；*reverberate* 中是 *-ber-*。",
      ),
    },
    notes: `
      blur|a sign without glasses;a passing train;tears while waving|a blur cannot be seen clearly; a shadow is a dark shape|blur 是模糊的东西；shadow 是影子|brim=a brim is an edge, not an unclear sight=brim 是边缘;whistle=a whistle is a sound, not a sight=whistle 是口哨;erected=to erect is to build, not to make unclear=erect 是建造;dwarfed=to dwarf is to make look small, not unclear=dwarf 是使显得矮小|in a blur · blurred vision|double r: *blurred*|*blurred* 中 r 双写
      swift|a decision to close a road;a river and a log;a fox on snow|swift is very fast; sudden is unexpected|swift 是迅速的；sudden 是突然的|erect/erectly=erect means upright, not fast=erect 是直立的;encumbered=encumbered means weighed down, the opposite of fast=encumber 是拖累|a swift reply · move swiftly|*swift* ends *-ft*|以 *-ft* 结尾
      erect|a statue of a scientist;a festival tent;a soldier standing still|to erect is to build or set upright; to raise is to lift up|erect 是建造、竖立；raise 是举起|suffused/suffuse=to suffuse is to spread through, not to build=suffuse 是弥漫;reverberated/reverberate=to reverberate is to echo, not to build=reverberate 是回响;swift=swift means fast, not upright=swift 是迅速的;encumbered=encumbered means weighed down, not upright=encumber 是拖累|erect a statue · stand erect|*e-* + *rect*|*e-* 加 *rect*
      dwarf|a new tower;a boat and a ship;giant trees|to dwarf is to make look small; to shrink is to become smaller|dwarf 是使显得矮小；shrink 是缩小|suffuses/suffused/suffuse=to suffuse is to spread through, not to make look small=suffuse 是弥漫;whistles/whistled/whistle=to whistle is to make a sound, not to make look small=whistle 是吹口哨|dwarfed by · dwarf everything|*dwarf*, *dwarfs* or *dwarfed*|*dwarf*、*dwarfs*、*dwarfed*
      brim|a full glass;a hat in the sun;eyes full of tears|a brim is the top edge or a hat's edge; a rim is the edge of any round thing|brim 是边缘、帽檐；rim 是边沿|blur=a blur is an unclear sight, not an edge=blur 是模糊;whistle=a whistle is a sound or pipe, not an edge=whistle 是口哨;whistled=to whistle is to make a sound, not to be full=whistle 是吹口哨;dwarfed=to dwarf is to make look small, not to fill=dwarf 是使显得矮小|to the brim · brimming with|double m: *brimming*|*brimming* 中 m 双写
      suffuse|a pink evening sky;a warm glow at sunset;a loving letter|to suffuse is to spread all through; to cover is to lie over the top|suffuse 是弥漫；cover 是覆盖|erected/erect=to erect is to build, not to spread through=erect 是建造;dwarfed/dwarf=to dwarf is to make look small, not to spread through=dwarf 是使显得矮小;encumbered=encumbered means weighed down, not filled with love=encumber 是拖累|suffused with light · suffused with joy|*suf-* + *fuse*|*suf-* 加 *fuse*
      reverberate|thunder in a valley;footsteps in an empty hall;music in a church|to reverberate is to echo again and again; to ring is to sound like a bell|reverberate 是回响；ring 是鸣响|erected/erects/erect=to erect is to build, not to echo=erect 是建造;dwarfed/dwarfs/dwarf=to dwarf is to make look small, not to echo=dwarf 是使显得矮小;encumbered=encumbered means weighed down, not echoing=encumber 是拖累|reverberate through · the reverberation of|*re-* + *verber-* + *-ate*|*re-*、*verber-*、*-ate*
      whistle|a happy tune;a referee;a kettle|a whistle is a high sound or the pipe; a hum is made with closed lips|whistle 是口哨；hum 是哼唱|dwarfed/dwarf=to dwarf is to make look small, not to make a sound=dwarf 是使显得矮小;erected/erect=to erect is to build, not to make a sound=erect 是建造;brim=a brim is an edge, a referee does not blow it=brim 是边缘;blur=a blur is an unclear sight, not something blown=blur 是模糊|blow a whistle · whistle a tune|silent t: *whis-tle*|t 不发音
      stink|old fish and open windows;rotten eggs;a bus full of smoke|to stink is to smell very bad; to smell can be good or bad|stink 是发臭；smell 是有气味|dwarfed/dwarf/dwarfs=to dwarf is to make look small, not to smell=dwarf 是使显得矮小;erected/erect/erects=to erect is to build, not to smell=erect 是建造|stink of · stink badly|*stink*, *stank*, *stunk*|*stink*、*stank*、*stunk*
      encumber|hikers and heavy bags;old rules;free of luggage|to encumber is to weigh down; to burden is to give a heavy load or duty|encumber 是拖累；burden 是使负担|suffused/suffuse=to suffuse is to spread through, not to weigh down=suffuse 是弥漫;erected/erect=to erect is to build, not to weigh down=erect 是建造;dwarf=to dwarf is to make look small, not to slow down=dwarf 是使显得矮小;swift=swift means fast, not free of luggage=swift 是迅速的|encumbered by · walk unencumbered|*en-* + *cumber*|*en-* 加 *cumber*
    `,
  },
});

/** topics are the word topics of fire and light. */
export const topics: readonly TopicDef[] = [flameAndScent, sightSizeAndSound].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [flameAndScent, sightSizeAndSound].map((v) => v.batch);
