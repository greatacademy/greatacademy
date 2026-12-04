// C1 words of agreeing and objecting: rejecting and judging ideas, the people who doubt them, and how weak or wrong a
// claim can be (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const objecting = vocabularyTopic({
  id: "c1-words-agreeing-and-objecting-1",
  title: t("Agreeing and Objecting, 1", "赞同与反对（一）"),
  summary: t(
    "To disapprove, disregard, discredit and reprove; dissatisfaction, displeasure and scrutiny; cynics, realists and distortion.",
    "不赞成、忽视、使不可信和责备；不满、不悦和审查；愤世嫉俗者、现实主义者和歪曲。",
  ),
  intro: t(
    "Not every idea is accepted. You may **disapprove** of it, think it wrong; **disregard** it, pay it no attention; or **discredit** it, show that it cannot be believed. To **reprove** someone is to tell them firmly that they did wrong. **Dissatisfaction** and **displeasure** are feelings of not being pleased, and **scrutiny** is careful checking. A **cynic** doubts that people mean well, a **realist** sees things as they are, and a **distortion** twists the truth.",
    "并不是每个观点都会被接受。你可能 **disapprove**（不赞成）它，觉得它不对；**disregard**（忽视）它，不加理会；或者 **discredit**（使不可信）它，证明它不可信。**reprove**（责备）某人是严肃地指出他做错了。**dissatisfaction**（不满）和 **displeasure**（不悦）是不高兴的感受，**scrutiny**（审查）是仔细的检查。**cynic**（愤世嫉俗者）怀疑别人的好意，**realist**（现实主义者）看清事物本来的样子，**distortion**（歪曲）扭曲了事实。",
  ),
  prerequisites: ["c1-words-reasoning-2", "b2-words-opinion-verbs"],
  words: [
    word(
      "disapprove disapproves disapproved",
      "to think that someone or something is bad, wrong or not suitable",
      "不赞成；反对",
      "My grandmother {disapproves} of eating in front of the television.|discredits disregards | Many parents {disapprove} of children using phones at dinner.|discredit reprove | The teacher {disapproved} of copying, but she praised working together.|disregarded discredited",
      "discredit disregard",
    ),
    word(
      "disregard disregards disregarded",
      "to pay no attention to something or to treat it as unimportant",
      "忽视；不顾；不理会",
      "Please {disregard} the last email; it was sent by mistake.|disapprove reprove | He {disregarded} the warning signs and got lost in the fog.|reproved disapproved | The judge told the jury to {disregard} what the witness had just said.|disapprove reprove",
      "disapprove reprove",
    ),
    word(
      "discredit discredits discredited",
      "to make people stop believing or respecting someone or something",
      "使不可信；使丧失名誉",
      "New evidence {discredited} the old theory.|disapproved reproved | The fake photo was made to {discredit} the scientist.|disregard disapprove | The study was {discredited} when other labs could not repeat its results.|reproved disapproved",
      "disapprove reprove",
    ),
    word(
      "reprove reproves reproved",
      "to tell someone, firmly but not angrily, that they have done something wrong (formal)",
      "责备；训斥",
      "The librarian {reproved} the boys for talking loudly.|disregarded discredited | She {reproved} him gently for forgetting his promise.|discredited disapproved | The coach {reproves} players who arrive late.|discredits disapproves",
      "discredit disapprove",
    ),
    word(
      "dissatisfaction",
      "a feeling of not being pleased because something is not as good as you hoped",
      "不满；不满意",
      "Customers expressed {dissatisfaction} with the slow service.|scrutiny distortion | Growing {dissatisfaction} with the old timetable led to a new one.|scrutiny distortion | Her {dissatisfaction} with her first draft made her write it again.|scrutiny distortion",
      "scrutiny distortion",
      "displeasure",
    ),
    word(
      "displeasure",
      "the feeling of being annoyed or not pleased with someone or something",
      "不悦；不高兴",
      "The cat showed its {displeasure} by turning its back on us.|scrutiny distortion | To the {displeasure} of the crowd, the concert was cancelled.|scrutiny cynic | He frowned in {displeasure} at the messy kitchen.|distortion scrutiny",
      "scrutiny distortion",
    ),
    word(
      "scrutiny",
      "careful and detailed examination of something",
      "仔细审查；详细检查",
      "The report came under close {scrutiny} from other scientists.|displeasure distortion | Every claim in the article should stand up to {scrutiny}.|displeasure dissatisfaction | Under careful {scrutiny}, the painting turned out to be a copy.|dissatisfaction displeasure",
      "displeasure distortion",
    ),
    word(
      "cynic cynics",
      "a person who believes that people act only for themselves and doubts that anything good is sincere",
      "愤世嫉俗者；怀疑一切的人",
      "A {cynic} would say the company only gives to charity for good publicity.|distortion scrutiny | Don't be such a {cynic}; some people really do want to help.|distortion scrutiny | Even the {cynics} were impressed by the volunteers' hard work.|distortions displeasures",
      "distortion scrutiny",
    ),
    word(
      "realist realists",
      "a person who sees things as they really are and expects what is likely to happen",
      "现实主义者；务实的人",
      "I'm a {realist}: I know we can't finish the project in one day.|distortion scrutiny | Dreamers start new projects, but {realists} make sure they are finished on time.|cynics distortions | As a {realist}, she packed an umbrella even though the sky was blue.|cynic distortion",
      "cynic distortion",
    ),
    word(
      "distortion distortions",
      "a change that makes something false or not as it really is; a twisting of a shape or a sound",
      "歪曲；失真；变形",
      "The film is a {distortion} of what really happened.|displeasure cynic | Cheap speakers cause {distortion} when the music is loud.|scrutiny cynics | A curved mirror creates a funny {distortion} of your face.|scrutiny displeasure",
      "scrutiny displeasure",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *disapprove of* something, *disregard* it by ignoring it, *discredit* it by showing it can't be trusted, and *reprove* a person for a fault.",
        "*disapprove of* 某事是不赞成，*disregard* 是忽视，*discredit* 是使之不可信，*reprove* 是责备某人的过错。",
      ),
      meaning: t(
        "*Dissatisfaction* and *displeasure* are feelings of not being pleased; *scrutiny* is careful checking. A *cynic* doubts good motives, a *realist* expects what is likely, and a *distortion* twists the truth.",
        "*dissatisfaction* 和 *displeasure* 是不满的感受；*scrutiny* 是仔细审查。*cynic* 怀疑善意，*realist* 预期可能发生的事，*distortion* 歪曲事实。",
      ),
      spell: t(
        "*Dissatisfaction* has double s after *di*; *disapprove* has one s and double p; *scrutiny* ends in *-iny*.",
        "*dissatisfaction* 的 di 后有两个 s；*disapprove* 一个 s、两个 p；*scrutiny* 以 *-iny* 结尾。",
      ),
    },
    notes: `
      disapprove|eating in front of the television;phones at dinner;copying and working together|to disapprove of is to think something is wrong; to approve of is to think it is good|disapprove 是不赞成；approve 是赞成|discredits/discredit/discredited=to discredit is to make something unbelievable, and it takes no *of*=discredit 是使不可信;disregards/disregarded=to disregard is to ignore, and it takes no *of*=disregard 是忽视;reprove=to reprove is to tell a person off, and it takes no *of*=reprove 是责备|disapprove of · strongly disapprove|*disapprove* has one s and double p|*disapprove* 一个 s、两个 p
      disregard|an email sent by mistake;warning signs in the fog;what a witness said|to disregard is to pay no attention; to obey is to do what you are told|disregard 是忽视；obey 是服从|disapprove/disapproved=to disapprove needs *of*, and it means to think wrong, not to ignore=disapprove 是不赞成;reprove/reproved=to reprove is to tell a person off, and an email or signs can't be told off=reprove 是责备|disregard a warning · in disregard of|*disregard* is *dis-* plus *regard*|*disregard* 是 *dis-* 加 *regard*
      discredit|an old theory;a fake photo;a study not repeated|to discredit is to make something or someone not believed; to prove is to show it true|discredit 是使不可信；prove 是证明|disapproved/disapprove=to disapprove needs *of*, and evidence does not have opinions=disapprove 是不赞成;reproved=to reprove is to tell a person off, not to make a theory unbelievable=reprove 是责备;disregard=to disregard is to ignore, but a fake photo is made to harm a name=disregard 是忽视|discredit a theory · be discredited|*discredit* is *dis-* plus *credit*|*discredit* 是 *dis-* 加 *credit*
      reprove|boys talking loudly;a forgotten promise;players arriving late|to reprove is to tell someone firmly they did wrong; to praise is to say they did well|reprove 是责备；praise 是表扬|disregarded=to disregard is to ignore, and *for talking loudly* gives a reason to tell off=disregard 是忽视;discredited/discredits=to discredit is to make someone not trusted, not to tell them off gently=discredit 是使不可信;disapproved/disapproves=to disapprove needs *of* before the person=disapprove 是不赞成|reprove someone for · gently reproved|*reprove* is ree · PROOV, related to *reproach*|*reprove* 读 ree · PROOV
      dissatisfaction|slow service;an old timetable;a first draft|dissatisfaction is not being pleased with how good something is; anger is a strong bad feeling|dissatisfaction 是不满意；anger 是愤怒|scrutiny=scrutiny is careful checking, and customers express feelings, not checking *with* service=scrutiny 是审查;distortion=a distortion is a twisting of the truth, not a feeling about a timetable or draft=distortion 是歪曲|dissatisfaction with · express dissatisfaction|*dissatisfaction* is *dis-* plus *satisfaction*, so double s|*dissatisfaction* 是 *dis-* 加 *satisfaction*，所以两个 s
      displeasure|a cat turning its back;a cancelled concert;a messy kitchen|displeasure is the feeling of being annoyed; pleasure is the feeling of enjoying something|displeasure 是不悦；pleasure 是愉快|scrutiny=scrutiny is careful checking, and a cat or a crowd shows feelings=scrutiny 是审查;distortion=a distortion is a twisting of the truth, and you cannot frown *in distortion*=distortion 是歪曲;cynic=a cynic is a person, and *to the cynic of the crowd* isn't English=cynic 是愤世嫉俗者|to the displeasure of · show displeasure|*displeasure* is *dis-* plus *pleasure*|*displeasure* 是 *dis-* 加 *pleasure*
      scrutiny|a report and other scientists;claims in an article;a painting found to be a copy|scrutiny is careful, detailed checking; a glance is a quick look|scrutiny 是仔细审查；glance 是一瞥|displeasure=displeasure is annoyance, and *close displeasure* or *stand up to displeasure* isn't English=displeasure 是不悦;distortion=a distortion is a false twist, not a careful check=distortion 是歪曲;dissatisfaction=dissatisfaction is a feeling, and a painting is shown a copy by checking=dissatisfaction 是不满|under scrutiny · close scrutiny|*scrutiny* is SKROO · tuh · nee|*scrutiny* 读 SKROO · tuh · nee
      cynic|charity and publicity;people wanting to help;volunteers' hard work|a cynic doubts people's good motives; an optimist expects the best|cynic 是愤世嫉俗者；optimist 是乐观者|distortion/distortions=a distortion is a twisting of the truth, not a person who would say something=distortion 是歪曲;scrutiny=scrutiny is careful checking, and *such a scrutiny* is not a person=scrutiny 是审查;displeasures=displeasures are feelings, and feelings are not impressed by work=displeasure 是不悦|a cynic would say · even the cynics|*cynic* is SIN · ik, with a y|*cynic* 用 y，读 SIN · ik
      realist|a project in one day;dreamers and deadlines;an umbrella under a blue sky|a realist expects what is likely; a dreamer imagines what might be|realist 是务实的人；dreamer 是空想者|distortion/distortions=a distortion is a false twist, not a person who knows what is possible=distortion 是歪曲;scrutiny=scrutiny is checking, and *I'm a scrutiny* isn't English=scrutiny 是审查;cynics/cynic=a cynic doubts people's motives, not the weather or deadlines=cynic 是愤世嫉俗者|a realist · be a realist|*realist* is *real* plus *-ist*|*realist* 是 *real* 加 *-ist*
      distortion|a film of real events;loud music on cheap speakers;a curved mirror|a distortion twists the truth or a shape; a copy is the same as the original|distortion 是歪曲、失真；copy 是复制品|displeasure=displeasure is annoyance, and *a displeasure of what happened* isn't English=displeasure 是不悦;cynic/cynics=a cynic is a person, not something a speaker or film produces=cynic 是愤世嫉俗者;scrutiny=scrutiny is checking, and speakers or mirrors do not check=scrutiny 是审查|a distortion of the truth · sound distortion|*distortion* comes from *distort*: dis · TOR · shun|*distortion* 来自 *distort*
    `,
  },
});

const weak = vocabularyTopic({
  id: "c1-words-agreeing-and-objecting-2",
  title: t("Agreeing and Objecting, 2", "赞同与反对（二）"),
  summary: t(
    "How a claim falls short: unconvincing, misleading, deceptive, inaccurate, unreasonable, unrealistic, unacceptable, inexcusable and appalling.",
    "主张的不足之处：没有说服力的、误导的、欺骗性的、不准确的、不合理的、不现实的、不可接受的、不可原谅的和糟糕透顶的。",
  ),
  intro: t(
    "When you object, you say what is wrong. An **unconvincing** excuse is hard to believe. A **misleading** picture gives a wrong idea, and a **deceptive** look hides what is real. **Inaccurate** facts are not correct. An **unreasonable** demand is unfair, and an **unrealistic** plan cannot work. **Unacceptable** behavior cannot be allowed, **inexcusable** behavior cannot be forgiven, and **appalling** conditions are shockingly bad.",
    "反对时，你要指出错在哪里。**unconvincing**（没有说服力的）借口让人难以相信。**misleading**（误导的）描述给人错误的印象，**deceptive**（欺骗性的）外表掩盖了真相。**inaccurate**（不准确的）事实是错的。**unreasonable**（不合理的）要求不公平，**unrealistic**（不现实的）计划行不通。**unacceptable**（不可接受的）行为不能允许，**inexcusable**（不可原谅的）行为无法原谅，**appalling**（糟糕透顶的）条件坏得惊人。",
  ),
  prerequisites: ["c1-words-agreeing-and-objecting-1"],
  words: [
    word(
      "unconvincing",
      "not making you believe that something is true or real",
      "没有说服力的；不可信的",
      "The actor's tears looked {unconvincing}, so nobody felt sad.|inaccurate unreasonable | She gave an {unconvincing} smile and said she was fine.|inaccurate unacceptable | The argument was {unconvincing} because it had no evidence.|appalling inexcusable",
      "inaccurate unreasonable",
    ),
    word(
      "misleading",
      "giving someone a wrong idea or impression",
      "误导的；使人误解的",
      "The advert is {misleading}: the toy is much smaller than in the picture.|appalling unreasonable | Using only the best results gives a {misleading} picture.|appalling unreasonable | The sign was {misleading} and sent drivers the wrong way.|unrealistic unreasonable",
      "appalling unreasonable",
      "deceptive",
    ),
    word(
      "deceptive",
      "making something seem different from what it really is; meant to trick people",
      "欺骗性的；容易让人误解的",
      "Appearances can be {deceptive}: the quiet boy was the best singer.|unacceptable unreasonable | The lake looked shallow, but its depth was {deceptive}.|unreasonable inexcusable | Selling a product with {deceptive} labels is against the law.|unconvincing unrealistic",
      "unacceptable unreasonable",
      "misleading",
    ),
    word(
      "inaccurate",
      "not correct or exact",
      "不准确的；有误的",
      "The old map was {inaccurate}, so we got lost.|unconvincing inexcusable | Your answer is {inaccurate}: the river is 50 kilometers long, not 15.|appalling inexcusable | A broken scale gives {inaccurate} weights.|unreasonable inexcusable",
      "unconvincing inexcusable",
    ),
    word(
      "unreasonable",
      "not fair or sensible; much more than is right",
      "不合理的；过分的",
      "Ten hours of homework a night is an {unreasonable} amount.|inaccurate unconvincing | It's {unreasonable} to expect a baby to sit still for an hour.|inaccurate deceptive | The price was so {unreasonable} that nobody bought the tickets.|inaccurate unconvincing",
      "inaccurate unconvincing",
    ),
    word(
      "unrealistic",
      "not based on what is possible or likely",
      "不现实的；不切实际的",
      "Learning a new language in one week is an {unrealistic} goal.|inaccurate appalling | The film's {unrealistic} ending, where everyone wins the lottery, made us laugh.|inexcusable inaccurate | Her plan to save the money in a month was {unrealistic}.|inexcusable deceptive",
      "inaccurate inexcusable",
    ),
    word(
      "unacceptable",
      "not good enough to be allowed or accepted",
      "不可接受的；不能容忍的",
      "Bullying is {unacceptable} at our school.|inaccurate unrealistic | The water was {unacceptable} for drinking, so we boiled it.|unconvincing unrealistic | Work with this many mistakes is {unacceptable}; please do it again.|unconvincing unrealistic",
      "inaccurate unrealistic",
      "inexcusable",
    ),
    word(
      "inexcusable",
      "too bad to be forgiven or excused",
      "不可原谅的；无法辩解的",
      "Forgetting your sister's birthday three years in a row is {inexcusable}.|inaccurate unrealistic | Leaving the dog without water all day was {inexcusable}.|unrealistic inaccurate | The waiter's rudeness to the old man was {inexcusable}.|inaccurate unrealistic",
      "inaccurate unrealistic",
    ),
    word(
      "appalling",
      "very bad, shocking or unpleasant",
      "糟糕透顶的；骇人的",
      "The weather was {appalling}: cold rain all week.|unconvincing deceptive | His handwriting is so {appalling} that nobody can read it.|unrealistic deceptive | The hotel room was in an {appalling} state, with dirt everywhere.|inaccurate unconvincing",
      "unconvincing deceptive",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Unconvincing* means hard to believe, *misleading* and *deceptive* mean giving a false idea, and *inaccurate* means not correct. *Unrealistic* plans cannot work, and *unreasonable* demands are unfair.",
        "*unconvincing* 是难以让人相信，*misleading* 和 *deceptive* 是给人错误印象，*inaccurate* 是不准确。*unrealistic* 的计划行不通，*unreasonable* 的要求不公平。",
      ),
      meaning: t(
        "*Unacceptable* means it cannot be allowed, *inexcusable* means it cannot be forgiven, and *appalling* means shockingly bad, often of weather, conditions or quality.",
        "*unacceptable* 是不能允许，*inexcusable* 是不能原谅，*appalling* 是坏得惊人，常指天气、条件或质量。",
      ),
      spell: t(
        "*Appalling* has double p and double l; *inaccurate* has double c; *inexcusable* drops the e of *excuse* before *-able*.",
        "*appalling* 有两个 p、两个 l；*inaccurate* 有两个 c；*inexcusable* 去掉 *excuse* 的 e 再加 *-able*。",
      ),
    },
    notes: `
      unconvincing|an actor's tears;a smile and saying fine;an argument with no evidence|unconvincing means not making you believe; persuasive means making you believe|unconvincing 是没有说服力的；persuasive 是有说服力的|inaccurate=inaccurate means not correct, and tears or a smile are not right or wrong facts=inaccurate 是不准确的;unreasonable=unreasonable means unfair, and fake tears are not unfair=unreasonable 是不合理的;unacceptable=unacceptable means not allowed, but the smile simply fails to make us believe=unacceptable 是不可接受的;appalling=appalling means shockingly bad, not weak because evidence is missing=appalling 是糟糕透顶的;inexcusable=inexcusable means unforgivable, and a weak argument is not a wrong to forgive=inexcusable 是不可原谅的|an unconvincing excuse · look unconvincing|*unconvincing* is *un-* plus *convincing*|*unconvincing* 是 *un-* 加 *convincing*
      misleading|a toy smaller than the picture;only the best results;a sign sending drivers wrong|misleading means giving a wrong idea; clear means easy to understand correctly|misleading 是误导的；clear 是清楚的|appalling=appalling means shockingly bad, not giving a wrong idea of size=appalling 是糟糕透顶的;unreasonable=unreasonable means unfair or too much, not a false picture=unreasonable 是不合理的;unrealistic=unrealistic means not possible, and a sign is not a plan=unrealistic 是不现实的|a misleading picture · deeply misleading|*misleading* is *mis-* plus *leading*, one s|*misleading* 是 *mis-* 加 *leading*，一个 s
      deceptive|a quiet boy and singing;the depth of a lake;labels against the law|deceptive means hiding what is real; honest means showing the truth|deceptive 是欺骗性的；honest 是诚实的|unacceptable=unacceptable means not allowed, and *appearances can be unacceptable* isn't the saying=unacceptable 是不可接受的;unreasonable=unreasonable means unfair, and a lake's depth cannot be unfair=unreasonable 是不合理的;inexcusable=inexcusable means unforgivable, and a lake does nothing to forgive=inexcusable 是不可原谅的;unconvincing=unconvincing labels fail to persuade, but tricking buyers is what breaks the law=unconvincing 是没有说服力的;unrealistic=unrealistic means not possible, and labels are not plans=unrealistic 是不现实的|appearances can be deceptive · deceptively simple|*deceptive* is from *deceive*, with a p: dih · SEP · tiv|*deceptive* 来自 *deceive*，有 p
      inaccurate|an old map;the length of a river;a broken scale|inaccurate means not correct or exact; precise means exact|inaccurate 是不准确的；precise 是精确的|unconvincing=unconvincing means hard to believe, but a map is simply wrong=unconvincing 是没有说服力的;inexcusable=inexcusable means unforgivable, too strong for a wrong number=inexcusable 是不可原谅的;appalling=appalling means shockingly bad, not just wrong by some kilometers=appalling 是糟糕透顶的;unreasonable=unreasonable means unfair, and a scale's weights are not unfair=unreasonable 是不合理的|inaccurate information · wildly inaccurate|*inaccurate* has double c: in · AK · yur · it|*inaccurate* 有两个 c
      unreasonable|ten hours of homework;a baby sitting still;ticket prices|unreasonable means unfair or too much; fair means right and equal|unreasonable 是不合理的；fair 是公平的|inaccurate=inaccurate means not correct, and an amount of homework is not a fact to correct=inaccurate 是不准确的;unconvincing=unconvincing means hard to believe, not too much=unconvincing 是没有说服力的;deceptive=deceptive means tricking people, and an expectation does not trick=deceptive 是欺骗性的|an unreasonable demand · it's unreasonable to|*unreasonable* is *un-* plus *reasonable*|*unreasonable* 是 *un-* 加 *reasonable*
      unrealistic|a language in one week;a film where all win the lottery;saving money in a month|unrealistic means not possible or likely; practical means sensible and workable|unrealistic 是不现实的；practical 是务实的|inaccurate=inaccurate means not correct, and a goal is not a fact=inaccurate 是不准确的;appalling=appalling means shockingly bad, not impossible to reach=appalling 是糟糕透顶的;inexcusable=inexcusable means unforgivable, and a film ending or a plan does no wrong=inexcusable 是不可原谅的;deceptive=deceptive means meant to trick, and a saving plan does not trick=deceptive 是欺骗性的|an unrealistic goal · unrealistic expectations|*unrealistic* is *un-* plus *realistic*|*unrealistic* 是 *un-* 加 *realistic*
      unacceptable|bullying at school;water for drinking;work with many mistakes|unacceptable means not allowed or not good enough; acceptable means good enough|unacceptable 是不可接受的；acceptable 是可接受的|inaccurate=inaccurate means not correct, and bullying is not a fact=inaccurate 是不准确的;unrealistic=unrealistic means not possible, and bullying or water are not plans=unrealistic 是不现实的;unconvincing=unconvincing means hard to believe, not unfit to drink or hand in=unconvincing 是没有说服力的|totally unacceptable · unacceptable behavior|*unacceptable* has double c: un · uk · SEP · tuh · bul|*unacceptable* 有两个 c
      inexcusable|a forgotten birthday;a dog without water;rudeness to an old man|inexcusable means too bad to forgive; understandable means easy to forgive|inexcusable 是不可原谅的；understandable 是可以理解的|inaccurate=inaccurate means not correct, but forgetting or rudeness is a fault, not a fact=inaccurate 是不准确的;unrealistic=unrealistic means not possible, but these things really happened=unrealistic 是不现实的|inexcusable behavior · simply inexcusable|*inexcusable* drops the e of *excuse*: in · ik · SKYOO · zuh · bul|*inexcusable* 去掉 *excuse* 的 e
      appalling|cold rain all week;unreadable handwriting;a dirty hotel room|appalling means shockingly bad; excellent means very good|appalling 是糟糕透顶的；excellent 是极好的|unconvincing=unconvincing means hard to believe, and rain or a room is not believed=unconvincing 是没有说服力的;deceptive=deceptive means tricking, and cold rain or handwriting does not trick=deceptive 是欺骗性的;unrealistic=unrealistic means not possible, but the handwriting really exists=unrealistic 是不现实的;inaccurate=inaccurate means not correct, and a room's state is not a fact to correct=inaccurate 是不准确的|appalling weather · in an appalling state|*appalling* has double p and double l|*appalling* 有两个 p、两个 l
    `,
  },
});

/** topics are the word topics of agreeing and objecting. */
export const topics: readonly TopicDef[] = [objecting, weak].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [objecting, weak].map((v) => v.batch);
