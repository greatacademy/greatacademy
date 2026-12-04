// C1 words with un-: adjectives of not knowing, not changing and not being expected, and of not being liked, trusted
// or suitable (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written
// here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const unKnown = vocabularyTopic({
  id: "c1-words-un-words-1",
  title: t("Words with un-, 1", "带 un- 的词（一）"),
  summary: t(
    "Not knowing, not changing and not expected: unaware, unbearable, unbeatable and unchanged; uncommon, unconcerned, unfamiliar and unforeseen; unimaginable and unlimited.",
    "不知道、不改变、没想到：没意识到的、难以忍受的、无法打败的、未改变的；不常见的、不担心的、陌生的、未预见到的；难以想象的、无限的。",
  ),
  intro: t(
    "A deer is **unaware** of a photographer, the heat in a car is **unbearable**, a team seems **unbeatable**, and a village stays **unchanged** for a hundred years. Snow is **uncommon** in a warm city, a cat is **unconcerned** by thunder, the streets of a new town are **unfamiliar**, and **unforeseen** problems delay a bridge. Smartphones were once **unimaginable**, and a day ticket gives **unlimited** rides.",
    "鹿 **unaware**（没察觉到）摄影师，车里的热 **unbearable**（难以忍受），一支队伍似乎 **unbeatable**（无法打败），一个村庄一百年 **unchanged**（没变）。暖和的城市里雪 **uncommon**（不常见），猫对雷声 **unconcerned**（毫不在意），新城镇的街道 **unfamiliar**（陌生），**unforeseen**（未预见的）问题让桥推迟完工。智能手机曾经 **unimaginable**（难以想象），一日票能 **unlimited**（无限次）乘坐。",
  ),
  prerequisites: ["c1-words-out-and-over-2"],
  words: [
    word(
      "unaware",
      "not knowing about something",
      "没有意识到的；不知道的",
      "She was {unaware} of the plan, so the party was a complete surprise.|certain sure | Many people are {unaware} of how much sugar is in fizzy drinks.|proud fond | The deer grazed calmly, {unaware} of the photographer behind the tree.|afraid scared",
      "aware beware",
    ),
    word(
      "unbearable",
      "too painful or unpleasant to deal with",
      "难以忍受的",
      "The heat in the car was {unbearable}, so we opened every window.|pleasant mild | The noise from the building site became {unbearable}, and we had to leave.|gentle soothing | Waiting for the results was almost {unbearable}.|relaxing restful",
      "bearable unbelievable",
    ),
    word(
      "unbeatable",
      "too good to be beaten or bettered",
      "无法打败的；无与伦比的",
      "The team has won every match and seems {unbeatable}.|weak hopeless | These prices are {unbeatable}, so the shop is always busy.|terrible unfair | For fresh bread, this bakery is {unbeatable}, and people come from miles away.|awful closed",
      "unbeaten beatable",
    ),
    word(
      "unchanged",
      "not changed, the same as before",
      "未改变的；依旧的",
      "The village has stayed {unchanged} for a hundred years, and it still has no cars.|modern busy | After the storm, the price of bread was {unchanged} at two dollars.|doubled raised | Her answer remained {unchanged}, even after we asked again.|reversed different",
      "unchained changed",
    ),
    word(
      "uncommon",
      "unusual, not happening or found often",
      "不常见的；罕见的",
      "Snow is {uncommon} in this warm city.|everyday normal | It is not {uncommon} for babies to wake up at night.|allowed polite | She has an {uncommon} talent for music that few people share.|ordinary average",
      "common uncombed",
    ),
    word(
      "unconcerned",
      "not worried, or not interested",
      "不担心的；不在意的",
      "He seemed {unconcerned} about the test and slept well the night before.|nervous anxious | The cat was {unconcerned} by the loud thunder and kept sleeping.|terrified alarmed | She was {unconcerned} with fashion and wore whatever was comfortable.|obsessed thrilled",
      "concerned unconcealed",
    ),
    word(
      "unfamiliar",
      "not known to you, or not seen before",
      "不熟悉的；陌生的",
      "The streets were {unfamiliar}, so we used a map.|known local | The word was {unfamiliar} to me, so I looked it up.|clear obvious | Moving to a city where everything is {unfamiliar} can feel lonely.|cozy friendly",
      "familiar uniform",
    ),
    word(
      "unforeseen",
      "not expected or known about before it happens",
      "未预见到的；意外的",
      "Because of {unforeseen} problems, the bridge opened a year late.|planned expected | The trip was cancelled at the last minute for {unforeseen} reasons.|regular weekly | Keep some money aside for {unforeseen} costs.|monthly usual",
      "foresee unseen",
    ),
    word(
      "unimaginable",
      "too great, strange or bad to imagine",
      "难以想象的",
      "Fifty years ago, pocket computers were {unimaginable}.|cheap common | The size of the universe is almost {unimaginable}.|tiny measurable | The explorers faced {unimaginable} difficulties crossing the frozen desert.|small simple",
      "imaginable imaginary",
    ),
    word(
      "unlimited",
      "with no limit on how much or how many",
      "无限的；不受限制的",
      "With this ticket, you get {unlimited} rides for a whole day.|single few | The library offers {unlimited} free internet use to its members.|broken rare | Even with twenty noisy children, her patience seemed {unlimited}.|short thin",
      "limited unlisted",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A deer is *unaware* of a camera, heat is *unbearable*, a team is *unbeatable*, a village is *unchanged*, and snow is *uncommon* in a warm city.",
        "鹿 *unaware* 相机，热得 *unbearable*，队伍 *unbeatable*，村庄 *unchanged*，暖和的城市里雪 *uncommon*。",
      ),
      meaning: t(
        "A calm cat is *unconcerned*, new streets are *unfamiliar*, surprise problems are *unforeseen*, the universe is *unimaginable*, and a day ticket gives *unlimited* rides.",
        "镇定的猫 *unconcerned*，新街道 *unfamiliar*，意外的问题 *unforeseen*，宇宙大得 *unimaginable*，一日票 *unlimited* 次乘坐。",
      ),
      spell: t(
        "*Un-* is added whole: *unaware*, *unforeseen*; *unimaginable* drops the *e* of *imagine* before *-able*.",
        "*un-* 直接加在前面：*unaware*、*unforeseen*；*unimaginable* 在 *-able* 前去掉 *imagine* 的 *e*。",
      ),
    },
    notes: `
      unaware|a surprise party;sugar in fizzy drinks;a deer and a photographer|unaware is not knowing; beware is a warning to be careful|unaware 是没意识到的；beware 是当心|certain=knowing for certain would spoil the surprise=certain 是确定的;sure=if she were sure of it, it couldn't surprise her=sure 是有把握的;proud=nobody is proud of hidden sugar=proud 是自豪的;fond=people don't like not knowing about sugar=fond 是喜爱的;afraid=a deer grazing calmly isn't afraid=afraid 是害怕的;scared=calm grazing shows it saw nothing to scare it=scared 是受惊的|unaware of · blissfully unaware|*unaware* is followed by *of*|*unaware* 后接 *of*
      unbearable|heat in a car;noise from building work;waiting for results|unbearable is too hard to deal with; unbelievable is hard to believe|unbearable 是难以忍受的；unbelievable 是难以置信的|pleasant=you open every window when it's too hot=pleasant 是令人愉快的;mild=mild heat doesn't need every window open=mild 是温和的;gentle=you don't leave because of a gentle noise=gentle 是轻柔的;soothing=soothing sounds don't drive you away=soothing 是使人平静的;relaxing=waiting for results is hard, not relaxing=relaxing 是令人放松的;restful=almost too hard to wait isn't restful=restful 是宁静的|unbearable heat · almost unbearable|*unbearable*: *bear* plus *-able*|*unbearable*：*bear* 加 *-able*
      unbeatable|a team that wins every match;prices that bring crowds;bread people travel for|unbeatable can't be beaten; unbeaten has not been beaten so far|unbeatable 是无法打败的；unbeaten 是至今未败的|weak=winning every match isn't weak=weak 是弱的;hopeless=a team that wins isn't hopeless=hopeless 是无望的;terrible=terrible prices don't make a shop busy=terrible 是糟糕的;unfair=unfair prices drive people away=unfair 是不公平的;awful=people don't travel miles for awful bread=awful 是很差的;closed=a closed bakery can't draw people=closed 是关门的|unbeatable prices · unbeatable value|*unbeatable*: *beat* plus *-able*|*unbeatable*：*beat* 加 *-able*
      unchanged|a village without cars;the price of bread;an answer asked again|unchanged is the same as before; unchained is set free from chains|unchanged 是未改变的；unchained 是解开锁链的|modern=a village with no cars hasn't modernized=modern 是现代的;busy=a quiet old village isn't busy=busy 是繁忙的;doubled=at two dollars, as before, it didn't double=doubled 是翻倍的;raised=the price stayed the same=raised 是提高的;reversed=her answer stayed the same=reversed 是相反的;different=asking again didn't change it=different 是不同的|remain unchanged · largely unchanged|*unchanged* ends in *-ed*|*unchanged* 以 *-ed* 结尾
      uncommon|snow in a warm city;babies waking at night;a rare talent|uncommon is unusual; common is ordinary|uncommon 是不常见的；common 是常见的|everyday=snow isn't everyday in a warm city=everyday 是日常的;normal=snow in a warm city is unusual=normal 是正常的;allowed=whether babies wake isn't about permission=allowed 是被允许的;polite=waking at night isn't about manners=polite 是礼貌的;ordinary=a talent few share isn't ordinary=ordinary 是普通的;average=a talent few share is above average=average 是一般的|not uncommon · an uncommon name|*uncommon* has a double m|*uncommon* 有两个 m
      unconcerned|sleeping before a test;a cat and thunder;clothes for comfort|unconcerned is not worried; unconcealed is not hidden|unconcerned 是不担心的；unconcealed 是不加掩饰的|nervous=sleeping well isn't nervous=nervous 是紧张的;anxious=anxious people don't sleep well=anxious 是焦虑的;terrified=a terrified cat wouldn't keep sleeping=terrified 是吓坏的;alarmed=a cat that kept sleeping wasn't alarmed=alarmed 是惊慌的;obsessed=wearing whatever is comfortable isn't caring about fashion=obsessed 是着迷的;thrilled=wearing anything shows no interest=thrilled 是兴奋的|unconcerned about · unconcerned by|*unconcerned* has two c's after *un*|*unconcerned* 在 *un* 后有两个 c
      unfamiliar|streets and a map;a word looked up;a new city|unfamiliar is not known; a uniform is clothes for a group|unfamiliar 是陌生的；uniform 是制服|known=you don't need a map for streets you know=known 是已知的;local=local streets you'd know without a map=local 是本地的;clear=you don't look up a clear word=clear 是清楚的;obvious=an obvious word needs no dictionary=obvious 是明显的;cozy=cozy places don't feel lonely=cozy 是舒适的;friendly=a friendly city doesn't feel lonely=friendly 是友好的|unfamiliar to · unfamiliar with|*unfamiliar* ends in *-iar*|*unfamiliar* 以 *-iar* 结尾
      unforeseen|a bridge a year late;a trip cancelled;money for costs|unforeseen is not expected; unseen is not seen|unforeseen 是未预见到的；unseen 是看不见的|planned=planned problems wouldn't make it late=planned 是计划好的;expected=expected problems are allowed for=expected 是预料的;regular=last-minute reasons aren't regular=regular 是定期的;weekly=a last-minute cancellation isn't weekly=weekly 是每周的;monthly=money aside is for surprises=monthly 是每月的;usual=usual costs are already planned=usual 是平常的|unforeseen problems · unforeseen circumstances|*foreseen* has *ee*|*foreseen* 含 *ee*
      unimaginable|pocket computers fifty years ago;the universe;a frozen desert|unimaginable is beyond imagining; imaginary is not real|unimaginable 是难以想象的；imaginary 是虚构的|cheap=computers that didn't exist couldn't be cheap=cheap 是便宜的;common=they didn't exist then=common 是常见的;tiny=the universe is huge=tiny 是极小的;measurable=too large to imagine isn't easy to measure=measurable 是可测量的;small=crossing a frozen desert is hard=small 是小的;simple=a frozen desert isn't simple=simple 是简单的|unimaginable difficulties · almost unimaginable|*unimaginable* drops the *e*|*unimaginable* 去掉 *e*
      unlimited|a day ticket;internet use;a teacher's patience|unlimited has no limit; unlisted is not on a list|unlimited 是无限的；unlisted 是未列出的|single=a whole-day ticket gives more than one ride=single 是单一的;few=a whole-day ticket isn't for few rides=few 是很少的;broken=a library doesn't offer broken internet=broken 是坏的;rare=a library offers it freely=rare 是稀少的;short=twenty noisy children didn't use up her patience=short 是短的;thin=her patience didn't wear thin=thin 是薄的|unlimited access · unlimited rides|*unlimited* has one m and one t|*unlimited* 只有一个 m 和一个 t
    `,
  },
});

const unLiked = vocabularyTopic({
  id: "c1-words-un-words-2",
  title: t("Words with un-, 2", "带 un- 的词（二）"),
  summary: t(
    "Not liked, trusted or suitable: unmistakable, unnatural, unofficial and unpopular; unreliable, unstoppable, unsuitable and unwilling; unwise and unsure.",
    "不受欢迎、不可靠、不合适：明显的、不自然的、非官方的、不受欢迎的；不可靠的、无法阻挡的、不合适的、不愿意的；不明智的、不确定的。",
  ),
  intro: t(
    "The smell of fresh coffee is **unmistakable**, a stiff smile looks **unnatural**, a result the judges haven't checked is **unofficial**, and a new rule is **unpopular**. An old car is **unreliable**, a rolling snowball is **unstoppable**, a film is **unsuitable** for young children, and a cat is **unwilling** to go into its box. Swimming alone is **unwise**, and you're **unsure** which way to go.",
    "新鲜咖啡的气味 **unmistakable**（不会认错），僵硬的笑容 **unnatural**（不自然），裁判没核对的结果 **unofficial**（非正式），新规定 **unpopular**（不受欢迎）。旧车 **unreliable**（不可靠），滚动的雪球 **unstoppable**（挡不住），一部电影 **unsuitable**（不适合）小孩，猫 **unwilling**（不愿意）进箱子。独自游泳 **unwise**（不明智），你 **unsure**（不确定）该走哪条路。",
  ),
  prerequisites: ["c1-words-un-words-1"],
  words: [
    word(
      "unmistakable",
      "very easy to recognize, so it can't be mistaken",
      "不会弄错的；明显的",
      "The smell of fresh coffee was {unmistakable}.|invisible silent | Her voice is {unmistakable}, and you know it at once.|forgettable faint | There was an {unmistakable} look of joy on his face.|unclear empty",
      "mistake mistaken",
    ),
    word(
      "unnatural",
      "not natural, normal or expected",
      "不自然的；反常的",
      "Her smile in the photo looked stiff and {unnatural}.|relaxed easy | The sweets were a bright, {unnatural} blue.|ripe fresh | It is {unnatural} for a cat to bark.|normal usual",
      "natural unnamed",
    ),
    word(
      "unofficial",
      "not approved or done by people in authority",
      "非官方的；非正式的",
      "The judges have not checked it yet, so the result is {unofficial}.|final certain | He is the {unofficial} leader of the group, though nobody chose him.|elected appointed | The {unofficial} map showed paths that the park had not approved.|approved government",
      "official unoriginal",
    ),
    word(
      "unpopular",
      "not liked by many people",
      "不受欢迎的",
      "The new rule about phones was {unpopular} with students, who complained loudly.|beloved welcome | Broccoli is {unpopular} with many children, who push it to the side of the plate.|loved favored | It takes courage to say an {unpopular} truth.|easy obvious",
      "popular unpolished",
    ),
    word(
      "unreliable",
      "that can't be trusted or depended on",
      "不可靠的",
      "The old car is {unreliable} and often won't start.|dependable sturdy | The bus service here is so {unreliable} that I walk to school.|punctual frequent | Gossip is an {unreliable} source of news.|accurate honest",
      "reliable unrelated",
    ),
    word(
      "unstoppable",
      "impossible to stop",
      "无法阻挡的；势不可挡的",
      "Once the snowball started rolling down the hill, it was {unstoppable}.|still frozen | The team was {unstoppable}, winning ten games in a row.|hopeless sleepy | She cleaned the whole house before lunch, and her energy seemed {unstoppable}.|weak tired",
      "stoppable unstable",
    ),
    word(
      "unsuitable",
      "not right for a purpose, person or occasion",
      "不合适的；不适宜的",
      "These thin shoes are {unsuitable} for hiking in the mountains.|perfect ideal | The film is {unsuitable} for young children, so we chose a cartoon instead.|fine right | He wore old jeans, which were {unsuitable} for the formal dinner.|smart elegant",
      "suitable unsuited",
    ),
    word(
      "unwilling",
      "not wanting to do something",
      "不愿意的",
      "He was {unwilling} to share his toys, so his sister cried.|happy eager | The cat was {unwilling} to go into its travel box and hid under the bed.|keen glad | Some shops are {unwilling} to take cash and ask you to pay by card.|ready quick",
      "willing unwell",
    ),
    word(
      "unwise",
      "not sensible",
      "不明智的",
      "It is {unwise} to swim alone in the sea.|safe sensible | Spending all your savings on one game was {unwise}, and now you have nothing left.|clever smart | She made an {unwise} choice and regretted it.|excellent ideal",
      "wise unwind",
    ),
    word(
      "unsure",
      "not certain",
      "不确定的；没把握的",
      "I'm {unsure} which way to go, so let's check the map.|certain positive | She felt {unsure} of herself on her first day at the new school.|confident bold | He couldn't choose, and was {unsure} whether to laugh or cry.|clear firm",
      "unsung insure",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Coffee has an *unmistakable* smell, a stiff smile is *unnatural*, an unchecked result is *unofficial*, a disliked rule is *unpopular*, and an old car is *unreliable*.",
        "咖啡的气味 *unmistakable*，僵硬的笑 *unnatural*，没核对的结果 *unofficial*，被讨厌的规定 *unpopular*，旧车 *unreliable*。",
      ),
      meaning: t(
        "A rolling snowball is *unstoppable*, thin shoes are *unsuitable* for hiking, a cat is *unwilling* to go in its box, swimming alone is *unwise*, and you're *unsure* of the way.",
        "滚动的雪球 *unstoppable*，薄鞋 *unsuitable* 爬山，猫 *unwilling* 进箱，独自游泳 *unwise*，你 *unsure* 路。",
      ),
      spell: t(
        "*Unnatural* has a double n; *unstoppable* has a double p; *unreliable* turns the *y* of *rely* into *i*.",
        "*unnatural* 有两个 n；*unstoppable* 有两个 p；*unreliable* 把 *rely* 的 *y* 变成 *i*。",
      ),
    },
    notes: `
      unmistakable|the smell of coffee;a voice you know;a look of joy|unmistakable is easy to recognize; mistaken is wrong|unmistakable 是不会弄错的；mistaken 是弄错的|invisible=you can't see a smell anyway=invisible 是看不见的;silent=a smell isn't a sound=silent 是无声的;forgettable=you know it at once, so it isn't forgotten=forgettable 是容易忘记的;faint=a faint voice is hard to know at once=faint 是微弱的;unclear=a look of joy you can see is clear=unclear 是不清楚的;empty=a look full of joy isn't empty=empty 是空洞的|unmistakable signs · an unmistakable smell|*unmistakable* drops the *e* of *mistake*|*unmistakable* 去掉 *mistake* 的 *e*
      unnatural|a stiff smile;bright blue sweets;a barking cat|unnatural is not normal; unnamed has no name|unnatural 是不自然的；unnamed 是无名的|relaxed=a stiff smile isn't relaxed=relaxed 是放松的;easy=stiff and easy are opposites=easy 是自在的;ripe=sweets don't ripen=ripe 是成熟的;fresh=bright blue sweets aren't a natural fresh color=fresh 是新鲜的;normal=cats don't bark=normal 是正常的;usual=a barking cat is not usual=usual 是通常的|unnatural color · unnatural behavior|*unnatural* has a double n|*unnatural* 有两个 n
      unofficial|a result not checked;a leader nobody chose;a map of paths|unofficial is not approved by authority; unoriginal is copied|unofficial 是非官方的；unoriginal 是缺乏新意的|final=a result not yet checked isn't final=final 是最终的;certain=a result not checked isn't certain=certain 是确定的;elected=nobody chose him=elected 是选出的;appointed=nobody gave him the job=appointed 是任命的;approved=the paths weren't approved=approved 是批准的;government=an official map would show approved paths=government 是政府的|unofficial results · an unofficial leader|*unofficial* has a double f|*unofficial* 有两个 f
      unpopular|a phone rule;broccoli;a hard truth|unpopular is not liked; unpolished is rough|unpopular 是不受欢迎的；unpolished 是未打磨的|beloved=students complained, so they didn't love it=beloved 是心爱的;welcome=a welcome rule doesn't bring complaints=welcome 是受欢迎的;loved=children push it aside=loved 是被喜爱的;favored=what children push aside isn't their favorite=favored 是受青睐的;easy=saying an easy truth needs no courage=easy 是容易的;obvious=an obvious truth needs no courage=obvious 是显而易见的|unpopular with · an unpopular decision|*unpopular* ends in *-ar*|*unpopular* 以 *-ar* 结尾
      unreliable|a car that won't start;a bus service;gossip|unreliable can't be depended on; unrelated has no connection|unreliable 是不可靠的；unrelated 是无关的|dependable=a car that won't start isn't dependable=dependable 是可靠的;sturdy=not starting is about trust, not strength=sturdy 是结实的;punctual=you wouldn't walk if buses were on time=punctual 是准时的;frequent=frequent buses wouldn't make you walk=frequent 是频繁的;accurate=gossip isn't accurate=accurate 是准确的;honest=gossip isn't honest news=honest 是诚实的|unreliable sources · notoriously unreliable|*unreliable*: *y* to *i*|*unreliable*：*y* 变 *i*
      unstoppable|a snowball down a hill;ten wins in a row;cleaning a house|unstoppable can't be stopped; unstable is not steady|unstoppable 是挡不住的；unstable 是不稳定的|still=a rolling snowball isn't still=still 是静止的;frozen=it is rolling, not stuck=frozen 是冻住的;hopeless=ten wins isn't hopeless=hopeless 是无望的;sleepy=winning ten in a row isn't sleepy=sleepy 是困倦的;weak=cleaning a whole house isn't weak=weak 是虚弱的;tired=her energy didn't run out=tired 是疲倦的|seem unstoppable · an unstoppable force|*unstoppable* has a double p|*unstoppable* 有两个 p
      unsuitable|thin shoes for hiking;a film for children;jeans at a formal dinner|unsuitable is not right for; unsuited also means not right, used with *to*|unsuitable 是不合适的；unsuited 后接 to|perfect=thin shoes aren't perfect for mountains=perfect 是完美的;ideal=thin shoes aren't ideal for hiking=ideal 是理想的;fine=you chose another film, so it wasn't fine=fine 是可以的;right=you chose another, so it wasn't right=right 是合适的;smart=old jeans aren't smart=smart 是整洁体面的;elegant=a formal dinner needs elegant clothes, which old jeans aren't=elegant 是优雅的|unsuitable for · unsuitable for children|*unsuitable* has *ui*|*unsuitable* 含 *ui*
      unwilling|sharing toys;a cat and its box;shops and cash|unwilling doesn't want to; unwell is ill|unwilling 是不愿意的；unwell 是不舒服的|happy=his sister cried, so he didn't share=happy 是乐意的;eager=keeping toys isn't eager to share=eager 是渴望的;keen=a cat hiding isn't keen=keen 是热衷的;glad=a hiding cat isn't glad to go in=glad 是高兴的;ready=shops asking for cards aren't ready to take cash=ready 是准备好的;quick=asking for cards means not taking cash=quick 是快的|unwilling to · unwilling helpers|*unwilling* has a double l|*unwilling* 有两个 l
      unwise|swimming alone;spending all savings;a choice regretted|unwise is not sensible; unwind is to relax|unwise 是不明智的；unwind 是放松|safe=swimming alone in the sea isn't safe=safe 是安全的;sensible=swimming alone isn't sensible=sensible 是明智的;clever=having nothing left isn't clever=clever 是聪明的;smart=spending everything isn't smart=smart 是精明的;excellent=you don't regret an excellent choice=excellent 是极好的;ideal=an ideal choice brings no regret=ideal 是理想的|it would be unwise to · an unwise move|*unwise* ends in *-se*|*unwise* 以 *-se* 结尾
      unsure|which way to go;a first day at school;laughing or crying|unsure is not certain; insure is to buy protection|unsure 是不确定的；insure 是投保|certain=checking a map shows you aren't certain=certain 是确定的;positive=if you were positive, you wouldn't need the map=positive 是有把握的;confident=a first day makes many children unsure=confident 是自信的;bold=feeling unsure isn't bold=bold 是大胆的;clear=he couldn't choose, so it wasn't clear to him=clear 是清楚的;firm=not choosing isn't firm=firm 是坚定的|unsure of · unsure whether|*unsure* is one word|*unsure* 是一个词
    `,
  },
});

/** topics are the word topics of words with un-. */
export const topics: readonly TopicDef[] = [unKnown, unLiked].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [unKnown, unLiked].map((v) => v.batch);
