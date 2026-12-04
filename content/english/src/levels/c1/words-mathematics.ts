// C1 words of mathematics: the names of its branches and objects, and the words that describe numbers and how they
// grow (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const objects = vocabularyTopic({
  id: "c1-words-mathematics-1",
  title: t("Mathematics, 1", "数学（一）"),
  summary: t(
    "Branches and objects: algebra and calculus; equation, coefficient, vector, matrix, array, integer, factorial, numerator and denominator.",
    "分支与对象：代数和微积分；方程、系数、向量、矩阵、阵列、整数、阶乘、分子和分母。",
  ),
  intro: t(
    "Mathematics has its own names. **Algebra** uses letters for unknown numbers, and **calculus** studies change. An **equation** says two amounts are equal, and a **coefficient** is the number in front of a letter. A **vector** has size and direction. A **matrix** or an **array** sets numbers in rows and columns. An **integer** is a whole number, and a **factorial** multiplies a number by all the numbers below it. In a fraction, the **numerator** is on top and the **denominator** below.",
    "数学有自己的名称。**algebra**（代数）用字母表示未知数，**calculus**（微积分）研究变化。**equation**（方程）表示两个量相等，**coefficient**（系数）是字母前面的数。**vector**（向量）有大小和方向。**matrix**（矩阵）或 **array**（阵列）把数排成行和列。**integer**（整数）是整数，没有分数部分，**factorial**（阶乘）把一个数与比它小的所有数相乘。分数中，**numerator**（分子）在上，**denominator**（分母）在下。",
  ),
  prerequisites: ["c1-words-statistics-2"],
  words: [
    word(
      "algebra",
      "a part of mathematics that uses letters and signs to stand for unknown numbers",
      "代数",
      "In {algebra}, x often stands for a number we don't know yet.|integer array | She is good at {algebra} but finds geometry hard.|integer coefficient | Our {algebra} homework had ten equations to solve.|integer numerator",
      "integer array",
    ),
    word(
      "calculus",
      "a part of mathematics that studies how things change and the areas under curves",
      "微积分",
      "{Calculus} helps engineers work out how fast things change.|factorial array | Isaac Newton was one of the inventors of {calculus}.|factorial integer | Science students at university often study {calculus} in their first year.|denominator array",
      "factorial array",
    ),
    word(
      "equation equations",
      "a statement that two amounts are equal, written with an = sign",
      "方程；等式",
      "Solve the {equation} 2x + 3 = 11.|denominator factorial | Every chemical {equation} must balance on both sides.|vector coefficient | Money is only one part of the {equation} when choosing a school.|integer factorial",
      "denominator factorial",
    ),
    word(
      "coefficient coefficients",
      "a number written in front of a letter in algebra, which multiplies it",
      "系数",
      "In 5x, the {coefficient} is 5.|denominator vector | Write the {coefficients} of each term in the table.|vectors matrices | When the {coefficient} of x is negative, the line slopes down.|numerator factorial",
      "denominator vector",
    ),
    word(
      "vector vectors",
      "a quantity that has both size and direction, often shown as an arrow",
      "向量；矢量",
      "Speed has only size, but velocity is a {vector}: it also has direction.|denominator factorial | Draw the {vector} as an arrow pointing north-east.|equation integer | Pilots must add the wind {vector} to their own to find their true path.|factorial denominator",
      "denominator factorial",
    ),
    word(
      "matrix matrices",
      "a set of numbers arranged in rows and columns and treated as one object",
      "矩阵",
      "A 2 by 3 {matrix} has two rows and three columns.|vector factorial | Computers use {matrices} to turn and move images in games.|denominators factorials | Multiply the {matrix} by the vector.|denominator calculus",
      "vector factorial",
      "array",
    ),
    word(
      "array arrays",
      "an ordered arrangement of numbers or objects in rows and columns; a large and varied group",
      "阵列；数组；一系列",
      "The market sells a wide {array} of fruit.|equation integer | Children learn times tables with {arrays} of dots: 3 rows of 4 make 12.|equations factorials | The program stores the scores in an {array}.|algebra equation",
      "equation integer",
    ),
    word(
      "integer integers",
      "a whole number, such as −3, 0 or 12, with no fraction or decimal part",
      "整数",
      "−3, 0 and 12 are all {integers}, but 2.5 is not.|vectors matrices | Round the answer to the nearest {integer}.|vector matrix | Dividing one {integer} by another doesn't always give a whole number.|calculus algebra",
      "vector matrix",
    ),
    word(
      "factorial factorials",
      "the result of multiplying a whole number by every whole number below it, written n!",
      "阶乘",
      "The {factorial} of 4 is 4 × 3 × 2 × 1 = 24.|coefficient denominator | {Factorials} grow very quickly as the numbers get bigger.|coefficients denominators | On a calculator, the {factorial} key is marked n!.|vector matrix",
      "coefficient denominator",
    ),
    word(
      "numerator numerators",
      "the number above the line in a fraction",
      "分子",
      "In 3/4, the {numerator} is 3.|denominator coefficient | If the {numerator} is bigger than the denominator, the fraction is more than one.|coefficient vector | To double a fraction, double its {numerator}.|denominator factorial",
      "denominator coefficient",
    ),
    word(
      "denominator denominators",
      "the number below the line in a fraction",
      "分母",
      "In 3/4, the {denominator} is 4.|numerator coefficient | To add fractions, first give them the same {denominator}.|numerator coefficient | The lowest common {denominator} of 1/2 and 1/3 is 6.|numerator factorial",
      "numerator coefficient",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Algebra* uses letters, *calculus* studies change, an *equation* has an = sign, and a *coefficient* multiplies a letter. In a fraction, the *numerator* is on top and the *denominator* below.",
        "*algebra* 用字母，*calculus* 研究变化，*equation* 有等号，*coefficient* 与字母相乘。分数中 *numerator* 在上，*denominator* 在下。",
      ),
      meaning: t(
        "A *vector* has size and direction; a *matrix* and an *array* are numbers in rows and columns; an *integer* is a whole number; a *factorial* is written n!.",
        "*vector* 有大小和方向；*matrix* 和 *array* 是排成行列的数；*integer* 是整数；*factorial* 写作 n!。",
      ),
      spell: t(
        "The plural of *matrix* is *matrices*; *coefficient* has double f; *calculus* ends in *-us*.",
        "*matrix* 的复数是 *matrices*；*coefficient* 有两个 f；*calculus* 以 *-us* 结尾。",
      ),
    },
    notes: `
      algebra|x for an unknown number;algebra and geometry;homework with equations|algebra uses letters for unknown numbers; arithmetic works with known numbers|algebra 是代数；arithmetic 是算术|integer=an integer is one whole number, not a part of maths where x stands for a number=integer 是整数;array=an array is numbers in rows and columns, not a branch of maths=array 是阵列;coefficient=a coefficient is one number in front of a letter, not a school subject=coefficient 是系数;numerator=a numerator is the top of a fraction, and *numerator homework* isn't English=numerator 是分子|good at algebra · algebra homework|*algebra* comes from Arabic: AL · juh · bruh|*algebra* 源自阿拉伯语
      calculus|how fast things change;Isaac Newton;first-year science students|calculus studies change and areas; geometry studies shapes|calculus 是微积分；geometry 是几何|factorial=a factorial is one product like 4 × 3 × 2 × 1, not a branch of maths=factorial 是阶乘;array=an array is numbers in rows and columns, not a subject students study=array 是阵列;integer=an integer is a whole number, and nobody invented one=integer 是整数;denominator=a denominator is the bottom of a fraction, not a university subject=denominator 是分母|study calculus · differential calculus|*calculus* ends in *-us*: KAL · kyuh · lus|*calculus* 以 *-us* 结尾
      equation|solving for x;chemical balance;choosing a school|an equation says two sides are equal; an expression has no equals sign|equation 是方程；expression 是表达式|denominator=a denominator is the bottom of a fraction, and you don't solve a fraction's bottom=denominator 是分母;factorial=a factorial is written n!, and this sum has none=factorial 是阶乘;vector=a vector is a size with a direction, and a chemical reaction isn't one=vector 是向量;coefficient=a coefficient is only the number before a symbol, not the whole balanced statement=coefficient 是系数;integer=*one part of the integer* isn't the saying=integer 是整数|solve an equation · part of the equation|*equation* is ih · KWAY · zhun|*equation* 读 ih · KWAY · zhun
      coefficient|5x;a table of terms;a line sloping down|a coefficient multiplies a letter; a constant stands alone|coefficient 是系数；constant 是常数|denominator=a denominator is the bottom of a fraction, and 5x has no fraction=denominator 是分母;vector=a vector has size and direction, not a number in front of x=vector 是向量;vectors=vectors are arrows, not the numbers of each term=vector 是向量;matrices=matrices are tables of numbers, not the number of one term=matrix 是矩阵;numerator=a numerator is the top of a fraction, not the number in front of x=numerator 是分子;factorial=a factorial is n!, and *the factorial of x* doesn't make a line slope=factorial 是阶乘|the coefficient of x · coefficients|*coefficient* has double f: koh · uh · FISH · unt|*coefficient* 有两个 f
      vector|speed and velocity;an arrow north-east;wind and a pilot's path|a vector has size and direction; a scalar has only size|vector 是向量；scalar 是标量|denominator=a denominator is the bottom of a fraction, not something with direction=denominator 是分母;factorial=a factorial is n!, and it has no direction=factorial 是阶乘;equation=an equation states that two sides are equal, and you don't draw it as one arrow=equation 是方程;integer=an integer is a whole number, and you can't draw it as an arrow=integer 是整数|draw a vector · a wind vector|*vector* ends in *-or*: VEK · ter|*vector* 以 *-or* 结尾
      matrix|two rows and three columns;turning images in games;multiplying by a vector|a matrix is a table of numbers used as one object; a list has one line|matrix 是矩阵；list 是列表|vector=a vector is an arrow with direction, not two rows and three columns=vector 是向量;factorial=a factorial is n!, not something with rows=factorial 是阶乘;denominators/denominator=a denominator is the bottom of a fraction, not a table that turns images=denominator 是分母;factorials=factorials are products like 4 × 3 × 2 × 1, not tables of numbers=factorial 是阶乘;calculus=calculus is a branch of maths, and you can't multiply it by a vector=calculus 是微积分|a 2 by 3 matrix · matrix multiplication|plural *matrices*: MAY · trih · seez|复数 *matrices*
      array|a market's fruit;dots for times tables;scores in a program|an array is an ordered arrangement or a wide range; a pile has no order|array 是阵列、一系列；pile 是一堆|equation/equations=an equation states that two sides are equal, and *a wide equation of fruit* isn't English=equation 是方程;integer=an integer is one whole number, and *a wide integer of fruit* isn't English=integer 是整数;algebra=algebra is a branch of maths, not a place a program stores scores=algebra 是代数;factorials=factorials are products, not rows of dots=factorial 是阶乘|a wide array of · an array of numbers|*array* has double r: uh · RAY|*array* 有两个 r
      integer|−3, 0 and 12;rounding an answer;dividing whole numbers|an integer is a whole number; a fraction is part of one|integer 是整数；fraction 是分数|vectors/vector=a vector is an arrow with direction, not a whole number=vector 是向量;matrices/matrix=a matrix is a table of numbers, not one whole number=matrix 是矩阵;calculus=calculus is a branch of maths, and *one calculus* isn't English=calculus 是微积分;algebra=algebra is a branch of maths, and you don't divide one algebra by another=algebra 是代数|the nearest integer · a positive integer|*integer* has a soft g: IN · tih · jer|*integer* 的 g 读软音
      factorial|4 × 3 × 2 × 1;numbers growing quickly;the n! key|a factorial multiplies all whole numbers down to 1; a power multiplies one number by itself|factorial 是阶乘；power 是乘方|coefficient/coefficients=a coefficient is a number in front of a letter, not 4 × 3 × 2 × 1=coefficient 是系数;denominator/denominators=a denominator is the bottom of a fraction, and it does not grow quickly=denominator 是分母;vector=a vector is an arrow, and no calculator key draws one=vector 是向量;matrix=a matrix is a table of numbers, and its key isn't marked n!=matrix 是矩阵|the factorial of · n factorial|*factorial* comes from *factor*|*factorial* 来自 *factor*
      numerator|3 in 3/4;a fraction more than one;doubling a fraction|the numerator is the top of a fraction; the denominator is the bottom|numerator 是分子；denominator 是分母|denominator=the denominator is the bottom number, 4 in 3/4, and doubling it halves a fraction=denominator 是分母;coefficient=a coefficient is a number in front of a letter, not the top of a fraction=coefficient 是系数;vector=a vector is an arrow, and it can't be bigger than a denominator=vector 是向量;factorial=a factorial is n!, and doubling it does not double a fraction=factorial 是阶乘|the numerator · numerator and denominator|*numerator* ends in *-or*|*numerator* 以 *-or* 结尾
      denominator|4 in 3/4;adding fractions;1/2 and 1/3|the denominator is the bottom of a fraction; the numerator is the top|denominator 是分母；numerator 是分子|numerator=the numerator is the top number, 3 in 3/4, and adding fractions needs the same bottom=numerator 是分子;coefficient=a coefficient is a number in front of a letter, not the bottom of a fraction=coefficient 是系数;factorial=*the lowest common factorial* isn't English=factorial 是阶乘|common denominator · lowest common denominator|*denominator* is dih · NOM · ih · nay · ter|*denominator* 读 dih · NOM · ih · nay · ter
    `,
  },
});

const describing = vocabularyTopic({
  id: "c1-words-mathematics-2",
  title: t("Mathematics, 2", "数学（二）"),
  summary: t(
    "Describing numbers and growth: linear, nonlinear, exponential, finite, infinite, numerical and mathematical; minus and to subtract.",
    "描述数字与增长：线性的、非线性的、指数的、有限的、无限的、数字的和数学的；减和减去。",
  ),
  intro: t(
    "Words describe how numbers behave. **Linear** growth adds the same amount each time, **nonlinear** growth does not, and **exponential** growth gets faster and faster. A **finite** amount has a limit, and an **infinite** one has none. **Numerical** means in numbers, and **mathematical** means of mathematics. **Minus** means less, and to **subtract** is to take one number away from another.",
    "有些词描述数字的变化。**linear**（线性的）增长每次增加同样多，**nonlinear**（非线性的）增长不是这样，**exponential**（指数的）增长越来越快。**finite**（有限的）数量有限度，**infinite**（无限的）数量没有。**numerical** 意为用数字表示的，**mathematical** 意为数学的。**minus** 意为减，**subtract**（减去）是从一个数中拿走另一个数。",
  ),
  prerequisites: ["c1-words-mathematics-1"],
  words: [
    word(
      "linear",
      "in a straight line; changing by the same amount each time",
      "线性的；直线的",
      "y = 2x + 1 is a {linear} equation: its graph is a straight line.|exponential infinite | The story is {linear}: it goes from beginning to end with no flashbacks.|numerical infinite | Growth was {linear}: the plant grew 2 cm every week.|exponential infinite",
      "exponential infinite",
    ),
    word(
      "nonlinear non-linear",
      "not changing by the same amount each time; not following a straight line or order",
      "非线性的",
      "The graph is {nonlinear}: it curves upward.|linear numerical | Some novels have a {nonlinear} plot that jumps back and forth in time.|linear finite | Weather is a {nonlinear} system: tiny changes can have huge effects.|finite numerical",
      "linear numerical",
    ),
    word(
      "exponential",
      "growing faster and faster, for example by doubling again and again",
      "指数的；越来越快的",
      "The bacteria showed {exponential} growth, doubling every hour.|linear numerical | There has been an {exponential} rise in phone use since 2010.|infinite numerical | Doubling a grain of rice on each square of a chessboard gives {exponential} growth.|linear mathematical",
      "linear numerical",
    ),
    word(
      "finite",
      "having an end or a limit",
      "有限的",
      "The Earth has a {finite} amount of oil.|infinite linear | There is a {finite} number of seats, so book early.|infinite exponential | Our time in school is {finite}, so use it well.|numerical exponential",
      "infinite linear",
    ),
    word(
      "infinite",
      "without limits or end; extremely great",
      "无限的；无穷的",
      "The universe may be {infinite}, with no edge at all.|finite numerical | A teacher with {infinite} patience never gets angry.|finite linear | The list of whole numbers is {infinite}: you can always add one more.|finite numerical",
      "finite numerical",
    ),
    word(
      "numerical",
      "relating to numbers or expressed in numbers",
      "数字的；数值的",
      "The files are arranged in {numerical} order: 1, 2, 3 and so on.|exponential infinite | She has strong {numerical} skills and is quick with sums.|finite linear | Give a {numerical} answer, not just words.|finite infinite",
      "exponential infinite",
      "mathematical",
    ),
    word(
      "mathematical",
      "relating to mathematics; very exact",
      "数学的；精确的",
      "Music has a {mathematical} pattern of beats.|finite infinite | He has a {mathematical} mind and loves number puzzles.|finite linear | It's a {mathematical} certainty that two plus two makes four.|linear finite",
      "finite infinite",
    ),
    word(
      "minus",
      "less, taking away (−); below zero; without",
      "减；负；没有",
      "Ten {minus} four is six.|subtract linear | The temperature fell to {minus} five degrees.|subtract finite | It was a good trip, {minus} the rain.|subtract numerical",
      "subtract linear",
    ),
    word(
      "subtract subtracts subtracted",
      "to take one number or amount away from another",
      "减去；扣除",
      "If you {subtract} 3 from 10, you get 7.|minus exponential | {Subtract} the cost of the bus from your pocket money.|minus linear | The teacher {subtracted} a point for every spelling mistake.|minus numerical",
      "minus exponential",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Linear* growth adds the same each time, *exponential* growth gets faster and faster, and *nonlinear* means not in a straight line. *Finite* has a limit and *infinite* has none.",
        "*linear* 增长每次增加相同的量，*exponential* 增长越来越快，*nonlinear* 指不是直线。*finite* 有限，*infinite* 无限。",
      ),
      meaning: t(
        "*Numerical* means in numbers and *mathematical* means of maths. *Minus* is a word you say (ten minus four); *subtract* is a verb you do (subtract four from ten).",
        "*numerical* 是数字的，*mathematical* 是数学的。*minus* 用于读算式（ten minus four）；*subtract* 是动作（subtract four from ten）。",
      ),
      spell: t(
        "*Nonlinear* is also written *non-linear*; *finite* is FY · nite but *infinite* is IN · fih · nit; *exponential* ends in *-tial*.",
        "*nonlinear* 也写作 *non-linear*；*finite* 读 FY · nite，*infinite* 读 IN · fih · nit；*exponential* 以 *-tial* 结尾。",
      ),
    },
    notes: `
      linear|y = 2x + 1;a story with no flashbacks;2 cm a week|linear means in a straight line or by equal steps; exponential means faster and faster|linear 是线性的；exponential 是指数的|exponential=exponential growth speeds up, but a straight line and 2 cm every week stay steady=exponential 是指数的;infinite=infinite means without end, not a straight line=infinite 是无限的;numerical=*the story is numerical* isn't the meaning=numerical 是数字的|a linear equation · linear growth|*linear* comes from *line*: LIN · ee · er|*linear* 来自 *line*
      nonlinear|a curving graph;a plot that jumps in time;weather and tiny changes|nonlinear means not in a straight line or order; linear means straight|nonlinear 是非线性的；linear 是线性的|linear=linear means straight or in order, but the graph curves and the plot jumps=linear 是线性的;numerical=numerical means in numbers, not curving=numerical 是数字的;finite=finite means having a limit, not jumping back and forth=finite 是有限的|a nonlinear system · a nonlinear story|*nonlinear* is *non-* plus *linear*, also *non-linear*|*nonlinear* 是 *non-* 加 *linear*
      exponential|bacteria doubling;phone use since 2010;rice on a chessboard|exponential means growing faster and faster; linear means growing by the same step|exponential 是指数的；linear 是线性的|linear=linear growth adds the same each time, but doubling keeps speeding up=linear 是线性的;numerical=*numerical growth* isn't how we say doubling again and again=numerical 是数字的;infinite=*an infinite rise* would never stop, not just grow fast=infinite 是无限的;mathematical=*mathematical growth* isn't the name for doubling=mathematical 是数学的|exponential growth · an exponential rise|*exponential* ends in *-tial*: ek · spoh · NEN · shul|*exponential* 以 *-tial* 结尾
      finite|the Earth's oil;seats to book;time in school|finite means limited; infinite means without limit|finite 是有限的；infinite 是无限的|infinite=infinite means without end, but oil runs out and seats are limited=infinite 是无限的;linear=*a linear amount of oil* isn't English=linear 是线性的;exponential=exponential means growing faster, and *so book early* needs a limit=exponential 是指数的;numerical=*our time is numerical* isn't the meaning=numerical 是数字的|a finite amount · finite resources|*finite* is FY · nite|*finite* 读 FY · nite
      infinite|the universe;a patient teacher;whole numbers|infinite means without end; limited means having an end|infinite 是无限的；limited 是有限的|finite=finite means with a limit, but the universe here has no edge=finite 是有限的;numerical=*numerical patience* isn't English=numerical 是数字的;linear=linear means in a straight line, not endless patience=linear 是线性的|infinite patience · an infinite number|*infinite* is IN · fih · nit, not like *finite*|*infinite* 读 IN · fih · nit，与 *finite* 读法不同
      numerical|files in order;quick with sums;an answer in numbers|numerical means in numbers; verbal means in words|numerical 是数字的；verbal 是文字的|exponential=exponential means faster and faster, not 1, 2, 3 order=exponential 是指数的;infinite=infinite means without end, not ordered by number=infinite 是无限的;finite=finite means limited, not skilled with sums=finite 是有限的;linear=*linear skills* isn't how we say skill with numbers=linear 是线性的|numerical order · numerical skills|*numerical* is noo · MAIR · ih · kul|*numerical* 读 noo · MAIR · ih · kul
      mathematical|patterns of beats;a mind for puzzles;two plus two|mathematical means of mathematics or exact; artistic means of art|mathematical 是数学的；artistic 是艺术的|finite=finite means limited, not a pattern of maths=finite 是有限的;infinite=*an infinite pattern of beats* isn't the meaning=infinite 是无限的;linear=*a linear mind* isn't how we say good at maths=linear 是线性的|a mathematical mind · mathematical certainty|*mathematical* has *-ical*: math · uh · MAT · ih · kul|*mathematical* 以 *-ical* 结尾
      minus|ten and four;a cold temperature;a trip and the rain|minus means less or below zero; plus means more|minus 是减、负；plus 是加|subtract=subtract is a verb, so *ten subtract four* isn't how we say a sum, nor *subtract five degrees*=subtract 是减去;linear=*ten linear four* isn't English=linear 是线性的;finite=*finite five degrees* isn't English=finite 是有限的;numerical=*a good trip, numerical the rain* isn't English=numerical 是数字的|minus five · ten minus four|*minus* is MY · nus|*minus* 读 MY · nus
      subtract|3 from 10;bus fare and pocket money;points for mistakes|to subtract is to take away; to add is to put together|subtract 是减去；add 是加|minus=minus is said in a sum, not a verb, so *if you minus 3* or *the teacher minused* isn't standard=minus 是减;exponential=exponential is an adjective, not a verb=exponential 是指数的;linear=linear is an adjective, and *linear the cost* isn't English=linear 是线性的;numerical=numerical is an adjective, and *the teacher numerical a point* isn't English=numerical 是数字的|subtract from · subtract the cost|*subtract* has no s after the b: sub · TRAKT|*subtract* 的 b 后没有 s
    `,
  },
});

/** topics are the word topics of mathematics. */
export const topics: readonly TopicDef[] = [objects, describing].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [objects, describing].map((v) => v.batch);
