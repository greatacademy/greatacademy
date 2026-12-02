// The reading unit of the B2 theme Society and Change: how people live together, and how families, towns and countries change.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const third = "third-conditional";

const passage = passageMaker(readingWords, [
  "b2-words-society",
  "b2-words-population",
  "b2-words-change-verbs",
  "b2-words-history",
  "b2-words-war-and-peace",
  "b2-words-politics",
  "b2-words-social-issues",
  "b2-words-trends",
  "b2-words-generations",
  "b2-words-linking-1",
  "b2-words-opinion-verbs",
  third,
]);

/** readingSociety is the reading unit of the theme Society and Change. */
export const readingSociety: ReadingUnitDef = {
  id: "b2-reading-society",
  title: t("Society and Change", "社会与变迁"),
  passages: [
    passage({
      id: "b2-society-why-cities-grow",
      title: ["Why Cities Grow", "城市为什么扩张"],
      body: `In 1950, less than 30 percent of the people in the world lived in cities. Today the number is more than half, and the United Nations estimates that it will rise to about 68 percent by 2050. This change, known as urbanization, is one of the biggest in history.

Why do people move to cities? Experts usually describe two types of forces: forces that push people and forces that pull them. Push forces drive people away from rural areas. Increasingly, machines do the work on farms, so farms need a smaller number of workers; droughts and floods can destroy the food of a whole year; and in many villages there is a lack of schools, hospitals and jobs.

Pull forces bring people to cities. The most important is work: wages in cities are, on average, considerably higher than in rural areas. Cities also offer better education, health care and entertainment, and for many young people, the opportunity to live free from the norms of village life.

Migration to cities has transformed whole countries. China, for example, has undergone the largest migration in history: since 1980, hundreds of millions of people have migrated from farms to cities, and the share of the population living in urban areas has risen from about 20 percent to roughly 66 percent.

Nevertheless, rapid growth brings serious problems. When people arrive faster than housing can be built, they settle wherever they can, often in settlements that nobody planned, without clean water or electricity. Roughly one billion people around the world live in such settlements today. Congestion, pollution and pressure on schools and hospitals are common in cities that grow fast.

Despite these problems, most experts maintain that urbanization is, on the whole, a positive force. Cities are where new ideas emerge, where most wealth is created and where people have the most opportunities. The challenge for governments is not to stop people from moving, but to plan for them, so that the cities of the future are places where new inhabitants can build a good life.`,
      names: ["United", "Nations", "China"],
      questions: [
        [
          ['Which of these is a "push force"?', "下面哪一项属于“推力”？"],
          ["A lack of schools and jobs in villages", "村里缺少学校和工作"],
          [
            ["Higher wages in cities", "城市里更高的工资"],
            ["Better entertainment in cities", "城市里更好的娱乐"],
          ],
          [
            'Push forces "drive people away from rural areas", such as "a lack of schools, hospitals and jobs". Wages and entertainment in cities are pull forces.',
            "推力把人推离农村，比如缺少学校、医院和工作；城市的高工资和娱乐属于拉力。",
          ],
        ],
        [
          ["How has China changed since 1980?", "1980 年以来中国发生了怎样的变化？"],
          ["About two thirds of its people now live in urban areas", "现在约三分之二的人口住在城市地区"],
          [
            ["Most of its people have moved from cities back to farms", "大多数人从城市搬回了农村"],
            ["Its total population has fallen to about a fifth", "它的总人口下降到约五分之一"],
          ],
          [
            '"The share of the population living in urban areas has risen from about 20 percent to roughly 66 percent."',
            "城镇人口比例从约五分之一上升到大约三分之二。",
          ],
        ],
        [
          ["What do most experts maintain about urbanization?", "大多数专家对城市化持什么观点？"],
          ["Overall it is positive, but cities must plan for newcomers", "总体上是积极的，但城市必须为新来者做好规划"],
          [
            ["Governments should stop people from moving to cities", "政府应该阻止人们迁往城市"],
            ["It mainly causes pollution and should be reduced", "它主要造成污染，应该加以减少"],
          ],
          [
            '"Most experts maintain that urbanization is, on the whole, a positive force... The challenge for governments is not to stop people from moving, but to plan for them."',
            "专家认为城市化总体上是积极的，政府的任务不是阻止迁移，而是为新来者做好规划。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-village-that-emptied",
      title: ["The Village That Emptied", "人去村空"],
      body: `When Anna Rossi was born in the mountain village of Valdoria in 1948, it had more than nine hundred inhabitants, two schools, a church, three shops and a bakery. When she returned to live there after she retired in 2012, it had forty-one, and she was one of the youngest.

The decline of Valdoria was gradual, and its story is similar to the story of thousands of villages across the south of Europe, as well as in Japan, the east of Europe and rural China.

The first wave of people emigrated between 1950 and 1970. Young men left to work in the factories of cities in the north, or emigrated to Germany and Switzerland, where there were plenty of jobs. Many planned to come back once they had saved enough money. Most never did. They married, had children and settled where they worked.

As the young people left, the birth rate fell. The first school closed in 1971, the second in 1985. Without a school, young families had no reason to stay, and those who stayed were increasingly elderly. The shops closed one by one. The bus to the nearest town, which had once run five times a day, was reduced to two times a week.

By 1995, more than half of the houses stood empty. Roofs fell in, and gardens turned back into forest. "It was like watching someone you love grow old and ill," Anna says.

Recently, however, there have been small signs of change. During the pandemic, when many people could work from home, a few families from the city bought cheap houses in Valdoria and restored them. A young couple opened a small hotel for people who come to walk in the mountains. The council has proposed opening the school again if at least eight children enroll.

Whether these changes will be enough is uncertain. The village still lacks a doctor, and the internet connection is poor. Nevertheless, Anna has hope. "Last summer, I heard children playing in the square for the first time in thirty years," she says. "If you had told me that ten years ago, I wouldn't have believed you."`,
      grammar: [third],
      names: ["Anna", "Rossi", "Valdoria", "Europe", "Japan", "China", "Germany", "Switzerland"],
      glossed: ["pandemic"],
      questions: [
        [
          ["Why did many young men leave Valdoria in the 1950s and 1960s?", "二十世纪五六十年代，为什么很多年轻男子离开了瓦尔多里亚？"],
          ["To work in factories in northern cities or abroad", "去北方城市或国外的工厂工作"],
          [
            ["Because both schools in the village had closed", "因为村里的两所学校都关了"],
            ["Because the bus to the town had been reduced", "因为去镇上的班车减少了"],
          ],
          [
            '"Young men left to work in the factories of cities in the north, or emigrated to Germany and Switzerland." The schools closed later, in 1971 and 1985.',
            "年轻人去北方城市或德国、瑞士的工厂打工；学校是后来在 1971 年和 1985 年才关闭的。",
          ],
        ],
        [
          ["Why did young families stop staying after the schools closed?", "学校关闭后，为什么年轻家庭不再留下？"],
          ["Without a school, they had no reason to stay", "没有学校，他们就没有理由留下"],
          [
            ["The houses had become too expensive to buy", "房子变得太贵买不起"],
            ["The council asked them to move to the town", "村委会要求他们搬到镇上"],
          ],
          [
            '"Without a school, young families had no reason to stay, and those who stayed were increasingly elderly."',
            "没有学校，年轻家庭就没有理由留下，留下的人越来越老。",
          ],
        ],
        [
          ["What change has happened recently?", "最近发生了什么变化？"],
          ["Some families from the city have restored old houses", "一些城里的家庭修复了旧房子"],
          [
            ["A doctor has come to live and work in the village", "一位医生来村里生活和工作"],
            ["The bus runs five times a day again", "班车又恢复了每天五趟"],
          ],
          [
            '"A few families from the city bought cheap houses in Valdoria and restored them." The village still lacks a doctor.',
            "几户城里人买下便宜的房子并加以修复；村里仍然没有医生。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-living-longer-working-longer",
      title: ["Living Longer, Working Longer", "活得更久，工作更久"],
      body: `In 1900, a baby born in a rich country could expect to live to about fifty. Today, life expectancy in many of those countries is over eighty, and in Japan it is nearly eighty-five. This is one of the greatest successes of modern civilization, made possible by clean water, vaccines, better food and progress in medicine.

However, longer lifespans, together with lower birth rates, have created a demographic challenge. In many countries the number of people over sixty-five is rising rapidly, while the number of young adults is declining. In Japan, roughly three in ten people are now over sixty-five; in Italy and Germany, it is more than one in five.

This matters because pensions and health care for seniors are largely paid for by the taxes of people who are working. In 1960, many European countries had more than five workers for every person who received a pension. Today they have about three, and by 2050 they may have only two.

Governments have responded in a number of ways. The most common, and the one that people argue about most, is raising the age at which people can receive a pension. France, for example, raised it from sixty-two to sixty-four in 2023, despite months of protests.

People who support such reforms emphasize that we are not only living longer but also staying healthy for longer, so it is reasonable to work a few more years. People who oppose them insist that the change is not fair. A university professor may be happy to keep teaching at sixty-six, whereas a person who builds houses or a nurse, whose work is hard on the body, may not be able to.

Other answers have been proposed. Some countries encourage young workers to migrate from abroad. Others offer flexible hours, so that older employees can reduce their hours gradually instead of stopping all at once. Many companies are also learning to value older workers for their experience and for being reliable.

What seems certain is that the traditional shape of life, in which people study, work and retire at sixty, is changing. For the teenagers of today, a working life of fifty years may become the norm.`,
      names: ["Japan", "Italy", "Germany", "European", "France"],
      questions: [
        [
          ['What has created a "demographic challenge"?', "是什么造成了“人口挑战”？"],
          ["Longer lifespans combined with lower birth rates", "寿命延长加上出生率下降"],
          [
            ["Higher birth rates in wealthy countries", "富裕国家出生率上升"],
            ["Shorter working lives for young people", "年轻人的工作年限缩短"],
          ],
          [
            '"Longer lifespans, together with lower birth rates, have created a demographic challenge."',
            "寿命延长和出生率下降共同造成了人口挑战。",
          ],
        ],
        [
          ["Why do some people say that raising the pension age is not fair?", "为什么有些人认为提高退休年龄不公平？"],
          ["Some jobs are too hard physically to do at an older age", "有些工作体力消耗大，年纪大了干不动"],
          [
            ["Professors want to stop teaching at an earlier age", "教授们想更早停止教书"],
            ["People are not living any longer than before", "人们的寿命并没有比以前长"],
          ],
          [
            '"A university professor may be happy to keep teaching at sixty-six, whereas a person who builds houses or a nurse, whose work is hard on the body, may not be able to."',
            "教授六十六岁可能还乐意教书，而建筑工人或护士的工作很耗体力，可能干不动了。",
          ],
        ],
        [
          ["Which solution lets older employees stop working gradually?", "哪种办法让年长员工可以逐步停止工作？"],
          ["Flexible hours, so that they work less and less", "弹性工时，让他们逐步减少工作"],
          [
            ["Raising the age at which people receive a pension", "提高领取养老金的年龄"],
            ["Encouraging the immigration of young workers", "鼓励年轻劳动力移民"],
          ],
          [
            '"Others offer flexible hours, so that older employees can reduce their hours gradually instead of stopping all at once."',
            "灵活安排让年长员工逐步减少工作时间，而不是一下子完全停止。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-a-century-in-one-family",
      title: ["A Century of Change in One Family", "一个家庭的百年变迁"],
      body: `The grandmother of my mother, Wang Lan, was born in 1921 in a village in Shandong. She never went to school. Like most girls of her generation, she could not read or write, and she was married at sixteen to a man she had met only once. She had seven children, two of whom died as infants. She spent her whole life within twenty kilometers of the village where she was born.

Her son, my grandfather, was born in 1945, the year the war ended. He went to school for six years before he had to work on the family farm. Between 1960 and 1980, life was hard; there were years when the family hardly had enough to eat. Still, he made sure that all his children went to school. "He used to say that education was the only thing nobody could take away from you," my mother remembers.

My mother was born in 1972. She was the first person in the family to finish high school, and, in 1990, the first to go to university. She studied engineering in Shanghai, a city of skyscrapers that her grandmother could never have imagined. She married a man she had chosen herself, and they had one child: me.

I was born in 2005, in an apartment on the twentieth floor. I have never worked on a farm, and I have been to five countries. Wang Lan had never seen a car until she was thirty; I learned to use a tablet before I could read. I am studying in Singapore now, and I talk to my parents on video every evening.

When I think about these four lives, I am surprised by how dramatically my country has been transformed. In a single century, my family moved from a village without electricity to cities that are as modern as any in the world.

But not everything has improved. Wang Lan lived with her relatives all her life; she was never alone. My parents live a thousand kilometers from their brothers and sisters, and I see my grandparents only once a year. If Wang Lan had seen the way we live now, I wonder whether she would have wished to live like us, or felt sorry for us.`,
      grammar: [third],
      names: ["Wang", "Lan", "Shandong", "Shanghai", "Singapore"],
      questions: [
        [
          ["What was life like for Wang Lan?", "王兰的一生是怎样的？"],
          ["She never went to school and stayed near her village", "她从没上过学，一直生活在村子附近"],
          [
            ["She studied engineering in a big city", "她在大城市学习工程"],
            ["She chose her own husband at the age of twenty", "她二十岁时自己选择了丈夫"],
          ],
          [
            '"She never went to school... She spent her whole life within twenty kilometers of the village where she was born." It was the writer\'s mother who studied engineering.',
            "王兰没上过学，一辈子没离开出生地二十公里；学工程的是作者的母亲。",
          ],
        ],
        [
          ["Why did the grandfather make sure that his children went to school?", "祖父为什么一定要让孩子们上学？"],
          ["He believed that education could not be taken away", "他相信教育是别人夺不走的"],
          [
            ["The government paid him to send them there", "政府付钱让他送孩子上学"],
            ["He wanted them to work on the farm later", "他希望他们以后在农场干活"],
          ],
          ['"He used to say that education was the only thing nobody could take away from you."', "他常说教育是唯一谁也拿不走的东西。"],
        ],
        [
          ["What does the writer think has become worse?", "作者认为什么变得更糟了？"],
          ["Families now live far away from their relatives", "家人现在住得离亲戚很远"],
          [
            ["People travel to other countries less than before", "人们出国比以前少了"],
            ["Children learn to read at a later age", "孩子们识字的年龄更晚了"],
          ],
          [
            '"My parents live a thousand kilometers from their brothers and sisters, and I see my grandparents only once a year."',
            "作者的父母与兄弟姐妹相隔一千公里，作者一年只见祖父母一次，家人不再像过去那样生活在一起。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-end-of-an-empire",
      title: ["The End of an Empire", "帝国的终结"],
      body: `For about four hundred years, the Roman Empire was the strongest power in the Western world. At its largest, around the year 117, it stretched from Britain in the north to Egypt in the south, and from Spain in the west to the borders of Persia in the east. Roughly sixty million people, perhaps a quarter of the population of the world, lived under Roman rule.

Yet by 476, the western half of the empire had disappeared. In that year, a Germanic leader took power from the last emperor in Rome, a teenager called Romulus Augustulus, and did not choose a new one. Why did such a great empire fall?

Experts on history have argued about this question for centuries, and they have proposed dozens of explanations. Most now agree that there was no single cause. Instead, a number of problems came together and made one another worse.

The first was about power. In the third century alone, Rome had more than twenty emperors, many of whom lost their lives at the hands of their own soldiers. Constant wars inside the empire made the army and the economy weak.

The second was about money. Protecting such long borders required a huge army, which was very expensive. To pay for it, emperors raised taxes and reduced the amount of silver in their coins, which caused prices to rise rapidly.

The third was pressure from outside. From the late fourth century, Goths, Vandals and other groups crossed the borders, some of them running from invasions from farther east. Rome increasingly relied on these groups as allies and soldiers, but it could not always control them. In 410, an army of Goths took Rome itself, an event that the whole Mediterranean world could hardly believe.

It is worth emphasising that the half of the empire in the east, with its capital at Constantinople, survived for nearly another thousand years, until 1453. For the people who lived there, the Roman Empire had not ended at all. This reminds us that the "fall" of an empire is often not a sudden end but a slow change.`,
      names: [
        "Roman",
        "Western",
        "Britain",
        "Egypt",
        "Spain",
        "Persia",
        "Germanic",
        "Rome",
        "Romulus",
        "Augustulus",
        "Goths",
        "Vandals",
        "Mediterranean",
        "Constantinople",
      ],
      glossed: ["emperor", "emperors"],
      questions: [
        [
          ["What happened in 476?", "476 年发生了什么？"],
          ["The last emperor in the west was removed and not replaced", "西部最后一位皇帝被废，且无人接替"],
          [
            ["Rome was captured by an army of Goths", "罗马被哥特人的军队攻占"],
            ["The empire reached its largest size", "帝国的疆域达到最大"],
          ],
          [
            '"In that year, a Germanic leader took power from the last emperor in Rome... and did not choose a new one." The Goths took Rome in 410.',
            "476 年一位日耳曼首领废黜了罗马最后一位皇帝且不再另立；哥特人攻占罗马是在 410 年。",
          ],
        ],
        [
          ["According to most historians, why did the western empire fall?", "大多数历史学家认为西罗马帝国为什么灭亡？"],
          ["A number of problems combined; there was no single cause", "多种问题叠加，没有单一原因"],
          [
            ["Its army was always too small to fight", "它的军队一直太小，无法作战"],
            ["The emperors moved the capital to the east", "皇帝们把首都迁到了东方"],
          ],
          [
            '"Most now agree that there was no single cause. Instead, a number of problems came together and made one another worse."',
            "多数历史学家认为没有单一原因，而是政治、经济和外部压力等问题相互叠加、彼此加剧。",
          ],
        ],
        [
          ["What does the survival of the eastern half show?", "东半部帝国的延续说明了什么？"],
          ['The "fall" of an empire can be a slow transformation', "帝国的“衰亡”可能是缓慢的转变"],
          [
            ["The western half was stronger than the eastern", "西半部比东半部更强大"],
            ["Empires always end suddenly and completely", "帝国总是突然而彻底地终结"],
          ],
          [
            "\"This reminds us that the 'fall' of an empire is often not a sudden end but a slow change.\"",
            "东罗马又延续了近千年，这提醒我们帝国的“灭亡”往往不是突然崩溃，而是缓慢的转变。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-refugees-who-rebuilt-a-town",
      title: ["Refugees Who Rebuilt a Town", "重建小镇的难民"],
      body: `In 2010, the small hill town of Montelago was dying. Its population had fallen from three thousand to under eight hundred, most of them elderly. Half the houses were empty, the school was about to close, and the last baker had retired.

Then the mayor proposed something that surprised everyone. At that time, thousands of refugees running from war and violence were arriving by boat on the coast nearby, and the government was looking for places to house them. Instead of rejecting them, as many towns did, Montelago offered to welcome two hundred.

Many residents were against the idea. Some were afraid of crime; others worried that the new inhabitants would take their jobs or change the character of the town. At a tense public meeting, one man insisted that the refugees "would never adapt to our way of life". The mayor acknowledged these fears, but he maintained that without new inhabitants, the town would soon disappear.

The first families arrived from Syria, Afghanistan, Eritrea and Nigeria. The town gave them empty houses, which they restored themselves with help from local workers. Their children enrolled at the school, which stayed open. Adults took Italian classes, and those who had worked with wood, made clothes or cooked in their own countries opened small shops and restaurants.

Not everything went well. Some refugees left for larger cities or other countries, and people on both sides often did not understand each other. Money from the government was sometimes delayed for months, and the town found it hard to pay its bills.

Nevertheless, ten years later, the population had risen to more than a thousand. The school had more pupils than at any time since 1985. Tourists came to eat at the new restaurants, and journalists came to write about the town.

The man who had spoken against the plan at the meeting now buys his bread from a baker from Syria. "I was wrong," he admits. "If they hadn't come, there would be no town left. They didn't change us. They saved us."`,
      grammar: [third],
      names: ["Montelago", "Syria", "Afghanistan", "Eritrea", "Nigeria", "Italian"],
      questions: [
        [
          ["What problem did Montelago have in 2010?", "2010 年蒙特拉戈面临什么问题？"],
          ["Its population was falling and growing older", "人口在减少，并且日益老龄化"],
          [
            ["It had too many new inhabitants to house", "新居民太多，住不下"],
            ["It had no space left for new houses", "已经没有空地建新房"],
          ],
          [
            '"Its population had fallen from three thousand to under eight hundred, most of them elderly. Half the houses were empty."',
            "小镇人口从三千降到不足八百，大多是老人，一半的房子空着。",
          ],
        ],
        [
          ["What did the man at the public meeting insist?", "那位男子在公众会议上坚持什么观点？"],
          ["That the refugees would never adapt to local life", "难民永远无法适应当地的生活方式"],
          [
            ["That the town badly needed new inhabitants", "小镇急需新居民"],
            ["That the school should close at once", "学校应该马上关闭"],
          ],
          [
            "He \"insisted that the refugees 'would never adapt to our way of life'\". It was the mayor who said the town needed new inhabitants.",
            "他坚称难民永远无法适应当地生活；认为小镇需要新居民的是镇长。",
          ],
        ],
        [
          ["How does the man feel now?", "这位男子现在怎么想？"],
          ["He admits he was wrong and thinks they saved the town", "他承认自己错了，认为是难民救了小镇"],
          [
            ["He still believes they changed the town for the worse", "他仍然认为难民让小镇变糟了"],
            ["He has decided to move to a larger city", "他决定搬到更大的城市去"],
          ],
          [
            '"I was wrong... If they hadn\'t come, there would be no town left... They saved us."',
            "他承认自己错了：要不是难民到来，小镇早就不存在了。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-measuring-equality",
      title: ["Measuring Equality", "衡量平等"],
      body: `How much equality is there in a society? It sounds like a simple question, but answering it is harder than it seems.

The most common measure of the inequality of income is the Gini coefficient. It takes its name from Corrado Gini, an Italian who developed it in 1912. It is a number between 0 and 1. A score of 0 would mean complete equality: everyone has exactly the same income. A score of 1 would mean that one person has all the income and everyone else has nothing.

In fact, no country is close to either end. Countries such as Slovakia, Slovenia and Norway have scores of about 0.25, which means that income is shared in a relatively fair way. South Africa, on the other hand, has one of the highest scores in the world, about 0.63, in part because of decades of discrimination against black people. The United States and China both score around 0.4.

However, the Gini coefficient has its problems. Two countries with the same score can be very different. Furthermore, it measures income, the money people earn each year, and not wealth, the things and money that people own. Wealth is usually shared in a far less fair way than income: in many countries, the richest tenth of the population own more than half of all wealth.

For this reason, experts increasingly use a number of measures together. Some compare the income of the richest tenth with that of the poorest tenth. Others look beyond money, at differences in life expectancy, education and access to health care between groups. The United Nations, for example, publishes a measure that adjusts the level of development of each country for inequality.

Why does any of this matter? Research suggests that societies with great inequality usually have lower levels of trust, worse health and less social mobility, meaning that children born poor find it harder to get out of poverty. Nevertheless, experts dispute how much inequality a society should accept, and what governments should do about it. Measuring equality is only the beginning; deciding what to do with the numbers is a question for politics.`,
      names: ["Gini", "Corrado", "Italian", "Slovakia", "Slovenia", "Norway", "South", "Africa", "United", "States", "China", "Nations"],
      glossed: ["coefficient", "mobility"],
      questions: [
        [
          ["What would a Gini score of 0 mean?", "基尼系数为 0 意味着什么？"],
          ["Everyone has exactly the same income", "每个人的收入完全相同"],
          [
            ["One person has all of the income", "一个人拥有全部收入"],
            ["Nobody in the country has any income", "这个国家没有人有收入"],
          ],
          [
            '"A score of 0 would mean complete equality: everyone has exactly the same income." A score of 1 means one person has everything.',
            "0 表示完全平等，人人收入相同；1 表示一个人拥有全部收入。",
          ],
        ],
        [
          ["What is one limit of the Gini coefficient?", "基尼系数有什么局限？"],
          ["It measures income, not wealth", "它衡量的是收入，而不是财富"],
          [
            ["It only works for wealthy countries", "它只适用于富裕国家"],
            ["It cannot be calculated for large countries", "大国无法计算它"],
          ],
          [
            '"It measures income, the money people earn each year, and not wealth, the things and money that people own."',
            "基尼系数衡量的是每年的收入，而不是人们拥有的财富。",
          ],
        ],
        [
          ["According to research, what tends to happen in very unequal societies?", "研究表明，在非常不平等的社会里往往会出现什么情况？"],
          ["Trust is lower and health is worse", "信任度更低，健康状况更差"],
          [
            ["Children born poor usually become rich", "出身贫困的孩子通常会变富"],
            ["People trust one another more than elsewhere", "人们比其他地方更信任彼此"],
          ],
          [
            '"Societies with great inequality usually have lower levels of trust, worse health and less social mobility."',
            "非常不平等的社会往往信任度低、健康差，社会流动性也小。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-how-a-law-changed-daily-life",
      title: ["How a Law Changed Daily Life", "一部法律如何改变了日常生活"],
      body: `On 29 March 2004, Ireland became the first country in the world to ban smoking inside all workplaces, such as restaurants, offices and pubs, the places where people in Ireland meet to drink.

Not many people believed that it would work. The pub was at the heart of Irish social life, and for generations, a cigarette and a drink had gone together. Owners of pubs warned that customers would stay at home and that thousands of jobs would be lost. Some people in politics predicted that most people would not follow the law, and that the police would not be able to make them.

The government made an argument about health. Studies had shown that people who worked in pubs, breathing the smoke of other people for eight hours a day, had a much higher risk of disease. The minister of health insisted that every worker had the right to breathe clean air, and that this right was more important than the right of customers to smoke.

To the surprise of almost everyone, people followed the law from the first day. Within a year, surveys showed that more than ninety percent of pubs were following the rules. People who smoked adapted by going outside, and many pubs built areas with roofs for them. Public opinion changed considerably: a majority of people, and many people who smoked, came to support the ban.

The effects on health were significant. Studies found that the air in pubs became dramatically cleaner, and that the number of people taken to hospital with heart problems fell in the following years. Furthermore, the number of people who smoke in Ireland declined, in part because it became harder to smoke with friends.

The example of Ireland spread quickly. Within a few years, Norway, Italy, Britain, France and many other countries had introduced similar laws, and today public places without smoke are normal in much of the world.

The story shows how a law can change not only behaviour but also social norms. Twenty years later, most young Irish people cannot imagine a pub full of smoke. If someone started smoking in a restaurant today, the other customers would be surprised, just as people in 2003 would have been surprised by the idea of a pub without smoke.`,
      names: ["March", "Ireland", "Irish", "Norway", "Italy", "Britain", "France"],
      glossed: ["pub", "pubs"],
      questions: [
        [
          ["Why did owners of pubs oppose the law?", "酒吧老板为什么反对这项法律？"],
          ["They feared that customers would stay at home", "他们担心顾客会待在家里不来"],
          [
            ["They thought pubs would become too crowded", "他们认为酒吧会变得太拥挤"],
            ["They wanted to ban smoking in offices first", "他们想先在办公室禁烟"],
          ],
          [
            '"Owners of pubs warned that customers would stay at home and that thousands of jobs would be lost."',
            "酒吧老板警告说顾客会待在家里，成千上万的工作岗位会丢失。",
          ],
        ],
        [
          ["What was the main argument of the government?", "政府的主要论点是什么？"],
          ["Every worker had the right to breathe clean air", "每个工作者都有呼吸清洁空气的权利"],
          [
            ["Smoking made pubs too expensive for customers", "吸烟让酒吧对顾客来说太贵了"],
            ["Most customers wanted to stop smoking", "大多数顾客想戒烟"],
          ],
          [
            '"The minister of health insisted that every worker had the right to breathe clean air, and that this right was more important than the right of customers to smoke."',
            "卫生部长坚持认为，工作者呼吸清洁空气的权利比顾客吸烟的权利更重要。",
          ],
        ],
        [
          ["What happened after the law was introduced?", "法律实施后发生了什么？"],
          ["Most pubs followed the rules, and opinion changed", "大多数酒吧遵守规定，舆论也改变了"],
          [
            ["The police could not make people follow it", "警察无法让人们遵守它"],
            ["Thousands of pubs closed within a year", "一年内数千家酒吧关门"],
          ],
          [
            '"Within a year, surveys showed that more than ninety percent of pubs were following the rules... a majority of people, and many people who smoked, came to support the ban."',
            "一年内九成以上的酒吧遵守规定，大多数人（包括许多吸烟者）转而支持禁令。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-rise-of-living-alone",
      title: ["The Rise of Living Alone", "独居的兴起"],
      body: `For most of human history, living alone was rare and usually seen as sad. People lived with their parents until they married, and then with their own children, often in houses shared by three generations. Today, in many wealthy countries, more than a quarter of all households consist of a single person. In some Scandinavian cities, the figure is close to half. The same trend is now visible in China, Japan and South Korea, where many millions of people live on their own.

Several forces lie behind this change. The most obvious is money: living alone is expensive, and it only becomes common when large numbers of people can afford their own home. Another is the changing role of women. As more women have entered higher education and work that pays well, they have gained the freedom to delay marriage, to leave bad relationships and to live on their own. People are also living longer, and many elderly people, especially women whose husbands have died, now spend the last decades of their lives alone rather than moving in with their children.

There are also cultural reasons. In many societies, independence has become a value in itself. For a young professional, having your own flat is a sign of being an adult and of success, not of failure. Technology has made living alone easier and less isolated: you can order dinner, watch a film and talk to your friends without leaving your sofa.

Not everyone sees the trend as positive. Critics warn that living alone can lead to loneliness, which research has connected with depression, heart disease and early death. Elderly people who live alone may have nobody to notice if they fall ill. And households of one person use more energy, land and resources per person than larger ones.

Yet researchers who have studied people who live alone often find a more complex picture. Many of them are not isolated at all. In fact, some studies suggest that people who live alone are more likely than married people to spend time with friends, go to public events and join clubs. Living alone, they argue, does not always mean being alone.

Governments and cities are now starting to adapt. Some are building smaller flats with shared kitchens and gardens, designed to combine privacy with community. Others run plans that connect older people who live alone with volunteers or students. Whatever we think of it, the household of one seems likely to remain a permanent feature of modern life.`,
      names: ["Scandinavian", "China", "Japan", "South", "Korea"],
      questions: [
        [
          ["What is the most obvious reason for the rise of living alone?", "独居增多最明显的原因是什么？"],
          ["More people can afford their own home", "更多人买得起或租得起自己的住处"],
          [
            ["Families have become less friendly", "家庭变得不那么友好了"],
            ["Governments have encouraged it with laws", "政府用法律加以鼓励"],
          ],
          [
            '"The most obvious is money: living alone is expensive, and it only becomes common when large numbers of people can afford their own home."',
            "最明显的原因是钱：独居很贵，只有大量的人负担得起自己的住处时才会普遍。",
          ],
        ],
        [
          ["What worry do critics have about living alone?", "批评者对独居有什么担忧？"],
          ["It can lead to loneliness and health problems", "它可能导致孤独和健康问题"],
          [
            ["It makes people work less hard", "它让人工作不努力"],
            ["It causes the price of food to rise", "它导致食品价格上涨"],
          ],
          [
            '"Critics warn that living alone can lead to loneliness, which research has connected with depression, heart disease and early death."',
            "批评者警告，独居可能导致孤独，而研究把孤独与抑郁、心脏病和早亡联系在一起。",
          ],
        ],
        [
          ["What have some studies found about people who live alone?", "一些研究对独居者有什么发现？"],
          ["They may spend more time with friends and at public events", "他们可能花更多时间和朋友相处、参加公共活动"],
          [
            ["They almost never leave their homes", "他们几乎从不出门"],
            ["They are always younger than married people", "他们总是比已婚者年轻"],
          ],
          [
            '"People who live alone are more likely than married people to spend time with friends, go to public events and join clubs."',
            "独居者比已婚者更可能和朋友相处、参加公共活动和加入俱乐部。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-falling-birth-rate",
      title: ["The Falling Birth Rate", "下降的出生率"],
      body: `For most of the twentieth century, governments worried that the world had too many people. Today, many of them worry about the opposite. In more than half of all countries, women now have on average less than 2.1 children, the number needed to keep a population steady without immigrants. In South Korea, the figure has dropped below one, the lowest in the world. Japan, Italy, Spain and China all show similar trends.

The reasons are complex, and they vary from place to place, but several appear again and again. One is economic. Raising children has become extremely expensive, especially in cities, where housing costs are high and parents often feel they must pay for private lessons to help their children compete. Another is the changing position of women. As women have gained access to education and careers, many have chosen to delay having children or to have smaller families. Where workplaces are not flexible and mothers are still expected to do most of the housework and care of children, the cost of having a child can feel especially heavy.

There are also deeper cultural shifts. Marriage happens later than it used to, or not at all, and in many societies, children are still mostly born to married couples. Young people increasingly see having children as one possible choice among many, rather than an expected stage of life.

The consequences of low birth rates take decades to appear, but they are serious. As the number of young people falls and people live longer, the share of elderly citizens rises. A smaller number of workers must support more retired people through taxes and pensions. Schools close in rural areas, and some villages are left with only old residents. Experts on the economy worry about labour shortages and slower growth.

Governments have tried many responses. Some offer generous cash payments for each new baby, longer parental leave or free care for young children. The results have usually been modest: such policies may encourage some families to have children earlier, or to have one more, but they rarely turn the overall trend around.

Other countries rely on immigrants to keep their workforce growing, a choice that brings its own political debates. Many experts now argue that, rather than trying to return to the past, societies must adapt to a future with less young people: by helping older people stay healthy and active for longer, by making better use of technology, and by making it easier for those who do want children to have them.`,
      names: ["South", "Korea", "Japan", "Italy", "Spain", "China", "Nordic"],
      glossed: ["pensions", "parental"],
      questions: [
        [
          ["Why is 2.1 children an important number?", "为什么 2.1 个孩子是个重要的数字？"],
          ["It keeps a population stable without immigration", "不靠移民也能保持人口稳定"],
          [
            ["It is the average in South Korea", "它是韩国的平均数"],
            ["It is the number most families want", "它是大多数家庭想要的数量"],
          ],
          [
            '"2.1 children, the number needed to keep a population steady without immigrants."',
            "2.1 个孩子，是不靠移民保持人口稳定所需的数字。",
          ],
        ],
        [
          ["What has been the effect of cash payments for new babies?", "新生儿现金补贴的效果如何？"],
          ["Usually modest, rarely reversing the trend", "通常效果有限，很少能扭转趋势"],
          [
            ["Birth rates have doubled", "出生率翻了一倍"],
            ["Families have stopped having children", "家庭不再生孩子了"],
          ],
          ['"The results have usually been modest ... they rarely turn the overall trend around."', "效果总体有限，很少能扭转整体趋势。"],
        ],
        [
          ["What do many experts argue societies must do?", "许多专家认为社会应该怎么做？"],
          ["Adapt to a future with fewer young people", "适应年轻人更少的未来"],
          [
            ["Return to the large families of the past", "回到过去的大家庭"],
            ["Stop people from retiring", "不让人们退休"],
          ],
          ['"Societies must adapt to a future with less young people."', "社会必须适应年轻人更少的未来。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-why-people-volunteer",
      title: ["Why People Give Their Time", "人们为什么奉献时间"],
      body: `Every week, millions of people around the world work without pay. They coach football teams for children, serve meals in shelters for the homeless, read to elderly people in care homes, clean beaches, answer phones for help lines and rescue people lost in the mountains. In some countries, more than a third of adults say they volunteer regularly. Many experts have long found this strange. If people act mainly in their own interest, why would so many give away their time for nothing?

Part of the answer is that volunteering is not entirely without reward. Surveys regularly show that volunteers say they are happier and more satisfied with their lives than people who do not volunteer. Some studies suggest that regular volunteering is connected to better physical health and even a longer life, particularly among older adults. Experiments in which people were chosen by chance to spend money or time on others have also found that giving tends to make people happier than spending on themselves.

Researchers who study volunteers have identified several different motives. Some people are driven mainly by their values: a sense that it is right to help others, often connected to religious belief or family tradition. Others want to learn new skills or gain experience that will help their careers; for young people, volunteering can be a way into a profession. Some are looking for social contact and a sense of belonging. And some volunteer in order to deal with their own difficulties, for example by supporting others who face an illness they have experienced themselves.

Understanding these motives matters because volunteers who feel their needs are being met tend to stay longer. Organisations that rely on volunteers have learned that it is not enough simply to give people tasks. Volunteers want to feel that their work makes a difference, that they are appreciated and that they are part of a team.

In many countries, the nature of volunteering is changing. Not as many people now commit to the same organisation every week for years. Instead, many prefer shorter, more flexible forms of help, such as a single day cleaning a park or a few hours of online support.

Some critics warn that governments may come to depend too much on free work to provide services that should be paid for with public money. But for most volunteers, the experience is simply part of a good life. As one volunteer at a food bank put it, "I come here to help other people, but to be honest, I think I get more out of it than they do."`,
      glossed: ["shelters", "volunteering"],
      questions: [
        [
          ["Why did experts find volunteering strange?", "专家为什么觉得志愿服务很奇怪？"],
          ["People who act in their own interest would not give away time for nothing", "只顾自身利益的人不会白白奉献时间"],
          [
            ["Volunteers are usually paid more than workers", "志愿者通常比工人挣得多"],
            ["Volunteering makes people less happy", "志愿服务让人更不开心"],
          ],
          [
            '"If people act mainly in their own interest, why would so many give away their time for nothing?"',
            "如果人们主要为自己的利益行事，为什么那么多人会无偿奉献时间？",
          ],
        ],
        [
          ["What helps volunteers stay longer with an organisation?", "什么能让志愿者在一个组织里待得更久？"],
          ["Feeling that their needs are met and their work matters", "感到自己的需要得到满足，工作有意义"],
          [
            ["Being given as many tasks as possible", "被分配尽可能多的任务"],
            ["Working alone without a team", "不与团队合作，独自工作"],
          ],
          ['"Volunteers who feel their needs are being met tend to stay longer."', "感到自己需要得到满足的志愿者往往待得更久。"],
        ],
        [
          ["How is volunteering changing in many countries?", "在许多国家，志愿服务正在发生什么变化？"],
          ["People prefer shorter, more flexible kinds of help", "人们更喜欢时间短、更灵活的帮助方式"],
          [
            ["People now volunteer only for the government", "人们现在只为政府做志愿者"],
            ["Volunteers must now work every day", "志愿者现在必须每天工作"],
          ],
          [
            '"Many prefer shorter, more flexible forms of help, such as a single day cleaning a park."',
            "许多人更喜欢时间短、更灵活的帮助方式，比如花一天打扫公园。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-grandparents-who-raise-children",
      title: ["Grandparents who raise children", "抚养孩子的祖父母"],
      body: `In a small village in the hills of Sichuan, a woman of seventy wakes at six every morning to cook breakfast for her two grandchildren, walks them to school and then spends the day working in her fields. Her son and his wife live more than a thousand kilometres away, working in a factory in a coastal city. They come home once a year, for the Spring Festival. The children talk to them by video call on Sunday evenings.

Her situation is far from unusual. Over the past forty years, hundreds of millions of people in China have moved from the countryside to the cities in search of work. For many of them, bringing their children with them has been difficult. City housing is expensive, working hours are long, and until recently, children without local registration often found it hard to get a place in a city school. As a result, millions of children have grown up in their home villages, cared for mainly by their grandparents. They are often called "left-behind children".

China is not the only country where this happens. In the Philippines, Mexico, Moldova and many other countries, large numbers of parents work abroad and send money home, while grandparents or other relatives look after the children. The money they send can make a great difference, paying for better food, school fees and new houses.

But researchers have found that growing up apart from their parents can also have costs. Studies in China have found that left-behind children, on average, are more likely to feel lonely and anxious and to have difficulties at school, although many do well. A great deal depends on the quality of care at home and on how often the children can speak to their parents. Grandparents themselves face heavy demands. Many are old and in poor health, and some have had little education, which makes it hard for them to help with homework.

Governments and communities have responded in various ways. In China, rules on city school places have been relaxed in many areas, and some villages have opened centres where children can do homework, play and talk to volunteers after school. Cheaper phones and video calls have made it much easier for families to stay in touch. Some parents have chosen to return to work in towns nearer home, as new factories have opened in inland provinces.

The story of left-behind children is, in many ways, the story of modern development: of families making hard choices so that the next generation can have a better life. It is also a reminder of the quiet work done by grandparents, who in many parts of the world are holding families together.`,
      names: ["Sichuan", "Spring", "Festival", "China", "Philippines", "Mexico", "Moldova"],
      glossed: ["coastal", "registration", "left-behind", "inland", "provinces"],
      questions: [
        [
          ["Why did many parents leave their children in the village?", "为什么许多父母把孩子留在村里？"],
          ["City housing was expensive and school places were hard to get", "城市住房贵，学位难找"],
          [
            ["The children did not want to go to the city", "孩子们不想去城里"],
            ["Village schools were better than city schools", "村里的学校比城里的好"],
          ],
          [
            '"City housing is expensive, working hours are long, and until recently, children without local registration often found it hard to get a place in a city school."',
            "城市住房贵，工作时间长，而且直到最近，没有本地户籍的孩子往往很难在城里上学。",
          ],
        ],
        [
          ["What have studies found about left-behind children?", "研究对留守儿童有什么发现？"],
          ["On average, they are more likely to feel lonely and anxious", "平均来说，他们更容易感到孤独和焦虑"],
          [
            ["They always do worse at school", "他们在学校总是表现更差"],
            ["They are happier than other children", "他们比其他孩子更快乐"],
          ],
          [
            '"Left-behind children, on average, are more likely to feel lonely and anxious and to have difficulties at school, although many do well."',
            "平均来说，留守儿童更容易感到孤独焦虑、在学习上遇到困难，不过许多孩子表现很好。",
          ],
        ],
        [
          ["Why do some grandparents find it hard to help with homework?", "为什么一些祖父母很难辅导作业？"],
          ["Some have had little education", "有些人受教育很少"],
          [
            ["They do not live with the children", "他们不和孩子住在一起"],
            ["The schools do not give homework", "学校不布置作业"],
          ],
          ['"Some have had little education, which makes it hard for them to help with homework."', "有些人受教育很少，很难辅导作业。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-art-of-the-queue",
      title: ["The art of the queue", "排队的学问"],
      body: `Few things reveal the habits of a society as clearly as the way people wait in line. In Britain, queuing is often described as a national pastime, and pushing in front of others is considered one of the worst forms of bad manners. In other places, a crowd at a ticket window may look more like a gentle struggle, with the strongest or quickest reaching the front first. Yet almost every society has rules about waiting, even when they are not written down.

Researchers who study queues point out that a line is a small social system. It works because people accept a simple principle: those who arrive first should be served first. In one famous experiment in New York, researchers asked people waiting in lines to let them in. Even when the person asking had a reason, many in the line complained, and those just behind the place where the person tried to enter complained most of all. People seem to care about fairness, not just about their own time.

Waiting also has a strong psychological side. Studies show that people judge a wait not only by how long it takes but by how it feels. Time spent doing nothing seems longer than time spent occupied, which is why some airports made passengers walk further to collect their bags: complaints fell even though the total time stayed the same. Uncertain waits feel longer than waits whose length is known, so many systems now display the expected waiting time. Unfair waits, in which someone who arrived later is served earlier, feel longest of all.

Businesses and governments have developed many ways to manage lines. A single line that feeds several counters, common in banks and post offices, is considered fairer than separate lines in front of each one, because no one ends up in a slow line by bad luck. Theme parks sell tickets that let visitors skip the line for an extra price, which raises questions about whether time should be something you can buy.

Technology is changing waiting once again. Apps let people order food or book a place at a doctor and arrive only when it is their turn. Online systems for popular concerts place fans in virtual queues of hundreds of thousands. In China, a long line outside a new restaurant is sometimes seen as proof that the food is good, and some businesses have even been accused of paying people to stand in line.

Whatever form it takes, the queue reflects a basic social agreement: that strangers can share limited resources in peace, as long as everyone believes the rules are fair.`,
      names: ["Britain", "New", "York", "China"],
      glossed: ["queue", "queues", "queuing", "pastime", "counters", "virtual"],
      questions: [
        [
          ["What principle makes a queue work?", "排队靠什么原则运转？"],
          ["Those who arrive first should be served first", "先到的人先接受服务"],
          [
            ["The strongest people go first", "最强壮的人先走"],
            ["Older people are always served first", "老年人总是优先"],
          ],
          ['"People accept a simple principle: those who arrive first should be served first."', "人们接受一个简单的原则：先到先得。"],
        ],
        [
          ["Why did some airports make passengers walk further?", "为什么一些机场让乘客多走路？"],
          ["Time spent doing something feels shorter than time spent doing nothing", "有事可做的时间感觉比无所事事的时间短"],
          [
            ["To make the airport busier", "为了让机场更热闹"],
            ["To sell more food to passengers", "为了向乘客多卖食物"],
          ],
          [
            '"Time spent doing nothing seems longer than time spent occupied ... complaints fell even though the total time stayed the same."',
            "无所事事的时间显得比有事做的时间长，尽管总时间不变，投诉却减少了。",
          ],
        ],
        [
          ["Why is one line feeding several counters considered fairer?", "为什么一条队通向多个窗口被认为更公平？"],
          ["No one ends up in a slow line by bad luck", "没人会因运气不好排进慢队"],
          [
            ["It is always shorter", "它总是更短"],
            ["People can buy a place at the front", "人们可以买前面的位置"],
          ],
          ['"No one ends up in a slow line by bad luck."', "没人会因为运气不好而排进慢的队伍。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-why-we-keep-pets",
      title: ["Why we keep pets", "我们为什么养宠物"],
      body: `In many countries, more homes now have a pet than have a child. Dogs, cats, fish, birds and rabbits share the homes of hundreds of millions of families, and spending on pet food, toys and medical care has grown into an industry worth more than two hundred billion dollars a year. In Chinese cities, where owning a pet was once rare, the number of cats and dogs kept as pets has grown fast over the past twenty years. Why do so many people choose to share their lives with animals?

The history of pets is long. Dogs were the first animals to live with humans, probably descended from wolves that began to follow human groups more than fifteen thousand years ago. Cats arrived later, probably attracted to early villages by the mice that ate the grain farmers kept. Over time, the relationship became more than practical.

Today, most pets in wealthy countries do no work at all. Their value is emotional. Many owners describe their pets as members of the family, and surveys suggest that a majority talk to their animals, celebrate their birthdays and let them sleep on the bed. Psychologists point out that pets offer something that human relationships do not always provide: constant attention, love that does not judge and a reason to keep a daily routine.

There is some evidence that pets are good for our health. Dog owners, who must walk their animals, tend to be more active. Several studies have found that owning a dog is connected with a lower risk of heart disease, although it is hard to be sure whether dogs cause better health or whether healthier people are more likely to own dogs. Animals are also used in hospitals, schools and care homes, where visits from dogs can calm anxious patients and encourage children who struggle with reading.

The growth in the number of pets also reflects wider social changes. As people marry later, have smaller families and more often live alone, pets fill some of the space once occupied by human relationships. For many older people living alone, a cat or a dog provides company and a sense of purpose.

Keeping pets also raises questions. Some breeds have been bred for their looks in ways that cause them health problems, such as dogs with flat faces that struggle to breathe. Many animals are abandoned when owners lose interest or move house. And pets have a cost to the environment, since the meat they eat requires land and energy. Being a responsible owner, most experts agree, means treating a pet not as a toy or a fashion but as a living being with needs of its own.`,
      names: ["Chinese"],
      glossed: ["descended", "wolves", "grain", "graves", "affection", "constant", "breeds", "bred", "abandoned"],
      questions: [
        [
          ["Why did cats probably first come to live near humans?", "猫最初为什么可能来到人类附近生活？"],
          ["They were attracted by mice that ate the grain farmers kept", "它们被吃储存粮食的老鼠吸引"],
          [
            ["Farmers caught them in the forest", "农民在森林里抓到它们"],
            ["They followed groups of hunters", "它们跟随狩猎的人群"],
          ],
          [
            '"Cats arrived later, probably attracted to early villages by the mice that ate the grain farmers kept."',
            "猫后来才出现，可能是被早期农村里偷吃储粮的老鼠吸引来的。",
          ],
        ],
        [
          ["Why is it hard to be sure that dogs improve health?", "为什么很难确定狗能改善健康？"],
          ["Healthier people may be more likely to own dogs", "更健康的人可能更愿意养狗"],
          [
            ["Dogs often make their owners ill", "狗常常让主人生病"],
            ["No studies have looked at dog owners", "没有研究关注养狗的人"],
          ],
          [
            '"It is hard to be sure whether dogs cause better health or whether healthier people are more likely to own dogs."',
            "很难确定是狗带来了更好的健康，还是更健康的人更可能养狗。",
          ],
        ],
        [
          ["What problem do some flat-faced dogs have?", "一些扁脸狗有什么问题？"],
          ["They struggle to breathe", "它们呼吸困难"],
          [
            ["They cannot see well", "它们看不清楚"],
            ["They refuse to eat meat", "它们不肯吃肉"],
          ],
          ['"Dogs with flat faces that struggle to breathe."', "扁脸的狗呼吸困难。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-cities-built-for-bikes",
      title: ["Cities built for bicycles", "为自行车而建的城市"],
      body: `In Copenhagen, the capital of Denmark, more people travel to work or school by bike than by car. In Amsterdam, there are more bikes than residents. Yet these cities were not always like this. In the years after 1960, both were filling with cars, and plans were made to build large roads through their historic centres.

What changed? In the Netherlands, a turning point came around 1972. The number of people killed on the roads had risen fast, and more than four hundred of them in a single year were children. Parents organised protests under the slogan "Stop the child murder", and the oil crisis of 1973 made people think again about their dependence on cars. Over the following decades, Dutch cities built networks of separate cycle paths, reduced speed limits and designed streets in which cars had to share space and move slowly.

The lesson from these cities is that people cycle when it feels safe and easy, not only when they are especially fit or committed to the environment. Painted lines on a busy road do not make most people feel safe. Separate lanes, protected from traffic by kerbs, do. Studies have found that when cities build connected networks of protected lanes, the number of cyclists rises quickly, including older people, women and children, who are often the first to stop cycling when roads feel dangerous.

China offers a different story. Around 1985, it was known as the "kingdom of bikes", and millions of people rode to work every day in Beijing and Shanghai. As incomes rose, many switched to cars, and bike lanes were made narrower or removed. In recent years, however, shared bikes that can be unlocked with a phone, and electric bikes, have brought cycling back to Chinese streets in large numbers, and cities such as Beijing have built new cycle paths.

People in favour of cycling point to many benefits. Bikes take up far less space than cars, produce no emissions and are cheap to buy and use. Regular cycling improves health; one large British study found that people who cycled to work had a much lower risk of heart disease and cancer than those who drove.

Not everyone is convinced. Shop owners sometimes fear that removing parking will cost them customers, although research often finds that people who arrive on foot or by bike visit more often and spend as much over a month. But the examples of Copenhagen and Amsterdam show that the shape of a city is not fixed. With political will and careful design, streets can be changed to serve people rather than cars.`,
      names: ["Copenhagen", "Denmark", "Amsterdam", "Netherlands", "Dutch", "China", "Beijing", "Shanghai", "Chinese", "British"],
      glossed: ["unlocked", "cycle", "cycling", "cyclists", "commuters", "slogan", "kerbs", "emissions", "resent"],
      questions: [
        [
          ["What happened in the Netherlands in the early 1970s?", "二十世纪七十年代初荷兰发生了什么？"],
          ["Parents protested about the number of children killed on the roads", "父母抗议道路上死亡的儿童太多"],
          [
            ["The government banned all cars", "政府禁止了所有汽车"],
            ["Bicycles became too expensive", "自行车变得太贵"],
          ],
          [
            '"More than four hundred of them in a single year were children. Parents organised protests."',
            "一年里有四百多名死者是儿童，父母们组织了抗议。",
          ],
        ],
        [
          ["What makes most people feel safe enough to cycle?", "什么让大多数人觉得骑车足够安全？"],
          ["Separate lanes protected from traffic", "与车流隔开、受到保护的车道"],
          [
            ["Painted lines on busy roads", "繁忙道路上画的线"],
            ["Wearing bright clothes", "穿颜色鲜艳的衣服"],
          ],
          ['"Separate lanes, protected from traffic by kerbs, do."', "用路缘石或停放的汽车与车流隔开的独立车道才能做到。"],
        ],
        [
          ["What brought cycling back to Chinese streets?", "什么让骑车重新回到了中国的街头？"],
          ["Shared bikes unlocked by phone and electric bikes", "用手机开锁的共享单车和电动车"],
          [
            ["A ban on cars in every city", "每个城市都禁止汽车"],
            ["Lower prices for oil", "油价下降"],
          ],
          [
            '"Shared bikes that can be unlocked with a phone, and electric bikes, have brought cycling back to Chinese streets."',
            "用手机就能开锁的共享单车和电动自行车，让骑车重新回到了中国街头。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-starting-again-abroad",
      title: ["Starting again abroad", "在国外重新开始"],
      body: `Around the world, about two hundred and eighty million people live in a country other than the one in which they were born. Some moved for work or study, some to join family, and some to escape war or persecution. Their stories are very different, but many of them share a common experience: the challenge of starting life again in a new place.

Researchers often describe the reasons for migration in terms of "push" and "pull" factors. Push factors drive people away from home: poverty, unemployment, conflict, discrimination or natural disasters. Pull factors attract them to a new country: higher wages, better schools, safety, or relatives who have already settled there. Most migrants move for a mixture of reasons, and most move to nearby countries rather than across the world.

Arriving in a new country brings many difficulties. Learning a new language can take years, and without it, finding work, dealing with the government and making friends are all harder. Qualifications earned at home are often not recognised, so a doctor or an engineer may have to work as a driver or a cleaner while studying again. Many migrants experience loneliness and homesickness, and some face prejudice. Psychologists use the term "acculturation" to describe the process of adapting to a new culture, and they note that people who keep their own culture while also taking part in the new one tend to cope best.

Migration also brings great benefits, both to migrants and to the countries involved. Migrants often fill gaps in the labour market, in hospitals, farms, construction and care homes, as well as in universities and technology companies. Money sent home by migrant workers is a major source of income for many developing countries; for some, it is larger than all the foreign aid they receive. Migrants also start businesses at high rates.

The children of migrants face their own particular situation. They often grow up between two cultures, speaking one language at home and another at school. Studies in many countries show that, after a difficult start, they often do as well as or better than their classmates at school, driven by the hopes of parents who made sacrifices for them.

Public opinion about migration is often divided. Some people worry about effects on wages, housing and public services, or about rapid cultural change. Others emphasise the economic contribution of migrants and the moral duty to help refugees. Research suggests that effects on wages are usually small overall, but that they can be larger in particular places and jobs. Whatever people think, migration has been part of human history from the very beginning, and it will continue to shape the future.`,
      glossed: [
        "persecution",
        "migration",
        "migrants",
        "migrant",
        "unemployment",
        "discrimination",
        "qualifications",
        "homesickness",
        "prejudice",
        "acculturation",
        "labour",
        "immigrants",
        "sacrifices",
        "emphasise",
        "refugees",
      ],
      questions: [
        [
          ['What are "push factors"?', '什么是"推力因素"？'],
          ["Things that drive people away from home, like poverty or war", "让人离开家乡的因素，比如贫困或战争"],
          [
            ["Things that attract people to a new country", "吸引人们去新国家的因素"],
            ["Rules that stop people from leaving", "阻止人们离开的规定"],
          ],
          [
            '"Push factors drive people away from home: poverty, unemployment, conflict, discrimination or natural disasters."',
            "推力因素把人推离家乡：贫困、失业、冲突、歧视或自然灾害。",
          ],
        ],
        [
          ["Why may a migrant doctor work as a driver?", "为什么移民医生可能去当司机？"],
          ["Their qualifications are often not recognised", "他们的资格常常不被承认"],
          [
            ["They prefer driving to medicine", "他们更喜欢开车而不是行医"],
            ["There are no hospitals in the new country", "新国家没有医院"],
          ],
          [
            '"Qualifications earned at home are often not recognised, so a doctor or an engineer may have to work as a driver or a cleaner."',
            "在国内取得的资格常常不被承认，所以医生或工程师可能不得不当司机或清洁工。",
          ],
        ],
        [
          ["Which migrants tend to cope best, according to psychologists?", "心理学家认为，哪些移民适应得最好？"],
          ["Those who keep their own culture and take part in the new one", "既保留自己文化又参与新文化的人"],
          [
            ["Those who forget their own culture completely", "完全忘掉自己文化的人"],
            ["Those who avoid the new culture", "回避新文化的人"],
          ],
          [
            '"People who keep their own culture while also taking part in the new one tend to cope best."',
            "既保留自己的文化、又参与新文化的人往往适应得最好。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-invention-of-the-weekend",
      title: ["The invention of the weekend", "周末的发明"],
      body: `For most working people today, the week is divided into five days of work and two days of rest. The weekend seems so natural that it is easy to forget that it is a modern invention. For most of human history, there was no such thing.

In many traditional societies, people rested on religious days. Jews kept the Sabbath on Saturday, Christians rested on Sunday, and Muslims gathered for prayers on Friday. But for most farmers, work never really stopped: animals had to be fed and crops harvested whatever the day. When factories spread across Britain during the Industrial Revolution in the eighteenth and nineteenth centuries, many workers, including children, worked twelve hours or more a day, six days a week, with only Sunday free.

In fact, workers created their own extra day of rest before employers gave them one. In England, many workers simply failed to come to work on Monday, which became known as "Saint Monday". Employers were not happy about this, and during the nineteenth century, some began to offer a half day off on Saturday afternoon in exchange for regular attendance on Monday. Trade unions campaigned for shorter hours, and the Saturday half holiday gradually spread.

The full two day weekend came later. In 1926, the American businessman Henry Ford gave the workers in his factories Saturday and Sunday off without reducing their pay. Ford was not only being generous. He believed that workers with more free time would be more productive and would also buy more products, including cars, to use in their leisure time. In 1938, a law in the United States set a maximum working week of forty-four hours, reduced to forty two years later. Other countries followed at different speeds. China introduced the two day weekend in 1995.

The weekend changed social life. It created time for sport, shopping, travel, hobbies and family. Football matches on Saturday afternoon, for example, became popular in Britain because workers were free at that time. Whole industries, from cinemas to holiday resorts, grew up around it.

Today, the weekend is changing again. Many people work in shops, hospitals and restaurants at weekends, and some work in the "gig economy", with no fixed days at all. Smartphones mean that many office workers read emails on Saturday and Sunday. At the same time, some companies are trying a four day week, arguing that rested workers achieve as much in less time.

The history of the weekend is a reminder that the way we organise time is not fixed by nature. It is the result of religious traditions, economic pressures and the efforts of ordinary people to win time for themselves.`,
      names: [
        "Jews",
        "Sabbath",
        "Christians",
        "Muslims",
        "Britain",
        "Industrial",
        "Revolution",
        "England",
        "Saint",
        "American",
        "Henry",
        "Ford",
        "United",
        "States",
        "China",
      ],
      glossed: [
        "harvested",
        "employers",
        "attendance",
        "unions",
        "campaigned",
        "generous",
        "productive",
        "leisure",
        "resorts",
        "gig",
        "smartphones",
      ],
      questions: [
        [
          ['What was "Saint Monday"?', '什么是"圣星期一"？'],
          ["The habit of workers not coming to work on Monday", "工人星期一不来上班的习惯"],
          [
            ["A religious holiday chosen by the Church", "教会规定的宗教节日"],
            ["A law that gave workers Monday off", "规定星期一休息的法律"],
          ],
          [
            "\"Many workers simply failed to come to work on Monday, which became known as 'Saint Monday'.\"",
            '许多工人干脆星期一不来上班，这被称为"圣星期一"。',
          ],
        ],
        [
          ["Why did Henry Ford give workers two days off?", "亨利·福特为什么给工人两天休息？"],
          ["He thought they would work better and buy more products", "他认为工人会更有效率，也会买更多产品"],
          [
            ["The law forced him to", "法律强迫他这样做"],
            ["His factories had no work on Saturdays", "他的工厂星期六没活干"],
          ],
          [
            '"He believed that workers with more free time would be more productive and would also buy more products."',
            "他相信有更多空闲时间的工人会更有效率，也会购买更多产品。",
          ],
        ],
        [
          ["What does the history of the weekend show, according to the writer?", "作者认为周末的历史说明了什么？"],
          ["The way we organise time is not fixed by nature", "我们安排时间的方式不是天然固定的"],
          [
            ["People have always worked five days a week", "人们一直每周工作五天"],
            ["Religion has no effect on how we use time", "宗教对我们如何使用时间没有影响"],
          ],
          ['"The way we organise time is not fixed by nature."', "我们安排时间的方式并不是由自然决定的。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-where-family-names-come-from",
      title: ["Where family names come from", "姓氏从何而来"],
      body: `Almost everyone today has a family name, passed down from parents to children. Yet for most of history, most people had only one name. Family names developed at different times in different places, and their origins tell us a great deal about the societies that created them.

China was one of the first places where family names became common. Some Chinese surnames are more than three thousand years old. Over time, they spread from noble families to the whole population, and they were usually passed down through the father. Because the same few hundred surnames are shared by a huge population, a small number of names, such as Wang, Li and Zhang, are each used by many millions of people.

In England, most people had only a single name until the Norman conquest of 1066. As towns grew and governments began to keep records of land and taxes, it became necessary to tell apart the many people called John or William. Extra names were added, and over the following centuries they became fixed and were passed down. English surnames usually come from four sources. Some describe a job: Smith, Baker, Taylor and Cook. Some describe a place: Hill, Wood or the name of a village. Some come from a father: Johnson means "son of John". Others describe a person: Brown, Short or Young.

Other cultures followed different paths. In Iceland, most people still do not have family names in the usual sense. A person takes the first name of a parent, followed by "son" or "daughter". If a man called Jón has a son called Magnús and a daughter called Anna, they will be Magnús Jónsson and Anna Jónsdóttir. In Japan, most ordinary people did not have surnames until 1875, when a new law required every citizen to choose one. Many chose names from nature, such as Tanaka, which means "middle of the rice field".

Customs around marriage also differ. In many countries where English is spoken, women usually took the surname of their husband, though this is now a matter of choice. In China and Korea, women usually keep their own surnames after marriage. In Spain and much of Latin America, people usually have two surnames, one from each parent.

Family names can carry strong feelings of identity. People research their family history, and some are proud of an unusual name. At the same time, names have sometimes been used to discriminate, and migrants have often changed their names to fit into a new country. The name you carry is a small piece of history: a record of the jobs, places, languages and laws of the people who came before you.`,
      names: [
        "China",
        "Chinese",
        "Wang",
        "Li",
        "Zhang",
        "England",
        "Norman",
        "John",
        "William",
        "English",
        "Smith",
        "Baker",
        "Taylor",
        "Cook",
        "Hill",
        "Wood",
        "Johnson",
        "Brown",
        "Short",
        "Young",
        "Iceland",
        "Jón",
        "Magnús",
        "Anna",
        "Jónsson",
        "Jónsdóttir",
        "Japan",
        "Tanaka",
        "Korea",
        "Spain",
        "Latin",
        "America",
      ],
      glossed: ["passports", "origins", "surnames", "surname", "noble", "conquest", "citizen", "discriminate", "migrants"],
      questions: [
        [
          ["Why did people in England start using extra names?", "英格兰人为什么开始使用额外的名字？"],
          ["To tell apart the many people with the same first name", "为了区分许多同名的人"],
          [
            ["Because the king ordered it in 1875", "因为国王在 1875 年下令"],
            ["To hide from the government", "为了躲避政府"],
          ],
          ['"It became necessary to tell apart the many people called John or William."', "有必要区分许多叫约翰或威廉的人。"],
        ],
        [
          ["How are names formed in Iceland?", "冰岛人的名字是怎样构成的？"],
          ['From the first name of a parent plus "son" or "daughter"', '用父母一方的名字加上"儿子"或"女儿"'],
          [
            ["From the name of the village", "用村庄的名字"],
            ["From a job", "用职业名称"],
          ],
          [
            "\"A person takes the first name of a parent, followed by 'son' or 'daughter'.\"",
            '一个人取父母一方的名字，后面加上"儿子"或"女儿"。',
          ],
        ],
        [
          ["What happened in Japan in 1875?", "1875 年日本发生了什么？"],
          ["A law required every citizen to choose a surname", "一项法律要求每个公民选一个姓"],
          [
            ["Surnames were banned", "姓氏被禁止"],
            ["Women had to keep their own surnames", "妇女必须保留自己的姓"],
          ],
          ['"A new law required every citizen to choose one."', "一项新法律要求每个公民选一个姓。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-a-park-for-everyone",
      title: ["A park for everyone", "人人可去的公园"],
      body: `In the middle of Manhattan, surrounded by some of the most expensive land in the world, lies a rectangle of grass, trees, lakes and paths more than four kilometres long. In fact, it was one of the first great public parks built for ordinary people, and building it was a political act.

In the middle of the nineteenth century, New York was growing fast. Hundreds of thousands of immigrants lived in crowded, dirty housing with little light or fresh air. The rich had private gardens and could leave the city in summer, but the poor had nowhere to go. Writers and reformers argued that the city needed a large green space open to all, which would improve health and bring people of different classes together.

In 1857, the city held a competition to design the park. It was won by Frederick Law Olmsted, a writer and farmer, and Calvert Vaux, an architect born in England. Their plan created landscapes that looked natural but were almost completely designed. Millions of cartloads of soil and stone were moved, lakes were dug and hundreds of thousands of trees were planted. Roads for carriages were sunk below the level of the park, so that people walking would not be disturbed by traffic. Olmsted believed that natural scenery could calm the mind and that a park should be a place where everyone, rich or poor, could feel equal.

Building the park also had a darker side. To build it, the city removed around sixteen hundred people who lived on the land. Among them was Seneca Village, a community of mostly African American property owners, one of the few places in New York at the time where black people could own land and, through it, gain the right to vote. Its history was largely forgotten until historians began to study it in recent decades.

Central Park inspired public parks around the world. Today, researchers have gathered strong evidence that green space benefits cities. People who live near parks tend to be more physically active and report less stress. Parks also provide places where neighbours can meet, children can play and people from different backgrounds share the same space.

Yet access to green space is still not equal. In many cities, richer areas have more parks and trees than poorer ones. Some new parks have raised nearby house prices so much that the original residents can no longer afford to live there, a process known as "green gentrification". The question that New York had to answer in the nineteenth century, how to create a park that really belongs to everyone, remains important today.`,
      names: [
        "Manhattan",
        "Central",
        "Park",
        "New",
        "York",
        "Frederick",
        "Law",
        "Olmsted",
        "Calvert",
        "Vaux",
        "England",
        "Seneca",
        "Village",
        "African",
        "American",
        "United",
        "States",
      ],
      glossed: [
        "rectangle",
        "immigrants",
        "reformers",
        "architect",
        "landscapes",
        "cartloads",
        "soil",
        "carriages",
        "disturbed",
        "scenery",
        "historians",
        "decades",
        "physically",
        "flooding",
        "residents",
        "gentrification",
      ],
      questions: [
        [
          ["Why did reformers want a large park in New York?", "改革者为什么希望纽约有一个大公园？"],
          ["The poor had nowhere to go, and a park would improve health", "穷人无处可去，公园能改善健康"],
          [
            ["The rich wanted more private gardens", "富人想要更多私家花园"],
            ["The city needed land for factories", "城市需要建厂的土地"],
          ],
          [
            '"The rich had private gardens and could leave the city in summer, but the poor had nowhere to go."',
            "富人有私家花园，夏天可以离开城市，而穷人无处可去。",
          ],
        ],
        [
          ["Why were roads in the park sunk below its level?", "为什么公园里的道路比地面低？"],
          ["So that people walking would not be disturbed by traffic", "让步行的人不受车辆干扰"],
          [
            ["To collect rain water", "为了收集雨水"],
            ["To hide the park from the rich", "为了不让富人看到公园"],
          ],
          [
            '"Roads for carriages were sunk below the level of the park, so that people walking would not be disturbed by traffic."',
            "马车道低于公园地面，让步行的人不受车辆打扰。",
          ],
        ],
        [
          ["What was Seneca Village?", "塞尼卡村是什么？"],
          ["A community, mostly of African American owners, removed to build the park", "一个主要由非裔美国业主组成、为建公园被迁走的社区"],
          [
            ["A village built after the park opened", "公园开放后建的村子"],
            ["A farm owned by Olmsted", "奥姆斯特德拥有的农场"],
          ],
          ['"Seneca Village, a community of mostly African American property owners."', "塞尼卡村，一个主要由非裔美国业主组成的社区。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-free-library",
      title: ["The free library", "免费的图书馆"],
      body: `Today, in most towns and cities, anyone can walk into a public library, read newspapers, use a computer and borrow books for free. This seems so ordinary that it is easy to forget how radical the idea once was. For most of history, books were rare and expensive, and libraries belonged to kings, temples, monasteries, universities and wealthy individuals.

Some ancient libraries were famous. The Library of Alexandria in Egypt, built in the third century BC, tried to collect copies of every book in the known world. But it was a place for scholars, not for the general public. Even after printing made books cheaper in Europe from the fifteenth century onwards, most people could not afford to buy many. In the eighteenth century, "subscription libraries" appeared, in which members paid a fee to borrow books, but they were too expensive for most working people.

The modern public library, paid for by taxes and open to all, developed in the nineteenth century. In Britain, the Public Libraries Act of 1850 allowed towns to raise money for free libraries. In the United States, the Boston Public Library, opened in 1854, was one of the first large free public libraries. Those in favour argued that libraries would help ordinary people teach themselves, become better citizens and spend their free time on improving activities rather than in bars.

The greatest boost came from an unusual source. Andrew Carnegie, who had arrived in the United States from Scotland as a poor boy and became one of the richest men in the world through the steel industry, believed that the wealthy had a duty to use their money for the public good. Between 1883 and 1929, Carnegie paid for more than two thousand five hundred libraries around the world, most of them in the United States and Britain.

Libraries were not always open to everyone equally. In parts of the United States, black citizens were excluded from many public libraries for much of the twentieth century, and protests against this were part of the civil rights movement.

Today, libraries face new questions. As more information moves online, some people ask whether they are still needed. Yet libraries have changed their role. They lend electronic books, offer free internet access, help people apply for jobs and government services, run reading groups for children and provide a warm, safe place to study. For people without computers or quiet space at home, they can be essential. At the same time, many libraries have closed or reduced their hours because of budget cuts.

The idea behind the public library remains strong: that knowledge should be available to everyone, whatever their income.`,
      names: [
        "Library",
        "Alexandria",
        "Egypt",
        "BC",
        "Europe",
        "Britain",
        "Public",
        "Libraries",
        "Act",
        "United",
        "States",
        "Boston",
        "Andrew",
        "Carnegie",
        "Scotland",
      ],
      glossed: [
        "radical",
        "temples",
        "monasteries",
        "individuals",
        "ancient",
        "scholars",
        "onwards",
        "subscription",
        "fee",
        "citizens",
        "boost",
        "steel",
        "staff",
        "equally",
        "excluded",
        "protests",
        "civil",
        "electronic",
        "essential",
        "budget",
      ],
      questions: [
        [
          ["Who could use ancient libraries like the one in Alexandria?", "谁能使用像亚历山大图书馆这样的古代图书馆？"],
          ["Scholars, not the general public", "学者，而不是普通大众"],
          [
            ["Everyone in the city", "城里的每个人"],
            ["Only children", "只有儿童"],
          ],
          ['"It was a place for scholars, not for the general public."', "它是学者的地方，而不是给普通大众的。"],
        ],
        [
          ["Why did Andrew Carnegie pay for libraries?", "安德鲁·卡内基为什么出资建图书馆？"],
          ["He believed the wealthy should use money for the public good", "他认为富人应该把钱用于公益"],
          [
            ["He wanted to sell more books", "他想卖更多书"],
            ["The government ordered him to", "政府命令他这样做"],
          ],
          ['"He believed that the wealthy had a duty to use their money for the public good."', "他认为富人有义务把钱用于公共利益。"],
        ],
        [
          ["What do libraries offer today, besides books?", "除了书，图书馆如今还提供什么？"],
          ["Internet access, help with jobs and a safe place to study", "上网、求职帮助和安全的学习场所"],
          [
            ["Free meals for everyone", "给所有人的免费餐食"],
            ["Only newspapers", "只有报纸"],
          ],
          [
            '"They lend electronic books, offer free internet access, help people apply for jobs ... and provide a warm, safe place to study."',
            "它们出借电子书，提供免费上网，帮人求职，并提供温暖安全的学习场所。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-a-stamp-for-a-penny",
      title: ["A stamp for a penny", "一便士一张邮票"],
      body: `Today, sending a letter is simple: you write the address, put a stamp on the envelope and drop it in a postbox. But before 1840, sending a letter in Britain was complicated, expensive and often unfair. The story of how that changed shows how a simple reform can transform society.

Under the old system, the cost of a letter depended on the distance it travelled and the number of sheets of paper it contained. A single letter from London to Edinburgh could cost more than a working man earned in a day. What is more, the person who received the letter, not the sender, usually paid. People found clever ways to avoid paying. Some wrote secret messages in code on the outside of the envelope; the person who received it would read the message and then refuse to accept the letter.

In 1837, a teacher and reformer called Rowland Hill published a pamphlet arguing that the system should be completely changed. He showed that the real cost of the post was not carrying a letter from one town to another, but handling and collecting the payment. He proposed a single low price for any letter within Britain, whatever the distance, paid in advance by the sender. To show that a letter had been paid for, the sender would attach a small printed label with glue on the back.

Many officials at the Post Office opposed the plan, arguing that it would lose money. But Hill had strong public support, especially among merchants and reformers. On 6 May 1840, the first stamp, the Penny Black, came into use. It showed the head of the young Queen Victoria and cost one penny. Envelopes and letter boxes on doors soon became common.

The effect was dramatic. The number of letters sent in Britain more than doubled in the first year and continued to grow. Families separated by work or migration could stay in touch. Businesses could send bills, orders and advertisements cheaply. Ordinary people began to write letters as never before, which encouraged more of them to learn to read and write. Other countries soon copied the idea: Switzerland and Brazil issued their first stamps in 1843, and the United States in 1847.

In 1874, countries created the General Postal Union, later called the Universal Postal Union, so that letters could cross borders under common rules. Today, email and messaging have replaced many letters, and the number sent has fallen in many countries. Yet parcels from online shopping have given postal services a new role. And the simple idea of Rowland Hill, one low price paid in advance, still shapes how we pay for many services today.`,
      names: [
        "Britain",
        "London",
        "Edinburgh",
        "Parliament",
        "Rowland",
        "Hill",
        "Post",
        "Office",
        "May",
        "Penny",
        "Black",
        "Queen",
        "Victoria",
        "Switzerland",
        "Brazil",
        "United",
        "States",
        "General",
        "Postal",
        "Union",
        "Universal",
      ],
      glossed: [
        "sender",
        "envelope",
        "envelopes",
        "postbox",
        "reform",
        "transform",
        "sheets",
        "code",
        "reformer",
        "reformers",
        "pamphlet",
        "handling",
        "proposed",
        "label",
        "glue",
        "officials",
        "opposed",
        "merchants",
        "migration",
        "cheaply",
        "issued",
        "parcels",
        "postal",
      ],
      questions: [
        [
          ["Who usually paid for a letter under the old system?", "旧制度下通常由谁付信的邮费？"],
          ["The person who received it", "收信人"],
          [
            ["The person who sent it", "寄信人"],
            ["The government", "政府"],
          ],
          ['"The person who received the letter, not the sender, usually paid."', "通常由收信人而不是寄信人付钱。"],
        ],
        [
          ["What did Rowland Hill propose?", "罗兰·希尔提出了什么建议？"],
          ["A single low price paid in advance by the sender", "由寄信人预付的统一低价"],
          [
            ["Higher prices for longer distances", "距离越远价格越高"],
            ["Free letters for everyone", "所有人免费寄信"],
          ],
          [
            '"He proposed a single low price for any letter within Britain, whatever the distance, paid in advance by the sender."',
            "他建议英国境内的任何信件不论远近都收统一的低价，由寄信人预付。",
          ],
        ],
        [
          ["What happened in the first year after the Penny Black?", "黑便士邮票发行后的第一年发生了什么？"],
          ["The number of letters more than doubled", "信件数量增加了一倍多"],
          [
            ["People stopped writing letters", "人们不再写信"],
            ["The Post Office closed", "邮局关门了"],
          ],
          ['"The number of letters sent in Britain more than doubled in the first year."', "英国寄出的信件数量在第一年增加了一倍多。"],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-invention-of-retirement",
      title: ["The invention of retirement", "退休的发明"],
      body: `For most of history, people did not retire. They worked as long as they were able, and when they could no longer work, they depended on their children, their savings or charity. The idea that most people should stop working at a fixed age and receive an income for the rest of their lives is less than one hundred and fifty years old.

The first national pension system was introduced in Germany in 1889, under the chancellor Otto von Bismarck. Bismarck was not a radical reformer; he was a conservative who hoped that social insurance would reduce support for socialist parties among industrial workers. His system paid a pension to workers who reached the age of seventy, later reduced to sixty-five. At the time, relatively few workers lived that long, so the cost was limited.

Other countries followed. Britain introduced a modest pension for poor people over seventy in 1908. In the United States, the Social Security system was created in 1935, during the Great Depression, when many older people had lost their savings and jobs. After the Second World War, pension systems expanded across Europe and beyond, and retirement became a normal stage of life.

But life has changed since then. When Germany chose the age of seventy, average life expectancy at birth was around forty, although those who survived childhood often lived longer. Today, in many rich countries, a person who reaches sixty-five can expect to live another twenty years or more. At the same time, families are smaller. This means that the number of retired people is growing faster than the number of workers whose taxes pay for their pensions. In Japan, Italy and South Korea, the ratio of older people to working age people is already very high, and China is ageing rapidly too.

Governments have responded in several ways. Many have raised the age at which people can receive a state pension, often linking it to life expectancy. Others have encouraged people to save more for themselves through private or workplace pensions. These changes are often unpopular. In France, plans to raise the pension age have led to large strikes and protests, most recently in 2023.

Some experts argue that the very idea of a fixed retirement age should change. Many older people want to keep working, perhaps part time, because they enjoy their jobs or need the money. Others, especially those in hard physical work, may need to stop earlier.

Retirement was a social invention, created to meet the needs of a particular time. As societies age, each generation will have to decide again what a fair balance between work and rest should be.`,
      names: [
        "Germany",
        "Otto",
        "von",
        "Bismarck",
        "Britain",
        "United",
        "States",
        "Social",
        "Security",
        "Great",
        "Depression",
        "Second",
        "World",
        "War",
        "Europe",
        "Japan",
        "Italy",
        "South",
        "Korea",
        "China",
        "France",
      ],
      glossed: [
        "retire",
        "retired",
        "retirement",
        "charity",
        "pension",
        "pensions",
        "chancellor",
        "radical",
        "reformer",
        "conservative",
        "insurance",
        "socialist",
        "industrial",
        "relatively",
        "modest",
        "expanded",
        "decades",
        "expectancy",
        "childhood",
        "ratio",
        "ageing",
        "rapidly",
        "linking",
        "workplace",
        "unpopular",
        "strikes",
        "protests",
      ],
      questions: [
        [
          ["Why did Bismarck introduce a pension system?", "俾斯麦为什么建立养老金制度？"],
          ["He hoped to reduce support for socialist parties", "他希望减少对社会主义政党的支持"],
          [
            ["He was a radical reformer", "他是激进的改革者"],
            ["Workers asked him to stop working", "工人们要求停止工作"],
          ],
          [
            '"He was a conservative who hoped that social insurance would reduce support for socialist parties among industrial workers."',
            "他是保守派，希望社会保险能减少产业工人对社会主义政党的支持。",
          ],
        ],
        [
          ["Why are pension systems under pressure today?", "为什么养老金制度如今面临压力？"],
          ["Retired people are growing faster than workers who pay taxes", "退休人口增长快于纳税的劳动者"],
          [
            ["People are retiring at seventy", "人们在七十岁退休"],
            ["Nobody wants to retire", "没人想退休"],
          ],
          [
            '"The number of retired people is growing faster than the number of workers whose taxes pay for their pensions."',
            "退休人口增长得比用税款支付其养老金的劳动者更快。",
          ],
        ],
        [
          ["How have many governments responded?", "许多政府是怎样应对的？"],
          ["By raising the pension age and encouraging saving", "提高领取养老金的年龄，并鼓励储蓄"],
          [
            ["By ending all pensions", "取消所有养老金"],
            ["By lowering the pension age", "降低养老金年龄"],
          ],
          [
            '"Many have raised the age at which people can receive a state pension ... Others have encouraged people to save more for themselves."',
            "许多政府提高了领取国家养老金的年龄，另一些鼓励人们多为自己储蓄。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-counting-the-people",
      title: ["Counting the people", "清点人口"],
      body: `How many people live in a country? How old are they, where do they live and what work do they do? Governments need these facts to plan schools, hospitals, roads and taxes. The main way to find them out is a census: an official count of every person in a country at a particular time.

Counting people is an ancient practice. Records survive of counts in ancient Egypt, Babylon and China. In China, a count made in the year 2 recorded around fifty-seven million people, and it is one of the oldest surviving census results in the world. The Romans counted their citizens regularly, partly to decide who should pay taxes and serve in the army. In 1086, William the Conqueror ordered a great survey of England, later called the Domesday Book, which recorded land, animals and people in thousands of villages.

Modern censuses began in the eighteenth century. Sweden started a regular national count in 1749, and the United States held its first census in 1790, because its constitution required a count every ten years to decide how many representatives each state should have in Congress. Britain held its first census in 1801. Since then, most countries have held one about every ten years.

Counting millions of people is a huge task. Before computers, results were added up by hand, which could take years. For the American census of 1890, an engineer called Herman Hollerith designed a machine that read information from holes in paper cards. It made counting much faster, and the company he founded later became part of IBM, one of the largest computer companies of the twentieth century.

A census can be politically sensitive. Because its numbers decide how money and power are shared, groups sometimes argue about how questions are asked or who is counted. Some people are hard to reach, such as those who move often or have no fixed home, and they may be missed. In some countries, a census has been delayed for years because of political disagreements.

Ways of counting are changing. Many countries now let people answer online. Some, such as Denmark, Finland and Sweden, no longer send forms to every household. Instead, they combine information already held in official registers of population, homes and jobs. This is cheaper and faster, but it depends on accurate records and public trust in how personal data is used.

China carried out its seventh national census in 2020, sending around seven million workers to visit homes.

A census is more than a number. It gives a picture of a society at one moment: how it lives, works and changes.`,
      names: [
        "Egypt",
        "Babylon",
        "China",
        "Romans",
        "William",
        "Conqueror",
        "England",
        "Domesday",
        "Book",
        "Sweden",
        "United",
        "States",
        "Congress",
        "Britain",
        "American",
        "Herman",
        "Hollerith",
        "IBM",
        "Denmark",
        "Finland",
        "India",
      ],
      glossed: [
        "census",
        "censuses",
        "official",
        "ancient",
        "practice",
        "surviving",
        "citizens",
        "regularly",
        "partly",
        "survey",
        "constitution",
        "representatives",
        "founded",
        "politically",
        "sensitive",
        "religion",
        "ethnic",
        "delayed",
        "disagreements",
        "household",
        "registers",
        "accurate",
        "personal",
        "data",
        "populous",
        "pandemic",
        "historians",
        "trace",
        "ancestors",
      ],
      questions: [
        [
          ["Why did the United States hold a census every ten years?", "美国为什么每十年进行一次人口普查？"],
          ["Its constitution required it to decide representatives in Congress", "宪法要求以此决定国会代表人数"],
          [
            ["To find new soldiers", "为了招募新兵"],
            ["Because Britain asked it to", "因为英国要求"],
          ],
          [
            '"Its constitution required a count every ten years to decide how many representatives each state should have in Congress."',
            "宪法要求每十年清点一次，以决定每个州在国会有多少代表。",
          ],
        ],
        [
          ["What did Herman Hollerith design?", "赫尔曼·霍勒瑞斯设计了什么？"],
          ["A machine that read holes in paper cards", "一台读取纸卡上孔洞的机器"],
          [
            ["The first online census form", "第一份网上普查表"],
            ["A new type of pen", "一种新式钢笔"],
          ],
          ['"He designed a machine that read information from holes in paper cards."', "他设计了一台从纸卡孔洞中读取信息的机器。"],
        ],
        [
          ["How do Denmark, Finland and Sweden count people now?", "丹麦、芬兰和瑞典现在怎样清点人口？"],
          ["They combine information from official registers", "它们整合官方登记册中的信息"],
          [
            ["They send forms to every household", "它们给每户寄表格"],
            ["They no longer count people", "它们不再清点人口"],
          ],
          [
            '"They combine information already held in official registers of population, homes and jobs."',
            "它们整合官方人口、住房和工作登记册中已有的信息。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-society-the-rise-of-the-suburbs",
      title: ["The rise of the suburbs", "郊区的兴起"],
      body: `In 1947, on potato fields on Long Island, near New York, a businessman called William Levitt began constructing a new kind of town. His company built houses the way a factory builds cars. Teams of workers moved from one plot to the next, each doing a single job, such as laying floors or painting walls. The town, called Levittown, eventually contained more than seventeen thousand almost identical homes. It became a symbol of a great change in the way people lived: the rise of the suburbs.

A suburb is a residential area on the edge of a city. Suburbs existed long before Levittown. In the nineteenth century, railways and trams allowed wealthier families to live outside crowded and polluted cities and travel in to work. But after the Second World War, suburbs grew on a much larger scale, especially in the United States.

Several forces drove this growth. Millions of soldiers returned home, married and started families, and there was a serious shortage of housing. The government helped veterans buy homes with cheap loans. New highways, built with government money, made it easy to drive into cities, and more families could afford cars. Many people wanted a house with a garden, space for children and quieter streets.

Life in the suburbs had clear attractions, but it also had costs. Critics complained that suburbs were dull and uniform, and that people depended completely on cars. As shops, jobs and wealthier residents moved out, many city centres declined. Suburbs also reflected deep inequality. Levittown, like many developments, refused to sell homes to Black families, and government lending rules often treated areas with Black residents as risky. These practices excluded many Black Americans from home ownership, one of the main ways families build wealth, and their effects are still felt today.

Suburbs spread around the world, though in different forms. In China, rapid urban growth has produced vast areas of apartment blocks on the edges of cities, rather than single family homes.

Today, many planners question the suburban model. Low density suburbs use large amounts of land and energy, and long car journeys add to traffic and pollution. Some cities are encouraging people to live nearer to the centre, building more homes near public transport and creating neighbourhoods where shops, schools and work are within walking distance. At the same time, the rise of working from home has made suburbs and smaller towns popular again for some families.

The suburb shaped the life of the twentieth century. How cities grow in the twenty-first century will depend on the balance people strike between space, cost, community and the needs of the planet.`,
      names: [
        "Long",
        "Island",
        "New",
        "York",
        "William",
        "Levitt",
        "Levittown",
        "Second",
        "World",
        "War",
        "United",
        "States",
        "Black",
        "Americans",
        "Britain",
        "London",
        "Australia",
        "Sydney",
        "Melbourne",
        "China",
      ],
      glossed: [
        "suburbs",
        "suburb",
        "suburban",
        "constructing",
        "plot",
        "peak",
        "eventually",
        "identical",
        "symbol",
        "residential",
        "railways",
        "trams",
        "wealthier",
        "polluted",
        "scale",
        "shortage",
        "housing",
        "veterans",
        "highways",
        "attractions",
        "critics",
        "dull",
        "uniform",
        "residents",
        "declined",
        "inequality",
        "developments",
        "lending",
        "risky",
        "practices",
        "excluded",
        "ownership",
        "wealth",
        "outward",
        "rapid",
        "urban",
        "vast",
        "planners",
        "density",
        "pollution",
        "neighbourhoods",
        "shaped",
        "strike",
      ],
      questions: [
        [
          ["How did Levitt build houses so quickly?", "莱维特怎么能这么快地建房？"],
          ["Teams moved from plot to plot, each doing one job", "工人小组逐块地施工，每组只做一项工作"],
          [
            ["He used robots", "他用机器人"],
            ["Each family built its own house", "每家自己建房"],
          ],
          [
            '"Teams of workers moved from one plot to the next, each doing a single job."',
            "工人小组从一块地移到下一块地，每组只做一项工作。",
          ],
        ],
        [
          ["Why did suburbs grow so fast after the war?", "战后郊区为什么发展得那么快？"],
          ["A housing shortage, cheap loans, new highways and more cars", "住房短缺、低息贷款、新公路和更多汽车"],
          [
            ["Cities were destroyed by floods", "城市被洪水摧毁"],
            ["Farmers wanted to sell their fields", "农民想卖地"],
          ],
          [
            '"There was a serious shortage of housing. The government helped veterans buy homes with cheap loans. New highways ... made it easy to drive into cities."',
            "住房严重短缺，政府用低息贷款帮助退伍军人买房，新公路让开车进城很方便。",
          ],
        ],
        [
          ["What are some cities doing today?", "如今一些城市在做什么？"],
          ["Building more homes near public transport", "在公共交通附近建更多住房"],
          [
            ["Building more highways only", "只修更多公路"],
            ["Banning suburbs", "禁止郊区"],
          ],
          [
            '"Some cities are encouraging people to live nearer to the centre, building more homes near public transport."',
            "一些城市鼓励人们住得离市中心更近，在公共交通附近建更多住房。",
          ],
        ],
      ],
    }),
  ],
};
