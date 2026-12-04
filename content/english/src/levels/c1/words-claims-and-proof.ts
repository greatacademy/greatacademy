// C1 words of claims and proof: what an argument asserts, how it is backed, and how likely or sound it is
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const claims = vocabularyTopic({
  id: "c1-words-claims-and-proof-1",
  title: t("Claims and Proof, 1", "主张与证明（一）"),
  summary: t(
    "Propositions, allegations and generalizations; validity and assurance; to affirm, assure, deem and signify.",
    "命题、指控和概括；有效性和保证；断言、保证、认为和表示。",
  ),
  intro: t(
    "An argument starts from a **proposition**, a statement that can be true or false. A **generalization** says something about a whole group, and an **allegation** is a claim of wrongdoing that has not been proved. To test an argument we ask about its **validity**: does the conclusion follow? A writer may **affirm** a point, **assure** a reader, **deem** an idea useful, or say that a result **signifies** a change. These are the words of careful academic argument.",
    "论证从一个 **proposition**（命题）开始，即可真可假的陈述。**generalization**（概括）是对整个群体的断言，**allegation**（指控）是尚未证实的不当行为的说法。检验论证时要问它的 **validity**（有效性）：结论是否成立？作者可以 **affirm**（断言）一个观点，**assure**（向……保证）读者，**deem**（认为）某个想法有用，或者说某个结果 **signifies**（表示）一种变化。这些是严谨的学术论证所用的词。",
  ),
  prerequisites: ["b2-words-proof-clues-and-reality"],
  words: [
    word(
      "proposition propositions",
      "a statement or idea that can be argued to be true or false; a plan offered for others to accept",
      "命题；主张；提议",
      "The essay tests the {proposition} that homework improves learning.|allegation validity | Building a new bridge is an expensive {proposition}.|allegation assurance | Each {proposition} in a logical proof must follow from the one before.|allegation assurance",
      "allegation generalization",
    ),
    word(
      "validity",
      "how far an argument, a result or a document is sound, logical or officially accepted",
      "有效性；正确性",
      "Scientists questioned the {validity} of a study with only ten people.|proposition allegation | Your ticket's {validity} ends at midnight.|assurance generalization | The {validity} of an argument depends on whether its conclusion follows.|assurance allegation",
      "assurance allegation",
    ),
    word(
      "generalization generalizations generalisation",
      "a statement about a whole group that is based on only some of its members",
      "概括；笼统的说法",
      "Saying that all teenagers are lazy is an unfair {generalization}.|assurance validity | Avoid sweeping {generalizations} in your essay.|assurances allegations | The scientist made a careful {generalization} from hundreds of samples.|assurance validity",
      "assurance validity",
    ),
    word(
      "allegation allegations",
      "a claim that someone has done something wrong, made before it is proved",
      "指控；（未经证实的）说法",
      "The company denied the {allegation} that it had polluted the river.|proposition validity | The newspaper had to apologize for printing false {allegations}.|propositions generalizations | An {allegation} is not proof, so the court heard both sides.|assurance validity",
      "proposition validity",
    ),
    word(
      "assurance assurances",
      "a promise or firm statement that something will happen or is true; confidence",
      "保证；把握；自信",
      "The head teacher gave parents an {assurance} that the trip was safe.|allegation validity | Despite their {assurances}, the bus arrived an hour late.|allegations propositions | She answered every question with calm {assurance}.|validity allegation",
      "allegation validity",
    ),
    word(
      "affirm affirms affirmed affirming",
      "to state firmly and publicly that something is true; to show support for an idea",
      "断言；肯定；确认",
      "The report {affirms} that the water is safe to drink.|deems signifies | The court {affirmed} the earlier decision.|deemed signified | In her speech, she {affirmed} her belief in equal rights.|deemed signified",
      "deem signify",
    ),
    word(
      "assure assures assured assuring",
      "to tell someone firmly that something is true so that they stop worrying",
      "向……保证；使确信",
      "The pilot {assured} the passengers that the storm would soon pass.|affirmed deemed | I can {assure} you that your money is safe.|deem signify | The doctor {assured} her that the test was nothing to fear.|deemed signified",
      "affirm deem",
    ),
    word(
      "deem deems deemed deeming",
      "to consider or judge something in a particular way, often officially",
      "认为；视为",
      "The bridge was {deemed} too dangerous to use.|affirmed assured | The committee will act if it {deems} it necessary.|affirms assures | Books {deemed} unsuitable for young children were moved to another shelf.|affirmed assured",
      "affirm assure",
    ),
    word(
      "signify signifies signified signifying",
      "to be a sign of something or to mean something; to make something known",
      "表示；意味着；表明",
      "Dark clouds often {signify} that rain is coming.|assure deem | In many cultures, the color white {signifies} purity.|assures deems | She nodded to {signify} that she agreed.|assure deem",
      "assure deem",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *proposition* is a statement or plan to be judged, and *validity* is how sound it is. A *generalization* covers a whole group, an *allegation* is an unproved claim of wrongdoing, and an *assurance* is a promise.",
        "*proposition* 是待判断的命题或提议，*validity* 是有效性。*generalization* 是对整个群体的概括，*allegation* 是未经证实的指控，*assurance* 是保证。",
      ),
      meaning: t(
        "To *affirm* is to state firmly, to *assure* is to tell someone not to worry, to *deem* is to judge, and to *signify* is to mean or be a sign of.",
        "*affirm* 是断言，*assure* 是向人保证，*deem* 是认为，*signify* 是表示。",
      ),
      spell: t(
        "*Assure* and *assurance* have double s; *generalization* is also spelled *generalisation*; *deem* has double e.",
        "*assure* 和 *assurance* 有两个 s；*generalization* 也拼作 *generalisation*；*deem* 有两个 e。",
      ),
    },
    notes: `
      proposition|homework and learning;an expensive bridge;a logical proof|a proposition is a statement to be argued or a plan offered; a conclusion is what an argument ends with|proposition 是命题、提议；conclusion 是结论|allegation=an allegation is a claim of wrongdoing, and homework improving learning isn't a wrong=allegation 是指控;validity=validity is how sound something is, not the statement itself being tested=validity 是有效性;assurance=an assurance is a promise, and a bridge is not a promise=assurance 是保证;generalization=a generalization is about a whole group, not a plan to build=generalization 是概括|test a proposition · an attractive proposition|*proposition* comes from *propose*: prop · uh · ZI · shun|*proposition* 来自 *propose*
      validity|a study of ten people;a ticket ending at midnight;a conclusion that follows|validity is how sound or accepted something is; truth is whether it matches the facts|validity 是有效性；truth 是真实|proposition=a proposition is a statement, not how sound a study is=proposition 是命题;allegation=an allegation is a claim of wrongdoing, and a ticket doesn't make claims=allegation 是指控;assurance=an assurance is a promise, and a ticket's time limit isn't a promise=assurance 是保证;generalization=a generalization is a broad statement, not how long a ticket lasts=generalization 是概括|the validity of · question its validity|*validity* comes from *valid*: vuh · LID · ih · tee|*validity* 来自 *valid*
      generalization|teenagers called lazy;sweeping statements;hundreds of samples|a generalization says something of a whole group; an example is one case|generalization 是概括；example 是例子|assurance/assurances=an assurance is a promise, and calling all teenagers lazy promises nothing=assurance 是保证;validity=validity is soundness, not a statement about a group=validity 是有效性;allegations=allegations are claims of wrongdoing, and an essay is warned against broad statements=allegation 是指控|a sweeping generalization · make a generalization|American *-ization*, British also *-isation*|美式 *-ization*，英式也作 *-isation*
      allegation|a polluted river;false stories printed;a court hearing both sides|an allegation is a claim of wrongdoing not yet proved; a fact is something shown to be true|allegation 是未经证实的指控；fact 是事实|proposition/propositions=a proposition is a statement to argue, not a charge of polluting=proposition 是命题;validity=validity is soundness, and a company can't deny a soundness=validity 是有效性;generalizations=generalizations are broad statements, not false charges against someone=generalization 是概括;assurance=an assurance is a promise, not a claim that someone did wrong=assurance 是保证|deny an allegation · allegations of|*allegation* has double l, from *allege*|*allegation* 有两个 l，来自 *allege*
      assurance|a safe school trip;a late bus;calm answers|an assurance is a promise or confidence; a doubt is a feeling of not being sure|assurance 是保证、把握；doubt 是怀疑|allegation/allegations=an allegation is a charge of wrongdoing, not a promise of safety=allegation 是指控;validity=validity is soundness, not a promise or calm confidence=validity 是有效性;propositions=propositions are statements or plans, not promises a bus would come=proposition 是提议|give an assurance · with assurance|*assurance* has double s, from *assure*|*assurance* 有两个 s，来自 *assure*
      affirm|safe drinking water;a court's earlier decision;equal rights|to affirm is to state firmly or confirm; to deny is to say something is not true|affirm 是断言、确认；deny 是否认|deems/deemed=to deem is to judge something to be so, and a report or court doesn't just judge a decision but confirms it=deem 是认为;signifies/signified=to signify is to be a sign of, and a report states rather than being a sign=signify 是表示|affirm a decision · affirm a belief|*affirm* is uh · FURM, with double f|*affirm* 有两个 f
      assure|passengers in a storm;money in the bank;a test to fear|to assure is to tell someone firmly so they stop worrying; to warn is to tell them of danger|assure 是向人保证；warn 是警告|affirmed=to affirm is to state firmly, but it doesn't take the person told as its object=affirm 是断言;deemed/deem=to deem is to judge, and you can't deem a person that something is true=deem 是认为;signify/signified=to signify is to mean, and it can't take *you* plus a fact=signify 是表示|assure someone that · rest assured|*assure* a person, *ensure* that it happens, *insure* with money|*assure* 人，*ensure* 确保，*insure* 投保
      deem|a dangerous bridge;a committee acting;books moved to another shelf|to deem is to judge or consider something to be so; to prove is to show it is so|deem 是认为、视为；prove 是证明|affirmed/affirms=to affirm is to state firmly, but *affirmed too dangerous* has no statement=affirm 是断言;assured/assures=to assure is to tell someone not to worry, and nobody is told here=assure 是保证|deem it necessary · be deemed unsafe|*deem* rhymes with *seem*|*deem* 和 *seem* 押韵
      signify|dark clouds;the color white;a nod|to signify is to mean or be a sign of; to cause is to make something happen|signify 是表示、意味着；cause 是导致|assure/assures=to assure is to tell a person not to worry, and clouds tell no one=assure 是保证;deem/deems=to deem is to judge, and a color cannot judge=deem 是认为|signify agreement · what does it signify|*signify* comes from *sign*: SIG · nih · fy|*signify* 来自 *sign*
    `,
  },
});

const sound = vocabularyTopic({
  id: "c1-words-claims-and-proof-2",
  title: t("Claims and Proof, 2", "主张与证明（二）"),
  summary: t(
    "How likely, sound or settled a claim is: conceivable, probable, improbable, proven; legitimate, null, absolute, trivial, problematic, contested.",
    "主张有多可能、多可靠、多确定：可想象的、可能的、不大可能的、已证实的；合理的、无效的、绝对的、琐碎的、有问题的、有争议的。",
  ),
  intro: t(
    "Careful writers say how sure they are. An idea may be **conceivable**, possible to imagine; **probable**, likely; **improbable**, unlikely; or **proven**, shown to be true. A claim may be **legitimate**, fair and acceptable, or **problematic**, causing difficulties. A point may be **trivial**, too small to matter, or **absolute**, total and without exceptions. A **contested** idea is one people argue about, and a **null** result is one that shows nothing.",
    "严谨的作者会说明自己有多确定。一个想法可能是 **conceivable**（可以想象的）、**probable**（很可能的）、**improbable**（不大可能的）或 **proven**（已证实的）。一个主张可能是 **legitimate**（合理正当的），也可能是 **problematic**（有问题的）。一个观点可能 **trivial**（琐碎不足道），也可能 **absolute**（绝对的）。**contested** 的观点是有争议的，**null** 的结果什么也没有说明。",
  ),
  prerequisites: ["c1-words-claims-and-proof-1", "b2-words-certainty"],
  words: [
    word(
      "conceivable",
      "possible to imagine or believe",
      "可以想象的；可能的",
      "It is {conceivable} that life exists on other planets.|trivial null | They tried every {conceivable} way to open the jar.|trivial contested | Is it {conceivable} that the letter was lost in the post?|trivial absolute",
      "trivial absolute",
    ),
    word(
      "probable",
      "likely to happen or to be true",
      "很可能的；大概的",
      "The {probable} cause of the fire was a faulty wire.|trivial absolute | Rain is {probable} later this afternoon.|trivial null | It seems {probable} that the team will win again.|trivial contested",
      "improbable trivial",
    ),
    word(
      "improbable",
      "not likely to happen or to be true",
      "不大可能的；未必真实的",
      "It seems {improbable} that the old bridge will be fixed this year.|legitimate absolute | The film has an {improbable} plot about a talking cat.|absolute legitimate | Winning the lottery is highly {improbable}.|legitimate absolute",
      "probable legitimate",
    ),
    word(
      "proven",
      "shown by evidence to be true or to work",
      "已证实的；经过验证的",
      "Exercise has {proven} benefits for the heart.|contested trivial | She has a {proven} record of success as a coach.|contested null | The method is not yet {proven}, so we must test it.|contested trivial",
      "contested trivial",
    ),
    word(
      "legitimate",
      "allowed by law or rules; fair and reasonable",
      "合法的；正当的；合理的",
      "You have a {legitimate} reason to be absent: you were ill.|trivial null | Is this a {legitimate} business or a trick?|trivial contested | Asking about the cost is a {legitimate} question.|trivial null",
      "trivial problematic",
    ),
    word(
      "null",
      "having no legal force; showing no effect or difference",
      "无效的；零效果的",
      "The contract was declared {null} and void.|absolute proven | The experiment gave a {null} result: the drug made no difference.|proven absolute | Without a signature, the agreement is {null}.|absolute proven",
      "absolute proven",
    ),
    word(
      "absolute",
      "complete and total; not limited and with no exceptions",
      "绝对的；完全的",
      "I have {absolute} trust in my best friend.|null contested | There is no {absolute} rule in grammar without exceptions.|null contested | The king had {absolute} power over the country.|null trivial",
      "null trivial",
    ),
    word(
      "trivial",
      "small and unimportant; not worth much thought",
      "琐碎的；无关紧要的",
      "Don't waste time arguing about {trivial} details.|absolute legitimate | To a child, a lost toy is not a {trivial} matter.|legitimate proven | The error was {trivial} and easy to fix.|legitimate absolute",
      "legitimate absolute",
    ),
    word(
      "problematic",
      "full of problems or difficult to deal with",
      "有问题的；难以处理的",
      "Using one small survey to judge a whole country is {problematic}.|legitimate proven | The new timetable proved {problematic} for families with two children.|legitimate trivial | Some words in old books are {problematic} today.|legitimate proven",
      "legitimate proven",
    ),
    word(
      "contested",
      "argued about because people do not agree",
      "有争议的；争夺的",
      "The meaning of the poem is still {contested} by critics.|proven null | The election result was {contested} in court.|proven trivial | The border is a {contested} area claimed by both countries.|proven absolute",
      "proven absolute",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Conceivable* means possible to imagine, *probable* means likely and *improbable* unlikely. *Proven* means shown to be true, and *contested* means argued about.",
        "*conceivable* 是可以想象的，*probable* 是很可能的，*improbable* 是不大可能的。*proven* 是已证实的，*contested* 是有争议的。",
      ),
      meaning: t(
        "*Legitimate* means fair or lawful, *null* means of no force or effect, *absolute* means total, *trivial* means unimportant, and *problematic* means causing problems.",
        "*legitimate* 是正当的，*null* 是无效的，*absolute* 是绝对的，*trivial* 是琐碎的，*problematic* 是有问题的。",
      ),
      spell: t(
        "*Conceivable* keeps the e of *conceive*; *legitimate* is le · JIT · ih · mut; *null* has double l.",
        "*conceivable* 保留 *conceive* 的 e；*legitimate* 读 le · JIT · ih · mut；*null* 有两个 l。",
      ),
    },
    notes: `
      conceivable|life on other planets;every way to open a jar;a lost letter|conceivable means possible to imagine; certain means sure to be so|conceivable 是可以想象的；certain 是确定的|trivial=trivial means unimportant, and life on other planets is not small=trivial 是琐碎的;null=null means of no force, and it says nothing about what could be so=null 是无效的;contested=*every contested way* means ways people argue about, not every possible way=contested 是有争议的;absolute=*is it absolute that the letter was lost* isn't English=absolute 是绝对的|every conceivable · it is conceivable that|*conceivable* keeps the e of *conceive*|*conceivable* 保留 *conceive* 的 e
      probable|a fire's cause;rain this afternoon;a team winning again|probable means likely; possible means it could happen|probable 是很可能的；possible 是可能的|trivial=*the trivial cause of the fire* says it didn't matter, not that it was likely=trivial 是琐碎的;absolute=*the absolute cause* isn't how we say likely=absolute 是绝对的;null=*rain is null* isn't English=null 是无效的;contested=*it seems contested that the team will win* isn't English=contested 是有争议的|the probable cause · highly probable|*probable* gives *probably* and *probability*|*probable* 派生 *probably*、*probability*
      improbable|an old bridge fixed;a talking cat;winning the lottery|improbable means unlikely; impossible means it cannot happen at all|improbable 是不大可能的；impossible 是不可能的|legitimate=legitimate means fair or lawful, not unlikely=legitimate 是正当的;absolute=*an absolute plot* isn't English, and *highly absolute* neither=absolute 是绝对的|highly improbable · an improbable story|*improbable* is *probable* with *im-*|*improbable* 是 *probable* 加 *im-*
      proven|exercise and the heart;a coach's record;a method still to test|proven means shown to be true; claimed means only said to be true|proven 是已证实的；claimed 是声称的|contested=contested means argued about, and the heart's benefits are not in dispute=contested 是有争议的;trivial=*trivial benefits* would be small, not shown to be true=trivial 是琐碎的;null=*a null record of success* isn't English=null 是无效的|a proven record · not yet proven|*proven* is also a past participle of *prove*: *has proven*|*proven* 也是 *prove* 的过去分词
      legitimate|being absent when ill;a business or a trick;a question about cost|legitimate means fair, lawful or reasonable; illegal means against the law|legitimate 是正当的、合法的；illegal 是非法的|trivial=*a trivial reason* means an unimportant one, but being ill is a real reason=trivial 是琐碎的;null=*a null reason* isn't English=null 是无效的;contested=a contested business is one people fight over, not one that is honest=contested 是有争议的|a legitimate reason · a legitimate concern|*legitimate* is le · JIT · ih · mut|*legitimate* 读 le · JIT · ih · mut
      null|a contract and void;a drug that made no difference;an unsigned agreement|null means of no legal force or no effect; valid means legally accepted|null 是无效的；valid 是有效的|absolute=*absolute and void* isn't the phrase, and absolute means total=absolute 是绝对的;proven=*a proven result* would be shown true, not showing no effect=proven 是已证实的|null and void · a null result|*null* has double l|*null* 有两个 l
      absolute|trust in a friend;a grammar rule;a king's power|absolute means total and without limits; partial means only in part|absolute 是绝对的；partial 是部分的|null=*null trust* isn't English, and null means of no force=null 是无效的;contested=a contested rule is argued about, not one without exceptions=contested 是有争议的;trivial=*trivial power* would be small, not total=trivial 是琐碎的|absolute power · absolute trust|*absolute* is AB · suh · loot|*absolute* 读 AB · suh · loot
      trivial|arguing about details;a lost toy;an easy error|trivial means small and unimportant; serious means important and worrying|trivial 是琐碎的；serious 是严重的|absolute=*absolute details* isn't English=absolute 是绝对的;legitimate=*a legitimate error* isn't how we say an error is small=legitimate 是正当的;proven=*a proven matter* isn't the opposite of an important one=proven 是已证实的|a trivial matter · trivial details|*trivial* gives *trivia*, small facts|*trivial* 与 *trivia*（琐事）同源
      problematic|one small survey;a new timetable;words in old books|problematic means causing problems; straightforward means simple|problematic 是有问题的；straightforward 是简单的|legitimate=legitimate means fair, but judging a country from one survey is not fair=legitimate 是正当的;proven=*proven* means shown to be true, not causing difficulty=proven 是已证实的;trivial=*proved trivial* would mean unimportant, not difficult for families=trivial 是琐碎的|highly problematic · prove problematic|*problematic* stresses the fourth part: prob · luh · MAT · ik|*problematic* 读 prob · luh · MAT · ik
      contested|the meaning of a poem;an election taken to court;a border claimed by two countries|contested means argued about or fought over; accepted means agreed by all|contested 是有争议的；accepted 是公认的|proven=proven means shown to be true, the opposite of still argued about=proven 是已证实的;null=*the result was null in court* is not how we say it was challenged=null 是无效的;trivial=*the result was trivial in court* isn't the meaning=trivial 是琐碎的;absolute=*an absolute area* isn't English=absolute 是绝对的|a contested election · hotly contested|*contested* is con · TEST · id, from *contest*|*contested* 来自 *contest*
    `,
  },
});

/** topics are the word topics of claims and proof. */
export const topics: readonly TopicDef[] = [claims, sound].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [claims, sound].map((v) => v.batch);
