// The reading unit of the C1 theme Economy, Business and Work: how prices and money arise, how firms grow, fail and
// organize work, and how economists test what rewards and rules really do.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("economy"), "tone-and-register-at-work"]);

/** readingEconomy is the reading unit of the theme Economy, Business and Work. */
export const readingEconomy: ReadingUnitDef = {
  id: "c1-reading-economy",
  title: t("Economy, Business and Work", "经济、商业与工作"),
  passages: [
    passage({
      id: "c1-economy-water-and-diamonds",
      title: ["Water and Diamonds", "水与钻石"],
      body: `Nothing is more useful than water, and yet it is usually cheap. Diamonds, on the other hand, are of little practical use, and yet a small one can cost as much as a car. Adam Smith, the Scottish thinker whose book The Wealth of Nations appeared in 1776, described this puzzle, and for about a century it caused trouble for anyone who tried to explain what gives a thing its price. If value depended on how useful a thing is, water should be precious and diamonds nearly worthless. The facts are the other way round.

Smith himself distinguished between two kinds of value, a step that later economists would build on. The first, which he called value in use, is how much a thing helps us to live. The second, value in exchange, is how much of other goods it can be traded for. Water has a great deal of the first and very little of the second, while diamonds have the opposite. This gave the problem a name, but it did not really solve it. Why should the two kinds of value come apart so completely?

For many years, the most popular answer looked at the cost of production. Diamonds, it was argued, are expensive because finding, digging and cutting them takes a great deal of labor, while water simply falls from the sky. There is some truth in this, but the explanation has a serious weak point. A painting that took a student a year to finish may sell for almost nothing, while a quick drawing made by a famous artist in ten minutes may sell for a fortune. Effort alone does not decide what people will pay.

The answer that most economists now accept was developed in the decade after 1870, at about the same time, by three economists working in different countries: William Stanley Jevons in England, Carl Menger in Austria and Léon Walras in Switzerland. Their key idea was that people do not choose between all the water in the world and all the diamonds in the world. They choose between one more glass of water and one more small diamond. What matters is the value of the next unit, which economists call marginal value.

Think about how that value changes. The first glass of water you drink on a hot day may save your life. The second is very welcome, the tenth is pleasant, and the last glass of a long day is something you would be glad to give away. Because there is so much water available, most of us have already used it for everything important, and the next glass serves only a minor purpose. Diamonds are so rare that hardly anyone has as many as they would like, so the next one is still wanted. The price follows the value of the last unit, not the total value of all units together.

The idea did not make the cost of production irrelevant. In the long run, if diamonds could be made at low cost in large numbers, their supply would rise and the value of the next one would fall. In fact, this has begun to happen. Diamonds grown in labs are now identical in their chemistry to those taken from the ground, and their price has dropped a great deal as factories have learned to produce more of them.

The old puzzle also has a lesson for daily life. In a desert, the order of the two values would quickly change places: a person traveling with no water would trade a bag of diamonds for a single bottle. Prices are not fixed properties of things. They depend on how much of something is already available and how badly the next unit is needed, and they can change as quickly as those conditions do.`,
      names: [
        "Adam",
        "Smith",
        "Scottish",
        "Wealth",
        "Nations",
        "William",
        "Stanley",
        "Jevons",
        "Carl",
        "Menger",
        "Austria",
        "Léon",
        "Walras",
        "Switzerland",
      ],
      glossed: ["marginal"],
      questions: [
        [
          ["What puzzle does the passage begin with?", "文章以什么难题开头？"],
          ["Why something as useful as water is cheap while diamonds are expensive", "为什么像水这样有用的东西很便宜，而钻石却很贵"],
          [
            ["Why diamonds are harder than water", "为什么钻石比水硬"],
            ["Why water is more useful in deserts than in cities", "为什么水在沙漠里比在城市里更有用"],
          ],
          [
            '"Nothing is more useful than water, and yet it is usually cheap." Diamonds "are of little practical use, and yet a small one can cost as much as a car."',
            "水是最有用的，却通常很便宜；钻石没什么实际用处，一小颗却可能和一辆车一样贵。",
          ],
        ],
        [
          [
            "Why does the writer mention the painting by a student and the quick drawing by a famous artist?",
            "作者为什么提到初学者的画和名家的速写？",
          ],
          ["To show that the cost of production cannot fully explain price", "为了说明生产成本不能完全解释价格"],
          [
            ["To show that famous artists work faster than beginners", "为了说明名家比初学者画得快"],
            ["To argue that paintings are worth more than diamonds", "为了论证画比钻石更值钱"],
          ],
          [
            'The example shows the "serious weak point" of the cost explanation: "Effort alone does not decide what people will pay."',
            "这个例子说明了成本解释的严重缺陷：光靠付出的努力并不能决定人们愿意付多少钱。",
          ],
        ],
        [
          [
            "What can be inferred about the price of water for a person lost in a desert?",
            "对于在沙漠中迷路的旅行者来说，水的价格可以推断出什么？",
          ],
          ["It would be very high, because the next bottle would be badly needed", "会非常高，因为他极其需要下一瓶水"],
          [
            ["It would stay low, because water is always plentiful", "会保持很低，因为水总是很充足"],
            ["It would depend only on the cost of carrying the water", "只取决于运水的成本"],
          ],
          [
            'In a desert "a person traveling with no water would trade a bag of diamonds for a single bottle", because prices depend on "how badly the next unit is needed."',
            "在沙漠里，没有水的旅行者愿意用一袋钻石换一瓶水，因为价格取决于人们多么需要下一个单位。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-eighteen-steps-to-make-a-pin",
      title: ["Eighteen Steps to Make a Pin", "做一根别针的十八道工序"],
      body: `The Wealth of Nations, the book by Adam Smith that is often said to be the foundation of modern economics, does not begin with kings, trade or gold. It begins with a small factory making pins. Smith described how a single worker, with no special training and no machines, could hardly make one pin in a day, and certainly not twenty. In the factory he had in mind, however, the job was divided into about eighteen separate steps. One man drew out the wire, another straightened it, a third cut it, a fourth ground the point until it was sharp, a fifth prepared the top to receive the head, and so on. Even putting the pins into paper was a task of its own.

The result, according to Smith, was astonishing. Ten workers organized in this way could make about forty-eight thousand pins a day, or about four thousand eight hundred each. That was hundreds of times more than any of them could have produced alone. Smith called this arrangement the division of labor, and he argued that it was the main reason why some nations had become so much richer than others.

He gave three explanations for its power. First, a worker who repeats one simple task becomes much more skillful at it. Second, no time is lost in moving from one kind of work to another, putting down one set of tools and picking up the next. Third, when a job is broken into simple steps, it becomes easier to invent machines to carry out each step. Many inventions, Smith observed, had been made by ordinary workers looking for a way to make their own small task easier.

The idea reaches far beyond factories. A modern economy is a vast division of labor, in which almost nobody makes more than a tiny part of the things they use. A teacher does not grow her own food, build her own house or make her own phone. She specializes in teaching and exchanges the money she earns for the products of millions of other specialists. Smith also saw that the division of labor depends on the size of the market. A village of a hundred people cannot support even one person who makes nothing but pins, let alone ten of them. Only when goods can be sold to large numbers of people does it make sense to divide the work into such small parts.

What is often forgotten is that Smith was worried about this as well. Later in the same book, he warned that a man whose whole life is spent performing a few simple operations has no chance to use his understanding, and may become as ignorant as it is possible for a human being to become. He did not conclude that the division of labor should be abandoned. Instead, he argued that the government should pay for schools, so that the children of ordinary workers could learn to read, write and count, whatever work they did later.

Smith's description of the pin factory was not based entirely on his own visits. Experts in history have shown that he drew on a French encyclopedia of the time, which contained a detailed article on pin making with a drawing of every step. His numbers should therefore be treated as an example to illustrate a point rather than as the result of careful measuring. Yet the principle has held up well. When the American car manufacturer Henry Ford introduced the moving assembly line in 1913, the time needed to build a car fell from about twelve hours to about an hour and a half.

Smith's two pictures of the same process, one of rising wealth and one of lives that grow narrow, are still a subject of debate. Each new wave of technology raises the same question: how can a society gain the benefits of specialization without leaving workers with nothing to think about?`,
      names: ["Adam", "Smith", "Smith's", "Wealth", "Nations", "Henry", "Ford"],
      glossed: ["pins", "pin", "specializes", "specialists", "specialization", "encyclopedia"],
      questions: [
        [
          [
            "According to Smith, why does dividing work into steps make workers more productive?",
            "按照斯密的说法，为什么把工作分成步骤能提高工人的效率？",
          ],
          [
            "Workers grow more skillful, lose no time changing tasks, and simple steps are easier to mechanize",
            "工人更熟练，不用在不同工作之间切换浪费时间，而且简单步骤更容易用机器完成",
          ],
          [
            ["Workers are paid more for each pin they make", "工人每做一根别针就能多拿钱"],
            ["Each worker can choose the step he likes best", "每个工人都能选择自己最喜欢的步骤"],
          ],
          [
            'Smith gave three explanations: a worker "becomes much more skillful", "no time is lost in moving from one kind of work to another", and simple steps make it "easier to invent machines."',
            "斯密给出三点解释：工人更熟练，不必在不同工作之间来回切换，简单的步骤也更容易发明机器来完成。",
          ],
        ],
        [
          ["What is the purpose of the fifth paragraph?", "第五段的目的是什么？"],
          [
            "To show that Smith also saw a danger in the division of labor and proposed a remedy",
            "说明斯密也看到了分工的危害，并提出了补救办法",
          ],
          [
            ["To show that Smith wanted to abolish factories", "说明斯密想要废除工厂"],
            ["To describe how pins were packed into paper", "描述别针如何被装进纸里"],
          ],
          [
            'The paragraph says "Smith was worried about this as well" and that he "argued that the government should pay for schools."',
            "这一段指出斯密对此同样感到担忧，并主张由政府出钱办学校。",
          ],
        ],
        [
          ["Why does the writer say Smith's numbers should be treated as an illustration?", "作者为什么说斯密的数字应当被视为一种说明？"],
          ["They came partly from a book rather than from his own careful measurement", "这些数字部分来自一本书，而不是他自己的仔细测量"],
          [
            ["Later workers made fewer pins than he said", "后来的工人做的别针比他说的少"],
            ["He admitted that he had never seen a pin", "他承认自己从未见过别针"],
          ],
          [
            'He "drew on a French encyclopedia of the time", so "his numbers should therefore be treated as an example to illustrate a point rather than as the result of careful measuring."',
            "他参考了当时的一部法国百科全书，因此他的数字应被视为一种说明，而不是仔细的测量。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-a-reward-for-rat-tails",
      title: ["A Reward for Rat Tails", "老鼠尾巴的赏金"],
      body: `In 1897, the French rulers of Hanoi, in what is now Vietnam, began to build a modern quarter of the city, with wide streets, large houses and, under the ground, a new system of sewers. The sewers were a source of pride. They were also, it soon turned out, a perfect home for rats. By 1902, the number of animals had grown to an enormous size, and they were coming up through the drains into the most expensive houses in the city. The fear of plague, a disease that rats can spread and that often kills, made the problem urgent.

The authorities first hired teams of workers to go down into the sewers and kill the rats. The teams were successful, at least at first, killing thousands a day. But the numbers below ground seemed hardly to fall, and the work was dirty and slow. So the authorities tried a different approach. They offered a small reward to any member of the public who brought in a dead rat. So that no official would have to handle the bodies, they decided that it was enough to bring in the tail.

At first, the plan seemed to work. Thousands of tails were brought in. Then strange reports began to arrive. People were seeing rats without tails running through the streets. Rather than killing the rats, some people were catching them, cutting off their tails, and letting them go, so that they could breed and produce more tails in future. Later, the authorities discovered that some people outside the city had even begun to raise rats on purpose, as a kind of farm. The reward was eventually cancelled, and the rats remained.

The story, which was described by the American expert in history Michael Vann, has become a famous example of what is sometimes called a perverse incentive: a reward that encourages exactly the behavior it was meant to prevent. The authorities wanted a smaller number of rats. What they actually paid for was more tails. As long as those two things moved together, the plan worked. As soon as people found a way to produce tails without reducing the number of rats, the two came apart.

The lesson is often expressed in a rule connected with the British economist Charles Goodhart: when a measure becomes a target, it ceases to be a good measure. A number that is a useful sign of something is often valuable precisely because nobody is trying to change it on purpose. Once people receive a reward for changing the number itself, they will look for the cheapest way to do so, and that way may have little to do with the goal.

Examples are easy to find in modern organizations. A call center that judges its staff by how short their calls are may find that staff end calls before problems are solved. A school that is judged only by test scores may spend its time on test practice rather than on learning. Managers who are paid for meeting short-term targets may make decisions that harm a firm in the long run. In none of these cases need anyone be cheating; people are responding in a sensible way to the rules they have been given.

None of this means that rewards should never be used. They often work well, especially when what is measured is very close to what is wanted. The story suggests instead that anyone who designs a reward should first ask a simple question: if people tried to earn this reward in the easiest possible way, what would they do? If the answer is something the designer would not welcome, the design needs to change before anyone is paid.`,
      names: ["Hanoi", "Vietnam", "Michael", "Vann", "Charles", "Goodhart"],
      glossed: ["sewers", "rats", "rat", "plague", "drains", "tails", "tail", "breed", "perverse"],
      questions: [
        [
          ["Why did the authorities ask only for the tails of the rats?", "当局为什么只要老鼠的尾巴？"],
          ["So that no official had to handle the bodies", "这样官员就不必处理老鼠的尸体"],
          [
            ["Because the tails carried the disease", "因为尾巴携带疾病"],
            ["Because the tails were sold to farmers", "因为尾巴会被卖给农民"],
          ],
          [
            '"So that no official would have to handle the bodies, they decided that it was enough to bring in the tail."',
            "为了让官员不必处理老鼠的尸体，他们决定只要交来尾巴就可以了。",
          ],
        ],
        [
          ["What can be inferred from the reports of rats without tails?", "从“没有尾巴的老鼠”的报告中可以推断出什么？"],
          ["People were cutting off tails and releasing the rats to breed", "人们剪下尾巴后把老鼠放走，让它们继续繁殖"],
          [
            ["A new kind of rat had arrived in the city", "城里出现了一种新的老鼠"],
            ["The sewer workers had become more careful", "下水道工人变得更加小心了"],
          ],
          [
            'Some people were "catching them, cutting off their tails, and letting them go, so that they could breed and produce more tails in future."',
            "有些人抓到老鼠后剪下尾巴，再把它们放走，让它们繁殖，将来好产出更多的尾巴。",
          ],
        ],
        [
          ["What is the main point the writer draws from the story?", "作者从这个故事中得出的主要观点是什么？"],
          [
            "A reward should be designed by asking how people could earn it in the easiest way",
            "设计奖励时应先想一想人们会用最省事的什么办法去获得它",
          ],
          [
            ["Rewards should never be used in organizations", "组织里永远不应该使用奖励"],
            ["People who exploit rewards are always cheating", "利用奖励漏洞的人总是不诚实的"],
          ],
          [
            'The writer says "none of this means that rewards should never be used" and that a designer should ask "if people tried to earn this reward in the easiest possible way, what would they do?"',
            "作者说这并不意味着永远不该使用奖励，而是设计者应该先问：如果人们用最省事的办法去挣这份奖励，他们会怎么做？",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-five-dollars-a-day",
      title: ["Five Dollars a Day", "日薪五美元"],
      body: `On 5 January 1914, the Ford Motor Company announced a decision that surprised the whole of the United States. From the following week, most of the workers in its factory near Detroit would be paid five dollars for a working day of eight hours. Until then, they had earned about $2.34 for a day of nine hours. In a single day, Ford had roughly doubled the pay of thousands of people. The next morning, about ten thousand men gathered outside the factory gates, hoping to be hired.

Newspapers and other employers reacted with alarm. Some called the plan a serious mistake; others warned that it would ruin the company and give workers across the country expectations that no employer could meet. Henry Ford liked to present the decision as an act of generosity, and he also said that he wanted his own workers to be able to buy the cars they built. Both explanations have been repeated many times. Most experts in history, however, believe that the real reasons were more practical.

The moving assembly line, which Ford had introduced in 1913, had made the factory far more productive, but it had also made the work dull, hard and fast. Workers no longer built a car; they repeated one small task for hours while the line moved past them. Many simply left. In 1913, the company had to hire about fifty thousand people in order to keep a workforce of about fourteen thousand. Each new worker had to be found and given training, and each departure interrupted the line. Absence was also a serious problem: on an ordinary day, around one worker in ten did not appear.

After the new rate of pay was introduced, the number of workers leaving fell a great deal, and so did absence. The company found that it could choose the best people from long lines of applicants, and that workers who were afraid of losing such a well paid job worked harder and more steadily. Productivity rose, and profits rose with it. Ford later called the decision one of the best decisions for reducing costs that the company had ever made. Paying more, in this case, had made the factory cheaper to run.

Economists have a name for this idea: the efficiency wage. A firm may choose to pay more than the lowest wage at which it could find workers, because higher pay reduces the cost of replacing staff, attracts better applicants and encourages effort. The idea helps to explain why some firms pay well even when many people are looking for work.

The story has a darker side that is often left out. The five dollars was not simply a wage. More than half of it was a share of profits, which a worker received only if he met certain conditions. The company created a Sociological Department, whose staff visited workers' homes to check that they lived in a way the company considered proper: that they were clean, saved money and did not drink too much. Workers who failed these checks could lose the extra pay. Women, and men under twenty-two, were at first largely excluded. Today, such checks into employees' private lives would be regarded by most people as unacceptable, and even at the time they were criticized. The department was reduced within a few years.

The new wage therefore teaches two lessons at once. It shows that generous pay can be a sound business decision rather than charity, and that a firm's interest and its workers' interest can sometimes move together. It also shows how easily the power of an employer over pay can become power over the rest of the life of a worker.`,
      grammar: ["tone-and-register-at-work"],
      names: ["Ford", "Motor", "Company", "Detroit", "Henry", "Ford's", "Sociological", "Department", "workers'", "employees'", "firm's"],
      glossed: ["workforce", "absence", "applicants", "efficiency"],
      questions: [
        [
          ["According to most historians, why did Ford raise wages?", "按照大多数历史学家的看法，福特为什么提高工资？"],
          ["To stop workers leaving and staying away, which was costly", "为了阻止工人离职和缺勤，因为这代价很高"],
          [
            ["Because the government required it", "因为政府要求这样做"],
            ["Because the company was about to fail", "因为公司快要倒闭了"],
          ],
          [
            'Experts "believe that the real reasons were more practical": the company "had to hire about fifty thousand people in order to keep a workforce of about fourteen thousand", and absence "was also a serious problem."',
            "历史学家认为真正的原因更现实：公司为了维持约一万四千人的员工队伍，不得不招聘约五万人，缺勤也是个严重问题。",
          ],
        ],
        [
          ["What does Ford's remark about cutting costs suggest?", "福特说这一决定是削减成本之举，这说明了什么？"],
          ["Higher pay saved the company more than it cost", "提高工资为公司省下的钱比花的更多"],
          [
            ["The company soon reduced wages again", "公司不久又降低了工资"],
            ["Ford regretted the decision", "福特后悔做了这个决定"],
          ],
          ['"Paying more, in this case, had made the factory cheaper to run."', "在这件事上，多付工资反而让工厂的运营成本更低了。"],
        ],
        [
          ["What is the purpose of the sixth paragraph?", "第六段的目的是什么？"],
          ["To present a darker side of the plan that is often left out", "介绍这个计划中常被略去的不那么光彩的一面"],
          [
            ["To prove that Ford was only interested in charity", "证明福特只关心慈善"],
            ["To explain how the assembly line worked", "解释流水线是如何运作的"],
          ],
          [
            'The paragraph begins "The story has a darker side that is often left out" and describes visits to "check that they lived in a way the company considered proper."',
            "这一段开头说这个故事有常被略去的不那么光彩的一面，接着讲到公司派人上门检查工人是否按公司认为得体的方式生活。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-the-bubble-that-caught-newton",
      title: ["The Bubble That Caught Newton", "套住牛顿的泡沫"],
      body: `Isaac Newton, who explained the motion of the planets and the nature of light, is usually remembered as one of the cleverest people who ever lived. In 1720, however, he lost a large part of his savings in one of the most famous financial disasters in history, and according to a story that may or may not be true, he remarked afterwards that he could calculate the movements of the heavenly bodies, but not how mad people could be.

The South Sea Company had been set up in London in 1711. In return for taking over a large part of the debt of the British government, it received the right to trade with the Spanish colonies in South America. In practice, that trade was small and seldom earned a profit, because Britain and Spain were often at war. The company's real business became finance: it persuaded people who held government debt to exchange it for shares in the company, and the higher the price of those shares, the better the deal for the company.

In the first half of 1720, the price of South Sea shares rose from about £128 to about £1,000. The company encouraged the rise in every way it could. It lent money to investors so that they could buy more shares, paid generous favours to politicians, and spread optimistic stories about the wealth that trade would soon bring. Rising prices attracted new investors, whose purchases pushed prices higher still, and for a few months the process seemed capable of continuing forever. Dozens of other companies appeared, some with plans that were clearly impossible, and found eager investors all the same.

Newton's part in the story is revealing. He had bought shares early and sold them in the spring of 1720 at a handsome profit. Then, watching the price continue to climb, and perhaps watching his friends grow rich, he bought back in, at a much higher price, not long before the peak. By the autumn, the price had collapsed to under £200. Newton is believed to have lost about twenty thousand pounds, a fortune at the time. His niece later said that he could not bear to hear the company mentioned for the rest of his life.

Economists call an episode of this kind a bubble: a period in which the price of something rises far above any reasonable estimate of its value, because people expect to sell it later to someone else at an even higher price. While prices keep rising, that expectation proves correct and seems to confirm itself. A bubble ends when there is nobody left to buy, at which point the same process works the other way, and selling causes falling prices, which cause more selling.

What makes Newton's experience worth studying is that he was neither ignorant nor careless. He had concluded, with good reason, that the price was too high, and had acted on that conclusion in the spring. What defeated him was not a lack of intelligence but the difficulty of standing aside while others appeared to grow rich. Researchers who study financial decisions have found the same pattern many times since: investors are strongly influenced by recent rises, and the fear of missing out can overcome a sound view about value.

The collapse led to a parliamentary investigation, which found that several leaders of the company and members of the government had accepted bribes, and some of them were punished. Parliament also passed a law making it harder to create new companies, which remained in force for more than a century. Every generation since has had a bubble of its own, from railway shares in the middle of the nineteenth century to internet companies at the end of the twentieth century, and the warning of 1720 has rarely been enough to prevent the next one.`,
      names: ["Isaac", "Newton", "Newton's", "South", "Sea", "Company", "London", "Spanish", "America", "Britain", "Spain", "company's"],
      glossed: ["bubble", "shares", "favours", "niece", "peak", "parliamentary", "bribes", "heavenly"],
      questions: [
        [
          ["How did the South Sea Company mainly make its money?", "南海公司主要靠什么赚钱？"],
          ["Through finance, by exchanging government debt for its own shares", "通过金融手段，用自己的股票换取政府债券"],
          [
            ["Through profitable trade with South America", "通过和南美洲的有利可图的贸易"],
            ["Through lending money to the Spanish government", "通过借钱给西班牙政府"],
          ],
          [
            'Trade "was small and seldom earned a profit", and "the company\'s real business became finance: it persuaded people who held government debt to exchange it for shares in the company."',
            "贸易规模小且很少盈利，公司真正的业务变成了金融：它说服持有政府债券的人用债券换取公司股票。",
          ],
        ],
        [
          ["What does the writer suggest was the real cause of Newton's loss?", "作者认为牛顿亏损的真正原因是什么？"],
          ["Finding it hard to stand aside while others seemed to grow rich", "看到别人似乎在发财时，很难置身事外"],
          [
            ["A mistake in his calculations of the company's value", "他对公司价值的计算出了错"],
            ["Bad advice from his niece", "他侄女给的坏建议"],
          ],
          [
            '"What defeated him was not a lack of intelligence but the difficulty of standing aside while others appeared to grow rich."',
            "打败他的不是智力不足，而是眼看别人似乎在发财时很难置身事外。",
          ],
        ],
        [
          ["How does the writer explain why a bubble keeps growing for a time?", "作者如何解释泡沫为什么能持续膨胀一段时间？"],
          [
            "People buy expecting to sell higher, and rising prices seem to prove them right",
            "人们买入是期待以更高价卖出，而上涨的价格似乎证明他们是对的",
          ],
          [
            ["The true value of the company keeps rising", "公司的真实价值不断上升"],
            ["The government buys shares to support the price", "政府买入股票来托住价格"],
          ],
          [
            'In a bubble "people expect to sell it later to someone else at an even higher price", and "while prices keep rising, that expectation proves correct and seems to confirm itself."',
            "在泡沫中，人们期待以后能以更高的价格卖给别人；只要价格继续上涨，这种期待就会被证明是对的，似乎在自我证实。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-the-lights-at-hawthorne",
      title: ["The Lights at Hawthorne", "霍桑工厂的灯光"],
      body: `Between 1924 and 1932, a series of experiments was carried out at the Hawthorne Works, a large factory near Chicago that made equipment for the American telephone system. The first studies asked an apparently simple question: would workers produce more if the lights in the factory were brighter? The researchers raised the light in one group of rooms and compared the output with that of rooms in which the light stayed the same.

The results were hard to understand. Output rose in the rooms with brighter light, but it also rose in the rooms where nothing had changed. When the researchers made the light weaker, output in some cases continued to rise, until the workers could barely see what they were doing. Whatever was affecting productivity, it did not seem to be the light itself.

Later experiments examined other conditions. In one famous study, a small group of women who assembled electric parts was moved to a separate room, where their output could be measured carefully, and the researchers changed their conditions one after another: rest breaks, shorter hours, free refreshments. Output tended to rise with almost every change, and in some reports it stayed high even when the original conditions were restored. Researchers from Harvard University, among them Elton Mayo, who became the most famous interpreter of the studies, concluded that what mattered was not the physical conditions but the human ones. The women had been given attention, their opinions had been asked, and they had become a close group with a sense of shared purpose.

From this work came the idea that became known as the Hawthorne effect: people may change their behavior simply because they know they are being observed. The idea had a large influence on the way firms were managed. It encouraged firms to pay attention to the feelings of workers, to the relationships within teams, and to the role of supervisors, rather than treating employees as parts of a machine that responded only to pay and physical conditions.

In more recent decades, however, the studies themselves have been examined with a critical eye. Researchers who looked again at the original records found that the experiments were badly controlled by modern standards. In the relay room, two of the five women were replaced partway through, apparently because they were talking too much and working too slowly, and the new women were among the fastest workers. The women were also paid in part according to the output of their small group, which gave them a direct financial reason to work harder. In 2011, two economists reanalyzed the surviving data from the experiments with light and found little evidence of the dramatic effect that had been described.

None of this means that being observed never changes behavior. Many later studies, especially in medicine and education, have found that people do behave in a different way when they know they are part of a study, and researchers try to design their experiments with this in mind. Yet the name has stuck to an effect that, ironically, the original experiments demonstrate rather badly.

The story therefore teaches two lessons. It shows how an important idea about work, that people respond to attention and respect as well as to money and conditions, can emerge from imperfect research. It also shows how a vivid story, once it enters textbooks, can be repeated for decades with more confidence than the evidence deserves. Both lessons are worth remembering whenever a single famous study is offered as proof of a broad truth about human nature.`,
      names: ["Hawthorne", "Works", "Chicago", "Harvard", "University", "Elton", "Mayo"],
      glossed: ["assembled", "refreshments", "interpreter", "supervisors", "relay", "partway", "reanalyzed", "ironically"],
      questions: [
        [
          ["What was confusing about the lighting experiments?", "照明实验中令人困惑的是什么？"],
          ["Output rose even where the lighting had not changed or was made worse", "即使照明没有变化甚至变暗了，产量也上升了"],
          [
            ["Output fell whenever the light was raised", "每次调亮灯光产量都下降"],
            ["The workers refused to take part", "工人拒绝参加实验"],
          ],
          [
            'Output "also rose in the rooms where nothing had changed", and when the light was lowered "output in some cases continued to rise."',
            "在条件没有任何变化的房间里产量也上升了；灯光调暗后，有些情况下产量仍在上升。",
          ],
        ],
        [
          [
            "Why does the writer mention that two women were replaced and that the group was paid by its output?",
            "作者为什么提到有两名女工被替换、以及小组按产量计酬？",
          ],
          ["To show other reasons why output might have risen, apart from attention", "为了说明除了受到关注之外，产量上升可能还有其他原因"],
          [
            ["To show that the women were unhappy with their pay", "为了说明这些女工对工资不满意"],
            ["To prove that the Hawthorne effect does not exist at all", "为了证明霍桑效应根本不存在"],
          ],
          [
            'The new women "were among the fastest workers", and pay "gave them a direct financial reason to work harder", so the experiments "were badly controlled by modern standards."',
            "新换来的女工是速度最快的工人之一，按产量计酬也给了她们努力工作的直接经济理由，所以按现代标准来看这些实验控制得很差。",
          ],
        ],
        [
          ["What is the main purpose of the last paragraph?", "最后一段的主要目的是什么？"],
          [
            "To draw two lessons: about responding to people at work, and about trusting famous studies",
            "得出两点教训：一是关于工作中如何对待人，二是关于对著名研究的信任",
          ],
          [
            ["To recommend brighter lighting in factories", "建议工厂使用更亮的照明"],
            ["To argue that textbooks should never describe experiments", "主张教科书永远不应描述实验"],
          ],
          [
            'The paragraph says the story "therefore teaches two lessons", about an idea that "can emerge from imperfect research" and about how a vivid story "can be repeated for decades with more confidence than the evidence deserves."',
            "这一段说这个故事在两方面有启发：一个重要的观点可能来自不完善的研究；一个生动的故事可能被人们带着超出证据的信心重复几十年。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-the-stone-money-of-yap",
      title: ["The Stone Money of Yap", "雅浦岛的石币"],
      body: `On Yap, a group of small islands in the western Pacific Ocean, some of the most valuable objects in the community are enormous discs of stone with a hole in the middle. The largest are taller than a person and weigh several tons. The stone, a kind of limestone that does not occur on Yap, was cut on the islands of Palau, about four hundred kilometers away, and carried home across the open sea in canoes and on rafts, a voyage that was long, difficult and sometimes fatal. For centuries, these stones, known as rai, served the people of Yap as a form of money.

What has interested economists most is how the stones were used. Because the largest ones were far too heavy to move, they were rarely carried from one owner to another when they changed hands. Instead, the community simply remembered who owned each stone. When a stone was given in exchange, as part of a marriage, to settle a dispute or in return for some important service, everyone concerned agreed that it now belonged to someone new, while the stone itself stayed exactly where it was, often outside the house of its former owner.

The most famous story about rai was reported by an American visitor, William Henry Furness, who lived on the islands in the early twentieth century. A family in one village was regarded as very wealthy, although nobody had ever seen its stone. Generations earlier, it was said, the stone had been brought from Palau, but during a storm the raft carrying it had broken loose and the stone had sunk to the bottom of the sea. The men who had been on the voyage all testified that it was a fine and valuable stone and that its loss was not their fault. The community accepted that it still existed, and its value was respected as if it were lying in front of the family's house.

The economist Milton Friedman later used this story to make a point about modern money. A great deal of the wealth of a modern economy also exists only as records. When someone pays for a purchase with a card, no coins move: numbers are changed in the computers of banks. Gold kept in a national bank may change owners without ever leaving its room. What makes such money work is not the physical object but the shared agreement about who owns what. On this view, the stone at the bottom of the sea is not as strange as it first appears.

The value of a rai stone was not simply a matter of size. The history of each stone mattered too: how difficult its journey had been, who had brought it, and whether lives had been lost on the way. A smaller stone with a remarkable story could be worth more than a larger one with an ordinary past. This suggests that the stones mattered to people in part as records of effort and courage, and that their worth depended on the memory of the whole community.

The system was disturbed in the late nineteenth century, when an Irish American captain, David O'Keefe, began to carry large numbers of stones to Yap on his ship, using modern tools to cut them. The islanders accepted these stones, but in general treated them as less valuable than the ones that had been obtained in the traditional way. Easy stones, it seems, were worth less, much as any money loses value when too much of it can be produced too easily.

Today the islands use the American dollar for everyday purchases, but rai stones are still exchanged on important occasions, and who owns each stone is still recorded in the memory of the community.`,
      names: [
        "Yap",
        "Pacific",
        "Ocean",
        "Palau",
        "rai",
        "William",
        "Henry",
        "Furness",
        "family's",
        "Milton",
        "Friedman",
        "Irish",
        "David",
        "O'Keefe",
        "islanders",
      ],
      glossed: ["discs", "limestone", "canoes", "rafts", "raft", "testified"],
      questions: [
        [
          ["Why were the largest stones rarely moved when they changed owners?", "为什么最大的石币易主时很少被搬动？"],
          ["They were far too heavy, so the community simply remembered who owned them", "它们太重了，所以人们只需记住它们归谁所有"],
          [
            ["Moving them was forbidden by law", "法律禁止搬动它们"],
            ["They were kept in a bank", "它们被存放在银行里"],
          ],
          [
            '"Because the largest ones were far too heavy to move, they were rarely carried from one owner to another." Instead, "the community simply remembered who owned each stone."',
            "最大的石币太重，无法搬动，所以易主时很少被运走，人们只需记住每块石头归谁所有。",
          ],
        ],
        [
          ["What point did Milton Friedman use the story to make?", "米尔顿·弗里德曼用这个故事说明什么观点？"],
          ["Modern money also depends on shared agreement and records, not on physical objects", "现代货币同样依赖共识和记录，而不是实物"],
          [
            ["Modern banks should use stone instead of gold", "现代银行应该用石头代替黄金"],
            ["The people of Yap did not understand money", "雅浦岛的人不懂货币"],
          ],
          [
            '"What makes such money work is not the physical object but the shared agreement about who owns what."',
            "让这种货币运作起来的不是实物，而是人们对谁拥有什么的共同认可。",
          ],
        ],
        [
          ["What can be inferred from the islanders' attitude to O'Keefe's stones?", "从岛民对奥基夫运来的石头的态度可以推断出什么？"],
          ["Part of a stone's value came from the effort and risk of obtaining it", "石头的部分价值来自获得它所付出的努力和冒的风险"],
          [
            ["The islanders preferred stones cut with modern tools", "岛民更喜欢用现代工具切割的石头"],
            ["O'Keefe's stones were made of a different rock", "奥基夫的石头是用另一种岩石做的"],
          ],
          [
            'They treated his stones "as less valuable than the ones that had been obtained in the traditional way", and the stones "mattered to people in part as records of effort and courage."',
            "岛民认为他的石头不如用传统方式获得的石头值钱，而石币的价值部分在于它记录了付出的努力和勇气。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-the-company-that-invented-its-own-rival",
      title: ["The Company That Invented Its Own Rival", "发明了自己对手的公司"],
      body: `In 1975, a young engineer called Steven Sasson, working in a laboratory of the Eastman Kodak Company in Rochester, New York, built a strange machine about the size of a toaster. It took twenty-three seconds to record a single image in black and white, which it kept on a cassette tape, and the picture, only a hundred pixels wide, had to be displayed on a television set. It was the first digital camera. When Sasson showed it to managers at the company, their reaction, as he later recalled, was polite but cautious. One of them asked why anyone would want to look at photos on a television.

At the time, Kodak was one of the most successful companies in the world. It dominated the market for camera film in the United States, and most of its profits came not from selling cameras but from selling film, chemicals and paper, and from developing pictures, every time a customer took a picture. A camera that needed no film threatened exactly the part of the business that earned the most money.

It would be easy to conclude that Kodak simply failed to see the future, but the record suggests something more complicated. The company did not ignore digital technology. It invested large sums in research, held many important patents, and in the last decade of the century sold some of the first digital cameras for ordinary consumers. Internal reports predicted, with great accuracy, how quickly digital photography would replace film. The difficulty was not knowledge but action. Every step toward digital cameras reduced the sales of the film that paid for the company, while the new products earned far smaller profits.

The business writer Clayton Christensen called this kind of situation the innovator's dilemma. A successful firm listens to its best customers and invests in improving the products they already want, which is usually the sensible thing to do. A new technology often begins by being worse than the existing one in the ways those customers care about, and it appeals at first to small markets that promise little profit. By the time the new technology has improved enough to attract the main market, firms that were free of the old business have often moved ahead.

Kodak's decline was gradual and then sudden. Sales of film reached their peak around 2000 and then fell rapidly, as digital cameras and, later, phones with cameras took their place. In 2012, the company went through bankruptcy, a legal process that allowed it to continue operating while it reorganized its debts. It survived, much smaller, by concentrating on commercial printing and other special businesses. The digital camera, meanwhile, had become one of the most common inventions in history.

Some observers point to a rival company, Fujifilm of Japan, which met the same threat. Fujifilm also lost most of its film business, but it used its knowledge of chemistry and thin films to move into new fields, such as medical equipment and even products for skin care. Its success suggests that what a company knows how to do can sometimes be separated from what it happens to sell, and that surviving may depend on recognizing the difference early.

The case is a warning, but not a simple one. It suggests that being first to invent something is not enough, and that the habits and incentives which make a firm successful in one period can become obstacles in the next. Most of all, it shows how hard it is for any organization to choose to reduce its own best source of income, even when it can see that change is coming.`,
      names: [
        "Steven",
        "Sasson",
        "Eastman",
        "Kodak",
        "Company",
        "Rochester",
        "New",
        "York",
        "Kodak's",
        "Clayton",
        "Christensen",
        "innovator's",
        "Fujifilm",
        "Japan",
      ],
      glossed: ["toaster", "cassette", "pixels", "patents", "consumers", "dilemma", "innovator", "rival"],
      questions: [
        [
          ["Why did a digital camera threaten Kodak in particular?", "为什么数码相机对柯达威胁特别大？"],
          ["Most of Kodak's profits came from film and developing pictures", "柯达的大部分利润来自胶卷和冲洗照片"],
          [
            ["Kodak had never made cameras before", "柯达以前从来没有做过相机"],
            ["Digital cameras were much more expensive than film", "数码相机比胶卷贵得多"],
          ],
          [
            '"Most of its profits came not from selling cameras but from selling film, chemicals and paper", so the new camera "threatened exactly the part of the business that earned the most money."',
            "柯达的大部分利润不是来自卖相机，而是来自卖胶卷、化学药品和相纸，所以这种新相机威胁的恰恰是公司最赚钱的业务。",
          ],
        ],
        [
          ["What is the main point of the third paragraph?", "第三段的主要观点是什么？"],
          [
            "Kodak understood digital technology; its problem was acting on that knowledge",
            "柯达了解数码技术，它的问题在于如何据此采取行动",
          ],
          [
            ["Kodak refused to spend any money on research", "柯达拒绝在研究上花任何钱"],
            ["Kodak's reports wrongly predicted the future of film", "柯达的报告错误地预测了胶卷的未来"],
          ],
          [
            '"The company did not ignore digital technology", and its reports predicted the change "with great accuracy." "The difficulty was not knowledge but action."',
            "公司并没有忽视数码技术，其内部报告也相当准确地预测了变化。困难不在于知识，而在于行动。",
          ],
        ],
        [
          ["Why does the writer mention Fujifilm?", "作者为什么提到富士胶片？"],
          [
            "To show that a firm facing the same threat could survive by using its knowledge in new fields",
            "为了说明面临同样威胁的公司可以把自己的知识用到新领域而生存下来",
          ],
          [
            ["To show that Japanese firms never make mistakes", "为了说明日本公司从不犯错"],
            ["To explain who invented the digital camera", "为了解释是谁发明了数码相机"],
          ],
          [
            'Fujifilm "used its knowledge of chemistry and thin films to move into new fields", which suggests "what a company knows how to do can sometimes be separated from what it happens to sell."',
            "富士胶片利用自己在化学和薄膜方面的知识进入新领域，这说明一家公司会做什么，有时可以和它恰好在卖什么分开来看。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-two-states-and-a-wage",
      title: ["Two States and a Wage", "两个州和一份工资"],
      body: `Few questions in economics have caused as much argument as this one: when the government raises the minimum wage, the lowest hourly pay that employers are allowed to offer, does it help workers on low pay or harm them? The traditional answer, found in many textbooks for decades, was straightforward. If the price of something rises, people buy less of it. If labor becomes more expensive, employers will hire a smaller number of workers, and some of the people the law was meant to help will lose their jobs or never find one.

The difficulty is that this prediction is hard to test. Wages and jobs are affected by countless other forces, from the state of the economy to changes in technology, and a rise in the minimum wage usually happens at the same time as many other changes. Comparing the number of jobs before and after a rise cannot show which of these forces was responsible.

In 1992, two economists at Princeton University, David Card and Alan Krueger, found a way around this problem. That year, the state of New Jersey raised its minimum wage from $4.25 to $5.05 an hour, while Pennsylvania, the state next door, kept its minimum at $4.25. The two states share a border and, in the area that Card and Krueger studied, very similar economic conditions. Whatever else was happening to the economy, it was happening on both sides of the border. Pennsylvania could therefore serve as a comparison group, showing what would probably have happened in New Jersey if the law had not changed. Economists call a situation of this kind a natural experiment.

Card and Krueger chose fast-food restaurants, because they employ many workers at or near the minimum wage, and because their work is similar from one restaurant to the next. Their team asked more than four hundred restaurants in the two states about their staff and wages, both before the rise and several months after it. If the traditional view was right, the number of jobs in New Jersey should have fallen compared with Pennsylvania.

It did not. The researchers found no evidence that the rise had reduced jobs; if anything, the number of jobs in the New Jersey restaurants had grown slightly compared with those across the border. Their results, published in 1994, caused a storm. Some economists welcomed them as a challenge to a theory that had been accepted with too little evidence. Others raised questions about the data, which had been collected by telephone, and a later study using official payroll records produced different results. Card and Krueger examined those records in turn and argued that their main conclusion still held.

Several explanations have been offered for the result. One is that in many local labor markets employers have some power to set wages below what workers would earn in a market with full competition, perhaps because workers cannot easily move or look for other jobs. In that case, a higher minimum wage can raise pay without reducing jobs, and may even attract more people into work. Another is that employers adjust in other ways, for example by raising prices slightly or by accepting smaller profits, or that workers with better pay are less likely to leave.

Most economists now agree that small or medium rises in the minimum wage have smaller effects on jobs than the simple theory predicted. They still disagree, however, about how large a rise can be before jobs are lost, and the answer probably depends on local conditions. In 2021, David Card shared the Nobel Prize in economics, in part for this work. Its most important long-term contribution may be less any single conclusion about wages than the method itself: the careful search for natural experiments that allow economists to test their theories against the evidence.`,
      names: ["Princeton", "University", "David", "Card", "Alan", "Krueger", "New", "Jersey", "Pennsylvania", "Nobel", "Prize"],
      glossed: ["hourly", "payroll", "fast-food"],
      questions: [
        [
          ["Why was Pennsylvania useful to Card and Krueger?", "为什么宾夕法尼亚州对卡德和克鲁格有用？"],
          [
            "It had similar conditions but no change in the minimum wage, so it could serve as a comparison",
            "那里的条件相似，但最低工资没有变化，可以作为对照组",
          ],
          [
            ["It had a much higher minimum wage than New Jersey", "那里的最低工资比新泽西州高得多"],
            ["Its restaurants refused to answer the survey", "那里的餐馆拒绝回答调查"],
          ],
          [
            'The two states had "very similar economic conditions", so "Pennsylvania could therefore serve as a comparison group, showing what would probably have happened in New Jersey if the law had not changed."',
            "两个州的经济条件非常相似，所以宾夕法尼亚州可以作为对照组，显示如果法律没有改变，新泽西州大概会是什么情况。",
          ],
        ],
        [
          ["What does the fifth paragraph mainly show about the reaction to the study?", "第五段主要说明了人们对这项研究有怎样的反应？"],
          ["It divided economists, and its data were challenged and defended", "它让经济学家产生分歧，其数据既受到质疑也得到辩护"],
          [
            ["It was ignored by other economists", "其他经济学家都忽视了它"],
            ["It was accepted at once by every economist", "所有经济学家都立刻接受了它"],
          ],
          [
            'The results "caused a storm": some "welcomed them", "others raised questions about the data", and Card and Krueger "argued that their main conclusion still held."',
            "这些结果引起了轩然大波：有人表示欢迎，有人质疑数据，而卡德和克鲁格则坚持认为他们的主要结论仍然成立。",
          ],
        ],
        [
          [
            "According to the writer, what may be the most lasting contribution of the work?",
            "按照作者的说法，这项研究最持久的贡献可能是什么？",
          ],
          ["Its method of using natural experiments to test theories", "它利用自然实验来检验理论的方法"],
          [
            ["Proof that the minimum wage should always be raised", "证明最低工资总是应该提高"],
            ["A new law about fast-food restaurants", "一项关于快餐店的新法律"],
          ],
          [
            'Its most important long-term contribution "may be less any single conclusion about wages than the method itself: the careful search for natural experiments."',
            "它最持久的贡献也许不在于关于工资的某个结论，而在于方法本身：仔细寻找自然实验。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-the-plane-that-was-too-costly-to-stop",
      title: ["The Plane That Was Too Costly to Stop", "停不下来的飞机"],
      body: `Concorde was one of the most beautiful machines of the twentieth century. With its narrow body, its long thin nose and its swept wings, it could fly at twice the speed of sound, crossing the Atlantic from London to New York in about three and a half hours, less than half the time taken by an ordinary passenger plane. It was also, by almost any financial measure, a failure, and its name has become attached to one of the most common errors in economic decisions.

The project began in 1962, when the governments of Britain and France signed an agreement to develop the plane together. The original estimate of the cost of development was about £150 million to £170 million. As the work went on, the estimate rose again and again, until the final cost was well over £1 billion, many times the first figure. At the same time, the prospects for selling the plane grew worse. Rising fuel prices in the decade after 1970 made such a thirsty aircraft expensive to run, and many countries restricted supersonic flights over land because of the loud boom that the plane produced when it passed the speed of sound. Airlines that had expressed interest withdrew their orders. In the end, only twenty Concordes were built, and only fourteen of them entered service with passengers, all flown by the national airlines of the two countries.

Long before the end, many people involved could see that the plane would never earn back its cost. Yet the project continued. Part of the reason was political: the agreement had been designed to make it difficult for either side to withdraw, and neither government wished to be seen abandoning a symbol of national achievement. But one argument was repeated again and again in public debate: so much had already been spent that stopping now would mean wasting it all.

Economists call money that has already been spent and cannot be recovered a sunk cost, and they argue that it should play no part in a rational decision about the future. The only relevant question is whether the benefits still to come will be greater than the costs still to be paid. Money spent last year is gone, no matter which choice is made today. Allowing it to influence the decision can lead people to continue a failing project simply to avoid admitting that the earlier spending was a mistake. In honor of the plane, the error is often called the Concorde fallacy.

The same pattern appears in ordinary life. A person who has paid for a concert ticket may go out in a storm to attend a performance they no longer wish to see, because otherwise the money would be wasted. A student who has spent two years on a course they no longer enjoy may continue mainly because of the time already invested. A firm may keep spending on a product that customers have rejected, because so much has already been put into it. In each case, the past is allowed to decide a question that should be decided by the future.

Psychologists have suggested several reasons why people find sunk costs so hard to ignore. We feel losses more strongly than equal gains, and abandoning a project turns a possible loss into a certain one. We also want to appear consistent, to others and to ourselves, and changing course can feel like admitting that we were wrong.

Concorde itself flew passengers for twenty-seven years, until 2003. It was admired, and many who flew in it remembered the experience for the rest of their lives. Its story does not prove that every great project should be stopped when costs rise. It does suggest that the right reason to continue is what lies ahead, not what has already been spent.`,
      names: ["Concorde", "Concordes", "Atlantic", "London", "New", "York", "Britain", "France"],
      glossed: ["swept", "supersonic", "boom", "thirsty", "rational", "fallacy"],
      questions: [
        [
          ["Which reasons made Concorde harder to sell?", "哪些原因让协和式飞机更难卖出去？"],
          ["Rising fuel prices and limits on supersonic flights over land", "燃油价格上涨，以及陆地上空限制超音速飞行"],
          [
            ["It was slower than ordinary passenger planes", "它比普通客机慢"],
            ["It could not cross the Atlantic", "它无法飞越大西洋"],
          ],
          [
            '"Rising fuel prices in the decade after 1970 made such a thirsty aircraft expensive to run, and many countries restricted supersonic flights over land because of the loud boom."',
            "二十世纪七十年代燃油价格上涨，让这种耗油大的飞机运营成本很高；许多国家又因为巨大的音爆而限制陆地上空的超音速飞行。",
          ],
        ],
        [
          [
            "According to economists, what should a rational decision about continuing a project depend on?",
            "按照经济学家的说法，是否继续一个项目的理性决定应取决于什么？",
          ],
          ["Whether future benefits will be greater than future costs", "未来的收益是否会大于未来的成本"],
          [
            ["How much money has already been spent", "已经花了多少钱"],
            ["Whether the project is a national symbol", "这个项目是不是国家的象征"],
          ],
          [
            '"The only relevant question is whether the benefits still to come will be greater than the costs still to be paid."',
            "唯一相关的问题是：未来的收益是否会大于还要付出的成本。",
          ],
        ],
        [
          ["What is the purpose of the examples of the concert ticket and the student?", "音乐会门票和学生的例子有什么作用？"],
          [
            "To show that the same error appears in ordinary life, not only in large projects",
            "说明同样的错误也出现在日常生活中，而不只出现在大型项目里",
          ],
          [
            ["To show that students should never change their courses", "说明学生永远不应该换课程"],
            ["To argue that concerts are a waste of money", "论证音乐会是浪费钱"],
          ],
          [
            'The paragraph begins "The same pattern appears in ordinary life" and concludes that "the past is allowed to decide a question that should be decided by the future."',
            "这一段以“同样的模式也出现在日常生活中”开头，并总结说：本应由未来决定的问题却被过去左右了。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-why-keyboards-kept-qwerty",
      title: ["Why Keyboards Kept QWERTY", "键盘为什么一直是 QWERTY"],
      body: `Look at the top row of letters on almost any keyboard in the countries where English is spoken, and you will find the same six letters on the left, which give the layout its name. The arrangement is so familiar that few people ever ask where it came from or whether it is the best possible one. Its history, however, has become the center of a long debate about how technologies are chosen, and whether markets always select the best of them.

The layout was developed in the decade after 1870 by Christopher Latham Sholes, an American printer and inventor, for one of the first commercial typewriters. In early machines, the metal arms that carried the letters could jam together if two keys that were close to each other were hit one quickly after the other. According to the usual account, Sholes arranged the letters in part to separate pairs that often appear together in English, so that the arms would jam less often. The typewriter was sold by the Remington company, became a success, and its layout spread with it.

As typing became a common skill, the layout gained a strong advantage that had nothing to do with its design. Schools taught it because offices used it, offices bought it because typists had learned it, and manufacturers produced it because customers expected it. Each new person who learned the layout made it more valuable for the next. Long after the mechanical problem of keys that jam had disappeared, with electric typewriters and then computers, the layout remained.

In 1936, August Dvorak, a professor of education, patented a different arrangement, which put the most common letters in the middle row, under the strongest fingers, and made the two hands alternate as much as possible. Dvorak and those who agreed with him claimed that it allowed much faster typing with less effort, and a study by the United States Navy during the Second World War seemed to confirm large gains. Yet the new layout never spread far.

For many economists, the story became a famous example of path dependence: the idea that an early choice, even one made by accident, can lock a whole society into a technology that is not the best available, because the cost of switching is too high for any individual to bear alone. A typist who learns a better layout will find that most keyboards still use the old one; an office that adopts it will struggle to find staff who can use it. Everyone might be better off if everyone switched together, but nobody has a reason to switch first.

Other economists have challenged this account. Stan Liebowitz and Stephen Margolis examined the evidence and found that the Navy study had been organized by Dvorak himself, and that later, more careful comparisons found little or no advantage for his layout. In their view, the story shows not that markets lock in inferior technologies, but that the supposed superiority of the alternative was never well established. If a new layout really were much better, they argued, firms would have had strong reasons to train their staff on it.

The debate has not been completely settled, in part because good experiments on typing speed are difficult to design. But it has made an important question clearer. Many technologies, from the size of railway tracks to the way electricity is supplied to homes, are shared standards, whose value depends on how many people use them. Once a standard is established, it is hard to replace, whether or not it was the best choice at the start. Deciding whether a particular standard is an expensive accident or a sensible choice that deserved to survive requires evidence, not just a good story.`,
      names: [
        "Christopher",
        "Latham",
        "Sholes",
        "Remington",
        "August",
        "Dvorak",
        "Navy",
        "Stan",
        "Liebowitz",
        "Stephen",
        "Margolis",
        "QWERTY",
      ],
      glossed: ["typewriters", "typewriter", "typists", "typist", "patented", "inferior", "superiority"],
      questions: [
        [
          ["According to the usual account, why did Sholes arrange the letters as he did?", "按照通常的说法，肖尔斯为什么这样排列字母？"],
          ["To separate letters often used together, so that the metal arms would jam less", "把经常连在一起用的字母分开，让金属杆少卡住"],
          [
            ["To make typing as fast as possible", "为了让打字尽可能快"],
            ["To put the most common letters in the middle row", "为了把最常用的字母放在中间一行"],
          ],
          [
            'He "arranged the letters in part to separate pairs that often appear together in English, so that the arms would jam less often."',
            "他排列字母部分是为了把英语中经常连在一起出现的字母分开，好让金属杆少卡住。",
          ],
        ],
        [
          ["What does the idea of path dependence suggest?", "“路径依赖”这个概念说明了什么？"],
          [
            "An early choice can keep a society using a technology that is not the best, because switching is too costly",
            "早期的一个选择可能让社会一直使用并非最好的技术，因为转换的代价太高",
          ],
          [
            ["Markets always select the best technology in the end", "市场最终总会选择最好的技术"],
            ["Old technologies always disappear when better ones appear", "更好的技术一出现，旧技术总会消失"],
          ],
          [
            'Path dependence is "the idea that an early choice, even one made by accident, can lock a whole society into a technology that is not the best available, because the cost of switching is too high."',
            "路径依赖是指早期的一个选择，哪怕是偶然的，也可能把整个社会锁定在一种并非最好的技术上，因为转换的成本太高。",
          ],
        ],
        [
          ["How is the argument of the passage organized?", "这篇文章的论证是怎样组织的？"],
          [
            "It tells a famous story, presents a challenge to it, and ends with what the debate teaches",
            "先讲一个著名的故事，再介绍对它的质疑，最后说明这场争论带来的启示",
          ],
          [
            ["It lists the advantages of the Dvorak layout one by one", "逐一列出德沃夏克键盘的优点"],
            ["It describes how to learn typing quickly", "介绍如何快速学会打字"],
          ],
          [
            'After the path dependence story, "other economists have challenged this account", and the passage ends by saying that deciding about a standard "requires evidence, not just a good story."',
            "在讲完路径依赖的故事之后，文章写到其他经济学家对此提出了质疑，最后指出判断一个标准需要证据，而不只是一个好故事。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-economy-a-coffee-house-and-the-sea",
      title: ["A Coffee House and the Sea", "咖啡馆与大海"],
      body: `Around 1688, a man called Edward Lloyd opened a coffee house in London, near the River Thames. Coffee houses were then a new and popular part of city life: places where, for the price of a cup, anyone could sit for hours, read the news, argue about politics and do business. Each tended to attract its own kind of customer. Lloyd's, which moved in 1691 to Lombard Street, in the heart of the City of London, attracted people connected with the sea: ship owners, captains, merchants and people with money to invest.

Lloyd understood what his customers needed above all, which was information. A merchant who sent goods across the ocean could lose everything if the ship sank, was taken by enemies or simply disappeared. To judge that risk, he needed to know which ships had sailed, which had arrived, what the weather had been like and where pirates had been seen. Lloyd collected such news from the crews of ships, from captains and from letters, and made it available to his customers. Later, a printed list of ships and their movements, Lloyd's List, was published regularly, and it continued to appear for almost three centuries.

The information drew the people who made a living from risk. A merchant who wished to protect himself against the loss of a ship and its goods would write the details on a sheet of paper. Wealthy individuals who were ready to share the risk would write their names underneath, each stating how much of the possible loss he would accept, in return for a payment. Because they signed under the description, they became known as underwriters, a word still used in insurance today. If the voyage was successful, they kept the payment; if the ship was lost, they paid their share.

The arrangement worked because it spread risk. No single individual could have afforded to pay for the loss of a large ship, but many people each taking a small share of many voyages could expect the gains from safe journeys to outweigh the losses from a disaster now and then. The merchant, in turn, could undertake a voyage that might otherwise have been too dangerous for him to attempt. In this way, insurance made possible a great deal of trade that would never have happened without it.

After Edward Lloyd died in 1713, the coffee house continued under other owners, and the underwriters who met there gradually became a more organised body. In 1771, a group of them set up a society to run their own building, and in 1871 an Act of Parliament made Lloyd's a formal institution. Lloyd's is not, in the strict sense, an insurance company. It is a market in which many separate groups of members accept risks, much as the individual underwriters once did in the coffee house.

Over the centuries, Lloyd's has insured an extraordinary range of things: not only ships, but satellites, oil platforms, famous works of art, and the voices and hands of musicians and singers. The basic principle has remained the same. People who face a risk they cannot carry alone pay others to share it, and those others survive by spreading their commitments across many independent risks, so that a disaster in one place does not ruin them all.

The story of Lloyd's illustrates how a business institution can grow out of the ordinary habits of a place, rather than from a plan. Nobody designed the system of underwriting. It developed among people who drank coffee together, needed the same information and learned, over time, to trust one another enough to share the dangers of the sea.`,
      names: ["Edward", "Lloyd", "Lloyd's", "London", "River", "Thames", "Lombard", "Street", "City", "Act", "Parliament"],
      glossed: ["merchant", "merchants", "pirates", "underwriters", "underwriting", "outweigh", "commitments"],
      questions: [
        [
          ["What did Lloyd provide that made his coffee house important?", "劳埃德提供了什么，让他的咖啡馆变得重要？"],
          ["Information about ships and their voyages", "关于船只及其航行的信息"],
          [
            ["Cheaper coffee than anywhere else in London", "比伦敦其他地方更便宜的咖啡"],
            ["Ships that merchants could hire", "商人可以租用的船只"],
          ],
          [
            '"Lloyd understood what his customers needed above all, which was information", and he "collected such news from the crews of ships, from captains and from letters."',
            "劳埃德明白顾客最需要的是信息，于是他从水手、船长和信件中收集这类消息。",
          ],
        ],
        [
          ["Why did spreading risk make insurance possible?", "为什么分散风险使保险成为可能？"],
          [
            "Many people taking small shares of many voyages could expect gains to outweigh losses",
            "许多人分别承担许多航程的一小部分，可以预期收益超过损失",
          ],
          [
            ["Ships became much safer once they were insured", "船只一旦投保就安全多了"],
            ["The government paid for every lost ship", "政府为每一艘沉船买单"],
          ],
          [
            '"No single individual could have afforded to pay for the loss of a large ship, but many people each taking a small share of many voyages could expect the gains from safe journeys to outweigh the losses."',
            "没有哪个人付得起一艘大船的损失，但许多人各自分担许多航程的一小部分，就可以预期安全航行的收益超过损失。",
          ],
        ],
        [
          ["What is the main point of the last paragraph?", "最后一段的主要观点是什么？"],
          [
            "Lloyd's grew out of ordinary habits and trust rather than from a plan",
            "劳埃德是从日常习惯和相互信任中成长起来的，而不是按计划设计的",
          ],
          [
            ["Lloyd's was designed by the government", "劳埃德是由政府设计的"],
            ["Coffee is necessary for good business", "咖啡是做好生意所必需的"],
          ],
          [
            'The story "illustrates how a business institution can grow out of the ordinary habits of a place, rather than from a plan. Nobody designed the system of underwriting."',
            "这个故事说明一个商业机构可以从一个地方的日常习惯中成长起来，而不是来自某个计划。没有人设计过承保制度。",
          ],
        ],
      ],
    }),
  ],
};
