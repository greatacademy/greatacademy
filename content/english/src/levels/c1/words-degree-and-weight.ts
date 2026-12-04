// C1 words of degree and weight: how big, how important and how complete something is, and how we make it seem more
// or less than it is (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is
// written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const degree = vocabularyTopic({
  id: "c1-words-degree-and-weight-1",
  title: t("Degree and Weight, 1", "程度与分量（一）"),
  summary: t(
    "How much and how far: negligible, marginal, comparable, disproportionate, invariable, partial, selective, gross, utter and doubly.",
    "多少与多大程度：可忽略的、微小的、可比的、不成比例的、不变的、部分的、有选择的、总的、完全的和加倍地。",
  ),
  intro: t(
    "Arguments weigh things. A **negligible** amount is too small to matter, and a **marginal** change is only slight. **Comparable** things are alike enough to compare, and a **disproportionate** share is too big or too small. An **invariable** habit never changes. A **partial** success is only part of one, and a **selective** school chooses carefully. **Gross** means total, or very serious; **utter** means complete; and **doubly** means twice as much.",
    "论证需要衡量分量。**negligible**（可忽略的）数量小得不值一提，**marginal**（微小的）变化只是一点点。**comparable**（可比的）事物相近得可以比较，**disproportionate**（不成比例的）份额过大或过小。**invariable**（不变的）习惯从不改变。**partial**（部分的）成功只是部分成功，**selective**（有选择的）学校精挑细选。**gross** 表示总的或严重的，**utter** 表示完全的，**doubly** 表示加倍地。",
  ),
  prerequisites: ["c1-words-agreeing-and-objecting-2", "b2-words-quantity"],
  words: [
    word(
      "negligible",
      "so small or unimportant that it is not worth considering",
      "微不足道的；可忽略的",
      "The cost of charging a phone is {negligible}: less than a cent a day.|gross utter | The storm caused only {negligible} damage to the school.|utter comparable | The difference between the two scores is {negligible}, so we call it a tie.|gross selective",
      "gross utter",
    ),
    word(
      "marginal",
      "small and not very important; at the edge of something",
      "微小的；边缘的；次要的",
      "There was only a {marginal} improvement in his marks this term.|utter gross | Music was a {marginal} subject at the school, taught once a month.|utter invariable | The team won by a {marginal} lead of one point.|utter selective",
      "utter gross",
    ),
    word(
      "comparable",
      "similar in size, amount or quality, so that two things can be compared",
      "可比较的；相当的",
      "The two phones have {comparable} prices, so choose the one you like.|utter doubly | The new school is {comparable} in size to the old one.|utter selective | Few cities are {comparable} to Venice in beauty.|negligible gross",
      "utter selective",
    ),
    word(
      "disproportionate",
      "too large or too small when compared with something else",
      "不成比例的；过多的",
      "A week of detention for being one minute late was a {disproportionate} punishment.|negligible selective | The team spent a {disproportionate} amount of time on one easy question.|utter selective | The cost of the repair was {disproportionate} to the value of the old bike.|selective partial",
      "negligible selective",
    ),
    word(
      "invariable",
      "never changing; always the same",
      "不变的；始终如一的",
      "His {invariable} breakfast is toast and an egg.|partial negligible | The rule is {invariable}: no phones during exams.|gross utter | Her {invariable} answer to every question was a shrug.|utter gross",
      "partial gross",
    ),
    word(
      "partial",
      "only in part, not complete; unfairly supporting one side",
      "部分的；不完全的；偏袒的",
      "The plan was only a {partial} success: half the trees survived.|utter invariable | We saw a {partial} eclipse, with only part of the sun covered.|gross utter | A referee must not be {partial} to either team.|negligible invariable",
      "utter invariable",
    ),
    word(
      "selective",
      "carefully choosing only some things or people; affecting only some",
      "有选择性的；精挑细选的",
      "The school is very {selective}: it takes only one in ten who apply.|negligible gross | Be {selective} about which websites you trust.|utter gross | He has a {selective} memory: he remembers the good results and forgets the bad ones.|gross invariable",
      "negligible gross",
    ),
    word(
      "gross",
      "total, before anything is taken away; very obvious and serious, of something bad",
      "总的；毛的；严重的",
      "The {gross} weight of the box, with packing, is five kilograms.|selective partial | Adding instead of subtracting was a {gross} error.|selective comparable | Copying the whole essay was a {gross} breach of the rules.|negligible marginal",
      "selective partial",
    ),
    word(
      "utter",
      "complete and total, used to give force to a word, often of something bad or surprising",
      "完全的；彻底的",
      "The party was an {utter} surprise to her.|invariable negligible | We sat in {utter} silence, waiting for the results.|selective comparable | Trying to cook without a recipe was {utter} chaos.|comparable invariable",
      "invariable selective",
    ),
    word(
      "doubly",
      "twice as much; in two ways",
      "加倍地；双重地",
      "Check your answers, and be {doubly} careful with the last question.|utter gross | The prize was {doubly} welcome because it came on her birthday.|utter partial | Wearing a helmet and pads makes you {doubly} safe.|gross utter",
      "utter gross",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Negligible* and *marginal* mean small, *comparable* means alike enough to compare, and *disproportionate* means out of balance. *Utter* and *gross* come before a noun: *utter silence*, *a gross error*.",
        "*negligible* 和 *marginal* 表示微小，*comparable* 表示可比，*disproportionate* 表示不成比例。*utter* 和 *gross* 放在名词前：*utter silence*、*a gross error*。",
      ),
      meaning: t(
        "*Invariable* means never changing, *partial* means only in part or taking sides, *selective* means choosing carefully, and *doubly* means twice as much.",
        "*invariable* 是不变的，*partial* 是部分的或偏袒的，*selective* 是有选择的，*doubly* 是加倍地。",
      ),
      spell: t(
        "*Negligible* ends in *-ible*, but *comparable* and *invariable* end in *-able*; *doubly* drops the e of *double*.",
        "*negligible* 以 *-ible* 结尾，*comparable* 和 *invariable* 以 *-able* 结尾；*doubly* 去掉 *double* 的 e。",
      ),
    },
    notes: `
      negligible|charging a phone;storm damage;two close scores|negligible means too small to matter; significant means large enough to matter|negligible 是可忽略的；significant 是显著的|gross=gross means total or very bad, and *the cost is gross* isn't the meaning=gross 是总的、严重的;utter=utter only comes before a noun and means complete, the opposite of tiny=utter 是完全的;comparable=*only comparable damage* says nothing about how small it was=comparable 是可比的;selective=selective means choosing carefully, not too small to count=selective 是有选择的|negligible cost · a negligible difference|*negligible* ends in *-ible*: NEG · lih · juh · bul|*negligible* 以 *-ible* 结尾
      marginal|a small improvement in marks;a subject taught once a month;a one-point lead|marginal means small or at the edge; central means in the middle and important|marginal 是微小的、边缘的；central 是核心的|utter=utter means complete, and an utter improvement or lead isn't English=utter 是完全的;gross=gross means total or very bad, not slight=gross 是总的、严重的;invariable=invariable means never changing, not less important=invariable 是不变的;selective=selective means choosing carefully, and a lead of one point is just small=selective 是有选择的|a marginal improvement · marginal gains|*marginal* comes from *margin*|*marginal* 来自 *margin*
      comparable|two phone prices;size of two schools;cities and Venice|comparable means similar enough to compare; identical means exactly the same|comparable 是相当的；identical 是完全相同的|utter=utter means complete and goes before a noun only, so *utter in size* isn't English=utter 是完全的;doubly=doubly is an adverb, and it can't describe prices=doubly 是加倍地;selective=selective means choosing carefully, not similar in size=selective 是有选择的;negligible=negligible means too small to matter, not equal to Venice=negligible 是可忽略的;gross=gross means total or very bad, not similar=gross 是总的|comparable to · comparable in size|*comparable* stresses the first part: KOM · pruh · bul|*comparable* 重音在第一部分
      disproportionate|a week of detention for a minute;time on one easy question;repairing an old bike|disproportionate means too big or small compared with something else; balanced means in the right amounts|disproportionate 是不成比例的；balanced 是均衡的|negligible=negligible means too small to matter, but a week of detention is far too big=negligible 是可忽略的;selective=selective means choosing carefully, not too much for the reason=selective 是有选择的;utter=*an utter amount* isn't English=utter 是完全的;partial=partial means only in part, and *partial to the value* isn't the meaning=partial 是部分的|a disproportionate share · disproportionate to|*disproportionate* is *dis-* plus *proportionate*|*disproportionate* 是 *dis-* 加 *proportionate*
      invariable|toast and an egg;no phones in exams;a shrug every time|invariable means always the same; changeable means often changing|invariable 是不变的；changeable 是多变的|partial=partial means only in part, and a breakfast is not half-eaten here=partial 是部分的;negligible=negligible means too small to matter, not always the same=negligible 是可忽略的;gross=gross means total or very bad, not fixed=gross 是总的;utter=utter goes before a noun, and *the rule is utter* isn't English=utter 是完全的|an invariable rule · invariably|*invariable* is *in-* plus *variable*|*invariable* 是 *in-* 加 *variable*
      partial|half the trees;part of the sun;a referee and two teams|partial means only in part or unfairly taking sides; complete means whole|partial 是部分的、偏袒的；complete 是完整的|utter=utter means complete, the opposite of only half=utter 是完全的;invariable=invariable means never changing, not only part=invariable 是不变的;gross=*a gross eclipse* isn't English=gross 是总的;negligible=negligible means tiny, and *negligible to a team* isn't English=negligible 是可忽略的|a partial success · partial to|*partial* is PAR · shul, with a t said like sh|*partial* 中 t 读 sh
      selective|one in ten taken;trusting websites;remembering only good results|selective means choosing only some carefully; random means without choosing|selective 是有选择的；random 是随机的|negligible=negligible means too small to matter, not taking only a few=negligible 是可忽略的;gross=gross means total or very bad, and *be gross about websites* isn't the meaning=gross 是总的;utter=utter goes before a noun, so *be utter* isn't English=utter 是完全的;invariable=*an invariable memory* means it never changes, not that it keeps only some things=invariable 是不变的|be selective about · a selective school|*selective* comes from *select*|*selective* 来自 *select*
      gross|a box with packing;adding not subtracting;copying a whole essay|gross means total before taking away, or very bad; net means what is left after taking away|gross 是总的、严重的；net 是净的|selective=selective means choosing some, not the total weight or a serious error=selective 是有选择的;partial=partial means only in part, but the weight includes the packing=partial 是部分的;comparable=*a comparable error* isn't how we say a serious one=comparable 是可比的;negligible=negligible means tiny, but copying a whole essay is serious=negligible 是可忽略的;marginal=marginal means slight, but copying a whole essay is serious=marginal 是微小的|gross weight · a gross error|*gross* has double s and rhymes with *close*|*gross* 有两个 s，与 *close* 押韵
      utter|a surprise party;waiting for results;cooking without a recipe|utter means complete and adds force; slight means small|utter 是完全的；slight 是轻微的|invariable=invariable means never changing, and a surprise cannot be always the same=invariable 是不变的;negligible=a negligible surprise isn't what a party gives=negligible 是可忽略的;selective=*selective silence* isn't English=selective 是有选择的;comparable=comparable means similar, and *comparable chaos* says nothing complete=comparable 是可比的;invariable=invariable means never changing, and *invariable chaos* says nothing complete=invariable 是不变的|utter silence · an utter surprise|*utter* has double t: UT · er|*utter* 有两个 t
      doubly|the last question;a prize on a birthday;a helmet and pads|doubly means twice as much; barely means only just|doubly 是加倍地；barely 是勉强|utter=utter is an adjective before a noun, and it can't go before *careful* or *safe*=utter 是完全的;gross=gross is an adjective, not an adverb before *careful* or *safe*=gross 是总的;partial=partial is an adjective, and *partial welcome* isn't English=partial 是部分的|doubly careful · doubly important|*doubly* drops the e of *double*: DUB · lee|*doubly* 去掉 *double* 的 e
    `,
  },
});

const weight = vocabularyTopic({
  id: "c1-words-degree-and-weight-2",
  title: t("Degree and Weight, 2", "程度与分量（二）"),
  summary: t(
    "Making things seem more or less: to overemphasize, overestimate, underestimate, heighten, downplay and lessen; amplification, intensity, prominence and overstatement.",
    "让事物显得更多或更少：过分强调、高估、低估、加强、淡化和减轻；放大、强度、突出和夸大其词。",
  ),
  intro: t(
    "Writers can make things seem bigger or smaller than they are. To **overemphasize** is to stress too much, and an **overstatement** says too much. To **overestimate** is to think something bigger than it is, and to **underestimate** is to think it smaller. To **heighten** a feeling is to make it stronger, to **downplay** a problem is to make it seem small, and to **lessen** pain is to reduce it. **Amplification** makes a sound louder, **intensity** is how strong something is, and **prominence** is how important or easy to see it is.",
    "作者可以让事物显得比实际大或小。**overemphasize**（过分强调）是强调过头，**overstatement**（夸大其词）是说得过头。**overestimate**（高估）是把事物想得太大，**underestimate**（低估）是想得太小。**heighten**（加强）感受是使之更强，**downplay**（淡化）问题是让它显得不重要，**lessen**（减轻）疼痛是减少它。**amplification**（放大）让声音更响，**intensity**（强度）是有多强烈，**prominence**（突出）是有多重要或多显眼。",
  ),
  prerequisites: ["c1-words-degree-and-weight-1"],
  words: [
    word(
      "overemphasize overemphasizes overemphasized overemphasise",
      "to give something more importance or attention than it deserves",
      "过分强调",
      "Some adverts {overemphasize} small benefits to make a product sound amazing.|underestimate lessen | I can't {overemphasize} how important sleep is before an exam.|downplay lessen | The report {overemphasized} one bad week and ignored a good year.|underestimated heightened",
      "underestimate lessen",
    ),
    word(
      "overestimate overestimates overestimated",
      "to think that something is bigger, better or more than it really is",
      "高估",
      "We {overestimated} how many people would come, so there was food left over.|underestimated downplayed | Don't {overestimate} your speed; the race is longer than you think.|underestimate heighten | Beginners often {overestimate} how much they can learn in a day, then feel disappointed.|underestimate lessen",
      "underestimate downplay",
    ),
    word(
      "underestimate underestimates underestimated",
      "to think that something is smaller, weaker or less than it really is",
      "低估",
      "Never {underestimate} a small team that works hard.|overestimate heighten | We {underestimated} the traffic and arrived an hour late.|overestimated heightened | She {underestimated} the cost, so she ran out of money.|overestimated lessened",
      "overestimate heighten",
    ),
    word(
      "heighten heightens heightened",
      "to make a feeling, an effect or a quality stronger",
      "加强；提高；加剧",
      "The music {heightened} the tension in the film.|underestimated overestimated | Bright colors {heighten} children's interest in the book.|overestimate underestimate | The news {heightened} fears of a flood.|overestimated underestimated",
      "overestimate underestimate",
    ),
    word(
      "downplay downplays downplayed",
      "to make something seem less important or serious than it really is",
      "淡化；对……轻描淡写",
      "He {downplayed} his injury so that he could keep playing.|heightened overestimated | The company tried to {downplay} the problem, but customers were angry.|heighten overestimate | She always {downplays} her own success and praises her team.|heightens overestimates",
      "heighten overestimate",
    ),
    word(
      "lessen lessens lessened",
      "to become or make something smaller, weaker or less",
      "减少；减轻",
      "Stretching can {lessen} the pain in your back.|heighten overemphasize | The rain {lessened} in the afternoon, so we went out.|heightened overestimated | Planting trees helps {lessen} the noise from the road.|heighten underestimate",
      "heighten overemphasize",
    ),
    word(
      "amplification",
      "making a sound louder, or something larger or stronger",
      "放大；扩大；增强",
      "The singer's voice needs {amplification} in a big hall.|prominence overstatement | Without {amplification}, the speech could not be heard at the back.|prominence overstatement | Electric guitars depend on {amplification} to be heard.|prominence overstatement",
      "prominence overstatement",
    ),
    word(
      "intensity",
      "the quality of being very strong, deep or extreme; how strong something is",
      "强度；强烈",
      "The {intensity} of the sun at noon can burn your skin.|overstatement amplification | Earthquakes are measured by their {intensity}.|overstatement prominence | She worked with great {intensity} before the exam.|amplification overstatement",
      "overstatement amplification",
    ),
    word(
      "prominence",
      "the state of being important, well known or easy to see",
      "重要性；突出；显著",
      "The story was given {prominence} on the front page.|overstatement intensity | The young scientist rose to {prominence} after her discovery.|amplification overstatement | The tower's {prominence} on the hill makes it easy to find.|overstatement amplification",
      "overstatement amplification",
    ),
    word(
      "overstatement overstatements",
      "saying that something is bigger, better or worse than it really is",
      "夸大其词；言过其实",
      "Calling it the best film ever made is an {overstatement}; it was just good.|intensity amplification | To say the whole class failed is an {overstatement}: only two students did.|intensity prominence | Good scientists avoid {overstatement} and report exactly what they found.|intensity prominence",
      "intensity prominence",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *overestimate* is to think something bigger than it is, to *underestimate* smaller. To *heighten* makes a feeling stronger; to *lessen* makes it weaker; to *downplay* makes it seem small.",
        "*overestimate* 是高估，*underestimate* 是低估。*heighten* 使感受更强，*lessen* 使之减弱，*downplay* 使之显得不重要。",
      ),
      meaning: t(
        "*Overemphasize* and *overstatement* both go too far; *amplification* makes a sound louder, *intensity* is strength, and *prominence* is importance or being easy to see.",
        "*overemphasize* 和 *overstatement* 都是说过头；*amplification* 是放大，*intensity* 是强度，*prominence* 是突出、显著。",
      ),
      spell: t(
        "*Overemphasize* is also spelled *overemphasise*; *lessen* has double s and sounds like *lesson*; *prominence* ends in *-ence*.",
        "*overemphasize* 也拼作 *overemphasise*；*lessen* 有两个 s，读音同 *lesson*；*prominence* 以 *-ence* 结尾。",
      ),
    },
    notes: `
      overemphasize|small benefits in adverts;sleep before an exam;one bad week|to overemphasize is to stress too much; to ignore is to pay no attention|overemphasize 是过分强调；ignore 是忽视|underestimate/underestimated=to underestimate is to think something smaller, not to make benefits sound amazing=underestimate 是低估;lessen=to lessen is to make less, not to make something sound amazing=lessen 是减轻;downplay=to downplay is to make something seem less, and *I can't downplay how important* isn't the saying=downplay 是淡化;heightened=to heighten is to make a feeling stronger, not to give one week too much weight in a report=heighten 是加强|can't overemphasize · overemphasize the importance|American *-ize*, British also *-ise*|美式 *-ize*，英式也作 *-ise*
      overestimate|food left over;speed in a long race;learning in a day|to overestimate is to think something more than it is; to underestimate is to think it less|overestimate 是高估；underestimate 是低估|underestimated/underestimate=to underestimate is to think less, but food left over means more was expected=underestimate 是低估;downplayed=to downplay is to make something seem small, not to expect too many people=downplay 是淡化;heighten=to heighten is to make stronger, and *heighten your speed* doesn't mean misjudge it=heighten 是加强;lessen=to lessen is to make less, not to expect too much=lessen 是减轻|overestimate the cost · greatly overestimated|*overestimate* is *over-* plus *estimate*|*overestimate* 是 *over-* 加 *estimate*
      underestimate|a small team;traffic and lateness;running out of money|to underestimate is to think something less than it is; to overestimate is to think it more|underestimate 是低估；overestimate 是高估|overestimate/overestimated=to overestimate is to think more, but arriving late and running out show too little was expected=overestimate 是高估;heighten/heightened=to heighten is to make stronger, not to misjudge=heighten 是加强;lessened=to lessen is to make less, and *lessened the cost* would not make money run out=lessen 是减轻|never underestimate · underestimate the cost|*underestimate* is *under-* plus *estimate*|*underestimate* 是 *under-* 加 *estimate*
      heighten|tension in a film;interest in a book;fears of a flood|to heighten is to make stronger; to calm is to make quieter and less strong|heighten 是加强；calm 是使平静|underestimated/underestimate=to underestimate is to think too little of, and music does not think=underestimate 是低估;overestimated/overestimate=to overestimate is to think too much of, and colors or news do not think=overestimate 是高估|heighten tension · heightened awareness|*heighten* comes from *height*, with *-en*|*heighten* 来自 *height* 加 *-en*
      downplay|an injury;a problem and angry customers;her own success|to downplay is to make something seem less serious; to exaggerate is to make it seem more|downplay 是淡化；exaggerate 是夸大|heightened/heighten/heightens=to heighten is to make stronger, but he wanted the injury to seem small=heighten 是加强;overestimated/overestimate/overestimates=to overestimate is to think too much of, and *overestimates her own success and praises her team* doesn't fit=overestimate 是高估|downplay the risk · downplay a problem|*downplay* is *down* plus *play*|*downplay* 是 *down* 加 *play*
      lessen|back pain;rain in the afternoon;road noise|to lessen is to make or become less; to increase is to make or become more|lessen 是减轻；increase 是增加|heighten/heightened=to heighten is to make stronger, and nobody stretches to make pain stronger=heighten 是加强;overemphasize=to overemphasize is to stress too much, and pain is not stressed=overemphasize 是过分强调;overestimated=to overestimate is to think too much of, and rain does not think=overestimate 是高估;underestimate=to underestimate is to think too little of, and trees do not think=underestimate 是低估|lessen the pain · lessen the risk|*lessen* has double s and sounds like *lesson*|*lessen* 有两个 s，读音同 *lesson*
      amplification|a voice in a big hall;a speech at the back;electric guitars|amplification makes a sound louder or bigger; reduction makes it smaller|amplification 是放大；reduction 是减少|prominence=prominence is being important or easy to see, not making a voice louder=prominence 是突出;overstatement=an overstatement says too much, and a voice or guitar needs to be louder, not exaggerated=overstatement 是夸大其词|sound amplification · need amplification|*amplification* comes from *amplify*: the y becomes i|*amplification* 来自 *amplify*，y 变 i
      intensity|the sun at noon;earthquakes;work before an exam|intensity is how strong something is; frequency is how often it happens|intensity 是强度；frequency 是频率|overstatement=an overstatement is saying too much, and the sun says nothing=overstatement 是夸大其词;amplification=amplification is making louder, and *the amplification of the sun* isn't English=amplification 是放大;prominence=prominence is being important, but earthquakes are measured by strength=prominence 是突出|the intensity of · with great intensity|*intensity* comes from *intense*: in · TEN · sih · tee|*intensity* 来自 *intense*
      prominence|the front page;a young scientist;a tower on a hill|prominence is being important or easy to see; obscurity is being unknown|prominence 是突出、显著；obscurity 是默默无闻|overstatement=an overstatement says too much, not a place on the front page=overstatement 是夸大其词;intensity=intensity is strength, and *given intensity on the front page* isn't English=intensity 是强度;amplification=amplification makes sound louder, and *rose to amplification* isn't English=amplification 是放大|rise to prominence · give prominence to|*prominence* ends in *-ence*: PROM · ih · nence|*prominence* 以 *-ence* 结尾
      overstatement|the best film ever;a whole class failing;scientists' reports|an overstatement says something is more than it is; an understatement says it is less|overstatement 是夸大其词；understatement 是轻描淡写|intensity=intensity is strength, and *calling it the best is an intensity* isn't English=intensity 是强度;amplification=amplification makes sounds louder, not words that go too far=amplification 是放大;prominence=prominence is importance, and scientists don't avoid importance=prominence 是突出|a gross overstatement · avoid overstatement|*overstatement* is *over-* plus *statement*|*overstatement* 是 *over-* 加 *statement*
    `,
  },
});

/** topics are the word topics of degree and weight. */
export const topics: readonly TopicDef[] = [degree, weight].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [degree, weight].map((v) => v.batch);
