// Kindergarten: books and words before reading them alone (CCSS RF.K.1, RL.K.5 and 6, RI.K.5 and 6, L.K.1 and 5).
// Letters, words and sentences on a page and the way they are read; the parts of a book and who made it; stories, poems
// and books of facts; question words; words for where a thing is; and sorting words into groups. Every question and
// option is read aloud by the device, so a child who cannot read yet hears them.

import { type TopicDef, t } from "@ga/content";
import type { ChoiceItem } from "@ga/subject-english";
import { choose, type Label, label, topic, type } from "../grade-5/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

/** SENTENCES are short sentences a child hears read aloud, each with its words counted. */
const SENTENCES = `
The dog ran.
I see a cat.
We like to play.
The sun is hot.
Mom has a red hat.
A big fish can swim.
I can jump up.
The frog sat on a log.
My cat is black.
We go to school.
Dad can make a cake.
The bird is in the tree.
I like my blue bike.
It is a rainy day.
The baby is sleeping.
Look at the moon.
She has a little dog.
We play in the park.
The bus is yellow.
He can run fast.
I love my mom.
The duck is in the pond.
Ben has two apples.
It is time for bed.
`
  .trim()
  .split("\n")
  .map((s) => s.trim());

const wordsOf = (s: string) => s.replace(/[.!?]/gu, "").split(" ");

/** wholeSentence are the items of a sentence among its longest word and the first letter of that word, with nothing shown above them. */
const wholeSentence: readonly ChoiceItem[] = SENTENCES.map((s) => {
  const word = wordsOf(s).reduce((a, b) => (b.length > a.length ? b : a), "");
  return ["", s, [word.toLowerCase(), word[0]?.toLowerCase() ?? ""]];
});

/** firstWord lines: a sentence, its first word, its last word, a word from its middle. */
const firstWord = SENTENCES.map((s) => {
  const w = wordsOf(s);
  return `${s}|${w[0]}|${w.at(-1)}|${w[Math.floor(w.length / 2)]}`;
}).join("\n");

const NUMBERS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight"];

const conceptsOfPrint = topic("reading", {
  id: "concepts-of-print",
  title: ["Letters, Words and Sentences", "字母、词和句子"],
  summary: ["Tell letters, words and sentences apart, and read from left to right.", "分清字母、词和句子，并从左往右读。"],
  intro: [
    "Look at a page of a book. The little marks are **letters**. Letters stand together to make a **word**, and between two words there is a space. Words stand in a row to make a **sentence**, which starts with a big letter and ends with a dot. We read the row from left to right.",
    "看一页书。上面小小的符号是**字母**。几个字母站在一起组成一个**词**，两个词之间有空格。很多词排成一行组成一个**句子**，句子用大写字母开头，用一个点结尾。我们从左往右读这一行。",
  ],
  after: [],
  xp: 8,
  points: [
    choose(
      "which-one-is-a-sentence",
      ["Which One Is a Sentence", "哪一个是句子"],
      [
        "A **letter** is one mark, like *d*. A **word** is letters together, like *dog*. A **sentence** is words together that tell a whole idea, like *The dog ran.*: it starts with a big letter and ends with a dot.\n\n> **Watch out.** One word is not a sentence, even a long one. Look for several words with spaces and a dot at the end.",
        "**字母**是一个符号，比如 *d*。**词**是几个字母在一起，比如 *dog*。**句子**是几个词在一起，说出一个完整的意思，比如 *The dog ran.*：它用大写字母开头，用一个点结尾。\n\n> **注意。** 一个词不是句子，再长也不是。要找有好几个词、词之间有空格、最后有一个点的那一个。",
      ],
      ["Which one is a whole sentence?", "哪一个是完整的句子？"],
      wholeSentence,
      (right) => [
        `**${right}** is a sentence: it has several words with spaces between them, starts with a big letter and ends with a dot.\n\n**Check.** Count its words: ${wordsOf(right).length}. A word or a letter alone cannot tell a whole idea.`,
        `**${right}** 是句子：它有好几个词，词之间有空格，用大写字母开头，用一个点结尾。\n\n**检验。** 数一数它的词：${wordsOf(right).length} 个。单独一个词或一个字母说不出完整的意思。`,
      ],
      [
        [
          "*{wrong}* is one word: its letters stand together with no space and no dot at the end.",
          "*{wrong}* 是一个词：它的字母挨在一起，中间没有空格，最后也没有点。",
        ],
        ["*{wrong}* is one letter, the smallest mark on the page.", "*{wrong}* 是一个字母，是书页上最小的符号。"],
      ],
    ),
    choose(
      "the-word-we-read-first",
      ["The Word We Read First", "先读哪个词"],
      [
        "In English we read a sentence from **left to right**: start at the left, the side of the big first letter, and move along the row. In *The dog ran.*, we read *The* first.\n\n> **Watch out.** Do not start at the dot. The dot is at the right end, where the sentence stops.",
        "英语的句子要**从左往右**读：从左边开始，也就是大写首字母的那一边，沿着这一行往后读。在 *The dog ran.* 里，我们先读 *The*。\n\n> **注意。** 不要从那个点开始读。点在右边的末尾，是句子结束的地方。",
      ],
      ["Which word do we read first?", "我们先读哪个词？"],
      firstWord,
      (right, shown) => [
        `We read **${right}** first: it is on the far left and starts with a big letter.\n\n**Check.** Run your finger under *${shown}* from left to right: **${right}** is the first word it touches.`,
        `我们先读 **${right}**：它在最左边，用大写字母开头。\n\n**检验。** 用手指从左往右划过 *${shown}*：手指碰到的第一个词就是 **${right}**。`,
      ],
      [
        [
          "*{wrong}* is the last word, next to the dot: that is where we stop, not where we start.",
          "*{wrong}* 是最后一个词，挨着那个点：那是结束的地方，不是开始的地方。",
        ],
        ["*{wrong}* is in the middle. Go back to the left end of the row.", "*{wrong}* 在中间。回到这一行最左边。"],
      ],
    ),
    type(
      "count-the-words",
      ["Count the Words", "数一数有几个词"],
      [
        "Point to each word of the sentence as you say it, and count: *I(1) see(2) a(3) cat(4).* The spaces show where one word ends and the next begins. Type the number.\n\n> **Watch out.** Small words like *a* and *I* are words too. Count every one.",
        "一边说句子，一边指着每个词数：*I(1) see(2) a(3) cat(4).* 空格告诉你一个词在哪里结束、下一个词从哪里开始。写出数字。\n\n> **注意。** *a*、*I* 这样的小词也是词，每一个都要数。",
      ],
      ["How many words are in this sentence? Type the number.", "这个句子有几个词？写出数字。"],
      SENTENCES.map((s) => {
        const n = wordsOf(s).length;
        return { shown: s, accepted: [String(n), NUMBERS[n] ?? ""], wrong: [String(n - 1), String(n + 1)] };
      }),
      (right, shown) => [
        `*${shown}* has **${right}** words: ${wordsOf(shown)
          .map((w, i) => `${w}(${i + 1})`)
          .join(" ")}.\n\n**Check.** Count the spaces and add one: ${Number(right) - 1} spaces make ${right} words.`,
        `*${shown}* 有 **${right}** 个词：${wordsOf(shown)
          .map((w, i) => `${w}(${i + 1})`)
          .join(" ")}。\n\n**检验。** 数一数空格再加一：${Number(right) - 1} 个空格，就是 ${right} 个词。`,
      ],
      (wrong, right) =>
        Number(wrong) < Number(right)
          ? t(
              "One word was missed. Point to every word, the small ones too, and count again.",
              "漏数了一个词。每个词都要指到，小词也算，再数一遍。",
            )
          : t("That is one too many. The dot at the end is not a word.", "多数了一个。末尾的点不是词。"),
    ),
  ],
});

const BOOKS = [
  "The Big Dog",
  "Rain Day",
  "My Red Bike",
  "Five Little Ducks",
  "The Lost Hat",
  "A Day at the Farm",
  "Pip the Pup",
  "The Sleepy Bear",
];
const NAMES = ["Ana", "Ben", "Kim", "Leo", "Mia", "Sam", "Lily", "Max"];

/** bookLines makes the questions of who made a book and what its parts are. */
const bookLines = BOOKS.flatMap((book, i) => {
  const a = NAMES[i] ?? "";
  const b = NAMES[(i + 3) % NAMES.length] ?? "";
  return [
    `${a} wrote the words of *${book}*. Who is ${a}?|the author`,
    `${b} drew the pictures in *${book}*. Who is ${b}?|the illustrator`,
    `*${book}* is the name on the front of the book. What is *${book}*?|the title`,
  ];
}).join("\n");

const BOOK_PARTS: Readonly<Record<string, Label>> = {
  "the author": L(
    "作者",
    "The **author** writes the words of a book.",
    "**作者**写出书里的文字。",
    "*{wrong}* writes the words, but this one did something else, or is not a person.",
    "*{wrong}* 是写文字的人，但这里说的人做的是别的事，或者根本不是人。",
  ),
  "the illustrator": L(
    "插画家",
    "The **illustrator** draws the pictures of a book.",
    "**插画家**画出书里的图画。",
    "*{wrong}* draws the pictures, but this one did something else, or is not a person.",
    "*{wrong}* 是画图的人，但这里说的人做的是别的事，或者根本不是人。",
  ),
  "the title": L(
    "书名",
    "The **title** is the name of the book, on its front cover.",
    "**书名**是书的名字，写在封面上。",
    "*{wrong}* is the name of a book, but here the question is about a person.",
    "*{wrong}* 是书的名字，但这里问的是一个人。",
  ),
};

const partsOfABook = topic("reading", {
  id: "parts-of-a-book",
  title: ["Parts of a Book", "书的各个部分"],
  summary: ["Name the front cover and the title, the author and the illustrator.", "认识封面和书名、作者和插画家。"],
  intro: [
    "Pick up a book and look at its **front cover**. The big words there are the **title**, the name of the book. Under it are the names of the **author**, who wrote the words, and the **illustrator**, who drew the pictures.",
    "拿起一本书，看看它的**封面**。上面的大字是**书名**，也就是书的名字。下面是**作者**和**插画家**的名字：作者写文字，插画家画图画。",
  ],
  after: ["concepts-of-print"],
  xp: 8,
  points: [
    label(
      "who-made-the-book",
      ["Who Made the Book", "谁做了这本书"],
      [
        "Listen to what each one did. Writing the words makes someone the **author**; drawing the pictures makes someone the **illustrator**. The book's own name is its **title**.\n\n> **Watch out.** The author and the illustrator are people; the title is not a person, it is a name for the book.",
        "听一听每一个做了什么。写文字的人是**作者**；画图画的人是**插画家**。书自己的名字是**书名**。\n\n> **注意。** 作者和插画家是人；书名不是人，是这本书的名字。",
      ],
      ["Who or what is it?", "这是谁，或者这是什么？"],
      bookLines,
      BOOK_PARTS,
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** Find the action in *${shown.split(".")[0]}.*: it matches what ${right} does.`,
        `是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 找到这句话里做的事：它正是${entry.zh}做的事。`,
      ],
    ),
  ],
});

const KINDS: Readonly<Record<string, Label>> = {
  "a story": L(
    "故事",
    "A **story** tells what happens to someone, one thing after another.",
    "**故事**讲某个人或动物身上发生的事，一件接一件。",
    "*{wrong}* tells what happens to someone. This text does something else.",
    "*{wrong}* 讲某人身上发生的事，这段文字做的是别的事。",
  ),
  "a poem": L(
    "诗",
    "A **poem** is written in short lines, often with words that rhyme and a beat you can clap.",
    "**诗**写成短短的一行一行，常有押韵的词和可以拍出来的节奏。",
    "*{wrong}* has short lines and rhymes; this text does not.",
    "*{wrong}* 有短短的诗行和押韵，这段文字没有。",
  ),
  "a book of facts": L(
    "知识书",
    "A **book of facts** tells true things about the world, such as what an animal eats.",
    "**知识书**讲关于世界的真实知识，比如某种动物吃什么。",
    "*{wrong}* tells true things about the world, not what happens to a character.",
    "*{wrong}* 讲关于世界的真实知识，不讲某个角色身上发生的事。",
  ),
};

const kindLines = `
Pip the pup lost his ball. He looked under the bed. Then he found it in the yard!|a story
The cat sat on a mat. / It had a hat. / It was fat, / and that was that!|a poem
Bees make honey. They live in a hive. A bee has six legs.|a book of facts
One day, Kim saw a big box. She opened it. A kitten jumped out!|a story
Rain, rain, on the ground, / pitter-patter, what a sound!|a poem
Frogs live near ponds. They eat bugs. Baby frogs are called tadpoles.|a book of facts
Ben wanted to fly a kite. The wind was too slow. At last, a big wind came, and up it went!|a story
Little star up in the sky, / shining bright, so very high.|a poem
The sun is a star. It gives us light. It is very hot.|a book of facts
Mia made a cake for Dad. She dropped it! Dad laughed and they ate it anyway.|a story
Snow is white, / snow is light, / snow falls softly / in the night.|a poem
Cows give us milk. They eat grass. A baby cow is a calf.|a book of facts
The little duck could not swim. Mom duck helped him. Soon he swam all the way across the pond.|a story
I like my shoes, / red and blue. / I like my hat, / and my coat too.|a poem
Trees grow from seeds. Their leaves are green. Birds make nests in trees.|a book of facts
A bear woke up hungry. He went to find honey. The bees chased him home!|a story
Hop, hop, hop, / the bunny will not stop. / Up and down, / all over town.|a poem
Fish live in water. They breathe with gills. Some fish are very small.|a book of facts
Sam lost his hat at the park. His friend Leo found it in a tree. They laughed and went home.|a story
Ten little toes, / one little nose, / that is how / my body goes.|a poem
Ants are tiny bugs. They live in groups. They can carry big crumbs.|a book of facts
The moon came out. Owl said hello to it. Then Owl flew off to find his friends.|a story
Wiggle, wiggle, little worm, / turn and turn and turn and squirm.|a poem
Rain comes from clouds. Plants need rain to grow. Rain makes puddles.|a book of facts
`;

const storybookOrPoem = topic("reading", {
  id: "storybook-or-poem",
  title: ["A Story, a Poem or a Book of Facts", "故事、诗还是知识书"],
  summary: ["Tell a story from a poem and from a book of facts.", "分清故事、诗和知识书。"],
  intro: [
    "Some books tell a **story**: *Pip the pup lost his ball…* Some are **poems**, with short lines that rhyme: *The cat sat on a mat…* And some are **books of facts**, about real things: *Bees make honey.* Let's tell them apart.",
    "有的书讲**故事**：*Pip the pup lost his ball…* 有的是**诗**，一行行短短的、押着韵：*The cat sat on a mat…* 还有的是**知识书**，讲真实的东西：*Bees make honey.* 我们来分一分。",
  ],
  after: ["parts-of-a-book"],
  xp: 8,
  points: [
    label(
      "what-kind-of-text",
      ["What Kind of Text", "是哪一种文字"],
      [
        "Ask three questions. Does something happen to someone, one thing after another? A **story**. Are there short lines that rhyme, marked here by */*? A **poem**. Does it tell true things about the world? A **book of facts**.\n\n> **Watch out.** A book of facts can be about animals too. If nothing happens to one animal, it is facts, not a story.",
        "问三个问题。是不是讲某人身上一件接一件发生的事？是**故事**。是不是有押韵的短行（这里用 */* 分开）？是**诗**。是不是讲关于世界的真实知识？是**知识书**。\n\n> **注意。** 知识书也可以讲动物。如果没有发生在某一只动物身上的事，那就是知识书，不是故事。",
      ],
      ["Listen. Is this a story, a poem or a book of facts?", "听一听。这是故事、诗，还是知识书？"],
      kindLines,
      KINDS,
      (right, _shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** Ask the question for ${right} once more: the text answers *yes*, and *no* to the other two.`,
        `这是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 再问一遍${entry.zh}的那个问题：这段文字的回答是“是”，另外两个问题的回答都是“不是”。`,
      ],
    ),
  ],
});

const QUESTION_WORDS: Readonly<Record<string, Label>> = {
  Who: L(
    "谁",
    "**Who** asks about a person or an animal.",
    "**Who** 问的是人或动物。",
    "*{wrong}* asks about a person or an animal, but the answer here is not one.",
    "*{wrong}* 问的是人或动物，但这里的回答不是。",
  ),
  Where: L(
    "哪里",
    "**Where** asks about a place.",
    "**Where** 问的是地方。",
    "*{wrong}* asks about a place, but the answer here is not a place.",
    "*{wrong}* 问的是地方，但这里的回答不是地方。",
  ),
  When: L(
    "什么时候",
    "**When** asks about a time.",
    "**When** 问的是时间。",
    "*{wrong}* asks about a time, but the answer here is not a time.",
    "*{wrong}* 问的是时间，但这里的回答不是时间。",
  ),
  What: L(
    "什么",
    "**What** asks about a thing.",
    "**What** 问的是东西。",
    "*{wrong}* asks about a thing, but the answer here is not a thing.",
    "*{wrong}* 问的是东西，但这里的回答不是东西。",
  ),
  Why: L(
    "为什么",
    "**Why** asks for a reason, and the answer often has *because*.",
    "**Why** 问的是原因，回答里常有 *because*。",
    "*{wrong}* asks for a reason, but the answer here gives no reason.",
    "*{wrong}* 问的是原因，但这里的回答没有说原因。",
  ),
  How: L(
    "怎样",
    "**How** asks about the way something is done.",
    "**How** 问的是做事的方式。",
    "*{wrong}* asks about the way something is done, but the answer here is not a way.",
    "*{wrong}* 问的是做事的方式，但这里的回答不是方式。",
  ),
};

const questionLines = `
___ is at the door? It is Grandma.|Who|Where|When
___ is your hat? It is on the bed.|Where|What|Who
___ do we eat lunch? At twelve o'clock.|When|Where|What
___ is in the box? A toy car.|What|Who|When
___ are you sad? Because I lost my ball.|Why|Where|How
___ do you go to school? By bus.|How|When|Who
___ is your teacher? Ms. Lee.|Who|What|Why
___ do the ducks swim? In the pond.|Where|When|What
___ is your birthday? In May.|When|Who|Where
___ is that sound? It is the rain.|What|Why|Who
___ is the baby crying? Because she is hungry.|Why|When|What
___ do you make a cake? You mix and bake.|How|Who|Where
___ has my pencil? Ben has it.|Who|What|How
___ do the birds sleep? In a nest.|Where|Why|Who
___ does the party start? After school.|When|How|Where
___ do you have in your bag? An apple.|What|Where|When
___ are you smiling? Because it is my birthday.|Why|Who|Where
___ do you say hello in Chinese? You say nǐ hǎo.|How|What|When
___ can help me? The doctor can.|Who|Why|When
___ is the park? Next to the school.|Where|How|What
___ do we go to bed? At night.|When|What|Who
___ color is the sky? Blue.|What|Where|Why
___ is the dog wet? Because it ran in the rain.|Why|How|Where
___ does a frog move? It hops.|How|When|Who
`;

const questionWords = topic("grammar", {
  id: "question-words",
  title: ["Question Words", "疑问词"],
  summary: ["Choose who, what, where, when, why or how to ask a question.", "选用 who、what、where、when、why 或 how 来提问。"],
  intro: [
    "Questions start with special words. **Who** is at the door? Grandma! **Where** is my hat? On the bed! Each question word asks for a different kind of answer: a person, a thing, a place, a time, a reason or a way.",
    "问题常用特别的词开头。**Who** is at the door? 奶奶！**Where** is my hat? 在床上！每个疑问词要的回答都不一样：一个人、一样东西、一个地方、一个时间、一个原因或一种方式。",
  ],
  after: [],
  xp: 8,
  points: [
    label(
      "choose-the-question-word",
      ["Choose the Question Word", "选择疑问词"],
      [
        "Listen to the answer first, then pick the word that asks for it: a person → **who**, a thing → **what**, a place → **where**, a time → **when**, a reason with *because* → **why**, a way → **how**.\n\n> **Watch out.** Every question word fits at the start of a question; only one fits the **answer** that comes after it.",
        "先听回答，再选出问这个回答的词：人 → **who**，东西 → **what**，地方 → **where**，时间 → **when**，带 *because* 的原因 → **why**，方式 → **how**。\n\n> **注意。** 每个疑问词都能放在问题开头，但只有一个和后面的**回答**对得上。",
      ],
      ["Which word starts the question?", "哪个词放在问题开头？"],
      questionLines,
      QUESTION_WORDS,
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** Read the whole question with it: *${shown.replace("___", right)}* The answer fits.`,
        `是 **${right}**。${entry.why[1]}\n\n**检验。** 把它放进去读一遍：*${shown.replace("___", right)}* 回答对得上。`,
      ],
    ),
  ],
});

const PLACES: Readonly<Record<string, Label>> = {
  in: L(
    "在……里面",
    "**In** means inside something.",
    "**In** 表示在某个东西里面。",
    "*{wrong}* means inside something, but the clue says otherwise.",
    "*{wrong}* 表示在里面，但线索说的不是这样。",
  ),
  on: L(
    "在……上面",
    "**On** means on top of something, touching it.",
    "**On** 表示在某个东西上面，并且挨着它。",
    "*{wrong}* means on top and touching, but the clue says otherwise.",
    "*{wrong}* 表示在上面并挨着，但线索说的不是这样。",
  ),
  under: L(
    "在……下面",
    "**Under** means below something.",
    "**Under** 表示在某个东西下面。",
    "*{wrong}* means below something, but the clue says otherwise.",
    "*{wrong}* 表示在下面，但线索说的不是这样。",
  ),
  behind: L(
    "在……后面",
    "**Behind** means at the back of something.",
    "**Behind** 表示在某个东西后面。",
    "*{wrong}* means at the back, but the clue says otherwise.",
    "*{wrong}* 表示在后面，但线索说的不是这样。",
  ),
  "next to": L(
    "在……旁边",
    "**Next to** means beside something.",
    "**Next to** 表示在某个东西旁边。",
    "*{wrong}* means beside, but the clue says otherwise.",
    "*{wrong}* 表示在旁边，但线索说的不是这样。",
  ),
  "in front of": L(
    "在……前面",
    "**In front of** means before something, where you can see it first.",
    "**In front of** 表示在某个东西前面，你先看到的那一边。",
    "*{wrong}* means before something, but the clue says otherwise.",
    "*{wrong}* 表示在前面，但线索说的不是这样。",
  ),
};

const placeLines = `
The cat is ___ the box. You can only see it if you open the box.|in|on|under
The ball is ___ the bed. It rolled down below it.|under|on|in
The cup is ___ the table. It sits on top of it.|on|under|behind
The dog is ___ the tree. You cannot see it from the front.|behind|in front of|on
Kim sits ___ Ben. They are side by side.|next to|behind|under
The car is ___ the house. You see it first when you look at the house.|in front of|behind|in
The fish swim ___ the water. The water is all around them.|in|on|next to
The bird sits ___ the roof. It stands on top of it.|on|in|under
The shoes are ___ the chair. They are below it.|under|on|next to
The boy hides ___ the door. He is at its back.|behind|in front of|in
The lamp is ___ the bed. It is right beside it.|next to|under|in
The teacher stands ___ the class. Everyone can see her.|in front of|behind|under
The milk is ___ the fridge. It is cold inside.|in|on|behind
The hat is ___ his head. It sits on top.|on|in|under
The cat sleeps ___ the table. It is below it, out of the sun.|under|on|in front of
The bike is ___ the shed. It is at the back, out of sight.|behind|next to|on
My bag is ___ my desk. They are side by side.|next to|in|on
The kids line up ___ the bus. They wait before its door.|in front of|under|in
The toys are ___ the toy box. The lid is shut.|in|under|next to
The book is ___ the shelf. It stands on top of it.|on|behind|in
The frog jumps ___ the log. It hides below it.|under|on|next to
The moon is ___ the cloud. The cloud hides it.|behind|in front of|on
Mom sits ___ me on the bus. She is right beside me.|next to|under|in
The snowman stands ___ our house. We see it from the window first.|in front of|in|under
`;

const commonPrepositions = topic("grammar", {
  id: "common-prepositions",
  title: ["Where Is It?", "它在哪里？"],
  summary: ["Use in, on, under, behind, next to and in front of.", "会用 in、on、under、behind、next to 和 in front of。"],
  intro: [
    "Where is the cat? It is **in** the box, **on** the box, **under** the box, **behind** the box, **next to** the box or **in front of** the box. These little words tell where a thing is. Hide a toy and try them!",
    "猫在哪里？它可能在盒子**里面**（in）、**上面**（on）、**下面**（under）、**后面**（behind）、**旁边**（next to）或**前面**（in front of）。这些小词告诉我们东西在哪里。把一个玩具藏起来试一试！",
  ],
  after: ["question-words"],
  xp: 8,
  points: [
    label(
      "the-word-for-where",
      ["The Word for Where", "表示位置的词"],
      [
        "Listen to the clue after the sentence; it says where the thing really is. Inside → **in**, on top → **on**, below → **under**, at the back → **behind**, beside → **next to**, before → **in front of**.\n\n> **Watch out.** *On* and *under* are opposites, and so are *behind* and *in front of*. Listen to the clue to choose.",
        "听句子后面的线索，它说出东西真正在哪里。里面 → **in**，上面 → **on**，下面 → **under**，后面 → **behind**，旁边 → **next to**，前面 → **in front of**。\n\n> **注意。** *on* 和 *under* 意思相反，*behind* 和 *in front of* 也相反。要听线索来选。",
      ],
      ["Which word fits?", "哪个词合适？"],
      placeLines,
      PLACES,
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** Read it with the word: *${shown.replace("___", right)}* The clue and the word say the same place.`,
        `是 **${right}**。${entry.why[1]}\n\n**检验。** 把这个词放进去读：*${shown.replace("___", right)}* 线索和这个词说的是同一个位置。`,
      ],
    ),
  ],
});

const GROUPS: Readonly<Record<string, Label>> = {
  "an animal": L(
    "动物",
    "An **animal** is alive and can move by itself.",
    "**动物**是活的，能自己动。",
    "*{wrong}* is the group of living things that move by themselves.",
    "*{wrong}* 是能自己动的活物那一组。",
  ),
  "a food": L(
    "食物",
    "A **food** is something we eat.",
    "**食物**是我们吃的东西。",
    "*{wrong}* is the group of things we eat.",
    "*{wrong}* 是我们吃的东西那一组。",
  ),
  "a color": L(
    "颜色",
    "A **color** is how something looks, like red or blue.",
    "**颜色**是东西看上去的样子，比如红色或蓝色。",
    "*{wrong}* is the group of words like red and blue.",
    "*{wrong}* 是 red、blue 这类词那一组。",
  ),
  "a thing to wear": L(
    "穿戴的东西",
    "A **thing to wear** goes on your body, like a hat or socks.",
    "**穿戴的东西**是穿戴在身上的，比如帽子或袜子。",
    "*{wrong}* is the group of things that go on your body.",
    "*{wrong}* 是穿戴在身上的东西那一组。",
  ),
  "a way to travel": L(
    "交通工具",
    "A **way to travel** takes people from place to place, like a bus.",
    "**交通工具**把人从一个地方带到另一个地方，比如公共汽车。",
    "*{wrong}* is the group of things that carry people from place to place.",
    "*{wrong}* 是把人从一处带到另一处的东西那一组。",
  ),
  "a shape": L(
    "形状",
    "A **shape** is the outline of something, like a circle.",
    "**形状**是东西的轮廓，比如圆形。",
    "*{wrong}* is the group of words like circle and square.",
    "*{wrong}* 是 circle、square 这类词那一组。",
  ),
};

const groupLines = `
dog|an animal|a food|a color
banana|a food|an animal|a thing to wear
red|a color|a shape|a food
hat|a thing to wear|a food|a way to travel
bus|a way to travel|an animal|a shape
circle|a shape|a color|a thing to wear
cow|an animal|a way to travel|a food
bread|a food|a color|an animal
blue|a color|a thing to wear|a shape
sock|a thing to wear|a shape|an animal
train|a way to travel|a food|a color
square|a shape|a way to travel|a thing to wear
duck|an animal|a shape|a thing to wear
apple|a food|a way to travel|a shape
green|a color|an animal|a way to travel
coat|a thing to wear|a color|a food
boat|a way to travel|a thing to wear|an animal
triangle|a shape|a food|a color
horse|an animal|a color|a food
cheese|a food|a shape|a way to travel
yellow|a color|a food|a thing to wear
shoe|a thing to wear|an animal|a shape
plane|a way to travel|a shape|a color
star|a shape|an animal|a food
`;

const sortingWords = topic("vocabulary", {
  id: "sorting-words-into-groups",
  title: ["Sorting Words into Groups", "把词分组"],
  summary: [
    "Put a word in its group: animals, foods, colors, clothes, ways to travel and shapes.",
    "把词放进它的组：动物、食物、颜色、衣物、交通工具和形状。",
  ],
  intro: [
    "A dog, a cat and a cow are all **animals**. An apple, bread and cheese are all **foods**. Words go together in groups, like toys in boxes. Which box does each word go in?",
    "狗、猫和牛都是**动物**。苹果、面包和奶酪都是**食物**。词可以分组，就像玩具放进不同的盒子。每个词该放进哪个盒子呢？",
  ],
  after: [],
  xp: 8,
  points: [
    label(
      "which-group",
      ["Which Group", "属于哪一组"],
      [
        "Think about what the word is. Can it move by itself? An **animal**. Do we eat it? A **food**. Does it go on your body? A **thing to wear**. Does it carry people? A **way to travel**.\n\n> **Watch out.** Some words name more than one thing: *star* here means the shape ☆, not the star in the sky.",
        "想一想这个词是什么。能自己动吗？是**动物**。我们吃它吗？是**食物**。穿戴在身上吗？是**穿戴的东西**。能载人吗？是**交通工具**。\n\n> **注意。** 有的词能指好几样东西：这里的 *star* 指形状 ☆，不是天上的星星。",
      ],
      ["Which group does this word go in?", "这个词属于哪一组？"],
      groupLines,
      GROUPS,
      (right, shown, entry) => [
        `*${shown}* is **${right}**. ${entry.why[0]}\n\n**Check.** Say *${shown}* with another word of the group: they go in the same box.`,
        `*${shown}* 是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 把 *${shown}* 和同组的另一个词放在一起说：它们放在同一个盒子里。`,
      ],
    ),
  ],
});

/** printTopicsK are the kindergarten topics of books, print and words. */
export const printTopicsK: readonly TopicDef[] = [
  conceptsOfPrint,
  partsOfABook,
  storybookOrPoem,
  questionWords,
  commonPrepositions,
  sortingWords,
];
