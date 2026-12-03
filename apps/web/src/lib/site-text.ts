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
      "Why Great Academy exists, what AI-native learning means, and the principles every course is built on: for self-learners, homeschooling families and pupils alongside school.",
    eyebrow: "Our approach",
    heading: "Master the fundamentals fast, then go beyond AI",
    lead: "Machines now write essays and solve equations in seconds. Many parents and learners ask what is still worth learning, and how. Our answer: the fundamentals, learned quickly and kept for good. They are what lets you judge what an AI tells you, ask what it cannot, and explore what lies beyond it. Great Academy exists to make that kind of learning possible for everyone, at home, alone or alongside school.",
    visionTitle: "What we believe",
    vision: [
      "Understanding is not outsourced. A learner who knows algebra, reads closely and writes clearly can judge what an AI tells them, ask it better questions and build on its answers. A learner who does not can only accept them.",
      "Everyone can learn far more than they do, when teaching meets them where they are. The obstacle is rarely ability. It is a missing prerequisite nobody noticed, a pace that is too fast or too slow, and practice that stops before anything is remembered.",
      "Good tutoring has always worked this way, and it has always been scarce. AI can make it plentiful, if it is used to teach rather than to answer.",
    ],
    nativeTitle: "AI-native, not AI-answered",
    nativeIntro: "In Great Academy, AI is the part of a tutor that pays attention: it never does the learning for the learner.",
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
      "The same courses serve learners whatever their school life looks like. Guardians see the progress and set the goals; learners do the learning.",
    researchTitle: "On whose shoulders",
    research: [
      "Mastery learning, spaced repetition, retrieval practice and interleaving are among the best-tested ideas in the science of learning. Math Academy showed that they can run an entire mathematics curriculum, adaptively, for each student, and much of how our courses decide what comes next follows the path it opened.",
      "We take that approach further: to every subject, starting with mathematics, English and Chinese; to learners in two languages; to the youngest grades as well as university; and with AI that can read what a learner writes. One way of learning, as subjects keep being added.",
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
  pricing: {
    title: "Pricing",
    description:
      "Great Academy's plans: one subject or all subjects, per learner, monthly or yearly. An account's first payment, if monthly, can be refunded in full within 30 days.",
    heading: "One plan per learner, everything included",
    lead: "Choose one subject or all of them, monthly or yearly. Every plan includes every course of its subjects, the diagnostic, lessons, reviews and quizzes, and a guardian's view.",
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
        q: "Is there a free trial?",
        a: "Instead of a trial, an account's first payment, if it is monthly, can be refunded in full within 30 days, from Settings. Yearly plans are not refunded: to try first, start monthly.",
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
    description:
      "Great Academy 为什么存在，AI 原生的学习意味着什么，以及每门课程所依据的原则：面向自学的人、在家上学的家庭，以及在学校之外补充学习的学生。",
    eyebrow: "我们的理念",
    heading: "快速掌握基础，再走到 AI 之外",
    lead: "如今机器几秒钟就能写出作文、解出方程。很多家长和学习者都在问：还有什么值得学？该怎么学？我们的回答是：基础知识——学得快，并且长久留住。有了它，你才能判断 AI 说得对不对，问出它答不了的问题，去探索它之外的世界。Great Academy 的使命，就是让每个人都能这样学习：在家、独自，或者配合学校。",
    visionTitle: "我们相信",
    vision: [
      "理解无法外包。懂代数、会细读、能清楚表达的学习者，能判断 AI 说得对不对，能向它提出更好的问题，并在它的回答之上继续前进；不懂的人，只能照单全收。",
      "只要教学从学习者所在的位置出发，每个人都能学会比现在多得多的东西。障碍很少是能力，而是没人发现的前置知识缺口、太快或太慢的进度，以及还没记住就停下的练习。",
      "好的一对一辅导一直是这样教的，也一直稀缺。只要 AI 用来教，而不是用来给答案，它就能让这样的辅导变得人人可得。",
    ],
    nativeTitle: "AI 原生，而不是 AI 代答",
    nativeIntro: "在 Great Academy，AI 是导师身上负责“留心”的那一部分：它从不替学习者学习。",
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
    forIntro: "无论学习者的学校生活是什么样子，用的都是同样的课程。监护人看得见进度、定得了目标；学习交给学习者自己。",
    researchTitle: "站在谁的肩膀上",
    research: [
      "掌握学习、间隔重复、提取练习和交错练习，是学习科学中经过最多检验的几个理念。Math Academy 证明了它们可以自适应地支撑一整套数学课程、照顾到每一位学生；我们的课程决定“下一步学什么”的方式，很大程度上沿着它开辟的道路。",
      "我们把这种方式走得更远：用于每一个学科，从数学、英语和语文开始；面向两种语言的学习者；从小学低年级一直到大学；并借助能读懂学习者所写内容的 AI。同一种学法，学科还在不断增加。",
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
  pricing: {
    title: "价格",
    description: "Great Academy 的方案：一个学科或全部学科，按每位学习者计算，按月或按年。账户的首次付款如为月付，30 天内可全额退款。",
    heading: "每位学习者一个方案，全部内容都包含",
    lead: "选择一个学科或全部学科，按月或按年付费。每个方案都包含所选学科的全部课程、诊断、新课、复习和测验，以及监护人视图。",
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
        q: "有免费试用吗？",
        a: "我们不提供试用，而是：账户的首次付款如为月付，30 天内可以在“设置”中全额退款。按年付费不退款：想先试试，就从按月开始。",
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
