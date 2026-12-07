// Kindergarten: the course. A child who cannot read yet hears every question and option read aloud and answers by
// choosing a picture or a word, or by typing a letter, a number or a short word. One unit hears the sounds in words; the
// other meets books, print and words.

import { type CourseDef, t, YOUNG_PACE } from "@ga/content";

/** courseKindergarten is the English course of kindergarten. */
export const courseKindergarten: CourseDef = {
  id: "english-kindergarten",
  pace: YOUNG_PACE,
  title: t("English, Kindergarten", "英语：幼儿园"),
  description: t(
    "Kindergarten English for native speakers, with an adult nearby, before reading alone. Every question and option is read aloud. The child hears the sounds in words, from recordings and pictures: rhymes, syllables to clap, a first sound and the rest put together, the first and last sounds of a word, and a new word made by changing its first sound; and meets books and words: letters, words and sentences and the way a line is read, the cover, title, author and illustrator, stories, poems and books of facts, the question words, words for where a thing is, and words sorted into groups; and draws, then tells what they like, facts about a thing, and something that happened, in words typed, dictated or told to an adult. Each unit closes by listening to short stories or texts of facts read aloud and answering questions on them.",
    "面向母语学习者的幼儿园英语，在孩子能独立阅读之前使用，需要大人在旁陪伴。每道题和每个选项都会朗读。孩子借助录音和图片听出词里的声音：押韵、拍音节、把第一个音和其余部分合起来、一个词的第一个音和最后一个音，以及换掉第一个音变出新词；还认识书和词：字母、词和句子以及一行字的读法，封面、书名、作者和插画家，故事、诗和知识书，疑问词，表示位置的词，以及给词分组；还先画一画，再说说自己喜欢什么、一样东西的知识和一件发生过的事，可以自己打字、用语音输入，或者说给大人听。每个单元最后都听朗读的小故事或知识短文，并回答问题。",
  ),
  group: t("English", "英语"),
  units: [
    {
      title: t("Sounds in Words", "词里的声音"),
      modules: [
        { title: t("Rhymes and Syllables", "押韵和音节"), topics: ["hearing-rhymes", "hearing-syllables"] },
        {
          title: t("Sounds in a Word", "词中的音"),
          topics: ["onset-and-rime", "isolating-sounds-in-words", "changing-a-sound-to-make-a-word"],
        },
      ],
      reading: ["kindergarten-stories"],
    },
    {
      title: t("Books and Words", "书和词"),
      modules: [
        { title: t("Print and Books", "文字和书"), topics: ["concepts-of-print", "parts-of-a-book", "storybook-or-poem"] },
        { title: t("Words", "词语"), topics: ["question-words", "common-prepositions", "sorting-words-into-groups"] },
        {
          title: t("Drawing and Telling", "画一画，说一说"),
          topics: ["drawing-and-telling-an-opinion", "drawing-and-telling-facts", "drawing-and-telling-what-happened"],
        },
      ],
      reading: ["kindergarten-facts"],
    },
  ],
  reading: ["kindergarten-stories", "kindergarten-facts"],
};
