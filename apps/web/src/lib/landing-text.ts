import { useI18n } from "./i18n.tsx";

/** TryQuestion is a question a visitor answers on the landing page, with what the course would say to each answer. */
export interface TryQuestion {
  /** prompt is the question, in Markdown. */
  prompt: string;
  options: readonly string[];
  correct: number;
  /** why says, for each option, what choosing it shows. */
  why: readonly string[];
  solution: string;
}

/** SubjectPitch is what the landing pages say about one subject. */
export interface SubjectPitch {
  /** tagline is the subject's promise in a line. */
  tagline: string;
  body: string;
  /** standards names what the subject's courses follow. */
  standards: string;
  /** points are what the subject teaches, three short lines. */
  points: readonly string[];
  /** title and description are the subject page's title and its description for search engines. */
  title: string;
  description: string;
  question: TryQuestion;
}

const en = {
  nav: {
    subjects: "Subjects",
    how: "How it works",
    parents: "For parents",
    pricing: "Pricing",
    about: "Our approach",
    blog: "Blog",
    docs: "Docs",
    courses: "Courses",
    menu: "Menu",
    start: "Get started",
    goToLearning: "Go to my learning",
  },
  eyebrow: "Adaptive learning · for children and adults · first grade to university",
  title: "Learn faster. Remember what you learn.",
  body: "Great Academy finds out what you, or your child, already know, teaches the next step in small pieces, and brings each topic back just before it would be forgotten. No time on what is known, no busywork, nothing lost: the fundamentals learned quickly, and time left to go further.",
  seeHow: "See how it works",
  promise: "For children and adults: learning on your own, homeschooling, or alongside school",
  facts: "In English and 简体中文 · In any browser, on a computer, tablet or phone",
  /** stats name the figures of the catalog, in order: subjects, courses, topics, knowledge points. */
  stats: [
    "subjects so far, with more on the way",
    "courses, from first grade to university",
    "topics, each taught in small steps",
    "knowledge points, the steps of those topics",
  ],
  preview: {
    course: "Algebra I",
    progress: "42% of the course",
    goal: "This week",
    goalValue: "96 / 120 XP",
    forecast: "On pace to finish by 12 June",
    next: "Up next",
    tasks: [
      { kind: "Lesson", title: "Solving two-step equations" },
      { kind: "Review", title: "Order of operations" },
      { kind: "Quiz", title: "Eight questions, old and new" },
    ],
  },
  subjectsTitle: "Mathematics, English and Chinese, with more to come",
  subjectsIntro:
    "Each subject has its own courses, progress and goals, and every grade course follows the curriculum of its grade, so a learner can step back into class at any time.",
  moreSubjects:
    "More subjects are on the way. Each new one is taught the same way: placed by a diagnostic, taught in small steps, and reviewed before it fades.",
  audienceTitle: "Learn more in less time",
  audienceIntro:
    "Much of the time spent studying is lost: on what is already known, on what is not yet within reach, and on what is forgotten a week later. Great Academy spends each minute where it counts, for every learner, so the fundamentals everything else rests on are learned quickly and kept. The time saved is yours: go further in the subject, take up another, or explore something of your own.",
  audiences: [
    {
      title: "Learning on your own",
      body: "Start in the right place, go at your own pace, and see how far you have come and when you will finish. No class to keep up with, and none to wait for.",
    },
    {
      title: "Adults, learning again",
      body: "Refresh what you once knew or learn what you never did: school mathematics before university courses, English for an exam or for work, Chinese from the first characters. What you remember is skipped, so no time goes to it.",
    },
    {
      title: "Homeschooling",
      body: "A full course for each grade, taught and reviewed step by step. You set the goals and see each child's progress; the course does the planning and the marking.",
    },
    {
      title: "Alongside school",
      body: "Grade courses follow the curriculum of their grade, so practice at home matches class. Gaps from earlier years are found and filled first, to catch up or to get ahead.",
    },
  ],
  time: {
    usual: "The usual way through a subject",
    ga: "The same subject on Great Academy",
    legend: ["New learning", "Review", "Already known", "Not yet within reach", "Forgotten, learned again", "Time to go further"],
    label:
      "Two ways through the same subject: the usual one spends time on what is already known, out of reach or forgotten; Great Academy's spends it on new learning and short reviews, and leaves time to go further.",
  },
  readApproach: "Read about our approach",
  explore: (subject: string) => `Explore ${subject}`,
  courseCount: (n: number) => (n === 1 ? "1 course" : `${n} courses`),
  topicCount: (n: number) => `${n.toLocaleString("en")} topics`,
  tryTitle: "Try a question",
  tryIntro: "This is how a lesson answers: what your answer shows, then the full solution.",
  tryLabel: "Try a question",
  check: "Check",
  right: "Correct",
  wrong: "Not quite",
  nextRight: "In a lesson, a second correct answer in a row on a new question of this kind finishes the step.",
  nextWrong:
    "In a lesson, you would get the solution and then a new question of this kind. If a lesson keeps not working, it stops early, and you review what it builds on before trying again.",
  again: "Try again",
  tryCta: "Find where to start",
  howTitle: "How it works",
  howIntro: "Every decision below is made for each learner from their own answers: no fixed pace and no busywork.",
  steps: [
    {
      title: "Start where you actually are",
      body: "A diagnostic checks what is known across the course and the topics it builds on. Mastered topics are skipped, and the gaps nobody knew about are filled.",
    },
    {
      title: "Learn in small steps",
      body: "Each topic is split into short steps, with an explanation and a worked example. Practice starts right away, and two correct answers in a row move on to the next step.",
    },
    {
      title: "Review just before you forget",
      body: "A model of memory schedules each review, further apart as a topic gets stronger. Harder topics practice earlier ones, and that counts, so fewer reviews are needed.",
    },
    {
      title: "Find out what really stuck",
      body: "About every 150 XP, a quiz of eight questions mixes recent and older topics, with no hints or feedback until the end. Anything missed is reviewed right away, and the quiz may then be retaken.",
    },
  ],
  parentsTitle: "Parents see the progress and set the pace",
  parentsIntro:
    "Add each child from your own account, or follow a teen who already learns here with their invitation code. You decide; they learn.",
  parentPoints: [
    {
      title: "Goals and a finish date",
      body: "Set the XP for each weekday and when the course should be done. The forecast says whether the pace is enough, and what would be.",
    },
    {
      title: "Warning signs, early",
      body: "Lessons failed often, tasks rushed, a lesson stuck, or days away from the course: each child's card shows it as soon as it happens.",
    },
    {
      title: "Your decisions",
      body: "Changing course, retaking the diagnostic and resetting progress are the guardian's to make. A child sees each decision and who makes it.",
    },
    {
      title: "Private by design",
      body: "A child signs in with a username, with no email or phone. Their data teaches them and nothing else: it trains no model and is never used for advertising. You can download or delete it at any time.",
    },
  ],
  guardianPreview: {
    title: "My learners",
    name: "Mia",
    today: "Today",
    week: "This week",
    sign: "Some tasks were rushed. Encourage slowing down.",
    subjects: [
      { mark: "∑", name: "Mathematics", today: "32 / 30 XP", week: "118 / 120 XP", share: 0.98 },
      { mark: "Aa", name: "English", today: "0 / 20 XP", week: "45 / 80 XP", share: 0.56 },
    ],
  },
  catalogTitle: "Find the course to start with",
  catalogIntro: "Courses connect through their prerequisites, so what is learned in one counts in the next.",
  seeCourses: "See every course",
  pricingTitle: "Simple pricing",
  pricingIntro: "Prices are per learner. A plan renews until you cancel, and runs to the end of what was paid.",
  monthly: "Monthly",
  yearly: "Yearly",
  yearlySaving: "about 15% less",
  perMonth: "/ month",
  perYear: "/ year",
  free: "Free",
  freeBody: "Every account starts here, with no card. Each subject without a plan keeps its free part for as long as you like.",
  freeIncluded: ["The diagnostic of every subject", "10 new topics per subject, with their reviews and quizzes"],
  freeNote: "Writing, speaking and conversations need a plan.",
  freePrice: "$0",
  compare: {
    title: "Compare the plans",
    feature: "What you get",
    price: "Price per learner",
    yes: "Included",
    no: "Not included",
    perMonthYear: (month: string, year: string) => `${month} a month or ${year} a year`,
    // Each row: what it is, then the free part, one subject and all subjects; true is a check, false a dash.
    rows: [
      {
        label: "Subjects",
        free: "Every subject, on its free part",
        one: "One subject of your choice",
        all: "Every subject, including those added later",
      },
      { label: "Courses", free: "Every course of each subject", one: "Every course of the subject", all: "Every course of every subject" },
      { label: "Diagnostic", free: true, one: true, all: true },
      { label: "New topics", free: "10 per subject", one: "All of them", all: "All of them" },
      { label: "Reviews and quizzes of what you learned", free: true, one: true, all: true },
      { label: "By Heart: characters, words and texts kept one by one", free: true, one: true, all: true },
      { label: "Writing read by AI, and speaking", free: false, one: true, all: true },
      { label: "Conversations", free: false, one: true, all: true },
      { label: "A guardian's view, goals and warning signs", free: true, one: true, all: true },
      { label: "Payment needed", free: "No", one: "Yes", all: "Yes" },
    ] as { label: string; free: string | boolean; one: string | boolean; all: string | boolean }[],
  },
  oneSubject: "One subject",
  oneSubjectBody: "Mathematics, English or Chinese, with every course of the subject.",
  allSubjects: "All subjects",
  allSubjectsBody: "Every subject, including those added later. Best for learning more than one.",
  included: [
    "Every course of the plan's subjects, from first grade to university",
    "Diagnostic, lessons, reviews and quizzes",
    "A guardian's view, goals and warning signs",
  ],
  refund:
    "Every account starts free, with no card: in each subject, the diagnostic and 10 new topics, with their reviews and quizzes. Since you can try first, payments are not refunded, except where the law requires.",
  refundLink: "Refund policy",
  faqTitle: "Questions",
  faq: [
    {
      q: "Which course should I start with?",
      a: "For a child, choose the course of their grade, or the one you want them to finish; for yourself, the course you want to master. The diagnostic finds what is already known, including gaps from earlier courses, and the course fills those gaps first.",
    },
    {
      q: "Is it for adults too?",
      a: "Yes. Adults sign up for themselves and learn on the same courses, from school mathematics to university courses, English for exams and work, and Chinese from the first characters. The diagnostic skips what you remember and finds what you have forgotten, so the time goes where it is needed.",
    },
    {
      q: "Does it follow what school teaches?",
      a: "Yes. Grade courses follow the published standards: the Common Core in mathematics and in English for native speakers, the CEFR for learners of English, and the Ministry of Education's curriculum standards in Chinese. Exam courses follow their exams, such as the SAT, IELTS and HSK.",
    },
    {
      q: "How much time does it take?",
      a: "One XP is about a minute of focused work. A good place to start is 20 to 40 XP a day, 3 to 5 days a week. The goals are yours to set, and the course shows when it is likely to be finished.",
    },
    {
      q: "Are there hints?",
      a: "No. Hints that give away the answer make practice feel easier without making anyone better. When help is needed, there are explanations, worked examples and full solutions instead.",
    },
    {
      q: "What does it cost, and can I get a refund?",
      a: "Plans are per learner, for one subject or for all of them, paid monthly or yearly; the Pricing page has the details. Every subject has a free part to try first, so payments are not refunded, except where the law requires.",
    },
    {
      q: "Can we use it for homeschooling?",
      a: "Yes. Each grade course covers the curriculum of its grade, with lessons, reviews and quizzes planned for each learner. A guardian sets the goals and sees each child's progress, and since the courses follow school standards, a learner can join or return to school at any time.",
    },
    {
      q: "Will there be more subjects?",
      a: "Yes. We keep adding subjects, each a space of its own and taught the same way. The all-subjects plan includes the subjects added later.",
    },
    {
      q: "Is my child's data safe?",
      a: "A child's account has no email, phone or real name. Their data is used to teach them and nothing else, and you can download or delete it from Settings. The privacy policy says what is kept and for how long.",
    },
    {
      q: "Do learners have to compete with others?",
      a: "No. Weekly leagues are optional and off by default. Those who join are seen by others only by their username and their XP for the week.",
    },
    {
      q: "Which devices does it work on?",
      a: "Any modern browser on a computer, tablet or phone, in English or Simplified Chinese.",
    },
  ],
  endTitle: "Find out where to begin",
  endBody: "Create an account, choose a course, and the diagnostic shows where to start.",
  footer: {
    subjects: "Subjects",
    product: "Great Academy",
    legal: "Legal",
    terms: "Terms",
    refunds: "Refunds",
    privacy: "Privacy",
    signIn: "Sign in",
    moreSoon: "More on the way",
    contact: "Contact",
    support: "Customer support",
    privacyContact: "Privacy questions",
    contactLine: "Questions or need help? Email",
  },
  subjectHow: "How a course teaches",
  subjectCourses: (subject: string) => `Courses of ${subject}`,
  subjectStandards: "Follows",
  subjects: {
    math: {
      tagline: "From counting to calculus, and on to university",
      body: "Grade courses from first grade through high school, exam preparation for the SAT, ACT and AP Calculus, refreshers for adults, and university courses from calculus to real analysis.",
      standards: "Common Core State Standards; SAT, ACT and AP Calculus",
      points: [
        "Every answer gets a full, step-by-step solution",
        "Multistep problems, graphs and a math keyboard",
        "Integrated and honors courses",
      ],
      title: "Mathematics, from first grade to university",
      description:
        "Adaptive mathematics from first grade to university: a diagnostic finds where to start, lessons teach in small steps, and reviews come just before you would forget.",
      question: {
        prompt: "Solve $3x + 5 = 20$.",
        options: ["$x = 5$", "$x = 15$", "$x = \\frac{25}{3}$", "$x = \\frac{5}{2}$"],
        correct: 0,
        why: [
          "You undid the addition, then the multiplication.",
          "This is $3x$, not $x$: the last step, dividing by 3, is still to do.",
          "This adds 5 to both sides, but undoing $+5$ takes subtracting 5.",
          "This treats $3x + 5$ as $8x$, but $3x$ and $5$ are not like terms.",
        ],
        solution: "$3x + 5 = 20$, so $3x = 15$, so $x = 5$.",
      },
    },
    english: {
      tagline: "Listening, speaking, reading and writing, together",
      body: "Kindergarten, phonics and grade courses for native speakers through college writing, levels Pre-A1 to C2 for learners of English, a course for adults starting out, and courses for IELTS, TOEFL, the Cambridge exams, Zhongkao, Gaokao, CET-4 and CET-6.",
      standards: "Common Core ELA, the CEFR, and China's English curriculum standards",
      points: [
        "Units built on themes, with passages read aloud",
        "Speaking and writing practiced, not only grammar",
        "Exam courses with the exams' own tasks",
        "Every word kept by heart, with American and British recordings",
      ],
      title: "English, from phonics to IELTS and TOEFL",
      description:
        "Adaptive English for native speakers and learners: phonics, grade courses, CEFR levels Pre-A1 to C2, and IELTS, TOEFL, Cambridge, Gaokao English and CET.",
      question: {
        prompt: "Choose the word that completes the sentence: *She ___ to school by bus every day.*",
        options: ["goes", "go", "going", "gone"],
        correct: 0,
        why: [
          "With *she* and a habit, the present simple takes *-s*: *goes*.",
          "*Go* fits *I*, *you*, *we* and *they*, but *she* takes *goes*.",
          "*Going* needs a form of *be* before it, as in *she is going*.",
          "*Gone* needs *has* before it, as in *she has gone*.",
        ],
        solution: "*Every day* tells of a habit, so the present simple: *she goes*.",
      },
    },
    chinese: {
      tagline: "Characters, reading and recitation, from grade 1 to HSK",
      body: "Native Chinese from grade 1 through senior high school, pinyin and courses for heritage learners, nine levels for learners of Chinese, and HSK 1 to 7–9 and Gaokao Chinese.",
      standards: "China's national Chinese curriculum standards; HSK 3.0",
      points: [
        "Characters learned by their parts, with stroke order",
        "Every character, word and recited text kept by heart",
        "Heritage courses for children who speak it at home",
      ],
      title: "Chinese, from grade 1 to HSK",
      description:
        "Adaptive Chinese for native speakers, heritage learners and learners of Chinese: grade courses from grade 1 to senior high school, nine levels, and HSK 1 to 7–9.",
      question: {
        prompt: "Choose the character for the gap: 这对双胞胎长得太像了，我分＿不出谁是哥哥。",
        options: ["辨", "辩", "辫", "瓣"],
        correct: 0,
        why: [
          "辨 has a dot and a stroke in the middle: to tell apart. That is what the sentence needs.",
          "辩 has 言 in the middle: to argue. That does not fit the sentence, which needs 分辨, to tell apart.",
          "辫 has 纟 in the middle: a plait. That does not fit the sentence, which needs 分辨, to tell apart.",
          "瓣 has 瓜 in the middle: a petal or a segment. That does not fit the sentence, which needs 分辨, to tell apart.",
        ],
        solution:
          "The gap must mean *to tell apart*: 分辨. 辨, with a dot and a stroke in the middle, means just that: 这对双胞胎长得太像了，我分辨不出谁是哥哥。",
      },
    },
    physics: {
      tagline: "Motion, forces, energy and fields, from grade 8 to university",
      body: "Middle-school physics, senior high school physics and Gaokao physics, AP Physics 1, 2 and C, and university courses from introductory physics to classical mechanics, electromagnetism, quantum mechanics and statistical physics.",
      standards: "China's physics curriculum standards, the College Board's AP course descriptions, and university syllabi",
      points: [
        "Answers with their units, typed on a keyboard of units",
        "Force diagrams drawn with arrows and checked",
        "Experiments read from instruments and their data processed",
      ],
      title: "Physics, from middle school to university",
      description:
        "Adaptive physics from middle school to university: senior high school and Gaokao physics, AP Physics 1, 2 and C, and university mechanics, electromagnetism, quantum and statistical physics.",
      question: {
        prompt: "A car starts from rest and reaches $20\\ \\mathrm{m/s}$ in $4\\ \\mathrm{s}$. What is its average acceleration?",
        options: ["$5\\ \\mathrm{m/s^2}$", "$80\\ \\mathrm{m/s^2}$", "$0.2\\ \\mathrm{m/s^2}$", "$20\\ \\mathrm{m/s^2}$"],
        correct: 0,
        why: [
          "Acceleration is the change in velocity over the time: $20 / 4 = 5$ metres per second, each second.",
          "This multiplies the speed by the time, but acceleration divides the change in velocity by the time.",
          "This divides the time by the speed; it is the other way round: the change in velocity over the time.",
          "This is the final speed, not how fast it changed: the change of $20\\ \\mathrm{m/s}$ took $4\\ \\mathrm{s}$.",
        ],
        solution: "$a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{20\\ \\mathrm{m/s} - 0}{4\\ \\mathrm{s}} = 5\\ \\mathrm{m/s^2}$.",
      },
    },
  } satisfies Record<string, SubjectPitch>,
};

/** LandingText is the wording of the landing page and the subjects' pages. */
export type LandingText = typeof en;

const zh: LandingText = {
  nav: {
    subjects: "学科",
    how: "学习方式",
    parents: "家长",
    pricing: "价格",
    about: "我们的理念",
    blog: "博客",
    docs: "文档",
    courses: "课程",
    menu: "菜单",
    start: "开始学习",
    goToLearning: "进入我的学习",
  },
  eyebrow: "自适应学习 · 孩子和成年人都适用 · 从小学一年级到大学",
  title: "学得更快，记得更牢。",
  body: "Great Academy 先弄清你或孩子已经会什么，再把下一步拆成小块来教，并在快要忘记之前安排复习。不在已会的内容上花时间，没有无用功，学过的不会丢：快速掌握基础知识，留出时间走得更远。",
  seeHow: "了解学习方式",
  promise: "孩子和成年人都适用：自学、在家上学，或配合学校",
  facts: "支持 English 和简体中文 · 电脑、平板和手机的浏览器都能用",
  stats: ["个学科，并在持续增加", "门课程，从小学一年级到大学", "个主题，每个都拆成小步来教", "个知识点，也就是这些主题里的一个个小步"],
  preview: {
    course: "代数 I",
    progress: "已完成课程的 42%",
    goal: "本周",
    goalValue: "96 / 120 XP",
    forecast: "按当前进度，6 月 12 日前学完",
    next: "接下来",
    tasks: [
      { kind: "课程", title: "解两步方程" },
      { kind: "复习", title: "运算顺序" },
      { kind: "测验", title: "八道题，新旧知识混合" },
    ],
  },
  subjectsTitle: "数学、英语、语文，更多学科陆续加入",
  subjectsIntro: "每个学科有自己的课程、进度和目标；每门年级课程都遵循本年级的课程标准，学习者随时可以回到学校的进度。",
  moreSubjects: "更多学科正在陆续加入。每个新学科都用同样的方式来教：先诊断找到起点，再小步教学，在遗忘之前安排复习。",
  audienceTitle: "用更少的时间，学会更多",
  audienceIntro:
    "很多学习时间都浪费掉了：花在已经会的内容上，花在还够不着的内容上，花在一周后就忘掉的内容上。Great Academy 为每位学习者把每一分钟都用在刀刃上，让一切所依赖的基础知识学得快、留得住。省下的时间由你支配：在这个学科走得更远，开始另一个学科，或者去探索自己感兴趣的东西。",
  audiences: [
    {
      title: "自学",
      body: "从合适的地方开始，按自己的节奏学，随时看到学了多少、预计什么时候学完。不用追赶班级，也不用等别人。",
    },
    {
      title: "成年人重新学习",
      body: "复习曾经学过的，或者学从没学过的：先补中学数学再学大学课程，为考试或工作学英语，从第一批汉字学起中文。记得的内容直接跳过，不在上面花时间。",
    },
    {
      title: "在家上学",
      body: "每个年级都有完整的课程，一步一步地教、一遍一遍地复习。你来设定目标、查看每个孩子的进度；排课和批改交给课程。",
    },
    {
      title: "配合学校",
      body: "年级课程遵循本年级的课程标准，在家的练习和课堂内容一致。先找出并补上以前年级留下的漏洞，再追上或超前。",
    },
  ],
  time: {
    usual: "通常学完一个学科",
    ga: "在 Great Academy 学同一个学科",
    legend: ["新内容", "复习", "已经会的", "还够不着的", "忘了又重学", "留出来走得更远的时间"],
    label:
      "同一个学科的两种学法：通常的学法把时间花在已经会的、还够不着的和忘掉的内容上；Great Academy 只花在新内容和简短的复习上，留出时间走得更远。",
  },
  readApproach: "了解我们的理念",
  explore: (subject) => `了解${subject}`,
  courseCount: (n) => `${n} 门课程`,
  topicCount: (n) => `${n.toLocaleString("zh-CN")} 个知识点`,
  tryTitle: "试做一题",
  tryIntro: "课程就是这样回应每个答案的：先说明这个答案说明了什么，再给出完整解答。",
  tryLabel: "试做一题",
  check: "检查",
  right: "正确",
  wrong: "不太对",
  nextRight: "在课程中，同类新题连续第二次答对，就完成这一步。",
  nextWrong: "在课程中，你会先看到解答，再做一道同类新题。如果一节课一直学不会，它会提前结束，先复习它所依赖的内容，再重新尝试。",
  again: "再试一次",
  tryCta: "找到起点",
  howTitle: "学习方式",
  howIntro: "下面的每个决定，都是根据每位学习者自己的作答做出的：没有固定的进度，也没有无用的重复。",
  steps: [
    {
      title: "从真实的水平开始",
      body: "诊断测试检查整门课程及其前置知识点的掌握情况。已经掌握的内容直接跳过，连自己都不知道的漏洞会被补上。",
    },
    {
      title: "小步学习",
      body: "每个知识点都拆成几个小步骤，配有讲解和例题。学完马上练习，连续答对两题就进入下一步。",
    },
    {
      title: "在快要忘记之前复习",
      body: "记忆模型安排每一次复习，知识点掌握得越牢，复习间隔越长。更难的知识点会练到之前的内容，这也算作复习，所以需要的复习更少。",
    },
    {
      title: "检验真正记住了什么",
      body: "大约每获得 150 XP，会有一次八道题的测验，混合新旧知识点，结束前没有提示和反馈。答错的内容会立即复习，之后可以重新测验。",
    },
  ],
  parentsTitle: "家长看得见进度，定得了节奏",
  parentsIntro: "在自己的账户里添加每个孩子，或者用已经在这里学习的青少年的邀请码关注他们。你来决定，他们来学习。",
  parentPoints: [
    {
      title: "目标和完成日期",
      body: "为每个工作日设定 XP 目标，并设定课程的完成日期。进度预测会告诉你当前节奏够不够，以及需要多少才够。",
    },
    {
      title: "及早发现预警",
      body: "课程经常没通过、做题敷衍、某节课卡住，或者连续几天没有学习：一旦出现，孩子的卡片上就会显示。",
    },
    {
      title: "由你来决定",
      body: "换课、重新诊断和重置进度都由监护人决定。孩子能看到每个决定，以及由谁来做。",
    },
    {
      title: "从设计上保护隐私",
      body: "孩子用用户名登录，不需要邮箱或手机号。孩子的数据只用于教孩子本人：不训练任何模型，也绝不用于广告。你随时可以下载或删除这些数据。",
    },
  ],
  guardianPreview: {
    title: "我的学习者",
    name: "小米",
    today: "今天",
    week: "本周",
    sign: "有些任务做得太匆忙，建议提醒放慢速度。",
    subjects: [
      { mark: "∑", name: "数学", today: "32 / 30 XP", week: "118 / 120 XP", share: 0.98 },
      { mark: "Aa", name: "英语", today: "0 / 20 XP", week: "45 / 80 XP", share: 0.56 },
    ],
  },
  catalogTitle: "找到从哪门课开始",
  catalogIntro: "课程之间通过前置知识相连，在一门课中学会的内容，在下一门课中同样算数。",
  seeCourses: "查看全部课程",
  pricingTitle: "价格简单透明",
  pricingIntro: "价格按每位学习者计算。方案会自动续费，直到你取消；取消后可以用到已付费期限结束。",
  monthly: "按月",
  yearly: "按年",
  yearlySaving: "约省 15%",
  perMonth: "/ 月",
  perYear: "/ 年",
  free: "免费",
  freeBody: "每个账号都从这里开始，不需要银行卡。没有方案的学科一直保留免费部分，想用多久都可以。",
  freeIncluded: ["每个学科的入学诊断", "每个学科 10 个新主题，以及它们的复习和小测"],
  freeNote: "写作、口语和对话需要方案。",
  freePrice: "$0",
  compare: {
    title: "方案对比",
    feature: "包含内容",
    price: "每位学习者的价格",
    yes: "包含",
    no: "不包含",
    perMonthYear: (month, year) => `每月 ${month} 或每年 ${year}`,
    rows: [
      { label: "学科", free: "每个学科的免费部分", one: "任选一个学科", all: "所有学科，包括以后新增的" },
      { label: "课程", free: "每个学科的全部课程", one: "这个学科的全部课程", all: "所有学科的全部课程" },
      { label: "入学诊断", free: true, one: true, all: true },
      { label: "新主题", free: "每个学科 10 个", one: "全部", all: "全部" },
      { label: "已学内容的复习和小测", free: true, one: true, all: true },
      { label: "积累：字、词和背诵篇目逐个记牢", free: true, one: true, all: true },
      { label: "AI 批改的写作，以及口语", free: false, one: true, all: true },
      { label: "对话", free: false, one: true, all: true },
      { label: "监护人视图、目标和预警", free: true, one: true, all: true },
      { label: "需要付款", free: "不需要", one: "需要", all: "需要" },
    ],
  },
  oneSubject: "单个学科",
  oneSubjectBody: "数学、英语或语文任选其一，包含这个学科的所有课程。",
  allSubjects: "全部学科",
  allSubjectsBody: "所有学科，包括以后新增的学科。适合学习不止一个学科。",
  included: ["方案所含学科的全部课程，从小学一年级到大学", "诊断、课程、复习和测验", "家长视图、目标和预警"],
  refund:
    "每个账号注册后就是免费的，不需要银行卡：每个学科的入学诊断和 10 个新主题，以及它们的复习和小测。因为可以先试再买，付款不予退款，法律另有规定的除外。",
  refundLink: "退款政策",
  faqTitle: "常见问题",
  faq: [
    {
      q: "应该从哪门课开始？",
      a: "孩子可以选所在年级的课程，或者你希望孩子学完的那门课；你自己学，就选想要掌握的那门课。诊断会找出已经掌握的内容，包括前面课程留下的漏洞，课程会先补上这些漏洞。",
    },
    {
      q: "成年人也能用吗？",
      a: "能。成年人为自己注册，学的是同样的课程：从中学数学到大学课程，为考试和工作学的英语，从第一批汉字学起的中文。诊断会跳过你还记得的内容，找出已经忘掉的内容，让时间花在需要的地方。",
    },
    {
      q: "和学校教的一致吗？",
      a: "一致。年级课程遵循公开的课程标准：数学和英语母语课程遵循美国共同核心标准，英语外语课程遵循欧洲语言共同参考框架（CEFR），语文遵循教育部的课程标准。考试课程遵循各自的考试，例如 SAT、雅思和 HSK。",
    },
    {
      q: "每天需要多少时间？",
      a: "1 XP 大约相当于一分钟专注的学习。建议从每天 20 到 40 XP、每周 3 到 5 天开始。目标由你来定，课程会显示预计什么时候学完。",
    },
    {
      q: "有提示吗？",
      a: "没有。直接透露答案的提示会让练习看起来更容易，却不会让人真正进步。需要帮助时，有讲解、例题和完整的解答。",
    },
    {
      q: "价格是多少？可以退款吗？",
      a: "方案按每位学习者计算，可以选一个学科或全部学科，按月或按年付费，详见“价格”页面。每个学科都有免费部分可以先试，所以付款不予退款，法律另有规定的除外。",
    },
    {
      q: "可以用来在家上学吗？",
      a: "可以。每门年级课程覆盖本年级的课程标准，课程会为每位学习者安排新课、复习和测验。监护人设定目标、查看每个孩子的进度；因为课程遵循学校的标准，学习者随时可以进入或回到学校。",
    },
    {
      q: "以后会有更多学科吗？",
      a: "会。我们会持续添加学科，每个学科都有自己的空间，用同样的方式来教。“全部学科”方案包含以后加入的学科。",
    },
    {
      q: "孩子的数据安全吗？",
      a: "孩子的账户没有邮箱、手机号或真实姓名。孩子的数据只用于教孩子本人，你可以在“设置”中下载或删除。隐私政策说明了保存哪些数据、保存多久。",
    },
    {
      q: "必须和别人比赛吗？",
      a: "不必。每周排行榜是可选的，默认关闭。加入后，别人只能看到你的用户名和本周的 XP。",
    },
    {
      q: "支持哪些设备？",
      a: "电脑、平板和手机上的任何现代浏览器都可以使用，支持英文和简体中文。",
    },
  ],
  endTitle: "看看该从哪里开始",
  endBody: "创建账户，选择一门课程，诊断会告诉你从哪里开始。",
  footer: {
    subjects: "学科",
    product: "Great Academy",
    legal: "法律",
    terms: "条款",
    refunds: "退款",
    privacy: "隐私",
    signIn: "登录",
    moreSoon: "更多学科陆续加入",
    contact: "联系我们",
    support: "客服邮箱",
    privacyContact: "隐私问题",
    contactLine: "有问题或需要帮助？请发邮件至",
  },
  subjectHow: "课程如何教学",
  subjectCourses: (subject) => `${subject}的课程`,
  subjectStandards: "遵循",
  subjects: {
    math: {
      tagline: "从数数到微积分，一直到大学",
      body: "从小学一年级到高中的年级课程，SAT、ACT 和 AP 微积分的备考课程，面向成年人的复习课程，以及从微积分到实分析的大学课程。",
      standards: "美国共同核心州立标准；SAT、ACT 和 AP 微积分",
      points: ["每道题都有完整的分步解答", "多步骤问题、函数图像和数学键盘", "整合数学和荣誉课程"],
      title: "数学，从小学一年级到大学",
      description: "从小学一年级到大学的自适应数学：诊断找到起点，课程小步教学，在快要忘记之前安排复习。",
      question: {
        prompt: "解方程 $3x + 5 = 20$。",
        options: ["$x = 5$", "$x = 15$", "$x = \\frac{25}{3}$", "$x = \\frac{5}{2}$"],
        correct: 0,
        why: [
          "你先消去了加法，再消去了乘法。",
          "这是 $3x$ 的值，不是 $x$：最后一步除以 3 还没做。",
          "这是两边同时加 5，但消去 $+5$ 需要减去 5。",
          "这把 $3x + 5$ 当成了 $8x$，但 $3x$ 和 $5$ 不是同类项。",
        ],
        solution: "$3x + 5 = 20$，所以 $3x = 15$，所以 $x = 5$。",
      },
    },
    english: {
      tagline: "听、说、读、写一起学",
      body: "面向母语者的幼儿园、自然拼读和年级课程，一直到大学写作；面向外语学习者的 Pre-A1 到 C2 级别；从零开始的成人课程；以及雅思、托福、剑桥系列、中考、高考和大学英语四六级课程。",
      standards: "美国共同核心英语标准、CEFR，以及中国的英语课程标准",
      points: [
        "按主题组织单元，课文配有朗读",
        "练习口语和写作，而不只是语法",
        "考试课程使用考试本身的题型",
        "每个单词逐个记牢，配美式和英式录音",
      ],
      title: "英语，从自然拼读到雅思和托福",
      description: "面向母语者和外语学习者的自适应英语：自然拼读、年级课程、CEFR Pre-A1 到 C2，以及雅思、托福、剑桥、高考英语和四六级。",
      question: {
        prompt: "选择能补全句子的词：*She ___ to school by bus every day.*",
        options: ["goes", "go", "going", "gone"],
        correct: 0,
        why: [
          "主语是 *she*，又是习惯性动作，一般现在时要加 *-s*：*goes*。",
          "*go* 用于 *I*、*you*、*we* 和 *they*，*she* 要用 *goes*。",
          "*going* 前面需要 *be* 的某种形式，例如 *she is going*。",
          "*gone* 前面需要 *has*，例如 *she has gone*。",
        ],
        solution: "*every day* 表示习惯，所以用一般现在时：*she goes*。",
      },
    },
    chinese: {
      tagline: "识字、阅读和背诵，从一年级到 HSK",
      body: "从小学一年级到高中的语文课程，拼音课程和面向华裔家庭孩子的继承语课程，面向中文学习者的九个级别，以及 HSK 1 到 7–9 级和高考语文。",
      standards: "教育部语文课程标准；HSK 3.0",
      points: ["按部件和笔顺学汉字", "每个字、词和背诵篇目都逐个记牢", "为在家说中文的孩子设计的继承语课程"],
      title: "语文，从一年级到 HSK",
      description: "面向母语者、华裔家庭孩子和中文学习者的自适应语文：从小学一年级到高中的年级课程、九个级别，以及 HSK 1 到 7–9 级。",
      question: {
        prompt: "选字填空：这对双胞胎长得太像了，我分＿不出谁是哥哥。",
        options: ["辨", "辩", "辫", "瓣"],
        correct: 0,
        why: [
          "“辨”中间是点撇，意思是分清楚，正是这个词要的意思。",
          "“辩”中间是言，意思是用话争论，放进句子里讲不通，这里要的是“分辨”。",
          "“辫”中间是绞丝，意思是编起来的头发，放进句子里讲不通，这里要的是“分辨”。",
          "“瓣”中间是瓜，意思是花或果实的一片，放进句子里讲不通，这里要的是“分辨”。",
        ],
        solution: "空里要的是“分清楚”的意思，也就是“分辨”。“辨”中间是点撇，意思是分清楚：这对双胞胎长得太像了，我分辨不出谁是哥哥。",
      },
    },
    physics: {
      tagline: "运动、力、能量和场，从初二到大学",
      body: "初中物理、高中物理和高考物理，AP 物理 1、2 和 C，以及从大学物理到理论力学、电动力学、量子力学和统计物理的大学课程。",
      standards: "教育部物理课程标准、美国大学理事会 AP 课程说明和大学教学大纲",
      points: ["答案连同单位一起作答，有专门的单位键盘", "用箭头画受力图并自动判分", "读仪器示数、处理实验数据"],
      title: "物理，从初中到大学",
      description: "从初中到大学的自适应物理：高中和高考物理，AP 物理 1、2 和 C，以及大学的力学、电磁学、量子力学和统计物理。",
      question: {
        prompt: "一辆汽车从静止出发，$4\\ \\mathrm{s}$ 后速度达到 $20\\ \\mathrm{m/s}$。它的平均加速度是多少？",
        options: ["$5\\ \\mathrm{m/s^2}$", "$80\\ \\mathrm{m/s^2}$", "$0.2\\ \\mathrm{m/s^2}$", "$20\\ \\mathrm{m/s^2}$"],
        correct: 0,
        why: [
          "加速度是速度的变化量除以所用时间：$20 / 4 = 5$，即每秒速度增加 $5\\ \\mathrm{m/s}$。",
          "这是把速度乘以时间，而加速度要用速度的变化量除以时间。",
          "这是用时间除以速度，除反了：应当用速度的变化量除以时间。",
          "这是末速度，不是速度变化的快慢：速度改变 $20\\ \\mathrm{m/s}$ 用了 $4\\ \\mathrm{s}$。",
        ],
        solution: "$a = \\dfrac{\\Delta v}{\\Delta t} = \\dfrac{20\\ \\mathrm{m/s} - 0}{4\\ \\mathrm{s}} = 5\\ \\mathrm{m/s^2}$。",
      },
    },
  },
};

/** useLandingText returns the wording of the landing pages in the current locale. */
export function useLandingText(): LandingText {
  return useI18n().locale === "zh-CN" ? zh : en;
}

/** landingText returns the wording of the landing pages in a locale, for a page's head, which is written outside React. */
export function landingText(locale: string): LandingText {
  return locale === "zh-CN" ? zh : en;
}
