// The reading unit of the C1 theme Character and Feeling: what shapes personality and emotion, how people judge their
// own abilities and experiences, and how psychologists have studied the inner life, with care about what they found.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("mind"), "mixed-conditionals"]);

/** readingMind is the reading unit of the theme Character and Feeling. */
export const readingMind: ReadingUnitDef = {
  id: "c1-reading-mind",
  title: t("Character and Feeling", "性格与情感"),
  passages: [
    passage({
      id: "c1-mind-the-man-who-was-no-longer-himself",
      title: ["The Man Who Was No Longer Himself", "不再是他自己的人"],
      body: `On 13 September 1848, near the small town of Cavendish, in the state of Vermont, a team of workers was preparing the ground for a new railway line. Their foreman, Phineas Gage, a young man of twenty-five who was described by his employers as the most efficient and capable man in their service, was using a long iron bar to pack an explosive into a hole in the rock. The explosive went off too early. The bar, more than a meter long and about three centimeters thick, was driven upward through his left cheek and out through the top of his head, and came down to land many meters away.

It is astonishing, but Gage survived. He may even have spoken within a few minutes, and he was taken by cart to the town, where he sat on the steps of a hotel waiting for a doctor. The local physician who treated him, John Harlow, cleaned the wound and cared for him through a dangerous infection over the following weeks. Within a few months, Gage had recovered enough to walk, talk and live an independent life. He had lost the sight of his left eye, but his memory, his speech and his ability to move appeared to have suffered little damage.

What had changed, according to Harlow, was his character. In a report published twenty years later, Harlow wrote that the balance between Gage's intellectual abilities and his animal tendencies seemed to have been destroyed. The man who had been careful, polite and reliable was now, Harlow claimed, rude, lacking in patience and not able to keep to his plans. His friends said simply that he was no longer Gage. His employers, who had thought so well of him, would not give him his old job back.

The case became one of the most famous in the history of brain science, because it seemed to show that particular parts of the brain are connected with personality and social behavior, not only with movement and the senses. Later studies of patients with damage to the front of the brain, especially by the neuroscientist Antonio Damasio, found similar changes: people who could still pass tests of intelligence but who made poor decisions in their own lives and had difficulty controlling their feelings. If Gage's injury had not occurred, much of this research would probably have taken longer to begin.

Yet the story that is usually told is simpler than the evidence. Harlow's detailed report appeared long after the event, and other accounts from the time are brief. Over the decades, textbook writers added details that have no clear source, describing Gage as a man given to violence and lies, or as someone who wandered from place to place and showed himself and his iron bar in circuses for the rest of his life. The researcher Malcolm Macmillan, who spent years studying the sources, found that the reality was rather different. Gage did travel and appear in public for a time, but he later worked for about seven years as a driver of coaches pulled by horses in Chile, a job that required planning, skill and reliability. Macmillan suggests that Gage may have recovered a good deal of his social ability, perhaps because a structured job helped him to build it again.

Gage died in 1860, in San Francisco, after a series of seizures. His skull and the iron bar are now kept in a medical museum at Harvard University. Modern researchers have used scans of the skull to estimate exactly which parts of his brain were damaged.

The case teaches two lessons at once. It showed, early and dramatically, that the brain is the physical basis of character. It also shows how a striking story, repeated and made simpler, can drift away from the facts. If later writers had read the sources more carefully, Gage would be remembered today not only as a man who lost himself, but as one who, in part, found himself again.`,
      grammar: ["mixed-conditionals"],
      names: [
        "Cavendish",
        "Vermont",
        "Phineas",
        "Gage",
        "Gage's",
        "John",
        "Harlow",
        "Harlow's",
        "Antonio",
        "Damasio",
        "Malcolm",
        "Macmillan",
        "Chile",
        "San",
        "Francisco",
        "Harvard",
        "University",
      ],
      glossed: [
        "foreman",
        "explosive",
        "physician",
        "intellectual",
        "tendencies",
        "neuroscientist",
        "circuses",
        "coaches",
        "structured",
        "seizures",
        "scans",
      ],
      questions: [
        [
          ["What did Harlow say had changed in Gage after the accident?", "哈洛说事故之后盖奇身上发生了什么变化？"],
          [
            "His character: he became rude, lacked patience and could not keep to his plans",
            "他的性格：他变得急躁、粗鲁，无法坚持自己的计划",
          ],
          [
            ["His memory and speech were completely lost", "他完全丧失了记忆和说话能力"],
            ["He could no longer walk", "他再也不能走路了"],
          ],
          [
            'Harlow wrote that the man who had been "careful, polite and reliable was now, Harlow claimed, rude, lacking in patience and not able to keep to his plans."',
            "哈洛写道，那个原本细心、有礼、可靠的人，现在变得急躁、粗鲁，无法坚持自己的计划。",
          ],
        ],
        [
          ["Why does the writer mention Gage's work as a coach driver in Chile?", "作者为什么提到盖奇在智利当马车夫的工作？"],
          ["It suggests he recovered more social ability than the usual story says", "这说明他恢复的社交能力比通常的故事说的要多"],
          [
            ["It proves that he was given to violence", "这证明他很暴力"],
            ["It shows that he never had a brain injury", "这说明他从来没有脑损伤"],
          ],
          [
            'The job "required planning, skill and reliability", and Macmillan "suggests that Gage may have recovered a good deal of his social ability."',
            "这份工作需要计划、技能和可靠性，麦克米伦因此认为盖奇可能恢复了相当多的社交能力。",
          ],
        ],
        [
          ["What two lessons does the writer draw from the case?", "作者从这个病例中得出了哪两点教训？"],
          [
            "The brain is the physical basis of character, and repeated stories can drift from the facts",
            "大脑是性格的生理基础，而被反复讲述的故事可能偏离事实",
          ],
          [
            ["Railway work is dangerous, and doctors should write reports quickly", "铁路工作很危险，医生应该尽快写报告"],
            ["Personality never changes, and textbooks are always accurate", "性格从不改变，而且教科书总是准确的"],
          ],
          [
            'It "showed, early and dramatically, that the brain is the physical basis of character", and "also shows how a striking story, repeated and made simpler, can drift away from the facts."',
            "它很早就生动地表明大脑是性格的生理基础，也说明一个引人注目的故事在反复讲述和简化中可能偏离事实。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-what-praise-teaches",
      title: ["What Praise Teaches", "表扬教会了什么"],
      body: `When a child solves a difficult problem, what should an adult say? For a long time, many parents and teachers believed that the best response was to tell the child how clever he or she was. Praise of this kind, it was thought, would build confidence, and confident children would try harder. In the last decade of the century, the psychologist Carol Dweck and her colleague Claudia Mueller set out to test this assumption, and their results suggested that it might be a mistake.

In a series of experiments, they gave children around the age of eleven a set of quite easy puzzles. Afterward, every child was told that he or she had done well. But one group was also praised for intelligence, being told that they must be smart at these problems, while another group was praised for effort, being told that they must have worked hard. The children were then offered a choice of further problems: easy ones they would surely solve, or harder ones from which they could learn something new.

Most of the children praised for intelligence chose the easy problems, while most of those praised for effort chose the harder ones. Then all the children were given a set of very difficult problems on which almost everyone did badly. Afterward, the children praised for intelligence enjoyed the task less, gave up more quickly, and, in a final set of easy problems, performed worse than they had at the start. Some of them even exaggerated their scores when they described them to other children. The children praised for effort, by contrast, tended to treat their failure as a sign that they needed to work harder, and their performance improved.

Dweck explained the results with a theory about how people understand ability. Some people, she argued, hold what she later called a fixed mindset: they believe that intelligence is a quality you either have or lack. For them, every challenge is a test of that quality, and failure is a cause of fear because it suggests that they lack it. Others hold a growth mindset: they believe that abilities can be developed through effort, good strategies and help from others. For them, failure is a normal part of learning. Praise for intelligence, she suggested, encourages a fixed mindset, while praise for effort encourages a growth mindset.

The idea became extremely popular. Schools around the world introduced programs to teach growth mindset, and phrases about the power of yet, as in I cannot do this yet, appeared on classroom walls. As often happens with a popular idea, however, the claims sometimes outran the evidence. Later studies found that the effects of brief programs were, on average, much smaller than early enthusiasm had suggested, and some attempts to repeat the original results produced weaker ones. A large study in the United States in 2019 found that a short online program improved the grades of students who had been struggling, but the improvement was modest.

Dweck herself has warned against misunderstanding her work. A growth mindset, she has said, is not simply a matter of praising effort regardless of results, or of telling children that they can do anything. Praising effort that leads nowhere can be as unhelpful as praising intelligence. What matters is to connect effort with learning: to notice the strategies that worked, to look in an honest way at those that did not, and to help children find new ways forward.

The research does not show that the words of a single adult can determine a child's future. It does suggest that the way we describe success and failure teaches lessons of its own. If the children in those first experiments had been praised in a different way, many of them might have chosen to tackle the harder problems.`,
      grammar: ["mixed-conditionals"],
      names: ["Carol", "Dweck", "Claudia", "Mueller", "child's"],
      glossed: ["exaggerated", "outran", "enthusiasm", "tackle"],
      questions: [
        [
          [
            "What happened to the children praised for intelligence after the very difficult problems?",
            "做完很难的题之后，因聪明而受表扬的孩子怎么样了？",
          ],
          [
            "They enjoyed the task less, gave up sooner and did worse on easy problems",
            "他们不那么喜欢这项任务，更早放弃，做简单题时也表现更差",
          ],
          [
            ["They asked for even harder problems", "他们要求做更难的题"],
            ["They performed better than at the start", "他们比一开始表现得更好"],
          ],
          [
            'They "enjoyed the task less, gave up more quickly, and, in a final set of easy problems, performed worse than they had at the start."',
            "他们不那么喜欢这项任务，更快放弃，在最后一组简单题上的表现也比一开始差。",
          ],
        ],
        [
          ["What is the purpose of the fifth paragraph?", "第五段的目的是什么？"],
          [
            "To show that the popularity of the idea went further than the evidence supported",
            "说明这个观点的流行程度超出了证据所能支持的范围",
          ],
          [
            ["To prove that growth mindset programs do not work at all", "证明成长型思维的课程完全没用"],
            ["To describe the design of the original experiment", "描述最初实验的设计"],
          ],
          [
            '"The claims sometimes outran the evidence": later studies found the effects "much smaller than early enthusiasm had suggested", though one study found a "modest" improvement.',
            "有些说法超出了证据：后来的研究发现效果比早期热情所暗示的小得多，不过有一项研究发现了一定程度的改善。",
          ],
        ],
        [
          ["According to Dweck, what is the right way to respond to a child's effort?", "按照德韦克的说法，应该怎样回应孩子的努力？"],
          [
            "Connect effort with learning, by looking at which strategies worked and which did not",
            "把努力和学习联系起来，看看哪些方法有效，哪些无效",
          ],
          [
            ["Praise all effort regardless of results", "不管结果如何，都表扬一切努力"],
            ["Tell the child that he or she can do anything", "告诉孩子他什么都能做到"],
          ],
          [
            '"What matters is to connect effort with learning: to notice the strategies that worked, to look in an honest way at those that did not."',
            "重要的是把努力和学习联系起来：注意哪些方法奏效了，也诚实地看看哪些没有奏效。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-faces-that-everyone-understands",
      title: ["Faces That Everyone Understands", "人人都看得懂的表情"],
      body: `Do people in every culture show their feelings in the same way? In the middle of the twentieth century, most experts thought not. Many anthropologists believed that facial expressions were learned, like languages, and that a smile or a frown could mean quite different things in different places. Charles Darwin had argued the opposite in 1872, in a book on the expression of emotions in people and animals, but his view had gone out of fashion.

In the late years of the decade after 1960, the American psychologist Paul Ekman set out to test the question. He knew that showing photos of faces to people in Europe, America or Japan would not settle it, because people in all these places had seen the same films, magazines and television. If they recognized the same expressions, it might be because they had learned them from the same sources. What he needed was a group of people who had had little or no contact with Western media.

He found one in the highlands of Papua New Guinea, among the Fore people, many of whom had lived in villages with little contact with outsiders until a few years before. Because most of them could not read and the translation of single words for emotions was uncertain, Ekman used stories instead. Through an interpreter, he would tell a short story, for example that a person's friends had come and he was happy, or that his child had died, and then show three photos of faces, asking which one was the best match for the story. The Fore chose the expected faces for happiness, sadness, anger and disgust far more often than chance would predict. They had more difficulty separating fear from surprise, perhaps because in their lives the two often occur together. Ekman also made films of Fore people acting out the stories, and Americans who watched the films could usually identify which emotion was being shown.

From these and other studies, Ekman concluded that a small number of basic emotions, usually given as happiness, sadness, fear, anger, surprise and disgust, are expressed by similar movements of the face across all human cultures. He did not claim that culture had no influence. Different societies, he argued, have different display rules: shared expectations about when it is proper to show a feeling, and to whom. In one study, Japanese and American students watched a disturbing film alone and showed similar expressions; when an older researcher was present, the Japanese students were more likely to cover negative feelings with a smile.

Ekman's work became extremely influential, and it was later used in fields as different as film animation and the training of security officers. In recent years, however, it has been challenged. Some researchers, notably the psychologist Lisa Feldman Barrett, argue that the evidence for universal expressions is weaker than it appears. People in studies are often given a short list of emotion words to choose from, which makes agreement easier. When people are simply asked to describe a face in their own words, agreement falls. Other studies of isolated communities have found that people sometimes interpret faces in a different way, for example seeing a face that Westerners call fearful as threatening.

The debate continues, and the truth may lie somewhere in between. Faces almost certainly carry some information that people everywhere can read, but how much, and how clearly, is still disputed. If Ekman had relied only on photos and lists of words, his conclusions might be easier to dismiss; if his critics are right, the textbook picture of six universal faces is too simple. What is clear is that understanding another person's feelings depends not only on their face but also on the situation, the culture and the relationship between the people involved.`,
      names: [
        "Charles",
        "Darwin",
        "Paul",
        "Ekman",
        "Ekman's",
        "Europe",
        "Japan",
        "Japanese",
        "Western",
        "Westerners",
        "Papua",
        "New",
        "Guinea",
        "Fore",
        "Lisa",
        "Feldman",
        "Barrett",
        "person's",
      ],
      glossed: [
        "anthropologists",
        "frown",
        "highlands",
        "interpreter",
        "disgust",
        "sadness",
        "happiness",
        "animation",
        "notably",
        "universal",
        "fearful",
        "threatening",
      ],
      questions: [
        [
          ["Why did Ekman need to study people with little contact with Western media?", "埃克曼为什么需要研究很少接触西方媒体的人？"],
          [
            "So that agreement could not be explained by everyone having learned from the same films and magazines",
            "这样就不能用“大家都从同样的电影和杂志中学来”来解释一致性",
          ],
          [
            ["Because Western people refused to look at photographs", "因为西方人拒绝看照片"],
            ["Because the Fore had more emotions than other people", "因为福雷人的情绪比其他人多"],
          ],
          [
            'If people recognized the same expressions, "it might be because they had learned them from the same sources."',
            "如果人们认出了相同的表情，那可能是因为他们是从相同的来源学到的。",
          ],
        ],
        [
          [
            "What does the study of Japanese and American students show about display rules?",
            "关于日本和美国学生的研究说明了“表露规则”的什么特点？",
          ],
          ["Culture affects when people show their feelings, especially in front of others", "文化影响人们何时表露情绪，尤其是在别人面前"],
          [
            ["Japanese students feel fewer emotions than Americans", "日本学生的情绪比美国学生少"],
            ["Expressions are completely different in every culture", "每种文化中的表情完全不同"],
          ],
          [
            'Alone, both groups "showed similar expressions; when an older researcher was present, the Japanese students were more likely to cover negative feelings with a smile."',
            "独处时两组学生的表情相似；有年长的研究者在场时，日本学生更可能用微笑掩饰负面情绪。",
          ],
        ],
        [
          ["What is the writer's position in the last paragraph?", "作者在最后一段持什么立场？"],
          [
            "The truth may lie between Ekman and his critics, and context matters for reading feelings",
            "真相可能介于埃克曼和批评者之间，而理解情绪离不开具体情境",
          ],
          [
            ["Ekman was completely wrong", "埃克曼完全错了"],
            ["Faces tell us everything about a person's feelings", "面部表情能告诉我们一个人的全部感受"],
          ],
          [
            '"The truth may lie somewhere in between", and understanding feelings "depends not only on their face but also on the situation, the culture and the relationship."',
            "真相可能介于两者之间；理解别人的感受不仅取决于对方的脸，也取决于情境、文化和彼此的关系。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-why-good-fortune-fades",
      title: ["Why Good Fortune Fades", "好运为什么会褪色"],
      body: `Imagine that you suddenly received a very large sum of money. Most people are confident that it would make them happier, not just for a week but for years. In 1978, three psychologists, Philip Brickman, Dan Coates and Ronnie Janoff-Bulman, published a study that seemed to challenge this belief. They held interviews with people in the state of Illinois who had recently won large prizes in the state lottery, and compared them with people from the same area who had not. They also spoke with people who had recently suffered serious accidents that had left them not able to walk.

The lottery winners, as expected, described winning as a very positive event. But when they were asked how happy they were at present, and how happy they expected to be in a couple of years, their answers were not much higher than those of the people who had won nothing. They also reported taking less pleasure than the comparison group in ordinary activities, such as talking with a friend, hearing a joke or receiving a compliment. The people who had been hurt reported being less happy than the others, but not as much lower as most people would have predicted, and they were full of hope about the future.

The authors explained their results with two ideas. The first is contrast: a great thrill makes each ordinary pleasure seem smaller by comparison. The second is habituation: people quickly get used to a new situation, so that what once seemed wonderful soon feels normal. Later researchers gave the general pattern a vivid name, the hedonic treadmill. Like a person walking on a machine in a gym, we keep moving toward being happier without getting much further, because each improvement in our circumstances soon becomes the new normal.

Later research has confirmed that adaptation is real and strong, but it has also shown that the original picture was too simple. The 1978 study was small, with only twenty-two winners, and the measures were crude. Larger studies that followed thousands of people over many years found that people do not adapt to everything in an equal way. Most people recover much of their previous level of satisfaction after events such as marriage, but some events, such as long-term unemployment or a serious disability, can lower satisfaction for many years, even if not as much as people expect. Studies in Sweden and Britain have found that large lottery prizes do improve the satisfaction of winners with their lives, measured over many years, even if they do not make people feel much happier from day to day.

One of the most useful lessons of this research concerns prediction. People are in general poor at predicting how events will make them feel. Psychologists such as Daniel Gilbert and Timothy Wilson have shown that we tend to overestimate both how strongly and for how long a future event will affect us. We imagine the moment of winning or losing, but forget how many other things will continue to fill our days: work, friends, meals, worries and moments of simple pleasure. They call this error the impact bias.

This has practical consequences. If someone believed that a particular job or possession would make them happy forever, they might give up a great deal to obtain it, and feel disappointed when the pleasure grew weaker. If they had understood adaptation better, they might spend more on experiences and relationships, which research suggests people adapt to more slowly, and less on objects.

The same tendency can also be a source of comfort. People who suffer misfortune are often more resilient than they or others expect. The capacity that makes a new car less exciting after a few months also helps people to build meaningful lives again after loss. Good fortune wears off, but so, in many cases, does bad.`,
      grammar: ["mixed-conditionals"],
      names: [
        "Philip",
        "Brickman",
        "Dan",
        "Coates",
        "Ronnie",
        "Janoff-Bulman",
        "Illinois",
        "Sweden",
        "Britain",
        "Daniel",
        "Gilbert",
        "Timothy",
        "Wilson",
      ],
      glossed: ["lottery", "compliment", "thrill", "habituation", "hedonic", "treadmill", "gym", "overestimate", "resilient", "misfortune"],
      questions: [
        [
          ["What did the 1978 study find about the lottery winners?", "1978 年的研究对彩票中奖者有什么发现？"],
          [
            "They were not much happier than others and took less pleasure in ordinary activities",
            "他们并不比别人快乐多少，而且从日常活动中得到的乐趣更少",
          ],
          [
            ["They were far happier than everyone else for years", "他们在多年里都比其他所有人快乐得多"],
            ["They regretted winning the prize", "他们后悔中了奖"],
          ],
          [
            'Their answers "were not much higher than those of the people who had won nothing", and they reported "taking less pleasure than the comparison group in ordinary activities."',
            "他们的回答并不比什么都没赢的人高多少，而且他们从日常活动中得到的乐趣比对照组少。",
          ],
        ],
        [
          ["Why does the writer mention the larger studies in the fourth paragraph?", "作者为什么在第四段提到规模更大的研究？"],
          ["To show that adaptation is real but not equal for every kind of event", "说明适应确实存在，但对不同事件的适应程度不同"],
          [
            ["To prove that the 1978 study was completely wrong", "证明 1978 年的研究完全错误"],
            ["To show that people never adapt to anything", "说明人们从来不会适应任何事情"],
          ],
          [
            'Adaptation "is real and strong", but "people do not adapt to everything in an equal way", and some events "can lower satisfaction for many years."',
            "适应确实存在且力量强大，但人们对一切事情的适应程度并不相同，有些事件会让满意度在多年里降低。",
          ],
        ],
        [
          ["What is the impact bias?", "什么是“影响偏差”？"],
          ["Overestimating how strongly and how long a future event will affect us", "高估未来事件对我们影响的强度和持续时间"],
          [
            ["Forgetting events that happened in the past", "忘记过去发生的事情"],
            ["Underestimating the value of money", "低估金钱的价值"],
          ],
          [
            '"We tend to overestimate both how strongly and for how long a future event will affect us." They "call this error the impact bias."',
            "我们往往会高估未来事件对我们影响的强度和时间长短，他们把这种错误称为影响偏差。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-lost-in-the-task",
      title: ["Lost in the Task", "沉浸在任务中"],
      body: `Most people can remember times when they were so absorbed in an activity that they forgot about everything else: the hours passed like minutes, they stopped noticing whether they were hungry or tired, and the task seemed to carry them along by itself. The psychologist Mihaly Csikszentmihalyi spent much of his career studying such experiences, and he gave them a name that many of the people he spoke with had used themselves. They described the feeling as being in the flow, like being carried by a current of water.

Csikszentmihalyi was born in 1934 in what is now Croatia, to a Hungarian family, and as a child he lived through the Second World War. He later said that he had noticed how some of the adults around him, who had lost their homes, jobs and status, fell into despair, while others kept their dignity and a sense of purpose. This experience led him to ask what makes a life worth living. After moving to the United States, he began by studying artists who would work for hours on a painting with intense concentration and then, once it was finished, seemed to lose interest in it. The activity itself, rather than the result, seemed to be what mattered to them.

He went on to interview chess players, rock climbers, dancers, surgeons and many others, and later developed a method called experience sampling. People in the study carried an electronic device that signaled them at random moments during the day, and each time they wrote down what they were doing and how they felt. Over many thousands of such reports, a consistent pattern emerged. Flow was most likely when a person met a challenge that was high but suited to his or her skills, when the goals of the activity were clear, and when there was instant feedback about how well it was going.

The balance between challenge and skill turned out to be central. If a task is too easy for a person's abilities, the person becomes bored. If it is far too difficult, the result is anxiety. Flow lies in the narrow region between them, where the task demands everything a person can give, but no more. As skills improve, the same task becomes too easy, and to stay in flow a person must look for greater challenges. This, Csikszentmihalyi argued, is how flow encourages growth: it draws people toward more complex activities over time.

One of his most unexpected results concerned the difference between work and leisure. Many people in his studies reported flow more often at work than in their free time, yet they still said they would prefer to be at leisure. In their free time, many of them chose passive activities, such as watching television, which rarely produced flow and which they did not find especially satisfying. If people had understood the sources of their own satisfaction better, Csikszentmihalyi suggested, they might organize their free time in quite a different way.

Flow is not always beneficial. The same absorption that makes a game of chess or a piece of music so rewarding can make some games and screens very hard to stop, and a person can be in flow while doing something harmful. Researchers have also observed that the concept is not easy to measure, since it depends largely on what people say about their own experience, and that some people seem to enter flow much more easily than others.

Nevertheless, the idea has been influential in education, sport and the design of workplaces. It suggests that a good teacher or manager does not simply make tasks easier, but tries to set challenges that are just beyond what a person can already do, with clear goals and quick feedback. It also offers a useful question for anyone thinking about their own life: when did I last lose track of time, and what was I doing?`,
      names: ["Mihaly", "Csikszentmihalyi", "Croatia", "Hungarian", "Second", "World", "War", "person's"],
      glossed: [
        "despair",
        "climbers",
        "dancers",
        "surgeons",
        "sampling",
        "signaled",
        "feedback",
        "leisure",
        "passive",
        "absorption",
        "dignity",
        "intense",
      ],
      questions: [
        [
          [
            "What experience led Csikszentmihalyi to study what makes life worth living?",
            "什么经历促使契克森米哈赖研究让生活有价值的东西？",
          ],
          ["Seeing how adults reacted differently to losing everything in the war", "看到成年人在战争中失去一切后反应各不相同"],
          [
            ["Failing as an artist himself", "他自己当画家失败了"],
            ["Winning a chess tournament", "赢得了一场国际象棋比赛"],
          ],
          [
            'He "had noticed how some of the adults around him, who had lost their homes, jobs and status, fell into despair, while others kept their dignity and a sense of purpose."',
            "他注意到身边一些失去家园、工作和地位的成年人陷入了绝望，而另一些人却保持着尊严和目标感。",
          ],
        ],
        [
          ["According to the passage, when is flow most likely?", "按照文章的说法，人在什么时候最容易进入“心流”？"],
          [
            "When a high challenge matches a person's skills, with clear goals and quick feedback",
            "挑战很高但与能力相当，目标明确，反馈及时的时候",
          ],
          [
            ["When a task is very easy and relaxing", "任务非常简单轻松的时候"],
            ["When a person is watching television", "看电视的时候"],
          ],
          [
            'Flow "was most likely when a person met a challenge that was high but suited to his or her skills, when the goals of the activity were clear, and when there was instant feedback."',
            "当一个人面对的挑战很高但与自己的能力相当，活动目标明确，并且能立即得到反馈时，最可能进入心流。",
          ],
        ],
        [
          ["What can be inferred from the finding about work and leisure?", "从关于工作与闲暇的发现中可以推断出什么？"],
          ["People are not always good judges of what will satisfy them", "人们并不总能准确判断什么会让自己满足"],
          [
            ["Everyone enjoys work more than free time", "每个人都更喜欢工作而不是闲暇"],
            ["Television always produces flow", "看电视总会带来心流"],
          ],
          [
            'People "reported flow more often at work than in their free time, yet they still said they would prefer to be at leisure", choosing activities they "did not find especially satisfying."',
            "人们在工作中体验到心流的次数多于空闲时，却仍然说更愿意闲着，并选择了一些并不特别令人满足的活动。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-the-feeling-of-being-a-fraud",
      title: ["The Feeling of Being a Fraud", "觉得自己是冒牌货"],
      body: `Some people who are clearly successful by every outside measure are convinced in private that they do not deserve it. They believe that their achievements are the result of luck, good timing or the mistakes of others, and they live with a constant fear that one day they will be found out. In 1978, two psychologists at Georgia State University, Pauline Rose Clance and Suzanne Imes, described this experience in a paper about high-achieving women, and called it the impostor phenomenon.

Clance and Imes had worked with more than a hundred and fifty women, many of them with advanced degrees, respected positions or awards for their work. Despite this evidence of ability, the women often told them that they were not really intelligent and had simply fooled the people around them. Some believed that they had been admitted to their universities by mistake. Others explained a high grade as the result of a teacher who had been especially generous. Praise did not reassure them; it only raised the stakes, because there would be further to fall when the truth came out.

The researchers described a cycle that often kept the feeling alive. When given a new task, a person with impostor feelings becomes anxious and responds either by preparing far more than necessary or by putting the work off until the last moment and then rushing it. When the task goes well, as it usually does, the success is explained away. If they had prepared too much, they decide that only their enormous effort saved them; if they had rushed, they decide that they were lucky. Either way, the success provides no evidence of ability, and the next task brings the same fear.

The original paper focused on women and suggested that social expectations about women and achievement might play a part. Later research, however, found that men report similar feelings too, often at comparable rates, though they may be less ready to talk about them. The experience seems especially common among people entering new environments in which they feel different from those around them: the first person in a family to attend university, members of groups that are rare in a profession, or anyone who has recently been promoted. In such settings, the feeling of not belonging can be reinforced by real signals from others.

It is important to note that the impostor phenomenon is not a medical condition, and Clance and Imes did not describe it as one. Most people have moments of self-doubt, especially when they start something new, and such doubts can even be useful, encouraging people to prepare carefully and to remain open to learning. The difficulty arises when the feeling is persistent and leads people to avoid opportunities, to work themselves into exhaustion, or to dismiss every success as an accident.

Several approaches have been suggested for dealing with it. One is simply to name the feeling and to learn how common it is, which many people find reassuring. Another is to keep a record of real achievements and of the feedback received, so that judgments can be based on evidence rather than on fear. Talking with mentors or colleagues often reveals that people one admires have had the same doubts. Some researchers also argue that organizations should look at their own role: if people from certain backgrounds are made to feel that they do not belong, the problem is not only in their heads.

Perhaps the most striking feature of the impostor phenomenon is that it is not reduced by success itself. If success alone could cure it, the most accomplished people would be free of it, but they often are not. What seems to help is a change in how success is interpreted, so that people come to accept that ability and effort, not luck alone, are what produced it.`,
      names: ["Georgia", "State", "University", "Pauline", "Rose", "Clance", "Suzanne", "Imes"],
      glossed: [
        "high-achieving",
        "impostor",
        "reassure",
        "reassuring",
        "stakes",
        "promoted",
        "reinforced",
        "self-doubt",
        "persistent",
        "exhaustion",
        "mentors",
        "accomplished",
      ],
      questions: [
        [
          ["How did the women in the study explain their successes?", "研究中的女性如何解释自己的成功？"],
          ["As the result of luck, mistakes or the generosity of others", "归因于运气、错误或别人的宽厚"],
          [
            ["As the result of their high intelligence", "归因于自己的高智商"],
            ["As the result of help from their families", "归因于家人的帮助"],
          ],
          [
            'They believed "that they had been admitted to their universities by mistake" or explained "a high grade as the result of a teacher who had been especially generous."',
            "她们认为自己是被大学误录取的，或者把高分解释为老师格外宽厚的结果。",
          ],
        ],
        [
          ["What is the purpose of the third paragraph?", "第三段的目的是什么？"],
          ["To explain a cycle that keeps the impostor feeling alive", "解释让“冒充者”感觉延续下去的循环"],
          [
            ["To show that the feeling disappears after one success", "说明这种感觉在一次成功后就会消失"],
            ["To describe the medical treatment for the condition", "描述这种病的医学治疗方法"],
          ],
          [
            'The paragraph describes "a cycle that often kept the feeling alive": whatever happens, "the success provides no evidence of ability, and the next task brings the same fear."',
            "这一段描述了让这种感觉延续下去的循环：无论如何，成功都不能证明能力，下一项任务又带来同样的恐惧。",
          ],
        ],
        [
          ["What does the writer mean by saying that the problem is not only in their heads?", "作者说问题不只在他们脑子里，是什么意思？"],
          [
            "Organizations can create real signals that make some people feel they do not belong",
            "组织可能发出真实的信号，让一些人觉得自己不属于这里",
          ],
          [
            ["The impostor phenomenon is a disease of the brain", "冒充者现象是一种大脑疾病"],
            ["People with impostor feelings are usually right about themselves", "有冒充者感觉的人通常对自己的判断是正确的"],
          ],
          [
            '"Organizations should look at their own role: if people from certain backgrounds are made to feel that they do not belong, the problem is not only in their heads."',
            "组织应该审视自己的作用：如果某些背景的人被弄得觉得自己不属于这里，那么问题就不只在他们的脑子里。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-how-an-experience-is-remembered",
      title: ["How an Experience Is Remembered", "经历是如何被记住的"],
      body: `Suppose that you had to choose between two experiences that hurt. In the first, you put your hand in very cold water for sixty seconds. In the second, you put your hand in the same cold water for sixty seconds, and then keep it there for another thirty seconds while the water becomes very slightly warmer, so that it remains far from comfortable but a little less cold. The second experience contains everything in the first, plus thirty more seconds of discomfort. Logically, nobody should prefer it. Yet in a famous experiment published in 1993, most people did.

The experiment was carried out by Daniel Kahneman, Barbara Fredrickson and their colleagues. The volunteers experienced both versions, one with each hand, without being told precisely how long each one took. Later, they were asked which one they would rather repeat. About two in every three chose the longer one. When asked to remember each experience, they gave the longer one a better rating overall.

Kahneman explained the result by distinguishing between two ways in which we relate to our experiences. The self that experiences lives through events moment by moment. The self that remembers keeps score afterward and makes decisions about the future. The two do not always agree. The self that remembers, it turns out, does not add up the moments of an experience. Instead, it seems to judge an experience mainly by two moments: the most intense point, or peak, and the end. This is known as the peak-end rule. The length of an experience, in contrast, has little effect, to the surprise of many, on how it is remembered, a pattern called duration neglect.

The same pattern appeared in a study of patients going through a medical exam that caused pain. Patients reported their level of pain every minute, and afterward gave a rating to the whole experience. Their memories were predicted much better by the worst moment and the final minutes than by the total amount of pain. In a follow-up study, the end of the procedure was extended for some patients by a few minutes of milder discomfort. These patients remembered the experience as easier to bear, and were more ready to return for a later exam, which was important for their health.

The peak-end rule has been observed in many other areas, from the memory of holidays and films to the way people judge a meal or a day at work. A holiday that was mostly pleasant but ended with a lost suitcase may be remembered with more irritation than one that was ordinary throughout. A concert that builds to a strong finish may be remembered as better than one that was good in a more consistent way but grew weaker at the end.

These results raise difficult questions. If memory is distorted in this way, which self should we trust when making decisions? One answer is that the self that remembers matters because memories are what we keep: they shape our stories about our lives and our choices about what to do again. Another answer is that the self that experiences matters because it is the one that actually lives through each moment, and a longer period of discomfort is a real cost even if it is forgotten. Kahneman himself acknowledged that there is no simple solution.

The research also has practical uses. Doctors, teachers and designers of services can pay special attention to how experiences end, and individuals can apply it to their own plans. If a difficult task must be done, it may be worth arranging for it to finish with something easier rather than the hardest part. If people understood how their memories were made, they would not always feel better during their experiences, but they might make wiser choices about which experiences to repeat.`,
      grammar: ["mixed-conditionals"],
      names: ["Daniel", "Kahneman", "Barbara", "Fredrickson"],
      glossed: [
        "self",
        "discomfort",
        "logically",
        "peak-end",
        "neglect",
        "intense",
        "follow-up",
        "procedure",
        "milder",
        "suitcase",
        "irritation",
        "distorted",
        "acknowledged",
      ],
      questions: [
        [
          ["What was surprising about the choice most participants made?", "大多数参与者的选择有什么令人意外的地方？"],
          ["They chose to repeat the longer experience, which contained more discomfort", "他们选择重复更长的那次经历，尽管其中的不适更多"],
          [
            ["They refused to repeat either experience", "他们拒绝重复任何一次经历"],
            ["They chose the shorter experience, as expected", "他们如预期那样选择了较短的那次经历"],
          ],
          [
            'The second experience contains "thirty more seconds of discomfort. Logically, nobody should prefer it. Yet... most people did."',
            "第二次经历多了三十秒的不适。按道理没有人会更喜欢它，但大多数人却选了它。",
          ],
        ],
        [
          [
            "According to the peak-end rule, what mainly determines how an experience is remembered?",
            "按照“峰终定律”，主要是什么决定了一段经历如何被记住？",
          ],
          ["Its most intense moment and its end", "其中最强烈的时刻和结尾"],
          [
            ["Its total length", "它的总时长"],
            ["Its first few minutes", "它开头的几分钟"],
          ],
          [
            'The self that remembers "seems to judge an experience mainly by two moments: the most intense point, or peak, and the end."',
            "记忆的自我似乎主要根据两个时刻来评判一段经历：最强烈的那一点，也就是峰值，以及结尾。",
          ],
        ],
        [
          ["How does the writer treat the question of which self we should trust?", "作者如何处理“我们应该相信哪个自我”这个问题？"],
          ["The writer gives arguments for both and says there is no simple solution", "作者给出了支持两方的理由，并说没有简单的答案"],
          [
            ["The writer argues that only the remembering self matters", "作者认为只有记忆的自我才重要"],
            ["The writer says memory is always accurate", "作者说记忆总是准确的"],
          ],
          [
            'The passage gives "one answer" for the self that remembers and "another answer" for the self that experiences, and notes that "Kahneman himself acknowledged that there is no simple solution."',
            "文章为记忆的自我给出了一种回答，为体验的自我给出了另一种回答，并指出卡尼曼本人也承认没有简单的解决办法。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-knowing-what-we-do-not-know",
      title: ["Knowing What We Do Not Know", "知道自己不知道什么"],
      body: `In 1999, two psychologists at Cornell University, David Dunning and Justin Kruger, published a paper with a title that is easy to remember: Unskilled and Unaware of It. They had asked students to take tests of humor, logic and English grammar, and then to estimate how well they had done compared with other students. The results revealed a striking pattern. Students whose scores put them in the bottom quarter, on average, believed that they had done better than about sixty percent of their fellow students. In fact, they had done better than only about twelve percent.

Dunning and Kruger offered an explanation that has since become famous. The skills needed to do a task well, they argued, are often the same skills needed to recognize whether it has been done well. A person who does not understand the rules of grammar will not only make mistakes but will also fail to see them. Lacking the knowledge to judge their own performance, people with little skill in a particular area tend to overestimate it. The researchers also found a smaller effect at the other end: the most skilled students tended to underestimate how much better they were than others, perhaps because they assumed that tasks which were easy for them were easy for everyone.

In a further experiment, the researchers gave some of the students with low scores a short training course in logic. After the training, these students were better at judging their own earlier performance, and they reduced their estimates of how well they had done. In other words, improving their skill also improved their ability to see their own mistakes.

The idea, which became known as the Dunning-Kruger effect, spread far beyond psychology. It is often summarized in a simple form, that ignorant people are the most confident of all, and it has been illustrated on the internet with a line showing confidence rising to a peak among people who are just starting, falling as they learn more, and then slowly rising again with expertise. Neither the summary nor the line gives an accurate picture of the original results. In the data, the least skilled students did not think they were better than the most skilled ones; they simply overestimated their position, while still putting themselves below those who did best.

Some researchers have asked whether the effect is even in part a psychological phenomenon. They point out that a similar pattern would appear in data that were completely random, because of a statistical effect known as regression toward the mean: if the estimates people make of themselves are only loosely related to their true scores, those at the bottom will tend to overestimate and those at the top to underestimate, whatever their psychology. Later studies that controlled for this effect have in general found that a real tendency remains, but that it is smaller than the original paper suggested. The debate is a useful reminder that a striking pattern in data does not always have the explanation that first comes to mind.

Whatever its precise size, the central lesson of the research remains valuable. Each of us is likely to be least aware of our weak points in the very areas where we know least. If we had complete knowledge of a subject, we would see our own errors; since we do not, we often cannot. This suggests the value of seeking feedback from others, of checking our beliefs against evidence, and of treating our own confidence with a certain care, especially in unfamiliar fields.

Dunning himself has emphasized that the effect is not about other, stupid people. It applies to everyone, including experts outside their own fields. The first rule of the Dunning-Kruger club, he has said as a joke, is that you do not know you are a member.`,
      names: ["Cornell", "University", "David", "Dunning", "Justin", "Kruger", "Unskilled", "Unaware", "Dunning-Kruger"],
      glossed: [
        "overestimate",
        "overestimated",
        "underestimate",
        "summarized",
        "expertise",
        "regression",
        "loosely",
        "ignorant",
        "statistical",
      ],
      questions: [
        [
          ["What did the students with the lowest scores believe about their performance?", "得分最低的学生对自己的表现有什么看法？"],
          ["They thought they had done better than most other students", "他们认为自己比大多数其他学生做得好"],
          [
            ["They knew they had done badly", "他们知道自己做得很差"],
            ["They thought they had the best scores of all", "他们认为自己得分是所有人中最高的"],
          ],
          [
            'On average they "believed that they had done better than about sixty percent of their fellow students. In fact, they had done better than only about twelve percent."',
            "平均来说，他们以为自己比约百分之六十的同学做得好，而实际上他们只比约百分之十二的同学好。",
          ],
        ],
        [
          ["Why does the writer mention the line that is popular on the internet?", "作者为什么提到网上流行的那条曲线？"],
          [
            "To show that popular versions of the effect misrepresent the original findings",
            "说明对这一效应的流行说法歪曲了最初的研究结果",
          ],
          [
            ["To prove that the original paper was a fraud", "证明原论文是造假"],
            ["To explain how the tests were designed", "解释测试是如何设计的"],
          ],
          [
            '"Neither the summary nor the line gives an accurate picture of the original results."',
            "那种简单的概括和那条曲线都没有准确反映最初的研究结果。",
          ],
        ],
        [
          ["What point is made by the argument about regression toward the mean?", "关于“回归均值”的论点说明了什么？"],
          [
            "Part of the pattern could appear even in random data, so the real effect may be smaller",
            "这种模式的一部分即使在随机数据中也会出现，所以真实效应可能更小",
          ],
          [
            ["The effect is caused only by students lying about their scores", "这种效应完全是学生谎报分数造成的"],
            ["Skilled people always overestimate themselves", "有能力的人总是高估自己"],
          ],
          [
            '"A similar pattern would appear in data that were completely random", and later studies found that a real tendency remains "but that it is smaller than the original paper suggested."',
            "完全随机的数据也会出现类似的模式；后来的研究发现真实的倾向仍然存在，但比原论文所说的要小。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-why-we-love-what-we-build",
      title: ["Why We Love What We Build", "我们为什么偏爱自己动手做的东西"],
      body: `Anyone who has spent an evening assembling a bookcase from a flat box, struggling with the instructions and searching for a missing screw, may have noticed something odd afterward: the finished bookcase seems more beautiful than an identical one bought ready-made would have been. In 2011, three researchers, Michael Norton, Daniel Mochon and Dan Ariely, set out to measure this feeling, and gave it a name taken from the Swedish furniture company whose products many people assemble themselves. They called it the IKEA effect.

In one of their experiments, some volunteers were asked to assemble a simple storage box from the company, while others were given an identical box that had already been put together. Both groups were then asked how much they would pay for the box. Those who had built their own offered considerably more, on average about sixty-three percent more, than those who had simply examined a finished one. In another study, volunteers folded paper into the shapes of animals and birds, following instructions. Afterward, the people who had made them would pay almost as much for their own amateur creations as other people would pay for shapes made by experts, while those who had not made them thought them worth very little.

An important condition appeared in a further experiment. When volunteers were given tasks that they could not complete, or when they built something and then had to take it apart, the effect disappeared. Effort alone was not enough. What people cared about was effort that led to success. The researchers suggested that building something with success makes people feel competent, and that the object becomes a kind of proof of that competence. In other words, part of what people love in the things they make is the evidence of their own ability.

The idea has a long history in business. A story often told in marketing classes concerns cake mixes, which were introduced in the United States around the middle of the twentieth century and at first sold less well than expected. According to the story, sales improved when manufacturers removed dried egg from the mix, so that the cook had to add a fresh egg. Adding the egg, it is said, gave people a sense that they were really baking rather than simply opening a packet. Experts in the history of food have raised doubts about how much this change actually explained, and other factors were certainly involved, but the story has survived because it seems to express something true.

The effect has practical consequences. Companies increasingly invite customers to take part in creating products, from designing their own shoes to choosing the ingredients of a meal, in part because people value results they have helped to form. Within organizations, people who help to design a plan tend to support it more strongly than those who are simply told about it. The same tendency appears in learning: a solution that a student has struggled to find is often understood and remembered better than one that was explained in advance.

There is also a less welcome side. If people value their own creations too much, they may overestimate their worth to others, as anyone who has tried to sell homemade furniture may discover. Managers may cling to projects they have built themselves, even when better alternatives exist. A researcher who has spent years developing a theory may find it harder than others to see its weak points.

The IKEA effect is a small example of a larger truth about human beings: we do not judge things only by their objective qualities, but also by our relationship to them. If the bookcase had arrived assembled, it would probably seem an ordinary piece of furniture today. Because we built it, however imperfectly, it carries a little of ourselves.`,
      grammar: ["mixed-conditionals"],
      names: ["Michael", "Norton", "Daniel", "Mochon", "Dan", "Ariely", "Swedish", "IKEA"],
      glossed: [
        "bookcase",
        "screw",
        "ready-made",
        "storage",
        "amateur",
        "creations",
        "competence",
        "marketing",
        "mixes",
        "packet",
        "baking",
        "homemade",
        "cling",
        "objective",
        "imperfectly",
      ],
      questions: [
        [
          ["What did the storage box experiment show?", "储物盒实验说明了什么？"],
          ["People who built a box themselves would pay much more for it", "自己组装盒子的人愿意为它付高得多的价钱"],
          [
            ["People preferred boxes that were already assembled", "人们更喜欢已经组装好的盒子"],
            ["Nobody wanted to pay for a simple box", "没有人愿意为一个简单的盒子付钱"],
          ],
          [
            'Those who had built their own "offered considerably more, on average about sixty-three percent more, than those who had simply examined a finished one."',
            "自己组装盒子的人出价高得多，平均比只看了成品的人高出约百分之六十三。",
          ],
        ],
        [
          ["What condition did the further experiment reveal?", "进一步的实验揭示了什么条件？"],
          ["The effect appeared only when the effort led to success", "只有当努力带来成功时，这种效应才会出现"],
          [
            ["The effect was strongest when people failed", "人们失败时这种效应最强"],
            ["Any kind of effort made people value an object more", "任何努力都会让人更看重一件东西"],
          ],
          [
            'When the tasks could not be completed, "the effect disappeared. Effort alone was not enough. What people cared about was effort that led to success."',
            "当任务无法完成时，这种效应就消失了。光有努力是不够的，人们看重的是带来成功的努力。",
          ],
        ],
        [
          ["How does the writer treat the story about cake mixes?", "作者如何对待关于蛋糕粉的故事？"],
          ["As a popular illustration that may not be fully accurate", "把它当作一个流行的例子，但它未必完全准确"],
          [
            ["As scientific proof of the IKEA effect", "当作宜家效应的科学证据"],
            ["As a story invented by the researchers", "当作研究者编造的故事"],
          ],
          [
            'Experts "have raised doubts about how much this change actually explained", but "the story has survived because it seems to express something true."',
            "历史学家质疑这一变化究竟能解释多少，但这个故事流传了下来，因为它似乎抓住了某种真实的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-nobody-is-watching-as-closely-as-you-think",
      title: ["Nobody Is Watching as Closely as You Think", "没人像你以为的那样注意你"],
      body: `Most people know the feeling of walking into a room with a stain on their shirt or a bad haircut, and being sure that everyone has noticed. In 2000, the psychologist Thomas Gilovich and his colleagues at Cornell University published a series of studies that put this feeling to the test. Their conclusion was that people again and again overestimate how much others notice about them, a tendency they called the spotlight effect, because we feel as if a bright light were following us around.

In the most famous experiment, students were asked to put on a T-shirt showing a large picture of a singer, Barry Manilow, whose music was regarded by most students at the time as very unfashionable. Each student then entered a room in which a group of other students were filling in questionnaires, stayed for a short time, and was taken out again. Afterward, the student wearing the shirt was asked to estimate how many people in the room had noticed who was on it. On average, they guessed about half. In fact, only about a quarter had noticed. In a version of the study in which the shirt showed a famous and admired figure, the gap was similar: people still believed that far more observers had noticed than actually had.

Gilovich explained the effect as a problem of perspective. We are, unavoidably, at the center of our own experience. We know exactly what we are wearing, what we said and what mistakes we made, and these details fill our attention. It is difficult to step outside that view and to remember that other people are just as absorbed in their own concerns, including their worries about how they themselves appear. We begin with our own point of view and adjust it to take account of others, but we usually do not adjust it enough.

Further studies found that the effect applies not only to how people look but to how they behave. People who had made an embarrassing comment in a group discussion believed that others had noticed and remembered it far more than they actually had. The same was true of positive actions: people who had made a particularly good contribution also overestimated how much others had registered it. Another study found that students who missed a class thought that their absence had been noticed by more of their classmates than was really the case.

The spotlight effect has a close relative, which Gilovich and his colleagues called the illusion of transparency: the belief that our inner states, such as nervousness, are more visible to others than they are. In one study, people who were asked to give a short speech believed that the audience could clearly see how nervous they were; the audience, in fact, saw much less. In an interesting result, when speakers were told about this illusion before they began, they felt calmer and their speeches received better ratings.

This suggests a practical use for the research. Young people in particular often feel intensely observed, and the fear of being judged can stop them from speaking in class, trying a new activity or asking for help. Knowing about the spotlight effect does not make the feeling disappear, but it can put it in proportion. If you had known that only a quarter of the room would notice your shirt, you would probably feel less embarrassed about it now.

There is a second, gentler lesson as well. If everyone is at the center of his or her own spotlight, then the people we worry about are worrying in much the same way about us. Understanding this can make us less anxious about how we are seen, and also kinder in how we see others.`,
      grammar: ["mixed-conditionals"],
      names: ["Thomas", "Gilovich", "Cornell", "University", "T-shirt", "Barry", "Manilow"],
      glossed: [
        "stain",
        "haircut",
        "spotlight",
        "unfashionable",
        "questionnaires",
        "perspective",
        "unavoidably",
        "embarrassing",
        "illusion",
        "transparency",
        "nervousness",
        "intensely",
        "proportion",
        "gentler",
      ],
      questions: [
        [
          ["What did the T-shirt experiment show?", "T 恤实验说明了什么？"],
          ["People wearing the shirt greatly overestimated how many others had noticed it", "穿这件 T 恤的人大大高估了注意到它的人数"],
          [
            ["Almost everyone in the room noticed the shirt", "房间里几乎每个人都注意到了这件 T 恤"],
            ["Nobody in the room noticed the shirt at all", "房间里根本没有人注意到这件 T 恤"],
          ],
          [
            'The students "guessed about half. In fact, only about a quarter had noticed."',
            "这些学生猜大约一半人注意到了，而实际上只有约四分之一的人注意到。",
          ],
        ],
        [
          ["How does Gilovich explain the spotlight effect?", "吉洛维奇如何解释聚光灯效应？"],
          ["We start from our own point of view and do not adjust enough for others", "我们从自己的视角出发，而对他人视角的调整不够"],
          [
            ["Other people are always judging us", "别人总是在评判我们"],
            ["We pay too little attention to ourselves", "我们对自己的关注太少"],
          ],
          [
            '"We begin with our own point of view and adjust it to take account of others, but we usually do not adjust it enough."',
            "我们从自己的视角出发，再加以调整以考虑别人，但通常调整得不够。",
          ],
        ],
        [
          ["What does the writer suggest is the second lesson of the research?", "作者认为这项研究的第二个启示是什么？"],
          [
            "Since others worry about themselves too, we can be less anxious and kinder to them",
            "既然别人也在担心自己，我们就可以少些焦虑，对别人也更宽容",
          ],
          [
            ["We should never worry about our appearance", "我们永远不应该担心自己的外表"],
            ["We should watch other people more closely", "我们应该更仔细地观察别人"],
          ],
          [
            '"The people we worry about are worrying in much the same way about us", which "can make us less anxious about how we are seen, and also kinder in how we see others."',
            "我们担心的那些人也在以差不多同样的方式担心我们，明白这一点能让我们不那么在意别人怎么看自己，也更宽容地看待别人。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-writing-it-down",
      title: ["Writing It Down", "把它写下来"],
      body: `In the middle of the decade after 1980, James Pennebaker, a psychologist then working at Southern Methodist University in Texas, began a simple experiment that would influence research on health and emotion for decades. He asked university students to come to a laboratory on four days in a row and to write for fifteen minutes each day. One group was asked to write about ordinary, neutral topics, such as a description of their room. The other group was asked to write about the most upsetting or difficult experience of their lives, exploring their deepest feelings about it, without worrying about spelling, grammar or style. Everything they wrote was kept private.

Many of the students in the second group wrote about events that had hurt them: the death of a family member, the end of a relationship, conflicts at home, or experiences they had never told anyone. Immediately after writing, they often reported feeling sadder and more anxious than the students who had written about neutral topics. But in the months that followed, a striking difference appeared. The students who had written about difficult experiences made a smaller number of visits to the university health centre than those in the comparison group.

Over the following years, Pennebaker and many other researchers repeated the experiment in different forms, with people of different ages, occupations and backgrounds. Some studies found improvements in measures of the immune system, the body's defence against illness. Others found that people who wrote about losing their jobs found new work more quickly, or that students who wrote about their worries before an exam performed better. Not every study found a benefit, and the average effect, when all the studies were combined, was real but modest. Still, the basic finding, that writing about emotional experiences can improve wellbeing, has held up extremely well for such a simple intervention.

Why should writing have this effect? Pennebaker's early idea was that keeping important experiences secret requires a kind of effort that never stops, and that this effort places stress on the body. Writing, on this view, lifts the burden. Later, using computer programs to analyse the words that people used, he found a more interesting pattern. The people who gained the most benefit were not those who simply expressed strong emotions. They were those whose writing changed over the days, using more words such as because, realise and understand, as they gradually built a coherent story about what had happened. They also tended to shift their point of view, writing about the experience from more than one angle.

This suggests that the value of writing lies in part in organising experience. An event that hurt and that is remembered as a mixture of images and feelings without order can keep returning to the mind. Turning it into language forces a person to give it a structure, with a beginning, a middle and an end, and to make sense of its causes and consequences. Once an experience has been understood in this way, it may take up less space in the mind.

Pennebaker has been careful to point out the limits of the method. Writing is not a replacement for professional help when someone is in serious distress, and people who find that writing makes them feel worse should stop. It is also not necessary to write every day for years; a few sessions can be enough. Writing about an experience too soon after it has happened, while feelings are still raw, may be less helpful than waiting a little.

For anyone who keeps a diary or writes personal essays, the research offers a quiet encouragement. If you had never put a difficult experience into words, you might still be carrying it in the same confused form. Writing it down, honest and with no audience but yourself, is one of the simplest ways to begin to understand it.`,
      grammar: ["mixed-conditionals"],
      names: ["James", "Pennebaker", "Pennebaker's", "Southern", "Methodist", "University", "Texas", "body's"],
      glossed: ["neutral", "upsetting", "occupations", "wellbeing", "intervention", "burden", "coherent", "distress", "raw"],
      questions: [
        [
          [
            "How did the students who wrote about difficult experiences feel immediately afterward?",
            "写困难经历的学生写完后马上感觉如何？",
          ],
          ["Sadder and more anxious than the other group", "比另一组更悲伤、更焦虑"],
          [
            ["Much happier than before", "比之前快乐得多"],
            ["Exactly the same as the other group", "和另一组完全一样"],
          ],
          [
            '"Immediately after writing, they often reported feeling sadder and more anxious than the students who had written about neutral topics."',
            "刚写完时，他们常常说自己比写中性话题的学生更悲伤、更焦虑。",
          ],
        ],
        [
          ["What kind of writing seemed to help people most?", "什么样的写作似乎对人最有帮助？"],
          [
            "Writing that gradually built a coherent story and looked at the event from more than one angle",
            "逐渐构建出连贯的故事，并从不止一个角度看待事件的写作",
          ],
          [
            ["Writing that expressed strong emotions without any change", "只表达强烈情绪、没有任何变化的写作"],
            ["Writing about neutral topics such as a room", "写房间之类的中性话题"],
          ],
          [
            'Those who gained the most benefit "gradually built a coherent story about what had happened" and wrote "about the experience from more than one angle."',
            "受益最多的人逐渐对发生的事建立起连贯的叙述，并从不止一个角度来写这段经历。",
          ],
        ],
        [
          ["What is the purpose of the sixth paragraph?", "第六段的目的是什么？"],
          ["To set out the limits of writing as a method", "说明写作这种方法的局限"],
          [
            ["To argue that everyone should write every day for years", "主张每个人都应该多年每天写作"],
            ["To show that professional help is never needed", "说明从来不需要专业帮助"],
          ],
          [
            '"Pennebaker has been careful to point out the limits of the method. Writing is not a replacement for professional help."',
            "彭尼贝克一直小心地指出这种方法的局限：写作不能代替专业帮助。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-mind-what-sally-thinks",
      title: ["What Sally Thinks", "萨莉是怎么想的"],
      body: `Two dolls sit on a table in front of a child. One, called Sally, has a basket; the other, called Anne, has a box. Sally puts a marble into her basket and goes out for a walk. While she is away, Anne takes the marble out of the basket and puts it into her box. Sally comes back. The child is then asked a simple question: where will Sally look for her marble?

To an adult, the answer is obvious. Sally did not see the marble being moved, so she will look in her basket, where she left it, even though it is no longer there. Most children under the age of about four, however, point to the box. They know where the marble really is, and they seem not able to separate what they know from what Sally knows. By around four or five, most children give the correct answer. They have understood that another person can hold a belief that is false, and that people act on what they believe rather than on what is true.

The test is known as the Sally-Anne test, and it is one of several false-belief tasks that psychologists have used to study what they call theory of mind: the ability to understand that other people have ideas, desires and beliefs of their own, which may be different from ours. The first such task was devised in 1983 by Heinz Wimmer and Josef Perner, two psychologists working in Austria, using a story about a boy and some chocolate. In 1985, Simon Baron-Cohen, Alan Leslie and Uta Frith, working in London, used the version with Sally and Anne in a study that became very well known.

That study compared three groups of children: typically developing children, children with Down syndrome, and autistic children. Most of the children in the first two groups passed the test, but most of the autistic children, even though their general mental age was higher, did not. The researchers suggested that difficulty in understanding other people's minds might be an important part of autism. This idea had a great influence on research for many years.

Later work has made the picture more complicated. Some autistic people pass false-belief tasks easily, especially as they grow older, while still finding social life hard in other ways. Others have observed that the test depends a great deal on language and attention, so failing it may not always mean a lack of understanding. Autistic writers and researchers have also challenged the idea that the difficulty lies on one side only. The researcher Damian Milton has described a double empathy problem: autistic and non-autistic people may find it just as hard to understand each other, because their ways of thinking and communicating differ.

Research with very young children has added another twist. In 2005, Kristine Onishi and Renée Baillargeon used a method that did not require children to answer questions. Instead, they measured how long fifteen-month-old babies looked at a scene. The babies looked longer when an actor searched in a place that did not fit her false belief, as if they were surprised. Some researchers believe this shows that a basic form of understanding other minds is present much earlier than the classic test suggests, and that the classic test is hard for young children mainly because it requires them to answer a tricky question while ignoring what they themselves know. Others interpret the looking results with more care.

Whatever the details, the ability that the Sally-Anne test explores is central to human life. Without it, we could not explain why a friend is angry, enjoy a story in which a character is deceived, or teach someone something they do not yet know. If children did not develop it, much of what we call social life would be impossible.`,
      grammar: ["mixed-conditionals"],
      names: [
        "Sally",
        "Anne",
        "Sally-Anne",
        "Heinz",
        "Wimmer",
        "Josef",
        "Perner",
        "Austria",
        "Simon",
        "Baron-Cohen",
        "Alan",
        "Leslie",
        "Uta",
        "Frith",
        "London",
        "Down",
        "Damian",
        "Milton",
        "Kristine",
        "Onishi",
        "Renée",
        "Baillargeon",
        "people's",
      ],
      glossed: [
        "marble",
        "false-belief",
        "devised",
        "typically",
        "syndrome",
        "autistic",
        "autism",
        "empathy",
        "non-autistic",
        "twist",
        "fifteen-month-old",
        "deceived",
        "tricky",
      ],
      questions: [
        [
          ["Why do most children under four point to the box?", "为什么大多数四岁以下的孩子会指向盒子？"],
          ["They cannot yet separate what they know from what Sally knows", "他们还无法把自己知道的和萨莉知道的区分开"],
          [
            ["They did not see where Anne put the marble", "他们没有看到安妮把弹珠放在哪里"],
            ["They think Sally saw the marble being moved", "他们认为萨莉看到了弹珠被移动"],
          ],
          [
            'They "know where the marble really is, and they seem not able to separate what they know from what Sally knows."',
            "他们知道弹珠到底在哪里，似乎无法把自己知道的和萨莉知道的区分开来。",
          ],
        ],
        [
          ["What is the double empathy problem?", "什么是“双重共情问题”？"],
          [
            "Autistic and non-autistic people may find it just as hard to understand each other",
            "自闭症人士和非自闭症人士可能同样难以理解对方",
          ],
          [
            ["Autistic people cannot feel any emotions", "自闭症人士感受不到任何情绪"],
            ["Children understand dolls better than people", "孩子理解玩偶比理解人更好"],
          ],
          [
            '"Autistic and non-autistic people may find it just as hard to understand each other, because their ways of thinking and communicating differ."',
            "自闭症人士和非自闭症人士可能同样难以理解对方，因为他们思考和交流的方式不同。",
          ],
        ],
        [
          ["What does the study of fifteen-month-old babies suggest?", "对十五个月大婴儿的研究说明了什么？"],
          [
            "A basic understanding of other minds may appear much earlier than the classic test shows",
            "对他人心理的基本理解可能比经典测试显示的出现得早得多",
          ],
          [
            ["Babies understand language before they can walk", "婴儿在会走路之前就懂语言"],
            ["The classic test is easier than it seems", "经典测试比看起来容易"],
          ],
          [
            '"A basic form of understanding other minds is present much earlier than the classic test suggests."',
            "对他人心理的一种基本理解出现得比经典测试所显示的要早得多。",
          ],
        ],
      ],
    }),
  ],
};
