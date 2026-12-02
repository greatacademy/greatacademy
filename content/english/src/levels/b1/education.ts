// B1, unit 1: Education and Learning. School life, how we learn, people at school, more subjects, thinking, qualities,
// study skills and linking words; the present perfect or the past simple; an informal email judged by a model.

import { type Text, type TopicDef, t } from "@ga/content";
import { type ChoiceItem, choiceGenerator, point, type TypedItem, typedGenerator, type WritingItem } from "@ga/subject-english";
import type { WordBatch } from "../../pack.ts";
import { fill, judgedTopic } from "../a2/kit.ts";
import { everyTriple, interleave, vocabularyTopic, word } from "../words.ts";
import { presentPerfectOrPastSimpleWriteNot } from "./mistakes.ts";

const schoolLife = vocabularyTopic({
  id: "b1-words-school-life",
  title: t("School Life", "校园生活"),
  summary: t(
    "Semesters and revising; assignments, essays and presentations; deadlines; sections, sheets and posters.",
    "学期和复习；作业、论文和展示；截止日期；部分、纸张和海报。",
  ),
  intro: t(
    "This **semester** I have an **essay**, a **presentation** with a **poster**, and an **assignment** with a **deadline** on Friday, so I need to **revise** every evening. These words help you talk about school and university life.",
    "这个 **semester**（学期）我有一篇 **essay**（论文）、一次配 **poster**（海报）的 **presentation**（展示），还有一份周五 **deadline**（截止）的 **assignment**（作业），所以每晚都得 **revise**（复习）。这些词帮你谈论中学和大学生活。",
  ),
  prerequisites: ["a1-words-schoolwork"],
  words: [
    word(
      "semester semesters",
      "one of the two parts of a school or university year",
      "（一年两段的）学期",
      "The spring {semester}, the second half of the university year, starts in February. | I'm taking four classes this {semester}. | Our university year is split into two {semesters}.|deadlines exams",
      "deadline exam",
      "term",
    ),
    word(
      "revise revises revised revising",
      "to study again what you have learned, before an exam",
      "复习",
      "I need to {revise} for my chemistry exam. | She {revised} every evening for two weeks before the test.|passed submitted | Let's {revise} together in the library after school.",
      "pass submit",
    ),
    word(
      "assignment assignments",
      "a piece of work that a teacher asks you to do",
      "作业；任务",
      "The teacher gave us a long reading {assignment} to do at home this week. | Have you finished writing your history {assignment}? It's due tomorrow. | Please hand in your {assignments} by Friday.|exams grades",
      "exam grade",
    ),
    word(
      "essay essays",
      "a short piece of writing about a subject",
      "短文；论文",
      "Your {essay} about your hometown should be 300 words long. | Her {essay}, ten pages of careful writing on climate change, won a prize. | I spent the whole weekend writing two {essays} for my English class.|presentations exams",
      "presentation exam",
    ),
    word(
      "presentation presentations",
      "a talk in which you show and explain something to a group",
      "演示；陈述",
      "Tomorrow I have to give a {presentation} about my project to my classmates, as every student does. | My classmate showed photos and a map in his {presentation} about Italy. | Each student gave a five-minute {presentation}.",
      "lesson deadline",
    ),
    word(
      "deadline deadlines",
      "the time or day by which you must finish something",
      "截止日期",
      "The {deadline} for the essay is next Monday. | I always hand in my essays a day before the {deadline}, never late. | If you hand in your essay after the {deadline}, you'll lose marks.",
      "semester exam",
    ),
    word(
      "section sections",
      "one part of something",
      "部分；（报纸、图书馆等的）区",
      "The test has three {sections}: reading, writing and listening.|deadlines semesters | You can find cookbooks in the food {section} of the library. | Read the first {section} of the chapter for homework.",
      "deadline semester",
    ),
    word(
      "sheet sheets",
      "a flat, thin piece of paper; a large cloth put on a bed",
      "（一张）纸；床单",
      "Write your name at the top of the {sheet}. | Each student got a {sheet} of paper and a pencil. | I put clean {sheets} on the bed.|essays deadlines",
      "deadline semester",
    ),
    word(
      "poster posters",
      "a large printed picture or notice that you put on a wall",
      "海报；招贴",
      "She has a {poster} of her favorite band on her bedroom wall. | We made a {poster} to tell everyone about the school fair. | There's a {poster} on the door with the times of the show.",
      "semester deadline",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "You *write* an *essay*, *give* a *presentation*, *meet* a *deadline* and *revise for* a test. Look at the verb before the gap.",
        "说 *write* an *essay*、*give* a *presentation*、*meet* a *deadline*、*revise for* 考试。看空格前的动词。",
      ),
      meaning: t(
        "A *deadline* is the last day to finish something, and a *semester* is half of a school year. An *assignment* is any work you are given, and an *essay* is a piece of writing on one subject.",
        "*deadline* 是最后期限，*semester* 是半个学年。*assignment* 是布置的任何作业，*essay* 是就一个题目写的文章。",
      ),
      spell: t(
        "*Assignment* has a silent g: as · sign · ment. *Revise* ends in -ise in both British and American English.",
        "*assignment* 里的 g 不发音：as · sign · ment。*revise* 在英美英语里都以 -ise 结尾。",
      ),
    },
    notes: `
      semester|the second half of the university year;four classes;a year split into two parts|a semester is one of two halves of the year; a term is often one of three|semester 是一学年的两段之一；term 常是三段之一|deadline/deadlines=deadline is the last day to hand in work, not months of classes=deadline 是交作业的最后期限，不是几个月的课程;exam/exams=exam is one test on one day, not a long part of the school year=exam 是某天的一场考试，不是学年中的一大段|se · mes · ter|three e's and no a|三个元音都是 e，没有 a
      revise|a chemistry exam;two weeks of evening study before the test;the library after school|to revise is to study again before an exam; to pass is to be successful in it|revise 是复习；pass 是通过|pass/passed=pass means to be successful in an exam, not to study for it again and again=pass 是考试通过，不是一遍遍复习;submit/submitted=submit means to hand in your work, not to study what you learned before=submit 是交作业，不是复习学过的内容|re · vise|revise for an exam, with *for*|revise for…，用 for
      assignment|reading to do at home this week;history writing due tomorrow;work handed in by Friday|an assignment is work a teacher gives you to do; an exam is a test you take|assignment 是老师布置的作业；exam 是要参加的考试|exam/exams=exam is a test you sit in a hall, not work you do at home and hand in=exam 是在考场参加的考试，不是在家做完交上去的作业;grade/grades=grade is the letter you get for work, not the work itself=grade 是作业得的成绩，不是作业本身|as · sign · ment|silent g from *assign*|保留 *assign* 里不发音的 g
      essay|300 words about your hometown;ten pages of careful writing on climate change;writing for an English class|an essay is a piece of writing; a presentation is a talk you give|essay 是写的文章；presentation 是讲的展示|presentation/presentations=presentation is a talk you give to a group, not a piece of writing=presentation 是对一群人做的讲解，不是一篇文章;exam/exams=exam is a test you take, not writing you plan and finish at home=exam 是参加的考试，不是在家写完的文章|es · say|double s; *essay on* or *essay about* a subject|双写 s；essay on/about 某话题
      presentation|a project talk to classmates by each student;photos and a map about Italy;five minutes for each student|a presentation is a talk a student gives with things to show; a lesson is a teacher teaching a class|presentation 是学生展示讲解；lesson 是老师上的课|lesson/lessons=lesson is a time when a teacher teaches the class, not a talk each student gives=lesson 是老师给全班上课，不是每个学生做的讲解;deadline/deadlines=deadline is the last day to finish work, not a talk you give=deadline 是完成作业的最后一天，不是你做的讲解|pres · en · ta · tion|give a presentation · make a presentation|give a presentation，不说 do a presentation
      deadline|an essay due next Monday;essays never handed in late;marks lost for late work|a deadline is the last day to finish work; an exam is a test on a day|deadline 是最后期限；exam 是某天的考试|semester=semester is half of a university year, not the last day to hand in work=semester 是半个学年，不是交作业的最后一天;exam=exam is a test you sit, not the last moment to hand in work=exam 是参加的考试，不是交作业的最后时刻|dead · line|miss a deadline · meet a deadline|meet a deadline 是按时完成
      section|reading, writing and listening;cookbooks in a library;the start of a chapter|a section is one part of something; a deadline is the last time to finish something|section 是部分；deadline 是截止时间|deadline/deadlines=a deadline is the last day to finish, not a part of a test or a book=deadline 是截止日期，不是试卷或书的一部分;semester/semesters=a semester is half of a school year, not a part of a library or a chapter=semester 是学期，不是图书馆或章节的一部分|the first section · the food section|*section* ends in -tion: sec · tion|*section* 以 -tion 结尾：sec · tion
      sheet|a name at the top;paper and a pencil;clean cloth on a bed|a sheet is a flat piece of paper or a cloth for a bed; an essay is a piece of writing|sheet 是一张纸或床单；essay 是文章|deadline=a deadline is the last day to finish something, not a piece of paper you write on=deadline 是截止日期，不是可以写字的纸;semester=a semester is half a school year, not paper given out with a pencil=semester 是学期，不是和铅笔一起发的纸;essay/essays=an essay is writing on a subject, and it does not go on a bed=essay 是文章，不会铺在床上|a sheet of paper · clean sheets|*sheet* has ee, *seat* has ea, and they sound different|*sheet* 是 ee，*seat* 是 ea，读音也不同
      poster|a band on a bedroom wall;telling everyone about a fair;show times on a door|a poster is a big picture or notice on a wall; a semester is half a school year|poster 是海报；semester 是学期|semester=a semester is half a school year, not a picture you put on a wall=semester 是学期，不是贴在墙上的画;deadline=a deadline is the last day to finish, not a notice on a door=deadline 是截止日期，不是门上的告示|put up a poster · a poster of|*poster* comes from *post*, to put up a notice|*poster* 来自 *post*，张贴
    `,
  },
});

const learning = vocabularyTopic({
  id: "b1-words-learning",
  title: t("How We Learn", "我们怎样学习"),
  summary: t(
    "Memory and memorizing; concentrating; improvements and explanations; details, summaries and processes; solutions.",
    "记忆和背诵；集中注意力；改进和解释；细节、摘要和过程；解决办法。",
  ),
  intro: t(
    "Learning is a slow **process**: you **concentrate**, **memorize** the key **details**, write a short **summary**, and look for a **solution** when you are stuck. These words help you talk about how you learn and how you get better.",
    "学习是一个缓慢的 **process**（过程）：你要 **concentrate**（集中注意力），**memorize**（记住）关键的 **details**（细节），写一段简短的 **summary**（摘要），卡住时去找 **solution**（解决办法）。这些词帮你谈论怎样学习、怎样进步。",
  ),
  prerequisites: ["b1-words-school-life"],
  words: [
    word(
      "memory memories",
      "the ability to remember things; something you remember",
      "记忆",
      "My grandmother has a very good {memory}. She never forgets a birthday. | I have a happy {memory} of my first day at school: I still remember my teacher's smile. | Can you say the poem from {memory}, without looking at the book?",
      "knowledge mistake",
    ),
    word(
      "memorize memorizes memorized memorizing",
      "to learn something so well that you can say it without looking",
      "记住；背熟",
      "Actors have to {memorize} their lines so they can say them without the script. | I {memorized} twenty new words today, and I can say them all without looking.|concentrated explained | Try {memorizing} the phone number so you don't need to write it down.|concentrating explaining",
      "concentrate explain",
    ),
    word(
      "concentrate concentrates concentrated concentrating",
      "to give all your thinking to one thing",
      "集中注意力",
      "Turn off the TV, please: I need to think hard about this problem, and I can't {concentrate}! | When you're tired, it's hard to {concentrate} and keep your mind on your homework. | She was {concentrating} so hard that she didn't hear the phone ring.|relaxing remembering",
      "relax remember",
      "focus",
    ),
    word(
      "improvement improvements",
      "a change that makes something better",
      "改进；进步",
      "There has been a big {improvement} in your writing this term: it's much better now. | The new library is a great {improvement} on the old one. | We made some {improvements} to the essay, so it was better when we handed it in.|efforts mistakes",
      "effort mistake",
      "progress",
    ),
    word(
      "explanation explanations",
      "words that make something clear or give the reason for it",
      "解释；说明",
      "The teacher's {explanation} of the rule, in simple words, was clear. | What is the {explanation} for that strange noise? Why is it happening? | He left without any {explanation} and never told us why.",
      "method knowledge",
    ),
    word(
      "detail details",
      "a small fact or part of something",
      "细节",
      "Tell me every {detail} of your trip! | The map shows the streets in great {detail}. | Read the question carefully: don't miss any important {details}.|methods abilities",
      "method ability",
    ),
    word(
      "summary summaries",
      "a short telling of the main points of something longer",
      "摘要；总结",
      "Write a {summary} of the story in fifty words. | At the end of the news there is a short {summary} of the main stories. | My {summary} of the book is just three sentences long.",
      "method memory",
    ),
    word(
      "process processes",
      "a set of things you do, one after another, to get a result",
      "过程；步骤",
      "Learning a language is a slow {process}. | The {process} of making paper starts with cutting down trees. | Getting a passport is a long {process} with many forms.",
      "memory muscle",
    ),
    word(
      "solution solutions",
      "a way to solve a problem; an answer",
      "解决办法；答案",
      "We need to find a {solution} to the traffic problem. | Is there an easy {solution} to this puzzle? | The best {solution} is to start earlier.",
      "memory weight",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Concentrate* goes with *on*, and *solution* goes with *to*: *concentrate on your work*, *a solution to the problem*. Look at the small word after the gap.",
        "*concentrate* 搭配 *on*，*solution* 搭配 *to*：*concentrate on your work*、*a solution to the problem*。看空格后的小词。",
      ),
      meaning: t(
        "*Memorize* is not *remember*: you *memorize* when you learn something on purpose so well that you can say it without looking. A *summary* gives the main points, and a *detail* is one small fact.",
        "*memorize* 不等于 *remember*：*memorize* 是有意把东西背熟，不看也能说出来。*summary* 讲要点，*detail* 是一个小细节。",
      ),
      spell: t(
        "*Summary* has double m, *process* has double s, and *explanation* drops the i of *explain*: ex · pla · na · tion.",
        "*summary* 的 m 双写，*process* 的 s 双写；*explanation* 去掉了 *explain* 里的 i：ex · pla · na · tion。",
      ),
    },
    notes: `
      memory|never forgetting a birthday;a teacher's smile from the first day at school;a poem without the book|memory is the power to remember, or something you remember; knowledge is what you have learned|memory 是记忆力或回忆；knowledge 是学到的东西|knowledge=knowledge is what you have learned about a subject, not the power to remember or one thing you remember=knowledge 是学到的知识，不是记忆力或某段回忆;mistake=mistake is something done wrong, not something you remember=mistake 是做错的事，不是记得的事|mem · o · ry|from memory · a good memory · happy memories|from memory 是“凭记忆”
      memorize|lines said without the script;twenty words said without looking;a phone number not written down|to memorize is to learn by heart; to concentrate is to think hard about one thing|memorize 是背熟；concentrate 是集中注意力|concentrate/concentrated/concentrating=concentrate means to give all your thinking to one thing, not to learn words so you can say them without looking=concentrate 是全神贯注，不是背熟到不看也能说;explain/explained/explaining=explain means to make something clear to someone, not to learn it by heart=explain 是给别人讲清楚，不是自己背熟|mem · o · rize|memory, y to i, + -ze; British English also writes *memorise*|memory 把 y 变 i 加 -ze；英式也写 *memorise*
      concentrate|thinking hard about a problem;keeping your mind on homework;not hearing the phone ring|to concentrate is to give all your thinking to one thing; to relax is to rest|concentrate 是集中注意力；relax 是放松|relax/relaxing=relax means to rest and stop thinking hard, the opposite of giving all your mind to one thing=relax 是放松休息，正好和全神贯注相反;remember/remembering=remember means to keep something in your mind from before, not to give all your thinking to something now=remember 是记得以前的事，不是此刻全神贯注|con · cen · trate|concentrate on something, with *on*|concentrate on…，用 on
      improvement|writing much better this term;a new library better than the old;an essay made better before handing in|an improvement is a change that makes something better; a mistake makes it worse|improvement 是改进；mistake 是错误|effort/efforts=effort is the hard work you do, not the change that makes something better=effort 是付出的努力，不是让东西变好的改变;mistake/mistakes=mistake is something wrong, the opposite of a change that makes it better=mistake 是错误，正好和改进相反|im · prove · ment|improve + -ment, keeping the e|improve 保留 e 加 -ment
      explanation|a rule in simple words;the reason for a strange noise;why he left|an explanation makes something clear or gives a reason; a method is a way of doing something|explanation 是解释或原因；method 是方法|method=method is a way of doing something, not words that make it clear or give its reason=method 是做事的方法，不是讲清楚或说明原因的话;knowledge=knowledge is what you know, not words that tell someone why=knowledge 是所知道的，不是告诉别人原因的话|ex · pla · na · tion|*explain* has ai, but *explanation* has only a: ex-pla-na-tion|*explain* 有 ai，*explanation* 只有 a
      detail|everything about a trip;streets on a map;reading a question carefully|a detail is a small fact; a method is a way of doing something|detail 是细节；method 是方法|method/methods=a method is a way of doing something, not a small fact about it=method 是做事的方法，不是小事实;ability/abilities=an ability is being able to do something, not a small part of a story or a map=ability 是能力，不是故事或地图的细节|in detail · every detail|*detail* is said *DEE-tail*|*detail* 读作 *DEE-tail*
      summary|a story in fifty words;the end of the news;a book in three sentences|a summary is a short telling of the main points; a memory is something you remember|summary 是总结；memory 是记忆|method=a method is a way of doing something, not a short telling of a story=method 是方法，不是故事的简短概括;memory=a memory is something you remember, not a short text you write=memory 是记忆，不是写出来的简短概括|write a summary · a short summary|double m: *summary*, from *sum*|m 双写：*summary*，来自 *sum*
      process|learning a language;making paper;getting a passport|a process is a set of steps that leads to a result; a memory is something you remember|process 是过程；memory 是记忆|memory=a memory is something you remember, not a set of steps that leads to a result=memory 是记得的事，不是一步步的过程;muscle=a muscle is a part of the body, not steps that lead to a result=muscle 是肌肉，不是一系列步骤|a slow process · the process of|*process* has one c and double s|*process* 有一个 c 和两个 s
      solution|a traffic problem;an easy puzzle;starting earlier|a solution is an answer to a problem; a memory is something you remember|solution 是解决办法；memory 是记忆|memory=a memory is something from the past you remember, not an answer to a problem=memory 是记得的往事，不是解决问题的办法;weight=weight is how heavy something is, not a way to fix a problem=weight 是重量，不是解决问题的办法|a solution to · find a solution|*solution* goes with *to*: a solution *to* the problem|*solution* 后接 *to*：a solution *to* the problem
    `,
  },
});

const schoolPeople = vocabularyTopic({
  id: "b1-words-school-people",
  title: t("People at School", "学校里的人"),
  summary: t(
    "Principals, classmates and tutors; professors, pupils, lecturers and counselors; scholarships, certificates and diplomas; campuses and dormitories.",
    "校长、同学和导师；教授、学生、讲师和辅导员；奖学金、证书和文凭；校园和宿舍。",
  ),
  intro: t(
    "At the end of the year the **principal** handed out each **diploma**, and the **professor** who gave me a **scholarship** came to watch with my **classmates**. These words help you talk about the people and places of school and university.",
    "学年结束时，**principal**（校长）为每个人颁发 **diploma**（毕业证书），给我 **scholarship**（奖学金）的 **professor**（教授）也和 **classmates**（同学们）一起来观礼。这些词帮你谈论学校和大学里的人和地方。",
  ),
  prerequisites: ["b1-words-school-life"],
  words: [
    word(
      "principal principals",
      "the head of a school",
      "校长",
      "The {principal}, who runs our school, gave a speech at the start of the school year. | If you're late three times, you are sent to the {principal}, who is in charge of the whole school. | Our new {principal}, who now runs the whole school, used to be a math teacher.",
      "tutor pupil",
    ),
    word(
      "tutor tutors",
      "a teacher who teaches one student or a small group",
      "家庭教师；导师",
      "My parents pay a {tutor} to teach me chemistry at home. | She works as a math {tutor} on weekends. | My {tutor} comes to our house every Tuesday to give me a private lesson.",
      "principal classmate",
    ),
    word(
      "professor professors",
      "a teacher of the highest rank at a university",
      "教授",
      "{Professor} Lin teaches history at the university. | She became a {professor} of history at the university at forty. | The {professors} at this university are famous scientists.|pupils principals",
      "pupil principal",
      "lecturer",
    ),
    word(
      "pupil pupils",
      "a child at school",
      "小学生；学生",
      "There are thirty {pupils} in each class.|professors principals | The teacher asked each {pupil} to read a page. | She was a quiet {pupil} at primary school, but she worked hard.",
      "professor principal",
    ),
    word(
      "lecturer lecturers",
      "someone who teaches at a university by giving talks",
      "讲师",
      "The {lecturer} spoke for an hour to two hundred students about modern art. | My sister is a {lecturer} in economics at the university, where she teaches big classes. | The {lecturers} put their slides online after each class.|pupils classmates",
      "pupil classmate",
      "professor",
    ),
    word(
      "counselor counselors",
      "someone whose job is to listen to people and give them advice",
      "辅导员；顾问",
      "If you feel worried or sad, the school {counselor} will listen and give you advice. | The {counselor} listened to my worries and helped me choose my subjects. | Our school's {counselors} listen to students and help them with their problems.|principals tutors",
      "principal tutor",
    ),
    word(
      "scholarship scholarships",
      "money given to a good student to pay for their studies",
      "奖学金",
      "She won a {scholarship} to study in London. | Without the {scholarship}, he couldn't pay for university. | The university gives ten {scholarships} every year to pay for good students' studies.|certificates diplomas",
      "certificate diploma",
    ),
    word(
      "certificate certificates",
      "a paper that shows you have done or passed something",
      "证书",
      "You get a {certificate} at the end of the course to show that you finished it. | Here is my swimming {certificate}: it shows I passed the test. | She keeps all her {certificates}, the papers from every course she passed, in a box.|scholarships prizes",
      "scholarship prize",
      "diploma",
    ),
    word(
      "diploma diplomas",
      "a paper you get when you finish school or a course",
      "毕业文凭",
      "He got his high school {diploma} last summer, when he finished school. | She has a {diploma} in nursing. | The students walked up to get their {diplomas} on the last day of school.|scholarships prizes",
      "scholarship prize",
      "certificate",
    ),
    word(
      "campus campuses",
      "the land and buildings of a university or college",
      "校园",
      "The university {campus} has a lake and a sports center. | First-year students must live on the {campus}, inside the university grounds. | Our school has two {campuses} in the city.|dormitories classrooms",
      "dormitory classroom",
    ),
    word(
      "dormitory dormitories",
      "a building where students live and sleep",
      "宿舍",
      "I share a room in the {dormitory} with two other students. | The {dormitories}, where students sleep, are next to the library.|campuses classrooms | Lights go out in the {dormitory} at eleven, and students go to bed.",
      "campus classroom",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Campus* and *dormitory* are both university places, but the *campus* is all the land and buildings, and a *dormitory* is one building where students sleep. Ask whether the sentence means the whole place or the building with beds.",
        "*campus* 和 *dormitory* 都是大学里的地方，但 *campus* 是整片校园和所有建筑，*dormitory* 是学生睡觉的那栋楼。想想句子说的是整个校园，还是有床的那栋楼。",
      ),
      meaning: t(
        "A *scholarship* is not a paper you get for finishing school: that is a *diploma*. A *scholarship* is money given to a good student to pay for study. Check whether the meaning is money or a paper.",
        "*scholarship* 不是毕业时拿到的证书，那是 *diploma*。*scholarship* 是给优秀学生用于学习的钱。看清释义说的是钱，还是一张证书。",
      ),
      spell: t(
        "*Principal*, the head of a school, ends in -pal; *principle* with -ple is a rule or belief. *Counselor* has one l in American English.",
        "表示校长的 *principal* 以 -pal 结尾；以 -ple 结尾的 *principle* 是原则。*counselor* 美式拼写只有一个 l。",
      ),
    },
    notes: `
      principal|the person who runs our school;the person in charge of the whole school;a math teacher who now runs the school|the principal is the head of a school; a tutor teaches one student or a small group|principal 是校长；tutor 是家教或导师|tutor=tutor teaches one student or a small group, not the person who runs a whole school=tutor 教一个或几个学生，不是管理全校的人;pupil=pupil is a child who learns at school, not the head of it=pupil 是上学的孩子，不是学校的负责人|prin · ci · pal|-pal at the end; *principle* with -ple is a rule|结尾是 -pal；以 -ple 结尾的 *principle* 是原则
      tutor|chemistry at home for pay;math on weekends;a private lesson every Tuesday|a tutor teaches one student or a small group; a classmate learns with you|tutor 是单独辅导的老师；classmate 是同学|principal=principal runs a whole school, not someone paid to teach one student at home=principal 管理全校，不是到家里教一个学生的人;classmate=classmate learns in your class, not someone paid to teach you=classmate 和你一起上课，不是付钱请来教你的人|tu · tor|-or at the end; a private tutor · a math tutor|结尾是 -or
      professor|Professor Lin teaching history at the university;a history post at forty;famous scientists at a university|a professor is a top teacher at a university; a principal is the head of a school|professor 是大学教授；principal 是中小学校长|pupil/pupils=pupil is a child learning at school, not a top teacher at a university=pupil 是上学的孩子，不是大学的高级教师;principal/principals=principal is the head of a school for children, not a university teacher=principal 是中小学的校长，不是大学老师|pro · fes · sor|one f and a double s: pro-fes-sor|一个 f、两个 s：pro-fes-sor
      pupil|thirty in each class;each child reading a page;a quiet child at primary school|a pupil is a child at school; a professor is a top university teacher|pupil 是小学生；professor 是大学教授|professor/professors=professor teaches at a university, not a child who learns in a class=professor 是大学里教书的人，不是在班上学习的孩子;principal/principals=principal is the head of a school, not one of the children in it=principal 是校长，不是学校里的孩子|pu · pil|*pupil* is also the black part in the middle of your eye|*pupil* 还可以指“瞳孔”
      lecturer|an hour on modern art to two hundred students;economics classes at the university;slides put online after class|a lecturer teaches at a university by giving talks; a pupil is a child who learns|lecturer 是大学讲师；pupil 是学生|pupil/pupils=pupil is a child who learns, not someone who teaches at a university=pupil 是学习的孩子，不是在大学教书的人;classmate/classmates=classmate learns in the same class, not someone who gives talks to it=classmate 是同班同学，不是给全班讲课的人|lec · tur · er|lecture + -r|lecture 加 -r
      counselor|listening and advice when you feel worried;worries and choosing subjects;students' problems|a counselor listens and gives advice; a tutor teaches a subject|counselor 是倾听并给建议的辅导员；tutor 是教科目的老师|principal/principals=principal runs the whole school, not the person whose job is to listen to your worries=principal 管理全校，不是专门倾听你烦恼的人;tutor/tutors=tutor teaches you a subject, not the person who listens to your worries=tutor 教你某门功课，不是倾听你烦恼的人|coun · sel · or|counselor in American English, counsellor in British English|美式 counselor，英式 counsellor
      scholarship|study in London;paying for university;good students' studies paid every year|a scholarship is money for a good student's study; a diploma is the paper you get at the end|scholarship 是奖学金；diploma 是毕业证书|certificate/certificates=certificate is a paper that shows you passed something, not money to pay for study=certificate 是证明通过的证书，不是付学费的钱;diploma/diplomas=diploma is the paper you get when you finish, not money that pays for study=diploma 是毕业拿到的文凭，不是付学费的钱|schol · ar · ship|sch said like *sk*; win a scholarship|sch 读作 *sk*；win a scholarship
      certificate|a paper at the end of a course;a passed swimming test;papers from every passed course|a certificate shows you have done or passed something; a prize is something you win for being the best|certificate 是证明完成或通过的证书；prize 是赢得的奖品|scholarship/scholarships=scholarship is money for study, not a paper that shows you passed=scholarship 是用于学习的钱，不是证明通过的证书;prize/prizes=prize is something you win for being the best, not a paper that shows you finished or passed=prize 是因为最好而赢得的奖，不是证明完成或通过的纸|cer · tif · i · cate|-ate at the end, said like *it*|结尾 -ate 读作 *it*
      diploma|finishing high school last summer;nursing studies;the last day of school|a diploma is the paper you get when you finish school; a scholarship is money for study|diploma 是毕业文凭；scholarship 是奖学金|scholarship/scholarships=scholarship is money that pays for study, not a paper you get when you finish=scholarship 是付学费的钱，不是毕业时拿到的纸;prize/prizes=prize is won for being the best, not given to every student who finishes=prize 是因为最好才赢得的，不是每个毕业生都有|di · plo · ma|a diploma in a subject, with *in*|a diploma in…，用 in
      campus|a lake and a sports center;living inside the university grounds;two sites in the city|a campus is all the land and buildings of a university; a dormitory is one building to sleep in|campus 是整个校园；dormitory 是一栋宿舍楼|dormitory/dormitories=dormitory is one building where students sleep, not all the land with a lake and sports center=dormitory 是学生睡觉的一栋楼，不是有湖和体育馆的整个校园;classroom/classrooms=classroom is one room for lessons, not all the land and buildings of a university=classroom 是上课的一间教室，不是大学的整片土地和建筑|cam · pus|live on campus, with *on* and often no *the*|live on campus，常不加 the
      dormitory|a room shared with two students;buildings where students sleep;lights out at eleven and bedtime|a dormitory is a building where students sleep; a classroom is where they have lessons|dormitory 是宿舍；classroom 是教室|campus/campuses=campus is the whole university with all its buildings, not the one building where students sleep=campus 是包括所有建筑的整个校园，不是学生睡觉的那栋楼;classroom/classrooms=classroom is where lessons happen, not where students sleep=classroom 是上课的地方，不是睡觉的地方|dor · mi · to · ry|often shortened to *dorm*; y to -ies for more than one|常简称 *dorm*；复数 y 变 -ies
    `,
  },
});

const subjects = vocabularyTopic({
  id: "b1-words-subjects-2",
  title: t("More Subjects", "更多学科"),
  summary: t(
    "Economics, philosophy and psychology; engineering and politics; geometry and calligraphy; ballet and gymnastics.",
    "经济学、哲学和心理学；工程和政治；几何和书法；芭蕾和体操。",
  ),
  intro: t(
    "In **geometry** we draw shapes, in **calligraphy** we write with a brush, and in **psychology** we ask why people act as they do; my sister does **ballet** and **gymnastics** after school. These words help you name school and university subjects and say what each one studies.",
    "在 **geometry**（几何）课上我们画图形，在 **calligraphy**（书法）课上我们用毛笔写字，在 **psychology**（心理学）课上我们探究人为什么这样做；我妹妹放学后练 **ballet**（芭蕾）和 **gymnastics**（体操）。这些词帮你说出中学和大学的科目，以及每门学什么。",
  ),
  prerequisites: ["a1-words-school-subjects"],
  words: [
    word(
      "economics",
      "the study of how money, work and trade work in a country",
      "经济学",
      "In {economics}, we learn why prices go up and down. | He studied {economics} and now works at a bank. | The {economics} teacher talked about jobs, prices and money.",
      "politics law",
    ),
    word(
      "philosophy",
      "the study of big questions about life, truth and how we should live",
      "哲学",
      "In {philosophy} class, we discussed what makes a good life. | Confucius, whose ideas about how to live a good life are still taught, is one of the most famous names in Chinese {philosophy}. | She loves {philosophy} because she likes asking big questions about life and truth.",
      "psychology literature",
    ),
    word(
      "psychology",
      "the study of the mind and why people behave as they do",
      "心理学",
      "She studied {psychology} because she wanted to understand how the mind works and why people behave as they do. | In {psychology}, we learned how memory and dreams affect the way people behave. | My cousin teaches child {psychology}: she studies how children's minds grow.",
      "philosophy biology",
    ),
    word(
      "engineering",
      "the work of designing and building machines, roads and bridges",
      "工程",
      "He studied {engineering} and now builds bridges. | Computer {engineering}, where students design and build machines, is a popular subject at our university. | She wants to work in {engineering} because she loves designing machines.",
      "physics economics",
    ),
    word(
      "politics",
      "the activities of governments and of the people who want to be in power",
      "政治",
      "He went into {politics} and became mayor of the city. | Young people should be interested in {politics}, because the people in government change their lives. | {Politics} is about who is in power and how they run the country.",
      "law economics",
    ),
    word(
      "geometry",
      "the part of mathematics about shapes, lines and angles",
      "几何",
      "In {geometry} we learn about circles, triangles and angles. | A square has four equal sides: that's one of the first things you learn in {geometry}. | I'm good at numbers, but {geometry} is hard because I can't picture the shapes.",
      "psychology economics",
    ),
    word(
      "calligraphy",
      "the art of beautiful writing with a brush or a special pen",
      "书法",
      "In {calligraphy} class we write Chinese characters with a brush. | My grandmother practices {calligraphy} every morning with ink and paper. | Good {calligraphy} takes years to learn because every line must be just right.",
      "politics engineering",
    ),
    word(
      "ballet",
      "a kind of dance that tells a story with music, often danced on the toes",
      "芭蕾舞",
      "She has danced {ballet} since she was four, and she can stand on her toes. | We went to see the {ballet} Swan Lake at the theater. | In {ballet} class, we learn to move beautifully to music.",
      "psychology politics",
    ),
    word(
      "gymnastics",
      "a sport of jumping, turning and balancing, often on bars, rings or mats",
      "体操",
      "In {gymnastics} you need strong arms to hold yourself up on the bars. | She won a gold medal in {gymnastics} at the Olympics. | We do {gymnastics} on soft mats in the school hall.",
      "economics philosophy",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Philosophy* and *psychology* are both about people\'s minds, but *philosophy* asks big questions about life and truth, and *psychology* studies how the mind works and why people behave as they do. Look for "big questions" or "why people behave".',
        "*philosophy* 和 *psychology* 都和人的思想有关，但 *philosophy* 探讨人生、真理等大问题，*psychology* 研究心智如何运作、人为什么这样做。留意 “big questions” 或 “why people behave”。",
      ),
      meaning: t(
        "*Economics* is the study of money and trade, but *politics* is about governments and power. *Geometry* is the part of mathematics about shapes, and *calligraphy* is the art of beautiful writing.",
        "*economics* 研究金钱和贸易，*politics* 是关于政府和权力的。*geometry* 是研究图形的数学，*calligraphy* 是写漂亮字的艺术。",
      ),
      spell: t(
        "*Psychology* starts with a silent p, *ballet* ends with a silent t, and *politics*, *economics* and *gymnastics* end in -s but take a singular verb: gymnastics **is** hard.",
        "*psychology* 开头的 p 不发音，*ballet* 结尾的 t 不发音；*politics*、*economics*、*gymnastics* 以 -s 结尾，却用单数动词：gymnastics **is** hard。",
      ),
    },
    notes: `
      economics|prices going up and down;work at a bank;jobs, prices and money|economics studies money, work and trade; politics is about governments and power|economics 研究金钱、工作和贸易；politics 关乎政府和权力|politics=politics is about governments and power, not why prices change=politics 关乎政府和权力，不是价格为何变化;law=law is the rules of a country, not how money and trade work=law 是国家的法规，不是金钱和贸易怎样运作|ec · o · nom · ics|*economy* is a country's money system; *economics* is the subject|*economy* 是经济；*economics* 是经济学
      philosophy|what makes a good life;Confucius and his ideas about how to live;big questions about life and truth|philosophy asks big questions about life and truth; psychology studies how the mind works|philosophy 探讨人生与真理；psychology 研究心智运作|psychology=psychology is the study of how the mind works and why people behave, not big questions about truth and a good life=psychology 研究心智和行为，不是真理和美好人生这类大问题;literature=literature is books, plays and poems, not questions about how we should live=literature 是书、戏剧和诗歌，不是探讨该怎样生活|phi · los · o · phy|ph said like f, twice|两个 ph 都读作 f
      psychology|how the mind works and why people behave;memory and dreams and the way people behave;how children's minds grow|psychology studies the mind and behavior; philosophy asks big questions about life|psychology 研究心智和行为；philosophy 探讨人生大问题|philosophy=philosophy asks big questions about life and truth, not how the mind works=philosophy 探讨人生和真理，不是心智怎样运作;biology=biology is the study of living bodies and plants, not why people behave as they do=biology 研究生物的身体和植物，不是人为什么这样做|psy · chol · o · gy|a silent p, and ch said like *k*|p 不发音，ch 读作 *k*
      engineering|building bridges;designing and building machines;a love of designing machines|engineering is designing and building machines and roads; physics studies forces and energy|engineering 是设计建造；physics 研究力和能量|physics=physics is studying energy, light and forces, not designing and building machines and bridges=physics 研究能量、光和力，不是设计建造机器和桥梁;economics=economics is about money and trade, not building machines=economics 关乎金钱和贸易，不是建造机器|en · gi · neer · ing|engineer + -ing, with double e|engineer 加 -ing，ee 双写
      politics|becoming mayor of the city;the people in government;who is in power and how the country is run|politics is about governments and power; economics is about money and trade|politics 关乎政府和权力；economics 关乎金钱和贸易|law=law is the rules of a country, not who is in power and how they win it=law 是国家的规则，不是谁掌权、怎样得到权力;economics=economics is about money, prices and trade, not who runs the country=economics 关乎金钱、价格和贸易，不是谁治理国家|pol · i · tics|ends in -s but takes a singular verb: politics is…|以 -s 结尾却用单数动词
      geometry|circles, triangles and angles;a square's four sides;picturing shapes|geometry is the mathematics of shapes; psychology is the study of the mind|geometry 是几何；psychology 是心理学|psychology=psychology studies the mind and why people behave as they do, not shapes and angles=psychology 研究心智和行为，不研究形状和角;economics=economics is the study of money and trade, not of squares and circles=economics 研究金钱和贸易，不研究正方形和圆|learn geometry · a geometry class|*geo* means the earth and *metry* means measuring: ge · om · e · try|*geo* 指大地，*metry* 指测量：ge · om · e · try
      calligraphy|Chinese characters with a brush;ink and paper every morning;every line just right|calligraphy is the art of beautiful writing; engineering is building machines, roads and bridges|calligraphy 是书法；engineering 是工程|politics=politics is about governments and power, not writing with a brush=politics 是政治，不是用毛笔写字;engineering=engineering is about building machines and bridges, not beautiful writing with ink=engineering 是工程，不是用墨写漂亮的字|practice calligraphy · Chinese calligraphy|*calli* means beautiful and *graphy* means writing, with double l|*calli* 意为美，*graphy* 意为书写；l 双写
      ballet|standing on her toes;Swan Lake;moving to music|ballet is a kind of dance; psychology is the study of the mind|ballet 是芭蕾舞；psychology 是心理学|psychology=psychology is the study of the mind, not something you dance on your toes=psychology 是心理学，不能踮着脚跳;politics=politics is about governments and power, not a dance you watch at a theater=politics 是政治，不是剧院里看的舞蹈|ballet class · a ballet dancer|the t is silent: *ballet* is said *BAL-ay*|t 不发音：*ballet* 读作 *BAL-ay*
      gymnastics|holding yourself up on the bars;a gold medal at the Olympics;soft mats in the hall|gymnastics is a sport of jumping and balancing; philosophy asks big questions about life|gymnastics 是体操；philosophy 是哲学|economics=economics is the study of money and trade, which needs no strong arms or soft mats=economics 研究经济，用不着有力的手臂或软垫;philosophy=philosophy asks big questions about life, and nobody wins a gold medal in it at the Olympics=philosophy 是哲学，奥运会上没有哲学金牌|do gymnastics · a gymnastics team|*gymnastics* ends in -s but is one sport: gymnastics **is** hard|*gymnastics* 以 -s 结尾，却是一项运动：gymnastics **is** hard
    `,
  },
});

const qualities = vocabularyTopic({
  id: "b1-words-qualities",
  title: t("Qualities", "品质"),
  summary: t(
    "Intelligent, talented and confident; independent and thoughtful; neat, eager, capable and frank.",
    "聪明、有天赋和自信；独立和体贴；整洁、热切、能干和坦率。",
  ),
  intro: t(
    "My best friend is **intelligent**, **confident** and **eager** to learn; she is **capable** of doing hard things on her own, and she is **frank** with me when I make a mistake. These words help you describe people's good qualities.",
    "我最好的朋友 **intelligent**（聪明）、**confident**（自信），**eager**（渴望）学习；她 **capable**（能够）独自做难事，我犯错时她会 **frank**（坦率）地告诉我。这些词帮你描述人的好品质。",
  ),
  prerequisites: ["a1-words-describing-people"],
  words: [
    word(
      "intelligent",
      "able to learn and understand things quickly",
      "聪明的",
      "Dolphins are very {intelligent} animals that learn new tricks quickly. | She's {intelligent} and learns quickly, but she doesn't always work hard. | He asked some very {intelligent} questions that showed he understood the lesson quickly.",
      "creative confident",
      "clever wise",
    ),
    word(
      "talented",
      "having a natural ability to do something well",
      "有天赋的",
      "He's a very {talented} singer, born with a wonderful voice. | The school only takes {talented} young dancers who were born to dance. | She's {talented} at drawing: her pictures look real.",
      "confident brave",
      "talent",
    ),
    word(
      "confident",
      "sure that you can do something well",
      "自信的",
      "After a lot of practice, I felt {confident} before the exam. | She's a {confident} speaker. She isn't afraid of big groups. | Be {confident}! You know the answers.",
      "responsible thoughtful",
    ),
    word(
      "independent",
      "able to do things without help from other people",
      "独立的",
      "At eighteen, many young people want to be {independent} from their parents. | She's very {independent}: she cooks, cleans and pays her own bills without anyone's help. | The country became {independent} in 1960.",
      "confident responsible",
    ),
    word(
      "thoughtful",
      "kind and always thinking of what other people need",
      "体贴的",
      "It was very {thoughtful} of you to bring me flowers. | He's a {thoughtful} son. He calls his mother every day. | Thank you for the {thoughtful} gift: you knew exactly what I needed.",
      "creative confident",
    ),
    word(
      "neat neater neatest",
      "tidy and in good order",
      "整洁的",
      "Her room is always {neat}: everything is in its place. | Write your answers in {neat} handwriting so the teacher can read them. | He keeps his desk clean and {neat}.",
      "talented confident",
    ),
    word(
      "eager",
      "wanting very much to do something",
      "渴望的；热切的",
      "The children were {eager} to open their presents. | She is {eager} to learn and always asks questions. | Fans waited outside, {eager} to see the singer.",
      "talented thoughtful",
    ),
    word(
      "capable",
      "able to do something well",
      "有能力的；能干的",
      "She is {capable} of running ten kilometers. | My little brother is {capable} of reading books on his own now. | Is this old computer {capable} of playing the game?",
      "intelligent talented",
    ),
    word(
      "frank",
      "honest and saying what you really think",
      "坦率的；直言的",
      "To be {frank}, I didn't like the film. | She gave me her {frank} opinion: my essay was too long. | Thank you for being so {frank} with me.",
      "independent talented",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        "*Capable* goes with *of*, *eager* goes with *to*, and *confident* often goes with *about*. Look at the small word after the gap.",
        "*capable* 搭配 *of*，*eager* 搭配 *to*，*confident* 常搭配 *about*。看空格后的小词。",
      ),
      meaning: t(
        "*Intelligent* means clever, *talented* means very good at one thing, and *capable* means able to do something well. *Frank* means saying what you really think, and *neat* means tidy.",
        "*intelligent* 是聪明，*talented* 是在某方面很有天赋，*capable* 是有能力做好。*frank* 是说真心话，*neat* 是整洁。",
      ),
      spell: t(
        "*Independent* ends in -ent, not -ant; *intelligent* has double l; *capable* ends in -able.",
        "*independent* 以 -ent 结尾，不是 -ant；*intelligent* 的 l 双写；*capable* 以 -able 结尾。",
      ),
    },
    notes: `
      intelligent|dolphins learning tricks quickly;learning quickly without always working hard;questions showing quick understanding|intelligent means able to learn and understand quickly; creative means good at new ideas|intelligent 是聪明、理解快；creative 是有创造力|creative=creative means good at making new things, not quick at learning and understanding=creative 是擅长创造，不是学得快、理解快;confident=confident means sure of yourself, not quick at understanding=confident 是自信的，不是理解得快|in · tel · li · gent|double l, and -ent at the end|双写 l，结尾是 -ent
      talented|a singer born with a wonderful voice;young dancers born to dance;pictures that look real|talented means having a natural ability; confident means sure of yourself|talented 是有天赋的；confident 是自信的|confident=confident means feeling sure, not having a natural ability=confident 是感到有把握，不是有天赋;brave=brave means not afraid of danger, not born with a skill=brave 是勇敢的，不是生来有某种本领|tal · ent · ed|talent + -ed; talented at or in something|talent 加 -ed
      confident|practice before an exam;a speaker not afraid of big groups;knowing the answers|confident means sure you can do something well; responsible means able to be trusted|confident 是自信的；responsible 是负责任的|responsible=responsible means you can be trusted to do your job, not that you feel sure of yourself=responsible 是可靠、尽责，不是对自己有信心;thoughtful=thoughtful means thinking of what others need, not feeling sure of yourself=thoughtful 是体贴别人，不是对自己有信心|con · fi · dent|-ent at the end; *confidence* is the noun|结尾 -ent；名词是 *confidence*
      independent|eighteen-year-olds and their parents;cooking, cleaning and paying bills without help;a country in 1960|independent means doing things without help; responsible means able to be trusted|independent 是独立的；responsible 是负责任的|confident=confident means sure you can do something, not doing things without help=confident 是有信心，不是不靠别人;responsible=responsible means you can be trusted, not that you do everything without help=responsible 是靠得住，不是凡事不靠别人|in · de · pend · ent|independent of or from something; -ent at the end|independent of/from；结尾 -ent
      thoughtful|flowers you brought;a son who calls his mother every day;a gift that was exactly what I needed|thoughtful means kind and thinking of others; creative means full of new ideas|thoughtful 是体贴的；creative 是有创造力的|creative=creative means good at new ideas, not thinking of what other people need=creative 是有创意，不是想到别人需要什么;confident=confident means sure of yourself, not thinking of others=confident 是自信，不是体贴别人|thought · ful|thought + -ful, one l|thought 加 -ful，只有一个 l
      neat|everything in its place;handwriting a teacher can read;a clean desk|neat means tidy; talented means very good at something|neat 是整洁的；talented 是有天赋的|talented=talented means very good at something, which a room or a desk cannot be=talented 是有天赋，房间和桌子谈不上;confident=confident means sure of yourself, not tidy=confident 是自信的，不是整洁的|neat handwriting · clean and neat|*neat* has ea, like *eat*|*neat* 里是 ea，和 *eat* 一样
      eager|opening presents;always asking questions;fans waiting outside|eager means wanting very much to do something; talented means good at something|eager 是渴望的；talented 是有天赋的|talented=talented means good at something, and it is not followed by *to* like this=talented 是有天赋，不这样后接 *to*;thoughtful=thoughtful means kind and thinking of others, not wanting very much to do something=thoughtful 是体贴的，不是渴望做某事|eager to learn · eager to see|*eager* ends in -er but is not a person: it means keen|*eager* 以 -er 结尾，但不是指人，意为渴望的
      capable|running ten kilometers;a brother reading on his own;an old computer and a game|capable means able to do something, and it goes with *of*; talented means very good at something|capable 是有能力的，后接 *of*；talented 是有天赋的|intelligent=intelligent means clever, and it is not followed by *of* and an -ing word=intelligent 是聪明的，后面不接 *of* 加 -ing;talented=talented means very good at something, but it does not go with *of* like this=talented 是有天赋的，不和 *of* 这样连用|capable of · capable of doing|*capable* goes with *of*: capable *of* running|*capable* 后接 *of*：capable *of* running
      frank|not liking a film;an essay too long;thanks for honesty|frank means saying what you really think; independent means not needing others|frank 是坦率的；independent 是独立的|independent=independent means not needing help from others, not saying what you really think=independent 是独立的，不是说真心话;talented=talented means very good at something, and an opinion cannot be talented=talented 是有天赋的，意见谈不上有天赋|to be frank · a frank opinion|*to be frank* starts a sentence that may not be nice to hear|*to be frank* 后面常是不太好听的真话
    `,
  },
});

const studySkills = vocabularyTopic({
  id: "b1-words-study-skills",
  title: t("Study Skills", "学习技能"),
  summary: t(
    "Enrolling; defining, underlining and summarizing; outlines and highlighting; repeating, correcting, copying and submitting; notes and instructions.",
    "注册；定义、画线和概括；提纲和用荧光笔标出；重复、改正、抄写和提交；笔记和说明。",
  ),
  intro: t(
    "Good students **highlight** key words, take **notes**, write an **outline**, **summarize** each chapter and **correct** their work before they **submit** it. These words help you talk about the skills that make studying easier.",
    "好学生会 **highlight**（标出）关键词、做 **notes**（笔记）、写 **outline**（提纲）、**summarize**（概括）每一章，并在 **submit**（提交）作业前 **correct**（改正）错误。这些词帮你谈论让学习更轻松的技巧。",
  ),
  prerequisites: ["b1-words-school-life"],
  words: [
    word(
      "enroll enrolls enrolled enrolling",
      "to put your name on the list for a course or a school",
      "注册；入学",
      "I've {enrolled} in a French class for beginners.|submitted copied | You can {enroll} on the course online before September and get a place. | Over 2,000 students {enroll} at the college every year and put their names on its lists.",
      "submit copy",
    ),
    word(
      "define defines defined defining",
      "to say exactly what a word means",
      "定义；解释",
      "Can you {define} the word 'education' and say exactly what it means? | The dictionary {defines} 'campus' as the land and buildings of a university.|underlines summarizes | First, {define} exactly what the problem is; then look for an answer.",
      "underline summarize",
    ),
    word(
      "underline underlines underlined underlining",
      "to draw a line under a word",
      "在……下面画线",
      "{Underline} the verbs in each sentence with your pencil. | She {underlined} the important words in red.|defined summarized | I always {underline} new words with a pencil line when I read.",
      "define summarize",
      "highlight",
    ),
    word(
      "summarize summarizes summarized summarizing",
      "to give the main points of something in a few words",
      "总结；概括",
      "{Summarize} the story in three sentences. | Can you {summarize} what the teacher said in a few words, just the main points? | The last paragraph {summarizes} the main ideas.|defines copies",
      "define copy",
    ),
    word(
      "outline outlines",
      "a short plan of the main points of a piece of writing",
      "提纲；大纲",
      "Before you start your essay, write an {outline} with your main points in order. | Here is an {outline} of the course: twelve units in two terms. | My {outline} is just a list of three points: the beginning, the middle and the end.",
      "instruction essay",
      "note",
    ),
    word(
      "highlight highlights highlighted highlighting",
      "to mark words with a bright color so they are easy to see; to show that something is important",
      "用荧光笔标出；突出",
      "{Highlight} the key words in yellow. | The report {highlights} the problems with the school's food.|defines copies | She {highlighted} every new word in the text in bright green.|defined copied",
      "define copy",
      "underline",
    ),
    word(
      "repeat repeats repeated repeating",
      "to say or do something again",
      "重复",
      "Could you {repeat} that, please? I didn't hear you. | Listen and {repeat} after me. | He had to {repeat} the year because he failed his exams.|copy correct",
      "copy correct",
    ),
    word(
      "correct corrects corrected correcting",
      "to make something right; to mark the mistakes in a piece of work",
      "改正；批改",
      "The teacher {corrected} my spelling mistakes with a red pen, so now they are right.|copied repeated | Please {correct} me if I say something wrong. | Read your essay again and {correct} any mistakes so they are right.",
      "copy repeat",
    ),
    word(
      "copy copies copied copying",
      "to write or make something exactly the same as another thing",
      "抄写；复制",
      "{Copy} the new words into your notebook. | He {copied} his friend's homework word for word, and the teacher saw it.|corrected repeated | Can you make three {copies} of this page?|outlines notes",
      "correct repeat",
    ),
    word(
      "submit submits submitted submitting",
      "to give your work to someone to check",
      "提交",
      "Please {submit} your essays to me by Friday so I can check them. | I {submitted} my application online, and now I'm waiting for an answer.|copied repeated | All work must be {submitted} to the teacher before the deadline.|copied repeated",
      "copy repeat",
    ),
    word(
      "note notes",
      "a few words you write down to help you remember",
      "笔记；便条",
      "Take {notes} during the lesson.|certificates deadlines | I left a {note} on the fridge for my mom. | Can I borrow your {notes} from yesterday's class?|certificates deadlines",
      "certificate deadline",
      "outline",
    ),
    word(
      "instruction instructions",
      "words that tell you how to do something",
      "说明；指示",
      "Read the {instructions} that tell you how to use the machine before you turn it on.|notes outlines | Follow the teacher's {instructions} and do exactly what she says.|notes outlines | The {instructions} that tell you how to build the shelf are in English and Chinese.|notes outlines",
      "note outline",
    ),
  ],
  teaching: {
    watchOut: {
      complete: t(
        '*Underline* and *highlight* both mark words so you can find them, but you *underline* with a line under the word, and you *highlight* by coloring over it. Look for "line", "pen" or "pencil", or for a bright color.',
        "*underline* 和 *highlight* 都是给词做标记，但 *underline* 是在词下面画线，*highlight* 是用颜色涂在词上。留意 “line”“pen”“pencil”，还是鲜艳的颜色。",
      ),
      meaning: t(
        "*Summarize* and *define* are both short explanations, but you *summarize* a text by giving its main points, and you *define* a word by saying exactly what it means. Check whether the meaning is about main points or one word.",
        "*summarize* 和 *define* 都是简短的说明，但 *summarize* 是概括一段文字的要点，*define* 是准确说明一个词的意思。看清释义说的是要点，还是一个词。",
      ),
      spell: t(
        "*Submit* doubles the t in *submitted* and *submitting*, and *enroll* has a double l in American English but often one in British *enrol*.",
        "*submit* 在 *submitted*、*submitting* 中双写 t；*enroll* 美式双写 l，英式常写作 *enrol*。",
      ),
    },
    notes: `
      enroll|a French class for beginners;a place on the course before September;names on the college's lists|to enroll is to put your name on the list for a course; to submit is to hand in work|enroll 是报名注册；submit 是提交作业|submit/submitted=submit means to hand in finished work, not to put your name on the list for a course=submit 是交上完成的作业，不是报名参加课程;copy/copied=copy means to write the same thing again, not to join a course=copy 是照抄，不是报名入学|en · roll|enroll in or on a course; enroll at a school|enroll in/on a course；enroll at a school
      define|the exact meaning of 'education';'campus' in a dictionary;exactly what the problem is|to define is to say exactly what a word or problem is; to summarize is to give the main points|define 是下定义；summarize 是概括要点|underline/underlines=underline means to draw a line under a word, not to say what it means=underline 是在词下画线，不是说明意思;summarize/summarizes=summarize means to give the main points of a text, not the exact meaning of one word=summarize 是概括一段话的要点，不是一个词的确切意思|de · fine|the noun is *definition*|名词是 *definition*
      underline|verbs marked with a pencil;important words in red;new words marked with a pencil line|to underline is to draw a line under a word; to define is to say what it means|underline 是画线；define 是下定义|define/defined=define means to say what a word means, not to draw a line under it=define 是说明词义，不是在下面画线;summarize/summarized=summarize means to give the main points, not to draw lines under words=summarize 是概括要点，不是在词下画线|un · der · line|under + line, one word|under 加 line，写成一个词
      summarize|a story in three sentences;the teacher's main points in a few words;the main ideas in the last paragraph|to summarize is to give the main points in a few words; to copy is to write all of it again|summarize 是概括；copy 是照抄|define/defines=define means to say exactly what one word means, not to give the main points of a whole text=define 是说明一个词的意思，不是概括整段内容;copy/copies=copy means to write every word again, not to give the main points in a few words=copy 是一字不差地照抄，不是用几句话概括|sum · ma · rize|double m: summary + -ize, y dropped|双写 m：summary 去 y 加 -ize
      outline|main points in order before an essay;twelve units of a course in two terms;a list of three points|an outline is a short plan of the main points; an essay is the whole finished piece|outline 是要点提纲；essay 是完整的文章|instruction=instruction tells you how to do something, not a plan of the main points of your writing=instruction 告诉你怎样做，不是写作要点的提纲;essay=essay is the whole finished writing, not the short plan before it=essay 是完整的文章，不是写之前的简短提纲|out · line|out + line; an outline of something|out 加 line；an outline of…
      highlight|key words in yellow;problems with school food in a report;new words in bright green|to highlight is to color words to make them stand out or to show something is important; to copy is to write it again|highlight 是用颜色标出或强调；copy 是照抄|define/defines/defined=define means to say what a word means, not to color it or show it is important=define 是说明词义，不是涂色或强调;copy/copies/copied=copy means to write something again, not to mark it so it stands out=copy 是照抄，不是标出使之醒目|high · light|gh is silent: *HY-lite*|gh 不发音：*HY-lite*
      repeat|something not heard the first time;the teacher's words said back;a school year done again after failing|to repeat is to say or do again; to correct is to make something right|repeat 是重复；correct 是改正|copy=copy means to write down the same words, not to say or do something again=copy 是把字照抄下来，不是再说或再做一遍;correct=correct means to make something right, not to do it again the same way=correct 是改对，不是照原样再做一遍|re · peat|repeat after me · repeat a year|repeat after me 是“跟我读”
      correct|spelling made right with a red pen;something said wrong;mistakes in an essay made right|to correct is to make something right; to repeat is to do it again|correct 是改正；repeat 是重复|copy/copied=copy means to write something again the same way, not to make the mistakes right=copy 是照样再写，不是把错改对;repeat/repeated=repeat means to say or do something again, not to make it right=repeat 是再做一遍，不是改对|cor · rect|double r; *correct* is also an adjective meaning right|双写 r；*correct* 也可作形容词“正确的”
      copy|new words into a notebook;a friend's homework word for word;three pages made the same|to copy is to make something exactly the same; to correct is to make it right|copy 是照抄、复制；correct 是改正|correct/corrected=correct means to make something right, not to write it exactly the same=correct 是改对，不是一模一样地照写;repeat/repeated=repeat means to say again, not to write down someone else's work=repeat 是再说一遍，不是抄别人的作业;outline/outlines=outline is a short plan of main points, not a page made exactly the same=outline 是要点提纲，不是一模一样的复印件;note/notes=note is a few words you write to remember, not a page made exactly the same=note 是为记住而写下的几个字，不是复印件|cop · y|copy, copies, copied: y to i|copy → copies → copied，y 变 i
      submit|essays handed to the teacher by Friday;an application waiting for an answer;work handed to the teacher before the deadline|to submit is to hand in your work to be checked; to copy is to write the same again|submit 是提交；copy 是抄写|copy/copied=copy means to write something exactly the same, not to hand it in to be checked=copy 是照抄，不是交上去检查;repeat/repeated=repeat means to say or do again, not to give your work to someone=repeat 是再做一遍，不是把作业交给别人|sub · mit|submitted, submitting with double t|submitted、submitting 双写 t
      note|words written during the lesson;a message on the fridge for mom;yesterday's class written down|a note is a few words you write to remember; an instruction tells you what to do|note 是笔记、便条；instruction 是指示|certificate/certificates=certificate is an official paper that shows you passed, not words you write to remember=certificate 是证明通过的正式证书，不是为记住而写的字;deadline/deadlines=deadline is the last day to finish work, not words you write down=deadline 是完成作业的最后一天，不是写下的字|note|take notes · leave a note|take notes 是“记笔记”
      instruction|how to use a machine before turning it on;doing exactly what the teacher says;how to build a shelf in two languages|instructions tell you how to do something; notes are what you write to remember|instruction 是操作说明或指示；note 是自己写的笔记|note/notes=note is what you write to help you remember, not words that tell you how to do something=note 是帮自己记住的字，不是告诉你怎么做的说明;outline/outlines=outline is a short plan of main points, not words that tell you what to do=outline 是要点提纲，不是指示你做什么|in · struc · tion|usually plural: follow the instructions|常用复数：follow the instructions
    `,
  },
});

// The present perfect or the past simple.

/**
 * StateVerb is a verb of a state or a habit with a subject: its present form, its past, its present perfect (with
 * has or have), the rest of the sentence, a point with since and a finished time in the past.
 */
type StateVerb = readonly [string, string, string, string, string, string, string, string];

/** stateVerbs are subject, base, present, past, present perfect, rest, since and a finished past time. */
const handStateVerbs: readonly StateVerb[] = [
  ["My aunt", "live", "lives", "lived", "has lived", "in Paris", "since 2019", "in 2015"],
  ["I", "know", "know", "knew", "have known", "Anna", "since we were five", "when we were at primary school"],
  ["We", "have", "have", "had", "have had", "this car", "since last summer", "in 2018"],
  ["Tom", "work", "works", "worked", "has worked", "at the hospital", "since March", "two years ago"],
  ["She", "be", "is", "was", "has been", "a teacher", "since 2015", "in 2010"],
  ["They", "study", "study", "studied", "have studied", "Japanese", "since last September", "last year"],
  ["My brother", "play", "plays", "played", "has played", "the piano", "since he was six", "when he was a child"],
  ["Mr. Wang", "teach", "teaches", "taught", "has taught", "at this school", "since 2012", "from 2005 to 2010"],
  ["I", "want", "want", "wanted", "have wanted", "a dog", "since I was little", "when I was little"],
  ["My grandpa", "wear", "wears", "wore", "has worn", "glasses", "since he was forty", "ten years ago"],
  ["We", "keep", "keep", "kept", "have kept", "chickens", "since last spring", "when we lived on a farm"],
  ["Lily", "collect", "collects", "collected", "has collected", "stamps", "since she was eight", "in 2016"],
  ["They", "be", "are", "were", "have been", "friends", "since primary school", "when they were at primary school"],
  ["I", "sing", "sing", "sang", "have sung", "in the school choir", "since Grade 3", "when I was in Grade 3"],
  ["Our dog", "sleep", "sleeps", "slept", "has slept", "in the kitchen", "since he was a puppy", "last night"],
  ["My parents", "run", "run", "ran", "have run", "a small shop", "since 2010", "in the 1990s"],
];

/** stateSubjects are a subject and whether its present takes -s. */
const stateSubjects: readonly (readonly [string, boolean])[] = [
  ["My uncle", true],
  ["I", false],
  ["We", false],
  ["Anna", true],
  ["They", false],
  ["Our neighbor", true],
  ["My cousins", false],
];

/** stateActs are a state or a habit: base, present with -s, past, participle and the rest of the sentence. */
const stateActs: readonly (readonly [string, string, string, string, string])[] = [
  ["live", "lives", "lived", "lived", "in this town"],
  ["work", "works", "worked", "worked", "at the bank"],
  ["play", "plays", "played", "played", "the violin"],
  ["know", "knows", "knew", "known", "the Smiths"],
  ["have", "has", "had", "had", "a cat"],
  ["teach", "teaches", "taught", "taught", "English"],
  ["study", "studies", "studied", "studied", "French"],
  ["own", "owns", "owned", "owned", "a bike"],
  ["keep", "keeps", "kept", "kept", "a diary"],
  ["sing", "sings", "sang", "sung", "in a band"],
  ["drive", "drives", "drove", "driven", "a taxi"],
];

/** stateTimes are a point with since and a finished time in the past. */
const stateTimes: readonly (readonly [string, string])[] = [
  ["since 2018", "in 2014"],
  ["since last summer", "two years ago"],
  ["since January", "last year"],
  ["since 2020", "in the 1990s"],
];

/** stateVerbs are the hand-written verbs and one for every subject and act, with a pair of times. */
const stateVerbs: readonly StateVerb[] = [
  ...handStateVerbs,
  ...everyTriple(stateSubjects, stateActs, stateTimes).map(
    ([[subject, s], [base, third, past, participle, rest], [since, ago]]): StateVerb => [
      subject,
      base,
      s ? third : base,
      past,
      `${s ? "has" : "have"} ${participle}`,
      rest,
      since,
      ago,
    ],
  ),
];

/** firstTimes are a subject, the base, the past and the participle of a verb, and its object. */
const firstTimes: readonly (readonly [string, string, string, string, string])[] = [
  ["I", "eat", "ate", "eaten", "sushi"],
  ["We", "see", "saw", "seen", "snow"],
  ["I", "fly", "flew", "flown", "in a plane"],
  ["They", "ride", "rode", "ridden", "a horse"],
  ["We", "visit", "visited", "visited", "Beijing"],
  ["I", "meet", "met", "met", "a famous singer"],
  ["They", "win", "won", "won", "a prize"],
  ["I", "give", "gave", "given", "a presentation in English"],
];

const haveOf = (subject: string) => (["I", "We", "They", "My parents"].includes(subject) ? "have" : "has");

const ppChoiceBank: readonly ChoiceItem[] = interleave([
  stateVerbs.map(
    ([subject, , present, past, perfect, rest, since]): ChoiceItem => [`${subject} ___ ${rest} ${since}.`, perfect, [present, past]],
  ),
  stateVerbs.map(
    ([subject, , present, past, perfect, rest, , ago]): ChoiceItem => [`${subject} ___ ${rest} ${ago}.`, past, [perfect, present]],
  ),
  [
    ...firstTimes.map(
      ([subject, base, past, participle, object]): ChoiceItem => [
        `This is the first time ${subject === "I" ? "I" : subject.toLowerCase()} ___ ${object}.`,
        `${haveOf(subject)} ${participle}`,
        [past, base],
      ],
    ),
    ...firstTimes.map(
      ([subject, base, past, participle, object]): ChoiceItem => [
        `${subject} ___ ${object} for the first time last week.`,
        past,
        [`${haveOf(subject)} ${participle}`, base],
      ],
    ),
  ],
]);

const short: Readonly<Record<string, string>> = { I: "I've", We: "We've", They: "They've", She: "She's" };

/** perfectStart is the subject and have or has, with the short form allowed for a pronoun. */
function perfectStart(subject: string, have: string): string {
  const contracted = short[subject];
  return contracted ? `[${subject} ${have}|${contracted}]` : `${subject} ${have}`;
}

const ppTypedBank: readonly TypedItem[] = interleave([
  stateVerbs.map(([subject, base, present, , perfect, rest, since]): TypedItem => {
    const [have, participle] = perfect.split(" ") as [string, string];
    return {
      shown: `${subject} / ${base} / ${rest} / ${since}`,
      accepted: [`${perfectStart(subject, have)} ${participle} ${rest} ${since}.`],
      canonical: `${subject} ${perfect} ${rest} ${since}.`,
      wrong: [`${subject} ${present} ${rest} ${since}.`, `${subject} ${perfect.replace(/^ha(s|ve) /u, "")} ${rest} ${since}.`],
    };
  }),
  stateVerbs.map(
    ([subject, base, present, past, perfect, rest, , ago]): TypedItem => ({
      shown: `${subject} / ${base} / ${rest} / ${ago}`,
      accepted: [`${subject} ${past} ${rest} ${ago}.`],
      canonical: `${subject} ${past} ${rest} ${ago}.`,
      wrong: [`${subject} ${perfect} ${rest} ${ago}.`, `${subject} ${present} ${rest} ${ago}.`],
    }),
  ),
  [
    ...firstTimes.map(([subject, base, past, participle, object]): TypedItem => {
      const who = subject === "I" ? "I" : subject.toLowerCase();
      const start = short[subject] ? `[${who} ${haveOf(subject)}|${short[subject]!.replace(subject, who)}]` : `${who} ${haveOf(subject)}`;
      return {
        shown: `This is the first time / ${who} / ${base} / ${object}`,
        accepted: [`This is the first time ${start} ${participle} ${object}.`],
        canonical: `This is the first time ${who} ${haveOf(subject)} ${participle} ${object}.`,
        wrong: [`This is the first time ${who} ${past} ${object}.`, `This is the first time ${who} ${base} ${object}.`],
      };
    }),
    ...firstTimes.map(
      ([subject, base, past, participle, object]): TypedItem => ({
        shown: `${subject} / ${base} / ${object} / for the first time last week`,
        accepted: [`${subject} ${past} ${object} for the first time last week.`],
        canonical: `${subject} ${past} ${object} for the first time last week.`,
        wrong: [
          `${subject} ${haveOf(subject)} ${participle} ${object} for the first time last week.`,
          `${subject} ${base} ${object} for the first time last week.`,
        ],
      }),
    ),
  ],
]);

/** PpKind is what in a sentence picks its tense: since, this is the first time, or a finished time. */
type PpKind = "since" | "first" | "finished";

/** ppKind finds what picks the tense of a sentence, and the words that show it. */
function ppKind(sentence: string): readonly [PpKind, string] {
  const since = /\bsince .+?(?=\.|$)/u.exec(sentence);
  if (since) return ["since", since[0]];
  if (sentence.startsWith("This is the first time")) return ["first", "This is the first time"];
  if (sentence.includes("last week")) return ["finished", "last week"];
  const ago = stateVerbs.map((v) => v[7]).find((time) => sentence.includes(` ${time}`));
  return ["finished", ago ?? ""];
}

/** ppRule names the rule of the tense for a sentence. */
function ppRule(sentence: string): Text {
  const [kind, words] = ppKind(sentence);
  if (kind === "since")
    return t(
      `*${words}* gives the point where it began, and it is still true now, so use the present perfect`,
      `*${words}* 说明从什么时候开始，到现在仍然如此，所以用现在完成时`,
    );
  if (kind === "first") return t("*This is the first time* takes the present perfect", "*This is the first time* 后面用现在完成时");
  return t(`*${words}* is a finished time in the past, so use the past simple`, `*${words}* 是过去已经结束的时间，所以用一般过去时`);
}

/** ppWhy puts the rule of the tense before a sentence. */
const ppWhy = (sentence: string, shown: string): Text => {
  const [kind, words] = ppKind(shown);
  const rule = ppRule(shown);
  const check =
    kind === "finished"
      ? t(
          `**Check.** Spot the finished time phrase (*${words}*): because the time is completely over, the past simple—never *have/has*—is required.`,
          `**检验。** 找到表示过去已结束的时间词（*${words}*）：时间已经彻底过去，必须用一般过去时，不能用 *have/has*。`,
        )
      : t(
          `**Check.** Spot the signal (*${words}*): it links the past up to the present, which calls for *have/has* + past participle.`,
          `**检验。** 找到关键信号（*${words}*）：它把过去一直连接到现在，因此要用 *have/has* + 过去分词。`,
        );
  return t(`${rule.en}: ${sentence}\n\n${check.en}`, `${rule["zh-CN"]}：${sentence}\n\n${check["zh-CN"]}`);
};

/** whyNotPp explains a wrong tense, from the position of the wrong form in its item. */
const whyNotPp = (wrong: string, right: string, shown: string, position: number): Text => {
  const [kind, words] = ppKind(shown);
  if (kind === "since")
    return position === 0
      ? t(
          `*${wrong}* is the present simple, which cannot be used with *since* for a state continuing from the past to now.`,
          `*${wrong}* 是一般现在时，不能和 *since* 连用来表示从过去持续到现在的状态。`,
        )
      : t(
          `*${wrong}* is the past simple, which says the state is over, but *${words}* shows it is still true now.`,
          `*${wrong}* 是一般过去时，表示已经结束，但 *${words}* 说明这件事现在仍然如此。`,
        );
  if (kind === "first")
    return position === 0
      ? t(
          `*${wrong}* is the past simple, which does not follow *This is the first time*.`,
          `*${wrong}* 是一般过去时，不能用在 *This is the first time* 后面。`,
        )
      : t(
          `*${wrong}* is the plain base form and lacks the tense form needed after *This is the first time*.`,
          `*${wrong}* 是动词原形，缺少 *This is the first time* 后面要求的时态形式。`,
        );
  if (/^ha(s|ve) /u.test(wrong))
    return t(
      `*${wrong}* is the present perfect, which cannot be paired with a finished past time such as *${words}*.`,
      `*${wrong}* 是现在完成时，不能和 *${words}* 这样的过去具体时间连用。`,
    );
  if (position === 1 && !shown.includes("last week") && wrong !== right)
    return t(
      `*${wrong}* is the present simple, but *${words}* places the event in the finished past.`,
      `*${wrong}* 是一般现在时，但 *${words}* 说明事情发生在已经结束的过去。`,
    );
  return t(
    `*${wrong}* is the base form and does not mark the past time *${words}*.`,
    `*${wrong}* 是动词原形，没有体现过去时间 *${words}*。`,
  );
};

const presentPerfectOrPastSimple: TopicDef = {
  id: "present-perfect-or-past-simple",
  title: t("The Present Perfect or the Past Simple", "现在完成时还是一般过去时"),
  summary: t(
    "I have lived here since 2019, but I lived in Paris in 2015. Since and the first time take the present perfect; a finished time takes the past simple.",
    "I have lived here since 2019，但 I lived in Paris in 2015。since 和 the first time 用现在完成时；过去的具体时间用一般过去时。",
  ),
  intro: t(
    "Compare *She has worked here since 2021* (still true now) with *She worked in Rome in 2018* (finished past). The time expression in the sentence tells you immediately whether to use the present perfect or the past simple.",
    "比较 *She has worked here since 2021*（至今仍在）和 *She worked in Rome in 2018*（已经结束的过去）。句中的时间表达直接决定了该用现在完成时还是一般过去时。",
  ),
  prerequisites: ["present-perfect-with-just-already-and-yet", "past-simple-questions-and-negatives"],
  encompasses: [
    { topic: "present-perfect-with-just-already-and-yet", weight: 0.3 },
    { topic: "past-simple-questions-and-negatives", weight: 0.2 },
  ],
  xp: 20,
  strand: "grammar",
  knowledgePoints: [
    point(
      "which-tense",
      t("Which tense?", "用哪个时态？"),
      t(
        "Look at the time words.\n\n- A finished time in the past takes the **past simple**: *yesterday, last week, in 2015, two years ago, when I was little*. *I lived in Paris in 2015.*\n- A time that runs up to now takes the **present perfect**. *since* gives the point where it began: *I have lived here since 2019* (and I still live here).\n- *This is the first time* takes the present perfect: *This is the first time I have eaten sushi.* But with a finished time: *I ate sushi for the first time last week.*\n\n> **Watch out.** Never pair the present perfect with a finished time (*I have lived in Paris in 2015* is wrong), and never use the present simple with *since* (*I live here since 2019* is wrong).",
        "看句子里的时间词。\n\n- 过去某个已经结束的时间，用**一般过去时**：*yesterday, last week, in 2015, two years ago, when I was little*。*I lived in Paris in 2015.*\n- 一直延续到现在的时间，用**现在完成时**。*since* 说明从什么时候开始：*I have lived here since 2019*（现在还住在这里）。\n- *This is the first time* 后面用现在完成时：*This is the first time I have eaten sushi.* 但有过去的具体时间时：*I ate sushi for the first time last week.*\n\n> **注意。** 不要把现在完成时和过去具体时间混用（*I have lived in Paris in 2015* 是错的），也不要在 *since* 句里用一般现在时（*I live here since 2019* 是错的）。",
      ),
      choiceGenerator(
        t("Choose the words for the gap.", "选出填入空白处的词。"),
        ppChoiceBank,
        (right, shown) => ppWhy(fill(shown, right), shown),
        whyNotPp,
      ),
    ),
    point(
      "write",
      t("Writing in the right tense", "用正确的时态写句子"),
      t(
        "Write the sentence from the note. With *since* or after *This is the first time*, use *have* or *has* and the past participle: *Tom has worked at the hospital since March.* With a finished time, use the past simple: *Tom worked at the hospital two years ago.*\n\n> **Watch out.** Match *have* vs. *has* to the subject in present-perfect sentences, and use the irregular past participle (not the past simple) after *have/has*.",
        "根据笔记写句子。有 *since* 或在 *This is the first time* 后面，用 *have / has* 加过去分词：*Tom has worked at the hospital since March.* 有过去的具体时间，用一般过去时：*Tom worked at the hospital two years ago.*\n\n> **注意。** 现在完成时里要核对主语配 *have* 还是 *has*，并且 *have/has* 后面用过去分词而不是一般过去式。",
      ),
      typedGenerator(
        "sentence-pattern",
        t("Write a sentence from the note.", "根据笔记写一个句子。"),
        ppTypedBank,
        (right) => ppWhy(right, right),
        presentPerfectOrPastSimpleWriteNot,
      ),
    ),
  ],
};

// An informal email.

const informalBank: readonly WritingItem[] = [
  {
    task: "Answer your friend's email.",
    source:
      "Hi! How are you? I haven't heard from you since the summer. How is your new school? Have you made any friends? I've started learning the guitar, and I practice every day. Let's meet up soon! Mia",
    model:
      "Hi Mia,\n\nIt's great to hear from you! Sorry I haven't written for so long. I've been really busy since school started.\n\nMy new school is much bigger than the old one, and at first I got lost every day! The teachers are friendly, though, and I've already made two good friends, Leo and Sara. We sit together at lunch. Last week we gave a presentation about volcanoes, and we got the best mark in the class.\n\nWell done on the guitar! You'll have to play something for me. Are you free next Saturday afternoon? We could meet at the café near the park and you could tell me all your news.\n\nLove,\nAnna",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hey! Guess what? I passed my driving test yesterday! I'm so happy. What about you? How did your exams go? And what are you doing this summer? Let's do something fun together. Jack",
    model:
      "Hey Jack,\n\nCongratulations! That's amazing news. I knew you would pass. You practiced so much!\n\nMy exams finished last Friday. I think most of them went well, but the chemistry exam was really hard. I couldn't answer two of the questions. I'll get my results in July, so I'm trying not to think about it.\n\nThis summer I'm working in my uncle's shop for a month, but I'm free in August. Now that you can drive, why don't we take a trip to the beach? We could go for a day, swim, and have a picnic. What do you think?\n\nSee you soon,\nTom",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've just moved to a new city for university. My dormitory is small, but my roommate is nice. Have you decided which university you want to go to? What subject are you going to study? Write soon! Emma",
    model:
      "Hi Emma,\n\nThanks for your email! It sounds like you're having a great time already. I'm glad your roommate is nice. That makes a big difference.\n\nYes, I've finally decided! I'm going to study psychology at a university in Shanghai. I've always been interested in how people think, and the course looks really interesting. I'm a bit nervous about living away from home, but I'm also excited.\n\nWhy don't I come and visit you before my course starts? I could come for a weekend in September, and you could show me your campus. Let me know which weekend is good for you.\n\nLots of love,\nLucy",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello! I need your help. I have to give a presentation in English next week, and I'm really nervous. You've given lots of presentations. Do you have any tips? Also, how was your trip to Xi'an? Ben",
    model:
      "Hi Ben,\n\nDon't worry, you'll be fine! I was really nervous before my first presentation too.\n\nHere are my tips. First, don't try to memorize every word. Write short notes on cards instead. Second, practice in front of a mirror or your family a few times. Third, speak slowly and look at the people, not at the floor. If you make a mistake, just smile and continue.\n\nMy trip to Xi'an was fantastic. We saw the Terracotta Warriors, and we cycled on the old city wall. The food was amazing too.\n\nIf you like, we could practice your presentation together on Sunday. Call me!\n\nGood luck,\nDavid",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! It's my birthday next month, and I'm planning a party. Can you help me choose what to do? I don't want a boring party at home. Also, have you finished your history essay yet? Kate",
    model:
      "Hi Kate,\n\nA birthday party, how exciting! I'd love to help.\n\nWhat about a picnic in the park? You could ask everyone to bring some food, and we could play games. Or, if it's cold, we could go bowling. There's a new bowling place near the station, and I went there last month with my cousins. It was really fun and not too expensive.\n\nYes, I finally finished my history essay last night! It took me a whole week, and I'm happy with it.\n\nShall we meet after school on Thursday to plan everything? We could make a list of people to invite.\n\nSee you,\nGrace",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've been ill for a week, and I've missed a lot of lessons. I'm feeling better now. What have you done in math and science since last Monday? Can you help me catch up? Sam",
    model:
      "Hi Sam,\n\nI'm sorry you've been ill! I'm glad you're feeling better now. We've all missed you in class.\n\nIn math, we've started a new unit on percentages. It isn't too difficult, and I've got good notes that you can copy. In science, we did an experiment with plants on Tuesday, and we have to write a short report about it by next Friday. The teacher said you can have more time.\n\nOf course I can help you catch up. Why don't you come to my house on Saturday morning? We can go through everything together, and then we can play basketball in the afternoon.\n\nTake care,\nLeo",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello from Canada! We've lived here for three months now. It's very cold, but I love the snow. Have you ever seen snow? What's the weather like where you are? I miss you! Lily",
    model:
      "Hi Lily,\n\nIt was so nice to get your email! I miss you too. I can't believe it's been three months already.\n\nNo, I've never seen real snow! You're so lucky. It doesn't snow where I live. Right now it's warm and sunny, and we still go to the beach on weekends. Last Sunday my family had a barbecue by the sea.\n\nSchool is busy as usual. I've joined the drama club, and we're going to put on a play in December. I'm really enjoying it.\n\nCould we have a video call next weekend? You could show me the snow outside your window!\n\nLove,\nMei",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I want to start running, but I'm too lazy to do it alone. You run every morning, right? Can I join you? And how is your new puppy? Max",
    model:
      "Hi Max,\n\nOf course you can join me! It's much more fun with a friend. I usually run in the park near the river at seven o'clock, before school. We can start slowly, maybe twenty minutes, and run a little longer every week.\n\nMy puppy is great, but he's very naughty! Last week he ate one of my shoes and part of my homework. My mum laughed, but my teacher didn't believe me!\n\nWhy don't we start next Monday? Meet me at the park gate at five to seven. Don't forget to bring some water.\n\nSee you there,\nOscar",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've been thinking about learning a new language. I'm not sure if I should learn Spanish or French. You've studied both. Which is easier? And what are your plans for the holidays? Zoe",
    model:
      "Hi Zoe,\n\nWhat a great idea! I think learning a language is one of the best things you can do.\n\nI've studied both, and I think Spanish is a bit easier. The spelling is simple, and you say words the way you write them. French is beautiful, but the spelling is really difficult! I suppose it depends on where you want to travel. If you want to go to South America one day, choose Spanish.\n\nFor the holidays, I'm going to visit my grandparents in the countryside for a week. After that, I'm free.\n\nWhy don't you come to my house one afternoon? I can lend you my old Spanish books.\n\nBest wishes,\nHelen",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I have some big news. My family is moving to Singapore next year because of my dad's job. I'm excited, but I'm also sad to leave my friends. Have you ever been to Singapore? What should I know? Paul",
    model:
      "Hi Paul,\n\nWow, that's big news! I'm happy for you, but I'm going to miss you so much.\n\nYes, I went to Singapore two years ago with my parents. I loved it! It's very clean and green, and the food markets are fantastic. It's hot all year, so you won't need your winter coat. People speak English there, so school won't be too hard for you.\n\nDon't worry about your friends here. We can still talk online every week, and maybe I can visit you one day.\n\nBefore you leave, let's have a goodbye party. What about the last Saturday before you go? I'll ask everyone from our class.\n\nYour friend,\nKevin",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've just read a great book, and I can't stop thinking about it. It's about a girl who travels back in time. Have you read anything good recently? Also, are you coming to the school concert on Friday? Rosa",
    model:
      "Hi Rosa,\n\nThat book sounds really interesting! What's it called? I love stories about time travel, so I'd like to read it too.\n\nI haven't read much recently because I've had so many exams. But last month I read a book about a boy who lives alone on an island. It was exciting, and the ending was a big surprise. I think you'd like it.\n\nYes, I'm coming to the concert on Friday! My brother is playing the drums, so my whole family is going. Shall we sit together? We could meet at the school gate at half past six and get good seats.\n\nSee you on Friday,\nJenny",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! My parents have said I can have a pet for my birthday. I can't decide between a cat and a rabbit. You've had both. Which one is better? And how was your weekend? Nick",
    model:
      "Hi Nick,\n\nThat's great news! You'll love having a pet.\n\nI've had both, and they're very different. Cats are independent, so they're good if your family is busy. They don't need a walk, and they clean themselves. Rabbits are sweet, but they need a big space and a lot of attention. Our rabbit was always eating the wires behind the TV! I think a cat is better for you, because you're at school all day.\n\nMy weekend was quiet. I revised for my geography exam on Saturday, and on Sunday I went swimming with my dad.\n\nWhy don't you come and meet my cat this weekend? Then you can decide.\n\nSee you,\nChris",
  },

  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've joined the school drama club, and we're doing a play in December. I've got a small part, but I'm nervous! Have you ever acted on stage? What have you been doing since we last met? Rosa",
    model:
      "Hi Rosa,\n\nThat's fantastic news! A small part is the perfect way to start, so don't be nervous.\n\nI acted on stage once, in a school play when I was twelve. I had to play a tree and say only one line, and I still forgot it! Everyone laughed, but it was actually a lot of fun. My advice is to practice your lines with someone at home every evening.\n\nSince we last met, I've been really busy. I've started volunteering at an animal shelter on Saturdays, where I walk the dogs and clean the cages. It's hard work, but I love it.\n\nWhen is the play exactly? I'd love to come and watch you, if you can get me a ticket.\n\nLove,\nHelen",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello! I'm thinking about doing a summer course abroad, maybe in England or Australia. Have you ever studied in another country? Do you think it's worth it? Also, how is your little brother? Omar",
    model:
      "Hi Omar,\n\nGreat to hear from you! A summer course abroad sounds like an amazing idea.\n\nI did a three-week course in Brighton two years ago, and I think it was one of the best things I've ever done. My English improved a lot, because I had to speak it all day, even with my host family. I also made friends from Italy, Brazil and Japan, and we still chat online. It's expensive, though, so look for a school that offers student discounts.\n\nIf I had to choose, I'd pick England, because you can visit lots of different cities by train at the weekends.\n\nMy little brother is fine, thanks. He's just started school and he thinks he's very grown up now!\n\nLet me know what you decide.\n\nBest wishes,\nDaniel",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've decided to save money for a new bike, so I'm looking for a part-time job. Do you have a job? Any ideas where I could work? And what did you do for the holiday? Tom",
    model:
      "Hi Tom,\n\nThanks for your email. Saving for a bike is a great goal!\n\nYes, I've had a job since September. I work at the supermarket near my house on Saturday mornings, putting things on the shelves. It isn't very exciting, but the people are friendly and the pay is fair. You could ask there, because I think they need more students. Another idea is to walk people's dogs or help neighbors with their gardens. Lots of people need help but don't have time.\n\nFor the holiday, I went to my grandparents' village in the mountains. It was very quiet, but I went hiking every day and read four books.\n\nGood luck with the job hunt, and send me a photo of the bike when you get it!\n\nYour friend,\nSam",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello! Our school is organizing an exchange with a school in your country next spring. If I come, can I stay with your family for a week? What should I bring? Lucas",
    model:
      "Hi Lucas,\n\nWhat great news! Of course you can stay with us. My parents have already said yes, and you can have my brother's room, because he's at university now.\n\nIn spring the weather here is usually warm during the day but quite cool in the evenings, so bring a light jacket and a sweater. It also rains quite often, so an umbrella would be useful. You don't need to bring towels or sheets, because we've got plenty.\n\nIf you'd like to bring a small present for my parents, they love tea and chocolate. But it isn't necessary!\n\nWhile you're here, we could visit the old town and the lake, and I'd love you to come to my basketball match on Saturday.\n\nI can't wait to meet you in person.\n\nBest wishes,\nWei",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I've got a problem. My parents say I spend too much time on my phone, and they want me to stop using it after nine o'clock. What do you think? How much time do you spend on your phone? Ella",
    model:
      "Hi Ella,\n\nThanks for your email. I understand how you feel, because my parents said the same thing to me last year!\n\nTo be honest, I think your parents might be right. I used to look at my phone in bed until late, and I was always tired at school. Now I leave it in the kitchen at night, and I sleep much better. At first it was hard, but after a week I didn't miss it.\n\nI probably spend about two hours a day on my phone, mostly chatting with friends and watching videos. I try to switch it off when I'm doing homework.\n\nMaybe you could talk to your parents and agree on a compromise, like half past nine on weekdays and later at weekends?\n\nLet me know how it goes.\n\nLove,\nAmy",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello! I've just come back from a week of camping with my cousins. We had no internet at all! Have you ever been camping? Also, are you still playing in the school orchestra? Ben",
    model:
      "Hi Ben,\n\nA week with no internet? I'm impressed! Did you enjoy it?\n\nI've been camping a few times with my family. The best time was by a lake in the north, where we swam every morning and cooked fish over a fire. The worst time was when it rained for three days and our tent leaked. We had to sleep in the car!\n\nYes, I'm still in the orchestra, and I've just moved from second violin to first violin, which is exciting but also a bit scary. We're playing a concert at the town hall next month. You should come if you're free.\n\nWhat did you do all day without your phone? I want to hear everything.\n\nBest wishes,\nNina",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hi! I want to become a vegetarian, but my family eats a lot of meat. Have you got any advice? What are your favorite vegetarian dishes? Hannah",
    model:
      "Hi Hannah,\n\nGood for you! I've been a vegetarian for two years, so I know it can be difficult at first.\n\nMy advice is to start slowly. You could stop eating meat on two or three days a week and then increase it. Also, offer to cook for your family sometimes. If they taste delicious vegetarian food, they might be happier about your decision. Make sure you eat enough beans, eggs and nuts to get protein.\n\nMy favorite dishes are vegetable curry with rice, spicy tofu and a big pasta salad with cheese and tomatoes. I'll send you my recipe for the curry, because it's really easy.\n\nGood luck, and tell me how your family reacts!\n\nLove,\nGrace",
  },
  {
    task: "Answer your friend's email.",
    source:
      "Hello! I'm going to visit your city next month for three days with my parents. What should we see? Where's a good place to eat? Can we meet? Felix",
    model:
      "Hi Felix,\n\nThat's wonderful news! I'd love to meet you while you're here.\n\nYou should definitely visit the old city wall, because you can walk or cycle along the top and see the whole city. The history museum is also excellent, and it's free on Tuesdays. In the evening, go to the night market near the river. It's busy and noisy, but the street food is amazing.\n\nFor a proper meal, I'd recommend a small restaurant called Golden Bowl near the main square. It's not expensive, and the noodles are the best in town.\n\nI'm free on Saturday afternoon. How about meeting at the museum at two o'clock? Then I can show you around and take you for ice cream.\n\nSee you soon,\nLi Na",
  },
];

const writingAnInformalEmail = judgedTopic({
  id: "writing-an-informal-email",
  title: t("Writing an Informal Email", "写非正式电子邮件"),
  summary: t(
    "Write an email of 100 to 150 words to a friend that answers their questions, gives your news and suggests a plan, in a friendly tone.",
    "给朋友写一封 100 到 150 词的电子邮件：回答对方的问题，讲讲你的近况，提出一个计划，语气友好。",
  ),
  intro: t(
    "A natural email to a close friend opens warmly, replies to every point they raised, shares an update, and ends with a concrete plan: *Hi Sam, Congrats on the race! I've just started guitar lessons—why don't we meet at the café on Sunday?*",
    "给好友写的自然回信会先热情回应，逐条回答对方的问题，分享近况，再用具体邀约收尾：*Hi Sam, Congrats on the race! I've just started guitar lessons—why don't we meet at the café on Sunday?*",
  ),
  prerequisites: ["writing-an-email-to-a-friend", "present-perfect-or-past-simple"],
  encompasses: [
    { topic: "writing-an-email-to-a-friend", weight: 0.4 },
    { topic: "present-perfect-or-past-simple", weight: 0.1 },
  ],
  criteria: ["b1-informal-email-answers", "b1-informal-email-news-and-plan", "b1-informal-tone", "b1-email-paragraphs"],
  point: {
    id: "email",
    title: t("Answers, news and a plan", "回答、近况和计划"),
    explanation: t(
      "An informal email to a friend has a clear shape:\n\n- Begin with *Hi* or *Hey* and the name, then react to their news: *Congratulations! That's amazing news.*\n- Answer **every** question they asked, one paragraph for each main idea.\n- Give some news of your own: *I've joined the drama club.*\n- Suggest a plan with a time and a place: *Why don't we meet at the park on Saturday?* *Shall we…?* *We could…*\n- End with *Love*, *See you* or *Best wishes* and your name.\n\nKeep the tone friendly: short forms such as *I'm* and *don't*, and words such as *great*, *really* and *so*.\n\n> **Watch out.** Do not write one solid wall of text or sound overly formal (*Yours sincerely* belongs in formal emails)—break your reply into clear paragraphs and answer every question in your friend's email.",
      "给朋友的非正式邮件有清楚的结构：\n\n- 用 *Hi* 或 *Hey* 加名字开头，然后回应对方的消息：*Congratulations! That's amazing news.*\n- 回答对方提出的**每一个**问题，每个主要意思一段。\n- 讲讲你自己的近况：*I've joined the drama club.*\n- 提出一个有时间和地点的计划：*Why don't we meet at the park on Saturday?* *Shall we…?* *We could…*\n- 结尾写 *Love*、*See you* 或 *Best wishes* 和你的名字。\n\n语气要友好：用 *I'm*、*don't* 这样的缩写，以及 *great*、*really*、*so* 这样的词。\n\n> **注意。** 不要把整封信挤成一大段，也不要用过于正式的套话（*Yours sincerely* 属于正式邮件）——分段作答并确保回应朋友提出的每一个问题。",
    ),
  },
  question: t(
    "Read your friend's email. Write a reply of 100 to 150 words in English: answer all their questions, give your own news, and suggest a plan.",
    "读朋友的邮件，用英语写一封 100 到 150 词的回信：回答对方所有的问题，讲讲你的近况，并提出一个计划。",
  ),
  bank: informalBank,
  limits: { minWords: 90, maxChars: 1400 },
  what: t("email", "电子邮件"),
});

/** topics are the topics of the unit Education and Learning. */
export const topics: readonly TopicDef[] = [
  schoolLife.topic,
  learning.topic,
  schoolPeople.topic,
  subjects.topic,
  qualities.topic,
  studySkills.topic,
  presentPerfectOrPastSimple,
  writingAnInformalEmail,
];

/** vocabulary are the words the unit Education and Learning teaches. */
export const vocabulary: readonly WordBatch[] = [
  schoolLife.batch,
  learning.batch,
  schoolPeople.batch,
  subjects.batch,
  qualities.batch,
  studySkills.batch,
];
