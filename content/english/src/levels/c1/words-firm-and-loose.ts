// C1 words of firm and loose things: how stiff, strong, heavy or easy to break a thing is, and how worn, roomy,
// wet, shiny or soft it looks and feels (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const strength = vocabularyTopic({
  id: "c1-words-firm-and-loose-1",
  title: t("Firm and loose, 1", "牢固与松散（一）"),
  summary: t(
    "How firm a thing is: stiff, slack, sturdy and bulky; wobbly, portable, breakable and brittle; rugged and coarse.",
    "东西有多牢固：僵硬的、松弛的、结实的、笨重的；摇晃的、便携的、易碎的、脆的；崎岖耐用的、粗糙的。",
  ),
  intro: t(
    "Your legs are **stiff** after a long ride, a **slack** rope lets a tent sag, a **sturdy** table holds a fish tank, and a **bulky** sofa won't fit through a door. A table with a short leg is **wobbly**, you take a **portable** radio camping, you wrap **breakable** plates in paper, and old bones grow **brittle**. Hikers cross **rugged** hills, and a sack of **coarse** cloth scratches your skin.",
    "坐完长途车腿 **stiff**（僵硬），**slack**（松弛的）绳子让帐篷塌下来，**sturdy**（结实的）桌子托得住鱼缸，**bulky**（笨重的）沙发进不了门。一条腿短的桌子 **wobbly**（摇晃），露营带上 **portable**（便携的）收音机，**breakable**（易碎的）盘子要用纸包好，老人的骨头变得 **brittle**（脆）。徒步者翻过 **rugged**（崎岖的）山丘，**coarse**（粗糙的）麻布袋扎皮肤。",
  ),
  prerequisites: ["c1-words-good-and-bad-qualities-2"],
  words: [
    word(
      "stiff",
      "hard to bend or move",
      "僵硬的；硬的",
      "After the long bus ride, my legs were so {stiff} that I could hardly bend them.|bendy relaxed | New shoes are often {stiff} until you have worn them for a while.|comfortable soft | Beat the egg whites until they are {stiff} and stand up in peaks.|runny watery",
      "sniff staff",
    ),
    word(
      "slack",
      "loose, not pulled tight, or not busy",
      "松弛的；不紧的；萧条的",
      "The rope was {slack}, so the tent sagged in the middle.|tight taut | The washing line hung {slack} between the two posts, almost touching the grass.|high straight | Business is {slack} in winter, when few tourists visit the shop.|busy booming",
      "black stack",
    ),
    word(
      "sturdy",
      "strong and not easily broken or hurt",
      "结实的；坚固的；健壮的",
      "We need a {sturdy} table to hold the heavy fish tank.|flimsy tiny | He wore {sturdy} boots for the long walk over the rocks.|paper silk | The little girl was {sturdy} and seldom ill.|weak sickly",
      "study stormy",
    ),
    word(
      "bulky",
      "large and awkward to carry or move",
      "笨重的；体积大的",
      "The {bulky} sofa wouldn't fit through the narrow door.|tiny slim | He carried a {bulky} bag of sports kit onto the bus, and it took up two seats.|small light | Thick winter coats are warm but {bulky}, so they are hard to pack.|thin weightless",
      "bully sulky",
    ),
    word(
      "wobbly",
      "moving unsteadily from side to side",
      "摇晃的；不稳的",
      "The table is {wobbly}, because one leg is shorter than the others.|steady level | The baby giraffe took a few {wobbly} steps after it was born.|confident firm | My front tooth is {wobbly} and will soon fall out.|strong new",
      "bubbly woolly",
    ),
    word(
      "portable",
      "light and small enough to carry",
      "便携的；手提式的",
      "We took a {portable} radio on our camping trip.|heavy fixed | A laptop is a {portable} computer that you can use on a train.|huge immovable | The doctor brought a {portable} heater into the cold tent.|giant built-in",
      "potable portal",
    ),
    word(
      "breakable",
      "easily broken",
      "易碎的；易破的",
      "Pack the {breakable} plates carefully in newspaper.|metal wooden | Keep {breakable} toys away from the baby, who throws everything.|soft rubber | Glass is {breakable}, so carry the jar with both hands.|bendy elastic",
      "bearable breakfast",
    ),
    word(
      "brittle",
      "hard but easily broken or cracked",
      "易碎的；脆的",
      "Old bones become {brittle} and can break in a small fall.|flexible stretchy | The dry leaves were {brittle} and crumbled in my hand.|soft juicy | The ice on the pond was thin and {brittle}, so we stayed off it.|thick safe",
      "bristle little",
    ),
    word(
      "rugged",
      "rough and rocky, or strong enough for hard use",
      "崎岖的；结实耐用的",
      "They climbed over the {rugged} hills, full of rocks and steep paths.|flat smooth | This {rugged} phone still works after being dropped in mud.|delicate fragile | The {rugged} coast has high cliffs and sharp rocks.|gentle level",
      "rugby ragged",
    ),
    word(
      "coarse",
      "rough and thick, not smooth or fine",
      "粗糙的；粗的",
      "The sack was made of {coarse} cloth that scratched my skin.|smooth velvet | Use {coarse} salt for the top of the bread, with big crunchy grains.|fine powdered | The dog has {coarse} hair that feels like a brush.|silky downy",
      "course hoarse",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Legs after a long ride are *stiff*, a loose rope is *slack*, a strong table is *sturdy*, a sofa too big for the door is *bulky*, and a table with a short leg is *wobbly*.",
        "坐完长途车的腿是 *stiff*，松着的绳子是 *slack*，结实的桌子是 *sturdy*，进不了门的大沙发是 *bulky*，一条腿短的桌子是 *wobbly*。",
      ),
      meaning: t(
        "A radio you can carry is *portable*, plates that can break are *breakable*, old bones are *brittle*, rocky hills are *rugged*, and rough cloth is *coarse*.",
        "能带着走的收音机是 *portable*，会碎的盘子是 *breakable*，老人的骨头是 *brittle*，多石的山丘是 *rugged*，粗糙的布是 *coarse*。",
      ),
      spell: t(
        "*Stiff* ends in *ff*; *wobbly* and *rugged* double their consonant; *coarse* has *oa*, unlike *course*.",
        "*stiff* 以 *ff* 结尾；*wobbly* 和 *rugged* 双写辅音；*coarse* 含 *oa*，与 *course* 不同。",
      ),
    },
    notes: `
      stiff|legs after a bus ride;new shoes;beaten egg whites|stiff is hard to bend; staff are the people who work somewhere|stiff 是僵硬的；staff 是员工|bendy=legs you can hardly bend aren't bendy=bendy 是能弯的;relaxed=legs that won't bend aren't relaxed=relaxed 是放松的;comfortable=shoes you must wear in aren't comfortable yet=comfortable 是舒服的;soft=new shoes are hard until worn=soft 是软的;runny=whites that stand in peaks don't flow=runny 是稀的;watery=whites that stand up aren't thin like water=watery 是水汪汪的|stiff|*stiff* ends in *ff*|*stiff* 以 *ff* 结尾
      slack|a rope on a tent;a washing line near the grass;business in winter|slack is loose; a stack is a pile|slack 是松弛的；stack 是一堆|tight=a tight rope wouldn't let the tent sag=tight 是紧的;taut=a rope pulled hard keeps a tent up=taut 是绷紧的;high=a line almost touching the grass isn't high=high 是高的;straight=a line that sags isn't straight=straight 是直的;busy=few tourists means the shop isn't busy=busy 是忙的;booming=few tourists means business isn't growing=booming 是兴旺的|slack|*slack* ends in *ck*|*slack* 以 *ck* 结尾
      sturdy|a table for a fish tank;boots over rocks;a healthy little girl|sturdy is strong; study is learning|sturdy 是结实的；study 是学习|flimsy=a weak table can't hold a heavy tank=flimsy 是不结实的;tiny=a tiny table can't hold a fish tank=tiny 是极小的;paper=paper boots would tear on rocks=paper 是纸做的;silk=silk boots aren't for rocks=silk 是丝绸的;weak=a girl who is seldom ill isn't weak=weak 是虚弱的;sickly=a sickly girl is often ill=sickly 是多病的|stur · dy|*sturdy* has *ur*|*sturdy* 含 *ur*
      bulky|a sofa and a narrow door;a bag taking two seats;winter coats to pack|bulky is big and awkward; a bully frightens others|bulky 是笨重的；bully 是欺负人的人|tiny=a tiny sofa fits through a door=tiny 是极小的;slim=a slim sofa would fit through=slim 是细长的;small=a small bag doesn't take two seats=small 是小的;light=a bag taking two seats is about size=light 是轻的;thin=thick coats aren't thin=thin 是薄的;weightless=thick coats are hard to pack because of their size=weightless 是没有重量的|bul · ky|*bulky* ends in *-ky*|*bulky* 以 *-ky* 结尾
      wobbly|a table with a short leg;a baby giraffe's first steps;a loose tooth|wobbly moves from side to side; woolly is made of wool|wobbly 是摇晃的；woolly 是羊毛的|steady=a short leg makes a table rock=steady 是稳的;level=a table with a short leg isn't level=level 是平的;confident=a newborn's first steps are unsteady=confident 是自信的;firm=a newborn's legs aren't firm=firm 是稳固的;strong=a tooth about to fall out isn't strong=strong 是牢固的;new=a new tooth doesn't fall out soon=new 是新的|wob · bly|*wobbly* has a double *b*|*wobbly* 有两个 *b*
      portable|a radio for camping;a laptop on a train;a heater in a tent|portable can be carried; a portal is a doorway|portable 是便携的；portal 是入口|heavy=you take light things camping=heavy 是重的;fixed=a radio fixed in place can't go camping=fixed 是固定的;huge=you can't use a huge computer on a train=huge 是巨大的;immovable=a computer you can't move isn't used on a train=immovable 是不能移动的;giant=a giant heater can't be brought into a tent=giant 是巨大的;built-in=a heater built into a wall can't be brought anywhere=built-in 是内置的|port · a · ble|*portable* ends in *-able*|*portable* 以 *-able* 结尾
      breakable|plates in newspaper;toys and a baby;a glass jar|breakable can break; bearable can be put up with|breakable 是易碎的；bearable 是能忍受的|metal=metal plates don't need careful packing=metal 是金属的;wooden=wooden plates don't break easily=wooden 是木头的;soft=soft toys don't break when thrown=soft 是柔软的;rubber=rubber toys bounce, not break=rubber 是橡胶的;bendy=glass doesn't bend=bendy 是能弯的;elastic=glass doesn't stretch=elastic 是有弹性的|break · a · ble|*breakable* keeps *ea*|*breakable* 保留 *ea*
      brittle|old bones;dry leaves;thin ice|brittle is hard but easily broken; bristle is a short stiff hair|brittle 是脆的；bristle 是硬毛|flexible=bones that break easily don't bend=flexible 是灵活的;stretchy=old bones don't stretch=stretchy 是有弹性的;soft=leaves that crumble are dry and hard=soft 是软的;juicy=dry leaves have no juice=juicy 是多汁的;thick=the ice was thin=thick 是厚的;safe=we stayed off it because it wasn't safe=safe 是安全的|brit · tle|*brittle* has a double *t*|*brittle* 有两个 *t*
      rugged|rocky hills;a phone dropped in mud;a coast with cliffs|rugged is rough or strong; ragged is torn|rugged 是崎岖的；ragged 是破烂的|flat=hills with steep paths aren't flat=flat 是平的;smooth=hills full of rocks aren't smooth=smooth 是光滑的;delicate=a phone that survives mud isn't delicate=delicate 是娇贵的;fragile=a phone that still works after a fall isn't fragile=fragile 是易碎的;gentle=high cliffs aren't gentle=gentle 是平缓的;level=sharp rocks and cliffs aren't level=level 是平坦的|rug · ged|*rugged* has a double *g*|*rugged* 有两个 *g*
      coarse|a sack of cloth;salt on bread;a dog's hair|coarse is rough; a course is a set of lessons|coarse 是粗糙的；course 是课程|smooth=cloth that scratches isn't smooth=smooth 是光滑的;velvet=velvet is soft and doesn't scratch=velvet 是天鹅绒的;fine=big grains aren't fine=fine 是细的;powdered=powder has no big grains=powdered 是粉状的;silky=hair like a brush isn't silky=silky 是丝滑的;downy=hair like a brush isn't soft and fluffy=downy 是毛茸茸的|coarse|*coarse* has *oa*|*coarse* 含 *oa*
    `,
  },
});

const texture = vocabularyTopic({
  id: "c1-words-firm-and-loose-2",
  title: t("Firm and loose, 2", "牢固与松散（二）"),
  summary: t(
    "How a thing looks and feels: battered, rusty, clutter and spacious; stuffy, creamy, sparkling and glossy; soggy and fluffy.",
    "东西看起来、摸起来怎样：破旧的、生锈的、杂乱的东西、宽敞的；闷热的、奶油般的、闪闪发光的、有光泽的；湿软的、毛茸茸的。",
  ),
  intro: t(
    "An old suitcase is **battered**, a **rusty** gate creaks, a desk is covered in **clutter**, and a **spacious** flat has room for a piano. A **stuffy** classroom needs fresh air, a **creamy** soup is made with milk, a lake is **sparkling** in the sun, and a cat has a **glossy** coat. Sandwiches go **soggy** in the rain, and a chick is small, yellow and **fluffy**.",
    "旧行李箱 **battered**（破旧），**rusty**（生锈的）铁门吱吱响，桌上堆满 **clutter**（杂物），**spacious**（宽敞的）公寓放得下钢琴。**stuffy**（闷热的）教室需要新鲜空气，**creamy**（奶油般的）汤是用牛奶做的，湖水在阳光下 **sparkling**（闪闪发光），猫的毛 **glossy**（油光发亮）。三明治在雨里变得 **soggy**（湿软），小鸡又小又黄又 **fluffy**（毛茸茸）。",
  ),
  prerequisites: ["c1-words-firm-and-loose-1"],
  words: [
    word(
      "battered",
      "old and damaged from a lot of use",
      "破旧的；磨损的",
      "He still uses his {battered} old suitcase, covered in dents and stickers.|shiny brand-new | The {battered} sofa had torn cushions and a broken spring.|elegant spotless | The little fishing boat looked {battered} after years at sea.|polished unused",
      "battery buttered",
    ),
    word(
      "rusty",
      "covered with rust, or not as good as before because you haven't practiced",
      "生锈的；生疏的",
      "The {rusty} gate creaked when we pushed it open.|oiled shiny | My French is a bit {rusty}, because I haven't spoken it for years.|fluent perfect | We found a {rusty} old bike in the shed, brown with age.|gleaming silver",
      "dusty rustic",
    ),
    word(
      "clutter clutters cluttered cluttering",
      "a lot of things lying around untidily, or to fill a place untidily",
      "杂乱的东西；把……弄乱",
      "Her desk was covered in {clutter}: pens, papers and old cups.|silence sunlight | We cleared the {clutter} out of the garage so we could park the car.|space air | Don't {clutter} the hallway with your shoes and bags.|sweep tidy",
      "clatter cutter",
    ),
    word(
      "spacious",
      "large, with plenty of room",
      "宽敞的",
      "The new flat is {spacious}, with room for a piano and a big table.|cramped narrow | The car has a {spacious} trunk that holds four suitcases.|small shallow | We sat in a {spacious} hall that could hold a thousand people.|tiny poky",
      "spicy gracious",
    ),
    word(
      "stuffy",
      "warm and without fresh air, or blocked",
      "闷热的；不通风的；（鼻子）不通的",
      "The classroom was {stuffy}, so we opened all the windows.|breezy chilly | My nose is {stuffy} because of my cold.|clear healthy | After hours in the {stuffy} train, we were glad to breathe fresh air.|airy open",
      "scruffy stuff",
    ),
    word(
      "creamy",
      "smooth and thick like cream, or pale yellowish white",
      "奶油般的；乳白色的",
      "She made a {creamy} soup with milk and potatoes.|crunchy watery | Stir the mixture until it is smooth and {creamy}.|lumpy crumbly | The walls were painted a soft {creamy} white.|muddy inky",
      "dreamy crummy",
    ),
    word(
      "sparkling",
      "shining with many small bright points of light, or full of bubbles",
      "闪闪发光的；起泡的",
      "The lake was {sparkling} in the morning sunshine.|murky gloomy | Would you like still or {sparkling} water?|frozen muddy | Her eyes were {sparkling} with excitement on her birthday.|dull heavy",
      "sprinkling startling",
    ),
    word(
      "glossy",
      "smooth and shiny",
      "光滑发亮的；有光泽的",
      "The cat had a {glossy} black coat.|dull matted | The magazine was printed on {glossy} paper.|rough crumpled | Polish the table until it is {glossy}.|dusty scratched",
      "bossy grassy",
    ),
    word(
      "soggy",
      "very wet and soft in an unpleasant way",
      "湿透的；湿软的",
      "The sandwiches got {soggy} in the rain.|crisp toasted | My shoes were {soggy} after walking through the wet field.|dry polished | Don't leave the cereal in milk too long, or it will go {soggy}.|crunchy frozen",
      "foggy saggy",
    ),
    word(
      "fluffy",
      "soft and light, like wool or feathers",
      "毛茸茸的；松软的",
      "The chick was small, yellow and {fluffy}.|scaly prickly | Whisk the eggs until they are light and {fluffy}.|heavy flat | We lay on our backs and watched {fluffy} white clouds drift by.|square spiky",
      "fussy flurry",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A dented old suitcase is *battered*, a creaking gate is *rusty*, a messy desk is covered in *clutter*, a roomy flat is *spacious*, and a room with no fresh air is *stuffy*.",
        "满是凹痕的旧箱子是 *battered*，吱吱响的铁门是 *rusty*，乱糟糟的桌上是 *clutter*，宽敞的公寓是 *spacious*，不通风的房间是 *stuffy*。",
      ),
      meaning: t(
        "Soup made with milk is *creamy*, a lake in the sun is *sparkling*, a shiny cat's coat is *glossy*, sandwiches in the rain are *soggy*, and a chick is *fluffy*.",
        "用牛奶做的汤是 *creamy*，阳光下的湖是 *sparkling*，闪亮的猫毛是 *glossy*，淋了雨的三明治是 *soggy*，小鸡是 *fluffy*。",
      ),
      spell: t(
        "*Battered*, *soggy*, *glossy*, *fluffy* and *clutter* double their consonant; *spacious* ends in *-cious*.",
        "*battered*、*soggy*、*glossy*、*fluffy* 和 *clutter* 双写辅音；*spacious* 以 *-cious* 结尾。",
      ),
    },
    notes: `
      battered|an old suitcase with dents;a sofa with torn cushions;a boat after years at sea|battered is worn and damaged; a battery stores power|battered 是破旧的；battery 是电池|shiny=a case covered in dents isn't shiny=shiny 是闪亮的;brand-new=an old suitcase isn't brand-new=brand-new 是全新的;elegant=torn cushions aren't elegant=elegant 是优雅的;spotless=a sofa with torn cushions isn't perfect=spotless 是一尘不染的;polished=years at sea wear a boat down=polished 是擦亮的;unused=a boat used for years isn't unused=unused 是没用过的|bat · tered|*battered* has a double *t*|*battered* 有两个 *t*
      rusty|a creaking gate;French not spoken for years;an old bike brown with age|rusty is covered in rust; rustic is of the countryside|rusty 是生锈的；rustic 是乡村的|oiled=an oiled gate doesn't creak=oiled 是上过油的;shiny=a creaking old gate isn't shiny=shiny 是闪亮的;fluent=French not spoken for years isn't fluent=fluent 是流利的;perfect=years without speaking it isn't perfect=perfect 是完美的;gleaming=a bike brown with age doesn't gleam=gleaming 是闪闪发光的;silver=a bike brown with age isn't silver=silver 是银色的|rus · ty|*rusty* ends in *-y*|*rusty* 以 *-y* 结尾
      clutter|a desk full of pens and cups;a garage to clear;shoes in a hallway|clutter is untidy things; a cutter is a tool for cutting|clutter 是杂乱的东西；cutter 是切割工具|silence=pens and cups aren't silence=silence 是寂静;sunlight=pens and cups aren't light=sunlight 是阳光;space=you clear things out to make space=space 是空间;air=you can't clear air out to park a car=air 是空气;sweep=sweeping makes a hallway clean=sweep 是扫;tidy=tidying is what you should do=tidy 是整理|clut · ter|*clutter* has a double *t*|*clutter* 有两个 *t*
      spacious|a flat with room for a piano;a car trunk for four suitcases;a hall for a thousand|spacious has plenty of room; gracious is kind and polite|spacious 是宽敞的；gracious 是亲切的|cramped=room for a piano isn't cramped=cramped 是狭窄拥挤的;narrow=a flat with plenty of room isn't narrow=narrow 是窄的;small=four suitcases need a big trunk=small 是小的;shallow=a trunk holding four suitcases is deep=shallow 是浅的;tiny=a thousand people can't fit in a tiny hall=tiny 是极小的;poky=a hall for a thousand isn't cramped=poky 是又小又挤的|spa · cious|*spacious* ends in *-cious*|*spacious* 以 *-cious* 结尾
      stuffy|a classroom with closed windows;a nose with a cold;a long train ride|stuffy has no fresh air; scruffy is untidy|stuffy 是闷热的；scruffy 是邋遢的|breezy=a breezy room doesn't need windows opened=breezy 是有风的;chilly=you don't open windows in a cold room=chilly 是冷的;clear=a cold blocks your nose=clear 是通畅的;healthy=a cold isn't healthy=healthy 是健康的;airy=we were glad to get air, so it wasn't airy=airy 是通风的;open=a train we left to breathe fresh air wasn't open=open 是敞开的|stuf · fy|*stuffy* has a double *f*|*stuffy* 有两个 *f*
      creamy|soup with milk and potatoes;a smooth mixture;a soft white|creamy is smooth like cream; dreamy is like a dream|creamy 是奶油般的；dreamy 是梦幻的|crunchy=soup with milk isn't crunchy=crunchy 是脆的;watery=milk and potatoes make soup thick=watery 是稀的;lumpy=smooth isn't lumpy=lumpy 是有块的;crumbly=a smooth mixture doesn't fall apart in bits=crumbly 是易碎的;muddy=soft white isn't muddy=muddy 是泥色的;inky=soft white isn't dark like ink=inky 是墨黑的|cream · y|*creamy* keeps *ea*|*creamy* 保留 *ea*
      sparkling|a lake in morning sun;water with bubbles;eyes full of excitement|sparkling shines brightly; sprinkling is scattering drops|sparkling 是闪闪发光的；sprinkling 是撒|murky=water in the sunshine shines=murky 是浑浊的;gloomy=morning sunshine isn't gloomy=gloomy 是阴暗的;frozen=nobody drinks frozen water=frozen 是冻住的;muddy=nobody offers muddy water=muddy 是泥泞的;dull=excitement makes eyes bright=dull 是暗淡的;heavy=excitement makes eyes bright, not heavy=heavy 是沉重的|spark · ling|*sparkling* drops the *e* of *sparkle*|*sparkling* 去掉 *sparkle* 的 *e*
      glossy|a cat's black coat;magazine paper;a polished table|glossy is smooth and shiny; bossy gives orders|glossy 是有光泽的；bossy 是专横的|dull=a healthy coat shines=dull 是暗淡的;matted=a shiny coat isn't knotted=matted 是缠结的;rough=magazine paper is smooth=rough 是粗糙的;crumpled=nobody prints on crumpled paper=crumpled 是皱巴巴的;dusty=polishing removes dust=dusty 是满是灰尘的;scratched=polishing doesn't scratch=scratched 是有划痕的|glos · sy|*glossy* has a double *s*|*glossy* 有两个 *s*
      soggy|sandwiches in the rain;shoes in a wet field;cereal left in milk|soggy is wet and soft; foggy is full of fog|soggy 是湿软的；foggy 是有雾的|crisp=rain makes bread wet, not crisp=crisp 是脆的;toasted=rain doesn't toast bread=toasted 是烤过的;dry=a wet field doesn't make shoes dry=dry 是干的;polished=a wet field doesn't polish shoes=polished 是擦亮的;crunchy=milk makes cereal soft=crunchy 是脆的;frozen=milk doesn't freeze cereal=frozen 是冻住的|sog · gy|*soggy* has a double *g*|*soggy* 有两个 *g*
      fluffy|a yellow chick;whisked eggs;white clouds|fluffy is soft and light; fussy is hard to please|fluffy 是毛茸茸的；fussy 是挑剔的|scaly=a chick has soft feathers=scaly 是有鳞的;prickly=a chick isn't covered in spines=prickly 是多刺的;heavy=light and heavy can't go together=heavy 是重的;flat=whisking puts air in eggs=flat 是扁平的;square=clouds aren't square=square 是方形的;spiky=clouds aren't sharp=spiky 是尖的|fluf · fy|*fluffy* has a double *f*|*fluffy* 有两个 *f*
    `,
  },
});

/** topics are the word topics of firm and loose things. */
export const topics: readonly TopicDef[] = [strength, texture].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [strength, texture].map((v) => v.batch);
