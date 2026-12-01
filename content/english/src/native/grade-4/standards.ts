// Grade 4: the language that CCSS asks of grade 4 beyond the first topics of the course (docs/english-curriculum.md
// §16.6): relative pronouns and relative adverbs (L.4.1a).

import type { TopicDef } from "@ga/content";
import { choose, type Label, label, topic } from "../grade-6/kit.ts";

/** L builds a label from its Chinese name, why it is right and why it is not. */
const L = (zh: string, whyEn: string, whyZh: string, notEn: string, notZh: string): Label => ({
  zh,
  why: [whyEn, whyZh],
  not: [notEn, notZh],
});

const relatives = topic("grammar", {
  id: "relative-pronouns-and-adverbs",
  title: ["Relative Pronouns and Adverbs", "关系代词和关系副词"],
  summary: [
    "Join a sentence to a noun with a relative pronoun, *who*, *whose*, *whom*, *which* or *that*, or a relative adverb, *where*, *when* or *why*.",
    "用关系代词 *who*、*whose*、*whom*、*which*、*that*，或关系副词 *where*、*when*、*why*，把一个句子接到一个名词后面。",
  ],
  intro: [
    "Two short sentences, *I met a girl. She can juggle.*, become one: *I met a girl **who** can juggle.* The word *who* points back to *girl* and joins the two ideas. Words like *who*, *whose*, *whom*, *which* and *that* are **relative pronouns**; *where*, *when* and *why* are **relative adverbs**, and they point back to a place, a time or a reason: *the town **where** I was born*.",
    "两个短句 *I met a girl. She can juggle.*（我遇见一个女孩。她会抛球杂耍。）可以合成一句：*I met a girl **who** can juggle.* *who* 指回 *girl*，把两个意思连在一起。*who*、*whose*、*whom*、*which*、*that* 这样的词是**关系代词**；*where*、*when*、*why* 是**关系副词**，它们指回一个地点、一个时间或一个原因：*the town **where** I was born*（我出生的小镇）。",
  ],
  after: ["subordinating-conjunctions", "pronoun-antecedent-agreement"],
  xp: 14,
  points: [
    choose(
      "choosing-the-relative-pronoun",
      ["Choosing the Relative Pronoun", "选择关系代词"],
      [
        "Look at the noun the word points back to. For a **person**, use *who* (who does something) or *whom* (who has something done to them, often after *to* or *with*). For a **thing or an animal**, use *which* or *that*. To show that something **belongs** to the noun, use *whose*.\n\n> **Watch out.** *Who* is for people, not things: *the book **which** I read*, not *the book who I read*.",
        "看这个词指回哪个名词。指**人**时用 *who*（做某事的人）或 *whom*（被做某事的人，常在 *to*、*with* 之后）。指**物或动物**时用 *which* 或 *that*。表示某物**属于**这个名词时，用 *whose*。\n\n> **注意。** *who* 指人，不指物：要说 *the book **which** I read*，不说 *the book who I read*。",
      ],
      ["Which word completes the sentence?", "哪个词能补全句子？"],
      `
      I have a friend ___ can speak three languages.|who|which|whose
      The girl ___ bike was stolen called the police.|whose|who|which
      We visited a castle ___ is eight hundred years old.|which|who|whom
      The man to ___ I gave the letter was the mayor.|whom|which|whose
      The dog ___ lives next door barks at night.|that|who|whose
      The boy ___ sits beside me is very funny.|who|which|whose
      This is the author ___ books I love.|whose|who|which
      She wore the hat ___ her grandmother made.|that|who|whose
      The knight ___ the king trusted most rode at his side.|whom|which|whose
      The bridge ___ crosses the river is made of stone.|which|who|whom
      `,
      (right, shown) => [
        `*${right}*: ${right === "who" ? "it points back to a person who does something" : right === "whom" ? "it points back to a person something is done to" : right === "whose" ? "it shows that something belongs to the noun" : "it points back to a thing or an animal"}.\n\n**Check.** Read it whole: *${shown.replace("___", `**${right}**`)}*`,
        `*${right}*：${right === "who" ? "它指回一个做事的人" : right === "whom" ? "它指回一个被做某事的人" : right === "whose" ? "它表示某物属于这个名词" : "它指回一个物或动物"}。\n\n**检验。** 把整句读一遍：*${shown.replace("___", `**${right}**`)}*`,
      ],
      [
        ["*{wrong}* points to the wrong kind of noun here.", "*{wrong}* 在这里指错了名词的种类。"],
        ["*{wrong}* does not fit how the noun is used here.", "*{wrong}* 不符合这个名词在这里的用法。"],
      ],
    ),
    label(
      "where-when-or-why",
      ["Where, When or Why", "where、when 还是 why"],
      [
        "A relative adverb points back to a noun of **place**, **time** or **reason**. Use *where* after a place (*the town where I grew up*), *when* after a time (*the day when it snowed*), and *why* after *reason* (*the reason why I was late*).\n\n> **Watch out.** Look at the noun just before the blank: is it a place, a time or a reason?",
        "关系副词指回一个表示**地点**、**时间**或**原因**的名词。地点之后用 *where*（*the town where I grew up*），时间之后用 *when*（*the day when it snowed*），*reason* 之后用 *why*（*the reason why I was late*）。\n\n> **注意。** 看空格前面的名词：它是地点、时间还是原因？",
      ],
      ["Which relative adverb completes the sentence?", "哪个关系副词能补全句子？"],
      `
      This is the house ___ my father was born.|where
      We found a cave ___ bats sleep during the day.|where
      The library is the place ___ I do my homework.|where
      Is there a shop ___ we can buy stamps?|where
      I remember the day ___ we got our puppy.|when
      Winter is the season ___ the lake freezes.|when
      Saturday is the day ___ we visit Grandma.|when
      It was a time ___ few people could read.|when
      Tell me the reason ___ you are sad.|why
      Nobody knows the reason ___ the bridge fell.|why
      That is the reason ___ we left early.|why
      `,
      {
        where: L(
          "where",
          "The noun before it is a place.",
          "它前面的名词是一个地点。",
          "The noun before the blank is not a place.",
          "空格前的名词不是地点。",
        ),
        when: L(
          "when",
          "The noun before it is a time.",
          "它前面的名词是一个时间。",
          "The noun before the blank is not a time.",
          "空格前的名词不是时间。",
        ),
        why: L(
          "why",
          "The noun before it is *reason*.",
          "它前面的名词是 *reason*（原因）。",
          "The noun before the blank is not *reason*.",
          "空格前的名词不是 *reason*。",
        ),
      },
      (right, shown, entry) => [
        `*${right}*. ${entry.why[0]}\n\n**Check.** Read it whole: *${shown.replace("___", `**${right}**`)}*`,
        `*${right}*。${entry.why[1]}\n\n**检验。** 把整句读一遍：*${shown.replace("___", `**${right}**`)}*`,
      ],
    ),
  ],
});

/** standards4 are the topics of the language standards of grade 4 beyond the first ones. */
export const standards4: readonly TopicDef[] = [relatives];
