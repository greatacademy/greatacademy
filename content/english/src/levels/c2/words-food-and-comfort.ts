// C2 words of food and comfort: treats, small pieces and the comfort of home, and a gathering of everyday nouns for
// things about the house, stages of life, places and measures (docs/english-curriculum.md §6.7). Chosen from the open
// lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const treatsAndPieces = vocabularyTopic({
  id: "c2-words-food-and-comfort-1",
  title: t("Food and comfort, 1", "饮食与舒适（一）"),
  summary: t(
    "Treats, pieces and comfort: a delicatessen, a confection, yummy, mint, cozy, suds, a crumb, a sliver, a lump and a barrel.",
    "美食、碎块与舒适：熟食店、甜点、好吃的、薄荷、舒适的、肥皂泡、碎屑、薄片、块和桶。",
  ),
  intro: t(
    "A **delicatessen**, or deli, sells cooked meats, cheeses and ready-made food. A **confection** is a fancy sweet or cake, and **yummy** is a children's word for delicious. **Mint** is a plant with a fresh, cool taste. A **cozy** room is warm and comfortable, and **suds** are the bubbles on soapy water. A **crumb** is a tiny piece of bread or cake, a **sliver** is a thin, small piece cut or broken off, and a **lump** is a solid piece with no particular shape, like a lump of sugar. A **barrel** is a large round container with flat ends, made of wood or metal.",
    '**delicatessen**（熟食店），简称 deli，出售熟肉、奶酪和现成食品。**confection**（精美甜点）是花样精致的糖果或蛋糕；**yummy**（好吃的）是孩子说"美味"的词。**mint**（薄荷）是一种味道清凉的植物。**cozy**（舒适的）房间温暖舒服；**suds**（肥皂泡）是肥皂水上的泡沫。**crumb**（碎屑）是面包或蛋糕的小碎渣；**sliver**（薄片）是切下或掰下的细小薄片；**lump**（块）是没有特定形状的固体块，比如一块方糖。**barrel**（桶）是两端平的大圆桶，用木头或金属制成。',
  ),
  prerequisites: ["c1-words-fruit-and-food-2"],
  words: [
    word(
      "delicatessen delicatessens deli delis",
      "a shop that sells cooked meats, cheeses and other ready-to-eat foods",
      "熟食店",
      "We bought cheese and olives at the {delicatessen} on the corner.|barrel confection | The {deli} makes fresh sandwiches every morning.|barrel crumb | Her parents run a small Italian {delicatessen}.|barrel confection",
      "barrel confection",
    ),
    word(
      "confection confections",
      "a sweet food that is fancy and skillfully made, such as a decorated cake",
      "（精致的）甜点；糖果",
      "The wedding cake was a tall {confection} of cream and sugar flowers.|barrel lump | The shop window was full of pink and white {confections}.|barrels lumps | Her hat was a {confection} of lace and feathers.|barrel crumb",
      "barrel lump",
    ),
    word(
      "yummy yummier yummiest",
      "tasting very good; used mostly by or to children",
      "好吃的；美味的",
      "Mmm, these cookies are so {yummy}! Can I have another?|cozy lumpy | Mum made a {yummy} chocolate pudding, and we all asked for more.|cozy lumpy | The soup smelled {yummy} as it cooked.|cozy lumpy",
      "cozy lumpy",
    ),
    word(
      "mint mints minty",
      "a plant with fresh-smelling leaves used in cooking and sweets; a sweet with this taste",
      "薄荷；薄荷糖",
      "She added fresh {mint} leaves to the lemonade.|suds crumb | He chewed a {mint} after lunch to freshen his breath.|crumb sliver | The toothpaste has a strong {minty} taste.|cozy lumpy",
      "suds crumb",
    ),
    word(
      "cozy cozier coziest cosy",
      "warm, comfortable and relaxing",
      "舒适的；温暖惬意的",
      "We sat in the {cozy} kitchen while the snow fell outside.|yummy minty | The cabin was small but {cozy}, with a fire in the corner.|yummy minty | She curled up in a {cozy} chair with a book.|yummy minty",
      "yummy minty",
    ),
    word(
      "suds",
      "the bubbles that form on top of soapy water",
      "肥皂泡；泡沫",
      "The sink was full of soap {suds}.|mints crumbs | He rinsed the {suds} off the car with a hose.|mints slivers | The children made beards out of bath {suds}.|mints crumbs",
      "mints crumbs",
    ),
    word(
      "crumb crumbs",
      "a very small piece of bread, cake or biscuit",
      "（面包等的）碎屑",
      "The birds pecked at the {crumbs} under the table.|suds barrels | Brush the {crumbs} off your shirt.|suds barrels | There wasn't a {crumb} of cake left.|barrel mint",
      "suds barrel",
    ),
    word(
      "sliver slivers",
      "a small, thin piece that has been cut or broken off something",
      "薄片；细条",
      "Could I have just a {sliver} of cake? I'm not very hungry.|barrel suds | A {sliver} of glass was stuck in his foot.|barrel suds | A thin {sliver} of moon hung above the trees.|barrel lump",
      "barrel suds",
    ),
    word(
      "lump lumps lumpy",
      "a solid piece of something with no particular shape",
      "块；团",
      "She put two {lumps} of sugar in her tea.|suds slivers | Stir the sauce well so there are no {lumps}.|suds slivers | He had a {lump} on his head where the ball hit him.|sliver barrel",
      "sliver suds",
    ),
    word(
      "barrel barrels",
      "a large round container with flat ends, made of wood or metal",
      "桶；琵琶桶",
      "Rainwater collects in a {barrel} by the shed.|crumb sliver | The pirates rolled {barrels} of fruit onto the ship.|crumbs slivers | Oil is sold by the {barrel}.|crumb sliver",
      "crumb sliver",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You buy cheese at a *deli*; you add *mint* to lemonade; you sit in a *cozy* kitchen; you brush off *crumbs*; you take a *sliver* of cake; you put *lumps* of sugar in tea; rain fills a *barrel*.",
        "在 *deli* 买奶酪；往柠檬水里加 *mint*；坐在 *cozy* 的厨房；拍掉 *crumbs*；要一 *sliver* 蛋糕；往茶里放 *lumps* 糖；雨水装满 *barrel*。",
      ),
      meaning: t(
        "A *confection* is a fancy sweet; *yummy* is a child's word for tasty; *suds* are soap bubbles.",
        "*confection* 是精致甜点；*yummy* 是孩子说的好吃；*suds* 是肥皂泡。",
      ),
      spell: t(
        "*Cozy* is *cosy* in British spelling; *crumb* has a silent b; *delicatessen* has double s.",
        "*cozy* 英式拼作 *cosy*；*crumb* 中 b 不发音；*delicatessen* 两个 s。",
      ),
    },
    notes: `
      delicatessen|cheese and olives on the corner;fresh sandwiches;an Italian family shop|a delicatessen sells ready food; a supermarket sells everything|delicatessen 是熟食店；supermarket 是超市|barrel=a barrel is a container, not a shop=barrel 是桶;confection=a confection is a sweet, not a shop=confection 是甜点;crumb=a crumb is a tiny piece, not a shop=crumb 是碎屑|a deli sandwich · an Italian delicatessen|short form: *deli*|简称 *deli*
      confection|a wedding cake;a shop window;a hat of lace|a confection is fancy and made with skill; a snack is simple|confection 是精致甜点；snack 是零食|barrel/barrels=a barrel is a container, not a cake=barrel 是桶;lump/lumps=a lump is a shapeless piece, not a fancy cake=lump 是块;crumb=a crumb is a tiny piece, not a tall cake=crumb 是碎屑|a sugar confection · a confection of lace|*con-* + *fection*|*con-* 加 *fection*
      yummy|cookies;chocolate pudding;soup cooking|yummy is a child's word for delicious; tasty is plain everyday English|yummy 是孩子用语；tasty 是好吃的|cozy=cozy means warm and comfortable, not tasty=cozy 是舒适的;minty=minty means tasting of mint, not simply delicious=minty 是薄荷味的;lumpy=lumpy means full of lumps, not tasty=lumpy 是多块的|so yummy · yummy food|double m: *yum-my*|两个 m
      mint|lemonade;fresh breath after lunch;toothpaste|mint is a fresh herb; basil is a sweet herb used with tomatoes|mint 是薄荷；basil 是罗勒|suds=suds are soap bubbles, not leaves=suds 是肥皂泡;crumb=a crumb is a tiny piece of bread, it does not freshen breath=crumb 是碎屑;sliver=a sliver is a thin piece, not a sweet=sliver 是薄片;cozy=cozy means comfortable, not a taste=cozy 是舒适的;lumpy=lumpy means full of lumps, not a taste=lumpy 是多块的|fresh mint · a mint after lunch|*mint*, *minty*|*mint*、*minty*
      cozy|a kitchen in the snow;a small cabin;a chair and a book|cozy is warm and comfortable; comfortable is simply pleasant to be in|cozy 是温暖舒适的；comfortable 是舒服的|yummy=yummy means tasty, not warm=yummy 是好吃的;minty=minty means tasting of mint, not warm=minty 是薄荷味的;lumpy=lumpy means full of lumps, not comfortable=lumpy 是多块的|a cozy room · cozy up|also *cosy*|也拼作 *cosy*
      suds|a full sink;rinsing a car;bath beards|suds are soap bubbles; foam is any mass of bubbles|suds 是肥皂泡；foam 是泡沫|mints=a mint is a sweet, not bubbles=mint 是薄荷糖;crumbs=crumbs are bits of bread, not bubbles=crumb 是碎屑;slivers=slivers are thin pieces, not bubbles=sliver 是薄片|soap suds · bath suds|always plural|总是复数
      crumb|birds under a table;a shirt;not a bit of cake left|a crumb is tiny; a slice is a thin flat piece|crumb 是碎屑；slice 是片|suds=suds are bubbles, not bits of bread=suds 是肥皂泡;barrels/barrel=a barrel is a large container, not a tiny bit=barrel 是桶;mint=a mint is a sweet, not a bit of cake=mint 是薄荷糖|crumbs on the table · not a crumb left|silent b: *crumb*|b 不发音
      sliver|a little cake;glass in a foot;a thin moon|a sliver is a thin small piece; a slice is a thin flat piece of normal size|sliver 是薄片；slice 是片|barrel=a barrel is a large container, not a thin piece=barrel 是桶;suds=suds are bubbles, not a piece of cake=suds 是肥皂泡;lump=a lump is thick and shapeless, not thin=lump 是块|a sliver of cake · a sliver of moon|*sliver*, not *silver*|不要与 *silver* 混淆
      lump|sugar in tea;a smooth sauce;a bump on the head|a lump is a shapeless solid piece; a cube has six square sides|lump 是块；cube 是立方块|suds=suds are bubbles, not solid pieces=suds 是肥皂泡;slivers/sliver=a sliver is a thin piece, not a shapeless lump=sliver 是薄片;barrel=a barrel is a container, not a bump=barrel 是桶|a lump of sugar · a lump on the head|*lump*, *lumpy*|*lump*、*lumpy*
      barrel|rainwater by a shed;pirates and fruit;oil|a barrel is a large round container; a bucket has a handle|barrel 是桶；bucket 是水桶|crumb/crumbs=a crumb is a tiny piece, it holds no water=crumb 是碎屑;sliver/slivers=a sliver is a thin piece, it holds nothing=sliver 是薄片|a barrel of oil · a rain barrel|double r: *bar-rel*|两个 r
    `,
  },
});

const houseAndLife = vocabularyTopic({
  id: "c2-words-food-and-comfort-2",
  title: t("Food and comfort, 2", "饮食与舒适（二）"),
  summary: t(
    "Things about the house and life: a rack, a strap, a grown-up, a breakup, a birthplace, a coincidence, a descent, ingenuity, the vicinity, width and a nursery.",
    "家居与人生中的事物：架子、带子、成年人、分手、出生地、巧合、下降、独创性、附近、宽度和托儿所。",
  ),
  intro: t(
    "This topic gathers everyday nouns with no single theme: a few things about the house, stages of life, and words for chance, cleverness, place and size. A **rack** is a frame for holding things, like a coat rack, and a **strap** is a strip of leather or cloth for fastening or carrying. A **grown-up** is an adult, and a **breakup** is the end of a relationship. Your **birthplace** is where you were born. A **coincidence** is when two things happen together by chance. A **descent** is a way down, **ingenuity** is cleverness in finding solutions, the **vicinity** is the area nearby, **width** is how wide something is, and a **nursery** is a place for babies or young plants.",
    "本主题收集一些没有统一主题的日常名词：几件家居物品、人生阶段，以及关于巧合、聪明、地点和尺寸的词。**rack**（架子）是放东西的框架，比如衣帽架；**strap**（带子）是用来系紧或背东西的皮带或布带。**grown-up**（成年人）是大人；**breakup**（分手）是一段关系的结束。**birthplace**（出生地）是你出生的地方。**coincidence**（巧合）是两件事碰巧同时发生。**descent**（下降）是向下的路；**ingenuity**（独创性）是想出办法的聪明才智；**vicinity**（附近）是邻近的地区；**width**（宽度）是某物有多宽；**nursery**（托儿所、苗圃）是照看婴儿或培育幼苗的地方。",
  ),
  prerequisites: ["c2-words-food-and-comfort-1", "c1-words-things-at-home-2"],
  words: [
    word(
      "rack racks",
      "a frame with bars, hooks or shelves for holding things",
      "架子；支架",
      "Hang your coat on the {rack} by the door.|strap width | Put the plates in the drying {rack}.|strap vicinity | The bus has a luggage {rack} above the seats.|strap descent",
      "strap width",
    ),
    word(
      "strap straps strapped",
      "a narrow strip of leather or cloth used to fasten or carry something",
      "带子；皮带",
      "The {strap} of my bag broke, so I carried it in my arms.|rack width | Fasten the {strap} of your helmet under your chin.|rack nursery | He {strapped} the bike to the roof of the car.|racked descended",
      "rack width",
    ),
    word(
      "grown-up grown-ups",
      "an adult, used especially by or to children",
      "成年人；大人",
      "Ask a {grown-up} to help you light the candles.|breakup birthplace | The children ate in the garden while the {grown-ups} talked inside.|breakups birthplaces | She felt very {grown-up} in her new school uniform.|ingenuity vicinity",
      "breakup birthplace",
    ),
    word(
      "breakup breakups break-up",
      "the end of a relationship, a group or a marriage; the splitting of something into parts",
      "分手；解体",
      "After the band's {breakup}, each singer went solo.|birthplace nursery | The {breakup} of the ice in spring made the river dangerous.|birthplace vicinity | She was sad for weeks after the {breakup}.|nursery coincidence",
      "birthplace nursery",
    ),
    word(
      "birthplace birthplaces",
      "the place where someone was born or where something began",
      "出生地；发源地",
      "Stratford is the {birthplace} of Shakespeare.|breakup width | Greece is often called the {birthplace} of democracy.|breakup ingenuity | They visited the poet's {birthplace}, a small stone cottage.|breakup width",
      "breakup width",
    ),
    word(
      "coincidence coincidences",
      "two things happening at the same time by chance, in a surprising way",
      "巧合",
      "What a {coincidence}! We were born on the same day.|vicinity descent | By {coincidence}, my teacher was on the same train.|vicinity ingenuity | It is no {coincidence} that the best players train the hardest.|vicinity descent",
      "vicinity ingenuity",
    ),
    word(
      "descent descents",
      "the act of going down; a person's family origins",
      "下降；血统",
      "The plane began its {descent} toward the airport.|width ingenuity | The {descent} from the mountain took four hours.|width vicinity | She is of Chinese {descent}, but she grew up in Peru.|width ingenuity",
      "width vicinity",
    ),
    word(
      "ingenuity",
      "skill and cleverness in finding new ways to solve problems",
      "独创性；心灵手巧",
      "With a little {ingenuity}, they turned an old tire into a swing.|vicinity width | The bridge is a triumph of human {ingenuity}.|vicinity descent | The prisoners escaped through sheer {ingenuity}.|vicinity width",
      "vicinity width",
    ),
    word(
      "vicinity",
      "the area near or around a place",
      "附近；邻近地区",
      "Is there a pharmacy in the {vicinity}?|ingenuity width | Police asked anyone in the {vicinity} of the park to come forward.|ingenuity width | The hotel is in the {vicinity} of the old town.|ingenuity descent",
      "ingenuity width",
    ),
    word(
      "width widths",
      "how wide something is; the distance from one side to the other",
      "宽度",
      "Measure the {width} of the window before buying curtains.|descent ingenuity | The road is only three meters in {width}.|descent vicinity | She swam two {widths} of the pool.|descents nurseries",
      "descent ingenuity",
    ),
    word(
      "nursery nurseries",
      "a place where young children are cared for; a place where young plants are grown for sale",
      "托儿所；苗圃",
      "Her little brother goes to {nursery} three mornings a week.|vicinity birthplace | We bought tomato plants at the {nursery}.|vicinity coincidence | The baby's {nursery} was painted pale yellow.|vicinity birthplace",
      "vicinity birthplace",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You hang a coat on a *rack*; you fasten a helmet *strap*; you ask a *grown-up*; a plane begins its *descent*; you are *of Chinese descent*; a shop is *in the vicinity*; you measure the *width*.",
        "把外套挂在 *rack* 上；系好头盔 *strap*；请教 *grown-up*；飞机开始 *descent*；*of Chinese descent*；商店 *in the vicinity*；量 *width*。",
      ),
      meaning: t(
        "A *breakup* ends a relationship; a *birthplace* is where life began; a *coincidence* happens by chance; *ingenuity* is clever problem-solving; a *nursery* holds young children or young plants.",
        "*breakup* 是分手；*birthplace* 是出生地；*coincidence* 是巧合；*ingenuity* 是巧思；*nursery* 是托儿所或苗圃。",
      ),
      spell: t(
        "*Descent* (going down) is not *dissent* (disagreement); *width* ends *-th*; *grown-up* takes a hyphen; *breakup* is also *break-up*.",
        "*descent*（下降）不是 *dissent*（异议）；*width* 以 *-th* 结尾；*grown-up* 带连字符；*breakup* 也写作 *break-up*。",
      ),
    },
    notes: `
      rack|a coat by the door;drying plates;luggage on a bus|a rack is a frame for holding; a shelf is a flat board|rack 是架子；shelf 是搁板|strap=a strap fastens or carries, it holds no coats=strap 是带子;width=width is a measure, not a frame=width 是宽度;vicinity=the vicinity is the area nearby, not a frame=vicinity 是附近;descent=a descent is a way down, not a frame=descent 是下降|a coat rack · a luggage rack|*rack* ends *-ck*|以 *-ck* 结尾
      strap|a broken bag;a helmet under the chin;a bike on a car roof|a strap is a strip for fastening; a belt goes around the waist|strap 是带子；belt 是腰带|rack/racked=a rack is a frame, it does not fasten=rack 是架子;width=width is a measure, not a strip=width 是宽度;nursery=a nursery is a place, not a strip=nursery 是托儿所;descended=to descend is to go down, not to fasten=descent 是下降|a shoulder strap · strap in|*strap* doubles its p: *strapped*|*strapped* 中 p 双写
      grown-up|lighting candles;children in the garden;a new uniform|grown-up is a child's word for adult; adult is the plain word|grown-up 是大人；adult 是成年人|breakup/breakups=a breakup is an ending, not a person=breakup 是分手;birthplace/birthplaces=a birthplace is a place, not a person=birthplace 是出生地;ingenuity=ingenuity is cleverness, not a feeling of age=ingenuity 是独创性;vicinity=the vicinity is an area, not a feeling=vicinity 是附近|ask a grown-up · feel grown-up|hyphen: *grown-up*|带连字符
      breakup|a band going solo;ice in spring;sad for weeks|a breakup is an ending; a quarrel is an argument|breakup 是分手、解体；quarrel 是争吵|birthplace=a birthplace is where someone was born, not an ending=birthplace 是出生地;nursery=a nursery is a place for children, not an ending=nursery 是托儿所;vicinity=the vicinity is an area, not the splitting of ice=vicinity 是附近;coincidence=a coincidence is chance, not an ending=coincidence 是巧合|after the breakup · the breakup of|also *break-up*|也写作 *break-up*
      birthplace|Shakespeare;democracy;a stone cottage|a birthplace is where someone was born; a hometown is where someone grew up|birthplace 是出生地；hometown 是家乡|breakup=a breakup is an ending, not a place=breakup 是分手;width=width is a measure, not a place=width 是宽度;ingenuity=ingenuity is cleverness, not a place=ingenuity 是独创性|the birthplace of · his birthplace|*birth* + *place*, one word|*birth* 加 *place*，写成一个词
      coincidence|born on the same day;a teacher on the same train;the best players|a coincidence is chance; a plan is on purpose|coincidence 是巧合；plan 是计划|vicinity=the vicinity is an area nearby, not chance=vicinity 是附近;descent=a descent is a way down, not chance=descent 是下降;ingenuity=ingenuity is cleverness, not chance=ingenuity 是独创性|what a coincidence · by coincidence|*coincide* + *-nce*|*coincide* 加 *-nce*
      descent|a plane toward an airport;four hours down a mountain;Chinese family roots|a descent is a way down; an ascent is a way up|descent 是下降；ascent 是上升|width=width is a measure, not a way down=width 是宽度;ingenuity=ingenuity is cleverness, not a way down=ingenuity 是独创性;vicinity=the vicinity is an area, not a way down=vicinity 是附近|begin its descent · of Chinese descent|*descent*, not *dissent*|不要与 *dissent* 混淆
      ingenuity|a tire turned into a swing;a bridge;an escape|ingenuity is clever invention; intelligence is general cleverness|ingenuity 是独创性；intelligence 是智力|vicinity=the vicinity is an area, not cleverness=vicinity 是附近;width=width is a measure, not cleverness=width 是宽度;descent=a descent is a way down, not cleverness=descent 是下降|human ingenuity · with a little ingenuity|*ingenu-* as in *ingenious*|与 *ingenious* 同源
      vicinity|a pharmacy;police near a park;the old town|the vicinity is the area around; a neighborhood is where people live together|vicinity 是附近；neighborhood 是街区|ingenuity=ingenuity is cleverness, not an area=ingenuity 是独创性;width=width is a measure, not an area nearby=width 是宽度;descent=a descent is a way down, not an area=descent 是下降|in the vicinity · in the vicinity of|*vicin-* + *-ity*|以 *-ity* 结尾
      width|curtains for a window;a narrow road;a swimming pool|width is side to side; length is end to end|width 是宽度；length 是长度|descent/descents=a descent is a way down, not a measure across=descent 是下降;ingenuity=ingenuity is cleverness, not a measure=ingenuity 是独创性;vicinity=the vicinity is an area, not a measure=vicinity 是附近;nurseries=a nursery is a place, not a measure=nursery 是托儿所|the width of · in width|*wide* becomes *width*|*wide* 变为 *width*
      nursery|three mornings a week;tomato plants;a pale yellow room|a nursery cares for young children or plants; a kindergarten teaches young children|nursery 是托儿所、苗圃；kindergarten 是幼儿园|vicinity=the vicinity is an area, not a place for children=vicinity 是附近;birthplace=a birthplace is where someone was born, not a room for a baby=birthplace 是出生地;coincidence=a coincidence is chance, not a place for plants=coincidence 是巧合|go to nursery · a plant nursery|*nurse* + *-ry*|*nurse* 加 *-ry*
    `,
  },
});

/** topics are the word topics of food and comfort. */
export const topics: readonly TopicDef[] = [treatsAndPieces, houseAndLife].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [treatsAndPieces, houseAndLife].map((v) => v.batch);
