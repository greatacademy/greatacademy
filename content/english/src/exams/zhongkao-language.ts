// Zhongkao English, cloze and word forms. Papers set each as a whole text with ten or more gaps; here every item is one
// gap in a sentence or a short paragraph, so that each can be explained on its own. Every text is written for this
// course in the words of A2 and below.

import { joinText, same, type Text, type TopicDef, t } from "@ga/content";
import { point, type WhyNot } from "@ga/subject-english";
import { filled, type GapItem, gapGenerator, shownGap } from "./cambridge-first-use-of-english.ts";
import { examTopic, quote, type SolvedChoice, solvedChoiceGenerator } from "./kit.ts";

// Cloze.

/** ClozeItem is a gap of the cloze: the text, the right word, three wrong ones and the words that decide it. */
type ClozeItem = readonly [shown: string, right: string, wrong: readonly [string, string, string], clue: string];

const sentenceCloze: readonly ClozeItem[] = [
  ["It was raining hard, so we stayed ___ and played chess.", "inside", ["outside", "away", "late"], "raining hard"],
  ["My bag is too ___ to carry; can you help me?", "heavy", ["light", "small", "cheap"], "help me"],
  ["She was ___ because she had lost her new pen.", "sad", ["happy", "proud", "lucky"], "had lost her new pen"],
  ["The shop was ___, so we couldn't buy any bread.", "closed", ["open", "busy", "near"], "couldn't buy any bread"],
  ["He ran fast, but he was still ___ for the train.", "late", ["early", "ready", "right"], "but ... still"],
  ["Please speak ___; the baby is sleeping.", "quietly", ["loudly", "quickly", "clearly"], "the baby is sleeping"],
  ["I didn't hear the question, so I asked the teacher to ___ it.", "repeat", ["answer", "forget", "write"], "didn't hear"],
  ["We were hungry, so Mum made us some ___.", "sandwiches", ["coats", "tickets", "letters"], "hungry"],
  ["The film was very ___, and we laughed all the time.", "funny", ["sad", "long", "boring"], "laughed all the time"],
  ["My grandma can't see well without her ___.", "glasses", ["gloves", "shoes", "keys"], "see well"],
  ["Tom is good ___ maths; he always gets high marks.", "at", ["for", "with", "of"], "high marks"],
  ["It's cold outside. Put ___ your coat.", "on", ["off", "up", "away"], "cold outside"],
  ["The museum is free, so you don't need to ___ anything.", "pay", ["buy", "sell", "spend"], "free"],
  ["I can't find my keys. Can you help me look ___ them?", "for", ["at", "after", "like"], "can't find"],
  ["The water is too ___ to drink; wait a few minutes.", "hot", ["cold", "clean", "sweet"], "wait a few minutes"],
  ["Lily was ill yesterday, so she ___ to school.", "didn't go", ["went", "goes", "will go"], "was ill yesterday"],
  ["There are many trees in the park, so the air is very ___.", "fresh", ["dirty", "dry", "thin"], "many trees"],
  ["We ___ our teacher a card on Teachers' Day.", "gave", ["took", "told", "lent"], "a card"],
  ["Be ___ when you cross the road; the cars are fast.", "careful", ["careless", "quiet", "brave"], "the cars are fast"],
  ["He forgot his umbrella and got ___ in the rain.", "wet", ["dry", "warm", "lost"], "forgot his umbrella"],
  ["My brother is ___ than me, but I am taller.", "older", ["younger", "shorter", "smaller"], "but I am taller"],
  ["The library is a good place to ___ because it is quiet.", "study", ["shout", "dance", "sing"], "it is quiet"],
  ["I'm ___ about the exam tomorrow, so I can't sleep.", "worried", ["pleased", "bored", "tired"], "can't sleep"],
  ["Thank you for ___ me with my homework.", "helping", ["asking", "giving", "making"], "with my homework"],
  ["The road was very ___, so the bus moved slowly.", "busy", ["empty", "wide", "clean"], "moved slowly"],
  ["She ___ the guitar every day, and now she plays very well.", "practices", ["forgets", "sells", "breaks"], "now she plays very well"],
  ["We arrived ___, so we had time to buy some drinks.", "early", ["late", "slowly", "alone"], "had time"],
  ["My shoes are too ___; I need a bigger pair.", "small", ["big", "new", "cheap"], "a bigger pair"],
  ["Don't ___ to bring your passport when you travel abroad.", "forget", ["remember", "need", "want"], "Don't"],
  ["It is ___ to swim in this river; the water is very deep.", "dangerous", ["safe", "easy", "fun"], "very deep"],
  ["Jack ___ his leg playing football and couldn't walk for a week.", "hurt", ["moved", "washed", "lifted"], "couldn't walk"],
  ["Our classroom is on the third ___ of the building.", "floor", ["room", "door", "wall"], "third"],
];

const storyCloze: readonly ClozeItem[] = [
  [
    "Amy found a wallet in the street. There was a lot of money in it. She didn't keep it. ___, she took it to the police station.",
    "Instead",
    ["Also", "Then", "Finally"],
    "She didn't keep it",
  ],
  [
    "Ben wanted to join the school team, but he was not very fast. So he ___ every morning before school. A month later, he was the fastest in his class.",
    "ran",
    ["slept", "ate", "sang"],
    "the fastest in his class",
  ],
  [
    "Grandpa's garden was full of weeds. We worked in it all weekend. On Sunday evening it looked ___ again, and Grandpa smiled.",
    "beautiful",
    ["terrible", "empty", "small"],
    "Grandpa smiled",
  ],
  [
    "On my first day at the new school, I didn't know anyone. At lunch a girl sat next to me and said hello. Soon we became good ___.",
    "friends",
    ["teachers", "neighbors", "players"],
    "sat next to me and said hello",
  ],
  [
    "The weather report said it would be sunny, so we left our umbrellas at home. But in the afternoon it began to rain. We were all ___ when we got home.",
    "wet",
    ["dry", "warm", "clean"],
    "it began to rain",
  ],
  [
    "Mike's bike was broken, and his dad was too busy to fix it. Mike didn't want to wait, so he watched a video online and ___ it himself.",
    "fixed",
    ["sold", "lost", "rode"],
    "didn't want to wait",
  ],
  [
    "Lucy was afraid of speaking in front of the class. Her teacher told her to practice at home in front of a mirror. The next week, she gave her talk ___.",
    "confidently",
    ["nervously", "quietly", "badly"],
    "practice at home",
  ],
  [
    "We planned to have a picnic in the park. When we got there, the gate was locked. We were ___, but we had our picnic in the garden at home instead.",
    "disappointed",
    ["excited", "lucky", "proud"],
    "the gate was locked",
  ],
  [
    "My little sister wanted a dog for a long time. On her birthday, Dad came home with a small box. Inside it was a ___! She shouted with joy.",
    "puppy",
    ["cake", "book", "hat"],
    "wanted a dog",
  ],
  [
    "Sam always left his homework until the last minute. One night he didn't finish it, and he got a low mark. After that, he ___ his homework as soon as he got home.",
    "did",
    ["forgot", "lost", "hid"],
    "After that",
  ],
  [
    "The old man next door lives alone. Every Saturday, my brother and I visit him and help him ___ the house. He tells us stories while we work.",
    "clean",
    ["sell", "leave", "build"],
    "while we work",
  ],
  [
    "At the shop, the woman gave me too much change. I ___ it back to her. She thanked me and gave me an apple.",
    "gave",
    ["kept", "spent", "put"],
    "She thanked me",
  ],
  [
    "Jenny dropped her mother's favorite cup, and it broke into pieces. She felt ___. She told her mother the truth, and her mother said it was all right.",
    "sorry",
    ["proud", "glad", "bored"],
    "told her mother the truth",
  ],
  [
    "Our class planted ten trees on the hill last spring. This spring we went back. All the trees were ___, and some were taller than us.",
    "alive",
    ["dead", "gone", "cut"],
    "some were taller than us",
  ],
  [
    "David lost his way in the old town. He didn't have a map, so he ___ a policeman for help. The policeman walked with him to the station.",
    "asked",
    ["told", "called", "followed"],
    "for help",
  ],
  [
    "Mary had a cold and couldn't go to the concert. Her friend ___ it on her phone and sent her the video. Mary enjoyed it in bed.",
    "recorded",
    ["missed", "sold", "forgot"],
    "sent her the video",
  ],
  [
    "When the power went off, the whole house was dark. Dad found some ___, and we sat around them and told stories.",
    "candles",
    ["books", "chairs", "cups"],
    "the whole house was dark",
  ],
  [
    "Tom is not tall, but he loves basketball. He practices hard and passes the ball well. The coach says he is the most ___ player on the team.",
    "useful",
    ["useless", "famous", "careless"],
    "practices hard and passes the ball well",
  ],
  [
    "Linda saved her pocket money for six months. At last she had ___ money to buy a new bike, and she rode it to school the next day.",
    "enough",
    ["little", "no", "less"],
    "rode it to school",
  ],
  [
    "The bus was full, and an old woman got on. A boy ___ up and gave her his seat. She smiled and thanked him.",
    "stood",
    ["sat", "woke", "gave"],
    "gave her his seat",
  ],
  [
    "I wanted to make a cake for Mum's birthday, but I had never made one before. I followed a recipe carefully, and the cake was ___. Mum ate two pieces!",
    "delicious",
    ["awful", "dry", "small"],
    "Mum ate two pieces",
  ],
  [
    "Kate wanted to see the sunrise from the top of the mountain, so she got up at four. It was ___ and cold, but the view was worth it.",
    "dark",
    ["bright", "hot", "noisy"],
    "got up at four",
  ],
  [
    "Peter's English was poor at first. He read a short English story every night and wrote down new words. By the end of the year his English had ___ a lot.",
    "improved",
    ["changed", "stopped", "fallen"],
    "read ... every night",
  ],
  [
    "There was a big storm last night. This morning, many branches were lying on the road, and people came out to ___ them away.",
    "clear",
    ["throw", "give", "keep"],
    "lying on the road",
  ],
  [
    "Anna's new classmate, Wang Fang, came from another city. Anna showed her around the school and ___ her where the library was.",
    "showed",
    ["asked", "hid", "said"],
    "where the library was",
  ],
  [
    "Our neighbor's cat climbed up a tall tree and couldn't get down. It cried for hours. In the end, a man with a long ___ climbed up and brought it down.",
    "ladder",
    ["rope", "stick", "box"],
    "climbed up",
  ],
  [
    "Every summer my family goes to the seaside. This year it was too hot to stay on the beach, so we ___ in the sea most of the day.",
    "swam",
    ["slept", "walked", "read"],
    "in the sea",
  ],
  [
    "Leo was very nervous before the singing competition. His mother said, 'Just enjoy it.' He sang ___, and he won second prize.",
    "happily",
    ["sadly", "angrily", "badly"],
    "Just enjoy it",
  ],
  [
    "The school library got two hundred new books last month. Now there are so ___ books that the students don't know which to read first.",
    "many",
    ["few", "much", "little"],
    "don't know which to read first",
  ],
  [
    "Mr. Li has taught at our school for thirty years. Next month he will ___, and all his students are going to give him a party.",
    "retire",
    ["arrive", "begin", "return"],
    "for thirty years",
  ],
];

const clozeWhy = (w: string, clue: string): Text =>
  t(
    `*${w}* is good English on its own, but it does not fit *${clue}*: read the sentence again with it in place.`,
    `*${w}* 本身没有错，但与 *${clue}* 不相符：把它放进去再读一遍句子。`,
  );

/** solvedCloze turns a cloze gap into a choice whose solution names the words that decide it. */
const solvedCloze = ([shown, right, wrong, clue]: ClozeItem): SolvedChoice => ({
  shown: shownGap(shown),
  right,
  wrong,
  whyNot: wrong.map((w) => clozeWhy(w, clue)),
  solution: joinText([
    t(`The words *${clue}* decide the gap: only **${right}** agrees with them.`, `*${clue}* 决定了空格的词：只有 **${right}** 与之相符。`),
    same(quote(filled(shown, right))),
    t(
      `**Check.** Read the sentence with **${right}** in place: it should agree with *${clue}* and sound natural.`,
      `**检验。** 把 **${right}** 代回去读一遍：它要与 *${clue}* 一致，读起来自然。`,
    ),
  ]),
});

const clozeQuestion = t("Choose the word that best fits the gap.", "选出最适合填入空格的词。");

/** zhongkaoCloze is the cloze of the Zhongkao paper, one gap at a time. */
export const zhongkaoCloze: TopicDef = examTopic({
  id: "zhongkao-cloze",
  title: t("Zhongkao Cloze", "中考完形填空"),
  summary: t(
    "Choose the word of four that fits a gap, as in the cloze of the Zhongkao: first in a sentence, then in a short story.",
    "按照中考完形填空的形式，从四个词中选出适合空格的一个：先是单句，再是小故事。",
  ),
  intro: t(
    "In a cloze, the four options are usually the same kind of word, so the answer comes from meaning: a reason, a result or what happens next.",
    "完形填空的四个选项通常词性相同，答案要靠意思来定：原因、结果，或者接下来发生的事。",
  ),
  strand: "vocabulary",
  prerequisites: ["expanding-with-because-but-so"],
  encompasses: [],
  xp: 8,
  points: [
    point(
      "zhongkao-cloze-sentence",
      t("Gaps a sentence decides", "单句决定的空格"),
      t(
        "Find the words in the sentence that the gap must agree with: a reason after *because* or *so*, a result, a word such as *but* or *too*, or a fixed partner such as *good at* or *put on*. Then choose the word that makes the whole sentence true.\n\n> **Watch out.** Read to the end of the sentence before you choose: the deciding words often come after the gap.",
        "找出句子中与空格相呼应的词：*because* 或 *so* 引出的原因、结果，*but*、*too* 这样的词，或者 *good at*、*put on* 这样的固定搭配。然后选出使整句话合理的词。\n\n> **注意。** 选之前要把句子读完：起决定作用的词常常在空格后面。",
      ),
      solvedChoiceGenerator(clozeQuestion, sentenceCloze.map(solvedCloze)),
    ),
    point(
      "zhongkao-cloze-story",
      t("Gaps a story decides", "上下文决定的空格"),
      t(
        "In a short story, several words may fit the sentence with the gap. Read the sentences before and after it: what happened, how the person feels and words such as *but*, *so* and *instead* show which word the story needs.\n\n> **Watch out.** A word that fits its own sentence is still wrong if the next sentence says the opposite: check the gap against the sentence after it.",
        "在小故事里，好几个词可能都能放进空格所在的句子。要读空格前后的句子：发生了什么、人物有什么感受，以及 *but*、*so*、*instead* 这样的词，都表明故事需要哪个词。\n\n> **注意。** 一个词即使放进本句说得通，如果下一句说的是相反的意思，它仍然是错的：要用空格后面的句子来检验。",
      ),
      solvedChoiceGenerator(clozeQuestion, storyCloze.map(solvedCloze)),
    ),
  ],
});

// Word forms.

type VerbKind = "past" | "present-perfect" | "continuous" | "future" | "third-person" | "to-verb" | "ing";
type WordKind = "plural" | "comparative" | "superlative" | "adverb" | "pronoun" | "ordinal" | "adjective";

const verbWhy: Record<VerbKind, Text> = {
  past: t(
    "A time in the past, such as *yesterday*, *last week* or *ago*, needs the past simple.",
    "*yesterday*、*last week*、*ago* 等表示过去的时间，要用一般过去时。",
  ),
  "present-perfect": t(
    "*Already*, *yet*, *ever*, *never*, *just* or *since* and *for* with a time up to now need the present perfect: *have* or *has* and the past participle.",
    "*already*、*yet*、*ever*、*never*、*just*，或表示到现在为止的 *since*、*for*，要用现在完成时：*have* 或 *has* 加过去分词。",
  ),
  continuous: t(
    "*Look!*, *Listen!*, *now* or *at that time* show an action going on, so the verb is *be* and *-ing*, in the present or the past.",
    "*Look!*、*Listen!*、*now* 或 *at that time* 表示动作正在进行，所以用 *be* 加 -ing，分现在和过去。",
  ),
  future: t(
    "*Tomorrow*, *next* and *in* a time to come need the future: *will* or *be going to* and the verb.",
    "*tomorrow*、*next* 以及表示将来的 *in* 要用将来时：*will* 或 *be going to* 加动词原形。",
  ),
  "third-person": t(
    "A habit in the present with *he*, *she*, *it* or one person or thing as the subject adds *-s* or *-es* to the verb.",
    "表示现在的习惯、主语是 *he*、*she*、*it* 或单个人和物时，动词加 -s 或 -es。",
  ),
  "to-verb": t(
    "Verbs such as *want*, *decide*, *hope*, *plan* and *forget* are followed by *to* and the verb.",
    "*want*、*decide*、*hope*、*plan*、*forget* 等动词后面接 to 加动词原形。",
  ),
  ing: t(
    "Words such as *enjoy*, *finish*, *keep*, *be good at* and *thank you for* are followed by the *-ing* form.",
    "*enjoy*、*finish*、*keep*、*be good at*、*thank you for* 等后面接 -ing 形式。",
  ),
};

const wordWhy: Record<WordKind, Text> = {
  plural: t(
    "A number above one, *many*, *a few* or *some* before a countable noun needs the plural.",
    "可数名词前有大于一的数字、*many*、*a few* 或 *some* 时，要用复数。",
  ),
  comparative: t(
    "*Than*, or two things compared, needs the comparative: *-er* or *more*.",
    "有 *than*，或比较两者时，要用比较级：加 -er 或用 *more*。",
  ),
  superlative: t(
    "*The* with a group, such as *in our class* or *of all*, needs the superlative: *-est* or *most*.",
    "*the* 与范围连用，如 *in our class*、*of all*，要用最高级：加 -est 或用 *most*。",
  ),
  adverb: t(
    "The word tells how someone does something, so it describes a verb and needs the adverb, usually with *-ly*.",
    "这个词说明某人怎样做事，修饰动词，所以用副词，通常加 -ly。",
  ),
  pronoun: t(
    "The pronoun changes with its place: *me*, *him*, *her*, *us*, *them* after a verb or a preposition; *my*, *his*, *their* before a noun; *mine*, *hers*, *theirs* on their own; *myself* when the subject does something to itself.",
    "代词随位置变化：动词或介词后用宾格 *me*、*him*、*her*、*us*、*them*；名词前用 *my*、*his*、*their*；单独使用用 *mine*、*hers*、*theirs*；主语作用于自身用 *myself* 等反身代词。",
  ),
  ordinal: t(
    "An order or a date needs the ordinal number: *first*, *second*, *third*, *fifth*, *twelfth*, *twentieth*, usually after *the*.",
    "表示顺序或日期要用序数词：*first*、*second*、*third*、*fifth*、*twelfth*、*twentieth*，前面通常有 *the*。",
  ),
  adjective: t(
    "The word describes a noun or comes after *be*, *feel* or *look*, so it needs the adjective, sometimes formed with *-ful*, *-y* or *un-*.",
    "这个词修饰名词，或位于 *be*、*feel*、*look* 之后，所以要用形容词，有时由 *-ful*、*-y* 或 *un-* 构成。",
  ),
};

/** FormItem is a gap with the word in brackets: the sentence, the accepted forms with the canonical first, wrong forms and the kind. */
type FormItem<K> = readonly [shown: string, accepted: readonly string[], wrong: readonly string[], kind: K];

const verbForms: readonly FormItem<VerbKind>[] = [
  ["We ___ (visit) the science museum last Sunday.", ["visited"], ["visit", "visits", "have visited"], "past"],
  ["I ___ (see) a very funny film two days ago.", ["saw"], ["see", "seen", "have seen"], "past"],
  ["She ___ (buy) a new dress for the party yesterday.", ["bought"], ["buys", "buyed", "has bought"], "past"],
  ["When I was young, I ___ (not like) vegetables.", ["didn't like", "did not like"], ["don't like", "not liked", "doesn't like"], "past"],
  ["The children ___ (go) to the zoo last weekend.", ["went"], ["go", "goes", "gone"], "past"],
  [
    "I ___ (already finish) my homework, so I can watch TV.",
    ["have already finished"],
    ["already finished", "has already finished", "already finish"],
    "present-perfect",
  ],
  ["Have you ever ___ (be) to Beijing?", ["been"], ["be", "was", "being"], "present-perfect"],
  [
    "My uncle ___ (work) in this hospital since 2015.",
    ["has worked", "has been working"],
    ["works", "worked", "have worked"],
    "present-perfect",
  ],
  [
    "They ___ (not finish) the project yet.",
    ["haven't finished", "have not finished"],
    ["didn't finish", "don't finish", "hasn't finished"],
    "present-perfect",
  ],
  [
    "She ___ (just leave); you can still catch her at the gate.",
    ["has just left"],
    ["just left", "have just left", "just leaves"],
    "present-perfect",
  ],
  ["Look! The boys ___ (play) basketball on the playground.", ["are playing"], ["play", "played", "is playing"], "continuous"],
  ["Listen! Someone ___ (sing) in the next room.", ["is singing"], ["sings", "sang", "are singing"], "continuous"],
  ["I ___ (read) a book at eight o'clock last night.", ["was reading"], ["read", "am reading", "were reading"], "continuous"],
  ["When the phone rang, we ___ (have) dinner.", ["were having"], ["had", "are having", "was having"], "continuous"],
  ["Be quiet, please. The baby ___ (sleep) now.", ["is sleeping"], ["sleeps", "slept", "was sleeping"], "continuous"],
  ["We ___ (have) an English test next Monday.", ["will have", "are going to have"], ["had", "have had", "has"], "future"],
  ["It ___ (rain) tomorrow, so take your umbrella.", ["will rain", "is going to rain"], ["rains", "rained", "is raining"], "future"],
  ["My cousin ___ (come) to see us in two weeks.", ["will come", "is going to come", "is coming"], ["came", "comes", "has come"], "future"],
  ["I think robots ___ (help) people do more housework in the future.", ["will help"], ["helped", "help", "have helped"], "future"],
  ["My father often ___ (go) to work by bike.", ["goes"], ["go", "went", "going"], "third-person"],
  ["Lucy ___ (watch) TV for an hour every evening.", ["watches"], ["watch", "watchs", "watched"], "third-person"],
  ["The shop ___ (open) at nine every morning.", ["opens"], ["open", "opened", "opening"], "third-person"],
  ["He ___ (study) English with a friend on weekends.", ["studies"], ["study", "studys", "studied"], "third-person"],
  ["I want ___ (be) a doctor when I grow up.", ["to be"], ["be", "being", "am"], "to-verb"],
  ["We decided ___ (walk) home because the weather was fine.", ["to walk"], ["walk", "walking", "walked"], "to-verb"],
  ["Don't forget ___ (turn) off the lights when you leave.", ["to turn"], ["turn", "turning", "turned"], "to-verb"],
  ["They hope ___ (win) the next match.", ["to win"], ["win", "winning", "won"], "to-verb"],
  ["My sister enjoys ___ (draw) pictures of animals.", ["drawing"], ["draw", "to draw", "drew"], "ing"],
  ["Have you finished ___ (clean) your room?", ["cleaning"], ["clean", "to clean", "cleaned"], "ing"],
  ["Thank you for ___ (invite) me to your party.", ["inviting"], ["invite", "to invite", "invited"], "ing"],
  ["She is good at ___ (swim) and won a prize last year.", ["swimming"], ["swim", "swiming", "to swim"], "ing"],
  ["He kept ___ (practice) until he got it right.", ["practicing", "practising"], ["practice", "to practice", "practiced"], "ing"],
];

const wordForms: readonly FormItem<WordKind>[] = [
  ["There are three ___ (box) on the table.", ["boxes"], ["box", "boxs", "boxies"], "plural"],
  ["Many ___ (child) like playing in the snow.", ["children"], ["child", "childs", "childrens"], "plural"],
  ["I bought some ___ (tomato) at the market.", ["tomatoes"], ["tomato", "tomatos", "tomatoe"], "plural"],
  ["Two ___ (woman) are waiting at the bus stop.", ["women"], ["woman", "womans", "womens"], "plural"],
  ["We need a few ___ (knife) to cut the cake.", ["knives"], ["knife", "knifes", "knive"], "plural"],
  ["This bag is ___ (heavy) than that one.", ["heavier"], ["heavy", "heaviest", "more heavy"], "comparative"],
  ["Summer here is much ___ (hot) than spring.", ["hotter"], ["hot", "hoter", "hottest"], "comparative"],
  [
    "Reading on paper is ___ (comfortable) for my eyes than reading on a screen.",
    ["more comfortable"],
    ["comfortable", "comfortabler", "most comfortable"],
    "comparative",
  ],
  ["My English is ___ (good) now than it was last year.", ["better"], ["good", "best", "gooder"], "comparative"],
  ["Ann is the ___ (tall) girl in our class.", ["tallest"], ["taller", "tall", "most tall"], "superlative"],
  [
    "This is the ___ (interesting) book I have ever read.",
    ["most interesting"],
    ["more interesting", "interesting", "interestingest"],
    "superlative",
  ],
  ["Of all the seasons, winter is the ___ (bad) for me.", ["worst"], ["worse", "baddest", "bad"], "superlative"],
  ["The Yangtze is the ___ (long) river in China.", ["longest"], ["longer", "long", "most long"], "superlative"],
  ["Please write ___ (careful) and check your spelling.", ["carefully"], ["careful", "carefuly", "care"], "adverb"],
  ["The old man walked ___ (slow) across the street.", ["slowly"], ["slow", "slowlly", "slower"], "adverb"],
  ["She answered all the questions ___ (correct).", ["correctly"], ["correct", "correctlly", "corrected"], "adverb"],
  ["___ (lucky), nobody was hurt in the accident.", ["Luckily"], ["Lucky", "Luckly", "Luck"], "adverb"],
  ["Mr. Green teaches ___ (we) music this year.", ["us"], ["we", "our", "ours"], "pronoun"],
  ["Is this pen yours or ___ (she)?", ["hers"], ["she", "her", "she's"], "pronoun"],
  ["The children made the cards all by ___ (they).", ["themselves"], ["them", "their", "theirs"], "pronoun"],
  ["Tom and I often do ___ (we) homework together.", ["our"], ["we", "us", "ours"], "pronoun"],
  ["Please give the book to ___ (he) when you see him.", ["him"], ["he", "his", "himself"], "pronoun"],
  ["Sunday is the ___ (one) day of the week in many calendars.", ["first"], ["one", "oneth", "once"], "ordinal"],
  ["My birthday is on the ___ (twelve) of May.", ["twelfth"], ["twelve", "twelveth", "twelfeth"], "ordinal"],
  ["We live on the ___ (five) floor.", ["fifth"], ["five", "fiveth", "fifty"], "ordinal"],
  ["September is the ___ (nine) month of the year.", ["ninth"], ["nine", "nineth", "ninety"], "ordinal"],
  ["This year is the ___ (twenty) birthday of our school.", ["twentieth"], ["twenty", "twentyth", "twentys"], "ordinal"],
  ["It was a ___ (sun) day, so we went to the beach.", ["sunny"], ["sun", "suny", "sunshine"], "adjective"],
  ["Thank you for your ___ (help) advice.", ["helpful"], ["help", "helpless", "helping"], "adjective"],
  ["The story is so ___ (interest) that I read it twice.", ["interesting"], ["interest", "interested", "interestingly"], "adjective"],
  ["Don't be ___ (care) with matches; they can start a fire.", ["careless"], ["care", "carefully", "carelessly"], "adjective"],
  ["I was ___ (happy) because I lost the game, but I soon felt better.", ["unhappy"], ["happy", "happily", "happiness"], "adjective"],
];

/** formWhyNot explains a wrong form: what it would mean or why it is not a form of English at all. */
const formWhyNot =
  (why: Text): WhyNot =>
  (wrong, right) =>
    joinText([
      t(`*${wrong}* is not the form this gap needs; the gap needs *${right}*.`, `*${wrong}* 不是这个空格需要的形式；应填 *${right}*。`),
      why,
    ]);

/** formItem turns a gap with a word in brackets into a typed item whose solution names the rule. */
function formItem<K extends string>(whys: Record<K, Text>) {
  return ([shown, accepted, wrong, kind]: FormItem<K>): GapItem => {
    const word = accepted[0] as string;
    return {
      shown: shownGap(shown),
      accepted,
      canonical: word,
      wrong,
      whyNot: formWhyNot(whys[kind]),
      solution: joinText([
        whys[kind],
        same(quote(filled(shown, word))),
        t(
          `**Check.** Read the sentence with **${word}** in place, and check its time words and the word before and after the gap.`,
          `**检验。** 把 **${word}** 代回句子读一遍，核对句中的时间词以及空格前后的词。`,
        ),
      ]),
    };
  };
}

const formQuestion = t(
  "Type the right form of the word in brackets to complete the sentence.",
  "用括号内所给词的适当形式完成句子，输入答案。",
);

/** zhongkaoWordForms is the filling of gaps with the right form of a given word, as Zhongkao papers set it. */
export const zhongkaoWordForms: TopicDef = examTopic({
  id: "zhongkao-word-forms",
  title: t("Word Forms in Context", "用所给词的适当形式填空"),
  summary: t(
    "Write the right form of a word given in brackets, as Zhongkao papers ask: first verbs in their tenses and patterns, then nouns, adjectives, adverbs, pronouns and numbers.",
    "按照中考的要求，写出括号中所给词的适当形式：先是动词的时态和用法，再是名词、形容词、副词、代词和数词。",
  ),
  intro: t(
    "The word is given, so the question is only its form. The words around the gap decide it: a time word decides a tense, *than* a comparative, a number a plural.",
    "词已经给出，要判断的只是它的形式。空格周围的词决定答案：时间词决定时态，*than* 决定比较级，数字决定复数。",
  ),
  strand: "grammar",
  prerequisites: ["present-perfect-with-just-already-and-yet", "comparatives-and-superlatives", "verbs-followed-by-to"],
  encompasses: [
    { topic: "present-perfect-with-just-already-and-yet", weight: 0.2 },
    { topic: "comparatives-and-superlatives", weight: 0.2 },
  ],
  xp: 8,
  points: [
    point(
      "zhongkao-verb-forms",
      t("Verbs", "动词"),
      t(
        "First find the time of the sentence: *yesterday* and *ago* need the past; *already*, *yet*, *ever* and *since* the present perfect; *Look!* and *now* the continuous; *tomorrow* and *next* the future; and a habit with *he* or *she* adds *-s*. If the sentence already has a verb, the given one follows it: *to* and the verb after *want* or *decide*, *-ing* after *enjoy*, *finish* or a preposition.\n\n> **Watch out.** Check the subject too: *My uncle has worked*, not *have worked*, and *They haven't*, not *hasn't*.",
        "先确定句子的时间：*yesterday*、*ago* 用过去时；*already*、*yet*、*ever*、*since* 用现在完成时；*Look!*、*now* 用进行时；*tomorrow*、*next* 用将来时；*he* 或 *she* 的习惯动作要加 -s。如果句子已经有谓语动词，所给动词就跟在它后面：*want*、*decide* 后用 to 加动词原形，*enjoy*、*finish* 或介词后用 -ing。\n\n> **注意。** 还要核对主语：*My uncle has worked*，不是 *have worked*；*They haven't*，不是 *hasn't*。",
      ),
      gapGenerator("word-form", formQuestion, verbForms.map(formItem(verbWhy))),
    ),
    point(
      "zhongkao-other-forms",
      t("Nouns, adjectives, adverbs, pronouns and numbers", "名词、形容词、副词、代词和数词"),
      t(
        "Decide what kind of word the gap needs from the words beside it. After a number above one or *many*: a plural noun. With *than*: a comparative; with *the* and *in our class*: a superlative. Telling how someone does something: an adverb in *-ly*. After a verb or a preposition: *me*, *him*, *us*; before a noun: *my*, *our*. An order or a date: *first*, *fifth*, *twelfth*.\n\n> **Watch out.** Some forms are irregular: *children*, *women*, *knives*, *better*, *worst*, *ninth*, *twelfth*, *twentieth*.",
        "根据空格旁边的词判断需要什么词。大于一的数字或 *many* 后：名词复数。有 *than*：比较级；有 *the* 和 *in our class*：最高级。说明怎样做事：以 -ly 结尾的副词。动词或介词后：*me*、*him*、*us*；名词前：*my*、*our*。表示顺序或日期：*first*、*fifth*、*twelfth*。\n\n> **注意。** 有些形式是不规则的：*children*、*women*、*knives*、*better*、*worst*、*ninth*、*twelfth*、*twentieth*。",
      ),
      gapGenerator("word-form", formQuestion, wordForms.map(formItem(wordWhy))),
    ),
  ],
});
