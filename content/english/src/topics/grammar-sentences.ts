// Grammar: what a sentence is made of, up to its verbs and agreement.

import { type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point, typed, typedGenerator } from "@ga/subject-english";
import { everyPair } from "../levels/words.ts";
import { simpleVerbTensesIrregularPastNot } from "./mistakes.ts";

const subjectBank: readonly ChoiceItem[] = [
  ["The tired farmer fed the horses.", "The tired farmer", ["fed the horses", "the horses"]],
  ["My older sister plays the piano.", "My older sister", ["plays the piano", "the piano"]],
  ["A cold wind came across the lake.", "A cold wind", ["came across the lake", "the lake"]],
  ["Three small boats moved slowly down the river.", "Three small boats", ["moved slowly down the river", "the river"]],
  ["Our new neighbor baked bread for everyone.", "Our new neighbor", ["baked bread for everyone", "bread"]],
  ["The red kite tangled in the branches.", "The red kite", ["tangled in the branches", "the branches"]],
  ["Dr. Patel checked the patient's chart.", "Dr. Patel", ["checked the patient's chart", "the patient's chart"]],
  ["Wild rabbits live under the old shed.", "Wild rabbits", ["live under the old shed", "the old shed"]],
  ["The heavy door closed behind them.", "The heavy door", ["closed behind them", "them"]],
  ["Every student in the class voted.", "Every student in the class", ["voted", "the class"]],
];

const predicateBank: readonly ChoiceItem[] = [
  ["The hungry puppy chewed my shoe.", "chewed my shoe", ["The hungry puppy", "my shoe"]],
  ["Lena painted a picture on the wall.", "painted a picture on the wall", ["Lena", "a picture"]],
  ["The old clock stopped at noon.", "stopped at noon", ["The old clock", "noon"]],
  ["Two birds from the north landed on the lake.", "landed on the lake", ["Two birds from the north", "the lake"]],
  ["My uncle fixes bicycles in his garage.", "fixes bicycles in his garage", ["My uncle", "bicycles"]],
  ["The bright stars appeared after sunset.", "appeared after sunset", ["The bright stars", "sunset"]],
  ["The baker on our corner sold the last loaf.", "sold the last loaf", ["The baker on our corner", "the last loaf"]],
  ["A small crowd waited outside the theater.", "waited outside the theater", ["A small crowd", "the theater"]],
  ["The river behind the farm flooded the lower fields.", "flooded the lower fields", ["The river behind the farm", "the lower fields"]],
  [
    "Every player on our soccer team practiced before the game.",
    "practiced before the game",
    ["Every player on our soccer team", "the game"],
  ],
];

const movedSubjectBank: readonly ChoiceItem[] = [
  ["After the long assembly, the students returned to class.", "the students", ["the long assembly", "class"]],
  ["Under the bridge, a big bird waited for fish.", "a big bird", ["the bridge", "fish"]],
  ["During the big storm, the lights went out.", "the lights", ["the big storm", "out"]],
  ["In the morning, my brother walks the dog.", "my brother", ["the morning", "the dog"]],
  ["Behind the barn, the children built a fort.", "the children", ["the barn", "a fort"]],
  ["Across the street, a new shop opened.", "a new shop", ["the street", "opened"]],
  ["Without a detailed map, the hikers lost the trail.", "the hikers", ["a detailed map", "the trail"]],
  ["Near the door, a wet umbrella dripped.", "a wet umbrella", ["the door", "dripped"]],
  ["Before the holiday dinner, the twins set the table.", "the twins", ["the holiday dinner", "the table"]],
  ["At the end of the race, the runners rested.", "the runners", ["the race", "the end"]],
];

const nounBank: readonly ChoiceItem[] = [
  ["The quiet library opened late.", "library", ["quiet", "opened", "late"]],
  ["She carefully wrapped the gift.", "gift", ["She", "carefully", "wrapped"]],
  ["We quickly crossed the bridge.", "bridge", ["We", "quickly", "crossed"]],
  ["The tall firefighter climbed down.", "firefighter", ["tall", "climbed", "down"]],
  ["They sang loudly at the concert.", "concert", ["They", "sang", "loudly"]],
  ["His honesty surprised me.", "honesty", ["His", "surprised", "me"]],
  ["The sleepy kitten purred softly.", "kitten", ["sleepy", "purred", "softly"]],
  ["Nobody saw the bright comet.", "comet", ["Nobody", "saw", "bright"]],
  ["I felt great joy today.", "joy", ["I", "felt", "great"]],
  ["The tall trees swayed gently.", "trees", ["tall", "swayed", "gently"]],
];

const pronounBank: readonly ChoiceItem[] = [
  ["Sam lost the keys, but he found them later.", "them", ["keys", "lost", "later"]],
  ["The girls waved when they saw the bus.", "they", ["girls", "waved", "bus"]],
  ["Nina called us from the station.", "us", ["Nina", "called", "station"]],
  ["The cat washed its face.", "its", ["cat", "washed", "face"]],
  ["Our teacher gave me a new book.", "me", ["teacher", "gave", "book"]],
  ["The boys said the idea was theirs.", "theirs", ["boys", "said", "idea"]],
  ["Mara thanked her coach.", "her", ["Mara", "thanked", "coach"]],
  ["When the bell rang, it startled the dog.", "it", ["bell", "rang", "dog"]],
  ["You left the gate open.", "You", ["left", "gate", "open"]],
  ["The workers ate lunch, and then they went home.", "they", ["workers", "lunch", "home"]],
];

const pronounFormBank: readonly ChoiceItem[] = [
  ["Marcus is late, so ___ will miss the bus.", "he", ["him", "his"]],
  ["Please give the letter to ___. (Ana)", "her", ["she", "hers"]],
  ["My friends and ___ went to the park.", "I", ["me", "my"]],
  ["The coach thanked Theo and ___.", "me", ["I", "mine"]],
  ["The dogs wagged ___ tails.", "their", ["them", "they"]],
  ["___ are going to the museum on Friday. (my class and I)", "We", ["Us", "Our"]],
  ["Aunt Rosa invited ___ to dinner. (my family and me)", "us", ["we", "our"]],
  ["The robot lifted ___ arm.", "its", ["it", "it's"]],
  ["Jin and ___ wrote the report. (Priya)", "she", ["her", "hers"]],
  ["This coat belongs to Omar, so it is ___.", "his", ["he", "him"]],
];

/** missingKinds are what a group of words can be: complete, or a fragment missing its subject or its predicate. */
const missingKinds = ["Complete sentence", "Fragment with no subject", "Fragment with no predicate"] as const;
const missing = (s: string, kind: 0 | 1 | 2): ChoiceItem => [s, missingKinds[kind], missingKinds.filter((_, i) => i !== kind)];

/** clauseKinds are what a group of words with a word like *because* can be. */
const clauseKinds = ["Complete sentence", "Fragment left unfinished", "Fragment with no subject"] as const;
const unfinished = (s: string, complete: boolean): ChoiceItem => {
  const kind = complete ? 0 : 1;
  return [s, clauseKinds[kind], clauseKinds.filter((_, i) => i !== kind)];
};

const missingPartBank: readonly ChoiceItem[] = [
  missing("The small boat near the shore.", 2),
  missing("The small boat moved near the beach.", 0),
  missing("Ran all the way to school.", 1),
  missing("Tess ran all the way to school.", 0),
  missing("My favorite song on the radio.", 2),
  missing("My favorite song played on the radio.", 0),
  missing("Jumped over the fence and kept going.", 1),
  missing("The horse jumped over the fence.", 0),
  missing("A box of old photographs in the attic.", 2),
  missing("We found old photographs in the attic.", 0),
  missing("Barked at the mail carrier all morning.", 1),
];

const clauseFragmentBank: readonly ChoiceItem[] = [
  unfinished("Because the road was closed.", false),
  unfinished("The road was closed.", true),
  unfinished("When the rain finally stopped.", false),
  unfinished("When the rain finally stopped, we went out.", true),
  unfinished("Although she practiced every day.", false),
  unfinished("She practiced every day.", true),
  unfinished("If you see my brother.", false),
  unfinished("If you see my brother, tell him to call.", true),
  unfinished("Since the store opened last year.", false),
  unfinished("We left because the store closed.", true),
];

const fixFragmentBank: readonly ChoiceItem[] = [
  [
    "The tall man in the green coat.",
    "The tall man in the green coat waved.",
    ["The tall man and the green coat.", "The tall man in the green coat with the shiny buttons."],
  ],
  ["Sang in the school play.", "Lucia sang in the school play.", ["Singing in the school play.", "Sang in the play at school."]],
  [
    "Because it was too cold.",
    "We stayed inside because it was too cold.",
    ["Because it was much too cold outside all afternoon.", "Because of it was too cold."],
  ],
  [
    "A jar of honey on the shelf.",
    "A jar of honey sat on the shelf.",
    ["A jar of honey sitting on the shelf.", "A jar on the shelf of honey."],
  ],
  ["After the game ended.", "After the game ended, we went home.", ["After the game ended today.", "After the game and the end."]],
  [
    "Barked at the mail carrier.",
    "The dog barked at the mail carrier.",
    ["Barking at the mail carrier.", "Barked loudly at the mail carrier again and again."],
  ],
  ["When the bell rings.", "When the bell rings, line up at the door.", ["When the bell rings loudly.", "When the bell and the door."]],
  [
    "The last slice of pizza.",
    "Dad ate the last slice of pizza.",
    ["The very last slice of the cheesy pizza from dinner.", "The last slice of the pizza."],
  ],
];

const tenseBank: readonly ChoiceItem[] = [
  ["Yesterday, we ___ a movie.", "watched", ["watch", "will watch"]],
  ["Tomorrow, the class ___ the museum.", "will visit", ["visited", "visits"]],
  ["Every morning, my dad ___ coffee.", "makes", ["made", "will make"]],
  ["Last week, the team ___ two games.", "played", ["plays", "will play"]],
  ["Next year, my sister ___ college.", "will start", ["started", "starts"]],
  ["In summer, the sun usually ___ at six.", "rises", ["rose", "will rise"]],
  ["Last night, I ___ my homework.", "finished", ["finish", "will finish"]],
  ["In two days, they ___ home.", "will return", ["returned", "return"]],
  ["Each spring, the birds ___ north.", "fly", ["flew", "will fly"]],
  ["Two years ago, she ___ to Canada.", "moved", ["moves", "will move"]],
];

const irregularBank = [
  typed("Today I go. Yesterday I ___.", "went", ["goed", "gone"]),
  typed("Today we run. Yesterday we ___.", "ran", ["runned", "run"]),
  typed("Today she writes. Yesterday she ___.", "wrote", ["writed", "written"]),
  typed("Today they eat. Yesterday they ___.", "ate", ["eated", "eaten"]),
  typed("Today he brings. Yesterday he ___.", "brought", ["bringed", "brang"]),
  typed("Today I think. Yesterday I ___.", "thought", ["thinked", "thoght"]),
  typed("Today we swim. Yesterday we ___.", "swam", ["swimmed", "swum"]),
  typed("Today the bell rings. Yesterday the bell ___.", "rang", ["ringed", "rung"]),
  typed("Today you catch. Yesterday you ___.", "caught", ["catched", "cought"]),
  typed("Today the water freezes. Yesterday the water ___.", "froze", ["freezed", "frozen"]),
];

const agreementBank: readonly ChoiceItem[] = [
  ["The dog ___ at strangers.", "barks", ["bark", "barking"]],
  ["The dogs ___ at strangers.", "bark", ["barks", "barking"]],
  ["My brother ___ the piano.", "plays", ["play", "playing"]],
  ["These apples ___ sweet.", "taste", ["tastes", "tasting"]],
  ["She ___ to school.", "walks", ["walk", "walking"]],
  ["They ___ near the river.", "live", ["lives", "living"]],
  ["The teacher ___ the answer.", "knows", ["know", "knowing"]],
  ["The children ___ a story.", "want", ["wants", "wanting"]],
  ["He ___ his lunch every day.", "packs", ["pack", "packing"]],
  ["Birds ___ nests in spring.", "build", ["builds", "building"]],
];

const hardAgreementBank: readonly ChoiceItem[] = [
  ["The box of crayons ___ on the desk.", "is", ["are", "am"]],
  ["The keys to the car ___ missing.", "are", ["is", "am"]],
  ["One of the students ___ absent.", "is", ["are", "am"]],
  ["The flowers in the vase ___ wilting.", "are", ["is", "am"]],
  ["Tom and Ana ___ the same bus.", "ride", ["rides", "riding"]],
  ["A bowl of cherries ___ on the table.", "sits", ["sit", "sitting"]],
  ["The sound of the waves ___ me calm.", "keeps", ["keep", "keeping"]],
  ["My cousin and her friends ___ soccer.", "play", ["plays", "playing"]],
  ["The pages of this book ___ torn.", "are", ["is", "am"]],
  ["The leader of the hikers ___ the map.", "carries", ["carry", "carrying"]],
];

const antecedentBank: readonly ChoiceItem[] = [
  ["The students opened ___ books.", "their", ["his", "its"]],
  ["The company lowered ___ prices.", "its", ["their", "his"]],
  ["Maria forgot ___ jacket.", "her", ["their", "its"]],
  ["The bird fed ___ chicks.", "its", ["their", "them"]],
  ["The players shook ___ opponents' hands.", "their", ["its", "her"]],
  ["Ben lost ___ pencil.", "his", ["their", "its"]],
  ["The trees dropped ___ leaves.", "their", ["its", "his"]],
  ["The team won ___ final game.", "its", ["his", "her"]],
  ["The sisters shared ___ snacks.", "their", ["her", "its"]],
  ["The river overflowed ___ banks.", "its", ["their", "his"]],
];

const clearReferenceBank: readonly ChoiceItem[] = [
  [
    "Which sentence makes it clear who was late?",
    'Jon told Eli, "I am late."',
    ["Jon told Eli that he was late.", "Jon and Eli said he was late."],
  ],
  [
    "Which sentence makes it clear what broke?",
    "The vase broke when I set it on the table.",
    ["When I set the vase on the table, it broke.", "The vase and the table: it broke."],
  ],
  [
    "Which sentence makes it clear who won?",
    "Ella won when she played against Grace.",
    ["When Ella played Grace, she won.", "Ella played Grace and she won."],
  ],
  [
    "Which sentence makes it clear what was heavy?",
    "I took the box off the shelf because the box was heavy.",
    ["I took the box off the shelf because it was heavy.", "The box and the shelf, it was heavy."],
  ],
  [
    "Which sentence makes it clear who was angry?",
    "Rosa was angry when she spoke to Mia.",
    ["When Rosa spoke to Mia, she was angry.", "Rosa spoke to Mia, and she was angry."],
  ],
  [
    "Which sentence makes it clear what needed cleaning?",
    "Clean the bowl after you take the fruit out of it.",
    ["Take the fruit out of the bowl and clean it.", "Take it out of the bowl and clean it."],
  ],
  [
    "Which sentence makes it clear who needed help?",
    "Kai needed help, so he called Noah.",
    ["Kai called Noah because he needed help.", "When Kai called Noah, he needed help."],
  ],
  [
    "Which sentence makes it clear what was new?",
    "The bike was new, and it hit the car.",
    ["The bike hit the car, and it was new.", "When the bike hit the car, it was new."],
  ],
];

/** entry returns the entry of a feedback table, failing loudly when a bank uses an option the table does not cover. */
function entry<V>(table: Readonly<Record<string, V>>, key: string): V {
  const found = table[key];
  if (found === undefined) throw new Error(`no feedback for the option "${key}"`);
  return found;
}

type WordClass = "noun" | "verb" | "adjective" | "adverb" | "pronoun";

const wordClass: Readonly<Record<string, WordClass>> = {
  quiet: "adjective",
  opened: "verb",
  late: "adverb",
  She: "pronoun",
  carefully: "adverb",
  wrapped: "verb",
  We: "pronoun",
  quickly: "adverb",
  crossed: "verb",
  brave: "adjective",
  climbed: "verb",
  down: "adverb",
  They: "pronoun",
  sang: "verb",
  loudly: "adverb",
  His: "pronoun",
  surprised: "verb",
  me: "pronoun",
  sleepy: "adjective",
  purred: "verb",
  softly: "adverb",
  Nobody: "pronoun",
  saw: "verb",
  bright: "adjective",
  I: "pronoun",
  felt: "verb",
  great: "adjective",
  tall: "adjective",
  swayed: "verb",
  gently: "adverb",
  keys: "noun",
  lost: "verb",
  later: "adverb",
  girls: "noun",
  waved: "verb",
  bus: "noun",
  Nina: "noun",
  called: "verb",
  station: "noun",
  cat: "noun",
  licked: "verb",
  paw: "noun",
  washed: "verb",
  face: "noun",
  teacher: "noun",
  gave: "verb",
  book: "noun",
  boys: "noun",
  said: "verb",
  idea: "noun",
  Mara: "noun",
  thanked: "verb",
  coach: "noun",
  bell: "noun",
  rang: "verb",
  dog: "noun",
  left: "verb",
  gate: "noun",
  open: "adjective",
  workers: "noun",
  lunch: "noun",
  home: "adverb",
};

const classMeaning: Readonly<Record<WordClass, readonly [en: string, zh: string]>> = {
  noun: ["names a person, place or thing directly", "直接为人、地点或事物命名"],
  verb: ["shows an action, so it is a verb", "表示动作，所以是动词"],
  adjective: ["describes a noun, so it is an adjective", "描述名词，所以是形容词"],
  adverb: ["tells how, when or where something happens, so it is an adverb", "说明事情怎样、何时或在哪里发生，所以是副词"],
  pronoun: ["stands in for a noun, so it is a pronoun", "代替名词，所以是代词"],
};

const notNoun = (wrong: string) => {
  const [en, zh] = classMeaning[entry(allWordClass, wrong)];
  return t(
    `“${wrong}” ${en}. A noun names a person, place, thing or idea itself; try putting *the* in front of the word.`,
    `“${wrong}” ${zh}。名词本身为人、地点、事物或概念命名；试试在词前加 *the*。`,
  );
};

const notPronoun = (wrong: string) => {
  const [en, zh] = classMeaning[entry(allWordClass, wrong)];
  return t(
    `“${wrong}” ${en}. A pronoun is a short word such as *he* or *them* that takes the place of a noun.`,
    `“${wrong}” ${zh}。代词是 *he*、*them* 这类代替名词的短词。`,
  );
};

type PronounForm = "subject" | "object" | "owner" | "it" | "contraction";

const pronounForm: Readonly<Record<string, PronounForm>> = {
  he: "subject",
  she: "subject",
  i: "subject",
  we: "subject",
  they: "subject",
  him: "object",
  her: "object",
  me: "object",
  them: "object",
  us: "object",
  his: "owner",
  hers: "owner",
  my: "owner",
  mine: "owner",
  our: "owner",
  their: "owner",
  it: "it",
  "it's": "contraction",
};

const formFeedback: Readonly<Record<PronounForm, (wrong: string) => readonly [en: string, zh: string]>> = {
  subject: (w) => [
    `“${w}” is the form for the one doing the action, before a verb. Try the pronoun alone in the sentence to hear whether that is its job here.`,
    `“${w}” 是动作发出者的形式，用在动词前。把代词单独放进句子里读一读，听听它在这里是不是这个作用。`,
  ],
  object: (w) => [
    `“${w}” is the form used after a verb or a word like *to*. Try the pronoun alone in the sentence to hear whether that is its job here.`,
    `“${w}” 是用在动词或 *to* 之类的词后面的形式。把代词单独放进句子里读一读，听听它在这里是不是这个作用。`,
  ],
  owner: (w) => [
    `“${w}” shows ownership. Ask whether the word in the gap owns something here, or acts or receives the action.`,
    `“${w}” 表示所属。想一想空格里的词在这里是拥有某物，还是发出或承受动作。`,
  ],
  it: (w) => [
    `“${w}” names a thing itself; it cannot show that something belongs to that thing.`,
    `“${w}” 指事物本身，不能表示某物属于它。`,
  ],
  contraction: (w) => [
    `“${w}” is short for *it is*. Read the sentence with *it is* in the gap and hear whether it makes sense.`,
    `“${w}” 是 *it is* 的缩写。把 *it is* 放进空格读一读，看看是否说得通。`,
  ],
};

const notThisForm = (wrong: string) => {
  const [en, zh] = formFeedback[entry(pronounForm, wrong.toLowerCase())](wrong);
  return t(en, zh);
};

const fragmentLabelFeedback: Readonly<Record<string, readonly [en: string, zh: string]>> = {
  "Complete sentence": [
    "A complete sentence needs both a subject and a predicate. Ask who or what this is about, and what that person or thing does: one of the two answers is missing.",
    "完整句需要主语和谓语。问一问这句话谈的是谁或什么，那个人或物做了什么：其中一个答案找不到。",
  ],
  "Fragment with no subject": [
    "Ask who or what this is about. If the words name someone or something before telling what happens, the subject is there.",
    "问一问这句话谈的是谁或什么。如果这组词在说明发生什么之前先说出了某人或某物，主语就在。",
  ],
  "Fragment with no predicate": [
    "Ask what the person or thing does or is. If the words tell an action, such as *ran* or *played*, the predicate is there.",
    "问一问这个人或物做了什么或是什么。如果这组词说出了 *ran*、*played* 这样的动作，谓语就在。",
  ],
};

const clauseLabelFeedback: Readonly<Record<string, readonly [en: string, zh: string]>> = {
  "Complete sentence": [
    "A subject and a verb are not enough. A group of words that begins with a word like *because* or *when* leaves the reader waiting unless a complete thought goes with it.",
    "有主语和动词还不够。以 *because* 或 *when* 这类词开头的一组词，如果没有接上完整的意思，读者就仍在等待。",
  ],
  "Fragment left unfinished": [
    "A word like *when* leaves a thought unfinished only when nothing completes it. Check whether a complete part follows it, or whether the words begin with such a word at all.",
    "*when* 这类词只有在没有接上完整意思时才让意思悬而未决。检查后面是否接上了完整的部分，或者这组词是否根本没有以这类词开头。",
  ],
  "Fragment with no subject": [
    "Every group of words here names who or what it is about, such as *the road* or *she*, so a subject is not what is missing.",
    "这里每组词都说出了谈论的是谁或什么，比如 *the road* 或 *she*，所以缺的不是主语。",
  ],
};

const fromTable = (table: Readonly<Record<string, readonly [en: string, zh: string]>>) => (wrong: string) => {
  const [en, zh] = entry(table, wrong);
  return t(en, zh);
};

const stillFragment = (wrong: string, _right: string, shown: string) => {
  const first = shown.split(" ")[0]!;
  if (["Because", "After", "When"].includes(first))
    return t(
      `“${wrong}” still leaves the thought that *${first.toLowerCase()}* starts unfinished. Adding or changing words inside it does not complete it.`,
      `“${wrong}” 仍没有说完 *${first.toLowerCase()}* 开启的意思。在里面增加或改动词语并不能补全它。`,
    );
  if (["Sang", "Barked"].includes(first))
    return t(
      `“${wrong}” still does not say who did the action, so it has no subject.`,
      `“${wrong}” 仍没有说明是谁做了这个动作，所以没有主语。`,
    );
  return t(
    `“${wrong}” still names something without saying what it does or is, so it has no predicate.`,
    `“${wrong}” 仍只是说出了某个事物，没有说明它做什么或是什么，所以没有谓语。`,
  );
};

const tenseFeedback = (wrong: string) => {
  if (wrong.startsWith("will "))
    return t(
      `“${wrong}” is the future tense, for something that has not happened yet. Check which time the time words point to.`,
      `“${wrong}” 是将来时，表示还没发生的事。看看时间词指向什么时候。`,
    );
  if (wrong.endsWith("ed") || ["made", "rose", "flew"].includes(wrong))
    return t(
      `“${wrong}” is the past tense, for something that already happened. Check which time the time words point to.`,
      `“${wrong}” 是过去时，表示已经发生的事。看看时间词指向什么时候。`,
    );
  return t(
    `“${wrong}” is the present tense, for what is true now or happens regularly. Check which time the time words point to.`,
    `“${wrong}” 是现在时，表示现在的事实或经常发生的事。看看时间词指向什么时候。`,
  );
};

const helperNeeded = (wrong: string) =>
  t(
    `“${wrong}” needs a helping verb such as *is* or *are* in front of it; on its own it cannot be the verb of the sentence.`,
    `“${wrong}” 前面需要 *is* 或 *are* 这样的助动词；单独使用时它不能作句子的动词。`,
  );

const agreementFeedback = (wrong: string) =>
  wrong.endsWith("ing")
    ? helperNeeded(wrong)
    : wrong.endsWith("s")
      ? t(
          `“${wrong}” ends in *-s*, the form for one person or thing, such as *he* or *the dog*. Check whether the subject is one or more than one.`,
          `“${wrong}” 以 *-s* 结尾，是用于单个人或物（如 *he*、*the dog*）的形式。看看主语是一个还是多个。`,
        )
      : t(
          `“${wrong}” has no *-s*, the form for more than one, such as *they* or *the dogs*. Check whether the subject is one or more than one.`,
          `“${wrong}” 不带 *-s*，是用于多个（如 *they*、*the dogs*）的形式。看看主语是一个还是多个。`,
        );

const hardAgreementFeedback = (wrong: string) =>
  wrong.endsWith("ing")
    ? helperNeeded(wrong)
    : wrong === "am"
      ? t("“am” goes only with *I*. Find the subject of this sentence.", "“am” 只能与 *I* 搭配。找出这个句子的主语。")
      : wrong === "is" || wrong.endsWith("s")
        ? t(
            `“${wrong}” is the singular form, as if the subject were one thing. Find the whole subject: a noun inside a phrase such as *of the car* does not count, and two subjects joined by *and* are plural.`,
            `“${wrong}” 是单数形式，好像主语只有一个。找出完整的主语：*of the car* 这类短语里的名词不算，用 *and* 连接的两个主语是复数。`,
          )
        : t(
            `“${wrong}” is the plural form, perhaps matched to a plural noun in a phrase between the subject and the verb. Cover that phrase and check the subject alone.`,
            `“${wrong}” 是复数形式，可能是与主语和动词之间短语里的复数名词搭配了。遮住这个短语，只看主语。`,
          );

const antecedentFeedback: Readonly<Record<string, readonly [en: string, zh: string]>> = {
  his: ["“his” points to one male person.", "“his” 指一个男性。"],
  her: ["“her” points to one female person.", "“her” 指一个女性。"],
  its: ["“its” points to one thing, or one group treated as a whole.", "“its” 指一个事物，或被视为整体的一个群体。"],
  their: ["“their” points to more than one person or thing.", "“their” 指不止一个人或事物。"],
  them: [
    "“them” does not show ownership, yet the word before the noun must say whose it is.",
    "“them” 不表示所属，而名词前的词必须说明是谁的。",
  ],
};

const notAntecedent = (wrong: string) => {
  const [en, zh] = entry(antecedentFeedback, wrong);
  return t(`${en} Find the noun the pronoun stands for and check whether it matches.`, `${zh} 找出代词所指的名词，看看是否一致。`);
};

// More items, built from hand-written cores by deterministic templates.

/** scenes are hand-written sentences in four parts: subject, predicate, the object inside the predicate, and a place phrase. */
const handScenes: readonly (readonly [subject: string, predicate: string, object: string, place: string])[] = [
  ["The young pilot", "landed the plane on the runway", "the plane", "near the hangar"],
  ["My cousin Leo", "built a birdhouse for the garden", "a birdhouse", "in the backyard"],
  ["A gray squirrel", "buried an acorn under the oak", "an acorn", "beside the path"],
  ["The school nurse", "wrapped my sprained ankle", "my sprained ankle", "in the office"],
  ["Our science teacher", "showed us a fossil", "a fossil", "at the front of the room"],
  ["The old fisherman", "mended his torn net", "his torn net", "on the dock"],
  ["A tiny hummingbird", "sipped nectar from the flower", "nectar", "by the window"],
  ["The museum guide", "led the visitors upstairs", "the visitors", "at the entrance"],
  ["Grandpa Joe", "told a story about his first job", "a story", "in his armchair"],
  ["The brave firefighter", "carried the child to safety", "the child", "in the smoky hallway"],
  ["Two busy beavers", "blocked the stream with logs", "the stream", "near the pond"],
  ["The new librarian", "sorted the returned books", "the returned books", "at the front desk"],
  ["A loud thunderclap", "woke the whole family", "the whole family", "over the hills"],
  ["The visiting author", "signed copies of her book", "copies", "at the bookstore"],
  ["Our soccer coach", "blew the whistle twice", "the whistle", "on the sideline"],
  ["The hungry campers", "cooked beans over the fire", "beans", "around the campfire"],
  ["A friendly mail carrier", "delivered a package to Mrs. Lee", "a package", "on our street"],
  ["The city workers", "repaired the cracked sidewalk", "the cracked sidewalk", "on Main Street"],
  ["My little brother", "spilled juice on the rug", "juice", "under the table"],
  ["The class president", "read the announcement aloud", "the announcement", "at the podium"],
];

/** crossPeople and crossActs cross into further scenes: every person does every act. */
const crossPeople = [
  "My older sister",
  "The new student",
  "Our music teacher",
  "Uncle Ray",
  "The tired nurse",
  "A kind stranger",
  "The team captain",
  "My best friend",
  "Aunt Lucy",
  "Our class helper",
] as const;
const crossActs: readonly (readonly [predicate: string, object: string, place: string])[] = [
  ["packed a lunch for the trip", "a lunch", "in the kitchen"],
  ["found a wallet on the bus", "a wallet", "at the bus stop"],
  ["painted a picture of the sea", "a picture", "in the art room"],
  ["fixed the broken chair", "the broken chair", "in the garage"],
  ["wrote a letter to a friend", "a letter", "at the desk"],
  ["planted tulips by the fence", "tulips", "in the garden"],
  ["carried the heavy boxes upstairs", "the heavy boxes", "in the old building"],
  ["baked a pie for the fair", "a pie", "at home"],
  ["washed the muddy boots", "the muddy boots", "on the back porch"],
  ["read a poem aloud", "a poem", "in the library"],
];
const scenes: readonly (readonly [subject: string, predicate: string, object: string, place: string])[] = [
  ...handScenes,
  ...everyPair(crossPeople, crossActs).map(([who, [p, o, place]]) => [who, p, o, place] as const),
];

const lower = (s: string) => (/^(Grandpa|Grandma|Uncle|Aunt|Mrs?\.|Dr\.)/.test(s) ? s : s[0]!.toLowerCase() + s.slice(1));
const upper = (s: string) => s[0]!.toUpperCase() + s.slice(1);

const openers: readonly (readonly [opener: string, noun: string])[] = [
  ["After a long breakfast", "a long breakfast"],
  ["On Saturday", "Saturday"],
  ["Before the first sunrise", "the first sunrise"],
  ["During the holiday", "the holiday"],
  ["In the afternoon", "the afternoon"],
  ["After the terrible storm", "the terrible storm"],
  ["At noon", "noon"],
  ["Before the big spring parade", "the big spring parade"],
  ["During the long lunch break", "the long lunch break"],
  ["After school", "school"],
  ["On the last day of summer", "the last day of summer"],
  ["Before lunch", "lunch"],
  ["In the evening", "the evening"],
  ["After the championship game", "the championship game"],
  ["During the visit", "the visit"],
  ["On Monday", "Monday"],
  ["At dawn", "dawn"],
  ["After the bell", "the bell"],
  ["Before the school talent show", "the school talent show"],
  ["In the spring", "the spring"],
];

const subjectMore: readonly ChoiceItem[] = scenes.map(([s, p, o]) => [`${s} ${p}.`, s, [p, o]]);
// Every other subject carries its place phrase, so the complete subject is sometimes the longer part.
const predicateMore: readonly ChoiceItem[] = scenes.map(([s, p, o, place], i) => {
  const subject = i % 2 === 1 ? `${s} ${place}` : s;
  return [`${subject} ${p}.`, p, [subject, o]];
});
const movedSubjectMore: readonly ChoiceItem[] = scenes.map(([s, p, o], i) => {
  const [opener, noun] = openers[i % openers.length]!;
  return [`${opener}, ${lower(s)} ${p}.`, lower(s), [noun, o]];
});
const missingPartMore: readonly ChoiceItem[] = scenes.map(([s, p, , place], i) =>
  i % 3 === 0 ? missing(`${s} ${p}.`, 0) : i % 3 === 1 ? missing(`${upper(p)}.`, 1) : missing(`${s} ${place}.`, 2),
);

const subordinators = ["Because", "When", "Although", "After", "Before"] as const;
const mainClauses = ["everyone clapped", "we went inside", "the room grew quiet", "I smiled", "nobody said a word"] as const;
const clauseFragmentMore: readonly ChoiceItem[] = scenes.map(([s, p], i) => {
  const clause = `${subordinators[i % 5]} ${lower(s)} ${p}`;
  return i % 2 === 0 ? unfinished(`${clause}.`, false) : unfinished(`${clause}, ${mainClauses[(i >> 1) % 5]}.`, true);
});
const fixFragmentMore: readonly ChoiceItem[] = [
  [
    "A bowl of warm soup.",
    "Mom served a bowl of warm soup.",
    ["A bowl and warm soup.", "A big bowl of warm soup with fresh bread on the side."],
  ],
  [
    "When the lights went out.",
    "When the lights went out, we lit a candle.",
    ["When the lights went out again.", "When the lights and the candle."],
  ],
  ...scenes.map(([s, p, , place], i): ChoiceItem => {
    if (i % 2 === 0) {
      const word = (["Because", "After", "When"] as const)[(i >> 1) % 3];
      const clause = `${word} ${lower(s)} ${p}`;
      return [
        `${clause}.`,
        `${clause}, ${mainClauses[(i >> 1) % 5]}.`,
        [
          i % 4 === 0 ? `${clause} on that cold, windy afternoon.` : `${clause} again.`,
          `${word} ${lower(s)} and ${place.split(" ").slice(1).join(" ")}.`,
        ],
      ];
    }
    return [
      `${s} ${place}.`,
      `${s} ${place} ${p}.`,
      [
        `${s} and ${place.split(" ").slice(1).join(" ")}.`,
        i % 4 === 1 ? `${s} ${place}, who had been there since early morning.` : `${s} ${place} today.`,
      ],
    ];
  }),
];

/** actors are subjects with regular verbs for the tense items: subject, base verb, *-s* form, past form, the rest. */
const actors: readonly (readonly [subject: string, base: string, s: string, past: string, rest: string])[] = [
  ["my aunt", "visit", "visits", "visited", "the zoo"],
  ["the farmer", "plant", "plants", "planted", "corn"],
  ["our coach", "call", "calls", "called", "a meeting"],
  ["Ella", "paint", "paints", "painted", "the fence"],
  ["the chef", "cook", "cooks", "cooked", "soup"],
  ["my brother", "wash", "washes", "washed", "the car"],
  ["the hikers", "climb", "climb", "climbed", "the hill"],
  ["Grandma", "bake", "bakes", "baked", "bread"],
  ["the class", "clean", "cleans", "cleaned", "the park"],
  ["Mr. Ortiz", "fix", "fixes", "fixed", "the sink"],
  ["the twins", "play", "play", "played", "chess"],
  ["our neighbor", "walk", "walks", "walked", "his dog"],
  ["the band", "practice", "practices", "practiced", "a new song"],
  ["my parents", "watch", "watch", "watched", "the news"],
  ["the gardener", "water", "waters", "watered", "the roses"],
  ["Sofia", "help", "helps", "helped", "her grandfather"],
  ["the students", "collect", "collect", "collected", "leaves"],
  ["the baker", "decorate", "decorates", "decorated", "a cake"],
  ["Dad", "repair", "repairs", "repaired", "the roof"],
  ["the scouts", "explore", "explore", "explored", "the cave"],
];
const pastTimes = ["Yesterday", "Last summer", "Two days ago", "Last night", "Last month", "On Friday night", "A week ago"] as const;
const presentTimes = ["Every day", "Each morning", "Every weekend", "Most evenings", "Each spring", "Every Sunday", "Every year"] as const;
const futureTimes = ["Tomorrow", "Next week", "Next summer", "In two days", "Later tonight", "Next Monday", "In a month"] as const;
// Every actor appears in all three times, each with two time words.
const tenseMore: readonly ChoiceItem[] = actors.flatMap(([who, base, s, past, rest], i): ChoiceItem[] =>
  [0, 1].flatMap((j): ChoiceItem[] => {
    const k = (i + 3 * j) % 7;
    return [
      [`${pastTimes[k]}, ${who} ___ ${rest}.`, past, [s, `will ${base}`]],
      [`${presentTimes[k]}, ${who} ___ ${rest}.`, s, [past, `will ${base}`]],
      [`${futureTimes[k]}, ${who} ___ ${rest}.`, `will ${base}`, [past, s]],
    ];
  }),
);

/** pairs are singular and plural subjects for agreement: subject, plural?, base verb, *-s* form, *-ing* form, the rest. */
const pairs: readonly (readonly [subject: string, plural: boolean, base: string, s: string, ing: string, rest: string])[] = [
  ["The baker", false, "bake", "bakes", "baking", "bread at dawn"],
  ["My grandparents", true, "grow", "grows", "growing", "tomatoes"],
  ["This robot", false, "sweep", "sweeps", "sweeping", "the floor"],
  ["The pilots", true, "check", "checks", "checking", "the weather"],
  ["Our principal", false, "greet", "greets", "greeting", "every student"],
  ["Snails", true, "move", "moves", "moving", "very slowly"],
  ["The river", false, "flow", "flows", "flowing", "toward the sea"],
  ["My friends", true, "ride", "rides", "riding", "bikes after school"],
  ["The old clock", false, "chime", "chimes", "chiming", "every hour"],
  ["We", true, "eat", "eats", "eating", "dinner at six"],
  ["Her uncle", false, "drive", "drives", "driving", "a delivery truck"],
  ["The puppies", true, "chew", "chews", "chewing", "everything"],
  ["A firefly", false, "glow", "glows", "glowing", "in the dark"],
  ["You", true, "sing", "sings", "singing", "beautifully"],
  ["The nurse", false, "carry", "carries", "carrying", "a clipboard"],
  ["The bees", true, "visit", "visits", "visiting", "the clover"],
  ["It", false, "rain", "rains", "raining", "a lot in April"],
  ["My cousins", true, "speak", "speaks", "speaking", "two languages"],
  ["The coach", false, "watch", "watches", "watching", "every practice"],
  ["The farmers", true, "sell", "sells", "selling", "eggs at the market"],
];
const agreementMore: readonly ChoiceItem[] = pairs.map(([who, plural, base, s, ing, rest]) =>
  plural ? [`${who} ___ ${rest}.`, base, [s, ing]] : [`${who} ___ ${rest}.`, s, [base, ing]],
);

const hardAgreementMore: readonly ChoiceItem[] = [
  ["The basket of apples ___ heavy.", "is", ["are", "am"]],
  ["The windows in the kitchen ___ open.", "are", ["is", "am"]],
  ["The color of the leaves ___ in the fall.", "changes", ["change", "changing"]],
  ["The players on the team ___ red shirts.", "wear", ["wears", "wearing"]],
  ["Leo and his dad ___ at the lake.", "are", ["is", "am"]],
  ["The noise from the trucks ___ the baby.", "wakes", ["wake", "waking"]],
  ["The books on the top shelf ___ dusty.", "are", ["is", "am"]],
  ["Each of the puppies ___ a name.", "has", ["have", "having"]],
  ["The bag of marbles ___ under the bed.", "is", ["are", "am"]],
  ["My aunt and uncle ___ in Texas.", "live", ["lives", "living"]],
  ["The smell of the cookies ___ the house.", "fills", ["fill", "filling"]],
  ["The girls in the choir ___ every Friday.", "sing", ["sings", "singing"]],
  ["The teacher with the twins ___ late.", "is", ["are", "am"]],
  ["The birds on the wire ___ loudly.", "chirp", ["chirps", "chirping"]],
  ["A herd of elephants ___ near the water.", "rests", ["rest", "resting"]],
  ["Salt and pepper ___ on the table.", "are", ["is", "am"]],
  ["The lid of the jars ___ stuck.", "is", ["are", "am"]],
  ["The students in my class ___ hard.", "work", ["works", "working"]],
  ["The roof of the houses ___ red.", "is", ["are", "am"]],
  ["The cups in the sink ___ washing.", "need", ["needs", "needing"]],
];

const pronounFormMore: readonly ChoiceItem[] = [
  ["Lucy lost ___ scarf at the rink.", "her", ["she", "hers"]],
  ["___ and Ravi built the volcano. (Mina)", "She", ["Her", "Hers"]],
  ["The teacher gave ___ a sticker. (Owen)", "him", ["he", "his"]],
  ["Dad drove Kim and ___ to practice.", "me", ["I", "my"]],
  ["___ and I shared a tent. (Tom)", "He", ["Him", "His"]],
  ["The cat curled up in ___ basket.", "its", ["it", "it's"]],
  ["The guide told ___ a secret. (the campers)", "them", ["they", "their"]],
  ["___ cleaned the beach together. (the volunteers)", "They", ["Them", "Their"]],
  ["Mr. Diaz thanked ___ for the card. (my sister and me)", "us", ["we", "our"]],
  ["Sara and ___ won the relay.", "I", ["me", "my"]],
  ["The parrot flapped ___ wings.", "its", ["it", "it's"]],
  ["Please pass the salt to ___. (Grandpa)", "him", ["he", "his"]],
  ["Our team lost, but ___ played well.", "we", ["us", "our"]],
  ["The puppies chased ___ tails.", "their", ["them", "they"]],
  ["Coach Ruiz picked Zoe and ___ for the team.", "me", ["I", "mine"]],
  ["___ is my best friend. (Hana)", "She", ["Her", "Hers"]],
  ["The tree dropped ___ leaves.", "its", ["it", "it's"]],
  ["My brother and ___ painted the fence.", "I", ["me", "my"]],
  ["The bus driver waved at ___. (Eli and Max)", "them", ["they", "their"]],
  ["Aunt Mae told ___ a joke. (Lily)", "her", ["she", "hers"]],
];

/** nounScenes are sentences in four parts: adjective, noun, verb, adverb. */
const nounScenes: readonly (readonly [adjective: string, noun: string, verb: string, adverb: string])[] = [
  ["shy", "deer", "vanished", "quickly"],
  ["noisy", "crowd", "cheered", "loudly"],
  ["heavy", "suitcase", "fell", "suddenly"],
  ["clever", "fox", "escaped", "easily"],
  ["golden", "sun", "set", "slowly"],
  ["tiny", "baby", "giggled", "happily"],
  ["rusty", "gate", "creaked", "noisily"],
  ["friendly", "waiter", "smiled", "warmly"],
  ["strong", "wind", "howled", "fiercely"],
  ["young", "athlete", "trained", "daily"],
  ["muddy", "dog", "shook", "wildly"],
  ["proud", "farmer", "worked", "hard"],
  ["cold", "rain", "fell", "steadily"],
  ["curious", "child", "asked", "politely"],
  ["ancient", "castle", "stood", "proudly"],
  ["lazy", "cat", "stretched", "slowly"],
  ["nervous", "actor", "spoke", "softly"],
  ["full", "moon", "glowed", "silently"],
  ["kind", "nurse", "listened", "patiently"],
  ["gentle", "breeze", "blew", "softly"],
];
const nounMore: readonly ChoiceItem[] = nounScenes.map(([a, n, v, d], i) => [
  `The ${a} ${n} ${v} ${d}.`,
  n,
  i % 2 === 0 ? [a, v, d] : [v, a, d],
]);

const pronounMore: readonly ChoiceItem[] = [
  ["The puppy chased the ball until it rolled away.", "it", ["puppy", "chased", "ball"]],
  ["Grandma baked cookies and shared them.", "them", ["cookies", "baked", "shared"]],
  ["The twins said we could borrow the kite.", "we", ["twins", "said", "kite"]],
  ["My aunt sent me a postcard.", "me", ["aunt", "sent", "postcard"]],
  ["The students cleaned their classroom.", "their", ["students", "cleaned", "classroom"]],
  ["The coach asked her about the trip.", "her", ["coach", "asked", "trip"]],
  ["The farmer fed his goats early.", "his", ["farmer", "fed", "goats"]],
  ["Our neighbors invited us to the picnic.", "us", ["neighbors", "invited", "picnic"]],
  ["The pilot thanked them after the flight.", "them", ["pilot", "thanked", "flight"]],
  ["The bird built its nest in the hedge.", "its", ["bird", "built", "nest"]],
  ["I watered the plants yesterday.", "I", ["watered", "plants", "yesterday"]],
  ["The children laughed when he juggled.", "he", ["children", "laughed", "juggled"]],
  ["The painter finished the mural, and she smiled.", "she", ["painter", "mural", "smiled"]],
  ["The kittens drank milk, and then they slept.", "they", ["kittens", "milk", "slept"]],
  ["The coach gave you a medal.", "you", ["coach", "gave", "medal"]],
  ["Everyone cheered loudly for the runners.", "Everyone", ["cheered", "loudly", "runners"]],
  ["The waiter brought him a glass of water.", "him", ["waiter", "brought", "water"]],
  ["The robot lifted the crate and moved it.", "it", ["robot", "lifted", "crate"]],
  ["The scouts packed their bags early.", "their", ["scouts", "packed", "bags"]],
  ["The baby dropped the rattle, so we picked it up.", "we", ["baby", "dropped", "rattle"]],
];

/** moreWordClass gives the class of every wrong option in the added noun and pronoun items. */
const moreWordClass: Readonly<Record<string, WordClass>> = {
  ...Object.fromEntries(
    nounScenes.flatMap(([a, , v, d]) => [
      [a, "adjective"],
      [v, "verb"],
      [d, "adverb"],
    ]),
  ),
  ...Object.fromEntries(
    "girl boy nurse players teacher cook lunch cups map bike fence door puppy ball cookies twins kite aunt postcard students classroom coach trip farmer goats neighbors picnic pilot flight bird nest plants children painter mural kittens milk medal runners waiter water robot crate scouts bags baby rattle"
      .split(" ")
      .map((w) => [w, "noun"]),
  ),
  ...Object.fromEntries(
    "packed washed found fixed painted opened chased baked shared said sent cleaned asked fed invited thanked built watered laughed juggled finished smiled drank slept gave cheered brought lifted packed dropped"
      .split(" ")
      .map((w) => [w, "verb"]),
  ),
  yesterday: "adverb",
  loudly: "adverb",
};

const antecedentMore: readonly ChoiceItem[] = [
  ["The team celebrated ___ victory.", "its", ["their", "his"]],
  ["Grandpa polished ___ old boots.", "his", ["their", "its"]],
  ["The girls packed ___ lunches.", "their", ["her", "its"]],
  ["Aunt Rita watered ___ garden.", "her", ["his", "their"]],
  ["The tree lost ___ leaves.", "its", ["their", "his"]],
  ["The firefighters checked ___ hoses.", "their", ["his", "its"]],
  ["Mr. Chen parked ___ truck.", "his", ["her", "their"]],
  ["The mother bird fed ___ chicks.", "her", ["their", "its"]],
  ["My cousins visited ___ grandmother.", "their", ["his", "its"]],
  ["Nadia finished ___ painting.", "her", ["his", "its"]],
  ["The school changed ___ schedule.", "its", ["their", "her"]],
  ["The players tied ___ shoes.", "their", ["his", "its"]],
  ["Uncle Sam lost ___ glasses.", "his", ["their", "her"]],
  ["The kitten chased ___ own tail.", "its", ["their", "his"]],
  ["The doctors washed ___ hands.", "their", ["his", "its"]],
  ["The queen waved to ___ people.", "her", ["his", "their"]],
  ["The museum opened ___ new wing.", "its", ["their", "his"]],
  ["Felix brought ___ own lunch.", "his", ["their", "her"]],
  ["The ducks shook water off ___ feathers.", "their", ["its", "her"]],
  ["The library extended ___ hours.", "its", ["their", "his"]],
];

/** referencePairs are two people of the same gender, a meeting, and a state that could belong to either. */
const referencePairs: readonly (readonly [a: string, b: string, pronoun: string, met: string, state: string])[] = [
  ["Ava", "Lily", "she", "talked to", "tired"],
  ["Sam", "Leo", "he", "met", "nervous"],
  ["Nora", "Zoe", "she", "called", "excited"],
  ["Omar", "Ben", "he", "visited", "hungry"],
  ["Rita", "Jade", "she", "sat with", "sad"],
  ["Max", "Eli", "he", "played with", "cold"],
  ["Hana", "Mei", "she", "walked with", "sleepy"],
  ["Luis", "Kai", "he", "waited for", "worried"],
  ["Tess", "Ruby", "she", "hugged", "proud"],
  ["Finn", "Owen", "he", "argued with", "upset"],
  ["Iris", "Paula", "she", "danced with", "dizzy"],
];
const clearReferenceMore: readonly ChoiceItem[] = referencePairs.flatMap(([a, b, p, met, state]): ChoiceItem[] => [
  [
    `Which sentence makes it clear who was ${state}?`,
    `${a} was ${state} when ${p} ${met} ${b}.`,
    [`When ${a} ${met} ${b}, ${p} was ${state}.`, `${a} ${met} ${b}, and ${p} was ${state}.`],
  ],
  [
    `Which sentence makes it clear who felt ${state}?`,
    `${b} ${met} ${a} and said, "I feel ${state}."`,
    [`${b} ${met} ${a}, and ${p} felt ${state}.`, `After ${b} ${met} ${a}, ${p} felt ${state}.`],
  ],
]);

const irregularMore = [
  typed("Today I see. Yesterday I ___.", "saw", ["seed", "seen"]),
  typed("Today she teaches. Yesterday she ___.", "taught", ["teached", "tought"]),
  typed("Today we buy. Yesterday we ___.", "bought", ["buyed", "brought"]),
  typed("Today the bird flies. Yesterday the bird ___.", "flew", ["flyed", "flown"]),
  typed("Today they drink. Yesterday they ___.", "drank", ["drinked", "drunk"]),
  typed("Today he sings. Yesterday he ___.", "sang", ["singed", "sung"]),
  typed("Today you speak. Yesterday you ___.", "spoke", ["speaked", "spoken"]),
  typed("Today I take. Yesterday I ___.", "took", ["taked", "taken"]),
  typed("Today she gives. Yesterday she ___.", "gave", ["gived", "given"]),
  typed("Today we find. Yesterday we ___.", "found", ["finded", "founded"]),
  typed("Today the cat sits. Yesterday the cat ___.", "sat", ["sitted", "set"]),
  typed("Today the baby sleeps. Yesterday the baby ___.", "slept", ["sleeped", "slep"]),
  typed("Today they keep. Yesterday they ___.", "kept", ["keeped", "kep"]),
  typed("Today he tells. Yesterday he ___.", "told", ["telled", "tolled"]),
  typed("Today the glass breaks. Yesterday the glass ___.", "broke", ["breaked", "broken"]),
  typed("Today my mom drives. Yesterday my mom ___.", "drove", ["drived", "driven"]),
  typed("Today we ride. Yesterday we ___.", "rode", ["rided", "ridden"]),
  typed("Today I know. Yesterday I ___.", "knew", ["knowed", "known"]),
  typed("Today the plant grows. Yesterday the plant ___.", "grew", ["growed", "grown"]),
  typed("Today you throw. Yesterday you ___.", "threw", ["throwed", "thrown"]),
  typed("Today our team wins. Yesterday our team ___.", "won", ["winned", "wan"]),
];

// Crossed items: lists of people, acts and frames multiply into a hundred items or more for each bank.

/** agreementPeople are singular subjects beside their plural partners. */
const agreementPeople: readonly (readonly [subject: string, plural: boolean])[] = [
  ["My aunt", false],
  ["My aunts", true],
  ["The new teacher", false],
  ["The new teachers", true],
  ["Our neighbor", false],
  ["Our neighbors", true],
  ["Sam", false],
  ["Sam and Mia", true],
  ["She", false],
  ["They", true],
  ["The doctor", false],
  ["The doctors", true],
];
const agreementActs: readonly (readonly [base: string, s: string, ing: string, rest: string])[] = [
  ["walk", "walks", "walking", "to work every day"],
  ["read", "reads", "reading", "the paper each morning"],
  ["cook", "cooks", "cooking", "dinner on Sundays"],
  ["play", "plays", "playing", "tennis after lunch"],
  ["drink", "drinks", "drinking", "tea in the evening"],
  ["write", "writes", "writing", "long emails"],
  ["swim", "swims", "swimming", "at the lake in summer"],
  ["teach", "teaches", "teaching", "a class on Fridays"],
  ["call", "calls", "calling", "home every week"],
  ["fix", "fixes", "fixing", "old radios for fun"],
];
const agreementCross: readonly ChoiceItem[] = everyPair(agreementPeople, agreementActs).map(
  ([[who, plural], [base, s, ing, rest]]): ChoiceItem =>
    plural ? [`${who} ___ ${rest}.`, base, [s, ing]] : [`${who} ___ ${rest}.`, s, [base, ing]],
);

/** containers are one container and many, each followed by a phrase whose noun is plural. */
const containers: readonly (readonly [one: string, many: string])[] = [
  ["The box", "The boxes"],
  ["The basket", "The baskets"],
  ["The jar", "The jars"],
  ["The bag", "The bags"],
  ["The bowl", "The bowls"],
  ["The tin", "The tins"],
  ["The crate", "The crates"],
  ["The bucket", "The buckets"],
  ["The tray", "The trays"],
  ["The pouch", "The pouches"],
];
const contents = ["of old toys", "of shiny coins", "of colored beads", "of tiny buttons", "of dried leaves", "of glass marbles"] as const;
const containerPlaces = ["on the shelf", "under the bed", "by the door", "in the closet", "near the window"] as const;
const hardAgreementCross: readonly ChoiceItem[] = containers.flatMap(([one, many], c) =>
  contents.flatMap((content, k): ChoiceItem[] => [
    [`${one} ${content} ___ ${containerPlaces[(c + k) % 5]}.`, "is", ["are", "am"]],
    [`${many} ${content} ___ ${containerPlaces[(c + k + 2) % 5]}.`, "are", ["is", "am"]],
  ]),
);

/** formPeople are girls and boys named in brackets after the pronoun items. */
const formPeople: readonly (readonly [name: string, girl: boolean])[] = [
  ["Mina", true],
  ["Owen", false],
  ["Hana", true],
  ["Tom", false],
  ["Zoe", true],
  ["Ravi", false],
  ["Rosa", true],
  ["Leo", false],
  ["Lucy", true],
  ["Sam", false],
];
const formSubjectActs = ["built a sandcastle", "won the spelling bee", "fed the ducks", "cleaned the board"] as const;
const formObjectFrames = [
  "The coach gave ___ a medal.",
  "Mom called ___ for dinner.",
  "The class cheered for ___.",
  "I sat next to ___ on the bus.",
] as const;
const formOwnerThings = ["umbrella", "backpack", "drawing", "left shoe"] as const;
const pronounFormCross: readonly ChoiceItem[] = formPeople.flatMap(([name, girl]): ChoiceItem[] => [
  ...formSubjectActs.map(
    (act): ChoiceItem => [`___ and Kim ${act}. (${name})`, girl ? "She" : "He", girl ? ["Her", "Hers"] : ["Him", "His"]],
  ),
  ...formObjectFrames.map((frame): ChoiceItem => [`${frame} (${name})`, girl ? "her" : "him", girl ? ["she", "hers"] : ["he", "his"]]),
  ...formOwnerThings.map(
    (thing): ChoiceItem => [`${name} forgot ___ ${thing}.`, girl ? "her" : "his", girl ? ["she", "hers"] : ["he", "him"]],
  ),
]);

/** nounFrames put each noun scene into further sentences. */
const nounFrames = ["We noticed that the", "In the story, the", "Everyone saw how the", "Last year the", "I heard that the"] as const;
const nounCross: readonly ChoiceItem[] = nounFrames.flatMap((frame, f) =>
  nounScenes.map(
    ([a, n, v, d], i): ChoiceItem => [
      `${frame} ${a} ${n} ${v} ${d}.`,
      n,
      (i + f) % 3 === 0 ? [a, v, d] : (i + f) % 3 === 1 ? [v, d, a] : [d, a, v],
    ],
  ),
);

/** pronounPeople are nouns with the pronoun for the one doing an act and the one owning a thing. */
const pronounPeople: readonly (readonly [noun: string, subject: string, owner: string])[] = [
  ["girl", "she", "her"],
  ["boy", "he", "his"],
  ["farmer", "he", "his"],
  ["nurse", "she", "her"],
  ["children", "they", "their"],
  ["players", "they", "their"],
  ["teacher", "she", "her"],
  ["pilot", "he", "his"],
  ["cook", "he", "his"],
  ["twins", "they", "their"],
];
const pronounActs: readonly (readonly [verb: string, object: string, after: string])[] = [
  ["packed", "lunch", "left"],
  ["washed", "cups", "rested"],
  ["found", "map", "smiled"],
  ["fixed", "bike", "cheered"],
  ["painted", "fence", "stopped"],
  ["opened", "door", "waved"],
];
const pronounCross: readonly ChoiceItem[] = everyPair(pronounPeople, pronounActs).flatMap(
  ([[n, subject, owner], [v, o, after]]): ChoiceItem[] => [
    [`The ${n} ${v} the ${o}, and then ${subject} ${after}.`, subject, [n, v, o]],
    [`The ${n} ${v} ${owner} ${o}.`, owner, [n, v, o]],
  ],
);

/** antecedentOwners are people and groups with the pronoun that owns their things, and its wrong options. */
const antecedentOwners: readonly (readonly [who: string, right: string, wrong: readonly [string, string]])[] = [
  ["Grandpa", "his", ["their", "her"]],
  ["Mr. Chen", "his", ["their", "its"]],
  ["Felix", "his", ["her", "their"]],
  ["Uncle Sam", "his", ["their", "its"]],
  ["Aunt Rita", "her", ["his", "their"]],
  ["Nadia", "her", ["their", "its"]],
  ["Mrs. Park", "her", ["his", "their"]],
  ["Grandma", "her", ["their", "its"]],
  ["The girls", "their", ["her", "its"]],
  ["The twins", "their", ["his", "its"]],
  ["My cousins", "their", ["his", "its"]],
  ["The players", "their", ["her", "its"]],
];
const antecedentActs = [
  "packed ___ lunch",
  "lost ___ keys",
  "washed ___ hands",
  "found ___ jacket",
  "fed ___ dog",
  "cleaned ___ room",
  "finished ___ homework",
  "called ___ grandmother",
] as const;
const antecedentGroups = ["The team", "The school", "The club", "The library", "The museum", "The company"] as const;
const antecedentGroupActs = ["changed ___ schedule", "opened ___ doors early", "celebrated ___ birthday", "posted ___ rules"] as const;
const antecedentCross: readonly ChoiceItem[] = [
  ...everyPair(antecedentOwners, antecedentActs).map(([[who, right, wrong], act]): ChoiceItem => [`${who} ${act}.`, right, wrong]),
  ...everyPair(antecedentGroups, antecedentGroupActs).map(([who, act]): ChoiceItem => [`${who} ${act}.`, "its", ["their", "his"]]),
];

/** referenceNames pair two girls or two boys, so a lone pronoun could mean either. */
const referenceNames: readonly (readonly [a: string, b: string, pronoun: string])[] = [
  ["Ava", "Lily", "she"],
  ["Sam", "Leo", "he"],
  ["Nora", "Zoe", "she"],
  ["Omar", "Ben", "he"],
  ["Rita", "Jade", "she"],
  ["Max", "Eli", "he"],
  ["Hana", "Mei", "she"],
  ["Luis", "Kai", "he"],
  ["Tess", "Ruby", "she"],
  ["Finn", "Owen", "he"],
  ["Iris", "Paula", "she"],
  ["Noah", "Adam", "he"],
];
const referenceMeetings = ["talked to", "met", "called", "visited", "sat with", "waited for"] as const;
const referenceStates = ["tired", "nervous", "excited", "hungry", "sad", "sleepy", "worried", "proud"] as const;
const clearReferenceCross: readonly ChoiceItem[] = referenceNames.flatMap(([a, b, p], i) =>
  [0, 1, 2, 3, 4].flatMap((j): ChoiceItem[] => {
    const met = referenceMeetings[(i + j) % 6]!;
    const state = referenceStates[(i + 2 * j + 1) % 8]!;
    return [
      [
        `Which sentence makes it clear who was ${state}?`,
        `${b} was ${state} when ${p} ${met} ${a}.`,
        [`When ${b} ${met} ${a}, ${p} was ${state}.`, `${b} ${met} ${a}, and ${p} was ${state}.`],
      ],
      [
        `Which sentence makes it clear who felt ${state}?`,
        `${a} ${met} ${b} and said, "I feel ${state}."`,
        [`${a} ${met} ${b}, and ${p} felt ${state}.`, `After ${a} ${met} ${b}, ${p} felt ${state}.`],
      ],
    ];
  }),
);

/** irregularVerbs are verbs with their *-s* form, their past and two wrong pasts. */
const irregularVerbs: readonly (readonly [base: string, s: string, past: string, wrong: readonly [string, string]])[] = [
  ["see", "sees", "saw", ["seed", "seen"]],
  ["teach", "teaches", "taught", ["teached", "tought"]],
  ["buy", "buys", "bought", ["buyed", "brought"]],
  ["fly", "flies", "flew", ["flyed", "flown"]],
  ["drink", "drinks", "drank", ["drinked", "drunk"]],
  ["sing", "sings", "sang", ["singed", "sung"]],
  ["speak", "speaks", "spoke", ["speaked", "spoken"]],
  ["take", "takes", "took", ["taked", "taken"]],
  ["give", "gives", "gave", ["gived", "given"]],
  ["find", "finds", "found", ["finded", "founded"]],
  ["sit", "sits", "sat", ["sitted", "set"]],
  ["sleep", "sleeps", "slept", ["sleeped", "slep"]],
  ["keep", "keeps", "kept", ["keeped", "kep"]],
  ["tell", "tells", "told", ["telled", "tolled"]],
  ["break", "breaks", "broke", ["breaked", "broken"]],
  ["drive", "drives", "drove", ["drived", "driven"]],
  ["ride", "rides", "rode", ["rided", "ridden"]],
  ["know", "knows", "knew", ["knowed", "known"]],
  ["grow", "grows", "grew", ["growed", "grown"]],
  ["throw", "throws", "threw", ["throwed", "thrown"]],
  ["win", "wins", "won", ["winned", "wan"]],
  ["write", "writes", "wrote", ["writed", "written"]],
  ["eat", "eats", "ate", ["eated", "eaten"]],
  ["swim", "swims", "swam", ["swimmed", "swum"]],
  ["bring", "brings", "brought", ["bringed", "brang"]],
  ["catch", "catches", "caught", ["catched", "cought"]],
  ["run", "runs", "ran", ["runned", "runed"]],
  ["begin", "begins", "began", ["beginned", "begun"]],
  ["wear", "wears", "wore", ["weared", "worn"]],
  ["draw", "draws", "drew", ["drawed", "drawn"]],
];
const irregularPeople: readonly (readonly [who: string, single: boolean])[] = [
  ["I", false],
  ["my friend", true],
  ["we", false],
  ["he", true],
  ["they", false],
  ["our teacher", true],
];
const irregularCross = irregularVerbs.flatMap(([base, s, past, wrong], i) =>
  [0, 1, 2, 3].map((j) => {
    const [who, single] = irregularPeople[(i + j) % 6]!;
    return typed(`Today ${who} ${single ? s : base}. Yesterday ${who} ___.`, past, wrong);
  }),
);

/** allWordClass is the class of every word used as a wrong option. */
const allWordClass: Readonly<Record<string, WordClass>> = { ...wordClass, ...moreWordClass };

/** sentenceTopics are the topics of what a sentence is made of. */
export const sentenceTopics: readonly TopicDef[] = [
  {
    id: "subjects-and-predicates",
    title: t("Subjects and Predicates", "主语和谓语"),
    summary: t("Every sentence names someone or something and says something about it.", "每个句子都点出某人或某物，并对其作出陈述。"),
    intro: t(
      "In *The tired farmer fed the horses*, *The tired farmer* names who the sentence is about and *fed the horses* tells what happened. Every complete sentence splits into a subject and a predicate—even when a time or place phrase comes first.",
      "在 *The tired farmer fed the horses* 中，*The tired farmer* 说出句子写的是谁，*fed the horses* 说出发生了什么。每个完整的句子都分成主语和谓语——哪怕句首放了时间或地点短语也一样。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "complete-subject",
        t("Finding the Subject", "找出主语"),
        t(
          "A sentence has two main parts. The **subject** tells who or what the sentence is about. It includes all the words that belong with that person or thing.\n\nIn *The old bridge shook*, the sentence is about the old bridge, so the subject is **The old bridge**. To find it, ask: who or what is doing this, or being described?\n\n> **Watch out.** Do not pick a noun at the end of the sentence just because it is a person or thing—ask who or what *does* the action.",
          "句子有两个主要部分。**主语**（subject）说明句子谈的是谁或什么，包括与该人或物相关的所有词。\n\n在 *The old bridge shook* 中，句子谈的是那座旧桥，所以主语是 **The old bridge**。找主语时问自己：是谁或什么在做这件事，或被描述？\n\n> **注意。**不要因为句尾的某个词是人或物就选它——要问是谁或什么*发出*了动作。",
        ),
        choiceGenerator(
          t("What is the subject of this sentence?", "这句话的主语是什么？"),
          [...subjectBank, ...subjectMore],
          (right, shown) =>
            t(
              `The sentence is about **${right}**, so that is the subject. The rest tells what happens.\n\n**Check.** Find the verb in “${shown}” and ask *who or what* does it—the answer is **${right}**.`,
              `句子谈的是 **${right}**，所以它是主语。其余部分说明发生了什么。\n\n**检验。**找到“${shown}”中的动词，问“是谁或什么做这件事”——答案正是 **${right}**。`,
            ),
          (wrong, _right, _shown, position) =>
            position === 0
              ? t(
                  `“${wrong}” tells what happens, so it belongs to the predicate. The subject is who or what does it.`,
                  `“${wrong}” 说明发生了什么，属于谓语。主语是做这件事的人或物。`,
                )
              : t(
                  `“${wrong}” is in the sentence, but the sentence is not about it. Ask who or what does the action or is described.`,
                  `“${wrong}” 在句子里，但句子谈的不是它。问一问是谁或什么在做这个动作或被描述。`,
                ),
        ),
      ),
      point(
        "complete-predicate",
        t("Finding the Predicate", "找出谓语"),
        t(
          "The **predicate** tells what the subject does or is. It contains the verb and the words that go with it.\n\nIn *The old bridge shook in the wind*, the predicate is **shook in the wind**. Once you have found the subject, the predicate is usually everything else.\n\n> **Watch out.** Do not leave out the verb—a noun like *the pond* or *my shoe* alone is only one piece inside the predicate, not the whole predicate.",
          "**谓语**（predicate）说明主语做什么或是什么，包含动词及与之相关的词。\n\n在 *The old bridge shook in the wind* 中，谓语是 **shook in the wind**。找到主语后，其余部分通常就是谓语。\n\n> **注意。**不要漏掉动词——像 *the pond* 或 *my shoe* 这样单独的名词只是谓语里的一小块，不是完整的谓语。",
        ),
        choiceGenerator(
          t("What is the predicate of this sentence?", "这句话的谓语是什么？"),
          [...predicateBank, ...predicateMore],
          (right) =>
            t(
              `**${right}** tells what the subject does, so it is the predicate.\n\n**Check.** Spot the verb at the start of **${right}**—together with the words after it, it tells the whole action of the subject.`,
              `**${right}** 说明主语做了什么，所以它是谓语。\n\n**检验。**找到 **${right}** 开头的动词——它和后面的词合在一起，完整说明了主语的动作。`,
            ),
          (wrong, _right, _shown, position) =>
            position === 0
              ? t(
                  `“${wrong}” tells who or what the sentence is about, so it is the subject, not the predicate.`,
                  `“${wrong}” 说明句子谈的是谁或什么，所以它是主语，不是谓语。`,
                )
              : t(
                  `“${wrong}” is only part of what the subject does. The predicate includes the verb and all the words that go with it.`,
                  `“${wrong}” 只是主语所做之事的一部分。谓语包括动词以及与之相关的所有词。`,
                ),
        ),
      ),
      point(
        "subject-after-opening",
        t("When the Sentence Opens with Something Else", "句子以其他内容开头时"),
        t(
          "The subject is not always first. A sentence can open with a phrase that tells when or where, usually followed by a comma. The subject comes after it.\n\nIn *After the game, the players rested*, ask who rested. The players did, so the subject is **the players**, not *the game*.\n\n> **Watch out.** Never pick a noun from the opening phrase before the comma—that phrase only sets the time or place.",
          "主语不一定在最前面。句子可以用说明时间或地点的短语开头，后面通常有逗号，主语在它后面。\n\n在 *After the game, the players rested* 中，问一问是谁休息了。是球员，所以主语是 **the players**，而不是 *the game*。\n\n> **注意。**不要从逗号前面的开头短语里找主语——那部分只用来交代时间或地点。",
        ),
        choiceGenerator(
          t("What is the subject of this sentence?", "这句话的主语是什么？"),
          [...movedSubjectBank, ...movedSubjectMore],
          (right, shown) =>
            t(
              `Ask who or what does the action: **${right}**. The opening phrase only tells when or where.\n\n**Check.** Cover the opening phrase before the comma in “${shown}”—the main clause begins right with **${right}**.`,
              `问一问是谁或什么在做这个动作：**${right}**。开头的短语只说明时间或地点。\n\n**检验。**遮住“${shown}”中逗号前面的短语——主句正好从 **${right}** 开始。`,
            ),
          (wrong, _right, shown) =>
            shown.split(",")[0]!.includes(wrong)
              ? t(
                  `“${wrong}” belongs to the opening phrase, which only tells when or where. The subject comes after the comma.`,
                  `“${wrong}” 属于开头的短语，它只说明时间或地点。主语在逗号后面。`,
                )
              : t(
                  `“${wrong}” belongs to the part that tells what happens, not to who or what does it.`,
                  `“${wrong}” 属于说明发生了什么的部分，而不是做这件事的人或物。`,
                ),
        ),
      ),
    ],
  },
  {
    id: "nouns-and-pronouns",
    title: t("Nouns and Pronouns", "名词和代词"),
    summary: t("Nouns name things; pronouns stand in for them, in the right form.", "名词为事物命名；代词代替名词，并要用对形式。"),
    intro: t(
      "In *Sam lost the keys, but he found them later*, *Sam* and *keys* are nouns, while *he* and *them* are pronouns standing in for them. Recognizing nouns and choosing the right pronoun form keeps every sentence clear.",
      "在 *Sam lost the keys, but he found them later* 中，*Sam* 和 *keys* 是名词，*he* 和 *them* 是代替它们的代词。认清名词并选对代词形式，句子才会清楚自然。",
    ),
    prerequisites: [],
    encompasses: [],
    xp: 10,
    knowledgePoints: [
      point(
        "nouns",
        t("Nouns", "名词"),
        t(
          "A **noun** names a person, place, thing or idea: *teacher*, *Paris*, *pencil*, *courage*. You can usually put *the* or *a* in front of it, or make it plural.\n\nWords that describe (*tall*) or show action (*jump*) are not nouns, even when they sit next to one.\n\n> **Watch out.** Ideas and feelings like *honesty* and *joy* are nouns too, while pronouns like *she* or *they* stand in for nouns rather than being nouns themselves.",
          "**名词**（noun）为人、地点、事物或概念命名：*teacher*、*Paris*、*pencil*、*courage*。名词前通常可以加 *the* 或 *a*，也可以变成复数。\n\n描述性的词（*tall*）或表示动作的词（*jump*）不是名词，即使它们紧挨着名词。\n\n> **注意。**像 *honesty*、*joy* 这样的抽象概念也是名词，而 *she*、*they* 是代替名词的代词，不是名词本身。",
        ),
        choiceGenerator(
          t("Which word in this sentence is a noun?", "这句话中哪个词是名词？"),
          [...nounBank, ...nounMore, ...nounCross],
          (right) =>
            t(
              `**${right}** names a person, place, thing or idea, so it is a noun.\n\n**Check.** Test putting *the* or *my* in front of **${right}**—it names a thing or idea you can talk about.`,
              `**${right}** 为人、地点、事物或概念命名，所以是名词。\n\n**检验。**试着在 **${right}** 前面加上 *the* 或 *my*——它指的是一个可以谈论的事物或概念。`,
            ),
          notNoun,
        ),
      ),
      point(
        "pronouns",
        t("Pronouns", "代词"),
        t(
          "A **pronoun** takes the place of a noun so that we need not repeat it. Common pronouns are *I, you, he, she, it, we, they, me, him, her, us, them, his, its, their*.\n\nIn *Ana lost her hat, but she found it*, the words *her* and *she* stand for Ana, and *it* stands for the hat.\n\n> **Watch out.** Do not pick a noun like *girls* or *cat*—a pronoun replaces the noun instead of naming it directly.",
          "**代词**（pronoun）代替名词，免得重复。常见代词有 *I, you, he, she, it, we, they, me, him, her, us, them, his, its, their*。\n\n在 *Ana lost her hat, but she found it* 中，*her* 和 *she* 指 Ana，*it* 指帽子。\n\n> **注意。**不要错选 *girls*、*cat* 这样的名词——代词是用来代替名词的，而不是直接命名。",
        ),
        choiceGenerator(
          t("Which word in this sentence is a pronoun?", "这句话中哪个词是代词？"),
          [...pronounBank, ...pronounMore, ...pronounCross],
          (right) =>
            t(
              `**${right}** stands in for a noun, so it is a pronoun.\n\n**Check.** Ask which person or thing **${right}** replaces in the sentence—you can point straight back to a noun or speaker.`,
              `**${right}** 代替名词，所以是代词。\n\n**检验。**问一问 **${right}** 在句中代替哪个人或物——它可以直接对应回某个名词或说话人。`,
            ),
          notPronoun,
        ),
      ),
      point(
        "pronoun-forms",
        t("Choosing the Form of a Pronoun", "选择代词的形式"),
        t(
          "A pronoun changes form with its job. Before a verb, as the one acting, use *I, he, she, we, they*. After a verb or a word like *to*, use *me, him, her, us, them*. To show ownership, use *my, his, her, our, their, its*.\n\nWhen two people are named, try the pronoun alone: *Mia and I left*, because you would say *I left*, not *me left*.\n\n> **Watch out.** In pairs like *My friends and ___* or *praised Theo and ___*, always cover the other person's name and read the pronoun by itself.",
          "代词的形式随它的作用而变。在动词前作为动作发出者时，用 *I, he, she, we, they*。在动词或 *to* 之类的词后面，用 *me, him, her, us, them*。表示所属时，用 *my, his, her, our, their, its*。\n\n提到两个人时，单独试一下代词：*Mia and I left*，因为你会说 *I left*，而不是 *me left*。\n\n> **注意。**遇到 *My friends and ___* 或 *praised Theo and ___* 这样并列两个人时，遮住另一个人的名字，单独读代词就能听出对错。",
        ),
        choiceGenerator(
          t("Which pronoun completes the sentence?", "哪个代词能补全句子？"),
          [...pronounFormBank, ...pronounFormMore, ...pronounFormCross],
          (right, shown) =>
            t(
              `The right form is **${right}**: ${shown.replace("___", right)}\n\n**Check.** Try **${right}** alone in its slot (ignoring any paired name)—it matches its job as subject, object, or owner.`,
              `正确的形式是 **${right}**：${shown.replace("___", right)}\n\n**检验。**把 **${right}** 单独放进这个位置读一遍（忽略并列的另一人）——它正好符合主语、宾语或所属的作用。`,
            ),
          notThisForm,
        ),
      ),
    ],
  },
  {
    id: "complete-sentences-and-fragments",
    title: t("Complete Sentences and Fragments", "完整句和句子片段"),
    summary: t("A sentence needs a subject and a predicate and must stand alone.", "句子需要主语和谓语，并且能独立成句。"),
    intro: t(
      "*Ran all the way to school.* has a period at the end, yet it never says who ran; *Because the road was closed.* leaves you waiting to hear what happened next. Spotting fragments—and fixing what is missing—makes every sentence complete.",
      "*Ran all the way to school.* 虽然有句号，却没说出是谁跑；*Because the road was closed.* 让人还在等下文。学会识别句子片段并补全缺少的部分，写出来的每句话才站得住。",
    ),
    prerequisites: ["subjects-and-predicates"],
    encompasses: [{ topic: "subjects-and-predicates", weight: 0.4 }],
    xp: 12,
    knowledgePoints: [
      point(
        "missing-part",
        t("Fragments Missing a Part", "缺少成分的片段"),
        t(
          "A **complete sentence** has a subject and a predicate. A group of words missing one of them is a **fragment**, even if it starts with a capital and ends with a period.\n\n*The boat near the shore* has no predicate: what about the boat? *Rocked near the shore* has no subject: what rocked?\n\n> **Watch out.** Do not be fooled by a capital letter and a period—always check for *both* a who/what (subject) and an action/state (predicate).",
          "**完整句**（complete sentence）有主语和谓语。缺少其中之一的一组词是**片段**（fragment），即使它以大写字母开头、以句号结尾。\n\n*The boat near the shore* 没有谓语：船怎么了？*Rocked near the shore* 没有主语：什么在摇晃？\n\n> **注意。**不要被首字母大写和句号骗了——一定要同时检查有没有“谁/什么”（主语）和“做什么/是什么”（谓语）。",
        ),
        choiceGenerator(
          t("Is this a complete sentence? If not, what is missing?", "这是完整句吗？如果不是，缺少什么？"),
          [...missingPartBank, ...missingPartMore],
          (right) =>
            t(
              `**${right}**. A complete sentence needs both a subject and a predicate.\n\n**Check.** Ask two questions: *who or what?* and *what does it do?* ${right === "Complete sentence" ? "Both have clear answers here." : right === "Fragment with no subject" ? "The action is there, but nobody is named to do it." : "Something is named, but no verb tells what it does or is."}`,
              `答案是 **${right}**。完整句必须同时具备主语和谓语。\n\n**检验。**问两个问题：“是谁或什么？”和“做了什么？”${right === "Complete sentence" ? "这里两个问题都有明确答案。" : right === "Fragment with no subject" ? "动作有了，但没有说出是谁做的。" : "人或物有了，但没有动词说明它做什么或是什么。"}`,
            ),
          fromTable(fragmentLabelFeedback),
        ),
      ),
      point(
        "clause-fragment",
        t("Fragments That Cannot Stand Alone", "不能独立成句的片段"),
        t(
          "Words such as *because, when, although, if* and *since* make a group of words depend on something else. *Because the road was closed* has a subject and a verb, yet it leaves the reader waiting: what happened because of that?\n\nIt is still a fragment unless it joins a complete thought: *We turned back because the road was closed.*\n\n> **Watch out.** A subject and verb after *because*, *when*, *although*, or *if* still cannot stand alone—check whether a main clause completes the thought.",
          "*because, when, although, if* 和 *since* 这类词会让一组词依赖其他内容。*Because the road was closed* 有主语和动词，但读者仍在等待：因此发生了什么？\n\n它仍然是片段，除非接上完整的意思：*We turned back because the road was closed.*\n\n> **注意。***because*、*when*、*although*、*if* 后面就算有主语和动词，也不能独立成句——一定要看有没有主句把意思说完。",
        ),
        choiceGenerator(
          t("Is this a complete sentence? If not, what is wrong with it?", "这是完整句吗？如果不是，问题在哪里？"),
          [...clauseFragmentBank, ...clauseFragmentMore],
          (right) =>
            t(
              `**${right}**. A clause beginning with a word like *because* or *when* needs a main clause to finish the thought.\n\n**Check.** Read it aloud and pause at the period—${right === "Complete sentence" ? "the thought feels finished." : "it leaves you waiting to ask *and then what?*"}`,
              `答案是 **${right}**。以 *because* 或 *when* 这类词开头的从句，需要主句把意思说完。\n\n**检验。**大声读到句号处停下——${right === "Complete sentence" ? "意思已经完整说完了。" : "听起来话没说完，让人忍不住问“然后呢？”"}`,
            ),
          fromTable(clauseLabelFeedback),
        ),
      ),
      point(
        "fixing-fragments",
        t("Fixing a Fragment", "修改片段"),
        t(
          "To fix a fragment, add what is missing: a predicate, a subject, or the complete thought that a word like *because* is waiting for. Adding more description does not help.\n\n*The tall man in the green coat* stays a fragment however long it gets, until the man does something: *The tall man in the green coat waved.*\n\n> **Watch out.** A longer sentence is not automatically complete—adding extra details or *-ing* words without a real subject and main verb still leaves a fragment.",
          "修改片段时，补上缺少的部分：谓语、主语，或者 *because* 这类词等待的完整意思。增加描述没有用。\n\n*The tall man in the green coat* 不论多长都仍是片段，直到这个人做了什么：*The tall man in the green coat waved.*\n\n> **注意。**句子写长不等于完整——如果只加修饰语或 *-ing* 词，却没有补上真正的主语和谓语动词，它依然是片段。",
        ),
        choiceGenerator(
          t("Which one fixes this fragment?", "哪一项修改了这个片段？"),
          [...fixFragmentBank, ...fixFragmentMore],
          (right) =>
            t(
              `**${right}** supplies the missing piece so the sentence stands alone.\n\n**Check.** Read **${right}** aloud by itself—it has a subject, a main verb, and leaves no thought hanging.`,
              `**${right}** 补上了缺少的成分，使句子能够独立成立。\n\n**检验。**单独朗读 **${right}**——它有主语、有主要动词，意思也完全说完了。`,
            ),
          stillFragment,
        ),
      ),
    ],
  },
  {
    id: "simple-verb-tenses",
    title: t("Simple Verb Tenses", "一般时态"),
    summary: t("Past, present and future, including common irregular verbs.", "过去、现在和将来，包括常见的不规则动词。"),
    intro: t(
      "*Yesterday, we watched a movie*, *Every morning, my dad makes coffee*, and *Tomorrow, the class will visit the museum* each put the verb in the time the sentence names. Matching the verb—regular or irregular—to the time word keeps timelines clear.",
      "*Yesterday, we watched a movie*、*Every morning, my dad makes coffee*、*Tomorrow, the class will visit the museum*，三句话的动词都与各自的时间一致。让规则和不规则动词对上时间词，时间才不会乱。",
    ),
    prerequisites: ["subjects-and-predicates"],
    encompasses: [],
    xp: 12,
    knowledgePoints: [
      point(
        "choosing-tense",
        t("Past, Present and Future", "过去、现在和将来"),
        t(
          "A verb's **tense** tells when something happens. The past usually adds *-ed* (*walked*). The present describes what is true or happens regularly (*walks*). The future uses *will* (*will walk*).\n\nTime words such as *yesterday*, *every day* and *tomorrow* show which tense a sentence needs.\n\n> **Watch out.** Check the time clue at the start of the sentence first—*every day* or *each spring* calls for present tense, not past or future.",
          "动词的**时态**（tense）说明事情发生的时间。过去时通常加 *-ed*（*walked*）。现在时描述事实或经常发生的事（*walks*）。将来时用 *will*（*will walk*）。\n\n*yesterday*、*every day*、*tomorrow* 这样的时间词说明句子需要哪种时态。\n\n> **注意。**先看句首的时间词——*every day*、*each spring* 表示习惯，要用现在时，而不是过去时或将来时。",
        ),
        choiceGenerator(
          t("Which verb completes the sentence?", "哪个动词能补全句子？"),
          [...tenseBank, ...tenseMore],
          (right, shown) =>
            t(
              `The time words call for **${right}**: ${shown.replace("___", right)}\n\n**Check.** Match the opening time phrase with **${right}**—both point to the same time (past, present, or future).`,
              `时间词要求使用 **${right}**：${shown.replace("___", right)}\n\n**检验。**把句首的时间短语和 **${right}** 对照——两者指向同一个时间（过去、现在或将来）。`,
            ),
          tenseFeedback,
        ),
      ),
      point(
        "irregular-past",
        t("Irregular Past Forms", "不规则过去式"),
        t(
          "Many common verbs do not add *-ed* in the past. They change in their own way: *go* becomes *went*, *see* becomes *saw*, *teach* becomes *taught*. These forms have to be learned one by one, and using them often is what makes them stick.\n\n> **Watch out.** Never add *-ed* to an irregular verb (*goed*, *catched*), and do not use the *have* form (*gone*, *seen*, *written*) by itself after *Yesterday*.",
          "许多常用动词的过去式不加 *-ed*，而是有自己的变化：*go* 变成 *went*，*see* 变成 *saw*，*teach* 变成 *taught*。这些形式要逐个学习，多用才能记住。\n\n> **注意。**不要给不规则动词强加 *-ed*（如 *goed*、*catched*），也不要在 *Yesterday* 后单独用过去分词（如 *gone*、*seen*、*written*）。",
        ),
        typedGenerator(
          "word-form",
          t("Type the past form of the verb.", "输入动词的过去式。"),
          [...irregularBank, ...irregularMore, ...irregularCross],
          (right, shown) =>
            t(
              `The past form is **${right}**. This verb is irregular and does not add *-ed*.\n\n**Check.** Read the second sentence aloud: “${shown.split(". ")[1]?.replace("___", right) ?? right}” It sounds natural without *have* or *had* in front of it.`,
              `过去式是 **${right}**。这个动词不规则，不加 *-ed*。\n\n**检验。**朗读第二句：“${shown.split(". ")[1]?.replace("___", right) ?? right}” 前面不加 *have* 或 *had* 也完全通顺。`,
            ),
          simpleVerbTensesIrregularPastNot,
        ),
      ),
    ],
  },
  {
    id: "subject-verb-agreement",
    title: t("Subject-Verb Agreement", "主谓一致"),
    summary: t("A verb matches its subject, even when other words come between them.", "动词要与主语一致，即使中间隔着其他词。"),
    intro: t(
      "We say *The dog barks* but *The dogs bark*, and *The box of crayons is on the desk* even though *crayons* sits right before the verb. Finding the true subject—and matching singular with singular, plural with plural—keeps verbs accurate.",
      "我们说 *The dog barks*，也说 *The dogs bark*；即使 *crayons* 紧挨在动词前面，也要说 *The box of crayons is on the desk*。找出真正的主语并保持单复数一致，动词才不会写错。",
    ),
    prerequisites: ["simple-verb-tenses"],
    encompasses: [{ topic: "simple-verb-tenses", weight: 0.2 }],
    xp: 12,
    knowledgePoints: [
      point(
        "basic-agreement",
        t("Singular and Plural Subjects", "单数和复数主语"),
        t(
          "In the present tense, a verb must **agree** with its subject. A singular subject (*he, she, it, the dog*) takes a verb ending in *-s*: *The dog barks*. A plural subject (*they, we, the dogs*) takes the verb without it: *The dogs bark*.\n\nThe *-s* moves: nouns add it to become plural, and verbs drop it.\n\n> **Watch out.** An *-ing* word (*barking*, *playing*) cannot be the main verb on its own without *is* or *are* in front of it.",
          "在现在时中，动词必须与主语**一致**（agree）。单数主语（*he, she, it, the dog*）的动词以 *-s* 结尾：*The dog barks*。复数主语（*they, we, the dogs*）的动词不加 *-s*：*The dogs bark*。\n\n*-s* 会移动：名词加上它变成复数，动词则去掉它。\n\n> **注意。***-ing* 形式（如 *barking*、*playing*）前面没有 *is* 或 *are* 时，不能单独作句子的谓语动词。",
        ),
        choiceGenerator(
          t("Which verb agrees with the subject?", "哪个动词与主语一致？"),
          [...agreementBank, ...agreementMore, ...agreementCross],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} The verb matches its subject in number.\n\n**Check.** Replace the subject with *it/he/she* (singular → *-s*) or *they/we* (plural → no *-s*)—**${right}** matches.`,
              `${shown.replace("___", `**${right}**`)} 动词与主语的单复数一致。\n\n**检验。**把主语换成 *it/he/she*（单数加 *-s*）或 *they/we*（复数不加 *-s*）——**${right}** 正好匹配。`,
            ),
          agreementFeedback,
        ),
      ),
      point(
        "words-between",
        t("Words Between the Subject and the Verb", "主语和动词之间的词"),
        t(
          "Words that come between a subject and its verb do not change the agreement. In *The box of crayons is on the desk*, the subject is *box*, not *crayons*, so the verb is singular. To check, cover the phrase: *The box is on the desk.*\n\nTwo subjects joined by *and* are plural: *Tom and Ana ride the bus.*\n\n> **Watch out.** Do not match the verb to the nearest noun inside an *of* or *in* phrase—cover that middle phrase first, then pick the verb.",
          "主语和动词之间的词不影响一致关系。在 *The box of crayons is on the desk* 中，主语是 *box*，不是 *crayons*，所以动词用单数。检查时可以遮住短语：*The box is on the desk.*\n\n用 *and* 连接的两个主语是复数：*Tom and Ana ride the bus.*\n\n> **注意。**不要把动词和 *of* 或 *in* 短语里离它最近的名词搭配——先遮住中间短语，再选动词。",
        ),
        choiceGenerator(
          t("Which verb agrees with the subject?", "哪个动词与主语一致？"),
          [...hardAgreementBank, ...hardAgreementMore, ...hardAgreementCross],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} Find the real subject, ignoring any phrase between it and the verb.\n\n**Check.** Mentally cross out the phrase between the subject and the blank (or count the subjects joined by *and*)—the true subject takes **${right}**.`,
              `${shown.replace("___", `**${right}**`)} 找到真正的主语，忽略它和动词之间的短语。\n\n**检验。**在心里划掉主语和空格之间的短语（或数一数 *and* 连接的几个主语）——真正的主语搭配 **${right}**。`,
            ),
          hardAgreementFeedback,
        ),
      ),
    ],
  },
  {
    id: "pronoun-antecedent-agreement",
    title: t("Pronoun-Antecedent Agreement", "代词与先行词一致"),
    summary: t("A pronoun matches the noun it stands for and points to it clearly.", "代词要与所指的名词一致，并且指代清楚。"),
    intro: t(
      "*The bird fed its chicks* matches singular *bird* with *its*, while *The vase broke when I set it on the table* leaves no doubt about what broke. Good writers match every pronoun to its noun and make sure it points to only one.",
      "*The bird fed its chicks* 用 *its* 呼应单数 *bird*，而 *The vase broke when I set it on the table* 让人一眼看清摔碎的是花瓶。写好句子，既要让代词和先行词一致，也要让指代毫不含糊。",
    ),
    prerequisites: ["nouns-and-pronouns"],
    encompasses: [{ topic: "nouns-and-pronouns", weight: 0.3 }],
    xp: 10,
    knowledgePoints: [
      point(
        "matching-antecedent",
        t("Matching the Antecedent", "与先行词一致"),
        t(
          "The noun a pronoun stands for is its **antecedent**. The two must match: *The students opened their books*, with *their* for the plural *students*. *The company lowered its prices*, since a company is treated as one thing, and so is a team.\n\n> **Watch out.** Group nouns like *the team*, *the school*, and *the company* act as one unit, so they take singular *its* rather than *their*.",
          "代词所指的名词是它的**先行词**（antecedent），两者必须一致：*The students opened their books*，*their* 对应复数 *students*。*The company lowered its prices*，因为公司被视为一个整体，球队也一样。\n\n> **注意。***the team*、*the school*、*the company* 这类集体名词被当作一个整体，要用单数 *its* 而不是 *their*。",
        ),
        choiceGenerator(
          t("Which pronoun completes the sentence?", "哪个代词能补全句子？"),
          [...antecedentBank, ...antecedentMore, ...antecedentCross],
          (right, shown) =>
            t(
              `${shown.replace("___", `**${right}**`)} The pronoun matches the noun it stands for.\n\n**Check.** Draw an arrow from **${right}** back to its antecedent—they match in number (one vs. more than one) and kind.`,
              `${shown.replace("___", `**${right}**`)} 代词与它所指的名词一致。\n\n**检验。**从 **${right}** 画一个箭头指回它的先行词——两者在单复数和人/物上完全一致。`,
            ),
          notAntecedent,
        ),
      ),
      point(
        "clear-reference",
        t("Making the Reference Clear", "让指代清楚"),
        t(
          'A pronoun confuses the reader when it could point to two nouns. In *Jon told Eli that he was late*, who was late? Rewrite so that only one reading is possible: *Jon told Eli, "I am late."*\n\nThe usual cures are to repeat the noun or to reorder the sentence, so that the pronoun has one possible antecedent.\n\n> **Watch out.** Whenever two people of the same pronoun (*he/he*, *she/she*) or two things (*it/it*) appear before a pronoun, test whether a reader could confuse them.',
          '当代词可能指向两个名词时，读者就会困惑。在 *Jon told Eli that he was late* 中，到底是谁迟到了？改写后应该只有一种理解：*Jon told Eli, "I am late."*\n\n常用的办法是重复名词或调整语序，让代词只有一个可能的先行词。\n\n> **注意。**只要一个代词前面出现两个可用同一代词指代的人（两个 *he* 或两个 *she*）或两个物（两个 *it*），就要检查读者会不会混淆。',
        ),
        choiceGenerator(
          t("Choose the clearest sentence.", "选出最清楚的句子。"),
          [...clearReferenceBank, ...clearReferenceMore, ...clearReferenceCross],
          (right) =>
            t(
              `**${right}** can be read only one way. In the other choices, the pronoun could point to either noun.\n\n**Check.** Ask the prompt's question again after reading **${right}**—there is only one possible answer, with no guessing.`,
              `**${right}** 只有一种理解。在其他选项中，代词可能指向任一名词。\n\n**检验。**读完 **${right}** 后再问一遍题目里的问题——答案唯一，不需要猜测。`,
            ),
          (wrong, _right, _shown, position) =>
            position === 0
              ? t(
                  `In “${wrong}”, the pronoun sits after two matching nouns, so a reader cannot tell which one it points to.`,
                  `在“${wrong}”中，代词跟在两个同类名词后面，读者分不清它到底指哪一个。`,
                )
              : t(
                  `“${wrong}” leaves the pronoun ambiguous—both nouns could fit it, so the sentence can be read two ways.`,
                  `“${wrong}”里的代词指代含糊——前面两个名词都说得通，句子产生了歧义。`,
                ),
        ),
      ),
    ],
  },
];
