// The reading unit of IELTS Advanced: six academic passages of 700 to 900 words, the length of a passage of the test, in
// the words of C1 and below, with questions in the formats of IELTS Academic Reading. Every text is written for this
// course.

import { type ReadingUnitDef, t } from "@ga/content";
import { readingWords } from "../levels/c1/reading-words.ts";
import { passageMaker } from "../levels/pre-a1/reading-kit.ts";

const passage = passageMaker(readingWords, []);

const tfng = (statement: string, zh: string) =>
  [`True, False or Not given? ${statement}`, `判断（True / False / Not given）：${zh}`] as const;
const yn = (statement: string, zh: string) =>
  [
    `Does this agree with the writer's views? Yes, No or Not given? ${statement}`,
    `这与作者的观点一致吗？（Yes / No / Not given）${zh}`,
  ] as const;
const T = ["True", "True（正确）"] as const;
const F = ["False", "False（错误）"] as const;
const NG = ["Not given", "Not given（未提及）"] as const;
const Y = ["Yes", "Yes（一致）"] as const;
const N = ["No", "No（不一致）"] as const;

/** ieltsAdvancedReading is the reading unit of the IELTS Advanced course. */
export const ieltsAdvancedReading: ReadingUnitDef = {
  id: "ielts-advanced-reading",
  title: t("IELTS Academic Reading at Bands 7 to 8", "雅思学术阅读：7 到 8 分"),
  passages: [
    passage({
      id: "ielts-advanced-reading-the-clock-that-found-the-sea",
      title: ["The Clock That Found the Sea", "找到海上位置的时钟"],
      body: `For most of the history of sailing, a ship that lost sight of land was, in an important sense, lost. A skilled crew could establish the latitude of the ship, its position north or south of the equator, with reasonable accuracy by measuring the height of the sun at noon or of certain stars at night. Its longitude, its position east or west, was another matter entirely. Ships relied on estimates of their speed and direction, and errors built up with every day at sea. The consequences could be catastrophic: in 1707, several ships of the British navy, returning home in poor weather, hit rocks off the Isles of Scilly because their officers believed them to be elsewhere, and well over a thousand men died.

In principle, the problem had a simple solution. The Earth turns through 360 degrees in twenty-four hours, or fifteen degrees every hour. If a crew knew the precise time at their home port at the moment when the sun was highest above their ship, the difference between that time and local noon would reveal how far east or west they had travelled. The difficulty lay in carrying the time of the home port across the ocean. The best clocks of the age depended on swinging weights, and they were thrown into disorder by the rolling of a ship, by changes of temperature and by damp sea air.

In 1714, the British Parliament passed an act offering a reward of up to twenty thousand pounds, an enormous sum at the time, for a practical method of finding longitude to within half a degree. A Board of Longitude was established to judge the proposals. Most of its members, and most of the leading scientists of the day, expected the answer to come from the study of the stars: by measuring the position of the moon against the stars and comparing it with tables calculated in advance, a skilled officer could, in theory, work out the time at home.

The man who solved the problem by mechanical means came from outside this scientific world altogether. John Harrison was a carpenter from the north of England who had taught himself to build clocks, many of them largely of wood. Around 1735 he showed his first sea clock, a heavy and elaborate machine whose moving parts were balanced against each other so that the motion of a ship would not disturb them. It performed well on a short voyage, but Harrison, a perfectionist, was dissatisfied, and he spent the next two decades building two further clocks, each an improvement on the last.

His decisive insight came late. Rather than refine his large clocks further, he concluded that a much smaller mechanism, beating faster, would be less affected by the motion of the sea. His fourth clock, completed in 1759, looked like a large pocket watch, about thirteen centimetres across. On a voyage from England to Jamaica in 1761 and 1762, it lost only about five seconds in more than eighty days, an error that corresponded to a distance of only a couple of kilometres, well within the terms of the act.

The reward, however, did not follow. The Board, in which astronomers had the greatest influence, insisted on further trials, and it required Harrison to explain his methods in full and to show that other craftsmen could copy the watch. Some experts see in this a genuine and reasonable concern: a single extraordinary instrument was of little use to a navy that needed hundreds. Others see the prejudice of the scientific elite against a craftsman who had taught himself and whose solution competed with their own. Harrison, by then elderly, eventually appealed to King George III, and in 1773 Parliament awarded him a further sum, although he never received the prize itself.

The proof that he had been right came at sea. On his second great voyage, between 1772 and 1775, Captain James Cook carried a copy of Harrison's fourth clock made by another craftsman, and he praised its reliability in the strongest terms. The method of the astronomers remained in use for decades, in part because the new sea clocks, which came to be called chronometers, were expensive. By the middle of the nineteenth century, however, as manufacturers learned to produce them for less, ships regularly carried them, and the problem that had defeated the greatest minds of the previous century had been reduced to the careful winding of a watch.`,
      names: ["Isles", "Scilly", "Parliament", "Jamaica", "George", "III", "John", "Harrison", "Harrison's", "James", "Cook"],
      glossed: ["latitude", "longitude", "chronometers"],
      questions: [
        [
          tfng(
            "Before Harrison's work, sailors could find their position north or south of the equator more easily than their position east or west.",
            "在哈里森之前，水手确定南北位置比确定东西位置容易。",
          ),
          T,
          [F, NG],
          [
            'True: a skilled crew "could establish the latitude of the ship... with reasonable accuracy", whereas longitude "was another matter entirely".',
            "True：水手能“相当准确地”确定纬度，而经度“完全是另一回事”。",
          ],
        ],
        [
          tfng(
            "Most members of the Board of Longitude expected a clockmaker to solve the problem.",
            "经度委员会的大多数成员预计问题会由钟表匠解决。",
          ),
          F,
          [T, NG],
          [
            'False: most of them "expected the answer to come from the study of the stars", from measuring the moon against the stars.',
            "False：他们大多“预计答案来自天文学”，即测量月球相对于恒星的位置。",
          ],
        ],
        [
          tfng("Harrison was paid by the navy to build his first sea clock.", "哈里森建造第一台航海钟是由海军出钱的。"),
          NG,
          [T, F],
          [
            "Not given: the passage says that he showed his first sea clock around 1735, but nothing about who paid for it.",
            "Not given：文章说他在 1735 年前后展示了第一台航海钟，却没有说是谁出的钱。",
          ],
        ],
        [
          ["What led Harrison to build a much smaller fourth timekeeper?", "是什么促使哈里森制造一个小得多的第四台计时器？"],
          [
            "He concluded that a small mechanism beating faster would be less disturbed by the sea",
            "他断定，一个跳动更快的小机构受海浪的干扰会更小",
          ],
          [
            ["The Board demanded an instrument that other makers could copy", "委员会要求一台其他工匠能够仿制的仪器"],
            ["His large clocks had failed on the voyage to Jamaica", "他的大钟在前往牙买加的航行中出了故障"],
          ],
          [
            'The passage calls it "his decisive insight": "a much smaller mechanism, beating faster, would be less affected by the motion of the sea." The demand for copies came after the voyage.',
            "文章称之为他的“决定性的洞见”：一个跳动更快的小得多的机构，受海上运动的影响会更小。要求仿制是在航行之后。",
          ],
        ],
        [
          [
            "Which best describes how the writer presents the Board's refusal to pay the reward?",
            "下面哪一项最能说明作者如何呈现委员会拒绝支付奖金一事？",
          ],
          ["As a question on which experts take two different views", "作为一个专家们持两种不同看法的问题"],
          [
            ["As clear evidence of prejudice against craftsmen", "作为对工匠存有偏见的明证"],
            ["As a fair decision that Harrison came to accept", "作为哈里森最终接受的公正决定"],
          ],
          [
            '"Some experts see in this a genuine and reasonable concern... Others see the prejudice of the scientific elite." The writer reports both and does not choose.',
            "“一些专家认为这是真实而合理的顾虑……另一些人则看到了科学精英的偏见。”作者两种看法都报告了，却没有选边。",
          ],
        ],
        [
          [
            "Complete the sentence with the best ending: The astronomical method stayed in use for many years mainly because ...",
            "选出最恰当的结尾补全句子：天文方法之所以多年来一直被使用，主要是因为……",
          ],
          ["the new timekeepers were expensive", "新的计时器很昂贵"],
          [
            ["it was more accurate than any chronometer", "它比任何航海钟都更准确"],
            ["Captain Cook had doubts about Harrison's design", "库克船长对哈里森的设计有疑虑"],
          ],
          [
            'The method "remained in use for decades, in part because the new sea clocks... were expensive." Cook in fact praised the copy he carried.',
            "这种方法“又用了几十年，部分原因是新的计时器……很昂贵”。库克其实称赞了他携带的复制品。",
          ],
        ],
      ],
    }),
    passage({
      id: "ielts-advanced-reading-why-bridges-sway",
      title: ["Why Bridges Sway", "桥为什么会摇晃"],
      body: `On the tenth of June 2000, thousands of people gathered to cross the newest bridge over the River Thames in London, a light, narrow bridge for people on foot, made of steel and aluminium and connecting St Paul's Cathedral to the Tate Modern gallery. Within minutes of its opening, those on the bridge noticed something worrying: the floor of the bridge had begun to sway from side to side, and many people had to hold on to the handrails. Two days later, the Millennium Bridge was closed, and it would remain closed for almost two years while engineers worked out what had gone wrong.

The episode is often mentioned in the same breath as a far more dramatic failure, that of the Tacoma Narrows Bridge in the American state of Washington. Opened in July 1940, this bridge, which hung from steel cables, was so unusual in its narrow design that its floor moved up and down even in gentle winds, and local people gave it a name: Galloping Gertie. On the seventh of November that year, in a wind of about sixty-four kilometres an hour, the floor began to rotate, first one way and then the other, with great force, and within an hour the central section had torn apart and fallen into the water below. No person was killed, and the event was recorded on film, which has made it one of the most watched engineering failures in history.

Both cases are frequently explained, in textbooks and popular articles, by a single concept: resonance. Every structure has natural frequencies at which it tends to shake, rather as a swing has a natural rhythm. If a force is applied again and again at exactly that rhythm, each push adds to the motion, and the movement grows. On this account, the wind at Tacoma and the steps of the crowd in London happened to match the natural frequencies of the bridges, and the results followed.

Engineers who have studied the two failures regard this explanation as, at best, incomplete. The wind at Tacoma was not a regular series of pushes; it was a rather steady flow of air. What destroyed the bridge was a process now known as aeroelastic flutter, in which the turning of the floor changed the flow of air around it in such a way that the air fed energy back into the turning. The motion, in other words, generated the very force that sustained it. In contrast to simple resonance, this process does not require any external rhythm at all, and it is far more dangerous, because once a certain wind speed is exceeded, the motion can increase without limit.

The behaviour of the Millennium Bridge was harder still to foresee. A walking person pushes the ground not only forward and down but also slightly to each side, as their weight shifts from one foot to the other. Usually, these forces to the side, coming from hundreds of people walking at different rhythms, cancel each other out. When the floor began to move slightly, however, people adjusted their steps without thinking to keep their balance, and in doing so they fell into step with the motion of the bridge and with each other. The more the bridge moved, the more people adjusted, and the more they adjusted, the more it moved. Investigators found that the effect appeared only once the number of people on the bridge passed a certain point, which helped to explain why it had not been predicted.

Once the cause was understood, the solution was relatively modest. Rather than build the bridge again, the engineers installed dampers, devices that absorb the energy of motion, beneath the floor and between its supports. The bridge opened again in February 2002, and tests with large crowds showed that the swaying had been removed. The episode also led to changes in design standards around the world, which now ask engineers to consider the effect of crowds on light bridges for people on foot.

The Tacoma Narrows collapse had an even deeper influence. It led engineers to test models of bridges in wind tunnels before construction and to design floors with shapes that allow air to pass easily over and through them. It also carries a lesson that extends beyond engineering. The most familiar explanation of an event, repeated often enough, can come to seem obvious, even when those who have examined the evidence most carefully have long since moved beyond it. A good explanation must account not only for the fact that something happened, but for the particular way in which it happened.`,
      names: [
        "Thames",
        "London",
        "St",
        "Paul's",
        "Cathedral",
        "Tate",
        "Millennium",
        "Tacoma",
        "Narrows",
        "Washington",
        "Galloping",
        "Gertie",
      ],
      glossed: ["aeroelastic", "flutter", "dampers"],
      questions: [
        [
          tfng("The Millennium Bridge began to sway within minutes of being opened.", "千禧桥开放后几分钟内就开始摇晃。"),
          T,
          [F, NG],
          [
            'True: "Within minutes of its opening, those on the bridge noticed... the floor of the bridge had begun to sway from side to side."',
            "True：开放后几分钟内，桥上的人就注意到桥面开始左右摇晃。",
          ],
        ],
        [
          tfng(
            "The Tacoma Narrows Bridge collapsed in the strongest wind recorded in the area that year.",
            "塔科马海峡大桥在当年该地区记录到的最强风中倒塌。",
          ),
          NG,
          [T, F],
          [
            "Not given: the wind was about sixty-four kilometres an hour, but the passage does not compare it with other winds that year.",
            "Not given：风速约为每小时六十四公里，但文章没有把它和当年的其他风相比。",
          ],
        ],
        [
          [
            "According to engineers, what was the main cause of the Tacoma Narrows collapse?",
            "据工程师说，塔科马海峡大桥倒塌的主要原因是什么？",
          ],
          [
            "The turning floor of the bridge changed the flow of air so that the air increased the turning",
            "转动的桥面改变了气流，使气流加剧了转动",
          ],
          [
            ["Gusts of wind matched the natural rhythm of the bridge", "阵风恰好与大桥的固有节奏吻合"],
            ["The deck was too heavy for its supports", "桥面对支撑结构来说太重"],
          ],
          [
            'In aeroelastic flutter, "the turning of the floor changed the flow of air around it in such a way that the air fed energy back into the turning." Matching rhythm is the resonance account the engineers reject.',
            "在气动弹性颤振中，桥面的转动改变了周围的气流，使气流把能量反馈到转动中。节奏吻合是工程师们所否定的共振解释。",
          ],
        ],
        [
          [
            "Complete the sentence with the best ending: The swaying of the Millennium Bridge was not predicted partly because ...",
            "选出最恰当的结尾补全句子：千禧桥的摇晃之所以没有被预见，部分原因是……",
          ],
          ["it appeared only when there were more than a certain number of people on it", "只有桥上的人数超过一定数量时才会出现"],
          [
            ["the engineers had not tested a model in a wind tunnel", "工程师没有在风洞中测试模型"],
            ["walkers do not normally push the ground to the side", "行人通常不会向侧面推地面"],
          ],
          [
            'The effect "appeared only once the number of people on the bridge passed a certain point, which helped to explain why it had not been predicted." Walkers do push slightly to each side.',
            "这种效应“只有在桥上的人数超过一定数量时才出现，这有助于解释为什么没有被预见”。行人确实会向两侧轻轻用力。",
          ],
        ],
        [
          tfng("The Millennium Bridge had to be largely rebuilt before it could reopen.", "千禧桥必须大部分重建后才能重新开放。"),
          F,
          [T, NG],
          [
            'False: "Rather than build the bridge again, the engineers installed dampers."',
            "False：工程师“没有重建大桥，而是安装了阻尼器”。",
          ],
        ],
        [
          yn(
            "An explanation that is repeated often can be accepted even after experts have found it inadequate.",
            "一种经常被重复的解释，即使专家已经发现它不充分，也可能被人们接受。",
          ),
          Y,
          [N, NG],
          [
            'Yes: the writer says the most familiar explanation "can come to seem obvious, even when those who have examined the evidence most carefully have long since moved beyond it."',
            "Yes：作者说，最常见的解释可能显得不言自明，即使最仔细研究过证据的人早已超越了它。",
          ],
        ],
      ],
    }),
    passage({
      id: "ielts-advanced-reading-the-placebo-puzzle",
      title: ["The Placebo Puzzle", "安慰剂之谜"],
      body: `In 1955, an American doctor, Henry Beecher, published an article with a striking title, The Powerful Placebo. Drawing on a number of earlier studies, he concluded that roughly a third of patients experienced real relief from their symptoms after receiving a treatment that contained no active substance at all, such as a sugar pill or an injection of salt water. The article had an enormous influence. It helped to establish the principle that a new medicine should be compared not with no treatment but with a placebo, and it introduced to a wide audience the idea that belief alone can cure.

Seventy years later, the placebo effect remains one of the most interesting and most misunderstood phenomena in medicine. Part of the difficulty is that the improvement seen in patients who receive a placebo is not always caused by the placebo. Many illnesses improve on their own over time, and people tend to seek treatment when their symptoms are at their worst, so that they would have improved to some degree whatever they had taken. Experts in statistics call the second of these tendencies regression to the mean: a very high or very low result is likely to be followed by one nearer the average. When Beecher's examples were examined again decades later, critics argued that much of what he had put down to the power of belief could be explained in these ways.

The modern clinical trial is designed to separate these influences. Patients are assigned at random to receive either the treatment being studied or a placebo that looks identical, and in a trial described as double-blind, neither the patients nor the doctors treating them know who has received which. Any improvement that would have happened anyway should then occur to the same degree in both groups, so that a difference between them can be explained by the treatment. Some trials add a third group that receives nothing, which allows researchers to estimate how much of the improvement in the placebo group is due to the placebo itself.

Studies of this kind suggest that the placebo effect is real but narrower than Beecher believed. A large review published in 2001 compared patients given placebos with patients given no treatment and found little evidence of any effect on results that could be measured by instruments, such as blood tests. For results that patients report themselves, however, particularly pain and nausea, the placebo groups did somewhat better. Laboratory experiments have since shown that the expectation of relief from pain can cause the body to release its own chemicals against pain, which suggests that, for some symptoms at least, belief has a genuine biological effect.

The context of a treatment appears to matter a great deal. Experiments have found that larger pills, injections and treatments described as expensive tend to produce stronger placebo responses, as does a warm and attentive doctor. The effect can also work in the opposite direction. Patients who are warned that a medicine may cause side effects sometimes report those effects even when they have been given a placebo, a phenomenon known as the nocebo effect. This raises a delicate question for doctors, who have a duty to inform patients of possible risks but who may, by doing so, help to bring them about.

Perhaps the most unexpected results concern placebos that patients know to be placebos. In a study published in 2010, researchers at Harvard gave patients with a common long-term disorder of the stomach and bowel pills that they were told contained no medicine, explaining that such pills had produced improvement in other studies. After three weeks, these patients reported much greater relief than a group that received no treatment. Similar results have since been reported for back pain and other conditions, although the studies have been small and their results will need to be confirmed.

If they are confirmed, the consequences would be large. The traditional argument against the use of placebos in practice is that it requires doctors to hide the truth from their patients, which damages the trust on which medicine depends. An honest placebo would remove that argument. Yet even those who support it warn against exaggerating what it can do. A placebo may ease the experience of an illness, but there is no good evidence that it can make a cancer smaller or cure an infection, and the danger of encouraging patients to rely on belief instead of treatment that works is a serious one.`,
      names: ["Henry", "Beecher", "Beecher's", "Powerful", "Harvard"],
      glossed: ["placebo", "placebos", "nocebo", "nausea", "bowel", "double-blind"],
      questions: [
        [
          tfng(
            "Beecher's article helped to make placebos a standard comparison in tests of new medicines.",
            "比彻的文章促使安慰剂成为新药试验中的标准对照。",
          ),
          T,
          [F, NG],
          [
            'True: it "helped to establish the principle that a new medicine should be compared not with no treatment but with a placebo."',
            "True：它促成了一个原则：新药应与安慰剂对照，而不是与不治疗对照。",
          ],
        ],
        [
          ["What is regression to the mean, as the passage describes it?", "根据文章的描述，什么是“均值回归”？"],
          [
            "The tendency of a very high or very low result to be followed by one nearer the average",
            "一个极高或极低的结果之后往往出现更接近平均值的结果的倾向",
          ],
          [
            ["The tendency of illnesses to become worse without treatment", "疾病不治疗就会恶化的倾向"],
            ["The tendency of patients to believe in their doctors", "病人相信医生的倾向"],
          ],
          [
            'The passage defines it: "a very high or very low result is likely to be followed by one nearer the average." Patients come when symptoms are at their worst, so some improvement follows anyway.',
            "文章的定义是：一个极高或极低的结果之后很可能出现一个更接近平均值的结果。病人在症状最严重时就医，所以无论如何都会有所好转。",
          ],
        ],
        [
          ["Why do some trials include a group that receives no treatment at all?", "为什么有些试验设置了一个完全不接受治疗的组？"],
          [
            "To estimate how much of the improvement in the placebo group the placebo itself causes",
            "为了估计安慰剂组的好转中有多少是安慰剂本身造成的",
          ],
          [
            ["To make sure that the doctors do not know who received the treatment", "为了确保医生不知道谁接受了治疗"],
            ["To test whether the treatment has side effects", "为了检验治疗是否有副作用"],
          ],
          [
            'A third group "allows researchers to estimate how much of the improvement in the placebo group is due to the placebo itself." Keeping doctors unaware is what makes a trial double-blind.',
            "第三组使研究者能够估计安慰剂组的好转中有多少归因于安慰剂本身。让医生不知情是双盲试验的做法。",
          ],
        ],
        [
          tfng(
            "The review of 2001 found that placebos improved the results of blood tests.",
            "2001 年的综述发现，安慰剂改善了血液检查的结果。",
          ),
          F,
          [T, NG],
          [
            'False: it "found little evidence of any effect on results that could be measured by instruments, such as blood tests."',
            "False：它在可以用仪器测量的结果（如血液检查）上，几乎没有发现任何效果的证据。",
          ],
        ],
        [
          tfng(
            "The patients in the Harvard study of 2010 were told that their pills contained no medicine.",
            "2010 年哈佛研究中的病人被告知他们的药片不含任何药物。",
          ),
          T,
          [F, NG],
          [
            'True: they received "pills that they were told contained no medicine".',
            "True：他们得到的药片，研究者明确告诉他们不含任何药物。",
          ],
        ],
        [
          yn(
            "Open placebos could one day replace effective treatments for serious diseases.",
            "公开告知的安慰剂有朝一日可以取代严重疾病的有效疗法。",
          ),
          N,
          [Y, NG],
          [
            'No: "there is no good evidence that it can make a cancer smaller or cure an infection", and relying on belief instead of treatment that works is "a serious" danger.',
            "No：没有可靠证据表明它能使癌症缩小或治愈感染，而依靠信念代替有效治疗是一种严重的危险。",
          ],
        ],
      ],
    }),
    passage({
      id: "ielts-advanced-reading-reading-the-rings-of-trees",
      title: ["Reading the Rings of Trees", "解读树木的年轮"],
      body: `Anyone who has looked at the cut surface of a tree trunk has seen its rings, the pale and dark bands that circle the centre like the waves on a pond when a stone is thrown in. In regions with distinct seasons, a tree adds one ring each year: wood made in spring grows quickly and appears light, while wood made later in the year is harder and darker. Counting the rings reveals the age of the tree. What is less obvious is that the rings also contain a record of the conditions in which the tree grew, and that this record has transformed the study of the past.

The science of finding the dates of events from tree rings owes its origins largely to an American astronomer, Andrew Ellicott Douglass. In the early twentieth century, working in Arizona, Douglass was searching for evidence that cycles of activity on the sun influenced the climate on Earth. Lacking long records of weather, he turned to trees, on the grounds that in a dry region how wide each ring was would reflect the amount of rain that had fallen in that year. He was right about the rings, even if the connection with the sun was never clearly established. Wide rings showed wet years and narrow ones dry years, and the order of wide and narrow rings was the same in trees across a large area, because they had all experienced the same weather.

This observation made possible a technique called cross-dating. If the outer rings of an old piece of timber match the inner rings of a living tree whose age is known, the years of the timber can be established precisely. By comparing the patterns of older and older pieces of wood, each of which shares some years with the next, researchers can build a record without gaps extending far into the past. Douglass applied the method to the wood of ancient settlements in the American Southwest, whose dates nobody knew. For years, a gap separated his record from the living trees, but in 1929 his team found a burned piece of timber that closed it, and the dates when dozens of settlements were built could suddenly be stated to the precise year.

Since then, the method has spread across the world, and records have been constructed that stretch back for thousands of years. Some of the oldest living trees, a species of pine growing high in the mountains of California, are more than four thousand years old, and dead wood preserved in the dry, cold conditions around them extends the record further still. In Europe, wood preserved in wet ground and in the stones of old rivers has allowed researchers to build a record covering more than twelve thousand years.

One of the most significant uses of these records has been to improve another method of finding dates. The radiocarbon method estimates the age of material that was once alive by measuring how much of a particular form of carbon it contains, since this breaks down at a known rate after death. The method assumes, however, that the amount of this carbon in the atmosphere has always been constant, and it has not. By measuring the carbon in rings of known age, scientists have been able to correct for these variations, so that a radiocarbon result can be converted into a calendar date with far greater confidence.

Tree rings are also a valuable source of evidence about past climates. Besides how wide they are, the density of the wood and the chemical composition of each ring vary with temperature and rainfall, and statistical methods allow researchers to estimate the conditions of each year long before instruments recorded them. Such studies have revealed droughts more severe and longer than any in recent times, some of which happened at the same time as the decline of communities of farmers, although experts warn that a drought alone rarely explains why a society changed.

The method has its limits. Trees in tropical regions without clear seasons often do not produce distinct annual rings, and a single tree may now and then miss a ring in a very dry year or produce two in a year with an unusual pattern of rain. These problems are overcome by comparing many trees, so that the errors of one are corrected by the others. It is this patient comparison, rather than any single tree, that gives the record its remarkable precision.`,
      names: ["Andrew", "Ellicott", "Douglass", "Arizona", "Southwest", "California"],
      glossed: ["radiocarbon", "cross-dating"],
      questions: [
        [
          tfng("The light part of a ring is formed early in the year.", "年轮中颜色浅的部分在一年的早些时候形成。"),
          T,
          [F, NG],
          ['True: "wood made in spring grows quickly and appears light."', "True：春天形成的木材长得快，颜色浅。"],
        ],
        [
          tfng(
            "Douglass found strong evidence that activity on the sun affected the climate.",
            "道格拉斯找到了太阳活动影响气候的有力证据。",
          ),
          F,
          [T, NG],
          [
            'False: he was right about the rings, "even if the connection with the sun was never clearly established."',
            "False：他关于年轮的判断是对的，“尽管与太阳的联系始终没有得到明确证实”。",
          ],
        ],
        [
          ["Why could the rings of trees across a large area be compared?", "为什么大范围内的树木年轮可以相互比较？"],
          ["Because the trees had all experienced the same weather", "因为这些树都经历了同样的天气"],
          [
            ["Because the trees were all of the same species", "因为这些树都属于同一物种"],
            ["Because the trees had all been planted in the same year", "因为这些树都是同一年种下的"],
          ],
          [
            'The sequence was the same in trees across a large area "because they had all experienced the same weather."',
            "大范围内树木的年轮序列相同，是因为它们都经历了同样的天气。",
          ],
        ],
        [
          [
            "Complete the sentence with the best ending: The piece of timber found in 1929 was important because it ...",
            "选出最恰当的结尾补全句子：1929 年发现的那块木头之所以重要，是因为它……",
          ],
          ["connected Douglass's sequence to the living trees", "把道格拉斯的年轮序列与活树连接了起来"],
          [
            ["was the oldest piece of wood ever dated", "是有史以来测定年代的最古老的木头"],
            ["proved that the settlements had been destroyed by fire", "证明了那些聚落毁于火灾"],
          ],
          [
            '"A gap separated his record from the living trees, but in 1929 his team found a burned piece of timber that closed it." The timber was burned, but the passage does not say the settlements were destroyed by fire.',
            "他的年轮记录与活树之间有一段空缺，1929 年他的团队找到一块烧焦的木头填补了它。木头是烧过的，但文章没有说聚落毁于火灾。",
          ],
        ],
        [
          ["How have tree rings improved radiocarbon dating?", "树木年轮是怎样改进放射性碳定年法的？"],
          ["They show how the amount of a form of carbon in the atmosphere has varied", "它们显示了大气中某种碳的含量是如何变化的"],
          [
            ["They show the rate at which carbon decays after death", "它们显示了碳在生物死后衰变的速度"],
            ["They make it possible to date material that was never alive", "它们使测定从未有过生命的物质的年代成为可能"],
          ],
          [
            'The method wrongly assumes a constant amount of the carbon in the atmosphere; measuring rings of known age lets scientists "correct for these variations". The rate of decay is already known.',
            "这种方法错误地假定大气中这种碳的含量不变；测量已知年代的年轮，科学家就能校正这些变化。衰变速度本来就是已知的。",
          ],
        ],
        [
          yn(
            "Evidence of a past drought is enough to explain why a farming community declined.",
            "过去发生干旱的证据就足以解释一个农业社区为什么衰落。",
          ),
          N,
          [Y, NG],
          [
            'No: "experts warn that a drought alone rarely explains why a society changed."',
            "No：专家提醒说，仅凭干旱很少能解释一个社会为什么发生变化。",
          ],
        ],
      ],
    }),
    passage({
      id: "ielts-advanced-reading-the-price-of-attention",
      title: ["The Price of Attention", "注意力的代价"],
      body: `In 1971, long before the arrival of the internet, the economist and psychologist Herbert Simon made an observation that now seems prophetic. Information, he observed, consumes the attention of those who receive it; consequently, a wealth of information creates a poverty of attention. For most of history, the scarce resource had been information itself. Simon foresaw a world in which information would be abundant and the ability to attend to it would become the scarce resource, and that is, by any measure, the world in which many of us now live.

The economic consequences of this shift are deep. A large share of the services people use every day, from search engines to social networks and many news sites, are offered free of charge to the people who use them. They are paid for by advertisers, who pay to place their messages in front of an audience. In such a system, the product being sold is, in effect, the attention of the audience, and the companies that provide these services have every incentive to win as much of it as possible and to hold it for as long as they can.

Critics argue that this incentive has influenced the design of digital products in ways that do not serve the people who use them. Feeds that never reach a natural end, notifications that interrupt at moments no one can predict, and videos that begin playing by themselves are all, on this view, designed to make stopping harder than continuing. Some of these features draw on a principle well established in psychology: rewards that arrive at moments no one can predict are particularly good at sustaining a behaviour, and refreshing a feed in the hope of something new follows exactly this pattern.

There is evidence that constant interruption carries a cost. Laboratory studies have found that switching again and again between tasks reduces accuracy and that it takes time to return to full concentration after an interruption. In one experiment that has been reported many times, students who were asked to place their phones in another room performed better on tests of memory and problem solving than those whose phones were on the desk in front of them, even though the phones were silent and turned face down. The researchers suggested that simply having the device nearby used up attention that would otherwise have been available for the task.

It would be easy to conclude from all this that digital technology is simply harmful, but the evidence does not support so sweeping a judgment, and I believe it is wrong. Studies of the effects of screen time on the health and mood of young people have produced results that conflict, and the larger and more careful studies have usually found the average connection to be small. Much depends on what people are doing: talking with friends, learning a new skill and creating something are very different from moving through content without paying real attention. To treat all time spent on a screen as the same is to ignore the differences that matter most.

What the economics of attention does suggest is that the responsibility for managing attention should not rest entirely on individuals. Advice to switch off notifications or to keep phones out of the bedroom is sensible, but it places the weight on the individual while leaving unchanged the design choices that make such advice necessary. Some governments have begun to consider rules on features aimed at children, and some companies now offer tools that let people set limits on their own use. Whether such measures will make a significant difference remains to be seen, since they run against the commercial logic on which the services depend.

Simon's insight also has a side that offers hope. If attention is scarce, then it is valuable, and what is valuable can be protected and spent with care. Schools, families and individuals can treat attention as something to be developed rather than merely consumed: by setting aside time for long periods of reading, by making a habit of finishing one task before beginning another, and by noticing what they are giving their attention to and why. In a world competing for our attention, the capacity to direct it may be among the most important skills that education can provide.`,
      names: ["Herbert", "Simon", "Simon's"],
      questions: [
        [
          tfng(
            "Simon made his observation about attention after the internet had become widely used.",
            "西蒙是在互联网广泛使用之后提出他关于注意力的观点的。",
          ),
          F,
          [T, NG],
          [
            'False: he made it in 1971, "long before the arrival of the internet".',
            "False：他在 1971 年提出这一观点，那是在互联网出现很久之前。",
          ],
        ],
        [
          [
            "According to the passage, why do companies that offer free services want to hold users' attention?",
            "根据文章，提供免费服务的公司为什么想抓住用户的注意力？",
          ],
          ["Because their income comes from advertisers who pay to reach an audience", "因为它们的收入来自付费触达受众的广告商"],
          [
            ["Because users pay more the longer they stay", "因为用户停留越久付费越多"],
            ["Because governments reward the most popular services", "因为政府奖励最受欢迎的服务"],
          ],
          [
            'The services "are paid for by advertisers, who pay to place their messages in front of an audience", so "the product being sold is, in effect, the attention of the audience."',
            "这些服务由广告商出钱，广告商付费把信息投放到受众面前；所以实际上被出售的产品是用户的注意力。",
          ],
        ],
        [
          tfng(
            "In the experiment described, students did better when their phones were in another room than when silent phones lay on the desk.",
            "在文中描述的实验中，手机放在另一个房间的学生，比静音手机放在桌上的学生表现更好。",
          ),
          T,
          [F, NG],
          [
            'True: students with phones in another room performed better than those whose phones were on the desk, "even though the phones were silent and turned face down."',
            "True：手机放在另一个房间的学生比手机放在桌上的学生表现更好，尽管那些手机是静音的，而且屏幕朝下。",
          ],
        ],
        [
          yn("All time spent in front of a screen harms young people in the same way.", "在屏幕前度过的所有时间都以同样的方式伤害年轻人。"),
          N,
          [Y, NG],
          [
            'No: the writer says the evidence "does not support so sweeping a judgment", and that treating all screen time "as the same is to ignore the differences that matter most."',
            "No：作者说证据并不支持如此笼统的判断，把所有屏幕时间等同看待就忽视了最重要的区别。",
          ],
        ],
        [
          yn("Advice to individuals is not enough on its own to deal with the problem.", "仅靠给个人提建议，不足以解决这个问题。"),
          Y,
          [N, NG],
          [
            'Yes: such advice "is sensible, but it places the weight on the individual while leaving unchanged the design choices that make such advice necessary."',
            "Yes：这类建议是明智的，但它把负担放在用户身上，却没有触及使这些建议成为必要的设计选择。",
          ],
        ],
        [
          ["What is the writer's main purpose in the last paragraph?", "作者在最后一段的主要目的是什么？"],
          ["To show that the scarcity of attention also suggests a way of protecting it", "说明注意力的稀缺也提示了保护它的方法"],
          [
            ["To argue that schools should ban phones", "主张学校应该禁止手机"],
            ["To question whether Simon's insight was correct", "质疑西蒙的洞见是否正确"],
          ],
          [
            '"Simon\'s insight also has a side that offers hope. If attention is scarce, then it is valuable, and what is valuable can be protected." The paragraph mentions no ban.',
            "“西蒙的洞见也有充满希望的一面：注意力既然稀缺，就有价值，有价值的东西就可以被保护。”这一段没有提到禁止手机。",
          ],
        ],
      ],
    }),
    passage({
      id: "ielts-advanced-reading-when-coral-turns-white",
      title: ["When Coral Turns White", "当珊瑚变白"],
      body: `Seen from above, the Great Barrier Reef off the east coast of Australia stretches for more than two thousand kilometres, the largest structure on Earth built by living things. Coral reefs as a whole cover a tiny part of the ocean floor, well under one per cent, yet they are estimated to support around a quarter of all the species that live in the sea. They protect coastlines from waves and storms, they provide food for millions of people, and they attract visitors from around the world. Over the past three decades, however, they have come under a threat that scientists regard as more serious than any other: the warming of the sea.

To understand why, it is necessary to understand what a coral is. Although reefs look like rock, and single corals can look like plants, a coral is in fact a colony of tiny animals, each with a soft body and a ring of tentacles around its mouth. The animals build hard skeletons of calcium carbonate, which build up over centuries to form the reef. Living inside the tissues of most of the corals that build reefs are microscopic algae. The relationship benefits both partners: the algae receive shelter and certain substances they need, while the corals receive most of their food from the sugars that the algae produce through photosynthesis. The algae also give corals much of their colour.

This partnership is very sensitive to temperature. When the water becomes only about one degree Celsius warmer than the usual summer maximum for several weeks, the relationship begins to break down. The algae, under stress, start to produce substances that are harmful to the coral, and the coral pushes them out. Without the algae, the tissue of the coral becomes transparent, and the white skeleton shows through, which is why the process is known as bleaching. A bleached coral is not dead. If the water becomes cooler within a few weeks, it can take in algae again and recover. If the heat continues, however, the coral starves, and it may die.

Mass bleaching, affecting reefs across a wide area at the same time, was first noticed in many regions after 1980. The Great Barrier Reef experienced major events in 1998 and 2002, and then, more and more often, in years that included 2016, 2017, 2020, 2022 and 2024. The events of 2016 and 2017, which came in two summers in a row, were particularly severe, killing a large share of the corals in the northern part of the reef. The fact that the events now come nearer together is a particular concern, since corals that grow fast usually need around a decade to recover, and species that grow slowly far longer.

Australian scientists and others are exploring several ways of helping reefs to survive. One approach builds on the observation that some corals cope with heat better than others. Researchers are breeding corals from parents that cope well with heat and studying whether their young inherit this ability, with the aim of eventually putting them on damaged reefs. Others are investigating whether the algae themselves can be made to cope better with heat, or whether it is practical to shade or cool small areas of reef of special value. Efforts to reduce other pressures, such as pollution running off farms and sudden increases in the numbers of a starfish that feeds on coral, are also intended to give reefs a better chance of recovering.

The scientists involved are usually careful to stress the limits of these measures. A reef the size of the Great Barrier Reef cannot be restored coral by coral, and techniques that work in a laboratory may prove impossible to apply over thousands of square kilometres. Most researchers therefore regard such interventions as a way of buying time rather than as a solution. In their view, whether coral reefs survive in the long term depends above all on limiting the warming of the oceans, which in turn depends on reducing the emissions of greenhouse gases.

There is reason for both concern and cautious hope. Surveys have shown that parts of the reef have recovered strongly in the years between bleaching events, showing that its capacity to grow back is far from exhausted. Whether that capacity will be enough depends on how often the next events occur, and that, in the end, depends on decisions made far from the reef itself.`,
      names: ["Great", "Barrier", "Reef", "Australia", "Australian", "Celsius"],
      glossed: ["coral", "corals", "tentacles", "calcium", "carbonate", "algae", "photosynthesis", "starfish", "bleaching", "bleached"],
      questions: [
        [
          tfng("Coral reefs cover about a quarter of the ocean floor.", "珊瑚礁覆盖了大约四分之一的海底。"),
          F,
          [T, NG],
          [
            'False: they cover "well under one per cent" of the ocean floor; it is marine species of which they support about a quarter.',
            "False：它们覆盖的海底面积“远不到百分之一”；约四分之一指的是它们所供养的海洋物种。",
          ],
        ],
        [
          ["What do corals mainly receive from the algae that live in them?", "珊瑚主要从生活在其体内的藻类那里得到什么？"],
          ["Most of their food, from sugars the algae produce", "大部分食物，来自藻类产生的糖分"],
          [
            ["Shelter and certain nutrients", "庇护所和某些营养物质"],
            ["The material of their hard skeletons", "构成坚硬骨骼的材料"],
          ],
          [
            '"The corals receive most of their food from the sugars that the algae produce." Shelter and nutrients are what the algae receive.',
            "珊瑚的大部分食物来自藻类产生的糖分；庇护所和营养物质是藻类得到的。",
          ],
        ],
        [
          tfng("A coral that has been bleached will always die.", "白化的珊瑚一定会死亡。"),
          F,
          [T, NG],
          [
            'False: "A bleached coral is not dead. If the water cools within a few weeks, it can regain its algae and recover."',
            "False：白化的珊瑚并没有死。如果几周内海水变凉，它能重新获得藻类并恢复。",
          ],
        ],
        [
          [
            "Why does the writer describe the shortening interval between bleaching events as a particular concern?",
            "作者为什么说白化事件之间的间隔越来越短尤其令人担忧？",
          ],
          ["Because corals need years to recover between events", "因为珊瑚在两次事件之间需要多年才能恢复"],
          [
            ["Because each event is hotter than the one before", "因为每次事件都比上一次更热"],
            ["Because scientists cannot record events that come close together", "因为科学家无法记录接连发生的事件"],
          ],
          [
            '"Corals that grow fast usually need around a decade to recover, and species that grow slowly far longer." The passage does not say each event is hotter.',
            "生长快的珊瑚通常需要约十年才能恢复，生长慢的物种需要更久。文章没有说每次事件都更热。",
          ],
        ],
        [
          tfng(
            "Researchers have already placed heat-tolerant corals across most of the Great Barrier Reef.",
            "研究人员已经在大堡礁的大部分地方放置了耐热珊瑚。",
          ),
          F,
          [T, NG],
          [
            'False: they are breeding such corals "with the aim of eventually putting them on damaged reefs", and a reef of that size "cannot be restored coral by coral".',
            "False：他们培育这类珊瑚是为了“最终”放到受损的礁上，而这么大的珊瑚礁“不可能一株一株地修复”。",
          ],
        ],
        [
          [
            "How do most researchers regard interventions such as breeding heat-tolerant corals?",
            "大多数研究人员如何看待培育耐热珊瑚之类的干预措施？",
          ],
          ["As a way of buying time while warming is limited", "作为在限制变暖的同时争取时间的办法"],
          [
            ["As the best long-term solution for coral reefs", "作为珊瑚礁最好的长期解决办法"],
            ["As too costly to be worth attempting", "作为代价太高、不值得尝试的做法"],
          ],
          [
            'They regard them "as a way of buying time rather than as a solution"; whether reefs survive "depends above all on limiting the warming of the oceans."',
            "他们把这些措施看作争取时间的办法，而不是解决办法；珊瑚礁能否生存首先取决于限制海洋变暖。",
          ],
        ],
      ],
    }),
  ],
};
