// C1 words of materials and states: precious and woven materials and how things feel, and the words
// of matter changing state (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const materials = vocabularyTopic({
  id: "c1-words-materials-and-states-1",
  title: t("Materials and states, 1", "材料与状态（一）"),
  summary: t(
    "Materials and how they feel: a gem, a pearl, nylon, velvet and satin; fluid, powdery, granular, flimsy and potent.",
    "材料及其质感：宝石、珍珠、尼龙、天鹅绒和缎子；流动的、粉状的、颗粒状的、不结实的和强效的。",
  ),
  intro: t(
    "A **gem** is a precious stone, and a **pearl** grows inside an oyster. **Nylon** is a strong material made in factories, while **velvet** is soft and thick and **satin** is smooth and shiny. A **fluid** moves freely, like water. Flour is **powdery**, sugar is **granular**, made of tiny grains, and a **flimsy** box breaks easily. A **potent** medicine has a strong effect.",
    "**gem**（宝石）是珍贵的石头，**pearl**（珍珠）长在牡蛎里。**nylon**（尼龙）是工厂制造的结实材料，**velvet**（天鹅绒）柔软厚实，**satin**（缎子）光滑闪亮。**fluid**（流体）像水一样自由流动。面粉是 **powdery**（粉状的），糖是 **granular**（颗粒状的），由细小的颗粒组成，**flimsy**（不结实的）盒子很容易坏。**potent**（强效的）药效果很强。",
  ),
  prerequisites: ["c1-words-engineering-2"],
  words: [
    word(
      "gem gems",
      "a precious stone, such as a diamond; something or someone especially good",
      "宝石；珍品",
      "The crown is set with rubies and other {gems}.|nylons satins | This little café is a real {gem}.|nylon satin | Each {gem} was cut to catch the light.|nylon satin",
      "jewel pearl",
    ),
    word(
      "pearl pearls",
      "a smooth, round, white jewel that grows inside an oyster",
      "珍珠",
      "She wore a string of {pearls} around her neck.|nylons satins | A {pearl} grows slowly around a grain of sand inside an oyster.|nylon velvet | Divers searched the sea bed for {pearls}.|nylons velvets",
      "gem shell",
    ),
    word(
      "nylon nylons",
      "a strong, light material made in factories, used for clothes and ropes",
      "尼龙",
      "The tent is made of light, waterproof {nylon}.|velvet pearl | {Nylon} ropes are strong but light.|Velvet Pearl | My swimming bag is {nylon}, so it dries quickly.|velvet pearl",
      "cotton plastic",
    ),
    word(
      "velvet",
      "a soft, thick cloth with short raised threads",
      "天鹅绒；丝绒",
      "The theater seats are covered in red {velvet}.|nylon gem | The cat's fur felt as soft as {velvet}.|nylon gem | She wore a dark blue {velvet} dress to the concert.|nylon pearl",
      "satin silk",
    ),
    word(
      "satin",
      "a smooth, shiny cloth",
      "缎子；缎",
      "The ribbon was made of shiny {satin}.|nylon gem | Her shoes were pink {satin}.|nylon gem | The pillow had a smooth {satin} cover.|gem pearl",
      "velvet silk",
    ),
    word(
      "fluid fluids",
      "a liquid or gas that flows; moving smoothly and easily",
      "流体；液体；流畅的",
      "Drink plenty of {fluids} when you have a fever.|powders gems | Water is a {fluid}: it takes the shape of its container.|powder gem | Her dancing was {fluid} and graceful.|flimsy granular",
      "liquid flexible",
    ),
    word(
      "powdery",
      "like powder: fine, dry and soft",
      "粉状的；粉末般的",
      "The skiers loved the fresh {powdery} snow.|flimsy potent | The old wall left a {powdery} dust on my hands.|flimsy potent | The butterfly's wings are covered in {powdery} scales.|flimsy potent",
      "powder dusty",
    ),
    word(
      "granular",
      "made of small grains",
      "颗粒状的",
      "{Granular} sugar is made of tiny crystals.|Flimsy Potent | The beach has coarse, {granular} sand.|flimsy potent | Mix the {granular} plant food into the soil.|flimsy fluid",
      "grainy grand",
    ),
    word(
      "flimsy flimsier flimsiest",
      "thin and easily broken or torn; weak and hard to believe",
      "不结实的；站不住脚的",
      "The {flimsy} tent blew away in the storm.|potent granular | His excuse for being late was rather {flimsy}.|potent granular | Don't stand on that {flimsy} chair.|potent granular",
      "fragile thin",
    ),
    word(
      "potent",
      "having a strong effect; powerful",
      "强效的；有力的",
      "This medicine is very {potent}, so take only one pill.|flimsy powdery | Fear is a {potent} force that can stop people acting.|flimsy powdery | A smile can be a {potent} weapon against anger.|flimsy granular",
      "powerful potential",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *gem* is a precious stone and a *pearl* grows in an oyster; *nylon* is strong and light, *velvet* soft and thick, *satin* smooth and shiny.",
        "*gem* 是宝石，*pearl* 长在牡蛎里；*nylon* 结实轻便，*velvet* 柔软厚实，*satin* 光滑闪亮。",
      ),
      meaning: t(
        "A *fluid* flows; *powdery* is like powder; *granular* is made of grains; *flimsy* breaks easily; *potent* has a strong effect.",
        "*fluid* 会流动；*powdery* 像粉末；*granular* 由颗粒组成；*flimsy* 容易坏；*potent* 效力强。",
      ),
      spell: t(
        "*Velvet* has two v's; *flimsy* gives *flimsier*; *potent* is not *potential*.",
        "*velvet* 有两个 v；*flimsy* 比较级是 *flimsier*；*potent* 不是 *potential*。",
      ),
    },
    notes: `
      gem|rubies in a crown;a little café;cut to catch light|a gem is a precious stone; a jewel is a gem or a piece of jewelry|gem 是宝石；jewel 是珠宝|nylons/nylon=a crown isn't set with factory cloth, and *a real nylon* isn't praise=nylon 是尼龙;satins/satin=a crown isn't set with shiny cloth, and cloth isn't cut to catch the light=satin 是缎子|a precious gem · a hidden gem|*a gem* also means a wonderful thing|*a gem* 也指珍品
      pearl|a necklace;an oyster;divers on the sea bed|a pearl grows in an oyster; a shell is an animal's hard cover|pearl 是珍珠；shell 是贝壳|nylons=a necklace of factory cloth isn't what she wore, and divers don't search the sea for nylon=nylon 是尼龙;satins=*a string of satins* isn't a necklace=satin 是缎子;nylon=nylon doesn't grow inside an oyster=nylon 是尼龙;velvet/velvets=velvet is woven cloth, it doesn't grow in oysters or lie on the sea bed=velvet 是天鹅绒|a string of pearls · pearl white|*mother-of-pearl* lines the shell|*mother-of-pearl* 是珍珠母
      nylon|a waterproof tent;strong light ropes;a quick-drying bag|nylon is made in factories; cotton grows on plants|nylon 是尼龙；cotton 是棉|velvet/Velvet=velvet is thick and soft, not waterproof or used for strong ropes=velvet 是天鹅绒;pearl/Pearl=a tent and ropes can't be made of pearl=pearl 是珍珠|nylon rope · made of nylon|*nylon* is NY · lon|*nylon* 读 NY · lon
      velvet|theater seats;a cat's fur;a dress for a concert|velvet is thick and soft; satin is smooth and shiny|velvet 是天鹅绒；satin 是缎子|nylon=theater seats aren't covered in tent material, and fur isn't as soft as nylon=nylon 是尼龙;gem=seats aren't covered in precious stones, and *as soft as gem* isn't English=gem 是宝石;pearl=*a pearl dress* is a dress decorated with pearls, not soft cloth=pearl 是珍珠|red velvet · as soft as velvet|*velvet* has two v's|*velvet* 有两个 v
      satin|a shiny ribbon;pink shoes;a smooth pillow cover|satin is smooth and shiny; silk is the natural thread it is often made of|satin 是缎子；silk 是丝绸|nylon=a ribbon of tent material isn't described as shiny here=nylon 是尼龙;gem=*a ribbon of gem* or *gem shoes* isn't English=gem 是宝石;pearl=a pillow cover isn't made of pearl=pearl 是珍珠|a satin ribbon · smooth satin|*satin* is SAT · in|*satin* 读 SAT · in
      fluid|a fever;taking a container's shape;graceful dancing|a fluid flows, liquid or gas; liquid is only wet things|fluid 是流体；liquid 是液体|powders=you don't drink powders when you have a fever=powder 是粉末;gems=you don't drink gems=gem 是宝石;powder=powder doesn't take the shape of its container like water=powder 是粉末;gem=a gem keeps its own shape=gem 是宝石;flimsy=graceful dancing isn't weak and easily broken=flimsy 是不结实的;granular=*granular dancing* isn't English=granular 是颗粒状的|drink fluids · fluid movement|*fluid* is FLOO · id|*fluid* 读 FLOO · id
      powdery|fresh snow;dust from a wall;butterfly wings|powdery is fine and dry; dusty is covered with dust|powdery 是粉状的；dusty 是满是灰尘的|flimsy=snow isn't easily broken like a tent=flimsy 是不结实的;potent=*potent snow* isn't English=potent 是强效的|powdery snow · a powdery dust|*powder* + *-y*|*powder* 加 *-y*
      granular|sugar crystals;coarse sand;plant food|granular is made of grains; grand means big and fine|granular 是颗粒状的；grand 是宏伟的|Flimsy/flimsy=sugar and sand aren't thin and easily torn=flimsy 是不结实的;Potent/potent=sugar isn't potent, and *potent sand* isn't English=potent 是强效的;fluid=*fluid plant food* is a liquid, not grains to mix into soil=fluid 是液体|granular sugar · granular texture|*grain* gives *granular*|*grain* 派生 *granular*
      flimsy|a tent in a storm;an excuse for being late;a chair|flimsy is thin and weak; fragile is easily broken|flimsy 是不结实的；fragile 是易碎的|potent=a tent that blew away wasn't strong and powerful, and an excuse isn't potent=potent 是强效的;granular=a tent and an excuse aren't made of grains, and a chair isn't granular=granular 是颗粒状的|a flimsy excuse · flimsy material|*flimsy* gives *flimsier*|*flimsy* 比较级 *flimsier*
      potent|a strong medicine;fear;a smile against anger|potent means having a strong effect; potential means possible in the future|potent 是强效的；potential 是潜在的|flimsy=a medicine you limit to one pill isn't weak=flimsy 是不结实的;powdery=fear isn't powdery=powdery 是粉状的;granular=a smile isn't made of grains=granular 是颗粒状的|a potent drug · a potent force|*potent* is POH · tent|*potent* 读 POH · tent
    `,
  },
});

const states = vocabularyTopic({
  id: "c1-words-materials-and-states-2",
  title: t("Materials and states, 2", "材料与状态（二）"),
  summary: t(
    "Matter changing state: solidify, liquefy, vaporize, condensation and crystallize; compress, inflate, deflate, permeate and penetrate.",
    "物质的状态变化：凝固、液化、汽化、冷凝和结晶；压缩、充气、放气、渗透和穿透。",
  ),
  intro: t(
    "Matter changes state. Hot wax **solidifies** as it cools, and butter **liquefies** in a hot pan. Heat can **vaporize** water into steam, and **condensation** forms when steam touches a cold window. Salt **crystallizes** as sea water dries. You **compress** air by squeezing it, **inflate** a ball by pumping air in, and **deflate** it by letting air out. A smell can **permeate** a whole house, and sunlight **penetrates** deep into clear water.",
    "物质会改变状态。热蜡冷却时会 **solidify**（凝固），黄油在热锅里会 **liquefy**（液化）。热量能把水 **vaporize**（汽化）成蒸汽，蒸汽碰到冷窗户就形成 **condensation**（冷凝水）。海水蒸干时盐会 **crystallize**（结晶）。挤压空气就是 **compress**（压缩）它，打气让球 **inflate**（充气），放气让它 **deflate**（瘪下去）。一种气味可以 **permeate**（弥漫）整座房子，阳光能 **penetrate**（穿透）清澈的水，照到深处。",
  ),
  prerequisites: ["c1-words-materials-and-states-1"],
  words: [
    word(
      "solidify solidifies solidified solidifying",
      "to become solid or firm; to make something more certain",
      "凝固；巩固",
      "The hot wax {solidifies} as it cools.|deflates permeates | Lava {solidified} into black rock.|deflated permeated | The win {solidified} her place on the team.|deflated vaporized",
      "solid harden",
    ),
    word(
      "liquefy liquefies liquefied liquefying",
      "to become liquid, or to make something liquid",
      "液化；使液化",
      "Butter {liquefies} in a hot pan.|compresses inflates | Gas can be {liquefied} by cooling it.|inflated deflated | The ice cream started to {liquefy} in the sun.|compress inflate",
      "melt liquid",
    ),
    word(
      "vaporize vaporizes vaporized vaporizing vapor",
      "to turn into gas, or to turn something into gas",
      "汽化；蒸发",
      "Heat can {vaporize} water into steam.|inflate penetrate | The puddles {vaporized} in the desert sun.|inflated penetrated | Water {vapor} rises from the warm lake on a cold morning.|inflation penetration",
      "evaporate steam",
    ),
    word(
      "condensation",
      "drops of water that form when warm, wet air touches something cold",
      "冷凝水；凝结",
      "{Condensation} formed on the cold window.|Inflation Penetration | The bathroom mirror is covered in {condensation} after a shower.|inflation penetration | Clouds form through the {condensation} of water vapor.|inflation penetration",
      "evaporation condense",
    ),
    word(
      "crystallize crystallizes crystallized crystallizing",
      "to form crystals; to become clear and definite",
      "结晶；变得明确",
      "Salt {crystallizes} as sea water dries.|deflates permeates | Honey can {crystallize} in the cold.|deflate permeate | Her ideas {crystallized} into a clear plan.|deflated penetrated",
      "crystal clarify",
    ),
    word(
      "compress compresses compressed compressing compression",
      "to press something into a smaller space",
      "压缩；压紧",
      "A pump {compresses} air into the tire.|liquefies vaporizes | Clothes can be {compressed} into a small bag for travel.|liquefied vaporized | {Compress} the file so it's small enough to email.|Liquefy Vaporize",
      "press compose",
    ),
    word(
      "inflate inflates inflated inflating",
      "to fill with air or gas; to make bigger than it really is",
      "充气；夸大",
      "{Inflate} the balloon slowly.|Solidify Crystallize | Check that the tires are fully {inflated}.|solidified crystallized | He {inflated} the story to make himself look braver.|solidified crystallized",
      "deflate expand",
    ),
    word(
      "deflate deflates deflated deflating",
      "to let the air out of something; to make someone feel less confident",
      "放气；使泄气",
      "The ball {deflated} after it hit the thorns.|solidified liquefied | Let the air out to {deflate} the mattress.|solidify liquefy | Losing the final {deflated} the whole team.|solidified crystallized",
      "inflate defeat",
    ),
    word(
      "permeate permeates permeated permeating",
      "to spread through every part of something",
      "弥漫；渗透",
      "The smell of baking {permeated} the whole house.|compressed inflated | Water {permeates} the soil after rain.|compresses inflates | A feeling of hope {permeated} the meeting.|compressed inflated",
      "penetrate spread",
    ),
    word(
      "penetrate penetrates penetrated penetrating",
      "to go into or through something",
      "穿透；进入",
      "Sunlight {penetrates} deep into clear water.|compresses inflates | The rain {penetrated} my thin coat.|compressed inflated | The company hopes to {penetrate} the Asian market.|compress inflate",
      "permeate enter",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Things *solidify* into solids, *liquefy* into liquids and *vaporize* into gas; *condensation* is gas turning back to drops; salt *crystallizes*.",
        "东西 *solidify* 成固体，*liquefy* 成液体，*vaporize* 成气体；*condensation* 是气体变回水滴；盐会 *crystallize*。",
      ),
      meaning: t(
        "You *compress* to squeeze, *inflate* to fill with air, *deflate* to let it out; a smell *permeates* a room; light *penetrates* water.",
        "*compress* 是压缩，*inflate* 是充气，*deflate* 是放气；气味 *permeates* 房间；光 *penetrates* 水。",
      ),
      spell: t(
        "*Liquefy* has no i after the u; *vaporize* is *vaporise* in British English; *penetrate* has one n in the middle.",
        "*liquefy* 中 u 后面没有 i；*vaporize* 英式拼作 *vaporise*；*penetrate* 中间只有一个 n。",
      ),
    },
    notes: `
      solidify|cooling wax;lava into rock;a place on the team|solidify is to become solid; harden is to become hard|solidify 是凝固；harden 是变硬|deflates/deflated=wax and lava don't let air out, and a win doesn't lower her place=deflate 是放气;permeates/permeated=cooling wax doesn't spread through something=permeate 是弥漫;vaporized=a win doesn't turn her place into gas=vaporize 是汽化|solidify into · solidify a position|*solid* gives *solidify*|*solid* 派生 *solidify*
      liquefy|butter in a pan;gas made cold;ice cream in the sun|liquefy is to become liquid; melt is used for solids that heat turns liquid|liquefy 是液化；melt 是融化|compresses/compress=butter isn't squeezed small in a pan, and ice cream doesn't press itself=compress 是压缩;inflates/inflate=butter and ice cream don't fill with air=inflate 是充气;inflated=cooling a gas doesn't fill it with air=inflate 是充气;deflated=cooling a gas doesn't let air out=deflate 是放气|liquefied gas · liquefy in heat|*liquefy* has no i after u|*liquefy* 中 u 后没有 i
      vaporize|water into steam;puddles in the desert;vapor from a lake|vaporize is to turn to gas; evaporate is to turn slowly to gas from the surface|vaporize 是汽化；evaporate 是蒸发|inflate/inflated=heat doesn't fill water or puddles with air=inflate 是充气;penetrate/penetrated=heat doesn't make water go into something, and puddles don't go through the sun=penetrate 是穿透;inflation=*water inflation rises from a lake* isn't English=inflation 是膨胀;penetration=*water penetration* is water getting in, not rising mist=penetration 是穿透|water vapor · vaporize instantly|British *vaporise*, *vapour*|英式 *vaporise*、*vapour*
      condensation|a cold window;a mirror after a shower;clouds|condensation is gas turning to drops; evaporation is drops turning to gas|condensation 是冷凝；evaporation 是蒸发|Inflation/inflation=filling with air doesn't form drops on a window or mirror=inflation 是充气;Penetration/penetration=getting through something isn't drops on glass or the way clouds form=penetration 是穿透|condensation on · the condensation of|*condense* gives *condensation*|*condense* 派生 *condensation*
      crystallize|salt as water dries;cold honey;ideas into a plan|crystallize is to form crystals or become clear; clarify is to make clear|crystallize 是结晶；clarify 是阐明|deflates/deflate/deflated=salt and honey don't lose air, and ideas don't let air out into a plan=deflate 是放气;permeates/permeate=salt doesn't spread through drying water, and honey doesn't spread in the cold=permeate 是弥漫;penetrated=ideas don't go through into a plan=penetrate 是穿透|crystallize into · crystallized honey|British *crystallise*|英式拼作 *crystallise*
      compress|air into a tire;clothes for travel;a file to email|compress is to squeeze smaller; compose is to write or make|compress 是压缩；compose 是创作|liquefies/liquefied/Liquefy=a pump doesn't turn air liquid, and clothes and files don't become liquid=liquefy 是液化;vaporizes/vaporized/Vaporize=a pump doesn't turn air into gas, and you don't turn a file into gas=vaporize 是汽化|compress a file · compressed air|*com-* + *press*|*com-* 加 *press*
      inflate|a balloon;tires;a story|inflate is to fill with air; deflate is to let air out|inflate 是充气；deflate 是放气|Solidify/solidified=a balloon and tires aren't made solid with air=solidify 是凝固;Crystallize/crystallized=a balloon doesn't form crystals, and a story isn't crystallized to look braver=crystallize 是结晶|inflate a tire · inflate figures|*in-* + *flate*: to blow into|*in-* 加 *flate*，意为吹入
      deflate|a ball on thorns;a mattress;losing a final|deflate is to let air out; defeat is to beat|deflate 是放气；defeat 是打败|solidified/solidify=a ball doesn't turn solid on thorns, and you don't let air out to solidify a mattress=solidify 是凝固;liquefied/liquefy=a ball doesn't become liquid, and a mattress isn't liquefied by letting air out=liquefy 是液化;crystallized=losing doesn't turn a team into crystals=crystallize 是结晶|feel deflated · deflate a balloon|*de-* + *flate*: to blow out|*de-* 加 *flate*
      permeate|the smell of baking;water in soil;hope in a meeting|permeate is to spread through; penetrate is to go into or through|permeate 是弥漫；penetrate 是穿透|compressed/compresses=a smell doesn't squeeze a house smaller, and water doesn't press the soil=compress 是压缩;inflated/inflates=a smell doesn't fill a house with air, and hope doesn't blow a meeting up=inflate 是充气|permeate the air · permeate every part|*per-* + *meate*: to pass through|*per-* 加 *meate*
      penetrate|sunlight in water;rain through a coat;a new market|penetrate is to go through; enter is to go in|penetrate 是穿透；enter 是进入|compresses/compressed/compress=sunlight doesn't squeeze water, rain doesn't press a coat, and a company doesn't squeeze a market=compress 是压缩;inflates/inflated/inflate=sunlight doesn't fill water with air, and a company doesn't blow up a market=inflate 是充气|penetrate a market · penetrate deep|*penetrating* also means sharp, as in *a penetrating look*|*penetrating* 也指锐利
    `,
  },
});

/** topics are the word topics of materials and states. */
export const topics: readonly TopicDef[] = [materials, states].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [materials, states].map((v) => v.batch);
