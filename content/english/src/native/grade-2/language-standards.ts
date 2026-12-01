// Grade 2: the language CCSS asks of grade 2 beyond the first topics: capitals for holidays and the names of places,
// moving the parts of a sentence without changing what it says, and fixing the words in one's own sentences.

import { type Text, type TopicDef, t } from "@ga/content";
import type { TypedItem } from "@ga/subject-english";
import { type Pair, type as typed } from "../grade-5/kit.ts";
import { choose, rows, topic } from "../grade-6/kit.ts";

/** typedLines reads lines "shown|right|wrong|wrong" as typed items. */
const typedLines = (lines: string): TypedItem[] =>
  rows(lines).map((r) => ({ shown: r[0] ?? "", accepted: [r[1] ?? ""], wrong: r.slice(2) }));

/** kindsNot gives each wrong typed answer the feedback of its kind, filling in {wrong}. */
const kindsNot =
  (kinds: readonly Pair[]) =>
  (wrong: string, _right: string, _shown: string, position: number): Text => {
    const [en, zh] = kinds[position] ?? ["", ""];
    return t(en.replaceAll("{wrong}", wrong), zh.replaceAll("{wrong}", wrong));
  };

const capitals = topic("grammar", {
  id: "capitals-for-holidays-and-places",
  title: ["Capitals for Holidays and Places", "节日和地名的大写"],
  summary: [
    "Start each word of a holiday or a place name with a capital: *Thanksgiving*, *the Grand Canyon*, *Lake Erie*.",
    "节日名和地名的每个词都以大写字母开头：*Thanksgiving*、*the Grand Canyon*、*Lake Erie*。",
  ],
  intro: [
    "Mia writes a postcard: *we saw the grand canyon on new year's day.* Her teacher circles four words. A sentence starts with a capital, and so does every word of a **holiday** (*New Year's Day*) and a **place name** (*Grand Canyon*). Mia fixes it: *We saw the Grand Canyon on New Year's Day.*",
    "米娅写明信片：*we saw the grand canyon on new year's day.* 老师圈出了四个词。句子开头要大写，**节日**（*New Year's Day*）和**地名**（*Grand Canyon*）的每个词也都要大写。米娅改成了：*We saw the Grand Canyon on New Year's Day.*",
  ],
  after: ["capitals-for-names"],
  xp: 10,
  points: [
    choose(
      "the-names-that-get-capitals",
      ["The Names That Get Capitals", "哪些名称要大写"],
      [
        "Holidays are names, so each main word gets a capital: *Mother's Day*, *Lunar New Year*. The name of one special place does too: *Main Street*, *Lake Erie*, *the Pacific Ocean*. Small words inside a name, such as *of* and *the*, stay small: *the Great Wall of China*.\n\n> **Watch out.** A word like *lake*, *river* or *street* is only capitalized when it is part of a name: *Lake Erie*, but *a lake*.",
        "节日是名称，所以每个主要的词都要大写：*Mother's Day*、*Lunar New Year*。某一个特定地方的名称也一样：*Main Street*、*Lake Erie*、*the Pacific Ocean*。名称中间的小词，比如 *of* 和 *the*，保持小写：*the Great Wall of China*。\n\n> **注意。** *lake*、*river*、*street* 这样的词，只有作为名称的一部分时才大写：*Lake Erie*，但 *a lake* 不大写。",
      ],
      ["Which way of writing the sentence uses capital letters correctly?", "哪种写法正确使用了大写字母？"],
      `
      we saw the grand canyon in july.|We saw the Grand Canyon in July.|We saw the Grand canyon in July.|We Saw the Grand Canyon in July.
      my family eats turkey on thanksgiving.|My family eats turkey on Thanksgiving.|My family eats turkey on thanksgiving.|My Family eats turkey on Thanksgiving.
      we swam in lake erie last summer.|We swam in Lake Erie last summer.|We swam in lake Erie last summer.|We swam in Lake Erie last Summer.
      grandpa wei makes dumplings for lunar new year.|Grandpa Wei makes dumplings for Lunar New Year.|Grandpa Wei makes dumplings for Lunar new year.|Grandpa Wei Makes dumplings for Lunar New Year.
      the mississippi river is very long.|The Mississippi River is very long.|The Mississippi river is very long.|The Mississippi River is very Long.
      we made cards for mother's day.|We made cards for Mother's Day.|We made cards for mother's Day.|We made Cards for Mother's Day.
      our school is on main street.|Our school is on Main Street.|Our school is on Main street.|Our School is on Main Street.
      the pacific ocean is the biggest ocean.|The Pacific Ocean is the biggest ocean.|The Pacific ocean is the biggest ocean.|The Pacific Ocean is the biggest Ocean.
      we watched fireworks on the fourth of july.|We watched fireworks on the Fourth of July.|We watched fireworks on the fourth of July.|We watched Fireworks on the Fourth of July.
      amara climbed mount fuji with her dad.|Amara climbed Mount Fuji with her dad.|Amara climbed mount Fuji with her dad.|Amara climbed Mount Fuji with her Dad.
      the great wall of china is very old.|The Great Wall of China is very old.|The Great wall of China is very old.|The Great Wall Of China is very old.
      we sang songs on new year's eve.|We sang songs on New Year's Eve.|We sang songs on New Year's eve.|We Sang songs on New Year's Eve.
      leo visited the rocky mountains in may.|Leo visited the Rocky Mountains in May.|Leo visited the Rocky mountains in May.|Leo Visited the Rocky Mountains in May.
      the yellow river flows through china.|The Yellow River flows through China.|The Yellow river flows through China.|The Yellow River Flows through China.
      we have a picnic on labor day.|We have a picnic on Labor Day.|We have a picnic on labor Day.|We have a Picnic on Labor Day.
      `,
      (right) => [
        `${right}\n\n**Check.** The first word of the sentence has a capital, and so does each main word of the holiday or place name, but no other word does.`,
        `${right}\n\n**检验。** 句子的第一个词大写，节日名或地名里每个主要的词也大写，其他词都不大写。`,
      ],
      [
        [
          "*{wrong}* leaves a word of the name small; every main word of a holiday or place name gets a capital.",
          "*{wrong}* 名称里有一个词没有大写；节日名或地名里每个主要的词都要大写。",
        ],
        [
          "*{wrong}* gives a capital to a word that is not a name and does not start the sentence.",
          "*{wrong}* 把一个既不是名称、也不在句首的词大写了。",
        ],
      ],
    ),
  ],
});

const rearranging = topic("grammar", {
  id: "rearranging-a-sentence",
  title: ["Moving the Parts of a Sentence", "调换句子成分的位置"],
  summary: [
    "Move a part of a sentence to a new place without changing what it says: *We played tag after lunch.* becomes *After lunch, we played tag.*",
    "把句子的某一部分移到新位置，意思不变：*We played tag after lunch.* 变成 *After lunch, we played tag.*",
  ],
  intro: [
    "Ben writes *We went to the park on Saturday.* For a change, he starts the next sentence with the time: *On Saturday, we went to the park.* The words move, but it still says **who** did **what**, and **when**. Moving a part like this makes writing less same-sounding.",
    "本写了 *We went to the park on Saturday.* 为了有些变化，他把时间放到句首：*On Saturday, we went to the park.* 词的位置变了，但仍然说清了**谁**做了**什么**、**什么时候**。这样调换成分，能让文章读起来不那么单调。",
  ],
  after: ["word-order-in-a-sentence", "and-but-and-or"],
  xp: 10,
  points: [
    choose(
      "same-meaning-new-order",
      ["Same Meaning, New Order", "意思相同，顺序不同"],
      [
        "A part that tells **when** or **where** can often move to the front, followed by a comma: *The cat slept under the bed.* becomes *Under the bed, the cat slept.* The one who does the action and the action itself must stay the same.\n\n> **Watch out.** Swapping the doer and the thing acted on changes the meaning: *The dog chased the cat* is not *The cat chased the dog*.",
        "说明**什么时候**或**在哪里**的部分，常常可以移到句首，后面加逗号：*The cat slept under the bed.* 变成 *Under the bed, the cat slept.* 做动作的人或物和动作本身必须保持不变。\n\n> **注意。** 把做动作的和被作用的对调，意思就变了：*The dog chased the cat* 不等于 *The cat chased the dog*。",
      ],
      ["Which sentence says the same thing with the words in a new order?", "哪个句子换了词序，但意思不变？"],
      `
      We played tag after lunch.|After lunch, we played tag.|After lunch, tag played us.|We played after lunch tag.
      The cat slept under the bed.|Under the bed, the cat slept.|Under the cat, the bed slept.|The cat under slept the bed.
      Mia read a book in the morning.|In the morning, Mia read a book.|In the morning, a book read Mia.|Mia read in a book the morning.
      The dog barked at night.|At night, the dog barked.|At the dog, night barked.|The dog at barked night.
      Leo found a shell on the beach.|On the beach, Leo found a shell.|On the beach, a shell found Leo.|Leo found on a shell the beach.
      The birds sang before sunrise.|Before sunrise, the birds sang.|Before the birds, sunrise sang.|The birds before sang sunrise.
      Zoe painted a picture at school.|At school, Zoe painted a picture.|At school, a picture painted Zoe.|Zoe at painted school a picture.
      The frogs croaked by the pond.|By the pond, the frogs croaked.|By the frogs, the pond croaked.|The frogs by croaked the pond.
      Grandpa Wei planted beans in spring.|In spring, Grandpa Wei planted beans.|In spring, beans planted Grandpa Wei.|Grandpa Wei in planted spring beans.
      We ate pizza on Friday.|On Friday, we ate pizza.|On Friday, pizza ate us.|We ate on pizza Friday.
      The baby laughed during the song.|During the song, the baby laughed.|During the baby, the song laughed.|The baby during laughed the song.
      Sam kicked the ball across the field.|Across the field, Sam kicked the ball.|Across the field, the ball kicked Sam.|Sam across kicked the field the ball.
      The class visited the farm last week.|Last week, the class visited the farm.|Last week, the farm visited the class.|The class last visited week the farm.
      Amara hid the gift behind the door.|Behind the door, Amara hid the gift.|Behind the door, the gift hid Amara.|Amara behind hid the door the gift.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Compare it with *${shown}*: the same one still does the same action, and only the part that tells when or where has moved to the front, with a comma after it.`,
        `${right}\n\n**检验。** 和 *${shown}* 比一比：还是同一个人或物做同一个动作，只是说明时间或地点的部分移到了句首，后面加了逗号。`,
      ],
      [
        [
          "*{wrong}* swaps who does the action and what it is done to, so it says something different and silly.",
          "*{wrong}* 把做动作的和被作用的对调了，意思变了，还很可笑。",
        ],
        [
          "*{wrong}* puts the words in an order English does not use; the parts are broken up.",
          "*{wrong}* 用的是英语里没有的词序；句子的成分被拆散了。",
        ],
      ],
    ),
  ],
});

const fixing = topic("writing", {
  id: "fixing-my-sentences",
  title: ["Fixing My Sentences", "修改我的句子"],
  summary: [
    "Read a sentence again and fix a word that is in the wrong form, such as *goed* for *went* or *mouses* for *mice*.",
    "把句子再读一遍，改正用错形式的词，比如把 *goed* 改成 *went*，把 *mouses* 改成 *mice*。",
  ],
  intro: [
    "Leo reads his story to Zoe: *Yesterday we goed to the zoo and saw two mouses.* Zoe says, *Read it again slowly.* Leo hears it: *went*, not *goed*; *mice*, not *mouses*. Good writers read their sentences again and **fix** the words that sound wrong.",
    "利奥给佐伊读他的故事：*Yesterday we goed to the zoo and saw two mouses.* 佐伊说：*慢慢再读一遍。* 利奥听出来了：是 *went*，不是 *goed*；是 *mice*，不是 *mouses*。会写作的人都会把句子再读一遍，**改正**听起来不对的词。",
  ],
  after: ["irregular-past-verbs", "irregular-plurals", "is-are-was-were", "reflexive-pronouns"],
  xp: 10,
  points: [
    typed(
      "fix-the-word-in-bold",
      ["Fix the Word in Bold", "改正加粗的词"],
      [
        "Read the whole sentence and listen to the word in bold. Does it match the time (past or now)? Does it match one or more than one? Some words change in their own way: *go* becomes *went*, *child* becomes *children*. Type the word as it should be.\n\n> **Watch out.** Fix only the word in bold, and keep its job: a past verb stays a past verb, and a plural stays a plural.",
        "读完整个句子，听一听加粗的词。它和时间（过去还是现在）对得上吗？和一个还是多个对得上吗？有些词有自己的变化方式：*go* 变成 *went*，*child* 变成 *children*。键入这个词正确的写法。\n\n> **注意。** 只改加粗的词，并保持它的作用：过去的动作还是过去的动作，复数还是复数。",
      ],
      ["Type the word in bold the way it should be written.", "键入加粗的词正确的写法。"],
      typedLines(`
      Yesterday we **goed** to the zoo.|went|goed|goes
      I saw two **mouses** in the barn.|mice|mouses|mouse
      The **childs** played in the snow.|children|childs|child
      Last night Dad **maked** soup.|made|maked|makes
      The dogs **is** in the yard.|are|is|be
      My feet **was** cold this morning.|were|was|is
      She **runned** to the bus.|ran|runned|runs
      We **seed** a rainbow after the rain.|saw|seed|sees
      Two **gooses** swam in the pond.|geese|gooses|goose
      Mom **buyed** apples at the market.|bought|buyed|buys
      The boy brushed his **tooths**.|teeth|tooths|tooth
      I **writed** a letter to Gran.|wrote|writed|writes
      Leo **catched** the ball.|caught|catched|catches
      My two **foots** were wet.|feet|foots|foot
      Last week the cat **sleeped** all day.|slept|sleeped|sleeps
      The men **was** fixing the road.|were|was|is
      `),
      (right, shown) => [
        `${shown.replace(/\*\*[a-z]+\*\*/u, `**${right}**`)}\n\n**Check.** Read the sentence aloud with **${right}**: it now matches the time and the number the rest of the sentence tells.`,
        `${shown.replace(/\*\*[a-z]+\*\*/u, `**${right}**`)}\n\n**检验。** 把 **${right}** 放进句子读出来：现在它和句子其余部分说的时间、数量都对得上了。`,
      ],
      kindsNot([
        [
          "*{wrong}* is the word that needed fixing; this word changes in its own way.",
          "*{wrong}* 正是需要改正的词；这个词有自己的变化方式。",
        ],
        [
          "*{wrong}* is the right word in another form, but it does not match the time or the number in this sentence.",
          "*{wrong}* 是这个词的另一种形式，但和这个句子里的时间或数量对不上。",
        ],
      ]),
    ),
    typed(
      "fix-a-missing-ending",
      ["Fix a Missing Ending", "补上漏掉的词尾"],
      [
        "Small endings are easy to leave off when you write fast. If the sentence tells about the past, the action word usually needs **-ed**: *Yesterday I jump**ed***. If there are two or more, the naming word usually needs **-s**: *three cat**s***. If one person does it now, the action word needs **-s**: *She play**s***.\n\n> **Watch out.** Look for the clue word that asks for the ending, such as *yesterday*, *two* or *she*; the clue may be far from the word in bold.",
        "写得快时，小小的词尾很容易漏掉。句子讲过去的事，动作词通常要加 **-ed**：*Yesterday I jump**ed***。有两个或更多时，名称词通常要加 **-s**：*three cat**s***。一个人现在做某事，动作词要加 **-s**：*She play**s***。\n\n> **注意。** 找到要求加词尾的提示词，比如 *yesterday*、*two* 或 *she*；提示词可能离加粗的词很远。",
      ],
      ["Type the word in bold with the ending it needs.", "给加粗的词加上需要的词尾，键入它。"],
      typedLines(`
      Yesterday I **jump** over a puddle.|jumped|jump|jumping
      We have three **cat** at home.|cats|cat|cat's
      She **play** the drum every day.|plays|play|playing
      Last night it **rain** a lot.|rained|rain|raining
      Mom planted four **tree** in the yard.|trees|tree|tree's
      He **walk** his dog every morning.|walks|walk|walking
      Last week we **visit** Grandpa Wei.|visited|visit|visiting
      Leo has two **sister** and a brother.|sisters|sister|sister's
      The bird **sing** at sunrise each day.|sings|sing|singing
      Yesterday the class **paint** a big mural.|painted|paint|painting
      I ate five **grape** at lunch.|grapes|grape|grape's
      My dad **cook** dinner every night.|cooks|cook|cooking
      Last summer we **camp** by the lake.|camped|camp|camping
      Zoe found six **shell** on the beach.|shells|shell|shell's
      `),
      (right, shown) => [
        `${shown.replace(/\*\*[a-z]+\*\*/u, `**${right}**`)}\n\n**Check.** Find the clue in the sentence, a time in the past, a number or one person doing it now, and see that **${right}** has the ending that clue asks for.`,
        `${shown.replace(/\*\*[a-z]+\*\*/u, `**${right}**`)}\n\n**检验。** 在句子里找到提示：过去的时间、一个数，或现在做事的一个人，看看 **${right}** 是否带上了提示要求的词尾。`,
      ],
      kindsNot([
        [
          "*{wrong}* is the word as written, still missing the ending the sentence asks for.",
          "*{wrong}* 就是原来的写法，仍然少了句子要求的词尾。",
        ],
        ["*{wrong}* has an ending, but not the one this sentence needs.", "*{wrong}* 有词尾，但不是这个句子需要的那一个。"],
      ]),
    ),
    typed(
      "fix-the-pronoun",
      ["Fix the Pronoun", "改正代词"],
      [
        "A pronoun stands for a name, and its form depends on its job. Before the action, use *I*, *he*, *she*, *we* or *they*: *He ran home.* When the action comes back to the same person, use a *-self* word: *She hurt herself.* The right words are *himself* and *themselves*.\n\n> **Watch out.** *Hisself* and *theirselves* are not words; say *himself* and *themselves*, and use *him* or *them* only after the action.",
        "代词代替名字，它的形式取决于它的作用。在动作前面，用 *I*、*he*、*she*、*we* 或 *they*：*He ran home.* 动作回到同一个人身上时，用带 *-self* 的词：*She hurt herself.* 正确的词是 *himself* 和 *themselves*。\n\n> **注意。** *hisself* 和 *theirselves* 不是英语单词；要说 *himself* 和 *themselves*；*him* 或 *them* 只用在动作后面。",
      ],
      ["Type the pronoun in bold the way it should be written.", "键入加粗代词正确的写法。"],
      typedLines(`
      **Him** ran all the way home.|he|him|his
      **Them** are my best friends.|they|them|their
      **Her** made a card for Mom.|she|her|hers
      **Us** went to the library.|we|us|our
      Leo made the kite all by **hisself**.|himself|hisself|him
      The kids cleaned up by **theirselves**.|themselves|theirselves|them
      **Me** like to read at night.|I|me|my
      Ben hurt **hisself** on the slide.|himself|hisself|him
      The cats washed **theirselfs**.|themselves|theirselfs|them
      **Him** and his dad fixed the bike.|he|him|his
      **Them** want to play tag.|they|them|their
      Sam taught **hisself** to whistle.|himself|hisself|his
      `),
      (right, shown) => {
        const word = shown.startsWith("**") ? `${right[0]?.toUpperCase() ?? ""}${right.slice(1)}` : right;
        const fixed = shown.replace(/\*\*[A-Za-z]+\*\*/u, `**${word}**`);
        const self = right.endsWith("self") || right.endsWith("selves");
        return [
          `${fixed}\n\n**Check.** Ask what job the pronoun does: ${self ? `the action comes back to the same person, so it takes the *-self* word **${right}**.` : `it does the action before the verb, so it takes the form **${word}**.`}`,
          `${fixed}\n\n**检验。** 问问这个代词起什么作用：${self ? `动作回到同一个人身上，所以用带 *-self* 的词 **${right}**。` : `它在动词前面做动作，所以用 **${word}** 这个形式。`}`,
        ];
      },
      kindsNot([
        [
          "*{wrong}* is the word that needed fixing; it does not fit this job in the sentence.",
          "*{wrong}* 正是需要改正的词；它不适合在句子里做这个工作。",
        ],
        ["*{wrong}* is another form of the pronoun, used for a different job.", "*{wrong}* 是这个代词的另一种形式，用在别的位置。"],
      ]),
    ),
  ],
});

/** languageStandards2 are the grade 2 topics of capitals, rearranging sentences and fixing one's own sentences. */
export const languageStandards2: readonly TopicDef[] = [capitals, rearranging, fixing];
