// C2 words of judging claims: what is real or sham, what matters most or cannot be undone, and looking back and thinking
// things over (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const realAndSham = vocabularyTopic({
  id: "c2-words-judging-claims-1",
  title: t("Judging claims, 1", "评判说法（一）"),
  summary: t(
    "Real and sham, lasting and slight: bogus, bona fide, veritable, a truism, an aberration, paramount, irrevocable, imperceptible, extant and counterproductive.",
    "真与假、长久与细微：伪造的、真正的、名副其实的、自明之理、反常现象、首要的、不可撤销的、察觉不到的、现存的和适得其反的。",
  ),
  intro: t(
    "A claim can be **bogus**, fake, or **bona fide**, genuine; something that really deserves a comparison is a **veritable** one, as a garden after rain becomes a veritable jungle. A **truism** is so obviously true that it says little, and an **aberration** is a short break from what is normal. What matters more than anything is **paramount**; a choice that cannot be undone is **irrevocable**; a change too small to notice is **imperceptible**. Old things that still exist are **extant**, and a plan that works against its own aim is **counterproductive**.",
    "一个说法可能是 **bogus**（伪造的），也可能是 **bona fide**（真正的）；真正配得上某个比喻的事物是 **veritable**（名副其实的），比如雨后的花园成了名副其实的丛林。**truism**（自明之理）显而易见，几乎没说什么新东西；**aberration**（反常现象）是对常态的短暂偏离。比什么都重要的是 **paramount**（首要的）；无法撤回的决定是 **irrevocable**（不可撤销的）；小到无法察觉的变化是 **imperceptible**（察觉不到的）。至今仍存在的古老事物是 **extant**（现存的），与自身目的背道而驰的做法是 **counterproductive**（适得其反的）。",
  ),
  prerequisites: ["c1-words-claims-and-proof-2"],
  words: [
    word(
      "bogus",
      "false and only pretending to be real",
      "伪造的；假的",
      "The website sold {bogus} tickets, and fans were turned away at the gate.|imperceptible paramount | Scientists showed that the miracle cure was {bogus}: it did nothing at all.|extant paramount | His {bogus} claim that he had won the race twice fooled nobody.|extant paramount",
      "extant paramount",
    ),
    word(
      "bona~fide",
      "real and genuine, not pretending",
      "真正的；真诚的",
      "Only {bona fide} students with a school card may borrow the laptops.|imperceptible counterproductive | The painting turned out to be a {bona fide} Picasso, worth millions.|bogus counterproductive | The charity checked that every request for help was {bona fide}.|extant imperceptible",
      "bogus imperceptible",
    ),
    word(
      "veritable",
      "used to stress that a comparison is really true",
      "名副其实的；十足的",
      "After a month of rain, the garden was a {veritable} jungle of weeds.|paramount counterproductive | The old library is a {veritable} treasure house of maps.|paramount counterproductive | The final turned into a {veritable} battle between the two captains.|paramount counterproductive",
      "paramount counterproductive",
    ),
    word(
      "truism truisms",
      "a statement so plainly true that it says almost nothing new",
      "自明之理；老生常谈",
      "“Practice makes perfect” is a {truism}, but it is still worth hearing.|verdict ransom | It is a {truism} that the young learn fast, yet many adults learn languages well.|verdict ransom | The speech was full of {truisms} like “Hard work pays off.”|verdicts ransoms",
      "verdict ransom",
    ),
    word(
      "aberration aberrations",
      "something different from what is normal or expected, usually for a short time",
      "反常现象；偏差",
      "The cold summer of that year was a strange {aberration}, not a sign of lasting change.|truism verdict | Teachers saw her poor mark as a brief {aberration} in an excellent year.|truism verdict | Such {aberrations} in the data must be checked before anyone draws a conclusion.|truisms verdicts",
      "truism verdict",
    ),
    word(
      "paramount",
      "more important than anything else",
      "至高无上的；首要的",
      "On a school trip, the safety of the children is {paramount}.|bogus extant | For the climbers, reaching the camp before dark was {paramount}.|imperceptible bogus | Clean water is of {paramount} importance after a flood.|imperceptible extant",
      "bogus extant",
    ),
    word(
      "irrevocable",
      "impossible to change or undo once it is done",
      "不可撤销的；不可挽回的",
      "Once a photo is online, sharing it feels {irrevocable}: copies spread everywhere.|veritable extant | The judge's ruling was final and {irrevocable}.|veritable extant | Cutting down the ancient forest did {irrevocable} damage to the valley.|paramount bona~fide",
      "veritable extant",
    ),
    word(
      "imperceptible",
      "so small or slight that it cannot be noticed",
      "察觉不到的；细微的",
      "The change in the light was {imperceptible} at first, but by six it was dark.|paramount irrevocable | The plant grows at an {imperceptible} rate: you never see it move.|extant irrevocable | After ten years abroad, her accent was almost {imperceptible}.|paramount bogus",
      "paramount irrevocable",
    ),
    word(
      "extant",
      "still existing, especially of something very old",
      "现存的；尚存的",
      "Only three copies of the ancient map are still {extant}.|bogus counterproductive | It is the oldest {extant} letter written by the queen.|counterproductive imperceptible | Few of the castle's walls remain {extant} today.|counterproductive paramount",
      "counterproductive paramount",
    ),
    word(
      "counterproductive",
      "having the opposite effect to the one that was wanted",
      "适得其反的",
      "Shouting at a frightened dog is {counterproductive}: it only makes the dog more scared.|bona~fide extant | Skipping meals to lose weight can be {counterproductive}.|extant veritable | Too much homework may be {counterproductive} if children get too tired to learn.|bona~fide imperceptible",
      "extant bona~fide",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Bogus* is fake and *bona fide* is genuine; *veritable* stresses that a comparison really fits; *extant* things still exist, and *imperceptible* ones cannot be noticed.",
        "*bogus* 是假的，*bona fide* 是真的；*veritable* 强调比喻名副其实；*extant* 指仍然存在，*imperceptible* 指无法察觉。",
      ),
      meaning: t(
        "*Paramount* comes before all else; *irrevocable* cannot be undone; *counterproductive* works against its own aim; a *truism* is plainly true, an *aberration* a break from the normal.",
        "*paramount* 高于一切；*irrevocable* 无法撤回；*counterproductive* 与目的相反；*truism* 是自明之理，*aberration* 是对常态的偏离。",
      ),
      spell: t(
        "*Bona fide* is two words; *aberration* has one b and a double r; *irrevocable* keeps the c of *revoke*; *imperceptible* ends *-ible*.",
        "*bona fide* 是两个词；*aberration* 一个 b、两个 r；*irrevocable* 保留 *revoke* 的 c；*imperceptible* 以 *-ible* 结尾。",
      ),
    },
    notes: `
      bogus|tickets sold on a website;a miracle cure that did nothing;a claim about winning a race|bogus means fake; false means simply not true|bogus 是伪造的；false 是不真实的|extant=extant means still existing, which says nothing about being fake=extant 是现存的;paramount=paramount means most important, not fake=paramount 是首要的;imperceptible=imperceptible means too slight to notice, but the fans noticed at once=imperceptible 是察觉不到的|bogus tickets · a bogus claim|*bogus* ends *-us*, not *-ous*|*bogus* 以 *-us* 结尾，不是 *-ous*
      bona fide|students with a school card;a painting worth millions;requests to a charity|bona fide means genuine; official means approved by those in charge|bona fide 是真正的；official 是官方的|bogus=bogus means fake, the opposite of what is checked or worth millions=bogus 是伪造的;imperceptible=imperceptible means too slight to notice, which does not describe students or requests=imperceptible 是察觉不到的;counterproductive=counterproductive means working against an aim, not genuine=counterproductive 是适得其反的;extant=extant means still existing, not genuine=extant 是现存的|a bona fide expert · bona fide students|*bona fide* is Latin for in good faith, written as two words|*bona fide* 是拉丁语“真诚地”，写作两个词
      veritable|a garden after a month of rain;a library full of maps;a hard final|veritable stresses that a comparison fits; real simply means not imagined|veritable 是名副其实的；real 是真实的|paramount=paramount means most important, which does not stress a comparison=paramount 是首要的;counterproductive=counterproductive means having the opposite effect, not truly like something=counterproductive 是适得其反的|a veritable jungle · a veritable feast|*veri-* means true, as in *verify*|*veri-* 意为真，与 *verify* 同源
      truism|a saying about practice;a claim that the young learn fast;a speech of easy sayings|a truism is too obvious to be worth saying; a proverb is a short wise saying|truism 是老生常谈；proverb 是谚语|verdict/verdicts=a verdict is a decision in a court, not an obvious saying=verdict 是裁决;ransom/ransoms=a ransom is money asked to free someone, not a saying=ransom 是赎金|a mere truism · it is a truism that|*true* drops its e before *-ism*|*true* 去 e 加 *-ism*
      aberration|a cold summer;a poor mark in a good year;strange numbers in data|an aberration is a short break from normal; a trend is a steady change|aberration 是反常现象；trend 是趋势|truism/truisms=a truism is an obvious saying, not something unusual=truism 是自明之理;verdict/verdicts=a verdict is a court's decision, not a break from what is normal=verdict 是裁决|a brief aberration · a statistical aberration|one b, double r: ab · er · RAY · shun|一个 b，两个 r
      paramount|children on a school trip;climbers before dark;water after a flood|paramount means above all else; important means mattering a lot|paramount 是首要的；important 是重要的|bogus=bogus means fake, and safety is not fake=bogus 是伪造的;extant=extant means still existing, not most important=extant 是现存的;imperceptible=imperceptible means too slight to notice, the opposite of mattering most=imperceptible 是察觉不到的|of paramount importance · safety is paramount|*para-* + *mount*: one word|*para-* 加 *mount*，写成一个词
      irrevocable|a photo shared online;a judge's final ruling;an ancient forest cut down|irrevocable means impossible to undo; permanent means lasting forever|irrevocable 是不可撤销的；permanent 是永久的|veritable=veritable stresses that a comparison fits, not that something cannot be undone=veritable 是名副其实的;extant=extant means still existing, not impossible to undo=extant 是现存的;paramount=paramount means most important, which does not describe damage=paramount 是首要的;bona fide=bona fide means genuine, not lasting forever=bona fide 是真正的|an irrevocable decision · irrevocable damage|ir · REV · uh · kuh · bul: stress on rev, and the c of *revoke* stays|重音在 rev，保留 *revoke* 的 c
      imperceptible|light fading by six;a plant that never seems to move;an accent after ten years|imperceptible means too slight to notice; invisible means impossible to see|imperceptible 是察觉不到的；invisible 是看不见的|paramount=paramount means most important, not too slight to notice=paramount 是首要的;irrevocable=irrevocable means impossible to undo, not too small to notice=irrevocable 是不可撤销的;extant=extant means still existing, which does not describe a rate=extant 是现存的;bogus=bogus means fake, not slight=bogus 是伪造的|almost imperceptible · an imperceptible change|*im-* + *perceptible*, ending *-ible*|*im-* 加 *perceptible*，以 *-ible* 结尾
      extant|copies of an ancient map;the queen's oldest letter;the walls of a castle|extant means still existing; ancient means very old|extant 是现存的；ancient 是古老的|counterproductive=counterproductive means working against an aim, which says nothing about surviving=counterproductive 是适得其反的;paramount=paramount means most important, not still existing=paramount 是首要的;bogus=bogus means fake, not surviving from the past=bogus 是伪造的;imperceptible=imperceptible means too slight to notice, not still in existence=imperceptible 是察觉不到的|still extant · the oldest extant copy|*extant* ends *-ant*; *extent* is how large something is|*extant* 以 *-ant* 结尾；*extent* 是程度
      counterproductive|shouting at a scared dog;skipping meals;too much homework|counterproductive means working against the aim; useless means doing nothing at all|counterproductive 是适得其反的；useless 是无用的|extant=extant means still existing, not working against an aim=extant 是现存的;bona fide=bona fide means genuine, not having the opposite effect=bona fide 是真正的;veritable=veritable stresses a comparison, not a bad result=veritable 是名副其实的;imperceptible=imperceptible means too slight to notice, but this effect is plain=imperceptible 是察觉不到的|prove counterproductive · be counterproductive|*counter-* + *productive*, one word|*counter-* 加 *productive*，写成一个词
    `,
  },
});

const thinkingOver = vocabularyTopic({
  id: "c2-words-judging-claims-2",
  title: t("Judging claims, 2", "评判说法（二）"),
  summary: t(
    "Looking back and thinking over: retrospect, mull over, ruminate, volition, an intellect, a locus, recourse, posterity, fruition and oblique.",
    "回顾与思量：回想、仔细考虑、反复思考、意志、才智、中心、求助的办法、后代、实现和间接的。",
  ),
  intro: t(
    "**In retrospect**, looking back, a choice may look different. Before deciding, people **mull over** a problem or **ruminate** on it, thinking about it for a long time. What you do of your own **volition** you choose freely, using your **intellect**, your power to think. The **locus** of something is its center, and **recourse** is something you can turn to for help. **Posterity** is the people who will live after us; a plan that comes to **fruition** is finally achieved, and an **oblique** remark says something indirectly.",
    "**in retrospect**（回想起来），一个选择可能显得不同。做决定前，人们会 **mull over**（仔细考虑）或 **ruminate**（反复思考）一个问题。出于自己的 **volition**（意志）做的事是自由选择的，靠的是 **intellect**（才智）。**locus** 是某事的中心，**recourse** 是可以求助的办法。**posterity** 是后世的人；计划 **come to fruition**（实现）就是终于达成；**oblique**（间接的）话语是拐弯抹角地说出意思。",
  ),
  prerequisites: ["c2-words-judging-claims-1", "c1-words-thinking-and-knowing-2"],
  words: [
    word(
      "retrospect",
      "thinking now about something that happened in the past",
      "回顾；回想",
      "In {retrospect}, leaving early was the right choice, though it felt wrong then.|fruition volition | Looking at the photos in {retrospect}, she saw how much the town had changed.|fruition posterity | The trip seemed hard at the time, but in {retrospect} it was the best summer of his life.|posterity volition",
      "fruition volition",
    ),
    word(
      "mull~over mulls~over mulled~over mulling~over",
      "to think carefully about something for a time before deciding",
      "仔细考虑；反复斟酌",
      "Take the weekend to {mull over} the offer before you answer.|excel~at lie~in | She {mulled over} her teacher's advice on the long bus ride home.|excelled~at lay~in | The council is still {mulling over} plans for the new park.|excelling~at lying~in",
      "excel~at lie~in",
      "ruminate",
    ),
    word(
      "ruminate ruminates ruminated ruminating rumination ruminative",
      "to think deeply about something for a long time",
      "反复思考；沉思",
      "He would {ruminate} for hours on a single line of a poem.|excel offend | Philosophers have {ruminated} on the meaning of happiness for centuries.|excelled offended | She sat by the window, {ruminating} on what her friend had said.|excelling offending",
      "excel offend",
      "mull~over",
    ),
    word(
      "volition",
      "the power to choose freely and act on your own decision",
      "意志；自愿",
      "Nobody forced him: he joined the club of his own {volition}.|posterity retrospect | The bird seemed to fly into the house of its own {volition}.|posterity retrospect | Laws punish acts done by {volition}, not those done by accident.|posterity fruition",
      "posterity retrospect",
    ),
    word(
      "intellect intellects",
      "the ability to think, reason and understand ideas",
      "才智；智力",
      "Chess is a game that tests the {intellect} as much as patience.|recourse posterity | She was admired for her sharp {intellect} and her kindness.|recourse posterity | The book was written to challenge young {intellects}.|locuses posterities",
      "recourse posterity",
    ),
    word(
      "locus loci",
      "the central place where something happens or is found",
      "中心；所在地",
      "The old market square was the {locus} of the town's social life.|recourse volition | Scientists found the {locus} of the infection in a single well.|recourse volition | For centuries, the monastery was a {locus} of learning.|recourse volition",
      "recourse volition",
    ),
    word(
      "recourse",
      "something you can turn to for help when you are in difficulty",
      "求助的办法；依靠",
      "When talks failed, the workers had no {recourse} but to strike.|locus intellect | The shop refused a refund, so her only {recourse} was to complain to the city.|locus intellect | Without {recourse} to a doctor, the sailors treated themselves.|locus intellect",
      "locus intellect",
    ),
    word(
      "posterity",
      "all the people who will live in the future",
      "后代；后世",
      "The letters were kept in a museum for {posterity}.|volition retrospect | The town planted oak trees for {posterity}, knowing they would take a century to grow.|volition retrospect | She recorded her grandmother's songs so that {posterity} could hear them.|volition locus",
      "volition retrospect",
    ),
    word(
      "fruition",
      "the point at which a plan or hope is finally achieved",
      "实现；完成",
      "After ten years of work, their dream of a village school came to {fruition}.|retrospect recourse | The project will reach {fruition} next spring, when the bridge opens.|retrospect recourse | Few of his plans ever came to {fruition}.|retrospect recourse",
      "retrospect recourse",
    ),
    word(
      "oblique obliquely",
      "not said or done in a direct way; sloping at an angle",
      "间接的；斜的",
      "She made an {oblique} reference to the argument, without naming anyone.|imperceptible intellectual | The poem speaks of loss in an {oblique} way, through images of empty rooms.|imperceptible intellectual | He answered {obliquely}, talking about the weather instead.|imperceptibly intellectually",
      "imperceptible intellectual",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*In retrospect* looks back and *posterity* looks forward; things come to *fruition*; you act of your own *volition*; you have no *recourse* but to do something.",
        "*in retrospect* 是回顾，*posterity* 是后世；事情 *come to fruition*；出于自己的 *volition* 行事；*have no recourse but to* 是别无他法。",
      ),
      meaning: t(
        "To *mull over* and to *ruminate* are both long careful thinking; your *intellect* is your power to think; a *locus* is a center; *oblique* means indirect.",
        "*mull over* 和 *ruminate* 都是长时间仔细思考；*intellect* 是思考的能力；*locus* 是中心；*oblique* 是间接的。",
      ),
      spell: t(
        "*Retrospect* ends *-spect*; *intellect* has a double l; *recourse* is *re-* + *course*; *oblique* ends *-que*; *loci* is the plural of *locus*.",
        "*retrospect* 以 *-spect* 结尾；*intellect* 有两个 l；*recourse* 是 *re-* 加 *course*；*oblique* 以 *-que* 结尾；*loci* 是 *locus* 的复数。",
      ),
    },
    notes: `
      retrospect|leaving early;old photos of a town;a hard summer trip|in retrospect means looking back; in advance means before something happens|in retrospect 是回想起来；in advance 是提前|fruition=fruition is a plan being achieved, and the phrase is in retrospect=fruition 是实现;volition=volition is free choice, not looking back=volition 是意志;posterity=posterity is the people of the future, the opposite of looking back=posterity 是后世|in retrospect · with hindsight|*retro-* + *spect*: looking back|*retro-* 加 *spect*，意为向后看
      mull over|a job offer over a weekend;a teacher's advice on a bus;plans for a park|to mull over is to think about slowly; to decide is to make up your mind|mull over 是仔细考虑；decide 是决定|excel at/excelled at/excelling at=to excel at is to be very good at something, not to think about it=excel at 是擅长;lie in/lay in/lying in=to lie in is to stay in bed late, not to consider plans=lie in 是睡懒觉|mull over an offer · mull it over|*mull* has a double l|*mull* 有两个 l
      ruminate|a line of a poem;the meaning of happiness;a friend's words|to ruminate is to think deeply and long; to worry is to think anxiously|ruminate 是反复思考；worry 是担心|excel/excelled/excelling=to excel is to be very good at something, not to think deeply=excel 是擅长;offend/offended/offending=to offend is to upset someone, not to think about a poem=offend 是冒犯|ruminate on · ruminate about|*rumin-* also names cows that chew again: ruminants|*rumin-* 也指反刍动物
      volition|joining a club;a bird flying in;acts not done by accident|volition is the power to choose; a wish is something you want|volition 是意志；wish 是愿望|posterity=posterity is future people, not free choice=posterity 是后世;retrospect=retrospect is looking back, not choosing=retrospect 是回顾;fruition=fruition is a plan coming true, not a free choice=fruition 是实现|of your own volition · free volition|*volition* ends *-tion*: vuh · LISH · un|*volition* 以 *-tion* 结尾
      intellect|chess and patience;a sharp mind and kindness;a book for young minds|intellect is the power to reason; intelligence is how well you do it|intellect 是才智；intelligence 是智力|recourse=recourse is a way of getting help, not the power to think=recourse 是求助的办法;posterity/posterities=posterity is future people, not a mind=posterity 是后世;locuses=a locus is a center, not a thinking mind=locus 是中心|a sharp intellect · a person of great intellect|double l: *intel-lect*|两个 l
      locus|a market square;the source of an infection;a monastery of learning|a locus is the central place of something; a location is any place|locus 是中心；location 是地点|recourse=recourse is help you turn to, not a central place=recourse 是求助的办法;volition=volition is free choice, not a place=volition 是意志|the locus of · a locus of power|the plural is *loci*, LOH · sy|复数是 *loci*
      recourse|workers on strike;a shop that refused a refund;sailors without a doctor|recourse is a source of help; a resource is a supply of something useful|recourse 是求助的办法；resource 是资源|locus=a locus is a center, not a way out of trouble=locus 是中心;intellect=intellect is the power to think, not help you turn to=intellect 是才智|have no recourse but to · recourse to the law|*re-* + *course*, unlike *resource*|*re-* 加 *course*，不同于 *resource*
      posterity|letters in a museum;oak trees for a century;a grandmother's songs|posterity is all future people; descendants are your own children's children|posterity 是后世；descendants 是子孙|volition=volition is free choice, not future people=volition 是意志;retrospect=retrospect is looking back, the opposite of thinking of the future=retrospect 是回顾;locus=a locus is a center, not people=locus 是中心|for posterity · go down to posterity|*poster-* + *-ity*: pos · TER · ih · tee|重音在 ter
      fruition|a dream of a village school;a bridge that opens in spring;plans that failed|fruition is a plan being fulfilled; a fruit is what a plant grows|fruition 是实现；fruit 是果实|retrospect=retrospect is looking back, and the phrase is come to fruition=retrospect 是回顾;recourse=recourse is a way of getting help, not a plan coming true=recourse 是求助的办法|come to fruition · bring to fruition|*fruit* + *-ion*: froo · ISH · un|*fruit* 加 *-ion*
      oblique|a reference without naming anyone;a poem about loss;an answer about the weather|oblique means indirect; vague means unclear|oblique 是间接的；vague 是含糊的|imperceptible/imperceptibly=imperceptible means too slight to notice, but this remark was noticed=imperceptible 是察觉不到的;intellectual/intellectually=intellectual means of the mind, not indirect=intellectual 是智力的|an oblique reference · speak obliquely|*oblique* ends *-que*, said oh · BLEEK|*oblique* 以 *-que* 结尾
    `,
  },
});

/** topics are the word topics of judging claims. */
export const topics: readonly TopicDef[] = [realAndSham, thinkingOver].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [realAndSham, thinkingOver].map((v) => v.batch);
