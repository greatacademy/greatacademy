import { useI18n } from "./i18n.tsx";
import type { Locale } from "./locale.ts";

/** Principle is one of the ideas the courses are built on, with what it means for a learner. */
export interface Principle {
  title: string;
  body: string;
}

const en = {
  about: {
    title: "Our approach",
    description:
      "Why Great Academy exists, how it helps people learn faster, and the principles every course is built on: for children and adults, on their own, at home or alongside school.",
    eyebrow: "Our approach",
    heading: "Learn faster, and remember for good",
    lead: "Most people can learn far more, and far faster, than school or study on their own usually allows. The time goes to what is already known, to what is out of reach, and to what is forgotten a week later. Great Academy exists to spend every minute of learning where it counts, for children and adults alike, so the fundamentals are learned quickly and kept, and there is time to go further.",
    visionTitle: "What we believe",
    vision: [
      "The fundamentals carry everything else. Algebra, close reading and clear writing open every later subject, and no tool replaces knowing them: tools, AI among them, reward those who do.",
      "Everyone can learn far more than they do, when teaching meets them where they are. The obstacle is rarely ability. It is a missing prerequisite nobody noticed, a pace that is too fast or too slow, and practice that stops before anything is remembered.",
      "Good tutoring has always worked this way, and it has always been scarce. Software can make it plentiful, for a child in first grade and for an adult coming back to a subject.",
    ],
    nativeTitle: "A tutor's attention, for every learner",
    nativeIntro:
      "Great Academy does what a good tutor does: it pays attention, with AI where it helps. It never does the learning for the learner.",
    native: [
      {
        title: "It knows what each learner knows",
        body: "Every course is a map of topics and the prerequisites between them. Each answer updates what the learner has mastered, what is fading, and what they are ready for next.",
      },
      {
        title: "It decides what to do next",
        body: "A lesson on a new topic, a review of an old one, or a quiz: chosen for each learner, every time, from their own answers. Nobody waits for the class, and nobody is left behind by it.",
      },
      {
        title: "It reads the work, not just the answer",
        body: "Where a language course asks for writing, AI reads what the learner wrote against the course's standard and says what to fix. The verdict is checked, and the bar is never lowered.",
      },
      {
        title: "It does not hand out answers",
        body: "No hints that give away the solution and no shortcut through the practice. Help comes as explanations, worked examples and full solutions, after the learner has tried.",
      },
    ],
    principlesTitle: "The principles behind every course",
    principlesIntro:
      "They come from decades of research on how people learn, and from teachers and tutors who put it into practice. None of them is new. Applying all of them, to every learner, every day, is what software makes possible.",
    principles: [
      {
        title: "Start from what you know",
        body: "A diagnostic finds what a learner already knows, including gaps from earlier years, so no time goes to what is mastered and nothing rests on what is missing.",
      },
      {
        title: "Master before moving on",
        body: "A topic opens only when the topics it depends on are learned. Building on solid ground is slower for a day and much faster for a year.",
      },
      {
        title: "Small steps, done by the learner",
        body: "Each topic is taught in small pieces: a worked example, then questions to answer. Recalling and doing teaches far more than reading or watching.",
      },
      {
        title: "Review just before forgetting",
        body: "Reviews come back at growing intervals, timed to each learner and topic. Practice on an advanced topic counts for the simpler ones inside it, so fewer explicit reviews are needed.",
      },
      {
        title: "Mix what is practised",
        body: "Quizzes mix old and new topics, so a learner learns to recognise which idea a question needs, as they must in an exam and in life.",
      },
      {
        title: "Effort that counts, no busywork",
        body: "XP measures focused work: about one XP for a minute. Goals are set in XP, and nothing asks for more repetition than learning needs.",
      },
      {
        title: "Keep the bar where it belongs",
        body: "Questions are as hard as the topic is. When a learner struggles, the course steps back to what the topic depends on, instead of making the topic easier.",
      },
      {
        title: "Follow the school standards",
        body: "Grade courses follow the published curriculum of their grade, so a learner who studies at home can join or return to school at any time.",
      },
    ] satisfies Principle[],
    forTitle: "For every way of learning",
    forIntro:
      "Children and adults learn on the same courses, whatever their school life looks like. Guardians see a child's progress and set the goals; learners do the learning.",
    researchTitle: "On whose shoulders",
    researchIdeas: ["Mastery learning", "Spaced repetition", "Retrieval practice", "Interleaving"],
    research: [
      "Mastery learning, spaced repetition, retrieval practice and interleaving are among the best-tested ideas in the science of learning. Math Academy showed that they can run an entire mathematics curriculum, adaptively, for each student, adults learning university mathematics among them, and much of how our courses decide what comes next follows the path it opened.",
      "We take that approach further: to every subject, starting with mathematics, English and Chinese; to learners in two languages; to the youngest grades, to university and to adults; and with AI that can read what a learner writes. One way of learning, as subjects keep being added.",
    ],
    notTitle: "What we will not do",
    not: [
      "Show ads, or use a learner's data for anything but teaching them.",
      "Ask a child for an email address, a phone number or a real name.",
      "Keep learners on a screen with tricks. Leagues are optional and off by default.",
      "Pretend learning is easy. It takes effort; we make sure the effort counts.",
    ],
    closing: "Find out where to begin",
  },
  courses: {
    title: "Courses",
    description:
      "Every course of Great Academy, by subject: mathematics from first grade to university, SAT, ACT and AP Calculus; English from phonics to IELTS, TOEFL and the gaokao; Chinese from pinyin to HSK and the gaokao.",
  },
  pricing: {
    title: "Pricing",
    description:
      "Great Academy's plans: one subject or all subjects, per learner, monthly or yearly. Every subject has a free part to try before paying.",
    heading: "One plan per learner, everything included",
    lead: "Every account starts free, on the free part of each subject. When you want more, choose one subject or all of them, monthly or yearly. Every plan includes every course of its subjects, the diagnostic, lessons, reviews and quizzes, and a guardian's view.",
    faqTitle: "About plans and payments",
    faq: [
      {
        q: "Who pays?",
        a: "Only adults pay: for themselves, for the children they add, and for the teenagers who follow them. A plan covers one learner.",
      },
      {
        q: "Can I upgrade or cancel a plan?",
        a: "Yes, from Settings. A subject plan can move to all subjects, with the unused time credited. A cancelled plan runs to the end of what was paid and then stops renewing.",
      },
      {
        q: "Can I try it for free?",
        a: "Yes. Every account starts free, with no card: in each subject, the diagnostic and 10 new topics, with their reviews and quizzes, stay free for as long as you like. Writing judged by a model, speaking and conversations need a plan.",
      },
      {
        q: "Can I get a refund?",
        a: "Since every subject can be tried free first, payments are not refunded, except where the law requires. A cancelled plan runs to the end of what was paid.",
      },
      {
        q: "What does the all-subjects plan include?",
        a: "Every subject on Great Academy, including the subjects added later, with every course of each.",
      },
    ],
  },
  blog: {
    title: "Blog",
    description: "Notes from Great Academy on learning, teaching, our courses and the product, for learners, parents and teachers.",
    intro: "Notes on learning and teaching, our courses and the product, from the Great Academy team.",
    featured: "Featured",
    more: "More stories",
    all: "All posts",
    allCategories: "All",
    categories: {
      announcements: "Announcements",
      learning: "How learning works",
      product: "Product",
      parents: "For parents",
    },
    minutes: (n: number) => `${n} min read`,
    back: "Back to the blog",
    empty: "No posts here yet.",
    readMore: "Read",
  },
};

/** SiteText is the wording of the pages that introduce Great Academy beyond the landing page. */
export type SiteText = typeof en;

const zh: SiteText = {
  about: {
    title: "我们的理念",
    description: "Great Academy 为什么存在，它如何帮人学得更快，以及每门课程所依据的原则：孩子和成年人都适用，自学、在家上学或配合学校。",
    eyebrow: "我们的理念",
    heading: "学得更快，记得长久",
    lead: "大多数人能学会的东西，比学校或自学通常允许的多得多，也快得多。时间都花在了已经会的内容、还够不着的内容，以及一周后就忘掉的内容上。Great Academy 的使命，就是把每一分钟的学习都用在刀刃上，孩子和成年人都一样：让基础知识学得快、留得住，并留出时间走得更远。",
    visionTitle: "我们相信",
    vision: [
      "基础知识承载着其他一切。代数、细读和清楚地表达，打开之后每一个学科的大门；任何工具都替代不了掌握它们——包括 AI 在内的工具，只会奖励已经掌握的人。",
      "只要教学从学习者所在的位置出发，每个人都能学会比现在多得多的东西。障碍很少是能力，而是没人发现的前置知识缺口、太快或太慢的进度，以及还没记住就停下的练习。",
      "好的一对一辅导一直是这样教的，也一直稀缺。软件能让这样的辅导变得人人可得：无论是一年级的孩子，还是重新学习一个学科的成年人。",
    ],
    nativeTitle: "像导师一样，关注每一位学习者",
    nativeIntro: "Great Academy 做的是一位好导师会做的事：留心每一位学习者，并在有帮助的地方用上 AI。它从不替学习者学习。",
    native: [
      {
        title: "它知道每位学习者会什么",
        body: "每门课程都是一张知识点和前置关系的地图。每一次作答，都会更新学习者已经掌握了什么、什么正在遗忘、下一步可以学什么。",
      },
      {
        title: "它决定下一步做什么",
        body: "学一个新知识点、复习一个旧知识点，还是做一次测验：每一次都根据学习者自己的作答来选择。没有人需要等全班，也没有人被全班落下。",
      },
      {
        title: "它看的是过程，而不只是答案",
        body: "在语言课程要求写作的地方，AI 按照课程的标准阅读学习者写的内容，并指出要改什么。评判结果会经过检查，标准从不降低。",
      },
      {
        title: "它不直接给答案",
        body: "没有透露解法的提示，也没有绕过练习的捷径。帮助以讲解、例题和完整解答的形式出现，并且是在学习者尝试之后。",
      },
    ],
    principlesTitle: "每门课程背后的原则",
    principlesIntro:
      "这些原则来自几十年关于人如何学习的研究，以及把研究付诸实践的教师和导师。它们都不新。把它们全部用在每一位学习者身上、每一天都做到，这才是软件让之成为可能的事。",
    principles: [
      {
        title: "从已经会的地方开始",
        body: "诊断找出学习者已经掌握的内容，包括以前年级留下的漏洞：不在已会的内容上浪费时间，也不让新知识建立在缺口之上。",
      },
      {
        title: "先掌握，再前进",
        body: "只有当一个知识点所依赖的内容都学会了，它才会开放。打好基础，一天看会慢一点，一年看会快得多。",
      },
      {
        title: "小步前进，由学习者亲手完成",
        body: "每个知识点拆成小块来教：先看一道例题，再自己作答。回忆和动手，比阅读和观看学到的多得多。",
      },
      {
        title: "在遗忘之前复习",
        body: "复习的间隔逐渐拉长，并按每位学习者、每个知识点来安排。练习高阶知识点，也算作对其中包含的基础知识点的复习，因此需要的单独复习更少。",
      },
      {
        title: "混合练习",
        body: "测验把新旧知识点混在一起，让学习者学会判断一道题需要用哪个方法——考试和生活中正需要这种能力。",
      },
      {
        title: "努力都算数，没有无用功",
        body: "XP 衡量专注的学习：大约一分钟一个 XP。目标以 XP 设定，任何练习都不会超过学会所需要的量。",
      },
      {
        title: "守住应有的难度",
        body: "题目的难度就是知识点本身的难度。学习者遇到困难时，课程会退回去补它所依赖的内容，而不是把这个知识点变简单。",
      },
      {
        title: "遵循学校的课程标准",
        body: "年级课程遵循本年级公开的课程标准，在家学习的学习者随时可以进入或回到学校。",
      },
    ],
    forTitle: "适合每一种学习方式",
    forIntro: "孩子和成年人学的是同样的课程，无论学校生活是什么样子。监护人看得见孩子的进度、定得了目标；学习交给学习者自己。",
    researchTitle: "站在谁的肩膀上",
    researchIdeas: ["掌握学习", "间隔重复", "提取练习", "交错练习"],
    research: [
      "掌握学习、间隔重复、提取练习和交错练习，是学习科学中经过最多检验的几个理念。Math Academy 证明了它们可以自适应地支撑一整套数学课程、照顾到每一位学生，其中也包括学习大学数学的成年人；我们的课程决定“下一步学什么”的方式，很大程度上沿着它开辟的道路。",
      "我们把这种方式走得更远：用于每一个学科，从数学、英语和语文开始；面向两种语言的学习者；从小学低年级到大学，也面向成年人；并借助能读懂学习者所写内容的 AI。同一种学法，学科还在不断增加。",
    ],
    notTitle: "我们不会做的事",
    not: [
      "投放广告，或把学习者的数据用于教学以外的任何用途。",
      "向孩子索要邮箱、手机号或真实姓名。",
      "用花招把学习者留在屏幕前。排行榜是可选的，默认关闭。",
      "假装学习很轻松。学习需要付出努力；我们确保每一分努力都算数。",
    ],
    closing: "看看该从哪里开始",
  },
  courses: {
    title: "课程",
    description:
      "Great Academy 的全部课程，按学科排列：数学从小学一年级到大学，含 SAT、ACT 和 AP 微积分；英语从自然拼读到雅思、托福和高考；中文从拼音到 HSK 和高考。",
  },
  pricing: {
    title: "价格",
    description: "Great Academy 的方案：一个学科或全部学科，按每位学习者计算，按月或按年。每个学科都有免费部分，可以先试再付费。",
    heading: "每位学习者一个方案，全部内容都包含",
    lead: "每个账号注册后都免费使用每个学科的免费部分。想学更多时，选择一个学科或全部学科，按月或按年付费。每个方案都包含所选学科的全部课程、诊断、新课、复习和测验，以及监护人视图。",
    faqTitle: "关于方案和付款",
    faq: [
      {
        q: "谁来付款？",
        a: "只有成年人付款：为自己、为自己添加的孩子，以及为关注自己的青少年付款。一个方案对应一位学习者。",
      },
      {
        q: "可以升级或取消方案吗？",
        a: "可以，在“设置”中操作。单个学科的方案可以升级为全部学科，未用完的时间会折抵。取消后，方案可以用到已付费期限结束，之后不再续费。",
      },
      {
        q: "可以免费试用吗？",
        a: "可以。每个账号注册后就是免费的，不需要银行卡：每个学科的入学诊断和 10 个新主题，以及它们的复习和小测，一直免费，没有期限。由模型批改的写作、口语和对话需要方案。",
      },
      {
        q: "可以退款吗？",
        a: "每个学科都可以先免费试用，所以付款不予退款，法律另有规定的除外。取消后，方案可以用到已付费期限结束。",
      },
      {
        q: "“全部学科”方案包含什么？",
        a: "Great Academy 上的每一个学科，包括以后加入的学科，以及每个学科的全部课程。",
      },
    ],
  },
  blog: {
    title: "博客",
    description: "Great Academy 关于学习、教学、课程和产品的文章，写给学习者、家长和老师。",
    intro: "Great Academy 团队关于学习与教学、课程与产品的文章。",
    featured: "精选",
    more: "更多文章",
    all: "全部文章",
    allCategories: "全部",
    categories: {
      announcements: "公告",
      learning: "学习原理",
      product: "产品",
      parents: "写给家长",
    },
    minutes: (n: number) => `阅读约 ${n} 分钟`,
    back: "返回博客",
    empty: "这里还没有文章。",
    readMore: "阅读",
  },
};

/** siteText is the wording of the pages beyond the landing page in a language. */
export const siteText = (locale: Locale): SiteText => (locale === "zh-CN" ? zh : en);

/** useSiteText is siteText in the page's language. */
export function useSiteText(): SiteText {
  return siteText(useI18n().locale);
}
