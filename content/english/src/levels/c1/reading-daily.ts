// The reading unit of the C1 theme Home and Daily Life: where ordinary things at home came from, how they changed
// the way people eat, shop, dress and spend their time, and what their stories say about everyday habits.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";
import { wordTopicsOf } from "./topics.ts";

const passage = passageMaker(readingWords, [...wordTopicsOf("daily"), "periodic-and-cumulative-sentences"]);

/** readingDaily is the reading unit of the theme Home and Daily Life. */
export const readingDaily: ReadingUnitDef = {
  id: "c1-reading-daily",
  title: t("Home and Daily Life", "家庭与日常生活"),
  passages: [
    passage({
      id: "c1-daily-the-slow-journey-of-the-fork",
      title: ["The Slow Journey of the Fork", "叉子的缓慢旅程"],
      body: `Few objects seem as ordinary as the fork, which lies beside the plate in homes and restaurants across much of the world without anyone giving it a thought. Yet for most of history, most Europeans ate without one. They used a knife to cut their food, a spoon for soup, and their fingers for almost everything else, and well-mannered diners were judged by how neatly they used their fingers rather than by the tools they held.

Large forks had long been used in kitchens for holding meat while it was cut or turned over a fire. Small forks for eating appear to have been used first by wealthy people in the eastern Mediterranean, in the Byzantine Empire, whose capital was Constantinople. According to a story told by later writers, a Byzantine princess who married into a powerful family in Venice early in the eleventh century brought a small golden fork with her and used it at meals. Some members of the church were shocked. One of them, Peter Damian, described her habits as a sign of excessive luxury, and when she died young, a few writers presented her death as a punishment for her pride.

Over the following centuries, the fork slowly became common in Italy, where it was useful for eating pasta, and by the sixteenth century it was a familiar part of the table among wealthy Italian families. Elsewhere in Europe it was still regarded as odd. In 1608, an English traveler named Thomas Coryat walked across much of Europe and later published an account of his journey, in which he described with some surprise the Italian custom of eating with a fork. He adopted the habit himself on his return to England and was mocked for it; one friend gave him a Latin nickname meaning fork-bearer. For many English people of the time, using a fork seemed not only foreign but faintly ridiculous, since God had given human beings fingers.

The change came gradually, and it was driven less by practical need than by ideas about manners. As people in the upper classes became more concerned with separating themselves from the bodies of others, touching shared food with the hands began to seem unpleasant. Forks spread through the wealthy households of France and England during the seventeenth century, and by the eighteenth century they were widely expected at a respectable table. Ordinary people adopted them later, as cheaper metal made them affordable.

The fork also changed other tools. Early forks often had only two straight points, which were good for holding meat but poor for lifting small pieces of food. Over time, forks gained a third and fourth point and a slight curve, so that they could be used almost like a spoon. As the fork took over the job of carrying food to the mouth, the table knife no longer needed a sharp point for picking up food, and knives with rounded ends became the standard. According to a popular story, Cardinal Richelieu of France ordered the points of his table knives to be ground down in the seventeenth century, perhaps because he disliked seeing guests clean their teeth with them.

Not every culture followed the same path. In China, chopsticks had been used for thousands of years, and food was cut into small pieces in the kitchen so that no knife was needed at the table. In many parts of the world, including much of South Asia, the Middle East and Africa, eating with the right hand remains the normal and polite way to eat.

The history of the fork suggests that table manners are not simply practical solutions to the problem of eating. They are habits shaped by religion, class and fashion, and what feels natural to one generation may have seemed strange, or even wrong, to another.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Europeans",
        "Mediterranean",
        "Byzantine",
        "Empire",
        "Constantinople",
        "Venice",
        "Peter",
        "Damian",
        "Italy",
        "Italian",
        "Europe",
        "English",
        "Thomas",
        "Coryat",
        "England",
        "Latin",
        "God",
        "France",
        "Cardinal",
        "Richelieu",
        "China",
        "South",
        "Asia",
        "Middle",
        "East",
        "Africa",
      ],
      glossed: [
        "well-mannered",
        "diners",
        "neatly",
        "wealthy",
        "princess",
        "golden",
        "excessive",
        "luxury",
        "punishment",
        "pasta",
        "mocked",
        "nickname",
        "fork-bearer",
        "faintly",
        "ridiculous",
        "unpleasant",
        "households",
        "respectable",
        "affordable",
        "chopsticks",
        "polite",
        "powerful",
        "presented",
        "traveler",
        "named",
        "widely",
        "curve",
        "rounded",
        "disliked",
        "shaped",
      ],
      questions: [
        [
          ["How did most Europeans eat before the fork became common?", "叉子普及之前，大多数欧洲人怎样吃饭？"],
          ["With a knife, a spoon and their fingers", "用刀、勺子和手指"],
          [
            ["With chopsticks", "用筷子"],
            ["With large kitchen forks", "用大的厨房叉子"],
          ],
          [
            '"They used a knife to cut their food, a spoon for soup, and their fingers for almost everything else."',
            "他们用刀切食物，用勺子喝汤，几乎其他一切都用手指。",
          ],
        ],
        [
          ["According to the writer, what mainly drove the spread of the fork?", "根据作者的说法，叉子传播的主要动力是什么？"],
          ["Changing ideas about manners rather than practical need", "关于礼仪的观念变化，而不是实际需要"],
          [
            ["A law passed by the church", "教会通过的一项法律"],
            ["The invention of pasta", "意大利面的发明"],
          ],
          ['"It was driven less by practical need than by ideas about manners."', "推动它的与其说是实际需要，不如说是关于礼仪的观念。"],
        ],
        [
          ["Why does the writer mention chopsticks and eating with the hand?", "作者为什么提到筷子和用手吃饭？"],
          [
            "To show that the European path was one of several, not the only natural one",
            "说明欧洲的道路只是几种之一，而不是唯一自然的方式",
          ],
          [
            ["To argue that forks are better than other tools", "论证叉子比其他工具更好"],
            ["To explain where the fork was invented", "解释叉子是在哪里发明的"],
          ],
          [
            '"Not every culture followed the same path," and table manners are "habits shaped by religion, class and fashion."',
            "并非每种文化都走了同样的道路，餐桌礼仪是由宗教、阶层和时尚塑造的习惯。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-when-the-railways-set-the-clocks",
      title: ["When the Railways Set the Clocks", "当铁路为时钟定时"],
      body: `Until the middle of the nineteenth century, every town kept its own time. Noon was the moment when the sun stood highest in the sky, and because the sun reaches that point earlier in the east than in the west, clocks in different towns showed different times. In Britain, Bristol was about ten minutes behind London; in the United States, where distances were much greater, the differences could be far larger. For most of history this did not matter, since no one could travel fast enough for a few minutes to make any difference.

The railways changed that. A train leaving London and stopping at a series of towns would arrive at each one according to a clock that disagreed with the station clock of the next, and timetables became confusing and, worse, dangerous, since two trains on the same line needed to know exactly where the other was. In 1840, the Great Western Railway began to use London time at all its stations, and other British companies soon followed. By 1855, most public clocks in Britain showed the time of the observatory at Greenwich, in London, and the change spread so completely that many people came to call it railway time. Parliament did not make Greenwich time the legal time of the whole country until 1880, long after most people had already adopted it.

The problem was much more serious in North America. Around 1880, American railroads used dozens of different standard times, each company choosing its own, and a traveler crossing the country might have to adjust a watch many times. Stations sometimes had several clocks on the wall, one for each railroad that used them. The railroad companies finally agreed on a system of four time zones for the United States, each one hour apart, and on 18 November 1883 they changed to it all at once. Because clocks in many cities had to be set back by a few minutes at midday, the event became known as the day of two noons.

Not everyone accepted the change. Some critics complained that the railroads had no right to decide the time for everyone else, and a few cities refused for years to give up their local time. Detroit, for example, argued about the question for decades, at times using two different times at once. The national government of the United States did not make time zones law until 1918.

Meanwhile, the question had become international. A Canadian railway engineer, Sandford Fleming, had argued for a worldwide system of time zones after he missed a train in Ireland because of a misprinted timetable. In 1884, at a conference in Washington, representatives of twenty-five countries agreed that the line of longitude passing through Greenwich would serve as the starting point for measuring longitude around the world. Not all countries adopted standard time zones immediately, but by the middle of the twentieth century most of the world had done so.

The arrival of standard time changed how people related to the day. Time had once been something local, connected to the sun above a particular place; it became something shared, coordinated and controlled from a distance. Some historians argue that this was one of the ways in which industry reshaped ordinary life, teaching people to organize their activities by the clock rather than by the light. Today, when phones adjust their own time as soon as their owners land in another country, it is easy to forget that the hour on the screen was once a decision made by railroad managers.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Britain",
        "Bristol",
        "London",
        "United",
        "States",
        "Great",
        "Western",
        "Railway",
        "Greenwich",
        "Parliament",
        "North",
        "America",
        "American",
        "Detroit",
        "Canadian",
        "Sandford",
        "Fleming",
        "Ireland",
        "Washington",
      ],
      glossed: [
        "noon",
        "railways",
        "railroads",
        "railroad",
        "timetables",
        "timetable",
        "observatory",
        "zones",
        "midday",
        "noons",
        "misprinted",
        "longitude",
        "coordinated",
        "reshaped",
        "managers",
        "confusing",
        "traveler",
        "historians",
      ],
      questions: [
        [
          ["Why did clocks in different towns once show different times?", "为什么过去不同城镇的时钟显示不同的时间？"],
          ["Each town set noon by when the sun was highest there", "每个城镇都以当地太阳最高的时刻作为正午"],
          [
            ["Clocks were not accurate enough", "时钟不够准确"],
            ["Each town chose its own time for political reasons", "每个城镇出于政治原因选择自己的时间"],
          ],
          [
            '"Noon was the moment when the sun stood highest in the sky, and because the sun reaches that point earlier in the east than in the west, clocks in different towns showed different times."',
            "正午是太阳在天空中最高的时刻，由于太阳在东边比在西边更早到达这一点，不同城镇的时钟显示不同的时间。",
          ],
        ],
        [
          [
            "What can be inferred from the fact that Parliament made Greenwich time legal only in 1880?",
            "从议会到1880年才让格林尼治时间合法这件事可以推断出什么？",
          ],
          ["The law followed a change that the public had already made", "法律跟随的是公众已经完成的改变"],
          [
            ["Most people refused railway time until 1880", "大多数人直到1880年都拒绝铁路时间"],
            ["Parliament invented railway time", "铁路时间是议会发明的"],
          ],
          ['Parliament acted "long after most people had already adopted it."', "议会采取行动时，大多数人早已采用了它。"],
        ],
        [
          ["What is the main point of the final paragraph?", "最后一段的要点是什么？"],
          [
            "Standard time turned time from something local into something shared and controlled from a distance",
            "标准时间让时间从地方性的东西变成了共享并由远方控制的东西",
          ],
          [
            ["Phones keep better time than railway clocks", "手机比铁路时钟走得更准"],
            ["Railroad managers should not decide the time", "铁路经理不应该决定时间"],
          ],
          ['Time "became something shared, coordinated and controlled from a distance."', "时间变成了共享、协调并由远方控制的东西。"],
        ],
      ],
    }),
    passage({
      id: "c1-daily-did-the-washing-machine-save-time",
      title: ["Did the Washing Machine Save Time?", "洗衣机节省了时间吗？"],
      body: `Before running water and electricity reached ordinary homes, washing clothes was one of the hardest jobs in the household. In many places it took up a whole day each week, usually Monday, and it was done almost entirely by women and girls. Water had to be carried from a well or a pump, often many buckets of it, and heated over a fire. Clothes were soaked, rubbed by hand against a board, boiled, rinsed, twisted to remove the water and hung up to dry, and the next day they had to be ironed with heavy irons heated on the stove. A family's washing could easily require carrying hundreds of kilograms of water.

Electric washing machines began to appear in the United States in the early twentieth century, and by the middle of the century they were common in American homes; in much of Europe they spread in the decades after the Second World War. The Swedish doctor and public speaker Hans Rosling once described the washing machine as the greatest invention of the industrial revolution, remembering how his grandmother sat in front of the first machine in their home, watching it work through the whole program. For millions of women, he argued, it meant time to read, to learn and to do other things.

It seems obvious that machines like this saved time. Yet some historians have argued that the story is more complicated. In a well-known book published in 1983, the American historian Ruth Schwartz Cowan pointed out that studies of how full-time homemakers spent their days showed little decline in the hours they spent on housework between 1920 and 1970, the very period when washing machines, vacuum cleaners and electric irons were entering American homes. Cowan's explanation was that the machines had changed the work rather than reducing it. As washing became easier, standards rose: clothes and sheets were washed far more often than before, and people expected to wear clean clothes every day. Tasks that had once been shared with servants, paid washerwomen or other members of the family increasingly fell to a single woman working alone with her machines.

Other researchers have looked at the question from a different angle. Economists have argued that household appliances helped to make it possible for married women to take paid jobs outside the home, which they did in growing numbers from the middle of the century onward. On this view, even if a full-time homemaker did not work fewer hours, the machines made it possible for many women to combine housework with paid employment, something that would have been almost impossible when washing took a whole day. Critics of this argument point out that many other changes, including education, smaller families and new attitudes to women's work, were happening at the same time, and that it is hard to separate their effects.

The two views are not necessarily in conflict. The washing machine undoubtedly removed some of the most physically exhausting work that people did at home, and it gave households choices that had not existed before. What it did not do, by itself, was decide how the time it saved would be used. That depended on expectations about cleanliness, on who in the household was expected to do the work, and on what opportunities existed outside the home.

The question remains relevant today, as new devices promise to save time in the home. The history of the washing machine suggests that whether a machine gives people more free time depends not only on what the machine can do, but on the habits and expectations that grow up around it.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Monday",
        "United",
        "States",
        "American",
        "Europe",
        "Second",
        "World",
        "War",
        "Swedish",
        "Hans",
        "Rosling",
        "Ruth",
        "Schwartz",
        "Cowan",
        "Cowan's",
        "family's",
        "women's",
      ],
      glossed: [
        "household",
        "households",
        "buckets",
        "soaked",
        "rinsed",
        "twisted",
        "ironed",
        "irons",
        "stove",
        "kilograms",
        "grandmother",
        "homemakers",
        "homemaker",
        "housework",
        "servants",
        "washerwomen",
        "increasingly",
        "appliances",
        "employment",
        "undoubtedly",
        "exhausting",
        "cleanliness",
        "vacuum",
        "cleaners",
        "historians",
        "well-known",
        "historian",
        "pointed",
        "full-time",
        "fewer",
        "necessarily",
        "physically",
      ],
      questions: [
        [
          ["Why was washing clothes such hard work before electric machines?", "在有电动洗衣机之前，洗衣服为什么这么辛苦？"],
          ["Water had to be carried and heated, and clothes washed and dried by hand", "必须提水、烧水，衣服要用手洗、拧干和晾干"],
          [
            ["Soap had not yet been invented", "当时还没有发明肥皂"],
            ["Clothes were much heavier than today", "衣服比今天重得多"],
          ],
          [
            '"Water had to be carried from a well or a pump, often many buckets of it, and heated over a fire."',
            "水必须从井里或水泵里提来，常常要很多桶，还要在火上烧热。",
          ],
        ],
        [
          [
            "What was Cowan's explanation for why homemakers did not spend less time on housework?",
            "考恩如何解释家庭主妇花在家务上的时间为什么没有减少？",
          ],
          ["Standards rose, and work once shared fell to one woman alone", "标准提高了，过去分担的工作落到了一个女人身上"],
          [
            ["The machines often broke down", "机器经常坏"],
            ["Women did not trust the new machines", "妇女不信任新机器"],
          ],
          [
            '"As washing became easier, standards rose," and tasks once shared "increasingly fell to a single woman working alone with her machines."',
            "随着洗衣变得容易，标准提高了，过去分担的工作越来越多地落到一个独自使用机器的女人身上。",
          ],
        ],
        [
          ["How does the writer treat the two views in the fifth paragraph?", "作者在第五段如何对待这两种观点？"],
          [
            "The writer argues that both can be true, since the machine did not decide how saved time was used",
            "作者认为两者都可以成立，因为机器并不决定节省下来的时间如何使用",
          ],
          [
            ["The writer rejects Cowan's view completely", "作者完全否定了考恩的观点"],
            ["The writer says the economists were wrong", "作者说经济学家错了"],
          ],
          [
            '"The two views are not necessarily in conflict... What it did not do, by itself, was decide how the time it saved would be used."',
            "这两种观点不一定冲突……它本身并没有决定节省下来的时间将如何使用。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-the-glue-that-did-not-stick",
      title: ["The Glue That Did Not Stick", "粘不牢的胶"],
      body: `In 1968, Spencer Silver, a chemist working for the American company 3M, was trying to develop a very strong glue for use in building aircraft. Instead, he produced something that seemed to be the opposite of what he wanted: a glue that stuck to surfaces only lightly and could be peeled off easily, leaving no mark, and then stuck again. It was made of tiny round particles that touched a surface only at a few points, which is why it held so weakly. Silver found it fascinating, but neither he nor anyone else could think of a good use for it.

For several years, Silver gave talks about his discovery to colleagues across the company, hoping that someone would find a purpose for it. He suggested that it might be used on a notice board, so that papers could be stuck to it and removed, and a product of that kind was produced, but it did not sell well. The glue might have been forgotten entirely if one of the people who heard his talks had not had a problem of his own.

Art Fry, another 3M scientist, sang in a church choir. He used small pieces of paper to mark the pages of his hymn book, but they kept falling out whenever he opened it, and he would lose his place. In 1974, while sitting in church, he remembered Silver's glue and realized that a bookmark coated with it would stay in place without damaging the page. Back at work, he began to experiment, and he soon found that the notes were useful for much more than marking pages. He used them to write messages on documents and pass them to colleagues, who could reply on the same note. The notes, he realized, were a new way of communicating.

Turning the idea into a product was not easy. Coating paper with the glue so that it stuck to the note rather than to whatever it was placed on required new manufacturing methods, and some managers doubted that people would pay for paper they could get free by tearing up old sheets. When the company first tested the product in 1977, in four cities, under the name Press 'n Peel, sales were poor. The problem, it turned out, was that people did not understand what the notes were for until they had used them.

The next year, the company tried a different approach. In the city of Boise, in Idaho, it gave away large quantities of free samples to offices, and when the samples ran out, a remarkably large proportion of the people who had tried them wanted to buy more. Encouraged by this result, 3M launched the product across the United States in 1980 under the name Post-it Notes, and it soon became one of the most familiar office supplies in the world. The famous pale yellow color was itself something of an accident: according to the company, the laboratory next door happened to have spare yellow paper when the first notes were made.

The story of the Post-it Note is often told as an example of a lucky accident, but luck was only part of it. Silver's glue existed for years without a use, and it might have remained a curiosity if the company had not allowed him to share it widely and allowed Fry time to experiment. It also shows that some products create the need they satisfy. Before they existed, few people would have said that they needed a small piece of paper that could stick and unstick, and yet once people had them, many found it hard to imagine working without them.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Spencer",
        "Silver",
        "Silver's",
        "American",
        "3M",
        "Art",
        "Fry",
        "Press",
        "'n",
        "Peel",
        "Boise",
        "Idaho",
        "United",
        "States",
        "Post-it",
        "Notes",
        "Note",
        "M",
        "n",
      ],
      glossed: [
        "aircraft",
        "peeled",
        "particles",
        "fascinating",
        "colleagues",
        "choir",
        "hymn",
        "bookmark",
        "coated",
        "coating",
        "manufacturing",
        "managers",
        "tearing",
        "samples",
        "remarkably",
        "proportion",
        "supplies",
        "pale",
        "spare",
        "curiosity",
        "unstick",
        "widely",
        "lightly",
        "weakly",
        "marking",
        "placed",
        "doubted",
        "tested",
      ],
      questions: [
        [
          ["Why did Silver's glue hold so weakly?", "为什么西尔弗的胶粘得这么不牢？"],
          [
            "It was made of tiny round particles that touched a surface at only a few points",
            "它由细小的圆形颗粒构成，只在少数几个点接触表面",
          ],
          [
            ["It was made with too little water", "它是用太少的水做成的"],
            ["It dried too quickly", "它干得太快"],
          ],
          [
            '"It was made of tiny round particles that touched a surface only at a few points, which is why it held so weakly."',
            "它由细小的圆形颗粒构成，只在少数几个点接触表面，这就是它粘得这么不牢的原因。",
          ],
        ],
        [
          ["Why did the first test of the product in 1977 fail?", "为什么1977年第一次试销失败了？"],
          ["People did not understand what the notes were for until they had used them", "人们在用过之前并不明白这些便条是做什么用的"],
          [
            ["The glue did not work on paper", "这种胶在纸上不起作用"],
            ["The notes were too expensive", "便条太贵了"],
          ],
          ['"People did not understand what the notes were for until they had used them."', "人们在用过之前并不明白这些便条是做什么用的。"],
        ],
        [
          ["What does the writer argue in the last paragraph?", "作者在最后一段论证了什么？"],
          [
            "The success depended on more than luck, and some products create the need they satisfy",
            "成功不仅仅靠运气，有些产品创造了它们所满足的需求",
          ],
          [
            ["The Post-it Note was a lucky accident and nothing more", "便利贴只是一次幸运的意外"],
            ["Companies should stop doing research", "公司应该停止做研究"],
          ],
          [
            '"Luck was only part of it." It "also shows that some products create the need they satisfy."',
            "运气只是其中一部分。它还表明，有些产品创造了它们所满足的需求。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-noodles-in-three-minutes",
      title: ["Noodles in Three Minutes", "三分钟的面条"],
      body: `In the hungry years after the Second World War, Japan was short of almost everything, and food was among the scarcest. Momofuku Ando, a businessman in Osaka, later said that one winter evening he saw a long line of cold, tired people waiting outside a stall that sold hot bowls of ramen, the noodle soup that was becoming popular in Japan, and that the sight stayed with him. He came to believe that a country could not be at peace until its people had enough to eat, and he wanted to find a way to make noodles that anyone could prepare quickly at home.

For years, other business took his attention, and at one point he lost almost everything when a credit union of which he was chairman failed. In 1957, at the age of forty-seven, with little money left, he began to work on the problem in a small shed behind his house in the town of Ikeda, near Osaka. Working alone, often late into the night, he set himself several goals. The noodles had to taste good, keep for a long time without refrigeration, be cheap, be safe to eat, and be ready in a few minutes with nothing more than hot water.

The hardest problem was finding a way to dry the noodles so that they could be stored and then brought back to life quickly. Ando tried many methods without success. The answer, according to his own account, came when he watched his wife making tempura, the Japanese dish of fish and vegetables fried in a light batter. He noticed that frying drove the water out of the batter, leaving tiny holes behind. If cooked, flavored noodles were fried in hot oil, he reasoned, the water would escape and leave the noodles full of small holes, and when hot water was poured over them later, it would flow back into those holes and soften them within minutes. The method worked. In August 1958, after a year of experiments, his company launched Chicken Ramen, the world's first instant noodles.

At first the product was regarded as a luxury, since it cost several times more than fresh noodles from a shop. Yet it sold quickly, and within a few years instant noodles had become a familiar part of Japanese life. Ando's next idea came in 1966, during a visit to the United States, when he saw buyers at a supermarket break his noodles into paper cups, pour hot water over them and eat them with forks, because they had no bowls. The observation led to Cup Noodles, launched in 1971, in which the noodles came in their own container, ready to eat. The cup made the product easy to eat anywhere, in an office, on a train or at a desk late at night, and it helped instant noodles spread around the world.

Today, more than one hundred billion servings of instant noodles are eaten every year, in almost every country. They are cheap, easy to store and transport, and they are often among the foods sent to people affected by disasters. At the same time, nutrition experts have criticized them for containing large amounts of salt and fat and relatively little of the protein, fiber and vitamins that a healthy diet needs. Many people who eat them regularly add vegetables, eggs or meat to make a fuller meal.

Ando lived to the age of ninety-six, and in 2005, two years before his death, a form of his noodles designed for eating without gravity was taken into space by a Japanese astronaut. A museum about instant noodles now stands in Ikeda, with a copy of his shed. His story is often presented as an example of persistence, a man who started again with nothing in middle age; it is also an example of how a simple observation in a kitchen, connected to a clear purpose, can change the eating habits of much of the world.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Second",
        "World",
        "War",
        "Japan",
        "Momofuku",
        "Ando",
        "Ando's",
        "Osaka",
        "Ikeda",
        "Japanese",
        "August",
        "Chicken",
        "Ramen",
        "United",
        "States",
        "Cup",
        "Noodles",
        "world's",
      ],
      glossed: [
        "scarcest",
        "businessman",
        "stall",
        "ramen",
        "credit",
        "chairman",
        "shed",
        "refrigeration",
        "tempura",
        "fried",
        "frying",
        "batter",
        "flavored",
        "soften",
        "instant",
        "luxury",
        "buyers",
        "supermarket",
        "container",
        "servings",
        "transport",
        "nutrition",
        "criticized",
        "protein",
        "fiber",
        "vitamins",
        "regularly",
        "fuller",
        "gravity",
        "astronaut",
        "presented",
        "persistence",
        "stored",
        "reasoned",
      ],
      questions: [
        [
          ["Which of these was one of Ando's goals for his noodles?", "下面哪一项是安藤对他的面条设定的目标之一？"],
          ["They had to be ready in a few minutes with only hot water", "只用热水就能在几分钟内做好"],
          [
            ["They had to be sold only in Osaka", "只能在大阪销售"],
            ["They had to be eaten with chopsticks", "必须用筷子吃"],
          ],
          ['They had to "be ready in a few minutes with nothing more than hot water."', "它们必须只用热水就能在几分钟内做好。"],
        ],
        [
          ["What did watching his wife make tempura show Ando?", "看妻子做天妇罗让安藤明白了什么？"],
          ["Frying drives out water and leaves holes that hot water can later fill", "油炸能把水分逼出，留下热水日后可以流回的小孔"],
          [
            ["That noodles taste better with fish", "面条配鱼更好吃"],
            ["That noodles should be dried in the sun", "面条应该在阳光下晒干"],
          ],
          [
            '"He noticed that frying drove the water out of the batter, leaving tiny holes behind."',
            "他注意到油炸把面糊里的水分逼了出来，留下了细小的孔。",
          ],
        ],
        [
          ["Why does the writer mention the criticism from nutrition experts?", "作者为什么提到营养专家的批评？"],
          ["To give a balanced picture of a product that has both benefits and weaknesses", "对这种既有好处也有缺点的产品给出全面的评价"],
          [
            ["To argue that instant noodles should be banned", "主张禁止方便面"],
            ["To explain why Ando stopped making noodles", "解释安藤为什么停止做面条"],
          ],
          [
            'The writer first lists benefits and then says "at the same time, nutrition experts have criticized them" for salt and fat.',
            "作者先列出好处，然后说与此同时营养专家批评它们含有大量盐和脂肪。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-a-cup-of-tea-at-four",
      title: ["A Cup of Tea at Four", "四点钟的一杯茶"],
      body: `Tea arrived in Britain in the middle of the seventeenth century, brought from China by Dutch and then English traders, and for a long time it was an expensive drink for the wealthy. Its popularity at court is often credited to Catherine of Braganza, the Portuguese princess who married King Charles II in 1662 and who was already used to drinking tea at home. Because tea was heavily taxed, it was also widely smuggled; by the late eighteenth century, much of the tea drunk in Britain had entered the country illegally. In 1784, the government cut the tax sharply, and tea quickly became cheaper and far more common, until it was drunk by people of every class.

The custom of afternoon tea, however, came later, and it is usually traced to one woman. In the early nineteenth century, the main evening meal among the upper classes had moved later and later, so that dinner was often served at eight o'clock or even after. Breakfast was early, and lunch was a light meal, which left a long gap in the afternoon. According to the traditional story, Anna Russell, the Duchess of Bedford, began around 1840 to ask for tea, bread and butter and cake to be brought to her room in the late afternoon, to prevent what she called a sinking feeling. She soon began inviting friends to join her, and the habit spread through fashionable society.

By the later part of the century, afternoon tea had become an elaborate social occasion. Hostesses served tea in fine china, with thin sandwiches, scones, cakes and biscuits, and the event had its own rules about dress, conversation and the proper way to hold a cup. It was also an occasion at which women had a particular kind of authority, since it was usually the hostess who organised the gathering and poured the tea. Fashion followed: special tea gowns, looser and more comfortable than formal dress, were designed for the occasion.

Afternoon tea was not the same as high tea, a phrase that is often misunderstood. Among working families, particularly in the north of England and in Scotland, the main meal after a day of work was eaten in the early evening, and it included tea with hot dishes such as meat, fish or pies. It was called high tea, perhaps because it was eaten at a high dining table rather than at the low tables of a drawing room where afternoon tea was served. Despite its grand-sounding name, high tea was a practical meal for hungry workers rather than a fashionable ritual.

Tea also changed public life. In 1864, a woman managing a bakery shop of the Aerated Bread Company in London began serving tea and food to customers, and the company's tea shops spread across the city. Such tea rooms were among the first public places where women could meet and eat without a male companion and without damaging their reputation, at a time when respectable women rarely went alone into restaurants or public houses. Some historians have noted that tea rooms became meeting places for women campaigning for the right to vote.

Today, few British families sit down to a full afternoon tea every day, and the custom survives mainly as a treat, served in hotels and cafés on special occasions. Tea itself remains extremely popular, though coffee has gained ground. The history of afternoon tea is a reminder that eating habits are shaped by much more than hunger: by working hours, by class, by the roles of men and women, and by the changing times at which a society chooses to sit down and eat.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Britain",
        "British",
        "China",
        "Dutch",
        "English",
        "Catherine",
        "Braganza",
        "Portuguese",
        "King",
        "Charles",
        "II",
        "Anna",
        "Russell",
        "Duchess",
        "Bedford",
        "England",
        "Scotland",
        "Aerated",
        "Bread",
        "Company",
        "London",
        "company's",
      ],
      glossed: [
        "traders",
        "wealthy",
        "popularity",
        "court",
        "credited",
        "princess",
        "heavily",
        "taxed",
        "widely",
        "smuggled",
        "illegally",
        "sharply",
        "traced",
        "fashionable",
        "elaborate",
        "hostesses",
        "hostess",
        "scones",
        "biscuits",
        "organised",
        "gowns",
        "looser",
        "misunderstood",
        "pies",
        "drawing",
        "grand-sounding",
        "ritual",
        "bakery",
        "companion",
        "reputation",
        "respectable",
        "campaigning",
        "historians",
        "cafés",
        "extremely",
        "shaped",
        "noted",
      ],
      questions: [
        [
          ["Why did tea become cheaper and more common after 1784?", "为什么1784年以后茶变得更便宜、更普遍了？"],
          ["The government cut the tax on it sharply", "政府大幅降低了茶税"],
          [
            ["Tea began to be grown in Britain", "英国开始种茶"],
            ["Smuggling was finally stopped by the navy", "走私终于被海军制止了"],
          ],
          [
            '"In 1784, the government cut the tax sharply, and tea quickly became cheaper and far more common."',
            "1784年，政府大幅降低了税收，茶很快变得更便宜、更普遍了。",
          ],
        ],
        [
          ["What problem did afternoon tea solve for the upper classes?", "下午茶为上层阶级解决了什么问题？"],
          ["The long gap between lunch and a late dinner", "午饭和很晚的晚饭之间的长时间空档"],
          [
            ["They had nowhere to meet their friends", "他们没有地方见朋友"],
            ["They could not afford dinner", "他们吃不起晚饭"],
          ],
          [
            '"Dinner was often served at eight o\'clock or even after... which left a long gap in the afternoon."',
            "晚饭常常在八点甚至更晚才吃……这在下午留下了很长的空档。",
          ],
        ],
        [
          [
            "What does the writer suggest about tea rooms such as those of the Aerated Bread Company?",
            "作者对充气面包公司那样的茶室有什么看法？",
          ],
          ["They gave women a new kind of freedom in public life", "它们给了妇女在公共生活中一种新的自由"],
          [
            ["They were mainly for working men", "它们主要是为劳动男子开设的"],
            ["They replaced afternoon tea at home", "它们取代了家里的下午茶"],
          ],
          [
            'They were "among the first public places where women could meet and eat without a male companion and without damaging their reputation."',
            "它们是最早一批妇女可以在没有男性陪伴、也不损害名声的情况下聚会和吃饭的公共场所。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-moving-the-clocks",
      title: ["Moving the Clocks", "调整时钟"],
      body: `Twice a year, in many countries, people move their clocks forward or back by an hour, losing an hour of sleep in spring and gaining one in autumn. The practice, known as daylight saving time in the United States and as summer time in Britain and much of Europe, is so familiar that it is easy to forget how recent and how controversial it is.

The idea is often traced to Benjamin Franklin, who in 1784, while living in Paris, wrote a humorous letter to a newspaper suggesting that Parisians could save a fortune in candles if they simply got up earlier and used the morning light. He proposed taxing window shutters and firing cannons at sunrise to wake people up. Franklin was joking, and he did not propose changing the clocks at all. The first serious proposal to move the clocks came more than a century later, from George Hudson, a scientist in New Zealand who wanted more light after work to collect insects. In Britain, a builder named William Willett, frustrated that so many people slept through bright summer mornings, began in 1907 to campaign for the clocks to be moved in summer. He spent much of his own money on the campaign, but he died in 1915 without seeing it adopted.

What finally made the change happen was war. In 1916, during the First World War, Germany moved its clocks forward to reduce the use of coal for lighting, and Britain and many other countries soon did the same. The United States adopted the practice in 1918, abandoned it the following year after complaints, especially from farmers, whose work depended on the sun rather than the clock, and brought it back during the Second World War. For decades afterward, American states and cities chose their own rules, producing such confusion that, on one bus route of about fifty kilometers between two towns in the years before 1966, passengers reportedly had to change their watches seven times. A national law in 1966 created a common system, though states were allowed to stay on standard time all year, as Arizona and Hawaii do today.

The main argument for the practice has always been that it saves energy. Yet the evidence is mixed. When the state of Indiana adopted daylight saving time across the whole state in 2006, economists compared electricity use before and after and found that it had increased slightly, apparently because the savings in lighting were more than balanced by greater use of heating in cool mornings and air conditioning in hot evenings. Other studies in other places have found small savings. In a world where lighting is far more efficient than it was in 1916, the effect on energy appears to be small either way.

Critics also point to effects on health. Studies have found that in the days after the clocks go forward in spring, when people lose an hour of sleep, there are small increases in heart attacks and in road accidents, though researchers continue to debate how large these effects are. Supporters argue that lighter evenings encourage people to spend time outdoors, to exercise and to shop, and that they may reduce some kinds of crime.

In 2019, the European Parliament voted to end the practice of changing clocks, but the plan stalled because member countries could not agree on whether to stay permanently on summer or winter time. Many American states have passed similar laws that depend on action by the national government. The debate shows how a measure introduced in an emergency can become a habit that is surprisingly difficult to change, even when many people agree that the original reasons no longer apply.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "United",
        "States",
        "Britain",
        "Europe",
        "European",
        "Benjamin",
        "Franklin",
        "Paris",
        "Parisians",
        "George",
        "Hudson",
        "New",
        "Zealand",
        "William",
        "Willett",
        "First",
        "Second",
        "World",
        "War",
        "Germany",
        "American",
        "Arizona",
        "Hawaii",
        "Indiana",
        "Parliament",
      ],
      glossed: [
        "daylight",
        "controversial",
        "traced",
        "humorous",
        "fortune",
        "candles",
        "taxing",
        "shutters",
        "firing",
        "cannons",
        "sunrise",
        "named",
        "frustrated",
        "campaign",
        "abandoned",
        "confusion",
        "reportedly",
        "economists",
        "efficient",
        "lighter",
        "outdoors",
        "stalled",
        "permanently",
        "surprisingly",
        "joking",
        "builder",
        "lighting",
        "conditioning",
        "supporters",
      ],
      questions: [
        [
          ["What was Franklin's letter actually about?", "富兰克林的信实际上是关于什么的？"],
          [
            "A joke about saving candles by getting up earlier, not about changing clocks",
            "一个关于早起以节省蜡烛的玩笑，而不是关于调整时钟",
          ],
          [
            ["A serious plan to move the clocks in summer", "一个夏季调快时钟的严肃计划"],
            ["A proposal to use more candles in winter", "一个冬天多用蜡烛的建议"],
          ],
          ['"Franklin was joking, and he did not propose changing the clocks at all."', "富兰克林是在开玩笑，他根本没有提议调整时钟。"],
        ],
        [
          ["What did the study in Indiana find?", "印第安纳州的研究发现了什么？"],
          [
            "Electricity use rose slightly, because heating and cooling outweighed the savings in lighting",
            "用电量略有上升，因为取暖和空调的用电抵消了照明的节省",
          ],
          [
            ["Electricity use fell sharply", "用电量大幅下降"],
            ["People stopped using air conditioning", "人们不再使用空调"],
          ],
          [
            '"It had increased slightly, apparently because the savings in lighting were more than balanced by greater use of heating in cool mornings and air conditioning in hot evenings."',
            "用电量略有增加，显然是因为照明的节省被凉爽早晨更多的取暖和炎热傍晚更多的空调所抵消。",
          ],
        ],
        [
          [
            "What general point does the writer draw from the debate in the last paragraph?",
            "作者在最后一段从这场争论中得出了什么普遍观点？",
          ],
          [
            "A measure introduced in an emergency can become a habit that is hard to change",
            "在紧急情况下采取的措施可能变成难以改变的习惯",
          ],
          [
            ["Clocks should never be changed", "时钟永远不应该调整"],
            ["Europe and America always agree", "欧洲和美国总是意见一致"],
          ],
          [
            '"A measure introduced in an emergency can become a habit that is surprisingly difficult to change."',
            "在紧急情况下采取的措施可能变成一种出人意料地难以改变的习惯。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-the-shop-where-customers-served-themselves",
      title: ["The Shop Where Customers Served Themselves", "顾客自助服务的商店"],
      body: `For most of history, buying food was a conversation. A customer entering a grocery store in the early twentieth century would usually find the goods behind a long counter, on shelves that only the staff could reach. The customer handed over a list or asked for each item, and a clerk fetched it, weighed it if necessary, wrapped it and added up the bill, while other customers waited their turn. The system depended on the knowledge and judgment of the clerk, who often knew customers by name and might recommend one product over another.

On 6 September 1916, a businessman named Clarence Saunders opened a different kind of shop in Memphis, Tennessee. He called it Piggly Wiggly, and when people asked him why, he reportedly said that he had chosen the name so that they would ask. Customers entered through a turnstile, picked up a basket and walked along a fixed path past open shelves, choosing goods for themselves. Every item was clearly marked with its price. At the end of the path, a cashier added up the purchases and took payment. There were no clerks to fetch things, and no waiting for service.

Saunders presented his store as a benefit to shoppers, who could take their time, compare products and avoid the pressure of a clerk. It also saved a great deal of money, since a self-service store needed far fewer staff, and Saunders argued that the savings could be passed on to customers in lower prices. He patented the design of his store in 1917 and sold the right to use it to other owners, and Piggly Wiggly stores spread rapidly across the United States; within a few years there were well over a thousand of them. Saunders himself later lost control of the company after a failed attempt to defeat investors who were betting against its shares, but the idea he had popularized could not be stopped. In the decades that followed, self-service became the normal way of selling food, first in the United States and later across much of the world.

The change had consequences that went far beyond the shop. When customers chose goods from a shelf without anyone to advise them, the packaging had to do the work that the clerk had once done. Brands became far more important, since a familiar name and an attractive package could persuade a shopper in the few seconds that the shopper spent looking at a shelf. Manufacturers invested heavily in advertising, so that customers would already know what they wanted before they entered the store. Shops began to think carefully about where to place products, putting the items they most wanted to sell at eye level and placing everyday goods such as milk and bread at the back, so that customers had to walk past many other things to reach them.

Some observers regretted what was lost. The clerk's knowledge and personal relationship with customers disappeared, and shopping became a more solitary activity. Others welcomed the freedom of being able to browse without being watched or hurried. Both views contain some truth, and the balance between them has continued to shift. Today, self-checkout machines have extended the same idea, removing the cashier as well, while online shopping has turned the shelf into a screen and replaced the clerk's recommendations with ones produced by computers.

The story of Piggly Wiggly is an example of how a change in the way something is sold can transform not only shops but the products themselves, the industries that make them, and even the way people decide what to buy.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: ["Clarence", "Saunders", "Memphis", "Tennessee", "Piggly", "Wiggly", "United", "States", "clerk's"],
      glossed: [
        "grocery",
        "staff",
        "clerk",
        "clerks",
        "fetched",
        "weighed",
        "wrapped",
        "judgment",
        "businessman",
        "named",
        "reportedly",
        "turnstile",
        "cashier",
        "purchases",
        "presented",
        "shoppers",
        "shopper",
        "self-service",
        "fewer",
        "patented",
        "rapidly",
        "betting",
        "shares",
        "popularized",
        "packaging",
        "brands",
        "attractive",
        "manufacturers",
        "heavily",
        "observers",
        "solitary",
        "browse",
        "hurried",
        "self-checkout",
        "recommendations",
        "counter",
        "handed",
        "marked",
        "placing",
      ],
      questions: [
        [
          ["How did a customer buy food in a typical store before Piggly Wiggly?", "在小猪扭扭出现之前，顾客在典型的商店里怎样买食物？"],
          ["A clerk fetched each item from behind a counter", "店员从柜台后面取来每件商品"],
          [
            ["The customer took goods from open shelves", "顾客从开放的货架上拿商品"],
            ["The goods were delivered by post", "商品通过邮寄送达"],
          ],
          [
            '"The customer handed over a list or asked for each item, and a clerk fetched it."',
            "顾客递上一张单子或逐件要商品，然后店员把它取来。",
          ],
        ],
        [
          ["Why did brands and packaging become more important with self-service?", "为什么自助服务让品牌和包装变得更重要？"],
          [
            "With no clerk to advise them, customers were persuaded by what they saw on the shelf",
            "没有店员给建议，顾客要靠货架上看到的东西来说服",
          ],
          [
            ["Laws required every product to have a brand", "法律要求每种产品都必须有品牌"],
            ["Packages made goods cheaper", "包装让商品更便宜"],
          ],
          [
            '"When customers chose goods from a shelf without anyone to advise them, the packaging had to do the work that the clerk had once done."',
            "当顾客在没有人给建议的情况下从货架上挑选商品时，包装必须承担过去由店员承担的工作。",
          ],
        ],
        [
          ["Why do shops place milk and bread at the back?", "商店为什么把牛奶和面包放在后面？"],
          ["So that customers walk past many other products on the way", "让顾客在路上经过许多其他商品"],
          [
            ["Because they need to be kept cold", "因为它们需要冷藏"],
            ["Because few customers buy them", "因为很少有顾客买它们"],
          ],
          [
            'They were placed at the back "so that customers had to walk past many other things to reach them."',
            "把它们放在后面，是为了让顾客必须经过许多其他东西才能拿到它们。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-the-machine-that-made-summer-bearable",
      title: ["The Machine That Made Summer Bearable", "让夏天变得可以忍受的机器"],
      body: `The first modern air conditioning system was not designed to make anyone comfortable. In 1902, a printing company in Brooklyn, New York, had a problem: in the hot, humid summer, its paper absorbed moisture from the air and changed size slightly, so that when the colors of a picture were printed one after another, they did not line up properly. The company asked for help from the firm where a young engineer named Willis Carrier worked. Carrier designed a system that passed air over coils filled with cold water, which cooled the air and, more importantly, removed moisture from it. With the humidity under control, the paper stayed the same size, and the printing problem disappeared.

Carrier continued to improve his designs, and controlling the air soon proved useful in many other industries, from cloth mills to factories making food and medicine, where heat and moisture affected the product. Comfort came later. In the decade after 1920, cinemas in American cities began to install cooling systems and advertised them on signs outside, often with pictures of ice. On hot summer days, people went to the cinema as much for the cool air as for the film, and the idea of the summer film, released when audiences most wanted to sit indoors, has its origins partly in this period.

After the Second World War, smaller and cheaper units for homes became available in the United States, and their spread changed not only how people lived but where they lived. Hot regions of the American South and Southwest, where summers had made life difficult, grew rapidly in population over the following decades, and many historians believe that air conditioning was one of the reasons. The architecture of homes changed too. Houses had once been built with high ceilings, deep shaded porches and windows placed to allow air to flow through; with air conditioning, such features seemed less necessary, and many buildings were designed to be sealed against the outside air.

The technology also changed life far beyond the United States. Lee Kuan Yew, the first prime minister of Singapore, once described air conditioning as perhaps the most important invention of the twentieth century, arguing that it had made it possible for people in hot countries to work productively throughout the day. During heat waves, air conditioning saves lives, particularly among older people, who are most at risk from extreme heat.

Yet the cooling of buildings has a cost. According to the International Energy Agency, air conditioners and electric fans together account for roughly a tenth of all the electricity used in the world, and the number of air conditioners is expected to rise sharply as incomes grow in hot, crowded countries such as India and Indonesia. Much of that electricity is still produced by burning coal and gas, which adds to the warming of the climate, which in turn increases the demand for cooling. In addition, some of the chemicals used inside cooling systems have been found to damage the atmosphere when they escape. International agreements have phased out the most harmful of them and are reducing others.

Engineers and planners are looking for ways to break this cycle: more efficient machines, buildings designed to stay cool with less energy, trees and pale surfaces that reduce heat in cities, and electricity from cleaner sources. Some of the solutions resemble the methods used before air conditioning existed, such as shade, thick walls and good ventilation. The challenge is not to give up cooling, which for billions of people is a matter of health and not just comfort, but to provide it in a way that does not make the problem it solves worse.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Brooklyn",
        "New",
        "York",
        "Willis",
        "Carrier",
        "American",
        "Second",
        "World",
        "War",
        "United",
        "States",
        "South",
        "Southwest",
        "Lee",
        "Kuan",
        "Yew",
        "Singapore",
        "International",
        "Energy",
        "Agency",
        "India",
        "Indonesia",
      ],
      glossed: [
        "bearable",
        "conditioning",
        "printing",
        "humid",
        "absorbed",
        "moisture",
        "firm",
        "named",
        "coils",
        "cooled",
        "importantly",
        "humidity",
        "mills",
        "cinemas",
        "advertised",
        "indoors",
        "partly",
        "rapidly",
        "historians",
        "architecture",
        "ceilings",
        "shaded",
        "porches",
        "sealed",
        "productively",
        "extreme",
        "conditioners",
        "roughly",
        "sharply",
        "crowded",
        "atmosphere",
        "phased",
        "harmful",
        "planners",
        "efficient",
        "pale",
        "resemble",
        "ventilation",
        "properly",
        "cooling",
        "placed",
        "buildings",
        "prime",
      ],
      questions: [
        [
          ["What problem was Carrier's first system designed to solve?", "开利的第一个系统是为了解决什么问题？"],
          ["Paper changing size in humid air, which spoiled the printing", "纸张在潮湿空气中变形，破坏了印刷"],
          [
            ["Workers feeling too hot in summer", "工人夏天觉得太热"],
            ["Cinemas losing customers in summer", "电影院夏天失去顾客"],
          ],
          [
            '"Its paper absorbed moisture from the air and changed size slightly, so that when the colors of a picture were printed one after another, they did not line up properly."',
            "纸张从空气中吸收水分，尺寸略有变化，以致图画的颜色一层层印上去时对不齐。",
          ],
        ],
        [
          ["How did air conditioning change the design of houses?", "空调怎样改变了房屋的设计？"],
          [
            "Features that let air flow through seemed less necessary, and buildings were sealed",
            "让空气流通的设计显得不那么必要了，建筑变得封闭",
          ],
          [
            ["Houses were built with higher ceilings", "房子建得天花板更高"],
            ["Houses were built with more windows", "房子建了更多窗户"],
          ],
          [
            'With air conditioning, "such features seemed less necessary, and many buildings were designed to be sealed against the outside air."',
            "有了空调，这些设计显得不那么必要了，许多建筑被设计成与外面的空气隔绝。",
          ],
        ],
        [
          ["What cycle does the writer describe in the fifth paragraph?", "作者在第五段描述了什么循环？"],
          [
            "Cooling uses electricity that warms the climate, which increases the need for cooling",
            "制冷消耗的电力使气候变暖，又增加了对制冷的需求",
          ],
          [
            ["Cheaper machines lead to lower incomes", "更便宜的机器导致收入降低"],
            ["Cooler cities attract fewer people", "更凉爽的城市吸引的人更少"],
          ],
          [
            'Burning coal and gas "adds to the warming of the climate, which in turn increases the demand for cooling."',
            "燃烧煤和天然气加剧了气候变暖，反过来又增加了对制冷的需求。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-what-a-size-means",
      title: ["What a Size Means", "尺码意味着什么"],
      body: `Anyone who has tried on clothes in several shops knows that a size is not a fixed measurement. A shirt marked medium in one store may be tight, while the same size in another hangs loosely; a pair of trousers in one brand may fit perfectly, while the same number in another brand does not fit at all. The reason lies in the history of how sizes were created.

For most of history, clothes were made to measure, either at home or by tailors and dressmakers who took each customer's measurements individually. Ready-made clothing in standard sizes became common only in the nineteenth century, as factories began to produce clothes in large numbers. In the United States, an important step came during the Civil War, when the army needed to supply uniforms to hundreds of thousands of soldiers quickly. Measurements taken from soldiers showed that certain combinations of chest size, height and other dimensions appeared again and again, and manufacturers used this information to produce men's clothing in a limited range of sizes. Men's sizes are still often based on direct measurements, such as the chest, waist or neck in inches.

Women's clothing developed differently. For a long time, women's ready-made clothes were sold in sizes that varied greatly from one maker to another, and many women still had clothes made or altered to fit. In 1939 and 1940, the United States Department of Agriculture carried out a large study of women's bodies, measuring about fifteen thousand volunteers in many states. The researchers, Ruth O'Brien and Meyer Girshick, hoped to create a scientific system of sizes. The study had important limitations: the volunteers did not fully represent the population, and the researchers also relied heavily on the assumption that a woman's body could be described by a small number of measurements, particularly the bust. Nevertheless, their results became the basis of a commercial standard published in 1958, which assigned numbers to combinations of measurements.

The standard was voluntary, and over the following decades many companies changed their sizes. In general, the measurements attached to each number grew larger, so that a woman who needed a size twelve when the standard appeared might later fit a size eight or smaller. This trend, often called vanity sizing, is commonly explained by the idea that customers are more likely to buy clothes marked with a smaller number, although some experts point out that it also reflects the fact that average bodies have changed. The government withdrew the standard in 1983, and since then each company has been free to use its own system.

The result is the confusion that shoppers know today. One study after another has found that clothes with the same size label can differ by several centimeters in important measurements, even within the same brand. For buyers online, who cannot try clothes on before buying them, this makes choosing the right size especially difficult, and a large share of clothes bought online are returned because they do not fit, creating costs for companies and waste for the environment.

Some companies now offer more detailed measurements for each item, or use technology that suggests a size based on a customer's body or past purchases. Yet the underlying problem may never be fully solved, because human bodies vary in far more ways than any short list of numbers can describe. The history of clothing sizes is, in a sense, the history of trying to fit the endless variety of real bodies into a convenient system, and of the compromises that this requires.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "United",
        "States",
        "Civil",
        "War",
        "Department",
        "Agriculture",
        "Ruth",
        "O'Brien",
        "Meyer",
        "Girshick",
        "customer's",
        "men's",
        "women's",
        "Women's",
        "Men's",
        "woman's",
      ],
      glossed: [
        "measurement",
        "measurements",
        "marked",
        "tight",
        "loosely",
        "brand",
        "tailors",
        "dressmakers",
        "individually",
        "ready-made",
        "uniforms",
        "combinations",
        "dimensions",
        "manufacturers",
        "inches",
        "altered",
        "volunteers",
        "limitations",
        "heavily",
        "assumption",
        "bust",
        "commercial",
        "assigned",
        "voluntary",
        "vanity",
        "sizing",
        "withdrew",
        "confusion",
        "shoppers",
        "label",
        "buyers",
        "purchases",
        "underlying",
        "endless",
        "convenient",
        "compromises",
        "fully",
        "differently",
        "greatly",
        "maker",
        "commonly",
      ],
      questions: [
        [
          ["How did the Civil War help create men's clothing sizes?", "南北战争怎样帮助形成了男装尺码？"],
          [
            "Measurements of soldiers showed common combinations that makers used for sizes",
            "士兵的测量数据显示了常见的身材组合，制造商据此制定尺码",
          ],
          [
            ["Soldiers designed their own uniforms", "士兵自己设计军装"],
            ["The war ended the work of tailors", "战争结束了裁缝的工作"],
          ],
          [
            '"Measurements taken from soldiers showed that certain combinations of chest size, height and other dimensions appeared again and again."',
            "从士兵身上量得的数据表明，某些胸围、身高和其他尺寸的组合一再出现。",
          ],
        ],
        [
          ["What was one limitation of the 1939 to 1940 study?", "1939年至1940年的研究有什么局限？"],
          ["The volunteers did not fully represent the population", "志愿者不能充分代表全体人口"],
          [
            ["It measured only men", "它只测量了男性"],
            ["It was never published", "它从未发表"],
          ],
          ['"The volunteers did not fully represent the population."', "志愿者不能充分代表全体人口。"],
        ],
        [
          ["What does the writer suggest about why the problem may never be fully solved?", "作者认为这个问题为什么可能永远无法完全解决？"],
          ["Bodies vary in more ways than a short list of numbers can describe", "人的身体变化的方式比一串简短的数字所能描述的更多"],
          [
            ["Companies refuse to use technology", "公司拒绝使用技术"],
            ["Shoppers do not care about fit", "顾客不在乎是否合身"],
          ],
          [
            '"Human bodies vary in far more ways than any short list of numbers can describe."',
            "人的身体变化的方式远远多于任何一串简短的数字所能描述的。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-the-burr-on-the-dogs-coat",
      title: ["The Burr on the Dog's Coat", "狗毛上的芒刺"],
      body: `In 1941, a Swiss engineer named George de Mestral returned from a walk in the countryside with his dog and found that both his trousers and the dog's coat were covered in burrs, the small, round seed cases of a wild plant that cling to anything that brushes against them. Many people would simply have pulled them off and thrown them away. De Mestral, who had been interested in inventing things since childhood, wanted to know why they stuck so firmly, and he examined one under a microscope.

What he saw was a mass of tiny hooks, each one shaped to catch on the loops of thread in cloth or the hair of an animal. The plant used the hooks to spread its seeds, which were carried away by passing animals and dropped somewhere new. De Mestral realized that the same principle could be used to make a fastener: one strip of material covered in tiny hooks and another covered in tiny loops, which would hold firmly when pressed together and could be pulled apart and joined again many times.

The idea was simple, but making it work took years. De Mestral took his idea to weavers in Lyon, in France, which was then a center of the textile industry, and few of them took it seriously. One weaver agreed to help, and together they produced strips made of cotton, but the cotton hooks wore out quickly. The breakthrough came when de Mestral turned to nylon, a synthetic material that had been invented in the previous decade. He discovered that when nylon thread was sewn into loops and heated, it kept its shape, and that if the loops were cut in the right place, they formed strong hooks. Designing machines that could produce the material in large quantities was another long struggle. De Mestral received a patent in 1955, and he called his invention Velcro, a name formed from the French words for velvet and hook.

At first, the fashion world was not impressed. Many people thought the fastener looked cheap and ugly, and it was not widely used on clothing. Its reputation changed when it was used by the American space program in the years after 1960. Astronauts working in weightless conditions needed a simple way to keep objects from floating away and to put on and take off equipment while wearing thick gloves, and the hook-and-loop fastener was ideal. Once the public had seen it used in space, it began to appear on children's shoes, sports clothing, bags and medical equipment. Today it is used in countless products, from hospital bandages to military uniforms, and the name Velcro, which belongs to the company that makes it, is often used for similar fasteners made by other companies.

De Mestral's invention is often cited as one of the most famous examples of what is sometimes called biomimicry: the practice of studying solutions found in living things and using them to solve human problems. Other examples include surfaces that imitate the way water runs off certain leaves, and train designs inspired by the shape of a bird's beak. Nature has had millions of years to develop such solutions through evolution, and engineers increasingly look to it for ideas.

The story also says something about the nature of invention. The burrs that stuck to de Mestral's trousers had been sticking to people and animals for as long as both had existed. What made the difference was not the observation itself but the curiosity to look more closely, and the patience to spend years turning a small natural detail into a product that people could actually use.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Swiss",
        "George",
        "de",
        "De",
        "Mestral",
        "Mestral's",
        "Lyon",
        "France",
        "French",
        "Velcro",
        "American",
        "dog's",
        "bird's",
        "children's",
      ],
      glossed: [
        "burr",
        "burrs",
        "named",
        "countryside",
        "cling",
        "brushes",
        "firmly",
        "microscope",
        "hooks",
        "shaped",
        "principle",
        "fastener",
        "fasteners",
        "strip",
        "strips",
        "weavers",
        "weaver",
        "center",
        "textile",
        "breakthrough",
        "nylon",
        "synthetic",
        "sewn",
        "patent",
        "velvet",
        "impressed",
        "widely",
        "reputation",
        "astronauts",
        "weightless",
        "floating",
        "gloves",
        "hook-and-loop",
        "countless",
        "bandages",
        "uniforms",
        "cited",
        "biomimicry",
        "imitate",
        "inspired",
        "beak",
        "increasingly",
        "curiosity",
        "closely",
        "pressed",
        "seriously",
        "formed",
        "hook",
      ],
      questions: [
        [
          ["What did de Mestral see under the microscope?", "德·梅斯特拉尔在显微镜下看到了什么？"],
          ["Tiny hooks shaped to catch on loops of thread or hair", "能钩住线圈或毛发的细小钩子"],
          [
            ["A sticky liquid on the seeds", "种子上有黏液"],
            ["Small pieces of his dog's hair growing on the seeds", "种子上长着他的狗的毛"],
          ],
          [
            '"What he saw was a mass of tiny hooks, each one shaped to catch on the loops of thread in cloth or the hair of an animal."',
            "他看到的是一大片细小的钩子，每一个的形状都能钩住布料中的线圈或动物的毛发。",
          ],
        ],
        [
          ["What changed the public's view of the fastener?", "是什么改变了公众对这种搭扣的看法？"],
          ["Its use in the American space program", "它在美国太空计划中的使用"],
          [
            ["A famous fashion show in Paris", "巴黎的一场著名时装秀"],
            ["A lower price", "更低的价格"],
          ],
          [
            '"Its reputation changed when it was used by the American space program in the years after 1960."',
            "当它在1960年以后被美国太空计划使用时，它的名声改变了。",
          ],
        ],
        [
          ["What does the writer conclude about invention in the last paragraph?", "作者在最后一段对发明得出了什么结论？"],
          ["Curiosity and patience mattered more than the observation itself", "好奇心和耐心比观察本身更重要"],
          [
            ["Most inventions happen by accident without effort", "大多数发明是不费力的偶然"],
            ["Only engineers can make inventions", "只有工程师能做出发明"],
          ],
          [
            '"What made the difference was not the observation itself but the curiosity to look more closely, and the patience to spend years."',
            "起决定作用的不是观察本身，而是更仔细观察的好奇心和花上好几年的耐心。",
          ],
        ],
      ],
    }),
    passage({
      id: "c1-daily-the-clothes-line-in-the-backyard",
      title: ["The Clothes Line in the Backyard", "后院的晾衣架"],
      body: `In the years after the Second World War, a man named Lance Hill, recently returned from service in the war, was living with his wife in a suburb of Adelaide, in South Australia. According to the family story, his wife wanted a clothes line in the backyard, but there was not enough space for the usual long line stretched between two posts, and a lemon tree stood in the way. In 1945, using scrap metal, Hill built a rotary clothes line in the garden: a central post with arms spreading out from the top like the ribs of an umbrella, with wire strung between them. Crucially, it had a winding mechanism with a handle, so that the whole frame could be lowered to hang the washing and then raised high into the wind and sun, where it could turn freely.

Hill was not the first to build a rotary clothes line. Earlier designs had been patented in Australia, including those of another Adelaide inventor, Gilbert Toyne, in the decades before. But Hill's design was sturdy, practical and easy to use, and his neighbours soon wanted one too. He began building them for sale, and in 1946 he went into business with his brother-in-law, Harold Ling. Their company, Hills Hoists, grew rapidly in the decades that followed, as hundreds of thousands of new houses were built across the expanding suburbs of Australian cities.

The Hills Hoist, as it came to be called, suited the way many Australians lived in the second half of the twentieth century. Families typically lived in detached houses on large blocks of land, with a backyard large enough for a garden, a shed, children's games and, in the middle, a rotary clothes line. In the dry, sunny climate of much of the country, washing dried quickly outdoors, and few households saw any need for an electric dryer. Generations of Australian children grew up playing around the hoist, and many remember swinging from its arms, a habit their parents generally tried to discourage. For many people, the hoist became a symbol of the ordinary suburban backyard and of a particular idea of Australian family life.

That idea has been changing. As cities have grown, new houses have often been built on much smaller blocks, and more Australians live in flats and units, where there is no backyard at all. Electric dryers have become more common, although many households still prefer to dry clothes in the sun when they can, and there is a strong environmental argument for doing so, since a dryer is one of the most energy-hungry appliances in a home. Hills Industries, the company that grew from Lance Hill's backyard, has changed over the decades, and rotary clothes lines are now made by several companies.

Yet the Hills Hoist has kept a special place in the national imagination. It appears in paintings, photographs and advertisements as a shorthand for Australian suburban life, and examples have been collected by museums. In 2006, it was among the items featured on a series of Australian stamps celebrating inventions and designs of the country.

The story of the Hills Hoist shows how an object can become meaningful in ways its maker never intended. Lance Hill was trying to solve a practical problem in his own garden. What he produced became not only a successful product but part of how a nation pictured itself: a symbol of space, sunshine and the ordinary routines of family life, and, as those routines change, a reminder of a way of living that is slowly becoming less common.`,
      grammar: ["periodic-and-cumulative-sentences"],
      names: [
        "Second",
        "World",
        "War",
        "Lance",
        "Hill",
        "Hill's",
        "Adelaide",
        "South",
        "Australia",
        "Australian",
        "Australians",
        "Gilbert",
        "Toyne",
        "Harold",
        "Ling",
        "Hills",
        "Hoists",
        "Hoist",
        "Industries",
        "children's",
      ],
      glossed: [
        "named",
        "suburb",
        "suburbs",
        "suburban",
        "backyard",
        "stretched",
        "posts",
        "lemon",
        "scrap",
        "rotary",
        "ribs",
        "umbrella",
        "wire",
        "strung",
        "crucially",
        "winding",
        "mechanism",
        "lowered",
        "patented",
        "sturdy",
        "neighbours",
        "brother-in-law",
        "rapidly",
        "expanding",
        "hoist",
        "typically",
        "detached",
        "blocks",
        "shed",
        "outdoors",
        "households",
        "dryer",
        "dryers",
        "swinging",
        "generally",
        "discourage",
        "environmental",
        "energy-hungry",
        "appliances",
        "imagination",
        "paintings",
        "photographs",
        "advertisements",
        "shorthand",
        "featured",
        "stamps",
        "meaningful",
        "sunshine",
        "routines",
        "frame",
        "freely",
        "maker",
        "pictured",
      ],
      questions: [
        [
          ["Why did Hill build a rotary clothes line?", "希尔为什么制作了一个旋转晾衣架？"],
          ["There was not enough space for a long line in his backyard", "他的后院没有足够的空间拉一根长晾衣绳"],
          [
            ["He wanted to sell it to his neighbours", "他想把它卖给邻居"],
            ["The government asked him to design one", "政府请他设计一个"],
          ],
          [
            '"There was not enough space for the usual long line stretched between two posts, and a lemon tree stood in the way."',
            "那里没有足够的空间拉一根常见的、系在两根柱子之间的长晾衣绳，而且一棵柠檬树挡着路。",
          ],
        ],
        [
          ["Why does the writer mention Gilbert Toyne?", "作者为什么提到吉尔伯特·托因？"],
          [
            "To show that Hill did not invent the rotary line but made a successful design of it",
            "说明希尔并没有发明旋转晾衣架，而是做出了一个成功的设计",
          ],
          [
            ["To show that Toyne worked for Hill", "说明托因为希尔工作"],
            ["To argue that Toyne's design was better", "论证托因的设计更好"],
          ],
          [
            '"Hill was not the first to build a rotary clothes line... But Hill\'s design was sturdy, practical and easy to use."',
            "希尔并不是第一个制作旋转晾衣架的人……但希尔的设计结实、实用、易用。",
          ],
        ],
        [
          ["What is the main idea of the last paragraph?", "最后一段的主旨是什么？"],
          ["A practical object became a symbol of how a nation saw itself", "一个实用的物件成了一个国家看待自己的象征"],
          [
            ["Clothes lines will soon disappear completely", "晾衣架很快就会完全消失"],
            ["Hill wanted to become famous", "希尔想出名"],
          ],
          [
            '"What he produced became not only a successful product but part of how a nation pictured itself."',
            "他制作的东西不仅成了一种成功的产品，而且成了一个国家想象自身的一部分。",
          ],
        ],
      ],
    }),
  ],
};
