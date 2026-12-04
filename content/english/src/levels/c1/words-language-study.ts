// C1 words of the study of language: its fields and the names of its parts (docs/english-curriculum.md §6.7). Chosen
// from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const fields = vocabularyTopic({
  id: "c1-words-language-study-1",
  title: t("The Study of Language, 1", "语言研究（一）"),
  summary: t(
    "Linguistics and its fields: morphology, a corpus, utterances and terminology; lexical, semantic, syntactic, grammatical and phonological.",
    "语言学及其分支：形态学、语料库、话语和术语；词汇的、语义的、句法的、语法的和音系的。",
  ),
  intro: t(
    "**Linguistics** is the scientific study of language. It looks at language on several levels: the **phonological** level of sounds, the **lexical** level of words, the **syntactic** level of word order, and the **semantic** level of meaning. **Morphology** studies how words are built from parts. A sentence that follows the rules is **grammatical**. Linguists often study a **corpus**, a large collection of real texts, and each **utterance** in it, something someone actually said. Every science has its **terminology**, its set of special words.",
    "**linguistics**（语言学）是研究语言的科学。它从几个层面看语言：**phonological**（音系的）层面研究语音，**lexical**（词汇的）层面研究词，**syntactic**（句法的）层面研究词序，**semantic**（语义的）层面研究意义。**morphology**（形态学）研究词怎样由各部分构成。符合规则的句子是 **grammatical**（合乎语法的）。语言学家常研究 **corpus**（语料库），即大量真实文本的集合，以及其中的每个 **utterance**（话语），即人们真正说出的话。每门科学都有自己的 **terminology**（术语）。",
  ),
  prerequisites: ["c1-words-claims-and-proof-2", "b2-words-language"],
  words: [
    word(
      "linguistics",
      "the scientific study of language and how it works",
      "语言学",
      "She studied {linguistics} at university because she loved how languages work.|corpus utterance | In {linguistics}, every language is treated as a system of sounds, words and rules.|corpus utterance | {Linguistics} asks how children learn to speak so quickly.|Corpus Utterance",
      "morphology terminology",
    ),
    word(
      "morphology",
      "the study of how words are built from smaller parts; the form and structure of a living thing",
      "形态学；词法",
      "{Morphology} studies how words are built from parts like *un-* and *-ness*.|Terminology Corpus | The {morphology} of English is simple: most nouns have only one ending, *-s*.|utterance corpus | In biology, {morphology} is the study of the shapes of plants and animals.|utterance terminology",
      "linguistics terminology",
    ),
    word(
      "utterance utterances",
      "something that someone says; a piece of spoken language",
      "话语；言论",
      "A baby's first {utterance} is often a single sound like *ma*.|morphology corpus | He did not make a single {utterance} during the whole meeting.|morphology linguistics | Every {utterance} in the recording was written down word for word.|corpus morphology",
      "corpus terminology",
    ),
    word(
      "corpus corpora corpuses",
      "a large collection of written or spoken texts, used to study language",
      "语料库；（文献）全集",
      "The dictionary was written using a {corpus} of a billion words.|morphology linguistics | Researchers searched the {corpus} to see how often *fewer* and *less* appear.|utterance morphology | A {corpus} is a large collection of real texts kept on a computer.|terminology utterance",
      "utterance terminology",
    ),
    word(
      "terminology terminologies",
      "the special words and expressions used in a subject",
      "术语；专门用语",
      "Every science has its own {terminology}, such as *photosynthesis* in biology.|morphology utterance | The doctor explained the medical {terminology} in plain words.|linguistics utterance | Students learn the {terminology} of grammar: subject, verb and object.|corpus utterance",
      "linguistics morphology",
    ),
    word(
      "lexical",
      "to do with words and vocabulary",
      "词汇的",
      "A {lexical} error is choosing the wrong word, as in *do a mistake* for *make a mistake*.|phonological syntactic | Children's {lexical} knowledge grows fast: they learn several new words a day.|phonological syntactic | A thesaurus is a {lexical} tool that helps you find the right word.|phonological syntactic",
      "semantic grammatical",
    ),
    word(
      "semantic semantics",
      "to do with meaning in language",
      "语义的",
      "There is a {semantic} link between *hot* and *cold*: they are opposites in meaning.|phonological syntactic | The word *nice* went through a {semantic} change: it once meant *foolish*.|phonological syntactic | They argued over a {semantic} point: what exactly does *fair* mean?|phonological grammatical",
      "lexical syntactic",
    ),
    word(
      "syntactic",
      "to do with the order of words and the structure of sentences",
      "句法的",
      "In English, a basic {syntactic} rule puts the subject before the verb.|phonological semantic | Questions with *do* follow a special {syntactic} pattern: *Do you like tea?*|phonological lexical | The {syntactic} structure of a sentence shows how its words are grouped.|phonological lexical",
      "semantic grammatical",
    ),
    word(
      "grammatical",
      "following the rules of grammar; to do with grammar",
      "合乎语法的；语法的",
      "*She go to school* is not {grammatical}.|lexical phonological | The teacher marked every {grammatical} mistake, such as a missing *-s* on a verb.|phonological semantic | Is it {grammatical} to say *less people*?|lexical phonological",
      "syntactic lexical",
    ),
    word(
      "phonological",
      "to do with the sounds of a language and how they are used",
      "音系的；语音的",
      "Some young children have {phonological} difficulties, such as saying *w* for *r*.|lexical syntactic | The {phonological} system of Chinese includes tones.|lexical syntactic | Rhymes help build {phonological} awareness: hearing the sounds inside words.|lexical syntactic",
      "lexical semantic",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Linguistics* is the study of language and *morphology* the study of word parts. A *corpus* is a collection of texts, an *utterance* is something said, and *terminology* is a subject's special words.",
        "*linguistics* 是语言学，*morphology* 是形态学。*corpus* 是语料库，*utterance* 是说出的话，*terminology* 是术语。",
      ),
      meaning: t(
        "Each level of language has its adjective: *phonological* for sounds, *lexical* for words, *syntactic* for word order, *semantic* for meaning; *grammatical* means following the rules.",
        "语言的每个层面都有形容词：*phonological* 指语音，*lexical* 指词汇，*syntactic* 指词序，*semantic* 指意义；*grammatical* 指合乎语法。",
      ),
      spell: t(
        "*Linguistics* ends in *-s* but takes a singular verb; the plural of *corpus* is *corpora*; *phonological* begins with *ph*.",
        "*linguistics* 以 *-s* 结尾但用单数动词；*corpus* 的复数是 *corpora*；*phonological* 以 *ph* 开头。",
      ),
    },
    notes: `
      linguistics|studying how languages work;a system of sounds, words and rules;how children learn to speak|linguistics is the study of language; a language is what people speak|linguistics 是语言学；language 是语言本身|corpus=a corpus is a collection of texts, not a subject you study or a science that asks=corpus 是语料库;utterance=an utterance is one thing said, not a science=utterance 是话语;Corpus=a corpus can't ask questions=corpus 是语料库;Utterance=an utterance doesn't ask how children learn=utterance 是话语|study linguistics · in linguistics|*linguistics* takes a singular verb: *linguistics is*|*linguistics* 用单数动词
      morphology|parts like un- and -ness;English noun endings;shapes of plants and animals|morphology is how words are built from parts; syntax is how words are ordered in a sentence|morphology 是构词；syntax 是句法|Terminology=terminology is a set of special words, and it doesn't study word parts=terminology 是术语;Corpus=a corpus is a collection of texts, not a study=corpus 是语料库;utterance=an utterance is one thing said, and it has no endings to count=utterance 是话语;corpus=a corpus is a collection, not the way nouns are built=corpus 是语料库;terminology=terminology is a set of words, not the study of shapes=terminology 是术语|the morphology of · in morphology|*morph* means shape: mor · FOL · uh · jee|*morph* 意为形状
      utterance|a baby's first sound;silence in a meeting;a recording written down|an utterance is something said aloud; a text is something written|utterance 是说出的话；text 是文字|morphology=morphology is the study of word parts, and a baby doesn't make one=morphology 是形态学;corpus=a corpus is a large collection, not one sound or one thing said=corpus 是语料库;linguistics=linguistics is a science, and you can't make a single linguistics=linguistics 是语言学|a single utterance · every utterance|*utterance* comes from *utter*, to say|*utterance* 来自 *utter*（说出）
      corpus|a billion words;fewer and less;real texts on a computer|a corpus is a large collection of texts; a dictionary is a book of words and meanings|corpus 是语料库；dictionary 是词典|morphology=morphology is a study, not a collection of a billion words=morphology 是形态学;linguistics=linguistics is a science, and there is no *a linguistics of words*=linguistics 是语言学;utterance=an utterance is one short thing said, too small to search for counts=utterance 是话语;terminology=terminology is a set of special terms, not a collection of real texts=terminology 是术语|a corpus of · search a corpus|plural *corpora*: KOR · puh · ruh|复数 *corpora*
      terminology|photosynthesis in biology;medical words explained;subject, verb and object|terminology is the set of special words of a subject; vocabulary is all the words a person knows|terminology 是术语；vocabulary 是词汇量|morphology=morphology is the study of word parts, and *photosynthesis* is an example of a term=morphology 是形态学;utterance=an utterance is one thing someone said, not a subject's set of words=utterance 是话语;linguistics=linguistics is the science of language, not medical words=linguistics 是语言学;corpus=a corpus is a collection of texts, not the names of grammar=corpus 是语料库|medical terminology · the terminology of|*terminology* is ter · mih · NOL · uh · jee|*terminology* 读 ter · mih · NOL · uh · jee
      lexical|do a mistake;new words a day;a thesaurus|lexical is about words; grammatical is about rules of form|lexical 指词汇；grammatical 指语法|phonological=phonological is about sounds, and the error is a wrong word=phonological 是语音的;syntactic=syntactic is about word order, not about choosing a word or learning words=syntactic 是句法的|a lexical error · lexical knowledge|*lexical* comes from Greek *lexis*, word|*lexical* 来自希腊语 *lexis*（词）
      semantic|hot and cold;nice once meaning foolish;what fair means|semantic is about meaning; lexical is about words as items|semantic 指意义；lexical 指词汇|phonological=phonological is about sounds, but the link here is in meaning=phonological 是语音的;syntactic=syntactic is about word order, but opposites in meaning are not about order=syntactic 是句法的;grammatical=a grammatical point is about rules of form, not what *fair* means=grammatical 是语法的|a semantic change · semantic meaning|*semantics* is the field: suh · MAN · tiks|领域叫 *semantics*
      syntactic|subject before verb;questions with do;how words are grouped|syntactic is about word order and sentence structure; semantic is about meaning|syntactic 指句法；semantic 指语义|phonological=phonological is about sounds, not about the order of subject and verb=phonological 是语音的;semantic=semantic is about meaning, and subject before verb is a rule of order=semantic 是语义的;lexical=lexical is about words themselves, not the pattern of a question or the grouping of a sentence=lexical 是词汇的|a syntactic rule · syntactic structure|*syntactic* comes from *syntax*|*syntactic* 来自 *syntax*
      grammatical|she go to school;a missing -s;less people|grammatical means following the rules of grammar; correct can also mean true|grammatical 是合乎语法的；correct 也可指正确|lexical=*not lexical* isn't how we say a sentence breaks the rules=lexical 是词汇的;phonological=phonological is about sounds, and a missing *-s* on a written verb is a grammar mistake=phonological 是语音的;semantic=semantic is about meaning, and a missing ending is about form=semantic 是语义的|a grammatical mistake · grammatically correct|*grammatical* has double m and ends *-ical*|*grammatical* 有两个 m
      phonological|saying w for r;tones in Chinese;hearing sounds inside words|phonological is about the sound system of a language; phonetic is about the sounds themselves|phonological 指音系；phonetic 指语音本身|lexical=lexical is about words, but saying *w* for *r*, tones and rhymes are about sounds=lexical 是词汇的;syntactic=syntactic is about word order, not sounds=syntactic 是句法的|phonological awareness · the phonological system|*phono-* means sound|*phono-* 意为声音
    `,
  },
});

const parts = vocabularyTopic({
  id: "c1-words-language-study-2",
  title: t("The Study of Language, 2", "语言研究（二）"),
  summary: t(
    "Names for the parts of language: vowels and consonants, synonyms and antonyms, collocations, prefixes and suffixes, conjunctions; transitive and intransitive verbs.",
    "语言各部分的名称：元音和辅音，同义词和反义词，搭配，前缀和后缀，连词；及物和不及物动词。",
  ),
  intro: t(
    "To talk about language we need names for its parts. Letters stand for a **vowel**, like *a* or *e*, or a **consonant**, like *b* or *t*. A **synonym** means the same as another word, an **antonym** the opposite. A **prefix** comes before a root and a **suffix** after it. A **collocation** is a pair of words often used together, like *heavy rain*. A **conjunction** joins words or clauses. A **transitive** verb takes an object; an **intransitive** verb does not.",
    "谈论语言需要给它的各部分命名。字母代表 **vowel**（元音），如 *a*、*e*，或 **consonant**（辅音），如 *b*、*t*。**synonym**（同义词）与另一个词意思相同，**antonym**（反义词）意思相反。**prefix**（前缀）在词根前，**suffix**（后缀）在词根后。**collocation**（搭配）是常一起用的词，如 *heavy rain*。**conjunction**（连词）连接词或分句。**transitive**（及物的）动词带宾语，**intransitive**（不及物的）动词不带。",
  ),
  prerequisites: ["c1-words-language-study-1"],
  words: [
    word(
      "vowel vowels",
      "a speech sound made with the mouth open, or a letter for it: a, e, i, o, u",
      "元音；元音字母",
      "*A*, *e*, *i*, *o* and *u* are the {vowels} of English.|consonants suffixes | The word *strength* has only one {vowel}.|consonant prefix | In *cat*, the {vowel} sound is short; in *cake*, it is long.|consonant conjunction",
      "consonant suffix",
    ),
    word(
      "consonant consonants",
      "a speech sound made by stopping or narrowing the air, or a letter for it, such as b, t or s",
      "辅音；辅音字母",
      "The word *strength* has six {consonants} and one vowel.|vowels synonyms | *B*, *d* and *t* are {consonants}.|vowels antonyms | Some languages put a vowel after every {consonant}.|antonym collocation",
      "vowel prefix",
    ),
    word(
      "synonym synonyms",
      "a word that means the same or nearly the same as another word",
      "同义词",
      "The word *big* has a close {synonym}: *large*.|antonym suffix | Use a {synonym} so that you don't repeat the same word.|consonant suffix | *Begin* and *start* are {synonyms}.|antonyms consonants",
      "antonym collocation",
    ),
    word(
      "antonym antonyms",
      "a word that means the opposite of another word",
      "反义词",
      "*Hot* is the {antonym} of *cold*.|synonym prefix | *Happy* and *sad* are {antonyms}.|synonyms vowels | Write the {antonym} of each word: *early*, *heavy*, *open*.|synonym consonant",
      "synonym suffix",
    ),
    word(
      "collocation collocations",
      "words that are often used together, like heavy rain or make a decision",
      "搭配；词语组合",
      "*Strong coffee* is a common {collocation}; *powerful coffee* is not.|conjunction antonym | Learning {collocations} like *make a mistake* helps you sound natural.|vowels suffixes | A good dictionary shows each word's {collocations}.|vowels consonants",
      "synonym conjunction",
    ),
    word(
      "prefix prefixes",
      "letters added to the beginning of a word to change its meaning, such as un- or re-",
      "前缀",
      "Add the {prefix} *un-* to *happy* to make *unhappy*.|suffix vowel | *Re-*, *pre-* and *dis-* are common {prefixes}.|suffixes vowels | The {prefix} *bi-* in *bicycle* means two.|suffix consonant",
      "suffix synonym",
    ),
    word(
      "suffix suffixes",
      "letters added to the end of a word to make a new word, such as -ness or -ful",
      "后缀",
      "Add the {suffix} *-ness* to *kind* to make *kindness*.|prefix vowel | *-ful*, *-less* and *-ly* are common {suffixes}.|prefixes vowels | The {suffix} *-er* in *teacher* means a person who does something.|prefix consonant",
      "prefix antonym",
    ),
    word(
      "conjunction conjunctions",
      "a word such as and, but or because that joins words or clauses",
      "连词",
      "*And*, *but* and *or* are the most common {conjunctions}.|vowels collocations | Use a {conjunction} like *because* to give a reason.|vowel prefix | The {conjunction} *although* shows a contrast.|suffix vowel",
      "collocation preposition",
    ),
    word(
      "transitive",
      "of a verb: taking a direct object, as in she kicked the ball",
      "及物的",
      "*Kick* is a {transitive} verb: you kick something.|intransitive vowel | Every {transitive} verb needs an object, so *She found* sounds unfinished.|intransitive consonant | In *He wrote a letter*, *wrote* is {transitive}.|intransitive conjunction",
      "intransitive conjunction",
    ),
    word(
      "intransitive",
      "of a verb: not taking a direct object, as in the baby slept",
      "不及物的",
      "*Sleep* is {intransitive}: you can't sleep something.|transitive vowel | {Intransitive} verbs like *arrive* and *fall* take no object.|Transitive Vowel | In *The sun rose*, *rose* is {intransitive}.|transitive conjunction",
      "transitive vowel",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *vowel* is a sound like *a* or *e*, a *consonant* one like *b* or *t*. A *synonym* has the same meaning, an *antonym* the opposite, and a *collocation* is a usual pair of words.",
        "*vowel* 是元音，*consonant* 是辅音。*synonym* 是同义词，*antonym* 是反义词，*collocation* 是常用搭配。",
      ),
      meaning: t(
        "A *prefix* goes before a word and a *suffix* after it; a *conjunction* joins clauses; a *transitive* verb takes an object and an *intransitive* one does not.",
        "*prefix* 在词前，*suffix* 在词后；*conjunction* 连接分句；*transitive* 动词带宾语，*intransitive* 动词不带。",
      ),
      spell: t(
        "*Vowel* ends *-wel*; *consonant* ends *-ant*; *synonym* and *antonym* end *-nym* with a y.",
        "*vowel* 以 *-wel* 结尾；*consonant* 以 *-ant* 结尾；*synonym* 和 *antonym* 以 *-nym* 结尾，含 y。",
      ),
    },
    notes: `
      vowel|a, e, i, o and u;strength;cat and cake|a vowel is a sound made with the mouth open; a consonant stops or narrows the air|vowel 是元音；consonant 是辅音|consonants/consonant=*b*, *t* and *s* are consonants, and *a*, *e*, *i*, *o*, *u* are not, and *strength* has six consonants, not one=consonant 是辅音;suffixes=suffixes are endings like *-ness*, not single letters=suffix 是后缀;prefix=a prefix is a beginning like *un-*, and *strength* has none=prefix 是前缀;conjunction=a conjunction is a joining word, not a sound in *cat*=conjunction 是连词|a short vowel · a long vowel|*vowel* is VOW · ul|*vowel* 读 VOW · ul
      consonant|strength;b, d and t;a vowel after every one|a consonant is a sound made by stopping or narrowing the air; a vowel is open|consonant 是辅音；vowel 是元音|vowels=*strength* has one vowel, not six, and *b*, *d*, *t* are not vowels=vowel 是元音;synonyms=synonyms are words with the same meaning, not letters=synonym 是同义词;antonyms/antonym=antonyms are words of opposite meaning, not letters or sounds=antonym 是反义词;collocation=a collocation is a pair of words, not a sound followed by a vowel=collocation 是搭配|a consonant sound · double consonants|*consonant* ends *-ant*|*consonant* 以 *-ant* 结尾
      synonym|big and large;not repeating a word;begin and start|a synonym has the same meaning; an antonym has the opposite meaning|synonym 是同义词；antonym 是反义词|antonym=*big* and *large* mean the same, so they aren't opposites=antonym 是反义词;suffix=a suffix is an ending, not a whole word with the same meaning=suffix 是后缀;consonant=a consonant is a sound, not a word you use instead of another=consonant 是辅音;antonyms=*begin* and *start* mean the same, not the opposite=antonym 是反义词;consonants=words aren't consonants=consonant 是辅音|a synonym for · a close synonym|*synonym* is SIN · uh · nim, with a y|*synonym* 读 SIN · uh · nim
      antonym|hot and cold;happy and sad;early, heavy, open|an antonym means the opposite; a synonym means the same|antonym 是反义词；synonym 是同义词|synonym/synonyms=*hot* and *cold* are opposites, not words of the same meaning=synonym 是同义词;prefix=a prefix is a beginning like *un-*, not a whole word=prefix 是前缀;vowels=words like *happy* aren't vowels=vowel 是元音;consonant=a consonant is a sound, not an opposite word=consonant 是辅音|the antonym of · an antonym for|*anti-* means against: AN · tuh · nim|*anti-* 意为相反
      collocation|strong coffee;make a mistake;a dictionary entry|a collocation is a usual pairing of words; an idiom has a meaning beyond its words|collocation 是搭配；idiom 是习语|conjunction=a conjunction is one joining word, not a pair like *strong coffee*=conjunction 是连词;antonym=an antonym is an opposite, and *strong coffee* is not=antonym 是反义词;vowels=*make a mistake* is not a set of vowels=vowel 是元音;suffixes=suffixes are endings, not word pairs=suffix 是后缀;consonants=a dictionary doesn't show a word's consonants as a special list=consonant 是辅音|a common collocation · learn collocations|*collocation* has double l: col · uh · KAY · shun|*collocation* 有两个 l
      prefix|un- and happy;re-, pre- and dis-;bi- in bicycle|a prefix goes at the beginning; a suffix goes at the end|prefix 是前缀；suffix 是后缀|suffix/suffixes=*un-*, *re-* and *bi-* go at the start, not the end=suffix 是后缀;vowel/vowels=*un-* is not a vowel, and *re-*, *pre-*, *dis-* are parts, not sounds=vowel 是元音;consonant=*bi-* is a word part, not a consonant=consonant 是辅音|add a prefix · the prefix un-|*pre-* itself means before|*pre-* 本身意为之前
      suffix|kind and kindness;-ful, -less and -ly;-er in teacher|a suffix goes at the end; a prefix at the beginning|suffix 是后缀；prefix 是前缀|prefix/prefixes=*-ness*, *-ful* and *-er* go at the end, not the start=prefix 是前缀;vowel/vowels=these are word endings, not vowel sounds=vowel 是元音;consonant=*-er* is a word part, not a consonant=consonant 是辅音|add a suffix · the suffix -ness|*suffix* has double f|*suffix* 有两个 f
      conjunction|and, but and or;because for a reason;although for contrast|a conjunction joins words or clauses; a preposition comes before a noun|conjunction 是连词；preposition 是介词|vowels/vowel=*and*, *but*, *because* are words, not vowels=vowel 是元音;collocations=collocations are word pairs, not single joining words=collocation 是搭配;prefix=*because* is a whole word, not a beginning part=prefix 是前缀;suffix=*although* is a word, not an ending=suffix 是后缀|use a conjunction · a joining word|*conjunction* means joining together|*conjunction* 意为连接
      transitive|kick something;she found;wrote a letter|a transitive verb takes an object; an intransitive verb does not|transitive 及物；intransitive 不及物|intransitive=*kick*, *find* and *write a letter* take objects, so they're not intransitive=intransitive 不及物;vowel=a verb isn't a vowel=vowel 是元音;consonant=a verb isn't a consonant=consonant 是辅音;conjunction=*wrote* is a verb, not a joining word=conjunction 是连词|a transitive verb · used transitively|*trans-* means across: the action passes to an object|*trans-* 意为越过
      intransitive|you can't sleep something;arrive and fall;the sun rose|an intransitive verb takes no object; a transitive verb takes one|intransitive 不及物；transitive 及物|transitive/Transitive=*sleep*, *arrive*, *fall* and *rose* take no object=transitive 及物;vowel/Vowel=a verb isn't a vowel=vowel 是元音;conjunction=*rose* is a verb, not a joining word=conjunction 是连词|an intransitive verb · used intransitively|*intransitive* is *transitive* with *in-*, not|*intransitive* 是 *transitive* 加否定前缀 *in-*
    `,
  },
});

/** topics are the word topics of the study of language. */
export const topics: readonly TopicDef[] = [fields, parts].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [fields, parts].map((v) => v.batch);
