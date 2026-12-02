// More words of B1, second part: everyday words of the Ministry of Education's senior high school list (curriculum
// §16.5) that no level taught, in topics placed in the B1 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const food = vocabularyTopic({
  id: "b1-words-food-drink-and-celebrations",
  title: t("Food, Drink and Celebrations", "饮食和庆祝"),
  summary: t(
    "Beer and wine, bars and cafés; nuts and turkey; Christmas Eve, a merry time and clapping.",
    "啤酒和葡萄酒，酒吧和咖啡馆；坚果和火鸡；平安夜、欢乐时光和鼓掌。",
  ),
  intro: t(
    "On Christmas **Eve**, the **café** on our street closes early. At home we eat roast **turkey** and a cake full of **nuts**, the adults drink a glass of **wine**, and we all **clap** and sing. **Merry** Christmas! These words help you talk about food, drink and celebrations.",
    "平安夜（Christmas **Eve**），我们街上的 **café**（咖啡馆）早早关门。在家里我们吃烤 **turkey**（火鸡）和满是 **nuts**（坚果）的蛋糕，大人喝一杯 **wine**（葡萄酒），大家一起 **clap**（拍手）唱歌。**Merry**（快乐的）Christmas！这些词帮你谈论饮食和庆祝。",
  ),
  prerequisites: ["b1-words-food-culture"],
  words: [
    word(
      "beer beers",
      "an alcoholic drink made from grain",
      "啤酒",
      "Children may not buy {beer} in most countries.|juice milk | After work, he had a cold glass of {beer} with his pizza. | Germany is famous for its {beer}, made from grain and water.|turkey nuts",
      "turkey nut",
    ),
    word(
      "wine wines",
      "an alcoholic drink made from grapes",
      "葡萄酒",
      "{Wine} is made from grapes.|Beer Turkey | France is famous for its red {wine}.|nuts turkey | They drank a glass of {wine} with dinner to celebrate their anniversary.|nut turkey",
      "nut turkey",
    ),
    word(
      "bar bars",
      "a place where people buy and drink alcohol; a long, flat piece of something",
      "酒吧；条，块",
      "We met at a {bar} near the station for a drink. | I bought a {bar} of soap and a toothbrush.|café nut | She ate a whole {bar} of chocolate.|café turkey",
      "eve nut",
    ),
    word(
      "café cafés cafe cafes",
      "a small restaurant that serves coffee, tea and light meals",
      "咖啡馆",
      "We had coffee and cake at a little {café} near the park. | The {café} opens at seven in the morning for breakfast.|eve nut | She sat in the {café} with her laptop, using the internet.|eve nut",
      "eve turkey",
    ),
    word(
      "nut nuts",
      "a hard, dry fruit with a shell, such as a walnut",
      "坚果",
      "Monkeys break open hard {nuts} with stones.|bars eves | This cake is full of {nuts} and dried fruit.|bars eves | Some children get very ill if they eat even one {nut}.|bar eve",
      "bar eve",
    ),
    word(
      "turkey turkeys",
      "a large bird that farmers keep for meat, eaten especially at Christmas and Thanksgiving",
      "火鸡",
      "Many American families eat {turkey} at Thanksgiving.|wine beer | A {turkey} is a big bird that farmers keep for its meat.|café bar | We had roast {turkey} for Christmas dinner.|bar café",
      "bar café",
    ),
    word(
      "eve eves",
      "the day or evening before a festival or an important event",
      "前夕",
      "On New Year's {Eve}, we stay up until midnight.|bar nut | The shops close early on Christmas {Eve}.|bar café | On the {eve} of the exam, she was too nervous to sleep.|café bar",
      "bar café",
    ),
    word(
      "merry merrier merriest",
      "happy and cheerful, especially at a celebration",
      "欢乐的",
      "{Merry} Christmas and a happy New Year!|Sad Angry | Everyone was {merry} after the party, singing and laughing.|sad angry | We had a {merry} time at the Christmas party.|sad horrible",
      "sad angry",
    ),
    word(
      "clap claps clapped clapping",
      "to hit your hands together, often to show that you liked something",
      "鼓掌；拍手",
      "The audience {clapped} loudly at the end of the show.|drank ate | Everybody {clap} your hands and sing along!|drink eat | When the winner came on stage, we all {clapped} and cheered.|drank ate",
      "drink eat",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Beer* is made from grain and *wine* from grapes; both are for adults. A *café* serves coffee, and a *bar* serves drinks. An *eve* is the day before a festival: *Christmas Eve*, *New Year's Eve*.",
        "*beer* 用谷物酿，*wine* 用葡萄酿，都是成人饮品。*café* 卖咖啡，*bar* 卖酒。*eve* 是节日前一天：*Christmas Eve*、*New Year's Eve*。",
      ),
      meaning: t(
        "A *bar* is also a long flat piece, as in *a bar of chocolate*. A *nut* is a hard fruit with a shell, and a *turkey* is a big bird eaten at Christmas. *Merry* means happy, and to *clap* is to hit your hands together.",
        "*bar* 也指长条，如 *a bar of chocolate*。*nut* 是带壳的坚果，*turkey* 是圣诞节吃的火鸡。*merry* 是欢乐的，*clap* 是拍手。",
      ),
      spell: t(
        "*Café* is also written *cafe*, *clap* doubles the p in *clapped*, and *merry* has a double r.",
        "*café* 也写作 *cafe*，*clap* 变 *clapped* 时双写 p，*merry* 有两个 r。",
      ),
    },
    notes: `
      beer|what children may not buy;a cold glass after work;grain and water in Germany|beer is an alcoholic drink made from grain; juice is made from fruit and is fine for children|beer 是啤酒；juice 是果汁|juice=juice is made from fruit, and children can buy it=juice 是果汁，孩子可以买;milk=milk comes from cows, and nobody stops children buying it=milk 是牛奶，孩子可以买;turkey=a turkey is a bird, not something you drink from a glass=turkey 是火鸡，不能用杯子喝;nut/nuts=nuts are hard fruits, not a drink made from grain and water=nut 是坚果，不是饮料|a glass of beer · a bottle of beer|*beer* has a double e, like *deer*|*beer* 有两个 e，和 *deer* 一样
      wine|grapes;France and red color;a glass to celebrate an anniversary|wine is an alcoholic drink made from grapes; beer is made from grain|wine 是葡萄酒；beer 是啤酒|beer/Beer=beer is made from grain, not from grapes=beer 用谷物酿，不用葡萄;turkey/Turkey=a turkey is a big bird, not a drink=turkey 是火鸡，不是饮料;nut/nuts=a nut is a hard fruit with a shell, and you can't drink a glass of it=nut 是坚果，不能喝|a glass of wine · red wine|*wine* rhymes with *fine* and *nine*|*wine* 和 *fine*、*nine* 押韵
      bar|meeting near the station for a drink;soap;chocolate|a bar is a place for drinks or a long flat piece of something; a café is a place for coffee and food|bar 是酒吧或一条、一块；café 是咖啡馆|eve=an eve is the day before a festival, not a place to meet=eve 是节日前夕，不是地方;nut=a nut is a small hard fruit, not a place, a piece of soap or of chocolate=nut 是坚果;café=a café is a place for coffee, not a piece of soap or chocolate=café 是咖啡馆，不是一块;turkey=a turkey is a bird, and you can't eat a whole piece of it like chocolate=turkey 是火鸡|a bar of chocolate · at the bar|*bar* rhymes with *car* and *star*|*bar* 和 *car*、*star* 押韵
      café|coffee and cake near the park;opening at seven for breakfast;working on a laptop|a café is a small place for coffee and light meals; an eve is the evening before a festival|café 是咖啡馆；eve 是前夕|eve=an eve is the day before a festival, not a place for coffee or a laptop=eve 是节日前夕，不是地方;turkey=a turkey is a bird, not a place that sells cake=turkey 是火鸡，不是店;nut=a nut is a small hard fruit, and it doesn't open for breakfast=nut 是坚果，不营业|at a café · a street café|*café* has an accent on the e, and is also written *cafe*|*café* 的 e 上有重音符号，也可写作 *cafe*
      nut|monkeys and stones;a cake with dried fruit;children who get ill|a nut is a hard dry fruit with a shell; a bar is a long flat piece of something|nut 是坚果；bar 是一条、一块|bar/bars=a bar is a long flat piece or a place for drinks, and monkeys don't break bars open=bar 是一条或酒吧;eve/eves=an eve is the day before a festival, not something to eat=eve 是前夕，不能吃|crack a nut · nuts and seeds|*nut* rhymes with *cut* and *but*|*nut* 和 *cut*、*but* 押韵
      turkey|Thanksgiving in America;a big farm bird;Christmas dinner|a turkey is a big bird eaten at Christmas; wine is a drink|turkey 是火鸡；wine 是葡萄酒|wine=wine is a drink, not something families eat=wine 是酒，不是食物;beer=beer is a drink, not meat for Thanksgiving=beer 是啤酒，不是肉;café=a café is a place, not a bird or a dinner=café 是咖啡馆;bar=a bar is a place or a piece of chocolate, not a bird=bar 是酒吧或一条|roast turkey · a turkey dinner|*turkey* the bird has a small t; *Turkey* the country has a capital T|火鸡 *turkey* 小写，国家 *Turkey* 大写
      eve|staying up until midnight;shops closing early;the night before an exam|an eve is the day or evening before a festival or an event; a bar is a place for drinks|eve 是前夕；bar 是酒吧|bar=a bar is a place for drinks, not the night before a festival or an exam=bar 是酒吧，不是前夕;nut=a nut is a hard fruit, not a time of year=nut 是坚果，不是时间;café=a café is a place for coffee, not the day before Christmas=café 是咖啡馆，不是时间|Christmas Eve · New Year's Eve|*Eve* takes a capital E in *Christmas Eve* and *New Year's Eve*|*Christmas Eve*、*New Year's Eve* 里的 *Eve* 大写
      merry|a Christmas greeting;singing and laughing after a party;a good time at Christmas|merry means happy and cheerful; sad means unhappy|merry 是欢乐的；sad 是悲伤的|sad/Sad=sad means unhappy, and people don't wish each other a sad Christmas or sing when sad=sad 是悲伤的;angry/Angry=angry means very annoyed, not singing and laughing=angry 是生气的;horrible=horrible means very bad, not a good time at a party=horrible 是糟糕的|Merry Christmas! · a merry time|*merry* has a double r, like *cherry*|*merry* 有两个 r，和 *cherry* 一样
      clap|the end of a show;singing along;cheering for a winner|to clap is to hit your hands together; to cheer is to shout for joy|clap 是鼓掌；cheer 是欢呼|drink/drank=to drink is to take water or juice into your mouth, not to make a sound with your hands=drink 是喝，不是拍手;eat/ate=to eat is to put food in your mouth, not to show you liked a show with your hands=eat 是吃，不是鼓掌|clap your hands · clap loudly|*clap* doubles the p: *clapped*, *clapping*|*clap* 双写 p：*clapped*、*clapping*
    `,
  },
});

const places = vocabularyTopic({
  id: "b1-words-buildings-and-places",
  title: t("Buildings and Places", "建筑和地点"),
  summary: t(
    "Downstairs and upper floors; exits and gaps; building sites, ports and counties; chains; throughout.",
    "楼下和楼上；出口和缝隙；工地、港口和郡县；链子和连锁店；遍及。",
  ),
  intro: t(
    "Our school is a building **site** this year. The new library will be on the **upper** floor, the café **downstairs**, and there will be a fire **exit** on every floor. There will be free internet **throughout** the building. These words help you talk about buildings and places.",
    "我们学校今年是建筑 **site**（工地）。新图书馆会在 **upper**（上面的）楼层，咖啡馆在 **downstairs**（楼下），每层都有消防 **exit**（出口）。整栋楼 **throughout**（处处）都有免费网络。这些词帮你谈论建筑和地点。",
  ),
  prerequisites: ["b1-words-buildings"],
  words: [
    word(
      "downstairs",
      "on or to a lower floor of a building",
      "在楼下；到楼下",
      "The kitchen is {downstairs}, and the bedrooms are on the floor above. | I heard a noise {downstairs} and went to see what it was. | Please go {downstairs} and open the door for your grandmother.",
      "upper throughout",
    ),
    word(
      "exit exits exited exiting",
      "a way out of a building or a road; to go out",
      "出口；离开",
      "If there is a fire, use the nearest {exit}.|port county | The {exit} is at the back of the cinema.|port gap | Leave the highway at the next {exit} for the airport.|port county",
      "port county",
    ),
    word(
      "upper",
      "higher in position than another part",
      "上面的；较高的",
      "The bedrooms are on the {upper} floor of the house.|downstairs throughout | He hurt his {upper} arm when he fell off his bike.|exit gap | The {upper} part of the mountain is covered in snow all year.|exit chain",
      "exit gap",
    ),
    word(
      "site sites",
      "a place where something is, was or will be built or happens",
      "地点；场地",
      "This is the {site} of the new hospital: they start building next month.|port gap | The {site} of the old battle is now a quiet park.|chain gap | Workers on a building {site} must wear hard hats.|port county",
      "port gap",
    ),
    word(
      "port ports",
      "a town or a place by the sea where ships stop to load and unload",
      "港口",
      "Ships bring goods into the {port} every day.|site exit | Shanghai is one of the busiest {ports} in the world.|counties gaps | The ship left {port} at six in the morning.|exit county",
      "site exit",
    ),
    word(
      "county counties",
      "a part of a country that has its own local government, as in the UK, the US and China",
      "郡；县",
      "Our village is in a small {county} in the north of England.|port exit | Each {county} has its own police and schools.|port gap | She grew up in a farming {county} in Hebei.|port site",
      "port exit",
    ),
    word(
      "gap gaps",
      "a space between two things; a difference between two groups",
      "缝隙；差距",
      "The cat got out through a {gap} in the fence.|port county | There is a big {gap} between the rich and the poor.|port exit | Mind the {gap} between the train and the platform.|chain county",
      "port county",
    ),
    word(
      "chain chains",
      "metal rings joined together in a line; a group of shops or hotels with the same owner",
      "链子；连锁店",
      "He locked his bike to the fence with a {chain}.|gap port | She wore a thin gold {chain} around her neck.|gap port | McDonald's is a big {chain} of fast-food restaurants.|county site",
      "gap port",
    ),
    word(
      "throughout",
      "in every part of a place; during the whole of a time",
      "遍及；自始至终",
      "It rained {throughout} the day, so we stayed inside. | The hotel has free internet {throughout} the building. | Tea is drunk {throughout} China.",
      "upper downstairs",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Downstairs* stands alone (*go downstairs*), but *upper* comes before a noun (*the upper floor*). *Throughout* needs a noun after it: *throughout the day*. An *exit* is a way out.",
        "*downstairs* 可单独用（*go downstairs*），*upper* 要放在名词前（*the upper floor*）。*throughout* 后面要接名词：*throughout the day*。*exit* 是出口。",
      ),
      meaning: t(
        "A *port* is a place for ships, and a *county* is a part of a country. A *site* is a place where something is built or happened. A *gap* is a space between things, and a *chain* is metal rings or a group of shops.",
        "*port* 是港口，*county* 是郡、县。*site* 是建造或发生某事的地点。*gap* 是缝隙，*chain* 是链子或连锁店。",
      ),
      spell: t(
        "*County* has no r, unlike *country*; *site* sounds like *sight*; and *throughout* is *through* + *out*.",
        "*county* 没有 r，和 *country* 不同；*site* 和 *sight* 同音；*throughout* 是 *through* 加 *out*。",
      ),
    },
    notes: `
      downstairs|a kitchen below the bedrooms;a noise below;opening the front door|downstairs means on or to a lower floor; upper means higher|downstairs 是在楼下；upper 是上面的|upper=upper means higher and comes before a noun, as in *the upper floor*=upper 是上面的，要放在名词前;throughout=throughout means in every part of something, and it needs a noun after it=throughout 是遍及，后面要接名词|go downstairs · the room downstairs|*downstairs* is *down* + *stairs*, with an s at the end|*downstairs* 是 *down* 加 *stairs*，结尾有 s
      exit|a fire;the back of a cinema;leaving the highway|an exit is a way out; a port is a town where ships stop|exit 是出口；port 是港口|port=a port is a town by the sea for ships, not a way out of a cinema or a highway=port 是港口，不是出口;county=a county is a part of a country, not a door you use in a fire=county 是郡、县，不是出口;gap=a gap is a space between two things, not the way out at the back of a cinema=gap 是缝隙|a fire exit · take the exit|*exit* has x said like gz or ks: EG · zit|*exit* 的 x 读 gz 或 ks
      upper|bedrooms in a house;an arm hurt in a fall;snow on a mountain|upper means higher than another part; downstairs means on a lower floor|upper 是上面的；downstairs 是在楼下|downstairs=downstairs means on a lower floor, and we don't say *the downstairs floor* for bedrooms above=downstairs 是在楼下;throughout=throughout means in every part, not the higher part of a house=throughout 是遍及;exit=an exit is a way out, not a part of your arm or a mountain=exit 是出口;gap=a gap is a space between things, not a part of your arm=gap 是缝隙;chain=a chain is metal rings, not a part of a mountain=chain 是链子|the upper floor · the upper arm|*upper* comes from *up*, with a double p|*upper* 来自 *up*，有两个 p
      site|a new hospital;an old battle;workers in hard hats|a site is a place where something is built or happened; a port is a place where ships stop|site 是场地、遗址；port 是港口|port=a port is a place for ships, not where a hospital or houses are built=port 是港口;gap=a gap is a space between two things, not the place where a hospital will be=gap 是缝隙;chain=a chain is a row of metal rings, not the place of a battle=chain 是链子;county=a county is a large part of a country, not a place where workers build=county 是郡、县|a building site · the site of|*site* sounds like *sight*, but it is a place|*site* 和 *sight* 同音，但指地点
      port|ships bringing goods;Shanghai;a ship leaving at six|a port is a place by the sea for ships; a site is a place where something is built|port 是港口；site 是场地|site=a site is a place for building, not where ships bring goods=site 是场地，不是港口;exit=an exit is a way out of a building, not where ships stop=exit 是出口;county/counties=a county is a part of a country, not a place for ships=county 是郡、县;gap/gaps=gaps are spaces between things, and Shanghai is not one of them=gap 是缝隙|a busy port · leave port|*port* rhymes with *sport* and *short*|*port* 和 *sport*、*short* 押韵
      county|a village in England;its own police and schools;farming in Hebei|a county is a part of a country with its own local government; a country is a whole nation|county 是郡、县；country 是国家|port=a port is a town for ships, and it doesn't have its own police and schools for a whole area=port 是港口;exit=an exit is a way out, not a place where a village is=exit 是出口;gap=a gap is a space between things, not an area with police=gap 是缝隙;site=a site is the place of a building, not an area where someone grew up=site 是场地|a county town · Cambridge County|*county* has no r: it is not *country*|*county* 没有 r，不是 *country*
      gap|a cat getting out of a fence;the rich and the poor;between a train and a platform|a gap is a space between two things or a difference; a chain is metal rings joined together|gap 是缝隙、差距；chain 是链子|port=a port is a place for ships, not a hole in a fence=port 是港口;county=a county is a part of a country, not a space between a train and a platform=county 是郡;exit=an exit is a way out of a building, not a difference between rich and poor=exit 是出口;chain=a chain is metal rings, not an empty space=chain 是链子|a gap in the fence · the gap between|*gap* rhymes with *cap* and *map*|*gap* 和 *cap*、*map* 押韵
      chain|locking a bike;gold around the neck;fast-food restaurants|a chain is metal rings joined together or a group of shops with one owner; a gap is a space|chain 是链子、连锁店；gap 是缝隙|gap=a gap is an empty space, and you can't lock a bike with it=gap 是缝隙，不能锁车;port=a port is a place for ships, not something worn around the neck=port 是港口;county=a county is a part of a country, not a group of restaurants=county 是郡;site=a site is one place, not many restaurants with one owner=site 是一个地点|a gold chain · a hotel chain|*chain* has ai, like *rain* and *train*|*chain* 里有 ai，和 *rain*、*train* 一样
      throughout|rain all day;internet in the whole building;tea all over China|throughout means in every part or during all of a time; downstairs means on a lower floor|throughout 是遍及、自始至终；downstairs 是在楼下|upper=upper means higher, and it comes before a noun, not before *the day*=upper 是上面的;downstairs=downstairs means on a lower floor, not all through a day or a country=downstairs 是在楼下|throughout the day · throughout the world|*throughout* is *through* + *out*|*throughout* 是 *through* 加 *out*
    `,
  },
});

const wild = vocabularyTopic({
  id: "b1-words-wild-places-and-animals",
  title: t("Wild Places and Animals", "荒野和动物"),
  summary: t(
    "Dinosaurs and kangaroos; the Atlantic and the poles; mountain ranges and shallow water; flashes of lightning; surrounding and beneath.",
    "恐龙和袋鼠；大西洋和南北极；山脉和浅水；闪电；环绕和在……下面。",
  ),
  intro: t(
    "Millions of years ago, **dinosaurs** lived where we live now. Today **kangaroos** jump across Australia, penguins live near the South **Pole**, and fish swim **beneath** the ice. These words help you talk about wild places and the animals in them.",
    "几百万年前，**dinosaurs**（恐龙）就生活在我们今天住的地方。如今 **kangaroos**（袋鼠）在澳大利亚跳来跳去，企鹅住在南 **Pole**（极）附近，鱼在冰 **beneath**（下面）游。这些词帮你谈论荒野和那里的动物。",
  ),
  prerequisites: ["b1-words-nature-2"],
  words: [
    word(
      "dinosaur dinosaurs",
      "a very large animal that lived millions of years ago",
      "恐龙",
      "{Dinosaurs} died out about 66 million years ago.|Kangaroos Poles | We saw the bones of a huge {dinosaur} in the museum.|kangaroo pole | Some {dinosaurs} were as small as chickens.|kangaroos poles",
      "kangaroo pole",
    ),
    word(
      "kangaroo kangaroos",
      "an Australian animal that moves by jumping and carries its baby in a pocket on its body",
      "袋鼠",
      "A {kangaroo} carries its baby in a pocket on its body.|dinosaur pole | {Kangaroos} live in Australia and move by jumping.|Dinosaurs Poles | We watched the {kangaroos} jumping across the field.|dinosaurs poles",
      "dinosaur pole",
    ),
    word(
      "Atlantic",
      "the ocean between Europe and Africa on one side and America on the other",
      "大西洋",
      "The {Atlantic} Ocean lies between Europe and America.|Pacific Pole | The ship sailed across the {Atlantic} from London to New York.|Pacific range | The Titanic sank in the North {Atlantic} in 1912.|Pacific pole",
      "Pacific pole",
    ),
    word(
      "pole poles",
      "the most northern or southern point of the earth; a long, thin stick of wood or metal",
      "极；杆",
      "Penguins live near the South {Pole}.|range flash | It is very cold at the North {Pole}, where there is ice all year.|range flash | The flag hung from a tall {pole} in front of the school.|range flash",
      "range flash",
    ),
    word(
      "shallow shallower shallowest",
      "not deep; with only a short distance from the top to the bottom",
      "浅的",
      "The water is {shallow} here, so small children can play safely.|deep tough | The lake is so {shallow} that you can walk across it.|deep wide | Some fish lay their eggs in {shallow} water near the coast.|tough upper",
      "deep tough",
    ),
    word(
      "flash flashes flashed flashing",
      "a sudden bright light; to shine suddenly or on and off",
      "闪光；闪烁",
      "There was a {flash} of lightning and then a loud noise of thunder.|range pole | The camera {flashed} when he took the photo.|surrounded clapped | The light on the police car was {flashing} blue.|surrounding clapping",
      "range pole",
    ),
    word(
      "range ranges",
      "a line of mountains; a set of different things of one type; the limits between which something changes",
      "山脉；范围",
      "The Himalayas are the highest mountain {range} in the world.|pole flash | The shop sells a wide {range} of shoes, from boots to sandals.|pole flash | Children in the age {range} of 6 to 12 can join the club.|pole gap",
      "pole flash",
    ),
    word(
      "surround surrounds surrounded surrounding",
      "to be all around something or someone",
      "包围；环绕",
      "The house is {surrounded} by tall trees.|flashed clapped | Water {surrounds} the island on all sides.|flashes claps | Police {surrounded} the building so the thief could not get out.|flashed clapped",
      "flash clap",
    ),
    word(
      "beneath",
      "under; below (formal)",
      "在……下面",
      "The cat slept {beneath} the table. | Many fish live {beneath} the ice in winter. | Coal is found deep {beneath} the ground.",
      "throughout upper",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Shallow* water is not deep, and a *flash* is a sudden light. To *surround* is to be all around, and *beneath* means under. Look for *walk across*, *lightning*, *on all sides* or *under the ground*.",
        "*shallow* 水不深，*flash* 是突然的光。*surround* 是环绕，*beneath* 是在下面。找 *walk across*、*lightning*、*on all sides* 或 *under the ground*。",
      ),
      meaning: t(
        "*Dinosaurs* lived long ago, and *kangaroos* live in Australia now. The *Atlantic* is between Europe and America. A *pole* is the far north or south, or a long stick, and a *range* is a line of mountains or a set of things.",
        "*dinosaur* 生活在很久以前，*kangaroo* 今天生活在澳大利亚。*Atlantic* 在欧洲和美洲之间。*pole* 是极地或杆子，*range* 是山脉或一系列东西。",
      ),
      spell: t(
        "*Kangaroo* ends in a double o, *shallow* has a double l, and *surround* has a double r.",
        "*kangaroo* 结尾两个 o，*shallow* 有两个 l，*surround* 有两个 r。",
      ),
    },
    notes: `
      dinosaur|dying out 66 million years ago;huge bones in a museum;some as small as chickens|a dinosaur is a large animal that lived millions of years ago; a kangaroo lives in Australia today|dinosaur 是恐龙；kangaroo 是袋鼠|kangaroo/kangaroos/Kangaroos=kangaroos are alive today in Australia, and they didn't die out long ago=kangaroo 是袋鼠，今天还活着;pole/poles/Poles=a pole is a long stick or the far north or south, not an animal=pole 是杆子或极地，不是动物|dinosaur bones · a dinosaur museum|*dinosaur* ends in -saur, which means lizard|*dinosaur* 结尾 -saur 意思是蜥蜴
      kangaroo|a baby in a pocket;Australia;jumping across a field|a kangaroo is an Australian animal that jumps; a dinosaur lived long ago|kangaroo 是袋鼠；dinosaur 是恐龙|dinosaur/dinosaurs/Dinosaurs=dinosaurs died out millions of years ago, so we can't watch them in a field today=dinosaur 已经灭绝;pole/poles/Poles=a pole is a stick or the far north or south, and it can't carry a baby or jump=pole 是杆子或极地|a baby kangaroo · kangaroos jump|*kangaroo* ends in a double o, with the stress there: kan · ga · ROO|*kangaroo* 结尾两个 o，重音在 roo
      Atlantic|between Europe and America;from London to New York;the Titanic|the Atlantic is the ocean between Europe and America; the Pacific is between Asia and America|Atlantic 是大西洋；Pacific 是太平洋|Pacific=the Pacific lies between Asia and America, not between Europe and America or London and New York=Pacific 是太平洋，在亚洲和美洲之间;pole/Pole=a pole is a stick or the far north or south, not an ocean between lands=pole 是杆子或极地，不是大洋;range=a range is a line of mountains, and ships don't sail across one=range 是山脉|the Atlantic Ocean · across the Atlantic|*Atlantic* starts with a capital A: at · LAN · tic|*Atlantic* 首字母大写
      pole|penguins in the south;ice all year in the north;a flag in front of a school|a pole is the most northern or southern point or a long stick; a range is a line of mountains|pole 是极、杆；range 是山脉|range=a range is a line of mountains or a set of things, not the far south where penguins live=range 是山脉、范围;flash=a flash is a sudden bright light, not a stick for a flag or the far north=flash 是闪光|the North Pole · a flag pole|*Pole* takes a capital P in *North Pole* and *South Pole*|*North Pole*、*South Pole* 里的 *Pole* 大写
      shallow|safe for small children;walking across a lake;fish laying eggs near the coast|shallow means not deep; deep means going a long way down|shallow 是浅的；deep 是深的|deep=deep water goes a long way down, and small children can't play or walk in it safely=deep 是深的，和浅相反;wide=wide means far from one side to the other, which makes a lake harder to walk across=wide 是宽的;tough=tough means hard or strong, not about how deep water is=tough 是艰难的、坚韧的;upper=upper means higher, not about water near the coast=upper 是上面的|shallow water · the shallow end|*shallow* has a double l and ends in -ow|*shallow* 有两个 l，以 -ow 结尾
      flash|lightning and thunder;a camera taking a photo;a police car's light|a flash is a sudden bright light; a range is a line of mountains or a set of things|flash 是闪光；range 是山脉、范围|range=a range is a line of mountains or a set of things, not a sudden light=range 是山脉;pole=a pole is a long stick, not light from the sky=pole 是杆子;surround/surrounded/surrounding=to surround is to be all around something, not to shine=surround 是包围，不是闪;clap/clapped/clapping=to clap is to hit your hands together, and cameras and lights can't do that=clap 是拍手|a flash of lightning · a flashing light|*flash* ends in -sh, like *wash* and *fish*|*flash* 以 -sh 结尾
      range|the Himalayas;boots to sandals;children from 6 to 12|a range is a line of mountains or a set of things between two limits; a pole is a long stick|range 是山脉、范围；pole 是杆子|pole=a pole is a long stick or the far north or south, not a line of mountains or a set of shoes=pole 是杆子、极地;flash=a flash is a sudden light, not many kinds of shoes=flash 是闪光;gap=a gap is a space between two things, but the ages 6 to 12 are all included=gap 是缝隙、差距|a mountain range · a wide range of|*range* ends in -ange, like *change* and *strange*|*range* 以 -ange 结尾
      surround|a house among tall trees;an island in the water;police around a building|to surround is to be all around something; to flash is to shine suddenly|surround 是包围；flash 是闪光|flash/flashed/flashes=to flash is to shine suddenly, not to be all around a house or an island=flash 是闪光，不是环绕;clap/clapped/claps=to clap is to hit your hands together, not to be around a building=clap 是拍手，不是包围|surrounded by · the surrounding hills|*surround* has a double r: sur · ROUND|*surround* 有两个 r
      beneath|a cat and a table;fish and ice;coal in the ground|beneath means under or below; above means over|beneath 是在……下面；above 是在……上面|throughout=throughout means in every part, not under a table or the ice=throughout 是遍及，不是在下面;upper=upper means higher and comes before a noun, not before *the table*=upper 是上面的|beneath the surface · beneath the ground|*beneath* is *be* + *neath*, an old word for under|*beneath* 是 *be* 加古词 *neath*（下面）
    `,
  },
});

const talk = vocabularyTopic({
  id: "b1-words-everyday-talk",
  title: t("Everyday Talk", "日常口语"),
  summary: t(
    "Guys, stuff and sorts; super and horrible; frightened and tough; nowhere and nowadays.",
    "家伙、东西和种类；极好的和糟糕的；害怕的和艰难的；无处和如今。",
  ),
  intro: t(
    "'Hi **guys**! Put your **stuff** here. **Nowadays** everyone has so much **stuff**!' 'What a **super** party!' 'The weather was **horrible** today, though.' These are the words people use when they talk to friends, more than when they write.",
    "“Hi **guys**（大家好）！把 **stuff**（东西）放这儿。**Nowadays**（如今）每个人都有好多东西！”“这派对太 **super**（棒）了！”“不过今天天气真 **horrible**（糟糕）。”这些是人们和朋友聊天时常用、写作时较少用的词。",
  ),
  prerequisites: ["b1-words-social-life"],
  words: [
    word(
      "guy guys",
      "a man (informal); guys can mean a group of people",
      "家伙；伙计们",
      "He's a nice {guy}: he always helps people.|stuff sort | Hi {guys}, are you ready to go?|stuff sorts | The {guy} at the shop gave me the wrong change.|stuff sort",
      "stuff sort",
    ),
    word(
      "stuff",
      "things, when you don't need to say what they are (informal)",
      "东西；事情",
      "Put your {stuff} in the car; we're leaving soon. | What's this sticky {stuff} on the table?|guy sort | I've got a lot of {stuff} to do today.|guys sorts",
      "guy sort",
    ),
    word(
      "sort sorts sorted sorting",
      "a kind or type; to put things into groups",
      "种类；分类",
      "What {sort} of music do you like?|stuff guy | Please {sort} the books by color.|stuff guy | {Sort} the rubbish into paper, glass and plastic.|Stuff Guy",
      "stuff guy",
      "kind",
    ),
    word(
      "super",
      "very good; very (informal)",
      "极好的；非常",
      "We had a {super} time at the party and want to go again! | That's a {super} idea, let's do it! | The new train is {super} fast: it takes only an hour.|horrible nowhere",
      "horrible tough",
    ),
    word(
      "horrible",
      "very bad or unpleasant",
      "可怕的；糟糕的",
      "The food was {horrible}: cold and too salty. | I had a {horrible} dream last night and woke up crying. | What {horrible} weather! It's been raining all week.",
      "super merry",
    ),
    word(
      "frightened",
      "afraid",
      "害怕的",
      "The little boy was {frightened} of the dark. | She was too {frightened} to open the door. | Don't be {frightened}: the dog won't bite.",
      "super merry",
    ),
    word(
      "tough tougher toughest",
      "difficult; strong and not easily hurt or cut",
      "艰难的；坚韧的",
      "It was a {tough} decision to leave my hometown.|merry super | This meat is too {tough} to cut with a knife.|merry shallow | You have to be {tough} to work outside in the rain all day.|merry frightened",
      "merry super",
    ),
    word(
      "nowhere",
      "not in or to any place",
      "无处；哪儿都不",
      "There was {nowhere} to sit, so we stood. | My keys are {nowhere} to be found. | We were in the middle of {nowhere}, far from any town.",
      "nowadays throughout",
    ),
    word(
      "nowadays",
      "at the present time, compared with the past",
      "如今；现在",
      "{Nowadays}, most people have a phone in their pocket.|Nowhere Throughout | Children {nowadays} spend more time online than before.|nowhere throughout | In the past people wrote letters, but {nowadays} we send messages.|nowhere throughout",
      "nowhere throughout",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Super* means very good and *horrible* very bad: look for clues like *want to go again* or *too salty*. *Nowhere* is about place and *nowadays* about time.",
        "*super* 是极好的，*horrible* 是很糟的：找 *want to go again* 或 *too salty* 这样的线索。*nowhere* 说地点，*nowadays* 说时间。",
      ),
      meaning: t(
        "A *guy* is a man, and *stuff* is things. A *sort* is a kind, and to *sort* things is to put them in groups. *Frightened* means afraid, and *tough* means hard or strong.",
        "*guy* 是男人、家伙，*stuff* 是东西。*sort* 是种类，作动词是分类。*frightened* 是害怕的，*tough* 是艰难的或坚韧的。",
      ),
      spell: t(
        "*Guy* has a silent u, *tough* rhymes with *stuff*, and *frightened* has a silent gh.",
        "*guy* 的 u 不发音，*tough* 和 *stuff* 押韵，*frightened* 的 gh 不发音。",
      ),
    },
    notes: `
      guy|a nice man who helps;saying hi to a group;the man at the shop|a guy is a man, or guys are people (informal); stuff is things|guy 是家伙；stuff 是东西|stuff=stuff means things, not a person who helps or gives change=stuff 是东西，不是人;sort/sorts=a sort is a kind of thing, not a person you say hi to=sort 是种类，不是人|a nice guy · you guys|*guy* has a silent u: it rhymes with *buy*|*guy* 的 u 不发音，和 *buy* 押韵
      stuff|putting things in the car;something sticky on a table;a lot to do|stuff means things in general (informal); a sort is a kind|stuff 是东西；sort 是种类|guy/guys=a guy is a man, not things in a car or sticky things on a table=guy 是人，不是东西;sort/sorts=a sort is a kind, and we say *what sort of*, not *put your sort in the car*=sort 是种类|my stuff · a lot of stuff|*stuff* has a double f and has no plural|*stuff* 有两个 f，没有复数
      sort|a kind of music;books by color;rubbish into paper, glass and plastic|a sort is a kind, and to sort is to put things into groups; stuff means things|sort 是种类、分类；stuff 是东西|stuff/Stuff=stuff means things in general, and we don't say *what stuff of music*=stuff 是东西，不说 what stuff of;guy/Guy=a guy is a man, not a kind or a way of putting things in groups=guy 是人|what sort of · sort out|*sort* has or, like *short* and *sport*|*sort* 里有 or，和 *short*、*sport* 一样
      super|wanting to go to a party again;an idea to do;a fast train|super means very good or very (informal); horrible means very bad|super 是极好的；horrible 是糟糕的|horrible=horrible means very bad, and nobody wants to do a horrible idea or go back to a horrible party=horrible 是糟糕的;tough=tough means hard, not a good time or a good idea=tough 是艰难的;nowhere=nowhere means not in any place, not very fast=nowhere 是无处|a super idea · super fast|*super* has u said like *oo*: SOO · per|*super* 的 u 读 *oo*
      horrible|cold, salty food;a dream that made me cry;a week of rain|horrible means very bad; super means very good|horrible 是糟糕的；super 是极好的|super=super means very good, but cold, salty food is not good=super 是极好的，意思相反;merry=merry means happy and cheerful, not a dream that makes you cry=merry 是欢乐的|a horrible smell · horrible weather|*horrible* has a double r and ends in -ible|*horrible* 有两个 r，以 -ible 结尾
      frightened|a little boy and the dark;not opening the door;a dog that won't bite|frightened means afraid; merry means happy|frightened 是害怕的；merry 是欢乐的|super=super means very good, and we don't say *super of the dark*=super 是极好的;merry=merry means happy and cheerful, not too afraid to open a door=merry 是欢乐的|frightened of · too frightened to|*frightened* has a silent gh, like *light* and *night*|*frightened* 的 gh 不发音
      tough|leaving my hometown;meat hard to cut;working in the rain all day|tough means difficult or strong; easy means not difficult|tough 是艰难的、坚韧的；easy 是容易的|merry=merry means happy, not a hard decision or strong meat=merry 是欢乐的;super=super means very good, not hard to decide or to cut=super 是极好的;shallow=shallow means not deep, and it is about water, not meat=shallow 是浅的;frightened=frightened means afraid, and people who are afraid don't work in the rain all day=frightened 是害怕的|a tough decision · tough meat|*tough* has ough said like *uff*: it rhymes with *stuff*|*tough* 的 ough 读 uff，和 *stuff* 押韵
      nowhere|nothing to sit on;keys that are lost;far from any town|nowhere means not in any place; nowadays means at the present time|nowhere 是无处；nowadays 是如今|nowadays=nowadays means at the present time, not about a place=nowadays 是如今，指时间;throughout=throughout means in every part of something, and it needs a noun after it=throughout 是遍及|nowhere to go · in the middle of nowhere|*nowhere* is *no* + *where*|*nowhere* 是 *no* 加 *where*
      nowadays|phones in pockets;children online;letters in the past and messages now|nowadays means at the present time; nowhere means not in any place|nowadays 是如今；nowhere 是无处|nowhere/Nowhere=nowhere means not in any place, not about today compared with the past=nowhere 是无处，指地点;throughout/Throughout=throughout means in every part, and it needs a noun after it=throughout 是遍及|nowadays most people · children nowadays|*nowadays* is *now* + *a* + *days*|*nowadays* 是 *now* 加 *a* 加 *days*
    `,
  },
});

/** topics are the word topics this file adds to B1. */
export const topics: readonly TopicDef[] = [food, places, wild, talk].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [food, places, wild, talk].map((v) => v.batch);
