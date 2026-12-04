// C1 words of anger and contempt: the kinds of anger, and the ways people look down on and hurt
// others (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence
// is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const anger = vocabularyTopic({
  id: "c1-words-anger-and-contempt-1",
  title: t("Anger and contempt, 1", "愤怒与轻蔑（一）"),
  summary: t(
    "Kinds of anger: hostility, irritation, exasperation and fury; irritable, enraged and seething; indignation, vengeful and bitterness.",
    "各种愤怒：敌意、恼怒、气恼和狂怒；易怒的、被激怒的和怒火中烧的；义愤、报复心强的和怨恨。",
  ),
  intro: t(
    "**Hostility** is unfriendly, angry behavior. **Irritation** is mild anger at something annoying, and **exasperation** is anger when something keeps going wrong. An **irritable** person gets annoyed easily. **Fury** is wild anger: an **enraged** person is extremely angry, and someone **seething** is angry inside without showing it. **Indignation** is anger at something unfair, a **vengeful** person wants to pay someone back, and **bitterness** is anger that lasts a long time.",
    "**hostility**（敌意）是不友好、带怒气的行为。**irritation**（恼怒）是对烦人之事的轻微怒气，**exasperation**（气恼）是事情一错再错时的恼火。**irritable**（易怒的）人容易烦躁。**fury**（狂怒）是强烈的怒火：**enraged**（被激怒的）人极其愤怒，**seething**（怒火中烧的）人心里生气却不表现出来。**indignation**（义愤）是对不公平之事的愤怒，**vengeful**（报复心强的）人想报复别人，**bitterness**（怨恨）是持久的怒气。",
  ),
  prerequisites: ["c1-words-sorrow-and-unease-2"],
  words: [
    word(
      "hostility hostile",
      "unfriendly and angry behavior; unfriendly and angry",
      "敌意；敌对的",
      "The new boy was met with {hostility}: nobody spoke to him.|warmth goodwill | There is {hostility} between the two neighbors over the fence.|warmth goodwill | The cat gave the new puppy a {hostile} stare.|friendly forgiving",
      "hospitality hostel",
    ),
    word(
      "irritation irritating",
      "a feeling of being annoyed; annoying",
      "恼怒；令人恼火的",
      "She frowned in {irritation} at the noise.|delight gratitude | That ticking clock is so {irritating}!|soothing charming | To his {irritation}, the bus left just as he arrived.|delight gratitude",
      "irrigation annoyance",
    ),
    word(
      "exasperation",
      "great annoyance, especially when something keeps going wrong",
      "气恼；恼怒",
      "She sighed in {exasperation} when the printer jammed again.|delight gratitude | To her {exasperation}, the children ignored every instruction.|delight gratitude | He threw up his hands in {exasperation}.|delight gratitude",
      "exaggeration desperation",
    ),
    word(
      "irritable",
      "easily annoyed",
      "易怒的；烦躁的",
      "He gets {irritable} when he's hungry.|serene forgiving | The heat made everyone tired and {irritable}.|serene forgiving | Don't be so {irritable}: I only asked a question.|serene forgiving",
      "irritating irresistible",
    ),
    word(
      "fury",
      "wild, violent anger; great force",
      "狂怒；猛烈",
      "He shouted in {fury} when he saw his smashed car.|delight gratitude | The {fury} of the storm kept us indoors all night.|calm gentleness | Her face was red with {fury}.|delight gratitude",
      "furious fur",
    ),
    word(
      "enraged",
      "extremely angry",
      "被激怒的；愤怒的",
      "The bull was {enraged} by the waving cape.|soothed charmed | Fans were {enraged} when the match was canceled at the last minute.|soothed charmed | He was {enraged} to find someone had parked in his space again.|soothed charmed",
      "engaged rage",
    ),
    word(
      "seething",
      "very angry inside, often without showing it",
      "怒火中烧的",
      "She was {seething} with anger but said nothing.|beaming glowing | He sat {seething} after the referee's unfair decision.|beaming glowing | The crowd was {seething} at the long delay.|beaming glowing",
      "seeing teething",
    ),
    word(
      "indignation",
      "anger at something unfair",
      "义愤；愤慨",
      "She spoke with {indignation} when they blamed her for something she hadn't done.|gratitude contentment | There was public {indignation} at the unfair new tax.|gratitude contentment | His face showed {indignation} at being called a cheat.|gratitude contentment",
      "indignant dignity",
    ),
    word(
      "vengeful",
      "wanting to hurt someone because they hurt you",
      "报复心强的；图谋报复的",
      "The {vengeful} villain swore to pay back the hero.|forgiving merciful | Don't be {vengeful}: forgive him and move on.|forgiving merciful | The story's {vengeful} queen plotted against those who had laughed at her.|forgiving merciful",
      "revenge vigorous",
    ),
    word(
      "bitterness",
      "anger and sadness that last because you were treated unfairly; a sharp, unpleasant taste",
      "怨恨；苦味",
      "There was {bitterness} in his voice when he talked about losing the prize.|gratitude delight | After the argument, years of {bitterness} kept the brothers apart.|gratitude delight | The {bitterness} of the coffee made him wince.|sweetness gratitude",
      "bitter sourness",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Hostility* is unfriendly anger, *irritation* is mild anger, *exasperation* is anger when things keep going wrong, and an *irritable* person gets annoyed easily.",
        "*hostility* 是不友好的怒气，*irritation* 是轻微的恼怒，*exasperation* 是事情一错再错时的恼火，*irritable* 的人容易烦躁。",
      ),
      meaning: t(
        "*Fury* is wild anger, *enraged* is extremely angry, *seething* is angry inside, *indignation* is anger at unfairness, *vengeful* wants to pay back, and *bitterness* lasts.",
        "*fury* 是狂怒，*enraged* 极其愤怒，*seething* 是心里冒火，*indignation* 是对不公的愤怒，*vengeful* 想报复，*bitterness* 是持久的怨恨。",
      ),
      spell: t(
        "*Irritable* ends in *-able*, *irritating* in *-ating*; *exasperation* has an s after the x; *vengeful* has one l.",
        "*irritable* 以 *-able* 结尾，*irritating* 以 *-ating* 结尾；*exasperation* 的 x 后面是 s；*vengeful* 只有一个 l。",
      ),
    },
    notes: `
      hostility|nobody speaking to a new boy;neighbors and a fence;a cat's stare at a puppy|hostility is unfriendly anger; hospitality is a warm welcome|hostility 是敌意；hospitality 是热情好客|warmth=nobody speaking to him isn't a kind welcome=warmth 是温暖;goodwill=a quarrel over a fence isn't friendly feeling=goodwill 是善意;friendly=a stare a puppy gets from an angry cat isn't kind=friendly 是友好的;forgiving=*a forgiving stare* doesn't fit a cat meeting a newcomer it dislikes=forgiving 是宽容的|met with hostility · a hostile stare|*hostile* gives *hostility*|*hostile* 派生 *hostility*
      irritation|frowning at noise;a ticking clock;a bus leaving too soon|irritation is mild anger; irrigation is watering fields|irritation 是恼怒；irrigation 是灌溉|delight=frowning at noise and missing a bus don't bring pleasure=delight 是高兴;gratitude=a bus leaving as you arrive doesn't make you thankful=gratitude 是感激;soothing=a ticking clock you complain about isn't calming=soothing 是安慰的;charming=*so charming!* doesn't fit a clock that bothers you=charming 是迷人的|in irritation · so irritating|*irritate* gives *irritation* and *irritating*|*irritate* 派生 *irritation* 和 *irritating*
      exasperation|a printer jamming again;children ignoring instructions;hands thrown up|exasperation is anger when things keep going wrong; exaggeration is making things bigger|exasperation 是气恼；exaggeration 是夸张|delight=a jammed printer and ignored instructions don't please you=delight 是高兴;gratitude=throwing up your hands isn't thanks=gratitude 是感激|in exasperation · to her exasperation|*exasperate* gives *exasperation*|*exasperate* 派生 *exasperation*
      irritable|hungry;tired in the heat;only a question|irritable is easily annoyed; irritating annoys others|irritable 是易怒的；irritating 是令人恼火的|serene=hunger and heat don't make people calm and peaceful=serene 是安详的;forgiving=*don't be so forgiving: I only asked* reverses the complaint=forgiving 是宽容的|get irritable · tired and irritable|*irritable* ends in *-able*|*irritable* 以 *-able* 结尾
      fury|a smashed car;a storm all night;a red face|fury is wild anger; furious is the adjective|fury 是狂怒；furious 是形容词|delight=seeing a smashed car doesn't make you shout with pleasure=delight 是高兴;gratitude=a red face isn't thanks=gratitude 是感激;calm=a storm that keeps you inside isn't quiet=calm 是平静;gentleness=a storm that kept us indoors isn't soft=gentleness 是温柔|in fury · the fury of the storm|*fury* gives *furious*|*fury* 派生 *furious*
      enraged|a bull and a cape;a canceled match;someone in his space again|enraged is extremely angry; engaged is busy or going to marry|enraged 是被激怒的；engaged 是订婚的、忙碌的|soothed=a waving cape and a canceled match don't calm anyone=soothe 是安抚;charmed=finding your space taken again doesn't delight you=charm 是使着迷|enraged by · enraged to find|*en-* + *rage* + *-d*|*en-* 加 *rage* 加 *-d*
      seething|angry but said nothing;an unfair decision;a long delay|seething is angry inside; seeing is looking|seething 是怒火中烧的；seeing 是看见|beaming=*beaming with anger* isn't English, and an unfair decision doesn't make you smile=beaming 是笑容满面的;glowing=a long delay doesn't make a crowd shine with happiness=glowing 是容光焕发的|seething with anger · seething at|*seethe* gives *seething*|*seethe* 派生 *seething*
      indignation|being blamed unfairly;an unfair tax;called a cheat|indignation is anger at unfairness; dignity is self-respect|indignation 是义愤；dignity 是尊严|gratitude=being blamed unfairly doesn't make you thankful=gratitude 是感激;contentment=an unfair tax doesn't leave the public satisfied=contentment 是满足|public indignation · with indignation|*indignant* gives *indignation*|*indignant* 派生 *indignation*
      vengeful|a villain paying back a hero;forgive and move on;a queen plotting|vengeful wants revenge; revenge is the act|vengeful 是报复心强的；revenge 是报复|forgiving=a villain who swears to pay back isn't ready to forgive=forgiving 是宽容的;merciful=a queen plotting against people isn't kind to them=merciful 是仁慈的|a vengeful villain · vengeful thoughts|*venge* (as in *revenge*) + *-ful*|*venge*（如 *revenge*）加 *-ful*
      bitterness|losing a prize;brothers kept apart;strong coffee|bitterness is lasting anger or a sharp taste; sourness is an acid taste|bitterness 是怨恨、苦味；sourness 是酸味|gratitude=losing a prize and years apart don't make people thankful=gratitude 是感激;delight=talking about a loss isn't pleasure=delight 是高兴;sweetness=coffee that makes you wince isn't sweet=sweetness 是甜味|years of bitterness · without bitterness|*bitter* + *-ness*|*bitter* 加 *-ness*
    `,
  },
});

const contempt = vocabularyTopic({
  id: "c1-words-anger-and-contempt-2",
  title: t("Anger and contempt, 2", "愤怒与轻蔑（二）"),
  summary: t(
    "Looking down on and hurting others: contempt, disdainful, mockery and snub; scathing, jeer and insulting; mortified, offensive and outrageous.",
    "瞧不起与伤害他人：轻蔑、鄙视的、嘲弄和冷落；严厉尖刻的、起哄嘲笑和侮辱性的；羞愧难当的、冒犯的和骇人听闻的。",
  ),
  intro: t(
    "**Contempt** is the feeling that someone is worthless, and a **disdainful** look shows it. **Mockery** is laughing at someone unkindly, and to **snub** someone is to ignore them on purpose. A **scathing** review criticizes very harshly, and to **jeer** is to shout rude things at someone. An **insulting** remark is rude and hurtful. If you are **mortified**, you feel very embarrassed and ashamed. **Offensive** words upset people, and an **outrageous** price is shocking and unfair.",
    "**contempt**（轻蔑）是认为某人一文不值的感觉，**disdainful**（鄙视的）眼神流露出这种感觉。**mockery**（嘲弄）是恶意取笑别人，**snub**（冷落）是故意不理睬某人。**scathing**（严厉尖刻的）评论批评得非常严厉，**jeer**（起哄嘲笑）是对着某人大声说难听的话。**insulting**（侮辱性的）话粗鲁伤人。如果你 **mortified**（羞愧难当），你会感到非常尴尬和羞耻。**offensive**（冒犯的）话让人不快，**outrageous**（骇人听闻的）价格令人震惊且不合理。",
  ),
  prerequisites: ["c1-words-anger-and-contempt-1"],
  words: [
    word(
      "contempt",
      "the feeling that someone or something is worthless or deserves no respect",
      "轻蔑；藐视",
      "She looked at the cheater with {contempt}.|admiration respect | He treated the rules with {contempt} and did what he liked.|admiration respect | I have nothing but {contempt} for people who bully the weak.|admiration respect",
      "contentment content",
    ),
    word(
      "disdainful",
      "showing that you think someone or something is not good enough",
      "鄙视的；倨傲的",
      "She gave a {disdainful} glance at the cheap restaurant.|admiring respectful | He was {disdainful} of anyone who didn't play chess.|admiring respectful | The cat gave the cheap food a {disdainful} sniff and walked away.|admiring respectful",
      "disdain distasteful",
    ),
    word(
      "mockery",
      "unkind laughter at someone; something that is so bad it seems like a joke",
      "嘲弄；笑柄",
      "His silly hat made him an object of {mockery}.|admiration praise | The unfair trial was a {mockery} of justice.|tribute triumph | She ignored the {mockery} of the other children and kept dancing.|praise admiration",
      "mock monkey",
    ),
    word(
      "snub snubs snubbed snubbing",
      "to ignore or be rude to someone on purpose; an act of doing this",
      "冷落；怠慢",
      "She {snubbed} me at the party and talked only to her friends.|welcomed praised | Not being invited felt like a {snub}.|compliment welcome | The famous actor {snubbed} the reporters and walked past without a word.|welcomed praised",
      "snob ignore",
    ),
    word(
      "scathing scathingly",
      "criticizing very strongly and harshly",
      "严厉尖刻的；严厉批评的",
      "The critic wrote a {scathing} review of the film.|glowing flattering | The teacher made a {scathing} comment about our messy work.|glowing flattering | The report was {scathing} about the hospital's dirty kitchens.|glowing flattering",
      "scorching scratching",
    ),
    word(
      "jeer jeers jeered jeering",
      "to shout rude, laughing words at someone; such a shout",
      "起哄嘲笑；嘲弄声",
      "The crowd {jeered} when the referee gave a penalty.|cheered applauded | He ignored the {jeers} and kept singing.|cheers applause | Fans {jeer} at players who fall over on purpose to win a free kick.|cheer applaud",
      "cheer sneer",
    ),
    word(
      "insulting insultingly",
      "rude and hurtful",
      "侮辱性的；无礼的",
      "It's {insulting} to be called lazy after working all day.|flattering pleasing | He made an {insulting} remark about her cooking, and she left the table in tears.|admiring encouraging | Offering such a low price for the painting was {insulting}.|flattering pleasing",
      "insult consulting",
    ),
    word(
      "mortified",
      "extremely embarrassed and ashamed",
      "羞愧难当的；窘迫的",
      "I was {mortified} when I fell over on stage.|delighted proud | She was {mortified} to find she'd sent the message to the wrong person.|delighted proud | He felt {mortified} when his mother showed his baby photos to his friends.|delighted proud",
      "terrified mortal",
    ),
    word(
      "offensive offensively",
      "rude and likely to upset people; very unpleasant",
      "冒犯的；令人不快的",
      "That joke is {offensive}; please don't repeat it.|harmless polite | Some words are so {offensive} that you shouldn't use them.|harmless polite | The smell from the bins was {offensive}.|pleasant fragrant",
      "offense defensive",
    ),
    word(
      "outrageous outrageously",
      "shocking and unacceptable; very unusual and surprising",
      "骇人听闻的；离谱的",
      "The price of a coffee at the airport is {outrageous}.|reasonable modest | It's {outrageous} that they closed the park without asking anyone.|reasonable fair | He wore an {outrageous} pink suit with feathers.|ordinary unremarkable",
      "outrage courageous",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Contempt* is feeling someone is worthless, *disdainful* shows it, *mockery* laughs unkindly, and to *snub* is to ignore on purpose.",
        "*contempt* 是认为某人一文不值，*disdainful* 流露出这种感觉，*mockery* 是恶意取笑，*snub* 是故意不理睬。",
      ),
      meaning: t(
        "*Scathing* criticizes harshly, to *jeer* is to shout rudely, *insulting* is rude and hurtful, *mortified* is very ashamed, *offensive* upsets, and *outrageous* shocks.",
        "*scathing* 严厉批评，*jeer* 是大声嘲笑，*insulting* 粗鲁伤人，*mortified* 非常羞愧，*offensive* 令人不快，*outrageous* 令人震惊。",
      ),
      spell: t(
        "*Contempt* is not *content*; *outrageous* keeps the e of *outrage*; *snubbed* doubles the b.",
        "*contempt* 不是 *content*；*outrageous* 保留了 *outrage* 的 e；*snubbed* 双写 b。",
      ),
    },
    notes: `
      contempt|a cheater;rules treated as nothing;people who bully the weak|contempt is feeling someone is worthless; contentment is satisfaction|contempt 是轻蔑；contentment 是满足|admiration=you don't look at a cheater or bullies with great respect=admiration 是钦佩;respect=someone who did what he liked didn't respect the rules=respect 是尊重|with contempt · nothing but contempt|*contempt* is not *content*|*contempt* 不是 *content*
      disdainful|a cheap restaurant;people who don't play chess;a cat sniffing cheap food|disdainful looks down on; distasteful is unpleasant|disdainful 是鄙视的；distasteful 是令人厌恶的|admiring=a glance at a cheap restaurant and a cat walking away aren't full of admiration=admiring 是钦佩的;respectful=looking down on people who don't play chess isn't polite and respectful=respectful 是恭敬的|a disdainful glance · disdainful of|*disdain* + *-ful*|*disdain* 加 *-ful*
      mockery|a silly hat;an unfair trial;children laughing at a dancer|mockery is unkind laughter; mock is the verb|mockery 是嘲弄；mock 是动词|admiration=a silly hat doesn't win great respect, and unkind children don't admire a dancer=admiration 是钦佩;praise=a silly hat earns no words of approval, and unkind children don't praise a dancer=praise 是赞扬;tribute=an unfair trial doesn't honor justice=tribute 是致敬;triumph=an unfair trial isn't a great success for justice=triumph 是胜利|an object of mockery · a mockery of justice|*mock* + *-ery*|*mock* 加 *-ery*
      snub|ignored at a party;not invited;reporters passed without a word|a snub ignores on purpose; a snob thinks they are better than others|snub 是冷落；snob 是势利小人|welcomed=talking only to her friends isn't welcoming me, and walking past isn't welcoming reporters=welcome 是欢迎;praised=ignoring someone isn't praising them=praise 是赞扬;compliment=not being invited isn't a kind remark=compliment 是赞美;welcome=*felt like a welcome* is the opposite of not being invited=welcome 是欢迎|snub someone · a deliberate snub|*snub* doubles the b: *snubbed*|*snub* 双写 b：*snubbed*
      scathing|a film review;a comment on messy work;dirty hospital kitchens|scathing criticizes harshly; scorching is very hot|scathing 是严厉尖刻的；scorching 是灼热的|glowing=a review of messy work or dirty kitchens isn't warm praise=glowing 是热情赞扬的;flattering=a comment about messy work doesn't praise too much=flattering 是奉承的|a scathing review · scathing about|*scathe* means to hurt|*scathe* 意为伤害
      jeer|a referee's penalty;a singer who kept going;players falling on purpose|jeer shouts rudely; cheer shouts happily|jeer 是起哄嘲笑；cheer 是欢呼|cheered/cheers/cheer=a crowd angry at a penalty and fans who dislike cheating don't shout happily=cheer 是欢呼;applauded/applause/applaud=a singer doesn't need to ignore clapping=applaud 是鼓掌|jeer at · the jeers of the crowd|*jeer* rhymes with *cheer*|*jeer* 与 *cheer* 押韵
      insulting|called lazy after working;a remark that made her cry;a low price for a painting|insulting is rude and hurtful; insult is the noun or verb|insulting 是侮辱性的；insult 是名词或动词|flattering=being called lazy and a tiny price don't praise you too much=flattering 是奉承的;pleasing=a low offer for your painting isn't pleasant=pleasing 是令人愉快的;admiring=a remark that made her cry wasn't full of admiration=admiring 是钦佩的;encouraging=a remark that made her leave in tears didn't give her hope=encouraging 是鼓励的|an insulting remark · it's insulting to|*insult* + *-ing*|*insult* 加 *-ing*
      mortified|falling over on stage;a message to the wrong person;baby photos|mortified is very ashamed; terrified is very afraid|mortified 是羞愧难当的；terrified 是极度害怕的|delighted=falling on stage and baby photos shown to friends don't make you very happy=delighted 是高兴的;proud=sending a message to the wrong person isn't something to be proud of=proud 是自豪的|feel mortified · mortified to find|*mortify* gives *mortified*|*mortify* 派生 *mortified*
      offensive|a joke not to repeat;words you shouldn't use;the smell from bins|offensive upsets people; defensive protects|offensive 是冒犯的；defensive 是防御的|harmless=a joke you are asked not to repeat isn't harmless=harmless 是无害的;polite=words you shouldn't use aren't polite=polite 是礼貌的;pleasant=a bad smell from bins isn't nice=pleasant 是令人愉快的;fragrant=bins don't smell sweet like flowers=fragrant 是芳香的|an offensive joke · deeply offensive|*offend* gives *offensive*|*offend* 派生 *offensive*
      outrageous|airport coffee prices;a park closed without asking;a pink suit with feathers|outrageous is shocking; courageous is brave|outrageous 是骇人听闻的；courageous 是勇敢的|reasonable=complaining about airport prices and a park closed without asking isn't finding them fair=reasonable 是合理的;modest=a coffee price that shocks isn't small=modest 是适度的;fair=closing a park without asking anyone isn't fair=fair 是公平的;ordinary=a pink suit with feathers isn't normal=ordinary 是普通的;unremarkable=feathers on a pink suit get noticed=unremarkable 是平凡的|outrageous prices · it's outrageous that|*outrage* + *-ous*, keep the e|*outrage* 加 *-ous*，保留 e
    `,
  },
});

/** topics are the word topics of anger and contempt. */
export const topics: readonly TopicDef[] = [anger, contempt].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [anger, contempt].map((v) => v.batch);
