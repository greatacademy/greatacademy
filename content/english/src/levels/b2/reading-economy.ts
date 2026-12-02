// The reading unit of the B2 theme Work and the Economy: prices, companies, jobs and trade, and who gains and loses from them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passive = "passive-with-modals-and-perfect-forms";
const causative = "causative-have-and-get";

const passage = passageMaker(readingWords, [
  "b2-words-economy",
  "b2-words-companies",
  "b2-words-management",
  "b2-words-employment",
  "b2-words-finance",
  "b2-words-work-conditions",
  "b2-words-production",
  "b2-words-skills",
  "b2-words-success",
  "b2-words-linking-2",
  "b2-words-quantity",
  passive,
  causative,
]);

/** readingEconomy is the reading unit of the theme Work and the Economy. */
export const readingEconomy: ReadingUnitDef = {
  id: "b2-reading-economy",
  title: t("Work and the Economy", "工作与经济"),
  passages: [
    passage({
      id: "b2-economy-what-causes-inflation",
      title: ["What Causes Inflation", "通货膨胀的原因"],
      body: `If you have ever heard your grandparents talk about the price of bread when they were young, you already know something about inflation. Inflation is the rate at which prices rise over time. When it is 3 percent a year, something that costs 100 dollars today will cost 103 dollars next year. In other words, the same amount of money buys a little less.

Experts usually describe two important causes. The first is that people want to buy more than the economy can produce. In a boom, when wages are high and jobs are easy to find, people spend more. If shops and factories cannot increase their output quickly enough, the goods become scarce, and prices go up. This is sometimes called "demand-pull" inflation.

The second cause comes from the side of production. When the cost of energy, materials or wages rises, manufacturers and suppliers have to pay more to make the same goods, and they usually pass these costs on to their customers. In 2022, for example, the price of oil and gas rose very quickly, and inflation in many countries rose to levels that had not been seen for forty years.

A third cause is the amount of money in the economy. If a government just prints more money to pay for its expenditure, there is more money but not more goods, so each dollar is worth less. At its worst, this can lead to hyperinflation, when prices double every few days. In Zimbabwe in 2008, notes of one hundred trillion dollars were printed, and they were still not sufficient to buy bread.

A modest level of inflation, about 2 percent a year, is usually considered healthy, because it encourages people to spend and invest instead of keeping cash. Excessive inflation, however, is bad, especially for people on low incomes and for those who depend on their savings. To control it, central banks usually raise interest rates, which makes borrowing more expensive and reduces spending. Accordingly, when inflation rises, the news is often followed by a report that interest rates have been increased.`,
      grammar: [passive],
      names: ["Zimbabwe"],
      glossed: ["demand-pull", "hyperinflation", "trillion", "central"],
      questions: [
        [
          ['What is "demand-pull" inflation?', "什么是“需求拉动型”通货膨胀？"],
          ["Prices rise because people want more than can be produced", "人们想买的东西超过了能生产的数量，导致价格上涨"],
          [
            ["Prices rise because wages fall during a boom", "繁荣时期工资下降，导致价格上涨"],
            ["Prices rise because a government prints too little money", "政府印的钱太少，导致价格上涨"],
          ],
          [
            'It happens when "people want to buy more than the economy can produce", so goods become scarce and prices go up.',
            "当人们想买的东西超过经济能生产的数量时，商品变得稀缺，价格上涨。",
          ],
        ],
        [
          ["Why did inflation rise in many countries in 2022?", "2022 年许多国家的通货膨胀为什么上升？"],
          ["The cost of oil and gas went up sharply", "石油和天然气的价格大幅上涨"],
          [
            ["Central banks printed notes of a trillion dollars", "中央银行印了面值一万亿元的钞票"],
            ["People saved more and spent less", "人们存得更多、花得更少"],
          ],
          [
            '"The price of oil and gas rose very quickly", so producers paid more and passed the costs on to customers.',
            "石油和天然气价格大涨，生产者成本上升，并把成本转嫁给顾客。",
          ],
        ],
        [
          ["What do central banks usually do to control inflation?", "中央银行通常怎样控制通货膨胀？"],
          ["They raise interest rates so that people borrow and spend less", "提高利率，让人们少借钱、少消费"],
          [
            ["They print more money so that prices fall", "多印钱，让价格下降"],
            ["They reduce interest rates to encourage spending", "降低利率以鼓励消费"],
          ],
          [
            'They "raise interest rates, which makes borrowing more expensive and reduces spending."',
            "提高利率会让借钱更贵，从而减少消费。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-startup-that-failed-and-tried-again",
      title: ["The Startup That Failed and Tried Again", "失败后重来的初创公司"],
      body: `When Lena Fischer was twenty-six, she left a job that paid well at a bank to start her own business. Her idea was simple: an app that would connect people who wanted to rent out their tools with neighbors who needed them for a day. Why should every family own a drill that it uses for ten minutes a year?

Initially, everything went well. Lena and two friends built the app in a few months, and a small investor gave them 200,000 dollars of funding. Hundreds of people signed up in the first weeks, and a local newspaper called them "the most innovative startup in the city".

Then the problems began. People were happy to lend their tools, but very few wanted to borrow them, and the company earned a small fee only when something was rented. Revenue was minimal, while the costs of salaries and advertising were substantial. Eighteen months later, the money had run out. The company went bankrupt, and Lena had to tell her team that they would be dismissed.

"It was the worst day of my life," she says. "I felt that I had let everybody down." For many months she did not want to talk about business at all.

Eventually, however, she began to analyze what had gone wrong. She realized that she had been so excited about her idea that she had never checked whether people really needed it. "We built the product first and asked questions later. The questions should have been asked first."

Her second company started in a very different way. Before building anything, Lena spent three months talking to small building firms, and she discovered that they wasted hours every week trying to find out where their equipment was. Her new startup sells a simple app that helps building firms find their tools. This time, the first customers paid before the product was even finished.

Today the company employs forty people and is growing steadily. Lena now gives talks to young entrepreneurs, and her message is always the same: "A setback is not the end. Failing taught me more than any success could have. The important thing is to learn from it, and to persevere."`,
      grammar: [passive],
      names: ["Lena", "Fischer", "Lena's"],
      glossed: ["drill", "entrepreneurs"],
      questions: [
        [
          ["Why did Lena's first company fail?", "莉娜的第一家公司为什么失败？"],
          ["Few people wanted to borrow tools, so it earned too little", "很少有人想借工具，所以收入太少"],
          [
            ["Nobody wanted to lend their tools", "没有人愿意出借工具"],
            ["The investor took back the funding", "投资者收回了资金"],
          ],
          [
            '"Very few wanted to borrow them", so revenue "was minimal, while the costs ... were substantial."',
            "很少有人借工具，收入极少，而成本很高。",
          ],
        ],
        [
          ["What did Lena realize she had done wrong?", "莉娜意识到自己错在哪里？"],
          ["She had not checked whether people needed the product", "她没有确认人们是否真的需要这个产品"],
          [
            ["She had spent too long talking to customers", "她花了太多时间和客户交谈"],
            ["She had hired too few people", "她雇的人太少"],
          ],
          [
            'She "had never checked whether people really needed it": "We built the product first and asked questions later."',
            "她从未确认人们是否真的需要，先做产品、后提问题。",
          ],
        ],
        [
          ["What was different about her second company?", "她的第二家公司有什么不同？"],
          ["She studied the customers' problem before building anything", "她在做任何东西之前先研究了客户的问题"],
          [
            ["She sold the same app to building firms", "她把同一个应用卖给了建筑公司"],
            ["She worked alone without a team", "她独自工作，没有团队"],
          ],
          [
            "She spent three months talking to building firms before building anything, and the first customers paid before the product was finished.",
            "她先花三个月和建筑公司交谈，再写代码，第一批客户在产品完成前就付了钱。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-working-four-days-a-week",
      title: ["Working Four Days a Week", "每周工作四天"],
      body: `For about a hundred years, the normal working week in most rich countries has been five days long. Recently, however, a growing number of companies have been trying something different: four days of work for the same pay.

The largest experiment so far took place in the United Kingdom in 2022. Sixty-one companies, from small software firms to a fish restaurant, agreed to reduce working hours by about a fifth for six months, without reducing wages. The results were evaluated by experts from different universities.

The outcomes were impressive. Revenue at the companies stayed roughly the same, and at some firms it rose slightly. The number of employees who left fell by more than half, and the number of days lost to illness fell by about 65 percent. Employees reported that they slept better, felt less worried and had more time for their families. At the end of the experiment, fifty-six of the sixty-one companies decided to keep the shorter week, and eighteen made the change permanent.

How is it possible to produce the same output in less time? Managers in the experiment said that they had to decide on clear priorities. Many meetings were made shorter or stopped completely, emails were answered at fixed times, and tasks that added little value were dropped. "We discovered how much of our week was wasted," said one manager.

Nevertheless, a shorter week is not right for everyone. In hospitals, schools and shops, someone has to be there every day, so a shorter week for each employee means that more people have to be recruited, which costs money. Some employees in the experiment also found that their workload had just been squeezed into four longer days, which made them more tired, not less.

Some people also point out that the companies chose to take part, so they were presumably the ones that would do best. It is not clear whether the same results could be achieved by every firm.

Undoubtedly, however, the experiment has changed the debate. Before it, a week of four days seemed like a dream. Now it is being discussed by governments, unions and employers in many countries.`,
      grammar: [passive],
      names: ["United", "Kingdom"],
      glossed: ["squeezed", "meetings"],
      questions: [
        [
          ["What happened to revenue during the UK experiment?", "英国试验期间，公司的收入怎样？"],
          ["It stayed about the same or rose a little", "基本不变，有的略有上升"],
          [
            ["It fell by about a fifth", "下降了约五分之一"],
            ["It fell by more than half", "下降了一半以上"],
          ],
          ['"Revenue at the companies stayed roughly the same, and at some firms it rose slightly."', "公司收入基本持平，有的还略有增长。"],
        ],
        [
          ["How did managers keep output the same in fewer hours?", "经理们怎样在更少的时间里保持产出？"],
          ["They set priorities and cut meetings and low-value tasks", "设定优先事项，减少会议和价值不大的任务"],
          [
            ["They recruited many more workers", "他们招聘了更多员工"],
            ["They made employees work at weekends", "他们让员工周末上班"],
          ],
          [
            'Managers "had to decide on clear priorities": meetings were shortened or cancelled and tasks of little value were dropped.',
            "经理们设定明确的优先事项，缩短或取消会议，去掉价值不大的任务。",
          ],
        ],
        [
          ["Why might the results not apply to every company?", "为什么这些结果不一定适用于所有公司？"],
          ["The firms chose to take part, so they were likely to succeed", "这些公司是自愿参加的，本来就更可能成功"],
          [
            ["The experiment lasted only six days", "试验只持续了六天"],
            ["Most of the companies were hospitals and schools", "大多数参与公司是医院和学校"],
          ],
          [
            'Critics say the companies "chose to take part, so they were presumably the ones that would do best."',
            "批评者指出，这些公司是自愿参加的，大概本来就最可能成功。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-why-some-countries-export-more",
      title: ["Why Some Countries Export More", "为什么有些国家出口更多"],
      body: `Look at the labels on the things around you, and you will probably find that they were made in many different countries: a phone assembled in China, coffee from Brazil, a car from Germany. Every country exports some goods and imports others. But why do some countries export so much more than others?

The first reason is natural resources. Countries such as Saudi Arabia and Norway have abundant oil and gas, and a large part of their exports comes from these. Australia exports huge amounts of iron and coal, and Chile produces more copper than any other country. However, natural resources can also bring risks. When prices fall, countries that depend on a single product can quickly fall into recession.

The second reason is skills and technology. Germany, Japan and South Korea have few natural resources, yet they are some of the countries that export the most in the world. Their success comes from a skilled workforce, decades of investment in education and research, and firms that are famous for their quality. They export products that are hard to copy, such as machines, cars and computer chips.

The third reason is cost. Over the last forty years, a great deal of manufacturing has moved to countries where wages are lower. China's exports grew very fast after 1980, when the country opened up to foreign companies, and today it exports more goods than any other country. Vietnam and Bangladesh have followed a similar path, beginning with clothes and shoes and gradually moving to products that need more skill.

Finally, government policy plays an important role. Good roads, ports and electricity make it cheaper to move goods, and deals between countries reduce the taxes that are paid when goods cross a border. Some governments also offer subsidies to companies that export, although their competitors often say that this is not fair.

Exporting more than you import is not always a sign of a healthy economy, however. A country with a large trade deficit, like the United States, can still be wealthy, because it receives investment from all over the world. What matters ultimately is not the difference between exports and imports, but whether people's lives are getting better.`,
      grammar: [passive],
      names: [
        "China",
        "Brazil",
        "Germany",
        "Saudi",
        "Arabia",
        "Norway",
        "Australia",
        "Chile",
        "Japan",
        "South",
        "Korea",
        "Vietnam",
        "Bangladesh",
        "United",
        "States",
        "China's",
        "people's",
      ],
      glossed: ["assembled", "iron", "copper", "chips", "ports"],
      questions: [
        [
          ["Why can natural resources be a risk?", "为什么自然资源可能带来风险？"],
          ["Countries that depend on one product suffer when its price falls", "依赖单一产品的国家在价格下跌时会受损"],
          [
            ["They are always used up within a few years", "它们总会在几年内用完"],
            ["They make it hard to build roads and ports", "它们让修路建港变得困难"],
          ],
          [
            '"When prices fall, countries that depend on a single product can quickly fall into recession."',
            "价格下跌时，依赖单一产品的国家很快会陷入衰退。",
          ],
        ],
        [
          ["What explains the exports of Germany, Japan and South Korea?", "德国、日本和韩国的出口靠什么？"],
          ["Skilled workers, investment in education and quality products", "熟练的劳动力、对教育的投资和高质量产品"],
          [
            ["Large amounts of oil and gas", "大量石油和天然气"],
            ["Very low wages", "非常低的工资"],
          ],
          [
            'Their success "is based on a skilled workforce, decades of investment in education and research, and firms ... famous for their quality."',
            "它们的成功基于熟练的劳动力、数十年的教育和研究投资以及以质量著称的企业。",
          ],
        ],
        [
          ["What does the writer say about a trade deficit?", "作者对贸易逆差怎么看？"],
          ["It does not necessarily mean that a country is poor", "它不一定说明一个国家贫穷"],
          [
            ["It always leads to a recession", "它总会导致经济衰退"],
            ["It is the best measure of a healthy economy", "它是衡量经济健康的最好标准"],
          ],
          [
            'A country with a large trade deficit "can still be wealthy"; what matters is "whether people\'s lives are getting better."',
            "贸易逆差大的国家仍可能很富有，重要的是人们的生活是否在变好。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-rise-of-freelance-work",
      title: ["The Rise of Freelance Work", "自由职业的兴起"],
      body: `Twenty years ago, most young people who finished their studies hoped to find a permanent job with one employer. Today, a growing number of them work freelance: instead of receiving a salary, they sell their services to different clients, one project at a time. In some countries, more than a third of the workforce now does at least some freelance work.

Technology is the biggest reason for this change. Websites and apps make it easy for a designer in Manila to work for a company in London, or for a writer in Madrid to find clients in Tokyo. Companies like it because they can pay experts for a single project without the costs of a permanent employee, such as holidays and pensions.

Many freelancers say they would never go back to an office. "I choose my projects, I decide when I work, and I can work from any place with an internet connection," says Daniel, a video editor from Lisbon. Freelancers who have expertise that few others have, such as programmers and data experts, can often earn much more than they would in a permanent job.

But freelance work has a darker side. Freelancers are not usually entitled to sick pay, paid holidays or maternity and paternity leave. Their income can be very different from one month to the next, which makes it difficult to plan or to get a mortgage. Many of them work on apps that deliver food or give rides, where the pay for each job is low and the app decides who gets work. Some people say this is a form of exploitation, and in a number of countries, courts have decided that drivers for such apps should be considered employees, not freelancers.

Freelancers who do well say it requires special skills. Besides being good at their job, they must be resourceful at finding clients, careful about deadlines and adaptable when the market changes. They also need to be good with money. "In a good month, you have to save money for a bad month," says Daniel. "Nobody else will do it for you."

Whether freelance work is a good thing or a bad thing probably depends on who you are. For a skilled professional, it can be the best of both worlds. For a worker who has no other way to earn money, it can mean working long hours with nothing to protect them.`,
      names: ["Manila", "London", "Madrid", "Tokyo", "Daniel", "Lisbon"],
      glossed: ["freelancers"],
      questions: [
        [
          ["Why do companies like using freelancers?", "公司为什么喜欢雇用自由职业者？"],
          ["They can hire experts for one project without long-term costs", "可以为单个项目雇专家，而不承担长期成本"],
          [
            ["Freelancers always work for lower pay", "自由职业者总是收费更低"],
            ["Freelancers must work in the company's office", "自由职业者必须在公司办公室工作"],
          ],
          [
            "Companies can hire experts for a single project without paying for holidays and pensions.",
            "公司可以为单个项目雇用专家，而不必支付假期、养老金和培训的费用。",
          ],
        ],
        [
          ["What is one disadvantage of freelance work?", "自由职业的一个缺点是什么？"],
          ["Freelancers usually get no sick pay or paid holidays", "自由职业者通常没有病假工资或带薪假期"],
          [
            ["Freelancers cannot choose their projects", "自由职业者不能选择项目"],
            ["Freelancers must live near their clients", "自由职业者必须住在客户附近"],
          ],
          [
            'Freelancers "are not usually entitled to sick pay, paid holidays or maternity and paternity leave."',
            "自由职业者通常无权享受病假工资、带薪假期以及产假和陪产假。",
          ],
        ],
        [
          ["What advice does Daniel give?", "丹尼尔给出了什么建议？"],
          ["Save money in good months for bad months", "在收入好的月份为不好的月份存钱"],
          [
            ["Always choose a permanent job", "总是选择长期工作"],
            ["Work only for clients in your own city", "只为本市的客户工作"],
          ],
          ['"In a good month, you have to save money for a bad month."', "收入好的月份要为收入差的月份存下钱。"],
        ],
      ],
    }),
    passage({
      id: "b2-economy-a-factory-town-after-the-factory-closed",
      title: ["A Factory Town After the Factory Closed", "工厂关闭后的工厂小镇"],
      body: `For almost a century, life in the small town of Millbrook depended on one building: the steel factory by the river. At its best, around 1975, it employed more than six thousand people, nearly half of the town's workforce. Fathers got their sons jobs there, the factory paid for the local football team, and its whistle told everyone when it was time for lunch.

Then, in 2009, the company that owned it announced that the factory would be closed. Steel could be produced at a lower cost abroad, and despite years of negotiations between the union and the managers, nobody could be found to buy it. Within a few weeks, three thousand people were made redundant.

The effects were felt far beyond the factory gates. Shops and restaurants lost their customers, and many of them had to close. Young people left to look for work in the cities, and house prices collapsed. Within five years, the population had fallen by a fifth, and problems with mental health and alcohol had increased very quickly.

For a long time, many people in Millbrook believed that the factory would open again. "We kept waiting for someone to save us," says Karen Doyle, who worked in the office for twenty-two years. "Eventually we realised that nobody was coming."

The turning point came when a group of workers who had lost their jobs, the local college and the town council decided to work together. The old factory was converted into offices and rooms for small workshops, which were rented at low prices to small businesses. The college started courses to retrain workers, from welding for wind turbines to computer skills. Grants from the government helped to fund the project.

Today, about two hundred small firms have offices in the old factory, employing roughly two thousand people. A company that builds parts for wind turbines has become the biggest employer, and the town is slowly beginning to thrive again.

However, not everyone has been helped. Many older workers never found another job, and the new jobs are often less well paid than the old ones. "The town has been saved," says Karen, "but it is not the same town. Something has been lost that cannot be replaced."`,
      grammar: [passive, causative],
      names: ["Millbrook", "Karen", "Doyle", "town's"],
      glossed: ["whistle", "welding", "turbines", "retrain", "workshops"],
      questions: [
        [
          ["Why was the steel factory closed?", "钢厂为什么关闭？"],
          ["Steel could be made more cheaply in other countries", "钢在其他国家生产更便宜"],
          [
            ["The union refused to negotiate", "工会拒绝谈判"],
            ["The workers moved to the cities", "工人们搬去了城市"],
          ],
          ['"Steel could be produced at a lower cost abroad", and no buyer could be found.', "钢在国外生产更便宜，而且找不到买家。"],
        ],
        [
          ["What happened to the town in the five years after the closure?", "工厂关闭后的五年里，小镇发生了什么？"],
          ["A fifth of the population left and house prices fell sharply", "五分之一的人口离开，房价暴跌"],
          [
            ["The factory reopened under a new owner", "工厂在新主人手下重新开工"],
            ["The shops and restaurants found new customers", "商店和餐馆找到了新顾客"],
          ],
          ['"House prices collapsed. Within five years, the population had fallen by a fifth."', "房价暴跌，五年内人口减少了五分之一。"],
        ],
        [
          ['What does Karen mean by "it is not the same town"?', "卡伦说“它已经不是原来的小镇了”是什么意思？"],
          ["The town has recovered, but something important is gone", "小镇恢复了，但一些重要的东西消失了"],
          [
            ["The town has been given a new name", "小镇换了新名字"],
            ["The town is now richer than before", "小镇现在比以前更富裕"],
          ],
          [
            '"The town has been saved ... but ... something has been lost that cannot be replaced."',
            "小镇得救了，但失去了一些无法替代的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-who-owns-a-company",
      title: ["Who Owns a Company?", "公司归谁所有？"],
      body: `When you buy something from a big corporation, you might imagine that it is owned by one rich person. In fact, most large companies are owned by thousands, or even millions, of people, many of whom have never been to the company's offices.

A small business is usually owned by the person who started it, sometimes with a partner. When it grows, however, it often needs more money than its owners have. One way to get it is to borrow from a bank. Another is to sell part of the company to investors. In return for their money, the investors receive shares, small pieces of the company. If a company has a million shares and you own ten thousand of them, you own one percent of it.

When a company becomes large enough, it may decide to sell its shares to the public on a stock exchange. From then on, anyone can buy them. Shareholders have two important advantages: they receive a part of the profits, which is paid as a dividend, and they can vote on important decisions, such as who sits on the board of directors.

So who are these shareholders? Some are ordinary people who buy shares through an app. However, the largest shareholders are usually big funds that invest the savings of millions of people. If you have a pension or a savings account, part of your money has probably been invested in the shares of companies you use every day. In this way, many of us are owners without knowing it.

In practice, the shareholders do not run the company. They elect the board, which appoints managers to implement the strategy and supervise the work. Because the owners and the managers are different people, this can cause problems. Managers may follow their own interests, such as large salaries, instead of the interests of the owners.

There is also a debate about whom a company should serve. Some argue that its only objective should be to make money for its shareholders. Others maintain that it has responsibilities to its employees, its customers and the community as well. Increasingly, investors themselves are asking companies to show that they are fair to workers and protect the environment, not only that they make a profit.`,
      grammar: [passive],
      names: ["company's"],
      glossed: ["advantages", "appoints"],
      questions: [
        [
          ["What do investors receive in return for their money?", "投资者出钱后得到什么？"],
          ["Shares, which are small pieces of the company", "股份，也就是公司的一小部分"],
          [
            ["A loan from a bank", "银行贷款"],
            ["A job as one of the managers", "一份经理的工作"],
          ],
          [
            '"In return for their money, the investors receive shares, small pieces of the company."',
            "投资者出钱后获得股份，也就是公司的一小部分。",
          ],
        ],
        [
          ['Why are many people "owners without knowing it"?', "为什么很多人“不知不觉成了股东”？"],
          ["Their pensions and savings have been invested in shares", "他们的养老金和储蓄被投资到了股票中"],
          [
            ["They have bought shares through an app by mistake", "他们误用应用买了股票"],
            ["They work for a large corporation", "他们在大公司工作"],
          ],
          [
            '"If you have a pension or a savings account, part of your money has probably been invested in the shares of companies."',
            "如果你有养老金或储蓄账户，你的部分钱很可能被投资到了公司股票中。",
          ],
        ],
        [
          ["What problem can the separation of owners and managers cause?", "所有者和管理者分离会造成什么问题？"],
          ["Managers may act in their own interests, not the owners'", "管理者可能为自己而不是为所有者的利益行事"],
          [
            ["Shareholders may refuse to receive dividends", "股东可能拒绝领取股息"],
            ["The board may sell all the shares to the public", "董事会可能把所有股份卖给公众"],
          ],
          [
            '"Managers may follow their own interests, such as large salaries, instead of the interests of the owners."',
            "管理者可能追随自己的利益，比如高薪，而不是所有者的利益。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-cost-of-a-cup-of-coffee",
      title: ["The Cost of a Cup of Coffee", "一杯咖啡的成本"],
      body: `In a coffee shop in a big European city, a cup of coffee might cost you four euros. Have you ever wondered where that money goes? The answer tells us a great deal about how the world economy works.

The journey begins on a farm, perhaps on a hill in Ethiopia, Colombia or Vietnam. About 25 million families around the world grow coffee, and most of them work on small farms of a few hectares. The coffee is picked by hand, dried and sold to a local business. For the coffee in your cup, the farmer usually receives between two and five cents.

The beans then pass through many hands. Export companies ship them across the ocean. Roasters, often large multinational corporations, roast and pack them, and wholesale suppliers distribute them to coffee shops. Each stage adds to the price, but the stage that adds the most is the last one. Of the four euros you pay, the coffee shop needs most of it for rent, wages, milk, cups, electricity and taxes. Its profit is often only a few cents for each cup, which is why so many coffee shops close within their first few years.

So the farmer receives about one percent of the price, while the costs in the rich country are far higher. This is not only because of greed. It reflects the simple fact that rent and wages in a European city are many times higher than in rural Ethiopia. Nevertheless, it means that many coffee farmers live in poverty, and when the price of coffee falls on world markets, they may not even earn enough to pay their costs.

Many efforts have been made to change this. "Fair trade" schemes guarantee farmers a minimum price and pay an extra amount for community projects such as schools. Some roasters buy straight from farmers and pay well above the market price. Other farmers have started cooperatives to prepare and sell their coffee themselves, which allows them to keep more of its value.

Some people argue that these schemes help only a small number of farmers and that the extra money is modest. Those who support them reply that they have shown that fairer trade is possible. Either way, the next time you have your coffee made by a barista, it might be worth thinking about the person who grew it.`,
      grammar: [causative],
      names: ["European", "Ethiopia", "Colombia", "Vietnam"],
      glossed: ["euros", "hectares", "roasters", "roast", "greed", "schemes", "cooperatives", "barista"],
      questions: [
        [
          ["How much of a four-euro coffee does the farmer usually receive?", "一杯四欧元的咖啡，农民通常得到多少？"],
          ["Between two and five cents", "两到五欧分"],
          [
            ["About one euro", "大约一欧元"],
            ["About half of the price", "大约一半的价格"],
          ],
          [
            '"For the coffee in your cup, the farmer usually receives between two and five cents."',
            "你杯中的咖啡，农民通常只得到两到五欧分。",
          ],
        ],
        [
          ["Where does most of the four euros go?", "四欧元中的大部分去了哪里？"],
          ["To the coffee shop's costs, such as rent, wages and taxes", "用于咖啡馆的成本，比如租金、工资和税"],
          [
            ["To the coffee shop's owner as profit", "作为利润给了咖啡馆老板"],
            ["To the exporters who ship the beans", "给了运送咖啡豆的出口商"],
          ],
          [
            'The coffee shop needs most of it "for rent, wages, milk, cups, electricity and taxes", and its profit is often only a few cents.',
            "咖啡馆把大部分钱用于租金、工资、牛奶、杯子、电费和税，利润往往只有几分钱。",
          ],
        ],
        [
          ['What do "fair trade" schemes do?', "“公平贸易”计划做什么？"],
          ["Guarantee farmers a minimum price and fund community projects", "保证农民的最低价格，并资助社区项目"],
          [
            ["Close coffee shops that charge too much", "关闭收费过高的咖啡馆"],
            ["Buy farms from small farmers", "从小农手中买下农场"],
          ],
          [
            'They "guarantee farmers a minimum price and pay an extra amount for community projects such as schools."',
            "它们保证农民的最低价格，并为学校等社区项目额外付钱。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-how-supermarkets-set-prices",
      title: ["How Supermarkets Set Their Prices", "超市怎样定价"],
      body: `When you walk into a supermarket, almost nothing you see is there by accident. The position of every product, the colour of every label and the price of every item has been carefully calculated to persuade you to spend more than you planned. Understanding a few of these techniques can make you a more careful customer.

Consider the prices themselves. Why do so many products cost 2.99 rather than 3.00? The difference is tiny, but research shows that customers tend to read prices from left to right and pay most attention to the first number. A price that starts with a 2 feels a lot cheaper than one that starts with a 3. Supermarkets also know that customers remember the prices of a small number of everyday items, such as milk, bread and bananas, much better than others. They therefore keep these "known value" items cheap, sometimes even selling them at a loss, to create the impression that the whole shop is good value. The profit is made on products whose prices nobody remembers.

Special offers are another strong tool. "Buy one, get one free" sounds generous, but it often encourages people to buy food they will not eat before it goes bad. Large packs are not always cheaper per kilo than small ones, which is why many countries now require shops to display the unit price. Some offers simply move the price back to its normal level after it has been raised for a few weeks.

The plan of the shop matters too. Essential items such as milk and eggs are often put at the back, so that customers must walk past hundreds of other products to reach them. The products that make the most profit are put at eye level, while cheaper alternatives are on the bottom shelf. Candy and chocolate wait by the checkout, where tired parents with bored children are least able to resist.

More recently, technology has allowed prices to change far more quickly. Some shops now use electronic labels that can be updated from a central computer in seconds, raising or cutting prices depending on the time of day, the weather or the amount of stock. Online, prices may even differ from one customer to another, based on their shopping history.

None of this is illegal, and supermarkets argue that competition keeps prices low overall. But a little awareness goes a long way. Make a list before you go, compare unit prices, look at the top and bottom shelves, and remember that the deal that looks cheapest is not always the best one.`,
      questions: [
        [
          ["Why do supermarkets keep the prices of milk and bread low?", "超市为什么把牛奶和面包的价格定得很低？"],
          ["Customers remember them, so the whole shop seems good value", "顾客记得这些价格，于是觉得整个超市都很划算"],
          [
            ["The government sets the price of these items", "这些商品的价格由政府规定"],
            ["These items are the most profitable", "这些商品利润最高"],
          ],
          [
            "\"They therefore keep these 'known value' items cheap ... to create the impression that the whole shop is good value.\"",
            '因此它们让这些"熟知价格"的商品保持便宜，营造整个超市都很划算的印象。',
          ],
        ],
        [
          ["Why are essential items often placed at the back of the shop?", "必需品为什么常常放在超市后面？"],
          ["So customers walk past many other products to reach them", "让顾客经过许多其他商品才能拿到"],
          [
            ["Because they need to be kept cold", "因为它们需要冷藏"],
            ["Because they are delivered through the back door", "因为它们是从后门送进来的"],
          ],
          [
            '"Essential items such as milk and eggs are often put at the back, so that customers must walk past hundreds of other products to reach them."',
            "牛奶和鸡蛋等必需品常放在后面，顾客必须经过数百种其他商品才能拿到。",
          ],
        ],
        [
          ["What does the writer advise shoppers to do?", "作者建议购物者怎样做？"],
          ["Make a list and compare unit prices", "列购物清单，比较单价"],
          [
            ["Always buy the largest packs", "总是买最大包装"],
            ["Only shop when there are special offers", "只在有特价时购物"],
          ],
          [
            '"Make a list before you go, compare unit prices, look at the top and bottom shelves."',
            "去之前列好清单，比较单价，看看最上层和最下层的货架。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-made-to-break",
      title: ["Made to Break?", "生来就会坏？"],
      body: `In a fire station in California, a light bulb has been burning almost without a break since 1901. It has lived longer than the firefighters who installed it, the building it was first put in and the company that made it. Meanwhile, the bulbs in most homes need replacing every few years. This contrast is often used to illustrate an idea that many consumers suspect: that products are designed to fail on purpose.

The idea has a name, planned obsolescence, and at least one clear example from history. In 1924, the major light bulb manufacturers of Europe and the United States made a secret agreement, later known as the Phoebus cartel, to limit the life of their bulbs to one thousand hours. Companies that produced bulbs that burned for longer had to pay a penalty. The cartel collapsed during the Second World War, but its story has made people suspect companies ever since.

Modern examples are usually less dramatic and more debatable. Many smartphones have batteries that are glued in place, making them difficult and expensive to replace. Printers sometimes refuse to work with cheaper supplies from other companies. Software updates may make older devices slow. In 2020, Apple agreed to pay hundreds of millions of dollars to settle claims that it had made older iPhones slower without telling customers, although the company argued that it had done so to protect old batteries.

Manufacturers often deny that they make products to break. They point out that customers want things that are cheap, light and beautiful, and that these goals can conflict with durability. A phone that could survive twenty years would probably be heavy, expensive and out of date long before it stopped working.

Whatever the motive, the costs to the environment are clear. The world produces more than fifty million tons of electronic waste each year, and only a small part is recycled in the right way. Much of the rest ends up in landfills or is sent to poorer countries, where workers, sometimes children, take out valuable metals in dangerous conditions.

In response, a "right to repair" movement has grown in many countries. The European Union now requires manufacturers of some machines for the home, such as washing machines and fridges, to make spare parts available for up to ten years, and it has introduced rules to make phone batteries easier to replace. France requires many electronic products to display a repair score, so that customers can see how easy they are to fix. People who back such rules hope that they will gradually change what companies make, and what customers expect to keep.`,
      names: [
        "California",
        "Europe",
        "United",
        "States",
        "Phoebus",
        "Second",
        "World",
        "War",
        "Apple",
        "iPhones",
        "European",
        "Union",
        "France",
      ],
      glossed: ["bulb", "bulbs", "obsolescence", "cartel", "durability", "landfills"],
      questions: [
        [
          ["What did the Phoebus cartel do?", "太阳神卡特尔做了什么？"],
          ["It limited the life of light bulbs to one thousand hours", "把灯泡寿命限制在一千小时"],
          [
            ["It made bulbs that lasted for a hundred years", "生产了能用一百年的灯泡"],
            ["It sold bulbs only to fire stations", "只把灯泡卖给消防站"],
          ],
          [
            '"Formed a secret agreement ... to limit the life of their bulbs to one thousand hours."',
            "他们订立秘密协议，把灯泡寿命限制在一千小时。",
          ],
        ],
        [
          ["How do manufacturers explain products that do not last?", "制造商怎样解释产品不耐用？"],
          ["Customers want cheap, light and beautiful things", "顾客想要便宜、轻巧、好看的东西"],
          [
            ["They admit that they want customers to buy more", "他们承认想让顾客多买"],
            ["They say all old products were badly made", "他们说所有老产品都做得很差"],
          ],
          [
            '"Customers want things that are cheap, light and beautiful, and ... these goals can conflict with durability."',
            "顾客想要便宜、轻巧又好看的东西，这些目标可能与耐用性冲突。",
          ],
        ],
        [
          ["What does France require many electronic products to show?", "法国要求许多电子产品显示什么？"],
          ["A repair score", "可维修性评分"],
          [
            ["The age of the factory", "工厂的年龄"],
            ["The name of the designer", "设计师的名字"],
          ],
          ['"France requires many electronic products to display a repair score."', "法国要求许多电子产品标出可维修性评分。"],
        ],
      ],
    }),
    passage({
      id: "b2-economy-why-homes-cost-so-much",
      title: ["Why Homes Cost So Much", "房子为什么这么贵"],
      body: `In many of the major cities of the world, buying a home has become a distant dream for young people. In places such as Hong Kong, Sydney, London and Vancouver, the average home now costs more than ten or even twenty times what an average person earns in a year. A generation ago, the figure was often nearer four or five. How did housing become so expensive, and what, if anything, can be done?

The most basic explanation is supply and demand. Successful cities attract people, because that is where the jobs, universities and opportunities are. But the amount of land in a city is limited, and building new homes takes time. In many places, strict planning rules make it difficult to build higher or more densely. Residents often oppose new development near their homes, worried about traffic, noise or changes to the character of their neighbourhood. When demand grows faster than supply, prices rise.

Money itself is another factor. For much of the period after 2008, interest rates in many countries were extremely low. Cheap loans allowed people to borrow more, and since most people buy homes with borrowed money, the amount they could borrow largely determined what they could pay. As everyone was able to borrow more, prices rose to match. When interest rates rose quickly in 2022 and 2023, prices in some markets fell, but monthly payments for people buying their first home became even higher.

Homes have also become an investment, not just a place to live. Wealthy individuals and companies, sometimes from abroad, buy property expecting its value to rise. Those who already own property have gained a great deal, while those who do not find it harder and harder to get started. Housing has therefore become one of the main sources of inequality between generations.

Governments have tried a range of responses. Some have built large amounts of public housing. Singapore, where around eighty percent of the population lives in flats built by a government agency, is often cited as a successful example. Others have made it easier to build by relaxing planning rules; after the city of Auckland allowed people to build higher in many areas, construction increased and rents grew more slowly than elsewhere. Some cities tax empty homes or limit purchases by people from other countries. Rent controls, which limit how much rents can rise, protect existing tenants but may stop people from building new homes.

Most experts agree that there is no single solution. But almost all agree on one point: in cities where many people want to live, prices will only become more affordable if many more homes are built.`,
      names: ["Hong", "Kong", "Sydney", "London", "Vancouver", "Singapore", "Auckland"],
      glossed: ["densely", "inequality", "tenants", "affordable"],
      questions: [
        [
          ["What is the most basic explanation for high housing prices?", "房价高最基本的解释是什么？"],
          ["Demand grows faster than the supply of homes", "需求增长快于住房供应"],
          [
            ["Builders charge too much for their work", "建筑商收费太高"],
            ["People no longer want to rent", "人们不再想租房"],
          ],
          ['"When demand grows faster than supply, prices rise."', "需求增长快于供应时，价格就会上涨。"],
        ],
        [
          ["How did low interest rates affect home prices?", "低利率怎样影响了房价？"],
          ["Buyers could borrow more, so prices rose", "买家能借更多钱，于是价格上涨"],
          [
            ["People stopped buying homes", "人们不再买房"],
            ["Banks refused to lend money", "银行拒绝放贷"],
          ],
          [
            '"Cheap loans allowed people to borrow more ... As everyone was able to borrow more, prices rose to match."',
            "便宜的贷款让买家能借更多钱，人人都能多借，价格也随之上涨。",
          ],
        ],
        [
          ["What happened in Auckland after people were allowed to build higher?", "奥克兰允许建更高的楼之后发生了什么？"],
          ["More homes were built and rents grew more slowly", "建了更多住房，房租涨得更慢"],
          [
            ["All the old houses were destroyed", "所有老房子都被拆了"],
            ["Rents became higher than anywhere else", "房租比其他任何地方都高"],
          ],
          [
            '"After the city of Auckland allowed people to build higher in many areas, construction increased and rents grew more slowly than elsewhere."',
            "奥克兰在许多地区允许建更高的楼之后，建设增加，房租涨得比别处慢。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-strange-world-of-tipping",
      title: ["The strange world of tipping", "小费的奇特世界"],
      body: `A visitor from Japan eating in a restaurant in New York may be surprised when the bill arrives. On top of the price of the meal and the tax, the customer is expected to add a tip of around twenty percent for the waiter. Leaving nothing would be considered extremely rude. Yet in Japan, leaving a tip may be seen as strange, and a waiter may run after the customer to return the money they left on the table. How did the same simple act come to mean such different things?

Tipping is believed to have started in Europe several centuries ago, when wealthy guests in large houses gave small sums to the servants who had looked after them. The custom spread to inns and coffee houses. In the nineteenth century, rich Americans who had travelled in Europe brought the habit home, in part to show that they were sophisticated. At first, many Americans opposed it, arguing that it created a class of servants who depended on the generosity of others, which was not suitable for a democracy.

Tipping survived, however, and in the United States it became built into how restaurants pay their staff. In many states, employers are allowed to pay waiters a much lower minimum wage, on the condition that tips bring their total pay up to the normal minimum. For many waiters, tips make up most of their income. This is why a customer who does not tip is, in effect, not paying for the service.

Experts have studied tipping as a puzzle. Since most customers will never return to the same restaurant, why pay more than they have to? Part of the answer is social pressure and the wish to be seen as fair. Research also suggests that tips depend less on the quality of service than one might expect. Waiters who smile, introduce themselves by name or draw a small picture on the bill tend to receive larger tips, while how fast and how accurate the service is seems to matter very little.

In many other countries, the system is different. In much of Europe and in China, Japan and South Korea, service is usually included in the price, and staff are paid a regular wage.

In recent years, tipping has spread to new places. Payment screens in cafés and shops now often suggest a tip of fifteen, twenty or twenty-five percent, even for a cup of coffee taken away. Many customers are not comfortable with this "tip creep", and some restaurants have tried removing tips completely and raising prices instead. The results have been mixed, which suggests that, for now, the strange custom of tipping is here to stay.`,
      names: ["Japan", "New", "York", "Europe", "Americans", "United", "States", "China", "South", "Korea"],
      glossed: [
        "tip",
        "tips",
        "tipping",
        "waiter",
        "waiters",
        "inns",
        "sophisticated",
        "generosity",
        "minimum",
        "wage",
        "rounding",
        "cafés",
        "creep",
      ],
      questions: [
        [
          ["Why did some Americans first oppose tipping?", "为什么一些美国人起初反对小费？"],
          ["They thought it made workers depend on others, which did not suit a democracy", "他们认为小费让工人依赖别人，不适合民主国家"],
          [
            ["They thought it was too cheap", "他们认为小费太少"],
            ["They did not like European food", "他们不喜欢欧洲食物"],
          ],
          [
            '"Arguing that it created a class of servants who depended on the generosity of others, which was not suitable for a democracy."',
            "他们认为小费造就了一个依赖他人施舍的仆人阶层，不适合民主国家。",
          ],
        ],
        [
          ["What seems to affect the size of a tip, according to research?", "研究表明什么似乎会影响小费多少？"],
          ["Friendly acts such as smiling or giving a name", "微笑、介绍自己名字等友好举动"],
          [
            ["How fast the food arrives", "上菜有多快"],
            ["How accurate the bill is", "账单有多准确"],
          ],
          [
            '"Waiters who smile, introduce themselves by name or draw a small picture on the bill tend to receive larger tips."',
            "会微笑、报上名字或在账单上画个小图的服务员，往往能得到更多小费。",
          ],
        ],
        [
          ['What is "tip creep"?', '"小费蔓延"是指什么？'],
          ["Tips being suggested in more and more places", "越来越多的地方建议给小费"],
          [
            ["Waiters asking for tips secretly", "服务员偷偷要小费"],
            ["Prices slowly falling in restaurants", "餐馆价格慢慢下降"],
          ],
          [
            '"Payment screens in cafés and shops now often suggest a tip ... even for a cup of coffee taken away."',
            "咖啡馆和商店的付款屏幕现在常常建议给小费，哪怕只是外带一杯咖啡。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-price-of-a-free-app",
      title: ["The price of a free app", "免费应用的代价"],
      body: `Most of the apps on a typical phone cost nothing to download. Search engines, social media, maps and email services are used by billions of people without charge. Yet the companies that provide them are among the most valuable in the world. If we are not paying, how do they make so much money? A popular saying offers one answer: if you are not paying for the product, you are the product.

The main business of many free services is advertising. But it is advertising of a special kind. Every search, click, like and minute spent watching a video tells the company something about the person using it: their interests, habits, location, friends and even their mood. This information allows advertisers to show messages to exactly the people most likely to respond. Because such targeted advertising works better, advertisers will pay more for it.

This model has created what some experts call the "attention economy". Since income depends on how much time people spend on a service, companies have strong reasons to design products that are hard to put down. Features such as scrolling that never ends, automatic videos and notifications are carefully designed to bring people back. Critics argue that this design takes advantage of weak points in human psychology, particularly among young people, and that the true cost of free apps is paid in time, attention and privacy.

There are also concerns about the collection of personal data itself. Information gathered for advertising can reveal health conditions, political views or private relationships. It can be sold to other companies, stolen in data breaches or used in ways that people never imagined when they clicked "agree". Few people read the long terms and conditions that explain how their data will be used; one study estimated that reading all the privacy policies a typical person agrees to in a year would take more than two hundred hours.

Governments have started to respond. The European Union introduced strict rules on data in 2018, giving people the right to see the information held about them and to ask for it to be deleted. China passed a law on personal information in 2021. Some apps now ask people before tracking them across other apps, and many people have said no.

Other models exist. Some services charge a monthly fee and promise not to show advertising or sell data. But many people do not seem ready to pay for services they are used to getting free. The question of how to pay for the digital world, and who benefits from the information we give away, remains one of the central economic questions of our time.`,
      names: ["European", "Union", "China"],
      glossed: [
        "download",
        "advertisers",
        "marathons",
        "targeted",
        "scrolling",
        "notifications",
        "privacy",
        "breaches",
        "non-profit",
        "digital",
      ],
      questions: [
        [
          ['What does the saying "you are the product" mean?', '"你就是产品"这句话是什么意思？'],
          ["Information about users is what the company sells", "公司卖的是用户的信息"],
          [
            ["Users are paid to use the app", "用户使用应用能得到报酬"],
            ["The app is made by its users", "应用是由用户制作的"],
          ],
          ['"If you are not paying for the product, you are the product."', "如果你不为产品付钱，你就是产品。"],
        ],
        [
          ["Why do companies design apps that are hard to put down?", "公司为什么把应用设计得让人放不下？"],
          ["Their income depends on how much time people spend on them", "它们的收入取决于人们花了多少时间"],
          [
            ["The government asks them to", "政府要求它们这样做"],
            ["People pay for each minute", "人们按分钟付费"],
          ],
          [
            '"Since income depends on how much time people spend on a service, companies have strong reasons to design products that are hard to put down."',
            "由于收入取决于人们在服务上花的时间，公司有充分理由把产品设计得让人放不下。",
          ],
        ],
        [
          ["What rights did the European rules of 2018 give people?", "欧盟 2018 年的规定给了人们什么权利？"],
          ["To see the data held about them and ask for it to be deleted", "查看自己的数据并要求删除"],
          [
            ["To be paid for their data", "为自己的数据获得报酬"],
            ["To use every app without advertising", "使用所有应用时都没有广告"],
          ],
          [
            '"Giving people the right to see the information held about them and to ask for it to be deleted."',
            "赋予人们查看自身信息并要求删除的权利。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-cost-of-the-games",
      title: ["The cost of the Games", "奥运会的代价"],
      body: `Every few years, cities around the world compete for the right to host the Olympic Games. Their leaders promise that the Games will bring visitors, investment, new transport and international attention. Yet experts who have studied the Olympics often reach a more critical conclusion: for most host cities, the Games cost far more than they bring in.

The costs are enormous. A host city must provide stadiums, a village to house thousands of athletes, transport for millions of visitors and very high levels of security. A study by researchers at the University of Oxford found that every Olympic Games since 1960 for which data were available had gone over its budget, on average by more than one hundred and fifty percent. The 1976 Games in Montreal left the city with debts that took around thirty years to pay off.

Why do costs rise so much? Part of the reason is that the deadline cannot move. Whatever happens, the opening ceremony must take place on the planned day, so the people organising it have little power to negotiate when building costs rise. Cities also compete against each other to win the Games, which encourages them to promise more than they can afford. Some experts call this a curse for the winner: the city that wins is often the one that has overestimated the benefits the most.

The benefits, meanwhile, are often smaller than expected. Tourism may rise during the Games, but ordinary tourists often stay away because of crowds and high prices. The long-term effects on tourism and investment are difficult to measure and, in many studies, appear small. Stadiums built for a few weeks of competition may have no clear use afterwards; several venues from the 2016 Games in Rio de Janeiro fell into disrepair within a few years.

There are some success stories. Barcelona, which hosted the Games in 1992, used them to transform its seafront and old industrial areas, and became one of the most visited cities in Europe. Los Angeles made a profit in 1984 by using existing stadiums and attracting large amounts of private money. The 2008 Games in Beijing brought major investment in transport, including new metro lines, and gave China a chance to present itself to the world.

In recent years, the number of cities ready to host has fallen fast, and several have withdrawn after local people voted no. In response, the International Olympic Committee has encouraged cities to use existing venues and even to share events with other cities. Paris in 2024 built only a small number of new permanent venues. Whether this new approach can make the Games pay for themselves remains to be seen.`,
      names: [
        "Olympic",
        "Games",
        "Olympics",
        "University",
        "Oxford",
        "Montreal",
        "Athens",
        "Greece",
        "Rio",
        "de",
        "Janeiro",
        "Barcelona",
        "Europe",
        "Los",
        "Angeles",
        "Beijing",
        "China",
        "International",
        "Committee",
        "Paris",
      ],
      glossed: [
        "host",
        "hosted",
        "stadiums",
        "athletes",
        "budget",
        "venues",
        "deadline",
        "ceremony",
        "negotiate",
        "curse",
        "overestimated",
        "disrepair",
        "seafront",
        "metro",
        "withdrawn",
        "permanent",
      ],
      questions: [
        [
          ["What did the Oxford study find about Olympic budgets?", "牛津的研究对奥运预算有什么发现？"],
          ["Every Games with available data had gone over budget", "有数据的每一届奥运都超了预算"],
          [
            ["Most Games spent less than planned", "大多数奥运花得比计划少"],
            ["Only the Games in Athens went over budget", "只有雅典奥运超了预算"],
          ],
          [
            '"Every Olympic Games since 1960 for which data were available had gone over its budget."',
            "1960 年以来有数据可查的每一届奥运会都超出了预算。",
          ],
        ],
        [
          ["Why can organisers not easily control rising costs?", "组织者为什么难以控制上涨的成本？"],
          ["The opening day cannot move, so they cannot wait", "开幕日期不能改，所以他们等不起"],
          [
            ["The athletes ask for more money", "运动员要更多的钱"],
            ["Visitors refuse to pay for tickets", "观众拒绝买票"],
          ],
          [
            '"The opening ceremony must take place on the planned day, so the people organising it have little power to negotiate when building costs rise."',
            "开幕式必须在计划的日子举行，所以建设成本上涨时，组织者几乎没有谈判的余地。",
          ],
        ],
        [
          ["How did Los Angeles make a profit in 1984?", "洛杉矶 1984 年是怎样盈利的？"],
          ["By using existing stadiums and private money", "利用现有体育场和私人资金"],
          [
            ["By building many new stadiums", "建了许多新体育场"],
            ["By charging athletes to take part", "向参赛运动员收费"],
          ],
          [
            '"Los Angeles made a profit in 1984 by using existing stadiums and attracting large amounts of private money."',
            "洛杉矶 1984 年利用现有体育场并吸引大量私人资金，实现了盈利。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-small-loans-big-hopes",
      title: ["Small loans, big hopes", "小额贷款，大希望"],
      body: `In 1976, an economics professor in Bangladesh called Muhammad Yunus lent twenty-seven dollars of his own money to a group of forty-two women in a poor village. They made bamboo stools to sell, but they had to borrow from moneylenders at very high rates of interest, which left them with almost nothing. With his small loan, they could buy their materials themselves and keep the profit. All of them paid him back.

From this experiment grew the Grameen Bank, which lends small amounts of money to poor people, most of them women, who have no property to offer as security. Instead of security, the bank relies on groups: borrowers meet regularly, and members of a group support and encourage each other to repay. The idea, known as microfinance, spread around the world. By about 2005, microfinance institutions were serving many millions of people, and in 2006, Yunus and the Grameen Bank received the Nobel Peace Prize.

The hopes were enormous. Microfinance was described as a way to end poverty by turning poor people into small business owners. Women would gain independence and status within their families, and the profits from their businesses would pay for food, health care and the education of their children.

Then experts began to test these claims more carefully. Between 2009 and 2015, researchers carried out randomised studies in six countries, comparing areas where microfinance was introduced with similar areas where it was not. The results were disappointing for those who had expected a revolution. Access to small loans helped some people expand existing businesses and gave families more choices, but on average, it did not raise incomes much, reduce poverty or improve health and education. A small number of borrowers did very well; most saw little change.

There were also problems. In some places, as microfinance began to make a profit, commercial lenders entered the market and charged high interest rates. In the Indian state of Andhra Pradesh in 2010, many borrowers had taken loans from several lenders and could not repay, and aggressive collection methods led to a crisis.

Yet microfinance is not a failure. Researchers note that poor families often use loans not to start businesses but to manage the good and bad times of life: paying for a medical emergency, buying seeds before a harvest or dealing with irregular income. Many experts now believe that poor people need a wider range of financial services, including safe places to save and insurance, not only loans. The lesson of microfinance may be that there is no single solution to poverty, but that giving poor people more financial tools can still make their lives a little more secure.`,
      names: [
        "Bangladesh",
        "Muhammad",
        "Yunus",
        "Grameen",
        "Bank",
        "Nobel",
        "Peace",
        "Prize",
        "Indian",
        "Andhra",
        "Pradesh",
        "M-Pesa",
        "Kenya",
      ],
      glossed: [
        "bamboo",
        "stools",
        "moneylenders",
        "microfinance",
        "borrowers",
        "repay",
        "repayment",
        "randomised",
        "lenders",
        "aggressive",
        "harvest",
        "irregular",
        "insurance",
      ],
      questions: [
        [
          ["Why did the women in the village have almost nothing left?", "为什么村里的妇女几乎一无所剩？"],
          ["They borrowed from moneylenders at very high interest", "她们以很高的利息向放债人借钱"],
          [
            ["Nobody wanted to buy their stools", "没人买她们的凳子"],
            ["The bamboo was too expensive", "竹子太贵"],
          ],
          [
            '"They had to borrow from moneylenders at very high rates of interest, which left them with almost nothing."',
            "她们只能以很高的利息向放债人借钱，结果几乎什么也剩不下。",
          ],
        ],
        [
          ["What did the studies in six countries find?", "六个国家的研究发现了什么？"],
          ["On average, small loans did not raise incomes much", "平均来说，小额贷款并没有显著提高收入"],
          [
            ["Microfinance ended poverty in every area", "小额信贷消除了所有地区的贫困"],
            ["Most borrowers became rich", "大多数借款人发了财"],
          ],
          [
            '"On average, it did not raise incomes much, reduce poverty or improve health and education."',
            "平均来说，它并没有显著提高收入、减少贫困或改善健康和教育。",
          ],
        ],
        [
          ["How do poor families often use small loans?", "贫困家庭常常怎样使用小额贷款？"],
          ["To manage the good and bad times of life, like a medical emergency", "应对生活中的起伏，比如医疗急需"],
          [
            ["To buy expensive cars", "买昂贵的汽车"],
            ["To travel abroad", "出国旅行"],
          ],
          [
            '"Poor families often use loans not to start businesses but to manage the good and bad times of life."',
            "贫困家庭借钱常常不是为了创业，而是为了应对生活中的起伏。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-one-money-for-many-countries",
      title: ["One money for many countries", "许多国家的同一种货币"],
      body: `On 1 January 2002, people in twelve European countries woke up to a new kind of money. The French franc, the German mark, the Italian lira and other national currencies, some of them centuries old, were replaced by euro notes and coins. Today, the euro is used by twenty countries and around three hundred and fifty million people. It is the second most important currency in the world, after the US dollar. Yet it remains one of the biggest economic experiments in history.

The reasons for creating the euro were both economic and political. Businesses trading across Europe no longer had to change money or worry about exchange rates moving against them. Its leaders also hoped that a shared currency would bring the countries of Europe together, after a century in which they had fought two terrible wars.

But a shared currency has costs as well as benefits. Usually, each country has its own central bank, which can raise or lower interest rates to suit its economy. When the economy is weak, the bank can lower rates to encourage borrowing and spending; when prices are rising too fast, it can raise them. Countries in the euro area give up this power to the European Central Bank, which sets one interest rate for all. A rate that suits a booming economy may be too high for one in trouble.

These problems became very clear after the financial crisis of 2008. Greece, Ireland, Portugal, Spain and Cyprus had serious debt problems. Because they could not lower interest rates or reduce the value of their currency, they had to cut spending a lot and accept emergency loans from other members, with strict conditions. Unemployment in Greece and Spain rose above twenty-five percent, and there was serious discussion about whether Greece would leave the euro. In 2012, the head of the European Central Bank, Mario Draghi, promised to do "whatever it takes" to preserve the euro, and the crisis gradually eased.

Experts have long discussed what makes a successful currency area. Robert Mundell, who won a Nobel Prize for his work on this question, argued that a shared currency works best when workers can move easily between regions and when there is a system for sending money from strong regions to weak ones, as happens within a single country. The euro area has only some of these features.

Despite its difficulties, the euro has survived, and new members have continued to join, most recently Croatia in 2023. Whether it can become as steady as the currencies of single nations remains one of the central questions for Europe.`,
      names: [
        "European",
        "French",
        "German",
        "Italian",
        "Central",
        "Bank",
        "Greece",
        "Ireland",
        "Portugal",
        "Spain",
        "Cyprus",
        "Mario",
        "Draghi",
        "Robert",
        "Mundell",
        "Nobel",
        "Prize",
        "Croatia",
        "Europe",
        "US",
      ],
      glossed: ["franc", "mark", "lira", "currencies", "currency", "euro", "exports", "booming", "unemployment"],
      questions: [
        [
          ["What did businesses gain from the euro?", "企业从欧元中得到了什么好处？"],
          ["They no longer had to change money or worry about exchange rates", "它们不再需要换钱或担心汇率"],
          [
            ["They no longer had to pay taxes", "它们不再需要交税"],
            ["They could set their own interest rates", "它们可以自己定利率"],
          ],
          [
            '"Businesses trading across Europe no longer had to change money or worry about exchange rates moving against them."',
            "在欧洲各地做生意的企业不再需要换钱，也不用担心汇率不利变动。",
          ],
        ],
        [
          ["What power do euro countries give up?", "欧元区国家放弃了什么权力？"],
          ["The power to set their own interest rates", "自己设定利率的权力"],
          [
            ["The power to make their own laws", "制定自己法律的权力"],
            ["The power to choose their leaders", "选择自己领导人的权力"],
          ],
          [
            '"Countries in the euro area give up this power to the European Central Bank, which sets one interest rate for all."',
            "欧元区国家把这项权力交给了欧洲央行，由它为所有国家设定统一利率。",
          ],
        ],
        [
          ["What did Mario Draghi promise in 2012?", "马里奥·德拉吉在 2012 年承诺了什么？"],
          ["To do whatever it takes to preserve the euro", "不惜一切代价保住欧元"],
          [
            ["To end the euro", "结束欧元"],
            ["To give every country its own currency again", "让每个国家重新拥有自己的货币"],
          ],
          ["\"Mario Draghi, promised to do 'whatever it takes' to preserve the euro.\"", '马里奥·德拉吉承诺"不惜一切代价"保住欧元。'],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-first-paper-money",
      title: ["The first paper money", "最早的纸币"],
      body: `Today, most people carry paper notes in their wallets without a second thought. But the idea that a piece of paper can be worth a meal, a coat or a horse is a remarkable one, and it was first put into practice in China, about a thousand years ago.

For centuries, Chinese coins were made of copper or iron, with a square hole in the middle so that they could be carried on strings. These coins were heavy. In the province of Sichuan, where iron coins were used, a large purchase required many kilograms of metal. Around the end of the tenth century, merchants in Sichuan began to leave their heavy coins with trusted shops, which gave them paper receipts in return. These receipts could be passed from one person to another and exchanged for coins later. In effect, they had become money.

In the early eleventh century, the government of the Song dynasty took control of this system and began to print official paper money, known as jiaozi. The notes carried pictures, official seals and a warning against making false copies. To prevent people from losing confidence in them, the government kept a reserve of coins that the notes could be exchanged for, and the notes were only valid for a fixed period.

Paper money had clear advantages. It was light, easy to carry and cheap to produce. It helped trade grow across a large country. But it also brought a new temptation. When a government needed money, especially to pay for wars, it could simply print more notes. If the amount of paper money grew faster than the goods available to buy, each note became worth less and prices rose. This is what experts today call inflation. Both the Song and the later Yuan dynasty suffered from it when they printed too much.

When the Italian visitor Marco Polo visited China in the late thirteenth century, he was surprised to see people using paper as money, and his description confused many people in Europe, where coins of gold and silver were used. Paper money did not become common in Europe until centuries later. Sweden produced the first European banknotes in 1661.

For a long time, many paper currencies could be exchanged for a fixed amount of gold or silver. Today, almost no currency works this way. The value of modern money depends on trust in the government and central bank that issue it, and in their ability to keep prices steady. In that sense, every note in your wallet still depends on the same thing that made the first paper money work in Sichuan a thousand years ago: confidence that others will accept it.`,
      names: ["China", "Chinese", "Sichuan", "Song", "Yuan", "Italian", "Marco", "Polo", "Europe", "Sweden", "European"],
      glossed: [
        "wallets",
        "copper",
        "iron",
        "strings",
        "province",
        "purchase",
        "kilograms",
        "merchants",
        "receipts",
        "dynasty",
        "jiaozi",
        "seals",
        "reserve",
        "valid",
        "temptation",
        "inflation",
        "banknotes",
        "currencies",
        "issue",
      ],
      questions: [
        [
          ["Why did merchants in Sichuan start using paper receipts?", "四川商人为什么开始使用纸质收据？"],
          ["The iron coins were too heavy to carry", "铁钱太重，不便携带"],
          [
            ["There was no metal left", "已经没有金属了"],
            ["The government banned coins", "政府禁止使用铜钱"],
          ],
          [
            '"These coins were heavy. In the province of Sichuan, where iron coins were used, a large purchase required many kilograms of metal."',
            "这些钱很重。在使用铁钱的四川，一笔大买卖需要好几公斤金属。",
          ],
        ],
        [
          ["What happened when governments printed too much paper money?", "政府印太多纸币时会发生什么？"],
          ["Each note became worth less and prices rose", "每张钞票的价值降低，物价上涨"],
          [
            ["Prices fell quickly", "物价很快下降"],
            ["People stopped buying goods", "人们不再买东西"],
          ],
          [
            '"If the amount of paper money grew faster than the goods available to buy, each note became worth less and prices rose."',
            "如果纸币增长快于可买的商品，每张钞票就不值钱了，物价随之上涨。",
          ],
        ],
        [
          ["What does the value of modern money depend on?", "现代货币的价值取决于什么？"],
          ["Trust in the government and central bank that issue it", "对发行它的政府和央行的信任"],
          [
            ["The amount of gold in each note", "每张钞票里的黄金量"],
            ["The weight of the paper", "纸的重量"],
          ],
          [
            '"The value of modern money depends on trust in the government and central bank that issue it."',
            "现代货币的价值取决于人们对发行它的政府和央行的信任。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-first-stock-market",
      title: ["The first stock market", "最早的股票市场"],
      body: `Every working day, shares in thousands of companies are bought and sold on stock markets around the world, from New York to Shanghai. Millions of people own shares, either on their own or through their pension funds. The idea of selling small parts of a company to the public seems normal today, but it began in a particular place and time: the city of Amsterdam, at the start of the seventeenth century.

At that time, European merchants were competing to trade with Asia for spices such as pepper, cloves and nutmeg, which were extremely valuable in Europe. The voyages were long, expensive and dangerous. A ship might take more than a year to return, and many were lost to storms, disease or attack. No single person could easily pay for such a voyage or survive the loss of a ship.

In 1602, the Dutch government created the Dutch East India Company, known by its Dutch initials VOC, and gave it the sole right to trade with Asia. To raise money, the company invited the public to buy shares. Earlier trading companies were usually set up for a single voyage and then closed, but the VOC was permanent. Investors could not take their money out of the company, but they could sell their shares to other people. Soon, people who wanted to buy and sell began meeting regularly in Amsterdam to trade them, and the price of shares rose and fell with news of ships, wars and profits. A building for this trade, the Amsterdam exchange, opened in 1611.

The new market developed many features that still exist today. Traders bought shares hoping that the price would rise, and some sold shares they did not yet own, betting that the price would fall. In 1688, a Jewish businessman in Amsterdam, Joseph de la Vega, wrote a book about the market, describing the hopes, fears and tricks of its traders. It is considered the first book about the stock market.

The VOC became very rich and strong. It had its own ships, soldiers and colonies, and it could make war and sign treaties. For a time, it was the richest company in the world. But its history also includes great violence, particularly in what is now Indonesia, where it took control of spice production by force. The company eventually ran into debt and was closed in 1799.

The joint stock company, in which many investors share ownership and risk, became one of the most important inventions in economic history. It made it possible to raise huge sums for railways, factories and, later, technology companies. Stock markets also brought new dangers, including speculation and crashes, which have caused serious economic crises.`,
      names: [
        "New",
        "York",
        "Shanghai",
        "Amsterdam",
        "European",
        "Asia",
        "Europe",
        "Dutch",
        "East",
        "India",
        "Company",
        "VOC",
        "Jewish",
        "Joseph",
        "de",
        "la",
        "Vega",
        "Indonesia",
      ],
      glossed: [
        "traders",
        "shares",
        "stock",
        "pension",
        "funds",
        "merchants",
        "spices",
        "spice",
        "pepper",
        "cloves",
        "nutmeg",
        "voyages",
        "voyage",
        "initials",
        "sole",
        "permanent",
        "investors",
        "profits",
        "betting",
        "rumours",
        "enormously",
        "colonies",
        "treaties",
        "violence",
        "joint",
        "ownership",
        "sums",
        "railways",
        "speculation",
        "crashes",
        "crises",
      ],
      questions: [
        [
          ["Why was it hard for one merchant to pay for a voyage to Asia?", "为什么一个商人很难承担去亚洲的航行费用？"],
          ["Voyages were long, expensive and dangerous", "航行时间长、花费高又危险"],
          [
            ["Asia did not want to trade", "亚洲不想做生意"],
            ["Ships were not allowed to leave Europe", "船只不准离开欧洲"],
          ],
          ['"The voyages were long, expensive and dangerous."', "航行时间长、花费高而且危险。"],
        ],
        [
          ["How was the VOC different from earlier trading companies?", "荷兰东印度公司与早期贸易公司有什么不同？"],
          ["It was permanent, and shares could be sold to others", "它是长期存在的，股票可以卖给别人"],
          [
            ["It was closed after a single voyage", "它在一次航行后就关闭了"],
            ["It did not need any money", "它不需要任何资金"],
          ],
          [
            '"The VOC was permanent. Investors could not take their money out of the company, but they could sell their shares to other people."',
            "荷兰东印度公司是长期存在的，投资者不能撤回资金，但可以把股票卖给别人。",
          ],
        ],
        [
          ["What did Joseph de la Vega write?", "约瑟夫·德拉维加写了什么？"],
          ["The first book about the stock market", "第一本关于股票市场的书"],
          [
            ["The first newspaper", "第一份报纸"],
            ["The laws of the VOC", "荷兰东印度公司的规章"],
          ],
          ['"It is considered the first book about the stock market."', "它被认为是第一本关于股票市场的书。"],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-box-that-changed-trade",
      title: ["The box that changed trade", "改变贸易的箱子"],
      body: `Look around you, and many of the things you see, from your phone to your shoes, probably travelled thousands of kilometres before they reached you. Most of them made the journey inside a plain steel box. The shipping container is one of the least exciting objects in the world, yet it has done as much as any invention to create the global economy.

Before containers, loading and unloading ships was slow, expensive and dangerous. Goods arrived at ports in sacks, barrels, boxes and crates of every size. Teams of dock workers carried them on and off ships piece by piece. The cost of moving goods through ports was often a large part of the total cost of transporting them, which made trade over long distances expensive.

The change began with an American businessman, Malcom McLean, who owned a trucking company. Frustrated by the hours his trucks spent waiting at ports, he came up with a simple idea: instead of unloading the goods from a truck and loading them onto a ship one by one, why not lift the whole box onto the ship? In April 1956, his first container ship, the Ideal X, sailed from New Jersey to Houston carrying fifty-eight containers. McLean calculated that the cost of loading had fallen from several dollars per tonne to a few cents.

Success did not come at once. Ports had to build huge cranes and large areas for keeping containers. Different companies used boxes of different sizes, until international standards were agreed by about 1970, the most common being twenty and forty feet long. Dock workers, whose jobs were threatened, went on strike in many ports.

The results were dramatic. Ships could be loaded and unloaded in hours rather than days. Theft fell, because the boxes were sealed. Ships grew larger: the biggest today carry more than twenty thousand containers. The cost of shipping fell so far that it became cheaper to make many products on the other side of the world than nearby. Researchers have found that containers increased trade between countries more than many international trade agreements did.

The container also changed cities and work. Old ports in city centres, such as those in London and New York, closed, and new ones were built where there was space for cranes and containers. Hundreds of thousands of dock jobs disappeared. Factories moved to countries with lower wages, which brought jobs and growth to parts of Asia but also contributed to the loss of industrial jobs elsewhere. The next time you buy something from abroad, remember the steel box that brought it to you.`,
      names: ["American", "Malcom", "McLean", "April", "Ideal", "X", "New", "Jersey", "Houston", "US", "Vietnam", "London", "York", "Asia"],
      glossed: [
        "steel",
        "shipping",
        "container",
        "containers",
        "global",
        "unloading",
        "unloaded",
        "ports",
        "port",
        "sacks",
        "barrels",
        "crates",
        "dock",
        "theft",
        "transporting",
        "trucking",
        "frustrated",
        "trucks",
        "truck",
        "tonne",
        "cents",
        "cranes",
        "railways",
        "adapted",
        "standards",
        "strike",
        "military",
        "sealed",
        "contributed",
        "industrial",
      ],
      questions: [
        [
          ["Why was loading ships slow before containers?", "集装箱出现前装船为什么很慢？"],
          ["Goods of every size had to be carried piece by piece", "各种大小的货物要一件件搬运"],
          [
            ["Ships were too small to carry anything", "船太小，装不了东西"],
            ["Ports were closed at night", "港口晚上关闭"],
          ],
          ['"Teams of dock workers carried them on and off ships piece by piece."', "一组组码头工人一件件地把货物搬上搬下。"],
        ],
        [
          ["What was McLean's simple idea?", "麦克莱恩的简单想法是什么？"],
          ["Lift the whole box onto the ship", "把整个箱子吊上船"],
          [
            ["Build faster trucks", "造更快的卡车"],
            ["Pay dock workers more", "给码头工人涨工资"],
          ],
          ['"Why not lift the whole box onto the ship?"', "为什么不把整个箱子吊上船呢？"],
        ],
        [
          ["Why did theft fall after containers were introduced?", "使用集装箱后盗窃为什么减少了？"],
          ["The boxes were sealed", "箱子是密封的"],
          [
            ["Ports hired more police", "港口雇了更多警察"],
            ["Goods became cheaper", "货物变便宜了"],
          ],
          ['"Theft fell, because the boxes were sealed."', "盗窃减少了，因为箱子是密封的。"],
        ],
      ],
    }),
    passage({
      id: "b2-economy-why-some-jobs-pay-more",
      title: ["Why some jobs pay more", "为什么有些工作收入更高"],
      body: `A surgeon may earn ten times as much as a nurse, and a successful football player may earn more in a week than a teacher earns in a year. To many people, these differences seem unfair. Why do some jobs pay so much more than others? Experts have several explanations, although none of them completely answers the question of what is fair.

The most basic explanation is supply and demand. Wages, like prices, tend to be high when many employers want a particular skill and few people have it. Only a small number of people can play football at the highest level, and millions of fans will pay to watch them, so the best players can demand huge salaries. Many people can do jobs that need little training, so those jobs tend to pay less, even when the work is hard.

A second explanation is education and training. Becoming a surgeon takes many years of study and practice, during which a person earns little and may build up debts. Higher wages later may be needed to persuade people to make this investment. Experts call the skills and knowledge that people gain "human capital". On average, workers with more education earn more, although the size of the difference varies between countries.

A third factor is the nature of the work itself. Jobs that are dangerous, dirty, stressful or performed at night often pay more than similar jobs without these disadvantages, to attract enough workers. This is known as a "compensating differential". Workers on oil platforms at sea, for example, are well paid in part because of the risks and the long periods away from home.

But markets are not the whole story. Wages are also affected by institutions and power. Trade unions can bargain for higher pay. Governments set minimum wages and pay many public sector workers, such as teachers and nurses, according to fixed scales. Discrimination also plays a role: in almost every country, women earn less on average than men, in part because jobs done mainly by women have usually been paid less, and in part because women more often reduce their working hours to care for children.

Some jobs pay less than their social value might suggest. Care workers who look after elderly people, for example, do essential work but are often among the lowest paid. Some experts argue that because the benefits of this work are shared by society, the market alone does not reward it enough.

So wages reflect a mixture of skill, scarcity, risk, education, institutions and history. Whether the differences that result are fair is not only an economic question, but also a moral and political one.`,
      names: ["Covid"],
      glossed: [
        "stressful",
        "surgeon",
        "nurse",
        "nurses",
        "employers",
        "salaries",
        "debts",
        "persuade",
        "investment",
        "capital",
        "disadvantages",
        "compensating",
        "differential",
        "platforms",
        "institutions",
        "unions",
        "bargain",
        "sector",
        "scales",
        "alternatives",
        "discrimination",
        "elderly",
        "essential",
        "pandemic",
        "reward",
        "scarcity",
      ],
      questions: [
        [
          ["Why can the best football players demand huge salaries?", "为什么顶尖足球运动员能要求高薪？"],
          ["Few can play at that level, and millions will pay to watch them", "能达到那个水平的人很少，而数百万人愿意付钱观看"],
          [
            ["Football is a dangerous job", "足球是危险的工作"],
            ["The government sets their pay", "政府决定他们的工资"],
          ],
          [
            '"Only a small number of people can play football at the highest level, and millions of fans will pay to watch them."',
            "只有很少人能踢到最高水平，而数百万球迷愿意付钱看他们比赛。",
          ],
        ],
        [
          ['What is a "compensating differential"?', '什么是"补偿性工资差异"？'],
          ["Extra pay for jobs that are dangerous, dirty or stressful", "对危险、肮脏或高压工作的额外报酬"],
          [
            ["A tax on high wages", "对高工资征的税"],
            ["Pay for working fewer hours", "为工作时间更短而付的钱"],
          ],
          [
            '"Jobs that are dangerous, dirty, stressful or performed at night often pay more than similar jobs without these disadvantages."',
            "危险、肮脏、高压或夜间的工作，往往比没有这些缺点的类似工作工资更高。",
          ],
        ],
        [
          ["What does the writer say about care workers?", "作者对护理人员有什么看法？"],
          ["They do essential work but are often among the lowest paid", "他们做必不可少的工作，却常常收入最低"],
          [
            ["They are paid too much", "他们的工资太高"],
            ["Their work is not important", "他们的工作不重要"],
          ],
          [
            '"Care workers who look after elderly people, for example, do essential work but are often among the lowest paid."',
            "例如照顾老人的护理人员做的是必不可少的工作，但常常收入最低。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-flower-that-cost-a-house",
      title: ["The flower that cost a house", "价值一栋房子的花"],
      body: `In the winter of 1636 to 1637, people in the Dutch Republic paid extraordinary prices for tulip bulbs. A single bulb of a rare variety was said to have been sold for more than the price of a house in Amsterdam. Then, in February 1637, prices suddenly collapsed. The episode, known as "tulip mania", is often described as the first great speculative bubble in history. But historians now believe the popular story is not entirely accurate.

Tulips had arrived in Europe from the Ottoman Empire in the sixteenth century. Their bright colours made them fashionable among wealthy Dutch collectors. The most prized were "broken" tulips, whose petals had striking stripes or flames of colour. Nobody knew at the time that these patterns were caused by a virus, which also weakened the plants. Because the patterns could not be reliably reproduced, the rarest varieties were extremely valuable.

The Dutch Republic at that time was one of the richest places in the world, and many merchants had money to spend. Trade in tulips grew. Because bulbs are in the ground for most of the year, people often signed contracts to buy bulbs in the future, when they could be dug up. These contracts were then traded among people who never intended to plant the flowers, hoping to sell at a higher price. Prices rose rapidly through the winter. In early February 1637, at an auction in Haarlem, nobody came to buy, and within days the market collapsed.

The traditional story, popularised by the Scottish writer Charles Mackay in 1841, describes a whole nation gripped by madness, with chimney sweeps and servants selling everything to buy bulbs and ruined families throwing themselves into canals. Recent research by the historian Anne Goldgar and others has challenged this picture. Studying the original records, Goldgar found that most of the people involved were quite wealthy merchants and craftsmen, that few people were ruined, and that the wider Dutch economy was hardly affected.

Even so, tulip mania remains a useful example. Prices of the rarest bulbs did rise to levels far above any reasonable value of the flowers, driven by the hope of selling to someone else at a higher price, and then fell suddenly. Experts use the word "bubble" for this pattern, and similar episodes have occurred many times since, from railway shares in the nineteenth century to internet companies around 2000 and some digital currencies more recently.

The story also teaches a lesson about history itself. A dramatic tale, repeated for nearly two centuries, can become accepted as fact, even when the evidence tells a quieter story.`,
      names: [
        "Dutch",
        "Republic",
        "Amsterdam",
        "February",
        "Europe",
        "Ottoman",
        "Empire",
        "Haarlem",
        "Scottish",
        "Charles",
        "Mackay",
        "Anne",
        "Goldgar",
      ],
      glossed: [
        "weakened",
        "tulip",
        "tulips",
        "bulbs",
        "bulb",
        "variety",
        "varieties",
        "collapsed",
        "episode",
        "episodes",
        "mania",
        "speculative",
        "bubble",
        "historians",
        "historian",
        "accurate",
        "fashionable",
        "collectors",
        "prized",
        "petals",
        "striking",
        "stripes",
        "flames",
        "virus",
        "reliably",
        "reproduced",
        "merchants",
        "contracts",
        "traded",
        "trading",
        "taverns",
        "rapidly",
        "auction",
        "popularised",
        "gripped",
        "madness",
        "chimney",
        "sweeps",
        "servants",
        "canals",
        "craftsmen",
        "pamphlets",
        "greed",
        "railway",
        "shares",
        "digital",
        "currencies",
      ],
      questions: [
        [
          ['What made "broken" tulips so valuable?', '是什么让"碎色"郁金香如此昂贵？'],
          ["Their striking patterns could not be reliably reproduced", "它们醒目的花纹无法稳定复制"],
          [
            ["They grew very fast", "它们长得很快"],
            ["They could be eaten", "它们可以吃"],
          ],
          [
            '"Because the patterns could not be reliably reproduced, the rarest varieties were extremely valuable."',
            "因为这种花纹无法稳定复制，最稀有的品种极其昂贵。",
          ],
        ],
        [
          ["What did Anne Goldgar find in the original records?", "安妮·戈德加在原始记录中发现了什么？"],
          ["Few people were ruined and the economy was hardly affected", "破产的人很少，经济几乎没受影响"],
          [
            ["The whole nation went mad", "全国都疯了"],
            ["Tulips were never sold", "郁金香从未被出售过"],
          ],
          ['"Few people were ruined, and ... the wider Dutch economy was hardly affected."', "破产的人很少，荷兰整体经济几乎没受影响。"],
        ],
        [
          ["What lesson about history does the story teach?", "这个故事给了我们什么关于历史的教训？"],
          ["A dramatic tale can be accepted as fact even when the evidence differs", "戏剧性的故事即使与证据不符也可能被当作事实"],
          [
            ["History never repeats itself", "历史从不重演"],
            ["Flowers are a good investment", "花是好的投资"],
          ],
          [
            '"A dramatic tale, repeated for nearly two centuries, can become accepted as fact, even when the evidence tells a quieter story."',
            "一个被重复了近两百年的戏剧性故事可能被当作事实，即使证据讲的是更平淡的故事。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-great-depression",
      title: ["The Great Depression", "大萧条"],
      body: `In October 1929, prices on the New York Stock Exchange collapsed. In a few days, shares lost billions of dollars in value, and many investors who had borrowed money to buy them were ruined. The crash was the beginning of the Great Depression, the worst economic crisis of the twentieth century.

The crash itself did not cause the whole Depression, but it set off a chain of events. People and businesses who had lost money spent less. Factories produced less and dismissed workers, who then had less to spend. Thousands of banks failed, and because there was no insurance for deposits, many families lost their savings. Frightened people withdrew money from other banks, causing more to fail. In the United States, the economy became about a quarter smaller between 1929 and 1933, and around one worker in four was unemployed.

The crisis spread around the world. Many countries were connected through trade and loans, and when American banks called back their loans, economies in Europe and Latin America suffered. Governments made things worse by raising taxes on imports to protect their own industries. In 1930, the United States passed the Smoot Hawley Tariff, and other countries responded with their own tariffs. World trade fell by more than half. In Germany, mass unemployment and poverty helped the Nazi party rise to power in 1933.

At first, most governments followed the accepted view that they should balance their budgets and wait for the economy to recover by itself. The British economist John Maynard Keynes disagreed. In his General Theory, published in 1936, he argued that when people and businesses stop spending, the economy can remain stuck with high unemployment for a long time. In such a situation, he said, governments should spend more, even if they have to borrow, to create demand and jobs.

In the United States, President Franklin D. Roosevelt introduced the New Deal from 1933. It included public works programmes that employed millions of people to build roads, bridges, schools and dams, as well as new rules for banks, insurance for bank deposits and, in 1935, the Social Security system. Historians still debate how much the New Deal helped, but the economy grew strongly after 1933. Full recovery, however, came only with the huge government spending of the Second World War.

The Depression left lasting lessons. Many countries created systems to support the unemployed, protect deposits and regulate banks. Central banks learned that they should act quickly to prevent banks from failing. During the financial crisis of 2008, leaders who had studied the Depression cut interest rates, rescued banks and increased spending, hoping to avoid repeating the mistakes of the Depression.`,
      names: [
        "October",
        "New",
        "York",
        "Stock",
        "Exchange",
        "Great",
        "Depression",
        "United",
        "States",
        "American",
        "Europe",
        "Latin",
        "America",
        "Smoot",
        "Hawley",
        "Tariff",
        "World",
        "Germany",
        "Nazi",
        "British",
        "John",
        "Maynard",
        "Keynes",
        "General",
        "Theory",
        "President",
        "Franklin",
        "D",
        "Roosevelt",
        "Deal",
        "Social",
        "Security",
        "Second",
        "War",
        "Central",
      ],
      glossed: [
        "collapsed",
        "shares",
        "investors",
        "crash",
        "dismissed",
        "insurance",
        "deposits",
        "withdrew",
        "debts",
        "repay",
        "unemployed",
        "unemployment",
        "imports",
        "tariffs",
        "budgets",
        "economist",
        "programmes",
        "employed",
        "dams",
        "historians",
        "recovery",
        "lasting",
        "regulate",
        "rescued",
      ],
      questions: [
        [
          ["Why did failing banks make the crisis worse?", "银行倒闭为什么让危机加重？"],
          ["Families lost savings, and frightened people withdrew money from other banks", "家庭失去积蓄，惊慌的人们又从其他银行取钱"],
          [
            ["Banks gave away too much money", "银行送出太多钱"],
            ["Banks raised prices", "银行抬高物价"],
          ],
          [
            '"Many families lost their savings. Frightened people withdrew money from other banks, causing more to fail."',
            "许多家庭失去积蓄，惊慌的人们从其他银行取钱，导致更多银行倒闭。",
          ],
        ],
        [
          ["What did Keynes argue governments should do?", "凯恩斯认为政府应该怎么做？"],
          ["Spend more, even if they have to borrow", "增加开支，即使需要借钱"],
          [
            ["Balance their budgets and wait", "平衡预算并等待"],
            ["Close all banks", "关闭所有银行"],
          ],
          [
            '"Governments should spend more, even if they have to borrow, to create demand and jobs."',
            "政府应该增加开支，即使需要借钱，以创造需求和就业。",
          ],
        ],
        [
          ["How did leaders respond in 2008?", "2008 年领导人是如何应对的？"],
          ["They cut interest rates, rescued banks and increased spending", "他们降息、救助银行并增加开支"],
          [
            ["They raised taxes on imports", "他们提高进口税"],
            ["They let all banks fail", "他们让所有银行倒闭"],
          ],
          [
            '"Leaders who had studied the Depression cut interest rates, rescued banks and increased spending."',
            "研究过大萧条的领导人降低了利率、救助了银行并增加了开支。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-year-money-became-worthless",
      title: ["The year money became worthless", "钱变得一文不值的那一年"],
      body: `In November 1923, a loaf of bread in Berlin cost around two hundred billion marks. Only a few years earlier, it had cost less than one mark. Workers were paid twice a day and rushed to the shops before prices rose again. Children played with banknotes, and some people burned money because it was cheaper than buying wood. Germany was suffering one of the most famous cases of hyperinflation in history.

Inflation means that prices rise over time, so that money buys less. A little inflation is normal in most economies. Hyperinflation is different: prices rise so fast that money loses almost all its value, often within months.

The roots of the German crisis lay in the First World War. Germany had paid for the war mainly by borrowing and printing money, expecting to win and make the other side pay. Instead, it lost. Under the peace treaty, it had to pay large sums, called reparations, to the countries that had won, especially France and Belgium. The government could not raise enough through taxes, so it continued to print money.

In January 1923, after Germany failed to make some payments, French and Belgian troops occupied the Ruhr, the most important industrial region of Germany. The German government encouraged workers there to stop working and paid them, printing even more money to do so. Prices exploded. Printing presses worked day and night to produce notes, some of them printed on one side only. People with savings were ruined, while those with debts found them easy to pay.

The crisis ended in late 1923, when a new currency, the Rentenmark, was introduced. The government strictly limited the amount issued, and one new mark replaced a trillion old ones. Later, reparations were reduced and spread over a longer period, with help from American loans. Prices became stable again.

But the damage remained. Many middle class families had lost their savings, and their trust in the government and in democracy was weakened. Historians argue that this experience, followed by the Great Depression a few years later, helped extremist parties, including the Nazis, gain support. In Germany today, the memory of 1923 still influences attitudes, and many Germans remain particularly worried about inflation.

Germany was not the only case. Hungary after the Second World War experienced the worst hyperinflation ever recorded, with prices doubling about every fifteen hours at the peak.

The lesson most economists draw is that governments should not simply print money to pay their bills. Most countries now give central banks independence to control the money supply, with the aim of keeping inflation low and steady.`,
      names: [
        "November",
        "Berlin",
        "Germany",
        "German",
        "Germans",
        "First",
        "World",
        "War",
        "France",
        "Belgium",
        "January",
        "French",
        "Belgian",
        "Ruhr",
        "Rentenmark",
        "American",
        "Great",
        "Depression",
        "Nazis",
        "Hungary",
        "Second",
        "Zimbabwe",
        "Venezuela",
      ],
      glossed: [
        "worthless",
        "loaf",
        "marks",
        "mark",
        "banknotes",
        "hyperinflation",
        "inflation",
        "economies",
        "economists",
        "define",
        "roots",
        "treaty",
        "sums",
        "reparations",
        "troops",
        "occupied",
        "industrial",
        "exploded",
        "presses",
        "notes",
        "debts",
        "currency",
        "strictly",
        "issued",
        "trillion",
        "stable",
        "democracy",
        "weakened",
        "historians",
        "extremist",
        "attitudes",
        "peak",
        "severe",
        "central",
        "independence",
      ],
      questions: [
        [
          ["Why did Germany print so much money?", "德国为什么印那么多钱？"],
          ["It could not raise enough through taxes to pay its costs", "它无法通过税收筹够钱支付开销"],
          [
            ["The people asked for more banknotes", "人们要更多钞票"],
            ["It had won the war", "它赢了战争"],
          ],
          [
            '"The government could not raise enough through taxes, so it continued to print money."',
            "政府无法通过税收筹够钱，于是继续印钞。",
          ],
        ],
        [
          ["How did the crisis end?", "危机是怎样结束的？"],
          ["A new currency was introduced and strictly limited", "发行了新货币，并严格限制发行量"],
          [
            ["Germany won back the Ruhr", "德国夺回了鲁尔"],
            ["Prices fell by themselves", "价格自己降了下来"],
          ],
          [
            '"The crisis ended in late 1923, when a new currency, the Rentenmark, was introduced. The government strictly limited the amount issued."',
            "1923 年末，政府推出新货币地租马克，严格限制发行量，危机才结束。",
          ],
        ],
        [
          ["What lesson do most economists draw?", "大多数经济学家得出什么教训？"],
          ["Governments should not simply print money to pay bills", "政府不应简单地印钞来付账"],
          [
            ["Governments should print more money", "政府应该多印钞票"],
            ["Inflation is always good", "通货膨胀总是好的"],
          ],
          ['"Governments should not simply print money to pay their bills."', "政府不应简单地印钞来支付账单。"],
        ],
      ],
    }),
    passage({
      id: "b2-economy-the-rush-for-gold",
      title: ["The rush for gold", "淘金热"],
      body: `In January 1848, a carpenter called James Marshall was building a sawmill for John Sutter on the American River in California when he noticed something shining in the water. It was gold. Sutter tried to keep the discovery secret, but the news soon spread. By 1849, tens of thousands of people were travelling to California from across the United States and around the world. The event became known as the California Gold Rush.

People came from Latin America, Europe, Australia and China, as well as from the eastern United States. Some sailed around South America, a journey of several months. Others crossed the continent in wagons, through deserts and mountains. The population of California, apart from its Native American people, grew from around fourteen thousand to more than two hundred and fifty thousand in just a few years. San Francisco grew from a small village into a busy city almost overnight.

At first, gold could be found near the surface of rivers, and miners used simple pans to wash it out of the gravel. A lucky few became rich. But as more miners arrived, easy gold became harder to find. Mining became the work of companies with expensive equipment, and most individual miners earned little or nothing. Many returned home poorer than when they had left.

Often, the people who made the most reliable fortunes were not miners but those who sold them goods and services. Prices in the mining towns were extremely high: eggs, shovels and boots could cost many times their price in the east. Merchants, hotel owners and transport companies prospered. Levi Strauss, a German immigrant, opened a business in San Francisco selling cloth and clothes, and his company later produced the famous blue jeans that carry his name.

The Gold Rush had a terrible cost for the Native American peoples of California. Miners took their land, polluted their rivers and destroyed the animals and plants they depended on. Many were killed in violent attacks, some of them supported by the state government, and many more died from disease and hunger. Their population fell dramatically. Chinese miners also suffered discrimination, including a special tax on foreign miners.



Yet the Gold Rush transformed California. It became a state of the United States in 1850, and its economy grew rapidly. Gold rushes followed in Australia, South Africa and the Klondike in Canada, each drawing people from around the world. The phrase "gold rush" is still used today for any situation in which many people hurry to profit from a new opportunity, and the lesson remains: when everyone is digging for gold, it may pay to sell shovels.`,
      names: [
        "January",
        "James",
        "Marshall",
        "John",
        "Sutter",
        "American",
        "River",
        "California",
        "United",
        "States",
        "Latin",
        "America",
        "Europe",
        "Australia",
        "China",
        "South",
        "Native",
        "San",
        "Francisco",
        "Levi",
        "Strauss",
        "German",
        "Chinese",
        "Africa",
        "Klondike",
        "Canada",
      ],
      glossed: [
        "carpenter",
        "sawmill",
        "shining",
        "forty",
        "niners",
        "wagons",
        "continent",
        "deserts",
        "overnight",
        "surface",
        "miners",
        "mining",
        "pans",
        "gravel",
        "individual",
        "reliable",
        "fortunes",
        "extremely",
        "shovels",
        "merchants",
        "prospered",
        "immigrant",
        "cloth",
        "jeans",
        "peoples",
        "polluted",
        "violent",
        "dramatically",
        "discrimination",
        "environmental",
        "powerful",
        "jets",
        "hillsides",
        "downstream",
        "practice",
        "transformed",
        "rapidly",
        "profit",
        "opportunity",
        "tens",
      ],
      questions: [
        [
          ["Who often made the most reliable fortunes?", "谁往往最稳妥地发了财？"],
          ["People who sold goods and services to the miners", "向矿工出售商品和服务的人"],
          [
            ["Every miner who arrived", "每一个来到的矿工"],
            ["Sailors on the ships", "船上的水手"],
          ],
          [
            '"The people who made the most reliable fortunes were not miners but those who sold them goods and services."',
            "最稳妥地发了财的人不是矿工，而是向他们出售商品和服务的人。",
          ],
        ],
        [
          ["What happened to the Native American peoples of California?", "加利福尼亚的美洲原住民遭遇了什么？"],
          ["They lost their land, and their population fell dramatically", "他们失去土地，人口急剧减少"],
          [
            ["They became rich from gold", "他们靠黄金致富"],
            ["They moved to San Francisco", "他们搬到了旧金山"],
          ],
          ['"Miners took their land ... Their population fell dramatically."', "矿工夺走了他们的土地，他们的人口急剧减少。"],
        ],
        [
          ['What does the phrase "gold rush" mean today?', '如今"淘金热"一词是什么意思？'],
          ["Many people hurrying to profit from a new opportunity", "许多人争相从新机会中获利"],
          [
            ["A sudden fall in prices", "价格突然下跌"],
            ["A kind of race on horses", "一种赛马"],
          ],
          ['"Any situation in which many people hurry to profit from a new opportunity."', "指许多人争相从新机会中获利的任何情况。"],
        ],
      ],
    }),
  ],
};
