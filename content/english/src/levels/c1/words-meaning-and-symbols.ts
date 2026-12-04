// C1 words of meaning and symbols: figures of speech and pictures in words, and how texts make and carry meaning
// (docs/english-curriculum.md §6.7). Chosen from the open lists of SOURCES.md; every sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const figures = vocabularyTopic({
  id: "c1-words-meaning-and-symbols-1",
  title: t("Meaning and Symbols, 1", "意义与象征（一）"),
  summary: t(
    "Figures and pictures in words: metaphor, simile, imagery, personification and allusion; to personify and portray; a depiction, a portrayal and an illusion.",
    "语言中的修辞和形象：隐喻、明喻、意象、拟人和典故；拟人化和描绘；描绘、刻画和错觉。",
  ),
  intro: t(
    "Writers make pictures with words. A **metaphor** says one thing *is* another, while a **simile** compares them with *like* or *as*. **Imagery** is language that appeals to the senses. **Personification** gives human qualities to things: to **personify** the wind is to let it whisper. An **allusion** is a short reference to another work. A **depiction** or **portrayal** is a picture of something in words or art, and to **portray** is to show it in a certain way. An **illusion** is something that seems real but is not.",
    "作者用文字作画。**metaphor**（隐喻）说一物*是*另一物，**simile**（明喻）用 *like* 或 *as* 比较二者。**imagery**（意象）是诉诸感官的语言。**personification**（拟人）把人的特点赋予事物：**personify**（拟人化）风，就是让风低语。**allusion**（典故、暗指）是对另一作品的简短引用。**depiction**（描绘）或 **portrayal**（刻画）是用文字或艺术表现某物，**portray**（描绘）是以某种方式表现它。**illusion**（错觉）是看似真实却不真实的东西。",
  ),
  prerequisites: ["c1-words-speaking-and-manner-2"],
  words: [
    word(
      "metaphor metaphors metaphorical",
      "a way of describing something by saying it is something else, as in time is a thief",
      "隐喻；暗喻",
      "*Time is a thief* is a {metaphor}: it says time *is* a thief.|simile depiction | The poet uses the {metaphor} of a journey for a whole life.|illusion allusion | A {metaphor} says one thing is another, without *like* or *as*.|simile personification",
      "simile allusion",
    ),
    word(
      "simile similes",
      "a comparison using like or as, as in as brave as a lion",
      "明喻",
      "*As brave as a lion* is a {simile}.|metaphor personification | A {simile} compares two things using *like* or *as*.|metaphor portrayal | *She sings like a bird* contains a {simile}.|metaphor illusion",
      "metaphor allusion",
    ),
    word(
      "imagery",
      "language that makes pictures in the reader's mind and appeals to the senses",
      "意象；形象化描述",
      "The poem's {imagery} of snow and silver light helps you see the winter night.|illusion allusion | Writers use {imagery} to appeal to our senses of sight, sound and smell.|illusion portray | The story is full of {imagery} of the sea: salt, waves and wind.|allusion illusion",
      "image metaphor",
    ),
    word(
      "personification",
      "giving human qualities to animals, objects or ideas, as in the wind whispered",
      "拟人；化身",
      "*The wind whispered* is an example of {personification}.|simile allusion | In {personification}, things like the sun or a river act like people.|illusion allusion | Giving a teapot feelings in a story is {personification}.|simile illusion",
      "metaphor simile",
    ),
    word(
      "personify personifies personified personifying",
      "to give human qualities to a thing or idea; to be a perfect example of a quality",
      "将……拟人化；是……的化身",
      "Fables often {personify} animals: the fox talks and the crow is proud.|imagery illusion | The poem {personifies} the moon as a shy girl.|allusions imagery | She {personified} patience: she never once raised her voice.|allusion depiction",
      "portray symbolize",
    ),
    word(
      "allusion allusions",
      "a short mention of a person, story or event that the reader is expected to know",
      "典故；暗指",
      "The title is an {allusion} to an old fairy tale.|illusion imagery | Her speech made an {allusion} to *Romeo and Juliet*.|illusion imagery | Readers who miss the {allusion} won't get the joke.|imagery depiction",
      "illusion reference",
    ),
    word(
      "illusion illusions",
      "something that seems real or true but is not; a false belief",
      "错觉；幻想",
      "The lines look different in length, but it is an optical {illusion}.|allusion imagery | Mirrors give the {illusion} of a bigger room.|allusion imagery | He has no {illusions} about how hard the exam will be.|allusions similes",
      "allusion delusion",
    ),
    word(
      "depiction depictions",
      "a picture or description of something in art or words",
      "描绘；描述",
      "The painting is a {depiction} of a busy market.|metaphor allusion | The book's {depiction} of school life is very true.|simile allusion | The museum has an early {depiction} of the city.|illusion allusion",
      "portrayal description",
    ),
    word(
      "portrayal portrayals",
      "the way someone or something is shown in a film, book, painting or the news; an actor's playing of a part",
      "刻画；扮演",
      "The actor's {portrayal} of the old king won an award.|simile illusion | Her {portrayal} of the town as a happy place surprised readers.|simile allusion | The news was criticized for its unfair {portrayal} of teenagers.|simile illusion",
      "depiction portrait",
    ),
    word(
      "portray portrays portrayed portraying",
      "to show or describe someone or something in a particular way",
      "描绘；把……描写成",
      "The film {portrays} the scientist as a brave woman.|personifies depiction | In the painting, the king is {portrayed} as wise and calm.|personified allusion | The novel {portrays} life in a small fishing village.|personifies illusion",
      "personify depict",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *metaphor* says one thing is another; a *simile* uses *like* or *as*; *imagery* makes pictures for the senses; *personification* gives things human qualities; an *allusion* refers to another work.",
        "*metaphor* 说一物是另一物；*simile* 用 *like* 或 *as*；*imagery* 为感官作画；*personification* 赋予事物人性；*allusion* 暗指另一作品。",
      ),
      meaning: t(
        "To *personify* is to give human qualities; to *portray* is to show in a certain way. A *depiction* or *portrayal* is such a showing, and an *illusion* only seems real.",
        "*personify* 是拟人化；*portray* 是以某种方式描绘。*depiction* 或 *portrayal* 是这样的描绘，*illusion* 只是看似真实。",
      ),
      spell: t(
        "*Allusion* (a reference) begins with *a*, *illusion* (a false picture) with *i*; *simile* has three syllables: SIM · ih · lee.",
        "*allusion*（暗指）以 *a* 开头，*illusion*（错觉）以 *i* 开头；*simile* 有三个音节：SIM · ih · lee。",
      ),
    },
    notes: `
      metaphor|time is a thief;a journey for a whole life;without like or as|a metaphor says one thing is another; a simile says it is like another|metaphor 是隐喻；simile 是明喻|simile=*time is a thief* has no *like* or *as*, and a simile always does=simile 是明喻;depiction=a depiction is a picture of a real thing, not a figure of speech=depiction 是描绘;illusion=an illusion is a false picture, and a poet doesn't use one for a life=illusion 是错觉;allusion=an allusion refers to another work, and *the allusion of a journey* isn't English=allusion 是典故;personification=personification gives things human qualities, it doesn't say one thing is another=personification 是拟人|a metaphor for · mixed metaphors|*metaphor* is MET · uh · for|*metaphor* 读 MET · uh · for
      simile|as brave as a lion;like or as;sings like a bird|a simile compares with *like* or *as*; a metaphor says one thing is another|simile 是明喻；metaphor 是隐喻|metaphor=*as brave as a lion* and *like a bird* use *as* and *like*, so they are similes=metaphor 是隐喻;personification=a lion is already an animal, not a thing given human qualities=personification 是拟人;portrayal=a portrayal is a showing of someone, not a comparison with *like*=portrayal 是刻画;illusion=a bird's song is not a false picture=illusion 是错觉|use a simile · a simile for|*simile* has three syllables: SIM · ih · lee|*simile* 有三个音节
      imagery|snow and silver light;sight, sound and smell;salt, waves and wind|imagery is language that makes pictures; an image is one such picture|imagery 是意象；image 是一个形象|illusion=an illusion is a false picture, but snow and silver light help you see truly=illusion 是错觉;allusion=an allusion refers to another work, not to snow or the sea=allusion 是典故;portray=*use portray* isn't English=portray 是描绘|vivid imagery · imagery of|*imagery* is IM · ij · ree|*imagery* 读 IM · ij · ree
      personification|the wind whispered;the sun or a river acting like people;a teapot with feelings|personification gives human qualities to things; a metaphor says one thing is another|personification 是拟人；metaphor 是隐喻|simile=*the wind whispered* has no *like* or *as*=simile 是明喻;allusion=the wind whispering doesn't refer to another work=allusion 是典故;illusion=*in illusion, things act like people* isn't the meaning=illusion 是错觉|an example of personification · the personification of|*person* + *-ification*: making into a person|*person* 加 *-ification*
      personify|a talking fox;the moon as a shy girl;patience never raising her voice|to personify is to give human qualities or to be a perfect example; to portray is to show in a way|personify 是拟人化；portray 是描绘|imagery=*fables often imagery animals* isn't English=imagery 是意象;illusion=*illusion animals* isn't English=illusion 是错觉;allusions=*the poem allusions the moon* isn't English=allusion 是典故;allusion=*she allusion patience* isn't English=allusion 是典故;depiction=*she depiction patience* isn't English, as it is a noun=depiction 是描绘|personify an animal · patience personified|*personify* gives *personification*|*personify* 派生 *personification*
      allusion|an old fairy tale;Romeo and Juliet;the joke missed|an allusion is a short reference to something known; an illusion is a false picture|allusion 是典故、暗指；illusion 是错觉|illusion=a title can't be a false picture *to* a fairy tale=illusion 是错觉;imagery=*an imagery to* isn't English=imagery 是意象;depiction=a depiction shows something, and missing a reference is what spoils the joke=depiction 是描绘|an allusion to · make an allusion|*allude* gives *allusion*|*allude* 派生 *allusion*
      illusion|lines of different length;a bigger room in a mirror;how hard the exam is|an illusion seems real but isn't; an allusion refers to something|illusion 是错觉；allusion 是暗指|allusion/allusions=an allusion refers to a story, it doesn't trick the eye or make a room look bigger=allusion 是典故;imagery=imagery is pictures in words, not a trick of mirrors=imagery 是意象;similes=*no similes about how hard* isn't English=simile 是明喻|an optical illusion · have no illusions|*illusion* begins with *i*|*illusion* 以 *i* 开头
      depiction|a busy market;school life;an early picture of the city|a depiction is a picture or description; a description is in words only|depiction 是描绘；description 是描述|metaphor=a painting of a market is not a figure of speech=metaphor 是隐喻;allusion=a painting doesn't refer to a market, it shows it=allusion 是典故;simile=*the book's simile of school life is very true* isn't the meaning=simile 是明喻;illusion=*an early illusion of the city* isn't what a museum keeps=illusion 是错觉|a depiction of · an accurate depiction|*depiction* comes from *depict*|*depiction* 来自 *depict*
      portrayal|the old king on stage;the town as a happy place;teenagers in the news|a portrayal is how someone is shown or played; a portrait is a painting of a person|portrayal 是刻画；portrait 是肖像|simile=an actor doesn't win an award for a comparison with *like*=simile 是明喻;illusion=an actor's playing is not a false picture to be praised=illusion 是错觉;allusion=*her allusion of the town as a happy place* isn't English=allusion 是典故|a portrayal of · an unfair portrayal|*portrayal* comes from *portray*|*portrayal* 来自 *portray*
      portray|a scientist as a brave woman;a wise and calm king;life in a fishing village|to portray is to show in a certain way; to personify is to give human qualities|portray 是描绘；personify 是拟人化|personifies/personified=a scientist and a king are already people, so they can't be given human qualities=personify 是拟人化;depiction=*the film depiction the scientist* isn't English=depiction 是描绘;allusion=*the king is allusion* isn't English=allusion 是典故;illusion=*the novel illusion life* isn't English=illusion 是错觉|portray as · be portrayed as|*portray* gives *portrait* and *portrayal*|*portray* 派生 *portrait*、*portrayal*
    `,
  },
});

const making = vocabularyTopic({
  id: "c1-words-meaning-and-symbols-2",
  title: t("Meaning and Symbols, 2", "意义与象征（二）"),
  summary: t(
    "How meaning is made and carried: to render, evoke and resonate; symbolic, ambiguous, descriptive, expressive and explanatory; notation and descriptors.",
    "意义怎样产生和传达：表现、唤起和引起共鸣；象征的、模棱两可的、描述性的、富于表现力的和解释性的；记号法和描述词。",
  ),
  intro: t(
    "Words and signs carry meaning in many ways. A writer may **render** a scene in words, and a smell may **evoke** a memory. An idea **resonates** when it strikes people as true. A **symbolic** act stands for something larger, and an **ambiguous** sentence has more than one meaning. **Descriptive** writing paints a picture, **expressive** writing shows feeling, and **explanatory** writing makes things clear. **Notation** is a system of signs, as in music, and a **descriptor** is a word that describes.",
    "文字和符号以多种方式传达意义。作者可以用文字 **render**（表现）一个场景，气味可以 **evoke**（唤起）回忆。一个观点让人觉得真切时，就 **resonate**（引起共鸣）。**symbolic**（象征性的）行为代表更大的意义，**ambiguous**（模棱两可的）句子有不止一种意思。**descriptive**（描述性的）文字描画情景，**expressive**（富于表现力的）文字表达情感，**explanatory**（解释性的）文字把事情讲清楚。**notation**（记号法）是一套符号，如乐谱，**descriptor**（描述词）是用来描述的词。",
  ),
  prerequisites: ["c1-words-meaning-and-symbols-1"],
  words: [
    word(
      "render renders rendered rendering",
      "to cause someone or something to be in a state; to show or express something in art, words or another language",
      "使变得；表现；翻译",
      "The shock {rendered} her speechless.|evoked resonated | The poem is hard to {render} into English.|evoke resonate | The artist {rendered} the forest in soft greens.|resonated explanatory",
      "evoke translate",
    ),
    word(
      "evoke evokes evoked evoking",
      "to bring a feeling, memory or image into someone's mind",
      "唤起；引起",
      "The smell of bread {evokes} memories of my grandmother's kitchen.|renders resonates | The music {evokes} the calm of a summer evening.|resonates explanatory | Old photographs {evoke} a strong feeling of the past.|resonate notation",
      "resonate invoke",
    ),
    word(
      "resonate resonates resonated resonating",
      "to have special meaning for people and seem true to them; to make a deep, long sound",
      "引起共鸣；回响",
      "Her speech {resonated} with young people.|evoked rendered | The bell's sound {resonated} through the hall.|evoked rendered | The story's message still {resonates} today.|evokes renders",
      "evoke echo",
    ),
    word(
      "symbolic symbolically",
      "standing for something else, especially an idea; important as a sign rather than in practice",
      "象征性的",
      "The dove is a {symbolic} sign of peace.|ambiguous explanatory | The handshake was {symbolic}: the two schools were now friends.|ambiguous descriptive | The fee is only {symbolic}, just one yuan.|ambiguous explanatory",
      "symbol expressive",
    ),
    word(
      "ambiguous",
      "having more than one possible meaning; not clear",
      "模棱两可的；含糊的",
      "*I saw her duck* is {ambiguous}: a bird, or a quick move down?|symbolic explanatory | His answer was {ambiguous}, so we still don't know if he will come.|expressive descriptive | The ending of the film is deliberately {ambiguous}: you decide what happens.|explanatory descriptive",
      "vague symbolic",
    ),
    word(
      "descriptive",
      "describing something, especially in detail; describing how language is used rather than giving rules",
      "描述性的",
      "Use {descriptive} words like *gleaming* and *crumbling* in your story.|ambiguous explanatory | A {descriptive} essay paints a picture of a place.|symbolic ambiguous | Her letters are very {descriptive}: you can almost see the mountains.|ambiguous symbolic",
      "expressive explanatory",
    ),
    word(
      "expressive",
      "showing feelings or meaning clearly",
      "富于表现力的",
      "The dancer's face is very {expressive}: every feeling shows.|explanatory symbolic | Music is an {expressive} art that speaks without words.|ambiguous explanatory | Her eyes were {expressive}, full of joy and surprise.|descriptive explanatory",
      "descriptive impressive",
    ),
    word(
      "explanatory",
      "giving the reasons for something or making it clear",
      "解释性的；说明的",
      "The museum adds {explanatory} notes beside each painting.|expressive symbolic | The chart comes with a short {explanatory} text.|symbolic ambiguous | Read the {explanatory} footnote if a word is unclear.|ambiguous expressive",
      "descriptive explicit",
    ),
    word(
      "notation notations",
      "a system of signs or symbols used to write music, numbers or moves",
      "记号法；符号",
      "Music {notation} uses notes on five lines.|descriptor evoke | Chemists use the {notation} H₂O for water.|descriptor render | Chess {notation} lets players write down every move.|descriptor resonate",
      "symbol note",
    ),
    word(
      "descriptor descriptors",
      "a word or phrase used to describe or identify something",
      "描述词；描述符",
      "*Friendly* is the best {descriptor} for our new teacher.|notation render | Each picture in the database has {descriptors} like *red* and *round*.|evokes resonates | Choose a {descriptor} that fits the job: *careful* or *quick*?|notation render",
      "notation adjective",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "To *render* is to make into a state or to express; to *evoke* is to bring to mind; to *resonate* is to seem true and meaningful to people.",
        "*render* 是使变得、表现；*evoke* 是唤起；*resonate* 是引起共鸣。",
      ),
      meaning: t(
        "*Symbolic* means standing for something; *ambiguous* means with two meanings; *descriptive*, *expressive* and *explanatory* describe, show feeling and make clear. *Notation* is a system of signs, and a *descriptor* is a describing word.",
        "*symbolic* 是象征性的；*ambiguous* 是有两种意思的；*descriptive*、*expressive*、*explanatory* 分别是描述、表达情感和解释。*notation* 是一套符号，*descriptor* 是描述词。",
      ),
      spell: t(
        "*Ambiguous* ends *-uous*; *explanatory* drops the i of *explain*; *descriptor* ends *-or*.",
        "*ambiguous* 以 *-uous* 结尾；*explanatory* 去掉了 *explain* 的 i；*descriptor* 以 *-or* 结尾。",
      ),
    },
    notes: `
      render|speechless after a shock;a poem into English;a forest in soft greens|to render is to make something be in a state, or to express it; to make is the everyday word|render 是使变得、表现；make 是日常用词|evoked=you evoke a feeling, but *evoked her speechless* isn't English=evoke 是唤起;resonated=resonate takes no object, so *resonated her speechless* isn't English=resonate 是引起共鸣;evoke=a poem is translated, not called to mind, into English=evoke 是唤起;resonate=*resonate into English* isn't English=resonate 是引起共鸣;explanatory=*the artist explanatory the forest* isn't English=explanatory 是解释性的|render speechless · render into English|*render* also means to give help: *render assistance*|*render* 也指给予
      evoke|bread and grandmother's kitchen;a summer evening;old photographs|to evoke is to bring to mind; to invoke is to call on for help or support|evoke 是唤起；invoke 是援引|renders=bread doesn't render memories, it brings them back=render 是表现;resonates=resonate takes no object: *resonates memories* isn't English=resonate 是引起共鸣;explanatory=*the music explanatory the calm* isn't English=explanatory 是解释性的;resonate=*resonate a strong feeling* isn't English=resonate 是引起共鸣;notation=notation is a noun for signs, not a verb=notation 是记号法|evoke memories · evoke a feeling|*e-* + *voke*, to call out|*e-* 加 *voke*（呼唤）
      resonate|a speech and young people;a bell in a hall;a message still true|to resonate is to seem meaningful or to echo; to evoke is to call up a feeling|resonate 是引起共鸣；evoke 是唤起|evoked/evokes=evoke needs an object, so *evoked with young people* and *still evokes today* aren't English=evoke 是唤起;rendered/renders=*rendered with young people* and *rendered through the hall* aren't English=render 是使变得|resonate with · resonate through|*resonate* comes from *resound*, to sound again|*resonate* 与 *resound* 同源
      symbolic|a dove and peace;a handshake between schools;a fee of one yuan|symbolic means standing for an idea; real or practical means having a direct effect|symbolic 是象征性的；practical 是实际的|ambiguous=a dove clearly means peace, a handshake clearly means friendship, and one yuan is clear too=ambiguous 是模棱两可的;explanatory=a dove and a small fee explain nothing=explanatory 是解释性的;descriptive=a handshake doesn't describe=descriptive 是描述性的|a symbolic gesture · purely symbolic|*symbolic* comes from *symbol*|*symbolic* 来自 *symbol*
      ambiguous|I saw her duck;an unclear answer;an open ending|ambiguous means with more than one meaning; vague means not clear or exact|ambiguous 是模棱两可的；vague 是含糊的|symbolic=*I saw her duck* doesn't stand for an idea, it has two meanings=symbolic 是象征性的;explanatory=a sentence with two meanings explains nothing, and an ending that lets you decide doesn't explain=explanatory 是解释性的;expressive=an expressive answer would show feeling, but this one left us unsure=expressive 是富于表现力的;descriptive=*descriptive* answers and endings describe, they aren't unclear=descriptive 是描述性的|deliberately ambiguous · an ambiguous answer|*ambiguous* ends *-uous*: am · BIG · yoo · us|*ambiguous* 以 *-uous* 结尾
      descriptive|gleaming and crumbling;a picture of a place;letters about mountains|descriptive means describing in detail; expressive means showing feeling|descriptive 是描述性的；expressive 是富于表现力的|ambiguous=*gleaming* and *crumbling* are clear, not with two meanings=ambiguous 是模棱两可的;explanatory=words that paint a picture don't explain reasons=explanatory 是解释性的;symbolic=*a symbolic essay* isn't one that paints a place=symbolic 是象征性的|a descriptive essay · descriptive words|*describe* gives *descriptive*: the b becomes p|*describe* 变 *descriptive*，b 变 p
      expressive|a dancer's face;music without words;eyes full of joy|expressive means showing feeling; impressive means making you admire it|expressive 是富于表现力的；impressive 是令人钦佩的|explanatory=a face and eyes show feelings, they don't explain=explanatory 是解释性的;symbolic=*every feeling shows* is about expression, not standing for an idea=symbolic 是象征性的;ambiguous=*an ambiguous art that speaks without words* misses the point=ambiguous 是模棱两可的;descriptive=eyes don't describe, they show=descriptive 是描述性的|an expressive face · highly expressive|*express* + *-ive*|*express* 加 *-ive*
      explanatory|notes beside paintings;a text with a chart;a footnote for an unclear word|explanatory means making clear; descriptive means describing|explanatory 是解释性的；descriptive 是描述性的|expressive=notes and footnotes make things clear, they don't show feeling=expressive 是富于表现力的;symbolic=notes beside paintings don't stand for an idea=symbolic 是象征性的;ambiguous=a text that comes with a chart is meant to make it clear=ambiguous 是模棱两可的|explanatory notes · self-explanatory|*explain* drops its i in *explanatory*|*explanatory* 去掉了 *explain* 的 i
      notation|notes on five lines;H₂O for water;every chess move|notation is a system of signs; a note is one sign or a short message|notation 是记号法；note 是音符或便条|descriptor=a descriptor is a describing word, not a system of signs=descriptor 是描述词;evoke=*music evoke* isn't English=evoke 是唤起;render=*the render H₂O* isn't English=render 是表现;resonate=*chess resonate lets players* isn't English=resonate 是引起共鸣|music notation · in notation|*notation* comes from *note*|*notation* 来自 *note*
      descriptor|friendly for a new teacher;red and round in a database;careful or quick|a descriptor is a word that describes; a notation is a system of signs|descriptor 是描述词；notation 是记号法|notation=*friendly* is one word, not a system of signs=notation 是记号法;render=*the best render* isn't English=render 是表现;evokes=*has evokes* isn't English=evoke 是唤起;resonates=a verb form can't be what something has=resonate 是引起共鸣|a descriptor for · a good descriptor|*descriptor* ends *-or*|*descriptor* 以 *-or* 结尾
    `,
  },
});

/** topics are the word topics of meaning and symbols. */
export const topics: readonly TopicDef[] = [figures, making].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [figures, making].map((v) => v.batch);
