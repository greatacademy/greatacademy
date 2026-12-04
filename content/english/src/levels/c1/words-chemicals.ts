// C1 words of chemicals: common elements and compounds, and the words of mixing and reacting
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const elements = vocabularyTopic({
  id: "c1-words-chemicals-1",
  title: t("Chemicals, 1", "化学物质（一）"),
  summary: t(
    "Common elements and compounds: nitrogen, helium, calcium, potassium, magnesium, zinc, sulfur and mercury; a chloride and a phosphate.",
    "常见的元素和化合物：氮、氦、钙、钾、镁、锌、硫和汞；氯化物和磷酸盐。",
  ),
  intro: t(
    "Most of the air we breathe is **nitrogen**, and party balloons float because they are filled with **helium**. Our bones and teeth need **calcium**, from milk, and our muscles need **potassium**, from bananas, and **magnesium**, from nuts. **Zinc** keeps iron from rusting. **Sulfur** is a yellow element that smells of bad eggs when it burns, and **mercury** is a silver metal that is liquid at room temperature. Salt is sodium **chloride**, and plants grow with the help of **phosphates**.",
    "我们呼吸的空气大部分是 **nitrogen**（氮），派对气球能飘起来，是因为里面充了 **helium**（氦）。骨骼和牙齿需要牛奶里的 **calcium**（钙），肌肉需要香蕉里的 **potassium**（钾）和坚果里的 **magnesium**（镁）。**zinc**（锌）能防止铁生锈。**sulfur**（硫）是黄色元素，燃烧时有臭鸡蛋味；**mercury**（汞）是一种在室温下呈液态的银色金属。食盐是氯化钠，即 sodium **chloride**（氯化物），植物生长离不开 **phosphate**（磷酸盐）。",
  ),
  prerequisites: ["c1-words-atoms-and-energy-2"],
  words: [
    word(
      "nitrogen",
      "a gas with no color or smell that makes up most of the air",
      "氮；氮气",
      "About four fifths of the air is {nitrogen}.|helium mercury | Plants need {nitrogen} from the soil to grow leaves.|helium mercury | Liquid {nitrogen} is so cold that it freezes things instantly.|zinc sulfur",
      "oxygen hydrogen",
    ),
    word(
      "helium",
      "a very light gas that doesn't burn, used to fill balloons",
      "氦；氦气",
      "Party balloons float because they are full of {helium}.|calcium zinc | {Helium} is lighter than air and doesn't burn.|Calcium Sulfur | Breathing {helium} makes your voice sound high and funny.|calcium zinc",
      "hydrogen nitrogen",
    ),
    word(
      "calcium",
      "a white element found in bones, teeth and milk",
      "钙",
      "Milk and cheese are rich in {calcium}, which builds strong bones.|helium mercury | Teeth need {calcium} to stay hard.|helium nitrogen | Chalk is made mostly of {calcium}.|helium nitrogen",
      "potassium carbon",
    ),
    word(
      "potassium",
      "a soft silver element that the body needs for healthy muscles and nerves",
      "钾",
      "Bananas are a good source of {potassium}.|helium mercury | The body needs {potassium} for muscles to work well.|helium nitrogen | Many plant foods give plants {potassium} as well as nitrogen.|helium mercury",
      "calcium sodium",
    ),
    word(
      "magnesium",
      "a light silver metal that burns with a bright white light; a mineral the body needs",
      "镁",
      "Nuts and green vegetables contain {magnesium}.|helium nitrogen | {Magnesium} burns with a brilliant white flame.|Helium Nitrogen | Bike frames are sometimes made of light {magnesium}.|helium nitrogen",
      "manganese magnet",
    ),
    word(
      "zinc",
      "a blue-white metal often used to cover iron and stop it rusting",
      "锌",
      "Iron is coated with {zinc} to stop it rusting.|helium nitrogen | Brass is a mix of copper and {zinc}.|helium nitrogen | Some cold medicines contain {zinc}, which helps the body heal.|helium nitrogen",
      "tin iron",
    ),
    word(
      "sulfur",
      "a yellow element that smells of bad eggs when it burns",
      "硫",
      "Hot springs often smell of {sulfur}.|helium calcium | {Sulfur} is a yellow element found near volcanoes.|Helium Calcium | Burning coal releases {sulfur} into the air.|helium calcium",
      "sulfate salt",
    ),
    word(
      "mercury",
      "a silver metal that is liquid at room temperature; the planet closest to the sun",
      "汞；水银；水星",
      "Old thermometers used {mercury}, which rises as it warms.|helium nitrogen | {Mercury} is the only metal that is liquid at room temperature.|Helium Nitrogen | {Mercury} is the planet closest to the sun.|Helium Nitrogen",
      "silver metal",
    ),
    word(
      "chloride chlorides",
      "a compound of chlorine with another element",
      "氯化物",
      "Table salt is sodium {chloride}.|phosphate helium | Sea water is full of {chlorides}.|phosphates calcium | The scientist measured the {chloride} in the sample.|helium zinc",
      "chlorine fluoride",
    ),
    word(
      "phosphate phosphates",
      "a compound containing phosphorus, used in plant foods",
      "磷酸盐",
      "Farmers add {phosphates} to help crops grow.|chlorides helium | Too much {phosphate} in rivers makes algae grow fast.|chloride helium | Bones contain calcium {phosphate}.|chloride helium",
      "phosphorus sulfate",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Nitrogen* fills most of the air; *helium* fills balloons; *calcium*, *potassium*, *magnesium* and *zinc* are minerals the body uses.",
        "空气大部分是 *nitrogen*；气球里充的是 *helium*；*calcium*、*potassium*、*magnesium* 和 *zinc* 是人体需要的矿物质。",
      ),
      meaning: t(
        "*Sulfur* is yellow and smelly, *mercury* is a liquid metal, salt is a *chloride*, and plant foods use *phosphates*.",
        "*sulfur* 是黄色、有臭味的，*mercury* 是液态金属，食盐是一种 *chloride*，植物肥料用 *phosphates*。",
      ),
      spell: t(
        "*Sulfur* is *sulphur* in British English; *potassium* has double s; *phosphate* begins ph.",
        "*sulfur* 英式拼作 *sulphur*；*potassium* 有双 s；*phosphate* 以 ph 开头。",
      ),
    },
    notes: `
      nitrogen|four fifths of the air;leaves from soil;liquid and very cold|nitrogen makes up most of the air; oxygen is what we need to breathe|nitrogen 是氮；oxygen 是氧|helium=the air isn't mostly helium=helium 是氦;mercury=plants don't need a liquid metal for leaves, and air isn't mercury=mercury 是汞;zinc=*liquid zinc* isn't cold enough to freeze things=zinc 是锌;sulfur=liquid sulfur is hot, not freezing=sulfur 是硫|liquid nitrogen · nitrogen in the soil|*nitro-* + *-gen*|*nitro-* 加 *-gen*
      helium|party balloons;lighter than air;a high voice|helium is light and doesn't burn; hydrogen is light and burns|helium 是氦；hydrogen 是氢|calcium/Calcium=calcium is in bones, and doesn't make balloons float or voices high=calcium 是钙;zinc=balloons aren't full of a metal=zinc 是锌;Sulfur=sulfur is a yellow solid, not lighter than air=sulfur 是硫|helium balloons · fill with helium|*helios* is Greek for sun|*helios* 是希腊语“太阳”
      calcium|milk and bones;hard teeth;chalk|calcium builds bones; potassium helps muscles|calcium 是钙；potassium 是钾|helium=milk isn't rich in a gas=helium 是氦;mercury=bones aren't built with a liquid metal=mercury 是汞;nitrogen=teeth and chalk aren't made of the gas in air=nitrogen 是氮|rich in calcium · calcium for bones|*calc-* means chalk or lime|*calc-* 意为石灰
      potassium|bananas;muscles;plant foods|potassium helps muscles and nerves; calcium builds bones|potassium 是钾；calcium 是钙|helium=bananas aren't a source of a gas=helium 是氦;nitrogen=*need nitrogen for muscles* isn't how the body uses the air=nitrogen 是氮;mercury=plant foods don't give plants a liquid metal=mercury 是汞|a source of potassium · potassium and nitrogen|*potassium* comes from *potash*|*potassium* 源于 *potash*
      magnesium|nuts and vegetables;a white flame;light bike frames|magnesium is a light metal and a mineral; manganese is a different metal|magnesium 是镁；manganese 是锰|helium/Helium=a gas isn't in nuts, doesn't burn and can't make a bike frame=helium 是氦;nitrogen/Nitrogen=nitrogen doesn't burn with a white flame or make frames=nitrogen 是氮|burn magnesium · magnesium in food|*magnesium* is mag · NEE · zee · um|*magnesium* 读 mag · NEE · zee · um
      zinc|coating iron;brass;helping the body heal|zinc coats iron; tin coats cans|zinc 是锌；tin 是锡|helium=you can't coat iron with a gas=helium 是氦;nitrogen=brass isn't copper and a gas=nitrogen 是氮|zinc-coated · zinc and copper|*zinc* rhymes with *think*|*zinc* 与 *think* 押韵
      sulfur|hot springs;a yellow element by volcanoes;burning coal|sulfur is the element; a sulfate is a compound of it|sulfur 是硫；sulfate 是硫酸盐|helium=hot springs don't smell of a gas with no smell=helium 是氦;calcium/Calcium=calcium is white and doesn't smell=calcium 是钙;Helium=helium isn't a yellow element=helium 是氦|smell of sulfur · sulfur dioxide|British *sulphur*|英式拼作 *sulphur*
      mercury|old thermometers;a liquid metal;the planet nearest the sun|mercury is a liquid metal and a planet; silver is a solid metal|mercury 是汞、水星；silver 是银|helium/Helium=helium is a gas, not a liquid metal or a planet=helium 是氦;nitrogen/Nitrogen=nitrogen is a gas, not a metal or a planet=nitrogen 是氮|a mercury thermometer · the planet Mercury|*Mercury* the planet takes a capital|行星 *Mercury* 首字母大写
      chloride|table salt;sea water;a sample|a chloride is a compound; chlorine is the element|chloride 是氯化物；chlorine 是氯|phosphate/phosphates=salt isn't a phosphate, and sea water is salty with chlorides=phosphate 是磷酸盐;helium=*sodium helium* isn't a compound=helium 是氦;calcium=sea water is salty, not full of calcium alone=calcium 是钙;zinc=*measured the zinc* isn't the salt in a sample here=zinc 是锌|sodium chloride · chloride levels|*chlor-* means green|*chlor-* 意为绿色
      phosphate|crops;algae in rivers;bones|a phosphate is a compound; phosphorus is the element|phosphate 是磷酸盐；phosphorus 是磷|chlorides/chloride=farmers don't add salt to grow crops, and bones aren't calcium chloride=chloride 是氯化物;helium=farmers don't add a gas, and *calcium helium* isn't a compound=helium 是氦|add phosphates · calcium phosphate|*phosphate* is FOS · fayt|*phosphate* 读 FOS · fayt
    `,
  },
});

const reacting = vocabularyTopic({
  id: "c1-words-chemicals-2",
  title: t("Chemicals, 2", "化学物质（二）"),
  summary: t(
    "Mixing and reacting: acidic, an alkali, litmus, neutralize and oxidize; dilute, a solute, saturated, insoluble and decomposition.",
    "混合与反应：酸性的、碱、石蕊、中和和氧化；稀释、溶质、饱和的、不溶的和分解。",
  ),
  intro: t(
    "Lemon juice is **acidic**, and soap is made with an **alkali**. **Litmus** paper turns red in acid and blue in an alkali. Adding an alkali to an acid can **neutralize** it. When iron **oxidizes**, it rusts. To **dilute** juice is to add water. In a solution, the **solute** is what dissolves, such as sugar in tea. A **saturated** solution can't dissolve any more, and an **insoluble** substance, like sand, doesn't dissolve at all. **Decomposition** is the breaking down of dead plants and animals.",
    "柠檬汁是 **acidic**（酸性的），肥皂用 **alkali**（碱）制成。**litmus**（石蕊）试纸遇酸变红，遇碱变蓝。在酸中加碱可以 **neutralize**（中和）它。铁 **oxidize**（氧化）时会生锈。**dilute**（稀释）果汁就是加水。溶液中，**solute**（溶质）是被溶解的东西，如茶里的糖。**saturated**（饱和的）溶液不能再溶解更多，**insoluble**（不溶的）物质，如沙子，根本不溶解。**decomposition**（分解）是死去的动植物的分解。",
  ),
  prerequisites: ["c1-words-chemicals-1"],
  words: [
    word(
      "acidic",
      "containing acid; sour",
      "酸性的；酸的",
      "Lemon juice is {acidic}, so it tastes sour.|insoluble saturated | Some fish die when lakes become too {acidic}.|insoluble saturated | Tomatoes grow well in slightly {acidic} soil.|insoluble saturated",
      "acid alkaline",
    ),
    word(
      "alkali alkalis",
      "a substance that is the chemical opposite of an acid, such as soap or baking soda",
      "碱",
      "Soap is made with an {alkali}.|acid insoluble | An {alkali} turns litmus paper blue.|acid insoluble | Baking soda is a weak {alkali} that can calm an upset stomach.|solute litmus",
      "acid alkaline",
    ),
    word(
      "litmus",
      "a dye that turns red in acid and blue in an alkali; a test that shows what someone really thinks",
      "石蕊；试金石",
      "Dip the {litmus} paper into the liquid and watch it change color.|solute saturated | {Litmus} turns red in vinegar.|Solute Saturated | The vote was a {litmus} test of the new leader's support.|solute saturated",
      "indicator lithium",
    ),
    word(
      "neutralize neutralizes neutralized neutralizing",
      "to stop an acid or alkali having its effect; to stop something from having an effect",
      "中和；使无效",
      "Adding baking soda will {neutralize} the acid.|dilute oxidize | The cream {neutralized} the sting of the nettle.|diluted oxidized | The goalkeeper's skill {neutralized} the other team's best player.|diluted oxidized",
      "neutral dilute",
    ),
    word(
      "oxidize oxidizes oxidized oxidizing",
      "to combine with oxygen, as iron does when it rusts",
      "氧化；生锈",
      "Iron {oxidizes} and turns to rust when it gets wet.|dilutes neutralizes | A cut apple turns brown as it {oxidizes}.|dilutes neutralizes | Copper roofs {oxidize} and turn green over time.|dilute neutralize",
      "rust oxygen",
    ),
    word(
      "dilute dilutes diluted diluting",
      "to make a liquid weaker by adding water; weakened with water",
      "稀释；稀释的",
      "{Dilute} the juice with water before giving it to the baby.|Oxidize Neutralize | The paint was {diluted} so it would spread thinly.|oxidized neutralized | Adding new members may {dilute} the club's strong spirit.|oxidize neutralize",
      "dissolve weaken",
    ),
    word(
      "solute solutes",
      "the substance that dissolves in a liquid to make a solution",
      "溶质",
      "When sugar dissolves in tea, the sugar is the {solute}.|litmus alkali | The water is the solvent, and the salt is the {solute}.|litmus alkali | The more {solute} you add, the stronger the solution.|litmus alkali",
      "solvent solution",
    ),
    word(
      "saturated saturate saturates saturating saturation",
      "holding as much of a substance as possible; completely wet; too full",
      "饱和的；浸透的",
      "The solution is {saturated}: no more salt will dissolve.|acidic insoluble | My shoes were {saturated} after the walk in the rain.|acidic insoluble | The market is {saturated} with cheap phones.|acidic insoluble",
      "soaked dissolved",
    ),
    word(
      "insoluble",
      "unable to dissolve in a liquid; impossible to solve",
      "不溶的；无法解决的",
      "Sand is {insoluble} in water: it just sinks.|acidic saturated | Oil is {insoluble} in water, so it floats on top.|acidic saturated | The puzzle seemed {insoluble} until she found the key clue.|acidic saturated",
      "soluble unsolvable",
    ),
    word(
      "decomposition",
      "the process of breaking down, as dead plants and animals do",
      "分解；腐烂",
      "{Decomposition} turns fallen leaves into rich soil.|Litmus Solute | Worms speed up the {decomposition} of food waste.|litmus solute | Heat speeds the {decomposition} of some chemicals.|litmus solute",
      "decay composition",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Acids are *acidic* and turn *litmus* red; an *alkali* turns it blue; mixing them can *neutralize* both; iron *oxidizes* into rust.",
        "酸是 *acidic*，使 *litmus* 变红；*alkali* 使它变蓝；二者混合可以 *neutralize*；铁 *oxidizes* 后生锈。",
      ),
      meaning: t(
        "To *dilute* is to add water; the *solute* is what dissolves; *saturated* can take no more; *insoluble* won't dissolve; *decomposition* is breaking down.",
        "*dilute* 是加水稀释；*solute* 是被溶解的物质；*saturated* 是不能再溶；*insoluble* 是不溶；*decomposition* 是分解。",
      ),
      spell: t(
        "*Alkali* ends in i; *neutralize* and *oxidize* are *-ise* in British English; *solute* is not *solution*.",
        "*alkali* 以 i 结尾；*neutralize* 和 *oxidize* 英式拼作 *-ise*；*solute* 不同于 *solution*。",
      ),
    },
    notes: `
      acidic|sour lemon juice;fish in lakes;soil for tomatoes|acidic means containing acid; alkaline is the opposite|acidic 是酸性的；alkaline 是碱性的|insoluble=being unable to dissolve doesn't make juice sour or harm fish=insoluble 是不溶的;saturated=being full of water doesn't make juice taste sour=saturated 是饱和的|slightly acidic · acidic soil|*acid* gives *acidic*|*acid* 派生 *acidic*
      alkali|soap;blue litmus;baking soda|an alkali is the opposite of an acid; alkaline is the adjective|alkali 是碱；alkaline 是碱性的|acid=an acid turns litmus red, not blue, and soap isn't made with acid=acid 是酸;insoluble=*an insoluble* isn't a noun for a substance=insoluble 是不溶的;solute=*a weak solute* doesn't calm a stomach=solute 是溶质;litmus=baking soda isn't litmus=litmus 是石蕊|a strong alkali · an alkali and an acid|*alkali* comes from Arabic *the ashes*|*alkali* 源自阿拉伯语“灰烬”
      litmus|paper changing color;red in vinegar;a test of support|litmus shows acid or alkali; an indicator is any such dye|litmus 是石蕊；indicator 是指示剂|solute/Solute=*solute paper* isn't English, and a solute doesn't change color=solute 是溶质;saturated/Saturated=*saturated paper* is just wet, and *a saturated test* isn't English=saturated 是饱和的|litmus paper · a litmus test|*litmus test* means a decisive test|*litmus test* 意为试金石
      neutralize|baking soda and acid;the sting of a nettle;a team's best player|neutralize is to stop an effect; dilute is to weaken with water|neutralize 是中和；dilute 是稀释|dilute/diluted=you don't dilute an acid with baking soda, and *diluted the player* isn't English=dilute 是稀释;oxidize/oxidized=to oxidize is to combine with oxygen=oxidize 是氧化|neutralize an acid · neutralize a threat|*neutral* gives *neutralize*|*neutral* 派生 *neutralize*
      oxidize|wet iron;a brown apple;green copper roofs|oxidize is to combine with oxygen; rust is what iron gets|oxidize 是氧化；rust 是铁锈|dilutes/dilute=iron and apples aren't weakened with water=dilute 是稀释;neutralizes/neutralize=iron doesn't stop an acid when it rusts=neutralize 是中和|oxidize in air · oxidized copper|*oxide* gives *oxidize*|*oxide* 派生 *oxidize*
      dilute|juice for a baby;thin paint;a club's spirit|dilute is to weaken with water; dissolve is to mix into a liquid|dilute 是稀释；dissolve 是溶解|Oxidize/oxidized/oxidize=you don't add oxygen to juice, paint or a club=oxidize 是氧化;Neutralize/neutralized/neutralize=*neutralize the juice with water* isn't how water works=neutralize 是中和|dilute with water · diluted paint|*dilute* is dy · LOOT|*dilute* 读 dy · LOOT
      solute|sugar in tea;salt in water;a stronger solution|the solute dissolves; the solvent does the dissolving|solute 是溶质；solvent 是溶剂|litmus=sugar dissolved in tea isn't a dye=litmus 是石蕊;alkali=salt and sugar aren't alkalis=alkali 是碱|the solute and the solvent · add more solute|*solute* is SOL · yoot|*solute* 读 SOL · yoot
      saturated|no more salt;shoes in the rain;cheap phones|saturated holds as much as it can; soaked means very wet|saturated 是饱和的；soaked 是湿透的|acidic=sourness doesn't stop salt dissolving, soak shoes or fill a market=acidic 是酸性的;insoluble=a solution isn't insoluble, and shoes and markets don't dissolve=insoluble 是不溶的|a saturated solution · saturated with|*saturate* gives *saturation*|*saturate* 派生 *saturation*
      insoluble|sand that sinks;oil on top;a puzzle|insoluble can't dissolve or can't be solved; soluble can dissolve|insoluble 是不溶的；soluble 是可溶的|acidic=sand and oil aren't sour, and a puzzle isn't acidic=acidic 是酸性的;saturated=a saturated solution already holds a solute, which isn't sand sinking=saturated 是饱和的|insoluble in water · an insoluble problem|*in-* + *soluble*|*in-* 加 *soluble*
      decomposition|leaves into soil;worms and food waste;heat and chemicals|decomposition is breaking down; composition is what something is made of|decomposition 是分解；composition 是组成|Litmus/litmus=a dye doesn't turn leaves into soil or break down chemicals=litmus 是石蕊;Solute/solute=a dissolved substance doesn't turn leaves into soil=solute 是溶质|the decomposition of · speed up decomposition|*decompose* gives *decomposition*|*decompose* 派生 *decomposition*
    `,
  },
});

/** topics are the word topics of chemicals. */
export const topics: readonly TopicDef[] = [elements, reacting].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [elements, reacting].map((v) => v.batch);
