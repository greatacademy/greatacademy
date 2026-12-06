import { useI18n } from "./i18n.tsx";
import type { Locale } from "./locale.ts";

/** Card is a titled paragraph of a page. */
export interface Card {
  title: string;
  body: string;
}

/** Principle is an idea from research, what research found, and what the courses do with it. */
export interface Principle {
  title: string;
  research: string;
  practice: string;
}

/** Reference is a work cited on the science page, in the citation's own language. */
export interface Reference {
  authors: string;
  year: string;
  title: string;
  source: string;
}

/** QA is a question with its answer. */
export interface QA {
  q: string;
  a: string;
}

/** PageHead is what every page of this file starts with: its title in the tab, its description, and its hero. */
export interface PageHead {
  title: string;
  description: string;
  eyebrow: string;
  heading: string;
  lead: string;
}

// The works cited on the science page, with the journal, volume, issue and pages as published.
const references: readonly Reference[] = [
  {
    authors: "Bloom, B. S.",
    year: "1984",
    title: "The 2 sigma problem: The search for methods of group instruction as effective as one-to-one tutoring",
    source: "Educational Researcher, 13(6), 4–16",
  },
  {
    authors: "Kulik, C.-L. C., Kulik, J. A., & Bangert-Drowns, R. L.",
    year: "1990",
    title: "Effectiveness of mastery learning programs: A meta-analysis",
    source: "Review of Educational Research, 60(2), 265–299",
  },
  {
    authors: "Cepeda, N. J., Pashler, H., Vul, E., Wixted, J. T., & Rohrer, D.",
    year: "2006",
    title: "Distributed practice in verbal recall tasks: A review and quantitative synthesis",
    source: "Psychological Bulletin, 132(3), 354–380",
  },
  {
    authors: "Roediger, H. L., & Karpicke, J. D.",
    year: "2006",
    title: "Test-enhanced learning: Taking memory tests improves long-term retention",
    source: "Psychological Science, 17(3), 249–255",
  },
  {
    authors: "Rohrer, D., & Taylor, K.",
    year: "2007",
    title: "The shuffling of mathematics problems improves learning",
    source: "Instructional Science, 35(6), 481–498",
  },
  {
    authors: "Sweller, J.",
    year: "1988",
    title: "Cognitive load during problem solving: Effects on learning",
    source: "Cognitive Science, 12(2), 257–285",
  },
  {
    authors: "Kalyuga, S., Ayres, P., Chandler, P., & Sweller, J.",
    year: "2003",
    title: "The expertise reversal effect",
    source: "Educational Psychologist, 38(1), 23–31",
  },
  {
    authors: "Kirschner, P. A., Sweller, J., & Clark, R. E.",
    year: "2006",
    title:
      "Why minimal guidance during instruction does not work: An analysis of the failure of constructivist, discovery, problem-based, experiential, and inquiry-based teaching",
    source: "Educational Psychologist, 41(2), 75–86",
  },
  {
    authors: "Ericsson, K. A., Krampe, R. T., & Tesch-Römer, C.",
    year: "1993",
    title: "The role of deliberate practice in the acquisition of expert performance",
    source: "Psychological Review, 100(3), 363–406",
  },
  {
    authors: "Bjork, R. A.",
    year: "1994",
    title: "Memory and metamemory considerations in the training of human beings",
    source: "In J. Metcalfe & A. P. Shimamura (Eds.), Metacognition: Knowing about knowing (pp. 185–205). MIT Press",
  },
  {
    authors: "Dunlosky, J., Rawson, K. A., Marsh, E. J., Nathan, M. J., & Willingham, D. T.",
    year: "2013",
    title:
      "Improving students' learning with effective learning techniques: Promising directions from cognitive and educational psychology",
    source: "Psychological Science in the Public Interest, 14(1), 4–58",
  },
];

const en = {
  nav: {
    method: "Method",
    forWhom: "Who it's for",
    howItWorks: "How it works",
    howItWorksNote: "From the diagnostic to lessons, reviews and quizzes",
    science: "Learning science",
    scienceNote: "The research the courses are built on",
    approach: "Our approach",
    approachNote: "Why Great Academy exists",
    faq: "FAQ",
    faqNote: "Answers to common questions",
    adults: "Adults",
    adultsNote: "Coming back to a subject, for work, study or yourself",
    families: "Families and homeschooling",
    familiesNote: "Children's accounts, goals and what guardians see",
    learnMore: "Learn more",
  },
  howItWorks: {
    title: "How it works",
    description:
      "How a Great Academy course teaches: a diagnostic finds where to start, lessons teach in small steps, reviews come just before you would forget, and quizzes check what stuck.",
    eyebrow: "How it works",
    heading: "A course planned for one learner, every day",
    lead: "Great Academy works the way a good tutor does: it finds out where you are, teaches the next thing you are ready for, and brings back what you learned just before you would forget it. This is what that looks like, from the first day.",
    steps: ["Diagnostic", "Lessons", "Reviews", "Quizzes"],
    loopLabel: "A diagnostic leads into a loop of lessons, reviews and quizzes",
    curve: {
      lesson: "Lesson",
      review: "Reviews",
      half: "About half remembered",
      time: "Time",
      label: "Memory fades after a lesson and is restored by each review, more slowly each time, so the reviews spread out",
    },
    graph: {
      learned: "Learned",
      frontier: "Ready to learn",
      later: "Later",
      label: "A course as a graph of topics: learned topics below, the frontier ready to learn, and topics further on",
    },
    startTitle: "Start where you are",
    startIntro: "A new course begins with a diagnostic, a placement test of 20 to 60 questions that adapts to every answer.",
    start: [
      {
        title: "Each answer chooses the next question",
        body: "It searches for the edge of what you know. A right answer counts for the easier topics beneath it; a wrong one counts against the harder topics above it.",
      },
      {
        title: "It measures, it does not teach",
        body: "Nothing is said about each answer while it runs. Many questions are meant to be beyond you: that is how it finds the edge.",
      },
      {
        title: "When unsure, it teaches",
        body: "A topic it cannot settle is left to be taught. A lesson on something you already know costs minutes; a gap costs far more later.",
      },
      {
        title: "Then a report",
        body: "It says how many topics are placed as known and where the course will start. Your first reviews check what was placed.",
      },
    ],
    tasksTitle: "Choose a task",
    tasksIntro:
      "Each time you come back, the course offers a few tasks chosen from your own answers. Take any of them: each is something you need now. At least a quarter are lessons, so reviews never crowd out new learning.",
    tasks: [
      {
        title: "Lesson",
        body: "A new topic whose prerequisites you have learned: the next thing you are ready for.",
      },
      {
        title: "Review",
        body: "A topic you learned earlier, now due: a few questions to make it last.",
      },
      {
        title: "Quiz",
        body: "Eight questions across the course, timed, to check what has stuck.",
      },
    ],
    lessonTitle: "Inside a lesson",
    lessonIntro: "A topic is split into knowledge points: small steps, each adding one idea to the one before.",
    lesson: [
      {
        title: "Read the explanation",
        body: "Short and to the point, with pictures where they help.",
      },
      {
        title: "Study a worked example",
        body: "Every step of a solution, before you try one yourself.",
      },
      {
        title: "Practice until it holds",
        body: "Problems go from easy to hard. A step passes after at least two right answers, with more right than wrong.",
      },
      {
        title: "See the solution every time",
        body: "After every answer, right or wrong, the full solution. No hints give the answer away.",
      },
    ],
    stuckTitle: "If a lesson is too hard",
    stuck:
      "A lesson stops at the third wrong answer on one step, after at most five questions, rather than let you grind. The course then reviews the prerequisites the topic needs and offers the lesson again, with fresh problems.",
    reviewsTitle: "Reviews just before you forget",
    reviewsIntro:
      "Memory fades, and fades more slowly each time it is refreshed at the right moment. The course keeps track of how well you remember each topic and brings it back when it is about half remembered.",
    reviews: [
      {
        title: "Gaps that grow",
        body: "The first review comes about a day after the lesson, then after about 2.5, 6, 16 and 39 days, each gap longer as the memory gets stronger.",
      },
      {
        title: "Three right answers",
        body: "A review asks three questions, one more after each slip, up to five. Before answering you may look back at the lesson, for less credit.",
      },
      {
        title: "New topics review old ones",
        body: "Solving a two-step equation practices one-step equations. The course counts that as a review of them, so learning new topics keeps old ones fresh, with fewer separate reviews.",
      },
      {
        title: "Every character and word, by heart",
        body: "In English and Chinese, By Heart keeps each character, word and recited text you learned, one by one, in short sessions you choose. When a session covers a topic that is due, it counts as its review.",
      },
    ],
    quizzesTitle: "Quizzes that check what stuck",
    quizzes: [
      {
        title: "Every 150 XP",
        body: "Eight questions, one per topic: mostly recent ones, some older.",
      },
      {
        title: "Two minutes a question",
        body: "Nothing is marked until you hand it in. Slow recall counts as a miss: a topic should come to mind easily.",
      },
      {
        title: "Missed topics come back",
        body: "Each topic missed is reviewed right after the quiz.",
      },
      {
        title: "One more try",
        body: "Then a quiz that was not perfect can be taken again, with new questions on the same topics.",
      },
    ],
    progressTitle: "XP, goals and a finish date",
    progress: [
      {
        title: "XP",
        body: "About a minute of focused work. It is earned by results: a careful lesson earns it, a rushed one does not.",
      },
      {
        title: "Weekly goals",
        body: "XP for each day of the week, in each subject, set by the learner or, for a child, by a guardian.",
      },
      {
        title: "A finish date",
        body: "The forecast says when the course is likely to be finished at the recent pace, and what pace an end date needs.",
      },
      {
        title: "Leagues, if you like",
        body: "Weekly leagues are optional and off by default. Others see only a username and the week's XP.",
      },
    ],
    engineTitle: "How the course decides",
    engineIntro: "Behind every course are a map of what there is to learn and a model of what each learner knows.",
    engine: [
      {
        title: "A map of knowledge",
        body: "Each course is a graph of topics and the prerequisites between them, and which topics practice which.",
      },
      {
        title: "A model of each learner",
        body: "Every answer updates what is learned, how well it is remembered, and how quickly it was learned.",
      },
      {
        title: "The frontier",
        body: "The topics whose prerequisites are all learned: what you are ready for next. Lessons come from here.",
      },
      {
        title: "The fewest reviews that cover the most",
        body: "When many topics are due, the course picks the tasks that cover them all with the least work, often a lesson that practices them.",
      },
    ],
    scienceLink: "The research behind it",
  },
  science: {
    title: "Learning science",
    description:
      "The research Great Academy is built on: mastery learning, spaced repetition, retrieval practice, interleaving, cognitive load, layering, deliberate practice and fluency, with what each course does with them.",
    eyebrow: "Learning science",
    heading: "Built on what research shows works",
    lead: "None of the ideas behind Great Academy are new. Psychologists have studied them for decades, and they are among the best supported in education. What is rare is applying all of them, to every learner, every day: that is too much bookkeeping for a teacher with a class, and it is what software does well.",
    principlesTitle: "The ideas, and what the courses do with them",
    researchLabel: "What research found",
    practiceLabel: "In the courses",
    principles: [
      {
        title: "Mastery learning",
        research:
          "Students who master each unit before moving on learn more than those who move on with the class. Benjamin Bloom found that students tutored one to one, with mastery learning, did better than about 98% of students taught in a conventional class.",
        practice:
          "A topic opens only once its prerequisites are learned, and a lesson passes only when the answers show the topic is understood.",
      },
      {
        title: "Spaced repetition",
        research:
          "Memory fades along a forgetting curve. The same practice spread out over time, with growing gaps between sessions, keeps far more than practice crammed into one sitting.",
        practice:
          "Each topic is reviewed at growing intervals, timed for when it is about half remembered, and the intervals stretch as the memory gets stronger.",
      },
      {
        title: "Retrieval practice",
        research:
          "Recalling something from memory strengthens it more than reading it again. Taking a test is not only a measure of learning: it is one of the best ways to learn.",
        practice:
          "Every task is answering questions, never rereading. Quizzes are taken without feedback and marked at the end, like a real test.",
      },
      {
        title: "Interleaving",
        research:
          "Mixing kinds of problems, rather than practicing one kind in a block, feels harder at the time but improves later results: the learner has to decide which method each problem needs.",
        practice: "Reviews and quizzes mix topics from across the course, and tasks alternate between new topics and old ones.",
      },
      {
        title: "Small steps and cognitive load",
        research:
          "Working memory holds only a few new things at once, and teaching that overloads it teaches less. Worked examples help beginners most; as skill grows, solving problems alone helps more.",
        practice: "Topics are split into knowledge points, each with an explanation and a worked example, then problems from easy to hard.",
      },
      {
        title: "Layering",
        research: "Complex skills are built from simpler ones, so practicing a complex skill also exercises the skills it is made of.",
        practice:
          "When a topic builds on others, practicing it counts as a review of them. New learning keeps old topics fresh, and the course schedules fewer separate reviews.",
      },
      {
        title: "Deliberate practice and desirable difficulty",
        research:
          "Expertise grows from effortful practice at the edge of one's ability, with feedback. Conditions that make practice harder at the time, such as spacing and testing, often make learning last.",
        practice:
          "No hints give answers away. Every answer gets its full solution, and a struggling learner is sent back to the prerequisites, not shown the answer.",
      },
      {
        title: "Fluency",
        research: "Basics that come to mind quickly and without effort leave working memory free for the harder problems built on them.",
        practice: "Quizzes are timed, and slow recall counts as a miss: a topic is learned to fluency, not only to correctness.",
      },
    ],
    avoidTitle: "What research says helps little",
    avoidIntro: "Some of the most common ways to study are among the least effective, so the courses leave them out.",
    avoid: [
      {
        title: "Rereading and highlighting",
        body: "A review of ten study techniques rated both of low utility: they feel productive but leave little behind. The courses ask questions instead.",
      },
      {
        title: "Cramming",
        body: "Practice massed into one session fades much faster than the same practice spread out. The courses spread it out for you.",
      },
      {
        title: "Discovery without guidance",
        body: "Beginners left to discover methods on their own learn less than those shown how. The courses explain and show first, then ask.",
      },
    ],
    readingTitle: "Further reading",
    readingIntro: "Some of the studies and reviews behind the ideas on this page.",
    references,
    howLink: "See how a course works",
  },
  adults: {
    title: "For adults",
    description:
      "Great Academy for adults: come back to mathematics, prepare for university or machine learning, learn English for work and exams, or learn Chinese, at your own pace and without wasting time on what you already know.",
    eyebrow: "For adults",
    heading: "It is never too late to learn it properly",
    lead: "Perhaps you need calculus for a degree, linear algebra for machine learning, English for work, or Chinese for your family. Perhaps you want to close the gaps school left. Adults learn on the same courses as children, at their own pace, and none of their time goes where it is not needed.",
    whyTitle: "Why adults learn quickly here",
    why: [
      {
        title: "Skip what you remember",
        body: "The diagnostic finds what you still know, years later, and the course does not teach it again.",
      },
      {
        title: "Find what you forgot",
        body: "Gaps from long ago are found and filled first, but only those your goal builds on.",
      },
      {
        title: "Minutes at a time",
        body: "A task takes minutes. Do one on a lunch break or several at the weekend; the course keeps track.",
      },
      {
        title: "No class to keep up with",
        body: "Go as fast as your answers show you can, or slow down in a busy week. Nothing is skipped and nothing waits.",
      },
    ],
    pathsTitle: "Where adults start",
    pathsIntro: "Some of the courses adults choose. In each, the diagnostic finds the right starting point.",
    paths: [
      {
        title: "Mathematics",
        body: "Mathematical Foundations I, II and III take an adult from fractions and equations to the calculus, vectors and probability university courses assume. After them, or instead: Calculus, Linear Algebra, Probability and Statistics, Mathematics for Machine Learning, Methods of Proof and Real Analysis.",
      },
      {
        title: "English",
        body: "English Adult Foundations takes an adult from nothing to A2 in one course, then levels B1 to C2. Courses for IELTS, TOEFL, the Cambridge exams and CET prepare for a test. Listening, speaking, reading and writing are practiced together, and every word is kept by heart.",
      },
      {
        title: "Chinese",
        body: "Nine levels for learners of Chinese, HSK 1 to 7–9, and courses for heritage learners who grew up hearing Chinese at home.",
      },
    ],
    weekTitle: "Fitting it into a working week",
    week: [
      {
        title: "Your own goals",
        body: "Set the XP you want for each day of the week, in each subject. One XP is about a minute of focused work.",
      },
      {
        title: "A date to aim for",
        body: "Give the course an end date, and the forecast says whether your pace is enough, and what daily XP it needs.",
      },
      {
        title: "A good start",
        body: "20 to 40 XP a day, 3 to 5 days a week. Steady beats heavy: reviews work best when they come on time.",
      },
    ],
    honestTitle: "What it asks of you",
    honest:
      "Learning quickly is still work: full attention, no answers looked up, and coming back when reviews are due. The course makes every minute count; the minutes are yours to give.",
    faqTitle: "Questions adults ask",
    faq: [
      {
        q: "I have forgotten most of my school mathematics. Where do I start?",
        a: "With Mathematical Foundations I, or the course you want to reach. The diagnostic finds what you remember, and the course fills the gaps beneath your goal first.",
      },
      {
        q: "Is it the same as for children?",
        a: "The courses and the bar are the same. An adult supervises their own learning: you choose courses, set goals and decide when to retake the diagnostic, and nobody else sees your work.",
      },
      {
        q: "Can I prepare for an exam?",
        a: "Yes. Exam courses follow their exams, such as the SAT, ACT, AP Calculus, IELTS, TOEFL, the Cambridge exams, CET and HSK. Give the course the exam date as its end date to see whether your pace is enough.",
      },
      {
        q: "How do I pay?",
        a: "Adults pay for themselves, for one subject or for all of them, monthly or yearly. The Pricing page has the details.",
      },
    ],
  },
  families: {
    title: "Families and homeschooling",
    description:
      "Great Academy for families: children's accounts without an email, goals guardians set, what guardians see of each child's work, and grade courses that follow school standards, for homeschooling or alongside school.",
    eyebrow: "Families and homeschooling",
    heading: "Your child learns at their own pace. You see how it goes.",
    lead: "Each child gets a course planned for them, every day, from their own answers. You decide the goals and the course, and see what they did, without having to plan lessons or mark work.",
    accountsTitle: "Accounts for children and teens",
    accounts: [
      {
        title: "You add your child",
        body: "A guardian makes their own account, shows they are an adult by paying, and adds a profile for the child with a name, a username and a password. A child gives no email or phone number.",
      },
      {
        title: "Teens can start on their own",
        body: "A teen can sign up alone. Their account shows a code that invites a guardian, who follows them with it and pays for their plan.",
      },
      {
        title: "Only adults pay",
        body: "Plans are per learner, for one subject or for all. A plan bought before adding a child goes to the next child you add.",
      },
    ],
    decideTitle: "What you decide",
    decideIntro:
      "For a child, a guardian decides; any of their guardians can. The child sees each decision, with the words “Your guardian decides”.",
    decide: [
      {
        title: "The course",
        body: "Change course for a new goal, or one that is too easy or too hard. Progress is kept, and the change shows which topics of the new course are already known.",
      },
      {
        title: "Weekly goals",
        body: "The XP to earn on each day of the week, in each subject.",
      },
      {
        title: "An end date",
        body: "When the course should be finished. The forecast then says whether the pace is enough.",
      },
      {
        title: "A fresh start",
        body: "Retake the diagnostic after a long break, or reset the knowledge profile if work was done with outside help.",
      },
    ],
    seeTitle: "What you see",
    see: [
      {
        title: "Every child at a glance",
        body: "Each child's subjects, with today's and this week's XP against the goals.",
      },
      {
        title: "Their recent work",
        body: "Any finished lesson, review or quiz, read-only, as your child saw it, with every answer and solution.",
      },
      {
        title: "The diagnostic in full",
        body: "Each question with the answer given and the solution. Your child's own result shows only how many topics were placed, so as not to discourage them.",
      },
      {
        title: "Where it is heading",
        body: "The forecast for each course: when it is likely to be finished at the recent pace.",
      },
    ],
    homeTitle: "For homeschooling",
    home: [
      "Each grade course covers the standards of its grade: the Common Core in mathematics and English, and the Ministry of Education's curriculum standards in Chinese. Lessons, reviews and quizzes are planned for each child, every day, so you do not have to.",
      "Since the courses follow school standards, a child can join or return to school at any time. Each child works at their own pace, in each subject, and can go beyond their grade when they are ready.",
    ],
    schoolTitle: "Alongside school",
    school:
      "For a child at school, the diagnostic finds the gaps earlier years left, and the course fills them before going further. A child ahead of the class can keep going, on the same standards, without waiting for the class.",
    privacyTitle: "Your child's data",
    privacy:
      "A child's account has no email or phone, and the name you give it is seen only by the child and their guardians. Their data is used to teach them and nothing else, and you can download or delete it from Settings. The privacy policy says what is kept and for how long.",
    privacyLink: "Privacy policy",
    pricingLink: "See plans and prices",
  },
  faq: {
    title: "Frequently asked questions",
    description:
      "Answers to common questions about Great Academy: starting a course, how learning works, courses and subjects, families, plans and refunds, and privacy.",
    eyebrow: "FAQ",
    heading: "Frequently asked questions",
    lead: "Something not answered here? The documentation goes into more detail.",
    docsLink: "Read the docs",
    groups: [
      {
        title: "Getting started",
        items: [
          {
            q: "Which course should I start with?",
            a: "For a child, the course of their grade, or the one you want them to finish; for yourself, the course you want to master. The diagnostic finds what is already known, including gaps from earlier courses, and the course fills those gaps first.",
          },
          {
            q: "Is it for adults too?",
            a: "Yes. Adults sign up for themselves and learn on the same courses, from school mathematics to university courses, English for exams and work, and Chinese from the first characters.",
          },
          {
            q: "What is the diagnostic?",
            a: "A placement test of 20 to 60 questions at the start of a course. Each answer chooses the next question, and it says nothing about each answer while it runs. It can be skipped; the course then teaches from its first topics.",
          },
          {
            q: "Can I try it for free?",
            a: "Yes. Every account starts free, with no card: in each subject, the diagnostic and 10 new topics, with their reviews and quizzes, for as long as you like. A plan opens the rest, including writing judged by a model, speaking and conversations.",
          },
        ],
      },
      {
        title: "Learning",
        items: [
          {
            q: "How much time does it take?",
            a: "One XP is about a minute of focused work. A good place to start is 20 to 40 XP a day, 3 to 5 days a week. The goals are yours to set, and the course shows when it is likely to be finished.",
          },
          {
            q: "Are there hints?",
            a: "No. Hints that give away the answer make practice feel easier without making anyone better. Instead there are explanations, worked examples, and a full solution after every answer.",
          },
          {
            q: "What happens when I get stuck?",
            a: "A lesson stops at the third wrong answer on one step, after at most five questions. The course then reviews the prerequisites the topic needs and offers the lesson again. In a review you may look back at the lesson before answering, for less credit, or answer “I don't know” to see the solution.",
          },
          {
            q: "Why do I keep seeing old topics?",
            a: "Because memory fades. Each topic comes back just before you would forget it, at longer and longer intervals. Learning new topics that build on it counts too, so most old topics need few separate reviews.",
          },
          {
            q: "What are quizzes for?",
            a: "Every 150 XP a quiz of eight timed questions checks what has stuck, without feedback until it is handed in. The topics missed are reviewed right after.",
          },
          {
            q: "Do learners have to compete with others?",
            a: "No. Weekly leagues are optional and off by default. Those who join are seen by others only by their username and their XP for the week.",
          },
        ],
      },
      {
        title: "Courses and subjects",
        items: [
          {
            q: "Does it follow what school teaches?",
            a: "Yes. Grade courses follow the published standards: the Common Core in mathematics and in English for native speakers, the CEFR for learners of English, and the Ministry of Education's curriculum standards in Chinese. Exam courses follow their exams, such as the SAT, IELTS and HSK.",
          },
          {
            q: "Can I change course?",
            a: "Yes, at any time. What you have learned is kept, and the change shows which topics of the new course you already know and when it is likely to be finished.",
          },
          {
            q: "Can I study several subjects?",
            a: "Yes. Each subject is a space of its own, with its own course, goals and progress. One plan covers one subject; the all-subjects plan covers every one.",
          },
          {
            q: "Will there be more subjects?",
            a: "Yes. We keep adding subjects, each taught the same way. The all-subjects plan includes the subjects added later.",
          },
        ],
      },
      {
        title: "Families",
        items: [
          {
            q: "Can we use it for homeschooling?",
            a: "Yes. Each grade course covers the curriculum of its grade, with lessons, reviews and quizzes planned for each child. A guardian sets the goals and sees each child's work, and a child can join or return to school at any time.",
          },
          {
            q: "How does a child get an account?",
            a: "A guardian makes their own account and adds a profile for the child with a name, a username and a password. A teen can also sign up alone and invite a guardian with a code.",
          },
          {
            q: "What can a guardian see?",
            a: "Each child's XP against their goals, and any finished task as the child saw it, with every answer and solution, including each question of the diagnostic.",
          },
        ],
      },
      {
        title: "Plans and privacy",
        items: [
          {
            q: "What does it cost, and can I get a refund?",
            a: "Plans are per learner, for one subject or for all of them, paid monthly or yearly; the Pricing page has the details. Every subject has a free part to try first, so payments are not refunded, except where the law requires.",
          },
          {
            q: "Who pays for a child?",
            a: "Only adults pay. A child starts on the free part; a guardian buys a plan for a child who needs more, and manages it: cancels it and sees receipts.",
          },
          {
            q: "Is my child's data safe?",
            a: "A child's account has no email or phone, and the name you give it is seen only by the child and their guardians. Their data is used to teach them and nothing else, and you can download or delete it from Settings. The privacy policy says what is kept and for how long.",
          },
        ],
      },
    ],
  },
};

/** PagesText is the wording of the pages that explain Great Academy: how it works, the science, adults, families, FAQ. */
export type PagesText = typeof en;

const zh: PagesText = {
  nav: {
    method: "方法",
    forWhom: "适合谁",
    howItWorks: "学习方式",
    howItWorksNote: "从诊断到新课、复习和测验",
    science: "学习科学",
    scienceNote: "课程背后的研究",
    approach: "我们的理念",
    approachNote: "Great Academy 为什么而做",
    faq: "常见问题",
    faqNote: "常见问题的解答",
    adults: "成年人",
    adultsNote: "为工作、升学或自己，重新学起",
    families: "家庭与在家上学",
    familiesNote: "孩子的账号、学习目标，以及家长能看到什么",
    learnMore: "了解更多",
  },
  howItWorks: {
    title: "学习方式",
    description:
      "Great Academy 的课程如何教学：诊断找出从哪里开始，新课一小步一小步地教，复习恰好在快要忘记之前到来，测验检查学会的内容是否记住了。",
    eyebrow: "学习方式",
    heading: "每一天，课程都只为一位学习者安排",
    lead: "Great Academy 像一位好导师那样工作：先弄清你在哪里，再教你已经准备好学的下一个内容，并在你快要忘记之前把学过的内容带回来。下面就是从第一天起的样子。",
    steps: ["诊断", "新课", "复习", "测验"],
    loopLabel: "诊断之后，是新课、复习和测验的循环",
    curve: {
      lesson: "新课",
      review: "复习",
      half: "大约记住一半",
      time: "时间",
      label: "新课之后记忆逐渐消退，每次复习让它恢复，并且消退得更慢，所以复习的间隔越来越长",
    },
    graph: {
      learned: "已学会",
      frontier: "可以学了",
      later: "以后",
      label: "一门课程是一张主题图：下面是已学会的主题，中间是可以学的前沿，上面是以后的主题",
    },
    startTitle: "从你所在的地方开始",
    startIntro: "一门新课程从诊断开始：一次 20 到 60 道题的分级测试，随每一个回答调整。",
    start: [
      {
        title: "每个回答决定下一道题",
        body: "它寻找你所掌握内容的边界。答对，算作掌握了下面更容易的主题；答错，算作没掌握上面更难的主题。",
      },
      {
        title: "只测量，不教学",
        body: "进行中不评判每个回答。很多题本来就超出你的水平：边界正是这样找到的。",
      },
      {
        title: "拿不准时，就教",
        body: "无法确定的主题留给课程去教。学一节已经会的课只花几分钟，留下一个漏洞，以后要付出多得多的代价。",
      },
      {
        title: "然后是报告",
        body: "报告说明有多少主题被判定为已掌握，以及课程将从哪里开始。最初的几次复习会检验这些判定。",
      },
    ],
    tasksTitle: "选择一个任务",
    tasksIntro:
      "每次回来，课程都会根据你自己的回答提供几个任务。任选一个都可以：每一个都是你现在需要的。其中至少四分之一是新课，复习永远不会挤掉新的学习。",
    tasks: [
      {
        title: "新课",
        body: "一个先修内容都已学会的新主题：你已经准备好学的下一个内容。",
      },
      {
        title: "复习",
        body: "一个以前学过、现在到期的主题：几道题，让它记得更久。",
      },
      {
        title: "测验",
        body: "覆盖整门课程的八道限时题，检查哪些内容真正记住了。",
      },
    ],
    lessonTitle: "一节新课里有什么",
    lessonIntro: "每个主题分成若干知识点：一小步一小步，每一步在前一步上只增加一个新想法。",
    lesson: [
      {
        title: "读讲解",
        body: "简短直接，需要时配有图示。",
      },
      {
        title: "看例题",
        body: "先看一道完整的解题过程，每一步都写出来，再自己动手。",
      },
      {
        title: "练到扎实为止",
        body: "题目由易到难。一个知识点至少答对两次、且答对多于答错，才算通过。",
      },
      {
        title: "每次都看完整解答",
        body: "每个回答之后，无论对错，都给出完整解答。没有直接泄露答案的提示。",
      },
    ],
    stuckTitle: "如果一节课太难",
    stuck: "一个知识点答错第三次，课就停下来，最多问五道题，不让你硬磨。课程随后复习这个主题需要的先修内容，再换新题让你重新学这节课。",
    reviewsTitle: "在快要忘记之前复习",
    reviewsIntro: "记忆会消退，而每次在恰当的时候巩固，它就消退得更慢。课程记录你对每个主题记得有多牢，在大约记住一半时把它带回来。",
    reviews: [
      {
        title: "间隔越来越长",
        body: "第一次复习大约在新课之后一天，之后大约隔 2.5、6、16、39 天，记忆越牢，间隔越长。",
      },
      {
        title: "答对三题",
        body: "一次复习问三道题，每答错一题加一道，最多五道。作答之前可以回看这节课，得分会少一些。",
      },
      {
        title: "新主题顺带复习旧主题",
        body: "解两步方程就是在练习一步方程。课程把它算作对一步方程的复习，所以学新内容会让旧内容保持新鲜，单独的复习也就更少。",
      },
      {
        title: "每个字和词，逐个记牢",
        body: "在英语和语文里，积累把你学过的每个字、词和背诵篇目逐个记牢，用你自己选择的简短练习。一次练习覆盖了到期的知识点时，就算作它的复习。",
      },
    ],
    quizzesTitle: "用测验检查真正记住了什么",
    quizzes: [
      {
        title: "每 150 XP 一次",
        body: "八道题，每题一个主题：大多是最近学的，也有一些较早的。",
      },
      {
        title: "每题两分钟",
        body: "交卷之前不判对错。想得太慢也算错：一个主题应当能轻松想起来。",
      },
      {
        title: "错的主题马上回来",
        body: "测验中答错的每个主题，测验后立即复习。",
      },
      {
        title: "再试一次",
        body: "之后，没有全对的测验可以重考一次，同样的主题，新的题目。",
      },
    ],
    progressTitle: "XP、目标和完成日期",
    progress: [
      {
        title: "XP",
        body: "大约相当于一分钟专注的学习。XP 按结果获得：认真完成的课能拿到，草草应付的拿不到。",
      },
      {
        title: "每周目标",
        body: "每个学科、一周每天要获得的 XP，由学习者自己设定；孩子的目标由家长设定。",
      },
      {
        title: "完成日期",
        body: "预测按最近的进度给出课程大概何时学完，以及要在截止日期前学完需要怎样的进度。",
      },
      {
        title: "联赛，随你",
        body: "每周联赛是可选的，默认关闭。别人只能看到用户名和本周的 XP。",
      },
    ],
    engineTitle: "课程如何做决定",
    engineIntro: "每门课程背后，是一张要学内容的地图，和一个关于每位学习者掌握了什么的模型。",
    engine: [
      {
        title: "一张知识地图",
        body: "每门课程是一张由主题和主题之间先修关系组成的图，并记录哪些主题会练到哪些主题。",
      },
      {
        title: "每位学习者的模型",
        body: "每一个回答都会更新：学会了什么，记得有多牢，学得有多快。",
      },
      {
        title: "学习前沿",
        body: "所有先修内容都已学会的主题：你准备好学的下一步。新课从这里来。",
      },
      {
        title: "用最少的复习覆盖最多",
        body: "当许多主题同时到期，课程挑选能以最少工作量覆盖它们的任务，常常是一节恰好会练到它们的新课。",
      },
    ],
    scienceLink: "背后的研究",
  },
  science: {
    title: "学习科学",
    description:
      "Great Academy 依据的研究：掌握学习、间隔重复、提取练习、交错练习、认知负荷、层层递进、刻意练习和熟练度，以及课程如何运用它们。",
    eyebrow: "学习科学",
    heading: "建立在研究证明有效的方法之上",
    lead: "Great Academy 背后的想法没有一个是新的。心理学家研究它们已有几十年，它们是教育中证据最充分的一批方法。少见的是把它们全部用上，用在每一位学习者身上，每一天：对于要照顾一整个班的老师，这是太多的记录和安排，而这正是软件擅长的。",
    principlesTitle: "这些想法，以及课程如何运用它们",
    researchLabel: "研究发现",
    practiceLabel: "在课程中",
    principles: [
      {
        title: "掌握学习",
        research:
          "先掌握每个单元再往前走的学生，比跟着全班进度往前走的学生学到更多。Benjamin Bloom 发现，采用掌握学习、一对一辅导的学生，成绩超过了大约 98% 在普通班级上课的学生。",
        practice: "只有先修内容都学会了，一个主题才会开放；只有回答表明真正理解了，一节课才算通过。",
      },
      {
        title: "间隔重复",
        research: "记忆沿着遗忘曲线消退。同样的练习，分散在一段时间里、间隔逐渐拉长，比一次集中练完记住的多得多。",
        practice: "每个主题按逐渐拉长的间隔复习，时机选在大约记住一半的时候，记忆越牢，间隔越长。",
      },
      {
        title: "提取练习",
        research: "从记忆中把东西想出来，比再读一遍更能巩固它。考试不只是衡量学习，它本身就是最好的学习方法之一。",
        practice: "每个任务都是回答问题，从不是重读。测验进行中没有反馈，交卷后才判分，就像真正的考试。",
      },
      {
        title: "交错练习",
        research: "把不同类型的题目混在一起练，而不是一类题集中练，当时感觉更难，日后的成绩却更好：学习者必须判断每道题该用哪种方法。",
        practice: "复习和测验把整门课程的主题混在一起，任务在新主题和旧主题之间交替。",
      },
      {
        title: "小步前进与认知负荷",
        research: "工作记忆一次只能容纳少数几个新东西，超出负荷的教学教得更少。例题对初学者帮助最大；随着能力增长，独立解题的帮助更大。",
        practice: "主题分成若干知识点，每个都有讲解和例题，然后是由易到难的练习。",
      },
      {
        title: "层层递进",
        research: "复杂的技能由简单的技能组成，所以练习复杂技能的同时，也在练习组成它的那些技能。",
        practice: "一个主题建立在其他主题之上时，练习它就算作对它们的复习。新的学习让旧主题保持新鲜，课程安排的单独复习也就更少。",
      },
      {
        title: "刻意练习与有益的困难",
        research: "专长来自在能力边缘的、需要付出努力的练习，并伴有反馈。一些当时让练习更难的条件，例如分散练习和测试，往往让学习更持久。",
        practice: "没有泄露答案的提示。每个回答都有完整解答；学得吃力时，课程带你回到先修内容，而不是直接给出答案。",
      },
      {
        title: "熟练度",
        research: "能快速、毫不费力想起的基础知识，会把工作记忆留给建立在它之上的更难的问题。",
        practice: "测验限时，想得太慢也算错：一个主题要学到熟练，而不只是能做对。",
      },
    ],
    avoidTitle: "研究认为帮助不大的方法",
    avoidIntro: "一些最常见的学习方式恰恰是效果最差的，所以课程不用它们。",
    avoid: [
      {
        title: "重读和划重点",
        body: "一篇评估十种学习方法的综述把这两种都评为低效：感觉很有收获，留下的却很少。课程用提问代替它们。",
      },
      {
        title: "临时抱佛脚",
        body: "集中在一次完成的练习，比同样分量分散开来的练习忘得快得多。课程替你把练习分散开。",
      },
      {
        title: "缺乏指导的自行探索",
        body: "让初学者自己摸索方法，比给他们示范学到的更少。课程先讲解、先示范，然后再提问。",
      },
    ],
    readingTitle: "延伸阅读",
    readingIntro: "本页这些想法背后的部分研究和综述（以原文列出）。",
    references,
    howLink: "看看一门课程如何运作",
  },
  adults: {
    title: "成年人学习",
    description:
      "面向成年人的 Great Academy：重新学数学，为大学或机器学习做准备，为工作和考试学英语，或者学中文。按自己的节奏，不在已经会的内容上浪费时间。",
    eyebrow: "成年人",
    heading: "什么时候开始，都来得及学扎实",
    lead: "也许你的学位需要微积分，机器学习需要线性代数，工作需要英语，家人需要你会中文；也许你想补上学校留下的漏洞。成年人和孩子学的是同样的课程，按自己的节奏，每一分钟都花在需要的地方。",
    whyTitle: "为什么成年人在这里学得快",
    why: [
      {
        title: "跳过还记得的",
        body: "诊断找出你多年后仍然记得的内容，课程不会再教一遍。",
      },
      {
        title: "找回已经忘的",
        body: "很久以前留下的漏洞会被找出来、先补上，但只补你的目标需要的那些。",
      },
      {
        title: "几分钟就能学",
        body: "一个任务只要几分钟。午休时做一个，周末做几个都行；课程会记住进度。",
      },
      {
        title: "不用跟班级进度",
        body: "你的回答表明你能走多快，就走多快；忙的那一周也可以放慢。不跳过什么，也不等待什么。",
      },
    ],
    pathsTitle: "成年人从哪里开始",
    pathsIntro: "下面是成年人常选的一些课程。每门课程里，诊断都会找到合适的起点。",
    paths: [
      {
        title: "数学",
        body: "数学基础 I、II、III 带成年人从分数和方程一路学到大学课程默认你掌握的微积分、向量和概率。在它们之后，或者直接：微积分、线性代数、概率与统计、机器学习的数学、证明方法和实分析。",
      },
      {
        title: "英语",
        body: "成人英语基础一门课带成年人从零基础学到 A2，之后是 B1 到 C2 各级。雅思、托福、剑桥系列和大学英语四六级课程帮你备考。听、说、读、写一起练，每个单词都逐个记牢。",
      },
      {
        title: "中文",
        body: "面向中文学习者的九个级别、HSK 1 到 7–9 级，以及给在家里听着中文长大的华裔学习者的课程。",
      },
    ],
    weekTitle: "融入工作中的一周",
    week: [
      {
        title: "你自己的目标",
        body: "为每个学科设定一周每天想获得的 XP。1 XP 大约是一分钟专注的学习。",
      },
      {
        title: "一个目标日期",
        body: "给课程设一个截止日期，预测会告诉你目前的进度够不够，以及每天需要多少 XP。",
      },
      {
        title: "一个好的开始",
        body: "每天 20 到 40 XP，每周 3 到 5 天。稳定胜过突击：复习按时到来，效果最好。",
      },
    ],
    honestTitle: "它需要你付出什么",
    honest: "学得快依然是辛苦的：全神贯注，不查答案，复习到期时回来。课程让每一分钟都有价值；这些分钟要由你来付出。",
    faqTitle: "成年人常问的问题",
    faq: [
      {
        q: "中学数学我大多忘了，该从哪里开始？",
        a: "从数学基础 I，或者你想达到的那门课程开始。诊断会找出你还记得的内容，课程先补上你的目标所需的漏洞。",
      },
      {
        q: "和孩子用的一样吗？",
        a: "课程和标准都一样。成年人自己管理自己的学习：你选择课程、设定目标、决定何时重新诊断，别人看不到你的学习记录。",
      },
      {
        q: "可以为考试做准备吗？",
        a: "可以。考试课程遵循各自的考试，例如 SAT、ACT、AP 微积分、雅思、托福、剑桥系列、大学英语四六级和 HSK。把考试日期设为课程的截止日期，就能看到进度够不够。",
      },
      {
        q: "怎么付费？",
        a: "成年人为自己付费，可以选一个学科或全部学科，按月或按年。详情见价格页面。",
      },
    ],
  },
  families: {
    title: "家庭与在家上学",
    description:
      "面向家庭的 Great Academy：不需要邮箱的孩子账号，家长设定的目标，家长能看到的每个孩子的学习，以及遵循学校课程标准、适合在家上学或配合学校学习的年级课程。",
    eyebrow: "家庭与在家上学",
    heading: "孩子按自己的节奏学，你看得见进展。",
    lead: "每个孩子每天都有根据自己的回答安排的课程。你决定目标和课程，看到他们做了什么，而不必自己备课或批改作业。",
    accountsTitle: "孩子和青少年的账号",
    accounts: [
      {
        title: "由你添加孩子",
        body: "家长先创建自己的账号，通过付款证明自己是成年人，再为孩子添加一个档案：名字、用户名和密码。孩子不需要提供邮箱或手机号。",
      },
      {
        title: "青少年可以自己开始",
        body: "青少年可以自己注册。他们的账号会显示一个邀请家长的代码，家长用它关注孩子，并为孩子购买计划。",
      },
      {
        title: "只有成年人付费",
        body: "计划按学习者计算，可选一个学科或全部学科。添加孩子之前购买的计划，会给到你添加的下一个孩子。",
      },
    ],
    decideTitle: "由你决定的事",
    decideIntro: "孩子的事由家长决定，孩子的任何一位家长都可以决定。孩子能看到每项决定，并看到“由家长决定”。",
    decide: [
      {
        title: "课程",
        body: "为了新目标，或者课程太易、太难时更换课程。进度会保留，并显示新课程中哪些主题已经掌握。",
      },
      {
        title: "每周目标",
        body: "每个学科、一周每天要获得的 XP。",
      },
      {
        title: "截止日期",
        body: "课程应当何时学完。预测随后会说明进度够不够。",
      },
      {
        title: "重新开始",
        body: "长时间中断后重新诊断；如果有在外部帮助下完成的学习，可以重置知识档案。",
      },
    ],
    seeTitle: "你能看到什么",
    see: [
      {
        title: "每个孩子一目了然",
        body: "每个孩子的学科，以及今天和本周的 XP 与目标的对比。",
      },
      {
        title: "最近的学习",
        body: "任何已完成的新课、复习或测验，只读，和孩子当时看到的一样，包括每个回答和解答。",
      },
      {
        title: "完整的诊断",
        body: "每道题、孩子的回答和解答。孩子自己的结果只显示判定了多少主题，以免打击他们。",
      },
      {
        title: "学习的走向",
        body: "每门课程的预测：按最近的进度，大概何时学完。",
      },
    ],
    homeTitle: "在家上学",
    home: [
      "每门年级课程都覆盖该年级的课程标准：数学和英语遵循美国共同核心标准，语文遵循教育部的课程标准。新课、复习和测验每天都为每个孩子安排好，不需要你来安排。",
      "因为课程遵循学校的课程标准，孩子随时可以入学或回到学校。每个孩子在每个学科都按自己的节奏学，准备好了就可以超出自己的年级。",
    ],
    schoolTitle: "配合学校学习",
    school: "对在校的孩子，诊断会找出前几年留下的漏洞，课程先补上再往前走。领先于班级的孩子可以按同样的标准继续往前，不用等班级。",
    privacyTitle: "孩子的数据",
    privacy:
      "孩子的账号没有邮箱和电话，你给孩子起的名字只有孩子和家长能看到。孩子的数据只用于教他们，不作他用；你可以在设置中下载或删除这些数据。隐私政策说明保留哪些数据、保留多久。",
    privacyLink: "隐私政策",
    pricingLink: "查看计划和价格",
  },
  faq: {
    title: "常见问题",
    description: "关于 Great Academy 的常见问题：开始一门课程、学习如何进行、课程和学科、家庭、计划和退款，以及隐私。",
    eyebrow: "常见问题",
    heading: "常见问题",
    lead: "这里没有你要的答案？文档里有更详细的说明。",
    docsLink: "阅读文档",
    groups: [
      {
        title: "开始",
        items: [
          {
            q: "应该从哪门课开始？",
            a: "孩子可以选所在年级的课程，或者你希望孩子学完的那门课；你自己学，就选想要掌握的那门课。诊断会找出已经掌握的内容，包括前面课程留下的漏洞，课程会先补上这些漏洞。",
          },
          {
            q: "成年人也能用吗？",
            a: "能。成年人为自己注册，学的是同样的课程：从中学数学到大学课程，为考试和工作学的英语，从第一批汉字学起的中文。",
          },
          {
            q: "诊断是什么？",
            a: "课程开始时一次 20 到 60 道题的分级测试。每个回答决定下一道题，进行中不评判每个回答。诊断可以跳过，课程就从它的第一个主题教起。",
          },
          {
            q: "可以免费试用吗？",
            a: "可以。每个账号注册后就是免费的，不需要银行卡：每个学科的入学诊断和 10 个新主题，以及它们的复习和小测，没有期限。购买计划后开放其余内容，包括由模型批改的写作、口语和对话。",
          },
        ],
      },
      {
        title: "学习",
        items: [
          {
            q: "需要花多少时间？",
            a: "1 XP 大约是一分钟专注的学习。刚开始可以每天 20 到 40 XP，每周 3 到 5 天。目标由你设定，课程会显示大概何时学完。",
          },
          {
            q: "有提示吗？",
            a: "没有。泄露答案的提示让练习显得更容易，却不会让人变得更好。取而代之的是讲解、例题，以及每个回答之后的完整解答。",
          },
          {
            q: "卡住了怎么办？",
            a: "一个知识点答错第三次，课就停下来，最多五道题。课程随后复习这个主题需要的先修内容，再让你重新学这节课。复习时可以先回看这节课再作答，得分少一些；也可以选“我不知道”直接看解答。",
          },
          {
            q: "为什么总是看到旧主题？",
            a: "因为记忆会消退。每个主题都会在你快要忘记之前回来，间隔越来越长。学习建立在它之上的新主题也算复习，所以大多数旧主题需要的单独复习并不多。",
          },
          {
            q: "测验是做什么的？",
            a: "每 150 XP 有一次八道限时题的测验，检查哪些内容真正记住了，交卷之前没有反馈。答错的主题随后立即复习。",
          },
          {
            q: "学习者必须和别人比赛吗？",
            a: "不必。每周联赛是可选的，默认关闭。参加的人，别人只能看到他们的用户名和本周的 XP。",
          },
        ],
      },
      {
        title: "课程和学科",
        items: [
          {
            q: "和学校教的内容一致吗？",
            a: "一致。年级课程遵循公开的课程标准：数学和英语母语课程遵循美国共同核心标准，英语外语课程遵循欧洲语言共同参考框架（CEFR），语文遵循教育部的课程标准。考试课程遵循各自的考试，例如 SAT、雅思和 HSK。",
          },
          {
            q: "可以更换课程吗？",
            a: "可以，随时都行。已经学会的内容会保留，更换时会显示新课程中哪些主题你已经掌握，以及大概何时学完。",
          },
          {
            q: "可以同时学几个学科吗？",
            a: "可以。每个学科是一个独立的空间，有自己的课程、目标和进度。单学科计划覆盖一个学科；全部学科计划覆盖所有学科。",
          },
          {
            q: "以后会有更多学科吗？",
            a: "会。我们会不断加入新学科，用同样的方式教学。全部学科计划包含以后加入的学科。",
          },
        ],
      },
      {
        title: "家庭",
        items: [
          {
            q: "可以用来在家上学吗？",
            a: "可以。每门年级课程都覆盖该年级的课程内容，新课、复习和测验为每个孩子分别安排。家长设定目标、查看每个孩子的学习，孩子随时可以入学或回到学校。",
          },
          {
            q: "孩子怎么获得账号？",
            a: "家长先创建自己的账号，再为孩子添加一个档案：名字、用户名和密码。青少年也可以自己注册，再用代码邀请家长。",
          },
          {
            q: "家长能看到什么？",
            a: "每个孩子的 XP 与目标的对比，以及任何已完成的任务，和孩子当时看到的一样，包括每个回答和解答，也包括诊断的每一道题。",
          },
        ],
      },
      {
        title: "计划和隐私",
        items: [
          {
            q: "费用是多少？可以退款吗？",
            a: "计划按学习者计算，可选一个学科或全部学科，按月或按年付费，详情见价格页面。每个学科都有免费部分可以先试，所以付款不予退款，法律另有规定的除外。",
          },
          {
            q: "孩子的费用由谁付？",
            a: "只有成年人付费。孩子从免费部分开始；需要更多内容时，家长为孩子购买计划并管理它：取消、查看收据。",
          },
          {
            q: "孩子的数据安全吗？",
            a: "孩子的账号没有邮箱和电话，你给孩子起的名字只有孩子和家长能看到。孩子的数据只用于教他们，不作他用；你可以在设置中下载或删除这些数据。隐私政策说明保留哪些数据、保留多久。",
          },
        ],
      },
    ],
  },
};

/** pagesText returns the wording of the explaining pages in a locale. */
export const pagesText = (locale: Locale): PagesText => (locale === "zh-CN" ? zh : en);

/** usePagesText returns the wording of the explaining pages in the reader's locale. */
export function usePagesText(): PagesText {
  const { locale } = useI18n();
  return pagesText(locale);
}
