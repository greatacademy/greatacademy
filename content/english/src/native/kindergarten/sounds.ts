// Kindergarten: hearing the sounds in words before reading them (CCSS RF.K.2). A child who cannot yet read hears a word
// or its parts from a recording and chooses a picture, or types the one letter or short word the sounds spell: rhymes,
// syllables, a first sound and the rest put together, the first and last sounds, and a new word made by changing the
// first sound. The pictures are those of the phonics course, which a child names as its pictures show them.

import {
  type Figure,
  type Generator,
  type Mistake,
  type Problem,
  type Rng,
  same as sameText,
  type Text,
  type TopicDef,
  t,
} from "@ga/content";
import { point } from "@ga/subject-english";
import { heard, heardParts, type Phoneme, spoken, withSounds } from "../../audio.ts";
import { allPictureWords, picture } from "../phonics/pictures.ts";
import { phonemesOf, pictureWordsWithSounds } from "../phonics/sounds.ts";

/** VOWEL tells the sound that begins the rest of a word after its first sounds: a vowel. */
export const VOWEL = /[æɛɪɑʌeaoiu]/u;

/** merged is several sounds said as one part, such as "at" for /æ/ and /t/. */
const merged = (sounds: readonly Phoneme[]): Phoneme => ({
  letters: sounds.map((p) => p.letters).join(""),
  ipa: sounds.map((p) => p.ipa).join(""),
});

/** Split is a word cut into its sounds before the vowel and the rest from the vowel on, its rime. */
export interface Split {
  readonly word: string;
  readonly sounds: readonly Phoneme[];
  readonly onset: Phoneme;
  readonly rime: Phoneme;
}

/** split cuts a picture word into its first sounds and its rime, leaving out a silent e. */
function split(word: string): Split {
  const sounds = phonemesOf(word).filter((p) => p.ipa !== "");
  const v = sounds.findIndex((p) => VOWEL.test(p.ipa));
  if (v < 1) throw new Error(`${word} does not start with a consonant`);
  return { word, sounds, onset: merged(sounds.slice(0, v)), rime: merged(sounds.slice(v)) };
}

/**
 * NAMED are the picture words a young child names at once from the picture, since in these questions the child says the
 * name of each picture to compare its sounds; a picture that could be called otherwise, as a *shed* or a *path*, is left out.
 */
const NAMED = new Set(
  `cat hat map fan van pan bag can rat bed hen pen net web leg ten pig pin six dog box fox mop log
top bus cup sun rug ship fish dish shell chick duck sock rock lock clock truck kick frog crab drum flag plum
nest tent hand lamp milk ant cake kite bike rose nose bone rope bee feet tree sheep queen
wheel leaf rain snail nail train boat goat coat soap`.split(/\s+/u),
);

/** words are the picture words split, those a child names at once and that start with a consonant, in a fixed order. */
export const words: readonly Split[] = [...pictureWordsWithSounds]
  .filter((w) => NAMED.has(w))
  .sort()
  .flatMap((w) => {
    const s = phonemesOf(w).filter((p) => p.ipa !== "");
    return VOWEL.test(s[0]?.ipa ?? "a") ? [] : [split(w)];
  });
const byWord = new Map(words.map((s) => [s.word, s]));
const of = (word: string): Split => {
  const s = byWord.get(word);
  if (!s) throw new Error(`no sounds of ${word}`);
  return s;
};

/** short are the three-letter picture words with one sound per letter, for the child to write. */
const short: readonly Split[] = allPictureWords
  .filter((w) => w.length === 3 && !w.endsWith("x") && NAMED.has(w))
  .map(of)
  .filter((s) => s.sounds.length === 3 && s.onset.letters.length === 1);

const first = (s: Split) => s.sounds[0]?.ipa ?? "";
const last = (s: Split) => s.sounds.at(-1)?.ipa ?? "";
const vowel = (s: Split) => s.rime.ipa.slice(0, 1);

/** Wrong is a wrong picture with the feedback on choosing it. */
export type Wrong = readonly [word: string, feedback: Text];

/** PictureItem is a picture question: what it plays, the right picture and two wrong ones. */
export interface PictureItem {
  readonly listen: readonly string[];
  readonly right: string;
  readonly wrong: readonly [Wrong, Wrong];
  readonly solution: Text;
}

/** pictureChoice builds a problem that plays recordings and asks for one of three pictures. */
export function pictureChoice(rng: Rng, prompt: Text, item: PictureItem): Problem {
  const options = rng.shuffle([item.right, ...item.wrong.map(([w]) => w)]);
  const figures: Figure[] = options.map(picture);
  const right = options.indexOf(item.right);
  const mistakes: Mistake[] = item.wrong.map(([w, feedback]) => ({ response: String(options.indexOf(w)), feedback }));
  return {
    prompt,
    listen: item.listen,
    solution: item.solution,
    ...withSounds(...options.map(spoken)),
    answer: { checker: "choice", expected: right, input: { kind: "choice", options: figures.map((f) => f.alt), figures } },
    canonical: String(right),
    wrong: options.map((_, i) => String(i)).filter((i) => i !== String(right)),
    mistakes,
  };
}

/** TypedItem is a short answer the child types after hearing a word or its parts. */
export interface TypedItem {
  readonly listen: readonly string[];
  readonly figure?: Figure;
  readonly accepted: readonly string[];
  readonly wrong: readonly Wrong[];
  readonly solution: Text;
  readonly sounds: readonly string[];
}

/** typed builds a problem that plays recordings and takes a letter, a word or a number typed. */
export function typed(prompt: Text, item: TypedItem): Problem {
  return {
    prompt,
    listen: item.listen,
    ...(item.figure && { figure: item.figure }),
    solution: item.solution,
    ...withSounds(...item.sounds.map(spoken)),
    answer: { checker: "word-form", expected: [...item.accepted], input: { kind: "text" } },
    canonical: item.accepted[0] ?? "",
    wrong: item.wrong.map(([w]) => w),
    mistakes: item.wrong.map(([response, feedback]) => ({ response, feedback })),
  };
}

/** cycle makes a generator that takes the items in turn by seed. */
export const cycle =
  <T>(items: readonly T[], make: (rng: Rng, item: T) => Problem): Generator =>
  (rng: Rng) =>
    make(rng, rng.cycle(items)!);

/** atLeast fails loudly when a list of items is too short to teach from. */
export function atLeast<T>(items: readonly T[], n: number, what: string): readonly T[] {
  if (items.length < n) throw new Error(`${what} has ${items.length} items, needs ${n}`);
  return items;
}

/** pick is the first word of a list that passes a test and is not among those already taken. */
export const pick = (list: readonly Split[], taken: readonly string[], test: (s: Split) => boolean) =>
  list.find((s) => !taken.includes(s.word) && test(s));

// Rhymes.

const rhymeItems: readonly PictureItem[] = atLeast(
  words.flatMap((w) => {
    const partner = pick(words, [w.word], (s) => s.rime.ipa === w.rime.ipa);
    if (!partner) return [];
    const sameStart = pick(words, [w.word, partner.word], (s) => first(s) === first(w) && s.rime.ipa !== w.rime.ipa);
    const sameMiddle = pick(words, [w.word, partner.word], (s) => vowel(s) === vowel(w) && s.rime.ipa !== w.rime.ipa);
    if (!sameStart || !sameMiddle || sameStart.word === sameMiddle.word) return [];
    const item: PictureItem = {
      listen: [heard(w.word)],
      right: partner.word,
      wrong: [
        [
          sameStart.word,
          t(
            `*${sameStart.word}* starts like *${w.word}*, but rhyming words sound the same at the **end**: *-${sameStart.rime.letters}* is not *-${w.rime.letters}*.`,
            `*${sameStart.word}* 的开头和 *${w.word}* 一样，但押韵要听**结尾**：*-${sameStart.rime.letters}* 和 *-${w.rime.letters}* 不一样。`,
          ),
        ],
        [
          sameMiddle.word,
          t(
            `*${sameMiddle.word}* has the same middle sound as *${w.word}*, but its last sound is different, so they do not rhyme.`,
            `*${sameMiddle.word}* 中间的音和 *${w.word}* 一样，但最后一个音不同，所以不押韵。`,
          ),
        ],
      ],
      solution: t(
        `You heard **${w.word}**. It ends in *-${w.rime.letters}*, and **${partner.word}** ends in *-${partner.rime.letters}* too: they rhyme.\n\n**Check.** Say them one after the other, *${w.word}, ${partner.word}*: only the first sound changes, the end stays the same.`,
        `你听到的是 **${w.word}**，结尾是 *-${w.rime.letters}*，**${partner.word}** 的结尾也是 *-${partner.rime.letters}*：它们押韵。\n\n**检验。** 连着说 *${w.word}、${partner.word}*：只有第一个音变了，结尾一样。`,
      ),
    };
    return [item];
  }),
  20,
  "rhymes",
);

const rhymes: TopicDef = {
  id: "hearing-rhymes",
  title: t("Hearing Rhymes", "听出押韵"),
  summary: t("Hear a word and find the picture that rhymes with it.", "听一个词，找出和它押韵的图片。"),
  intro: t(
    "Say *cat* and *hat*. Do you hear how they end the same, *-at* and *-at*? Words that end with the same sounds **rhyme**. Songs and poems are full of rhymes. Let's listen for them!",
    "说一说 *cat* 和 *hat*。听出来了吗？它们的结尾一样，都是 *-at*。结尾声音相同的词就是**押韵**的词。儿歌和诗里到处都是押韵。我们一起来听！",
  ),
  prerequisites: [],
  encompasses: [],
  xp: 8,
  strand: "listening",
  knowledgePoints: [
    point(
      "which-picture-rhymes",
      t("Which Picture Rhymes", "哪张图片押韵"),
      t(
        "Listen to the word, then say the name of each picture. Words **rhyme** when they end the same: *cat* and *hat* both end in *-at*.\n\n> **Watch out.** A word that only **starts** the same, like *cat* and *cup*, does not rhyme. Listen to the end.",
        "先听这个词，再说出每张图片的名字。结尾相同的词就**押韵**：*cat* 和 *hat* 的结尾都是 *-at*。\n\n> **注意。** 只是**开头**一样的词不押韵，比如 *cat* 和 *cup*。要听结尾。",
      ),
      cycle(rhymeItems, (rng, item) =>
        pictureChoice(rng, t("Listen. Which picture rhymes with the word you hear?", "听录音。哪张图片和你听到的词押韵？"), item),
      ),
    ),
  ],
};

// Syllables.

/** SYLLABLES are words a child knows, by how many parts, or claps, they have. */
const SYLLABLES: readonly (readonly [count: 1 | 2 | 3, words: string])[] = [
  [1, "cat dog sun fish tree ball cake frog hat bus milk book"],
  [2, "apple rabbit pencil monkey tiger table window pizza robot kitten garden rainbow baby water flower"],
  [3, "banana elephant dinosaur butterfly umbrella ladybug kangaroo hamburger octopus tomato animal computer potato bicycle"],
];
const NUMBER = ["", "one", "two", "three"] as const;
const NUMBER_ZH = ["", "一", "两", "三"] as const;

/** clapped writes a word in its parts, as a child claps it. */
const PARTS: Readonly<Record<string, string>> = Object.fromEntries(
  `
cat dog sun fish tree ball cake frog hat bus milk book
ap-ple rab-bit pen-cil mon-key ti-ger ta-ble win-dow piz-za ro-bot kit-ten gar-den rain-bow ba-by wa-ter flow-er
ba-na-na el-e-phant di-no-saur but-ter-fly um-brel-la la-dy-bug kan-ga-roo ham-burg-er oc-to-pus to-ma-to an-i-mal com-put-er po-ta-to bi-cy-cle
`
    .trim()
    .split(/\s+/u)
    .map((p) => [p.replaceAll("-", ""), p]),
);

const syllableItems = SYLLABLES.flatMap(([count, list]) =>
  list.split(" ").map((word) => {
    const parts = PARTS[word];
    if (!parts || parts.split("-").length !== count) throw new Error(`the parts of ${word} are not ${count}`);
    return { word, count, parts };
  }),
);

/** syllableSolution says how a word is clapped. */
const syllableSolution = (word: string, count: number, parts: string) =>
  t(
    `**${word}** has **${count}** ${count === 1 ? "syllable" : "syllables"}: ${parts.split("-").join(" · ")}. Clap once for each part.\n\n**Check.** Put your hand under your chin and say *${word}* slowly: your chin drops ${NUMBER[count]} ${count === 1 ? "time" : "times"}.`,
    `**${word}** 有 **${count}** 个音节：${parts.split("-").join(" · ")}。每个部分拍一下手。\n\n**检验。** 把手放在下巴下面，慢慢说 *${word}*：下巴会往下动${NUMBER_ZH[count]}次。`,
  );

const syllables: TopicDef = {
  id: "hearing-syllables",
  title: t("Clapping Syllables", "拍出音节"),
  summary: t("Hear a word and count its parts by clapping.", "听一个词，拍手数出它有几个部分。"),
  intro: t(
    "Say *ba-na-na* and clap with each part: clap, clap, clap! Each part of a word you clap is a **syllable**. *Cat* has one, *ap-ple* has two, *ba-na-na* has three.",
    "说 *ba-na-na*，每说一部分就拍一下手：拍、拍、拍！词里每拍一下的部分就是一个**音节**。*Cat* 有一个，*ap-ple* 有两个，*ba-na-na* 有三个。",
  ),
  prerequisites: [],
  encompasses: [],
  xp: 8,
  strand: "listening",
  knowledgePoints: [
    point(
      "how-many-syllables",
      t("How Many Syllables", "有几个音节"),
      t(
        "Listen to the word and say it slowly. Clap once for each part: *rab-bit* is clap, clap, so it has **2** syllables.\n\n> **Watch out.** Clap the parts you **say**, not the letters you see: *cake* has four letters but only one clap.",
        "听这个词，再慢慢说一遍。每个部分拍一下手：*rab-bit* 拍、拍，所以它有 **2** 个音节。\n\n> **注意。** 拍的是**说出来**的部分，不是看到的字母：*cake* 有四个字母，却只拍一下。",
      ),
      cycle(syllableItems, (_rng, { word, count, parts }) => {
        const options = ["1", "2", "3"];
        const wrong = options.filter((o) => o !== String(count));
        const right = options.indexOf(String(count));
        return {
          prompt: t("Listen. How many syllables does the word have? Clap them.", "听录音。这个词有几个音节？拍一拍。"),
          listen: [heard(word)],
          solution: syllableSolution(word, count, parts),
          ...withSounds(spoken(word)),
          answer: { checker: "choice", expected: right, input: { kind: "choice", options: options.map(sameText) } },
          canonical: String(right),
          wrong: wrong.map((o) => String(options.indexOf(o))),
          mistakes: wrong.map((o) => ({
            response: String(options.indexOf(o)),
            feedback:
              Number(o) > count
                ? t(
                    `That is too many claps: say *${word}* again and clap only when your mouth opens for a new part.`,
                    `拍多了：再说一遍 *${word}*，只在嘴巴为新的部分张开时拍手。`,
                  )
                : t(
                    `That is too few claps: say *${word}* slowly, so that no part is lost.`,
                    `拍少了：慢慢地说 *${word}*，别漏掉任何一个部分。`,
                  ),
          })),
        };
      }),
    ),
    point(
      "type-the-number-of-syllables",
      t("Type How Many Syllables", "写出音节数"),
      t(
        "Say the word slowly and clap each part. Then type the number of claps: *ti-ger* is **2**.\n\n> **Watch out.** Long words are not always many claps: count what you hear, part by part.",
        "慢慢说这个词，每个部分拍一下手，再写出拍手的次数：*ti-ger* 是 **2**。\n\n> **注意。** 长的词不一定拍得多：一个部分一个部分地数你听到的。",
      ),
      cycle(syllableItems, (_rng, { word, count, parts }) =>
        typed(t("Listen. Type how many syllables the word has.", "听录音。写出这个词有几个音节。"), {
          listen: [heard(word)],
          accepted: [String(count), NUMBER[count]],
          wrong: [String(count + 1), ...(count > 1 ? [String(count - 1)] : [])].map((w) => [
            w,
            Number(w) > count
              ? t(`Too many: *${word}* has fewer parts. Clap it again, slowly.`, `多了：*${word}* 的部分没有这么多。再慢慢拍一遍。`)
              : t(`Too few: a part of *${word}* was missed. Clap it again, slowly.`, `少了：*${word}* 漏掉了一个部分。再慢慢拍一遍。`),
          ]),
          solution: syllableSolution(word, count, parts),
          sounds: [word],
        }),
      ),
    ),
  ],
};

// A first sound and the rest.

const onsetItems: readonly PictureItem[] = atLeast(
  words.flatMap((w) => {
    const rhyme = pick(words, [w.word], (s) => s.rime.ipa === w.rime.ipa);
    const start = pick(words, [w.word], (s) => s.onset.ipa === w.onset.ipa && s.rime.ipa !== w.rime.ipa);
    if (!rhyme || !start) return [];
    const item: PictureItem = {
      listen: [heardParts([w.onset, w.rime])],
      right: w.word,
      wrong: [
        [
          rhyme.word,
          t(
            `*${rhyme.word}* has the end *-${rhyme.rime.letters}*, but it starts with *${rhyme.onset.letters}*, not the first sound you heard.`,
            `*${rhyme.word}* 的结尾是 *-${rhyme.rime.letters}*，但它的开头是 *${rhyme.onset.letters}*，不是你听到的第一个音。`,
          ),
        ],
        [
          start.word,
          t(
            `*${start.word}* starts with the sound you heard first, but its end is *-${start.rime.letters}*, not the end you heard.`,
            `*${start.word}* 的开头是你先听到的那个音，但它的结尾是 *-${start.rime.letters}*，不是你听到的结尾。`,
          ),
        ],
      ],
      solution: t(
        `You heard *${w.onset.letters}* and then *-${w.rime.letters}*. Put them together, *${w.onset.letters}…${w.rime.letters}*, and you get **${w.word}**.\n\n**Check.** Say **${w.word}** slowly: it starts with *${w.onset.letters}* and ends with *-${w.rime.letters}*, just as you heard.`,
        `你先听到 *${w.onset.letters}*，再听到 *-${w.rime.letters}*。把它们合在一起，*${w.onset.letters}…${w.rime.letters}*，就是 **${w.word}**。\n\n**检验。** 慢慢说 **${w.word}**：开头是 *${w.onset.letters}*，结尾是 *-${w.rime.letters}*，和你听到的一样。`,
      ),
    };
    return [item];
  }),
  20,
  "onsets and rimes",
);

const onsetTyped = atLeast(
  short.flatMap((w) => {
    const rhyme = pick(short, [w.word], (s) => s.rime.ipa === w.rime.ipa);
    if (!rhyme) return [];
    return [{ w, rhyme }];
  }),
  12,
  "onsets and rimes to write",
);

const onsetAndRime: TopicDef = {
  id: "onset-and-rime",
  title: t("A First Sound and the Rest", "第一个音和其余部分"),
  summary: t("Put a word's first sound and the rest together.", "把一个词的第一个音和其余部分合起来。"),
  intro: t(
    "Listen: *m*… *-op*. Say them faster and faster: *m-op*, *mop*! A word can be cut into its **first sound** and **the rest**. Put them back together and the word comes out.",
    "听：*m*…*-op*。越说越快：*m-op*、*mop*！一个词可以分成**第一个音**和**其余部分**。把它们合回去，这个词就出来了。",
  ),
  prerequisites: ["hearing-rhymes"],
  encompasses: [],
  xp: 8,
  strand: "listening",
  knowledgePoints: [
    point(
      "put-the-parts-together",
      t("Put the Parts Together", "把两部分合起来"),
      t(
        "You hear the first sound, a little stop, then the rest of the word. Say the two parts closer and closer together: *p*… *-ig*, *p-ig*, **pig**.\n\n> **Watch out.** Keep **both** parts. A picture with the same end but a different first sound is a rhyme, not the word.",
        "你会先听到第一个音，停一下，再听到这个词的其余部分。把两部分越说越近：*p*…*-ig*、*p-ig*、**pig**。\n\n> **注意。** **两部分**都要保留。结尾相同但第一个音不同的图片只是押韵，不是这个词。",
      ),
      cycle(onsetItems, (rng, item) =>
        pictureChoice(
          rng,
          t("Listen to the two parts. Put them together. Which picture is it?", "听这两部分，把它们合起来。是哪张图片？"),
          item,
        ),
      ),
    ),
    point(
      "write-the-word-you-put-together",
      t("Write the Word You Put Together", "写出合成的词"),
      t(
        "Put the two parts together and say the word. Then write a letter for each sound you say: *c*… *-at* is **cat**, *c*, *a*, *t*.\n\n> **Watch out.** Write the first sound you heard, not the first sound of a word that rhymes with it.",
        "把两部分合起来，说出这个词。再为说出的每个音写一个字母：*c*…*-at* 是 **cat**，*c*、*a*、*t*。\n\n> **注意。** 写你听到的第一个音，不要写成和它押韵的另一个词的开头。",
      ),
      cycle(onsetTyped, (_rng, { w, rhyme }) =>
        typed(t("Listen to the two parts. Put them together and type the word.", "听这两部分，把它们合起来，写出这个词。"), {
          listen: [heardParts([w.onset, w.rime])],
          accepted: [w.word],
          wrong: [
            [
              rhyme.word,
              t(
                `*${rhyme.word}* rhymes with the word, but it starts with *${rhyme.onset.letters}*. Listen again to the first part: *${w.onset.letters}*.`,
                `*${rhyme.word}* 和这个词押韵，但开头是 *${rhyme.onset.letters}*。再听第一部分：*${w.onset.letters}*。`,
              ),
            ],
            [
              w.rime.letters,
              t(
                `That is only the rest of the word. Put the first sound, *${w.onset.letters}*, in front of it.`,
                `这只是词的其余部分。把第一个音 *${w.onset.letters}* 放在它前面。`,
              ),
            ],
          ],
          solution: t(
            `*${w.onset.letters}*… *-${w.rime.letters}* together is **${w.word}**: *${w.sounds.map((p) => p.letters).join("*, *")}*.\n\n**Check.** Point to each letter you typed and say its sound: *${w.sounds.map((p) => p.letters).join("-")}* is **${w.word}**.`,
            `*${w.onset.letters}*…*-${w.rime.letters}* 合起来是 **${w.word}**：*${w.sounds.map((p) => p.letters).join("*、*")}*。\n\n**检验。** 指着你写的每个字母说出它的音：*${w.sounds.map((p) => p.letters).join("-")}* 就是 **${w.word}**。`,
          ),
          sounds: [w.word],
        }),
      ),
    ),
  ],
};

// First and last sounds.

/** soundItems are the picture questions of a word's first or last sound. */
function soundItems(where: "first" | "last"): readonly PictureItem[] {
  const at = where === "first" ? first : last;
  const other = where === "first" ? last : first;
  const [en, zh] = where === "first" ? ["starts", "开头"] : ["ends", "结尾"];
  return atLeast(
    words.flatMap((w, i) => {
      const rotated = [...words.slice(i + 1), ...words.slice(0, i)];
      const right = pick(rotated, [w.word], (s) => at(s) === at(w) && s.rime.ipa !== w.rime.ipa);
      const opposite = pick(rotated, [w.word], (s) => other(s) === other(w) && at(s) !== at(w));
      const middle = pick(rotated, [w.word], (s) => vowel(s) === vowel(w) && at(s) !== at(w) && other(s) !== other(w));
      if (!right || !opposite || !middle) return [];
      const sound = where === "first" ? w.sounds[0]?.letters : w.sounds.at(-1)?.letters;
      const item: PictureItem = {
        listen: [heard(w.word)],
        right: right.word,
        wrong: [
          [
            opposite.word,
            where === "first"
              ? t(
                  `*${opposite.word}* ends like *${w.word}*, but you are listening for the **first** sound.`,
                  `*${opposite.word}* 的结尾和 *${w.word}* 一样，但要听的是**第一个**音。`,
                )
              : t(
                  `*${opposite.word}* starts like *${w.word}*, but you are listening for the **last** sound.`,
                  `*${opposite.word}* 的开头和 *${w.word}* 一样，但要听的是**最后一个**音。`,
                ),
          ],
          [
            middle.word,
            t(
              `*${middle.word}* has the same middle sound as *${w.word}*, but not the same ${where} sound.`,
              `*${middle.word}* 中间的音和 *${w.word}* 一样，但${zh}的音不同。`,
            ),
          ],
        ],
        solution: t(
          `**${w.word}** ${en} with *${sound}*, and so does **${right.word}**.\n\n**Check.** Say both and stop on the ${where} sound: *${sound}* in *${w.word}*, *${sound}* in *${right.word}*.`,
          `**${w.word}** 的${zh}是 *${sound}*，**${right.word}** 也是。\n\n**检验。** 把两个词都说一遍，停在${zh}的音上：*${w.word}* 是 *${sound}*，*${right.word}* 也是 *${sound}*。`,
        ),
      };
      return [item];
    }),
    20,
    `${where} sounds`,
  );
}

/** letterItems are the typed questions of the letter of a short word's first or last sound. */
function letterItems(where: "first" | "last"): readonly TypedItem[] {
  return short.map((w) => {
    const [a, , c] = w.sounds;
    const right = (where === "first" ? a : c)?.letters ?? "";
    const opposite = (where === "first" ? c : a)?.letters ?? "";
    const vowelLetter = w.sounds[1]?.letters ?? "";
    const [en, zh] = where === "first" ? ["first", "第一个"] : ["last", "最后一个"];
    return {
      listen: [heard(w.word)],
      figure: picture(w.word),
      accepted: [right],
      wrong: [
        [
          opposite,
          t(
            `*${opposite}* is the ${where === "first" ? "last" : "first"} sound of *${w.word}*. Say it again and stop on the ${en} sound.`,
            `*${opposite}* 是 *${w.word}* 的${where === "first" ? "最后一个" : "第一个"}音。再说一遍，停在${zh}音上。`,
          ),
        ] as Wrong,
        [
          vowelLetter,
          t(`*${vowelLetter}* is the sound in the middle of *${w.word}*.`, `*${vowelLetter}* 是 *${w.word}* 中间的音。`),
        ] as Wrong,
      ].filter(([x]) => x !== right),
      solution: t(
        `Say **${w.word}** slowly: *${w.sounds.map((p) => p.letters).join("… ")}*. The ${en} sound is *${right}*, written **${right}**.\n\n**Check.** Say the sound of the letter **${right}**, then the word *${w.word}*: they ${where === "first" ? "start" : "end"} the same.`,
        `慢慢说 **${w.word}**：*${w.sounds.map((p) => p.letters).join("…")}*。${zh}音是 *${right}*，写作 **${right}**。\n\n**检验。** 先发出字母 **${right}** 的音，再说 *${w.word}*：它们的${where === "first" ? "开头" : "结尾"}一样。`,
      ),
      sounds: [w.word],
    };
  });
}

const firstItems = soundItems("first");
const lastItems = soundItems("last");

const isolating: TopicDef = {
  id: "isolating-sounds-in-words",
  title: t("First and Last Sounds", "第一个音和最后一个音"),
  summary: t("Hear the first and last sounds of a word.", "听出一个词的第一个音和最后一个音。"),
  intro: t(
    "Say *sun* very slowly: *sss-u-nnn*. The first sound is *s*, and the last sound is *n*. Every word you say is made of sounds, one after another, like beads on a string.",
    "非常慢地说 *sun*：*sss-u-nnn*。第一个音是 *s*，最后一个音是 *n*。你说的每个词都由一个接一个的音组成，就像串在线上的珠子。",
  ),
  prerequisites: ["onset-and-rime"],
  encompasses: [],
  xp: 10,
  strand: "listening",
  knowledgePoints: [
    point(
      "same-first-sound",
      t("The Same First Sound", "第一个音相同"),
      t(
        "Say the word you hear and stop after its first sound: *b-* in *bug*. Then find the picture that starts with that sound: *bed*.\n\n> **Watch out.** Stop at the very start. A picture that only ends the same does not count.",
        "说出你听到的词，在第一个音后停下：*bug* 的 *b-*。再找开头是这个音的图片：*bed*。\n\n> **注意。** 只听最开头。只是结尾相同的图片不算。",
      ),
      cycle(firstItems, (rng, item) =>
        pictureChoice(
          rng,
          t("Listen. Which picture starts with the same sound as the word you hear?", "听录音。哪张图片的第一个音和你听到的词一样？"),
          item,
        ),
      ),
    ),
    point(
      "same-last-sound",
      t("The Same Last Sound", "最后一个音相同"),
      t(
        "Say the word you hear and hold its last sound: *bus*, *sss*. Then find the picture that ends with that sound: *six*? No, that ends in *ks*. *Glass*? Yes!\n\n> **Watch out.** Listen to the very end, after the middle sound. The first sound does not count here.",
        "说出你听到的词，拖长最后一个音：*bus*，*sss*。再找结尾是这个音的图片：*six*？不对，它的结尾是 *ks*。*glass*？对了！\n\n> **注意。** 要听中间那个音之后的最末尾。这里第一个音不算。",
      ),
      cycle(lastItems, (rng, item) =>
        pictureChoice(
          rng,
          t("Listen. Which picture ends with the same sound as the word you hear?", "听录音。哪张图片的最后一个音和你听到的词一样？"),
          item,
        ),
      ),
    ),
    point(
      "write-the-first-letter",
      t("Write the First Letter", "写出第一个字母"),
      t(
        "Say the word slowly and stop after the first sound. Type the letter that makes it: *mop* starts with *m*, so type **m**.\n\n> **Watch out.** Type only **one** letter, the one for the first sound, not the whole word.",
        "慢慢说这个词，在第一个音后停下。写出发这个音的字母：*mop* 的第一个音是 *m*，就写 **m**。\n\n> **注意。** 只写**一个**字母，就是第一个音的字母，不要写整个词。",
      ),
      cycle(letterItems("first"), (_rng, item) =>
        typed(t("Listen. Type the letter of the first sound.", "听录音。写出第一个音的字母。"), item),
      ),
    ),
    point(
      "write-the-last-letter",
      t("Write the Last Letter", "写出最后一个字母"),
      t(
        "Say the word slowly and hold the last sound. Type the letter that makes it: *web* ends with *b*, so type **b**.\n\n> **Watch out.** The last sound comes after the middle one: in *web*, it is *b*, not *e*.",
        "慢慢说这个词，拖长最后一个音。写出发这个音的字母：*web* 的最后一个音是 *b*，就写 **b**。\n\n> **注意。** 最后一个音在中间那个音之后：*web* 里是 *b*，不是 *e*。",
      ),
      cycle(letterItems("last"), (_rng, item) =>
        typed(t("Listen. Type the letter of the last sound.", "听录音。写出最后一个音的字母。"), item),
      ),
    ),
  ],
};

// Changing the first sound.

/** changes are pairs of short words that differ only in their first sound. */
const changes = atLeast(
  short.flatMap((w) => {
    const to = pick(short, [w.word], (s) => s.rime.ipa === w.rime.ipa && s.onset.ipa !== w.onset.ipa);
    if (!to) return [];
    const sameNew = pick(words, [w.word, to.word], (s) => s.onset.ipa === to.onset.ipa && s.rime.ipa !== to.rime.ipa);
    return sameNew ? [{ from: w, to, sameNew }] : [];
  }),
  12,
  "sound changes",
);

/** changeSolution tells how changing the first sound makes the new word. */
const changeSolution = (from: Split, to: Split) =>
  t(
    `Take away *${from.onset.letters}* from **${from.word}** and *-${from.rime.letters}* is left. Put *${to.onset.letters}* in front: **${to.word}**.\n\n**Check.** Say *${from.word}*, then *${to.word}*: only the first sound changed, so they still rhyme.`,
    `从 **${from.word}** 里去掉 *${from.onset.letters}*，剩下 *-${from.rime.letters}*。在前面放上 *${to.onset.letters}*：**${to.word}**。\n\n**检验。** 说 *${from.word}*，再说 *${to.word}*：只有第一个音变了，所以它们仍然押韵。`,
  );

const changing: TopicDef = {
  id: "changing-a-sound-to-make-a-word",
  title: t("Change a Sound, Make a Word", "换一个音，变一个词"),
  summary: t("Change the first sound of a word to make a new word.", "换掉一个词的第一个音，变成新词。"),
  intro: t(
    "Say *cat*. Now take away the *c* and put *h* in its place: *hat*! Changing just one sound can make a brand-new word. It is like a magic trick with sounds.",
    "说 *cat*。现在去掉 *c*，换成 *h*：*hat*！只换一个音，就能变出一个全新的词，就像用声音变魔术。",
  ),
  prerequisites: ["isolating-sounds-in-words"],
  encompasses: [],
  xp: 10,
  strand: "listening",
  knowledgePoints: [
    point(
      "change-the-first-sound",
      t("Change the First Sound", "换掉第一个音"),
      t(
        "You hear a word, then a new sound. Take the first sound off the word, keep the rest, and put the new sound in front: *dog* with *l* is *log*.\n\n> **Watch out.** Change only the **first** sound and keep the rest the same; the old word is not the answer.",
        "你先听到一个词，再听到一个新的音。去掉这个词的第一个音，保留其余部分，把新的音放在前面：*dog* 换上 *l* 就是 *log*。\n\n> **注意。** 只换**第一个**音，其余部分不变；原来的词不是答案。",
      ),
      cycle(changes, (rng, { from, to, sameNew }) =>
        pictureChoice(
          rng,
          t("Listen to the word and the new first sound. Which picture is the new word?", "听这个词和新的第一个音。新的词是哪张图片？"),
          {
            listen: [heard(from.word), heardParts([to.onset])],
            right: to.word,
            wrong: [
              [
                from.word,
                t(
                  `*${from.word}* is the word you started with. Put the new sound, *${to.onset.letters}*, in place of *${from.onset.letters}*.`,
                  `*${from.word}* 是原来的词。要把新的音 *${to.onset.letters}* 换到 *${from.onset.letters}* 的位置。`,
                ),
              ],
              [
                sameNew.word,
                t(
                  `*${sameNew.word}* starts with the new sound, but its end changed too. Keep *-${from.rime.letters}*.`,
                  `*${sameNew.word}* 的开头是新的音，但结尾也变了。要保留 *-${from.rime.letters}*。`,
                ),
              ],
            ],
            solution: changeSolution(from, to),
          },
        ),
      ),
    ),
    point(
      "write-the-new-word",
      t("Write the New Word", "写出新词"),
      t(
        "Make the new word in your head: take off the first sound and put the new one in front. Then type it, one letter for each sound: *pin* with *f* is **fin**.\n\n> **Watch out.** Only the first letter changes. The other letters stay as they were.",
        "先在心里变出新词：去掉第一个音，把新的音放在前面。再把它写出来，一个音一个字母：*pin* 换上 *f* 是 **fin**。\n\n> **注意。** 只有第一个字母变，其他字母保持不变。",
      ),
      cycle(changes, (_rng, { from, to }) =>
        typed(t("Listen to the word and the new first sound. Type the new word.", "听这个词和新的第一个音，写出新的词。"), {
          listen: [heard(from.word), heardParts([to.onset])],
          accepted: [to.word],
          wrong: [
            [
              from.word,
              t(
                `That is the word you started with. Change its first letter to *${to.onset.letters}*.`,
                `这是原来的词。把它的第一个字母换成 *${to.onset.letters}*。`,
              ),
            ],
            [
              `${to.onset.letters}${from.word}`,
              t(
                `The new sound goes **in place of** *${from.onset.letters}*, not in front of it.`,
                `新的音要**换掉** *${from.onset.letters}*，而不是加在它前面。`,
              ),
            ],
          ],
          solution: changeSolution(from, to),
          sounds: [from.word, to.word],
        }),
      ),
    ),
  ],
};

// The recordings a problem plays are asked for as the module loads, so that the tools that make them know of them all.
for (const { word } of syllableItems) heard(word);
for (const { w } of onsetTyped) heardParts([w.onset, w.rime]);
for (const { from, to } of changes) {
  heard(from.word);
  heardParts([to.onset]);
}

/** soundTopicsK are the kindergarten topics of hearing the sounds in words. */
export const soundTopicsK: readonly TopicDef[] = [rhymes, syllables, onsetAndRime, isolating, changing];
