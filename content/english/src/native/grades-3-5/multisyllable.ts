// Grades 3 to 5: decoding words of three and more syllables (CCSS RF.3.3c, RF.4.3a, RF.5.3a). A reader breaks a long
// word into syllables, each with one vowel sound; tries an open first syllable, whose vowel says its name, before a
// closed one, whose vowel is short; and reads a word with a prefix and a suffix by its parts.

import { type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { type Ask, askGenerator, rows, topic } from "../grade-3/kit.ts";

const VOWEL = /[aeiouy]/u;
const DOT = "·";

/** splitAt joins a word's parts with a raised dot: "fan·tas·tic". */
const joined = (parts: readonly string[]) => parts.join(DOT);

/** boundaries are the places, by letter, where a split word breaks. */
const boundaries = (parts: readonly string[]): number[] => {
  const out: number[] = [];
  let at = 0;
  for (const p of parts.slice(0, -1)) {
    at += p.length;
    out.push(at);
  }
  return out;
};

/** partsAt splits a word at the given places. */
const partsAt = (word: string, at: readonly number[]): string[] => [0, ...at].map((from, i) => word.slice(from, at[i] ?? word.length));

/** nearSplits moves one break of a split one letter left or right, keeping a vowel in every part. */
function nearSplits(word: string, parts: readonly string[]): string[][] {
  const at = boundaries(parts);
  const out: string[][] = [];
  const tries = at.flatMap((_, i) => [
    [i, +1],
    [i, -1],
  ]);
  if (at.length > 1) tries.unshift([at.length - 1, -1]);
  for (const [i = 0, step = 0] of tries) {
    const b = at[i] ?? 0;
    // A break beside a doubled letter sounds the same moved one letter, as *butt·er* and *but·ter*.
    if (word[b - 1] === word[b] || word[b + step - 1] === word[b + step]) continue;
    const moved = at.map((b, k) => (k === i ? b + step : b));
    const split = partsAt(word, moved);
    if (split.every((p) => VOWEL.test(p)) && joined(split) !== joined(parts) && !out.some((o) => joined(o) === joined(split)))
      out.push(split);
    if (out.length === 2) break;
  }
  if (out.length < 2) throw new Error(`no two near splits of ${word}`);
  return out;
}

/** breakRule says why a word breaks at a place, from the letters on each side. */
function breakRule(word: string, at: number): Text {
  const [before = "", after = ""] = [word[at - 1], word[at]];
  if (!VOWEL.test(before) && !VOWEL.test(after))
    return t(`between the two consonants *${before}* and *${after}*`, `在两个辅音 *${before}* 和 *${after}* 之间断开`);
  if (VOWEL.test(before))
    return t(`after the vowel *${before}*, which then says its name`, `在元音 *${before}* 后面断开，这个元音就读它的字母名`);
  return t(`after the consonant *${before}*, which keeps the vowel before it short`, `在辅音 *${before}* 后面断开，前面的元音就读短音`);
}

// Words of three or four syllables, split as a dictionary splits them for reading.
const syllableRows = rows(
  `
  fan-tas-tic
  im-por-tant
  re-mem-ber
  cu-cum-ber
  hos-pi-tal
  el-e-phant
  an-i-mal
  but-ter-fly
  ham-bur-ger
  dis-cov-er
  in-ven-tion
  com-put-er
  ex-pen-sive
  al-pha-bet
  mag-net-ic
  ad-ven-ture
  cel-e-brate
  in-ter-est-ing
  un-der-stand
  won-der-ful
  hol-i-day
  to-ma-to
  po-ta-to
  ba-nan-a
  vol-ca-no
  cat-er-pil-lar
  kan-ga-roo
  dan-ger-ous
  yes-ter-day
  hel-i-cop-ter
  in-for-ma-tion
  um-brel-la
`.replace(/-/gu, "|"),
);

const syllableBank: readonly Ask[] = syllableRows.map((parts) => {
  const word = parts.join("");
  const right = joined(parts);
  const [near1 = [], near2 = []] = nearSplits(word, parts);
  const first = boundaries(parts)[0] ?? 0;
  const rule = breakRule(word, first);
  const wrongWhy = (split: readonly string[]): Text => {
    const moved = boundaries(split).findIndex((b, i) => b !== boundaries(parts)[i]);
    const heard = parts[moved] ?? parts[0] ?? "";
    return t(
      `*${joined(split)}* puts a break in the wrong place. Say **${word}** slowly, one beat at a time: you hear *${heard}* as one beat, so the syllables are *${right}*.`,
      `*${joined(split)}* 断错了地方。慢慢地一拍一拍说 **${word}**：*${heard}* 是一拍，所以音节是 *${right}*。`,
    );
  };
  return {
    question: t("How does this word break into syllables?", "这个词怎样分成音节？"),
    shown: `**${word}**`,
    right,
    wrong: [joined(near1), joined(near2)],
    why: t(
      `Say **${word}** slowly and clap each beat: *${right}*, ${parts.length} beats, each with one vowel sound. The first break comes ${rule.en}.\n\n**Check.** Read the parts one after another—${parts.map((p) => `*${p}*`).join(" + ")}—and they make **${word}**, with no part left without a vowel.`,
      `慢慢说 **${word}**，每一拍拍一下手：*${right}*，共 ${parts.length} 拍，每拍一个元音。第一处${rule["zh-CN"]}。\n\n**检验。** 把各部分依次读出来——${parts.map((p) => `*${p}*`).join(" + ")}——合起来就是 **${word}**，而且每部分都有元音。`,
    ),
    whyNot: [wrongWhy(near1), wrongWhy(near2)],
  };
});

// Words of two syllables with one consonant between two vowels: open first syllables, then closed ones.
const openWords =
  "ti-ger ro-bot mu-sic pa-per ba-con pi-lot hu-man si-lent spi-der fro-zen stu-dent mo-ment fe-ver tu-lip ba-by ze-ro ho-tel";
const closedWords =
  "cab-in lem-on rob-in wag-on sev-en riv-er lim-it cam-el plan-et met-al liz-ard vis-it nev-er sal-ad trav-el fin-ish mod-el com-et hab-it rap-id";

const syllableTypeBank: readonly Ask[] = [
  ...openWords.split(" ").map((w) => [w, "open"] as const),
  ...closedWords.split(" ").map((w) => [w, "closed"] as const),
].map(([split, kind]) => {
  const [a = "", b = ""] = split.split("-");
  const word = a + b;
  const vowel = a.match(VOWEL)?.[0] ?? "";
  const right = `${a}${DOT}${b}`;
  const other = kind === "open" ? `${a}${b[0]}${DOT}${b.slice(1)}` : `${a.slice(0, -1)}${DOT}${a.at(-1)}${b}`;
  const broken = `${word[0]}${DOT}${word.slice(1)}`;
  const otherWhy =
    kind === "open"
      ? t(
          `*${other}* closes the first syllable with a consonant, so the *${vowel}* would be short, and that is not the word **${word}**.`,
          `*${other}* 让第一个音节以辅音结尾，*${vowel}* 就读短音，读出来不是 **${word}**。`,
        )
      : t(
          `*${other}* leaves the first syllable open, so the *${vowel}* would say its name, and that is not the word **${word}**.`,
          `*${other}* 让第一个音节以元音结尾，*${vowel}* 就读字母名，读出来不是 **${word}**。`,
        );
  return {
    question: t("Which break into syllables gives the word as it is said?", "哪种分音节的方法能读出这个词本来的读音？"),
    shown: `**${word}**`,
    right,
    wrong: [other, broken],
    why:
      kind === "open"
        ? t(
            `Try the break after the vowel first: *${right}*. The first syllable ends in its vowel, so the *${vowel}* says its name, and you read **${word}**.\n\n**Check.** Read *${other}* with a short *${vowel}*: it is not a word you know, so *${right}* is right.`,
            `先试着在元音后面断开：*${right}*。第一个音节以元音结尾，*${vowel}* 读字母名，读出来就是 **${word}**。\n\n**检验。** 把 *${other}* 里的 *${vowel}* 读成短音：读出来不是认识的词，所以 *${right}* 是对的。`,
          )
        : t(
            `Try the break after the vowel first: *${other}*, with the *${vowel}* saying its name, is not a word you know. Move the break after the consonant: *${right}*. The first syllable is closed, so the *${vowel}* is short, and you read **${word}**.\n\n**Check.** Read *${right}* aloud with a short *${vowel}*: it is the word **${word}**.`,
            `先试着在元音后面断开：*${other}*，*${vowel}* 读字母名，读出来不是认识的词。把断开处移到辅音后面：*${right}*。第一个音节以辅音结尾，*${vowel}* 读短音，读出来就是 **${word}**。\n\n**检验。** 把 *${right}* 里的 *${vowel}* 读成短音念出来：正是 **${word}**。`,
          ),
    whyNot: [
      otherWhy,
      t(
        `*${broken}* leaves *${word[0]}* alone, with no vowel, but every syllable has one vowel sound.`,
        `*${broken}* 让 *${word[0]}* 单独成一部分，没有元音，而每个音节都有一个元音。`,
      ),
    ],
  };
});

// Words with a prefix or a suffix or both: word|prefix|base|suffixes|meaning|two wrong meanings.
const affixes: Record<string, readonly [en: string, zh: string]> = {
  un: ["not", "不"],
  re: ["again", "再、重新"],
  dis: ["not, or the opposite of", "不、相反"],
  pre: ["before", "预先"],
  mis: ["wrongly", "错误地"],
  in: ["not", "不"],
  im: ["not", "不"],
  over: ["too much", "过度"],
  able: ["can be", "能被……的"],
  ible: ["can be", "能被……的"],
  ful: ["full of", "充满……的"],
  less: ["without", "没有……的"],
  ly: ["in a way", "……地"],
  ness: ["the state of being", "……的状态"],
  ment: ["the act or state of", "……的行为或状态"],
  ed: ["done in the past", "已经发生"],
  ing: ["happening now", "正在发生"],
};

const partRows = rows(`
  unbreakable|un|break|able|not able to be broken|able to be broken again|broken into many pieces
  unhelpful|un|help|ful|not giving any help|full of help|helping again
  disagreement|dis|agree|ment|the state of not agreeing|agreeing again|someone who agrees
  uncomfortable|un|comfort|able|not comfortable|very comfortable|comfortable again
  preheated|pre|heat|ed|heated before it is used|heated too much|not heated at all
  misunderstood|mis|understood||understood wrongly|understood again|understood before
  carelessly||care|less ly|in a way without care|in a way full of care|caring again
  hopelessness||hope|less ness|the state of being without hope|the state of being full of hope|hoping too much
  replaceable|re|place|able|able to be put back again|not able to be placed|placed wrongly
  unfriendly|un|friend|ly|not friendly|very friendly|friendly again
  disappearing|dis|appear|ing|going out of sight|appearing again|appearing too much
  overcooked|over|cook|ed|cooked too much|not cooked at all|cooked again
  rebuilding|re|build|ing|building again|not building|building wrongly
  unbelievable|un|believe|able|not able to be believed|easy to believe|believed again
  thankfulness||thank|ful ness|the state of being full of thanks|the state of being without thanks|thanking again
  impossible|im|possible||not possible|possible again|possible before
  unkindness|un|kind|ness|the state of being not kind|the state of being very kind|being kind again
  incorrectly|in|correct|ly|in a way that is not correct|in a correct way|correct again
  dishonest|dis|honest||not honest|honest again|too honest
  mistreated|mis|treat|ed|treated wrongly|treated again|treated before
  reusable|re|use|able|able to be used again|not able to be used|used wrongly
  precooked|pre|cook|ed|cooked before|cooked too much|cooked wrongly
  painless||pain|less|without pain|full of pain|in pain again
  wonderfully||wonder|ful ly|in a way full of wonder|in a way without wonder|wondering again
`);

const partBank: readonly Ask[] = partRows.map(([word = "", prefix = "", base = "", suffixes = "", right = "", w1 = "", w2 = ""]) => {
  const ends = suffixes.split(" ").filter(Boolean);
  const pieces = [...(prefix ? [`**${prefix}-**`] : []), `**${base}**`, ...ends.map((s) => `**-${s}**`)];
  const glossed = (zh: boolean) =>
    [
      ...(prefix ? [`**${prefix}-** (${affixes[prefix]?.[zh ? 1 : 0]})`] : []),
      `**${base}**`,
      ...ends.map((s) => `**-${s}** (${affixes[s]?.[zh ? 1 : 0]})`),
    ].join(" + ");
  const wrongWhy = (meaning: string): Text =>
    t(
      `*${meaning}* does not fit the parts. Read them one by one: ${glossed(false)}, so **${word}** means *${right}*.`,
      `*${meaning}* 与各部分的意思对不上。逐个读出各部分：${glossed(true)}，所以 **${word}** 的意思是 *${right}*。`,
    );
  return {
    question: t("Read the word by its parts. What does it mean?", "按各部分读这个词。它是什么意思？"),
    shown: `**${word}**`,
    right,
    wrong: [w1, w2],
    why: t(
      `Break **${word}** into its parts: ${pieces.join(" + ")}. Read each part and put their meanings together: ${glossed(false)} gives *${right}*.\n\n**Check.** Put the meaning back into a sentence of your own; the prefix and the suffix each still say what they mean.`,
      `把 **${word}** 拆成几部分：${pieces.join(" + ")}。逐个读出各部分，再把意思合起来：${glossed(true)}，得到 *${right}*。\n\n**检验。** 把这个意思放回你自己造的句子里；前缀和后缀的意思都还在。`,
    ),
    whyNot: [wrongWhy(w1), wrongWhy(w2)],
  };
});

/** multisyllableTopics are the topics of grades 3 to 5 on decoding long words. */
export const multisyllableTopics: readonly TopicDef[] = [
  {
    ...topic(
      "reading-multisyllable-words",
      t("Reading Words of Many Syllables", "读多音节词"),
      t(
        "Breaking a long word into syllables, trying an open first syllable before a closed one, and reading a word by its prefix, base and suffix.",
        "把长词分成音节，先试开音节再试闭音节，以及按前缀、词根和后缀读一个词。",
      ),
      ["reading-words-with-suffixes"],
      [
        point(
          "breaking-a-word-into-syllables",
          t("Breaking a Word into Syllables", "把词分成音节"),
          t(
            "A **syllable** is one beat of a word, and each beat has one vowel sound. Say **fantastic** slowly and clap: *fan·tas·tic*, three beats.\n\nWhere two consonants stand between vowels, as *n* and *t* in *fantastic*, the word usually breaks between them. Read the parts one at a time, then put them together.\n\n> **Watch out.** A part with no vowel, like *ntas* cut short, is never a syllable of its own; every part you make needs a vowel sound.",
            "**音节**是一个词的一拍，每一拍有一个元音。慢慢说 **fantastic** 并拍手：*fan·tas·tic*，三拍。\n\n两个元音之间有两个辅音时，比如 *fantastic* 里的 *n* 和 *t*，词通常在这两个辅音之间断开。一部分一部分地读，再合起来。\n\n> **注意。** 没有元音的部分不能自成一个音节；分出的每一部分都要有一个元音。",
          ),
          askGenerator(syllableBank),
        ),
        point(
          "open-and-closed-syllables",
          t("Open and Closed First Syllables", "第一个音节是开音节还是闭音节"),
          t(
            "When one consonant stands between two vowels, as in **tiger**, try breaking after the vowel first: *ti·ger*. A syllable that ends in its vowel is **open**, and its vowel says its name.\n\nIf that does not make a word you know, as with *ca·bin*, move the break after the consonant: *cab·in*. A syllable that ends in a consonant is **closed**, and its vowel is short.\n\n> **Watch out.** Do not stop at the first try: say the word both ways and keep the one you know.",
            "两个元音之间只有一个辅音时，比如 **tiger**，先试着在元音后面断开：*ti·ger*。以元音结尾的音节是**开音节**，其中的元音读字母名。\n\n如果这样读出来不是认识的词，比如 *ca·bin*，就把断开处移到辅音后面：*cab·in*。以辅音结尾的音节是**闭音节**，其中的元音读短音。\n\n> **注意。** 不要只试一次就停：两种读法都说一说，留下你认识的那个词。",
          ),
          askGenerator(syllableTypeBank),
        ),
        point(
          "reading-a-word-by-its-parts",
          t("Reading a Word by Its Parts", "按各部分读一个词"),
          t(
            "A long word is often a short word with a prefix in front and a suffix behind. **unbreakable** is **un-** (not) + **break** + **-able** (can be): *not able to be broken*.\n\nCover the prefix and the suffix, read the base word, then add each part's meaning back.\n\n> **Watch out.** Read every part: dropping **un-** or **dis-** turns the meaning around.",
            "长词常常是一个短词前面加前缀、后面加后缀。**unbreakable** 是 **un-**（不）+ **break** + **-able**（能被……的）：*不能被打破的*。\n\n先遮住前缀和后缀读出词根，再把每部分的意思加回去。\n\n> **注意。** 每一部分都要读：漏掉 **un-** 或 **dis-**，意思就反过来了。",
          ),
          askGenerator(partBank),
        ),
      ],
      14,
      t(
        "Leo meets **caterpillar** in a book about butterflies. It looks too long to read, but he claps it: *cat·er·pil·lar*, four short beats he can read one at a time.\n\nEvery syllable has one vowel sound. Breaking a long word into syllables, deciding whether a vowel is long or short from where the syllable ends, and spotting a prefix and a suffix turn a long word into short parts you already know how to read.",
        "利奥在一本讲蝴蝶的书里读到 **caterpillar**。它看起来太长，可是他拍着手念：*cat·er·pil·lar*，四个短短的拍子，可以一拍一拍地读。\n\n每个音节有一个元音。把长词分成音节，根据音节怎样结尾判断元音读长音还是短音，再找出前缀和后缀，长词就变成了你已经会读的短小部分。",
      ),
    ),
    strand: "reading",
  },
];
