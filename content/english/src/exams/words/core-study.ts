// Exam words of study: the adjectives that name a field and the nouns of school work, which the test subjects use and
// no level up to B2 teaches (docs/english-curriculum.md §6.7). Chosen from the New General Service List; every
// sentence is written here.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import { vocabularyTopic, word } from "../../levels/words.ts";
import type { WordBatch } from "../../pack.ts";

const fields = vocabularyTopic({
  id: "exam-words-study-1",
  title: t("Exam Words: Study, 1", "考试词汇：学习（一）"),
  summary: t(
    "Adjectives of fields: environmental, historical, technical, musical, educational, democratic, institutional, functional, conservative and regional.",
    "领域形容词：环境的、历史的、技术的、音乐的、教育的、民主的、机构的、实用的、保守的和地区的。",
  ),
  intro: t(
    "Many adjectives come from the name of a field. An **environmental** problem harms nature, a **historical** building is from the past, and a **technical** problem is with a machine. A **musical** instrument makes music, and an **educational** game teaches. A **democratic** country votes, and **institutional** rules belong to an organization. A **functional** kitchen is practical, a **conservative** person dislikes change, and **regional** news is about one area.",
    "许多形容词来自领域的名称。**environmental**（环境的）问题危害自然，**historical**（历史的）建筑来自过去，**technical**（技术的）故障出在机器上。**musical**（音乐的）乐器能奏乐，**educational**（教育的）游戏能教人。**democratic**（民主的）国家投票选举，**institutional**（机构的）规章属于某个组织。**functional**（实用的）厨房讲究实用，**conservative**（保守的）人不喜欢变化，**regional**（地区的）新闻讲一个地区。",
  ),
  prerequisites: ["b2-words-higher-education", "b2-words-academic-adjectives"],
  words: [
    word(
      "environmental",
      "about the natural world and how people affect it",
      "环境的；环保的",
      "Air pollution is a serious {environmental} problem.|musical democratic | Plastic bags cause great {environmental} damage to the sea.|musical educational | Many companies now study the {environmental} effects of their factories.|musical democratic",
      "musical democratic",
    ),
    word(
      "historical",
      "about history or the past",
      "历史的；有关历史的",
      "The museum has many {historical} documents from the 1800s.|musical functional | This castle is an important {historical} building.|musical democratic | She enjoys {historical} novels set in ancient Rome.|technical functional",
      "musical functional",
    ),
    word(
      "technical",
      "about machines, practical skills or science; using the special words of a subject",
      "技术的；专业的",
      "The flight was late because of a {technical} problem.|musical democratic | He studied at a {technical} college to become an engineer.|musical conservative | The report uses too many {technical} words for most readers.|democratic institutional",
      "musical democratic",
    ),
    word(
      "musical",
      "about music; good at playing or enjoying music",
      "音乐的；有音乐天赋的",
      "The piano and the violin are {musical} instruments.|democratic environmental | She comes from a very {musical} family, and they all play.|democratic functional | The school puts on a {musical} show every spring.|functional institutional",
      "democratic environmental",
    ),
    word(
      "educational",
      "about teaching and learning; teaching you something",
      "教育的；有教育意义的",
      "This website has {educational} games for young children.|democratic conservative | Visiting the science museum was very {educational}.|democratic regional | Teachers and parents meet to talk about the {educational} needs of each child.|musical democratic",
      "democratic conservative",
    ),
    word(
      "democratic",
      "where people choose their leaders by voting; treating everyone as equal",
      "民主的",
      "In a {democratic} country, people vote for their leaders.|musical technical | The class made a {democratic} decision, and everyone voted.|musical environmental | Free newspapers are important in a {democratic} society.|musical functional",
      "musical technical",
    ),
    word(
      "institutional",
      "about large organizations such as schools, banks or hospitals",
      "机构的；制度的",
      "The school's {institutional} rules say every student must wear a uniform.|musical environmental | Large {institutional} investors, such as banks, own most of the company.|musical historical | Some old people live in {institutional} care, such as a care home.|musical technical",
      "musical environmental",
    ),
    word(
      "functional",
      "practical and useful; working as it should",
      "实用的；能正常运转的",
      "The kitchen is small but {functional}.|democratic historical | Is the old lift still {functional}?|musical democratic | She likes simple, {functional} furniture.|democratic institutional",
      "democratic historical",
    ),
    word(
      "conservative",
      "not liking sudden change; careful and lower than it might be, as a guess",
      "保守的；稳妥的",
      "My grandparents are {conservative} and don't like new ideas.|musical technical | A {conservative} guess is that the trip will cost 500 dollars.|musical democratic | He wears {conservative} clothes to work: a grey suit and a white shirt.|environmental democratic",
      "musical technical",
    ),
    word(
      "regional",
      "about one area of a country or of the world",
      "地区的；区域的",
      "The {regional} news covers stories from towns near here.|musical technical | Each part of China has its own {regional} food.|democratic technical | The team won the {regional} competition and now goes to the national final.|historical technical",
      "musical technical",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "Match the field to the noun: an *environmental* problem, a *technical* fault, a *musical* instrument, a *democratic* vote, *regional* food.",
        "把领域和名词对上：*environmental* problem、*technical* fault、*musical* instrument、*democratic* vote、*regional* food。",
      ),
      meaning: t(
        "*Institutional* is about organizations, *functional* is practical, and *conservative* dislikes change; *historical* is about the past, *regional* about one area.",
        "*institutional* 关乎机构，*functional* 讲实用，*conservative* 不喜欢变化；*historical* 关乎过去，*regional* 关乎一个地区。",
      ),
      spell: t(
        "Most add *-al* to a noun: *environment*, *history*, *music*, *region*, *function*; *democratic* ends in *-ic*; *conservative* ends in *-ative*.",
        "大多是在名词后加 *-al*：*environment*、*history*、*music*、*region*、*function*；*democratic* 以 *-ic* 结尾；*conservative* 以 *-ative* 结尾。",
      ),
    },
    notes: `
      environmental|air pollution;plastic in the sea;factories|environmental is about nature and how we affect it; social is about people living together|environmental 是环境的；social 是社会的|musical=musical is about music, not pollution or factories=musical 是音乐的;democratic=democratic is about voting, not damage to nature=democratic 是民主的;educational=*educational damage* isn't English=educational 是教育的|an environmental problem · environmental damage|*environmental*: en · VY · run · MEN · tul, with *n* before *m*|*environmental* 中 m 前有 n
      historical|documents from the 1800s;a castle;novels set in Rome|historical is about the past; modern is about now|historical 是历史的；modern 是现代的|musical=*musical documents from the 1800s* isn't what a museum keeps here=musical 是音乐的;functional=functional means practical, not from the past=functional 是实用的;democratic=*a democratic building* isn't English=democratic 是民主的;technical=*technical novels set in Rome* isn't a kind of story=technical 是技术的|a historical building · historical novels|*historical* comes from *history*: y becomes *-ical*|*historical* 来自 *history*
      technical|a late flight;a college for engineers;hard words in a report|technical is about machines and special skills; artistic is about art|technical 是技术的；artistic 是艺术的|musical=*a musical problem* doesn't make a flight late=musical 是音乐的;democratic=democratic is about voting, not a machine fault or engineering=democratic 是民主的;conservative=*a conservative college* doesn't train engineers=conservative 是保守的;institutional=*institutional words* aren't the special words of a subject=institutional 是机构的|a technical problem · technical words|*technical* has *ch* said as k: TEK · nih · kul|*technical* 的 *ch* 读 k
      musical|a piano and a violin;a family who all play;a spring show|musical is about music; silent means with no sound|musical 是音乐的；silent 是无声的|democratic=*democratic instruments* isn't English=democratic 是民主的;environmental=*environmental instruments* isn't about the piano=environmental 是环境的;functional=*a functional family, and they all play* isn't about music=functional 是实用的;institutional=*an institutional show* isn't a kind of school show=institutional 是机构的|musical instruments · a musical family|*musical* is *music* plus *-al*|*musical* 是 *music* 加 *-al*
      educational|games for children;a science museum;each child's needs|educational teaches you something; entertaining only gives fun|educational 是有教育意义的；entertaining 是娱乐性的|democratic=*democratic games* isn't English=democratic 是民主的;conservative=*conservative games* isn't about learning=conservative 是保守的;regional=*very regional* isn't what a museum visit is=regional 是地区的;musical=*the musical needs of each child* isn't what teachers meet about here=musical 是音乐的|educational games · very educational|*educational* comes from *educate*: e · dyoo · KAY · shuh · nul|*educational* 来自 *educate*
      democratic|voting for leaders;a class decision;free newspapers|democratic means people choose by voting; a dictatorship has one ruler|democratic 是民主的；dictatorship 是独裁|musical=musical is about music, not voting=musical 是音乐的;technical=*a technical country* isn't about voting=technical 是技术的;environmental=*an environmental decision, and everyone voted* doesn't fit=environmental 是环境的;functional=*a functional society* isn't about free newspapers=functional 是实用的|a democratic country · a democratic decision|*democratic* comes from *democracy*: dem · uh · KRAT · ik|*democratic* 来自 *democracy*
      institutional|school rules;banks as investors;care homes|institutional is about large organizations; personal is about one person|institutional 是机构的；personal 是个人的|musical=*musical rules* about uniforms isn't sense=musical 是音乐的;environmental=*environmental rules say every student must wear a uniform* doesn't fit=environmental 是环境的;historical=*historical investors such as banks* isn't English=historical 是历史的;technical=*technical care* isn't a care home=technical 是技术的|institutional rules · institutional care|*institutional*: *institution* plus *-al*|*institutional* 是 *institution* 加 *-al*
      functional|a small kitchen;an old lift;simple furniture|functional is practical or working; decorative is only for looks|functional 是实用的；decorative 是装饰性的|democratic=*a democratic kitchen* isn't English=democratic 是民主的;historical=*small but historical* isn't how a kitchen is judged=historical 是历史的;musical=*is the lift still musical* is not said in English=musical 是音乐的;institutional=*simple, institutional furniture* isn't about being practical=institutional 是机构的|small but functional · still functional|*functional* comes from *function*|*functional* 来自 *function*
      conservative|grandparents and new ideas;a guess about cost;a grey suit|conservative dislikes change or stays careful; radical wants big change|conservative 是保守的；radical 是激进的|musical=musical is about music, not disliking new ideas=musical 是音乐的;technical=technical is about machines, not about new ideas=technical 是技术的;democratic=*a democratic guess* isn't English=democratic 是民主的;environmental=*environmental clothes* is not said in English=environmental 是环境的|a conservative guess · conservative clothes|*conservative* ends in *-ative*: kun · SUR · vuh · tiv|*conservative* 以 *-ative* 结尾
      regional|local news;food in China;a competition before the final|regional is about one area; national is about a whole country|regional 是地区的；national 是全国的|musical=*the musical news* isn't news from towns near here=musical 是音乐的;technical=*technical news* or *technical food* isn't about one area=technical 是技术的;democratic=*democratic food* isn't English=democratic 是民主的;historical=*the historical competition* isn't the step before the national final=historical 是历史的|regional news · regional food|*regional* comes from *region*: REE · juh · nul|*regional* 来自 *region*
    `,
  },
});

const schoolwork = vocabularyTopic({
  id: "exam-words-study-2",
  title: t("Exam Words: Study, 2", "考试词汇：学习（二）"),
  summary: t(
    "Nouns of study: mathematics, examination, verb, noun, narrative, representation, preparation, measurement, reflection and hint.",
    "学习的名词：数学、考试、动词、名词、叙述、表现、准备、测量、倒影和提示。",
  ),
  intro: t(
    "School work has its own nouns. **Mathematics** is the study of numbers, and an **examination** is a formal test or a careful look. A **verb** shows an action, and a **noun** names a thing. A **narrative** is a story, and a **representation** is a picture that stands for something. **Preparation** is getting ready, a **measurement** is a size found by measuring, a **reflection** is an image in a mirror or careful thought, and a **hint** is a small clue.",
    "学习有自己的一套名词。**mathematics**（数学）研究数字，**examination**（考试；检查）是正式测验或仔细查看。**verb**（动词）表示动作，**noun**（名词）给事物命名。**narrative**（叙述）是故事，**representation**（表现）是代表某物的图像。**preparation**（准备）是做好准备，**measurement**（测量）是量出的尺寸，**reflection**（倒影；反思）是镜中的影像或深思，**hint**（提示）是小小的线索。",
  ),
  prerequisites: ["exam-words-study-1"],
  words: [
    word(
      "mathematics",
      "the study of numbers, shapes and amounts",
      "数学",
      "She studies {mathematics} at university.|narrative reflection | Algebra and geometry are parts of {mathematics}.|narrative preparation | Computers are built on {mathematics}.|hint reflection",
      "narrative reflection",
    ),
    word(
      "examination examinations",
      "a formal test of what you know; a careful look at something",
      "考试；检查",
      "Students must pass a final {examination} to get their degree.|reflection narrative | After a careful {examination}, the doctor said the leg was not broken.|narrative hint | The {examinations} take place in June.|reflections nouns",
      "reflection narrative",
    ),
    word(
      "verb verbs",
      "a word that shows an action or a state, such as *run* or *be*",
      "动词",
      "“Swim” is a {verb}, and “swimmer” is a noun.|noun hint | Every sentence needs a {verb}, such as “go” or “is”.|noun narrative | Irregular {verbs}, like “go” and “went”, must be learned by heart.|nouns hints",
      "noun hint",
    ),
    word(
      "noun nouns",
      "a word for a person, place, thing or idea, such as *girl* or *love*",
      "名词",
      "“Happiness” is a {noun}, but “happy” is an adjective.|verb hint | In English, most {nouns} add -s in the plural.|verbs hints | “London” is a proper {noun}, so it starts with a capital letter.|verb narrative",
      "verb hint",
    ),
    word(
      "narrative narratives",
      "a story, or a description of events in order",
      "叙述；故事",
      "The book is a {narrative} of her journey across Africa.|measurement verb | Write a short {narrative} about your best day.|measurement examination | The film tells its {narrative} through the eyes of a child.|measurement hint",
      "measurement verb",
    ),
    word(
      "representation representations",
      "a picture or sign that stands for something; speaking or acting for other people",
      "表现；描绘；代表",
      "The map is a {representation} of the city.|preparation examination | This painting is a {representation} of peace.|preparation measurement | Women want fair {representation} in government.|preparation reflection",
      "preparation examination",
    ),
    word(
      "preparation preparations",
      "the act of getting ready for something",
      "准备；预备",
      "Good {preparation} is the key to passing a test.|representation narrative | The {preparations} for the festival took weeks.|representations reflections | The meal needs an hour of {preparation}.|representation reflection",
      "representation narrative",
    ),
    word(
      "measurement measurements",
      "the act of measuring; a size or amount found by measuring",
      "测量；尺寸",
      "Take the {measurements} of the room before you buy a carpet.|narratives reflections | Accurate {measurement} is important in science.|narrative reflection | Temperature {measurement} is done with a thermometer.|narrative representation",
      "narrative reflection",
    ),
    word(
      "reflection reflections",
      "an image seen in a mirror or in water; careful thought",
      "倒影；映像；反思",
      "She saw her {reflection} in the lake.|preparation measurement | After much {reflection}, he decided to study medicine.|measurement narrative | The moon's light is a {reflection} of the sun's.|preparation narrative",
      "preparation measurement",
    ),
    word(
      "hint hints hinted",
      "a small sign or piece of help that leads you to an answer; a small amount",
      "提示；暗示；少许",
      "Can you give me a {hint}? I can't guess the answer.|verb noun | There's a {hint} of lemon in this cake.|verb narrative | She {hinted} that she might leave the club.|measured prepared",
      "verb noun",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "A *verb* shows an action and a *noun* names a thing; *give a hint*, *pass an examination*, *take measurements* and *see your reflection* are fixed pairs.",
        "*verb* 表示动作，*noun* 给事物命名；*give a hint*、*pass an examination*、*take measurements*、*see your reflection* 是固定搭配。",
      ),
      meaning: t(
        "A *narrative* tells events in order, and a *representation* stands for something; *preparation* is getting ready, and *measurement* finds a size.",
        "*narrative* 按顺序讲述事件，*representation* 代表某物；*preparation* 是准备，*measurement* 是测出尺寸。",
      ),
      spell: t(
        "*Mathematics* ends in *-ics* and is one subject; *narrative* has double r; *preparation* has *-par-*, not *-per-*.",
        "*mathematics* 以 *-ics* 结尾，指一门学科；*narrative* 有两个 r；*preparation* 中是 *-par-*，不是 *-per-*。",
      ),
    },
    notes: `
      mathematics|a university subject;algebra and geometry;how computers work|mathematics is the study of numbers and shapes; literature is the study of writing|mathematics 是数学；literature 是文学|narrative=a narrative is a story, not a university subject of numbers=narrative 是叙述;reflection=*studies reflection at university* isn't a subject of numbers=reflection 是反思;preparation=algebra isn't a part of preparation=preparation 是准备;hint=*built on hint* isn't English=hint 是提示|study mathematics · parts of mathematics|*mathematics* has an e after the th: math · uh · MAT · iks|*mathematics* 中 th 后有 e
      examination|a final test for a degree;a doctor checking a leg;tests in June|an examination is a formal test or a careful look; a lesson is a time of teaching|examination 是考试、检查；lesson 是课|reflection/reflections=a reflection is an image or careful thought, not a test you pass=reflection 是倒影、反思;narrative=a narrative is a story, not a test for a degree=narrative 是叙述;hint=*after a careful hint* isn't English=hint 是提示;nouns=nouns are words, and they don't take place in June=noun 是名词|pass an examination · a careful examination|*examination* comes from *examine*: drop the e, add *-ation*|*examination* 来自 *examine*
      verb|swim and swimmer;what a sentence needs;go and went|a verb shows an action or state; a noun names a thing|verb 是动词；noun 是名词|noun/nouns=a noun names a thing, but *swim* is an action and *went* is a past form=noun 是名词;hint/hints=a hint is a clue, not a kind of word like *go*=hint 是提示;narrative=a narrative is a story, not *go* or *is*=narrative 是叙述|an irregular verb · a verb such as|*verb* has *er*, not *ir*|*verb* 中是 *er*
      noun|happiness and happy;plurals with -s;London|a noun names a person, place or thing; a verb shows an action|noun 是名词；verb 是动词|verb/verbs=a verb shows an action, and *happiness* and *London* are names=verb 是动词;hint/hints=a hint is a clue, not a kind of word with a plural=hint 是提示;narrative=*a proper narrative* isn't the word for a name like London=narrative 是叙述|a proper noun · plural nouns|*noun* has *ou*: like *now* plus n|*noun* 中是 *ou*
      narrative|a journey across Africa;your best day;a film through a child's eyes|a narrative tells events in order; a description tells what something is like|narrative 是叙述；description 是描写|measurement=a measurement is a size, not the story of a journey=measurement 是测量;verb=*a verb of her journey* isn't English=verb 是动词;examination=*write a short examination about your best day* is not said in English=examination 是考试;hint=*tells its hint through the eyes of a child* doesn't work in English=hint 是提示|a narrative of · tell a narrative|*narrative* has double r: NAR · uh · tiv|*narrative* 有两个 r
      representation|a map;a painting of peace;women in government|a representation stands for something or speaks for others; the original is the real thing|representation 是代表、描绘；original 是原物|preparation=preparation is getting ready, not a picture of a city=preparation 是准备;examination=*the map is an examination of the city* isn't English=examination 是考试;measurement=*a measurement of peace* is not said in English=measurement 是测量;reflection=*fair reflection in government* isn't having people speak for you=reflection 是反思|a representation of · fair representation|*representation*: *represent* plus *-ation*|*representation* 是 *represent* 加 *-ation*
      preparation|passing a test;a festival;cooking a meal|preparation is getting ready; the result is what comes after|preparation 是准备；result 是结果|representation/representations=a representation stands for something, not getting ready for a test or a festival=representation 是代表;narrative=a narrative is a story, not what passes a test=narrative 是叙述;reflections/reflection=reflections are images or thoughts, not the work before a festival or a meal=reflection 是倒影、反思|good preparation · preparations for|*preparation* has *-par-*: prep · uh · RAY · shun|*preparation* 中是 *-par-*
      measurement|a room and a carpet;science;a thermometer|a measurement is a size found by measuring; a guess is not measured|measurement 是测量；guess 是猜测|narratives/narrative=narratives are stories, not sizes of a room=narrative 是叙述;reflections/reflection=reflections are images in a mirror, not what a thermometer gives=reflection 是倒影;representation=*temperature representation is done with a thermometer* isn't the word=representation 是代表|take measurements · accurate measurement|*measurement*: *measure* plus *-ment*, keeping the e|*measurement* 保留 e：*measure* 加 *-ment*
      reflection|a face in a lake;choosing to study medicine;moonlight|a reflection is an image in a mirror or water, or careful thought; a shadow is a dark shape|reflection 是倒影、反思；shadow 是影子|preparation=*saw her preparation in the lake* isn't English=preparation 是准备;measurement=*saw her measurement in the lake* or *after much measurement he decided* isn't sense=measurement 是测量;narrative=*the moon's light is a narrative* is not said in English=narrative 是叙述|see your reflection · after much reflection|*reflection* ends in *-ction*: *reflect* plus *-ion*|*reflection* 是 *reflect* 加 *-ion*
      hint|a guessing game;lemon in a cake;leaving a club|a hint is a small clue or amount; the answer is what you find|hint 是提示、少许；answer 是答案|verb=*give me a verb* doesn't help me guess=verb 是动词;noun=*give me a noun* isn't a clue=noun 是名词;narrative=*a narrative of lemon* isn't English=narrative 是叙述;measured=*she measured that she might leave* is not said in English=measure 是测量;prepared=*she prepared that she might leave* doesn't work in English=prepare 是准备|give a hint · a hint of|*hint* is said as it is spelled|*hint* 按拼写发音
    `,
  },
});

/** topics are the exam word topics of study. */
export const topics: readonly TopicDef[] = [fields, schoolwork].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [fields, schoolwork].map((v) => v.batch);
