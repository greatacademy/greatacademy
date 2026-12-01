// Phonics: longer words (CCSS RF.1.3d and e, RF.2.3c and d). Reading a word of two closed syllables by breaking it
// between its two middle consonants, writing it from its parts, and reading a word with a common prefix or suffix, *un-*,
// *re-*, *-ful*, *-less*, *-ly* or *-er*, from the meaning of its parts.

import { type TopicDef, t } from "@ga/content";
import type { ChoiceItem, TypedItem } from "@ga/subject-english";
import { choose, topic, type } from "../grade-5/kit.ts";

/** SPLITS are words of two closed syllables, each at the break between its two middle consonants. */
const SPLITS = [
  "rab·bit",
  "nap·kin",
  "sun·set",
  "bas·ket",
  "kit·ten",
  "muf·fin",
  "pic·nic",
  "in·sect",
  "pup·pet",
  "mag·net",
  "cac·tus",
  "ten·nis",
  "gob·lin",
  "den·tist",
  "con·test",
  "plas·tic",
  "hid·den",
  "mit·ten",
  "un·til",
  "zig·zag",
  "vel·vet",
  "pub·lish",
  "ab·sent",
  "chip·munk",
].map((s) => {
  const [first = "", second = ""] = s.split("·");
  return { word: first + second, first, second };
});

/** splitItems offer a word's right break, a break one letter early and one letter late. */
const splitItems: readonly ChoiceItem[] = SPLITS.map(({ word, first, second }) => [
  word,
  `${first}·${second}`,
  [`${first.slice(0, -1)}·${first.at(-1)}${second}`, `${first}${second[0]}·${second.slice(1)}`],
]);

/** joinItems ask for a word from its two syllables; the likely mistake drops the first letter of the second. */
const joinItems: readonly TypedItem[] = SPLITS.map(({ word, first, second }) => ({
  shown: `${first} + ${second}`,
  accepted: [word],
  wrong: [first + second.slice(1)],
}));

const twoSyllables = topic("reading", {
  id: "reading-two-syllable-words",
  title: ["Reading Two-Syllable Words", "读双音节词"],
  summary: [
    "Break a word such as *rabbit* or *basket* between its two middle consonants, read each part, and join them.",
    "把 *rabbit*、*basket* 这样的词从中间两个辅音之间断开，分别读每一部分，再合起来。",
  ],
  intro: [
    "A long word is often two short ones you can already read. *Napkin* looks hard, but break it in the middle: *nap*, *kin*. Read each part like a short-vowel word, then put them together: **napkin**. Each part, a **syllable**, has one vowel sound.",
    "长词常常是两个你已经会读的短词。*napkin* 看起来难，但从中间断开：*nap*、*kin*。像读短元音词一样读每一部分，再合起来：**napkin**。每一部分叫一个**音节**，各有一个元音。",
  ],
  after: ["reading-words-with-blends"],
  xp: 10,
  points: [
    choose(
      "break-the-word",
      ["Break the Word", "把词断开"],
      [
        "Find the two vowels, then the two consonants between them. Break **between** those consonants: in *basket*, *a* and *e* are the vowels, *s* and *k* stand between, so **bas·ket**. Each part ends with a consonant, so its vowel is short.\n\n> **Watch out.** Do not leave a part without its own vowel, or break so that a part ends on its vowel: *ba·sket* would be read with a long *a*.",
        "先找出两个元音，再找出它们中间的两个辅音。在这两个辅音**之间**断开：在 *basket* 里，*a* 和 *e* 是元音，中间是 *s* 和 *k*，所以是 **bas·ket**。每一部分都以辅音结尾，所以元音是短音。\n\n> **注意。** 不要让某一部分没有自己的元音，也不要让某一部分以元音结尾：*ba·sket* 会被读成长 *a*。",
      ],
      ["Where does the word break into its two parts?", "这个词从哪里断成两部分？"],
      splitItems,
      (right, shown) => {
        const [a = "", b = ""] = right.split("·");
        return [
          `**${right}**: the break falls between the two consonants in the middle of *${shown}*, so *${a}* and *${b}* each have one short vowel.\n\n**Check.** Read *${a}*, then *${b}*, then faster: *${shown}*.`,
          `**${right}**：在 *${shown}* 中间的两个辅音之间断开，*${a}* 和 *${b}* 各有一个短元音。\n\n**检验。** 先读 *${a}*，再读 *${b}*，越读越快：*${shown}*。`,
        ];
      },
      [
        [
          "*{wrong}* breaks one letter too early: the first part ends on its vowel, so it would sound long. Break between the two middle consonants: **{right}**.",
          "*{wrong}* 断早了一个字母：第一部分以元音结尾，会读成长音。要在中间两个辅音之间断开：**{right}**。",
        ],
        [
          "*{wrong}* breaks one letter too late: the second part starts with its vowel and the first keeps both consonants. Break between them: **{right}**.",
          "*{wrong}* 断晚了一个字母：第二部分以元音开头，两个辅音都留在了第一部分。要在它们之间断开：**{right}**。",
        ],
      ],
    ),
    type(
      "join-the-parts",
      ["Join the Parts", "把两部分合起来"],
      [
        "Read each part, then write them one after the other with no letter lost: *muf* + *fin* = **muffin**. Say the word as you write to check each part is there.\n\n> **Watch out.** When the two middle letters are the same, keep both: *rabbit*, *kitten*, *muffin*. One letter less, *rabit*, is a common slip.",
        "读每一部分，再把它们一个接一个写下来，一个字母也不能少：*muf* + *fin* = **muffin**。边写边说，检查每一部分都在。\n\n> **注意。** 中间两个字母相同时，两个都要写：*rabbit*、*kitten*、*muffin*。少写一个，写成 *rabit*，是常见的错误。",
      ],
      ["Join the two parts. Type the word.", "把两部分合起来，写出这个词。"],
      joinItems,
      (right, shown) => {
        const [a = "", b = ""] = shown.split(" + ");
        return [
          `*${a}* and *${b}* together are **${right}**.\n\n**Check.** Cover the second part of *${right}*: *${a}* is left; uncover it: *${b}*.`,
          `*${a}* 和 *${b}* 合起来是 **${right}**。\n\n**检验。** 盖住 *${right}* 的后一部分：剩下 *${a}*；露出来：是 *${b}*。`,
        ];
      },
      (wrong, right, shown) => {
        const b = shown.split(" + ")[1] ?? "";
        return t(
          `*${wrong}* loses the first letter of *${b}*. Write both parts in full: **${right}**.`,
          `*${wrong}* 漏掉了 *${b}* 的第一个字母。两部分都要写全：**${right}**。`,
        );
      },
    ),
  ],
});

/** AFFIXES are the word parts taught, with what each means. */
const AFFIXES = {
  ful: ["*-ful* means *full of*", "*-ful* 表示“充满”"],
  less: ["*-less* means *without*", "*-less* 表示“没有”"],
  ly: ["*-ly* means *in a way*", "*-ly* 表示“以……的方式”"],
  er: ["*-er* means *one who*", "*-er* 表示“做……的人”"],
  un: ["*un-* means *not*, or undoes the action", "*un-* 表示“不”，或者把动作反过来"],
  re: ["*re-* means *again*", "*re-* 表示“再一次”"],
} as const satisfies Record<string, readonly [string, string]>;

/** affixOf finds the taught word part of a word. */
const affixOf = (word: string): keyof typeof AFFIXES => {
  if (word.startsWith("un")) return "un";
  if (word.startsWith("re")) return "re";
  if (word.endsWith("ful")) return "ful";
  if (word.endsWith("less")) return "less";
  if (word.endsWith("ly")) return "ly";
  return "er";
};

/** MEANINGS are words with a word part, what they mean, and the meanings of other parts on the same base. */
const MEANINGS = `
helpful|full of help|without help|help again
careless|without care|full of care|care again
hopeful|full of hope|without hope|not hope
fearless|without fear|full of fear|fear again
useless|without use|full of use|use again
thankful|full of thanks|without thanks|thank again
unhappy|not happy|very happy|happy again
unkind|not kind|kind again|in a kind way
unlock|undo the lock|lock again|one who locks
retell|tell again|not tell|one who tells
repaint|paint again|not paint|one who paints
reread|read again|not read|one who reads
painter|one who paints|paint again|in a painted way
teacher|one who teaches|teach again|without teaching
farmer|one who farms|farm again|without a farm
slowly|in a slow way|not slow|one who is slow
quickly|in a quick way|not quick|quick again
softly|in a soft way|not soft|soft again
colorful|full of color|without color|color again
painless|without pain|full of pain|pain again
untie|undo the tie|tie again|one who ties
unsafe|not safe|safe again|in a safe way
rebuild|build again|not build|one who builds
singer|one who sings|sing again|without singing
loudly|in a loud way|not loud|loud again
`;

/** wordFor are the words to write for a meaning, with a misspelling or the word with the opposite part. */
const wordFor: readonly TypedItem[] = [
  ["full of help", "help", "helpful", "helpfull", "helpless"],
  ["without care", "care", "careless", "careful", "carless"],
  ["full of hope", "hope", "hopeful", "hopefull", "hopeless"],
  ["without fear", "fear", "fearless", "fearful", "fearles"],
  ["not happy", "happy", "unhappy", "rehappy"],
  ["tell again", "tell", "retell", "untell"],
  ["one who paints", "paint", "painter", "paintor"],
  ["in a slow way", "slow", "slowly", "slowley"],
  ["not kind", "kind", "unkind", "rekind"],
  ["read again", "read", "reread", "unread"],
  ["one who farms", "farm", "farmer", "farmor"],
  ["in a soft way", "soft", "softly", "softley"],
  ["full of thanks", "thank", "thankful", "thankfull"],
  ["without use", "use", "useless", "useful"],
  ["paint again", "paint", "repaint", "unpaint"],
  ["one who teaches", "teach", "teacher", "teachor"],
  ["in a quick way", "quick", "quickly", "quickley"],
  ["full of pain", "pain", "painful", "painfull", "painless"],
  ["without a home", "home", "homeless", "homeles"],
  ["undo the lock", "lock", "unlock", "relock"],
].map(([meaning = "", base = "", right = "", ...wrong]) => ({ shown: `${meaning} (${base})`, accepted: [right], wrong }));

const suffixes = topic("reading", {
  id: "reading-words-with-suffixes",
  title: ["Reading Words with Prefixes and Suffixes", "读带前缀和后缀的词"],
  summary: [
    "Read *un-*, *re-*, *-ful*, *-less*, *-ly* and *-er* on a word you know, and tell what the whole word means.",
    "读出加在熟悉的词上的 *un-*、*re-*、*-ful*、*-less*、*-ly*、*-er*，并说出整个词的意思。",
  ],
  intro: [
    "*Help*, *helpful*, *helpless*: one base word, and a small part on the end changes what it means. *-ful* means *full of*, *-less* means *without*. A part on the front works the same way: *un-* means *not*, *re-* means *again*. Find the base word, then add the meaning of the part.",
    "*help*、*helpful*、*helpless*：同一个基础词，末尾加一个小部分，意思就变了。*-ful* 表示“充满”，*-less* 表示“没有”。加在前面的部分也一样：*un-* 表示“不”，*re-* 表示“再一次”。先找出基础词，再加上这个部分的意思。",
  ],
  after: ["reading-words-with-endings", "reading-two-syllable-words"],
  xp: 10,
  points: [
    choose(
      "what-the-word-means",
      ["What the Word Means", "这个词是什么意思"],
      [
        "Split the word into its base and its part. *Careless* is *care* + *-less*. *-less* means *without*, so *careless* means **without care**.\n\n> **Watch out.** *-ful* and *-less* mean opposite things: *careful* is full of care, *careless* is without it. Check which one the word has before you choose.",
        "把词分成基础词和添加的部分。*careless* 是 *care* + *-less*。*-less* 表示“没有”，所以 *careless* 的意思是 **without care**（不小心）。\n\n> **注意。** *-ful* 和 *-less* 的意思正好相反：*careful* 是充满小心，*careless* 是没有小心。选之前先看清这个词用的是哪一个。",
      ],
      ["What does the word mean?", "这个词是什么意思？"],
      MEANINGS,
      (right, shown) => {
        const [en, zh] = AFFIXES[affixOf(shown)];
        return [
          `${en}, so **${shown}** means **${right}**.\n\n**Check.** Use it in a sentence in place of *${right}*: the sentence still means the same.`,
          `${zh}，所以 **${shown}** 的意思是 **${right}**。\n\n**检验。** 在句子里用 *${shown}* 替换 *${right}*：句子的意思不变。`,
        ];
      },
      [
        [
          "*{wrong}* would need another word part. Find the part added to the base word in *{shown}*: it means **{right}**.",
          "*{wrong}* 要用另一个词缀才对。找出 *{shown}* 里加在基础词上的部分：它的意思是 **{right}**。",
        ],
        [
          "*{wrong}* would need another word part. Find the part added to the base word in *{shown}*: it means **{right}**.",
          "*{wrong}* 要用另一个词缀才对。找出 *{shown}* 里加在基础词上的部分：它的意思是 **{right}**。",
        ],
      ],
    ),
    type(
      "the-word-for-a-meaning",
      ["The Word for a Meaning", "按意思写出词"],
      [
        "Start with the base word in brackets and pick the part that gives the meaning: *full of hope* is *hope* + *-ful* = **hopeful**.\n\n> **Watch out.** *-ful* has only one *l*: *hopeful*, not *hopefull*. And *-less* has two *s*s.",
        "从括号里的基础词开始，选出能表达这个意思的部分：*full of hope* 是 *hope* + *-ful* = **hopeful**。\n\n> **注意。** *-ful* 只有一个 *l*：是 *hopeful*，不是 *hopefull*。*-less* 有两个 *s*。",
      ],
      ["Type the word that has this meaning. Use the base word in brackets.", "写出有这个意思的词，用括号里的基础词。"],
      wordFor,
      (right) => {
        const [en, zh] = AFFIXES[affixOf(right)];
        return [
          `${en}: **${right}**.\n\n**Check.** Split *${right}* again into its base and its part: they give back the meaning you were asked for.`,
          `${zh}：**${right}**。\n\n**检验。** 再把 *${right}* 分成基础词和添加的部分：合起来正是要求的意思。`,
        ];
      },
      (wrong, right) => {
        const [en, zh] = AFFIXES[affixOf(right)];
        return t(`*${wrong}* is not it: ${en}, and it is spelled **${right}**.`, `*${wrong}* 不对：${zh}，拼作 **${right}**。`);
      },
    ),
  ],
});

/** longerWordTopics are the phonics topics of two-syllable words and of words with prefixes and suffixes. */
export const longerWordTopics: readonly TopicDef[] = [twoSyllables, suffixes];
