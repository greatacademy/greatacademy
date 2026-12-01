// Phonics: words with the vowel teams not met before, most of which say a sound of their own: the long **oo** of *moon* and the short **oo** of
// *book*, **ou** and **ow** in *house* and *cow*, **oi** and **oy** in *coin* and *boy*, **aw** in *saw*, and **ie** in
// *pie*. Reading them, from a picture to its word and from a word to its picture, then spelling them.

import { type TopicDef, t } from "@ga/content";
import { moreTeamPictureWords } from "./pictures.ts";
import { type TeamGroup, teamReading, teamSpelling, teamWords } from "./teams.ts";

const groups: readonly TeamGroup[] = [
  {
    key: "oo-long",
    letters: "oo",
    sound: "oo-long",
    says: t("**oo** says the long *oo* of *too*", "**oo** 读 *too* 里的长音 *oo*"),
    words: moreTeamPictureWords["oo-long"],
  },
  {
    key: "oo-short",
    letters: "oo",
    sound: "oo-short",
    says: t("**oo** says the short *oo* of *good*", "**oo** 读 *good* 里的短音 *oo*"),
    words: moreTeamPictureWords["oo-short"],
  },
  {
    key: "ou",
    letters: "ou",
    sound: "ow",
    says: t("**ou** says *ow*, as when you are hurt, as **ow** does in *cow*", "**ou** 读 *ow*，就像喊疼的声音，和 *cow* 里的 **ow** 一样"),
    words: moreTeamPictureWords.ou,
  },
  {
    key: "ow",
    letters: "ow",
    sound: "ow",
    says: t(
      "**ow** says *ow*, as when you are hurt, as **ou** does in *house*",
      "**ow** 读 *ow*，就像喊疼的声音，和 *house* 里的 **ou** 一样",
    ),
    words: moreTeamPictureWords.ow,
  },
  {
    key: "oi",
    letters: "oi",
    sound: "oy",
    says: t("**oi** says the *oy* of *boy*", "**oi** 读 *boy* 里的 *oy*"),
    words: moreTeamPictureWords.oi,
  },
  {
    key: "oy",
    letters: "oy",
    sound: "oy",
    says: t("**oy** says the *oy* of *boy*, as **oi** does in *coin*", "**oy** 读 *boy* 里的 *oy*，和 *coin* 里的 **oi** 一样"),
    words: moreTeamPictureWords.oy,
  },
  {
    key: "aw",
    letters: "aw",
    sound: "aw",
    says: t("**aw** says the *aw* of *jaw*", "**aw** 读 *jaw* 里的 *aw*"),
    words: moreTeamPictureWords.aw,
  },
  {
    key: "ie",
    letters: "ie",
    sound: "ie",
    says: t("**ie** says the name of **i**", "**ie** 读 **i** 的字母名"),
    words: moreTeamPictureWords.ie,
  },
];

const words = teamWords(
  groups,
  `
moon|mon:half|mune:alike|moan:other
spoon|spon:half|spune:alike|spoin:other
broom|brom:half|brume:alike|broam:other
boot|bot:half|bute:alike|boat:other
stool|stol:half|stule:alike|steal:other
tooth|toth:half|tewth:alike|teeth:other
book|bok:half|buk:alike|beak:other
hook|hok:half|huk:alike|hawk:other
foot|fot:half|fut:alike|feet:other
wood|wod:half|wud:alike|weed:other
house|hose:half|howse:alike|hoose:other
mouse|mose:half|mowse:alike|moose:other
cloud|clod:half|clowd:alike|clood:other
mouth|moth:half|mowth:alike|mooth:other
couch|coch:half|cowch:alike|coach:other
cow|cou:alike|caw:other|coy:other
owl|ol:half|oul:alike|awl:other
crown|cron:half|croun:alike|crawn:other
clown|clon:half|cloun:alike|clawn:other
coin|con:half|coyn:alike|cawn:other
oil|ol:half|oyl:alike|owl:other
boy|bo:half|boi:alike|bay:other
toy|to:half|toi:alike|tay:other
saw|sa:half|sau:alike|sow:other
paw|pa:half|pau:alike|pow:other
straw|stra:half|strau:alike|strow:other
claw|cla:half|clau:alike|clow:other
pie|pi:half|pye:alike|pea:other
tie|ti:half|tye:alike|toe:other
`,
);

const reading = teamReading(words, {
  id: "reading-more-vowel-teams",
  title: t("Reading Words with More Vowel Teams", "读含更多元音组合的词"),
  summary: t(
    "Words such as *moon*, *book*, *house*, *cow*, *coin*, *boy*, *saw* and *pie*, where two letters together spell a vowel sound of their own.",
    "*moon*、*book*、*house*、*cow*、*coin*、*boy*、*saw*、*pie* 这样的词：两个字母合起来拼出一个自己的元音。",
  ),
  intro: t(
    "Amara knows that **oa** says the name of **o** in *boat*. Then she sees **moon**: the two letters **oo** team up too, but they say a sound of their own, the long *oo* of *too*.\n\nMost of the vowel teams still to learn say a sound of their own. **oo** says the long *oo* of *moon* or the short *oo* of *book*; **ou** and **ow** say *ow* (*house*, *cow*); **oi** and **oy** say *oy* (*coin*, *boy*); **aw** says *aw* (*saw*); and **ie** says the name of **i** (*pie*). Let's read these words and match them to pictures.",
    "阿玛拉知道 *boat* 里的 **oa** 读 **o** 的字母名。接着她看到 **moon**：**oo** 两个字母也合在一起，但读的是它们自己的音，就是 *too* 里的长音 *oo*。\n\n还没学的元音组合大多读它们自己的音。**oo** 读 *moon* 里的长音 *oo* 或 *book* 里的短音 *oo*；**ou** 和 **ow** 读 *ow*（*house*、*cow*）；**oi** 和 **oy** 读 *oy*（*coin*、*boy*）；**aw** 读 *aw*（*saw*）；**ie** 读 **i** 的字母名（*pie*）。我们来读这些词，再给它们配图。",
  ),
  prerequisites: ["reading-words-with-vowel-teams"],
  points: [
    [
      "the-word-for-a-picture-with-a-vowel-team",
      t("The Word for a Picture", "图片对应的词"),
      t(
        "Find the two vowel letters side by side and read them as one sound. A picture of a **cloud**: *c-l-ou-d*, with **ou** saying *ow*, blends into **cloud**.\n\nTwo teams can say the same sound, so the word you choose must also look like the word you know: **cloud** has **ou**, **crown** has **ow**.\n\n> **Watch out.** Both letters of the team are needed: *clod* keeps only the **o** and reads with a short vowel.",
        "找到挨在一起的两个元音字母，把它们读成一个音。看到云 **cloud**：*c-l-ou-d*，**ou** 读 *ow*，连起来就是 **cloud**。\n\n两种组合可能读同一个音，所以选的词还要和你认识的写法一样：**cloud** 用 **ou**，**crown** 用 **ow**。\n\n> **注意。** 组合的两个字母都要有：*clod* 只留下了 **o**，读成了短元音。",
      ),
    ],
    [
      "the-picture-for-a-word-with-a-vowel-team",
      t("The Picture for a Word", "词对应的图片"),
      t(
        "Now you see the word first. Take **hook**: find **oo**, and try the short *oo* of *good*—*h-oo-k*—then pick the hook.\n\n**oo** has two sounds; if the word you blend with one of them is not a word you know, try the other.\n\n> **Watch out.** *book* and *hook* differ only in their first letter, so check every letter before you choose.",
        "现在先看到词。拿 **hook** 来说，找到 **oo**，试着读 *good* 里的短音 *oo*——*h-oo-k*——再选钩子的图。\n\n**oo** 有两个音；用一个音连出来的不是你认识的词，就换另一个试试。\n\n> **注意。** *book* 和 *hook* 只差第一个字母，选之前每个字母都要核对。",
      ),
    ],
  ],
});

const spelling = teamSpelling(words, {
  id: "spelling-more-vowel-teams",
  title: t("Spelling Words with More Vowel Teams", "拼写含更多元音组合的词"),
  summary: t(
    "Writing words with **oo**, **ou**, **ow**, **oi**, **oy**, **aw** and **ie**: the two letters of the team, then the whole word.",
    "写出含 **oo**、**ou**、**ow**、**oi**、**oy**、**aw**、**ie** 的词：先写元音组合的两个字母，再写整个词。",
  ),
  intro: t(
    "Grandpa Wei finds a shiny **coin**. Leo hears *oy* in the middle and writes **oi**: **coin**. For **boy**, where *oy* comes at the end, he writes **oy**.\n\nWhen two teams say the same sound, where it stands helps: **oi** and **ou** usually sit inside a word (*coin*, *house*), while **oy** and **ow** often come at the end (*boy*, *cow*). First we will fill in the missing team, then we will spell the whole word.",
    "魏爷爷找到一枚亮闪闪的硬币 **coin**。利奥听到中间的 *oy*，写上 **oi**：**coin**。**boy** 的 *oy* 在词尾，他就写 **oy**。\n\n两种组合读同一个音时，位置能帮上忙：**oi** 和 **ou** 通常在词中（*coin*、*house*），**oy** 和 **ow** 常在词尾（*boy*、*cow*）。我们先补上缺少的元音组合，再拼写整个词。",
  ),
  prerequisites: ["reading-more-vowel-teams", "spelling-words-with-vowel-teams"],
  points: [
    [
      "the-missing-team",
      t("The Missing Vowel Team", "缺少的元音组合"),
      t(
        "Say the picture's word slowly and listen to the vowel in the two gaps. For a **paw** with **p _ _**, you hear *aw* at the end, so type **aw**.\n\nWhere a sound has two spellings, think of where it stands: **toy** ends in *oy*, so it takes **oy**.\n\n> **Watch out.** Do not swap teams that sound alike (**ou** and **ow**, **oi** and **oy**): *howse* sounds like *house* but is not how it is written.",
        "慢慢说出图片的词，听一听两个空格里的元音。看到爪子 **paw** 和 **p _ _** 时，听到词尾是 *aw*，所以键入 **aw**。\n\n一个音有两种拼法时，想想它的位置：**toy** 以 *oy* 结尾，所以用 **oy**。\n\n> **注意。** 不要把读音相同的组合写混（**ou** 和 **ow**，**oi** 和 **oy**）：*howse* 读起来像 *house*，但不是它的写法。",
      ),
    ],
    [
      "spelling-the-whole-word-with-a-team",
      t("Spelling the Whole Word", "拼写整个词"),
      t(
        "Now write the whole word yourself. For a picture of a **spoon**, say *s-p-oo-n* and write **oo** for the long *oo* sound: **spoon**.\n\nRead back what you typed to make sure both letters of the team are there.\n\n> **Watch out.** Do not leave out a letter of the team (*spon*) or spell the sound as a silent-e word (*spune*).",
        "现在自己写出整个词。看到勺子 **spoon** 时，念 *s-p-oo-n*，长音 *oo* 写成 **oo**：**spoon**。\n\n写完后再读一遍，确认元音组合的两个字母都在。\n\n> **注意。** 不要漏掉组合里的字母（*spon*），也不要写成带不发音 e 的样子（*spune*）。",
      ),
    ],
  ],
});

/** moreVowelTeamTopics are the phonics topics of words with the vowel teams of *moon*, *book*, *cow*, *coin*, *saw* and *pie*. */
export const moreVowelTeamTopics: readonly TopicDef[] = [reading, spelling];
