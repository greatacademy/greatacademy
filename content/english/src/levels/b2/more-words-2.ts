// More words of B2, second part: words of land, weather, farms and sport from the Ministry of Education's senior
// selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const coast = vocabularyTopic({
  id: "b2-words-coasts-and-borders",
  title: t("Coasts and Borders", "海岸和边界"),
  summary: t(
    "Bays, shores, straits and canals; the equator and the globe; peaks, boundaries and frontiers.",
    "海湾、海岸、海峡和运河；赤道和地球仪；山峰、边界和边境。",
  ),
  intro: t(
    "Spin the **globe** and find China. The Grand **Canal** runs from Beijing to Hangzhou **Bay**, the Taiwan **Strait** lies to the south-east, and the highest **peak** in the world stands on the **frontier** with Nepal. These words help you talk about where land and sea meet, and where one place ends.",
    "转动 **globe**（地球仪），找到中国。京杭大 **Canal**（运河）从北京通到杭州 **Bay**（湾），东南是台湾 **Strait**（海峡），世界最高 **peak**（峰）就在与尼泊尔的 **frontier**（边境）上。这些词帮你谈论陆地和海洋相接的地方，以及一个地方在哪里结束。",
  ),
  prerequisites: ["b2-words-water"],
  words: [
    word(
      "bay bays",
      "a part of the sea where the land curves around it",
      "海湾",
      "Boats are safe in the {bay}, where the land keeps out the big waves.|peak equator | We swam in a quiet {bay} with sand on three sides.|peak canal | Hangzhou {Bay} has one of the longest sea bridges in the world.|Peak Equator",
      "peak equator",
    ),
    word(
      "shore shores",
      "the land along the edge of the sea or a lake",
      "岸；海滨",
      "We walked along the {shore}, picking up shells.|peak globe | The boat stayed close to the {shore} because of the storm.|peak globe | There are hotels on the {shores} of the lake.|peaks globes",
      "peak globe",
    ),
    word(
      "strait straits",
      "a narrow piece of sea between two pieces of land",
      "海峡",
      "The Taiwan {Strait} lies between Fujian and Taiwan.|Bay Canal | Ships pass through the narrow {strait} between the two countries.|peak globe | The {Strait} of Gibraltar separates Europe from Africa.|Peak Equator",
      "bay canal",
    ),
    word(
      "canal canals",
      "a long waterway that people dig for boats or to bring water",
      "运河；水渠",
      "The Grand {Canal} runs from Beijing to Hangzhou.|Strait Bay | Venice has {canals} instead of streets.|peaks globes | Workers dug the {canal} by hand over many years.|strait bay",
      "strait bay",
    ),
    word(
      "equator",
      "the imagined line around the middle of the earth",
      "赤道",
      "Countries on the {equator} are hot all year.|shore boundary | The {equator} divides the earth into north and south.|frontier peak | Singapore is just north of the {equator}.",
      "globe peak",
    ),
    word(
      "globe globes",
      "a round model of the earth; the world",
      "地球仪；全球",
      "Find China on the {globe} and turn it to see Brazil.|bay shore | People travel all over the {globe} for work.|shore canal | The teacher spun the {globe} to show us the oceans.|strait canal",
      "bay shore",
    ),
    word(
      "peak peaks",
      "the pointed top of a mountain; the highest point of something",
      "山峰；高峰",
      "Snow covers the {peak} of the mountain all year. | Mount Everest is the highest {peak} in the world. | Traffic is worst at the {peak} hours, around 8 in the morning and 6 in the evening.",
      "shore bay",
    ),
    word(
      "boundary boundaries",
      "a line that marks the edge of an area",
      "边界；界限",
      "The river forms the {boundary} between the two farms.|peak globe | The wall marks the {boundary} of the school.|peak bay | Good friends respect each other's {boundaries}.|peaks globes",
      "peak globe",
    ),
    word(
      "frontier frontiers",
      "the border between two countries; the edge of what is known",
      "边境；前沿",
      "Soldiers guard the {frontier} between the two countries.|equator peak | Space is the last {frontier} for explorers.|shore bay | Scientists work at the {frontiers} of medicine.|shores bays",
      "peak shore",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *bay* is sea with land around it, a *strait* is a narrow sea between two lands, and a *canal* is a waterway people dig. The *shore* is the land at the edge of the water.",
        "*bay* 是被陆地环抱的海，*strait* 是两块陆地之间的窄海，*canal* 是人工开挖的水道。*shore* 是水边的陆地。",
      ),
      meaning: t(
        "The *equator* is the line around the middle of the earth, and a *globe* is a round model of it. A *boundary* marks the edge of any area, and a *frontier* is the border of a country or the edge of what we know.",
        "*equator* 是地球中间的赤道，*globe* 是地球仪。*boundary* 是任何区域的边界，*frontier* 是国家的边境或知识的前沿。",
      ),
      spell: t(
        "*Strait* sounds like *straight*, *peak* like *peek*, and *boundary* becomes *boundaries*.",
        "*strait* 和 *straight* 同音，*peak* 和 *peek* 同音，*boundary* 的复数是 *boundaries*。",
      ),
    },
    notes: `
      bay|boats safe from big waves;a quiet swim with sand on three sides;Hangzhou and its long bridge|a bay is part of the sea with land curving around it; a strait is a narrow sea between two lands|bay 是海湾；strait 是海峡|peak/Peak=a peak is the top of a mountain, and boats can't shelter in it=peak 是山峰;equator/Equator=the equator is an imagined line around the earth, not water you swim in=equator 是赤道;canal=a canal is a long, narrow waterway that people dig, not sea with sand on three sides=canal 是运河|a quiet bay · Hangzhou Bay|*bay* rhymes with *day* and *say*|*bay* 和 *day*、*say* 押韵
      shore|shells;a boat in a storm;hotels by the lake|the shore is land at the edge of the sea or a lake; a peak is the top of a mountain|shore 是岸；peak 是山峰|peak/peaks=a peak is high on a mountain, not beside the water=peak 是山峰;globe/globes=a globe is a round map of the earth, and you can't walk along it picking up shells=globe 是地球仪|on the shore · along the shore|*shore* rhymes with *more*|*shore* 和 *more* 押韵
      strait|between Fujian and Taiwan;ships between two countries;Europe and Africa|a strait is a narrow sea between two lands; a canal is a waterway people dig|strait 是海峡；canal 是运河|bay/Bay=a bay is sea that land curves around, not sea between Fujian and Taiwan=bay 是海湾;canal/Canal=a canal is dug by people, and nobody dug the sea between two countries=canal 是人工运河;peak/Peak=a peak is the top of a mountain, and ships can't pass through it=peak 是山峰;globe=a globe is a round map, not a narrow sea=globe 是地球仪;Equator=the equator is an imagined line around the middle of the earth, not between Europe and Africa=equator 是赤道|the Taiwan Strait · the Strait of Gibraltar|*strait* sounds like *straight*, but it means a narrow sea|*strait* 和 *straight* 同音
      canal|Beijing to Hangzhou;Venice instead of streets;dug by hand|a canal is a waterway people dig; a strait is a narrow sea made by nature|canal 是运河；strait 是海峡|Strait/strait=a strait is sea made by nature, and nobody digs it by hand or runs it from Beijing=strait 是天然海峡;Bay/bay=a bay is part of the sea, not dug across the land=bay 是海湾;peaks=peaks are mountain tops, not water in a city=peak 是山峰;globes=globes are round maps, not ways for boats=globe 是地球仪|the Grand Canal · dig a canal|*canal* is said ca · NAL, with the stress at the end|*canal* 重音在后：ca · NAL
      equator|hot all year;north and south halves;Singapore just north|the equator is an imagined line around the middle of the earth; a globe is a round map of it|equator 是赤道；globe 是地球仪|shore=the shore is the edge of the sea, and being on it doesn't make a country hot all year=shore 是岸;boundary=a boundary is a line between two places, but it doesn't make a country hot all year=boundary 是边界;frontier=a frontier is the edge of a country, not a line around the whole earth=frontier 是边境;peak=a peak is a mountain top, not a line around the earth=peak 是山峰;globe=a globe is a round model of the earth, and Singapore isn't north of it=globe 是地球仪|on the equator · near the equator|*equator* comes from *equal*: it cuts the earth into two equal halves|*equator* 来自 *equal*，把地球分成相等两半
      globe|finding China and turning it;travel all over;spinning it to show the oceans|a globe is a round model of the earth, or the whole world; a bay is part of the sea|globe 是地球仪、全球；bay 是海湾|bay=a bay is part of the sea, and you can't turn it to see Brazil=bay 是海湾;shore=a shore is the edge of the sea, not the whole world=shore 是岸;canal=a canal is a waterway, not something to travel all over or spin=canal 是运河;strait=a strait is a narrow sea, and a teacher can't spin it=strait 是海峡|all over the globe · a globe of the world|*globe* gives *global*: across the whole world|*globe* 的形容词是 *global*
      peak|snow all year;Mount Everest;the worst hours for traffic|a peak is the top of a mountain or the highest point of something; a shore is the edge of the sea|peak 是山峰、高峰；shore 是岸|shore=a shore is low by the sea, not the top of a mountain or the busiest time=shore 是岸;bay=a bay is part of the sea, not the top of Mount Everest=bay 是海湾|the mountain peak · peak hours|*peak* sounds like *peek* (look quickly)|*peak* 和 *peek* 同音
      boundary|a river between two farms;a wall around a school;respecting friends|a boundary is a line that marks where an area ends; a peak is the top of a mountain|boundary 是边界；peak 是山峰|peak/peaks=a peak is the top of a mountain, not a line between farms=peak 是山峰;globe/globes=a globe is a round map, and friends don't respect each other's globes=globe 是地球仪;bay=a bay is part of the sea, and a wall doesn't mark it=bay 是海湾|the boundary between · cross the boundary|*boundary* comes from *bound*, and its plural is *boundaries*|*boundary* 复数是 *boundaries*
      frontier|soldiers guarding it;space for explorers;scientists in medicine|a frontier is the border of a country or the edge of what is known; a shore is the edge of the sea|frontier 是边境、前沿；shore 是岸|equator=the equator is a line around the earth, not between two countries=equator 是赤道;peak=a peak is a mountain top, and soldiers don't guard it between countries=peak 是山峰;shore/shores=a shore is land by the sea, not the edge of what we know=shore 是岸;bay/bays=a bay is part of the sea, not the edge of science=bay 是海湾|on the frontier · the frontiers of science|*frontier* comes from *front*: fron · TEER|*frontier* 来自 *front*
    `,
  },
});

const ground = vocabularyTopic({
  id: "b2-words-frost-mist-and-mud",
  title: t("Frost, Mist and Mud", "霜、雾和泥"),
  summary: t("Frost, mist and typhoons; mud, clay and dust; damp; shade and shadows.", "霜、雾和台风；泥、黏土和灰尘；潮湿；阴凉和影子。"),
  intro: t(
    "After the **typhoon** the paths were full of **mud** and the walls were **damp**. In winter there is white **frost** on the fields and **mist** over the river; in summer the roads are dry and full of **dust**, and we sit in the **shade**. These words help you talk about the weather and the ground.",
    "**typhoon**（台风）过后，小路满是 **mud**（泥），墙也 **damp**（潮湿）。冬天田里有白 **frost**（霜），河上有 **mist**（薄雾）；夏天路干，满是 **dust**（灰尘），我们坐在 **shade**（阴凉处）里。这些词帮你谈论天气和地面。",
  ),
  prerequisites: ["b2-words-disasters"],
  words: [
    word(
      "frost frosts",
      "thin white ice on the ground or on windows when it is very cold",
      "霜",
      "There was white {frost} on the grass after the cold night.|mud dust | Plants can die if there is a hard {frost}.|mist shade | The {frost} melted when the sun came up.|mud dust",
      "mist mud",
    ),
    word(
      "mist mists",
      "thin cloud near the ground that is hard to see through",
      "薄雾",
      "The mountain was hidden in {mist} this morning.|frost mud | We couldn't see the lake through the {mist}.|frost shade | {Mist} rose from the river in the early morning.|Frost Mud",
      "frost mud",
    ),
    word(
      "typhoon typhoons",
      "a very strong storm with wind and heavy rain, in the western Pacific",
      "台风",
      "The {typhoon} hit the coast of Guangdong with winds of 200 kilometers an hour. | Schools closed because a {typhoon} was coming. | In summer and autumn, {typhoons} bring heavy rain to Taiwan and Fujian.|frosts mists",
      "frost mist",
    ),
    word(
      "mud",
      "wet, soft earth",
      "泥",
      "After the rain, the path was full of {mud}.|dust frost | Take off your boots: they're covered in {mud}.|frost shade | Pigs like to roll in the {mud} to keep cool.|frost mist",
      "dust frost",
    ),
    word(
      "clay",
      "heavy, sticky earth used to make pots and bricks",
      "黏土",
      "The children made animals out of {clay} in art class.|dust mist | Chinese teapots are often made of {clay}.|dust frost | The soldiers of the Terracotta Army are made of {clay}.|dust mist",
      "dust mist",
    ),
    word(
      "dust",
      "fine, dry dirt",
      "灰尘",
      "The old books were covered in {dust}.|mud frost | Clean the {dust} off the shelves once a week.|mud mist | The car raised a cloud of {dust} on the dry road.|mud mist",
      "mud frost",
    ),
    word(
      "damp",
      "a little wet, often in an unpleasant way",
      "潮湿的",
      "The towel is still {damp}: hang it in the sun.|dry sunny | This room feels {damp} because it never gets any sun.|dry sunny | Don't wear those {damp} socks, or you'll catch a cold.|dry clean",
      "dry sunny",
    ),
    word(
      "shade shades",
      "an area that is cool and dark because the sun can't reach it; a cover for a lamp",
      "阴凉处；灯罩",
      "It's too hot: let's sit in the {shade} of that tree.|dust mud | Keep the medicine in the {shade}, away from the sun.|mud frost | The lamp has a green {shade} over the light.|dust mist",
      "mud dust",
    ),
    word(
      "shadow shadows",
      "the dark shape that something makes when it blocks light",
      "影子；阴影",
      "In the evening, our {shadows} grew long on the ground.|shades mists | The cat jumped at its own {shadow}.|shade mist | A {shadow} moved across the window: someone was outside.|shade mist",
      "shade mist",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Mud* is wet earth, *dust* is dry dirt and *clay* is heavy earth for pots. *Frost* is ice on the ground and *mist* is cloud in the air. *Damp* means a little wet.",
        "*mud* 是湿泥，*dust* 是干灰，*clay* 是做陶器的黏土。*frost* 是地上的霜，*mist* 是空中的雾。*damp* 是有点潮湿。",
      ),
      meaning: t(
        "*Shade* is a cool place out of the sun, but a *shadow* is the dark shape one thing makes. A *typhoon* is a very strong storm in the western Pacific.",
        "*shade* 是晒不到太阳的阴凉处，*shadow* 是某物投下的影子。*typhoon* 是西太平洋上非常强的风暴。",
      ),
      spell: t(
        "*Mud* gives *muddy* with a double d, *typhoon* has y said like i, and *shadow* ends in -ow.",
        "*mud* 的形容词 *muddy* 有两个 d，*typhoon* 的 y 读 i，*shadow* 以 -ow 结尾。",
      ),
    },
    notes: `
      frost|white grass after a cold night;plants dying;melting at sunrise|frost is thin white ice that forms when it is very cold; mist is thin cloud near the ground|frost 是霜；mist 是薄雾|mud=mud is wet earth, and it isn't white or made by a cold night=mud 是泥;dust=dust is dry dirt, and it doesn't melt=dust 是灰尘;mist=mist is wet air, and it doesn't kill plants=mist 是薄雾;shade=shade is a place out of the sun, not something that kills plants=shade 是阴凉处|a hard frost · white frost|*frost* gives *frosty*: very cold|*frost* 的形容词是 *frosty*
      mist|a mountain hidden;not seeing the lake;rising from the river|mist is thin cloud near the ground; frost is white ice|mist 是薄雾；frost 是霜|frost/Frost=frost is ice on the ground, and it can't hide a mountain or rise from a river=frost 是霜;mud/Mud=mud is wet earth on the ground, and it doesn't rise into the air=mud 是泥;shade=shade is a place out of the sun, and you can see through it=shade 是阴凉处|in the mist · morning mist|*mist* gives *misty*|*mist* 的形容词是 *misty*
      typhoon|200 kilometers an hour;schools closed;heavy rain in summer and autumn|a typhoon is a very strong storm with wind and rain; mist is thin cloud|typhoon 是台风；mist 是薄雾|frost/frosts=frost forms on cold nights, not in fast wind or summer rain=frost 是霜;mist/mists=mist is quiet and gentle, and schools don't close for it=mist 是薄雾|a typhoon warning · a strong typhoon|*typhoon* has y said like i and ends in a double o|*typhoon* 的 y 读 i，结尾两个 o
      mud|a path after rain;boots covered;pigs keeping cool|mud is wet, soft earth; dust is dry dirt|mud 是泥；dust 是灰尘|dust=dust is dry, but after rain the ground is wet=dust 是干的灰尘;frost=frost is ice, and rain doesn't make it=frost 是霜;shade=shade is a place out of the sun, and boots can't be covered in it=shade 是阴凉处;mist=mist is in the air, and pigs can't roll in it=mist 是薄雾|covered in mud · muddy boots|*mud* gives *muddy*, with a double d|*mud* 的形容词 *muddy* 有两个 d
      clay|animals in art class;Chinese teapots;the Terracotta Army|clay is heavy earth used to make pots and bricks; dust is fine dry dirt|clay 是黏土；dust 是灰尘|dust=dust is fine and dry, and you can't shape animals or pots from it=dust 是灰尘;mist=mist is wet air, not something to make soldiers from=mist 是薄雾;frost=frost is ice, and it would melt in a teapot=frost 是霜|made of clay · a clay pot|*clay* rhymes with *play*|*clay* 和 *play* 押韵
      dust|old books;shelves once a week;a dry road|dust is fine dry dirt; mud is wet earth|dust 是灰尘；mud 是泥|mud=mud is wet, and it doesn't make a cloud on a dry road=mud 是湿泥;frost=frost is ice, and old books indoors aren't covered in it=frost 是霜;mist=mist is wet air, and you don't clean it off shelves=mist 是薄雾|covered in dust · a cloud of dust|*dust* gives *dusty*|*dust* 的形容词是 *dusty*
      damp|a towel to hang in the sun;a room with no sun;socks that give you a cold|damp means a little wet; dry means with no water|damp 是潮湿的；dry 是干的|dry=*dry* means with no water, and you don't hang a dry towel in the sun or catch a cold from dry socks=dry 是干的;sunny=a room with no sun can't be sunny=sunny 是阳光充足的;clean=clean socks don't give you a cold=clean 是干净的|damp clothes · a damp room|*damp* rhymes with *camp* and *lamp*|*damp* 和 *camp*、*lamp* 押韵
      shade|sitting under a tree on a hot day;medicine away from the sun;a green cover on a lamp|shade is a cool place out of the sun; a shadow is the dark shape that something makes|shade 是阴凉处；shadow 是影子|dust=dust is dirt, and you can't sit in it to keep cool=dust 是灰尘;mud=mud is wet earth, and you don't keep medicine in it=mud 是泥;frost=frost is ice, not a place away from the sun=frost 是霜;mist=mist is wet air, not a cover on a lamp=mist 是薄雾|in the shade · a lamp shade|*shade* rhymes with *made*|*shade* 和 *made* 押韵
      shadow|long in the evening;a cat jumping at it;someone outside the window|a shadow is the dark shape something makes when it blocks light; shade is a cool area out of the sun|shadow 是影子；shade 是阴凉处|shades/shade=shade is a cool area, not the shape of one person or one cat=shade 是一片阴凉处;mists/mist=mist is thin cloud, not a dark shape on the ground=mist 是薄雾|in the shadow of · a long shadow|*shadow* ends in -ow, like *window*|*shadow* 以 -ow 结尾
    `,
  },
});

const farm = vocabularyTopic({
  id: "b2-words-fields-and-trees",
  title: t("Fields and Trees", "田野和树木"),
  summary: t(
    "Wheat and grain; weeds; sowing and ripe crops; logs, trunks and bark; hatching.",
    "小麦和谷物；杂草；播种和成熟的庄稼；原木、树干和树皮；孵化。",
  ),
  intro: t(
    "In spring the farmers **sow** **wheat**, pull up the **weeds** and watch the chicks **hatch**. By summer the **grain** is **ripe** and gold. In the forest nearby, old trees have thick **trunks** and rough **bark**, and fallen **logs** lie by the river. These words help you talk about fields and trees.",
    "春天农民 **sow**（播种）**wheat**（小麦），拔掉 **weeds**（杂草），看着小鸡 **hatch**（孵出）。到夏天 **grain**（谷物）**ripe**（成熟）金黄。附近的林子里，老树 **trunks**（树干）粗壮，**bark**（树皮）粗糙，倒下的 **logs**（原木）躺在河边。这些词帮你谈论田野和树木。",
  ),
  prerequisites: ["b2-words-farming"],
  words: [
    word(
      "wheat",
      "a plant whose grain is made into flour for bread and noodles",
      "小麦",
      "Bread and noodles are made from {wheat} flour.|weed log | Northern China grows {wheat}, and the south grows rice.|weeds logs | The {wheat} turns gold when it is ready to cut.|weed bark",
      "weed log",
    ),
    word(
      "grain grains",
      "the seeds of wheat, rice and plants like them; a tiny hard piece of something",
      "谷物；颗粒",
      "Rice, wheat and corn are all {grains}.|logs weeds | There's a {grain} of sand in my eye.|log trunk | Farmers store the {grain} in a dry place for winter.|bark weed",
      "log weed",
    ),
    word(
      "weed weeds",
      "a wild plant growing where it is not wanted",
      "杂草",
      "Pull up the {weeds} so the vegetables can grow.|grains logs | The garden is full of {weeds} because nobody looks after it.|grains trunks | {Weeds} grow fast after rain.|Logs Trunks",
      "grain log",
    ),
    word(
      "sow sows sowed sown sowing",
      "to put seeds in the ground so that they grow",
      "播种",
      "Farmers {sow} rice in spring and cut it in autumn.|hatch bark | We {sowed} carrot seeds in rows.|hatched barked | Spring is the time to {sow} seeds.|hatch weed",
      "hatch weed",
    ),
    word(
      "ripe riper ripest",
      "ready to eat or to pick",
      "成熟的",
      "Don't pick the apples until they are {ripe} and red.|green sour | The {ripe} wheat is gold and ready to cut.|green young | Bananas are yellow when they're {ripe}.|green sour",
      "green sour",
    ),
    word(
      "log logs logged logging",
      "a thick piece of a tree that has been cut; log in: to start using a website or a computer",
      "原木；登录（log in）",
      "Put another {log} on the fire.|grain weed | We sat on a fallen {log} by the river.|grain weed | {Log} in with your name and password.|Hatch Sow",
      "grain weed",
    ),
    word(
      "trunk trunks",
      "the thick main stem of a tree; an elephant's long nose; the back of a car in America",
      "树干；象鼻；后备箱",
      "The tree's {trunk} is so thick that three people can't reach around it.|grain weed | An elephant picks up food with its {trunk}.|bark log | Put the bags in the {trunk} of the car.|bark grain",
      "bark log",
    ),
    word(
      "bark barks barked barking",
      "the hard outside covering of a tree; to make the short loud sound of a dog",
      "树皮；（狗）叫",
      "The dog {barks} at everyone who walks past.|sows hatches | The {bark} of this old tree is thick and rough.|grain weed | Our dog {barked} loudly when the doorbell rang.|sowed hatched",
      "grain weed",
    ),
    word(
      "hatch hatches hatched hatching",
      "to come out of an egg",
      "孵化",
      "The chicks {hatched} after 21 days.|sowed barked | Baby turtles {hatch} on the beach and run to the sea.|sow bark | Don't count your chickens before they {hatch}: don't plan on something good before it happens.|sow bark",
      "sow bark",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *sow* is to put seeds in the ground, and to *hatch* is to come out of an egg. Grain is *ripe* when it is ready to cut. A *weed* is a plant nobody wants.",
        "*sow* 是播种，*hatch* 是孵出。谷物 *ripe* 就是可以收割了。*weed* 是没人要的植物。",
      ),
      meaning: t(
        "A *trunk* is the main stem of a tree, *bark* is its outside and a *log* is a cut piece of it. *Bark* is also the sound a dog makes, and to *log in* is to start using a website.",
        "*trunk* 是树干，*bark* 是树皮，*log* 是砍下的原木。*bark* 也指狗叫，*log in* 是登录网站。",
      ),
      spell: t(
        "*Sow* sounds like *so* and *sew*, *wheat* rhymes with *eat*, and *weed* has a double e.",
        "*sow* 和 *so*、*sew* 同音，*wheat* 和 *eat* 押韵，*weed* 有两个 e。",
      ),
    },
    notes: `
      wheat|bread and noodle flour;northern China;turning gold|wheat is a plant whose grain makes flour; a weed is a plant growing where it isn't wanted|wheat 是小麦；weed 是杂草|weed/weeds=weeds are unwanted plants, not grown for flour=weed 是杂草;log/logs=a log is a piece of a tree, and you can't make flour from it=log 是原木;bark=bark is the outside of a tree, and it doesn't turn gold=bark 是树皮|wheat flour · a field of wheat|*wheat* has wh and ea: it rhymes with *eat*|*wheat* 和 *eat* 押韵
      grain|rice, wheat and corn;sand in an eye;stored for winter|grain is seeds of rice or wheat, or a tiny hard piece; a log is a thick piece of a tree|grain 是谷物、颗粒；log 是原木|logs/log=a log is a big piece of a tree, and it can't get into your eye=log 是原木;weeds/weed=weeds are unwanted plants, not food stored for winter=weed 是杂草;trunk=a trunk is the main part of a tree, far too big for your eye=trunk 是树干;bark=bark is the outside of a tree, not food farmers store=bark 是树皮|a grain of sand · grain crops|*grain* rhymes with *rain*|*grain* 和 *rain* 押韵
      weed|pulling them up for vegetables;a garden nobody looks after;growing fast after rain|a weed is a plant growing where it isn't wanted; grain is a crop people grow for food|weed 是杂草；grain 是谷物|grains/grain=grain is grown for food, and you don't pull it up to help vegetables=grain 是谷物;logs/Logs/log=logs are cut pieces of trees, and they don't grow=log 是原木;trunks/Trunks=a trunk is the main part of a tree, not small plants filling a garden=trunk 是树干|pull up weeds · full of weeds|*weed* has a double e, like *seed*|*weed* 有两个 e，和 *seed* 一样
      sow|rice in spring;carrot seeds in rows;the time for seeds|to sow is to put seeds in the ground; to hatch is to come out of an egg|sow 是播种；hatch 是孵化|hatch/hatched=hatching is coming out of an egg, not putting seeds in the ground=hatch 是孵化;bark/barked=barking is the sound a dog makes=bark 作动词是狗叫;weed=a weed is an unwanted plant, and *to weed* means to take them out, not to put seeds in=weed 是杂草|sow seeds · sow rice|*sow* sounds like *so* and *sew*|*sow* 和 *so*、*sew* 同音
      ripe|apples ready to pick;gold wheat;yellow bananas|ripe means ready to eat or pick; green fruit is not ready yet|ripe 是成熟的；green 是未成熟的|green=green fruit is not ready, but these are red, gold or yellow=green 指未熟;sour=sour means tasting like lemon, not ready to pick=sour 是酸的;young=young wheat is green, not gold and ready to cut=young 是幼嫩的|ripe fruit · not ripe yet|*ripe* rhymes with *type*|*ripe* 和 *type* 押韵
      log|the fire;sitting by the river;a name and password|a log is a thick piece of cut tree, and to log in is to start using a website; grain is seeds|log 是原木、登录；grain 是谷物|grain=grain is small seeds, and you can't sit on it by a river or burn it as wood=grain 是谷物;weed=a weed is a small plant, and it doesn't keep a fire going=weed 是杂草;Hatch=*hatch in* doesn't start a website=hatch 是孵化;Sow=*sow in* with a password is not English=sow 是播种|put a log on the fire · log in|*log* rhymes with *dog*|*log* 和 *dog* 押韵
      trunk|three people around a tree;an elephant picking up food;bags in the car|a trunk is the main stem of a tree, an elephant's nose or the back of a car; bark is the outside of a tree|trunk 是树干、象鼻、后备箱；bark 是树皮|bark=bark is the outside of a tree, not an elephant's nose or a place for bags=bark 是树皮;log=a log is a piece of cut tree, not an elephant's nose=log 是原木;grain=grain is tiny seeds, not the thick stem of a tree=grain 是谷物;weed=a weed is a small plant, not the thick part of a tree=weed 是杂草|a tree trunk · an elephant's trunk|*trunk* rhymes with *junk*|*trunk* 和 *junk* 押韵
      bark|a dog at people walking past;thick and rough on an old tree;a dog when the doorbell rang|bark is the outside of a tree, and to bark is to make a dog's sound; a trunk is the main stem|bark 是树皮、狗叫；trunk 是树干|sows/sowed=to sow is to put seeds in the ground, not a dog's sound=sow 是播种;hatches/hatched=to hatch is to come out of an egg, not a dog's sound=hatch 是孵化;grain=grain is seeds, not the rough outside of a tree=grain 是谷物;weed=a weed is a small plant, not the outside of a tree=weed 是杂草|a dog barks · tree bark|*bark* rhymes with *park*|*bark* 和 *park* 押韵
      hatch|chicks after 21 days;baby turtles on the beach;counting chickens|to hatch is to come out of an egg; to sow is to put seeds in the ground|hatch 是孵化；sow 是播种|sowed/sow=sowing is for seeds, not for chicks or turtles=sow 是播种;barked/bark=barking is a dog's sound=bark 是狗叫|eggs hatch · hatch out|*hatch* rhymes with *catch* and *match*|*hatch* 和 *catch*、*match* 押韵
    `,
  },
});

const sport = vocabularyTopic({
  id: "b2-words-sports-and-competitions",
  title: t("Sports and Competitions", "运动和比赛"),
  summary: t(
    "Golf, rugby, bowling and skateboarding; leagues, tournaments and relays; wrestling and opponents.",
    "高尔夫、橄榄球、保龄球和滑板；联赛、锦标赛和接力；摔跤和对手。",
  ),
  intro: t(
    "Our school sports week has everything: a **relay** race, a table tennis **tournament**, **bowling**, **skateboarding** and even **wrestling**. Before each game we shake hands with our **opponents**. These words help you talk about sports and competitions.",
    "我们学校的运动周什么都有：**relay**（接力）赛、乒乓球 **tournament**（锦标赛）、**bowling**（保龄球）、**skateboarding**（滑板），甚至还有 **wrestling**（摔跤）。每场比赛前我们都和 **opponents**（对手）握手。这些词帮你谈论运动和比赛。",
  ),
  prerequisites: ["b2-words-wellbeing"],
  words: [
    word(
      "golf",
      "a game where you hit a small ball into holes with a long stick called a club",
      "高尔夫球",
      "In {golf}, you try to hit the ball into the hole with as few shots as possible.|rugby bowling | He plays {golf} at the weekend on a big green course.|rugby skateboard | Tiger Woods is a famous {golf} player.|rugby bowling",
      "rugby bowling",
    ),
    word(
      "rugby",
      "a team game played with an oval ball that players carry, kick or pass backwards",
      "英式橄榄球",
      "In {rugby}, you can't throw the ball forwards.|golf bowling | New Zealand's {rugby} team does a war dance before each game.|golf bowling | {Rugby} players run with the ball and knock each other down.|Golf Bowling",
      "golf bowling",
    ),
    word(
      "bowling",
      "a game where you roll a heavy ball to knock down pins",
      "保龄球",
      "We went {bowling} and I knocked down all ten pins.|golf rugby | The {bowling} ball has three holes for your fingers.|golf rugby | {Bowling} is played indoors on long, narrow lanes.|Golf Rugby",
      "golf rugby",
    ),
    word(
      "skateboard skateboards skateboarding",
      "a short board on four wheels that you stand on and ride",
      "滑板",
      "He rides his {skateboard} to school.|league relay | She can jump over a box on her {skateboard}.|league relay | A {skateboard} has four small wheels.|league tournament",
      "league relay",
    ),
    word(
      "league leagues",
      "a group of teams that play against each other through a season",
      "联赛；联盟",
      "Our team came first in the {league} this year.|kit skateboard | There are 20 teams in the English Premier {League}.|Kit Relay | The basketball {league} plays from October to April.|kit skateboard",
      "kit skateboard",
    ),
    word(
      "tournament tournaments",
      "a competition with many players or teams, where the winners go on to the next round",
      "锦标赛",
      "She won the tennis {tournament} after five matches.|kit skateboard | Sixteen teams play in the {tournament}, and the losers go home.|kit relay | The chess {tournament} lasts three days.|kit skateboard",
      "kit skateboard",
    ),
    word(
      "relay relays",
      "a race in which each runner in a team runs one part",
      "接力赛",
      "In the {relay}, each runner passes a stick to the next.|league tournament | Our class won the 4 × 100 meter {relay}.|league kit | The {relay} team practices passing the stick without dropping it.|golf rugby",
      "league kit",
    ),
    word(
      "wrestle wrestles wrestled wrestling",
      "to fight by holding someone and trying to push or throw them to the ground",
      "摔跤",
      "Two men {wrestled} on the mat, each trying to push the other down.|bounced dived | In Mongolia, boys learn to {wrestle} when they are young.|bounce swing | Sumo is a kind of Japanese {wrestling}.|bowling golf",
      "bounce swing",
    ),
    word(
      "opponent opponents",
      "a person or team you play or fight against",
      "对手",
      "She beat her {opponent} 6–0 in the final.|captain kit | Shake hands with your {opponent} after the game.|kit league | In chess, you must think about what your {opponent} will do next.|captain kit",
      "captain kit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *league* is a group of teams that play all season, a *tournament* is a competition where winners go on, and a *relay* is a race where runners take turns. An *opponent* is who you play against.",
        "*league* 是整个赛季的联赛，*tournament* 是胜者晋级的锦标赛，*relay* 是轮流跑的接力赛。*opponent* 是对手。",
      ),
      meaning: t(
        "In *golf* you hit a small ball into holes, in *bowling* you roll a ball at pins, and in *rugby* you carry an oval ball. To *wrestle* is to fight by holding and pushing.",
        "*golf* 是把小球打进洞，*bowling* 是滚球击瓶，*rugby* 是抱着椭圆球跑。*wrestle* 是抱住对方摔跤。",
      ),
      spell: t(
        "*League* ends in a silent -ue, *wrestle* has a silent w and t, and *opponent* has a double p.",
        "*league* 结尾 -ue 不发音，*wrestle* 的 w 和 t 不发音，*opponent* 有两个 p。",
      ),
    },
    notes: `
      golf|a ball into a hole;a big green course;Tiger Woods|golf is hitting a small ball into holes with a club; rugby is a team game with an oval ball|golf 是高尔夫；rugby 是橄榄球|rugby=rugby is a team game where you carry the ball, not hit it into holes=rugby 是橄榄球;bowling=in bowling you roll a ball at pins indoors, not on a course=bowling 是保龄球;skateboard=a skateboard is a board with wheels, not a game on a green course=skateboard 是滑板|play golf · a golf course|*golf* has o as in *hot*|*golf* 的 o 读音同 *hot*
      rugby|never throwing forwards;New Zealand's war dance;knocking each other down|rugby is a team game with an oval ball; golf is hitting a small ball into holes|rugby 是橄榄球；golf 是高尔夫|golf/Golf=golf has no team running and throwing, and players don't knock each other down=golf 是高尔夫;bowling/Bowling=bowling is rolling a ball at pins, not running with it=bowling 是保龄球|play rugby · a rugby match|*rugby* is named after Rugby School in England|*rugby* 得名于英国拉格比公学
      bowling|ten pins;a ball with three holes;long, narrow lanes indoors|bowling is rolling a heavy ball at pins; golf is hitting a small ball into holes|bowling 是保龄球；golf 是高尔夫|golf/Golf=golf is played outside on grass, not by knocking down pins=golf 是高尔夫;rugby/Rugby=rugby is played on a field with an oval ball, not indoors on lanes=rugby 是橄榄球|go bowling · a bowling ball|*bowling* has ow as in *slow*|*bowling* 的 ow 读音同 *slow*
      skateboard|riding to school;jumping over a box;four small wheels|a skateboard is a short board on four wheels; a league is a group of teams|skateboard 是滑板；league 是联赛|league=a league is a group of teams, not something you ride=league 是联赛;relay=a relay is a race for a team, not a board with wheels=relay 是接力;tournament=a tournament is a competition, and it has no wheels=tournament 是锦标赛|ride a skateboard · go skateboarding|*skateboard* is *skate* + *board*|*skateboard* 是 *skate* 加 *board*
      league|coming first this year;20 teams in England;basketball from October to April|a league is a group of teams that play each other through a season; a tournament is one competition over a few days|league 是联赛；tournament 是锦标赛|kit/Kit=a kit is a set of clothes or tools, and teams don't come first in it=kit 是成套用品;skateboard=a skateboard is a board with wheels, not a group of teams=skateboard 是滑板;Relay=a relay is one race, not 20 teams playing all season=relay 是接力赛|the Premier League · a football league|*league* ends in -gue with a silent u and e: LEEG|*league* 结尾的 ue 不发音
      tournament|tennis after five matches;sixteen teams and losers going home;chess for three days|a tournament is a competition where winners go on to the next round; a kit is a set of clothes or tools|tournament 是锦标赛；kit 是成套用品|kit=a kit is a set of clothes or tools, and you can't win it after matches=kit 是成套用品;skateboard=a skateboard is a board you ride, not a competition=skateboard 是滑板;relay=a relay is one race with a team of runners, not sixteen teams=relay 是接力|win a tournament · a tennis tournament|*tournament* has our said like *ur*: TUR · na · ment|*tournament* 的 our 读 ur
      relay|passing a stick;4 × 100 meters;practicing without dropping it|a relay is a race where team runners take turns; a league is a group of teams that play all season|relay 是接力；league 是联赛|league=a league is a group of teams, not a race where you pass a stick=league 是联赛;tournament=a tournament is a competition of many games, not one race passing a stick=tournament 是锦标赛;kit=a kit is a set of clothes or tools, and you can't win it=kit 是成套用品;golf=golf has no team passing a stick=golf 是高尔夫;rugby=rugby players pass a ball, not a stick=rugby 是橄榄球|a relay race · the 4 × 100 relay|*relay* is said REE · lay|*relay* 读 REE · lay
      wrestle|pushing each other down on a mat;Mongolian boys;sumo|to wrestle is to fight by holding someone and pushing them down; to bounce is to hit the ground and spring up|wrestle 是摔跤；bounce 是弹跳|bounced/bounce=bouncing is springing up, not holding someone and pushing them down=bounce 是弹起;dived=diving is jumping into water head first=dive 是跳水;swing=swinging is moving to and fro, not fighting=swing 是摇摆;bowling=bowling is rolling a ball at pins, not a Japanese fight=bowling 是保龄球;golf=golf is hitting a ball, not sumo=golf 是高尔夫|wrestle with · Mongolian wrestling|*wrestle* has a silent w and a silent t: RES · l|*wrestle* 的 w 和 t 都不发音
      opponent|6–0 in the final;shaking hands after the game;chess|an opponent is the person you play against; a captain leads your own team|opponent 是对手；captain 是队长|captain=a captain leads your own team, and you don't beat your captain in a final=captain 是队长;kit=a kit is a set of clothes or tools, not a person you shake hands with=kit 是成套用品;league=a league is a group of teams, not one person you shake hands with=league 是联赛|beat your opponent · a strong opponent|*opponent* has a double p: op · PO · nent|*opponent* 有两个 p
    `,
  },
});

const field = vocabularyTopic({
  id: "b2-words-on-the-field-and-at-sea",
  title: t("On the Field and at Sea", "赛场和海上"),
  summary: t(
    "Tackling, diving, swinging and bouncing; amateurs and kits; sailing, crews and captains.",
    "抢断、跳水、挥动和弹跳；业余者和装备；航行、船员和船长。",
  ),
  intro: t(
    "Our football **captain** is an **amateur**: she plays for fun. She **tackles** hard and never forgets her **kit**. On holiday she **sails** with her uncle's **crew** and **dives** off the boat. These words help you talk about what people do in sport and at sea.",
    "我们足球队 **captain**（队长）是个 **amateur**（业余选手）：她踢球只为好玩。她 **tackles**（抢断）很凶，从不忘带 **kit**（装备）。假期她跟叔叔的 **crew**（船员）一起 **sails**（出海），从船上 **dives**（跳进水里）。这些词帮你谈论运动和海上的活动。",
  ),
  prerequisites: ["b2-words-sports-and-competitions"],
  words: [
    word(
      "tackle tackles tackled tackling",
      "to try to take the ball from a player; to deal with a problem",
      "抢断；处理",
      "The defender {tackled} him and took the ball.|bounced swung | We must {tackle} the problem of pollution now.|bounce swing | In rugby you can {tackle} the player who has the ball.|dive sail",
      "bounce swing",
    ),
    word(
      "dive dives dived dove diving",
      "to jump into water head first; to swim under water",
      "跳水；潜水",
      "She {dived} into the pool from the high board.|bounced tackled | Guo Jingjing won Olympic gold medals for {diving}.|sailing tackling | We {dive} to see the fish under the sea.|bounce swing",
      "bounce swing",
    ),
    word(
      "swing swings swung swinging",
      "to move backwards and forwards, or round; a seat hanging from ropes",
      "摆动；秋千",
      "The children played on the {swings} in the park.|kits crews | {Swing} the bat hard and hit the ball.|Bounce Dive | The monkey {swung} from tree to tree.|sailed tackled",
      "bounce dive",
    ),
    word(
      "bounce bounces bounced bouncing",
      "to hit the ground or a wall and spring back",
      "弹跳；反弹",
      "The ball {bounced} twice before he hit it.|swung dived | Children love to {bounce} on the bed.|tackle sail | In basketball, you must {bounce} the ball as you run.|swing tackle",
      "swing dive",
    ),
    word(
      "amateur amateurs",
      "a person who does something for fun, not for money; done for fun",
      "业余爱好者；业余的",
      "He is an {amateur}: he plays football for fun and is not paid.|captain opponent | {Amateur} singers took part in the village concert.|Opponent Captain | She started as an {amateur} and later became a professional.|opponent captain",
      "captain opponent",
    ),
    word(
      "kit kits",
      "a set of clothes or tools for a sport or a job; a set of parts to build something",
      "成套用品；运动服装",
      "Don't forget your football {kit}: shirt, shorts and boots.|crew captain | Every car should have a first-aid {kit}.|crew relay | He built the model plane from a {kit}.|crew captain",
      "crew captain",
    ),
    word(
      "sail sails sailed sailing",
      "to travel on water in a boat; a large cloth on a boat that catches the wind",
      "航行；帆",
      "Zheng He {sailed} across the oceans 600 years ago.|dived tackled | The wind filled the {sails} and the boat moved fast.|kits crews | We learned to {sail} a small boat on the lake.|dive swing",
      "dive swing",
    ),
    word(
      "crew crews",
      "all the people who work on a ship or a plane; a team of people who work together",
      "全体船员；工作人员",
      "The captain and his {crew} sailed for three months.|kit amateur | The plane has a {crew} of twelve, including the pilots.|kit relay | A film {crew} came to our school to make a movie.|kit relay",
      "kit relay",
    ),
    word(
      "captain captains",
      "the person who leads a ship, a plane or a sports team",
      "船长；机长；队长",
      "The {captain} is the last person to leave a sinking ship.|crew opponent | She is {captain} of the school basketball team.|opponent kit | This is your {captain} speaking: we will land in ten minutes.|amateur opponent",
      "opponent kit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *bounce* is to spring back up, to *swing* is to move to and fro, to *dive* is to go head first into water and to *tackle* is to take the ball from a player, or deal with a problem.",
        "*bounce* 是弹起，*swing* 是来回摆动，*dive* 是头朝下跳进水里，*tackle* 是抢球或处理问题。",
      ),
      meaning: t(
        "A *captain* leads a team, ship or plane, and the *crew* are all the people working on it. An *amateur* plays for fun, a *kit* is a set of clothes or tools, and to *sail* is to travel on water.",
        "*captain* 带领球队、船或飞机，*crew* 是上面所有的工作人员。*amateur* 为兴趣而参与，*kit* 是成套服装或工具，*sail* 是航行。",
      ),
      spell: t(
        "*Swing* becomes *swung*, *sail* sounds like *sale*, and *captain* ends in -ain like *curtain*.",
        "*swing* 的过去式是 *swung*，*sail* 和 *sale* 同音，*captain* 和 *curtain* 一样以 -ain 结尾。",
      ),
    },
    notes: `
      tackle|taking the ball;the problem of pollution;rugby|to tackle is to take the ball from a player, or to deal with a problem; to bounce is to spring up|tackle 是抢断、处理；bounce 是弹跳|bounced/bounce=bouncing is springing up from the ground, not taking the ball from someone=bounce 是弹起;swung/swing=swinging is moving to and fro, and you don't swing a problem to solve it=swing 是摇摆;dive=diving is jumping into water=dive 是跳水;sail=sailing is moving by wind on water, not stopping a player=sail 是航行|tackle a problem · a hard tackle|*tackle* ends in -ckle, like *pickle*|*tackle* 以 -ckle 结尾
      dive|from the high board into a pool;Guo Jingjing's gold medals;fish under the sea|to dive is to jump into water head first or swim under it; to bounce is to spring up|dive 是跳水、潜水；bounce 是弹跳|bounced/bounce=bouncing springs you up, not into the water=bounce 是弹起;tackled=tackling is taking a ball from a player, not jumping into a pool=tackle 是抢断;sailing=Guo Jingjing jumped from boards, not sailed boats=sail 是帆船;tackling=tackling is not an Olympic water sport=tackle 不是水上运动;swing=swinging is moving to and fro, not swimming under the sea=swing 是摇摆|dive into the water · scuba diving|*dive* has the past *dived*, and in America also *dove*|*dive* 的过去式是 *dived*，美式也用 *dove*
      swing|children in the park;a bat to hit a ball;a monkey from tree to tree|to swing is to move backwards and forwards or round, and a swing is a hanging seat; to bounce is to spring up|swing 是摆动、秋千；bounce 是弹跳|kits=kits are sets of clothes or tools, not seats in a park=kit 是成套用品;crews=crews are people who work on a ship, not things children play on=crew 是船员;Bounce/bounce=you bounce a ball, not a bat=bounce 是弹;Dive/dive=you can't dive a bat=dive 是跳水;sailed=sailing is moving on water, not from tree to tree=sail 是航行;tackled=tackling is taking a ball from a player, not moving through trees=tackle 是抢断|swing a bat · play on the swings|*swing* has the past *swung*|*swing* 的过去式是 *swung*
      bounce|a ball twice before a hit;children on a bed;running in basketball|to bounce is to hit something and spring back up; to swing is to move to and fro|bounce 是弹跳；swing 是摆动|swung/swing=swinging is moving to and fro through the air, not hitting the ground and coming up=swing 是摆动;dived/dive=diving is going down into water, not springing up=dive 是跳水;tackle=tackling is taking the ball from a player, not jumping on a bed=tackle 是抢断;sail=sailing is moving on water, not on a bed=sail 是航行|bounce a ball · bounce back|*bounce* ends in -ce, said s|*bounce* 结尾的 ce 读 s
      amateur|playing for fun, not paid;village singers;before becoming a professional|an amateur does something for fun, not money; a professional is paid|amateur 是业余爱好者；professional 是职业的|captain/Captain=a captain leads a team, and that is not the opposite of a professional=captain 是队长;opponent/Opponent=an opponent is who you play against, not someone playing for fun=opponent 是对手|an amateur team · an amateur photographer|*amateur* ends in -eur, from French: AM · a · ter|*amateur* 来自法语，结尾 -eur
      kit|shirt, shorts and boots;first aid in a car;a model plane|a kit is a set of clothes, tools or parts; a crew is a group of people who work together|kit 是成套用品；crew 是全体工作人员|crew=a crew is a group of people, not shirts and boots=crew 是船员、全体人员;captain=a captain is a person, not a set of things in a car=captain 是队长;relay=a relay is a race, and you don't keep one in a car=relay 是接力|a football kit · a first-aid kit|*kit* rhymes with *sit* and *fit*|*kit* 和 *sit*、*fit* 押韵
      sail|Zheng He 600 years ago;wind filling them;a small boat on the lake|to sail is to travel on water, and a sail is the cloth that catches the wind; to dive is to go into water|sail 是航行、帆；dive 是潜水|dived/dive=diving is going into the water, not travelling across oceans or moving a boat=dive 是潜水;tackled=tackling is taking a ball from someone, not crossing oceans=tackle 是抢断;kits=kits are sets of clothes or tools, and wind doesn't fill them to move a boat=kit 是成套用品;crews=a crew is the people on a boat, and wind doesn't fill them=crew 是船员;swing=you swing a bat, not a boat on a lake=swing 是摆动|set sail · sail across|*sail* sounds like *sale*|*sail* 和 *sale* 同音
      crew|three months at sea;twelve on a plane;making a movie at school|a crew is all the people who work on a ship, plane or film; a kit is a set of things|crew 是全体工作人员；kit 是成套用品|kit=a kit is a set of things, not people who sail or make films=kit 是成套用品;amateur=an amateur is one person who plays for fun, not the people on a ship=amateur 是业余者;relay=a relay is a race, not twelve people working on a plane=relay 是接力|the ship's crew · a film crew|*crew* rhymes with *new* and *flew*|*crew* 和 *new*、*flew* 押韵
      captain|the last to leave a ship;leading the basketball team;speaking on a plane|a captain leads a ship, plane or team; an opponent plays against you|captain 是船长、队长；opponent 是对手|crew=the crew are all the workers on a ship, not the one who leaves last=crew 是全体船员;opponent=an opponent plays against your team, not leads it=opponent 是对手;kit=a kit is a set of things, not a person who leads=kit 是成套用品;amateur=an amateur plays for fun, not flies a plane=amateur 是业余者|the team captain · the ship's captain|*captain* ends in -ain, said tin, like *curtain*|*captain* 结尾读 tin，和 *curtain* 一样
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [coast, ground, farm, sport, field].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [coast, ground, farm, sport, field].map((v) => v.batch);
