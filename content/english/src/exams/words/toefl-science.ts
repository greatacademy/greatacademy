// TOEFL words of science: the processes and particles of science lectures, and the things and qualities of labs and
// tools, which TOEFL passages use and no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New
// Academic Word List; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const processes = vocabularyTopic({
  id: "toefl-words-science-1",
  title: t("TOEFL Words: Science, 1", "托福词汇：科学（一）"),
  summary: t(
    "Processes and particles: absorption, diffusion, fusion, inversion, invert, ion, dioxide, reactive and breakdown.",
    "过程与粒子：吸收、扩散、聚变、逆转、倒置、离子、二氧化物、活泼的和分解。",
  ),
  intro: t(
    "Science lectures name what happens to matter. **Absorption** is taking something in, **diffusion** is spreading out, and **fusion** is joining together. An **inversion** turns something the other way, and to **invert** is to turn it upside down. An **ion** is a charged atom, a **dioxide** has two oxygen atoms, a **reactive** substance changes easily, and a **breakdown** is a falling apart.",
    "科学讲座常说明物质发生的变化。**absorption**（吸收）是吸进来，**diffusion**（扩散）是散开，**fusion**（聚变；融合）是合在一起。**inversion**（逆转）是把事物反过来，**invert**（倒置）是把它颠倒。**ion**（离子）是带电的原子，**dioxide**（二氧化物）含两个氧原子，**reactive**（活泼的）物质容易起反应，**breakdown**（分解；故障）是分崩离析。",
  ),
  prerequisites: ["b2-words-rays-acids-and-mixtures", "b2-words-scientific-adjectives"],
  words: [
    word(
      "absorption",
      "the process of taking in a liquid, gas, heat or food",
      "吸收",
      "Plants take in water by {absorption} through their roots.|fusion inversion | Vitamin C helps the {absorption} of iron from food.|inversion fusion | Black surfaces show high {absorption} of heat from the sun.|ion dioxide",
      "fusion inversion",
    ),
    word(
      "diffusion",
      "the spreading of a gas or liquid from where there is more of it to where there is less",
      "扩散",
      "The smell of perfume spreads across a room by {diffusion}.|absorption fusion | {Diffusion} moves oxygen from the lungs into the blood.|dioxide fusion | Ink drops spread through still water by {diffusion}.|inversion breakdown",
      "absorption fusion",
    ),
    word(
      "fusion",
      "the joining of two or more things into one; light atoms joining and giving out energy",
      "聚变；融合",
      "The sun produces energy by nuclear {fusion}.|diffusion absorption | Her music is a {fusion} of jazz and folk.|breakdown dioxide | In {fusion}, light atoms join to make a heavier one.|breakdown absorption",
      "diffusion absorption",
    ),
    word(
      "inversion",
      "a change to the opposite order, position or direction",
      "倒置；逆转",
      "A temperature {inversion} traps smog over the city.|ion dioxide | In questions, English uses {inversion}: the verb comes before the subject.|absorption diffusion | Normally air gets colder higher up; an {inversion} is the opposite.|ion absorption",
      "ion dioxide",
    ),
    word(
      "invert inverts inverted",
      "to turn something upside down or the other way round",
      "倒置；颠倒",
      "{Invert} the cake onto a plate when it cools.|ion fusion | The lens {inverts} the image, so it appears upside down.|reactive ions | The picture was {inverted}, so the sky was at the bottom.|reactive fusion",
      "ion fusion",
    ),
    word(
      "ion ions",
      "an atom or group of atoms with an electric charge",
      "离子",
      "An {ion} is an atom with an electric charge.|inversion dioxide | Salt in water breaks into sodium and chloride {ions}.|absorption inversion | A positive {ion} has lost one or more electrons.|dioxide breakdown",
      "inversion dioxide",
    ),
    word(
      "dioxide",
      "a chemical with two atoms of oxygen joined to another atom",
      "二氧化物",
      "Plants take in carbon {dioxide} and give out oxygen.|fusion inversion | Cars give off carbon {dioxide}, which warms the planet.|fusion absorption | Sulphur {dioxide} from factories can cause acid rain.|inversion breakdown",
      "fusion inversion",
    ),
    word(
      "reactive",
      "changing easily when mixed with other substances; acting only after something happens",
      "活泼的；易反应的；被动应对的",
      "Sodium is very {reactive}, so it is kept in oil.|inverted dioxide | Gold is not {reactive}, so it stays shiny for centuries.|inverted fusion | The company was {reactive} rather than planning ahead.|inverted absorption",
      "inverted dioxide",
    ),
    word(
      "breakdown",
      "the process of falling apart or stopping working; a list of the parts of a total",
      "分解；故障；细目",
      "Bacteria help the {breakdown} of dead leaves.|inversion fusion | Our car had a {breakdown} on the motorway.|fusion absorption | The report gives a {breakdown} of the costs.|diffusion inversion",
      "inversion fusion",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: carbon *dioxide*, nuclear *fusion*, a temperature *inversion*, a *breakdown* of the costs, the *absorption* of.",
        "有些用在固定说法里：carbon *dioxide*、nuclear *fusion*、a temperature *inversion*、a *breakdown* of the costs、the *absorption* of。",
      ),
      meaning: t(
        "*Absorption* takes in, *diffusion* spreads out, and *fusion* joins; *invert* is the verb, and *inversion* the noun.",
        "*absorption* 是吸进，*diffusion* 是散开，*fusion* 是合并；*invert* 是动词，*inversion* 是名词。",
      ),
      spell: t(
        "*Absorption* has a p, though *absorb* has a b; *diffusion* has double f; *dioxide* is *di-* plus *oxide*.",
        "*absorption* 中是 p，虽然 *absorb* 中是 b；*diffusion* 有两个 f；*dioxide* 是 *di-* 加 *oxide*。",
      ),
    },
    notes: `
      absorption|plant roots;iron from food;black surfaces in the sun|absorption is taking in; reflection is sending back|absorption 是吸收；reflection 是反射|fusion=*by fusion through their roots* isn't how roots take in water=fusion 是聚变、融合;inversion=*by inversion through their roots* or *the inversion of iron* isn't English=inversion 是倒置;ion=*high ion of heat* is not said in English=ion 是离子;dioxide=*high dioxide of heat* doesn't work in English=dioxide 是二氧化物|the absorption of · high absorption|*absorption* has a p: *absorb* becomes *absorp-*|*absorption* 中 b 变 p
      diffusion|perfume in a room;oxygen into blood;ink in water|diffusion is spreading from more to less; absorption is being taken in|diffusion 是扩散；absorption 是吸收|absorption=perfume spreading across a room isn't being taken in=absorption 是吸收;fusion=*spreads by fusion* or *Fusion moves oxygen* isn't English=fusion 是聚变;dioxide=*Dioxide moves oxygen* isn't a process=dioxide 是二氧化物;inversion=*spread by inversion* is not said in English=inversion 是倒置;breakdown=*spread by breakdown* isn't how ink spreads=breakdown 是分解|by diffusion · the diffusion of|*diffusion* has double f|*diffusion* 有两个 f
      fusion|the sun's energy;jazz and folk;light atoms|fusion is joining into one; fission is splitting apart|fusion 是聚变、融合；fission 是裂变|diffusion=*nuclear diffusion* isn't how the sun makes energy=diffusion 是扩散;absorption=*nuclear absorption* or *in absorption, atoms join* isn't English=absorption 是吸收;breakdown=*a breakdown of jazz and folk* or *in breakdown, atoms join* says the opposite=breakdown 是分解;dioxide=*a dioxide of jazz and folk* is not said in English=dioxide 是二氧化物|nuclear fusion · a fusion of|*fusion* comes from *fuse*: FYOO · zhun|*fusion* 来自 *fuse*
      inversion|smog over a city;questions in English;air higher up|an inversion turns the usual order round; the norm is the usual order|inversion 是倒置；norm 是常态|ion=*a temperature ion* or *an ion is the opposite* isn't English=ion 是离子;dioxide=*a temperature dioxide* is not said in English=dioxide 是二氧化物;absorption=*English uses absorption* doesn't work in English=absorption 是吸收;diffusion=*English uses diffusion* isn't about word order=diffusion 是扩散|a temperature inversion · subject-verb inversion|*inversion* is the noun of *invert*|*inversion* 是 *invert* 的名词
      invert|a cake and a plate;a lens;an upside-down picture|invert means turn upside down; right means set the right way up|invert 是倒置；right 是扶正|ion=*Ion the cake* isn't English=ion 是离子;fusion=*Fusion the cake* is not said in English=fusion 是聚变;reactive=*the lens reactive the image* or *the picture was reactive* isn't about turning it=reactive 是活泼的;ions=*the lens ions the image* doesn't work in English=ion 是离子|invert the cake · inverted image|*invert*: in · VURT, the verb|*invert* 是动词
      ion|an atom with a charge;salt in water;a positive charge|an ion has a charge; a neutral atom has none|ion 是离子；neutral atom 是中性原子|dioxide=*a dioxide is an atom* or *a positive dioxide* isn't English=dioxide 是二氧化物;absorption=*chloride absorption* isn't what salt breaks into=absorption 是吸收;inversion=*an inversion is an atom* or *chloride inversion* is not said in English=inversion 是倒置;breakdown=*a positive breakdown has lost electrons* doesn't work in English=breakdown 是分解|positive ions · chloride ions|*ion* sounds like *iron* without the r: EYE · on|*ion* 读 EYE · on
      dioxide|plants and carbon;cars;factories and acid rain|a dioxide has two oxygen atoms; a monoxide has one|dioxide 含两个氧原子；monoxide 含一个|fusion=*carbon fusion* isn't English=fusion 是聚变;inversion=*carbon inversion* or *sulphur inversion* is not said in English=inversion 是倒置;absorption=*carbon absorption warms the planet* isn't what cars give off=absorption 是吸收;breakdown=*sulphur breakdown* isn't what factories give off=breakdown 是分解|carbon dioxide · sulphur dioxide|*dioxide* is *di-* plus *oxide*|*dioxide* 是 *di-* 加 *oxide*
      reactive|sodium in oil;shiny gold;a company|reactive means changing easily or acting only after; stable means not changing easily|reactive 是活泼的；stable 是稳定的|inverted=*very inverted, so it is kept in oil* isn't English=invert 是倒置;dioxide=*sodium is very dioxide* is not said in English=dioxide 是二氧化物;fusion=*gold is not fusion* doesn't work in English=fusion 是聚变;absorption=*the company was absorption* isn't a phrase English uses=absorption 是吸收|highly reactive · reactive rather than|*reactive*: *react* plus *-ive*|*reactive* 是 *react* 加 *-ive*
      breakdown|dead leaves;a car on the motorway;costs in a report|a breakdown is falling apart or stopping; a build-up is growing together|breakdown 是分解、故障；build-up 是积累|inversion=*the inversion of dead leaves* or *a cost inversion* isn't English=inversion 是倒置;fusion=*the fusion of dead leaves* or *had a fusion* isn't what bacteria do=fusion 是融合;absorption=*our car had an absorption* is not said in English=absorption 是吸收;diffusion=*a diffusion of the costs* isn't a list of them=diffusion 是扩散|a breakdown of · have a breakdown|*breakdown* is one word, from *break down*|*breakdown* 是一个词，来自 *break down*
    `,
  },
});

const lab = vocabularyTopic({
  id: "toefl-words-science-2",
  title: t("TOEFL Words: Science, 2", "托福词汇：科学（二）"),
  summary: t(
    "Things and qualities: bubble, powder, spray, thickness, compact, connector, resistant, photographic and utility.",
    "事物与性质：气泡、粉末、喷雾、厚度、紧凑的、连接器、有抵抗力的、摄影的和公用事业。",
  ),
  intro: t(
    "Labs and tools have their own words. A **bubble** is a ball of air, **powder** is very small dry bits, and a **spray** is many small drops. **Thickness** is how thick something is. A **compact** thing is small, a **connector** joins two things, and a **resistant** thing is not harmed or changed easily. **Photographic** means about photographs, and a **utility** is a service like water, or usefulness.",
    "实验室和工具有自己的词。**bubble**（气泡）是一团空气，**powder**（粉末）是极小的干颗粒，**spray**（喷雾）是许多小液滴。**thickness**（厚度）是有多厚。**compact**（紧凑的）东西小巧，**connector**（连接器）连接两样东西，**resistant**（有抵抗力的）东西不易受损或改变。**photographic**（摄影的）与照片有关，**utility**（公用事业；效用）是水电之类的服务，或用处。",
  ),
  prerequisites: ["toefl-words-science-1"],
  words: [
    word(
      "bubble bubbles",
      "a small ball of air or gas in a liquid, or with a thin skin of liquid around it",
      "气泡；泡泡",
      "When water boils, {bubbles} rise to the top.|connectors utilities | The child blew a big soap {bubble}.|connector utility | Fish breathe out tiny air {bubbles}.|utilities connectors",
      "connectors utilities",
    ),
    word(
      "powder",
      "very small dry grains of something",
      "粉末",
      "Grind the dry leaves into a fine {powder}.|connector utility | Washing {powder} cleans clothes.|thickness compact | The snow on the mountain was dry {powder}, perfect for skiing.|connector thickness",
      "connector utility",
    ),
    word(
      "spray sprays sprayed",
      "liquid in very small drops sent through the air; to send liquid out like this",
      "喷雾；喷洒",
      "The farmer {sprayed} the crops with water.|resistant photographic | Sea {spray} hit our faces on the boat.|connector utility | Use a {spray} to clean the window.|thickness connector",
      "resistant photographic",
    ),
    word(
      "thickness",
      "how thick something is, from one side to the other",
      "厚度",
      "Measure the {thickness} of the ice before you walk on it.|utility connector | The wall has a {thickness} of 30 centimetres.|utility bubble | Hair {thickness} differs from person to person.|resistant compact",
      "utility connector",
    ),
    word(
      "compact",
      "small, and using little space",
      "紧凑的；小巧的",
      "This {compact} camera fits in your pocket.|thickness utility | The small flat is {compact} but comfortable.|resistant photographic | A {compact} car is easy to park in the city.|photographic resistant",
      "thickness utility",
    ),
    word(
      "connector connectors",
      "a thing that joins two things together, such as two wires, or two ideas",
      "连接器；连接词",
      "This {connector} joins the cable to the screen.|bubble powder | Charging {connectors} differ between phone brands.|bubbles sprays | In essays, words that join ideas are called {connectors}.|bubbles utilities",
      "bubble powder",
    ),
    word(
      "resistant",
      "not harmed, changed or affected easily; not willing to accept",
      "有抵抗力的；耐……的；抗拒的",
      "Some bacteria are {resistant} to medicine.|compact photographic | The new glass is {resistant} to heat.|photographic compact | People are often {resistant} to change.|compact thickness",
      "compact photographic",
    ),
    word(
      "photographic",
      "about or made by photographs",
      "摄影的；照相的",
      "She has a {photographic} memory and remembers every page.|resistant compact | The museum holds a {photographic} record of the old city.|resistant compact | Bring your {photographic} equipment to the class.|resistant thickness",
      "resistant compact",
    ),
    word(
      "utility utilities",
      "a public service such as water, gas or electricity; usefulness",
      "公用事业；效用",
      "Water, gas and electricity are public {utilities}.|connectors bubbles | The {utility} bill came this morning.|thickness powder | The {utility} of the new method is clear: it saves time.|thickness bubble",
      "connectors bubbles",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Some come in set phrases: a soap *bubble*, washing *powder*, sea *spray*, a *photographic* memory, *resistant* to, a *utility* bill.",
        "有些用在固定说法里：a soap *bubble*、washing *powder*、sea *spray*、a *photographic* memory、*resistant* to、a *utility* bill。",
      ),
      meaning: t(
        "*Powder* is dry grains, a *spray* is tiny drops, and *bubbles* are balls of air; *resistant* is not harmed easily.",
        "*powder* 是干颗粒，*spray* 是小液滴，*bubbles* 是一团团空气；*resistant* 是不易受损。",
      ),
      spell: t(
        "*Bubble* has double b; *resistant* ends in *-ant*; *photographic* adds *-ic* to *photograph*; *utilities* changes y to i.",
        "*bubble* 有两个 b；*resistant* 以 *-ant* 结尾；*photographic* 是 *photograph* 加 *-ic*；*utilities* 把 y 变成 i。",
      ),
    },
    notes: `
      bubble|boiling water;soap;fish breathing|a bubble is a ball of air; a drop is a small ball of liquid|bubble 是气泡；drop 是液滴|connectors=*connectors rise to the top* of boiling water isn't English=connector 是连接器;utilities=*utilities rise to the top* is not said in English=utility 是公用事业;connector=*a soap connector* doesn't work in English=connector 是连接器;utility=*a soap utility* isn't a phrase English uses=utility 是公用事业|soap bubble · air bubbles|*bubble* has double b|*bubble* 有两个 b
      powder|ground leaves;washing clothes;snow for skiing|powder is dry grains; paste is soft and wet|powder 是粉末；paste 是糊状物|connector=*a fine connector* or *dry connector* isn't English=connector 是连接器;utility=*a fine utility* is not said in English=utility 是效用;thickness=*washing thickness* or *dry thickness* doesn't work in English=thickness 是厚度;compact=*washing compact* isn't a phrase English uses=compact 是紧凑的|fine powder · washing powder|*powder* ends in *-er*: POW · der|*powder* 以 *-er* 结尾
      spray|crops on a farm;the sea on a boat;cleaning a window|a spray is tiny drops in the air; a stream is a steady line of liquid|spray 是喷雾；stream 是水流|resistant=*the farmer resistant the crops* isn't English=resistant 是有抵抗力的;photographic=*the farmer photographic the crops* is not said in English=photographic 是摄影的;connector=*sea connector* doesn't work in English=connector 是连接器;utility=*sea utility* isn't a phrase English uses=utility 是公用事业;thickness=*use a thickness to clean* isn't English=thickness 是厚度|sea spray · spray with|*spray* has *-ay*; *sprayed* keeps the y|*sprayed* 保留 y
      thickness|ice before walking;a wall;hair|thickness is how thick; thinness is how thin|thickness 是厚度；thinness 是薄|utility=*the utility of the ice* or *a utility of 30 centimetres* isn't a measure=utility 是效用;connector=*the connector of the ice* isn't English=connector 是连接器;bubble=*a bubble of 30 centimetres* isn't a wall's measure=bubble 是气泡;resistant=*hair resistant differs* is not said in English=resistant 是有抵抗力的;compact=*hair compact differs* doesn't work in English=compact 是紧凑的|the thickness of · a thickness of|*thickness* is *thick* plus *-ness*|*thickness* 是 *thick* 加 *-ness*
      compact|a pocket camera;a small flat;parking in the city|compact means small and neat; bulky means large and hard to carry|compact 是紧凑的；bulky 是笨重的|thickness=*this thickness camera* isn't English=thickness 是厚度;utility=*this utility camera fits in your pocket* isn't about size=utility 是效用;resistant=*resistant but comfortable* or *a resistant car is easy to park* isn't about size=resistant 是有抵抗力的;photographic=*the flat is photographic* or *a photographic car* is not said in English=photographic 是摄影的|compact camera · compact car|*compact*: com · PACT|*compact* 读 com · PACT
      connector|a cable and a screen;phone chargers;words in essays|a connector joins; a divider separates|connector 是连接器；divider 是隔板|bubble=*this bubble joins the cable* isn't English=bubble 是气泡;powder=*this powder joins the cable* is not said in English=powder 是粉末;bubbles=*charging bubbles* or *words called bubbles* doesn't work in English=bubble 是气泡;sprays=*charging sprays* isn't a phrase English uses=spray 是喷雾;utilities=*words that join ideas are called utilities* isn't the name=utility 是效用|a charging connector · connectors in essays|*connector* ends in *-or*, with double n|*connector* 以 *-or* 结尾，有两个 n
      resistant|bacteria and medicine;glass and heat;people and change|resistant means not harmed or not accepting; sensitive means easily affected|resistant 是有抵抗力的；sensitive 是敏感的|compact=*compact to medicine* or *compact to change* isn't English=compact 是紧凑的;photographic=*photographic to medicine* or *to heat* is not said in English=photographic 是摄影的;thickness=*thickness to change* doesn't work in English=thickness 是厚度|resistant to · heat-resistant|*resistant* ends in *-ant*, not *-ent*|*resistant* 以 *-ant* 结尾，不是 *-ent*
      photographic|remembering every page;a museum record;class equipment|photographic means of photographs; written means in words|photographic 是摄影的；written 是书面的|resistant=*a resistant memory* or *a resistant record* or *resistant equipment* isn't English=resistant 是有抵抗力的;compact=*a compact memory that remembers every page* is not said in English=compact 是紧凑的;thickness=*your thickness equipment* doesn't work in English=thickness 是厚度|a photographic memory · photographic equipment|*photographic* is *photograph* plus *-ic*: foh · tuh · GRAF · ik|*photographic* 是 *photograph* 加 *-ic*
      utility|water, gas and electricity;a monthly bill;a time-saving method|a utility is a public service or usefulness; a luxury is something not needed|utility 是公用事业、效用；luxury 是奢侈品|connectors=*public connectors* isn't the name for water and gas=connector 是连接器;bubbles=*public bubbles* isn't English=bubble 是气泡;thickness=*the thickness bill* or *the thickness of the method* is not said in English=thickness 是厚度;powder=*the powder bill* doesn't work in English=powder 是粉末;bubble=*the bubble of the method* isn't a phrase English uses=bubble 是气泡|public utilities · utility bill|*utility* becomes *utilities* in the plural|*utility* 复数是 *utilities*
    `,
  },
});

/** topics are the TOEFL word topics of science. */
export const topics: readonly TopicDef[] = [processes, lab].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [processes, lab].map((v) => v.batch);
