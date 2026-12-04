// C1 words of more character: strengths that last, and quirks and weaknesses
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const strengths = vocabularyTopic({
  id: "c1-words-more-character-1",
  title: t("More character, 1", "更多性格（一）"),
  summary: t(
    "Strengths that last: adventurous, bravery and dedication; persistent, tenacious and unwavering; vigorous, youthful, truthful and trusty.",
    "持久的长处：爱冒险的、勇敢和奉献；坚持不懈的、顽强的和坚定不移的；精力充沛的、年轻的、诚实的和可靠的。",
  ),
  intro: t(
    "An **adventurous** aunt loves new and exciting things, **bravery** wins a medal, and **dedication** is hard work for something you care about. A **persistent** caller keeps trying, a **tenacious** climber never gives up, and **unwavering** support never changes. A **vigorous** swimmer is strong and full of energy, a **youthful** grandmother seems young, a **truthful** witness tells the truth, and a **trusty** bike has never let you down.",
    "**adventurous**（爱冒险的）阿姨喜欢新奇刺激的事，**bravery**（勇敢）赢得奖章，**dedication**（奉献）是为在乎的事努力付出。**persistent**（坚持不懈的）人一再尝试，**tenacious**（顽强的）登山者绝不放弃，**unwavering**（坚定不移的）支持从不改变。**vigorous**（精力充沛的）游泳者强壮有活力，**youthful**（年轻的）奶奶显得年轻，**truthful**（诚实的）证人说实话，**trusty**（可靠的）自行车从没让你失望。",
  ),
  prerequisites: ["c1-words-moods-2"],
  words: [
    word(
      "adventurous",
      "liking new, exciting and sometimes risky things",
      "爱冒险的；大胆的",
      "My {adventurous} aunt has climbed mountains on three continents.|fearful cautious | Be {adventurous} and try a dish you have never eaten.|fussy careful | We took an {adventurous} trip down the river by canoe.|boring ordinary",
      "adventure advantageous",
    ),
    word(
      "bravery",
      "the quality of being brave",
      "勇敢；勇气",
      "The firefighter received a medal for {bravery}.|laziness rudeness | It takes {bravery} to admit you were wrong.|cowardice greed | Everyone praised the {bravery} of the girl who pulled her brother from the river.|carelessness shyness",
      "bravado bribery",
    ),
    word(
      "dedication",
      "hard work and loyalty to something you care about",
      "奉献；专心致志",
      "Her {dedication} to her patients made her a fine nurse.|indifference boredom | Learning the violin takes years of {dedication}.|laziness neglect | The team's {dedication} paid off when they won the final.|carelessness doubt",
      "medication delegation",
    ),
    word(
      "persistent persistently",
      "continuing to try, or continuing for a long time",
      "坚持不懈的；持续的",
      "He was {persistent} and phoned the shop every day until his parcel arrived.|lazy forgetful | After a {persistent} cough that lasted weeks, she saw a doctor.|brief slight | It rained {persistently} all week, so the picnic was cancelled.|briefly rarely",
      "consistent resistant",
    ),
    word(
      "tenacious tenaciously",
      "holding on firmly and refusing to give up",
      "顽强的；紧握不放的",
      "The {tenacious} climber kept going through the storm and reached the top.|timid fragile | The ivy kept a {tenacious} grip on the old wall.|loose feeble | She fought {tenaciously} for a crossing outside the school.|briefly half-heartedly",
      "tentative tenant",
    ),
    word(
      "unwavering",
      "staying strong and never changing or doubting",
      "坚定不移的",
      "Her parents gave her {unwavering} support through the hard years.|shaky occasional | He kept an {unwavering} focus on his goal.|wandering patchy | Their {unwavering} belief in the team never changed, even after defeats.|fading uncertain",
      "unwilling unworthy",
    ),
    word(
      "vigorous vigorously",
      "strong, active and full of energy",
      "精力充沛的；有力的",
      "At ninety, she is still {vigorous} and swims every morning.|frail weak | The plan led to a {vigorous} debate that lasted for hours.|brief quiet | He rubbed his cold hands together {vigorously} to warm them up.|lazily feebly",
      "rigorous vicious",
    ),
    word(
      "youthful",
      "young, or seeming young",
      "年轻的；朝气蓬勃的",
      "At seventy, Grandma has a {youthful} energy that tires us all out.|weary aged | The {youthful} team had an average age of nineteen.|veteran elderly | He laughed about the {youthful} mistakes he made as a teenager.|recent elderly",
      "useful youngster",
    ),
    word(
      "truthful truthfully",
      "honest and telling the truth",
      "诚实的；如实的",
      "Please give a {truthful} answer, even if it is hard.|dishonest false | She answered {truthfully} that she had broken the vase.|falsely slyly | A {truthful} witness tells exactly what happened.|lying careless",
      "thoughtful trustful",
    ),
    word(
      "trusty",
      "able to be relied on, especially because it has helped you for a long time",
      "可靠的；值得信赖的",
      "He rode his {trusty} old bike to school for ten years.|broken unreliable | She never goes hiking without her {trusty} map.|torn useless | My {trusty} dog walks beside me home every night.|unfaithful lazy",
      "trustee rusty",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Adventurous* likes new things, *bravery* is courage, *dedication* is hard work for what you care about, and *persistent* keeps trying.",
        "*adventurous* 喜欢新事物，*bravery* 是勇气，*dedication* 是为在乎的事努力付出，*persistent* 一再尝试。",
      ),
      meaning: t(
        "*Tenacious* holds on, *unwavering* never changes, *vigorous* is full of energy, *youthful* seems young, *truthful* tells the truth, and *trusty* never lets you down.",
        "*tenacious* 紧抓不放，*unwavering* 从不改变，*vigorous* 精力充沛，*youthful* 显得年轻，*truthful* 说实话，*trusty* 从不让你失望。",
      ),
      spell: t(
        "*Persistent* ends in *-ent*, not *-ant*; *bravery* keeps the e of *brave*; *trusty* is not *trustee*.",
        "*persistent* 以 *-ent* 结尾，不是 *-ant*；*bravery* 保留 *brave* 的 e；*trusty* 不是 *trustee*。",
      ),
    },
    notes: `
      adventurous|mountains on three continents;a new dish;a canoe trip|adventurous likes new and risky things; advantageous gives an advantage|adventurous 是爱冒险的；advantageous 是有利的|fearful=someone who climbs mountains on three continents isn't afraid=fearful 是害怕的;cautious=climbing on three continents isn't playing safe=cautious 是谨慎的;fussy=being told to try a new dish is being told not to be picky=fussy 是挑剔的;careful=trying a dish you've never eaten is taking a small risk=careful 是小心的;boring=a canoe trip down a river isn't dull=boring 是无聊的;ordinary=a river trip by canoe isn't an everyday trip=ordinary 是普通的|an adventurous trip · adventurous eaters|*adventure* + *-ous*, the e dropped|*adventure* 加 *-ous*，去掉 e
      bravery|a firefighter's medal;admitting you were wrong;pulling a brother from a river|bravery is courage; bravado is a show of courage|bravery 是勇敢；bravado 是虚张声势|laziness=a medal for firefighters isn't for not working=laziness 是懒惰;rudeness=firefighters don't get medals for bad manners=rudeness 是粗鲁;cowardice=admitting a mistake takes courage, not fear=cowardice 是懦弱;greed=admitting you were wrong has nothing to do with wanting more=greed 是贪婪;carelessness=pulling someone from a river isn't a lack of care=carelessness 是粗心;shyness=saving a brother from a river isn't being timid with people=shyness 是害羞|a medal for bravery · an act of bravery|*brave* + *-ry*|*brave* 加 *-ry*
      dedication|a nurse and her patients;years of violin;a team that won|dedication is hard work and loyalty; medication is medicine|dedication 是奉献；medication 是药物|indifference=what made her a fine nurse wasn't not caring=indifference 是漠不关心;boredom=a fine nurse isn't made by lack of interest=boredom 是厌倦;laziness=learning violin over years isn't avoiding work=laziness 是懒惰;neglect=years of practice aren't a failure to look after something=neglect 是疏忽;carelessness=winning a final doesn't come from not paying attention=carelessness 是粗心;doubt=what paid off for winners wasn't uncertainty=doubt 是怀疑|dedication to · years of dedication|*dedicate* gives *dedication*|*dedicate* 派生 *dedication*
      persistent|phoning every day;a cough for weeks;a week of rain|persistent keeps going; consistent stays the same|persistent 是坚持不懈的；consistent 是一贯的|lazy=phoning every day isn't avoiding effort=lazy 是懒惰的;forgetful=someone who phones daily doesn't forget=forgetful 是健忘的;brief=a cough lasting weeks isn't short=brief 是短暂的;slight=a cough that sends you to a doctor isn't small=slight 是轻微的;briefly=rain all week isn't for a short time=briefly 是短暂地;rarely=rain all week isn't seldom=rarely 是很少地|a persistent cough · persistently late|*persist* + *-ent*|*persist* 加 *-ent*
      tenacious|a climber in a storm;ivy on a wall;fighting for a crossing|tenacious refuses to give up; tentative is unsure|tenacious 是顽强的；tentative 是试探性的|timid=climbing on through a storm isn't shy and fearful=timid 是胆小的;fragile=someone who keeps going in a storm isn't easily broken=fragile 是脆弱的;loose=ivy clinging to a wall isn't holding loosely=loose 是松的;feeble=a firm hold isn't weak=feeble 是虚弱的;briefly=fighting until you win isn't for a short time=briefly 是短暂地;half-heartedly=fighting hard isn't with little effort=half-heartedly 是敷衍地|a tenacious grip · fight tenaciously|*ten-* means hold, as in *tenant*|*ten-* 表示握住，如 *tenant*
      unwavering|parents through hard years;focus on a goal;belief after defeats|unwavering never changes; unwilling doesn't want to|unwavering 是坚定不移的；unwilling 是不情愿的|shaky=support through hard years isn't weak and unsure=shaky 是不稳的;occasional=support through all the years isn't now and then=occasional 是偶尔的;wandering=an attention that stays on the goal doesn't drift=wandering 是游移的;patchy=steady focus isn't good in some places only=patchy 是不稳定的;fading=belief that never changed didn't grow weaker=fading 是逐渐消失的;uncertain=belief that stays after defeats isn't doubting=uncertain 是不确定的|unwavering support · unwavering belief|*un-* + *wavering*|*un-* 加 *wavering*
      vigorous|swimming at ninety;a debate for hours;rubbing cold hands|vigorous is strong and energetic; rigorous is strict and careful|vigorous 是精力充沛的；rigorous 是严格的|frail=a ninety-year-old who swims daily isn't weak and thin=frail 是虚弱的;weak=swimming every morning shows strength=weak 是无力的;brief=a debate that lasted for hours wasn't short=brief 是简短的;quiet=a debate for hours isn't silent=quiet 是安静的;lazily=rubbing hands to warm them isn't slow and lazy=lazily 是懒洋洋地;feebly=rubbing hard to warm them isn't weakly=feebly 是无力地|vigorous exercise · shake vigorously|*vigor* + *-ous*|*vigor* 加 *-ous*
      youthful|energy at seventy;a team of nineteen;teenage mistakes|youthful is young or seeming young; useful helps|youthful 是年轻的；useful 是有用的|weary=energy that tires everyone else out isn't tired=weary 是疲惫的;aged=energy that seems young isn't old=aged 是年老的;veteran=an average age of nineteen isn't one of long experience=veteran 是老练的;elderly=nineteen-year-olds and teenagers aren't old people=elderly 是年长的;recent=mistakes made as a teenager are long ago=recent 是最近的|youthful energy · youthful looks|*youth* + *-ful*|*youth* 加 *-ful*
      truthful|an answer even if hard;owning up to a broken vase;a witness|truthful tells the truth; thoughtful thinks of others|truthful 是诚实的；thoughtful 是体贴的|dishonest=being asked for an answer even if it's hard is being asked for honesty=dishonest 是不诚实的;false=a hard but honest answer isn't untrue=false 是虚假的;falsely=saying you broke the vase is telling the truth=falsely 是虚假地;slyly=owning up isn't done in a sneaky way=slyly 是狡猾地;lying=a witness who tells exactly what happened isn't lying=lying 是说谎的;careless=telling exactly what happened isn't being sloppy=careless 是粗心的|a truthful answer · answer truthfully|*truth* + *-ful*|*truth* 加 *-ful*
      trusty|an old bike for ten years;a map for hiking;a dog walking you home|trusty has never let you down; trustee looks after money for others|trusty 是可靠的；trustee 是受托人|broken=a bike ridden for ten years still works=broken 是坏的;unreliable=a bike used for ten years can be relied on=unreliable 是不可靠的;torn=a map you always take isn't damaged=torn 是撕破的;useless=you don't always take a map that doesn't help=useless 是无用的;unfaithful=a dog beside you every night is loyal=unfaithful 是不忠的;lazy=a dog that walks you home every night isn't idle=lazy 是懒惰的|my trusty bike · a trusty friend|*trust* + *-y*|*trust* 加 *-y*
    `,
  },
});

const quirks = vocabularyTopic({
  id: "c1-words-more-character-2",
  title: t("More character, 2", "更多性格（二）"),
  summary: t(
    "Quirks and weaknesses: impish, daft, needy and demanding; gullible, timid, indecisive and immature; candid and individuality.",
    "小怪癖与弱点：顽皮的、傻乎乎的、需要关心的和要求高的；轻信的、胆小的、优柔寡断的和不成熟的；坦率的和个性。",
  ),
  intro: t(
    "An **impish** grin is playful and a little naughty, a **daft** idea is silly, a **needy** puppy wants attention all the time, and **demanding** work needs a lot of effort. A **gullible** person believes anything, a **timid** rabbit is easily frightened, an **indecisive** person can't make up their mind, and **immature** behavior is childish. A **candid** answer is open and honest, and **individuality** is what makes you different from everyone else.",
    "**impish**（顽皮的）笑容调皮又有点淘气，**daft**（傻乎乎的）主意很蠢，**needy**（需要关心的）小狗时时要人陪，**demanding**（要求高的）工作很费力。**gullible**（轻信的）人什么都信，**timid**（胆小的）兔子容易受惊，**indecisive**（优柔寡断的）人拿不定主意，**immature**（不成熟的）行为很幼稚。**candid**（坦率的）回答开诚布公，**individuality**（个性）是让你与众不同的东西。",
  ),
  prerequisites: ["c1-words-more-character-1"],
  words: [
    word(
      "impish",
      "playful and a little naughty",
      "顽皮的；淘气的",
      "She gave an {impish} grin before hiding her brother's shoes.|solemn sorrowful | The {impish} puppy ran off with my sock.|obedient sleepy | His {impish} sense of humor made the whole class laugh.|serious dull",
      "impulsive imperial",
    ),
    word(
      "daft",
      "silly or foolish",
      "傻乎乎的；愚蠢的",
      "Don't be {daft}: of course you can come with us.|clever wise | It was a {daft} idea to go swimming in December.|sensible brilliant | He wore a {daft} hat with a feather on top for the party.|serious plain",
      "deft draft",
    ),
    word(
      "needy",
      "poor and needing help, or always wanting attention",
      "贫困的；需要关心的",
      "The charity gives warm coats to {needy} families.|wealthy famous | Our new puppy is very {needy} and cries when left alone.|independent calm | The money will buy books for {needy} children in the village.|spoiled lucky",
      "nerdy needle",
    ),
    word(
      "demanding",
      "needing a lot of effort, time or attention",
      "要求高的；费力的",
      "Running a farm is {demanding} work.|easy relaxing | The {demanding} coach made us practice for hours.|lazy relaxed | A newborn baby is very {demanding}.|quiet independent",
      "commanding defending",
    ),
    word(
      "gullible",
      "easily tricked because you believe what people tell you",
      "轻信的；易受骗的",
      "He is so {gullible} that he believed the moon was made of cheese.|suspicious clever | Scammers often target {gullible} people online.|cautious skeptical | Don't be {gullible}: that offer is too good to be true.|smart careful",
      "guilty audible",
    ),
    word(
      "timid timidly",
      "shy and easily frightened",
      "胆小的；羞怯的",
      "The {timid} rabbit hid when we came near.|bold fierce | She is too {timid} to ask questions in class.|confident bossy | He knocked {timidly} on the head teacher's door.|loudly boldly",
      "timed tepid",
    ),
    word(
      "indecisive",
      "unable to make decisions quickly",
      "优柔寡断的",
      "He is so {indecisive} that it takes him an hour to choose an ice cream.|decisive hasty | An {indecisive} captain can't lead the team well.|firm strong | She was {indecisive} about which club to join, so she tried three.|certain clear",
      "incisive decided",
    ),
    word(
      "immature",
      "behaving in a childish way, or not fully grown",
      "不成熟的；幼稚的",
      "It was {immature} of him to sulk when he lost.|sensible grown-up | Throwing food at lunch is {immature} behavior.|polite mature | The {immature} birds can't fly yet.|adult elderly",
      "immaterial premature",
    ),
    word(
      "candid candidly",
      "honest and open, even about difficult things",
      "坦率的；直言的",
      "Thank you for your {candid} answer: I needed to hear the truth.|vague dishonest | In a {candid} interview, the star talked about her early failures.|scripted secretive | She spoke {candidly} about how nervous she had been.|vaguely proudly",
      "candle candidate",
    ),
    word(
      "individuality",
      "the qualities that make someone different from other people",
      "个性；个人特征",
      "The school lets students show their {individuality} through art.|conformity obedience | Each house in the street has its own {individuality}.|dullness copying | Wearing a uniform doesn't mean you lose your {individuality}.|homework uniformity",
      "individual identity",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Impish* is playfully naughty, *daft* is silly, *needy* needs help or attention, *demanding* needs effort, and *gullible* believes anything.",
        "*impish* 调皮淘气，*daft* 傻乎乎，*needy* 需要帮助或关心，*demanding* 费力，*gullible* 什么都信。",
      ),
      meaning: t(
        "*Timid* is easily frightened, *indecisive* can't decide, *immature* is childish, *candid* is openly honest, and *individuality* makes you different.",
        "*timid* 容易受惊，*indecisive* 拿不定主意，*immature* 幼稚，*candid* 开诚布公，*individuality* 让你与众不同。",
      ),
      spell: t(
        "*Gullible* ends in *-ible*; *immature* has a double m; in *indecisive*, the *de* at the end of *decide* becomes *s*.",
        "*gullible* 以 *-ible* 结尾；*immature* 有两个 m；*indecisive* 把 *decide* 末尾的 de 变成 s。",
      ),
    },
    notes: `
      impish|hiding a brother's shoes;a puppy with a sock;a sense of humor that made a class laugh|impish is playfully naughty; impulsive acts without thinking|impish 是顽皮的；impulsive 是冲动的|solemn=a grin before a trick isn't serious and formal=solemn 是严肃的;sorrowful=a grin before hiding shoes isn't sad=sorrowful 是悲伤的;obedient=a puppy that runs off with your sock doesn't do as told=obedient 是听话的;sleepy=a puppy running off isn't tired=sleepy 是困倦的;serious=humor that makes a class laugh isn't grave=serious 是严肃的;dull=a humor that makes everyone laugh isn't boring=dull 是乏味的|an impish grin · impish humor|*imp* + *-ish*|*imp* 加 *-ish*
      daft|of course you can come;swimming in December;a hat with a feather|daft is silly; deft is skilful|daft 是傻乎乎的；deft 是灵巧的|clever=being told not to be silly isn't being told not to be smart=clever 是聪明的;wise=*don't be wise* isn't a kind way to say yes=wise 是明智的;sensible=swimming in December isn't a reasonable idea=sensible 是明智的;brilliant=a cold swim in December isn't a great idea=brilliant 是绝妙的;serious=a hat with a feather on top isn't grave=serious 是严肃的;plain=a hat with a feather isn't simple=plain 是朴素的|don't be daft · a daft idea|*daft* is informal|*daft* 是非正式用语
      needy|coats from a charity;a puppy crying alone;books for village children|needy needs help or attention; nerdy loves study or computers|needy 是贫困的或需要关心的；nerdy 是书呆子气的|wealthy=a charity doesn't give coats to rich families=wealthy 是富有的;famous=coats from a charity go to the poor, not the well-known=famous 是著名的;independent=a puppy that cries when alone isn't fine on its own=independent 是独立的;calm=a crying puppy isn't peaceful=calm 是平静的;spoiled=children who need books aren't given too much=spoiled 是被宠坏的;lucky=children helped with money aren't fortunate already=lucky 是幸运的|needy families · emotionally needy|*need* + *-y*|*need* 加 *-y*
      demanding|running a farm;practice for hours;a newborn baby|demanding needs a lot of effort; commanding gives orders|demanding 是要求高的；commanding 是发号施令的|easy=running a farm isn't simple=easy 是容易的;relaxing=farm work isn't restful=relaxing 是令人放松的;lazy=a coach making you practice for hours isn't idle=lazy 是懒惰的;relaxed=practicing for hours isn't easygoing=relaxed 是随和的;quiet=a newborn baby isn't silent=quiet 是安静的;independent=a newborn baby can't look after itself=independent 是独立的|demanding work · a demanding job|*demand* + *-ing*|*demand* 加 *-ing*
      gullible|the moon made of cheese;targets of scammers;an offer too good to be true|gullible believes anything; guilty did wrong|gullible 是轻信的；guilty 是有罪的|suspicious=someone who believes the moon is cheese doesn't doubt things=suspicious 是怀疑的;clever=believing the moon is cheese isn't smart=clever 是聪明的;cautious=scammers look for people who aren't careful=cautious 是谨慎的;skeptical=scammers target believers, not doubters=skeptical 是持怀疑态度的;smart=*don't be smart* doesn't warn against a bad offer=smart 是精明的;careful=*don't be careful* is the wrong warning about an offer=careful 是小心的|gullible people · too gullible|ends in *-ible*|以 *-ible* 结尾
      timid|a rabbit hiding;afraid to ask questions;knocking on a door|timid is shy and fearful; timed is measured with a clock|timid 是胆小的；timed 是计时的|bold=a rabbit that hides isn't brave=bold 是大胆的;fierce=a hiding rabbit isn't violent=fierce 是凶猛的;confident=someone too shy to ask questions isn't sure of herself=confident 是自信的;bossy=being afraid to ask isn't ordering people about=bossy 是专横的;loudly=a nervous knock isn't noisy=loudly 是大声地;boldly=knocking nervously isn't knocking bravely=boldly 是大胆地|a timid rabbit · knock timidly|*timid* rhymes with *humid*|*timid* 和 *humid* 押韵
      indecisive|an hour for an ice cream;a captain who can't lead;three clubs|indecisive can't decide; incisive is sharp and clear|indecisive 是优柔寡断的；incisive 是犀利的|decisive=taking an hour to choose isn't deciding quickly=decisive 是果断的;hasty=taking an hour isn't hurrying=hasty 是草率的;firm=a captain who can't lead isn't strong in decisions=firm 是坚定的;strong=a captain who can't lead well isn't powerful=strong 是强大的;certain=trying three clubs because you couldn't choose isn't being sure=certain 是确定的;clear=not knowing which club to join isn't having a clear mind=clear 是清楚的|indecisive about · an indecisive leader|*in-* + *decisive*|*in-* 加 *decisive*
      immature|sulking after losing;throwing food;birds that can't fly|immature is childish or not grown; premature is too early|immature 是不成熟的；premature 是过早的|sensible=sulking after a loss isn't wise=sensible 是明智的;grown-up=sulking isn't adult behavior=grown-up 是成熟的;polite=throwing food isn't good manners=polite 是礼貌的;mature=throwing food isn't sensible like an adult=mature 是成熟的;adult=birds that can't fly yet aren't fully grown=adult 是成年的;elderly=birds too young to fly aren't old=elderly 是年老的|immature behavior · immature birds|*im-* + *mature*, double m|*im-* 加 *mature*，双写 m
      candid|needing to hear the truth;an interview about failures;speaking about nerves|candid is openly honest; a candidate is someone hoping to be chosen|candid 是坦率的；candidate 是候选人|vague=an answer that tells you the truth isn't unclear=vague 是含糊的;dishonest=hearing the truth means it wasn't a lie=dishonest 是不诚实的;scripted=talking openly about failures isn't reading prepared words=scripted 是照本宣科的;secretive=talking about failures isn't hiding things=secretive 是守口如瓶的;vaguely=speaking about how nervous you were isn't speaking unclearly=vaguely 是含糊地;proudly=admitting nerves isn't boasting=proudly 是骄傲地|a candid answer · speak candidly|*candid* gives *candor*|*candid* 派生 *candor*
      individuality|art at school;each house in a street;wearing a uniform|individuality makes you different; an individual is one person|individuality 是个性；individual 是个人|conformity=showing yourself through art isn't being like everyone else=conformity 是随大流;obedience=art that shows who you are isn't doing what you're told=obedience 是服从;dullness=each house having its own look isn't being boring=dullness 是乏味;copying=each house having its own style isn't imitating=copying 是模仿;homework=a uniform has nothing to do with school tasks=homework 是家庭作业;uniformity=*lose your sameness* by wearing a uniform makes no sense=uniformity 是一致性|show your individuality · a sense of individuality|*individual* + *-ity*|*individual* 加 *-ity*
    `,
  },
});

/** topics are the word topics of more character. */
export const topics: readonly TopicDef[] = [strengths, quirks].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [strengths, quirks].map((v) => v.batch);
