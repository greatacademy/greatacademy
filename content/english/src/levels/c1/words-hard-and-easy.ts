// C1 words of hard and easy: hard and tiring work, and ease, dullness and relief
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const hard = vocabularyTopic({
  id: "c1-words-hard-and-easy-1",
  title: t("Hard and easy, 1", "难与易（一）"),
  summary: t(
    "Hard and tiring work: grueling, arduous, strenuous and laborious; painstaking, tiresome and troublesome; cumbersome, fiddly and ordeal.",
    "艰苦累人的事：累垮人的、艰巨的、费力的和费工夫的；煞费苦心的、令人厌烦的和麻烦的；笨重的、费事的和磨难。",
  ),
  intro: t(
    "A **grueling** race leaves you exhausted, an **arduous** journey is long and hard, **strenuous** exercise needs a lot of effort, and **laborious** work is slow and hard. **Painstaking** care pays attention to every detail, a **tiresome** wait is boring and annoying, and a **troublesome** printer causes problems. A **cumbersome** suitcase is big and heavy, **fiddly** work needs careful fingers, and an **ordeal** is a very unpleasant experience.",
    "**grueling**（累垮人的）比赛让你筋疲力尽，**arduous**（艰巨的）旅程又长又难，**strenuous**（费力的）运动很耗体力，**laborious**（费工夫的）工作又慢又辛苦。**painstaking**（煞费苦心的）细心照顾到每个细节，**tiresome**（令人厌烦的）等待又无聊又恼人，**troublesome**（麻烦的）打印机总出问题。**cumbersome**（笨重的）箱子又大又沉，**fiddly**（费事的）活儿需要灵巧的手指，**ordeal**（磨难）是非常痛苦的经历。",
  ),
  prerequisites: ["c1-words-more-character-2"],
  words: [
    word(
      "grueling",
      "very hard and tiring",
      "累垮人的；极其艰苦的",
      "The marathon was a {grueling} race in the summer heat.|relaxing gentle | After a {grueling} day of moving house, we fell asleep at once.|lazy restful | The climbers faced a {grueling} twelve-hour climb.|pleasant short",
      "cruel growling",
    ),
    word(
      "arduous",
      "needing a lot of effort over a long time",
      "艰巨的；艰难的",
      "The explorers made an {arduous} journey across the desert.|easy brief | Cleaning up after the flood was an {arduous} task.|simple quick | The path to the top is steep and {arduous}.|flat gentle",
      "ardent ambitious",
    ),
    word(
      "strenuous strenuously",
      "needing a lot of physical effort or energy",
      "费力的；奋力的",
      "Avoid {strenuous} exercise for a week after the operation.|gentle light | The hike was more {strenuous} than we expected, with many steep hills.|relaxing boring | They worked {strenuously} to finish the bridge before winter.|lazily slowly",
      "stressful tenuous",
    ),
    word(
      "laborious laboriously",
      "taking a lot of time and effort",
      "费工夫的；吃力的",
      "Copying books by hand was a {laborious} process.|speedy easy | Writing the report was slow and {laborious}.|fun short | She {laboriously} checked every page for mistakes.|carelessly quickly",
      "laboratory glorious",
    ),
    word(
      "painstaking painstakingly",
      "very careful and thorough",
      "煞费苦心的；一丝不苟的",
      "The model ship was built with {painstaking} care.|careless hurried | After {painstaking} research, they found the old map.|quick sloppy | The broken vase was {painstakingly} glued back together.|roughly hastily",
      "painful breathtaking",
    ),
    word(
      "tiresome",
      "boring and annoying",
      "令人厌烦的；讨厌的",
      "Waiting in long queues is {tiresome}.|exciting thrilling | His {tiresome} jokes made everyone groan.|hilarious clever | Filling in the same form again was a {tiresome} job.|delightful fascinating",
      "tireless lonesome",
    ),
    word(
      "troublesome",
      "causing problems or difficulty",
      "麻烦的；令人烦恼的",
      "The {troublesome} printer jammed three times today.|reliable helpful | A {troublesome} cough kept her awake at night.|mild pleasant | Weeds can be {troublesome} for gardeners.|useful harmless",
      "troubled wholesome",
    ),
    word(
      "cumbersome",
      "large and heavy and hard to carry or use, or slow and complicated",
      "笨重的；繁琐的",
      "The old computer was large and {cumbersome}.|handy portable | Carrying the {cumbersome} suitcase up the stairs took ages.|light tiny | The rules for joining were {cumbersome}, with ten forms to fill in.|simple quick",
      "cucumber burdensome",
    ),
    word(
      "fiddly",
      "needing careful use of the fingers because the parts are small",
      "费事的；需要细致手工的",
      "Tying tiny knots for a bracelet is {fiddly}.|simple loud | The phone's buttons are so small that they are {fiddly} to press.|easy pleasant | Putting together the model's tiny parts was {fiddly}.|rough huge",
      "fiddle fizzy",
    ),
    word(
      "ordeal ordeals",
      "a very difficult or unpleasant experience",
      "磨难；痛苦的经历",
      "Being lost in the forest overnight was a terrible {ordeal}.|treat holiday | The long flight with a crying baby was an {ordeal}.|pleasure luxury | She talked about her {ordeal} after the storm destroyed her home.|celebration success",
      "order ideal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Grueling* exhausts you, *arduous* is long and hard, *strenuous* needs physical effort, *laborious* is slow and hard, and *painstaking* is very careful.",
        "*grueling* 让人精疲力竭，*arduous* 又长又难，*strenuous* 很耗体力，*laborious* 又慢又辛苦，*painstaking* 非常细心。",
      ),
      meaning: t(
        "*Tiresome* is boring and annoying, *troublesome* causes problems, *cumbersome* is big and awkward, *fiddly* needs careful fingers, and an *ordeal* is a terrible experience.",
        "*tiresome* 无聊又恼人，*troublesome* 惹麻烦，*cumbersome* 又大又笨，*fiddly* 需要灵巧的手指，*ordeal* 是可怕的经历。",
      ),
      spell: t(
        "*Grueling* has one l in American spelling (*gruelling* in British); *arduous* has *-uous*; *strenuous* has *-uous* too.",
        "*grueling* 在美式拼写中有一个 l（英式为 *gruelling*）；*arduous* 以 *-uous* 结尾；*strenuous* 也是 *-uous*。",
      ),
    },
    notes: `
      grueling|a marathon in summer heat;a day of moving house;a twelve-hour climb|grueling is exhausting; cruel is unkind|grueling 是累垮人的；cruel 是残忍的|relaxing=a marathon in the heat isn't restful=relaxing 是令人放松的;gentle=a marathon in summer heat isn't mild=gentle 是温和的;lazy=a day of moving house isn't spent doing nothing=lazy 是懒散的;restful=falling asleep at once means the day wasn't calm=restful 是宁静的;pleasant=a twelve-hour climb isn't enjoyable=pleasant 是愉快的;short=twelve hours isn't a little while=short 是短暂的|a grueling race · grueling hours|British *gruelling*|英式拼写 *gruelling*
      arduous|a desert journey;cleaning up after a flood;a steep path|arduous is long and hard; ardent is full of feeling|arduous 是艰巨的；ardent 是热情的|easy=crossing a desert isn't simple to do=easy 是容易的;brief=a journey across a desert isn't short=brief 是短暂的;simple=cleaning up after a flood isn't uncomplicated=simple 是简单的;quick=a flood clean-up takes a long time=quick 是快速的;flat=a steep path isn't level=flat 是平坦的;gentle=a steep path doesn't rise slowly=gentle 是平缓的|an arduous journey · an arduous task|*ardu-* + *-ous*|*ardu-* 加 *-ous*
      strenuous|after an operation;steep hills;a bridge before winter|strenuous needs physical effort; stressful causes worry|strenuous 是费力的；stressful 是有压力的|gentle=after an operation, gentle exercise is allowed, so what you avoid is the hard kind=gentle 是轻柔的;light=doctors don't forbid easy exercise=light 是轻松的;relaxing=many steep hills don't make a hike restful=relaxing 是令人放松的;boring=steep hills make a hike hard, not dull=boring 是无聊的;lazily=finishing before winter needs hard work=lazily 是懒散地;slowly=racing to finish before winter isn't taking your time=slowly 是缓慢地|strenuous exercise · work strenuously|*strenuous* ends in *-uous*|*strenuous* 以 *-uous* 结尾
      laborious|copying books by hand;writing a slow report;checking every page|laborious takes much effort; laboratory is a room for science|laborious 是费工夫的；laboratory 是实验室|speedy=copying by hand isn't fast=speedy 是快速的;easy=copying books by hand isn't simple=easy 是容易的;fun=slow work isn't enjoyable=fun 是有趣的;short=slow writing doesn't take little time=short 是短的;carelessly=checking every page isn't done without care=carelessly 是粗心地;quickly=checking every single page isn't fast=quickly 是迅速地|a laborious process · laboriously check|*labor* + *-ious*|*labor* 加 *-ious*
      painstaking|a model ship;research for an old map;gluing a vase|painstaking is very careful; painful hurts|painstaking 是煞费苦心的；painful 是疼痛的|careless=a model ship takes great care=careless 是粗心的;hurried=building a model ship isn't rushed=hurried 是匆忙的;quick=research that finds an old map isn't fast=quick 是快速的;sloppy=finding the map needed careful work=sloppy 是马虎的;roughly=a glued vase isn't put together without care=roughly 是粗略地;hastily=putting a broken vase together isn't done in a hurry=hastily 是匆忙地|painstaking care · painstakingly glued|*pains* + *taking*, one word|*pains* 加 *taking*，写成一个词
      tiresome|long queues;jokes that make people groan;filling a form again|tiresome is boring and annoying; tireless never gets tired|tiresome 是令人厌烦的；tireless 是不知疲倦的|exciting=waiting in queues isn't thrilling=exciting 是令人兴奋的;thrilling=standing in a queue doesn't excite you=thrilling 是激动人心的;hilarious=jokes that make people groan aren't very funny=hilarious 是非常好笑的;clever=jokes that make everyone groan aren't smart=clever 是聪明的;delightful=filling in the same form again isn't lovely=delightful 是令人愉快的;fascinating=a form filled in twice isn't interesting=fascinating 是迷人的|a tiresome wait · tiresome jokes|*tire* + *-some*|*tire* 加 *-some*
      troublesome|a printer jamming;a cough at night;weeds for gardeners|troublesome causes problems; troubled is worried|troublesome 是麻烦的；troubled 是忧虑的|reliable=a printer that jams three times can't be relied on=reliable 是可靠的;helpful=a jamming printer doesn't help=helpful 是有帮助的;mild=a cough that keeps you awake isn't slight=mild 是轻微的;pleasant=a cough isn't nice=pleasant 是令人愉快的;useful=weeds don't help gardeners=useful 是有用的;harmless=weeds do cause damage in gardens=harmless 是无害的|a troublesome cough · troublesome weeds|*trouble* + *-some*|*trouble* 加 *-some*
      cumbersome|an old computer;a suitcase on the stairs;ten forms to fill in|cumbersome is big and awkward; a cucumber is a vegetable|cumbersome 是笨重的；cucumber 是黄瓜|handy=a large old computer isn't easy to use=handy 是方便的;portable=a large computer isn't easy to carry=portable 是便携的;light=a suitcase that takes ages to carry isn't light=light 是轻的;tiny=a suitcase that takes ages to carry up isn't small=tiny 是微小的;simple=ten forms aren't easy=simple 是简单的;quick=ten forms take a long time=quick 是快捷的|cumbersome rules · large and cumbersome|*cumber* + *-some*|*cumber* 加 *-some*
      fiddly|tiny knots;small buttons;a model's tiny parts|fiddly needs careful fingers; fizzy has bubbles|fiddly 是费事的；fizzy 是起泡的|simple=tying tiny knots isn't easy=simple 是简单的;loud=tying knots makes no noise=loud 是吵闹的;easy=buttons too small to press aren't easy=easy 是容易的;pleasant=pressing tiny buttons isn't enjoyable=pleasant 是令人愉快的;rough=putting tiny parts together isn't coarse work=rough 是粗糙的;huge=tiny parts aren't very big=huge 是巨大的|fiddly work · fiddly to use|*fiddle* + *-y*, the e dropped|*fiddle* 加 *-y*，去掉 e
      ordeal|a night lost in a forest;a flight with a crying baby;a storm that destroyed a home|an ordeal is a terrible experience; an order is an instruction|ordeal 是磨难；order 是命令|treat=being lost overnight isn't a special pleasure=treat 是款待;holiday=a night lost in the forest isn't time off for fun=holiday 是假期;pleasure=a long flight with a crying baby isn't enjoyable=pleasure 是乐事;luxury=a flight with a crying baby isn't great comfort=luxury 是奢侈;celebration=losing your home isn't a happy event=celebration 是庆祝;success=a storm that destroyed a home isn't an achievement=success 是成功|a terrible ordeal · go through an ordeal|*ordeal* is or · DEAL|*ordeal* 读 or · DEAL
    `,
  },
});

const easy = vocabularyTopic({
  id: "c1-words-hard-and-easy-2",
  title: t("Hard and easy, 2", "难与易（二）"),
  summary: t(
    "Ease, dullness and relief: effortless, hassle, unmanageable and adversity; uneventful, tedium, monotony and respite; enviable and unenviable.",
    "轻松、乏味与喘息：毫不费力的、麻烦事、难以控制的和逆境；平淡无事的、单调乏味、千篇一律和暂缓；令人羡慕的和不值得羡慕的。",
  ),
  intro: t(
    "An **effortless** dive looks easy, a **hassle** is something annoying that takes effort, an **unmanageable** pile is too big to deal with, and **adversity** is a time of great difficulty. An **uneventful** flight has nothing unusual happen, **tedium** is boredom, **monotony** is sameness with no change, and a **respite** is a short rest from something hard. An **enviable** life is one others would like to have, and an **unenviable** job is one nobody wants.",
    "**effortless**（毫不费力的）跳水看起来很轻松，**hassle**（麻烦事）是又烦人又费劲的事，**unmanageable**（难以控制的）一堆东西多得应付不了，**adversity**（逆境）是非常艰难的时期。**uneventful**（平淡无事的）航班没发生什么特别的事，**tedium**（单调乏味）是无聊，**monotony**（千篇一律）是一成不变，**respite**（暂缓）是从苦差事中短暂休息。**enviable**（令人羡慕的）生活是别人想要的，**unenviable**（不值得羡慕的）工作没人想做。",
  ),
  prerequisites: ["c1-words-hard-and-easy-1"],
  words: [
    word(
      "effortless effortlessly",
      "done easily, without seeming to need effort",
      "毫不费力的；轻松的",
      "She made the dive look {effortless}.|clumsy difficult | The champion won {effortlessly}, far ahead of everyone.|narrowly barely | His English is fluent and {effortless}.|halting broken",
      "effective endless",
    ),
    word(
      "hassle hassles",
      "something annoying that takes time and effort",
      "麻烦事；烦恼",
      "Finding a parking space in town is a real {hassle}.|pleasure treat | It's such a {hassle} to change trains three times.|joy relief | Booking online saves you the {hassle} of queuing.|fun prize",
      "hustle tassel",
    ),
    word(
      "unmanageable",
      "too big, difficult or wild to control or deal with",
      "难以控制的；难以处理的",
      "The pile of homework became {unmanageable}.|tidy small | Her curly hair is {unmanageable} on rainy days.|neat smooth | The crowd grew so large that it was {unmanageable}.|orderly calm",
      "unmistakable unimaginable",
    ),
    word(
      "adversity",
      "a time of great difficulty or bad luck",
      "逆境；困境",
      "She stayed cheerful in the face of {adversity}.|success comfort | The team showed great courage in {adversity}.|luxury victory | Overcoming {adversity} made him stronger.|wealth praise",
      "adversary diversity",
    ),
    word(
      "uneventful",
      "with nothing interesting or unusual happening",
      "平淡无事的；平静的",
      "The flight was long but {uneventful}, with no delays or bumps.|dramatic exciting | After an {uneventful} morning, the afternoon brought a big storm.|busy thrilling | Life in the small village was quiet and {uneventful}.|hectic chaotic",
      "eventual unaffected",
    ),
    word(
      "tedium",
      "the feeling of boredom when something is long and dull",
      "单调乏味；沉闷",
      "To relieve the {tedium} of the long drive, we played word games.|excitement thrill | The {tedium} of copying lists made him yawn.|fun joy | She escaped the {tedium} of the waiting room by reading a book.|comfort warmth",
      "medium stadium",
    ),
    word(
      "monotony",
      "dullness because everything is the same and never changes",
      "千篇一律；单调",
      "The {monotony} of the flat road made the driver sleepy.|variety danger | Music helps break the {monotony} of cleaning the house.|joy beauty | Factory workers complained about the {monotony} of doing the same task all day.|excitement freedom",
      "monopoly harmony",
    ),
    word(
      "respite",
      "a short rest from something difficult or unpleasant",
      "暂缓；喘息",
      "The rain gave the farmers a short {respite} from the heat.|rise increase | A weekend at the beach was a welcome {respite} from exams.|worry chore | The nurses had no {respite} during the busy night.|trouble work",
      "respect despite",
    ),
    word(
      "enviable",
      "so good that others would like to have it",
      "令人羡慕的",
      "She has an {enviable} collection of rare stamps.|pitiful worthless | The team has an {enviable} record of twenty wins in a row.|poor shameful | Living by the sea, he has an {enviable} life.|miserable dreary",
      "envious available",
    ),
    word(
      "unenviable",
      "difficult or unpleasant, so nobody would want it",
      "不值得羡慕的；吃力不讨好的",
      "He had the {unenviable} job of telling the class the trip was cancelled.|delightful pleasant | The referee was in an {unenviable} position after the mistake.|comfortable lucky | Cleaning the drains is an {unenviable} task.|fun desirable",
      "unavoidable unbelievable",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Effortless* looks easy, a *hassle* is annoying trouble, *unmanageable* is too much to deal with, *adversity* is hardship, and *uneventful* has nothing happen.",
        "*effortless* 看起来轻松，*hassle* 是烦人的麻烦，*unmanageable* 多得应付不了，*adversity* 是困境，*uneventful* 什么也没发生。",
      ),
      meaning: t(
        "*Tedium* is boredom, *monotony* is sameness, a *respite* is a short break, *enviable* is wanted by others, and *unenviable* is wanted by nobody.",
        "*tedium* 是无聊，*monotony* 是一成不变，*respite* 是短暂的歇息，*enviable* 令人羡慕，*unenviable* 没人想要。",
      ),
      spell: t(
        "*Enviable* changes the y of *envy* to i; *unmanageable* keeps the e of *manage*; *monotony* has three o's.",
        "*enviable* 把 *envy* 的 y 变成 i；*unmanageable* 保留 *manage* 的 e；*monotony* 有三个 o。",
      ),
    },
    notes: `
      effortless|a dive;a champion far ahead;fluent English|effortless needs no effort; effective works well|effortless 是毫不费力的；effective 是有效的|clumsy=a dive that looks easy isn't awkward=clumsy 是笨拙的;difficult=a dive made to look easy doesn't look hard=difficult 是困难的;narrowly=far ahead of everyone isn't only just=narrowly 是勉强地;barely=winning far ahead isn't hardly winning=barely 是勉强;halting=fluent English doesn't stop and start=halting 是结结巴巴的;broken=fluent English isn't full of mistakes=broken 是蹩脚的|effortless grace · win effortlessly|*effort* + *-less*|*effort* 加 *-less*
      hassle|a parking space;changing trains three times;queuing|a hassle is annoying trouble; hustle is busy movement|hassle 是麻烦事；hustle 是忙碌|pleasure=hunting for parking isn't enjoyable=pleasure 是乐事;treat=finding parking in town isn't a special pleasure=treat 是款待;joy=changing trains three times isn't happiness=joy 是喜悦;relief=three changes of train don't ease your worry=relief 是宽慰;fun=what booking online saves you isn't enjoyment=fun 是乐趣;prize=you don't want to be saved from a reward=prize 是奖品|a real hassle · the hassle of|double s, double s|两处双写 s
      unmanageable|a pile of homework;curly hair on rainy days;a huge crowd|unmanageable is too much to control; unimaginable can't be imagined|unmanageable 是难以控制的；unimaginable 是难以想象的|tidy=a pile that became too much isn't neat=tidy 是整洁的;small=a pile too big to deal with isn't small=small 是小的;neat=hair that can't be controlled isn't tidy=neat 是整齐的;smooth=curly hair on rainy days isn't flat and even=smooth 是顺滑的;orderly=a crowd too large to control isn't well behaved=orderly 是有秩序的;calm=a crowd out of control isn't peaceful=calm 是平静的|become unmanageable · unmanageable hair|*un-* + *manage* + *-able*, the e kept|*un-* 加 *manage* 加 *-able*，保留 e
      adversity|staying cheerful;courage of a team;becoming stronger|adversity is hardship; an adversary is an enemy|adversity 是逆境；adversary 是对手|success=staying cheerful isn't hard when things go well=success 是成功;comfort=being cheerful in comfort needs no praise=comfort 是舒适;luxury=courage isn't needed in a life of comfort=luxury 是奢华;victory=courage is shown in hard times, not in winning=victory 是胜利;wealth=being rich isn't something you overcome=wealth 是财富;praise=praise isn't a difficulty to overcome=praise 是赞扬|in the face of adversity · overcome adversity|*advers-* + *-ity*|*advers-* 加 *-ity*
      uneventful|a flight with no delays;a morning before a storm;a quiet village|uneventful has nothing happen; eventual happens in the end|uneventful 是平淡无事的；eventual 是最终的|dramatic=a flight with no delays or bumps isn't full of action=dramatic 是戏剧性的;exciting=nothing happening isn't thrilling=exciting 是令人兴奋的;busy=a morning before the storm had little going on=busy 是忙碌的;thrilling=a quiet morning isn't exciting=thrilling 是激动人心的;hectic=a quiet village life isn't rushed=hectic 是忙乱的;chaotic=a quiet village isn't disorderly=chaotic 是混乱的|an uneventful flight · quiet and uneventful|*un-* + *eventful*|*un-* 加 *eventful*
      tedium|word games on a long drive;copying lists;a waiting room|tedium is boredom; medium is middle size|tedium 是单调乏味；medium 是中等|excitement=games relieve boredom, not excitement=excitement 是兴奋;thrill=you don't need to relieve a thrill=thrill 是刺激;fun=copying lists that make you yawn isn't fun=fun 是乐趣;joy=yawning doesn't come from happiness=joy 是快乐;comfort=you don't escape comfort with a book=comfort 是舒适;warmth=reading a book isn't escaping heat=warmth 是温暖|the tedium of · relieve the tedium|*tedium* gives *tedious*|*tedium* 派生 *tedious*
      monotony|a flat road;cleaning the house;the same task all day|monotony is sameness; a monopoly is control of a whole market|monotony 是单调；monopoly 是垄断|variety=a flat road that makes you sleepy has no change=variety 是多样性;danger=what makes a driver sleepy isn't risk=danger 是危险;joy=music breaks dullness, not happiness=joy 是快乐;beauty=music doesn't break the loveliness of cleaning=beauty 是美;excitement=doing the same task all day isn't exciting=excitement 是兴奋;freedom=workers complain about sameness, not about being free=freedom 是自由|the monotony of · break the monotony|*mono-* means one, three o's|*mono-* 表示单一，有三个 o
      respite|rain after heat;a weekend from exams;a busy night for nurses|respite is a short rest; respect is admiration|respite 是暂缓；respect 是尊重|rise=rain doesn't bring a climb in heat=rise 是上升;increase=cool rain doesn't make heat greater=increase 是增加;worry=a beach weekend is welcome, not an anxiety=worry 是担忧;chore=a weekend at the beach isn't a dull task=chore 是杂务;trouble=the busy night was full of trouble, so the lack is of rest=trouble 是麻烦;work=nurses on a busy night had plenty of work=work 是工作|a welcome respite · respite from|*respite* is RES · pit|*respite* 读 RES · pit
      enviable|rare stamps;twenty wins in a row;life by the sea|enviable is wanted by others; envious wants what others have|enviable 是令人羡慕的；envious 是嫉妒的|pitiful=a collection of rare stamps isn't sad and small=pitiful 是可怜的;worthless=rare stamps are valuable=worthless 是毫无价值的;poor=twenty wins in a row isn't bad=poor 是差的;shameful=twenty wins aren't embarrassing=shameful 是可耻的;miserable=a life by the sea isn't very unhappy=miserable 是悲惨的;dreary=life by the sea isn't dull=dreary 是沉闷的|an enviable record · an enviable life|*envy* + *-able*, y to i|*envy* 加 *-able*，y 变 i
      unenviable|telling a class the trip is cancelled;a referee after a mistake;cleaning drains|unenviable is something nobody wants; unavoidable can't be avoided|unenviable 是不值得羡慕的；unavoidable 是不可避免的|delightful=giving bad news to a class isn't lovely=delightful 是讨人喜欢的;pleasant=telling the class the trip is off isn't nice=pleasant 是令人愉快的;comfortable=a referee after a mistake isn't at ease=comfortable 是舒服的;lucky=a referee who made a mistake isn't fortunate=lucky 是幸运的;fun=cleaning drains isn't enjoyable=fun 是有趣的;desirable=cleaning drains isn't wanted=desirable 是令人向往的|an unenviable task · an unenviable position|*un-* + *enviable*|*un-* 加 *enviable*
    `,
  },
});

/** topics are the word topics of hard and easy. */
export const topics: readonly TopicDef[] = [hard, easy].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [hard, easy].map((v) => v.batch);
