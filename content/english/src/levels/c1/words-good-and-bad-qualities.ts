// C1 words of good and bad qualities: words of praise for what is excellent, admired or worth having, and words of
// blame for what is poor, silly or of no use (docs/english-curriculum.md §6.7). Chosen from the open lists of
// SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const goodQualities = vocabularyTopic({
  id: "c1-words-good-and-bad-qualities-1",
  title: t("Good and bad qualities, 1", "好坏的性质（一）"),
  summary: t(
    "Words of praise: flawless, fabulous, phenomenal and prestigious; notable, desirable, preferable and beneficial; advantageous and exquisite.",
    "称赞的词：完美无瑕的、极好的、非凡的、有声望的；值得注意的、令人向往的、更可取的、有益的；有利的、精美的。",
  ),
  intro: t(
    "A pianist plays a **flawless** piece, a family has a **fabulous** time at the beach, a young player has a **phenomenal** memory, and a student goes to a **prestigious** university. An old bridge is the town's most **notable** sight, teamwork is a **desirable** skill, a short walk is **preferable** to the sofa, and exercise is **beneficial** to health. Speaking two languages is **advantageous** when you travel, and a museum shows **exquisite** glass vases.",
    "钢琴家弹得 **flawless**（完美无瑕），一家人在海边过得 **fabulous**（极好），年轻选手有 **phenomenal**（非凡的）记忆力，学生进了 **prestigious**（有声望的）大学。老桥是小镇最 **notable**（值得注意的）景点，团队合作是 **desirable**（令人向往的）技能，散步比躺沙发 **preferable**（更可取），锻炼对健康 **beneficial**（有益）。会说两种语言旅行时 **advantageous**（有利），博物馆展出 **exquisite**（精美的）玻璃花瓶。",
  ),
  prerequisites: ["c1-words-in-and-im-words-2"],
  words: [
    word(
      "flawless",
      "without any mistakes or faults",
      "完美无瑕的；无缺点的",
      "Her performance was {flawless}, without a single wrong note.|sloppy clumsy | The diamond looked {flawless}, with no scratch or mark anywhere.|dusty cracked | He spoke {flawless} French after years in Paris.|broken slow",
      "lawless fearless",
    ),
    word(
      "fabulous",
      "extremely good, or wonderful",
      "极好的；绝妙的",
      "We had a {fabulous} time at the beach and didn't want to leave.|boring dreadful | The hotel had {fabulous} views of the mountains, so we took lots of photos.|ugly dull | Grandma baked a {fabulous} cake, and everyone asked for a second slice.|burnt tasteless",
      "famous fable",
    ),
    word(
      "phenomenal",
      "extremely good or great, far beyond the usual",
      "非凡的；了不起的",
      "The young pianist has a {phenomenal} memory and can play fifty pieces by heart.|poor weak | The new game was a {phenomenal} success, selling millions of copies.|small modest | She made {phenomenal} progress and moved up two classes in one year.|little slow",
      "phenomenon nominal",
    ),
    word(
      "prestigious",
      "admired and respected for being very good or important",
      "有声望的；享有盛誉的",
      "She studies at the most {prestigious} university in the country, which takes only the very best students.|ordinary unknown | The writer won a {prestigious} prize that every author dreams of.|minor silly | He plays in a {prestigious} orchestra that performs in the world's greatest halls.|tiny forgotten",
      "prodigious prestige",
    ),
    word(
      "notable",
      "important or interesting enough to be noticed",
      "值得注意的；显著的",
      "The old stone bridge is the town's most {notable} sight, and every visitor comes to see it.|boring hidden | There has been a {notable} improvement in her reading this term.|tiny unseen | Of all the guests, the most {notable} was a famous author whom everyone wanted to meet.|ordinary unnoticed",
      "noble notary",
    ),
    word(
      "desirable",
      "worth having or wanting",
      "令人向往的；值得拥有的",
      "A garden is very {desirable} for a family with young children.|harmful unwanted | Good teamwork is a {desirable} skill in almost every job.|useless rude | Houses near the park are highly {desirable}, so they sell quickly.|unsafe disliked",
      "durable desirous",
    ),
    word(
      "preferable",
      "better or more suitable",
      "更可取的；更好的",
      "A short walk is {preferable} to sitting on the sofa all day.|harmful identical | For a long trip, the train is {preferable}, because it's faster and more comfortable.|slower dearer | Cooked vegetables are good, but fresh ones are often {preferable}.|dangerous forbidden",
      "profitable preference",
    ),
    word(
      "beneficial",
      "having a good effect, or helpful",
      "有益的；有利的",
      "Regular exercise is {beneficial} to your health.|harmful unknown | The rain was {beneficial} for the farmers after the long dry summer.|disastrous costly | Reading every day has a {beneficial} effect on your vocabulary.|damaging boring",
      "beneficiary benevolent",
    ),
    word(
      "advantageous",
      "giving you an advantage, or helping you get what you want",
      "有利的；有优势的",
      "Speaking two languages is {advantageous} when you travel.|useless awkward | Being tall is {advantageous} in basketball, because you are closer to the hoop.|harmful costly | Three goals ahead with five minutes left, the team was in a very {advantageous} position.|hopeless weak",
      "adventurous outrageous",
    ),
    word(
      "exquisite",
      "extremely beautiful and delicate",
      "精美的；精致的",
      "The museum shows {exquisite} glass vases, as thin and delicate as paper.|clumsy chunky | She did {exquisite} embroidery, with flowers so fine they looked real.|messy rough | The little cake was decorated with {exquisite} sugar roses.|lumpy ugly",
      "exclusive inquisitive",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A performance with no wrong note is *flawless*, a great day at the beach is *fabulous*, a huge success is *phenomenal*, a top university is *prestigious*, and a sight worth seeing is *notable*.",
        "没有错音的演奏是 *flawless*，海边美好的一天是 *fabulous*，巨大的成功是 *phenomenal*，顶尖大学是 *prestigious*，值得一看的景点是 *notable*。",
      ),
      meaning: t(
        "A skill worth having is *desirable*, the better choice is *preferable*, what does you good is *beneficial*, what gives you an edge is *advantageous*, and fine delicate work is *exquisite*.",
        "值得拥有的技能是 *desirable*，更好的选择是 *preferable*，对你有好处的是 *beneficial*，给你优势的是 *advantageous*，精细的作品是 *exquisite*。",
      ),
      spell: t(
        "*Phenomenal* has *ph* and *-nal*; *prestigious* ends in *-gious*; *advantageous* keeps the *e* of *advantage* before *-ous*.",
        "*phenomenal* 含 *ph*、以 *-nal* 结尾；*prestigious* 以 *-gious* 结尾；*advantageous* 在 *-ous* 前保留 *advantage* 的 *e*。",
      ),
    },
    notes: `
      flawless|a piano performance;a diamond;French after years in Paris|flawless has no faults; lawless has no laws|flawless 是完美无瑕的；lawless 是无法无天的|sloppy=a performance with no wrong note isn't careless=sloppy 是马虎的;clumsy=playing without a wrong note isn't awkward=clumsy 是笨拙的;dusty=no mark anywhere means it isn't dusty=dusty 是满是灰尘的;cracked=a crack is a mark, and there were none=cracked 是有裂缝的;broken=years in Paris make French good, not broken=broken 是说得结结巴巴的;slow=years in Paris make you speak well, not slowly=slow 是慢的|flaw · less|*flawless* has *aw*|*flawless* 含 *aw*
      fabulous|a day at the beach;views of mountains;Grandma's cake|fabulous is wonderful; a fable is a short story with a lesson|fabulous 是极好的；fable 是寓言|boring=you don't want to leave a good time=boring 是无聊的;dreadful=a dreadful time is one you want to leave=dreadful 是糟糕的;ugly=you take photos of views you like=ugly 是难看的;dull=dull views aren't worth lots of photos=dull 是乏味的;burnt=nobody asks for more of a burnt cake=burnt 是烧焦的;tasteless=a cake with no taste gets no second slice=tasteless 是没味道的|fab · u · lous|*fabulous* ends in *-ous*|*fabulous* 以 *-ous* 结尾
      phenomenal|a pianist's memory;a game selling millions;progress of two classes|phenomenal is extremely great; a phenomenon is an event you can see|phenomenal 是非凡的；phenomenon 是现象|poor=fifty pieces by heart need a great memory=poor 是差的;weak=a weak memory can't hold fifty pieces=weak 是弱的;small=millions of copies isn't small=small 是小的;modest=millions of copies is far more than modest=modest 是不大的;little=moving up two classes is a lot of progress=little 是很少的;slow=two classes in one year is fast=slow 是慢的|phe · nom · e · nal|*phenomenal* starts with *ph*|*phenomenal* 以 *ph* 开头
      prestigious|a university for the best;a prize every author wants;an orchestra in great halls|prestigious is admired and respected; prodigious is very large|prestigious 是有声望的；prodigious 是巨大的|ordinary=a place that takes only the best isn't ordinary=ordinary 是普通的;unknown=the best students go to a well-known place=unknown 是不出名的;minor=a prize every author dreams of isn't small=minor 是次要的;silly=authors don't dream of a silly prize=silly 是愚蠢的;tiny=an orchestra in the greatest halls isn't tiny=tiny 是极小的;forgotten=the world's greatest halls invite famous orchestras=forgotten 是被遗忘的|pres · ti · gious|*prestigious* ends in *-gious*|*prestigious* 以 *-gious* 结尾
      notable|a stone bridge;her reading this term;a famous author at a party|notable is worth noticing; noble is of high rank or good character|notable 是值得注意的；noble 是高贵的|boring=every visitor comes to see it, so it isn't boring=boring 是无聊的;hidden=a sight everyone sees isn't hidden=hidden 是隐藏的;tiny=an improvement worth saying is not tiny=tiny 是微小的;unseen=an improvement people talk about has been seen=unseen 是没被看到的;ordinary=a famous author everyone wants to meet isn't ordinary=ordinary 是普通的;unnoticed=everyone wanted to meet him, so he was noticed=unnoticed 是没被注意的|no · ta · ble|*notable* drops the *e* of *note*|*notable* 去掉 *note* 的 *e*
      desirable|a garden for a family;teamwork in a job;houses near a park|desirable is worth having; durable lasts a long time|desirable 是令人向往的；durable 是耐用的|harmful=a garden is good for children=harmful 是有害的;unwanted=a garden is something a family wants=unwanted 是不想要的;useless=teamwork helps in almost every job=useless 是无用的;rude=teamwork isn't rude=rude 是粗鲁的;unsafe=unsafe houses wouldn't sell quickly=unsafe 是不安全的;disliked=houses that sell quickly are liked=disliked 是不受喜欢的|de · sir · a · ble|*desirable* drops the *e* of *desire*|*desirable* 去掉 *desire* 的 *e*
      preferable|a walk and the sofa;a train for a long trip;fresh vegetables|preferable is better; profitable makes money|preferable 是更可取的；profitable 是有利可图的|harmful=a short walk is good for you=harmful 是有害的;identical=walking and sitting are not the same=identical 是完全相同的;slower=the train is faster, as the sentence says=slower 是更慢的;dearer=faster and more comfortable is a reason to choose, not to pay more=dearer 是更贵的;dangerous=fresh vegetables are good, not dangerous=dangerous 是危险的;forbidden=nobody forbids fresh vegetables=forbidden 是被禁止的|pref · er · a · ble|*preferable* keeps one *r*|*preferable* 只有一个 *r*
      beneficial|exercise and health;rain for farmers;reading and vocabulary|beneficial is helpful; a beneficiary is a person who gets a benefit|beneficial 是有益的；beneficiary 是受益人|harmful=exercise is good for your health=harmful 是有害的;unknown=the good of exercise is well known=unknown 是未知的;disastrous=rain after a dry summer helps farmers=disastrous 是灾难性的;costly=rain falls for free=costly 是代价高的;damaging=reading helps your vocabulary=damaging 是有害的;boring=an effect on vocabulary is good or bad, not boring=boring 是无聊的|ben · e · fi · cial|*beneficial* ends in *-cial*|*beneficial* 以 *-cial* 结尾
      advantageous|two languages when traveling;being tall in basketball;three goals ahead|advantageous gives you an edge; adventurous likes new and exciting things|advantageous 是有利的；adventurous 是爱冒险的|useless=two languages help you talk to more people=useless 是无用的;awkward=speaking more languages makes travel easier=awkward 是尴尬的;harmful=being closer to the hoop helps=harmful 是有害的;costly=being tall costs nothing=costly 是代价高的;hopeless=three goals ahead isn't hopeless=hopeless 是没希望的;weak=a team three goals ahead is strong=weak 是弱的|ad · van · ta · geous|*advantageous* keeps the *e* before *-ous*|*advantageous* 在 *-ous* 前保留 *e*
      exquisite|glass vases as thin as paper;embroidered flowers;sugar roses on a cake|exquisite is beautiful and delicate; exclusive is only for a few people|exquisite 是精美的；exclusive 是独有的|clumsy=glass as thin as paper is delicate=clumsy 是笨拙的;chunky=thin delicate glass isn't thick=chunky 是厚实的;messy=flowers so fine they look real aren't messy=messy 是凌乱的;rough=fine work isn't rough=rough 是粗糙的;lumpy=roses made to decorate a cake are smooth=lumpy 是疙疙瘩瘩的;ugly=roses chosen to decorate aren't ugly=ugly 是丑的|ex · qui · site|*exquisite* has *qu* and ends in *-site*|*exquisite* 含 *qu*，以 *-site* 结尾
    `,
  },
});

const badQualities = vocabularyTopic({
  id: "c1-words-good-and-bad-qualities-2",
  title: t("Good and bad qualities, 2", "好坏的性质（二）"),
  summary: t(
    "Words of blame: mediocre, shoddy, ludicrous and ridiculous; pointless, needless, meaningless and aimless; futile and inferior.",
    "批评的词：平庸的、粗制滥造的、荒唐的、可笑的；没有意义的、不必要的、无意义的、漫无目的的；徒劳的、较差的。",
  ),
  intro: t(
    "The food is **mediocre**, a shelf falls down because of **shoddy** work, a winter coat on a beach is **ludicrous**, and a clown wears a **ridiculous** hat. Watering the garden in the rain is **pointless**, careful drivers take no **needless** risks, worn-out words on a sign are **meaningless**, and a walk with no plan is **aimless**. Chasing a bus that has gone is **futile**, and cheap paint is **inferior** to good paint.",
    "饭菜 **mediocre**（平庸），架子因 **shoddy**（粗制滥造的）做工掉下来，在海滩穿冬衣 **ludicrous**（荒唐），小丑戴着 **ridiculous**（可笑的）帽子。下雨时浇花 **pointless**（没有意义），小心的司机不冒 **needless**（不必要的）风险，招牌上磨掉的字 **meaningless**（没有意义），没有计划的散步 **aimless**（漫无目的）。追已经开走的公交车 **futile**（徒劳），便宜的油漆比好油漆 **inferior**（差）。",
  ),
  prerequisites: ["c1-words-good-and-bad-qualities-1"],
  words: [
    word(
      "mediocre",
      "only average, not very good",
      "平庸的；一般的",
      "The food was {mediocre}, neither bad nor good, just ordinary.|delicious superb | After a {mediocre} first season, the team improved a lot.|perfect brilliant | He was a {mediocre} student at first but later became a great scientist.|top gifted",
      "medical medium",
    ),
    word(
      "shoddy",
      "badly made or done",
      "粗制滥造的；劣质的",
      "The shelf fell down because of {shoddy} work.|careful skilled | These {shoddy} shoes fell apart after a week.|durable tough | The teacher wouldn't accept such {shoddy} homework, full of crossings-out and mistakes.|neat perfect",
      "shadow shady",
    ),
    word(
      "ludicrous",
      "so silly or unreasonable that it makes you laugh",
      "荒唐的；可笑的",
      "Wearing a winter coat on a hot beach is {ludicrous}.|sensible wise | He came up with a {ludicrous} excuse: a goat had eaten his homework.|believable truthful | The price of the tiny sandwich was {ludicrous}, five times what it was worth.|fair reasonable",
      "lucrative lucid",
    ),
    word(
      "ridiculous",
      "very silly or unreasonable",
      "荒谬的；可笑的",
      "The clown wore a {ridiculous} hat with a rubber duck on top.|serious plain | It's {ridiculous} to expect a five-year-old to cook dinner.|normal natural | She looked {ridiculous} in her brother's huge boots, and everyone laughed.|elegant smart",
      "miraculous meticulous",
    ),
    word(
      "pointless",
      "having no purpose or use",
      "没有意义的；无用的",
      "It's {pointless} to water the garden when it's raining.|helpful clever | The meeting was {pointless}, because nothing was decided.|productive useful | Arguing about the answer is {pointless}, because we can check it in the book.|necessary urgent",
      "painless pointed",
    ),
    word(
      "needless",
      "not necessary, and easy to avoid",
      "不必要的；多余的",
      "Please drive slowly and don't take {needless} risks.|safe sensible | {Needless} to say, the children loved the trip to the zoo.|Sad Sorry | Turn off the lights to avoid {needless} waste of energy.|useful necessary",
      "needles heedless",
    ),
    word(
      "meaningless",
      "having no meaning, purpose or importance",
      "无意义的",
      "The baby made happy but {meaningless} sounds.|clear wise | The letters on the old sign had worn away, so the words were {meaningless} to us.|obvious readable | A score of zero in a practice game is {meaningless}, so don't worry about it.|serious important",
      "meaningful moonless",
    ),
    word(
      "aimless",
      "without a clear purpose or plan",
      "漫无目的的",
      "We took a long, {aimless} walk around the town, with no plan at all.|planned purposeful | After leaving school, he felt {aimless} for a while and didn't know what to do.|determined focused | The boat drifted, {aimless}, across the lake with no one steering.|guided steered",
      "armless harmless",
    ),
    word(
      "futile",
      "having no chance of success, or of no use",
      "徒劳的；无效的",
      "It was {futile} to chase the bus, because it had already gone round the corner.|easy wise | They made a {futile} attempt to keep the sandcastle from the waves.|successful clever | All our efforts to fix the old radio were {futile}, so we bought a new one.|rewarded worthwhile",
      "fertile fuel",
    ),
    word(
      "inferior",
      "worse or lower in quality or rank",
      "较差的；劣等的",
      "This cheap paint is {inferior} to the paint we used last year, and it peels easily.|superior identical | Nobody should be made to feel {inferior} because of where they come from.|welcome proud | The shop sold {inferior} copies of famous toys that broke easily.|excellent strong",
      "interior inferno",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Food that is just ordinary is *mediocre*, careless work is *shoddy*, a winter coat on a beach is *ludicrous*, a duck on a hat is *ridiculous*, and watering in the rain is *pointless*.",
        "普普通通的饭菜是 *mediocre*，马虎的做工是 *shoddy*，海滩上穿冬衣是 *ludicrous*，帽子上的鸭子是 *ridiculous*，下雨天浇花是 *pointless*。",
      ),
      meaning: t(
        "A risk you need not take is *needless*, words you can't read are *meaningless*, a walk with no plan is *aimless*, chasing a bus that has gone is *futile*, and cheap paint is *inferior*.",
        "不必冒的风险是 *needless*，读不出的字是 *meaningless*，没有计划的散步是 *aimless*，追已开走的公交车是 *futile*，便宜油漆是 *inferior*。",
      ),
      spell: t(
        "*Mediocre* ends in *-cre*; *ludicrous* and *ridiculous* end in *-ous*; *pointless*, *needless*, *meaningless* and *aimless* end in *-less*.",
        "*mediocre* 以 *-cre* 结尾；*ludicrous* 和 *ridiculous* 以 *-ous* 结尾；*pointless*、*needless*、*meaningless*、*aimless* 以 *-less* 结尾。",
      ),
    },
    notes: `
      mediocre|food that is just ordinary;a first season;a student who became a scientist|mediocre is only average; a medium is a middle size|mediocre 是平庸的；medium 是中等的|delicious=neither bad nor good isn't delicious=delicious 是美味的;superb=just ordinary food isn't excellent=superb 是极好的;perfect=a team that then improved a lot wasn't perfect=perfect 是完美的;brilliant=a season the team had to improve on wasn't brilliant=brilliant 是出色的;top=at first he was only average, not the best=top 是最好的;gifted=he became great later, not at first=gifted 是有天赋的|me · di · o · cre|*mediocre* ends in *-cre*|*mediocre* 以 *-cre* 结尾
      shoddy|a shelf that fell;shoes after a week;messy homework|shoddy is badly made; shady is out of the sun|shoddy 是粗制滥造的；shady 是阴凉的|careful=careful work doesn't fall down=careful 是仔细的;skilled=skilled work holds a shelf up=skilled 是熟练的;durable=durable shoes don't fall apart in a week=durable 是耐用的;tough=tough shoes last=tough 是结实的;neat=crossings-out aren't neat=neat 是整洁的;perfect=homework full of mistakes isn't perfect=perfect 是完美的|shod · dy|*shoddy* has a double *d*|*shoddy* 有两个 *d*
      ludicrous|a coat on a hot beach;an excuse about a goat;the price of a sandwich|ludicrous is silly enough to laugh at; lucrative makes a lot of money|ludicrous 是荒唐的；lucrative 是赚钱的|sensible=a winter coat on a hot beach isn't sensible=sensible 是明智的;wise=a coat in the heat isn't wise=wise 是聪明的;believable=nobody believes a goat ate homework=believable 是可信的;truthful=a goat eating homework isn't the truth=truthful 是真实的;fair=five times its worth isn't fair=fair 是公平的;reasonable=five times its worth isn't a reasonable price=reasonable 是合理的|lu · di · crous|*ludicrous* ends in *-crous*|*ludicrous* 以 *-crous* 结尾
      ridiculous|a clown's hat;a five-year-old cooking dinner;huge boots|ridiculous is very silly; miraculous is like a miracle|ridiculous 是可笑的；miraculous 是奇迹般的|serious=a duck on a hat isn't serious=serious 是严肃的;plain=a hat with a duck on top isn't plain=plain 是朴素的;normal=a five-year-old cooking dinner isn't normal=normal 是正常的;natural=small children aren't expected to cook=natural 是自然的;elegant=everyone laughed, so she didn't look elegant=elegant 是优雅的;smart=huge boots don't look smart=smart 是漂亮整洁的|ri · dic · u · lous|*ridiculous* starts with *ri-*|*ridiculous* 以 *ri-* 开头
      pointless|watering in the rain;a meeting with no decision;arguing over an answer|pointless has no purpose; painless doesn't hurt|pointless 是没有意义的；painless 是无痛的|helpful=rain already waters the garden=helpful 是有帮助的;clever=watering in the rain isn't clever=clever 是聪明的;productive=nothing was decided, so it wasn't productive=productive 是有成效的;useful=a meeting that decides nothing isn't useful=useful 是有用的;necessary=you can check the book, so arguing isn't needed=necessary 是必要的;urgent=an answer in the book isn't urgent to argue about=urgent 是紧急的|point · less|*pointless* ends in *-less*|*pointless* 以 *-less* 结尾
      needless|risks when driving;a trip to the zoo;wasted energy|needless is not necessary; needles are thin sharp tools|needless 是不必要的；needles 是针|safe=risks aren't safe=safe 是安全的;sensible=a sensible risk is one you may take=sensible 是明智的;sad=the children loved the trip, so it isn't sad=sad 是难过的;sorry=nobody is sorry the children loved it=sorry 是遗憾的;useful=wasted energy isn't useful=useful 是有用的;necessary=waste you can avoid isn't necessary=necessary 是必要的|need · less|*needless* has *ee*|*needless* 含 *ee*
      meaningless|a baby's sounds;worn letters on a sign;a practice score|meaningless has no meaning; meaningful has a lot of meaning|meaningless 是无意义的；meaningful 是有意义的|clear=a baby's sounds aren't clear words=clear 是清楚的;wise=a baby's sounds aren't wise=wise 是明智的;obvious=worn-away letters hide what the words say=obvious 是明显的;readable=worn-away letters can't be read=readable 是能读的;serious=a practice score doesn't matter=serious 是严重的;important=a score that you shouldn't worry about isn't important=important 是重要的|mean · ing · less|*meaningless* keeps *ea*|*meaningless* 保留 *ea*
      aimless|a walk with no plan;a school leaver;a boat with no one steering|aimless has no purpose; armless has no arms|aimless 是漫无目的的；armless 是没有手臂的|planned=a walk with no plan wasn't planned=planned 是计划好的;purposeful=a walk with no plan has no purpose=purposeful 是有目的的;determined=not knowing what to do isn't determined=determined 是有决心的;focused=a focused person knows exactly what to aim at=focused 是专注的;guided=no one steering means nobody guided it=guided 是被引导的;steered=no one was steering=steered 是被驾驶的|aim · less|*aimless* starts with *ai*|*aimless* 以 *ai* 开头
      futile|chasing a gone bus;keeping a sandcastle from waves;fixing an old radio|futile has no hope of success; fertile can grow a lot|futile 是徒劳的；fertile 是肥沃的|easy=catching a bus that has gone isn't easy=easy 是容易的;wise=chasing a bus that has gone isn't wise=wise 是明智的;successful=waves always reach a sandcastle=successful 是成功的;clever=stopping the sea isn't clever=clever 是聪明的;rewarded=they had to buy a new radio=rewarded 是有回报的;worthwhile=efforts that end in buying a new one weren't worth it=worthwhile 是值得的|fu · tile|*futile* ends in *-ile*|*futile* 以 *-ile* 结尾
      inferior|cheap paint that peels;where people come from;copies of toys|inferior is worse; interior is the inside|inferior 是较差的；interior 是内部|superior=paint that peels isn't better=superior 是更好的;identical=peeling paint isn't the same as good paint=identical 是完全相同的;welcome=everyone should feel welcome=welcome 是受欢迎的;proud=nobody stops someone feeling proud of where they come from=proud 是自豪的;excellent=toys that break easily aren't excellent=excellent 是优秀的;strong=strong things last a long time=strong 是结实的|in · fe · ri · or|*inferior* ends in *-ior*|*inferior* 以 *-ior* 结尾
    `,
  },
});

/** topics are the word topics of good and bad qualities. */
export const topics: readonly TopicDef[] = [goodQualities, badQualities].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [goodQualities, badQualities].map((v) => v.batch);
