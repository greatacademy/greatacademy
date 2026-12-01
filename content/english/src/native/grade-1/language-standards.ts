// Grade 1: the language CCSS asks of grade 1 beyond the first sentences: verbs that match one or many, *this*, *that*,
// *these* and *those*, joining with *but*, *or*, *so* and *because*, words that tell where and when, commands and
// exclamations, commas in dates and lists; and the words of grade 1: using the sentence to find a word's meaning,
// endings that change a word, sorting and defining words, and verbs and describing words that differ in strength.

import { type Text, type TopicDef, t } from "@ga/content";
import type { TypedItem } from "@ga/subject-english";
import { type Pair, type as typed } from "../grade-5/kit.ts";
import { choose, type Label, label, rows, topic } from "../grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

/** filled is a sentence with its blank filled by the right word, in bold, and the word in brackets after it dropped. */
const filled = (shown: string, right: string) => shown.replace(/ \([a-z]+\)$/u, "").replace("___", `**${right}**`);

/** typedLines reads lines "shown|right|wrong|wrong" as typed items, the shown text followed by base(row) in brackets when given. */
const typedLines = (lines: string, base?: (row: readonly string[]) => string): TypedItem[] =>
  rows(lines).map((r) => ({
    shown: base ? `${r[0] ?? ""} (${base(r)})` : (r[0] ?? ""),
    accepted: [r[1] ?? ""],
    wrong: r.slice(2),
  }));

/** kindsNot gives each wrong typed answer the feedback of its kind, filling in {wrong}. */
const kindsNot =
  (kinds: readonly Pair[]) =>
  (wrong: string, _right: string, _shown: string, position: number): Text => {
    const [en, zh] = kinds[position] ?? ["", ""];
    return t(en.replaceAll("{wrong}", wrong), zh.replaceAll("{wrong}", wrong));
  };

const matchingVerbs = topic("grammar", {
  id: "verbs-that-match-the-naming-word",
  title: ["Verbs That Match the Naming Word", "和名称词搭配的动词"],
  summary: [
    "Use *hops* with one and *hop* with more than one: *The frog hops. The frogs hop.*",
    "一个用 *hops*，多个用 *hop*：*The frog hops. The frogs hop.*",
  ],
  intro: [
    "Leo writes: *The dog run.* Mia reads it and says, *One dog **runs**!* When the naming word is one thing, the action word usually gets an **s**: *The dog runs.* When there are more, it does not: *The dogs run.*",
    "利奥写了：*The dog run.* 米娅读了说：*一只狗要用 **runs**！* 名称词是一个时，动作词通常要加 **s**：*The dog runs.* 是多个时就不加：*The dogs run.*",
  ],
  after: ["one-and-more-than-one", "action-words"],
  xp: 10,
  points: [
    typed(
      "one-or-more",
      ["One or More", "一个还是多个"],
      [
        "Look at the naming word before the gap. One thing, or *he*, *she* or *it*: add **s** to the action word: *The bird sings.* More than one, or *I*, *we*, *you* or *they*: no **s**: *The birds sing.*\n\n> **Watch out.** The **s** jumps: when the naming word gets an **s** (*cats*), the action word usually drops it (*cats nap*).",
        "看空格前面的名称词。一个东西，或者 *he*、*she*、*it*：动作词加 **s**：*The bird sings.* 多个东西，或者 *I*、*we*、*you*、*they*：不加 **s**：*The birds sing.*\n\n> **注意。** **s** 会“跳”：名称词加了 **s**（*cats*），动作词通常就不加（*cats nap*）。",
      ],
      ["Type the word in brackets in the form that finishes the sentence.", "把括号里的词写成能补完句子的形式，键入它。"],
      typedLines(
        `
      The frog ___ on the log.|hops|hop|hopping
      The frogs ___ on the log.|hop|hops|hopping
      My dog ___ fast.|runs|run|running
      The dogs ___ fast.|run|runs|running
      She ___ a song.|sings|sing|singing
      They ___ a song.|sing|sings|singing
      The baby ___ at night.|cries|cry|crying
      The babies ___ at night.|cry|cries|crying
      He ___ his bike to school.|rides|ride|riding
      We ___ our bikes to school.|ride|rides|riding
      The cat ___ milk.|drinks|drink|drinking
      The cats ___ milk.|drink|drinks|drinking
      Mom ___ the door.|opens|open|opening
      I ___ the door.|open|opens|opening
      The bird ___ a nest.|builds|build|building
      The birds ___ a nest.|build|builds|building
      `,
        (r) => [r[1] ?? "", r[2] ?? ""].sort((x, y) => x.length - y.length)[0] ?? "",
      ),
      (right, shown) => [
        `${filled(shown, right)}\n\n**Check.** Is the naming word one thing (or *he*, *she*, *it*), or more? ${/^(The [a-z]+s |They |We |I )/u.test(shown) ? "More than one, or *I*, *we* or *they*, so the action word has no **s**." : "One, so the action word gets an **s**."}`,
        `${filled(shown, right)}\n\n**检验。** 名称词是一个（或 *he*、*she*、*it*），还是多个？${/^(The [a-z]+s |They |We |I )/u.test(shown) ? "是多个，或是 *I*、*we*、*they*，所以动作词不加 **s**。" : "是一个，所以动作词要加 **s**。"}`,
      ],
      kindsNot([
        [
          "*{wrong}* does not match the naming word: check whether it is one thing or more than one.",
          "*{wrong}* 和名称词不搭配：看看它是一个还是多个。",
        ],
        [
          "*{wrong}* needs a helper such as *is* or *are* before it; on its own it does not finish the sentence.",
          "*{wrong}* 前面要有 *is* 或 *are* 这样的帮手；单独用不能把句子补完整。",
        ],
      ]),
    ),
  ],
});

const pointers: Readonly<Record<string, Label>> = {
  this: L(
    "this（这个，近处一个）",
    "*This* points to one thing that is near.",
    "*This* 指近处的一个东西。",
    "*This* is for one thing that is near.",
    "*This* 用于近处的一个东西。",
  ),
  that: L(
    "that（那个，远处一个）",
    "*That* points to one thing that is far away.",
    "*That* 指远处的一个东西。",
    "*That* is for one thing that is far away.",
    "*That* 用于远处的一个东西。",
  ),
  these: L(
    "these（这些，近处多个）",
    "*These* points to more than one thing that is near.",
    "*These* 指近处的多个东西。",
    "*These* is for more than one thing that is near.",
    "*These* 用于近处的多个东西。",
  ),
  those: L(
    "those（那些，远处多个）",
    "*Those* points to more than one thing that is far away.",
    "*Those* 指远处的多个东西。",
    "*Those* is for more than one thing that is far away.",
    "*Those* 用于远处的多个东西。",
  ),
};

const thisAndThat = topic("grammar", {
  id: "this-that-these-and-those",
  title: ["This, That, These and Those", "this、that、these 和 those"],
  summary: [
    "Point to one thing or more, near or far, with *this*, *that*, *these* and *those*.",
    "用 *this*、*that*、*these*、*those* 指近处或远处的一个或多个东西。",
  ],
  intro: [
    "Zoe holds up a shell and says, *Look at **this** shell!* Then she points far down the beach: *And look at **those** birds!* *This* is for one thing close to her; *those* is for many things far away.",
    "佐伊举起一个贝壳说：*Look at **this** shell!* 然后她指着远处的海滩：*And look at **those** birds!* *this* 用于她身边的一个东西；*those* 用于远处的很多东西。",
  ],
  after: ["one-and-more-than-one"],
  xp: 10,
  points: [
    label(
      "near-or-far-one-or-more",
      ["Near or Far, One or More", "近还是远，一个还是多个"],
      [
        "Ask two things. Is it **near** (in your hand, next to you) or **far** (over there)? Is it **one** or **more than one**? Near and one: *this*. Far and one: *that*. Near and more: *these*. Far and more: *those*.\n\n> **Watch out.** *These* and *those* go with words for more than one: *these shoes*, not *these shoe*.",
        "问两个问题：它是在**近处**（手里、身边）还是在**远处**（那边）？是**一个**还是**多个**？近处一个：*this*；远处一个：*that*；近处多个：*these*；远处多个：*those*。\n\n> **注意。** *these* 和 *those* 要和表示多个的词连用：*these shoes*，不说 *these shoe*。",
      ],
      ["Which word fits the gap?", "哪个词适合填空？"],
      `
      I am holding a cup. ___ cup is hot.|this|that|these
      Look at the bird way up on the roof. ___ bird is big.|that|this|those
      I have three apples in my hands. ___ apples are red.|these|those|this
      Do you see the cows far away on the hill? ___ cows are brown.|those|these|that
      Here, take ___ pencil from my hand.|this|that|these
      Can you see ___ boat out on the lake?|that|this|those
      ___ shoes on my feet are new.|these|those|this
      ___ stars up in the sky are bright.|those|these|that
      I like ___ book I am reading now.|this|that|these
      ___ house across the street is blue.|that|this|those
      Smell ___ flowers in my hand!|these|those|this
      Look at ___ kites far up in the sky!|those|these|that
      ___ hat on my head is too big.|this|that|these
      ___ mountain far away has snow on top.|that|this|those
      `,
      pointers,
      (right, shown, entry) => [
        `**${right}**: ${filled(shown, /(^|[.?!] )___/u.test(shown) ? right.charAt(0).toUpperCase() + right.slice(1) : right)} ${entry.why[0]}\n\n**Check.** Is it near or far, and one or more? The sentence tells you both, and only **${right}** fits them.`,
        `**${right}**：${filled(shown, /(^|[.?!] )___/u.test(shown) ? right.charAt(0).toUpperCase() + right.slice(1) : right)} ${entry.why[1]}\n\n**检验。** 是近还是远，是一个还是多个？句子把两点都告诉你了，只有 **${right}** 都符合。`,
      ],
    ),
  ],
});

const joining = topic("grammar", {
  id: "joining-with-but-or-so-because",
  title: ["Joining with But, Or, So and Because", "用 but、or、so、because 连接"],
  summary: [
    "Join two ideas with the right word: *but*, *or*, *so* or *because*.",
    "用合适的词连接两个意思：*but*、*or*、*so* 或 *because*。",
  ],
  intro: [
    "Sam says: *I wanted to play outside. It was raining.* Two short sentences, and they are linked! Sam can join them: *I wanted to play outside, **but** it was raining.* Little joining words show how two ideas go together.",
    "萨姆说：*I wanted to play outside. It was raining.* 两个短句，意思是连着的！萨姆可以把它们连起来：*I wanted to play outside, **but** it was raining.* 小小的连接词能说明两个意思怎样联系。",
  ],
  after: ["joining-with-and"],
  xp: 10,
  points: [
    choose(
      "the-joining-word",
      ["The Joining Word", "连接词"],
      [
        "Each joining word has its own job. **but**: the second idea is a surprise or goes against the first. **or**: a choice. **so**: what happens next because of the first. **because**: why the first happened.\n\n> **Watch out.** *So* and *because* point opposite ways: *I was hungry, so I ate* (what came next), *I ate because I was hungry* (why).",
        "每个连接词都有自己的用处。**but**：后面的意思出乎意料或与前面相反。**or**：二选一。**so**：因为前面的事，接着发生了什么。**because**：前面的事为什么发生。\n\n> **注意。** *so* 和 *because* 方向相反：*I was hungry, so I ate*（接着怎样），*I ate because I was hungry*（为什么）。",
      ],
      ["Which word joins the two ideas best?", "哪个词最适合连接这两个意思？"],
      `
      I wanted to play outside, ___ it was raining.|but|so|or
      Do you want milk ___ juice?|or|but|so
      I was hungry, ___ I ate a snack.|so|but|because
      I ate a snack ___ I was hungry.|because|so|or
      The dog is big, ___ it is very gentle.|but|so|because
      We can walk ___ ride the bus.|or|so|because
      It was cold, ___ I put on my coat.|so|because|but
      I put on my coat ___ it was cold.|because|so|or
      Leo is little, ___ he can run fast.|but|so|or
      Should we paint ___ draw today?|or|because|so
      The plant had no water, ___ it dried up.|so|because|but
      The plant dried up ___ it had no water.|because|so|but
      I like cake, ___ I do not like pie.|but|so|because
      You can have the red cup ___ the blue cup.|or|but|because
      Mia was tired, ___ she went to bed early.|so|because|or
      Mia went to bed early ___ she was tired.|because|so|but
      `,
      (right, shown) => [
        `${filled(shown, right)}\n\n**Check.** Say what the joining word must do here: ${right === "but" ? "the second idea goes against the first, so **but** fits." : right === "or" ? "it offers a choice, so **or** fits." : right === "so" ? "the second idea happens because of the first, so **so** fits." : "the second idea tells why the first happened, so **because** fits."}`,
        `${filled(shown, right)}\n\n**检验。** 说说这里的连接词要做什么：${right === "but" ? "后面的意思与前面相反，所以用 **but**。" : right === "or" ? "这是二选一，所以用 **or**。" : right === "so" ? "后面的事是前面的事引起的，所以用 **so**。" : "后面说明前面的事为什么发生，所以用 **because**。"}`,
      ],
      [
        [
          "*{wrong}* does not show how these two ideas go together; read them again and ask how they are linked.",
          "*{wrong}* 不能说明这两个意思怎样联系；再读一遍，问问它们是什么关系。",
        ],
        ["*{wrong}* would make the sentence say something odd here.", "用 *{wrong}* 会让句子的意思变得奇怪。"],
      ],
    ),
  ],
});

const whereAndWhen = topic("grammar", {
  id: "words-that-tell-where-and-when",
  title: ["Words That Tell Where and When", "表示地点和时间的词"],
  summary: [
    "Use small words such as *under*, *behind*, *before*, *during* and *after* to tell where and when.",
    "用 *under*、*behind*、*before*、*during*、*after* 这样的小词说明地点和时间。",
  ],
  intro: [
    "Amara cannot find her cat. Grandpa Wei says, *Look **under** the bed!* There it is. Later he says, *Let's read **after** dinner.* **Under** told her where; **after** told her when. Small words like these make a sentence clear.",
    "阿玛拉找不到她的猫。魏爷爷说：*Look **under** the bed!* 果然在那里。后来他又说：*Let's read **after** dinner.* **under** 告诉她在哪里，**after** 告诉她什么时候。这样的小词能让句子说得更清楚。",
  ],
  after: ["word-order-in-a-sentence"],
  xp: 10,
  points: [
    choose(
      "the-word-for-the-place-or-time",
      ["The Word for the Place or Time", "表示地点或时间的词"],
      [
        "Words such as **in**, **on**, **under**, **behind**, **beside**, **toward** and **beyond** tell where. Words such as **before**, **after**, **during** and **until** tell when. Picture the scene: a ball you cannot see because the box is in front of it is **behind** the box.\n\n> **Watch out.** *Before* and *after* are opposites; check which thing happens first.",
        "**in**、**on**、**under**、**behind**、**beside**、**toward**、**beyond** 这样的词说明在哪里。**before**、**after**、**during**、**until** 这样的词说明什么时候。想象一下画面：球被盒子挡住看不见，它就在盒子**后面**（**behind**）。\n\n> **注意。** *before* 和 *after* 意思相反；要看清哪件事先发生。",
      ],
      ["Which word fits the sentence?", "哪个词适合这个句子？"],
      `
      The cat is hiding ___ the bed, where it is dark and low.|under|over|after
      We wash our hands ___ we eat, so they are clean for the meal.|before|after|under
      I brush my teeth ___ I eat breakfast, to get the food off.|after|before|behind
      The ball rolled ___ the box, so I could not see it.|behind|before|during
      Please be quiet ___ the movie.|during|under|beside
      The duck swam ___ the bridge and came out the other side.|under|during|after
      Sit ___ me so we can read together.|beside|before|during
      We played outside ___ it got dark, and then we went in.|until|under|beside
      The dog ran ___ the gate when it heard its name.|toward|during|until
      The birds flew far ___ the hills, out of sight.|beyond|before|during
      The cup is ___ the table, next to the plate.|on|during|after
      We sang songs ___ the long bus ride.|during|beside|under
      We ate lunch, and ___ lunch we went out to play.|after|before|under
      The moon came up ___ the sun went down.|after|before|under
      `,
      (right, shown) => [
        `${filled(shown, right)}\n\n**Check.** Picture it: ${/(before|after|during|until)/u.test(right) ? "the word tells **when**, and only it puts the two things in the right order of time." : "the word tells **where**, and only it puts the thing in the place the sentence describes."}`,
        `${filled(shown, right)}\n\n**检验。** 想象一下画面：${/(before|after|during|until)/u.test(right) ? "这个词说明**什么时候**，只有它把两件事的先后说对了。" : "这个词说明**在哪里**，只有它把东西放在句子描述的位置。"}`,
      ],
      [
        ["*{wrong}* tells a different place or time from the one the sentence describes.", "*{wrong}* 说的地点或时间和句子描述的不一样。"],
        [
          "*{wrong}* does not fit here; picture the scene and try the word in it.",
          "*{wrong}* 放在这里不合适；想象一下画面，把这个词放进去试试。",
        ],
      ],
    ),
  ],
});

const kinds: Readonly<Record<string, Label>> = {
  "a telling sentence": L(
    "陈述句",
    "It tells something and ends with a period.",
    "它讲述一件事，以句号结尾。",
    "It does not just tell something; look at its end mark and what it does.",
    "它不只是讲述一件事；看看它的句末标点和作用。",
  ),
  "an asking sentence": L(
    "疑问句",
    "It asks something and ends with a question mark.",
    "它在提问，以问号结尾。",
    "It does not ask anything and has no question mark.",
    "它没有提问，也没有问号。",
  ),
  "a command": L(
    "祈使句",
    "It tells someone to do something; it starts with the action word and *you* is left out.",
    "它叫别人做某事；以动作词开头，省略了 *you*。",
    "It does not tell anyone to do something.",
    "它没有叫谁去做什么事。",
  ),
  "an exclamation": L(
    "感叹句",
    "It shows strong feeling and ends with an exclamation mark.",
    "它表达强烈的感情，以感叹号结尾。",
    "It does not show strong feeling with an exclamation mark.",
    "它没有用感叹号表达强烈的感情。",
  ),
};

const commands = topic("grammar", {
  id: "commands-and-exclamations",
  title: ["Commands and Exclamations", "祈使句和感叹句"],
  summary: ["Tell a telling sentence, an asking sentence, a command and an exclamation apart.", "分辨陈述句、疑问句、祈使句和感叹句。"],
  intro: [
    "On a trip to the zoo, Leo hears four sentences. *The lion is asleep.* tells. *Is it hungry?* asks. *Stand back from the fence.* is a **command**: it tells him to do something. *Wow, it is huge!* is an **exclamation**: it shows strong feeling.",
    "去动物园时，利奥听到四句话。*The lion is asleep.* 是在讲述。*Is it hungry?* 是在提问。*Stand back from the fence.* 是**祈使句**：叫他做某事。*Wow, it is huge!* 是**感叹句**：表达强烈的感情。",
  ],
  after: ["telling-and-asking-sentences"],
  xp: 10,
  points: [
    label(
      "the-kind-of-sentence",
      ["The Kind of Sentence", "句子的种类"],
      [
        "Ask what the sentence **does**. Tells something: a telling sentence (.). Asks: an asking sentence (?). Tells someone to do something, starting with an action word such as *Sit*, *Close* or *Please pass*: a command. Shows strong feeling: an exclamation (!).\n\n> **Watch out.** A command can end with a period, *Close the door.*, so look at what it does, not only at its end mark.",
        "问一问这个句子**在做什么**。讲述一件事：陈述句（.）。提问：疑问句（?）。叫别人做某事，以 *Sit*、*Close*、*Please pass* 这样的动作词开头：祈使句。表达强烈的感情：感叹句（!）。\n\n> **注意。** 祈使句也可以用句号结尾，比如 *Close the door.*，所以要看它的作用，不能只看句末标点。",
      ],
      ["What kind of sentence is this?", "这是哪一种句子？"],
      `
      Close the door, please.|a command|a telling sentence|an asking sentence
      Wow, that cake is huge!|an exclamation|a telling sentence|a command
      The lion is asleep.|a telling sentence|a command|an exclamation
      Is the lion hungry?|an asking sentence|a telling sentence|an exclamation
      Sit down on the rug.|a command|a telling sentence|an exclamation
      Oh no, the milk spilled!|an exclamation|an asking sentence|a telling sentence
      Please pass the salt.|a command|an asking sentence|a telling sentence
      My cat has white paws.|a telling sentence|a command|an asking sentence
      Where is my red hat?|an asking sentence|a command|an exclamation
      Hooray, we won the game!|an exclamation|a command|a telling sentence
      Put your shoes by the door.|a command|a telling sentence|an exclamation
      The bus comes at eight.|a telling sentence|an asking sentence|a command
      Can you help me?|an asking sentence|a command|a telling sentence
      What a big fish that is!|an exclamation|an asking sentence|a command
      Wash your hands before lunch.|a command|a telling sentence|an asking sentence
      Ouch, that bee stung me!|an exclamation|a telling sentence|an asking sentence
      `,
      kinds,
      (right, shown, entry) => [
        `*${shown}* is **${right}**. ${entry.why[0]}\n\n**Check.** Say what the sentence does: ${right === "a command" ? "it tells someone to do something." : right === "an exclamation" ? "it shows strong feeling." : right === "an asking sentence" ? "it asks a question." : "it just tells something."} That is the job of **${right}**.`,
        `*${shown}* 是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 说说这个句子在做什么：${right === "a command" ? "叫别人做某事。" : right === "an exclamation" ? "表达强烈的感情。" : right === "an asking sentence" ? "提出问题。" : "只是讲述一件事。"}这正是**${entry.zh}**的作用。`,
      ],
    ),
  ],
});

const commas = topic("grammar", {
  id: "commas-in-dates-and-lists",
  title: ["Commas in Dates and Lists", "日期和列举中的逗号"],
  summary: ["Put a comma between the day and the year, and between the things in a list.", "在日和年之间、在列举的东西之间加逗号。"],
  intro: [
    "Mia writes a note: *Party on May 4, 2026. Bring cake, cups and hats.* Two little commas help her friends read it. One sits between the day and the year; the other sits between the things to bring.",
    "米娅写了一张便条：*Party on May 4, 2026. Bring cake, cups and hats.* 两个小逗号帮朋友们读懂了它。一个在日和年之间，另一个在要带的东西之间。",
  ],
  after: ["starting-a-sentence-with-a-capital"],
  xp: 10,
  points: [
    choose(
      "where-the-commas-go",
      ["Where the Commas Go", "逗号放在哪里"],
      [
        "In a **date**, a comma goes between the day and the year: *June 5, 2026*. In a **list** of three or more things, commas go between them: *red, blue and green*.\n\n> **Watch out.** No comma goes between the month and the day: *June 5*, not *June, 5*.",
        "在**日期**里，日和年之间要加逗号：*June 5, 2026*。在三样或更多东西的**列举**里，东西之间要加逗号：*red, blue and green*。\n\n> **注意。** 月和日之间不加逗号：写 *June 5*，不写 *June, 5*。",
      ],
      ["Which one has its commas in the right places?", "哪一个的逗号放对了？"],
      `
      the date|June 5, 2026|June, 5 2026|June 5 2026
      the date|May 12, 2025|May, 12 2025|May 12 2025
      the date|March 3, 2027|March, 3 2027|March 3 2027
      the date|October 31, 2026|October, 31 2026|October 31 2026
      the date|January 1, 2026|January, 1 2026|January 1 2026
      the date|July 4, 2025|July, 4 2025|July 4 2025
      the date|April 20, 2026|April, 20 2026|April 20 2026
      the list|We need eggs, milk and bread.|We need eggs milk and bread.|We need, eggs milk and bread.
      the list|I saw a cat, a dog and a bird.|I saw a cat a dog and a bird.|I saw, a cat a dog and a bird.
      the list|Red, blue and yellow are colors.|Red blue and yellow are colors.|Red, blue, and, yellow are colors.
      the list|Sam, Kim and Leo came to play.|Sam Kim and Leo came to play.|Sam, Kim and, Leo came to play.
      the list|Pack a hat, a coat and boots.|Pack a hat a coat and boots.|Pack, a hat a coat and boots.
      the list|We ate apples, grapes and plums.|We ate apples grapes and plums.|We ate, apples grapes and plums.
      the list|Ducks, geese and swans swim.|Ducks geese and swans swim.|Ducks, geese, and, swans swim.
      `,
      (right, shown) => [
        `**${right}**\n\n**Check.** ${shown === "the date" ? "The comma sits between the day and the year, and there is none between the month and the day." : "A comma sits between the things of the list, and none comes before the first thing or right after *and*."}`,
        `**${right}**\n\n**检验。** ${shown === "the date" ? "逗号在日和年之间，月和日之间没有逗号。" : "逗号在列举的东西之间，第一样东西前面和 *and* 后面都没有逗号。"}`,
      ],
      [
        [
          "*{wrong}* puts a comma where none belongs, between the month and the day or before the first thing.",
          "*{wrong}* 在不该加逗号的地方加了逗号：月和日之间，或第一样东西前面。",
        ],
        [
          "*{wrong}* leaves out a comma that is needed, or puts one right after *and*.",
          "*{wrong}* 漏掉了需要的逗号，或者把逗号放在了 *and* 后面。",
        ],
      ],
    ),
  ],
});

const sentenceClues = topic("vocabulary", {
  id: "using-the-sentence-to-find-meaning",
  title: ["Using the Sentence to Find a Word's Meaning", "用句子猜词义"],
  summary: ["Use the other words of a sentence to work out what a new word means.", "用句子里的其他词推想一个新词的意思。"],
  intro: [
    "Zoe reads: *The puppy was so **tiny** that it fit in my hand.* She does not know *tiny*. But a puppy that fits in a hand must be very small! The rest of the sentence told her what **tiny** means.",
    "佐伊读到：*The puppy was so **tiny** that it fit in my hand.* 她不认识 *tiny*。可是能放进手心的小狗一定很小！句子的其余部分告诉了她 **tiny** 的意思。",
  ],
  after: ["describing-words"],
  xp: 10,
  points: [
    choose(
      "what-the-word-means",
      ["What the Word Means", "这个词是什么意思"],
      [
        "Read the whole sentence and find the words that tell about the new word. *The soup was so **scalding** that I had to wait for it to cool.* Waiting for it to cool tells you **scalding** means very hot.\n\n> **Watch out.** Try your meaning in place of the word; if the sentence no longer makes sense, look for another clue.",
        "把整个句子读完，找出说明这个新词的那些词。*The soup was so **scalding** that I had to wait for it to cool.* 要等它变凉，说明 **scalding** 的意思是很烫。\n\n> **注意。** 把你猜的意思放回句子里替换这个词；如果句子说不通了，就再找别的线索。",
      ],
      ["What does the word in bold mean?", "加粗的词是什么意思？"],
      `
      The puppy was so **tiny** that it fit in my hand.|very small|very loud|very fast
      The soup was **scalding**, so I waited for it to cool.|very hot|very cold|very sweet
      The room was **silent**; no one made a sound.|very quiet|very big|very bright
      Ben was **famished** and ate three bowls of rice.|very hungry|very sleepy|very wet
      The hill was so **steep** that we had to climb slowly.|going up sharply|flat and low|soft and green
      The baby **sobbed** and tears ran down her face.|cried hard|laughed|slept
      The lamp was **dim**, so it was hard to read.|not bright|very new|very hot
      Mia **gazed** at the stars for a long time.|looked|ran|sang
      The old shoes were **worn**, with holes in the toes.|used a lot|very clean|too big
      Leo was **drowsy** and his eyes kept closing.|sleepy|angry|hungry
      The road was **slick** with ice, and the car slid.|slippery|dusty|bumpy
      Grandpa Wei **chuckled** at the funny joke.|laughed softly|shouted|cried
      The box was **enormous**; it was bigger than our car.|very big|very small|very light
      The kitten was **timid** and hid when people came.|shy|brave|noisy
      The puppy was **soaked** after running in the rain.|very wet|very dry|very small
      The cave was **gloomy**, with hardly any light.|dark|sunny|noisy
      Sam **dashed** to the bus so he would not miss it.|ran fast|walked slowly|sat down
      The old bridge was **fragile**, so only one person crossed at a time.|easy to break|very strong|very new
      The bread was **stale** and hard to chew.|old and dry|warm and fresh|sweet
      Kim **whispered** so the baby would not wake up.|spoke very quietly|shouted|sang loudly
      The mountain was **gigantic**; we could see it from far away.|very big|very small|very flat
      `,
      (right, shown) => [
        `It means **${right}**.\n\n**Check.** Put *${right}* in place of the word in bold: *${shown.replace(/\*\*[^*]+\*\*/u, right)}* The sentence still makes sense.`,
        `意思是 **${right}**。\n\n**检验。** 用 *${right}* 替换加粗的词再读一遍，句子仍然说得通。`,
      ],
      [
        [
          "*{wrong}* does not fit the clue in the sentence; read the rest of it again.",
          "*{wrong}* 和句子里的线索对不上；再读一遍句子的其余部分。",
        ],
        ["Put *{wrong}* in place of the word: the sentence no longer makes sense.", "把 *{wrong}* 放回句子里替换这个词，句子就说不通了。"],
      ],
    ),
  ],
});

const endings = topic("vocabulary", {
  id: "endings-that-change-a-word",
  title: ["Endings That Change a Word", "改变词的词尾"],
  summary: [
    "Find the base word in *looks*, *looked* and *looking*, and tell what the ending adds.",
    "找出 *looks*、*looked*、*looking* 里的基础词，说出词尾增加了什么意思。",
  ],
  intro: [
    "Leo sees *jumped* and stops. Then he covers the **-ed** with his finger: *jump*! He knows that word. The ending only tells that it already happened. Finding the **base word** first makes a long word easy.",
    "利奥看到 *jumped* 停住了。然后他用手指盖住 **-ed**：*jump*！这个词他认识。词尾只是说明事情已经发生了。先找出**基础词**，长词就容易了。",
  ],
  after: ["past-tense-with-ed"],
  xp: 10,
  points: [
    typed(
      "the-base-word",
      ["The Base Word", "基础词"],
      [
        "Cover the ending, **-s**, **-ed** or **-ing**, and read what is left: *look*s, *look*ed, *look*ing all have the base word **look**. The ending tells more: **-ed** already happened, **-ing** is happening now, **-s** is one person doing it.\n\n> **Watch out.** Some words just end in those letters without an ending: *red*, *sing* and *bus* have no base word inside.",
        "盖住词尾 **-s**、**-ed** 或 **-ing**，读剩下的部分：*look*s、*look*ed、*look*ing 的基础词都是 **look**。词尾多说明了一点：**-ed** 是已经发生，**-ing** 是正在发生，**-s** 是一个人在做。\n\n> **注意。** 有的词只是碰巧以这些字母结尾，并不是加了词尾：*red*、*sing*、*bus* 里没有藏着基础词。",
      ],
      ["Type the base word.", "键入基础词。"],
      typedLines(`
      looking|look|looki|king
      jumped|jump|jumpe|ped
      helps|help|hel|elps
      playing|play|playi|ing
      walked|walk|walke|alked
      reads|read|rea|ads
      kicking|kick|kicki|king
      painted|paint|painte|ted
      sings|sing|sin|ings
      melting|melt|melti|ting
      cooked|cook|cooke|ked
      climbs|climb|clim|imbs
      pulling|pull|pulli|ling
      rested|rest|reste|sted
      `),
      (right, shown) => [
        `The base word is **${right}**.\n\n**Check.** Cover the ending of **${shown}**: what is left, *${right}*, is a whole word you know, and the ending only tells when or who.`,
        `基础词是 **${right}**。\n\n**检验。** 盖住 **${shown}** 的词尾：剩下的 *${right}* 是一个你认识的完整的词，词尾只说明时间或是谁。`,
      ],
      kindsNot([
        ["*{wrong}* keeps a letter of the ending; cover the whole ending.", "*{wrong}* 留下了词尾的一个字母；要把整个词尾盖住。"],
        ["*{wrong}* is the end of the word, not its base; the base comes first.", "*{wrong}* 是词的后半部分，不是基础词；基础词在前面。"],
      ]),
    ),
    typed(
      "what-the-ending-tells",
      ["What the Ending Tells", "词尾说明了什么"],
      [
        "Read the ending and the rest of the sentence together. *Yesterday I **cooked** rice*: **-ed**, already happened. *Look, Dad is **cooking**!*: **-ing**, happening now. *Mom **cooks** every day*: **-s**, one person does it.\n\n> **Watch out.** Words such as *yesterday* and *now* in the sentence must agree with the ending you choose.",
        "把词尾和句子的其余部分一起读。*Yesterday I **cooked** rice*：**-ed**，已经发生了。*Look, Dad is **cooking**!*：**-ing**，正在发生。*Mom **cooks** every day*：**-s**，一个人经常做。\n\n> **注意。** 句子里的 *yesterday*、*now* 这样的词，必须和你选的词尾一致。",
      ],
      ["Type the word in brackets with the ending that fits the sentence.", "给括号里的词加上适合句子的词尾，键入它。"],
      typedLines(
        `
      Yesterday I ___ rice with Grandpa Wei.|cooked|cooking|cooks
      Look, Dad is ___ dinner now!|cooking|cooked|cooks
      Last night we ___ a movie.|watched|watching|watches
      The baby is ___ right now.|sleeping|slept|sleeps
      Yesterday Zoe ___ her room.|cleaned|cleaning|cleans
      Shh, Leo is ___ a book.|reading|reads|readed
      Last week Mia ___ her grandma.|visited|visiting|visits
      My cat ___ milk every morning.|drinks|drinking|drinked
      We ___ in the snow yesterday.|played|playing|plays
      The kids are ___ a song now.|singing|sang|sings
      Sam ___ the door last night.|locked|locking|locks
      The bird is ___ a nest now.|building|built|builds
      Mom ___ to work every day.|walks|walked|walking
      Yesterday it ___ all day.|rained|raining|rains
      `,
        (r) => (r.slice(1).find((w) => w.endsWith("ing")) ?? "").replace(/ing$/u, ""),
      ),
      (right, shown) => [
        `${filled(shown, right)}\n\n**Check.** Find the time clue in the sentence: ${/(Yesterday|Last|last|yesterday)/u.test(shown) ? "*yesterday* or *last* means it already happened, so the word takes **-ed** (or its past form)." : /(now|Look|Shh)/u.test(shown) ? "*now* means it is happening, so the word takes **-ing** after *is* or *are*." : "*every* means it happens again and again, and one person does it, so the word takes **-s**."}`,
        `${filled(shown, right)}\n\n**检验。** 找出句子里的时间线索：${/(Yesterday|Last|last|yesterday)/u.test(shown) ? "*yesterday* 或 *last* 表示已经发生，所以用 **-ed**（或它的过去形式）。" : /(now|Look|Shh)/u.test(shown) ? "*now* 表示正在发生，所以在 *is* 或 *are* 后面用 **-ing**。" : "*every* 表示经常发生，又是一个人做，所以加 **-s**。"}`,
      ],
      kindsNot([
        ["*{wrong}* tells a different time from the clue in the sentence.", "*{wrong}* 说的时间和句子里的线索不一致。"],
        [
          "*{wrong}* does not fit the words around it; check *is*, *are* and who does it.",
          "*{wrong}* 和旁边的词不搭配；看看 *is*、*are* 和是谁在做。",
        ],
      ]),
    ),
  ],
});

const sorting = topic("vocabulary", {
  id: "sorting-and-defining-words",
  title: ["Sorting and Defining Words", "给词分类和下定义"],
  summary: [
    "Sort words into groups, and tell what a word means by its group and what makes it special.",
    "把词分成几组，并用它所属的组和它的特点说明一个词的意思。",
  ],
  intro: [
    "Amara plays a guessing game with Grandpa Wei. *It is a bird that cannot fly and swims in cold seas.* *A penguin!* he says. Amara named the **group**, a bird, and then what makes it **special**. That is how to define a word.",
    "阿玛拉和魏爷爷玩猜谜游戏。*It is a bird that cannot fly and swims in cold seas.* 爷爷说：*企鹅！* 阿玛拉先说出了它的**类别**，鸟，再说出它的**特点**。这就是给词下定义的方法。",
  ],
  after: ["naming-words"],
  xp: 10,
  points: [
    choose(
      "the-group",
      ["The Group", "所属的组"],
      [
        "Words that name things can be put in groups: *apple*, *pear* and *plum* are **fruits**; *bus*, *car* and *train* are things that **take you places**. Ask *what kind of thing is it?*\n\n> **Watch out.** Things found together are not always in one group: a *spoon* is used to eat soup, but it is not a food.",
        "表示东西的词可以分组：*apple*、*pear*、*plum* 是**水果**；*bus*、*car*、*train* 是**交通工具**。问一问*它是哪一类东西？*\n\n> **注意。** 常在一起出现的东西不一定是同一组：*spoon* 用来喝汤，但它不是食物。",
      ],
      ["Which word belongs in this group?", "哪个词属于这一组？"],
      `
      fruits: apple, pear, ___|plum|spoon|carrot
      animals with wings: duck, owl, ___|bee|cow|nest
      things that take you places: bus, car, ___|train|road|ticket
      colors: red, green, ___|blue|paint|sky
      clothes: hat, coat, ___|sock|bed|closet
      things you can play: drum, flute, ___|piano|song|ears
      weather: rain, snow, ___|wind|umbrella|boots
      shapes: circle, square, ___|triangle|box|pencil
      body parts: arm, leg, ___|knee|glove|shoe
      tools: hammer, saw, ___|drill|nail|wood
      vegetables: carrot, pea, ___|bean|plum|fork
      furniture: bed, chair, ___|table|pillow|room
      animals that live in water: fish, crab, ___|whale|boat|net
      drinks: milk, juice, ___|water|cup|straw
      `,
      (right, shown) => [
        `**${right}** belongs with *${shown.split(": ")[1]?.replace(", ___", "")}*.\n\n**Check.** Ask *is ${right} one of the ${shown.split(":")[0]}?* Yes, so it fits the group, while each other word only goes with those things or is of another kind.`,
        `**${right}** 和 *${shown.split(": ")[1]?.replace(", ___", "")}* 是一组。\n\n**检验。** 问一问*${right} 属于 ${shown.split(":")[0]} 吗？* 属于，所以它在这一组里；其他词只是和这些东西有关，或者是另一类。`,
      ],
      [
        [
          "*{wrong}* is used with these things or found near them, but it is not one of them.",
          "*{wrong}* 和这些东西一起用或常在它们旁边，但它不是这一类。",
        ],
        ["*{wrong}* belongs to another group.", "*{wrong}* 属于另一组。"],
      ],
    ),
    choose(
      "group-and-what-is-special",
      ["Its Group and What Is Special", "所属的组和特点"],
      [
        "To tell what a word means, name its **group**, then what makes it **different** from the others in that group: *A duck is a **bird** that **swims and quacks**.*\n\n> **Watch out.** Naming only the group, *A duck is a bird.*, could be about any bird; add what is special about this one.",
        "说明一个词的意思时，先说出它的**组别**，再说出它和同组其他东西**不同**的地方：*A duck is a **bird** that **swims and quacks**.*\n\n> **注意。** 只说组别，*A duck is a bird.*，可能是任何一种鸟；要加上这一种的特点。",
      ],
      ["Which sentence tells best what the word means?", "哪句话最能说明这个词的意思？"],
      `
      duck|A duck is a bird that swims and quacks.|A duck is a bird.|A duck is yellow.
      tiger|A tiger is a big cat with orange fur and black stripes.|A tiger is an animal.|A tiger is in the zoo.
      spoon|A spoon is a tool for eating soup or cereal.|A spoon is a thing.|A spoon is in the kitchen.
      apple|An apple is a round fruit that grows on a tree.|An apple is food.|An apple is red.
      bus|A bus is a big car that carries many people.|A bus is a car.|A bus is on the road.
      owl|An owl is a bird that hunts at night.|An owl is a bird.|An owl is brown.
      boot|A boot is a shoe that covers your foot and ankle.|A boot is a shoe.|A boot is black.
      shark|A shark is a big fish with sharp teeth.|A shark is a fish.|A shark is in the sea.
      bed|A bed is furniture that you sleep on.|A bed is furniture.|A bed is soft.
      carrot|A carrot is an orange vegetable that grows under the ground.|A carrot is a vegetable.|A carrot is long.
      drum|A drum is an instrument that you hit to make a beat.|A drum is an instrument.|A drum is loud.
      kitten|A kitten is a baby cat.|A kitten is an animal.|A kitten is soft.
      `,
      (right, shown) => [
        `**${right}**\n\n**Check.** It names the group of *${shown}* and then what makes it different from the others in that group, so it could not be about anything else.`,
        `**${right}**\n\n**检验。** 这句话说出了 *${shown}* 的组别，又说出了它和同组其他东西不同的地方，所以不会是在说别的东西。`,
      ],
      [
        [
          "*{wrong}* names only the group; it could be about many other things in that group.",
          "*{wrong}* 只说了组别，同组的很多东西都可以这么说。",
        ],
        ["*{wrong}* tells one detail but not what kind of thing it is.", "*{wrong}* 只说了一个细节，没有说它是哪一类东西。"],
      ],
    ),
  ],
});

const shades = topic("vocabulary", {
  id: "look-peek-and-stare",
  title: ["Look, Peek and Stare", "look、peek 和 stare"],
  summary: [
    "Tell apart words that are close in meaning, such as *look*, *peek*, *glance* and *stare*, or *big* and *huge*.",
    "分辨意思相近的词，比如 *look*、*peek*、*glance*、*stare*，或 *big* 和 *huge*。",
  ],
  intro: [
    "Mia **peeks** at her birthday present through a crack in the box. Leo **stares** at the cake for a whole minute. Both are looking, but in different ways! Choosing the exact word makes a sentence show what really happens.",
    "米娅透过盒子的缝**偷看**（**peeks**）她的生日礼物。利奥**盯着**（**stares**）蛋糕看了整整一分钟。两个人都在看，但方式不同！选准确的词，句子才能表现出真正发生了什么。",
  ],
  after: ["describing-words", "action-words"],
  xp: 10,
  points: [
    choose(
      "the-exact-word",
      ["The Exact Word", "准确的词"],
      [
        "Close words differ in **how** or **how much**. To **peek** is to look quickly and secretly; to **glance** is to look for a moment; to **stare** is to look for a long time. *Big*, *large*, *huge*, *giant* go from big to very, very big.\n\n> **Watch out.** Read the whole sentence for the clue, such as *for a long time* or *quickly*, before you choose.",
        "相近的词不同在**怎样**或**多少**。**peek** 是快速地偷偷看；**glance** 是看一眼；**stare** 是盯着看很久。*big*、*large*、*huge*、*giant* 从大到非常非常大。\n\n> **注意。** 选之前把整个句子读完，找到 *for a long time*、*quickly* 这样的线索。",
      ],
      ["Which word fits the sentence best?", "哪个词最适合这个句子？"],
      `
      Mia ___ at her present through a crack in the box, so no one would see.|peeked|stared|shouted
      Leo ___ at the cake for a long, long time.|stared|glanced|peeked
      I ___ at the clock for just a second.|glanced|stared|gazed
      The baby ___ quietly in her bed.|slept|ran|yelled
      The elephant was ___, bigger than a house!|huge|little|tiny
      The ant was so ___ that I needed a magnifying glass.|tiny|big|giant
      The kids ___ down the hall to be first in line.|raced|crept|strolled
      The cat ___ slowly toward the bird, without a sound.|crept|raced|stomped
      Ben ___ his feet because he was angry.|stomped|tiptoed|skipped
      Zoe ___ so she would not wake the baby.|tiptoed|stomped|marched
      The soup was ___, so I blew on it.|hot|cool|frozen
      The pond was ___ solid, and we skated on it.|frozen|cool|warm
      Grandpa Wei ___ softly at the joke.|chuckled|roared|cried
      The crowd ___ with laughter at the clown.|roared|chuckled|whispered
      `,
      (right, shown) => [
        `${filled(shown, right)}\n\n**Check.** Find the clue in the sentence that tells how or how much; **${right}** matches it, while the close words would show something a little different.`,
        `${filled(shown, right)}\n\n**检验。** 找出句子里说明“怎样”或“多少”的线索；**${right}** 和它对得上，而相近的词表现的会稍有不同。`,
      ],
      [
        [
          "*{wrong}* is close, but it does not match the clue in the sentence about how or how much.",
          "*{wrong}* 意思相近，但和句子里关于“怎样”或“多少”的线索对不上。",
        ],
        ["*{wrong}* means something quite different here.", "*{wrong}* 在这里的意思差得比较远。"],
      ],
    ),
  ],
});

/** languageStandards1 are the grade 1 topics of language and words that CCSS asks beyond the first sentences. */
export const languageStandards1: readonly TopicDef[] = [
  matchingVerbs,
  thisAndThat,
  joining,
  whereAndWhen,
  commands,
  commas,
  sentenceClues,
  endings,
  sorting,
  shades,
];
