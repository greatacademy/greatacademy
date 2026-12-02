// The reading unit of the B2 theme Climate and Sustainability: a warming world, energy, water, farming and cities, and how people adapt.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "b2-words-climate-change",
  "b2-words-energy",
  "b2-words-ecosystems",
  "b2-words-sustainability",
  "b2-words-farming",
  "b2-words-environmental-action",
  "b2-words-disasters",
  "b2-words-water",
  "b2-words-cause-and-effect",
  "b2-words-the-future",
  "b2-words-materials-2",
  "future-continuous-and-future-perfect",
]);

/** readingClimate is the reading unit of the theme Climate and Sustainability. */
export const readingClimate: ReadingUnitDef = {
  id: "b2-reading-climate",
  title: t("Climate and Sustainability", "气候与可持续发展"),
  passages: [
    passage({
      id: "b2-climate-how-a-glacier-remembers",
      title: ["How a Glacier Remembers", "冰川如何记住过去"],
      body: `Every winter, snow falls on the great areas of ice that lie over Antarctica and Greenland. Because it is so cold there, the snow never melts. Instead, the snow of each year is pushed down by the snow that falls on top of it, and slowly it turns into ice. Over hundreds of thousands of years, the ice has become more than three kilometres thick, and every layer holds a message from the past.

To read that message, scientists cut down into the ice and bring up long pieces of it, known as ice cores: long samples of ice, as thick as an arm. Each sample is like a book of history. Near the top, the layers are thin and easy to count, like the rings of a tree. Lower down, they are pushed together so hard that scientists must use other methods to determine their age. The oldest ice that has been found is about 800,000 years old.

What makes ice cores so valuable is the air inside them. When snow turns into ice, tiny amounts of air are caught in it. That air is a sample of the atmosphere at the time when the snow fell. By measuring the gases in it, scientists can establish how much carbon and methane the atmosphere held thousands of years ago, and they can estimate the temperature of the time from the ice itself.

The results are impressive. For 800,000 years, the amount of carbon in the atmosphere went up and down in slow cycles, as the Earth moved between ice ages and warmer times. It never rose above a certain level. Since the Industrial Revolution, however, when people began burning fossil fuels such as coal and oil, it has risen far above that level, and it is still rising. Ice cores reveal that this increase is unprecedented, both in its size and in its speed.

The samples also demonstrate a close connection between carbon and temperature: when one went up, the other followed. This is one of the clearest pieces of evidence that the greenhouse gases we emit are contributing to the warming of the planet.

Today, the ice itself is at risk. Glaciers in the Alps, the Andes and the Himalayas are losing ice faster than at any time in measured history, and some will have disappeared by 2050. Scientists are therefore hurrying to collect ice cores from mountain glaciers before they melt. They store them in a cave of ice in Antarctica, where they will be safe for future generations of scientists. The memory of the ice, they say, is too important to lose.`,
      grammar: ["future-continuous-and-future-perfect"],
      names: ["Antarctica", "Greenland", "Alps", "Andes", "Himalayas"],
      glossed: ["cores"],
      questions: [
        [
          ["Why is the air inside ice cores so valuable?", "为什么冰芯里的空气如此珍贵？"],
          ["It is a sample of the atmosphere from the time the snow fell", "它是降雪当时大气的样本"],
          [
            ["It shows how thick the ice was thousands of years ago", "它显示了数千年前冰有多厚"],
            ["It contains tiny living organisms from the past", "它含有来自过去的微小生物"],
          ],
          [
            '"That air is a sample of the atmosphere at the time when the snow fell." Measuring its gases shows how much carbon and methane there was.',
            "这些空气是降雪当时大气的样本，测量其中的气体就能知道当时的碳和甲烷含量。",
          ],
        ],
        [
          ["What do ice cores reveal about the carbon in the atmosphere today?", "冰芯揭示了当今大气中的碳有什么特点？"],
          ["Its rise is unprecedented in size and speed", "它的上升在幅度和速度上都是前所未有的"],
          [
            ["It is at the same level as in the last warm period", "它和上一个温暖时期的水平相同"],
            ["It has gone up and down in slow cycles since 1800", "自 1800 年以来它一直在缓慢地循环升降"],
          ],
          [
            '"Ice cores reveal that this increase is unprecedented, both in its size and in its speed." The slow cycles were before the Industrial Revolution.',
            "冰芯显示，这种增长在幅度和速度上都是前所未有的；缓慢的循环发生在工业革命之前。",
          ],
        ],
        [
          ["Why are scientists hurrying to collect ice from mountain glaciers?", "科学家为什么急于采集山地冰川的冰？"],
          ["Some glaciers will have melted by 2050", "到 2050 年一些冰川将已经融化"],
          [
            ["Mountain ice is older than the ice of Antarctica", "山地的冰比南极的冰更古老"],
            ["The cave in Antarctica will soon be full", "南极的冰洞很快就会装满"],
          ],
          [
            'Glaciers are "losing ice faster than at any time in measured history, and some will have disappeared by 2050."',
            "冰川正以有记录以来最快的速度消失，一些冰川到 2050 年将已消失。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-island-that-went-carbon-neutral",
      title: ["The Island That Went Carbon Neutral", "实现碳中和的小岛"],
      body: `In 1997, the government of Denmark held a competition. It wanted to find a community that could show the rest of the country how to stop depending on fossil fuels. The winner was Samsø, a small island of about four thousand inhabitants, most of them farmers. At the time, nearly all of its energy came from oil and coal brought in by ship.

The people of the island were not activists. Many of them were uncertain, and some were strongly against the idea. A local teacher, Søren Hermansen, was given the job of persuading them. He did not talk about saving the planet. Instead, he went to every village meeting and talked about money. "If we generate our own energy," he told them, "the money we now pay for oil will stay on the island."

His argument worked. Over the next ten years, the inhabitants built eleven large wind turbines on land and ten more in the sea. Just as important, the turbines were not owned by a company from outside. Farmers and ordinary families bought shares in them, so that whenever there was wind, they earned money. The turbines generated more electricity than the island needed, and the rest was sold to the national grid.

Heating was the next challenge. A number of villages built plants that burn dried grass and other waste from agriculture, to heat water that is sent under the ground to every house. Other families replaced their old oil heating with solar energy, and improved the insulation of their homes to increase their efficiency.

By 2007, Samsø produced more energy from renewable sources than it used, which made it carbon neutral: the carbon it saved by selling clean electricity was greater than the carbon it still emitted. Transport is still the hardest part. Most cars and farm vehicles on the island still run on diesel and other fuels, and the ferry to the rest of Denmark uses a great deal of fuel. The inhabitants have committed themselves to becoming completely free of fossil fuels by 2030.

Today, thousands of visitors come to Samsø every year to learn how it was done. Hermansen believes the lesson is simple. "People will not change because you tell them that the world is ending," he says. "They will change when they can see that it is good for them and for their neighbours." By 2030, if all goes to plan, Samsø will have shown that a whole community can live without fossil fuels.`,
      grammar: ["future-continuous-and-future-perfect"],
      names: ["Samsø", "Denmark", "Søren", "Hermansen"],
      questions: [
        [
          ["How did Søren Hermansen persuade the people of Samsø?", "瑟伦·赫曼森是怎样说服萨姆索岛居民的？"],
          ["He told them that the money for energy would stay on the island", "他告诉他们，花在能源上的钱会留在岛上"],
          [
            ["He warned them about the dangers to the planet", "他提醒他们地球面临的危险"],
            ["He promised that the government would pay for everything", "他承诺政府会承担所有费用"],
          ],
          [
            '"He did not talk about saving the planet. Instead, he... talked about money."',
            "他没有谈拯救地球，而是谈钱：能源自己生产，钱就留在岛上。",
          ],
        ],
        [
          ["Why was it important that families bought shares in the turbines?", "为什么家庭购买风机的股份很重要？"],
          ["They earned money whenever there was wind", "只要有风，他们就能赚钱"],
          [
            ["It was the only way to connect the island to the grid", "这是让岛屿接入电网的唯一办法"],
            ["A company from outside refused to build them", "外地公司拒绝建造风机"],
          ],
          [
            '"Farmers and ordinary families bought shares in them, so that whenever there was wind, they earned money."',
            "农民和普通家庭买了风机的股份，只要有风就能赚钱。",
          ],
        ],
        [
          ["Which part of the plan is still the hardest?", "计划中哪一部分仍然最难？"],
          ["Transport", "交通"],
          [
            ["Heating the homes of the island", "为岛上住房供暖"],
            ["Generating electricity", "发电"],
          ],
          [
            '"Transport is still the hardest part." Most cars and farm vehicles still run on diesel and other fuels.',
            "交通仍然是最难的部分，岛上大多数汽车和农用车辆仍在使用汽油和柴油。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-nuclear-power-friend-or-foe",
      title: ["Nuclear Power: Friend or Foe?", "核能：是友是敌？"],
      body: `Few sources of energy divide people as strongly as nuclear power. For some, it is the cleanest and most reliable way to produce large amounts of electricity; for others, its risks are too great.

The argument for nuclear power begins with the climate. A nuclear reactor does not burn anything, so it emits almost no greenhouse gases while it is working. Over its whole life, with the building of the plant, it is responsible for about as little carbon as wind power. And while wind and solar energy depend on the weather, a reactor generates electricity day and night, in summer and in winter. France, which gets most of its electricity from nuclear power, has some of the cleanest electricity in the world.

Those who support it also point out that nuclear power is far safer than many people believe. Coal, they argue, causes millions of early deaths every year through air pollution, while nuclear power has caused very few. For the amount of electricity it produces, it is one of the safest sources of all.

Those who oppose it reply that when nuclear power goes wrong, the consequences can be catastrophic. In 1986, a reactor caught fire at Chernobyl in Ukraine, spreading dangerous material across much of the continent. Over a hundred thousand people were evacuated, and the area around the plant is still closed today. In 2011, a huge wave caused by an earthquake hit the Fukushima plant in Japan and destroyed the equipment that kept its reactors cool. Although very few people died from the material that got out, more than a hundred thousand people had to leave their homes, and many have never returned.

There is also the problem of waste. Used nuclear fuel is dangerous for thousands of years, and no country has yet opened a permanent place to keep it. Finally, nuclear plants are very expensive and slow to build. A new plant can take fifteen years and cost many billions of dollars, while wind and solar farms can be built in months and are becoming cheaper every year.

After Fukushima, Germany decided to close all its nuclear plants, and it closed the last three in 2023. Some argue that the decision made it burn more coal. Other countries, such as France, have decided to build new reactors.

Whether nuclear power is a friend or an enemy may depend on the question we ask. If the question is how to cut emissions as fast as possible, the arguments for it are strong. If the question is how to produce energy with the smallest risk of disaster, the answer is less clear.`,
      names: ["France", "Chernobyl", "Ukraine", "Fukushima", "Japan", "Germany"],
      questions: [
        [
          ["What advantage does nuclear power have over wind and solar energy?", "与风能和太阳能相比，核能有什么优势？"],
          ["It does not depend on the weather", "它不受天气影响"],
          [
            ["It is cheaper and faster to build", "它的建造更便宜、更快"],
            ["It produces no waste at all", "它完全不产生废料"],
          ],
          [
            '"While wind and solar energy depend on the weather, a reactor generates electricity day and night." Nuclear plants are in fact expensive and slow to build.',
            "风能和太阳能依赖天气，而核反应堆日夜都能发电；核电站其实造价高、建得慢。",
          ],
        ],
        [
          ["What happened after the disaster at Fukushima?", "福岛灾难之后发生了什么？"],
          ["More than a hundred thousand people had to leave their homes", "十多万人不得不离开家园"],
          [
            ["Thousands of people died from the material that got out", "数千人死于泄漏的物质"],
            ["Japan closed all of its nuclear plants for good", "日本永久关闭了所有核电站"],
          ],
          [
            '"Although very few people died from the material that got out, more than a hundred thousand people had to leave their homes." It was Germany that closed its plants.',
            "虽然死于泄漏物质的人很少，但十多万人被迫离家；关闭所有核电站的是德国。",
          ],
        ],
        [
          ["What does the writer conclude?", "作者的结论是什么？"],
          ["The answer depends on the question we ask", "答案取决于我们提出的问题"],
          [
            ["Nuclear power is too dangerous to use", "核能太危险，不能使用"],
            ["Every country should build new reactors", "每个国家都应该建新的反应堆"],
          ],
          [
            '"Whether nuclear power is a friend or an enemy may depend on the question we ask": cutting emissions fast, or the smallest risk of disaster.',
            "核能是友是敌，可能取决于我们问的问题：是尽快减排，还是把灾难风险降到最低。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-farming-in-a-hotter-world",
      title: ["Farming in a Hotter World", "更热世界里的农业"],
      body: `Agriculture has always depended on the weather, but for most of history farmers could at least predict it. They knew when the rains would come, when to plant their crops and when to harvest them. Climate change is making that knowledge less reliable, and the consequences may be felt by everyone who eats.

Heat is the most obvious threat. Most crops grow best between certain temperatures, and when it gets too hot, yields fall. Studies indicate that, without changes in the way we farm, every extra degree of warming could reduce the global harvest of rice by about three percent, and of corn by more than seven. Livestock suffer too: cattle produce less milk in hot weather, which affects dairy farmers.

Water is the second problem. In many regions, rain is becoming less regular: long droughts are followed by heavy rain that falls too quickly for the ground to take in. In the Punjab, in the north of India, farmers have taken so much groundwater for irrigation that the water level is falling by about a meter a year in some places. When the groundwater runs out, the fields that feed millions of people may become barren.

Yet farmers are not just waiting for disaster. Across the world, they are adapting. Grace Wanjiru, who has a small farm in Kenya, used to grow only corn, like her parents. After three bad harvests in five years, she replaced half of it with sorghum and millet, traditional crops that need far less water. "My grandmother grew these," she says. "We forgot about them, but they are stronger than corn in a dry year."

Scientists are helping too. People who breed plants are developing new types of rice that can survive under water for two weeks during floods, and types that can survive great heat. Simple methods can also make a big difference: planting trees between fields protects the ground from erosion, and putting dead plants on the ground keeps the water in.

However, farmers can only adapt so far. If the planet becomes more than two degrees warmer, some regions may become too hot or too dry for agriculture at all, and poorer countries, where agriculture employs a large share of the population, will be hit hardest. The best way to protect our food, most experts agree, is not only to adapt to climate change, but to slow it down. Agriculture is also part of the problem: cattle emit large amounts of methane, and the use of fertilizers and the cutting down of forests for farms produce a large share of global emissions.`,
      names: ["India", "Punjab", "Kenya", "Grace", "Wanjiru"],
      glossed: ["sorghum", "millet"],
      questions: [
        [
          ["What is happening to the groundwater in the Punjab?", "旁遮普的地下水正在发生什么？"],
          ["Its level is falling because so much is used for irrigation", "由于大量用于灌溉，水位正在下降"],
          [
            ["It has been contaminated by fertilizers from the farms", "它被农场的化肥污染了"],
            ["It is rising because of heavy rain after droughts", "由于旱后暴雨，水位正在上升"],
          ],
          [
            'Farmers "have taken so much groundwater for irrigation that the water level is falling by about a meter a year in some places."',
            "农民为灌溉抽取了大量地下水，有些地方的水位每年下降约一米。",
          ],
        ],
        [
          ["Why did Grace Wanjiru start growing sorghum and millet?", "格蕾丝·万吉鲁为什么开始种高粱和小米？"],
          ["They need less water and do better than corn in a dry year", "它们需水更少，干旱年份比玉米长得好"],
          [
            ["They sell for a much higher price than corn at the market", "它们在市场上比玉米卖得贵得多"],
            ["Scientists gave her new types of seeds", "科学家给了她新品种的种子"],
          ],
          [
            'She replaced half of her corn with "traditional crops that need far less water". "They are stronger than corn in a dry year."',
            "她把一半玉米换成了需水少得多的传统作物，它们在干旱年份比玉米更耐旱。",
          ],
        ],
        [
          ["How is agriculture also part of the problem?", "为什么说农业本身也是问题的一部分？"],
          ["Cattle, fertilizers and cutting down forests produce emissions", "牛、化肥和砍伐森林都会产生排放"],
          [
            ["Farmers use too much of the freshwater of cities", "农民用掉了城市太多的淡水"],
            ["New types of rice need far more fertilizer than the old ones", "新品种水稻比老品种需要多得多的化肥"],
          ],
          [
            '"Cattle emit large amounts of methane, and the use of fertilizers and the cutting down of forests for farms produce a large share of global emissions."',
            "牛排放大量甲烷，使用化肥和为农场砍伐森林也产生了全球很大一部分排放。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-aftermath-of-a-cyclone",
      title: ["The Aftermath of a Cyclone", "气旋过后"],
      body: `On the night of 14 March 2019, Cyclone Idai hit the coast of Mozambique near the city of Beira. Winds of nearly two hundred kilometres an hour pulled the roofs off houses, brought down power lines and pulled trees out of the ground. Then came the rain. In the following days, rivers rose over their banks, and an area of land larger than a small country disappeared under water.

Fátima Joaquim, a mother of four, spent two days with her children on the roof of a school, waiting for help. "The water rose so fast," she remembers. "We could see people in the trees around us, calling for help. Some of them were still there when the boats came. Some were not."

The cyclone was one of the worst ever recorded in the south of the world. Across Mozambique, Malawi and Zimbabwe, more than a thousand people died, and three million were affected. In Beira, about ninety percent of the city was damaged or destroyed.

The first task in the aftermath of a disaster is to rescue the people who survived and to offer them shelter, food and clean water. Helicopters and boats searched for people cut off by the flooding, and schools and churches became emergency shelters for many thousands. Within weeks, however, a second threat came. With sanitation destroyed and drinking water contaminated, cholera, a disease spread through dirty water, broke out. Thanks to a fast campaign of vaccines, the disease was controlled, but it showed that the casualties of a cyclone do not end when the wind stops.

Building everything again took years. Many families lost not only their homes but also their crops and livestock, which meant losing their income. Charities gave out seeds so that farmers could plant again, and engineers built new roads, bridges and schools to be stronger than before.

Scientists warn that it is difficult to link a single storm to climate change. Nevertheless, they agree that warmer oceans give cyclones more energy, and that higher sea levels make the flooding they cause worse. Storms like Idai will therefore probably become more dangerous.

For Beira, the lesson has been to prepare. The city has improved the way it warns people, so that people can be evacuated before a cyclone arrives, and it has restored wetlands and mangroves, trees that grow in salt water, along the coast, which reduce the force of the waves. "We cannot stop the next cyclone," a city official said. "But we can make sure that not so many people die."`,
      names: ["Mozambique", "Beira", "Idai", "Fátima", "Joaquim", "Malawi", "Zimbabwe"],
      glossed: ["cholera", "mangroves"],
      questions: [
        [
          ["What second threat appeared weeks after the cyclone?", "气旋过后几周出现了什么新威胁？"],
          ["A disease spread through dirty water", "一种通过脏水传播的疾病"],
          [
            ["A second cyclone from the ocean", "来自海上的第二个气旋"],
            ["A lack of seeds for the next harvest", "下一季收成缺少种子"],
          ],
          [
            '"With sanitation destroyed and drinking water contaminated, cholera, a disease spread through dirty water, broke out."',
            "卫生设施被毁、饮用水被污染，通过脏水传播的霍乱暴发了。",
          ],
        ],
        [
          ["Why was losing crops and livestock so serious for many families?", "为什么失去庄稼和牲畜对许多家庭如此严重？"],
          ["It meant losing their income", "这意味着失去了收入"],
          [
            ["It meant they could not get shelter", "这意味着他们得不到住处"],
            ["It meant they had to leave Mozambique", "这意味着他们必须离开莫桑比克"],
          ],
          [
            '"Many families lost not only their homes but also their crops and livestock, which meant losing their income."',
            "许多家庭不仅失去了家，还失去了庄稼和牲畜，也就失去了收入。",
          ],
        ],
        [
          ["How has Beira prepared for the next cyclone?", "贝拉为下一次气旋做了什么准备？"],
          ["It warns people earlier and has restored wetlands on the coast", "更早地发出预警，并恢复了沿海湿地"],
          [
            ["It has built a wall to stop the next cyclone", "修了一道墙来挡住下一次气旋"],
            ["It has moved the whole city further away from the sea", "把整座城市迁到了离海更远的地方"],
          ],
          [
            "The city improved the way it warns people so that they can be evacuated, and restored wetlands and mangroves, which reduce the force of the waves.",
            "这座城市改进了预警方式以便及时疏散，并恢复了湿地和红树林来减弱海浪的力量。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-fast-fashion-and-the-planet",
      title: ["Fast Fashion and the Planet", "快时尚与地球"],
      body: `Twenty years ago, an ordinary clothes shop changed its styles four times a year, once for each season. Today, some fashion brands offer new designs every week, and they sell them at prices so low that a T-shirt can cost less than a sandwich. This way of selling, known as fast fashion, has made clothes cheaper than ever. It has also made them one of the most wasteful products we buy.

Consider the numbers. Between 2000 and 2014, the number of clothes produced in the world roughly doubled, while the average number of times each piece was worn fell by more than a third. Many people now see clothes as disposable: they buy a dress for one party and throw it away after a few washes.

The cost to the environment begins long before the clothes get to the shop. Growing cotton requires huge amounts of water and pesticides; producing a single pair of jeans can use thousands of liters of freshwater. Synthetic fabrics such as polyester are made from crude oil, and every time they are washed, they let out tiny pieces of plastic that end up in rivers and oceans. The chemicals used to color textiles are a major source of water pollution in the countries where clothes are made.

There is a cost to people too. Most fast fashion is produced in factories in Asia, where wages are low and conditions can be dangerous. In 2013, a building called Rana Plaza in Bangladesh, which held a number of clothes factories, fell down, and more than eleven hundred workers died.

And then there is the waste. Only a tiny share of old clothes is recycled into new ones. Much of what people give to charity is sold abroad, and some countries have more than they can use. In Accra, the capital of Ghana, mountains of old clothes from Europe and North America end up in landfills, places where waste is put under the ground, and on beaches.

What can be done? Some brands have launched initiatives to collect old clothes and to use recyclable materials, although some say these plans are small compared with the amount they produce. Some governments are considering regulations that would make companies pay for the waste their clothes create.

Consumers can make a difference too. The simplest thing to do is to buy less and to choose durable clothes that last for years. Buying used clothes, repairing what we have and upcycling old clothes into something new are all ways of saying no to the consumerism that drives fast fashion. As one designer put it, "The most sustainable shirt is the one already in your cupboard."`,
      names: ["Bangladesh", "Rana", "Plaza", "Ghana", "Accra", "Asia", "Europe", "North", "America"],
      questions: [
        [
          ["What happened between 2000 and 2014?", "2000 年到 2014 年之间发生了什么？"],
          ["People bought more clothes but wore each piece less", "人们买的衣服更多，但每件穿得更少"],
          [
            ["Clothes became more durable and lasted longer", "衣服变得更耐穿，用得更久"],
            ["The number of clothes produced fell by a third", "生产的衣服数量下降了三分之一"],
          ],
          [
            "The number of clothes produced roughly doubled, while the number of times each piece was worn fell by more than a third.",
            "生产的衣服数量大约翻了一番，而每件衣服被穿的次数下降了三分之一以上。",
          ],
        ],
        [
          ["How do synthetic fabrics harm rivers and oceans?", "合成面料怎样危害河流和海洋？"],
          ["They let out tiny pieces of plastic when they are washed", "洗涤时会释放微小的塑料碎片"],
          [
            ["They need huge amounts of pesticides to grow", "种植时需要大量农药"],
            ["Factories throw the old fabrics into rivers and the sea", "工厂把旧面料扔进河里和海里"],
          ],
          [
            'Polyester is made from crude oil, and "every time they are washed, they release tiny pieces of plastic". Pesticides are used for cotton.',
            "涤纶由原油制成，每次洗涤都会释放微小的塑料碎片；农药用于种植棉花。",
          ],
        ],
        [
          ["What does the designer's remark suggest?", "那位设计师的话说明了什么？"],
          ["The most sustainable choice is to keep wearing what you have", "最可持续的选择是继续穿已有的衣服"],
          [
            ["Shirts made of recyclable materials are the best", "用可回收材料做的衬衫最好"],
            ["People should give their old clothes to charity", "人们应该把旧衣服捐给慈善机构"],
          ],
          [
            '"The most sustainable shirt is the one already in your cupboard": buy less, and use what you already own.',
            "最可持续的衬衫就是你衣柜里已有的那件：少买，用好已有的。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-can-we-make-seawater-drinkable",
      title: ["Can We Make Seawater Drinkable?", "海水能变成饮用水吗？"],
      body: `About 97 percent of the water on Earth is in the oceans. It is too salty to drink and would destroy crops if it were used for irrigation. Meanwhile, the demand for freshwater is growing, and in many regions, rivers, lakes and groundwater are running low. It is no surprise, therefore, that many countries are asking an old question again, and in a hurry: can we make sea water drinkable?

The answer is yes, and it is already being done in large amounts. The method is called desalination. There are more than fifteen thousand desalination plants in the world, and they produce water for about three hundred million people. Israel, a country that is mostly desert, now gets the majority of its drinking water from the sea. Its plant at Sorek is one of the largest in the world.

There are two important methods. The older one copies nature: sea water is heated until it turns into steam, which leaves the salt behind, and the steam is then made cold again to produce clean water. The more common method today, called reverse osmosis, pushes sea water at high pressure through very fine filters. The filters let water pass through but stop the salt.

If desalination works, why don't all dry countries use it? The first problem is energy. Pushing water through filters requires a great deal of electricity, and if that electricity is generated by burning fossil fuels, desalination contributes to climate change, which in turn worsens droughts. The second problem is cost. Although the price has fallen considerably, water from the sea is still more expensive than water from rivers or reservoirs.

The third problem is what is left behind. For every liter of drinking water, a desalination plant produces more than a liter of brine, water that is about two times as salty as the sea. When it is sent back into the ocean, it can harm the plants and animals near the coast.

Engineers are working on all three problems. New plants increasingly run on solar energy, and better filters require less electricity. Some scientists are trying to derive useful minerals from the brine, so that it becomes a product instead of waste.

Even so, most experts argue that desalination should be the last answer, not the first. Repairing leaks in the water networks of cities, cleaning dirty water so that it can be used again and using less water in agriculture are usually far cheaper ways to alleviate water scarcity. The sea can help us, but only if we stop wasting the freshwater we already have.`,
      names: ["Israel", "Sorek"],
      glossed: ["reverse", "osmosis", "brine"],
      questions: [
        [
          ["How does reverse osmosis work?", "反渗透是怎样工作的？"],
          ["Sea water is pushed through fine filters that stop the salt", "把海水压过能挡住盐分的细密滤膜"],
          [
            ["Sea water is heated until it turns into steam", "把海水加热直到变成蒸汽"],
            ["Salt is taken out by plants that grow in the sea", "用海里生长的植物去除盐分"],
          ],
          [
            'Reverse osmosis "pushes sea water at high pressure through very fine filters". Heating sea water into steam is the older method.',
            "反渗透是用高压把海水压过非常细的滤膜；把海水加热成蒸汽是较老的方法。",
          ],
        ],
        [
          ["Why can desalination contribute to climate change?", "为什么海水淡化可能加剧气候变化？"],
          ["It uses a lot of electricity, often from fossil fuels", "它耗电很多，而电常来自化石燃料"],
          [
            ["The brine it produces releases greenhouse gases", "它产生的浓盐水会释放温室气体"],
            ["It takes water away from rivers and reservoirs", "它从河流和水库里抽走了水"],
          ],
          [
            'It "requires a great deal of electricity, and if that electricity is generated by burning fossil fuels, desalination contributes to climate change."',
            "它需要大量电力，如果电力来自燃烧化石燃料，海水淡化就会加剧气候变化。",
          ],
        ],
        [
          ["What do most experts think about desalination?", "大多数专家怎么看海水淡化？"],
          ["It should be the last answer, after cheaper ways of saving water", "它应该是最后的办法，先用更便宜的节水方式"],
          [
            ["It should replace all other sources of water", "它应该取代所有其他水源"],
            ["It harms the coast too much and should be stopped soon", "它对海岸危害太大，应该尽快停止"],
          ],
          [
            '"Most experts argue that desalination should be the last answer, not the first." Repairing leaks and reusing water are far cheaper.',
            "大多数专家认为海水淡化应是最后而不是首选的办法，修漏和循环用水便宜得多。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-what-2050-might-look-like",
      title: ["What 2050 Might Look Like", "2050 年可能的样子"],
      body: `It is 2050, and Lena, a nurse in Lisbon, is going to work. What will her day look like? Nobody can know for sure. Scientists do not predict the future; they build scenarios that describe what might happen, depending on the decisions we make now. Two of these scenarios show how different her world could be.

In the first scenario, the world has kept its pledges. Governments have imposed a price on carbon, and fossil fuels have become expensive. By 2050, most countries will have arrived at net zero, meaning that they take as much carbon out of the atmosphere as they emit. Lena will be riding to work on an electric bus, through streets with more trees and less traffic. The electricity in her apartment will come from wind turbines and solar farms, and her building will have such good insulation that it hardly needs heating.

Even in this scenario, the planet will already be about one and a half degrees warmer, and some changes, such as the melting of glaciers and the rise of the sea, will be irreversible. Summers in Lisbon will be hotter, and heat waves will be more common. But the worst consequences will have been avoided.

In the second scenario, emissions have kept growing. By 2050, the planet will be more than two degrees warmer, and the outlook for the rest of the century will be much worse. In this world, Lena will be working in a hospital full of elderly patients suffering from the heat. Droughts will have reduced the harvests of the south of Europe, and food prices will be high. Some towns on the coast will be preparing to evacuate, and millions of people around the world will be leaving regions where it has become too hot or too dry to live.

Which of these two worlds will Lena be living in? It depends largely on decisions made in the next ten or twenty years. The technology for the first scenario is already here: solar and wind power are now the cheapest sources of electricity in most of the world. What is missing, many experts argue, is the will of leaders.

There are reasons for hope. In 2015, almost every country signed the Paris Agreement, committing to keep warming well below two degrees, and the projected warming for 2100 has fallen since then.

The year 2050 may seem a long way off. But a child born today will be an adult by then, and the houses, power plants and roads that we build this decade will still be in use. The future is not something that will happen to us. It is something we are building now.`,
      grammar: ["future-continuous-and-future-perfect"],
      names: ["Lena", "Lisbon", "Paris", "Europe"],
      glossed: ["net"],
      questions: [
        [
          ["Why do scientists build scenarios instead of predicting the future?", "科学家为什么构建情景而不是预测未来？"],
          ["The future depends on the decisions we make now", "未来取决于我们现在做出的决定"],
          [
            ["Their computers are not yet strong enough", "他们的计算机还不够强大"],
            ["Governments have asked them not to predict", "政府要求他们不要预测"],
          ],
          [
            '"Scientists do not predict the future; they build scenarios that describe what might happen, depending on the decisions we make now."',
            "科学家不预测未来，而是根据我们现在的决定构建可能发生的情景。",
          ],
        ],
        [
          ["In the first scenario, what will still have happened by 2050?", "在第一种情景中，到 2050 年什么仍将已经发生？"],
          ["Some changes, like the melting of glaciers, will be irreversible", "冰川融化等一些变化将无法逆转"],
          [
            ["Food prices in Europe will be very high", "欧洲的食品价格会很高"],
            ["Millions of people will be leaving regions that are too hot", "数百万人将离开过热的地区"],
          ],
          [
            'Even in this scenario, the planet will be about one and a half degrees warmer, and some changes "will be irreversible". High prices and people leaving belong to the second scenario.',
            "即使在这一情景中，地球也会升温约 1.5 度，一些变化不可逆转；高物价和人口迁离属于第二种情景。",
          ],
        ],
        [
          ["What does the writer say is missing?", "作者认为缺少的是什么？"],
          ["The will of leaders to act", "领导者采取行动的意愿"],
          [
            ["The technology to produce clean energy", "生产清洁能源的技术"],
            ["Cheap sources of electricity", "廉价的电力来源"],
          ],
          [
            '"The technology for the first scenario is already here... What is missing, many experts argue, is the will of leaders."',
            "实现第一种情景的技术已经存在，许多专家认为缺少的是领导者的意愿。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-sponge-city",
      title: ["Cities That Drink the Rain", "会喝雨水的城市"],
      body: `In the summer of 2012, a single day of very heavy rain put large parts of Beijing under water. Streets became rivers, cars were trapped in underpasses and dozens of people died. The disaster exposed a problem shared by cities all over the world. Modern cities are covered in concrete and asphalt, surfaces that water cannot pass through. When heavy rain falls, it has nowhere to go except into drains, which are quickly overwhelmed.

In the past, engineers have responded by building bigger pipes and channels to carry water away as fast as possible. But as the climate gets warmer and very heavy rain becomes more common, this approach is reaching its limits. Pipes cannot be made larger and larger for ever, and the water they carry away is lost, even though many of the same cities suffer from shortages during dry periods.

In 2015, China launched an ambitious alternative: the "sponge city" plan. The idea, developed by the landscape architect Yu Kongjian and others, is to make cities behave more like natural landscapes, absorbing rain where it falls, keeping it and releasing it slowly. Thirty cities were initially chosen as pilots, with the goal that by 2030 most urban areas in China would collect and reuse the majority of their rain.

The methods are varied and often very simple. Roads and car parks can be built with permeable materials that allow water to sink into the ground. Roofs can be covered with plants, which hold water and keep houses and offices cool. Parks can be designed to flood without danger, with lower areas that fill with water during storms and dry out afterwards. Rivers that were once pushed into concrete channels can be given back their natural banks, with wetlands that slow down and clean the water. The water that is kept can be used to irrigate parks or fill up the underground supply again.

The results have been mixed. Some districts have seen dramatic improvements, while severe floods in other cities, including Zhengzhou in 2021, showed that even sponge cities can be overwhelmed by really exceptional rain. Critics point out that the work is expensive and that progress has not been equal, with some projects more about looks than function.

Nevertheless, the idea has attracted worldwide interest. Cities from Berlin to Copenhagen to New York are adopting similar strategies under different names. As climate change brings both heavier rain and longer droughts, working with water rather than against it may become one of the most important skills a city can have.`,
      names: ["Beijing", "China", "Yu", "Kongjian", "Zhengzhou", "Berlin", "Copenhagen", "New", "York"],
      glossed: ["underpasses", "asphalt", "drains", "sponge", "permeable", "irrigate", "wetlands"],
      questions: [
        [
          ["What problem did the 2012 flood in Beijing expose?", "2012 年北京的洪水暴露了什么问题？"],
          ["City surfaces do not let water pass through", "城市地面不能让水渗透"],
          [
            ["Beijing had too many rivers", "北京的河流太多"],
            ["The weather forecast was wrong", "天气预报出错了"],
          ],
          [
            '"Modern cities are covered in concrete and asphalt, surfaces that water cannot pass through."',
            "现代城市被混凝土和沥青覆盖，水无法渗透。",
          ],
        ],
        [
          ["What is the main idea of a sponge city?", "海绵城市的主要理念是什么？"],
          ["To absorb rain where it falls, store it and release it slowly", "就地吸收雨水，储存起来，再慢慢释放"],
          [
            ["To carry all rainwater to the sea as fast as possible", "尽快把所有雨水排入大海"],
            ["To stop people from living near rivers", "不让人们住在河边"],
          ],
          [
            '"To make cities behave more like natural landscapes, absorbing rain where it falls, keeping it and releasing it slowly."',
            "让城市像自然景观一样，就地吸收雨水、储存起来并慢慢释放。",
          ],
        ],
        [
          ["What did the floods in Zhengzhou in 2021 show?", "2021 年郑州的洪水说明了什么？"],
          ["Even sponge cities can be overwhelmed by exceptional rain", "即使是海绵城市也可能被极端降雨压垮"],
          [
            ["Sponge cities make floods worse", "海绵城市让洪水更严重"],
            ["The programme had been stopped", "这个项目已经停止了"],
          ],
          [
            '"Severe floods in other cities, including Zhengzhou in 2021, showed that even sponge cities can be overwhelmed by really exceptional rain."',
            "包括 2021 年郑州在内的其他城市的严重洪灾表明，海绵城市也可能被真正极端的降雨压垮。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-heat-island",
      title: ["Why Cities Are Hotter", "城市为什么更热"],
      body: `On a summer evening, the centre of a large city can be several degrees hotter than the countryside just a few kilometres away. In the worst cases, the difference can reach ten degrees. Scientists call this the urban heat island effect, and as the climate gets warmer, it is becoming one of the most serious health risks for city dwellers.

The causes are well understood. Cities are built from materials such as concrete, brick and asphalt, which absorb energy from the sun during the day and release it slowly at night. Dark roofs and roads absorb more heat than pale surfaces. Tall towers trap warm air and block the wind. Cars, factories and machines that cool homes all release extra heat. And most important, cities have far less vegetation than the countryside. Trees and plants cool the air both by providing shade and by releasing water through their leaves, a process similar to sweating.

The consequences can kill. During the European heatwave of 2003, more than fifty thousand people died, many of them elderly people living alone in city flats that became very hot. Because cities stay warm at night, residents get little relief, and the body has no chance to recover. Heat also worsens air pollution, increases demand for electricity and makes work outside dangerous.

The danger is not shared in an equal way. Within the same city, poorer neighbourhoods are often a lot hotter than richer ones, because they have less trees and parks, more concrete and older housing with no way to cool it. In some American cities, researchers have found that areas which were denied investment decades ago remain the hottest today.

Fortunately, there are many ways to cool a city, and some of those that work best are very simple. Planting trees is one of the best. A street with a row of mature trees on each side can be several degrees cooler than one with none. Cities such as Melbourne and Paris have launched ambitious plans to expand their tree cover. Painting roofs and roads in light colours reflects the light of the sun instead of absorbing it; in Los Angeles, experiments with painting roads light grey have clearly reduced surface temperatures. Green roofs, fountains, small parks and restored rivers all help.

Design matters too. Traditional architecture in hot regions often used narrow streets in the shade, courtyards and thick walls to stay cool without electricity. Some modern architects are discovering these ideas again. Meanwhile, cities are introducing systems that warn people early, opening cool public places during heatwaves and organising volunteers to check on vulnerable neighbours. As summers grow hotter, how a city is built may increasingly determine who stays safe.`,
      names: ["European", "American", "Melbourne", "Paris", "Los", "Angeles"],
      glossed: ["urban", "dwellers", "asphalt", "vegetation", "heatwave", "heatwaves", "courtyards"],
      questions: [
        [
          ["Why do trees and plants cool the air?", "树木和植物为什么能使空气凉爽？"],
          ["They provide shade and release water through their leaves", "它们提供阴凉，并通过叶子释放水分"],
          [
            ["They absorb the heat from cars", "它们吸收汽车的热量"],
            ["They make the wind stronger", "它们让风更大"],
          ],
          [
            '"Trees and plants cool the air both by providing shade and by releasing water through their leaves."',
            "树木和植物既提供阴凉，又通过叶子释放水分，从而使空气凉爽。",
          ],
        ],
        [
          ["Why are poorer neighbourhoods often hotter?", "为什么较穷的社区常常更热？"],
          ["They have less trees and more concrete", "它们树少，混凝土多"],
          [
            ["They are always closer to the sea", "它们总是离海更近"],
            ["Their residents use more cars", "那里的居民用车更多"],
          ],
          [
            '"They have less trees and parks, more concrete and older housing with no way to cool it."',
            "那里树木和公园更少，混凝土更多，老房子也没有空调。",
          ],
        ],
        [
          ["What did painting roads light grey do in Los Angeles?", "浅灰色路面涂层在洛杉矶起了什么作用？"],
          ["They reduced surface temperatures", "降低了路面温度"],
          [
            ["They made the roads last longer", "让道路更耐用"],
            ["They made cars drive more slowly", "让汽车开得更慢"],
          ],
          [
            '"In Los Angeles, experiments with painting roads light grey have clearly reduced surface temperatures."',
            "在洛杉矶，浅灰色路面涂层的试验明显降低了路面温度。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-a-bank-for-seeds",
      title: ["A Bank for the World's Seeds", "世界种子银行"],
      body: `On a remote island in the Arctic Ocean, about half way between Norway and the North Pole, a tunnel leads more than a hundred metres into the side of a frozen mountain. At the end are three large rooms kept at eighteen degrees below zero. Inside, on metal shelves, sit more than a million packets of seeds from almost every country on Earth. This is the Svalbard Global Seed Vault, sometimes described as a "doomsday" store for the food crops of the world.

The vault, which opened in 2008, is designed to be a backup for the roughly seventeen hundred seed banks that exist around the world. These seed banks store the seeds of crops and their wild relatives, preserving genetic diversity that farmers and scientists may need in the future. Over thousands of years, farmers developed many thousands of local varieties of rice, wheat, maize and other crops, each suited to a particular kind of land, climate and disease. Today, much of the food in the world comes from a small number of modern varieties, and many traditional ones have disappeared. If a new disease or a changing climate threatens a major crop, the genes needed to breed new varieties that can survive it may exist only in a seed bank.

Seed banks themselves are vulnerable, however. They can be damaged by war, natural disasters, power cuts or simply bad planning. Svalbard was chosen because it is remote, peaceful and geologically safe. The permafrost keeps the rooms cold even if the electricity fails, and the vault is high enough above sea level to remain dry even if the polar ice melts completely. Countries and institutions that deposit seeds there still own them; the vault simply stores them, like a safety deposit box.

The value of this system was demonstrated in 2015. An important international seed bank near Aleppo, in Syria, had had to stop working because of the civil war. Its researchers had sent copies of their seeds to Svalbard. They became the first to withdraw seeds from the vault, which they used to build their collection again in new centres in Lebanon and Morocco.

The vault has had problems of its own. In 2016, temperatures that were warmer than normal caused water to enter the entrance tunnel. No seeds were damaged, but the incident was a reminder that even the Arctic is warming, and the entrance was later built again to make it more secure.

Some experts point out that keeping seeds frozen is not enough. Crops also need to be grown, so that they continue to adapt to changing conditions. Many argue that farmers in their fields remain the most important seed bank of all.`,
      names: ["Arctic", "Ocean", "Norway", "North", "Pole", "Svalbard", "Global", "Seed", "Vault", "Aleppo", "Syria", "Lebanon", "Morocco"],
      glossed: ["doomsday", "crops", "crop", "genetic", "varieties", "maize", "permafrost", "geologically", "deposit"],
      questions: [
        [
          ["Why do we need to keep many local varieties of crops?", "为什么需要保存许多地方作物品种？"],
          ["Their genes may be needed to breed crops for new diseases or climates", "培育能应对新疾病或气候的作物可能需要它们的基因"],
          [
            ["They taste better than modern crops", "它们比现代作物好吃"],
            ["They are cheaper to grow", "它们种植起来更便宜"],
          ],
          [
            '"If a new disease or a changing climate threatens a major crop, the genes needed to breed new varieties that can survive it may exist only in a seed bank."',
            "如果新的疾病或气候变化威胁到主要作物，培育抗性品种所需的基因可能只存在于种子库里。",
          ],
        ],
        [
          ["Why was Svalbard chosen for the vault?", "为什么选择斯瓦尔巴存放种子？"],
          ["It is remote, stable and geologically safe", "它偏远、稳定，地质上安全"],
          [
            ["It has the best farms in Europe", "它有欧洲最好的农场"],
            ["It is close to many large cities", "它靠近许多大城市"],
          ],
          [
            '"Svalbard was chosen because it is remote, peaceful and geologically safe."',
            "选择斯瓦尔巴是因为那里偏远、政治稳定、地质安全。",
          ],
        ],
        [
          ["Who first took seeds out of the vault?", "谁第一个从种子库取出种子？"],
          ["Researchers from a seed bank in Syria", "叙利亚一家种子库的研究人员"],
          [
            ["Farmers in Norway", "挪威的农民"],
            ["Scientists studying the Arctic ice", "研究北极冰层的科学家"],
          ],
          [
            '"Its researchers had sent copies of their seeds to Svalbard. They became the first to withdraw seeds from the vault."',
            "那里的研究人员曾把种子副本送到斯瓦尔巴，他们成为第一批从种子库取种的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-return-of-the-wolves",
      title: ["The return of the wolves", "狼的回归"],
      body: `In January 1995, a group of wolves caught in Canada was released into Yellowstone National Park in the United States. Wolves had once been common there, but by about 1930 they had been hunted and killed until none were left. For seventy years, the park had no large predator at the top of its food chain. What happened after their return has become one of the most famous, and most argued about, stories in ecology.

Without wolves, the number of elk in the park had grown a great deal. The elk ate young trees, such as willow and aspen, especially along rivers, where they could feed without fear. Scientists observed that in some areas, almost no young trees had grown for decades. When the wolves came back, they began to hunt the elk. Elk numbers fell, and, according to some researchers, the surviving elk also changed their behaviour, avoiding open river valleys where they could easily be caught.

In some places, young trees began to grow again. Their roots held the soil of the river banks, and their branches provided food and building material for beavers, which returned to areas where they had been absent. The dams built by beavers created ponds that supported fish, frogs and birds. This chain of effects, starting from a predator at the top of the food chain and reaching all the way down to plants and rivers, is called a trophic cascade.

The story has been told in books, articles and a popular online video, which claimed that wolves had "changed the rivers". More recent research suggests that the reality is more complicated. The fall in elk numbers was also caused by hunting by humans, by bears and cougars, and by years of dry weather. The return of trees has been limited in many areas. Some scientists argue that the earlier studies chose places where change was most visible. Most agree that wolves played a real part, but not the only one.

The wider idea behind the story, known as rewilding, has spread around the world. It aims to restore natural processes by bringing back missing species and then largely leaving nature to manage itself. In Europe, wolves have returned on their own to many countries, including Germany and France, where they had been absent for a century.

Rewilding is not always welcome. Farmers whose sheep are killed by wolves are often strongly opposed, and governments have had to pay compensation and help farmers protect their animals. But the return of the wolves has changed how many people think about nature: not as a collection of separate species, but as a network in which each part affects the others.`,
      names: ["Canada", "Yellowstone", "National", "Park", "United", "States", "Europe", "Germany", "France", "Britain"],
      glossed: [
        "wolves",
        "predator",
        "ecology",
        "elk",
        "willow",
        "aspen",
        "beavers",
        "dams",
        "ponds",
        "trophic",
        "cascade",
        "cougars",
        "rewilding",
        "species",
        "reintroduced",
        "compensation",
      ],
      questions: [
        [
          ["Why had young trees stopped growing in parts of the park?", "公园部分地区为什么没有小树长出来？"],
          ["Too many elk were eating them", "太多的马鹿在吃它们"],
          [
            ["The wolves had destroyed them", "狼毁坏了它们"],
            ["The rivers had dried up", "河流干涸了"],
          ],
          [
            '"The elk ate young trees, such as willow and aspen, especially along rivers, where they could feed without fear."',
            "马鹿吃柳树、白杨等小树，特别是在河边，在那里它们可以毫无顾忌地进食。",
          ],
        ],
        [
          ["What does more recent research say about the story?", "较新的研究对这个故事怎么说？"],
          ["It is more complicated, and wolves were not the only cause", "情况更复杂，狼并不是唯一的原因"],
          [
            ["The wolves had no effect at all", "狼根本没有作用"],
            ["The wolves really did change the rivers by themselves", "狼确实独自改变了河流"],
          ],
          ['"More recent research suggests that the reality is more complicated."', "较新的研究表明，现实情况更复杂。"],
        ],
        [
          ["What is one problem with rewilding?", "野化有什么问题？"],
          ["Wolves sometimes kill farmers' sheep", "狼有时会咬死农民的羊"],
          [
            ["Beavers cause more floods", "河狸造成更多洪水"],
            ["Nobody wants to visit wild places", "没人想去野外"],
          ],
          ['"Farmers whose sheep are killed by wolves are often strongly opposed."', "羊被狼咬死的农民往往强烈反对。"],
        ],
      ],
    }),
    passage({
      id: "b2-climate-plastic-in-the-sea",
      title: ["Plastic in the sea", "海洋里的塑料"],
      body: `Plastic is one of the most useful materials ever invented. It is light, strong, cheap and can be made into almost any shape. Since factories began making it in large amounts around 1950, humans have made more than eight billion tonnes of it. But the same quality that makes plastic so useful, its ability to last, has become a serious problem. Most plastic does not break down in nature. It simply breaks into smaller and smaller pieces, which can remain in the environment for hundreds of years.

Every year, millions of tonnes of plastic reach the oceans. Much of it comes from land: rubbish blown from streets and dumps, carried by rivers, or washed from coastal areas. Nets for catching fish and other gear lost at sea are another major source, and some of the most harmful. A large share of the plastic that enters the sea comes from rivers in a relatively small number of countries where waste collection systems have not kept up with rapid growth in consumption.

The effects on wildlife can be severe. Sea turtles mistake plastic bags for jellyfish and eat them. Seabirds feed pieces of plastic to their chicks, and dead birds have been found with stomachs full of bottle tops and other plastic. Whales, seals and dolphins become trapped in abandoned nets, a problem known as "ghost fishing".

Small pieces less than five millimetres long, called microplastics, are now found almost everywhere scientists look: in deep ocean trenches, in Arctic ice, in fish and shellfish, in drinking water and even in human blood. They come not only from larger plastic breaking down but also from clothes made of synthetic fibres, which release tiny fibres when washed, and from car tyres wearing down on roads. Scientists do not yet know what effect they have on human health, and research is continuing.

Many countries have taken action. Bans and charges on plastic bags have reduced their use a great deal; in England, a small charge introduced in 2015 cut the number of bags sold by the main supermarkets by more than ninety-five percent. Some countries have banned plastic straws, cups and other items used only once. Others are making companies responsible for collecting and recycling their packaging. In 2022, the member states of the United Nations agreed to negotiate the first global treaty on plastic pollution.

Cleaning up the ocean is extremely difficult once plastic is there, so most experts agree that the key is to stop it entering in the first place: by using less, designing products that can be reused or recycled, and building better systems to collect waste where they are most needed.`,
      names: ["North", "Pacific", "Great", "Garbage", "Patch", "Arctic", "England", "United", "Nations"],
      glossed: [
        "tonnes",
        "ghost",
        "fishing",
        "dumps",
        "coastal",
        "gear",
        "consumption",
        "turtles",
        "jellyfish",
        "seabirds",
        "chicks",
        "whales",
        "seals",
        "dolphins",
        "currents",
        "fragments",
        "millimetres",
        "microplastics",
        "trenches",
        "shellfish",
        "synthetic",
        "fibres",
        "tyres",
        "straws",
        "recycling",
        "recycled",
        "packaging",
        "negotiate",
        "treaty",
      ],
      questions: [
        [
          ["Why is the ability of plastic to last a problem?", "塑料经久耐用为什么是个问题？"],
          ["It stays in the environment for hundreds of years", "它会在环境中留存几百年"],
          [
            ["It makes plastic too expensive", "它让塑料太贵"],
            ["It makes plastic too heavy to carry", "它让塑料太重无法搬运"],
          ],
          [
            '"It simply breaks into smaller and smaller pieces, which can remain in the environment for hundreds of years."',
            "它只是碎成越来越小的碎片，可以在环境里留存几百年。",
          ],
        ],
        [
          ['What is "ghost fishing"?', '什么是"幽灵捕捞"？'],
          ["Animals getting trapped in nets that have been left in the sea", "动物被遗弃在海里的渔网困住"],
          [
            ["Fishing at night without lights", "夜里不开灯捕鱼"],
            ["Catching fish that do not exist", "捕捉不存在的鱼"],
          ],
          [
            "\"Whales, seals and dolphins become trapped in abandoned nets, a problem known as 'ghost fishing'.\"",
            '鲸、海豹和海豚被遗弃的渔网困住，这个问题叫"幽灵捕捞"。',
          ],
        ],
        [
          ["What happened in England after a charge on plastic bags?", "英格兰对塑料袋收费后发生了什么？"],
          ["The number of bags sold fell by more than ninety-five percent", "售出的塑料袋减少了百分之九十五以上"],
          [
            ["People started buying more bags", "人们开始买更多的袋子"],
            ["The supermarkets stopped selling food", "超市不再卖食品"],
          ],
          [
            '"A small charge introduced in 2015 cut the number of bags sold by the main supermarkets by more than ninety-five percent."',
            "2015 年开始的小额收费让主要超市售出的塑料袋减少了百分之九十五以上。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-reefs-in-danger",
      title: ["The reefs in danger", "危险中的珊瑚礁"],
      body: `Coral reefs cover less than one percent of the ocean floor, yet they are home to around a quarter of all marine species. They protect coastlines from waves and storms, provide food and income for hundreds of millions of people, and attract tourists from around the world. They are also among the ecosystems most threatened by climate change.

A coral reef is built by tiny animals called polyps, relatives of jellyfish. Each polyp builds a hard skeleton of limestone around itself, and over thousands of years these skeletons build up into vast structures. The largest, the Great Barrier Reef off the coast of Australia, stretches for more than two thousand kilometres. Most corals that build reefs depend on a partnership with microscopic algae that live inside their tissues. The algae use the light of the sun to produce food, which they share with the coral, and give corals their bright colours.

This partnership is sensitive to temperature. When the water becomes too warm for too long, even by one or two degrees above the normal summer maximum, the corals expel the algae. Without them, the corals turn white, a process known as bleaching. Bleached corals are not dead, and if temperatures return to normal quickly enough, the algae can return. But if the heat continues, the corals starve and die. Mass bleaching events, affecting reefs across whole regions, were almost never seen before 1980. They have since become much more common. The Great Barrier Reef suffered major bleaching in 2016, 2017, 2020, 2022 and 2024, leaving less time to recover between events.

Heat is not the only threat. As the oceans absorb carbon dioxide from the air, the water becomes more acidic, which makes it harder for corals to build their skeletons.

Scientists and communities are trying to help. Some reefs are protected as marine parks, where catching fish and other activities are limited. Researchers are growing corals in nurseries and planting them on damaged reefs, and some are studying corals that seem to survive heat better, in the hope of breeding varieties that can survive. In parts of Indonesia and the Maldives, local communities have restored damaged reefs with some success.

But most marine scientists agree that these efforts can only buy time. A major report in 2018 warned that if global warming reaches one and a half degrees, seventy to ninety percent of coral reefs in warm water could be lost; at two degrees, almost all of them. The future of the reefs, in other words, depends less on what happens in the sea than on how quickly the world reduces its emissions.`,
      names: ["Great", "Barrier", "Reef", "Australia", "Indonesia", "Maldives"],
      glossed: [
        "coral",
        "corals",
        "reefs",
        "reef",
        "marine",
        "species",
        "coastlines",
        "ecosystems",
        "polyps",
        "polyp",
        "jellyfish",
        "skeleton",
        "skeletons",
        "limestone",
        "microscopic",
        "algae",
        "tissues",
        "maximum",
        "expel",
        "bleaching",
        "bleached",
        "starve",
        "carbon",
        "dioxide",
        "acidic",
        "overfishing",
        "starfish",
        "nurseries",
        "emissions",
      ],
      questions: [
        [
          ["Why do corals turn white?", "珊瑚为什么会变白？"],
          ["They push out the algae when the water is too warm", "水太热时它们排出藻类"],
          [
            ["They are covered in sand", "它们被沙子覆盖"],
            ["Tourists paint them", "游客给它们涂色"],
          ],
          [
            '"When the water becomes too warm for too long ... the corals expel the algae. Without them, the corals turn white."',
            "水温过高太久时，珊瑚会排出藻类，没有藻类，珊瑚就变白了。",
          ],
        ],
        [
          ["Why is more carbon dioxide in the sea a problem for corals?", "海里二氧化碳增多为什么对珊瑚不利？"],
          ["It makes it harder for them to build skeletons", "它让珊瑚更难形成骨骼"],
          [
            ["It makes the water too cold", "它让海水太冷"],
            ["It feeds the starfish", "它喂养海星"],
          ],
          [
            '"The water becomes more acidic, which makes it harder for corals to build their skeletons."',
            "海水变得更酸，珊瑚就更难建造骨骼。",
          ],
        ],
        [
          ["What does the future of the reefs mostly depend on?", "珊瑚礁的未来主要取决于什么？"],
          ["How quickly the world reduces its emissions", "世界多快减少排放"],
          [
            ["How many tourists visit", "有多少游客参观"],
            ["How many marine parks are created", "建立多少海洋公园"],
          ],
          [
            '"The future of the reefs ... depends less on what happens in the sea than on how quickly the world reduces its emissions."',
            "珊瑚礁的未来与其说取决于海里发生什么，不如说取决于世界多快减少排放。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-rising-sea",
      title: ["The rising sea", "上升的海平面"],
      body: `Since 1900, the average level of the oceans of the world has risen by around twenty centimetres. That may not sound like much, but the rate is increasing. Around 1995, the sea was rising by around two millimetres a year; it is now rising by more than four. Scientists expect a further rise of between thirty centimetres and one metre by the end of this century, depending on how much the world reduces its emissions, and much more in the centuries that follow.

There are two main causes. The first is that water expands as it gets warmer. The oceans have absorbed more than ninety percent of the extra heat trapped by greenhouse gases, and warmer water takes up more space. The second is melting ice on land. Mountain glaciers around the world are getting smaller, and the huge ice sheets of Greenland and Antarctica are losing hundreds of billions of tonnes of ice every year. Ice that melts on land adds new water to the sea. Ice that is already in the water, such as sea ice in the Arctic, does not raise the sea level when it melts.

The greatest uncertainty concerns the ice sheets. If the whole of the Greenland ice sheet melted, the sea would rise by about seven metres, and the West Antarctic ice sheet could add several more. This would take centuries, but scientists worry that parts of these ice sheets may pass tipping points, after which their loss cannot be stopped even if temperatures stabilise.

The effects are already being felt. Higher seas make storm surges more damaging, as water pushed by strong winds reaches further inland. Salt water enters rivers and underground water supplies, damaging farmland and drinking water. Island nations that lie close to sea level, such as Tuvalu and the Maldives, face a threat to their very future, and some families have already moved.

Many of the largest cities in the world are on the coast, including Shanghai, Mumbai, New York and Lagos. Some are also sinking, as underground water is taken out. Jakarta, the capital of Indonesia, is sinking so fast in some areas that the government has decided to build a new capital on another island.

Cities are responding in different ways. The Netherlands, a third of which lies below sea level, has built an advanced system of dams, barriers and dunes, and has also created space for rivers to flood without danger. London relies on the Thames Barrier, which closes during high tides. But protecting them is expensive, and not every place can be protected. The more the world gets warmer, the more difficult these choices will become.`,
      names: [
        "Greenland",
        "Antarctica",
        "Arctic",
        "West",
        "Antarctic",
        "Tuvalu",
        "Maldives",
        "Shanghai",
        "Mumbai",
        "New",
        "York",
        "Lagos",
        "Jakarta",
        "Indonesia",
        "Netherlands",
        "London",
        "Thames",
        "Barrier",
      ],
      glossed: [
        "tipping",
        "millimetres",
        "emissions",
        "expands",
        "greenhouse",
        "glaciers",
        "tonnes",
        "overflow",
        "uncertainty",
        "stabilise",
        "surges",
        "inland",
        "farmland",
        "dams",
        "barriers",
        "dunes",
        "tides",
        "wetlands",
        "mangrove",
      ],
      questions: [
        [
          ["Why does warmer water make the sea rise?", "为什么变暖的海水会让海平面上升？"],
          ["Water expands as it warms", "水受热会膨胀"],
          [
            ["Warm water makes it rain more", "温暖的水让雨更多"],
            ["Fish need more space in warm water", "鱼在暖水里需要更多空间"],
          ],
          [
            '"The first is that water expands as it gets warmer ... warmer water takes up more space."',
            "第一个原因是水受热膨胀，暖水占据更多空间。",
          ],
        ],
        [
          ["Why does melting sea ice not raise the sea level?", "为什么海冰融化不会让海平面上升？"],
          ["It is already in the water", "它本来就浮在水中"],
          [
            ["It turns into gas", "它变成了气体"],
            ["It is too small to matter", "它太小，没有影响"],
          ],
          [
            '"Ice that is already in the water ... does not raise the sea level when it melts."',
            "已经浮在水中的冰融化后不会让海平面上升。",
          ],
        ],
        [
          ["Why is Indonesia building a new capital?", "印度尼西亚为什么要建新首都？"],
          ["Jakarta is sinking fast in some areas", "雅加达部分地区下沉很快"],
          [
            ["Jakarta has become too cold", "雅加达变得太冷"],
            ["The old capital was destroyed by war", "旧首都毁于战争"],
          ],
          [
            '"Jakarta ... is sinking so fast in some areas that the government has decided to build a new capital on another island."',
            "雅加达部分地区下沉得太快，政府决定在另一个岛上建新首都。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-power-from-the-wind",
      title: ["Power from the wind", "来自风的电力"],
      body: `For thousands of years, people used the wind to sail ships, grind grain and pump water. Today, huge wind turbines, some taller than a seventy-storey building, turn the wind into electricity. Wind power has grown faster than almost any other source of energy, and in some countries it now produces a large share of all electricity. In Denmark, wind provides more than half; in China, which has more wind power than any other country, the amount has grown many times over in the past fifteen years.

A modern wind turbine works in a simple way. The wind turns large blades, usually three, which are connected to a generator inside the box at the top of the tower. As the blades turn, the generator produces electricity. The amount of energy in the wind rises steeply with its speed: if the wind speed doubles, the available energy increases about eight times. That is why turbines are built where winds are strong and steady, such as hilltops, open plains and the sea, and why they have grown taller, since winds are stronger higher up.

The great advantage of wind power is that, once a turbine is built, it produces electricity without burning fuel or releasing carbon dioxide. Its cost has fallen dramatically. In many parts of the world, new wind farms now produce electricity at a lower cost than new power stations that burn coal or gas. Wind farms at sea, known as offshore wind, are more expensive to build but benefit from stronger and more reliable winds.

Wind power also has problems. The most obvious is that the wind does not always blow. On calm days, turbines produce little, so electricity systems need other sources, storage or connections to other regions to keep the lights on. As the share of wind and solar power grows, managing these changes becomes more important, and countries are investing in batteries, stronger power networks and other forms of storage.

There are local concerns too. Some people object to how turbines look in the countryside or to their noise. Turbines can kill birds and bats, although careful choice of location reduces the risk, and the number of birds killed is small compared with those killed by cats and cars. The blades are difficult to recycle, and companies are developing new materials that can be reused.

Despite these challenges, most energy experts expect wind power to play a central role in reducing emissions. The wind is free, it will never run out, and it blows in almost every country. Learning to use it well may be one of the most important tasks of this century.`,
      names: ["Denmark", "China"],
      glossed: [
        "grind",
        "grain",
        "pump",
        "turbines",
        "turbine",
        "seventy-storey",
        "blades",
        "generator",
        "steeply",
        "hilltops",
        "plains",
        "carbon",
        "dioxide",
        "offshore",
        "solar",
        "storage",
        "bats",
        "recycle",
        "emissions",
      ],
      questions: [
        [
          ["What happens to the energy in the wind if the wind speed doubles?", "风速加倍时，风中的能量会怎样？"],
          ["It increases about eight times", "增加约八倍"],
          [
            ["It doubles", "增加一倍"],
            ["It stays the same", "保持不变"],
          ],
          ['"If the wind speed doubles, the available energy increases about eight times."', "如果风速加倍，可用的能量会增加约八倍。"],
        ],
        [
          ["What is the main weakness of wind power?", "风力发电的主要缺点是什么？"],
          ["The wind does not always blow", "风并不总在吹"],
          [
            ["It releases a lot of carbon dioxide", "它释放大量二氧化碳"],
            ["It is more expensive than all other sources", "它比所有其他能源都贵"],
          ],
          ['"The most obvious is that the wind does not always blow."', "最明显的是风并不总在吹。"],
        ],
        [
          ["How does the number of birds killed by turbines compare with other causes?", "风力机造成的鸟类死亡数与其他原因相比如何？"],
          ["It is small compared with cats, cars and buildings", "与猫、汽车和建筑相比很小"],
          [
            ["It is larger than all other causes", "比所有其他原因都多"],
            ["Turbines never kill birds", "风力机从不伤鸟"],
          ],
          [
            '"The number of birds killed is small compared with those killed by cats and cars."',
            "风力机杀死的鸟与猫、汽车和建筑物杀死的相比数量很少。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-hole-in-the-sky",
      title: ["The hole in the sky", "天空中的洞"],
      body: `High above the Earth, between about fifteen and thirty-five kilometres up, there is a layer of the atmosphere that contains a special form of oxygen called ozone. This ozone layer acts like sunscreen for the planet. It absorbs most of the harmful ultraviolet radiation of the sun, which can cause skin cancer and eye damage in humans and harm plants and sea life.

In 1974, two chemists in the United States, Mario Molina and Sherwood Rowland, published a worrying theory. They suggested that chemicals called chlorofluorocarbons, or CFCs, which were common in fridges, air conditioners and spray cans, could rise into the upper atmosphere and destroy ozone there. At the time, CFCs were considered safe because they did not react with other substances near the ground. Industry groups attacked the theory, and many people had doubts about it.

Then, in 1985, three scientists from the British Antarctic Survey, Joseph Farman, Brian Gardiner and Jonathan Shanklin, published measurements showing that ozone above Antarctica fell by a large amount every southern spring. The loss was so large that at first they suspected their instruments were faulty. Satellite images soon confirmed the result. The "ozone hole", as it became known, shocked the world. Here was clear evidence that human activity could damage the atmosphere across the whole planet.

The response was very fast. In 1987, countries signed the Montreal Protocol, an agreement to reduce the production of CFCs and other chemicals that destroy ozone. As the evidence grew stronger, the agreement was made stricter, and the production of the most harmful chemicals was eventually stopped almost everywhere. Every member of the United Nations has signed it, which makes it one of the most successful international agreements in history. Rich countries also created a fund to help poorer countries change to safer chemicals. In 1995, Molina, Rowland and the Dutch scientist Paul Crutzen received the Nobel Prize in Chemistry for their work.

The ozone layer is now slowly recovering. Because CFCs last a long time in the atmosphere, recovery takes decades. Scientists expect the ozone above most of the world to return to its 1980 levels around 2040, and the Antarctic hole to close by around 2066.

The story of the ozone layer is often used as an example of what international cooperation can achieve. Scientists identified a problem, governments listened, industry found alternatives, and the damage began to reverse. Many people hope that the same approach can work for climate change, although reducing carbon dioxide, which comes from the energy that runs almost the whole economy, is a far greater challenge than replacing the gases in fridges and spray cans.`,
      names: [
        "Earth",
        "United",
        "States",
        "Mario",
        "Molina",
        "Sherwood",
        "Rowland",
        "British",
        "Antarctic",
        "Survey",
        "Joseph",
        "Farman",
        "Brian",
        "Gardiner",
        "Jonathan",
        "Shanklin",
        "Antarctica",
        "Montreal",
        "Protocol",
        "Nations",
        "Dutch",
        "Paul",
        "Crutzen",
        "Nobel",
        "Prize",
        "Chemistry",
      ],
      glossed: [
        "conditioners",
        "atmosphere",
        "oxygen",
        "ozone",
        "sunscreen",
        "absorbs",
        "ultraviolet",
        "radiation",
        "cancer",
        "chemists",
        "chlorofluorocarbons",
        "CFCs",
        "fridges",
        "spray",
        "cans",
        "substances",
        "measurements",
        "faulty",
        "satellite",
        "global",
        "stricter",
        "fund",
        "recovering",
        "recovery",
        "decades",
        "cooperation",
        "alternatives",
        "reverse",
        "carbon",
        "dioxide",
      ],
      questions: [
        [
          ["What does the ozone layer do?", "臭氧层有什么作用？"],
          ["It absorbs most of the harmful ultraviolet radiation of the sun", "吸收太阳的大部分有害紫外线"],
          [
            ["It keeps the Earth warm at night", "夜里给地球保温"],
            ["It produces rain", "它产生降雨"],
          ],
          ['"It absorbs most of the harmful ultraviolet radiation of the sun."', "它吸收了太阳的大部分有害紫外线。"],
        ],
        [
          ["Why did the scientists at first think their instruments were faulty?", "为什么科学家起初认为仪器出了故障？"],
          ["The loss of ozone was so large", "臭氧的损失太大了"],
          [
            ["The instruments were very old", "仪器很旧"],
            ["They could not see any ozone at all", "他们根本看不到任何臭氧"],
          ],
          [
            '"The loss was so large that at first they suspected their instruments were faulty."',
            "损失如此之大，以至于他们起初怀疑仪器出了故障。",
          ],
        ],
        [
          ["Why is the Montreal Protocol considered so successful?", "为什么《蒙特利尔议定书》被认为非常成功？"],
          ["Every UN member signed it and harmful chemicals were stopped", "所有联合国成员都签署了，有害化学品被停止生产"],
          [
            ["It ended climate change", "它终结了气候变化"],
            ["It made fridges illegal", "它让冰箱变得违法"],
          ],
          [
            '"Every member of the United Nations has signed it, which makes it one of the most successful international agreements in history."',
            "每个联合国成员都签署了它，这使它成为历史上最成功的国际协议之一。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-a-wall-of-trees",
      title: ["A wall of trees", "一道树墙"],
      body: `South of the Sahara Desert lies the Sahel, a long belt of dry land that stretches across Africa from Senegal in the west to Djibouti in the east. Millions of people there depend on farming and keeping animals. But the region has suffered from drought, overgrazing and the loss of trees, and in many places the land has become less fertile. This process, known as desertification, threatens food supplies and pushes people to leave their homes.

In 2007, the African Union launched an ambitious plan called the Great Green Wall. The original idea was to plant a belt of trees about fifteen kilometres wide and nearly eight thousand kilometres long across the continent, to hold back the desert.

The project soon ran into problems. Many of the trees planted in dry areas died, because they were not suited to local conditions or because nobody looked after them. Planting a single line of trees across such a huge area proved unrealistic. The wars and political instability in parts of the region made work difficult. A report in 2020 found that only a small part of the original target had been reached.

Over time, the project changed its approach. Rather than a single wall, the Great Green Wall became a network of many different projects to restore land, chosen to suit local needs. Experts learned from successful efforts by farmers themselves. In Niger, for example, farmers had discovered that the roots of trees cut down long ago were still alive under the ground. By protecting the new shoots that grew from these roots instead of removing them, they restored trees on millions of hectares of farmland. The trees protect the soil from wind, provide shade, food for animals and firewood, and improve harvests. In Burkina Faso, farmers revived a traditional technique called "zaï": digging small holes and filling them with organic material, which catch rain and help crops grow on hard, dry ground.

China has also tried to stop the spread of deserts. Since 1978, it has planted billions of trees in the north of the country in a project often called the "Green Great Wall". It has produced some real gains, but scientists have warned that planting trees in areas with little rain can use up water and that forests made of a single type of tree are easily damaged by disease.

The lessons from these projects are similar. Simply planting trees is not enough. Success depends on choosing the right plants for the place, involving local communities, and making sure that the people who live on the land benefit from looking after it. When this happens, even very dry land can become green again.`,
      names: [
        "Sahara",
        "Desert",
        "Sahel",
        "Africa",
        "Senegal",
        "Djibouti",
        "African",
        "Union",
        "Great",
        "Green",
        "Wall",
        "Niger",
        "Burkina",
        "Faso",
        "China",
      ],
      glossed: [
        "farming",
        "drought",
        "overgrazing",
        "fertile",
        "desertification",
        "launched",
        "ambitious",
        "continent",
        "unrealistic",
        "instability",
        "restore",
        "restored",
        "roots",
        "shoots",
        "hectares",
        "farmland",
        "soil",
        "shade",
        "firewood",
        "harvests",
        "revived",
        "zaï",
        "organic",
        "deserts",
      ],
      questions: [
        [
          ["Why did many of the trees planted in the Sahel die?", "萨赫勒地区种的许多树为什么死了？"],
          ["They did not suit local conditions or were not looked after", "它们不适应当地条件或无人照管"],
          [
            ["They were cut down by soldiers", "它们被士兵砍了"],
            ["There was too much rain", "雨水太多"],
          ],
          ['"They were not suited to local conditions or because nobody looked after them."', "它们不适应当地条件，或者没人照管。"],
        ],
        [
          ["What did farmers in Niger discover?", "尼日尔的农民发现了什么？"],
          ["Roots of old trees were still alive under the ground", "老树的根在地下仍然活着"],
          [
            ["Water under the desert", "沙漠下面有水"],
            ["A new kind of tree from abroad", "一种来自国外的新树种"],
          ],
          ['"The roots of trees cut down long ago were still alive under the ground."', "很久以前砍掉的树的根在地下仍然活着。"],
        ],
        [
          ["According to the passage, what does success depend on?", "根据文章，成功取决于什么？"],
          ["The right plants, local communities and benefits for local people", "合适的植物、当地社区参与和当地人受益"],
          [
            ["Planting as many trees as possible", "尽量多种树"],
            ["Building a real wall", "修一道真正的墙"],
          ],
          [
            '"Success depends on choosing the right plants for the place, involving local communities, and making sure that the people who live on the land benefit."',
            "成功取决于为当地选择合适的植物，让当地社区参与，并确保在土地上生活的人受益。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-why-bees-matter",
      title: ["Why bees matter", "蜜蜂为什么重要"],
      body: `When people think of bees, they usually think of honey. But the most important work that bees do is not making honey. It is pollination. As bees move from flower to flower collecting food, they carry pollen that allows plants to produce fruit and seeds. About three quarters of the main types of food crops benefit to some degree from animal pollination, including apples, almonds, coffee, tomatoes and many others. Without pollinators, our diets would be much poorer and many foods much more expensive.

Honeybees are the best known pollinators, and beekeepers move hives from farm to farm to pollinate crops. But they are only one of about twenty thousand species of bees, most of which live alone rather than in large groups. Wild bees, along with flies, butterflies, beetles, birds and bats, do a large share of the work of pollination, and for some crops they work better than honeybees.

In recent decades, scientists have reported worrying declines in many pollinators. In the winter of 2006 to 2007, beekeepers in the United States began reporting that large numbers of their honeybees had simply disappeared from their hives, a problem that became known as colony collapse disorder. Studies in Europe and North America have also found that many species of wild bees have become less common.

There is no single cause. Scientists point to a mix of factors. Modern farming often replaces varied landscapes full of wild flowers with large fields of a single crop, which provide food for only a few weeks a year. Pesticides, chemicals used to kill insects that damage crops, can also harm bees. A group of pesticides called neonicotinoids has received particular attention, and in 2018 the European Union banned their use on crops grown outdoors. Parasites and diseases, including a mite that attacks honeybees, have spread around the world. Climate change is shifting the times when flowers open and the areas where bees can live.

The good news is that many solutions are simple. Farmers can leave strips of wild flowers along the edges of their fields and reduce their use of pesticides. People with gardens can grow a variety of plants that flower at different times of the year, leave some areas wild and avoid using chemicals.

Some researchers have explored the idea of using tiny robots to pollinate crops, but most experts believe it would be extremely expensive and far less efficient than protecting the insects that already do the job for free. Bees and other pollinators are a reminder that human food depends on the health of the natural world in ways we often fail to notice.`,
      names: ["United", "States", "Europe", "North", "America", "European", "Union"],
      glossed: [
        "farming",
        "honey",
        "pollination",
        "pollen",
        "almonds",
        "tomatoes",
        "pollinators",
        "honeybees",
        "beekeepers",
        "hives",
        "pollinate",
        "species",
        "butterflies",
        "beetles",
        "bats",
        "declines",
        "colony",
        "collapse",
        "disorder",
        "landscapes",
        "pesticides",
        "insects",
        "neonicotinoids",
        "outdoors",
        "parasites",
        "mite",
        "shifting",
        "strips",
        "balcony",
        "efficient",
      ],
      questions: [
        [
          ["What is the most important work that bees do?", "蜜蜂最重要的工作是什么？"],
          ["Pollination", "授粉"],
          [
            ["Making honey", "酿蜜"],
            ["Making wax", "制造蜂蜡"],
          ],
          ['"The most important work that bees do is not making honey. It is pollination."', "蜜蜂最重要的工作不是酿蜜，而是授粉。"],
        ],
        [
          ["What is colony collapse disorder?", "什么是蜂群崩溃失调症？"],
          ["Large numbers of honeybees disappearing from their hives", "大量蜜蜂从蜂箱中消失"],
          [
            ["A disease of flowers", "一种花的疾病"],
            ["A new kind of honey", "一种新的蜂蜜"],
          ],
          [
            '"Large numbers of their honeybees had simply disappeared from their hives, a problem that became known as colony collapse disorder."',
            "大量蜜蜂从蜂箱中消失，这一问题被称为蜂群崩溃失调症。",
          ],
        ],
        [
          ["Why do most experts doubt that robots could replace bees?", "为什么多数专家怀疑机器人能取代蜜蜂？"],
          ["It would be very expensive and far less efficient", "那样会非常昂贵，而且效率低得多"],
          [
            ["Robots cannot fly", "机器人不会飞"],
            ["Farmers do not like robots", "农民不喜欢机器人"],
          ],
          [
            '"It would be extremely expensive and far less efficient than protecting the insects that already do the job for free."',
            "那样会极其昂贵，而且远不如保护已经免费干这活的昆虫有效。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-when-ice-covered-the-world",
      title: ["When ice covered the world", "冰雪覆盖世界的时候"],
      body: `About twenty thousand years ago, the world looked very different. Huge sheets of ice, in places more than three kilometres thick, covered most of Canada, northern Europe and parts of Asia. So much water was locked up in ice that the sea was about one hundred and twenty metres lower than today. People could walk from Asia to North America across what is now the Bering Strait. This period is known as the Last Glacial Maximum, the coldest point of the most recent ice age.

Over the past two and a half million years, the Earth has gone through dozens of cycles of ice ages, called glacials, separated by warmer periods, called interglacials. We live in an interglacial that began about eleven thousand seven hundred years ago.

What causes these cycles? In the early twentieth century, the Serbian scientist Milutin Milanković calculated that regular changes in the orbit of the Earth around the sun affect how much sunlight reaches different parts of the planet in different seasons. The shape of the orbit changes slowly, the tilt of the Earth changes, and the direction of its axis moves in a slow circle. These changes repeat over many thousands of years. When summers in the far north become cooler, some of the winter snow does not melt, and ice sheets can grow. Scientists confirmed this theory in 1976 by studying layers of mud from the bottom of the ocean.

But the changes in sunlight alone are too small to explain the huge differences between ice ages and warm periods. They are strengthened by feedbacks. Ice reflects sunlight back into space, so more ice makes the planet colder. Colder oceans absorb more carbon dioxide from the air, reducing the greenhouse effect. Air trapped in bubbles in the ice of Antarctica shows that, through the ice ages, carbon dioxide and temperature rose and fell together.

These natural cycles help scientists understand the climate today. The difference between the coldest point of the last ice age and the period before industry was about five or six degrees Celsius in global average temperature, yet it changed the planet completely. Today, human activity has raised carbon dioxide to more than four hundred and twenty parts per million, far above anything seen in at least eight hundred thousand years, and much faster than any natural change in the record.

The orbit of the Earth suggests that, without human influence, the next ice age would not begin for many thousands of years. Human emissions have probably delayed it even further. The real question for this century is not a coming ice age, but how much warmer the planet will become.`,
      names: [
        "Canada",
        "Europe",
        "Asia",
        "Britain",
        "North",
        "America",
        "Bering",
        "Strait",
        "Last",
        "Glacial",
        "Maximum",
        "Earth",
        "Serbian",
        "Milutin",
        "Milanković",
        "Antarctica",
        "Celsius",
      ],
      glossed: [
        "sheets",
        "glacials",
        "interglacials",
        "interglacial",
        "cycles",
        "cycle",
        "roughly",
        "orbit",
        "sunlight",
        "seasons",
        "tilt",
        "axis",
        "ocean",
        "oceans",
        "strengthened",
        "feedbacks",
        "reflects",
        "absorb",
        "carbon",
        "dioxide",
        "greenhouse",
        "bubbles",
        "global",
        "emissions",
      ],
      questions: [
        [
          ["Why was the sea lower twenty thousand years ago?", "两万年前海平面为什么更低？"],
          ["So much water was locked up in ice", "大量的水被冻结在冰里"],
          [
            ["The sun was hotter", "太阳更热"],
            ["There was less rain", "降雨更少"],
          ],
          [
            '"So much water was locked up in ice that the sea was about one hundred and twenty metres lower than today."',
            "大量的水被锁在冰里，海平面比今天低约一百二十米。",
          ],
        ],
        [
          ["What did Milanković show causes ice age cycles?", "米兰科维奇发现冰期循环的原因是什么？"],
          ["Regular changes in the orbit of the Earth", "地球轨道的规律性变化"],
          [
            ["Volcanoes", "火山"],
            ["Changes in the size of the moon", "月球大小的变化"],
          ],
          [
            '"Regular changes in the orbit of the Earth around the sun affect how much sunlight reaches different parts of the planet."',
            "地球绕日轨道的规律性变化影响到达地球各地的阳光多少。",
          ],
        ],
        [
          ["How does ice make cooling stronger?", "冰怎样加剧降温？"],
          ["It reflects sunlight back into space", "它把阳光反射回太空"],
          [
            ["It produces carbon dioxide", "它产生二氧化碳"],
            ["It makes the sea rise", "它让海平面上升"],
          ],
          ['"Ice reflects sunlight back into space, so more ice makes the planet colder."', "冰把阳光反射回太空，所以冰越多，降温越多。"],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-cities-that-are-sinking",
      title: ["The cities that are sinking", "正在下沉的城市"],
      body: `When people think about cities threatened by the sea, they usually think of rising sea levels caused by climate change. But in many places, a second problem is just as serious: the land itself is sinking. Some parts of the great cities of the world are going down much faster than the sea is rising.

Jakarta, the capital of Indonesia and home to more than ten million people, is one of the most dramatic examples. Parts of the north of the city have been sinking by as much as twenty-five centimetres a year, and large areas are now below sea level. A long wall has been built along the coast to keep out the sea, and some houses near the shore have been abandoned. The main cause is the pumping of groundwater. Many homes and businesses do not have access to piped water, so they dig wells and pump water from under the ground. As water is removed, the soft soil beneath the city compresses, and the ground sinks.

This process is known as subsidence, and it affects many cities built on soft ground near rivers and coasts, including Bangkok, Manila, Ho Chi Minh City and Mexico City. In Mexico City, which was built on the bed of an ancient lake, some areas have sunk by more than ten metres over the past century. Houses lean, pipes crack and streets become uneven.

Subsidence makes flooding worse. When land sinks, rivers and the sea can flood areas that were once safe, and drainage systems stop working because water cannot flow downhill to the sea. Combined with rising sea levels and heavier rain caused by climate change, the risk to millions of people is growing.

Rising sea levels are hard to stop, but subsidence can be reduced or even stopped. Tokyo provides an encouraging example. In the middle of the twentieth century, parts of the city were sinking rapidly because of groundwater pumping. The government introduced strict limits on pumping and supplied piped water instead, and the sinking almost stopped. Shanghai has used similar methods, and it even puts water back into the ground to restore pressure.

In Jakarta, the government has begun to reduce groundwater pumping and expand piped water, but progress has been slow. In 2019, Indonesia announced that it would move its capital to a new city, Nusantara, on the island of Borneo, in part because of the problems of Jakarta. Moving a capital, however, does not save the millions who will remain. For cities on sinking ground, the best answer is to stop taking too much water from beneath their own feet.`,
      names: [
        "Jakarta",
        "Indonesia",
        "Bangkok",
        "Manila",
        "Ho",
        "Chi",
        "Minh",
        "City",
        "Mexico",
        "Metropolitan",
        "Cathedral",
        "Tokyo",
        "Shanghai",
        "Nusantara",
        "Borneo",
        "Venice",
        "Italy",
      ],
      glossed: [
        "crack",
        "abandoned",
        "pumping",
        "pump",
        "groundwater",
        "piped",
        "wells",
        "soil",
        "compresses",
        "subsidence",
        "ancient",
        "lean",
        "uneven",
        "tilting",
        "flooding",
        "flood",
        "drainage",
        "downhill",
        "rapidly",
        "restore",
        "expand",
        "barriers",
        "lagoon",
        "tides",
        "permanent",
      ],
      questions: [
        [
          ["What is the main cause of sinking in Jakarta?", "雅加达下沉的主要原因是什么？"],
          ["Pumping water from under the ground", "抽取地下水"],
          [
            ["Heavy buildings", "沉重的建筑"],
            ["Earthquakes", "地震"],
          ],
          ['"The main cause is the pumping of groundwater."', "主要原因是抽取地下水。"],
        ],
        [
          ["How did Tokyo stop its sinking?", "东京是怎样阻止下沉的？"],
          ["Strict limits on pumping and piped water instead", "严格限制抽水，改供自来水"],
          [
            ["Building a wall around the city", "在城市周围修墙"],
            ["Moving the capital", "迁都"],
          ],
          [
            '"The government introduced strict limits on pumping and supplied piped water instead, and the sinking almost stopped."',
            "政府严格限制抽水并改为供应自来水，下沉几乎停止了。",
          ],
        ],
        [
          ["Why does subsidence make flooding worse?", "地面沉降为什么会加重洪水？"],
          ["Water cannot flow downhill to the sea", "水无法顺势流入大海"],
          [
            ["It makes the rain heavier", "它让雨下得更大"],
            ["It brings the sea further away", "它让海离得更远"],
          ],
          ['"Drainage systems stop working because water cannot flow downhill to the sea."', "排水系统失灵，因为水无法向低处流入大海。"],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-great-rainforest",
      title: ["The great rainforest", "伟大的雨林"],
      body: `The Amazon rainforest covers more than five million square kilometres, mainly in Brazil but also in eight other countries. It is the largest tropical rainforest on Earth and home to perhaps one in ten of all known species of plants and animals. Millions of people live in the region, including hundreds of indigenous groups. The forest also plays a vital role in the climate of the whole planet.

The trees of the Amazon store huge amounts of carbon, taken from the air as carbon dioxide while they grow. When forest is cleared or burned, that carbon returns to the atmosphere, adding to global warming. The forest also produces much of its own rain. Trees draw water from the soil and release it into the air through their leaves. This moisture forms clouds that carry rain further inland and even to farming regions in the south of Brazil and neighbouring countries. Scientists sometimes call these moving streams of moisture "flying rivers".

Since about 1970, a large part of the Amazon has been cut down, mainly to create pasture for cattle and fields for crops such as soya, but also for roads, mining and logging. Roughly a fifth of the Brazilian Amazon has been lost.

Scientists have warned of a possible "tipping point". If too much forest is lost, the region may produce too little rain to support rainforest, and large parts could gradually turn into dry grassland, releasing enormous amounts of carbon. Some researchers estimate that this could happen if a fifth to a quarter of the forest is destroyed.

But there is hope. Between 2004 and 2012, Brazil reduced deforestation in its part of the Amazon by around eighty percent. It used satellite monitoring to detect clearing quickly, increased law enforcement, created protected areas and recognised the land rights of indigenous groups, whose territories have some of the lowest rates of deforestation. Deforestation later rose again as policies changed, then fell once more after 2023, showing how much depends on political decisions.

Protecting the Amazon also depends on the people who live there. Many are poor, and clearing land can seem like the only way to earn a living. Programmes that help communities earn money from the standing forest, through products such as nuts and fruits, sustainable fishing or payments for protecting trees, aim to make the forest worth more alive than dead.

What happens to the Amazon in the coming decades will matter not only to Brazil and its neighbours, but to the climate of the whole world.`,
      names: ["Amazon", "Brazil", "Earth", "Brazilian"],
      glossed: [
        "rainforest",
        "tropical",
        "species",
        "indigenous",
        "vital",
        "carbon",
        "dioxide",
        "atmosphere",
        "global",
        "soil",
        "moisture",
        "inland",
        "farming",
        "neighbouring",
        "streams",
        "pasture",
        "cattle",
        "soya",
        "mining",
        "logging",
        "roughly",
        "clearing",
        "cleared",
        "tipping",
        "grassland",
        "threshold",
        "absorb",
        "deforestation",
        "satellite",
        "monitoring",
        "detect",
        "enforcement",
        "territories",
        "purchase",
        "programmes",
        "sustainable",
        "fishing",
        "payments",
      ],
      questions: [
        [
          ['What are "flying rivers"?', '什么是"飞行的河流"？'],
          ["Moving streams of moisture from the forest that carry rain", "森林散发的水汽流，能带来降雨"],
          [
            ["Rivers that flood every year", "每年泛滥的河流"],
            ["Birds that follow rivers", "沿着河流飞行的鸟"],
          ],
          [
            "\"This moisture forms clouds that carry rain further inland ... Scientists sometimes call these moving streams of moisture 'flying rivers'.\"",
            '这些水汽形成云，把雨带到更远的内陆，科学家有时称之为"飞行的河流"。',
          ],
        ],
        [
          ['What is the "tipping point" that scientists fear?', '科学家担心的"临界点"是什么？'],
          ["Parts of the forest turning into dry grassland", "部分森林变成干燥的草原"],
          [
            ["The trees growing too tall", "树长得太高"],
            ["Too much rain falling", "降雨太多"],
          ],
          [
            '"Large parts could gradually turn into dry grassland, releasing enormous amounts of carbon."',
            "大片地区可能逐渐变成干燥的草原，释放大量碳。",
          ],
        ],
        [
          ["How did Brazil reduce deforestation between 2004 and 2012?", "2004 年至 2012 年巴西怎样减少了森林砍伐？"],
          ["Satellite monitoring, enforcement, protected areas and indigenous land rights", "卫星监测、执法、保护区和原住民土地权"],
          [
            ["By cutting more trees", "砍更多的树"],
            ["By moving people into the forest", "让人们搬进森林"],
          ],
          [
            '"It used satellite monitoring to detect clearing quickly, increased law enforcement, created protected areas and recognised the land rights of indigenous groups."',
            "它用卫星监测迅速发现砍伐，加强执法，设立保护区，并承认原住民的土地权。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-dust-bowl",
      title: ["The Dust Bowl", "尘暴区"],
      body: `On Sunday the fourteenth of April 1935, a huge black cloud rolled across the southern Great Plains of the United States. It was not rain but dust, millions of tons of it, blown from dry fields. The cloud turned day into night, and people caught outside could not see their own hands. The day became known as Black Sunday. It was one of the worst storms of the Dust Bowl, an environmental disaster that went on for most of a decade.

The Great Plains are a vast area of grassland in the middle of North America. For thousands of years, deep rooted grasses held the soil in place, even during droughts and strong winds. In the late nineteenth and early twentieth centuries, farmers moved into the region, encouraged by the government, which offered land cheaply. High wheat prices during the First World War and new machines such as tractors made it possible to plough huge areas. Millions of acres of grass were turned into wheat fields.

Then, in the early part of the following decade, wheat prices fell, and a severe drought began. Crops failed, and the bare, ploughed soil had nothing to hold it. Strong winds lifted the dry topsoil into great clouds called "black blizzards". Some storms carried dust as far as Washington and New York. Dust got into homes, food and lungs.

The disaster came at the same time as the Great Depression, and many farm families lost everything. Around two and a half million people left the Plains states. Many travelled west to California, hoping to find work picking fruit, where they were often treated badly. Their story was told in the novel "The Grapes of Wrath" by John Steinbeck and in famous pictures such as "Migrant Mother" by Dorothea Lange.

The government responded. In 1935, it created the Soil Conservation Service, led by Hugh Hammond Bennett, who had long warned about soil erosion. The service taught farmers new methods: ploughing along the curves of the land, rotating crops, leaving some fields covered with grass and planting lines of trees to break the wind. Under a programme called the Shelterbelt Project, more than two hundred million trees were planted across the Plains. When the rains returned at the end of the decade, the land began to recover.

The Dust Bowl was caused by a combination of natural drought and human decisions about how to use the land. Scientists warn that climate change could make droughts in some regions longer and more severe. The lessons of the Dust Bowl, about protecting soil and respecting the limits of the land, remain important for farmers around the world today.`,
      names: [
        "Sunday",
        "April",
        "Great",
        "Plains",
        "United",
        "States",
        "Black",
        "Dust",
        "Bowl",
        "North",
        "America",
        "First",
        "World",
        "War",
        "Washington",
        "New",
        "York",
        "Atlantic",
        "Depression",
        "California",
        "John",
        "Steinbeck",
        "Grapes",
        "Wrath",
        "Dorothea",
        "Lange",
        "Migrant",
        "Mother",
        "Soil",
        "Conservation",
        "Service",
        "Hugh",
        "Hammond",
        "Bennett",
        "Shelterbelt",
        "Project",
      ],
      glossed: [
        "dust",
        "tons",
        "environmental",
        "disaster",
        "decade",
        "vast",
        "grassland",
        "rooted",
        "grasses",
        "soil",
        "droughts",
        "drought",
        "cheaply",
        "wheat",
        "tractors",
        "plough",
        "ploughed",
        "ploughing",
        "acres",
        "severe",
        "bare",
        "topsoil",
        "blizzards",
        "lungs",
        "pneumonia",
        "novel",
        "erosion",
        "curves",
        "rotating",
        "programme",
        "combination",
      ],
      questions: [
        [
          ["What happened on Black Sunday?", "黑色星期天发生了什么？"],
          ["A huge cloud of dust turned day into night", "一大片沙尘云把白天变成了黑夜"],
          [
            ["A great flood covered the fields", "一场大洪水淹没了田地"],
            ["Wheat prices rose", "小麦价格上涨"],
          ],
          ['"It was not rain but dust ... The cloud turned day into night."', "那不是雨而是沙尘，那片云把白天变成了黑夜。"],
        ],
        [
          ["Why could the wind lift the soil so easily?", "风为什么能轻易卷起土壤？"],
          ["The grass had been ploughed up and the soil was bare", "草被翻掉了，土壤裸露在外"],
          [
            ["The soil was too wet", "土壤太湿了"],
            ["There were too many trees", "树太多了"],
          ],
          ['"Crops failed, and the bare, ploughed soil had nothing to hold it."', "庄稼歉收，翻耕过的裸露土壤没有东西固定。"],
        ],
        [
          ["What did the Soil Conservation Service teach farmers?", "土壤保持局教农民什么？"],
          ["New methods such as rotating crops and planting trees", "轮作、植树等新方法"],
          [
            ["To plough more land", "开垦更多土地"],
            ["To move to California", "搬到加利福尼亚"],
          ],
          [
            '"The service taught farmers new methods: ploughing along the curves of the land, rotating crops ... and planting lines of trees to break the wind."',
            "土壤保持局教农民新方法：沿地形曲线耕地、轮作庄稼，并种成排的树来挡风。",
          ],
        ],
      ],
    }),
    passage({
      id: "b2-climate-the-year-without-a-summer",
      title: ["The year without a summer", "没有夏天的一年"],
      body: `In June 1816, snow fell in New England in the north east of the United States. In July and August, frosts killed crops across the region. In Europe, it rained almost without stopping, and harvests failed in many countries. In China, unusually cold weather and floods destroyed rice crops in the south west. The year 1816 became known as "the year without a summer". At the time, nobody knew why it had happened.

The cause lay thousands of kilometres away, in what is now Indonesia. In April 1815, Mount Tambora, a volcano on the island of Sumbawa, erupted in the largest eruption in recorded history. The explosion was heard more than a thousand kilometres away. It killed around ten thousand people directly, and many tens of thousands more died later on the island and nearby from hunger and disease, as ash destroyed crops and poisoned water.

The eruption threw huge amounts of ash and gas high into the atmosphere. Among the gases was sulphur dioxide, which turned into tiny droplets in the upper atmosphere. These droplets spread around the world and reflected part of the light from the sun back into space, and the surface of the Earth became cooler. Scientists estimate that average global temperatures fell by around half a degree to one degree in the following year. That may not sound like much, but it was enough to shorten growing seasons and ruin harvests.

The results were severe. In Europe, which was still recovering from the Napoleonic Wars, food prices rose sharply. There were food riots in Britain and France, and famine in parts of Ireland, Switzerland and Germany. Many people left New England to settle further west in the United States, and many Europeans emigrated to America. Diseases spread among hungry populations.

The cold, dark summer also had cultural effects. At a villa near Lake Geneva, a group of English writers were kept inside by the constant rain. To pass the time, they challenged each other to write ghost stories. One of them, Mary Shelley, began writing "Frankenstein", one of the first works of science fiction.

The story of Tambora shows how closely connected the climate of the whole planet is. A single event on one island affected the weather and the lives of people on several continents. Scientists study such eruptions to understand how particles in the atmosphere affect climate, and some have even suggested deliberately releasing similar particles to cool the planet, an idea that remains highly controversial.`,
      names: [
        "June",
        "New",
        "England",
        "United",
        "States",
        "July",
        "August",
        "Europe",
        "China",
        "Indonesia",
        "April",
        "Mount",
        "Tambora",
        "Sumbawa",
        "Earth",
        "Napoleonic",
        "Wars",
        "Britain",
        "France",
        "Ireland",
        "Switzerland",
        "Germany",
        "Europeans",
        "America",
        "Lake",
        "Geneva",
        "English",
        "Mary",
        "Shelley",
        "Frankenstein",
        "German",
        "Karl",
        "Drais",
        "J",
        "M",
        "W",
        "Turner",
      ],
      glossed: [
        "frosts",
        "harvests",
        "unusually",
        "volcano",
        "erupted",
        "eruption",
        "eruptions",
        "explosion",
        "directly",
        "ash",
        "poisoned",
        "atmosphere",
        "sulphur",
        "dioxide",
        "droplets",
        "reflected",
        "surface",
        "global",
        "degree",
        "shorten",
        "seasons",
        "severe",
        "sharply",
        "riots",
        "famine",
        "emigrated",
        "populations",
        "cultural",
        "villa",
        "constant",
        "ghost",
        "fiction",
        "historians",
        "shortage",
        "colourful",
        "sunsets",
        "closely",
        "continents",
        "particles",
        "deliberately",
        "highly",
        "controversial",
        "tens",
      ],
      questions: [
        [
          ["What caused the year without a summer?", "是什么造成了没有夏天的一年？"],
          ["The eruption of Mount Tambora", "坦博拉火山的喷发"],
          [
            ["A war in Europe", "欧洲的一场战争"],
            ["Too much rain in China", "中国降雨太多"],
          ],
          [
            '"In April 1815, Mount Tambora ... erupted in the largest eruption in recorded history."',
            "1815 年 4 月，坦博拉火山发生了有记录以来最大的一次喷发。",
          ],
        ],
        [
          ["How did the eruption cool the Earth?", "火山喷发是怎样让地球变冷的？"],
          ["Tiny droplets reflected part of the light from the sun back into space", "细小的液滴把部分阳光反射回太空"],
          [
            ["The ash covered the oceans", "火山灰覆盖了海洋"],
            ["The explosion blew away the clouds", "爆炸吹散了云"],
          ],
          [
            '"These droplets spread around the world and reflected part of the sunlight back into space."',
            "这些液滴扩散到全世界，把部分阳光反射回太空。",
          ],
        ],
        [
          ["What did Mary Shelley begin writing that summer?", "那个夏天玛丽·雪莱开始写什么？"],
          ["Frankenstein", "《弗兰肯斯坦》"],
          [
            ["A book about volcanoes", "一本关于火山的书"],
            ["A history of the war", "一部战争史"],
          ],
          [
            "\"One of them, Mary Shelley, began writing 'Frankenstein', one of the first works of science fiction.\"",
            "其中一位玛丽·雪莱开始写《弗兰肯斯坦》，这是最早的科幻作品之一。",
          ],
        ],
      ],
    }),
  ],
};
