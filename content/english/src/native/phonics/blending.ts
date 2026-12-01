// Phonics: hearing the sounds of a word one by one (CCSS RF.1.2a, b and d). Blending the separate sounds of a word with a
// consonant blend or a digraph into the word, and segmenting a word into all its sounds; and telling a long vowel from a
// short one. The child hears recordings and answers with a picture, a word, a number, or *long* or *short*.

import { type Text, type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { heard, heardParts } from "../../audio.ts";
import { atLeast, cycle, type PictureItem, pick, pictureChoice, type Split, type TypedItem, typed, words } from "../kindergarten/sounds.ts";
import { picture } from "./pictures.ts";

const NUMBER = ["", "one", "two", "three", "four", "five", "six"] as const;
const NUMBER_ZH = ["", "一", "两", "三", "四", "五", "六"] as const;

/** spelled tells whether a word is written with a letter or a pair of letters for each of its sounds, as *frog* and *ship* are. */
const spelled = (s: Split) => s.sounds.map((p) => p.letters).join("") === s.word;

/** countable are the words whose sounds a child can count from what they hear: no *x*, which says two, and no *qu*. */
const countable = words.filter((s) => spelled(s) && !/[xq]/u.test(s.word));

/** longer are the words of four or more sounds, with a blend: the words whose sounds are blended. */
const longer = countable.filter((s) => s.sounds.length >= 4);

const dashed = (s: Split) => s.sounds.map((p) => p.letters).join("-");

/** without spells a word with one of its sounds left out. */
const without = (s: Split, drop: number) =>
  s.sounds
    .filter((_, i) => i !== drop)
    .map((p) => p.letters)
    .join("");

/** UNFIT are spellings never offered to a child as a mistake, since they are rude. */
const UNFIT: ReadonlySet<string> = new Set(["fag", "fags", "cock", "slut", "crap", "tit", "tits", "dick", "pis", "piss", "nob"]);

// Blending.

const blendItems: readonly PictureItem[] = atLeast(
  longer.flatMap((w) => {
    const start = pick(words, [w.word], (s) => s.sounds[0]?.ipa === w.sounds[0]?.ipa && s.rime.ipa !== w.rime.ipa);
    const end = pick(words, [w.word, start?.word ?? ""], (s) => s.rime.ipa === w.rime.ipa || s.sounds.at(-1)?.ipa === w.sounds.at(-1)?.ipa);
    if (!start || !end) return [];
    const item: PictureItem = {
      listen: [heardParts(w.sounds)],
      right: w.word,
      wrong: [
        [
          start.word,
          t(
            `*${start.word}* starts with the same sound, but its other sounds are not the ones you heard. Keep every sound, in order.`,
            `*${start.word}* 的第一个音一样，但其余的音和你听到的不同。每个音都要留着，按顺序合起来。`,
          ),
        ],
        [
          end.word,
          t(
            `*${end.word}* ends like the word, but it starts with *${end.sounds[0]?.letters}*. Listen again to the first sounds.`,
            `*${end.word}* 的结尾像这个词，但它的开头是 *${end.sounds[0]?.letters}*。再听听开头的音。`,
          ),
        ],
      ],
      solution: t(
        `You heard ${w.sounds.length} sounds: *${dashed(w)}*. Say them faster and faster and they make **${w.word}**.\n\n**Check.** Say **${w.word}** slowly and count: ${w.sounds.length} sounds, *${dashed(w)}*, the ones you heard.`,
        `你听到了 ${w.sounds.length} 个音：*${dashed(w)}*。越说越快，就合成了 **${w.word}**。\n\n**检验。** 慢慢说 **${w.word}** 并数一数：${w.sounds.length} 个音，*${dashed(w)}*，正是你听到的。`,
      ),
    };
    return [item];
  }),
  12,
  "blends to hear",
);

/** blendTyped are the words to blend and write, with a word that drops one of their sounds. */
const blendTyped: readonly TypedItem[] = atLeast(
  longer.map((w) => {
    const consonant = (i: number) => /^[^aeiou]+$/u.test(w.sounds[i]?.letters ?? "a");
    const inBlend = w.sounds.flatMap((_, i) => (i > 0 && consonant(i) && consonant(i - 1) ? [i, i - 1] : []));
    const drop = inBlend.find((i) => !UNFIT.has(without(w, i))) ?? w.sounds.length - 1;
    const dropped = without(w, drop);
    const lost = w.sounds[drop]?.letters;
    return {
      listen: [heardParts(w.sounds)],
      accepted: [w.word],
      wrong: [
        [
          dropped,
          t(
            `*${dropped}* leaves out the sound *${lost}*. You heard ${w.sounds.length} sounds; write a letter for each one.`,
            `*${dropped}* 漏掉了 *${lost}* 这个音。你听到了 ${w.sounds.length} 个音，每个音都要写出来。`,
          ),
        ],
      ],
      solution: t(
        `*${dashed(w)}* together is **${w.word}**.\n\n**Check.** Point to the letters you typed and say a sound for each: *${dashed(w)}*, ${w.sounds.length} sounds, as you heard.`,
        `*${dashed(w)}* 合起来是 **${w.word}**。\n\n**检验。** 指着你写的字母，每处说一个音：*${dashed(w)}*，${w.sounds.length} 个音，和你听到的一样。`,
      ),
      sounds: [w.word],
    };
  }),
  12,
  "blends to write",
);

/** countItems are the words whose sounds are counted, with how many letters they have when that is a likely wrong count. */
const countItems: readonly TypedItem[] = atLeast(
  countable.map((w) => {
    const n = w.sounds.length;
    const byLetters = w.word.length;
    const pair = w.sounds.find((p) => p.letters.length === 2);
    const off = byLetters !== n ? byLetters : n + 1;
    return {
      listen: [heard(w.word)],
      figure: picture(w.word),
      accepted: [String(n), NUMBER[n] ?? ""],
      wrong: [
        [
          String(off),
          byLetters !== n
            ? t(
                `${byLetters} is how many **letters** *${w.word}* has. Two letters, *${pair?.letters}*, make only one sound. Count what you hear.`,
                `${byLetters} 是 *${w.word}* 的**字母**数。*${pair?.letters}* 两个字母只发一个音。要数你听到的音。`,
              )
            : t(
                `Too many: say *${w.word}* slowly and count again, one sound at a time.`,
                `多了：慢慢说 *${w.word}*，一个音一个音地再数一遍。`,
              ),
        ],
        [
          String(n - 1),
          t(
            `Too few: a sound of *${w.word}* was missed. Stretch the word out and count again.`,
            `少了：*${w.word}* 漏掉了一个音。把词拉长说，再数一遍。`,
          ),
        ],
      ],
      solution: t(
        `**${w.word}** has **${n}** sounds: *${dashed(w)}*.${pair ? ` The two letters *${pair.letters}* make one sound.` : ""}\n\n**Check.** Hold up a finger for each sound as you say *${w.word}* slowly: ${NUMBER[n]} fingers.`,
        `**${w.word}** 有 **${n}** 个音：*${dashed(w)}*。${pair ? `*${pair.letters}* 两个字母发一个音。` : ""}\n\n**检验。** 慢慢说 *${w.word}*，每说一个音伸一根手指：${NUMBER_ZH[n]}根手指。`,
      ),
      sounds: [w.word],
    };
  }),
  20,
  "words to count the sounds of",
);

const blending: TopicDef = {
  id: "blending-and-segmenting-sounds",
  title: t("Blending and Counting Sounds", "合成和数出音"),
  summary: t(
    "Put the separate sounds of a word together, as in *f-r-o-g*, and count every sound in a word.",
    "把一个词分开的音合起来，比如 *f-r-o-g*；再数出一个词里的每一个音。",
  ),
  intro: t(
    "Listen: *f… r… o… g*. Say the four sounds faster and faster: *frog*! Putting sounds together is **blending**. Going the other way, pulling a word apart into all its sounds, is **segmenting**: *ship* is *sh-i-p*, three sounds, though it has four letters.",
    "听：*f… r… o… g*。把这四个音越说越快：*frog*！把音合起来叫**合成**。反过来，把一个词拆成它所有的音，叫**切分**：*ship* 是 *sh-i-p*，三个音，虽然它有四个字母。",
  ),
  prerequisites: ["reading-words-with-blends"],
  encompasses: [],
  xp: 10,
  strand: "listening",
  knowledgePoints: [
    point(
      "blend-the-sounds",
      t("Blend the Sounds", "把音合起来"),
      t(
        "You hear every sound of a word, one at a time. Say them again, closer and closer: *c-r-a-b*, *cr-ab*, **crab**.\n\n> **Watch out.** Keep **every** sound. A picture that starts the same but loses a sound, or swaps one, is not the word.",
        "你会一个一个地听到一个词的每个音。再说一遍，越连越紧：*c-r-a-b*、*cr-ab*、**crab**。\n\n> **注意。** **每个**音都要留着。开头一样但少了一个音或换了一个音的图片，不是这个词。",
      ),
      cycle(blendItems, (rng, item) =>
        pictureChoice(
          rng,
          t("Listen to the sounds. Put them together. Which picture is it?", "听这些音，把它们合起来。是哪张图片？"),
          item,
        ),
      ),
    ),
    point(
      "blend-and-write",
      t("Blend and Write", "合起来再写出"),
      t(
        "Put the sounds together and say the word. Then write it, a letter for each sound you heard: *n-e-s-t* is **nest**.\n\n> **Watch out.** In a blend such as *st* or *fr*, both sounds are said. Do not drop one: *nest*, not *net*.",
        "把音合起来，说出这个词，再写出来，听到一个音写一个字母：*n-e-s-t* 是 **nest**。\n\n> **注意。** *st*、*fr* 这样的辅音连缀两个音都要读出来，不能丢掉一个：是 *nest*，不是 *net*。",
      ),
      cycle(blendTyped, (_rng, item) =>
        typed(t("Listen to the sounds. Put them together and type the word.", "听这些音，把它们合起来，写出这个词。"), item),
      ),
    ),
    point(
      "count-the-sounds",
      t("Count the Sounds", "数一数有几个音"),
      t(
        "Say the word slowly and hold up a finger for each sound: *d-u-ck* is three fingers, so **duck** has **3** sounds.\n\n> **Watch out.** Count sounds, not letters. *ck*, *sh*, *ch* and *th* are two letters that make **one** sound.",
        "慢慢说这个词，每说一个音伸一根手指：*d-u-ck* 是三根手指，所以 **duck** 有 **3** 个音。\n\n> **注意。** 数的是音，不是字母。*ck*、*sh*、*ch*、*th* 是两个字母发**一个**音。",
      ),
      cycle(countItems, (_rng, item) =>
        typed(t("Listen. How many sounds does the word have? Type the number.", "听录音。这个词有几个音？写出数字。"), item),
      ),
    ),
  ],
};

// Long and short vowels.

/** LONG are the long vowels, each with the letter whose name it says; SHORT the short vowels with their letter. */
const LONG: Readonly<Record<string, string>> = { eɪ: "a", i: "e", aɪ: "i", oʊ: "o", ju: "u", u: "u" };
const SHORT: Readonly<Record<string, string>> = { æ: "a", ɛ: "e", ɪ: "i", ɑ: "o", ʌ: "u" };

/** Vowel is the vowel of a word: its sound, its letter and whether it is long. */
interface Vowel {
  readonly word: string;
  readonly ipa: string;
  readonly letter: string;
  readonly long: boolean;
  readonly spelling: string;
}

const vowels: readonly Vowel[] = words.flatMap((s) => {
  const v = s.sounds.find((p) => LONG[p.ipa] !== undefined || SHORT[p.ipa] !== undefined);
  if (!v || s.sounds.filter((p) => /[aeiou]/u.test(p.letters)).length !== 1) return [];
  const long = LONG[v.ipa] !== undefined;
  return [{ word: s.word, ipa: v.ipa, letter: (long ? LONG[v.ipa] : SHORT[v.ipa]) ?? "", long, spelling: v.letters }];
});

/** sayVowel says a vowel as a child hears it: "a long *a*, which says its name". */
const sayVowel = (v: Vowel): Text =>
  v.long ? t(`a long *${v.letter}*, which says its name`, `长 *${v.letter}*，读字母名`) : t(`a short *${v.letter}*`, `短 *${v.letter}*`);

const sameVowelItems: readonly PictureItem[] = atLeast(
  vowels.flatMap((w, i) => {
    const rotated = [...vowels.slice(i + 1), ...vowels.slice(0, i)];
    const right = rotated.find((v) => v.ipa === w.ipa);
    const flipped = rotated.find((v) => v.letter === w.letter && v.long !== w.long);
    const other = rotated.find((v) => v.letter !== w.letter && v.long === w.long && v.word !== right?.word);
    if (!right || !flipped || !other) return [];
    const item: PictureItem = {
      listen: [heard(w.word)],
      right: right.word,
      wrong: [
        [
          flipped.word,
          t(
            `*${flipped.word}* has ${sayVowel(flipped).en}. You heard ${w.long ? "a long" : "a short"} *${w.letter}*: the same letter, but ${w.long ? "long" : "short"}.`,
            `*${flipped.word}* 里是${sayVowel(flipped)["zh-CN"]}。你听到的是${w.long ? "长" : "短"} *${w.letter}*：字母一样，但要${w.long ? "长" : "短"}音。`,
          ),
        ],
        [
          other.word,
          t(
            `*${other.word}* has ${sayVowel(other).en}, another vowel. Listen to the middle of the word again.`,
            `*${other.word}* 里是${sayVowel(other)["zh-CN"]}，是另一个元音。再听听词的中间。`,
          ),
        ],
      ],
      solution: t(
        `**${w.word}** has ${sayVowel(w).en}, and so does **${right.word}**.\n\n**Check.** Say *${w.word}* and *${right.word}* and stop on the vowel in the middle: the two sound the same.`,
        `**${w.word}** 里是${sayVowel(w)["zh-CN"]}，**${right.word}** 也是。\n\n**检验。** 说 *${w.word}* 和 *${right.word}*，停在中间的元音上：两个听起来一样。`,
      ),
    };
    return [item];
  }),
  20,
  "vowels to match",
);

const longOrShortItems: readonly TypedItem[] = atLeast(
  vowels.map((w) => {
    const right = w.long ? "long" : "short";
    const wrong = w.long ? "short" : "long";
    return {
      listen: [heard(w.word)],
      figure: picture(w.word),
      accepted: [right],
      wrong: [
        [
          wrong,
          w.long
            ? t(
                `Listen again: the vowel of *${w.word}* says the **name** of the letter *${w.letter}*, so it is long.`,
                `再听一遍：*${w.word}* 的元音读字母 *${w.letter}* 的**名字**，所以是长音。`,
              )
            : t(
                `Listen again: the vowel of *${w.word}* is the quick sound of *${w.letter}*, not its name, so it is short.`,
                `再听一遍：*${w.word}* 的元音是 *${w.letter}* 短促的音，不是它的名字，所以是短音。`,
              ),
        ],
      ],
      solution: t(
        `**${w.word}** has ${sayVowel(w).en}: the vowel is **${right}**.\n\n**Check.** Say the name of the letter, *${w.letter}*, then *${w.word}*: ${w.long ? "you hear the name in the word" : "the word has a different, shorter sound"}.`,
        `**${w.word}** 里是${sayVowel(w)["zh-CN"]}：这个元音是**${w.long ? "长音" : "短音"}**（${right}）。\n\n**检验。** 先说字母名 *${w.letter}*，再说 *${w.word}*：${w.long ? "词里能听到这个字母名" : "词里的音不一样，更短"}。`,
      ),
      sounds: [w.word],
    };
  }),
  20,
  "vowels to tell long or short",
);

const longOrShort: TopicDef = {
  id: "long-or-short-vowel",
  title: t("Long or Short Vowel", "长元音还是短元音"),
  summary: t(
    "Hear whether the vowel of a word is long, as in *cake*, or short, as in *cat*.",
    "听出一个词的元音是长音（如 *cake*）还是短音（如 *cat*）。",
  ),
  intro: t(
    "Say *cap*, then *cape*. In *cap*, the *a* is quick: a **short** vowel. In *cape*, the *a* says its own name, *ay*: a **long** vowel. One sound changes the whole word, so listen for it.",
    "先说 *cap*，再说 *cape*。*cap* 里的 *a* 很短促，是**短元音**。*cape* 里的 *a* 读它自己的名字 *ay*，是**长元音**。一个音就能把整个词变了，所以要仔细听。",
  ),
  prerequisites: ["hearing-words-with-silent-e"],
  encompasses: [],
  xp: 10,
  strand: "listening",
  knowledgePoints: [
    point(
      "the-same-vowel-sound",
      t("The Same Vowel Sound", "相同的元音"),
      t(
        "Listen to the vowel in the middle of the word, then find the picture whose vowel sounds the same. *Rain* and *cake* both have the long *a*, though they spell it differently.\n\n> **Watch out.** The same letter can be long or short: *cap* and *cape* both have an *a*, but only *cape* says its name.",
        "听词中间的元音，再找出元音听起来一样的图片。*rain* 和 *cake* 都是长 *a*，虽然拼法不同。\n\n> **注意。** 同一个字母可以是长音也可以是短音：*cap* 和 *cape* 都有 *a*，但只有 *cape* 读出字母名。",
      ),
      cycle(sameVowelItems, (rng, item) =>
        pictureChoice(rng, t("Listen. Which picture has the same vowel sound?", "听录音。哪张图片的元音和它一样？"), item),
      ),
    ),
    point(
      "long-or-short",
      t("Long or Short?", "是长音还是短音？"),
      t(
        "A **long** vowel says the name of its letter: *a* in *cake*, *e* in *bee*, *i* in *kite*, *o* in *rose*, *u* in *cube*. A **short** vowel is the quick sound: *cat*, *bed*, *pig*, *dog*, *bus*. Type **long** or **short**.\n\n> **Watch out.** Say the letter's name and listen for it in the word. If you do not hear the name, the vowel is short.",
        "**长元音**读它那个字母的名字：*cake* 里的 *a*、*bee* 里的 *e*、*kite* 里的 *i*、*rose* 里的 *o*、*cube* 里的 *u*。**短元音**是短促的音：*cat*、*bed*、*pig*、*dog*、*bus*。写 **long** 或 **short**。\n\n> **注意。** 先说出字母名，再在词里听它。听不到字母名，就是短元音。",
      ),
      cycle(longOrShortItems, (_rng, item) =>
        typed(t("Listen. Is the vowel long or short? Type long or short.", "听录音。元音是长音还是短音？写 long 或 short。"), item),
      ),
    ),
  ],
};

/** hearingSoundsTopics are the phonics topics of blending and counting sounds and of long and short vowels. */
export const hearingSoundsTopics: readonly TopicDef[] = [blending, longOrShort];
