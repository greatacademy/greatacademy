// C2 words of links and leanings: the small words of formal writing that place things in time, measure and reference,
// and the words for how people lean and how things strike us (docs/english-curriculum.md §6.7). Chosen from the open
// lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const smallWords = vocabularyTopic({
  id: "c2-words-links-and-leanings-1",
  title: t("Links and leanings, 1", "关联与倾向（一）"),
  summary: t(
    "Small words of formal writing: hitherto, circa, vis-a-vis, owing to, par, midst, sometime, halfway, whoever and whichever.",
    "正式文体中的小词：迄今、大约、关于、由于、同等水平、中间、某个时候、中途、无论谁和无论哪个。",
  ),
  intro: t(
    "This topic gathers small words that formal writing leans on to place things in time, measure and reference; they have no theme of their own, but they turn up everywhere. **Hitherto** means until now, and **circa**, written *c.*, means about, before a date. **Vis-a-vis** means in relation to, and **owing to** means because of. Things **on a par** are equal, and a team playing **below par** is worse than usual. In the **midst** of something is in the middle of it; **sometime** is at a time not yet known; **halfway** is in the middle of a distance or a task. **Whoever** means any person who, and **whichever** any one that, of a set.",
    "本主题收集正式文体中常用来表示时间、程度和指代的小词；它们没有自己的主题，却随处可见。**hitherto** 意为迄今为止；**circa**（缩写 *c.*）用在年份前，意为大约。**vis-a-vis** 意为关于、相对于；**owing to** 意为由于。**on a par**（同等水平）的事物彼此相当，**below par** 指比平时差。**in the midst of**（在……之中）是在某事进行当中；**sometime** 是某个尚不确定的时候；**halfway** 是在路程或任务的一半处。**whoever** 意为无论谁，**whichever** 意为一组中的无论哪一个。",
  ),
  prerequisites: ["c1-words-order-and-sequence-1"],
  words: [
    word(
      "hitherto",
      "until now, or until the time being spoken about",
      "迄今；到那时为止",
      "The letters reveal a {hitherto} unknown side of the poet.|whichever circa | The island, {hitherto} visited only by birds, now has a research station.|whichever circa | Scientists found a {hitherto} hidden cave behind the waterfall.|whichever circa",
      "whichever circa",
    ),
    word(
      "circa",
      "about, used before a date that is not exact",
      "大约（用于年份前）",
      "The bowl was made {circa} 1200, in the south of the country.|whoever hitherto | The house was built {circa} 1850 by a ship's captain.|whoever hitherto | This map dates from {circa} 300 BC.|whoever hitherto",
      "whoever hitherto",
    ),
    word(
      "vis-a-vis vis-à-vis",
      "in relation to, or compared with",
      "关于；相对于",
      "The report looks at the town's needs {vis-a-vis} housing and transport.|halfway sometime | What is our position {vis-a-vis} the new rules?|halfway sometime | The small country has little power {vis-a-vis} its large neighbors.|halfway sometime",
      "halfway sometime",
    ),
    word(
      "owing~to",
      "because of",
      "由于；因为",
      "The match was called off {owing to} heavy rain.|halfway whoever | {Owing to} a fault on the line, the train will be late.|halfway whoever | Few people came, {owing to} the snow.|halfway whoever",
      "halfway whoever",
    ),
    word(
      "par",
      "an equal level or standard; below it is worse than usual",
      "同等水平；标准",
      "Her cooking is on a {par} with the best restaurants in town.|midst circa | I felt below {par} all week, so I stayed home.|midst circa | The new phone is on a {par} with last year's model.|midst circa",
      "midst circa",
    ),
    word(
      "midst",
      "the middle of something, or of a group of people",
      "中间；当中",
      "In the {midst} of the storm, the lights went out.|par circa | The school is in the {midst} of building a new library.|par circa | There was a traitor in our {midst}, someone said in the old film.|par circa",
      "par circa",
    ),
    word(
      "sometime",
      "at a time in the past or future that is not known or not fixed",
      "某个时候",
      "Let's meet for lunch {sometime} next week.|whoever vis-a-vis | The castle was built {sometime} in the twelfth century.|whoever vis-a-vis | Come and visit us {sometime} when you are in town.|whoever vis-a-vis",
      "whoever vis-a-vis",
    ),
    word(
      "halfway",
      "at the middle point between two places, or of a task",
      "中途；在一半处",
      "We stopped for a picnic {halfway} up the mountain.|whichever hitherto | The film is so slow that I fell asleep {halfway} through.|whichever hitherto | The two towns agreed to meet {halfway}, in a village between them.|whichever hitherto",
      "whichever hitherto",
    ),
    word(
      "whoever",
      "any person who; the person who",
      "无论谁；……的那个人",
      "{Whoever} finishes first can choose the next game.|Circa Halfway | Give the ticket to {whoever} wants it.|circa halfway | {Whoever} broke the window should tell the teacher.|Circa Halfway",
      "circa halfway",
    ),
    word(
      "whichever",
      "any one of a set, it does not matter which",
      "无论哪个；任何一个",
      "Take {whichever} seat you like.|whoever hitherto | {Whichever} road you choose, you will reach the coast by noon.|Whoever Hitherto | You can pay by card or cash, {whichever} is easier.|whoever hitherto",
      "whoever hitherto",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Whoever* is for people and *whichever* for choices; *circa* goes before a date; *owing to* is followed by a noun; *on a par with* and *in the midst of* are fixed phrases.",
        "*whoever* 用于人，*whichever* 用于选择；*circa* 放在年份前；*owing to* 后接名词；*on a par with* 和 *in the midst of* 是固定短语。",
      ),
      meaning: t(
        "*Hitherto* is until now; *vis-a-vis* is in relation to; *sometime* is at a time not fixed; *halfway* is at the middle point.",
        "*hitherto* 是迄今；*vis-a-vis* 是关于、相对于；*sometime* 是某个时候；*halfway* 是在中途。",
      ),
      spell: t(
        "*Hitherto*, *sometime*, *halfway*, *whoever* and *whichever* are each one word; *vis-a-vis* has two hyphens and may keep its French accent: *vis-à-vis*; *owing to* is two words.",
        "*hitherto*、*sometime*、*halfway*、*whoever*、*whichever* 各是一个词；*vis-a-vis* 有两个连字符，也可保留法语重音：*vis-à-vis*；*owing to* 是两个词。",
      ),
    },
    notes: `
      hitherto|an unknown side of a poet;an island of birds;a cave behind a waterfall|hitherto means until now; henceforth means from now on|hitherto 是迄今；henceforth 是从今以后|whichever=whichever means any one of a set, not until now=whichever 是无论哪个;circa=circa means about and goes before a date=circa 是大约|hitherto unknown · hitherto unseen|*hither* + *to*, one word|*hither* 加 *to*，写成一个词
      circa|a bowl from 1200;a captain's house;a map from 300 BC|circa means about, before a date; since means from a time until now|circa 是大约；since 是自从|whoever=whoever means any person who, not about=whoever 是无论谁;hitherto=hitherto means until now and cannot come before a date=hitherto 是迄今|circa 1850 · written c.|*circa* is SUR · kuh, shortened to *c.*|*circa* 读 SUR · kuh，缩写为 *c.*
      vis-a-vis|housing and transport;a position on new rules;a country and its neighbors|vis-a-vis means in relation to; versus means against|vis-a-vis 是关于；versus 是对抗|halfway=halfway means at the middle point, not in relation to=halfway 是中途;sometime=sometime means at a time not fixed, not in relation to=sometime 是某个时候|our position vis-a-vis · vis-a-vis its neighbors|two hyphens: vee · zuh · VEE|两个连字符
      owing to|a match and heavy rain;a fault on the line;snow and a small crowd|owing to means because of; due to is used after be|owing to 是由于；due to 常用在 be 之后|halfway=halfway means at the middle point, not because of=halfway 是中途;whoever=whoever means any person who, not because of=whoever 是无论谁|owing to the weather · owing to a fault|two words, *owing* with no e|两个词，*owing* 没有 e
      par|cooking like the best restaurants;feeling ill all week;a phone like last year's|par is an equal standard; a peak is a highest point|par 是同等水平；peak 是高峰|midst=the midst is the middle, and the phrase is on a par with=midst 是中间;circa=circa means about and goes before a date=circa 是大约|on a par with · below par|*par* has one r|*par* 只有一个 r
      midst|a storm;a new library;a traitor in a film|in the midst of means in the middle of; amid means among|midst 是当中；amid 是在……之中|par=par is an equal level, and the phrase is in the midst of=par 是同等水平;circa=circa means about and goes before a date=circa 是大约|in the midst of · in our midst|*midst* ends *-st*|*midst* 以 *-st* 结尾
      sometime|lunch next week;a castle in the twelfth century;a visit to town|sometime is one word for a time not fixed; some time is two words for a while|sometime 是某个时候；some time 是一段时间|whoever=whoever means any person who, not a time=whoever 是无论谁;vis-a-vis=vis-a-vis means in relation to, not a time=vis-a-vis 是关于|sometime next week · sometime soon|one word for an unknown time|表示某个时候时写成一个词
      halfway|a picnic on a mountain;a slow film;two towns meeting|halfway is at the middle point; partway is somewhere along|halfway 是一半处；partway 是部分路程|whichever=whichever means any one of a set, not a place=whichever 是无论哪个;hitherto=hitherto means until now, not a middle point=hitherto 是迄今|halfway up · meet halfway|*half* + *way*, one word|*half* 加 *way*，写成一个词
      whoever|choosing the next game;a spare ticket;a broken window|whoever means any person who; whatever means any thing that|whoever 是无论谁；whatever 是无论什么|circa=circa means about, before a date, not any person=circa 是大约;halfway=halfway means at the middle point, not any person=halfway 是中途|whoever wants it · whoever you are|*who* + *ever*, one word|*who* 加 *ever*，写成一个词
      whichever|choosing a seat;choosing a road;card or cash|whichever is for a choice from a set; whatever is for anything at all|whichever 是无论哪个；whatever 是无论什么|whoever=whoever is for people, not for seats, roads or ways to pay=whoever 是无论谁;hitherto=hitherto means until now, not any one of a set=hitherto 是迄今|whichever you like · whichever is easier|*which* + *ever*, one word|*which* 加 *ever*，写成一个词
    `,
  },
});

const leaningsAndImpressions = vocabularyTopic({
  id: "c2-words-links-and-leanings-2",
  title: t("Links and leanings, 2", "关联与倾向（二）"),
  summary: t(
    "How people lean and how things strike us: willing, accustomed, apt, prone, solitary, unobtrusive, unpromising, jarring, resounding and outwardly.",
    "人的倾向与事物给人的印象：愿意的、习惯的、易于……的、倾向于……的、独自的、不显眼的、没有希望的、刺耳的、响亮的和表面上。",
  ),
  intro: t(
    "This topic brings together words for how people lean and how things strike us. Someone **willing** is ready to do something, and someone **accustomed** to it is used to it. A person **apt** to forget, or **prone** to colds, tends to do so. A **solitary** walker is alone; an **unobtrusive** helper is not noticed. A start that is **unpromising** gives little hope; a **jarring** sound or color clashes unpleasantly; a **resounding** success is very great and clear. **Outwardly** calm, a person may be nervous inside.",
    "本主题汇集描述人的倾向和事物印象的词。**willing**（愿意的）的人准备好做某事，**accustomed**（习惯的）的人已经习惯了它。**apt**（易于……的）忘事的人，或 **prone**（倾向于……的）感冒的人，都容易这样。**solitary**（独自的）散步者是一个人；**unobtrusive**（不显眼的）帮手不引人注意。**unpromising**（没有希望的）开端让人看不到希望；**jarring**（刺耳的、不协调的）声音或颜色令人不快；**resounding**（巨大的、响亮的）成功又大又明显。一个人 **outwardly**（表面上）平静，内心可能很紧张。",
  ),
  prerequisites: ["c2-words-links-and-leanings-1", "c1-words-hard-and-easy-2"],
  words: [
    word(
      "willing willingly willingness",
      "ready and happy to do something when asked",
      "愿意的；乐意的",
      "Are you {willing} to help clean up after the party?|solitary jarring | She was always {willing} to listen to her friends' problems.|solitary jarring | The museum needs {willing} volunteers on Saturdays.|solitary jarring",
      "solitary jarring",
    ),
    word(
      "accustomed",
      "used to something, so that it no longer seems strange",
      "习惯的；惯常的",
      "After a month, he was {accustomed} to waking up at six.|unobtrusive resounding | Her eyes slowly grew {accustomed} to the dark.|unobtrusive resounding | She sat in her {accustomed} seat by the window.|unobtrusive resounding",
      "unobtrusive resounding",
    ),
    word(
      "apt aptly",
      "likely to do something because of how a person or thing is; fitting well",
      "易于……的；恰当的",
      "Young puppies are {apt} to chew anything they find.|solitary jarring | Old maps are {apt} to tear if you fold them often.|solitary jarring | “Dream Street” was an {apt} name for a road of toy shops.|unpromising unobtrusive",
      "solitary jarring",
      "prone",
    ),
    word(
      "prone",
      "likely to suffer from something or to do something bad",
      "易于（遭受）……的；有……倾向的",
      "This part of the coast is {prone} to floods.|resounding solitary | He is {prone} to colds in the winter.|resounding solitary | Tired drivers are more {prone} to mistakes.|resounding solitary",
      "resounding solitary",
      "apt",
    ),
    word(
      "solitary",
      "done alone, or being the only one",
      "独自的；单个的",
      "Tigers are {solitary} animals that hunt alone.|resounding accustomed | She enjoys {solitary} walks along the beach.|resounding accustomed | A {solitary} tree stood in the middle of the field.|resounding jarring",
      "resounding accustomed",
    ),
    word(
      "unobtrusive unobtrusively",
      "not easily noticed and not attracting attention",
      "不显眼的；不引人注意的",
      "The waiter was quick and {unobtrusive}, refilling glasses without a word.|resounding prone | The cameras are small and {unobtrusive}.|resounding prone | He slipped {unobtrusively} out of the room before the speeches.|resoundingly willingly",
      "resounding prone",
    ),
    word(
      "unpromising",
      "not likely to be good or successful",
      "没有希望的；前景不佳的",
      "The day began with {unpromising} gray skies, but the sun came out at noon.|accustomed willing | From such {unpromising} beginnings, the band became famous.|accustomed willing | The soil looked {unpromising}, yet the garden grew well.|accustomed willing",
      "accustomed willing",
    ),
    word(
      "jarring",
      "unpleasant and not in harmony, like a harsh sound or a clashing color",
      "刺耳的；不协调的",
      "The bright orange door looked {jarring} next to the old stone walls.|willing accustomed | A {jarring} alarm woke the whole house.|willing solitary | The sad song felt {jarring} in such a cheerful film.|willing accustomed",
      "willing accustomed",
    ),
    word(
      "resounding resound resounds resounded",
      "very great and clear; loud enough to echo",
      "巨大的；响亮的；回荡",
      "The school fair was a {resounding} success, raising money for new books.|unobtrusive accustomed | The vote was a {resounding} yes.|unobtrusive solitary | Cheers {resounded} through the stadium.|accustomed prone",
      "unobtrusive accustomed",
    ),
    word(
      "outwardly",
      "in the way someone or something seems from outside",
      "表面上；外表上",
      "{Outwardly} calm, she was nervous before the exam.|Aptly Willingly | The house looked {outwardly} fine, but the roof was leaking.|aptly willingly | He stayed {outwardly} cheerful, though he missed his family.|aptly willingly",
      "aptly willingly",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Apt to*, *prone to* and *accustomed to* each take *to*; *a resounding success* and *a solitary tree* are common pairs; *outwardly* contrasts how things seem with how they are.",
        "*apt to*、*prone to*、*accustomed to* 都接 *to*；*a resounding success*、*a solitary tree* 是常见搭配；*outwardly* 对比表面与实际。",
      ),
      meaning: t(
        "*Prone* is usually for bad things, *apt* for any tendency; *willing* is ready to help; *unobtrusive* is not noticed; *unpromising* gives little hope; *jarring* clashes.",
        "*prone* 多指坏的倾向，*apt* 可指任何倾向；*willing* 是乐意的；*unobtrusive* 是不显眼的；*unpromising* 是没希望的；*jarring* 是不协调的。",
      ),
      spell: t(
        "*Accustomed* has a double c; *jarring* doubles its r; *unobtrusive* drops the d of *obtrude*; *outwardly* is *out* + *ward* + *-ly*.",
        "*accustomed* 有两个 c；*jarring* 双写 r；*unobtrusive* 去掉了 *obtrude* 的 d；*outwardly* 是 *out* + *ward* + *-ly*。",
      ),
    },
    notes: `
      willing|cleaning up after a party;listening to friends;volunteers at a museum|willing means ready to help; able means having the skill|willing 是愿意的；able 是能够的|solitary=solitary means alone, not ready to help=solitary 是独自的;jarring=jarring means clashing, not ready to help=jarring 是刺耳的|willing to help · a willing volunteer|*will* + *-ing*, double l|*will* 加 *-ing*，两个 l
      accustomed|waking at six;eyes in the dark;a usual seat by the window|accustomed to means used to; addicted to means unable to stop|accustomed 是习惯的；addicted 是上瘾的|unobtrusive=unobtrusive means not noticed, and it takes no to=unobtrusive 是不显眼的;resounding=resounding means very great or loud, not used to something=resounding 是响亮的|accustomed to · grow accustomed|double c: uh · KUS · tumd|两个 c
      apt|puppies chewing;old maps tearing;a name for a road of toy shops|apt to means tending to; able to means having the power to|apt 是易于……的；able 是能够的|solitary=solitary means alone, not tending to=solitary 是独自的;jarring=jarring means clashing, and it takes no to=jarring 是刺耳的;unpromising=unpromising means not hopeful, not fitting=unpromising 是没有希望的;unobtrusive=unobtrusive means not noticed, not fitting=unobtrusive 是不显眼的|apt to forget · an apt name|*apt* is three letters, like *adapt* without *ad*|*apt* 三个字母
      prone|a coast and floods;colds in winter;tired drivers|prone to means likely to suffer; immune to means protected from|prone 是易于遭受……的；immune 是免疫的|resounding=resounding means very great, and it takes no to=resounding 是响亮的;solitary=solitary means alone, not likely to suffer=solitary 是独自的|prone to floods · accident-prone|*prone* ends with e|*prone* 以 e 结尾
      solitary|tigers that hunt alone;walks on a beach;a tree in a field|solitary means alone by choice or nature; lonely means sad at being alone|solitary 是独自的；lonely 是孤独的|resounding=resounding means very great or loud, not alone=resounding 是响亮的;accustomed=accustomed means used to something, not alone=accustomed 是习惯的;jarring=jarring means clashing, not alone=jarring 是刺耳的|a solitary walk · solitary animals|*solitary* ends *-ary*: SOL · ih · tair · ee|以 *-ary* 结尾
      unobtrusive|a quick waiter;small cameras;leaving before the speeches|unobtrusive means not noticed; invisible means impossible to see|unobtrusive 是不显眼的；invisible 是看不见的|resounding/resoundingly=resounding means very great or loud, the opposite of quiet=resounding 是响亮的;prone=prone means likely to suffer, not unnoticed=prone 是倾向于……的;willingly=willingly means gladly, not without being noticed=willingly 是乐意地|small and unobtrusive · slip out unobtrusively|*un-* + *obtrusive*, with no d|*un-* 加 *obtrusive*，没有 d
      unpromising|gray skies in the morning;a band's beginnings;poor soil|unpromising means unlikely to succeed; hopeless means with no chance at all|unpromising 是前景不佳的；hopeless 是毫无希望的|accustomed=accustomed means used to something, not unlikely to succeed=accustomed 是习惯的;willing=willing means ready to help, not without hope=willing 是愿意的|unpromising beginnings · look unpromising|*un-* + *promising*|*un-* 加 *promising*
      jarring|an orange door by stone walls;an alarm;a sad song in a cheerful film|jarring means unpleasantly clashing; loud means having a lot of sound|jarring 是刺耳的、不协调的；loud 是响亮的|willing=willing means ready to help, not clashing=willing 是愿意的;accustomed=accustomed means used to something, not clashing=accustomed 是习惯的;solitary=solitary means alone, not harsh=solitary 是独自的|a jarring note · look jarring|double r: *jar-ring*|两个 r
      resounding|a school fair;a vote;cheers in a stadium|resounding means great and clear; slight means small|resounding 是巨大的；slight 是轻微的|unobtrusive=unobtrusive means not noticed, the opposite of a great success=unobtrusive 是不显眼的;accustomed=accustomed means used to something, not great or loud=accustomed 是习惯的;solitary=solitary means alone, not loud=solitary 是独自的;prone=prone means likely to suffer, not loud=prone 是倾向于……的|a resounding success · a resounding yes|*re-* + *sound* + *-ing*|*re-* 加 *sound* 加 *-ing*
      outwardly|calm before an exam;a house with a leaking roof;missing his family|outwardly means as it seems from outside; inwardly means inside the mind|outwardly 是表面上；inwardly 是内心里|aptly=aptly means fittingly, not as it seems from outside=aptly 是恰当地;willingly=willingly means gladly, not as it seems=willingly 是乐意地|outwardly calm · outwardly cheerful|*out* + *ward* + *-ly*|*out* 加 *ward* 加 *-ly*
    `,
  },
});

/** topics are the word topics of links and leanings. */
export const topics: readonly TopicDef[] = [smallWords, leaningsAndImpressions].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [smallWords, leaningsAndImpressions].map((v) => v.batch);
