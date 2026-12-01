// Phonics: words with endings and the soft sounds of c and g (CCSS RF.1.3f, RF.2.3d and e, L.1.4c). Reading a word
// with -s, -es, -ed or -ing back to its base word and choosing the form a sentence's time asks for; spelling a base word
// with an ending, doubling a last letter, dropping a silent e and changing y to i where English does; and telling when c
// says /s/ and g says /j/.

import { type TopicDef, t } from "@ga/content";
import type { ChoiceItem, TypedItem } from "@ga/subject-english";
import { choose, type Pair, topic, type } from "../grade-5/kit.ts";

// Reading words with endings.

/** BASES are words with an ending, their base word, the base cut off without undoing the spelling, and a near word. */
const BASES = `
hopping|hop|hopp|hope
hoping|hope|hop|hopp
tapping|tap|tapp|tape
taping|tape|tap|tapp
planned|plan|plann|plane
biting|bite|bit|bitt
cutting|cut|cutt|cute
mopping|mop|mopp|mope
riding|ride|rid|ridd
skipped|skip|skipp|skipe
baked|bake|bak|back
smiled|smile|smil|smill
waving|wave|wav|wavv
stopped|stop|stopp|stope
cried|cry|cri|crie
tried|try|tri|trie
flies|fly|fli|flie
carried|carry|carri|carrie
dried|dry|dri|drie
boxes|box|boxe|boxs
wishes|wish|wishe|wis
`;

/** change says how the spelling of a base word changed when its ending was added. */
const change = (base: string, word: string): Pair => {
  if (/(.)\1(ing|ed)$/u.test(word) && !/(.)\1$/u.test(base))
    return [`the last letter of *${base}* was doubled`, `*${base}* 的最后一个字母双写了`];
  if (base.endsWith("e") && word === `${base.slice(0, -1)}${ending(word)}`)
    return [`the silent *e* of *${base}* was dropped`, `*${base}* 不发音的 *e* 去掉了`];
  if (base.endsWith("y") && word === `${base.slice(0, -1)}i${ending(word)}`)
    return [`the *y* of *${base}* changed to *i*`, `*${base}* 的 *y* 变成了 *i*`];
  if (word === `${base}es`) return [`*-es*, not *-s*, was added after *${hiss(base)}*`, `在 *${hiss(base)}* 后面加的是 *-es*，不是 *-s*`];
  return [`the ending was simply added`, `直接加上了词尾`];
};

/** hiss is the end of a base word after which *-es* is added: *s*, *x*, *z*, *sh* or *ch*. */
const hiss = (base: string) => /(sh|ch|ss|s|x|z)$/u.exec(base)?.[1] ?? "";

/** ending is the ending of a word built on a base word. */
const ending = (word: string) => /(ing|ed|es|s)$/u.exec(word)?.[1] ?? "";

/** SENTENCES are sentences with a verb to put in the form their time asks for. */
const SENTENCES = `
Yesterday Sam ___ the dog. (walk)|walked|walking|walks
Look! The frog is ___ on the rock. (hop)|hopping|hopped|hops
Every day Mia ___ her teeth. (brush)|brushes|brushing|brushed
Last night Dad ___ a cake. (bake)|baked|baking|bakes
I am ___ my hands now. (wash)|washing|washed|washes
Every morning the baby ___. (cry)|cries|crying|cried
Yesterday we ___ seeds in the garden. (plant)|planted|planting|plants
The kids are ___ in the park. (skip)|skipping|skipped|skips
Every day Ben ___ the ball. (kick)|kicks|kicking|kicked
Last week Gran ___ the old clock. (fix)|fixed|fixing|fixes
She is ___ at the camera. (smile)|smiling|smiled|smiles
Yesterday the bus ___ at our school. (stop)|stopped|stopping|stops
Every night Mom ___ me. (hug)|hugs|hugging|hugged
We are ___ our hands to the music. (clap)|clapping|clapped|claps
Last summer I ___ to swim. (try)|tried|trying|tries
Every day the sun ___ the wet towels. (dry)|dries|drying|dried
The boy is ___ goodbye. (wave)|waving|waved|waves
Yesterday Lily ___ the paint. (mix)|mixed|mixing|mixes
Every Sunday Tom ___ his dad. (help)|helps|helping|helped
They are ___ a game. (play)|playing|played|plays
`;

/** clue says what a sentence's time clue asks for. */
const clue = (right: string): Pair =>
  right.endsWith("ing")
    ? [
        "*is*, *am* or *are* says it is happening now, so the word takes **-ing**",
        "*is*、*am*、*are* 说明事情正在发生，所以词要加 **-ing**",
      ]
    : right.endsWith("ed")
      ? [
          "*yesterday* or *last* says it is already done, so the word takes **-ed**",
          "*yesterday* 或 *last* 说明事情已经做完了，所以词要加 **-ed**",
        ]
      : [
          "*every* says it happens again and again, and one person or thing does it, so the word takes **-s** or **-es**",
          "*every* 说明事情一次又一次地发生，而且是一个人或一样东西在做，所以词要加 **-s** 或 **-es**",
        ];

const readingEndings = topic("reading", {
  id: "reading-words-with-endings",
  title: ["Reading Words with Endings", "读带词尾的词"],
  summary: [
    "Find the base word in *hopping*, *baked* or *cried*, and choose *-s*, *-ed* or *-ing* to fit what a sentence says.",
    "找出 *hopping*、*baked*、*cried* 里的基础词，并按句子的意思选 *-s*、*-ed* 或 *-ing*。",
  ],
  intro: [
    "*Jump*, *jumps*, *jumped*, *jumping*: one word, four endings. The ending tells **when**: *-ed* for done, *-ing* for happening now. Sometimes the base word changes a little when the ending goes on: *hop* becomes *hopping*, *bake* becomes *baking*, *cry* becomes *cried*. Learn the changes and you can read the base word back.",
    "*jump*、*jumps*、*jumped*、*jumping*：一个词，四种词尾。词尾告诉你**什么时候**：*-ed* 表示做完了，*-ing* 表示正在做。加词尾时基础词有时会变一点：*hop* 变成 *hopping*，*bake* 变成 *baking*，*cry* 变成 *cried*。记住这些变化，你就能读出原来的基础词。",
  ],
  after: ["reading-words-with-silent-e"],
  xp: 10,
  points: [
    choose(
      "find-the-base-word",
      ["Find the Base Word", "找出基础词"],
      [
        "Cover the ending and look at what is left. In *hopping*, cover *-ing*: *hopp*. Two *p*s stand before the ending, and that doubled letter was added, so the base word is **hop**.\n\n> **Watch out.** A doubled letter means the base word had a short vowel: *hopping* comes from *hop*. One letter where an *e* was means a long vowel: *hoping* comes from *hope*. An *i* before *-ed* or *-es* may have been a *y*: *cried* comes from *cry*.",
        "盖住词尾，看看剩下什么。在 *hopping* 里盖住 *-ing*：剩下 *hopp*。词尾前有两个 *p*，多出来的那个是加词尾时双写的，所以基础词是 **hop**。\n\n> **注意。** 双写的字母说明基础词是短元音：*hopping* 来自 *hop*。原来有 *e* 的地方只剩一个字母，说明是长元音：*hoping* 来自 *hope*。*-ed*、*-es* 前面的 *i* 可能原来是 *y*：*cried* 来自 *cry*。",
      ],
      ["Which is the base word?", "哪个是基础词？"],
      BASES,
      (right, shown) => {
        const [en, zh] = change(right, shown);
        return [
          `**${shown}** is **${right}** with *-${ending(shown)}*: ${en}.\n\n**Check.** Add *-${ending(shown)}* to *${right}* by the rule and you get *${shown}* again.`,
          `**${shown}** 是 **${right}** 加 *-${ending(shown)}*：${zh}。\n\n**检验。** 按规则给 *${right}* 加上 *-${ending(shown)}*，又得到 *${shown}*。`,
        ];
      },
      [
        [
          "*{wrong}* is only *{shown}* with its ending cut off. Adding the ending changed the spelling, so change it back: **{right}**.",
          "*{wrong}* 只是把 *{shown}* 的词尾切掉了。加词尾时拼写变了，要把它变回来：**{right}**。",
        ],
        [
          "*{shown}* does not come from *{wrong}*. Look just before the ending: a doubled letter means a short vowel, a lost *e* a long one, and an *i* may have been a *y*. It comes from **{right}**.",
          "*{shown}* 不是来自 *{wrong}*。看看词尾前面：字母双写说明是短元音，去掉了 *e* 说明是长元音，*i* 可能原来是 *y*。它来自 **{right}**。",
        ],
      ],
    ),
    choose(
      "the-ending-that-fits",
      ["The Ending That Fits", "选对词尾"],
      [
        "Find the word that tells **when**. In *Yesterday Sam ___ the dog.*, *yesterday* says it is done, so **walked**. *Is*, *am* or *are* before the gap means it is happening now: *-ing*. *Every day* with one person means *-s*.\n\n> **Watch out.** *-ing* never stands alone: it needs *is*, *am* or *are* before it. *Yesterday Sam walking the dog.* is not right.",
        "找出说明**什么时候**的词。在 *Yesterday Sam ___ the dog.* 里，*yesterday* 说明事情做完了，所以填 **walked**。空格前有 *is*、*am* 或 *are*，说明正在发生：加 *-ing*。*every day* 加上一个人，说明要加 *-s*。\n\n> **注意。** *-ing* 不能单独用，前面要有 *is*、*am* 或 *are*。*Yesterday Sam walking the dog.* 是错的。",
      ],
      ["Which word fits the sentence?", "哪个词适合这个句子？"],
      SENTENCES,
      (right, shown) => {
        const [en, zh] = clue(right);
        const sentence = shown.replace(/ \(.*\)$/u, "").replace("___", `**${right}**`);
        return [
          `${en}: ${sentence}\n\n**Check.** Read the whole sentence aloud with *${right}*: it says the same time as its clue word.`,
          `${zh}：${sentence}\n\n**检验。** 把 *${right}* 放进去，整句大声读一遍：它说的时间和句子里的时间词一致。`,
        ];
      },
      [
        [
          "*{wrong}* does not fit the time of this sentence. Find the clue word: *yesterday* or *last* takes *-ed*, *is*, *am* or *are* takes *-ing*, and *every* takes *-s*. Here it is **{right}**.",
          "*{wrong}* 和这个句子的时间不符。找出时间词：*yesterday* 或 *last* 加 *-ed*，*is*、*am*、*are* 加 *-ing*，*every* 加 *-s*。这里是 **{right}**。",
        ],
        [
          "*{wrong}* does not fit the time of this sentence. Find the clue word: *yesterday* or *last* takes *-ed*, *is*, *am* or *are* takes *-ing*, and *every* takes *-s*. Here it is **{right}**.",
          "*{wrong}* 和这个句子的时间不符。找出时间词：*yesterday* 或 *last* 加 *-ed*，*is*、*am*、*are* 加 *-ing*，*every* 加 *-s*。这里是 **{right}**。",
        ],
      ],
    ),
  ],
});

// Spelling words with endings.

/** spellItem builds an item that adds an ending to a base word, with the misspellings a child is likely to make. */
const spellItem = (base: string, end: string, right: string, ...wrong: readonly string[]): TypedItem => ({
  shown: `${base} + ${end}`,
  accepted: [right],
  wrong,
});

const doubling: readonly TypedItem[] = [
  spellItem("hop", "ing", "hopping", "hoping"),
  spellItem("sit", "ing", "sitting", "siting"),
  spellItem("run", "ing", "running", "runing"),
  spellItem("stop", "ed", "stopped", "stoped"),
  spellItem("clap", "ed", "clapped", "claped"),
  spellItem("skip", "ing", "skipping", "skiping"),
  spellItem("hug", "ed", "hugged", "huged"),
  spellItem("plan", "ed", "planned", "planed"),
  spellItem("swim", "ing", "swimming", "swiming"),
  spellItem("dig", "ing", "digging", "diging"),
  spellItem("jump", "ed", "jumped", "jumpped"),
  spellItem("help", "ing", "helping", "helpping"),
  spellItem("kick", "ed", "kicked", "kickked"),
  spellItem("rest", "ing", "resting", "restting"),
  spellItem("fish", "ing", "fishing", "fishhing"),
  spellItem("melt", "ed", "melted", "meltted"),
  spellItem("sleep", "ing", "sleeping", "sleepping"),
  spellItem("rain", "ed", "rained", "rainned"),
  spellItem("cook", "ing", "cooking", "cookking"),
  spellItem("look", "ed", "looked", "lookked"),
];

const changing: readonly TypedItem[] = [
  spellItem("bake", "ing", "baking", "bakeing"),
  spellItem("smile", "ed", "smiled", "smileed"),
  spellItem("ride", "ing", "riding", "rideing"),
  spellItem("hope", "ed", "hoped", "hopeed"),
  spellItem("wave", "ing", "waving", "waveing"),
  spellItem("make", "ing", "making", "makeing"),
  spellItem("like", "ed", "liked", "likeed"),
  spellItem("skate", "ing", "skating", "skateing"),
  spellItem("cry", "ed", "cried", "cryed"),
  spellItem("try", "ed", "tried", "tryed"),
  spellItem("dry", "ed", "dried", "dryed"),
  spellItem("carry", "ed", "carried", "carryed"),
  spellItem("fly", "s", "flies", "flys"),
  spellItem("cry", "s", "cries", "crys"),
  spellItem("cry", "ing", "crying", "criing"),
  spellItem("play", "ed", "played", "plaied"),
  spellItem("fish", "s", "fishes", "fishs"),
  spellItem("box", "s", "boxes", "boxs"),
  spellItem("wish", "s", "wishes", "wishs"),
  spellItem("dress", "s", "dresses", "dresss"),
];

/** rule says why a base word and an ending are spelled as they are together. */
const rule = (shown: string, right: string): Pair => {
  const [base = "", end = ""] = shown.split(" + ");
  if (right === `${base}${base.at(-1)}${end}`)
    return [
      `*${base}* ends in one short vowel and one consonant, so the consonant doubles before *-${end}*`,
      `*${base}* 以一个短元音加一个辅音结尾，所以在 *-${end}* 前要双写这个辅音`,
    ];
  if (base.endsWith("e") && right === `${base.slice(0, -1)}${end}`)
    return [
      `*${base}* ends in a silent *e*, and the ending starts with a vowel, so the *e* is dropped`,
      `*${base}* 以不发音的 *e* 结尾，而词尾以元音开头，所以去掉 *e*`,
    ];
  if (base.endsWith("y") && right !== `${base}${end}`)
    return [
      `*${base}* ends in a consonant and *y*, so the *y* changes to *i* before *-${end === "s" ? "es" : end}*`,
      `*${base}* 以辅音加 *y* 结尾，所以在 *-${end === "s" ? "es" : end}* 前 *y* 变成 *i*`,
    ];
  if (right.endsWith("es"))
    return [
      `*${base}* ends in *${hiss(base)}*, so it takes *-es*, which adds a sound`,
      `*${base}* 以 *${hiss(base)}* 结尾，所以加 *-es*，多出一个音`,
    ];
  if (base.endsWith("y"))
    return end === "ing"
      ? [`*-ing* already starts with *i*, so the *y* of *${base}* stays`, `*-ing* 本身以 *i* 开头，所以 *${base}* 的 *y* 保留`]
      : [`*${base}* has a vowel before its *y*, so the *y* stays`, `*${base}* 的 *y* 前面是元音，所以 *y* 保留`];
  return [
    `*${base}* does not end in one short vowel and one consonant, so nothing doubles: just add *-${end}*`,
    `*${base}* 不是以一个短元音加一个辅音结尾，所以不用双写：直接加 *-${end}*`,
  ];
};

/** spelled is the teaching solution of a base word and an ending spelled together. */
const spelled = (right: string, shown: string): Pair => {
  const [en, zh] = rule(shown, right);
  return [
    `${en}: **${right}**.\n\n**Check.** Cover the ending of *${right}* and undo the change: you are back at *${shown.split(" + ")[0]}*.`,
    `${zh}：**${right}**。\n\n**检验。** 盖住 *${right}* 的词尾，再把变化还原：又回到了 *${shown.split(" + ")[0]}*。`,
  ];
};

const spellingEndings = topic("writing", {
  id: "spelling-words-with-endings",
  title: ["Spelling Words with Endings", "拼写带词尾的词"],
  summary: [
    "Add *-s*, *-es*, *-ed* and *-ing* to a word: double a last letter, drop a silent e, or change y to i where English does.",
    "给词加 *-s*、*-es*、*-ed*、*-ing*：按英语的规则双写最后一个字母、去掉不发音的 e，或把 y 变成 i。",
  ],
  intro: [
    "*Hop* and *hope* differ by one letter. Add *-ing* and keep them apart: *hopping* doubles the *p* to keep the short *o*; *hoping* drops the *e* and keeps the long *o*. Three small rules spell almost every word with an ending.",
    "*hop* 和 *hope* 只差一个字母。加上 *-ing* 后也要分清：*hopping* 双写 *p*，保持短 *o*；*hoping* 去掉 *e*，保持长 *o*。三条小规则就能拼出几乎所有带词尾的词。",
  ],
  after: ["reading-words-with-endings", "spelling-words-with-silent-e"],
  xp: 10,
  points: [
    type(
      "double-the-last-letter",
      ["Double the Last Letter", "双写最后一个字母"],
      [
        "Look at the end of the base word. *Hop* ends in **one short vowel and one consonant**, *o* then *p*, so double the *p* before *-ing* or *-ed*: **hopping**. *Jump* ends in two consonants, so just add: *jumped*.\n\n> **Watch out.** Do not double after two consonants or a vowel team: *helping*, *sleeping*, not *helpping*, *sleepping*. Without the double, *hopping* would read *hoping*.",
        "看基础词的结尾。*hop* 以**一个短元音加一个辅音**结尾，先 *o* 后 *p*，所以在 *-ing*、*-ed* 前双写 *p*：**hopping**。*jump* 以两个辅音结尾，直接加：*jumped*。\n\n> **注意。** 两个辅音或元音组合后面不双写：是 *helping*、*sleeping*，不是 *helpping*、*sleepping*。不双写的话，*hopping* 就成了 *hoping*。",
      ],
      ["Add the ending. Type the word.", "加上词尾，写出这个词。"],
      doubling,
      spelled,
      (wrong, right, shown) => {
        const [en, zh] = rule(shown, right);
        return t(`*${wrong}* is not how it is spelled: ${en}. Write **${right}**.`, `*${wrong}* 拼错了：${zh}。应该写 **${right}**。`);
      },
    ),
    type(
      "drop-e-and-change-y",
      ["Drop the E, Change the Y", "去掉 e，把 y 变成 i"],
      [
        "If the base word ends in a **silent e**, drop it before *-ing* or *-ed*: *bake* + *ing* = **baking**. If it ends in a consonant and **y**, change the *y* to *i* before *-ed* or *-es*: *cry* + *ed* = **cried**. After *s*, *x*, *sh* or *ch*, add *-es*: *boxes*.\n\n> **Watch out.** Keep the *y* before *-ing*, *crying*, and after a vowel, *played*. Two *i*s together or *aied* is never right.",
        "如果基础词以**不发音的 e** 结尾，在 *-ing*、*-ed* 前去掉它：*bake* + *ing* = **baking**。如果以辅音加 **y** 结尾，在 *-ed*、*-es* 前把 *y* 变成 *i*：*cry* + *ed* = **cried**。在 *s*、*x*、*sh*、*ch* 后面加 *-es*：*boxes*。\n\n> **注意。** *-ing* 前的 *y* 要保留，比如 *crying*；元音后的 *y* 也保留，比如 *played*。两个 *i* 连在一起或 *aied* 都不对。",
      ],
      ["Add the ending. Type the word.", "加上词尾，写出这个词。"],
      changing,
      spelled,
      (wrong, right, shown) => {
        const [en, zh] = rule(shown, right);
        return t(`*${wrong}* is not how it is spelled: ${en}. Write **${right}**.`, `*${wrong}* 拼错了：${zh}。应该写 **${right}**。`);
      },
    ),
  ],
});

// Soft c and g.

const softC: readonly ChoiceItem[] = [
  ["city", "cat", "cup"],
  ["cent", "cap", "cot"],
  ["cell", "can", "cub"],
  ["face", "cake", "coat"],
  ["ice", "cave", "cold"],
  ["rice", "came", "cut"],
  ["mice", "cape", "cone"],
  ["nice", "cab", "cop"],
  ["race", "cast", "cod"],
  ["dance", "candy", "cone"],
  ["fence", "camp", "cub"],
  ["place", "cat", "cup"],
  ["space", "cap", "cold"],
  ["pencil", "candy", "cot"],
  ["circle", "corn", "cut"],
  ["cycle", "coat", "cap"],
  ["juice", "cart", "cub"],
  ["price", "cave", "cot"],
  ["slice", "cold", "cup"],
  ["center", "cast", "cub"],
  ["voice", "camp", "cone"],
].map(([right = "", a = "", b = ""]) => ["", right, [a, b]] as const);

const softG: readonly ChoiceItem[] = [
  ["gem", "game", "gum"],
  ["giant", "gate", "goat"],
  ["page", "gap", "go"],
  ["cage", "gas", "got"],
  ["huge", "game", "gull"],
  ["age", "gap", "gold"],
  ["gym", "gas", "gum"],
  ["germ", "gate", "got"],
  ["gentle", "gave", "gust"],
  ["large", "gap", "goat"],
  ["magic", "gas", "gold"],
  ["giraffe", "game", "gum"],
  ["orange", "gate", "gull"],
  ["stage", "gas", "got"],
  ["engine", "gate", "gum"],
  ["bridge", "gap", "goat"],
  ["badge", "gold", "gust"],
  ["ginger", "game", "got"],
  ["hedge", "gas", "gull"],
  ["fudge", "gave", "good"],
  ["change", "gap", "gum"],
].map(([right = "", a = "", b = ""]) => ["", right, [a, b]] as const);

/** after says which letter follows the c or g of a word that has a soft one. */
const softAfter = (word: string, letter: string) => new RegExp(`${letter}([eiy])`, "u").exec(word)?.[1] ?? "e";

const softCAndG = topic("reading", {
  id: "soft-c-and-g",
  title: ["Soft C and Soft G", "软音 c 和软音 g"],
  summary: [
    "Read *c* as /s/ in *city* and *face*, and *g* as /j/ in *gem* and *page*, when *e*, *i* or *y* comes next.",
    "当后面是 *e*、*i* 或 *y* 时，把 *city*、*face* 里的 *c* 读作 /s/，把 *gem*、*page* 里的 *g* 读作 /j/。",
  ],
  intro: [
    "*Cat* and *city* both start with *c*, but they do not start with the same sound. The letter after the *c* decides: before *a*, *o* or *u* it is hard, /k/, as in *cat*; before *e*, *i* or *y* it is soft, /s/, as in *city*. The letter *g* does the same: *game*, but *gem*.",
    "*cat* 和 *city* 都以 *c* 开头，但开头的音不一样。决定它的是 *c* 后面的字母：在 *a*、*o*、*u* 前是硬音 /k/，比如 *cat*；在 *e*、*i*、*y* 前是软音 /s/，比如 *city*。字母 *g* 也一样：*game*，但 *gem*。",
  ],
  after: ["reading-words-with-silent-e"],
  xp: 10,
  points: [
    choose(
      "soft-c",
      ["Soft C", "软音 c"],
      [
        "Look at the letter **after** the *c*. In *face*, an *e* comes next, so the *c* is soft and says /s/: *face* rhymes with *race*. In *cake*, an *a* comes next, so it says /k/.\n\n> **Watch out.** Do not look at the letter before the *c*. Only the next letter decides: *ice*, *pencil* and *city* all have *c* before *e* or *i*.",
        "看 *c* **后面**的字母。在 *face* 里，后面是 *e*，所以 *c* 是软音，读 /s/：*face* 和 *race* 押韵。在 *cake* 里，后面是 *a*，所以读 /k/。\n\n> **注意。** 不要看 *c* 前面的字母，只有后面的字母说了算：*ice*、*pencil*、*city* 里的 *c* 都在 *e* 或 *i* 前面。",
      ],
      ["In which word does c say /s/, as in city?", "哪个词里的 c 读 /s/，像 city 一样？"],
      softC,
      (right) => [
        `In **${right}**, *c* comes before *${softAfter(right, "c")}*, so it is soft and says /s/.\n\n**Check.** Say *${right}* aloud: its *c* sounds like the *s* of *sun*, not the *c* of *cat*.`,
        `在 **${right}** 里，*c* 在 *${softAfter(right, "c")}* 前面，所以是软音，读 /s/。\n\n**检验。** 大声读 *${right}*：它的 *c* 听起来像 *sun* 里的 *s*，而不像 *cat* 里的 *c*。`,
      ],
      [
        [
          "In *{wrong}*, *c* comes before *a*, so it is hard and says /k/, as in *cat*. **{right}** has *c* before *e*, *i* or *y*.",
          "在 *{wrong}* 里，*c* 在 *a* 前面，所以是硬音，读 /k/，像 *cat*。**{right}** 的 *c* 在 *e*、*i* 或 *y* 前面。",
        ],
        [
          "In *{wrong}*, *c* comes before *o* or *u*, so it is hard and says /k/, as in *cup*. **{right}** has *c* before *e*, *i* or *y*.",
          "在 *{wrong}* 里，*c* 在 *o* 或 *u* 前面，所以是硬音，读 /k/，像 *cup*。**{right}** 的 *c* 在 *e*、*i* 或 *y* 前面。",
        ],
      ],
    ),
    choose(
      "soft-g",
      ["Soft G", "软音 g"],
      [
        "The letter **after** the *g* decides here too. In *page*, an *e* comes next, so the *g* is soft and says /j/, as at the start of *jam*. In *gate*, an *a* comes next, so it is hard, as in *go*.\n\n> **Watch out.** *g* before *e* or *i* is usually soft, but not always: *get*, *give* and *girl* keep the hard sound. Before *a*, *o* or *u*, *g* is always hard.",
        "这里也由 *g* **后面**的字母决定。在 *page* 里，后面是 *e*，所以 *g* 是软音，读 /j/，就像 *jam* 开头的音。在 *gate* 里，后面是 *a*，所以是硬音，像 *go*。\n\n> **注意。** *g* 在 *e*、*i* 前通常是软音，但不总是：*get*、*give*、*girl* 还是硬音。在 *a*、*o*、*u* 前，*g* 一定是硬音。",
      ],
      ["In which word does g say /j/, as in gem?", "哪个词里的 g 读 /j/，像 gem 一样？"],
      softG,
      (right) => [
        `In **${right}**, *g* comes before *${softAfter(right, "g")}*, so it is soft and says /j/.\n\n**Check.** Say *${right}* aloud: its *g* sounds like the *j* of *jam*, not the *g* of *go*.`,
        `在 **${right}** 里，*g* 在 *${softAfter(right, "g")}* 前面，所以是软音，读 /j/。\n\n**检验。** 大声读 *${right}*：它的 *g* 听起来像 *jam* 里的 *j*，而不像 *go* 里的 *g*。`,
      ],
      [
        [
          "In *{wrong}*, *g* comes before *a*, so it is hard, as in *go*. **{right}** has *g* before *e*, *i* or *y*.",
          "在 *{wrong}* 里，*g* 在 *a* 前面，所以是硬音，像 *go*。**{right}** 的 *g* 在 *e*、*i* 或 *y* 前面。",
        ],
        [
          "In *{wrong}*, *g* comes before *o* or *u*, so it is hard, as in *go*. **{right}** has *g* before *e*, *i* or *y*.",
          "在 *{wrong}* 里，*g* 在 *o* 或 *u* 前面，所以是硬音，像 *go*。**{right}** 的 *g* 在 *e*、*i* 或 *y* 前面。",
        ],
      ],
    ),
  ],
});

/** endingTopics are the phonics topics of reading and spelling words with endings and of soft c and g. */
export const endingTopics: readonly TopicDef[] = [readingEndings, spellingEndings, softCAndG];
