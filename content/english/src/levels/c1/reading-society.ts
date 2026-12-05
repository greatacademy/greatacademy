// The reading unit of the C1 theme Society, Politics and Law: how votes are cast and power is divided, how rights were
// claimed and wars limited, how shared resources are kept, and how news can lean one way.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("society"), "agreement-in-hard-cases"]);

/** readingSociety is the reading unit of the theme Society, Politics and Law. */
export const readingSociety: ReadingUnitDef = {
  id: "c1-reading-society",
  title: t("Society, Politics and Law", "社会、政治与法律"),
  passages: [
    passage({
      id: "c1-society-the-vote-nobody-could-see",
      title: ["The Vote Nobody Could See", "没人看得见的选票"],
      body: `Today, most voters in democracies assume that nobody can see how they vote. They go into a booth, mark a paper in private and put it in a box, and nobody, not their employer, their family or the candidates, can know what they chose. Yet for most of the history of elections, voting was public, and the idea of a secret vote was regarded by many respected people as not honest, even the choice of a coward. The modern secret ballot was first introduced not in Europe or the United States but in the Australian colonies, in 1856.

Before then, voting in Britain and its colonies usually took place in the open. In many places, voters announced their choice aloud in front of a crowd, and the results were sometimes published, so that anyone could find out how a particular man had voted. Only a minority of men had the right to vote at all, and those who did were often under heavy pressure. A tenant farmer who voted against the candidate his landlord supported might lose his farm; a worker might lose his job. Bribery was common, and candidates sometimes provided free food and drink to voters on election day. Elections could also turn to violence, as followers of competing candidates gathered around the place where votes were cast.

People who wanted reform had argued for a secret vote for decades. In Britain, the Chartists, a movement of working people, had included it among their demands in 1838. Opponents argued that voting was a public duty, to be carried out in the open, and that a man who was ashamed to declare his vote did not deserve to have one. But in the colony of Victoria, in the south of the Australian continent, the argument for secrecy won. In March 1856, its parliament passed a law, proposed by the member Henry Chapman, that introduced a new system. The government itself printed ballot papers with the name of every candidate. Voters received a paper from an official, made a mark on it in private in a separate space, folded it and put it in a locked box. South Australia adopted a similar law in the same year, and Tasmania soon followed.

The system had a crucial advantage over earlier attempts at secrecy. In some places, voters had been allowed to bring their own papers, but these were often printed by the parties in different colours or shapes, so that observers could still tell how someone was voting. Because the government in Victoria printed a single standard paper, every vote looked the same from the outside.

The idea spread with remarkable speed. New Zealand adopted it in 1870, and Britain passed the Ballot Act in 1872. In the United States, where the system became known as the Australian ballot, it was taken up by one state after another from 1888 onwards, and by the end of the century most states had adopted it. Today the secret ballot is regarded as an essential condition of a free election, and it is recognised in international agreements on human rights.

Its effects were not all simple. Secrecy reduced the power of landlords and employers, but it also made it harder for some voters who could not read to take part, and in parts of the United States the new printed papers were used on purpose to exclude such voters. Bribery did not disappear immediately either, though it became much less useful once nobody could check whether the voter had kept his side of the bargain.

The secret ballot is a reminder that the details of democracy matter as much as its principles. Giving people the right to vote means little if they cannot use it in freedom. A simple piece of paper, printed by the state and filled in in private, did as much as any grand promise to make that freedom real.`,
      grammar: ["agreement-in-hard-cases"],
      names: [
        "Europe",
        "United",
        "States",
        "Australian",
        "Britain",
        "Chartists",
        "Victoria",
        "Australia",
        "March",
        "Henry",
        "Chapman",
        "South",
        "Tasmania",
        "New",
        "Zealand",
        "Ballot",
        "Act",
      ],
      glossed: ["ballot", "colonies", "colony", "tenant", "landlord", "landlords", "secrecy"],
      questions: [
        [
          ["Why were voters under pressure when voting was public?", "公开投票时，选民为什么会承受压力？"],
          ["Landlords and employers could see how they voted and punish them", "地主和雇主能看到他们投给谁，并惩罚他们"],
          [
            ["The law required them to vote for the government", "法律要求他们投票给政府"],
            ["They had to pay to vote", "他们必须付钱才能投票"],
          ],
          [
            '"A tenant farmer who voted against the candidate his landlord supported might lose his farm; a worker might lose his job."',
            "佃农如果投票反对地主支持的候选人，可能会失去农田；工人也可能失去工作。",
          ],
        ],
        [
          ["Why was it important that the government in Victoria printed the ballot papers?", "维多利亚政府统一印制选票为什么很重要？"],
          [
            "Every vote looked the same from the outside, so nobody could tell how someone voted",
            "每张选票从外面看都一样，所以没人能看出别人投了谁",
          ],
          [
            ["It made the papers cheaper for the parties", "这让政党印选票更便宜"],
            ["It allowed voters to bring their own papers", "这让选民可以自带选票"],
          ],
          [
            'Papers printed by parties came "in different colours or shapes, so that observers could still tell"; "because the government in Victoria printed a single standard paper, every vote looked the same from the outside."',
            "政党印制的选票颜色或形状不同，旁人仍能看出投给谁；维多利亚政府印制统一的选票，所以每张选票从外面看都一样。",
          ],
        ],
        [
          ["What is the writer's point in the last paragraph?", "作者在最后一段想说明什么？"],
          ["Practical details are as important to democracy as its principles", "实际的细节对民主和它的原则一样重要"],
          [
            ["Grand declarations are the most important part of democracy", "宏大的宣言是民主最重要的部分"],
            ["The secret ballot solved every problem of elections", "秘密投票解决了选举的所有问题"],
          ],
          [
            '"The details of democracy matter as much as its principles. Giving people the right to vote means little if they cannot use it in freedom."',
            "民主的细节和原则同样重要；如果人们不能自由行使投票权，给予他们投票权也就没多大意义。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-rights-for-every-human-being",
      title: ["Rights for Every Human Being", "人人享有的权利"],
      body: `On 10 December 1948, in a palace in Paris, the General Assembly of the United Nations adopted a document that has since been translated into more than five hundred languages. The Universal Declaration of Human Rights was the first attempt by the nations of the world to set out, in a single text, the basic rights that belong to every person simply because he or she is human. Forty-eight countries voted in favor, none voted against, and eight abstained.

The Declaration was a response to the Second World War, in which governments had committed crimes against their own citizens and others in enormous numbers. Many people concluded that the way a state treated the people within its borders could no longer be regarded as only its own business. When the United Nations was set up in 1945, its basic document mentioned human rights but did not define them. A commission was created to write a list, and its chair was Eleanor Roosevelt, the widow of the American president Franklin Roosevelt, who was respected around the world for her work on behalf of refugees and the poor.

The committee that wrote the text was chosen to be diverse. Among its leading members were René Cassin, a French lawyer whose family had suffered in the war and who prepared an early draft; Charles Malik, a thinker from Lebanon; and Peng Chun Chang, a Chinese diplomat and educator who had studied in the United States and knew both Chinese and Western traditions well. Chang argued strongly that the Declaration should not reflect only Western ideas. He suggested that the committee should study Confucian thought, and he proposed adding to the first article a Confucian idea often translated as the awareness of other people, or fellow feeling. In the final text, the first article says that all human beings are born free and equal in dignity and rights, and that they are endowed with reason and conscience and should act toward one another in a spirit of brotherhood.

The text contains thirty articles. Some describe rights that many countries already recognized, such as freedom of speech and religion, the right to a fair trial and the ban on torture and slavery. Others were more ambitious, including the right to education, the right to work and to fair pay, and the right to an adequate standard of living. The inclusion of these economic and social rights reflected a long debate between countries that emphasized individual freedoms and those that emphasized material needs. Both kinds were included, an agreement in which each side gave way, and which has affected discussions of human rights ever since.

Most important, the Declaration was not a treaty, and it did not create legal obligations. Several of the countries that abstained, among them the Soviet Union and its allies, disagreed with parts of it, and many countries that voted for it continued to violate its principles. Critics have observed that it was written when much of the world was still governed as colonies, by states that did not extend the rights it described to the people they governed.

Yet its influence has been enormous. It became the basis of two international agreements, which do create legal duties, adopted in 1966, one on civil and political rights and one on economic, social and cultural rights, and it has inspired the constitutions of many countries that had just become independent. Its language appears in courts, in protests and in classrooms around the world. Eleanor Roosevelt herself described it as a common standard of achievement, a description of what all nations should aim for rather than a description of what they had achieved. Read in that spirit, it is less a list of facts than a promise, and the gap between the promise and the reality has been one of the main measures by which governments have been judged ever since.`,
      grammar: ["agreement-in-hard-cases"],
      names: [
        "December",
        "Paris",
        "General",
        "Assembly",
        "United",
        "Nations",
        "Universal",
        "Declaration",
        "Human",
        "Rights",
        "Second",
        "World",
        "War",
        "Eleanor",
        "Roosevelt",
        "American",
        "Franklin",
        "René",
        "Cassin",
        "French",
        "Charles",
        "Malik",
        "Lebanon",
        "Peng",
        "Chun",
        "Chang",
        "Chinese",
        "States",
        "Western",
        "Confucian",
        "Soviet",
        "Union",
      ],
      glossed: ["abstained", "commission", "widow", "endowed", "conscience", "brotherhood", "torture", "obligations"],
      questions: [
        [
          ["Why was the Universal Declaration written after the Second World War?", "为什么在第二次世界大战之后制定《世界人权宣言》？"],
          [
            "The crimes of the war convinced many that how a state treats its people is not only its own business",
            "战争中的罪行使许多人相信，一个国家如何对待本国人民不再只是它自己的事",
          ],
          [
            ["The United Nations needed a new treaty to end the war", "联合国需要一项新条约来结束战争"],
            ["Every country had already agreed on a list of rights", "每个国家都已就一份权利清单达成一致"],
          ],
          [
            'The war showed governments committing crimes "against their own citizens", and many "concluded that the way a state treated the people within its borders could no longer be regarded as only its own business."',
            "战争中政府对本国公民犯下罪行，许多人由此认为，一个国家如何对待境内的人民不能再被视为纯属它自己的事。",
          ],
        ],
        [
          ["What did Peng Chun Chang contribute to the Declaration?", "张彭春对《宣言》作出了什么贡献？"],
          [
            "He argued that it should not reflect only Western ideas and brought in a Confucian idea",
            "他主张宣言不应只反映西方思想，并引入了儒家的观念",
          ],
          [
            ["He wrote the first draft of the whole text", "他写了全文的初稿"],
            ["He chaired the committee that wrote it", "他担任起草委员会的主席"],
          ],
          [
            'Chang "argued strongly that the Declaration should not reflect only Western ideas" and "proposed adding to the first article a Confucian idea." Cassin prepared the early draft, and Roosevelt was the chair.',
            "张彭春坚决主张宣言不应只反映西方思想，并提议在第一条中加入儒家观念；初稿由卡森准备，主席是罗斯福夫人。",
          ],
        ],
        [
          ["How does the writer describe the Declaration in the last paragraph?", "作者在最后一段如何描述这份宣言？"],
          [
            "As a promise and a standard by which governments are judged, more than a list of facts",
            "它更像是一个承诺和衡量政府的标准，而不是一份事实清单",
          ],
          [
            ["As a failure that has had no real effect", "它是一次失败，没有产生任何实际作用"],
            ["As a binding treaty that every country obeys", "它是一项每个国家都遵守的有约束力的条约"],
          ],
          [
            'It is "less a list of facts than a promise", and the gap between promise and reality has been "one of the main measures by which governments have been judged."',
            "它与其说是事实清单，不如说是一个承诺；承诺与现实之间的差距一直是评判政府的主要标准之一。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-why-power-is-divided",
      title: ["Why Power Is Divided", "权力为什么要分立"],
      body: `In 1748, a French nobleman and judge, Charles de Secondat, known by his title as the Baron de Montesquieu, published a long book called The Spirit of the Laws. He had spent nearly twenty years on it, studying the governments of ancient Rome, of the countries of Europe and of distant empires, and asking why some states protected the liberty of their citizens while others destroyed it. His most influential answer was contained in a short chapter about the government of England.

Every state, Montesquieu argued, exercises three kinds of power. The legislative power makes the laws. The executive power carries them out, managing the business of government and defending the country. The judging power decides cases, punishes crimes and settles disputes between citizens. When the same person or the same body holds two or more of these kinds of power, he wrote, there can be no liberty. A ruler who both makes the laws and enforces them can make unfair laws and enforce them in an unfair way. A judge who also makes the laws can decide cases according to rules invented for the purpose. Only when the three kinds of power are held by different hands, each able to check the others, can citizens feel safe from the abuse of power.

Montesquieu believed that he had found this arrangement in England, where Parliament made the laws, the king governed and the judges were, after 1701, protected from being dismissed at the king's wish. Experts in history have since observed that his description of England was somewhat idealized. The English system mixed the kinds of power in many ways, and ministers who governed sat in Parliament. But the accuracy of his description mattered less than the influence of his idea.

That influence was greatest in America. When the authors of the United States Constitution met in Philadelphia in 1787, Montesquieu was among the writers they quoted most often. The Constitution they produced divided power on purpose. Congress makes the laws; the president carries them out; the courts interpret them. Each branch was also given ways to check the others. The president can veto a law passed by Congress, but Congress can override the veto if two members in three vote to do so. The president chooses judges, but the Senate must approve them. In 1803, in a case known as Marbury against Madison, the Supreme Court established that it could declare a law no longer valid if it was in conflict with the Constitution, a power known as judicial review. James Madison, one of the chief authors of the Constitution, explained the reason in simple terms: since people are not perfect, ambition must be made to counteract ambition.

The principle has since spread around the world, though in many different forms. In parliamentary systems such as those of Britain, Australia and many other countries, the executive is drawn from the legislature and depends on its support, so the separation between them is much weaker than in the United States. In these systems, the independence of judges and other checks, such as elections, a free press and a second house of parliament, carry more of the weight.

Separation of power has its costs. Divided government can be slow, and when the branches are controlled by opposing parties, it can lead to long deadlock in which little is decided. Some critics argue that this makes it hard for governments to respond to urgent problems. Those who defend it reply that a slow pace is the price of safety, and that a system designed to prevent tyranny will inevitably make fast action difficult. Montesquieu's insight remains at the heart of the debate: power, wherever it is concentrated, tends to be abused, and the safest way to protect against its abuse is other power.`,
      grammar: ["agreement-in-hard-cases"],
      names: [
        "French",
        "Charles",
        "de",
        "Secondat",
        "Baron",
        "Montesquieu",
        "Spirit",
        "Laws",
        "Rome",
        "Europe",
        "England",
        "Parliament",
        "king's",
        "English",
        "America",
        "United",
        "States",
        "Constitution",
        "Philadelphia",
        "Congress",
        "Senate",
        "Marbury",
        "Madison",
        "Supreme",
        "Court",
        "James",
        "Britain",
        "Australia",
        "Montesquieu's",
      ],
      glossed: ["veto", "override", "judicial", "deadlock", "tyranny", "counteract", "idealized", "legislature"],
      questions: [
        [
          [
            "According to Montesquieu, why must the three powers be held by different hands?",
            "按照孟德斯鸠的观点，为什么三种权力必须由不同的人掌握？",
          ],
          [
            "If one person or body holds more than one power, it can abuse them and there can be no liberty",
            "如果一个人或一个机构掌握多种权力，就可能滥用权力，也就没有自由",
          ],
          [
            ["Because no single person has time to do all three jobs", "因为没有一个人有时间做全部三项工作"],
            ["Because the king of England required it", "因为英国国王要求这样做"],
          ],
          [
            '"When the same person or the same body holds two or more of these kinds of power... there can be no liberty. A ruler who both makes the laws and enforces them can make unfair laws and enforce them in an unfair way."',
            "当同一个人或同一个机构掌握两种或更多权力时，就没有自由；既立法又执法的统治者可以制定不公正的法律并不公正地执行。",
          ],
        ],
        [
          ["What does the writer suggest about Montesquieu's description of England?", "作者对孟德斯鸠关于英国的描述有何看法？"],
          ["It was not entirely accurate, but its influence mattered more than its accuracy", "它并不完全准确，但它的影响比准确性更重要"],
          [
            ["It was a perfect description of the English system", "它完美地描述了英国的制度"],
            ["It had no influence on later governments", "它对后来的政府没有影响"],
          ],
          [
            'His description "was somewhat idealized", since "the English system mixed the kinds of power in many ways", but "the accuracy of his description mattered less than the influence of his idea."',
            "他的描述有些理想化，英国制度其实在很多方面混合了权力，但描述是否准确远不如这一思想的影响重要。",
          ],
        ],
        [
          ["How do those who defend separated power answer the criticism that it is slow?", "分权的支持者如何回应“分权效率低”的批评？"],
          ["Slowness is the price of protection against tyranny", "缓慢是防止暴政所付出的代价"],
          [
            ["Separated government is actually very fast", "分权政府其实非常快"],
            ["Urgent problems never arise in democracies", "民主国家从不会出现紧急问题"],
          ],
          [
            '"Those who defend it reply that a slow pace is the price of safety, and that a system designed to prevent tyranny will inevitably make fast action difficult."',
            "支持者回应说，缓慢是安全的代价，一个旨在防止暴政的制度必然会让迅速行动变得困难。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-one-event-two-stories",
      title: ["One Event, Two Stories", "同一事件，两种报道"],
      body: `Imagine that several thousand people gather in the center of a city to oppose a new law, and that, late in the day, a small group among them breaks some shop windows. One newspaper reports the event under a headline about a large, peaceful demonstration. Another reports it under a headline about violence in the city center. Neither newspaper has printed anything false. Yet the people who read the two papers will come away with very different pictures of what happened. This is how bias in the news most often works: not through lies, but through choices.

The first choice is what to report at all. Every day, far more happens than any news organization can cover, so editors must decide which events are news and which are not. A story that is never reported cannot influence anyone, and a pattern of choices over time, such as reporting crimes committed by one group more often than those committed by another, can shape public opinion as strongly as any single article.

The second choice is what to emphasize. A report can be accurate in every detail and still be misleading if it places a minor fact in the headline and the most important fact in the last paragraph, where many people will never reach it. The choice of photo matters too: a picture of a single burning car gives a different impression of a demonstration from a picture of a calm crowd walking with signs.

The third choice is language. The same people can be described as demonstrators, activists, a crowd or a mob; the same policy as a reform or a cut; the same payment as a tax or a contribution. Each word carries associations that encourage the audience to feel a certain way, often without being aware of it. Careful people notice when a report uses words loaded with emotion for one side and neutral words for the other.

The fourth choice is whose voice to include. A report that quotes three public figures from one side and none from the other, or that gives one side the last word, changes the balance even when every quote is accurate. Experts, too, are chosen: a newspaper can usually find an expert to support almost any view.

Bias is not always deliberate. Journalists work under pressure of time, and they share the assumptions of the communities they come from. Owners and advertisers can also use their influence, sometimes in the open and sometimes in quieter ways. And the audience brings its own biases. In a famous study published in 1985, researchers at Stanford University showed the same television news reports about a conflict in the Middle East to two groups of students who supported opposite sides. Each group judged the reports to be biased against its own side. The researchers called this the hostile media effect: people with strong views tend to see neutral coverage as unfair to them.

This finding suggests that complaints of bias are not always evidence of bias, and that all of us should be cautious about our own reactions. It does not mean that bias does not exist. The most useful response is not to give up on the news but to read it in an active way: to compare how different sources report the same event, to look for what is missing as well as what is present, to separate the facts in a report from the words used to describe them, and to ask, of every story, who is speaking and who is not. Nobody can be free of bias entirely, but everyone can learn to notice it.`,
      grammar: ["agreement-in-hard-cases"],
      names: ["Stanford", "University", "Middle", "East"],
      glossed: ["demonstration", "demonstrators", "activists", "mob", "advertisers", "hostile"],
      questions: [
        [
          ["According to the passage, how does bias in the news most often work?", "按照文章的说法，新闻中的偏见最常以什么方式起作用？"],
          ["Through choices about what to report and how, rather than through lies", "通过选择报道什么以及如何报道，而不是通过说谎"],
          [
            ["Through printing false information", "通过刊登虚假信息"],
            ["Through refusing to report demonstrations", "通过拒绝报道示威"],
          ],
          [
            '"Neither newspaper has printed anything false... This is how bias in the news most often works: not through lies, but through choices."',
            "两家报纸都没有刊登任何虚假内容；新闻中的偏见最常见的作用方式不是说谎，而是选择。",
          ],
        ],
        [
          [
            "Why does the writer give the example of 'demonstrators, activists, a crowd or a mob'?",
            "作者为什么举出“抗议者、示威者、活动人士或暴民”这个例子？",
          ],
          [
            "To show how word choice can make readers feel a certain way about the same people",
            "为了说明用词的选择会让读者对同一群人产生某种感受",
          ],
          [
            ["To show that these words have exactly the same meaning", "为了说明这些词的意思完全相同"],
            ["To teach readers which word is correct", "为了教读者哪个词是正确的"],
          ],
          [
            'These words can describe "the same people", but "each word carries associations that encourage the audience to feel a certain way."',
            "这些词可以描述同一群人，但每个词都带有联想，会引导读者产生某种感受。",
          ],
        ],
        [
          ["What does the hostile media effect suggest, according to the writer?", "按照作者的说法，敌意媒体效应说明了什么？"],
          [
            "Complaints of bias are not always evidence of bias, since readers have biases too",
            "抱怨有偏见并不总能证明确有偏见，因为读者自己也有偏见",
          ],
          [
            ["Bias in the news does not really exist", "新闻中的偏见其实并不存在"],
            ["Television is more biased than newspapers", "电视比报纸更有偏见"],
          ],
          [
            '"This finding suggests that complaints of bias are not always evidence of bias... It does not mean that bias does not exist."',
            "这一发现说明，抱怨有偏见并不总能证明确实有偏见；但这并不意味着偏见不存在。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-the-picture-of-a-ship",
      title: ["The Picture of a Ship", "一艘船的图"],
      body: `In 1787, a small group of men met in a printing shop in London and started a society with an ambitious aim: to end the trade in which ships carried people from Africa across the Atlantic to be sold into slavery in the Americas. British ships were among the most active in this trade, and many respected people in Britain made a profit from it, in one way or another. Most of the first members of the society were Quakers, members of a Christian group that had long opposed slavery. They were soon joined by others, including Thomas Clarkson, a young graduate of Cambridge University, and William Wilberforce, a member of Parliament who agreed to lead the campaign there.

Clarkson's contribution was evidence. He travelled thousands of miles on a horse to the ports of Bristol and Liverpool, and spoke to around twenty thousand men who worked on ships, and he collected objects connected with the trade. He gathered evidence about the conditions on board the ships and about the high death rates among crews as well as among the people being carried. Many of these men were unwilling to speak, afraid for their jobs, and Clarkson was sometimes threatened.

In 1788, the branch of the society in Plymouth published a simple drawing that became one of the most successful images in the history of political campaigns. It showed the plan of a real slave ship, the Brookes, seen from above, with the people it carried drawn as rows of small figures packed tight into every available space. The drawing was based on the official size of the ship and on a law of that year which set limits on how many people it could carry. Even at the legal limit, the image was shocking. The society printed thousands of copies and spread them across the country, and it was displayed in homes and pubs and discussed in newspapers across the country.

The campaign was remarkable in other ways too. It was one of the first to use many of the methods of a modern campaign: petitions, public gatherings, books and pamphlets, and a symbol. The potter Josiah Wedgwood produced a small medallion showing a kneeling African man in chains, with the words Am I not a man and a brother? People wore it on their clothes and put it on boxes and pins. In 1791 and 1792, several hundred thousand people refused to buy sugar produced by slave labour, in one of the first consumer boycotts. In 1792 alone, more than five hundred petitions against the trade were sent to Parliament. Women, who could not vote, played a large part in the boycott and in collecting signatures.

The campaign also depended on the voices of those who had experienced slavery themselves. Olaudah Equiano, who had been taken from West Africa as a child and later bought his freedom, published an account of his life in 1789. It became a bestseller and helped to persuade many people that those in the trade were not cargo but human beings with their own stories.

Victory was slow. Wilberforce introduced bills to abolish the trade almost every year from 1791, and they were defeated again and again by members of Parliament with interests in the trade and by fears raised by war with France. Not until 1807 did Parliament pass a law ending the British slave trade. Slavery itself continued in British colonies until a further law in 1833, which was followed by a period of labour that was not free and compensated the owners, not the people who had been held in slavery. The campaign's success was therefore partial and late. But it showed that public opinion, once informed and organised, could change the policy of a strong state, and its methods, from images to boycotts, are still used by those who lead campaigns today.`,
      grammar: ["agreement-in-hard-cases"],
      names: [
        "London",
        "Africa",
        "Atlantic",
        "Americas",
        "British",
        "Britain",
        "Quakers",
        "Christian",
        "Thomas",
        "Clarkson",
        "Clarkson's",
        "Cambridge",
        "University",
        "William",
        "Wilberforce",
        "Parliament",
        "Bristol",
        "Liverpool",
        "Plymouth",
        "Brookes",
        "Josiah",
        "Wedgwood",
        "African",
        "Olaudah",
        "Equiano",
        "West",
        "France",
        "society's",
        "campaign's",
      ],
      glossed: ["slave", "slaves", "medallion", "kneeling", "pamphlets", "cargo", "abolish", "compensated"],
      questions: [
        [
          ["What was Thomas Clarkson's main contribution to the campaign?", "托马斯·克拉克森对这场运动的主要贡献是什么？"],
          ["Collecting evidence about the trade from ports and sailors", "从港口和水手那里收集关于奴隶贸易的证据"],
          [
            ["Leading the campaign inside Parliament", "在议会内领导这场运动"],
            ["Designing the medallion", "设计纪念章"],
          ],
          [
            '"Clarkson\'s contribution was evidence." He travelled to the ports and "spoke to around twenty thousand men who worked on ships." Wilberforce led in Parliament and Wedgwood made the medallion.',
            "克拉克森的贡献在于证据：他走访港口，采访了约两万名水手并收集物品；在议会领导运动的是威尔伯福斯，纪念章由韦奇伍德制作。",
          ],
        ],
        [
          ["Why was the drawing of the Brookes so effective?", "为什么布鲁克斯号的图画如此有效？"],
          [
            "It was based on real measurements and showed, even at the legal limit, how people were packed",
            "它根据真实测量绘制，显示了即使在法定上限内人们也被塞得多么紧",
          ],
          [
            ["It exaggerated the conditions to shock people", "它夸大了条件来震撼人们"],
            ["It was painted by a famous artist", "它是由著名画家画的"],
          ],
          [
            'The drawing "was based on the official size of the ship" and the legal limits, and "even at the legal limit, the image was shocking."',
            "这幅图依据船只的官方测量和法定限额绘制，即使在法定上限内，画面也令人震惊。",
          ],
        ],
        [
          ["How does the writer judge the success of the campaign in the last paragraph?", "作者在最后一段如何评价这场运动的成功？"],
          [
            "It was partial and late, but it showed what organised public opinion could achieve",
            "它的成功是部分的、迟来的，但它显示了有组织的公众舆论能取得什么成就",
          ],
          [
            ["It ended slavery everywhere immediately", "它立刻在各地结束了奴隶制"],
            ["It was a complete failure", "它彻底失败了"],
          ],
          [
            '"The campaign\'s success was therefore partial and late. But it showed that public opinion, once informed and organised, could change the policy of a strong state."',
            "这场运动的成功是部分的、迟来的，但它表明，公众舆论一旦知情并组织起来，就能改变一个强国的政策。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-six-points-for-the-people",
      title: ["Six Points for the People", "人民的六点要求"],
      body: `In 1838, only about one man in five in England and Wales had the right to vote, and no women at all. The Reform Act of 1832 had extended the vote to many men of the middle class, but it had left almost all working men without it. Many of them felt betrayed, since they had worked for reform alongside the middle classes. In 1838, a group of working men in London, led by William Lovett, who made furniture, drew up a short document that they called the People's Charter. Its followers became known as the Chartists, and for the next ten years they made up one of the largest political movements in British history.

The Charter made six demands. Every man over the age of twenty-one should have the vote. Voting should be by secret ballot, to protect voters from pressure by employers and landlords. Members of Parliament should no longer need to own property, so that working men could stand for election. Members should be paid, so that men without private wealth could afford to serve. Constituencies should contain roughly equal numbers of voters. And Parliament should be elected every year, so that members would remain answerable to the people.

The Chartists' main method was the national petition. In 1839, they gave Parliament a petition with about 1.3 million signatures. Parliament refused even to consider it. In 1842, a second petition, said to contain more than three million signatures, was so large that it had to be broken into pieces to be carried into the House of Commons. It too was rejected, by a large majority. A third petition followed in 1848, a year of revolutions across Europe. The government, worried, prepared for trouble, but a great gathering at Kennington Common in south London ended in peace. When the petition was examined, it was found to contain a far smaller number of genuine signatures than had been claimed, and some obviously false names, which damaged the movement's reputation.

The movement was never united on its methods. Some leaders, known as moral force Chartists, believed in education, persuasion and peaceful pressure. Others, the physical force Chartists, argued that the government would never give way without the threat of something more. There were strikes and some fights with the police, and many Chartists were imprisoned. After 1848, the movement declined, weakened by its divisions, by better economic conditions and because the government refused to give way.

By the standard of its own aims, Chartism failed: Parliament did not accept a single one of its demands while the movement existed. Yet within seventy years, five of the six points had become law. The rule that members must own property was abolished in 1858. The vote was extended to many working men in towns in 1867, in the countryside in 1884, and to all men over twenty-one in 1918. The secret ballot was introduced in 1872. Members of Parliament began to be paid in 1911, and constituencies were gradually made more equal. Only the demand for annual elections was never adopted, and few people today would want it.

Experts in history still debate how much credit the Chartists deserve for these later reforms. The changes came gradually, for many reasons, and were often introduced by politicians who had opposed the Chartists. But the movement established the demands as a clear plan, taught a generation of working people about political organisation, and showed that ordinary people could organise across a whole nation. It is a reminder that a movement can lose every battle in its own time and still help to win the argument in the end.`,
      grammar: ["agreement-in-hard-cases"],
      names: [
        "England",
        "Wales",
        "Reform",
        "Act",
        "London",
        "William",
        "Lovett",
        "People's",
        "Charter",
        "Chartists",
        "Chartists'",
        "British",
        "Parliament",
        "House",
        "Commons",
        "Europe",
        "Kennington",
        "Common",
        "Chartism",
        "movement's",
        "government's",
      ],
      glossed: ["betrayed", "constituencies", "ballot", "landlords", "answerable", "imprisoned"],
      questions: [
        [
          ["Why did the Chartists want Members of Parliament to be paid?", "宪章派为什么希望议员领取报酬？"],
          ["So that men without private wealth could afford to serve", "这样没有私人财富的人也能负担得起担任议员"],
          [
            ["So that members would vote for the government", "这样议员就会投票支持政府"],
            ["So that elections could be held every year", "这样每年都可以举行选举"],
          ],
          [
            '"Members should be paid, so that men without private wealth could afford to serve."',
            "议员应当领取报酬，这样没有私人财富的人也能负担得起担任议员。",
          ],
        ],
        [
          ["What damaged the reputation of the movement in 1848?", "1848 年是什么损害了宪章运动的声誉？"],
          [
            "The third petition contained far fewer real signatures than claimed, and some false names",
            "第三份请愿书中的真实签名远少于所声称的数量，还有一些假名字",
          ],
          [
            ["The meeting at Kennington Common became violent", "肯宁顿公地的集会演变成了暴力事件"],
            ["Parliament accepted all six demands", "议会接受了全部六点要求"],
          ],
          [
            'The petition "was found to contain a far smaller number of genuine signatures than had been claimed, and some obviously false names." The gathering "ended in peace."',
            "人们发现请愿书中的真实签名远少于所称，还有明显的假名字；而集会是和平进行的。",
          ],
        ],
        [
          ["What is the writer's overall judgment of Chartism?", "作者对宪章运动的总体评价是什么？"],
          ["It failed in its own time but helped to win the argument later", "它在当时失败了，但后来帮助赢得了这场争论"],
          [
            ["It succeeded immediately in all its aims", "它立刻实现了所有目标"],
            ["It had no effect at all on later reforms", "它对后来的改革毫无影响"],
          ],
          [
            '"By the standard of its own aims, Chartism failed", yet "five of the six points had become law", and "a movement can lose every battle in its own time and still help to win the argument in the end."',
            "按它自己的目标衡量，宪章运动失败了，但六点中有五点后来成为法律；一场运动可以在当时输掉每一场战斗，最终仍帮助赢得争论。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-the-peace-that-made-the-modern-state",
      title: ["The Peace That Made the Modern State?", "造就现代国家的和约？"],
      body: `Between 1618 and 1648, a series of wars devastated central Europe. What began as a conflict over religion within the Holy Roman Empire, a loose union of hundreds of territories in what is now Germany and nearby lands, grew into a struggle for power involving most of the great states of Europe, including Sweden, France and Spain. Armies lived off the land, and famine and disease followed them. In some regions of Germany, the population fell by a third or more. When the war finally ended, it was not through the victory of one side but because both sides were exhausted.

The peace took years to negotiate. From 1643, diplomats gathered in two towns in the region of Westphalia, Münster and Osnabrück, about fifty kilometers apart: Catholic states in one, Protestant states in the other, so that the two sides did not have to meet in the same room. At its height, the gathering included representatives of nearly two hundred rulers. It was one of the first great international peace conferences in history. In 1648, the treaties known together as the Peace of Westphalia were signed.

The treaties settled many specific questions about territory and religion. They confirmed that the ruler of each territory within the Empire could determine its official religion, a principle first agreed in 1555, and they extended it to include Calvinists as well as Catholics and Lutherans. They also gave the territories of the Empire greater freedom to make their own alliances, recognized the independence of the Dutch Republic and of Switzerland, and gave territory to Sweden and France.

In the twentieth century, many writers on the relationships between nations came to see the Peace of Westphalia as the birth of the modern international system. According to this view, it established the principle of sovereignty: that each state has complete authority within its own borders, that no outside power may enter into its internal affairs, and that all states are equal in law, whatever their size. The system of independent, equal states that we assume today to be normal is often called the Westphalian system.

In recent decades, however, many experts in history have challenged this account, calling it the Westphalian myth. They point out that the treaties do not mention sovereignty as a general principle at all. Far from establishing the complete independence of states, they gave France and Sweden the right to guarantee the settlement, which gave them a legal basis to take part in the affairs of the Empire. The territories of the Empire did not become completely independent states; the Empire itself continued to exist until 1806. And the idea of sovereignty had already been developed by thinkers such as the French writer Jean Bodin, in the previous century. On this view, the modern system of states developed gradually, over several centuries, and the place of 1648 in the story was later exaggerated because it provided a convenient starting point for a story.

Both sides of this debate agree on some things. The Peace of Westphalia ended a terrible war, and it showed that religious differences between states need not be a reason for conflict without end. It also established a practice of large peace conferences, attended by many states, that would be repeated in later centuries, in Vienna in 1815 and in Paris in 1919.

The debate matters beyond history. People who argue about whether one country may intervene in the affairs of another, to stop a war or protect a population, often appeal to Westphalian sovereignty as if it were an ancient rule. If these experts are right, it is better understood as a principle that developed over time and has always had exceptions. Ideas that seem timeless frequently turn out to have a history, and knowing that history can change how we argue about them.`,
      names: [
        "Europe",
        "Holy",
        "Roman",
        "Empire",
        "Germany",
        "Sweden",
        "France",
        "Spain",
        "Westphalia",
        "Münster",
        "Osnabrück",
        "Catholic",
        "Catholics",
        "Protestant",
        "Peace",
        "Calvinists",
        "Lutherans",
        "Dutch",
        "Republic",
        "Switzerland",
        "Westphalian",
        "French",
        "Jean",
        "Bodin",
        "Vienna",
        "Paris",
      ],
      glossed: ["devastated", "famine", "alliances", "intervene", "myth"],
      questions: [
        [
          ["Why did the diplomats meet in two different towns?", "为什么外交官们在两个不同的城镇会面？"],
          [
            "So that the Catholic and Protestant sides did not have to meet in the same room",
            "这样天主教和新教双方就不必在同一个房间里见面",
          ],
          [
            ["Because one town was too small for everyone", "因为一个城镇容纳不下所有人"],
            ["Because the war was still being fought in Münster", "因为明斯特仍在打仗"],
          ],
          [
            '"Catholic states in one, Protestant states in the other, so that the two sides did not have to meet in the same room."',
            "天主教势力在一个城镇，新教势力在另一个，这样双方就不必在同一个房间里见面。",
          ],
        ],
        [
          ["What do critics of the 'Westphalian myth' argue?", "批评“威斯特伐利亚神话”的人认为什么？"],
          [
            "The treaties did not establish sovereignty as a general principle, and modern states developed gradually",
            "这些条约并没有确立主权作为普遍原则，现代国家是逐渐形成的",
          ],
          [
            ["The Peace of Westphalia never took place", "威斯特伐利亚和约根本不存在"],
            ["The treaties made every territory of the Empire fully independent", "这些条约使帝国的每块领土完全独立"],
          ],
          [
            'They "point out that the treaties do not mention sovereignty as a general principle at all", and "the modern system of states developed gradually, over several centuries."',
            "他们指出条约根本没有把主权作为普遍原则提出，现代国家体系是在几个世纪里逐渐形成的。",
          ],
        ],
        [
          ["Why, according to the writer, does the historical debate matter today?", "按照作者的说法，这场历史争论为什么在今天仍然重要？"],
          [
            "People appeal to sovereignty as an ancient rule when arguing about intervention",
            "人们在争论干预问题时把主权当作古老的规则来援引",
          ],
          [
            ["It decides which countries may join the United Nations", "它决定哪些国家可以加入联合国"],
            ["It proves that wars of religion will return", "它证明宗教战争会再次发生"],
          ],
          [
            'People arguing about intervention "often appeal to Westphalian sovereignty as if it were an ancient rule"; if these experts are right, it "developed over time and has always had exceptions."',
            "争论干预问题的人常把威斯特伐利亚主权当作古老规则援引；如果历史学家是对的，它其实是逐渐形成的，而且一直有例外。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-soldiers-without-an-enemy",
      title: ["Soldiers Without an Enemy", "没有敌人的士兵"],
      body: `In the autumn of 1956, a crisis over the Suez Canal in Egypt threatened to turn into a much wider war. Britain, France and Israel had attacked Egypt after it took control of the canal, and both the United States and the Soviet Union insisted that the fighting stop. At the United Nations, the Canadian foreign minister, Lester Pearson, proposed something new: an international force that would move into the area, supervise the end of the fighting and allow the foreign armies to withdraw without appearing to give way to an enemy. Within days, the General Assembly agreed. The United Nations Emergency Force, made up of soldiers from ten countries wearing blue helmets so that they could be recognized, was the first peacekeeping force of its kind to carry weapons. Pearson received the Nobel Peace Prize the following year.

Peacekeeping was not mentioned in the Charter of the United Nations, which had imagined that the organization might take military action against aggressors, but not that it would send neutral soldiers to stand between enemies. It developed through practice, and it came to rest on three principles. First, the soldiers are sent only with the consent of the main parties to a conflict. Second, they are impartial: they do not take sides. Third, they use force only to defend themselves or, in later practice, to defend their mission and to protect people in danger at that moment. Their main tools are not weapons but being there, observation and negotiation. A few hundred soldiers watching a ceasefire line make it harder for either side to break the agreement without the world knowing.

For several decades, most missions were of this traditional kind, observing ceasefires between states, for example in Cyprus, where these forces have been present since 1964. After the end of the Cold War, the number of missions increased rapidly, and their tasks became much more complex. Peacekeeping forces were sent into civil wars, where there was often no clear front line and no agreement to keep, and they were asked to protect people, help organize elections, train police and build institutions again.

These new missions produced some of the greatest failures in the history of the United Nations. In Rwanda in 1994 and at Srebrenica in Bosnia in 1995, peacekeeping forces were present when mass killing took place, but they were too few, carried too few weapons and too limited by their instructions to prevent them. These disasters led to official inquiries that made hard reading, which concluded that impartiality must not mean standing aside while people are killed, and that missions need clear and achievable tasks and enough resources to carry them out. Peacekeeping has also been damaged by cases of serious misconduct by some of its own soldiers, which have led to demands for stricter accountability.

Does peacekeeping work? The question is difficult to answer, since peacekeeping forces tend to be sent to the hardest cases, where peace is least likely to last. A simple comparison between conflicts with and without peacekeeping forces would therefore be misleading. Researchers who have taken this into account, such as the political scientist Virginia Page Fortna, have usually found that the arrival of peacekeeping forces makes it considerably more likely that peace will last after a war ends. Other studies suggest that larger missions with more personnel go together with less civilian deaths.

Peacekeeping, then, is neither a solution to every conflict nor a failure. It is a modest tool: soldiers without an enemy, whose task is not to win but to make it easier for others to stop fighting. Its record suggests that it works best when the parties to a conflict want, at least in part, to end it, and that it cannot create a peace that nobody wants.`,
      names: [
        "Suez",
        "Canal",
        "Egypt",
        "Britain",
        "France",
        "Israel",
        "United",
        "States",
        "Soviet",
        "Union",
        "Nations",
        "Canadian",
        "Lester",
        "Pearson",
        "General",
        "Assembly",
        "Emergency",
        "Force",
        "Nobel",
        "Peace",
        "Prize",
        "Charter",
        "Cyprus",
        "Cold",
        "War",
        "Rwanda",
        "Srebrenica",
        "Bosnia",
        "Virginia",
        "Page",
        "Fortna",
      ],
      glossed: ["ceasefire", "ceasefires", "aggressors", "accountability", "inquiries", "helmets"],
      questions: [
        [
          ["What was new about the force that Lester Pearson proposed?", "莱斯特·皮尔逊提出的部队有什么新颖之处？"],
          [
            "It was an international armed force sent to supervise the end of fighting, not to fight an enemy",
            "它是一支被派去监督停火而不是与敌人作战的国际武装部队",
          ],
          [
            ["It was the first army ever created by Canada", "它是加拿大建立的第一支军队"],
            ["It was sent to defeat Egypt", "它被派去打败埃及"],
          ],
          [
            'It would "move into the area, supervise the end of the fighting and allow the foreign armies to withdraw"; it "was the first peacekeeping force of its kind to carry weapons."',
            "这支部队进入该地区，监督停火，让外国军队撤出；它是第一支此类武装维和部队。",
          ],
        ],
        [
          [
            "Why would a simple comparison of conflicts with and without peacekeepers be misleading?",
            "为什么简单比较有无维和人员的冲突会产生误导？",
          ],
          [
            "Peacekeepers tend to be sent to the hardest cases, where peace is least likely to last",
            "维和人员往往被派往最困难的地方，那里的和平最难持久",
          ],
          [
            ["There are no conflicts without peacekeepers", "没有不派维和人员的冲突"],
            ["Peacekeepers always make conflicts worse", "维和人员总是让冲突变得更糟"],
          ],
          [
            '"Peacekeeping forces tend to be sent to the hardest cases, where peace is least likely to last. A simple comparison... would therefore be misleading."',
            "维和人员往往被派往最困难的地方，那里的和平最难维持，所以简单的比较会产生误导。",
          ],
        ],
        [
          ["What is the writer's overall view of peacekeeping?", "作者对维和行动的总体看法是什么？"],
          ["It is a modest tool that works best when the parties want peace", "它是一种有限的工具，在冲突各方希望和平时效果最好"],
          [
            ["It is a solution to every conflict", "它能解决所有冲突"],
            ["It is a complete failure and should end", "它彻底失败了，应当结束"],
          ],
          [
            'Peacekeeping "is neither a solution to every conflict nor a failure. It is a modest tool", and "it cannot create a peace that nobody wants."',
            "维和既不能解决所有冲突，也不是失败；它是一种有限的工具，无法创造一个没人想要的和平。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-a-memory-of-solferino",
      title: ["A Memory of Solferino", "索尔费里诺回忆"],
      body: `In June 1859, a Swiss businessman, Henry Dunant, traveled to northern Italy, hoping to meet the French emperor Napoleon III about a business problem. He arrived near the village of Solferino on the evening after one of the largest battles of the century, fought between the armies of France and Sardinia on one side and Austria on the other. Around forty thousand soldiers had been killed or wounded in a single day, and the wounded were lying in the fields and the streets with almost no one to care for them. The armies had far too few doctors.

Dunant, who had no medical training, was very much affected. In the nearby town of Castiglione, he helped to organize the local people, many of them women, to bring water, food and basic care to the wounded, and he insisted that soldiers of both sides be treated in the same way. The women of the town are said to have repeated a phrase meaning that all are brothers. He paid for supplies with his own money and persuaded the French to release some Austrian doctors whom their army was holding, so that they could help.

Back in Geneva, he wrote a short book, A Memory of Solferino, published in 1862 at his own expense. Without describing the horror at length, it described what he had seen and then made two practical proposals. First, every country should set up, in time of peace, a society of volunteers with training, ready to care for the wounded in time of war. Second, countries should agree on an international principle that would protect the wounded, and those caring for them, on the battlefield. The book was read and translated across Europe, and it found strong friends among the rulers and leading citizens of Europe.

In 1863, Dunant and four other citizens of Geneva set up a committee to put his ideas into practice. It later became the International Committee of the Red Cross. The following year, representatives of twelve governments signed the first Geneva Convention, a treaty of just ten articles. It required armies to care for wounded soldiers whatever their side, and it declared that military hospitals, ambulances and medical staff should be neutral, so that they could not be attacked. It adopted a sign by which they could be recognized: a red cross on a white background, the colors of the Swiss flag the other way round. Many countries later adopted a red crescent instead, and both are now recognized.

From that small beginning, a body of international law has grown. Later conventions extended their care to the wounded at sea, to soldiers held by the enemy and, after the Second World War, to civilians. Today the Geneva Conventions of 1949 have been accepted by every state in the world. They are often broken, and their rules are difficult to enforce. Yet they set a standard against which conduct in war can be judged, and the movement Dunant began now includes national societies in almost every country, which help not only in war but after natural disasters and in everyday health care.

Dunant's own life took a difficult turn. His business affairs failed in 1867, he left Geneva in debt and disgrace, and for many years he lived in poverty and obscurity. In 1895 a journalist found him living in a small hospital in the Swiss village of Heiden, and his story was told again. In 1901 he was awarded the first Nobel Peace Prize, which he shared with Frédéric Passy, who worked for peace in France.

The idea at the heart of his work is a modest one. It does not try to abolish war, which might seem a more ambitious goal. Instead, it insists that even in war some limits must be respected, and that a wounded soldier is no longer an enemy but simply a human being in need of help. That idea, once considered impractical, is now part of the law of nations.`,
      names: [
        "June",
        "Swiss",
        "Henry",
        "Dunant",
        "Italy",
        "French",
        "Napoleon",
        "III",
        "Solferino",
        "France",
        "Sardinia",
        "Austria",
        "Castiglione",
        "Austrian",
        "Geneva",
        "Memory",
        "International",
        "Committee",
        "Red",
        "Cross",
        "Convention",
        "Conventions",
        "Second",
        "World",
        "War",
        "Europe",
        "Heiden",
        "Nobel",
        "Peace",
        "Prize",
        "Frédéric",
        "Passy",
        "Dunant's",
      ],
      glossed: ["crescent", "disgrace", "obscurity"],
      questions: [
        [
          ["What did Dunant insist on when caring for the wounded at Castiglione?", "在卡斯蒂廖内照顾伤员时，迪南坚持什么？"],
          ["That soldiers of both sides be treated alike", "双方的士兵都应受到同样的对待"],
          [
            ["That only French soldiers should be helped", "只应帮助法国士兵"],
            ["That only trained doctors should help", "只应由受过训练的医生帮忙"],
          ],
          ['"He insisted that soldiers of both sides be treated in the same way."', "他坚持双方士兵应受到同样的对待。"],
        ],
        [
          ["What were the two proposals in A Memory of Solferino?", "《索尔费里诺回忆》中的两个建议是什么？"],
          [
            "National societies of trained volunteers, and an international principle protecting the wounded and those caring for them",
            "建立由受过训练的志愿者组成的国家组织，并确立保护伤员及救护人员的国际原则",
          ],
          [
            ["To end all wars and to abolish armies", "结束所有战争并废除军队"],
            ["To build a hospital in Geneva and to pay doctors more", "在日内瓦建一座医院并提高医生的工资"],
          ],
          [
            'First, "a society of volunteers with training, ready to care for the wounded in time of war"; second, "an international principle that would protect the wounded, and those caring for them."',
            "第一，建立随时准备在战时照顾伤员的志愿者组织；第二，确立一项保护伤员及救护人员的国际原则。",
          ],
        ],
        [
          ["Why does the writer call Dunant's central idea 'a modest one'?", "作者为什么称迪南的核心理念是“适度的”？"],
          ["It does not try to abolish war but to set limits within it", "它并不试图消灭战争，而是在战争中设定界限"],
          [
            ["Because Dunant was a modest man who refused all honors", "因为迪南为人谦逊，拒绝了所有荣誉"],
            ["Because it has had very little effect", "因为它几乎没有产生影响"],
          ],
          [
            '"It does not try to abolish war... Instead, it insists that even in war some limits must be respected."',
            "它不试图消灭战争，而是坚持即使在战争中也必须遵守某些界限。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-a-vote-to-send-someone-away",
      title: ["A Vote to Send Someone Away", "把人送走的投票"],
      body: `Ancient Athens, in the fifth century BC, was one of the first democracies in history, and it tried out institutions that seem strange today. One of the most unusual was ostracism. Once a year, the citizens of Athens met in their assembly and voted on whether to hold an ostracism at all. If they decided to do so, a second meeting was held about two months later. Each citizen who wished to vote scratched the name of a man on a piece of broken pottery, called an ostrakon, and put it in a container. If at least six thousand votes were cast in total, the man whose name appeared most often was required to leave Athens within ten days and to stay away for ten years.

The rules of ostracism were in some ways mild. The man sent away was not accused of any crime and was not put on trial. He kept his property and his rights as a citizen, and he could return when the ten years were over. In fact, some men were recalled early when Athens needed them. Ostracism was not a punishment for wrongdoing but a political decision, a way of removing a person whom many citizens considered too strong or too dangerous to the city.

Why did the Athenians create such a system? Most experts in history connect it with the reforms of a leader called Cleisthenes at the end of the sixth century BC, after Athens had been governed for decades by a family of tyrants. The purpose, it seems, was to prevent any single politician from becoming so strong that he could seize control of the state. By sending away a dangerous competitor for ten years, the citizens could protect their democracy without bloodshed. Ostracism may also have helped to settle bitter conflicts between leaders with opposing policies: by removing one of them, the city could follow the policy of the other without a struggle that never ended.

Archaeologists have found more than ten thousand of these pottery pieces in Athens, and they provide interesting evidence. Some carry short comments next to the name. A large group of about one hundred and ninety, all against the same politician, Themistocles, appear to have been written by only a few hands, which suggests that they may have been prepared in advance and given out to voters, perhaps to those who could not write. There is a famous story, told centuries later by the writer Plutarch, about a politician called Aristides, known for his fairness. A citizen who could not write, not recognizing him, asked him to write the name Aristides on his piece of pottery. When Aristides asked what harm the man had done, the voter replied that he had done none, but that he was tired of hearing him called the Just. Aristides wrote his own name, and he was duly sent away.

Whether or not the story is true, it points to a weak point of the system. A vote of this kind could be used not only against genuine threats but against anyone who had become unpopular, envied or simply too famous. It could also be manipulated by organized groups. The last known ostracism, around 417 BC, appears to have been arranged when two competing leaders, each expecting to be the target, persuaded their followers to vote against a third, less important politician instead. After that, the Athenians seem to have lost faith in the practice, and it was never used again.

Ostracism has nothing that matches it exactly today, but the problem it dealt with remains. Every democracy must find ways to limit the power of individuals without making the opposition silent or punishing the merely unpopular. Modern democracies rely on term limits, courts, a free press and regular elections. The Athenian experiment is a reminder that every such tool can be turned to purposes that its designers did not intend.`,
      names: ["Athens", "BC", "Athenians", "Athenian", "Cleisthenes", "Themistocles", "Plutarch", "Aristides", "Just"],
      glossed: ["ostracism", "ostrakon", "tyrants", "archaeologists", "manipulated", "duly", "bloodshed"],
      questions: [
        [
          ["In what ways were the rules of ostracism mild?", "放逐制度的规则在哪些方面比较温和？"],
          [
            "The man was not tried, kept his property and rights, and could return after ten years",
            "被放逐者不受审判，保留财产和公民权，十年后可以回来",
          ],
          [
            ["The man could choose where in Athens to live", "被放逐者可以选择住在雅典的哪里"],
            ["Only six people had to vote", "只需要六个人投票"],
          ],
          [
            'He "was not accused of any crime and was not put on trial. He kept his property and his rights as a citizen, and he could return when the ten years were over."',
            "他没有被控犯罪，也不受审判；他保留财产和公民权，十年期满后可以回来。",
          ],
        ],
        [
          ["What does the evidence of the pottery pieces against Themistocles suggest?", "反对地米斯托克利的陶片提供的证据说明了什么？"],
          ["Some votes may have been prepared in advance and handed out to voters", "有些选票可能是事先准备好再分发给选民的"],
          [
            ["Themistocles wrote all of them himself", "这些都是地米斯托克利自己写的"],
            ["Every citizen of Athens could write well", "雅典的每个公民都能写得很好"],
          ],
          [
            'About 190 pieces "appear to have been written by only a few hands, which suggests that they may have been prepared in advance and given out to voters."',
            "大约 190 片陶片似乎出自少数几个人之手，这说明它们可能是事先准备好分发给选民的。",
          ],
        ],
        [
          ["Why does the writer tell the story of Aristides?", "作者为什么讲述阿里斯提德的故事？"],
          [
            "To show that ostracism could be used against people who were merely unpopular or envied",
            "为了说明放逐可能被用来针对仅仅是不受欢迎或遭人嫉妒的人",
          ],
          [
            ["To prove that Aristides was a dangerous politician", "为了证明阿里斯提德是个危险的政客"],
            ["To show that voters always gave careful reasons", "为了说明选民总是给出慎重的理由"],
          ],
          [
            '"Whether or not the story is true, it points to a weak point of the system": it "could be used... against anyone who had become unpopular, envied or simply too famous."',
            "无论故事真假，它都指出了这一制度的弱点：它可能被用来对付任何不受欢迎、遭人嫉妒或只是太出名的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-the-tragedy-that-need-not-happen",
      title: ["The Tragedy That Need Not Happen", "不必发生的悲剧"],
      body: `In 1968, the American biologist Garrett Hardin published an essay with a famous title, The Tragedy of the Commons, that has influenced thinking about the environment and shared resources ever since. He asked his audience to imagine a pasture open to all the herders of a village. Each herder gains the full benefit of adding one more cow to the pasture, while the cost, a little less grass for every animal, is shared by everyone. Each of them therefore has a reason to add another cow, and another, until the pasture is ruined and everyone suffers. Freedom in a commons, Hardin concluded, brings ruin to all.

The argument seemed to describe many real problems: fish taken from the sea until the stocks collapse, forests cut until nothing remains, air polluted because no single factory pays the full cost of its smoke. Hardin and others drew a clear conclusion. Shared resources could be protected in only two ways: by turning them into private property, so that an owner had a reason to look after them, or by putting them under the control of the state, which could make and enforce rules.

The American political scientist Elinor Ostrom spent much of her career showing that this choice was too simple. Working with colleagues around the world, she studied communities that had managed shared resources with success for long periods, sometimes for centuries, without either privatization or control by a central government. In the Swiss village of Törbel, farmers had shared high mountain pastures under rules written down as early as 1517, including a rule that no one could send more cows to the summer pastures than he could feed through the winter. In Spain, farmers had shared water from irrigation channels for hundreds of years, with their own courts settling disputes. Similar arrangements existed in Japanese mountain villages, in communities of fishermen in Turkey and in the Philippines.

From these cases, Ostrom identified a number of features that successful arrangements tended to share. The boundaries of the resource, and the people entitled to use it, were clearly defined. The rules suited local conditions. The people affected by the rules had a say in making and changing them. Those who monitored the resource were accountable to the people using it, or were those people themselves. Those who broke the rules had to face penalties that began small and increased for repeated offences. Cheap and quick ways existed to resolve conflicts. And outside authorities respected the community's right to organize itself.

Ostrom's work showed that Hardin's herders behaved as they did in part because he had imagined them as strangers who never spoke to one another. Real communities talk, make agreements, watch each other and build trust over time. When these conditions are present, people are often able to avoid the tragedy. When they are absent, when those using a resource are many and distant, when rules are imposed from outside, or when there is no way to punish those who cheat, the tragedy becomes much more likely.

In 2009, Ostrom became the first woman to receive the Nobel Memorial Prize in Economic Sciences. Her conclusions did not simply reject Hardin. She did not claim that communities always succeed, or that markets and governments have no role to play; many of the arrangements she studied had failed, and some resources, such as the atmosphere of the whole planet, are shared by billions of people who cannot easily meet. Her point was that there is no single solution. Policies imposed from above, whether by privatization or by government control, can destroy local arrangements that worked better. The tragedy of the commons, in her view, was not inevitable. It was a risk, and how to avoid it was a question to be studied rather than assumed.`,
      names: [
        "American",
        "Garrett",
        "Hardin",
        "Hardin's",
        "Tragedy",
        "Commons",
        "Elinor",
        "Ostrom",
        "Ostrom's",
        "Swiss",
        "Törbel",
        "Spain",
        "Japanese",
        "Turkey",
        "Philippines",
        "Nobel",
        "Memorial",
        "Prize",
        "Economic",
        "Sciences",
        "community's",
      ],
      glossed: ["commons", "pasture", "pastures", "herder", "herders", "privatization", "irrigation", "monitored"],
      questions: [
        [
          ["According to Hardin, why does each herder keep adding cows?", "按照哈丁的说法，为什么每个牧民都不断增加牛的数量？"],
          [
            "Each one gains the whole benefit of an extra cow while the cost is shared by everyone",
            "每个人独享多养一头牛的全部好处，而代价由所有人分担",
          ],
          [
            ["The village leader orders them to do so", "村长命令他们这样做"],
            ["The pasture has unlimited grass", "牧场的草是无限的"],
          ],
          [
            '"Each herder gains the full benefit of adding one more cow to the pasture, while the cost... is shared by everyone."',
            "每个牧民都能独享多放一头牛的全部好处，而代价由所有人分担。",
          ],
        ],
        [
          ["What did Ostrom's studies of places like Törbel show?", "奥斯特罗姆对特尔贝尔等地的研究说明了什么？"],
          [
            "Communities can manage shared resources well without privatization or central control",
            "社区可以在不私有化、也不由中央控制的情况下管理好共享资源",
          ],
          [
            ["Shared resources are always ruined in the end", "共享资源最终总会被毁掉"],
            ["Only private owners can protect a resource", "只有私人所有者才能保护资源"],
          ],
          [
            'She studied communities that "had managed shared resources with success for long periods... without either privatization or control by a central government."',
            "她研究的社区在很长时间里成功地管理了共享资源，既没有私有化，也没有由中央政府控制。",
          ],
        ],
        [
          [
            "How does the writer present the relationship between Ostrom's work and Hardin's?",
            "作者如何呈现奥斯特罗姆与哈丁研究之间的关系？",
          ],
          [
            "Ostrom showed that the tragedy is a risk, not a certainty, without rejecting Hardin completely",
            "奥斯特罗姆表明悲剧是一种风险而非必然，但并没有完全否定哈丁",
          ],
          [
            ["Ostrom proved that Hardin was wrong about everything", "奥斯特罗姆证明哈丁在所有方面都错了"],
            ["Ostrom agreed completely with Hardin's conclusion", "奥斯特罗姆完全同意哈丁的结论"],
          ],
          [
            '"Her conclusions did not simply reject Hardin"; in her view the tragedy "was not inevitable. It was a risk."',
            "她的结论并不是简单地否定哈丁；在她看来，公地悲剧并非不可避免，而是一种风险。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-society-the-office-that-hears-complaints",
      title: ["The Office That Hears Complaints", "倾听投诉的机构"],
      body: `Suppose that a government office has treated you in an unfair way. It has lost your application, refused a benefit without explanation or simply failed to answer your letters for months. You could go to court, but that is expensive and slow, and the problem may be too small to justify it. In many countries, there is another option: you can complain to an ombudsman, an independent official whose job is to investigate complaints against public bodies.

The office was invented in Sweden. In 1809, after a period in which the king had governed with almost unlimited power, the Swedish parliament adopted a new constitution that divided power in a more equal way. Among its innovations was a Justice Ombudsman, an official chosen by parliament rather than by the king, with the task of making sure that judges and public servants followed the law. The word ombudsman is Swedish and means, roughly, a representative, someone who acts for others. For more than a century, the idea remained largely Scandinavian: Finland created a similar office in 1919, and Denmark in 1955.

The idea then spread rapidly. In 1962, New Zealand became the first English-speaking country to adopt it, and Britain followed with a Parliamentary Commissioner in 1967. Today, more than a hundred and forty countries have a national ombudsman or a similar office, and many have extra ombudsmen for particular areas, such as health, prisons, children or banks. The European Union created a European Ombudsman in 1995. In some countries the office has a different name, such as people's advocate or mediator, but the basic idea is the same.

What makes the ombudsman unusual is that the office usually has no power to give orders. An ombudsman can investigate a complaint, demand documents, question public servants and publish a report, but in most countries cannot force the government to change a decision or pay compensation. Instead, the office relies on persuasion and publicity. When an ombudsman finds that someone has been treated in an unfair way, the public body concerned is asked to put things right, and in practice it usually does, because refusing would mean public criticism and questions in parliament.

This lack of power might seem a weak point, but those who support the office argue that it is a strength. Because the results of an investigation are recommendations rather than judgments that must be followed, the process can be informal, quick and free for the person who complains, with no need for a lawyer. Ombudsmen can also look beyond the narrow question of whether the law was broken and ask whether a decision was fair, reasonable and explained in the proper way. And because they see many complaints, they can identify problems in a whole system rather than in a single case, and recommend changes that prevent the same mistake from happening to thousands of others.

The office depends above all on its independence. An ombudsman chosen by the government and dismissible at its will would have little reason to criticize it. For this reason, ombudsmen are usually chosen by parliament, serve for fixed terms and cannot be removed except in serious cases. International principles adopted in 2019, known as the Venice Principles, set out these conditions, and they also warn against governments that weaken their ombudsmen by cutting their budgets or ignoring their reports.

The ombudsman is rarely in the headlines, and few citizens think about the office until they need it. Yet it reflects an important idea about the relationship between the state and the people it serves: that a government should answer for its actions not only at elections and in the courts but in the ordinary daily business of administration, where most people actually meet it. A Swedish invention more than two hundred years old has become one of the quiet foundations of good government around the world.`,
      names: [
        "Sweden",
        "Swedish",
        "Justice",
        "Ombudsman",
        "Scandinavian",
        "Finland",
        "Denmark",
        "New",
        "Zealand",
        "English-speaking",
        "Britain",
        "Parliamentary",
        "Commissioner",
        "European",
        "Union",
        "Venice",
        "Principles",
        "ombudsman's",
        "people's",
      ],
      glossed: ["ombudsman", "ombudsmen", "innovations", "advocate", "mediator", "dismissible", "administration"],
      questions: [
        [
          ["What is an ombudsman, according to the passage?", "按照文章的说法，什么是监察专员？"],
          ["An independent official who investigates complaints against public bodies", "调查针对公共机构投诉的独立官员"],
          [
            ["A judge who decides criminal cases", "审理刑事案件的法官"],
            ["A lawyer who represents the government in court", "在法庭上代表政府的律师"],
          ],
          [
            'An ombudsman is "an independent official whose job is to investigate complaints against public bodies."',
            "监察专员是一位独立官员，其职责是调查针对公共机构的投诉。",
          ],
        ],
        [
          [
            "Why do public bodies usually follow an ombudsman's recommendations, though they are not binding?",
            "监察专员的建议虽然没有约束力，公共机构为什么通常会照办？",
          ],
          ["Refusing would bring public criticism and questions in parliament", "拒绝会招致公众批评和议会质询"],
          [
            ["The ombudsman can send officials to prison", "监察专员可以把官员送进监狱"],
            ["The law forces them to obey", "法律强制他们服从"],
          ],
          [
            'The office "relies on persuasion and publicity", and public bodies usually comply "because refusing would mean public criticism and questions in parliament."',
            "监察专员依靠说服和公开，公共机构通常会照办，因为拒绝会招致公众批评和议会质询。",
          ],
        ],
        [
          [
            "Why, according to supporters, is the ombudsman's lack of power a strength?",
            "按照支持者的说法，为什么监察专员没有强制权反而是一种优势？",
          ],
          [
            "The process can be informal, quick and free, and can look at fairness, not only legality",
            "程序可以非正式、快捷而且免费，并且能审视是否公平，而不仅仅是是否合法",
          ],
          [
            ["It means the ombudsman never has to make decisions", "这意味着监察专员永远不必作决定"],
            ["It allows the government to ignore all complaints", "这让政府可以忽视所有投诉"],
          ],
          [
            'Because findings are "recommendations rather than judgments that must be followed, the process can be informal, quick and free", and ombudsmen can ask "whether a decision was fair, reasonable and explained in the proper way."',
            "因为结论是建议而不是有约束力的判决，程序可以非正式、快捷、免费；监察专员还能审视决定是否公平、合理、解释充分。",
          ],
        ],
      ],
    }),
  ],
};
