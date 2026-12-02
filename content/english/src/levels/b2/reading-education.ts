// The reading unit of the B2 theme Education and Opportunity: what schools and universities are for, how people learn, and who gets the chance.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-higher-education",
  "b2-words-learning-2",
  "b2-words-assessment",
  "b2-words-opportunity",
  "b2-words-teaching",
  "b2-words-growing-up",
  "b2-words-abstract-nouns",
  "b2-words-thinking-verbs",
  "b2-words-digital-learning",
  "b2-words-vocations",
  "b2-words-character",
  "mixed-conditionals",
  "appositives",
]);

/** readingEducation is the reading unit of the theme Education and Opportunity. */
export const readingEducation: ReadingUnitDef = {
  id: "b2-reading-education",
  title: t("Education and Opportunity", "教育与机会"),
  passages: [
    passage({
      id: "b2-education-should-university-be-free",
      title: ["Should University Be Free?", "大学应该免费吗？"],
      body: `In some countries, a university education costs nothing. Students in Germany, for example, pay only a small fee each term, and the government pays the rest. In others, tuition can cost many thousands of dollars a year, and many graduates spend decades paying back their loans. Between these two positions lies one of the most heated debates in education: should society pay for university, or should students?

Those who support free university make several arguments. The first is about equality of opportunity. When university is expensive, they argue, talented young people from disadvantaged families may decide that it is not for them, however strong their merit. A high price is a barrier, and it falls hardest on those with the least. The second argument is economic. A country needs doctors, engineers and teachers, and everyone benefits when more people have studied. Education, in this view, is not a private product but a public good, like roads or clean water.

The other side has strong arguments too. Free university is not really free: someone pays for it, usually through taxes, and that means workers who never went to university themselves pay for it too. Since graduates usually earn more over their lives, those who are against free tuition ask why a bus driver should pay for the degree of a future lawyer. Moreover, when universities are free, governments often control the number of places to control the cost. Then the students who win those places are often the children of the privileged, who had the best schools and private lessons.

Between these positions, some countries have found a middle way. In Australia and England, students borrow the cost of tuition from the government and pay it back only when their income gets to a certain level. If they never earn much, they never pay it all back.

Neither side, notably, disputes the main point: that talent is found in every part of society, and that a fair society should give it an opportunity. The real question is how to achieve that at a price a country can afford.`,
      grammar: ["mixed-conditionals"],
      names: ["Germany", "Australia", "England"],
      questions: [
        [
          ["What is the first argument for free university?", "支持大学免费的第一个论点是什么？"],
          ["A high price keeps talented poor students away", "高昂的费用会把有才华的穷学生挡在门外"],
          [
            ["Graduates earn more money than other workers", "大学毕业生比其他工人挣得多"],
            ["Universities would offer more places", "大学会提供更多名额"],
          ],
          [
            "The first argument concerns equality of opportunity: a high price is a barrier for talented young people from disadvantaged families.",
            "第一个论点关乎机会平等：高昂的学费会成为出身弱势家庭的有才华年轻人的障碍。",
          ],
        ],
        [
          [
            "Why might free university help the privileged, according to its critics?",
            "批评者认为，免费大学为什么可能反而帮助了特权阶层？",
          ],
          ["Places are limited, and the best-prepared students win them", "名额有限，准备最充分的学生会得到它们"],
          [
            ["Rich students do not have to pay any taxes", "富裕学生不必交任何税"],
            ["Poor students are not allowed to apply", "贫穷学生不能申请"],
          ],
          [
            "Governments often limit the number of places, and those places go mostly to the children of the privileged, who had the best schools and private lessons.",
            "政府往往限制名额，而名额大多被受过最好教育的特权家庭子女得到。",
          ],
        ],
        [
          ["How does the system in Australia and England work?", "澳大利亚和英格兰的制度是怎样运作的？"],
          ["Students pay back the cost only once they earn enough", "学生只有在收入足够高时才偿还学费"],
          [
            ["The government pays for every student completely", "政府为每个学生支付全部费用"],
            ["Students pay the whole cost before they start", "学生在入学前支付全部费用"],
          ],
          [
            "Students borrow the cost from the government and pay it back only when their income gets to a certain level.",
            "学生向政府借学费，只有收入达到一定水平时才偿还。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-learning-by-doing",
      title: ["Learning by Doing", "在实践中学习"],
      body: `Picture two groups of students learning how electricity works. The first group listens to a lecture, takes notes and reads a chapter of a book. The second group is given batteries, cables and small lights and asked to make the lights work. A month later, which group remembers more?

In study after study, the answer has been the second group. Learning by doing, an approach that goes back at least a hundred years to the teacher John Dewey, rests on a simple notion: we retain what we work out for ourselves far better than what we are told. When students have to solve a real problem, they must recall what they know, test their ideas and correct their mistakes. In this way, knowledge is not just absorbed but built.

The approach takes many forms. In science, it means experiments instead of explanations alone. In history, students might interview older people about the past and compare their stories with written sources. In some schools, whole terms are organised around a project, such as designing a garden for the school or making a short film about the local river, and the subjects of the curriculum are integrated into it.

Its fans say that such projects engage students who are bored by traditional lessons, and that they develop skills that employers value: working in a team, planning, and persistence when things go wrong. Many students also find the work more rewarding, because they can see the result.

However, not everyone is convinced, and their worries deserve attention. Projects take a great deal of time, so less of the syllabus can be taught. Without careful help from the teacher, students may spend hours busy with tasks and still fail to grasp the main concept. Some cognitive scientists argue that beginning students, especially, learn faster from clear instruction and worked examples, and that discovery works best once students already have some knowledge.

Most experienced teachers, as a result, mix the two. A clear explanation introduces an idea; a practical task lets students use it and find out where it stops working; and a class conversation after it helps them formulate what they have learned. Learning by doing, in other words, works best when it is carefully planned.`,
      grammar: ["appositives"],
      names: ["John", "Dewey"],
      questions: [
        [
          ["What is the main notion behind learning by doing?", '"在实践中学习"背后的主要观点是什么？'],
          ["We retain what we work out ourselves better than what we are told", "我们自己弄明白的东西比别人告诉我们的记得更牢"],
          [
            ["Students should never listen to lectures", "学生永远不应该听讲座"],
            ["Textbooks contain more knowledge than teachers", "教科书比老师掌握更多知识"],
          ],
          [
            'It rests on the notion that "we retain what we work out for ourselves far better than what we are told."',
            "它基于这样的观点：我们主动弄明白的东西远比别人告诉我们的记得牢。",
          ],
        ],
        [
          ["Which is a concern of the critics?", "以下哪一项是批评者的担忧？"],
          ["Students may be busy for hours and still miss the main idea", "学生可能忙了几个小时仍没掌握要点"],
          [
            ["Projects make students bored with science", "项目让学生对科学感到厌倦"],
            ["Employers do not value working in a team", "雇主并不看重团队合作"],
          ],
          [
            '"Without careful help from the teacher, students may spend hours busy with tasks and still fail to grasp the main concept."',
            "如果没有细致的指导，学生可能花了好几个小时做活动，仍然没有掌握主要概念。",
          ],
        ],
        [
          ["What do most experienced teachers do, according to the passage?", "根据文章，大多数有经验的老师怎么做？"],
          ["Combine clear explanation with practical tasks", "把清楚的讲解与实践任务结合起来"],
          [
            ["Use only projects for the whole year", "全年只用项目教学"],
            ["Give beginners no instruction at all", "完全不给初学者讲解"],
          ],
          [
            '"Most experienced teachers, as a result, mix the two": an explanation, a practical task and a class conversation.',
            "大多数有经验的老师会把两者结合：先讲解，再做实践任务，最后讨论。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-the-test-that-decides-a-future",
      title: ["The Test That Decides a Future", "决定未来的考试"],
      body: `Every June, more than ten million students in China sit the gaokao, the national university entrance exam. For two or three days, the whole country seems to stop and wait. Building work near test centers stops, police cars clear the roads, and parents wait outside the gates for hours. For most students, the result of this single test will decide which university they attend, and often which career they pursue.

China is not alone. In South Korea, planes are kept on the ground during the listening part of the national test so that the students can hear clearly. Many other countries rely on a standardized test to pick students for their best universities.

Those who support such tests point to a real benefit: fairness. Every student answers the same questions, under the same conditions, and is checked by people who do not know their name. In a country where personal connections can open many doors, an exam that cannot be bought or influenced gives the daughter of a farmer in a poor region the same opportunity as the child of an important minister. For millions of families, it has been the main path of social mobility.

The costs, however, are serious. Students may spend years memorizing answers and practicing old papers, with little time for sport, friends or sleep. Teachers feel pressure to teach only what will be in the test, so curiosity and creativity can suffer. And a single bad day, through illness or nerves, can change a life. Moreover, richer families can pay for private lessons, so even a fair test does not start from an equal line.

Several countries are now trying other methods. Some allow students to take the test more than once. Others add to the score a fuller assessment, with school grades, projects and interviews. These methods are more complete, but they are also harder to check, and some fear that they open the door again to influence and privilege.

There is no easy answer. A test can measure some things in a fair way but cannot measure everything. The challenge for every country is to keep the fairness of the exam while reducing the weight that rests on one young person in one week of June.`,
      grammar: ["mixed-conditionals"],
      names: ["China", "Korea"],
      glossed: ["gaokao"],
      questions: [
        [
          ["Why are planes kept on the ground in South Korea during the test?", "考试期间韩国为什么让飞机停飞？"],
          ["So that their noise does not disturb the listening part", "以免噪音干扰听力部分"],
          [
            ["Because the pilots are taking the test", "因为飞行员也在参加考试"],
            ["Because parents travel to the test centers", "因为家长要去考点"],
          ],
          [
            'Planes stay on the ground "during the listening part of the national test so that the noise does not disturb the students."',
            "在全国考试的听力部分，飞机停飞，以免噪音干扰考生。",
          ],
        ],
        [
          ["What strength of such tests does the passage describe?", "文章描述了这类考试的什么优点？"],
          ["They give poor students the same chance as rich ones", "它们给穷学生和富学生同样的机会"],
          [
            ["They encourage curiosity and creativity", "它们鼓励好奇心和创造力"],
            ["They can be taken many times", "它们可以考很多次"],
          ],
          [
            "An exam that cannot be bought or influenced gives the daughter of a farmer in a poor region the same opportunity as the child of an important minister.",
            "无法通过贿赂或关系影响的考试，让贫困省份农民的女儿与权贵子女有同样的机会。",
          ],
        ],
        [
          ["What do critics fear about broader assessments?", "批评者担心更全面的评估会带来什么？"],
          ["They may open the door to influence and privilege again", "它们可能再次为关系和特权打开大门"],
          [
            ["They are too easy for most students", "它们对大多数学生来说太容易了"],
            ["They take less time than a single test", "它们花的时间比一次考试还少"],
          ],
          [
            'These methods are harder to check, "and some fear that they open the door again to influence and privilege."',
            "这些方法更难核查，批评者担心它们会再次为关系和特权打开大门。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-why-boys-and-girls-choose-different-subjects",
      title: ["Why Boys and Girls Choose Different Subjects", "男生和女生为何选择不同的科目"],
      body: `In their first years at school, girls and boys do just as well as each other in math. By the age of eighteen, however, in many countries far more boys than girls choose to study physics, computer science and engineering, while far more girls choose languages, psychology and subjects connected with health and teaching. Why does this happen, if their early results are so similar?

One common explanation is ability, but the evidence does not support it well. Average differences in test scores between boys and girls are small, and in some countries girls now do better than boys in science. What is more different is how sure they feel. In surveys, girls with the same grades as boys often rate their own ability in math lower. A girl who believes she is "not a math person" will probably not choose a subject where she expects to find things hard.

Ideas about what boys and girls are like play a part from an early age. Toys, books and movies often show boys building things and girls caring for others. Teachers and parents, without meaning to, may praise boys for being clever and girls for working hard. Peers matter too: a teenager who would be the only girl in a difficult physics class may decide that it is just not worth it.

Yet some research suggests that the difference is largest in the richest and most equal countries. One explanation is that when people feel secure about money, they follow their interests more, and interests themselves are influenced by society. Another is that in poorer countries, a career in technology that pays well is too valuable to give up.

Does the difference matter? Many argue that it does. Jobs in technology are some of the best paid, so the difference contributes to differences in income between men and women. Moreover, when products are designed mostly by one group, the needs of others can be missed.

Several approaches seem to help: women in science whom girls can admire, teachers who show that ability grows with effort, and lessons that connect science to real problems that students care about. The goal is not to push every girl into engineering or every boy into nursing, but to make sure that each young person can decide for themselves.`,
      grammar: ["appositives"],

      questions: [
        [
          ["What differs most between boys and girls, according to the passage?", "根据文章，男生和女生之间差别最大的是什么？"],
          ["Their confidence in their own ability", "他们对自己能力的信心"],
          [
            ["Their test scores in mathematics", "他们的数学考试分数"],
            ["Their grades in primary school", "他们小学时的成绩"],
          ],
          [
            'Differences in scores are small. "What is more different is how sure they feel": girls with the same grades often rate their ability lower.',
            "分数差异很小，差别更大的是信心：成绩相同的女生往往低估自己的能力。",
          ],
        ],
        [
          ["Where is the gap largest, according to some research?", "根据一些研究，差距在哪里最大？"],
          ["In the richest and most equal countries", "在最富裕、最平等的国家"],
          [
            ["In the poorest countries", "在最贫穷的国家"],
            ["In countries with the most schools", "在学校最多的国家"],
          ],
          [
            '"Some research suggests that the difference is largest in the richest and most equal countries."',
            "一些研究表明，差距在最富裕、最平等的国家最大。",
          ],
        ],
        [
          ["What is the aim of the approaches the passage describes?", "文章所描述的做法的目的是什么？"],
          ["To make sure that each young person can decide for themselves", "确保每个年轻人都能自由选择"],
          [
            ["To push every girl into engineering", "把每个女生都推向工程专业"],
            ["To have the same number of boys and girls in every class", "让每个班的男女生人数相同"],
          ],
          [
            '"The goal is not to push every girl into engineering or every boy into nursing, but to make sure that each young person can decide for themselves."',
            "目的不是把每个女生推向工程、把每个男生推向护理，而是确保每个选择都是自由的。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-a-school-that-abolished-homework",
      title: ["A School That Abolished Homework", "取消家庭作业的学校"],
      body: `Five years ago, the head teacher of a school for young children in a quiet town announced a decision that surprised many parents: from the next term, there would be no more homework. Children would still read at home if they wanted to, but there would be no worksheets, no tests to prepare for and no projects due on Monday morning.

Her reasons came in part from evidence and in part from what she saw every day. Studies suggest that homework has little effect on the results of young children, although it helps older students more. Meanwhile, she noticed that many of her pupils arrived tired and anxious, and that homework had become a source of conflict in families every evening. Children whose parents had studied got help at home; others had to manage alone. Homework, she argued, was making the distance between them greater.

The response was mixed. Some parents were very pleased and said that evenings at home had become calmer. Others were worried. A father, an engineer who had worked hard at school, was afraid that his son would fall behind and fail to develop self-discipline. A group of parents wrote to the school asking it to think again.

The school did not change its decision, but it changed its lessons. Teachers spent more time on reading and practice in class, where they could give feedback at once. They also encouraged families to spend the free time on other things: cooking together, playing outside, visiting the library or just talking.

After five years, the results are encouraging, albeit not dramatic. Test scores have stayed the same or risen slightly. Pupils report enjoying school more, and teachers say that children arrive with more energy and curiosity. The father who had been against the plan now admits that his fears were exaggerated. "If I had been told this five years ago," he says, "I would not have believed it. But my son is doing well, and he reads more now than he ever did."

Not everyone is convinced. Schools for older students, others point out, face different pressures, and older students may need practice at home. But for young children, at least, this school suggests that less homework does not have to mean less learning.`,
      grammar: ["mixed-conditionals"],
      glossed: ["worksheets"],
      questions: [
        [
          ["Why did the head teacher believe homework was unfair?", "校长为什么认为家庭作业不公平？"],
          ["Children whose parents had studied got more help at home", "父母受过教育的孩子在家能得到更多帮助"],
          [
            ["Older students had less homework than younger ones", "高年级学生的作业比低年级的少"],
            ["Teachers had no time to mark it", "老师没有时间批改作业"],
          ],
          [
            '"Children whose parents had studied got help at home; others had to manage alone." Homework was making the distance greater.',
            "父母受过教育的孩子在家有人帮，其他孩子只能独自挣扎，作业拉大了差距。",
          ],
        ],
        [
          ["How did the school change its lessons?", "学校怎样改变了课堂教学？"],
          ["More reading and practice happened in class", "更多的阅读和练习在课堂上进行"],
          [
            ["Lessons became shorter so that children could rest", "课变短了，好让孩子休息"],
            ["Parents were asked to teach in the evenings", "要求家长晚上给孩子上课"],
          ],
          [
            '"Teachers spent more time on reading and practice in class, where they could give feedback at once."',
            "老师在课堂上花更多时间进行阅读和练习，可以当场给出反馈。",
          ],
        ],
        [
          ["What does the father think now?", "那位父亲现在怎么想？"],
          ["His fears were exaggerated", "他当初的担心是夸大了"],
          [
            ["His son has fallen behind", "他的儿子落后了"],
            ["Homework should come back", "家庭作业应该恢复"],
          ],
          [
            '"The father who had been against the plan now admits that his fears were exaggerated": his son is doing well and reads more.',
            "曾经反对的父亲现在承认当初的担心过头了：儿子学得很好，读书也比以前多。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-online-degrees",
      title: ["Online Degrees", "网络学位"],
      body: `Twenty years ago, a degree earned online was often seen as second best, the kind of qualification an employer might look at with doubt. Today, many of the top universities in the world offer complete bachelor and master degrees online, and millions of people study for them from their kitchens, offices and phones.

The benefits are clear. An online degree takes away the barrier of distance: a nurse in a small town can study with a university in the capital without leaving her job or her family. It is often cheaper, since students do not pay for housing or travel. Many courses are self-paced, so that students can watch lectures at night, stop them and watch them again. For people who work, care for children or live with an illness, the ability to choose when to study can make the difference between studying and not studying at all.

The problems are just as real. Studying alone at a screen requires a great deal of self-discipline, and the number of students who drop out of online courses is much higher than on campus. Distraction is always one click away. Students also miss what happens between lectures: conversations over coffee, study groups, and the opportunity to get to know professors who might later become mentors. Some subjects, such as medicine or engineering, need laboratories and practical skills that a screen cannot replace. And not everyone has reliable internet or enough bandwidth at home.

Universities are trying to solve these problems. Many now offer hybrid degrees, in which students study mostly online but come to campus for a few busy weeks. Online forums, live seminars and small virtual groups are designed to build the feeling of community that study alone lacks. Some programs give each student a tutor who checks on their progress every week.

What about employers? Surveys suggest that attitudes have changed, particularly since so many people studied from home during the pandemic. Most employers now care more about the name of the university and the skills of the graduate than about where the lectures were watched.

An online degree, in short, is not an easy road, and it is not second best either. For the right student, it is an opportunity; for the wrong one, a lonely test of self-discipline.`,
      grammar: ["appositives"],

      questions: [
        [
          ["Which advantage of online degrees does the passage mention?", "文章提到了网络学位的哪一个优点？"],
          ["Students can study without leaving their job or family", "学生不必离开工作或家庭就能学习"],
          [
            ["Students meet their professors more often", "学生更常见到教授"],
            ["Every subject can be studied without a laboratory", "每门学科都可以在没有实验室的情况下学习"],
          ],
          [
            'An online degree takes away the barrier of distance: a nurse can study "without leaving her job or her family."',
            "网络学位消除了距离的障碍：护士不用离开工作和家庭就能学习。",
          ],
        ],
        [
          ["What is one disadvantage of studying online?", "网上学习的一个缺点是什么？"],
          ["Many more students drop out", "退学的学生多得多"],
          [
            ["It is more expensive than studying on campus", "比在校园学习更贵"],
            ["Lectures cannot be watched again", "讲座不能重看"],
          ],
          [
            '"The number of students who drop out of online courses is much higher than on campus."',
            "网络课程的退学人数比在校园学习的高得多。",
          ],
        ],
        [
          ["What do most employers care about now?", "大多数雇主现在看重什么？"],
          ["The name of the university and the skills of the graduate", "大学的声誉和毕业生的能力"],
          [
            ["Whether the lectures were watched on campus", "讲座是否在校园里观看"],
            ["How many hours the student spent online", "学生在网上花了多少小时"],
          ],
          [
            'Most employers "care more about the name of the university and the skills of the graduate than about where the lectures were watched."',
            "大多数雇主更看重大学的声誉和毕业生的能力，而不是在哪里听的课。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-the-first-in-the-family",
      title: ["The First in the Family to Go to University", "家里第一个上大学的人"],
      body: `When Ana opened the letter that offered her a place to study law, her mother cried and her father went straight out to tell the neighbors. Nobody in the family had ever gone to university. Her parents, a cleaner and a construction worker, had left school at fifteen. For them, the letter was the result of years of hard work. For Ana, it was the beginning of something she did not yet understand.

The first weeks were harder than she had expected. Other students seemed to know things that nobody had told her: how to write an essay in an academic style, what office hours were for, why people spoke so easily in seminars. When a lecturer mentioned "the reading list", she did not know that she was expected to read it before the first class. She felt, she says now, like a guest at a party where everyone else knew the rules.

Her experience is common. Students who are the first in their family to attend university drop out more often than others, even when their grades on arrival are the same. The reasons are almost never about ability. They often work long hours to support themselves, cannot ask their parents for advice, and feel out of place. Some feel caught between two worlds, no longer quite at home with their old friends and not yet at home with their new ones.

Universities have begun to respond. Many now run programs that pair first-generation students with mentors, often older students from similar families. Others offer short courses before the first term that explain the hidden rules of academic life, and some give financial support so that students do not need to work so much.

For Ana, the turning point was a mentor, a lawyer who had also been the first in her family to study. "She told me that everyone feels like a fake at the start," Ana says. "If she hadn't said that, I probably wouldn't be here now." Ana is now in her final year and plans to help other students like her. Her parents, she says, still keep the letter in a drawer.`,
      grammar: ["mixed-conditionals"],
      names: ["Ana"],
      glossed: ["first-generation"],
      questions: [
        [
          ["Why were the first weeks hard for Ana?", "为什么最初几周对安娜来说很艰难？"],
          ["Other students knew unwritten rules that nobody had told her", "其他学生知道一些没人告诉过她的规则"],
          [
            ["Her grades were lower than those of other students", "她的成绩比其他学生低"],
            ["Her parents did not want her to study law", "她的父母不想让她学法律"],
          ],
          [
            '"Other students seemed to know things that nobody had told her", such as how to write an academic essay or what office hours were for.',
            "其他学生似乎知道一些没人告诉过她的事，比如怎样写学术论文、办公时间是做什么的。",
          ],
        ],
        [
          ["Why do first-generation students drop out more often?", "为什么第一代大学生更容易退学？"],
          ["They work long hours, lack advice and feel they do not belong", "他们工作时间长，缺少建议，觉得自己不属于那里"],
          [
            ["Their grades on arrival are usually much lower", "他们入学时的成绩通常低得多"],
            ["Universities do not allow them to work", "大学不允许他们工作"],
          ],
          [
            '"The reasons are almost never about ability." They work long hours, cannot ask their parents for advice and feel out of place.',
            "原因很少与能力有关：他们要长时间打工，无法向父母求教，还觉得自己格格不入。",
          ],
        ],
        [
          ["What helped Ana most?", "什么对安娜帮助最大？"],
          ["A mentor who had been in the same situation", "一位有过同样经历的导师"],
          [
            ["Financial support from the university", "大学的经济资助"],
            ["A short course before the first term", "第一学期前的短期课程"],
          ],
          [
            '"For Ana, the turning point was a mentor, a lawyer who had also been the first in her family to study."',
            "对安娜来说，转折点是一位导师，她也是家里第一个上大学的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-what-schools-are-for",
      title: ["What Schools Are For", "学校是为了什么"],
      body: `Ask ten people what schools are for, and you may get ten different answers. Some will say that schools are there to pass on knowledge: the facts, ideas and skills that each generation has collected. Others will say that they prepare young people for work. Others again will speak of citizenship, character or being happy. Each answer leads to a different idea of what a good school looks like.

The oldest answer is knowledge. In this view, a school is where children meet the best that has been thought and written: math, science, history, literature and the arts. Without such knowledge, people cannot think clearly about anything, and children from poorer homes, who may not meet these ideas at home, are the ones who lose most when schools neglect it.

The economic answer is more recent. Since the Industrial Revolution, governments have seen schools as a way to produce a skilled workforce. This view is behind much of the debate today, with its focus on employability, standardized tests and subjects such as computer science. Others argue that it sees children as future workers instead of as people.

A third answer is about citizenship. A democracy needs citizens who can read carefully, distinguish facts from opinions, listen to others and take part in public life. Schools, in this view, are some of the few places where children from different kinds of families learn together, and that experience is itself a lesson.

A fourth answer focuses on each child as a person. Schools should help each child discover their interests, develop qualities such as courage, compassion and persistence, and grow into a happy adult. Those who hold this view worry that tests and targets leave little room for play, art or curiosity.

These goals do not have to conflict. A history lesson can build knowledge, teach students to judge evidence and prepare them for jobs that require careful thinking. Yet time is short, and every decision about the curriculum reveals priorities. Perhaps the most useful thing a society can do is to discuss those priorities in public, instead of letting them be decided by the next test.`,
      grammar: ["appositives"],
      glossed: ["employability", "citizenship"],
      questions: [
        [
          ["According to the knowledge view, who loses most when schools neglect knowledge?", '按照"知识"观点，学校忽视知识时谁损失最大？'],
          ["Children from poorer homes", "来自较贫困家庭的孩子"],
          [
            ["Future employers", "未来的雇主"],
            ["Children who are good at sport", "擅长体育的孩子"],
          ],
          [
            'Children from poorer homes, "who may not meet these ideas at home, are the ones who lose most when schools neglect it."',
            "来自较贫困家庭的孩子在别处可能接触不到这些思想，学校忽视知识时他们损失最大。",
          ],
        ],
        [
          ["Why are schools important for democracy, according to the third view?", "按照第三种观点，学校为什么对民主很重要？"],
          ["Children from different kinds of families learn together there", "不同背景的孩子在那里一起学习"],
          [
            ["Schools teach children how to vote", "学校教孩子如何投票"],
            ["Schools produce a skilled workforce", "学校培养熟练的劳动力"],
          ],
          [
            'Schools "are some of the few places where children from different kinds of families learn together, and that experience is itself a lesson."',
            "学校是少数几个让不同背景的孩子一起学习的地方，这种经历本身就是一课。",
          ],
        ],
        [
          ["What does the writer suggest at the end?", "作者在结尾提出了什么建议？"],
          ["Society should discuss its priorities for schools in public", "社会应该公开讨论对学校的优先目标"],
          [
            ["Schools should choose only one goal", "学校应该只选择一个目标"],
            ["Tests should decide what schools teach", "应该由考试决定学校教什么"],
          ],
          [
            '"Perhaps the most useful thing a society can do is to discuss those priorities in public, instead of letting them be decided by the next test."',
            "社会最有益的做法或许是公开讨论这些优先事项，而不是让下一次考试来决定。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-the-myth-of-learning-styles",
      title: ["The Myth of Learning Styles", "学习风格的神话"],
      body: `Do you learn best by seeing, by hearing or by doing? Millions of students around the world have been asked this question, often through a short questionnaire, and then told that they learn best when information is given in their preferred way. Students who learn by seeing should use diagrams, those who learn by hearing should listen to recorded speech, and those who learn by doing should move and touch. The idea is intuitive, popular and taught in many teacher training courses. According to most researchers who have examined it, it is also wrong.

The theory makes a clear prediction that can be checked. If people really learn best in their preferred style, then a student who learns by seeing should do better when taught with pictures than when taught with spoken explanations, and the opposite should be true for a student who learns by hearing. Researchers call this the "meshing hypothesis". Over the past few decades, numerous studies have looked for this effect. A major review published in 2008 concluded that almost none of the studies that were designed well had found it, and several had found evidence against it.

Why, then, has the idea survived so long? In part because it contains a grain of truth: people really do have preferences, and they may enjoy some kinds of lessons more than others. But enjoying something is not the same as learning from it. Another reason is that the theory is pleasant and comforting. It suggests that a student who struggles is not weak, but simply being taught in the wrong way.

The more important insight from research is that the best way to present information depends mainly on the content, not the student. Geography is best learned with maps, music with sound and a dance with movement, whatever your "style". Furthermore, almost everyone benefits from combining words with pictures, because the two forms of information reinforce each other in memory.

Critics argue that the myth is not harmless. Teachers spend time and money assessing styles and preparing different materials, time that could be spent on methods with stronger evidence. Students who believe they are "not visual" may avoid useful diagrams, and those told they learn "by doing" may conclude that reading is simply not for them.

So what does work? Research again and again supports a few strategies that help almost all students: checking yourself instead of reading again, spreading study sessions over time instead of cramming, explaining ideas in your own words, and mixing different types of problems. They are less exciting than discovering your personal style, but they have the advantage of being supported by evidence.`,
      glossed: ["questionnaire", "meshing", "hypothesis", "cramming"],
      questions: [
        [
          ['What does the "meshing hypothesis" predict?', '"匹配假说"预测什么？'],
          ["People learn better when teaching matches their preferred style", "教学与偏好风格一致时，人学得更好"],
          [
            ["All students learn best with pictures", "所有学生都最适合用图片学习"],
            ["Students should change their style every year", "学生每年都应该改变风格"],
          ],
          [
            '"If people really learn best in their preferred style, then a visual learner taught with pictures should outperform a visual learner taught with spoken explanations."',
            "如果人们真的在偏好风格下学得最好，那么用图片教的视觉型学习者应该胜过用讲解教的视觉型学习者。",
          ],
        ],
        [
          ["According to research, what should mainly decide how information is given?", "根据研究，主要应由什么决定信息的呈现方式？"],
          ["The content being taught", "所教的内容"],
          [
            ["The learner's favourite style", "学习者最喜欢的风格"],
            ["The age of the teacher", "老师的年龄"],
          ],
          [
            '"The best way to present information depends mainly on the content, not the student."',
            "呈现信息的最佳方式主要取决于内容，而不是学习者。",
          ],
        ],
        [
          ["Which strategy does research support for almost all learners?", "研究支持哪种适用于几乎所有学习者的策略？"],
          ["Testing yourself instead of rereading", "自我测试而不是反复重读"],
          [
            ["Studying everything the night before an exam", "考前一晚学完所有内容"],
            ["Using only one type of problem at a time", "每次只做一种题型"],
          ],
          [
            '"Testing yourself instead of rereading, spreading study sessions over time instead of cramming."',
            "自我测试而不是重读，把学习分散在一段时间里而不是临时突击。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-learning-from-failure",
      title: ["Learning to Fail", "学会失败"],
      body: `In many schools, mistakes are treated as something to be avoided at all costs. Wrong answers lose marks, red pen fills the page and students learn early that the safest strategy is never to attempt anything they might get wrong. Yet a growing body of research suggests that, under the right conditions, struggling and failing can be among the strongest ways to learn.

One line of research concerns what psychologists call "desirable difficulties". In a series of experiments, students who were asked to attempt problems before being taught how to solve them, and who usually failed, later understood the material better than students who were shown the solution first. The researcher Manu Kapur calls this "failure that produces learning". By struggling, students become aware of what they do not know, bring to mind what they already know and are better prepared to make sense of the correct method when it is finally explained.

Similarly, checking yourself on material you have not completely learned works better than simply reading it again, even though it feels harder and you make more mistakes. Making an error and then receiving the correct answer seems to strengthen memory, particularly when the student was quite confident in the wrong answer. The surprise of being wrong appears to make the right answer stick.

Attitudes matter as well. The psychologist Carol Dweck has argued that students who see intelligence as something that can grow, rather than as a fixed quality, tend to respond to setbacks by trying harder rather than giving up. Her work has been very influential, though later studies have found that brief courses aimed at changing students' beliefs produce smaller effects than early results suggested. What seems to matter most is not slogans on classroom walls but the everyday messages students receive: whether teachers praise effort and strategy, and whether mistakes are discussed in the open as part of learning.

None of this means that all failure is useful. Repeated failure without support can take away all hope, and difficulties that are too great simply leave students lost. The key is the right level of challenge, combined with feedback that helps students understand what went wrong and what to do next.

Some teachers have started to build these ideas into their classrooms. They set open problems before explaining methods, give low-stakes quizzes that do not count toward grades, and share their own mistakes. In such classrooms, a wrong answer is not the end of the conversation but the beginning of one. As one teacher put it, "If you are not making mistakes, the work is too easy."`,
      names: ["Manu", "Kapur", "Carol", "Dweck"],
      glossed: ["desirable", "setbacks", "slogans", "low-stakes", "quizzes"],
      questions: [
        [
          ["What happened to students who tried problems before being taught?", "先尝试解题再听讲的学生怎样了？"],
          ["They later understood the material better", "他们后来对材料理解得更深"],
          [
            ["They lost interest in the subject", "他们对这门课失去了兴趣"],
            ["They never learned the correct method", "他们一直没学会正确方法"],
          ],
          [
            '"Students who were asked to attempt problems before being taught how to solve them ... later understood the material better."',
            "先尝试解题、再学方法的学生，后来理解得更深。",
          ],
        ],
        [
          ["When does correcting a mistake seem to help memory most?", "纠正错误在什么情况下最有助于记忆？"],
          ["When the student was confident in the wrong answer", "当学习者对错误答案很有把握时"],
          [
            ["When the student guessed without thinking", "当学习者不加思考地瞎猜时"],
            ["When the teacher does not give the answer", "当老师不给答案时"],
          ],
          ['"Particularly when the student was quite confident in the wrong answer."', "尤其是学习者对错误答案相当有把握的时候。"],
        ],
        [
          ["According to the writer, what is the key to useful failure?", "作者认为，有益的失败关键在哪里？"],
          ["The right level of challenge with helpful feedback", "难度适当，并有帮助性的反馈"],
          [
            ["Failing as often as possible", "尽可能多地失败"],
            ["Avoiding all difficult problems", "避开所有难题"],
          ],
          [
            '"The key is the right level of challenge, combined with feedback that helps students understand what went wrong."',
            "关键在于难度适当，并配以帮助学生理解错在哪里的反馈。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-should-school-start-later",
      title: ["Should School Start Later?", "学校应该晚点上课吗？"],
      body: `Every school morning, millions of teenagers drag themselves out of bed while it is still dark, eat a hurried breakfast and arrive at their first lesson barely awake. Their parents and teachers often blame late nights and phones. But sleep scientists say there is a deeper cause, and they argue that many schools simply start too early.

During adolescence, the body clock shifts. The hormone melatonin, which makes us feel sleepy, is released about two hours later in the evening than it is in younger children and adults. As a result, most teenagers really find it hard to fall asleep before eleven at night, however tired they are. Yet they still need eight to ten hours of sleep. If school starts at half past seven, a teenager who falls asleep at eleven simply cannot get enough.

The consequences of chronic sleep loss are well known. Tired students find it harder to concentrate and remember what they have learned. They are more likely to feel anxious or depressed, to have accidents and to make dangerous decisions. Many teenagers try to catch up at weekends, sleeping until noon, but this further disturbs their body clocks and makes Monday mornings even harder.

Several schools and school districts have tried later start times, and the results have been encouraging. In Seattle, when secondary schools moved their start time from about half past seven to almost nine o'clock in 2016, researchers found that students slept on average more than half an hour longer each night. Students missed school less often and were late less often, and grades in a biology course rose. In 2019, California became the first American state to require most secondary schools to start no earlier than half past eight.

Not everyone is convinced. Changing school times can be complicated and expensive. Bus times may need to change, since many districts use the same buses for primary and secondary schools at different times. Parents who start work early may find it difficult to organise their mornings, and later finishing times can affect sports, part-time jobs and homework. Some critics also argue that students will simply go to bed later if school starts later, although the research so far suggests that this largely does not happen.

For now, sleep experts offer advice that students can follow whatever time their school begins: go to bed at the same time each night, avoid screens in the hour before sleep, spend time outside in the morning and avoid caffeine in the afternoon. But many of them believe that the most useful change would be one that only schools can make.`,
      names: ["Seattle", "California", "American"],
      glossed: ["adolescence", "hormone", "melatonin", "chronic", "punctuality", "caffeine"],
      questions: [
        [
          ["Why do many teenagers find it hard to fall asleep early?", "为什么许多青少年很难早睡？"],
          ["Their body releases the sleep hormone about two hours later", "他们的身体晚大约两小时释放睡眠激素"],
          [
            ["They drink too much milk in the evening", "他们晚上喝太多牛奶"],
            ["They need much less sleep than adults", "他们需要的睡眠比成人少得多"],
          ],
          [
            '"The hormone melatonin ... is released about two hours later in the evening than it is in younger children and adults."',
            "让人犯困的褪黑素在晚上的释放时间比儿童和成人晚约两小时。",
          ],
        ],
        [
          ["What happened when Seattle moved its school start time later?", "西雅图推迟上课时间后发生了什么？"],
          ["Students slept longer and missed school less often", "学生睡得更久，出勤率提高了"],
          [
            ["Students went to bed much later and slept less", "学生睡得更晚，睡眠更少"],
            ["Nothing changed at all", "什么都没变"],
          ],
          [
            '"Students slept on average more than half an hour longer each night. Students missed school less often and were late less often."',
            "学生平均每晚多睡半小时以上，出勤和守时情况都有改善。",
          ],
        ],
        [
          ["What is one difficulty of changing school times?", "改变上课时间有什么困难？"],
          ["Buses are often shared between schools at different times", "不同学校常在不同时间共用校车"],
          [
            ["Teachers refuse to work in the morning", "老师拒绝上午工作"],
            ["Students prefer to start early", "学生更喜欢早上课"],
          ],
          [
            '"Many districts use the same buses for primary and secondary schools at different times."',
            "许多学区的小学和中学在不同时间共用同一批校车。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-is-younger-better-for-languages",
      title: ["Is younger better for languages?", "学语言越早越好吗？"],
      body: `Many parents believe that the earlier a child starts learning a foreign language, the better. In many countries, English lessons now begin in the first years of primary school, and some families send toddlers to bilingual nurseries. But what does the research actually say?

The idea of a "critical period" for language has a long history. It suggests that there is a window in childhood during which the brain is especially ready to learn languages, and that after this window closes, usually thought to be around puberty, learning becomes much harder. There is good evidence for something like this in certain areas. People who learn a language as young children in an environment where it is spoken all around them usually reach a level, especially in pronunciation, that very few adult students achieve. A large study published in 2018, based on the grammar test results of more than half a million people, suggested that the ability to learn grammar to a native level remains strong until about seventeen or eighteen and then declines.

However, this applies to immersion: living in the language every day for many years. The situation in schools is very different. A child who has two or three English lessons a week receives perhaps a hundred hours of the language in a year, far less than a child living abroad. Studies comparing students in Spain who started English at eight with those who started at eleven or later found that, after the same number of hours of teaching, the older starters were often ahead. Older children and teenagers can use their knowledge of their first language, their memory and their ability to understand rules, which allow them to learn faster at first.

This does not mean that early lessons are of no use. Young children often enjoy languages and are less afraid of making mistakes, and an early start can create positive attitudes that last. But researchers argue that the number of hours, the quality of teaching and the amount of contact with the language outside class matter far more than the age at which lessons begin. A good teacher who speaks the language well is more important than an early start with a poor one.

For adults, the message is encouraging. Although few adult students will sound exactly like native speakers, many reach very high levels of fluency and accuracy. Motivation, regular practice and real conversation can achieve a great deal at any age. As one researcher put it, "It is never too late to learn a language. It is only too late to learn it in exactly the same way as a baby."`,
      names: ["English", "Spain"],
      glossed: [
        "accuracy",
        "toddlers",
        "bilingual",
        "nurseries",
        "critical",
        "puberty",
        "pronunciation",
        "immersion",
        "starters",
        "fluency",
      ],
      questions: [
        [
          ["What did the large study of 2018 suggest?", "2018年的大型研究表明了什么？"],
          ["The ability to learn grammar stays strong until about seventeen or eighteen", "学习语法的能力一直很强，到十七八岁左右才下降"],
          [
            ["Adults learn grammar better than children", "成人比儿童更擅长学语法"],
            ["Grammar cannot be learned after the age of five", "五岁以后就学不会语法了"],
          ],
          [
            '"The ability to learn grammar to a native level remains strong until about seventeen or eighteen and then declines."',
            "把语法学到母语水平的能力一直很强，到十七八岁左右才开始下降。",
          ],
        ],
        [
          ["What did studies in Spain find?", "西班牙的研究发现了什么？"],
          ["After the same number of hours, older starters were often ahead", "学习同样的课时后，开始得晚的学生往往领先"],
          [
            ["Children who started at eight were always better", "八岁开始的孩子总是更好"],
            ["Nobody learned any English at school", "没人在学校学会英语"],
          ],
          [
            '"After the same number of hours of teaching, the older starters were often ahead."',
            "在同样的教学课时之后，开始得晚的学生往往领先。",
          ],
        ],
        [
          ["What matters most for learning a language at school, according to researchers?", "研究人员认为，在学校学语言什么最重要？"],
          ["The number of hours, the quality of teaching and contact outside class", "课时多少、教学质量和课外接触"],
          [
            ["Starting before the age of three", "三岁以前开始"],
            ["Having a teacher who is very young", "有一位很年轻的老师"],
          ],
          [
            '"The number of hours, the quality of teaching and the amount of contact with the language outside class matter far more than the age."',
            "课时多少、教学质量和课外接触语言的多少，比开始的年龄重要得多。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-reading-for-pleasure",
      title: ["Reading for pleasure", "为乐趣而阅读"],
      body: `Schools spend a great deal of time teaching children how to read. They spend much less time on whether children want to read. Yet a growing body of research suggests that reading for pleasure, choosing books and reading them because one enjoys it, may be one of the most important influences on the success of a young person, both at school and beyond.

One large study in Britain followed thousands of people born in 1970. It found that children who read for pleasure at the age of ten and often at sixteen made more progress between the ages of ten and sixteen in vocabulary, spelling and even mathematics than those who rarely read. In fact, reading for pleasure was more strongly connected to progress than the education level of the parents. The international PISA tests, taken by students of fifteen in dozens of countries, have found a similar link: students who enjoy reading score higher on reading tests, even after taking family background into account.

Why should reading for pleasure have such an effect? One reason is the huge amount of language it provides. A child who reads for twenty minutes a day meets well over a million words a year, many of them words that rarely appear in conversation. Written language uses a richer vocabulary and more complex sentences than speech, so people who read often gradually absorb them. Reading also builds background knowledge about the world, which makes it easier to understand new texts.

However, surveys in many countries show that reading for pleasure is declining, especially among teenagers. In the United Kingdom, a survey in 2024 found that only around a third of children aged eight to eighteen said they enjoyed reading, the lowest figure in nearly two decades. Competition from phones, games and video is one explanation, but some teachers also blame an approach to reading in school that focuses on tests, short extracts and analysis rather than on enjoying whole books.

What helps? Research suggests several things. Children are more likely to read when they can choose what they read, including comics, magazines and books that adults may consider less serious. Having books at home and easy access to libraries makes a difference. Some schools set aside time each day when everyone, including the teachers, reads a book of their own choice.

None of this requires expensive technology. The most useful tools are often a good library, a choice of interesting books and adults who show that reading is something worth doing for the pleasure it brings. As one teacher put it, the goal is not only to create children who can read, but children who do.`,
      names: ["Britain", "PISA", "United", "Kingdom"],
      glossed: ["mathematics", "vocabulary", "fiction", "extracts", "analysis"],
      questions: [
        [
          ["What did the British study of people born in 1970 find?", "对 1970 年出生者的英国研究发现了什么？"],
          ["Children who read for pleasure made more progress, even in mathematics", "为乐趣阅读的孩子进步更大，连数学也是"],
          [
            ["Reading for pleasure had no effect on school results", "为乐趣阅读对成绩没有影响"],
            ["Only the education of the parents mattered", "只有父母的教育程度起作用"],
          ],
          [
            '"Children who read for pleasure ... made more progress between the ages of ten and sixteen in vocabulary, spelling and even mathematics."',
            "为乐趣而读书的孩子，十到十六岁之间在词汇、拼写甚至数学上进步更大。",
          ],
        ],
        [
          ["Why does reading help with vocabulary?", "阅读为什么有助于词汇？"],
          ["Written language uses a richer vocabulary than speech", "书面语的词汇比口语丰富"],
          [
            ["Books explain every word in a list", "书在列表中解释每个词"],
            ["Readers stop talking to people", "读书的人不再和人说话"],
          ],
          ['"Written language uses a richer vocabulary and more complex sentences than speech."', "书面语比口语用词更丰富，句子更复杂。"],
        ],
        [
          ["What makes children more likely to read?", "什么让孩子更可能去阅读？"],
          ["Being able to choose what they read", "能够自己选择读什么"],
          [
            ["Being given only serious books", "只给他们读严肃的书"],
            ["Taking more reading tests", "参加更多阅读测试"],
          ],
          ['"Children are more likely to read when they can choose what they read."', "孩子能自己选书时，更可能去阅读。"],
        ],
      ],
    }),
    passage({
      id: "b2-education-learning-at-home",
      title: ["Learning at home", "在家上学"],
      body: `For most children, education means going to school. But in some countries, a growing number of families choose to teach their children at home. In the United States, the number of homeschooled children rose fast during the COVID-19 pandemic and has remained higher since, reaching several million. Homeschooling is also common in Canada, Australia and the United Kingdom, while in other countries, such as Germany, it is usually not allowed. In China, children must attend school during the years of compulsory education.

Families choose homeschooling for many reasons. Some are not happy with local schools, worried about bullying, safety or the quality of teaching. Some have children with special needs that they feel schools cannot meet, or children who are very gifted. Others have religious or philosophical reasons, wanting to shape the values of their children themselves. For families who travel often, homeschooling offers freedom.

Those in favour point to several advantages. Lessons can be adapted to each child, allowing them to move quickly through subjects they find easy and spend longer on difficult ones. Learning can follow the interests of a child, and can take place in museums, forests and parks as well as at a kitchen table. Some studies have found that homeschooled children perform as well as or better than their peers on standardised tests.

Critics, however, raise important concerns. The research on academic results is difficult to interpret, because families who choose to homeschool, and who agree to take part in studies, are often not typical: many have parents with a good education and higher incomes. The quality of homeschooling varies a great deal, from carefully planned courses to very little teaching at all. Critics also worry about social development, since homeschooled children may have less daily contact with peers from different backgrounds.

A further concern is keeping children safe. Schools are one of the main places where teachers notice signs that a child is being neglected or harmed. When children are not seen by teachers or other experts, such problems may never be noticed. For this reason, some countries that allow homeschooling require families to register, follow a curriculum, or have their children assessed regularly, while others have almost no rules at all.

The debate reflects a deeper question about the purpose of education and who should control it. Is education mainly the responsibility of parents, who know their children best, or of society, which has an interest in ensuring that every child receives a broad education and learns to live alongside people who are different? Different countries have reached different answers, and the balance continues to shift.`,
      names: ["United", "States", "COVID-19", "Canada", "Australia", "Kingdom", "Germany", "China"],
      glossed: [
        "homeschooled",
        "homeschooling",
        "homeschool",
        "covid",
        "pandemic",
        "compulsory",
        "bullying",
        "gifted",
        "philosophical",
        "peers",
        "standardised",
        "academic",
        "neglected",
        "curriculum",
        "assessed",
      ],
      questions: [
        [
          ["Why do some families choose homeschooling?", "为什么有些家庭选择在家上学？"],
          ["They worry about bullying, safety or teaching quality", "他们担心欺凌、安全或教学质量"],
          [
            ["The law requires it in every country", "每个国家的法律都要求这样做"],
            ["Schools refuse to take their children", "学校拒绝接收他们的孩子"],
          ],
          [
            '"Some are not happy with local schools, worried about bullying, safety or the quality of teaching."',
            "有些家庭对当地学校不满意，担心欺凌、安全或教学质量。",
          ],
        ],
        [
          ["Why is research on homeschooling results hard to interpret?", "为什么在家上学成绩的研究难以解读？"],
          ["The families in studies are often not typical", "参与研究的家庭往往不具代表性"],
          [
            ["Homeschooled children never take tests", "在家上学的孩子从不考试"],
            ["There is no research at all", "根本没有研究"],
          ],
          [
            '"Families who choose to homeschool, and who agree to take part in studies, are often not typical."',
            "选择在家上学并同意参与研究的家庭往往不具代表性。",
          ],
        ],
        [
          ["Why are schools important for child protection?", "学校为什么对保护儿童很重要？"],
          ["Teachers can notice signs that a child is being harmed", "老师能注意到孩子受伤害的迹象"],
          [
            ["Schools give children free meals", "学校给孩子提供免费餐食"],
            ["Children are safer at school than anywhere", "孩子在学校比任何地方都安全"],
          ],
          [
            '"Schools are one of the main places where teachers notice signs that a child is being neglected or harmed."',
            "学校是老师发现孩子受忽视或伤害迹象的主要场所之一。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-should-every-child-learn-to-code",
      title: ["Should every child learn to code?", "每个孩子都该学编程吗？"],
      body: `In 2014, England became one of the first countries to make computer programming part of the national curriculum for all children from the age of five. Since then, many other countries, including China, South Korea and Estonia, have added coding or computational thinking to their schools. Governments argue that in a world run by software, every child should understand how it works. But not everyone agrees about what children should learn, or why.

The arguments in favour are strong. Jobs that require digital skills are growing in almost every industry, and they are often well paid. Learning to code, people in favour say, teaches more than a practical skill. Writing a program requires breaking a problem into small steps, thinking logically, checking ideas and correcting mistakes, an approach sometimes called computational thinking. These habits may be useful far beyond computers.

There is also an argument about fairness. Before coding entered the curriculum, children often learned it only if their parents knew about it, or if they attended a club after school. These children were more likely to be boys and from richer families. Teaching it to everyone, people in favour say, gives all children a chance to discover whether they enjoy it.

Critics raise several concerns. Some argue that the evidence that computational thinking carries over to other subjects is weak; learning to program makes people better at programming, but not always at solving problems in general. Others point out that technology changes quickly. The programming languages taught today may be out of date by the time young children enter work, and recent advances in artificial intelligence, which can now write code from simple instructions, have led some to question whether coding will remain a valuable skill at all.

Teachers raise practical problems too. Many never had any training in computing, and schools in many countries struggle to recruit specialist teachers, who can often earn more in industry. In England, surveys have found that many primary teachers feel unconfident teaching the subject. Time is also limited: every hour spent on coding is an hour not spent on something else.

Many educators now argue for a broader approach. Rather than focusing only on writing code, they suggest teaching children how digital technology works in general: how the internet moves information, how data is collected and used, how algorithms make decisions and how artificial intelligence can be wrong. In this view, the goal is not to turn every child into a programmer, any more than science lessons aim to turn every child into a scientist. It is to help children understand, question and shape the technology that will play such a large part in their lives.`,
      names: ["England", "China", "South", "Korea", "Estonia"],
      glossed: [
        "programming",
        "programmer",
        "curriculum",
        "coding",
        "code",
        "computational",
        "software",
        "digital",
        "logically",
        "animations",
        "motivating",
        "computing",
        "recruit",
        "specialist",
        "unconfident",
        "educators",
        "algorithms",
      ],
      questions: [
        [
          ["What is computational thinking?", "什么是计算思维？"],
          ["Breaking a problem into steps, checking ideas and correcting mistakes", "把问题分解成步骤、检验想法、纠正错误"],
          [
            ["Using a computer to do homework", "用电脑写作业"],
            ["Reading about famous scientists", "阅读著名科学家的故事"],
          ],
          [
            '"Writing a program requires breaking a problem into small steps, thinking logically, checking ideas and correcting mistakes, an approach sometimes called computational thinking."',
            "编写程序要把问题分成小步骤、有逻辑地思考、检验想法、纠正错误，这种方法有时被称为计算思维。",
          ],
        ],
        [
          ["Why do some people question whether coding will stay valuable?", "为什么有人怀疑编程是否会一直有价值？"],
          ["Artificial intelligence can now write code from simple instructions", "人工智能现在能根据简单指令写代码"],
          [
            ["Computers are becoming less common", "电脑越来越少见"],
            ["Children no longer enjoy games", "孩子们不再喜欢游戏"],
          ],
          [
            '"Artificial intelligence, which can now write code from simple instructions, [has] led some to question whether coding will remain a valuable skill."',
            "人工智能现在能根据简单指令写代码，这让一些人怀疑编程是否仍是有价值的技能。",
          ],
        ],
        [
          ["What broader approach do many educators suggest?", "许多教育者建议什么更广泛的方法？"],
          ["Teaching how digital technology works in general", "教孩子数字技术总体上是如何运作的"],
          [
            ["Removing computers from schools", "把电脑从学校拿走"],
            ["Teaching only one programming language", "只教一种编程语言"],
          ],
          ['"They suggest teaching children how digital technology works in general."', "他们建议更全面地教孩子数字技术是怎样运作的。"],
        ],
      ],
    }),
    passage({
      id: "b2-education-a-year-between",
      title: ["A year between", "中间的一年"],
      body: `In some countries, it is common for young people to take a year off between finishing school and starting university. They may travel, work, volunteer or learn new skills. In Britain, where the idea became popular in the second half of the twentieth century, it is known as a "gap year". In other countries, such as China and South Korea, where students usually move straight from school to university, the idea is much less common, though it is slowly attracting interest.

People who support gap years point to several benefits. After years of exams, many students feel tired and not sure about what they want to study. A year away from the classroom can give them time to rest, to think and to gain experience of the world. Volunteering or travelling can build independence, confidence and an understanding of other cultures. Some universities, including Harvard, encourage students who have been accepted to delay their start for a year, believing that they arrive more mature and focused.

There is some research to support these claims. Studies in Australia and the United States have found that students who took a gap year were more motivated at university and, in some cases, achieved higher grades than similar students who did not. A survey of gap year students in the United States found that many said the experience helped them choose their subject or career.

However, critics raise important questions. Gap years can be expensive, particularly if they involve travel abroad, so they are more available to students from richer families. This means that the benefits may go mainly to those who are already advantaged. Some organised volunteering trips abroad have been criticised as "voluntourism": short trips in which young people from rich countries pay to do work, such as building schools or caring for children in orphanages, that may do little good or even cause harm. Others worry that a year away can make it harder to return to study, and that some students lose their academic habits.

A gap year does not have to involve exotic travel. Many young people spend the year working near home, caring for relatives, learning a trade, or doing an internship. The important thing, according to advisers, is to plan the year with clear goals, so that it becomes a time of growth rather than simply a break.

Whether to take a year off is a personal decision that depends on the situation, finances and goals of each student. For some, going straight to university is the right choice. For others, a year between school and further study can be one of the most valuable experiences of their lives.`,
      names: ["Britain", "Norway", "Denmark", "Australia", "China", "South", "Korea", "Harvard", "United", "States"],
      glossed: [
        "gap",
        "mature",
        "motivated",
        "advantaged",
        "voluntourism",
        "orphanages",
        "academic",
        "exotic",
        "internship",
        "advisers",
        "finances",
      ],
      questions: [
        [
          ["Why does Harvard encourage some students to delay their start?", "哈佛为什么鼓励一些学生推迟入学？"],
          ["It believes they arrive more mature and focused", "它认为他们入学时会更成熟、更专注"],
          [
            ["It does not have enough rooms", "它没有足够的房间"],
            ["It wants them to fail", "它希望他们失败"],
          ],
          ['"Believing that they arrive more mature and focused."', "相信他们入学时会更成熟、更专注。"],
        ],
        [
          ["Why may gap years be unfair?", "为什么间隔年可能不公平？"],
          ["They are expensive, so richer students can take them more easily", "它们很贵，富裕学生更容易参加"],
          [
            ["Only boys are allowed to take them", "只允许男生参加"],
            ["Universities refuse students who take them", "大学拒收参加过的学生"],
          ],
          [
            '"Gap years can be expensive ... so they are more available to students from richer families."',
            "间隔年可能很贵，所以富裕家庭的学生更容易参加。",
          ],
        ],
        [
          ['What is "voluntourism"?', '什么是"志愿旅游"？'],
          ["Short paid trips to do volunteer work that may do little good", "付费短期出国做志愿工作，可能没什么益处"],
          [
            ["Working in a hotel for a year", "在酒店工作一年"],
            ["Studying tourism at university", "在大学学习旅游"],
          ],
          [
            '"Short trips in which young people from rich countries pay to do work ... that may do little good or even cause harm."',
            "富国的年轻人花钱短期出国做工作，可能益处很少，甚至有害。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-why-we-forget-what-we-learn",
      title: ["Why we forget what we learn", "为什么学了会忘"],
      body: `Most students know the experience. You study hard for an exam, do well, and a few weeks later you can remember very little of what you learned. Is this a failure of effort, or simply the way memory works? Research on learning suggests that it is largely the second, but also that there are good ways to remember more.

The scientific study of forgetting began in 1885 with the German psychologist Hermann Ebbinghaus. He taught himself lists of nonsense syllables so that his existing knowledge would not help him, and then checked how many he could remember after different periods of time. He found that forgetting is fastest soon after learning: within a day, much of the material was gone. After that, forgetting became slower. This pattern, which has been confirmed by many later studies, is known as the "forgetting curve".

Ebbinghaus also discovered something encouraging. Each time he reviewed the material, he forgot it more slowly. Reviews spread out over time worked especially well. This is now called the "spacing effect": studying the same material in several short sessions spread over days or weeks leads to much better long-term memory than studying it all at once.

A second useful technique is "retrieval practice", which means trying to recall information rather than simply reading it again. In one study, students who read a text and then tried to write down everything they remembered performed better on a test a week later than students who read the text several times. Asking yourself questions, with flashcards, practice questions or by explaining ideas without looking at your notes, strengthens memory more than rereading, even though rereading often feels more useful.

A third technique is "interleaving", or mixing different types of problems in one study session rather than doing one type at a time. In one study, for example, students who did a mixture of problems found it harder during practice but performed better later, because they learned to recognise which method each problem needed.

Many students do not use these methods. Surveys show that rereading and highlighting are the most popular study strategies, although research suggests they are among the least useful. One reason is that the best methods feel difficult. Struggling to recall something seems like a sign of failure, when in fact it is that effort that makes memories stronger.

Forgetting is not simply a bad thing. It helps the mind remove information that is no longer useful. The challenge for students is to give important knowledge the repeated practice, spread over time, that tells the brain it is worth keeping.`,
      names: ["German", "Hermann", "Ebbinghaus", "WID", "ZOF"],
      glossed: [
        "productive",
        "psychologist",
        "psychologists",
        "nonsense",
        "syllables",
        "curve",
        "spacing",
        "cramming",
        "retrieval",
        "recalling",
        "recall",
        "flashcards",
        "strengthens",
        "rereading",
        "interleaving",
        "highlighting",
        "desirable",
      ],
      questions: [
        [
          ["When is forgetting fastest, according to Ebbinghaus?", "根据艾宾浩斯的研究，什么时候遗忘最快？"],
          ["Soon after learning", "刚学完不久"],
          [
            ["Many years after learning", "学完很多年后"],
            ["During sleep only", "只在睡觉时"],
          ],
          ['"He found that forgetting is fastest soon after learning."', "他发现遗忘在刚学完后最快。"],
        ],
        [
          ['What is the "spacing effect"?', '什么是"间隔效应"？'],
          ["Study spread over several sessions leads to better memory", "分几次间隔学习能记得更牢"],
          [
            ["Studying everything the night before an exam", "考前一晚学完所有内容"],
            ["Leaving space between words in your notes", "笔记中词与词之间留空"],
          ],
          [
            '"Studying the same material in several short sessions spread over days or weeks leads to much better long-term memory than studying it all at once."',
            "把同样的内容分成几次短时间学习、分散在几天或几周里，比一次学完记得牢得多。",
          ],
        ],
        [
          ["Why do many students not use effective methods?", "为什么许多学生不用有效的方法？"],
          ["The best methods feel difficult", "有效的方法感觉很难"],
          [
            ["Teachers do not allow them", "老师不允许"],
            ["They cost a lot of money", "它们要花很多钱"],
          ],
          ['"One reason is that the best methods feel difficult."', "原因之一是有效的方法让人感觉困难。"],
        ],
      ],
    }),
    passage({
      id: "b2-education-the-hole-in-the-wall",
      title: ["The hole in the wall", "墙上的洞"],
      body: `In 1999, an Indian scientist called Sugata Mitra carried out a simple experiment. His office in New Delhi was next to a poor area where many children did not go to school. He cut a hole in the wall that separated the office from the street and put a computer with an internet connection in it, at the height of a child. He did not explain what the computer was or how to use it. Then he waited to see what would happen.

Within hours, children gathered around the machine. They had never seen a computer before, and few of them knew any English, the language used on most websites at the time. Yet they soon learned to move the pointer, click on links and find games and drawing programs. They taught each other, and new children learned from the ones who had come before. Mitra repeated the experiment in villages across India with similar results. He called the idea "minimally invasive education".

The experiments attracted wide attention. They helped inspire the novel that became the film Slumdog Millionaire. He created what he called "Self Organised Learning Environments", in which groups of children are given a difficult question, such as "Why do we have fingerprints?", and a computer, and are left to find answers together, with an adult who encourages them rather than teaching. He also organised a network of retired teachers in Britain who spoke to children in India by video, praising and encouraging them. He called them "the granny cloud".

Mitra argued that children have a natural ability to learn by themselves when they are curious and work in groups, and that schools often fail to use it.

However, his work also received serious criticism. Some researchers who visited the computer sites found that many were broken or used mainly for games, and that older boys often controlled them while girls and younger children were pushed aside. Critics argued that the experiments were not carefully designed or measured, so it was hard to know how much children had really learned. Others warned that the idea of children learning without teachers could be used to justify spending less on schools, when what poor children need most is good teachers.

Most education researchers today take a balanced view. Curiosity, cooperation and access to information are strong forces in learning, and children can often achieve more than adults expect. But reading, math and deep knowledge of a subject usually require skilled teaching and careful practice. The hole in the wall showed what children can do on their own; it did not show that they should be left on their own.`,
      names: [
        "Indian",
        "Sugata",
        "Mitra",
        "New",
        "Delhi",
        "English",
        "India",
        "Slumdog",
        "Millionaire",
        "Self",
        "Organised",
        "Learning",
        "Environments",
        "Britain",
      ],
      glossed: [
        "pointer",
        "minimally",
        "invasive",
        "novel",
        "fingerprints",
        "retired",
        "praising",
        "granny",
        "cloud",
        "curious",
        "criticism",
        "justify",
        "curiosity",
        "cooperation",
      ],
      questions: [
        [
          ["What did the children do with the computer in the wall?", "孩子们怎样使用墙上的电脑？"],
          ["They learned to use it and taught each other", "他们学会了使用并互相教"],
          [
            ["They broke it on the first day", "他们第一天就把它弄坏了"],
            ["They waited for a teacher to explain it", "他们等老师来讲解"],
          ],
          [
            '"They taught each other, and new children learned from the ones who had come before."',
            "他们互相教，新来的孩子向先来的孩子学习。",
          ],
        ],
        [
          ['What was "the granny cloud"?', '什么是"奶奶云"？'],
          ["Retired teachers who encouraged children by video", "通过视频鼓励孩子的退休教师"],
          [
            ["A computer program for old people", "给老人用的电脑程序"],
            ["A cloud of smoke over the village", "村子上空的烟雾"],
          ],
          [
            '"He also organised a network of retired teachers in Britain who spoke to children in India by video, praising and encouraging them."',
            "他还组织了英国退休教师网络，通过视频和印度孩子交谈，表扬和鼓励他们。",
          ],
        ],
        [
          ["What did critics warn about Mitra's ideas?", "批评者对米特拉的观点提出了什么警告？"],
          ["They could be used to justify spending less on schools", "它们可能被用来为减少学校投入辩护"],
          [
            ["They would make computers too expensive", "它们会让电脑太贵"],
            ["Children would stop playing games", "孩子们会不再玩游戏"],
          ],
          [
            '"The idea of children learning without teachers could be used to justify spending less on schools."',
            "孩子无需教师就能学习的观点可能被用来为减少学校投入辩护。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-learning-in-two-languages",
      title: ["Learning in two languages", "用两种语言学习"],
      body: `In 1965, a group of parents who spoke English in Saint-Lambert, a suburb of Montreal in Canada, became worried. They lived in Quebec, a province where most people speak French, yet their children were learning very little French at school, where it was taught for only a short time each day. The parents persuaded the local school board to try an experiment: a kindergarten class in which everything was taught in French, by teachers who spoke only French to the children.

This approach, known as immersion, was carefully studied by researchers from McGill University, led by Wallace Lambert. Many people expected the children to fall behind, both in their school subjects and in their first language. The results surprised them. By the end of primary school, the immersion students understood and read French far better than students in ordinary French classes, although their speaking and writing were not as accurate as those of native speakers. They did as well as other students in math and other subjects. Their English reading suffered slightly at first, but they soon caught up once English lessons were introduced.

Immersion is one of several forms of bilingual education. In some schools, students from two language groups learn together, with half of their lessons in each language, so that both groups become bilingual. In others, children who speak a minority language at home, such as Welsh in Wales or Basque in Spain, are taught in that language to help keep it alive.

Research suggests several benefits. Students in good bilingual schools usually reach high levels in both languages and often develop a better understanding of how language works. Some studies have suggested that bilingual people have advantages in certain kinds of attention and mental flexibility, although more recent research has found these effects smaller or less consistent than once believed.

Bilingual education also faces challenges. It requires teachers who speak both languages well and suitable teaching materials, which can be hard to find. For children who arrive at school speaking only a minority language, the design of the teaching matters a great deal. Research suggests that these children usually do better when they first learn to read in their home language and then gradually add the language of the school, rather than being put in classes where they understand nothing. Teaching only in the majority language, a policy sometimes called "sink or swim", often leaves them behind.

The lesson from Saint-Lambert is that children are remarkable at learning languages when they are given the chance to use a language for real purposes. Learning in a language, rather than just learning about it, can be a strong way to become bilingual.`,
      names: [
        "English",
        "Saint-Lambert",
        "Montreal",
        "Canada",
        "Quebec",
        "French",
        "McGill",
        "University",
        "Wallace",
        "Lambert",
        "Welsh",
        "Wales",
        "Basque",
        "Spain",
      ],
      glossed: [
        "suburb",
        "province",
        "persuaded",
        "kindergarten",
        "immersion",
        "accurate",
        "native",
        "bilingual",
        "programmes",
        "minority",
        "mental",
        "flexibility",
        "consistent",
        "majority",
      ],
      questions: [
        [
          ["What did the parents in Saint-Lambert want?", "圣朗贝尔的家长们想要什么？"],
          ["Their children to learn French better", "让孩子把法语学得更好"],
          [
            ["Their children to stop learning French", "让孩子不再学法语"],
            ["A new school for English only", "一所只教英语的新学校"],
          ],
          ['"Their children were learning very little French at school."', "他们的孩子在学校学到的法语很少。"],
        ],
        [
          ["How did the immersion students do in other subjects?", "浸入式学生在其他科目上表现如何？"],
          ["As well as other students", "和其他学生一样好"],
          [
            ["Much worse than other students", "比其他学生差很多"],
            ["They did not study other subjects", "他们不学其他科目"],
          ],
          ['"They did as well as other students in math and other subjects."', "他们在数学和其他科目上和其他学生一样好。"],
        ],
        [
          ["What does research suggest for children who speak only a minority language?", "对只会说少数民族语言的孩子，研究有何建议？"],
          ["First learn to read in their home language, then add the school language", "先用母语学阅读，再逐步加入学校语言"],
          [
            ["Put them in classes where they understand nothing", "把他们放进完全听不懂的班级"],
            ["Never teach them the school language", "永远不教他们学校的语言"],
          ],
          [
            '"These children generally do better when they first learn to read in their home language and then gradually add the language of the school."',
            "这些孩子先用母语学阅读，再逐步加入学校语言，通常学得更好。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-pen-or-keyboard",
      title: ["Pen or keyboard?", "用笔还是用键盘？"],
      body: `Walk into a university lecture today and you will see rows of students typing on laptops. Typing is fast, notes can be searched and shared. Yet some teachers ask students to put their laptops away and take notes by hand. Are they simply old-fashioned, or is there evidence that the pen is better for learning?

A much discussed study, published in 2014 by the psychologists Pam Mueller and Daniel Oppenheimer, compared students who took notes on laptops with students who wrote by hand. Both groups watched recorded talks and then answered questions. On factual questions, the two groups did about equally well. But on questions that required understanding of ideas, the students who had written by hand did better. The researchers found that the students using laptops wrote down many more words, often copying the speaker almost word for word. Because handwriting is slower, the other students had to decide what was important and put it in their own words, which seemed to help them understand and remember.

The study received enormous attention, but later research has made the picture less clear. When other scientists repeated the experiment, some found a smaller advantage for handwriting, and some found almost none. The way students take notes, whether they summarise or simply copy, may matter more than the tool they use.

There is clearer evidence about one problem with laptops: distraction. Studies in real classrooms have found that students with laptops often spend part of the lesson on messages, social media and shopping. In one experiment, students who used laptops for other tasks during a lecture did worse on a test, and so did students sitting near them who could see their screens. Distraction affects not only the person using it but also the people around them.

Research on young children suggests that handwriting has particular value when learning to read and write. Some studies have found that children who write letters by hand recognise them better than children who learn by typing, perhaps because forming each letter with the hand helps the brain to remember its shape. For this reason, many education experts recommend that young children continue to learn handwriting, even as they also learn to type.

Laptops and tablets also have real benefits. They help students with certain disabilities, such as difficulties with handwriting or eyesight.

The best answer may be not "pen or keyboard" but "how and when". Writing by hand may help when the goal is to think and understand. Typing may be more useful for collecting information quickly. And whatever the tool, closing other windows and turning off notifications is probably the best advice of all.`,
      names: ["Pam", "Mueller", "Daniel", "Oppenheimer"],
      glossed: [
        "lecture",
        "laptops",
        "laptop",
        "old-fashioned",
        "factual",
        "equally",
        "handwriting",
        "enormous",
        "summarise",
        "summarising",
        "distraction",
        "recognise",
        "forming",
        "tablets",
        "disabilities",
        "eyesight",
        "notifications",
      ],
      questions: [
        [
          ["What did the 2014 study find about laptop users?", "2014 年的研究发现了笔记本电脑用户的什么特点？"],
          ["They often copied the speaker almost word for word", "他们常常几乎逐字照抄讲话内容"],
          [
            ["They wrote fewer words than others", "他们写的字比别人少"],
            ["They did better on every question", "他们每道题都做得更好"],
          ],
          [
            '"The students using laptops wrote down many more words, often copying the speaker almost word for word."',
            "用笔记本电脑的学生写下的字多得多，常常几乎逐字照抄讲话内容。",
          ],
        ],
        [
          ["How does laptop distraction affect other students?", "笔记本电脑分心怎样影响其他学生？"],
          ["Students sitting nearby who could see the screens did worse", "坐在附近能看到屏幕的学生成绩更差"],
          [
            ["It has no effect on others", "对别人没有影响"],
            ["It helps them concentrate", "它帮助他们集中注意力"],
          ],
          ['"So did students sitting near them who could see their screens."', "坐在他们附近、能看到他们屏幕的学生也考得更差。"],
        ],
        [
          ["Why might handwriting help young children recognise letters?", "为什么手写可能帮助幼儿认字母？"],
          ["Forming each letter by hand may help the brain remember its shape", "用手写出每个字母可能帮助大脑记住形状"],
          [
            ["Pens are cheaper than computers", "笔比电脑便宜"],
            ["Children do not like typing", "孩子们不喜欢打字"],
          ],
          [
            '"Perhaps because forming each letter with the hand helps the brain to remember its shape."',
            "也许是因为用手写出每个字母有助于大脑记住它的形状。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-the-oldest-universities",
      title: ["The oldest universities", "最古老的大学"],
      body: `Universities are among the oldest institutions in the world that still exist. Some have been teaching students without a break for nearly a thousand years. Their history shows how the idea of higher learning developed, and how it spread across cultures.

Centres of advanced learning existed long before the word "university". In ancient India, Nalanda was a great Buddhist centre of study that attracted scholars from across Asia, including China, for several centuries until it was destroyed around the end of the twelfth century. In China, the imperial academy taught future officials of the state, and later, private academies such as the White Deer Grotto Academy became famous centres of Confucian scholarship.

The University of al-Qarawiyyin in Fez, Morocco, is often described as the oldest existing institution of higher learning. It was started in 859 as a mosque by Fatima al-Fihri, the daughter of a wealthy merchant, and it developed into a centre for the study of religion, law, grammar, mathematics and astronomy.

The university in the European sense developed in the late eleventh and twelfth centuries. The University of Bologna in Italy, which is said to have begun in 1088, grew out of groups of students who came to study law. In fact, at Bologna the students themselves created associations that hired the teachers and set rules for them, fining them if they started late or skipped difficult parts of the course. The word "university" comes from the Latin universitas, which at first meant a group or association of people, not a place.

The University of Oxford developed in the late twelfth century, and Cambridge began in 1209 by scholars who had left Oxford after a conflict with the townspeople. Students in these early universities were usually young men, often as young as fourteen, who studied Latin grammar, logic and rhetoric before moving on to arithmetic, geometry, music and astronomy. All teaching was in Latin, which allowed students and teachers to move between universities in different countries.

Many features of modern universities date from this period: degrees, examinations, lectures, gowns worn at ceremonies and the idea that a university should have some independence from kings and churches. Women, however, were excluded for centuries. They were not able to receive degrees at Oxford until 1920 and at Cambridge until 1948.

Today, there are many thousands of universities around the world, and in many countries, more than half of young people go on to higher education. Yet the basic idea remains the one that brought students to Bologna and Fez long ago: a community of people who come together to learn and to question.`,
      names: [
        "India",
        "Nalanda",
        "Buddhist",
        "Asia",
        "China",
        "White",
        "Deer",
        "Grotto",
        "Academy",
        "Confucian",
        "University",
        "al-Qarawiyyin",
        "Fez",
        "Morocco",
        "Fatima",
        "al-Fihri",
        "Al-Azhar",
        "Cairo",
        "European",
        "Bologna",
        "Italy",
        "Paris",
        "Latin",
        "universitas",
        "Oxford",
        "Cambridge",
      ],
      glossed: [
        "institutions",
        "institution",
        "advanced",
        "ancient",
        "scholars",
        "imperial",
        "academy",
        "academies",
        "officials",
        "scholarship",
        "mosque",
        "merchant",
        "mathematics",
        "astronomy",
        "associations",
        "association",
        "fining",
        "skipped",
        "cathedral",
        "townspeople",
        "logic",
        "rhetoric",
        "arithmetic",
        "geometry",
        "theology",
        "examinations",
        "lectures",
        "gowns",
        "ceremonies",
        "excluded",
      ],
      questions: [
        [
          ["Who founded al-Qarawiyyin?", "卡鲁因大学是谁创立的？"],
          ["Fatima al-Fihri, the daughter of a merchant", "商人之女法蒂玛·菲赫里"],
          [
            ["A king of Morocco", "摩洛哥国王"],
            ["A group of students from Bologna", "博洛尼亚的一群学生"],
          ],
          [
            '"It was started in 859 as a mosque by Fatima al-Fihri, the daughter of a wealthy merchant."',
            "它于 859 年由富商之女法蒂玛·菲赫里作为清真寺创立。",
          ],
        ],
        [
          ["What was unusual about the University of Bologna?", "博洛尼亚大学有什么不寻常之处？"],
          ["Students hired the teachers and set rules for them", "学生雇用老师并为他们定规矩"],
          [
            ["Only teachers could vote", "只有老师能投票"],
            ["It had no students", "它没有学生"],
          ],
          [
            '"At Bologna the students themselves created associations that hired the teachers and set rules for them."',
            "在博洛尼亚，学生自己组成团体，雇用老师并为他们制定规则。",
          ],
        ],
        [
          ["Why could students move between universities in different countries?", "学生为什么能在不同国家的大学之间流动？"],
          ["All teaching was in Latin", "所有教学都用拉丁语"],
          [
            ["Travel was free", "旅行免费"],
            ["All universities were in one city", "所有大学都在同一个城市"],
          ],
          [
            '"All teaching was in Latin, which allowed students and teachers to move between universities in different countries."',
            "所有教学都用拉丁语，所以学生和老师能在不同国家的大学之间流动。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-grouping-by-ability",
      title: ["Grouping by ability", "按能力分组"],
      body: `Should children who learn quickly be taught separately from those who learn more slowly? Schools around the world have answered this question in very different ways, and the debate about grouping by ability is one of the oldest in education.

There are several forms of ability grouping. In some systems, students are sent to different schools at a young age based on tests or teacher recommendations. Germany, for example, has traditionally sent children at around ten years old to different types of secondary school, some leading to university and others to vocational training. Other systems keep all students in the same school but put them in separate classes, sometimes called streaming or tracking. A milder form, often called setting, groups students by ability in particular subjects, such as mathematics, while they stay together for others.

People who support it argue that grouping allows teachers to match the pace and difficulty of lessons to students' needs. Students who learn fast are not bored, and students who need more time are not left behind.

Research, however, has produced findings that concern many educators. On average, ability grouping seems to have little overall effect on achievement. Students in higher groups may gain slightly, but students in lower groups often fall further behind. Lower groups are more often taught by less experienced teachers, receive less challenging work and develop lower expectations of themselves. Because placement often reflects family background as much as ability, grouping can increase inequality. Students from poorer families and from minority groups are often overrepresented in lower groups. And once in a group, students rarely move up.

The experience of Finland is often mentioned in this debate. From 1972, Finland replaced a system that divided students at around eleven with a comprehensive school that keeps all children together until the age of sixteen. Finland later achieved some of the best and most equal results in international tests, although many other factors, such as excellent teachers, also played a role. Studies of the reform suggest that it raised achievement among students from poorer families without making it worse for others.

Many researchers now favour more flexible approaches. Teachers can keep mixed classes while providing extra support for students who are struggling and more challenging tasks for those who are ready. Short term groups for particular skills, which change frequently, seem to work better than permanent tracks.

The debate continues because it touches on deep questions about fairness and the purpose of school. Should schools help every student go as far as possible, reduce differences between them, or both? Most educators agree on one thing: whatever the system, every student deserves high expectations and good teaching.`,
      names: ["Germany", "Finland"],
      glossed: [
        "grouping",
        "findings",
        "separately",
        "recommendations",
        "traditionally",
        "secondary",
        "vocational",
        "streaming",
        "tracking",
        "milder",
        "setting",
        "mathematics",
        "pace",
        "educators",
        "overall",
        "achievement",
        "challenging",
        "expectations",
        "placement",
        "inequality",
        "minority",
        "overrepresented",
        "comprehensive",
        "reform",
        "flexible",
        "frequently",
        "permanent",
        "tracks",
      ],
      questions: [
        [
          ['What is "setting"?', '什么是"分科分组"？'],
          ["Grouping students by ability in particular subjects", "在特定科目中按能力分组"],
          [
            ["Sending children to different schools", "把孩子送到不同学校"],
            ["Putting all students together for every subject", "所有科目都把学生放在一起"],
          ],
          [
            '"A milder form, often called setting, groups students by ability in particular subjects, such as mathematics."',
            "一种较温和的形式叫分科分组，在数学等特定科目中按能力分组。",
          ],
        ],
        [
          ["What happens to students in lower groups, according to research?", "研究显示，低水平组的学生会怎样？"],
          ["They often fall further behind", "他们常常落得更远"],
          [
            ["They always move up quickly", "他们总是很快升组"],
            ["They get the best teachers", "他们有最好的老师"],
          ],
          ['"Students in lower groups often fall further behind."', "低水平组的学生常常落得更远。"],
        ],
        [
          ["What did Finland do?", "芬兰做了什么？"],
          ["It kept all children together until sixteen", "让所有孩子在十六岁前一起上学"],
          [
            ["It divided children at age eleven", "它在十一岁时把孩子分流"],
            ["It closed its schools", "它关闭了学校"],
          ],
          [
            '"Finland replaced a system that divided students at around eleven with a comprehensive school that keeps all children together until the age of sixteen."',
            "芬兰用一种让所有孩子在十六岁前一起上学的综合学校，取代了在十一岁左右分流的制度。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-a-garden-for-children",
      title: ["A garden for children", "儿童的花园"],
      body: `Today, in many countries, young children spend a year or more in a kindergarten before starting school. They play, sing, build with blocks and learn to get along with others. The word "kindergarten" is German and means "garden for children". It was invented by a German teacher, Friedrich Froebel, nearly two hundred years ago.

Froebel was born in 1782. As a young man, he worked with the Swiss educator Johann Heinrich Pestalozzi, who believed that children learn best through their senses and activity rather than by memorising words. Froebel developed these ideas further. He believed that early childhood was a special stage of life, with its own value, not just a preparation for school.

In 1837, Froebel opened an institution for young children in Bad Blankenburg, and in 1840 he gave it the name kindergarten. He imagined children as young plants that should be allowed to grow naturally, with teachers as gardeners who care for them. Play, he argued, was not a waste of time but the most important way in which young children learn.

Froebel designed a series of educational toys, which he called "gifts". They included soft balls, wooden blocks, cubes and cylinders. Children used them to explore shapes, numbers and patterns and to build things from their imagination. He also developed "occupations", such as paper folding, weaving, drawing and working with clay, along with songs, games and gardening. Each child in his kindergartens had a small garden to look after.

Froebel also believed that women were especially suited to teaching young children, and he trained many young women as kindergarten teachers. This opened a new profession to women at a time when they had few opportunities for paid work.

Not everyone approved. In 1851, the Prussian government banned kindergartens, believing that they spread dangerous political and religious ideas. Froebel died the following year. But his followers took the idea abroad. The first kindergarten in the United States was opened in 1856 by Margarethe Schurz, a German immigrant, and the first English speaking one in Boston in 1860 by Elizabeth Peabody. Kindergartens soon spread across Europe, America and Japan, and later to China and the rest of the world. The ban in Prussia was lifted in 1860.

The influence of Froebel can still be seen in classrooms today. Building blocks, play based learning and the idea that children learn through activity rather than sitting still all owe something to him.

Debates continue about how much formal teaching young children should receive. But the basic idea that play matters, that a child is not just a small adult, remains his lasting gift.`,
      names: [
        "German",
        "Friedrich",
        "Froebel",
        "Swiss",
        "Johann",
        "Heinrich",
        "Pestalozzi",
        "Bad",
        "Blankenburg",
        "Prussian",
        "United",
        "States",
        "Margarethe",
        "Schurz",
        "English",
        "Boston",
        "Elizabeth",
        "Peabody",
        "Europe",
        "America",
        "Japan",
        "China",
        "Prussia",
        "Frank",
        "Lloyd",
        "Wright",
      ],
      glossed: [
        "kindergarten",
        "kindergartens",
        "childhood",
        "educator",
        "senses",
        "memorising",
        "preparation",
        "institution",
        "naturally",
        "gardeners",
        "educational",
        "cubes",
        "cylinders",
        "imagination",
        "occupations",
        "folding",
        "weaving",
        "clay",
        "gardening",
        "suited",
        "trained",
        "profession",
        "opportunities",
        "approved",
        "religious",
        "immigrant",
        "geometric",
        "architect",
        "shaped",
        "formal",
        "lasting",
      ],
      questions: [
        [
          ["What did Froebel believe about play?", "福禄贝尔对游戏有什么看法？"],
          ["It was the most important way young children learn", "它是幼儿学习最重要的方式"],
          [
            ["It was a waste of time", "它是浪费时间"],
            ["It should only happen at home", "只应在家里进行"],
          ],
          [
            '"Play, he argued, was not a waste of time but the most important way in which young children learn."',
            "他认为游戏不是浪费时间，而是幼儿学习最重要的方式。",
          ],
        ],
        [
          ['What were Froebel\'s "gifts"?', '福禄贝尔的"恩物"是什么？'],
          ["Educational toys such as balls and blocks", "球、积木等教育玩具"],
          [
            ["Presents for teachers", "给老师的礼物"],
            ["Prizes for the best students", "给优秀学生的奖品"],
          ],
          [
            "\"Froebel designed a series of educational toys, which he called 'gifts'. They included soft balls, wooden blocks, cubes and cylinders.\"",
            '福禄贝尔设计了一系列教育玩具，称为"恩物"，包括软球、木积木、立方体和圆柱体。',
          ],
        ],
        [
          ["Why did the Prussian government ban kindergartens?", "普鲁士政府为什么禁止幼儿园？"],
          ["It believed they spread dangerous ideas", "它认为幼儿园传播危险思想"],
          [
            ["There were not enough teachers", "老师不够"],
            ["Children did not like them", "孩子们不喜欢"],
          ],
          [
            '"The Prussian government banned kindergartens, believing that they spread dangerous political and religious ideas."',
            "普鲁士政府禁止幼儿园，认为它们传播危险的政治和宗教思想。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-education-reading-with-fingers",
      title: ["Reading with fingers", "用手指阅读"],
      body: `For most of history, people who were blind had very limited access to education. Books were written for the eye, and few blind people learned to read at all. That changed thanks to a system of raised dots invented by a French teenager, Louis Braille.

Braille was born in 1809 in a small town near Paris. At the age of three, Louis was playing in the workshop of his father, who made leather goods, when a sharp tool injured his eye. Infection spread to both eyes, and by the age of five he was completely blind. At ten, he won a place at the Royal Institution for Blind Youth in Paris, one of the first schools for blind children in the world.

The school had a few books printed in large raised letters, using a method developed by its founder, Valentin Haüy. But the books were heavy and expensive, and reading them was slow, since each letter had to be traced with the fingers.

In 1821, a former army officer, Charles Barbier, visited the school. He had developed a system called "night writing", using raised dots and dashes that could be read by touch. It was intended to let soldiers communicate in the dark without using light, which would show their position to the enemy. This system was based on sounds rather than spelling, and its symbols were too large to feel with a single touch of the finger.

Braille, then only twelve years old, saw the potential of the idea and set out to improve it. By the age of fifteen, he had created a much simpler system. Each character was made from a cell of up to six dots, arranged in two columns of three. With different combinations of dots, the cell could represent all the letters of the alphabet, as well as numbers and punctuation. Crucially, each cell was small enough to be felt with one fingertip, so reading could be fast. Students could also write it using a simple frame and a pointed tool.

Braille became a teacher at the school, and his students loved his system. But it was not officially adopted at the school until 1854, two years after his death from tuberculosis at the age of forty-three. After that, it spread quickly to other countries, and it was adapted for many languages, including Chinese.

Today, braille is used by millions of people around the world. Although many blind people now also use audio books and programs that read text aloud, many say that braille remains essential for spelling, learning and independence.

The fourth of January, the birthday of Louis Braille, is celebrated as World Braille Day.`,
      names: [
        "French",
        "Louis",
        "Braille",
        "Paris",
        "Royal",
        "Institution",
        "Blind",
        "Youth",
        "Valentin",
        "Haüy",
        "Charles",
        "Barbier",
        "Chinese",
        "January",
        "World",
        "Day",
      ],
      glossed: [
        "blind",
        "access",
        "raised",
        "dots",
        "teenager",
        "leather",
        "workshop",
        "injured",
        "infection",
        "founder",
        "traced",
        "former",
        "dashes",
        "communicate",
        "symbols",
        "potential",
        "character",
        "cell",
        "columns",
        "combinations",
        "represent",
        "alphabet",
        "punctuation",
        "crucially",
        "fingertip",
        "frame",
        "pointed",
        "adapted",
        "officially",
        "adopted",
        "tuberculosis",
        "packages",
        "banknotes",
        "displays",
        "pins",
        "audio",
        "essential",
        "independence",
      ],
      questions: [
        [
          ["Why was Barbier's system difficult to read?", "巴比耶的系统为什么难以阅读？"],
          ["Its symbols were too large to feel with one touch", "它的符号太大，一次摸不全"],
          [
            ["It used colours", "它用颜色"],
            ["It was written in English", "它是用英语写的"],
          ],
          ['"Its symbols were too large to feel with a single touch of the finger."', "它的符号太大，手指一次摸不全。"],
        ],
        [
          ["How is each braille character made?", "每个盲文字符是怎样构成的？"],
          ["From a cell of up to six dots", "由最多六个点组成的一个方格"],
          [
            ["From large raised letters", "由大的凸起字母"],
            ["From long and short lines", "由长短线条"],
          ],
          [
            '"Each character was made from a cell of up to six dots, arranged in two columns of three."',
            "每个字符由最多六个点组成的方格构成，排成两列，每列三个。",
          ],
        ],
        [
          ["When was braille officially adopted at his school?", "盲文何时在他的学校被正式采用？"],
          ["In 1854, two years after his death", "1854 年，在他去世两年后"],
          [
            ["In 1821, when Barbier visited", "1821 年，巴比耶来访时"],
            ["It was never adopted", "从未被采用"],
          ],
          [
            '"It was not officially adopted at the school until 1854, two years after his death."',
            "直到 1854 年，即他去世两年后，学校才正式采用盲文。",
          ],
        ],
      ],
    }),
  ],
};
