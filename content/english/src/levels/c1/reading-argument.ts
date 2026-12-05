// The reading unit of the C1 theme Argument and Reasoning: how claims are tested, how arguments go wrong, and how
// people have reasoned their way to the truth.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [
  ...wordTopicsOf("argument"),
  "subordination-for-emphasis",
  "clauses-and-phrases-of-concession",
  "the-subjunctive-in-demands-and-proposals",
  "the-subjunctive-in-wishes-and-conditions",
  "inverted-conditionals",
]);

/** readingArgument is the reading unit of the theme Argument and Reasoning. */
export const readingArgument: ReadingUnitDef = {
  id: "c1-reading-argument",
  title: t("Argument and Reasoning", "论证与推理"),
  passages: [
    passage({
      id: "c1-argument-the-trial-of-the-peppered-moth",
      title: ["The Trial of the Peppered Moth", "桦尺蛾的审判"],
      body: `In 1848, a collector in Manchester caught a moth that should not have existed. The peppered moth, an insect like a small butterfly that flies at night, is usually pale, its wings covered in tiny dark spots, as though someone had shaken pepper over them, so that it is almost invisible against the pale trees on which it rests during the day. This one was almost entirely black. Within fifty years, however, the black form had become so common in the industrial cities of northern England that, in some places, nearly every peppered moth was dark.

The explanation that most biologists eventually came to accept was relatively simple. The smoke of the factories had killed the pale plants that grew on tree trunks and covered the bark in soot. Against this dark background, the pale moths stood out, and birds ate them, while the dark ones were overlooked. If that was true, the peppered moth was something extremely rare: evolution, in which the living things best suited to their surroundings survive and leave more young, happening quickly enough for people to watch it.

A plausible story, however, is not the same as a proven one. In the middle of the twentieth century, a British scientist, Bernard Kettlewell, set out to test it. He released large numbers of moths, each with a tiny mark of paint, of both forms into two woods, one polluted, near Birmingham, and one clean, in the countryside of Dorset, and then counted how many of each he could catch again. In the polluted wood, more dark moths survived; in the clean wood, more pale ones did. He also watched birds take the moths that were easiest to see. For decades, his results appeared in textbooks across the world as a perfect example of evolution in action.

Then the criticism began. Kettlewell, his critics argued, had released his moths during the day, although they usually fly at night, and in far greater numbers than would ever be found in nature. He had put them on tree trunks, where, it was claimed, they rarely rest. By around 2000, some writers had gone further and suggested that the whole story should be disregarded, and a few even implied that the results had been invented.

Some of the criticism was fair; much of it was overstatement. Faults in an experiment do not by themselves prove that its conclusion is false, only that the experiment cannot prove it to be true. The appropriate response was not to discredit the theory but to test it again, more carefully.

That is exactly what Michael Majerus, a biologist at the University of Cambridge, did. Over seven years, he released nearly five thousand moths in small numbers, at night, and let them choose their own resting places. He then watched, through the early hours of each morning, which ones birds found and ate. The pale moths were eaten considerably more often than the dark ones, which was precisely what the original explanation predicted, since by then the air of Cambridge had long been clean.

Meanwhile, nature had run its own experiment. After Britain passed laws in 1956 to reduce the smoke of its cities, the trees slowly recovered their pale covering, and the dark moths, once so common, became rare again. Had the theory been wrong, there would have been no reason to expect such a change. Majerus died before his results were completely published, but he had made his point: the case of the peppered moth had been through a hard trial and had come out stronger.`,
      grammar: ["inverted-conditionals", "clauses-and-phrases-of-concession"],
      names: ["Manchester", "England", "Kettlewell", "Birmingham", "Dorset", "Majerus", "Cambridge", "Britain", "Bernard", "Michael"],
      glossed: ["moth", "moths", "peppered"],
      questions: [
        [
          [
            "According to the explanation that naturalists accepted, why did the dark moths survive in industrial areas?",
            "按照博物学家所接受的解释，为什么深色的蛾在工业区存活下来？",
          ],
          ["Birds overlooked them on trunks darkened by smoke and soot", "在被烟尘熏黑的树干上，鸟没有注意到它们"],
          [
            ["The smoke of the factories killed the pale moths directly", "工厂的烟直接杀死了浅色的蛾"],
            ["Dark moths fly at night, when birds cannot see them", "深色的蛾在夜间飞行，鸟看不见它们"],
          ],
          [
            'Against the dark background "the pale moths stood out, and birds ate them, while the dark ones were overlooked."',
            "在深色的背景上，浅色的蛾很显眼，被鸟吃掉，而深色的蛾没有被注意到。",
          ],
        ],
        [
          ["What is the writer's view of the criticism of Kettlewell?", "作者如何看待对凯特尔韦尔的批评？"],
          [
            "Some of it was fair, but it called for a better test, not for dropping the theory",
            "其中一些是合理的，但它要求的是更好的检验，而不是放弃这个理论",
          ],
          [
            ["It proved that Kettlewell's results had been dishonest", "它证明了凯特尔韦尔的结果是不诚实的"],
            ["It was entirely unfair and should have been ignored", "它完全不公平，本应被忽视"],
          ],
          [
            '"Some of the criticism was fair; much of it was overstatement." The writer says the right response "was not to discredit the theory but to test it again, more carefully."',
            "作者认为批评有一部分合理，但很多是夸大；正确的做法不是否定理论，而是更仔细地重新检验。",
          ],
        ],
        [
          ["Why does the writer mention the laws that reduced the smoke of British cities?", "作者为什么提到减少英国城市烟尘的法律？"],
          ["The return of the pale moths afterward is further evidence for the theory", "此后浅色蛾的回归是支持这一理论的又一证据"],
          [
            ["To show that Kettlewell's woods were no longer polluted", "为了说明凯特尔韦尔的树林已不再受污染"],
            ["To explain why Majerus could not repeat the experiment", "为了解释马耶鲁斯为什么无法重复实验"],
          ],
          [
            'The dark moths "became rare again", and "had the theory been wrong, there would have been no reason to expect such a change."',
            "空气变干净后深色蛾又变少了；如果理论是错的，就没有理由预料到这种逆转，所以这是对理论的又一支持。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-man-who-asked-questions",
      title: ["The Man Who Asked Questions", "那个不停发问的人"],
      body: `Socrates, who lived in Athens in the fifth century BC, is among the most influential thinkers in history, and yet he never wrote a single word of philosophy. Everything we know about his ideas comes from others, above all from his student Plato, whose dialogues show Socrates in conversation with military commanders, politicians, poets and young men in the streets and markets of the city. What those conversations reveal is not a set of fixed beliefs but a method, and it is the method, rather than any particular conclusion, that has survived.

A typical dialogue begins with a simple question. Socrates asks someone who is confident of his own knowledge to define something that everyone thinks they understand: courage, perhaps, or justice, or friendship. The other man offers a definition, usually with complete assurance. Socrates does not reject it. Instead, he asks further questions, each of which seems harmless, until the speaker has agreed to a series of claims that contradict the definition he began with. Courage, one general suggests, is standing firm and not running away. But surely, Socrates replies, there are situations in which a wise decision to withdraw is the braver choice, and a person who stands firm out of pure pride is unwise rather than courageous. The definition, it turns out, was far too narrow, and a better one must be found.

Often, no better one is found. Many of the dialogues end without any agreed answer, with the speakers more confused than when they started. This might seem a disappointing result, but for Socrates it was the point. A person who realizes that he does not know something, he argued, is wiser than a person who believes, without reason, that he does, because only the first will go on looking for the truth. In Plato's account of his trial, Socrates says that he is wiser than other people only in this one respect: he does not imagine that he knows what he does not know.

Not everyone appreciated being shown their own ignorance in public, especially by a man who claimed to have no knowledge of his own. Socrates compared himself to an insect that bites a large, lazy horse to keep it awake, and Athens, it seems, eventually grew tired of being bitten. In 399 BC, he was put on trial, accused of showing no respect for the gods of the city and of having a bad influence on its young people, and he was condemned to death. Even then, according to Plato, he refused the chance to escape, arguing that it would be inconsistent to break the laws of the city he had lived under all his life.

The Socratic method survives today in places where it might least be expected. Law schools use it to train students to defend their arguments under pressure, and good teachers use it whenever they answer a question with another question, helping students to discover a contradiction for themselves rather than simply telling them that they are wrong. Its permanent value lies in a modest idea: that we test a belief best not by repeating it but by asking what would follow if it were true.`,
      grammar: ["clauses-and-phrases-of-concession", "subordination-for-emphasis"],
      names: ["Socrates", "Athens", "BC", "Plato", "Plato's", "Socratic"],
      questions: [
        [
          ["How does Socrates usually show that a definition is wrong?", "苏格拉底通常怎样表明一个定义是错的？"],
          [
            "He asks questions until the speaker agrees to statements that contradict it",
            "他不断提问，直到对方同意了与这个定义相矛盾的说法",
          ],
          [
            ["He rejects it at once and offers his own definition", "他立刻否定它，并提出自己的定义"],
            ["He asks other people in the market to vote on it", "他请市场上的其他人对它投票"],
          ],
          [
            'Socrates "does not reject it" but asks further questions "until the speaker has agreed to a series of claims that contradict the definition he began with."',
            "苏格拉底并不直接否定，而是不断追问，直到对方同意了一系列与原定义相矛盾的说法。",
          ],
        ],
        [
          ["Why did Socrates think that dialogues without an answer were not a failure?", "为什么苏格拉底认为没有答案的对话并不算失败？"],
          ["Knowing that you do not know is the start of looking for the truth", "知道自己不知道，是寻求真理的开始"],
          [
            ["He believed that no question has a true answer", "他认为任何问题都没有真正的答案"],
            ["He wanted the people he spoke with to feel foolish", "他想让与他谈话的人感到自己愚蠢"],
          ],
          [
            'A person who realizes he does not know "is wiser than a person who believes, without reason, that he does, because only the first will go on looking for the truth."',
            "意识到自己无知的人比自以为知道的人更明智，因为只有前者会继续寻求真理。",
          ],
        ],
        [
          ["What does the comparison with an insect that bites a horse suggest?", "把自己比作咬马的虫子，暗示了什么？"],
          ["Socrates saw his annoying questions as a service that kept the city alert", "苏格拉底认为他那些恼人的问题是在让城邦保持清醒"],
          [
            ["Socrates was afraid of the powerful men of Athens", "苏格拉底害怕雅典的权贵"],
            ["Socrates wanted to leave Athens for the countryside", "苏格拉底想离开雅典去乡下"],
          ],
          [
            'The insect bites a lazy horse "to keep it awake": the questions were unwelcome, but Socrates believed they did the city good. The writer adds that Athens "grew tired of being stung."',
            "虫子叮懒马是为了让它保持清醒：提问虽然令人讨厌，但苏格拉底认为这对城邦有益。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-doctor-nobody-believed",
      title: ["The Doctor Nobody Believed", "没人相信的医生"],
      body: `In 1846, a young Hungarian doctor, Ignaz Semmelweis, began work at the General Hospital of Vienna, one of the largest and most respected hospitals in Europe. It had two departments in which women gave birth, and Semmelweis soon noticed something disturbing about them. In the first, where the babies were delivered by doctors and medical students, around one mother in ten died of a fever in the days after the birth. In the second, where the work was done by midwives, women whose profession was to help at births, the figure was far lower. The difference was so well known that some women asked the staff again and again to admit them to the second department, and a few preferred to give birth in the street.

Semmelweis approached the problem as a careful thinker would. One by one, he examined the possible explanations and rejected those that did not fit the evidence. The weather could not be the cause, since both departments shared the same air. The number of patients could not explain it either, because the second department was the more crowded of the two. Even the position in which the women gave birth was changed in the first department, without result.

The answer came from a sad accident. In 1847, a colleague of his cut his finger while examining a dead body and soon died of an illness that looked very much like the fever of the mothers. Semmelweis drew a daring conclusion. The doctors and students, in contrast to the midwives, came to the births straight from examining the dead, and they must be carrying some invisible material on their hands. He therefore insisted that everyone wash their hands in a solution of a strong cleaning chemical before touching a patient. Within months, deaths in the first department fell to the level of the second.

One might expect such a result to have been welcomed with enthusiasm. Instead, it was largely rejected. Several reasons can be identified, and they are worth considering, because they still apply. First, Semmelweis had no theory to explain why washing worked; the idea that diseases are caused by microorganisms would not be accepted for another twenty years. To his colleagues, his claim seemed a correlation without an explanation. Second, he was slow to publish his results, and when he did, his writing was badly organized. Third, and perhaps most important of all, his conclusion implied that the doctors themselves had been responsible for the deaths of their patients, an accusation that many found unacceptable. Semmelweis did not help his case by writing angry letters that accused his opponents of causing the deaths.

Today his name is remembered with great respect, and his story is often told as a simple contest between truth and prejudice. That version is not wrong, but it is incomplete. The lesson is not only that the medical world of his time was stubborn, which it certainly was, but also that being right is not enough. Evidence that challenges the worldview of an audience, especially its view of itself, needs a convincing explanation and a patient advocate. Semmelweis had the evidence, but not the explanation; he had the passion, but not the patience. Had he combined all four, thousands of lives might have been saved.`,
      grammar: ["inverted-conditionals", "the-subjunctive-in-demands-and-proposals"],
      names: ["Hungarian", "Ignaz", "Semmelweis", "Vienna", "Europe"],
      glossed: ["midwives"],
      questions: [
        [
          ["Why could the weather not explain the difference between the two departments?", "为什么天气无法解释两个科室之间的差异？"],
          ["Both departments shared the same air", "两个科室呼吸的是同样的空气"],
          [
            ["The weather in Vienna did not change that year", "那一年维也纳的天气没有变化"],
            ["The second department was more crowded", "第二科室更拥挤"],
          ],
          [
            '"The weather could not be the cause, since both departments shared the same air." Crowding is a different explanation he also eliminated.',
            "天气不可能是原因，因为两个科室共用同样的空气；拥挤是他排除的另一个解释。",
          ],
        ],
        [
          [
            "Which reason for rejecting Semmelweis does the writer suggest was perhaps the most important?",
            "作者认为人们拒绝塞麦尔维斯的哪一个原因也许最重要？",
          ],
          ["His conclusion implied that doctors had caused their patients' deaths", "他的结论暗示医生自己造成了病人的死亡"],
          [
            ["He could not show that deaths really fell after washing", "他无法证明洗手后死亡人数真的下降了"],
            ["He refused to share his results with other doctors", "他拒绝与其他医生分享结果"],
          ],
          [
            '"Third, and perhaps most importantly, his conclusion implied that the doctors themselves had been responsible for the deaths of their patients."',
            "第三点，也许是最重要的一点：他的结论暗示医生自己要为病人的死亡负责。",
          ],
        ],
        [
          ["What is the writer's main point in the last paragraph?", "作者在最后一段的主要观点是什么？"],
          [
            "Being right is not enough without an explanation and a patient way of persuading people",
            "光是正确还不够，还需要解释和耐心的说服",
          ],
          [
            ["Semmelweis was wrong, and his colleagues were right to doubt him", "塞麦尔维斯错了，他的同事怀疑他是对的"],
            ["The story is simply a contest between truth and prejudice", "这个故事只是真理与偏见之间的较量"],
          ],
          [
            'The simple version "is not wrong, but it is incomplete": evidence that challenges a worldview "needs a convincing explanation and a patient advocate."',
            "作者认为简单的说法不全面：挑战世界观的证据需要令人信服的解释和有耐心的倡导者。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-problem-of-the-black-swan",
      title: ["The Problem of the Black Swan", "黑天鹅问题"],
      body: `For centuries, Europeans regarded the claim that all swans are white as one of the safest generalizations a person could make. Every swan anyone had ever seen in Europe was white, and the Roman poet Juvenal had used the phrase "a black swan" to describe something that could not exist. Then, in 1697, the Dutch explorer Willem de Vlamingh sailed up a river on the western coast of Australia and found it full of black swans. A belief supported by millions of observations had been destroyed by a single one.

The story is often used to illustrate a problem that the Scottish thinker David Hume described in the eighteenth century. Much of what we believe rests on inductive arguments: we observe that something has happened many times, and we conclude that it will happen again, or that it is always so. The sun has risen every morning of recorded history; therefore it will rise tomorrow. Hume observed that this kind of argument cannot be justified by logic alone. However many times something has happened, there is no contradiction in supposing that the next time it will not. We can only assume that the future will be like the past, and that assumption cannot itself be proven without relying on the very kind of argument it is meant to support.

Deductive arguments, by contrast, offer certain conclusions, but only of a limited kind. If all swans are white, and this bird is a swan, then this bird must be white. The conclusion must follow from the premises, the claims the argument starts from. But a deductive argument tells us nothing new about the world; it merely draws out what was already contained in what we assumed.

In the twentieth century, the thinker Karl Popper proposed a way out of Hume's problem that changed the way many scientists think about their work. Science, he argued, does not actually proceed by proving theories true. No number of white swans can establish that all swans are white, but one black swan is sufficient to show that the claim is false. There is, in other words, a fundamental difference between confirming a general claim and refuting it. A good scientific theory, in Popper's view, is one that makes daring predictions that could turn out to be wrong, and which survives every serious attempt to prove it wrong. A theory that no conceivable observation could contradict is not strong but empty, and it does not belong to science at all.

Popper's view has been criticized as well. In practice, scientists rarely abandon a successful theory because of one unexpected result, and they are often right not to, since the result may come from a faulty instrument or a mistake in the experiment. Nevertheless, his central idea has proven very durable. It reminds us that our most confident generalizations are always, in principle, temporary, and that the observation we have not yet made may be the one that matters most. Somewhere, there may always be another river full of black swans.`,
      grammar: ["clauses-and-phrases-of-concession"],
      names: [
        "Juvenal",
        "Dutch",
        "Willem",
        "de",
        "Vlamingh",
        "Australia",
        "Scottish",
        "David",
        "Hume",
        "Hume's",
        "Karl",
        "Popper",
        "Popper's",
        "Europeans",
        "Europe",
        "Roman",
      ],
      questions: [
        [
          ["What problem did David Hume find in inductive reasoning?", "大卫·休谟在归纳推理中发现了什么问题？"],
          [
            "It cannot be justified by logic alone, however many times something has happened",
            "无论某事发生过多少次，都无法仅凭逻辑来证明它",
          ],
          [
            ["It only works for statements about animals", "它只适用于关于动物的陈述"],
            ["It always leads to false conclusions", "它总是导致错误的结论"],
          ],
          [
            'Hume "observed that this kind of argument cannot be justified by logic alone. However many times something has happened, there is no contradiction in supposing that the next time it will not."',
            "休谟指出，这种推理无法仅靠逻辑证明：无论发生过多少次，假设下一次不会发生并不矛盾。",
          ],
        ],
        [
          ["According to Popper, what makes a theory scientific?", "按照波普尔的观点，什么使一个理论成为科学理论？"],
          ["It makes daring predictions that could turn out to be wrong", "它做出可能被证明是错误的大胆预测"],
          [
            ["No observation could ever contradict it", "任何观察都不可能与它矛盾"],
            ["It has been confirmed by millions of observations", "它已被数百万次观察证实"],
          ],
          [
            'A good theory "makes daring predictions that could turn out to be wrong"; one that no observation could contradict "is not strong but empty."',
            "好的理论会做出可能被证伪的大胆预测；任何观察都无法反驳的理论不是强大，而是空洞的。",
          ],
        ],
        [
          ["How does the writer treat Popper's ideas in the last paragraph?", "作者在最后一段如何对待波普尔的观点？"],
          ["The writer admits a criticism but still finds his central idea valuable", "作者承认一种批评，但仍认为他的核心观点有价值"],
          [
            ["The writer rejects them completely as unrealistic", "作者认为它们不切实际，完全否定"],
            ["The writer accepts them without any reservation", "作者毫无保留地接受它们"],
          ],
          [
            'Scientists "rarely abandon a successful theory because of one unexpected result", yet "nevertheless, his central idea has proven very durable."',
            "作者先指出科学家很少因一个意外结果就放弃理论，然后用“然而”说明他的核心观点依然经久不衰。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-should-voting-be-compulsory",
      title: ["Should Voting Be Compulsory?", "投票应该是强制的吗？"],
      body: `In 1922, less than sixty per cent of the Australians who were entitled to vote in the national election bothered to do so. Concerned that a government chosen by a minority that was getting smaller could not claim to represent the nation, Parliament passed a law in 1924 requiring that every citizen on the electoral roll vote at federal elections. At the next election, turnout, the share of voters who actually vote, rose to over ninety per cent, and it has stayed around that level ever since. A century later, compulsory voting is so much a part of Australian life that most Australians barely question it, while to many visitors from countries where voting is voluntary, it seems a remarkable restriction of personal freedom. Which view is more reasonable?

The case for compulsory voting rests on several arguments. The first is about whether a government is legitimate. When nearly everyone votes, the result reflects the views of the whole population, not merely of those who feel most strongly or find it easiest to reach a place to vote. In countries where voting is voluntary, turnout is usually lowest among the young, the poor and the less educated, so that their interests may receive less attention from politicians, who, for good reason, concentrate on the groups that actually vote. Compulsory voting, those who support it argue, corrects this distortion.

A second argument concerns the tone of politics. Where turnout is uncertain, parties spend enormous effort and money persuading those who support them to turn up, which can reward angry messages designed to inspire a devoted base. If everyone must vote anyway, parties have more reason to appeal to the calm middle ground. Finally, those who defend it point out that the duty is modest. Australians are not, in fact, made to choose a candidate; they must attend, have their name recorded, and may then leave their voting paper blank if they wish. The penalty for failing to vote without a valid reason is a small fine.

The arguments against it, however, deserve serious attention. The most fundamental is that freedom in a democracy should include the freedom not to take part, and that a person who refuses to vote may be expressing a genuine political opinion. Critics also question whether a vote cast under pressure of law is worth having. A citizen who knows little and cares less may simply choose at random, or number the candidates in the order they appear on the paper, a habit so common in Australia that it has its own name: the donkey vote. Such votes, the argument goes, add noise to the result rather than wisdom.

On balance, the case for compulsory voting seems the stronger one, though not by a great distance. The worry about badly informed voters is real, but there is little evidence that voluntary systems produce better informed voters; they mainly produce smaller numbers of them. And the restriction on freedom is slight compared with other public duties that democracies impose without much protest, such as serving on a jury or completing the census. Were voting voluntary in Australia, most Australians would probably still vote. The law simply ensures that those who would not are counted too.`,
      grammar: ["the-subjunctive-in-demands-and-proposals", "inverted-conditionals", "clauses-and-phrases-of-concession"],
      names: ["Australians", "Australia", "Australian", "Parliament"],
      glossed: ["turnout"],
      questions: [
        [
          ["What happened after the law of 1924 was passed?", "1924 年的法律通过后发生了什么？"],
          ["Turnout rose to over ninety per cent and stayed near that level", "投票率升至百分之九十以上，并一直保持在这一水平附近"],
          [
            ["Fewer than six in ten Australians voted", "不到六成的澳大利亚人投票"],
            ["Most Australians began to question the law", "大多数澳大利亚人开始质疑这项法律"],
          ],
          [
            'At the next election, turnout "rose to over ninety per cent, and it has stayed around that level ever since." Less than sixty per cent voted in 1922, before the law.',
            "下一次选举的投票率超过了百分之九十，此后一直保持在这一水平；不到六成是 1922 年立法之前的情况。",
          ],
        ],
        [
          ["Why do supporters think compulsory voting can make politics more moderate?", "支持者为什么认为强制投票能让政治更温和？"],
          [
            "Parties need not inspire a devoted base to make it turn up, so they appeal to the middle",
            "政党不必为了动员铁杆支持者投票而刺激他们，于是会争取中间选民",
          ],
          [
            ["Extreme parties are not allowed to take part in elections", "极端政党不允许参加选举"],
            ["Voters must choose a candidate from the moderate middle", "选民必须从中间派中选择候选人"],
          ],
          [
            'Where turnout is uncertain, parties use "angry messages designed to inspire a devoted base"; "if everyone must vote anyway, parties have more reason to appeal to the moderate middle."',
            "投票率不确定时，政党会用极端信息动员支持者；如果人人都必须投票，政党就更有理由争取温和的中间选民。",
          ],
        ],
        [
          ["How does the writer answer the objection about badly informed voters?", "作者如何回应关于选民不了解情况的反对意见？"],
          [
            "Voluntary systems do not seem to produce better informed voters, only fewer of them",
            "自愿投票制似乎并没有产生更了解情况的选民，只是选民更少",
          ],
          [
            ["Uninformed voters are not a real problem in Australia", "在澳大利亚，选民不了解情况不是真正的问题"],
            ["The donkey vote proves that compulsion works", "“驴子票”证明了强制投票是有效的"],
          ],
          [
            'The writer accepts that "the worry about badly informed voters is real", but adds that voluntary systems "mainly produce smaller numbers" of voters, not better informed ones.',
            "作者承认这种担忧是真实的，但指出自愿制并没有产生更了解情况的选民，只是让选民变少了。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-arguing-with-a-straw-man",
      title: ["Arguing with a Straw Man", "与稻草人争论"],
      body: `Imagine that a city council proposes reducing the number of cars allowed in the city center on weekends. One opponent stands up and declares that the council obviously wants to ban cars altogether and force everyone, including the elderly and the disabled, to walk everywhere. The audience is furious, and the proposal is defeated. Yet nobody had suggested anything of the kind. The opponent had not argued against the real proposal at all, but against a distortion of it that was far easier to attack.

This move is known as the straw man, after the figures made of straw, the dry remains of wheat, that soldiers once used for practice: they look a little like a real opponent, but they never fight back. It is one of several common errors in argument, usually called fallacies, which have been studied since the time of Aristotle. What makes them worth knowing is not that they are rare, but that they are everywhere, in political debates, in advertisements, in school arguments and in the comments beneath any article online, and that they are often very persuasive.

A second familiar fallacy attacks the person instead of the argument. A scientist who warns about the dangers of a certain chemical is dismissed because she once made an error in a different study, or because she is said to be rude to her colleagues. Neither fact, however, is relevant to whether her current claim is true. An argument stands or falls on its evidence and its logic, regardless of the character of the person who makes it. The exception is when whether the speaker is honest is itself the question, as when a witness in court has a reason to lie; even then, a doubt about the speaker is a reason to examine the claim more carefully, not a proof that it is false.

A third is the false choice, which presents two options as though they were the only ones available. "Either we cut taxes or the economy will collapse" ignores the many other options, from cutting spending to doing nothing at all. Related to it is the slippery slope, which takes its name from a hill on which, once you start sliding, you cannot stop. It claims that a modest first step will inevitably lead, through a chain of successive steps, to some disaster, without showing why each step must follow the one before it. Sometimes such chains are real; the point is that they need to be demonstrated, not merely asserted.

Learning to recognize these patterns is valuable, but it carries its own danger. Some people, once they have learned the names of the fallacies, begin to use them as weapons of their own, shouting "straw man!" or "slippery slope!" at any argument they do not like, as though giving a fallacy its name were the same as refuting a point. This is itself a lazy habit. Many arguments that look like fallacies are, under careful scrutiny, perfectly reasonable: a concern about where a policy might lead is not always a slippery slope, and asking whether an expert is independent is not always an attack on the person.

The most useful habit, then, is the opposite of the straw man. Before criticizing a view, state it in its strongest form, with such care and fairness that the people who hold it would agree with your summary. Only then is it worth arguing against. An argument that defeats the best version of an opposing view has actually achieved something; one that defeats a straw man has merely knocked over a figure of straw.`,
      grammar: ["the-subjunctive-in-wishes-and-conditions", "the-subjunctive-in-demands-and-proposals"],
      names: ["Aristotle"],
      glossed: ["straw", "slippery", "slope"],
      questions: [
        [
          ["What did the opponent in the first paragraph actually do?", "第一段中的反对者实际上做了什么？"],
          ["He attacked a distorted version of the proposal that nobody had made", "他攻击的是一个没有人提出过的、被歪曲的提案"],
          [
            ["He showed that the council wanted to ban cars altogether", "他证明了议会想要完全禁止汽车"],
            ["He gave evidence that the elderly would have to walk", "他提供证据表明老年人将不得不步行"],
          ],
          [
            '"The opponent had not argued against the real proposal at all, but against a distortion of it that was far easier to attack."',
            "反对者根本没有针对真正的提案，而是针对一个更容易攻击的歪曲版本。",
          ],
        ],
        [
          ["What danger does the writer see in learning the names of the fallacies?", "作者认为学会谬误的名称有什么危险？"],
          ["People may use the names to dismiss arguments instead of answering them", "人们可能用这些名称来打发论证，而不是回应它们"],
          [
            ["People may forget the names too quickly", "人们可能很快就忘记这些名称"],
            ["People may stop noticing real fallacies", "人们可能不再注意到真正的谬误"],
          ],
          [
            'Some people shout "straw man!" at arguments they dislike, "as though giving a fallacy its name were the same as refuting a point. This is itself a lazy habit."',
            "有些人对不喜欢的论证喊“稻草人”，好像说出谬误名称就等于驳倒了对方，这本身就是一种懒惰。",
          ],
        ],
        [
          ["What does the writer recommend in the last paragraph?", "作者在最后一段建议怎么做？"],
          ["State an opposing view in its strongest form before arguing against it", "在反驳对立观点之前，先以它最有力的形式把它说出来"],
          [
            ["Avoid arguing with people who hold opposing views", "避免与持对立观点的人争论"],
            ["Learn the names of as many fallacies as possible", "尽可能多地学习谬误的名称"],
          ],
          [
            'The writer advises: "Before criticizing a view, state it in its strongest form, with such care and fairness that the people who hold it would agree with your summary."',
            "作者建议，在批评一种观点之前，先把它最有力的形式清楚公正地说出来，让持这种观点的人也认同你的概括。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-galileos-falling-stones",
      title: ["Galileo's Falling Stones", "伽利略的下落石头"],
      body: `For almost two thousand years, educated Europeans accepted the teaching of the Greek thinker Aristotle that heavy objects fall faster than light ones, at a speed that depends on their weight: a stone ten times heavier than another would fall ten times as fast. The idea seemed to agree with everyday experience. A stone falls quickly, while a feather from a bird drifts slowly to the ground, and few people saw any reason to question an authority whose books had determined the education of the whole continent.

The person most famous for overturning this belief is the Italian scientist Galileo Galilei. According to a popular story, he dropped two balls of different weights from the Leaning Tower of Pisa and showed that they hit the ground together. Whether he actually did so is doubtful; the story comes from a biography written by one of his students many years later, and Galileo himself never described such an experiment. What he did describe, in a book published in 1638, is something arguably more impressive: an argument that shows Aristotle's view to be impossible without dropping anything at all.

The argument runs as follows. Suppose, as Aristotle claimed, that a heavy stone falls faster than a light one. Now tie the two stones together with a string and drop them. What should happen? On the one hand, the light stone, falling more slowly, ought to hold back the heavy one, so that the pair falls more slowly than the heavy stone would alone. On the other hand, the two stones tied together form a single object that is heavier than either, so they ought to fall faster than the heavy stone alone. The same assumption leads to two conclusions that contradict each other. Since both cannot be true, the assumption itself must be false. The only answer that avoids the contradiction, Galileo concluded, is that all objects fall at the same speed, regardless of their weight.

This kind of argument is known as a thought experiment, and it has a distinguished history in science. Its strength is that it exposes a problem inside an idea, rather than relying on measuring, which might be inaccurate or disputed. Its weak point is that it can only be as good as its assumptions, and the real world sometimes contains complications that the mind leaves out.

The feather is a good example. It really does fall more slowly than a stone, not because it weighs less but because the air resists its fall far more. Galileo understood this and argued that, in the absence of air, a feather and a stone would land together. He had no way to prove it, since no one could yet remove the air from a large space. More than three centuries later, the astronaut David Scott stood on the surface of the Moon, where there is no air, and dropped a hammer and a feather at the same moment in front of a television camera. They hit the ground together. Galileo, Scott remarked, had been right.`,
      grammar: ["subordination-for-emphasis"],
      names: [
        "Galileo",
        "Galileo's",
        "Galilei",
        "Aristotle",
        "Aristotle's",
        "Italian",
        "Leaning",
        "Pisa",
        "Europeans",
        "Greek",
        "David",
        "Scott",
        "Moon",
      ],
      glossed: ["feather"],
      questions: [
        [
          ["What does the writer suggest about the story of the Leaning Tower of Pisa?", "作者对比萨斜塔的故事有什么看法？"],
          ["It may never have happened, since Galileo himself did not describe it", "它可能从未发生过，因为伽利略本人并没有描述过"],
          [
            ["It is the main evidence against Aristotle's view", "它是反驳亚里士多德观点的主要证据"],
            ["It was described in Galileo's book of 1638", "伽利略 1638 年的书中描述了它"],
          ],
          [
            '"Whether he actually did so is doubtful": the story comes from a biography written many years later, "and Galileo himself never described such an experiment."',
            "这个故事是否真实值得怀疑：它出自多年后的一本传记，伽利略本人从未描述过这样的实验。",
          ],
        ],
        [
          ["How is Galileo's argument built?", "伽利略的论证是怎样构建的？"],
          [
            "He shows that Aristotle's assumption leads to two conclusions that contradict each other",
            "他表明亚里士多德的假设会导出两个互相矛盾的结论",
          ],
          [
            ["He measures the speed of two stones tied together", "他测量了绑在一起的两块石头的速度"],
            ["He compares the fall of a feather with the fall of a stone", "他比较了羽毛和石头的下落"],
          ],
          [
            '"The same assumption leads to two conclusions that contradict each other. Since both cannot be true, the assumption itself must be false."',
            "同一个假设导出两个相互矛盾的结论，两者不能都成立，所以这个假设本身是错的。",
          ],
        ],
        [
          ["Why does a feather fall more slowly than a stone on Earth?", "在地球上，羽毛为什么比石头落得慢？"],
          ["The air resists its fall far more", "空气对它下落的阻力大得多"],
          [
            ["It is lighter than the stone", "它比石头轻"],
            ["It has no weight at all", "它根本没有重量"],
          ],
          [
            'It falls more slowly "not because it weighs less but because the air resists its fall far more." On the Moon, with no air, they landed together.',
            "羽毛下落较慢不是因为它更轻，而是因为空气对它的阻力大得多；在没有空气的月球上，两者同时落地。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-horse-that-could-count",
      title: ["The Horse That Could Count", "会算数的马"],
      body: `At the beginning of the twentieth century, crowds gathered in a yard in Berlin to watch a horse do sums. His owner, a retired teacher, Wilhelm von Osten, would ask him a question, such as the sum of three and five, and the horse, known as Clever Hans, would tap the answer with his hoof, the hard part of his foot: eight taps, then stop. Hans could apparently add, subtract and divide, tell the time and recognize notes of music. Von Osten, who charged no money for the shows, was convinced that animals were far more intelligent than people assumed and that he had simply taught one in the proper way.

Many observers were skeptical, assuming some kind of trick. In 1904, a committee of experts, including a psychologist, a vet and the manager of a circus, examined Hans with great care. They found no evidence of cheating: Hans gave the right answer even when von Osten was absent and a stranger asked the questions. The committee concluded that no trick was involved, and the case was given to a young psychologist, Oskar Pfungst, for further investigation.

Pfungst approached the problem as a scientist should, by trying to make Hans fail. He varied the conditions one at a time. When the person asking knew the answer, Hans was almost always right. When the person asking did not know it, for example because the question was whispered by a different person, Hans was almost always wrong. When Hans wore blinkers that prevented him from seeing the person asking, his accuracy collapsed. The horse, it was clear, needed to see someone who knew the answer.

What Pfungst then discovered was more interesting than any trick. As Hans approached the correct number of taps, the people watching him, including von Osten, became slightly tense in expectation, and when he reached it, they relaxed, often raising their heads very slightly. These movements were tiny, and the people making them were completely unaware of them. Hans had learned to read these signals and stop tapping at the right moment. He was not doing sums; he was reading people, which in its own way was a significant achievement. Pfungst even found that he could make Hans stop at any number he chose by relaxing on purpose at the right time, although he could not prevent himself from making the signals without meaning to.

The case changed the way scientists design experiments. The "Clever Hans effect" is now the name for the way the expectations of an observer can unconsciously influence the subject being observed, whether it is an animal, a patient or a volunteer in a psychology study. It is one of the main reasons why careful studies are double-blind, a method in which neither the volunteers nor the researchers who deal with them know which treatment each volunteer is receiving. Recently, the same lesson has been applied to computers: programs that seem to solve a problem in a clever way sometimes turn out to be relying on some clue in the data that appeared there by accident, rather than on the ability their designers believed they had.

Nobody involved in the story of Clever Hans was lying. That is precisely why it teaches us so much. Sincere people, convinced of what they expect to see, can produce the very evidence that confirms their belief without ever knowing that they have done so.`,
      grammar: ["subordination-for-emphasis"],
      names: ["Berlin", "Wilhelm", "von", "Osten", "Clever", "Hans", "Oskar", "Pfungst", "Von"],
      glossed: ["blinkers", "hoof", "double-blind"],
      questions: [
        [
          ["What did the commission of 1904 conclude?", "1904 年的专家委员会得出了什么结论？"],
          ["That no trick was involved", "其中没有骗局"],
          [
            ["That von Osten was secretly giving Hans signals", "冯·奥斯滕在偷偷给汉斯打信号"],
            ["That Hans could really do arithmetic", "汉斯真的会做算术"],
          ],
          [
            '"They found no evidence of cheating... The committee concluded that no trick was involved." It did not explain how Hans did it, which is why Pfungst continued.',
            "委员会没有发现欺骗的证据，认为其中没有骗局，但没有解释原因，所以普丰斯特继续调查。",
          ],
        ],
        [
          ["Why did Pfungst vary the conditions one at a time?", "普丰斯特为什么一次只改变一个条件？"],
          ["To find out which condition Hans needed in order to answer correctly", "为了找出汉斯答对需要哪个条件"],
          [
            ["To give Hans time to rest between questions", "为了让汉斯在问题之间休息"],
            ["To prove that von Osten was dishonest", "为了证明冯·奥斯滕不诚实"],
          ],
          [
            'By changing one thing at a time he could see that Hans failed when the questioner did not know the answer or could not be seen: "The horse, it was clear, needed to see someone who knew the answer."',
            "每次只改变一个条件，他就能看出：提问者不知道答案或汉斯看不见提问者时，汉斯就会答错。",
          ],
        ],
        [
          ["What is the writer's main point in the last paragraph?", "作者在最后一段的主要观点是什么？"],
          [
            "Honest people can produce evidence for what they expect without knowing it",
            "诚实的人可能在不知不觉中制造出证实自己预期的证据",
          ],
          [
            ["The people around Clever Hans were trying to deceive the public", "聪明的汉斯周围的人在试图欺骗公众"],
            ["Animals are more intelligent than scientists believe", "动物比科学家所认为的更聪明"],
          ],
          [
            '"Nobody involved in the story of Clever Hans was lying." Sincere people "can produce the very evidence that confirms their belief without ever knowing that they have done so."',
            "故事里没有人不诚实；真诚的人可能在毫不知情的情况下，制造出证实自己信念的证据。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-razor-of-simplicity",
      title: ["The Razor of Simplicity", "简单的剃刀"],
      body: `When two explanations fit the same facts just as well as each other, which should we prefer? For more than six centuries, a common answer has been: the simpler one. This principle is known as Occam's razor, after William of Ockham, an English religious thinker of the fourteenth century, although the version most often quoted, that things should not be added beyond what is necessary, was in fact written by later writers who were summarizing his ideas. The "razor", a sharp blade for removing hair, is a metaphor: it shaves away assumptions that an explanation does not need.

A simple example shows how it works. Suppose you come home and find that a glass has fallen from the kitchen table and broken. One explanation is that the cat knocked it off. Another is that a burglar entered the house, broke nothing else, stole nothing, knocked the glass off the table and left without leaving any other sign. Both explanations fit the facts, but the second requires a whole series of extra assumptions, each of which might be false. Unless there is some further evidence of a burglar, the razor recommends the cat.

Doctors are taught a version of the same principle with a saying that is easy to remember: when you hear the sound of hooves, the hard feet of an animal running, think of horses, not zebras. A patient with a fever and a cough most probably has a common infection rather than a rare tropical disease, and it would be unreasonable to begin with the rare option. In science, too, the principle has been a guide in many important choices. When the astronomer Johannes Kepler showed in the early seventeenth century that the planets move in ellipses, slightly stretched circles, around the sun, he replaced a complicated system of circles moving on circles with a single, elegant rule, and the simpler description turned out to be the more accurate one.

It is important, however, to understand what the razor is and what it is not. It is not a law of nature, and it does not prove that the simpler explanation is true. The world has no duty to be simple, and many true explanations are extremely complex. Modern physics, for example, describes a universe that is far stranger and more complicated than earlier scientists believed, and the extra complexity was accepted because the evidence required it. The razor is better understood as a rule of method: a sensible way of deciding which explanation to test first, and a warning against adding assumptions merely to rescue a favorite theory.

It can also be misused. Some people invoke it to dismiss any explanation that seems complicated, even when the simpler alternative fails to account for all the facts. That is a misunderstanding of the principle, which applies only when two explanations fit the evidence just as well as each other. As a remark often said to come from Albert Einstein puts it, everything should be made as simple as possible, but no simpler.

What makes the razor so valuable is that every extra assumption is an extra chance of being wrong. A simple theory is easier to test, easier to refute and easier to improve. If the cat turns out to be innocent, the evidence will usually tell you so, and you can then go looking for the burglar with good reason.`,
      names: ["Occam's", "William", "Ockham", "English", "Johannes", "Kepler", "Albert", "Einstein"],
      glossed: ["razor", "hooves"],
      questions: [
        [
          [
            "Why does the writer say that the version of the principle most often quoted is not exactly Ockham's?",
            "作者为什么说最常被引用的说法并不完全是奥卡姆的原话？",
          ],
          ["It was written by later scholars summarizing his ideas", "它是后来的学者在概括他的思想时写下的"],
          [
            ["It was written by Kepler three centuries later", "它是开普勒三个世纪后写的"],
            ["Ockham believed that complex explanations were better", "奥卡姆认为复杂的解释更好"],
          ],
          [
            'The version most often quoted "was in fact written by later writers who were summarizing his ideas."',
            "最常被引用的那句话其实是后来概括他思想的学者写的。",
          ],
        ],
        [
          ["Why does the writer give the example of the cat and the burglar?", "作者为什么举猫和窃贼的例子？"],
          ["To show that the razor prefers the explanation with fewer extra assumptions", "为了说明剃刀原则偏向附加假设更少的解释"],
          [
            ["To prove that burglars never break glasses", "为了证明窃贼从不打碎杯子"],
            ["To show that simple explanations are always true", "为了说明简单的解释总是正确的"],
          ],
          [
            'Both explanations fit the facts, "but the second requires a whole series of extra assumptions, each of which might be false."',
            "两种解释都符合事实，但第二种需要一连串额外的假设，每一个都可能是错的。",
          ],
        ],
        [
          ["According to the writer, how is the razor best understood?", "按照作者的说法，怎样理解剃刀原则最好？"],
          ["As a sensible rule for deciding which explanation to test first", "作为决定先检验哪种解释的合理规则"],
          [
            ["As a law of nature that proves simple explanations true", "作为证明简单解释正确的自然法则"],
            ["As a reason to dismiss every complicated explanation", "作为否定一切复杂解释的理由"],
          ],
          [
            'It "is not a law of nature"; it "is better understood as a rule of method: a sensible way of deciding which explanation to test first."',
            "它不是自然法则，更应被理解为一种方法上的规则：决定先检验哪种解释的合理方式。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-beyond-reasonable-doubt",
      title: ["Beyond Reasonable Doubt", "排除合理怀疑"],
      body: `In a criminal trial, the prosecutor must prove that the accused person is guilty, and the accused does not have to prove anything at all. This principle, that a person is innocent until proven guilty, is so familiar that it is easy to forget how unusual it is. It means that when the evidence is uncertain, the uncertainty works in favor of the defendant. A jury that thinks the accused is probably guilty, but is not sure, must still find him not guilty.

The standard that the prosecutor has to meet is usually expressed by the phrase "beyond reasonable doubt." It does not require that the jury be absolutely certain, which is almost never possible, since almost any conclusion about the past could, in theory, be wrong. Nor does it permit a conviction based merely on probability, however high. Judges have struggled for generations to explain exactly what it does mean, and many now avoid defining it at all, telling juries simply that they must be sure. What the phrase signifies is a doubt for which a sensible person could give a reason, as opposed to an imagined or merely speculative one.

Civil cases, in which one person sues another, for example over a broken contract or damage to property, use a much lower standard. There, a claim succeeds if it is shown to be more likely true than not, a standard often described as the balance of probabilities. A court might therefore decide that a person is responsible for harm in a civil case, while a criminal court, considering the same events, finds him not guilty. This is not a contradiction. The two courts are asking different questions, with different consequences, and they demand different degrees of proof.

Why should the criminal standard be so demanding? The traditional answer is that the two possible errors differ in how serious they are. Finding an innocent person guilty is regarded as far worse than allowing a guilty one to go free, because it combines two kinds of injustice: an innocent person is punished, and the real offender remains free. In the eighteenth century, the English judge William Blackstone summarized this view in a famous comparison, writing that it is better that ten guilty people escape than that one innocent person suffer. The precise number has been a subject of debate ever since, but the principle behind it has influenced legal systems across the world.

The high standard has a cost, and it would not be honest to deny it. Some people who did commit crimes will be found not guilty because the evidence against them, though strong, is not quite strong enough. Victims and their families may experience such verdicts as a betrayal. Critics argue that in certain kinds of cases, where evidence is difficult to obtain, the standard makes justice almost impossible. These concerns are serious, and they have led to reforms in the way evidence is gathered and used in court.

Yet the alternative is worse. A society that set a lower standard of proof would punish more guilty people, but it would also punish more innocent ones, and every citizen would face a greater risk of being punished for something they did not do. The demand that the prosecutor prove the case beyond reasonable doubt is, in the end, a way of protecting not only those accused but all of us.`,
      grammar: ["the-subjunctive-in-demands-and-proposals", "clauses-and-phrases-of-concession"],
      names: ["English", "William", "Blackstone"],
      questions: [
        [
          [
            "What must a jury do if it thinks the accused is probably guilty but is not sure?",
            "如果陪审团认为被告可能有罪但不确定，必须怎么做？",
          ],
          ["Find him not guilty", "判定他无罪"],
          [
            ["Find him guilty, since probability is enough", "判定他有罪，因为可能性就足够了"],
            ["Ask the accused to prove that he is innocent", "要求被告证明自己无罪"],
          ],
          [
            '"A jury that thinks the accused is probably guilty, but is not sure, must still find him not guilty."',
            "认为被告可能有罪但不确定的陪审团，仍然必须判定他无罪。",
          ],
        ],
        [
          [
            "Why is it not a contradiction when a civil court and a criminal court reach different decisions about the same events?",
            "为什么民事法庭和刑事法庭对同一事件作出不同判决并不矛盾？",
          ],
          ["The two courts ask different questions and demand different degrees of proof", "两个法庭提出的问题不同，要求的证明程度也不同"],
          [
            ["Civil courts are not allowed to consider criminal evidence", "民事法庭不允许考虑刑事证据"],
            ["One of the two courts must have made a mistake", "两个法庭中必有一个犯了错"],
          ],
          [
            '"This is not a contradiction. The two courts are asking different questions, with different consequences, and they demand different degrees of proof."',
            "这并不矛盾：两个法庭问的是不同的问题，后果不同，要求的证明程度也不同。",
          ],
        ],
        [
          ["How does the writer build the argument in the last two paragraphs?", "作者在最后两段是如何组织论证的？"],
          [
            "The writer admits the costs of the high standard, then argues that lowering it would be worse",
            "作者先承认高标准的代价，再论证降低标准会更糟",
          ],
          [
            ["The writer lists the costs and concludes that the standard should be lowered", "作者列出代价，并得出应当降低标准的结论"],
            ["The writer ignores the critics and repeats Blackstone's ratio", "作者忽略批评者，只是重复布莱克斯通的比例"],
          ],
          [
            'The writer says "it would not be honest to deny" the cost and calls the concerns "serious", then answers: "Yet the alternative is worse."',
            "作者先承认高标准有代价、批评者的担忧是严肃的，然后用“然而另一种选择更糟”来回应。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-the-case-for-and-against-zoos",
      title: ["The Case For and Against Zoos", "支持和反对动物园的理由"],
      body: `By 1972, the Arabian oryx, a white antelope, a wild animal rather like a deer, had disappeared from the wild. The last wild animals had been killed in the deserts of Oman, and the species survived only because a few had been caught years earlier and taken to zoos, most notably to one in Phoenix, Arizona, where they were bred. In 1982, the first oryx born in captivity were released back into Oman, and today several thousand live in the wild or in protected areas across the Arabian Peninsula. Without zoos, the species would almost certainly be extinct.

Stories like this are at the center of the argument for zoos. Those who support them point out that modern zoos are no longer merely collections of unusual animals for public entertainment. The best of them run breeding programs for endangered species, fund conservation in the wild, and conduct research on animal health and behavior that would be difficult to carry out anywhere else. They also argue that zoos have a role in education. Most people will never see an elephant or a tiger in its natural habitat, and seeing one in person, they claim, encourages visitors to care about protecting wild places.

The case of the critics is just as serious. Their first argument concerns the welfare of the animals. Some species, such as elephants, which in the wild walk many kilometers a day in large family groups, and polar bears, whose natural range is enormous, appear to suffer in even the most generous areas. Animals in poor zoos often repeat the same behavior again and again, such as walking the same path from one end to the other for hours, which is regarded by most experts as a sign of stress. Critics also question the conservation argument. Most animals in zoos, they note, belong to species that are not endangered, and only a small share of the money that zoos spend goes to protecting animals in the wild. As for education, the evidence that a visit to the zoo actually changes how people behave toward nature is limited and contested.

Both sides, it seems, are right in part, and the useful question is not whether zoos should exist at all, but what kind of zoos deserve to exist. A zoo that keeps a lonely elephant in a concrete yard for the entertainment of visitors is very difficult to defend. A zoo that breeds endangered frogs, returns them to the wild and explains to its visitors why their habitat is disappearing is doing valuable work that might otherwise not be done.

This suggests a reasonable middle way. Zoos could be required to justify each species they keep, by showing either that it is part of a serious conservation program or that it can live a full and healthy life in captivity. Species that meet neither condition, such as those that need enormous areas to roam, would gradually disappear from zoos as the animals already there grow old. It is, admittedly, a demanding standard, and many zoos would have to change. But the story of the Arabian oryx shows what zoos at their best can achieve, and it is a standard that the best zoos already try to meet.`,
      grammar: ["inverted-conditionals", "clauses-and-phrases-of-concession"],
      names: ["Arabian", "Oman", "Phoenix", "Arizona", "Peninsula"],
      glossed: ["oryx", "antelope"],
      questions: [
        [
          ["Why does the writer begin with the story of the Arabian oryx?", "作者为什么以阿拉伯大羚羊的故事开头？"],
          ["It is a strong example of what zoos can do for conservation", "它是动物园能为保护物种做些什么的有力例子"],
          [
            ["It shows that hunting in Oman is still a serious problem", "它说明阿曼的狩猎仍是严重问题"],
            ["It proves that all zoo animals should be released", "它证明所有动物园里的动物都应该被放归"],
          ],
          [
            'Without zoos, "the species would almost certainly be extinct", and "stories like this are at the center of the argument for zoos." The writer returns to it in the last paragraph.',
            "没有动物园，这个物种几乎肯定已经灭绝；这类故事是支持动物园的论证核心，作者在最后一段又回到了它。",
          ],
        ],
        [
          ["Which point do the critics make about conservation?", "批评者在物种保护方面提出了什么观点？"],
          ["Most zoo animals belong to species that are not endangered", "动物园里的大多数动物属于并不濒危的物种"],
          [
            ["Zoos spend too much money protecting animals in the wild", "动物园在保护野生动物上花钱太多"],
            ["Breeding programs have never returned an animal to the wild", "繁育计划从未让任何动物回归野外"],
          ],
          [
            'Critics "note" that "most animals in zoos... belong to species that are not endangered", and only a small share of the money goes to the wild.',
            "批评者指出，动物园里的大多数动物属于不濒危的物种，而且只有一小部分资金用于保护野生动物。",
          ],
        ],
        [
          ["What is the writer's position?", "作者的立场是什么？"],
          [
            "Zoos should keep only species that serve conservation or can live well in captivity",
            "动物园只应饲养有助于物种保护或能在圈养中好好生活的物种",
          ],
          [
            ["All zoos should be closed as soon as possible", "所有动物园都应尽快关闭"],
            ["Zoos should continue exactly as they are now", "动物园应当完全保持现状"],
          ],
          [
            'The writer proposes that zoos "be required to justify each species they keep", either by conservation or by showing it "can live a full and healthy life in captivity."',
            "作者提出折中办法：动物园必须证明所养的每个物种要么属于严肃的保护计划，要么能在圈养中健康生活。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-argument-three-doors-and-a-goat",
      title: ["Three Doors and a Goat", "三扇门和一只山羊"],
      body: `In 1990, the magazine columnist Marilyn vos Savant answered a puzzle sent in by someone who read her column, and in doing so started one of the most passionate public arguments about a mathematical question that has ever taken place. Imagine, it said, that you are on a television game show and are offered a choice of three doors, behind one of which is a car, while behind each of the other two there is a goat. You pick a door, say number one, and then the host, who knows what is behind every door, then opens another door, say number three, to reveal a goat, and asks whether you would like to switch to door number two. Should you?

Vos Savant answered that you should: switching doubles your chances of winning the car, from one in three to two in three. The response was extraordinary. Thousands of people wrote to tell her she was wrong, among them many people with doctorates, some of whom expressed their displeasure in very rude terms. Obviously, they argued, once one door has been opened, two remain, and the car is just as likely to be behind one as behind the other. Switching could make no difference.

Their argument is intuitive, and it is wrong. The key is that the choice of the host is not random. He knows where the car is, and he will always open a door with a goat behind it, whatever you have chosen. Consider what happens if you decide in advance that you will switch. With your first choice, you have a one in three chance of picking the car, and if you did, switching loses. But you have a two in three chance of picking a goat, and in that case the host has no choice but to open the only other door with a goat, leaving the car behind the remaining door. Switching then wins. So a player who always switches wins two times out of three.

One way to make this result easier to accept is to exaggerate the problem. Suppose there were a hundred doors. You pick one, and the host, who knows where the car is, opens ninety-eight of the others, all of them hiding goats, leaving your door and one other closed. Would you still believe that the two remaining doors had the same chance, when your first pick, made before you knew anything, had only a one in a hundred chance of being right? The other door has survived a process of choosing that depended on the knowledge of the host, and that is precisely what makes it valuable.

Even professional experts in mathematical problems struggled to accept this result, which seemed to contradict common sense. According to a famous account, Paul Erdős, the great Hungarian who was one of the leading mathematical minds of the twentieth century, was still not convinced until he was shown a computer simulation of the game played many thousands of times, in which switching won about two times in three. Anyone can test the claim with three cups, a coin and a patient friend.

The puzzle is worth remembering not as a trick but as a lesson about how to think when we are uncertain. Our intuition tends to treat whatever options remain in front of us as if each were just as likely as the others, and to disregard the process that produced them. Yet the information contained in that process is often the most important information we have. The angry letter writers of 1990 were not silly; they were relying on an intuition that serves us well in many situations, and that fails in precisely the situations where someone else knows more than we do.`,
      names: ["Marilyn", "vos", "Savant", "Vos", "Hungarian", "Paul", "Erdős"],
      questions: [
        [
          ["Why does switching win two times out of three?", "为什么换门有三分之二的机会赢？"],
          ["The host knows where the car is and always opens a door with a goat", "主持人知道车在哪里，总是打开一扇后面是山羊的门"],
          [
            ["The host chooses which door to open at random", "主持人随机选择打开哪扇门"],
            ["The car is more often behind door number two", "车更常在二号门后面"],
          ],
          [
            '"The key is that the choice of the host is not random. He knows where the car is, and he will always open a door with a goat behind it, whatever you have chosen."',
            "关键在于主持人的选择不是随机的：他知道车在哪里，总会打开一扇后面是山羊的门。",
          ],
        ],
        [
          ["Why does the writer imagine a hundred doors?", "作者为什么设想有一百扇门？"],
          ["To make the answer easier to accept by exaggerating the problem", "通过夸大问题，让答案更容易被接受"],
          [
            ["To show that the original puzzle had a mistake", "为了说明原来的谜题有错误"],
            ["To prove that the letter writers of 1990 were right", "为了证明 1990 年的来信者是对的"],
          ],
          [
            '"One way to make this result easier to accept is to exaggerate the problem." With a hundred doors, it is clearer that the other closed door is the better choice.',
            "作者说，让这个问题不那么神秘的一个办法就是把它夸大：有一百扇门时，就更容易看出另一扇关着的门是更好的选择。",
          ],
        ],
        [
          ["What is the writer's attitude toward the angry letter writers of 1990?", "作者对 1990 年那些愤怒的来信者持什么态度？"],
          [
            "Understanding: their intuition usually works but fails in this kind of situation",
            "理解：他们的直觉通常有效，只是在这种情境下失灵",
          ],
          [
            ["Contempt: they were silly and should have known better", "蔑视：他们很愚蠢，本该更清楚"],
            ["Agreement: switching really makes no difference", "赞同：换门确实没有区别"],
          ],
          [
            'The letter writers "were not silly; they were relying on an intuition that serves us well in many situations, and that fails" when someone else knows more.',
            "作者认为这些读者并不愚蠢，他们依靠的直觉在很多情况下都有用，只在别人比我们知道得多时失灵。",
          ],
        ],
      ],
    }),
  ],
};
