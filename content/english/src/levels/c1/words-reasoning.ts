// C1 words of reasoning: ideas and how they are formed, ways of arguing, and the small formal words of an argument
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const ideas = vocabularyTopic({
  id: "c1-words-reasoning-1",
  title: t("Reasoning, 1", "推理（一）"),
  summary: t(
    "Rationality, abstraction, conception, essence, interpretation and characterization; conceptual, contextual, inductive and deductive thinking.",
    "理性、抽象、概念、本质、解释和刻画；概念的、语境的、归纳的和演绎的思考。",
  ),
  intro: t(
    "Reasoning works with ideas. **Rationality** is clear thinking based on reason. An **abstraction** is a general idea, such as freedom, and a **conception** is an idea of what something is like. The **essence** of a thing is its most important quality. An **interpretation** explains what something means, and **characterization** describes people or things. A **conceptual** question is about ideas, a **contextual** clue comes from the words around. **Inductive** reasoning goes from examples to a rule, and **deductive** reasoning from a rule to a conclusion.",
    "推理处理的是想法。**rationality**（理性）是基于道理的清晰思考。**abstraction**（抽象概念）是一般的概念，比如自由；**conception**（概念、构想）是对某事物的看法。事物的 **essence**（本质）是它最重要的特性。**interpretation**（解释）说明某事物的意思，**characterization**（刻画）描述人或事物。**conceptual**（概念的）问题与想法有关，**contextual**（语境的）线索来自周围的词。**inductive**（归纳的）推理从例子到规律，**deductive**（演绎的）推理从规律到结论。",
  ),
  prerequisites: ["c1-words-claims-and-proof-2", "b2-words-logic"],
  words: [
    word(
      "rationality",
      "the quality of being based on reason and clear thinking rather than feelings",
      "理性；合理性",
      "She questioned the {rationality} of spending all her savings on one game.|abstraction essence | In a calm debate, {rationality} should win over anger.|abstraction characterization | Fear and panic can easily defeat {rationality}.|characterization interpretation",
      "abstraction characterization",
    ),
    word(
      "abstraction abstractions",
      "a general idea rather than a real, particular thing; thinking in general ideas",
      "抽象；抽象概念",
      "Numbers are {abstractions}: you can see three apples, but you can never see three itself.|characterizations essences | Young children find {abstraction} hard and learn best from real objects.|characterization essence | Her painting is pure {abstraction}: shapes and colors, not a real place.|rationality characterization",
      "characterization essence",
    ),
    word(
      "conception conceptions",
      "an idea of what something is like; the forming of an idea or plan",
      "概念；观念；构想",
      "Their {conception} of a perfect school had no exams at all.|rationality abstraction | From its {conception} to its opening, the museum took ten years.|characterization essence | People had a very different {conception} of time before clocks were invented.|rationality essence",
      "rationality essence",
    ),
    word(
      "essence",
      "the most basic and important quality of something",
      "本质；精髓",
      "The {essence} of good teaching is patience.|rationality characterization | In {essence}, the two plans are the same.|characterization rationality | Time is of the {essence}, so please hurry.|abstraction interpretation",
      "rationality characterization",
    ),
    word(
      "interpretation interpretations",
      "an explanation of what something means; the way someone understands or performs something",
      "解释；理解；诠释",
      "Each student gave a different {interpretation} of the poem.|rationality essence | The data are clear, but their {interpretation} is still argued about.|rationality abstraction | Her {interpretation} of the song was slower and sadder than the original.|essence rationality",
      "rationality essence",
    ),
    word(
      "characterization characterizations characterisation",
      "the way a writer creates and describes characters; a description of what someone or something is like",
      "人物塑造；刻画；描述",
      "The novel has a weak plot but brilliant {characterization}.|rationality essence | I don't agree with your {characterization} of him as lazy.|essence abstraction | Good {characterization} makes readers feel they know the people in a story.|rationality abstraction",
      "rationality essence",
    ),
    word(
      "conceptual",
      "relating to ideas and concepts rather than to real things or practical details",
      "概念的；观念上的",
      "The architect first drew a {conceptual} sketch of the building, with no exact sizes.|contextual deductive | The problem is {conceptual}: students know the steps but not why they work.|contextual inductive | Art and philosophy deal with {conceptual} questions as well as practical ones.|deductive inductive",
      "contextual deductive",
    ),
    word(
      "contextual",
      "relating to the situation, words or facts around something, which help explain it",
      "语境的；与背景相关的",
      "Use {contextual} clues, the words around a new word, to guess its meaning.|deductive conceptual | The historian added {contextual} information about daily life at the time.|deductive inductive | Some jokes are {contextual}: they are only funny if you know the situation.|deductive inductive",
      "deductive inductive",
    ),
    word(
      "inductive",
      "reasoning from particular examples to a general rule",
      "归纳的；归纳法的",
      "After seeing a hundred white swans, he used {inductive} reasoning to decide that all swans are white.|deductive contextual | Science often starts with {inductive} thinking: many observations lead to a general idea.|deductive contextual | {Inductive} arguments can fail, because the next example may be different.|deductive contextual",
      "deductive contextual",
    ),
    word(
      "deductive",
      "reasoning from a general rule to a particular conclusion that must follow",
      "演绎的；演绎法的",
      "All metals conduct heat, and iron is a metal, so iron conducts heat: this is {deductive} reasoning.|inductive contextual | A detective uses {deductive} logic to go from known facts to a certain conclusion.|inductive conceptual | In a {deductive} proof, if the starting rules are true, the conclusion must be true.|inductive contextual",
      "inductive contextual",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Rationality* is reasoned thinking, an *abstraction* a general idea, a *conception* an idea of what something is like, and the *essence* its core. *Interpretation* explains meaning; *characterization* describes people.",
        "*rationality* 是理性，*abstraction* 是抽象概念，*conception* 是对事物的观念，*essence* 是本质。*interpretation* 解释意思，*characterization* 刻画人物。",
      ),
      meaning: t(
        "*Inductive* reasoning goes from examples up to a rule; *deductive* reasoning goes from a rule down to a conclusion. *Conceptual* is about ideas, *contextual* about the surroundings.",
        "*inductive* 从例子上升到规律；*deductive* 从规律推到结论。*conceptual* 关乎概念，*contextual* 关乎语境。",
      ),
      spell: t(
        "*Characterization* is also spelled *characterisation*; *conceptual* and *contextual* both end in *-ual*; *essence* ends in *-ence*.",
        "*characterization* 也拼作 *characterisation*；*conceptual* 和 *contextual* 都以 *-ual* 结尾；*essence* 以 *-ence* 结尾。",
      ),
    },
    notes: `
      rationality|spending all savings on a game;a calm debate;fear and panic|rationality is thinking based on reason; emotion is thinking driven by feeling|rationality 是理性；emotion 是情绪|abstraction=an abstraction is a general idea, not the good sense of a choice=abstraction 是抽象概念;essence=essence is the core of something, and *the essence of spending* says nothing about good sense=essence 是本质;characterization=characterization is describing people, and it cannot win over anger=characterization 是刻画;interpretation=interpretation explains a meaning, and panic does not defeat a meaning=interpretation 是解释|the rationality of · human rationality|*rationality* comes from *rational*: rash · uh · NAL · ih · tee|*rationality* 来自 *rational*
      abstraction|numbers and three apples;children and real objects;shapes and colors in a painting|an abstraction is a general idea; a concrete thing is one you can touch|abstraction 是抽象概念；concrete thing 是具体事物|characterization/characterizations=characterizations are descriptions of characters, and numbers are not descriptions=characterization 是刻画;essence/essences=an essence is the core of one thing, not a general idea like a number=essence 是本质;rationality=rationality is reasoned thinking, and a painting of shapes shows no reasoning=rationality 是理性|a mere abstraction · level of abstraction|*abstraction* comes from *abstract*, with *-ion*|*abstraction* 来自 *abstract* 加 *-ion*
      conception|a perfect school;a museum from start to opening;time before clocks|a conception is an idea of what something is like or the start of a plan; a concept is a general idea|conception 是观念、构想；concept 是概念|rationality=rationality is reasoned thinking, not a picture of a perfect school=rationality 是理性;abstraction=an abstraction is a general idea, and *their abstraction of a school* isn't how we say it=abstraction 是抽象概念;characterization=characterization describes people, and a museum's beginning is not a description=characterization 是刻画;essence=*from its essence to its opening* isn't English=essence 是本质|a conception of · from conception to completion|*conception* comes from *conceive*: the v becomes p|*conception* 来自 *conceive*，v 变成 p
      essence|good teaching;two plans alike;hurrying|the essence is the most basic quality of something; a detail is a small part of it|essence 是本质；detail 是细节|rationality=*the rationality of good teaching is patience* isn't the meaning, and *in rationality* isn't English=rationality 是理性;characterization=characterization describes people, not the core of teaching=characterization 是刻画;abstraction=an abstraction is a general idea, and the saying about hurrying needs the word for what matters most=abstraction 是抽象概念;interpretation=an interpretation explains a meaning, and *time is of the interpretation* is no fixed phrase=interpretation 是解释|in essence · of the essence|*essence* ends in *-ence*: ES · ence|*essence* 以 *-ence* 结尾
      interpretation|students and a poem;data argued about;a slower song|an interpretation is an explanation of meaning; a translation changes words into another language|interpretation 是解释；translation 是翻译|rationality=rationality is reasoned thinking, and a poem or data do not have one each=rationality 是理性;essence=a poem has one essence, not a different one for each student=essence 是本质;abstraction=an abstraction is a general idea, not the meaning given to data=abstraction 是抽象概念|a different interpretation · open to interpretation|*interpretation* comes from *interpret*: in · tur · pruh · TAY · shun|*interpretation* 来自 *interpret*
      characterization|a weak plot;someone called lazy;people in a story|characterization is how a writer creates characters or how someone is described; a plot is what happens|characterization 是人物刻画；plot 是情节|rationality=rationality is reasoned thinking, not how a writer builds characters=rationality 是理性;essence=*your essence of him as lazy* isn't English=essence 是本质;abstraction=an abstraction is a general idea, and it does not make readers know people=abstraction 是抽象概念|brilliant characterization · a fair characterization|American *-ization*, British also *-isation*|美式 *-ization*，英式也作 *-isation*
      conceptual|a sketch with no sizes;steps without the why;questions of art and philosophy|conceptual means about ideas; practical means about doing|conceptual 是概念的；practical 是实际的|contextual=contextual means about the surroundings, not a first idea of a building=contextual 是语境的;deductive=deductive means reasoning from a rule, not a kind of sketch or question=deductive 是演绎的;inductive=inductive means reasoning from examples, not a kind of problem or question=inductive 是归纳的|a conceptual model · conceptual understanding|*conceptual* comes from *concept*: kun · SEP · choo · ul|*conceptual* 来自 *concept*
      contextual|guessing a new word;daily life at the time;jokes that need the situation|contextual means coming from the situation around; textual means in the text itself|contextual 是语境的；textual 是文本的|deductive=deductive means reasoning from a rule, not clues from the words around=deductive 是演绎的;conceptual=conceptual means about ideas, and clues from nearby words are not ideas=conceptual 是概念的;inductive=inductive means reasoning from examples, not information about a time=inductive 是归纳的|contextual clues · contextual information|*contextual* comes from *context*: kun · TEKS · choo · ul|*contextual* 来自 *context*
      inductive|a hundred white swans;many observations;the next example|inductive reasoning goes from examples to a rule; deductive reasoning goes from a rule to a case|inductive 是归纳的；deductive 是演绎的|deductive=deductive reasoning goes from a rule to a case, but here examples lead to a rule=deductive 是演绎的;contextual=contextual means about the surroundings, not a way of reasoning from examples=contextual 是语境的|inductive reasoning · an inductive argument|*inductive* is from *induce*: in · DUK · tiv|*inductive* 来自 *induce*
      deductive|metals and iron;a detective's logic;a proof from rules|deductive reasoning goes from a rule to a conclusion that must follow; inductive reasoning guesses a rule from examples|deductive 是演绎的；inductive 是归纳的|inductive=inductive reasoning goes from examples to a rule, but here a rule leads to a sure conclusion=inductive 是归纳的;contextual=contextual means about the surroundings, not a way of proving=contextual 是语境的;conceptual=conceptual means about ideas, not a logic that reaches a certain conclusion=conceptual 是概念的|deductive reasoning · a deductive proof|*deductive* is from *deduce*: dih · DUK · tiv|*deductive* 来自 *deduce*
    `,
  },
});

const formal = vocabularyTopic({
  id: "c1-words-reasoning-2",
  title: t("Reasoning, 2", "推理（二）"),
  summary: t(
    "To conceive, intuit, reconsider, prejudge and misunderstand; the formal linking words whereby, lest, latter and versus.",
    "构想、凭直觉知道、重新考虑、预先判断和误解；正式的连接词 whereby、lest、latter 和 versus。",
  ),
  intro: t(
    "Thinking has its verbs. To **conceive** an idea is to form it; to **intuit** something is to know it by feeling. To **reconsider** is to think again, to **prejudge** is to decide too early, and to **misunderstand** is to get the meaning wrong. Formal arguments also use small words: **whereby** means by which, **lest** means so that something does not happen, the **latter** is the second of two things, and **versus** means against.",
    "思考有自己的动词。**conceive**（构想）一个想法是形成它；**intuit**（凭直觉知道）是凭感觉知道。**reconsider**（重新考虑）是再想一想，**prejudge**（预先判断）是过早下结论，**misunderstand**（误解）是理解错了。正式的论证还会用一些小词：**whereby**（借以）意为“凭借它”，**lest**（以免）意为“以防发生”，**latter**（后者）是两者中的第二个，**versus**（对）意为“对抗”。",
  ),
  prerequisites: ["c1-words-reasoning-1", "b2-words-thinking-verbs"],
  words: [
    word(
      "conceive conceives conceived conceiving",
      "to form an idea or plan in your mind; to imagine",
      "构想；设想；想象",
      "The young engineer first {conceived} the bridge as a child, after watching a spider build its web.|prejudged reconsidered | I can't {conceive} of a world without music.|prejudge reconsider | The game was {conceived} as a way to teach children about money.|prejudged intuited",
      "prejudge reconsider",
    ),
    word(
      "intuit intuits intuited",
      "to know or understand something by feeling rather than by reasoning",
      "凭直觉知道；直觉感知",
      "Without a word from her, he {intuited} that something was wrong.|reconsidered prejudged | Good teachers {intuit} when a class has stopped listening.|reconsider conceive | Babies seem to {intuit} the moods of the people around them.|prejudge reconsider",
      "reconsider prejudge",
    ),
    word(
      "reconsider reconsiders reconsidered",
      "to think again about a decision or opinion, possibly in order to change it",
      "重新考虑",
      "Please {reconsider} your decision to leave the team.|intuit conceive | After reading the new evidence, the scientist {reconsidered} her theory.|intuited prejudged | The school will {reconsider} the rule if enough students complain.|intuit misunderstand",
      "intuit conceive",
    ),
    word(
      "prejudge prejudges prejudged",
      "to form an opinion about someone or something before knowing all the facts",
      "预先判断；过早下结论",
      "Don't {prejudge} the new student before you have even talked to her.|reconsider intuit | A fair judge must never {prejudge} a case.|conceive intuit | It is unwise to {prejudge} a book by its cover.|conceive reconsider",
      "reconsider intuit",
    ),
    word(
      "misunderstand misunderstands misunderstood",
      "to fail to understand someone or something correctly",
      "误解；误会",
      "I think you {misunderstood} me: I said Tuesday, not Thursday.|conceived prejudged | Many people {misunderstand} how the moon causes tides.|conceive prejudge | The instructions were so unclear that half the class {misunderstood} them.|reconsidered intuited",
      "conceive prejudge",
    ),
    word(
      "whereby",
      "by which; through which (formal)",
      "凭借；借以（正式）",
      "The school has a system {whereby} older students help younger ones.|lest versus | Photosynthesis is the process {whereby} plants make food from light.|lest latter | They made an agreement {whereby} each family would share the garden.|versus lest",
      "lest versus",
    ),
    word(
      "lest",
      "so that something does not happen; in case (formal)",
      "以免；唯恐",
      "Speak quietly {lest} you wake the baby.|whereby versus | She wrote the date on her hand {lest} she forget it.|whereby latter | Hold the rail {lest} you slip on the icy steps.|versus whereby",
      "whereby versus",
    ),
    word(
      "latter",
      "the second of two people or things just mentioned; nearer the end",
      "后者；后半的",
      "We could take the train or the bus; the {latter} is cheaper.|whereby lest | Of tea and coffee, I prefer the {latter}.|versus lest | In the {latter} part of the year, the days grow shorter.|whereby versus",
      "whereby lest",
    ),
    word(
      "versus",
      "against, especially in a game or a court case; compared with",
      "对；对抗；与……相比",
      "Tonight's final is Brazil {versus} Spain.|whereby lest | We compared the cost of driving {versus} taking the train.|latter whereby | The debate was about city life {versus} country life.|lest latter",
      "whereby lest",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *conceive* is to form an idea, to *intuit* is to know by feeling, to *reconsider* is to think again, to *prejudge* is to judge too early, and to *misunderstand* is to get it wrong.",
        "*conceive* 是构想，*intuit* 是凭直觉知道，*reconsider* 是重新考虑，*prejudge* 是过早判断，*misunderstand* 是误解。",
      ),
      meaning: t(
        "*Whereby* means by which, *lest* means so that it does not happen, *latter* means the second of two, and *versus* means against or compared with.",
        "*whereby* 意为“凭借它”，*lest* 意为“以免”，*latter* 意为“两者中的后者”，*versus* 意为“对、与……相比”。",
      ),
      spell: t(
        "*Misunderstood* is the past of *misunderstand*; *latter* has double t, unlike *later*; *versus* is often shortened to *vs*.",
        "*misunderstood* 是 *misunderstand* 的过去式；*latter* 有两个 t，不同于 *later*；*versus* 常缩写为 *vs*。",
      ),
    },
    notes: `
      conceive|a bridge inspired by a spider;a world without music;a game to teach about money|to conceive is to form an idea or plan; to perceive is to notice through the senses|conceive 是构想；perceive 是察觉|prejudged/prejudge=to prejudge is to judge too early, not to invent a bridge or a game=prejudge 是预先判断;reconsidered/reconsider=to reconsider is to think again, and *first reconsidered* cannot be a first idea, nor *reconsider of*=reconsider 是重新考虑;intuited=to intuit is to know by feeling, and a game is designed, not felt=intuit 是凭直觉知道|conceive of · conceive an idea|*conceive* is i before e after c: kun · SEEV|*conceive* 中 c 后面 e 在 i 前
      intuit|something wrong without a word;a class not listening;moods of people around|to intuit is to know by feeling; to deduce is to work out by reasoning|intuit 是凭直觉知道；deduce 是推断|reconsidered/reconsider=to reconsider is to think again about a decision, not to sense that something is wrong=reconsider 是重新考虑;prejudged/prejudge=to prejudge is to judge too early, not to sense moods=prejudge 是预先判断;conceive=to conceive is to form an idea, not to sense when listening stops=conceive 是构想|intuit that · intuit the meaning|*intuit* is in · TOO · it, from *intuition*|*intuit* 与 *intuition* 同源
      reconsider|leaving the team;new evidence and a theory;a rule and complaints|to reconsider is to think again and maybe change; to confirm is to keep a decision as it is|reconsider 是重新考虑；confirm 是确认|intuit/intuited=to intuit is to sense by feeling, not to think again about a decision=intuit 是凭直觉知道;conceive=to conceive is to form a new idea, not to rethink one already made=conceive 是构想;prejudged=to prejudge is to judge before the facts, but here the facts came first=prejudge 是预先判断;misunderstand=to misunderstand a rule is to get it wrong, not to rethink it after complaints=misunderstand 是误解|reconsider a decision · reconsider your position|*reconsider* is *re-* plus *consider*|*reconsider* 是 *re-* 加 *consider*
      prejudge|a new student;a fair judge;a book and its cover|to prejudge is to judge before knowing the facts; to assess is to judge after looking carefully|prejudge 是过早判断；assess 是评估|reconsider=to reconsider is to think again, and you cannot think again about someone you have not met=reconsider 是重新考虑;intuit=to intuit is to sense by feeling, not to judge unfairly=intuit 是凭直觉知道;conceive=to conceive is to form an idea, not to judge a case or a book=conceive 是构想|prejudge a case · prejudge someone|*prejudge* is *pre-* plus *judge*|*prejudge* 是 *pre-* 加 *judge*
      misunderstand|Tuesday not Thursday;the moon and tides;unclear instructions|to misunderstand is to understand wrongly; to ignore is to pay no attention|misunderstand 是误解；ignore 是忽视|conceived/conceive=to conceive is to form an idea, not to get someone's words wrong=conceive 是构想;prejudged/prejudge=to prejudge is to judge too early, not to get how tides work wrong=prejudge 是预先判断;reconsidered=to reconsider is to rethink, but unclear instructions are got wrong, not rethought=reconsider 是重新考虑;intuited=to intuit is to sense by feeling, not to follow instructions wrongly=intuit 是凭直觉知道|misunderstand someone · completely misunderstood|past form *misunderstood*, like *understood*|过去式 *misunderstood*，同 *understood*
      whereby|older students helping;plants making food;families sharing a garden|whereby means by which; whereas means while on the other hand|whereby 是借以；whereas 是然而|lest=lest means so that something does not happen, and it doesn't describe a system or process=lest 是以免;versus=versus means against, not by which=versus 是对;latter=latter means the second of two, not by which=latter 是后者|a system whereby · a process whereby|*whereby* is *where* plus *by*|*whereby* 是 *where* 加 *by*
      lest|waking the baby;forgetting a date;slipping on steps|lest means so that something does not happen; unless means except if|lest 是以免；unless 是除非|whereby=whereby means by which, and *speak quietly whereby you wake* isn't English=whereby 是借以;versus=versus means against, not in case=versus 是对;latter=latter means the second of two, and it can't join two clauses=latter 是后者|lest we forget · lest you fall|*lest* is followed by the base form: *lest she forget*|*lest* 后面用动词原形
      latter|train or bus;tea or coffee;part of the year|the latter is the second of two; the former is the first|latter 是后者；former 是前者|whereby=whereby means by which, and *the whereby is cheaper* isn't English=whereby 是借以;lest=lest means in case, and *the lest* isn't English=lest 是以免;versus=versus means against, and *the versus* isn't English=versus 是对|the latter · the latter half|*latter* has double t: LAT · er, not *later*|*latter* 有两个 t，不是 *later*
      versus|a final between two teams;driving or the train;city and country|versus means against or compared with; with means together|versus 是对、与……相比；with 是和……一起|whereby=whereby means by which, and it can't stand between two teams=whereby 是借以;lest=lest means in case, and it can't compare two things=lest 是以免;latter=latter means the second of two, and it can't stand between them=latter 是后者|A versus B · compared versus|*versus* is VUR · sus, shortened *vs*|*versus* 缩写为 *vs*
    `,
  },
});

/** topics are the word topics of reasoning. */
export const topics: readonly TopicDef[] = [ideas, formal].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [ideas, formal].map((v) => v.batch);
