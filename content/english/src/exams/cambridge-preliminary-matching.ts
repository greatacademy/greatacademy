// Cambridge B1 Preliminary Reading Part 2: five people who each want something, and eight short texts, A to H; the
// learner finds the one text that suits each person. Here each set has five people and eight texts, and every item is
// one person. Several texts suit part of what a person wants; only one suits all of it. Every text is written for this
// course.

import { type TopicDef, t } from "@ga/content";
import { point } from "@ga/subject-english";
import { examTopic, interleave, type LabelledItem, labelGenerator } from "./kit.ts";

/** Person is what one person wants, the index of the text that suits them, and why. */
type Person = readonly [wants: string, text: number, en: string, zh: string];

/** PeopleSet is what the texts are, eight texts and five people. */
interface PeopleSet {
  readonly subject: string;
  readonly texts: readonly [string, string, string, string, string, string, string, string];
  readonly people: readonly [Person, Person, Person, Person, Person];
}

const letters = ["A", "B", "C", "D", "E", "F", "G", "H"] as const;

const places: readonly PeopleSet[] = [
  {
    subject: "Five teenagers want to do a course in the summer holidays. Here are eight courses.",
    texts: [
      "**Photography Week** Five mornings taking photos around the city with a professional photographer. Bring your own camera. Ages 14 to 18.",
      "**Young Cooks** Two weeks of afternoon classes where you learn to make simple, healthy meals for the whole family. All food is provided. Ages 12 to 16.",
      "**Drama Camp** A week of full days. No experience needed. On the last evening, you perform a play for your families and friends.",
      "**Coding Club** Four Saturday mornings. Learn to build a simple computer game you can play at home. Laptops provided.",
      "**Wildlife Explorers** Three days and two nights camping in the forest, watching birds and animals. Tents and sleeping bags provided.",
      "**Film-Making** Two weeks of afternoons writing and filming a short film in groups. Films are shown to the other students on the last day.",
      "**Guitar for Beginners** Five evenings in small groups of four. Guitars are provided, so you don't need your own.",
      "**Street Art** Paint a large wall in the town centre with a local artist over five days. Wear old clothes!",
    ],
    people: [
      [
        "**Maya** is 14. She has never acted, but she'd love to be on a stage, and she wants her parents to come and watch what she has done.",
        2,
        "Drama Camp needs no experience and ends with a play for families. Film-Making is shown only to other students.",
        "戏剧营不需要经验，最后还会为家人演出。电影制作只放给其他学生看。",
      ],
      [
        "**Leo** is 16 and has his own camera. He wants to get better at taking pictures, but he works every afternoon.",
        0,
        "Photography Week is in the mornings and asks you to bring a camera. Film-Making is in the afternoons, when Leo works.",
        "摄影周在上午，需要自带相机。电影制作在下午，而利奥下午要工作。",
      ],
      [
        "**Sara** is 13 and loves animals. She wants to spend a few nights sleeping outside, but she has no camping things.",
        4,
        "Wildlife Explorers has two nights in tents, which are provided, and is about birds and animals.",
        "野生动物探险有两晚露营，提供帐篷，内容是观察鸟类和动物。",
      ],
      [
        "**Tom** is 15 and is only free at weekends. He wants to make something he can play with later, but he hasn't got a computer.",
        3,
        "Coding Club is on Saturdays, provides laptops and teaches you to build a game.",
        "编程俱乐部在星期六，提供笔记本电脑，教你制作游戏。",
      ],
      [
        "**Nina** is 12. She wants to learn something useful that she can do for her family at home, and she can't bring anything special.",
        1,
        "Young Cooks teaches meals for the whole family, provides the food and takes 12-year-olds. Guitar for Beginners provides guitars but is not something for the family.",
        "少年厨师课教做全家人吃的饭菜，提供食材，也收 12 岁的孩子。吉他入门课虽然提供吉他，但不是为家人做的事。",
      ],
    ],
  },
  {
    subject: "Five people are looking for somewhere to stay on holiday. Here are eight places.",
    texts: [
      "**Sea View Hotel** Large rooms with balconies over the beach. Swimming pool, restaurant and children's club. Busy in summer.",
      "**Hill Farm Cottage** A quiet cottage on a working farm, two miles from the nearest village. Sleeps four. Guests can help feed the animals.",
      "**City Hostel** Cheap beds in shared rooms, right in the city centre. Free walking tours every morning. Kitchen for guests.",
      "**Lakeside Cabins** Wooden cabins by the lake, each with its own boat. Shops and restaurants are a short drive away.",
      "**The Old Mill** A small hotel in a historic building in the old town. All rooms are on the ground floor, and there are no steps anywhere.",
      "**Mountain Lodge** Rooms for walkers, with maps and packed lunches. The lodge is at the start of three famous paths.",
      "**Garden Apartments** Apartments with kitchens, ten minutes by bus from the centre. Weekly prices are lower.",
      "**Riverside Camping** Space for tents and campervans. Showers, a small shop and bikes to rent. Dogs welcome.",
    ],
    people: [
      [
        "**Mr and Mrs Hill** want a peaceful week away from towns. Their grandchildren are coming, and they'd love the children to see animals close up.",
        1,
        "Hill Farm Cottage is quiet, far from the village and lets guests feed the animals. Sea View Hotel has a children's club but is busy.",
        "山丘农场小屋很安静，离村子远，客人还可以喂动物。海景酒店有儿童俱乐部，但很热闹。",
      ],
      [
        "**Carlos** is a student with little money. He wants to be in the middle of the city and meet other travellers.",
        2,
        "City Hostel is cheap, in the centre and has shared rooms and tours where travellers meet. Garden Apartments are outside the centre.",
        "城市青年旅舍便宜，在市中心，有合住的房间和步行游览，容易认识其他旅行者。花园公寓不在市中心。",
      ],
      [
        "**Helen** uses a wheelchair. She wants to stay somewhere with character, close to the old buildings and museums.",
        4,
        "The Old Mill is a historic building in the old town, with no steps anywhere.",
        "老磨坊是老城区里的历史建筑，而且全程没有台阶。",
      ],
      [
        "**The Brown family** are going for two weeks and want to cook their own meals to save money. They don't have a car.",
        6,
        "Garden Apartments have kitchens, cheaper weekly prices and a bus to the centre. Lakeside Cabins need a car to reach shops.",
        "花园公寓有厨房，按周住更便宜，有公交车去市中心。湖畔小屋要开车才能去商店。",
      ],
      [
        "**Ana and Joe** want to spend their days out in the hills on foot, and don't want to carry much food with them.",
        5,
        "Mountain Lodge is at the start of walking paths and gives packed lunches.",
        "山间小屋就在步道起点，还提供打包午餐。",
      ],
    ],
  },
  {
    subject: "Five people want to eat out. Here are eight places to eat.",
    texts: [
      "**Pasta Plus** Fresh pasta made every day. Large portions at low prices. No bookings; you may have to wait at busy times.",
      "**The Green Leaf** Vegetarian dishes made with vegetables from our own garden. Quiet, with tables by the window. Closed on Mondays.",
      "**Burger Barn** Burgers, chips and milkshakes. Play area for under-tens and a free toy with every children's meal.",
      "**Sushi Bar** Watch the chefs prepare fish dishes in front of you. Small and popular, so book a week ahead.",
      "**Café Sunrise** Breakfasts served from 6 a.m. until midday. Fast free wi-fi and plenty of sockets for laptops.",
      "**The Spice House** Indian dishes from mild to very hot. Cooking lessons on Sunday afternoons, followed by a meal.",
      "**River Restaurant** Fine dining with a view of the river. Smart clothes, please. Ideal for special occasions.",
      "**Late Night Noodles** Open until 2 a.m. every day. Takeaway or eat in. Ten minutes from the train station.",
    ],
    people: [
      [
        "**Priya** wants to take her parents somewhere elegant for their wedding anniversary, where they can enjoy a beautiful view.",
        6,
        "River Restaurant is for special occasions, with fine dining and a view of the river.",
        "河畔餐厅是为特别场合准备的高档餐厅，可以看到河景。",
      ],
      [
        "**Sam** works on his laptop in cafés. He wants somewhere to have an early breakfast and get some work done.",
        4,
        "Café Sunrise serves breakfast from 6 a.m. and has wi-fi and sockets for laptops.",
        "日出咖啡馆早上 6 点供应早餐，有无线网络和笔记本电脑插座。",
      ],
      [
        "**Lucy** doesn't eat meat or fish. She's meeting an old friend on a Saturday and wants a calm place where they can talk.",
        1,
        "The Green Leaf is vegetarian and quiet, and it is closed only on Mondays.",
        "绿叶餐厅是素食餐厅，环境安静，只在星期一休息。",
      ],
      [
        "**Mark** gets home late from work and often arrives at the station after midnight, hungry.",
        7,
        "Late Night Noodles is open until 2 a.m. and is near the station.",
        "深夜面馆营业到凌晨 2 点，离车站很近。",
      ],
      [
        "**Ravi** loves hot food and would like to learn to make some of it himself at the weekend.",
        5,
        "The Spice House has very hot dishes and Sunday cooking lessons.",
        "香料屋有很辣的菜，星期天还有烹饪课。",
      ],
    ],
  },
  {
    subject: "Five people want a day out. Here are eight places to visit.",
    texts: [
      "**Castle Park** A ruined castle with a long history. Guided tours every hour. The café serves lunch, and the gardens are good for picnics.",
      "**Science World** Hands-on experiments for all ages. Shows in the planetarium every afternoon. Free for under-fives.",
      "**Sea Life Centre** See sharks, turtles and thousands of fish. Feeding times are at 11 and 3. Mostly indoors.",
      "**Adventure Forest** Climb, swing and ride zip wires high in the trees. Minimum height 1.4 metres. Book online.",
      "**Art Gallery** Paintings from five hundred years. Free entry. Drawing classes for adults on Thursday evenings.",
      "**Steam Railway** A one-hour trip through the hills on a 100-year-old train. Runs at weekends only.",
      "**City Farm** Meet goats, pigs and rabbits. Children can help to feed the animals. Free entry, open every day.",
      "**Water Park** Indoor pools with slides and waves, open all year. Warm water even in winter.",
    ],
    people: [
      [
        "**The Chens** have a three-year-old and a five-year-old. They don't want to spend much money, and the children love animals.",
        6,
        "City Farm is free and lets children feed the animals. The Sea Life Centre has animals but is not free.",
        "城市农场免费，孩子们可以喂动物。海洋生物馆虽然有动物，但不免费。",
      ],
      [
        "**Oliver** is 15 and loves exciting activities. He's tall for his age and wants something that gets his heart racing.",
        3,
        "Adventure Forest has climbing and zip wires and needs visitors to be at least 1.4 metres tall.",
        "冒险森林有攀爬和高空滑索，要求游客身高至少 1.4 米。",
      ],
      [
        "**Grace** wants to go out on a Tuesday in January. It will be cold, but she wants to go swimming with her children.",
        7,
        "The Water Park is indoors, open all year and has warm water in winter. The Steam Railway runs only at weekends.",
        "水上乐园在室内，全年开放，冬天水也是暖的。蒸汽火车只在周末运行。",
      ],
      [
        "**Mr Davies** is interested in history and wants someone to explain what he sees. He'd like to eat outside in the sun.",
        0,
        "Castle Park has a long history, guided tours and gardens for picnics.",
        "城堡公园历史悠久，有导游讲解，花园适合野餐。",
      ],
      [
        "**Tina** works during the day. She'd like to learn to draw, and she doesn't want to pay to look at pictures.",
        4,
        "The Art Gallery is free and has drawing classes for adults on Thursday evenings.",
        "美术馆免费参观，星期四晚上有成人绘画课。",
      ],
    ],
  },
];

const things: readonly PeopleSet[] = [
  {
    subject: "Five people want a book to read. Here are eight books.",
    texts: [
      "**The Last Lighthouse** A mystery set on a lonely island. Short chapters and an ending you won't guess. Part of a series of six.",
      "**Kitchen Science** Fun experiments you can do at home with things from the kitchen. Lots of pictures. For readers aged 8 to 12.",
      "**Running Free** The true story of an athlete who came back after a terrible injury to win a gold medal.",
      "**Planet Ocean** Beautiful photos and short texts about life under the sea. Written by a famous diver.",
      "**Easy Spanish Stories** Ten short stories for learners of Spanish, with the hard words explained on each page.",
      "**The Dragon's Gate** A long adventure story about a girl who travels to a magical world. Over 600 pages.",
      "**Money Matters** A practical guide for teenagers on saving, spending and getting a first job.",
      "**Funny Poems for Busy People** One-page poems that will make you laugh. Perfect for reading on the bus.",
    ],
    people: [
      [
        "**Kate** is 17 and wants to start earning and managing her own money. She likes books that give clear advice.",
        6,
        "Money Matters is a practical guide for teenagers about money and a first job.",
        "《理财那些事》是给青少年的实用指南，讲钱和第一份工作。",
      ],
      [
        "**Daniel** has a long train journey every day. He likes stories with surprises, and if he enjoys a book, he wants to read more by the same writer.",
        0,
        "The Last Lighthouse is a mystery with a surprising ending and is part of a series.",
        "《最后的灯塔》是悬疑小说，结局出人意料，而且是系列中的一本。",
      ],
      [
        "**Ben** is ten and loves doing science projects. He wants something he can try for himself without special equipment.",
        1,
        "Kitchen Science has experiments with kitchen things, for readers aged 8 to 12.",
        "《厨房里的科学》用厨房里的东西做实验，适合 8 到 12 岁的读者。",
      ],
      [
        "**Lin** has been learning a new language for a year. She wants to read in it but needs help with difficult vocabulary.",
        4,
        "Easy Spanish Stories explains hard words on each page for learners.",
        "《西班牙语简易故事》在每页都解释难词，适合学习者。",
      ],
      [
        "**Paul** has broken his leg playing football. He wants to read about a real person who did not give up.",
        2,
        "Running Free is the true story of an athlete who came back after an injury.",
        "《自由奔跑》讲的是一位运动员伤后复出的真实故事。",
      ],
    ],
  },
  {
    subject: "Five people want to watch something this weekend. Here are eight films and programmes.",
    texts: [
      "**Deep Blue** A documentary about whales, filmed over three years. Amazing pictures, and the music is wonderful.",
      "**Laugh Out Loud** A comedy show where four comedians tell stories about family life. Not suitable for young children.",
      "**The Big Bake** Amateur cooks compete to make the best cake. One person leaves each week. Recipes on the website.",
      "**Space Race** A film based on the true story of the first women who worked on space programmes. Long, but exciting.",
      "**Tiny Town** A cartoon for children under seven, with songs and short stories about friendship.",
      "**Match of the Week** The best goals and moments from this week's football, with interviews with players.",
      "**Run!** An action film with car chases across three countries. The sequel comes out next year.",
      "**Garden Life** A programme with practical tips for growing your own vegetables, even on a small balcony.",
    ],
    people: [
      [
        "**Emma** loves cooking and enjoys programmes where people try to win. She'd like to make what she sees.",
        2,
        "The Big Bake is a cooking competition with recipes on the website.",
        "《烘焙大赛》是烹饪比赛节目，网站上有菜谱。",
      ],
      [
        "**Mr Ali** lives in a flat without a garden. He wants to start growing some of his own food.",
        7,
        "Garden Life gives tips for growing vegetables, even on a balcony.",
        "《园艺生活》介绍种菜的窍门，在阳台上也能种。",
      ],
      [
        "**Jo** wants to watch something with her four-year-old son. He gets bored with long stories.",
        4,
        "Tiny Town is a cartoon for children under seven, with short stories. Laugh Out Loud is not for young children.",
        "《小小镇》是给七岁以下孩子看的动画片，故事都很短。《开怀大笑》不适合小孩子。",
      ],
      [
        "**Sophie** is interested in science and history, and she likes films about real people who changed things.",
        3,
        "Space Race is based on a true story of women in space programmes.",
        "《太空竞赛》根据参与太空项目的女性的真实故事改编。",
      ],
      [
        "**Harry** loves the sea and nature. He wants to see real animals, not a story.",
        0,
        "Deep Blue is a documentary about whales.",
        "《深蓝》是一部关于鲸鱼的纪录片。",
      ],
    ],
  },
  {
    subject: "Five people want to buy a magazine. Here are eight magazines.",
    texts: [
      "**Wheels** News about new cars and motorbikes, with tests of the latest models. Monthly.",
      "**Young Writer** Stories and poems sent in by readers aged 11 to 16. The best one each month wins a prize.",
      "**Healthy You** Easy exercises, healthy recipes and advice from doctors. A free yoga video with every issue.",
      "**Game On** Reviews of the newest computer games, with tips to get to the next level.",
      "**Trek** Real stories from travellers who have crossed deserts and mountains, with maps and photos.",
      "**Home Style** Ideas for decorating your home on a small budget. Step-by-step projects.",
      "**Star Watch** All the news about film and TV stars, with interviews and photos from the red carpet.",
      "**Green Planet** Articles about protecting the environment and what young people are doing to help.",
    ],
    people: [
      [
        "**Mia** is 13 and writes stories in her free time. She'd like other people to read them.",
        1,
        "Young Writer prints stories by readers aged 11 to 16 and gives prizes.",
        "《少年作家》刊登 11 到 16 岁读者的故事，还设奖。",
      ],
      [
        "**Tom** has just moved into his first flat. He hasn't got much money, but he wants to make it look nice.",
        5,
        "Home Style has ideas for decorating on a small budget.",
        "《家居风格》提供花钱少的装修创意。",
      ],
      [
        "**Ella** wants to get fitter at home and eat better. She'd like to follow some exercises on screen.",
        2,
        "Healthy You has exercises, recipes and a free yoga video.",
        "《健康的你》有健身动作、健康食谱，还送瑜伽视频。",
      ],
      [
        "**Raj** cares about nature and wants ideas for things he and his friends can do to help.",
        7,
        "Green Planet is about protecting the environment and what young people do to help.",
        "《绿色星球》讲保护环境以及年轻人能做些什么。",
      ],
      [
        "**Nick** is planning a long walking trip and enjoys reading about other people's journeys in wild places.",
        4,
        "Trek has real stories of travellers crossing deserts and mountains.",
        "《远行》刊登旅行者穿越沙漠和高山的真实故事。",
      ],
    ],
  },
  {
    subject: "Five people want to download an app. Here are eight apps.",
    texts: [
      "**WordADay** Learn one new English word every day, with an example and a short quiz. Free.",
      "**StepCount** Counts your steps and shows how far you walk each week. Works without the internet.",
      "**ChefMate** Type in what's in your fridge, and the app suggests recipes you can make.",
      "**BirdSong** Record a bird singing, and the app tells you which bird it is.",
      "**MoneyBox** Plan what you spend each month and save for something special. Shows charts of your spending.",
      "**CityGuide** Maps, bus times and opening hours for 200 cities. Download the maps before you travel.",
      "**SleepWell** Quiet music and stories to help you fall asleep. Turns off by itself.",
      "**StudyTimer** Helps you plan your homework and reminds you to take short breaks.",
    ],
    people: [
      [
        "**Alice** often has food left over and hates throwing it away. She wants ideas for using it.",
        2,
        "ChefMate suggests recipes from what is in your fridge.",
        "“厨师伙伴”会根据冰箱里的东西推荐菜谱。",
      ],
      [
        "**George** is visiting several countries and won't always have internet on his phone. He wants to find his way around.",
        5,
        "CityGuide has maps you can download before you travel. StepCount works offline but does not help you find your way.",
        "“城市指南”的地图可以在出发前下载。“计步器”虽然不用联网，但不能帮你认路。",
      ],
      [
        "**Laura** walks in the woods every weekend and wants to know the names of the birds she hears.",
        3,
        "BirdSong recognises birds from their songs.",
        "“鸟鸣”能根据鸟的叫声认出是什么鸟。",
      ],
      [
        "**Sam** has exams soon. He finds it hard to organise his time and often works for hours without stopping.",
        7,
        "StudyTimer plans homework and reminds you to take breaks.",
        "“学习计时器”帮你安排作业，并提醒你休息。",
      ],
      [
        "**Ruby** wants to buy a new bike next year and needs to see where her money goes each month.",
        4,
        "MoneyBox plans monthly spending, helps you save and shows charts.",
        "“存钱盒”帮你规划每月开支、存钱，还有开支图表。",
      ],
    ],
  },
];

/** shownSet shows a set's eight texts. */
const shownSet = (s: PeopleSet) => `*${s.subject}*\n\n${s.texts.map((text, i) => `**${letters[i]}** ${text}`).join("\n\n")}`;

function items(sets: readonly PeopleSet[]): readonly LabelledItem[] {
  return interleave(
    sets.map((s) =>
      s.people.map(([wants, text, en, zh]) => ({
        shown: `${shownSet(s)}\n\n${wants}`,
        right: text,
        whyNot: (label: number) =>
          t(
            `Text **${letters[label]}** does not suit everything this person wants. Check each of their needs against it: there is usually one it does not meet.`,
            `短文 **${letters[label]}** 不能满足这个人的全部要求。把他们的每一项需求都和它对照一下：通常有一项不符合。`,
          ),
        solution: t(
          `**${letters[text]}**. ${en}\n\n**Check.** List what the person wants, usually two or three things, and tick each one in the text you chose. Other texts suit one of them but not all.`,
          `**${letters[text]}**。${zh}\n\n**检验。** 列出这个人的要求，通常有两三项，在你选的短文中逐项打勾。其他短文只符合其中一项，不能全部符合。`,
        ),
      })),
    ),
  );
}

const question = t("Which is the best one for this person? Choose A to H.", "哪一个最适合这个人？从 A 到 H 中选择。");

/** petMatching is the Cambridge B1 Preliminary topic of matching people to texts. */
export const petMatching: TopicDef = examTopic({
  id: "pet-matching",
  title: t("Matching People to Texts", "人物与短文匹配"),
  summary: t(
    "Find which of eight short texts suits everything a person wants, as in Part 2 of B1 Preliminary Reading.",
    "按照 B1 Preliminary 阅读第 2 部分的形式，在八篇短文中找出完全符合一个人要求的那一篇。",
  ),
  intro: t(
    "Leo wants to get better at photography, has his own camera and works every afternoon. Two courses are about pictures, but only one is in the mornings. Part 2 of B1 Preliminary describes five people and eight texts, and each person has two or three needs that only one text meets.",
    "利奥想提高摄影水平，有自己的相机，而且每天下午都要上班。有两门课都和拍摄有关，但只有一门在上午。B1 Preliminary 第 2 部分描述五个人和八篇短文，每个人有两三项需求，只有一篇短文全部符合。",
  ),
  strand: "reading",
  prerequisites: ["key-matching"],
  encompasses: [{ topic: "key-matching", weight: 0.3 }],
  xp: 10,
  points: [
    point(
      "pet-matching-places",
      t("Courses, places and days out", "课程、住处和出游"),
      t(
        "Read the person first and underline each thing they want or need: an age, a time, a price, a skill, something they can't do. Then read the texts looking for all of them. A text that fits the subject is not enough: *Film-Making* is creative, but if it is in the afternoons and the person works then, it does not suit them. The person's words and the text's words are usually different: *on foot* and *walkers*, *without spending much* and *free entry*.\n\n> **Watch out.** One text often meets every need but one. Check the last detail, such as the day, the age or what you must bring, before you choose.",
        "先读人物描述，划出他们想要或需要的每一项：年龄、时间、价格、技能、做不到的事。然后带着这些需求读短文。话题相符还不够：*Film-Making* 有创意，但如果在下午而这个人下午上班，就不合适。人物的用词和短文的用词通常不同：*on foot* 和 *walkers*，*without spending much* 和 *free entry*。\n\n> **注意。** 常有一篇短文只差一项不符合。选之前核对最后一个细节，比如日期、年龄或需要自带的东西。",
      ),
      labelGenerator(question, letters, items(places)),
    ),
    point(
      "pet-matching-things",
      t("Books, programmes, magazines and apps", "书、节目、杂志和应用"),
      t(
        "When the texts describe things to read, watch or use, the person's needs are often about who it is for and what they want to do with it: a four-year-old who gets bored with long stories, a learner who needs help with hard words, a traveller with no internet. Match the purpose as well as the subject: two apps may both work offline, but only one helps you find your way.\n\n> **Watch out.** A text that shares a word with the person, such as *science* or *sea*, may still be wrong. Ask whether it does what the person wants, for the person they are.",
        "当短文介绍的是读物、节目或应用时，人物的需求常常是关于“给谁用”和“用来做什么”：容易对长故事厌倦的四岁孩子、需要难词帮助的学习者、没有网络的旅行者。既要匹配话题，也要匹配用途：两个应用可能都能离线使用，但只有一个能帮你认路。\n\n> **注意。** 与人物描述有相同词语（如 *science*、*sea*）的短文仍可能是错的。要问它能否满足这个人、为这个人做到他想做的事。",
      ),
      labelGenerator(question, letters, items(things)),
    ),
  ],
});
