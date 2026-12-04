// C1 words of weighing ideas: advice, limits and harms, and the adjectives that judge an option or qualify a name
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const options = vocabularyTopic({
  id: "c1-words-weighing-ideas-1",
  title: t("Weighing Ideas, 1", "权衡观点（一）"),
  summary: t(
    "Advice, rules and costs: recommendation, provision, exception, restriction, complication, drawback, disadvantage, detriment and optimum.",
    "建议、规则与代价：建议、提供、例外、限制、复杂情况、缺点、劣势、损害和最佳状态。",
  ),
  intro: t(
    "Before deciding, we weigh the options. A **recommendation** is advice, and the **provision** of something is supplying it. An **exception** is outside a rule, and a **restriction** is a rule that limits. A **complication** makes things harder. A **drawback** or a **disadvantage** is a bad side, and **detriment** is harm. The **optimum** is the best level.",
    "做决定之前，我们会权衡各种选择。**recommendation**（建议）是劝告，**provision**（提供）是供应某物。**exception**（例外）在规则之外，**restriction**（限制）是起约束作用的规定。**complication**（复杂情况）让事情更难。**drawback**（缺点）或 **disadvantage**（劣势）是不好的一面，**detriment**（损害）是伤害。**optimum**（最佳状态）是最好的水平。",
  ),
  prerequisites: ["c1-words-order-and-sequence-2", "b2-words-decisions"],
  words: [
    word(
      "recommendation recommendations",
      "advice about what should be done; a suggestion that someone or something is good",
      "建议；推荐",
      "On the doctor's {recommendation}, he rested for a week.|restriction complication | The report ends with five {recommendations} for safer roads.|detriments exceptions | I bought this book on a friend's {recommendation}.|restriction drawback",
      "restriction complication",
    ),
    word(
      "provision",
      "the act of supplying something that is needed; a condition in an agreement or a law",
      "提供；供应；（法律）条款",
      "The {provision} of free lunches helps many families.|exception drawback | The town made {provision} for extra buses during the festival.|detriment optimum | A {provision} in the contract allows either side to end it early.|drawback detriment",
      "exception drawback",
    ),
    word(
      "exception exceptions",
      "a person or thing that is not included in a rule or is not like the others",
      "例外；除外",
      "Everyone passed, with the {exception} of one student who was ill.|provision optimum | Most birds can fly, but penguins are an {exception}.|optimum complication | The rule applies to all of us, and I am no {exception}.|recommendation drawback",
      "provision optimum",
    ),
    word(
      "restriction restrictions",
      "a rule or law that limits what you can do or how much you can have",
      "限制；约束",
      "There is a {restriction} on the number of books you can borrow.|drawback optimum | During the drought, there were {restrictions} on watering gardens.|drawbacks exceptions | The film has an age {restriction}: you must be over twelve.|complication optimum",
      "drawback optimum",
    ),
    word(
      "complication complications",
      "something that makes a situation more difficult; a new medical problem during an illness",
      "复杂情况；并发症",
      "The trip went well until a {complication} with our passports.|recommendation provision | Losing the key added a further {complication} to an already difficult day.|recommendation provision | The operation went smoothly, without any {complications}.|recommendations restrictions",
      "recommendation provision",
    ),
    word(
      "drawback drawbacks",
      "a feature of something that makes it less good or useful",
      "缺点；弊端",
      "The only {drawback} of the flat is that it is far from school.|provision recommendation | The {drawbacks} of the plan are its high cost and long delays.|recommendations exceptions | A big {drawback} of living in the country is the lack of buses.|provision exception",
      "provision recommendation",
      "disadvantage",
    ),
    word(
      "disadvantage disadvantages",
      "something that makes success less likely; a bad feature of something",
      "不利条件；劣势；缺点",
      "Being short is a {disadvantage} in basketball.|provision recommendation | Children without books at home start school at a {disadvantage}.|provision optimum | Weigh the advantages and {disadvantages} before you decide.|recommendations exceptions",
      "provision recommendation",
      "drawback detriment",
    ),
    word(
      "detriment",
      "harm or damage, often in the phrase *to the detriment of* (formal)",
      "损害；伤害",
      "He played games all night, to the {detriment} of his studies.|provision exception | Too much sugar can work to the {detriment} of your health.|optimum provision | She trained hard without {detriment} to her sleep.|recommendation exception",
      "provision exception",
    ),
    word(
      "optimum",
      "the best or most effective level, amount or condition",
      "最佳状态；最适宜的程度",
      "Seeds grow best at an {optimum} of about 20 degrees.|exception complication | The {optimum} for most houseplants is bright light without direct sun.|restriction drawback | Try to find the {optimum} between too much homework and too little.|exception detriment",
      "exception complication",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *recommendation* is advice, *provision* is supplying, an *exception* is outside the rule, a *restriction* limits, and a *complication* makes things harder.",
        "*recommendation* 是建议，*provision* 是提供，*exception* 是例外，*restriction* 是限制，*complication* 是使事情复杂的情况。",
      ),
      meaning: t(
        "A *drawback* and a *disadvantage* are bad sides; *detriment* is harm, mostly in *to the detriment of*; the *optimum* is the best level.",
        "*drawback* 和 *disadvantage* 是不好的一面；*detriment* 是损害，多用于 *to the detriment of*；*optimum* 是最佳水平。",
      ),
      spell: t(
        "*Recommendation* has one c and double m; *detriment* is DET · rih · ment; *optimum* ends in *-um*.",
        "*recommendation* 一个 c、两个 m；*detriment* 读 DET · rih · ment；*optimum* 以 *-um* 结尾。",
      ),
    },
    notes: `
      recommendation|resting for a week;five ideas for safer roads;buying a book|a recommendation is advice or praise for something; an order must be obeyed|recommendation 是建议、推荐；order 是命令|restriction=a restriction is a limit, and *on the doctor's restriction* isn't English=restriction 是限制;complication=a complication is a difficulty, not advice to rest=complication 是复杂情况;detriments=detriment is harm, and a report doesn't end with harms for safer roads=detriment 是损害;exceptions=exceptions are things outside a rule, not advice for safer roads=exception 是例外;drawback=a drawback is a bad side, and a friend's drawback doesn't make you buy a book=drawback 是缺点|on someone's recommendation · make recommendations|*recommendation* has one c and double m|*recommendation* 一个 c、两个 m
      provision|free lunches;extra buses for a festival;ending a contract early|provision is supplying what is needed or a condition in a law; a request asks for it|provision 是提供、条款；request 是请求|exception=an exception is something outside a rule, not supplying lunches=exception 是例外;drawback=a drawback is a bad side, and *the drawback of free lunches helps families* doesn't fit=drawback 是缺点;detriment=detriment is harm, and a town does not plan harm for a festival=detriment 是损害;optimum=an optimum is a best level, not a plan to supply extra buses=optimum 是最佳状态|make provision for · the provision of|*provision* comes from *provide*: pruh · VIZH · un|*provision* 来自 *provide*
      exception|one student who was ill;penguins;no one left out|an exception is not included in a rule; the rule is what usually happens|exception 是例外；rule 是规则|provision=*with the provision of one student* isn't the phrase=provision 是提供;optimum=an optimum is a best level, and penguins aren't one=optimum 是最佳状态;complication=a complication is a difficulty, not a bird that can't fly=complication 是复杂情况;recommendation=a recommendation is advice, and a person is not advice=recommendation 是建议;drawback=a drawback is a bad side, and *no drawback* says nothing about the rule=drawback 是缺点|with the exception of · no exception|*exception* has a c after the x: ik · SEP · shun|*exception* 的 x 后有 c
      restriction|books you can borrow;watering in a drought;a film for over twelves|a restriction limits what you may do; a freedom lets you do it|restriction 是限制；freedom 是自由|drawback/drawbacks=a drawback is a bad side, and *a drawback on the number of books* isn't English=drawback 是缺点;optimum=an optimum is a best level, not a rule on borrowing=optimum 是最佳状态;exceptions=exceptions are outside a rule, but here a rule stops watering=exception 是例外;complication=*an age complication* isn't English=complication 是复杂情况|restrictions on · an age restriction|*restriction* comes from *restrict*|*restriction* 来自 *restrict*
      complication|passports on a trip;losing a key;an operation going smoothly|a complication makes things harder; a solution makes them easier|complication 是复杂情况；solution 是解决办法|recommendation/recommendations=a recommendation is advice, and advice does not spoil a trip=recommendation 是建议;provision=provision is supplying, not a problem with passports=provision 是提供;restrictions=restrictions are limits, but an operation goes wrong with medical problems=restriction 是限制|a further complication · without complications|*complication* comes from *complicate*|*complication* 来自 *complicate*
      drawback|a flat far from school;cost and delays;no buses in the country|a drawback is a bad feature; a benefit is a good one|drawback 是缺点；benefit 是好处|provision=provision is supplying, and being far from school isn't supplied=provision 是提供;recommendation/recommendations=recommendations are advice, not a high cost and delays=recommendation 是建议;exceptions/exception=an exception is outside a rule, not a bad feature=exception 是例外|the main drawback · drawbacks of|*drawback* is *draw* plus *back*|*drawback* 是 *draw* 加 *back*
      disadvantage|being short in basketball;children without books;weighing a decision|a disadvantage makes success less likely; an advantage makes it more likely|disadvantage 是劣势；advantage 是优势|provision=provision is supplying, not something that hurts your chances=provision 是提供;recommendation=a recommendation is advice, and height isn't advice=recommendation 是建议;optimum=*at an optimum* would be the best place, not a worse start=optimum 是最佳状态;recommendations=recommendations are pieces of advice, and the opposite of advantages is needed=recommendation 是建议;exceptions=exceptions are outside a rule, not the bad sides set against good ones=exception 是例外|at a disadvantage · advantages and disadvantages|*disadvantage* is *dis-* plus *advantage*|*disadvantage* 是 *dis-* 加 *advantage*
      detriment|games all night;too much sugar;training and sleep|detriment is harm; benefit is good done to something|detriment 是损害；benefit 是益处|provision=*to the provision of his studies* isn't the phrase=provision 是提供;exception=*to the exception of* isn't English=exception 是例外;optimum=*to the optimum of your health* would be good, not harm=optimum 是最佳状态;recommendation=*without recommendation to her sleep* isn't English=recommendation 是建议|to the detriment of · without detriment to|*detriment* gives *detrimental*|*detriment* 派生 *detrimental*
      optimum|seeds at 20 degrees;light for houseplants;homework amounts|the optimum is the best level; the minimum is the lowest|optimum 是最佳状态；minimum 是最低限度|exception=an exception is outside a rule, not a best temperature=exception 是例外;complication=a complication is a difficulty, not where seeds grow best=complication 是复杂情况;restriction=a restriction is a limit, not the best light=restriction 是限制;drawback=a drawback is a bad side, not the best light=drawback 是缺点;detriment=detriment is harm, not a good balance=detriment 是损害|the optimum level · find the optimum|*optimum* is OP · tih · mum, from Latin *best*|*optimum* 源自拉丁语“最好”
    `,
  },
});

const judging = vocabularyTopic({
  id: "c1-words-weighing-ideas-2",
  title: t("Weighing Ideas, 2", "权衡观点（二）"),
  summary: t(
    "Judging and qualifying: detrimental, imperative, optimal, comparative, differential, indirect, informal, nominal, conditional, de facto and so-called.",
    "评判与限定：有害的、必要的、最佳的、比较的、有差别的、间接的、非正式的、名义上的、有条件的、事实上的和所谓的。",
  ),
  intro: t(
    "Adjectives help weigh an option. A **detrimental** habit causes harm, an **imperative** step must be taken, and the **optimal** choice is the best. A **comparative** study compares, and **differential** fees treat people differently. An **indirect** route is not straight, and **informal** clothes are relaxed. A **nominal** fee is tiny, and a **conditional** offer depends on something. A **de facto** leader leads in fact but not by title, and a **so-called** expert may not be one at all.",
    "形容词帮助我们权衡选择。**detrimental**（有害的）习惯会造成伤害，**imperative**（必要的）步骤必须采取，**optimal**（最佳的）选择是最好的。**comparative**（比较的）研究进行比较，**differential**（有差别的）收费区别对待。**indirect**（间接的）路线不是直的，**informal**（非正式的）衣服很随意。**nominal**（象征性的）费用很少，**conditional**（有条件的）提议取决于别的事。**de facto**（事实上的）领导者实际在领导但没有名分，**so-called**（所谓的）专家可能根本不是专家。",
  ),
  prerequisites: ["c1-words-weighing-ideas-1"],
  words: [
    word(
      "detrimental",
      "causing harm or damage",
      "有害的；不利的",
      "Too little sleep is {detrimental} to your memory.|informal nominal | Plastic waste has a {detrimental} effect on sea life.|nominal comparative | Very loud music can be {detrimental} to your hearing.|so-called informal",
      "informal nominal",
    ),
    word(
      "imperative",
      "extremely important and needing to be done or dealt with at once",
      "必要的；紧急的；势在必行的",
      "It is {imperative} that you wear a helmet when cycling.|nominal indirect | Clean water is {imperative} for good health.|nominal informal | Quick action was {imperative} to stop the fire spreading.|informal so-called",
      "nominal informal",
    ),
    word(
      "optimal",
      "best or most effective",
      "最佳的；最理想的",
      "The {optimal} time to plant tomatoes is late spring.|nominal indirect | We found the {optimal} route, which avoided all the traffic.|informal nominal | Eight hours of sleep is {optimal} for most teenagers.|nominal comparative",
      "nominal indirect",
    ),
    word(
      "comparative",
      "measured or judged by comparing with something else; comparing two or more things",
      "比较的；相对的",
      "After the noisy city, the village was a place of {comparative} calm.|conditional detrimental | Bigger is the {comparative} form of big.|nominal conditional | She wrote a {comparative} study of schools in two countries.|detrimental imperative",
      "conditional detrimental",
    ),
    word(
      "differential",
      "showing, depending on or treating things according to a difference",
      "有差别的；差异的",
      "The club has {differential} fees for adults and children.|imperative so-called | The medicine has a {differential} effect: it helps adults more than children.|nominal informal | {Differential} treatment of boys and girls is unfair.|imperative nominal",
      "imperative nominal",
    ),
    word(
      "indirect",
      "not straight, not directly caused or connected, or not said in the most obvious way",
      "间接的；迂回的",
      "We took an {indirect} route to avoid the roadworks.|imperative informal | Losing sleep was an {indirect} result of the noise next door.|informal imperative | She gave an {indirect} answer that didn't really say yes or no.|imperative optimal",
      "imperative informal",
    ),
    word(
      "informal",
      "relaxed and friendly, not official or serious",
      "非正式的；随意的",
      "You can wear {informal} clothes on Friday.|imperative conditional | We had an {informal} chat about the project over lunch.|imperative optimal | Saying hi is more {informal} than saying good morning.|detrimental comparative",
      "imperative conditional",
    ),
    word(
      "nominal",
      "in name only, not in reality; very small in amount compared with the real value",
      "名义上的；象征性的",
      "The museum charges only a {nominal} fee of one dollar.|imperative detrimental | He is the {nominal} leader, but his sister makes all the decisions.|optimal imperative | We paid a {nominal} sum for the old piano.|detrimental imperative",
      "imperative detrimental",
      "so-called",
    ),
    word(
      "conditional",
      "depending on something else happening or being done",
      "有条件的；视……而定的",
      "Your place on the trip is {conditional} on your parents' permission.|nominal informal | The offer is {conditional}: you must pass your exams first.|comparative informal | If it rains, we'll stay home is a {conditional} sentence.|nominal detrimental",
      "nominal informal",
    ),
    word(
      "de~facto",
      "existing in fact, although not officially or legally",
      "事实上的；实际上的",
      "English is the {de facto} language of air traffic control.|detrimental imperative | With the captain ill, she became the {de facto} leader of the team.|detrimental comparative | The empty lot became a {de facto} playground for local children.|detrimental imperative",
      "detrimental imperative",
    ),
    word(
      "so-called",
      "named in a particular way, often wrongly; commonly called",
      "所谓的；号称的",
      "The {so-called} expert couldn't answer a simple question.|imperative optimal | These are the {so-called} greenhouse gases that warm the planet.|imperative conditional | My {so-called} friend told everyone my secret.|optimal comparative",
      "imperative optimal",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Detrimental* means harmful, *imperative* means it must be done, and *optimal* means best. *Comparative* compares, and *differential* treats things differently.",
        "*detrimental* 是有害的，*imperative* 是必须做的，*optimal* 是最佳的。*comparative* 是比较的，*differential* 是区别对待的。",
      ),
      meaning: t(
        "*Nominal* means in name only or very small; *de facto* means in fact though not officially; *so-called* means called so, often wrongly. *Conditional* depends on something; *indirect* is not straight; *informal* is relaxed.",
        "*nominal* 是名义上的或象征性的；*de facto* 是事实上的；*so-called* 是所谓的。*conditional* 是有条件的；*indirect* 是间接的；*informal* 是非正式的。",
      ),
      spell: t(
        "*De facto* is two words; *so-called* has a hyphen; *differential* ends in *-tial*, and *imperative* ends in *-ative*.",
        "*de facto* 是两个词；*so-called* 有连字符；*differential* 以 *-tial* 结尾，*imperative* 以 *-ative* 结尾。",
      ),
    },
    notes: `
      detrimental|sleep and memory;plastic and sea life;loud music and hearing|detrimental means causing harm; beneficial means doing good|detrimental 是有害的；beneficial 是有益的|informal=informal means relaxed, and *informal to your memory* isn't English=informal 是非正式的;nominal=nominal means in name only or tiny, not harmful=nominal 是名义上的;comparative=*a comparative effect on sea life* isn't the meaning=comparative 是比较的;so-called=so-called comes before a noun, and *can be so-called to your hearing* isn't English=so-called 是所谓的|detrimental to · a detrimental effect|*detrimental* comes from *detriment*|*detrimental* 来自 *detriment*
      imperative|a helmet when cycling;clean water;stopping a fire|imperative means it must be done; optional means you may choose|imperative 是必须的；optional 是可选的|nominal=nominal means in name only, and *it is nominal that you wear a helmet* isn't English=nominal 是名义上的;indirect=*it is indirect that you wear a helmet* isn't English=indirect 是间接的;informal=informal means relaxed, not needed for health=informal 是非正式的;so-called=so-called comes before a noun, and *action was so-called* isn't English=so-called 是所谓的|it is imperative that · an imperative need|*imperative* is im · PAIR · uh · tiv|*imperative* 读 im · PAIR · uh · tiv
      optimal|planting tomatoes;a route without traffic;sleep for teenagers|optimal means best; adequate means just good enough|optimal 是最佳的；adequate 是足够的|nominal=nominal means in name only, not the best time=nominal 是名义上的;indirect=an indirect time isn't English=indirect 是间接的;informal=informal means relaxed, not the best route=informal 是非正式的;comparative=*comparative for most teenagers* isn't English=comparative 是比较的|the optimal time · optimal conditions|*optimal* is like *optimum*, ending in *-al*|*optimal* 与 *optimum* 同源，以 *-al* 结尾
      comparative|a village after the city;bigger and big;schools in two countries|comparative means compared with something else; absolute means not compared|comparative 是比较的；absolute 是绝对的|conditional=conditional means depending on something, not calm compared with the city=conditional 是有条件的;detrimental=detrimental means harmful, and calm is not harmful, nor is a study of schools=detrimental 是有害的;nominal=*the nominal form of big* isn't the grammar word=nominal 是名义上的;imperative=*an imperative study* isn't one that compares=imperative 是必要的|comparative calm · a comparative study|*comparative* is kum · PAIR · uh · tiv|*comparative* 读 kum · PAIR · uh · tiv
      differential|fees for adults and children;a medicine helping some more;boys and girls|differential means treating things differently; uniform means the same for all|differential 是有差别的；uniform 是统一的|imperative=imperative means it must be done, not different for different people=imperative 是必要的;so-called=*so-called fees* would mean wrongly named, not different by age=so-called 是所谓的;nominal=nominal means tiny or in name, not an effect that differs=nominal 是名义上的;informal=informal means relaxed, not different by age=informal 是非正式的|differential fees · differential treatment|*differential* ends in *-tial*: dif · uh · REN · shul|*differential* 以 *-tial* 结尾
      indirect|avoiding roadworks;sleep lost to noise;neither yes nor no|indirect means not straight or not directly caused; direct means straight|indirect 是间接的；direct 是直接的|imperative=imperative means it must be done, not a roundabout route=imperative 是必要的;informal=informal means relaxed, not a roundabout result=informal 是非正式的;optimal=optimal means best, but an answer that avoids yes or no is not the best=optimal 是最佳的|an indirect route · an indirect result|*indirect* is *in-* plus *direct*|*indirect* 是 *in-* 加 *direct*
      informal|clothes on Friday;a chat over lunch;hi and good morning|informal means relaxed and not official; formal means official and serious|informal 是非正式的；formal 是正式的|imperative=imperative means it must be done, and clothes are not urgent=imperative 是必要的;conditional=conditional means depending on something, not relaxed clothes=conditional 是有条件的;optimal=*an optimal chat* isn't how we say a relaxed one=optimal 是最佳的;detrimental=detrimental means harmful, and *hi* is not harmful=detrimental 是有害的;comparative=*more comparative than* isn't English=comparative 是比较的|informal clothes · an informal chat|*informal* is *in-* plus *formal*|*informal* 是 *in-* 加 *formal*
      nominal|a one-dollar fee;a leader whose sister decides;an old piano|nominal means in name only or very small; actual means real|nominal 是名义上的、象征性的；actual 是实际的|imperative=imperative means it must be done, and *an imperative fee of one dollar* isn't English=imperative 是必要的;detrimental=detrimental means harmful, and a one-dollar fee is not harmful=detrimental 是有害的;optimal=optimal means best, but he is leader only in name=optimal 是最佳的|a nominal fee · the nominal head|*nominal* comes from Latin *name*: NOM · ih · nul|*nominal* 源自拉丁语“名字”
      conditional|parents' permission;passing exams first;a sentence with if|conditional means depending on something; unconditional means with no conditions|conditional 是有条件的；unconditional 是无条件的|nominal=nominal means in name only, and *nominal on permission* isn't English=nominal 是名义上的;informal=informal means relaxed, not depending on something=informal 是非正式的;comparative=comparative means comparing, but this offer depends on exams=comparative 是比较的;detrimental=detrimental means harmful, not a kind of sentence with if=detrimental 是有害的|conditional on · a conditional sentence|*conditional* comes from *condition*|*conditional* 来自 *condition*
      de facto|air traffic control;a captain who is ill;an empty lot|de facto means in fact though not official; official means formally decided|de facto 是事实上的；official 是官方的|detrimental=detrimental means harmful, and a language that pilots use is not harmful=detrimental 是有害的;imperative=*the imperative language* isn't how we say the one used in fact=imperative 是必要的;comparative=*the comparative leader* isn't English=comparative 是比较的|de facto leader · de facto standard|*de facto* is two words from Latin: day · FAK · toh|*de facto* 是两个拉丁词
      so-called|an expert who knew little;greenhouse gases;a friend who told a secret|so-called means named so, often wrongly; true means really so|so-called 是所谓的；true 是真正的|imperative=imperative means urgent, not wrongly named=imperative 是必要的;optimal=optimal means best, but this expert couldn't answer=optimal 是最佳的;conditional=*the conditional greenhouse gases* isn't English=conditional 是有条件的;comparative=*my comparative friend* isn't English=comparative 是比较的|the so-called · my so-called friend|*so-called* has a hyphen before a noun|*so-called* 在名词前有连字符
    `,
  },
});

/** topics are the word topics of weighing ideas. */
export const topics: readonly TopicDef[] = [options, judging].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [options, judging].map((v) => v.batch);
