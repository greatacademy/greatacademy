// The reading unit of the B2 theme Law, Rights and Justice: courts, rights, crime and punishment, and the hard cases where laws meet life.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-law",
  "b2-words-court",
  "b2-words-crime-2",
  "b2-words-punishment",
  "b2-words-rights",
  "b2-words-justice",
  "b2-words-policing",
  "b2-words-government",
  "b2-words-protest",
  "b2-words-formal-verbs",
  "b2-words-certainty",
  "linking-words-of-contrast",
  "misplaced-modifiers",
]);

/** readingLaw is the reading unit of the theme Law, Rights and Justice. */
export const readingLaw: ReadingUnitDef = {
  id: "b2-reading-law",
  title: t("Law, Rights and Justice", "法律、权利与正义"),
  passages: [
    passage({
      id: "b2-law-how-a-jury-decides",
      title: ["How a Jury Decides", "陪审团如何作出裁决"],
      body: `In many countries, the most serious decisions in criminal justice are made not by judges but by ordinary citizens. A jury, usually of twelve people, listens to the evidence at a trial and decides whether the defendant is guilty or innocent. Its members are picked by a computer from a list of all adult citizens, and most of them have never been inside a court before.

The idea is very old. It rests on the principle that a person charged with a crime should be judged by people like themselves, not only by civil servants of the state. A jury, those in favor argue, brings the experience of ordinary life and the values of the community into the courtroom, and it protects citizens against a government that might use the courts to punish its enemies.

During the trial, the jurors listen to the prosecutor, who explains why the defendant is guilty, and to the attorney of the defendant. They hear witnesses testify and see the evidence. They are not allowed to discuss the trial with anyone, or to search for information about it online, because their verdict must depend only on what is shown in court.

When the trial ends, the judge explains the law to the jury, and the jurors go to a private room to decide. Nobody else may go in. In many countries, they must agree that the defendant is guilty "beyond reasonable doubt": if they have a doubt that a reasonable person would have, they must find the defendant not guilty. This high level reflects a simple principle of justice: it is better for a guilty person to go free than for an innocent person to be punished.

Studies of mock juries show that the debate matters a great deal. Jurors often come into the room with different opinions. A juror who speaks strongly can influence the others, and people who disagree may feel pressure to go along with the majority. In a famous movie, a single juror slowly persuades eleven others to change their views, although such dramatic changes almost never happen in real life.

Not everyone admires the jury. Some argue that difficult trials, for example about fraud, are too hard for people without legal knowledge. Others point out that jurors, like everyone, can be influenced by prejudice. However, most countries that use juries still trust them. Despite its problems, the jury is still a strong sign of the idea that justice belongs to the people.`,
      grammar: ["linking-words-of-contrast"],
      glossed: ["jurors", "juror", "courtroom", "mock"],
      questions: [
        [
          ["How are the members of a jury chosen?", "陪审团成员是怎样选出来的？"],
          ["By a computer, from a list of all adult citizens", "由计算机从全体成年公民名单中挑选"],
          [
            ["By the judge, from among lawyers", "由法官从律师中挑选"],
            ["By the defendant and the prosecutor together", "由被告和检察官共同挑选"],
          ],
          [
            '"Its members are picked by a computer from a list of all adult citizens, and most of them have never been inside a court before."',
            "陪审员由计算机从全体成年公民名单中挑选，他们中的大多数以前从没进过法庭。",
          ],
        ],
        [
          ["Why may jurors not search for information about the trial online?", "陪审员为什么不能在网上搜索有关审判的信息？"],
          ["Their verdict must depend only on what is shown in court", "他们的裁决必须只依据法庭上出示的内容"],
          [
            ["The internet is not allowed in the court", "法庭里不允许上网"],
            ["The information online is always false", "网上的信息总是假的"],
          ],
          [
            'They may not search online "because their verdict must depend only on what is shown in court."',
            "他们不能上网搜索，因为裁决只能依据法庭上出示的内容。",
          ],
        ],
        [
          ['What principle does the standard of "beyond reasonable doubt" reflect?', '"排除合理怀疑"这一标准体现了什么原则？'],
          ["It is better to free a guilty person than to punish an innocent one", "放走一个有罪的人比惩罚一个无辜的人好"],
          [
            ["Every defendant is probably guilty", "每个被告很可能都有罪"],
            ["The majority of the jury is always right", "陪审团的多数意见总是对的"],
          ],
          [
            '"It is better for a guilty person to go free than for an innocent person to be punished."',
            "宁可放走有罪之人，也不能惩罚无辜之人。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-innocent-man-who-was-freed",
      title: ["The Innocent Man Who Was Freed", "重获自由的无辜者"],
      body: `In 1993, a young man called Daniel was arrested for an assault outside a shop late one night. The victim, who had been badly hurt, said that the man who hurt her was tall and wore a red jacket. Daniel was tall, he owned a red jacket, and he lived nearby. Two days later, the victim picked him out from a group of photos. Although Daniel insisted that he had been at home all evening, nobody could confirm his alibi, and the jury found him guilty. He was given twenty years in prison.

For the next eighteen years, Daniel wrote letters to anyone who might listen: lawyers, journalists, members of parliament. Most never replied. Then, in 2011, a group of law students working with a charity that investigates wrongful convictions agreed to look at his file. They discovered that the police had kept a sample of blood from the clothes of the victim, which had never been examined, because nobody knew how to do so at the time of the trial.

When the sample was finally examined with modern methods, the result was undeniable: the blood came from another man, whose record was already in a police database. He had committed several similar offences in the same area. The verdict against Daniel was overturned, and he walked out of prison at the age of forty-one.

How could such an injustice happen? The answer is not a happy one. Nobody in the trial had told lies. The victim really believed that she had recognised the man; the police really believed they had the right suspect. Yet studies show that memory is far less reliable than most people assume, especially after a terrible event, and that witnesses can become more certain over time, even when they are wrong. Identification of the wrong person is one of the most common causes of wrongful convictions.

Since then, many police forces have changed the way they show photos to witnesses, and some countries keep evidence for much longer, so that it can be examined again. Daniel received compensation from the state, but he says that no amount of money can give him back the best years of his life. What he wants most is for the courts to admit their mistakes faster. "I was lucky," he says. "Somebody finally listened. Many people in my situation are still waiting."`,
      grammar: ["misplaced-modifiers"],
      names: ["Daniel"],
      glossed: ["identification"],
      questions: [
        [
          ["Why did the jury find Daniel guilty?", "陪审团为什么判丹尼尔有罪？"],
          ["The victim picked him out, and nobody could confirm his alibi", "受害者指认了他，而且没人能证实他的不在场证明"],
          [
            ["His fingerprints were found on the victim", "在受害者身上发现了他的指纹"],
            ["He confessed to the police", "他向警方认罪了"],
          ],
          [
            'The victim picked him out from a group of photos, and although Daniel insisted he had been at home, "nobody could confirm his alibi."',
            "受害者从一组照片中认出了他；虽然丹尼尔坚称自己在家，却没人能证实他的不在场证明。",
          ],
        ],
        [
          ["Why had the blood sample never been examined?", "为什么那份血样一直没有被检验？"],
          ["Nobody knew how to examine it at the time of the trial", "审判时还没有检验它的科学手段"],
          [
            ["The police had lost it for eighteen years", "警方把它弄丢了十八年"],
            ["Daniel refused to give a sample of his own", "丹尼尔拒绝提供自己的样本"],
          ],
          [
            'It "had never been examined, because nobody knew how to do so at the time of the trial."',
            "这份血样从未被检验，因为审判时还没有相应的科学手段。",
          ],
        ],
        [
          ["What does the passage say about the memory of witnesses?", "文章怎样评价证人的记忆？"],
          ["It is less reliable than most people think", "它不像大多数人以为的那样可靠"],
          [
            ["It becomes more accurate over time", "它会随着时间变得更准确"],
            ["It is never wrong after a frightening event", "在可怕的事件之后它从不出错"],
          ],
          [
            '"Memory is far less reliable than most people assume", and witnesses can become more certain over time, even when they are wrong.',
            "记忆远没有大多数人以为的那样可靠，证人还会随着时间推移越来越确信，即使他们是错的。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-should-prisons-punish-or-rehabilitate",
      title: ["Should Prisons Punish or Rehabilitate?", "监狱应该惩罚还是改造？"],
      body: `What are prisons for? For most of history, the answer seemed obvious: to punish people who had done wrong. Prison was meant to be hard, so that offenders would suffer for their crimes and others would be deterred from committing them. Today, however, many experts argue that this approach does not work, and that the main goal of prison should be to rehabilitate offenders, so that they do not commit crimes again.

The evidence for this view comes in part from what happens after people leave prison. In many countries, more than half of those who are let out are arrested again within a few years. Prison, some say, often makes people more dangerous, not less: inmates lose their jobs, homes and families, learn from other offenders and come out with few skills and a criminal record that makes honest work hard to find.

Norway is often given as an example of a different approach. Its prisons look more like small towns than like the prisons of movies. Inmates live in rooms of their own, cook their own meals, study and work. Prison officers study for two years and eat and play sport with the inmates. The idea is that life inside should be as similar as possible to life outside, so that the return to society is easier. Only about one in five people who leave prison in Norway commits another crime within two years, one of the lowest rates in the world.

Those who doubt this approach raise several points. Some say that it is unfair to victims and their families, who may feel that offenders are being given an easy life instead of punished. Others argue that what works in a small, rich country with low crime cannot just be copied in other places. And for the most dangerous offenders, they insist, the first job of prison is to protect the public.

Many countries are trying to do both. Offenders still lose their liberty, which is itself a serious penalty, but they also receive education, treatment and help in finding work. Those in favor point out that rehabilitation is not only kinder but also cheaper in the long run: every person who does not return to prison saves money and, even more important, prevents future victims. The question, in the end, is not whether to be soft or hard on crime, but what actually reduces it.`,
      grammar: ["linking-words-of-contrast"],
      names: ["Norway"],
      glossed: ["inmates"],
      questions: [
        [
          ["Why do critics say that prison often makes people more dangerous?", "批评者为什么说监狱常常让人变得更危险？"],
          ["Inmates lose jobs and homes and learn from other offenders", "囚犯失去工作和住所，还向其他罪犯学习"],
          [
            ["Prisons in most countries are too comfortable", "大多数国家的监狱太舒适了"],
            ["Guards encourage inmates to commit crimes", "看守鼓励囚犯犯罪"],
          ],
          [
            'Inmates "lose their jobs, homes and families, learn from other offenders and come out with few skills and a criminal record."',
            "囚犯失去工作、住所和家庭，向其他罪犯学习，出狱时几乎没有技能，还带着犯罪记录。",
          ],
        ],
        [
          ["What is the idea behind the prisons of Norway?", "挪威监狱背后的理念是什么？"],
          ["Life inside should be as similar as possible to life outside", "狱中生活应尽量接近外面的生活"],
          [
            ["Inmates should never leave their rooms", "囚犯永远不应离开自己的房间"],
            ["Prison should be as unpleasant as possible", "监狱应该尽可能让人难受"],
          ],
          [
            '"The idea is that life inside should be as similar as possible to life outside, so that the return to society is easier."',
            "理念是让狱中生活尽可能接近外面的生活，这样回归社会会更容易。",
          ],
        ],
        [
          ["Which objection to the model of Norway does the passage mention?", "文章提到了对挪威模式的哪一种反对意见？"],
          ["It may be unfair to victims and their families", "它可能对受害者及其家人不公平"],
          [
            ["It is more expensive than any other approach", "它比其他任何方法都贵"],
            ["Too many inmates commit another crime", "太多囚犯再次犯罪"],
          ],
          [
            '"Some say that it is unfair to victims and their families, who may feel that offenders are being given an easy life instead of punished."',
            "有人说这对受害者及其家人不公平，他们可能觉得罪犯受到了奖励而不是惩罚。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-rights-that-were-won-by-protest",
      title: ["Rights That Were Won by Protest", "通过抗议赢得的权利"],
      body: `Many of the freedoms that people in democracies now see as normal were not given by governments. They were won, often after long and difficult efforts, by ordinary people who were prepared to protest.

Consider the right of women to vote. At the beginning of the twentieth century, women could vote in national elections in almost no country in the world. In Britain, activists first tried polite methods: letters, petitions and visits to members of parliament. When these achieved little, some turned to stronger forms of protest. They held huge rallies, fixed themselves to railings and broke windows. Hundreds were imprisoned, and some refused to eat in prison. Their actions divided public opinion, but they made it impossible to pay no attention to the issue. In 1918, some British women finally won the vote, and in 1928, all women over twenty-one.

A generation later, in the United States, the campaign for civil liberty used different methods. In 1955, in the city of Montgomery, a black woman called Rosa Parks refused to give up her seat on a bus to a white passenger, as the law of the city required. She was arrested. In response, the black residents of the city organised a boycott of the buses that went on for more than a year. The boycott was peaceful and organised, and it worked: it ended when the highest court in the country decided that the law was against the constitution. Over the following ten years, through demonstrations, sit-ins and acts of civil disobedience, the activists helped to bring about laws against discrimination in voting, work and public places.

Workers, too, won many of their rights through protest. The weekend, the working day of eight hours and laws against work by children were all the result of strikes and demonstrations, often met with violence by employers or the police.

Not every protest succeeds, of course, and protests can turn into riots that harm innocent people. Experts on history point out that the protests that achieved most usually mixed protest with other strategies: legal challenges, organising at the grassroots and the patient work of persuading the public. Nevertheless, history suggests that when ordinary people mobilise in large numbers and refuse to give up, even the strongest institutions can be made to change.`,
      grammar: ["linking-words-of-contrast"],
      names: ["Britain", "British", "United", "States", "Montgomery", "Rosa", "Parks"],
      glossed: ["railings", "sit-ins"],
      questions: [
        [
          ["Why did some campaigners in Britain turn to more radical protest?", "为什么英国的一些活动人士转向更激进的抗议？"],
          ["Polite methods had achieved little", "礼貌的方式收效甚微"],
          [
            ["The government had asked them to", "政府要求他们这样做"],
            ["Most women did not want the vote", "大多数妇女不想要选举权"],
          ],
          [
            'Campaigners first tried letters, petitions and meetings; "when these achieved little, some turned to more radical forms of protest."',
            "活动人士起初尝试写信、请愿和会见政治人物，收效甚微后，一些人转向了更激进的抗议方式。",
          ],
        ],
        [
          ["How did the boycott of the buses in Montgomery end?", "蒙哥马利的公交车抵制运动是怎样结束的？"],
          ["The highest court decided that the law was against the constitution", "最高法院裁定那项法律违宪"],
          [
            ["Rosa Parks was sent to prison for a year", "罗莎·帕克斯被判入狱一年"],
            ["The city stopped all its buses", "市政府停运了所有公交车"],
          ],
          [
            'The boycott "ended when the highest court in the country decided that the law was against the constitution."',
            "当国家最高法院裁定该法律违宪时，抵制运动才结束。",
          ],
        ],
        [
          ["What did the protests that achieved most usually do?", "最有成效的抗议通常怎么做？"],
          ["Combine protest with legal challenges and persuading the public", "把抗议与法律挑战和说服公众结合起来"],
          [
            ["Use violence against the police", "对警察使用暴力"],
            ["Avoid any contact with politicians", "避免与政治人物有任何接触"],
          ],
          [
            'They "mixed protest with other strategies: legal challenges, organising at the grassroots and the patient work of persuading the public."',
            "它们把抗议与其他策略相结合：法律挑战、政治组织以及耐心说服公众。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-detective-and-the-fingerprint",
      title: ["The Detective and the Fingerprint", "侦探与指纹"],
      body: `In 1892, in a small town in Argentina, two young children were found dead in their home. Their mother, Francisca Rojas, was hurt too. She told the police that a neighbor had hurt the family, and the neighbor was arrested. Although he was interrogated for days, he insisted that he was innocent, and he had an alibi. The investigation seemed to have come to a dead end.

Then a detective called Eduardo Álvarez arrived from the city. He had recently learned about a new idea developed by a colleague, Juan Vucetich: that the lines on the fingertips of every person are different, and that they never change during life. At the scene of the crime, Álvarez noticed a mark of blood on a door. It was a fingerprint. He cut out the piece of wood and compared the print with those of the suspect. They were different. Then he compared it with the prints of the mother. They were exactly the same.

Shown the evidence, Rojas confessed. It was the first time in history that a criminal had been identified by a fingerprint, and the method soon spread around the world. Within twenty years, police forces in many countries were collecting fingerprints, and courts accepted them as evidence. For most of the twentieth century, a fingerprint at the scene of a crime was seen as almost indisputable evidence.

Fingerprints are still one of the most important tools of forensic science, but experts today are more cautious. Fingerprints at a crime scene are often not complete or not clear, and comparing them depends in part on the opinion of a person. In one famous example, the American police arrested a lawyer after a terrible crime on trains in Madrid, because experts said that his fingerprint was the same as one found on a bag. He was innocent. The print belonged to another man, and the lawyer was let go, and the government said that it was sorry.

As a result, forensic scientists now insist that fingerprint evidence should be checked by more than one expert, each working alone, and that its weak points should be explained to juries. A fingerprint can still be strong evidence. Nevertheless, like any evidence, it is only as reliable as the people who interpret it. The story of Álvarez shows the power of a good idea; the story of the lawyer shows why even good ideas must be used with care.`,
      grammar: ["misplaced-modifiers"],
      names: ["Argentina", "Francisca", "Rojas", "Eduardo", "Álvarez", "Juan", "Vucetich", "American", "Madrid"],
      glossed: ["fingertips"],
      questions: [
        [
          ["Why did the investigation seem to have reached a dead end?", "为什么调查似乎陷入了僵局？"],
          ["The neighbor insisted he was innocent and had an alibi", "邻居坚称自己无辜，并有不在场证明"],
          [
            ["The mother refused to talk to the police", "母亲拒绝和警察交谈"],
            ["There were no police officers in the town", "镇上没有警察"],
          ],
          ['The neighbor "insisted that he was innocent, and he had an alibi."', "那个邻居坚称自己是无辜的，而且有不在场证明。"],
        ],
        [
          ["What did Álvarez discover when he compared the fingerprint?", "阿尔瓦雷斯比对指纹时发现了什么？"],
          ["It matched the prints of the mother", "它与母亲的指纹完全吻合"],
          [
            ["It matched the prints of the neighbor", "它与邻居的指纹吻合"],
            ["It belonged to one of the children", "它属于其中一个孩子"],
          ],
          [
            'The print was different from that of the suspect. "Then he compared it with the prints of the mother. They were exactly the same."',
            "指纹与嫌疑人的不符，他又与母亲的指纹比对，结果完全吻合。",
          ],
        ],
        [
          ["Why are experts more cautious about fingerprints today?", "为什么如今专家对指纹更加谨慎？"],
          ["Comparing unclear prints depends partly on human judgment", "比对模糊的指纹部分取决于人的判断"],
          [
            ["Fingerprints change during a lifetime", "指纹在一生中会发生变化"],
            ["Courts no longer accept them as evidence", "法庭不再接受指纹作为证据"],
          ],
          [
            'Prints at a crime scene "are often not complete or not clear, and comparing them depends in part on the opinion of a person."',
            "犯罪现场的指纹往往不完整或不清楚，比对它们在一定程度上取决于人的判断。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-when-laws-disagree",
      title: ["When Laws Disagree", "当法律相互冲突时"],
      body: `Imagine that you live near the border between two states of the same country. On one side of the border, a certain action is completely legal; on the other side, a few kilometres away, it can lead to a fine or even prison. Situations like this are more common than many people think, and they raise difficult questions about how a country should be governed.

In federal countries such as the United States, Germany or Australia, power is divided between a national government and the governments of the states or regions. Each level has its own jurisdiction: the national government usually decides matters such as the army and the currency, while the states often decide on education, the police and many areas of criminal law. As a result, laws can be very different from one state to the next. In the United States, for example, the penalty for the same crime may be a few years in one state and many more in another, and some states have abolished the death penalty while others have not.

Sometimes the laws of different levels clearly contradict each other. In the United States, several states have legalised cannabis, while federal law still prohibits it. In theory, a shop selling it within the law of its state could be prosecuted under federal law. In practice, the federal government has usually chosen not to enforce the prohibition, but the conflict creates real uncertainty for businesses, banks and citizens.

When such conflicts get to the courts, judges must decide which law prevails. In most federal constitutions, national law takes priority in the areas where the national government has authority. However, the courts must also decide where that authority ends, and those decisions can be very controversial.

The same problem is found between countries. A company that operates online may have to comply with the laws of dozens of countries at the same time, and those laws may conflict. A message that is protected by the freedom to say what you think in one country may be illegal in another.

Those in favour of federal government argue that the differences are a benefit: states can experiment with different policies, learn from each other and reflect the values of their own residents. Others reply that justice should not depend on where you happen to live. Both sides agree on one thing: when laws disagree, ordinary people pay the price.`,
      grammar: ["linking-words-of-contrast"],
      names: ["United", "States", "Germany", "Australia"],
      glossed: ["cannabis", "prevails"],
      questions: [
        [
          ["What do states in federal countries often decide on?", "联邦制国家的各州通常决定哪些事务？"],
          ["Education, the police and many areas of criminal law", "教育、治安和刑法的许多领域"],
          [
            ["The army and the currency", "军队和货币"],
            ["The laws of other countries", "其他国家的法律"],
          ],
          [
            '"The national government usually decides matters such as the army and the currency, while the states often decide on education, the police and many areas of criminal law."',
            "国家政府通常决定国防和货币等事务，各州则常常决定教育、治安和刑法的许多领域。",
          ],
        ],
        [
          ["Why does the conflict over cannabis create uncertainty?", "为什么关于大麻的冲突会造成不确定性？"],
          ["It is legal under state law but prohibited under federal law", "它在州法律下合法，却被联邦法律禁止"],
          [
            ["Every state has the same law about it", "每个州对它的规定都一样"],
            ["Federal law has recently legalised it", "联邦法律最近已将其合法化"],
          ],
          [
            '"Several states have legalised cannabis, while federal law still prohibits it", so a legal shop could still be prosecuted.',
            "几个州已将大麻合法化，而联邦法律仍然禁止，所以合法经营的商店仍可能被起诉。",
          ],
        ],
        [
          ["What do those against federal government argue?", "反对联邦制的人认为什么？"],
          ["Justice should not depend on where you live", "正义不应取决于你住在哪里"],
          [
            ["States should be allowed to experiment more", "应该允许各州进行更多尝试"],
            ["National law should never take priority", "国家法律永远不应优先"],
          ],
          [
            'Others "reply that justice should not depend on where you happen to live." Experimenting is an argument of those in favour.',
            "批评者反驳说，正义不应取决于你碰巧住在哪里；可以尝试不同政策是支持者的论点。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-is-it-ever-right-to-break-the-law",
      title: ["Is It Ever Right to Break the Law?", "违法有时是正确的吗？"],
      body: `In 1846, the American writer Henry David Thoreau refused to pay a tax because he believed that the government was using the money to support slavery and an unjust war. He spent a night in prison, and after that he wrote an essay arguing that when a law is clearly wrong, a person who cares about right and wrong must disobey it. Few essays have had a greater influence. Gandhi read it in South Africa; Martin Luther King read it as a student.

The idea that it can be right to break the law is called civil disobedience. It does not mean just paying no attention to laws that we find inconvenient. Those who support it usually describe several conditions. First, the law must be very unjust, not only inconvenient. Second, legal ways of changing it must have been tried and failed. Third, the protest should be open and peaceful: the person breaks the law in public, not in secret, and does not harm others. Finally, and perhaps most important of all, the person accepts the punishment.

This last condition may seem strange, but it is essential to the argument. By accepting punishment, the person who protests shows respect for the rule of law as a whole, even while breaking one certain law. Gandhi encouraged his followers to go to prison in large numbers; King wrote one of his most famous letters from a prison cell. The fact that they were ready to suffer for their beliefs persuaded many people who had been indifferent that something was very wrong.

Others see serious risks in this approach. If every citizen may decide for themselves which laws are unjust, they argue, the result could be a society without order. People disagree strongly about what is just, and someone who blocks a road for a cause we support today may block it tomorrow for a cause we strongly oppose. In a democracy, they insist, the right response to a bad law is to vote, campaign and persuade, not to break it.

Those who support civil disobedience reply that democracies, too, can make terrible laws, especially laws that harm minorities who cannot win a vote. Many of the laws that we now see as completely wrong, such as those that allowed slavery or segregation, were completely legal at the time.

There may be no simple answer. Perhaps the most useful question is the one Thoreau himself asked: not only "Is this legal?", but also "Is this right?" The difficult part is being honest about the answer.`,
      grammar: ["linking-words-of-contrast"],
      names: ["American", "Henry", "David", "Thoreau", "Gandhi", "Africa", "Martin", "Luther", "King"],
      glossed: ["slavery", "segregation", "unjust", "disobey"],
      questions: [
        [
          ["Why did Thoreau refuse to pay a tax?", "梭罗为什么拒绝纳税？"],
          ["The money was being used to support slavery and an unjust war", "这笔钱被用来支持奴隶制和一场不义的战争"],
          [
            ["He did not have enough money", "他没有足够的钱"],
            ["He wanted to spend a night in prison", "他想在监狱里过一夜"],
          ],
          [
            'He "believed that the government was using the money to support slavery and an unjust war."',
            "他认为政府在用这笔钱支持奴隶制和一场不义的战争。",
          ],
        ],
        [
          ["Why is accepting the punishment essential to civil disobedience?", "为什么接受惩罚对公民不服从至关重要？"],
          ["It shows respect for the rule of law in general", "它表明对法治本身的尊重"],
          [
            ["It makes the punishment shorter", "它能让刑罚缩短"],
            ["It allows the protester to keep the protest secret", "它让抗议者能够秘密抗议"],
          ],
          [
            '"By accepting punishment, the person who protests shows respect for the rule of law as a whole, even while breaking one certain law."',
            "通过接受惩罚，抗议者在违反某一条法律的同时，表现出对法治本身的尊重。",
          ],
        ],
        [
          ["What is the main worry of those against civil disobedience?", "反对公民不服从的人主要担心什么？"],
          ["If everyone decides which laws to obey, the result could be disorder", "如果人人自行决定遵守哪些法律，结果可能是混乱"],
          [
            ["Protesters are punished too lightly", "抗议者受到的惩罚太轻"],
            ["Democracies never make bad laws", "民主国家从不制定坏法律"],
          ],
          [
            '"If every citizen may decide for themselves which laws are unjust, they argue, the result could be a society without order."',
            "他们认为，如果每个公民都可以自行决定哪些法律不公正，结果可能是混乱。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-smallest-court-case",
      title: ["The Smallest Court Case That Changed Everything", "改变一切的小官司"],
      body: `In 1992, a woman of seventy-nine bought a cup of coffee at the drive-through window of a restaurant that sold fast food in the United States. Sitting in the passenger seat of a car that had stopped, she held the cup between her knees to add milk and sugar. The cup fell over, and the hot coffee poured onto her legs. She suffered serious burns, spent eight days in hospital and needed skin grafts.

She asked the company to pay her hospital bills, about twenty thousand dollars. The company offered eight hundred. She went to court, and a jury gave her nearly three million dollars, most of it as a penalty against the company. Within days, the story was everywhere. People on television made jokes about it, and it became the most famous example of what many people saw as a legal culture gone wrong, in which anyone could get rich with a lawsuit about their own mistakes.

The facts that emerged at the trial, however, told a different story. The company served its coffee at a temperature far higher than most restaurants, hot enough to cause serious burns within seconds. It had received more than seven hundred complaints about burns over ten years, and it had decided not to lower the temperature. The jury decided that the company had known about the risk and done nothing. The judge later reduced the amount to about six hundred thousand dollars, and the two sides eventually agreed in private on less.

Why does the story still matter? In part because of what happened next. It was used in campaigns to reduce the right of citizens to take companies to court and to cap the amounts that juries can give. Those in favor of these reforms argued that frivolous lawsuits were raising costs for everyone. Those against them replied that the most famous example of a frivolous lawsuit was not frivolous at all.

The story is also a lesson in how facts can be changed in the telling. Most people who made jokes about it never heard about the burns, the complaints or the offer of eight hundred dollars. A difficult legal dispute was reduced to a single sentence: a woman spilled coffee on herself and became rich. That sentence was easy to remember, simple and false.

Today, coffee cups in many countries carry a small warning that what is inside is hot. For lawyers and journalists, the story is still a reminder to read the full story before deciding who is right.`,
      grammar: ["misplaced-modifiers"],
      names: ["United", "States"],
      glossed: ["drive-through", "grafts", "frivolous", "cap"],
      questions: [
        [
          ["What did the woman first ask the company to pay?", "那位女士最初要求公司支付什么？"],
          ["Her hospital bills of about twenty thousand dollars", "约两万美元的医疗费"],
          [
            ["Three million dollars", "三百万美元"],
            ["Eight hundred dollars", "八百美元"],
          ],
          [
            '"She asked the company to pay her hospital bills, about twenty thousand dollars. The company offered eight hundred."',
            "她请公司支付约两万美元的医疗费，公司只愿意给八百美元。",
          ],
        ],
        [
          ["What facts emerged at the trial?", "审判中揭示了哪些事实？"],
          ["The coffee was much hotter than usual, and the company had ignored complaints", "咖啡比一般的烫得多，而公司忽视了投诉"],
          [
            ["The woman had been driving the car at the time", "当时是那位女士在开车"],
            ["Nobody had ever complained about the coffee before", "以前从没有人投诉过咖啡"],
          ],
          [
            'The coffee was served "at a temperature far higher than most restaurants", and the company had received more than seven hundred complaints.',
            "咖啡的温度远高于大多数餐馆，而公司收到过七百多起投诉。",
          ],
        ],
        [
          ["Why does the writer call the popular version of the story misleading?", "作者为什么说这个故事流行的版本有误导性？"],
          ["It left out the burns, the complaints and the company's offer", "它省略了烫伤、投诉和公司的赔偿提议"],
          [
            ["The woman never actually went to court", "那位女士其实从未上法庭"],
            ["The jury awarded her nothing at all", "陪审团根本没有判给她任何赔偿"],
          ],
          [
            '"Most people who made jokes about it never heard about the burns, the complaints or the offer of eight hundred dollars."',
            "大多数拿这件事开玩笑的人从没听说过烫伤、投诉以及八百美元的提议。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-can-you-own-a-song",
      title: ["Can You Own a Song?", "一首歌能被拥有吗？"],
      body: `In 2015, a jury in Los Angeles ordered the singers of the hit song "Blurred Lines" to pay more than seven million dollars to the family of Marvin Gaye. The jury decided that the song had copied Gaye's 1977 song "Got to Give It Up". What made the case controversial was that the two songs did not share the same melody or lyrics. What they shared was a "feel": a similar rhythm, a similar party atmosphere, similar background sounds. Many musicians were worried. If a feel could be owned, they asked, how could anyone write anything new?

The case highlights a difficult question at the heart of copyright law. Copyright gives creators exclusive rights to their work for a long period, in many countries for the whole life of the author plus seventy years. During that time, nobody else may copy, perform or sell the work without being allowed to. The purpose is to reward creativity: if anyone could copy a song for free or a novel, it would be much harder for artists to earn a living.

But copyright protects only the specific expression of an idea, not the idea itself. Nobody can own the idea of a love song or a detective story. The challenge is deciding where the line falls. Western popular music uses a limited number of notes and chords, and many hit songs are built on the same few patterns of chords. Similar melodies can appear on their own, simply because there are only so many ways of putting notes together that sound good.

Courts have struggled with this. In some famous cases, writers of songs have been found guilty of "subconscious copying", meaning that they had heard a song years earlier and unknowingly copied it. In 2020, however, an American appeals court decided in favour of the band Led Zeppelin in a long dispute over their song "Stairway to Heaven", adding that the basic building blocks of music belong to everyone.

Technology has added new problems. Sampling, in which a short piece of an existing recording is reused in a new one, must be allowed and paid for, even if the sample is only a second or two long. More recently, artificial intelligence systems that can generate music in the style of a particular artist have raised questions that existing laws were not designed to answer. Can a style be protected? Who owns a song written by a machine that learned from thousands of others?

There is no simple answer. Too little protecting, and artists cannot earn a living. Too much, and the shared language of music, which every musician learns by copying others, becomes a minefield.`,
      names: [
        "Los",
        "Angeles",
        "Blurred",
        "Lines",
        "Marvin",
        "Gaye",
        "Gaye's",
        "Got",
        "Give",
        "It",
        "Up",
        "Western",
        "American",
        "Led",
        "Zeppelin",
        "Stairway",
        "Heaven",
      ],
      glossed: ["lyrics", "copyright", "chords", "chord", "subconscious", "unknowingly", "sampling", "minefield"],
      questions: [
        [
          ['Why was the "Blurred Lines" case controversial?', '"Blurred Lines"一案为什么有争议？'],
          ["The songs shared a feel, not the same melody or lyrics", "两首歌只是感觉相似，旋律和歌词并不相同"],
          [
            ["The singers admitted copying every word", "歌手承认抄袭了每一个字"],
            ["The jury did not listen to the songs", "陪审团没有听这两首歌"],
          ],
          [
            "\"The two songs did not share the same melody or lyrics. What they shared was a 'feel'.\"",
            '两首歌的旋律和歌词并不相同，相同的是一种"感觉"。',
          ],
        ],
        [
          ["What does copyright protect?", "版权保护什么？"],
          ["The specific expression of an idea", "一个想法的具体表达"],
          [
            ["Any idea for a song or story", "任何歌曲或故事的创意"],
            ["Every chord sequence in popular music", "流行音乐中的每一种和弦进行"],
          ],
          [
            '"Copyright protects only the specific expression of an idea, not the idea itself."',
            "版权只保护想法的具体表达，不保护想法本身。",
          ],
        ],
        [
          ["What new question has artificial intelligence raised?", "人工智能提出了什么新问题？"],
          ["Who owns music made by a machine that learned from other songs", "由用其他歌曲训练的机器创作的音乐归谁所有"],
          [
            ["Whether musicians should stop using computers", "音乐人是否应该停止使用电脑"],
            ["Whether old songs should be deleted", "是否应该删除老歌"],
          ],
          [
            '"Who owns a song written by a machine that learned from thousands of others?"',
            "一首由用成千上万首歌训练出来的机器写的歌归谁所有？",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-right-to-be-forgotten",
      title: ["The Right to Be Forgotten", "被遗忘权"],
      body: `In 1998, a Spanish newspaper published a short notice about a property auction. The house being sold belonged to a man called Mario Costeja González, who had fallen into debt. He later paid what he owed and moved on with his life. But years afterwards, whenever anyone searched for his name on Google, that old notice appeared near the top of the results. He felt it was unfair that a brief, outdated episode should define him forever, so he took his complaint all the way to the European Court of Justice.

In 2014, the court decided in his favour. It said that, under European law on protecting data, people can ask search engines to remove links to information about them that is "inadequate, irrelevant or no longer relevant". The newspaper article itself would remain online; it simply would no longer appear when someone searched for his name. The decision became known as the "right to be forgotten", and it has since been written into European law.

People who back this right argue that it restores something the internet has taken away. In the past, old newspaper stories gradually disappeared from public memory. Today, a photo that causes shame, a minor offence or a mistake made as a teenager can follow someone for life, affecting their chances of finding a job or a partner. People change, the argument goes, and they deserve the chance to move on.

Critics, including many journalists and free speech organisations, see serious dangers. They worry that people with power could use the right to hide information the public has a genuine interest in knowing, such as the past behaviour of a politician or the history of malpractice of a doctor. They also object to the fact that private companies like Google are left to make these difficult decisions, weighing privacy against the public interest, often with little transparency.

In practice, Google has received requests to remove more than five million links since 2014 and has agreed to about half of them. Requests are more likely to succeed when they concern private individuals and old, minor matters, and less likely when they concern public figures or serious crimes. A later decision limited the right to European versions of search engines, so the same links may still appear elsewhere in the world.

The United States places a much stronger emphasis on freedom of speech and has no general right to be forgotten, although some states have passed narrower laws, for example allowing young people to delete their own posts. The debate reflects a fundamental question for the digital age: in a world where nothing is ever deleted, who should decide what is remembered?`,
      names: ["Spanish", "Mario", "Costeja", "González", "Google", "European", "Court", "Justice", "United", "States"],
      glossed: ["auction", "inadequate", "irrelevant", "malpractice", "transparency"],
      questions: [
        [
          ["Why did Mario Costeja González complain?", "马里奥·科斯特哈·冈萨雷斯为什么投诉？"],
          ["An old notice about his debts still appeared when people searched his name", "搜索他的名字时仍会出现关于他欠债的旧公告"],
          [
            ["The newspaper had printed false information about him", "报纸刊登了关于他的虚假信息"],
            ["Google had refused to show his website", "谷歌拒绝显示他的网站"],
          ],
          [
            '"Whenever anyone searched for his name on Google, that old notice appeared near the top of the results."',
            "每当有人在谷歌上搜索他的名字，那条旧公告都出现在结果前列。",
          ],
        ],
        [
          ["What happens to the original article under the right to be forgotten?", "在被遗忘权之下，原来的文章会怎样？"],
          ["It stays online but is not linked from searches for the name", "它仍在网上，但搜索该姓名时不再出现链接"],
          [
            ["It is deleted from the newspaper's website", "它从报纸网站上被删除"],
            ["It is changed to remove the person's name", "文章被修改，删去此人的名字"],
          ],
          [
            '"The newspaper article itself would remain online; it simply would no longer appear when someone searched for his name."',
            "报纸文章本身仍留在网上，只是搜索他的名字时不再出现。",
          ],
        ],
        [
          ["What do critics worry about?", "批评者担心什么？"],
          ["People with power could hide information the public should know", "有权势的人可能隐藏公众应当知道的信息"],
          [
            ["Search engines will become too slow", "搜索引擎会变得太慢"],
            ["Newspapers will stop publishing notices", "报纸会停止刊登公告"],
          ],
          [
            '"They worry that people with power could use the right to hide information the public has a genuine interest in knowing."',
            "他们担心有权势的人会利用这项权利隐藏公众确实有权知道的信息。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-who-owns-the-moon",
      title: ["Who Owns the Moon?", "月球归谁所有？"],
      body: `When American astronauts planted a flag on the Moon in 1969, some people wondered whether the United States had just claimed it. It had not. Two years earlier, the United States, the Soviet Union and the United Kingdom had signed the Outer Space Treaty, which remains the foundation of international space law. It declares that outer space, including the Moon and other celestial bodies, "is not subject to national appropriation by claim of sovereignty". In other words, no country can own the Moon.

The treaty, now accepted by more than a hundred countries, also says that space should be used for peaceful purposes and for the benefit of all countries, and that nuclear weapons may not be put in orbit. These principles worked quite well for decades, when space was explored mainly by a few governments.

Today, the situation is changing fast. Private companies launch most of the satellites in space, and several countries, including China, the United States and India, have active plans to return to the Moon. Interest has grown in the resources of the Moon: water ice at its poles, which could provide drinking water, oxygen and rocket fuel for future missions, and rare minerals that might one day be dug out. This raises a question the treaty did not clearly answer. If no one can own the Moon, can anyone own what they take from it?

Different countries have given different answers. In 2015, the United States passed a law stating that American citizens may own resources they take from space. Those in favour argue that this is like catching fish in the open sea: nobody owns the ocean, but you can keep the fish you catch. Critics argue that such laws amount to appropriation by the back door, and that the benefits of space resources should be shared with more people, especially with countries that cannot afford their own space projects.

There are practical problems too. The best places on the Moon, such as craters at the poles that contain ice and receive almost constant light from the Sun on their edges, are few. If two missions want the same spot, who goes first? The United States has promoted a set of principles, called the Artemis Accords, signed by dozens of countries, while China and Russia are developing their own plans for a lunar research station with other partners.

The questions may seem distant, but decisions made in the coming decades could shape human activity beyond Earth for centuries. The challenge is to create rules that encourage people to explore while preventing conflict and ensuring that space remains, as the treaty says, "the province of all mankind".`,
      names: [
        "American",
        "United",
        "States",
        "Soviet",
        "Union",
        "Kingdom",
        "Outer",
        "Space",
        "Treaty",
        "China",
        "India",
        "Luxembourg",
        "Japan",
        "Artemis",
        "Accords",
        "Russia",
        "Antarctica",
      ],
      glossed: ["celestial", "appropriation", "sovereignty", "orbit", "craters", "lunar", "province", "mankind"],
      questions: [
        [
          ["What does the Outer Space Treaty say about the Moon?", "《外层空间条约》对月球有什么规定？"],
          ["No country can own it", "任何国家都不能拥有它"],
          [
            ["The first country to land there owns it", "第一个登陆的国家拥有它"],
            ["Only private companies may go there", "只有私营公司可以去"],
          ],
          ['"No country can own the Moon."', "任何国家都不能拥有月球。"],
        ],
        [
          ["Why is water ice at the Moon's poles valuable?", "月球两极的水冰为什么宝贵？"],
          ["It could provide water, oxygen and rocket fuel", "它可以提供水、氧气和火箭燃料"],
          [
            ["It can be sold as jewellery on Earth", "它能在地球上当珠宝卖"],
            ["It keeps the Moon from melting", "它让月球不会融化"],
          ],
          [
            '"Water ice at its poles, which could provide drinking water, oxygen and rocket fuel for future missions."',
            "两极的水冰可以为未来的任务提供饮用水、氧气和火箭燃料。",
          ],
        ],
        [
          ["How do supporters explain laws allowing people to own space resources?", "支持者怎样解释允许拥有太空资源的法律？"],
          ["It is like keeping the fish you catch in the open sea", "就像在公海捕鱼可以留下渔获"],
          [
            ["The Moon already belongs to the United States", "月球已经属于美国"],
            ["Space resources are of no real value", "太空资源没有实际价值"],
          ],
          ['"Nobody owns the ocean, but you can keep the fish you catch."', "没人拥有海洋，但你可以留下你捕到的鱼。"],
        ],
      ],
    }),
    passage({
      id: "b2-law-how-old-is-old-enough",
      title: ["How old is old enough?", "多大才算够大？"],
      body: `At what age should a person be held responsible for breaking the law? Every legal system has to answer this question, and the answers differ a great deal. In England and Wales, a child of ten can be charged with a crime and taken to court. In most of Europe, the minimum age of criminal responsibility is fourteen or fifteen. In China it is sixteen for most crimes, with a lower age for a few very serious ones. The United Nations Committee on the Rights of the Child has recommended that no country should set the age lower than fourteen.

The idea that children should be treated in a different way from adults is ancient. Roman law and medieval law both recognised that very young children could not be guilty of crimes, because they could not understand right and wrong in the way adults do. The question has always been where to draw the line, and on what basis.

Modern brain science has added to the debate. Research has shown that the brain continues to develop until about the age of twenty-five. The parts responsible for controlling impulses, planning and understanding consequences develop later than the parts connected with emotion and reward. Many experts argue that this means young people are less to blame for their actions and more able to change, and that the law should take this into account.

Courts in several countries have accepted this argument. In a series of decisions between 2005 and 2012, the Supreme Court of the United States decided that people who committed crimes before the age of eighteen could not be sentenced to death and could not be sentenced to life in prison without the chance of release.

Others urge caution. They point out that some young people commit very serious crimes, and that victims and their families deserve justice. Raising the age of responsibility, they argue, does not mean that nothing happens; it means that young offenders are dealt with by welfare and education systems rather than by criminal courts. Those who want a higher age reply that putting young children through criminal courts rarely reduces crime, and that early contact with the justice system makes it more likely that they will offend again.

Most legal systems have tried to find a middle way. Many have special youth courts with different procedures, protect the identity of young defendants, and focus on rehabilitation, education and repairing harm rather than on punishment. Whatever age a country chooses, the basic question remains the same: how can society both protect the public and give young people the chance to grow into responsible adults?`,
      names: [
        "England",
        "Wales",
        "Europe",
        "China",
        "United",
        "Nations",
        "Committee",
        "Rights",
        "Child",
        "Roman",
        "Supreme",
        "Court",
        "States",
      ],
      glossed: [
        "minimum",
        "criminal",
        "medieval",
        "impulses",
        "sentenced",
        "adolescent",
        "caution",
        "offenders",
        "offend",
        "welfare",
        "procedures",
        "defendants",
        "rehabilitation",
        "amends",
      ],
      questions: [
        [
          ["What has the United Nations committee recommended?", "联合国委员会建议了什么？"],
          ["No country should set the age lower than fourteen", "任何国家都不应把年龄定在十四岁以下"],
          [
            ["Every child of ten should go to court", "每个十岁的孩子都应上法庭"],
            ["The age should be eighteen everywhere", "各地都应定为十八岁"],
          ],
          ['"No country should set the age lower than fourteen."', "任何国家都不应把年龄定在十四岁以下。"],
        ],
        [
          ["What does brain science show about teenagers?", "脑科学对青少年有什么发现？"],
          ["The parts that control impulses develop later", "控制冲动的部分发育得更晚"],
          [
            ["Their brains stop growing at twelve", "他们的大脑十二岁就停止发育"],
            ["They understand risks better than adults", "他们比成人更懂风险"],
          ],
          [
            '"The parts responsible for controlling impulses, planning and understanding consequences develop later than the parts connected with emotion and reward."',
            "负责控制冲动、计划和理解后果的部分，比与情绪和奖励相关的部分发育得更晚。",
          ],
        ],
        [
          [
            "What do people who want a higher age say about criminal courts for young children?",
            "支持提高年龄的人怎样看待让幼童上刑事法庭？",
          ],
          ["It rarely reduces crime and makes offending again more likely", "很少能减少犯罪，还让再犯更可能发生"],
          [
            ["It is the best way to teach them", "这是教育他们的最好方法"],
            ["It always protects the victims", "它总能保护受害者"],
          ],
          [
            '"Putting young children through criminal courts rarely reduces crime, and early contact with the justice system makes it more likely that they will offend again."',
            "让幼童经历刑事审判很少能减少犯罪，过早接触司法系统反而让他们更可能再犯。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-left-or-right",
      title: ["Left or right?", "靠左还是靠右？"],
      body: `In about a third of the world, including Britain, Japan, India, Australia and Hong Kong, cars drive on the left. In the rest, including mainland China, the United States and most of Europe, they drive on the right. For a visitor, the difference can be hard to get used to and even dangerous. But how did the world come to be divided in this way, and why has it not simply chosen one side?

Experts on history believe that for much of the past, people on horseback or on foot tended to keep to the left. Most people are right-handed, and keeping left meant that the sword hand of a rider was on the side of oncoming strangers. There is evidence of this from Roman times: a road leading to an ancient Roman stone quarry in Britain shows deeper tracks on one side, suggesting that loaded carts kept left.

Things changed in the eighteenth century, especially in France and the United States. Large wagons pulled by several pairs of horses had no seat for a driver; instead, the driver sat on the horse at the back on the left, so that he could control the others with his right hand. From there, it was easier to judge the distance from oncoming wagons if they passed on the left, so traffic kept right. In France, a rule to keep right was introduced in Paris around 1795, and as Napoleon conquered much of Europe, the rule spread with his armies. Countries that resisted him, such as Britain, kept to the left.

The British Empire then spread driving on the left to many of its colonies, which is why former colonies such as India, Kenya, Malaysia and Australia still keep left today. Japan never became a British colony, but it adopted driving on the left in part because its first railways were built with British help.

Changing sides is possible but difficult. The most famous example is Sweden. On a Sunday morning in September 1967, after years of planning, all traffic stopped, moved carefully to the other side of the road and started again. In fact, the number of accidents fell for a while afterwards, probably because drivers were extra careful. In 2009, the island nation of Samoa switched in the other direction, to the left, so that people could buy cheaper used cars from Australia and Japan.

Within China itself, drivers crossing between Hong Kong or Macau and the mainland must switch sides at the border. Special road designs and signs help them do so without danger. It is a small daily reminder that even the most ordinary rules often have a long and strange history.`,
      names: [
        "Britain",
        "Japan",
        "India",
        "Australia",
        "Hong",
        "Kong",
        "China",
        "United",
        "States",
        "Europe",
        "Roman",
        "France",
        "Paris",
        "Napoleon",
        "British",
        "Empire",
        "Kenya",
        "Malaysia",
        "Sweden",
        "Samoa",
        "Macau",
      ],
      glossed: ["rider", "horseback", "right-handed", "sword", "oncoming", "quarry", "carts", "wagons", "colonies", "colony", "mainland"],
      questions: [
        [
          ["Why might riders in the past have kept to the left?", "过去骑马的人为什么可能靠左行？"],
          ["Their sword hand would face oncoming strangers", "他们拿剑的手会朝向迎面而来的陌生人"],
          [
            ["The left side of the road was always cleaner", "路的左边总是更干净"],
            ["Kings ordered everyone to do it", "国王下令所有人这样做"],
          ],
          [
            '"Most people are right-handed, and keeping left meant that the sword hand of a rider was on the side of oncoming strangers."',
            "大多数人惯用右手，靠左行意味着骑手拿剑的手朝向迎面而来的陌生人。",
          ],
        ],
        [
          ["How did driving on the right spread across Europe?", "靠右行驶是怎样在欧洲传开的？"],
          ["With the armies of Napoleon", "随着拿破仑的军队"],
          [
            ["Through British colonies", "通过英国殖民地"],
            ["Through the first railways", "通过最早的铁路"],
          ],
          [
            '"As Napoleon conquered much of Europe, the rule spread with his armies."',
            "随着拿破仑征服欧洲大部分地区，这条规则随他的军队传开了。",
          ],
        ],
        [
          ["Why did Samoa change to driving on the left?", "萨摩亚为什么改成靠左行驶？"],
          ["So people could buy cheaper used cars from Australia and Japan", "让人们能从澳大利亚和日本买到更便宜的二手车"],
          [
            ["Because Sweden asked it to", "因为瑞典要求它这样做"],
            ["To reduce the number of accidents", "为了减少事故"],
          ],
          [
            '"Samoa switched in the other direction, to the left, so that people could buy cheaper used cars from Australia and Japan."',
            "萨摩亚反向改为靠左，好让人们买到澳大利亚和日本更便宜的二手车。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-owning-an-idea",
      title: ["Owning an idea", "拥有一个想法"],
      body: `If you invent a new machine, a new medicine or a new way of making something, the law in most countries allows you to apply for a patent. A patent gives the inventor the exclusive right to make, use and sell the invention for a limited period, usually twenty years. In return, the inventor must publish a full description of how the invention works, so that once the patent ends, anyone can use it.

The idea of patents is old. The Republic of Venice passed one of the first patent laws in 1474, giving inventors ten years in which no one could copy them. England followed in 1624, and the United States wrote the principle into its constitution in 1787, giving Congress the power to protect the work of inventors "to promote the progress of science and useful arts". Today, most countries have patent systems, and the World Trade Organization requires its members to provide patents. China, which established its patent system in 1985, now receives more patent applications than any other country.

The argument for patents is economic. Inventing something new can be expensive and full of risk. Developing a new medicine, for example, may cost more than a billion dollars and take more than ten years. If competitors could simply copy the result as soon as it appeared, few companies would invest in research. A patent allows the inventor to earn back the cost of development, and the rule that inventors must publish spreads knowledge that might otherwise remain secret.

But patents also have costs. While a patent is in force, the inventor can charge high prices, since there is no competition. This has been especially controversial for medicines. In the early years of this century, millions of people with HIV in Africa could not afford patented drugs that cost thousands of dollars a year. After international pressure, and the production of cheaper generic versions in countries such as India, prices fell dramatically.

Critics also argue that the system is sometimes abused. Some patents are given for ideas that are obvious or not clear. Companies known as "patent trolls" buy patents not to make anything but to demand money from other companies, threatening expensive court cases.

Most experts agree that patents encourage some kinds of innovation, especially in medicine and chemistry, where copying is easy and development is expensive. But they disagree about how strong patents should be, and for how long. The challenge is to reward inventors without preventing others from building on their ideas, since, as the scientist Isaac Newton once wrote, progress is made by "standing on the shoulders of giants".`,
      names: [
        "Republic",
        "Venice",
        "England",
        "United",
        "States",
        "Congress",
        "World",
        "Trade",
        "Organization",
        "China",
        "HIV",
        "Africa",
        "India",
        "COVID-19",
        "Isaac",
        "Newton",
      ],
      glossed: [
        "giants",
        "patent",
        "patents",
        "patented",
        "inventor",
        "inventors",
        "exclusive",
        "constitution",
        "generic",
        "covid",
        "pandemic",
        "vaccines",
        "suspended",
        "trolls",
        "smartphone",
        "innovation",
        "chemistry",
      ],
      questions: [
        [
          ["What must an inventor do in return for a patent?", "作为获得专利的回报，发明人必须做什么？"],
          ["Publish a full description of how the invention works", "公布发明如何工作的详细说明"],
          [
            ["Give the invention to the government", "把发明交给政府"],
            ["Sell it at a low price", "低价出售"],
          ],
          [
            '"The inventor must publish a full description of how the invention works, so that once the patent ends, anyone can use it."',
            "发明人必须公布发明如何工作的详细说明，这样专利到期后人人都能使用。",
          ],
        ],
        [
          ["Why are patents said to encourage research?", "为什么说专利能鼓励研究？"],
          ["They let inventors earn back the cost of development", "它们让发明人收回研发成本"],
          [
            ["They make inventions cheaper for everyone", "它们让发明对每个人都更便宜"],
            ["They stop anyone from publishing research", "它们阻止任何人发表研究"],
          ],
          ['"A patent allows the inventor to earn back the cost of development."', "专利让发明人能收回研发成本。"],
        ],
        [
          ['What do "patent trolls" do?', '"专利流氓"做什么？'],
          ["Buy patents to demand money from other companies", "购买专利向其他公司索要钱财"],
          [
            ["Invent new medicines", "发明新药"],
            ["Help poor countries buy drugs", "帮助穷国购买药品"],
          ],
          [
            "\"Companies known as 'patent trolls' buy patents not to make anything but to demand money from other companies.\"",
            '被称为"专利流氓"的公司买专利不是为了制造什么，而是为了向其他公司索要钱财。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-laws-for-animals",
      title: ["Laws for animals", "保护动物的法律"],
      body: `For most of history, the law treated animals as property, no different in principle from a table or a cart. An owner could do almost anything to an animal, and harming an animal that belonged to another person was a crime only because it damaged their property. That began to change in the nineteenth century. In 1822, the British Parliament passed one of the first laws in the world against cruelty to animals, protecting cattle, horses and sheep from being beaten or mistreated. Two years later, a group of reformers set up a society to enforce it, which still exists today as the RSPCA.

Since then, animal welfare laws have spread to most countries. They usually make it a crime to cause suffering that is not needed to animals and require owners to provide food, water, shelter and care. In the European Union, for example, cages for hens that were too small for them to move about were banned in 2012, and selling cosmetics tried on animals was banned in 2013.

The key question for lawmakers has been which animals should be protected and why. The English philosopher Jeremy Bentham argued in 1789 that the important question was not "Can they reason?" nor "Can they talk?" but "Can they suffer?" Modern science has strengthened this argument. There is strong evidence that mammals and birds feel pain, and growing evidence that fish, octopuses and even crabs and lobsters do too. In 2022, the United Kingdom passed a law that recognised animals as sentient, able to have feelings, and included octopuses, crabs and lobsters for the first time, after a scientific review found evidence that they could feel pain.

Some campaigners go further. They argue that animals should have legal rights, not just laws that protect them. In 2015, a court in Argentina gave an orangutan called Sandra some legal rights as a "non-human person", and she was later moved from a zoo to a sanctuary. But courts in other countries, including the United States, have refused to recognise animals such as chimpanzees as legal persons.

The laws also reflect cultural differences. Practices that are accepted in one country may be illegal in another, from bullfighting to eating certain animals. In China, there is no single national animal welfare law, although laws protect wildlife and some cities have rules for owning pets.

Critics point out that the strongest laws often apply to pets, while the billions of animals raised for food receive much less. Many argue that the real test of animal welfare law is not how it treats the animals we love, but how it treats the ones we rarely see.`,
      names: [
        "British",
        "Parliament",
        "RSPCA",
        "European",
        "Union",
        "English",
        "Jeremy",
        "Bentham",
        "United",
        "Kingdom",
        "Argentina",
        "Sandra",
        "States",
        "China",
      ],
      glossed: [
        "philosopher",
        "persons",
        "cruelty",
        "cattle",
        "mistreated",
        "reformers",
        "enforce",
        "welfare",
        "regulate",
        "hens",
        "cosmetics",
        "lawmakers",
        "mammals",
        "octopuses",
        "crabs",
        "lobsters",
        "sentient",
        "campaigners",
        "orangutan",
        "non-human",
        "sanctuary",
        "chimpanzees",
        "bullfighting",
        "wildlife",
      ],
      questions: [
        [
          ["How did the law treat animals for most of history?", "历史上大多数时候，法律怎样看待动物？"],
          ["As property, like a table or a cart", "作为财产，就像桌子或推车"],
          [
            ["As members of the family", "作为家庭成员"],
            ["As persons with rights", "作为有权利的人"],
          ],
          [
            '"The law treated animals as property, no different in principle from a table or a cart."',
            "法律把动物当作财产，原则上和桌子或推车没什么不同。",
          ],
        ],
        [
          ["What question did Jeremy Bentham think was most important?", "杰里米·边沁认为最重要的问题是什么？"],
          ["Can they suffer?", "它们能感受痛苦吗？"],
          [
            ["Can they talk?", "它们会说话吗？"],
            ["Can they reason?", "它们会推理吗？"],
          ],
          [
            "\"The important question was not 'Can they reason?' nor 'Can they talk?' but 'Can they suffer?'\"",
            '重要的问题不是"它们会推理吗"或"它们会说话吗"，而是"它们能感受痛苦吗"。',
          ],
        ],
        [
          ["What did the United Kingdom do in 2022?", "英国在 2022 年做了什么？"],
          ["It recognised animals, including octopuses and crabs, as able to have feelings", "它承认包括章鱼和螃蟹在内的动物有感受"],
          [
            ["It banned all pets", "它禁止了所有宠物"],
            ["It gave chimpanzees legal rights", "它赋予黑猩猩法律权利"],
          ],
          [
            '"The United Kingdom passed a law that recognised animals as sentient ... and included octopuses, crabs and lobsters for the first time."',
            "英国通过法律，正式承认动物有感知能力，并首次把章鱼、螃蟹和龙虾包括在内。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-right-to-stay-silent",
      title: ["The right to stay silent", "保持沉默的权利"],
      body: `"You have the right to remain silent. Anything you say can and will be used against you in a court of law." These words, familiar from many American films, are known as the Miranda warning. They come from a decision of the United States Supreme Court in 1966, and they express one of the most important principles of criminal justice in many countries: that a person accused of a crime should not have to help prove their own guilt.

In England in the seventeenth century, people accused of religious or political crimes could be brought before special courts and made to take an oath and answer questions about their beliefs. A man called John Lilburne refused to take the oath in 1637 and was whipped and imprisoned. His case became famous, and over time English courts accepted that no one should be compelled to accuse themselves. The principle later appeared in the Fifth Amendment to the United States Constitution, adopted in 1791.

The Miranda case itself concerned a man called Ernesto Miranda, who was arrested in Arizona in 1963 and confessed to serious crimes after two hours of police interviews. He had not been told that he could stay silent or ask for a lawyer. The Supreme Court decided that his confession could not be used, and that police must inform suspects of their rights before asking them questions. Many police officers at the time were afraid that the decision would make it impossible to solve crimes. In practice, most suspects still choose to talk, even after hearing the warning.

Why is the right considered so important? One reason is the danger of false confessions. Research has shown that innocent people sometimes confess to crimes they did not commit, especially after long, stressful interviews, when they are tired, frightened or confused, or when they are young or have learning difficulties. The right to silence, together with the right to a lawyer, is meant to protect people from pressure that could produce such confessions.

Rules differ between countries. In England and Wales, a law passed in 1994 changed the traditional warning: suspects still have the right to remain silent, but courts may draw conclusions if they later rely on facts that they failed to mention when asked. Some critics argue that this makes the right weaker; others say it prevents suspects from inventing stories at the last minute.

The balance is difficult. Societies want crimes to be solved and the guilty to be punished, but they also want to avoid punishing the innocent. The right to stay silent is one of the ways in which the law tries to protect that balance.`,
      names: [
        "American",
        "Miranda",
        "United",
        "States",
        "Supreme",
        "Court",
        "England",
        "John",
        "Lilburne",
        "English",
        "Fifth",
        "Amendment",
        "Constitution",
        "Ernesto",
        "Arizona",
        "DNA",
        "Wales",
      ],
      glossed: [
        "criminal",
        "guilt",
        "oath",
        "truthfully",
        "conviction",
        "whipped",
        "imprisoned",
        "compelled",
        "confessed",
        "confession",
        "confessions",
        "suspects",
        "stressful",
      ],
      questions: [
        [
          ["What does the Miranda warning tell a person?", "米兰达警告告诉人们什么？"],
          ["That they have the right to remain silent", "他们有权保持沉默"],
          [
            ["That they must answer every question", "他们必须回答每个问题"],
            ["That they will be found guilty", "他们会被判有罪"],
          ],
          ['"You have the right to remain silent."', "你有权保持沉默。"],
        ],
        [
          ["Why did the Supreme Court say Miranda's confession could not be used?", "最高法院为什么说米兰达的供词不能用？"],
          ["He had not been told about his rights", "没有人告诉他他的权利"],
          [
            ["He had not committed any crime", "他没有犯任何罪"],
            ["He confessed in another country", "他在别的国家认罪"],
          ],
          ['"He had not been told that he could stay silent or ask for a lawyer."', "没有人告诉他可以保持沉默或请律师。"],
        ],
        [
          ["Why might innocent people confess to crimes?", "为什么无辜的人可能认罪？"],
          ["After long, stressful interviews they may be tired, frightened or confused", "经过长时间紧张的审问，他们可能疲惫、害怕或困惑"],
          [
            ["They want to become famous", "他们想出名"],
            ["They are paid to confess", "有人付钱让他们认罪"],
          ],
          [
            '"Especially after long, stressful interviews, when they are tired, frightened or confused."',
            "特别是在长时间紧张的审问之后，他们疲惫、害怕或困惑时。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-who-owns-the-sea",
      title: ["Who owns the sea?", "大海归谁所有？"],
      body: `The oceans cover more than seventy percent of the surface of the Earth. They contain fish that feed billions of people, oil and gas under the seabed, and the routes that carry most of the trade between countries. But who has the right to use them? For centuries, this question caused conflict between nations, and it is still a source of tension today.

In the early seventeenth century, the Dutch lawyer Hugo Grotius argued in a famous book that the sea should be free to all nations, because it was too vast to be owned and its resources seemed unlimited. Other countries, including England, argued that a nation could control the seas near its coast. A compromise gradually developed. Each country controlled a narrow belt of sea along its coast, usually three nautical miles wide, which was said to be about the distance a cannon could fire. Beyond that lay the "high seas", open to everyone.

In the twentieth century, this system came under pressure. New technology made it possible to drill for oil far offshore and for large fishing fleets to work in distant seas. Countries began to claim larger areas, and disputes broke out. Between 1958 and 1976, for example, Britain and Iceland had a series of conflicts over fishing rights, known as the "Cod Wars", in which ships rammed each other.

After years of negotiation, the United Nations Convention on the Law of the Sea was agreed in 1982. Under the convention, a country controls its territorial sea up to twelve nautical miles from its coast, where its laws apply almost as on land, although foreign ships have the right of "innocent passage". Beyond that, a country has an exclusive economic zone of up to two hundred nautical miles, in which it alone has the right to fish and to use resources such as oil and gas. The high seas beyond remain open to all, and the mineral resources of the deep seabed are described as the "common heritage of mankind".

The convention has been signed by more than one hundred and sixty countries and the European Union, although the United States, while following most of its rules, has never formally joined.

Many challenges remain. Countries still disagree about borders at sea, particularly around islands. Illegal fishing is common on the high seas, where enforcement is difficult. In 2023, countries agreed a new treaty to protect sea life in areas beyond national control, which cover more than sixty percent of the oceans. As climate change melts the ice in the Arctic, new shipping routes and resources are opening up, raising new questions about who has the right to use them.`,
      names: [
        "Earth",
        "Dutch",
        "Hugo",
        "Grotius",
        "England",
        "Britain",
        "Iceland",
        "Cod",
        "Wars",
        "United",
        "Nations",
        "Convention",
        "Law",
        "Sea",
        "European",
        "Union",
        "States",
        "Arctic",
      ],
      glossed: [
        "fishing",
        "shipping",
        "oceans",
        "seabed",
        "routes",
        "tension",
        "vast",
        "resources",
        "unlimited",
        "compromise",
        "nautical",
        "cannon",
        "drill",
        "offshore",
        "fleets",
        "disputes",
        "rammed",
        "negotiation",
        "constitution",
        "territorial",
        "passage",
        "exclusive",
        "zone",
        "mineral",
        "heritage",
        "mankind",
        "formally",
        "enforcement",
        "treaty",
      ],
      questions: [
        [
          ["What did Hugo Grotius argue?", "胡果·格劳秀斯主张什么？"],
          ["The sea should be free to all nations", "海洋应对所有国家开放"],
          [
            ["Each nation should own the whole ocean", "每个国家都应拥有整片海洋"],
            ["Fishing should be banned", "应该禁止捕鱼"],
          ],
          [
            '"The sea should be free to all nations, because it was too vast to be owned."',
            "海洋应对所有国家开放，因为它太广阔，不可能被占有。",
          ],
        ],
        [
          ["What is an exclusive economic zone?", "什么是专属经济区？"],
          [
            "An area up to 200 nautical miles where only that country may fish and use resources",
            "最远 200 海里内只有该国能捕鱼和利用资源的区域",
          ],
          [
            ["An area where any country may fish", "任何国家都能捕鱼的区域"],
            ["A zone of three nautical miles", "三海里宽的区域"],
          ],
          [
            '"A country has an exclusive economic zone of up to two hundred nautical miles, in which it alone has the right to fish and to use resources."',
            "一个国家拥有最远两百海里的专属经济区，只有它有权在其中捕鱼和利用资源。",
          ],
        ],
        [
          ["What did the 2023 treaty aim to do?", "2023 年的条约旨在做什么？"],
          ["Protect sea life in areas beyond national control", "保护国家管辖范围以外海域的海洋生物"],
          [
            ["Give the Arctic to one country", "把北极给一个国家"],
            ["End all shipping", "停止所有航运"],
          ],
          [
            '"Countries agreed a new treaty to protect sea life in areas beyond national control."',
            "各国达成新条约，保护国家管辖范围以外海域的海洋生物。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-laws-on-the-stone",
      title: ["The laws on the stone", "刻在石头上的法律"],
      body: `In the winter of 1901, French archaeologists working at Susa, in what is now Iran, discovered a tall black stone covered with tiny writing. It turned out to be one of the most famous documents in the history of law: the code of Hammurabi, a king of Babylon in ancient Mesopotamia around 1792 to 1750 BC.

At the top of the stone, Hammurabi is shown standing before Shamash, the god of the sun and of justice. Below are nearly three hundred laws, written in cuneiform in the Akkadian language. The introduction explains that the gods had chosen Hammurabi "to bring about the rule of righteousness in the land, to destroy the wicked and the evil, so that the strong should not harm the weak".

The laws cover a remarkable range of everyday life: trade, debts, rents, marriage, divorce, inheritance, slavery, theft, injuries and the work of doctors, farmers and those who built houses. For example, if a man built a house badly and it fell down and killed the owner, the man who built it was to be put to death. If a doctor caused a patient to lose an eye during an operation, his hand was to be cut off.

The code is famous for the principle often summarised as "an eye for an eye". If a man destroyed the eye of another man of the same class, his own eye was to be destroyed. But punishments depended on social status. Harming a free man was punished more severely than harming a commoner or a slave, and often a fine was paid instead. To people today, many punishments seem cruel, and the code treated people very unequally.

Yet the code also contains ideas that remain important today. The laws were written down and displayed in public, so that people could know them. The introduction speaks of protecting the weak, including widows and orphans. Some laws set out the idea that a person accused of a crime should be judged on evidence, and false accusers could be punished.

The code of Hammurabi was not the first written law; older codes from Mesopotamia have been found, although they survive only in pieces. Historians also debate how far it was actually used in courts, or whether it was mainly meant to show the wisdom of the king. Nevertheless, it remains one of the earliest and most complete examples of a ruler trying to set down rules that apply to everyone, in writing, for all to see. The idea that laws should be public and known in advance is one of the foundations of the rule of law.`,
      names: ["French", "Susa", "Iran", "Hammurabi", "Babylon", "Mesopotamia", "BC", "Louvre", "Paris", "Shamash", "Akkadian"],
      glossed: [
        "historians",
        "archaeologists",
        "code",
        "codes",
        "ancient",
        "cuneiform",
        "righteousness",
        "wicked",
        "evil",
        "rents",
        "divorce",
        "inheritance",
        "slavery",
        "injuries",
        "summarised",
        "severely",
        "commoner",
        "slave",
        "cruel",
        "unequally",
        "displayed",
        "widows",
        "orphans",
        "accusers",
        "professionals",
      ],
      questions: [
        [
          ["What is shown at the top of the stone?", "石碑顶部刻画了什么？"],
          ["Hammurabi standing before the god of the sun and justice", "汉谟拉比站在太阳与正义之神面前"],
          [
            ["A map of Babylon", "巴比伦地图"],
            ["A list of kings", "国王名单"],
          ],
          [
            '"At the top of the stone, Hammurabi is shown standing before Shamash, the god of the sun and of justice."',
            "石碑顶部刻着汉谟拉比站在太阳与正义之神沙玛什面前。",
          ],
        ],
        [
          ["How did punishments depend on social status?", "惩罚怎样取决于社会地位？"],
          ["Harming a free man was punished more severely", "伤害自由人受到的惩罚更重"],
          [
            ["Everyone was punished in exactly the same way", "每个人受到完全相同的惩罚"],
            ["Only slaves were punished", "只有奴隶受罚"],
          ],
          [
            '"Harming a free man was punished more severely than harming a commoner or a slave."',
            "伤害自由人比伤害平民或奴隶受到的惩罚更重。",
          ],
        ],
        [
          ["Why is it important that the laws were displayed in public?", "为什么公开展示法律很重要？"],
          ["So that people could know them", "让人们能够知道法律"],
          [
            ["So that the king could change them", "让国王能修改它们"],
            ["So that visitors would pay to see them", "让游客付钱参观"],
          ],
          [
            '"The laws were written down and displayed in public, so that people could know them."',
            "法律被写下来公开展示，让人们能够知道。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-should-voting-be-required",
      title: ["Should voting be required by law?", "投票应该是法律义务吗？"],
      body: `In most democracies, voting is a right but not a duty. Citizens can choose whether to vote or stay at home. In about twenty countries, however, voting is required by law. The best known example is Australia, where voters who fail to vote without a valid reason can be fined. The policy raises an interesting question: should citizens be required to take part in choosing their government?

Australia introduced compulsory voting for national elections in 1924, after the share of people voting had fallen below sixty percent. At the next election, it rose to over ninety percent, and it has remained around ninety percent ever since. The fine is small, around twenty Australian dollars for a first offence, and voters can give reasons such as illness or travel. Strictly speaking, what is required is attendance at a polling station and having your name recorded; what is written on the ballot is secret, and some people hand in blank papers. Other countries with compulsory voting include Brazil, Argentina, Singapore and Uruguay, although enforcement varies a great deal.

Those in favour make several arguments. First, high turnout makes election results more representative of the whole population. In countries where voting is voluntary, people who are young, poor or have less education tend to vote less, so politicians may pay less attention to their needs. When everyone votes, parties must appeal to the whole electorate, not only to those most likely to vote. Second, those in favour argue that voting is a civic duty, like paying taxes or serving on a jury, and that a small duty of this kind is reasonable in return for the benefits of democracy. Third, compulsory voting may reduce the influence of extreme groups, because parties do not need to rely on their most passionate followers.

Opponents raise serious objections. Many argue that freedom includes the freedom not to take part, and that making people vote is a form of compelled speech. Critics also worry that people who are not interested in politics will vote randomly or without information, adding "noise" to the results. And research on whether compulsory voting changes policies or makes citizens better informed has produced mixed results.

There are also practical matters. Compulsory voting works best when voting is easy: when elections are held at weekends, polling stations are close, and postal or early voting is available.

Whether compulsory voting is a good idea depends in part on what people believe democracy is for. If its purpose is to reflect the will of all citizens, compulsory voting has strong arguments in its favour. If it is mainly about protecting individual freedom, the case is weaker.`,
      names: ["Australia", "Australian", "Belgium", "Brazil", "Argentina", "Singapore", "Uruguay", "Saturdays"],
      glossed: [
        "democracies",
        "democracy",
        "citizens",
        "voters",
        "valid",
        "fined",
        "compulsory",
        "offence",
        "strictly",
        "attendance",
        "polling",
        "ballot",
        "blank",
        "enforcement",
        "turnout",
        "representative",
        "voluntary",
        "politicians",
        "appeal",
        "electorate",
        "civic",
        "extreme",
        "passionate",
        "polls",
        "opponents",
        "objections",
        "compelled",
        "randomly",
        "postal",
        "registration",
        "automatic",
        "individual",
      ],
      questions: [
        [
          ["What happened after Australia introduced compulsory voting?", "澳大利亚实行强制投票后发生了什么？"],
          ["The share of people voting rose to over ninety percent", "投票比例升至九成以上"],
          [
            ["Fewer people voted", "投票的人更少了"],
            ["Elections were stopped", "选举被停止了"],
          ],
          ['"At the next election, it rose to over ninety percent."', "在下一次选举中，投票率升到了九成以上。"],
        ],
        [
          ["What is actually required of Australian voters?", "澳大利亚选民实际上必须做什么？"],
          ["To attend a polling station and have their name recorded", "到投票站并登记划名"],
          [
            ["To vote for the government", "投票给政府"],
            ["To write their name on the ballot", "在选票上写名字"],
          ],
          [
            '"What is required is attendance at a polling station and having your name recorded; what is written on the ballot is secret."',
            "要求的是到投票站并登记划名；选民在选票上写什么是保密的。",
          ],
        ],
        [
          ["What do opponents of compulsory voting argue?", "反对强制投票的人有什么理由？"],
          ["Freedom includes the freedom not to take part", "自由包括不参与的自由"],
          [
            ["Voting is too expensive", "投票太花钱"],
            ["Elections should be held every year", "选举应该每年举行"],
          ],
          ['"Many argue that freedom includes the freedom not to take part."', "许多人认为自由包括不参与的自由。"],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-belt-that-saves-lives",
      title: ["The belt that saves lives", "救命的安全带"],
      body: `Every time you get into a car, you probably fasten your seat belt without thinking. It is one of the simplest safety devices ever invented, and one of the most useful. Yet for decades, many drivers refused to wear one, and it took laws, campaigns and fines to change their behaviour.

Early cars had no seat belts. Some were offered at extra cost by the middle of the century, but they were simple belts across the lap, which could cause serious internal injuries in a crash. In 1959, a Swedish engineer at Volvo, Nils Bohlin, designed the three point seat belt, which crosses both the chest and the lap and is fastened beside the hip with one hand. It spread the force of a crash across the strongest parts of the body. Volvo made an unusual decision: it made the design freely available to other car companies, believing that its value for safety was too great to keep to itself.

But having seat belts in cars was not enough; people had to wear them. For years, many people did not. They found belts uncomfortable, thought they would be trapped in a burning car, or believed that careful drivers did not need them. In 1970, the state of Victoria in Australia became the first place in the world to make wearing seat belts compulsory. Britain made it compulsory for front seat passengers in 1983, and later for those in the back.

The laws worked. In many countries, the share of people wearing seat belts rose from a minority to well over ninety percent. Research suggests that wearing a seat belt reduces the risk of death for people in the front seats of a car by about forty-five percent.

The debate about seat belt laws raised an important legal question. Some people argued that the state had no right to force adults to protect themselves, since a driver who does not wear a belt mainly risks his or her own life. Those in favour replied that injuries also affect others: passengers in the back can be thrown forward and kill the people in front, and society pays for hospitals and lost work.

Seat belt laws became a model for other public health measures, such as laws on motorcycle helmets, smoking in public places and child car seats. They show how law can change behaviour, and how behaviour, once changed, can become a habit that people no longer question.

Today, cars have many other safety features, such as airbags. But airbags are designed to work together with seat belts, not to replace them. The simple belt invented in 1959 remains the most important safety device in the car.`,
      names: ["Swedish", "Volvo", "Nils", "Bohlin", "Victoria", "Australia", "Britain", "World", "Health", "Organization"],
      glossed: [
        "fasten",
        "fastened",
        "devices",
        "device",
        "decades",
        "campaigns",
        "fines",
        "lap",
        "internal",
        "injuries",
        "crash",
        "crashes",
        "chest",
        "hip",
        "freely",
        "uncomfortable",
        "trapped",
        "compulsory",
        "passengers",
        "minority",
        "estimates",
        "measure",
        "measures",
        "legal",
        "attitudes",
        "motorcycle",
        "helmets",
        "airbags",
      ],
      questions: [
        [
          ["What was special about Nils Bohlin's seat belt?", "尼尔斯·博林的安全带有什么特别之处？"],
          ["It crossed the chest and lap and spread the force of a crash", "它斜跨胸部和腰部，分散撞击力"],
          [
            ["It was made of metal", "它是金属做的"],
            ["It only crossed the lap", "它只系在腰部"],
          ],
          [
            '"The three point seat belt, which crosses both the chest and the lap ... spread the force of a crash across the strongest parts of the body."',
            "三点式安全带斜跨胸部和腰部，把撞击力分散到身体最结实的部位。",
          ],
        ],
        [
          ["What did Volvo do with the design?", "沃尔沃怎样处理这个设计？"],
          ["It made it freely available to other car companies", "免费提供给其他汽车厂商"],
          [
            ["It kept it secret", "把它保密"],
            ["It sold it at a high price", "高价出售"],
          ],
          ['"It made the design freely available to other car companies."', "它把设计免费提供给其他汽车厂商。"],
        ],
        [
          [
            "How did those in favour answer those who said adults should decide for themselves?",
            '支持者怎样回应"成年人应自己决定"的观点？',
          ],
          ["Injuries also affect others, such as passengers and society", "伤害也会影响他人，比如乘客和社会"],
          [
            ["Seat belts are cheap", "安全带很便宜"],
            ["Cars are too fast", "汽车太快"],
          ],
          ['"Those in favour replied that injuries also affect others."', "支持者回应说，伤害也会影响他人。"],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-great-charter",
      title: ["The great charter", "大宪章"],
      body: `In June 1215, in a meadow called Runnymede beside the River Thames, King John of England met a group of rebellious barons and agreed to a document that would later become one of the most famous in the history of law. It was called Magna Carta, Latin for "Great Charter". Its central idea, that even the king must obey the law, has inspired people around the world for eight hundred years.

King John was very unpopular. He had lost most of his lands in France in a series of military defeats, and to pay for his wars he made his barons, the rich landowners of the kingdom, pay heavy taxes. He also used his power badly, seizing property and imprisoning people without trial. In 1215, a group of barons rebelled and took London. John had to negotiate.

The charter they agreed contained sixty-three clauses. Most dealt with specific complaints of the time: taxes, inheritance, the rights of widows, forests, fish traps in rivers and the standard measures for wine and cloth. But a few clauses expressed principles of lasting value. The most famous, clause thirty-nine, stated that no free man should be arrested, imprisoned, have his property taken or be harmed "except by the lawful judgment of his equals or by the law of the land".

In the short term, Magna Carta failed. Within weeks, John persuaded the Pope to declare it invalid, and civil war broke out. But the charter did not disappear. It was reissued, with changes, by later kings, and a version from 1225 became part of English law. Over the following centuries, it was used again and again by people who wanted to limit the power of rulers. In the seventeenth century, lawyers and members of Parliament who opposed the Stuart kings argued that Magna Carta protected the ancient liberties of all English people, not only the barons.

The charter also influenced the founders of the United States. Its ideas can be seen in the Constitution and the Bill of Rights, including the right to a fair trial and the principle that government must follow the law.

Historians point out that the original charter was a practical agreement between a king and his richest subjects, not a declaration of rights for everyone. Most people in England at the time were not free men and gained little from it. Yet its value lies less in what it first said than in what later generations made of it. Today, only three of its clauses remain part of English law, but the idea that no one is above the law remains at the heart of democratic government.`,
      names: [
        "June",
        "Runnymede",
        "River",
        "Thames",
        "King",
        "John",
        "England",
        "Magna",
        "Carta",
        "Latin",
        "Great",
        "Charter",
        "France",
        "London",
        "Pope",
        "English",
        "Parliament",
        "Stuart",
        "United",
        "States",
        "Constitution",
        "Bill",
        "Rights",
        "Eleanor",
        "Roosevelt",
        "Universal",
        "Declaration",
        "Human",
      ],
      glossed: [
        "equals",
        "meadow",
        "rebellious",
        "barons",
        "charter",
        "obey",
        "unpopular",
        "military",
        "defeats",
        "landowners",
        "kingdom",
        "seizing",
        "imprisoning",
        "imprisoned",
        "rebelled",
        "negotiate",
        "clauses",
        "clause",
        "specific",
        "inheritance",
        "widows",
        "traps",
        "measures",
        "lasting",
        "lawful",
        "judgment",
        "deny",
        "invalid",
        "civil",
        "reissued",
        "opposed",
        "ancient",
        "liberties",
        "founders",
        "declaration",
        "historians",
        "subjects",
        "democratic",
      ],
      questions: [
        [
          ["Why were the barons angry with King John?", "贵族们为什么对约翰王不满？"],
          ["He made them pay heavy taxes and used his power badly", "他征收重税，滥用权力"],
          [
            ["He gave them too much land", "他给了他们太多土地"],
            ["He refused to fight any wars", "他拒绝打任何仗"],
          ],
          [
            '"He made his barons, the rich landowners of the kingdom, pay heavy taxes. He also used his power badly."',
            "他让贵族缴纳重税，还滥用权力。",
          ],
        ],
        [
          ["What did clause thirty-nine say?", "第三十九条说了什么？"],
          ["No free man could be punished except by lawful judgment or the law of the land", "除非经合法判决或依国法，任何自由人不得受罚"],
          [
            ["The king could arrest anyone", "国王可以逮捕任何人"],
            ["All taxes were cancelled", "所有税收被取消"],
          ],
          [
            "\"No free man should be arrested, imprisoned, have his property taken or be harmed 'except by the lawful judgment of his equals or by the law of the land'.\"",
            '任何自由人都不得被逮捕、监禁、剥夺财产或伤害，"除非经其同侪的合法判决或依据国法"。',
          ],
        ],
        [
          ["Where does the value of Magna Carta mainly lie, according to historians?", "历史学家认为大宪章的重要性主要在哪里？"],
          ["In what later generations made of it", "在于后人对它的发挥"],
          [
            ["In the rules about fish traps", "在于关于捕鱼器的规定"],
            ["In making the barons rich", "在于让贵族富起来"],
          ],
          [
            '"Its value lies less in what it first said than in what later generations made of it."',
            "它的重要性与其说在于原文，不如说在于后人对它的发挥。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-trial-by-fire-and-water",
      title: ["Trial by fire and water", "火与水的审判"],
      body: `Today, when a person is accused of a crime, a court examines the evidence and decides whether they are guilty. But for centuries in medieval Europe, some difficult cases were decided in a very different way: by the trial by ordeal. The accused person was made to undergo a hard and dangerous test, and the result was believed to reveal the judgment of God.

There were several kinds of ordeal. In the ordeal of hot iron, the accused carried a piece of red hot iron for a few steps. The hand was then bandaged, and after three days a priest examined it. If the wound was healing cleanly, the person was considered innocent; if it was infected, they were guilty. In the ordeal of cold water, the accused was tied and put into a pool that had been blessed by a priest. If they sank, the water was believed to have accepted them, and they were innocent. If they floated, they were guilty.

To modern eyes, these tests seem cruel and irrational. The ordeals were based on the religious belief that God would not allow an innocent person to be punished. They were used mainly when there was no other evidence, such as witnesses or a confession.

Some historians have suggested that ordeals may have worked better than they seem. The economist Peter Leeson has argued that, because people believed in them, ordeals could help to sort the guilty from the innocent. A guilty person who believed that God would reveal the truth might confess rather than face the ordeal, while an innocent person would agree to take it. Priests, who controlled the tests, may also have influenced the results, for example by making the iron less hot.

The end of the ordeals came from the Church itself. In 1215, the Fourth Lateran Council, a great meeting of church leaders called by Pope Innocent the Third, banned priests from taking part in them. Without the blessing of a priest, the ordeal lost its meaning, and it quickly disappeared. Courts had to find other ways to decide cases. In England, this encouraged the growth of trial by jury, in which a group of local people judged the facts. In much of continental Europe, courts developed a system in which judges investigated cases and examined witnesses, which also led to the use of torture to obtain confessions.

The trial by ordeal reminds us that ideas of justice and evidence are not fixed. Methods that seemed reasonable to people in one age can seem unthinkable in another, which may lead us to wonder how future generations will judge our own courts.`,
      names: [
        "Europe",
        "God",
        "Hungary",
        "Church",
        "Fourth",
        "Lateran",
        "Council",
        "Pope",
        "Innocent",
        "Third",
        "England",
        "Peter",
        "Leeson",
      ],
      glossed: [
        "medieval",
        "ordeal",
        "ordeals",
        "undergo",
        "underwent",
        "reveal",
        "judgment",
        "iron",
        "bandaged",
        "priest",
        "priests",
        "healing",
        "cleanly",
        "infected",
        "tied",
        "blessed",
        "blessing",
        "floated",
        "cruel",
        "irrational",
        "burns",
        "witnesses",
        "confession",
        "confessions",
        "confess",
        "historians",
        "economist",
        "jury",
        "continental",
        "investigated",
        "torture",
        "obtain",
        "unthinkable",
      ],
      questions: [
        [
          ["What happened in the ordeal of cold water if the accused sank?", "冷水审判中被告沉下去意味着什么？"],
          ["They were considered innocent", "他们被认为是无辜的"],
          [
            ["They were considered guilty", "他们被认为有罪"],
            ["The test was repeated", "测试要重做"],
          ],
          [
            '"If they sank, the water was believed to have accepted them, and they were innocent."',
            "如果他们沉下去，就认为水接纳了他们，他们是无辜的。",
          ],
        ],
        [
          ["Why might ordeals have helped sort the guilty from the innocent?", "为什么神判可能有助于区分有罪和无辜者？"],
          ["Guilty people who believed in them might confess instead", "相信神判的罪人可能会选择认罪"],
          [
            ["The tests were scientific", "测试是科学的"],
            ["Only innocent people were tested", "只有无辜的人接受测试"],
          ],
          [
            '"A guilty person who believed that God would reveal the truth might confess rather than face the ordeal."',
            "相信上帝会揭示真相的罪人可能宁愿认罪，也不接受神判。",
          ],
        ],
        [
          ["What ended the trial by ordeal?", "是什么终结了神判？"],
          ["The Church banned priests from taking part", "教会禁止神父参与"],
          [
            ["A king made it illegal", "一位国王宣布它违法"],
            ["People stopped believing in God", "人们不再信上帝"],
          ],
          [
            '"In 1215, the Fourth Lateran Council ... banned priests from taking part in them."',
            "1215 年，第四次拉特兰会议禁止神父参与神判。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-first-police",
      title: ["The first police", "最早的警察"],
      body: `Today, most people take the police for granted: men and women in uniform who patrol the streets, respond to emergencies and investigate crimes. But the modern police force is a fairly recent invention. In many cities, it is less than two hundred years old.

Before modern police forces, keeping order was often the job of ordinary citizens. In England, unpaid constables, chosen from the local community, served for a year at a time. Victims of crime often had to catch criminals themselves or pay private "thief takers" to do it, and some thief takers were criminals themselves. In London in the eighteenth century, the novelist and magistrate Henry Fielding and his brother John created the Bow Street Runners, a small group of paid officers who investigated crimes. But London, a city of more than a million people, still had no organised police force.

Many British people opposed the idea of a police force. They associated it with France, where police had been used to spy on citizens and control political opposition. They worried that a police force would threaten their freedom.

In 1829, the Home Secretary, Robert Peel, persuaded Parliament to create the Metropolitan Police for London. To win public trust, the new force was designed to be very different from an army. Officers wore blue coats and tall hats, rather than red military uniforms, and they carried only a short wooden stick, not guns. They were expected to be polite and to use force only when necessary. Londoners called them "bobbies" or "peelers", after Robert Peel.

The principles behind the new force are often summarised as the "Peelian principles", although they were probably written down later by others. One of the most famous states that "the police are the public and the public are the police". In other words, police officers are simply citizens who are paid to do work that every citizen has a duty to do. Another principle says that the success of the police should be measured by the absence of crime, not by the number of arrests. This idea is often called "policing by consent": the police depend on public cooperation and approval, not on fear.

At first, the new police met hostility, but they gradually won acceptance.

Today, police forces around the world differ a great deal. Some, like most officers in Britain, still do not routinely carry guns. Debates continue about the power of the police, the use of force and how to keep the trust of every community. These debates often return to the question that Peel had to answer in 1829: how can a society keep order while protecting the freedom of its citizens?`,
      names: [
        "England",
        "London",
        "Henry",
        "Fielding",
        "John",
        "Bow",
        "Street",
        "Runners",
        "British",
        "France",
        "Home",
        "Secretary",
        "Robert",
        "Peel",
        "Parliament",
        "Metropolitan",
        "Police",
        "Londoners",
        "Peelian",
        "New",
        "York",
        "Britain",
      ],
      glossed: [
        "takers",
        "bobbies",
        "peelers",
        "granted",
        "uniform",
        "uniforms",
        "patrol",
        "emergencies",
        "investigate",
        "investigated",
        "fairly",
        "citizens",
        "unpaid",
        "constables",
        "watchmen",
        "lanterns",
        "victims",
        "criminals",
        "novelist",
        "magistrate",
        "organised",
        "associated",
        "spy",
        "opposition",
        "threaten",
        "persuaded",
        "military",
        "principles",
        "summarised",
        "duty",
        "absence",
        "arrests",
        "policing",
        "consent",
        "cooperation",
        "approval",
        "hostility",
        "gradually",
        "acceptance",
        "partly",
        "routinely",
      ],
      questions: [
        [
          ["Why did many British people oppose a police force?", "许多英国人为什么反对建立警察队伍？"],
          ["They feared it would threaten their freedom", "他们担心它会威胁自由"],
          [
            ["They thought it would cost too little", "他们认为成本太低"],
            ["They wanted soldiers instead", "他们想要士兵"],
          ],
          ['"They worried that a police force would threaten their freedom."', "他们担心警察队伍会威胁他们的自由。"],
        ],
        [
          ["How was the new police force made different from an army?", "新警察队伍怎样与军队区别开来？"],
          ["Blue coats, no guns and only a short wooden stick", "穿蓝色外套，不带枪，只带短木棍"],
          [
            ["Red uniforms and swords", "红色军装和佩剑"],
            ["They rode horses everywhere", "他们到处骑马"],
          ],
          [
            '"Officers wore blue coats and tall hats, rather than red military uniforms, and they carried only a short wooden stick, not guns."',
            "警察穿蓝色外套、戴高帽，而不是红色军装，只带一根短木棍，不带枪。",
          ],
        ],
        [
          ["According to the principles, how should police success be measured?", "按照这些原则，警察的成功应怎样衡量？"],
          ["By the absence of crime", "看犯罪是否消失"],
          [
            ["By the number of arrests", "看逮捕人数"],
            ["By the number of officers", "看警察人数"],
          ],
          [
            '"The success of the police should be measured by the absence of crime, not by the number of arrests."',
            "警察的成功应以犯罪的消失来衡量，而不是逮捕人数。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-law-the-man-with-the-red-flag",
      title: ["The man with the red flag", "举红旗的人"],
      body: `When the first motor cars appeared on the roads, there were no driving tests, no speed limits designed for them, no traffic lights and no rules about which side of the road to drive on. The laws of the road had to be invented, and the story of how they developed shows how societies adapt to new technology.

Some of the earliest traffic laws were written for steam powered road vehicles, decades before the petrol car. In Britain, the Locomotive Act of 1865, often called the Red Flag Act, set a speed limit of four miles an hour in the countryside and two miles an hour in towns. It also required each vehicle to have a crew of three, one of whom had to walk ahead carrying a red flag to warn people riding or driving horses. These rules were meant to protect people and horses on the road, but critics later blamed them for holding back the development of motor vehicles in Britain. The requirement for the flag was removed in 1878, and in 1896 the speed limit was raised to fourteen miles an hour.

As cars became more common in the early twentieth century, accidents increased, and cities had to organise traffic. The first electric traffic light was installed in Cleveland, Ohio, in 1914. In 1920, a police officer in Detroit, William Potts, created a light with three colours, red, yellow and green, similar to those used today. Driving tests were introduced in many countries; in Britain, they became compulsory in 1935.

Different countries chose different sides of the road. Most of the world drives on the right, but around a third of countries, including Britain, Japan, India and Australia, drive on the left. Sweden switched from left to right in a single day in 1967.

Later laws focused on safety. Laws requiring seat belts, limits on drinking alcohol before driving and the use of helmets for motorcyclists have saved many lives. Yet road traffic injuries still kill more than a million people around the world every year, and they are the leading cause of death for children and young people aged five to twenty-nine.

Today, a new technology is raising new legal questions. Self driving cars may one day be common, but who is responsible when a car without a human driver causes an accident: the owner, the passenger or the company that wrote the software?

The red flag may seem ridiculous to us now. But each generation must decide how to balance the benefits of new technology against its risks, and the law usually moves more slowly than the machines.`,
      names: [
        "Britain",
        "Locomotive",
        "Act",
        "Red",
        "Flag",
        "London",
        "Brighton",
        "Cleveland",
        "Ohio",
        "Detroit",
        "William",
        "Potts",
        "Japan",
        "India",
        "Australia",
        "Sweden",
      ],
      glossed: [
        "motor",
        "adapt",
        "steam",
        "powered",
        "vehicles",
        "vehicle",
        "decades",
        "petrol",
        "crew",
        "critics",
        "blamed",
        "requirement",
        "organise",
        "electric",
        "installed",
        "compulsory",
        "switched",
        "belts",
        "alcohol",
        "helmets",
        "motorcyclists",
        "injuries",
        "legal",
        "self",
        "passenger",
        "software",
        "ridiculous",
        "risks",
      ],
      questions: [
        [
          ["What did the Red Flag Act require?", "《红旗法》要求什么？"],
          ["A person had to walk ahead of the vehicle carrying a red flag", "必须有人举着红旗走在车前"],
          [
            ["All cars had to be painted red", "所有车都要漆成红色"],
            ["Cars could only drive at night", "车只能在夜间行驶"],
          ],
          [
            '"One of whom had to walk ahead carrying a red flag to warn people riding or driving horses."',
            "其中一人必须举着红旗走在前面，提醒骑马和赶马车的人。",
          ],
        ],
        [
          ["What happened in Sweden in 1967?", "1967 年瑞典发生了什么？"],
          ["Traffic switched from the left to the right in a single day", "一天之内从靠左行驶改为靠右行驶"],
          [
            ["Cars were banned", "汽车被禁止"],
            ["The first traffic light was installed", "安装了第一盏交通灯"],
          ],
          ['"Sweden switched from left to right in a single day in 1967."', "瑞典在 1967 年一天之内从靠左改为靠右行驶。"],
        ],
        [
          ["What legal question do self driving cars raise?", "自动驾驶汽车带来了什么法律问题？"],
          ["Who is responsible when such a car causes an accident", "这种车造成事故时由谁负责"],
          [
            ["Whether they need petrol", "它们是否需要汽油"],
            ["What colour they should be", "它们应该是什么颜色"],
          ],
          ['"Who is responsible when a car without a human driver causes an accident?"', "无人驾驶的汽车造成事故时，由谁负责？"],
        ],
      ],
    }),
  ],
};
