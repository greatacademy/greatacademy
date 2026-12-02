// The reading unit of the B2 theme Technology and the Future: the machines, networks and discoveries that shape modern life, and their risks.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-ai",
  "b2-words-innovation",
  "b2-words-cyber",
  "b2-words-space-future",
  "b2-words-transport-future",
  "b2-words-tech-in-society",
  "b2-words-prediction",
  "b2-words-making-things",
  "b2-words-networks",
  "b2-words-tech-ethics",
  "b2-words-transitions",
  "wish-and-if-only",
]);

/** readingTechnology is the reading unit of the theme Technology and the Future. */
export const readingTechnology: ReadingUnitDef = {
  id: "b2-reading-technology",
  title: t("Technology and the Future", "科技与未来"),
  passages: [
    passage({
      id: "b2-technology-will-robots-take-our-jobs",
      title: ["Will Robots Take Our Jobs?", "机器人会抢走我们的工作吗？"],
      body: `In the early nineteenth century, a group of English textile workers known as the Luddites broke into factories at night and destroyed the new machines that were replacing them. Their name is still used today for anyone who is afraid of new technology. Yet their fear was not wrong. The machines really did take their jobs, and many of them never found work as good again.

Two hundred years later, the same question is being asked about automation and artificial intelligence. Robots already assemble cars, pack goods in warehouses and clean floors. Software can now write simple reports, answer customers, translate documents and even help doctors read scans. Some experts predict that a large share of the jobs of today could be automated within a few decades.

History offers some hope. Again and again, technology has destroyed certain jobs while creating new ones that nobody could foresee. In 1900, about forty percent of American workers were farmers; today, the number is under two percent, yet most people are employed, in jobs such as internet designer or nurse that hardly anyone had heard of then. Machines also make goods cheaper, which leaves people with more money to spend on other things, and that spending creates work.

However, many experts argue that this time could be different. Earlier machines replaced the power of the body; the new ones are beginning to replace thinking. If computers can do much of the work of lawyers, accountants and programmers, it is not clear which new jobs will be left for people to do. Moreover, the transition can be hard even if the long-term result is positive. A factory worker of fifty who loses his job to a robot does not easily become a software engineer.

What can be done? Most plans focus on education and support. Governments could pay for courses during the whole career of each worker, not only at the start, and support workers while they move from one job to another. Some suggest a tax on robots, or a simple income paid to everyone.

Perhaps the most likely future is not paradise, and not catastrophe either. Some jobs will disappear, many will change, and new ones will emerge. Whether the transformation is fair will depend less on the machines themselves than on the decisions we make about how to share their benefits.`,
      grammar: ["wish-and-if-only"],
      names: ["English", "Luddites", "American"],
      glossed: ["warehouses", "scans", "paradise"],
      questions: [
        [
          ['Why does the writer say the fear of the Luddites was "not wrong"?', '作者为什么说卢德分子的担心"并没有错"？'],
          ["The machines really did take their jobs", "机器确实抢走了他们的工作"],
          [
            ["The machines often broke down at night", "机器经常在夜里出故障"],
            ["They were paid more after the machines came", "机器出现后他们的工资更高了"],
          ],
          [
            '"The machines really did take their jobs, and many of them never found work as good again."',
            "机器确实夺走了他们的工作，其中许多人再也没找到同样好的工作。",
          ],
        ],
        [
          ["What does the example of American farmers show?", "美国农民的例子说明了什么？"],
          ["Technology destroys some jobs but new ones appear", "科技消灭一些工作，但会出现新的工作"],
          [
            ["Most American workers are still farmers", "大多数美国工人仍是农民"],
            ["Robots have replaced every farmer", "机器人已经取代了所有农民"],
          ],
          [
            "Farmers fell from forty percent of workers to under two percent, yet most people are employed in jobs that hardly existed in 1900.",
            "农民在劳动者中的比例从百分之四十降到不足百分之二，但大多数人仍有工作，而这些工作在 1900 年几乎不存在。",
          ],
        ],
        [
          ["Why could this time be different, according to many experts?", "很多专家认为，这次为什么可能有所不同？"],
          ["The new machines are beginning to replace thinking", "新机器开始取代思考"],
          [
            ["The new machines are much more expensive", "新机器贵得多"],
            ["People no longer want to work in factories", "人们不再想在工厂工作"],
          ],
          [
            '"Earlier machines replaced the power of the body; the new ones are beginning to replace thinking."',
            "以前的机器取代的是体力，新的机器开始取代思考。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-car-that-drives-itself",
      title: ["The Car That Drives Itself", "自动驾驶的汽车"],
      body: `In several cities in the United States and China, it is now possible to call a taxi with no driver. The car arrives empty, opens its doors, and takes the passenger across the city while the wheel turns by itself. For the people who build such cars, this is the beginning of a revolution. For many others, it is still a slightly worrying experiment.

A self-driving car depends on several sophisticated technologies working together. Cameras and other sensors on the roof and sides of the car build a picture of the world around it many times a second. Careful maps tell it exactly where it is. Software that has learned from millions of kilometres of driving then decides what to do: when to stop, when to change lanes and how to respond to a child who runs into the road.

The arguments for such cars are strong. More than a million people die on the roads every year, and the great majority of accidents are caused by the mistakes of people: drivers who are tired, busy with something else, drunk or just driving too fast. A machine does not get tired or look at its phone. Self-driving cars could also give independence to people who cannot drive, such as the elderly or people who cannot see, and they could make ride-sharing so cheap that not as many families would need to own a car.

However, the obstacles are large. The software handles normal situations well, but roads are full of strange ones: a police officer controlling traffic by hand, a ball rolling across a street, snow that hides the lines on the road. Several accidents with self-driving cars, one of them fatal, have damaged public trust. And there are difficult questions of liability. If a car without a driver hits someone, who is responsible: the passenger, the company that made the car, or the engineers who wrote the software?

Most experts now believe that the transition will be slower than was predicted ten years ago. The first areas to change will probably be those that are easiest to control, such as vehicles carrying goods on highways, buses on fixed routes and taxis in cities with good weather. Many of us may wish we could sleep on the way to work, but for now, most drivers will have to keep their hands on the wheel.`,
      grammar: ["wish-and-if-only"],
      names: ["United", "States", "China"],
      questions: [
        [
          ["How does a self-driving car build a picture of the world around it?", "自动驾驶汽车怎样构建周围世界的图像？"],
          ["With cameras and other sensors", "用摄像头和其他传感器"],
          [
            ["With the help of a driver in another city", "借助另一个城市的司机"],
            ["By asking the passenger where to go", "通过询问乘客要去哪里"],
          ],
          [
            '"Cameras and other sensors on the roof and sides of the car build a picture of the world around it many times a second."',
            "车顶和车身两侧的摄像头、雷达和其他传感器每秒多次构建周围世界的图像。",
          ],
        ],
        [
          ["What is the strongest argument for self-driving cars?", "支持自动驾驶汽车最有力的论点是什么？"],
          ["Most accidents are caused by human mistakes", "大多数事故是人为失误造成的"],
          [
            ["They are cheaper to build than normal cars", "它们的制造成本比普通汽车低"],
            ["They can drive faster than human drivers", "它们比人类司机开得更快"],
          ],
          [
            '"The great majority of accidents are caused by the mistakes of people", and a machine does not get tired or look at its phone.',
            "绝大多数事故由人为失误造成，而机器不会疲劳，也不会看手机。",
          ],
        ],
        [
          ["Where will self-driving vehicles probably come first?", "自动驾驶车辆可能会最先出现在哪里？"],
          ["In situations that are easiest to control, such as highways", "在最容易控制的场景，比如高速公路上"],
          [
            ["In cities with a lot of snow", "在多雪的城市"],
            ["On small roads in the countryside", "在乡村小路上"],
          ],
          [
            '"The first areas to change will probably be those that are easiest to control, such as vehicles carrying goods on highways, buses on fixed routes and taxis in cities with good weather."',
            "最先改变的可能是最容易控制的领域，比如高速公路上的卡车、固定线路的公交车和天气好的城市里的出租车。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-living-on-mars",
      title: ["Living on Mars", "在火星上生活"],
      body: `For more than a century, writers have imagined people living on Mars. Today, several governments and private companies say that it could really happen within a few decades. One company has even said it hopes to send the first people there within ten or fifteen years. But what would it actually be like to live on the red planet?

The first problem is getting there. Depending on the position of the planets, the journey takes between six and nine months. During that time, the people on board would live in a small space, weightless, far from any help. Radiation from the sun and from space is a serious risk, and long times without gravity make the bones and the heart weaker.

Mars itself is not a friendly place. The air is very thin and is made mostly of carbon dioxide, so nobody could breathe it. The average temperature is about sixty degrees below zero, and huge storms can hide the whole planet for weeks. There is water, but mostly as ice under the ground. Everyone would have to live inside closed homes and wear special clothes every time they went outside.

Engineers are working on answers. Instead of carrying everything from Earth, settlers would have to use what they find on Mars. Ice could be melted for drinking water and split into hydrogen and oxygen, for breathing and for rocket fuel. Plants could be grown in special glass houses, using earth from the planet once it has been cleaned. Some designs suggest building homes under the ground, or putting thick layers of rock over them, to protect people from radiation.

Even so, the challenges are not only about technology. Living for years with a small group of people, far from family and friends, with messages to Earth taking up to twenty minutes each way, would test anyone. Scientists study volunteers who spend months together in isolated places, such as stations in Antarctica, to learn how to prepare future teams.

Is it worth it? Those in favour argue that becoming a species of two planets would protect us from a catastrophe on Earth, and that trying would drive innovation, as the journeys to the Moon did. Others reply that the money would be better spent solving problems on our own planet. For now, Mars is still, as it has always been, a place we can only dream about.`,
      grammar: ["wish-and-if-only"],
      names: ["Mars", "Earth", "Antarctica", "Moon"],
      glossed: ["dioxide", "radiation", "settlers"],
      questions: [
        [
          ["What problem does the long journey to Mars cause for the body?", "去火星的漫长旅程会给身体带来什么问题？"],
          ["Without gravity, bones and the heart become weaker", "没有重力，骨骼和心脏会变弱"],
          [
            ["The people on board would eat too much", "飞船上的人会吃得太多"],
            ["The air in the spaceship is too thin", "飞船里的空气太稀薄"],
          ],
          [
            '"Long times without gravity make the bones and the heart weaker", and radiation is a serious risk.',
            "长期没有重力会使骨骼和心脏变弱，辐射也是严重的危险。",
          ],
        ],
        [
          ["How could people living on Mars get water and oxygen?", "在火星上生活的人怎样获得水和氧气？"],
          ["From the ice under the ground", "从地下的冰中获得"],
          [
            ["From the thin air of the planet", "从火星稀薄的空气中获得"],
            ["By bringing all of it from Earth", "全部从地球带去"],
          ],
          [
            '"Ice could be melted for drinking water and split into hydrogen and oxygen, for breathing and for rocket fuel."',
            "冰可以融化成饮用水，还可以分解成氢和氧，用于呼吸和火箭燃料。",
          ],
        ],
        [
          ["Why do psychologists study volunteers in places such as Antarctica?", "心理学家为什么研究在南极等地的志愿者？"],
          ["To learn how to prepare future teams for isolation", "为了学习如何让未来的乘组为与世隔绝做好准备"],
          [
            ["To test new space suits in the cold", "为了在寒冷中测试新的宇航服"],
            ["To find ice that is similar to the ice on Mars", "为了寻找与火星上相似的冰"],
          ],
          [
            'They study volunteers in isolated places "to learn how to prepare future teams" for years with a small group, far from home.',
            "他们研究在偏远地方生活的志愿者，以了解如何让未来的乘组适应多年与一小群人远离家乡的生活。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-hack-that-shut-a-city-down",
      title: ["The Hack That Shut a City Down", "让一座城市瘫痪的黑客攻击"],
      body: `One Thursday morning, employees of the council of a small city arrived at work and found that their computers would not start. Instead, each screen showed the same message: the files of the council had been encrypted, and they would be unlocked only if the city paid a lot of digital money within three days.

The city had been hit by ransomware, a kind of malware that keeps the data of its victims closed until they pay. Within hours, almost every service had stopped. Residents could not pay their bills or get documents. The police had to write reports by hand. The computers that managed the water supply kept working, but only because they had not been connected to the rest of the network.

Experts later discovered how the hack had begun. Several weeks earlier, an employee had received an email that seemed to come from a colleague, asking her to open a document. It was phishing. The document installed a small program that gave the hackers access to the network. For weeks, they explored it quietly, found the most important servers and deleted the backups, before finally encrypting everything at once.

The council had a terrible dilemma. Paying would probably have been cheaper and faster, but there was no guarantee that the hackers would keep their promise, and paying would encourage more hacks. The council refused. It took almost four months and a fortune to build its computer network again, far more than the hackers had asked for.

Hacks like this have become common, and hospitals, schools and small companies are common targets, because they often have outdated software and little money for cybersecurity. Experts say that most hacks could be prevented with simple measures: updating software regularly, using a second password to authenticate when signing in, keeping backups offline, and teaching staff to recognise strange emails.

After the hack, the city did all of these things. "We wish we had done it earlier," one manager admitted. "If only we had spent a small part of what this cost us on protecting ourselves, nothing would have happened." The phishing email, the experts found, had been opened by less than one in twenty employees. It only takes one.`,
      grammar: ["wish-and-if-only"],
      glossed: ["ransomware", "unlocked"],
      questions: [
        [
          ["Why did the computers for the water supply keep working?", "为什么供水系统的电脑仍在正常运行？"],
          ["They were not connected to the rest of the network", "它们没有与网络的其他部分相连"],
          [
            ["The hackers decided to leave them alone", "黑客决定放过它们"],
            ["The city paid the attackers for it", "市政府为此向攻击者付了钱"],
          ],
          [
            'They kept working "only because they had not been connected to the rest of the network."',
            "它之所以还能运行，只是因为它和网络的其他部分是分开的。",
          ],
        ],
        [
          ["How did the attackers get into the network?", "攻击者是怎样进入网络的？"],
          ["Through a document in an email that seemed to come from a colleague", "通过一封看似来自同事的邮件中的文件"],
          [
            ["By breaking into the council offices at night", "夜里闯入市政府办公室"],
            ["By buying a password from an employee", "从一名员工那里买到了密码"],
          ],
          [
            'An employee received a phishing email "that seemed to come from a colleague"; the document installed a program that gave the hackers access.',
            "一名员工收到一封看似来自同事的钓鱼邮件，文件安装了让黑客进入网络的程序。",
          ],
        ],
        [
          ["Why did the council refuse to pay?", "市政府为什么拒绝付钱？"],
          ["There was no guarantee, and paying would encourage more hacks", "没有任何保证，而且付钱会招来更多攻击"],
          [
            ["Paying would have been more expensive than rebuilding", "付钱会比重建系统更贵"],
            ["The police had already caught the hackers", "警察已经抓住了黑客"],
          ],
          [
            'There was "no guarantee that the hackers would keep their promise, and paying would encourage more hacks." Building the network again in fact cost more.',
            "没有保证黑客会守信，而且付钱会招来更多攻击；实际上重建花的钱更多。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-when-an-algorithm-is-wrong",
      title: ["Who Is Responsible When an Algorithm Is Wrong?", "算法出错时谁来负责？"],
      body: `In 2020, the government of a European country used an algorithm to help decide which families might be cheating on child benefits. The idea was efficient: the computer would look at the data of every family and flag those that seemed most at risk, so that the staff could check them. In practice, it was a disaster. Thousands of families who had done nothing wrong were told that they had cheated and ordered to pay back large amounts of money. Some lost their homes; marriages broke up. Later, experts found that the algorithm had seen families with a second nationality as a higher risk.

The scandal brought down the government, but it also raised a question that is becoming more important every year. Algorithms now help to decide who gets a loan, who is invited to a job interview, which patients receive care first and, in some countries, who may leave prison early. When such an algorithm makes a mistake, who is accountable?

The answer is more difficult than it seems. The engineers who built the algorithm may say that they followed the specification they were given. The staff who used it may say that they trusted the computer. The company that sold it may say that its software was used in the wrong way. Meanwhile, the algorithm itself cannot be blamed, and it often cannot even explain its decisions, because it learned its rules from millions of examples in ways that even its designers do not completely understand.

There is another problem. Algorithms learn from data about the past, and the past is full of unfairness. If a company has mostly employed men for jobs in technology in the past, an algorithm that learns from its records may decide that men are better candidates, and repeat the past. The result can be discriminatory even if nobody meant it.

Several governments are now trying to regulate the use of algorithms in important decisions. The plans would require companies to test their algorithms for bias, to keep records of how decisions were made, and to allow people to ask for an explanation and for a review by a real person. Many experts insist that there should always be oversight by people in decisions that really affect the lives of others.

The most important lesson may be simple. An algorithm is a tool, and like any tool, it reflects the decisions of the people who use it. Responsibility cannot be given to a machine.`,
      grammar: ["wish-and-if-only"],
      names: ["European"],
      glossed: ["flag", "scandal", "unfairness"],
      questions: [
        [
          ["What went wrong with the algorithm for child benefits?", "儿童福利算法出了什么问题？"],
          ["Thousands of innocent families were told that they had cheated", "成千上万的家庭被错误地指控欺诈"],
          [
            ["It paid too much money to every family", "它给每个家庭付了太多钱"],
            ["It could not find any families at risk", "它找不出任何有风险的家庭"],
          ],
          [
            '"Thousands of families who had done nothing wrong were told that they had cheated and ordered to pay back large amounts of money."',
            "成千上万的家庭被错误地指控欺诈，并被勒令退还大笔钱款。",
          ],
        ],
        [
          ["Why is it hard to say who is accountable?", "为什么很难说清谁该负责？"],
          ["Each person involved can blame someone else", "每个相关的人都可以把责任推给别人"],
          [
            ["Nobody knows which company built the algorithm", "没人知道算法是哪家公司开发的"],
            ["The law says that machines are responsible", "法律规定机器要负责"],
          ],
          [
            "The engineers point to the specification, the staff to the computer, and the company to the way its software was used.",
            "工程师说按规格办事，官员说信任电脑，公司说软件被错误使用。",
          ],
        ],
        [
          ["How can an algorithm become discriminatory?", "算法怎样会变得带有歧视？"],
          ["It learns from data about an unfair past", "它从反映不公平过去的数据中学习"],
          [
            ["Its designers always want it to be unfair", "设计者总是希望它不公平"],
            ["It refuses to look at any data", "它拒绝查看任何数据"],
          ],
          [
            '"Algorithms learn from data about the past, and the past is full of unfairness", so they can repeat the past even if nobody meant it.',
            "算法从过去的数据中学习，而过去充满不公平，所以即使无人有意，它们也会延续旧的模式。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-predictions-that-came-true",
      title: ["Predictions That Came True, and Some That Didn't", "成真的预言，以及落空的预言"],
      body: `In 1900, an American engineer called John Watkins wrote an article about what life would be like a hundred years later. Some of his predictions were very accurate. He foresaw that people would see pictures from the other side of the world "as if they were there", that photos would be sent across great distances in color, and that people would talk to each other by wireless telephone across continents. In a way, he anticipated television, the internet and the smartphone.

Other predictions were less lucky. He believed that three letters would disappear from the English language because they were not needed, that mosquitoes and flies would be nearly extinct, and that there would be no wild animals outside zoos. Nobody, in his future, would walk very far, because moving walkways would carry them everywhere.

His mixed record is normal. Experts have often been right about the direction of technology but wrong about the small parts and about when things would happen. Seventy years ago, many predicted that by the year 2000 people would travel in flying cars, take holidays on the Moon and live in automated homes run by robots. Few anticipated that the most important change would be a small computer in every pocket.

Some predictions failed in the opposite direction. In 1943, the head of a large computer company is said to have estimated that there was a world market for "maybe five computers". About thirty years ago, a famous expert on the economy suggested that the internet would have no more effect on the economy than the fax machine. Neither of them understood how quickly a new technology can spread once it becomes cheap and useful.

Why is forecasting so hard? One reason is that the future depends not only on what is feasible, but on what people want and are ready to pay for. Flying cars have been possible for decades; they are just too expensive, noisy and dangerous to become common. Another reason is that technologies come together in unexpected ways. The inventors of the telephone and the computer could not have foreseen the smartphone.

The lesson, perhaps, is to doubt every confident prediction a little, even those we read today. As one scientist said as a joke, it is very difficult to make predictions, especially about the future.`,
      grammar: ["wish-and-if-only"],
      names: ["American", "John", "Watkins", "English", "Moon"],
      glossed: ["mosquitoes", "walkways", "fax", "forecasting"],
      questions: [
        [
          ["Which of Watkins's predictions came true?", "沃特金斯的哪一个预言成真了？"],
          ["People would talk by wireless telephone across continents", "人们会用无线电话跨洲通话"],
          [
            ["There would be no wild animals outside zoos", "除了动物园就不会有野生动物"],
            ["Three letters would disappear from English", "英语中会有三个字母消失"],
          ],
          [
            'He foresaw "that people would talk to each other by wireless telephone across continents", which anticipated the smartphone.',
            "他预见了人们会用无线电话跨洲交谈，这预示了手机的出现。",
          ],
        ],
        [
          ["What does the writer say about the record of experts?", "作者怎样评价专家们的预测记录？"],
          ["They were often right about the direction but wrong about the details", "他们常常预测对了方向，却弄错了细节"],
          [
            ["They were almost always completely right", "他们几乎总是完全正确"],
            ["They never predicted anything correctly", "他们从来没有预测对过任何事"],
          ],
          [
            '"Experts have often been right about the direction of technology but wrong about the small parts and about when things would happen."',
            "专家常常对科技的方向判断正确，但在细节和时间上出错。",
          ],
        ],
        [
          ["Why have flying cars not become common?", "飞行汽车为什么没有普及？"],
          ["They are too expensive, noisy and dangerous", "它们太贵、太吵、太危险"],
          [
            ["Nobody has been able to build one", "没有人能造出来"],
            ["The law has banned them everywhere", "法律在所有地方都禁止它们"],
          ],
          [
            '"Flying cars have been possible for decades; they are just too expensive, noisy and dangerous to become common."',
            "飞行汽车几十年前就能造出来了，只是太贵、太吵、太危险，无法普及。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-building-a-better-battery",
      title: ["Building a Better Battery", "打造更好的电池"],
      body: `Almost every device we carry depends on a battery. So, increasingly, do our cars, our buses and the electricity grid itself. Solar energy produces nothing at night and wind turbines stop when the wind drops, so if the world is to give up fossil fuels, it needs cheap and safe ways to store huge amounts of energy. The battery has quietly become one of the most important technologies of the century.

Most batteries today use lithium. The lithium-ion battery, developed about fifty years ago and first sold in 1991, transformed our devices: it is light, holds a lot of energy and can be charged hundreds of times. Its inventors received the Nobel Prize in 2019. Since then, the cost of such batteries has fallen by about ninety percent, which is the main reason why electric cars have become affordable.

Yet lithium-ion batteries have serious drawbacks. The materials they need, such as lithium and cobalt, are dug out of the ground in only a few countries, sometimes in terrible conditions for the workers and the environment. The batteries slowly lose capacity as they age. They can also catch fire if they are damaged, and such fires are very hard to put out.

Engineers around the world are therefore working on other designs. One promising design replaces the liquid inside the battery with a solid material, which could make batteries safer and allow them to hold much more energy. Another uses sodium, which can be made from ordinary salt and is far cheaper and easier to find than lithium, albeit heavier. For the grid, where weight does not matter, some companies are building enormous batteries that use iron, water and air.

Turning a laboratory breakthrough into a commercial product is very difficult. A battery that works well in a test may fail when it is produced by the million, or cost too much to make. Many promising startups have failed at this stage. Each new design must be refined over years, and the factories to produce it can cost billions.

Recycling is part of the answer too. Old batteries have valuable metals in them, and new methods can recover most of them. In the future, the lithium in your phone may come from the battery of a car that was driven twenty years earlier. The better battery, in the end, may not be a single invention but many small improvements, added together.`,
      grammar: ["wish-and-if-only"],
      names: ["Nobel"],
      glossed: ["lithium", "lithium-ion", "cobalt", "sodium", "capacity", "drawbacks"],
      questions: [
        [
          ["Why have electric cars become affordable?", "电动汽车为什么变得买得起了？"],
          ["The cost of lithium-ion batteries has fallen by about ninety percent", "锂离子电池的成本下降了约百分之九十"],
          [
            ["Governments now pay for every electric car", "政府现在为每辆电动车买单"],
            ["Electric cars no longer need batteries", "电动车不再需要电池"],
          ],
          [
            '"The cost of such batteries has fallen by about ninety percent, which is the main reason why electric cars have become affordable."',
            "这类电池的成本下降了约九成，这是电动车变得买得起的主要原因。",
          ],
        ],
        [
          ["What is one advantage of sodium batteries?", "钠电池的一个优点是什么？"],
          ["Sodium is cheaper and easier to find than lithium", "钠比锂更便宜、更容易获得"],
          [
            ["Sodium batteries are lighter than lithium ones", "钠电池比锂电池更轻"],
            ["Sodium batteries never lose capacity", "钠电池永远不会损失容量"],
          ],
          [
            'Sodium "can be made from ordinary salt and is far cheaper and easier to find than lithium, albeit heavier."',
            "钠可以从普通食盐中提取，比锂便宜得多、来源广泛得多，只是更重。",
          ],
        ],
        [
          ["Why do many battery startups fail?", "为什么许多电池初创公司会失败？"],
          ["Turning a laboratory success into a product is very hard", "把实验室成果变成产品非常困难"],
          [
            ["Nobody wants to buy new batteries", "没有人想买新电池"],
            ["Recycling has made new batteries unnecessary", "回收让新电池变得没有必要"],
          ],
          [
            '"Turning a laboratory breakthrough into a commercial product is very difficult": a design may fail in production or cost too much.',
            "把实验室突破变成商业产品极其困难：设计可能在量产时失败，或者成本太高。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-a-day-without-the-network",
      title: ["A Day Without the Network", "没有网络的一天"],
      body: `It began, as these things often do, with a small mistake. Early one morning, an engineer at a large telecommunications company installed a routine update to the software of its network. The update had an error in it. Within minutes, millions of customers lost their phone and broadband connection, and they stayed without it for most of the day.

At first, people assumed it was a problem with their own phone. They switched it off and on again, then walked to the window, holding it in the air. Gradually, they realized that something much bigger had happened. Without connectivity, a shocking number of ordinary things stopped working. Shops that accepted only card payments had to close or ask customers for cash, which few of them carried. Some people could not use public transport, because their tickets were on their phones. Taxi drivers could not find their passengers. Hospitals switched to paper. Worst of all, in some areas, people could not call the emergency services.

The outage revealed how dependent modern life has become on a few networks. Many of the services we rely on every day were designed to be convenient, not to keep working when something goes wrong. When everything is connected, a single problem can spread through all of them at once.

Yet for some people, the day was not completely bad. Reporters who went into the streets found families eating breakfast without screens, colleagues talking instead of sending messages, and strangers asking each other for directions, the time and the news. One woman said it was the first time in years that she had read a book on the train. "I wish it happened more often," a teenager admitted, "but only for a few hours."

When the network came back in the evening, the company apologized and promised to pay its customers back. Governments asked for a report, and experts urged companies and public services to plan for such problems: to keep a backup network, to accept cash, and to make sure that emergency calls could always get through.

For most people, life returned to normal by the next morning. But many said they now keep a little cash in their wallet, a paper map in the car and a written list of important phone numbers at home, just to be safe if the network disappears again.`,
      grammar: ["wish-and-if-only"],
      glossed: ["outage"],
      questions: [
        [
          ["What caused the failure of the network?", "网络故障是什么原因造成的？"],
          ["An error in a software update", "软件更新中的一个错误"],
          [
            ["A storm that damaged the antennas", "一场损坏了天线的风暴"],
            ["An attack by criminals", "罪犯发动的攻击"],
          ],
          [
            'An engineer "installed a routine update to the software of its network. The update had an error in it."',
            "一名工程师给网络软件安装了例行更新，而这个更新里有一个错误。",
          ],
        ],
        [
          ["Why did some shops have to close?", "为什么有些商店不得不关门？"],
          ["They accepted only card payments", "它们只接受刷卡付款"],
          [
            ["Their workers could not get to work", "他们的员工没法上班"],
            ["The electricity had been cut off", "电力被切断了"],
          ],
          [
            '"Shops that accepted only card payments had to close or ask customers for cash, which few of them carried."',
            "只收卡的商店只好关门，或者让顾客付现金，而很少有人带现金。",
          ],
        ],
        [
          ["What did the outage reveal, according to the passage?", "根据文章，这次故障揭示了什么？"],
          ["How dependent modern life is on a few networks", "现代生活多么依赖少数几个网络"],
          [
            ["That paper is better than computers", "纸比电脑更好"],
            ["That most people dislike their phones", "大多数人不喜欢自己的手机"],
          ],
          [
            '"The outage revealed how dependent modern life has become on a few networks."',
            "这次故障揭示了现代生活已经多么依赖少数几个网络。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-cables-under-the-sea",
      title: ["The Internet Under the Sea", "海底的互联网"],
      body: `When you send a message to a friend on another continent, it is tempting to imagine it flying through space by satellite. In reality, about ninety-nine percent of international data travels through cables lying on the floor of the ocean. More than five hundred of these cables, with a total length of over a million kilometres, connect every continent where people live. Without them, the global internet as we know it would simply stop working.

The idea is not new. The first telegraph cable across the Atlantic was completed in 1858, allowing Queen Victoria to send a message to the American president. It took sixteen hours to transmit her ninety-eight words, and the cable failed within a month. Modern cables are rather more capable. Inside each one, a few pairs of glass fibres, each thinner than a human hair, carry pulses of light that can transmit hundreds of terabits per second, enough to stream millions of films at once.

Laying a cable is a remarkable engineering operation. Special ships carry thousands of kilometres of cable coiled in enormous tanks and release it slowly as they cross the ocean, sometimes for months. In deep water, the cable is no thicker than a garden hose and simply rests on the seabed. Near the coast, where it is more vulnerable, it is strongly armoured and buried in a trench.

Despite these precautions, cables are damaged more often than you might think, roughly two hundred times a year. The most common culprits are not sharks, despite a few famous videos, but boats dragging nets to catch fish and ships dropping anchors. Earthquakes and landslides under the sea can also cause damage. In 2006, an earthquake near Taiwan broke several cables at once, cutting internet access across much of East Asia for weeks. Repair ships must find the break, lift the cable to the surface and join the fibres together by hand.

The cables have also become a matter of international politics. Because they carry so much sensitive information, governments worry about espionage and sabotage, and several countries have accused others of damaging cables in their seas. At the same time, the owners have changed. Whereas cables were once built mainly by groups of telephone companies, many new ones are now financed by a small number of large technology firms, which need enormous capacity to connect their data centres.

These cables are among the most important and least visible pieces of infrastructure in the modern world. Every video call, online payment and search depends on them, quietly lying in the dark at the bottom of the sea.`,
      names: ["Atlantic", "Queen", "Victoria", "American", "Taiwan", "East", "Asia"],
      glossed: [
        "telegraph",
        "fibres",
        "pulses",
        "terabits",
        "coiled",
        "hose",
        "seabed",
        "armoured",
        "trench",
        "culprits",
        "anchors",
        "espionage",
        "sabotage",
      ],
      questions: [
        [
          ["How does most international data travel?", "大部分国际数据是怎样传输的？"],
          ["Through cables on the ocean floor", "通过海底的电缆"],
          [
            ["Through satellites in space", "通过太空中的卫星"],
            ["Through radio towers on islands", "通过岛上的无线电塔"],
          ],
          [
            '"About ninety-nine percent of international data travels through cables lying on the floor of the ocean."',
            "大约百分之九十九的国际数据通过海底电缆传输。",
          ],
        ],
        [
          ["What most often damages undersea cables?", "海底电缆最常因什么受损？"],
          ["Fishing nets and ship anchors", "渔网和船锚"],
          [
            ["Sharks biting them", "鲨鱼咬"],
            ["Very cold water", "冰冷的海水"],
          ],
          [
            '"The most common culprits are not sharks ... but boats dragging nets to catch fish and ships dropping anchors."',
            '最常见的"罪魁"不是鲨鱼，而是拖网的渔船和抛锚的船只。',
          ],
        ],
        [
          ["How has the ownership of cables changed?", "海底电缆的所有权发生了什么变化？"],
          ["Large technology firms now finance many new cables", "大型科技公司现在为许多新电缆出资"],
          [
            ["Governments now own all the cables", "政府现在拥有全部电缆"],
            ["Fishing companies have bought them", "渔业公司买下了它们"],
          ],
          ['"Many new ones are now financed by a small number of large technology firms."', "许多新电缆现在由少数几家大型科技公司出资。"],
        ],
      ],
    }),
    passage({
      id: "b2-technology-how-a-search-engine-works",
      title: ["How a Search Engine Finds an Answer", "搜索引擎怎样找到答案"],
      body: `You type a few words into a search box, press enter, and in less than half a second you are offered a list of pages that are usually very relevant. Behind this apparently simple act lies one of the most sophisticated engineering systems ever built. Understanding how it works can also help you use it better.

A search engine does not search the whole internet when you ask a question. That would take far too long. Instead, it works in advance. Automated programs called crawlers visit billions of pages again and again, following links from one page to the next, and download what they find. The information is then organised into an enormous list, similar to the list of words at the back of a book, which records which words appear on which pages, along with many other details. When you search, the engine looks up your words in this list rather than on the live internet.

The harder problem is ranking: deciding which of the millions of pages that fit to show first. Early search engines relied mainly on how often a word appeared on a page, which was easy to manipulate. The breakthrough of Google in 1998 was an algorithm called PageRank, which treated a link from one page to another as a kind of vote. A page with links from many important pages was probably important itself. Today, ranking systems consider hundreds of signals, including how recent a page is, whether it loads quickly on phones, where you are and what similar people clicked on in the past. Increasingly, they also use machine learning to interpret the meaning of a question, not just its words, so that a search for "how tall is the wife of the president" can find the right answer even if no page contains those same words.

This power raises important questions. Because most people never look beyond the first few results, search engines have enormous influence over what information people see. Businesses spend billions on "search engine optimisation", trying to push their pages higher, and the top results are often advertisements, clearly shown as such but easy to miss. Results can also differ between people, based on location and history, which means that two people asking the same question may receive different answers.

A few habits can help you search better. Use specific words, check who has published a page before trusting it, look beyond the first result and remember that the order of results reflects the guess of an algorithm, not a decision about truth.`,
      names: ["Google", "PageRank"],
      glossed: ["crawlers", "algorithm", "optimisation"],
      questions: [
        [
          ["What does a search engine search when you type a question?", "你输入问题时，搜索引擎搜索的是什么？"],
          ["A list it has built in advance", "它事先建好的索引"],
          [
            ["Every page on the live internet", "实时互联网上的每个页面"],
            ["Only the pages you visited before", "只有你以前访问过的页面"],
          ],
          [
            '"When you search, the engine looks up your words in this list rather than on the live internet."',
            "搜索时，引擎在这个索引里查找你的词，而不是在实时网络上查找。",
          ],
        ],
        [
          ["How did PageRank treat links between pages?", "PageRank 怎样看待网页之间的链接？"],
          ["As a kind of vote for the page", "当作对网页的一种投票"],
          [
            ["As a sign that the page was an advertisement", "当作网页是广告的标志"],
            ["As something to be ignored", "当作可以忽略的东西"],
          ],
          [
            '"PageRank ... treated a link from one page to another as a kind of vote."',
            "PageRank 把一个网页指向另一个网页的链接看作一种投票。",
          ],
        ],
        [
          ["What does the writer remind us about the order of results?", "作者提醒我们搜索结果的顺序意味着什么？"],
          ["It is the guess of an algorithm, not a decision about truth", "它是算法的猜测，不是对真相的判断"],
          [
            ["It always shows the most truthful page first", "它总是把最真实的页面放在最前面"],
            ["It is the same for every user", "它对每个用户都一样"],
          ],
          [
            '"Remember that the order of results reflects the guess of an algorithm, not a decision about truth."',
            "记住，结果的顺序反映的是算法的猜测，而不是对真相的判断。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-printing-in-three-dimensions",
      title: ["Printing Things in Three Dimensions", "三维打印"],
      body: `Imagine a printer that, instead of printing words on paper, builds a solid object layer by layer: a cup, a toy, a new part for a washing machine or even a bone for a human body. This is 3D printing, also known as additive manufacturing, and over the past few decades it has moved from a laboratory curiosity to a technology used in factories, hospitals and homes.

Traditional manufacturing usually works by removing material, cutting or drilling a shape out of a larger block, or by pouring liquid into a mould. 3D printing works the other way round. A computer file describes the object as a series of very thin horizontal slices. The printer then creates the object one slice at a time, usually by melting plastic and pushing it through a fine nozzle, or by using a laser to make liquid resin hard or to melt tiny pieces of metal together. Because each layer can have a different shape, 3D printers can produce complex forms, such as hollow structures with internal channels, that would be impossible or extremely expensive to make in other ways.

This freedom has made the technology especially valuable where objects must be customised. In medicine, surgeons use models of the heart or skull of a patient, made by 3D printing, to plan difficult operations. Dentists print crowns and braces designed for an individual mouth. Hearing aids are now largely produced by 3D printing, because every ear canal has a different shape. Researchers are trying to print living cells to create skin and, one day perhaps, whole organs, although that goal remains distant.

In industry, companies that build planes print light metal parts that save fuel, and car companies use printers to produce prototypes quickly before committing to expensive tools for mass production. Spare parts can be printed on demand, rather than kept in warehouses for years.

Early enthusiasts predicted that every home would soon have a 3D printer, and that people would print most of their possessions instead of buying them. This has not happened. Home printers are slow, the objects they produce are often of limited quality, and most people have little need to design their own objects. The technology has instead become one more tool among many, best for small numbers of complex or personalised items rather than for large numbers of simple ones.

There are also concerns. Printed guns, which can be made without serial numbers, have worried police in several countries, and printing plastic objects creates its own waste. Yet the ability to turn a digital design into a physical object almost anywhere is likely to keep changing how, and where, things are made.`,
      glossed: [
        "3D",
        "d",
        "aids",
        "additive",
        "mould",
        "horizontal",
        "nozzle",
        "laser",
        "resin",
        "fuse",
        "hollow",
        "customised",
        "skull",
        "crowns",
        "braces",
        "canal",
        "prototypes",
        "warehouses",
        "depositing",
        "enthusiasts",
        "personalised",
        "serial",
      ],
      questions: [
        [
          ["How does 3D printing differ from traditional manufacturing?", "3D 打印和传统制造有什么不同？"],
          ["It adds material layer by layer instead of removing it", "它一层层添加材料，而不是去除材料"],
          [
            ["It always uses metal instead of plastic", "它总是用金属而不用塑料"],
            ["It works only with very large objects", "它只能制造很大的物体"],
          ],
          [
            '"Traditional manufacturing usually works by removing material ... 3D printing works the other way round."',
            "传统制造通常靠去除材料，3D 打印正好相反。",
          ],
        ],
        [
          ["Why are hearing aids largely made by 3D printing?", "为什么助听器大多用 3D 打印制造？"],
          ["Every ear canal has a different shape", "每个人的耳道形状都不同"],
          [
            ["They are too small for people to make", "它们太小，人做不了"],
            ["Plastic is the only possible material", "塑料是唯一可用的材料"],
          ],
          [
            '"Hearing aids are now largely produced by 3D printing, because every ear canal has a different shape."',
            "助听器现在大多用 3D 打印生产，因为每个人的耳道形状都不同。",
          ],
        ],
        [
          ["Why did home 3D printers not become common?", "家用 3D 打印机为什么没有普及？"],
          ["They are slow, the quality is limited and most people do not need them", "它们速度慢、质量有限，大多数人也不需要"],
          [
            ["They were banned in most countries", "大多数国家禁止使用"],
            ["They can only print guns", "它们只能打印枪支"],
          ],
          [
            '"Home printers are slow, the objects they produce are often of limited quality, and most people have little need to design their own objects."',
            "家用打印机速度慢，打印出的东西质量往往有限，大多数人也很少需要自己设计物品。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-how-your-phone-knows-where-you-are",
      title: ["How your phone knows where you are", "手机怎样知道你在哪里"],
      body: `When you open a map on your phone, a small blue spot shows your position, often to within a few metres. It seems almost like magic, but it depends on a system of satellites orbiting about twenty thousand kilometres above the Earth, on extremely accurate clocks, and even on the theory of relativity developed by Einstein.

The best known of these systems is GPS, the Global Positioning System, developed by the United States military and working in full since 1995. Others include GLONASS from Russia, Galileo from Europe and BeiDou from China, which completed its global network in 2020.

The basic principle is simple. Each satellite carries an atomic clock and keeps sending out a signal that says, in effect, "I am satellite number twelve, this is my precise position, and this is the precise time." The signal travels at the speed of light. Your phone receives the signal a moment later and works out how long it took to arrive. Multiplying that time by the speed of light gives the distance to the satellite. With distances to at least four satellites, the phone can calculate its position in three dimensions.

Time is everything. Light travels about thirty centimetres in a billionth of a second, so an error in time of just one millionth of a second would put your position off by three hundred metres. This is where Einstein comes in. Because the satellites move fast and are further from the gravity of the Earth, their clocks run at a slightly different speed from clocks on the ground: about thirty-eight millionths of a second faster each day. If engineers did not correct for this, errors would grow by around ten kilometres a day.

Satellites are not the only source of information. In cities, tall office towers can block or reflect signals, making positions less reliable. Phones therefore also use nearby wifi networks and mobile phone towers, whose locations are known, and sensors inside the phone that measure movement and direction.

Satellite positioning is now built into modern life in ways most people never notice. Farmers use it to guide tractors, ships and planes use it to navigate, and banks and phone networks rely on the precise time signals to coordinate their systems. This dependence also creates risks. Satellite signals are weak and can be jammed or replaced by false ones, and there have been many reports of interference affecting ships and planes in recent years. For this reason, engineers are working on backup systems, so that a world that relies on knowing exactly where and when it is never loses its way.`,
      names: [
        "Einstein",
        "GPS",
        "Global",
        "Positioning",
        "System",
        "United",
        "States",
        "Russia",
        "GLONASS",
        "Europe",
        "Galileo",
        "China",
        "BeiDou",
      ],
      glossed: [
        "multiplying",
        "billionth",
        "millionth",
        "millionths",
        "satellites",
        "satellite",
        "orbiting",
        "relativity",
        "atomic",
        "gravity",
        "wifi",
        "sensors",
        "tractors",
        "navigate",
        "coordinate",
        "jammed",
        "interference",
      ],
      questions: [
        [
          ["How does a phone work out its distance to a satellite?", "手机怎样算出它到卫星的距离？"],
          ["It multiplies the time the signal took by the speed of light", "用信号传输的时间乘以光速"],
          [
            ["It measures how strong the signal is", "它测量信号有多强"],
            ["It asks the nearest phone tower", "它询问最近的基站"],
          ],
          [
            '"Multiplying that time by the speed of light gives the distance to the satellite."',
            "用这段时间乘以光速，就得到到卫星的距离。",
          ],
        ],
        [
          ["Why must engineers correct the satellite clocks?", "工程师为什么必须校正卫星上的时钟？"],
          ["They run at a slightly different speed from clocks on the ground", "它们的走速和地面上的钟略有不同"],
          [
            ["They are broken by the cold", "它们被冻坏了"],
            ["They show the time of a different country", "它们显示的是别国的时间"],
          ],
          ['"Their clocks run at a slightly different speed from clocks on the ground."', "它们的钟和地面上的钟走得快慢略有不同。"],
        ],
        [
          ["What else do phones use when tall towers block the signals?", "高楼挡住信号时，手机还用什么？"],
          ["Wifi networks, phone towers and sensors inside the phone", "无线网络、基站和手机内的传感器"],
          [
            ["The light of the Sun", "太阳光"],
            ["Paper maps", "纸质地图"],
          ],
          [
            '"Phones therefore also use nearby wifi networks and mobile phone towers ... and sensors inside the phone."',
            "因此手机还会利用附近的无线网络、基站和手机里的传感器。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-how-planes-stay-in-the-air",
      title: ["How planes stay in the air", "飞机怎样留在空中"],
      body: `A large passenger plane can weigh more than four hundred tonnes when it takes off, yet it rises into the sky and stays there for hours. Many people who fly regularly have little idea how this is possible. The answer involves four forces that act on every aircraft in flight: lift, weight, thrust and drag.

Weight is the force of gravity pulling the plane down. Lift is the force that holds it up, produced mainly by the wings. Thrust, produced by the engines, pushes the plane forward, while drag, caused by the resistance of the air, holds it back. To take off, a plane needs enough thrust to overcome drag and enough lift to overcome weight. In steady flight at a constant height and speed, the forces are in balance.

Lift is the most interesting of the four. A wing has a shape and an angle so that, as it moves forward, it pushes air down. By the third law of Newton, which states that every action has an equal and opposite reaction, the air pushes the wing up. At the same time, air flowing over the upper surface of the wing speeds up, and its pressure falls, while the pressure below the wing is higher. This difference in pressure also pushes the wing up. Both descriptions are correct; they are two ways of looking at the same flow of air.

A popular explanation taught in many schools says that air flowing over the top of the wing must travel further and therefore faster to "meet" the air flowing below at the back of the wing. This explanation is wrong. In reality, the air over the top travels much faster than this theory predicts and does not meet the air from below at all.

The amount of lift depends on the speed of the plane, the size and shape of the wings, the density of the air and the angle at which the wing meets the air. Pilots increase lift for taking off and coming down to land, when the plane is moving slowly, by extending flaps from the back of the wings, which make them larger. But if the angle becomes too great, the smooth flow of air over the wing breaks down, lift falls suddenly, and the plane can stall.

Engineers are now working to make flying cleaner. Materials that weigh less, more efficient engines and new wing shapes have already reduced fuel use per passenger. The basic physics, however, has not changed since the Wright brothers made the first flight with an engine in 1903: a wing moving through the air, pushing it down so that the air pushes back.`,
      names: ["Newton", "Wright"],
      glossed: [
        "tonnes",
        "aircraft",
        "lift",
        "thrust",
        "drag",
        "gravity",
        "constant",
        "resistance",
        "angled",
        "density",
        "flaps",
        "stall",
        "stalls",
        "hydrogen",
        "physics",
      ],
      questions: [
        [
          ["Which force pushes the plane forward?", "哪种力推动飞机向前？"],
          ["Thrust, produced by the engines", "由发动机产生的推力"],
          [
            ["Lift, produced by the wings", "由机翼产生的升力"],
            ["Drag, caused by the air", "由空气造成的阻力"],
          ],
          ['"Thrust, produced by the engines, pushes the plane forward."', "发动机产生的推力推动飞机向前。"],
        ],
        [
          ["What is wrong with the popular school explanation of lift?", "学校里流行的升力解释错在哪里？"],
          ["The air over the top does not meet the air from below", "上方的空气并不会和下方的空气汇合"],
          [
            ["Wings do not produce any lift", "机翼根本不产生升力"],
            ["Air does not move over the wings", "空气不会流过机翼"],
          ],
          [
            '"The air over the top travels much faster than this theory predicts and does not meet the air from below at all."',
            "上方的空气比这个理论预测的快得多，而且根本不会和下方的空气汇合。",
          ],
        ],
        [
          ["What happens if the angle of the wing becomes too great?", "机翼角度太陡会怎样？"],
          ["Lift falls suddenly and the plane can stall", "升力突然下降，飞机可能失速"],
          [
            ["The plane goes faster", "飞机飞得更快"],
            ["The engines stop working", "发动机停止工作"],
          ],
          [
            '"If the angle becomes too great, the smooth flow of air over the wing breaks down, lift falls suddenly, and the plane can stall."',
            "如果角度太陡，流过机翼的平稳气流就会被破坏，升力突然下降，飞机可能失速。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-square-that-holds-a-message",
      title: ["The square that holds a message", "装着信息的方块"],
      body: `In a restaurant in Shanghai, a customer points a phone at a small black and white square on the table, orders a meal and pays for it without speaking to anyone. QR codes have become so common in China, and increasingly elsewhere, that it is easy to forget they were invented for a much more ordinary purpose: tracking car parts in a Japanese factory.

In 1994, an engineer called Masahiro Hara, working for Denso Wave, a company that made parts for Toyota, was asked to design a better way of labelling components. Traditional barcodes, the striped labels on most products, could hold only about twenty characters and had to be scanned in one direction. Hara wanted a code that could hold much more information and be read quickly from any angle. He found inspiration in the black and white stones of the board game Go.

The result was the QR code, short for "quick response". A QR code is a grid of black and white squares, called modules, each representing one bit of information. Three large squares in the corners allow a scanner to find the code and work out its position and angle, so it can be read even if it is upside down or seen from the side. A single code can store several thousand characters. In addition, part of the code contains extra data for error correction, so the code can still be read even if up to thirty percent of it is damaged or covered. This is why some codes have a logo printed in the middle.

Denso Wave made a decision that helped the code spread around the world: it held the patent but chose not to enforce it, allowing anyone to use the technology for free. Even so, QR codes remained a niche technology for years, because scanning one required a special app. Their breakthrough came when phone cameras improved and, later, when phones began to read codes through the normal camera. In China, the integration of QR codes into payment apps after about 2011 made them part of daily life, used by people selling on the street as well as large shops.

The technology also has risks. Because people cannot read a QR code with their eyes, thieves sometimes place fake codes over real ones, for example on parking machines, sending people to fraudulent websites. Security experts advise checking the internet address that appears before opening it, and being careful with codes in public places. Yet for most people, the small square has become a simple, reliable bridge between the physical world and the digital one.`,
      names: ["Shanghai", "QR", "China", "Japanese", "Masahiro", "Hara", "Denso", "Wave", "Toyota", "Go", "COVID-19"],
      glossed: [
        "code",
        "codes",
        "upside",
        "labelling",
        "components",
        "barcodes",
        "striped",
        "scanned",
        "scanner",
        "scanning",
        "inspiration",
        "grid",
        "modules",
        "correction",
        "logo",
        "patent",
        "enforce",
        "niche",
        "breakthrough",
        "integration",
        "covid",
        "pandemic",
        "venues",
        "fraudulent",
        "digital",
      ],
      questions: [
        [
          ["What were QR codes first designed for?", "二维码最初是为什么设计的？"],
          ["Tracking car parts in a factory", "在工厂里追踪汽车零件"],
          [
            ["Paying for meals in restaurants", "在餐馆付饭钱"],
            ["Playing the game Go", "下围棋"],
          ],
          [
            '"They were invented for a much more ordinary purpose: tracking car parts in a Japanese factory."',
            "它们最初是为一个普通得多的目的发明的：在日本工厂追踪汽车零件。",
          ],
        ],
        [
          ["Why can a damaged QR code often still be read?", "为什么损坏的二维码常常仍能被读取？"],
          ["Part of the code contains extra data for error correction", "码的一部分包含纠错用的额外数据"],
          [
            ["Phones guess the missing parts", "手机猜出缺失的部分"],
            ["The logo in the middle repairs it", "中间的标志会修复它"],
          ],
          [
            '"Part of the code contains extra data for error correction, so the code can still be read even if up to thirty percent of it is damaged."',
            "码的一部分包含纠错用的额外数据，所以即使三成被损坏也能读取。",
          ],
        ],
        [
          ["What decision helped QR codes spread?", "什么决定帮助二维码传播开来？"],
          ["The company let anyone use the technology for free", "公司让任何人都能免费使用这项技术"],
          [
            ["The company sold the codes at a high price", "公司高价出售二维码"],
            ["The government made the codes compulsory", "政府强制使用二维码"],
          ],
          [
            '"It held the patent but chose not to enforce it, allowing anyone to use the technology for free."',
            "它持有专利但选择不行使，让任何人都能免费使用这项技术。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-oven-that-uses-waves",
      title: ["The oven that uses waves", "用电波加热的炉子"],
      body: `In 1945, an American engineer called Percy Spencer was working on radar equipment for the military when he noticed something strange: a chocolate bar in his pocket had melted. Curious, he put some corn kernels near the equipment, and they cooked. The next day, he tried an egg, which exploded. Spencer had discovered that radar waves could heat food. Two years later, his company sold the first microwave oven. It was nearly two metres tall, weighed more than three hundred kilograms and cost several thousand dollars.

Today, microwave ovens are found in most homes in many countries. But how do they work, and are they safe?

Microwaves are a form of electromagnetic radiation, like radio waves, visible light and X-rays. They have longer wavelengths than light but shorter than most radio waves. Inside a microwave oven, a device called a magnetron produces waves with a frequency of about two and a half billion cycles per second. The waves bounce off the metal walls of the oven and pass into the food.

Food contains a great deal of water, and water molecules have a positive end and a negative end. The rapidly changing electric field of the microwaves makes these molecules turn from side to side billions of times a second. As they move, they collide with nearby molecules, and this movement produces heat. Microwaves do not heat food from the inside out, as many people believe. They penetrate only a few centimetres; the centre of a large piece of food is heated more slowly, as heat spreads inwards from the outside layers. This is why many recipes advise mixing food or letting it stand for a minute after cooking.

Microwave ovens also have some weak points. Because the waves form patterns inside the oven, some spots receive more energy than others, which is why many ovens have a turning plate. Microwaves cannot brown food or make it crisp, since the surface rarely becomes hotter than the boiling point of water.

What about safety? Microwave radiation is non-ionising, which means it does not have enough energy to damage DNA, as X-rays and ultraviolet light can. It heats things but does not make food radioactive. The metal walls and the metal screen in the door, whose holes are too small for the waves to pass through, keep the radiation inside. Health authorities consider microwave ovens safe as long as they are not damaged.

Spencer, who never finished school, received a payment of just two dollars from his company for the patent, the standard amount at the time. Yet his chance discovery changed how millions of people cook every day.`,
      names: ["American", "Percy", "Spencer", "DNA"],
      glossed: [
        "kilograms",
        "radar",
        "kernels",
        "microwave",
        "microwaves",
        "electromagnetic",
        "radiation",
        "x-rays",
        "wavelengths",
        "magnetron",
        "frequency",
        "molecules",
        "collide",
        "penetrate",
        "inwards",
        "crisp",
        "sparks",
        "non-ionising",
        "ultraviolet",
        "radioactive",
        "vitamins",
        "patent",
      ],
      questions: [
        [
          ["How did Percy Spencer discover that radar waves could heat food?", "珀西·斯宾塞是怎样发现雷达波能加热食物的？"],
          ["A chocolate bar in his pocket melted", "他口袋里的巧克力化了"],
          [
            ["His lunch caught fire", "他的午饭着火了"],
            ["He read about it in a book", "他在书里读到的"],
          ],
          ['"A chocolate bar in his pocket had melted."', "他口袋里的一块巧克力化了。"],
        ],
        [
          ["How do microwaves produce heat in food?", "微波怎样在食物中产生热量？"],
          ["They make water molecules move very fast", "它们让水分子快速运动"],
          [
            ["They burn the food from the outside", "它们从外面烧食物"],
            ["They add hot water to the food", "它们往食物里加热水"],
          ],
          [
            '"The rapidly changing electric field of the microwaves makes these molecules turn from side to side billions of times a second ... and this movement produces heat."',
            "微波快速变化的电场让这些分子每秒来回转动几十亿次，这种运动产生热量。",
          ],
        ],
        [
          ["Why is microwave radiation considered different from X-rays?", "为什么微波辐射被认为和 X 射线不同？"],
          ["It does not have enough energy to damage DNA", "它没有足够的能量破坏 DNA"],
          [
            ["It is much stronger than X-rays", "它比 X 射线强得多"],
            ["It makes food radioactive", "它让食物带有放射性"],
          ],
          [
            '"Microwave radiation is non-ionising, which means it does not have enough energy to damage DNA, as X-rays ... can."',
            "微波辐射是非电离的，也就是说，它不像 X 射线那样有足够能量破坏 DNA。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-how-a-touch-screen-feels-your-finger",
      title: ["How a touch screen feels your finger", "触摸屏怎样感知手指"],
      body: `Most people touch a screen hundreds of times a day without thinking about it. They tap, swipe, pinch to zoom and type on keyboards made of light. Yet as recently as 2007, when the first iPhone was introduced, a phone controlled mainly by touching glass with fingers seemed revolutionary. How does a screen know where your finger is?

The most common type in phones and tablets today is the capacitive touch screen. Behind the glass is a very thin grid of transparent conductive material, usually indium tin oxide, arranged in rows and columns. A small electric field is created across this grid. The human body conducts electricity, so when a finger comes close to the screen, it changes the electric field at that point, changing a property called capacitance. A small chip measures the capacitance at each point where the rows and columns cross, many times a second, and calculates exactly where the change has occurred.

Because each crossing point is measured on its own, these screens can detect several fingers at once. This is what makes gestures such as pinching to zoom possible. Software then interprets the pattern of touches: a quick tap, a long press, a swipe in a particular direction.

The same principle explains some common experiences. Capacitive screens do not respond to ordinary gloves, because the material blocks the electric connection with the finger; special gloves have conductive threads in their fingertips. They also do not respond well to a plastic pen, which is why styluses designed for phones have conductive tips. Water on the screen can cause errors in the sensors, since water also conducts electricity.

An older type, the resistive touch screen, works in another way. It has two flexible layers separated by a small gap. When you press, the layers touch, completing an electric circuit at that point. Resistive screens work with any object, including gloves and pens, and are cheap, so they are still used in some machines in shops, factories and hospitals. But they require pressure, are less clear and usually detect only one touch at a time.

Large screens may use infrared light beams across their surface; when a finger breaks the beams, the position is detected. Research continues into screens that provide physical feedback, allowing people to "feel" buttons or textures through vibrations.

The touch screen has changed the way people of all ages interact with technology. Very young children, who cannot yet read or use a keyboard, can learn to use a tablet within minutes. That ease of use, built on careful engineering, is one reason touch screens have spread to cars, kitchens, ticket machines and almost every corner of daily life.`,
      names: ["iPhone"],
      glossed: [
        "tap",
        "swipe",
        "pinch",
        "pinching",
        "zoom",
        "revolutionary",
        "tablets",
        "tablet",
        "capacitive",
        "grid",
        "transparent",
        "conductive",
        "indium",
        "tin",
        "oxide",
        "conducts",
        "capacitance",
        "chip",
        "gestures",
        "interprets",
        "gloves",
        "threads",
        "fingertips",
        "styluses",
        "sensors",
        "resistive",
        "flexible",
        "circuit",
        "infrared",
        "beams",
        "feedback",
        "textures",
        "vibrations",
        "interact",
      ],
      questions: [
        [
          ["How does a capacitive screen know where your finger is?", "电容式屏幕怎样知道手指在哪里？"],
          ["The finger changes the electric field at that point", "手指改变了那个位置的电场"],
          [
            ["The finger presses two layers together", "手指把两层压在一起"],
            ["A camera watches the finger", "摄像头看着手指"],
          ],
          [
            '"When a finger comes close to the screen, it changes the electric field at that point."',
            "手指靠近屏幕时，会改变那个位置的电场。",
          ],
        ],
        [
          ["Why do ordinary gloves not work on phone screens?", "为什么普通手套在手机屏幕上不管用？"],
          ["They block the electrical connection with the finger", "它们阻断了与手指的电连接"],
          [
            ["They are too warm", "它们太暖和"],
            ["They make the screen dirty", "它们把屏幕弄脏"],
          ],
          [
            '"Capacitive screens do not respond to ordinary gloves, because the material blocks the electric connection with the finger."',
            "电容屏对普通手套没反应，因为手套材料阻断了与手指的电连接。",
          ],
        ],
        [
          ["Why are resistive screens still used in some machines?", "为什么一些机器仍然使用电阻屏？"],
          ["They work with any object and are cheap", "任何物体都能操作，而且便宜"],
          [
            ["They can detect many fingers at once", "它们能同时识别多个手指"],
            ["They are clearer than other screens", "它们比其他屏幕更清晰"],
          ],
          [
            '"Resistive screens work with any object, including gloves and pens, and are cheap."',
            "电阻屏用任何物体都能操作，包括手套和笔，而且便宜。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-lift-that-built-the-city",
      title: ["The lift that built the city", "造就城市的电梯"],
      body: `Look at the skyline of any large modern city, and you will see towers of fifty, one hundred or even more floors. They would be of little use without one invention that most people hardly notice: the lift, known in American English as the elevator.

Machines for lifting goods have existed since ancient times. The Romans used platforms raised by ropes, worked by people or animals, to bring wild animals into the arena of the Colosseum. Later, steam engines were used to lift goods in factories and mines. But these early lifts had a serious problem. If the rope broke, the platform fell. For this reason, they were rarely trusted to carry people, and few towers were taller than five or six floors, the number of stairs most people were ready to climb.

The breakthrough came from an American mechanic called Elisha Otis. In 1852, he developed a safety brake for lifts. At the top of the platform was a strong spring connected to the rope. As long as the rope was tight, the spring was held in. If the rope broke, the spring was released and pushed metal arms into teeth along the sides of the shaft, stopping the platform immediately. In 1854, at an exhibition in New York, Otis gave a dramatic demonstration. He stood on a raised platform in front of a crowd and ordered the rope to be cut. The platform dropped a few centimetres and stopped. "All safe, gentlemen, all safe," he is said to have announced.

The first passenger lift with an Otis safety brake was installed in a New York shop in 1857. Over the following decades, lifts driven by steam, then by water pressure and finally by electricity became faster and more reliable. Together with new methods of building with steel frames, they made the skyscraper possible. The top floors of towers, once the least desirable because of the climb, became the most expensive.

Modern lifts are controlled by computers that decide which car should answer each call in order to reduce waiting times. In some very tall towers, people take one express lift to a "sky lobby" and then change to another. Traditional steel cables become too heavy in extremely tall towers, so engineers have developed less heavy cables made of carbon fibre.

Lifts are also one of the safest forms of transport. Deaths are extremely rare, and most accidents involve people working on the equipment rather than passengers. Every day, lifts around the world make billions of journeys. Without the simple safety idea that Otis demonstrated in New York, the cities we live in would look very different: wider, lower and spread over much more land.`,
      names: ["American", "English", "Romans", "Colosseum", "Elisha", "Otis", "New", "York"],
      glossed: [
        "frames",
        "skyline",
        "elevator",
        "platforms",
        "platform",
        "arena",
        "mines",
        "rarely",
        "breakthrough",
        "mechanic",
        "brake",
        "spring",
        "released",
        "shaft",
        "exhibition",
        "demonstration",
        "demonstrated",
        "passenger",
        "installed",
        "decades",
        "steel",
        "skyscraper",
        "desirable",
        "express",
        "lobby",
        "cables",
        "carbon",
        "fibre",
        "sideways",
      ],
      questions: [
        [
          ["Why were early lifts rarely used to carry people?", "为什么早期升降机很少用来载人？"],
          ["If the rope broke, the platform fell", "绳子断了，平台就会掉下去"],
          [
            ["They were too slow", "它们太慢了"],
            ["They could only carry animals", "它们只能运动物"],
          ],
          [
            '"If the rope broke, the platform fell. For this reason, they were rarely trusted to carry people."',
            "如果绳子断了，平台就会坠落，所以人们很少信任它们来载人。",
          ],
        ],
        [
          ["What happened in Otis's demonstration in 1854?", "1854 年奥的斯的演示中发生了什么？"],
          ["The rope was cut, and the platform stopped after a few centimetres", "绳子被割断，平台下落几厘米就停住了"],
          [
            ["The platform fell to the ground", "平台摔到地上"],
            ["The rope could not be cut", "绳子割不断"],
          ],
          ['"The platform dropped a few centimetres and stopped."', "平台下落了几厘米就停住了。"],
        ],
        [
          ["How did lifts change the value of top floors?", "电梯怎样改变了顶层的价值？"],
          ["Top floors went from the least desirable to the most expensive", "顶层从最不受欢迎变成最贵"],
          [
            ["Top floors became cheaper", "顶层变得更便宜"],
            ["Nobody wanted to live on top floors", "没人想住顶层"],
          ],
          [
            '"The top floors of towers, once the least desirable because of the climb, became the most expensive."',
            "楼房的顶层过去因为要爬楼而最不受欢迎，后来变成了最贵的。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-how-a-fridge-keeps-food-cold",
      title: ["How a fridge keeps food cold", "冰箱怎样让食物保持低温"],
      body: `Before the invention of the refrigerator, keeping food fresh was a constant challenge. People dried, salted, smoked or pickled food to preserve it. In cold countries, ice was cut from frozen lakes in winter and kept in thick houses called icehouses. In the nineteenth century, an American businessman called Frederic Tudor even sent ice by ship from New England as far as the Caribbean and India. Today, most homes in developed countries have a fridge, and it is easy to forget what a change this brought.

A fridge does not create cold. Instead, it moves heat from inside the box to the room outside. It does this using a principle you can feel on your own skin: when a liquid evaporates, it absorbs heat.

Inside the walls of a fridge is a closed system of pipes containing a special liquid called a refrigerant, which turns into a gas at a very low temperature. The cycle has four main stages. First, the refrigerant flows into pipes inside the fridge, where the pressure is low. It evaporates, absorbing heat from the food and air inside. Second, the gas flows to a compressor, usually at the bottom of the fridge, which squeezes it. This raises its pressure and temperature. Third, the hot gas passes through coils at the back of the fridge, where it releases its heat into the kitchen and turns back into a liquid. That is why the back of a fridge feels warm. Finally, the liquid passes through a narrow valve, where its pressure falls suddenly, and the cycle begins again.

The choice of refrigerant has caused problems. Early fridges used toxic gases such as ammonia, which were dangerous if they leaked. In about 1930, they were replaced by chlorofluorocarbons, or CFCs, which were safe for people but were later found to damage the ozone layer. The gases that replaced them were safer for the ozone layer but are strong greenhouse gases. Modern fridges are moving to natural refrigerants with much smaller effects on the climate.

Refrigeration has transformed daily life and health. It reduces food waste and illness caused by bacteria, and it allows fresh food to be transported long distances. It is also essential for medicine: many vaccines must be kept cold from the factory to the patient. Yet around the world, many people still lack reliable refrigeration, particularly in hot regions without steady electricity, where a large share of food is lost before it can be eaten. Engineers are developing cheaper fridges that run on energy from the sun to help solve this problem.`,
      names: ["American", "Frederic", "Tudor", "New", "England", "Caribbean", "India"],
      glossed: [
        "refrigerator",
        "constant",
        "salted",
        "smoked",
        "pickled",
        "preserve",
        "icehouses",
        "evaporates",
        "absorbs",
        "absorbing",
        "refrigerant",
        "refrigerants",
        "cycle",
        "compressor",
        "squeezes",
        "coils",
        "releases",
        "valve",
        "toxic",
        "ammonia",
        "leaked",
        "chlorofluorocarbons",
        "CFCs",
        "ozone",
        "greenhouse",
        "refrigeration",
        "transformed",
        "bacteria",
        "transported",
        "essential",
        "vaccines",
        "hum",
      ],
      questions: [
        [
          ["What does a fridge really do?", "冰箱实际上在做什么？"],
          ["It moves heat from inside the box to the room outside", "把热量从箱内转移到外面的房间"],
          [
            ["It creates cold air from nothing", "凭空制造冷空气"],
            ["It makes ice from the air", "从空气中造冰"],
          ],
          [
            '"A fridge does not create cold. Instead, it moves heat from inside the box to the room outside."',
            "冰箱并不制造冷，而是把热量从箱内转移到外面的房间。",
          ],
        ],
        [
          ["Why does the back of a fridge feel warm?", "为什么冰箱背面摸起来是热的？"],
          ["The hot gas releases its heat there", "热的气体在那里释放热量"],
          [
            ["The light inside is very hot", "里面的灯很热"],
            ["The fridge is broken", "冰箱坏了"],
          ],
          [
            '"The hot gas passes through coils at the back of the fridge, where it releases its heat into the kitchen."',
            "热气体流过冰箱背面的盘管，把热量释放到厨房里。",
          ],
        ],
        [
          ["Why is refrigeration important for medicine?", "制冷为什么对医学很重要？"],
          ["Many vaccines must be kept cold", "许多疫苗必须冷藏"],
          [
            ["Doctors work in cold rooms", "医生在冷的房间里工作"],
            ["Cold cures most diseases", "寒冷能治好大多数疾病"],
          ],
          ['"Many vaccines must be kept cold from the factory to the patient."', "许多疫苗从工厂到病人手中都必须保持低温。"],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-lines-on-every-package",
      title: ["The lines on every package", "每件商品上的条纹"],
      body: `Almost every product in a supermarket carries a small pattern of black and white lines with a row of numbers below it. At the checkout, a scanner reads it in a fraction of a second, and the price appears on the screen. The barcode is so common that we hardly notice it, but it transformed the way goods are sold, tracked and managed.

The idea came from two students at a college in Philadelphia, Norman Joseph Woodland and Bernard Silver, in 1948. A local supermarket manager had asked whether there was a way to record product information automatically at the checkout. According to a famous story, Woodland was sitting on a beach in Florida thinking about the problem when he drew lines in the sand with his fingers, inspired by the dots and dashes of Morse code. Thick and thin lines could represent information, just as long and short signals did. Woodland and Silver received a patent in 1952 for a design of circles, like a target.

But the technology to read such codes at low cost did not yet exist. It became practical only with the development of lasers and small computers. In 1973, a group of American food companies and supermarkets agreed on a common standard, the Universal Product Code. The design chosen was based on work by George Laurer, an engineer at IBM, who used straight lines that were easier to print and read.

On 26 June 1974, at a supermarket in Troy, Ohio, a packet of chewing gum became the first product sold using a barcode scanner. Shops were slow to adopt the system at first, because scanners were expensive and manufacturers had to print codes on their packages. But once enough products carried codes, the benefits became clear. Checkouts became faster and more accurate. Shops could track exactly what was selling, when and where, and order new stock automatically.

Barcodes spread far beyond supermarkets. They are used on airline baggage, parcels, library books, hospital wristbands and medicines, where they help prevent mistakes.

In 1994, a Japanese company, Denso Wave, developed the QR code, a square pattern that can hold much more information than a line barcode and can be read from any angle. It was first designed to track car parts, but it later became common on phones for payments, menus and tickets.

The barcode is a good example of how a simple idea can take decades to succeed. The basic design existed for more than twenty years before the technology, the business agreements and the will to use it came together. Once they did, a pattern of lines changed the world of trade.`,
      names: [
        "Philadelphia",
        "Norman",
        "Joseph",
        "Woodland",
        "Bernard",
        "Silver",
        "Florida",
        "Morse",
        "American",
        "Universal",
        "Product",
        "Code",
        "George",
        "Laurer",
        "IBM",
        "June",
        "Troy",
        "Ohio",
        "Washington",
        "European",
        "GS1",
        "Japanese",
        "Denso",
        "Wave",
        "QR",
      ],
      glossed: [
        "dots",
        "checkout",
        "checkouts",
        "scanner",
        "scanners",
        "fraction",
        "barcode",
        "barcodes",
        "transformed",
        "tracked",
        "automatically",
        "dashes",
        "code",
        "codes",
        "signals",
        "patent",
        "lasers",
        "standard",
        "packet",
        "chewing",
        "gum",
        "adopt",
        "manufacturers",
        "packages",
        "accurate",
        "stock",
        "airline",
        "baggage",
        "parcels",
        "wristbands",
        "angle",
        "payments",
        "decades",
      ],
      questions: [
        [
          ["What inspired Woodland's idea, according to the story?", "据说是什么启发了伍德兰的想法？"],
          ["The dots and dashes of Morse code", "莫尔斯电码的点和划"],
          [
            ["The lines on a football field", "足球场上的线"],
            ["A painting in a museum", "博物馆里的一幅画"],
          ],
          [
            '"He drew lines in the sand with his fingers, inspired by the dots and dashes of Morse code."',
            "他受莫尔斯电码点和划的启发，用手指在沙滩上画线。",
          ],
        ],
        [
          ["What was the first product sold using a barcode scanner?", "第一件用条码扫描器售出的商品是什么？"],
          ["A packet of chewing gum", "一包口香糖"],
          [
            ["A bottle of milk", "一瓶牛奶"],
            ["A box of eggs", "一盒鸡蛋"],
          ],
          [
            '"A packet of chewing gum became the first product sold using a barcode scanner."',
            "一包口香糖成为第一件用条码扫描器售出的商品。",
          ],
        ],
        [
          ["Why were shops slow to adopt barcodes at first?", "商店起初为什么迟迟不采用条码？"],
          ["Scanners were expensive and products needed codes", "扫描器很贵，商品也需要印码"],
          [
            ["Customers did not like the lines", "顾客不喜欢那些线条"],
            ["The law did not allow them", "法律不允许"],
          ],
          ['"Scanners were expensive and manufacturers had to print codes on their packages."', "扫描器很贵，而且生产商必须在包装上印码。"],
        ],
      ],
    }),
    passage({
      id: "b2-technology-headphones-that-make-silence",
      title: ["Headphones that make silence", "制造安静的耳机"],
      body: `On a plane, a train or a busy street, many people now put on headphones and the noise around them seems to disappear. Noise cancelling headphones have become one of the most popular electronic products of recent years. But they do not simply block sound. They fight sound with more sound.

To understand how they work, it helps to know what sound is. Sound travels through the air as waves of pressure. When two sound waves meet, they combine. If the high points of one wave meet the high points of another, the sound becomes louder. But if the high points of one wave meet the low points of another, they cancel each other out, and the result is silence, or something close to it. This effect is called destructive interference.

Noise cancelling headphones use this principle. Small microphones on the outside of each ear cup listen to the sound around you. A tiny computer chip analyses the sound and produces an opposite wave, sometimes called "antinoise", which is played through the speakers along with your music. When the noise and the antinoise reach your ear together, they largely cancel each other out.

This method works best with steady, low sounds, such as the roar of a plane engine, the hum of an air conditioner or the rumble of a train. These sounds are regular and predictable, so the chip can produce the opposite wave accurately. It works less well with sudden or high sounds, such as voices or a crying baby, which change too quickly. For these, headphones rely on the physical barrier of the ear cups and soft cushions, which block high sounds better than low ones. The two methods together can reduce noise dramatically.

The idea is not new. Patents for active noise control were filed as early as 1934. In 1978, Amar Bose, an engineer and professor, began working on noise cancelling headphones after finding that the headphones provided on a flight could not block the engine noise. Early versions were used by pilots, for whom the constant noise of engines made them tired and caused hearing damage. As computer chips became smaller and cheaper, the technology reached ordinary consumers.

Noise cancelling has benefits beyond comfort. It allows people to listen to music at lower volume in noisy places, which may help protect their hearing. But there are also risks. People walking or cycling with headphones may fail to hear traffic. For this reason, many headphones now offer a "transparency" mode that lets in sounds from the outside world.

In a noisy world, the ability to create a little silence has become very valuable.`,
      names: ["Amar", "Bose"],
      glossed: [
        "cancelling",
        "electronic",
        "waves",
        "wave",
        "destructive",
        "interference",
        "microphones",
        "microphone",
        "cup",
        "cups",
        "chip",
        "chips",
        "analyses",
        "antinoise",
        "speakers",
        "signal",
        "fraction",
        "roar",
        "hum",
        "conditioner",
        "rumble",
        "predictable",
        "accurately",
        "barrier",
        "cushions",
        "dramatically",
        "patents",
        "filed",
        "pilots",
        "constant",
        "consumers",
        "volume",
        "cycling",
        "transparency",
        "mode",
      ],
      questions: [
        [
          ["How do noise cancelling headphones fight noise?", "降噪耳机怎样对抗噪音？"],
          ["They produce an opposite sound wave", "它们产生相反的声波"],
          [
            ["They make the music louder", "它们把音乐调大"],
            ["They stop air from entering the ear", "它们阻止空气进入耳朵"],
          ],
          [
            "\"A tiny computer chip analyses the sound and produces an opposite wave, sometimes called 'antinoise'.\"",
            '一块小芯片分析声音，并产生相反的声波，有时称为"反噪音"。',
          ],
        ],
        [
          ["Which sounds do these headphones cancel best?", "这种耳机最能消除哪些声音？"],
          ["Steady, low sounds like a plane engine", "稳定的低音，比如飞机引擎声"],
          [
            ["Sudden voices", "突然的说话声"],
            ["A crying baby", "婴儿的哭声"],
          ],
          [
            '"This method works best with steady, low sounds, such as the roar of a plane engine."',
            "这种方法对稳定的低音最有效，比如飞机引擎的轰鸣。",
          ],
        ],
        [
          ['What is the "transparency" mode for?', '"通透"模式有什么用？'],
          ["To let in sounds from the outside world, such as traffic", "让外界声音（比如车声）进来"],
          [
            ["To make the headphones invisible", "让耳机变得看不见"],
            ["To play music more loudly", "把音乐放得更响"],
          ],
          [
            "\"Many headphones now offer a 'transparency' mode that lets in sounds from the outside world.\"",
            '许多耳机现在提供"通透"模式，让外界的声音进来。',
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-story-of-the-light-bulb",
      title: ["The story of the light bulb", "电灯泡的故事"],
      body: `For most of human history, the night was dark. People used fires, candles and oil lamps, which gave weak light, produced smoke and caused many fires. In the nineteenth century, gas lamps lit the streets of large cities, but they were still dim and dangerous. The electric light bulb changed daily life more than almost any other invention.

The basic idea was known early in the nineteenth century: when an electric current passes through a thin material, it heats up and glows. The problem was to find a material that would glow brightly for a long time without burning out or melting. In Britain, Joseph Swan demonstrated a working bulb in 1878 and 1879, and his house in Newcastle became one of the first in the world to be lit by electric light.

In the United States, Thomas Edison and his team at Menlo Park tried thousands of materials for the filament, the thin thread inside the bulb that glows. In 1879, they produced a bulb with a filament made of carbonised thread that burned for about thirteen hours, and they soon improved it to last hundreds of hours using carbonised bamboo. Edison is often called the inventor of the light bulb, but his real achievement was broader. He developed a whole system: power stations, cables, meters and switches that made electric light practical for homes and businesses. In 1882, his Pearl Street Station in New York began supplying electricity to customers.

In the early twentieth century, filaments made of tungsten, a metal with a very high melting point, replaced carbon, and these bulbs remained the standard for nearly a hundred years. But they had a serious problem: about ninety percent of the energy they used became heat rather than light.

The biggest change, however, came with light emitting diodes, or LEDs. Red and green LEDs had existed for some time, but producing white light required a bright blue LED, which scientists struggled for decades to make. Around 1993, Isamu Akasaki, Hiroshi Amano and Shuji Nakamura in Japan finally succeeded, and they received the Nobel Prize in Physics in 2014. LEDs use a small part of the energy of traditional bulbs and can last for many years.

Many countries have now banned the sale of most traditional bulbs to save energy. Because lighting uses a large share of the electricity in the world, the change to LEDs has made a real contribution to reducing energy use. Yet cheap, bright light has also created a new problem, light pollution, which hides the stars and affects animals that depend on darkness.`,
      names: [
        "Britain",
        "Joseph",
        "Swan",
        "Newcastle",
        "United",
        "States",
        "Thomas",
        "Edison",
        "Menlo",
        "Park",
        "Pearl",
        "Street",
        "Station",
        "New",
        "York",
        "Isamu",
        "Akasaki",
        "Hiroshi",
        "Amano",
        "Shuji",
        "Nakamura",
        "Japan",
        "Nobel",
        "Prize",
        "Physics",
      ],
      glossed: [
        "lit",
        "glow",
        "thread",
        "lighting",
        "candles",
        "dim",
        "bulb",
        "bulbs",
        "current",
        "glows",
        "brightly",
        "demonstrated",
        "filament",
        "filaments",
        "carbonised",
        "bamboo",
        "cables",
        "meters",
        "switches",
        "patents",
        "tungsten",
        "carbon",
        "fluorescent",
        "coating",
        "efficient",
        "emitting",
        "diodes",
        "LEDs",
        "LED",
        "contribution",
        "pollution",
        "darkness",
      ],
      questions: [
        [
          ["What was Edison's real achievement, according to the passage?", "根据文章，爱迪生真正的成就是什么？"],
          ["A whole system that made electric light practical", "一整套让电灯实用的系统"],
          [
            ["The first idea that electricity can produce light", "电能发光的最初想法"],
            ["The LED", "发光二极管"],
          ],
          [
            '"He developed a whole system: power stations, cables, meters and switches that made electric light practical for homes and businesses."',
            "他开发了一整套系统：电站、电缆、电表和开关，让电灯在家庭和企业中变得实用。",
          ],
        ],
        [
          ["What was the main weakness of traditional bulbs?", "传统灯泡的主要缺点是什么？"],
          ["Most of their energy became heat rather than light", "大部分能量变成了热而不是光"],
          [
            ["They were too bright", "它们太亮了"],
            ["They could only be used outdoors", "它们只能在户外使用"],
          ],
          ['"About ninety percent of the energy they used became heat rather than light."', "它们消耗的能量约九成变成了热而不是光。"],
        ],
        [
          ["Why did Akasaki, Amano and Nakamura receive the Nobel Prize?", "赤崎勇、天野浩和中村修二为什么获得诺贝尔奖？"],
          ["They made a bright blue LED, which allowed white LED light", "他们做出了明亮的蓝色 LED，使白光 LED 成为可能"],
          [
            ["They invented the first bulb", "他们发明了第一个灯泡"],
            ["They discovered electricity", "他们发现了电"],
          ],
          [
            '"Producing white light required a bright blue LED ... Isamu Akasaki, Hiroshi Amano and Shuji Nakamura in Japan finally succeeded."',
            "产生白光需要明亮的蓝色 LED，日本的赤崎勇、天野浩和中村修二最终成功了。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-tunnel-under-the-sea",
      title: ["The tunnel under the sea", "海底隧道"],
      body: `For centuries, people dreamed of a fixed link between Britain and France across the English Channel, the narrow sea that separates them. The idea was proposed as early as 1802, when a French engineer suggested a tunnel lit by oil lamps, with an island in the middle where horses could be changed. Work actually began on tunnels around 1880, but it was stopped, partly because of British fears that an enemy army could use it to invade. It was not until 1994 that the Channel Tunnel finally opened.

The tunnel is about fifty kilometres long, and around thirty-eight kilometres of it lie under the sea, more than any other tunnel in the world. It is not one tunnel but three: two for trains running in opposite directions, and a smaller service tunnel between them, used for maintenance and as a safe escape route in an emergency. At its deepest, the tunnel lies about seventy-five metres below sea level.

The engineers chose the route carefully. Under the Channel is a layer of chalk marl, a type of rock that is soft enough to dig through easily but firm enough to resist water. The tunnel was designed to follow this layer. Eleven huge tunnel boring machines, some longer than two football fields, cut through the rock from both sides. As they advanced, they lined the tunnels with concrete segments. In December 1990, workers from Britain and France met in the middle of the service tunnel. The two halves were less than half a metre out of line, a remarkable achievement of precision.

Building the tunnel took about thirteen thousand workers and cost almost twice the original estimate. Ten workers died during construction. The project was financed by private investors rather than governments, and the company that ran it had serious debt problems for years.

Today, the tunnel carries high speed passenger trains between London, Paris and Brussels, as well as shuttle trains that carry cars, buses and lorries. A journey from London to Paris takes about two and a quarter hours, compared with much longer by road and ferry. Millions of passengers and large amounts of freight pass through every year.

The tunnel has also had difficulties. Fires on lorry shuttles in 1996, 2008 and 2015 closed parts of it for weeks. It is considered one of the great engineering achievements of the twentieth century.

The Channel Tunnel showed that large international projects are possible when countries cooperate. It changed the way people travel between Britain and the rest of Europe, and it connected the island of Britain to the continent by land for the first time since the end of the last ice age.`,
      names: [
        "Britain",
        "France",
        "English",
        "Channel",
        "French",
        "British",
        "Tunnel",
        "December",
        "London",
        "Paris",
        "Brussels",
        "Europe",
      ],
      glossed: [
        "proposed",
        "lit",
        "partly",
        "invade",
        "maintenance",
        "route",
        "chalk",
        "marl",
        "firm",
        "resist",
        "boring",
        "advanced",
        "lined",
        "concrete",
        "segments",
        "lasers",
        "satellite",
        "positioning",
        "precision",
        "estimate",
        "construction",
        "financed",
        "investors",
        "debt",
        "shuttle",
        "shuttles",
        "lorries",
        "lorry",
        "ferry",
        "freight",
        "migrants",
        "security",
        "cooperate",
        "continent",
      ],
      questions: [
        [
          ["Why was the early tunnel work stopped?", "早期的隧道工程为什么被叫停？"],
          ["British people feared an enemy army could use it", "英国人担心敌军可能利用它"],
          [
            ["There was no money", "没有钱"],
            ["The rock was too hard", "岩石太硬"],
          ],
          [
            '"It was stopped, partly because of British fears that an enemy army could use it to invade."',
            "工程被叫停，部分原因是英国人担心敌军可能利用它入侵。",
          ],
        ],
        [
          ["Why did the engineers follow the layer of chalk marl?", "工程师为什么沿着白垩泥灰岩层挖掘？"],
          ["It is soft enough to dig but firm enough to resist water", "它软得易挖，又硬得能防水"],
          [
            ["It contains gold", "它含有黄金"],
            ["It is the hardest rock", "它是最硬的岩石"],
          ],
          [
            '"Chalk marl, a type of rock that is soft enough to dig through easily but firm enough to resist water."',
            "白垩泥灰岩软得易于挖掘，又坚固得足以防水。",
          ],
        ],
        [
          ["How many tunnels make up the Channel Tunnel?", "英吉利海峡隧道由几条隧道组成？"],
          ["Three: two for trains and one service tunnel", "三条：两条走火车，一条服务隧道"],
          [
            ["One", "一条"],
            ["Five", "五条"],
          ],
          [
            '"It is not one tunnel but three: two for trains running in opposite directions, and a smaller service tunnel between them."',
            "它不是一条而是三条隧道：两条供相反方向的火车行驶，中间一条较小的服务隧道。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-the-press-that-changed-the-world",
      title: ["The press that changed the world", "改变世界的印刷机"],
      body: `Before the fifteenth century in Europe, every book was copied by hand. A single Bible could take a skilled writer more than a year to complete, and books were rare and expensive. Then, around 1450, a goldsmith in the German city of Mainz, Johannes Gutenberg, developed a system of printing with movable metal type. Within fifty years, millions of books had been printed, and European society was transformed.

Gutenberg was not the first to print. In China, printing from carved wooden blocks was used from at least the seventh century, and the oldest surviving dated printed book, a copy of the Diamond Sutra, was made in 868. Around 1040, a Chinese craftsman called Bi Sheng invented movable type made of clay. In Korea, books were printed with metal movable type in the thirteenth and fourteenth centuries. But Chinese writing uses thousands of characters, which made movable type less practical than block printing, while the Latin alphabet has only a few dozen letters.

Gutenberg combined several inventions into one efficient system. He developed a hand mould that could cast large numbers of identical metal letters quickly from a mixture of lead, tin and antimony. He created an oil based ink that stuck to metal, and he adapted the screw press, used for making wine and olive oil, to press paper evenly onto the type. Workers arranged the letters into lines and pages, printed many copies, then took the type apart and used the letters again.

His most famous work, the Gutenberg Bible, was completed around 1455. About one hundred and eighty copies were printed, and around forty-nine survive today.

Printing spread quickly. By 1500, there were printing presses in more than two hundred European cities. Books became cheaper, and more people learned to read. Ideas could now spread faster and more widely than ever before. When Martin Luther published his criticisms of the Catholic Church in 1517, printed copies spread across Germany within weeks, helping the Protestant Reformation to grow. Scientists could share their discoveries accurately, since every copy of a printed book was the same.

Gutenberg himself did not become rich. He borrowed heavily to finance his work and lost control of his business to his partner, Johann Fust, after a court case. He died in 1468, and little is known about his life.

Many historians consider the printing press one of the most important inventions in human history. It made knowledge available to far more people and changed religion, science and politics. Some compare it with the internet: both made it much easier to share information, and both raised new questions about who controls knowledge and what is true.`,
      names: [
        "Europe",
        "Bible",
        "German",
        "Mainz",
        "Johannes",
        "Gutenberg",
        "European",
        "China",
        "Diamond",
        "Sutra",
        "Chinese",
        "Bi",
        "Sheng",
        "Korea",
        "Latin",
        "Martin",
        "Luther",
        "Catholic",
        "Church",
        "Germany",
        "Protestant",
        "Reformation",
        "Johann",
        "Fust",
      ],
      glossed: [
        "skilled",
        "goldsmith",
        "movable",
        "transformed",
        "carved",
        "surviving",
        "dated",
        "craftsman",
        "clay",
        "characters",
        "practical",
        "alphabet",
        "dozen",
        "efficient",
        "mould",
        "cast",
        "identical",
        "lead",
        "tin",
        "antimony",
        "ink",
        "adapted",
        "screw",
        "olive",
        "evenly",
        "valuable",
        "presses",
        "widely",
        "criticisms",
        "accurately",
        "standardise",
        "heavily",
        "finance",
        "historians",
        "religion",
      ],
      questions: [
        [
          ["Why was movable type less practical for Chinese?", "为什么活字对汉语来说不太实用？"],
          ["Chinese writing uses thousands of characters", "汉字有成千上万个"],
          [
            ["China had no metal", "中国没有金属"],
            ["Chinese people did not read", "中国人不读书"],
          ],
          [
            '"Chinese writing uses thousands of characters, which made movable type less practical than block printing."',
            "汉字有成千上万个，这使活字不如雕版印刷实用。",
          ],
        ],
        [
          ["What did Gutenberg adapt for printing?", "古腾堡改造了什么用于印刷？"],
          ["The screw press used for wine and olive oil", "用于榨葡萄酒和橄榄油的螺旋压榨机"],
          [
            ["A water wheel", "水车"],
            ["A sewing machine", "缝纫机"],
          ],
          [
            '"He adapted the screw press, used for making wine and olive oil, to press paper evenly onto the type."',
            "他改造了用于制作葡萄酒和橄榄油的螺旋压榨机，把纸均匀地压在活字上。",
          ],
        ],
        [
          ["How did printing help Martin Luther?", "印刷术怎样帮助了马丁·路德？"],
          ["Printed copies of his criticisms spread across Germany within weeks", "他的批评文章印本几周内传遍德国"],
          [
            ["He became rich from printing", "他靠印刷发了财"],
            ["He invented the press", "他发明了印刷机"],
          ],
          [
            '"Printed copies spread across Germany within weeks, helping the Protestant Reformation to grow."',
            "印本几周内传遍德国，推动了新教改革的发展。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-technology-twelve-seconds-in-the-air",
      title: ["Twelve seconds in the air", "空中的十二秒"],
      body: `On the morning of the seventeenth of December 1903, on a windy beach near Kitty Hawk, North Carolina, Orville Wright lay on the lower wing of a strange machine made of wood, cloth and wire. The engine started, the machine moved along a wooden rail, and then it rose into the air. It flew for twelve seconds and covered about thirty-seven metres before landing on the sand. It was the first controlled, sustained flight of a powered aircraft carrying a person.

Orville and his older brother Wilbur were not trained engineers. They ran a bicycle shop in Dayton, Ohio. But they were careful, patient and practical, and they approached the problem of flight more scientifically than many of their rivals.

Many inventors before them had focused on building powerful engines. The Wright brothers realised that the real problem was control. A flying machine, like a bicycle, needed a pilot who could balance it and steer it in three dimensions. They developed a method called wing warping, twisting the ends of the wings with wires, so that the pilot could tip the aircraft to one side to turn, as birds do.

They tried out their ideas carefully. Between 1900 and 1902, they built and flew a series of gliders at Kitty Hawk, which they chose for its strong, steady winds and soft sand. When their gliders did not perform as expected, they suspected that the published data on how wings lift was wrong. They built a small wind tunnel in their shop and tried more than two hundred wing shapes, producing much more accurate data. They also designed their own propellers, which were remarkably efficient.

After their success in 1903, the brothers continued to improve their aircraft. By 1905, they could fly for more than half an hour and turn in circles. Yet many people doubted their claims, partly because they avoided public demonstrations while they tried to protect their invention with patents. In 1908, Wilbur flew in public in France and astonished European audiences, and Orville flew for the United States Army.

Progress after that was astonishingly fast. In 1909, Louis Blériot flew across the English Channel. Aircraft were used in the First World War only eleven years after Kitty Hawk. In 1969, just sixty-six years after the first flight, astronauts walked on the Moon.

Wilbur died of typhoid fever in 1912. Orville lived until 1948, long enough to see aircraft break the speed of sound. Today, billions of passengers fly each year. All of them follow, in a sense, the twelve seconds that a bicycle maker spent in the air above a windy beach.`,
      names: [
        "December",
        "Kitty",
        "Hawk",
        "North",
        "Carolina",
        "Orville",
        "Wright",
        "Wilbur",
        "Dayton",
        "Ohio",
        "Charlie",
        "Taylor",
        "France",
        "European",
        "United",
        "States",
        "Army",
        "Louis",
        "Blériot",
        "English",
        "Channel",
        "First",
        "World",
        "War",
        "Charles",
        "Lindbergh",
        "Atlantic",
        "Moon",
      ],
      glossed: [
        "bicycle",
        "windy",
        "wing",
        "wings",
        "cloth",
        "wire",
        "wires",
        "rail",
        "landing",
        "controlled",
        "sustained",
        "powered",
        "aircraft",
        "trained",
        "practical",
        "approached",
        "scientifically",
        "rivals",
        "powerful",
        "realised",
        "pilot",
        "steer",
        "dimensions",
        "warping",
        "twisting",
        "gliders",
        "suspected",
        "published",
        "data",
        "tunnel",
        "accurate",
        "suitable",
        "mechanic",
        "propellers",
        "remarkably",
        "efficient",
        "doubted",
        "claims",
        "partly",
        "demonstrations",
        "patents",
        "astonished",
        "audiences",
        "astonishingly",
        "astronauts",
        "typhoid",
        "fever",
        "maker",
      ],
      questions: [
        [
          ["What did the Wright brothers see as the real problem of flight?", "莱特兄弟认为飞行真正的难题是什么？"],
          ["Control", "控制"],
          [
            ["Building a powerful engine", "制造强大的发动机"],
            ["Finding a windy beach", "找一片多风的海滩"],
          ],
          ['"The Wright brothers realised that the real problem was control."', "莱特兄弟意识到真正的难题是控制。"],
        ],
        [
          ["Why did they build a wind tunnel?", "他们为什么建造风洞？"],
          ["They suspected the published data on wings was wrong", "他们怀疑已发表的机翼数据有误"],
          [
            ["To cool their engine", "为了给发动机降温"],
            ["To sell to other inventors", "为了卖给其他发明家"],
          ],
          [
            '"They suspected that the published data on how wings lift was wrong. They built a small wind tunnel in their shop."',
            "他们怀疑已发表的机翼升力数据有误，于是在店里建了一个小风洞。",
          ],
        ],
        [
          ["Why did many people doubt their claims at first?", "起初许多人为什么怀疑他们的说法？"],
          ["They avoided public demonstrations", "他们避免公开表演"],
          [
            ["Their aircraft could not fly", "他们的飞机飞不起来"],
            ["They lived in France", "他们住在法国"],
          ],
          [
            '"Many people doubted their claims, partly because they avoided public demonstrations."',
            "许多人怀疑他们的说法，部分原因是他们避免公开表演。",
          ],
        ],
      ],
    }),
  ],
};
