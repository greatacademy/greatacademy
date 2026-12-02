// The reading unit of the B2 theme Science, Ethics and Medicine: how illness is understood and treated, and the costs and choices of care.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-medicine",
  "b2-words-organs",
  "b2-words-ethics",
  "b2-words-research-2",
  "b2-words-genetics",
  "b2-words-science-verbs",
  "b2-words-mental-health",
  "b2-words-health-systems",
  "b2-words-scientific-adjectives",
  "b2-words-animals-and-people",
  "b2-words-risk",
  "modals-of-deduction",
  "past-modals",
]);

/** readingMedicine is the reading unit of the theme Science, Ethics and Medicine. */
export const readingMedicine: ReadingUnitDef = {
  id: "b2-reading-medicine",
  title: t("Science, Ethics and Medicine", "科学、伦理与医学"),
  passages: [
    passage({
      id: "b2-medicine-how-antibiotics-stopped-working",
      title: ["How Antibiotics Stopped Working", "抗生素为何失灵"],
      body: `In 1928, a Scottish scientist called Alexander Fleming returned to his laboratory in London after a holiday and noticed something strange. A dish of bacteria that he had left on a table had been contaminated by a mould, a kind of tiny plant that grows on old food, and around it, the bacteria had died. "Something in the mould must be destroying them," he thought; it could not be an accident. The substance that the mould produced, which he called penicillin, became the first antibiotic.

Antibiotics transformed medicine. Before them, an infection from a small cut could be fatal, and infections of the lungs caused the deaths of millions of people every year. Operations were very dangerous, because patients often died of infections after them. By 1955, doctors could cure most of these infections with a few doses of medication.

Fleming himself, however, gave a warning. Bacteria, he explained, can change. When an antibiotic destroys most of the bacteria in a body, a few that happen to have a useful mutation may survive. They grow in number, and soon the medication no longer works against them. The more often antibiotics are used, the faster this happens.

Fleming was right. Today, some bacteria cannot be destroyed by any of the antibiotics that we have. Doctors call them "superbugs". One large study found that infections that no antibiotic could cure played a part in the deaths of more than a million people in 2019, and experts estimate that the number could rise considerably by 2050.

Why has this happened? Part of the reason is that antibiotics have been used in careless ways. Many patients ask for them when they have a cold, which is caused by a virus, although antibiotics have no effect on viruses. Others stop taking their medication as soon as they feel better, which allows the strongest bacteria to survive. On many farms, animals are given antibiotics every day, not because they are ill, but to make them grow faster.

At the same time, few new antibiotics have been developed in recent decades. A new medication costs a pharmaceutical company over a billion dollars to develop, and because a new antibiotic should be used as little as possible, it earns little money.

What can be done? Physicians are being asked to give antibiotics only when they are necessary, and governments are banning their use to make farm animals grow. Some scientists are searching for new antibiotics in unexpected places, such as the ground under forests and the floor of the ocean. Nevertheless, most experts agree that, unless these efforts succeed, we may return to a world in which a small cut can be fatal again.`,
      grammar: ["modals-of-deduction"],
      names: ["Alexander", "Fleming", "London", "Scottish"],
      glossed: ["penicillin", "superbugs", "mould"],
      questions: [
        [
          ["What did Fleming notice when he returned from his holiday?", "弗莱明度假回来后注意到了什么？"],
          ["Bacteria had died around a mould in a dish", "培养皿里霉菌周围的细菌死了"],
          [
            ["A new kind of bacteria had grown on his table", "他的桌上长出了一种新细菌"],
            ["His laboratory had been cleaned while he was away", "他不在时实验室被打扫过了"],
          ],
          [
            '"Around it, the bacteria had died." The substance the mould produced became penicillin.',
            "霉菌周围的细菌死了，霉菌产生的物质后来成为青霉素。",
          ],
        ],
        [
          ["According to Fleming's warning, why do antibiotics stop working?", "按照弗莱明的警告，抗生素为什么会失效？"],
          ["A few bacteria with a useful mutation survive and multiply", "少数带有有利突变的细菌存活下来并大量繁殖"],
          [
            ["Patients become immune to the medication itself", "病人对药物本身产生了免疫"],
            ["Antibiotics lose their strength when they are stored", "抗生素在储存中失去了药效"],
          ],
          [
            '"A few that happen to have a useful mutation may survive. They grow in number, and soon the medication no longer works against them."',
            "少数碰巧带有有利突变的细菌存活下来并繁殖，药物就不再对它们起作用。",
          ],
        ],
        [
          ["Why have few new antibiotics been developed?", "为什么新研发的抗生素很少？"],
          ["They cost a lot to develop but earn little money", "研发成本很高，却赚不到多少钱"],
          [
            ["Governments have banned research on bacteria", "政府禁止了对细菌的研究"],
            ["Scientists believe that the old ones are good enough", "科学家认为旧的抗生素已经足够好"],
          ],
          [
            'A new medication costs over a billion dollars, and a new antibiotic "should be used as little as possible", so "it earns little money."',
            "一种新药的研发要花十多亿美元，而新抗生素应尽量少用，所以赚不到多少钱。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-first-heart-transplant",
      title: ["The First Heart Transplant", "第一例心脏移植"],
      body: `On the night of 2 December 1967, a young woman called Denise Darvall was hit by a car in Cape Town, South Africa. She suffered terrible injuries to her brain, and the doctors at the hospital determined that she could not be saved. Her father was asked a question that no one had ever been asked before: would he consent to the heart of his daughter being given to another patient?

The patient was Louis Washkansky, a man of fifty-three with chronic heart disease. He was dying, and he knew it. When the surgeon, Christiaan Barnard, explained that the operation had never been done on a living person, Washkansky accepted at once. He had nothing to lose.

The operation began early the next morning and went on for about five hours. The team of Barnard took out the heart of Washkansky and replaced it with the heart of the donor. Then came the moment that everyone was waiting for. The new heart was given a small electric charge, and it began to beat. Barnard is said to have whispered, "It's going to work."

The news spread around the world within hours. Newspapers called it a wonder, and Barnard became famous in a single day. However, the operation also raised difficult ethical questions. When exactly is a person dead? Is it when the heart stops, or when the brain stops working? Who should decide which patient receives an organ? People still argue about these questions today.

Washkansky lived for eighteen days. His body accepted the heart, but his immunity had been made weak by the medication that stopped his body from refusing the new organ, and he died of a lung infection. Many of the transplants that followed in the next few years also failed, and some doctors argued that they should never have been tried.

The breakthrough came around 1983 with a new medication that allowed the body to accept a new organ without making it so weak. Today, about eight thousand heart transplants are performed every year, and most patients live for more than ten years after the operation.

The greatest problem now is not the operation but the lack of donors. In many countries, thousands of people are waiting for an organ, and many of them will die before one becomes available. Some countries have changed their laws so that everyone is a donor unless they say no. It is a controversial policy, but it reminds us that every transplant begins with a decision made by a family on the worst day of their lives.`,
      grammar: ["past-modals"],
      names: ["Christiaan", "Barnard", "Louis", "Washkansky", "Cape", "Town", "South", "Africa", "Denise", "Darvall"],
      questions: [
        [
          ["Why did Washkansky accept the operation at once?", "瓦什坎斯基为什么立刻接受了手术？"],
          ["He was dying and had nothing to lose", "他快要死了，没有什么可失去的"],
          [
            ["He had seen the operation succeed many times", "他见过这种手术多次成功"],
            ["The father of the donor had asked him to", "捐献者的父亲请他这样做"],
          ],
          [
            '"He was dying, and he knew it... He had nothing to lose." The operation had never been done before.',
            "他快要死了，自己也知道，没有什么可失去的；这种手术以前从未做过。",
          ],
        ],
        [
          ["What did Washkansky die of?", "瓦什坎斯基死于什么？"],
          ["A lung infection, after his body was made weak by medication", "药物削弱了他的身体之后，他死于肺部感染"],
          [
            ["His body refused the new heart after a few days", "几天后他的身体排斥了新的心脏"],
            ["A mistake that the surgeons made during the operation", "外科医生在手术中犯的一个错误"],
          ],
          [
            '"His body accepted the heart, but his immunity had been made weak by the medication... and he died of a lung infection."',
            "他的身体接受了心脏，但药物削弱了他的免疫力，他死于肺部感染。",
          ],
        ],
        [
          ["What is the greatest problem with heart transplants today?", "如今心脏移植最大的问题是什么？"],
          ["There are not enough donors", "捐献者不够"],
          [
            ["Most patients live for less than a year", "大多数病人活不过一年"],
            ["The operation is still too dangerous to perform", "这种手术仍然太危险，无法进行"],
          ],
          [
            '"The greatest problem now is not the operation but the lack of donors." Most patients now live for more than ten years.',
            "现在最大的问题不是手术本身，而是缺少捐献者；如今大多数病人能活十年以上。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-should-we-edit-genes",
      title: ["Should We Edit Genes?", "我们应该编辑基因吗？"],
      body: `In 2018, a scientist in China called He Jiankui announced that he had done something no one had done before. He had changed the DNA of two embryos, and the twin girls born from them were, he said, immune to a dangerous virus. Instead of praise, he was criticized by scientists around the world. He was later sent to prison.

Why did his work cause such controversy? To understand it, we need to understand what has become possible. Since 2012, scientists have been able to use a method called CRISPR to change genes, cutting out or replacing tiny parts of the DNA of an organism in a very precise way. The method is cheap, fast and accurate, and it is already used in laboratories all over the world.

People who support it emphasize its benefits. Thousands of illnesses are caused by a single mutation in one gene, and many of them are inherited from parents. In clinical trials, CRISPR has already been used to cure patients with a serious blood disease, and the results have been impressive. In the future, it may help us to cure other illnesses, to breed plants that survive droughts, or to end diseases carried by insects.

Few people are against helping a patient who is ill. The real dilemma is about embryos. When the genes of an embryo are changed, the change is inherited by all its future children and grandchildren. A mistake would not affect only one person, but generations of people who never consented to it.

There are other worries, too. Some argue that if parents are allowed to prevent illnesses, some will soon want to choose other traits, such as how tall or how intelligent a child will be. If only the rich could afford this, the method could increase inequality, creating a society divided by biology. Others maintain that changing the DNA of people is just wrong, because it turns children into products to be designed.

Those who support it reply that these fears are too great. They argue that if we could prevent a child from suffering a terrible disease, it would be wrong not to do so, and that firm laws could prevent the method from being used badly.

Most scientists today take a middle position. They support changing genes to cure patients, but they insist that changing embryos should not be allowed until the method has been proved safe and society has agreed on clear principles. The debate will go on, because the question it raises is one of the most important of our time: how far should we go in changing what we are?`,
      names: ["CRISPR", "China", "He", "Jiankui"],
      questions: [
        [
          ["Why is changing the genes of an embryo a special dilemma?", "为什么改变胚胎的基因是一个特殊的难题？"],
          ["The change is passed on to all its future children", "这种改变会传给它未来所有的后代"],
          [
            ["Embryos are too small for CRISPR to work on", "胚胎太小，CRISPR 无法操作"],
            ["It is much more expensive than curing a patient", "这比治疗病人贵得多"],
          ],
          [
            '"When the genes of an embryo are changed, the change is inherited by all its future children and grandchildren."',
            "胚胎的基因一旦改变，它未来所有的子孙都会继承这种改变。",
          ],
        ],
        [
          ["How could editing embryos increase inequality?", "编辑胚胎怎么会加剧不平等？"],
          ["Only the rich might be able to afford it", "可能只有富人负担得起"],
          [
            ["It would only work for some groups of people", "它只对某些人群有效"],
            ["Poor countries would forbid it by law", "贫穷国家会依法禁止它"],
          ],
          [
            '"If only the rich could afford this, the method could increase inequality, creating a society divided by biology."',
            "如果只有富人负担得起，这种方法就会加剧不平等，造成一个按生物特征分化的社会。",
          ],
        ],
        [
          ["What middle position do most scientists take?", "大多数科学家持什么中间立场？"],
          ["Use it to cure patients, but not on embryos until it is proved safe", "用它治疗病人，但在证明安全之前不用于胚胎"],
          [
            ["Stop all research on genes until there are new laws to control it", "在出台新的管控法律之前停止一切基因研究"],
            ["Allow parents to choose any traits they want for their children", "允许父母为孩子选择任何想要的特征"],
          ],
          [
            "They support changing genes to cure patients, but insist that changing embryos should not be allowed until the method has been proved safe.",
            "他们支持通过改变基因来治疗病人，但坚持在方法被证明安全之前不允许改变胚胎。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-why-placebos-work",
      title: ["Why Placebos Work", "安慰剂为何有效"],
      body: `During the Second World War, an American doctor called Henry Beecher was working in a field hospital when the supply of medicine for pain ran out. With nothing else to offer, a nurse gave a badly hurt soldier an injection of salt and water but told him that it was a strong medicine against pain. To the surprise of Beecher, the soldier relaxed, and his pain seemed to decrease. Beecher had seen the power of the placebo.

A placebo is a treatment with no active substance in it, such as a sugar pill. In theory, it should have no effect at all. Yet in study after study, patients who receive a placebo report that they feel better. Placebos have been shown to reduce pain and the symptoms of anxiety and depression.

This is why the placebo plays such an important part in clinical trials. In a trial of a new medication, patients are divided into two groups by a computer. One group receives the medication, and the other receives a placebo that looks the same. The patients do not know who receives which, and the doctors do not know either. The medication is considered useful only if it works better than the placebo. This methodology helps to minimize bias, because the beliefs of the patients and the doctors cannot affect the results.

How can a pill with nothing in it work? Scientists believe that what we expect plays an important role. When we expect to feel less pain, the brain produces its own natural substances against pain. Pictures of the brain have demonstrated that these changes are real, not imagined. Even small things matter: two pills work better than one, and expensive placebos work better than cheap ones.

Perhaps the most unexpected result is that placebos may work even when patients know what they are. In one experiment, patients with a chronic stomach condition were given pills and told the truth: there was no medication in them. Many of them still reported that their symptoms improved.

Placebos also have a dark side, known as the nocebo effect: the harm of expecting harm. Patients who are warned about the side effects of a medication sometimes experience them even when they have been given a placebo. Doctors therefore face a dilemma: they must give patients honest information about risks without making them expect to suffer.

This does not mean that illnesses are imagined, or that placebos can cure serious diseases. A placebo cannot destroy bacteria or repair a damaged organ. But it reminds us that our feelings and our bodies are connected, and that the way doctors speak to their patients may be part of the treatment.`,
      names: ["Henry", "Beecher", "American"],
      glossed: ["nocebo"],
      questions: [
        [
          ["Why does a clinical trial give one group a placebo?", "为什么临床试验要给一组人安慰剂？"],
          ["To see whether the medication works better than nothing", "为了看药物是否比什么都不用更有效"],
          [
            ["Because there is not enough medication for everyone", "因为药物不够每个人用"],
            ["To protect the doctors from the side effects", "为了保护医生免受副作用"],
          ],
          [
            '"The medication is considered useful only if it works better than the placebo." This also helps to minimize bias.',
            "只有比安慰剂更有效，药物才被认为有用；这也有助于减少偏差。",
          ],
        ],
        [
          ["What have pictures of the brain demonstrated?", "大脑图像证明了什么？"],
          ["The changes caused by a placebo are real", "安慰剂引起的变化是真实的"],
          [
            ["Placebos only work on people with depression", "安慰剂只对抑郁的人有效"],
            ["Cheap placebos work better than expensive ones", "便宜的安慰剂比贵的更有效"],
          ],
          [
            '"Pictures of the brain have demonstrated that these changes are real, not imagined." In fact, expensive placebos work better.',
            "大脑图像证明这些变化是真实的，不是想象的；而且贵的安慰剂效果反而更好。",
          ],
        ],
        [
          ["What is the dilemma that the nocebo effect creates for doctors?", "反安慰剂效应给医生带来了什么难题？"],
          ["Warning patients about side effects can cause those effects", "提醒病人副作用可能反而引起这些副作用"],
          [
            ["Patients refuse medication when they know it is a placebo", "病人一知道是安慰剂就拒绝服用"],
            ["Placebos are too cheap for hospitals to buy", "安慰剂太便宜，医院不愿购买"],
          ],
          [
            'Patients who are warned about side effects sometimes experience them even on a placebo, so doctors must inform them "without making them expect to suffer."',
            "被提醒副作用的病人即使服用安慰剂也会出现副作用，所以医生必须如实告知，又不能让他们预期受苦。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-loneliness-as-a-health-risk",
      title: ["Loneliness as a Health Risk", "孤独是一种健康风险"],
      body: `For most of history, loneliness has been seen as a private problem, something to discuss with friends, not with doctors. In recent years, however, scientists have begun to see it as a serious threat to public health.

The evidence is strong. In 2010, an American scientist called Julianne Holt-Lunstad analysed the results of 148 studies of more than 300,000 people. She found that the risk of dying during the studies was much higher for people with weak relationships than for people with strong ones. Being cut off from others, she argued, was as great a risk as smoking fifteen cigarettes a day, and greater than being overweight or getting too little exercise.

How can a feeling affect the body? Scientists believe that, for most of history, being alone was dangerous. A person who was far from the group could easily be caught by predators. As a result, the body responds to loneliness as it does to a threat: it produces more of the hormones of stress, sleep gets worse, and the body changes in other harmful ways. Over many years, these changes may play a part in heart disease, depression and the loss of memory.

It is important to see the difference between loneliness and being alone. Many people live alone and feel completely happy, while others feel lonely in a crowded room or even in a marriage. Loneliness is the distance between the relationships we have and the relationships we want. It is subjective, which makes it difficult to measure, although scientists have developed lists of questions that assess it in a reliable way.

Who is most at risk? Elderly people who have lost a partner or who cannot leave their homes are an obvious group. To the surprise of many, however, a number of surveys indicate that young adults now say they feel lonely more often than any other age group. Some blame social media, while others point to the decline of clubs, churches and other places where people used to meet.

Some governments have responded. In 2018, Britain gave one of its ministers the job of reducing loneliness, and Japan followed in 2021. Some doctors now send lonely patients to groups such as garden clubs, choirs or volunteering, as well as giving them medication.

The answer, scientists say, does not need to be difficult. Regular contact with other people, even short conversations with neighbours or shop assistants, can improve wellbeing. In the end, the best medicine for loneliness may be the simplest one: other people.`,
      names: ["Julianne", "Holt-Lunstad", "Britain", "Japan", "American"],
      questions: [
        [
          ["What did Holt-Lunstad compare the risk of being cut off from others to?", "霍尔特-伦斯塔德把与他人隔绝的风险比作什么？"],
          ["Smoking fifteen cigarettes a day", "每天抽十五支烟"],
          [
            ["Getting too little exercise every week", "每周运动太少"],
            ["Being overweight", "超重"],
          ],
          [
            'It was "as great a risk as smoking fifteen cigarettes a day, and greater than being overweight or getting too little exercise."',
            "她认为这种风险相当于每天抽十五支烟，比超重或缺乏运动更大。",
          ],
        ],
        [
          ["How is loneliness different from being alone?", "孤独和独处有什么不同？"],
          ["It is the gap between the relationships we have and those we want", "它是我们拥有的关系与想要的关系之间的差距"],
          [
            ["It only happens to people who live alone or have lost a partner", "它只发生在独居或失去伴侣的人身上"],
            ["It is objective, so a doctor can measure it exactly", "它是客观的，所以医生可以精确地测量"],
          ],
          [
            '"Loneliness is the distance between the relationships we have and the relationships we want." Many people live alone and feel happy.',
            "孤独是我们拥有的关系和想要的关系之间的距离；很多人独居却很快乐。",
          ],
        ],
        [
          ["Which group do surveys show is surprisingly lonely?", "调查显示哪个群体出人意料地孤独？"],
          ["Young adults", "年轻人"],
          [
            ["Elderly people", "老年人"],
            ["Doctors", "医生"],
          ],
          [
            '"To the surprise of many... young adults now say they feel lonely more often than any other age group." Elderly people are the obvious group, not the surprising one.',
            "出乎很多人意料，年轻人说自己感到孤独的频率比其他年龄组都高；老年人是显而易见的群体。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-trial-that-went-wrong",
      title: ["The Trial That Went Wrong", "出了差错的试验"],
      body: `In March 2006, eight healthy young men arrived at a clinic of Northwick Park Hospital in London. They had volunteered to take part in a clinical trial of a new medication for illnesses in which the body harms its own cells. Each of them would be paid a generous fee.

It was the first time that the medication had been given to people. Before the trial, it had been given to animals such as monkeys, at doses hundreds of times higher, with no serious effects. The scientists were confident that the dose they had chosen was safe.

At eight in the morning, six of the men were given the medication, while two received a placebo. Within an hour, the first man complained of a terrible headache. Soon all six were in great pain, with high fevers. Their immunity had turned against their own bodies. By the evening, they were in intensive care, and a number of their organs were failing. Doctors worked for weeks to save their lives. All six survived, but some suffered permanent damage.

Experts were asked to determine what had gone wrong. They revealed that the medication worked in a different way in people than in the animals on which it had been tried. They also identified mistakes in the design of the trial. All six volunteers had received the medication within a few minutes of each other. If the scientists had given it to one person first and waited, they would have detected the problem before anyone else was harmed.

The trial led to important changes. Today, when a hazardous medication is first given to people, volunteers receive it one at a time, often with a day between them. The first dose must be far lower than before, and it is calculated from its effects on the cells of people, not only on animals.

The story raised difficult ethical questions as well. Had the volunteers really understood the risks when they gave their consent? Was it right to pay them so much that students and unemployed people might not think carefully about the risk? Should the trial have been allowed at all?

Disasters like this one almost never happen. Every year, thousands of trials take place without any problems, and without volunteers who accept risks, no new medication could ever be developed. Nevertheless, the trial at Northwick Park is still a warning that every new treatment is uncertain, and that precautions are there for a reason.`,
      grammar: ["past-modals"],
      names: ["London", "Northwick", "Park"],
      questions: [
        [
          ["Why were the scientists confident that the dose was safe?", "科学家为什么确信剂量是安全的？"],
          ["Much higher doses had caused no serious effects in animals", "在动物身上，高得多的剂量也没有造成严重影响"],
          [
            ["The medication had been used on people for years", "这种药已经在人身上用了很多年"],
            ["The volunteers had been tested for allergies", "志愿者已经做过过敏检查"],
          ],
          [
            'It had been given to animals "at doses hundreds of times higher, with no serious effects."',
            "这种药曾以高几百倍的剂量用于动物，没有严重影响。",
          ],
        ],
        [
          ["What mistake in the design of the trial did the experts identify?", "专家发现试验设计中有什么错误？"],
          ["All six volunteers received the medication within minutes", "六名志愿者在几分钟内都用了药"],
          [
            ["Two of the eight men received a placebo instead", "八人中有两人用的是安慰剂"],
            ["The volunteers were paid too little to take the risk", "志愿者冒这个险得到的报酬太少"],
          ],
          [
            '"All six volunteers had received the medication within a few minutes of each other." If one had been given it first, the problem would have been detected.',
            "六名志愿者几分钟内先后用药；如果先给一个人用药并等待，本可以发现问题。",
          ],
        ],
        [
          ["What is one ethical question that the story raised?", "这件事引出了哪个伦理问题？"],
          ["Whether high pay made volunteers ignore the risk", "高报酬是否让志愿者忽视了风险"],
          [
            ["Whether monkeys should receive placebos", "猴子是否应该用安慰剂"],
            ["Whether the hospital should have been closed", "这家医院是否应该关闭"],
          ],
          [
            '"Was it right to pay them so much that students and unemployed people might not think carefully about the risk?"',
            "付给他们那么多钱，以至于学生和失业者可能不会仔细考虑风险，这样做对吗？",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-animals-in-laboratories",
      title: ["Animals in Laboratories", "实验室里的动物"],
      body: `Every year, millions of animals are used in scientific research around the world, most of them mice, but also fish, birds, rabbits, dogs and monkeys. They are used to check the safety of new medications, to study diseases and to understand how the body works. Few subjects in science are as controversial.

People who support animal research emphasize its achievements. Almost every major breakthrough in medicine of the last century, from vaccines to the first organ transplants, depended on experiments on animals. Before a new medication is given to people, the law in most countries requires it to be tried on animals first, in order to identify harmful effects. Those who support it argue that it would be wrong to give people treatments that nobody had checked at all.

Those who oppose it give two types of reasons. The first is moral. Many animals used in research suffer pain, stress and fear, and most of them are put to death at the end of the experiments. If animals can suffer, they argue, causing them to suffer for our benefit cannot be justified, just as it would not be justified to do the same to a person.

The second reason is scientific. The bodies of mice are very different from the bodies of people, and a medication that is safe for a mouse may be dangerous for a person, as some trials have shown. Most medications that succeed in animals later fail in trials on people, which suggests that experiments on animals do not always predict what will happen in people.

Most scientists accept that the current situation has serious problems. For decades, many have followed a principle with three parts: replace animals with other methods wherever possible, reduce the number of animals used, and improve experiments to cause as little suffering as possible. In many countries, every experiment must be accepted by a group of experts who assess whether its benefits justify the harm.

New technologies may eventually make many experiments on animals no longer necessary. Scientists can now grow tiny organs from the cells of people, and computers can simulate how a substance will affect the body. In 2022, the United States changed its law so that new medications no longer have to be tried on animals if other methods can demonstrate that they are safe.

For now, however, most scientists believe that animals cannot be replaced completely. The question is not only whether we can do without them, but how much suffering we are prepared to accept for the health of people.`,
      names: ["United", "States"],
      questions: [
        [
          ["What is the scientific reason against animal research?", "反对动物实验的科学理由是什么？"],
          ["Results in animals often do not predict results in people", "动物身上的结果往往不能预测人身上的结果"],
          [
            ["Animals in laboratories suffer pain and fear", "实验室里的动物遭受痛苦和恐惧"],
            ["Experiments on animals are too expensive", "动物实验太贵了"],
          ],
          [
            '"Most medications that succeed in animals later fail in trials on people." Pain and fear are the moral reason, not the scientific one.',
            "大多数在动物身上成功的药物后来在人体试验中失败；痛苦和恐惧是道德理由，不是科学理由。",
          ],
        ],
        [
          ["Which of these is part of the principle that many scientists follow?", "下面哪一项是许多科学家遵循的原则的一部分？"],
          ["Reduce the number of animals used", "减少使用动物的数量"],
          [
            ["Use only mice and never monkeys", "只用老鼠，从不用猴子"],
            ["Test every medication on people first", "每种药都先在人身上测试"],
          ],
          [
            "The principle has three parts: replace animals where possible, reduce their number, and improve experiments to cause less suffering.",
            "这一原则有三部分：尽可能替代动物，减少数量，改进实验以减少痛苦。",
          ],
        ],
        [
          ["What did the United States change in 2022?", "美国在 2022 年做了什么改变？"],
          ["Medications no longer always have to be tried on animals", "药物不再总是必须在动物身上试验"],
          [
            ["All experiments on animals were banned in every state", "所有州都禁止了动物实验"],
            ["Computers were made to replace all trials on people", "用计算机取代所有人体试验"],
          ],
          [
            'New medications "no longer have to be tried on animals if other methods can demonstrate that they are safe."',
            "如果其他方法能证明安全，新药不再必须在动物身上试验。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-burnout-at-work",
      title: ["Burnout at Work", "工作倦怠"],
      body: `Maya was twenty-nine and, by any measure, had done very well. She worked for a large advertising company, earned a high salary and had been promoted two times in three years. She also worked twelve hours a day, answered emails at midnight and had not taken a holiday in eighteen months. One Monday morning, she sat in her car outside her office and found that she could not make herself get out. "I wasn't sad, exactly," she says. "I just felt empty. I couldn't care about anything."

Maya was suffering from burnout. The word was first used in 1974 by an American doctor, Herbert Freudenberger, to describe the condition of the volunteers at a clinic where he worked, and his own condition, too. In 2019, the World Health Organization recognized burnout as a problem caused by chronic stress at work that has not been managed well.

The World Health Organization describes three signs of burnout. The first is feeling tired all the time, in a way that a weekend of rest does not cure. The second is distance from your job, often in the form of negative feelings about work and colleagues. The third is a feeling that one is no longer achieving anything.

Burnout is not the same as depression, although a person can suffer from both. Its causes lie mainly in the conditions of work, not in the person. Experts have identified a number of things that increase the risk: too heavy a workload, a lack of control over your work, small rewards, conflict with colleagues and a feeling that the company is not fair. People in caring jobs, such as nurses, teachers and social workers, are especially vulnerable.

For many years, the common advice was to cope alone, by exercising, sleeping more or doing yoga. These things can help, but experts increasingly argue that they are not enough. Telling a nurse who is completely worn out to do yoga, while she still has to care for two times as many patients as she should, will not solve the problem. Real answers, they say, require employers to change the conditions that cause burnout: a reasonable workload, reasonable hours and managers who listen.

Maya took three months off work and saw a therapist, who helped her understand why she had found it so hard to say no. When she returned, she negotiated a shorter week and stopped checking her emails after seven in the evening. "The work didn't change," she says. "What changed was that I stopped believing I had to do all of it. If I'd understood that earlier, I could have avoided a lot of pain."`,
      grammar: ["past-modals"],
      names: ["Maya", "Herbert", "Freudenberger", "World", "Health", "Organization", "American"],
      questions: [
        [
          ["Which of these is one of the three signs of burnout?", "下面哪一项是倦怠的三个迹象之一？"],
          ["Negative feelings about work and colleagues", "对工作和同事的负面情绪"],
          [
            ["Sadness after the death of a friend", "朋友去世后的悲伤"],
            ["Being promoted too quickly", "升职太快"],
          ],
          [
            "The three signs are tiredness that rest does not cure, distance from your job with negative feelings, and a feeling of achieving nothing.",
            "三个迹象是休息也无法消除的疲惫、对工作的疏离和负面情绪，以及一事无成的感觉。",
          ],
        ],
        [
          ["Where do the causes of burnout mainly lie?", "倦怠的原因主要在哪里？"],
          ["In the conditions of work", "在工作条件中"],
          [
            ["In the personality of the worker", "在员工的性格中"],
            ["In a lack of exercise and sleep", "在缺乏运动和睡眠中"],
          ],
          ['"Its causes lie mainly in the conditions of work, not in the person."', "倦怠的原因主要在于工作条件，而不在于个人。"],
        ],
        [
          ["What does Maya say changed after she returned to work?", "玛雅说她回去工作后什么改变了？"],
          ["She stopped believing she had to do all the work", "她不再认为所有工作都得自己做"],
          [
            ["Her company gave her much less work", "公司给她的工作少了很多"],
            ["She moved to a different job", "她换了一份工作"],
          ],
          [
            '"The work didn\'t change... What changed was that I stopped believing I had to do all of it."',
            "工作本身没变，变的是她不再认为所有事都得自己做。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-long-road-to-a-new-medicine",
      title: ["The Long Road to a New Medicine", "新药的漫长之路"],
      body: `When a new medicine appears on a pharmacy shelf, it is easy to forget the enormous effort that lies behind it. On average, developing a new drug takes between ten and fifteen years and costs well over a billion dollars. Most attempts fail. Of every ten thousand chemical compounds that scientists investigate in the early stages, perhaps one will eventually be approved for use in patients.

The process usually begins in the laboratory. Researchers identify a target, such as a protein that plays a role in a disease, and then search for molecules that might affect it. Today, computers can screen millions of possible compounds, predicting which ones are most likely to work. The most promising candidates are tried on cells and then on animals, to see whether they work and, just as important, whether they are safe.

Only then can trials in humans begin, in a series of clinical trials. In the first phase, a small group of healthy volunteers receive the drug, mainly to check for side effects and to find a safe dose. In the second phase, it is given to a few hundred patients who have the disease, to see whether it actually helps. The third phase involves thousands of patients, often in several countries. Many of these trials are "randomised" and "blind": patients are divided by chance into groups, some receiving the new drug and others an existing treatment or a placebo, and neither they nor their doctors know which they are getting. This design prevents expectations from influencing the results.

If the evidence is convincing, the company applies to a regulator, a government agency that examines all the data before deciding whether the drug may be sold. Even after approval, monitoring continues, because some rare side effects only become visible when millions of people take a medicine.

This slow, expensive system is often criticised. Patients with serious illnesses argue that they cannot wait a decade for new treatments, and high development costs contribute to high prices. During the COVID-19 pandemic, however, vaccines were developed in less than a year. This was possible not because steps were skipped, but because governments provided enormous funding, trials ran at the same time instead of one after another, and regulators reviewed the data as it arrived. Many experts hope that some of these lessons can make the road to future medicines a little shorter, without making it less safe.`,
      names: ["COVID"],
      glossed: ["pharmacy", "compounds", "molecules", "randomised", "placebo", "regulator", "regulators"],
      questions: [
        [
          ["Roughly how many of ten thousand compounds are eventually approved?", "一万种化合物中大约有多少最终获批？"],
          ["Perhaps one", "也许一种"],
          [
            ["About a hundred", "大约一百种"],
            ["About half of them", "大约一半"],
          ],
          [
            '"Of every ten thousand chemical compounds ... perhaps one will eventually be approved for use in patients."',
            "每一万种化合物中，也许只有一种最终获批用于病人。",
          ],
        ],
        [
          ["Why do doctors and patients not know who is getting the new drug?", "为什么医生和病人都不知道谁在用新药？"],
          ["So that expectations do not influence the results", "避免预期影响结果"],
          [
            ["Because the drug has no name yet", "因为药还没有名字"],
            ["Because the company wants to keep it secret", "因为公司想保密"],
          ],
          ['"This design prevents expectations from influencing the results."', "这种设计防止预期影响结果。"],
        ],
        [
          ["How were COVID-19 vaccines developed so quickly?", "新冠疫苗为什么研发得这么快？"],
          ["Large funding, trials in parallel and fast reviews of data", "大量资金、并行试验和快速审查数据"],
          [
            ["Some safety steps were skipped", "跳过了一些安全步骤"],
            ["They were tested only on animals", "只在动物身上做了试验"],
          ],
          [
            '"This was possible not because steps were skipped, but because governments provided enormous funding, trials ran in parallel ... and regulators reviewed the data as it arrived."',
            "这并非因为跳过了步骤，而是因为政府提供了巨额资金、试验并行开展、监管机构随到随审。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-world-inside-us",
      title: ["The World Inside Us", "我们体内的世界"],
      body: `Your body contains roughly as many bacterial cells as human ones. Most of them live in your gut, where millions of millions of microbes belonging to hundreds of different species form a complex community known as the gut microbiome. For most of medical history, these organisms were either ignored or regarded as enemies. Today, they are one of the most exciting areas of research in medicine.

We have always known that some bacteria cause disease. What has become clear more recently is that many others are essential to health. Gut microbes help us digest food that our own bodies cannot break down, such as certain kinds of fibre, and in the process they produce substances that feed the cells of the gut wall and help to control inflammation. They make some vitamins. They also appear to train the immune system, teaching it to tell the difference between real threats and harmless substances.

Researchers have found links between the microbiome and a wide range of conditions, including obesity, allergies and even depression. In one famous series of experiments, mice raised in completely sterile conditions, with no microbes at all, were given gut bacteria from either thin or obese humans. The mice that received bacteria from obese people gained more fat, even though they ate the same food. Other studies suggest that gut microbes can send signals to the brain through nerves and chemicals, which has led to the idea of a "gut–brain axis".

It is important to be cautious, however. Many of these results come from studies of mice, and in humans it is often not clear whether changes in the microbiome cause disease or are simply a result of it. People with depression, for example, often eat in a different way and take medicines, both of which affect their gut bacteria.

What is better established is that our modern lifestyle seems to reduce the variety of our microbes. People in traditional rural communities usually have far more diverse gut bacteria than people in industrial cities. Possible reasons include diets low in fibre and high in factory food, the widespread use of antibiotics, and births by caesarean section, which take away from babies the bacteria they would usually receive from their mothers.

For now, the advice from most scientists is simple. Eat a wide variety of plants, including vegetables, fruit, beans and whole grains, which provide the fibre that helpful bacteria need. Fermented foods such as yoghurt may also help. Avoid antibiotics unless they are really necessary. And be sceptical of expensive products that promise to transform your health by changing your microbiome; the science is promising, but it is still young.`,
      glossed: [
        "bacterial",
        "microbes",
        "microbiome",
        "organisms",
        "fibre",
        "inflammation",
        "obesity",
        "obese",
        "sterile",
        "axis",
        "caesarean",
        "fermented",
        "yoghurt",
        "gut",
      ],
      questions: [
        [
          ["How do gut microbes help the immune system?", "肠道微生物怎样帮助免疫系统？"],
          ["They teach it to tell real threats from harmless things", "它们教它区分真正的威胁和无害的物质"],
          [
            ["They kill all the bacteria that enter the body", "它们杀死进入身体的所有细菌"],
            ["They replace the immune system completely", "它们完全取代免疫系统"],
          ],
          [
            '"They also appear to train the immune system, teaching it to tell the difference between real threats and harmless substances."',
            "它们似乎还训练免疫系统，教它区分真正的威胁和无害物质。",
          ],
        ],
        [
          ["What happened to mice given bacteria from obese people?", "被移植了肥胖者细菌的老鼠怎样了？"],
          ["They gained more fat on the same food", "吃同样的食物却长了更多脂肪"],
          [
            ["They became thinner than the other mice", "它们比其他老鼠更瘦"],
            ["They stopped eating completely", "它们完全不吃东西了"],
          ],
          [
            '"The mice that received bacteria from obese people gained more fat, even though they ate the same food."',
            "接受肥胖者细菌的老鼠虽然吃同样的食物，却长了更多脂肪。",
          ],
        ],
        [
          ["Why does the writer say we should be cautious?", "作者为什么说我们应该谨慎？"],
          ["Many findings come from mice, and causes are often unclear in humans", "许多发现来自老鼠，在人身上因果往往不清楚"],
          [
            ["Gut bacteria are always dangerous", "肠道细菌总是危险的"],
            ["Scientists have stopped studying the microbiome", "科学家已经不研究微生物组了"],
          ],
          [
            '"Many of these results come from studies of mice, and in humans it is often not clear whether changes in the microbiome cause disease."',
            "许多发现来自老鼠研究，在人身上往往不清楚微生物组的变化是否导致疾病。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-fight-against-malaria",
      title: ["The Long Fight Against Malaria", "与疟疾的长期斗争"],
      body: `For most of human history, malaria has been one of the most dangerous diseases on Earth. Even today, it makes around two hundred and fifty million people ill each year and kills more than six hundred thousand, most of them children under five in Africa. Yet the story of malaria is also one of remarkable progress, and China has played a central part in it.

Malaria is caused by a tiny parasite that is spread by mosquitoes. When a mosquito carrying the parasite bites a person, the parasites enter the blood, travel to the liver, increase in number and then attack red blood cells. The result is waves of high fever, shaking and feeling weak.

For centuries, the main treatment came from the bark of the cinchona tree in South America, which contains quinine. Later, synthetic drugs such as chloroquine were developed. But by about 1960, the parasite had evolved resistance to these medicines in many regions, and the search for new treatments became urgent.

In 1969, during a period of great difficulty in China, a young scientist called Tu Youyou was given the task of leading a secret research project to find a new drug. Her team examined more than two thousand traditional Chinese remedies. One of them, sweet wormwood, had been described in a medical text written more than sixteen hundred years earlier, which recommended putting it in cold water. Tu realised that the usual method of extraction, using heat, might be destroying the active substance. Using a method at a low temperature, her team produced an extract that removed the parasite in animals. Tu was among the first people to test it on herself. The drug that came from this work, artemisinin, is now the basis of the malaria treatments used most often in the world. In 2015, Tu became the first Chinese woman to receive a Nobel Prize in science.

Other tools have also made a difference. Bed nets treated with insecticide, which protect people while they sleep, are estimated to have prevented hundreds of millions of cases. China itself, which recorded around thirty million cases a year before 1950, was declared free of malaria by the World Health Organisation in 2021. More recently, the first malaria vaccines have been approved, and they are being introduced in several African countries.

The fight is far from over. Parasites in parts of Asia and Africa are showing signs of resistance to artemisinin, and mosquitoes are becoming resistant to insecticides. Climate change may allow mosquitoes to spread to new areas. But the history of malaria shows how science, traditional knowledge and public health can work together to save millions of lives.`,
      names: [
        "Africa",
        "China",
        "South",
        "America",
        "Tu",
        "Youyou",
        "Nobel",
        "Prize",
        "World",
        "Health",
        "Organisation",
        "African",
        "Asia",
      ],
      glossed: [
        "malaria",
        "parasite",
        "parasites",
        "mosquitoes",
        "mosquito",
        "cinchona",
        "quinine",
        "synthetic",
        "chloroquine",
        "resistance",
        "resistant",
        "remedies",
        "wormwood",
        "extraction",
        "extract",
        "artemisinin",
        "insecticide",
        "insecticides",
      ],
      questions: [
        [
          ["How is malaria spread?", "疟疾是怎样传播的？"],
          ["By mosquitoes that carry a parasite", "通过携带寄生虫的蚊子"],
          [
            ["By drinking dirty water", "通过喝脏水"],
            ["By touching someone who is ill", "通过接触病人"],
          ],
          ['"Malaria is caused by a tiny parasite that is spread by mosquitoes."', "疟疾由一种通过蚊子传播的微小寄生虫引起。"],
        ],
        [
          ["What did Tu Youyou realise about the usual method of extraction?", "屠呦呦对常用的提取方法有什么认识？"],
          ["The heat might be destroying the active substance", "加热可能破坏了有效成分"],
          [
            ["It was too slow to be useful", "它太慢了，没有用"],
            ["It needed more sweet wormwood", "它需要更多的青蒿"],
          ],
          [
            '"Tu realised that the usual method of extraction, using heat, might be destroying the active substance."',
            "屠呦呦意识到，常用的加热提取法可能破坏了有效成分。",
          ],
        ],
        [
          ["What new problem threatens the fight against malaria?", "什么新问题威胁着抗疟斗争？"],
          ["Parasites and mosquitoes are becoming resistant", "寄生虫和蚊子正在产生抗药性"],
          [
            ["Bed nets are no longer made", "不再生产蚊帐了"],
            ["Doctors have stopped using artemisinin", "医生不再使用青蒿素了"],
          ],
          [
            '"Parasites in parts of Asia and Africa are showing signs of resistance to artemisinin, and mosquitoes are becoming resistant to insecticides."',
            "亚洲和非洲部分地区的寄生虫出现了对青蒿素的抗药性，蚊子也对杀虫剂产生了抗性。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-how-vaccines-teach-the-body",
      title: ["How vaccines teach the body", "疫苗如何训练身体"],
      body: `In 1796, an English doctor called Edward Jenner took material from a cowpox sore on the hand of a milkmaid and scratched it into the arm of a boy of eight. A few weeks later, he exposed the boy to smallpox, a disease that killed around a third of those it infected. The boy did not become ill. Jenner had shown that a mild infection could protect against a dangerous one, and the word "vaccine" comes from vacca, the Latin word for cow. Less than two hundred years later, in 1980, smallpox became the first human disease to be completely removed from the planet.

To understand how vaccines work, we need to understand the immune system. When a virus or bacterium enters the body, the immune system recognises it as foreign by the shape of molecules on its surface, called antigens. It then produces antibodies and special cells that attack the invader. But after it is over, the body keeps "memory cells" that recognise the same invader. If it returns, the immune system can respond within days, often before the person even feels ill.

A vaccine gives the immune system the chance to learn without the danger of the real disease. Some vaccines contain a weak form of the virus, which can grow only a little. Others contain a killed virus, or just one piece of it, such as a protein from its surface. The newest type, mRNA vaccines, which were first used by millions of people during the COVID-19 pandemic, give the body instructions to make one harmless protein itself. In each case, the immune system learns what the enemy looks like and is ready if it ever meets it.

Vaccines protect not only the people who receive them but also those around them. When enough people in a community are immune, a disease cannot spread easily, which protects babies too young to be vaccinated and people whose immune systems are weak. This is known as herd immunity. The share needed depends on how infectious the disease is; for measles, one of the most infectious, around ninety-five percent of people need to be immune.

Vaccines can have side effects, usually mild, such as a sore arm or a slight fever. Serious reactions are rare, and vaccines are tried on many thousands of volunteers before they are approved and watched carefully afterwards. The World Health Organisation estimates that vaccines prevent several million deaths every year.

Some diseases remain difficult: flu viruses change so fast that a new vaccine is needed every year. But the principle that Jenner discovered more than two centuries ago remains one of the most important ideas in medicine.`,
      names: ["English", "Edward", "Jenner", "Latin", "COVID-19", "World", "Health", "Organisation", "HIV"],
      glossed: [
        "covid",
        "vacca",
        "vaccine",
        "vaccines",
        "vaccinated",
        "cowpox",
        "milkmaid",
        "smallpox",
        "infection",
        "infected",
        "immune",
        "immunity",
        "virus",
        "viruses",
        "bacterium",
        "molecules",
        "antigens",
        "antibodies",
        "invader",
        "mRNA",
        "pandemic",
        "herd",
        "measles",
        "infectious",
        "flu",
      ],
      questions: [
        [
          ["What did Jenner show with the boy?", "詹纳通过那个男孩证明了什么？"],
          ["A mild infection could protect against a dangerous one", "轻微的感染可以预防致命的感染"],
          [
            ["Cows could catch smallpox from people", "牛会被人传染天花"],
            ["Smallpox could be cured with milk", "天花可以用牛奶治好"],
          ],
          ['"Jenner had shown that a mild infection could protect against a dangerous one."', "詹纳证明了轻微的感染可以预防致命的感染。"],
        ],
        [
          ["What do memory cells do?", "记忆细胞有什么作用？"],
          ["They help the body respond quickly if the same invader returns", "同样的入侵者再来时，帮助身体快速反应"],
          [
            ["They help people remember facts", "它们帮助人记住知识"],
            ["They make the first infection last longer", "它们让第一次感染持续更久"],
          ],
          [
            '"If it returns, the immune system can respond within days, often before the person even feels ill."',
            "如果它再来，免疫系统几天内就能反应，人往往还没感到不适。",
          ],
        ],
        [
          ["How does herd immunity protect babies?", "群体免疫怎样保护婴儿？"],
          ["When enough people are immune, the disease cannot spread easily", "足够多的人有免疫力时，疾病不易传播"],
          [
            ["Babies receive more vaccines than adults", "婴儿比成人接种更多疫苗"],
            ["Babies cannot catch any diseases", "婴儿不会得任何病"],
          ],
          [
            '"When enough people in a community are immune, a disease cannot spread easily, which protects babies too young to be vaccinated."',
            "社区里足够多的人有免疫力时，疾病就不易传播，从而保护还太小不能接种的婴儿。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-why-allergies-are-rising",
      title: ["Why allergies are rising", "过敏为什么越来越多"],
      body: `In many countries, allergies have become far more common over the past fifty years. Hay fever, asthma, eczema and food allergies, once relatively rare, now affect a large share of children in wealthy countries. In the United Kingdom, for example, hospital admissions for severe allergic reactions have risen several times since about 1990. Doctors and scientists are still trying to understand why.

An allergy is a mistake by the immune system. Its normal job is to defend the body against harmful things such as bacteria and viruses. In people with allergies, it reacts strongly to substances that are harmless, such as pollen, dust, cat hair or peanuts. The body produces antibodies against the substance, and the next time it appears, cells release chemicals such as histamine, causing sneezing, itching, swelling or, in the most serious cases, a dangerous reaction affecting the whole body called anaphylaxis.

One of the most influential explanations is the "hygiene hypothesis", proposed in 1989 by a British doctor, David Strachan. He noticed that children with many older brothers and sisters were less likely to have hay fever. He suggested that early infections, passed between children in large families, might train the immune system and protect against allergies. Modern families are smaller, homes are cleaner and children spend more time inside, so their immune systems may not receive this training.

Later research has refined the idea. Scientists now think that what matters is not infections themselves but contact with a wide variety of "old friends": the harmless bacteria in soil, animals, food and other people. Children who grow up on traditional farms, surrounded by animals, have very low rates of asthma and allergies. Studies comparing similar communities in Finland and Russia, where living conditions differ, have found far more allergies on the Finnish side.

Food allergies have produced an unexpected discovery. For years, parents of babies at risk were advised to avoid giving them peanuts. But a major study published in 2015 found the opposite: babies who were given peanut products regularly from an early age were around eighty percent less likely to develop a peanut allergy. The body, it seems, learns to accept foods that it meets early through the gut, but may react against foods that it first meets through damaged skin.

There is still no single explanation, and other factors, including air pollution and vitamin D, are being studied. Treatments are improving, including therapies that slowly train the immune system to accept an allergen. But the rise of allergies is a reminder that the modern way of life, for all its benefits, may have changed our bodies in unexpected ways.`,
      names: ["United", "Kingdom", "British", "David", "Strachan", "Finland", "Russia", "Finnish"],
      glossed: [
        "d",
        "allergies",
        "allergy",
        "allergic",
        "allergen",
        "asthma",
        "eczema",
        "hay",
        "fever",
        "admissions",
        "immune",
        "bacteria",
        "viruses",
        "pollen",
        "peanuts",
        "peanut",
        "antibodies",
        "histamine",
        "sneezing",
        "itching",
        "swelling",
        "anaphylaxis",
        "hygiene",
        "hypothesis",
        "infections",
        "refined",
        "gut",
        "antibiotics",
        "vitamin",
        "therapies",
      ],
      questions: [
        [
          ["What is an allergy?", "什么是过敏？"],
          ["The immune system reacting strongly to something harmless", "免疫系统对无害的东西反应强烈"],
          [
            ["An infection caused by bacteria", "细菌引起的感染"],
            ["A disease caused by eating too much", "吃太多引起的疾病"],
          ],
          [
            '"In people with allergies, it reacts strongly to substances that are harmless."',
            "对过敏的人来说，免疫系统会对无害的物质产生强烈反应。",
          ],
        ],
        [
          ["What did David Strachan notice?", "戴维·斯特罗恩注意到了什么？"],
          ["Children with many older brothers and sisters had less hay fever", "有许多哥哥姐姐的孩子较少得花粉热"],
          [
            ["Children in cities had fewer allergies", "城市里的孩子过敏较少"],
            ["Only children never had allergies", "独生子女从不过敏"],
          ],
          [
            '"He noticed that children with many older brothers and sisters were less likely to have hay fever."',
            "他注意到，有很多哥哥姐姐的孩子较少得花粉热。",
          ],
        ],
        [
          ["What did the 2015 study find about peanuts?", "2015 年的研究对花生有什么发现？"],
          ["Babies given peanut products early were much less likely to develop an allergy", "早吃花生制品的婴儿得过敏的可能性小得多"],
          [
            ["Babies should never eat peanuts", "婴儿绝不应该吃花生"],
            ["Peanuts cause asthma in all children", "花生会让所有孩子得哮喘"],
          ],
          [
            '"Babies who were given peanut products regularly from an early age were around eighty percent less likely to develop a peanut allergy."',
            "从小经常吃花生制品的婴儿，得花生过敏的可能性低约百分之八十。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-discovery-of-insulin",
      title: ["The discovery of insulin", "胰岛素的发现"],
      body: `A hundred years ago, a diagnosis of type 1 diabetes was a death sentence, especially for children. Patients lost weight rapidly, felt thirsty all the time and, within months or a few years, fell into a coma and died. The only treatment was a strict starvation diet, which could extend life a little but left patients weak and thin. Then, in the winter of 1922, a boy of fourteen called Leonard Thompson, close to death in a hospital in Toronto, became the first person to receive an injection of insulin. Within days, he began to recover.

Diabetes had been known since ancient times. Doctors in ancient India and China noticed that the urine of some patients tasted sweet and attracted ants. By the late nineteenth century, scientists had discovered that removing the pancreas from a dog caused diabetes, which suggested that the pancreas produced something that controlled sugar in the blood. But all attempts to extract this substance had failed.

In 1921, a young Canadian surgeon, Frederick Banting, persuaded John Macleod, a professor at the University of Toronto, to give him laboratory space for the summer. With a medical student, Charles Best, Banting began experiments on dogs. But they managed to produce an extract that brought down blood sugar in diabetic dogs. A chemist, James Collip, then found a way to purify the extract so that it was safe enough for humans. This improved extract saved Leonard Thompson.

News of the discovery spread quickly. Doctors described scenes in which children in comas woke up after receiving insulin. The University of Toronto worked with a drug company to produce insulin in large amounts. Banting and Macleod received the Nobel Prize in 1923, only two years after the first experiments, and shared their prize money with Best and Collip. The researchers sold the patent to the university for one dollar each, believing that a discovery so important should be available to everyone.

Insulin did not cure diabetes, but it turned it into a condition that people could live with. Over the following century, insulin from animals was replaced by human insulin produced by genetically modified bacteria. Chinese scientists made an important contribution in 1965, when they became the first to create insulin completely in the laboratory.

Yet the story has a worrying modern chapter. In some countries, particularly the United States, the price of insulin rose fast in the early twenty-first century, and some patients had to ration their doses, sometimes with fatal results. The hope of the people who discovered it, that insulin should be available to all who need it, has not yet been completely achieved.`,
      names: [
        "Leonard",
        "Thompson",
        "Toronto",
        "India",
        "China",
        "Canadian",
        "Frederick",
        "Banting",
        "John",
        "Macleod",
        "University",
        "Charles",
        "Best",
        "James",
        "Collip",
        "Nobel",
        "Prize",
        "Chinese",
        "United",
        "States",
      ],
      glossed: [
        "diagnosis",
        "diabetes",
        "diabetic",
        "coma",
        "comas",
        "starvation",
        "insulin",
        "injection",
        "urine",
        "pancreas",
        "extract",
        "purify",
        "patent",
        "genetically",
        "modified",
        "bacteria",
        "pumps",
        "sensors",
        "ration",
        "doses",
        "fatal",
      ],
      questions: [
        [
          ["How was diabetes treated before insulin?", "胰岛素出现之前糖尿病怎样治疗？"],
          ["With a strict diet that gave patients very little food", "用一种几乎不给病人吃东西的严格饮食"],
          [
            ["With an injection of sugar", "注射糖"],
            ["By removing the pancreas", "切除胰腺"],
          ],
          [
            '"The only treatment was a strict starvation diet, which could extend life a little but left patients weak and thin."',
            "唯一的治疗是严格的饥饿饮食，能稍微延长生命，却让病人虚弱消瘦。",
          ],
        ],
        [
          ["What did James Collip do?", "詹姆斯·科利普做了什么？"],
          ["He made the extract pure enough to be safe for humans", "他提纯了提取物，使其对人足够安全"],
          [
            ["He gave Banting laboratory space", "他给了班廷实验室"],
            ["He was the first patient to receive insulin", "他是第一个接受胰岛素的病人"],
          ],
          [
            '"A chemist, James Collip, then found a way to purify the extract so that it was safe enough for humans."',
            "化学家詹姆斯·科利普找到了提纯提取物的方法，使其对人足够安全。",
          ],
        ],
        [
          ["Why did the researchers sell the patent for one dollar?", "研究人员为什么以一美元出售专利？"],
          ["They believed the discovery should be available to everyone", "他们认为这个发现应该人人可用"],
          [
            ["Nobody else wanted to buy it", "没有别人想买"],
            ["The university forced them to", "大学强迫他们这样做"],
          ],
          ['"Believing that a discovery so important should be available to everyone."', "他们认为如此重要的发现应该人人都能用上。"],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-end-of-pain-in-surgery",
      title: ["The end of pain in surgery", "手术不再疼痛"],
      body: `Before the middle of the nineteenth century, surgery was a terrible experience. Patients were completely awake as surgeons cut into them. Some were given alcohol or opium, but these did little to stop the pain. Speed was the most important skill: a famous London surgeon, Robert Liston, could remove a leg in less than three minutes. Many patients chose to die rather than face the knife, and surgery was used only when there was no other choice.

That changed on 16 October 1846, in a room at the Massachusetts General Hospital in Boston. A dentist called William Morton held a glass container to the mouth of a patient, Edward Abbott, who breathed in a gas called ether. Abbott fell into a deep sleep, and a surgeon removed a tumour from his neck. When Abbott woke up, he said that he had felt no pain. The surgeon turned to the doctors watching and said, "Gentlemen, this is no humbug." The room where it happened is still known as the Ether Dome.

News spread quickly. Within months, ether was being used in hospitals across Europe. In 1847, a Scottish doctor, James Simpson, began using another substance, chloroform, which was easier to use, and in 1853 Queen Victoria accepted chloroform during the birth of her eighth child. Her approval helped persuade many people that anaesthesia was safe and proper, even in childbirth.

Others had made similar discoveries. An American doctor, Crawford Long, had used ether in operations several years earlier but had not published his results. Centuries before, the Chinese surgeon Hua Tuo was said to have used a medicine mixed into wine to put patients to sleep, although its recipe has been lost.

Anaesthesia transformed medicine. Surgeons could now work slowly and carefully, which allowed far more complex operations on the abdomen, chest and, eventually, the brain and heart. But early anaesthesia was dangerous. It was difficult to control the dose, and some patients never woke up. Another problem remained: infection. Many patients survived the operation only to die of infection afterwards, until the work of Joseph Lister around 1867 introduced antiseptic methods.

Modern anaesthesia is very different. Anaesthetists use a mix of drugs to make patients unconscious, prevent pain and relax the muscles, while machines monitor breathing, heart rate and oxygen levels. Deaths caused by anaesthesia, once common, are now extremely rare in wealthy countries, although access to safe anaesthesia remains limited in many poorer parts of the world.

Today, more than three hundred million operations are performed every year. Almost none of them would be possible without the discovery made in that room in Boston.`,
      names: [
        "London",
        "Robert",
        "Liston",
        "Massachusetts",
        "General",
        "Hospital",
        "Boston",
        "William",
        "Morton",
        "Edward",
        "Abbott",
        "Ether",
        "Dome",
        "Europe",
        "Scottish",
        "James",
        "Simpson",
        "Queen",
        "Victoria",
        "American",
        "Crawford",
        "Long",
        "Chinese",
        "Hua",
        "Tuo",
        "Joseph",
        "Lister",
      ],
      glossed: [
        "surgery",
        "opium",
        "dentist",
        "ether",
        "tumour",
        "humbug",
        "chloroform",
        "anaesthesia",
        "anaesthetics",
        "anaesthetists",
        "childbirth",
        "abdomen",
        "dose",
        "infection",
        "antiseptic",
        "unconscious",
        "monitor",
        "numb",
        "procedures",
      ],
      questions: [
        [
          ["What was the most important skill of surgeons before anaesthesia?", "麻醉出现之前，外科医生最看重的技能是什么？"],
          ["Speed", "速度"],
          [
            ["Gentle hands", "温柔的手"],
            ["Talking to patients", "和病人交谈"],
          ],
          ['"Speed was the most important skill."', "速度是最受重视的技能。"],
        ],
        [
          ["How did Queen Victoria help anaesthesia?", "维多利亚女王怎样帮助了麻醉的推广？"],
          ["She accepted chloroform during the birth of her child", "她在生孩子时接受了氯仿"],
          [
            ["She paid for the first operation", "她为第一次手术付了钱"],
            ["She invented chloroform", "她发明了氯仿"],
          ],
          [
            '"Queen Victoria accepted chloroform during the birth of her eighth child. Her approval helped persuade many people that anaesthesia was safe."',
            "维多利亚女王生第八个孩子时接受了氯仿，她的认可让许多人相信麻醉是安全的。",
          ],
        ],
        [
          ["What problem remained after anaesthesia was discovered?", "麻醉被发现后，还剩下什么问题？"],
          ["Many patients died of infection after operations", "许多病人术后死于感染"],
          [
            ["Surgeons became too slow", "外科医生变得太慢"],
            ["Patients could not sleep", "病人无法入睡"],
          ],
          ['"Many patients survived the operation only to die of infection afterwards."', "许多病人挺过了手术，却在术后死于感染。"],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-doctor-who-said-wash-your-hands",
      title: ['The doctor who said "wash your hands"', "让人洗手的医生"],
      body: `In 1846, the General Hospital in Vienna had two clinics where women gave birth. In the first, run by doctors and medical students, around one mother in ten died of a terrible fever after giving birth. In the second, run by midwives, the death rate was far lower. The difference was so well known that some women asked not to be admitted to the first clinic.

A young Hungarian doctor, Ignaz Semmelweis, was determined to find out why. He examined every difference between the two clinics and found nothing that explained it. Then, in 1847, a colleague died after his finger was cut by a knife while he was examining a dead body. His symptoms were the same as those of the mothers. Semmelweis realised that the doctors and students, who went straight from examining dead bodies to delivering babies, must be carrying something from the bodies to the women on their hands. The midwives did not examine dead bodies.

Semmelweis ordered everyone in his clinic to wash their hands in a solution of chlorine before examining patients. The effect was dramatic. Within months, the death rate in the first clinic fell to around one or two percent, similar to the second clinic.

You might expect Semmelweis to have been celebrated. Instead, his ideas were largely rejected. At the time, doctors did not know about germs; most believed that diseases were caused by bad air or by an imbalance in the body. The idea that doctors themselves were spreading disease was very offensive to many of them. Semmelweis also made his case badly. He published little for years, and when he did, he attacked his critics in anger. He lost his position in Vienna, returned to Hungary and, in 1865, died in a mental hospital, perhaps from an infection.

Only after his death did science catch up with him. Soon afterwards, the French scientist Louis Pasteur showed that microorganisms cause disease, and the British surgeon Joseph Lister introduced antiseptic methods in surgery. Semmelweis is now remembered as a pioneer, and the tendency to reject new evidence because it goes against established beliefs is sometimes called the "Semmelweis reflex".

Hand washing remains one of the simplest and best ways to prevent infection. Yet even today, studies in hospitals around the world find that health workers wash their hands far less often than they should. Infections caught in hospitals still affect millions of patients every year. The lesson of Semmelweis is not only about hygiene. It is also about how hard it can be for experts to accept that they themselves may be part of the problem.`,
      names: [
        "General",
        "Hospital",
        "Vienna",
        "Hungarian",
        "Ignaz",
        "Semmelweis",
        "Hungary",
        "French",
        "Louis",
        "Pasteur",
        "British",
        "Joseph",
        "Lister",
      ],
      glossed: [
        "clinics",
        "clinic",
        "midwives",
        "admitted",
        "wards",
        "symptoms",
        "delivering",
        "solution",
        "chlorine",
        "germs",
        "imbalance",
        "offensive",
        "mental",
        "infection",
        "infections",
        "microorganisms",
        "antiseptic",
        "pioneer",
        "reflex",
        "hygiene",
      ],
      questions: [
        [
          ["Why did more mothers die in the first clinic?", "为什么第一个产房死的母亲更多？"],
          ["Doctors carried something from dead bodies to the women on their hands", "医生手上把尸体上的东西带给了产妇"],
          [
            ["The midwives were not well trained", "助产士训练不足"],
            ["The women gave birth in the street", "产妇在街上分娩"],
          ],
          [
            '"The doctors and students, who went straight from examining dead bodies to delivering babies, must be carrying something from the bodies to the women on their hands."',
            "直接从检查尸体转去接生的医生和学生，一定是用手把尸体上的东西带给了产妇。",
          ],
        ],
        [
          ["What happened when Semmelweis made everyone wash their hands?", "塞麦尔维斯让所有人洗手后发生了什么？"],
          ["The death rate fell to around one or two percent", "死亡率降到百分之一二左右"],
          [
            ["More women died than before", "死的妇女比以前更多"],
            ["The second clinic closed", "第二个产房关闭了"],
          ],
          [
            '"Within months, the death rate in the first clinic fell to around one or two percent."',
            "几个月内，第一个产房的死亡率降到了百分之一到二左右。",
          ],
        ],
        [
          ['What is the "Semmelweis reflex"?', '什么是"塞麦尔维斯反射"？'],
          ["Rejecting new evidence that goes against established beliefs", "拒绝违背既有观念的新证据"],
          [
            ["Washing hands without thinking", "不假思索地洗手"],
            ["A disease caught in hospitals", "在医院感染的疾病"],
          ],
          [
            "\"The tendency to reject new evidence because it goes against established beliefs is sometimes called the 'Semmelweis reflex'.\"",
            '因为新证据违背既有观念就拒绝它的倾向，有时被称为"塞麦尔维斯反射"。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-why-there-is-no-cure-for-a-cold",
      title: ["Why there is no cure for a cold", "为什么感冒治不好"],
      body: `Scientists have sent people to the Moon, studied the human genome and developed vaccines against many deadly diseases. Yet there is still no cure for the common cold. Adults catch two or three colds a year on average, and young children catch even more. Why has such a familiar illness been so hard to defeat?

The main reason is that the "common cold" is not one disease. It is a collection of similar symptoms, a sore throat, a blocked or running nose, sneezing and feeling tired, caused by more than two hundred different viruses. The most common group, the rhinoviruses, alone contains more than one hundred and sixty types. Catching one type gives some protection against that type, but not against the others. A vaccine that works against one virus would leave people open to hundreds of others.

Viruses are also very different from bacteria. Antibiotics, which kill bacteria, have no effect on viruses at all. Doctors are often asked for antibiotics for colds, but giving them is of no use against the virus and contributes to the growing problem of bacteria becoming resistant to these important medicines. Most medicines sold for colds treat the symptoms rather than the cause: they may reduce a headache or clear a blocked nose for a while, but the body itself must defeat the virus.

Much of what we know about colds comes from a British research centre called the Common Cold Unit, which operated near Salisbury from 1946 to 1989. Volunteers spent ten days there, often in pairs, and were given drops containing cold viruses. Researchers then studied who caught colds and why. They found, among other things, that people under stress were more likely to become ill.

Some popular beliefs about colds are not supported by evidence. Getting cold or wet does not in itself cause a cold, although colds are more common in winter, perhaps because people spend more time inside together, close to one another. Large doses of vitamin C do not prevent colds for most people, although they may make them a little shorter.

What does help? Colds spread through droplets in the air and through hands that touch surfaces and then the nose or eyes. Washing hands regularly, avoiding touching the face and staying at home when ill all reduce the spread. Rest and drinking enough water help the body recover, and most colds disappear within a week to ten days.

Some scientists are trying new approaches, such as drugs that target parts of our own cells that the viruses need, rather than the viruses themselves. Until such efforts succeed, the old advice remains the best: wash your hands, rest, and be patient.`,
      names: ["Moon", "C", "British", "Common", "Cold", "Unit", "Salisbury"],
      glossed: [
        "colds",
        "blocked",
        "genome",
        "vaccines",
        "vaccine",
        "deadly",
        "symptoms",
        "sneezing",
        "viruses",
        "virus",
        "rhinoviruses",
        "protection",
        "bacteria",
        "antibiotics",
        "contributes",
        "resistant",
        "doses",
        "vitamin",
        "zinc",
        "herbal",
        "droplets",
        "surfaces",
        "cells",
      ],
      questions: [
        [
          ["Why is it so hard to make a vaccine against the common cold?", "为什么很难研制感冒疫苗？"],
          ["More than two hundred different viruses cause colds", "引起感冒的病毒有两百多种"],
          [
            ["Colds are caused by bacteria", "感冒是细菌引起的"],
            ["Nobody has studied colds", "没人研究过感冒"],
          ],
          [
            '"A vaccine that works against one virus would leave people open to hundreds of others."',
            "针对一种病毒的疫苗，仍会让人暴露于其他数百种病毒之下。",
          ],
        ],
        [
          ["Why should doctors not give antibiotics for colds?", "为什么医生不应给感冒病人开抗生素？"],
          ["Antibiotics do not work on viruses and can make bacteria resistant", "抗生素对病毒无效，还会让细菌产生耐药性"],
          [
            ["Antibiotics make colds last longer", "抗生素让感冒持续更久"],
            ["Antibiotics are too expensive", "抗生素太贵"],
          ],
          ['"Antibiotics, which kill bacteria, have no effect on viruses at all."', "抗生素能杀死细菌，但对病毒完全无效。"],
        ],
        [
          ["What did the Common Cold Unit find about stress?", "普通感冒研究所关于压力有什么发现？"],
          ["People under stress were more likely to become ill", "处在压力下的人更容易生病"],
          [
            ["Stress prevents colds", "压力能预防感冒"],
            ["Stress has no effect on colds", "压力对感冒没有影响"],
          ],
          ['"People under stress were more likely to become ill."', "处在压力之下的人更容易生病。"],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-discovery-of-blood-groups",
      title: ["The discovery of blood groups", "血型的发现"],
      body: `Today, blood transfusions save millions of lives every year. They are used after accidents, during operations and in the treatment of cancer and many other conditions. But for centuries, attempts to transfer blood from one person to another often ended in death, and nobody knew why.

The first recorded transfusions took place in the seventeenth century. In 1667, a French doctor, Jean Denis, gave blood from a sheep to a young man, who survived. But later patients died, and the practice was banned in France. In the nineteenth century, a British doctor, James Blundell, used human blood to treat women who had lost a lot of blood while giving birth. However, many of his patients still died, and the results seemed impossible to predict.

The answer came in 1901 from an Austrian scientist, Karl Landsteiner. He mixed blood samples from himself and his colleagues and noticed that in some combinations, the red blood cells stuck together in groups, while in others they did not. He realised that there were different types of human blood. He identified the groups now known as A, B and O, and his colleagues soon found a fourth, AB. When blood of the wrong group is given, the immune system of the patient attacks the new cells, which can cause a severe and sometimes fatal reaction.

The discovery of Landsteiner made safe transfusions possible, although it took years before most doctors used it. In 1907, doctors in New York began checking blood before transfusions. During the First World War, methods were developed for keeping blood. The first blood bank in the United States opened in Chicago in 1937.

In 1940, Landsteiner and Alexander Wiener discovered another important factor, known as Rh, from experiments with rhesus monkeys. A person is either Rh positive or Rh negative. This explained many remaining transfusion reactions, and also a serious condition in which a mother and her unborn baby have incompatible blood.

Blood groups vary around the world. Group O is the most common overall. People with group O negative blood are often called "universal donors", because their red cells can be given to patients of any group in an emergency.

Despite the advances of modern medicine, there is still no complete artificial replacement for blood. Hospitals depend on volunteers who donate regularly. A single donation, which takes about ten minutes, can help several patients, because blood is separated into red cells, plasma and platelets, each used for different treatments. Many health services report that they need more donors, particularly young people and people from groups whose blood types are less common.`,
      names: [
        "French",
        "Jean",
        "Denis",
        "France",
        "British",
        "James",
        "Blundell",
        "Austrian",
        "Karl",
        "Landsteiner",
        "A",
        "B",
        "O",
        "AB",
        "New",
        "York",
        "First",
        "World",
        "War",
        "United",
        "States",
        "Chicago",
        "Nobel",
        "Prize",
        "Medicine",
        "Alexander",
        "Wiener",
        "Rh",
      ],
      glossed: [
        "replacement",
        "transfusions",
        "transfusion",
        "cancer",
        "transfer",
        "sheep",
        "samples",
        "combinations",
        "cells",
        "immune",
        "severe",
        "fatal",
        "rhesus",
        "monkeys",
        "positive",
        "negative",
        "unborn",
        "incompatible",
        "distributed",
        "universal",
        "donors",
        "donor",
        "advances",
        "artificial",
        "donate",
        "donation",
        "plasma",
        "platelets",
      ],
      questions: [
        [
          ["What did Landsteiner notice when he mixed blood samples?", "兰德施泰纳混合血样时注意到了什么？"],
          ["In some combinations, red blood cells stuck together", "某些组合中红细胞会粘在一起"],
          [
            ["All blood was exactly the same", "所有血液都完全一样"],
            ["Blood turned blue", "血液变成蓝色"],
          ],
          [
            '"In some combinations, the red blood cells stuck together in groups, while in others they did not."',
            "某些组合中红细胞会粘成团，另一些则不会。",
          ],
        ],
        [
          ["What happens when a patient is given blood of the wrong group?", "病人输了错误血型的血会怎样？"],
          ["The immune system attacks the new cells", "免疫系统会攻击新的血细胞"],
          [
            ["Nothing happens", "什么也不会发生"],
            ["The patient becomes group O", "病人会变成 O 型血"],
          ],
          [
            '"The immune system of the patient attacks the new cells, which can cause a severe and sometimes fatal reaction."',
            "病人的免疫系统会攻击新的血细胞，可能引起严重甚至致命的反应。",
          ],
        ],
        [
          ['Why are people with group O negative called "universal donors"?', '为什么 O 型 Rh 阴性血的人被称为"万能献血者"？'],
          ["Their red cells can be given to patients of any group", "他们的红细胞可以输给任何血型的病人"],
          [
            ["They can receive blood from anyone", "他们可以接受任何人的血"],
            ["They donate more often than others", "他们献血比别人勤"],
          ],
          ['"Their red cells can be given to patients of any group in an emergency."', "紧急情况下，他们的红细胞可以输给任何血型的病人。"],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-disease-we-defeated",
      title: ["The disease we defeated", "被我们战胜的疾病"],
      body: `For thousands of years, smallpox was one of the most dangerous diseases on Earth. It caused fever and a rash of painful blisters that covered the body. About three in ten people who caught the most common form died, and many survivors were left with deep scars or blind. In the twentieth century alone, smallpox killed an estimated three hundred million people. Today, it no longer exists in nature. It is the only human disease that has ever been completely eradicated.

People had long noticed that those who survived smallpox never caught it again. In China, India and parts of Africa, people used a method called variolation: material from a smallpox blister was put into a small cut in the skin or blown into the nose of a healthy person. This usually caused a mild illness that gave protection, although some people died.

The great advance came in 1796. An English country doctor, Edward Jenner, had heard that milkmaids who caught cowpox, a mild disease of cows, did not catch smallpox. He took material from a cowpox blister on the hand of a milkmaid, Sarah Nelmes, and put it into a cut on the arm of an eight year old boy, James Phipps. Weeks later, he exposed the boy to smallpox. The boy did not become ill. Jenner called his method "vaccination", from the Latin word for cow, and the word is still used for all vaccines today.

Vaccination spread quickly around the world, but smallpox remained common in many poorer countries. In 1967, the World Health Organization launched an intensive campaign to eradicate it, when the disease still affected millions of people a year. Vaccinating everyone in the world was impossible, so the campaign developed a clever strategy called "ring vaccination": health workers found every case quickly, isolated the patient and vaccinated everyone around them, creating a ring of protected people through which the virus could not spread. This worked because smallpox had clear symptoms and no animal hosts.

The last natural case of smallpox occurred in October 1977, in a hospital cook called Ali Maow Maalin in Somalia. In 1980, the World Health Organization declared that smallpox had been eradicated.

Small amounts of the virus are still kept in two high security laboratories, one in the United States and one in Russia, and there has been a long debate about whether they should be destroyed. The success against smallpox has encouraged efforts against other diseases. Polio has been reduced by more than ninety-nine percent, though it has not yet been eradicated. The story of smallpox shows what science, cooperation and persistence can achieve.`,
      names: [
        "Earth",
        "China",
        "India",
        "Africa",
        "Lady",
        "Mary",
        "Wortley",
        "Montagu",
        "Constantinople",
        "England",
        "English",
        "Edward",
        "Jenner",
        "Sarah",
        "Nelmes",
        "James",
        "Phipps",
        "Latin",
        "World",
        "Health",
        "Organization",
        "October",
        "Ali",
        "Maow",
        "Maalin",
        "Somalia",
        "United",
        "States",
        "Russia",
      ],
      glossed: [
        "painful",
        "campaign",
        "smallpox",
        "rash",
        "blisters",
        "blister",
        "survivors",
        "scars",
        "estimated",
        "eradicated",
        "eradicate",
        "variolation",
        "mild",
        "protection",
        "milkmaids",
        "milkmaid",
        "cowpox",
        "exposed",
        "vaccination",
        "vaccinating",
        "vaccinated",
        "vaccines",
        "launched",
        "intensive",
        "isolated",
        "virus",
        "symptoms",
        "hosts",
        "polio",
        "security",
        "laboratories",
        "cooperation",
        "persistence",
      ],
      questions: [
        [
          ["What did Jenner notice about milkmaids?", "詹纳注意到挤奶女工有什么特点？"],
          ["Those who caught cowpox did not catch smallpox", "得过牛痘的人不会得天花"],
          [
            ["They never caught any disease", "她们从不生病"],
            ["They often died of smallpox", "她们常死于天花"],
          ],
          [
            '"Milkmaids who caught cowpox, a mild disease of cows, did not catch smallpox."',
            "得过牛痘（一种牛的轻微疾病）的挤奶女工不会得天花。",
          ],
        ],
        [
          ['What is "ring vaccination"?', '什么是"环形接种"？'],
          ["Vaccinating everyone around each patient", "给每个病人周围的所有人接种"],
          [
            ["Vaccinating everyone in the world", "给世界上所有人接种"],
            ["Giving each patient a ring", "给每个病人一枚戒指"],
          ],
          [
            '"Health workers found every case quickly, isolated the patient and vaccinated everyone around them."',
            "卫生工作者迅速找到每个病例，隔离病人，并给其周围所有人接种。",
          ],
        ],
        [
          ["Why did ring vaccination work for smallpox?", "环形接种为什么对天花有效？"],
          ["It had clear symptoms and no animal hosts", "它症状明显，也没有动物宿主"],
          [
            ["It was not a dangerous disease", "它不是危险的疾病"],
            ["It only affected children", "它只影响儿童"],
          ],
          [
            '"This worked because smallpox had clear symptoms and no animal hosts."',
            "这一方法有效，是因为天花症状明显，而且没有动物宿主。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-map-that-stopped-cholera",
      title: ["The map that stopped cholera", "阻止霍乱的地图"],
      body: `In late August 1854, a terrible outbreak of cholera hit the Soho area of London. Within ten days, more than five hundred people living within a few streets of each other had died. Cholera causes severe diarrhoea, and without treatment, victims can die within hours from loss of water. At the time, nobody knew what caused it.

Most doctors believed in the "miasma" theory: that diseases such as cholera were spread by bad air, produced by rotting rubbish. This seemed reasonable, because cholera was most common in poor, dirty and smelly areas. But a London doctor called John Snow had a different idea. He had noticed that cholera affected the stomach and intestines first, not the lungs, and he suspected that it was spread through something people swallowed, most likely water.

When the Soho outbreak began, Snow investigated. He collected the addresses of people who had died and put them on a map of the area. The deaths were concentrated around a public water pump on Broad Street, from which local people collected their drinking water. Snow also looked carefully at cases that did not seem to fit. A nearby workhouse with hundreds of residents had very few deaths; it had its own well. Workers at a brewery on the same street were not affected; they drank beer provided by their employer. Meanwhile, a woman who lived several kilometres away died of cholera. She had liked the taste of the Broad Street water and had it delivered to her home.

Snow showed his evidence to local officials, and on 8 September they removed the handle of the pump so that it could no longer be used. The outbreak, which was already declining, came to an end. It was later discovered that the well had been dug near an old cesspit, into which the nappies of a sick baby had been washed.

Yet the ideas of Snow were not accepted during his life. He died in 1858. It was only later, after the work of scientists such as Louis Pasteur and Robert Koch, who identified the bacterium that causes cholera in 1883, that the germ theory of disease was accepted. London built a huge new sewage system over the next ten years, which ended cholera in the city.

Snow is now considered one of the founders of epidemiology, the study of how diseases spread in populations. His map remains a famous example of how careful collection of data can reveal the cause of a problem. Cholera itself still affects millions of people each year in places without clean water and sanitation.`,
      names: ["August", "Soho", "London", "John", "Snow", "Broad", "Street", "September", "Thames", "Louis", "Pasteur", "Robert", "Koch"],
      glossed: [
        "outbreak",
        "cholera",
        "severe",
        "diarrhoea",
        "victims",
        "miasma",
        "rotting",
        "rubbish",
        "smelly",
        "intestines",
        "lungs",
        "swallowed",
        "concentrated",
        "pump",
        "workhouse",
        "residents",
        "well",
        "brewery",
        "employer",
        "officials",
        "handle",
        "declining",
        "cesspit",
        "nappies",
        "households",
        "downstream",
        "sewage",
        "intake",
        "upstream",
        "bacterium",
        "germ",
        "founders",
        "epidemiology",
        "populations",
        "reveal",
        "sanitation",
      ],
      questions: [
        [
          ["What did most doctors believe caused cholera?", "大多数医生认为霍乱是由什么引起的？"],
          ["Bad air from rotting rubbish", "腐烂垃圾和污物产生的坏空气"],
          [
            ["Dirty water", "脏水"],
            ["Eating too much", "吃得太多"],
          ],
          [
            '"Diseases such as cholera were spread by bad air, produced by rotting rubbish."',
            "霍乱等疾病是由腐烂垃圾和污物产生的坏空气传播的。",
          ],
        ],
        [
          ["Why were the brewery workers not affected?", "为什么酿酒厂工人没有被感染？"],
          ["They drank beer provided by their employer", "他们喝雇主提供的啤酒"],
          [
            ["They lived far away", "他们住得很远"],
            ["They had been vaccinated", "他们打过疫苗"],
          ],
          [
            '"Workers at a brewery on the same street were not affected; they drank beer provided by their employer."',
            "同一条街上酿酒厂的工人没有被感染，他们喝的是雇主提供的啤酒。",
          ],
        ],
        [
          ["What did officials do after seeing Snow's evidence?", "官员看到斯诺的证据后做了什么？"],
          ["They removed the handle of the pump", "他们拆掉了水泵的把手"],
          [
            ["They closed the brewery", "他们关闭了酿酒厂"],
            ["They burned the houses", "他们烧掉了房子"],
          ],
          ['"They removed the handle of the pump so that it could no longer be used."', "他们拆掉了水泵把手，让它不能再用。"],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-rays-that-see-through-skin",
      title: ["The rays that see through skin", "能看穿皮肤的射线"],
      body: `On the evening of 8 November 1895, the German physicist Wilhelm Röntgen was working in his laboratory in Würzburg with a glass tube through which he passed an electric current. He had covered the tube with black card, so no light could escape. Yet he noticed that a screen coated with a special chemical, lying on a bench nearby, began to glow. Something invisible was coming from the tube and passing through the card.

Röntgen spent the next weeks investigating these mysterious rays. He found that they passed through paper, wood and even thin metal, but were stopped by thicker metal and by bone. Because he did not know what they were, he called them "X-rays", using the letter that stands for a value that is not known in mathematics. On 22 December, he asked his wife, Anna Bertha, to place her hand on a photographic plate and exposed it to the rays for several minutes. The image showed the bones of her hand and her wedding ring. On seeing it, she is reported to have said, "I have seen my death."

Röntgen published his discovery at the end of December, and the news spread around the world within weeks. Doctors understood at once how important it was. For the first time, they could see inside the living body without cutting it open. Within months, X-rays were being used to find broken bones and bullets in wounded soldiers. In 1901, Röntgen received the first Nobel Prize in Physics. He refused to patent his discovery, believing that it should benefit everyone.

The early enthusiasm had a dark side. Nobody understood that X-rays could damage living tissue. Shops used X-ray machines for entertainment, and, for several decades, some shoe shops used them to show customers how well new shoes fit. Many early researchers and technicians suffered severe burns, lost fingers or developed cancer from repeated exposure. Over time, scientists learned that the rays damage the cells of the body, and strict safety rules were introduced, including lead aprons, limits on exposure and the use of the lowest dose needed.

X-ray technology has developed a great deal since then. Around 1971, the British engineer Godfrey Hounsfield and the South African physicist Allan Cormack developed computed tomography, known as CT scanning, which combines many X-ray images taken from different angles to produce clear pictures of slices through the body. X-rays are also used to treat cancer, to check bags at airports and to study the structure of molecules.

Today, an X-ray is one of the most common medical tests in the world. The image that began with a glowing screen in a dark laboratory changed medicine forever.`,
      names: [
        "November",
        "German",
        "Wilhelm",
        "Röntgen",
        "Würzburg",
        "X-rays",
        "X-ray",
        "December",
        "Anna",
        "Bertha",
        "Nobel",
        "Prize",
        "Physics",
        "British",
        "Godfrey",
        "Hounsfield",
        "South",
        "African",
        "Allan",
        "Cormack",
        "CT",
        "Rosalind",
        "Franklin",
        "DNA",
      ],
      glossed: [
        "physicist",
        "laboratory",
        "tube",
        "current",
        "coated",
        "bench",
        "glow",
        "glowing",
        "invisible",
        "investigating",
        "mysterious",
        "rays",
        "mathematics",
        "photographic",
        "plate",
        "exposed",
        "bullets",
        "patent",
        "enthusiasm",
        "tissue",
        "decades",
        "technicians",
        "severe",
        "burns",
        "cancer",
        "exposure",
        "cells",
        "lead",
        "aprons",
        "dose",
        "computed",
        "tomography",
        "scanning",
        "angles",
        "slices",
        "molecules",
        "reveal",
        "structure",
      ],
      questions: [
        [
          ["What did Röntgen first notice?", "伦琴最初注意到了什么？"],
          ["A coated screen nearby began to glow", "附近一块涂了药剂的屏幕开始发光"],
          [
            ["The glass tube broke", "玻璃管碎了"],
            ["His hand became invisible", "他的手变得看不见了"],
          ],
          [
            '"A screen coated with a special chemical, lying on a bench nearby, began to glow."',
            "附近长凳上一块涂了特殊化学品的屏幕开始发光。",
          ],
        ],
        [
          ['Why did Röntgen call them "X-rays"?', '伦琴为什么把它们叫作"X 射线"？'],
          ["X stands for something not known", "X 代表未知的东西"],
          [
            ["They were shaped like an X", "它们的形状像 X"],
            ["It was the name of his wife", "那是他妻子的名字"],
          ],
          [
            "\"Because he did not know what they were, he called them 'X-rays', using the letter that stands for a value that is not known in mathematics.\"",
            '因为不知道它们是什么，他就用数学中代表未知数的字母称之为"X 射线"。',
          ],
        ],
        [
          ["What happened to many early X-ray researchers?", "许多早期研究 X 射线的人怎样了？"],
          ["They suffered burns, lost fingers or developed cancer", "他们被烧伤、失去手指或患上癌症"],
          [
            ["They all became rich", "他们都发了财"],
            ["They could see in the dark", "他们能在黑暗中看见东西"],
          ],
          [
            '"Many early researchers and technicians suffered severe burns, lost fingers or developed cancer from repeated exposure."',
            "许多早期研究人员和技术员因反复受照射而严重烧伤、失去手指或患上癌症。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-mould-that-saved-millions",
      title: ["The mould that saved millions", "拯救数百万人的霉菌"],
      body: `Before about 1940, a small cut or a sore throat could kill. Infections caused by bacteria, such as pneumonia, blood poisoning and infected wounds, were among the leading causes of death. Doctors had very few treatments that worked. The discovery of penicillin, the first great antibiotic, changed that, and it began with an accident.

In September 1928, the Scottish scientist Alexander Fleming returned to his laboratory at a hospital in London after a holiday. He had left a number of glass dishes in which he was growing bacteria. On one of them, he noticed that a mould had grown, and around the mould, the bacteria had died. Fleming identified the mould as a type of Penicillium and called the substance it produced penicillin. He showed that it killed many kinds of harmful bacteria without harming human cells.

But Fleming was not able to produce penicillin in large amounts or purify it, and for about ten years his discovery attracted little attention. The breakthrough came at Oxford University, where a team led by the Australian scientist Howard Florey and the German born chemist Ernst Chain began working on penicillin in 1938. With the help of Norman Heatley, who designed equipment to grow the mould and extract the drug, they produced enough to test it. In 1940, they showed that it protected mice from deadly infections. In 1941, they treated their first human patient, a policeman, Albert Alexander, who had a severe infection after a scratch on his face. He improved dramatically, but the supply ran out, and he died. It was clear that much larger amounts were needed.

During the Second World War, the need for penicillin to treat wounded soldiers became urgent. Scientists and companies in the United States developed methods to produce it on a large scale, using deep tanks for growing the mould. A strain of mould found on a melon in a market in Illinois proved particularly productive. By the time of the D Day landings in June 1944, there was enough penicillin to treat Allied soldiers. In 1945, Fleming, Florey and Chain shared the Nobel Prize in Medicine.

Penicillin and the antibiotics that followed transformed medicine. Infections that had been deadly became easy to cure.

Even in his Nobel lecture, however, Fleming warned that bacteria could become resistant if penicillin was used carelessly or in doses too small to kill them. His warning has come true. Today, antibiotic resistance is one of the greatest threats to global health. Using antibiotics only when they are needed, and completing the course a doctor prescribes, helps protect these medicines for the future.`,
      names: [
        "September",
        "Scottish",
        "Alexander",
        "Fleming",
        "St",
        "Mary",
        "Hospital",
        "London",
        "Penicillium",
        "Oxford",
        "University",
        "Australian",
        "Howard",
        "Florey",
        "German",
        "Ernst",
        "Chain",
        "Norman",
        "Heatley",
        "Albert",
        "Second",
        "World",
        "War",
        "United",
        "States",
        "Illinois",
        "D",
        "Day",
        "June",
        "Allied",
        "Nobel",
        "Prize",
        "Medicine",
      ],
      glossed: [
        "mould",
        "infections",
        "infection",
        "bacteria",
        "pneumonia",
        "poisoning",
        "infected",
        "penicillin",
        "antibiotic",
        "antibiotics",
        "laboratory",
        "substance",
        "cells",
        "purify",
        "breakthrough",
        "chemist",
        "extract",
        "mice",
        "deadly",
        "severe",
        "scratch",
        "dramatically",
        "urgent",
        "scale",
        "tanks",
        "strain",
        "melon",
        "productive",
        "landings",
        "transformed",
        "organ",
        "transplants",
        "lecture",
        "resistant",
        "resistance",
        "carelessly",
        "doses",
        "global",
        "prescribes",
      ],
      questions: [
        [
          ["What did Fleming notice on one of his dishes?", "弗莱明在一个培养皿上注意到了什么？"],
          ["The bacteria around a mould had died", "霉菌周围的细菌死了"],
          [
            ["The dish had broken", "培养皿碎了"],
            ["The bacteria had turned blue", "细菌变成了蓝色"],
          ],
          [
            '"On one of them, he noticed that a mould had grown, and around the mould, the bacteria had died."',
            "他注意到其中一个皿上长了霉菌，霉菌周围的细菌都死了。",
          ],
        ],
        [
          ["Why did Albert Alexander die in the end?", "艾伯特·亚历山大最终为什么死了？"],
          ["The supply of penicillin ran out", "青霉素用完了"],
          [
            ["Penicillin made him worse", "青霉素让他病情加重"],
            ["He refused treatment", "他拒绝治疗"],
          ],
          ['"He improved dramatically, but the supply ran out, and he died."', "他病情大为好转，但药用完了，他还是死了。"],
        ],
        [
          ["What did Fleming warn about?", "弗莱明警告了什么？"],
          ["Bacteria could become resistant if penicillin was used carelessly", "青霉素使用不当，细菌可能产生耐药性"],
          [
            ["Penicillin was too expensive", "青霉素太贵"],
            ["Mould was dangerous to eat", "霉菌吃了有危险"],
          ],
          [
            '"Fleming warned that bacteria could become resistant if penicillin was used carelessly or in doses too small to kill them."',
            "弗莱明警告说，如果青霉素使用不当或剂量太小，细菌可能产生耐药性。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-the-lady-with-the-lamp",
      title: ["The lady with the lamp", "提灯女士"],
      body: `In the nineteenth century, nursing was not considered a respectable job. Hospitals were often dirty and crowded, and nurses had little training. One woman did more than anyone else to change this: Florence Nightingale.

Nightingale was born in 1820 into a wealthy British family. Her parents expected her to marry and live a comfortable life, but she believed she had a calling to help the sick. Against their wishes, she trained as a nurse in Germany and later ran a small hospital for women in London.

Her chance to make a difference came during the Crimean War, which began in 1853. Britain, France and the Ottoman Empire were fighting Russia, and newspaper reports described terrible conditions for wounded British soldiers. In 1854, the government asked Nightingale to lead a group of thirty-eight nurses to the army hospital at Scutari, near Istanbul.

What she found was shocking. The hospital was built over drains that leaked, and it lacked basic supplies such as towels and clean sheets. Far more soldiers were dying from diseases such as cholera, typhus and dysentery than from their wounds. Nightingale and her nurses cleaned the wards, organised a kitchen and a laundry and improved the food. At night, she walked through the wards with a lamp to check on patients, which earned her the name "the lady with the lamp". In 1855, a commission sent by the government cleaned the drains and improved the air in the building, and the death rate fell dramatically.

Nightingale returned to Britain as a national hero, but she avoided public attention. She devoted the rest of her life to reform, working mostly from her home because of poor health. She was also a gifted statistician. She collected data on the causes of soldier deaths and showed it in new kinds of charts, including a circle divided into sections, sometimes called a rose diagram. These charts showed clearly that most deaths had been caused by preventable disease, and they helped persuade the government to improve conditions in military hospitals and barracks.

In 1860, she opened the Nightingale Training School for Nurses at St Thomas' Hospital in London. Her book "Notes on Nursing" emphasised fresh air, light, cleanliness, good food and attention to patients as individuals.

Today, some historians point out that she was not the only nurse who made a difference in the war. Mary Seacole, a Jamaican British woman, travelled to the Crimea at her own expense and cared for soldiers near the front.

Nightingale died in 1910. Her birthday, the twelfth of May, is now celebrated around the world as International Nurses Day.`,
      names: [
        "Florence",
        "Nightingale",
        "British",
        "Germany",
        "London",
        "Crimean",
        "War",
        "Britain",
        "France",
        "Ottoman",
        "Empire",
        "Russia",
        "Scutari",
        "Istanbul",
        "Royal",
        "Statistical",
        "Society",
        "Training",
        "School",
        "Nurses",
        "St",
        "Thomas",
        "Hospital",
        "Notes",
        "Nursing",
        "Mary",
        "Seacole",
        "Jamaican",
        "Crimea",
        "May",
        "International",
        "Day",
      ],
      glossed: [
        "nursing",
        "respectable",
        "wealthy",
        "calling",
        "trained",
        "drains",
        "leaked",
        "lacked",
        "towels",
        "sheets",
        "cholera",
        "typhus",
        "dysentery",
        "wards",
        "organised",
        "laundry",
        "commission",
        "dramatically",
        "devoted",
        "reform",
        "gifted",
        "statistician",
        "data",
        "charts",
        "sections",
        "diagram",
        "preventable",
        "persuade",
        "military",
        "barracks",
        "elected",
        "graduates",
        "emphasised",
        "cleanliness",
        "individuals",
        "historians",
        "expense",
      ],
      questions: [
        [
          ["Why were so many soldiers dying at Scutari?", "斯库塔里为什么有那么多士兵死去？"],
          ["Mostly from diseases, not from their wounds", "大多死于疾病，而非伤口"],
          [
            ["From the cold weather", "因为天气寒冷"],
            ["Because there were too many nurses", "因为护士太多"],
          ],
          [
            '"Far more soldiers were dying from diseases such as cholera, typhus and dysentery than from their wounds."',
            "死于霍乱、斑疹伤寒和痢疾等疾病的士兵远多于死于伤口的。",
          ],
        ],
        [
          ["How did Nightingale use her charts?", "南丁格尔怎样使用她的图表？"],
          ["To show that most deaths came from preventable disease", "用来显示大多数死亡源于可预防的疾病"],
          [
            ["To plan battles", "用来策划战斗"],
            ["To sell her book", "用来推销她的书"],
          ],
          [
            '"These charts showed clearly that most deaths had been caused by preventable disease."',
            "这些图表清楚地显示，大多数死亡是由可预防的疾病造成的。",
          ],
        ],
        [
          ["Who was Mary Seacole?", "玛丽·西克尔是谁？"],
          ["A Jamaican British woman who cared for soldiers", "一位照顾士兵的牙买加裔英国女性"],
          [
            ["The mother of Florence Nightingale", "南丁格尔的母亲"],
            ["A Russian doctor", "一位俄罗斯医生"],
          ],
          [
            '"Mary Seacole, a Jamaican British woman, travelled to the Crimea at her own expense and cared for soldiers near the front."',
            "牙买加裔英国女性玛丽·西克尔自费前往克里米亚，在前线附近照顾士兵。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-medicine-listening-to-the-heart",
      title: ["Listening to the heart", "倾听心脏"],
      body: `When you visit a doctor, one of the first things they may do is listen to your chest through a stethoscope. This simple tool, with its two earpieces and a round piece pressed against the skin, has become a symbol of the medical profession. It was invented more than two hundred years ago by a French doctor, René Laennec.

Before the stethoscope, doctors who wanted to hear the sounds inside the body used a method called immediate auscultation: they put an ear directly against the chest of the patient. This was not always effective, and it could be uncomfortable for both doctor and patient.

In 1816, Laennec was examining a young woman with symptoms of heart disease at a hospital in Paris. Because of her age and sex, he felt it was improper to put his ear to her chest. He remembered seeing children playing with a long piece of wood: one scratched one end with a pin, and the other heard the sound clearly at the other end. He rolled a sheet of paper into a tube, put one end on her chest and put his ear to the other. To his surprise, he could hear her heart much more clearly than he had ever heard one before.

Laennec developed the idea further. He made a series of wooden tubes and tried them on many patients. He called his instrument the stethoscope, from Greek words meaning "chest" and "to look at". More importantly, he carefully recorded the sounds he heard in patients and compared them with what he found in their bodies after death. In this way, he learned to connect particular sounds with particular diseases of the heart and lungs, such as pneumonia and tuberculosis. In 1819, he published a long book describing his findings, which became a foundation of modern chest medicine.

Not all doctors welcomed the invention at first. Some thought it was not needed or that relying on a tool would make doctors less skilled. But its value soon became clear, and it spread across Europe and America. In the middle of the nineteenth century, the design changed to the familiar form with two flexible tubes leading to both ears.

Laennec himself died of tuberculosis in 1826, at the age of forty-five, a disease he had studied so carefully.

Today, doctors have powerful tools such as ultrasound and scans that can show the inside of the body in great detail. Some have suggested that the stethoscope will one day disappear. Yet it remains in daily use around the world because it is cheap, quick and needs no electricity. The paper tube of Laennec has had a very long life.`,
      names: ["French", "René", "Laennec", "Paris", "Greek", "Europe", "America"],
      glossed: [
        "chest",
        "stethoscope",
        "stethoscopes",
        "earpieces",
        "pressed",
        "symbol",
        "medical",
        "profession",
        "immediate",
        "auscultation",
        "directly",
        "effective",
        "uncomfortable",
        "symptoms",
        "improper",
        "scratched",
        "pin",
        "sheet",
        "tube",
        "tubes",
        "importantly",
        "lungs",
        "pneumonia",
        "tuberculosis",
        "findings",
        "foundation",
        "relying",
        "skilled",
        "flexible",
        "powerful",
        "ultrasound",
        "scans",
        "electricity",
        "electronic",
        "amplify",
        "detect",
      ],
      questions: [
        [
          ["Why did Laennec not put his ear to the young woman's chest?", "雷奈克为什么没有把耳朵贴在那位年轻女子的胸口？"],
          ["He felt it was improper", "他觉得这样不合适"],
          [
            ["She refused to see him", "她拒绝见他"],
            ["He could not hear well", "他听力不好"],
          ],
          [
            '"Because of her age and sex, he felt it was improper to put his ear to her chest."',
            "由于她的年龄和性别，他觉得把耳朵贴在她胸口不合适。",
          ],
        ],
        [
          ["What gave Laennec the idea of a tube?", "是什么给了雷奈克用管子的灵感？"],
          ["Children playing with a long piece of wood", "孩子们玩一根长木条"],
          [
            ["A book from Greece", "一本希腊的书"],
            ["Another doctor", "另一位医生"],
          ],
          ['"He remembered seeing children playing with a long piece of wood."', "他想起曾看到孩子们玩一根长木条。"],
        ],
        [
          ["Why is the stethoscope still in daily use?", "听诊器为什么仍然每天都在使用？"],
          ["It is cheap, quick and needs no electricity", "它便宜、快捷，不需要电"],
          [
            ["It shows pictures of the body", "它能显示身体的图像"],
            ["It is required by law", "法律要求使用"],
          ],
          [
            '"It remains in daily use around the world because it is cheap, quick and needs no electricity."',
            "它仍在世界各地每天使用，因为它便宜、快捷，不需要电。",
          ],
        ],
      ],
    }),
  ],
};
