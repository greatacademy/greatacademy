import type { Figure, KnowledgePointDef, Text, TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { Q } from "@ga/subject-math";
import type { CircuitPart, MeterDialView, MeterKind, RheostatTerminal } from "@ga/subject-physics";
import {
  choiceProblem,
  circuit,
  energyMeter,
  graph,
  meterDial,
  meterDials,
  meterRanges,
  meterReading,
  qty,
  quantityProblem,
  rheostat,
  show,
} from "@ga/subject-physics";
import type { Case, Category, Situation } from "./sound.ts";
import { classify, fromBank, withCheck } from "./sound.ts";

const fig = (svg: string, en: string, zh: string): Figure => ({ svg, alt: t(en, zh) });
const n = (x: number | string) => Q.parse(String(x));

/** bank makes a knowledge point that asks the situations of a bank. */
const bank = (id: string, title: Text, explanation: Text, items: readonly Situation[], check: Text): KnowledgePointDef => ({
  id,
  title,
  explanation,
  generate: (rng) => fromBank(rng, items, check),
});

// Electric charge

const chargeBank: readonly Situation[] = [
  {
    q: t(
      "A glass rod rubbed with silk is brought near a charged ball, and they repel. What charge does the ball carry?",
      "用丝绸摩擦过的玻璃棒靠近一个带电小球，二者互相排斥。小球带什么电？",
    ),
    a: t("Positive", "正电"),
    wrong: [
      {
        text: t("Negative", "负电"),
        why: t("Glass rubbed with silk is positive, and like charges repel.", "丝绸摩擦过的玻璃棒带正电，同种电荷互相排斥。"),
      },
      { text: t("None", "不带电"), why: t("An uncharged ball would be attracted, not repelled.", "不带电的小球会被吸引，而不是排斥。") },
    ],
    reason: t(
      "Glass rubbed with silk is positive; repulsion means like charges: **positive**.",
      "丝绸摩擦过的玻璃棒带正电；互相排斥说明是同种电荷：**正电**。",
    ),
  },
  {
    q: t(
      "A rubber rod rubbed with fur attracts a light charged ball. What charge does the ball carry?",
      "用毛皮摩擦过的橡胶棒吸引一个带电的轻质小球。小球带什么电？",
    ),
    a: t("Positive", "正电"),
    wrong: [
      {
        text: t("Negative", "负电"),
        why: t("Rubber rubbed with fur is negative; two negatives would repel.", "毛皮摩擦过的橡胶棒带负电，两个负电荷会互相排斥。"),
      },
      { text: t("It cannot be charged", "不可能带电"), why: t("The question says the ball is charged.", "题目说小球带电。") },
    ],
    reason: t(
      "Rubber rubbed with fur is negative; a charged body it attracts carries the unlike charge: **positive**.",
      "毛皮摩擦过的橡胶棒带负电；被吸引的带电体带异种电荷：**正电**。",
    ),
  },
  {
    q: t(
      "A charged rod attracts a light ball. Can we say for sure that the ball is charged?",
      "带电棒吸引一个轻质小球。能确定小球带电吗？",
    ),
    a: t("No: it may be uncharged", "不能，小球可能不带电"),
    wrong: [
      {
        text: t("Yes, with the unlike charge", "能，带异种电荷"),
        why: t("Charged bodies also attract light uncharged bodies.", "带电体也能吸引不带电的轻小物体。"),
      },
      {
        text: t("Yes, with the like charge", "能，带同种电荷"),
        why: t("Like charges repel, they do not attract.", "同种电荷互相排斥，不会吸引。"),
      },
    ],
    reason: t(
      "Attraction happens both with unlike charges and with light uncharged bodies: **no, it may be uncharged**. Only repulsion proves a charge.",
      "异种电荷相吸，带电体也吸引不带电的轻小物体：**不能，小球可能不带电**。只有排斥才能确定带电。",
    ),
  },
  {
    q: t("When a glass rod is rubbed with silk, what moves from one to the other?", "丝绸摩擦玻璃棒时，是什么从一个物体转移到另一个物体？"),
    a: t("Electrons, from the glass to the silk", "电子从玻璃棒转移到丝绸"),
    wrong: [
      {
        text: t("Positive charge, from the silk to the glass", "正电荷从丝绸转移到玻璃棒"),
        why: t("Only electrons move; the nuclei stay put.", "只有电子转移，原子核不动。"),
      },
      {
        text: t("Nothing: charge is created", "没有转移，电荷是创造出来的"),
        why: t("Rubbing does not create charge; it moves electrons.", "摩擦不能创造电荷，只是转移电子。"),
      },
    ],
    reason: t(
      "The glass loses electrons and is left positive: **electrons, from the glass to the silk**.",
      "玻璃棒失去电子而带正电：**电子从玻璃棒转移到丝绸**。",
    ),
  },
  {
    q: t("Why does a plastic comb attract bits of paper after combing dry hair?", "用塑料梳子梳干燥的头发后，梳子为什么能吸引碎纸屑？"),
    a: t("Rubbing has charged it, and charged bodies attract light objects", "摩擦使梳子带了电，带电体能吸引轻小物体"),
    wrong: [
      {
        text: t("The comb has become a magnet", "梳子变成了磁体"),
        why: t("Rubbing plastic charges it; it does not magnetise it.", "摩擦使塑料带电，并不使它磁化。"),
      },
      {
        text: t("The paper is sticky", "纸屑有黏性"),
        why: t("The paper sticks only after the comb is rubbed.", "梳子摩擦后才能吸引纸屑。"),
      },
    ],
    reason: t(
      "This is charging by rubbing: **rubbing has charged it, and charged bodies attract light objects**.",
      "这是摩擦起电：**摩擦使梳子带了电，带电体能吸引轻小物体**。",
    ),
  },
  {
    q: t("After rubbing, the silk and the glass rod carry charges that are...", "摩擦后，丝绸和玻璃棒所带的电荷……"),
    a: t("Unlike and equal in amount", "电性相反，电荷量相等"),
    wrong: [
      {
        text: t("Like and equal in amount", "电性相同，电荷量相等"),
        why: t("What one gains, the other loses, so they are unlike.", "一个得到电子，另一个失去电子，所以电性相反。"),
      },
      {
        text: t("Unlike, the glass having more", "电性相反，玻璃棒带的多"),
        why: t("Every electron lost by one is gained by the other.", "一个失去多少电子，另一个就得到多少。"),
      },
    ],
    reason: t("Charge is only moved, never made: **unlike and equal in amount**.", "电荷只是转移，不会创造：**电性相反，电荷量相等**。"),
  },
  {
    q: t(
      "Three charged balls: A repels B, and B attracts C. If C is positive, what is A?",
      "三个带电小球：A 排斥 B，B 吸引 C。若 C 带正电，A 带什么电？",
    ),
    a: t("Negative", "负电"),
    wrong: [
      {
        text: t("Positive", "正电"),
        why: t("B attracts positive C, so B is negative, and A is like B.", "B 吸引带正电的 C，所以 B 带负电，A 与 B 同种。"),
      },
      { text: t("Uncharged", "不带电"), why: t("Repulsion shows A is charged.", "排斥说明 A 一定带电。") },
    ],
    reason: t(
      "B attracts positive C, so B is negative; A repels B, so A is **negative**.",
      "B 吸引带正电的 C，B 带负电；A 排斥 B，A 带**负电**。",
    ),
  },
  {
    q: t("Why do petrol tankers drag a chain along the ground?", "油罐车的尾部为什么常拖一条铁链到地上？"),
    a: t("To lead away charge made by rubbing", "把摩擦产生的电荷导入大地"),
    wrong: [
      {
        text: t("To slow the truck down", "让车减速"),
        why: t("A light chain does nothing to the truck's speed.", "一条轻铁链对车速几乎没有影响。"),
      },
      {
        text: t("To warn other drivers by noise", "发出声音提醒别的司机"),
        why: t("Its purpose is electrical, not a warning.", "它的作用与电有关，不是提醒。"),
      },
    ],
    reason: t(
      "Petrol sloshing against the tank charges it; a spark could set it alight: **to lead away charge made by rubbing**.",
      "油与油罐摩擦会带电，放电火花可能引燃汽油：**把摩擦产生的电荷导入大地**。",
    ),
  },
  {
    q: t("What is the charge of the electron, and what is the nucleus's?", "电子和原子核各带什么电？"),
    a: t("The electron negative, the nucleus positive", "电子带负电，原子核带正电"),
    wrong: [
      {
        text: t("The electron positive, the nucleus negative", "电子带正电，原子核带负电"),
        why: t("It is the other way round.", "正好相反。"),
      },
      {
        text: t("Both uncharged", "都不带电"),
        why: t("The atom as a whole is neutral; its parts are not.", "整个原子呈中性，但它的组成部分带电。"),
      },
    ],
    reason: t(
      "An atom is a positive nucleus with negative electrons around it: **the electron negative, the nucleus positive**.",
      "原子由带正电的原子核和核外带负电的电子组成：**电子带负电，原子核带正电**。",
    ),
  },
  {
    q: t("A balloon rubbed on a jumper sticks to the wall. Which is right?", "气球在毛衣上摩擦后能贴在墙上。下列说法正确的是？"),
    a: t("The balloon is charged and attracts the uncharged wall", "气球带了电，吸引不带电的墙"),
    wrong: [
      {
        text: t("The wall is charged and attracts the balloon", "墙带了电，吸引气球"),
        why: t("Only the balloon was rubbed.", "被摩擦的只是气球。"),
      },
      {
        text: t("Air pressure pushes it on", "大气压把它压在墙上"),
        why: t("An unrubbed balloon falls straight off.", "没有摩擦的气球会掉下来。"),
      },
    ],
    reason: t(
      "Charged bodies attract light uncharged ones: **the balloon is charged and attracts the uncharged wall**.",
      "带电体吸引轻小物体：**气球带了电，吸引不带电的墙**。",
    ),
  },
];

const likeUnlike = bank(
  "like-and-unlike-charges",
  t("Like and unlike charges", "同种电荷与异种电荷"),
  t(
    `There are two kinds of charge. Glass rubbed with silk carries **positive** charge; rubber rubbed with fur carries **negative** charge.

- Like charges **repel**; unlike charges **attract**.
- A charged body also attracts light **uncharged** bodies, such as bits of paper.

Rubbing does not make charge: it moves **electrons** from one body to the other. The one that loses electrons is left positive, the one that gains them negative, by equal amounts.

> **Watch out.** Attraction does not prove that a body is charged, since it may be uncharged; only repulsion does.`,
    `自然界只有两种电荷。丝绸摩擦过的玻璃棒带**正电荷**，毛皮摩擦过的橡胶棒带**负电荷**。

- 同种电荷互相**排斥**，异种电荷互相**吸引**。
- 带电体还能吸引**不带电**的轻小物体，如纸屑。

摩擦起电不是创造了电荷，而是**电子**从一个物体转移到另一个物体：失去电子的带正电，得到电子的带等量的负电。

> **注意。** 相互吸引不能证明物体带电，它可能不带电；只有相互排斥才能证明。`,
  ),
  chargeBank,
  t(
    "Like charges repel, unlike attract, and charged bodies attract light uncharged ones.",
    "同种电荷相斥，异种电荷相吸，带电体吸引轻小物体。",
  ),
);

const electroscopeBank: readonly Situation[] = [
  {
    q: t("How does an electroscope show that a body is charged?", "验电器是怎样检验物体是否带电的？"),
    a: t("Its two leaves get like charges and spread apart", "两片金属箔带上同种电荷而张开"),
    wrong: [
      {
        text: t("Its leaves get unlike charges and attract", "金属箔带上异种电荷而吸引"),
        why: t("Both leaves are charged from the same rod, so alike.", "两片金属箔从同一根金属杆带电，电荷相同。"),
      },
      {
        text: t("It lights up", "它会发光"),
        why: t("An electroscope shows charge by its leaves, not light.", "验电器靠金属箔显示，不发光。"),
      },
    ],
    reason: t(
      "Charge spreads down the metal rod to both leaves: **its two leaves get like charges and spread apart**.",
      "电荷沿金属杆传到两片金属箔：**两片金属箔带上同种电荷而张开**。",
    ),
  },
  {
    q: t("The more an electroscope's leaves spread, the...", "验电器金属箔张开的角度越大，说明……"),
    a: t("More charge it carries", "所带电荷越多"),
    wrong: [
      {
        text: t("More positive it is", "带的正电越多"),
        why: t("The angle shows how much charge, not which kind.", "张角只反映电荷多少，不反映电荷种类。"),
      },
      {
        text: t("Less charge it carries", "所带电荷越少"),
        why: t("More charge pushes the leaves harder apart.", "电荷越多，斥力越大，张角越大。"),
      },
    ],
    reason: t("A larger charge means a larger repulsion: **more charge it carries**.", "电荷越多，斥力越大：**所带电荷越多**。"),
  },
  {
    q: t("Can an electroscope by itself tell whether a charge is positive or negative?", "验电器本身能判断电荷是正还是负吗？"),
    a: t("No, it only shows whether there is charge", "不能，它只能检验是否带电"),
    wrong: [
      {
        text: t("Yes, positive leaves spread more", "能，带正电时张得更大"),
        why: t("Both kinds spread the leaves alike.", "两种电荷都使金属箔同样张开。"),
      },
      { text: t("Yes, negative leaves close", "能，带负电时闭合"), why: t("Any charge spreads them.", "任何电荷都使它张开。") },
    ],
    reason: t(
      "Both kinds of charge make like charges on the leaves: **no, it only shows whether there is charge**.",
      "两种电荷都使金属箔带同种电荷：**不能，它只能检验是否带电**。",
    ),
  },
  {
    q: t(
      "A positively charged electroscope is touched by a negatively charged rod, and its leaves close a little. Why?",
      "带正电的验电器被带负电的棒接触后，金属箔张角变小。为什么？",
    ),
    a: t("Some of its charge is cancelled by the rod's", "部分电荷被中和了"),
    wrong: [
      { text: t("The rod adds more positive charge", "棒给它添加了正电荷"), why: t("The rod is negative.", "棒带负电。") },
      {
        text: t("The leaves became magnetised", "金属箔被磁化了"),
        why: t("This is about charge, not magnetism.", "这里是电荷问题，与磁无关。"),
      },
    ],
    reason: t(
      "Electrons from the rod cancel part of the positive charge: **some of its charge is cancelled by the rod's**.",
      "棒上的电子中和了部分正电荷：**部分电荷被中和了**。",
    ),
  },
  {
    q: t(
      "A charged electroscope's metal ball is touched with a hand, and the leaves close. Why?",
      "用手接触带电验电器的金属球，金属箔闭合。为什么？",
    ),
    a: t("The charge flows through the body to the earth", "电荷经人体导入大地"),
    wrong: [
      {
        text: t("The hand is an insulator", "人手是绝缘体"),
        why: t("The body conducts; that is why the charge leaves.", "人体是导体，所以电荷能流走。"),
      },
      {
        text: t("The hand adds like charge", "手给它增加了同种电荷"),
        why: t("More like charge would spread the leaves wider.", "增加同种电荷会使张角更大。"),
      },
    ],
    reason: t(
      "The body and the earth are conductors: **the charge flows through the body to the earth**.",
      "人体和大地都是导体：**电荷经人体导入大地**。",
    ),
  },
  {
    q: t("Why is the rod of an electroscope made of metal?", "验电器的金属杆为什么用金属制成？"),
    a: t("So charge can pass along it to the leaves", "使电荷能沿它传到金属箔"),
    wrong: [
      { text: t("To make it heavy", "使它重一些"), why: t("Weight has nothing to do with it.", "这与重量无关。") },
      {
        text: t("To stop charge reaching the leaves", "阻止电荷到达金属箔"),
        why: t("It must reach them, or nothing would happen.", "电荷必须到达金属箔，否则无法显示。"),
      },
    ],
    reason: t("Metals are conductors: **so charge can pass along it to the leaves**.", "金属是导体：**使电荷能沿它传到金属箔**。"),
  },
  {
    q: t(
      "Two electroscopes, A charged and B not, are joined by a metal rod with an insulating handle. What happens?",
      "验电器 A 带电，B 不带电，用带绝缘柄的金属棒把它们连接起来。会怎样？",
    ),
    a: t("A's leaves close a little and B's open", "A 的张角变小，B 的金属箔张开"),
    wrong: [
      { text: t("Nothing changes", "都不变"), why: t("The metal rod conducts, so charge moves.", "金属棒是导体，电荷会转移。") },
      {
        text: t("A's open more and B's stay closed", "A 张得更大，B 仍闭合"),
        why: t("Charge moves from A to B, not the other way.", "电荷从 A 转移到 B。"),
      },
    ],
    reason: t(
      "Charge shares between them along the metal: **A's leaves close a little and B's open**.",
      "电荷经金属棒在两者间分配：**A 的张角变小，B 的金属箔张开**。",
    ),
  },
  {
    q: t(
      "When two electroscopes are joined by a metal rod, why must the rod have an insulating handle?",
      "用金属棒连接两个验电器时，金属棒为什么要有绝缘柄？",
    ),
    a: t("So the charge does not leak through the hand", "防止电荷经人手导走"),
    wrong: [
      {
        text: t("So the rod does not get hot", "防止金属棒发热"),
        why: t("The tiny flow does not heat the rod.", "这么小的电荷转移不会使棒发热。"),
      },
      {
        text: t("So the charge can flow faster", "使电荷流得更快"),
        why: t("The handle stops charge; it does not speed it.", "绝缘柄阻止电荷流走，不是加快。"),
      },
    ],
    reason: t(
      "The body conducts to the earth: **so the charge does not leak through the hand**.",
      "人体能把电荷导入大地：**防止电荷经人手导走**。",
    ),
  },
  {
    q: t(
      "A negatively charged rod touches an uncharged electroscope. What charge do its leaves get?",
      "带负电的棒接触不带电的验电器，金属箔带什么电？",
    ),
    a: t("Negative", "负电"),
    wrong: [
      { text: t("Positive", "正电"), why: t("Electrons from the rod flow onto it.", "棒上的电子流到验电器上。") },
      {
        text: t("One positive, one negative", "一片正电，一片负电"),
        why: t("Then they would attract, not spread.", "那样它们会吸引而不会张开。"),
      },
    ],
    reason: t("Electrons pass from the rod to the electroscope: **negative**.", "电子从棒转移到验电器：**负电**。"),
  },
  {
    q: t(
      "Touching a positively charged electroscope with which rod makes its leaves spread wider?",
      "用下列哪种棒接触带正电的验电器，金属箔张角会变大？",
    ),
    a: t("Glass rubbed with silk", "丝绸摩擦过的玻璃棒"),
    wrong: [
      {
        text: t("Rubber rubbed with fur", "毛皮摩擦过的橡胶棒"),
        why: t("That is negative and would cancel some charge.", "它带负电，会中和部分电荷。"),
      },
      {
        text: t("An uncharged metal rod held in the hand", "用手拿着的不带电金属棒"),
        why: t("That would lead the charge away.", "那会把电荷导走。"),
      },
    ],
    reason: t(
      "Only more of the same charge spreads them wider: **glass rubbed with silk**, which is positive.",
      "只有增加同种电荷张角才变大：**丝绸摩擦过的玻璃棒**，它带正电。",
    ),
  },
];

const electroscope = bank(
  "how-an-electroscope-works",
  t("The electroscope", "验电器"),
  t(
    `An **electroscope** tests whether a body is charged. A metal ball on top is joined by a metal rod to two thin metal **leaves**.

Touch the ball with a charged body and charge spreads to both leaves. Carrying **like charges**, they repel and spread apart; the more charge, the wider they open.

Touching with a body of the **opposite** charge cancels some of the charge (**neutralisation**), and the leaves close a little.

> **Watch out.** An electroscope shows whether there is charge, and roughly how much, but not whether it is positive or negative.`,
    `**验电器**用来检验物体是否带电。顶部的金属球经金属杆连着两片很薄的**金属箔**。

用带电体接触金属球，电荷传到两片金属箔上，它们带**同种电荷**互相排斥而张开；电荷越多，张角越大。

用带**异种**电荷的物体接触，部分电荷会抵消（**中和**），张角变小。

> **注意。** 验电器能检验是否带电、粗略比较电荷多少，但不能判断是正电还是负电。`,
  ),
  electroscopeBank,
  t("The leaves spread because they carry like charges.", "金属箔张开是因为带同种电荷。"),
);

type Conduct = "conductor" | "insulator";
const conductCategories: Record<Conduct, Category> = {
  conductor: { name: t("A conductor", "导体"), not: t("This lets charge flow through it easily.", "它容易导电。") },
  insulator: { name: t("An insulator", "绝缘体"), not: t("This does not let charge flow easily.", "它不容易导电。") },
};
const conductCases: readonly Case<Conduct>[] = [
  {
    q: t("Is copper wire a conductor or an insulator?", "铜丝是导体还是绝缘体？"),
    k: "conductor",
    reason: t("Metals have free electrons: **a conductor**.", "金属中有自由电子：**导体**。"),
  },
  {
    q: t("Is the plastic coating of a wire a conductor or an insulator?", "导线外的塑料皮是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Plastic keeps the current in the wire: **an insulator**.", "塑料使电流不外泄：**绝缘体**。"),
  },
  {
    q: t("Is the human body a conductor or an insulator?", "人体是导体还是绝缘体？"),
    k: "conductor",
    reason: t("That is why electric shocks happen: **a conductor**.", "所以人会触电：**导体**。"),
  },
  {
    q: t("Is a dry wooden stick a conductor or an insulator?", "干木棒是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Dry wood barely conducts: **an insulator**.", "干木头几乎不导电：**绝缘体**。"),
  },
  {
    q: t("Is the graphite of a pencil a conductor or an insulator?", "铅笔芯（石墨）是导体还是绝缘体？"),
    k: "conductor",
    reason: t("Graphite conducts, though it is not a metal: **a conductor**.", "石墨能导电，虽然它不是金属：**导体**。"),
  },
  {
    q: t("Is rubber a conductor or an insulator?", "橡胶是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Electricians wear rubber gloves: **an insulator**.", "电工戴橡胶手套：**绝缘体**。"),
  },
  {
    q: t("Is salt water a conductor or an insulator?", "盐水是导体还是绝缘体？"),
    k: "conductor",
    reason: t("Solutions of salts conduct: **a conductor**.", "酸碱盐的水溶液能导电：**导体**。"),
  },
  {
    q: t("Is glass a conductor or an insulator?", "玻璃是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Glass is used for insulators on power lines: **an insulator**.", "玻璃可做高压线的绝缘子：**绝缘体**。"),
  },
  {
    q: t("Is the earth a conductor or an insulator?", "大地是导体还是绝缘体？"),
    k: "conductor",
    reason: t("Charge is led into the ground: **a conductor**.", "电荷能导入大地：**导体**。"),
  },
  {
    q: t("Is porcelain a conductor or an insulator?", "陶瓷是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Porcelain insulators hold power lines: **an insulator**.", "高压线用陶瓷绝缘子：**绝缘体**。"),
  },
  {
    q: t("Is aluminium foil a conductor or an insulator?", "铝箔是导体还是绝缘体？"),
    k: "conductor",
    reason: t("Aluminium is a metal: **a conductor**.", "铝是金属：**导体**。"),
  },
  {
    q: t("Is dry air a conductor or an insulator?", "干燥的空气是导体还是绝缘体？"),
    k: "insulator",
    reason: t("Bare power lines hang in air safely: **an insulator**.", "裸露的高压线可以架在空气中：**绝缘体**。"),
  },
];

const conductorInsulator: KnowledgePointDef = {
  id: "conductor-or-insulator",
  title: t("Conductors and insulators", "导体和绝缘体"),
  explanation: t(
    `A **conductor** lets charge move through it easily: metals, graphite, the human body, the earth and solutions of salts. In metals the charges that move are **free electrons**.

An **insulator** does not: rubber, plastic, glass, porcelain, dry wood, dry air and oil.

Wires use both: a metal core to carry the current, a plastic coat to keep it in.

> **Watch out.** There is no sharp line: glass conducts when red-hot, and wet wood conducts. Damp hands are dangerous near electricity.`,
    `**容易导电**的物体叫**导体**：金属、石墨、人体、大地、酸碱盐的水溶液等。金属中能自由移动的是**自由电子**。

**不容易导电**的物体叫**绝缘体**：橡胶、塑料、玻璃、陶瓷、干木头、干燥的空气、油等。

导线两者都用：金属芯导电，塑料皮绝缘。

> **注意。** 导体和绝缘体没有绝对界限：玻璃烧红后能导电，湿木头也能导电。所以不要用湿手接触电器。`,
  ),
  generate: (rng) =>
    classify(
      rng,
      conductCategories,
      conductCases,
      t("Metals, graphite, the body, the earth and salt water conduct.", "金属、石墨、人体、大地、盐水是导体。"),
    ),
};

/** electricChargeMiddle teaches the two kinds of charge, the electroscope, and conductors and insulators. */
export const electricChargeMiddle: TopicDef = {
  id: "electric-charge-middle",
  title: t("Two Kinds of Charge, Electroscopes and Conductors", "两种电荷、验电器与导体"),
  summary: t(
    "Decide whether charged bodies attract or repel, explain the electroscope, and sort conductors from insulators.",
    "判断带电体相互吸引还是排斥，解释验电器的原理，区分导体和绝缘体。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: [],
  encompasses: [],
  intro: t(
    `Comb dry hair on a winter day and the comb picks up bits of paper; pull off a jumper in the dark and you see tiny sparks. Rubbing has **charged** these things.

Charge comes in two kinds, which push and pull on each other, and some materials let it move while others hold it in place. These facts are the start of all of electricity.

In this lesson we decide when charged bodies attract or repel, see how an electroscope works, and sort conductors from insulators.`,
    `冬天用塑料梳子梳干燥的头发，梳子能吸起碎纸屑；在黑暗中脱毛衣，能看到小火花。摩擦使这些物体**带了电**。

电荷有两种，它们互相推拉；有的物质让电荷移动，有的不让。这些事实是一切电学的开始。

这节课判断带电体何时吸引、何时排斥，了解验电器的原理，区分导体和绝缘体。`,
  ),
  knowledgePoints: [likeUnlike, electroscope, conductorInsulator],
};

// Electric current and circuits

const partsBank: readonly Situation[] = [
  {
    q: t("In a torch, which part is the power source?", "手电筒中，哪个部分是电源？"),
    a: t("The batteries", "电池"),
    wrong: [
      { text: t("The bulb", "小灯泡"), why: t("The bulb uses electric energy; it is the load.", "灯泡消耗电能，是用电器。") },
      { text: t("The button", "按钮"), why: t("The button is the switch.", "按钮是开关。") },
    ],
    reason: t("A power source supplies electric energy: **the batteries**.", "电源提供电能：**电池**。"),
  },
  {
    q: t("Which way does current flow outside a battery?", "在电源外部，电流的方向是怎样的？"),
    a: t("From the positive terminal through the circuit to the negative", "从电源正极经用电器流向负极"),
    wrong: [
      {
        text: t("From the negative terminal to the positive", "从负极流向正极"),
        why: t("That is the way electrons move, opposite to the current.", "那是电子移动的方向，与电流方向相反。"),
      },
      {
        text: t("Both ways at once", "两个方向同时流动"),
        why: t("Direct current from a battery has one direction.", "电池提供的直流电只有一个方向。"),
      },
    ],
    reason: t(
      "Current is taken as the flow of positive charge: **from the positive terminal through the circuit to the negative**.",
      "规定正电荷定向移动的方向为电流方向：**从电源正极经用电器流向负极**。",
    ),
  },
  {
    q: t("In a metal wire carrying a current, what actually moves?", "金属导线中有电流时，实际定向移动的是什么？"),
    a: t("Free electrons, against the current", "自由电子，方向与电流相反"),
    wrong: [
      {
        text: t("Positive charges, along the current", "正电荷，方向与电流相同"),
        why: t("In metals the nuclei stay put; electrons move.", "金属中原子核不动，移动的是电子。"),
      },
      { text: t("Atoms of the metal", "金属原子"), why: t("The atoms stay in place.", "原子并不移动。") },
    ],
    reason: t(
      "The direction of current was chosen before electrons were known: **free electrons, against the current**.",
      "电流方向是在发现电子之前规定的：**自由电子，方向与电流相反**。",
    ),
  },
  {
    q: t("What two things does a circuit need for a steady current?", "电路中有持续电流的条件是什么？"),
    a: t("A power source, and a closed path", "有电源，电路是闭合的"),
    wrong: [
      {
        text: t("A switch and a bulb", "有开关和灯泡"),
        why: t("Without a source and a closed path there is still no current.", "没有电源或电路不闭合，仍没有电流。"),
      },
      { text: t("Only a power source", "只要有电源"), why: t("An open circuit carries no current.", "断开的电路中没有电流。") },
    ],
    reason: t(
      "The source drives the charges and the path lets them flow all round: **a power source, and a closed path**.",
      "电源推动电荷，闭合路径让电荷流动：**有电源，电路是闭合的**。",
    ),
  },
  {
    q: t("What is a light-emitting diode (LED) known for in a circuit?", "发光二极管（LED）在电路中有什么特点？"),
    a: t("It lets current through only one way", "它只允许电流从一个方向通过"),
    wrong: [
      { text: t("It lets current through both ways", "两个方向都能通过"), why: t("Reversed, it stays dark.", "接反了它不发光。") },
      { text: t("It never needs a power source", "它不需要电源"), why: t("It is a load like any other.", "它和其他用电器一样需要电源。") },
    ],
    reason: t("A diode is one-way: **it lets current through only one way**.", "二极管具有单向导电性：**它只允许电流从一个方向通过**。"),
  },
  {
    q: t("What job does a switch do in a circuit?", "开关在电路中起什么作用？"),
    a: t("It opens and closes the circuit", "控制电路的通断"),
    wrong: [
      { text: t("It supplies energy", "提供电能"), why: t("That is the power source.", "那是电源的作用。") },
      { text: t("It uses electric energy", "消耗电能"), why: t("That is the load.", "那是用电器的作用。") },
    ],
    reason: t("A switch makes or breaks the path: **it opens and closes the circuit**.", "开关接通或断开电路：**控制电路的通断**。"),
  },
  {
    q: t("While a phone's battery is being charged, the battery is...", "给手机电池充电时，电池相当于……"),
    a: t("A load", "用电器"),
    wrong: [
      { text: t("A power source", "电源"), why: t("While charging it takes in energy.", "充电时它吸收电能。") },
      { text: t("A switch", "开关"), why: t("It does not open or close anything.", "它不控制通断。") },
    ],
    reason: t("While charging it stores energy as chemical energy: **a load**.", "充电时它把电能转化为化学能储存：**用电器**。"),
  },
  {
    q: t("What energy change happens in a battery when it drives a current?", "电池对外供电时，能量怎样转化？"),
    a: t("Chemical energy to electric energy", "化学能转化为电能"),
    wrong: [
      {
        text: t("Electric energy to chemical energy", "电能转化为化学能"),
        why: t("That happens while it is charged.", "那是充电时的转化。"),
      },
      { text: t("Light energy to electric energy", "光能转化为电能"), why: t("That is a solar cell.", "那是太阳能电池。") },
    ],
    reason: t(
      "A battery is a store of chemical energy: **chemical energy to electric energy**.",
      "电池储存的是化学能：**化学能转化为电能**。",
    ),
  },
  {
    q: t("Why is a short circuit of the power source dangerous?", "电源短路为什么危险？"),
    a: t("The current is very large and can burn out the source or start a fire", "电流很大，会烧坏电源甚至引起火灾"),
    wrong: [
      {
        text: t("No current flows at all", "电路中没有电流"),
        why: t("A large current flows, straight through the wire.", "导线中会有很大的电流。"),
      },
      { text: t("The lamps burn too brightly", "灯泡会太亮"), why: t("The lamps are bypassed and go dark.", "用电器被短接，不工作。") },
    ],
    reason: t(
      "A wire straight across the source has almost no resistance: **the current is very large and can burn out the source or start a fire**.",
      "导线直接连接电源两极，电阻很小：**电流很大，会烧坏电源甚至引起火灾**。",
    ),
  },
  {
    q: t("What is the job of the wires in a circuit?", "导线在电路中的作用是什么？"),
    a: t("To carry the current between the parts", "连接各元件，输送电能"),
    wrong: [
      { text: t("To store charge", "储存电荷"), why: t("Wires carry charge along; they do not store it.", "导线只传输电荷，不储存。") },
      { text: t("To control the circuit", "控制电路"), why: t("That is the switch.", "那是开关的作用。") },
    ],
    reason: t(
      "Wires join source, switch and loads: **to carry the current between the parts**.",
      "导线把电源、开关和用电器连起来：**连接各元件，输送电能**。",
    ),
  },
];

const circuitParts = bank(
  "parts-of-a-circuit",
  t("The parts of a circuit and the current", "电路的组成和电流方向"),
  t(
    `A circuit has four parts:

- a **power source**, such as a battery, which supplies electric energy;
- **loads**, such as lamps and motors, which use it;
- a **switch**, which opens and closes the circuit;
- **wires**, which join them.

A steady current needs a source and a **closed** path. Its direction is taken as that of **positive** charge: outside the source, from the positive terminal through the loads to the negative. In metals the charges that move are electrons, which go the **other** way.

> **Watch out.** A battery being charged is a load, not a source.`,
    `电路由四部分组成：

- **电源**，如电池，提供电能；
- **用电器**，如灯泡、电动机，消耗电能；
- **开关**，控制电路的通断；
- **导线**，连接各元件。

电路中有持续电流的条件：有电源，电路**闭合**。规定**正电荷**定向移动的方向为电流方向：在电源外部，电流从正极经用电器流向负极。金属中定向移动的是电子，方向与电流**相反**。

> **注意。** 正在充电的电池是用电器，不是电源。`,
  ),
  partsBank,
  t("Source, loads, switch and wires; current from + to − outside the source.", "电源、用电器、开关、导线；电源外部电流从正极流向负极。"),
);

type CircuitState = "closed" | "open" | "short";
const stateCategories: Record<CircuitState, Category> = {
  closed: {
    name: t("A closed circuit", "通路"),
    not: t("There is a complete path through at least one load.", "有经过用电器的完整路径。"),
  },
  open: { name: t("An open circuit", "断路"), not: t("The path is broken somewhere, so no current flows.", "电路某处断开，没有电流。") },
  short: {
    name: t("A short circuit of the source", "电源短路"),
    not: t("A wire joins the two terminals of the source with no load between.", "导线不经用电器直接连接了电源两极。"),
  },
};

interface StateCase {
  readonly lamps: 1 | 2;
  readonly closed: boolean;
  readonly extra?: "lamp" | "L1" | "both" | "cell";
  readonly broken?: Text;
  readonly k: CircuitState;
  readonly reason: Text;
}

/** stateFigure draws a lamp or two lamps in a row, a switch S and a cell, with a wire joining a and b when there is one. */
function stateFigure(c: StateCase): string {
  const w = c.lamps === 1 ? 3 : 4;
  const parts: CircuitPart[] =
    c.lamps === 1
      ? [
          { kind: "wire", from: [0, 1], to: [1, 1] },
          { kind: "lamp", from: [1, 1], to: [2, 1], label: "L" },
          { kind: "wire", from: [2, 1], to: [3, 1] },
        ]
      : [
          { kind: "wire", from: [0, 1], to: [1, 1] },
          { kind: "lamp", from: [1, 1], to: [2, 1], label: "L₁" },
          { kind: "lamp", from: [2, 1], to: [3, 1], label: "L₂" },
          { kind: "wire", from: [3, 1], to: [4, 1] },
        ];
  parts.push(
    { kind: "wire", from: [0, 1], to: [0, 3] },
    { kind: "wire", from: [w, 1], to: [w, 3] },
    { kind: "switch", from: [0, 3], to: [1, 3], label: "S", below: true, closed: c.closed },
    { kind: "cell", from: [2, 3], to: [1, 3] },
    { kind: "wire", from: [2, 3], to: [w, 3] },
  );
  const ends: Record<string, [[number, number], [number, number], number]> = {
    lamp: [[1, 1], [2, 1], 0],
    L1: [[1, 1], [2, 1], 0],
    both: [[1, 1], [3, 1], 0],
    cell: [[1, 3], [2, 3], 4],
  };
  if (!c.extra) return circuit({ parts });
  const [a, b, y] = ends[c.extra] ?? [[1, 1], [2, 1], 0];
  parts.push(
    { kind: "wire", from: a, to: [a[0], y] },
    { kind: "wire", from: [a[0], y], to: [b[0], y] },
    { kind: "wire", from: [b[0], y], to: b },
  );
  const below = y === 0;
  return circuit({
    parts,
    dots: [a, b],
    marks: [
      { at: a, label: "a", below },
      { at: b, label: "b", below },
    ],
  });
}

const stateCases: readonly StateCase[] = [
  {
    lamps: 1,
    closed: true,
    k: "closed",
    reason: t(
      "Current flows from the cell through S and the lamp and back: **a closed circuit**.",
      "电流从电源经 S 和灯泡流回电源：**通路**。",
    ),
  },
  {
    lamps: 2,
    closed: true,
    extra: "L1",
    k: "closed",
    reason: t(
      "The wire ab bypasses L₁, but current still flows through L₂, which lights: **a closed circuit**, with L₁ short-circuited.",
      "导线 ab 把 L₁ 短接了，但电流仍经过 L₂，L₂ 发光：**通路**（L₁ 被短接）。",
    ),
  },
  {
    lamps: 1,
    closed: true,
    extra: "cell",
    k: "short",
    reason: t(
      "The wire ab joins the cell's two terminals directly: **a short circuit of the source**.",
      "导线 ab 直接连接了电源两极：**电源短路**。",
    ),
  },
  {
    lamps: 1,
    closed: false,
    k: "open",
    reason: t("S is open, so the path is broken: **an open circuit**.", "S 断开，电路断开：**断路**。"),
  },
  {
    lamps: 2,
    closed: true,
    extra: "both",
    k: "short",
    reason: t(
      "The wire ab bypasses both lamps, joining the source's terminals through S alone: **a short circuit of the source**.",
      "导线 ab 把两灯都短接了，电源两极只经 S 相连：**电源短路**。",
    ),
  },
  {
    lamps: 1,
    closed: true,
    broken: t("the lamp's filament has broken", "灯丝断了"),
    k: "open",
    reason: t("A broken filament breaks the path: **an open circuit**.", "灯丝断了，电路断开：**断路**。"),
  },
  {
    lamps: 2,
    closed: true,
    k: "closed",
    reason: t("Current flows through S, L₁ and L₂ in turn: **a closed circuit**.", "电流依次经过 S、L₁、L₂：**通路**。"),
  },
  {
    lamps: 1,
    closed: false,
    extra: "cell",
    k: "short",
    reason: t(
      "Whatever S does, the wire ab joins the cell's terminals directly: **a short circuit of the source**.",
      "无论 S 是否闭合，导线 ab 都直接连接了电源两极：**电源短路**。",
    ),
  },
  { lamps: 2, closed: false, k: "open", reason: t("S is open, so no current flows: **an open circuit**.", "S 断开，没有电流：**断路**。") },
  {
    lamps: 1,
    closed: true,
    extra: "lamp",
    k: "short",
    reason: t(
      "The wire ab bypasses the only lamp, so the source's terminals are joined through S alone: **a short circuit of the source**.",
      "导线 ab 短接了唯一的灯泡，电源两极只经 S 相连：**电源短路**。",
    ),
  },
  {
    lamps: 2,
    closed: true,
    broken: t("L₂'s filament has broken", "L₂ 的灯丝断了"),
    k: "open",
    reason: t(
      "In a single path, one break stops the current everywhere: **an open circuit**.",
      "只有一条路径，一处断开处处无电流：**断路**。",
    ),
  },
  {
    lamps: 1,
    closed: false,
    extra: "lamp",
    k: "open",
    reason: t(
      "S is open, so nothing flows, wire or no wire: **an open circuit**. Closing S would short the source.",
      "S 断开，电路中没有电流：**断路**。若闭合 S 就会电源短路。",
    ),
  },
];

const openShortClosed: KnowledgePointDef = {
  id: "open-short-or-closed",
  title: t("Closed, open and short circuits", "通路、断路和短路"),
  explanation: t(
    `A circuit is in one of three states.

- **Closed circuit**: a complete path through the loads; they work.
- **Open circuit**: the path is broken, by an open switch, a loose wire or a broken filament; no current flows.
- **Short circuit**: a wire joins the two terminals of the source with no load between. The current is huge and can burn out the source: never do this.

A wire across **one** of two lamps in a row only short-circuits that lamp: it goes dark, and the other still lights.

> **Watch out.** Follow the path from one terminal of the source to the other. If you can get there along wires alone, the source is short-circuited.`,
    `电路有三种状态。

- **通路**：有经过用电器的完整路径，用电器工作。
- **断路**：电路某处断开，如开关断开、导线松脱、灯丝断了，没有电流。
- **短路**：导线不经过用电器直接连接电源两极，电流很大，会烧坏电源，绝不允许。

两灯串联时用导线连接**一盏**灯的两端，只把这盏灯短接：它不亮，另一盏仍亮。

> **注意。** 从电源一极沿电路走到另一极：若只经过导线就能到达，电源就被短路了。`,
  ),
  generate(rng) {
    const c = rng.cycle(stateCases);
    const lamps = c.lamps === 1 ? t("lamp L", "灯泡 L") : t("lamps L₁ and L₂", "灯泡 L₁ 和 L₂");
    const s = c.closed ? t("S is closed", "开关 S 闭合") : t("S is open", "开关 S 断开");
    const extra = c.extra ? t(", and a wire joins points a and b", "，并用导线连接 a、b 两点") : t("", "");
    const broken = c.broken ? t(`, and ${c.broken.en}`, `，且${c.broken["zh-CN"]}`) : t("", "");
    const keys = Object.keys(stateCategories) as CircuitState[];
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `In the circuit in the figure, with ${lamps.en}, ${s.en}${extra.en}${broken.en}. What state is the circuit in?`,
          `图中电路含有${lamps["zh-CN"]}，${s["zh-CN"]}${extra["zh-CN"]}${broken["zh-CN"]}。电路处于什么状态？`,
        ),
        correct: stateCategories[c.k].name,
        wrong: keys.filter((k) => k !== c.k).map((k) => ({ text: stateCategories[k].name, why: stateCategories[k].not })),
        order: keys.map((k) => stateCategories[k].name),
        solution: withCheck(
          c.reason,
          t(
            "From one terminal of the source to the other: through a load, wires alone, or not at all?",
            "从电源一极走到另一极：经过用电器、只经过导线，还是走不通？",
          ),
        ),
      }),
      figure: fig(
        stateFigure(c),
        `A circuit of ${lamps.en}, switch S ${c.closed ? "closed" : "open"} and a cell${c.extra ? `, with a wire from a to b across ${c.extra === "cell" ? "the cell" : c.extra === "both" ? "both lamps" : c.extra === "L1" ? "L₁" : "the lamp"}` : ""}.`,
        `由${lamps["zh-CN"]}、${c.closed ? "闭合" : "断开"}的开关 S 和电池组成的电路${c.extra ? `，导线 ab 连在${c.extra === "cell" ? "电池" : c.extra === "both" ? "两灯" : c.extra === "L1" ? "L₁" : "灯泡"}两端` : ""}。`,
      ),
    };
  },
};

type Connection = "series" | "parallel";
const connectionCategories: Record<Connection, Category> = {
  series: {
    name: t("In series", "串联"),
    not: t("There is only one path for the current, through each in turn.", "电流只有一条路径，依次通过它们。"),
  },
  parallel: {
    name: t("In parallel", "并联"),
    not: t("The current splits into separate branches, one for each.", "电流分成几条支路，各走一条。"),
  },
};

const seriesRow = (a: string, b: string) =>
  circuit({
    parts: [
      { kind: "wire", from: [0, 0], to: [1, 0] },
      { kind: "lamp", from: [1, 0], to: [2, 0], label: a },
      { kind: "lamp", from: [2, 0], to: [3, 0], label: b },
      { kind: "wire", from: [3, 0], to: [4, 0] },
      { kind: "wire", from: [0, 0], to: [0, 2] },
      { kind: "wire", from: [4, 0], to: [4, 2] },
      { kind: "switch", from: [0, 2], to: [2, 2], label: "S", below: true, closed: true },
      { kind: "cell", from: [4, 2], to: [2, 2] },
    ],
  });
const seriesCorner = (a: string, b: string) =>
  circuit({
    parts: [
      { kind: "switch", from: [0, 0], to: [1, 0], label: "S", closed: true },
      { kind: "lamp", from: [1, 0], to: [2, 0], label: a },
      { kind: "lamp", from: [2, 0], to: [2, 2], label: b, below: true },
      { kind: "wire", from: [2, 2], to: [0, 2] },
      { kind: "cell", from: [0, 2], to: [0, 0] },
    ],
  });
const parallelLadder = (a: string, b: string) =>
  circuit({
    parts: [
      { kind: "lamp", from: [1, 0], to: [2, 0], label: a },
      { kind: "lamp", from: [1, 1], to: [2, 1], label: b, below: true },
      { kind: "wire", from: [1, 0], to: [1, 1] },
      { kind: "wire", from: [2, 0], to: [2, 1] },
      { kind: "wire", from: [0, 1], to: [1, 1] },
      { kind: "wire", from: [2, 1], to: [3, 1] },
      { kind: "wire", from: [0, 1], to: [0, 3] },
      { kind: "wire", from: [3, 1], to: [3, 3] },
      { kind: "switch", from: [0, 3], to: [1.5, 3], label: "S", below: true, closed: true },
      { kind: "cell", from: [3, 3], to: [1.5, 3] },
    ],
    dots: [
      [1, 1],
      [2, 1],
    ],
  });
const parallelUpright = (a: string, b: string) =>
  circuit({
    parts: [
      { kind: "cell", from: [0, 2], to: [0, 0] },
      { kind: "switch", from: [0, 0], to: [1, 0], label: "S", closed: true },
      { kind: "wire", from: [1, 0], to: [2, 0] },
      { kind: "lamp", from: [1, 0], to: [1, 2], label: a, below: true },
      { kind: "lamp", from: [2, 0], to: [2, 2], label: b, below: true },
      { kind: "wire", from: [0, 2], to: [2, 2] },
    ],
    dots: [
      [1, 0],
      [1, 2],
    ],
  });

interface ConnectionCase {
  readonly q: Text;
  readonly k: Connection;
  readonly reason: Text;
  readonly figure?: Figure;
}
const lampsPrompt = (a: string, b: string) =>
  t(`How are lamps ${a} and ${b} connected in the circuit in the figure?`, `图中电路里，灯 ${a} 和 ${b} 是怎样连接的？`);
const connectionCases: readonly ConnectionCase[] = [
  {
    q: lampsPrompt("L₁", "L₂"),
    k: "series",
    reason: t(
      "Follow the current: it passes L₁, then L₂, along one path: **in series**.",
      "沿电流方向走：电流先过 L₁ 再过 L₂，只有一条路径：**串联**。",
    ),
    figure: fig(
      seriesRow("L₁", "L₂"),
      "Lamps L₁ and L₂ one after the other in a single loop with a cell and switch S.",
      "灯 L₁、L₂ 依次连在只有一条回路的电路中，还有电池和开关 S。",
    ),
  },
  {
    q: t(
      "A string of decorative lights all goes out when one bulb is removed. How are the bulbs connected?",
      "一串装饰小彩灯，取下其中一个，其余全部熄灭。小彩灯是怎样连接的？",
    ),
    k: "series",
    reason: t("One break stops all of them, so there is one path: **in series**.", "一处断开全部熄灭，说明只有一条路径：**串联**。"),
  },
  {
    q: lampsPrompt("L₃", "L₄"),
    k: "parallel",
    reason: t(
      "The current splits at the junctions, one branch through each lamp: **in parallel**.",
      "电流在分支点分开，每盏灯各在一条支路上：**并联**。",
    ),
    figure: fig(
      parallelUpright("L₃", "L₄"),
      "Lamps L₃ and L₄ standing side by side, each joined between the top wire and the bottom wire, with a cell and switch S.",
      "灯 L₃、L₄ 竖直并排，各自连在上、下两根导线之间，还有电池和开关 S。",
    ),
  },
  {
    q: t(
      "The lamps and the television in a home can be switched on and off separately. How are they connected?",
      "家里的电灯和电视机可以分别开关。它们是怎样连接的？",
    ),
    k: "parallel",
    reason: t("Each works on its own: **in parallel**.", "各用电器能独立工作：**并联**。"),
  },
  {
    q: t("A switch and the lamp it controls: how are they connected?", "开关和它所控制的电灯是怎样连接的？"),
    k: "series",
    reason: t("The switch must be in the lamp's path to break it: **in series**.", "开关要在电灯的路径上才能控制它：**串联**。"),
  },
  {
    q: t(
      "When one street lamp fails, the others along the street stay lit. How are they connected?",
      "一盏路灯坏了，同一条街的其他路灯仍然亮着。路灯是怎样连接的？",
    ),
    k: "parallel",
    reason: t("One failing does not affect the others: **in parallel**.", "一盏坏了不影响其他：**并联**。"),
  },
  {
    q: lampsPrompt("A", "B"),
    k: "series",
    reason: t(
      "From the cell the current goes through S, A, then B, and back, in one loop: **in series**.",
      "电流从电池出发依次经过 S、A、B 回到电池，只有一条回路：**串联**。",
    ),
    figure: fig(
      seriesCorner("A", "B"),
      "A single loop: switch S and lamp A along the top, lamp B down the right side, and the cell on the left.",
      "一条回路：上边是开关 S 和灯 A，右边是灯 B，左边是电池。",
    ),
  },
  {
    q: t(
      "A car's two headlights: when one blows, the other still shines. How are they connected?",
      "汽车的两个前大灯，一个坏了另一个仍能亮。它们是怎样连接的？",
    ),
    k: "parallel",
    reason: t("They work independently: **in parallel**.", "它们互不影响：**并联**。"),
  },
  {
    q: t(
      "In a circuit the current is the same everywhere and has only one path. How are its loads connected?",
      "某电路中电流处处相等且只有一条路径。其中的用电器是怎样连接的？",
    ),
    k: "series",
    reason: t("One path means **in series**.", "只有一条路径就是**串联**。"),
  },
  {
    q: lampsPrompt("E", "F"),
    k: "parallel",
    reason: t(
      "The two lamps sit on separate rungs between the same two junctions: **in parallel**.",
      "两盏灯分别在两个分支点之间的不同支路上：**并联**。",
    ),
    figure: fig(
      parallelLadder("E", "F"),
      "Lamps E and F on two rungs between the same two junctions, joined to a cell and switch S.",
      "灯 E、F 分别在两个分支点之间的两条支路上，与电池和开关 S 相连。",
    ),
  },
  {
    q: t(
      "The fan and the lamp of a kitchen hood can each work alone. How are they connected?",
      "厨房抽油烟机的风扇和照明灯可以单独工作。它们是怎样连接的？",
    ),
    k: "parallel",
    reason: t("Working alone means separate branches: **in parallel**.", "能单独工作，说明在不同支路：**并联**。"),
  },
  {
    q: t("A fuse and the circuit it protects: how are they connected?", "保险丝和它保护的电路是怎样连接的？"),
    k: "series",
    reason: t(
      "All the current must pass through the fuse for it to melt when there is too much: **in series**.",
      "电流过大时要熔断保险丝，全部电流都要经过它：**串联**。",
    ),
  },
];

const seriesOrParallel: KnowledgePointDef = {
  id: "series-or-parallel",
  title: t("Series and parallel circuits", "串联和并联"),
  explanation: t(
    `Loads can be joined in two ways.

- **In series**: one after another on a **single path**. One switch anywhere controls them all; if one breaks, all stop.
- **In parallel**: on **separate branches** between two junctions. Each works on its own; a switch on the main line controls all, a switch on a branch only that branch.

To tell them apart, follow the current from the positive terminal. If it never splits, the loads are in series; if it splits at a junction and joins again, the loads on different branches are in parallel.

> **Watch out.** Judge by the paths, not by how the drawing looks: lamps side by side on the page may be in series, and lamps in a row may be on separate branches.`,
    `用电器有两种连接方式。

- **串联**：依次连在**一条路径**上。一个开关控制全部；一个坏了，其余都不工作。
- **并联**：分别连在两个分支点之间的**不同支路**上。各自独立工作；干路开关控制全部，支路开关只控制本支路。

判断时从电源正极出发沿电流走：电流不分岔，用电器就是串联；在分支点分开又汇合，不同支路上的用电器就是并联。

> **注意。** 要看电流路径，不要看画法：图上并排的灯可能是串联，排成一行的灯也可能在不同支路上。`,
  ),
  generate(rng) {
    const c = rng.cycle(connectionCases);
    const keys = Object.keys(connectionCategories) as Connection[];
    const problem = choiceProblem(rng, {
      prompt: c.q,
      correct: connectionCategories[c.k].name,
      wrong: keys.filter((k) => k !== c.k).map((k) => ({ text: connectionCategories[k].name, why: connectionCategories[k].not })),
      order: keys.map((k) => connectionCategories[k].name),
      solution: withCheck(c.reason, t("One path: series. Separate branches: parallel.", "一条路径：串联；多条支路：并联。")),
    });
    return c.figure ? { ...problem, figure: c.figure } : problem;
  },
};

/** electricCircuitsMiddle teaches the parts of a circuit, its three states, and series and parallel connections. */
export const electricCircuitsMiddle: TopicDef = {
  id: "electric-circuits-middle",
  title: t("Current and Circuits", "电流和电路"),
  summary: t(
    "Name the parts of a circuit and the direction of current, tell closed, open and short circuits apart, and decide whether loads are in series or in parallel.",
    "说出电路的组成和电流方向，区分通路、断路和短路，判断用电器是串联还是并联。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-charge-middle"],
  encompasses: [],
  intro: t(
    `Press a torch's button and the bulb lights at once. Inside, charges flow round a closed loop: from the battery, through the switch and the bulb, and back. This flow is an **electric current**, and the loop is a **circuit**.

How the parts are joined decides everything: whether a lamp lights, whether one switch turns off one lamp or all, whether a fault is harmless or burns out the battery.

In this lesson we name the parts of a circuit, tell its states apart, and learn the two ways of joining loads: in series and in parallel.`,
    `按下手电筒的按钮，灯泡立刻亮了。电荷在一个闭合回路中流动：从电池出发，经过开关和灯泡，再回到电池。这种流动就是**电流**，这个回路就是**电路**。

元件怎样连接决定了一切：灯亮不亮，一个开关关一盏灯还是关全部，故障是无害的还是会烧坏电池。

这节课认识电路的组成，区分电路的状态，学习用电器的两种连接方式：串联和并联。`,
  ),
  knowledgePoints: [circuitParts, openShortClosed, seriesOrParallel],
};

// Meters and the rules of current and voltage

const dialCases: readonly (readonly [number, "small" | "large"])[] = [
  [13, "small"],
  [24, "large"],
  [7, "small"],
  [18, "large"],
  [22, "small"],
  [9, "large"],
  [16, "small"],
  [27, "large"],
  [11, "small"],
  [14, "large"],
  [26, "small"],
  [5, "large"],
];

const meterNames: Record<MeterKind, { name: Text; unit: string; quantity: Text }> = {
  A: { name: t("ammeter", "电流表"), unit: "A", quantity: t("current", "电流") },
  V: { name: t("voltmeter", "电压表"), unit: "V", quantity: t("voltage", "电压") },
};

/** readingProblem asks what a meter's dial shows, wired to the range the seed selects. */
function readingProblem(kind: MeterKind, divisions: number, range: "small" | "large") {
  const [small, large] = meterRanges[kind];
  const top = range === "small" ? small : large;
  const other = range === "small" ? large : small;
  const value = meterReading(kind, range, divisions);
  const step = show(n(top).div(n(30)));
  const m = meterNames[kind];
  const u = m.unit;
  return {
    ...quantityProblem({
      prompt: t(
        `The ${m.name.en} in the figure is wired to its "−" and "${top}" terminals. What ${m.quantity.en} does it show?`,
        `图中${m.name["zh-CN"]}接的是"−"和"${top}"两个接线柱。它的示数是多少？`,
      ),
      answer: n(value),
      unit: u,
      mistakes: [
        {
          value: n(meterReading(kind, range === "small" ? "large" : "small", divisions)),
          why: t(
            `Read the scale of the range in use, 0–${top} ${u}, not 0–${other} ${u}.`,
            `要读所用量程 0～${top} ${u} 的刻度，而不是 0～${other} ${u}。`,
          ),
        },
        { value: n(divisions), why: t("Multiply the number of divisions by the value of one division.", "要用格数乘以分度值。") },
      ],
      solution: withCheck(
        t(
          `The range is 0–${top} ${u}, 30 small divisions, so one division is $${step}\\ \\mathrm{${u}}$. The needle has turned ${divisions} divisions: $${divisions} \\times ${step} = ${qty(n(value), u)}$.`,
          `量程为 0～${top} ${u}，共 30 小格，分度值为 $${step}\\ \\mathrm{${u}}$。指针偏过 ${divisions} 小格：$${divisions} \\times ${step} = ${qty(n(value), u)}$。`,
        ),
        t(
          `On the other scale the same needle reads ${show(n(meterReading(kind, range === "small" ? "large" : "small", divisions)))} ${u}, ${range === "small" ? "5 times" : "a fifth of"} this, as the ranges differ by 5 times. ✓`,
          `同一位置在另一量程读作 ${show(n(meterReading(kind, range === "small" ? "large" : "small", divisions)))} ${u}，是它的${range === "small" ? " 5 倍" : " 1/5"}，与两量程之比相符。✓`,
        ),
      ),
    }),
    figure: fig(
      meterDial({ kind, divisions, range }),
      `The dial of a laboratory ${m.name.en}, scales 0–${small} and 0–${large} ${u}, wired to "−" and "${top}"; the needle is ${divisions} small divisions from zero.`,
      `实验室${m.name["zh-CN"]}的表盘，量程 0～${small} ${u} 和 0～${large} ${u}，接"−"和"${top}"接线柱；指针偏过 ${divisions} 小格。`,
    ),
  };
}

const readingAmmeter: KnowledgePointDef = {
  id: "reading-an-ammeter",
  title: t("Reading an ammeter", "电流表的读数"),
  explanation: t(
    `A laboratory **ammeter** has three terminals: "−", "0.6" and "3". Wired to "−" and "0.6", it reads up to $0.6\\ \\mathrm{A}$; to "−" and "3", up to $3\\ \\mathrm{A}$. The dial has both scales, each of **30 small divisions**:

| Range | One division |
| --- | --- |
| $0$–$0.6\\ \\mathrm{A}$ | $0.02\\ \\mathrm{A}$ |
| $0$–$3\\ \\mathrm{A}$ | $0.1\\ \\mathrm{A}$ |

To read it: see which range is wired, find one division's value, count the divisions the needle has turned, and multiply. Current is measured in **amperes** (A); $1\\ \\mathrm{A} = 1000\\ \\mathrm{mA}$.

> **Watch out.** The same needle position reads 5 times as much on the large range as on the small. Read the scale of the terminals in use.`,
    `实验室用的**电流表**有三个接线柱："−"、"0.6"和"3"。接"−"和"0.6"时量程为 $0.6\\ \\mathrm{A}$，接"−"和"3"时量程为 $3\\ \\mathrm{A}$。表盘上有两排刻度，各分 **30 小格**：

| 量程 | 分度值 |
| --- | --- |
| $0$～$0.6\\ \\mathrm{A}$ | $0.02\\ \\mathrm{A}$ |
| $0$～$3\\ \\mathrm{A}$ | $0.1\\ \\mathrm{A}$ |

读数时：先看所接量程，确定分度值，再数指针偏过的格数，相乘。电流的单位是**安培**（A），$1\\ \\mathrm{A} = 1000\\ \\mathrm{mA}$。

> **注意。** 指针在同一位置时，大量程的读数是小量程的 5 倍。要读所接量程的刻度。`,
  ),
  generate(rng) {
    const [d, range] = rng.cycle(dialCases);
    return readingProblem("A", d, range);
  },
};

const ammeterBank: readonly Situation[] = [
  {
    q: t("How must an ammeter be connected to measure the current through a lamp?", "用电流表测通过灯泡的电流，电流表应怎样连接？"),
    a: t("In series with the lamp", "与灯泡串联"),
    wrong: [
      {
        text: t("In parallel with the lamp", "与灯泡并联"),
        why: t("An ammeter has almost no resistance; across the lamp it would short it.", "电流表电阻很小，与灯并联会把灯短路。"),
      },
      {
        text: t("Either way", "串联、并联都可以"),
        why: t("Only in series does the lamp's current pass through it.", "只有串联，灯的电流才通过电流表。"),
      },
    ],
    reason: t("The current to be measured must pass through it: **in series with the lamp**.", "被测电流要流过电流表：**与灯泡串联**。"),
  },
  {
    q: t("Why must an ammeter never be wired straight across a battery?", "为什么绝不允许把电流表直接接在电源两极上？"),
    a: t("Its resistance is tiny, so a huge current would burn it out", "它的电阻很小，电流会很大而烧坏电流表"),
    wrong: [
      { text: t("It would read zero", "它会读数为零"), why: t("It would read off the scale, not zero.", "读数会超出量程，而不是零。") },
      { text: t("The battery would charge", "电池会被充电"), why: t("Nothing charges the battery here.", "这里没有给电池充电。") },
    ],
    reason: t(
      "An ammeter is almost a plain wire: **its resistance is tiny, so a huge current would burn it out**.",
      "电流表相当于一根导线：**它的电阻很小，电流会很大而烧坏电流表**。",
    ),
  },
  {
    q: t("The ammeter's needle swings backwards, below zero. What is wrong?", "闭合开关后，电流表指针向左偏（反偏）。原因是？"),
    a: t("Its terminals are wired the wrong way round", "正负接线柱接反了"),
    wrong: [
      {
        text: t("The range is too small", "量程太小"),
        why: t("Too small a range swings it past full scale, to the right.", "量程太小会使指针向右偏过满刻度。"),
      },
      { text: t("The circuit is open", "电路断路"), why: t("Then the needle would not move at all.", "断路时指针不动。") },
    ],
    reason: t(
      "Current must enter at the + terminal and leave at −: **its terminals are wired the wrong way round**.",
      "电流要从正接线柱流入、负接线柱流出：**正负接线柱接反了**。",
    ),
  },
  {
    q: t("The needle swings hard past the end of the scale. What is wrong?", "闭合开关后，电流表指针偏转超过了最大刻度。原因是？"),
    a: t("The range is too small", "所选量程太小"),
    wrong: [
      { text: t("The terminals are reversed", "正负接线柱接反了"), why: t("That swings it backwards.", "那会使指针反偏。") },
      { text: t("The range is too large", "所选量程太大"), why: t("Too large a range gives a small swing.", "量程太大，指针偏转很小。") },
    ],
    reason: t(
      "The current is more than the range: **the range is too small**. Switch to the 3 A terminal.",
      "电流超过量程：**所选量程太小**，应换用 3 A 量程。",
    ),
  },
  {
    q: t("The current is unknown. Which range should you try first?", "不知道被测电流大小时，应先用哪个量程？"),
    a: t("The large range, touching the wire on briefly", "先用大量程试触"),
    wrong: [
      {
        text: t("The small range", "小量程"),
        why: t("A large current could burn out the meter on the small range.", "若电流较大，小量程可能被烧坏。"),
      },
      { text: t("Either; it does not matter", "随便哪个"), why: t("A wrong guess can damage the meter.", "选错可能损坏电表。") },
    ],
    reason: t(
      "Try the large range briefly, and switch to the small one if the swing is small: **the large range, touching the wire on briefly**.",
      "先用大量程试触，偏转小再换小量程：**先用大量程试触**。",
    ),
  },
  {
    q: t("The needle barely moves on the 0–3 A range. What should you do?", "用 0～3 A 量程时指针偏转很小。应该怎样做？"),
    a: t("Change to the 0–0.6 A range for a more accurate reading", "改用 0～0.6 A 量程，读数更精确"),
    wrong: [
      {
        text: t("Swap the terminals", "交换正负接线柱"),
        why: t("The needle is moving the right way; it is just small.", "指针方向正确，只是偏转小。"),
      },
      {
        text: t("Nothing; a small swing is best", "不用改，偏转小最好"),
        why: t("A small swing is read less accurately.", "偏转小，读数误差大。"),
      },
    ],
    reason: t(
      "A smaller division gives a finer reading: **change to the 0–0.6 A range for a more accurate reading**.",
      "小量程分度值小，读数更精确：**改用 0～0.6 A 量程**。",
    ),
  },
  {
    q: t("Which is about the current through a classroom fluorescent lamp?", "教室里日光灯正常工作时的电流约为？"),
    a: t("About 0.2 A", "约 0.2 A"),
    wrong: [
      { text: t("About 20 A", "约 20 A"), why: t("That is far more than a whole home's lighting.", "那比全家照明的电流还大得多。") },
      { text: t("About 0.2 mA", "约 0.2 mA"), why: t("That is the current of a calculator.", "那是计算器的电流。") },
    ],
    reason: t(
      "A 40 W lamp on 220 V takes a few tenths of an ampere: **about 0.2 A**.",
      "40 W 的灯接 220 V，电流约零点几安：**约 0.2 A**。",
    ),
  },
  {
    q: t("Which is about the current through a home air conditioner?", "家用空调正常工作时的电流约为？"),
    a: t("About 5 A", "约 5 A"),
    wrong: [
      { text: t("About 0.05 A", "约 0.05 A"), why: t("That is less than a small lamp.", "那比一盏小灯还小。") },
      { text: t("About 500 A", "约 500 A"), why: t("That would melt the household wiring.", "那会熔断家庭电路的导线。") },
    ],
    reason: t("An air conditioner of about a kilowatt on 220 V: **about 5 A**.", "空调功率约 1 kW，接 220 V：**约 5 A**。"),
  },
  {
    q: t("$0.25\\ \\mathrm{A}$ is how many milliamperes?", "$0.25\\ \\mathrm{A}$ 等于多少毫安？"),
    a: t("250 mA", "250 mA"),
    wrong: [
      { text: t("25 mA", "25 mA"), why: t("1 A is 1000 mA, not 100 mA.", "1 A = 1000 mA，不是 100 mA。") },
      { text: t("2500 mA", "2500 mA"), why: t("Multiply by 1000, not 10000.", "乘以 1000，不是 10000。") },
    ],
    reason: t(
      "$1\\ \\mathrm{A} = 1000\\ \\mathrm{mA}$: $0.25 \\times 1000 =$ **250 mA**.",
      "$1\\ \\mathrm{A} = 1000\\ \\mathrm{mA}$：$0.25 \\times 1000 =$ **250 mA**。",
    ),
  },
  {
    q: t("An ammeter is put in parallel with a lamp by mistake. What happens to the lamp?", "电流表误与灯泡并联。灯泡会怎样？"),
    a: t("It goes out, short-circuited by the meter", "灯泡被短路而熄灭"),
    wrong: [
      {
        text: t("It burns brighter", "灯泡变亮"),
        why: t("The current goes round the lamp, through the meter.", "电流绕过灯泡，从电流表流过。"),
      },
      {
        text: t("Nothing changes", "没有变化"),
        why: t("The meter's tiny resistance takes the current.", "电流表电阻很小，电流几乎都从它流过。"),
      },
    ],
    reason: t(
      "The meter is like a wire across the lamp: **it goes out, short-circuited by the meter**.",
      "电流表相当于导线接在灯两端：**灯泡被短路而熄灭**。",
    ),
  },
];

const usingAmmeter = bank(
  "using-an-ammeter",
  t("Using an ammeter", "电流表的使用"),
  t(
    `Rules for using an ammeter:

1. Connect it **in series** with what you measure.
2. Let the current **enter at "+"** (the "0.6" or "3" terminal) and leave at "−".
3. Choose the **range**: if you do not know the current, touch the wire on briefly with the large range first.
4. **Never** wire it straight across the power source.

Signs of a mistake: a needle swinging backwards means the terminals are reversed; a needle hitting the end means the range is too small; a tiny swing means the range is too large.

> **Watch out.** An ammeter has almost no resistance. In parallel with a lamp it short-circuits the lamp; across the source it burns out.`,
    `电流表的使用规则：

1. 电流表要与被测用电器**串联**。
2. 电流从**"+"接线柱流入**（"0.6"或"3"），从"−"接线柱流出。
3. 选择合适的**量程**：不知道电流大小时，先用大量程**试触**。
4. **绝不允许**把电流表直接接到电源两极。

出错的表现：指针反偏是正负接线柱接反；指针偏过最大刻度是量程太小；偏转太小是量程太大。

> **注意。** 电流表的电阻很小。与灯并联会把灯短路，直接接在电源两极会烧坏电表。`,
  ),
  ammeterBank,
  t("In series, + in, − out, large range first, never across the source.", "串联，正进负出，先大量程试触，不能直接接电源。"),
);

const parallelMeters = (labelOne: string) =>
  circuit({
    parts: [
      { kind: "lamp", from: [1, 0], to: [2, 0], label: "L₁" },
      { kind: "ammeter", from: [2, 0], to: [3, 0], label: labelOne },
      { kind: "lamp", from: [1, 1], to: [3, 1], label: "L₂", below: true },
      { kind: "wire", from: [1, 0], to: [1, 1] },
      { kind: "wire", from: [3, 0], to: [3, 1] },
      { kind: "wire", from: [0, 1], to: [1, 1] },
      { kind: "wire", from: [3, 1], to: [4, 1] },
      { kind: "ammeter", from: [0, 3], to: [0, 1], label: "A" },
      { kind: "wire", from: [4, 1], to: [4, 3] },
      { kind: "switch", from: [0, 3], to: [2, 3], label: "S", below: true, closed: true },
      { kind: "cell", from: [4, 3], to: [2, 3] },
    ],
    dots: [
      [1, 1],
      [3, 1],
    ],
  });
const parallelMetersFigure = () =>
  fig(
    parallelMeters("A₁"),
    "Lamps L₁ and L₂ in parallel; ammeter A₁ is in L₁'s branch and ammeter A in the main line, with switch S and a cell.",
    "灯 L₁、L₂ 并联；电流表 A₁ 在 L₁ 支路上，电流表 A 在干路上，还有开关 S 和电池。",
  );

const currentRuleCases = [
  { mode: "branch", I: 0.9, I1: 0.36 },
  { mode: "main", I1: 0.24, I2: 0.38 },
  { mode: "series", I: 0.32 },
  { mode: "needle", d: 8 },
  { mode: "branch", I: 1.2, I1: 0.5 },
  { mode: "main", I1: 0.3, I2: 0.45 },
  { mode: "series", I: 0.18 },
  { mode: "needle", d: 12 },
  { mode: "branch", I: 0.75, I1: 0.28 },
  { mode: "main", I1: 0.42, I2: 0.16 },
  { mode: "series", I: 0.46 },
  { mode: "needle", d: 15 },
] as const;

const currentRules: KnowledgePointDef = {
  id: "current-in-series-and-parallel",
  title: t("Current in series and parallel circuits", "串、并联电路中电流的规律"),
  explanation: t(
    `Measuring with ammeters shows two rules.

- **In series**, the current is the **same** everywhere: $I = I_1 = I_2$.
- **In parallel**, the main current is the **sum** of the branch currents: $I = I_1 + I_2$.

A common puzzle: the main-line ammeter and a branch ammeter point to the **same** place. The main current is the larger, so the main meter must be on the $0$–$3\\ \\mathrm{A}$ range and the branch meter on $0$–$0.6\\ \\mathrm{A}$: the main current is 5 times the branch current.

> **Watch out.** Two lamps carrying equal currents need not be in series: equal lamps in parallel also carry equal currents.`,
    `用电流表测量得到两条规律。

- **串联**电路中电流**处处相等**：$I = I_1 = I_2$。
- **并联**电路中干路电流等于各支路电流**之和**：$I = I_1 + I_2$。

常见题：干路电流表和支路电流表指针**位置相同**。干路电流较大，所以干路表用 $0$～$3\\ \\mathrm{A}$ 量程，支路表用 $0$～$0.6\\ \\mathrm{A}$ 量程，干路电流是该支路电流的 5 倍。

> **注意。** 两灯电流相等不一定是串联：规格相同的两灯并联，电流也相等。`,
  ),
  generate(rng) {
    const c = rng.cycle(currentRuleCases);
    if (c.mode === "series") {
      const svg = circuit({
        parts: [
          { kind: "wire", from: [0, 0], to: [1, 0] },
          { kind: "lamp", from: [1, 0], to: [2, 0], label: "L₁" },
          { kind: "lamp", from: [2, 0], to: [3, 0], label: "L₂" },
          { kind: "wire", from: [3, 0], to: [4, 0] },
          { kind: "ammeter", from: [0, 2], to: [0, 0], label: "A" },
          { kind: "wire", from: [4, 0], to: [4, 2] },
          { kind: "switch", from: [0, 2], to: [2, 2], label: "S", below: true, closed: true },
          { kind: "cell", from: [4, 2], to: [2, 2] },
        ],
      });
      return {
        ...quantityProblem({
          prompt: t(
            `In the circuit in the figure, the ammeter reads $${qty(n(c.I), "A")}$. What is the current through L₂?`,
            `图中电路里，电流表示数为 $${qty(n(c.I), "A")}$。通过 L₂ 的电流是多少？`,
          ),
          answer: n(c.I),
          unit: "A",
          mistakes: [
            {
              value: n(c.I).div(n(2)),
              why: t("In series the current does not split; it is the same everywhere.", "串联电路中电流不分流，处处相等。"),
            },
          ],
          solution: withCheck(
            t(
              `L₁, L₂ and the ammeter are in series, so the current is the same everywhere: $I_2 = ${qty(n(c.I), "A")}$.`,
              `L₁、L₂ 和电流表串联，电流处处相等：$I_2 = ${qty(n(c.I), "A")}$。`,
            ),
            t("There is only one path, so no current can go elsewhere. ✓", "只有一条路径，电流无处分流。✓"),
          ),
        }),
        figure: fig(svg, "Lamps L₁ and L₂ in series with an ammeter A, switch S and a cell.", "灯 L₁、L₂ 与电流表 A、开关 S、电池串联。"),
      };
    }
    if (c.mode === "branch") {
      const I2 = n(c.I).sub(n(c.I1));
      return {
        ...quantityProblem({
          prompt: t(
            `In the circuit in the figure, ammeter A reads $${qty(n(c.I), "A")}$ and A₁ reads $${qty(n(c.I1), "A")}$. What is the current through L₂?`,
            `图中电路里，电流表 A 的示数为 $${qty(n(c.I), "A")}$，A₁ 的示数为 $${qty(n(c.I1), "A")}$。通过 L₂ 的电流是多少？`,
          ),
          answer: I2,
          unit: "A",
          mistakes: [
            {
              value: n(c.I).add(n(c.I1)),
              why: t("A is in the main line; it already includes L₁'s current.", "A 在干路上，已包含 L₁ 的电流。"),
            },
            { value: n(c.I1), why: t("A₁ measures only L₁'s branch.", "A₁ 只测 L₁ 支路的电流。") },
          ],
          solution: withCheck(
            t(
              `A measures the main current and A₁ the current in L₁: $I_2 = I - I_1 = ${show(n(c.I))} - ${show(n(c.I1))} = ${qty(I2, "A")}$.`,
              `A 测干路电流，A₁ 测 L₁ 的电流：$I_2 = I - I_1 = ${show(n(c.I))} - ${show(n(c.I1))} = ${qty(I2, "A")}$。`,
            ),
            t(
              `$${show(n(c.I1))} + ${show(I2)} = ${show(n(c.I))}$, the main current. ✓`,
              `$${show(n(c.I1))} + ${show(I2)} = ${show(n(c.I))}$，正是干路电流。✓`,
            ),
          ),
        }),
        figure: parallelMetersFigure(),
      };
    }
    if (c.mode === "main") {
      const I = n(c.I1).add(n(c.I2));
      return {
        ...quantityProblem({
          prompt: t(
            `In the circuit in the figure, A₁ reads $${qty(n(c.I1), "A")}$, and the current through L₂ is $${qty(n(c.I2), "A")}$. What does ammeter A read?`,
            `图中电路里，A₁ 的示数为 $${qty(n(c.I1), "A")}$，通过 L₂ 的电流为 $${qty(n(c.I2), "A")}$。电流表 A 的示数是多少？`,
          ),
          answer: I,
          unit: "A",
          mistakes: [
            { value: n(c.I1), why: t("A is in the main line, carrying both branches' currents.", "A 在干路上，通过两条支路电流之和。") },
          ],
          solution: withCheck(
            t(
              `A is in the main line: $I = I_1 + I_2 = ${show(n(c.I1))} + ${show(n(c.I2))} = ${qty(I, "A")}$.`,
              `A 在干路上：$I = I_1 + I_2 = ${show(n(c.I1))} + ${show(n(c.I2))} = ${qty(I, "A")}$。`,
            ),
            t("The main current is larger than either branch current. ✓", "干路电流大于任一支路电流。✓"),
          ),
        }),
        figure: parallelMetersFigure(),
      };
    }
    const Imain = n(meterReading("A", "large", c.d));
    const I1 = n(meterReading("A", "small", c.d));
    const I2 = Imain.sub(I1);
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit in the figure, the needles of A and A₁ point to the same place, ${c.d} small divisions from zero. What is the current through L₂?`,
          `图中电路里，电流表 A 和 A₁ 的指针偏转到同一位置，都偏过 ${c.d} 小格。通过 L₂ 的电流是多少？`,
        ),
        answer: I2,
        unit: "A",
        mistakes: [
          {
            value: 0,
            why: t("A carries more current than A₁, so they must be on different ranges.", "A 的电流比 A₁ 大，两表必定用了不同量程。"),
          },
          { value: I1, why: t("That is L₁'s current; subtract it from the main current.", "那是 L₁ 的电流，要用干路电流减去它。") },
        ],
        solution: withCheck(
          t(
            `The main current is larger, so A is on 0–3 A and reads $${c.d} \\times 0.1 = ${qty(Imain, "A")}$; A₁ is on 0–0.6 A and reads $${c.d} \\times 0.02 = ${qty(I1, "A")}$. So $I_2 = ${show(Imain)} - ${show(I1)} = ${qty(I2, "A")}$.`,
            `干路电流较大，A 用 0～3 A 量程，示数 $${c.d} \\times 0.1 = ${qty(Imain, "A")}$；A₁ 用 0～0.6 A 量程，示数 $${c.d} \\times 0.02 = ${qty(I1, "A")}$。所以 $I_2 = ${show(Imain)} - ${show(I1)} = ${qty(I2, "A")}$。`,
          ),
          t(
            `The main current is 5 times A₁'s, as the ranges are: $${show(Imain)} = 5 \\times ${show(I1)}$. ✓`,
            `干路电流是 A₁ 示数的 5 倍，与量程之比一致：$${show(Imain)} = 5 \\times ${show(I1)}$。✓`,
          ),
        ),
      }),
      figure: parallelMetersFigure(),
    };
  },
};

/** currentAndAmmeterMiddle teaches reading and using an ammeter and the rules of current in series and parallel. */
export const currentAndAmmeterMiddle: TopicDef = {
  id: "current-and-ammeter-middle",
  title: t("Measuring Current", "电流的测量"),
  summary: t(
    "Read a laboratory ammeter on either range, use it correctly, and apply the rules of current in series and parallel circuits.",
    "读出实验室电流表在两个量程上的示数，正确使用电流表，运用串、并联电路中电流的规律。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electric-circuits-middle"],
  encompasses: [{ topic: "electric-circuits-middle", weight: 0.2 }],
  intro: t(
    `A current can be large or small: a calculator takes a fraction of a milliampere, an electric kettle several amperes. To know how much is flowing we measure it with an **ammeter**.

An ammeter must be used by its rules, or it gives wrong readings or burns out. With it we can find how current behaves in series and in parallel circuits.

In this lesson we read an ammeter on its two ranges, learn the rules for using it, and find the current in each part of a circuit.`,
    `电流有大有小：计算器的电流不到 1 毫安，电水壶的电流有好几安。要知道电流有多大，就要用**电流表**来测量。

电流表必须按规则使用，否则读数错误甚至烧坏电表。用它可以研究串联和并联电路中电流的规律。

这节课读出电流表两个量程的示数，学习它的使用规则，求出电路各部分的电流。`,
  ),
  knowledgePoints: [readingAmmeter, usingAmmeter, currentRules],
};

const readingVoltmeter: KnowledgePointDef = {
  id: "reading-a-voltmeter",
  title: t("Reading a voltmeter", "电压表的读数"),
  explanation: t(
    `**Voltage** drives the current; it is measured in **volts** (V) with a **voltmeter**. A laboratory voltmeter has terminals "−", "3" and "15", and two scales of **30 small divisions**:

| Range | One division |
| --- | --- |
| $0$–$3\\ \\mathrm{V}$ | $0.1\\ \\mathrm{V}$ |
| $0$–$15\\ \\mathrm{V}$ | $0.5\\ \\mathrm{V}$ |

Read it as an ammeter: the range in use, one division's value, the number of divisions. $1\\ \\mathrm{kV} = 1000\\ \\mathrm{V}$, $1\\ \\mathrm{V} = 1000\\ \\mathrm{mV}$.

> **Watch out.** Again the large range reads 5 times the small one at the same needle position.`,
    `**电压**是形成电流的原因，单位是**伏特**（V），用**电压表**测量。实验室电压表有"−"、"3"、"15"三个接线柱，两排刻度各分 **30 小格**：

| 量程 | 分度值 |
| --- | --- |
| $0$～$3\\ \\mathrm{V}$ | $0.1\\ \\mathrm{V}$ |
| $0$～$15\\ \\mathrm{V}$ | $0.5\\ \\mathrm{V}$ |

读数方法与电流表相同：看量程，定分度值，数格数。$1\\ \\mathrm{kV} = 1000\\ \\mathrm{V}$，$1\\ \\mathrm{V} = 1000\\ \\mathrm{mV}$。

> **注意。** 指针在同一位置时，大量程的读数仍是小量程的 5 倍。`,
  ),
  generate(rng) {
    const [d, range] = rng.cycle(dialCases);
    return readingProblem("V", d, range);
  },
};

const seriesVoltmeters = () =>
  circuit({
    parts: [
      { kind: "wire", from: [0, 1], to: [1, 1] },
      { kind: "lamp", from: [1, 1], to: [2, 1], label: "L₁", below: true },
      { kind: "lamp", from: [2, 1], to: [3, 1], label: "L₂" },
      { kind: "wire", from: [3, 1], to: [4, 1] },
      { kind: "wire", from: [1, 1], to: [1, 0] },
      { kind: "voltmeter", from: [1, 0], to: [2, 0], label: "V₁" },
      { kind: "wire", from: [2, 0], to: [2, 1] },
      { kind: "wire", from: [2, 1], to: [2, 2] },
      { kind: "voltmeter", from: [2, 2], to: [3, 2], label: "V₂", below: true },
      { kind: "wire", from: [3, 2], to: [3, 1] },
      { kind: "wire", from: [0, 1], to: [0, 3] },
      { kind: "wire", from: [4, 1], to: [4, 3] },
      { kind: "switch", from: [0, 3], to: [2, 3], label: "S", below: true, closed: true },
      { kind: "cell", from: [4, 3], to: [2, 3] },
    ],
    dots: [
      [1, 1],
      [2, 1],
      [3, 1],
    ],
  });
const seriesVoltmetersFigure = () =>
  fig(
    seriesVoltmeters(),
    "Lamps L₁ and L₂ in series with switch S and a battery; voltmeter V₁ is across L₁ and voltmeter V₂ across L₂.",
    "灯 L₁、L₂ 与开关 S、电池串联；电压表 V₁ 接在 L₁ 两端，电压表 V₂ 接在 L₂ 两端。",
  );

const voltageRuleCases = [
  { mode: "total", U1: 1.2, U2: 1.8 },
  { mode: "split", U: 6, U1: 2.4 },
  { mode: "parallel", U: 3 },
  { mode: "cells", k: 3 },
  { mode: "total", U1: 2.5, U2: 3.5 },
  { mode: "split", U: 4.5, U1: 1.7 },
  { mode: "parallel", U: 4.5 },
  { mode: "cells", k: 4 },
  { mode: "total", U1: 3.6, U2: 2.4 },
  { mode: "split", U: 9, U1: 5.5 },
  { mode: "parallel", U: 6 },
  { mode: "cells", k: 2 },
] as const;

const voltageRules: KnowledgePointDef = {
  id: "voltage-in-series-and-parallel",
  title: t("Voltage in series and parallel circuits", "串、并联电路中电压的规律"),
  explanation: t(
    `Measuring with voltmeters shows two rules.

- **In series**, the total voltage is the **sum** of the parts: $U = U_1 + U_2$.
- **In parallel**, every branch has the **same** voltage as the source: $U = U_1 = U_2$.

Cells in series add their voltages: a dry cell gives $1.5\\ \\mathrm{V}$, so three in series give $4.5\\ \\mathrm{V}$.

> **Watch out.** Read which part a voltmeter is across: follow its two wires to the two ends of what it measures.`,
    `用电压表测量得到两条规律。

- **串联**电路两端的总电压等于各部分电压**之和**：$U = U_1 + U_2$。
- **并联**电路中各支路两端电压**相等**，都等于电源电压：$U = U_1 = U_2$。

电池串联时电压相加：一节干电池 $1.5\\ \\mathrm{V}$，三节串联 $4.5\\ \\mathrm{V}$。

> **注意。** 要看清电压表并联在哪部分两端：沿它的两根导线找到被测部分的两端。`,
  ),
  generate(rng) {
    const c = rng.cycle(voltageRuleCases);
    if (c.mode === "cells") {
      const U = n(1.5).mul(n(c.k));
      return quantityProblem({
        prompt: t(
          `A torch holds ${c.k} new dry cells in series. What voltage do they give together?`,
          `手电筒里装有 ${c.k} 节串联的新干电池。电池组的电压是多少？`,
        ),
        answer: U,
        unit: "V",
        mistakes: [{ value: 1.5, why: t("Cells in series add their voltages.", "串联电池组的电压是各节电压之和。") }],
        solution: withCheck(
          t(
            `Each dry cell gives $1.5\\ \\mathrm{V}$, and in series they add: $${c.k} \\times 1.5 = ${qty(U, "V")}$.`,
            `每节干电池 $1.5\\ \\mathrm{V}$，串联时电压相加：$${c.k} \\times 1.5 = ${qty(U, "V")}$。`,
          ),
          t(
            `$${show(U)} \\div ${c.k} = 1.5\\ \\mathrm{V}$, one cell. ✓`,
            `$${show(U)} \\div ${c.k} = 1.5\\ \\mathrm{V}$，正是一节的电压。✓`,
          ),
        ),
      });
    }
    if (c.mode === "parallel")
      return {
        ...quantityProblem({
          prompt: t(
            `Lamps L₁ and L₂ are in parallel across a battery of $${qty(n(c.U), "V")}$, as in the figure. What is the voltage across L₂?`,
            `如图，灯 L₁、L₂ 并联在电压为 $${qty(n(c.U), "V")}$ 的电源两端。L₂ 两端的电压是多少？`,
          ),
          answer: n(c.U),
          unit: "V",
          mistakes: [
            {
              value: n(c.U).div(n(2)),
              why: t(
                "In parallel the voltage is not shared; each branch has the full voltage.",
                "并联时电压不分配，各支路电压都等于电源电压。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `Both lamps are joined directly across the battery: $U_2 = U = ${qty(n(c.U), "V")}$.`,
              `两灯都直接接在电源两端：$U_2 = U = ${qty(n(c.U), "V")}$。`,
            ),
            t("Each branch runs between the same two junctions, so the same voltage. ✓", "各支路都接在相同的两点之间，电压相同。✓"),
          ),
        }),
        figure: fig(
          parallelLadder("L₁", "L₂"),
          "Lamps L₁ and L₂ in parallel, joined to switch S and a battery.",
          "灯 L₁、L₂ 并联，与开关 S 和电池相连。",
        ),
      };
    if (c.mode === "total") {
      const U = n(c.U1).add(n(c.U2));
      return {
        ...quantityProblem({
          prompt: t(
            `In the circuit in the figure, V₁ reads $${qty(n(c.U1), "V")}$ and V₂ reads $${qty(n(c.U2), "V")}$. What is the voltage of the battery?`,
            `图中电路里，V₁ 的示数为 $${qty(n(c.U1), "V")}$，V₂ 的示数为 $${qty(n(c.U2), "V")}$。电源电压是多少？`,
          ),
          answer: U,
          unit: "V",
          mistakes: [
            { value: n(c.U2), why: t("In series the voltages of the parts add up to the total.", "串联电路各部分电压之和等于总电压。") },
          ],
          solution: withCheck(
            t(
              `L₁ and L₂ are in series, V₁ across L₁ and V₂ across L₂: $U = U_1 + U_2 = ${show(n(c.U1))} + ${show(n(c.U2))} = ${qty(U, "V")}$.`,
              `L₁、L₂ 串联，V₁ 测 L₁ 的电压，V₂ 测 L₂ 的电压：$U = U_1 + U_2 = ${show(n(c.U1))} + ${show(n(c.U2))} = ${qty(U, "V")}$。`,
            ),
            t("The total is larger than either part. ✓", "总电压大于任一部分的电压。✓"),
          ),
        }),
        figure: seriesVoltmetersFigure(),
      };
    }
    const U2 = n(c.U).sub(n(c.U1));
    return {
      ...quantityProblem({
        prompt: t(
          `In the circuit in the figure, the battery gives $${qty(n(c.U), "V")}$ and V₁ reads $${qty(n(c.U1), "V")}$. What does V₂ read?`,
          `图中电路里，电源电压为 $${qty(n(c.U), "V")}$，V₁ 的示数为 $${qty(n(c.U1), "V")}$。V₂ 的示数是多少？`,
        ),
        answer: U2,
        unit: "V",
        mistakes: [
          { value: n(c.U1), why: t("Only equal lamps share the voltage equally.", "只有规格相同的两灯电压才相等。") },
          { value: n(c.U), why: t("In series the source voltage is shared between the lamps.", "串联时电源电压分配在两灯上。") },
        ],
        solution: withCheck(
          t(
            `In series $U = U_1 + U_2$, so $U_2 = ${show(n(c.U))} - ${show(n(c.U1))} = ${qty(U2, "V")}$.`,
            `串联时 $U = U_1 + U_2$，所以 $U_2 = ${show(n(c.U))} - ${show(n(c.U1))} = ${qty(U2, "V")}$。`,
          ),
          t(
            `$${show(n(c.U1))} + ${show(U2)} = ${show(n(c.U))}$, the battery's voltage. ✓`,
            `$${show(n(c.U1))} + ${show(U2)} = ${show(n(c.U))}$，正是电源电压。✓`,
          ),
        ),
      }),
      figure: seriesVoltmetersFigure(),
    };
  },
};

const voltmeterBank: readonly Situation[] = [
  {
    q: t("How must a voltmeter be connected to measure the voltage across a lamp?", "用电压表测灯泡两端的电压，电压表应怎样连接？"),
    a: t("In parallel with the lamp", "与灯泡并联"),
    wrong: [
      {
        text: t("In series with the lamp", "与灯泡串联"),
        why: t(
          "A voltmeter has a huge resistance; in series it would almost stop the current.",
          "电压表电阻很大，串联会使电路几乎没有电流。",
        ),
      },
      {
        text: t("Either way", "串联、并联都可以"),
        why: t("It must be across the two ends of what it measures.", "它必须接在被测部分的两端。"),
      },
    ],
    reason: t("It compares the two ends of the lamp: **in parallel with the lamp**.", "它测的是灯两端之间的电压：**与灯泡并联**。"),
  },
  {
    q: t("Can a voltmeter be wired straight across a battery?", "电压表能直接接在电源两极上吗？"),
    a: t("Yes; it then reads the battery's voltage", "能，测的是电源电压"),
    wrong: [
      {
        text: t("No, it would burn out", "不能，会烧坏"),
        why: t("Its huge resistance lets almost no current through.", "它电阻很大，几乎没有电流通过。"),
      },
      { text: t("No, it would read zero", "不能，示数为零"), why: t("It reads the source's voltage.", "它会显示电源电压。") },
    ],
    reason: t(
      "A voltmeter takes almost no current: **yes; it then reads the battery's voltage**.",
      "电压表几乎不通过电流：**能，测的是电源电压**。",
    ),
  },
  {
    q: t("A voltmeter is put in series with a lamp by mistake. What happens?", "电压表误与灯泡串联。会怎样？"),
    a: t("The lamp goes out, and the meter reads about the source's voltage", "灯不亮，电压表示数接近电源电压"),
    wrong: [
      { text: t("The meter burns out", "电压表被烧坏"), why: t("Its huge resistance keeps the current tiny.", "它电阻很大，电流很小。") },
      { text: t("The lamp lights as before", "灯照常发光"), why: t("The current is far too small to light it.", "电流太小，灯不能发光。") },
    ],
    reason: t(
      "Its huge resistance takes almost all the voltage: **the lamp goes out, and the meter reads about the source's voltage**.",
      "电压表电阻很大，几乎分得全部电压：**灯不亮，电压表示数接近电源电压**。",
    ),
  },
  {
    q: t("What is the voltage of one new dry cell?", "一节新干电池的电压是多少？"),
    a: t("1.5 V", "1.5 V"),
    wrong: [
      { text: t("2 V", "2 V"), why: t("That is a lead-acid cell.", "那是一节铅蓄电池的电压。") },
      { text: t("220 V", "220 V"), why: t("That is the household supply.", "那是家庭电路的电压。") },
    ],
    reason: t("A dry cell gives **1.5 V**.", "一节干电池 **1.5 V**。"),
  },
  {
    q: t("What is the voltage of the household supply in China?", "我国家庭电路的电压是多少？"),
    a: t("220 V", "220 V"),
    wrong: [
      { text: t("36 V", "36 V"), why: t("That is the most a voltage can be and still be safe for people.", "那是对人体安全电压的上限。") },
      { text: t("380 V", "380 V"), why: t("That is the supply for factory machines.", "那是动力电路的电压。") },
    ],
    reason: t("Homes in China are supplied at **220 V**.", "我国家庭电路电压为 **220 V**。"),
  },
  {
    q: t("What voltage is safe for the human body?", "对人体安全的电压是多少？"),
    a: t("No more than 36 V", "不高于 36 V"),
    wrong: [
      { text: t("Up to 220 V", "不高于 220 V"), why: t("220 V can kill.", "220 V 会致人死亡。") },
      {
        text: t("Any voltage, if the current is small", "任何电压，只要电流小"),
        why: t("A high voltage drives a large current through the body.", "电压高，通过人体的电流就大。"),
      },
    ],
    reason: t("Experience shows: **no more than 36 V**.", "经验表明：**不高于 36 V**。"),
  },
  {
    q: t("The voltmeter's needle swings backwards. What is wrong?", "电压表指针反偏。原因是？"),
    a: t("Its terminals are wired the wrong way round", "正负接线柱接反了"),
    wrong: [
      { text: t("The range is too large", "量程太大"), why: t("That gives a small swing the right way.", "那样指针正向偏转很小。") },
      {
        text: t("The voltmeter is in series", "电压表串联了"),
        why: t("That gives a reading near the source's voltage, not a backwards swing.", "那样示数接近电源电压，不会反偏。"),
      },
    ],
    reason: t(
      "Current must enter at + and leave at −: **its terminals are wired the wrong way round**.",
      "电流要从正接线柱流入：**正负接线柱接反了**。",
    ),
  },
  {
    q: t("You expect about 2 V across a lamp. Which range of the voltmeter is best?", "估计灯两端电压约 2 V，电压表应选哪个量程？"),
    a: t("0–3 V", "0～3 V"),
    wrong: [
      { text: t("0–15 V", "0～15 V"), why: t("It would work, but the reading is less accurate.", "也能测，但读数不够精确。") },
      { text: t("Either is equally good", "两个一样好"), why: t("The small range has a finer division.", "小量程分度值小。") },
    ],
    reason: t("2 V is within the small range, which reads to 0.1 V: **0–3 V**.", "2 V 在小量程内，分度值 0.1 V：**0～3 V**。"),
  },
  {
    q: t("What does a voltage do in a circuit?", "电压在电路中起什么作用？"),
    a: t("It drives the current", "使电路中形成电流"),
    wrong: [
      { text: t("It stops the current", "阻碍电流"), why: t("That is resistance.", "那是电阻的作用。") },
      { text: t("It stores charge", "储存电荷"), why: t("Voltage is a push, not a store.", "电压是推动作用，不是储存。") },
    ],
    reason: t(
      "A source provides the voltage that pushes charge round: **it drives the current**.",
      "电源提供电压推动电荷移动：**使电路中形成电流**。",
    ),
  },
  {
    q: t("$3\\ \\mathrm{kV}$ is how many volts?", "$3\\ \\mathrm{kV}$ 等于多少伏？"),
    a: t("3000 V", "3000 V"),
    wrong: [
      { text: t("300 V", "300 V"), why: t("1 kV is 1000 V.", "1 kV = 1000 V。") },
      { text: t("0.003 V", "0.003 V"), why: t("kilo- means a thousand times larger.", "千是 1000 倍，要乘不是除。") },
    ],
    reason: t("$1\\ \\mathrm{kV} = 1000\\ \\mathrm{V}$: **3000 V**.", "$1\\ \\mathrm{kV} = 1000\\ \\mathrm{V}$：**3000 V**。"),
  },
];

const usingVoltmeter = bank(
  "using-a-voltmeter",
  t("Using a voltmeter, and common voltages", "电压表的使用和常见电压"),
  t(
    `Rules for using a voltmeter:

1. Connect it **in parallel**, across the two ends of what you measure.
2. Let the current enter at "+" and leave at "−".
3. Choose the range; if unsure, try the large range first.
4. It **may** be wired straight across the source: it then reads the source's voltage.

Common voltages: a dry cell $1.5\\ \\mathrm{V}$; a lead-acid cell $2\\ \\mathrm{V}$; the household supply in China $220\\ \\mathrm{V}$; safe for the body, **no more than** $36\\ \\mathrm{V}$.

> **Watch out.** A voltmeter has a huge resistance. In series with a lamp it stops the lamp lighting and reads about the source's voltage.`,
    `电压表的使用规则：

1. 电压表要与被测部分**并联**。
2. 电流从"+"接线柱流入，从"−"接线柱流出。
3. 选择合适的量程，不确定时先用大量程试触。
4. **可以**直接接在电源两极上，测的是电源电压。

常见电压：一节干电池 $1.5\\ \\mathrm{V}$；一节铅蓄电池 $2\\ \\mathrm{V}$；我国家庭电路 $220\\ \\mathrm{V}$；对人体安全的电压**不高于** $36\\ \\mathrm{V}$。

> **注意。** 电压表的电阻很大。串联在电路中时灯不亮，示数接近电源电压。`,
  ),
  voltmeterBank,
  t("A voltmeter goes in parallel; it may go across the source.", "电压表并联，可以直接接在电源两极。"),
);

/** voltageMiddle teaches reading and using a voltmeter, common voltages, and the rules of voltage in series and parallel. */
export const voltageMiddle: TopicDef = {
  id: "voltage-middle",
  title: t("Voltage", "电压"),
  summary: t(
    "Read a laboratory voltmeter on either range, use it correctly, know common voltages, and apply the rules of voltage in series and parallel circuits.",
    "读出电压表两个量程上的示数，正确使用电压表，知道常见电压值，运用串、并联电路中电压的规律。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["current-and-ammeter-middle"],
  encompasses: [{ topic: "current-and-ammeter-middle", weight: 0.2 }],
  intro: t(
    `Water flows through a pipe because of a difference in pressure; charge flows round a circuit because of a **voltage**. The battery supplies it, and the larger it is, the harder it drives the current.

We measure voltage with a **voltmeter**, which is used quite differently from an ammeter. With it we find how voltage is shared in series and in parallel.

In this lesson we read and use a voltmeter, learn some common voltages, and work with the rules of voltage in circuits.`,
    `水管中有水流是因为有水压差；电路中有电流是因为有**电压**。电源提供电压，电压越大，推动电流的作用越强。

电压用**电压表**测量，它的使用方法和电流表大不相同。用它可以研究电压在串联和并联电路中怎样分配。

这节课读出并正确使用电压表，认识常见电压，运用电路中电压的规律。`,
  ),
  knowledgePoints: [readingVoltmeter, usingVoltmeter, voltageRules],
};

// Resistance

const resistanceBank: readonly Situation[] = [
  {
    q: t(
      "Two copper wires of the same thickness: one 1 m long, one 2 m. Which has more resistance?",
      "两根粗细相同的铜导线，一根长 1 m，一根长 2 m。哪根电阻大？",
    ),
    a: t("The 2 m wire", "长 2 m 的"),
    wrong: [
      { text: t("The 1 m wire", "长 1 m 的"), why: t("A longer path resists more.", "导体越长，电阻越大。") },
      {
        text: t("They are equal", "一样大"),
        why: t("Same material and thickness, but not the same length.", "材料、粗细相同，但长度不同。"),
      },
    ],
    reason: t(
      "With material and thickness the same, longer means more resistance: **the 2 m wire**.",
      "材料、横截面积相同时，越长电阻越大：**长 2 m 的**。",
    ),
  },
  {
    q: t(
      "Two nichrome wires of the same length: one thick, one thin. Which has more resistance?",
      "两根长度相同的镍铬合金丝，一粗一细。哪根电阻大？",
    ),
    a: t("The thin wire", "细的"),
    wrong: [
      {
        text: t("The thick wire", "粗的"),
        why: t("A thicker wire gives the current a wider way through.", "越粗，电流通过的截面越大，电阻越小。"),
      },
      {
        text: t("They are equal", "一样大"),
        why: t("Same length and material, but not the same thickness.", "长度、材料相同，但粗细不同。"),
      },
    ],
    reason: t(
      "With length and material the same, thinner means more resistance: **the thin wire**.",
      "长度、材料相同时，横截面积越小电阻越大：**细的**。",
    ),
  },
  {
    q: t(
      "A copper wire and a nichrome wire have the same length and thickness. Which has more resistance?",
      "长度和粗细都相同的铜丝和镍铬合金丝，哪根电阻大？",
    ),
    a: t("The nichrome wire", "镍铬合金丝"),
    wrong: [
      { text: t("The copper wire", "铜丝"), why: t("Copper is one of the best conductors.", "铜是最好的导体之一。") },
      { text: t("They are equal", "一样大"), why: t("Different materials resist differently.", "材料不同，电阻不同。") },
    ],
    reason: t(
      "Resistance depends on the material; nichrome resists far more: **the nichrome wire**. That is why heaters use it.",
      "电阻与材料有关，镍铬合金电阻大得多：**镍铬合金丝**，所以电热丝用它。",
    ),
  },
  {
    q: t("A lamp's filament has more resistance when lit than when cold. Why?", "灯丝发光时的电阻比不发光时大。为什么？"),
    a: t("Its resistance rises with temperature", "金属的电阻随温度升高而增大"),
    wrong: [
      {
        text: t("It gets longer", "它变长了"),
        why: t("The tiny expansion cannot explain a several-fold change.", "微小的膨胀解释不了好几倍的变化。"),
      },
      {
        text: t("The voltage makes it larger", "电压使它变大"),
        why: t("Resistance is not set by voltage; temperature changes it.", "电阻不由电压决定，是温度改变了它。"),
      },
    ],
    reason: t(
      "For metals, hotter means more resistance: **its resistance rises with temperature**.",
      "对金属来说，温度越高电阻越大：**金属的电阻随温度升高而增大**。",
    ),
  },
  {
    q: t(
      "In finding what resistance depends on, two wires of the same material and thickness but different lengths are compared. What method is this?",
      "探究影响电阻大小的因素时，比较材料和粗细相同、长度不同的两根导线。这用的是什么方法？",
    ),
    a: t("Controlling variables", "控制变量法"),
    wrong: [
      {
        text: t("Equivalent substitution", "等效替代法"),
        why: t("Nothing is being replaced by an equivalent.", "这里没有用等效的东西替代。"),
      },
      {
        text: t("Analogy", "类比法"),
        why: t("Analogy compares with another thing, such as water flow.", "类比是用别的事物来比较，如水流。"),
      },
    ],
    reason: t("Only one factor changes at a time: **controlling variables**.", "每次只改变一个因素：**控制变量法**。"),
  },
  {
    q: t("In that experiment, how do we compare the resistances of the wires?", "在该实验中，怎样比较导线电阻的大小？"),
    a: t("By the ammeter's reading, or the lamp's brightness, with each wire in the circuit", "把导线分别接入电路，看电流表示数或灯的亮度"),
    wrong: [
      { text: t("By how heavy the wires are", "比较导线的质量"), why: t("Mass is not resistance.", "质量不是电阻。") },
      { text: t("By looking at their colour", "看导线的颜色"), why: t("Colour tells nothing about resistance.", "颜色与电阻无关。") },
    ],
    reason: t(
      "A larger resistance gives a smaller current: **by the ammeter's reading, or the lamp's brightness, with each wire in the circuit**. This is the conversion method.",
      "电阻越大电流越小：**把导线分别接入电路，看电流表示数或灯的亮度**，这是转换法。",
    ),
  },
  {
    q: t("What happens to the resistance of a wire when no current flows through it?", "导线中没有电流时，它的电阻怎样？"),
    a: t("It is unchanged", "不变，仍然存在"),
    wrong: [
      {
        text: t("It becomes zero", "变为零"),
        why: t("Resistance is a property of the wire, there whether or not current flows.", "电阻是导体本身的性质，与是否通电无关。"),
      },
      { text: t("It becomes infinite", "变为无穷大"), why: t("The wire itself has not changed.", "导线本身没有变化。") },
    ],
    reason: t(
      "Resistance depends on material, length, thickness and temperature: **it is unchanged**.",
      "电阻由材料、长度、横截面积和温度决定：**不变，仍然存在**。",
    ),
  },
  {
    q: t(
      "A wire is cut into two equal halves. How does each half's resistance compare with the whole wire's?",
      "一根导线剪成相等的两段，每段的电阻与原来相比怎样？",
    ),
    a: t("Half as much", "是原来的一半"),
    wrong: [
      { text: t("The same", "不变"), why: t("Each half is shorter.", "每段都变短了。") },
      { text: t("Twice as much", "是原来的 2 倍"), why: t("Shorter means less, not more.", "变短电阻变小，不是变大。") },
    ],
    reason: t("Same material and thickness, half the length: **half as much**.", "材料、粗细不变，长度减半：**是原来的一半**。"),
  },
  {
    q: t("Why are household wires made of copper rather than iron?", "家庭电路的导线为什么用铜而不用铁？"),
    a: t("Copper has less resistance for the same size", "同样粗细长短，铜的电阻小"),
    wrong: [
      { text: t("Copper is stronger", "铜更结实"), why: t("Iron is stronger; the reason is resistance.", "铁更结实，原因在于电阻。") },
      { text: t("Copper does not conduct heat", "铜不导热"), why: t("Copper conducts heat very well.", "铜的导热性很好。") },
    ],
    reason: t(
      "Less resistance wastes less energy as heat: **copper has less resistance for the same size**.",
      "电阻小，导线发热损失少：**同样粗细长短，铜的电阻小**。",
    ),
  },
  {
    q: t("What is a superconductor?", "什么是超导体？"),
    a: t("A material whose resistance drops to zero at low temperature", "某些材料在温度很低时电阻变为零"),
    wrong: [
      { text: t("A material that cannot conduct", "完全不能导电的材料"), why: t("That would be an insulator.", "那是绝缘体。") },
      { text: t("A very thick copper wire", "很粗的铜导线"), why: t("Copper always has some resistance.", "铜导线总有电阻。") },
    ],
    reason: t(
      "Cooled enough, some materials lose all resistance: **a material whose resistance drops to zero at low temperature**.",
      "某些材料温度降到足够低时电阻为零：**某些材料在温度很低时电阻变为零**。",
    ),
  },
];

const dependsOn = bank(
  "what-resistance-depends-on",
  t("What resistance depends on", "影响电阻大小的因素"),
  t(
    `**Resistance** $R$ is how strongly a conductor opposes the current. Its unit is the **ohm** (Ω).

It is a property of the conductor itself, set by:

- its **material**: nichrome resists far more than copper;
- its **length**: longer, more resistance;
- its **cross-sectional area**: thicker, less resistance;
- its **temperature**: for metals, hotter, more resistance.

It does **not** depend on the voltage across it or the current through it. To find how each factor acts, change one and keep the others fixed: **controlling variables**.

> **Watch out.** A wire with no current through it still has its resistance.`,
    `**电阻** $R$ 表示导体对电流阻碍作用的大小，单位是**欧姆**（Ω）。

电阻是导体本身的一种性质，由下列因素决定：

- **材料**：镍铬合金比铜大得多；
- **长度**：越长电阻越大；
- **横截面积**：越粗电阻越小；
- **温度**：金属的温度越高，电阻越大。

电阻与导体两端的电压、通过的电流**无关**。探究时每次只改变一个因素，其余不变：**控制变量法**。

> **注意。** 导体中没有电流时，它的电阻依然存在。`,
  ),
  resistanceBank,
  t("Material, length, cross-section and temperature; not voltage or current.", "材料、长度、横截面积和温度；与电压、电流无关。"),
);

type Change = "up" | "down" | "same";
const changeNames: Record<Change, Text> = {
  up: t("It increases", "变大"),
  down: t("It decreases", "变小"),
  same: t("It stays the same", "不变"),
};

const rheostatCases: readonly { readonly wired: readonly [RheostatTerminal, RheostatTerminal]; readonly toward: "A" | "B" }[] = [
  { wired: ["A", "C"], toward: "B" },
  { wired: ["B", "D"], toward: "B" },
  { wired: ["A", "B"], toward: "A" },
  { wired: ["A", "D"], toward: "A" },
  { wired: ["C", "D"], toward: "B" },
  { wired: ["B", "C"], toward: "A" },
  { wired: ["A", "D"], toward: "B" },
  { wired: ["B", "C"], toward: "B" },
  { wired: ["A", "B"], toward: "B" },
  { wired: ["A", "C"], toward: "A" },
  { wired: ["C", "D"], toward: "A" },
  { wired: ["B", "D"], toward: "A" },
];

const rheostatConnections: KnowledgePointDef = {
  id: "rheostat-connections",
  title: t("Wiring a sliding rheostat", "滑动变阻器的接法"),
  explanation: t(
    `A **sliding rheostat** is a long coil of resistance wire, with terminals A and B at its ends, and a metal bar above it with terminals C and D. The slider P runs along the bar and touches the coil.

The current flows only through the part of the coil between the wired coil terminal and P. So:

- wire **one top and one bottom** terminal; the resistance in use is the coil from the bottom terminal to P;
- moving P **toward** the wired bottom terminal shortens that part: **less** resistance; away from it, **more**.

Wired by A and B, the whole coil is used and P changes nothing; wired by C and D, the coil is bypassed and the resistance is zero.

> **Watch out.** Only the bottom terminal matters: C and D are joined by the bar, so A–C and A–D act the same.`,
    `**滑动变阻器**是一根绕成线圈的电阻丝，两端是接线柱 A、B；上方的金属杆两端是接线柱 C、D。滑片 P 在金属杆上滑动，并与线圈接触。

电流只通过线圈上从所接下方接线柱到滑片 P 的那一段。所以：

- 接法是**一上一下**；接入电路的电阻是从下方接线柱到 P 的那段线圈；
- P **靠近**所接的下方接线柱，这段变短，电阻**变小**；远离它，电阻**变大**。

接 A、B 时整个线圈接入，移动 P 不起作用；接 C、D 时线圈被短接，电阻为零。

> **注意。** 关键看下方接线柱：C、D 由金属杆连通，所以 A、C 和 A、D 两种接法效果相同。`,
  ),
  generate(rng) {
    const c = rng.cycle(rheostatCases);
    const bottom = c.wired.filter((k) => k === "A" || k === "B");
    const answer: Change = bottom.length !== 1 ? "same" : bottom[0] === c.toward ? "down" : "up";
    const [p, q] = c.wired;
    const reason =
      bottom.length === 2
        ? t(
            "Wired by A and B, the whole coil is in use whatever P does: **it stays the same**, at its largest.",
            "接 A、B 时整个线圈都接入，与 P 无关：**不变**，为最大值。",
          )
        : bottom.length === 0
          ? t(
              "Wired by C and D, the current runs along the bar and skips the coil: **it stays the same**, at zero.",
              "接 C、D 时电流经金属杆而不经线圈：**不变**，为零。",
            )
          : t(
              `The part in use is the coil from ${bottom[0]} to P. Moving P toward ${c.toward} makes it ${answer === "down" ? "shorter" : "longer"}: **${answer === "down" ? "it decreases" : "it increases"}**.`,
              `接入的是从 ${bottom[0]} 到 P 的那段线圈。P 向 ${c.toward} 移动，这段变${answer === "down" ? "短" : "长"}：**${answer === "down" ? "变小" : "变大"}**。`,
            );
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `The sliding rheostat in the figure is wired by terminals ${p} and ${q}. When the slider P moves toward ${c.toward}, what happens to the resistance in use?`,
          `图中滑动变阻器接的是 ${p}、${q} 两个接线柱。滑片 P 向 ${c.toward} 端移动时，接入电路的电阻怎样变化？`,
        ),
        correct: changeNames[answer],
        wrong: (["up", "down", "same"] as const)
          .filter((k) => k !== answer)
          .map((k) => ({
            text: changeNames[k],
            why: t(
              "Find the part of the coil the current runs through: from the wired bottom terminal to P.",
              "找出电流通过的那段线圈：从所接下方接线柱到 P。",
            ),
          })),
        order: [changeNames.up, changeNames.down, changeNames.same],
        solution: withCheck(
          reason,
          t(
            "Trace the current: in at one terminal, along the coil only as far as it must go, out at the other.",
            "沿电流走一遍：从一个接线柱进入，经过线圈的必要部分，从另一个接线柱流出。",
          ),
        ),
      }),
      figure: fig(
        rheostat(c.wired, 0.5),
        `A sliding rheostat: coil terminals A on the left and B on the right, bar terminals C on the left and D on the right, the slider P in the middle; leads are on ${p} and ${q}.`,
        `滑动变阻器：线圈左端接线柱 A、右端 B，金属杆左端 C、右端 D，滑片 P 在中间；导线接在 ${p}、${q} 上。`,
      ),
    };
  },
};

const unitCases = [
  { v: 2.2, from: "kΩ", to: "Ω" },
  { v: 4700, from: "Ω", to: "kΩ" },
  { v: 1.5, from: "MΩ", to: "kΩ" },
  { v: 360, from: "kΩ", to: "MΩ" },
  { v: 5.1, from: "kΩ", to: "Ω" },
  { v: 820, from: "Ω", to: "kΩ" },
  { v: 0.47, from: "MΩ", to: "kΩ" },
  { v: 2500, from: "kΩ", to: "MΩ" },
  { v: 0.33, from: "kΩ", to: "Ω" },
  { v: 150, from: "Ω", to: "kΩ" },
  { v: 2, from: "MΩ", to: "kΩ" },
  { v: 680, from: "kΩ", to: "MΩ" },
] as const;
const factors: Record<string, number> = { Ω: 1, kΩ: 1000, MΩ: 1_000_000 };

const resistanceUnits: KnowledgePointDef = {
  id: "units-of-resistance",
  title: t("Units of resistance", "电阻的单位"),
  explanation: t(
    `The unit of resistance is the **ohm** (Ω). Larger units are the kilohm and the megohm:

$$1\\ \\mathrm{k\\Omega} = 1000\\ \\Omega, \\qquad 1\\ \\mathrm{M\\Omega} = 1000\\ \\mathrm{k\\Omega} = 10^{6}\\ \\Omega.$$

To change to a **smaller** unit, multiply by 1000 for each step; to a **larger** unit, divide.

> **Watch out.** A bigger unit gives a smaller number: $4700\\ \\Omega = 4.7\\ \\mathrm{k\\Omega}$, not $4700000\\ \\mathrm{k\\Omega}$.`,
    `电阻的单位是**欧姆**（Ω），更大的单位有千欧和兆欧：

$$1\\ \\mathrm{k\\Omega} = 1000\\ \\Omega, \\qquad 1\\ \\mathrm{M\\Omega} = 1000\\ \\mathrm{k\\Omega} = 10^{6}\\ \\Omega.$$

化成**较小**的单位，每进一级乘以 1000；化成**较大**的单位，就除以 1000。

> **注意。** 单位越大，数值越小：$4700\\ \\Omega = 4.7\\ \\mathrm{k\\Omega}$，而不是 $4700000\\ \\mathrm{k\\Omega}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(unitCases);
    const f = factors[c.from] ?? 1;
    const g = factors[c.to] ?? 1;
    const answer = n(c.v).mul(n(f)).div(n(g));
    const wrongWay = n(c.v).mul(n(g)).div(n(f));
    return quantityProblem({
      prompt: t(`Write $${qty(n(c.v), c.from)}$ in ${c.to}.`, `把 $${qty(n(c.v), c.from)}$ 换算成 ${c.to}。`),
      answer,
      unit: c.to,
      strict: true,
      mistakes: [
        {
          value: wrongWay,
          why: t(
            f > g ? "To a smaller unit, multiply; the number gets larger." : "To a larger unit, divide; the number gets smaller.",
            f > g ? "化成较小的单位要乘，数值变大。" : "化成较大的单位要除，数值变小。",
          ),
        },
      ],
      solution: withCheck(
        t(
          `${f > g ? "To a smaller unit, multiply" : "To a larger unit, divide"} by ${show(n(f > g ? f / g : g / f))}: $${qty(n(c.v), c.from)} = ${qty(answer, c.to)}$.`,
          `${f > g ? "化成较小的单位，乘以" : "化成较大的单位，除以"} ${show(n(f > g ? f / g : g / f))}：$${qty(n(c.v), c.from)} = ${qty(answer, c.to)}$。`,
        ),
        t(`Both are $${qty(n(c.v).mul(n(f)), "Ω")}$. ✓`, `两者都等于 $${qty(n(c.v).mul(n(f)), "Ω")}$。✓`),
      ),
    });
  },
};

/** resistanceMiddle teaches what resistance depends on, the units of resistance and the sliding rheostat. */
export const resistanceMiddle: TopicDef = {
  id: "resistance-middle",
  title: t("Resistance and the Rheostat", "电阻和变阻器"),
  summary: t(
    "Say how a conductor's resistance depends on its material, length, thickness and temperature, change units of resistance, and wire a sliding rheostat.",
    "说出导体电阻与材料、长度、横截面积和温度的关系，进行电阻单位换算，正确连接滑动变阻器。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["voltage-middle"],
  encompasses: [],
  intro: t(
    `Join a copper wire, and then a long thin nichrome wire, to the same battery and lamp: with the nichrome the lamp is dimmer. Every conductor opposes the current to some degree; this is its **resistance**.

Resistance is what makes heaters glow and what lets a dimmer turn a light down. A **sliding rheostat** changes it by changing the length of wire in use.

In this lesson we find what resistance depends on, change between its units, and wire a rheostat.`,
    `用同一个电池和小灯泡，先接入铜导线，再接入又长又细的镍铬合金丝：接镍铬丝时灯暗一些。导体对电流都有阻碍作用，这就是**电阻**。

电阻使电炉丝发热发红，也使调光台灯能调节亮度。**滑动变阻器**就是靠改变接入电阻丝的长度来改变电阻的。

这节课探究影响电阻大小的因素，进行电阻单位换算，学会连接滑动变阻器。`,
  ),
  knowledgePoints: [dependsOn, resistanceUnits, rheostatConnections],
};

// Ohm's law

const ohmCases = [
  { ask: "I", U: 6, R: 20, what: t("a resistor", "一个电阻") },
  { ask: "U", I: 0.3, R: 15, what: t("a lamp", "一盏小灯泡") },
  { ask: "R", U: 4.5, I: 0.15, what: t("a heating wire", "一段电热丝") },
  { ask: "I", U: 220, R: 1100, what: t("an electric iron", "一个电熨斗") },
  { ask: "U", I: 0.5, R: 24, what: t("a motor's coil held still", "一个被卡住不转的电动机线圈") },
  { ask: "R", U: 2.5, I: 0.25, what: t("a small bulb", "一个小灯泡") },
  { ask: "I", U: 3, R: 12, what: t("a resistor", "一个定值电阻") },
  { ask: "U", I: 0.2, R: 30, what: t("a resistor", "一个定值电阻") },
  { ask: "R", U: 12, I: 0.4, what: t("a car lamp", "一盏汽车灯") },
  { ask: "I", U: 9, R: 45, what: t("a heating element", "一个发热元件") },
  { ask: "U", I: 1.2, R: 5, what: t("a resistor", "一个电阻") },
  { ask: "R", U: 220, I: 0.5, what: t("an electric blanket", "一条电热毯") },
] as const;

const usingOhmsLaw: KnowledgePointDef = {
  id: "using-ohms-law",
  title: t("Using Ohm's law", "欧姆定律的应用"),
  explanation: t(
    `**Ohm's law**: the current through a conductor is proportional to the voltage across it and inversely proportional to its resistance:

$$I = \\dfrac{U}{R}.$$

Rearranged, $U = IR$ and $R = \\dfrac{U}{I}$. Use volts, amperes and ohms together. A $10\\ \\Omega$ resistor across $3\\ \\mathrm{V}$ carries $\\dfrac{3}{10} = 0.3\\ \\mathrm{A}$.

> **Watch out.** $U$, $I$ and $R$ must belong to the **same** conductor at the **same** time. Change mA to A first.`,
    `**欧姆定律**：导体中的电流跟导体两端的电压成正比，跟导体的电阻成反比：

$$I = \\dfrac{U}{R}。$$

变形得 $U = IR$，$R = \\dfrac{U}{I}$。单位要统一用伏、安、欧。$10\\ \\Omega$ 的电阻接在 $3\\ \\mathrm{V}$ 两端，电流为 $\\dfrac{3}{10} = 0.3\\ \\mathrm{A}$。

> **注意。** 公式中的 $U$、$I$、$R$ 必须是**同一**导体、**同一**时刻的量。毫安要先化成安。`,
  ),
  generate(rng) {
    const c = rng.cycle(ohmCases);
    if (c.ask === "I") {
      const I = n(c.U).div(n(c.R));
      return quantityProblem({
        prompt: t(
          `${c.what.en[0]?.toUpperCase()}${c.what.en.slice(1)} of resistance $${qty(n(c.R), "Ω")}$ has $${qty(n(c.U), "V")}$ across it. What current flows through it?`,
          `${c.what["zh-CN"]}的电阻为 $${qty(n(c.R), "Ω")}$，两端电压为 $${qty(n(c.U), "V")}$。通过它的电流是多少？`,
        ),
        answer: I,
        unit: "A",
        mistakes: [{ value: n(c.U).mul(n(c.R)), why: t("I = U/R: divide, do not multiply.", "I = U/R，要除，不是乘。") }],
        solution: withCheck(
          t(
            `$I = \\dfrac{U}{R} = \\dfrac{${c.U}}{${c.R}} = ${qty(I, "A")}$.`,
            `$I = \\dfrac{U}{R} = \\dfrac{${c.U}}{${c.R}} = ${qty(I, "A")}$。`,
          ),
          t(
            `$U = IR = ${show(I)} \\times ${c.R} = ${c.U}\\ \\mathrm{V}$. ✓`,
            `$U = IR = ${show(I)} \\times ${c.R} = ${c.U}\\ \\mathrm{V}$。✓`,
          ),
        ),
      });
    }
    if (c.ask === "U") {
      const U = n(c.I).mul(n(c.R));
      return quantityProblem({
        prompt: t(
          `A current of $${qty(n(c.I), "A")}$ flows through ${c.what.en}, of resistance $${qty(n(c.R), "Ω")}$. What is the voltage across it?`,
          `通过${c.what["zh-CN"]}的电流为 $${qty(n(c.I), "A")}$，它的电阻为 $${qty(n(c.R), "Ω")}$。它两端的电压是多少？`,
        ),
        answer: U,
        unit: "V",
        mistakes: [{ value: n(c.R).div(n(c.I)), why: t("U = IR: multiply.", "U = IR，要相乘。") }],
        solution: withCheck(
          t(`$U = IR = ${show(n(c.I))} \\times ${c.R} = ${qty(U, "V")}$.`, `$U = IR = ${show(n(c.I))} \\times ${c.R} = ${qty(U, "V")}$。`),
          t(
            `$\\dfrac{U}{R} = \\dfrac{${show(U)}}{${c.R}} = ${show(n(c.I))}\\ \\mathrm{A}$. ✓`,
            `$\\dfrac{U}{R} = \\dfrac{${show(U)}}{${c.R}} = ${show(n(c.I))}\\ \\mathrm{A}$。✓`,
          ),
        ),
      });
    }
    const R = n(c.U).div(n(c.I));
    return quantityProblem({
      prompt: t(
        `With $${qty(n(c.U), "V")}$ across it, ${c.what.en} carries $${qty(n(c.I), "A")}$. What is its resistance?`,
        `${c.what["zh-CN"]}两端电压为 $${qty(n(c.U), "V")}$ 时，通过的电流为 $${qty(n(c.I), "A")}$。它的电阻是多少？`,
      ),
      answer: R,
      unit: "Ω",
      mistakes: [{ value: n(c.I).div(n(c.U)), why: t("R = U/I, voltage over current.", "R = U/I，电压除以电流。") }],
      solution: withCheck(
        t(
          `$R = \\dfrac{U}{I} = \\dfrac{${c.U}}{${show(n(c.I))}} = ${qty(R, "Ω")}$.`,
          `$R = \\dfrac{U}{I} = \\dfrac{${c.U}}{${show(n(c.I))}} = ${qty(R, "Ω")}$。`,
        ),
        t(
          `$IR = ${show(n(c.I))} \\times ${show(R)} = ${c.U}\\ \\mathrm{V}$. ✓`,
          `$IR = ${show(n(c.I))} \\times ${show(R)} = ${c.U}\\ \\mathrm{V}$。✓`,
        ),
      ),
    });
  },
};

const ohmBank: readonly Situation[] = [
  {
    q: t("From $R = \\dfrac{U}{I}$, which is right?", "由 $R = \\dfrac{U}{I}$ 可知，下列说法正确的是？"),
    a: t("R can be worked out from U and I, but does not depend on them", "R 可以由 U、I 算出，但与 U、I 无关"),
    wrong: [
      {
        text: t("R is proportional to U", "R 与 U 成正比"),
        why: t("Doubling U doubles I; R is unchanged.", "U 加倍时 I 也加倍，R 不变。"),
      },
      {
        text: t("R is inversely proportional to I", "R 与 I 成反比"),
        why: t("Resistance is a property of the conductor.", "电阻是导体本身的性质。"),
      },
    ],
    reason: t(
      "Resistance is set by material, length, thickness and temperature: **R can be worked out from U and I, but does not depend on them**.",
      "电阻由材料、长度、横截面积、温度决定：**R 可以由 U、I 算出，但与 U、I 无关**。",
    ),
  },
  {
    q: t(
      "A resistor carries 0.2 A with 4 V across it. What is its resistance with 0 V across it?",
      "一个电阻两端电压为 4 V 时电流为 0.2 A。当两端电压为 0 时，它的电阻是多少？",
    ),
    a: t("20 Ω", "20 Ω"),
    wrong: [
      {
        text: t("0 Ω", "0 Ω"),
        why: t("With no voltage there is no current, but the resistance is still there.", "没有电压就没有电流，但电阻仍存在。"),
      },
      { text: t("It cannot be found", "无法确定"), why: t("It is the same as before: 4/0.2.", "与原来相同：4/0.2。") },
    ],
    reason: t(
      "$R = 4 / 0.2 = 20\\ \\Omega$, a property of the resistor: **20 Ω**.",
      "$R = 4 / 0.2 = 20\\ \\Omega$，是电阻本身的性质：**20 Ω**。",
    ),
  },
  {
    q: t("The voltage across a fixed resistor is doubled. What happens to the current?", "定值电阻两端的电压加倍，电流怎样变化？"),
    a: t("It doubles", "变为原来的 2 倍"),
    wrong: [
      { text: t("It halves", "变为原来的一半"), why: t("More voltage drives more current.", "电压越大，电流越大。") },
      { text: t("It stays the same", "不变"), why: t("With R fixed, I is proportional to U.", "R 一定时，I 与 U 成正比。") },
    ],
    reason: t("With $R$ fixed, $I \\propto U$: **it doubles**.", "$R$ 一定时 $I$ 与 $U$ 成正比：**变为原来的 2 倍**。"),
  },
  {
    q: t("In finding how current depends on voltage, what is the rheostat for?", "探究电流与电压的关系时，滑动变阻器的作用是？"),
    a: t("To change the voltage across the resistor", "改变定值电阻两端的电压"),
    wrong: [
      {
        text: t("To keep the voltage across the resistor fixed", "保持定值电阻两端电压不变"),
        why: t("That is its job when finding how current depends on resistance.", "那是探究电流与电阻关系时的作用。"),
      },
      { text: t("To measure the current", "测量电流"), why: t("That is the ammeter's job.", "那是电流表的作用。") },
    ],
    reason: t(
      "We need several voltages across the same resistor: **to change the voltage across the resistor** (and to protect the circuit).",
      "要在同一电阻两端得到几组不同电压：**改变定值电阻两端的电压**（还能保护电路）。",
    ),
  },
  {
    q: t(
      "In finding how current depends on resistance, a 5 Ω resistor is replaced by a 10 Ω one. What must be done next?",
      "探究电流与电阻的关系时，把 5 Ω 的电阻换成 10 Ω 的。接下来应该怎样做？",
    ),
    a: t("Adjust the rheostat until the voltmeter reads the same as before", "调节滑动变阻器，使电压表示数与原来相同"),
    wrong: [
      {
        text: t("Read the ammeter at once", "立即读电流表示数"),
        why: t("The voltage across the new resistor has changed and must be set back.", "换电阻后它两端电压变了，要先调回原值。"),
      },
      { text: t("Change the battery", "更换电源"), why: t("The rheostat is what sets the voltage.", "用滑动变阻器调节电压即可。") },
    ],
    reason: t(
      "Only R may change, so U must be held fixed: **adjust the rheostat until the voltmeter reads the same as before**.",
      "只能改变 R，必须保持 U 不变：**调节滑动变阻器，使电压表示数与原来相同**。",
    ),
  },
  {
    q: t(
      "With the voltage held fixed, the resistance is tripled. What happens to the current?",
      "电压一定时，电阻变为原来的 3 倍，电流怎样变化？",
    ),
    a: t("It becomes a third", "变为原来的三分之一"),
    wrong: [
      { text: t("It triples", "变为原来的 3 倍"), why: t("More resistance lets less current through.", "电阻越大，电流越小。") },
      { text: t("It stays the same", "不变"), why: t("With U fixed, I is inversely proportional to R.", "U 一定时，I 与 R 成反比。") },
    ],
    reason: t(
      "With $U$ fixed, $I \\propto \\dfrac{1}{R}$: **it becomes a third**.",
      "$U$ 一定时 $I$ 与 $R$ 成反比：**变为原来的三分之一**。",
    ),
  },
  {
    q: t("Ohm's law, I = U/R: which conclusion is stated correctly?", "关于欧姆定律，下列表述正确的是？"),
    a: t("With R fixed, the current is proportional to the voltage", "电阻一定时，电流与电压成正比"),
    wrong: [
      {
        text: t("With R fixed, the voltage is proportional to the current", "电阻一定时，电压与电流成正比"),
        why: t(
          "The voltage causes the current, so the current follows the voltage, not the other way.",
          "电压是形成电流的原因，应说电流随电压变化。",
        ),
      },
      {
        text: t("With U fixed, the resistance is inversely proportional to the current", "电压一定时，电阻与电流成反比"),
        why: t("Resistance does not depend on current.", "电阻与电流无关。"),
      },
    ],
    reason: t("Cause first: **with R fixed, the current is proportional to the voltage**.", "先因后果：**电阻一定时，电流与电压成正比**。"),
  },
  {
    q: t("Why is a person's body more dangerous to touch live wires with when wet?", "为什么人体潮湿时触电更危险？"),
    a: t("Wet skin has less resistance, so more current flows", "潮湿时人体电阻变小，电流变大"),
    wrong: [
      { text: t("Water raises the voltage", "水使电压升高"), why: t("The supply's voltage is the same.", "电源电压不变。") },
      { text: t("Wet skin has more resistance", "潮湿时人体电阻变大"), why: t("Water makes skin conduct better.", "水使皮肤更容易导电。") },
    ],
    reason: t(
      "$I = U/R$ with $U$ fixed and $R$ smaller: **wet skin has less resistance, so more current flows**.",
      "$U$ 不变，$R$ 变小，$I = U/R$ 变大：**潮湿时人体电阻变小，电流变大**。",
    ),
  },
  {
    q: t(
      "Two resistors have the same voltage across them, and R₁ carries more current than R₂. Which has more resistance?",
      "两个电阻两端电压相同，R₁ 中的电流比 R₂ 大。哪个电阻大？",
    ),
    a: t("R₂", "R₂"),
    wrong: [
      { text: t("R₁", "R₁"), why: t("More current at the same voltage means less resistance.", "电压相同时，电流大的电阻小。") },
      { text: t("They are equal", "一样大"), why: t("Their currents differ.", "它们的电流不同。") },
    ],
    reason: t("At the same $U$, $R = U/I$ is larger where $I$ is smaller: **R₂**.", "$U$ 相同时，$I$ 越小 $R = U/I$ 越大：**R₂**。"),
  },
  {
    q: t("Plotting I against U for a fixed resistor gives what kind of graph?", "定值电阻的 I-U 图像是怎样的？"),
    a: t("A straight line through the origin", "过原点的直线"),
    wrong: [
      { text: t("A curve bending upwards", "向上弯曲的曲线"), why: t("For a fixed resistor I/U is constant.", "定值电阻的 I/U 是定值。") },
      { text: t("A horizontal line", "水平直线"), why: t("The current grows with the voltage.", "电流随电压增大。") },
    ],
    reason: t(
      "I is proportional to U: **a straight line through the origin**. A lamp's bends, as its resistance changes with temperature.",
      "I 与 U 成正比：**过原点的直线**。灯丝的图像是弯曲的，因为它的电阻随温度变化。",
    ),
  },
];

const ohmMeaning = bank(
  "meaning-of-ohms-law",
  t("What Ohm's law says", "理解欧姆定律"),
  t(
    `Ohm found the law by two experiments, controlling variables:

- with **R fixed**, changing the voltage with a rheostat: the current is **proportional** to the voltage;
- with **U fixed**, changing the resistor and resetting the voltage each time with the rheostat: the current is **inversely proportional** to the resistance.

$R = \\dfrac{U}{I}$ is a way to **work out** a resistance, not what decides it. Resistance is a property of the conductor.

> **Watch out.** Say "the current is proportional to the voltage", not the other way: the voltage is the cause.`,
    `欧姆定律是用控制变量法通过两个实验得出的：

- **R 一定**，用滑动变阻器改变电压：电流与电压成**正比**；
- **U 一定**，更换电阻，每次用滑动变阻器把电压调回原值：电流与电阻成**反比**。

$R = \\dfrac{U}{I}$ 只是**计算**电阻的方法，不是决定电阻的因素。电阻是导体本身的性质。

> **注意。** 要说"电流与电压成正比"，不能反过来说，因为电压是原因。`,
  ),
  ohmBank,
  t("I depends on U and R; R depends only on the conductor.", "I 由 U 和 R 决定；R 只由导体本身决定。"),
);

const iuCases = [
  { RA: 5, RB: 15, ask: "A" },
  { RA: 10, RB: 20, ask: "B" },
  { RA: 20, RB: 10, ask: "A" },
  { RA: 15, RB: 5, ask: "B" },
  { RA: 10, RB: 30, ask: "A" },
  { RA: 5, RB: 20, ask: "B" },
  { RA: 30, RB: 10, ask: "A" },
  { RA: 20, RB: 5, ask: "B" },
  { RA: 15, RB: 30, ask: "A" },
  { RA: 10, RB: 5, ask: "B" },
  { RA: 30, RB: 15, ask: "A" },
  { RA: 20, RB: 30, ask: "B" },
] as const;

/** iuLine runs from the origin along I = U/R to where it leaves the window 0–6 V by 0–0.6 A. */
const iuLine = (R: number): [number, number] => (6 / R <= 0.6 ? [6, 6 / R] : [0.6 * R, 0.6]);

const iuGraph: KnowledgePointDef = {
  id: "resistance-from-an-i-u-graph",
  title: t("Resistance from an I–U graph", "由 I-U 图像求电阻"),
  explanation: t(
    `For a fixed resistor the graph of current against voltage is a **straight line through the origin**. To find its resistance, pick a point on the line where both values are easy to read, and divide:

$$R = \\dfrac{U}{I}.$$

Of two lines on the same axes (I up, U across), the **steeper** one carries more current at the same voltage, so it has the **smaller** resistance.

> **Watch out.** Read the axes' units: if current is in mA, change it to A before dividing.`,
    `定值电阻的电流随电压变化的图像是一条**过原点的直线**。求电阻时，在直线上找一个两个坐标都容易读的点，相除：

$$R = \\dfrac{U}{I}。$$

同一坐标系中两条直线（纵轴 I，横轴 U），**较陡**的那条在相同电压下电流大，电阻**小**。

> **注意。** 看清坐标的单位：电流若以 mA 为单位，要先化成 A 再相除。`,
  ),
  generate(rng) {
    const c = rng.cycle(iuCases);
    const R = c.ask === "A" ? c.RA : c.RB;
    const other = c.ask === "A" ? c.RB : c.RA;
    // A point on the asked line with both values on grid lines.
    const U =
      [1, 1.5, 2, 3, 4, 4.5, 6].find((u) => u / R <= 0.6 && Math.abs((u / R) * 20 - Math.round((u / R) * 20)) < 1e-9 && u / R >= 0.1) ?? 3;
    const I = U / R;
    const svg = graph(
      { xMax: 6, xStep: 0.5, yMin: 0, yMax: 0.6, yStep: 0.05, xName: "U/V", yName: "I/A", xLabelEvery: 2, yLabelEvery: 2 },
      [
        { kind: "line", points: [[0, 0], iuLine(c.RA)], accent: true },
        { kind: "label", at: iuLine(c.RA), text: "A", dir: iuLine(c.RA)[1] === 0.6 ? "n" : "e" },
        { kind: "line", points: [[0, 0], iuLine(c.RB)] },
        { kind: "label", at: iuLine(c.RB), text: "B", dir: iuLine(c.RB)[1] === 0.6 ? "n" : "e" },
        { kind: "guide", at: [U, I] },
      ],
    );
    return {
      ...quantityProblem({
        prompt: t(
          `The graph shows current against voltage for two fixed resistors, A and B. What is the resistance of ${c.ask}?`,
          `图像是定值电阻 A 和 B 的电流随电压变化的关系。${c.ask} 的电阻是多少？`,
        ),
        answer: n(R),
        unit: "Ω",
        mistakes: [
          {
            value: n(other),
            why: t(`That is the other resistor; read the line labelled ${c.ask}.`, `那是另一个电阻，要读标 ${c.ask} 的直线。`),
          },
          { value: n(I).div(n(U)), why: t("R = U/I, voltage over current.", "R = U/I，电压除以电流。") },
        ],
        solution: withCheck(
          t(
            `Line ${c.ask} passes through $U = ${show(n(U))}\\ \\mathrm{V}$, $I = ${show(n(I))}\\ \\mathrm{A}$: $R = \\dfrac{U}{I} = \\dfrac{${show(n(U))}}{${show(n(I))}} = ${qty(n(R), "Ω")}$.`,
            `直线 ${c.ask} 经过 $U = ${show(n(U))}\\ \\mathrm{V}$、$I = ${show(n(I))}\\ \\mathrm{A}$ 的点：$R = \\dfrac{U}{I} = \\dfrac{${show(n(U))}}{${show(n(I))}} = ${qty(n(R), "Ω")}$。`,
          ),
          t(
            `${R < other ? `Line ${c.ask} is the steeper, and its resistance is the smaller` : `Line ${c.ask} is the less steep, and its resistance is the larger`}, as it should be. ✓`,
            `${R < other ? `直线 ${c.ask} 较陡，电阻较小` : `直线 ${c.ask} 较平缓，电阻较大`}，与图像一致。✓`,
          ),
        ),
      }),
      figure: fig(
        svg,
        `Current against voltage for resistors A and B, two straight lines through the origin; a dashed guide marks the point U = ${show(n(U))} V, I = ${show(n(I))} A.`,
        `电阻 A、B 的 I-U 图像，两条过原点的直线；虚线标出 U = ${show(n(U))} V、I = ${show(n(I))} A 的点。`,
      ),
    };
  },
};

/** ohmsLawMiddle teaches Ohm's law, what it means and reading resistance from an I–U graph. */
export const ohmsLawMiddle: TopicDef = {
  id: "ohms-law-middle",
  title: t("Ohm's Law", "欧姆定律"),
  summary: t(
    "Use I = U/R to find a current, a voltage or a resistance, explain what the law says and does not say, and read a resistance from an I–U graph.",
    "用 I = U/R 求电流、电压或电阻，理解欧姆定律的含义，由 I-U 图像求电阻。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["resistance-middle"],
  encompasses: [{ topic: "resistance-middle", weight: 0.2 }],
  intro: t(
    `Turn up the voltage across a resistor and the current grows; swap in a larger resistor and it falls. In 1827 Georg Ohm found the exact rule linking the three: $I = U/R$.

With this one law we can work out any of the three from the other two, which is the basis of every circuit calculation that follows.

In this lesson we use Ohm's law, see what it does and does not tell us, and read resistances from graphs.`,
    `增大电阻两端的电压，电流变大；换一个更大的电阻，电流变小。1827 年德国物理学家欧姆找到了三者之间的准确关系：$I = U/R$。

有了这条定律，已知其中两个量就能求出第三个，后面所有的电路计算都以它为基础。

这节课运用欧姆定律，理解它的含义，并从图像中读出电阻。`,
  ),
  knowledgePoints: [usingOhmsLaw, ohmMeaning, iuGraph],
};

// Ohm's law in series and parallel circuits

const seriesCalcCases = [
  { R1: 10, R2: 20, U: 6, ask: "I" },
  { R1: 5, R2: 15, U: 8, ask: "U1" },
  { R1: 12, R2: 8, U: 10, ask: "U2" },
  { R1: 20, R2: 30, U: 12, ask: "R2from" },
  { R1: 6, R2: 9, U: 4.5, ask: "I" },
  { R1: 15, R2: 25, U: 8, ask: "U1" },
  { R1: 40, R2: 20, U: 9, ask: "U2" },
  { R1: 10, R2: 5, U: 4.5, ask: "R2from" },
  { R1: 8, R2: 16, U: 12, ask: "I" },
  { R1: 25, R2: 5, U: 6, ask: "U1" },
  { R1: 30, R2: 10, U: 8, ask: "U2" },
  { R1: 6, R2: 18, U: 6, ask: "R2from" },
] as const;

const seriesFigure = () =>
  fig(
    circuit({
      parts: [
        { kind: "wire", from: [0, 0], to: [1, 0] },
        { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" },
        { kind: "resistor", from: [2, 0], to: [3, 0], label: "R₂" },
        { kind: "wire", from: [3, 0], to: [4, 0] },
        { kind: "wire", from: [0, 0], to: [0, 2] },
        { kind: "wire", from: [4, 0], to: [4, 2] },
        { kind: "switch", from: [0, 2], to: [2, 2], label: "S", below: true, closed: true },
        { kind: "cell", from: [4, 2], to: [2, 2], label: "U", below: true },
      ],
    }),
    "Resistors R₁ and R₂ in series with switch S and a supply of voltage U.",
    "电阻 R₁、R₂ 与开关 S 和电压为 U 的电源串联。",
  );

const seriesCalc: KnowledgePointDef = {
  id: "series-circuit-calculations",
  title: t("Calculations in series circuits", "串联电路的计算"),
  explanation: t(
    `In a series circuit:

- the current is the same everywhere: $I = I_1 = I_2$;
- the voltages add: $U = U_1 + U_2$;
- so the resistances add: $R = R_1 + R_2$.

Find the current from the total: $I = \\dfrac{U}{R_1 + R_2}$; then each voltage is $U_1 = I R_1$. The voltage is shared in the **ratio of the resistances**: $\\dfrac{U_1}{U_2} = \\dfrac{R_1}{R_2}$, the larger resistor taking the larger share.

> **Watch out.** Do not use the source's voltage with one resistor's resistance: $\\dfrac{U}{R_1}$ is not the current.`,
    `串联电路中：

- 电流处处相等：$I = I_1 = I_2$；
- 总电压等于各部分电压之和：$U = U_1 + U_2$；
- 所以总电阻等于各电阻之和：$R = R_1 + R_2$。

先求电流 $I = \\dfrac{U}{R_1 + R_2}$，再求各部分电压 $U_1 = I R_1$。电压按**电阻之比**分配：$\\dfrac{U_1}{U_2} = \\dfrac{R_1}{R_2}$，电阻大的分得电压多。

> **注意。** 不能用电源电压除以一个电阻：$\\dfrac{U}{R_1}$ 不是电路中的电流。`,
  ),
  generate(rng) {
    const c = rng.cycle(seriesCalcCases);
    const R = c.R1 + c.R2;
    const I = n(c.U).div(n(R));
    const U1 = I.mul(n(c.R1));
    const U2 = I.mul(n(c.R2));
    const base = t(`In the circuit in the figure, $R_1 = ${qty(n(c.R1), "Ω")}$`, `图中电路里，$R_1 = ${qty(n(c.R1), "Ω")}$`);
    const step1 = t(
      `$R = R_1 + R_2 = ${c.R1} + ${c.R2} = ${R}\\ \\Omega$, so $I = \\dfrac{U}{R} = \\dfrac{${c.U}}{${R}} = ${qty(I, "A")}$.`,
      `$R = R_1 + R_2 = ${c.R1} + ${c.R2} = ${R}\\ \\Omega$，所以 $I = \\dfrac{U}{R} = \\dfrac{${c.U}}{${R}} = ${qty(I, "A")}$。`,
    );
    const check = t(
      `$U_1 + U_2 = ${show(U1)} + ${show(U2)} = ${c.U}\\ \\mathrm{V}$, the supply. ✓`,
      `$U_1 + U_2 = ${show(U1)} + ${show(U2)} = ${c.U}\\ \\mathrm{V}$，等于电源电压。✓`,
    );
    if (c.ask === "R2from")
      return {
        ...quantityProblem({
          prompt: t(
            `${base.en}, the supply is $${qty(n(c.U), "V")}$ and the current is $${qty(I, "A")}$. What is $R_2$?`,
            `${base["zh-CN"]}，电源电压为 $${qty(n(c.U), "V")}$，电流为 $${qty(I, "A")}$。$R_2$ 是多少？`,
          ),
          answer: n(c.R2),
          unit: "Ω",
          mistakes: [{ value: n(R), why: t("U/I is the total resistance; subtract R₁.", "U/I 是总电阻，还要减去 R₁。") }],
          solution: withCheck(
            t(
              `$R = \\dfrac{U}{I} = \\dfrac{${c.U}}{${show(I)}} = ${R}\\ \\Omega$, so $R_2 = R - R_1 = ${R} - ${c.R1} = ${qty(n(c.R2), "Ω")}$.`,
              `$R = \\dfrac{U}{I} = \\dfrac{${c.U}}{${show(I)}} = ${R}\\ \\Omega$，所以 $R_2 = R - R_1 = ${R} - ${c.R1} = ${qty(n(c.R2), "Ω")}$。`,
            ),
            t(
              `$${show(I)} \\times (${c.R1} + ${c.R2}) = ${c.U}\\ \\mathrm{V}$. ✓`,
              `$${show(I)} \\times (${c.R1} + ${c.R2}) = ${c.U}\\ \\mathrm{V}$。✓`,
            ),
          ),
        }),
        figure: seriesFigure(),
      };
    const given = t(
      `${base.en}, $R_2 = ${qty(n(c.R2), "Ω")}$ and the supply is $${qty(n(c.U), "V")}$.`,
      `${base["zh-CN"]}，$R_2 = ${qty(n(c.R2), "Ω")}$，电源电压为 $${qty(n(c.U), "V")}$。`,
    );
    if (c.ask === "I")
      return {
        ...quantityProblem({
          prompt: t(`${given.en} What is the current?`, `${given["zh-CN"]}电路中的电流是多少？`),
          answer: I,
          unit: "A",
          mistakes: [
            { value: n(c.U).div(n(c.R1)), why: t("Divide by the total resistance, R₁ + R₂.", "要除以总电阻 R₁ + R₂。") },
            { value: n(c.U).div(n(c.R2)), why: t("Divide by the total resistance, R₁ + R₂.", "要除以总电阻 R₁ + R₂。") },
          ],
          solution: withCheck(step1, check),
        }),
        figure: seriesFigure(),
      };
    const which = c.ask === "U1" ? "R_1" : "R_2";
    const ans = c.ask === "U1" ? U1 : U2;
    const r = c.ask === "U1" ? c.R1 : c.R2;
    return {
      ...quantityProblem({
        prompt: t(`${given.en} What is the voltage across $${which}$?`, `${given["zh-CN"]}$${which}$ 两端的电压是多少？`),
        answer: ans,
        unit: "V",
        mistakes: [
          { value: n(c.U), why: t("In series the supply's voltage is shared.", "串联时电源电压被分配。") },
          { value: n(c.U).div(n(2)), why: t("It is shared in the ratio of the resistances, not equally.", "按电阻之比分配，不是平分。") },
        ],
        solution: withCheck(
          t(
            `${step1.en} Then $U = I ${which} = ${show(I)} \\times ${r} = ${qty(ans, "V")}$.`,
            `${step1["zh-CN"]}则 $U = I ${which} = ${show(I)} \\times ${r} = ${qty(ans, "V")}$。`,
          ),
          check,
        ),
      }),
      figure: seriesFigure(),
    };
  },
};

const parallelCalcCases = [
  { R1: 10, R2: 15, U: 6, ask: "I" },
  { R1: 20, R2: 30, U: 12, ask: "I1" },
  { R1: 6, R2: 3, U: 3, ask: "R" },
  { R1: 12, R2: 24, U: 6, ask: "I" },
  { R1: 10, R2: 40, U: 8, ask: "I1" },
  { R1: 30, R2: 60, U: 9, ask: "R" },
  { R1: 5, R2: 20, U: 4, ask: "I" },
  { R1: 15, R2: 10, U: 6, ask: "I1" },
  { R1: 12, R2: 6, U: 12, ask: "R" },
  { R1: 20, R2: 20, U: 4, ask: "I" },
  { R1: 8, R2: 24, U: 4.8, ask: "I1" },
  { R1: 20, R2: 5, U: 2, ask: "R" },
] as const;

const parallelFigure = () =>
  fig(
    circuit({
      parts: [
        { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" },
        { kind: "resistor", from: [1, 1], to: [2, 1], label: "R₂", below: true },
        { kind: "wire", from: [1, 0], to: [1, 1] },
        { kind: "wire", from: [2, 0], to: [2, 1] },
        { kind: "wire", from: [0, 1], to: [1, 1] },
        { kind: "wire", from: [2, 1], to: [3, 1] },
        { kind: "wire", from: [0, 1], to: [0, 3] },
        { kind: "wire", from: [3, 1], to: [3, 3] },
        { kind: "switch", from: [0, 3], to: [1.5, 3], label: "S", below: true, closed: true },
        { kind: "cell", from: [3, 3], to: [1.5, 3], label: "U", below: true },
      ],
      dots: [
        [1, 1],
        [2, 1],
      ],
    }),
    "Resistors R₁ and R₂ in parallel, joined to switch S and a supply of voltage U.",
    "电阻 R₁、R₂ 并联，与开关 S 和电压为 U 的电源相连。",
  );

const parallelCalc: KnowledgePointDef = {
  id: "parallel-circuit-calculations",
  title: t("Calculations in parallel circuits", "并联电路的计算"),
  explanation: t(
    `In a parallel circuit:

- every branch has the supply's voltage: $U = U_1 = U_2$;
- the currents add: $I = I_1 + I_2$, with $I_1 = \\dfrac{U}{R_1}$, $I_2 = \\dfrac{U}{R_2}$;
- the total resistance is **less** than either: $\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$, or $R = \\dfrac{R_1 R_2}{R_1 + R_2}$.

The current divides in the **inverse** ratio of the resistances: the smaller resistor takes the larger current.

> **Watch out.** Joining another resistor in parallel always **lowers** the total resistance and raises the main current.`,
    `并联电路中：

- 各支路两端电压都等于电源电压：$U = U_1 = U_2$；
- 干路电流等于各支路电流之和：$I = I_1 + I_2$，其中 $I_1 = \\dfrac{U}{R_1}$，$I_2 = \\dfrac{U}{R_2}$；
- 总电阻比任何一个分电阻都**小**：$\\dfrac{1}{R} = \\dfrac{1}{R_1} + \\dfrac{1}{R_2}$，即 $R = \\dfrac{R_1 R_2}{R_1 + R_2}$。

电流按电阻的**反比**分配：电阻小的支路电流大。

> **注意。** 再并联一个电阻，总电阻总是**变小**，干路电流变大。`,
  ),
  generate(rng) {
    const c = rng.cycle(parallelCalcCases);
    const I1 = n(c.U).div(n(c.R1));
    const I2 = n(c.U).div(n(c.R2));
    const I = I1.add(I2);
    const R = n(c.R1 * c.R2).div(n(c.R1 + c.R2));
    const given = t(
      `In the circuit in the figure, $R_1 = ${qty(n(c.R1), "Ω")}$, $R_2 = ${qty(n(c.R2), "Ω")}$${c.ask === "R" ? "" : ` and the supply is $${qty(n(c.U), "V")}$`}.`,
      `图中电路里，$R_1 = ${qty(n(c.R1), "Ω")}$，$R_2 = ${qty(n(c.R2), "Ω")}$${c.ask === "R" ? "" : `，电源电压为 $${qty(n(c.U), "V")}$`}。`,
    );
    const branches = t(
      `Each branch has the full $${c.U}\\ \\mathrm{V}$: $I_1 = \\dfrac{${c.U}}{${c.R1}} = ${qty(I1, "A")}$, $I_2 = \\dfrac{${c.U}}{${c.R2}} = ${qty(I2, "A")}$.`,
      `各支路电压都是 $${c.U}\\ \\mathrm{V}$：$I_1 = \\dfrac{${c.U}}{${c.R1}} = ${qty(I1, "A")}$，$I_2 = \\dfrac{${c.U}}{${c.R2}} = ${qty(I2, "A")}$。`,
    );
    if (c.ask === "R")
      return {
        ...quantityProblem({
          prompt: t(`${given.en} What is their total resistance?`, `${given["zh-CN"]}它们并联后的总电阻是多少？`),
          answer: R,
          unit: "Ω",
          mistakes: [
            {
              value: n(c.R1 + c.R2),
              why: t(
                "Resistances add in series; in parallel the total is smaller than either.",
                "串联电阻才相加；并联总电阻比任一分电阻都小。",
              ),
            },
          ],
          solution: withCheck(
            t(
              `$R = \\dfrac{R_1 R_2}{R_1 + R_2} = \\dfrac{${c.R1} \\times ${c.R2}}{${c.R1} + ${c.R2}} = ${qty(R, "Ω")}$.`,
              `$R = \\dfrac{R_1 R_2}{R_1 + R_2} = \\dfrac{${c.R1} \\times ${c.R2}}{${c.R1} + ${c.R2}} = ${qty(R, "Ω")}$。`,
            ),
            t(
              `$${show(R)}\\ \\Omega$ is less than both $${c.R1}\\ \\Omega$ and $${c.R2}\\ \\Omega$. ✓`,
              `$${show(R)}\\ \\Omega$ 比 $${c.R1}\\ \\Omega$ 和 $${c.R2}\\ \\Omega$ 都小。✓`,
            ),
          ),
        }),
        figure: parallelFigure(),
      };
    if (c.ask === "I")
      return {
        ...quantityProblem({
          prompt: t(`${given.en} What is the current in the main line?`, `${given["zh-CN"]}干路中的电流是多少？`),
          answer: I,
          unit: "A",
          mistakes: [
            { value: n(c.U).div(n(c.R1 + c.R2)), why: t("The resistors are in parallel, not in series.", "两电阻是并联，不是串联。") },
          ],
          solution: withCheck(
            t(`${branches.en} So $I = I_1 + I_2 = ${qty(I, "A")}$.`, `${branches["zh-CN"]}所以 $I = I_1 + I_2 = ${qty(I, "A")}$。`),
            t(
              `$\\dfrac{U}{I} = \\dfrac{${c.U}}{${show(I)}} = ${show(R)}\\ \\Omega$, less than either resistor. ✓`,
              `$\\dfrac{U}{I} = \\dfrac{${c.U}}{${show(I)}} = ${show(R)}\\ \\Omega$，比任一电阻都小。✓`,
            ),
          ),
        }),
        figure: parallelFigure(),
      };
    return {
      ...quantityProblem({
        prompt: t(`${given.en} What is the current through $R_1$?`, `${given["zh-CN"]}通过 $R_1$ 的电流是多少？`),
        answer: I1,
        unit: "A",
        mistakes: [
          { value: n(c.U).div(n(c.R1 + c.R2)), why: t("R₁ has the full supply voltage across it.", "R₁ 两端电压等于电源电压。") },
          { value: I, why: t("That is the main current, through both branches.", "那是干路电流，包括两条支路。") },
        ],
        solution: withCheck(
          t(
            `$R_1$ has the supply's voltage across it: $I_1 = \\dfrac{U}{R_1} = \\dfrac{${c.U}}{${c.R1}} = ${qty(I1, "A")}$.`,
            `$R_1$ 两端电压等于电源电压：$I_1 = \\dfrac{U}{R_1} = \\dfrac{${c.U}}{${c.R1}} = ${qty(I1, "A")}$。`,
          ),
          t(
            `$I_1 R_1 = ${show(I1)} \\times ${c.R1} = ${c.U}\\ \\mathrm{V}$. ✓`,
            `$I_1 R_1 = ${show(I1)} \\times ${c.R1} = ${c.U}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
      figure: parallelFigure(),
    };
  },
};

type Meter = "A" | "V1" | "V2" | "V" | "A1" | "A2";
const dynamicCases: readonly { readonly layout: "series" | "parallel"; readonly meter: Meter; readonly up: boolean }[] = [
  { layout: "series", meter: "A", up: true },
  { layout: "parallel", meter: "A2", up: false },
  { layout: "series", meter: "V2", up: true },
  { layout: "parallel", meter: "A1", up: true },
  { layout: "series", meter: "V1", up: false },
  { layout: "parallel", meter: "A", up: true },
  { layout: "series", meter: "V", up: true },
  { layout: "series", meter: "A", up: false },
  { layout: "parallel", meter: "A2", up: true },
  { layout: "series", meter: "V2", up: false },
  { layout: "parallel", meter: "A1", up: false },
  { layout: "series", meter: "V1", up: true },
  { layout: "parallel", meter: "A", up: false },
  { layout: "series", meter: "V", up: false },
];

/** dynamicFigure draws R₁ and the rheostat R₂ in series with meters A, V₁ across R₁, V₂ across R₂ and V across the supply, or in parallel with A₁, A₂ and A. */
const dynamicFigure = (layout: "series" | "parallel") =>
  layout === "series"
    ? circuit({
        parts: [
          { kind: "wire", from: [0, 1], to: [1, 1] },
          { kind: "resistor", from: [1, 1], to: [2, 1], label: "R₁", below: true },
          { kind: "rheostat", from: [2, 1], to: [3, 1], label: "R₂", below: true },
          { kind: "wire", from: [3, 1], to: [4, 1] },
          { kind: "wire", from: [1, 1], to: [1, 0] },
          { kind: "voltmeter", from: [1, 0], to: [2, 0], label: "V₁" },
          { kind: "wire", from: [2, 0], to: [2, 1] },
          { kind: "voltmeter", from: [2, 0], to: [3, 0], label: "V₂" },
          { kind: "wire", from: [3, 0], to: [3, 1] },
          { kind: "ammeter", from: [0, 3], to: [0, 1], label: "A" },
          { kind: "wire", from: [4, 1], to: [4, 3] },
          { kind: "switch", from: [0, 3], to: [2, 3], label: "S", below: true, closed: true },
          { kind: "cell", from: [4, 3], to: [2, 3] },
          { kind: "wire", from: [2, 3], to: [2, 4] },
          { kind: "voltmeter", from: [2, 4], to: [4, 4], label: "V", below: true },
          { kind: "wire", from: [4, 4], to: [4, 3] },
        ],
        dots: [
          [1, 1],
          [2, 1],
          [3, 1],
          [2, 0],
          [2, 3],
          [4, 3],
        ],
      })
    : circuit({
        parts: [
          { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" },
          { kind: "ammeter", from: [2, 0], to: [3, 0], label: "A₁" },
          { kind: "rheostat", from: [1, 1], to: [2, 1], label: "R₂", below: true },
          { kind: "ammeter", from: [2, 1], to: [3, 1], label: "A₂", below: true },
          { kind: "wire", from: [1, 0], to: [1, 1] },
          { kind: "wire", from: [3, 0], to: [3, 1] },
          { kind: "wire", from: [0, 1], to: [1, 1] },
          { kind: "wire", from: [3, 1], to: [4, 1] },
          { kind: "ammeter", from: [0, 3], to: [0, 1], label: "A" },
          { kind: "wire", from: [4, 1], to: [4, 3] },
          { kind: "switch", from: [0, 3], to: [2, 3], label: "S", below: true, closed: true },
          { kind: "cell", from: [4, 3], to: [2, 3] },
        ],
        dots: [
          [1, 1],
          [3, 1],
        ],
      });

const meterLabel: Record<Meter, string> = { A: "A", V1: "V₁", V2: "V₂", V: "V", A1: "A₁", A2: "A₂" };

const slidingMeters: KnowledgePointDef = {
  id: "meters-when-the-slider-moves",
  title: t("Meters when the rheostat changes", "滑片移动时电表示数的变化"),
  explanation: t(
    `When a rheostat's resistance changes, work outwards from it, step by step.

**Series** (fixed $R_1$ and rheostat $R_2$): if $R_2$ grows, the total grows, so the current $I = \\dfrac{U}{R_1 + R_2}$ **falls**; the voltage across $R_1$, $U_1 = I R_1$, **falls**; the voltage across $R_2$, $U - U_1$, **rises**; the supply's voltage stays the same.

**Parallel**: each branch has the supply's voltage. If $R_2$ grows, its own current **falls**; the other branch's current is **unchanged**; the main current, their sum, **falls**.

> **Watch out.** In series, find $U_2$ from $U - U_1$: $I$ falls and $R_2$ rises, so $I R_2$ cannot be judged directly.`,
    `滑动变阻器的电阻变化时，从它出发一步步推理。

**串联**（定值电阻 $R_1$ 与变阻器 $R_2$）：$R_2$ 变大，总电阻变大，电流 $I = \\dfrac{U}{R_1 + R_2}$ **变小**；$R_1$ 两端电压 $U_1 = I R_1$ **变小**；$R_2$ 两端电压 $U - U_1$ **变大**；电源电压不变。

**并联**：各支路电压都等于电源电压。$R_2$ 变大，它所在支路的电流**变小**；另一支路电流**不变**；干路电流是两者之和，**变小**。

> **注意。** 串联时要用 $U - U_1$ 判断 $U_2$：$I$ 变小而 $R_2$ 变大，不能直接用 $I R_2$ 判断。`,
  ),
  generate(rng) {
    const c = rng.cycle(dynamicCases);
    const sign = c.up ? 1 : -1;
    const effect: Record<Meter, number> = { A: -sign, V1: -sign, V2: sign, V: 0, A1: 0, A2: -sign };
    const e = effect[c.meter];
    const answer: Change = e > 0 ? "up" : e < 0 ? "down" : "same";
    const grow = c.up ? t("increases", "变大") : t("decreases", "变小");
    const reasons: Record<string, Text> = {
      "series-A": t(
        `R₂ ${grow.en}, so the total resistance ${grow.en}, and the current $I = U/(R_1 + R_2)$ ${c.up ? "falls" : "rises"}.`,
        `R₂ ${grow["zh-CN"]}，总电阻${grow["zh-CN"]}，电流 $I = U/(R_1 + R_2)$ ${c.up ? "变小" : "变大"}。`,
      ),
      "series-V1": t(
        `The current ${c.up ? "falls" : "rises"}, so $U_1 = I R_1$ ${c.up ? "falls" : "rises"}.`,
        `电流${c.up ? "变小" : "变大"}，所以 $U_1 = I R_1$ ${c.up ? "变小" : "变大"}。`,
      ),
      "series-V2": t(
        `$U_1$ ${c.up ? "falls" : "rises"} while the supply is fixed, so $U_2 = U - U_1$ ${c.up ? "rises" : "falls"}.`,
        `$U_1$ ${c.up ? "变小" : "变大"}而电源电压不变，所以 $U_2 = U - U_1$ ${c.up ? "变大" : "变小"}。`,
      ),
      "series-V": t("V measures the supply, which does not depend on the rheostat.", "V 测的是电源电压，与变阻器无关。"),
      "parallel-A2": t(
        `R₂ has the fixed supply voltage across it, so its current $U/R_2$ ${c.up ? "falls" : "rises"}.`,
        `R₂ 两端电压等于电源电压不变，所以它的电流 $U/R_2$ ${c.up ? "变小" : "变大"}。`,
      ),
      "parallel-A1": t(
        "R₁'s branch has the same voltage and resistance as before, so its current is unchanged.",
        "R₁ 支路的电压和电阻都不变，电流不变。",
      ),
      "parallel-A": t(
        `$I_1$ is unchanged and $I_2$ ${c.up ? "falls" : "rises"}, so the main current ${c.up ? "falls" : "rises"}.`,
        `$I_1$ 不变，$I_2$ ${c.up ? "变小" : "变大"}，所以干路电流${c.up ? "变小" : "变大"}。`,
      ),
    };
    const reason = reasons[`${c.layout}-${c.meter}`] ?? t("", "");
    return {
      ...choiceProblem(rng, {
        prompt: t(
          `In the ${c.layout} circuit in the figure, the slider of the rheostat R₂ is moved so that its resistance ${grow.en}. What happens to the reading of ${meterLabel[c.meter]}?`,
          `图中的${c.layout === "series" ? "串联" : "并联"}电路里，移动滑动变阻器 R₂ 的滑片，使它的电阻${grow["zh-CN"]}。${meterLabel[c.meter]} 的示数怎样变化？`,
        ),
        correct: changeNames[answer],
        wrong: (["up", "down", "same"] as const)
          .filter((k) => k !== answer)
          .map((k) => ({
            text: changeNames[k],
            why: t(
              "Work outwards from R₂: total resistance, current, then each voltage.",
              "从 R₂ 出发推理：总电阻、电流，再到各部分电压。",
            ),
          })),
        order: [changeNames.up, changeNames.down, changeNames.same],
        solution: withCheck(
          t(
            `${reason.en} So the reading of ${meterLabel[c.meter]}: **${changeNames[answer].en.toLowerCase()}**.`,
            `${reason["zh-CN"]}所以 ${meterLabel[c.meter]} 的示数**${changeNames[answer]["zh-CN"]}**。`,
          ),
          t(
            "In series, U₁ + U₂ stays equal to the supply; in parallel, each branch keeps the supply's voltage. ✓",
            "串联时 U₁ + U₂ 始终等于电源电压；并联时各支路电压始终等于电源电压。✓",
          ),
        ),
      }),
      figure: fig(
        dynamicFigure(c.layout),
        c.layout === "series"
          ? "R₁ and rheostat R₂ in series with ammeter A, switch S and a supply; V₁ across R₁, V₂ across R₂, V across the supply."
          : "R₁ with ammeter A₁ and rheostat R₂ with ammeter A₂ on two parallel branches; ammeter A in the main line, with switch S and a supply.",
        c.layout === "series"
          ? "R₁ 与变阻器 R₂ 串联，还有电流表 A、开关 S 和电源；V₁ 测 R₁ 两端，V₂ 测 R₂ 两端，V 测电源两端。"
          : "R₁ 与电流表 A₁、变阻器 R₂ 与电流表 A₂ 分别在两条并联支路上；电流表 A 在干路，还有开关 S 和电源。",
      ),
    };
  },
};

/** ohmsLawCircuitsMiddle applies Ohm's law to series and parallel circuits, and to meters when a rheostat changes. */
export const ohmsLawCircuitsMiddle: TopicDef = {
  id: "ohms-law-in-circuits-middle",
  title: t("Ohm's Law in Series and Parallel Circuits", "欧姆定律在串、并联电路中的应用"),
  summary: t(
    "Find currents, voltages and resistances in series and parallel circuits, and say how meters change when a rheostat is moved.",
    "求串联和并联电路中的电流、电压和电阻，判断滑片移动时电表示数的变化。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-middle"],
  encompasses: [{ topic: "ohms-law-middle", weight: 0.3 }],
  intro: t(
    `Ohm's law applies to each part of a circuit and to the circuit as a whole. Combined with the rules of current and voltage in series and parallel, it lets us work out every current and voltage from a few known values.

The same reasoning predicts what happens when a rheostat is turned: which meters rise, which fall, which stay put.

In this lesson we calculate in series and parallel circuits, and follow the changes when the slider moves.`,
    `欧姆定律适用于电路的每一部分，也适用于整个电路。把它和串、并联电路中电流、电压的规律结合起来，由几个已知量就能求出各处的电流和电压。

同样的推理还能预测移动变阻器滑片时的变化：哪些电表示数变大，哪些变小，哪些不变。

这节课进行串、并联电路的计算，并分析滑片移动时电表示数的变化。`,
  ),
  knowledgePoints: [seriesCalc, parallelCalc, slidingMeters],
};

// Measuring resistance with a voltmeter and an ammeter

const vaCases = [
  { thing: "resistor", v: [24, "small"], a: [12, "small"] },
  { thing: "lamp", v: [25, "small"], a: [10, "small"] },
  { thing: "resistor", v: [18, "small"], a: [18, "small"] },
  { thing: "resistor", v: [9, "large"], a: [9, "small"] },
  { thing: "lamp", v: [22, "small"], a: [11, "small"] },
  { thing: "resistor", v: [28, "small"], a: [14, "large"] },
  { thing: "resistor", v: [15, "small"], a: [25, "small"] },
  { thing: "lamp", v: [19, "small"], a: [19, "small"] },
  { thing: "resistor", v: [12, "large"], a: [20, "small"] },
  { thing: "resistor", v: [20, "small"], a: [8, "small"] },
  { thing: "lamp", v: [6, "large"], a: [15, "small"] },
  { thing: "resistor", v: [27, "small"], a: [9, "small"] },
] as const;

const resistanceFromMeters: KnowledgePointDef = {
  id: "resistance-from-meter-readings",
  title: t("Resistance from the meters' readings", "由电表示数求电阻"),
  explanation: t(
    `The **voltmeter–ammeter method** finds a resistance from Ohm's law: put a voltmeter across the resistor, an ammeter in series with it, read both, and divide:

$$R = \\dfrac{U}{I}.$$

Read each dial carefully: which range is wired, the value of one division, the number of divisions.

> **Watch out.** A 0–0.6 A division is $0.02\\ \\mathrm{A}$ and a 0–3 V division $0.1\\ \\mathrm{V}$; mixing up the scales gives an answer 5 times too large or too small.`,
    `**伏安法**用欧姆定律测电阻：电压表与电阻并联，电流表与电阻串联，读出两表示数，相除：

$$R = \\dfrac{U}{I}。$$

每个表都要仔细读：看所接量程，确定分度值，数格数。

> **注意。** 0～0.6 A 量程的分度值是 $0.02\\ \\mathrm{A}$，0～3 V 量程的分度值是 $0.1\\ \\mathrm{V}$；读错刻度会使结果大 5 倍或小 5 倍。`,
  ),
  generate(rng) {
    const c = rng.cycle(vaCases);
    const vv: MeterDialView = { kind: "V", divisions: c.v[0], range: c.v[1] };
    const av: MeterDialView = { kind: "A", divisions: c.a[0], range: c.a[1] };
    const U = n(meterReading("V", c.v[1], c.v[0]));
    const I = n(meterReading("A", c.a[1], c.a[0]));
    const R = U.div(I);
    const thing = c.thing === "lamp" ? t("a small lamp at that moment", "此时小灯泡") : t("the resistor", "该电阻");
    return {
      ...quantityProblem({
        prompt: t(
          `Measuring a ${c.thing === "lamp" ? "small lamp" : "resistor"} by the voltmeter–ammeter method, the voltmeter (left, wired to "−" and "${c.v[1] === "small" ? 3 : 15}") and the ammeter (right, wired to "−" and "${c.a[1] === "small" ? 0.6 : 3}") read as in the figure. What is the resistance of ${thing.en}?`,
          `用伏安法测${c.thing === "lamp" ? "小灯泡" : "电阻"}，电压表（左，接"−"和"${c.v[1] === "small" ? 3 : 15}"）和电流表（右，接"−"和"${c.a[1] === "small" ? 0.6 : 3}"）的示数如图。${thing["zh-CN"]}的电阻是多少？`,
        ),
        answer: R,
        unit: "Ω",
        mistakes: [
          {
            value: n(meterReading("V", c.v[1] === "small" ? "large" : "small", c.v[0])).div(I),
            why: t("Read the voltmeter on the range wired.", "电压表要读所接量程的刻度。"),
          },
          {
            value: U.div(n(meterReading("A", c.a[1] === "small" ? "large" : "small", c.a[0]))),
            why: t("Read the ammeter on the range wired.", "电流表要读所接量程的刻度。"),
          },
          { value: I.div(U), why: t("R = U/I, voltage over current.", "R = U/I，电压除以电流。") },
        ],
        solution: withCheck(
          t(
            `The voltmeter reads $U = ${c.v[0]} \\times ${c.v[1] === "small" ? "0.1" : "0.5"} = ${qty(U, "V")}$ and the ammeter $I = ${c.a[0]} \\times ${c.a[1] === "small" ? "0.02" : "0.1"} = ${qty(I, "A")}$, so $R = \\dfrac{U}{I} = \\dfrac{${show(U)}}{${show(I)}} = ${qty(R, "Ω")}$.`,
            `电压表示数 $U = ${c.v[0]} \\times ${c.v[1] === "small" ? "0.1" : "0.5"} = ${qty(U, "V")}$，电流表示数 $I = ${c.a[0]} \\times ${c.a[1] === "small" ? "0.02" : "0.1"} = ${qty(I, "A")}$，所以 $R = \\dfrac{U}{I} = \\dfrac{${show(U)}}{${show(I)}} = ${qty(R, "Ω")}$。`,
          ),
          t(
            `$I R = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$. ✓`,
            `$I R = ${show(I)} \\times ${show(R)} = ${show(U)}\\ \\mathrm{V}$。✓`,
          ),
        ),
      }),
      figure: fig(
        meterDials([vv, av]),
        `Two dials: a voltmeter wired to "−" and "${c.v[1] === "small" ? 3 : 15}", its needle ${c.v[0]} divisions from zero, and an ammeter wired to "−" and "${c.a[1] === "small" ? 0.6 : 3}", its needle ${c.a[0]} divisions from zero.`,
        `两个表盘：电压表接"−"和"${c.v[1] === "small" ? 3 : 15}"，指针偏过 ${c.v[0]} 小格；电流表接"−"和"${c.a[1] === "small" ? 0.6 : 3}"，指针偏过 ${c.a[0]} 小格。`,
      ),
    };
  },
};

const vaBank: readonly Situation[] = [
  {
    q: t("In measuring a resistance by the voltmeter–ammeter method, what is the rheostat for?", "伏安法测电阻时，滑动变阻器的作用是？"),
    a: t("To protect the circuit and change the voltage, for several readings", "保护电路，并改变电阻两端电压以多次测量"),
    wrong: [
      {
        text: t("To keep the current fixed", "保持电流不变"),
        why: t("We want different readings, to average.", "要得到几组不同的数据求平均值。"),
      },
      { text: t("To measure the resistance directly", "直接测出电阻"), why: t("A rheostat measures nothing.", "滑动变阻器不能测量。") },
    ],
    reason: t(
      "Several readings reduce the error: **to protect the circuit and change the voltage, for several readings**.",
      "多次测量可以减小误差：**保护电路，并改变电阻两端电压以多次测量**。",
    ),
  },
  {
    q: t("Before closing the switch, where should the rheostat's slider be?", "闭合开关前，滑动变阻器的滑片应放在哪里？"),
    a: t("Where its resistance is largest", "阻值最大处"),
    wrong: [
      {
        text: t("Where its resistance is zero", "阻值为零处"),
        why: t("Then the current could be too large at first.", "那样一开始电流可能过大。"),
      },
      { text: t("Anywhere", "任意位置"), why: t("The largest resistance protects the circuit.", "阻值最大才能保护电路。") },
    ],
    reason: t("The current is then smallest: **where its resistance is largest**.", "此时电流最小：**阻值最大处**。"),
  },
  {
    q: t("While wiring the circuit, the switch should be...", "连接电路时，开关应……"),
    a: t("Open", "断开"),
    wrong: [
      { text: t("Closed", "闭合"), why: t("A wrong connection could then do damage at once.", "接错时会立即损坏元件。") },
      { text: t("Either", "都可以"), why: t("Safety needs it open.", "为安全必须断开。") },
    ],
    reason: t("So nothing flows until the circuit is checked: **open**.", "检查无误前电路中不应有电流：**断开**。"),
  },
  {
    q: t("Why do we average several readings when measuring a fixed resistor?", "测定值电阻时为什么要多次测量求平均值？"),
    a: t("To reduce the error", "减小误差"),
    wrong: [
      {
        text: t("To find how resistance depends on voltage", "找出电阻随电压变化的规律"),
        why: t("A fixed resistor's resistance does not depend on voltage.", "定值电阻的电阻与电压无关。"),
      },
      {
        text: t("To make the resistor cooler", "使电阻冷却"),
        why: t("Averaging is about the data, not temperature.", "求平均是处理数据，与温度无关。"),
      },
    ],
    reason: t(
      "Each reading has small errors; averaging cancels some: **to reduce the error**.",
      "每次读数都有误差，求平均可以抵消一部分：**减小误差**。",
    ),
  },
  {
    q: t(
      "When measuring a small lamp, should we average the resistances at different voltages?",
      "测小灯泡电阻时，能否把不同电压下的电阻求平均值？",
    ),
    a: t("No: its resistance really changes with temperature", "不能，灯丝电阻随温度而改变"),
    wrong: [
      {
        text: t("Yes, to reduce the error", "能，以减小误差"),
        why: t("The differences are real, not errors.", "这些差异是真实的，不是误差。"),
      },
      { text: t("Yes, as for any resistor", "能，和定值电阻一样"), why: t("A filament is not a fixed resistor.", "灯丝不是定值电阻。") },
    ],
    reason: t(
      "The brighter it glows the hotter it is, and the larger its resistance: **no: its resistance really changes with temperature**.",
      "灯越亮温度越高，电阻越大：**不能，灯丝电阻随温度而改变**。",
    ),
  },
  {
    q: t(
      "As the voltage across a small lamp is raised, what happens to its measured resistance?",
      "小灯泡两端电压升高时，测得的电阻怎样变化？",
    ),
    a: t("It increases", "变大"),
    wrong: [
      { text: t("It decreases", "变小"), why: t("A hotter metal filament resists more.", "温度越高的金属电阻越大。") },
      { text: t("It stays the same", "不变"), why: t("The filament heats up as it brightens.", "灯丝变亮时温度升高。") },
    ],
    reason: t("More voltage, a hotter filament, more resistance: **it increases**.", "电压越高，灯丝温度越高，电阻越大：**变大**。"),
  },
  {
    q: t("How is the voltmeter connected in the voltmeter–ammeter method?", "伏安法测电阻时，电压表怎样连接？"),
    a: t("In parallel with the resistor being measured", "与被测电阻并联"),
    wrong: [
      {
        text: t("In parallel with the rheostat", "与滑动变阻器并联"),
        why: t("It must measure the voltage across the resistor itself.", "它要测被测电阻两端的电压。"),
      },
      {
        text: t("In series with the resistor", "与被测电阻串联"),
        why: t("A voltmeter goes across what it measures.", "电压表要并联在被测部分两端。"),
      },
    ],
    reason: t(
      "U in $R = U/I$ is the resistor's own voltage: **in parallel with the resistor being measured**.",
      "$R = U/I$ 中的 U 是被测电阻两端的电压：**与被测电阻并联**。",
    ),
  },
  {
    q: t("What is the principle of the voltmeter–ammeter method?", "伏安法测电阻的原理是什么？"),
    a: t("$R = \\dfrac{U}{I}$", "$R = \\dfrac{U}{I}$"),
    wrong: [
      { text: t("$R = UI$", "$R = UI$"), why: t("That is the power, not the resistance.", "UI 是电功率，不是电阻。") },
      { text: t("$R = R_1 + R_2$", "$R = R_1 + R_2$"), why: t("That is for resistors in series.", "那是串联电阻的公式。") },
    ],
    reason: t("Ohm's law rearranged: **$R = \\dfrac{U}{I}$**.", "欧姆定律的变形：**$R = \\dfrac{U}{I}$**。"),
  },
  {
    q: t("The voltmeter is taken off and the ammeter's reading stays as before. Why?", "测量时取下电压表，电流表示数基本不变。为什么？"),
    a: t("Almost no current passes through the voltmeter", "通过电压表的电流很小"),
    wrong: [
      {
        text: t("The voltmeter was in series", "电压表原来是串联的"),
        why: t("Then removing it would break the circuit.", "那样取下它电路就断了。"),
      },
      {
        text: t("The voltmeter has no resistance", "电压表没有电阻"),
        why: t("Its resistance is huge, not zero.", "它的电阻很大，不是零。"),
      },
    ],
    reason: t(
      "A voltmeter's huge resistance takes almost no current: **almost no current passes through the voltmeter**.",
      "电压表电阻很大，几乎不通过电流：**通过电压表的电流很小**。",
    ),
  },
  {
    q: t("Plotted from the data, a small lamp's I–U graph is...", "根据数据画出的小灯泡 I-U 图像是……"),
    a: t("A curve, bending toward the U axis", "一条向 U 轴弯曲的曲线"),
    wrong: [
      { text: t("A straight line through the origin", "过原点的直线"), why: t("That would mean a fixed resistance.", "那表示电阻不变。") },
      {
        text: t("A curve bending toward the I axis", "向 I 轴弯曲的曲线"),
        why: t("That would mean the resistance falls as it heats.", "那表示电阻随温度降低。"),
      },
    ],
    reason: t(
      "U/I grows with the voltage, so the current rises ever more slowly: **a curve, bending toward the U axis**.",
      "U/I 随电压增大，电流增加得越来越慢：**一条向 U 轴弯曲的曲线**。",
    ),
  },
];

const vaMethod = bank(
  "the-voltmeter-ammeter-method",
  t("The voltmeter–ammeter method", "伏安法测电阻的方法"),
  t(
    `To measure a resistance $R_x$:

1. Join the resistor, an ammeter, a rheostat and a switch **in series** with the source; put the voltmeter **across** the resistor.
2. Keep the switch **open** while wiring, and set the rheostat to its **largest** resistance.
3. Close the switch, read $U$ and $I$, and compute $R = U/I$. Move the slider and repeat.

For a **fixed resistor**, average the results to reduce the error. For a **lamp**, do not: its resistance really grows as it heats.

> **Watch out.** The rheostat both protects the circuit and lets us take several readings.`,
    `测电阻 $R_x$ 的步骤：

1. 把电阻、电流表、滑动变阻器、开关与电源**串联**，电压表**并联**在电阻两端。
2. 连接电路时开关**断开**，滑动变阻器滑片放在阻值**最大**处。
3. 闭合开关，读出 $U$、$I$，算出 $R = U/I$；移动滑片，再测几次。

测**定值电阻**时，多次测量求平均值以减小误差。测**小灯泡**时不能求平均值：灯丝电阻随温度升高而真实地增大。

> **注意。** 滑动变阻器既保护电路，又能改变电压实现多次测量。`,
  ),
  vaBank,
  t(
    "Switch open, slider at the largest resistance; average only a fixed resistor.",
    "开关断开，滑片在阻值最大处；只有定值电阻可以求平均。",
  ),
);

const faultBank: readonly Situation[] = [
  {
    q: t(
      "A lamp, ammeter and rheostat are in series, with a voltmeter across the lamp. The lamp is dark, the ammeter reads zero, and the voltmeter reads about the source's voltage. What is the fault?",
      "灯泡、电流表、滑动变阻器串联，电压表接在灯泡两端。灯不亮，电流表无示数，电压表示数接近电源电压。故障是？",
    ),
    a: t("The lamp is open-circuited", "灯泡断路"),
    wrong: [
      {
        text: t("The lamp is short-circuited", "灯泡短路"),
        why: t("Then the voltmeter would read zero and the ammeter would read.", "那样电压表示数为零，电流表有示数。"),
      },
      {
        text: t("The rheostat is open-circuited", "滑动变阻器断路"),
        why: t("Then the voltmeter would read zero too.", "那样电压表也无示数。"),
      },
    ],
    reason: t(
      "The voltmeter is joined to the source through the rest of the circuit, so the break is between its ends: **the lamp is open-circuited**.",
      "电压表经其余部分与电源相通，断点在电压表两端之间：**灯泡断路**。",
    ),
  },
  {
    q: t(
      "In the same circuit, the lamp is dark, the ammeter reads, and the voltmeter reads zero. What is the fault?",
      "同一电路中，灯不亮，电流表有示数，电压表无示数。故障是？",
    ),
    a: t("The lamp is short-circuited", "灯泡短路"),
    wrong: [
      { text: t("The lamp is open-circuited", "灯泡断路"), why: t("Then no current would flow.", "那样没有电流。") },
      { text: t("The ammeter is broken", "电流表坏了"), why: t("It is reading.", "它有示数。") },
    ],
    reason: t(
      "Current flows but there is no voltage across the lamp: **the lamp is short-circuited**.",
      "有电流但灯两端无电压：**灯泡短路**。",
    ),
  },
  {
    q: t(
      "In the same circuit, the lamp is dark and neither meter reads. What is the likely fault?",
      "同一电路中，灯不亮，两表都无示数。可能的故障是？",
    ),
    a: t("A break somewhere outside the lamp, such as in the rheostat", "灯泡以外某处断路，如滑动变阻器断路"),
    wrong: [
      {
        text: t("The lamp is open-circuited", "灯泡断路"),
        why: t("Then the voltmeter would read about the source's voltage.", "那样电压表示数接近电源电压。"),
      },
      { text: t("The lamp is short-circuited", "灯泡短路"), why: t("Then the ammeter would read.", "那样电流表有示数。") },
    ],
    reason: t(
      "No current, and the voltmeter is cut off from the source too: **a break somewhere outside the lamp, such as in the rheostat**.",
      "没有电流，电压表也与电源断开：**灯泡以外某处断路，如滑动变阻器断路**。",
    ),
  },
  {
    q: t("The lamp lights very brightly and moving the slider changes nothing. What is wrong?", "灯很亮，移动滑片时亮度不变。原因是？"),
    a: t("The rheostat is wired by its two top terminals", "滑动变阻器接了上面两个接线柱"),
    wrong: [
      {
        text: t("The rheostat is wired by its two bottom terminals", "接了下面两个接线柱"),
        why: t("That would make the lamp dim, not bright.", "那样灯会很暗而不是很亮。"),
      },
      { text: t("The lamp is short-circuited", "灯泡短路"), why: t("Then it would not light.", "那样灯不亮。") },
    ],
    reason: t(
      "Bright and unchanged means zero resistance that cannot change: **the rheostat is wired by its two top terminals**.",
      "很亮且不变，说明接入电阻为零且不能改变：**滑动变阻器接了上面两个接线柱**。",
    ),
  },
  {
    q: t("The lamp glows dimly and moving the slider changes nothing. What is wrong?", "灯很暗，移动滑片时亮度不变。原因是？"),
    a: t("The rheostat is wired by its two bottom terminals", "滑动变阻器接了下面两个接线柱"),
    wrong: [
      {
        text: t("The rheostat is wired by its two top terminals", "接了上面两个接线柱"),
        why: t("That would make it bright.", "那样灯会很亮。"),
      },
      { text: t("The battery is too strong", "电源电压太高"), why: t("That would make it bright.", "那样灯会很亮。") },
    ],
    reason: t(
      "The whole coil is in use, a fixed large resistance: **the rheostat is wired by its two bottom terminals**.",
      "整个线圈接入，是一个不变的大电阻：**滑动变阻器接了下面两个接线柱**。",
    ),
  },
  {
    q: t(
      "When the slider moves to make the lamp brighter, the voltmeter's reading falls. Where is the voltmeter?",
      "移动滑片使灯变亮时，电压表示数反而变小。电压表接在哪里？",
    ),
    a: t("Across the rheostat", "滑动变阻器两端"),
    wrong: [
      { text: t("Across the lamp", "灯泡两端"), why: t("A brighter lamp has more voltage across it.", "灯变亮时它两端电压变大。") },
      { text: t("Across the source", "电源两端"), why: t("The source's voltage does not change.", "电源电压不变。") },
    ],
    reason: t(
      "The lamp's voltage rises, so the rheostat's share falls: **across the rheostat**.",
      "灯两端电压变大，变阻器分得的电压变小：**滑动变阻器两端**。",
    ),
  },
  {
    q: t(
      "On closing the switch, the ammeter's needle swings past full scale. What is the likely cause?",
      "闭合开关时电流表指针偏过最大刻度。可能的原因是？",
    ),
    a: t("The slider was not at the largest resistance, or the range is too small", "滑片没放在阻值最大处，或量程选小了"),
    wrong: [
      { text: t("The terminals are reversed", "正负接线柱接反"), why: t("That swings it backwards.", "那会使指针反偏。") },
      { text: t("The lamp is open-circuited", "灯泡断路"), why: t("Then the ammeter would read zero.", "那样电流表无示数。") },
    ],
    reason: t(
      "The current is too large for the meter: **the slider was not at the largest resistance, or the range is too small**.",
      "电流超过了量程：**滑片没放在阻值最大处，或量程选小了**。",
    ),
  },
  {
    q: t(
      "The voltmeter and ammeter were swapped by mistake. On closing the switch, what happens?",
      "误把电压表和电流表的位置互换了。闭合开关后会怎样？",
    ),
    a: t(
      "The lamp does not light, the ammeter reads almost nothing, and the voltmeter reads about the source's voltage",
      "灯不亮，电流表几乎无示数，电压表示数接近电源电压",
    ),
    wrong: [
      {
        text: t("The ammeter burns out", "电流表被烧坏"),
        why: t("The voltmeter in series keeps the current tiny.", "串联的电压表使电流很小。"),
      },
      { text: t("Everything works as before", "一切正常"), why: t("The meters now sit in the wrong places.", "两表位置都错了。") },
    ],
    reason: t(
      "The voltmeter is now in series and blocks the current; the ammeter shorts the lamp: **the lamp does not light, the ammeter reads almost nothing, and the voltmeter reads about the source's voltage**.",
      "电压表串联在电路中，电流很小；电流表把灯短路：**灯不亮，电流表几乎无示数，电压表示数接近电源电压**。",
    ),
  },
  {
    q: t(
      "Even at its smallest setting, the voltage across the lamp stays above its rated voltage. What should be changed?",
      "滑片在任何位置，灯两端电压都高于额定电压。应该怎样改？",
    ),
    a: t("Use a rheostat with a larger maximum, or a lower source voltage", "换用最大阻值更大的变阻器，或降低电源电压"),
    wrong: [
      {
        text: t("Use a smaller rheostat", "换用最大阻值更小的变阻器"),
        why: t("That would leave more voltage across the lamp.", "那样灯两端电压更高。"),
      },
      { text: t("Swap the meters", "交换两表"), why: t("The meters are not the problem.", "问题不在电表。") },
    ],
    reason: t(
      "The rheostat cannot take a large enough share of the voltage: **use a rheostat with a larger maximum, or a lower source voltage**.",
      "变阻器分不到足够的电压：**换用最大阻值更大的变阻器，或降低电源电压**。",
    ),
  },
  {
    q: t("The lamp flickers and the meters' needles jump about. What is the likely cause?", "灯忽亮忽暗，两表指针来回摆动。可能的原因是？"),
    a: t("A loose connection", "某处接触不良"),
    wrong: [
      { text: t("A short circuit", "短路"), why: t("A short gives a steady wrong reading.", "短路时读数稳定。") },
      { text: t("Reversed meter terminals", "电表接线柱接反"), why: t("That gives a steady backwards swing.", "那样指针稳定地反偏。") },
    ],
    reason: t("The path keeps breaking and joining: **a loose connection**.", "电路时通时断：**某处接触不良**。"),
  },
];

const circuitFaults = bank(
  "faults-in-a-measuring-circuit",
  t("Finding faults in the circuit", "电路故障的判断"),
  t(
    `In the usual circuit (lamp, ammeter and rheostat in series; voltmeter across the lamp), the meters tell where a fault is.

| Lamp | Ammeter | Voltmeter | Fault |
| --- | --- | --- | --- |
| dark | zero | about the source's voltage | lamp open-circuited |
| dark | reads | zero | lamp short-circuited |
| dark | zero | zero | a break outside the lamp |

A rheostat that changes nothing makes the lamp very **bright** if wired by its two top terminals, very **dim** if by its two bottom ones.

> **Watch out.** A voltmeter reading about the source's voltage means it is still joined to both terminals of the source: the break lies between its own two ends.`,
    `在常用电路中（灯泡、电流表、滑动变阻器串联，电压表接在灯泡两端），可以由电表判断故障位置。

| 灯 | 电流表 | 电压表 | 故障 |
| --- | --- | --- | --- |
| 不亮 | 无示数 | 接近电源电压 | 灯泡断路 |
| 不亮 | 有示数 | 无示数 | 灯泡短路 |
| 不亮 | 无示数 | 无示数 | 灯泡以外断路 |

移动滑片不起作用时：接上面两个接线柱，灯很**亮**；接下面两个接线柱，灯很**暗**。

> **注意。** 电压表示数接近电源电压，说明它与电源两极仍是连通的，断点在电压表两端之间。`,
  ),
  faultBank,
  t("Check each reading against the table of faults.", "把各表示数与故障表逐项对照。"),
);

/** measuringResistanceMiddle teaches the voltmeter–ammeter method, reading its meters and finding faults. */
export const measuringResistanceMiddle: TopicDef = {
  id: "measuring-resistance-middle",
  title: t("Measuring Resistance", "电阻的测量"),
  summary: t(
    "Measure a resistance with a voltmeter and an ammeter, read the meters, explain the steps, and find faults in the circuit from the meters.",
    "用电压表和电流表测电阻，读出电表示数，说明实验步骤，由电表示数判断电路故障。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-in-circuits-middle"],
  encompasses: [],
  intro: t(
    `No meter in the school laboratory reads resistance directly, but Ohm's law gives a way round: measure the voltage across a resistor and the current through it, and divide.

This **voltmeter–ammeter method** is the most common experiment in school electricity. Doing it well means wiring carefully, reading two dials and knowing what to do when something does not work.

In this lesson we read the meters, follow the steps of the method, and find faults from what the meters show.`,
    `学校实验室里没有能直接读出电阻的仪表，但欧姆定律提供了办法：测出电阻两端的电压和通过它的电流，相除即可。

这种**伏安法**是初中电学最常见的实验。做好它，要会正确连接电路、读两个表盘，并在出现问题时知道怎样处理。

这节课读出电表示数，掌握伏安法的步骤，并由电表示数判断电路故障。`,
  ),
  knowledgePoints: [resistanceFromMeters, vaMethod, circuitFaults],
};

// Electrical energy

const meterReadingCases = [
  { a: "01234", b: "01296", price: 0 },
  { a: "03586", b: "03712", price: 0.5 },
  { a: "00825", b: "00903", price: 0 },
  { a: "12408", b: "12545", price: 0.6 },
  { a: "05067", b: "05149", price: 0 },
  { a: "02999", b: "03104", price: 0.5 },
  { a: "07316", b: "07398", price: 0 },
  { a: "00468", b: "00588", price: 0.6 },
  { a: "04150", b: "04263", price: 0 },
  { a: "09872", b: "09961", price: 0.5 },
  { a: "01699", b: "01820", price: 0 },
  { a: "06235", b: "06375", price: 0.6 },
] as const;

const tenths = (d: string) => n(Number(d)).div(n(10));

const readingAMeter: KnowledgePointDef = {
  id: "reading-an-electricity-meter",
  title: t("Reading an electricity meter", "电能表的读数"),
  explanation: t(
    `A household **electricity meter** counts the electrical energy used, in **kilowatt-hours** (kW·h, "units"): $1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^{6}\\ \\mathrm{J}$.

Its last digit, in a box of its own, is **tenths**: $\\boxed{0\\,1\\,2\\,3\\,4}$ reads $123.4\\ \\mathrm{kW \\cdot h}$.

The energy used over a month is the reading at the end **minus** the reading at the start.

> **Watch out.** Do not forget the decimal point before the last digit: 01296 is 129.6 kW·h, not 1296.`,
    `家庭用的**电能表**计量消耗的电能，单位是**千瓦时**（kW·h，俗称"度"）：$1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^{6}\\ \\mathrm{J}$。

最后一位数字在单独的框里，是**小数位**：$\\boxed{0\\,1\\,2\\,3\\,4}$ 读作 $123.4\\ \\mathrm{kW \\cdot h}$。

一段时间内消耗的电能等于末读数**减去**初读数。

> **注意。** 别忘了最后一位前的小数点：01296 是 129.6 kW·h，不是 1296。`,
  ),
  generate(rng) {
    const c = rng.cycle(meterReadingCases);
    const A = tenths(c.a);
    const B = tenths(c.b);
    const used = B.sub(A);
    const figure = fig(
      energyMeter(
        [
          { digits: c.a, caption: "①" },
          { digits: c.b, caption: "②" },
        ],
        ["220 V  10(20) A", "50 Hz  3000 r/(kW·h)"],
      ),
      `Two readings of an electricity meter: ① ${c.a} and ② ${c.b}, the last digit in a shaded box.`,
      `电能表的两次读数：① ${c.a}，② ${c.b}，最后一位在阴影框中。`,
    );
    const subtract = t(
      `① reads $${show(A)}\\ \\mathrm{kW \\cdot h}$ and ② $${show(B)}\\ \\mathrm{kW \\cdot h}$, the last digit being tenths. Used: $${show(B)} - ${show(A)} = ${qty(used, "kW·h")}$.`,
      `① 读数为 $${show(A)}\\ \\mathrm{kW \\cdot h}$，② 为 $${show(B)}\\ \\mathrm{kW \\cdot h}$，最后一位是小数。消耗电能：$${show(B)} - ${show(A)} = ${qty(used, "kW·h")}$。`,
    );
    if (c.price > 0) {
      const cost = used.mul(n(c.price));
      return {
        ...quantityProblem({
          prompt: t(
            `The figure shows a family's electricity meter at the start (①) and end (②) of a month. At ${c.price} yuan per kW·h, what is the month's bill, in yuan?`,
            `图为某家庭电能表月初（①）和月末（②）的示数。电价为每千瓦时 ${c.price} 元，这个月应付电费多少元？`,
          ),
          answer: cost,
          unit: "",
          mistakes: [
            { value: used.mul(n(10)).mul(n(c.price)), why: t("The last digit is tenths.", "最后一位是小数。") },
            { value: B.mul(n(c.price)), why: t("Subtract the start reading.", "要减去月初读数。") },
          ],
          solution: withCheck(
            t(
              `${subtract.en} The bill is $${show(used)} \\times ${c.price} = ${show(cost)}$ yuan.`,
              `${subtract["zh-CN"]}电费为 $${show(used)} \\times ${c.price} = ${show(cost)}$ 元。`,
            ),
            t(`$${show(A)} + ${show(used)} = ${show(B)}$. ✓`, `$${show(A)} + ${show(used)} = ${show(B)}$。✓`),
          ),
        }),
        figure,
      };
    }
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows a family's electricity meter at the start (①) and end (②) of a month. How much electrical energy was used that month?`,
          `图为某家庭电能表月初（①）和月末（②）的示数。这个月消耗了多少电能？`,
        ),
        answer: used,
        unit: "kW·h",
        mistakes: [
          { value: used.mul(n(10)), why: t("The last digit is tenths.", "最后一位是小数。") },
          { value: B, why: t("That is the end reading; subtract the start.", "那是月末读数，要减去月初读数。") },
        ],
        solution: withCheck(subtract, t(`$${show(A)} + ${show(used)} = ${show(B)}$. ✓`, `$${show(A)} + ${show(used)} = ${show(B)}$。✓`)),
      }),
      figure,
    };
  },
};

const workCases = [
  { U: 220, I: 0.5, t: 600, unit: "J", min: false },
  { U: 220, I: 5, t: 2, unit: "kW·h", min: false },
  { U: 3, I: 0.2, t: 5, unit: "J", min: true },
  { U: 12, I: 2, t: 10, unit: "J", min: true },
  { U: 220, I: 4, t: 0.5, unit: "kW·h", min: false },
  { U: 6, I: 0.5, t: 100, unit: "J", min: false },
  { U: 220, I: 2, t: 3, unit: "kW·h", min: false },
  { U: 4.5, I: 0.3, t: 2, unit: "J", min: true },
  { U: 220, I: 0.2, t: 300, unit: "J", min: false },
  { U: 220, I: 10, t: 0.25, unit: "kW·h", min: false },
  { U: 36, I: 0.5, t: 20, unit: "J", min: true },
  { U: 220, I: 1, t: 5, unit: "kW·h", min: false },
] as const;

const electricalWork: KnowledgePointDef = {
  id: "electrical-work",
  title: t("Electrical work", "电功的计算"),
  explanation: t(
    `When a current flows, electrical energy is turned into other forms: the current **does work**. The work done is

$$W = UIt.$$

In joules, use volts, amperes and **seconds**. In kilowatt-hours, use the power in kilowatts and the time in **hours**: $W = UI \\cdot t$ with $UI$ in kW. A 220 V, 5 A heater in 2 h: $1.1\\ \\mathrm{kW} \\times 2\\ \\mathrm{h} = 2.2\\ \\mathrm{kW \\cdot h}$.

> **Watch out.** Change minutes to seconds for joules, and to hours for kW·h. $1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^6\\ \\mathrm{J}$.`,
    `电流通过用电器时，电能转化为其他形式的能，即电流**做功**。电功

$$W = UIt。$$

求焦耳时，用伏、安和**秒**。求千瓦时时，功率用千瓦、时间用**小时**：$UI$ 化成 kW 再乘 $t$。220 V、5 A 的电热器工作 2 h：$1.1\\ \\mathrm{kW} \\times 2\\ \\mathrm{h} = 2.2\\ \\mathrm{kW \\cdot h}$。

> **注意。** 求焦耳时分钟要化成秒，求千瓦时时化成小时。$1\\ \\mathrm{kW \\cdot h} = 3.6 \\times 10^6\\ \\mathrm{J}$。`,
  ),
  generate(rng) {
    const c = rng.cycle(workCases);
    const P = n(c.U).mul(n(c.I));
    if (c.unit === "J") {
      const s = c.min ? c.t * 60 : c.t;
      const W = P.mul(n(s));
      const time = c.min ? t(`${c.t} min`, `${c.t} min`) : t(`${c.t} s`, `${c.t} s`);
      return quantityProblem({
        prompt: t(
          `A device runs on $${qty(n(c.U), "V")}$ and draws $${qty(n(c.I), "A")}$. How much electrical work is done in ${time.en}?`,
          `某用电器接在 $${qty(n(c.U), "V")}$ 的电路中，电流为 $${qty(n(c.I), "A")}$。${time["zh-CN"]}内电流做功多少？`,
        ),
        answer: W,
        unit: "J",
        mistakes: c.min
          ? [{ value: P.mul(n(c.t)), why: t("Change minutes to seconds.", "分钟要化成秒。") }]
          : [{ value: n(c.U).mul(n(c.t)), why: t("W = UIt includes the current.", "W = UIt 中还有电流。") }],
        solution: withCheck(
          t(
            `${c.min ? `$t = ${c.t} \\times 60 = ${s}\\ \\mathrm{s}$. ` : ""}$W = UIt = ${c.U} \\times ${show(n(c.I))} \\times ${s} = ${qty(W, "J")}$.`,
            `${c.min ? `$t = ${c.t} \\times 60 = ${s}\\ \\mathrm{s}$。` : ""}$W = UIt = ${c.U} \\times ${show(n(c.I))} \\times ${s} = ${qty(W, "J")}$。`,
          ),
          t(
            `The power is $UI = ${show(P)}\\ \\mathrm{W}$, and $${show(P)} \\times ${s} = ${show(W)}$. ✓`,
            `功率 $UI = ${show(P)}\\ \\mathrm{W}$，$${show(P)} \\times ${s} = ${show(W)}$。✓`,
          ),
        ),
      });
    }
    const kW = P.div(n(1000));
    const W = kW.mul(n(c.t));
    return quantityProblem({
      prompt: t(
        `A household appliance runs on $${qty(n(c.U), "V")}$ and draws $${qty(n(c.I), "A")}$. How many kilowatt-hours does it use in ${c.t} h?`,
        `某家用电器接在 $${qty(n(c.U), "V")}$ 的电路中，电流为 $${qty(n(c.I), "A")}$。工作 ${c.t} h 消耗多少千瓦时电能？`,
      ),
      answer: W,
      unit: "kW·h",
      mistakes: [{ value: P.mul(n(c.t)), why: t("Change watts to kilowatts.", "瓦要化成千瓦。") }],
      solution: withCheck(
        t(
          `$P = UI = ${c.U} \\times ${show(n(c.I))} = ${show(P)}\\ \\mathrm{W} = ${show(kW)}\\ \\mathrm{kW}$, so $W = Pt = ${show(kW)} \\times ${c.t} = ${qty(W, "kW·h")}$.`,
          `$P = UI = ${c.U} \\times ${show(n(c.I))} = ${show(P)}\\ \\mathrm{W} = ${show(kW)}\\ \\mathrm{kW}$，所以 $W = Pt = ${show(kW)} \\times ${c.t} = ${qty(W, "kW·h")}$。`,
        ),
        t(
          `In joules, $${show(W)} \\times 3.6 \\times 10^6 = ${show(
            n(c.U)
              .mul(n(c.I))
              .mul(n(c.t * 3600)),
          )}\\ \\mathrm{J}$, the same as $UIt$ with $t$ in seconds. ✓`,
          `化成焦耳：$${show(W)} \\times 3.6 \\times 10^6 = ${show(
            n(c.U)
              .mul(n(c.I))
              .mul(n(c.t * 3600)),
          )}\\ \\mathrm{J}$，与 $t$ 用秒时的 $UIt$ 相同。✓`,
        ),
      ),
    });
  },
};

const flashCases = [
  { imp: 3200, flashes: 160, min: 5, ask: "P" },
  { imp: 3000, flashes: 300, min: 6, ask: "W" },
  { imp: 1600, flashes: 32, min: 1, ask: "P" },
  { imp: 3200, flashes: 64, min: 3, ask: "W" },
  { imp: 2000, flashes: 100, min: 3, ask: "P" },
  { imp: 1200, flashes: 60, min: 10, ask: "W" },
  { imp: 3000, flashes: 150, min: 2, ask: "P" },
  { imp: 1600, flashes: 400, min: 15, ask: "W" },
  { imp: 3200, flashes: 320, min: 6, ask: "P" },
  { imp: 2500, flashes: 125, min: 5, ask: "W" },
  { imp: 1200, flashes: 30, min: 1, ask: "P" },
  { imp: 2000, flashes: 50, min: 2, ask: "W" },
] as const;

const meterFlashes: KnowledgePointDef = {
  id: "power-from-meter-flashes",
  title: t("Energy and power from a meter's flashes", "由电能表指示灯闪烁次数求电能和电功率"),
  explanation: t(
    `An electronic meter's light flashes a fixed number of times for each kilowatt-hour, printed on it: $3200\\ \\mathrm{imp/(kW \\cdot h)}$ means 3200 flashes per kW·h.

With only one appliance on, count the flashes $n$ in a time $t$:

$$W = \\dfrac{n}{N}\\ \\mathrm{kW \\cdot h}, \\qquad P = \\dfrac{W}{t}.$$

160 flashes on a 3200 imp/(kW·h) meter is $0.05\\ \\mathrm{kW \\cdot h}$; in 5 min ($\\tfrac{1}{12}$ h), $P = 0.6\\ \\mathrm{kW} = 600\\ \\mathrm{W}$.

> **Watch out.** Keep kW·h with hours, giving kW; or change to joules and seconds, giving W.`,
    `电子式电能表上标有每消耗 1 kW·h 电能指示灯闪烁的次数，如 $3200\\ \\mathrm{imp/(kW \\cdot h)}$ 表示每千瓦时闪烁 3200 次。

只让一个用电器工作，数出时间 $t$ 内闪烁的次数 $n$：

$$W = \\dfrac{n}{N}\\ \\mathrm{kW \\cdot h}，\\qquad P = \\dfrac{W}{t}。$$

3200 imp/(kW·h) 的电能表闪烁 160 次，消耗 $0.05\\ \\mathrm{kW \\cdot h}$；用时 5 min（$\\tfrac{1}{12}$ h），$P = 0.6\\ \\mathrm{kW} = 600\\ \\mathrm{W}$。

> **注意。** kW·h 配小时，得到 kW；或化成焦耳配秒，得到 W。`,
  ),
  generate(rng) {
    const c = rng.cycle(flashCases);
    const W = n(c.flashes).div(n(c.imp));
    const P = W.mul(n(60)).div(n(c.min)).mul(n(1000));
    const given = t(
      `A meter is marked $${c.imp}\\ \\mathrm{imp/(kW \\cdot h)}$. With only an electric kettle on, its light flashes ${c.flashes} times in ${c.min} min.`,
      `电能表上标有 $${c.imp}\\ \\mathrm{imp/(kW \\cdot h)}$。只让电水壶工作，${c.min} min 内指示灯闪烁了 ${c.flashes} 次。`,
    );
    const step = t(
      `$W = \\dfrac{${c.flashes}}{${c.imp}} = ${qty(W, "kW·h")}$.`,
      `$W = \\dfrac{${c.flashes}}{${c.imp}} = ${qty(W, "kW·h")}$。`,
    );
    if (c.ask === "W")
      return quantityProblem({
        prompt: t(`${given.en} How much electrical energy did it use?`, `${given["zh-CN"]}电水壶消耗了多少电能？`),
        answer: W,
        unit: "kW·h",
        mistakes: [
          { value: n(c.imp).div(n(c.flashes)), why: t("Flashes counted over flashes per kW·h.", "闪烁次数除以每千瓦时闪烁次数。") },
        ],
        solution: withCheck(
          step,
          t(`$${show(W)} \\times ${c.imp} = ${c.flashes}$ flashes. ✓`, `$${show(W)} \\times ${c.imp} = ${c.flashes}$ 次。✓`),
        ),
      });
    return quantityProblem({
      prompt: t(`${given.en} What is the kettle's power?`, `${given["zh-CN"]}电水壶的电功率是多少？`),
      answer: P,
      unit: "W",
      mistakes: [
        { value: W.div(n(c.min)).mul(n(1000)), why: t("Change minutes to hours.", "分钟要化成小时。") },
        { value: P.div(n(1000)), why: t("That is in kW; the answer is asked in W.", "那是千瓦，要化成瓦。") },
      ],
      solution: withCheck(
        t(
          `${step.en} $t = \\dfrac{${c.min}}{60}\\ \\mathrm{h}$, so $P = \\dfrac{W}{t} = ${show(P.div(n(1000)))}\\ \\mathrm{kW} = ${qty(P, "W")}$.`,
          `${step["zh-CN"]}$t = \\dfrac{${c.min}}{60}\\ \\mathrm{h}$，所以 $P = \\dfrac{W}{t} = ${show(P.div(n(1000)))}\\ \\mathrm{kW} = ${qty(P, "W")}$。`,
        ),
        t(
          `In joules and seconds: $\\dfrac{${show(W)} \\times 3.6 \\times 10^6}{${c.min * 60}} = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `用焦耳和秒：$\\dfrac{${show(W)} \\times 3.6 \\times 10^6}{${c.min * 60}} = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

/** electricalEnergyMiddle teaches electrical work, the kilowatt-hour and reading electricity meters. */
export const electricalEnergyMiddle: TopicDef = {
  id: "electrical-energy-middle",
  title: t("Electrical Energy and Work", "电能 电功"),
  summary: t(
    "Read an electricity meter, work out electrical work with W = UIt in joules and kilowatt-hours, and find energy and power from a meter's flashes.",
    "读电能表，用 W = UIt 以焦耳和千瓦时计算电功，由电能表指示灯闪烁次数求电能和电功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["ohms-law-middle", "conservation-of-energy-middle"],
  encompasses: [],
  intro: t(
    `Every month a family pays for the electricity it uses. What is being paid for is energy: the electrical energy turned into light, heat and motion by the lamps, kettle and washing machine.

The meter by the door counts it in kilowatt-hours, and the work done by a current can be worked out from the voltage, the current and the time.

In this lesson we read electricity meters, calculate electrical work, and use a meter's flashing light to measure an appliance.`,
    `每个月家里都要交电费，买的其实是能量：电灯、电水壶、洗衣机把电能转化为光、内能和机械能。

门边的电能表以千瓦时计量消耗的电能；电流做的功也可以由电压、电流和时间算出来。

这节课读电能表，计算电功，并利用电能表的指示灯测量用电器。`,
  ),
  knowledgePoints: [readingAMeter, electricalWork, meterFlashes],
};

// Electrical power

const powerCases = [
  { form: "UI", U: 220, I: 0.2 },
  { form: "U2R", U: 6, R: 12 },
  { form: "I2R", I: 0.5, R: 20 },
  { form: "PU", P: 1100, U: 220 },
  { form: "UI", U: 3.8, I: 0.3 },
  { form: "U2R", U: 220, R: 484 },
  { form: "I2R", I: 2, R: 5 },
  { form: "PU", P: 40, U: 220 },
  { form: "UI", U: 12, I: 1.5 },
  { form: "U2R", U: 12, R: 24 },
  { form: "I2R", I: 0.3, R: 10 },
  { form: "PU", P: 6, U: 12 },
] as const;

const powerCalc: KnowledgePointDef = {
  id: "power-from-voltage-and-current",
  title: t("Calculating electrical power", "电功率的计算"),
  explanation: t(
    `**Electrical power** is how fast electrical work is done: $P = \\dfrac{W}{t}$. From $W = UIt$,

$$P = UI.$$

With Ohm's law it can also be written $P = \\dfrac{U^2}{R}$ and $P = I^2 R$. And $I = \\dfrac{P}{U}$ gives an appliance's current from its power.

$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$.

> **Watch out.** $P = U^2/R$ and $P = I^2R$ hold for resistors and heaters; for a running motor use only $P = UI$.`,
    `**电功率**表示电流做功的快慢：$P = \\dfrac{W}{t}$。由 $W = UIt$ 得

$$P = UI。$$

结合欧姆定律还可写成 $P = \\dfrac{U^2}{R}$ 和 $P = I^2 R$。由 $I = \\dfrac{P}{U}$ 可求用电器的电流。

$1\\ \\mathrm{kW} = 1000\\ \\mathrm{W}$。

> **注意。** $P = U^2/R$、$P = I^2R$ 只适用于电阻、电热器等；正在转动的电动机只能用 $P = UI$。`,
  ),
  generate(rng) {
    const c = rng.cycle(powerCases);
    if (c.form === "UI") {
      const P = n(c.U).mul(n(c.I));
      return quantityProblem({
        prompt: t(
          `A lamp has $${qty(n(c.U), "V")}$ across it and carries $${qty(n(c.I), "A")}$. What is its power?`,
          `一盏灯两端电压为 $${qty(n(c.U), "V")}$，电流为 $${qty(n(c.I), "A")}$。它的电功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [{ value: n(c.U).div(n(c.I)), why: t("That is the resistance; P = UI.", "那是电阻，P = UI。") }],
        solution: withCheck(
          t(
            `$P = UI = ${show(n(c.U))} \\times ${show(n(c.I))} = ${qty(P, "W")}$.`,
            `$P = UI = ${show(n(c.U))} \\times ${show(n(c.I))} = ${qty(P, "W")}$。`,
          ),
          t(`$\\dfrac{P}{U} = ${show(n(c.I))}\\ \\mathrm{A}$. ✓`, `$\\dfrac{P}{U} = ${show(n(c.I))}\\ \\mathrm{A}$。✓`),
        ),
      });
    }
    if (c.form === "U2R") {
      const P = n(c.U).mul(n(c.U)).div(n(c.R));
      return quantityProblem({
        prompt: t(
          `A $${qty(n(c.R), "Ω")}$ resistor is connected across $${qty(n(c.U), "V")}$. What is its power?`,
          `把 $${qty(n(c.R), "Ω")}$ 的电阻接在 $${qty(n(c.U), "V")}$ 的电源两端。它的电功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [{ value: n(c.U).div(n(c.R)), why: t("That is the current; P = U²/R.", "那是电流，P = U²/R。") }],
        solution: withCheck(
          t(
            `$P = \\dfrac{U^2}{R} = \\dfrac{${show(n(c.U))}^2}{${c.R}} = ${qty(P, "W")}$.`,
            `$P = \\dfrac{U^2}{R} = \\dfrac{${show(n(c.U))}^2}{${c.R}} = ${qty(P, "W")}$。`,
          ),
          t(
            `$I = \\dfrac{U}{R} = ${show(n(c.U).div(n(c.R)))}\\ \\mathrm{A}$ and $UI = ${show(P)}\\ \\mathrm{W}$. ✓`,
            `$I = \\dfrac{U}{R} = ${show(n(c.U).div(n(c.R)))}\\ \\mathrm{A}$，$UI = ${show(P)}\\ \\mathrm{W}$。✓`,
          ),
        ),
      });
    }
    if (c.form === "I2R") {
      const P = n(c.I).mul(n(c.I)).mul(n(c.R));
      return quantityProblem({
        prompt: t(
          `A current of $${qty(n(c.I), "A")}$ flows through a $${qty(n(c.R), "Ω")}$ resistor. What is its power?`,
          `$${qty(n(c.I), "A")}$ 的电流通过 $${qty(n(c.R), "Ω")}$ 的电阻。它的电功率是多少？`,
        ),
        answer: P,
        unit: "W",
        mistakes: [{ value: n(c.I).mul(n(c.R)), why: t("That is the voltage; P = I²R.", "那是电压，P = I²R。") }],
        solution: withCheck(
          t(
            `$P = I^2 R = ${show(n(c.I))}^2 \\times ${c.R} = ${qty(P, "W")}$.`,
            `$P = I^2 R = ${show(n(c.I))}^2 \\times ${c.R} = ${qty(P, "W")}$。`,
          ),
          t(
            `$U = IR = ${show(n(c.I).mul(n(c.R)))}\\ \\mathrm{V}$ and $UI = ${show(P)}\\ \\mathrm{W}$. ✓`,
            `$U = IR = ${show(n(c.I).mul(n(c.R)))}\\ \\mathrm{V}$，$UI = ${show(P)}\\ \\mathrm{W}$。✓`,
          ),
        ),
      });
    }
    const I = n(c.P).div(n(c.U));
    return quantityProblem({
      prompt: t(
        `An appliance marked $${qty(n(c.U), "V")}$, $${qty(n(c.P), "W")}$ works normally. What current does it draw?`,
        `标有"$${qty(n(c.U), "V")}$ $${qty(n(c.P), "W")}$"的用电器正常工作。通过它的电流是多少？`,
      ),
      answer: I,
      unit: "A",
      mistakes: [{ value: n(c.P).mul(n(c.U)), why: t("I = P/U: divide.", "I = P/U，要除。") }],
      solution: withCheck(
        t(
          `$I = \\dfrac{P}{U} = \\dfrac{${c.P}}{${show(n(c.U))}} = ${qty(I, "A")}$.`,
          `$I = \\dfrac{P}{U} = \\dfrac{${c.P}}{${show(n(c.U))}} = ${qty(I, "A")}$。`,
        ),
        t(
          `$UI = ${show(n(c.U))} \\times ${show(I)} = ${c.P}\\ \\mathrm{W}$. ✓`,
          `$UI = ${show(n(c.U))} \\times ${show(I)} = ${c.P}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

const ratedCases = [
  { Ur: 220, Pr: 100, U: 110 },
  { Ur: 6, Pr: 3, U: 3 },
  { Ur: 12, Pr: 6, U: 6 },
  { Ur: 220, Pr: 40, U: 110 },
  { Ur: 6, Pr: 6, U: 3 },
  { Ur: 220, Pr: 1000, U: 110 },
  { Ur: 12, Pr: 24, U: 6 },
  { Ur: 220, Pr: 60, U: 110 },
  { Ur: 3, Pr: 0.9, U: 1.5 },
  { Ur: 220, Pr: 500, U: 110 },
  { Ur: 6, Pr: 1.8, U: 3 },
  { Ur: 12, Pr: 12, U: 6 },
] as const;

const ratedActual: KnowledgePointDef = {
  id: "rated-and-actual-power-middle",
  title: t("Rated and actual power", "额定功率和实际功率"),
  explanation: t(
    `An appliance's **rated voltage** is what it is designed for, and its **rated power** the power at that voltage: a lamp marked "220 V 100 W". At any other voltage its **actual power** differs.

Taking its resistance as fixed, find it from the rating, $R = \\dfrac{U_{\\text{rated}}^2}{P_{\\text{rated}}}$, then $P_{\\text{actual}} = \\dfrac{U^2}{R}$. Halving the voltage leaves a **quarter** of the power.

> **Watch out.** The power does not halve when the voltage halves: the current halves too.`,
    `用电器正常工作时的电压叫**额定电压**，在额定电压下的功率叫**额定功率**，如灯泡上标的"220 V 100 W"。电压不同时，它的**实际功率**也不同。

把电阻看作不变：先由铭牌求电阻 $R = \\dfrac{U_{\\text{额}}^2}{P_{\\text{额}}}$，再求 $P_{\\text{实}} = \\dfrac{U^2}{R}$。电压减半，功率变为原来的**四分之一**。

> **注意。** 电压减半时功率不是减半，因为电流也减半了。`,
  ),
  generate(rng) {
    const c = rng.cycle(ratedCases);
    const R = n(c.Ur * c.Ur).div(n(c.Pr));
    const P = n(c.U).mul(n(c.U)).div(R);
    return quantityProblem({
      prompt: t(
        `A lamp is marked "${c.Ur} V ${c.Pr} W". Assuming its resistance does not change, what is its actual power on $${qty(n(c.U), "V")}$?`,
        `一盏灯标有"${c.Ur} V ${c.Pr} W"。不考虑温度对电阻的影响，把它接在 $${qty(n(c.U), "V")}$ 的电路中，实际功率是多少？`,
      ),
      answer: P,
      unit: "W",
      mistakes: [
        {
          value: n(c.Pr).div(n(2)),
          why: t("Power goes as U²: half the voltage gives a quarter of the power.", "功率与 U² 成正比：电压减半，功率变为四分之一。"),
        },
        { value: n(c.Pr), why: t("The rated power holds only at the rated voltage.", "只有在额定电压下才是额定功率。") },
      ],
      solution: withCheck(
        t(
          `$R = \\dfrac{U_\\text{rated}^2}{P_\\text{rated}} = \\dfrac{${c.Ur}^2}{${c.Pr}} = ${show(R)}\\ \\Omega$, so $P = \\dfrac{U^2}{R} = \\dfrac{${show(n(c.U))}^2}{${show(R)}} = ${qty(P, "W")}$.`,
          `$R = \\dfrac{U_\\text{额}^2}{P_\\text{额}} = \\dfrac{${c.Ur}^2}{${c.Pr}} = ${show(R)}\\ \\Omega$，所以 $P = \\dfrac{U^2}{R} = \\dfrac{${show(n(c.U))}^2}{${show(R)}} = ${qty(P, "W")}$。`,
        ),
        t(
          `The voltage is half the rated value, so the power is a quarter: $\\tfrac{1}{4} \\times ${c.Pr} = ${show(P)}\\ \\mathrm{W}$. ✓`,
          `电压是额定电压的一半，功率是额定功率的四分之一：$\\tfrac{1}{4} \\times ${c.Pr} = ${show(P)}\\ \\mathrm{W}$。✓`,
        ),
      ),
    });
  },
};

const brightBank: readonly Situation[] = [
  {
    q: t(
      "Lamps marked 220 V 40 W and 220 V 100 W both work normally. Which is brighter?",
      '"220 V 40 W"和"220 V 100 W"的两盏灯都正常发光。哪盏更亮？',
    ),
    a: t("The 100 W lamp", "100 W 的灯"),
    wrong: [
      {
        text: t("The 40 W lamp", "40 W 的灯"),
        why: t("Working normally, each gives its rated power.", "正常发光时实际功率等于额定功率。"),
      },
      { text: t("Equally bright", "一样亮"), why: t("Their powers differ.", "它们的功率不同。") },
    ],
    reason: t(
      "Brightness follows actual power; working normally that is the rated power: **the 100 W lamp**.",
      "亮度由实际功率决定，正常发光时等于额定功率：**100 W 的灯**。",
    ),
  },
  {
    q: t(
      "Lamps marked 220 V 40 W and 220 V 100 W are joined in series on 220 V. Which is brighter?",
      '"220 V 40 W"和"220 V 100 W"的两盏灯串联接在 220 V 电路中。哪盏更亮？',
    ),
    a: t("The 40 W lamp", "40 W 的灯"),
    wrong: [
      {
        text: t("The 100 W lamp", "100 W 的灯"),
        why: t("In series, P = I²R: the larger resistance takes more power.", "串联时 P = I²R，电阻大的功率大。"),
      },
      { text: t("Equally bright", "一样亮"), why: t("Their resistances differ.", "它们的电阻不同。") },
    ],
    reason: t(
      "The 40 W lamp has the larger resistance ($U^2/P$), and in series the same current gives it more power: **the 40 W lamp**.",
      "40 W 的灯电阻较大（$U^2/P$），串联时电流相同，它的实际功率大：**40 W 的灯**。",
    ),
  },
  {
    q: t(
      "Lamps marked 6 V 3 W and 6 V 6 W are joined in parallel on 6 V. Which is brighter?",
      '"6 V 3 W"和"6 V 6 W"的两盏灯并联接在 6 V 电路中。哪盏更亮？',
    ),
    a: t("The 6 W lamp", "6 W 的灯"),
    wrong: [
      {
        text: t("The 3 W lamp", "3 W 的灯"),
        why: t("Each has its rated voltage, so its rated power.", "各自都在额定电压下，功率等于额定功率。"),
      },
      { text: t("Equally bright", "一样亮"), why: t("Their powers differ.", "它们的功率不同。") },
    ],
    reason: t("In parallel on their rated voltage both work normally: **the 6 W lamp**.", "并联在额定电压下，都正常发光：**6 W 的灯**。"),
  },
  {
    q: t("What decides how bright a lamp is?", "灯泡的亮度由什么决定？"),
    a: t("Its actual power", "实际功率"),
    wrong: [
      { text: t("Its rated power", "额定功率"), why: t("The rating holds only at the rated voltage.", "铭牌只说明额定电压下的情况。") },
      {
        text: t("The current through it alone", "只由电流决定"),
        why: t("Two lamps with the same current can glow differently.", "电流相同的两灯亮度可以不同。"),
      },
    ],
    reason: t(
      "The more electrical energy turned into light each second, the brighter: **its actual power**.",
      "每秒转化的电能越多越亮：**实际功率**。",
    ),
  },
  {
    q: t("A 220 V 100 W lamp is connected to 110 V. How does it glow?", '"220 V 100 W"的灯接在 110 V 电路中，发光情况怎样？'),
    a: t("Dimmer than normal, at 25 W", "比正常发光暗，实际功率 25 W"),
    wrong: [
      { text: t("Normally, at 100 W", "正常发光，100 W"), why: t("It is below its rated voltage.", "电压低于额定电压。") },
      {
        text: t("Dimmer, at 50 W", "较暗，50 W"),
        why: t("P goes as U²: a quarter, not a half.", "P 与 U² 成正比：是四分之一，不是一半。"),
      },
    ],
    reason: t(
      "$P = U^2/R$: half the voltage, a quarter of the power: **dimmer than normal, at 25 W**.",
      "$P = U^2/R$，电压减半，功率变为四分之一：**比正常发光暗，实际功率 25 W**。",
    ),
  },
  {
    q: t("Which of these lamps has the largest resistance?", "下列灯泡中，电阻最大的是？"),
    a: t("220 V 25 W", "220 V 25 W"),
    wrong: [
      {
        text: t("220 V 100 W", "220 V 100 W"),
        why: t("At the same voltage, larger power means smaller resistance.", "额定电压相同时，功率越大电阻越小。"),
      },
      { text: t("220 V 60 W", "220 V 60 W"), why: t("25 W gives a larger U²/P.", "25 W 的 U²/P 更大。") },
    ],
    reason: t(
      "$R = U^2/P$ with $U$ the same: smallest power, largest resistance: **220 V 25 W**.",
      "$R = U^2/P$，$U$ 相同时功率越小电阻越大：**220 V 25 W**。",
    ),
  },
  {
    q: t(
      "A lamp's filament burns thin with age. At the same voltage, how does it glow?",
      "灯丝用久后变细。在同样的电压下，灯泡亮度怎样变化？",
    ),
    a: t("Dimmer, as its resistance grows", "变暗，因为电阻变大"),
    wrong: [
      {
        text: t("Brighter, as its resistance grows", "变亮，因为电阻变大"),
        why: t("P = U²/R falls as R grows.", "R 变大时 P = U²/R 变小。"),
      },
      { text: t("The same", "不变"), why: t("Its resistance has changed.", "电阻变了。") },
    ],
    reason: t(
      "A thinner wire resists more, and $P = U^2/R$ falls: **dimmer, as its resistance grows**.",
      "灯丝变细电阻变大，$P = U^2/R$ 变小：**变暗，因为电阻变大**。",
    ),
  },
  {
    q: t(
      "A lamp's broken filament is hooked back together, a little shorter. At the same voltage, how does it glow?",
      "灯丝断了后搭接起来，比原来短一些。在同样的电压下，灯泡亮度怎样变化？",
    ),
    a: t("Brighter, as its resistance is smaller", "变亮，因为电阻变小"),
    wrong: [
      {
        text: t("Dimmer, as its resistance is smaller", "变暗，因为电阻变小"),
        why: t("Smaller R gives larger U²/R.", "R 变小时 U²/R 变大。"),
      },
      { text: t("The same", "不变"), why: t("Its length, and so its resistance, has changed.", "长度变了，电阻也变了。") },
    ],
    reason: t(
      "Shorter wire, less resistance, more power: **brighter, as its resistance is smaller**.",
      "灯丝变短电阻变小，功率变大：**变亮，因为电阻变小**。",
    ),
  },
  {
    q: t(
      "A 6 V 3 W lamp and a 6 V 6 W lamp are in series on 6 V. Is either working normally?",
      '"6 V 3 W"和"6 V 6 W"的两盏灯串联接在 6 V 电路中。有灯能正常发光吗？',
    ),
    a: t("Neither", "都不能"),
    wrong: [
      { text: t("The 6 W lamp", "6 W 的灯"), why: t("In series the 6 V is shared; neither gets 6 V.", "串联分压，两灯都得不到 6 V。") },
      { text: t("The 3 W lamp", "3 W 的灯"), why: t("It gets more than half, but less than 6 V.", "它分得的电压超过一半但不到 6 V。") },
    ],
    reason: t(
      "Each needs 6 V to work normally, but in series they share 6 V: **neither**.",
      "正常发光都需要 6 V，串联时它们分享 6 V：**都不能**。",
    ),
  },
  {
    q: t("What does 'rated power' mean?", "额定功率是指？"),
    a: t("The power when working at the rated voltage", "用电器在额定电压下工作时的功率"),
    wrong: [
      {
        text: t("The largest power it can ever have", "用电器可能达到的最大功率"),
        why: t("Above the rated voltage the power can be larger, at risk of damage.", "高于额定电压时功率可以更大，但可能损坏。"),
      },
      { text: t("Its power at any voltage", "任意电压下的功率"), why: t("The actual power changes with voltage.", "实际功率随电压变化。") },
    ],
    reason: t(
      "It is defined by the rated voltage: **the power when working at the rated voltage**.",
      "它由额定电压定义：**用电器在额定电压下工作时的功率**。",
    ),
  },
];

const brighterLamp = bank(
  "which-lamp-is-brighter",
  t("Which lamp is brighter?", "哪盏灯更亮"),
  t(
    `A lamp's brightness follows its **actual power**, not its rating.

- Each working normally: the one with the larger **rated** power is brighter.
- In **series** (same current), $P = I^2 R$: the one with the **larger resistance** is brighter, which, at the same rated voltage, is the one with the **smaller** rated power.
- In **parallel** (same voltage), $P = U^2/R$: the one with the **smaller resistance** is brighter.

From a rating, $R = \\dfrac{U_\\text{rated}^2}{P_\\text{rated}}$.

> **Watch out.** In series a "40 W" lamp outshines a "100 W" lamp.`,
    `灯泡的亮度由**实际功率**决定，而不是额定功率。

- 都正常发光时：**额定**功率大的更亮。
- **串联**（电流相同）时，$P = I^2 R$：**电阻大**的更亮；额定电压相同时，就是额定功率**小**的那盏。
- **并联**（电压相同）时，$P = U^2/R$：**电阻小**的更亮。

由铭牌求电阻：$R = \\dfrac{U_\\text{额}^2}{P_\\text{额}}$。

> **注意。** 串联时"40 W"的灯反而比"100 W"的灯亮。`,
  ),
  brightBank,
  t("Find each lamp's resistance or voltage, then compare actual powers.", "先求各灯的电阻或电压，再比较实际功率。"),
);

/** electricalPowerMiddle teaches electrical power, rated and actual power, and comparing the brightness of lamps. */
export const electricalPowerMiddle: TopicDef = {
  id: "electrical-power-middle",
  title: t("Electrical Power", "电功率"),
  summary: t(
    "Calculate electrical power with P = UI, U²/R and I²R, find actual power from a rating, and say which of two lamps is brighter.",
    "用 P = UI、U²/R、I²R 计算电功率，由铭牌求实际功率，判断两灯哪盏更亮。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-energy-middle", "ohms-law-in-circuits-middle"],
  encompasses: [{ topic: "electrical-energy-middle", weight: 0.2 }],
  intro: t(
    `A kettle and a phone charger may use the same energy, but the kettle does it in minutes and the charger over hours. **Electrical power** says how fast energy is used.

Every appliance carries a rating like "220 V 1500 W": the voltage it is built for and its power at that voltage. On a different voltage it behaves differently, which is why lamps dim when the supply sags.

In this lesson we calculate power, find the actual power from a rating, and decide which lamp glows brighter.`,
    `电水壶和手机充电器消耗的电能可能一样多，但电水壶几分钟就用完，充电器要几个小时。**电功率**表示消耗电能的快慢。

每个用电器都有铭牌，如"220 V 1500 W"：它设计的工作电压和在这个电压下的功率。电压不同，它的表现也不同，所以电压降低时电灯会变暗。

这节课计算电功率，由铭牌求实际功率，并判断哪盏灯更亮。`,
  ),
  knowledgePoints: [powerCalc, ratedActual, brighterLamp],
};

// Measuring the power of a small lamp

const lampDialCases = [
  { v: 25, a: 15, rated: true },
  { v: 20, a: 13, rated: false },
  { v: 25, a: 14, rated: true },
  { v: 15, a: 11, rated: false },
  { v: 25, a: 16, rated: true },
  { v: 10, a: 8, rated: false },
  { v: 25, a: 12, rated: true },
  { v: 28, a: 16, rated: false },
  { v: 25, a: 13, rated: true },
  { v: 18, a: 12, rated: false },
  { v: 25, a: 11, rated: true },
  { v: 22, a: 14, rated: false },
] as const;

const lampPowerFromDials: KnowledgePointDef = {
  id: "lamp-power-from-meter-readings",
  title: t("Lamp power from the meters' readings", "由电表示数求小灯泡的功率"),
  explanation: t(
    `To measure a small lamp's power, wire it as for measuring resistance: voltmeter across the lamp, ammeter in series, a rheostat to set the voltage. Read both meters and multiply:

$$P = UI.$$

Set the voltmeter to the **rated voltage** (2.5 V for the usual lamp) and the product is the **rated power**. At other voltages it is the actual power at that voltage.

> **Watch out.** Read each dial on the range wired: 0–3 V in steps of 0.1 V, 0–0.6 A in steps of 0.02 A.`,
    `测小灯泡电功率的电路与伏安法测电阻相同：电压表与灯并联，电流表串联，用滑动变阻器调节电压。读出两表示数相乘：

$$P = UI。$$

把电压表示数调到**额定电压**（常用小灯泡为 2.5 V），得到的就是**额定功率**；其他电压下得到的是该电压下的实际功率。

> **注意。** 按所接量程读数：0～3 V 分度值 0.1 V，0～0.6 A 分度值 0.02 A。`,
  ),
  generate(rng) {
    const c = rng.cycle(lampDialCases);
    const U = n(meterReading("V", "small", c.v));
    const I = n(meterReading("A", "small", c.a));
    const P = U.mul(I);
    return {
      ...quantityProblem({
        prompt: c.rated
          ? t(
              `A small lamp is rated 2.5 V. Adjusting the rheostat until it works normally, the voltmeter (left) and ammeter (right), both on their small ranges, read as in the figure. What is the lamp's rated power?`,
              `小灯泡的额定电压为 2.5 V。调节滑动变阻器使它正常发光时，电压表（左）和电流表（右）都接小量程，示数如图。小灯泡的额定功率是多少？`,
            )
          : t(
              `A small lamp rated 2.5 V is tested. With the voltmeter (left) and ammeter (right) on their small ranges reading as in the figure, what is the lamp's actual power?`,
              `测额定电压为 2.5 V 的小灯泡的功率。电压表（左）和电流表（右）都接小量程，示数如图。此时小灯泡的实际功率是多少？`,
            ),
        answer: P,
        unit: "W",
        mistakes: [
          { value: U.div(I), why: t("That is the resistance; P = UI.", "那是电阻，P = UI。") },
          {
            value: n(meterReading("V", "large", c.v)).mul(n(meterReading("A", "large", c.a))),
            why: t("Both meters are on their small ranges.", "两表都接小量程。"),
          },
        ],
        solution: withCheck(
          t(
            `$U = ${c.v} \\times 0.1 = ${qty(U, "V")}$, $I = ${c.a} \\times 0.02 = ${qty(I, "A")}$, so $P = UI = ${show(U)} \\times ${show(I)} = ${qty(P, "W")}$.`,
            `$U = ${c.v} \\times 0.1 = ${qty(U, "V")}$，$I = ${c.a} \\times 0.02 = ${qty(I, "A")}$，所以 $P = UI = ${show(U)} \\times ${show(I)} = ${qty(P, "W")}$。`,
          ),
          t(
            `${c.rated ? "The voltmeter reads 2.5 V, the rated voltage, so this is the rated power." : `The voltmeter reads ${show(U)} V, not 2.5 V, so this is not the rated power.`} ✓`,
            `${c.rated ? "电压表示数为 2.5 V，等于额定电压，所以是额定功率。" : `电压表示数为 ${show(U)} V，不是 2.5 V，所以不是额定功率。`}✓`,
          ),
        ),
      }),
      figure: fig(
        meterDials([
          { kind: "V", divisions: c.v, range: "small" },
          { kind: "A", divisions: c.a, range: "small" },
        ]),
        `A voltmeter on 0–3 V, its needle ${c.v} divisions from zero, and an ammeter on 0–0.6 A, its needle ${c.a} divisions from zero.`,
        `电压表接 0～3 V，指针偏过 ${c.v} 小格；电流表接 0～0.6 A，指针偏过 ${c.a} 小格。`,
      ),
    };
  },
};

const curveCases = [
  { U: 2.5, I: 0.3, ask: 2.5, Ia: 0.3 },
  { U: 2.5, I: 0.25, ask: 1.5, Ia: 0.2 },
  { U: 2.5, I: 0.2, ask: 2.5, Ia: 0.2 },
  { U: 3, I: 0.3, ask: 1.5, Ia: 0.2 },
  { U: 2.5, I: 0.35, ask: 2.5, Ia: 0.35 },
  { U: 2, I: 0.25, ask: 1, Ia: 0.15 },
  { U: 3, I: 0.25, ask: 3, Ia: 0.25 },
  { U: 2.5, I: 0.3, ask: 1, Ia: 0.15 },
  { U: 2, I: 0.3, ask: 2, Ia: 0.3 },
  { U: 3, I: 0.35, ask: 2, Ia: 0.3 },
  { U: 2.5, I: 0.25, ask: 2.5, Ia: 0.25 },
  { U: 2.5, I: 0.2, ask: 1.5, Ia: 0.15 },
] as const;

/** lampCurve gives the current at voltage u of a lamp whose curve passes through (U, I) and (ask, Ia), bending toward the U axis. */
const lampCurve = (U: number, I: number, ask: number, Ia: number) => {
  const p = ask === U ? 0.6 : Math.log(I / Ia) / Math.log(U / ask);
  return (u: number) => I * (u / U) ** p;
};

const lampCurveKP: KnowledgePointDef = {
  id: "lamp-power-from-an-i-u-curve",
  title: t("Lamp power from its I–U curve", "由小灯泡的 I-U 图像求功率"),
  explanation: t(
    `A lamp's I–U graph is a **curve**: as it heats, its resistance grows, so the current rises ever more slowly.

To find its power at a given voltage, read the current at that voltage on the curve and multiply: $P = UI$. At the **rated voltage** this gives the **rated power**.

> **Watch out.** Read the current from the curve at the voltage asked. Do not scale the rated power by the voltage: the lamp's resistance is not fixed.`,
    `小灯泡的 I-U 图像是一条**曲线**：灯丝温度升高，电阻变大，电流增加得越来越慢。

求某电压下的功率：在曲线上读出该电压对应的电流，相乘：$P = UI$。在**额定电压**下得到的就是**额定功率**。

> **注意。** 要在曲线上读出所问电压下的电流。不能按比例由额定功率推算，因为灯丝电阻不是定值。`,
  ),
  generate(rng) {
    const c = rng.cycle(curveCases);
    const f = lampCurve(c.U, c.I, c.ask, c.Ia);
    const I = c.Ia;
    const curve: [number, number][] = [];
    for (let k = 0; k <= 30; k++) curve.push([k / 10, Math.min(f(k / 10), 0.4)]);
    const P = n(c.ask).mul(n(I));
    const rated = c.ask === c.U;
    return {
      ...quantityProblem({
        prompt: rated
          ? t(
              `The graph shows the current against voltage for a small lamp rated ${c.U} V. What is its rated power?`,
              `图像是额定电压为 ${c.U} V 的小灯泡的电流随电压变化的关系。它的额定功率是多少？`,
            )
          : t(
              `The graph shows the current against voltage for a small lamp rated ${c.U} V. What is its power on $${qty(n(c.ask), "V")}$?`,
              `图像是额定电压为 ${c.U} V 的小灯泡的电流随电压变化的关系。它两端电压为 $${qty(n(c.ask), "V")}$ 时的实际功率是多少？`,
            ),
        answer: P,
        unit: "W",
        mistakes: rated
          ? [{ value: n(c.ask).div(n(I)), why: t("That is the resistance; P = UI.", "那是电阻，P = UI。") }]
          : [
              {
                value: n(c.U).mul(n(c.I)).mul(n(c.ask)).div(n(c.U)),
                why: t(
                  "Read the current at this voltage on the curve; the lamp's resistance changes.",
                  "要在曲线上读该电压下的电流，灯丝电阻会变。",
                ),
              },
              { value: n(c.U).mul(n(c.I)), why: t("That is the rated power, at the rated voltage.", "那是额定电压下的额定功率。") },
            ],
        solution: withCheck(
          t(
            `At $U = ${show(n(c.ask))}\\ \\mathrm{V}$ the curve gives $I = ${show(n(I))}\\ \\mathrm{A}$, so $P = UI = ${show(n(c.ask))} \\times ${show(n(I))} = ${qty(P, "W")}$.`,
            `$U = ${show(n(c.ask))}\\ \\mathrm{V}$ 时由曲线读出 $I = ${show(n(I))}\\ \\mathrm{A}$，所以 $P = UI = ${show(n(c.ask))} \\times ${show(n(I))} = ${qty(P, "W")}$。`,
          ),
          t(`The point lies on the dashed guide lines in the graph. ✓`, `该点正落在图中的虚线上。✓`),
        ),
      }),
      figure: fig(
        graph({ xMax: 3, xStep: 0.5, yMin: 0, yMax: 0.4, yStep: 0.05, xName: "U/V", yName: "I/A", xLabelEvery: 1, yLabelEvery: 1 }, [
          { kind: "line", points: curve, accent: true },
          { kind: "guide", at: [c.ask, I] },
        ]),
        `A curve of current against voltage for a lamp, bending toward the voltage axis; dashed guides mark U = ${show(n(c.ask))} V, I = ${show(n(I))} A.`,
        `小灯泡的 I-U 曲线，向电压轴弯曲；虚线标出 U = ${show(n(c.ask))} V、I = ${show(n(I))} A 的点。`,
      ),
    };
  },
};

const lampExpBank: readonly Situation[] = [
  {
    q: t("To measure a small lamp's rated power, what must be done before reading the meters?", "测小灯泡的额定功率时，读数前必须怎样做？"),
    a: t("Adjust the rheostat until the voltmeter shows the rated voltage", "调节滑动变阻器，使电压表示数等于额定电压"),
    wrong: [
      {
        text: t("Adjust until the ammeter reads 0.3 A", "调到电流表示数为 0.3 A"),
        why: t("The rating is given by its voltage.", "额定状态由额定电压确定。"),
      },
      {
        text: t("Nothing; read at once", "什么都不用做，直接读"),
        why: t("The voltage may not be the rated one.", "电压不一定是额定电压。"),
      },
    ],
    reason: t(
      "Rated power is the power at the rated voltage: **adjust the rheostat until the voltmeter shows the rated voltage**.",
      "额定功率是额定电压下的功率：**调节滑动变阻器，使电压表示数等于额定电压**。",
    ),
  },
  {
    q: t("Why is it wrong to average the lamp's power at different voltages?", "为什么不能把不同电压下小灯泡的功率求平均值？"),
    a: t("The power really differs at each voltage", "不同电压下的功率本来就不同"),
    wrong: [
      {
        text: t("Averaging would reduce the error", "求平均可以减小误差"),
        why: t("These are not repeats of one quantity.", "它们不是同一个量的重复测量。"),
      },
      {
        text: t("Because the ammeter is not accurate", "因为电流表不准"),
        why: t("The reason is physical, not about the meter.", "原因在物理上，与电表无关。"),
      },
    ],
    reason: t(
      "Each voltage gives its own actual power, so their average means nothing: **the power really differs at each voltage**.",
      "每个电压对应各自的实际功率，求平均没有意义：**不同电压下的功率本来就不同**。",
    ),
  },
  {
    q: t(
      "A 2.5 V lamp is measured with the voltmeter on 0–3 V. Why that range?",
      "测 2.5 V 小灯泡的功率时，电压表选 0～3 V 量程。为什么？",
    ),
    a: t("It covers 2.5 V and reads more finely", "它能测到 2.5 V，且读数更精确"),
    wrong: [
      {
        text: t("A smaller range protects the lamp", "小量程能保护灯泡"),
        why: t("The meter's range does not change the lamp's voltage.", "电表量程不改变灯两端电压。"),
      },
      { text: t("0–15 V cannot reach 2.5 V", "0～15 V 测不到 2.5 V"), why: t("It can, but less precisely.", "能测，但不够精确。") },
    ],
    reason: t(
      "Its divisions are 0.1 V instead of 0.5 V: **it covers 2.5 V and reads more finely**.",
      "分度值是 0.1 V 而不是 0.5 V：**它能测到 2.5 V，且读数更精确**。",
    ),
  },
  {
    q: t("When the voltage across the lamp is above its rated voltage, how does it glow?", "小灯泡两端电压高于额定电压时，发光情况怎样？"),
    a: t("Brighter than normal, and it may burn out", "比正常发光亮，可能被烧坏"),
    wrong: [
      { text: t("Normally", "正常发光"), why: t("Only at the rated voltage.", "只有在额定电压下才正常发光。") },
      { text: t("Dimmer than normal", "比正常发光暗"), why: t("More voltage, more power.", "电压越大功率越大。") },
    ],
    reason: t(
      "Its actual power exceeds the rated power: **brighter than normal, and it may burn out**.",
      "实际功率大于额定功率：**比正常发光亮，可能被烧坏**。",
    ),
  },
  {
    q: t(
      "The voltmeter reads 2.0 V for a 2.5 V lamp. Which way should the rheostat change?",
      "测 2.5 V 小灯泡的功率时，电压表示数为 2.0 V。滑动变阻器的阻值应怎样改变？",
    ),
    a: t("Decrease its resistance", "减小接入的阻值"),
    wrong: [
      {
        text: t("Increase its resistance", "增大接入的阻值"),
        why: t("That would lower the lamp's voltage further.", "那样灯两端电压更低。"),
      },
      { text: t("Leave it", "不变"), why: t("The lamp needs 2.5 V.", "需要 2.5 V。") },
    ],
    reason: t(
      "Less resistance in the rheostat, more current, more voltage across the lamp: **decrease its resistance**.",
      "变阻器阻值变小，电流变大，灯两端电压变大：**减小接入的阻值**。",
    ),
  },
  {
    q: t(
      "The voltmeter reads 2.8 V for a 2.5 V lamp. Which way should the rheostat change?",
      "测 2.5 V 小灯泡的功率时，电压表示数为 2.8 V。滑动变阻器的阻值应怎样改变？",
    ),
    a: t("Increase its resistance", "增大接入的阻值"),
    wrong: [
      {
        text: t("Decrease its resistance", "减小接入的阻值"),
        why: t("That would raise the lamp's voltage further.", "那样灯两端电压更高。"),
      },
      { text: t("Leave it", "不变"), why: t("The lamp needs 2.5 V.", "需要 2.5 V。") },
    ],
    reason: t(
      "The rheostat must take a larger share of the voltage: **increase its resistance**.",
      "变阻器要分得更多电压：**增大接入的阻值**。",
    ),
  },
  {
    q: t("What is the principle of measuring a small lamp's power?", "测小灯泡电功率的原理是什么？"),
    a: t("$P = UI$", "$P = UI$"),
    wrong: [
      { text: t("$R = U/I$", "$R = U/I$"), why: t("That measures resistance.", "那是测电阻的原理。") },
      { text: t("$W = Pt$", "$W = Pt$"), why: t("No time is measured.", "实验中不测时间。") },
    ],
    reason: t("Measure U and I and multiply: **$P = UI$**.", "测出 U 和 I 相乘：**$P = UI$**。"),
  },
  {
    q: t("In the experiment, the lamp's brightness is found to depend on...", "实验发现，小灯泡的亮度取决于……"),
    a: t("Its actual power", "它的实际功率"),
    wrong: [
      {
        text: t("Its rated power", "它的额定功率"),
        why: t("The same lamp glows differently at different voltages.", "同一盏灯在不同电压下亮度不同。"),
      },
      {
        text: t("The rheostat's resistance alone", "只取决于变阻器的阻值"),
        why: t("That acts only through the lamp's power.", "它只是通过改变灯的功率起作用。"),
      },
    ],
    reason: t("The larger the actual power, the brighter: **its actual power**.", "实际功率越大越亮：**它的实际功率**。"),
  },
  {
    q: t(
      "With the rheostat at its smallest, a 3.8 V lamp still cannot reach 3.8 V on a 3 V battery. What should be changed?",
      "用 3 V 电源测 3.8 V 小灯泡的功率，变阻器调到最小时灯两端电压仍达不到 3.8 V。应怎样改？",
    ),
    a: t("Use a source of higher voltage", "换用电压更高的电源"),
    wrong: [
      {
        text: t("Use a rheostat with a larger maximum", "换用最大阻值更大的变阻器"),
        why: t("That can only lower the lamp's voltage.", "那只能使灯两端电压更低。"),
      },
      { text: t("Swap the meters", "交换两表位置"), why: t("The source is simply too weak.", "问题在电源电压太低。") },
    ],
    reason: t(
      "No rheostat can raise the voltage above the source's: **use a source of higher voltage**.",
      "变阻器不能使电压超过电源电压：**换用电压更高的电源**。",
    ),
  },
  {
    q: t(
      "To measure a 3.8 V lamp with a 0–3 V voltmeter on a 6 V source, where can the voltmeter go?",
      "电源电压 6 V，用 0～3 V 的电压表测 3.8 V 小灯泡的额定功率，电压表可以接在哪里？",
    ),
    a: t("Across the rheostat, set to read 2.2 V", "并联在变阻器两端，调到示数为 2.2 V"),
    wrong: [
      { text: t("Across the lamp, set to 3.8 V", "并联在灯两端，调到 3.8 V"), why: t("3.8 V is beyond its range.", "3.8 V 超过了量程。") },
      { text: t("In series with the lamp", "与灯串联"), why: t("A voltmeter goes across a part.", "电压表要并联。") },
    ],
    reason: t(
      "$6 - 3.8 = 2.2\\ \\mathrm{V}$ across the rheostat means 3.8 V across the lamp: **across the rheostat, set to read 2.2 V**.",
      "变阻器两端为 $6 - 3.8 = 2.2\\ \\mathrm{V}$ 时，灯两端正好 3.8 V：**并联在变阻器两端，调到示数为 2.2 V**。",
    ),
  },
];

const lampExperiment = bank(
  "the-lamp-power-experiment",
  t("The lamp power experiment", "测量小灯泡电功率的实验"),
  t(
    `To measure a small lamp's power:

1. Wire the lamp, ammeter, rheostat and switch in series with the source, the voltmeter across the lamp. Switch open, slider at its largest resistance.
2. Adjust the rheostat until the voltmeter shows the **rated voltage**; read the ammeter; $P_\\text{rated} = U_\\text{rated} I$.
3. Also take readings a little below and a little above the rated voltage (not more than 1.2 times it), noting the brightness.

The results show that **brightness follows actual power**. Do not average the powers: each voltage has its own.

> **Watch out.** If the voltmeter reads below the rated voltage, **decrease** the rheostat's resistance; above, **increase** it.`,
    `测小灯泡电功率的步骤：

1. 灯泡、电流表、滑动变阻器、开关与电源串联，电压表与灯并联。开关断开，滑片置于阻值最大处。
2. 调节滑动变阻器，使电压表示数等于**额定电压**，读出电流表示数，$P_\\text{额} = U_\\text{额} I$。
3. 再测略低于和略高于额定电压（不超过额定电压的 1.2 倍）时的数据，观察亮度。

结果表明**亮度由实际功率决定**。不能求功率的平均值：每个电压下的功率各不相同。

> **注意。** 电压表示数低于额定电压时，**减小**变阻器阻值；高于时，**增大**阻值。`,
  ),
  lampExpBank,
  t("Rated power needs the rated voltage; each voltage has its own power.", "额定功率要在额定电压下测；每个电压对应各自的功率。"),
);

/** measuringLampPowerMiddle teaches measuring a small lamp's power with a voltmeter and an ammeter. */
export const measuringLampPowerMiddle: TopicDef = {
  id: "measuring-lamp-power-middle",
  title: t("Measuring the Power of a Small Lamp", "测量小灯泡的电功率"),
  summary: t(
    "Find a small lamp's rated and actual power from the meters' readings and from its I–U curve, and explain the steps of the experiment.",
    "由电表示数和 I-U 图像求小灯泡的额定功率和实际功率，说明实验步骤。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power-middle", "measuring-resistance-middle"],
  encompasses: [],
  intro: t(
    `A small lamp's rating says "2.5 V", but often not its power. We can measure it with the same circuit we used for resistance: set the voltage, read the current, and multiply.

Measuring at several voltages also shows how a lamp's brightness follows its actual power, and why its I–U graph bends.

In this lesson we work out a lamp's power from meter readings and from its curve, and learn the steps of the experiment.`,
    `小灯泡上常常只标着"2.5 V"，没有标功率。用测电阻的电路就能测出它：调好电压，读出电流，相乘即可。

在几个不同电压下测量，还能看出灯的亮度怎样随实际功率变化，以及它的 I-U 图像为什么是弯曲的。

这节课由电表示数和曲线求小灯泡的功率，并掌握实验的步骤。`,
  ),
  knowledgePoints: [lampPowerFromDials, lampCurveKP, lampExperiment],
};

// Joule's law

const jouleCases = [
  { I: 2, R: 10, t: 60, min: false },
  { I: 0.5, R: 20, t: 5, min: true },
  { I: 3, R: 4, t: 100, min: false },
  { I: 0.2, R: 50, t: 10, min: true },
  { I: 1, R: 44, t: 2, min: true },
  { I: 5, R: 2, t: 30, min: false },
  { I: 0.4, R: 25, t: 1, min: true },
  { I: 4, R: 55, t: 10, min: false },
  { I: 1.5, R: 8, t: 3, min: true },
  { I: 0.3, R: 100, t: 200, min: false },
  { I: 2.5, R: 16, t: 4, min: true },
  { I: 10, R: 22, t: 50, min: false },
] as const;

const jouleCalc: KnowledgePointDef = {
  id: "heat-from-joules-law",
  title: t("Heat from Joule's law", "用焦耳定律计算电热"),
  explanation: t(
    `**Joule's law**: the heat produced by a current in a conductor is proportional to the **square** of the current, to the resistance and to the time:

$$Q = I^2 R t.$$

A $10\\ \\Omega$ wire carrying $2\\ \\mathrm{A}$ for $60\\ \\mathrm{s}$ gives $2^2 \\times 10 \\times 60 = 2400\\ \\mathrm{J}$.

For a heater, where all the electrical energy becomes heat, $Q = W = UIt = \\dfrac{U^2}{R}t$ too.

> **Watch out.** Square the current, and use seconds.`,
    `**焦耳定律**：电流通过导体产生的热量跟电流的**二次方**成正比，跟导体的电阻成正比，跟通电时间成正比：

$$Q = I^2 R t。$$

$10\\ \\Omega$ 的电阻丝通过 $2\\ \\mathrm{A}$ 电流 $60\\ \\mathrm{s}$，产生热量 $2^2 \\times 10 \\times 60 = 2400\\ \\mathrm{J}$。

对电热器，电能全部转化为内能，也有 $Q = W = UIt = \\dfrac{U^2}{R}t$。

> **注意。** 电流要平方，时间用秒。`,
  ),
  generate(rng) {
    const c = rng.cycle(jouleCases);
    const s = c.min ? c.t * 60 : c.t;
    const Q = n(c.I).mul(n(c.I)).mul(n(c.R)).mul(n(s));
    return quantityProblem({
      prompt: t(
        `A current of $${qty(n(c.I), "A")}$ flows through a $${qty(n(c.R), "Ω")}$ heating wire for ${c.t} ${c.min ? "min" : "s"}. How much heat is produced?`,
        `$${qty(n(c.I), "A")}$ 的电流通过 $${qty(n(c.R), "Ω")}$ 的电阻丝 ${c.t} ${c.min ? "min" : "s"}，产生多少热量？`,
      ),
      answer: Q,
      unit: "J",
      mistakes: [
        { value: n(c.I).mul(n(c.R)).mul(n(s)), why: t("Square the current: Q = I²Rt.", "电流要平方：Q = I²Rt。") },
        ...(c.min ? [{ value: n(c.I).mul(n(c.I)).mul(n(c.R)).mul(n(c.t)), why: t("Change minutes to seconds.", "分钟要化成秒。") }] : []),
      ],
      solution: withCheck(
        t(
          `${c.min ? `$t = ${c.t} \\times 60 = ${s}\\ \\mathrm{s}$. ` : ""}$Q = I^2 R t = ${show(n(c.I))}^2 \\times ${c.R} \\times ${s} = ${qty(Q, "J")}$.`,
          `${c.min ? `$t = ${c.t} \\times 60 = ${s}\\ \\mathrm{s}$。` : ""}$Q = I^2 R t = ${show(n(c.I))}^2 \\times ${c.R} \\times ${s} = ${qty(Q, "J")}$。`,
        ),
        t(
          `$U = IR = ${show(n(c.I).mul(n(c.R)))}\\ \\mathrm{V}$ and $UIt$ gives the same $${show(Q)}\\ \\mathrm{J}$, as it should for a heater. ✓`,
          `$U = IR = ${show(n(c.I).mul(n(c.R)))}\\ \\mathrm{V}$，$UIt$ 也得 $${show(Q)}\\ \\mathrm{J}$，对电热器两者相等。✓`,
        ),
      ),
    });
  },
};

const heatBank: readonly Situation[] = [
  {
    q: t(
      "An electric stove's heating wire glows red hot, but the wire leading to it barely warms. Why?",
      "电炉丝热得发红，而与它相连的导线却几乎不热。为什么？",
    ),
    a: t("The same current flows in both, but the heating wire has much more resistance", "两者电流相同，电炉丝电阻比导线大得多"),
    wrong: [
      {
        text: t("More current flows in the heating wire", "电炉丝中的电流更大"),
        why: t("They are in series: the current is the same.", "它们串联，电流相同。"),
      },
      {
        text: t("The lead is a poor conductor of heat", "导线不善于传热"),
        why: t("The heat is made in each wire by the current.", "热是电流在各自导线中产生的。"),
      },
    ],
    reason: t(
      "$Q = I^2Rt$ with $I$ and $t$ the same: **the same current flows in both, but the heating wire has much more resistance**.",
      "$Q = I^2Rt$，$I$、$t$ 相同：**两者电流相同，电炉丝电阻比导线大得多**。",
    ),
  },
  {
    q: t(
      "If the current through a resistor doubles, the heat in the same time becomes...",
      "通过电阻的电流加倍，相同时间内产生的热量变为原来的……",
    ),
    a: t("4 times", "4 倍"),
    wrong: [
      { text: t("2 times", "2 倍"), why: t("Heat goes as the square of the current.", "热量与电流的平方成正比。") },
      { text: t("Half", "一半"), why: t("More current, more heat.", "电流越大，热量越多。") },
    ],
    reason: t("$Q \\propto I^2$: **4 times**.", "$Q$ 与 $I^2$ 成正比：**4 倍**。"),
  },
  {
    q: t("Which appliance uses the heating effect of current?", "下列用电器中，利用电流热效应工作的是？"),
    a: t("An electric kettle", "电水壶"),
    wrong: [
      { text: t("An electric fan", "电风扇"), why: t("Its energy mostly becomes motion.", "它主要把电能转化为机械能。") },
      { text: t("A television", "电视机"), why: t("Its energy mostly becomes light and sound.", "它主要把电能转化为光能和声能。") },
    ],
    reason: t("Its purpose is to make heat: **an electric kettle**.", "它的目的就是产生热：**电水壶**。"),
  },
  {
    q: t("Why do computers have fans and cooling fins?", "电脑为什么装有风扇和散热片？"),
    a: t("To carry away the heat made by current in their circuits", "散发电流通过电路时产生的热"),
    wrong: [
      { text: t("To make the current larger", "使电流变大"), why: t("They do not change the current.", "它们不改变电流。") },
      { text: t("To save electricity", "为了省电"), why: t("A fan uses electricity itself.", "风扇自己也耗电。") },
    ],
    reason: t(
      "Heat from current can damage parts: **to carry away the heat made by current in their circuits**.",
      "电流产生的热会损坏元件：**散发电流通过电路时产生的热**。",
    ),
  },
  {
    q: t(
      "In the experiment on Joule's law, two resistance wires of 5 Ω and 10 Ω are in series, each in a sealed jar of air. Why in series?",
      "探究焦耳定律的实验中，5 Ω 和 10 Ω 的电阻丝串联，各封在一个空气盒中。为什么串联？",
    ),
    a: t("To keep the current and time the same, so only the resistance differs", "使电流和通电时间相同，只有电阻不同"),
    wrong: [
      { text: t("To make the current larger", "使电流变大"), why: t("Series makes it smaller, if anything.", "串联只会使电流更小。") },
      { text: t("To keep the voltages the same", "使电压相同"), why: t("In series the voltages differ.", "串联时电压不同。") },
    ],
    reason: t(
      "Controlling variables: **to keep the current and time the same, so only the resistance differs**.",
      "控制变量：**使电流和通电时间相同，只有电阻不同**。",
    ),
  },
  {
    q: t("In that experiment, how is the amount of heat shown?", "在该实验中，产生热量的多少是怎样显示的？"),
    a: t("By the difference in height of the liquid in a U-tube", "通过 U 形管中液面高度差"),
    wrong: [
      { text: t("By the ammeter's reading", "通过电流表示数"), why: t("That shows the current, not the heat.", "那显示的是电流。") },
      { text: t("By the brightness of a lamp", "通过灯泡亮度"), why: t("There is no lamp in it.", "实验中没有灯泡。") },
    ],
    reason: t(
      "The heated air expands and pushes the liquid: **by the difference in height of the liquid in a U-tube**.",
      "空气受热膨胀推动液柱：**通过 U 形管中液面高度差**。",
    ),
  },
  {
    q: t("A wire joint that is poorly connected becomes hot. Why?", "导线连接处接触不良时容易发热。为什么？"),
    a: t("The joint's resistance is larger, so more heat is made there", "接头处电阻变大，产生的热量多"),
    wrong: [
      {
        text: t("The current is larger at the joint", "接头处电流更大"),
        why: t("The joint is in series with the wire.", "接头与导线串联，电流相同。"),
      },
      { text: t("The joint's resistance is smaller", "接头处电阻变小"), why: t("A poor contact resists more.", "接触不良时电阻变大。") },
    ],
    reason: t(
      "Same current, larger R, more $I^2Rt$: **the joint's resistance is larger, so more heat is made there**.",
      "电流相同而电阻大，$I^2Rt$ 大：**接头处电阻变大，产生的热量多**。",
    ),
  },
  {
    q: t("Which device uses electricity to make heat on purpose?", "下列哪个是有意利用电流热效应的？"),
    a: t("An electric blanket", "电热毯"),
    wrong: [
      { text: t("A phone charger", "手机充电器"), why: t("Its heat is waste.", "它发热是浪费。") },
      { text: t("A motor", "电动机"), why: t("Its heat is waste.", "它发热是浪费。") },
    ],
    reason: t("It is made to warm: **an electric blanket**.", "它就是用来取暖的：**电热毯**。"),
  },
  {
    q: t(
      "For a motor, how do the electrical energy W and the heat Q compare?",
      "对于正在转动的电动机，消耗的电能 W 和产生的热量 Q 关系怎样？",
    ),
    a: t("W is larger than Q", "W 大于 Q"),
    wrong: [
      { text: t("W equals Q", "W 等于 Q"), why: t("Most of the energy becomes motion.", "大部分电能转化为机械能。") },
      { text: t("W is smaller than Q", "W 小于 Q"), why: t("Energy cannot appear from nothing.", "能量不能凭空产生。") },
    ],
    reason: t(
      "Only part becomes heat; the rest becomes motion: **W is larger than Q**.",
      "只有一部分转化为内能，其余转化为机械能：**W 大于 Q**。",
    ),
  },
  {
    q: t("Why are household wires for high-power appliances made thicker?", "为什么大功率用电器的导线要粗一些？"),
    a: t("Thicker wire has less resistance, so heats less", "粗导线电阻小，发热少"),
    wrong: [
      { text: t("Thicker wire carries less current", "粗导线电流小"), why: t("The appliance sets the current.", "电流由用电器决定。") },
      { text: t("Thicker wire has more resistance", "粗导线电阻大"), why: t("Thicker wire resists less.", "导线越粗电阻越小。") },
    ],
    reason: t(
      "Large current, so keep $R$ small to keep $I^2Rt$ small: **thicker wire has less resistance, so heats less**.",
      "电流大，要使 $R$ 小，$I^2Rt$ 才小：**粗导线电阻小，发热少**。",
    ),
  },
];

const heatingEffect = bank(
  "the-heating-effect-of-current",
  t("The heating effect of current", "电流的热效应"),
  t(
    `Every conductor with resistance warms when a current flows: the **heating effect** of current. Joule's law $Q = I^2Rt$ explains where the heat goes:

- in **series** (same current), the larger resistance makes more heat;
- doubling the current makes **four** times the heat;
- a poor joint, with its larger resistance, can overheat.

It is **used** in kettles, irons and heaters, and **guarded against** with fans, cooling fins and thick enough wires.

> **Watch out.** For a heater all the electrical energy becomes heat, $Q = W$; for a motor only part does, $Q < W$.`,
    `有电阻的导体通电时都会发热，这叫电流的**热效应**。焦耳定律 $Q = I^2Rt$ 说明了热量的分配：

- **串联**（电流相同）时，电阻大的发热多；
- 电流加倍，热量变为**四**倍；
- 接触不良的接头电阻大，容易过热。

热效应可以**利用**，如电水壶、电熨斗、电暖器；也要**防止**，如加风扇、散热片，用足够粗的导线。

> **注意。** 电热器的电能全部转化为内能，$Q = W$；电动机只有一部分转化为内能，$Q < W$。`,
  ),
  heatBank,
  t("Q = I²Rt: compare current, resistance and time.", "Q = I²Rt：比较电流、电阻和时间。"),
);

const heaterCases = [
  { R1: 44, R2: 66, ask: "high" },
  { R1: 48.4, R2: 72.6, ask: "low" },
  { R1: 55, R2: 55, ask: "high" },
  { R1: 40, R2: 70, ask: "low" },
  { R1: 88, R2: 22, ask: "high" },
  { R1: 96.8, R2: 145.2, ask: "low" },
  { R1: 48.4, R2: 72.6, ask: "high" },
  { R1: 44, R2: 66, ask: "low" },
  { R1: 40, R2: 70, ask: "high" },
  { R1: 55, R2: 55, ask: "low" },
  { R1: 96.8, R2: 145.2, ask: "high" },
  { R1: 88, R2: 22, ask: "low" },
] as const;

const heaterFigure = () =>
  fig(
    circuit({
      parts: [
        { kind: "wire", from: [0, 0], to: [1, 0] },
        { kind: "resistor", from: [1, 0], to: [2, 0], label: "R₁" },
        { kind: "resistor", from: [2, 0], to: [3, 0], label: "R₂" },
        { kind: "wire", from: [3, 0], to: [4, 0] },
        { kind: "wire", from: [2, 0], to: [2, 1] },
        { kind: "switch", from: [2, 1], to: [3, 1], label: "S₁", below: true },
        { kind: "wire", from: [3, 1], to: [3, 0] },
        { kind: "wire", from: [0, 0], to: [0, 2] },
        { kind: "wire", from: [4, 0], to: [4, 2] },
        { kind: "cell", from: [4, 2], to: [0, 2], label: "220 V", below: true },
      ],
      dots: [
        [2, 0],
        [3, 0],
      ],
    }),
    "Heating wires R₁ and R₂ in series on 220 V, with switch S₁ joined across R₂.",
    "电热丝 R₁、R₂ 串联接在 220 V 电源上，开关 S₁ 并联在 R₂ 两端。",
  );

const heaterSettings: KnowledgePointDef = {
  id: "heater-settings",
  title: t("High and low settings of a heater", "电热器的高、低温挡"),
  explanation: t(
    `Many heaters have two settings made from two heating wires. On a fixed supply, $P = \\dfrac{U^2}{R}$: the **smaller** the total resistance, the **larger** the power.

In the circuit shown, closing $S_1$ shorts out $R_2$, leaving $R_1$ alone: smaller resistance, the **high** setting, $P = \\dfrac{U^2}{R_1}$. With $S_1$ open, $R_1$ and $R_2$ are in series: the **low** setting, $P = \\dfrac{U^2}{R_1 + R_2}$.

> **Watch out.** More heating wire in use means **less** power, not more, when the voltage is fixed.`,
    `很多电热器用两段电热丝组成两个挡位。电源电压一定时，$P = \\dfrac{U^2}{R}$：总电阻越**小**，功率越**大**。

在图示电路中，闭合 $S_1$，$R_2$ 被短路，只有 $R_1$ 工作：电阻小，是**高温挡**，$P = \\dfrac{U^2}{R_1}$。断开 $S_1$，$R_1$ 与 $R_2$ 串联：是**低温挡**，$P = \\dfrac{U^2}{R_1 + R_2}$。

> **注意。** 电压一定时，接入的电热丝越多，功率反而越**小**。`,
  ),
  generate(rng) {
    const c = rng.cycle(heaterCases);
    const high = n(48400).div(n(c.R1));
    const R = n(c.R1).add(n(c.R2));
    const low = n(48400).div(R);
    const isHigh = c.ask === "high";
    return {
      ...quantityProblem({
        prompt: t(
          `The figure shows the circuit of a two-setting heater on 220 V, with $R_1 = ${qty(n(c.R1), "Ω")}$ and $R_2 = ${qty(n(c.R2), "Ω")}$. What is its power on the ${isHigh ? "high" : "low"} setting?`,
          `图为某两挡电热器的电路，电源电压 220 V，$R_1 = ${qty(n(c.R1), "Ω")}$，$R_2 = ${qty(n(c.R2), "Ω")}$。它${isHigh ? "高" : "低"}温挡的功率是多少？`,
        ),
        answer: isHigh ? high : low,
        unit: "W",
        mistakes: [
          {
            value: isHigh ? low : high,
            why: t(
              "High is the smaller resistance, R₁ alone; low is R₁ and R₂ in series.",
              "高温挡电阻小，只有 R₁；低温挡是 R₁、R₂ 串联。",
            ),
          },
          { value: n(48400).div(n(c.R2)), why: t("R₂ is never used alone.", "R₂ 不会单独工作。") },
        ],
        solution: withCheck(
          isHigh
            ? t(
                `With $S_1$ closed, $R_2$ is shorted and only $R_1$ works, the smaller resistance: $P = \\dfrac{U^2}{R_1} = \\dfrac{220^2}{${show(n(c.R1))}} = ${qty(high, "W")}$.`,
                `闭合 $S_1$ 时 $R_2$ 被短路，只有 $R_1$ 工作，电阻小：$P = \\dfrac{U^2}{R_1} = \\dfrac{220^2}{${show(n(c.R1))}} = ${qty(high, "W")}$。`,
              )
            : t(
                `With $S_1$ open, $R_1$ and $R_2$ are in series, the larger resistance $${show(R)}\\ \\Omega$: $P = \\dfrac{U^2}{R_1 + R_2} = \\dfrac{220^2}{${show(R)}} = ${qty(low, "W")}$.`,
                `断开 $S_1$ 时 $R_1$、$R_2$ 串联，电阻大，为 $${show(R)}\\ \\Omega$：$P = \\dfrac{U^2}{R_1 + R_2} = \\dfrac{220^2}{${show(R)}} = ${qty(low, "W")}$。`,
              ),
          t(
            `The high setting, $${show(high)}\\ \\mathrm{W}$, is larger than the low, $${show(low)}\\ \\mathrm{W}$. ✓`,
            `高温挡 $${show(high)}\\ \\mathrm{W}$ 大于低温挡 $${show(low)}\\ \\mathrm{W}$。✓`,
          ),
        ),
      }),
      figure: heaterFigure(),
    };
  },
};

/** joulesLawMiddle teaches Joule's law, the heating effect of current and heaters' settings. */
export const joulesLawMiddle: TopicDef = {
  id: "joules-law-middle",
  title: t("Joule's Law", "焦耳定律"),
  summary: t(
    "Calculate heat with Q = I²Rt, explain where the heating effect of current is used and guarded against, and find the power of a heater's settings.",
    "用 Q = I²Rt 计算电热，说明电流热效应的利用和防止，求电热器各挡的功率。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["electrical-power-middle"],
  encompasses: [{ topic: "electrical-power-middle", weight: 0.2 }],
  intro: t(
    `Touch a phone charger after an hour's use and it is warm; a kettle's element gets hot enough to boil water. Every current makes heat as it passes through resistance.

James Joule measured how much: the heat grows with the square of the current, with the resistance and with the time.

In this lesson we calculate heat with Joule's law, see where it helps and where it harms, and work out a heater's two settings.`,
    `手机充电器用了一个小时会发热，电水壶的电热丝热得能把水烧开。电流通过有电阻的导体时都会产生热。

焦耳测出了它的规律：热量与电流的二次方、电阻和通电时间成正比。

这节课用焦耳定律计算电热，了解电热的利用和防止，并计算电热器两个挡位的功率。`,
  ),
  knowledgePoints: [jouleCalc, heatingEffect, heaterSettings],
};

// Household electricity

const wiringBank: readonly Situation[] = [
  {
    q: t("In what order do the parts of household wiring come in from the street?", "家庭电路的组成部分从进户线开始依次是？"),
    a: t("Electricity meter, main switch, fuse box, then the appliances", "电能表、总开关、保险装置，然后是用电器"),
    wrong: [
      {
        text: t("Main switch, electricity meter, fuse box", "总开关、电能表、保险装置"),
        why: t("The meter comes first, to count everything.", "电能表在最前面，计量全部用电。"),
      },
      {
        text: t("Fuse box, appliances, electricity meter", "保险装置、用电器、电能表"),
        why: t("The meter must come before the appliances.", "电能表要在用电器之前。"),
      },
    ],
    reason: t(
      "The meter first, so that all energy is counted; then the switch to cut everything off: **electricity meter, main switch, fuse box, then the appliances**.",
      "电能表在最前，计量所有电能；然后是总开关：**电能表、总开关、保险装置，然后是用电器**。",
    ),
  },
  {
    q: t("How are the appliances in a home connected to each other?", "家庭电路中各用电器之间是怎样连接的？"),
    a: t("In parallel", "并联"),
    wrong: [
      { text: t("In series", "串联"), why: t("Then switching one off would switch them all off.", "那样关一个就全关了。") },
      {
        text: t("Some in series, some in parallel at random", "随意串联或并联"),
        why: t("Each needs 220 V and its own switch.", "每个都需要 220 V 和独立的开关。"),
      },
    ],
    reason: t("Each gets 220 V and works on its own: **in parallel**.", "每个都得到 220 V，互不影响：**并联**。"),
  },
  {
    q: t("A lamp's switch should be connected...", "电灯的开关应接在……"),
    a: t("In the live wire, in series with the lamp", "火线上，与灯串联"),
    wrong: [
      { text: t("In the neutral wire", "零线上"), why: t("Then the lamp stays live when switched off.", "那样断开开关后灯仍带电。") },
      { text: t("In parallel with the lamp", "与灯并联"), why: t("Closing it would short the lamp.", "闭合时会把灯短路。") },
    ],
    reason: t(
      "Switched off, the lamp is then cut off from the live wire and safe to touch: **in the live wire, in series with the lamp**.",
      "断开开关后灯与火线断开，更换灯泡才安全：**火线上，与灯串联**。",
    ),
  },
  {
    q: t("What is the voltage between the live and neutral wires in a Chinese home?", "我国家庭电路中火线与零线之间的电压是？"),
    a: t("220 V", "220 V"),
    wrong: [
      { text: t("36 V", "36 V"), why: t("That is the highest voltage normally safe for people.", "那是一般情况下对人体安全的最高电压。") },
      { text: t("380 V", "380 V"), why: t("That is between live wires of industrial supply.", "那是动力电路两根火线间的电压。") },
    ],
    reason: t("Household mains in China: **220 V**.", "我国家庭电路电压：**220 V**。"),
  },
  {
    q: t("A three-pin socket is wired as...", "三孔插座的接法是……"),
    a: t("Left neutral, right live, top earth", "左零右火上接地"),
    wrong: [
      {
        text: t("Left live, right neutral, top earth", "左火右零上接地"),
        why: t("The rule is left neutral, right live.", "规定是左零右火。"),
      },
      { text: t("Top live, left neutral, right earth", "上火左零右接地"), why: t("The top hole is earth.", "上孔接地线。") },
    ],
    reason: t("The standard rule: **left neutral, right live, top earth**.", "规定：**左零右火上接地**。"),
  },
  {
    q: t("What is the fuse for?", "保险丝的作用是？"),
    a: t("To melt and cut the circuit when the current is too large", "电流过大时熔断，切断电路"),
    wrong: [
      { text: t("To keep the voltage steady", "稳定电压"), why: t("It does nothing to the voltage.", "它不能稳定电压。") },
      {
        text: t("To prevent electric shock", "防止触电"),
        why: t("A shock current is too small to melt it.", "触电电流太小，熔不断保险丝。"),
      },
    ],
    reason: t(
      "It has a low melting point and fairly large resistance: **to melt and cut the circuit when the current is too large**.",
      "它熔点低、电阻较大：**电流过大时熔断，切断电路**。",
    ),
  },
  {
    q: t("Can a copper wire replace a blown fuse?", "保险丝熔断后，能用铜丝代替吗？"),
    a: t("No: it would not melt when the current is too large", "不能，电流过大时铜丝不会熔断"),
    wrong: [
      {
        text: t("Yes, it conducts better", "能，铜导电更好"),
        why: t("That is exactly why it cannot protect.", "正因如此它起不到保护作用。"),
      },
      { text: t("Yes, if it is thin", "细铜丝可以"), why: t("Its melting point is still far too high.", "铜的熔点仍然太高。") },
    ],
    reason: t(
      "Copper's high melting point means it would stay whole while the wiring overheats: **no: it would not melt when the current is too large**.",
      "铜熔点高，电线过热时它也不会熔断：**不能，电流过大时铜丝不会熔断**。",
    ),
  },
  {
    q: t("What are the two causes of too large a current in household wiring?", "家庭电路中电流过大的两个原因是？"),
    a: t("A short circuit, or too much total power in use", "短路，或用电器总功率过大"),
    wrong: [
      { text: t("An open circuit, or a loose plug", "断路，或插头松动"), why: t("Those stop the current.", "那会使电流消失。") },
      { text: t("Too many switches", "开关太多"), why: t("Switches do not add current.", "开关不会增大电流。") },
    ],
    reason: t(
      "$I = P/U$ grows with total power, and a short leaves almost no resistance: **a short circuit, or too much total power in use**.",
      "$I = P/U$ 随总功率增大，短路时几乎没有电阻：**短路，或用电器总功率过大**。",
    ),
  },
  {
    q: t("What does an air switch (circuit breaker) do?", "空气开关的作用是？"),
    a: t("It trips and cuts the circuit when the current is too large", "电流过大时自动断开电路"),
    wrong: [
      {
        text: t("It cuts the circuit when someone touches a live wire", "人触电时断开电路"),
        why: t("That is the residual current device (leakage protector).", "那是漏电保护器的作用。"),
      },
      { text: t("It measures the energy used", "计量消耗的电能"), why: t("That is the meter.", "那是电能表的作用。") },
    ],
    reason: t(
      "It does a fuse's job and can be reset: **it trips and cuts the circuit when the current is too large**.",
      "它起保险丝的作用，还能复位：**电流过大时自动断开电路**。",
    ),
  },
  {
    q: t("What does a residual current device (leakage protector) do?", "漏电保护器的作用是？"),
    a: t("It cuts the circuit when current leaks to earth, as through a person", "电流经人体等漏到大地时切断电路"),
    wrong: [
      {
        text: t("It cuts the circuit only when the current is too large", "只在电流过大时切断电路"),
        why: t("That is the air switch.", "那是空气开关。"),
      },
      { text: t("It raises the voltage", "升高电压"), why: t("It changes no voltage.", "它不改变电压。") },
    ],
    reason: t(
      "It compares live and neutral currents; a difference means leakage: **it cuts the circuit when current leaks to earth, as through a person**.",
      "它比较火线和零线中的电流，不相等就说明漏电：**电流经人体等漏到大地时切断电路**。",
    ),
  },
];

const homeWiring = bank(
  "home-wiring",
  t("Household wiring", "家庭电路"),
  t(
    `Household wiring in China runs at **220 V** between the **live** and **neutral** wires; the live wire is at 220 V to earth, the neutral at about 0 V.

From the street come, in order: the **electricity meter**, the **main switch**, the **fuse** or **air switch**, then the circuits of lamps and sockets. Appliances are in **parallel**; each lamp's switch is in **series** with it, on the **live** wire. A three-pin socket is wired **left neutral, right live, top earth**.

A current that is too large, from a **short circuit** or too much **total power**, melts the fuse or trips the air switch. A **leakage protector** cuts off when current leaks to earth.

> **Watch out.** Never replace a fuse with copper or iron wire.`,
    `我国家庭电路中**火线**与**零线**之间的电压为 **220 V**；火线与大地之间 220 V，零线与大地之间约 0 V。

进户线后依次是：**电能表**、**总开关**、**保险丝**或**空气开关**，然后是电灯和插座等电路。各用电器**并联**；电灯的开关与灯**串联**，接在**火线**上。三孔插座**左零右火上接地**。

**短路**或用电器**总功率过大**都会使电流过大，使保险丝熔断或空气开关跳闸。**漏电保护器**在电流漏到大地时切断电路。

> **注意。** 绝不能用铜丝或铁丝代替保险丝。`,
  ),
  wiringBank,
  t("Meter, main switch, fuse; appliances in parallel; switches on the live wire.", "电能表、总开关、保险装置；用电器并联；开关接火线。"),
);

const safetyBank: readonly Situation[] = [
  {
    q: t("Using a test pen correctly, the neon lamp glows when its tip touches...", "正确使用试电笔时，笔尖接触哪根线氖管发光？"),
    a: t("The live wire", "火线"),
    wrong: [
      { text: t("The neutral wire", "零线"), why: t("The neutral wire is at about 0 V to earth.", "零线与大地间电压约为 0。") },
      { text: t("Either wire", "两根都行"), why: t("Only the live wire is at 220 V to earth.", "只有火线与大地间有 220 V。") },
    ],
    reason: t(
      "Current flows from the live wire through the pen and the body to earth: **the live wire**.",
      "电流从火线经试电笔和人体流入大地：**火线**。",
    ),
  },
  {
    q: t("How is a test pen held when in use?", "使用试电笔时，手应怎样接触？"),
    a: t("Touching the metal cap at the end, not the tip", "手接触笔尾金属体，不能碰笔尖"),
    wrong: [
      { text: t("Touching the metal tip", "手接触笔尖金属体"), why: t("That would be touching the live wire.", "那等于直接接触火线。") },
      {
        text: t("Touching no metal at all", "不接触任何金属"),
        why: t("Then no current flows and the lamp never glows.", "那样形不成通路，氖管不亮。"),
      },
    ],
    reason: t(
      "The body completes the path to earth through the pen's large resistor: **touching the metal cap at the end, not the tip**.",
      "人体经笔内的大电阻与大地形成通路：**手接触笔尾金属体，不能碰笔尖**。",
    ),
  },
  {
    q: t("Why do appliances with metal cases use a three-pin plug?", "有金属外壳的用电器为什么要用三脚插头？"),
    a: t("To earth the case, so a leak flows to earth instead of through a person", "使外壳接地，漏电时电流流入大地而不经过人体"),
    wrong: [
      {
        text: t("To give the appliance more power", "使用电器功率更大"),
        why: t("The earth pin carries no current normally.", "地线正常时没有电流。"),
      },
      { text: t("To make the plug stronger", "使插头更牢固"), why: t("The third pin is for safety, not strength.", "第三脚是为了安全。") },
    ],
    reason: t(
      "The earth wire offers a far easier path than the body: **to earth the case, so a leak flows to earth instead of through a person**.",
      "地线比人体更容易导电：**使外壳接地，漏电时电流流入大地而不经过人体**。",
    ),
  },
  {
    q: t("Someone has received an electric shock. What should be done first?", "发现有人触电，首先应该怎样做？"),
    a: t("Cut off the power, or move the wire away with a dry stick", "切断电源，或用干燥木棍挑开电线"),
    wrong: [
      { text: t("Pull the person away by hand", "用手把人拉开"), why: t("The rescuer would get a shock too.", "救人者也会触电。") },
      { text: t("Pour water on them", "向他泼水"), why: t("Water conducts and makes it worse.", "水能导电，更危险。") },
    ],
    reason: t(
      "Separate the person from the supply without touching them: **cut off the power, or move the wire away with a dry stick**.",
      "要在不接触触电者的情况下使其脱离电源：**切断电源，或用干燥木棍挑开电线**。",
    ),
  },
  {
    q: t("What voltage is normally safe for the human body?", "对人体安全的电压一般是？"),
    a: t("Not more than 36 V", "不高于 36 V"),
    wrong: [
      { text: t("Not more than 220 V", "不高于 220 V"), why: t("220 V can kill.", "220 V 能致人死亡。") },
      {
        text: t("Any voltage, if the current is small", "任何电压，只要电流小"),
        why: t("A high voltage drives a dangerous current through the body.", "高电压会使通过人体的电流很大。"),
      },
    ],
    reason: t("**Not more than 36 V**.", "**不高于 36 V**。"),
  },
  {
    q: t("Why must one not touch switches with wet hands?", "为什么不能用湿手触摸开关？"),
    a: t("Water conducts and can lead current to the body", "水能导电，可能使人触电"),
    wrong: [
      { text: t("It wears out the switch", "会损坏开关"), why: t("The danger is to the person.", "危险在人身。") },
      {
        text: t("Water raises the voltage", "水会升高电压"),
        why: t("The voltage is unchanged; the path changes.", "电压不变，是形成了通路。"),
      },
    ],
    reason: t(
      "Wet skin and water make a path for current: **water conducts and can lead current to the body**.",
      "潮湿的皮肤和水形成导电通路：**水能导电，可能使人触电**。",
    ),
  },
  {
    q: t("A bird stands on a single high-voltage line and is unharmed. Why?", "小鸟站在一根高压线上却安然无恙。为什么？"),
    a: t("Its two feet are at almost the same voltage, so almost no current flows through it", "两脚间电压几乎为零，几乎没有电流通过它"),
    wrong: [
      { text: t("Birds cannot conduct", "鸟不导电"), why: t("A bird's body does conduct.", "鸟的身体能导电。") },
      { text: t("High-voltage lines carry no current", "高压线没有电流"), why: t("They carry large currents.", "高压线中电流很大。") },
    ],
    reason: t(
      "Current needs a voltage across the body: **its two feet are at almost the same voltage, so almost no current flows through it**.",
      "电流要有电压才能形成：**两脚间电压几乎为零，几乎没有电流通过它**。",
    ),
  },
  {
    q: t(
      "Why should one keep away from fallen high-voltage lines and never fly kites near power lines?",
      "为什么要远离断落的高压线，不在电线附近放风筝？",
    ),
    a: t("High voltage can cause a shock even without touching the wire", "高压电即使不直接接触也可能使人触电"),
    wrong: [
      { text: t("Only because the wire might break", "只是因为电线会断"), why: t("The danger is electrical.", "危险来自高压电。") },
      {
        text: t("It is only dangerous if one touches it with both hands", "只有双手同时接触才危险"),
        why: t("High voltage can arc or step across the ground.", "高压可以放电，或形成跨步电压。"),
      },
    ],
    reason: t(
      "High-voltage arcs and step voltage can shock from a distance: **high voltage can cause a shock even without touching the wire**.",
      "高压电弧和跨步电压能隔一段距离伤人：**高压电即使不直接接触也可能使人触电**。",
    ),
  },
  {
    q: t("When changing a light bulb, one should first...", "更换灯泡前应该先……"),
    a: t("Switch off and cut the power", "断开开关，切断电源"),
    wrong: [
      {
        text: t("Wait for the bulb to cool, with the power on", "等灯泡冷却，不必断电"),
        why: t("The socket may still be live.", "灯座可能仍带电。"),
      },
      { text: t("Wet the hands for grip", "把手弄湿以便抓牢"), why: t("Wet hands conduct.", "湿手更易导电。") },
    ],
    reason: t("No current, no shock: **switch off and cut the power**.", "没有电流就不会触电：**断开开关，切断电源**。"),
  },
  {
    q: t(
      "Plugging many high-power appliances into one power strip is dangerous because...",
      "在一个插线板上同时使用多个大功率用电器很危险，因为……",
    ),
    a: t("The total current is too large, and the strip's wires overheat", "总电流过大，插线板导线过热"),
    wrong: [
      {
        text: t("The voltage becomes too high", "电压变得太高"),
        why: t("Parallel loads do not raise the voltage.", "并联用电器不会升高电压。"),
      },
      {
        text: t("They are in series and share the voltage", "它们串联而分压"),
        why: t("A power strip connects them in parallel.", "插线板上的用电器是并联的。"),
      },
    ],
    reason: t(
      "In parallel the currents add, and $I^2Rt$ heats the strip: **the total current is too large, and the strip's wires overheat**.",
      "并联时电流相加，$I^2Rt$ 使插线板发热：**总电流过大，插线板导线过热**。",
    ),
  },
];

const safeUse = bank(
  "safe-use-of-electricity",
  t("Using electricity safely", "安全用电"),
  t(
    `A shock happens when the body becomes part of a circuit between the **live** wire and the neutral or the earth. A voltage of **not more than 36 V** is normally safe.

- A **test pen** tells live from neutral: hold its metal cap, touch the tip to a wire; the neon lamp glows on the **live** wire.
- Appliances with metal cases use **three-pin plugs**: the case is **earthed**, so a leak flows to earth instead of through a person.
- Do not touch switches with wet hands; switch off before changing a bulb; keep away from high-voltage lines.
- If someone is shocked, **cut the power first**, or move the wire away with a dry stick.

> **Watch out.** Never pull a shocked person away by hand.`,
    `人体成为火线与零线或大地之间电路的一部分时就会触电。一般情况下**不高于 36 V** 的电压对人体是安全的。

- **试电笔**用来辨别火线和零线：手接触笔尾金属体，笔尖接触导线，氖管发光的是**火线**。
- 有金属外壳的用电器使用**三脚插头**，使外壳**接地**，漏电时电流流入大地而不经过人体。
- 不用湿手触摸开关；换灯泡前先断电；远离高压线。
- 发现有人触电，要先**切断电源**，或用干燥木棍挑开电线。

> **注意。** 绝不能用手直接去拉触电的人。`,
  ),
  safetyBank,
  t("Keep the body out of any path between the live wire and earth.", "不让人体成为火线与大地之间的通路。"),
);

const totalCases = [
  {
    items: [
      [1000, 1],
      [100, 2],
      [40, 5],
    ],
    fuse: 0,
  },
  {
    items: [
      [1500, 1],
      [800, 1],
    ],
    fuse: 10,
  },
  {
    items: [
      [2200, 1],
      [60, 5],
    ],
    fuse: 0,
  },
  {
    items: [
      [1100, 2],
      [40, 10],
    ],
    fuse: 15,
  },
  {
    items: [
      [800, 1],
      [200, 1],
      [100, 3],
    ],
    fuse: 0,
  },
  {
    items: [
      [2000, 1],
      [1000, 1],
      [40, 5],
    ],
    fuse: 15,
  },
  {
    items: [
      [1320, 1],
      [440, 1],
    ],
    fuse: 0,
  },
  {
    items: [
      [660, 1],
      [40, 11],
    ],
    fuse: 4,
  },
  {
    items: [
      [1210, 1],
      [110, 2],
      [22, 5],
    ],
    fuse: 0,
  },
  {
    items: [
      [3000, 1],
      [1100, 1],
    ],
    fuse: 20,
  },
  {
    items: [
      [440, 2],
      [220, 2],
    ],
    fuse: 0,
  },
  {
    items: [
      [1800, 1],
      [400, 1],
      [100, 2],
    ],
    fuse: 10,
  },
] as const;

const totalCurrent: KnowledgePointDef = {
  id: "total-current-of-appliances",
  title: t("The total current of appliances", "家庭电路的总电流"),
  explanation: t(
    `Household appliances are in **parallel** on 220 V, so their powers add, and so do their currents:

$$I = \\dfrac{P_\\text{total}}{U} = \\dfrac{P_1 + P_2 + \\dots}{220\\ \\mathrm{V}}.$$

If this exceeds what the fuse, air switch or wiring is rated for, the circuit is **overloaded**. A 1000 W kettle and two 100 W lamps draw $\\dfrac{1200}{220} \\approx 5.5\\ \\mathrm{A}$.

> **Watch out.** Multiply each power by how many such appliances there are before adding.`,
    `家用电器**并联**在 220 V 电路中，功率相加，电流也相加：

$$I = \\dfrac{P_\\text{总}}{U} = \\dfrac{P_1 + P_2 + \\dots}{220\\ \\mathrm{V}}。$$

若总电流超过保险丝、空气开关或导线允许的电流，电路就**过载**了。1000 W 的电水壶和两盏 100 W 的灯总电流为 $\\dfrac{1200}{220} \\approx 5.5\\ \\mathrm{A}$。

> **注意。** 同种用电器有几个，功率要先乘以个数再相加。`,
  ),
  generate(rng) {
    const c = rng.cycle(totalCases);
    const P = c.items.reduce((s, [p, k]) => s + p * k, 0);
    const single = c.items.reduce((s, [p]) => s + p, 0);
    const I = n(P).div(n(220));
    const list = t(
      c.items.map(([p, k]) => (k === 1 ? `one ${p} W appliance` : `${k} appliances of ${p} W`)).join(", "),
      c.items.map(([p, k]) => `${k} 个 ${p} W 的用电器`).join("、"),
    );
    const sum = c.items.map(([p, k]) => (k === 1 ? `${p}` : `${k} \\times ${p}`)).join(" + ");
    if (c.fuse > 0) {
      return choiceProblem(rng, {
        prompt: t(
          `A home on 220 V has ${list.en} on at once. Its air switch trips above ${c.fuse} A. Will it trip?`,
          `某家庭电路电压 220 V，同时使用${list["zh-CN"]}。空气开关允许通过的最大电流为 ${c.fuse} A。它会跳闸吗？`,
        ),
        correct: I.toNumber() > c.fuse ? t("Yes", "会") : t("No", "不会"),
        wrong: [
          {
            text: I.toNumber() > c.fuse ? t("No", "不会") : t("Yes", "会"),
            why: t("Compare the total current P/U with the switch's rating.", "比较总电流 P/U 与空气开关的额定电流。"),
          },
        ],
        solution: withCheck(
          t(
            `$P = ${sum} = ${P}\\ \\mathrm{W}$, so $I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${show(I)}\\ \\mathrm{A}$, ${I.toNumber() > c.fuse ? "more" : "less"} than ${c.fuse} A: **${I.toNumber() > c.fuse ? "yes" : "no"}**.`,
            `$P = ${sum} = ${P}\\ \\mathrm{W}$，所以 $I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${show(I)}\\ \\mathrm{A}$，${I.toNumber() > c.fuse ? "大于" : "小于"} ${c.fuse} A：**${I.toNumber() > c.fuse ? "会" : "不会"}**。`,
          ),
          t(`$${show(I)} \\times 220 \\approx ${P}\\ \\mathrm{W}$. ✓`, `$${show(I)} \\times 220 \\approx ${P}\\ \\mathrm{W}$。✓`),
        ),
      });
    }
    return quantityProblem({
      prompt: t(
        `A home on 220 V has ${list.en} on at once. What is the total current in the main line?`,
        `某家庭电路电压 220 V，同时使用${list["zh-CN"]}。干路中的总电流是多少？`,
      ),
      answer: I,
      unit: "A",
      sigFigs: 3,
      mistakes: [
        {
          value: n(single).div(n(220)),
          why: t("Count every appliance: multiply each power by the number of them.", "每个用电器都要算上：功率乘以个数。"),
        },
      ],
      solution: withCheck(
        t(
          `The appliances are in parallel, so $P = ${sum} = ${P}\\ \\mathrm{W}$ and $I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${qty(I, "A")}$.`,
          `各用电器并联，$P = ${sum} = ${P}\\ \\mathrm{W}$，$I = \\dfrac{P}{U} = \\dfrac{${P}}{220} \\approx ${qty(I, "A")}$。`,
        ),
        t(`$${show(I)} \\times 220 \\approx ${P}\\ \\mathrm{W}$. ✓`, `$${show(I)} \\times 220 \\approx ${P}\\ \\mathrm{W}$。✓`),
      ),
    });
  },
};

/** householdElectricityMiddle teaches household wiring, safe use of electricity and the total current of appliances. */
export const householdElectricityMiddle: TopicDef = {
  id: "household-electricity-middle",
  title: t("Electricity in the Home", "生活用电"),
  summary: t(
    "Describe household wiring, fuses and air switches, use a test pen and the earth wire safely, and find the total current of appliances in use.",
    "认识家庭电路、保险丝和空气开关，安全使用试电笔和地线，计算家庭电路的总电流。",
  ),
  strand: "electricity-and-magnetism",
  prerequisites: ["joules-law-middle"],
  encompasses: [],
  intro: t(
    `Behind every wall socket is a circuit at 220 V, enough to kill. Household wiring is laid out so that each appliance works on its own, too large a current is cut off, and people stay out of the path of the current.

Knowing how it is arranged, and what the test pen, the earth wire, the fuse and the air switch are for, is what keeps a family safe.

In this lesson we study household wiring, the rules of safe use, and the total current drawn by appliances.`,
    `每个墙上插座的背后都是 220 V 的电路，足以致命。家庭电路的设计使每个用电器独立工作，电流过大时自动切断，并使人不会成为电流的通路。

了解它的组成，以及试电笔、地线、保险丝和空气开关的作用，才能保障家人的安全。

这节课学习家庭电路的组成、安全用电的常识，以及用电器的总电流。`,
  ),
  knowledgePoints: [homeWiring, safeUse, totalCurrent],
};
