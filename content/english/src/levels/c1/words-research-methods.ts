// C1 words of research methods: how a study collects and checks its data, and how it works out, finds and sorts what
// it sees (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const collecting = vocabularyTopic({
  id: "c1-words-research-methods-1",
  title: t("Research Methods, 1", "研究方法（一）"),
  summary: t(
    "Collecting and checking data: questionnaire, protocol, observer and replication; to randomize, standardize and compute; reliability, accuracy and precision.",
    "收集和检验数据：问卷、规程、观察者和重复实验；随机化、标准化和计算；可靠性、准确性和精确度。",
  ),
  intro: t(
    "A study needs a method. A **questionnaire** asks many people the same questions, and a **protocol** sets the steps everyone must follow. An **observer** watches and records. To **randomize** is to let chance decide the groups, to **standardize** is to make everything the same, and to **compute** is to calculate. **Replication**, repeating a study, tests its **reliability**. **Accuracy** is being correct, and **precision** is being exact.",
    "研究需要方法。**questionnaire**（问卷）向许多人问同样的问题，**protocol**（规程）规定每个人都要遵循的步骤。**observer**（观察者）观察并记录。**randomize**（随机化）是让机会决定分组，**standardize**（标准化）是让一切保持一致，**compute**（计算）是算出结果。**replication**（重复实验）检验研究的 **reliability**（可靠性）。**accuracy**（准确性）是正确无误，**precision**（精确度）是精准细致。",
  ),
  prerequisites: ["c1-words-claims-and-proof-2", "b2-words-research-2"],
  words: [
    word(
      "questionnaire questionnaires",
      "a written list of questions that many people answer, used to collect information",
      "问卷；调查表",
      "Please fill in this {questionnaire} about school lunches.|observer replication | We sent a {questionnaire} to 200 families.|replication reliability | Question 5 of the {questionnaire} asks how often you read.|observer accuracy",
      "observer replication",
    ),
    word(
      "protocol protocols",
      "a set of rules for how something must be done, especially in science or at official events",
      "规程；协议；礼仪",
      "The lab has a strict {protocol} for handling chemicals.|questionnaire observer | Following safety {protocol}, everyone left the building during the fire drill.|accuracy replication | Every researcher must follow the same {protocol} so the results can be compared.|observer reliability",
      "questionnaire observer",
    ),
    word(
      "observer observers",
      "a person who watches carefully, often to record something or to check that it is fair",
      "观察者；观察员",
      "A careful {observer} noticed that the birds left before the storm.|protocol questionnaire | {Observers} watched the vote to make sure it was fair.|protocols questionnaires | In the study, an {observer} recorded how often each child spoke.|accuracy replication",
      "protocol questionnaire",
    ),
    word(
      "replication replications",
      "repeating a study or an experiment to see if the same results come out; making an exact copy",
      "重复（实验）；复制",
      "Without {replication} by other labs, a result may be a lucky accident.|questionnaire observer | The {replication} of the experiment gave the same result.|reliability observer | Cells grow by {replication} of their DNA.|questionnaire protocol",
      "questionnaire observer",
    ),
    word(
      "randomize randomizes randomized randomise",
      "to put things or people in an order or in groups decided only by chance",
      "使随机化；随机分配",
      "Shuffle the cards to {randomize} their order.|standardize compute | Researchers {randomize} who gets the new medicine, so that luck alone decides.|standardize compute | The app {randomizes} the songs so you never hear them in the same order.|standardizes computes",
      "standardize compute",
    ),
    word(
      "standardize standardizes standardise",
      "to make things the same, following one rule, size or method",
      "使标准化；统一",
      "Our school wants to {standardize} its uniforms so every student wears the same.|randomize compute | Phone makers agreed to {standardize} chargers so one fits all phones.|randomize compute | Many countries {standardize} their exams so that results from different schools can be compared.|randomize compute",
      "randomize compute",
    ),
    word(
      "compute computes computed",
      "to calculate an answer or an amount, often with a computer",
      "计算；估算",
      "The machine can {compute} the answer in less than a second.|randomize standardize | Every year we {compute} the average height of the class.|randomize standardize | The app {computes} how many steps you walk each day.|randomizes standardizes",
      "randomize standardize",
    ),
    word(
      "reliability",
      "how far something can be trusted to work well or to give the same result each time",
      "可靠性；可信度",
      "The {reliability} of this old car is poor: it breaks down every month.|precision replication | Customers choose this brand for its {reliability}: it hardly ever breaks.|replication questionnaire | Train companies are judged on the {reliability} of their timetables.|replication observer",
      "precision replication",
    ),
    word(
      "accuracy",
      "the quality of being correct and true, without mistakes",
      "准确性；精确度",
      "Check the {accuracy} of your answers before you hand them in.|observer protocol | Weather forecasts have improved in {accuracy}.|replication questionnaire | She threw the ball with great {accuracy} and hit the target.|questionnaire replication",
      "observer protocol",
      "precision",
    ),
    word(
      "precision",
      "the quality of being very exact, careful and detailed",
      "精确；精密；严谨",
      "Surgeons must work with great {precision}.|questionnaire observer | A watch needs {precision} parts to keep good time.|questionnaire replication | Measure the wood with {precision}, or the shelf will not fit.|replication observer",
      "questionnaire observer",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *questionnaire* asks many people questions, a *protocol* fixes the steps, an *observer* watches, and *replication* repeats a study to test it.",
        "*questionnaire* 向许多人提问，*protocol* 规定步骤，*observer* 负责观察，*replication* 重复研究以检验它。",
      ),
      meaning: t(
        "To *randomize* lets chance decide, to *standardize* makes things the same, and to *compute* is to calculate. *Reliability* is being dependable, *accuracy* being correct, and *precision* being exact.",
        "*randomize* 是让机会决定，*standardize* 是使统一，*compute* 是计算。*reliability* 是可靠，*accuracy* 是正确，*precision* 是精确。",
      ),
      spell: t(
        "*Questionnaire* has double n; *randomize* and *standardize* are also spelled *randomise* and *standardise*; *accuracy* has double c.",
        "*questionnaire* 有两个 n；*randomize* 和 *standardize* 也拼作 *randomise* 和 *standardise*；*accuracy* 有两个 c。",
      ),
    },
    notes: `
      questionnaire|school lunches;200 families;how often you read|a questionnaire is a written list of questions; an interview asks them face to face|questionnaire 是问卷；interview 是面谈|observer=an observer is a person who watches, and you can't fill in a person=observer 是观察者;replication=a replication repeats a study, not a form you fill in=replication 是重复实验;reliability=reliability is how dependable something is, and you can't send it to families=reliability 是可靠性;accuracy=accuracy is being correct, and it has no question 5=accuracy 是准确性|fill in a questionnaire · a questionnaire about|*questionnaire* has double n: kwes · chuh · NAIR|*questionnaire* 有两个 n
      protocol|handling chemicals;a fire drill;results to compare|a protocol is a set of steps to follow; a habit is what you usually do|protocol 是规程；habit 是习惯|questionnaire=a questionnaire is a list of questions, not rules for chemicals=questionnaire 是问卷;observer=an observer is a person, not a set of rules=observer 是观察者;accuracy=accuracy is being correct, and *safety accuracy* isn't English=accuracy 是准确性;replication=*safety replication* isn't English=replication 是重复实验;reliability=reliability is being dependable, not the steps everyone follows=reliability 是可靠性|follow the protocol · safety protocol|*protocol* ends in *-col*: PROH · tuh · kol|*protocol* 以 *-col* 结尾
      observer|birds before a storm;watching a vote;a child speaking in a study|an observer watches and notes; a participant takes part|observer 是观察者；participant 是参与者|protocol/protocols=a protocol is a set of rules, and rules can't notice birds or watch a vote=protocol 是规程;questionnaire/questionnaires=a questionnaire is a list of questions, and it can't watch anything=questionnaire 是问卷;accuracy=accuracy is being correct, and *an accuracy recorded* isn't English=accuracy 是准确性;replication=a replication is a repeat of a study, not a person who records=replication 是重复实验|a careful observer · an observer of|*observer* comes from *observe*|*observer* 来自 *observe*
      replication|other labs;an experiment repeated;DNA in cells|replication is repeating a study or copying exactly; originality is being new|replication 是重复、复制；originality 是原创|questionnaire=a questionnaire is a list of questions, and *without questionnaire by other labs* isn't English=questionnaire 是问卷;observer=an observer is a person, not the repeating of an experiment=observer 是观察者;reliability=reliability is dependability, and *the reliability of the experiment gave a result* isn't English=reliability 是可靠性;protocol=a protocol is a set of rules, not how DNA is copied=protocol 是规程|replication of results · DNA replication|*replication* comes from *replicate*|*replication* 来自 *replicate*
      randomize|shuffled cards;who gets a medicine;songs in a new order|to randomize is to let chance decide the order; to sort is to put in a planned order|randomize 是随机化；sort 是排序|standardize/standardizes=to standardize is to make things the same, but shuffling mixes them=standardize 是标准化;compute/computes=to compute is to calculate, not to mix up by chance=compute 是计算|randomize the order · randomized trial|American *-ize*, British also *-ise*|美式 *-ize*，英式也作 *-ise*
      standardize|school uniforms;phone chargers;exams to compare|to standardize is to make things the same; to vary is to make them different|standardize 是标准化；vary 是变化|randomize=to randomize is to let chance decide, not to make everything the same=randomize 是随机化;compute=to compute is to calculate, not to make uniforms or exams the same=compute 是计算|standardize exams · standardize chargers|American *-ize*, British also *-ise*: STAN · der · dyze|美式 *-ize*，英式也作 *-ise*
      compute|a machine's answer;the class's average height;steps each day|to compute is to calculate; to guess is to say without working out|compute 是计算；guess 是猜|randomize/randomizes=to randomize is to mix by chance, not to find an answer=randomize 是随机化;standardize/standardizes=to standardize is to make things the same, not to work out a number=standardize 是标准化|compute the average · compute a result|*compute* gives *computer* and *computation*|*compute* 派生 *computer* 和 *computation*
      reliability|an old car breaking down;a brand that hardly breaks;train timetables|reliability is how much something can be trusted; validity is whether it measures the right thing|reliability 是可靠性；validity 是有效性|precision=precision is being exact, and a car breaking down is about trust, not exactness=precision 是精确;replication=replication is repeating a study, not how often a product breaks=replication 是重复实验;questionnaire=a questionnaire is a list of questions, not a reason to buy a brand=questionnaire 是问卷;observer=an observer is a person, and *the observer of their timetables* isn't the point=observer 是观察者|the reliability of · high reliability|*reliability* comes from *reliable*: the e becomes i|*reliability* 来自 *reliable*
      accuracy|checking answers;weather forecasts;hitting a target|accuracy is being correct; error is being wrong|accuracy 是准确性；error 是错误|observer=an observer is a person, and *the observer of your answers* isn't the meaning=observer 是观察者;protocol=a protocol is a set of rules, not how correct answers are=protocol 是规程;replication=*improved in replication* isn't English=replication 是重复实验;questionnaire=*threw with great questionnaire* isn't English=questionnaire 是问卷|with accuracy · the accuracy of|*accuracy* has double c: AK · yur · uh · see|*accuracy* 有两个 c
      precision|surgeons;watch parts;measuring wood|precision is being very exact; roughness is being only approximate|precision 是精确；roughness 是粗略|questionnaire=a questionnaire is a list of questions, and *work with great questionnaire* isn't English=questionnaire 是问卷;observer=an observer is a person who watches, not a quality of careful work=observer 是观察者;replication=*replication parts* isn't how we say very exact parts=replication 是重复实验|with precision · precision tools|*precision* comes from *precise*: prih · SIZH · un|*precision* 来自 *precise*
    `,
  },
});

const working = vocabularyTopic({
  id: "c1-words-research-methods-2",
  title: t("Research Methods, 2", "研究方法（二）"),
  summary: t(
    "Working out, finding and sorting: estimation, approximation, calculation, computation, identification, detection, classification, categorization, exactness; diagnostic.",
    "推算、发现和归类：估计、近似值、计算、运算、识别、检测、分类、归类和精确；诊断的。",
  ),
  intro: t(
    "Researchers work things out. An **estimation** is a careful guess, and an **approximation** is close but not exact; **exactness** is being exactly right. A **calculation** works out an amount, and **computation** is calculation, often by a computer. **Identification** finds out who or what something is, and **detection** notices what is hard to see. **Classification** and **categorization** put things into groups, and a **diagnostic** test shows what is wrong.",
    "研究者要推算结果。**estimation**（估计）是有根据的猜测，**approximation**（近似值）接近但不精确；**exactness**（精确）是完全正确。**calculation**（计算）算出数量，**computation**（运算）也是计算，常由计算机完成。**identification**（识别）查明是谁或是什么，**detection**（检测）发现不易看到的东西。**classification**（分类）和 **categorization**（归类）把事物分组，**diagnostic**（诊断的）测试找出问题所在。",
  ),
  prerequisites: ["c1-words-research-methods-1"],
  words: [
    word(
      "estimation estimations",
      "a rough calculation or a careful judgment of a size, value or amount",
      "估计；估算",
      "By my {estimation}, the trip will take three hours.|classification detection | Good {estimation} helps you check whether an answer is sensible.|identification categorization | The children made an {estimation} of how many sweets were in the jar.|identification exactness",
      "classification detection",
      "approximation",
    ),
    word(
      "approximation approximations",
      "a number or an idea that is close to the correct one but not exact",
      "近似值；近似",
      "3.14 is an {approximation} of pi.|identification exactness | The map is only an {approximation} of the real coastline.|identification exactness | Twenty minutes is a rough {approximation}; it might take longer.|detection classification",
      "identification exactness",
    ),
    word(
      "calculation calculations",
      "the act or result of working out an amount with numbers",
      "计算；计算结果",
      "Show every step of your {calculation}.|detection identification | By my {calculations}, we have enough money for the trip.|detections classifications | A small mistake in the {calculation} made the bridge model fall.|detection categorization",
      "detection identification",
      "computation",
    ),
    word(
      "computation computations",
      "calculation, especially done by a computer",
      "计算；运算",
      "Modern weather forecasts need huge amounts of {computation}.|identification exactness | The {computation} took the computer only a second.|identification exactness | Early computers were built for {computation}, not for games.|categorization detection",
      "identification exactness",
    ),
    word(
      "identification",
      "recognizing who or what someone or something is; a document that shows who you are",
      "识别；鉴定；身份证明",
      "You need some {identification}, such as a student card, to borrow books.|computation estimation | The {identification} of the bird was easy because of its red head.|computation estimation | Fingerprints allow quick {identification} of a person.|computation approximation",
      "computation estimation",
    ),
    word(
      "detection",
      "noticing or discovering something that is hard to see or find",
      "察觉；检测；发现",
      "Early {detection} of the illness makes treatment easier.|computation estimation | Smoke {detection} systems warn us of fire.|computation classification | The tiny crack escaped {detection} until the bridge was checked.|computation approximation",
      "computation estimation",
    ),
    word(
      "classification classifications",
      "putting things into groups according to their type; one of these groups",
      "分类；类别",
      "The {classification} of animals into mammals, birds and fish helps scientists.|detection computation | Libraries use a {classification} system to arrange books by subject.|detection computation | Each plant gets a {classification} based on the shape of its leaves.|detection estimation",
      "detection computation",
      "categorization",
    ),
    word(
      "categorization categorizations categorisation",
      "putting things into categories, or groups of a similar kind",
      "归类；分类",
      "The {categorization} of words into nouns and verbs comes early in grammar.|detection computation | Simple {categorization} by color made the toys easy to tidy.|detection estimation | Some things resist neat {categorization}: is a tomato a fruit or a vegetable?|detection estimation",
      "detection computation",
    ),
    word(
      "exactness",
      "the quality of being exactly correct in every detail",
      "精确；准确",
      "The {exactness} of the clock surprised us: it was right to the second.|detection identification | Her drawings of insects were copied with great {exactness}.|detection estimation | Science needs {exactness}, not guesses.|approximation estimation",
      "detection identification",
    ),
    word(
      "diagnostic",
      "used to find out what is wrong or what someone needs",
      "诊断的；诊断性的",
      "The garage ran a {diagnostic} test on the car's engine.|exactness approximation | A short {diagnostic} quiz shows which topics you need to study.|estimation detection | The doctor ordered {diagnostic} tests to find the cause of the pain.|computation classification",
      "exactness approximation",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "An *estimation* and an *approximation* are close but not exact; *exactness* is exactly right. A *calculation* or *computation* works out numbers; a *diagnostic* test finds what is wrong.",
        "*estimation* 和 *approximation* 接近但不精确；*exactness* 是完全正确。*calculation* 或 *computation* 计算数字；*diagnostic* 测试找出问题。",
      ),
      meaning: t(
        "*Identification* finds out who or what; *detection* notices what is hidden; *classification* and *categorization* sort things into groups.",
        "*identification* 查明是谁或是什么；*detection* 发现隐藏的东西；*classification* 和 *categorization* 把事物分组。",
      ),
      spell: t(
        "*Categorization* is also spelled *categorisation*; *approximation* has double p; *diagnostic* ends in *-ic*.",
        "*categorization* 也拼作 *categorisation*；*approximation* 有两个 p；*diagnostic* 以 *-ic* 结尾。",
      ),
    },
    notes: `
      estimation|a three-hour trip;checking an answer;sweets in a jar|an estimation is a careful guess at an amount; a measurement finds it exactly|estimation 是估计；measurement 是测量|classification=classification sorts into groups, and *by my classification, the trip will take* isn't the meaning=classification 是分类;detection=detection is noticing something hidden, not judging how long a trip takes=detection 是检测;identification=identification is finding who or what, not guessing an amount=identification 是识别;categorization=categorization sorts things, and it doesn't check whether an answer is sensible=categorization 是归类;exactness=exactness is being exactly right, the opposite of a guess about sweets=exactness 是精确|by my estimation · make an estimation|*estimation* comes from *estimate*|*estimation* 来自 *estimate*
      approximation|3.14 and pi;a map of a coastline;twenty minutes|an approximation is close but not exact; the exact value is precisely right|approximation 是近似值；exact value 是精确值|identification=identification is finding who or what something is, not a near number=identification 是识别;exactness=exactness is being exactly right, but 3.14 is not exactly pi=exactness 是精确;detection=detection is noticing something hidden, not a rough time=detection 是检测;classification=classification sorts into groups, not a rough time=classification 是分类|a rough approximation · an approximation of|*approximation* has double p: uh · prok · sih · MAY · shun|*approximation* 有两个 p
      calculation|steps in maths;enough money for a trip;a bridge model|a calculation works out an amount with numbers; a guess does not work it out|calculation 是计算；guess 是猜测|detection/detections=detection is noticing something hidden, not working out numbers=detection 是检测;identification=identification is finding who or what something is, not steps of maths=identification 是识别;classifications=classifications are groups, and groups don't show how much money you have=classification 是分类;categorization=categorization sorts into groups, and a sorting mistake wouldn't make a model fall=categorization 是归类|by my calculations · a quick calculation|*calculation* comes from *calculate*|*calculation* 来自 *calculate*
      computation|weather forecasts;a computer in a second;early computers|computation is calculating, often by computer; intuition is knowing without calculating|computation 是计算、运算；intuition 是直觉|identification=identification is finding who or what something is, not huge calculations=identification 是识别;exactness=exactness is a quality of being right, not something a computer does=exactness 是精确;categorization=categorization is sorting into groups, not what early computers were built for=categorization 是归类;detection=detection is noticing something hidden, not calculating=detection 是检测|amounts of computation · fast computation|*computation* comes from *compute*|*computation* 来自 *compute*
      identification|a student card;a bird with a red head;fingerprints|identification finds out who or what; description says what it is like|identification 是识别、身份证明；description 是描述|computation=computation is calculating, and a student card is not a calculation=computation 是计算;estimation=an estimation is a rough guess, but the red head made the bird easy to name=estimation 是估计;approximation=an approximation is a near number, not finding out who someone is=approximation 是近似值|identification of · a form of identification|*identification* comes from *identify*: the y becomes i|*identification* 来自 *identify*
      detection|an early illness;smoke systems;a tiny crack|detection is noticing something hidden; prevention stops it happening|detection 是检测；prevention 是预防|computation=computation is calculating, and calculating does not find an illness=computation 是计算;estimation=an estimation is a guess at an amount, not noticing an illness=estimation 是估计;classification=*smoke classification systems* don't warn of fire=classification 是分类;approximation=*escaped approximation* isn't English=approximation 是近似值|early detection · escape detection|*detection* comes from *detect*|*detection* 来自 *detect*
      classification|animals into mammals and birds;library books;plant leaves|classification puts things into groups by type; a list just names them one after another|classification 是分类；list 是清单|detection=detection is noticing something hidden, not sorting animals into groups=detection 是检测;computation=computation is calculating, not arranging books by subject=computation 是计算;estimation=an estimation is a guess at an amount, not a group by leaf shape=estimation 是估计|a classification system · the classification of|*classification* comes from *classify*: the y becomes i|*classification* 来自 *classify*
      categorization|nouns and verbs;toys by color;a tomato|categorization puts things into categories; mixing puts them together without order|categorization 是归类；mixing 是混合|detection=detection is noticing something hidden, not sorting words=detection 是检测;computation=computation is calculating, not putting words into groups=computation 是计算;estimation=an estimation is a guess at an amount, not sorting toys or tomatoes=estimation 是估计|resist categorization · categorization of|American *-ization*, British also *-isation*|美式 *-ization*，英式也作 *-isation*
      exactness|a clock right to the second;insect drawings;science and guesses|exactness is being exactly right; vagueness is being unclear|exactness 是精确；vagueness 是模糊|detection=detection is noticing something hidden, and a clock's rightness is not noticed but measured=detection 是检测;identification=identification is finding who or what, not being right to the second=identification 是识别;estimation=an estimation is itself a kind of guess, so it can't be set against guesses=estimation 是估计;approximation=an approximation is close but not exact, which is what *not guesses* rules out=approximation 是近似值|with exactness · the exactness of|*exactness* is *exact* plus *-ness*|*exactness* 是 *exact* 加 *-ness*
      diagnostic|a car's engine;a quiz on topics;tests for pain|diagnostic means used to find what is wrong; preventive means used to stop it happening|diagnostic 是诊断的；preventive 是预防的|exactness=exactness is a noun, and *an exactness test* isn't English=exactness 是精确;approximation=*an approximation test* isn't English=approximation 是近似值;estimation=*an estimation quiz* doesn't show which topics you need=estimation 是估计;detection=*a detection quiz* isn't the phrase=detection 是检测;computation=*computation tests* don't find the cause of pain=computation 是计算;classification=classification sorts things into groups, and sorting does not explain pain=classification 是分类|a diagnostic test · diagnostic tools|*diagnostic* is dy · ug · NOS · tik|*diagnostic* 读 dy · ug · NOS · tik
    `,
  },
});

/** topics are the word topics of research methods. */
export const topics: readonly TopicDef[] = [collecting, working].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [collecting, working].map((v) => v.batch);
