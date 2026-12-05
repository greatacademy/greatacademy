// The reading unit of the C1 theme Life Sciences and Medicine: how traits are inherited, how diseases were understood
// and prevented, how medicines are tested and approved, and how to weigh claims and risks about health.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("life"), "the-passive-and-agency"]);

/** readingLife is the reading unit of the theme Life Sciences and Medicine. */
export const readingLife: ReadingUnitDef = {
  id: "c1-reading-life",
  title: t("Life Sciences and Medicine", "生命科学与医学"),
  passages: [
    passage({
      id: "c1-life-the-gardener-who-counted-peas",
      title: ["The Gardener Who Counted Peas", "数豌豆的园丁"],
      body: `In the garden of a monastery in Brno, in what is now the Czech Republic, a member of a religious community, Gregor Mendel, spent eight years, from 1856 to 1863, growing and crossing about ten thousand pea plants. His aim was to discover how traits pass from parents to their young, a question that farmers and students of nature had wondered about for centuries. The common belief at the time was that the traits of the two parents were mixed in their children, much as two colors of paint are mixed. If that were true, however, differences between individuals would gradually disappear, and every population would become more and more uniform.

Mendel chose peas for good reasons. They grow quickly, they produce many seeds, and they have a number of traits that appear in only two clear forms: seeds that are either round or wrinkled, flowers that are either purple or white, plants that are either tall or short. He also controlled which plants were crossed, moving pollen from one flower to another by hand and covering the flowers so that no insect could carry pollen to them.

When he crossed a plant that always produced round seeds with one that always produced wrinkled seeds, every plant of the next generation produced round seeds. The wrinkled form seemed to have disappeared. But when Mendel allowed these plants to produce seeds from their own pollen, the wrinkled form appeared again in the following generation, in about one plant out of every four. The same pattern appeared for each of the seven traits he studied. For seed shape, he counted 5,474 round seeds and 1,850 wrinkled ones, very close to three to one.

What made Mendel's work remarkable was not only his patience but his use of numbers. From those simple numbers he inferred that each plant must carry two units for every trait, one received from each parent, and that one form of a unit could hide the other without changing it. Today we call those units genes, and we describe the hidden form as recessive. Mixing could not explain the results: the wrinkled form had been carried, hidden, through a whole generation and then returned unchanged.

Mendel described his results to the local natural history society in 1865 and published them the following year. Almost nobody paid attention. His paper appeared in a journal that few people read, and its mathematical approach was unfamiliar to the biologists of his time. Mendel himself became the head of his monastery in 1868 and had little time for research afterwards. He died in 1884 without seeing his work recognized.

In 1900, three researchers, each working on his own in a different country, reached similar conclusions, and each discovered, in looking through earlier publications, that Mendel had got there first. Within a few years, his laws of inheritance had become the foundation of the new science of genetics.

Experts in history have since asked why his work was ignored for so long. Part of the answer is that the ideas needed to make sense of it did not yet exist: chromosomes had not been observed, and nobody knew where in a cell the units of inheritance might be. Some experts in statistics have also argued that his numbers fit his predictions a little too well, better than chance would usually allow. Most experts do not think he cheated; it is possible that he stopped counting once a pattern was clear, or that an assistant knew what he hoped to find. Either way, the essential discovery has been confirmed many thousands of times. A quiet experiment in a monastery garden had revealed one of the basic rules of life.`,
      grammar: ["the-passive-and-agency"],
      names: ["Brno", "Czech", "Republic", "Gregor", "Mendel", "Mendel's"],
      glossed: ["pea", "peas", "monastery", "pollen", "wrinkled", "chromosomes"],
      questions: [
        [
          ["What did most people believe about inheritance before Mendel?", "在孟德尔之前，大多数人对遗传有什么看法？"],
          ["The traits of the two parents were blended in their children", "父母双方的性状会在子女身上混合"],
          [
            ["Every trait came from the father alone", "每种性状都只来自父亲"],
            ["Traits were never passed from parents to children", "性状从不由父母传给子女"],
          ],
          [
            '"The common belief at the time was that the traits of the two parents were mixed in their children, much as two colors of paint are mixed."',
            "当时普遍认为，父母双方的性状会在孩子身上混合，就像两种颜色的油漆混在一起。",
          ],
        ],
        [
          [
            "Why does the writer mention the counts of 5,474 round and 1,850 wrinkled seeds?",
            "作者为什么提到 5,474 颗圆豌豆和 1,850 颗皱豌豆的数字？",
          ],
          ["To show the three-to-one pattern on which Mendel built his conclusions", "为了展示孟德尔得出结论所依据的三比一规律"],
          [
            ["To prove that Mendel invented his results", "为了证明孟德尔编造了结果"],
            ["To show that round seeds grow faster", "为了说明圆豌豆长得更快"],
          ],
          [
            'The counts were "very close to three to one", and "from those simple numbers he inferred that each plant must carry two units for every trait."',
            "这些数字非常接近三比一，孟德尔正是从这些简单的比例推断出每株植物的每种性状都带有两个单位。",
          ],
        ],
        [
          ["According to the passage, why was Mendel's work ignored for so long?", "按照文章的说法，孟德尔的研究为什么长期被忽视？"],
          [
            "It was published in an obscure journal, used unfamiliar mathematics and came before the ideas needed to understand it",
            "它发表在少有人读的期刊上，用的是生物学家不熟悉的数学方法，而且理解它所需的观念当时还不存在",
          ],
          [
            ["Other scientists proved that it was wrong", "其他科学家证明它是错的"],
            ["Mendel kept his results secret until he died", "孟德尔把结果保密直到去世"],
          ],
          [
            'His paper "appeared in a journal that few people read", "its mathematical approach was unfamiliar", and "the ideas needed to make sense of it did not yet exist."',
            "他的论文发表在少有人读的期刊上，数学方法令人陌生，而理解它所需的观念当时还不存在。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-photograph-of-a-helix",
      title: ["The Photograph of a Helix", "螺旋的照片"],
      body: `By 1950, biologists were quite sure that genes were made of DNA, but nobody knew what DNA looked like. Its shape mattered a great deal. A substance that carries the instructions for building a living thing must be able to store a vast amount of information and to copy itself without error each time a cell divides. Understanding its structure would explain how inheritance actually works.

Several groups were competing to solve the problem. At King's College London, the chemist Rosalind Franklin was studying DNA using X-ray crystallography, a technique in which X-rays are passed through a sample and the pattern they form on film is used to work out the arrangement of the atoms inside. Franklin was very skilful at the technique. She learned to control the humidity around her samples and discovered that DNA exists in two forms, a drier one and a wetter one, which had confused earlier attempts. In May 1952, she and her research student Raymond Gosling produced a very clear image of the wet form, later known as Photograph 51. Its pattern, a clear cross, was characteristic of a helix.

Meanwhile, at the University of Cambridge, James Watson and Francis Crick were trying to build a model of DNA from wire and metal plates, led by the rules of chemistry and by whatever data they could obtain. Their first attempt, in 1951, was a failure, and Franklin showed its errors. Early in 1953, Franklin's colleague Maurice Wilkins, with whom she had a difficult working relationship, showed Watson Photograph 51 without her knowledge. Crick also saw a research report containing her results. With this information, Watson and Crick built their famous model within weeks: two strands twisted around each other, joined by pairs of bases, like two handrails with steps between them, twisted around each other.

The structure explained at once how DNA could be copied. Each base pairs with only one partner, so if the two strands separate, each can serve as a template for building a new partner strand. As Watson and Crick remarked, in a modest sentence at the end of their short paper in the journal Nature, the way the bases form pairs immediately suggested a possible copying mechanism for the genetic material.

Their paper was published in April 1953, alongside papers by Wilkins and by Franklin and Gosling, which gave the experimental evidence. Franklin's paper was printed as if it merely supported the model, though her work had in fact been essential to it. She had by then moved to Birkbeck College, where she carried out important research on the structure of viruses. She died of cancer in 1958, at the age of thirty-seven. In 1962, Watson, Crick and Wilkins received the Nobel Prize. The prize is not awarded to someone who has died, so the question of whether Franklin would have shared it cannot be answered.

For many years, Franklin's role was underestimated, and Watson's popular account of the discovery, published in 1968, described her in an unkind way. Experts in history have since corrected the picture. Some recent writers have even suggested that she was nearer to the solution than was once believed, and that she should be regarded as a collaborator rather than as a source whose data was taken. What is clear is that the discovery depended on the work of several people, some of whom received far more credit than others. The story is often told as one of genius and sudden insight; it is just as much a story about how science is done, who is given credit for it, and who is not.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "King's",
        "College",
        "London",
        "Rosalind",
        "Franklin",
        "Franklin's",
        "Raymond",
        "Gosling",
        "Photograph",
        "University",
        "Cambridge",
        "James",
        "Watson",
        "Francis",
        "Crick",
        "Maurice",
        "Wilkins",
        "Watson's",
        "Nature",
        "Birkbeck",
        "Nobel",
        "Prize",
      ],
      glossed: ["crystallography", "humidity", "strands", "bases", "template"],
      questions: [
        [
          ["What was Photograph 51?", "“51 号照片”是什么？"],
          ["An X-ray image of DNA whose pattern showed that it was a helix", "一张 DNA 的 X 射线图像，其图案显示 DNA 是螺旋结构"],
          [
            ["A picture of the model built by Watson and Crick", "沃森和克里克所建模型的照片"],
            ["A photograph of Franklin in her laboratory", "富兰克林在实验室里的照片"],
          ],
          [
            'Franklin and Gosling "produced a very clear image of the wet form, later known as Photograph 51. Its pattern... was characteristic of a helix."',
            "富兰克林和戈斯林拍下了湿型 DNA 的清晰图像，即 51 号照片，其图案是螺旋结构的典型特征。",
          ],
        ],
        [
          ["What can be inferred about how Watson saw Photograph 51?", "关于沃森如何看到 51 号照片，可以推断出什么？"],
          ["It was shown to him without Franklin's permission", "这张照片是在未经富兰克林同意的情况下给他看的"],
          [
            ["Franklin sent it to him to ask for his help", "富兰克林把照片寄给他寻求帮助"],
            ["He found it in a published journal", "他在一本已出版的期刊上看到了它"],
          ],
          [
            'Wilkins "showed Watson Photograph 51 without her knowledge." If she did not know, she had not given permission.',
            "威尔金斯在富兰克林不知情的情况下把照片给沃森看；既然她不知道，也就谈不上同意。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          ["The discovery depended on many people, and credit was not shared fairly", "这一发现依赖许多人的工作，而功劳并没有被公平分配"],
          [
            ["Franklin discovered the structure of DNA alone", "富兰克林独自发现了 DNA 的结构"],
            ["Watson's account of the discovery was completely accurate", "沃森对这一发现的叙述完全准确"],
          ],
          [
            '"The discovery depended on the work of several people, some of whom received far more credit than others." The story is also "about... who is given credit for it, and who is not."',
            "这一发现依赖多人的工作，有些人得到的功劳远多于其他人；这个故事也关乎谁得到了功劳，谁没有。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-largest-trial-in-history",
      title: ["The Largest Trial in History", "史上规模最大的试验"],
      body: `In the first half of the twentieth century, few diseases frightened parents more than polio. It attacked mostly in summer, mainly affected children, and could cause paralysis within days. Most people infected by the virus had no symptoms at all, but a small number lost the use of their legs, and some could no longer breathe without the help of a machine. In 1952, the United States recorded about fifty-eight thousand cases, the worst year in its history. Swimming pools and cinemas were closed when the disease spread, and families kept their children at home.

The search for a vaccine was paid for largely by ordinary people. The National Foundation for Infantile Paralysis, set up in 1938 with the support of President Franklin Roosevelt, who had himself lost the use of his legs to the disease as an adult, collected small donations from millions of Americans in a campaign that became known as the March of Dimes. Much of the money went to a young researcher at the University of Pittsburgh, Jonas Salk, who was developing a vaccine made from virus that had been killed with a chemical, so that it could teach the body to resist the disease without causing it.

Salk's vaccine appeared safe and useful in small tests, but a much larger study was needed to prove it. The problem was the nature of polio itself. Because the disease was relatively rare, even in a bad year, a trial would have to include an enormous number of children to show a clear difference between those who received the vaccine and those who did not. In 1954, the foundation organized the largest medical experiment that had ever been carried out. About 1.8 million children took part, and became known as the Polio Pioneers. Around twenty thousand doctors and public health workers and two hundred thousand volunteers were involved.

The design of the trial was itself a subject of argument. In some areas, children in the second grade were offered the vaccine, while children in the first and third grades were simply observed for comparison. This was simpler to organize, but it had weak points: the families who agreed to vaccination might differ from those who refused, and doctors who knew which children had received the vaccine might diagnose cases in a different way. In other areas, therefore, children were given, by chance, either the vaccine or an injection of a harmless liquid, and neither the families nor the doctors knew which. It was this second part of the trial that provided the most reliable evidence.

The results were analyzed by Thomas Francis, an independent expert at the University of Michigan, and announced on April 12, 1955, ten years to the day after Roosevelt's death. The vaccine was safe and very good at preventing paralysis. Church bells were heard across the country, and the vaccine was licensed on the same day. Salk became a national hero. When he was asked who owned the patent on the vaccine, he replied that there was none, and that the vaccine belonged to the people.

Within weeks, however, a serious problem appeared. One of the companies making the vaccine had failed to kill the virus completely in some batches, and those batches caused about forty thousand mild cases of polio and around two hundred cases of paralysis. The failure led to much stricter government control over the production of vaccines. Then, in 1961 and 1962, Salk's vaccine was joined by a second vaccine, developed by Albert Sabin, which could be given by mouth. Together they reduced polio in the United States to almost nothing by the end of the decade. Today the disease survives in only a few places, and a worldwide campaign aims to remove it completely.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "United",
        "States",
        "National",
        "Foundation",
        "Infantile",
        "Paralysis",
        "President",
        "Franklin",
        "Roosevelt",
        "Americans",
        "March",
        "Dimes",
        "University",
        "Pittsburgh",
        "Jonas",
        "Salk",
        "Salk's",
        "Polio",
        "Pioneers",
        "Thomas",
        "Francis",
        "Michigan",
        "April",
        "Roosevelt's",
        "Albert",
        "Sabin",
      ],
      glossed: ["batches"],
      questions: [
        [
          ["Why did the polio trial have to be so large?", "为什么小儿麻痹症试验的规模必须如此之大？"],
          [
            "The disease was relatively rare, so many children were needed to show a clear difference",
            "这种病相对少见，需要大量儿童才能显示明显的差异",
          ],
          [
            ["The vaccine was cheap to produce in large amounts", "疫苗大量生产成本很低"],
            ["Every child in the country had to be vaccinated by law", "法律要求全国每个孩子都必须接种"],
          ],
          [
            '"Because the disease was relatively rare, even in a bad year, a trial would have to include an enormous number of children to show a clear difference."',
            "由于这种病即使在严重的年份也相对少见，试验必须包括大量儿童才能显示出明显差异。",
          ],
        ],
        [
          ["Why does the writer explain the two designs used in the trial?", "作者为什么要解释试验中使用的两种设计？"],
          [
            "To show why the part with random, hidden assignment gave the most reliable evidence",
            "为了说明为什么随机且不公开分组的那部分提供了最可靠的证据",
          ],
          [
            ["To argue that the trial should never have been carried out", "为了论证这项试验根本不该进行"],
            ["To show that observing children was more accurate than giving injections", "为了说明观察儿童比注射更准确"],
          ],
          [
            'The first design had "weak points": families and doctors might differ or judge differently. In the second, "neither the families nor the doctors knew which", and "it was this second part... that provided the most reliable evidence."',
            "第一种设计有缺陷：家庭可能不同，医生也可能判断有偏差；第二种设计中家长和医生都不知道分组，因此提供了最可靠的证据。",
          ],
        ],
        [
          ["What was one result of the problem with some batches of vaccine?", "部分批次疫苗出问题带来的一个结果是什么？"],
          ["The government began to control the production of vaccines much more strictly", "政府开始对疫苗生产进行更严格的监管"],
          [
            ["Salk's vaccine was withdrawn and never used again", "索尔克疫苗被撤回，再也没有使用"],
            ["The trial results were shown to be wrong", "试验结果被证明是错误的"],
          ],
          [
            '"The failure led to much stricter government control over the production of vaccines."',
            "这次失误使政府对疫苗生产实施了严格得多的监管。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-cloth-seller-and-his-little-animals",
      title: ["The Cloth Seller and His Little Animals", "布商和他的“小动物”"],
      body: `Antonie van Leeuwenhoek was not a scientist by training. He sold cloth in the Dutch city of Delft, with no university education, and he knew no Latin, the language of learned men in the seventeenth century. Yet he became one of the most important observers in the history of biology, the first person to see bacteria and many other microscopic forms of life.

His interest seems to have begun with his trade. Cloth sellers used small lenses to examine the quality of cloth, and Leeuwenhoek became very interested in them. He taught himself to shape and polish tiny lenses of extraordinary quality, and he mounted them in simple metal plates, a few centimeters long, which were held close to the eye. Although they used only a single lens, his best instruments could magnify objects more than two hundred times, far more than the compound microscopes of his time, which used two lenses but suffered from blurred images. He made hundreds of them during his life and never revealed exactly how he made the best ones.

With these instruments, Leeuwenhoek looked at almost everything he could find: the skin of his own hand, the eyes of insects, blood, seeds, and water. In 1674, he examined water from a lake near Delft and saw tiny creatures swimming in it. Two years later, he looked at water in which he had soaked pepper and found creatures smaller still, moving in great numbers. He called them little animals and described them with careful precision, estimating their size by comparing them with grains of sand. Today we recognize many of them as organisms made of a single cell, and bacteria. In 1683, he took some of the material from between his own teeth and observed what we now know to be bacteria living in the human mouth.

He reported his observations in a long series of letters, written in Dutch, to the Royal Society in London, the leading scientific society of the day, which had them translated and published. At first, the members of the society were doubtful. Nobody else could see what he described, because nobody else had lenses as good as his. The society asked trustworthy witnesses, including a minister and a lawyer, to confirm his observations, and eventually its own experimental expert, Robert Hooke, built a microscope good enough to see the creatures for himself. In 1680, Leeuwenhoek was elected a member of the society, an extraordinary honor for a cloth seller with no formal education.

His observations raised questions that would take two centuries to answer. Leeuwenhoek himself did not imagine that his little animals might cause disease; that connection was only made in the nineteenth century, through the work of Louis Pasteur, Robert Koch and others. But he did use his observations to challenge a common belief: that small creatures such as insects and fleas could appear spontaneously from dust or dead matter. He showed that they hatched from eggs and developed through stages, like larger animals.

What lessons does his story hold? One concerns the value of instruments. Leeuwenhoek's discoveries were made possible by his lenses, and the field advanced slowly after his death in part because nobody could match them. Another concerns the value of patient observation. He was not trying to prove a theory; he was simply curious, and he recorded what he saw in an honest way, distinguishing clearly between what he had observed and what he supposed. A third lesson is that important contributions to knowledge do not always come from those with official qualifications. A cloth seller in Delft, working alone, opened up a whole world that nobody had known existed.`,
      names: [
        "Antonie",
        "van",
        "Leeuwenhoek",
        "Leeuwenhoek's",
        "Dutch",
        "Delft",
        "Latin",
        "Royal",
        "Society",
        "London",
        "Robert",
        "Hooke",
        "Louis",
        "Pasteur",
        "Koch",
      ],
      glossed: ["lens", "lenses", "magnify", "compound", "blurred", "fleas", "spontaneously"],
      questions: [
        [
          [
            "Why were Leeuwenhoek's simple instruments better than the microscopes of his time?",
            "为什么列文虎克的简单仪器比同时代的显微镜更好？",
          ],
          ["His single lenses were of such high quality that they magnified more clearly", "他的单个镜片质量极高，放大得更清晰"],
          [
            ["They used two lenses instead of one", "它们使用两个镜片而不是一个"],
            ["They were made by the Royal Society", "它们是英国皇家学会制造的"],
          ],
          [
            'His lenses were "of extraordinary quality" and could magnify "more than two hundred times, far more than the compound microscopes of his time, which used two lenses but suffered from blurred images."',
            "他的镜片质量非凡，能放大两百多倍，远超当时用两个镜片但成像模糊的复合显微镜。",
          ],
        ],
        [
          ["Why were the members of the Royal Society doubtful at first?", "英国皇家学会的成员起初为什么持怀疑态度？"],
          ["Nobody else had lenses good enough to see what he described", "没有别人拥有足以看到他所描述之物的镜片"],
          [
            ["His letters were written in Latin", "他的信是用拉丁文写的"],
            ["He refused to describe what he had seen", "他拒绝描述自己看到的东西"],
          ],
          [
            '"Nobody else could see what he described, because nobody else had lenses as good as his."',
            "因为没有人拥有和他一样好的镜片，所以没人能看到他所描述的东西。",
          ],
        ],
        [
          ["What is the purpose of the last paragraph?", "最后一段的目的是什么？"],
          ["To draw general lessons about science from Leeuwenhoek's life", "从列文虎克的一生中总结出关于科学的普遍启示"],
          [
            ["To describe how he made his lenses", "描述他如何制作镜片"],
            ["To show that his observations were mostly wrong", "说明他的观察大多是错误的"],
          ],
          [
            'The paragraph begins "What lessons does his story hold?" and gives three: the value of instruments, the value of patient observation, and that contributions do not always come "from those with official qualifications."',
            "最后一段以“他的故事有什么启示？”开头，列出三点：仪器的重要性、耐心观察的价值，以及贡献并不总是来自有正式资历的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-swan-neck-flask",
      title: ["The Swan-Neck Flask", "鹅颈瓶"],
      body: `If a bowl of soup is left on a kitchen table for a few days, it goes bad: it becomes cloudy, starts to smell and fills with microorganisms. For most of history, people assumed that this life arose from the soup itself. The idea that living things could be generated from lifeless matter, known as spontaneous generation, was very old. Aristotle had believed that some insects came from dew and that certain fish arose from mud, and the idea remained respected for more than two thousand years.

By the seventeenth century, experiments had begun to weaken it for larger creatures. In 1668, the Italian doctor Francesco Redi showed that maggots did not appear in meat that was covered with fine cloth, so that flies could not lay their eggs on it. But the microscopic organisms discovered later in that century were another matter. They were so small and so numerous that it seemed entirely possible that they arose by themselves. Throughout the eighteenth century, experiments gave results that were in conflict. When broth was boiled and shut away from the air, some researchers found that no life appeared; others found that it did. Those who believed in spontaneous generation argued that shutting out the air kept away some vital force that was necessary for life to begin, so such experiments proved nothing.

The question was finally settled, for most scientists, by the French chemist Louis Pasteur in the years after 1860. His most famous experiment was designed to answer exactly that argument. He put broth in glass flasks and then heated the necks of the flasks and bent them into a long shape with two bends, like the neck of a swan. He boiled the broth to kill any organisms already present and left the flasks open to the air. Air could pass without difficulty into the flask, but dust and the microorganisms carried on it were trapped in the lower bend of the neck and could not reach the broth.

The broth remained clear, sometimes for months. But when Pasteur broke off the neck of a flask, or turned it so that the broth touched the dust trapped in the bend, it quickly became cloudy with life. The conclusion was elegant. The air itself, with whatever vital force it might contain, was not enough to produce life; the organisms came from other organisms carried by dust. Some of Pasteur's original flasks are still on display in Paris, and their broth is reported to be clear more than a century and a half later.

The experiment had consequences far beyond the laboratory. If microorganisms came only from other microorganisms, then the processes they caused, from milk turning sour to the spread of infection, could be controlled by keeping them out or killing them. Pasteur went on to develop a method of heating wine and milk to kill harmful organisms, now called pasteurization in his honor. The British surgeon Joseph Lister, inspired by Pasteur's work, began to clean wounds and instruments with an antiseptic chemical, and the death rate after surgery in his hospital fell a great deal. The germ theory of disease, the idea that many illnesses are caused by microorganisms, was built on the foundation that experiments like Pasteur's had laid.

It is worth noticing what the experiment did not prove. It showed that life did not arise in sterile broth under the conditions Pasteur studied; it could not show that life never arose from lifeless matter under any conditions. Indeed, if life on Earth had a beginning, it must at some point have arisen from chemistry. Scientists today study that very ancient event. What Pasteur demonstrated is that, in the world as it is now, life comes from life.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "Aristotle",
        "Italian",
        "Francesco",
        "Redi",
        "French",
        "Louis",
        "Pasteur",
        "Pasteur's",
        "Paris",
        "British",
        "Joseph",
        "Lister",
        "Earth",
      ],
      glossed: ["flask", "flasks", "swan", "spontaneous", "maggots", "broth", "pasteurization", "antiseptic", "germ", "sterile", "dew"],
      questions: [
        [
          ["What objection was Pasteur's swan-neck flask designed to answer?", "巴斯德的鹅颈瓶是为了回应什么反对意见而设计的？"],
          ["That sealing the broth kept out a vital force in the air needed for life", "密封肉汤会挡住空气中生命所必需的某种活力"],
          [
            ["That boiling the broth did not kill all the organisms", "煮沸肉汤并不能杀死所有微生物"],
            ["That glass flasks could not be heated safely", "玻璃瓶无法被安全加热"],
          ],
          [
            'Believers argued that shutting out the air "kept away some vital force", so "such experiments proved nothing." Pasteur\'s flasks stayed open to the air, which answered "exactly that argument."',
            "支持者认为密封容器挡住了空气中的活力，所以密封实验什么也证明不了；巴斯德的瓶子对空气开放，正好回应了这一反对意见。",
          ],
        ],
        [
          ["What happened when the broth touched the dust trapped in the bend?", "当肉汤接触到弯管里积存的灰尘时发生了什么？"],
          ["It quickly became cloudy with life", "它很快因滋生微生物而变得浑浊"],
          [
            ["It stayed clear for months", "它几个月都保持清澈"],
            ["The flask broke", "瓶子破裂了"],
          ],
          [
            '"When Pasteur broke off the neck of a flask, or turned it so that the broth touched the dust trapped in the bend, it quickly became cloudy with life."',
            "巴斯德折断瓶颈或倾斜瓶子让肉汤接触弯管里的灰尘后，肉汤很快就因滋生微生物而浑浊。",
          ],
        ],
        [
          ["What does the writer point out in the last paragraph?", "作者在最后一段指出了什么？"],
          ["The limits of what the experiment could prove", "这个实验所能证明的范围是有限的"],
          [
            ["That Pasteur's experiment was a failure", "巴斯德的实验是失败的"],
            ["That life certainly never arose from chemistry", "生命肯定从未由化学过程产生"],
          ],
          [
            '"It is worth noticing what the experiment did not prove": it "could not show that life never arose from lifeless matter under any conditions."',
            "作者指出了实验没有证明的内容：它无法证明生命在任何条件下都不会从非生命物质中产生。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-doctor-who-drank-the-bacteria",
      title: ["The Doctor Who Drank the Bacteria", "喝下细菌的医生"],
      body: `For most of the twentieth century, doctors were confident that they understood stomach ulcers, the sore, damaged areas that can form on the inner surface of the stomach. Ulcers, it was believed, were caused by stress, spicy food and too much acid. Patients were advised to rest, change their diets and take medicines that reduced acid, often for the rest of their lives. The stomach was considered far too acidic for bacteria to survive in it, so the idea that an infection might be responsible was hardly considered.

In 1979, Robin Warren, a pathologist at the Royal Perth Hospital in Western Australia, noticed something odd in samples taken from patients' stomachs: large numbers of small, bent bacteria, often in the places where the inner surface of the stomach was inflamed. In 1981, he began to work with Barry Marshall, a young doctor in training at the same hospital, to find out whether the bacteria were connected with disease. They found the bacteria in almost all the patients they studied who had ulcers. After many failed attempts, Marshall managed to grow the organism in the laboratory in 1982, in part by accident: the dishes had been left over a long holiday weekend, giving the bacteria, which grow slowly, time to appear.

Their colleagues were not convinced. A connection between the bacteria and ulcers did not prove that one caused the other; the bacteria might simply live in stomachs that were already damaged. The most convincing proof would be to show that the bacteria could cause disease in a healthy stomach. Attempts to infect animals had not succeeded, and it would be wrong to infect a patient on purpose.

In 1984, Marshall took a decision that has since become famous. After tests showed that his own stomach was healthy, he drank a culture of the bacteria. Within about a week, he began to feel ill, and a test showed that his stomach was inflamed and full of the organism. He then took antibiotics and recovered. He had not developed an ulcer, but he had shown that the bacteria could infect a healthy person and cause inflammation, the first stage in a process that could lead to ulcers.

Even then, the idea was accepted slowly. Medical opinion did not change quickly, in part because the old explanation seemed to fit experience, and in part because treatment with medicines that reduce acid was a large business that made great profits. Over the following years, however, clinical trials showed that patients treated with antibiotics to remove the bacteria were far less likely to have their ulcers return than those treated in the traditional way. By 1995, health authorities in many countries recommended antibiotic treatment, and a condition that often had no end could now be cured in a couple of weeks. It was later shown that the bacteria also increase the risk of some forms of stomach cancer. In 2005, Warren and Marshall received the Nobel Prize in Physiology or Medicine.

Their story is often told as one of brave outsiders proving the experts wrong, and there is truth in that. But it also shows how science is supposed to work. The people who had doubts were right to demand strong evidence, since a connection alone proves little. What eventually changed their minds was not Marshall's brave experiment on himself, which convinced few people at the time, but the slower accumulation of evidence from many careful trials. Scientists should be open to new ideas, the case suggests, but they are just as right to insist that new ideas be put to the test.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "Robin",
        "Warren",
        "Royal",
        "Perth",
        "Hospital",
        "Western",
        "Australia",
        "Barry",
        "Marshall",
        "Marshall's",
        "Nobel",
        "Prize",
        "Physiology",
        "Medicine",
      ],
      glossed: ["ulcer", "ulcers", "pathologist", "culture", "inflammation"],
      questions: [
        [
          [
            "What did doctors believe caused stomach ulcers before Warren and Marshall's work?",
            "在沃伦和马歇尔的研究之前，医生认为胃溃疡的病因是什么？",
          ],
          ["Stress, spicy food and too much acid", "压力、辛辣食物和胃酸过多"],
          [
            ["An infection by bacteria", "细菌感染"],
            ["A lack of acid in the stomach", "胃酸不足"],
          ],
          [
            '"Ulcers, it was believed, were caused by stress, spicy food and too much acid."',
            "人们认为溃疡是由压力、辛辣食物和胃酸过多引起的。",
          ],
        ],
        [
          ["Why did Marshall drink a culture of the bacteria?", "马歇尔为什么喝下细菌培养液？"],
          ["To show that the bacteria could cause disease in a healthy stomach", "为了证明这种细菌能使健康的胃生病"],
          [
            ["To prove that he had an ulcer himself", "为了证明他自己有溃疡"],
            ["To test a new antibiotic on himself", "为了在自己身上试验一种新抗生素"],
          ],
          [
            '"The most convincing proof would be to show that the bacteria could cause disease in a healthy stomach." Infecting animals had failed and infecting a patient would be unethical.',
            "最有说服力的证据是证明这种细菌能让健康的胃生病；动物实验失败了，而故意感染病人是不道德的。",
          ],
        ],
        [
          ["What is the writer's view of the doctors who doubted Warren and Marshall?", "作者如何看待怀疑沃伦和马歇尔的医生？"],
          ["They were right to demand strong evidence before accepting the idea", "他们在接受这一观点之前要求有力证据是对的"],
          [
            ["They were foolish and should have believed Marshall at once", "他们很愚蠢，本应立刻相信马歇尔"],
            ["They were only protecting their profits", "他们只是在保护自己的利润"],
          ],
          [
            '"The people who had doubts were right to demand strong evidence, since a connection alone proves little." New ideas should be tested.',
            "作者认为怀疑者要求有力证据是对的，因为仅有相关性说明不了什么；新观点应当经过检验。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-man-who-could-not-remember",
      title: ["The Man Who Could Not Remember", "无法形成新记忆的人"],
      body: `In 1953, a man of twenty-seven from Connecticut underwent an operation that would change the scientific understanding of memory. Henry Molaison had suffered from severe epilepsy since childhood, with seizures so common that he could not hold a job, and medicines had failed to control them. His surgeon, William Scoville, removed part of the inner region of both sides of his brain, where the seizures seemed to begin. The operation reduced the seizures, but it had an effect that nobody had predicted. Henry could no longer form new long-term memories.

He could hold a conversation, and his intelligence, as measured by standard tests, was normal or even slightly above average. He remembered much of his life before the operation. But anything new disappeared within minutes. He could read the same magazine again and again with fresh interest. He met the researchers who studied him hundreds of times over the following decades, yet each time he greeted them as strangers. In the scientific literature, to protect his privacy, he was known only by his initials, H.M. His name was revealed only after his death in 2008.

The first detailed study of his condition was published in 1957 by Scoville and the psychologist Brenda Milner, of the Montreal Neurological Institute. Its most important conclusion was that memory depends on particular parts of the brain, and in particular on a structure called the hippocampus, which had been removed in the operation. Before this, many scientists had believed that memory was spread across the whole brain rather than kept in particular areas.

Milner then made a second and still more unexpected discovery. She asked Henry to draw a star while looking only at its image in a mirror, a task that is difficult at first because every movement appears the wrong way round. Over three days of practice, his drawing improved steadily, just as the drawing of a healthy person would. Yet each day he had no memory of having done the task before. Some part of his brain was learning, even though he had no conscious memory of the learning. This showed that there is more than one kind of memory. The memory of facts and events, which we are aware of when we recall them, depends on the hippocampus. The memory of skills, such as riding a bike or drawing in a mirror, depends on other parts of the brain and was not damaged.

Henry was studied by more than a hundred researchers over five decades, above all by Suzanne Corkin of the Massachusetts Institute of Technology, and he was glad to take part. His case also raised difficult ethical questions. He could not remember the studies he had taken part in, and therefore could not completely understand the arrangements under which he was studied, so others had to give consent on his behalf. Researchers who worked with him describe him as cheerful and polite, and he once said that he hoped what was learned from him would help others.

It did. Modern neuroscience owes a great deal to his case, and the kind of operation he received was never repeated in that form, because its consequences were now understood. After his death, his brain was preserved and cut into more than two thousand thin slices, which were recorded in pictures and made available to researchers online. A man who could not remember the present has become one of the best remembered patients in the history of medicine.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "Connecticut",
        "Henry",
        "Molaison",
        "William",
        "Scoville",
        "H",
        "M",
        "Brenda",
        "Milner",
        "Montreal",
        "Neurological",
        "Institute",
        "Suzanne",
        "Corkin",
        "Massachusetts",
        "Technology",
      ],
      glossed: ["epilepsy", "seizures", "hippocampus", "initials", "neuroscience", "consent"],
      questions: [
        [
          ["What was the unexpected effect of Henry Molaison's operation?", "亨利·莫莱森的手术带来了什么意想不到的后果？"],
          ["He could no longer form new long-term memories", "他再也无法形成新的长期记忆"],
          [
            ["His intelligence fell far below average", "他的智力降到远低于平均水平"],
            ["He forgot everything about his earlier life", "他忘记了以前生活中的一切"],
          ],
          [
            '"Henry could no longer form new long-term memories." His intelligence was normal and he remembered much of his life before the operation.',
            "亨利再也无法形成新的长期记忆；他的智力正常，也记得手术前的大部分生活。",
          ],
        ],
        [
          ["What did the mirror drawing task show?", "镜像画画任务说明了什么？"],
          [
            "There is more than one kind of memory, and the memory of skills does not depend on the hippocampus",
            "记忆不止一种，技能记忆并不依赖海马体",
          ],
          [
            ["Henry could not learn anything new at all", "亨利根本学不会任何新东西"],
            ["Henry remembered each day that he had done the task", "亨利每天都记得自己做过这项任务"],
          ],
          [
            'His drawing "improved steadily", yet he had "no memory of having done the task before." The memory of skills "depends on other parts of the brain and was not damaged."',
            "他的画越来越好，却不记得做过这项任务；技能记忆依赖大脑的其他部分，并未受损。",
          ],
        ],
        [
          ["Why does the writer mention that others had to give consent on Henry's behalf?", "作者为什么提到别人必须代亨利表示同意？"],
          ["To point out an ethical difficulty in studying him", "为了指出研究他所涉及的伦理难题"],
          [
            ["To show that Henry refused to take part", "为了说明亨利拒绝参与"],
            ["To criticize the researchers for being impolite", "为了批评研究人员不礼貌"],
          ],
          [
            '"His case also raised difficult ethical questions": he "could not completely understand the arrangements under which he was studied, so others had to give consent on his behalf."',
            "他的案例引发了伦理难题：他无法完全理解研究的安排，所以只能由别人代他同意。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-what-a-positive-test-means",
      title: ["What a Positive Test Means", "检测呈阳性意味着什么"],
      body: `Imagine that a disease affects one person in every thousand, and that there is a test for it which is 99 percent accurate: it identifies 99 percent of the people who have the disease, and it gives a true negative result for 99 percent of those who do not. You take the test, and the result is positive. How likely is it that you have the disease?

Most people, including many doctors, answer that the chance is about 99 percent. The true answer is about 9 percent. The reason becomes clear if we stop thinking in percentages and think instead about a crowd of real people. Suppose that a hundred thousand people take the test. Since one in a thousand has the disease, about a hundred of them are ill. The test will identify about 99 of those hundred. But among the 99,900 people who are healthy, the test will give a false positive result to 1 percent, which is 999 people. Altogether, then, about 1,098 people will receive a positive result, and only 99 of them actually have the disease. Less than one in eleven positive results is correct.

The key to this puzzle is what experts in statistics call the base rate: how common a condition is in the first place. When a disease is rare, even a very accurate test will produce more false alarms than true ones, simply because there are so many more healthy people to make mistakes about. The same test used on a group where the disease is common, such as patients who already have symptoms, would give a very different picture. If half of those who took the test had the disease, a positive result would be correct 99 percent of the time.

This is not merely a mathematical curiosity. It has serious consequences for medical screening, in which large numbers of people without symptoms take tests in the hope of finding disease early. Screening can save lives, but it also produces false alarms, and these have real costs: anxiety, further tests, and sometimes treatment that turns out to be needless. Whether a screening program is worth introducing depends on weighing these costs against the benefits, and the answer differs from one disease and one age group to another. That is why health authorities usually recommend screening only for certain groups and at certain ages, and why a positive screening result is usually followed by a more precise test before any diagnosis is made.

The psychologist Gerd Gigerenzer, who has studied how people understand risk, has argued that many of these mistakes arise from the way information is given. In experiments, he and his colleagues found that doctors given the figures as percentages often reached the wrong answer, while many more reached the right one when the same information was expressed as natural frequencies: ten out of a thousand, rather than 1 percent. The sums are identical, but the second form allows us to picture the real people involved.

There is a broader lesson here for anyone who reads about health. A claim that a test is 99 percent accurate tells us little on its own; we need to know how common the condition is in the group that takes the test. In the same way, when a news report says that a medicine cuts the risk of an illness in half, we should ask what the risk was in the first place. Cutting in half a risk of two in a million is very different from cutting in half a risk of one in ten. The numbers are rarely as simple as they first appear, and the most useful question is often the plainest: out of how many people?`,
      names: ["Gerd", "Gigerenzer"],
      glossed: ["screening"],
      questions: [
        [
          [
            "In the example, why is a positive result correct only about 9 percent of the time?",
            "在这个例子里，为什么阳性结果只有约 9% 是正确的？",
          ],
          [
            "The disease is so rare that false positives among healthy people far outnumber true ones",
            "这种病非常少见，健康人中的假阳性远远多于真阳性",
          ],
          [
            ["The test is much less accurate than claimed", "检测远没有宣称的那样准确"],
            ["Most ill people receive a negative result", "大多数病人得到的是阴性结果"],
          ],
          [
            'Of 100,000 people, 99 ill people test positive, but so do 999 healthy ones: "when a disease is rare, even a very accurate test will produce more false alarms than true ones."',
            "十万人中，99 个病人检测呈阳性，但也有 999 个健康人呈阳性；病越少见，即使很准确的检测也会产生比真阳性更多的假阳性。",
          ],
        ],
        [
          ["What did Gigerenzer find about the way figures are presented?", "吉仁泽对数字的呈现方式有什么发现？"],
          ["People reason better with natural frequencies than with percentages", "人们用自然频数比用百分比推理得更好"],
          [
            ["Doctors understand percentages better than anyone else", "医生比任何人都更懂百分比"],
            ["The way figures are presented makes no difference", "数字的呈现方式没有影响"],
          ],
          [
            'Doctors given percentages "often reached the wrong answer, while many more reached the right one when the same information was expressed as natural frequencies."',
            "拿到百分比的医生常常算错，而同样的信息用自然频数表达时，答对的人多得多。",
          ],
        ],
        [
          ["What is the main purpose of the passage?", "这篇文章的主要目的是什么？"],
          [
            "To show readers why they need to know base rates to understand health numbers",
            "向读者说明理解健康数据时为什么需要知道基础比率",
          ],
          [
            ["To persuade readers never to have medical tests", "劝读者永远不要做医学检测"],
            ["To prove that screening programs always do more harm than good", "证明筛查项目总是弊大于利"],
          ],
          [
            'The writer explains the base rate and ends with "a broader lesson... for anyone who reads about health": we need to know how common the condition is, and to ask "out of how many people?"',
            "作者解释了基础比率，并给出对所有阅读健康信息者的启示：要知道疾病有多常见，并问一句“是多少人中的多少？”",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-vitamin-that-failed-its-test",
      title: ["The Vitamin That Failed Its Test", "未能通过检验的维生素"],
      body: `Around 1980, there was good reason to hope that a simple pill might prevent cancer. Many studies had found that people who ate plenty of fruit and vegetables were less likely to develop several kinds of cancer, including cancer of the lung. Researchers looked for the substance responsible and found a promising candidate: beta-carotene, the orange pigment that gives carrots their color, which the body converts into vitamin A. People with higher levels of beta-carotene in their blood seemed to have lower rates of lung cancer. Laboratory experiments suggested a plausible mechanism, since beta-carotene can protect cells from certain kinds of chemical damage.

But the studies that had found these connections were observational. Researchers had simply observed the diets and health of many people, without changing anything. Such studies can reveal patterns, but they cannot easily show what causes what. People who eat a great deal of fruit and vegetables also tend to differ from others in many other ways: they may smoke less, exercise more and have more money. Any of these differences, rather than beta-carotene itself, might explain their better health.

The only way to settle the question was a randomized controlled trial, in which volunteers are assigned by chance to receive either the substance under study or a placebo, a pill that looks the same but contains nothing active. Because chance decides who receives what, the two groups should be similar in every other respect, so any difference in outcome can be explained by the treatment. Two large trials of this kind were begun after 1980, one in Finland, involving about twenty-nine thousand men who smoked, and one in the United States, involving about eighteen thousand people who smoked and workers who had been exposed to asbestos, a material known to damage the lungs. Both focused on people at high risk, so that any benefit would be easier to detect.

The results were not what anyone had hoped. The Finnish trial, published in 1994, found that the men who took beta-carotene had about 18 percent more lung cancer than those who took the placebo. The American trial was stopped early, in 1996, when it became clear that the group receiving beta-carotene and vitamin A had about 28 percent more lung cancer and more deaths. The vitamin did not merely fail to protect people who smoked; it appeared to harm them. Scientists are still not entirely sure why, though some experiments suggest that high doses may behave in a different way in the lungs of people who smoke.

The story is now a standard example in the teaching of medicine and statistics, and it holds several lessons. The first is that a pattern observed in a population is not proof of cause. Fruit and vegetables may well be good for us, but that does not mean that a single substance extracted from them, in a much larger dose, will have the same effect. The second is that a plausible mechanism is not enough either; the body is too complex for us to predict with confidence how it will respond. The third is that a supplement is not harmless simply because it is a vitamin.

None of this means that observational studies are of no use. They are often the only practical way to study long-term habits, and they are how many important connections, such as that between smoking and lung cancer, were first discovered. But when such a study suggests that a pill will improve our health, the sensible response is cautious interest rather than belief. The claim needs to be checked, and only a trial that is designed with care can test it in the proper way.`,
      grammar: ["the-passive-and-agency"],
      names: ["Finland", "Finnish", "United", "States", "American"],
      glossed: ["beta-carotene", "pigment", "observational", "placebo", "asbestos", "doses", "supplement"],
      questions: [
        [
          ["Why could the early studies not show that beta-carotene prevented cancer?", "为什么早期的研究无法证明胡萝卜素能预防癌症？"],
          [
            "They only observed people, who might differ in many other ways besides diet",
            "这些研究只是观察人群，而这些人除了饮食还可能在许多方面不同",
          ],
          [
            ["They were carried out only on animals", "这些研究只在动物身上进行"],
            ["They found no connection between diet and cancer", "它们没有发现饮食与癌症之间有任何联系"],
          ],
          [
            'The studies "were observational" and "cannot easily show what causes what": people who eat more fruit and vegetables "may smoke less, exercise more and have more money."',
            "这些研究是观察性的，难以说明因果关系：多吃蔬果的人可能吸烟更少、锻炼更多、收入更高。",
          ],
        ],
        [
          ["What did the two trials find?", "两项试验发现了什么？"],
          [
            "Smokers who took beta-carotene had more lung cancer than those who took a placebo",
            "服用胡萝卜素的吸烟者比服用安慰剂的人患肺癌更多",
          ],
          [
            ["Beta-carotene reduced lung cancer by about 18 percent", "胡萝卜素使肺癌减少了约 18%"],
            ["Beta-carotene had no effect at all", "胡萝卜素完全没有作用"],
          ],
          [
            'The Finnish trial found "about 18 percent more lung cancer", and the American trial found "about 28 percent more lung cancer and more deaths."',
            "芬兰试验发现肺癌多了约 18%，美国试验发现肺癌多了约 28%，死亡人数也更多。",
          ],
        ],
        [
          ["What is the writer's attitude to observational studies in the last paragraph?", "在最后一段，作者对观察性研究持什么态度？"],
          ["They are valuable, but their suggestions must be tested by trials", "它们有价值，但它们提出的观点必须经过试验检验"],
          [
            ["They are useless and should be abandoned", "它们毫无用处，应当放弃"],
            ["They are as reliable as randomized trials", "它们和随机试验一样可靠"],
          ],
          [
            '"None of this means that observational studies are of no use", but "the claim needs to be checked, and only a trial that is designed with care can test it in the proper way."',
            "作者认为观察性研究并非无用，但它们提出的说法必须检验，只有设计良好的试验才能正确检验。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-evolution-in-a-dry-year",
      title: ["Evolution in a Dry Year", "干旱之年的进化"],
      body: `Charles Darwin believed that evolution by natural selection, the process by which living things that survive and breed pass on their traits, was far too slow to be observed. Changes in living things, he thought, were added together over thousands of generations, much as the shape of a valley is made by a river over geological time. For more than a century, most biologists agreed. Then, in 1973, two researchers on a tiny island in the Galápagos began to watch it happen.

Peter and Rosemary Grant, biologists from Princeton University, started visiting the island of Daphne Major in 1973. The island is a small volcanic cone with no fresh water and almost no shade, and it is home to several species of small birds, Darwin's finches, which feed mainly on seeds. The Grants and their students caught, measured and identified almost every bird on the island, year after year, recording the size of the beak of each bird, which birds bred with which, and how many young each one raised. Over four decades, they followed about twenty thousand birds through dozens of generations.

In 1977, a severe drought hit the island. Almost no rain fell, plants produced few seeds, and the small, soft seeds that the birds preferred were quickly eaten. What remained were mostly large, hard seeds from a plant called caltrop, which only birds with large, deep beaks could crack open. The population of the medium ground finch fell from about fourteen hundred birds to less than two hundred. The birds that survived were not a random sample. On average, they had larger bodies and larger beaks than the birds that died.

The decisive observation came in the next generation. Because beak size is largely inherited, the young birds hatched after the drought had beaks that were, on average, about 4 percent deeper than those of the generation before. A change in a heritable trait across generations, produced by differences in which individuals survive, is precisely what Darwin meant by natural selection. It had been measured in a single year.

The story did not end there. In 1983, an unusual wet year brought enormous quantities of small seeds, and in the following years selection gave an advantage to smaller birds, in part undoing the earlier change. Evolution, the Grants concluded, was not a steady march in one direction; it could swing one way and then the other as conditions changed. Over the longer term, they also recorded the arrival of a new population that began to breed only among itself, an early stage in the formation of a new species.

The work of the Grants has had a wide influence, and it has been described in a popular book, The Beak of the Finch, by the writer Jonathan Weiner. Its value lies in part in what it showed and in part in how it was done. The study required extraordinary patience: no single dramatic experiment, but decades of careful measuring in difficult conditions. Without the records of every bird before the drought, the change in the population could not have been detected at all.

It also changed how biologists think about time. If natural selection can produce changes that can be measured within a few years, then evolution is not only a matter of the distant past. It is happening now, all around us, in the bacteria that learn to survive antibiotics, in insects that learn to survive chemicals, and in populations of animals adapting to changing climates. Darwin was right about almost everything except, perhaps, how quickly it can be seen.`,
      names: [
        "Charles",
        "Darwin",
        "Darwin's",
        "Galápagos",
        "Peter",
        "Rosemary",
        "Grant",
        "Grants",
        "Princeton",
        "University",
        "Daphne",
        "Major",
        "Beak",
        "Finch",
        "Jonathan",
        "Weiner",
      ],
      glossed: ["selection", "finch", "finches", "caltrop", "volcanic", "cone", "heritable"],
      questions: [
        [
          ["Why did Darwin think evolution could not be observed?", "达尔文为什么认为进化无法被观察到？"],
          ["He believed it was far too slow, taking thousands of generations", "他认为进化极其缓慢，需要成千上万代"],
          [
            ["He believed evolution had stopped long ago", "他认为进化很久以前就停止了"],
            ["He had never visited the Galápagos", "他从未去过加拉帕戈斯群岛"],
          ],
          [
            'Darwin believed evolution "was far too slow to be observed", with changes accumulating "over thousands of generations."',
            "达尔文认为进化太慢，无法观察，变化要经过成千上万代才能积累。",
          ],
        ],
        [
          ["Why did the birds that survived the drought have larger beaks on average?", "为什么在干旱中幸存的鸟平均喙更大？"],
          ["Only birds with large, deep beaks could crack the hard seeds that remained", "只有喙又大又深的鸟才能咬开剩下的硬种子"],
          [
            ["Their beaks grew larger because they ate more", "因为吃得更多，它们的喙长大了"],
            ["The researchers chose to protect the larger birds", "研究人员选择保护体型较大的鸟"],
          ],
          [
            'What remained were "large, hard seeds... which only birds with large, deep beaks could crack open."',
            "剩下的大多是又大又硬的种子，只有喙大而深的鸟才能咬开。",
          ],
        ],
        [
          [
            "What does the writer suggest by saying evolution 'could swing one way and then the other'?",
            "作者说进化“可以来回摆动”，意在说明什么？",
          ],
          [
            "The direction of selection depends on conditions, which can change from year to year",
            "选择的方向取决于环境条件，而环境每年都可能变化",
          ],
          [
            ["Evolution always moves toward larger animals", "进化总是朝着更大的动物发展"],
            ["The Grants made mistakes in their measurements", "格兰特夫妇的测量出了错"],
          ],
          [
            'After a wet year with many small seeds, "selection gave an advantage to smaller birds, in part undoing the earlier change." Evolution "could swing one way and then the other as conditions changed."',
            "多雨之年小种子很多，选择转而有利于小鸟，部分逆转了之前的变化；进化会随条件变化而来回摆动。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-a-sheep-called-dolly",
      title: ["A Sheep Called Dolly", "一只名叫多莉的羊"],
      body: `On 5 July 1996, a lamb was born at the Roslin Institute, a research centre near Edinburgh in Scotland. She looked like any other lamb, but she was the first mammal ever cloned from a cell taken from an adult animal. When the news was announced in February 1997, it caused great interest around the world. The scientists called her Dolly.

To understand why her birth surprised so many people, it helps to know what biologists had previously believed. Every cell in the body of an animal contains a complete copy of its genes, but as an embryo develops, its cells become specialised: some become skin, some become muscle, some become nerves. Each type of cell uses only a small part of its genes, and the rest are switched off. Many scientists thought that this specialisation could not be undone in mammals, and that a cell from an adult body had lost the ability, for ever, to produce a whole new animal.

The team at Roslin, led by Ian Wilmut and Keith Campbell, set out to test this. They took a cell from the udder of a sheep that was six years old and an unfertilised egg from a second sheep. They removed the nucleus of the egg, the part that contains its genes, and replaced it with the nucleus of the udder cell, using a small electric pulse to fuse the two together and start the process of development. The new embryo was put into the womb of a third sheep, which gave birth to Dolly. In her genes, she was a copy of the older sheep that had provided the udder cell.

The success rate was very low. Of 277 attempts, only one produced a living lamb. But one was enough to prove the principle: the genes of an adult cell could be reprogrammed to start again from the beginning. Campbell's key contribution had been to recognise that the udder cells should be put into a resting state before they were moved, which seemed to make them easier to restart.

Dolly lived at the institute for the rest of her life and gave birth to six lambs of her own, by ordinary means. She developed arthritis at a relatively young age and was put down in 2003, at the age of six and a half, after developing a lung disease that also affected other sheep kept inside at the institute. There was much speculation that cloned animals might age early, but later studies of other cloned sheep, including four made from the same original cells, found that they aged in the normal way. Her body is now on display at the National Museum of Scotland in Edinburgh.

Her birth set off an intense public debate. Many people were afraid that cloning would soon be used on human beings, and many countries quickly passed laws to ban it. Scientists themselves were mostly opposed to cloning people, which raised deep ethical questions and was, in any case, far too unreliable. The more important gift of Dolly to science lay elsewhere. By showing that adult cells could be reprogrammed, she encouraged research that, in 2006, led the Japanese scientist Shinya Yamanaka to discover how to turn ordinary adult cells into cells that behave like those of an early embryo, using just four genes and no eggs at all. This work, which earned him a share of the Nobel Prize in 2012, has opened new ways of studying disease and, perhaps one day, for repairing damaged tissues.

Dolly was a sheep, but her meaning was not really about sheep. She changed what biologists believed was possible.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "July",
        "Roslin",
        "Institute",
        "Edinburgh",
        "Scotland",
        "February",
        "Dolly",
        "Ian",
        "Wilmut",
        "Keith",
        "Campbell",
        "Campbell's",
        "National",
        "Museum",
        "Japanese",
        "Shinya",
        "Yamanaka",
        "Nobel",
        "Prize",
      ],
      glossed: [
        "mammal",
        "mammals",
        "udder",
        "nucleus",
        "unfertilised",
        "fuse",
        "womb",
        "reprogrammed",
        "arthritis",
        "specialised",
        "specialisation",
      ],
      questions: [
        [
          ["Why did Dolly's birth surprise so many biologists?", "为什么多莉的出生让许多生物学家感到意外？"],
          [
            "Many believed that an adult mammal cell could not produce a whole new animal",
            "许多人认为成年哺乳动物的细胞无法发育成一个完整的新动物",
          ],
          [
            ["Nobody had ever cloned any living thing before", "以前从未有人克隆过任何生物"],
            ["Sheep were thought to be impossible to breed", "人们认为羊无法繁殖"],
          ],
          [
            'Many scientists "thought that this specialisation could not be undone in mammals, and that a cell from an adult body had lost the ability, for ever, to produce a whole new animal."',
            "许多科学家认为哺乳动物细胞的分化不可逆，成年细胞已永久失去发育成完整新动物的能力。",
          ],
        ],
        [
          ["Why does the writer mention that only one of 277 attempts succeeded?", "作者为什么提到 277 次尝试中只有一次成功？"],
          ["To show that cloning was very unreliable, even though it proved the principle", "为了说明克隆非常不可靠，尽管它证明了这一原理"],
          [
            ["To show that the team made many careless mistakes", "为了说明研究团队犯了许多粗心的错误"],
            ["To prove that Dolly was not really a clone", "为了证明多莉其实不是克隆的"],
          ],
          [
            '"The success rate was very low", "but one was enough to prove the principle." Later the passage says cloning people was "far too unreliable."',
            "成功率很低，但一次就足以证明原理；文章后面也说克隆人太不可靠。",
          ],
        ],
        [
          ["According to the writer, what was Dolly's most important gift to science?", "按照作者的说法，多莉最重要的遗产是什么？"],
          [
            "Encouraging research into reprogramming adult cells, such as Yamanaka's work",
            "推动了重编程成年细胞的研究，例如山中伸弥的工作",
          ],
          [
            ["Making human cloning legal in many countries", "使克隆人在许多国家合法化"],
            ["Producing a new breed of sheep for farmers", "为农民培育出新品种的羊"],
          ],
          [
            '"The more important gift of Dolly to science lay elsewhere... she encouraged research that, in 2006, led... Shinya Yamanaka to discover how to turn ordinary adult cells into cells that behave like those of an early embryo."',
            "作者认为多莉更重要的遗产在于推动了相关研究，促使山中伸弥在 2006 年发现如何把成年细胞变成类似早期胚胎细胞的细胞。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-life-the-official-who-said-no",
      title: ["The Official Who Said No", "说“不”的官员"],
      body: `In September 1960, a new employee of the United States Food and Drug Administration was given what her colleagues thought would be a simple first assignment. A company had asked to be allowed to sell a sleeping pill called thalidomide, which was already in wide use in Europe, Australia and many other countries. It was sold without a prescription in some places and was considered so safe that it was difficult to take a dangerous dose. The employee, a doctor and pharmacologist, Frances Oldham Kelsey, was expected to approve it quickly.

She did not. Kelsey found the application of the company weak. The evidence of safety came largely from reports of doctors who had prescribed the drug, rather than from careful studies, and she noticed that the company had little information about how the drug was absorbed and handled by the body. She was also concerned about a report from Britain that some patients who took it for a long time had developed damage to their nerves. Under the law of the time, an application was approved without any decision after sixty days unless the agency asked for more information. Kelsey asked for more information again and again, despite repeated pressure from the company, which complained about her to her superiors.

Late in 1961, doctors in Germany and Australia, working apart, reported a connection that explained the worst danger of the drug. When thalidomide was taken by women in the first weeks after they became pregnant, it could cause severe harm to the developing baby, particularly to its arms and legs. By the time the drug was withdrawn from sale, around ten thousand children worldwide had been born with such conditions, and many others had not survived. In the United States, because the drug had never been approved, the number was very much smaller, mostly among families who had received samples given out for trials.

Kelsey's care was praised across the country. In 1962, President John F. Kennedy gave her the highest award for service by a federal employee. Still more important, the case led to a major change in the law. Before 1962, companies in the United States had to show that a new drug was safe, but not that it actually worked. A new law required companies to provide evidence, from studies designed with care, that a medicine worked as well as being safe, and it strengthened the rules for trials of drugs on people, including the rule that they must give informed consent. Many other countries also made their systems stricter for approving medicines in the following years.

The story is sometimes told as one of a single official who was a hero, and Kelsey's role was indeed important. She herself, however, insisted that she had been one member of a team and had simply done her job. The deeper lesson concerns the value of regulation that is slow and demanding. Delays in approving new drugs are often criticized, sometimes with good reason, since a useful medicine that is delayed can also cost lives. The difficulty is that the costs of too much care and the costs of too little care are hard to compare: the harm done by a dangerous drug is visible, while the harm done by a delayed one is often not.

Thalidomide itself has a final surprise. Decades later, it was found to be useful in treating certain serious diseases, including a form of cancer, and it is prescribed today under extremely strict controls to prevent its use by pregnant women. A substance that caused a disaster has become, in carefully regulated circumstances, a medicine. The same chemical can do great harm or great good, depending on how carefully it is studied and used.`,
      grammar: ["the-passive-and-agency"],
      names: [
        "September",
        "United",
        "States",
        "Food",
        "Drug",
        "Administration",
        "Europe",
        "Australia",
        "Frances",
        "Oldham",
        "Kelsey",
        "Kelsey's",
        "Britain",
        "Germany",
        "President",
        "John",
        "F",
        "Kennedy",
      ],
      glossed: ["thalidomide", "pharmacologist", "dose", "regulation", "regulated"],
      questions: [
        [
          ["Why did Kelsey refuse to approve thalidomide quickly?", "凯尔西为什么拒绝迅速批准沙利度胺？"],
          ["The evidence of safety was weak and incomplete", "关于安全性的证据薄弱且不完整"],
          [
            ["She already knew that it harmed unborn babies", "她已经知道它会伤害未出生的婴儿"],
            ["The company refused to send her any information", "公司拒绝向她提供任何信息"],
          ],
          [
            'She "found the application of the company weak": the evidence came from doctors\' reports "rather than from careful studies", and there was little information about how the body processed the drug. The danger to babies was reported only later.',
            "她认为公司的申请很薄弱：证据来自医生的报告而非严谨的研究，也缺乏药物在体内如何被处理的信息；对胎儿的危害是后来才被报告的。",
          ],
        ],
        [
          ["What change did the 1962 law make?", "1962 年的法律带来了什么变化？"],
          ["Companies had to show that a medicine worked as well as that it was safe", "公司不仅要证明药物安全，还要证明它有效"],
          [
            ["Companies no longer had to show that a medicine was safe", "公司不再需要证明药物安全"],
            ["All sleeping pills were forbidden", "所有安眠药都被禁止"],
          ],
          [
            '"Before 1962, companies... had to show that a new drug was safe, but not that it actually worked. A new law required... evidence... that a medicine worked as well as being safe."',
            "1962 年以前，公司只需证明新药安全，而不必证明有效；新法律要求提供证据，证明药物既安全又有效。",
          ],
        ],
        [
          [
            "Why, according to the writer, are the costs of too much and too little caution hard to compare?",
            "按照作者的说法，为什么过度谨慎和谨慎不足的代价难以比较？",
          ],
          [
            "The harm of an unsafe drug is visible, but the harm of a delayed one often is not",
            "不安全药物造成的伤害显而易见，而药物延迟上市造成的伤害往往看不见",
          ],
          [
            ["Both kinds of harm are always equal", "两种伤害总是相等的"],
            ["Delays never cost any lives", "延迟从不会造成生命损失"],
          ],
          [
            '"The harm done by a dangerous drug is visible, while the harm done by a delayed one is often not."',
            "不安全药物造成的伤害是看得见的，而延迟批准造成的伤害往往看不见。",
          ],
        ],
      ],
    }),
  ],
};
