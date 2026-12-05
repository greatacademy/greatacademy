// C2 words of looks and style: glitter, patterns, shapes and flair, and the words of charm, size, age and disorder
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const glitterAndPattern = vocabularyTopic({
  id: "c2-words-looks-and-style-1",
  title: t("Looks and style, 1", "外观与风格（一）"),
  summary: t(
    "Glitter, pattern and flair: glitzy, a bauble, a cloak, a stripe, mottled, angular, a plume, funky, lackluster and zany.",
    "闪耀、图案与风采：浮华的、小饰品、斗篷、条纹、斑驳的、有棱角的、羽毛、时髦的、暗淡无光的和滑稽古怪的。",
  ),
  intro: t(
    "Something **glitzy** is showy and glittering, and a **bauble** is a cheap, shiny ornament, like one on a Christmas tree. A **cloak** is a loose coat with no sleeves, fastened at the neck. A **stripe** is a long band of color, and a **mottled** surface is covered with patches of different colors. An **angular** face or shape has sharp corners. A **plume** is a large feather, or a long cloud of smoke. **Funky** is fashionable in an unusual way, or music with a strong beat. **Lackluster** means dull and without energy, and **zany** means wildly silly and funny.",
    "**glitzy**（浮华的）东西华丽闪亮；**bauble**（小饰品）是廉价的亮闪闪的装饰品，比如圣诞树上的挂球。**cloak**（斗篷）是在颈部系住的无袖宽松外衣。**stripe**（条纹）是长条状的色带；**mottled**（斑驳的）表面布满不同颜色的斑块。**angular**（有棱角的）脸或形状有尖锐的棱角。**plume**（羽毛、烟柱）是大羽毛，或一长缕烟。**funky**（时髦另类的）是以不寻常的方式时髦，或指节奏强烈的音乐。**lackluster**（暗淡无光的）是乏味、没有活力；**zany**（滑稽古怪的）是疯狂地傻气好笑。",
  ),
  prerequisites: ["c1-words-taste-and-style-2"],
  words: [
    word(
      "glitzy glitz",
      "showy and attractive in a bright, glittering way",
      "浮华的；闪耀耀眼的",
      "The film stars arrived at the {glitzy} party in long gowns.|mottled angular | Las Vegas is famous for its {glitzy} hotels and lights.|mottled lackluster | She prefers quiet cafés to {glitzy} restaurants.|mottled angular",
      "mottled lackluster",
    ),
    word(
      "bauble baubles",
      "a small, cheap ornament or piece of jewelry",
      "小饰品；廉价首饰",
      "We hung red and gold {baubles} on the Christmas tree.|cloaks plumes | The ring was only a {bauble}, but she loved it.|cloak stripe | The market sells shiny {baubles} for tourists.|cloaks stripes",
      "cloak stripe",
    ),
    word(
      "cloak cloaks cloaked",
      "a loose coat without sleeves that hangs from the shoulders; to cover or hide",
      "斗篷；披风；掩盖",
      "The wizard wrapped his long {cloak} around him.|bauble stripe | The hills were {cloaked} in mist.|striped mottled | She wore a red {cloak} with a hood.|bauble plume",
      "bauble stripe",
    ),
    word(
      "stripe stripes striped",
      "a long, narrow band of color",
      "条纹；条带",
      "A tiger has black {stripes} on orange fur.|plumes baubles | He wore a blue shirt with thin white {stripes}.|plumes baubles | The flag has a red {stripe} down the middle.|plume bauble",
      "plume bauble",
    ),
    word(
      "mottled",
      "marked with patches of different colors or shades",
      "斑驳的；杂色的",
      "The old man's hands were {mottled} with brown spots.|glitzy zany | A frog with {mottled} green skin hid among the leaves.|glitzy zany | Sunlight through the trees left a {mottled} pattern on the path.|glitzy zany",
      "glitzy zany",
    ),
    word(
      "angular angularity",
      "having sharp corners; of a person, thin with bones that show",
      "有棱角的；瘦削的",
      "The building has {angular} walls and no curves at all.|funky lackluster | Her {angular} face had high cheekbones and a pointed chin.|funky zany | The artist drew the mountains as {angular} shapes.|glitzy lackluster",
      "funky zany",
    ),
    word(
      "plume plumes",
      "a large feather, often worn as decoration; a long rising cloud of smoke or dust",
      "羽毛；（烟、尘的）一缕",
      "The knight's helmet had a white {plume} on top.|stripe cloak | A {plume} of smoke rose from the chimney.|stripe bauble | The peacock spread its bright {plumes}.|cloaks baubles",
      "stripe cloak",
    ),
    word(
      "funky funkier funkiest funk",
      "fashionable in an unusual, fun way; of music, with a strong beat you can dance to",
      "时髦另类的；（音乐）节奏强烈的",
      "She bought a pair of {funky} yellow sunglasses.|lackluster mottled | The café has {funky} lamps made from old bottles.|lackluster mottled | The band played a {funky} tune with a heavy bass.|mottled angular",
      "lackluster angular",
    ),
    word(
      "lackluster lacklustre",
      "dull and without energy or brightness",
      "暗淡无光的；缺乏活力的",
      "After a {lackluster} first half, the team woke up and scored three goals.|zany funky | The singer gave a {lackluster} performance and forgot her words.|zany funky | His hair looked {lackluster} until he started eating better.|zany glitzy",
      "zany funky",
    ),
    word(
      "zany zanier zaniest",
      "wildly silly and funny in an unusual way",
      "滑稽古怪的；荒唐可笑的",
      "The cartoon is full of {zany} characters, like a talking teapot.|lackluster angular | My uncle has a {zany} sense of humor and wears clown shoes to parties.|lackluster angular | The film's {zany} plot had pirates on the moon.|lackluster mottled",
      "lackluster angular",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You hang *baubles* on a tree; a wizard wraps his *cloak* around him; a tiger has *stripes*; a *plume* of smoke rises; skin is *mottled* with spots.",
        "在树上挂 *baubles*；巫师裹紧 *cloak*；老虎有 *stripes*；一 *plume* 烟升起；皮肤上 *mottled* 着斑点。",
      ),
      meaning: t(
        "*Glitzy* is showy and glittering; *angular* has sharp corners; *funky* is fashionable and unusual; *lackluster* is dull; *zany* is wildly silly.",
        "*glitzy* 是浮华闪耀的；*angular* 是有棱角的；*funky* 是时髦另类的；*lackluster* 是暗淡乏味的；*zany* 是滑稽古怪的。",
      ),
      spell: t(
        "*Lackluster* is *lacklustre* in British spelling; *mottled* has double t; *bauble* ends *-ble*.",
        "*lackluster* 英式拼作 *lacklustre*；*mottled* 两个 t；*bauble* 以 *-ble* 结尾。",
      ),
    },
    notes: `
      glitzy|film stars in gowns;Las Vegas hotels;quiet cafés instead|glitzy is showy and glittering; elegant is graceful and tasteful|glitzy 是浮华的；elegant 是优雅的|mottled=mottled means patchy in color, not showy=mottled 是斑驳的;lackluster=lackluster means dull, the opposite of glittering=lackluster 是暗淡的;angular=angular means with sharp corners, not glittering=angular 是有棱角的|a glitzy party · glitz and glamour|*glitz* + *-y*|*glitz* 加 *-y*
      bauble|a Christmas tree;a ring she loved;tourists at a market|a bauble is cheap and shiny; a jewel is precious|bauble 是小饰品；jewel 是珠宝|cloaks/cloak=a cloak is a coat, not an ornament=cloak 是斗篷;plumes=a plume is a feather, not hung on a tree=plume 是羽毛;stripe/stripes=a stripe is a band of color, not an ornament=stripe 是条纹|Christmas baubles · a cheap bauble|ends *-ble*|以 *-ble* 结尾
      cloak|a wizard;hills in mist;a red hood|a cloak has no sleeves; a coat has sleeves|cloak 是斗篷；coat 是外套|bauble=a bauble is a small ornament, it cannot be wrapped around you=bauble 是小饰品;stripe=a stripe is a band of color, not a coat=stripe 是条纹;striped=striped means with bands of color, not hidden=striped 是有条纹的;mottled=mottled means patchy, not hidden in mist=mottled 是斑驳的;plume=a plume is a feather, not a coat with a hood=plume 是羽毛|wrap a cloak · cloaked in mist|*cloak* has *oa*|中间是 *oa*
      stripe|a tiger;a blue shirt;a flag|a stripe is a long band; a spot is a small round mark|stripe 是条纹；spot 是斑点|plumes/plume=a plume is a feather or smoke, not a band of color=plume 是羽毛;baubles/bauble=a bauble is an ornament, not a band of color=bauble 是小饰品|black stripes · a striped shirt|*stripe*, *striped*|*stripe*、*striped*
      mottled|brown spots on hands;a frog among leaves;sunlight through trees|mottled has patches of colors; spotted has small round marks|mottled 是斑驳的；spotted 是有斑点的|glitzy=glitzy means showy, not patchy=glitzy 是浮华的;zany=zany means wildly silly, not patchy=zany 是滑稽古怪的|mottled skin · a mottled pattern|double t: *mot-tled*|两个 t
      angular|a building with no curves;high cheekbones;mountains drawn sharp|angular has sharp corners; round has curves|angular 是有棱角的；round 是圆的|funky=funky means fashionable and unusual, not sharp-cornered=funky 是时髦另类的;lackluster=lackluster means dull, not sharp-cornered=lackluster 是暗淡的;zany=zany means wildly silly, not sharp-cornered=zany 是滑稽古怪的;glitzy=glitzy means showy, not sharp=glitzy 是浮华的|an angular face · angular shapes|*angle* + *-ular*|与 *angle* 同源
      plume|a knight's helmet;smoke from a chimney;a peacock|a plume is a large feather or a column of smoke; a feather can be any size|plume 是大羽毛、烟柱；feather 是羽毛|stripe=a stripe is a band of color, not a feather or smoke=stripe 是条纹;cloak/cloaks=a cloak is a coat, not on top of a helmet=cloak 是斗篷;bauble/baubles=a bauble is an ornament, not smoke or a peacock's feather=bauble 是小饰品|a plume of smoke · a white plume|ends *-ume*|以 *-ume* 结尾
      funky|yellow sunglasses;lamps from bottles;a heavy bass|funky is fun and unusual; trendy is simply in fashion|funky 是时髦另类的；trendy 是时尚的|lackluster=lackluster means dull, the opposite of fun=lackluster 是暗淡的;angular=angular means with sharp corners, not fun or rhythmic=angular 是有棱角的;mottled=mottled means patchy, not fun=mottled 是斑驳的|a funky style · funky music|*funk* + *-y*|*funk* 加 *-y*
      lackluster|a first half before three goals;a singer forgetting her words;hair before eating better|lackluster lacks shine and energy; boring lacks interest|lackluster 是暗淡乏味的；boring 是无聊的|zany=zany means wildly silly, not dull=zany 是滑稽古怪的;funky=funky means fun and lively, not dull=funky 是时髦另类的;glitzy=glitzy means glittering, the opposite of dull=glitzy 是浮华的|a lackluster performance · lackluster hair|*lack* + *luster*|*lack* 加 *luster*
      zany|a talking teapot;clown shoes at parties;pirates on the moon|zany is wildly silly; witty is clever and funny|zany 是滑稽古怪的；witty 是机智的|lackluster=lackluster means dull, not wildly silly=lackluster 是暗淡的;angular=angular means with sharp corners, not silly=angular 是有棱角的;mottled=mottled means patchy, not silly=mottled 是斑驳的|a zany comedy · zany characters|ends *-ny*|以 *-ny* 结尾
    `,
  },
});

const charmAndDisorder = vocabularyTopic({
  id: "c2-words-looks-and-style-2",
  title: t("Looks and style, 2", "外观与风格（二）"),
  summary: t(
    "Charm, size, age and disorder: beguiling, tantalize, capacious, rickety, outmoded, antiquated, ponderous, amorphous, a shambles and upside down.",
    "魅力、大小、年代与混乱：迷人的、逗引、宽敞的、摇摇欲坠的、过时的、陈旧的、笨重的、无定形的、一团糟和颠倒的。",
  ),
  intro: t(
    "Something **beguiling** charms you, sometimes in a way that misleads, and to **tantalize** is to tempt someone with something they cannot have. A **capacious** bag holds a great deal. A **rickety** chair is weak and likely to break. **Outmoded** ideas are no longer in fashion, and **antiquated** machines are very old and out of date. **Ponderous** movements are slow and heavy, and **ponderous** writing is dull. Something **amorphous** has no clear shape. A **shambles** is a complete mess, and something **upside down** has its top at the bottom.",
    "**beguiling**（迷人的）东西吸引你，有时带着误导；**tantalize**（逗引）是用得不到的东西去诱惑人。**capacious**（宽敞的）包能装很多东西。**rickety**（摇摇欲坠的）椅子不牢固、随时会坏。**outmoded**（过时的）观念不再流行；**antiquated**（陈旧的）机器非常老旧、早已过时。**ponderous**（笨重的、冗长乏味的）动作缓慢沉重，文章则沉闷。**amorphous**（无定形的）东西没有清晰的形状。**shambles**（一团糟）是彻底的混乱；**upside down**（颠倒的）东西顶部朝下。",
  ),
  prerequisites: ["c2-words-looks-and-style-1", "c1-words-how-things-look-1"],
  words: [
    word(
      "beguiling beguile beguiles beguiled",
      "charming and attractive, sometimes in a way that tricks you",
      "迷人的；诱人的",
      "The cat gave me a {beguiling} look, hoping for fish.|rickety capacious | The village has a {beguiling} charm, with flowers on every wall.|rickety ponderous | Her {beguiling} smile hid a clever plan.|rickety ponderous",
      "rickety ponderous",
    ),
    word(
      "tantalize tantalizes tantalized tantalizing tantalise",
      "to tempt someone with something they want but cannot have, at least not yet",
      "逗引；吊胃口",
      "The {tantalizing} smell of baking bread kept the hungry children by the oven.|rickety capacious | The trailer was {tantalizing}, showing just a few scenes of the film.|capacious rickety | A {tantalizing} glimpse of the sea appeared between the hills.|ponderous rickety",
      "ponderous rickety",
    ),
    word(
      "capacious",
      "having a lot of space inside",
      "宽敞的；容量大的",
      "She carried everything in a {capacious} leather bag.|rickety ponderous | The old house had {capacious} rooms with high ceilings.|rickety beguiling | His coat had {capacious} pockets full of sweets.|rickety beguiling",
      "rickety ponderous",
    ),
    word(
      "rickety",
      "weak and likely to break, especially because it is old",
      "摇摇欲坠的；不牢固的",
      "We crossed the river on a {rickety} wooden bridge.|capacious beguiling | Don't stand on that {rickety} chair; it might break.|capacious beguiling | A {rickety} old bus took us up the mountain.|capacious beguiling",
      "capacious beguiling",
    ),
    word(
      "outmoded",
      "no longer in fashion or no longer useful",
      "过时的；不再流行的",
      "Some people still hold {outmoded} views about girls and science.|capacious beguiling | The factory replaced its {outmoded} machines with robots.|capacious beguiling | That style of hat looks {outmoded} now.|capacious beguiling",
      "capacious beguiling",
      "antiquated",
    ),
    word(
      "antiquated",
      "very old-fashioned and no longer suitable for modern use",
      "陈旧的；过时的",
      "The library still uses an {antiquated} card system to find books.|amorphous upside~down | The hospital's {antiquated} equipment needs replacing.|amorphous upside~down | His ideas about manners seem rather {antiquated} today.|amorphous beguiling",
      "amorphous beguiling",
      "outmoded",
    ),
    word(
      "ponderous ponderously",
      "slow and heavy; of writing or speech, dull and too serious",
      "笨重的；沉闷冗长的",
      "The elephant moved with {ponderous} steps.|capacious beguiling | The speech was {ponderous} and full of long words.|capacious beguiling | The old ship turned {ponderously} toward the harbor.|capaciously beguilingly",
      "capacious beguiling",
    ),
    word(
      "amorphous",
      "having no clear shape or structure",
      "无定形的；无组织的",
      "A cloud is an {amorphous} mass of water drops.|outmoded antiquated | The plan was {amorphous}, with no clear steps.|rickety capacious | The jelly slid out of the bowl as an {amorphous} blob.|outmoded antiquated",
      "rickety capacious",
    ),
    word(
      "shambles",
      "a state of complete mess and disorder",
      "一团糟；混乱",
      "After the party, the kitchen was a {shambles}.|capacious rickety | The meeting was a {shambles}: no one knew what to do.|capacious rickety | The storm left the garden in a {shambles}.|capacious rickety",
      "capacious rickety",
    ),
    word(
      "upside~down",
      "with the top at the bottom and the bottom at the top",
      "颠倒的；倒置的",
      "The picture was hanging {upside down}.|capacious rickety | The bat slept {upside down}, holding the branch with its feet.|capacious ponderous | Burglars had turned the house {upside down}.|capacious rickety",
      "capacious rickety",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A smell *tantalizes* the hungry; a bridge is *rickety*; a bag is *capacious*; an elephant moves with *ponderous* steps; a kitchen is *a shambles*; a bat sleeps *upside down*.",
        "气味 *tantalize* 饥饿的人；桥 *rickety*；包 *capacious*；大象步伐 *ponderous*；厨房 *a shambles*；蝙蝠 *upside down* 睡觉。",
      ),
      meaning: t(
        "*Beguiling* charms, sometimes falsely; *outmoded* and *antiquated* are both out of date, and *antiquated* is very old; *amorphous* has no clear shape.",
        "*beguiling* 是迷人的，有时带欺骗；*outmoded* 和 *antiquated* 都是过时的，*antiquated* 更老旧；*amorphous* 是无定形的。",
      ),
      spell: t(
        "*Tantalize* is *tantalise* in British spelling; *shambles* always ends in s, but takes *a*: *a shambles*; *upside down* is two words.",
        "*tantalize* 英式拼作 *tantalise*；*shambles* 总以 s 结尾，但前面用 *a*；*upside down* 是两个词。",
      ),
    },
    notes: `
      beguiling|a cat hoping for fish;flowers on every wall;a smile and a plan|beguiling charms and may trick; charming simply pleases|beguiling 是迷人的、带诱骗的；charming 是迷人的|rickety=rickety means weak and shaky, not charming=rickety 是摇摇欲坠的;capacious=capacious means roomy, not charming=capacious 是宽敞的;ponderous=ponderous means slow and heavy, not charming=ponderous 是笨重的|a beguiling smile · beguiling charm|*be-* + *guile*|*be-* 加 *guile*
      tantalize|baking bread;a film trailer;a glimpse of the sea|to tantalize is to tempt with what you cannot have; to tease is to joke or annoy|tantalize 是逗引；tease 是取笑|capacious=capacious means roomy, not tempting=capacious 是宽敞的;ponderous=ponderous means slow and heavy, not tempting=ponderous 是笨重的;rickety=rickety means shaky, not tempting=rickety 是摇摇欲坠的|a tantalizing glimpse · tantalize with|from *Tantalus*, who could never reach his food|源自永远够不着食物的 *Tantalus*
      capacious|a leather bag;rooms with high ceilings;pockets full of sweets|capacious holds a lot; spacious is roomy, of places|capacious 是容量大的；spacious 是宽敞的|rickety=rickety means shaky, not roomy=rickety 是摇摇欲坠的;ponderous=ponderous means slow and heavy, not roomy=ponderous 是笨重的;beguiling=beguiling means charming, not roomy=beguiling 是迷人的|a capacious bag · capacious pockets|*capac-* as in *capacity*|与 *capacity* 同源
      rickety|a wooden bridge;a chair that might break;an old bus|rickety is weak and shaky; old is simply not new|rickety 是摇摇欲坠的；old 是旧的|capacious=capacious means roomy, not shaky=capacious 是宽敞的;beguiling=beguiling means charming, not shaky=beguiling 是迷人的|a rickety bridge · rickety stairs|*rick-* + *-ety*|以 *-ety* 结尾
      outmoded|views about girls and science;machines replaced by robots;a style of hat|outmoded is out of fashion; antiquated is very old and out of use|outmoded 是过时的；antiquated 是陈旧的|capacious=capacious means roomy, not out of date=capacious 是宽敞的;beguiling=beguiling means charming, not out of date=beguiling 是迷人的|outmoded ideas · outmoded technology|*out* + *moded*, as in *mode*|*out* 加 *moded*
      antiquated|a library's card system;hospital equipment;manners|antiquated is very old and unsuitable; antique is old and valuable|antiquated 是陈旧的；antique 是古董的|amorphous=amorphous means shapeless, not old=amorphous 是无定形的;upside down=upside down means turned over, not old=upside down 是颠倒的;beguiling=beguiling means charming, not old=beguiling 是迷人的|antiquated equipment · antiquated laws|*antiqu-* as in *antique*|与 *antique* 同源
      ponderous|an elephant;a speech full of long words;an old ship turning|ponderous is slow and heavy; clumsy is awkward|ponderous 是笨重的、沉闷的；clumsy 是笨拙的|capacious/capaciously=capacious means roomy, not slow and heavy=capacious 是宽敞的;beguiling/beguilingly=beguiling means charming, not slow=beguiling 是迷人的|ponderous steps · a ponderous style|*ponder-* + *-ous*|以 *-ous* 结尾
      amorphous|a cloud;a plan with no clear steps;a blob of jelly|amorphous has no shape; vague is not clear in meaning|amorphous 是无定形的；vague 是模糊的|outmoded=outmoded means out of date, not shapeless=outmoded 是过时的;antiquated=antiquated means very old, not shapeless=antiquated 是陈旧的;rickety=rickety means shaky, not shapeless=rickety 是摇摇欲坠的;capacious=capacious means roomy, not shapeless=capacious 是宽敞的|an amorphous mass · amorphous ideas|*a-* means without, *morph* means shape|*a-* 表示无，*morph* 表示形
      shambles|a kitchen after a party;a meeting where no one knew;a garden after a storm|a shambles is a complete mess; a mess can be small|shambles 是一团糟；mess 是凌乱|capacious=capacious means roomy, not a mess=capacious 是宽敞的;rickety=rickety means shaky, not a mess=rickety 是摇摇欲坠的|a complete shambles · in a shambles|ends in s, but takes *a*|以 s 结尾，但用 *a*
      upside down|a picture;a sleeping bat;a house searched by burglars|upside down has the top at the bottom; inside out has the inside outside|upside down 是颠倒的；inside out 是里朝外的|capacious=capacious means roomy, not turned over=capacious 是宽敞的;rickety=rickety means shaky, not turned over=rickety 是摇摇欲坠的;ponderous=ponderous means slow and heavy, not turned over=ponderous 是笨重的|turn upside down · hang upside down|two words|两个词
    `,
  },
});

/** topics are the word topics of looks and style. */
export const topics: readonly TopicDef[] = [glitterAndPattern, charmAndDisorder].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [glitterAndPattern, charmAndDisorder].map((v) => v.batch);
