// Phonics: words with an r-controlled vowel, a vowel followed by **r** that together make one new sound: **ar** in *car*,
// **or** in *corn*, and **er**, **ir** and **ur**, three spellings of one sound, in *fern*, *bird* and *nurse*. Reading
// them, from a picture to its word and from a word to its picture, then spelling them.

import { type TopicDef, t } from "@ga/content";
import { rControlledPictureWords } from "./pictures.ts";
import { type TeamGroup, teamReading, teamSpelling, teamWords } from "./teams.ts";

const her = t("the *er* of *her*", "*her* 里的 *er*");

const groups: readonly TeamGroup[] = [
  {
    key: "ar",
    letters: "ar",
    sound: "ar",
    says: t("**ar** says the *ar* of *far*", "**ar** 读 *far* 里的 *ar*"),
    words: rControlledPictureWords.ar,
  },
  {
    key: "or",
    letters: "or",
    sound: "or",
    says: t("**or** says the *or* of *for*", "**or** 读 *for* 里的 *or*"),
    words: rControlledPictureWords.or,
  },
  {
    key: "ir",
    letters: "ir",
    sound: "er",
    says: t(`**ir** says ${her.en}, as **er** and **ur** do`, `**ir** 读${her["zh-CN"]}，和 **er**、**ur** 一样`),
    words: rControlledPictureWords.ir,
  },
  {
    key: "ur",
    letters: "ur",
    sound: "er",
    says: t(`**ur** says ${her.en}, as **er** and **ir** do`, `**ur** 读${her["zh-CN"]}，和 **er**、**ir** 一样`),
    words: rControlledPictureWords.ur,
  },
  {
    key: "er",
    letters: "er",
    sound: "er",
    says: t(`**er** says ${her.en}, as **ir** and **ur** do`, `**er** 读${her["zh-CN"]}，和 **ir**、**ur** 一样`),
    words: rControlledPictureWords.er,
  },
];

const words = teamWords(
  groups,
  `
car|cra:swap|cor:other|cur:other
star|stra:swap|stor:other|stir:other
jar|jra:swap|jor:other|jer:other
barn|bran:swap|born:other|burn:other
shark|shrak:swap|shork:other|shirk:other
arm|ram:swap|orm:other|urm:other
scarf|scraf:swap|scorf:other|scurf:other
harp|hrap:swap|horp:other|hurp:other
corn|cron:swap|carn:other|curn:other
fork|frok:swap|fark:other|ferk:other
horn|hron:swap|harn:other|hurn:other
horse|hrose:swap|harse:other|hurse:other
storm|strom:swap|starm:other|sturm:other
torch|troch:swap|tarch:other|turch:other
bird|brid:swap|burd:alike|bard:other
girl|gril:swap|gurl:alike|garl:other
shirt|shrit:swap|shurt:alike|short:other
skirt|skrit:swap|skurt:alike|skart:other
nurse|nruse:swap|nerse:alike|narse:other
purse|pruse:swap|perse:alike|parse:other
church|chruch:swap|cherch:alike|charch:other
fern|fren:swap|furn:alike|farn:other
herd|hred:swap|hurd:alike|hard:other
`,
);

const reading = teamReading(words, {
  id: "reading-r-controlled-vowels",
  title: t("Reading Words with R-Controlled Vowels", "读含 r 控制元音的词"),
  summary: t(
    "Words such as *car*, *corn*, *bird*, *nurse* and *fern*, where a vowel and the **r** after it make one new sound.",
    "*car*、*corn*、*bird*、*nurse*、*fern* 这样的词：元音和它后面的 **r** 合起来发一个新的音。",
  ),
  intro: t(
    "Mia reads *c-a-t*, then sees **car**. The **a** does not say *a* as in *cat*: the **r** after it changes it, and **ar** says one sound, the *ar* of *far*.\n\nA vowel followed by **r** often makes a new sound together with it. **ar** says *ar* (*car*), **or** says *or* (*corn*), and **er**, **ir** and **ur** all say the same sound, the *er* of *her* (*fern*, *bird*, *nurse*). Let's read these words and match them to pictures.",
    "米娅读了 *c-a-t*，又看到 **car**。这里的 **a** 不读 *cat* 里的 *a*：后面的 **r** 改变了它，**ar** 读一个音，就是 *far* 里的 *ar*。\n\n元音后面跟着 **r**，常常和它合起来发一个新的音。**ar** 读 *ar*（*car*），**or** 读 *or*（*corn*），**er**、**ir** 和 **ur** 读同一个音，就是 *her* 里的 *er*（*fern*、*bird*、*nurse*）。我们来读这些词，再给它们配图。",
  ),
  prerequisites: ["reading-words-with-silent-e"],
  points: [
    [
      "the-word-for-an-r-controlled-picture",
      t("The Word for a Picture", "图片对应的词"),
      t(
        "Look for a vowel with **r** right after it, and read the two letters as one sound. A picture of a **star**: *s-t-ar*, with **ar** as the *ar* of *far*, blends into **star**.\n\nRemember that **er**, **ir** and **ur** sound the same, so the word you choose must also look like the word you know: a **bird** is spelled with **ir**.\n\n> **Watch out.** The **r** comes after the vowel: *stra* has the letters the other way round and does not say *star*.",
        "找到后面紧跟 **r** 的元音，把两个字母读成一个音。看到星星 **star**：*s-t-ar*，**ar** 读 *far* 里的 *ar*，连起来就是 **star**。\n\n记住 **er**、**ir**、**ur** 读音相同，所以选的词还要和你认识的写法一样：鸟 **bird** 用 **ir** 拼。\n\n> **注意。** **r** 在元音后面：*stra* 把字母顺序写反了，读不成 *star*。",
      ),
    ],
    [
      "the-picture-for-an-r-controlled-word",
      t("The Picture for a Word", "词对应的图片"),
      t(
        "Now you see the word first. Take **fork**: find **or**, read it as the *or* of *for*—*f-or-k*—and pick the fork.\n\nRead the letters around the vowel too, since several pictures share **ar** or **or**.\n\n> **Watch out.** *corn* and *horn* differ only in their first letter, so check every letter before you choose.",
        "现在先看到词。拿 **fork** 来说，找到 **or**，读成 *for* 里的 *or*——*f-or-k*——再选叉子的图。\n\n元音前后的字母也要读，因为好几张图的词都有 **ar** 或 **or**。\n\n> **注意。** *corn* 和 *horn* 只差第一个字母，选之前每个字母都要核对。",
      ),
    ],
  ],
});

const spelling = teamSpelling(words, {
  id: "spelling-r-controlled-vowels",
  title: t("Spelling Words with R-Controlled Vowels", "拼写含 r 控制元音的词"),
  summary: t(
    "Writing words with **ar**, **or**, **er**, **ir** and **ur**: the vowel and its **r**, then the whole word.",
    "写出含 **ar**、**or**、**er**、**ir**、**ur** 的词：先写元音和它的 **r**，再写整个词。",
  ),
  intro: t(
    "Leo draws a **shark** and says it slowly: *sh-ar-k*. He hears *ar*, so he writes **a** and then **r**: **shark**.\n\nThe sound *ar* is spelled **ar**, and *or* is spelled **or**. The sound of *her* has three spellings, **er**, **ir** and **ur**, so for those words you also remember how each one looks: **fern**, **bird**, **nurse**. First we will fill in the vowel and its **r**, then we will spell the whole word.",
    "利奥画了一条鲨鱼 **shark**，慢慢地念：*sh-ar-k*。他听到 *ar*，就先写 **a** 再写 **r**：**shark**。\n\n*ar* 这个音拼作 **ar**，*or* 拼作 **or**。*her* 里的那个音有三种拼法，**er**、**ir** 和 **ur**，所以这些词还要记住各自的样子：**fern**、**bird**、**nurse**。我们先补上元音和它的 **r**，再拼写整个词。",
  ),
  prerequisites: ["reading-r-controlled-vowels", "spelling-words-with-silent-e"],
  points: [
    [
      "the-missing-vowel-and-r",
      t("The Missing Vowel and R", "缺少的元音和 r"),
      t(
        "Say the picture's word slowly and listen to the vowel in the two gaps. For a **horn** with **h _ _ n**, you hear *or*, so type **or**.\n\nWhere you hear the *er* of *her*, think of the word you have read: **girl** has **ir**, **church** has **ur**, **herd** has **er**.\n\n> **Watch out.** Type the vowel first and the **r** second; **ro** in the gap would spell *hron*.",
        "慢慢说出图片的词，听一听两个空格里的元音。看到号角 **horn** 和 **h _ _ n** 时，听到的是 *or*，所以键入 **or**。\n\n听到 *her* 里的 *er* 时，想想读过的词是怎么写的：**girl** 用 **ir**，**church** 用 **ur**，**herd** 用 **er**。\n\n> **注意。** 先键入元音，再键入 **r**；空格里填 **ro** 就成了 *hron*。",
      ),
    ],
    [
      "spelling-the-whole-r-controlled-word",
      t("Spelling the Whole Word", "拼写整个词"),
      t(
        "Now write the whole word yourself. For a picture of a **scarf**, say *s-c-ar-f* and write **ar** for the *ar* sound: **scarf**.\n\nRead back what you typed, letter by letter, to check the vowel and its **r**.\n\n> **Watch out.** Do not put the **r** before the vowel (*scraf*) or spell the sound with another vowel (*scorf*).",
        "现在自己写出整个词。看到围巾 **scarf** 时，念 *s-c-ar-f*，*ar* 音写成 **ar**：**scarf**。\n\n写完后一个字母一个字母地读一遍，核对元音和它的 **r**。\n\n> **注意。** 不要把 **r** 写在元音前面（*scraf*），也不要用别的元音拼这个音（*scorf*）。",
      ),
    ],
  ],
});

/** rControlledTopics are the phonics topics of words with an r-controlled vowel: reading, then spelling. */
export const rControlledTopics: readonly TopicDef[] = [reading, spelling];
