// C1 words of clothes and looks: clothes and their parts, and how hair, skin and body look and are cared for
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const clothes = vocabularyTopic({
  id: "c1-words-clothes-and-looks-1",
  title: t("Clothes and looks, 1", "衣着与外表（一）"),
  summary: t(
    "Clothes and their parts: clothing, overcoat, waistcoat and overalls; pajamas, underwear and jersey; cuff, hood and badge.",
    "衣服及其部件：服装、大衣、马甲和背带裤；睡衣、内衣和运动衫；袖口、兜帽和徽章。",
  ),
  intro: t(
    "**Clothing** is the clothes people wear. An **overcoat** is a long, warm coat worn over other clothes, a **waistcoat** is a short jacket with no sleeves worn over a shirt, and **overalls** are loose trousers with a piece that covers the chest, worn to keep clothes clean. **Pajamas** are loose clothes for sleeping in, and **underwear** is the clothing worn next to the skin. A **jersey** is a knitted top or a sports shirt. A **cuff** is the end of a sleeve, a **hood** is a part of a coat that covers the head, and a **badge** is a small piece of metal or cloth worn to show who you are or what you have done.",
    "**clothing**（服装）是人们穿的衣服。**overcoat**（大衣）是穿在其他衣服外面的保暖长外套，**waistcoat**（马甲）是穿在衬衫外面的无袖短上衣，**overalls**（背带裤；工装裤）是带护胸的宽松裤子，穿上可以保持衣服干净。**pajamas**（睡衣）是睡觉穿的宽松衣服，**underwear**（内衣）是贴身穿的衣服。**jersey**（针织衫；球衣）是针织上衣或运动衫。**cuff**（袖口）是袖子的末端，**hood**（兜帽）是外套上盖住头的部分，**badge**（徽章）是佩戴在身上、表明身份或成就的小金属片或布片。",
  ),
  prerequisites: ["c1-words-things-at-home-2"],
  words: [
    word(
      "clothing",
      "clothes, especially of a particular kind",
      "服装；衣服",
      "Bring warm {clothing} for the mountain trip.|furniture luggage | The shop sells children's {clothing} and shoes.|furniture scenery | Firefighters wear special {clothing} that protects them from heat.|furniture scenery",
      "cloth closing",
    ),
    word(
      "overcoat overcoats",
      "a long, warm coat worn over other clothes in cold weather",
      "大衣；外套",
      "He buttoned his heavy {overcoat} against the snow.|swimsuit vest | Grandpa hung his wool {overcoat} by the door.|swimsuit vest | The men in old photos all wore long {overcoats} and hats.|swimsuits vests",
      "overcome raincoat",
    ),
    word(
      "waistcoat waistcoats",
      "a short jacket without sleeves, worn over a shirt; a vest in American English",
      "马甲；背心",
      "The groom wore a gray suit with a matching {waistcoat}.|raincoat apron | His {waistcoat} had six small buttons down the front.|raincoat apron | Some men wear {waistcoats} under their jackets in winter.|raincoats aprons",
      "waistband overcoat",
    ),
    word(
      "overalls",
      "loose trousers with a piece covering the chest and straps over the shoulders, worn to keep other clothes clean; a coat worn for this",
      "背带裤；工装裤；罩衣",
      "The painter wore white {overalls} covered in paint.|pajamas tights | Farmers in {overalls} were working in the field.|pajamas tights | Put on your {overalls} before you clean the car engine.|pajamas tights",
      "overall overlap",
    ),
    word(
      "pajamas pyjamas",
      "loose trousers and a top worn in bed",
      "睡衣",
      "The children put on their {pajamas} and brushed their teeth.|overalls uniforms | He came down to breakfast still in his {pajamas}.|overalls armor | These {pyjamas} have little stars on them.|overalls uniforms",
      "papaya pageants",
    ),
    word(
      "underwear",
      "clothes worn next to the skin, under other clothes",
      "内衣",
      "Pack enough {underwear} and socks for a week.|overcoats furniture | Clean {underwear} is in the top drawer.|furniture silverware | Thermal {underwear} keeps skiers warm.|silverware jewelry",
      "underwater outerwear",
    ),
    word(
      "jersey jerseys",
      "a knitted top with sleeves; a shirt worn by a sports team",
      "针织套衫；运动衫",
      "The fans wore their team's red {jerseys} to the match.|aprons ties | The player's {jersey} had the number 10 on the back.|apron tie | She pulled on a warm wool {jersey}.|apron tie",
      "journey jealous",
    ),
    word(
      "cuff cuffs",
      "the end of a sleeve, near the wrist",
      "袖口",
      "There's a coffee stain on your shirt {cuff}.|collar pocket | He rolled up his {cuffs} to wash his hands.|collars pockets | The buttons on her {cuffs} are made of silver.|hems soles",
      "cough cliff",
    ),
    word(
      "hood hoods hooded",
      "a part of a coat or jacket that you can pull up to cover your head",
      "兜帽；风帽",
      "She pulled up her {hood} when it began to rain.|sleeve pocket | My raincoat has a {hood} with a fur edge.|sole heel | A {hooded} jacket keeps your ears warm.|sleeveless pocketed",
      "hook food",
    ),
    word(
      "badge badges",
      "a small piece of metal, plastic or cloth with words or a picture, worn to show who you are or what you have done",
      "徽章；证章",
      "Every visitor wore a name {badge} at the conference.|cuff hood | The scouts earned a {badge} for learning first aid.|cuff hood | The guard showed his {badge} at the gate.|cuff hood",
      "budget badger",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Clothing* is clothes, an *overcoat* is a long warm coat, a *waistcoat* has no sleeves, *overalls* keep clothes clean, and *pajamas* are for bed.",
        "*clothing* 是服装，*overcoat* 是保暖长大衣，*waistcoat* 没有袖子，*overalls* 保持衣服干净，*pajamas* 是睡觉穿的。",
      ),
      meaning: t(
        "*Underwear* is worn next to the skin, a *jersey* is a knitted or team top, a *cuff* ends a sleeve, a *hood* covers the head, and a *badge* shows who you are.",
        "*underwear* 贴身穿，*jersey* 是针织衫或球衣，*cuff* 是袖口，*hood* 盖住头，*badge* 表明身份。",
      ),
      spell: t(
        "*Pajamas* is American and *pyjamas* British; *overalls* and *pajamas* are always plural; *waistcoat* has *waist*, not *waste*.",
        "*pajamas* 是美式，*pyjamas* 是英式；*overalls* 和 *pajamas* 总是复数；*waistcoat* 中是 *waist*，不是 *waste*。",
      ),
    },
    notes: `
      clothing|a mountain trip;children's shoes;firefighters and heat|clothing is clothes; cloth is the material they are made of|clothing 是服装；cloth 是布料|furniture=you don't wear furniture or bring it for a trip=furniture 是家具;luggage=you bring luggage, but *warm luggage* doesn't keep you warm=luggage 是行李;scenery=a shop can't sell children's scenery, and firefighters don't wear it=scenery 是风景|warm clothing · children's clothing|*clothing* has no plural|*clothing* 没有复数
      overcoat|snow;a wool one by the door;men in old photos|an overcoat is a long warm coat; to overcome is to defeat a problem|overcoat 是大衣；overcome 是克服|swimsuit/swimsuits=a swimsuit is for swimming and won't keep out snow=swimsuit 是泳衣;vest/vests=a vest has no sleeves and isn't heavy against snow=vest 是背心|a heavy overcoat · a wool overcoat|*over* + *coat*|*over* 加 *coat*
      waistcoat|a groom's matching suit;six small buttons;under a jacket in winter|a waistcoat has no sleeves; a waistband is the top edge of trousers|waistcoat 是马甲；waistband 是腰带|raincoat/raincoats=a groom doesn't match his suit with a raincoat, and you don't wear one under a jacket=raincoat 是雨衣;apron/aprons=an apron is for cooking, not part of a wedding suit=apron 是围裙|a matching waistcoat · a suit and waistcoat|*waist* + *coat*|*waist* 加 *coat*
      overalls|a painter in white;farmers in a field;a car engine|overalls are work clothes; overall means in total|overalls 是工装裤；overall 是总体的|pajamas=you don't paint, farm or clean an engine in clothes for bed=pajamas 是睡衣;tights=tights are thin and tight on the legs, not work clothes against paint and oil=tights 是连裤袜|in overalls · white overalls|always plural|总是复数
      pajamas|bedtime teeth;breakfast still in them;little stars|pajamas are for sleeping; a papaya is a fruit|pajamas 是睡衣；papaya 是木瓜|overalls=children don't put on work clothes before bed=overalls 是工装裤;uniforms=children wear uniforms to school, not to bed=uniform 是制服;armor=nobody comes to breakfast in metal armor=armor 是盔甲|in his pajamas · put on pajamas|British *pyjamas*|英式 *pyjamas*
      underwear|packing for a week;the top drawer;keeping skiers warm|underwear is worn under clothes; outerwear is worn on top|underwear 是内衣；outerwear 是外衣|overcoats=you don't pack an overcoat for every day of a week with your socks=overcoat 是大衣;furniture=furniture isn't kept in a drawer or packed with socks=furniture 是家具;silverware=knives and forks aren't clean in a clothes drawer or warm for skiers=silverware 是银餐具;jewelry=jewelry doesn't keep skiers warm=jewelry 是珠宝|clean underwear · thermal underwear|*under* + *wear*|*under* 加 *wear*
      jersey|fans in red;the number 10;warm wool|a jersey is a knitted or team top; a journey is a trip|jersey 是运动衫；journey 是旅程|aprons/apron=fans and players don't wear aprons, and a wool apron isn't pulled on for warmth=apron 是围裙;ties/tie=fans don't wear their team's color as a tie with a number on the back=tie 是领带|a team jersey · a wool jersey|*jersey* ends in *-ey*|*jersey* 以 *-ey* 结尾
      cuff|a coffee stain;rolling up to wash hands;silver buttons|a cuff is the end of a sleeve; a collar goes round the neck|cuff 是袖口；collar 是衣领|collar/collars=you roll up sleeves, not collars, to wash your hands=collar 是衣领;pocket/pockets=you don't roll up pockets=pocket 是口袋;hems=buttons near the wrist aren't on the hem at the bottom=hem 是下摆;soles=soles are under shoes, not on a shirt=sole 是鞋底|a shirt cuff · roll up your cuffs|*cuff* has double f|*cuff* 有两个 f
      hood|rain beginning;a fur edge;warm ears|a hood covers the head; a hook holds things|hood 是兜帽；hook 是钩子|sleeve=you pull up a hood, not a sleeve, to cover your head from rain=sleeve 是袖子;pocket=a pocket doesn't cover your head=pocket 是口袋;sole=a raincoat has no sole=sole 是鞋底;heel=a heel is part of a shoe, not of a coat=heel 是鞋跟;sleeveless=a jacket with no sleeves doesn't cover your ears=sleeveless 是无袖的;pocketed=pockets don't keep ears warm=pocketed 是有口袋的|pull up your hood · a hooded jacket|*hood* rhymes with *good*|*hood* 与 *good* 押韵
      badge|a name at a conference;scouts and first aid;a guard at a gate|a badge shows who you are; a budget is a money plan|badge 是徽章；budget 是预算|cuff=a sleeve end doesn't show your name or reward first aid=cuff 是袖口;hood=a hood covers your head and doesn't prove who a guard is=hood 是兜帽|a name badge · earn a badge|*badge* ends in *-dge*|*badge* 以 *-dge* 结尾
    `,
  },
});

const looks = vocabularyTopic({
  id: "c1-words-clothes-and-looks-2",
  title: t("Clothes and looks, 2", "衣着与外表（二）"),
  summary: t(
    "How people look and are cared for: mustache, bearded, bald and hairy; bony, tanned and tattoo; manicure, salon and hairdresser.",
    "人的样子与打理：小胡子、有胡须的、秃头的和多毛的；瘦骨嶙峋的、晒黑的和文身；修指甲、美容院和理发师。",
  ),
  intro: t(
    "A **mustache** is hair that grows above the lip, and a **bearded** man has a beard. A **bald** head has little or no hair, and a **hairy** arm is covered with hair. A **bony** hand is thin, so that you can see the bones, and **tanned** skin has turned brown in the sun. A **tattoo** is a picture drawn on the skin with ink that stays. A **manicure** is a treatment for the hands and nails, a **salon** is a shop where people have their hair or nails done, and a **hairdresser** cuts and styles hair.",
    "**mustache**（小胡子）是长在嘴唇上方的胡子，**bearded**（有胡须的）男人留着络腮胡。**bald**（秃头的）头上几乎没有头发，**hairy**（多毛的）手臂长满毛。**bony**（瘦骨嶙峋的）手很瘦，能看见骨头，**tanned**（晒黑的）皮肤被太阳晒成了棕色。**tattoo**（文身）是用墨水画在皮肤上、不会掉的图案。**manicure**（修指甲）是护理手和指甲，**salon**（美发店；美容院）是做头发或指甲的店，**hairdresser**（理发师）剪发和做发型。",
  ),
  prerequisites: ["c1-words-clothes-and-looks-1"],
  words: [
    word(
      "mustache mustaches moustache moustaches",
      "hair that grows on the upper lip",
      "小胡子；髭",
      "My uncle has a thick gray {mustache} above his lip.|eyebrow ponytail | He shaved off his {mustache} and looked much younger.|eyebrow ponytail | The actor wore a false {moustache} for the play.|ponytail fringe",
      "mascara mustard",
    ),
    word(
      "bearded",
      "having a beard",
      "有胡须的；蓄胡子的",
      "A tall, {bearded} man opened the door.|bald freckled | Santa Claus is usually shown as a jolly, {bearded} old man.|bald freckled | The {bearded} sailor told us stories of the sea.|bald freckled",
      "beard bearing",
    ),
    word(
      "bald balding",
      "having little or no hair on the head",
      "秃头的；秃顶的",
      "My dad started to go {bald} in his thirties.|blond curly | The baby was born completely {bald}.|blond curly | He is {balding} and wears a cap in the sun.|blushing graying",
      "bold ball",
    ),
    word(
      "hairy hairier hairiest",
      "covered with a lot of hair",
      "多毛的；毛茸茸的",
      "The spider had long, {hairy} legs.|bald bony | He has big {hairy} arms.|bald bony | A {hairy} caterpillar crawled up the leaf.|bald bony",
      "hairdo airy",
    ),
    word(
      "bony bonier boniest",
      "very thin, so that the bones can be seen; full of bones",
      "瘦骨嶙峋的；多刺的",
      "The old horse was thin and {bony}.|chubby plump | She held my hand in her {bony} fingers.|chubby plump | Be careful, this fish is very {bony}.|juicy sweet",
      "bonny phony",
    ),
    word(
      "tanned",
      "having skin that has turned brown from the sun",
      "晒黑的",
      "She came back from the beach {tanned} and happy.|pale frozen | His {tanned} arms showed he worked outside.|pale frozen | The lifeguards are all {tanned} by the end of summer.|pale frozen",
      "tangled tanner",
    ),
    word(
      "tattoo tattoos tattooed",
      "a picture or word put on the skin with a needle and ink that stays",
      "文身；刺青",
      "The sailor had a {tattoo} of an anchor on his arm.|freckle wrinkle | Some people regret their {tattoos} when they are older.|freckles wrinkles | His arms are {tattooed} with flowers and birds.|freckled wrinkled",
      "taboo tatter",
    ),
    word(
      "manicure manicures",
      "a treatment for the hands and nails that makes them look nice",
      "修指甲；美甲",
      "She had a {manicure} and her nails were painted pink.|haircut massage | {Manicures} take about half an hour at the salon.|Haircuts Shampoos | My sister gave me a {manicure} before the party.|haircut shampoo",
      "pedicure manuscript",
    ),
    word(
      "salon salons",
      "a shop where people have their hair cut or their nails or skin cared for",
      "美发店；美容院",
      "She had her hair cut at a {salon} in town.|bakery garage | The beauty {salon} offers manicures and facials.|bakery garage | There are three hair {salons} on this street.|bakeries garages",
      "saloon salmon",
    ),
    word(
      "hairdresser hairdressers",
      "a person whose job is to cut, wash and style people's hair",
      "理发师；美发师",
      "My {hairdresser} trimmed my fringe.|dentist plumber | She has trained as a {hairdresser} for two years.|dentist plumber | I booked a haircut with the {hairdresser} for Saturday.|dentist plumber",
      "hairdryer dressmaker",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *mustache* grows above the lip, *bearded* has a beard, *bald* has no hair, *hairy* has a lot of hair, and *bony* shows the bones.",
        "*mustache* 长在嘴唇上方，*bearded* 有胡须，*bald* 没有头发，*hairy* 毛很多，*bony* 能看到骨头。",
      ),
      meaning: t(
        "*Tanned* is browned by the sun, a *tattoo* is ink in the skin, a *manicure* cares for nails, a *salon* does hair and nails, and a *hairdresser* cuts hair.",
        "*tanned* 是被太阳晒黑的，*tattoo* 是皮肤上的墨水图案，*manicure* 护理指甲，*salon* 做头发和指甲，*hairdresser* 剪头发。",
      ),
      spell: t(
        "*Mustache* is American and *moustache* British; *bald* is not *bold*; *tattoo* has double t and double o.",
        "*mustache* 是美式，*moustache* 是英式；*bald* 不是 *bold*；*tattoo* 有两个 t 和两个 o。",
      ),
    },
    notes: `
      mustache|a thick gray one above the lip;shaved off to look younger;a false one in a play|a mustache grows above the lip; a beard grows on the chin|mustache 是小胡子；beard 是络腮胡|eyebrow=an eyebrow is above the eye, not the lip, and shaving one off doesn't make you look younger=eyebrow 是眉毛;ponytail=a ponytail is long hair tied at the back, not above the lip=ponytail 是马尾辫;fringe=a fringe is hair over the forehead, not a false piece above the lip=fringe 是刘海|a thick mustache · shave off a mustache|British *moustache*|英式 *moustache*
      bearded|a tall man at the door;Santa Claus;a sailor's stories|bearded has a beard; bearing is how you carry yourself|bearded 是有胡须的；bearing 是举止|bald=Santa is shown with a long white beard, so the word is about the beard, not the top of the head=bald 是秃头的;freckled=freckles are small brown spots, not Santa's white beard=freckled 是有雀斑的|a bearded man · a bearded sailor|*beard* + *-ed*|*beard* 加 *-ed*
      bald|a dad in his thirties;a newborn baby;a cap in the sun|bald has no hair; bold is brave|bald 是秃头的；bold 是大胆的|blond=hair doesn't go blond as men get older=blond 是金发的;curly=*born completely curly* doesn't fit a baby with no hair=curly 是卷发的;blushing=a cap in the sun protects a head losing its hair, not one turning red=blush 是脸红;graying=graying hair is still there, while a cap covers the bare skin=gray 是变灰白|go bald · a bald head|*bald* is not *bold*|*bald* 不是 *bold*
      hairy|a spider's legs;big arms;a caterpillar|hairy is covered with hair; airy is full of fresh air|hairy 是多毛的；airy 是通风的|bald=legs, arms and caterpillars aren't bald=bald 是秃的;bony=the point here is hair, not bones=bony 是瘦骨嶙峋的|hairy legs · a hairy caterpillar|*hair* + *-y*|*hair* 加 *-y*
      bony|a thin old horse;fingers in a hand;a fish to eat carefully|bony shows the bones; bonny means pretty in Scotland|bony 是瘦骨嶙峋的；bonny 是漂亮的|chubby=a thin old horse and bony fingers aren't round and fat=chubby 是胖乎乎的;plump=*thin and plump* is a contradiction=plump 是丰满的;juicy=you don't need care with a fish because it is juicy=juicy 是多汁的;sweet=sweetness isn't a reason to be careful when eating fish=sweet 是甜的|thin and bony · a bony fish|*bone* drops its e|*bone* 去掉 e
      tanned|back from the beach;arms of an outdoor worker;lifeguards in summer|tanned is browned by sun; tangled is twisted together|tanned 是晒黑的；tangled 是缠结的|pale=days on a beach and work outside make skin darker, not pale=pale 是苍白的;frozen=summer and the beach don't freeze you=frozen 是冻僵的|tanned skin · get tanned|*tan* doubles the n|*tan* 双写 n
      tattoo|an anchor on a sailor's arm;regret when older;flowers and birds|a tattoo is ink in the skin; a taboo is something not allowed|tattoo 是文身；taboo 是禁忌|freckle/freckles/freckled=freckles are natural spots, not pictures of anchors or birds=freckle 是雀斑;wrinkle/wrinkles/wrinkled=a wrinkle is a line in old skin, not a picture=wrinkle 是皱纹|a tattoo of · tattooed arms|*tattoo* has double t and double o|*tattoo* 有两个 t 和两个 o
      manicure|pink nails;half an hour at a salon;before a party|a manicure is for the hands; a pedicure is for the feet|manicure 是修手指甲；pedicure 是修脚|haircut/Haircuts=a haircut doesn't paint nails=haircut 是理发;massage=a massage doesn't paint your nails=massage 是按摩;Shampoos/shampoo=washing hair doesn't paint nails=shampoo 是洗发|have a manicure · a manicure and pedicure|*mani-* means hand|*mani-* 表示“手”
      salon|a haircut in town;manicures and facials;three on a street|a salon does hair and beauty; a saloon is an old bar or a car|salon 是美发店；saloon 是酒吧或轿车|bakery/bakeries=a bakery sells bread, not haircuts=bakery 是面包店;garage/garages=a garage fixes cars, not hair=garage 是修车厂|a hair salon · a beauty salon|*salon* has one o|*salon* 只有一个 o
      hairdresser|a trimmed fringe;two years of training;a Saturday haircut|a hairdresser cuts hair; a dressmaker makes clothes|hairdresser 是理发师；dressmaker 是裁缝|dentist=a dentist looks after teeth, not a fringe=dentist 是牙医;plumber=a plumber fixes pipes, not hair=plumber 是水管工|my hairdresser · a trained hairdresser|*hair* + *dresser*|*hair* 加 *dresser*
    `,
  },
});

/** topics are the word topics of clothes and looks. */
export const topics: readonly TopicDef[] = [clothes, looks].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [clothes, looks].map((v) => v.batch);
