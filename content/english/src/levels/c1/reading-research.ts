// The reading unit of the C1 theme Research and Numbers: how researchers measure, count and test, and how numbers can
// mislead as well as inform.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [
  ...wordTopicsOf("research"),
  "reducing-nominalizations",
  "jargon-and-plain-language",
  "stacks-of-nouns",
]);

/** readingResearch is the reading unit of the theme Research and Numbers. */
export const readingResearch: ReadingUnitDef = {
  id: "c1-reading-research",
  title: t("Research and Numbers", "研究与数字"),
  passages: [
    passage({
      id: "c1-research-the-map-that-stopped-cholera",
      title: ["The Map That Stopped Cholera", "终结霍乱的地图"],
      body: `At the end of August 1854, a terrible epidemic of cholera hit Soho, a crowded neighbourhood in the centre of London. Within ten days, more than five hundred people living within a few streets of one another had died. Cholera, a disease that makes people extremely sick and can kill within hours, had reached Britain several times before, and the most respected doctors of the age agreed on its cause: a kind of bad air full of poison, which they called miasma, rising from rubbish and waste.

One London doctor, John Snow, was not convinced. He had noticed that cholera attacked the stomach rather than the lungs, which suggested that it was swallowed rather than breathed in, and he suspected that it spread through water polluted with human waste. In 1854, most people in London did not have water in their homes. They collected it from public pumps in the street, and the water of different pumps came from different sources.

Snow went from house to house in Soho, collecting the names and addresses of the dead, and then recorded each death on a map of the area as a small black bar. The pattern that emerged was striking. The deaths were concentrated around a single pump on Broad Street, and their number declined steadily with distance from it. Just as revealing were the exceptions. A nearby shelter for the poor, home to over five hundred people, had very few deaths, but it had its own well. The men who worked at a local factory, which had its own supply of water, did not use the pump either, and none of them died. Meanwhile, a woman who lived far away in another part of London died of cholera after having water from the Broad Street pump delivered to her, because she preferred its taste.

On 7 September, Snow showed his evidence to the local authorities and persuaded them to remove the handle of the pump, so that it could no longer be used. The number of new cases, admittedly, was already falling by then, in part because so many people had left the area, and Snow himself was careful not to claim that removing the handle had ended the epidemic. But his evidence that the pump was the source was very convincing. Later investigation showed that the well beneath it was only a few feet from an old cesspit, a hole in the ground for human waste, which had been leaking into the water.

Snow also carried out a second, larger study. In south London, two water companies supplied houses in the same streets; one took its water from a part of the River Thames that was polluted with sewage, the other from a point higher up the river, above the city, where the water was cleaner. Because the two groups of customers were otherwise very similar, the comparison worked almost like an experiment. Death rates among customers of the polluted supply were many times higher.

Even so, many authorities were slow to accept his conclusion, and the theory of bad air survived for years after Snow's death in 1858. It was not until the following decades, when scientists identified the bacteria that cause the disease, that his ideas were completely accepted. Today he is regarded as one of the pioneers of epidemiology, the study of how diseases spread through populations, and his map is still used to teach students that the right data, carefully collected and clearly displayed, can reveal what expert opinion has missed.`,
      names: ["Soho", "London", "Britain", "John", "Snow", "Snow's", "Broad", "Street", "September", "River", "Thames"],
      glossed: ["cholera", "miasma", "cesspit", "epidemiology"],
      questions: [
        [
          ["Why did John Snow suspect that cholera was spread through water?", "约翰·斯诺为什么怀疑霍乱是通过水传播的？"],
          ["It attacked the stomach rather than the lungs, so it seemed to be swallowed", "它侵袭的是胃而不是肺，所以似乎是吃进去的"],
          [
            ["He had found germs in the water of the pumps", "他在水泵的水中发现了病菌"],
            ["The most respected doctors told him so", "最受尊敬的医生们这样告诉他"],
          ],
          [
            'He noticed that cholera "attacked the stomach rather than the lungs, which suggested that it was swallowed rather than breathed in."',
            "他注意到霍乱侵袭的是胃而不是肺，这说明病是吞下去的，而不是吸进去的。",
          ],
        ],
        [
          ["Why does the writer describe the workhouse and the factory?", "作者为什么要描述济贫院和那家工厂？"],
          ["They were exceptions that supported the idea that the pump was the source", "它们是支持“水泵是源头”这一观点的例外"],
          [
            ["They were the places where the outbreak began", "它们是疫情开始的地方"],
            ["They showed that bad air caused the disease", "它们表明疾病是由坏空气引起的"],
          ],
          [
            '"Just as revealing were the exceptions": the people there had few or no deaths because they did not drink the water of the Broad Street pump.',
            "这些例外同样很能说明问题：那里的人没有喝布罗德街水泵的水，所以几乎没有人死亡。",
          ],
        ],
        [
          ["What does the writer suggest about the removal of the pump handle?", "关于拆除水泵把手，作者暗示了什么？"],
          ["It may not by itself have ended the epidemic, which was already declining", "它本身未必结束了疫情，因为疫情当时已经在减弱"],
          [
            ["It ended the epidemic within a single day", "它在一天之内就结束了疫情"],
            ["It was done against the wishes of John Snow", "这是违背约翰·斯诺的意愿做的"],
          ],
          [
            'The number of new cases "was already falling by then", and "Snow himself was careful not to claim that removing the handle had ended the epidemic."',
            "那时新病例已经在减少，斯诺本人也谨慎地没有声称是拆除把手结束了疫情。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-why-the-best-trials-are-blind",
      title: ["Why the Best Trials Are Blind", "为什么最好的试验是盲法的"],
      body: `In 1747, a Scottish naval surgeon, James Lind, was serving on a ship whose crew were suffering from scurvy, a disease that causes bleeding gums, makes people weak and eventually kills them, and which killed more men at sea in that century than any battle. Many cures had been proposed, and Lind decided to compare them. He chose twelve men from the crew with similar symptoms, gave them the same basic diet, and divided them into six pairs, each of which received a different treatment: a drink made from apples, vinegar, sea water, a mixture of spices, a weak acid, or two oranges and a lemon every day. Within a week, one of the two men eating fruit was fit for duty again. The others improved little, if at all.

Lind's study is often described as the first controlled clinical trial, and its logic is still the foundation of medical research. To know whether a treatment works, it is not enough to give it to patients and see whether they get better, because many patients would get better anyway. The treatment has to be compared with something else, in a group of patients who are as similar as possible in every other respect.

Over the following centuries, researchers discovered that this was not sufficient either. People who believe they are receiving a treatment that works often feel better, and sometimes improve in ways that can be measured, even when the treatment has no active ingredient. This placebo effect, as it is called, means that a new medicine must be compared not with no treatment at all, but with a placebo: a pill or injection that looks identical but contains nothing active. Only if the real treatment does better than the placebo can its benefit be said to come from the medicine itself.

But even a placebo is not enough if the patients know which one they are getting. That is why patients in a good trial are kept blind: they are not told whether they have received the medicine or the placebo. An early example, which may come as a surprise, comes from Paris in 1784, when a committee that included the American scientist Benjamin Franklin investigated the claims of Franz Mesmer, who said he could cure illness with an invisible force he called animal magnetism. The committee covered the eyes of its subjects and found that they reported the effects only when they believed they were being treated, regardless of whether they actually were.

The final step was to blind the researchers as well. Doctors who know which patients are receiving a new drug may, without intending to, treat them in a different way, encourage them more, or interpret their symptoms in a more optimistic way. In a double-blind trial, neither the patients nor the doctors who treat and assess them know who is in which group, a fact that remains hidden until all the data have been collected. Patients are also randomized, assigned to groups by chance, so that the researchers cannot, whether they are conscious of it or not, put healthier patients in the group they hope will do well.

Each of these features was introduced because a study without it had been fooled, and each removes a particular way in which human expectations can produce a distortion in the results. Taken together, they make the randomized, double-blind trial with a placebo the most reliable method we have for discovering whether a medical treatment really works. It is not perfect, and it is expensive and slow. But almost every medicine prescribed today has had to pass through it, and the crew of 1747 would have had good reason to be grateful.`,
      names: ["Scottish", "James", "Lind", "Lind's", "Paris", "American", "Benjamin", "Franklin", "Franz", "Mesmer"],
      glossed: ["scurvy", "placebo", "double-blind"],
      questions: [
        [
          ["What did James Lind's study show?", "詹姆斯·林德的研究表明了什么？"],
          ["Sailors who ate oranges and a lemon recovered much better than the others", "吃橙子和柠檬的水手比其他人恢复得好得多"],
          [
            ["Sea water was the best cure for scurvy", "海水是治疗坏血病的最佳方法"],
            ["All six treatments worked equally well", "六种治疗效果一样好"],
          ],
          [
            '"Within a week, one of the two men eating fruit was fit for duty again. The others improved little, if at all."',
            "一周之内，吃水果的两人中有一人已能重新工作，其他人几乎没有好转。",
          ],
        ],
        [
          ["Why must a new medicine be compared with a placebo?", "为什么新药必须与安慰剂进行比较？"],
          ["People often feel better simply because they believe they are being treated", "人们常常只是因为相信自己在接受治疗就感觉好些"],
          [
            ["A placebo is cheaper than most medicines", "安慰剂比大多数药物便宜"],
            ["A placebo contains a small amount of the medicine", "安慰剂含有少量药物"],
          ],
          [
            'People who believe they are receiving a treatment that works "often feel better... even when the treatment has no active ingredient." Only a better result than the placebo shows the medicine works.',
            "相信自己在接受有效治疗的人常常会感觉好转，即使治疗中没有有效成分；只有比安慰剂效果更好，才能说明药物本身有效。",
          ],
        ],
        [
          ["How is the passage organized?", "这篇文章是怎样组织的？"],
          [
            "As a history of the features of a good trial, each added to remove a particular error",
            "按时间讲述好试验的各项特征，每一项都是为了消除一种特定的误差而加入的",
          ],
          [
            ["As an argument against using placebos in research", "作为反对在研究中使用安慰剂的论证"],
            ["As a comparison of the cures for scurvy and magnetism", "作为对坏血病疗法和磁疗的比较"],
          ],
          [
            'It moves from Lind\'s comparison to placebos, blinding and randomization, and concludes: "Each of these features was introduced because a study without it had been fooled."',
            "文章从林德的对比试验讲到安慰剂、盲法和随机分组，最后总结：每一项特征的引入，都是因为没有它的研究曾被误导。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-nurse-who-drew-numbers",
      title: ["The Nurse Who Drew Numbers", "用图画呈现数字的护士"],
      body: `Florence Nightingale is remembered above all as the woman who created modern nursing, the "lady with the lamp" who walked through the wards of a military hospital at night. Far less well known is the fact that she was one of the most gifted experts in statistics of the nineteenth century, and that her most permanent achievement may have been not a hospital but a graph.

In 1854, during the Crimean War, Nightingale was sent with a group of nurses to the British army hospital at Scutari, near Istanbul. What she found there shocked her. The building was overcrowded and very dirty, the drains did not work, and there was a severe shortage of food, clean water and blankets. Far more soldiers were dying of infections caught in the hospital itself than of the wounds that had brought them there. Nightingale and her nurses improved hygiene, and in 1855 a government committee cleaned the drains and improved the ventilation. Death rates fell dramatically.

When she returned to Britain, Nightingale was determined that the lessons should not be forgotten. She had studied math as a girl, which was unusual for a woman of her time, and she understood that numbers could be more persuasive than any amount of description. Working with William Farr, an expert in statistics, she analyzed the records of the army in detail and calculated that, in the first months of the war, the annual death rate from disease in the army had been even higher than that of the Great Plague, which had killed a large part of the population of London in 1665.

She also recognized that most politicians would never read long tables of figures. To make her results impossible to ignore, she designed a new kind of diagram, now often called a rose diagram or polar area diagram. It looks rather like a pie chart, but instead of dividing a circle into slices of different angles, it divides it into twelve equal angles, one for each month, and shows the number of deaths in each month by how far the segment extends from the center. Within each segment, different colors represented deaths from wounds, from disease and from other causes. At a glance, anyone looking at it could see that the largest areas by far were those of disease that could have been prevented, and that they became much smaller after the improvements in hygiene of 1855.

The diagrams were included in reports to the government and to the public, and they helped persuade people in government to reform the hygiene of military hospitals, and later of civilian ones too. In 1858, Nightingale became the first woman elected as a member of the Royal Statistical Society.

Modern experts in statistics have observed that her diagrams are not perfect. Because the area of each segment grows with the square of its radius, people can easily overestimate the differences between months, and a simple bar chart might show the same data with more accuracy. Nightingale's goal, however, was not to be neutral but to persuade, and in that she had brilliant success. Her work remains a strong example of a principle that every researcher should remember: data do not speak for themselves. Someone has to collect them carefully, analyze them in an honest way and present them in a form that people will actually look at.`,
      names: [
        "Florence",
        "Nightingale",
        "Nightingale's",
        "Crimean",
        "War",
        "British",
        "Scutari",
        "Istanbul",
        "Britain",
        "William",
        "Farr",
        "London",
        "Royal",
        "Statistical",
        "Society",
        "Great",
        "Plague",
      ],
      questions: [
        [
          ["What did Nightingale find at the hospital at Scutari?", "南丁格尔在斯库塔里医院发现了什么？"],
          ["More soldiers died of diseases caught in the hospital than of their wounds", "死于在医院里染上的疾病的士兵比死于伤口的还多"],
          [
            ["Most soldiers died of the wounds that had brought them there", "大多数士兵死于让他们入院的伤口"],
            ["The hospital had plenty of food but too few nurses", "医院有充足的食物，但护士太少"],
          ],
          [
            '"Far more soldiers were dying of infections caught in the hospital itself... than of the wounds that had brought them there."',
            "死于在医院里染上的传染病的士兵，远多于死于入院伤口的士兵。",
          ],
        ],
        [
          ["Why did Nightingale design a new kind of diagram?", "南丁格尔为什么设计了一种新的图表？"],
          ["Politicians would not read long tables of figures", "政治家们不会去读冗长的数字表格"],
          [
            ["Bar charts had not yet been invented", "当时还没有发明条形图"],
            ["William Farr asked her to make the data more neutral", "威廉·法尔要求她让数据更中立"],
          ],
          [
            'She "recognized that most politicians would never read long tables of figures. To make her results impossible to ignore, she designed a new kind of diagram."',
            "她认识到大多数政治家不会读冗长的数字表格，为了让结果无法被忽视，她设计了一种新的图表。",
          ],
        ],
        [
          ["What is the writer's view of the weakness of the rose diagram?", "作者如何看待玫瑰图的缺点？"],
          [
            "It can exaggerate differences, but it served Nightingale's purpose of persuasion well",
            "它可能夸大差异，但很好地实现了南丁格尔说服人的目的",
          ],
          [
            ["It makes the diagram useless as a source of information", "它让这张图作为信息来源毫无用处"],
            ["It was a deliberate attempt to deceive the government", "这是故意欺骗政府的企图"],
          ],
          [
            'People "can easily overestimate the differences between months", but "Nightingale\'s goal... was not to be neutral but to persuade, and in that she had brilliant success."',
            "读者容易高估月份之间的差异，但南丁格尔的目标是说服而不是中立，在这一点上她非常成功。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-when-the-whole-disagrees-with-its-parts",
      title: ["When the Whole Disagrees with Its Parts", "当整体与部分相互矛盾"],
      body: `In the autumn of 1973, the University of California at Berkeley received applications from more than twelve thousand people who wanted to study for a graduate degree. When the figures were added up, they seemed to show a clear pattern. About forty-four percent of the men who applied had been admitted, compared with only about thirty-five percent of the women. A difference that large was unlikely to be the result of chance, and the university, concerned that it might be accused of discrimination, asked Peter Bickel, an expert in statistics, to look at the data again, in more detail.

What Bickel and his colleagues found came as a surprise. Admission decisions at Berkeley were made not by the university as a whole but by each department on its own, so they looked at the departments one by one. In most of them, women were admitted at roughly the same rate as men, and in several, including some of the largest, women were admitted at a clearly higher rate. Taken together, the departments showed no significant bias against women at all. How could every part of the university be fair to women, or even favor them, while the university as a whole appeared to favor men?

The answer lay in where the applicants chose to apply. Women had applied in much larger numbers to departments where competition was intense, which had few places and rejected most of their applicants, whether male or female. Men, by contrast, had applied in larger numbers to departments that had more places and admitted a larger share of everyone who applied. Because women were concentrated in the departments that were hardest to enter, their overall rate of admission was lower, even though they did at least as well as men within each department.

This phenomenon is known as Simpson's paradox, a result that seems to contradict itself, after the British expert in statistics Edward Simpson, who described it in 1951, although others had noticed it before him. It occurs whenever a trend that appears in several groups of data disappears or turns into its opposite when the groups are combined, because some other variable, in this case the choice of department, is distributed in an uneven way across them. Such a variable is often called a lurking variable: it is hidden in the data and influences the result without being visible in the totals.

The paradox is not merely a curiosity. It appears regularly in medicine, where a treatment can seem better than another in the combined data and yet worse for both mild and severe cases, if the doctors gave it mostly to patients who were less ill to begin with. It appears in comparisons of schools, of hospitals and of economic performance. In each case, the lesson is the same: the totals do not always tell the story of the parts, and a careful researcher must ask how the groups being compared came into being.

It is worth adding that the Berkeley study did not prove that there was no discrimination at all. It showed that the difference in the totals was not evidence of bias by the departments. The researchers themselves suggested that the real question was why women were applying to the fields with the most intense competition in the first place, a question about education and society that the data on admission alone could not answer. Statistics, in other words, can remove one explanation without supplying the full truth.`,
      names: ["California", "Berkeley", "Peter", "Bickel", "Simpson's", "Edward", "Simpson", "British"],
      glossed: ["lurking", "paradox"],
      questions: [
        [
          ["What did the figures for the whole university seem to show?", "整个大学的数据似乎表明了什么？"],
          ["Men were admitted at a higher rate than women", "男性的录取率高于女性"],
          [
            ["Women were admitted at a higher rate in every department", "每个院系女性的录取率都更高"],
            ["The difference was the result of chance", "差异是偶然造成的"],
          ],
          [
            'About forty-four percent of the men "had been admitted, compared with only about thirty-five percent of the women."',
            "大约百分之四十四的男性申请者被录取，而女性只有约百分之三十五。",
          ],
        ],
        [
          ["Why was the overall rate of admission lower for women?", "为什么女性的总体录取率更低？"],
          ["More women applied to competitive departments that rejected most applicants", "更多女性申请了竞争激烈、拒绝大多数申请者的院系"],
          [
            ["Most departments were biased against women", "大多数院系对女性有偏见"],
            ["Women did worse than men within each department", "在每个院系内女性都比男性表现差"],
          ],
          [
            'Women had applied in larger numbers to departments "where competition was intense, which had few places and rejected most of their applicants, whether male or female."',
            "女性更多地申请了竞争激烈、名额少、无论男女都拒绝大多数申请者的院系。",
          ],
        ],
        [
          ["What point does the writer make in the last paragraph?", "作者在最后一段提出了什么观点？"],
          ["The study removed one explanation but left a deeper question unanswered", "这项研究排除了一种解释，但留下了一个更深的问题"],
          [
            ["The study proved that there was no discrimination at all", "这项研究证明了根本不存在歧视"],
            ["Statistics can always supply the full truth", "统计总能提供全部真相"],
          ],
          [
            'The study "did not prove that there was no discrimination at all"; the real question was why women applied to the most competitive fields, and "statistics... can remove one explanation without supplying the full truth."',
            "研究并没有证明完全不存在歧视；真正的问题是女性为什么申请竞争激烈的领域，统计可以排除一种解释，却不能提供全部真相。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-studies-that-would-not-repeat",
      title: ["The Studies That Would Not Repeat", "无法重复的研究"],
      body: `A single study, however striking its result, is only the beginning of knowledge. The real test of a scientific finding is replication: if another team follows the same procedure with new volunteers and gets the same result, the finding becomes much more credible. For a long time, scientists assumed that most published results would pass this test. Between 2011 and 2018, a series of large projects set out to check whether that assumption was justified, and the results shook several fields of research.

The best known of these projects was organized by a group of about two hundred and seventy psychologists, who called themselves the Open Science Collaboration. They selected one hundred studies that had been published in 2008 in three respected psychology journals and attempted to repeat each one as exactly as possible, often consulting the original authors about the details. Their report, published in 2015, was very worrying. Almost all of the original studies had reported a significant result, in the statistical sense, but only somewhere between a third and two in five of the replications did, depending on how success was defined. Even when an effect was found again, it was, on average, about half as large as the original report had claimed.

Similar projects in economics, in medicine and in other areas of psychology produced comparable, if somewhat less dramatic, results. Some famous results, which had appeared in textbooks and popular books for years, turned out to be much weaker than believed, or could not be detected at all.

Why had so many published results failed to replicate? Fraud, in which researchers simply invent their data, was responsible for a small number of cases, but it was not the main explanation. Far more important were ordinary practices that most researchers had followed without considering them wrong. Many studies used small samples of volunteers, which makes results more variable and therefore more likely to produce a striking finding by chance. Journals preferred to publish positive, unexpected results, so studies that found nothing were often left in a drawer, a problem known as publication bias. And researchers had many choices about how to analyze their data, such as which volunteers to exclude or which measures to report. If they tried several approaches and reported the one that worked, they could find an apparently significant effect even where none existed.

The response has been encouraging. Many researchers now register their studies in advance, stating in public what they will measure and how they will analyze the data before they collect it, so that the method cannot be adjusted to fit the result. More journals accept papers on the basis of their methods rather than their results, which removes the temptation to publish only positive results. Data and materials are increasingly shared, so that others can check the work. Larger samples have become the norm in many fields.

It would be a mistake to conclude that science is broken. The replication crisis, as it came to be called, was discovered by scientists using the methods of science, and it has been answered with reforms that make research more reliable. What it does show is that the authority of science does not rest on any single study, but on a process of checking and checking again that only works if scientists are ready to look for their own errors.`,
      names: ["Open", "Science", "Collaboration"],
      questions: [
        [
          ["What did the Open Science Collaboration find?", "“开放科学合作组织”发现了什么？"],
          [
            "Only a third to two in five of the studies produced a significant result again",
            "只有大约三分之一到五分之二的研究再次得出了显著结果",
          ],
          [
            ["Almost all of the studies produced the same result again", "几乎所有研究都再次得出了相同的结果"],
            ["Most of the original studies had used invented data", "大多数原始研究使用了编造的数据"],
          ],
          [
            'Only "somewhere between a third and two in five of the replications did, depending on how success was defined," and effects were on average about half as large.',
            "只有大约三分之一到五分之二的重复实验得出了显著结果，而且效应平均只有原来的一半左右。",
          ],
        ],
        [
          ["According to the writer, what was the main cause of the problem?", "按照作者的说法，问题的主要原因是什么？"],
          ["Ordinary practices, such as small samples and flexible analysis", "一些常见的做法，例如样本小、分析方式灵活"],
          [
            ["Fraud by a large number of researchers", "大量研究人员造假"],
            ["Mistakes made by the teams that repeated the studies", "重复研究的团队所犯的错误"],
          ],
          [
            'Fraud "was not the main explanation. Far more important were ordinary practices that most researchers had followed without considering them wrong."',
            "造假并不是主要原因，更重要的是大多数研究人员习以为常、不认为有错的普通做法。",
          ],
        ],
        [
          ["What is the writer's attitude in the last paragraph?", "作者在最后一段持什么态度？"],
          ["Reassuring: the crisis shows science correcting itself", "令人安心的：这场危机显示了科学的自我纠正"],
          [
            ["Pessimistic: science can no longer be trusted", "悲观的：科学已经不再可信"],
            ["Indifferent: the crisis does not matter", "漠不关心的：这场危机无关紧要"],
          ],
          [
            '"It would be a mistake to conclude that science is broken." The crisis "was discovered by scientists using the methods of science" and answered with reforms.',
            "作者认为不能断定科学已经失灵：这场危机正是科学家用科学方法发现的，并以改革作出了回应。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-planes-that-came-back",
      title: ["The Planes That Came Back", "飞回来的飞机"],
      body: `During the Second World War, a group of experts in mathematical problems and statistics at Columbia University in New York worked on practical problems for the American military. One of them, a Hungarian, Abraham Wald, was given a question about aircraft. Planes returning from their missions came back with damage, and the military wanted to know where to add metal to protect them. Metal is heavy, so it could not be added everywhere; it had to go where it would do the most good.

The obvious approach was to examine the planes that returned and record where they had been damaged. The data showed that the wings and the body of the aircraft were covered in damage, while the engines had relatively little. The natural conclusion seemed to be to protect the areas that were damaged most often.

Wald argued for the opposite. The data, he observed, came only from planes that had survived. There was no reason to think that damage was distributed in an uneven way across an aircraft in flight, so the planes that did not return must have been damaged in the places where the surviving planes were not. A plane could come home with many holes in its wings. A plane damaged in its engines usually did not come home at all, which is why so few such planes appeared in the data. The extra metal, Wald concluded, should go precisely where the returning planes showed the least damage.

The error that Wald avoided is now known as survivorship bias: the mistake of drawing conclusions from the cases that passed through some process of choosing, while ignoring the ones that did not. Once you know to look for it, it appears everywhere.

Consider the common belief that houses used to be built better than they are today. Old houses that are still standing are often beautiful and solid, but they are a small sample of everything that was built in their time. The badly designed and badly built houses of the past have mostly fallen down or been destroyed, so we never see them. The same applies to music: the songs of earlier decades that are still played on the radio are the ones that proved good enough to survive, while thousands of others, quickly forgotten, have disappeared.

Business advice is particularly vulnerable. Books that study successful companies and identify what they have in common, such as a brave leader or the courage to take risks, rarely examine the many companies with exactly the same qualities that failed. Without them, it is impossible to know whether those qualities caused success or were simply common among all companies, successful or not. The same is true of the advice of famous people who left school early and became rich: for every one of them, many others made the same choice with far less happy results, but nobody writes books about them.

The cure for survivorship bias is to ask a simple question whenever a set of data is shown to you: what is missing, and why? The most important evidence is sometimes the evidence that never reached you, and as Wald showed, the absence of something can tell you as much as its being there.`,
      names: ["Second", "World", "War", "Columbia", "New", "York", "American", "Hungarian", "Abraham", "Wald"],
      glossed: ["survivorship"],
      questions: [
        [
          ["What did the military plan to do at first?", "军方最初打算怎么做？"],
          ["Protect the areas where returning planes were damaged most often", "保护飞回来的飞机最常受损的部位"],
          [
            ["Protect only the engines of the planes", "只保护飞机的发动机"],
            ["Add protective metal to every part of the planes", "给飞机的每个部位都加防护金属"],
          ],
          [
            '"The natural conclusion seemed to be to protect the areas that were damaged most often." Wald argued for the opposite.',
            "最自然的结论似乎是保护最常受损的部位，而沃尔德主张恰恰相反。",
          ],
        ],
        [
          ["Why did few returning planes show damage to their engines?", "为什么飞回来的飞机很少有发动机受损的？"],
          ["Planes damaged in their engines usually did not return", "发动机受损的飞机通常飞不回来"],
          [
            ["The engines were already well protected", "发动机已经得到了很好的保护"],
            ["The engines were too small to be damaged", "发动机太小，不容易受损"],
          ],
          [
            '"A plane damaged in its engines usually did not come home at all, which is why so few such planes appeared in the data."',
            "发动机受损的飞机通常根本回不来，所以数据中这样的飞机很少。",
          ],
        ],
        [
          ["Why does the writer mention old houses and old songs?", "作者为什么提到老房子和老歌？"],
          ["To show that survivorship bias appears in everyday beliefs too", "为了说明幸存者偏差也出现在日常看法中"],
          [
            ["To argue that houses and music really were better in the past", "为了论证过去的建筑和音乐确实更好"],
            ["To explain how Wald became interested in statistics", "为了解释沃尔德如何对统计产生兴趣"],
          ],
          [
            'After defining survivorship bias, the writer says "it appears everywhere": we see only the houses and songs that survived, not the ones that disappeared.',
            "作者在定义幸存者偏差之后说它无处不在：我们只看到留存下来的房子和歌曲，看不到那些已经消失的。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-a-century-of-counting-birds",
      title: ["A Century of Counting Birds", "数鸟的一百年"],
      body: `On Christmas Day in 1900, the American bird expert Frank Chapman proposed a new holiday tradition. For years, it had been the custom in parts of the United States for teams to compete over the holidays to see who could kill the most birds. Chapman, worried about the decline of many species, suggested that people count birds instead. That first year, twenty-seven volunteers took part in twenty-five places, mostly in the north and east of the country. More than a century later, the Christmas Bird Count takes place every winter in over two thousand locations across the Americas and beyond, with many thousands of volunteers, and it has become one of the oldest studies of wildlife in the world that are still running.

The method is simple by design. Each count takes place within a fixed circle, twenty-four kilometers across, on a single day between the middle of December and the beginning of January. Groups of volunteers, usually led by an experienced observer, follow set routes within the circle and record every bird they see or hear, species by species. Because the same circles are counted year after year, the results form a dataset that stretches back for decades, which is exactly what researchers need to detect long-term changes.

Such changes are difficult to observe in any other way. A single scientist cannot watch the birds of a whole continent, and the variability of bird numbers from one year to the next, caused by weather, food supplies and chance, can easily hide a slow trend. Only a large number of observations, repeated over a long period, makes the hidden pattern visible. Data from the count have helped to show that many species have moved their winter ranges further north as winters have become milder, and they contributed to a major study, published in 2019, which estimated that North America had lost nearly three billion birds since 1970, more than a quarter of the total.

Data collected by volunteers raise obvious questions about reliability. Observers differ a great deal in skill: an expert may recognize a rare species from a single call, while someone new to the hobby may miss it completely or mistake it for something else. The number of volunteers in a circle also changes from year to year, and more observers will, of course, see more birds. If these problems were ignored, a rise in the number of birds counted might reflect nothing more than a rise in the number of people counting.

Researchers have developed methods to deal with this. Each group records not only the birds it sees but also how many hours it spent searching and how far it traveled, and analysts use this information to adjust the raw totals, so that what they compare is the number of birds found per hour of effort rather than the simple count. Unusual reports, such as a rare species far from its normal range, are checked by local experts before they are accepted. With these corrections, studies have found that the trends in the count agree well with those of more formal surveys carried out by professional researchers.

The Christmas Bird Count is an early example of what is now called citizen science: research in which members of the public collect data that no professional team could gather alone. Its success depends on a balance. The method must be simple enough for amateurs to follow, but standardized enough for the results to be comparable across places and years. Getting that balance right is what turned a holiday tradition into a scientific instrument.`,
      names: [
        "Christmas",
        "Day",
        "American",
        "Frank",
        "Chapman",
        "United",
        "States",
        "Bird",
        "Count",
        "Americas",
        "December",
        "January",
        "North",
        "America",
      ],
      questions: [
        [
          ["Why did Frank Chapman propose the first count?", "弗兰克·查普曼为什么提议进行第一次鸟类统计？"],
          ["He wanted people to count birds instead of killing them over the holidays", "他希望人们在节日里数鸟，而不是杀鸟"],
          [
            ["He needed data for a study published in 2019", "他需要为 2019 年发表的研究收集数据"],
            ["He wanted to find out which birds were easiest to hunt", "他想找出哪些鸟最容易捕猎"],
          ],
          [
            'Teams used to compete "to see who could kill the most birds." Chapman, "worried about the decline of many species, suggested that people count birds instead."',
            "当时人们在节日里比赛看谁杀的鸟最多；查普曼担心许多物种减少，建议大家改为数鸟。",
          ],
        ],
        [
          ["Why are the same circles counted year after year?", "为什么年复一年地统计同样的圆形区域？"],
          ["So that the results form a long dataset that can show long-term changes", "这样结果就能形成一个长期数据集，显示长期变化"],
          [
            ["Because volunteers are not allowed to travel", "因为志愿者不允许外出"],
            ["Because birds always stay in the same circle", "因为鸟总是待在同一个区域"],
          ],
          [
            '"Because the same circles are counted year after year, the results form a dataset that stretches back for decades, which is exactly what researchers need to detect long-term changes."',
            "同样的区域年年统计，结果就形成了延续数十年的数据集，这正是研究人员发现长期变化所需要的。",
          ],
        ],
        [
          ["Why do analysts compare the number of birds per hour of effort?", "为什么分析人员比较的是每小时投入所发现的鸟的数量？"],
          ["More observers searching longer would naturally see more birds", "观察者越多、找得越久，自然会看到更多的鸟"],
          [
            ["Birds are more active at certain hours of the day", "鸟在一天中的某些时段更活跃"],
            ["Experts refuse to accept the simple count", "专家拒绝接受简单的计数"],
          ],
          [
            '"More observers will, of course, see more birds", so a rise in the count "might reflect nothing more than a rise in the number of people counting." Adjusting for effort removes this problem.',
            "观察者越多自然看到的鸟越多，计数上升可能只反映了人数上升；按投入时间调整就能消除这个问题。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-measuring-the-earth-with-a-shadow",
      title: ["Measuring the Earth with a Shadow", "用影子测量地球"],
      body: `Around 240 BC, the Greek thinker Eratosthenes, who was in charge of the great library of Alexandria in Egypt, set out to answer a question that seems impossible without modern instruments: how large is the Earth? Educated Greeks had known for about two centuries that the Earth was round, from evidence such as the round shadow it casts on the Moon when it passes between the sun and the Moon. What nobody had done was measure it, and Eratosthenes did so with little more than a stick, a shadow and some geometry.

He had heard that in the town of Syene, far to the south, something unusual happened at noon on the longest day of the year. The sun was exactly overhead, so that it shone straight down to the bottom of a deep well, and vertical objects cast no shadow at all. In Alexandria, on the same day and at the same hour, a vertical stick did cast a short shadow. By measuring the length of that shadow against the height of the stick, Eratosthenes calculated that the rays of the sun were arriving at an angle of about one part in fifty of a full circle, a little over seven degrees.

His argument relied on a simple fact of geometry. Because the sun is so far away, its rays arrive at the Earth in straight lines that never meet. If the sun is exactly above Syene but at an angle of one part in fifty of a circle in Alexandria, then the difference must be caused by the round shape of the Earth's surface between the two cities. In other words, the distance from Syene to Alexandria must be one part in fifty of the distance around the whole Earth.

The distance between the two cities was reported to be about five thousand stadia, the stadion being a Greek unit of length. Fifty times that distance gave a total of two hundred and fifty thousand stadia around the Earth, a figure that Eratosthenes later adjusted slightly. How accurate this was depends on the length of the stadion he used, which is uncertain, since several different units of that name existed. Depending on which one is assumed, his result was somewhere between about two and about sixteen percent away from the true value of roughly forty thousand kilometers. Either way, it was an astonishing achievement for its time.

It is worth noticing the assumptions on which the method depended, because each one was a possible source of error. Eratosthenes assumed that the Earth is a perfect ball, which is nearly but not exactly true. He assumed that Syene lay exactly south of Alexandria, when in fact it lies somewhat to the east. He relied on a distance between the cities that had been estimated, probably by surveyors who measured it by counting their steps, rather than measured precisely. And Syene was not quite on the line where the sun is exactly overhead on the longest day, only close to it. Fortunately, some of these errors canceled each other out, at least in part.

Perhaps the most impressive aspect of his work is not its accuracy but its method. Eratosthenes never traveled around the Earth, and he did not need to. By combining a few careful observations with a clear argument from geometry, he turned a question about the whole planet into a question about the length of a shadow. That move, from something too large to measure to something small enough to measure in an afternoon, is at the heart of much of the science that followed.`,
      names: ["BC", "Greek", "Greeks", "Eratosthenes", "Alexandria", "Egypt", "Syene", "Moon", "Earth's"],
      glossed: ["stadia", "stadion"],
      questions: [
        [
          ["What happened in Syene at noon on the longest day of the year?", "一年中白昼最长的那天中午，赛伊尼发生了什么？"],
          ["The sun was exactly overhead and vertical objects cast no shadow", "太阳在正头顶，直立的物体没有影子"],
          [
            ["A vertical stick cast a short shadow", "一根竖直的棍子投下短短的影子"],
            ["The Earth cast a curved shadow on the Moon", "地球在月球上投下弯曲的影子"],
          ],
          [
            'At Syene "the sun was exactly overhead... and vertical objects cast no shadow at all." The short shadow was in Alexandria.',
            "在赛伊尼，太阳正在头顶，直立物体完全没有影子；短影子出现在亚历山大城。",
          ],
        ],
        [
          ["Why did Eratosthenes multiply the distance between the cities by fifty?", "埃拉托色尼为什么把两城之间的距离乘以五十？"],
          [
            "The angle showed that the distance was one fiftieth of the way around the Earth",
            "那个角度表明，这段距离是地球周长的五十分之一",
          ],
          [
            ["There were fifty cities between Syene and Alexandria", "赛伊尼和亚历山大城之间有五十座城市"],
            ["A stadion was one fiftieth of a kilometer", "一个斯塔德是一公里的五十分之一"],
          ],
          [
            'The rays arrived at "one part in fifty of a full circle", so "the distance from Syene to Alexandria must be one part in fifty of the distance around the whole Earth."',
            "太阳光的角度是整个圆的五十分之一，所以两城之间的距离应是地球周长的五十分之一。",
          ],
        ],
        [
          ["What does the writer admire most about Eratosthenes' measurement?", "作者最欣赏埃拉托色尼测量的哪一点？"],
          ["Its method, which turned a huge question into a small, measurable one", "它的方法：把一个巨大的问题变成了一个可以测量的小问题"],
          [
            ["Its perfect accuracy", "它的完美精确"],
            ["The long journey he made around the Earth", "他环绕地球的长途旅行"],
          ],
          [
            '"Perhaps the most impressive aspect of his work is not its accuracy but its method": he "turned a question about the whole planet into a question about the length of a shadow."',
            "作者认为最令人佩服的不是精确度，而是方法：他把关于整个星球的问题变成了关于一个影子长度的问题。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-average-pilot-who-did-not-exist",
      title: ["The Average Pilot Who Did Not Exist", "并不存在的“平均飞行员”"],
      body: `In the years after the Second World War, the United States Air Force had a problem that nobody could explain. Its pilots were having far too many accidents, sometimes several in a single day, and investigations often found no fault with either the aircraft or the training of the pilots. Eventually, attention turned to the cockpits themselves. They had been designed in 1926 to fit the average sizes of hundreds of pilots, and the Air Force wondered whether pilots had simply grown larger since then.

In 1950, a young researcher, Gilbert Daniels, was given the task of measuring more than four thousand pilots on over a hundred dimensions of the body, from height and arm length to the size of the thumb. The idea was to calculate updated averages and design new cockpits around them. Daniels, however, had a question of his own. He selected ten of the dimensions that mattered most for the design of a cockpit and asked how many pilots were actually average on all of them. To be generous, he defined average not as a single number but as a broad band: any pilot whose size fell within the middle thirty percent of the range on a dimension counted as average on that dimension.

The answer was zero. Out of more than four thousand pilots, not one was average on all ten dimensions. Even when Daniels considered only three of them, less than four percent of the pilots qualified. A pilot might have long arms but short legs, a broad chest but narrow hips. The average pilot, around whom the cockpits had been designed, did not exist, and a cockpit built for him fit almost nobody well.

The conclusion comes as a surprise only because averages are so useful in other contexts. An average is an excellent summary of a group: it tells you, for example, how much fabric a factory needs to make uniforms for a whole army. But it describes the group, not any particular member of it, and when many dimensions are combined, the chance that a real individual is close to the average on all of them becomes very small. Each extra dimension removes most of the people who were still left, so that the remaining group quickly becomes smaller until almost nobody is left.

Daniels published his results in 1952, and the Air Force responded with a change that now seems obvious. Instead of designing for the average, it required that cockpits fit nearly all of its pilots, from the small to the large, and manufacturers developed seats, pedals and other equipment that could be adjusted to achieve it. The same idea later spread to the design of cars, in which a seat and steering wheel that can be adjusted are now considered normal. Accidents fell, and pilots of a much wider variety of sizes were able to fly in safety.

The lesson extends well beyond aircraft. Schools sometimes design lessons for the average student, and medicine has often based doses on an average patient, but in both cases the individuals involved can differ in ways that an average hides. The average is a mathematical construction, not a description of a person. Used to summarize a group, it is extremely valuable. Used as a model for designing anything that real individuals must wear, sit in or learn from, it can produce something that is right for no one at all.`,
      names: ["United", "States", "Air", "Force", "Gilbert", "Daniels", "Second", "World", "War"],
      glossed: ["cockpits", "cockpit"],
      questions: [
        [
          ["What did Daniels find when he checked ten dimensions?", "丹尼尔斯检查十个尺寸时发现了什么？"],
          ["No pilot was average on all ten", "没有一个飞行员在全部十项上都是平均值"],
          [
            ["Pilots had grown larger since 1926", "自 1926 年以来飞行员的身材变大了"],
            ["Most pilots were average on at least seven of them", "大多数飞行员至少在其中七项上是平均值"],
          ],
          [
            '"Out of more than four thousand pilots, not one was average on all ten dimensions."',
            "在四千多名飞行员中，没有一个人在全部十项尺寸上都是平均值。",
          ],
        ],
        [
          [
            "Why does the chance of being average on every dimension become so small?",
            "为什么在每一项上都是平均值的可能性会变得如此之小？",
          ],
          ["Each extra dimension removes most of the people who were still left", "每增加一项尺寸，就会排除掉剩下的大部分人"],
          [
            ["Averages are calculated in the wrong way", "平均值的计算方法是错的"],
            ["Pilots are unusually different from other people", "飞行员与其他人格外不同"],
          ],
          [
            '"Each extra dimension removes most of the people who were still left, so that the remaining group quickly becomes smaller until almost nobody is left."',
            "每增加一项尺寸，就会排除掉剩下的大部分人，剩下的群体迅速缩小到几乎为零。",
          ],
        ],
        [
          ["What is the writer's view of averages?", "作者对平均值持什么看法？"],
          [
            "They are valuable for summarizing a group but poor as a design for individuals",
            "它们对概括一个群体很有价值，但不适合作为为个人设计的模板",
          ],
          [
            ["They are useless and should not be calculated", "它们毫无用处，不应计算"],
            ["They describe every member of a group accurately", "它们准确地描述了群体中的每个成员"],
          ],
          [
            '"Used to summarize a group, it is extremely valuable. Used as a model for designing anything that real individuals must wear, sit in or learn from, it can produce something that is right for no one at all."',
            "平均值用来概括群体非常有价值，但用作为真实个人设计的模板时，可能做出谁都不合适的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-book-that-brought-zero-to-europe",
      title: ["The Book That Brought Zero to Europe", "把零带到欧洲的书"],
      body: `Try to calculate MCMLXXIV times XLVIII without converting the numbers into the ones you learned at school, and you will quickly understand why the arrival of a new system of writing numbers changed the history of Europe. For more than a thousand years, Europeans wrote numbers in the Roman way, with letters standing for values, and did their calculations on a counting board, using the written numerals, the symbols that stand for numbers, only to record the results. The system worked, but it made calculation on paper slow and a task for specialists.

The numerals that replaced it, the ten figures from zero to nine that are now used almost everywhere, were developed in India. Their crucial feature is place value: the same figure means different things depending on its position, so that the 3 in 300 is worth a hundred times the 3 in 3. This only works if there is a symbol for an empty place, and Indian astronomers, who needed to make large calculations, not only used such a symbol but treated zero as a number in its own right. In 628, the astronomer Brahmagupta set out rules for calculating with it, such as the rule that any number minus itself is zero. From India, the system spread to the thinkers of Baghdad and across the Arab world, which is why Europeans came to call the figures Arabic numerals.

They reached Europe largely through a single book. Its author, Leonardo of Pisa, is known today as Fibonacci. As a boy, he had joined his father, an official representing the businessmen of Pisa, in the trading port of Bugia in North Africa, where he was taught to calculate with the new numerals. He was impressed by their efficiency, and after studying with experts around the Mediterranean, he published in 1202 a book called Liber Abaci, the Book of Calculation. It explained how to write the numerals, how to add, subtract, divide and calculate with them, and how to apply them to the practical problems of business: converting currencies, dividing profits among partners, calculating interest.

The book also contained a problem about rabbits that would make its author famous centuries later. If a pair of rabbits produces a new pair every month, starting in its second month, how many pairs will there be after a year? The answer generates the series 1, 1, 2, 3, 5, 8, 13, in which each number is the sum of the two before it. Now called the Fibonacci sequence, this series turns up in unexpected places in nature, from the arrangement of seeds in a sunflower to the leaves on certain plants, although some of the claims made about it are exaggerated.

Accepting the new numerals took a long time. Businessmen found them extremely useful, but the authorities did not trust them. In 1299, the city of Florence banned their use in the account books of its bankers, in part because written figures were easier to change than words or Roman numerals: a 0 could be changed into a 6 or a 9 with a single line of the pen. For two more centuries, the two systems existed side by side, until the spread of printing and the growing complexity of trade settled the matter.

It is hard to exaggerate what was gained. Modern mathematical work, science, business and computing all depend on place value and zero. Yet the figures themselves are so familiar that we rarely notice them. Their story is a reminder that the tools we think with have a history of their own, and that a good idea, however strong, may need a persuasive book and several centuries to be accepted.`,
      names: [
        "MCMLXXIV",
        "XLVIII",
        "Europe",
        "Europeans",
        "Roman",
        "India",
        "Indian",
        "Brahmagupta",
        "Baghdad",
        "Arab",
        "Arabic",
        "Leonardo",
        "Pisa",
        "Fibonacci",
        "Bugia",
        "North",
        "Africa",
        "Mediterranean",
        "Liber",
        "Abaci",
        "Book",
        "Calculation",
        "Florence",
      ],
      glossed: ["numerals", "sequence"],
      questions: [
        [
          ["What is the crucial feature of the numerals developed in India?", "在印度发展起来的数字最关键的特点是什么？"],
          ["Place value: a figure's value depends on its position", "位值制：一个数字的值取决于它的位置"],
          [
            ["Each value is shown by a different letter", "每个值用不同的字母表示"],
            ["They can only be used on a counting board", "它们只能在算盘上使用"],
          ],
          [
            '"Their crucial feature is place value: the same figure means different things depending on its position."',
            "它们最关键的特点是位值制：同一个数字因位置不同而代表不同的值。",
          ],
        ],
        [
          ["Why did Florence ban the new numerals in the account books of its bankers?", "佛罗伦萨为什么禁止银行家在账簿中使用新数字？"],
          ["Written figures could be changed easily, for example a 0 into a 6", "写下的数字很容易被篡改，例如把 0 改成 6"],
          [
            ["Fibonacci's book had not yet been published", "斐波那契的书当时还没有出版"],
            ["The bankers could not do arithmetic with them", "银行家不会用它们做算术"],
          ],
          [
            'In part "because written figures were easier to change than words or Roman numerals: a 0 could be changed into a 6 or a 9 with a single line of the pen."',
            "部分原因是写下的数字比文字或罗马数字更容易篡改：一笔就能把 0 改成 6 或 9。",
          ],
        ],
        [
          ["What does the writer suggest in the last paragraph?", "作者在最后一段暗示了什么？"],
          [
            "Even a powerful idea may need persuasion and a long time to be accepted",
            "即使是强大的想法，也可能需要说服和很长时间才能被接受",
          ],
          [
            ["The Roman system was better than the digits we use today", "罗马计数法比我们今天用的数字更好"],
            ["Fibonacci invented zero and place value", "斐波那契发明了零和位值制"],
          ],
          [
            'The story shows "that a good idea, however strong, may need a persuasive book and several centuries to be accepted." The digits were developed in India, not by Fibonacci.',
            "作者认为，一个好的想法无论多么强大，都可能需要一本有说服力的书和几个世纪才能被接受；数字是在印度发展起来的，并非斐波那契发明。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-the-poll-that-picked-the-wrong-president",
      title: ["The Poll That Picked the Wrong President", "选错总统的民意调查"],
      body: `In 1936, the American magazine the Literary Digest carried out what was then the largest opinion poll in history. It sent about ten million voting papers by post to people across the United States, asking whom they intended to vote for in the presidential election between the president, Franklin Roosevelt, and his opponent, Alf Landon. About two and a half million people replied. On the basis of these replies, the magazine predicted with confidence that Landon would win easily, with about fifty-seven percent of the vote. The magazine had predicted the winner of every presidential election since 1916, and the people who read it had every reason to trust it.

The result was one of the largest victories in American history, but not for Landon. Roosevelt won about sixty-one percent of the vote and every state except two. The Literary Digest was badly embarrassed, and within two years it had ceased to exist. Meanwhile, a young researcher, George Gallup, using a sample of only about fifty thousand people, had predicted, with complete success, that Roosevelt would win. How could a survey of two and a half million people be so wrong, when one of fifty thousand was right?

The answer is that the size of a sample matters far less than the way it is chosen. A sample is useful only if it is representative, that is, if it is like the population it is meant to describe. The Literary Digest had obtained its addresses from its own subscribers, from telephone directories and from lists of car owners. In 1936, in the middle of the Great Depression, people who owned telephones and cars and subscribed to magazines were considerably richer than average, and richer voters were more likely to support Landon. However large the sample, it contained too many people from one part of the population and too few from the rest.

There was a second problem, which later researchers have argued was even more important. Of the ten million people who received a voting paper, three quarters did not return it. Those who did respond were not a random sample of those who were asked; they were people who felt strongly enough to sit down, fill in a form and post it. In 1936, those who felt most strongly about the election appear to have been opposed to Roosevelt in especially large numbers. This kind of distortion, known as nonresponse bias, cannot be fixed by sending out more voting papers, since the people who do not reply are different, in a consistent way, from the people who do.

Gallup's approach was different. Rather than collecting as many replies as possible, he tried to make his sample match the population in age, income, region and other characteristics. His sample was tiny by comparison, but it was a far better small model of the voters. The lesson was not lost on the industry: modern polls are built on the principle that a small, carefully constructed sample is better than an enormous, biased one.

Polls still go wrong, and the reasons are often variations on the same two problems. As the number of people who answer their phones or respond to surveys falls, those who run polls must work harder to ensure that those who do respond are like those who do not, and they adjust their results to correct the differences they can measure. Yet no adjustment can correct a bias that nobody has noticed. The Literary Digest had more data than anyone before it, and it was precisely its confidence in the quantity of its data that made it blind to the problem of its quality.`,
      names: [
        "American",
        "Literary",
        "Digest",
        "United",
        "States",
        "Franklin",
        "Roosevelt",
        "Alf",
        "Landon",
        "George",
        "Gallup",
        "Gallup's",
        "Great",
        "Depression",
      ],
      glossed: ["nonresponse"],
      questions: [
        [
          ["Where did the Literary Digest get the addresses for its poll?", "《文摘》杂志的调查地址是从哪里得到的？"],
          ["From its subscribers, telephone directories and lists of car owners", "来自它的订户、电话簿和车主名单"],
          [
            ["From a random selection of all voters", "来自对全体选民的随机抽样"],
            ["From the lists of George Gallup", "来自乔治·盖洛普的名单"],
          ],
          [
            '"The Literary Digest had obtained its addresses from its own subscribers, from telephone directories and from lists of car owners."',
            "《文摘》的地址来自它自己的订户、电话簿和车主名单。",
          ],
        ],
        [
          [
            "Why could the problem of nonresponse not be fixed by sending more voting papers?",
            "为什么无法靠寄出更多选票来解决不回复的问题？",
          ],
          ["The people who do not reply are systematically different from those who do", "不回复的人与回复的人存在系统性差异"],
          [
            ["The magazine could not afford more voting papers", "这家杂志负担不起更多选票"],
            ["The post office refused to deliver more of them", "邮局拒绝投递更多选票"],
          ],
          [
            'It "cannot be fixed by sending out more voting papers, since the people who do not reply are different, in a consistent way, from the people who do."',
            "这种偏差无法靠寄出更多选票解决，因为不回复的人与回复的人有系统性的不同。",
          ],
        ],
        [
          ["What is the main lesson of the passage?", "这篇文章的主要启示是什么？"],
          ["How a sample is chosen matters more than how large it is", "样本如何选取比样本有多大更重要"],
          [
            ["Larger samples always give more accurate results", "样本越大，结果总是越准确"],
            ["Polls can never predict elections correctly", "民意调查永远无法正确预测选举"],
          ],
          [
            '"The size of a sample matters far less than the way it is chosen." A small, carefully constructed sample beat an enormous, biased one.',
            "样本的大小远不如它的选取方式重要；一个精心构建的小样本胜过了一个巨大却有偏差的样本。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-research-counting-a-nation",
      title: ["Counting a Nation", "清点一个国家"],
      body: `Every five years, on a single night in August, Australia attempts to count every person in the country. The census, run by the Australian Bureau of Statistics, asks each household who was present on census night and collects information about their age, language, education, work, housing and much else. Answering is compulsory. The response rate is high, usually around ninety-five per cent of households. The result is the most complete picture of the nation that exists. It is used for a remarkable range of decisions, from where to build schools and hospitals to how many seats each state receives in Parliament.

A census differs from most surveys in one fundamental respect: it does not rely on a sample. Instead of asking a few thousand people and estimating the rest, it tries to include everyone. This matters most for small groups and small places, where a sample would contain too few people to say anything reliable. A survey might estimate with accuracy the average income of the whole nation, but only a census can describe the population of a remote town or a small community with any confidence.

Australia's first national census took place in 1911, ten years after the colonies joined together to form a single nation. For much of the following century, however, the official count of the population was incomplete by law. The Constitution stated that Aboriginal people were not to be counted when the population of the states was calculated, and although many were in fact recorded, they were excluded from the official totals. In 1967, more than ninety per cent of voters approved a change to the Constitution that removed this rule, and the census of 1971 was the first to include Aboriginal and Torres Strait Islander people completely in the count of the nation. The episode is a reminder that what a census counts, and whom it leaves out, reflects the choices of a society as well as its methods.

A census today faces problems of its own. In 2016, for the first time, the Bureau expected most households to complete the census online. On census night, as millions of people tried to log on, the website was hit by a series of attacks designed to flood it with traffic, and the Bureau shut it down as a precaution. It stayed offline for almost two days, and many Australians were left frustrated. The website was eventually restored and the deadline extended, and an independent review later confirmed that the final data were of good quality. Nevertheless, the episode damaged public trust at an awkward moment, since the Bureau had also decided to keep the names of the people for longer than before, a decision that worried privacy advocates.

That tension between being useful and protecting privacy is at the heart of every census. The more information a census links together, the more valuable it is for researchers, but the more sensitive it becomes. The Bureau protects individuals by publishing only statistics about groups, never personal answers, and by adjusting small numbers slightly so that nobody can be identified. Since 2001, Australians have also been offered an unusual choice: they may ask for their census form to be kept by the National Archives and opened only after ninety-nine years, as a gift to the students of history of the future.

A census, in the end, is a kind of agreement. People provide information about themselves, and the government promises to protect it and use it for the common good. When either side fails to keep its part of that agreement, the whole exercise is put at risk.`,
      names: [
        "August",
        "Australia",
        "Australian",
        "Australians",
        "Australia's",
        "Bureau",
        "Statistics",
        "Parliament",
        "Constitution",
        "Aboriginal",
        "Torres",
        "Strait",
        "Islander",
        "National",
        "Archives",
      ],
      questions: [
        [
          ["Why is a census especially valuable for small places?", "为什么人口普查对小地方特别有价值？"],
          ["A sample would contain too few people there to be reliable", "抽样在那里包含的人太少，结果不可靠"],
          [
            ["Small places are not included in national surveys", "小地方不包括在全国调查中"],
            ["People in small places answer more honestly", "小地方的人回答得更诚实"],
          ],
          [
            'A census includes everyone, which "matters most for small groups and small places, where a sample would contain too few people to say anything reliable."',
            "人口普查覆盖每一个人，这对小群体和小地方最重要，因为抽样在那里人数太少，得不出可靠的结论。",
          ],
        ],
        [
          ["What changed after the vote of 1967?", "1967 年的投票之后发生了什么变化？"],
          [
            "Aboriginal and Torres Strait Islander people were completely included in the count",
            "原住民和托雷斯海峡岛民被完全纳入人口统计",
          ],
          [
            ["The census was held every five years for the first time", "人口普查第一次每五年举行一次"],
            ["Australia held its first national census", "澳大利亚举行了第一次全国人口普查"],
          ],
          [
            'The change "removed this rule, and the census of 1971 was the first to include Aboriginal and Torres Strait Islander people completely in the count of the nation."',
            "这次修宪废除了那条规定，1971 年的人口普查第一次把原住民和托雷斯海峡岛民完全计入全国人口。",
          ],
        ],
        [
          ["What does the writer mean by calling a census 'a kind of agreement'?", "作者把人口普查称为“一种约定”是什么意思？"],
          ["People give information, and the government must protect it and use it well", "人们提供信息，政府必须保护并善用这些信息"],
          [
            ["Australians may choose whether or not to answer", "澳大利亚人可以选择是否回答"],
            ["The Bureau and the public must agree on every question", "统计局和公众必须就每个问题达成一致"],
          ],
          [
            '"People provide information about themselves, and the government promises to protect it and use it for the common good." Answering is in fact compulsory.',
            "人们提供关于自己的信息，政府承诺保护并为公共利益使用它；事实上，回答是强制的。",
          ],
        ],
      ],
    }),
  ],
};
