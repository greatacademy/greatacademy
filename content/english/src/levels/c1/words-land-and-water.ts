// C1 words of land and water: coasts, wild lands and waters, harbors, and the weather and light of the sky
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const lands = vocabularyTopic({
  id: "c1-words-land-and-water-1",
  title: t("Land and water, 1", "陆地与水（一）"),
  summary: t(
    "Coasts, lands and waters: coastline, creek, cascade and outback; subcontinent, tropic and wooded; waterfront, offshore and undersea.",
    "海岸、陆地与水域：海岸线、小溪、小瀑布和内陆荒野；次大陆、回归线和树木繁茂的；滨水区、近海的和海底的。",
  ),
  intro: t(
    "A **coastline** is the edge of the land along the sea, a **creek** is a small stream, and a **cascade** is a small waterfall. The **outback** is the wild, empty land in the middle of Australia. A **subcontinent** is a large part of a continent, such as India, and a **tropic** is one of the two lines north and south of the equator. A **wooded** hill is covered with trees. A **waterfront** is the part of a town next to water, **offshore** means away from the coast at sea, and **undersea** means below the surface of the sea.",
    "**coastline**（海岸线）是陆地沿海的边缘，**creek**（小溪）是小河流，**cascade**（小瀑布）是小型瀑布。**outback**（内陆荒野）是澳大利亚中部荒凉空旷的土地。**subcontinent**（次大陆）是大陆的一大块，比如印度，**tropic**（回归线）是赤道南北的两条线之一。**wooded**（树木繁茂的）山上长满了树。**waterfront**（滨水区）是城镇靠水的部分，**offshore**（近海的）指离岸在海上，**undersea**（海底的）指在海面之下。",
  ),
  prerequisites: ["c1-words-the-environment-2"],
  words: [
    word(
      "coastline coastlines",
      "the edge of the land where it meets the sea",
      "海岸线",
      "We drove along the rocky {coastline} and watched the waves.|skyline timeline | Norway has a long {coastline} with many narrow bays.|skyline timeline | Rising seas are changing the {coastlines} of many islands.|skylines timelines",
      "coast deadline",
    ),
    word(
      "creek creeks",
      "a small stream or narrow river",
      "小溪；小河",
      "The children caught tadpoles in the shallow {creek}.|cliff desert | A wooden bridge crosses the {creek} behind the farm.|cliff desert | After the rain, the dry {creeks} filled with water.|cliffs deserts",
      "creak crew",
    ),
    word(
      "cascade cascades cascaded cascading",
      "a small waterfall; to flow or fall down quickly in large amounts",
      "小瀑布；倾泻",
      "A {cascade} of clear water tumbled over the rocks.|puddle pond | Water {cascaded} down the mountain after the storm.|froze settled | Her long hair {cascaded} over her shoulders.|froze settled",
      "arcade escapade",
    ),
    word(
      "outback",
      "the wild, dry land far from towns in the middle of Australia",
      "（澳大利亚）内陆荒野",
      "Kangaroos hop across the red sand of the {outback}.|harbor suburb | Children in the {outback} sometimes have lessons by radio.|harbor suburb | The road through the {outback} has no town for hundreds of miles.|harbor suburb",
      "backyard outpost",
    ),
    word(
      "subcontinent subcontinents",
      "a large area of land that is part of a continent, especially India and the countries near it",
      "次大陆（尤指印度次大陆）",
      "Rice and spices are grown across the Indian {subcontinent}.|archipelago oasis | The monsoon brings heavy rain to the {subcontinent} every summer.|archipelago oasis | Many languages are spoken on the {subcontinent}.|oasis archipelago",
      "continent subcommittee",
    ),
    word(
      "tropic tropics",
      "one of the two lines around the earth north and south of the equator; the tropics are the hot area between them",
      "回归线；热带地区",
      "The {Tropic} of Cancer passes through southern China.|Equator Pole | Coconut palms grow well in the {tropics}.|poles glaciers | Many travelers to the {tropics} wear hats against the strong sun.|poles glaciers",
      "topic trophy",
    ),
    word(
      "wooded",
      "covered with trees",
      "树木繁茂的",
      "We walked up a {wooded} hill to see the view.|sandy rocky | The deer hid in a {wooded} valley.|sandy rocky | The house stands on a {wooded} hillside, among tall oaks.|sandy rocky",
      "wooden woolen",
    ),
    word(
      "waterfront waterfronts",
      "the part of a town that is next to a river, lake or sea",
      "滨水区；海滨",
      "We ate dinner at a café on the {waterfront} and watched the boats.|rooftop basement | The old {waterfront} has been turned into parks and shops.|rooftop basement | Many cities have rebuilt their {waterfronts} along the river.|rooftops basements",
      "waterfall storefront",
    ),
    word(
      "offshore",
      "in the sea, away from the coast; blowing from the land toward the sea",
      "近海的；离岸的",
      "Huge {offshore} wind farms make electricity at sea.|inland upland | The ship stayed a mile {offshore} until the storm passed.|inland upland | An {offshore} breeze pushed the little boat away from the beach.|inland upland",
      "onshore overseas",
    ),
    word(
      "undersea",
      "below the surface of the sea",
      "海底的；水下的",
      "An {undersea} cable carries the internet between continents.|indoor airborne | Divers explored an {undersea} cave full of fish.|indoor airborne | The film shows the strange {undersea} world of the deep ocean.|indoor airborne",
      "overseas undergo",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *coastline* is where land meets sea, a *creek* is a small stream, a *cascade* is a small waterfall, the *outback* is wild Australia, and a *subcontinent* is a large part of a continent.",
        "*coastline* 是陆地与海交界处，*creek* 是小溪，*cascade* 是小瀑布，*outback* 是澳大利亚内陆荒野，*subcontinent* 是大陆的一大块。",
      ),
      meaning: t(
        "A *tropic* is a line near the equator, *wooded* is covered with trees, a *waterfront* is by the water, *offshore* is out at sea, and *undersea* is below the sea.",
        "*tropic* 是赤道附近的线，*wooded* 是长满树的，*waterfront* 是靠水的地方，*offshore* 是在海上，*undersea* 是在海面以下。",
      ),
      spell: t(
        "*Creek* has a double e, not *creak*; *wooded* is not *wooden*; *tropic* is not *topic*.",
        "*creek* 是双 e，不是 *creak*；*wooded* 不是 *wooden*；*tropic* 不是 *topic*。",
      ),
    },
    notes: `
      coastline|a rocky drive by the waves;Norway's bays;islands and rising seas|a coastline is the edge of land by the sea; a skyline is the outline of buildings against the sky|coastline 是海岸线；skyline 是天际线|skyline/skylines=waves and bays are along the shore, not the outline of tall buildings=skyline 是天际线;timeline/timelines=a timeline is a list of events in order, not a place by the sea=timeline 是时间线|a rocky coastline · along the coastline|*coast* + *line*|*coast* 加 *line*
      creek|catching tadpoles;a wooden bridge behind a farm;dry beds filling after rain|a creek is a small stream; a creak is a squeaking sound|creek 是小溪；creak 是嘎吱声|cliff/cliffs=you can't catch tadpoles in a cliff or fill it with water=cliff 是悬崖;desert/deserts=a shallow desert has no tadpoles, and a bridge crosses water=desert 是沙漠|a shallow creek · cross the creek|*creek* has ee|*creek* 是两个 e
      cascade|water over rocks;a mountain after a storm;long hair over shoulders|a cascade falls in steps; an arcade is a covered passage|cascade 是小瀑布；arcade 是拱廊|puddle=a puddle lies still on the ground, it doesn't tumble over rocks=puddle 是水坑;pond=a pond is still water, not water tumbling down=pond 是池塘;froze=water that freezes doesn't flow down a mountain, and hair can't freeze over shoulders=freeze 是结冰;settled=hair falling in waves over shoulders is more than settled, and storm water rushes rather than settles=settle 是平静下来|a cascade of water · cascade down|*cascade* ends in *-cade*|*cascade* 以 *-cade* 结尾
      outback|kangaroos on red sand;lessons by radio;hundreds of miles without a town|the outback is the wild middle of Australia; the backyard is behind a house|outback 是澳大利亚内陆荒野；backyard 是后院|harbor=a harbor is by the sea, not red sand far from towns=harbor 是港口;suburb=a suburb is full of houses near a city, not hundreds of miles from a town=suburb 是郊区|the Australian outback · in the outback|*out* + *back*|*out* 加 *back*
      subcontinent|rice and spices in India;the summer monsoon;many languages|a subcontinent is a large part of a continent; a continent is the whole|subcontinent 是次大陆；continent 是大陆|archipelago=India is not a group of islands=archipelago 是群岛;oasis=an oasis is a small green spot in a desert, too small for a monsoon or many languages=oasis 是绿洲|the Indian subcontinent · on the subcontinent|*sub-* + *continent*|*sub-* 加 *continent*
      tropic|the Tropic of Cancer;coconut palms;strong sun|a tropic is a line near the equator; a topic is a subject|tropic 是回归线；topic 是话题|Equator=the Equator has no *of Cancer*=equator 是赤道;Pole=a pole is at the very top or bottom of the earth, far from southern China=pole 是极地;poles=coconut palms don't grow at the cold poles=pole 是极地;glaciers=glaciers are ice, where palms can't grow and the sun is not strong=glacier 是冰川|the Tropic of Cancer · in the tropics|*tropic* has an r|*tropic* 有一个 r
      wooded|a hill with a view;deer hiding;a hillside among oaks|wooded is covered with trees; wooden is made of wood|wooded 是树木繁茂的；wooden 是木制的|sandy=deer hide among trees, and oaks don't grow in sand=sandy 是多沙的;rocky=a hillside among tall oaks is full of trees, not rocks=rocky 是多岩石的|a wooded hill · a wooded valley|*wooded* is not *wooden*|*wooded* 不是 *wooden*
      waterfront|a café watching boats;parks and shops by the water;rebuilt along a river|a waterfront is beside water; a waterfall is water falling|waterfront 是滨水区；waterfall 是瀑布|rooftop/rooftops=you can't watch the boats from the edge of the river on a roof, and cities rebuild the land along the river=rooftop 是屋顶;basement/basements=a basement is under a house and has no view of boats=basement 是地下室|on the waterfront · a waterfront café|*water* + *front*|*water* 加 *front*
      offshore|wind farms at sea;a ship a mile out;a breeze pushing a boat away|offshore is out at sea; onshore is on or toward the land|offshore 是近海的；onshore 是陆上的|inland=wind farms *at sea* and a ship away from the coast are not inland=inland 是内陆的;upland=upland is high ground, not the sea=upland 是高地的|offshore wind farms · a mile offshore|*off* + *shore*|*off* 加 *shore*
      undersea|an internet cable;a cave full of fish;the deep ocean|undersea is below the sea; overseas is in another country|undersea 是海底的；overseas 是海外的|indoor=a cable between continents, a sea cave and the deep ocean are not inside a building=indoor 是室内的;airborne=fish live in water, not in the air=airborne 是空中的|an undersea cable · the undersea world|*under* + *sea*|*under* 加 *sea*
    `,
  },
});

const sky = vocabularyTopic({
  id: "c1-words-land-and-water-2",
  title: t("Land and water, 2", "陆地与水（二）"),
  summary: t(
    "Harbors, weather and light: underwater, anchorage, dock and harbor; rainstorm, icy and frosty; moonlight, sunbeam and panorama.",
    "港口、天气与光：水下的、锚地、码头和港口；暴风雨、结冰的和霜冻的；月光、一束阳光和全景。",
  ),
  intro: t(
    "**Underwater** means below the surface of water. An **anchorage** is a place where ships can stop safely, a **dock** is where ships are loaded and unloaded, and a **harbor** is a sheltered area of water by the coast. A **rainstorm** is a storm with heavy rain. An **icy** road is covered with ice, and a **frosty** morning is cold enough for frost. **Moonlight** is the light of the moon, a **sunbeam** is a ray of sunlight, and a **panorama** is a wide view of a large area.",
    "**underwater**（水下的）指在水面以下。**anchorage**（锚地）是船可以安全停泊的地方，**dock**（码头）是船装卸货物的地方，**harbor**（港口）是海边避风的水域。**rainstorm**（暴风雨）是下大雨的风暴。**icy**（结冰的）路面覆盖着冰，**frosty**（霜冻的）早晨冷得结霜。**moonlight**（月光）是月亮的光，**sunbeam**（一束阳光）是一道阳光，**panorama**（全景）是大片地区的广阔景色。",
  ),
  prerequisites: ["c1-words-land-and-water-1"],
  words: [
    word(
      "underwater",
      "below the surface of water",
      "水下的；在水下",
      "She took {underwater} photos of the coral reef.|overhead airborne | Whales can stay {underwater} for a long time.|overhead airborne | After the flood, half the town was {underwater}.|overhead airborne",
      "undersea underwear",
    ),
    word(
      "anchorage anchorages",
      "a place where ships can stop and drop their anchors safely",
      "锚地；停泊处",
      "The ships waited in a quiet {anchorage} until the storm passed.|runway highway | The bay is a safe {anchorage} for fishing boats.|runway highway | Sailors looked for a calm {anchorage} for the night.|runway highway",
      "anchor anchovy",
    ),
    word(
      "dock docks docked docking",
      "a place where ships are loaded, unloaded or repaired; to bring a ship into such a place",
      "码头；（使）靠码头",
      "Workers unloaded boxes of bananas at the {dock}.|runway summit | The ferry {docked} at noon, and the passengers got off.|landed parked | The cruise ship will {dock} in the harbor tomorrow.|land park",
      "duck deck",
    ),
    word(
      "harbor harbors harbour harbours",
      "an area of water by the coast where ships are safe from rough seas",
      "港口；港湾",
      "Fishing boats came back into the {harbor} at sunset.|airport garage | The town is built around a deep, sheltered {harbor}.|airport garage | Hong Kong is famous for its busy {harbour}.|attic garage",
      "harbinger arbor",
    ),
    word(
      "rainstorm rainstorms",
      "a storm with a lot of heavy rain",
      "暴风雨；暴雨",
      "We ran home through a sudden {rainstorm} and arrived soaking wet.|heat~wave drought | The {rainstorm} flooded the streets in an hour.|drought sandstorm | Heavy {rainstorms} are common here in summer.|droughts sandstorms",
      "rainbow brainstorm",
    ),
    word(
      "icy icier iciest",
      "very cold; covered with ice",
      "结冰的；冰冷的",
      "Drive slowly, because the roads are {icy}.|dusty sunny | An {icy} wind blew across the frozen lake.|balmy gentle | She dipped her toes in the {icy} water of the mountain stream.|tepid lukewarm",
      "ivy spicy",
    ),
    word(
      "frosty frostier frostiest",
      "very cold, with frost on the ground; unfriendly",
      "霜冻的；冷淡的",
      "On {frosty} mornings, the grass is white and crunchy.|humid muggy | The car windows were {frosty}, so I scraped them clean.|steamy muddy | She gave me a {frosty} look when I arrived late.|grateful cheerful",
      "frosted forty",
    ),
    word(
      "moonlight",
      "the light that comes from the moon",
      "月光",
      "The lake shone silver in the {moonlight}.|darkness shadow | We walked home by {moonlight} because there were no streetlights.|darkness shadow | The full moon was so bright that its {moonlight} lit up the snow.|darkness shadow",
      "sunlight midnight",
    ),
    word(
      "sunbeam sunbeams",
      "a ray of light from the sun",
      "一束阳光；日光",
      "The cat slept in a warm {sunbeam} on the carpet.|raindrop snowflake | Dust floated in the {sunbeam} that came through the window.|raindrop snowflake | {Sunbeams} broke through the clouds after the storm.|Raindrops Snowflakes",
      "sunburn moonbeam",
    ),
    word(
      "panorama panoramas",
      "a wide view of a large area",
      "全景；全貌",
      "From the top of the tower, we had a {panorama} of the whole city.|closeup portrait | The hill gives a {panorama} of mountains and lakes.|closeup echo | She painted a {panorama} of the valley at sunrise.|portrait closeup",
      "panda pajamas",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Underwater* is below water, an *anchorage* is where ships stop, a *dock* is where ships unload, a *harbor* is sheltered water, and a *rainstorm* brings heavy rain.",
        "*underwater* 是在水下，*anchorage* 是船停泊处，*dock* 是船卸货处，*harbor* 是避风的水域，*rainstorm* 带来大雨。",
      ),
      meaning: t(
        "*Icy* is covered with ice, *frosty* is cold with frost, *moonlight* is light from the moon, a *sunbeam* is a ray of sun, and a *panorama* is a wide view.",
        "*icy* 是结冰的，*frosty* 是冷得结霜的，*moonlight* 是月光，*sunbeam* 是一束阳光，*panorama* 是全景。",
      ),
      spell: t(
        "*Harbor* is American and *harbour* British; *icy* drops the e of *ice*; *panorama* has three a's.",
        "*harbor* 是美式拼写，*harbour* 是英式；*icy* 去掉了 *ice* 的 e；*panorama* 有三个 a。",
      ),
    },
    notes: `
      underwater|photos of a reef;whales staying down;a flooded town|underwater is below water; underwear is clothes worn under clothes|underwater 是水下的；underwear 是内衣|overhead=a coral reef and whales are below you in the sea, not above=overhead 是头顶上的;airborne=a town under a flood isn't flying in the air=airborne 是空中的|underwater photos · stay underwater|*under* + *water*|*under* 加 *water*
      anchorage|waiting out a storm;a bay for fishing boats;a calm place for the night|an anchorage is where ships stop; an anchor is the heavy hook they drop|anchorage 是锚地；anchor 是锚|runway=a runway is for planes, not ships=runway 是跑道;highway=ships can't stop on a road=highway 是公路|a safe anchorage · a calm anchorage|*anchor* + *-age*|*anchor* 加 *-age*
      dock|bananas unloaded;a ferry at noon;a cruise ship tomorrow|a dock is where ships load; a deck is the floor of a ship|dock 是码头；deck 是甲板|runway=boxes of bananas from ships aren't unloaded on a runway=runway 是跑道;summit=a summit is the top of a mountain, where no ship can come=summit 是山顶;landed/land=ships don't land, planes do=land 是着陆;parked/park=cars park, but ships dock=park 是停车|at the dock · dock in the harbor|*dock* is not *duck*|*dock* 不是 *duck*
      harbor|boats at sunset;a deep, sheltered town;Hong Kong|a harbor shelters ships; an arbor is a shelter of plants in a garden|harbor 是港口；arbor 是凉亭|airport=fishing boats don't come back into an airport=airport 是机场;garage=a garage holds cars, not ships=garage 是车库;attic=an attic is a room under a roof, not water for ships=attic 是阁楼|a busy harbor · into the harbor|British *harbour*|英式拼作 *harbour*
      rainstorm|running home soaking wet;flooded streets;summer here|a rainstorm brings heavy rain; a brainstorm is a burst of ideas|rainstorm 是暴风雨；brainstorm 是头脑风暴|heat wave=a heat wave doesn't make you soaking wet=heat wave 是热浪;drought/droughts=a drought is a long time with no rain, so it can't flood streets=drought 是干旱;sandstorm/sandstorms=a sandstorm blows sand, not rain that floods streets=sandstorm 是沙尘暴|a sudden rainstorm · heavy rainstorms|*rain* + *storm*|*rain* 加 *storm*
      icy|slow driving;wind across a frozen lake;a mountain stream|icy is covered with ice or very cold; spicy is hot to taste|icy 是结冰的；spicy 是辣的|dusty=dust doesn't make you drive slowly the way ice does=dusty 是多灰尘的;sunny=sunny roads aren't dangerous like ice=sunny 是晴朗的;balmy=a wind across a frozen lake isn't warm and pleasant=balmy 是温和的;gentle=the wind over a frozen lake is biting, not soft=gentle 是轻柔的;tepid=a mountain stream is very cold, not slightly warm=tepid 是微温的;lukewarm=mountain water isn't half warm=lukewarm 是温热的|icy roads · an icy wind|*ice* drops its e|*ice* 去掉 e
      frosty|white, crunchy grass;scraping car windows;a look for arriving late|frosty is cold with frost; frosted is covered with sugar or made cloudy|frosty 是霜冻的；frosted 是磨砂的或撒糖霜的|humid=white crunchy grass comes from frost, not damp heat=humid 是潮湿的;muggy=muggy is warm and damp, not frozen=muggy 是闷热的;steamy=windows you scrape clean are covered with frost, not steam=steamy 是有水汽的;muddy=you don't scrape mud off car windows on a cold morning=muddy 是泥泞的;grateful=you aren't thanked for arriving late=grateful 是感激的;cheerful=a look for being late isn't happy=cheerful 是愉快的|a frosty morning · a frosty look|*frost* + *-y*|*frost* 加 *-y*
      moonlight|a silver lake;walking home without streetlights;a bright full moon on snow|moonlight is light from the moon; midnight is twelve at night|moonlight 是月光；midnight 是午夜|darkness=a lake can't shine silver in darkness, and darkness can't light up snow=darkness 是黑暗;shadow=you can't see your way home by a shadow=shadow 是影子|in the moonlight · by moonlight|*moon* + *light*|*moon* 加 *light*
      sunbeam|a cat on the carpet;dust by a window;clouds after a storm|a sunbeam is a ray of sun; sunburn is red skin from the sun|sunbeam 是一束阳光；sunburn 是晒伤|raindrop/Raindrops=a cat doesn't sleep warmly in a raindrop, and raindrops don't break through clouds after a storm=raindrop 是雨滴;snowflake/Snowflakes=a snowflake isn't warm, and dust can't float in it=snowflake 是雪花|a warm sunbeam · sunbeams broke through|*sun* + *beam*|*sun* 加 *beam*
      panorama|the top of a tower;mountains and lakes;a valley at sunrise|a panorama is a wide view; a glimpse is a quick, small look|panorama 是全景；glimpse 是一瞥|echo=an echo is a sound that comes back, not a view=echo 是回声;closeup=a close view of one thing can't show a whole city or many mountains=closeup 是特写;portrait=a portrait shows a person, not a valley or a city=portrait 是肖像|a panorama of · a wide panorama|*panorama* has three a's|*panorama* 有三个 a
    `,
  },
});

/** topics are the word topics of land and water. */
export const topics: readonly TopicDef[] = [lands, sky].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [lands, sky].map((v) => v.batch);
