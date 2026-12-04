// C1 words of change and stability: how things appear, change, split and join, and how they stay steady or bend
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const change = vocabularyTopic({
  id: "c1-words-change-and-stability-1",
  title: t("Change and Stability, 1", "变化与稳定（一）"),
  summary: t(
    "Kinds of change: emergence and formation; modification, conversion, substitution and replacement; displacement, divergence, convergence and fragmentation.",
    "变化的种类：出现和形成；修改、转换、替代和替换；移位、分开、汇合和分裂。",
  ),
  intro: t(
    "Change has many names. **Emergence** is something new appearing, and **formation** is something being made. A **modification** is a small change, and a **conversion** turns one thing into another. **Substitution** and **replacement** put one thing in place of another. **Displacement** moves things or people from their place. **Divergence** is moving apart, **convergence** is coming together, and **fragmentation** is breaking into pieces.",
    "变化有很多名称。**emergence** 是新事物的出现，**formation** 是形成。**modification** 是小的修改，**conversion** 是把一种东西变成另一种。**substitution** 和 **replacement** 是用一样东西代替另一样。**displacement** 是使物或人离开原位。**divergence** 是分开，**convergence** 是汇合，**fragmentation** 是破碎成片。",
  ),
  prerequisites: ["c1-words-systems-and-parts-2"],
  words: [
    word(
      "emergence",
      "the process of appearing or coming out; the start of something new",
      "出现；兴起",
      "The {emergence} of the internet changed how we learn.|fragmentation displacement | We watched the {emergence} of a butterfly from its case.|convergence substitution | The {emergence} of new leaves is a sign of spring.|displacement divergence",
      "formation convergence",
    ),
    word(
      "formation formations",
      "the making or shaping of something; the way people or things are arranged",
      "形成；构成；队形",
      "Ice {formation} begins when water reaches 0 °C.|divergence substitution | The birds flew in a V {formation}.|conversion fragmentation | Rock {formations} in the desert have strange shapes.|substitutions displacements",
      "emergence conversion",
    ),
    word(
      "modification modifications",
      "a small change made to something to improve it or make it fit",
      "修改；改变",
      "We made a small {modification} to the plan.|convergence emergence | The car needs some {modifications} before the race.|emergences divergences | With a few {modifications}, the recipe works without eggs.|fragmentations convergences",
      "conversion substitution",
    ),
    word(
      "substitution substitutions",
      "putting one thing or person in place of another",
      "替代；替换",
      "The coach made a {substitution}: Ana came on for Leo.|fragmentation divergence | The {substitution} of oil for butter makes the cake lighter.|emergence convergence | In algebra, you can solve it by {substitution}: put 3 in place of x.|fragmentation emergence",
      "conversion modification",
      "replacement",
    ),
    word(
      "replacement replacements",
      "a new thing or person that takes the place of another; the act of replacing",
      "替换；替代者；替换品",
      "My phone broke, so I need a {replacement}.|divergence emergence | The {replacement} of the old windows will keep the house warm.|convergence formation | Who will be the {replacement} for our teacher while she's away?|fragmentation divergence",
      "conversion modification",
      "substitution",
    ),
    word(
      "conversion conversions",
      "changing something from one form, use or system into another",
      "转换；改建；换算",
      "The {conversion} of the old barn into a house took a year.|emergence divergence | Learn the {conversion} from inches to centimeters: multiply by 2.54.|convergence fragmentation | The {conversion} of sunlight into electricity happens in solar panels.|displacement emergence",
      "modification substitution",
    ),
    word(
      "displacement",
      "moving something from its usual place; people being forced to leave their homes",
      "移位；流离失所",
      "The war caused the {displacement} of thousands of families.|convergence modification | The earthquake caused the {displacement} of the road by two meters.|emergence convergence | Floods led to the {displacement} of many farmers from their land.|formation convergence",
      "replacement divergence",
    ),
    word(
      "divergence divergences",
      "moving apart or becoming different",
      "分歧；分开；差异",
      "There is a {divergence} of opinion: some agree and some don't.|convergence formation | There is a growing {divergence} between rich and poor.|substitution emergence | The paths go together at first, then their {divergence} starts at the river.|convergence substitution",
      "convergence displacement",
    ),
    word(
      "convergence",
      "coming together from different directions or becoming alike",
      "汇合；趋同",
      "Two rivers meet here, and the town grew at their {convergence}.|divergence fragmentation | There is a {convergence} of ideas: we now all agree.|divergence fragmentation | Phones show a {convergence} of technologies: camera, map and music in one.|displacement fragmentation",
      "divergence formation",
    ),
    word(
      "fragmentation",
      "breaking or being broken into small separate parts",
      "分裂；碎片化",
      "The {fragmentation} of the forest leaves animals in small patches.|convergence formation | After the fight, the club suffered {fragmentation} into small groups.|convergence emergence | The glass hit the floor, and its {fragmentation} sent pieces everywhere.|formation convergence",
      "divergence displacement",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Emergence* is appearing and *formation* is being made. A *modification* is a small change, and a *conversion* turns one thing into another. *Substitution* and *replacement* put one thing in place of another.",
        "*emergence* 是出现，*formation* 是形成。*modification* 是小修改，*conversion* 是转变为另一种东西。*substitution* 和 *replacement* 是以一物代替另一物。",
      ),
      meaning: t(
        "*Displacement* moves things from their place; *divergence* is moving apart and *convergence* coming together; *fragmentation* is breaking into pieces.",
        "*displacement* 使事物离开原位；*divergence* 是分开，*convergence* 是汇合；*fragmentation* 是破碎成片。",
      ),
      spell: t(
        "*Emergence* and *divergence* end in *-ence*; *replacement* and *displacement* end in *-ment*; the others end in *-tion* or *-sion*.",
        "*emergence* 和 *divergence* 以 *-ence* 结尾；*replacement* 和 *displacement* 以 *-ment* 结尾；其余以 *-tion* 或 *-sion* 结尾。",
      ),
    },
    notes: `
      emergence|the internet;a butterfly;new leaves in spring|emergence is something appearing; disappearance is something going away|emergence 是出现；disappearance 是消失|fragmentation=fragmentation is breaking into pieces, not something new appearing=fragmentation 是分裂;displacement=displacement is moving something from its place, not appearing=displacement 是移位;convergence=convergence is things coming together, not a butterfly coming out=convergence 是汇合;substitution=substitution is putting one thing in place of another, not coming out=substitution 是替代;divergence=divergence is moving apart, not new leaves appearing=divergence 是分开|the emergence of · emergence from|*emergence* comes from *emerge*|*emergence* 来自 *emerge*
      formation|ice at 0 °C;birds in a V;desert rocks|formation is making or shaping; destruction is breaking down|formation 是形成；destruction 是毁坏|divergence=divergence is moving apart, not ice being made=divergence 是分开;substitution/substitutions=substitution is putting one thing in place of another, not making or shaping=substitution 是替代;conversion=a conversion is a change into something else, not a shape birds fly in=conversion 是转换;fragmentation=fragmentation is breaking up, not a flying shape=fragmentation 是分裂;displacements=displacements are movings out of place, not shapes of rock=displacement 是移位|rock formations · in formation|*formation* comes from *form*|*formation* 来自 *form*
      modification|a plan;a race car;a recipe without eggs|a modification is a small change; a transformation is a complete one|modification 是修改；transformation 是彻底改变|convergence/convergences=convergence is coming together, not a small change=convergence 是汇合;emergence/emergences=emergence is appearing, not a change made on purpose=emergence 是出现;divergences=divergences are differences that grow, not changes made to a car=divergence 是分歧;fragmentations=fragmentations are breakings into pieces, not changes to a recipe=fragmentation 是分裂|make a modification · minor modifications|*modification* comes from *modify*|*modification* 来自 *modify*
      substitution|a coach and two players;oil for butter;3 in place of x|substitution puts one thing in place of another; addition puts one more beside it|substitution 是替代；addition 是增加|fragmentation=fragmentation is breaking up, not one thing put in place of another=fragmentation 是分裂;divergence=divergence is moving apart, not a swap of players=divergence 是分开;emergence=emergence is appearing, not using one thing instead of another=emergence 是出现;convergence=convergence is coming together, not a swap of ingredients=convergence 是汇合|make a substitution · substitution of A for B|*substitution* comes from *substitute*|*substitution* 来自 *substitute*
      replacement|a broken phone;old windows;a teacher away|a replacement takes the place of something; a repair fixes the old one|replacement 是替换品；repair 是修理|divergence=divergence is moving apart, not a new thing in place of an old one=divergence 是分开;emergence=emergence is appearing, and you can't need *an emergence* for a broken phone=emergence 是出现;convergence=convergence is coming together, not putting new windows in=convergence 是汇合;formation=formation is the making of something, not taking out old windows=formation 是形成;fragmentation=fragmentation is breaking up, not a person who takes someone's place=fragmentation 是分裂|a replacement for · need a replacement|*replacement* is *re-* plus *place* plus *-ment*|*replacement* 是 *re-* 加 *place* 加 *-ment*
      conversion|a barn into a house;inches and centimeters;sunlight and solar panels|a conversion changes something into another form; a repair keeps its form|conversion 是转换；repair 是修理|emergence=emergence is appearing, not changing from one thing into another=emergence 是出现;divergence=divergence is moving apart, not turning a barn into a house=divergence 是分开;convergence=convergence is coming together, not changing units=convergence 是汇合;fragmentation=fragmentation is breaking up, and you don't break inches into centimeters=fragmentation 是分裂;displacement=displacement is pushing out of place, not turning sunlight into power=displacement 是移位|the conversion of A into B · unit conversion|*conversion* comes from *convert*|*conversion* 来自 *convert*
      displacement|families in a war;a road after an earthquake;farmers after floods|displacement moves people or things from their place; settlement gives them a home|displacement 是流离失所；settlement 是定居|convergence=convergence is coming together, not being forced from home=convergence 是汇合;modification=a modification is a small change made on purpose, not families losing homes=modification 是修改;emergence=emergence is appearing, not a road pushed out of place=emergence 是出现;formation=formation is the making of something, not farmers forced away=formation 是形成|the displacement of · forced displacement|*displacement* is *dis-* plus *placement*|*displacement* 是 *dis-* 加 *placement*
      divergence|opinions;rich and poor;paths at a river|divergence is moving apart; convergence is coming together|divergence 是分开；convergence 是汇合|convergence=convergence is coming together, not growing apart=convergence 是汇合;formation=formation is making or shaping, not disagreeing=formation 是形成;substitution=substitution is putting one thing for another, not a growing gap=substitution 是替代;emergence=*a growing emergence between rich and poor* isn't English=emergence 是出现|a divergence of opinion · growing divergence|*divergence* ends in *-ence*: dy · VUR · juns|*divergence* 以 *-ence* 结尾
      convergence|two rivers meeting;ideas agreeing;technologies in a phone|convergence is coming together; divergence is moving apart|convergence 是汇合；divergence 是分开|divergence=divergence is moving apart, not meeting or agreeing=divergence 是分开;fragmentation=fragmentation is breaking up, not coming together=fragmentation 是分裂;displacement=displacement is pushing out of place, not joining in one=displacement 是移位|a convergence of · the point of convergence|*convergence* ends in *-ence*: kun · VUR · juns|*convergence* 以 *-ence* 结尾
      fragmentation|a forest in patches;a club split up;broken glass|fragmentation is breaking into pieces; unification is joining into one|fragmentation 是分裂；unification 是统一|convergence=convergence is coming together, not breaking apart=convergence 是汇合;formation=formation is making or shaping, not breaking into pieces=formation 是形成;emergence=emergence is appearing, not splitting into groups=emergence 是出现|the fragmentation of · suffer fragmentation|*fragmentation* comes from *fragment*|*fragmentation* 来自 *fragment*
    `,
  },
});

const stability = vocabularyTopic({
  id: "c1-words-change-and-stability-2",
  title: t("Change and Stability, 2", "变化与稳定（二）"),
  summary: t(
    "Steady and shaky: differentiation and accumulation; instability, unstable and to stabilize; equilibrium and equivalence; elasticity, flexibility and versatility.",
    "稳定与不稳：区分和积累；不稳定、不稳定的和使稳定；平衡和等价；弹性、灵活性和多用途。",
  ),
  intro: t(
    "Some changes are slow. **Differentiation** makes things different, and **accumulation** gathers more and more. Something **unstable** may fall or change suddenly; **instability** is that state, and to **stabilize** is to make it steady. **Equilibrium** is balance, and **equivalence** is being equal. **Elasticity** is stretching and going back, **flexibility** is bending or changing easily, and **versatility** is being useful in many ways.",
    "有些变化很慢。**differentiation** 使事物变得不同，**accumulation** 是越积越多。**unstable**（不稳定的）东西可能倒下或突然改变；**instability** 是这种状态，**stabilize** 是使它稳定。**equilibrium** 是平衡，**equivalence** 是相等。**elasticity** 是拉伸后能恢复，**flexibility** 是容易弯曲或改变，**versatility** 是多方面有用。",
  ),
  prerequisites: ["c1-words-change-and-stability-1"],
  words: [
    word(
      "differentiation",
      "making or seeing a difference between things; becoming different",
      "区分；分化",
      "Teachers use {differentiation}: different tasks for different learners.|equilibrium accumulation | There is little {differentiation} between the two brands: they look the same.|accumulation elasticity | Cell {differentiation} turns simple cells into skin, bone or blood.|equivalence accumulation",
      "equivalence accumulation",
    ),
    word(
      "accumulation accumulations",
      "the slow growth of an amount as more is added",
      "积累；堆积",
      "The {accumulation} of snow closed the roads.|differentiation equivalence | Wealth grows by slow {accumulation} over many years.|instability elasticity | An {accumulation} of small mistakes led to the accident.|equilibrium elasticity",
      "differentiation equilibrium",
    ),
    word(
      "instability",
      "the state of being likely to change, move or fall suddenly",
      "不稳定；动荡",
      "Political {instability} made people afraid for the future.|equilibrium versatility | The {instability} of the ladder scared me.|elasticity equivalence | Prices rose and fell wildly during the period of {instability}.|equilibrium flexibility",
      "equilibrium flexibility",
    ),
    word(
      "unstable",
      "likely to fall, move or change suddenly",
      "不稳定的；不牢固的",
      "The tower of blocks was {unstable} and fell over.|elasticity equilibrium | The weather is {unstable}: storms may come at any time.|stabilize equivalence | The patient is still {unstable}, so doctors watch her closely.|stabilize elasticity",
      "stabilize equilibrium",
    ),
    word(
      "stabilize stabilizes stabilized",
      "to make or become steady and unlikely to change",
      "使稳定；稳定下来",
      "The doctors worked to {stabilize} the patient's heart.|unstable equilibrium | Prices {stabilized} after a wild year.|equivalence elasticity | Put a folded card under the table leg to {stabilize} it.|unstable accumulation",
      "unstable equilibrium",
    ),
    word(
      "equilibrium",
      "a state of balance between forces, people or things",
      "平衡；均衡",
      "The gymnast kept her {equilibrium} on the beam.|instability accumulation | Nature keeps an {equilibrium} between hunters and the animals they hunt.|accumulation instability | Supply and demand reach {equilibrium} when prices stop changing.|differentiation versatility",
      "instability equivalence",
    ),
    word(
      "equivalence",
      "the state of being equal in value, amount or meaning",
      "等价；等同",
      "There is an {equivalence} between 1/2 and 0.5: they are the same number.|elasticity accumulation | Translators look for {equivalence} between words in two languages.|instability elasticity | The {equivalence} of the two tests means their scores can be compared.|accumulation instability",
      "equilibrium differentiation",
    ),
    word(
      "elasticity",
      "the ability to stretch and then go back to the usual shape",
      "弹性",
      "Rubber bands have great {elasticity}: they stretch and snap back.|equivalence differentiation | Skin loses {elasticity} with age.|equivalence accumulation | The {elasticity} of the trampoline sends you high into the air.|equivalence instability",
      "flexibility equivalence",
      "flexibility",
    ),
    word(
      "flexibility",
      "the ability to bend easily; the ability to change to suit new conditions",
      "灵活性；柔韧性",
      "Yoga improves your {flexibility}, so you can touch your toes.|equivalence accumulation | The job offers {flexibility}: you can choose your hours.|equilibrium instability | We need some {flexibility} in the plan in case it rains.|equivalence differentiation",
      "elasticity versatility",
      "elasticity versatility",
    ),
    word(
      "versatility",
      "the ability to do many different things or to be used in many ways",
      "多才多艺；多用途",
      "The actor's {versatility} lets him play heroes and villains.|equivalence accumulation | Eggs are loved for their {versatility}: you can boil, fry or bake them.|instability equivalence | A pocket knife's {versatility} makes it useful on camping trips.|accumulation instability",
      "flexibility equivalence",
      "flexibility",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Unstable* describes something shaky, *instability* is the shaky state, and to *stabilize* is to make it steady. *Differentiation* makes things different and *accumulation* gathers more.",
        "*unstable* 形容摇晃不稳的东西，*instability* 是不稳的状态，*stabilize* 是使之稳定。*differentiation* 使事物不同，*accumulation* 越积越多。",
      ),
      meaning: t(
        "*Equilibrium* is balance and *equivalence* is being equal. *Elasticity* stretches and comes back, *flexibility* bends or adapts, and *versatility* does many things.",
        "*equilibrium* 是平衡，*equivalence* 是相等。*elasticity* 拉伸后恢复，*flexibility* 能弯曲或适应，*versatility* 能做许多事。",
      ),
      spell: t(
        "*Equilibrium* ends in *-ium*; *accumulation* has double c; *stabilize* is also spelled *stabilise* outside America.",
        "*equilibrium* 以 *-ium* 结尾；*accumulation* 有两个 c；*stabilize* 在美国以外也拼作 *stabilise*。",
      ),
    },
    notes: `
      differentiation|tasks for learners;two brands;cells becoming skin|differentiation makes or sees differences; equivalence is sameness|differentiation 是区分；equivalence 是等同|equilibrium=equilibrium is balance, not different tasks=equilibrium 是平衡;accumulation=accumulation is gathering more and more, not making things different=accumulation 是积累;elasticity=elasticity is stretching back, not telling brands apart=elasticity 是弹性;equivalence=equivalence is being equal, not cells becoming different=equivalence 是等价|cell differentiation · little differentiation|*differentiation* comes from *different*|*differentiation* 来自 *different*
      accumulation|snow on roads;wealth over years;small mistakes|accumulation is gathering more and more; loss is having less|accumulation 是积累；loss 是减少|differentiation=differentiation is making things different, not snow piling up=differentiation 是区分;equivalence=equivalence is being equal, not piling up=equivalence 是等价;instability=instability is being shaky, not slow growth=instability 是不稳定;elasticity=elasticity is stretching and going back, not gathering more=elasticity 是弹性;equilibrium=equilibrium is balance, not many mistakes adding up=equilibrium 是平衡|an accumulation of · slow accumulation|*accumulation* has double c|*accumulation* 有两个 c
      instability|politics and fear;a ladder;wild prices|instability is being likely to change or fall; stability is staying steady|instability 是不稳定；stability 是稳定|equilibrium=equilibrium is balance and calm, the opposite of what is described=equilibrium 是平衡;versatility=versatility is being good at many things, not a reason for fear=versatility 是多才多艺;elasticity=elasticity is stretching back, not shaking=elasticity 是弹性;equivalence=equivalence is being equal, not unsafe=equivalence 是等价;flexibility=flexibility is bending easily, not wild ups and downs=flexibility 是灵活性|political instability · a period of instability|*instability* is *in-* plus *stability*|*instability* 是 *in-* 加 *stability*
      unstable|a tower of blocks;stormy weather;a patient watched closely|unstable means likely to fall or change; stable means steady|unstable 是不稳定的；stable 是稳定的|elasticity=elasticity is a noun for stretching back, not a word for shaky=elasticity 是弹性;equilibrium=equilibrium is a noun for balance, and a tower in balance wouldn't fall=equilibrium 是平衡;stabilize=stabilize is a verb meaning make steady, not a word that describes weather or a patient=stabilize 是使稳定;equivalence=equivalence is a noun for being equal, not stormy weather=equivalence 是等价|unstable weather · still unstable|*unstable* is *un-* plus *stable*|*unstable* 是 *un-* 加 *stable*
      stabilize|a patient's heart;prices after a wild year;a table leg|to stabilize is to make steady; to shake is to make unsteady|stabilize 是使稳定；shake 是摇动|unstable=unstable is an adjective meaning shaky, the opposite of making steady=unstable 是不稳定的;equilibrium=equilibrium is the balance itself, a noun, not the act of making steady=equilibrium 是平衡;equivalence=equivalence is a noun for being equal, not prices settling=equivalence 是等价;elasticity=*prices elasticity after a wild year* isn't a sentence=elasticity 是弹性;accumulation=accumulation is a noun for piling up, not making a table steady=accumulation 是积累|stabilize the patient · prices stabilized|*stabilize* also *stabilise* outside America|美国以外也拼作 *stabilise*
      equilibrium|a gymnast on a beam;hunters and hunted;supply and demand|equilibrium is balance; imbalance is when one side is heavier|equilibrium 是平衡；imbalance 是失衡|instability=instability is the opposite, being shaky=instability 是不稳定;accumulation=accumulation is piling up, not balance=accumulation 是积累;differentiation=differentiation is making things different, not prices settling=differentiation 是区分;versatility=versatility is being useful in many ways, not balance=versatility 是多用途|keep your equilibrium · reach equilibrium|*equilibrium* ends in *-ium*: ee · kwuh · LIB · ree · um|*equilibrium* 以 *-ium* 结尾
      equivalence|1/2 and 0.5;words in two languages;two tests|equivalence is being equal in value; difference is not being the same|equivalence 是等价；difference 是差别|elasticity=elasticity is stretching back, not being the same number=elasticity 是弹性;accumulation=accumulation is piling up, not being equal=accumulation 是积累;instability=instability is being shaky, not being equal in value=instability 是不稳定|equivalence between · the equivalence of|*equivalence* comes from *equivalent*|*equivalence* 来自 *equivalent*
      elasticity|rubber bands;skin and age;a trampoline|elasticity is stretching and going back; stiffness is not bending|elasticity 是弹性；stiffness 是僵硬|equivalence=equivalence is being equal, not stretching back=equivalence 是等价;differentiation=differentiation is making things different, not stretching=differentiation 是区分;accumulation=accumulation is piling up, and skin doesn't lose that with age=accumulation 是积累;instability=instability is shakiness, and it wouldn't send you high=instability 是不稳定|lose elasticity · great elasticity|*elasticity* comes from *elastic*|*elasticity* 来自 *elastic*
      flexibility|yoga and toes;choosing your hours;a plan and rain|flexibility is bending or adapting easily; rigidity is not bending|flexibility 是灵活性；rigidity 是僵化|equivalence=equivalence is being equal, not bending easily or changing plans=equivalence 是等价;accumulation=accumulation is piling up, not bending=accumulation 是积累;equilibrium=equilibrium is balance, not choosing your own hours=equilibrium 是平衡;instability=instability is being unsafe, not a good thing a job offers=instability 是不稳定;differentiation=differentiation is making things different, not room for change=differentiation 是区分|offer flexibility · some flexibility|*flexibility* comes from *flexible*|*flexibility* 来自 *flexible*
      versatility|an actor's roles;eggs cooked many ways;a pocket knife|versatility is doing many things well; specialization is doing one thing|versatility 是多用途；specialization 是专门化|equivalence=equivalence is being equal, not doing many things=equivalence 是等价;accumulation=accumulation is piling up, not many skills or uses=accumulation 是积累;instability=instability is being unsteady, not many uses=instability 是不稳定|great versatility · the versatility of|*versatility* comes from *versatile*|*versatility* 来自 *versatile*
    `,
  },
});

/** topics are the word topics of change and stability. */
export const topics: readonly TopicDef[] = [change, stability].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [change, stability].map((v) => v.batch);
