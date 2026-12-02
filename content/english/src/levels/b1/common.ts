// B1, everyday words: words so common that passages of every theme need them, taught in an extra batch beside the
// units; the course places it in the unit whose passages first need it.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const common = vocabularyTopic({
  id: "b1-words-common-words",
  title: t("Common Words", "常用词"),
  summary: t(
    "Completely and ordinary; beings and feelings; typical, particular and various; odd things and individuals.",
    "完全和普通；生物和感情；典型、特定和各种各样；奇怪的事和个人。",
  ),
  intro: t(
    "It was a **typical** Monday, **completely** **ordinary**, until I noticed something **odd**: **various** people were waiting outside one **particular** house. These words appear in stories and articles on every subject, so you will meet them everywhere.",
    "那是个 **typical**（典型的）星期一，**completely**（完全）**ordinary**（普通），直到我注意到一件 **odd**（奇怪的）事：**various**（各种各样的）人在一栋 **particular**（特定的）房子外面等着。这些词出现在各种主题的故事和文章里，到处都会碰到。",
  ),
  prerequisites: ["a2-words-everyday-ideas"],
  words: [
    word(
      "completely",
      "in every way; totally",
      "完全地",
      "I {completely} forgot your birthday; I didn't remember it at all. | The town has changed {completely} since I was a child: nothing is the same. | Make sure the paint is {completely} dry, with no wet spots at all, before you touch it.",
      "hardly nearly",
    ),
    word(
      "ordinary",
      "normal, not special or different",
      "普通的；平常的",
      "Until the phone rang, the day was completely {ordinary}: nothing special happened. | The hero of the film is a teenager who is {ordinary} in every way, just like you and me. | Their house is {ordinary}, just like every other house on the street.",
      "strange special",
      "common",
    ),
    word(
      "being beings",
      "a living person or creature",
      "生物；人",
      "A human {being} can live for weeks without food, but not without water. | The film is about strange {beings} from another planet.|feelings experts | Every living {being} needs water.",
      "feeling expert",
    ),
    word(
      "feelings",
      "the things that you feel in your mind, such as being happy, sad or angry",
      "感情；感受",
      "I didn't mean to hurt your {feelings}. | It's healthy to talk about your {feelings}, such as anger or sadness. | He finds it hard to show his {feelings}; he never cries or laughs.",
      "beings cases",
    ),
    word(
      "typical",
      "usual for its kind; showing what something is normally like",
      "典型的；平常的",
      "A {typical} school day starts at eight and ends at four. | Rice with vegetables is a {typical} lunch in many Chinese homes. | It was a {typical} English summer: warm one day and rainy the next.",
      "strange sudden",
    ),
    word(
      "particular",
      "one single thing and not any other",
      "特定的；某个",
      "Is there one {particular} book you want to read? | She only drinks one {particular} kind of tea. | He likes that song for no {particular} reason.",
      "sudden loud",
    ),
    word(
      "various",
      "several different",
      "各种各样的",
      "There are {various} ways to get to school: by bus, by bike or on foot. | The shop sells {various} kinds of bread. | She has lived in {various} countries, including Spain, Japan and Peru.",
      "empty lonely",
    ),
    word(
      "odd",
      "strange or unusual; of a number, not able to be divided exactly by two",
      "奇怪的；奇数的",
      "It's {odd} that he hasn't called: he always calls on Sundays. | There was a really {odd} smell in the kitchen, like burning plastic. | One, three and five are {odd} numbers.",
      "normal usual",
    ),
    word(
      "individual individuals",
      "one single person or thing, separate from the others",
      "个人；个体；单独的",
      "Each {individual} student has his or her own locker. | The coach gives every {individual} in the team a plan. | Every {individual} has the right to be heard.",
      "whole public",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Typical* goes with *of*: *typical of him*. *Particular* often comes after *no* or *in*: *for no particular reason*, *in particular*. Look at the small word before or after the gap.",
        "*typical* 后接 *of*：*typical of him*。*particular* 常跟在 *no* 或 *in* 后面：*for no particular reason*、*in particular*。看空格前后的小词。",
      ),
      meaning: t(
        "*Ordinary* and *typical* are close, but *ordinary* means nothing special, and *typical* means just as you expect of its kind. *Odd* means strange, and *various* means several different ones.",
        "*ordinary* 和 *typical* 很接近，但 *ordinary* 是没什么特别，*typical* 是正如这类事物该有的样子。*odd* 是奇怪的，*various* 是好几种不同的。",
      ),
      spell: t(
        "*Completely* keeps the e of *complete* before -ly, and *various* ends in -ious.",
        "*completely* 在 -ly 前保留 *complete* 的 e；*various* 以 -ious 结尾。",
      ),
    },
    notes: `
      completely|not remembering a birthday at all;a town where nothing is the same;paint with no wet spots at all|completely means in every way; hardly means almost not|completely 是完全；hardly 是几乎不|hardly=hardly means almost not, the opposite of in every way=hardly 是几乎不，正好和完全相反;nearly=nearly means almost but not all the way, not in every way=nearly 是差一点、不是全部，不是完全|com · plete · ly|complete keeps its e before -ly|complete 加 -ly 时保留 e
      ordinary|a day where nothing special happened;a teenager just like you and me;a house like every other one on the street|ordinary means normal and not special; strange means unusual|ordinary 是普通的；strange 是奇怪的|strange=strange means unusual and surprising, not just like everyone else=strange 是奇怪少见，不是和别人一样;special=special means different from the others and better, not like every other one=special 是与众不同、更好，不是和别的都一样|or · di · nar · y|-ary at the end, not -ery|结尾是 -ary，不是 -ery
      being|a human living weeks without food;strange creatures from another planet;every living thing needing water|a being is a living person or creature; a feeling is something you feel inside|being 是活着的人或生物；feeling 是内心的感受|feeling/feelings=feeling is something you feel inside, such as anger, not a living person or creature=feeling 是内心的感受，比如愤怒，不是活着的人或生物;expert/experts=expert is a person who knows a lot about one subject, not any living creature=expert 是精通某领域的人，不是泛指任何生物|be · ing|be + -ing|be 加 -ing
      feelings|hurting someone without meaning to;anger or sadness to talk about;never crying or laughing|feelings are what you feel inside; beings are living creatures|feelings 是内心的感受；beings 是生物|beings=beings are living people or creatures, not what you feel inside=beings 是活着的人或生物，不是内心的感受;cases=cases are situations or examples, not anger, sadness or joy inside you=cases 是情况或例子，不是你心中的愤怒、悲伤或快乐|feel · ings|ee said long, and -ings at the end|ee 读长音，结尾是 -ings
      typical|a school day from eight to four;rice with vegetables for lunch;warm one day and rainy the next|typical means usual for its kind; strange means not usual at all|typical 是典型的；strange 是奇怪的|strange=strange means not usual, the opposite of what most days or lunches are like=strange 是奇怪的，和通常的样子正相反;sudden=sudden means happening quickly with no warning, not what is normal for a day or a meal=sudden 是突然的，不是平常的样子|a typical day · typical of|the y is said like i: *typ-i-cal*|y 读作 i：*typ-i-cal*
      particular|one book you want;one kind of tea;a song liked for no reason|particular means this one and not another; sudden means quick and with no warning|particular 是特定的；sudden 是突然的|sudden=sudden means quick and unexpected, not one thing picked from the others=sudden 是突然的，不是从许多中挑出的那一个;loud=loud means making a lot of noise, which books, tea and reasons do not=loud 是吵闹的，书、茶和理由都不会出声|no particular reason · in particular|par · tic · u · lar, with -ar at the end, not -er|par · tic · u · lar，结尾是 -ar，不是 -er
      various|bus, bike or on foot;kinds of bread;Spain, Japan and Peru|various means several different ones; empty means with nothing inside|various 是各种各样的；empty 是空的|empty=empty means with nothing inside, not many different ways, kinds or countries=empty 是空的，不是许多不同的方式、种类或国家;lonely=lonely means sad because you are alone, which ways, bread and countries cannot be=lonely 是孤独的，方式、面包和国家都不会孤独|various kinds · various ways|*various* ends in -ious, like *serious*|*various* 以 -ious 结尾，和 *serious* 一样
      odd|he always calls on Sundays;a smell like burning plastic;one, three and five|odd means strange, or not divided exactly by two; normal means as you expect|odd 是奇怪的，或奇数的；normal 是正常的|normal=normal means as you expect, but a call that should come and does not is not as you expect=normal 是正常的，可该来的电话没来并不正常;usual=usual means what happens most of the time, not a strange smell or a number like one or three=usual 是平常的，不是怪味，也不是一、三这样的数|an odd smell · odd numbers|*odd* numbers cannot be split into two equal groups; *even* numbers can|*odd* 是奇数，不能平分成两份；*even* 是偶数
      individual|each student's own locker;a plan for each player;the right to be heard|an individual is one single person; the public is all the people|individual 是个人；public 是公众|whole=whole means all of something, not one single person=whole 是整个的，不是单独的一个人;public=the public is all the people together, not one person on their own=public 是所有人，不是单独的一个人|each individual · individual needs|*individual* has four parts: in · di · vid · ual|*individual* 分四部分：in · di · vid · ual
    `,
  },
});

/** topics are the topics of the B1 everyday words. */
export const topics: readonly TopicDef[] = [common.topic];

/** vocabulary are the words of the B1 everyday words. */
export const vocabulary: readonly WordBatch[] = [common.batch];
