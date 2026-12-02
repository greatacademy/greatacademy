// More words of A2, second part: words of the Ministry of Education's level 3 (curriculum §16.5) that B1 and B2
// taught, brought down into topics placed in the A2 units whose themes they share.

import type { TopicDef } from "@ga/content";
import { t } from "@ga/content";
import type { WordBatch } from "../../pack.ts";
import { vocabularyTopic, word } from "../words.ts";

const subjects = vocabularyTopic({
  id: "a2-words-subjects-and-exams",
  title: t("Subjects and Exams", "科目和考试"),
  summary: t(
    "Biology, chemistry, physics and geography; literature, law and drama; education and terms; grades, exams and marks, and passing.",
    "生物、化学、物理和地理；文学、法律和戏剧；教育和学期；成绩、考试和分数，以及及格。",
  ),
  intro: t(
    "This **term** I study **biology**, **chemistry** and **physics**. At the end there is an **exam**, and I hope to **pass** with a good **grade**. These words help you talk about school subjects and tests.",
    "这个 **term**（学期）我学 **biology**（生物）、**chemistry**（化学）和 **physics**（物理）。期末有 **exam**（考试），我希望能 **pass**（及格），拿个好 **grade**（成绩）。这些词帮你谈论学校的科目和考试。",
  ),
  prerequisites: ["a2-words-school-and-work-tasks"],
  words: [
    word(
      "biology",
      "the study of living things",
      "生物",
      "In {biology}, we studied how plants grow. | She wants to study {biology} because she loves animals. | Our {biology} class went to the zoo to watch how animals live.",
      "chemistry geography",
    ),
    word(
      "chemistry",
      "the study of what things are made of and how they change when they are mixed",
      "化学",
      "In {chemistry} class, we mixed two things in a glass and they turned blue. | My {chemistry} teacher wears a white coat in the lab when she mixes acids. | Water is H2O: you learn that in {chemistry}.",
      "physics biology",
    ),
    word(
      "physics",
      "the study of energy, light, heat, movement and forces",
      "物理",
      "In {physics}, we learned why things fall to the ground. | Einstein is famous for his work in {physics}. | Our {physics} teacher showed us how light moves.",
      "chemistry engineering",
    ),
    word(
      "geography",
      "the study of countries, mountains, rivers and weather",
      "地理",
      "In {geography}, we learned about the longest rivers in the world. | Maps of mountains and rivers are very important in {geography}. | Our {geography} teacher showed us photos of volcanoes.",
      "history biology",
    ),
    word(
      "literature",
      "books, plays and poems, and the study of them",
      "文学",
      "We read a play by Shakespeare in {literature} class. | She studied English {literature} at university and read hundreds of novels and poems. | Chinese {literature} has many famous poems.",
      "history philosophy",
    ),
    word(
      "law laws",
      "the rules of a country; the study of these rules",
      "法律",
      "Stealing is against the {law}. | She studied {law} for five years and now helps people in court. | A new {law} says that cyclists must wear helmets.",
      "politics drama",
    ),
    word(
      "drama",
      "the study and acting of plays; an exciting event",
      "戏剧",
      "In {drama} class, we act out stories. | She joined the school {drama} club and acted in three plays. | The {drama} teacher helped us learn our lines for the play.",
      "literature music",
    ),
    word(
      "education",
      "the teaching and learning that happens at school and university",
      "教育",
      "Years of good {education} at school and university help you find a good job. | In many countries, children get free {education} at school until they are eighteen. | She went to the USA for her university {education}.",
      "homework knowledge",
    ),
    word(
      "term terms",
      "one of the parts of the school year, often three",
      "（一年三段的）学期",
      "The summer {term}, with twelve weeks of lessons, ends in July. | We have exams at the end of every {term}. | A British school year is split into three {terms}.|exams deadlines",
      "exam deadline",
      "semester",
    ),
    word(
      "grade grades",
      "a letter or number that shows how good a piece of work is; a year at school",
      "成绩；年级",
      "She got a good {grade}, an A, in math. | My brother is in the fifth {grade}. | You need good {grades}, mostly A's, to go to that university.|deadlines presentations",
      "deadline presentation",
      "mark",
    ),
    word(
      "exam exams",
      "an important test of what you know",
      "考试",
      "I have a history {exam} in the big hall tomorrow, with two hours to answer the questions. | Did you pass all your {exams}?|essays grades | We can't use our phones during the {exam}.",
      "essay grade",
    ),
    word(
      "mark marks",
      "a number or letter given for a piece of school work",
      "分数",
      "I got full {marks} on the spelling test.|terms essays | What {mark} did you get for your essay? | The pass {mark} is sixty.",
      "term essay",
      "grade",
    ),
    word(
      "pass passes passed passing",
      "to be successful in an exam or test",
      "通过（考试）",
      "If you study hard, you'll {pass} the exam. | Only half of the class {passed} the driving test and got their licenses.|failed revised | You {passed} with a grade of A.|failed revised",
      "fail revise",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *pass* an exam or *fail* it, and you *get* a good *grade* or *mark*. School subjects take no *a* or *the*: *I like biology*.",
        "考试是 *pass* 或 *fail*，成绩是 *get* a good *grade* 或 *mark*。学科名前不加 *a* 或 *the*：*I like biology*。",
      ),
      meaning: t(
        "*Biology* is about living things, *chemistry* about what things are made of, and *physics* about forces, light and energy. *Geography* is about places, and *literature* is stories, poems and plays.",
        "*biology* 研究生物，*chemistry* 研究物质组成，*physics* 研究力、光和能量。*geography* 研究地方，*literature* 是小说、诗歌和戏剧。",
      ),
      spell: t(
        "*Physics* and *geography* have ph said like f, and *chemistry* starts with ch said like k.",
        "*physics* 和 *geography* 里的 ph 读作 f；*chemistry* 开头的 ch 读作 k。",
      ),
    },
    notes: `
      biology|how plants grow;a love of animals;how animals live at the zoo|biology studies living things; chemistry studies what things are made of|biology 研究生物；chemistry 研究物质组成|chemistry=chemistry is the study of what things are made of and how they mix, not plants and animals=chemistry 研究物质组成和混合，不是植物和动物;geography=geography is the study of places and land, not how living things grow=geography 研究地方和地形，不是生物怎样生长|bi · ol · o · gy|bio- means life|bio- 表示“生命”
      chemistry|two things in a glass turning blue;acids mixed in the lab;H2O for water|chemistry studies what things are made of and how they change; physics studies energy and forces|chemistry 研究物质及其变化；physics 研究能量和力|physics=physics is the study of energy, light and forces, not of what things are made of and how they mix=physics 研究能量、光和力，不是物质组成和混合;biology=biology is the study of living things, not of liquids and acids=biology 研究生物，不是液体和酸|chem · is · try|ch said like *k*|ch 读作 *k*
      physics|why things fall to the ground;Einstein's work;how light moves|physics studies energy, light and forces; chemistry studies what things are made of|physics 研究能量、光和力；chemistry 研究物质组成|chemistry=chemistry is the study of what things are made of and how they mix, not of why things fall and how light moves=chemistry 研究物质及其混合，不是物体为何下落、光怎样传播;engineering=engineering is designing and building machines and bridges, not studying light and falling things=engineering 是设计建造机器和桥梁，不是研究光和下落|phys · ics|ends in -s but takes a singular verb: physics is…|以 -s 结尾却用单数动词
      geography|the longest rivers in the world;maps of mountains and rivers;photos of volcanoes|geography studies places, land and weather; history studies the past|geography 研究地方、地形和天气；history 研究过去|history=history is the study of the past, not of rivers, mountains and volcanoes=history 研究过去发生的事，不是河流、山脉和火山;biology=biology is the study of living things, not of maps and rivers=biology 研究生物，不是地图和河流|ge · og · ra · phy|ph said like f|ph 读作 f
      literature|a play by Shakespeare;hundreds of novels and poems;famous Chinese poems|literature is books, plays and poems; history is what happened in the past|literature 是文学作品；history 是历史|history=history is the study of what happened in the past, not novels, plays and poems=history 研究过去的事件，不是小说、戏剧和诗歌;philosophy=philosophy is asking big questions about life, not reading novels and poems=philosophy 是探讨人生大问题，不是读小说和诗歌|lit · er · a · ture|-ture at the end, said like *cher*|结尾 -ture 读作 *cher*
      law|stealing;helping people in court;helmets for cyclists|law is the rules of a country; politics is about who is in power|law 是国家的法律；politics 关乎谁掌权|politics=politics is about who is in power and how they win it, not the rules that say what you must not do=politics 关乎谁掌权，不是规定你不能做什么的条文;drama=drama is acting in plays, not the rules of a country=drama 是演戏，不是国家的规则|law|against the law · break the law · study law|against the law 是“违法”
      drama|acting out stories;a club that acts in plays;learning lines for the play|drama is the study and acting of plays; literature is reading books and poems|drama 是表演戏剧；literature 是阅读文学作品|literature=literature is reading books and poems, not acting out stories on a stage=literature 是阅读书和诗，不是在台上表演;music=music is singing and playing songs, not acting in plays=music 是唱歌和演奏，不是演戏|dra · ma|*drama* can also mean an exciting event in real life|*drama* 也可指现实中戏剧性的事件
      education|school and university that help you find a job;free schooling until eighteen;university in the USA|education is all the teaching and learning at school; knowledge is what you know|education 是学校的教与学；knowledge 是所知道的东西|homework=homework is the work you do at home for one lesson, not years of teaching at school and university=homework 是为某节课在家做的作业，不是学校和大学多年的教育;knowledge=knowledge is what you know, not the teaching you get at school=knowledge 是知道的东西，不是在学校接受的教学|ed · u · ca · tion|-tion at the end, and d said like j: *ej-oo-KAY-shun*|结尾 -tion；d 读作 j
      term|twelve weeks of lessons in summer;exams at the end of each one;three parts of a British school year|a term is one of the parts of the school year; an exam is one test|term 是学年中的一个学期；exam 是一次考试|exam/exams=exam is one test, not weeks of lessons in a school year=exam 是一次考试，不是学年中几周的课;deadline/deadlines=deadline is the last day to finish work, not a part of the school year=deadline 是完成作业的最后一天，不是学年的一部分|term|the summer term · the end of term · three terms a year|at the end of term 常不加 the
      grade|an A in math;the fifth year at school;mostly A's for university|a grade is a letter or number for how good work is; a presentation is a talk|grade 是成绩等级；presentation 是展示讲解|deadline/deadlines=deadline is the last day to hand in work, not the letter that shows how good it was=deadline 是交作业的最后一天，不是表示好坏的字母;presentation/presentations=presentation is a talk you give, not a letter or number you get=presentation 是你做的讲解，不是你得到的字母或分数|grade|get a good grade · be in the fifth grade|in the fifth grade 也表示“五年级”
      exam|two hours in the big hall to answer questions;passing all of them;no phones allowed|an exam is an important test; an essay is a piece of writing you do at home|exam 是重要的考试；essay 是写的文章|essay/essays=essay is a piece of writing about a subject, not a test of questions you pass or fail=essay 是就某个话题写的文章，不是要通过的一套试题;grade/grades=grade is the letter you get for your work, not the test itself=grade 是得到的成绩，不是考试本身|ex · am|take an exam · pass an exam · fail an exam|take an exam 是参加考试，pass 是通过
      mark|full points on a spelling test;a score for an essay;sixty to pass|a mark is the number you get for work; a term is a part of the year|mark 是得的分数；term 是学期|term/terms=term is a part of the school year, not a number given for work=term 是学年的一段，不是给作业打的分;essay/essays=essay is the writing you hand in, not the number you get for it=essay 是交的文章，不是得到的分数|mark|full marks · get a mark for… · the pass mark|full marks 用复数
      pass|studying hard for the exam;a driving test that gave licenses;a grade of A|to pass is to be successful in a test; to fail is to not be successful|pass 是考试通过；fail 是不及格|fail/failed=fail means to not be successful in a test, the opposite of getting through with a good result=fail 是没通过，正好和顺利通过相反;revise/revised=revise means to study before a test, not to get through it=revise 是考前复习，不是通过考试|pass|pass an exam, with no *in*; *pass* is also to go past something|pass an exam，不加 in
    `,
  },
});

const learning = vocabularyTopic({
  id: "a2-words-learning-and-truth",
  title: t("Learning and the Truth", "学习和真相"),
  summary: t(
    "Knowledge and ability; attention, effort and focus; methods and progress; the truth, lies and false things; opinions, proving and trust.",
    "知识和能力；注意力、努力和专注；方法和进步；真相、谎言和假的东西；观点、证明和信任。",
  ),
  intro: t(
    "To make **progress**, you need **effort**, **attention** and a good **method**. To find the **truth**, you need more than an **opinion**: you need to **prove** it. These words help you talk about learning and about what is true.",
    "想要 **progress**（进步），需要 **effort**（努力）、**attention**（注意力）和好的 **method**（方法）。想找到 **truth**（真相），光有 **opinion**（观点）不够，还得 **prove**（证明）。这些词帮你谈论学习和真假。",
  ),
  prerequisites: ["a2-words-subjects-and-exams"],
  words: [
    word(
      "knowledge",
      "what you know about something",
      "知识",
      "He has a lot of {knowledge} about old cars. | Reading is a great way to get {knowledge}. | My {knowledge} of Spanish is small: I know only a few words.",
      "memory method",
    ),
    word(
      "ability abilities",
      "the power or skill to do something",
      "能力",
      "She has the {ability} to learn languages very quickly. | The test checks your {ability} to read and write. | Dogs have an amazing {ability} to find lost people.",
      "effort attention",
    ),
    word(
      "attention",
      "the act of watching, listening or thinking about something carefully",
      "注意；注意力",
      "Please pay {attention}. This is important. | The children listened with great {attention}, watching every move the teacher made. | The loud music got everyone's {attention}.",
      "effort memory",
    ),
    word(
      "effort efforts",
      "hard work to do something",
      "努力",
      "Learning a language takes years of time and {effort}: you have to work hard every day. | She made a big {effort} to arrive on time. | Thank you for all the {effort} you put into this hard work.",
      "attention ability",
    ),
    word(
      "focus focuses focused focusing",
      "to give your attention to one thing; the main thing you look at",
      "集中；焦点",
      "Today's lesson will {focus} only on the past simple, not on other tenses. | Put your phone away and {focus} on the lesson. | The main {focus} of this book is family life: almost every page is about it.|method mistake",
      "agree depend",
      "concentrate",
    ),
    word(
      "method methods",
      "a way of doing something",
      "方法",
      "What's the best {method} for learning new words? | Our teacher uses a new {method} to teach reading. | There are many {methods} of cooking rice: boiling, steaming and frying.|efforts abilities",
      "effort ability",
    ),
    word(
      "progress",
      "the act of getting better or nearer to a goal",
      "进步；进展",
      "Your English is getting better. You're making good {progress}. | The doctor is happy with his {progress} after the operation: he is getting stronger every day. | We've made a lot of {progress} on the project this week, and it's almost finished.",
      "effort method",
    ),
    word(
      "truth",
      "what is true; the real facts",
      "真相；事实",
      "Please tell me the {truth}. Did you break the window? | Nobody knows the {truth}, the real facts, about what happened. | There is some {truth} in what he says: part of it is really true.",
      "opinion rumor",
    ),
    word(
      "lie lies lied lying",
      "something you say that you know is not true; to say something that is not true",
      "谎言；说谎",
      "Don't {lie} to me: I know you took it, so stop saying you didn't.|shout whisper | He told a {lie} about his age: he said he was 18, but he's 15. | She was {lying} when she said she was ill: she was at the beach.|shouting whispering",
      "rumor fact",
    ),
    word(
      "false",
      "not true; not real",
      "虚假的；错误的",
      '"The sun goes around the earth." True or {false}? | He told the police his name was Bob, but that was {false}: his real name is Tom. | Many stories online are {false}, so don\'t believe everything you read.',
      "accurate certain",
    ),
    word(
      "opinion opinions",
      "what you think about something",
      "观点；意见",
      "In my {opinion}, the film was too long. | Everyone thinks something different: we each have our own {opinion} about it. | Can I give my {opinion} and say what I think?",
      "fact rumor",
    ),
    word(
      "prove proves proved proving",
      "to show that something is true",
      "证明",
      "Can you {prove} that you were at home? Show me. | The photos {proved} that he was there.|claimed trusted | Scientists have {proved}, with many tests, that smoking causes cancer.|claimed trusted",
      "claim trust",
    ),
    word(
      "trust trusts trusted trusting",
      "to believe that someone is honest or that something is true",
      "信任；相信",
      "I {trust} my best friend with all my secrets. | Don't {trust} or believe everything you read online. | She has always {trusted} her doctor and believes what he says.|proved claimed",
      "prove claim",
    ),
    word(
      "difficulty difficulties",
      "a problem; something that makes it hard to do something",
      "困难",
      "She had {difficulty} finding a job after school.|truth focus | The plan ran into {difficulties} when the money ran out.|truths opinions | He reads with {difficulty} because his eyes are weak.|truth knowledge",
      "effort truth",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *pay attention to* something, *make an effort*, *make progress* and *tell the truth* or *tell a lie*. Look at the verb before the gap.",
        "说 *pay attention to*、*make an effort*、*make progress*、*tell the truth* 或 *tell a lie*。看空格前的动词。",
      ),
      meaning: t(
        "*Effort* is the hard work you put in, and *progress* is getting better because of it. An *opinion* is what you think, and the *truth* is what really is.",
        "*effort* 是付出的努力，*progress* 是因此变好。*opinion* 是你的看法，*truth* 是事实本身。",
      ),
      spell: t(
        "*Knowledge* starts with a silent k; *progress* has double s; the verb *lie* becomes *lying*.",
        "*knowledge* 开头的 k 不发音；*progress* 的 s 双写；动词 *lie* 变成 *lying*。",
      ),
    },
    notes: `
      knowledge|a lot about old cars;reading;only a few words of Spanish|knowledge is what you know; memory is your power to remember|knowledge 是所知道的东西；memory 是记忆力|memory=memory is your power to keep things in your mind, not the facts you know about a subject=memory 是记住东西的能力，不是关于某个话题的知识;method=method is a way of doing something, not what you know=method 是做事的方法，不是你知道的东西|knowl · edge|a silent k, and no plural: a lot of knowledge|k 不发音；没有复数：a lot of knowledge
      ability|learning languages quickly;reading and writing on a test;dogs finding lost people|ability is the power or skill to do something; effort is trying hard|ability 是能力；effort 是努力|effort=effort is trying hard, not the power or skill you have=effort 是努力，不是拥有的能力或技能;attention=attention is watching or listening carefully, not a skill to do something=attention 是注意力，不是做事的技能|a · bil · i · ty|the ability to do something, with *to*|the ability to do…，用 to
      attention|something important;children watching every move of the teacher;loud music|attention is watching or listening carefully; memory is keeping things in your mind|attention 是注意力；memory 是记忆|effort=effort is hard work to do something, not watching and listening carefully=effort 是努力做事，不是认真看和听;memory=memory is keeping things in your mind from before, not watching something now=memory 是记住以前的事，不是此刻的注意|at · ten · tion|double t; pay attention to something|双写 t；pay attention to…
      effort|years of hard daily work for a language;arriving on time;putting a lot into hard work|effort is the hard work you put in; ability is the power to do something|effort 是努力；ability 是能力|attention=attention is watching or listening carefully, not hard work over time=attention 是认真看、认真听，不是长期的辛苦付出;ability=ability is the power you already have to do something, not the work you put in=ability 是本来就有的能力，不是付出的努力|ef · fort|make an effort · take effort|make an effort，不说 do an effort
      focus|the past simple only in today's lesson;the lesson with the phone put away;family life on almost every page|to focus is to give your attention to one thing; to agree is to have the same opinion|focus 是集中于某事；agree 是同意|agree=agree means to have the same opinion as someone, not to give your attention to one thing=agree 是看法相同，不是把注意力放在一件事上;depend=depend means to need something or be decided by it, not to give your attention to it=depend 是依靠或取决于，不是集中注意力;method=method is a way of doing something, not the main thing a book is about=method 是做事的方法，不是书的重点;mistake=mistake is something wrong, not the main thing a book is about=mistake 是错误，不是书的重点|fo · cus|focus on · the focus of · focused or focussed|focus on…；名词 the focus of…
      method|learning new words;teaching reading;boiling, steaming and frying rice|a method is a way of doing something; an ability is the power to do it|method 是方法；ability 是能力|effort/efforts=effort is the hard work you put in, not the way you do something=effort 是努力，不是做事的方式;ability/abilities=ability is the power to do something, not a way of doing it=ability 是能力，不是做事的方式|meth · od|th said as in *think*; a method for or of doing something|th 读 *think* 的音；a method for/of doing
      progress|English getting better;getting stronger after an operation;a project almost finished|progress is getting better or nearer to a goal; effort is the hard work you do|progress 是进步、进展；effort 是付出的努力|effort=effort is the hard work you put in, not the getting better that comes from it=effort 是付出的努力，不是因此变好的结果;method=method is a way of doing something, not getting better=method 是做事的方法，不是变好|prog · ress|no plural: make progress, not make a progress|没有复数：make progress，不加 a
      truth|who broke the window;the real facts about what happened;the part that is really true|the truth is the real facts; an opinion is what someone thinks|truth 是真相；opinion 是观点|opinion=an opinion is what someone thinks, not the real facts=opinion 是某人的想法，不是真实情况;rumor=a rumor may not be true, so it is not the real facts=rumor 不一定真实，不是真实情况|tell the truth · the truth about|adjective *true*|形容词 *true*
      lie|saying you didn't take it;a wrong age;being at the beach while saying she was ill|a lie is something you say knowing it is false; a rumor is a story people pass on|lie 是谎言；rumor 是谣言|rumor=a rumor is a story people pass around, not something one person says knowing it is false=rumor 是大家传的说法，不是一个人明知是假还说的话;fact=a fact is true, not something untrue=fact 是真的，不是假话;shout/shouting=to shout is to speak loudly, not to say something untrue=shout 是大声说话，不是说假话;whisper/whispering=to whisper is to speak quietly, not to say something untrue=whisper 是小声说话，不是说假话|tell a lie · lie to someone|*lying* also means lying down: *lie, lay, lain*|*lie* 也有“躺”的意思，过去式 *lay*，过去分词 *lain*
      false|true or not true;a name that wasn't his real one;stories online you shouldn't believe|false means not true; accurate means correct|false 是假的、错误的；accurate 是准确的|accurate=accurate means correct and exact, the opposite of not true=accurate 是正确准确，和不真实相反;certain=certain means sure, not untrue=certain 是确定，不是不真实|true or false · false information|*false* can mean wrong, *fake* means made to look real|*false* 指错误、不真实，*fake* 指仿造的
      opinion|a film that was too long in my view;something different each person thinks;saying what I think|an opinion is what you think; a fact is true for everyone|opinion 是观点；fact 是事实|fact/facts=a fact is something true for everyone, not what one person thinks=fact 是对谁都成立的事实，不是一个人的想法;rumor/rumors=a rumor is a story people pass on, not what you yourself think=rumor 是人们传的说法，不是你自己的想法|in my opinion · give your opinion|*in my opinion*, not *in my opinion I think*|说 *in my opinion*，不要再加 *I think*
      prove|being at home and showing it;photos that showed he was there;many tests about smoking|to prove is to show something is true; to claim is to say it without showing it|prove 是证明；claim 是声称|claim/claimed=to claim is to say something without showing it, not to show it with photos or tests=claim 是只说不证明，不是用照片或实验证明;trust/trusted=to trust is to believe someone, not to show that something is true=trust 是相信，不是证明|prove that · prove it|noun *proof*|名词 *proof*
      trust|secrets told to a best friend;believing what you read online;believing a doctor|to trust is to believe someone is honest; to prove is to show something is true|trust 是信任；prove 是证明|prove/proved=to prove is to show that something is true, not to believe someone is honest=prove 是证明，不是相信别人诚实;claim/claimed=to claim is to say something is true, not to believe someone=claim 是声称，不是相信别人|trust someone · trust your doctor|noun too: *trust* between friends|也可作名词：朋友之间的 *trust*
      difficulty|finding a job;money running out;weak eyes|a difficulty is a problem, something hard; an effort is trying hard|difficulty 是困难；effort 是努力|effort=effort is how hard you try, but you don't have effort finding a job=effort 是努力;truth/truths=truth is what is true, not a problem=truth 是真相，不是问题;focus=focus is paying attention, not a problem=focus 是专注;opinion/opinions=an opinion is what you think, not a problem with money=opinion 是看法;knowledge=knowledge is what you know, not reading slowly with weak eyes=knowledge 是知识|have difficulty doing · with difficulty|*difficulty* is *difficult* + -y, and *difficulties* in the plural|*difficulty* 是 *difficult* 加 -y，复数 *difficulties*
    `,
  },
});

const business = vocabularyTopic({
  id: "a2-words-business-and-work",
  title: t("Business and Work", "生意和工作"),
  summary: t(
    "Business and industry; products, services and trade; losses and budgets; attending, completing and dealing; leading, managing and preparing.",
    "生意和工业；产品、服务和贸易；亏损和预算；出席、完成和处理；领导、管理和准备。",
  ),
  intro: t(
    "My aunt has a small **business**. She makes a **product**, sells it, and has to **manage** a **budget** so there is no **loss**. She **leads** a team, and they **prepare** everything together. These words help you talk about companies and work.",
    "我姑姑有一个小 **business**（企业）。她做一种 **product**（产品）来卖，得 **manage**（管理）好 **budget**（预算），才不会有 **loss**（亏损）。她 **leads**（带领）一个团队，大家一起 **prepare**（准备）。这些词帮你谈论公司和工作。",
  ),
  prerequisites: ["a2-words-money-and-things-we-use"],
  words: [
    word(
      "business businesses",
      "the work of buying and selling; a company",
      "商业；企业",
      "My aunt runs a small {business}: she sells cakes from her shop.|profit tax | Is your trip for {business} or pleasure?|industry brand | Many {businesses} closed during the storm.|profits taxes",
      "industry brand",
    ),
    word(
      "industry industries",
      "the businesses that make one kind of thing, or that make things in factories",
      "工业；行业",
      "The car {industry} gives jobs to thousands of people.|profit budget | Tourism is the biggest {industry} on the island: most people work in hotels.|budget tax | New {industries}, with factories making cars and phones, are growing in the area.|budgets incomes",
      "business product",
    ),
    word(
      "product products",
      "a thing that is made to be sold",
      "产品",
      "This shop sells local {products}.|taxes losses | Our new {product} will be in shops next month.|service income | Milk and cheese are dairy {products}.|services incomes",
      "service brand",
    ),
    word(
      "service services",
      "work that a company does for people, not a thing it makes",
      "服务",
      "The food was good, but the {service} was slow.|product brand | The bus {service} stops at midnight.|product tax | The bank offers many {services}, such as advice about money.|taxes profits",
      "product trade",
    ),
    word(
      "trade trades traded trading",
      "the buying and selling of goods, often between countries; to exchange one thing for another",
      "贸易；交换",
      "{Trade}, the buying and selling of goods between the two countries, has grown.|Brand Profit | The city grew rich from the silk {trade}.|budget income | The two boys {traded} stickers at lunch.|invested budgeted",
      "invest service",
    ),
    word(
      "loss losses",
      "money that a business loses; the act of losing something",
      "亏损；损失",
      "The company made a {loss} this year, so nobody got a bonus.|profit brand | The {loss} of his job, when the factory closed, was a shock.|profit income | The storm caused heavy {losses} to farmers.|profits brands",
      "profit tax",
    ),
    word(
      "budget budgets",
      "the amount of money you have to spend, and a plan for it",
      "预算",
      "We're on a tight {budget}, so we can't eat out.|brand tax | The school's {budget} for books is very small.|brand product | Every department plans its {budget} for the year.|brand product",
      "income tax",
    ),
    word(
      "attend attends attended attending",
      "to go to an event, a school or a meeting",
      "出席；参加；上（学）",
      "Over 200 people {attended} the conference.|promoted employed | Which school does your son {attend}?|arrange employ | Please {attend} all your classes and don't stay at home.|arrange complete",
      "promote employ",
    ),
    word(
      "complete completes completed completing",
      "to finish doing or making something",
      "完成",
      "Please {complete} the form in black ink. | The new bridge will be {completed} next year.|attended arranged | She {completed} her studies in 2020 and got her degree.|attended arranged",
      "attend arrange",
    ),
    word(
      "deal deals dealt dealing",
      "to do what is needed about a problem or a person",
      "处理；应付",
      "I'll {deal} with the problem tomorrow and find a way to fix it. | She {dealt} with the angry customer very well.|agreed played | How do you {deal} with stress?",
      "agree play",
      "handle",
    ),
    word(
      "lead leads led leading",
      "to be in charge of a group; to go first and show the way",
      "领导；带领",
      "As captain, she {led} the team to victory.|followed sent | Who will {lead} the walk tomorrow and go first to show us the way?|follow join | The guide {leads} the tourists through the old town, walking in front.|follows sends",
      "follow send",
    ),
    word(
      "manage manages managed managing",
      "to be in charge of a business or a group of people; to succeed in doing something difficult",
      "管理；设法做到",
      "She {manages} a team of ten people and tells them what to do each day.|promotes attends | The homework was very hard, but she {managed} to finish it in the end.|arranged prepared | He {managed} the hotel for twenty years.|promoted attended",
      "promote attend",
      "handle",
    ),
    word(
      "prepare prepares prepared preparing",
      "to make something or someone ready",
      "准备",
      "I need to {prepare} for my interview by reading about the company.|arrange wait | Dad is {preparing} dinner in the kitchen.|completing attending | She {prepared} a short speech for the party.|attended employed",
      "complete attend",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *deal with* a problem, *attend* a meeting with no *to*, and *prepare for* a test. Look at the small word after the gap.",
        "说 *deal with* 问题，*attend* 会议后不加 *to*，*prepare for* 考试。看空格后的小词。",
      ),
      meaning: t(
        "A *product* is a thing that is made and sold, and a *service* is work done for people, such as cleaning or teaching. To *manage* is to be in charge, and to *lead* is to go first and show the way.",
        "*product* 是生产出来卖的东西，*service* 是为人做的事，如清洁或教学。*manage* 是负责管理，*lead* 是走在前面带路。",
      ),
      spell: t(
        "*Business* has an i you don't hear: bus · i · ness. *Lead* becomes *led* in the past.",
        "*business* 里有个不发音的 i：bus · i · ness。*lead* 的过去式是 *led*。",
      ),
    },
    notes: `
      business|an aunt's cake shop;a trip for work;companies closed by a storm|a business is a company or the work of buying and selling; an industry is all the businesses of one kind|business 是企业、商业；industry 是行业|profit/profits=a profit is money a business makes, not a company you run=profit 是利润，不是你经营的公司;tax/taxes=a tax is money paid to the government, not a company=tax 是税，不是公司;industry=an industry is all the businesses of one kind, not the reason for one trip=industry 是整个行业，不是出行目的;brand=a brand is the name of a product, not the reason for a trip=brand 是品牌，不是出行目的|run a business · on business|silent *i*: *bus-i-ness*|不发音的 *i*：*bus-i-ness*
      industry|cars and thousands of jobs;tourism and hotels;factories making phones|an industry is the businesses that make one kind of thing; a business is one company|industry 是工业、行业；business 是一家企业|profit=a profit is money a business makes, it does not employ people=profit 是利润，不雇人;budget/budgets=a budget is money to spend, not businesses where people work=budget 是预算，不是行业;tax=a tax is paid to the government, people do not work in it=tax 是税，人们不在其中工作;incomes=incomes are money people get, not businesses with factories=income 是收入，不是有工厂的行业|the car industry · heavy industry|plural *industries*|复数 *industries*
      product|local things sold in a shop;something new in shops;milk and cheese|a product is a thing made to be sold; a service is work done for people|product 是产品；service 是服务|taxes=taxes are money paid to the government, not things a shop sells=tax 是税，不是商品;losses=losses are money a business loses, not things in a shop=loss 是亏损，不是商品;service/services=a service is work done for people, not a thing you can put in shops or eat=service 是服务，不是能摆上货架或吃的东西;income/incomes=income is money you get, not a thing made to be sold=income 是收入，不是产品|a new product · dairy products|verb *produce*|动词 *produce*
      service|slow waiters;buses until midnight;advice from a bank|a service is work a company does for people; a product is a thing it makes|service 是服务；product 是产品|product=a product is a thing that is made, not work done for people=product 是产品，不是服务;brand=a brand is the name of a product, it is not slow or fast=brand 是品牌，没有快慢;tax=a tax is money paid to the government, not buses that run=tax 是税，不是公交服务;taxes=taxes are paid to the government, not things a bank offers=tax 是税，不是银行的业务;profits=profits are money a business makes, not help it gives people=profit 是利润，不是提供的服务|good service · a bus service|verb *serve*|动词 *serve*
      trade|buying and selling between countries;silk;stickers at lunch|trade is buying and selling, or exchanging; to invest is to put money in to get more back|trade 是贸易、交换；invest 是投资|Brand=a brand is the name of a product, not the buying and selling between countries=brand 是品牌，不是国家间的买卖;Profit=profit is money one business makes, not buying and selling between countries=profit 是利润，不是贸易;budget=a budget is money to spend, a city does not grow rich from it=budget 是预算，城市不会靠它致富;income=income is money you get, not the buying and selling of silk=income 是收入，不是丝绸贸易;invested=to invest is to put money in to get more back, not to swap stickers=invest 是投资，不是交换贴纸;budgeted=to budget is to plan spending, not to swap stickers=budget 是做预算，不是交换|the silk trade · trade with|noun and verb|既是名词也是动词
      loss|no bonus this year;losing a job when a factory closed;farmers after a storm|a loss is money a business loses, or losing something; a profit is money it makes|loss 是亏损、损失；profit 是利润|profit/profits=a profit is money made, so it would not stop a bonus or hurt farmers=profit 是赚的钱，不会让人拿不到奖金或让农民受损;brand/brands=a brand is the name of a product, not money a business loses=brand 是品牌，不是亏损;income=income is money you get, not losing your job=income 是收入，不是失业|make a loss · heavy losses|verb *lose*|动词 *lose*
      budget|not eating out;money for school books;each department's plan for the year|a budget is the money you have to spend and a plan for it; tax is money you pay to the government|budget 是预算；tax 是税|brand=a brand is the name of a product, not money you plan to spend=brand 是品牌，不是预算;tax=tax is money you pay to the government, not money you have to spend=tax 是交给政府的钱，不是可支配的预算;product=a product is a thing made to be sold, not money you plan to spend=product 是产品，不是预算|on a tight budget · a budget for|also a verb: to plan spending|也是动词：做预算
      attend|200 people at a conference;a son's school;classes instead of staying home|to attend is to go to an event or a school; to arrange is to plan it|attend 是出席、上学；arrange 是安排|promoted=to promote is to give a better job, not to go to a conference=promote 是提拔，不是出席;employed=to employ is to pay people to work, not to go to a conference=employ 是雇用，不是出席;arrange=to arrange is to plan something, not to go to it=arrange 是安排，不是去参加;employ=to employ is to pay someone to work, a son does not employ a school=employ 是雇用，不是上学;complete=to complete is to finish something, not to go to classes instead of staying home=complete 是完成，不是去上课|attend a meeting · attend school|no *to*: *attend the meeting*|不加 *to*：*attend the meeting*
      complete|a form in black ink;a bridge next year;studies and a degree|to complete is to finish; to attend is to go to something|complete 是完成；attend 是出席|attend/attended=to attend is to go to something, not to finish it=attend 是出席，不是完成;arrange/arranged=to arrange is to plan something, not to finish it=arrange 是安排，不是完成|complete a form · be completed|adjective *complete*: whole|形容词 *complete*：完整的
      deal|a problem fixed tomorrow;an angry customer;stress|to deal with is to do what is needed about a problem; to agree with is to have the same opinion|deal with 是处理；agree with 是同意|agree/agreed=to agree with is to have the same opinion, not to do something about a problem=agree with 是同意，不是处理;play/played=to play with is to have fun with, not to do something about a problem=play with 是玩，不是处理|deal with · deal with stress|past *dealt*|过去式 *dealt*
      lead|a captain and a team;going first on a walk;a guide in front|to lead is to be in charge or go first; to follow is to go after|lead 是带领；follow 是跟随|followed/follow/follows=to follow is to go after someone, not to be in front or in charge=follow 是跟在后面，不是带头;sent/sends=to send is to make someone go somewhere, not to go first yourself=send 是派去，不是自己带路;join=to join a walk is to go with the others, not to go first=join 是参加，不是带头|lead a team · lead the way|past *led*|过去式 *led*
      manage|a team of ten;hard homework finished;a hotel for twenty years|to manage is to be in charge, or to succeed in doing something hard; to attend is to go to an event|manage 是管理、设法做成；attend 是出席|promote/promotes/promoted=to promote is to give someone a better job, not to be in charge of a team or a hotel=promote 是提拔，不是管理团队或酒店;attend/attends/attended=to attend is to go to an event, not to be in charge of a team or a hotel=attend 是出席，不是管理;arranged=to arrange to do something is to plan it, not to succeed in doing it=arrange 是安排，不是设法做成;prepared=to be prepared to do something is to be ready, not to succeed in doing it=prepare 是准备，不是做成|manage a team · manage to do|noun *manager*|名词 *manager*
      prepare|reading before an interview;dinner in the kitchen;a short speech|to prepare is to make something or someone ready; to complete is to finish|prepare 是准备；complete 是完成|arrange=to arrange for something is to plan it for others, not to get yourself ready by reading=arrange 是安排，不是自己做准备;wait=to wait for an interview is to stay until it starts, not to get ready by reading=wait 是等待，不是准备;completing=to complete is to finish, not to make dinner=complete 是完成，不是做饭;attending=to attend is to go to an event, not to make dinner=attend 是出席，不是做饭;attended=to attend is to go to an event, not to write a speech for it=attend 是出席，不是准备讲稿;employed=to employ is to pay someone to work, not to write a speech=employ 是雇用，不是准备讲稿|prepare for · prepare dinner|noun *preparation*|名词 *preparation*
    `,
  },
});

const fit = vocabularyTopic({
  id: "a2-words-fit-and-brave",
  title: t("Fit and Brave", "健康和勇敢"),
  summary: t(
    "The gym, weights and jogging; athletes, energy and being active; brave, creative and lazy people; responsibility, talent and wisdom.",
    "健身房、重量和慢跑；运动员、精力和积极活动；勇敢、有创造力和懒惰的人；负责、天赋和智慧。",
  ),
  intro: t(
    "My cousin is an **athlete**. She has lots of **energy**, goes to the **gym** and likes to **jog**. She is **brave** and never **lazy**, and she has real **talent**. These words help you talk about sport and about what people are like.",
    "我表姐是一名 **athlete**（运动员）。她 **energy**（精力）充沛，常去 **gym**（健身房），喜欢 **jog**（慢跑）。她很 **brave**（勇敢），从不 **lazy**（懒惰），真有 **talent**（天赋）。这些词帮你谈论运动和人的性格。",
  ),
  prerequisites: ["a2-words-movement"],
  words: [
    word(
      "gym gyms",
      "a room or a building with equipment for exercise",
      "健身房；体育馆",
      "I go to the {gym} three times a week to lift weights on the machines. | Our school {gym} has new running machines. | There are lots of {gyms} with exercise machines in the city center.|pools parks",
      "pool park",
    ),
    word(
      "weight weights",
      "how heavy someone or something is; a heavy piece of metal lifted for exercise",
      "体重；重量；哑铃",
      "He's trying to lose {weight} by eating less, because he's too heavy. | She lifts heavy metal {weights} at the gym.|energies muscles | What is the {weight} of this box? Is it too heavy to carry?",
      "energy muscle",
    ),
    word(
      "jog jogs jogged jogging",
      "to run slowly for exercise",
      "慢跑",
      "I {jog} five kilometers at a slow run before breakfast. | She goes {jogging} in the park every evening, running slowly.|walking cycling | We {jogged} slowly around the lake, running side by side.|walked cycled",
      "walk cycle",
    ),
    word(
      "athlete athletes",
      "a person who is good at sport, especially running and jumping",
      "运动员",
      "Olympic {athletes} run and jump to win medals.|coaches fans | She's a fast {athlete} who wins every race. | The {athlete} won three gold medals for running.",
      "coach fan",
    ),
    word(
      "energy energies",
      "the strength to be active without feeling tired; power that makes machines work",
      "精力；能量",
      "Children have so much {energy} that they run around all day! | Bananas give you {energy} so you don't feel tired. | Solar {energy} comes from the sun.",
      "weight muscle",
    ),
    word(
      "active",
      "doing a lot of things, especially physical things",
      "活跃的；积极的",
      "My grandma is very {active}. She swims every day. | Try to stay {active} and keep moving as you get older. | Children should be {active}, running and playing, for an hour a day.",
      "lazy tired",
    ),
    word(
      "brave braver bravest",
      "not afraid of danger",
      "勇敢的",
      "The {brave} firefighter ran into the burning house. | Be {brave}. The doctor won't hurt you. | It was {brave} of her to speak in front of the whole school, though she was afraid.",
      "lazy thoughtful",
    ),
    word(
      "creative",
      "good at thinking of new ideas and making things",
      "有创造力的",
      "She's very {creative}. She paints, writes songs and makes her own clothes. | We need a {creative} idea for the school poster: something new that nobody has drawn before. | Art class helps children to be {creative} and make new things of their own.",
      "confident responsible",
    ),
    word(
      "lazy lazier laziest",
      "not wanting to work or do anything",
      "懒惰的",
      "He's too {lazy} to make his bed, though he has nothing else to do. | On Sunday I felt {lazy} and stayed on the sofa all morning, doing nothing. | Our cat is the {laziest} animal I know. It sleeps all day.|busiest bravest",
      "busy brave",
    ),
    word(
      "responsible",
      "having the job of looking after something; able to be trusted",
      "负责任的；负责的",
      "Who is {responsible} for feeding the cat this week? | Her parents can trust her to stay home alone, because she is {responsible} and always does what she promises. | Drivers are {responsible} for the safety of their passengers.",
      "independent confident",
    ),
    word(
      "talent talents",
      "a natural ability to do something well",
      "天赋；才能",
      "She has a real {talent} for music that she was born with. | The show is looking for young people with {talent} who can sing or dance well. | He has many {talents}: he sings, dances and paints.|efforts memories",
      "effort memory",
      "talented",
    ),
    word(
      "wise wiser wisest",
      "able to make good decisions because of knowledge and experience",
      "明智的；有智慧的",
      "My grandfather is a {wise} old man who knows so much that people often ask him for advice. | It was {wise} to take an umbrella. It rained all day. | It's not {wise} to swim after a big meal; doctors say it's a bad decision.",
      "brave kind",
      "clever intelligent",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *go to the gym*, *lose weight* and *have energy*. A person can be *responsible for* something. Look at the words around the gap.",
        "说 *go to the gym*、*lose weight*、*have energy*。一个人可以 *responsible for* 某事。看空格前后的词。",
      ),
      meaning: t(
        "*Brave* means not afraid, *creative* means good at new ideas, *lazy* means not wanting to work, and *wise* means knowing what is right to do.",
        "*brave* 是不害怕，*creative* 是善于想出新点子，*lazy* 是不想干活，*wise* 是明白该怎么做。",
      ),
      spell: t(
        "*Athlete* has no extra e: ath · lete. *Responsible* ends in -ible, not -able.",
        "*athlete* 中间没有多余的 e：ath · lete。*responsible* 以 -ible 结尾，不是 -able。",
      ),
    },
    notes: `
      gym|lifting weights on the machines;new running machines at school;exercise machines in the city center|a gym is a room with exercise machines; a pool is water for swimming|gym 是健身房；pool 是游泳池|pool/pools=a pool is water for swimming, not a room with weights and machines=pool 是游泳的水池，不是有器械的房间;park/parks=a park is an outdoor green space, not a room with exercise machines=park 是户外绿地，不是有健身器械的房间|go to the gym · a school gym|y said like i: *jim*|y 读作 i：*jim*
      weight|eating less because he's too heavy;heavy metal things lifted at the gym;how heavy a box is|weight is how heavy something is; energy is strength to be active|weight 是重量；energy 是精力|energy/energies=energy is strength to be active, not how heavy something is or metal you lift=energy 是活动的力气，不是重量或举的铁块;muscle/muscles=a muscle is a part of the body that moves it, not how heavy something is or a piece of metal=muscle 是让身体动的部分，不是重量或铁块|lose weight · lift weights|*weight* is the noun, *weigh* the verb; *wait* sounds the same|名词 *weight*，动词 *weigh*；*wait* 读音相同
      jog|five kilometers at a slow run;running slowly in the park;running side by side around a lake|to jog is to run slowly; to walk is not to run at all|jog 是慢跑；walk 是走|walk/walking/walked=to walk is to move on foot without running=walk 是走路，不是跑;cycle/cycling/cycled=to cycle is to ride a bike, not to run on your feet=cycle 是骑车，不是用脚跑|go jogging · jog in the park|double the g: *jogged, jogging*|双写 g：*jogged、jogging*
      athlete|people who run and jump to win medals;someone who wins every race;three gold medals for running|an athlete runs and competes; a coach trains others|athlete 是运动员；coach 是教练|coach/coaches=a coach trains players but does not run the race=coach 训练运动员，自己不参赛;fan/fans=a fan watches and cheers, and is not the person who runs and wins=fan 是看比赛加油的人，不是参赛获胜的人|a top athlete · Olympic athletes|two parts: *ATH-leet*|两个音节：*ATH-leet*
      energy|children who run around all day;bananas that stop you feeling tired;power from the sun|energy is strength to be active; weight is how heavy you are|energy 是精力；weight 是体重|weight=weight is how heavy you are, not strength to keep going=weight 是有多重，不是坚持下去的力气;muscle=muscle is a part of the body, not the power that stops you feeling tired=muscle 是身体的一部分，不是让你不累的力量|full of energy · solar energy|adjective *energetic*|形容词 *energetic*
      active|swimming every day;keeping moving when older;running and playing for an hour|active means moving and doing a lot; lazy means not wanting to move|active 是活跃的；lazy 是懒惰的|lazy=lazy means not wanting to work or move, the opposite of moving a lot=lazy 是不想动，和经常活动相反;tired=tired means needing rest, not doing lots of things=tired 是需要休息，不是做很多事|stay active · an active life|the opposite is *inactive*|反义词是 *inactive*
      brave|a firefighter in a burning house;a visit to the doctor;speaking to the whole school while afraid|brave means not afraid of danger; thoughtful means thinking of others|brave 是勇敢的；thoughtful 是体贴的|lazy=lazy means not wanting to do anything, not facing danger=lazy 是懒惰的，不是敢于面对危险;thoughtful=thoughtful means thinking of what others need, not facing something frightening=thoughtful 是体贴别人，不是面对可怕的事|brave|brave of you to… · the bravest|it was brave of you to…
      creative|painting, songs and her own clothes;something new for a poster;new things of their own in art class|creative means good at new ideas and making things; confident means sure of yourself|creative 是有创造力的；confident 是自信的|confident=confident means sure you can do something well, not good at making new things=confident 是相信自己能做好，不是擅长创造新东西;responsible=responsible means able to be trusted, not good at new ideas=responsible 是可靠负责的，不是擅长新点子|cre · a · tive|create + -ive, dropping the e|create 去 e 加 -ive
      lazy|a bed not made with nothing else to do;a Sunday doing nothing on the sofa;a cat that sleeps all day|lazy means not wanting to work; busy means having a lot to do|lazy 是懒惰的；busy 是忙的|busy/busiest=busy means having a lot to do, the opposite of not wanting to do anything=busy 是有很多事要做，正好和什么都不想做相反;brave/bravest=brave means not afraid of danger, not wanting to do nothing=brave 是勇敢的，不是什么都不想做|la · zy|lazy, lazier, laziest: y to i|lazy → lazier → laziest，y 变 i
      responsible|feeding the cat this week;doing what she promises when home alone;the safety of passengers|responsible means having a job to look after or able to be trusted; independent means needing no help|responsible 是负责的、可靠的；independent 是独立的|independent=independent means needing no help from others, not having the job of looking after something=independent 是不需要别人帮助，不是负责照看某事;confident=confident means sure of yourself, not trusted to look after things=confident 是自信的，不是被托付照看某事|re · spon · si · ble|responsible for something, with *for*|responsible for…，用 for
      talent|music she was born with;young people who sing or dance well;singing, dancing and painting|a talent is a natural ability; effort is hard work you do|talent 是天赋；effort 是努力|effort/efforts=effort is the hard work you put in, not an ability you were born with=effort 是付出的努力，不是天生的能力;memory/memories=memory is remembering things, not a natural skill such as music or dance=memory 是记忆，不是音乐、舞蹈这样的天赋|tal · ent|a talent for something, with *for*|a talent for…，用 for
      wise|an old man people ask for advice;an umbrella on a rainy day;swimming after a big meal|wise means making good decisions from experience; clever means quick at learning|wise 是明智的、有智慧的；clever 是学得快|brave=brave means not afraid of danger, not making good decisions=brave 是不怕危险，不是做出明智的决定;kind=kind means nice to others, not making good decisions from experience=kind 是对人好，不是凭经验做出好决定|wise|the noun is *wisdom*, with the i said short|名词 *wisdom* 里 i 读短音
    `,
  },
});

const machines = vocabularyTopic({
  id: "a2-words-machines-and-messages",
  title: t("Machines and Messages", "机器和讯息"),
  summary: t(
    "Allowing, controlling and operating; depending and recording; communicating; advising, expressing and mentioning; speeches, suggesting and warning.",
    "允许、控制和操作；依靠和录制；交流；劝告、表达和提到；演讲、建议和警告。",
  ),
  intro: t(
    "My phone lets me **communicate** with friends, **record** songs and **control** the lights. My dad **warned** me not to **depend** on it too much and **suggested** a day without it. These words help you talk about machines and what people say.",
    "我的手机让我能和朋友 **communicate**（交流），**record**（录）歌，还能 **control**（控制）电灯。爸爸 **warned**（提醒）我别太 **depend**（依赖）它，还 **suggested**（建议）过一天不用手机。这些词帮你谈论机器和人们说的话。",
  ),
  prerequisites: ["a2-words-machines"],
  words: [
    word(
      "allow allows allowed allowing",
      "to let someone do something; to make something possible",
      "允许",
      "Phones are not {allowed} in the exam room: leave them outside.|controlled replaced | My parents don't {allow} me to stay out late: I must be home by nine. | The app {allows} you to send money to friends: it makes it possible.|tells asks",
      "tell ask",
    ),
    word(
      "communicate communicates communicated communicating",
      "to share information or feelings with someone",
      "交流；沟通",
      "We {communicate} by email: we write to each other every day. | Dolphins {communicate} with sounds, talking to each other. | It's hard to {communicate} when you don't speak the language.|operate measure",
      "operate travel",
    ),
    word(
      "control controls controlled controlling",
      "to make something or someone do what you want; the power to do this",
      "控制",
      "You can {control} the lights with your phone: turn them on and off. | The driver lost {control} of the car, and it went off the road.|track help | The pilot {controlled} the plane through the storm.|measured recorded",
      "measure record",
    ),
    word(
      "depend depends depended depending",
      "to need someone or something; to change because of something else",
      "依靠；取决于",
      '"Are you coming?" "It {depends} on the weather: if it rains, I\'ll stay home."|operates focuses | Many old people {depend} on their families for food and money. | We humans {depend} on electricity for almost everything we do.',
      "operate focus",
      "rely",
    ),
    word(
      "operate operates operated operating",
      "to make a machine work; (of a doctor) to do an operation",
      "操作；做手术",
      "Can you {operate} this machine and make it work? | The doctors {operated} on her knee.|depended relied | The lift is {operated} by a button.",
      "measure record",
    ),
    word(
      "record records recorded recording",
      "to store sounds or pictures so they can be heard or seen again; to write down information",
      "录制；记录",
      "We {recorded} a song in a real studio.|measured controlled | Can you {record} the match for me? I'll be out. | The nurse {records} your weight by writing it in a book.|measures controls",
      "measure control",
    ),
    word(
      "advise advises advised advising",
      "to tell someone what you think they should do",
      "劝告；建议",
      "The doctor {advised} me to rest for a week because it would be best for me.|invited taught | I'd {advise} you to book early, because tickets sell out. | My teacher {advises} us to read every day, because she thinks it's best.|invites teaches",
      "invite teach",
    ),
    word(
      "express expresses expressed expressing",
      "to show a feeling or an opinion in words or actions",
      "表达",
      "She {expresses} her feelings through music, showing everyone how she feels.|hides forgets | It's hard to {express} in words how happy I am. | Many people {expressed} their anger about the decision by writing letters.|hid forgot",
      "hide forget",
    ),
    word(
      "mention mentions mentioned mentioning",
      "to talk or write about something in a few words",
      "提到",
      "Did she {mention} her new job when she talked to you, even in a few words? | He {mentioned}, in just a few words, that he was tired.|hid forgot | Don't {mention} the party or even say its name. It's a surprise.",
      "hide forget",
    ),
    word(
      "speech speeches",
      "a formal talk to a group of people; the ability to speak",
      "演讲；言语",
      "The head teacher gave her {speech} to the whole school in the hall at the start of the year. | She was nervous before her {speech} in front of five hundred people. | The mayor's {speeches}, which he gives to big crowds, are always short.|lessons interviews",
      "lesson interview",
    ),
    word(
      "suggest suggests suggested suggesting",
      "to give an idea for someone to think about",
      "建议；提议",
      "I {suggest} that we take the train, but it's only an idea. | My friend {suggested} a good restaurant for us to think about.|ordered forgot | What do you {suggest}? Give me an idea.",
      "order forget",
    ),
    word(
      "warn warns warned warning",
      "to tell someone about a danger",
      "警告",
      "I {warned} you that the ice was thin and dangerous, but you didn't listen!|promised taught | The red sign {warns} drivers that the bend ahead is dangerous.|promises teaches | They {warned} us that the river was dangerous for swimming.|promised taught",
      "promise teach",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *depend on* something, *allow* someone *to* do something, and *warn* someone *about* or *not to* do something. Look at the words after the gap.",
        "说 *depend on* 某物，*allow* 某人 *to* 做某事，*warn* 某人 *about* 某事或 *not to* 做某事。看空格后面的词。",
      ),
      meaning: t(
        "To *suggest* is to give an idea, to *advise* is to tell someone what you think they should do, and to *warn* is to tell them about a danger. To *mention* is to say something quickly, without much detail.",
        "*suggest* 是提出想法，*advise* 是告诉别人该怎么做，*warn* 是提醒危险。*mention* 是顺口提到，不细说。",
      ),
      spell: t(
        "*Advise* with s is the verb, and *advice* with c is the noun. *Control* doubles the l: *controlled*.",
        "带 s 的 *advise* 是动词，带 c 的 *advice* 是名词。*control* 加 -ed 时 l 双写：*controlled*。",
      ),
    },
    notes: `
      allow|phones left outside an exam;home by nine;an app making payments possible|to allow is to let someone do something; to tell is to give an instruction|allow 是允许；tell 是告诉|controlled=to control is to make something do what you want, not to let it be somewhere=control 是控制，不是允许;replaced=to replace is to put something new instead, not to let it be somewhere=replace 是替换，不是允许;tell/tells=to tell someone to do something is to order it, not to let them=tell 是叫人做，不是允许;ask/asks=to ask someone to do something is to request it, not to let them=ask 是请求，不是允许|allow someone to · not allowed|*allow* rhymes with *now*|*allow* 和 *now* 押韵
      communicate|writing by email every day;dolphins and sounds;not speaking the language|to communicate is to share information; to travel is to go from place to place|communicate 是交流；travel 是旅行|operate=to operate is to make a machine work, not to share information=operate 是操作机器，不是交流;travel=to travel is to go from place to place, not to share information=travel 是旅行，不是交流;measure=to measure is to find a size, not to share feelings=measure 是测量，不是交流|communicate by email · communicate with|noun *communication*|名词 *communication*
      control|lights turned on and off by phone;a car going off the road;a plane through a storm|to control is to make something do what you want; to measure is to find a size|control 是控制；measure 是测量|measure/measured=to measure is to find a size, not to make something do what you want=measure 是测量，不是控制;record/recorded=to record is to store sound or pictures, not to make something do what you want=record 是录制，不是控制;track=to lose track of something is to stop knowing where it is, not to stop steering it=lose track 是不知道在哪儿，不是失控;help=help is support from others, not the power to steer a car=help 是帮助，不是驾驶的控制力|lose control · control the lights|double l in *controlled*|*controlled* 双写 l
      depend|weather and staying home;food and money from families;electricity for everything|to depend on is to need; to focus on is to give attention to|depend 是依靠、取决于；focus 是集中注意力|operate/operates=to operate is to make a machine work, not to need someone or change because of something=operate 是操作，不是依靠或取决于;focus/focuses=to focus on is to give your attention to, not to need or change because of=focus 是专注于，不是依靠或取决于|depend on · it depends|always with *on*|总是和 *on* 连用
      operate|a machine that works;surgery on a knee;a lift run by a button|to operate is to make a machine work or to do surgery; to measure is to find a size|operate 是操作、做手术；measure 是测量|measure/measured=to measure is to find a size, not to make a machine work=measure 是测量，不是操作机器;record/recorded=to record is to store sound or pictures, not to make a machine work=record 是录制，不是操作机器;depended=to depend on is to need, not to do surgery=depend on 是依靠，不是做手术;relied=to rely on is to trust, not to do surgery=rely on 是依赖，不是做手术|operate a machine · operate on a patient|noun *operation*|名词 *operation*
      record|a song in a studio;a match while I'm out;weight written in a book|to record is to store sound, pictures or information; to measure is to find a size|record 是录制、记录；measure 是测量|measure/measured/measures=to measure is to find a size or amount, not to store it to see again=measure 是测量，不是存下来;control/controlled/controls=to control is to make something do what you want, not to store it=control 是控制，不是记录|record a song · record the match|noun *record*: stress on *REC*; verb: stress on *CORD*|名词重音在 *REC*，动词重音在 *CORD*
      advise|resting for a week as best;booking early before tickets sell out;reading every day as best|to advise is to say what someone should do; to invite is to ask someone to come|advise 是劝告；invite 是邀请|invite/invited/invites=to invite is to ask someone to come to an event, not to tell them what they should do=invite 是请人来参加活动，不是告诉他该怎么做;teach/taught/teaches=to teach is to give lessons, not to say what you think is best=teach 是上课教东西，不是说你觉得怎样最好|advise someone to · I'd advise you|noun *advice*, with c|名词 *advice*，用 c
      express|feelings shown through music;how happy I am in words;anger shown by writing letters|to express is to show a feeling or an opinion; to hide is to keep it inside|express 是表达；hide 是隐藏|hide/hides/hid=to hide is to keep a feeling inside where nobody can see, not to show it=hide 是把感受藏起来，不是表现出来;forget/forgets/forgot=to forget is not to remember, not to show a feeling=forget 是忘记，不是表达感受|express your feelings · express an opinion|noun *expression*|名词 *expression*
      mention|a new job said in a few words;being tired said briefly;a party whose name you shouldn't say|to mention is to talk about something in a few words; to hide is to keep it secret|mention 是提到；hide 是隐瞒|hide/hid=to hide is to keep something secret, not to talk about it=hide 是藏起来不说，不是提到;forget/forgot=to forget is not to remember, not to talk about something briefly=forget 是忘记，不是简单提一下|mention that · don't mention it|*Don't mention it* is a polite answer to *thank you*|*Don't mention it* 是回答“谢谢”的客气话
      speech|a talk to the whole school in the hall;five hundred people listening;talks to big crowds|a speech is a formal talk to a group; a lesson is teaching in a class|speech 是演讲；lesson 是课|lesson/lessons=a lesson is teaching in a class, not a formal talk to a big crowd=lesson 是课堂上课，不是对一大群人的正式讲话;interview/interviews=an interview is questions and answers between a few people, not one person talking to a big group=interview 是几个人之间的问答，不是一个人对一大群人讲话|give a speech · make a speech|*speech* also means the power to speak|*speech* 也指说话的能力
      suggest|taking the train as only an idea;a restaurant to think about;an idea someone gives|to suggest is to give an idea; to order is to say someone must do it|suggest 是建议；order 是命令|order/ordered=to order is to tell someone they must do something, not to give an idea to think about=order 是命令必须做，不是提出供考虑的想法;forget/forgot=to forget is not to remember, not to give an idea=forget 是忘记，不是提出想法|suggest that · suggest a place|*suggest that we go*, not *suggest us to go*|说 *suggest that we go*，不说 *suggest us to go*
      warn|thin and dangerous ice;a dangerous bend ahead;a river dangerous for swimming|to warn is to tell someone about a danger; to promise is to say you will surely do something|warn 是警告；promise 是承诺|promise/promised/promises=to promise is to say you will surely do something, not to tell someone about a danger=promise 是保证会做某事，不是提醒危险;teach/taught/teaches=to teach is to give lessons, not to tell someone about a danger just before it happens=teach 是上课教东西，不是在危险前提醒|warn someone about · a warning sign|noun *warning*|名词 *warning*
    `,
  },
});

const science = vocabularyTopic({
  id: "a2-words-science-and-the-planet",
  title: t("Science and the Planet", "科学和地球"),
  summary: t(
    "Technology and research; discovering, developing, designing and creating; the climate and the environment; litter, pollution, recycling and waste.",
    "科技和研究；发现、开发、设计和创造；气候和环境；垃圾、污染、回收和浪费。",
  ),
  intro: t(
    "Scientists do **research** to **discover** new things and **develop** new **technology**. We can help the **environment** too: don't drop **litter**, **recycle** bottles and don't **waste** water. These words help you talk about science and our planet.",
    "科学家做 **research**（研究），去 **discover**（发现）新东西，**develop**（开发）新 **technology**（技术）。我们也能保护 **environment**（环境）：不扔 **litter**（垃圾），**recycle**（回收）瓶子，不 **waste**（浪费）水。这些词帮你谈论科学和我们的星球。",
  ),
  prerequisites: ["a2-words-the-earth-and-science"],
  words: [
    word(
      "technology technologies",
      "the use of science to make machines and tools; machines and tools made this way",
      "技术；科技",
      "{Technology} has changed the way we work.|Laboratory Discovery | Schools use new {technologies} to help students learn.|laboratories discoveries | Phone {technology} improves every year.|laboratory discovery",
      "science research",
    ),
    word(
      "research researches",
      "careful study of a subject to find new facts",
      "研究",
      "She does {research} on brain diseases.|laboratory discovery | {Research} shows that sleep helps memory.|Laboratory Development | The university spends millions on {research}.|discovery experiment",
      "experiment discovery",
    ),
    word(
      "discover discovers discovered discovering",
      "to find or learn something for the first time",
      "发现",
      "Who {discovered} gold here first?|operated recorded | Scientists have {discovered} a new kind of frog living in the forest.|designed created | I {discovered} a great café near my house that I had never noticed before.|designed created",
      "invent find",
    ),
    word(
      "develop develops developed developing",
      "to grow or change into something bigger or better; to make a new product or idea",
      "发展；开发",
      "The company is {developing} and testing a new kind of battery that it will sell next year.|discovering recording | Children {develop} very quickly, growing and learning every day.|discover design | Reading helps you {develop} your English.|discover create",
      "create grow",
    ),
    word(
      "design designs designed designing",
      "to plan how something will look and work; a plan or a drawing of this",
      "设计",
      "She {designs} clothes for a famous brand.|discovers develops | The bridge was {designed} by a young engineer.|discovered researched | I like the {design} of your new phone.|research laboratory",
      "create develop",
    ),
    word(
      "create creates created creating",
      "to make something new",
      "创造；创建",
      "The students {created} a website for their school.|discovered researched | This game was {created} by two teenagers.|discovered researched | The new factory will {create} 500 jobs.|discover research",
      "design develop",
    ),
    word(
      "climate climates",
      "the usual weather of a place",
      "气候",
      "The {climate} here is hot and dry for most of the year, every year. | {Climate} change is making summers hotter.|Weather Environment | Bananas grow only where the {climate} is warm year after year.",
      "weather environment",
    ),
    word(
      "environment environments",
      "the air, water and land in which people, animals and plants live",
      "环境",
      "We must keep the air, rivers and forests clean and protect the {environment} for our children. | Plastic bags that end up in rivers and seas are bad for the {environment}. | Animals need a safe {environment} with clean water and land to live in.",
      "climate pollution",
    ),
    word(
      "litter litters",
      "paper, cans and other trash left on the ground in a public place",
      "（公共场所的）垃圾",
      "Please don't drop {litter} such as paper and cans in the park. | The streets were full of {litter}: cans and papers people had dropped after the match. | There's a fine for leaving {litter} such as bottles on the beach.",
      "fuel smoke",
    ),
    word(
      "pollute pollutes polluted polluting",
      "to make air, water or land dirty and harmful",
      "污染",
      "Factories {pollute} the river with chemicals. | The sea is {polluted} with plastic and is dirty everywhere.|recycled wasted | Cars {pollute} the air we breathe with dirty smoke.",
      "recycle waste",
    ),
    word(
      "recycle recycles recycled recycling",
      "to use something again, or to make something new from it",
      "回收利用",
      "We {recycle} paper, glass and plastic so they can be made into new things. | This bag is made of {recycled} bottles.|polluted wasted | {Recycling} old cans saves energy, because making new metal uses more.|Polluting Wasting",
      "pollute waste",
    ),
    word(
      "waste wastes wasted wasting",
      "to use more of something than you need; things that are thrown away",
      "浪费；废物",
      "Don't {waste} water. Turn off the tap. | Factories produce a lot of {waste} that they have to throw away.|fuel coal | You're {wasting} your time. He won't change his mind.|recycling polluting",
      "recycle pollute",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *do research*, *drop litter* and *waste* time or water. *Discover* is followed by what was found, and *design* by what is made.",
        "说 *do research*、*drop litter*，*waste* 时间或水。*discover* 后接发现的东西，*design* 后接设计的东西。",
      ),
      meaning: t(
        "To *discover* is to find something that was already there, to *create* is to make something new, and to *design* is to plan how it will look and work. The *climate* is the usual weather of a place.",
        "*discover* 是发现本来就有的东西，*create* 是创造新东西，*design* 是设计外观和功能。*climate* 是一个地方通常的天气。",
      ),
      spell: t(
        "*Technology* has ch said like k; *environment* has an n before the m: envi · ron · ment.",
        "*technology* 里的 ch 读作 k；*environment* 的 m 前有个 n：envi · ron · ment。",
      ),
    },
    notes: `
      technology|how we work;new tools for students;phones improving every year|technology is science used to make machines; a laboratory is a room|technology 是科技；laboratory 是实验室|Laboratory/laboratory/laboratories=a laboratory is a room where scientists work, not the use of science to make tools=laboratory 是实验室，不是科技;Discovery/discovery/discoveries=a discovery is finding something, not machines and tools=discovery 是发现，不是机器和工具|new technology · phone technology|adjective *technological*|形容词 *technological*
      research|brain diseases;sleep and memory;millions spent by a university|research is careful study to find facts; a laboratory is a room|research 是研究；laboratory 是实验室|laboratory/Laboratory=a laboratory is a room, not careful study=laboratory 是实验室，不是研究;discovery=a discovery is something found, not the study itself=discovery 是发现，不是研究本身;Development=development is growth or change, not careful study=development 是发展，不是研究;experiment=an experiment is one test, not all the careful study=experiment 是一次实验，不是全部研究|do research · research on|usually no plural|通常不用复数
      discover|gold found here first;a new frog in the forest;a café never noticed before|to discover is to find something for the first time; to create is to make something new|discover 是发现；create 是创造|operated=to operate is to use a machine or do surgery, not to find something first=operate 是操作或做手术，不是发现;recorded=to record is to store sound or pictures, not to find something first=record 是录制，不是发现;designed=to design is to plan something new, not to find something that was there=design 是设计新东西，不是发现已有的;created=to create is to make something new, not to find what was there=create 是创造，不是发现|discover a new species · discover that|noun *discovery*|名词 *discovery*
      develop|a battery tested to sell next year;children growing and learning;your English|to develop is to grow or make a new product; to discover is to find|develop 是发展、开发；discover 是发现|discovering/discover=to discover is to find something that was there, not to make or grow it=discover 是找到已有的，不是开发或成长;recording=to record is to store sound or pictures, not to make a new product=record 是录制，不是开发;design=to design is to plan how something looks, not to grow=design 是设计，不是成长;create=to create is to make something new, not to grow a skill=create 是创造，不是提高能力|develop a product · develop quickly|noun *development*|名词 *development*
      design|clothes for a famous brand;a bridge by an engineer;a new phone's look|to design is to plan how something looks and works; to discover is to find|design 是设计；discover 是发现|discovers/discovered=to discover is to find something that was there, not to plan how it looks=discover 是发现，不是设计;develops=to develop is to grow or work on a product over time, not to plan how clothes look=develop 是开发，不是设计服装;researched=to research is to study, not to plan how a bridge looks=research 是研究，不是设计;research=research is careful study, not how a phone looks=research 是研究，不是外观设计;laboratory=a laboratory is a room, not how a phone looks=laboratory 是实验室，不是外观|design clothes · the design of|the g is silent|g 不发音
      create|a school website;a game by two teenagers;500 jobs|to create is to make something new; to discover is to find|create 是创造；discover 是发现|discovered/discover=to discover is to find something that was there, not to make something new=discover 是发现已有的，不是创造新的;researched/research=to research is to study, not to make something new=research 是研究，不是创造|create a website · create jobs|noun *creation*|名词 *creation*
      climate|hot, dry weather every year;climate change and hotter summers;warm weather year after year|climate is the usual weather over many years; weather is what it is like today|climate 是长期的气候；weather 是当天的天气|weather/Weather=weather is what the sky is like today or this week, not the usual pattern over many years=weather 是今天或这几天的天气，不是多年的规律;environment/Environment=environment is the air, water and land, not the usual weather=environment 是空气、水和土地，不是通常的天气|cli · mate|-ate at the end, said like *it*; climate change|结尾 -ate 读作 *it*
      environment|clean air, rivers and forests for our children;plastic bags in rivers and seas;clean water and land for animals|the environment is the air, water and land around us; the climate is the usual weather|environment 是周围的空气、水和土地；climate 是通常的天气|climate=climate is the usual weather of a place, not the air, water and land that living things share=climate 是一个地方通常的天气，不是生物共享的空气、水和土地;pollution=pollution is the dirt that harms the air and water, not the world we protect=pollution 是危害空气和水的脏东西，不是要保护的世界|en · vi · ron · ment|-ron- before -ment, with an n|-ment 前有 -ron-，别漏 n
      litter|paper and cans in the park;cans and papers dropped after a match;bottles left on the beach|litter is trash left on the ground in public places; trash is anything thrown away|litter 是公共场所地上的垃圾；trash 是扔掉的东西|fuel=fuel is something burned for heat or power, not cans and papers dropped on the ground=fuel 是燃烧取能的东西，不是丢在地上的罐子和纸;smoke=smoke is gray gas from a fire, not trash on the ground=smoke 是火冒出的灰色烟，不是地上的垃圾|lit · ter|double t; no plural for trash: some litter|双写 t；指垃圾时不用复数
      pollute|chemicals in a river;plastic in the sea;dirty smoke in the air|to pollute is to make air, water or land dirty; to recycle is to use things again|pollute 是污染；recycle 是回收|recycle/recycled=recycle means to make something new from old things, not to make the air or water dirty=recycle 是回收再造，不是让空气或水变脏;waste/wasted=waste means to use too much of something, not to make it dirty and harmful=waste 是浪费，不是使之变脏有害|pol · lute|pollute something with something|pollute A with B
      recycle|paper, glass and plastic made into new things;a bag made of old bottles;cans that save energy|to recycle is to make something new from old things; to reuse is to use the same thing again|recycle 是回收再造；reuse 是重复使用|pollute/polluted/Polluting=pollute means to make dirty, not to make new things from old ones=pollute 是弄脏，不是旧物再造;waste/wasted/Wasting=waste means to use too much, the opposite of making new things from old ones=waste 是浪费，正好和旧物再造相反|re · cy · cle|re- + cycle; y said like *eye*|re- 加 cycle；y 读作 *eye*
      waste|water from the tap;things factories throw away;time spent for nothing|to waste is to use more than you need; waste is things thrown away|waste 是浪费或废物|recycle/recycling=recycle means to use old things again, the opposite of using too much=recycle 是回收再用，正好和浪费相反;pollute/polluting=pollute means to make dirty, not to use more than you need=pollute 是弄脏，不是用得太多;fuel=fuel is something burned for power, not things thrown away=fuel 是燃烧取能的东西，不是扔掉的东西;coal=coal is a black stone burned for heat, not things thrown away=coal 是烧来取暖的黑石头，不是扔掉的东西|waste|waste time · waste money; *waist* is the middle of your body|*waist* 是“腰”
    `,
  },
});

const war = vocabularyTopic({
  id: "a2-words-wars-and-disasters",
  title: t("Wars and Disasters", "战争和灾难"),
  summary: t(
    "War and peace; armies, soldiers and enemies; victory; appearing, burning, rising and spreading; disasters and surviving.",
    "战争与和平；军队、士兵和敌人；胜利；出现、燃烧、上升和蔓延；灾难和幸存。",
  ),
  intro: t(
    "Long ago, a **war** began here. **Soldiers** of two **armies** fought, and the city **burned**. After the **victory** came **peace**, and the people who **survived** built it again. These words help you talk about history and about bad events in the news.",
    "很久以前，这里爆发过一场 **war**（战争）。两支 **armies**（军队）的 **soldiers**（士兵）交战，城市 **burned**（燃烧）起来。**victory**（胜利）之后迎来了 **peace**（和平），**survived**（幸存）下来的人重建了城市。这些词帮你谈论历史和新闻里的坏事。",
  ),
  prerequisites: ["a2-words-trips-and-history"],
  words: [
    word(
      "war wars",
      "fighting between countries or groups, with armies and weapons",
      "战争",
      "My grandfather fought in the {war} as a young soldier. | Millions of people died in the {war} that ended in 1945 | The {war} lasted six years, and many cities were destroyed.",
      "treaty peace",
      "conflict battle",
    ),
    word(
      "peace",
      "a time when there is no war or fighting; calm and quiet",
      "和平；安宁",
      "After years of fighting, the two countries made {peace}. | The children just want to live in {peace}, without fighting. | Please leave me in {peace}: I need to work.",
      "war battle",
    ),
    word(
      "army armies",
      "the soldiers of a country who fight on land",
      "军队；陆军",
      "He joined the {army} when he was eighteen. | The {army} marched toward the capital. | Both {armies} were tired after weeks of fighting.|weapons treaties",
      "weapon treaty",
    ),
    word(
      "soldier soldiers",
      "a member of an army",
      "士兵；军人",
      "The {soldiers} watched the bridge day and night.|weapons treaties | My brother is a {soldier} in the army. | A young {soldier} wrote letters home from the war.",
      "weapon treaty",
    ),
    word(
      "enemy enemies",
      "a person or country that you are fighting against or that hates you",
      "敌人",
      "The two countries were {enemies} for centuries and fought many wars.|allies treaties | The {enemy} attacked our camp at night. | Don't make an {enemy} of your boss: he could make your life difficult.",
      "ally treaty",
    ),
    word(
      "victory victories",
      "success in a war, a fight or a game",
      "胜利",
      "The team celebrated its {victory} with a party. | The election was a big {victory} for the party. | After a long battle, the army won a great {victory}.",
      "defeat treaty",
    ),
    word(
      "appear appears appeared appearing",
      "to start to be seen; to seem",
      "出现；似乎",
      "The sun {appeared} from behind the clouds.|disappeared happened | A strange man suddenly {appeared} at the door, and we all saw him.|disappeared happened | She {appears} to be happy in her new job: she smiles all the time.|disappears happens",
      "disappear happen",
    ),
    word(
      "burn burns burned burning",
      "to be on fire; to damage or destroy with fire",
      "燃烧；烧毁",
      "The forest {burned} for a week, and the smoke could be seen from far away.|melted destroyed | Don't touch the hot oven. You'll {burn} your hand! | {Burning} coal in a fire releases carbon.|Melting Destroying",
      "melt destroy",
    ),
    word(
      "disaster disasters",
      "something terrible that causes a lot of damage, such as a flood or an earthquake",
      "灾难",
      "The earthquake was a terrible {disaster} that destroyed the city. | Natural {disasters} such as floods and earthquakes kill thousands of people every year.|crises threats | The party was a {disaster}. Nobody came!",
      "crisis threat",
    ),
    word(
      "rise rises risen rising",
      "to go up; to increase",
      "上升；升起",
      "The sun {rises} in the east.|falls drops | Sea levels are {rising} higher every year because the ice is melting.|falling dropping | Prices have {risen} by ten percent this year, so everything costs more.|fallen dropped",
      "fall drop",
    ),
    word(
      "spread spreads spreading",
      "to move to more places or people",
      "传播；蔓延",
      "The fire {spread} quickly through the dry forest.|rose disappeared | Wash your hands to stop germs from {spreading}.|rising disappearing | News {spreads} fast on the internet, from one person to thousands.|rises disappears",
      "rise disappear",
    ),
    word(
      "survive survives survived surviving",
      "to stay alive after something dangerous",
      "幸存；存活",
      "Only two people {survived} the crash.|rescued disappeared | Camels can {survive} and stay alive for days without water. | Very few trees {survived} the fire.|rescued disappeared",
      "rescue disappear",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *win a war* or *a victory*, *live in peace*, and a fire *spreads*. *Rise* has no object: prices *rise*. Look at the words around the gap.",
        "说 *win a war*、*win a victory*、*live in peace*，火会 *spreads*（蔓延）。*rise* 不带宾语：prices *rise*。看空格前后的词。",
      ),
      meaning: t(
        "A *war* is fighting between countries, and *peace* is a time with no fighting. A *disaster* is something terrible, such as a flood or a fire, and to *survive* is to stay alive after it.",
        "*war* 是国家之间的战争，*peace* 是没有战争的时期。*disaster* 是洪水、火灾这样的灾难，*survive* 是在灾难后活下来。",
      ),
      spell: t(
        "*Soldier* has di said like j: sol · dier. *Rise* is irregular: rise, *rose*, *risen*.",
        "*soldier* 里的 di 读作 j：sol · dier。*rise* 不规则：rise、*rose*、*risen*。",
      ),
    },
    notes: `
      war|a grandfather who fought as a soldier;millions dead by 1945;six years of destroyed cities|a war is fighting between countries; a treaty is an agreement to stop|war 是战争；treaty 是条约|treaty=a treaty is an agreement, and people do not fight or die in it=treaty 是协议，人们不会在条约里打仗或死去;peace=peace is a time without fighting, the opposite of soldiers and destroyed cities=peace 是没有战事的时期，和士兵、被毁的城市正相反|war|w + ar, said "wore"|w + ar，读作 "wore"
      peace|countries that stop fighting;life without fighting;being left alone to work|peace is a time without war, or calm; war is fighting|peace 是和平、安宁；war 是战争|war=war is fighting, but here fighting ends or is avoided=war 是战争，而这里战斗结束或避免了;battle=a battle is a fight, not calm or the end of fighting=battle 是战斗，不是安宁或停战|peace|ea, not *piece*|ea 的拼法，不要写成 *piece*
      army|joining at eighteen;marching toward a capital;tired after weeks of fighting|an army is the soldiers of a country; a weapon is a thing used to hurt|army 是军队；weapon 是武器|weapon/weapons=a weapon is a thing, and you cannot join it or watch it march=weapon 是物品，不能加入，也不会行军;treaty/treaties=a treaty is an agreement, not a group of soldiers=treaty 是协议，不是一群士兵|ar · my|arm + y|arm + y
      soldier|watching a bridge;a brother in the army;letters home from the war|a soldier is a member of an army; a weapon is what a soldier uses|soldier 是士兵；weapon 是武器|weapon/weapons=a weapon is a thing, which cannot guard, write letters or be your brother=weapon 是物品，不会站岗、写信，也不会是你的兄弟;treaty/treaties=a treaty is an agreement, not a person in the army=treaty 是协议，不是军人|sol · dier|sol + dier, with -dier|sol + dier，以 -dier 结尾
      enemy|countries that fought many wars;an attack on a camp at night;a boss who could make life difficult|an enemy fights against you; an ally helps you|enemy 是敌人；ally 是盟友|ally/allies=an ally helps you, but here they fight wars, attack or make life difficult=ally 帮助你，而这里对方打仗、进攻或刁难你;treaty/treaties=a treaty is an agreement, not someone who attacks or causes trouble=treaty 是协议，不会进攻或制造麻烦|en · e · my|en + e + my; plural *enemies*|en + e + my；复数 *enemies*
      victory|a team's party;a big win in an election;a great win after a battle|a victory is a win; a defeat is a loss|victory 是胜利；defeat 是失败|defeat=a defeat is a loss, but people celebrate and win here=defeat 是失败，而这里人们在庆祝、在获胜;treaty=a treaty is an agreement, not a win in a game, an election or a battle=treaty 是协议，不是比赛、选举或战斗中的胜利|vic · to · ry|victor + y|victor + y
      appear|the sun from behind the clouds;a strange man seen at the door;a smiling worker in a new job|to appear is to start to be seen or to seem; to disappear is to stop being seen|appear 是出现或似乎；disappear 是消失|disappear/disappeared/disappears=disappear means to stop being seen, the opposite of starting to be seen=disappear 是消失，正好和出现相反;happen/happened/happens=happen means to take place, not to be seen or to seem=happen 是发生，不是出现或似乎|ap · pear|double p; appear to be…|双写 p；appear to be…
      burn|a forest with smoke seen from far;a hand on a hot oven;coal in a fire|to burn is to be on fire or hurt with fire; to melt is to turn into liquid with heat|burn 是燃烧、烧伤；melt 是融化|melt/melted/Melting=melt means to turn into liquid with heat, like ice, not to be on fire=melt 是受热化成液体，像冰那样，不是着火;destroy/destroyed/Destroying=destroy means to damage badly in any way, not to be on fire=destroy 是以任何方式严重损坏，不一定是着火|burn|burned or burnt|过去式 burned 或 burnt
      disaster|an earthquake that destroyed a city;floods and earthquakes;a party nobody came to|a disaster is a terrible event that causes damage; a threat is something that might cause harm|disaster 是灾难；threat 是威胁|crisis/crises=crisis is a long difficult time, not one event such as an earthquake=crisis 是漫长的困难时期，不是地震这样的一次事件;threat/threats=threat is harm that might happen, not damage that has already happened=threat 是可能的危害，不是已经造成的破坏|dis · as · ter|-er at the end; natural disasters|结尾是 -er
      rise|the sun in the east;sea levels as the ice melts;prices that make everything cost more|to rise is to go up; to fall is to go down|rise 是上升；fall 是下降|fall/falls/falling/fallen=fall means to go down, the opposite of going up=fall 是下降，正好和上升相反;drop/drops/dropping/dropped=drop means to go down or let something fall, not to go up=drop 是下降或掉落，不是上升|rise|rise, rose, risen; *raise* is to lift something up|rise, rose, risen；*raise* 是“举起”
      spread|fire through a dry forest;germs stopped by washing hands;news from one person to thousands|to spread is to move to more places or people; to rise is to go up|spread 是蔓延、传播；rise 是上升|rise/rose/rising/rises=rise means to go up, not to move to more places=rise 是上升，不是向更多地方扩散;disappear/disappeared/disappearing/disappears=disappear means to stop being seen, not to reach more places=disappear 是消失，不是传到更多地方|spread|spread, spread, spread: the same in every form|spread 三种形式相同
      survive|two people from a crash;camels without water;trees after a fire|to survive is to stay alive yourself; to rescue is to save someone else|survive 是幸存；rescue 是救别人|rescue/rescued=rescue means to save someone else from danger, not to stay alive yourself=rescue 是救出别人，不是自己活下来;disappear/disappeared=disappear means to stop being seen, not to stay alive=disappear 是消失，不是活下来|sur · vive|survive something, with no *from*|survive sth，不加 from
    `,
  },
});

const causes = vocabularyTopic({
  id: "a2-words-causes-and-effects",
  title: t("Good and Bad for You", "好处和坏处"),
  summary: t(
    "Avoiding, reducing and increasing; causes and effects; harm, risks and benefits; suffering.",
    "避免、减少和增加；原因和结果；伤害、风险和好处；受苦。",
  ),
  intro: t(
    "Sugar can **cause** bad teeth, and smoking can **harm** your body. Exercise has many **benefits**: it can **reduce** the **risk** of illness. These words help you talk about what is good or bad for you.",
    "糖会 **cause**（导致）蛀牙，吸烟会 **harm**（伤害）身体。运动有很多 **benefits**（好处）：能 **reduce**（降低）生病的 **risk**（风险）。这些词帮你谈论什么对你有好处、什么有坏处。",
  ),
  prerequisites: ["a2-words-illness-and-safety"],
  words: [
    word(
      "avoid avoids avoided avoiding",
      "to stay away from something; to try not to do something",
      "避免",
      "Try to {avoid} sugary drinks and drink water instead. | She {avoided} my eyes and looked at the floor.|increased enjoyed | We left early to {avoid} the traffic.",
      "increase enjoy",
    ),
    word(
      "benefit benefits",
      "a good thing that something gives you",
      "好处",
      "The {benefits} of exercise, like a strong heart, are clear.|risks harms | Regular sleep has many {benefits} for your health and mood.|risks harms | One {benefit} of cycling is that it's free.",
      "risk harm",
    ),
    word(
      "cause causes caused causing",
      "to make something happen; the reason something happens",
      "导致；原因",
      "Smoking {causes} many serious diseases.|prevents cures | What was the {cause} of the fire? Was it an old cooker?|effect benefit | The storm {caused} a lot of damage.|prevented cured",
      "prevent cure",
    ),
    word(
      "effect effects",
      "a change that something causes",
      "效果；影响",
      "The medicine had a strange {effect}: it made my hair turn green! | One {effect} of too much screen time is bad sleep. | What are the side {effects} of this medicine?|causes benefits",
      "cause benefit",
    ),
    word(
      "harm harms harmed harming",
      "to hurt or damage; damage or hurt",
      "伤害",
      "Too much sun can {harm} your skin and burn it. | No animals were {harmed} or hurt in the film.|benefited helped | Smoking does a lot of {harm}.|benefit good",
      "benefit help",
      "damage",
    ),
    word(
      "increase increases increased increasing",
      "to make or become larger",
      "增加",
      "The number of students has {increased} from 300 to 500.|reduced prevented | Smoking {increases} the risk of heart disease.|reduces prevents | Prices {increase} every year, so things cost more and more.",
      "reduce prevent",
    ),
    word(
      "reduce reduces reduced reducing",
      "to make something smaller or less",
      "减少",
      "Exercise can {reduce} stress and help you feel calm. | The shop has {reduced} its prices by twenty percent in the sale, so everything is cheaper.|increased caused | Turn off the lights to {reduce} your electricity bill.",
      "increase cause",
    ),
    word(
      "risk risks",
      "the chance that something bad will happen",
      "风险",
      "Smoking increases the {risk} of lung disease. | Don't take {risks} when you drive.|benefits effects | There's a small {risk} that the river will flood tonight.",
      "benefit effect",
    ),
    word(
      "suffer suffers suffered suffering",
      "to feel pain or be ill",
      "受苦；患病",
      "She often {suffers} from bad headaches that hurt for hours.|recovers benefits | Many old people {suffered} terribly in the hot summer.|recovered benefited | He's {suffering} from a bad cold and feels awful.|recovering benefiting",
      "recover benefit",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *suffer from* an illness, *have an effect on* something, and *reduce the risk of* it. Look at the small words around the gap.",
        "说 *suffer from* 某种病，*have an effect on* 某物，*reduce the risk of* 某事。看空格前后的小词。",
      ),
      meaning: t(
        "A *cause* is what makes something happen, and an *effect* is what happens because of it. To *reduce* is to make less, and to *increase* is to make more.",
        "*cause* 是原因，*effect* 是结果。*reduce* 是减少，*increase* 是增加。",
      ),
      spell: t(
        "*Benefit* adds -ed with one t: *benefited*. *Suffer* doubles the f.",
        "*benefit* 加 -ed 时只有一个 t：*benefited*。*suffer* 的 f 双写。",
      ),
    },
    notes: `
      avoid|water instead of sugary drinks;eyes on the floor;leaving early before the traffic|to avoid is to stay away from something; to enjoy is to like it|avoid 是避开；enjoy 是喜欢|increase/increased=to increase is to make bigger, not to stay away from something=increase 是增加，不是避开;enjoy/enjoyed=to enjoy is to like something, not to stay away from it=enjoy 是喜欢，不是避开|avoid sugar · avoid the traffic|followed by -ing: avoid eating, not avoid to eat|后面用 -ing：avoid eating，不说 avoid to eat
      benefit|a strong heart from exercise;good things for health and mood from sleep;cycling for free|a benefit is a good thing; a risk is the chance of something bad|benefit 是好处；risk 是风险|risk/risks=a risk is the chance of something bad, not a good thing=risk 是坏事的可能，不是好处;harm/harms=harm is damage, not a good thing=harm 是伤害，不是好处|the benefits of · benefit from|verb *benefit from*: you benefit from sleep|动词 *benefit from*：you benefit from sleep
      cause|smoking and diseases;the reason for a fire;damage from a storm|to cause is to make something happen; to prevent is to stop it|cause 是导致、原因；prevent 是预防|prevent/prevents/prevented=to prevent is to stop something happening, not to make it happen=prevent 是阻止事情发生，不是让它发生;cure/cures/cured=to cure is to make an illness go away, not to make damage or illness happen=cure 是治好病，不是造成损害或疾病;effect=an effect is what happens after, not the reason before=effect 是之后的结果，不是之前的原因;benefit=a benefit is a good thing, not the reason for a fire=benefit 是好处，不是起火的原因|the cause of · cause damage|*because* has *cause* inside it|*because* 里面就有 *cause*
      effect|hair that turned green;bad sleep from screen time;side effects of medicine|an effect is the change something causes; a cause is the reason|effect 是效果、影响；cause 是原因|cause/causes=a cause is the reason something happens, not the change that comes after it=cause 是原因，不是之后的变化;benefit/benefits=a benefit is a good thing, not a bad or strange change=benefit 是好处，不是坏的或奇怪的变化|side effects · have an effect on|have an effect *on* something|have an effect *on* something
      harm|sun that burns your skin;animals not hurt in a film;the damage that smoking does|to harm is to hurt or damage; to benefit is to do good|harm 是伤害；benefit 是好处|benefit/benefited=a benefit is something good, not hurt or damage=benefit 是好处，不是伤害;help/helped=to help is to make better, not to hurt=help 是帮忙变好，不是伤害;good=doing good means helping, not hurting=do good 是有益，不是伤害|do harm · harm your skin|adjective *harmful*, opposite *harmless*|形容词 *harmful*，反义词 *harmless*
      increase|300 students becoming 500;a higher risk from smoking;things that cost more and more|to increase is to make bigger; to reduce is to make smaller|increase 是增加；reduce 是减少|reduce/reduced/reduces=to reduce is to make smaller, not bigger=reduce 是变小，不是变大;prevent/prevented/prevents=to prevent is to stop something, not to make it bigger=prevent 是阻止，不是变大|increase the risk · prices increase|noun stressed on *IN-*, verb on *-CREASE*|名词重音在 *IN-*，动词重音在 *-CREASE*
      reduce|stress lowered so you feel calm;prices cheaper in a sale;a lower electricity bill|to reduce is to make less; to increase is to make more|reduce 是减少；increase 是增加|increase/increased=to increase is to make bigger, not smaller or cheaper=increase 是变大，不是变小或变便宜;cause/caused=to cause is to make something happen, not to make it less=cause 是让事情发生，不是减少|reduce stress · reduce prices|noun *reduction*|名词 *reduction*
      risk|lung disease from smoking;dangerous driving;a river that might flood|a risk is the chance of something bad; a benefit is something good|risk 是风险；benefit 是好处|benefit/benefits=a benefit is a good thing, not the chance of something bad=benefit 是好处，不是坏事发生的可能;effect/effects=an effect is a change that has already happened, not the chance of something bad=effect 是已经发生的变化，不是坏事发生的可能|take a risk · the risk of|adjective *risky*|形容词 *risky*
      suffer|headaches that hurt for hours;old people in a hot summer;a cold that makes him feel awful|to suffer is to feel pain or be ill; to recover is to get well|suffer 是受苦、患病；recover 是康复|recover/recovers/recovered/recovering=to recover is to get well again, not to feel pain=recover 是恢复健康，不是受苦;benefit/benefits/benefited/benefiting=to benefit is to get something good, not to feel pain or illness=benefit 是得到好处，不是受苦或生病|suffer from headaches · suffer pain|use *from*: suffer from a cold|用 *from*：suffer from a cold
    `,
  },
});

const common = vocabularyTopic({
  id: "a2-words-common-words",
  title: t("Words for Every Subject", "各科通用词"),
  summary: t(
    "Acting and behaving; cases, experts and humans; common, similar and strange things; hardly and recognizing; actually, anyway, especially and exactly; therefore and whenever.",
    "行动和表现；情况、专家和人类；常见、相似和奇怪的事；几乎不和认出；其实、反正、尤其和正好；因此和每当。",
  ),
  intro: t(
    "I heard a **strange** noise, but I could **hardly** see. **Actually**, it was my cat! An **expert** told me this is **common**: cats **behave** like this, **especially** at night. These words appear in stories and articles on every subject.",
    "我听到一个 **strange**（奇怪的）声音，可是 **hardly**（几乎）看不见。**Actually**（其实）那是我的猫！一位 **expert**（专家）告诉我这很 **common**（常见）：猫会这样 **behave**（表现），**especially**（尤其）是在夜里。这些词出现在各种主题的故事和文章里。",
  ),
  prerequisites: ["b1-words-little-words-4"],
  words: [
    word(
      "act acts acted acting",
      "to do something, especially to deal with a problem; to behave in a certain way",
      "行动；表现",
      "We must {act} now to save the forest. | He {acted} as if nothing had happened.|recognized waited | The firefighters {acted} quickly and saved the family.|recognized waited",
      "recognize wait",
      "behave",
    ),
    word(
      "behave behaves behaved behaving",
      "to do and say things in a certain way; to be polite and good",
      "表现；守规矩",
      "The children {behaved} very well at the restaurant.|recognized believed | Please {behave} yourself at Grandma's house. | Why is he {behaving} so strangely today, shouting and running around?|recognizing believing",
      "recognize believe",
      "act",
    ),
    word(
      "case cases",
      "a situation or an example of something; a crime the police work on; a box for keeping things in",
      "情况；病例；案件；盒子",
      "In that {case}, we'll stay at home. | There were three {cases} of the illness at school this week.|beings feelings | Take an umbrella in {case} it rains. | The police are still working on the {case}.",
      "being feeling",
    ),
    word(
      "common",
      "happening often, or found in many places",
      "常见的；普遍的",
      "Wang is a very {common} name in China: millions of people have it. | Colds are {common} in winter, and many people catch one. | It's {common} for teenagers to feel tired in the morning; most of them do.",
      "strange rare",
      "ordinary",
    ),
    word(
      "expert experts",
      "a person who knows a lot about a subject",
      "专家",
      "She knows everything about Chinese history: she is the best {expert} in our city. | Ask a car {expert} before you buy a used car; he knows what to check. | Health {experts} who have studied the body for years say that we should drink more water.|beginners strangers",
      "beginner stranger",
    ),
    word(
      "hardly",
      "almost not",
      "几乎不",
      "I can {hardly} hear you. Can you speak louder? | We {hardly} ever go to the cinema now. | She was so tired that she could {hardly} walk.",
      "completely nearly",
    ),
    word(
      "human humans",
      "of people; a person, not an animal or a machine",
      "人的；人类",
      "Dogs can hear sounds that we {humans} cannot hear with our ears.|animals machines | {Humans} are the only animals that can read and write.|Animals Machines | Robots now do many factory jobs that {humans} once did with their own hands.|animals machines",
      "animal machine",
    ),
    word(
      "recognize recognizes recognized recognizing",
      "to know someone or something because you have seen or heard them before",
      "认出；识别",
      "I didn't {recognize} you with your new haircut! | Do you {recognize} this song? You heard it on the radio last week. | The phone {recognizes} my face and unlocks itself.|realizes forgets",
      "realize forget",
    ),
    word(
      "similar",
      "almost the same, but not exactly",
      "相似的；类似的",
      "My sister and I have {similar} tastes in music: we both like almost the same songs. | Your bag is very {similar} to mine; I almost took it by mistake. | We had a {similar} problem last year, almost exactly the same as this one.",
      "different strange",
    ),
    word(
      "strange",
      "unusual or surprising, in a way that is hard to understand",
      "奇怪的",
      "The noise I heard in the kitchen last night was {strange}: I had never heard anything like it. | It's {strange} that he didn't call. He always calls. | My dream last night was {strange}: I was a fish, flying over the moon!",
      "common ordinary",
    ),
    word(
      "actually",
      "really; in fact, often when saying something surprising",
      "实际上；其实",
      "He looks young, but he's {actually} fifty. | You think I love coffee, but {actually}, I don't like it. | Did she {actually} say that? I can't believe it's true.",
      "therefore meanwhile",
    ),
    word(
      "anyway",
      "but this is not important; still",
      "不管怎样；反正",
      "It was raining, but we went out {anyway}. | I don't really like cake, but I'll have a piece {anyway}. | Well, that's not important. {Anyway}, let's talk about something else.|Otherwise Meanwhile",
      "meanwhile therefore",
    ),
    word(
      "especially",
      "more than usual; more than others",
      "尤其；特别",
      "I love all fruit, {especially} apples: I like them more than any other fruit. | It's cold here all winter, {especially} in January, the coldest month. | This book was written {especially} for children, with big pictures and easy words.|rarely therefore",
      "except actually",
    ),
    word(
      "exactly",
      "with no mistake; not more or less",
      "确切地；正好",
      "It's {exactly} three o'clock: not one minute more or less. | That's {exactly} what I wanted, in the right color and size! | Tell me his words: what {exactly} did he say?|therefore meanwhile",
      "nearly rarely",
    ),
    word(
      "therefore",
      "for that reason",
      "因此",
      "It was snowing. {Therefore}, the school was closed.|Otherwise Besides | She studied hard and {therefore} passed the exam. | The road is dangerous. Drivers must {therefore} go slowly.",
      "otherwise meanwhile",
    ),
    word(
      "whenever",
      "every time that; at any time",
      "每当；无论何时",
      "{Whenever} I hear this song, I think of you.|Unless Although | Come and visit us {whenever} you're free. | She likes him a lot: she smiles {whenever} she sees him.",
      "unless although",
      "wherever",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Similar* goes with *to*, and *hardly* goes before the verb: *I could hardly see*. *Therefore* starts a result, and *whenever* starts a time with its own verb.",
        "*similar* 后接 *to*；*hardly* 放在动词前：*I could hardly see*。*therefore* 引出结果，*whenever* 引出带自己动词的时间。",
      ),
      meaning: t(
        "*Common* means happening often, *similar* means almost the same, and *strange* means not usual. *Hardly* means almost not, and *exactly* means just right, no more and no less.",
        "*common* 是常见的，*similar* 是相似的，*strange* 是奇怪的。*hardly* 是几乎不，*exactly* 是正好、不多不少。",
      ),
      spell: t(
        "*Recognize* has og in the middle: rec · og · nize. *Actually* and *especially* end in -lly.",
        "*recognize* 中间是 og：rec · og · nize。*actually* 和 *especially* 以 -lly 结尾。",
      ),
    },
    notes: `
      act|acting now to save a forest;pretending nothing had happened;firefighters saving a family quickly|to act is to do something about a problem; to behave is the way you do things|act 是采取行动；behave 是表现的样子|recognize/recognized=recognize means to know someone you have seen before, not to do something about a problem=recognize 是认出见过的人，不是针对问题采取行动;wait/waited=wait means to do nothing until something happens, the opposite of acting quickly=wait 是什么也不做地等着，正好和迅速行动相反|act|short a, and ct at the end|短元音 a，结尾是 ct
      behave|children at a restaurant;being good at Grandma's house;shouting and running around|to behave is the way you do and say things; to act is to do something about a problem|behave 是言行举止；act 是采取行动|recognize/recognized/recognizing=recognize means to know someone you have seen before, not the way you do and say things=recognize 是认出见过的人，不是言行举止;believe/believed/believing=believe means to feel sure something is true, not the way you do and say things=believe 是相信某事是真的，不是言行举止|be · have|a-e says its name: be-**have**, not like *have*|a-e 读字母本音：be-**have**，读音和 *have* 不同
      case|staying at home in that situation;three examples of an illness at school;an umbrella in case of rain;police still working on a crime|a case is a situation, an example or a crime; a being is a living creature|case 是情况、病例或案件；being 是生物|being/beings=being is a living person or creature, not a situation, an example or a crime=being 是人或生物，不是情况、病例或案件;feeling/feelings=feeling is something you feel inside, not a situation or a crime=feeling 是内心的感受，不是情况或案件|case|s said like s, not z: ca-**s**e|s 读 s，不读 z
      common|a name millions of people have;colds that many people catch in winter;something most teenagers feel|common means happening often or found in many places; rare means happening very little|common 是常见；rare 是罕见|strange=strange means unusual and surprising, the opposite of happening often=strange 是奇怪少见，正好和常见相反;rare=rare means not happening or found often, the opposite of something millions of people have=rare 是罕见，正好和很多人都有相反|com · mon|the double m|双写 m
      expert|the best person on Chinese history in a city;someone who knows what to check on a used car;health people who have studied the body for years|an expert knows a lot about a subject; a beginner has only just started|expert 对某领域非常了解；beginner 是刚入门的人|beginner/beginners=beginner has only just started to learn something, not someone who knows the most about it=beginner 是刚开始学的人，不是最懂行的人;stranger/strangers=stranger is a person you do not know, not someone who knows a lot about a subject=stranger 是你不认识的人，不是精通某领域的人|ex · pert|ex- + pert, with er said like *ur*|ex- 加 pert，er 读作 *ur*
      hardly|a voice too quiet to hear;almost never going to the cinema;being too tired to walk|hardly means almost not; hard means difficult or with effort|hardly 是几乎不；hard 是困难或用力|completely=completely means in every way, the opposite of almost not=completely 是完全，正好和几乎不相反;nearly=nearly means almost, not almost not=nearly 是几乎做到，不是几乎没有|hard · ly|hard + -ly, but the meaning is almost not|hard 加 -ly，但意思是几乎不
      human|sounds we cannot hear with our ears;the only animals that can read and write;factory jobs once done by hand|a human is a person; an animal is any living creature that is not a person|human 是人；animal 是人以外的动物|animal/animals=animal is a living creature such as a dog, not a person who reads, writes and works with hands=animal 是狗之类的动物，不是会读写、用手工作的人;machine/machines=machine is a thing made by people, not a living person=machine 是人造的机器，不是活着的人|hu · man|-man at the end, but the plural is *humans*|结尾是 -man，复数却是 *humans*
      recognize|a new haircut;a song heard on the radio last week;a phone unlocking with a face|to recognize is to know something you have seen or heard before; to realize is to understand something for the first time|recognize 是认出见过或听过的东西；realize 是第一次明白某事|realize/realizes=realize means to understand something new, not to know a face or a song from before=realize 是明白新的事情，不是认出以前见过的脸或听过的歌;forget/forgets=forget means not to remember, the opposite of knowing something again=forget 是忘记，正好和再次认出相反|rec · og · nize|og in the middle and -ize at the end|中间是 og，结尾是 -ize
      similar|sisters liking almost the same songs;a bag almost taken by mistake;a problem almost exactly the same as this one|similar means almost the same; different means not the same|similar 是相似；different 是不同|different=different means not the same, the opposite of almost the same=different 是不一样，正好和几乎一样相反;strange=strange means unusual and hard to understand, not almost the same as something=strange 是奇怪难懂，不是和某物几乎一样|sim · i · lar|one m and one l, and -ar at the end|一个 m、一个 l，结尾是 -ar
      strange|a noise never heard before;a friend who always calls but didn't;a fish flying over the moon in a dream|strange means unusual and hard to understand; ordinary means normal|strange 是奇怪难懂；ordinary 是平常的|common=common means happening often, not something you have never met before=common 是常见的，不是从没遇到过的;ordinary=ordinary means normal and not special, not surprising or hard to understand=ordinary 是普通平常，不是令人惊讶或难以理解|strange|a-n-g-e said like *ain-j*|ange 读作 *ain-j*
      actually|looking young but being fifty;not liking coffee;not believing it|actually means really or in fact; especially means more than others|actually 是实际上；especially 是尤其|therefore=therefore means for that reason, but here the fact is a surprise=therefore 是因此，可这里是意外的事实;meanwhile=meanwhile means at the same time, but here the fact is a surprise=meanwhile 是同时，可这里是意外的事实|but actually · actually, I ...|does not mean *now*: that is *currently*|不是“现在”的意思，“目前”是 *currently*
      anyway|going out in the rain;a piece of cake not liked;changing the subject|anyway means still, or that something is not important; therefore means for that reason|anyway 是不管怎样；therefore 是因此|meanwhile/Meanwhile=meanwhile means at the same time, but here something is still done or is not important=meanwhile 是同时，可这里是照样做或无关紧要;therefore=therefore gives a result, but here something is done even though there was a reason against it=therefore 表示结果，可这里是有理由不做却照样做;Otherwise=otherwise means if not, but here we leave the last point because it is not important=otherwise 是否则，这里是因为不重要而转话题|but ... anyway · anyway, let's|one word: *anyway*|连写：*anyway*
      especially|apples more than other fruit;January the coldest month;a book for children|especially means more than others, or for one purpose; actually means in fact|especially 是尤其、特别；actually 是实际上|except=except leaves something out, but here one thing is picked out as the most=except 是除去，可这里是挑出最突出的一个;actually=actually corrects what came before, but here one thing is picked out of many=actually 是更正，这里是从多个中挑出一个;rarely=rarely means not often, but the book was written for children on purpose=rarely 是很少，可这本书是专为孩子写的;therefore=therefore gives a result, but here the book has a purpose=therefore 表示结果，这里说的是目的|especially for · especially in|*-ally*: double *l*|*-ally*：双写 *l*
      exactly|a time not one minute more or less;the right color and size;his words|exactly means with no mistake, not more or less; nearly means almost|exactly 是正好、确切地；nearly 是几乎|nearly=nearly means almost, but here it is just right, not more or less=nearly 是几乎，可这里刚好不多不少;rarely=rarely means not often, but the time and the thing are exact=rarely 是很少，可这里时间和东西都刚好;therefore=therefore gives a result, but here I want his words exactly=therefore 表示结果，这里要的是他的原话;meanwhile=meanwhile means at the same time, but here I want his words exactly=meanwhile 是同时，这里要的是他的原话|exactly what · at exactly three|*exact* + *-ly*|*exact* 加 *-ly*
      therefore|snow and a closed school;hard study and a passed exam;a dangerous road|therefore means for that reason; otherwise means if not|therefore 是因此；otherwise 是否则|Otherwise/otherwise=otherwise means if not, but the second part is the result of the first=otherwise 是否则，可后半句是前半句的结果;Besides=besides adds another point, but the school closed because of the snow=besides 是此外，可学校停课正是因为下雪;meanwhile=meanwhile means at the same time, but passing and going slowly are results=meanwhile 是同时，可通过考试和慢行都是结果|and therefore · therefore, ...|*there* + *fore*|*there* 加 *fore*
      whenever|a song that brings back memories;visiting when free;smiling at him|whenever means every time that; wherever means in any place|whenever 是每当；wherever 是无论在哪里|Unless/unless=unless means if not, but here one thing happens every time the other does=unless 是除非，可这里是每次都会发生;Although/although=although shows a surprise, but here one thing simply happens every time the other does=although 表示让步，可这里是每次都会发生|whenever you like · whenever I can|*when* + *ever*|*when* 加 *ever*
    `,
  },
});

/** topics are the word topics this file adds to A2. */
export const topics: readonly TopicDef[] = [subjects, learning, business, fit, machines, science, war, causes, common].map((v) => v.topic);

/** vocabulary are the words these topics teach. */
export const vocabulary: readonly WordBatch[] = [subjects, learning, business, fit, machines, science, war, causes, common].map(
  (v) => v.batch,
);
