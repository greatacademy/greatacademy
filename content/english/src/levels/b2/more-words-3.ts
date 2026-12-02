// More words of B2, third part: words of measures, charts, feelings and music from the Ministry of Education's senior
// selective list (curriculum §16.5) that no level taught, in topics placed in the B2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const measure = vocabularyTopic({
  id: "b2-words-measuring",
  title: t("Measuring", "测量"),
  summary: t(
    "Centimetres, millimetres and inches; angles and depth; sums, quantities, capacity and duration.",
    "厘米、毫米和英寸；角度和深度；总和、数量、容量和时长。",
  ),
  intro: t(
    "The pool has a **depth** of two metres, which is about 79 **inches**. The stadium has a **capacity** of 80,000, the **duration** of the match is 90 minutes, and a right **angle** is 90 degrees. These words help you say how long, how deep, how much and how many.",
    "游泳池 **depth**（深度）两米，约 79 **inches**（英寸）。体育场 **capacity**（容量）八万人，比赛 **duration**（时长）90 分钟，直 **angle**（角）是 90 度。这些词帮你说出多长、多深、多少。",
  ),
  prerequisites: ["b2-words-quantity"],
  words: [
    word(
      "centimetre centimeter centimetres centimeters",
      "a unit for measuring length; there are 100 centimetres in a metre",
      "厘米",
      "There are 100 {centimetres} in a metre.|millimetres inches | She is 160 {centimeters} tall.|millimeters angles | A {centimetre} is ten millimetres.|depth angle",
      "millimetre angle",
    ),
    word(
      "millimetre millimeter millimetres millimeters",
      "a unit for measuring length; a metre is a thousand of them",
      "毫米",
      "There are ten {millimetres} in a centimetre.|inches angles | Fifty {millimeters} of rain fell in one day.|angles depths | An ant is about 5 {millimetres} long.|angles depths",
      "inch angle",
    ),
    word(
      "inch inches",
      "a unit for measuring length, about 2.5 centimetres; a foot is 12 of them",
      "英寸",
      "A foot is 12 {inches}.|centimetres millimetres | He's six feet two {inches} tall.|centimetres angles | The TV screen is 55 {inches} from corner to corner.|angles depths",
      "angle depth",
    ),
    word(
      "angle angles",
      "the space between two lines that meet, measured in degrees; a way of looking at something",
      "角；角度",
      "A right {angle} is 90 degrees.|inch depth | The two roads meet at an {angle} of 45 degrees.|inch sum | Let's look at the problem from a different {angle}.|inch quantity",
      "inch depth",
    ),
    word(
      "depth depths",
      "how deep something is",
      "深度",
      "The {depth} of the lake is 30 meters.|angle inch | Measure the {depth} of the water before you dive.|angle sum | In the {depths} of the ocean, there is no light.|angles sums",
      "angle sum",
    ),
    word(
      "sum sums",
      "the number you get by adding numbers together; an amount of money",
      "总和；金额；算术",
      "The {sum} of 4 and 5 is 9.|angle depth | He paid a large {sum} of money for the old house.|angle depth | Children do {sums} in maths class.|angles depths",
      "angle depth",
    ),
    word(
      "quantity quantities",
      "an amount or a number of something",
      "数量",
      "We bought a large {quantity} of rice for the winter.|angle depth | Quality is more important than {quantity}.|depth capacity | The factory makes cars in huge {quantities}.|angles depths",
      "angle depth",
    ),
    word(
      "capacity capacities",
      "the amount that something can hold; the ability to do something",
      "容量；能力",
      "The stadium has a {capacity} of 80,000 people.|depth angle | This bottle has a {capacity} of one liter.|duration angle | Children have a great {capacity} to learn languages.|depth sum",
      "depth angle",
    ),
    word(
      "duration",
      "how long something lasts",
      "持续时间",
      "The {duration} of the flight is three hours.|capacity depth | Please stay in your seats for the {duration} of the show.|capacity depth | The {duration} of the course is two years.|capacity angle",
      "capacity depth",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *centimetre* is a hundredth of a metre, a *millimetre* a thousandth, and an *inch* about 2.5 centimetres. An *angle* is measured in degrees, and *depth* is how deep something is.",
        "*centimetre* 是百分之一米，*millimetre* 是千分之一米，*inch* 约 2.5 厘米。*angle* 用度来量，*depth* 是深度。",
      ),
      meaning: t(
        "A *sum* is numbers added together, or an amount of money. A *quantity* is how much there is, *capacity* is how much something can hold, and *duration* is how long something lasts.",
        "*sum* 是总和或一笔钱。*quantity* 是数量，*capacity* 是能装多少，*duration* 是持续多久。",
      ),
      spell: t(
        "*Centimetre* and *millimetre* are British, *centimeter* and *millimeter* American. *Depth* comes from *deep*, and *duration* from *during*.",
        "*centimetre*、*millimetre* 是英式，*centimeter*、*millimeter* 是美式。*depth* 来自 *deep*，*duration* 来自 *during*。",
      ),
    },
    notes: `
      centimetre|100 in a metre;160 tall;ten millimetres|a centimetre is a hundredth of a metre; a millimetre is ten times smaller|centimetre 是厘米；millimetre 是毫米|millimetres/millimeters/millimetre=a millimetre is a thousandth of a metre, so a metre has 1,000 of them and a person isn't 160 of them tall=millimetre 是毫米;inches=an inch is about 2.5 centimetres, so a metre has about 39 of them=inch 是英寸;angles/angle=an angle is measured in degrees, not used for height=angle 是角;depth=depth is how deep something is, not a unit=depth 是深度|160 centimetres tall · 15 cm|*centimetre* is British and *centimeter* American, written *cm*|*centimetre* 是英式，*centimeter* 是美式，缩写 *cm*
      millimetre|ten in a centimetre;50 of rain in a day;an ant|a millimetre is a thousandth of a metre; an inch is about 25 millimetres|millimetre 是毫米；inch 是英寸|inches/inch=an inch is bigger than a centimetre, so a centimetre can't have ten of them=inch 是英寸;angles/angle=an angle is measured in degrees, not length=angle 是角;depths=depth is how deep something is, not a unit of rain=depth 是深度|50 millimetres of rain · 5 mm|*millimetre* is written *mm*: *milli-* means a thousandth|*millimetre* 缩写 *mm*，*milli-* 表示千分之一
      inch|12 in a foot;six feet two;a TV screen|an inch is about 2.5 centimetres, used in America and Britain; a centimetre is smaller|inch 是英寸；centimetre 是厘米|centimetres=feet are divided into inches, not centimetres=centimetre 属于公制;millimetres=a foot is about 300 millimetres, not 12=millimetre 是毫米;angles/angle=an angle is measured in degrees, not how tall someone is=angle 是角;depths/depth=depth is how deep something is, not the size of a screen=depth 是深度|six inches long · inch by inch|*inch* rhymes with *pinch*, and its plural is *inches*|*inch* 复数是 *inches*
      angle|90 degrees;two roads at 45 degrees;a different way of looking|an angle is the space between two lines, measured in degrees; an inch is a measure of length|angle 是角；inch 是英寸|inch=an inch measures length, not degrees=inch 是长度单位;depth=depth is how deep something is, not the space between two lines=depth 是深度;sum=a sum is numbers added, not a meeting of roads=sum 是总和;quantity=a quantity is an amount, and you don't look from a quantity=quantity 是数量|a right angle · from a different angle|*angle* has g: don't mix it up with *ankle*|*angle* 有 g，别和 *ankle* 混淆
      depth|30 meters in a lake;before you dive;no light in the ocean|depth is how deep something is; an angle is measured in degrees|depth 是深度；angle 是角|angle/angles=an angle is measured in degrees, not how deep water is=angle 是角;inch=an inch is a unit, not how deep a lake is=inch 是英寸;sum/sums=a sum is numbers added together, not deep water=sum 是总和|the depth of · in depth|*depth* is the noun of *deep*: deep → depth|*depth* 是 *deep* 的名词
      sum|4 and 5;money for an old house;children in maths class|a sum is the number you get by adding, or an amount of money; a quantity is how much there is|sum 是总和、金额；quantity 是数量|angle/angles=an angle is between two lines, not the answer when you add=angle 是角;depth/depths=depth is how deep something is, not money you pay=depth 是深度|the sum of · a large sum of money|*sum* sounds like *some*|*sum* 和 *some* 同音
      quantity|rice for winter;quality matters more;cars in huge numbers|a quantity is an amount or number; quality is how good something is|quantity 是数量；quality 是质量|angle/angles=an angle is between two lines, not an amount of rice=angle 是角;depth/depths=depth is how deep something is, not how many cars=depth 是深度;capacity=capacity is how much something can hold, and we say *quality, not quantity*=capacity 是容量|a large quantity of · quality and quantity|*quantity* has qu and ends in -ity: QUAN · ti · ty|*quantity* 以 -ity 结尾
      capacity|a stadium of 80,000;a bottle of one liter;children learning languages|capacity is how much something can hold, or the ability to do something; quantity is how much there is|capacity 是容量、能力；quantity 是数量|depth=depth is how deep something is, not how many people fit=depth 是深度;angle=an angle is measured in degrees, not liters=angle 是角;duration=duration is how long something lasts, not how much a bottle holds=duration 是时长;sum=a sum is numbers added, not an ability to learn=sum 是总和|full to capacity · the capacity to|*capacity* has c twice: ca · PA · ci · ty|*capacity* 有两个 c
      duration|a three-hour flight;staying seated for the show;a two-year course|duration is how long something lasts; capacity is how much it can hold|duration 是持续时间；capacity 是容量|capacity=capacity is how much something holds, not how long a flight lasts=capacity 是容量;depth=depth is how deep something is, not hours or years=depth 是深度;angle=an angle is in degrees, not years=angle 是角|the duration of · for the duration|*duration* comes from *during*: du · RAY · tion|*duration* 来自 *during*
    `,
  },
});

const chart = vocabularyTopic({
  id: "b2-words-charts-ranks-and-stages",
  title: t("Charts, Ranks and Stages", "图表、排名和阶段"),
  summary: t(
    "Charts and ratings; ranks and multiples; weekly and monthly; phases, pace and variation.",
    "图表和评分；排名和倍数；每周和每月；阶段、速度和变化。",
  ),
  intro: t(
    "The **chart** shows our **monthly** sales: they grew at a steady **pace** in the first **phase**, with little **variation**. Our shop is **ranked** third in the city, and it has a **rating** of 4.5 stars. These words help you read and talk about numbers that change.",
    "这张 **chart**（图表）显示我们的 **monthly**（每月）销量：第一 **phase**（阶段）以稳定的 **pace**（速度）增长，**variation**（变化）很小。我们的店在全市 **ranked**（排名）第三，**rating**（评分）4.5 星。这些词帮你读懂并谈论变化的数字。",
  ),
  prerequisites: ["b2-words-measuring"],
  words: [
    word(
      "chart charts",
      "a picture that shows information as lines or bars; a list of the most popular songs",
      "图表；排行榜",
      "This {chart} shows how prices rose last year.|pace phase | The song was number one in the {charts} for ten weeks.|phases paces | Look at the bar {chart} on page 12.|pace rank",
      "pace phase",
    ),
    word(
      "multiple multiples",
      "many; a number that another number goes into exactly",
      "多个的；倍数",
      "12 is a {multiple} of 3 and 4.|phase rating | The car crash caused {multiple} injuries to the driver.|weekly monthly | In a {multiple}-choice test, you choose one answer from four.|weekly monthly",
      "weekly monthly",
    ),
    word(
      "monthly",
      "happening once a month",
      "每月的；每月一次",
      "The magazine comes out {monthly}, twelve times a year.|weekly multiple | My {monthly} pay comes on the 1st of every month.|weekly multiple | We have a {monthly} meeting on the last Friday of each month.|weekly multiple",
      "weekly multiple",
    ),
    word(
      "weekly",
      "happening once a week",
      "每周的；每周一次",
      "The newspaper comes out {weekly}, every Thursday.|monthly multiple | We have a {weekly} test every Friday.|monthly multiple | I get {weekly} pocket money: 20 yuan every Saturday.|monthly multiple",
      "monthly multiple",
    ),
    word(
      "phase phases",
      "a stage in a process of change",
      "阶段",
      "The first {phase} of the project is finished.|pace chart | The moon goes through {phases}: new, half and full.|charts ranks | Teenagers often go through a difficult {phase}.|pace rank",
      "pace chart",
    ),
    word(
      "pace paces",
      "the speed at which someone moves or something happens; one step",
      "速度；步伐",
      "She ran at a steady {pace} and won the race.|phase chart | Life in the city moves at a fast {pace}.|phase rank | Take three {paces} forward.|phases charts",
      "phase rank",
    ),
    word(
      "rank ranks ranked ranking",
      "a position in an order or in an army; to give something a position in an order",
      "等级；排名",
      "Our university is {ranked} tenth in the country.|paced charted | A general has a higher {rank} than a captain.|pace phase | She rose through the {ranks} to become head of the company.|phases paces",
      "pace phase",
    ),
    word(
      "rating ratings",
      "a score that shows how good or popular something is",
      "评分；收视率",
      "The film has a {rating} of 4 out of 5 stars.|rank phase | The hotel got good {ratings} from its guests.|paces phases | The TV show's {ratings} fell, so it was stopped.|phases paces",
      "rank phase",
    ),
    word(
      "variation variations",
      "a change, or a slightly different form of something",
      "变化；变体",
      "There is little {variation} in the weather here: it's warm all year.|rank pace | This dish is a {variation} on a traditional recipe.|rank chart | Prices show wide {variations} from shop to shop.|ranks phases",
      "rank pace",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *chart* shows information as a picture, or lists the most popular songs. A *rank* is a position in an order, and a *rating* is a score. A *multiple* of 3 is a number 3 goes into, and *multiple* also means many.",
        "*chart* 是图表或排行榜。*rank* 是排名，*rating* 是评分。*multiple* 是倍数，也表示多个的。",
      ),
      meaning: t(
        "*Weekly* means once a week and *monthly* once a month. A *phase* is a stage of change, *pace* is speed, and a *variation* is a change or a slightly different form.",
        "*weekly* 是每周一次，*monthly* 是每月一次。*phase* 是阶段，*pace* 是速度，*variation* 是变化或变体。",
      ),
      spell: t(
        "*Phase* has ph said f, *pace* rhymes with *race*, and *variation* comes from *vary*.",
        "*phase* 的 ph 读 f，*pace* 和 *race* 押韵，*variation* 来自 *vary*。",
      ),
    },
    notes: `
      chart|prices last year;a song at number one;bars on page 12|a chart shows information as a picture, or lists popular songs; a phase is a stage|chart 是图表、排行榜；phase 是阶段|pace/paces=pace is how fast you move, not a picture of prices=pace 是速度;phase/phases=a phase is a stage of change, not a list of songs=phase 是阶段;rank=a rank is a position, not a picture with bars=rank 是等级|a bar chart · top of the charts|*chart* has ch said as in *chair*|*chart* 的 ch 读音同 *chair*
      multiple|12 and 3;a car crash;a test with four answers|multiple means many, and a multiple of a number can be divided by it; weekly means once a week|multiple 是多个的、倍数；weekly 是每周的|phase=a phase is a stage, and 12 is not a stage of 3=phase 是阶段;rating=a rating is a score, not a number 3 goes into=rating 是评分;weekly=*weekly* means once a week, not many=weekly 是每周的;monthly=*monthly* means once a month, not many=monthly 是每月的|multiple choice · a multiple of|*multiple* comes from *multi-*, many: MUL · ti · ple|*multiple* 的 *multi-* 表示“多”
      monthly|twelve times a year;pay on the 1st;the last Friday of each month|monthly means once a month; weekly means once a week|monthly 是每月的；weekly 是每周的|weekly=weekly means once a week, which is 52 times a year, not 12=weekly 是每周的;multiple=multiple means many, not once a month=multiple 是多个的|a monthly magazine · paid monthly|*monthly* is *month* + -ly, and works as an adjective and an adverb|*monthly* 既是形容词也是副词
      weekly|every Thursday;every Friday;20 yuan every Saturday|weekly means once a week; monthly means once a month|weekly 是每周的；monthly 是每月的|monthly=monthly means once a month, but this happens every Thursday, Friday or Saturday=monthly 是每月的;multiple=multiple means many, not once a week=multiple 是多个的|a weekly test · twice weekly|*weekly* is *week* + -ly|*weekly* 是 *week* 加 -ly
      phase|the first part of a project;the moon new, half and full;teenagers|a phase is a stage in a process; pace is speed|phase 是阶段；pace 是速度|pace=pace is how fast you go, not one stage of a project=pace 是速度;chart/charts=a chart is a picture of information, not a stage of the moon=chart 是图表;ranks/rank=a rank is a position in an order, not a stage you go through=rank 是等级|the first phase · go through a phase|*phase* has ph said f: FAYZ|*phase* 的 ph 读 f
      pace|running steadily;fast city life;three steps forward|pace is speed, or one step; a phase is a stage|pace 是速度、步伐；phase 是阶段|phase/phases=a phase is a stage of change, not how fast you run or a step=phase 是阶段;chart/charts=a chart is a picture, and you can't take three charts forward=chart 是图表;rank=a rank is a position, not speed=rank 是等级|at a fast pace · keep pace with|*pace* rhymes with *race*|*pace* 和 *race* 押韵
      rank|tenth in the country;a general and a captain;becoming head of a company|a rank is a position in an order; a rating is a score|rank 是等级、排名；rating 是评分|paced=*paced tenth* gives no place in an order=pace 作动词是踱步;charted=*charted tenth* gives no place either=chart 作动词是绘制图表;pace/paces=pace is speed, and a general is not faster than a captain=pace 是速度;phase/phases=a phase is a stage of change, not a position=phase 是阶段|ranked first · high rank|*rank* rhymes with *bank*|*rank* 和 *bank* 押韵
      rating|4 out of 5 stars;guests liking a hotel;a TV show stopped|a rating is a score for how good or popular something is; a rank is a position|rating 是评分、收视率；rank 是排名|rank=a rank is a place in an order, not a score in stars=rank 是排名;phase/phases=a phase is a stage, not a score=phase 是阶段;paces=paces are steps, not what guests give=pace 是步伐|a high rating · TV ratings|*rating* comes from *rate*|*rating* 来自 *rate*
      variation|warm all year;a dish from a traditional recipe;prices from shop to shop|a variation is a change or a slightly different form; a phase is one stage|variation 是变化、变体；phase 是阶段|rank/ranks=a rank is a position, not a change in weather=rank 是等级;pace=pace is speed, and weather that stays warm has no pace=pace 是速度;chart=a chart is a picture of information, not a new form of a dish=chart 是图表;phases=phases are stages, and prices don't go through stages from shop to shop=phase 是阶段|a variation on · wide variation|*variation* comes from *vary*|*variation* 来自 *vary*
    `,
  },
});

const annoy = vocabularyTopic({
  id: "b2-words-annoyance-surprise-and-fear",
  title: t("Annoyance, Surprise and Fear", "烦恼、惊讶和恐惧"),
  summary: t(
    "Annoy, bother and disturb; amuse and astonish; envy; panic, scream and weep.",
    "使恼怒、烦扰和打扰；逗乐和使惊讶；嫉妒；惊慌、尖叫和哭泣。",
  ),
  intro: t(
    "The noise next door **disturbed** me and the late bus **annoyed** me, but the magician **astonished** everyone and the clown **amused** the children. When the fire alarm rang, nobody **panicked**; one girl **screamed**, and later she **wept** with relief. These words help you say how things make people feel.",
    "隔壁的噪音 **disturbed**（打扰）了我，迟到的公交车让我 **annoyed**（恼火），但魔术师让大家 **astonished**（惊讶），小丑 **amused**（逗乐）了孩子们。火警响时，没人 **panicked**（惊慌）；一个女孩 **screamed**（尖叫），后来松了口气 **wept**（哭了）。这些词帮你说出事情给人的感受。",
  ),
  prerequisites: ["b2-words-strong-feelings"],
  words: [
    word(
      "annoy annoys annoying",
      "to make someone a little angry",
      "使恼怒",
      "It {annoys} me when people talk during a film.|amuses pleases | My little brother keeps {annoying} me when I'm trying to study.|comforting weeping | It's {annoying} when the bus is late again.|amusing astonishing",
      "amuse please",
    ),
    word(
      "amuse amuses amused amusing",
      "to make someone laugh or smile",
      "逗乐；使发笑",
      "The clown {amused} the children with funny tricks.|annoyed disturbed | Funny films always {amuse} me, and I laugh a lot.|annoy bother | I was {amused} by the cat chasing its own tail.|panicked envied",
      "annoy bother",
    ),
    word(
      "astonish astonishes astonished astonishing",
      "to surprise someone very much",
      "使惊讶",
      "I was {astonished}: I couldn't believe my eyes.|bored annoyed | It {astonishes} me that a small ant can carry so much.|bores annoys | The magician {astonished} the crowd by making a car disappear.|bored annoyed",
      "bore annoy",
    ),
    word(
      "bother bothers bothered bothering",
      "to annoy or worry someone; to make the effort to do something",
      "烦扰；费心",
      "Sorry to {bother} you, but could you help me?|amuse astonish | Does the noise {bother} you? I can turn it down.|amuse astonish | He didn't even {bother} to say thank you.|amuse panic",
      "amuse astonish",
    ),
    word(
      "disturb disturbs disturbed disturbing",
      "to interrupt someone; to make someone worried or upset",
      "打扰；使不安",
      "Please don't {disturb} me: I'm working.|amuse astonish | The noise {disturbed} the sleeping baby.|amused astonished | Some scenes in the film may {disturb} young children.|amuse envy",
      "amuse envy",
    ),
    word(
      "envy envies envied",
      "the feeling of wanting what someone else has; to feel this",
      "嫉妒；羡慕",
      "I {envy} you: you get to travel all over the world.|amuse disturb | She looked with {envy} at her friend's new phone.|panic mercy | He was green with {envy} when his brother won the prize.|panic mercy",
      "panic mercy",
    ),
    word(
      "panic panics panicked panicking",
      "sudden strong fear that stops you thinking clearly; to feel this",
      "惊慌；恐慌",
      "Don't {panic}! Walk slowly to the exit.|envy amuse | When the fire started, people {panicked} and ran.|envied amused | She felt a moment of {panic} when she couldn't find her passport.|envy mercy",
      "envy amuse",
    ),
    word(
      "scream screams screamed screaming",
      "to give a loud, high cry; a cry like this",
      "尖叫",
      "She {screamed} when she saw the snake.|amused envied | Fans {scream} when their favorite singer comes on stage.|envy bother | I heard a loud {scream} from the next room.|mercy envy",
      "envy bother",
    ),
    word(
      "weep weeps wept weeping",
      "to cry, with tears",
      "哭泣",
      "She {wept} when she heard that her grandfather had died.|amused envied | He sat alone and {wept} quietly.|screamed panicked | Don't {weep}: everything will be all right.|envy amuse",
      "amuse envy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *annoy* someone is to make them a little angry, to *bother* them is to annoy or worry them, and to *disturb* them is to interrupt them. To *amuse* is to make someone laugh, and to *astonish* is to surprise them very much.",
        "*annoy* 是使人恼火，*bother* 是烦扰，*disturb* 是打扰。*amuse* 是逗乐，*astonish* 是使人非常惊讶。",
      ),
      meaning: t(
        "*Envy* is wanting what someone else has. *Panic* is sudden fear that stops you thinking, to *scream* is to cry out loudly, and to *weep* is to cry with tears.",
        "*envy* 是嫉妒、羡慕。*panic* 是让人无法思考的突然恐慌，*scream* 是大声尖叫，*weep* 是流泪哭泣。",
      ),
      spell: t(
        "*Annoy* has a double n, *panic* becomes *panicked*, and *weep* becomes *wept*.",
        "*annoy* 有两个 n，*panic* 过去式是 *panicked*，*weep* 过去式是 *wept*。",
      ),
    },
    notes: `
      annoy|people talking in a film;a brother when you study;a late bus again|to annoy is to make someone a little angry; to amuse is to make someone laugh|annoy 是使恼怒；amuse 是逗乐|amuses/amusing/amuse=being amused is laughing, but talking in a film and a late bus are not funny=amuse 是逗乐;pleases/please=to please is to make happy, not a little angry=please 是使高兴;comforting=comforting is making someone feel better, not stopping them studying=comfort 是安慰;weeping=weeping is crying, and *keep weeping me* is not English=weep 是哭泣;astonishing=being astonished is great surprise, but a bus late *again* is no surprise=astonish 是使惊讶|annoyed with · an annoying noise|*annoy* has a double n and oy as in *boy*|*annoy* 有两个 n
      amuse|a clown with funny tricks;films that make you laugh;a cat chasing its tail|to amuse is to make someone laugh or smile; to annoy is to make them angry|amuse 是逗乐；annoy 是使恼怒|annoyed/annoy=you don't laugh at what annoys you, and a clown tries to make children laugh=annoy 是使恼怒;disturbed=a clown's funny tricks don't upset children=disturb 是打扰;bother=what bothers you makes you worry, not laugh=bother 是烦扰;panicked=a cat chasing its tail is funny, not frightening=panic 是惊慌;envied=you don't envy a cat for chasing its tail=envy 是嫉妒|amused by · an amusing story|*amuse* gives *amusement*, as in *an amusement park*|*amuse* 的名词是 *amusement*
      astonish|not believing your eyes;an ant carrying so much;a magician making a car disappear|to astonish is to surprise very much; to bore is to make someone tired of something dull|astonish 是使惊讶；bore 是使厌烦|bored/bores/bore=being bored is feeling dull, but something you can't believe is not dull=bore 是使厌烦;annoyed/annoys/annoy=being annoyed is a little angry, not very surprised=annoy 是使恼怒|astonished to see · an astonishing result|*astonish* ends in -ish, like *finish*|*astonish* 以 -ish 结尾
      bother|asking for help politely;noise you can turn down;not saying thank you|to bother is to annoy or worry someone, or to make the effort; to amuse is to make someone laugh|bother 是烦扰、费心；amuse 是逗乐|amuse=you don't say sorry for amusing someone, and noise you turn down isn't funny=amuse 是逗乐;astonish=you don't say sorry to astonish someone when asking for help=astonish 是使惊讶;panic=*didn't panic to say* is not English=panic 是惊慌|sorry to bother you · don't bother|*bother* has o as in *hot*: BOTH · er|*bother* 的 o 读音同 *hot*
      disturb|working;a sleeping baby;scenes in a film|to disturb is to interrupt someone or make them worried; to amuse is to make them laugh|disturb 是打扰；amuse 是逗乐|amuse/amused=amusing makes people laugh, and nobody minds being amused=amuse 是逗乐;astonish/astonished=astonishing is surprising, not waking a baby=astonish 是使惊讶;envy=to envy is to want what someone else has, not to upset children=envy 是嫉妒|do not disturb · disturb someone|*disturb* has ur: dis · TURB|*disturb* 读 dis · TURB
      envy|someone travelling the world;a friend's new phone;a brother winning a prize|envy is wanting what someone else has; panic is sudden great fear|envy 是嫉妒、羡慕；panic 是恐慌|amuse=you don't amuse someone because they travel=amuse 是逗乐;disturb=to disturb is to interrupt, not to wish you had someone's life=disturb 是打扰;panic=panic is sudden fear, not wanting a friend's phone=panic 是惊慌;mercy=mercy is kindness to someone you could hurt, not wanting what they have=mercy 是仁慈|green with envy · I envy you|*envy* gives *envious*|*envy* 的形容词是 *envious*
      panic|walking slowly to the exit;a fire;a lost passport|panic is sudden great fear; envy is wanting what others have|panic 是惊慌；envy 是嫉妒|envy/envied=envy is wanting what someone has, not fear in a fire=envy 是嫉妒;amuse/amused=people don't laugh when a fire starts=amuse 是逗乐;mercy=mercy is kindness, not the fear of losing a passport=mercy 是仁慈|don't panic · in a panic|*panic* adds k before -ed: *panicked*|*panic* 的过去式是 *panicked*，要加 k
      scream|seeing a snake;fans and a singer;a loud sound from the next room|to scream is to give a loud high cry; to weep is to cry with tears|scream 是尖叫；weep 是哭泣|amused=nobody laughs when they see a snake=amuse 是逗乐，看到蛇不会笑;envied=nobody envies a snake=envy 是嫉妒，没人嫉妒蛇;envy=envy is a feeling, and you can't hear it from the next room=envy 是嫉妒;bother=fans don't bother when a singer comes on=bother 是烦扰;mercy=mercy is kindness, not a loud sound=mercy 是仁慈|scream for help · a loud scream|*scream* has ea said like *ee*: it rhymes with *dream*|*scream* 和 *dream* 押韵
      weep|a grandfather's death;sitting alone quietly;everything being all right|to weep is to cry with tears; to scream is to cry out loudly|weep 是哭泣；scream 是尖叫|amused/amuse=being amused is laughing, not crying at sad news=amuse 是逗乐;envied/envy=envy is wanting what someone has, not crying=envy 是嫉妒;screamed=a scream is loud, not quiet=scream 很大声;panicked=panic is sudden fear, not crying quietly alone=panic 是惊慌|weep for · weep with joy|*weep* has the past *wept*, like *sleep* and *slept*|*weep* 过去式是 *wept*，和 *sleep*、*slept* 一样
    `,
  },
});

const heart = vocabularyTopic({
  id: "b2-words-love-sorrow-and-sympathy",
  title: t("Love, Sorrow and Sympathy", "爱、悲伤和同情"),
  summary: t(
    "Fond, adorable and awesome; passion; greedy and mercy; sorrow, sympathy and tension.",
    "喜爱的、可爱的和极好的；激情；贪婪和仁慈；悲伤、同情和紧张。",
  ),
  intro: t(
    "Grandma was very **fond** of her **adorable** cat, and when it died she felt deep **sorrow**. We sent her a card to show our **sympathy**. Music is her **passion**, and playing the piano helps her forget the **tension** of the day. These words help you talk about love, sadness and kindness.",
    "奶奶很 **fond**（喜爱）她那只 **adorable**（可爱）的猫，猫死了，她非常 **sorrow**（悲伤）。我们寄去卡片表示 **sympathy**（同情）。音乐是她的 **passion**（热爱），弹钢琴帮她忘掉一天的 **tension**（紧张）。这些词帮你谈论爱、悲伤和善意。",
  ),
  prerequisites: ["b2-words-annoyance-surprise-and-fear"],
  words: [
    word(
      "adorable",
      "very sweet and lovely",
      "可爱的",
      "What an {adorable} puppy! I want to hold it.|greedy fond | The baby has {adorable} little hands.|greedy fond | Everyone says the panda cub is {adorable}.|greedy fond",
      "greedy fond",
    ),
    word(
      "awesome",
      "very impressive; very good",
      "令人惊叹的；极好的",
      "The view from the top of the mountain was {awesome}.|greedy fond | That was an {awesome} concert: the best I've ever seen!|greedy adorable | Thanks for the gift: it's {awesome}!|greedy fond",
      "greedy fond",
    ),
    word(
      "fond fonder fondest",
      "liking someone or something very much (followed by of); showing love",
      "喜爱的",
      "I'm very {fond} of my grandmother.|greedy awesome | She is {fond} of cats and has three of them.|greedy adorable | I have {fond} memories of my first school.|greedy adorable",
      "greedy awesome",
    ),
    word(
      "greedy greedier greediest",
      "wanting more food, money or things than you need",
      "贪婪的；贪吃的",
      "Don't be {greedy}: leave some cake for the others.|fond adorable | The {greedy} king wanted all the gold in the land.|fond awesome | He's so {greedy} that he ate all ten dumplings himself.|fond adorable",
      "fond adorable",
    ),
    word(
      "mercy",
      "kindness to someone you could punish or hurt",
      "仁慈；宽恕",
      "The king showed {mercy} and let the prisoner go.|envy panic | They begged for {mercy}, and the soldiers didn't hurt them.|envy tension | The boat was at the {mercy} of the storm.|envy passion",
      "envy panic",
    ),
    word(
      "passion passions",
      "a very strong feeling, especially of love or interest",
      "激情；热爱",
      "Music is her {passion}: she plays the piano every day.|mercy sorrow | He spoke with {passion} about saving the environment.|mercy sorrow | Football is a {passion} for millions of fans.|mercy tension",
      "mercy sorrow",
    ),
    word(
      "sorrow sorrows",
      "great sadness",
      "悲伤",
      "She felt deep {sorrow} when her dog died.|passion tension | We share your {sorrow} at this sad time.|passion mercy | His face was full of {sorrow} after the bad news.|passion mercy",
      "passion tension",
    ),
    word(
      "sympathy sympathies",
      "the feeling of being sorry for someone who is sad or in trouble",
      "同情",
      "I have a lot of {sympathy} for people who lost their homes.|envy passion | We sent a card to show our {sympathy} after her father died.|envy passion | He felt no {sympathy} for the thief.|passion tension",
      "envy passion",
    ),
    word(
      "tension tensions",
      "a feeling of worry; a bad feeling between people or countries",
      "紧张；紧张关系",
      "There was {tension} in the room before the exam results came out.|mercy sympathy | Exercise helps to reduce {tension}.|sympathy passion | {Tensions} between the two countries are growing.|Mercies Passions",
      "mercy sympathy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Fond of* means liking very much, *adorable* means sweet and lovely, and *awesome* means very impressive or very good. *Greedy* means wanting more than you need.",
        "*fond of* 是喜爱，*adorable* 是可爱的，*awesome* 是令人惊叹、极好的。*greedy* 是贪婪的。",
      ),
      meaning: t(
        "*Passion* is a strong feeling of love or interest, and *sorrow* is great sadness. *Sympathy* is feeling sorry for someone in trouble, *mercy* is kindness to someone you could hurt, and *tension* is worry or bad feeling between people.",
        "*passion* 是激情、热爱，*sorrow* 是悲伤。*sympathy* 是同情，*mercy* 是仁慈，*tension* 是紧张或紧张关系。",
      ),
      spell: t(
        "*Sorrow* has a double r, *passion* a double s, and *sympathy* a y twice.",
        "*sorrow* 有两个 r，*passion* 有两个 s，*sympathy* 有两个 y。",
      ),
    },
    notes: `
      adorable|a puppy to hold;a baby's little hands;a panda cub|adorable means very sweet and lovely; greedy means wanting too much|adorable 是可爱的；greedy 是贪婪的|greedy=greedy means wanting too much, and nobody wants to hold a greedy puppy=greedy 是贪婪的;fond=*fond* needs *of* after it to mean liking=fond 要和 of 连用|an adorable baby · look adorable|*adorable* comes from *adore*: to love very much|*adorable* 来自 *adore*（非常喜爱）
      awesome|a view from a mountain;the best concert;a gift|awesome means very impressive or very good; greedy means wanting too much|awesome 是极好的、令人惊叹的；greedy 是贪婪的|greedy=greedy describes a person who wants too much, not a view or a concert=greedy 是贪婪的;fond=*fond* means liking, and it needs *of* after it=fond 是喜爱的;adorable=adorable means sweet and small, not the best concert ever=adorable 是可爱的|an awesome view · that's awesome|*awesome* is *awe* + *some*|*awesome* 是 *awe* 加 *some*
      fond|a grandmother;three cats;memories of a first school|*fond of* means liking very much; greedy means wanting too much|fond of 是喜爱；greedy 是贪婪的|greedy=greedy means wanting too much, and *greedy of* is not English=greedy 是贪婪的;awesome=awesome means very impressive, and *awesome of* is not English=awesome 是极好的;adorable=*adorable of* is not English, and memories are not adorable=adorable 是可爱的|fond of · fond memories|*fond* rhymes with *pond*|*fond* 和 *pond* 押韵
      greedy|leaving cake for others;a king wanting all the gold;eating all ten dumplings|greedy means wanting more than you need; generous means happy to give|greedy 是贪婪的；generous 是慷慨的|fond=*fond* needs *of*, and liking is not taking all the cake=fond 是喜爱的;adorable=adorable means sweet, not eating all the dumplings=adorable 是可爱的;awesome=awesome means very impressive, not wanting all the gold=awesome 是极好的|greedy for · don't be greedy|*greedy* comes from *greed*, with a double e|*greedy* 有两个 e
      mercy|a king letting a prisoner go;begging soldiers;a boat in a storm|mercy is kindness to someone you could punish; envy is wanting what others have|mercy 是仁慈；envy 是嫉妒|envy=envy is wanting what someone has, not letting a prisoner go=envy 是嫉妒;panic=panic is sudden fear, and you don't show panic by letting someone go=panic 是惊慌;tension=tension is a feeling of worry, and you don't beg for it=tension 是紧张;passion=*at the passion of the storm* is not English=passion 是激情|show mercy · at the mercy of|*mercy* has er said like *ur*: MUR · see|*mercy* 读 MUR · see
      passion|playing the piano every day;speaking about the environment;millions of football fans|passion is a very strong feeling of love or interest; sorrow is great sadness|passion 是激情、热爱；sorrow 是悲伤|mercy=mercy is kindness to someone you could hurt, not a love of music=mercy 是仁慈;sorrow=sorrow is sadness, not why she plays every day=sorrow 是悲伤;tension=tension is worry, not why fans love football=tension 是紧张|a passion for · with passion|*passion* has a double s and ends in -ion|*passion* 有两个 s
      sorrow|a dog dying;a sad time;bad news|sorrow is great sadness; passion is strong love or interest|sorrow 是悲伤；passion 是激情|passion=passion is strong love or interest, not what you feel when a dog dies=passion 是激情;tension=tension is worry before something happens, not sadness after a death=tension 是紧张;mercy=mercy is kindness to someone you could hurt, not sadness you share=mercy 是仁慈|deep sorrow · joy and sorrow|*sorrow* has a double r and ends in -ow|*sorrow* 有两个 r，以 -ow 结尾
      sympathy|people who lost homes;a card after a death;a thief|sympathy is feeling sorry for someone in trouble; envy is wanting what others have|sympathy 是同情；envy 是嫉妒|envy=you don't envy people who lost their homes=envy 是嫉妒;passion=passion is strong love or interest, not feeling sorry for someone=passion 是激情;tension=tension is worry, not being sorry for a thief=tension 是紧张|have sympathy for · show sympathy|*sympathy* has y twice: SIM · pa · thy|*sympathy* 有两个 y
      tension|waiting for exam results;exercise;two countries|tension is worry or a bad feeling between people; sympathy is feeling sorry for someone|tension 是紧张；sympathy 是同情|mercy/Mercies=mercy is kindness, not worry before results or bad feeling between countries=mercy 是仁慈;sympathy=sympathy is feeling sorry for someone, and exercise doesn't need to reduce it=sympathy 是同情;passion/Passions=passion is strong love, not bad feeling between countries=passion 是激情|reduce tension · tension between|*tension* ends in -sion: TEN · shun|*tension* 以 -sion 结尾
    `,
  },
});

const music = vocabularyTopic({
  id: "b2-words-music-poems-and-riddles",
  title: t("Music, Poems and Riddles", "音乐、诗歌和谜语"),
  summary: t(
    "Jazz, choruses and symphonies; compose and composition; rhyme, recite and riddles; novelists.",
    "爵士乐、合唱和交响乐；创作和作品；押韵、背诵和谜语；小说家。",
  ),
  intro: t(
    "Beethoven **composed** nine **symphonies**, and jazz began in New Orleans. At the Lantern Festival we guess **riddles**; at school we **recite** Tang poems, sing in the **chorus** and write a **composition** each week. Cao Xueqin was a great **novelist**. These words help you talk about music and words.",
    "贝多芬 **composed**（创作）了九部 **symphonies**（交响乐），爵士乐起源于新奥尔良。元宵节我们猜 **riddles**（谜语）；在学校我们 **recite**（背诵）唐诗，在 **chorus**（合唱团）唱歌，每周写一篇 **composition**（作文）。曹雪芹是伟大的 **novelist**（小说家）。这些词帮你谈论音乐和文字。",
  ),
  prerequisites: ["b2-words-film-and-tv"],
  words: [
    word(
      "jazz",
      "a kind of music that began among African Americans, often made up as it is played",
      "爵士乐",
      "Louis Armstrong was a famous {jazz} musician.|chorus riddle | {Jazz} began in New Orleans in the early 1900s.|Riddle Rhyme | In {jazz}, musicians often make up the music as they play.|symphony chorus",
      "chorus riddle",
    ),
    word(
      "chorus choruses",
      "a group of people who sing together; the part of a song that is repeated",
      "合唱团；副歌",
      "Everyone sing the {chorus} together!|symphony riddle | She sings in the school {chorus}.|symphony riddle | The song has three verses and a {chorus} that comes after each one.|riddle novelist",
      "symphony riddle",
    ),
    word(
      "symphony symphonies",
      "a long piece of music for an orchestra",
      "交响乐",
      "Beethoven wrote nine {symphonies}.|riddles rhymes | The orchestra played a {symphony} that lasted an hour.|riddle chorus | The city's {symphony} orchestra gives a concert every Sunday.|riddle novelist",
      "riddle rhyme",
    ),
    word(
      "compose composes composed composing",
      "to write music, a poem or a letter; be composed of: to be made of",
      "作曲；创作；由……组成",
      "Mozart began to {compose} music when he was five.|recite rhyme | Water is {composed} of hydrogen and oxygen.|recited rhymed | She sat down and {composed} a letter to the newspaper.|recited rhymed",
      "recite rhyme",
    ),
    word(
      "composition compositions",
      "a piece of music or writing; the parts that something is made of",
      "作文；作品；成分",
      "Write a {composition} of 300 words about your summer.|riddle chorus | This is one of Chopin's most famous {compositions}.|riddles novelists | Scientists study the {composition} of the soil.|chorus riddle",
      "riddle chorus",
    ),
    word(
      "rhyme rhymes rhymed rhyming",
      "to end with the same sound, like *cat* and *hat*; a short poem or song like this",
      "押韵；儿歌",
      "*Cat* {rhymes} with *hat*.|recites composes | Children love songs and {rhymes}.|novelists symphonies | In this poem, every second line {rhymes}.|recites composes",
      "recite compose",
    ),
    word(
      "riddle riddles",
      "a question that is a puzzle, with a clever answer",
      "谜语",
      "Here's a {riddle}: what has hands but can't clap? A clock!|rhyme chorus | The Lantern Festival is famous for its {riddles} written on lanterns.|choruses symphonies | Can you solve this {riddle}?|chorus symphony",
      "chorus symphony",
    ),
    word(
      "recite recites recited reciting",
      "to say a poem or a text aloud from memory",
      "背诵",
      "Can you {recite} this poem without looking at the book?|compose rhyme | Every morning, the pupils {recite} Tang poems.|compose rhyme | She {recited} the whole speech from memory.|composed rhymed",
      "compose rhyme",
    ),
    word(
      "novelist novelists",
      "a person who writes novels",
      "小说家",
      "Cao Xueqin, who wrote *A Dream of Red Mansions*, is a great Chinese {novelist}.|chorus symphony | Charles Dickens is a famous English {novelist}.|chorus riddle | The {novelist} spent five years writing her latest book.|chorus symphony",
      "chorus symphony",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Jazz* is music often made up as it is played, a *symphony* is a long piece for an orchestra, and a *chorus* is a group of singers or the repeated part of a song.",
        "*jazz* 是常即兴演奏的爵士乐，*symphony* 是交响乐，*chorus* 是合唱团或副歌。",
      ),
      meaning: t(
        "To *compose* is to write music or words, and a *composition* is a piece of writing or music. To *rhyme* is to end with the same sound, to *recite* is to say from memory, a *riddle* is a puzzle question, and a *novelist* writes novels.",
        "*compose* 是创作，*composition* 是作文或作品。*rhyme* 是押韵，*recite* 是背诵，*riddle* 是谜语，*novelist* 是小说家。",
      ),
      spell: t(
        "*Rhyme* has a silent h, *chorus* has ch said k, and *symphony* has ph said f.",
        "*rhyme* 的 h 不发音，*chorus* 的 ch 读 k，*symphony* 的 ph 读 f。",
      ),
    },
    notes: `
      jazz|Louis Armstrong;New Orleans in the 1900s;making up music while playing|jazz is music that began among African Americans, often made up as it is played; a symphony is long written music for an orchestra|jazz 是爵士乐；symphony 是交响乐|chorus=a chorus is a group of singers or a part of a song, not a kind of music made up while playing=chorus 是合唱团;riddle/Riddle=a riddle is a puzzle, not music that began in New Orleans=riddle 是谜语;Rhyme=a rhyme is words that sound alike, not music=rhyme 是押韵;symphony=a symphony is written down and played as written=symphony 是交响乐|jazz music · a jazz band|*jazz* has a double z|*jazz* 有两个 z
      chorus|everyone singing together;singing at school;after each verse|a chorus is a group of singers or the repeated part of a song; a symphony is long music for an orchestra|chorus 是合唱团、副歌；symphony 是交响乐|symphony=a symphony is played by an orchestra, not sung=symphony 是交响乐;riddle=a riddle is a puzzle, and you don't sing it together=riddle 是谜语;novelist=a novelist is a person who writes novels, not part of a song=novelist 是小说家|sing the chorus · in chorus|*chorus* has ch said k: KOR · us|*chorus* 的 ch 读 k
      symphony|Beethoven's nine;an hour-long piece for an orchestra;a city orchestra on Sundays|a symphony is a long piece of music for an orchestra; jazz is music often made up as it is played|symphony 是交响乐；jazz 是爵士乐|riddles/riddle=a riddle is a puzzle, and an orchestra doesn't play it=riddle 是谜语;rhymes/rhyme=rhymes are words that sound alike, not music for an orchestra=rhyme 是押韵;chorus=a chorus is sung, not played by an orchestra for an hour=chorus 是合唱;novelist=a novelist writes books, not gives concerts=novelist 是小说家|a symphony orchestra · Beethoven's Ninth Symphony|*symphony* has ph said f: SIM · fo · ny|*symphony* 的 ph 读 f
      compose|Mozart at five;water from hydrogen and oxygen;a letter to the newspaper|to compose is to write music or words, and *composed of* means made of; to recite is to say from memory|compose 是作曲、写作，composed of 是由……组成；recite 是背诵|recite/recited=to recite is to say aloud from memory what someone already wrote, not to write it=recite 是背诵;rhyme/rhymed=to rhyme is to sound alike at the end, and water isn't rhymed of anything=rhyme 是押韵|compose music · be composed of|*compose* gives *composer*, a person who writes music|*compose* 的名词 *composer* 是作曲家
      composition|300 words about summer;Chopin;what soil is made of|a composition is a piece of writing or music, or what something is made of; a riddle is a puzzle|composition 是作文、作品、成分；riddle 是谜语|riddle/riddles=a riddle is a short puzzle, not 300 words about summer=riddle 是谜语;chorus=a chorus is the part of a song everyone sings, not what soil is made of=chorus 是合唱;novelists=novelists are people, not pieces of music=novelist 是小说家|an English composition · the composition of|*composition* is the noun of *compose*|*composition* 是 *compose* 的名词
      rhyme|cat and hat;songs for children;every second line of a poem|to rhyme is to end with the same sound; to recite is to say from memory|rhyme 是押韵；recite 是背诵|recites/recite=words don't recite with each other: people recite=recite 是背诵;composes/compose=words don't compose with each other=compose 是创作;novelists=novelists are people who write books, not short poems children love=novelist 是小说家;symphonies=symphonies are long music for orchestras, not short children's verses=symphony 是交响乐|rhyme with · a nursery rhyme|*rhyme* has a silent h and y said like i: RYME|*rhyme* 的 h 不发音，y 读 i
      riddle|what has hands but can't clap;the Lantern Festival;something to solve|a riddle is a puzzle question with a clever answer; a rhyme is words that sound alike|riddle 是谜语；rhyme 是押韵|rhyme=a rhyme is words ending alike, not a question with an answer=rhyme 是押韵;chorus/choruses=a chorus is sung, not solved or written on lanterns=chorus 是合唱;symphonies/symphony=a symphony is music, not a puzzle you solve=symphony 是交响乐|solve a riddle · lantern riddles|*riddle* has a double d and ends in -le|*riddle* 有两个 d
      recite|a poem without the book;Tang poems every morning;a speech from memory|to recite is to say aloud from memory; to compose is to write something new|recite 是背诵；compose 是创作|compose/composed=composing is writing something new, but Tang poems were written long ago=compose 是创作;rhyme/rhymed=to rhyme is to end with the same sound, and pupils can't rhyme a poem=rhyme 是押韵|recite a poem · recite from memory|*recite* gives *recitation*: re · SITE|*recite* 读 re · SITE
      novelist|Cao Xueqin;Charles Dickens;five years writing a book|a novelist is a person who writes novels; a composer writes music|novelist 是小说家；composer 是作曲家|chorus=a chorus is a group of singers or part of a song, not one writer=chorus 是合唱;symphony=a symphony is music, not a person who writes books=symphony 是交响乐;riddle=a riddle is a puzzle, not a famous English writer=riddle 是谜语|a famous novelist · a best-selling novelist|*novelist* is *novel* + -ist|*novelist* 是 *novel* 加 -ist
    `,
  },
});

/** topics are the word topics this file adds to B2. */
export const topics: readonly TopicDef[] = [measure, chart, annoy, heart, music].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [measure, chart, annoy, heart, music].map((v) => v.batch);
