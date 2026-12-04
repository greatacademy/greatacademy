// C1 words of outdoing and overdoing: verbs with out- that mean doing more or better, and words with over- and
// under- of going past, looking past and being covered (docs/english-curriculum.md §6.7). Chosen from the open
// lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const outWords = vocabularyTopic({
  id: "c1-words-out-and-over-1",
  title: t("Outdoing and overdoing, 1", "超过与过度（一）"),
  summary: t(
    "Verbs with out- that mean more or better: outdo, outgrow, outlive and outshine; outnumber, outweigh, outrun and outsmart; outlast and outpace.",
    "带 out- 表示更多、更好的动词：胜过、长大穿不下、比……活得长、比……出色；数量超过、比……重要、跑过、智胜；比……持久、比……快。",
  ),
  intro: t(
    "Two chefs try to **outdo** each other, children **outgrow** their shoes, tortoises **outlive** their owners, and a young player **outshines** the stars. Girls **outnumber** boys in a class, the benefits **outweigh** the risks, a rabbit **outruns** a fox, and a fox **outsmarts** a dog. Good boots **outlast** cheap ones, and demand **outpaces** supply.",
    "两位厨师互相 **outdo**（胜过），孩子 **outgrow**（长大穿不下）鞋子，乌龟 **outlive**（比……活得长）主人，年轻球员 **outshines**（胜过）明星。班上女生 **outnumber**（数量多于）男生，好处 **outweigh**（大于）风险，兔子 **outruns**（跑过）狐狸，狐狸 **outsmarts**（智胜）狗。好靴子 **outlast**（比……耐穿）便宜的，需求 **outpaces**（超过）供应。",
  ),
  prerequisites: ["b2-words-comparing-and-contrasting"],
  words: [
    word(
      "outdo outdoes outdid outdone outdoing",
      "to do better than someone else",
      "胜过；超越",
      "The two chefs kept trying to {outdo} each other with fancier cakes.|bore forget | Not to be {outdone}, her sister sang an even louder song.|fed washed | This year's fair {outdid} every one before it.|lost forgot",
      "undo overdo",
    ),
    word(
      "outgrow outgrows outgrew outgrown outgrowing",
      "to grow too big for something, or to stop liking it as you get older",
      "长大穿不下；长大后不再喜欢",
      "Children {outgrow} their shoes so fast that they need new ones every year.|polish lace | He has {outgrown} his love of cartoons and now reads novels.|doubled shared | She {outgrew} her old bike and needed a bigger one.|polished repaired",
      "outgoing ingrown",
    ),
    word(
      "outlive outlives outlived outliving",
      "to live or last longer than someone or something",
      "比……活得长；比……持久",
      "Tortoises often {outlive} their owners.|feed scare | The old oak tree has {outlived} the people who planted it.|watered pruned | The rule has {outlived} its use and should be dropped.|doubled improved",
      "outline outlaw",
    ),
    word(
      "outshine outshines outshone outshining",
      "to be much better than others, or to shine more brightly",
      "胜过；比……更出色",
      "The young player {outshone} the older stars and was named best player.|envied disappointed | The full moon {outshines} the stars around it.|feeds warms | She always {outshines} her classmates in spelling tests.|blames tickles",
      "outside sunshine",
    ),
    word(
      "outnumber outnumbers outnumbered outnumbering",
      "to be more in number than another group",
      "在数量上超过",
      "In our class, girls {outnumber} boys three to one.|marry teach | The visitors were {outnumbered} by the pigeons in the square.|fed photographed | Trees {outnumber} people in this quiet village, by a hundred to one.|plant visit",
      "number outer",
    ),
    word(
      "outweigh outweighs outweighed outweighing",
      "to be more important or greater than something else",
      "比……重要；超过",
      "The benefits of exercise far {outweigh} the risks.|cause hide | For her, the joy of the trip {outweighed} the cost.|paid lowered | Does the good {outweigh} the bad?|eat follow",
      "weight outwit",
    ),
    word(
      "outrun outruns outran outrunning",
      "to run faster or further than someone, or to grow bigger than something",
      "跑得比……快；超出",
      "The rabbit {outran} the fox and escaped into its burrow.|chased caught | You can't {outrun} a cheetah, the fastest animal on land.|tame feed | Our spending has {outrun} our income this month.|saved shrunk",
      "outer rerun",
    ),
    word(
      "outsmart outsmarts outsmarted outsmarting",
      "to win against someone by being cleverer",
      "比……更聪明；智胜",
      "The clever fox {outsmarted} the farmer's dog.|fed bathed | Can a computer {outsmart} a chess champion?|feed paint | She {outsmarts} her brother at every board game.|carries tickles",
      "smart upstart",
    ),
    word(
      "outlast outlasts outlasted outlasting",
      "to continue or last longer than someone or something",
      "比……持久；比……耐久",
      "These leather boots will {outlast} cheap ones by years.|cost weigh | The runner {outlasted} everyone else in the long race.|tripped carried | Good friendships {outlast} school days.|start cause",
      "outcast last",
    ),
    word(
      "outpace outpaces outpaced outpacing",
      "to go or grow faster than someone or something",
      "超过；比……快",
      "Demand for the toy {outpaced} supply, and shops ran out.|matched slowed | The young cyclist {outpaced} the whole group up the hill.|followed trailed | Technology is changing at a speed that {outpaces} the law.|obeys writes",
      "pace outpost",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Chefs *outdo* each other, children *outgrow* shoes, tortoises *outlive* owners, stars are *outshone*, and girls *outnumber* boys.",
        "厨师互相 *outdo*，孩子 *outgrow* 鞋子，乌龟 *outlive* 主人，明星被 *outshone*，女生 *outnumber* 男生。",
      ),
      meaning: t(
        "Benefits *outweigh* risks, a rabbit *outruns* a fox, a fox *outsmarts* a dog, good boots *outlast* cheap ones, and demand *outpaces* supply.",
        "好处 *outweigh* 风险，兔子 *outruns* 狐狸，狐狸 *outsmarts* 狗，好靴子 *outlast* 便宜的，需求 *outpaces* 供应。",
      ),
      spell: t(
        "These verbs keep the forms of their second part: *outdid*, *outgrew*, *outshone*, *outran*; *outrun* doubles to *outrunning*.",
        "这些动词沿用后半部分的变化：*outdid*、*outgrew*、*outshone*、*outran*；*outrun* 双写成 *outrunning*。",
      ),
    },
    notes: `
      outdo|two chefs and their cakes;a sister singing louder;this year's fair|outdo is to do better than; undo is to reverse|outdo 是胜过；undo 是撤销|bore=fancier cakes are meant to beat the other chef, not bore him=bore 是使厌烦;forget=chefs making fancier cakes are competing, not forgetting=forget 是忘记;fed=singing louder is about not being beaten=feed 是喂;washed=a louder song isn't about washing=wash 是洗;lost=a fair better than all before didn't lose=lose 是输;forgot=a fair can't forget other fairs=forget 是忘记|outdo each other · not to be outdone|*outdo*, *outdid*, *outdone*|*outdo* 变 *outdid*、*outdone*
      outgrow|shoes every year;a love of cartoons;an old bike|outgrow grows too big for; outgoing is friendly|outgrow 是长大穿不下；outgoing 是外向的|polish=polishing shoes doesn't mean you need new ones=polish 是擦亮;lace=lacing shoes doesn't make them too small=lace 是系鞋带;doubled=a love that doubled wouldn't end=double 是加倍;shared=sharing a love doesn't make him read novels instead=share 是分享;polished=polishing a bike doesn't make it too small=polish 是擦亮;repaired=a repaired bike isn't too small=repair 是修理|outgrow clothes · outgrow a habit|*outgrow*, *outgrew*, *outgrown*|*outgrow* 变 *outgrew*、*outgrown*
      outlive|tortoises and owners;an old oak tree;an old rule|outlive lives longer than; outline is a shape|outlive 是比……活得长；outline 是轮廓|feed=a tortoise can't feed its owner=feed 是喂;scare=tortoises are known for long lives=scare 是吓;watered=a tree can't water people=water 是浇水;pruned=a tree can't cut people back=prune 是修剪;doubled=a rule can't double its use and then be dropped=double 是加倍;improved=an improved rule wouldn't be dropped=improve 是改进|outlive its use · outlive your parents|*outlive* has a silent final *e*|*outlive* 词尾 *e* 不发音
      outshine|a young player and older stars;the full moon;a top speller|outshine is better than; sunshine is the sun's light|outshine 是胜过；sunshine 是阳光|envied=being named best means doing better=envy 是羡慕;disappointed=a player named best didn't let the stars down=disappoint 是使失望;feeds=the moon can't feed stars=feed 是喂;warms=the moon doesn't heat stars=warm 是使温暖;blames=doing best in spelling isn't blaming=blame 是责怪;tickles=spelling tests don't involve tickling=tickle 是挠痒|outshine the others · outshone|*outshine*, *outshone*|*outshine* 变 *outshone*
      outnumber|girls and boys in a class;pigeons in a square;trees in a village|outnumber is more in number; number is a figure|outnumber 是数量超过；number 是数字|marry=three to one is a count=marry 是结婚;teach=girls don't teach boys three to one=teach 是教;fed=pigeons don't feed people=feed 是喂;photographed=pigeons can't take photos=photograph 是拍照;plant=a hundred to one is a count=plant 是种;visit=trees can't visit people=visit 是拜访|outnumber X by · be outnumbered|*outnumber* has no hyphen|*outnumber* 不加连字符
      outweigh|exercise and risks;the joy and the cost;good and bad|outweigh is more important than; weight is how heavy|outweigh 是比……重要；weight 是重量|cause=exercise doesn't cause its benefits to beat risks=cause 是导致;hide=benefits don't hide the risks=hide 是隐藏;paid=joy can't pay a cost=pay 是付;lowered=joy doesn't make a cost lower=lower 是降低;eat=good can't eat bad=eat 是吃;follow=the question compares good and bad=follow 是跟随|far outweigh · the benefits outweigh the risks|*outweigh* has *eigh*|*outweigh* 含 *eigh*
      outrun|a rabbit and a fox;a cheetah;spending and income|outrun runs faster than; rerun is to show again|outrun 是跑过；rerun 是重播|chased=the rabbit escaped, so it was the one chased=chase 是追;caught=a rabbit can't catch a fox=catch 是抓;tame=being the fastest animal is about speed=tame 是驯服;feed=the fastest animal is about running=feed 是喂;saved=spending can't save income=save 是存;shrunk=spending more than you earn isn't shrinking=shrink 是缩小|outrun the fox · outrun your income|*outrun*, *outran*, *outrunning*|*outrun* 变 *outran*、*outrunning*
      outsmart|a fox and a dog;a computer and a champion;board games|outsmart wins by being cleverer; an upstart is a newcomer who acts too important|outsmart 是智胜；upstart 是自以为是的新人|fed=a clever fox beats the dog=feed 是喂;bathed=a fox can't give a dog a bath=bathe 是洗澡;feed=a computer can't feed a person=feed 是喂;paint=chess is about thinking=paint 是画;carries=board games are won with your head=carry 是背;tickles=winning board games isn't tickling=tickle 是挠痒|outsmart someone · be outsmarted|*outsmart* is one word|*outsmart* 是一个词
      outlast|boots and cheap ones;a long race;friendships and school days|outlast lasts longer; an outcast is someone left out|outlast 是比……持久；outcast 是被排斥的人|cost=boots can't cost shoes by years=cost 是花费;weigh=lasting by years is about time=weigh 是称重;tripped=lasting a long race means staying in it=trip 是绊倒;carried=a runner doesn't carry the others=carry 是背;start=friendships don't start school days=start 是开始;cause=friendships can't make school days happen=cause 是导致|outlast the rest · outlast the competition|*outlast* ends in *-st*|*outlast* 以 *-st* 结尾
      outpace|demand and supply;a young cyclist;technology and the law|outpace goes faster than; an outpost is a far-off station|outpace 是比……快；outpost 是前哨|matched=if demand matched supply, shops wouldn't run out=match 是匹配;slowed=demand can't slow supply into running out=slow 是放慢;followed=a cyclist who is faster goes ahead=follow 是跟随;trailed=to trail is to be behind=trail 是落后;obeys=changing faster than the law is not obeying it=obey 是遵守;writes=technology doesn't write laws=write 是写|outpace demand · outpace rivals|*outpace* ends in *-ace*|*outpace* 以 *-ace* 结尾
    `,
  },
});

const overWords = vocabularyTopic({
  id: "c1-words-out-and-over-2",
  title: t("Outdoing and overdoing, 2", "超过与过度（二）"),
  summary: t(
    "Going past and being covered: overshadow, overstep, overlook and overhear; overflow, overtake, overdue and overgrown; underneath and amid.",
    "越过与覆盖：使黯然失色、越界、忽视或俯瞰、无意中听到；溢出、超车、过期的、杂草丛生的；在下面、在……之中。",
  ),
  intro: t(
    "Rain **overshadows** a sports day, a player **oversteps** the line, a hotel room **overlooks** the sea, and you **overhear** a secret plan. A bath **overflows**, a bus **overtakes** a tractor, a library book is **overdue**, and a garden is **overgrown** with weeds. Keys lie **underneath** a pile of papers, and a little house stands **amid** tall trees.",
    "雨给运动会 **overshadows**（蒙上阴影），球员 **oversteps**（越过）线，酒店房间 **overlooks**（俯瞰）大海，你 **overhear**（无意中听到）秘密计划。浴缸 **overflows**（溢出），公共汽车 **overtakes**（超过）拖拉机，图书馆的书 **overdue**（过期），花园 **overgrown**（长满）杂草。钥匙在一堆纸 **underneath**（下面），小房子立在高树 **amid**（之中）。",
  ),
  prerequisites: ["c1-words-out-and-over-1"],
  words: [
    word(
      "overshadow overshadows overshadowed overshadowing",
      "to make something seem less important or less happy",
      "使黯然失色；给……蒙上阴影",
      "The heavy rain {overshadowed} the school sports day.|brightened cheered | Her success was {overshadowed} by her brother's fame.|copied invented | Tall buildings {overshadow} the little park.|water plant",
      "shadow overshot",
    ),
    word(
      "overstep oversteps overstepped overstepping",
      "to go beyond what is allowed or proper",
      "越过（界限）；越权",
      "The player {overstepped} the line, and the point was lost.|painted guarded | You {overstepped} the rules when you read her diary.|followed obeyed | A guest should never {overstep} the limits of good manners.|teach admire",
      "step doorstep",
    ),
    word(
      "overlook overlooks overlooked overlooking",
      "to fail to notice something, or to have a view of a place from above",
      "忽视；俯瞰",
      "We {overlooked} one small mistake, so the answer was wrong.|corrected fixed | Our hotel room {overlooked} the sea.|swam sank | Please {overlook} his rudeness, because he's very tired.|copy praise",
      "outlook look",
    ),
    word(
      "overhear overhears overheard overhearing",
      "to hear what other people say without them knowing",
      "无意中听到",
      "I {overheard} my parents planning a surprise party.|ignored forgot | Speak quietly so that nobody can {overhear} us.|see hug | She {overhears} the strangest things on the bus.|eats paints",
      "overhead hear",
    ),
    word(
      "overflow overflows overflowed overflowing",
      "to be so full that the contents spill over the edge",
      "溢出；满溢",
      "The bath {overflowed} because I forgot to turn off the tap.|froze emptied | The river {overflows} every spring after the snow melts.|freezes dries | The hall was {overflowing} with excited fans.|sleeping freezing",
      "overflew flow",
    ),
    word(
      "overtake overtakes overtook overtaken overtaking",
      "to go past a moving vehicle or person, or to become greater than something",
      "超过；赶上",
      "The bus {overtook} a slow tractor on the hill.|repaired parked | Never {overtake} on a sharp bend.|cook knit | Phones soon {overtook} cameras as the way most people take photos.|followed copied",
      "undertake overturn",
    ),
    word(
      "overdue",
      "late, or not done by the time it should have been",
      "过期的；迟到的；早该有的",
      "My library book is two weeks {overdue}, so I must pay a small fine.|early new | The train is long {overdue}, and we're still waiting.|gone here | A visit to my grandmother is {overdue}, because I haven't seen her for months.|finished cancelled",
      "overdo due",
    ),
    word(
      "overgrown",
      "covered with plants that have grown too much",
      "长满杂草的；杂草丛生的",
      "The old garden was {overgrown} with weeds.|paved swept | We pushed through the {overgrown} path, cutting back branches.|neat tidy | The house was hidden behind {overgrown} bushes.|trimmed tiny",
      "overthrown grown",
    ),
    word(
      "underneath",
      "under something, often so that it is hidden",
      "在……下面；在……底下",
      "The keys were {underneath} a pile of papers, so I couldn't see them.|above beside | {Underneath} his shy smile, he was very excited.|Above Beyond | Wear a warm vest {underneath} your coat.|outside atop",
      "beneath underground",
    ),
    word(
      "amid",
      "in the middle of, or surrounded by",
      "在……之中；在……当中",
      "The little house stood {amid} the trees, hidden on every side.|beyond outside | She stayed calm {amid} the noise and confusion.|toward beneath | The game went on {amid} loud cheers from the crowd.|inside upon",
      "admit amend",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Rain *overshadows* a sports day, a player *oversteps* a line, a room *overlooks* the sea, you *overhear* a plan, and a bath *overflows*.",
        "雨给运动会 *overshadows*，球员 *oversteps* 线，房间 *overlooks* 大海，你 *overhear* 计划，浴缸 *overflows*。",
      ),
      meaning: t(
        "A bus *overtakes* a tractor, a late book is *overdue*, a weedy garden is *overgrown*, keys hide *underneath* papers, and a house stands *amid* trees.",
        "公共汽车 *overtakes* 拖拉机，晚还的书 *overdue*，长草的花园 *overgrown*，钥匙藏在纸 *underneath*，房子立在树 *amid*。",
      ),
      spell: t(
        "*Overstep* doubles to *overstepped*; *overtake* gives *overtook* and *overtaken*; *overhear* gives *overheard*.",
        "*overstep* 双写成 *overstepped*；*overtake* 变 *overtook*、*overtaken*；*overhear* 变 *overheard*。",
      ),
    },
    notes: `
      overshadow|rain on a sports day;a brother's fame;tall buildings and a park|overshadow makes less important or less happy; a shadow is a dark shape|overshadow 是蒙上阴影；shadow 是影子|brightened=heavy rain makes a sports day worse=brighten 是使明亮;cheered=rain doesn't make a day happier=cheer 是使高兴;copied=fame can't copy a success=copy 是抄;invented=a brother's fame doesn't invent her success=invent 是发明;water=buildings can't water a park=water 是浇水;plant=buildings don't plant parks=plant 是种植|overshadow the day · be overshadowed by|*overshadow* is one word|*overshadow* 是一个词
      overstep|a player and a line;reading a diary;a guest and manners|overstep goes beyond a limit; a doorstep is the step at a door|overstep 是越界；doorstep 是门阶|painted=the point was lost for going over the line=paint 是画;guarded=guarding a line wouldn't lose a point=guard 是守;followed=reading her diary breaks the rules=follow 是遵守;obeyed=reading a diary isn't obeying rules=obey 是服从;teach=a guest isn't there to teach manners=teach 是教;admire=never going past limits is the advice=admire 是欣赏|overstep the mark · overstep the limits|*overstep*, *overstepped*|*overstep* 变 *overstepped*
      overlook|one small mistake;a hotel room and the sea;rudeness when tired|overlook misses or looks down on; an outlook is a view of the future|overlook 是忽视或俯瞰；outlook 是展望|corrected=a corrected mistake wouldn't make the answer wrong=correct 是改正;fixed=a fixed mistake leaves a right answer=fix 是修正;swam=a room can't swim=swim 是游泳;sank=a hotel room didn't sink=sink 是下沉;copy=you're asked to let it pass=copy 是模仿;praise=rudeness isn't praised=praise 是表扬|overlook a mistake · overlook the sea|*overlook* has *oo*|*overlook* 含 *oo*
      overhear|parents planning a party;speaking quietly;the bus|overhear hears by chance; overhead is above your head|overhear 是无意中听到；overhead 是头顶上方|ignored=you know the plan because you heard it=ignore 是不理;forgot=you couldn't tell about the party if you forgot=forget 是忘记;see=speaking quietly stops hearing, not seeing=see 是看见;hug=speaking quietly has nothing to do with hugs=hug 是拥抱;eats=strange things on a bus are heard=eat 是吃;paints=she doesn't paint things on the bus=paint 是画|overhear a talk · overheard|*overhear*, *overheard*|*overhear* 变 *overheard*
      overflow|a bath with the tap on;a river after snow melts;a hall of fans|overflow spills over the edge; overflew is the past of overfly|overflow 是溢出；overflew 是飞越的过去式|froze=a bath with the tap left on fills up=freeze 是结冰;emptied=a running tap doesn't empty a bath=empty 是倒空;freezes=melting snow fills the river=freeze 是结冰;dries=melting snow adds water=dry 是干涸;sleeping=a hall can't sleep=sleep 是睡;freezing=excited fans fill a hall=freeze 是冻|overflow with · overflowing with joy|*overflow*, *overflowed*|*overflow* 变 *overflowed*
      overtake|a bus and a tractor;a sharp bend;phones and cameras|overtake goes past; undertake is to start a job|overtake 是超过；undertake 是承担|repaired=a bus can't repair a tractor=repair 是修理;parked=a bus doesn't park a tractor=park 是停车;cook=nobody cooks on a bend=cook 是做饭;knit=knitting has nothing to do with a bend=knit 是织;followed=phones became more used than cameras=follow 是跟随;copied=becoming the main way is going past=copy 是模仿|overtake a car · be overtaken by events|*overtake*, *overtook*, *overtaken*|*overtake* 变 *overtook*、*overtaken*
      overdue|a library book and a fine;a train still waited for;a visit to grandmother|overdue is late; overdo is to do too much|overdue 是过期的；overdo 是做得过头|early=you don't pay a fine for being early=early 是早的;new=a book two weeks new isn't English=new 是新的;gone=we're still waiting, so it hasn't come=gone 是走了的;here=if it were here, we wouldn't wait=here 是在这里;finished=not seeing her for months means the visit hasn't happened=finished 是完成的;cancelled=a visit she wants to make isn't cancelled=cancelled 是取消的|long overdue · overdue books|*overdue* ends in *-ue*|*overdue* 以 *-ue* 结尾
      overgrown|an old garden with weeds;a path with branches;bushes hiding a house|overgrown is covered with plants; overthrown is removed from power|overgrown 是杂草丛生的；overthrown 是被推翻的|paved=weeds grow where there are plants, not stone=paved 是铺过的;swept=a garden full of weeds wasn't swept=swept 是打扫过的;neat=cutting back branches means it isn't neat=neat 是整洁的;tidy=a path needing branches cut isn't tidy=tidy 是整齐的;trimmed=trimmed bushes don't hide a house=trimmed 是修剪过的;tiny=tiny bushes can't hide a house=tiny 是极小的|overgrown with · an overgrown path|*overgrown* ends in *-own*|*overgrown* 以 *-own* 结尾
      underneath|keys under papers;a shy smile;a vest and a coat|underneath is under and often hidden; underground is below the earth|underneath 是在下面；underground 是地下的|above=keys above papers could be seen=above 是在上面;beside=keys beside papers could be seen=beside 是在旁边;above/Above=his feeling was hidden behind his smile=above 是在上面;beyond/Beyond=his excitement was hidden under his smile=beyond 是超出;outside=a vest goes under a coat=outside 是在外面;atop=a vest isn't worn on top of a coat=atop 是在顶上|underneath the bed · from underneath|*underneath* has *ea* twice|*underneath* 有两个 *ea*
      amid|a house among trees;calm in noise;cheers from a crowd|amid is in the middle of; admit is to say something is true|amid 是在……之中；admit 是承认|beyond=hidden on every side means surrounded=beyond 是在远处;outside=hidden on every side means inside the trees=outside 是在外面;toward=calm in noise means in the middle of it=toward 是朝向;beneath=noise isn't under her=beneath 是在下面;inside=you can't be inside cheers=inside 是在里面;upon=a game doesn't go on top of cheers=upon 是在上面|amid the noise · amid cheers|*amid* is short for *amidst*|*amid* 是 *amidst* 的简写
    `,
  },
});

/** topics are the word topics of outdoing and overdoing. */
export const topics: readonly TopicDef[] = [outWords, overWords].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [outWords, overWords].map((v) => v.batch);
