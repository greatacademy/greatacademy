// C1 words of fruit and food: fruits and nuts, and vegetables, seafood and things that flavor and fill a meal
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const fruit = vocabularyTopic({
  id: "c1-words-fruit-and-food-1",
  title: t("Fruit and food, 1", "水果与食物（一）"),
  summary: t(
    "Fruits and nuts: mango, papaya, coconut and grapefruit; cherry, plum and peach; berry, walnut and olive.",
    "水果与坚果：芒果、木瓜、椰子和西柚；樱桃、李子和桃子；浆果、核桃和橄榄。",
  ),
  intro: t(
    "A **mango** is a sweet tropical fruit with orange flesh, a **papaya** is a tropical fruit with black seeds inside, and a **coconut** is a large brown nut with white flesh and juice. A **grapefruit** is a big, sour citrus fruit. A **cherry** is a small round red fruit with a stone, a **plum** is a purple fruit with a stone, and a **peach** is a soft, round fruit with fuzzy skin. A **berry** is any small juicy fruit, a **walnut** is a nut with a wrinkled shell, and an **olive** is a small green or black fruit that gives oil.",
    "**mango**（芒果）是果肉橙色的甜热带水果，**papaya**（木瓜）是里面有黑色种子的热带水果，**coconut**（椰子）是带白色果肉和汁水的大棕色坚果。**grapefruit**（西柚）是又大又酸的柑橘类水果。**cherry**（樱桃）是带核的红色小圆果，**plum**（李子）是带核的紫色水果，**peach**（桃子）是表皮有绒毛的软圆水果。**berry**（浆果）泛指多汁的小果子，**walnut**（核桃）是壳上有皱纹的坚果，**olive**（橄榄）是可以榨油的绿色或黑色小果子。",
  ),
  prerequisites: ["c1-words-farm-and-garden-2"],
  words: [
    word(
      "mango mangoes mangos",
      "a tropical fruit with smooth skin, sweet orange flesh and a large flat stone",
      "芒果",
      "She cut a ripe {mango} into sweet orange cubes.|walnut lemon | {Mangoes} grow on tall trees in hot countries.|Walnuts Lemons | A {mango} has one large, flat stone in the middle.|walnut lemon",
      "mangle tango",
    ),
    word(
      "papaya papayas",
      "a tropical fruit with yellow or orange flesh and many small black seeds",
      "木瓜；番木瓜",
      "When you cut open a {papaya}, you find lots of black seeds.|cherry olive | We had {papaya} with lime juice for breakfast in Thailand.|walnut olive | {Papayas} turn from green to yellow as they ripen.|Walnuts Olives",
      "pajamas papa",
    ),
    word(
      "coconut coconuts",
      "a large nut with a hard, hairy brown shell, white flesh and clear juice inside",
      "椰子",
      "He cracked open a {coconut} and drank the juice.|plum cherry | {Coconut} palms line the sandy beach.|Plum Cherry | Curry is often made with {coconut} milk.|plum cherry",
      "cocoa doughnut",
    ),
    word(
      "grapefruit grapefruits",
      "a large, round, yellow citrus fruit that tastes a little sour",
      "西柚；葡萄柚",
      "I eat half a {grapefruit} for breakfast.|grape cherry | {Grapefruit} is bigger and more sour than an orange.|Cherry Plum | She squeezed a pink {grapefruit} for juice.|cherry plum",
      "grape grateful",
    ),
    word(
      "cherry cherries",
      "a small, round, red or black fruit with a stone inside",
      "樱桃",
      "She put a red {cherry} on top of the cake.|coconut pumpkin | We picked {cherries} from the tree in June.|coconuts pumpkins | The {cherry} trees in the park are covered with pink flowers.|coconut pumpkin",
      "sherry cheery",
    ),
    word(
      "plum plums",
      "a soft, round fruit with purple, red or yellow skin and a stone inside",
      "李子",
      "The {plum} was so ripe that its purple juice ran down my chin.|walnut coconut | My grandmother makes jam from the {plums} in her garden.|walnuts coconuts | A dried {plum} is called a prune.|walnut coconut",
      "plump plumb",
    ),
    word(
      "peach peaches",
      "a soft, round, juicy fruit with yellow and red skin covered in fine hair, and a large stone",
      "桃子",
      "The {peach} was soft and juicy, with fuzzy skin.|walnut coconut | We ate canned {peaches} with ice cream.|walnuts coconuts | Her cheeks were pink like a {peach}.|walnut coconut",
      "beach pitch",
    ),
    word(
      "berry berries",
      "a small, soft fruit with many seeds, such as a strawberry or blueberry",
      "浆果",
      "Bears eat {berries} in the forest before winter.|coconuts walnuts | Be careful: some wild {berries} are poisonous.|coconuts walnuts | She topped her yogurt with a handful of {berries}.|coconuts walnuts",
      "bury beret",
    ),
    word(
      "walnut walnuts",
      "a nut with a hard, wrinkled shell that grows on a tall tree",
      "核桃",
      "He cracked the {walnut} and ate the nut inside.|peach mango | My mother put chopped {walnuts} in the banana bread.|peaches mangoes | The {walnut} looks a little like a tiny brain.|peach mango",
      "wallet peanut",
    ),
    word(
      "olive olives",
      "a small green or black fruit with a bitter taste, eaten or pressed to make oil",
      "橄榄",
      "We cook vegetables in {olive} oil.|cherry peach | Greek salad has black {olives} and white cheese.|cherries peaches | The farm has rows of old {olive} trees on the hills.|mango coconut",
      "alive oval",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *mango* has orange flesh, a *papaya* has black seeds, a *coconut* has juice inside, a *grapefruit* is a sour citrus, and a *cherry* is small and red.",
        "*mango* 果肉橙色，*papaya* 里有黑籽，*coconut* 里面有汁水，*grapefruit* 是酸的柑橘，*cherry* 小而红。",
      ),
      meaning: t(
        "A *plum* is purple with a stone, a *peach* has fuzzy skin, a *berry* is a small juicy fruit, a *walnut* has a wrinkled shell, and an *olive* gives oil.",
        "*plum* 是带核的紫色水果，*peach* 表皮有绒毛，*berry* 是多汁的小果子，*walnut* 有皱壳，*olive* 可以榨油。",
      ),
      spell: t(
        "*Mango* makes *mangoes* or *mangos*; *cherry* and *berry* change y to *ies*; *peach* adds *-es*.",
        "*mango* 的复数是 *mangoes* 或 *mangos*；*cherry* 和 *berry* 变 y 为 *ies*；*peach* 加 *-es*。",
      ),
    },
    notes: `
      mango|sweet orange cubes;tall trees in hot countries;one large, flat stone|a mango has orange flesh; a tango is a dance|mango 是芒果；tango 是探戈|walnut/Walnuts=a walnut is a nut with a shell, not sweet orange cubes=walnut 是核桃;lemon/Lemons=a lemon is sour and yellow, with small seeds instead of one large stone=lemon 是柠檬|a ripe mango · mango juice|plural *mangoes* or *mangos*|复数 *mangoes* 或 *mangos*
      papaya|lots of black seeds;lime juice in Thailand;green to yellow|a papaya has black seeds inside; pajamas are clothes for bed|papaya 是木瓜；pajamas 是睡衣|cherry=a cherry has one stone, not lots of black seeds=cherry 是樱桃;olive/Olives=an olive has one stone and is bitter, not eaten with lime for breakfast=olive 是橄榄;walnut/Walnuts=a walnut doesn't turn from green to yellow as you eat it=walnut 是核桃|a ripe papaya · papaya seeds|*papaya* has three a's|*papaya* 有三个 a
      coconut|drinking the juice;palms on a beach;milk in curry|a coconut has juice inside; cocoa is chocolate powder|coconut 是椰子；cocoa 是可可|plum=a plum has no juice to drink from a cracked shell=plum 是李子;cherry/Cherry=a cherry tree isn't a palm, and curry isn't made with cherry milk=cherry 是樱桃;Plum=plum trees aren't palms on a beach=plum 是李子|coconut milk · crack a coconut|*coco* + *nut*|*coco* 加 *nut*
      grapefruit|half for breakfast;bigger than an orange;pink juice|a grapefruit is a big citrus; a grape is a small round fruit on a bunch|grapefruit 是西柚；grape 是葡萄|grape=a grape is too small to eat in halves for breakfast=grape 是葡萄;cherry/Cherry=a cherry is far smaller than an orange and not sour=cherry 是樱桃;plum/Plum=a plum is not a citrus bigger than an orange=plum 是李子|half a grapefruit · grapefruit juice|*grape* + *fruit*|*grape* 加 *fruit*
      cherry|on top of a cake;picked in June;pink flowers in a park|a cherry is a small red fruit; sherry is a strong wine|cherry 是樱桃；sherry 是雪利酒|coconut/coconuts=a coconut is too big for the top of a cake and doesn't grow on trees with pink flowers in parks=coconut 是椰子;pumpkin/pumpkins=pumpkins grow on the ground, not on trees=pumpkin 是南瓜|a cherry tree · cherries in June|*cherry* has double r|*cherry* 有两个 r
      plum|purple juice;jam from a garden;a prune|a plum has a stone; plump means a little fat|plum 是李子；plump 是丰满的|walnut/walnuts=a walnut is dry inside, with no purple juice or jam=walnut 是核桃;coconut/coconuts=a dried coconut isn't a prune, and coconuts don't grow in a cool garden=coconut 是椰子|plum jam · a ripe plum|*plum* has no b|*plum* 没有 b
      peach|fuzzy skin;canned with ice cream;pink cheeks|a peach has fuzzy skin; a beach is sand by the sea|peach 是桃子；beach 是海滩|walnut/walnuts=a walnut is hard and dry, not soft and juicy=walnut 是核桃;coconut/coconuts=coconut is white and hairy, not pink like cheeks or soft and juicy=coconut 是椰子|a juicy peach · peaches and cream|plural: *peaches*|复数：*peaches*
      berry|bears before winter;poisonous wild ones;yogurt topping|a berry is a small juicy fruit; to bury is to put in the ground|berry 是浆果；bury 是埋葬|coconuts=bears don't find coconuts in a forest, and a handful of coconuts can't top a yogurt=coconut 是椰子;walnuts=walnuts are nuts with hard shells, not juicy and poisonous wild fruit=walnut 是核桃|wild berries · a handful of berries|plural: *berries*|复数：*berries*
      walnut|cracking the shell;banana bread;a tiny brain|a walnut has a wrinkled shell; a peanut grows under the ground|walnut 是核桃；peanut 是花生|peach/peaches=a peach is soft and juicy, with no shell to crack=peach 是桃子;mango/mangoes=a mango doesn't look like a brain, and you don't crack it=mango 是芒果|crack a walnut · chopped walnuts|*wal* + *nut*, one l|*wal* 加 *nut*，一个 l
      olive|oil for cooking;Greek salad;old trees on hills|an olive is a small fruit for oil; oval is egg-shaped|olive 是橄榄；oval 是椭圆形|cherry/cherries=cherry oil isn't used for cooking, and Greek salad has olives, not cherries=cherry 是樱桃;peach/peaches=cooking oil isn't made from peaches=peach 是桃子;mango=mango trees need a hot, wet country, not dry old hills=mango 是芒果;coconut=coconut palms grow by tropical beaches, not on old hill farms in rows of olives=coconut 是椰子|olive oil · black olives|*olive* is not *alive*|*olive* 不是 *alive*
    `,
  },
});

const meals = vocabularyTopic({
  id: "c1-words-fruit-and-food-2",
  title: t("Fruit and food, 2", "水果与食物（二）"),
  summary: t(
    "Vegetables, seafood and flavor: aubergine, leek and pumpkin; prawn and clam; pickle, vinegar and cocoa; stew and junk food.",
    "蔬菜、海鲜与调味：茄子、韭葱和南瓜；大虾和蛤蜊；腌菜、醋和可可；炖菜和垃圾食品。",
  ),
  intro: t(
    "An **aubergine** is a vegetable with shiny purple skin, a **leek** is a long vegetable like a large green onion, and a **pumpkin** is a large round orange vegetable. A **prawn** is a small sea creature with a shell that turns pink when cooked, and a **clam** is a shellfish with two shells. A **pickle** is a vegetable kept in salty water or vinegar, and **vinegar** is a sour liquid used to flavor food. **Cocoa** is the brown powder that chocolate is made from. A **stew** is meat or vegetables cooked slowly in liquid, and **junk food** is food that is quick and tasty but not healthy.",
    "**aubergine**（茄子）是表皮光亮的紫色蔬菜，**leek**（韭葱）是像大葱一样的长条蔬菜，**pumpkin**（南瓜）是又大又圆的橙色蔬菜。**prawn**（大虾）是有壳的小海洋生物，煮熟后变成粉红色，**clam**（蛤蜊）是有两片壳的贝类。**pickle**（腌菜）是泡在盐水或醋里的蔬菜，**vinegar**（醋）是给食物调味的酸液体。**cocoa**（可可）是制作巧克力的棕色粉末。**stew**（炖菜）是在汤汁里慢炖的肉或蔬菜，**junk food**（垃圾食品）是方便好吃但不健康的食物。",
  ),
  prerequisites: ["c1-words-fruit-and-food-1"],
  words: [
    word(
      "aubergine aubergines",
      "a vegetable with shiny dark purple skin and soft white flesh; eggplant in American English",
      "茄子",
      "She roasted the {aubergine} until its purple skin was soft.|leek clam | {Aubergines} soak up a lot of oil when you fry them.|Leeks Clams | The {aubergine} is called eggplant in the United States.|pumpkin leek",
      "aubade origin",
    ),
    word(
      "leek leeks",
      "a long white and green vegetable that tastes like a mild onion",
      "韭葱",
      "She made soup with potatoes and {leeks}.|plums peaches | Wash the {leek} well, because soil hides between its leaves.|plum peach | The {leek} is a national symbol of Wales.|plum peach",
      "leak lick",
    ),
    word(
      "pumpkin pumpkins",
      "a large round vegetable with thick orange skin and many seeds",
      "南瓜",
      "We carved a face into a {pumpkin} for Halloween.|cherry plum | {Pumpkin} soup is thick, orange and warming.|Cherry Plum | The giant {pumpkin} weighed more than a man.|cherry plum",
      "bumpkin pump",
    ),
    word(
      "prawn prawns",
      "a small sea creature with a thin shell and ten legs that turns pink when cooked",
      "对虾；大虾",
      "The {prawns} turned pink in the hot pan.|leeks pumpkins | We peeled the {prawns} before eating them.|leeks pumpkins | She ordered fried rice with {prawns}.|walnuts olives",
      "pawn prune",
    ),
    word(
      "clam clams",
      "a shellfish with two shells that close tightly",
      "蛤蜊",
      "The {clam} snapped its two shells shut.|leek peach | We dug for {clams} in the wet sand at low tide.|leeks peaches | He went quiet and shut up like a {clam}.|leek peach",
      "calm cram",
    ),
    word(
      "pickle pickles pickled",
      "a vegetable kept in vinegar or salty water; to keep food this way",
      "腌菜；腌制",
      "He had a cheese sandwich with a {pickle} on the side.|cocoa vinegar | My grandmother {pickled} cucumbers in big glass jars.|boiled baked | Korean kimchi is a spicy {pickle} made from cabbage.|cocoa stew",
      "pickpocket tickle",
    ),
    word(
      "vinegar",
      "a sour liquid made from wine, rice or apples, used to flavor or keep food",
      "醋",
      "She put oil and {vinegar} on the salad.|cocoa honey | Dumplings are often dipped in black {vinegar}.|cocoa honey | Lemon juice and {vinegar} both taste sour.|cocoa honey",
      "vinegary vineyard",
    ),
    word(
      "cocoa",
      "a brown powder made from the seeds of a tree, used to make chocolate; a hot drink made from it",
      "可可；可可饮料",
      "Chocolate is made from {cocoa} beans.|soy vinegar | On cold nights we drink hot {cocoa} with milk.|vinegar soy | Most of the world's {cocoa} is grown in West Africa.|vinegar soy",
      "coconut coca",
    ),
    word(
      "stew stews stewed",
      "a dish of meat or vegetables cooked slowly in liquid; to cook food this way",
      "炖菜；炖",
      "A hot beef {stew} is perfect on a cold night.|salad sorbet | She {stewed} the apples with a little sugar.|grated froze | The {stew} bubbled slowly on the stove for hours.|salad sorbet",
      "stem stow",
    ),
    word(
      "junk~food",
      "food that is quick and tasty but not good for your health, such as chips and sweets",
      "垃圾食品",
      "Too much {junk food} can make you ill.|fresh~fruit brown~rice | Chips, sweets and fizzy drinks are all {junk food}.|fresh~fruit brown~rice | The school stopped selling {junk food} in the canteen.|fresh~fruit brown~rice",
      "junk~mail fast~track",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *aubergine* is purple, a *leek* is like a mild onion, a *pumpkin* is big and orange, a *prawn* turns pink, and a *clam* has two shells.",
        "*aubergine* 是紫色的，*leek* 像味道淡的洋葱，*pumpkin* 又大又橙，*prawn* 煮熟变粉，*clam* 有两片壳。",
      ),
      meaning: t(
        "A *pickle* is kept in vinegar, *vinegar* is sour, *cocoa* makes chocolate, a *stew* cooks slowly, and *junk food* is tasty but unhealthy.",
        "*pickle* 泡在醋里，*vinegar* 是酸的，*cocoa* 用来做巧克力，*stew* 是慢炖的菜，*junk food* 好吃但不健康。",
      ),
      spell: t(
        "*Leek* the vegetable has ee, unlike *leak*; *cocoa* ends in *-oa*; *aubergine* is British, and Americans say *eggplant*.",
        "蔬菜 *leek* 是 ee，不同于 *leak*；*cocoa* 以 *-oa* 结尾；*aubergine* 是英式说法，美式说 *eggplant*。",
      ),
    },
    notes: `
      aubergine|soft purple skin;soaking up oil;eggplant in the United States|an aubergine is a purple vegetable; an origin is where something starts|aubergine 是茄子；origin 是起源|leek/Leeks=a leek is long, white and green, not purple=leek 是韭葱;clam/Clams=a clam is a shellfish, not a vegetable you roast=clam 是蛤蜊;pumpkin=a pumpkin is still called pumpkin in the United States=pumpkin 是南瓜|roast an aubergine · fried aubergines|*aubergine* is OH · ber · zheen|*aubergine* 读作 OH · ber · zheen
      leek|soup with potatoes;soil between leaves;a symbol of Wales|a leek is a vegetable; a leak is water escaping|leek 是韭葱；leak 是泄漏|plums/plum=a plum is a sweet fruit, not for potato soup, and has no leaves to hide soil=plum 是李子;peaches/peach=a peach has smooth flesh, no layers of leaves, and isn't the symbol of Wales=peach 是桃子|leek soup · a leek and potato soup|*leek* with ee is the vegetable|ee 拼写的 *leek* 才是蔬菜
      pumpkin|a Halloween face;thick orange soup;giant weight|a pumpkin is large and orange; a bumpkin is a clumsy person from the country|pumpkin 是南瓜；bumpkin 是乡巴佬|cherry/Cherry=a cherry is too small to carve a face into or to outweigh a man=cherry 是樱桃;plum/Plum=plum soup isn't orange, and a plum is tiny=plum 是李子|carve a pumpkin · pumpkin soup|*pump* + *kin*|*pump* 加 *kin*
      prawn|pink in a pan;peeled before eating;fried rice|a prawn is a shellfish; a pawn is a chess piece|prawn 是大虾；pawn 是兵（棋子）|leeks/leek=leeks don't turn pink or need peeling like a shell=leek 是韭葱;pumpkins/pumpkin=a pumpkin is too big for a pan and doesn't turn pink=pumpkin 是南瓜;walnuts=walnuts go in cakes, not usually with fried rice from the sea=walnut 是核桃;olives=olives aren't the usual seafood in fried rice=olive 是橄榄|fried prawns · peel the prawns|*prawn* has an r|*prawn* 有一个 r
      clam|two shells snapping shut;digging at low tide;going quiet|a clam has two shells; calm is quiet and still|clam 是蛤蜊；calm 是平静的|leek/leeks=a leek grows in a garden, not in wet sand at the beach, and has no shells=leek 是韭葱;peach/peaches=a peach has no shells to snap shut=peach 是桃子|dig for clams · shut up like a clam|*clam* is not *calm*|*clam* 不是 *calm*
      pickle|a cheese sandwich;cucumbers in jars;Korean kimchi|a pickle is kept in vinegar; to tickle is to touch so someone laughs|pickle 是腌菜；tickle 是挠痒|cocoa=cocoa is a powder or drink, not a vegetable beside a sandwich or a spicy cabbage=cocoa 是可可;vinegar=you don't serve vinegar on the side of a plate like a vegetable=vinegar 是醋;boiled=cucumbers in glass jars are kept, not just boiled=boil 是煮;baked=you can't bake cucumbers in glass jars to keep them=bake 是烘烤;stew=kimchi is raw and kept in jars, not cooked slowly=stew 是炖菜|a jar of pickles · pickled cucumbers|*pickle* ends in *-ckle*|*pickle* 以 *-ckle* 结尾
      vinegar|oil on a salad;dipping dumplings;sour like lemon|vinegar is a sour liquid; a vineyard grows grapes|vinegar 是醋；vineyard 是葡萄园|cocoa=you don't put chocolate powder on salad or dumplings, and it isn't sour=cocoa 是可可;honey=honey is sweet, not sour like lemon juice=honey 是蜂蜜|oil and vinegar · black vinegar|*vinegar* ends in *-gar*|*vinegar* 以 *-gar* 结尾
      cocoa|chocolate beans;a hot drink with milk;West Africa|cocoa makes chocolate; coconut is a large nut|cocoa 是可可；coconut 是椰子|soy=chocolate isn't made from soy beans=soy 是大豆;vinegar=you don't drink hot vinegar with milk, and it isn't grown on farms=vinegar 是醋|hot cocoa · cocoa beans|*cocoa* ends in *-oa*|*cocoa* 以 *-oa* 结尾
      stew|beef on a cold night;apples with sugar;bubbling for hours|a stew cooks slowly; a stem holds up a leaf|stew 是炖菜；stem 是茎|salad=a salad is cold and doesn't bubble on a stove=salad 是沙拉;sorbet=a sorbet is a frozen sweet, not hot beef=sorbet 是冰沙;grated=apples cooked with sugar aren't just cut into small pieces=grate 是擦碎;froze=freezing doesn't cook apples with sugar=freeze 是冷冻|a beef stew · stewed apples|*stew* rhymes with *new*|*stew* 与 *new* 押韵
      junk food|making you ill;chips and fizzy drinks;a school canteen|junk food is tasty but unhealthy; junk mail is unwanted letters|junk food 是垃圾食品；junk mail 是垃圾邮件|fresh fruit=fresh fruit is healthy and isn't chips or fizzy drinks=fresh fruit 是新鲜水果;brown rice=brown rice is good for you and doesn't make you ill=brown rice 是糙米|eat junk food · cut down on junk food|two words|两个词
    `,
  },
});

/** topics are the word topics of fruit and food. */
export const topics: readonly TopicDef[] = [fruit, meals].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [fruit, meals].map((v) => v.batch);
