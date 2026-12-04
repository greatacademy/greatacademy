// C1 words of the qualities of data: the nouns that name how things are, and the adjectives that describe facts and
// findings (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const qualities = vocabularyTopic({
  id: "c1-words-qualities-of-data-1",
  title: t("Qualities of Data, 1", "数据的性质（一）"),
  summary: t(
    "Naming qualities: complexity, similarity, sensitivity, availability, effectiveness, dominance, permanence and proximity; usage, graph and variant.",
    "说出性质：复杂性、相似性、敏感性、可得性、有效性、支配地位、永久性和邻近；使用、图表和变体。",
  ),
  intro: t(
    "Nouns can name qualities. **Complexity** is how hard something is, **similarity** how alike, and **sensitivity** how strongly it reacts. **Availability** is whether you can get it, **effectiveness** how well it works, and **dominance** how strong it is over others. **Permanence** is lasting, and **proximity** is nearness. **Usage** is how something is used, a **graph** shows numbers as a picture, and a **variant** is another form of something.",
    "名词可以说出性质。**complexity** 是复杂程度，**similarity** 是相似程度，**sensitivity** 是反应的强弱。**availability** 是能否得到，**effectiveness** 是效果如何，**dominance** 是压过别人的力量。**permanence** 是持久，**proximity** 是邻近。**usage** 是使用方式，**graph** 用图表示数字，**variant** 是某物的另一种形式。",
  ),
  prerequisites: ["c1-words-processes-2"],
  words: [
    word(
      "complexity complexities",
      "the state of having many connected parts and being hard to understand",
      "复杂性；复杂",
      "The {complexity} of the problem means it will take days to solve.|proximity usage | Chess is a game of great {complexity}.|availability proximity | The puzzles grow in {complexity} as you go up the levels.|permanence proximity",
      "similarity sensitivity",
    ),
    word(
      "similarity similarities",
      "the state of being like something else; a way in which things are alike",
      "相似；相似之处",
      "There is a strong {similarity} between the two sisters.|proximity usage | Find three {similarities} between frogs and toads.|variants graphs | Any {similarity} to real people is by chance.|availability sensitivity",
      "proximity variant",
    ),
    word(
      "sensitivity sensitivities",
      "care for other people's feelings; reacting strongly to something, such as light or a food",
      "体贴；敏感；灵敏度",
      "She handled the sad news with great {sensitivity}.|availability proximity | Some children have a {sensitivity} to milk.|dominance usage | The camera's {sensitivity} to light lets it take photos at night.|permanence availability",
      "similarity complexity",
    ),
    word(
      "availability",
      "being able to be got, used or seen",
      "可得性；可用性；有空",
      "Check the {availability} of tickets before you go.|complexity permanence | The {availability} of clean water saves lives.|dominance sensitivity | The doctor's {availability} is limited: she works only on Mondays.|proximity complexity",
      "proximity usage",
    ),
    word(
      "effectiveness",
      "how well something works or produces the result wanted",
      "有效性；效果",
      "Scientists tested the {effectiveness} of the new medicine.|proximity permanence | The {effectiveness} of your study depends on sleep too.|dominance proximity | We measured the {effectiveness} of the campaign by counting new members.|similarity proximity",
      "availability dominance",
    ),
    word(
      "dominance",
      "power or control over others; being the most important or strongest",
      "支配地位；优势",
      "The lion's {dominance} over the pride is clear.|proximity similarity | The team's {dominance} of the league lasted ten years.|sensitivity availability | English has a {dominance} in science writing today.|sensitivity variant",
      "effectiveness permanence",
    ),
    word(
      "permanence",
      "the quality of lasting for a very long time or for ever",
      "永久性；持久",
      "Nothing in nature has {permanence}: even mountains wear away.|availability complexity | Children need the {permanence} of a stable home.|sensitivity usage | Writing in ink gives your notes {permanence}.|proximity similarity",
      "dominance proximity",
    ),
    word(
      "proximity",
      "nearness in space or time",
      "邻近；接近",
      "We chose the house for its {proximity} to the school.|permanence complexity | Animals stay in close {proximity} to keep warm.|dominance availability | The {proximity} of the volcano worries the villagers.|similarity effectiveness",
      "similarity availability",
    ),
    word(
      "usage usages",
      "the amount of something used; the way a word or thing is used",
      "使用；用量；用法",
      "Water {usage} goes up in hot weather.|graph variant | The dictionary shows the {usage} of each word with examples.|proximity dominance | Heavy {usage} wore out the stairs.|similarity proximity",
      "availability variant",
    ),
    word(
      "graph graphs",
      "a drawing that shows how numbers are connected, often with lines or bars",
      "图表；曲线图",
      "The {graph} shows that sales rose in May.|usage variant | Draw a {graph} of the temperatures this week.|proximity usage | Bar {graphs} make it easy to compare numbers.|variants usages",
      "variant usage",
    ),
    word(
      "variant variants",
      "a form of something that is a little different from other forms",
      "变体；变种",
      "The new {variant} of the virus spreads faster.|graph usage | Grey is a {variant} spelling of gray.|graph proximity | The game has many {variants}, each with slightly different rules.|graphs usages",
      "similarity usage",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Complexity* is how hard, *similarity* how alike, and *sensitivity* how strongly something reacts. *Availability* is whether you can get it, *effectiveness* how well it works, and *dominance* how strong it is.",
        "*complexity* 是复杂程度，*similarity* 是相似程度，*sensitivity* 是反应强弱。*availability* 是能否得到，*effectiveness* 是效果，*dominance* 是强势程度。",
      ),
      meaning: t(
        "*Permanence* is lasting and *proximity* is nearness. *Usage* is how something is used, a *graph* is a chart, and a *variant* is another form.",
        "*permanence* 是持久，*proximity* 是邻近。*usage* 是使用，*graph* 是图表，*variant* 是另一种形式。",
      ),
      spell: t(
        "*Usage* drops the *e* of *use*; *permanence* and *dominance* end in *-ance* or *-ence*; *graph* has *ph* for f.",
        "*usage* 去掉 *use* 的 *e*；*permanence* 和 *dominance* 以 *-ence* 或 *-ance* 结尾；*graph* 用 *ph* 表示 f 音。",
      ),
    },
    notes: `
      complexity|a problem taking days;chess;puzzle levels|complexity is how hard and tangled something is; simplicity is how plain it is|complexity 是复杂性；simplicity 是简单|proximity=proximity is nearness, not how hard something is=proximity 是邻近;usage=usage is how something is used, not how hard it is=usage 是使用;availability=availability is being free to get or use, not difficulty=availability 是可得性;permanence=permanence is lasting forever, not getting harder=permanence 是永久性|great complexity · grow in complexity|*complexity* comes from *complex*|*complexity* 来自 *complex*
      similarity|two sisters;frogs and toads;real people|similarity is being alike; difference is not being alike|similarity 是相似；difference 是差异|proximity=proximity is being near, not looking alike=proximity 是邻近;usage=usage is how something is used, not being alike=usage 是使用;variants=variants are different forms, not ways things are alike=variant 是变体;graphs=graphs are charts, not ways frogs and toads are alike=graph 是图表;availability=availability is being ready to use, not looking like someone=availability 是可得性;sensitivity=sensitivity is noticing feelings or small changes, not being like someone=sensitivity 是敏感|a similarity between · similarity to|*similarity* comes from *similar*|*similarity* 来自 *similar*
      sensitivity|sad news;milk;a camera at night|sensitivity is reacting strongly or caring about feelings; toughness is not being affected|sensitivity 是敏感、体贴；toughness 是坚强|availability=availability is being free to get or use, not reacting with care or to light=availability 是可得性;proximity=proximity is nearness, not kindness=proximity 是邻近;dominance=dominance is control over others, not a reaction to milk=dominance 是支配地位;usage=usage is how much something is used, not a reaction=usage 是使用;permanence=permanence is lasting, not reacting to light=permanence 是永久性|with sensitivity · a sensitivity to|*sensitivity* comes from *sensitive*|*sensitivity* 来自 *sensitive*
      availability|tickets;clean water;a doctor on Mondays|availability is being there to get or use; shortage is not having enough|availability 是可得性；shortage 是短缺|complexity=complexity is how hard something is, not whether you can get it=complexity 是复杂性;permanence=permanence is lasting forever, not tickets left=permanence 是永久性;dominance=dominance is being strongest, not having water to use=dominance 是支配地位;sensitivity=sensitivity is reacting to things, not being there to use=sensitivity 是敏感;proximity=proximity is nearness, not days when someone can see you=proximity 是邻近|check availability · limited availability|*availability* comes from *available*|*availability* 来自 *available*
      effectiveness|a new medicine;study and sleep;a campaign|effectiveness is how well something works; failure is not working|effectiveness 是有效性；failure 是失败|proximity=proximity is nearness, not how well something works=proximity 是邻近;permanence=permanence is lasting forever, not working well=permanence 是永久性;dominance=dominance is control, not how well studying works=dominance 是支配地位;similarity=similarity is being alike, not success=similarity 是相似|test the effectiveness · the effectiveness of|*effectiveness* comes from *effective*|*effectiveness* 来自 *effective*
      dominance|a lion and the pride;a team in a league;English in science|dominance is power over others; equality is being on the same level|dominance 是支配地位；equality 是平等|proximity=proximity is nearness, not power over others=proximity 是邻近;similarity=similarity is being alike, not control=similarity 是相似;sensitivity=sensitivity is noticing feelings, not being the strongest=sensitivity 是敏感;availability=availability is being free to use, not winning=availability 是可得性;variant=a variant is another form, not a leading place=variant 是变体|dominance over · dominance of|*dominance* ends in *-ance*|*dominance* 以 *-ance* 结尾
      permanence|mountains wearing away;a stable home;notes in ink|permanence is lasting a long time; change is becoming different|permanence 是永久性；change 是变化|availability=availability is being free to use, not lasting=availability 是可得性;complexity=complexity is being hard, and mountains wearing away isn't about that=complexity 是复杂性;sensitivity=sensitivity is reacting to feelings, not lasting=sensitivity 是敏感;usage=usage is how something is used, not lasting=usage 是使用;proximity=proximity is nearness, not lasting=proximity 是邻近;similarity=similarity is being alike, not lasting forever=similarity 是相似|a sense of permanence · the permanence of|*permanence* ends in *-ence*|*permanence* 以 *-ence* 结尾
      proximity|a house near a school;animals keeping warm;a volcano|proximity is nearness; distance is how far away|proximity 是邻近；distance 是距离|permanence=permanence is lasting, not nearness=permanence 是永久性;complexity=complexity is being hard, not being near=complexity 是复杂性;dominance=*close dominance* isn't how we say near each other=dominance 是支配地位;availability=availability is being free to use, not staying near=availability 是可得性;similarity=similarity is being alike, not being near=similarity 是相似;effectiveness=effectiveness is how well something works, not nearness=effectiveness 是有效性|proximity to · in close proximity|*proximity* is prok · SIM · ih · tee|*proximity* 读 prok · SIM · ih · tee
      usage|water in hot weather;a word in a dictionary;worn stairs|usage is how much or how something is used; use is the plain word|usage 是用量、用法；use 是使用|graph=a graph is a chart, not how much is used=graph 是图表;variant=a variant is another form, not the amount used=variant 是变体;proximity=proximity is nearness, not how a word is used=proximity 是邻近;dominance=dominance is control, not the way a word is used=dominance 是支配地位;similarity=similarity is being alike, not wearing out=similarity 是相似|water usage · heavy usage|*usage* drops the *e* of *use*: YOO · sij|*usage* 去掉 *use* 的 *e*
      graph|sales in May;temperatures;bar charts|a graph shows numbers as a picture; a table shows them in rows|graph 是图表；table 是表格|usage/usages=usage is how much or how something is used, not a chart=usage 是使用;variant/variants=a variant is another form of something, not a chart=variant 是变体;proximity=proximity is nearness, and you can't draw it as a chart=proximity 是邻近|draw a graph · bar graph|*graph* has *ph* for f|*graph* 用 *ph* 表示 f 音
      variant|a virus;two spellings;a game with different rules|a variant is a slightly different form; the original is the first form|variant 是变体；original 是原型|graph/graphs=a graph is a chart, not another form of something=graph 是图表;usage/usages=usage is how much something is used, not a different form=usage 是使用;proximity=proximity is nearness, not another spelling=proximity 是邻近|a new variant · variant spelling|*variant* comes from *vary*|*variant* 来自 *vary*
    `,
  },
});

const describing = vocabularyTopic({
  id: "c1-words-qualities-of-data-2",
  title: t("Qualities of Data, 2", "数据的性质（二）"),
  summary: t(
    "Describing facts and findings: temporal, meaningful, detailed, related and alternate; atypical and uncharacteristic; incomplete, verifiable and quantifiable.",
    "描述事实与发现：时间的、有意义的、详细的、相关的和交替的；非典型的和反常的；不完整的、可证实的和可量化的。",
  ),
  intro: t(
    "Adjectives describe facts and findings. **Temporal** means to do with time. A **meaningful** result is important, a **detailed** one has many facts, and **related** facts are connected. **Alternate** means every other one, or another choice. **Atypical** means unusual, and **uncharacteristic** means unusual for a person. **Incomplete** facts have parts missing, **verifiable** ones can be checked, and **quantifiable** ones can be measured in numbers.",
    "形容词描述事实和发现。**temporal** 意为与时间有关的。**meaningful**（有意义的）结果很重要，**detailed**（详细的）结果事实丰富，**related**（相关的）事实彼此联系。**alternate** 意为每隔一个的或备选的。**atypical** 意为不典型的，**uncharacteristic** 意为不像某人平时的样子。**incomplete**（不完整的）事实缺少部分，**verifiable**（可证实的）事实能被核查，**quantifiable**（可量化的）事实能用数字衡量。",
  ),
  prerequisites: ["c1-words-qualities-of-data-1"],
  words: [
    word(
      "temporal",
      "relating to time",
      "时间的；时间上的",
      "The study looks at {temporal} changes: how things differ from year to year.|atypical alternate | Words like before and after show {temporal} order.|detailed meaningful | The brain's {temporal} lobes help us hear and remember.|alternate incomplete",
      "atypical related",
    ),
    word(
      "meaningful",
      "important, serious or useful; having a clear meaning",
      "有意义的；重要的",
      "Volunteering gave her a {meaningful} way to help others.|temporal atypical | Your answer must be {meaningful}, not just a list of words.|temporal alternate | We had a {meaningful} talk about our future.|quantifiable temporal",
      "detailed related",
    ),
    word(
      "detailed",
      "having many facts or small parts",
      "详细的；细致的",
      "The guide gives {detailed} directions, turn by turn.|temporal uncharacteristic | The police asked for a {detailed} description of the thief.|temporal alternate | The artist made a {detailed} drawing of every feather.|incomplete verifiable",
      "meaningful incomplete",
    ),
    word(
      "related",
      "connected with something; in the same family",
      "相关的；有亲属关系的",
      "Smoking and lung disease are closely {related}.|temporal alternate | Are you {related} to her? You look like sisters.|atypical quantifiable | Read the article and answer the {related} questions.|uncharacteristic temporal",
      "alternate meaningful",
    ),
    word(
      "alternate",
      "every other one, one after the other in turn; another, used instead",
      "交替的；隔一个的；备选的",
      "We have swimming on {alternate} days: Monday, Wednesday and Friday.|related detailed | The road was closed, so we took an {alternate} route.|atypical incomplete | The rows have {alternate} colors: red, then blue, then red again.|related meaningful",
      "related temporal",
    ),
    word(
      "atypical",
      "not usual or typical",
      "非典型的；不寻常的",
      "Snow in May is {atypical} here.|temporal related | The test found some {atypical} cells that need checking.|temporal meaningful | This hot, dry winter is {atypical} for our town.|verifiable detailed",
      "uncharacteristic incomplete",
      "uncharacteristic",
    ),
    word(
      "uncharacteristic",
      "not typical of a particular person or thing",
      "不典型的；反常的",
      "It was {uncharacteristic} of Sam to be late: he is always on time.|verifiable temporal | She made an {uncharacteristic} mistake in her best subject.|alternate temporal | The cat's {uncharacteristic} anger worried us; she is usually gentle.|quantifiable related",
      "atypical incomplete",
      "atypical",
    ),
    word(
      "incomplete",
      "not finished; having parts missing",
      "不完整的；未完成的",
      "Your homework is {incomplete}: two questions are missing.|verifiable temporal | The puzzle is {incomplete} because one piece is lost.|meaningful alternate | We can't decide with {incomplete} information.|alternate temporal",
      "detailed verifiable",
    ),
    word(
      "verifiable",
      "able to be checked and shown to be true",
      "可证实的；可核实的",
      "A good news report uses {verifiable} facts.|temporal alternate | His story isn't {verifiable}: nobody else was there.|incomplete detailed | Science needs {verifiable} results that others can check.|uncharacteristic temporal",
      "quantifiable meaningful",
    ),
    word(
      "quantifiable",
      "able to be measured or counted in numbers",
      "可量化的；可计量的",
      "Set {quantifiable} goals, like running 5 km.|temporal related | Happiness is hard to measure: it isn't easily {quantifiable}.|related alternate | The benefits are {quantifiable}: we saved 20% on energy.|atypical temporal",
      "verifiable meaningful",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Temporal* is about time. *Meaningful* is important, *detailed* has many facts, and *related* is connected. *Alternate* is every other one, or another choice.",
        "*temporal* 与时间有关。*meaningful* 是重要的，*detailed* 是详细的，*related* 是相关的。*alternate* 是每隔一个的或备选的。",
      ),
      meaning: t(
        "*Atypical* is unusual, and *uncharacteristic* is unusual for a particular person. *Incomplete* has parts missing, *verifiable* can be checked, and *quantifiable* can be measured.",
        "*atypical* 是不寻常的，*uncharacteristic* 是不像某人平时的。*incomplete* 缺少部分，*verifiable* 能核实，*quantifiable* 能量化。",
      ),
      spell: t(
        "*Atypical* is *a-*, not, plus *typical*; *verifiable* and *quantifiable* change the *y* of *verify* and *quantify* to *i*; *meaningful* has one *l*.",
        "*atypical* 是 *a-*（不）加 *typical*；*verifiable* 和 *quantifiable* 把 *verify*、*quantify* 的 *y* 改为 *i*；*meaningful* 只有一个 *l*。",
      ),
    },
    notes: `
      temporal|changes from year to year;before and after;parts of the brain|temporal is about time; spatial is about space|temporal 是时间的；spatial 是空间的|atypical=atypical means unusual, not about time=atypical 是非典型的;alternate=alternate means every other one, not about years=alternate 是交替的;detailed=detailed means with many facts, not about time order=detailed 是详细的;meaningful=meaningful means important, not time order=meaningful 是有意义的;incomplete=incomplete means not finished, not a part of the brain=incomplete 是不完整的|temporal order · temporal changes|*temporal* comes from Latin *tempus*, time|*temporal* 来自拉丁语 *tempus*（时间）
      meaningful|volunteering;an answer, not a list;a talk about the future|meaningful is important and clear; pointless has no purpose|meaningful 是有意义的；pointless 是无意义的|temporal=temporal means to do with time, not important=temporal 是时间的;atypical=atypical means unusual, not worth doing=atypical 是非典型的;alternate=alternate means every other one, not making sense=alternate 是交替的;quantifiable=quantifiable means measurable in numbers, not serious and important=quantifiable 是可量化的|a meaningful way · meaningful talk|*meaningful* has one *l*|*meaningful* 只有一个 *l*
      detailed|directions turn by turn;a thief's description;every feather|detailed has many facts; brief has few|detailed 是详细的；brief 是简短的|temporal=temporal means about time, not full of facts=temporal 是时间的;uncharacteristic=uncharacteristic means not typical of someone, not full of steps=uncharacteristic 是反常的;alternate=alternate means every other one, not full of facts=alternate 是交替的;incomplete=incomplete means not finished, but every feather is drawn=incomplete 是不完整的;verifiable=verifiable means able to be checked, not full of detail=verifiable 是可证实的|a detailed description · detailed directions|*detailed* comes from *detail*|*detailed* 来自 *detail*
      related|smoking and disease;sisters;questions after an article|related means connected; separate means not connected|related 是相关的；separate 是无关的|temporal=temporal means about time, not connected=temporal 是时间的;alternate=alternate means every other one, not connected=alternate 是交替的;atypical=atypical means unusual, and *atypical to her* isn't English=atypical 是非典型的;quantifiable=quantifiable means measurable, not in the same family=quantifiable 是可量化的;uncharacteristic=uncharacteristic means not typical of someone, not connected to an article=uncharacteristic 是反常的|related to · closely related|*related* comes from *relate*|*related* 来自 *relate*
      alternate|swimming days;a closed road;colored rows|alternate is every other one or another choice; every means each one|alternate 是隔一个的、备选的；every 是每一个|related=related means connected, not every other one=related 是相关的;detailed=detailed means with many facts, not every other day=detailed 是详细的;atypical=atypical means unusual, not another choice=atypical 是非典型的;incomplete=incomplete means not finished, not another way=incomplete 是不完整的;meaningful=meaningful means important, not taking turns=meaningful 是有意义的|on alternate days · an alternate route|*alternate* as an adjective is AWL · ter · nit|形容词 *alternate* 读 AWL · ter · nit
      atypical|snow in May;cells in a test;a hot winter|atypical is unusual; typical is usual|atypical 是非典型的；typical 是典型的|temporal=temporal means about time, not unusual=temporal 是时间的;related=related means connected, not unusual=related 是相关的;meaningful=meaningful means important, not unusual=meaningful 是有意义的;verifiable=verifiable means able to be checked, not unusual for a town=verifiable 是可证实的;detailed=detailed means full of facts, not unusual=detailed 是详细的|atypical for · atypical cells|*atypical* is *a-*, not, plus *typical*: ay · TIP · ih · kul|*atypical* 是 *a-*（不）加 *typical*
      uncharacteristic|Sam late;a mistake in a best subject;an angry cat|uncharacteristic is unusual for someone; typical is usual for them|uncharacteristic 是反常的；typical 是典型的|verifiable=verifiable means able to be checked, not unlike Sam=verifiable 是可证实的;temporal=temporal means about time, not unusual for someone=temporal 是时间的;alternate=alternate means every other one, not unusual=alternate 是交替的;quantifiable=quantifiable means measurable, not unusual for a cat=quantifiable 是可量化的;related=related means connected, not unusual=related 是相关的|uncharacteristic of · an uncharacteristic mistake|*uncharacteristic* is *un-* plus *characteristic*|*uncharacteristic* 是 *un-* 加 *characteristic*
      incomplete|homework;a puzzle;information for a decision|incomplete has parts missing; complete has everything|incomplete 是不完整的；complete 是完整的|verifiable=verifiable means able to be checked, not missing parts=verifiable 是可证实的;temporal=temporal means about time, not missing parts=temporal 是时间的;meaningful=meaningful means important, not missing a piece=meaningful 是有意义的;alternate=alternate means every other one, not missing parts=alternate 是交替的|incomplete information · still incomplete|*incomplete* is *in-* plus *complete*|*incomplete* 是 *in-* 加 *complete*
      verifiable|a news report;a story with no witness;science results|verifiable can be checked; doubtful may not be true|verifiable 是可证实的；doubtful 是可疑的|temporal=temporal means about time, not able to be checked=temporal 是时间的;alternate=alternate means every other one, not checkable=alternate 是交替的;incomplete=incomplete means not finished, and nobody else being there doesn't make it unfinished=incomplete 是不完整的;detailed=detailed means full of facts, and that doesn't depend on others being there=detailed 是详细的;uncharacteristic=uncharacteristic means unusual for someone, not checkable=uncharacteristic 是反常的|verifiable facts · not verifiable|*verifiable* changes *y* to *i*: VAIR · ih · fy · uh · bul|*verifiable* 把 *y* 改为 *i*
      quantifiable|running 5 km;happiness;saving energy|quantifiable can be measured in numbers; vague cannot be pinned down|quantifiable 是可量化的；vague 是模糊的|temporal=temporal means about time, not measurable in numbers=temporal 是时间的;related=related means connected, not measurable=related 是相关的;alternate=alternate means every other one, not measurable=alternate 是交替的;atypical=atypical means unusual, not shown in numbers=atypical 是非典型的|quantifiable goals · easily quantifiable|*quantifiable* changes *y* to *i*: KWON · tih · fy · uh · bul|*quantifiable* 把 *y* 改为 *i*
    `,
  },
});

/** topics are the word topics of the qualities of data. */
export const topics: readonly TopicDef[] = [qualities, describing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [qualities, describing].map((v) => v.batch);
