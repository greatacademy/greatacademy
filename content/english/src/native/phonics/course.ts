// Phonics: the course of kindergarten to grade 2. It starts with the side of phonics a child can practice from print
// and pictures: letters, then reading and spelling short-vowel words and words with digraphs, consonant blends, a silent
// e and vowel teams, sight words, and short sentences made of them. Each unit of words also has the child hear them, from
// recordings, and has the child read them aloud, heard by a speech service.

import { type CourseDef, t, YOUNG_PACE } from "@ga/content";

/** coursePhonics is the phonics course of kindergarten to grade 2. */
export const coursePhonics: CourseDef = {
  id: "english-phonics",
  pace: YOUNG_PACE,
  title: t("Phonics, Kindergarten to Grade 2", "自然拼读：幼儿园到二年级"),
  description: t(
    "The first steps of reading for young children, with an adult nearby: capital and small letters, ABC order and the first and last letters of words; then reading and spelling, matched to pictures, three-letter words with short vowels, words with the digraphs *sh*, *ch*, *th* and *ck*, words with consonant blends such as *frog* and *nest*, words with a silent e such as *cake* and *kite*, and words with vowel teams such as *feet*, *rain* and *boat*; words with r-controlled vowels such as *car*, *corn*, *bird* and *nurse*, and words with the vowel teams of *moon*, *book*, *house*, *cow*, *coin*, *boy*, *saw* and *pie*; the soft *c* of *city* and soft *g* of *gem*; words with endings such as *hopping*, *baked* and *cried*, read and spelled; two-syllable words such as *basket*, and words with *un-*, *re-*, *-ful*, *-less*, *-ly* and *-er*; common sight words such as *said* and *was*, in short sentences; and last, short sentences made only of what was taught. Each unit of words also has the child listen: to a word, to find its picture, and to the vowel, digraph or blend in it, or a silent e or vowel team from the short vowel it changes; to blend sounds heard one by one into a word and count the sounds of a word; to tell a long vowel from a short one; and read its words aloud, heard by a speech service where one is set up, as the short sentences are at the end. Every picture is drawn for this course.",
    "面向幼儿的阅读第一步，需要大人在旁陪伴：大写和小写字母、字母表顺序、词的首字母和尾字母；然后借助图片读和拼写带短元音的三字母词、含二合字母 *sh*、*ch*、*th*、*ck* 的词、*frog*、*nest* 这样含辅音连缀的词、*cake*、*kite* 这样含不发音 e 的词，以及 *feet*、*rain*、*boat* 这样含元音组合的词；*car*、*corn*、*bird*、*nurse* 这样含 r 控制元音的词，以及含 *moon*、*book*、*house*、*cow*、*coin*、*boy*、*saw*、*pie* 中元音组合的词；*city* 里的软音 *c* 和 *gem* 里的软音 *g*；读和拼写 *hopping*、*baked*、*cried* 这样带词尾的词；*basket* 这样的双音节词，以及带 *un-*、*re-*、*-ful*、*-less*、*-ly*、*-er* 的词；在短句里读写 *said*、*was* 这类常见词；最后是只用学过的内容组成的短句。每个词汇单元还有听力练习：听一个词找出它的图片，听出词里的元音、二合字母或辅音连缀，或分辨不发音的 e、元音组合和它所改变的短元音；把一个一个听到的音合成词，数出一个词有几个音；分辨长元音和短元音；还要大声读出这些词，在配置了语音服务时由它听取，最后的短句也是如此。所有图片都是为本课程绘制的。",
  ),
  group: t("English", "英语"),
  units: [
    {
      title: t("Letters", "字母"),
      modules: [
        { title: t("Letters and Their Order", "字母及其顺序"), topics: ["capital-and-small-letters", "alphabetical-order"] },
        { title: t("Letters in Words", "词中的字母"), topics: ["first-and-last-letters"] },
      ],
    },
    {
      title: t("Short Vowels", "短元音"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-short-vowel-words"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-short-vowel-words"] },
        { title: t("Listening", "听力"), topics: ["hearing-short-vowel-words"] },
        { title: t("Speaking", "口语"), topics: ["saying-short-vowel-words"] },
      ],
    },
    {
      title: t("Digraphs", "二合字母"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-words-with-digraphs"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-words-with-digraphs"] },
        { title: t("Listening", "听力"), topics: ["hearing-words-with-digraphs"] },
        { title: t("Speaking", "口语"), topics: ["saying-words-with-digraphs"] },
      ],
    },
    {
      title: t("Blends", "辅音连缀"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-words-with-blends"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-words-with-blends"] },
        { title: t("Listening", "听力"), topics: ["blending-and-segmenting-sounds", "hearing-words-with-blends"] },
        { title: t("Speaking", "口语"), topics: ["saying-words-with-blends"] },
      ],
    },
    {
      title: t("Silent E", "不发音的 e"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-words-with-silent-e"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-words-with-silent-e"] },
        { title: t("Listening", "听力"), topics: ["hearing-words-with-silent-e", "long-or-short-vowel"] },
        { title: t("Speaking", "口语"), topics: ["saying-words-with-silent-e"] },
      ],
    },
    {
      title: t("Vowel Teams", "元音组合"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-words-with-vowel-teams"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-words-with-vowel-teams"] },
        { title: t("Listening", "听力"), topics: ["hearing-words-with-vowel-teams"] },
        { title: t("Speaking", "口语"), topics: ["saying-words-with-vowel-teams"] },
      ],
    },
    {
      title: t("R-Controlled Vowels", "r 控制的元音"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-r-controlled-vowels"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-r-controlled-vowels"] },
      ],
    },
    {
      title: t("More Vowel Teams", "更多元音组合"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-more-vowel-teams"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-more-vowel-teams"] },
      ],
    },
    {
      title: t("Soft C and G", "软音 c 和 g"),
      modules: [{ title: t("Reading", "阅读"), topics: ["soft-c-and-g"] }],
    },
    {
      title: t("Endings", "词尾"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-words-with-endings"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-words-with-endings"] },
      ],
    },
    {
      title: t("Longer Words", "更长的词"),
      modules: [{ title: t("Reading", "阅读"), topics: ["reading-two-syllable-words", "reading-words-with-suffixes"] }],
    },
    {
      title: t("Sight Words", "常见词"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-sight-words"] },
        { title: t("Spelling", "拼写"), topics: ["spelling-sight-words"] },
      ],
    },
    {
      title: t("Short Sentences", "短句"),
      modules: [
        { title: t("Reading", "阅读"), topics: ["reading-decodable-sentences"] },
        { title: t("Writing", "写作"), topics: ["writing-decodable-sentences"] },
        { title: t("Speaking", "口语"), topics: ["saying-decodable-sentences"] },
      ],
    },
  ],
};
