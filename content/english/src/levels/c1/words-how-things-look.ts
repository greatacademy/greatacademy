// C1 words of how things look: noticeable, lively, messy or unsteady sights, and the names of shades of red, blue,
// purple, pink and pale colors (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const sights = vocabularyTopic({
  id: "c1-words-how-things-look-1",
  title: t("How things look, 1", "事物的样子（一）"),
  summary: t(
    "How a sight looks: striking, recognizable, telltale and lifeless; chaotic, bustling, disorganized and well-organized; twisted and shaky.",
    "看起来的样子：引人注目的、认得出的、露出马脚的、没有生气的；混乱的、熙熙攘攘的、无条理的、井井有条的；扭曲的、摇晃的。",
  ),
  intro: t(
    "A **striking** red coat catches every eye, a tower is **recognizable** from miles away, **telltale** crumbs sit on a chin, and a desert looks **lifeless**. A busy kitchen is **chaotic**, a market is **bustling** with shoppers, a trip is so **disorganized** that nobody knows where to meet, and a **well-organized** trip runs on time. An old tree has a **twisted** trunk, and your hands are **shaky** before a big test.",
    "**striking**（引人注目的）红外套吸引所有目光，塔楼几英里外就 **recognizable**（认得出），下巴上有 **telltale**（露馅的）饼干屑，沙漠看上去 **lifeless**（毫无生气）。忙乱的厨房 **chaotic**（一片混乱），市场里 **bustling**（熙熙攘攘）满是顾客，旅行 **disorganized**（安排混乱）到没人知道在哪儿集合，**well-organized**（组织得好的）旅行准时进行。老树的树干 **twisted**（扭曲），大考前你的手 **shaky**（发抖）。",
  ),
  prerequisites: ["c1-words-more-un-words-2"],
  words: [
    word(
      "striking",
      "very noticeable or attractive in an unusual way",
      "引人注目的；惊人的",
      "She wore a {striking} red coat that everyone noticed.|dull plain | There is a {striking} likeness between the two sisters, who look almost like twins.|tiny vague | The building has a {striking} shape, like a giant sail.|boring common",
      "stroking stirring",
    ),
    word(
      "recognizable",
      "easy to know because you have seen or heard it before",
      "可辨认的；认得出的",
      "The tall tower is {recognizable} from miles away.|hidden blurry | Her voice is instantly {recognizable}, so she can't hide on the phone.|forgettable silent | The painting is so famous that it is {recognizable} to almost everyone.|unknown strange",
      "reasonable resizable",
    ),
    word(
      "telltale",
      "showing something that someone wants to keep secret, or a clear sign of something",
      "露出马脚的；明显的（迹象）",
      "There were {telltale} crumbs on his chin after the biscuits disappeared.|clean hidden | A red nose and sneezing are the {telltale} signs of a cold.|rare false | The {telltale} smell of smoke told us someone was making a bonfire.|missing fresh",
      "tattletale fairytale",
    ),
    word(
      "lifeless",
      "dead or without living things, or without energy or excitement",
      "无生命的；无生气的",
      "The desert looked {lifeless}, with no plants or animals anywhere.|green crowded | The actor gave a {lifeless} performance, and the audience grew bored.|lively thrilling | Her hair looked dull and {lifeless} after the swim.|shiny bouncy",
      "lifelong likeness",
    ),
    word(
      "chaotic",
      "in a state of complete confusion and disorder",
      "混乱的；乱糟糟的",
      "The kitchen was {chaotic}, with pots everywhere and three people cooking at once.|calm orderly | The first day of the sale was {chaotic}, with crowds pushing to get in.|peaceful dull | The traffic was {chaotic} after the lights stopped working.|smooth tidy",
      "chronic exotic",
    ),
    word(
      "bustling",
      "full of busy people and activity",
      "熙熙攘攘的；繁忙的",
      "The {bustling} market was full of shoppers and noise.|empty deserted | We stayed in a {bustling} city where the streets were never quiet.|sleepy silent | The kitchen was {bustling} as the cooks got ready for the party.|asleep idle",
      "bristling rustling",
    ),
    word(
      "disorganized",
      "badly planned, or not good at keeping things in order",
      "无条理的；杂乱无章的",
      "The trip was so {disorganized} that nobody knew where to meet.|smooth well-planned | His notes were {disorganized}, so he couldn't find anything.|numbered sorted | She is a bit {disorganized} and often loses her keys.|tidy careful",
      "organized digitized",
    ),
    word(
      "well-organized",
      "planned or arranged well",
      "组织良好的；井井有条的",
      "It was a {well-organized} trip, and everything happened on time.|messy confused | Her desk is always {well-organized}, with every pen in its place.|untidy dusty | A {well-organized} team can finish the job in half the time.|lazy careless",
      "well-rounded well-known",
    ),
    word(
      "twisted",
      "bent or turned into a strange shape",
      "扭曲的；弯曲的",
      "The old tree had a {twisted} trunk, bent by years of wind.|straight young | The road up the hill is narrow and {twisted}, with sharp bends all the way.|direct flat | The towel was {twisted} into a rope to squeeze out the water.|ironed painted",
      "twister trusted",
    ),
    word(
      "shaky",
      "unsteady, or trembling",
      "摇晃的；颤抖的；不稳的",
      "My hands were {shaky} before the big test.|steady calm | The old ladder looked too {shaky} to climb.|safe solid | The video was so {shaky} that we couldn't see anything.|clear sharp",
      "shady snaky",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A coat everyone notices is *striking*, a tower you know at once is *recognizable*, crumbs on a chin are *telltale*, a desert with no life is *lifeless*, and a crowded kitchen is *chaotic*.",
        "人人注意的外套是 *striking*，一眼认出的塔是 *recognizable*，下巴上的饼干屑是 *telltale*，没有生命的沙漠是 *lifeless*，挤满人的厨房是 *chaotic*。",
      ),
      meaning: t(
        "A busy market is *bustling*, a trip with no plan is *disorganized*, a trip on time is *well-organized*, a bent trunk is *twisted*, and nervous hands are *shaky*.",
        "繁忙的市场是 *bustling*，毫无计划的旅行是 *disorganized*，准时的旅行是 *well-organized*，弯曲的树干是 *twisted*，紧张的手是 *shaky*。",
      ),
      spell: t(
        "*Recognizable* drops the *e* of *recognize*; *telltale* has *ll*; *well-organized* keeps its hyphen; *chaotic* starts with *ch* said like *k*.",
        "*recognizable* 去掉 *recognize* 的 *e*；*telltale* 含 *ll*；*well-organized* 保留连字符；*chaotic* 的 *ch* 读作 *k*。",
      ),
    },
    notes: `
      striking|a red coat everyone noticed;two sisters like twins;a building like a sail|striking is very noticeable; stroking is touching gently|striking 是引人注目的；stroking 是抚摸|dull=a coat everyone notices isn't dull=dull 是暗淡的;plain=a bright red coat isn't plain=plain 是朴素的;tiny=sisters who look like twins are very alike=tiny 是极小的;vague=a likeness like twins is clear=vague 是模糊的;boring=a shape like a giant sail isn't boring=boring 是无聊的;common=a building like a sail is unusual=common 是常见的|strik · ing|*striking* drops the *e* of *strike*|*striking* 去掉 *strike* 的 *e*
      recognizable|a tower from miles away;a voice on the phone;a famous painting|recognizable can be known again; reasonable is fair and sensible|recognizable 是认得出的；reasonable 是合理的|hidden=a tower you see from far off isn't hidden=hidden 是隐藏的;blurry=a tower known from miles away is clear=blurry 是模糊的;forgettable=she can't hide because people know her voice=forgettable 是容易被忘记的;silent=a voice on the phone is heard=silent 是无声的;unknown=a famous painting is well known=unknown 是不知名的;strange=almost everyone knows a famous painting=strange 是陌生的|rec · og · niz · a · ble|*recognizable* drops the *e* of *recognize*|*recognizable* 去掉 *recognize* 的 *e*
      telltale|crumbs after biscuits vanished;a red nose and sneezing;a smell of smoke|telltale gives away a secret; a tattletale tells on others|telltale 是露出马脚的；tattletale 是爱告状的人|clean=crumbs on a chin show a clean chin is wrong=clean 是干净的;hidden=crumbs on his chin were easy to see=hidden 是隐藏的;rare=a red nose and sneezing come with every cold=rare 是罕见的;false=these really are signs of a cold=false 是假的;missing=a smell that told us something was there=missing 是缺失的;fresh=smoke doesn't smell fresh=fresh 是清新的|tell · tale|*telltale* has *ll* and no hyphen|*telltale* 含 *ll*，不加连字符
      lifeless|a desert with no plants;a boring performance;hair after a swim|lifeless has no life; lifelong lasts a whole life|lifeless 是无生气的；lifelong 是终身的|green=no plants means nothing green=green 是绿色的;crowded=no animals anywhere means it isn't crowded=crowded 是拥挤的;lively=a bored audience didn't see a lively show=lively 是生动的;thrilling=nobody grows bored at a thrilling show=thrilling 是激动人心的;shiny=dull hair isn't shiny=shiny 是有光泽的;bouncy=hair after a swim hangs flat=bouncy 是有弹性的|life · less|*lifeless* keeps the *e* of *life*|*lifeless* 保留 *life* 的 *e*
      chaotic|a kitchen with three cooks;crowds pushing at a sale;traffic with no lights|chaotic is completely confused; chronic lasts a long time|chaotic 是混乱的；chronic 是长期的|calm=pots everywhere aren't calm=calm 是平静的;orderly=pots everywhere aren't in order=orderly 是有序的;peaceful=crowds pushing aren't peaceful=peaceful 是安宁的;dull=crowds pushing in are exciting, not dull=dull 是乏味的;smooth=traffic with no lights doesn't move easily=smooth 是顺畅的;tidy=traffic without lights is all over the place=tidy 是整齐的|cha · ot · ic|*chaotic* starts with *ch* said like *k*|*chaotic* 的 *ch* 读作 *k*
      bustling|a market full of shoppers;a city never quiet;a kitchen before a party|bustling is full of activity; bristling is standing up stiffly|bustling 是熙熙攘攘的；bristling 是竖起的|empty=a market full of shoppers isn't empty=empty 是空的;deserted=a market full of people has many there=deserted 是无人的;sleepy=streets never quiet aren't sleepy=sleepy 是冷清的;silent=a city full of noise and traffic makes sound=silent 是寂静的;asleep=cooks getting ready are awake=asleep 是睡着的;idle=cooks getting ready are busy=idle 是闲着的|bus · tling|*bustling* has a silent *t*|*bustling* 的 *t* 不发音
      disorganized|a trip with no meeting place;notes he can't search;someone who loses keys|disorganized is badly planned; organized is well planned|disorganized 是无条理的；organized 是有条理的|smooth=nobody knowing where to meet isn't smooth=smooth 是顺利的;well-planned=a well-planned trip has a meeting place=well-planned 是计划周全的;numbered=numbered notes are easy to find=numbered 是编了号的;sorted=you can find things in sorted notes=sorted 是分好类的;tidy=tidy people keep their keys in one place=tidy 是爱整洁的;careful=careful people don't often lose keys=careful 是细心的|dis · or · gan · ized|*disorganized* starts with *dis-*|*disorganized* 以 *dis-* 开头
      well-organized|a trip on time;a desk with every pen in place;a team in half the time|well-organized is planned well; well-known is famous|well-organized 是组织良好的；well-known 是著名的|messy=everything on time isn't messy=messy 是乱糟糟的;confused=a trip that runs on time isn't confused=confused 是混乱的;untidy=every pen in its place isn't untidy=untidy 是不整齐的;dusty=a desk with pens in place is about order=dusty 是满是灰尘的;lazy=a lazy team takes longer=lazy 是懒惰的;careless=careless work takes longer=careless 是粗心的|well · or · gan · ized|*well-organized* has a hyphen|*well-organized* 有连字符
      twisted|an old tree in the wind;a road with sharp bends;a towel squeezed dry|twisted is bent out of shape; a twister is a strong wind that spins|twisted 是扭曲的；twister 是龙卷风|straight=a trunk bent by wind isn't straight=straight 是直的;young=years of wind make a tree old=young 是年轻的;direct=a road with sharp bends isn't direct=direct 是笔直的;flat=a road up a hill isn't flat=flat 是平的;ironed=a towel squeezed into a rope isn't ironed=ironed 是熨平的;painted=nobody paints a towel to dry it=painted 是涂了漆的|twist · ed|*twisted* ends in *-ed*|*twisted* 以 *-ed* 结尾
      shaky|hands before a test;an old ladder;a video you can't see|shaky trembles; shady is out of the sun|shaky 是颤抖的；shady 是阴凉的|steady=nervous hands before a test aren't steady=steady 是稳的;calm=nerves before a test aren't calm=calm 是镇静的;safe=a ladder too risky to climb isn't safe=safe 是安全的;solid=a ladder you won't climb isn't solid=solid 是牢固的;clear=a video you can't see isn't clear=clear 是清晰的;sharp=a sharp picture shows every detail=sharp 是清楚的|sha · ky|*shaky* drops the *e* of *shake*|*shaky* 去掉 *shake* 的 *e*
    `,
  },
});

const colors = vocabularyTopic({
  id: "c1-words-how-things-look-2",
  title: t("How things look, 2", "事物的样子（二）"),
  summary: t(
    "Shades of color: scarlet, crimson, maroon and turquoise; beige, ivory, lavender and violet; rosy and faded.",
    "各种颜色：鲜红色、深红色、褐红色、青绿色；米色、象牙白、淡紫色、紫罗兰色；红润的、褪色的。",
  ),
  intro: t(
    "A **scarlet** scarf stands out in the snow, a sunset turns the sky **crimson**, an old chair is **maroon**, and a warm sea is **turquoise**. Walls are a plain **beige**, a tablecloth is **ivory**, curtains are **lavender**, and the sky turns deep **violet**. A baby has **rosy** cheeks, and old jeans are **faded**.",
    "**scarlet**（鲜红色）围巾在雪地里格外显眼，落日把天空染成 **crimson**（深红色），旧椅子是 **maroon**（褐红色），温暖的海是 **turquoise**（青绿色）。墙是朴素的 **beige**（米色），桌布是 **ivory**（象牙白），窗帘是 **lavender**（淡紫色），天空变成深 **violet**（紫罗兰色）。宝宝脸颊 **rosy**（红润），旧牛仔裤 **faded**（褪了色）。",
  ),
  prerequisites: ["c1-words-how-things-look-1"],
  words: [
    word(
      "scarlet",
      "bright red",
      "猩红色的；鲜红色",
      "She wore a {scarlet} scarf that stood out in the snow like a flame.|white pale | His face turned {scarlet} when everyone looked at him.|blue green | The fire engine was painted a shiny {scarlet}, so everyone could see it coming.|gray black",
      "starlet scarf",
    ),
    word(
      "crimson",
      "deep, dark red",
      "深红色的；绯红色",
      "The sunset turned the sky a deep {crimson}.|white pale | Her cheeks went {crimson} when everyone sang to her.|green gray | The roses were a rich {crimson}, like the color of ripe cherries.|yellow navy",
      "crayon crimp",
    ),
    word(
      "maroon maroons marooned marooning",
      "dark brownish red, or to leave someone alone in a place they cannot get away from",
      "褐红色的；使困在（孤岛等处）",
      "The old leather chair was {maroon}, a dark brownish red.|pink sky-blue | Ripe cherries can be so dark that they look almost {maroon}.|yellow pale | A storm {marooned} the hikers in a mountain hut for two days.|guided rescued",
      "macaroon baboon",
    ),
    word(
      "turquoise",
      "greenish blue",
      "绿松石色的；青绿色",
      "We swam in the warm {turquoise} sea, so clear that we could see the fish.|muddy brown | She wore a ring with a {turquoise} stone, the color of a tropical sea.|black gray | The peacock's neck is a shining {turquoise}, between green and blue.|orange white",
      "tortoise torque",
    ),
    word(
      "beige",
      "pale brownish yellow, like sand",
      "米色的；浅褐色",
      "The walls were a plain {beige}, the color of sand.|purple black | He wore {beige} trousers that matched the color of the desert.|green navy | The cat had soft {beige} fur, like milky coffee.|jet-black emerald",
      "being bride",
    ),
    word(
      "ivory",
      "creamy white",
      "象牙白的；乳白色",
      "She painted the bedroom walls a soft {ivory}, a warm creamy white.|black purple | The old book had {ivory} pages that had once been bright white.|green blue | The tablecloth was {ivory}, not quite white but close.|navy orange",
      "ivy irony",
    ),
    word(
      "lavender",
      "a pale purple color, or a plant with sweet-smelling purple flowers",
      "淡紫色；薰衣草",
      "The field of {lavender} smelled sweet and was full of bees.|cabbages onions | She chose {lavender} curtains, a soft pale purple.|lime orange | Grandma puts little bags of dried {lavender} in her drawers to make the clothes smell nice.|garlic fish",
      "lavatory lavish",
    ),
    word(
      "violet violets",
      "a bluish purple color, or a small plant with purple flowers",
      "紫罗兰色；紫罗兰",
      "The evening sky turned from pink to deep {violet}.|yellow white | Tiny {violets} with purple petals grew in the shade.|mushrooms pebbles | Of the colors of the rainbow, {violet} comes last, after blue.|red orange",
      "violin valet",
    ),
    word(
      "rosy",
      "pink, or looking hopeful",
      "玫瑰色的；红润的；乐观的",
      "The baby had {rosy} cheeks after playing in the cold.|gray green | The future looks {rosy} for the young team after winning every game.|grim hopeless | The sky had a {rosy} glow at sunrise.|black icy",
      "nosy rocky",
    ),
    word(
      "faded",
      "having lost its color or brightness",
      "褪色的；褪了色的",
      "He wore {faded} jeans that had been washed hundreds of times.|brand-new bright | The {faded} photo showed my grandparents as children.|colorful crisp | The curtains had {faded} in the strong sunlight.|grown darkened",
      "fated jaded",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A scarf like a flame is *scarlet*, a sunset sky is *crimson*, a dark brownish red chair is *maroon*, a clear warm sea is *turquoise*, and sand-colored walls are *beige*.",
        "像火焰的围巾是 *scarlet*，落日的天空是 *crimson*，深棕红的椅子是 *maroon*，清澈温暖的海是 *turquoise*，沙色的墙是 *beige*。",
      ),
      meaning: t(
        "Creamy white is *ivory*, pale purple is *lavender*, bluish purple is *violet*, pink cheeks are *rosy*, and jeans washed many times are *faded*.",
        "乳白色是 *ivory*，淡紫色是 *lavender*，蓝紫色是 *violet*，粉红的脸颊是 *rosy*，洗过很多次的牛仔裤是 *faded*。",
      ),
      spell: t(
        "*Turquoise* has *qu* and ends in *-oise*; *beige* has *ei*; *maroon* has *oo*, and *marooned* adds *-ed*.",
        "*turquoise* 含 *qu*，以 *-oise* 结尾；*beige* 含 *ei*；*maroon* 含 *oo*，*marooned* 加 *-ed*。",
      ),
    },
    notes: `
      scarlet|a scarf like a flame;a face everyone looked at;a fire engine|scarlet is bright red; a starlet is a young actress|scarlet 是鲜红色；starlet 是年轻女明星|white=a white scarf wouldn't stand out in snow=white 是白色;pale=a pale scarf can't look like a flame=pale 是浅色的;blue=a face turns red when people stare=blue 是蓝色;green=shyness makes a face red=green 是绿色;gray=a gray fire engine is hard to see=gray 是灰色;black=a black fire engine doesn't stand out=black 是黑色|scar · let|*scarlet* starts with *scar*|*scarlet* 以 *scar* 开头
      crimson|a sunset sky;cheeks while others sing;roses like cherries|crimson is deep red; a crayon is a stick of color|crimson 是深红色；crayon 是蜡笔|white=a deep color isn't white=white 是白色;pale=deep and pale can't go together=pale 是浅的;green=cheeks go red when people sing to you=green 是绿色;gray=shy cheeks don't turn gray=gray 是灰色;yellow=ripe cherries aren't yellow=yellow 是黄色;navy=cherries aren't dark blue=navy 是藏青色|crim · son|*crimson* ends in *-son*|*crimson* 以 *-son* 结尾
      maroon|an old leather chair;dark ripe cherries;hikers in a hut|maroon is dark brownish red; a macaroon is a small sweet cake|maroon 是褐红色；macaroon 是蛋白杏仁饼|pink=a dark brownish red isn't pink=pink 是粉红色;sky-blue=a dark brownish red isn't light blue=sky-blue 是天蓝色;yellow=dark cherries aren't yellow=yellow 是黄色;pale=so dark is the opposite of pale=pale 是浅的;guided=a storm leaves people stuck=guided 是被带领的;rescued=a storm keeps people stuck, not saves them=rescued 是被救出的|ma · roon|*maroon* has *oo*|*maroon* 含 *oo*
      turquoise|a clear warm sea;a stone like a tropical sea;a peacock's neck|turquoise is greenish blue; a tortoise is a slow animal with a shell|turquoise 是青绿色；tortoise 是陆龟|muddy=a sea clear enough to see fish isn't muddy=muddy 是浑浊的;brown=a clear warm sea isn't brown=brown 是棕色;black=a tropical sea isn't black=black 是黑色;gray=a tropical sea is bright, not gray=gray 是灰色;orange=between green and blue isn't orange=orange 是橙色;white=a peacock's neck shines with color=white 是白色|tur · quoise|*turquoise* ends in *-oise*|*turquoise* 以 *-oise* 结尾
      beige|walls the color of sand;trousers like the desert;fur like milky coffee|beige is pale brownish yellow; being is existing|beige 是米色；being 是存在|purple=sand isn't purple=purple 是紫色;black=walls like sand are light, not dark=black 是黑色;green=the desert isn't green=green 是绿色;navy=the desert isn't dark blue=navy 是藏青色;jet-black=milky coffee isn't black=jet-black 是乌黑的;emerald=milky coffee isn't green=emerald 是翠绿色|beige|*beige* has *ei*|*beige* 含 *ei*
      ivory|soft bedroom walls;old book pages;a tablecloth|ivory is creamy white; ivy is a climbing plant|ivory 是象牙白；ivy 是常春藤|black=creamy white isn't black=black 是黑色;purple=a warm white has no purple in it=purple 是紫色;green=pages once white aren't green=green 是绿色;blue=old pages turn yellowish, not blue=blue 是蓝色;navy=almost white isn't dark blue=navy 是藏青色;orange=almost white isn't orange=orange 是橙色|i · vo · ry|*ivory* ends in *-ory*|*ivory* 以 *-ory* 结尾
      lavender|a field with bees;soft curtains;bags in drawers|lavender is pale purple or a sweet plant; a lavatory is a toilet|lavender 是淡紫色或薰衣草；lavatory 是厕所|cabbages=a field of cabbages doesn't smell sweet=cabbages 是卷心菜;onions=onions don't smell sweet=onions 是洋葱;lime=pale purple isn't green=lime 是青柠色;orange=pale purple isn't orange=orange 是橙色;garlic=garlic doesn't make clothes smell nice=garlic 是大蒜;fish=fish in a drawer smells bad=fish 是鱼|lav · en · der|*lavender* ends in *-der*|*lavender* 以 *-der* 结尾
      violet|an evening sky;tiny flowers in the shade;the colors of a rainbow|violet is bluish purple; a violin is played with a bow|violet 是紫罗兰色；violin 是小提琴|yellow=an evening sky darkens, not turns yellow=yellow 是黄色;white=a deep color isn't white=white 是白色;mushrooms=mushrooms have no petals=mushrooms 是蘑菇;pebbles=pebbles don't grow=pebbles 是鹅卵石;red=red comes first in a rainbow=red 是红色;orange=orange comes second, before blue=orange 是橙色|vi · o · let|*violet* ends in *-let*|*violet* 以 *-let* 结尾
      rosy|cheeks after the cold;a team's future;a sunrise glow|rosy is pink or hopeful; nosy wants to know others' business|rosy 是红润的；nosy 是爱管闲事的|gray=cold air makes cheeks pink=gray 是灰色;green=playing makes cheeks pink=green 是绿色;grim=winning every game makes the future look good=grim 是严峻的;hopeless=a team that wins every game has hope=hopeless 是没希望的;black=sunrise brings light=black 是黑色;icy=a sunrise glow is warm=icy 是冰冷的|ro · sy|*rosy* drops the *e* of *rose*|*rosy* 去掉 *rose* 的 *e*
      faded|jeans washed many times;an old photo;curtains in sunlight|faded has lost its color; jaded is tired of something|faded 是褪色的；jaded 是厌倦的|brand-new=jeans washed hundreds of times aren't new=brand-new 是全新的;bright=washing many times takes color out=bright 是鲜艳的;colorful=an old photo loses color=colorful 是色彩丰富的;crisp=an old photo isn't sharp=crisp 是清晰的;grown=curtains can't grow=grown 是长大了;darkened=strong sun makes colors paler=darkened 是变暗了|fad · ed|*faded* drops the *e* of *fade*|*faded* 去掉 *fade* 的 *e*
    `,
  },
});

/** topics are the word topics of how things look. */
export const topics: readonly TopicDef[] = [sights, colors].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [sights, colors].map((v) => v.batch);
