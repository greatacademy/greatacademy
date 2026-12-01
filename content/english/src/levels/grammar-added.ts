// The grammar the Ministry's standards ask of the levels beyond the first topics (docs/english-curriculum.md §16.5):
// where English grammar differs from Chinese, for A2; the future in the past, for B1 (senior required); and the
// analysis of long sentences by their phrases, for B2 (senior selective required).

import { type TopicDef, t } from "@ga/content";
import { typed } from "@ga/subject-english";
import { type } from "../native/grade-5/kit.ts";
import { choose, field, type Label, label, rows, topic } from "../native/grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

/** DIFFERENCES name each place where English grammar differs from Chinese, as the labels of a sentence. */
const DIFFERENCES = {
  "the verb's past form": L(
    "动词的过去式",
    "English marks the time on the verb itself: *go* becomes *went*; Chinese adds a word such as 了 or 昨天 and leaves the verb alone.",
    "英语把时间标在动词本身上：*go* 变成 *went*；汉语加“了”“昨天”这样的词，动词不变。",
    "The verb's form is not what went wrong here.",
    "这里出错的不是动词的形式。",
  ),
  "the -s for more than one": L(
    "表示多个的 -s",
    "English adds *-s* to a noun for more than one, even after a number; Chinese says 三本书 with no ending.",
    "英语名词表示多个时要加 *-s*，即使前面有数字；汉语说“三本书”，名词不加词尾。",
    "The noun's number is not what went wrong here.",
    "这里出错的不是名词的单复数。",
  ),
  "an article": L(
    "冠词",
    "English puts *a*, *an* or *the* before most single nouns; Chinese has no articles.",
    "英语在大多数单数名词前加 *a*、*an* 或 *the*；汉语没有冠词。",
    "No *a*, *an* or *the* is missing or wrong here.",
    "这里没有缺少或用错 *a*、*an*、*the*。",
  ),
  "a joining word": L(
    "连接词",
    "English uses one joining word between two clauses: *although* or *but*, *because* or *so*, never both, as Chinese does with 虽然……但是 and 因为……所以.",
    "英语两个分句之间只用一个连接词：*although* 或 *but*，*because* 或 *so*，不能像汉语“虽然……但是”“因为……所以”那样成对使用。",
    "The words that join the clauses are not what went wrong here.",
    "这里出错的不是连接分句的词。",
  ),
  "a missing verb": L(
    "缺少动词",
    "Every English sentence needs a verb; before an adjective it is a form of *be*, while Chinese says 她很高 with no verb.",
    "英语每个句子都需要动词；形容词前要用 *be* 的某种形式，而汉语说“她很高”，不用动词。",
    "The sentence already has its verb.",
    "这个句子已经有动词了。",
  ),
} as const;

const compared = topic("grammar", {
  id: "english-and-chinese-grammar-compared",
  title: ["English and Chinese Grammar Compared", "英汉语法对比"],
  summary: [
    "Find where an English sentence follows Chinese grammar instead of English: the verb's past form, the -s for more than one, an article, a joining word, or a missing *be*.",
    "找出英语句子在哪里照搬了汉语语法：动词时态、复数词尾、冠词、连接词，或者缺少 *be*。",
  ],
  intro: [
    "A Chinese speaker writes: *Yesterday I go to the park and see three bird.* Every word is English, but the grammar is Chinese: Chinese shows the past with *yesterday* and leaves the verb alone, and says 三只鸟 without the -s for more than one. English changes the words themselves: *Yesterday I **went** to the park and **saw** three **birds**.* Knowing where the two languages differ shows you where to check your own sentences.",
    "说汉语的人写道：*Yesterday I go to the park and see three bird.* 每个词都是英语，语法却是汉语的：汉语用“昨天”表示过去，动词不变，说“三只鸟”也不加复数词尾。英语则要改变词本身：*Yesterday I **went** to the park and **saw** three **birds**.* 知道两种语言在哪里不同，就知道该在哪里检查自己的句子。",
  ],
  after: ["past-simple-irregular", "plural-nouns-with-s", "subordinating-conjunctions"],
  xp: 20,
  points: [
    label(
      "where-chinese-shows-through",
      ["Where Chinese Shows Through", "汉语的痕迹在哪里"],
      [
        "Five differences cause most of the mistakes that Chinese speakers make in English grammar. English changes the **verb** for the past; adds **-s** for more than one; puts **a**, **an** or **the** before most single nouns; joins two clauses with **one** joining word, not a pair like 虽然……但是; and needs a **verb**, often *be*, before an adjective.\n\n> **Watch out.** Read the sentence as an English speaker would, and ask which of the five it breaks.",
        "说汉语的人在英语语法上犯的错，大多出在五个不同之处。英语表示过去要改变**动词**；表示多个要加 **-s**；大多数单数名词前要加 **a**、**an** 或 **the**；两个分句只用**一个**连接词，不像“虽然……但是”那样成对；形容词前需要**动词**，常常是 *be*。\n\n> **注意。** 像说英语的人那样读这个句子，问一问它违反了五条中的哪一条。",
      ],
      ["This sentence follows Chinese grammar. What does it get wrong?", "这个句子照搬了汉语语法。它错在哪里？"],
      `
      Yesterday I go to the park with my cousin.|the verb's past form
      Last year we visit Beijing for the first time.|the verb's past form
      She finish her homework an hour ago.|the verb's past form
      I have three brother and one sister.|the -s for more than one
      There are many interesting book in the library.|the -s for more than one
      We bought five apple at the market.|the -s for more than one
      I saw elephant at the zoo today.|an article
      My father is engineer in a big company.|an article
      I want to buy new bike for my birthday.|an article
      Although it was raining, but we went out.|a joining word
      Because I was tired, so I went to bed early.|a joining word
      Although he is rich, but he is not happy.|a joining word
      My sister very tall.|a missing verb
      This book very interesting.|a missing verb
      The weather today cold and windy.|a missing verb
      `,
      DIFFERENCES,
      (right, shown, entry) => [
        `It gets **${right}** wrong. ${entry.why[0]}\n\n**Check.** Read *${shown}* again and find the place: ${right === "the verb's past form" ? "a word of past time, but a present verb" : right === "the -s for more than one" ? "a number or *many*, but a noun without *-s*" : right === "an article" ? "a single noun with no *a*, *an* or *the* before it" : right === "a joining word" ? "two joining words for one pair of clauses" : "an adjective with no verb before it"}.`,
        `错在**${entry.zh}**。${entry.why[1]}\n\n**检验。** 再读一遍这个句子，找出那个地方：${right === "the verb's past form" ? "有表示过去的词，动词却是现在时" : right === "the -s for more than one" ? "有数字或 *many*，名词却没加 *-s*" : right === "an article" ? "单数名词前没有 *a*、*an* 或 *the*" : right === "a joining word" ? "一对分句用了两个连接词" : "形容词前没有动词"}。`,
      ],
    ),
    choose(
      "the-english-way",
      ["The English Way", "英语的说法"],
      [
        "To fix a sentence that follows Chinese grammar, change only what English needs: put the verb in the past, add *-s*, add *a*, *an* or *the*, drop one of the two joining words, or add *is*, *are* or *was*. Keep the rest of the sentence as it is.\n\n> **Watch out.** A sentence can break more than one rule: check all five before you choose.",
        "改正照搬汉语语法的句子时，只改英语需要改的地方：把动词变成过去式、加 *-s*、加 *a*、*an* 或 *the*、去掉两个连接词中的一个，或者加上 *is*、*are*、*was*。句子的其他部分保持不变。\n\n> **注意。** 一个句子可能违反不止一条规则：选之前要把五条都检查一遍。",
      ],
      ["Which sentence says it the English way?", "哪个句子是英语的说法？"],
      `
      Yesterday I go to the park and see three bird.|Yesterday I went to the park and saw three birds.|Yesterday I went to the park and saw three bird.|Yesterday I go to the park and see three birds.
      Although it was raining, but we went out.|Although it was raining, we went out.|Although it was raining, but we were went out.|It was raining, although but we went out.
      My father is engineer.|My father is an engineer.|My father engineer.|My father is the engineers.
      Because I was tired, so I went to bed early.|Because I was tired, I went to bed early.|Because I tired, so I went to bed early.|I was tired, because so I went to bed early.
      This book very interesting.|This book is very interesting.|This book very interestings.|This is book very interesting.
      Last week she buy two new dress.|Last week she bought two new dresses.|Last week she bought two new dress.|Last week she buys two new dresses.
      I saw elephant and two tiger at the zoo.|I saw an elephant and two tigers at the zoo.|I saw elephant and two tigers at the zoo.|I saw an elephant and two tiger at the zoo.
      Yesterday the weather cold, so we stay at home.|Yesterday the weather was cold, so we stayed at home.|Yesterday the weather cold, so we stayed at home.|Yesterday the weather was cold, so we stay at home.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Compare it with *${shown}* and find each change English needed.`,
        `${right}\n\n**检验。** 把它和原句比较，找出英语需要改的每一处。`,
      ],
      [
        ["*{wrong}* fixes one difference but leaves another.", "*{wrong}* 改对了一处不同，却留下了另一处。"],
        ["*{wrong}* still follows Chinese grammar somewhere.", "*{wrong}* 仍有地方照搬了汉语语法。"],
      ],
    ),
  ],
});

// A sentence said or thought and the same in the past: shown|canonical|wrong|wrong
const futureLines = rows(`
  She said, "I will call you tomorrow."|She said she would call me the next day.|She said she will call me the next day.|She said she would called me the next day.
  Tom said, "I am going to buy a bike."|Tom said he was going to buy a bike.|Tom said he is going to buy a bike.|Tom said he was going buy a bike.
  I thought, "It will rain."|I thought it would rain.|I thought it will rain.|I thought it would rained.
  They said, "We will win the match."|They said they would win the match.|They said they will win the match.|They said they would won the match.
  Mum said, "The bus is about to leave."|Mum said the bus was about to leave.|Mum said the bus is about to leave.|Mum said the bus was about leave.
  He promised, "I will help you."|He promised he would help me.|He promised he will help me.|He promised he would helped me.
  We hoped, "The weather will be fine."|We hoped the weather would be fine.|We hoped the weather will be fine.|We hoped the weather would was fine.
  Anna said, "I am going to study medicine."|Anna said she was going to study medicine.|Anna said she is going to study medicine.|Anna said she going to study medicine.
`);

const futureInThePast = topic("grammar", {
  id: "the-future-in-the-past",
  title: ["The Future in the Past", "过去将来时"],
  summary: [
    "Tell of something that was still in the future at a past moment with *would*, *was going to*, *was about to* and *was to*.",
    "用 *would*、*was going to*、*was about to* 和 *was to* 讲述在过去某一时刻还是将来的事。",
  ],
  intro: [
    "In 2010, Li Na was a young player. Nobody knew she **would** win the French Open the next year. From where we stand, 2011 is the past; from 2010, it was still the future. English looks forward from a past moment with **would**, **was going to**, **was about to** and **was to**: *She said she **would** call. We **were going to** leave, but it rained.*",
    "2010 年，李娜还是一名年轻选手。没人知道她第二年**会**赢得法网冠军。从现在看，2011 年已是过去；从 2010 年看，它还是将来。英语从过去某一时刻向前看，用 **would**、**was going to**、**was about to** 和 **was to**：*She said she **would** call.*（她说她会打电话。）*We **were going to** leave, but it rained.*（我们本打算走，可是下雨了。）",
  ],
  after: ["reported-speech", "be-going-to"],
  xp: 20,
  points: [
    choose(
      "looking-forward-from-the-past",
      ["Looking Forward from the Past", "从过去向前看"],
      [
        "Each form looks forward from a past moment. **Would** tells of a later event, often after *said*, *thought* or *knew*: *I knew she would come.* **Was going to** tells of a plan, often one that did not happen: *We were going to fly, but the airport closed.* **Was about to** tells of something just going to happen: *I was about to leave when the phone rang.* **Was to** tells of what was arranged or fated: *He was to become king.*\n\n> **Watch out.** After a past verb such as *said* or *thought*, *will* becomes *would* and *am going to* becomes *was going to*.",
        "每种形式都从过去某一时刻向前看。**would** 表示之后发生的事，常在 *said*、*thought*、*knew* 之后：*I knew she would come.*（我知道她会来。）**was going to** 表示计划，常常是没有实现的计划：*We were going to fly, but the airport closed.*（我们本打算坐飞机，可是机场关闭了。）**was about to** 表示马上就要发生的事：*I was about to leave when the phone rang.*（我正要走，电话响了。）**was to** 表示已安排好或注定的事：*He was to become king.*（他后来注定成为国王。）\n\n> **注意。** 在 *said*、*thought* 这样的过去式动词之后，*will* 变成 *would*，*am going to* 变成 *was going to*。",
      ],
      ["Which words complete the sentence?", "哪个选项能补全句子？"],
      `
      I knew she ___ come, because she had promised.|would|will|would to
      We ___ fly to Paris, but the airport closed because of snow.|were going to|are going to|will
      I ___ leave the house when the phone rang.|was about to|am about to|will about to
      Nobody guessed that the shy boy ___ become a famous singer.|would|will|would to
      She said she ___ meet us at six, but she never came.|was going to|is going to|will going to
      The train ___ leave, so we ran to the platform.|was about to|is about to|would about to
      In 1960 he was a poor student; twenty years later he ___ lead the company.|was to|is to|will to
      I thought the test ___ be easy, but it was very hard.|would|will|would to
      They ___ build a bridge here, but the plan was dropped.|were going to|are going to|will
      The ship ___ sink before morning, though nobody on board knew it yet.|was to|is to|will to
      `,
      (right, shown) => [
        `*${right}*: from a past moment, it looks forward to what came after.\n\n**Check.** Read it whole: *${shown.replace("___", `**${right}**`)}*`,
        `*${right}*：从过去某一时刻向前看之后的事。\n\n**检验。** 把整句读一遍：*${shown.replace("___", `**${right}**`)}*`,
      ],
      [
        [
          "*{wrong}* looks forward from now, not from the past moment of the sentence.",
          "*{wrong}* 是从现在向前看，而不是从句子里的过去时刻。",
        ],
        ["*{wrong}* is not a correct form.", "*{wrong}* 不是正确的形式。"],
      ],
    ),
    type(
      "moving-the-future-into-the-past",
      ["Moving the Future into the Past", "把将来移到过去"],
      [
        'When you tell later what someone said or thought about the future, move it back: *will* becomes *would*, *am*, *is* or *are going to* becomes *was* or *were going to*, and *is about to* becomes *was about to*. Change the pronouns and times to fit: *"I will call you tomorrow"* becomes *She said she would call me the next day.*\n\n> **Watch out.** The verb after *would* or *going to* stays in its base form: *would call*, not *would called*.',
        '事后转述某人对将来说过或想过的话时，要往后移：*will* 变成 *would*，*am*、*is*、*are going to* 变成 *was* 或 *were going to*，*is about to* 变成 *was about to*。代词和时间也要相应改变：*"I will call you tomorrow"* 变成 *She said she would call me the next day.*\n\n> **注意。** *would* 或 *going to* 后面的动词保持原形：*would call*，不是 *would called*。',
      ],
      [
        "Write what was said or thought as a sentence in the past, keeping the words given.",
        "把说过或想过的话写成过去时的句子，保留所给的词。",
      ],
      futureLines.map((r) => typed(field(r, 0), field(r, 1), [field(r, 2), field(r, 3)])),
      (right, shown) => [
        `${right}\n\n**Check.** In *${shown}*, the future form moved one step back into the past, and the verb after it stayed in its base form.`,
        `${right}\n\n**检验。** 原句中表示将来的形式往过去移了一步，后面的动词保持原形。`,
      ],
      (wrong, right) =>
        t(
          `*${wrong}* keeps the future of now or changes the verb after it; it should be *${right}*.`,
          `*${wrong}* 保留了现在的将来时，或者改变了后面的动词；应该是 *${right}*。`,
        ),
    ),
  ],
});

const longSentences = topic("grammar", {
  id: "analyzing-long-sentences",
  title: ["Analyzing Long Sentences", "长句分析"],
  summary: [
    "Read a long sentence by finding its main clause first, then naming what each phrase or clause around it adds.",
    "先找出长句的主句，再说明它周围的每个短语或从句补充了什么。",
  ],
  intro: [
    "*Built in 1889 for a world's fair, the Eiffel Tower, which many Parisians at first called ugly, became the best-known symbol of France.* Long sentences like this are common in articles and exams. Strip away the extras and the core is short: *the Eiffel Tower became the best-known symbol of France.* The rest hangs on it: a **participial phrase** (*Built in 1889 …*), a **relative clause** (*which many Parisians …*). Find the core first, then the parts.",
    "*Built in 1889 for a world's fair, the Eiffel Tower, which many Parisians at first called ugly, became the best-known symbol of France.*（埃菲尔铁塔建于 1889 年，原为世界博览会而建，许多巴黎人起初说它丑，后来却成了法国最著名的象征。）这样的长句在文章和考试中很常见。去掉附加成分，核心很短：*the Eiffel Tower became the best-known symbol of France.* 其余部分都挂在它上面：一个**分词短语**（*Built in 1889 …*），一个**定语从句**（*which many Parisians …*）。先找核心，再找各个部分。",
  ],
  after: ["appositives", "participial-phrases"],
  xp: 20,
  points: [
    choose(
      "finding-the-core",
      ["Finding the Core", "找出主干"],
      [
        "Every long sentence has a **core**: the subject and verb of its main clause, with what completes them. To find it, set aside what is between commas, what begins with *which*, *who*, *that* or *where*, phrases that begin with an *-ing* or *-ed* form, and phrases that begin with a preposition. What remains must still be a whole sentence.\n\n> **Watch out.** The verb of a relative clause (*which many Parisians called*) is not the main verb.",
        "每个长句都有一个**主干**：主句的主语和谓语，加上补全它们的成分。找主干时，先把逗号之间的内容、以 *which*、*who*、*that*、*where* 开头的从句、以 *-ing* 或 *-ed* 形式开头的短语、以介词开头的短语放在一边。剩下的部分必须仍是一个完整的句子。\n\n> **注意。** 定语从句里的动词（*which many Parisians called*）不是主句的谓语。",
      ],
      ["What is the core of this sentence?", "这个句子的主干是什么？"],
      `
      Built in 1889 for a world's fair, the Eiffel Tower, which many Parisians at first called ugly, became the best-known symbol of France.|The Eiffel Tower became the best-known symbol of France.|Many Parisians at first called ugly.|Built in 1889 for a world's fair.
      The scientist who discovered penicillin, Alexander Fleming, noticed by chance that mould had killed the bacteria in a dish.|The scientist noticed that mould had killed the bacteria.|Alexander Fleming discovered penicillin.|Mould killed by chance in a dish.
      Walking along the river after dinner, my grandfather, a retired teacher, told me stories about his childhood in the village.|My grandfather told me stories about his childhood.|My grandfather was a retired teacher.|Walking along the river after dinner.
      The bridge that connects the two halves of the city, damaged in last year's earthquake, has finally been repaired.|The bridge has finally been repaired.|The bridge connects the two halves of the city.|Damaged in last year's earthquake.
      In the small mountain town where she grew up, the girl who later became a famous pianist practised on an old, out-of-tune piano.|The girl practised on an old, out-of-tune piano.|She grew up in the small mountain town.|The girl later became a famous pianist.
      Students who sleep less than seven hours a night, according to a recent study, find it harder to remember what they learned.|Students find it harder to remember what they learned.|Students sleep less than seven hours a night.|According to a recent study.
      Hoping to reach the summit before dark, the climbers, exhausted by the thin air, pushed on through the snow.|The climbers pushed on through the snow.|The climbers were exhausted by the thin air.|Hoping to reach the summit before dark.
      The old library, whose shelves held more than a million books, was turned into a museum after the new one opened.|The old library was turned into a museum.|Its shelves held more than a million books.|After the new one opened.
      `,
      (right, shown) => [
        `${right}\n\n**Check.** Set aside the phrases and clauses around it in *${shown.slice(0, 50)}…*: this is what is left, and it is a whole sentence.`,
        `${right}\n\n**检验。** 把周围的短语和从句放在一边：剩下的就是它，而且是一个完整的句子。`,
      ],
      [
        ["*{wrong}* comes from a clause or phrase that hangs on the core.", "*{wrong}* 来自挂在主干上的从句或短语。"],
        ["*{wrong}* is a phrase or a clause that cannot stand as the core.", "*{wrong}* 是一个不能充当主干的短语或从句。"],
      ],
    ),
    label(
      "naming-the-part",
      ["Naming the Part", "说出成分"],
      [
        "Around the core, four kinds of part are common. A **relative clause** begins with *who*, *which*, *that*, *whose* or *where* and describes a noun. A **participial phrase** begins with an *-ing* or *-ed* form: *Walking along the river*, *Built in 1889*. An **appositive** is a noun phrase that renames the noun beside it: *my grandfather, **a retired teacher***. A **prepositional phrase** begins with a preposition such as *in*, *after* or *according to*.\n\n> **Watch out.** An appositive has no verb; a relative clause always has one.",
        "主干周围常见四种成分。**定语从句**以 *who*、*which*、*that*、*whose* 或 *where* 开头，修饰一个名词。**分词短语**以 *-ing* 或 *-ed* 形式开头：*Walking along the river*、*Built in 1889*。**同位语**是给旁边的名词换个说法的名词短语：*my grandfather, **a retired teacher***。**介词短语**以 *in*、*after*、*according to* 等介词开头。\n\n> **注意。** 同位语没有动词；定语从句总有动词。",
      ],
      ["What kind of part is the phrase in bold?", "粗体部分是哪种成分？"],
      `
      The Eiffel Tower, **which many Parisians at first called ugly**, became a symbol of France.|a relative clause
      The girl **who later became a famous pianist** practised on an old piano.|a relative clause
      The old library, **whose shelves held a million books**, became a museum.|a relative clause
      **Built in 1889 for a world's fair**, the Eiffel Tower is 330 meters tall.|a participial phrase
      **Walking along the river**, my grandfather told me stories.|a participial phrase
      The climbers, **exhausted by the thin air**, pushed on through the snow.|a participial phrase
      My grandfather, **a retired teacher**, told me stories about his childhood.|an appositive
      The scientist, **Alexander Fleming**, noticed the mould by chance.|an appositive
      Beijing, **the capital of China**, has more than twenty million people.|an appositive
      **According to a recent study**, students need more sleep.|a prepositional phrase
      **In the small mountain town**, the girl practised every day.|a prepositional phrase
      The museum finally opened **after a long delay**.|a prepositional phrase
      `,
      {
        "a relative clause": L(
          "定语从句",
          "It begins with a relative word and has its own verb, describing the noun before it.",
          "它以关系词开头，有自己的动词，修饰前面的名词。",
          "It does not begin with *who*, *which*, *that*, *whose* or *where*.",
          "它不以 *who*、*which*、*that*、*whose* 或 *where* 开头。",
        ),
        "a participial phrase": L(
          "分词短语",
          "It begins with an *-ing* or *-ed* form and describes the subject.",
          "它以 *-ing* 或 *-ed* 形式开头，描述主语。",
          "It does not begin with an *-ing* or *-ed* form.",
          "它不以 *-ing* 或 *-ed* 形式开头。",
        ),
        "an appositive": L(
          "同位语",
          "It is a noun phrase with no verb that renames the noun beside it.",
          "它是没有动词的名词短语，给旁边的名词换个说法。",
          "It does not rename the noun beside it.",
          "它没有给旁边的名词换个说法。",
        ),
        "a prepositional phrase": L(
          "介词短语",
          "It begins with a preposition such as *in*, *after* or *according to*.",
          "它以 *in*、*after*、*according to* 这样的介词开头。",
          "It does not begin with a preposition.",
          "它不以介词开头。",
        ),
      },
      (right, shown, entry) => [
        `It is **${right}**. ${entry.why[0]}\n\n**Check.** Look at the first word of the bold part in *${shown.replace(/\*\*/g, "")}*${right === "an appositive" ? ", and see that it names the same thing as the noun beside it" : ""}.`,
        `是**${entry.zh}**。${entry.why[1]}\n\n**检验。** 看粗体部分的第一个词${right === "an appositive" ? "，并确认它和旁边的名词指的是同一样东西" : ""}。`,
      ],
    ),
  ],
});

/** a2GrammarAdded is the grammar the standards add to A2: where English grammar differs from Chinese. */
export const a2GrammarAdded: readonly TopicDef[] = [compared];

/** b1GrammarAdded is the grammar the standards add to B1: the future in the past. */
export const b1GrammarAdded: readonly TopicDef[] = [futureInThePast];

/** b2GrammarAdded is the grammar the standards add to B2: the analysis of long sentences. */
export const b2GrammarAdded: readonly TopicDef[] = [longSentences];
