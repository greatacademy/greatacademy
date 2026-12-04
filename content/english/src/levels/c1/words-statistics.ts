// C1 words of statistics: how data are spread, split and shown, and the signs that link and predict
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const spread = vocabularyTopic({
  id: "c1-words-statistics-1",
  title: t("Statistics, 1", "统计（一）"),
  summary: t(
    "Data and their spread: dataset, subset, variance, variability, regression, residual, prevalence, occurrence, quartile and histogram.",
    "数据及其分布：数据集、子集、方差、变化程度、回归、残差、流行程度、发生、四分位数和直方图。",
  ),
  intro: t(
    "Statistics makes sense of numbers. A **dataset** is a collection of data, and a **subset** is a smaller group inside it. **Variance** and **variability** show how spread out or changeable the values are. **Regression** finds how one thing changes with another, and a **residual** is how far a real value is from the predicted one. **Prevalence** is how common something is, and an **occurrence** is one time it happens. A **quartile** is one quarter of the ordered data, and a **histogram** shows them as bars.",
    "统计让数字变得有意义。**dataset**（数据集）是一组数据，**subset**（子集）是其中较小的一组。**variance**（方差）和 **variability**（变化程度）显示数值有多分散或多变。**regression**（回归）找出一件事如何随另一件事变化，**residual**（残差）是实际值与预测值的差距。**prevalence**（流行程度）是某事物有多普遍，**occurrence**（发生）是它出现的一次。**quartile**（四分位数）是排好序的数据的四分之一，**histogram**（直方图）用柱子显示数据。",
  ),
  prerequisites: ["c1-words-research-methods-2", "b2-words-charts-ranks-and-stages"],
  words: [
    word(
      "dataset datasets",
      "a collection of data, usually kept on a computer and used for a study",
      "数据集",
      "The scientists shared their {dataset} so others could check it.|variability prevalence | This {dataset} has temperatures from every day since 1950.|quartile residual | Clean the {dataset} by removing the empty rows.|prevalence occurrence",
      "variability prevalence",
    ),
    word(
      "subset subsets",
      "a smaller group of things or people taken from a larger group",
      "子集；分组",
      "The even numbers are a {subset} of the whole numbers.|histogram residual | Only a small {subset} of the students took part in the survey.|histogram variance | Choose a {subset} of the photos for the class website.|variance histogram",
      "histogram residual",
    ),
    word(
      "variance variances",
      "the amount by which things differ; in statistics, a measure of how spread out numbers are",
      "差异；方差",
      "There is little {variance} in the prices: every shop charges about the same.|histogram subset | To find the {variance}, square each difference from the mean and take the average.|histogram dataset | A high {variance} means the scores are widely spread out.|quartile histogram",
      "histogram subset",
      "variability",
    ),
    word(
      "variability",
      "how much something changes or differs from time to time or from case to case",
      "可变性；变化程度",
      "The {variability} of the weather makes farming hard.|occurrence subset | There is great {variability} in how fast children learn to read.|prevalence histogram | Wind power has high {variability}: some days it gives a lot, and some days little.|prevalence residual",
      "occurrence subset",
    ),
    word(
      "regression regressions",
      "a way of finding how one quantity changes with another; a return to an earlier, worse state",
      "回归；倒退",
      "We used {regression} to see how study time relates to test scores.|prevalence occurrence | After a good start, there was a {regression} to old habits.|subset quartile | The {regression} line on the graph slopes upward.|prevalence subset",
      "prevalence occurrence",
    ),
    word(
      "residual residuals",
      "the difference between a real value and the value a model predicted; an amount left over",
      "残差；剩余部分",
      "Each {residual} shows how far a point is from the line.|prevalence occurrence | A large {residual} means the prediction was far from the real value.|histogram subset | The {residuals} should add up to almost zero.|histograms quartiles",
      "prevalence occurrence",
    ),
    word(
      "prevalence",
      "how common something is in a place or a group at a particular time",
      "流行程度；普遍",
      "The {prevalence} of short sight is rising among children.|subset residual | A survey measured the {prevalence} of smartphones in homes.|histogram quartile | The {prevalence} of colds was higher in winter.|residual subset",
      "subset residual",
    ),
    word(
      "occurrence occurrences",
      "something that happens; the fact of something happening",
      "发生；事件；出现",
      "Snow in April is a rare {occurrence} here.|subset histogram | Power cuts are a daily {occurrence} in some places.|quartile residual | We counted every {occurrence} of the word the in the text.|variance histogram",
      "subset histogram",
    ),
    word(
      "quartile quartiles",
      "one of four equal groups into which a set of ordered data can be divided",
      "四分位数；四分之一组",
      "Her score was in the top {quartile} of the class.|histogram variability | The data were split into four {quartiles}.|histograms residuals | The lower {quartile} is the value a quarter of the way up the ordered list.|dataset prevalence",
      "histogram variability",
    ),
    word(
      "histogram histograms",
      "a chart of bars that shows how often values fall into each range",
      "直方图",
      "The {histogram} shows how many students are in each height range.|quartile prevalence | Draw a {histogram} of the test scores.|variance prevalence | Each bar of the {histogram} covers five years of age.|subset residual",
      "quartile prevalence",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *dataset* holds the data and a *subset* is part of it; *variance* and *variability* measure spread; *regression* links two quantities, and a *residual* is the gap from the prediction.",
        "*dataset* 是全部数据，*subset* 是其中一部分；*variance* 和 *variability* 衡量分散程度；*regression* 连接两个量，*residual* 是与预测的差距。",
      ),
      meaning: t(
        "*Prevalence* is how common something is, an *occurrence* is one time it happens, a *quartile* is a quarter of ordered data, and a *histogram* is a bar chart of ranges.",
        "*prevalence* 是普遍程度，*occurrence* 是一次发生，*quartile* 是有序数据的四分之一，*histogram* 是分段的柱状图。",
      ),
      spell: t(
        "*Occurrence* has double c and double r; *prevalence* ends in *-ence*; *quartile* starts like *quarter*.",
        "*occurrence* 有两个 c、两个 r；*prevalence* 以 *-ence* 结尾；*quartile* 开头像 *quarter*。",
      ),
    },
    notes: `
      dataset|data shared to be checked;daily temperatures since 1950;empty rows|a dataset is a collection of data; a result is what you find from it|dataset 是数据集；result 是结果|variability=variability is how much things change, and you can't share it for others to check=variability 是变化程度;prevalence=prevalence is how common something is, not a collection of numbers=prevalence 是流行程度;quartile=a quartile is a quarter of the data, not a whole collection since 1950=quartile 是四分位数;residual=a residual is one gap from a prediction, not a store of temperatures=residual 是残差;occurrence=an occurrence is one event, and it has no rows to clean=occurrence 是发生|a large dataset · share a dataset|*dataset* is one word: *data* plus *set*|*dataset* 是一个词
      subset|even and whole numbers;students in a survey;photos for a website|a subset is a smaller group inside a larger one; the whole set is all of them|subset 是子集；whole set 是全集|histogram=a histogram is a bar chart, not a group of numbers=histogram 是直方图;residual=a residual is a gap from a prediction, not part of a group=residual 是残差;variance=variance is how spread out numbers are, not a group of students or photos=variance 是方差|a subset of · a small subset|*subset* is *sub-* plus *set*|*subset* 是 *sub-* 加 *set*
      variance|prices in shops;squaring differences;widely spread scores|variance measures how spread out values are; the mean is their average|variance 是方差、差异；mean 是平均数|histogram=a histogram is a chart, and *little histogram in the prices* isn't English=histogram 是直方图;subset=a subset is a smaller group, not how much prices differ=subset 是子集;dataset=a dataset is a collection of data, not something you find by squaring differences=dataset 是数据集;quartile=a quartile is a quarter of the data, not how widely spread they are=quartile 是四分位数|little variance · the variance of|*variance* comes from *vary*: VAIR · ee · unce|*variance* 来自 *vary*
      variability|weather and farming;children learning to read;wind power|variability is how much something changes; stability is staying the same|variability 是变化程度；stability 是稳定|occurrence=an occurrence is one event, not how changeable weather is=occurrence 是发生;subset=a subset is a smaller group, not how much things change=subset 是子集;prevalence=prevalence is how common something is, not how much speeds differ=prevalence 是流行程度;histogram=*great histogram in how fast* isn't English=histogram 是直方图;residual=a residual is a gap from a prediction, not how wind changes from day to day=residual 是残差|high variability · natural variability|*variability* comes from *variable*: the e becomes i|*variability* 来自 *variable*
      regression|study time and scores;old habits;a line on a graph|regression finds how one thing changes with another or means going back; progress means going forward|regression 是回归、倒退；progress 是进步|prevalence=prevalence is how common something is, not a way to link study time to scores=prevalence 是流行程度;occurrence=an occurrence is one event, not a method of finding a link=occurrence 是发生;subset=a subset is a smaller group, and *a subset to old habits* isn't English=subset 是子集;quartile=*a quartile to old habits* isn't English=quartile 是四分位数|a regression line · regression analysis|*regression* has double s: rih · GRESH · un|*regression* 有两个 s
      residual|a point and a line;a prediction far off;adding to almost zero|a residual is the gap between a real and a predicted value; a prediction is the value expected|residual 是残差；prediction 是预测|prevalence=prevalence is how common something is, not one point's distance from a line=prevalence 是流行程度;occurrence=an occurrence is one event, not a distance=occurrence 是发生;histogram/histograms=a histogram is a bar chart, and charts do not add up to zero=histogram 是直方图;subset=a subset is a smaller group, not a gap from a prediction=subset 是子集;quartiles=quartiles are quarters of the data, and they don't add up to zero=quartile 是四分位数|a large residual · plot the residuals|*residual* comes from *residue*: rih · ZIJ · oo · ul|*residual* 与 *residue* 同源
      prevalence|short sight among children;smartphones in homes;colds in winter|prevalence is how common something is; rarity is being uncommon|prevalence 是流行程度；rarity 是罕见|subset=a subset is a smaller group, and *the subset of short sight is rising* isn't English=subset 是子集;residual=a residual is a gap from a prediction, not how common colds are=residual 是残差;histogram=a histogram is a chart, and a survey measures how common phones are=histogram 是直方图;quartile=a quartile is a quarter of the data, not how common phones are=quartile 是四分位数|the prevalence of · high prevalence|*prevalence* ends in *-ence*: PREV · uh · lunce|*prevalence* 以 *-ence* 结尾
      occurrence|snow in April;daily power cuts;a word in a text|an occurrence is one time something happens; a habit is something done often|occurrence 是发生、事件；habit 是习惯|subset=a subset is a smaller group, not an event like snow=subset 是子集;histogram=a histogram is a chart, and you can't count every histogram of a word=histogram 是直方图;quartile=a quartile is a quarter of the data, not a power cut=quartile 是四分位数;residual=a residual is a gap from a prediction, not a daily event=residual 是残差;variance=variance is how spread out numbers are, not one use of a word=variance 是方差|a rare occurrence · a common occurrence|*occurrence* has double c and double r|*occurrence* 有两个 c、两个 r
      quartile|the top of the class;data in four parts;a quarter of the way up|a quartile is one quarter of ordered data; the median is the middle value|quartile 是四分位数；median 是中位数|histogram/histograms=a histogram is a bar chart, and *the top histogram of the class* isn't English=histogram 是直方图;variability=variability is how much things change, and *the top variability* isn't English=variability 是变化程度;residuals=residuals are gaps from a prediction, not four equal parts=residual 是残差;dataset=a dataset is all the data, not a value a quarter of the way up=dataset 是数据集;prevalence=prevalence is how common something is, not a point in a list=prevalence 是流行程度|the top quartile · the lower quartile|*quartile* starts like *quarter*: KWOR · tile|*quartile* 开头像 *quarter*
      histogram|height ranges;test scores;bars of five years|a histogram shows ranges of values as touching bars; a pie chart shows parts of a whole as slices|histogram 是直方图；pie chart 是饼图|quartile=a quartile is a quarter of the data, not a chart that shows every range=quartile 是四分位数;prevalence=prevalence is how common something is, and you can't draw it as a picture of scores=prevalence 是流行程度;variance=variance is a single measure of spread, not a chart you draw=variance 是方差;subset=a subset is a smaller group, and it has no bars=subset 是子集;residual=a residual is a gap from a prediction, and it has no bars=residual 是残差|draw a histogram · bars of a histogram|*histogram* ends in *-gram*, like *diagram*|*histogram* 以 *-gram* 结尾，像 *diagram*
    `,
  },
});

const signs = vocabularyTopic({
  id: "c1-words-statistics-2",
  title: t("Statistics, 2", "统计（二）"),
  summary: t(
    "Links and predictions: to correlate; indicator, predictor and marker; predictive, predictable, cumulative, proportional and skewed.",
    "关联与预测：相关；指标、预测因素和标志；预测的、可预测的、累积的、成比例的和偏斜的。",
  ),
  intro: t(
    "Data can point ahead. Two things **correlate** when they change together. An **indicator** or a **marker** is a sign of something, and a **predictor** helps tell what will happen. **Predictive** text guesses your next word, and a **predictable** ending is one you expected. A **cumulative** total keeps adding up, a **proportional** share grows with the whole, and **skewed** results lean too far one way.",
    "数据可以指向未来。两件事一起变化时，它们 **correlate**（相关）。**indicator**（指标）或 **marker**（标志）是某事的迹象，**predictor**（预测因素）帮助判断将要发生什么。**predictive**（预测的）输入法猜你的下一个词，**predictable**（可预测的）结局是你预料到的。**cumulative**（累积的）总数不断累加，**proportional**（成比例的）份额随总量增长，**skewed**（偏斜的）结果偏向一边。",
  ),
  prerequisites: ["c1-words-statistics-1", "b2-words-prediction"],
  words: [
    word(
      "correlate correlates correlated",
      "to be connected so that when one thing changes, the other changes too",
      "相关；关联",
      "Height {correlates} with shoe size: taller people tend to have bigger feet.|skewed proportional | Sleep and good marks are closely {correlated}.|skewed cumulative | Does screen time {correlate} with mood?|indicator predictor",
      "skewed proportional",
    ),
    word(
      "indicator indicators",
      "a sign or a measure that shows the state or level of something",
      "指标；迹象；指示器",
      "Dark clouds are a good {indicator} of rain.|skewed cumulative | The fuel {indicator} on the dashboard shows the tank is almost empty.|predictor correlate | Attendance is one {indicator} of how happy students are at school.|cumulative proportional",
      "skewed cumulative",
      "marker predictor",
    ),
    word(
      "predictor predictors",
      "something that can be used to say what will happen",
      "预测因素；预测指标",
      "Past grades are a strong {predictor} of future success.|skewed cumulative | Is age a good {predictor} of how fast someone runs?|cumulative skewed | The best {predictor} of tomorrow's weather is often today's weather.|cumulative proportional",
      "skewed cumulative",
      "marker",
    ),
    word(
      "marker markers",
      "a sign that shows that something exists or where something is; a pen with a thick tip",
      "标志；记号；记号笔",
      "Write your name with a black {marker}.|predictor indicator | The stone is a {marker} that shows where the old road ran.|predictor correlate | A high temperature is a {marker} of infection.|cumulative proportional",
      "predictor indicator",
    ),
    word(
      "predictive",
      "able to show or tell what will happen",
      "预测的；预言性的",
      "Your phone's {predictive} text guesses the next word you will type.|cumulative skewed | The model has strong {predictive} power: it guessed most results correctly.|skewed proportional | {Predictive} tests can show who might become ill in the future.|cumulative skewed",
      "cumulative skewed",
    ),
    word(
      "predictable",
      "happening in a way that you expect",
      "可预测的；意料之中的",
      "The ending of the film was so {predictable} that I guessed it at the start.|cumulative proportional | Babies like a {predictable} routine.|cumulative skewed | Tides are {predictable}: we know when they will come years ahead.|skewed cumulative",
      "cumulative proportional",
    ),
    word(
      "cumulative",
      "increasing by adding one amount to another over time",
      "累积的；渐增的",
      "The {cumulative} effect of small savings can be large.|predictable skewed | Your final mark is {cumulative}: every test this year counts.|predictable skewed | The chart shows the {cumulative} number of visitors since opening day.|predictable proportional",
      "predictable skewed",
    ),
    word(
      "proportional",
      "staying the same in relation to something else, so that one grows as the other grows",
      "成比例的；相称的",
      "Your pay is {proportional} to the hours you work.|predictable skewed | The size of each slice is {proportional} to its share of the total.|cumulative predictable | A punishment should be {proportional} to the mistake.|cumulative predictive",
      "predictable skewed",
    ),
    word(
      "skewed",
      "not even or fair, leaning too far one way; of data, with more values on one side",
      "偏斜的；歪曲的；不公正的",
      "The survey was {skewed}: only people who liked the park answered.|predictable proportional | The results are {skewed} because the sample was too small.|predictable cumulative | The photo gives a {skewed} view of the town: it only shows the nice parts.|cumulative predictive",
      "predictable proportional",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Things *correlate* when they change together. An *indicator* or *marker* shows a state, and a *predictor* helps tell the future; a *marker* is also a thick pen.",
        "两件事一起变化就是 *correlate*。*indicator* 或 *marker* 显示状态，*predictor* 帮助预测；*marker* 也指记号笔。",
      ),
      meaning: t(
        "*Predictive* means able to predict; *predictable* means easy to predict. *Cumulative* keeps adding up, *proportional* grows in step, and *skewed* leans one way.",
        "*predictive* 是能预测的；*predictable* 是容易预料的。*cumulative* 不断累加，*proportional* 按比例增长，*skewed* 偏向一边。",
      ),
      spell: t(
        "*Correlate* has double r; *predictable* ends in *-able*, *predictive* in *-ive*; *cumulative* has one m.",
        "*correlate* 有两个 r；*predictable* 以 *-able* 结尾，*predictive* 以 *-ive* 结尾；*cumulative* 只有一个 m。",
      ),
    },
    notes: `
      correlate|height and shoe size;sleep and marks;screen time and mood|to correlate is to change together; to cause is to make something happen|correlate 是相关；cause 是导致|skewed=skewed means leaning one way, and *height skewed with shoe size* isn't English=skewed 是偏斜的;proportional=proportional is an adjective needing *to*, not a verb with *with*=proportional 是成比例的;cumulative=*closely cumulative* isn't how we say two things change together=cumulative 是累积的;indicator=indicator is a noun, and *does screen time indicator* isn't English=indicator 是指标;predictor=a predictor is a thing that helps forecast, not a verb for changing together=predictor 是预测因素|correlate with · closely correlated|*correlate* has double r: KOR · uh · layt|*correlate* 有两个 r
      indicator|clouds and rain;a fuel gauge;attendance and happiness|an indicator shows the state of something; a cause makes it happen|indicator 是指标、迹象；cause 是原因|skewed=skewed is an adjective, and *a good skewed of rain* isn't English=skewed 是偏斜的;cumulative=cumulative is an adjective, and *a good cumulative* isn't English=cumulative 是累积的;predictor=*the fuel predictor* isn't a part of a car=predictor 是预测因素;correlate=correlate is a verb, and *the fuel correlate* isn't English=correlate 是相关;proportional=*one proportional of how happy* isn't English=proportional 是成比例的|an indicator of · a key indicator|*indicator* ends in *-or*: IN · dih · kay · ter|*indicator* 以 *-or* 结尾
      predictor|grades and success;age and running;today's weather|a predictor helps say what will happen; an outcome is what does happen|predictor 是预测因素；outcome 是结果|skewed=skewed is an adjective, and *a strong skewed of success* isn't English=skewed 是偏斜的;cumulative=cumulative is an adjective, and *a good cumulative of how fast* isn't English=cumulative 是累积的;proportional=*the best proportional of tomorrow's weather* isn't English=proportional 是成比例的|a strong predictor · a predictor of|*predictor* is *predict* plus *-or*|*predictor* 是 *predict* 加 *-or*
      marker|writing your name;a stone by an old road;a high temperature|a marker is a sign or a thick pen; an eraser removes marks|marker 是标志、记号笔；eraser 是橡皮|predictor=a predictor says what will happen, and you can't write with it=predictor 是预测因素;indicator=an indicator is a measure, and you don't write your name with one=indicator 是指标;correlate=correlate is a verb, and *a correlate that shows where the road ran* isn't the idea=correlate 是相关;cumulative=cumulative is an adjective, and *a cumulative of infection* isn't English=cumulative 是累积的;proportional=*a proportional of infection* isn't English=proportional 是成比例的|a black marker · a marker of|*marker* is *mark* plus *-er*|*marker* 是 *mark* 加 *-er*
      predictive|phone text;a model's power;tests for future illness|predictive means able to predict; descriptive means telling what is|predictive 是预测的；descriptive 是描述的|cumulative=cumulative means adding up, and text that guesses words isn't adding up=cumulative 是累积的;skewed=skewed means leaning one way, the opposite of guessing well=skewed 是偏斜的;proportional=*proportional power* isn't the power to guess results=proportional 是成比例的|predictive text · predictive power|*predictive* ends in *-ive*: prih · DIK · tiv|*predictive* 以 *-ive* 结尾
      predictable|a film's ending;a baby's routine;tides|predictable means easy to know in advance; surprising means unexpected|predictable 是可预测的；surprising 是令人惊讶的|cumulative=cumulative means adding up over time, not easy to guess=cumulative 是累积的;proportional=proportional means growing in step, not easy to guess=proportional 是成比例的;skewed=skewed means leaning one way, not regular and expected=skewed 是偏斜的|highly predictable · a predictable routine|*predictable* ends in *-able*|*predictable* 以 *-able* 结尾
      cumulative|small savings;every test this year;visitors since opening|cumulative means adding up over time; separate means counted alone|cumulative 是累积的；separate 是单独的|predictable=predictable means expected, not adding up over time=predictable 是可预测的;skewed=skewed means leaning one way, not every test counting=skewed 是偏斜的;proportional=*the proportional number of visitors since opening day* isn't a running total=proportional 是成比例的|a cumulative effect · cumulative total|*cumulative* has one m: KYOOM · yuh · luh · tiv|*cumulative* 只有一个 m
      proportional|pay and hours;slices and shares;a punishment and a mistake|proportional means in step with something else; fixed means not changing with it|proportional 是成比例的；fixed 是固定的|predictable=predictable means expected, and *predictable to the hours* isn't English=predictable 是可预测的;skewed=skewed means leaning one way, not growing in step=skewed 是偏斜的;cumulative=cumulative means adding up, and *cumulative to its share* isn't English=cumulative 是累积的;predictive=predictive means able to predict, not matched in size to a mistake=predictive 是预测的|proportional to · directly proportional|*proportional* comes from *proportion*|*proportional* 来自 *proportion*
      skewed|only fans of a park answering;a small sample;only the nice parts|skewed means leaning one way; balanced means fair to all sides|skewed 是偏斜的；balanced 是均衡的|predictable=predictable means expected, not unfair to one side=predictable 是可预测的;proportional=proportional means in step, the opposite of leaning one way=proportional 是成比例的;cumulative=cumulative means adding up, not unfair because of a small sample=cumulative 是累积的;predictive=*a predictive view of the town* isn't the meaning=predictive 是预测的|skewed results · a skewed view|*skewed* is SKYOOD, from *skew*|*skewed* 来自 *skew*
    `,
  },
});

/** topics are the word topics of statistics. */
export const topics: readonly TopicDef[] = [spread, signs].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [spread, signs].map((v) => v.batch);
