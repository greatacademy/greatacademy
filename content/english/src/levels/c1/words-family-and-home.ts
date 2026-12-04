// C1 words of family and home: the family you gain by marriage and the people you live and play with, and the
// home, its garden and the cloth that dresses it (docs/english-curriculum.md §6.7). Chosen from the open lists
// of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const family = vocabularyTopic({
  id: "c1-words-family-and-home-1",
  title: t("Family and home, 1", "家庭与住所（一）"),
  summary: t(
    "Family by marriage and people at home: brother-in-law, sister-in-law, father-in-law and mother-in-law; son-in-law, daughter-in-law and stepmother; roommate, playmate and landlady.",
    "姻亲与身边的人：姐夫或妹夫、嫂子或弟妹、岳父或公公和岳母或婆婆；女婿、儿媳和继母；室友、玩伴和女房东。",
  ),
  intro: t(
    "Marriage brings new family. Your sister's husband is your **brother-in-law**, and your brother's wife is your **sister-in-law**. The father of your husband or wife is your **father-in-law**, and the mother is your **mother-in-law**. A daughter's husband is a **son-in-law**, and a son's wife is a **daughter-in-law**. A **stepmother** is the woman your father marries after your mother. A **roommate** shares a room or flat with you, a **playmate** is a friend a child plays with, and a **landlady** is a woman who rents a room or house to you.",
    "婚姻带来新的亲人。姐姐或妹妹的丈夫是你的 **brother-in-law**（姐夫或妹夫），哥哥或弟弟的妻子是你的 **sister-in-law**（嫂子或弟妹）。丈夫或妻子的父亲是你的 **father-in-law**（公公或岳父），母亲是 **mother-in-law**（婆婆或岳母）。女儿的丈夫是 **son-in-law**（女婿），儿子的妻子是 **daughter-in-law**（儿媳）。**stepmother**（继母）是母亲之后父亲娶的女人。**roommate**（室友）和你合住一个房间或公寓，**playmate**（玩伴）是孩子一起玩的朋友，**landlady**（女房东）是把房间或房子租给你的女人。",
  ),
  prerequisites: ["b2-words-around-the-house"],
  words: [
    word(
      "brother-in-law brothers-in-law",
      "the husband of your sister, or the brother of your husband or wife",
      "姐夫；妹夫；大伯子；小叔子；内兄；内弟",
      "My sister's husband is my {brother-in-law}.|nephew grandson | When my aunt married, her husband's brother became her {brother-in-law}.|nephew grandson | She has two {brothers-in-law}, her husband's brothers.|nephews grandsons",
      "stepbrother sister-in-law",
    ),
    word(
      "sister-in-law sisters-in-law",
      "the wife of your brother, or the sister of your husband or wife",
      "嫂子；弟妹；大姑子；小姑子；大姨子；小姨子",
      "My brother's wife is my {sister-in-law}.|niece granddaughter | When he got married, his wife's sister became his {sister-in-law}.|niece granddaughter | My mother gets along well with her {sisters-in-law}.|nieces granddaughters",
      "stepsister brother-in-law",
    ),
    word(
      "father-in-law fathers-in-law",
      "the father of your husband or wife",
      "公公；岳父",
      "When she married Tom, Tom's father became her {father-in-law}.|grandson nephew | My dad gets on well with his {father-in-law}, my mother's father.|grandson nephew | The groom shook hands with his new {father-in-law} at the wedding.|grandson nephew",
      "forefather mother-in-law",
    ),
    word(
      "mother-in-law mothers-in-law",
      "the mother of your husband or wife",
      "婆婆；岳母",
      "My wife's mother is my {mother-in-law}.|niece granddaughter | Her {mother-in-law} taught her how to make her husband's favorite dumplings.|niece granddaughter | The bride gave flowers to her new {mother-in-law}.|niece granddaughter",
      "grandmother father-in-law",
    ),
    word(
      "son-in-law sons-in-law",
      "the husband of your daughter",
      "女婿",
      "My daughter's husband is my {son-in-law}.|grandfather uncle | The old couple loves their {son-in-law} as if he were their own child.|grandfather uncle | Both of their daughters married, so they now have two {sons-in-law}.|grandfathers uncles",
      "grandson daughter-in-law",
    ),
    word(
      "daughter-in-law daughters-in-law",
      "the wife of your son",
      "儿媳",
      "My son's wife is my {daughter-in-law}.|grandmother aunt | At the wedding, the groom's mother hugged her new {daughter-in-law}.|grandmother aunt | They have three sons and three {daughters-in-law}.|grandmothers aunts",
      "granddaughter son-in-law",
    ),
    word(
      "stepmother stepmothers",
      "the woman who is married to your father but is not your mother",
      "继母",
      "Years after his mother died, his father remarried, and he got a kind {stepmother}.|godmother grandmother | In the fairy tale, Cinderella's {stepmother} made her do all the work.|godmother grandmother | My {stepmother} and I get along well, though she is not my real mother.|godmother grandmother",
      "stepladder stepfather",
    ),
    word(
      "roommate roommates",
      "a person who shares a room, flat or house with you",
      "室友",
      "My {roommate} at college kept the room very tidy.|landlady playmate | The two {roommates} share a kitchen and a bathroom.|landladies playmates | I need a new {roommate} to help pay the rent.|landlady playmate",
      "classmate roomy",
    ),
    word(
      "playmate playmates",
      "a friend that a child plays with",
      "玩伴",
      "The little girl's favorite {playmate} is the boy next door.|landlady roommate | Children learn to share with their {playmates}.|landladies roommates | The puppy was a lively {playmate} for the baby.|landlady roommate",
      "playwright checkmate",
    ),
    word(
      "landlady landladies",
      "a woman who owns a room, flat or house and rents it to other people",
      "女房东",
      "We pay the rent to our {landlady} on the first of every month.|playmate roommate | The {landlady} fixed the broken heater in our flat.|playmate roommate | My {landlady} lives on the floor above me.|playmate roommate",
      "landmark lady",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Your *brother-in-law* is a sister's husband, your *sister-in-law* is a brother's wife, your *father-in-law* is your spouse's father, your *mother-in-law* is your spouse's mother, and a *son-in-law* is a daughter's husband.",
        "*brother-in-law* 是姐妹的丈夫，*sister-in-law* 是兄弟的妻子，*father-in-law* 是配偶的父亲，*mother-in-law* 是配偶的母亲，*son-in-law* 是女儿的丈夫。",
      ),
      meaning: t(
        "A *daughter-in-law* is a son's wife, a *stepmother* is your father's later wife, a *roommate* shares your room, a *playmate* plays with a child, and a *landlady* rents you a home.",
        "*daughter-in-law* 是儿子的妻子，*stepmother* 是父亲后娶的妻子，*roommate* 和你合住，*playmate* 和孩子一起玩，*landlady* 把房子租给你。",
      ),
      spell: t(
        "The plural goes on the first word: *brothers-in-law*, *sons-in-law*; *roommate* has a double m; *landlady* makes *landladies*.",
        "复数加在第一个词上：*brothers-in-law*、*sons-in-law*；*roommate* 有两个 m；*landlady* 的复数是 *landladies*。",
      ),
    },
    notes: `
      brother-in-law|a sister's husband;a husband's brother;two of them|a brother-in-law comes by marriage; a stepbrother comes when a parent remarries|brother-in-law 是姻亲兄弟；stepbrother 是继兄弟|nephew/nephews=a nephew is your brother's or sister's son, not your sister's husband=nephew 是侄子或外甥;grandson/grandsons=a grandson is your child's son, not a husband's brother=grandson 是孙子或外孙|my brother-in-law · two brothers-in-law|plural: *brothers-in-law*|复数：*brothers-in-law*
      sister-in-law|a brother's wife;a wife's sister;a mother's|a sister-in-law comes by marriage; a stepsister comes when a parent remarries|sister-in-law 是姻亲姐妹；stepsister 是继姐妹|niece/nieces=a niece is your brother's or sister's daughter, not his wife=niece 是侄女或外甥女;granddaughter/granddaughters=a granddaughter is your child's daughter, not your wife's sister=granddaughter 是孙女或外孙女|my sister-in-law · her sisters-in-law|plural: *sisters-in-law*|复数：*sisters-in-law*
      father-in-law|Tom's father;a mother's father;a groom at a wedding|a father-in-law is your spouse's father; a forefather lived long ago in your family|father-in-law 是配偶的父亲；forefather 是祖先|grandson=a husband's father is older, not a grandson=grandson 是孙子;nephew=a mother's father isn't a nephew of the husband=nephew 是侄子|his father-in-law · a new father-in-law|plural: *fathers-in-law*|复数：*fathers-in-law*
      mother-in-law|a wife's mother;favorite dumplings;flowers from a bride|a mother-in-law is your spouse's mother; a grandmother is your parent's mother|mother-in-law 是配偶的母亲；grandmother 是祖母或外祖母|niece=a wife's mother is older, not a niece=niece 是侄女;granddaughter=a husband's mother can't be a bride's granddaughter=granddaughter 是孙女|my mother-in-law · her new mother-in-law|plural: *mothers-in-law*|复数：*mothers-in-law*
      son-in-law|a daughter's husband;loved like their own child;two daughters married|a son-in-law is a daughter's husband; a grandson is a child's son|son-in-law 是女婿；grandson 是孙子|grandfather/grandfathers=a daughter's husband is younger, not a grandfather=grandfather 是祖父;uncle/uncles=two daughters marrying gives two husbands, not uncles=uncle 是叔伯或舅舅|their son-in-law · two sons-in-law|plural: *sons-in-law*|复数：*sons-in-law*
      daughter-in-law|a son's wife;a groom's mother hugging;three sons|a daughter-in-law is a son's wife; a granddaughter is a child's daughter|daughter-in-law 是儿媳；granddaughter 是孙女|grandmother/grandmothers=a son's wife is younger, not a grandmother=grandmother 是祖母;aunt/aunts=a groom's new wife is not his mother's aunt=aunt 是姑姑或阿姨|her daughter-in-law · three daughters-in-law|plural: *daughters-in-law*|复数：*daughters-in-law*
      stepmother|a father who remarried;Cinderella;not a real mother|a stepmother is your father's later wife; a godmother promises at a baptism to help guide a child|stepmother 是继母；godmother 是教母|godmother=a father who remarries gets a wife, not a godmother for his son=godmother 是教母;grandmother=a father's new wife is not his own mother=grandmother 是祖母|a kind stepmother · Cinderella's stepmother|*step-* + *mother*|*step-* 加 *mother*
      roommate|a tidy college room;a shared kitchen;help with rent|a roommate shares your home; a classmate shares your class|roommate 是室友；classmate 是同学|landlady/landladies=a landlady owns the room and is paid rent, she doesn't share it=landlady 是女房东;playmate/playmates=a playmate is a child's friend at play, not someone who shares a flat and pays rent=playmate 是玩伴|a college roommate · share with a roommate|*room* + *mate*, double m|*room* 加 *mate*，两个 m
      playmate|the boy next door;learning to share;a puppy and a baby|a playmate plays with a child; a playwright writes plays|playmate 是玩伴；playwright 是剧作家|landlady/landladies=a landlady rents out rooms and doesn't play with little children=landlady 是女房东;roommate/roommates=a baby or little girl doesn't share a flat with a roommate=roommate 是室友|a favorite playmate · share with playmates|*play* + *mate*|*play* 加 *mate*
      landlady|monthly rent;a broken heater fixed;living upstairs|a landlady rents out a home; a landmark is a famous building or place|landlady 是女房东；landmark 是地标|playmate=you don't pay rent to a playmate=playmate 是玩伴;roommate=a roommate shares your rent, and doesn't own and fix the flat=roommate 是室友|pay the landlady · my landlady|plural: *landladies*|复数：*landladies*
    `,
  },
});

const home = vocabularyTopic({
  id: "c1-words-family-and-home-2",
  title: t("Family and home, 2", "家庭与住所（二）"),
  summary: t(
    "The home and its cloth: housewife, residence, backyard and lawn; fireplace, settee and rug; drapery, tablecloth and pillowcase.",
    "住所与布艺：家庭主妇、住所、后院和草坪；壁炉、长沙发和小地毯；帷幔、桌布和枕套。",
  ),
  intro: t(
    "A **housewife** is a woman who looks after her home and family instead of working outside. A **residence** is the place where someone lives, a **backyard** is the garden behind a house, and a **lawn** is an area of short grass. A **fireplace** is an open place for a fire in the wall of a room, and a **settee** is a long, soft seat for two or three people. A **rug** is a small carpet. **Drapery** is cloth hanging in loose folds, a **tablecloth** covers a table, and a **pillowcase** is the cloth cover of a pillow.",
    "**housewife**（家庭主妇）是不外出工作、操持家务照顾家人的女人。**residence**（住所）是人居住的地方，**backyard**（后院）是房子后面的园子，**lawn**（草坪）是一片矮草地。**fireplace**（壁炉）是房间墙上生火的开口处，**settee**（长沙发）是可坐两三个人的长软座。**rug**（小地毯）是小块地毯。**drapery**（帷幔）是松垂成褶的布，**tablecloth**（桌布）铺在桌子上，**pillowcase**（枕套）是枕头的布套。",
  ),
  prerequisites: ["c1-words-family-and-home-1"],
  words: [
    word(
      "housewife housewives",
      "a woman who stays at home to look after her house and family instead of having a paid job",
      "家庭主妇",
      "My grandmother was a {housewife} who raised six children.|landlady roommate | In the past, many women were {housewives} after they married.|landladies roommates | She gave up her job and became a {housewife} for a few years.|landlady roommate",
      "housework midwife",
    ),
    word(
      "residence residences",
      "the place where someone lives, especially a large or official house",
      "住所；官邸；居住",
      "The palace is the official {residence} of the king.|kitchen garage | Please write your place of {residence} on the form.|birthday hobby | Students in their first year live in a hall of {residence}.|fame fashion",
      "resident resistance",
    ),
    word(
      "backyard backyards",
      "the area of land behind a house, often with grass",
      "后院",
      "The children built a tree house in the {backyard}.|basement attic | We grow tomatoes in our {backyard}.|basement attic | On summer evenings, people eat dinner in their {backyards}.|basements attics",
      "backbone barnyard",
    ),
    word(
      "lawn lawns",
      "an area of short grass in a garden or park",
      "草坪",
      "Dad mows the {lawn} every Saturday.|roof carpet | Please keep off the {lawn}: the grass is new.|roof carpet | The children played on the green {lawns} of the park.|roofs carpets",
      "loan yawn",
    ),
    word(
      "fireplace fireplaces",
      "an open space in the wall of a room where a fire is lit",
      "壁炉",
      "We sat by the {fireplace} and warmed our hands.|bathtub wardrobe | Logs burned in the stone {fireplace}.|bathtub wardrobe | Stockings hung over the {fireplace} on Christmas Eve.|bathtub wardrobe",
      "fireworks firefighter",
    ),
    word(
      "settee settees",
      "a long, soft seat with a back and arms for two or three people",
      "长沙发；长靠椅",
      "Grandpa fell asleep on the {settee} after lunch.|tablecloth chandelier | The three of us squeezed onto the {settee} to watch the film.|stool tablecloth | We bought a new {settee} for the living room.|tablecloth pillowcase",
      "settle setter",
    ),
    word(
      "rug rugs",
      "a piece of thick cloth that covers part of a floor",
      "小地毯",
      "The dog sleeps on a soft {rug} by the door.|ceiling curtain | She laid a colorful {rug} in the middle of the floor.|ceiling curtain | Don't trip on the edge of the {rug}!|ceiling curtain",
      "rag hug",
    ),
    word(
      "drapery draperies",
      "cloth that hangs in loose folds, especially as curtains",
      "帷幔；（打褶的）布帘",
      "Heavy red {drapery} hung on both sides of the stage.|pottery jewelry | The old hall was decorated with silk {draperies}.|potteries jewelries | The {drapery} of the statue's robe looks soft, though it is made of stone.|pottery jewelry",
      "drape bravery",
    ),
    word(
      "tablecloth tablecloths",
      "a cloth for covering a table, especially during a meal",
      "桌布",
      "She spread a white {tablecloth} over the table for the party.|pillowcase rug | I spilled juice on the {tablecloth}.|pillowcase settee | We have a checked {tablecloth} for picnics.|pillowcase settee",
      "tablespoon washcloth",
    ),
    word(
      "pillowcase pillowcases",
      "a cloth cover for a pillow",
      "枕套",
      "I put a clean {pillowcase} on my pillow.|tablecloth rug | Her {pillowcase} has little stars on it.|tablecloth rug | Change the sheets and {pillowcases} every week.|tablecloths rugs",
      "pillow suitcase",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *housewife* looks after the home, a *residence* is where you live, a *backyard* is behind a house, a *lawn* is short grass, and a *fireplace* holds a fire.",
        "*housewife* 照顾家庭，*residence* 是你住的地方，*backyard* 在房子后面，*lawn* 是矮草地，*fireplace* 里生火。",
      ),
      meaning: t(
        "A *settee* is a long seat, a *rug* is a small carpet, *drapery* hangs in folds, a *tablecloth* covers a table, and a *pillowcase* covers a pillow.",
        "*settee* 是长沙发，*rug* 是小地毯，*drapery* 是成褶垂下的布，*tablecloth* 铺在桌上，*pillowcase* 套在枕头上。",
      ),
      spell: t(
        "The plural of *housewife* is *housewives*; *residence* ends in *-ence*; *settee* has double t and double e.",
        "*housewife* 的复数是 *housewives*；*residence* 以 *-ence* 结尾；*settee* 有两个 t 和两个 e。",
      ),
    },
    notes: `
      housewife|six children raised;women after marriage;giving up a job|a housewife looks after the home; housework is the work itself|housewife 是家庭主妇；housework 是家务|landlady/landladies=raising six children at home isn't renting out rooms=landlady 是女房东;roommate/roommates=giving up a job doesn't make you someone who shares a flat=roommate 是室友|a busy housewife · become a housewife|plural: *housewives*|复数：*housewives*
      residence|a king's palace;a form to fill in;first-year students|a residence is where you live; a resident is a person who lives there|residence 是住所；resident 是居民|kitchen=a whole palace is more than a kitchen=kitchen 是厨房;garage=a king doesn't live in a garage=garage 是车库;birthday=a *place of birthday* isn't English=birthday 是生日;hobby=a form asks where you live, not your place of hobby=hobby 是爱好;fame=students don't live in a *hall of fame*=fame 是名声;fashion=students don't live in a hall of fashion=fashion 是时尚|official residence · a hall of residence|*reside* + *-ence*|*reside* 加 *-ence*
      backyard|a tree house;growing tomatoes;dinner on summer evenings|a backyard is behind a house; a barnyard is around a barn|backyard 是后院；barnyard 是农家场院|basement/basements=a tree house and tomatoes need sun and air, not a room under the house=basement 是地下室;attic/attics=you can't build a tree house in the room under the roof=attic 是阁楼|in the backyard · a backyard garden|*back* + *yard*|*back* 加 *yard*
      lawn|mowing on Saturday;new grass;green in a park|a lawn is short grass; a loan is money you borrow|lawn 是草坪；loan 是贷款|roof/roofs=you don't mow a roof, and roofs aren't green grass in a park=roof 是屋顶;carpet/carpets=a carpet isn't mowed or kept off because the grass is new=carpet 是地毯|mow the lawn · keep off the lawn|*lawn* has *aw*|*lawn* 中是 *aw*
      fireplace|warming hands;logs burning;stockings on Christmas Eve|a fireplace holds a fire; fireworks explode in the sky|fireplace 是壁炉；fireworks 是烟花|bathtub=you don't warm your hands at a bathtub or burn logs in it=bathtub 是浴缸;wardrobe=logs don't burn in a wardrobe, and stockings hang over the fire=wardrobe 是衣柜|by the fireplace · a stone fireplace|*fire* + *place*|*fire* 加 *place*
      settee|a nap after lunch;three squeezing on;a new seat for the living room|a settee is a long seat; to settle is to make your home somewhere|settee 是长沙发；settle 是定居|tablecloth=you can't fall asleep on or squeeze onto a tablecloth=tablecloth 是桌布;stool=a stool has no back and seats only one=stool 是凳子;chandelier=a chandelier hangs from the ceiling, so nobody sleeps on it=chandelier 是枝形吊灯;pillowcase=a pillowcase isn't furniture for a living room=pillowcase 是枕套|on the settee · a comfortable settee|*settee* has double t and double e|*settee* 有两个 t 和两个 e
      rug|a dog by the door;a colorful one on the floor;tripping on its edge|a rug is a small carpet; a rag is an old piece of cloth|rug 是小地毯；rag 是破布|ceiling=a dog can't sleep on the ceiling, and you can't trip on it=ceiling 是天花板;curtain=a curtain hangs at a window, not in the middle of the floor=curtain 是窗帘|a soft rug · trip on a rug|*rug* is not *rag*|*rug* 不是 *rag*
      drapery|both sides of a stage;silk in an old hall;a statue's robe|drapery is cloth in folds; to drape is to hang cloth loosely|drapery 是帷幔；drape 是披挂|pottery/potteries=pots made of clay don't hang on a stage or look like a robe's folds=pottery 是陶器;jewelry/jewelries=rings and necklaces don't hang in heavy folds beside a stage=jewelry 是珠宝|heavy drapery · silk draperies|*drape* + *-ry*|*drape* 加 *-ry*
      tablecloth|a white one for a party;spilled juice;checked for picnics|a tablecloth covers a table; a tablespoon is a large spoon|tablecloth 是桌布；tablespoon 是汤匙|pillowcase/pillowcases=a pillowcase covers a pillow, not a party table=pillowcase 是枕套;rug/rugs=you don't spread a rug over a table=rug 是小地毯;settee=you don't take a settee on a picnic=settee 是长沙发|spread a tablecloth · a checked tablecloth|*table* + *cloth*|*table* 加 *cloth*
      pillowcase|a clean one on a pillow;little stars;sheets every week|a pillowcase covers a pillow; a suitcase holds clothes for travel|pillowcase 是枕套；suitcase 是手提箱|tablecloth/tablecloths=a tablecloth covers a table, not a pillow=tablecloth 是桌布;rug/rugs=a rug lies on the floor and isn't changed with the sheets=rug 是小地毯|a clean pillowcase · sheets and pillowcases|*pillow* + *case*|*pillow* 加 *case*
    `,
  },
});

/** topics are the word topics of family and home. */
export const topics: readonly TopicDef[] = [family, home].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [family, home].map((v) => v.batch);
