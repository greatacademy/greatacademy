// The reading unit of the A2 theme Cooking: recipes, kitchen stories and food from home.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-cooking",
  "a2-words-ingredients",
  "a2-words-taste",
  "a2-words-quantities",
  "quantifiers-a-few-and-a-little",
  "writing-steps-in-order",
]);

/** readingCooking is the reading unit of the theme Cooking. */
export const readingCooking: ReadingUnitDef = {
  id: "a2-reading-cooking",
  title: t("Cooking", "烹饪"),
  passages: [
    passage({
      id: "a2-cooking-dumplings-for-the-new-year",
      title: ["Dumplings for the New Year", "过年包饺子"],
      body: `In my family we always make dumplings for the Chinese New Year. On the day before the New Year, everyone comes to my grandparents' apartment: my parents, my aunts, my uncles and all my cousins. There are fifteen of us!

In the morning, Grandma mixes meat, onions and a little garlic in a big bowl. She adds a few spoons of oil, a bit of sauce and some salt. Grandpa mixes flour and water and cuts it into hundreds of small pieces.

In the afternoon we all sit around the big table and make the dumplings. The older people work quickly, but the children are slow, and our dumplings are not pretty. The dumplings of my little cousin always break when they boil.

Grandma also hides a piece of candy in one dumpling. The person who finds it will be lucky in the new year.

At twelve o'clock at night we boil the dumplings and eat them. Last year I found the candy! I don't know if I was luckier than the others, but I was very happy.`,
      grammar: ["quantifiers-a-few-and-a-little"],
      questions: [
        [
          ["Where does the family meet before the New Year?", "过年前一家人在哪里聚会？"],
          ["At the grandparents' apartment", "在爷爷奶奶家"],
          [
            ["At a restaurant", "在餐馆"],
            ["At the writer's house", "在作者家"],
          ],
          ['The passage says: "everyone comes to my grandparents\' apartment."', "大家都到爷爷奶奶的公寓里，一共十五个人。"],
        ],
        [
          ["What does Grandma hide in one dumpling?", "奶奶在一个饺子里藏了什么？"],
          ["A piece of candy", "一块糖"],
          [
            ["A lot of garlic", "很多大蒜"],
            ["A coin", "一枚硬币"],
          ],
          [
            'The passage says: "Grandma also hides a piece of candy in one dumpling."',
            "奶奶在一个饺子里藏了一块糖，吃到的人新的一年会有好运。",
          ],
        ],
        [
          ["When do they eat the dumplings?", "他们什么时候吃饺子？"],
          ["At twelve o'clock at night", "夜里十二点"],
          [
            ["In the morning", "早上"],
            ["In the afternoon", "下午"],
          ],
          [
            'The passage says: "At twelve o\'clock at night we boil the dumplings and eat them."',
            "早上准备馅，下午包饺子，夜里十二点煮了吃。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-how-to-make-pancakes",
      title: ["How to Make Pancakes", "怎样做煎饼"],
      body: `Pancakes are small, soft cakes that you cook in a pan. They are easy to make, and they are great for breakfast. This recipe makes about ten pancakes.

You need two cups of flour, two eggs, two cups of milk, a little butter, a bit of salt and a little sugar.

First, put the flour, the sugar and the salt in a bowl. Then add the eggs and a little milk, and mix them well. Next, add the rest of the milk slowly and mix again.

Heat a pan and add a little butter. Pour a small amount of the mix into the pan. Cook it for about a minute. Then turn it over and cook the other side for a minute more.

Finally, put your pancakes on a plate. You can eat them with honey, with lemon and sugar, or with fresh fruit. Be careful: the pan is very hot!`,
      grammar: ["writing-steps-in-order", "imperatives", "quantifiers-a-few-and-a-little"],
      glossed: ["pancakes"],
      questions: [
        [
          ["How many pancakes does this recipe make?", "这个食谱能做多少个煎饼？"],
          ["About ten", "大约十个"],
          [
            ["About two", "大约两个"],
            ["About twenty", "大约二十个"],
          ],
          ['The recipe says: "This recipe makes about ten pancakes."', "食谱开头说可以做大约十个。"],
        ],
        [
          ["What do you do after you add the eggs and a little milk?", "加入鸡蛋和少许牛奶后要做什么？"],
          ["Mix them well", "把它们搅拌均匀"],
          [
            ["Heat the pan", "把锅烧热"],
            ["Add the butter", "加黄油"],
          ],
          [
            'The recipe says: "Then add the eggs and a little milk, and mix them well."',
            "加入鸡蛋和少许牛奶后要搅拌均匀，然后再慢慢加剩下的牛奶。",
          ],
        ],
        [
          ["How long do you cook each side of a pancake?", "煎饼每一面要煎多久？"],
          ["About a minute", "大约一分钟"],
          [
            ["Five minutes", "五分钟"],
            ["Ten seconds", "十秒钟"],
          ],
          [
            'The recipe says: "Cook it for about a minute. Then turn it over and cook the other side for a minute more."',
            "每一面大约煎一分钟。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-too-much-salt",
      title: ["Too Much Salt!", "盐放多了！"],
      body: `Last Sunday I decided to cook dinner for my family for the first time. I wanted to make a vegetable soup. I found a recipe online and bought carrots, onions, beans, corn and some tomatoes at the market.

I cut the vegetables into small pieces and fried the onions in a little oil. Then I added the other vegetables and two liters of water, and the soup boiled for half an hour. It smelled great.

The recipe said, "Add 1 spoon of salt." But I read it badly. I thought it said ten, so I added ten spoons of salt.

At dinner, Dad tasted the soup first. His face went red, and he drank a whole glass of water. "It's very salty," he said with a smile.

Mom laughed. "Don't worry," she said. "We can fix it." She added more water, more vegetables and a few potatoes, and we cooked it for another twenty minutes. Now it wasn't too salty, and there was enough soup for three days!

I learned an important lesson: read the recipe carefully.`,
      grammar: ["past-simple-regular", "quantifiers-a-few-and-a-little"],
      questions: [
        [
          ["What did the writer want to cook?", "作者想做什么？"],
          ["A vegetable soup", "蔬菜汤"],
          [
            ["Fried fish", "煎鱼"],
            ["Pancakes", "煎饼"],
          ],
          ['The passage says: "I wanted to make a vegetable soup."', "作者第一次给家人做饭，想做蔬菜汤。"],
        ],
        [
          ["What was the writer's mistake?", "作者犯了什么错？"],
          ["Adding ten spoons of salt, not one", "放了十勺盐，而不是一勺"],
          [
            ["Boiling the soup for too long", "汤煮得太久"],
            ["Forgetting the water", "忘了加水"],
          ],
          ['The writer says: "I thought it said ten, so I added ten spoons of salt."', "食谱写的是一勺盐，作者看错了，放了十勺。"],
        ],
        [
          ["How did Mom fix the soup?", "妈妈是怎么补救这锅汤的？"],
          ["She added water, vegetables and a few potatoes", "加了水、蔬菜和几个土豆"],
          [
            ["She added some sugar", "加了一些糖"],
            ["She made a new soup", "重新做了一锅汤"],
          ],
          [
            'The passage says: "She added more water, more vegetables and a few potatoes."',
            "妈妈加了更多的水、蔬菜和几个土豆，汤就不那么咸了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-recipe-from-grandma",
      title: ["A Recipe from Grandma", "奶奶的食谱"],
      body: `Hi Lin,

You asked for my recipe for tomatoes and eggs. Here it is! It's easy, and it's ready in ten minutes.

You need three eggs, two big tomatoes, a little oil, a bit of salt, a little sugar and a few pieces of green onion.

First, cut the tomatoes into pieces. Then mix the eggs in a bowl with a little salt. Heat some oil in a pan and fry the eggs quickly. When they are almost ready, put them on a plate.

Next, add a little more oil to the pan and fry the tomatoes for two or three minutes, until they are soft. Add the sugar. A little sugar makes the tomatoes less sour. Then put the eggs back in the pan and mix everything for one minute. Finally, add the green onion.

Eat it hot with rice. Your grandpa says it is the best dish in the world, but he says that about all my cooking!

Love,
Grandma`,
      grammar: ["writing-steps-in-order", "imperatives", "quantifiers-a-few-and-a-little"],
      names: ["Lin"],
      questions: [
        [
          ["How long does the dish take to make?", "这道菜要做多长时间？"],
          ["Ten minutes", "十分钟"],
          [
            ["An hour", "一个小时"],
            ["Three minutes", "三分钟"],
          ],
          ["Grandma writes: \"It's easy, and it's ready in ten minutes.\"", "奶奶说这道菜很简单，十分钟就能做好。"],
        ],
        [
          ["Why does Grandma add sugar?", "奶奶为什么加糖？"],
          ["It makes the tomatoes less sour", "让西红柿不那么酸"],
          [
            ["It makes the eggs sweet", "让鸡蛋变甜"],
            ["Grandpa likes sweet food", "爷爷喜欢吃甜的"],
          ],
          ['Grandma writes: "A little sugar makes the tomatoes less sour."', "less sour 是“不那么酸”，这就是加糖的原因。"],
        ],
        [
          ["What do you do with the eggs when they are almost ready?", "鸡蛋快熟时要怎么做？"],
          ["Put them on a plate", "把它们盛到盘子里"],
          [
            ["Add the tomatoes to them", "把西红柿加进去"],
            ["Add the green onion", "加葱"],
          ],
          ['Grandma writes: "When they are almost ready, put them on a plate."', "先把鸡蛋盛出来，炒完西红柿再把鸡蛋放回锅里。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-bread-from-three-ingredients",
      title: ["Bread from Three Ingredients", "三种材料做的面包"],
      body: `People made bread a very long time ago, long before there were ovens in houses. The first bread was very easy to make. It had only three things in it: flour, water and salt.

You can still make this bread today. Mix two cups of flour with a little salt. Add water slowly and mix until it is soft but not wet. Then cut it into six pieces. Roll each piece with your hands until it is about as big as a plate.

Heat a dry pan. Cook each piece for about two minutes on each side, until it is a little brown. You don't need an oven or any oil.

This bread is not as tall and soft as the bread from a bakery, but it is fresh, warm and delicious. In many countries people still eat bread like this every day: in India, in Mexico and in many parts of Africa and China.

Try it with soup, or eat it with a little butter and honey.`,
      grammar: ["imperatives", "quantifiers-a-few-and-a-little"],
      names: ["India", "Mexico", "Africa", "China"],
      questions: [
        [
          ["What three things are in this bread?", "这种面包里有哪三样东西？"],
          ["Flour, water and salt", "面粉、水和盐"],
          [
            ["Flour, eggs and milk", "面粉、鸡蛋和牛奶"],
            ["Flour, oil and sugar", "面粉、油和糖"],
          ],
          ['The passage says: "It had only three things in it: flour, water and salt."', "最早的面包只有面粉、水和盐三样东西。"],
        ],
        [
          ["What do you cook the bread in?", "用什么来做这种面包？"],
          ["A dry pan", "一个干锅"],
          [
            ["An oven", "烤箱"],
            ["A pan with a lot of oil", "放很多油的锅"],
          ],
          ['The passage says: "Heat a dry pan... You don\'t need an oven or any oil."', "用干锅烙，不需要烤箱，也不用油。"],
        ],
        [
          ["How is it different from bread from a bakery?", "它和面包店的面包有什么不同？"],
          ["It is not as tall and soft", "没有那么高、那么软"],
          [
            ["It is sweeter", "更甜"],
            ["It is not fresh", "不新鲜"],
          ],
          [
            'The passage says: "This bread is not as tall and soft as the bread from a bakery."',
            "not as ... as 表示“不如……”：它没有面包店的面包高和软，但新鲜又好吃。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-spicy-soup-contest",
      title: ["The Spicy Soup Contest", "辣汤比赛"],
      body: `Every fall our town has a soup day in the big square. People cook their best soup, and everyone can taste it. At the end of the day there is a prize for the most delicious soup.

This year my uncle Marco decided to try. Uncle Marco loves spicy food, so he made a red soup with peppers, beans, corn, garlic and a lot of hot sauce. He cooked it for five hours.

Many people tasted it. Some people loved it. Others drank a lot of water and couldn't speak for a minute! A little boy tasted it and started to cough.

Next to Uncle Marco, an old woman made a soup of chicken, carrots and onions. It wasn't spicy at all. It was fresh and sweet, and it smelled great.

At five o'clock, a famous cook from the city tasted all the soups. The chicken soup won the prize. But there was a second prize for Uncle Marco: the prize for the spiciest soup. "Next year," he said, "I'll make it even spicier."`,
      grammar: ["comparatives-and-superlatives", "past-simple-irregular"],
      names: ["Marco"],
      questions: [
        [
          ["What did Uncle Marco put in his soup?", "马尔科叔叔的汤里放了什么？"],
          ["Peppers, beans, corn, garlic and hot sauce", "辣椒、豆子、玉米、大蒜和辣酱"],
          [
            ["Chicken, carrots and onions", "鸡肉、胡萝卜和洋葱"],
            ["Fish, lemon and rice", "鱼、柠檬和米饭"],
          ],
          [
            'The passage says he "made a red soup with peppers, beans, corn, garlic and a lot of hot sauce."',
            "鸡肉、胡萝卜和洋葱是那位老太太的汤。",
          ],
        ],
        [
          ["Which soup won the first prize?", "哪种汤得了一等奖？"],
          ["The chicken soup", "鸡汤"],
          [
            ["Uncle Marco's soup", "马尔科叔叔的汤"],
            ["A tomato soup", "番茄汤"],
          ],
          ['The passage says: "The chicken soup won the prize."', "老太太的鸡汤得了奖；马尔科叔叔得的是“最辣的汤”奖。"],
        ],
        [
          ["What will Uncle Marco do next year?", "马尔科叔叔明年要怎么做？"],
          ["Make his soup even spicier", "把汤做得更辣"],
          [
            ["Make chicken soup", "做鸡汤"],
            ["Not cook at all", "不参加了"],
          ],
          ['Uncle Marco says: "Next year I\'ll make it even spicier."', "even spicier 表示“更辣”。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-cooking-without-an-oven",
      title: ["Cooking Without an Oven", "没有烤箱也能做饭"],
      body: `When my brother Jack moved to a new city for his job, he lived in a very small apartment. The kitchen had only one hot plate and a small cupboard. There was no oven.

"How can I cook without an oven?" he asked me on the phone. I gave him some ideas.

First, you can do a lot with one pan. You can fry eggs, vegetables, meat and fish, and you can cook noodles and rice. Second, you can boil things: potatoes, eggs, beans and soup. Third, some food doesn't need heat at all. Salads, fruit and sandwiches are healthy and fast.

Jack tried. His first week was difficult. His first rice was black and dry, and his eggs were almost raw. But he didn't stop. He watched cooking videos online and practiced every evening.

Now he can make fried rice, noodle soup and fish with lemon. Last month he cooked dinner for six friends in his tiny kitchen. "Who needs an oven?" he says.`,
      grammar: ["past-simple-irregular"],
      names: ["Jack"],
      questions: [
        [
          ["What did Jack's kitchen have?", "杰克的厨房里有什么？"],
          ["One hot plate and a small cupboard", "一个电炉和一个小柜子"],
          [
            ["A big oven", "一个大烤箱"],
            ["Nothing at all", "什么都没有"],
          ],
          [
            'The passage says: "The kitchen had only one hot plate and a small cupboard. There was no oven."',
            "厨房里只有一个电炉和一个小柜子，没有烤箱。",
          ],
        ],
        [
          ["How did Jack learn to cook?", "杰克是怎么学会做饭的？"],
          ["He watched videos online and practiced", "看网上的视频并练习"],
          [
            ["He went to a cooking school", "上烹饪学校"],
            ["His mother came to help him", "妈妈来帮他"],
          ],
          ['The passage says: "He watched cooking videos online and practiced every evening."', "他每天晚上看网上的烹饪视频并练习。"],
        ],
        [
          ["How many friends did Jack cook dinner for?", "杰克给几个朋友做了晚饭？"],
          ["Six", "六个"],
          [
            ["Two", "两个"],
            ["Ten", "十个"],
          ],
          [
            'The passage says: "Last month he cooked dinner for six friends in his tiny kitchen."',
            "上个月他在小厨房里给六个朋友做了晚饭。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-lemon-and-honey",
      title: ["Lemon and Honey", "柠檬蜂蜜水"],
      body: `When I have a cough or a cold, my mother always makes me a hot drink of lemon and honey. It is an old recipe in her family, and it is very easy.

Here is how to make it. Boil some water. Cut a fresh lemon in half and put the juice of one half in a cup. Add a spoon of honey. Then pour hot water into the cup, but not boiling water, and mix it well. Wait a few minutes until it is warm enough to drink.

Why does it help? The lemon is sour and fresh, and it is good for your body when you are ill. The honey is sweet, and it makes your throat feel better. The warm water helps too. When you are ill, you should drink plenty of water.

Lemon and honey is not medicine, and it can't stop a cold. If you have a high fever, you should see a doctor. But a hot cup of lemon and honey on a cold evening makes you feel warm and cared for. My mother says that is the most important part.`,
      grammar: ["imperatives", "should-and-must"],
      questions: [
        [
          ["When does the writer's mother make this drink?", "作者的妈妈什么时候做这种饮料？"],
          ["When the writer has a cough or a cold", "作者咳嗽或感冒时"],
          [
            ["Every morning", "每天早上"],
            ["Only in summer", "只在夏天"],
          ],
          [
            'The first sentence says: "When I have a cough or a cold, my mother always makes me a hot drink of lemon and honey."',
            "第一句说作者咳嗽或感冒时，妈妈总会做这种热饮。",
          ],
        ],
        [
          ["What does the honey do?", "蜂蜜有什么作用？"],
          ["It makes your throat feel better", "让喉咙舒服些"],
          [
            ["It makes the drink sour", "让饮料变酸"],
            ["It stops a fever", "退烧"],
          ],
          ['The passage says: "The honey is sweet, and it makes your throat feel better."', "蜂蜜是甜的，能让喉咙舒服些；酸的是柠檬。"],
        ],
        [
          ["What should you do if you have a high fever?", "发高烧时应该怎么做？"],
          ["See a doctor", "去看医生"],
          [
            ["Drink more lemon and honey", "多喝柠檬蜂蜜水"],
            ["Go outside in the cold", "到外面的冷空气里去"],
          ],
          ['The passage says: "If you have a high fever, you should see a doctor."', "文中说柠檬蜂蜜水不是药；发高烧应该去看医生。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-tomato-and-egg",
      title: ["Tomato and Egg", "西红柿炒鸡蛋"],
      body: `If you ask people in China which dish they learned to cook first, many of them will give the same answer: tomato and egg. It is cheap and quick, and almost every family has these foods in the kitchen.

Here is a simple way to make it for two people. You need three eggs, two tomatoes, a little oil, salt and sugar. Some people also add an onion.

First, cut the tomatoes into pieces. Break the eggs into a bowl, add a little salt and mix them well. Next, heat some oil in a pan. Pour in the eggs and cook them for about one minute, until they are soft but not dry. Take them out and put them on a plate.

Then put a little more oil in the pan and add the tomatoes. Cook them until they are soft and there is red juice in the pan. Add some salt and a little sugar. The sugar makes the dish less sour. Finally, put the eggs back in, mix everything together and cook for one more minute.

Serve it hot with rice. The sweet and sour sauce is delicious on the rice. Every family cooks this dish in its own way, so ask your parents how they make it. Then try it yourself!`,
      questions: [
        [
          ["Why do many people in China learn this dish first?", "为什么很多中国人最先学做这道菜？"],
          ["It is cheap and quick, and the foods are easy to find at home", "它便宜又快，而且家里一般都有这些食材"],
          [
            ["It is the most expensive dish in China", "它是中国最贵的菜"],
            ["It does not need any oil or salt", "它不需要油和盐"],
          ],
          [
            '"It is cheap and quick, and almost every family has these foods in the kitchen."',
            "它便宜又快，而且几乎每家厨房里都有这些食材。",
          ],
        ],
        [
          ["What should you do with the eggs after you cook them for one minute?", "鸡蛋炒了一分钟之后应该怎么做？"],
          ["Take them out and put them on a plate", "把它们盛出来放在盘子里"],
          [
            ["Add the tomatoes to them at once", "马上把西红柿加进去"],
            ["Add sugar to them and cook them longer", "加糖再多炒一会儿"],
          ],
          ['"Take them out and put them on a plate."', "把鸡蛋盛出来，放到盘子里。"],
        ],
        [
          ["Why do you add a little sugar?", "为什么要加一点糖？"],
          ["It makes the dish less sour", "它让菜不那么酸"],
          [
            ["It makes the eggs soft", "它让鸡蛋变软"],
            ["It makes the tomatoes more red", "它让西红柿更红"],
          ],
          ['"The sugar makes the dish less sour."', "糖能让这道菜不那么酸。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-black-cookies",
      title: ["The Black Cookies", "烤黑的饼干"],
      body: `Emma wanted to make a surprise for her mother, who would be forty years old the next day. She decided to bake chocolate cookies. Her mother was out shopping, so it was the perfect time.

Emma found a recipe online. She mixed butter, sugar, eggs and flour in a big bowl, and then she added pieces of chocolate. She made twenty small balls and put them on a flat metal plate. Then she put them in the oven. "Bake for twelve minutes," the recipe said.

While she waited, her best friend called. They talked about a new film, then about school, then about another friend. Emma forgot all about the cookies.

Suddenly she smelled smoke. She ran to the kitchen and opened the oven. The cookies were black and as hard as stones. Emma wanted to cry. There was only enough flour for one more try.

This time, she set an alarm on her phone for twelve minutes, and she did not leave the kitchen. When the alarm went off, the cookies were light brown and soft. The kitchen smelled wonderful.

The next morning, she gave her mother the cookies. Her mother ate one and smiled. "These are perfect," she said. "But why does the kitchen smell of smoke?"`,
      names: ["Emma"],
      questions: [
        [
          ["Why did Emma forget about the cookies?", "艾玛为什么把饼干忘了？"],
          ["She was talking on the phone with her best friend", "她在和好朋友打电话"],
          [
            ["She went out shopping with her mother", "她和妈妈出去买东西了"],
            ["She was watching a new film", "她在看一部新电影"],
          ],
          [
            '"While she waited, her best friend called ... Emma forgot all about the cookies."',
            "她等着的时候，好朋友打来电话……艾玛把饼干忘得一干二净。",
          ],
        ],
        [
          ["What did Emma do differently the second time?", "第二次艾玛有什么不同的做法？"],
          ["She set an alarm and stayed in the kitchen", "她定了闹钟，并且一直待在厨房"],
          [
            ["She used less chocolate and more flour", "她少放了巧克力，多放了面粉"],
            ["She asked her mother to help her", "她请妈妈帮忙"],
          ],
          [
            '"This time, she set an alarm on her phone for twelve minutes, and she did not leave the kitchen."',
            "这一次，她在手机上定了十二分钟的闹钟，而且没离开厨房。",
          ],
        ],
        [
          ["What did her mother notice?", "妈妈注意到了什么？"],
          ["The kitchen smelled of smoke", "厨房里有烟味"],
          [
            ["The cookies were too hard", "饼干太硬了"],
            ["There was no more chocolate", "巧克力没有了"],
          ],
          ['"But why does the kitchen smell of smoke?"', "可是厨房里为什么有烟味？"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-noodle-shop-window",
      title: ["The Noodle Shop Window", "面馆的窗口"],
      body: `On the corner of my street, there is a small noodle shop with a big window. Every day after school, I stop there to watch Mr. Ma, the cook, make noodles by hand.

First, he mixes flour, water and a little salt in a big bowl. Then he pushes and pulls the soft mix with his hands for a long time, until it is smooth.

Then the exciting part begins. He takes a long piece of the mix and holds one end in each hand. He moves his hands away from each other, puts the two ends together, and pulls again. Each time, the number of noodles doubles. One becomes two, two become four, four become eight. After eight or nine pulls, there are hundreds of thin noodles in his hands!

He throws the noodles into a pot of boiling water. They cook in only two minutes. Then he puts them in a bowl with hot beef soup and some green leaves on top.

One day, Mr. Ma saw me at the window and waved me inside. He gave me a small piece of the mix and let me try. My noodles broke at once, and he laughed. "I practiced for three years," he said. "You have practiced for three seconds."`,
      names: ["Ma"],
      questions: [
        [
          ["What does Mr. Ma mix to make the noodles?", "马师傅用什么和面？"],
          ["Flour, water and a little salt", "面粉、水和一点盐"],
          [
            ["Flour, eggs and milk", "面粉、鸡蛋和牛奶"],
            ["Rice, water and oil", "米、水和油"],
          ],
          ['"First, he mixes flour, water and a little salt in a big bowl."', "首先，他在大碗里把面粉、水和一点盐混在一起。"],
        ],
        [
          ["What happens each time Mr. Ma pulls the noodles?", "马师傅每拉一次面会怎样？"],
          ["The number of noodles doubles", "面条的根数翻一倍"],
          [
            ["The noodles become shorter", "面条变短了"],
            ["The noodles break into pieces", "面条断成一截一截"],
          ],
          [
            '"Each time, the number of noodles doubles. One becomes two, two become four."',
            "每拉一次，面条的数量就翻一倍：一变二，二变四。",
          ],
        ],
        [
          ["What happened when the writer tried to make noodles?", "作者试着拉面时发生了什么？"],
          ["The noodles broke at once", "面条一下子就断了"],
          [
            ["The writer made hundreds of noodles", "作者拉出了几百根面条"],
            ["Mr. Ma got angry", "马师傅生气了"],
          ],
          ['"My noodles broke at once, and he laughed."', "我的面一下就断了，他笑了起来。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-rainbow-fruit-salad",
      title: ["A Rainbow Fruit Salad", "彩虹水果沙拉"],
      body: `A fruit salad is one of the easiest and healthiest things you can make. You do not need an oven or a pan. You only need a knife, a big bowl and some fresh fruit. Here is how to make a "rainbow" fruit salad, with fruit of many different colors.

First, choose your fruit. Try to find one fruit of each color. For example, you could use strawberries for red, oranges for orange, bananas for yellow, green apples for green and purple grapes for purple.

Wash all the fruit well. Ask an adult to help you with the knife. Cut the fruit into small pieces that are easy to eat, and take out any seeds. Then put everything in the bowl.

Next, make a simple sauce. Mix the juice of one lemon with one spoon of honey. The lemon juice stops the apples and bananas from turning brown, and the honey makes everything a little sweeter. Pour the sauce over the fruit and mix it carefully.

Put the bowl in the fridge for thirty minutes. Cold fruit salad tastes much better, especially on a hot day.

You can eat it alone or with a little yogurt on top. It is a great snack after school.`,
      questions: [
        [
          ['Why is it called a "rainbow" fruit salad?', "为什么叫“彩虹”水果沙拉？"],
          ["It has fruit of many different colors", "它有许多不同颜色的水果"],
          [
            ["It is made after it rains", "它是下雨后做的"],
            ["It has seven kinds of sauce", "它有七种酱汁"],
          ],
          [
            "\"Here is how to make a 'rainbow' fruit salad, with fruit of many different colors.\"",
            "下面教你做一份“彩虹”水果沙拉，里面有各种颜色的水果。",
          ],
        ],
        [
          ["What does the lemon juice do?", "柠檬汁有什么作用？"],
          ["It stops the apples and bananas from turning brown", "它防止苹果和香蕉变成褐色"],
          [
            ["It makes the fruit much sweeter", "它让水果甜得多"],
            ["It makes the fruit cold", "它让水果变凉"],
          ],
          ['"The lemon juice stops the apples and bananas from turning brown."', "柠檬汁能防止苹果和香蕉变成褐色。"],
        ],
        [
          ["How long should you put the bowl in the fridge?", "碗要在冰箱里放多久？"],
          ["Thirty minutes", "三十分钟"],
          [
            ["Three hours", "三个小时"],
            ["One whole night", "一整夜"],
          ],
          ['"Put the bowl in the fridge for thirty minutes."', "把碗放进冰箱三十分钟。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-hot-pot-with-friends",
      title: ["Hot Pot with Friends", "和朋友吃火锅"],
      body: `Hot pot is one of the most popular meals in China, especially in winter. It is not just food. It is a way for friends and family to spend time together.

In the middle of the table, there is a big pot of soup. The pot is electric, so the soup stays hot all the time. Some pots have two parts: one with spicy red soup, and one with soup that is not spicy.

Around the pot are many plates of raw food: thin slices of beef and lamb, fish, tofu, cabbage, potatoes and noodles. Everyone chooses what they want and puts it in the soup with their chopsticks. When it is cooked, they take it out, put it in a small bowl of sauce and eat it.

Last Friday, my friends and I had hot pot to celebrate the end of our exams. The soup was so spicy that our faces turned red, and we drank lots of cold drinks. We talked and laughed for three hours.

Hot pot is slow food. Nobody is in a hurry, and that is why people love it. As my friend Wei says, "The best part of hot pot is not the food. It is the people around the table."`,
      names: ["Wei"],
      questions: [
        [
          ["Why does the soup stay hot all the time?", "汤为什么一直是热的？"],
          ["The pot is electric", "锅是电的"],
          [
            ["The cook adds hot water again and again", "厨师不断加热水"],
            ["The soup is very spicy", "汤很辣"],
          ],
          ['"The pot is electric, so the soup stays hot all the time."', "锅是电的，所以汤一直保持热的。"],
        ],
        [
          ["What do people do with the food after it is cooked?", "食物煮熟后，人们怎么做？"],
          ["Put it in a small bowl of sauce and eat it", "放进小碗蘸料里再吃"],
          [
            ["Put it back on the plate for later", "放回盘子里等会儿再吃"],
            ["Give it to the person next to them", "给旁边的人"],
          ],
          [
            '"When it is cooked, they take it out, put it in a small bowl of sauce and eat it."',
            "煮熟后，把它捞出来，在一小碗蘸料里蘸一下再吃。",
          ],
        ],
        [
          ["According to Wei, what is the best part of hot pot?", "在小伟看来，吃火锅最好的是什么？"],
          ["The people around the table", "围坐在桌边的人"],
          [
            ["The spicy red soup", "辣辣的红汤"],
            ["The thin slices of beef", "薄薄的牛肉片"],
          ],
          ['"The best part of hot pot is not the food. It is the people around the table."', "火锅最好的不是食物，而是围在桌边的人。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-bowl-of-rice-porridge",
      title: ["A Bowl of Rice Porridge", "一碗白粥"],
      body: `Whenever I am ill, my grandma makes me rice porridge. To me, it is the best medicine in the world.

Last week, I had a cold. I had a sore throat and a headache, and I did not want to eat anything.

I watched her cook. She washed half a cup of rice and put it in the pot with about ten cups of water. "Lots of water," she said. "That is the secret." She boiled it, then turned the heat down. For more than an hour, she let it cook slowly. Every few minutes, she mixed it with a big spoon, so it did not stick to the bottom.

Slowly, the rice broke down, and the water became thick, white and soft. At the end, she added a little salt and some green onion.

She put it in a bowl and sat next to my bed while I ate. It was warm and easy to eat, even with my sore throat. Grandma says porridge is good when you are ill, because it is easy for your stomach and it has lots of water.

Two days later, I felt much better. Was it the porridge, or was it my grandma? I think it was both.`,
      questions: [
        [
          ["What is the secret of the porridge, according to Grandma?", "据奶奶说，这粥的秘诀是什么？"],
          ["Lots of water", "多放水"],
          [
            ["Lots of salt", "多放盐"],
            ["Lots of rice", "多放米"],
          ],
          ['"Lots of water," she said. "That is the secret."', '她说："多放水，这就是秘诀。"'],
        ],
        [
          ["Why did Grandma mix the porridge every few minutes?", "奶奶为什么每隔几分钟搅一下粥？"],
          ["So it did not stick to the bottom of the pot", "免得粘锅底"],
          [
            ["So it cooked faster", "让它熟得更快"],
            ["So the salt went into the rice", "让盐进到米里"],
          ],
          [
            '"Every few minutes, she mixed it with a big spoon, so it did not stick to the bottom."',
            "每隔几分钟，她就用大勺子搅一搅，免得粘锅底。",
          ],
        ],
        [
          ["Why is porridge good when you are ill?", "生病时为什么喝粥好？"],
          ["It is easy for your stomach and has lots of water", "它好消化，而且水分多"],
          [
            ["It has a lot of sugar for energy", "它含很多糖，能提供能量"],
            ["It is a kind of medicine from the doctor", "它是医生开的一种药"],
          ],
          [
            '"Porridge is good when you are ill, because it is easy for your stomach and it has lots of water."',
            "生病时喝粥好，因为它对胃好，而且水分多。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-egg-fried-rice",
      title: ["Egg Fried Rice", "蛋炒饭"],
      body: `Egg fried rice is a famous Chinese dish, and it is one of the best ways to use rice from yesterday. In fact, many cooks say that old rice is better than fresh rice for this dish. Fresh rice is soft and wet, so it sticks together in the pan. Rice from the fridge is drier, so each piece stays separate.

To make it for two people, you need two bowls of cooked rice, two eggs, one green onion, a little oil and some salt. You can also add carrots or small pieces of meat if you like.

First, cut the green onion into small pieces. Break the eggs into a bowl and mix them. Then heat some oil in a pan. When the oil is hot, pour in the eggs. Mix them quickly for a few seconds, until they are almost cooked.

Now add the rice. Use your spoon to break up any big pieces. Cook everything together over high heat for three or four minutes, and keep moving the rice so it does not burn. Add the salt, and finally add the green onion.

Taste it. If it needs more salt, add a little. Then put it in bowls and eat it hot.`,
      questions: [
        [
          ["Why is rice from yesterday better for this dish?", "为什么做这道菜用隔夜饭更好？"],
          ["It is drier, so each piece stays separate", "它更干，米粒不粘在一起"],
          [
            ["It is softer and wetter", "它更软更湿"],
            ["It tastes sweeter", "它吃起来更甜"],
          ],
          ['"Rice from the fridge is drier, so each piece stays separate."', "冰箱里的米饭更干，所以米粒是分开的。"],
        ],
        [
          ["When should you add the rice?", "什么时候加米饭？"],
          ["After the eggs are almost cooked", "鸡蛋差不多熟了以后"],
          [
            ["Before you heat the oil", "热油之前"],
            ["At the very end, after the onion", "最后，在放葱之后"],
          ],
          [
            '"Mix them quickly for a few seconds, until they are almost cooked. Now add the rice."',
            "快速翻炒几秒，直到鸡蛋差不多熟了，再加米饭。",
          ],
        ],
        [
          ["Why should you keep moving the rice?", "为什么要不停地翻动米饭？"],
          ["So it does not burn", "免得炒煳"],
          [
            ["So it becomes soft", "让它变软"],
            ["So the eggs stay separate", "让鸡蛋保持分开"],
          ],
          ['"Keep moving the rice so it does not burn."', "不停地翻动米饭，免得炒煳。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-pizza-night",
      title: ["Pizza Night", "披萨之夜"],
      body: `Every Friday evening is pizza night in our house. But we do not order pizza from a restaurant. We make it ourselves.

Dad buys two large, round, flat breads from the supermarket. Then everyone helps. My job is the tomato sauce. I put tomatoes, a little garlic, salt and oil into a pan and cook them for ten minutes, until the sauce is thick. My sister cuts the vegetables: green peppers, onions and corn. Dad cuts the cheese and some meat.

Next, I spread the sauce over the bread with a spoon. Not too much, or the pizza will get wet. Then we put the cheese on top, and after that the vegetables and meat. My sister always makes a smiling face with her peppers.

Dad puts the pizzas in a hot oven for about twelve minutes. We watch through the glass as the cheese melts and turns light brown. The whole kitchen smells wonderful.

Pizza first came from Italy, from a city called Naples. Today, people eat it all over the world, and every country has its own ideas.

When it is ready, Dad cuts each pizza into eight pieces, and we eat them in front of a film. It is my favorite night of the week.`,
      names: ["Italy", "Naples"],
      questions: [
        [
          ["What is the job of the writer?", "作者负责做什么？"],
          ["Making the tomato sauce", "做番茄酱"],
          [
            ["Cutting the vegetables", "切蔬菜"],
            ["Cutting the cheese and meat", "切奶酪和肉"],
          ],
          ['"My job is the tomato sauce."', "我负责做番茄酱。"],
        ],
        [
          ["Why should you not put too much sauce on the bread?", "为什么面饼上不要放太多酱？"],
          ["The pizza will get wet", "披萨会变湿"],
          [
            ["The cheese will not melt", "奶酪不会化"],
            ["The pizza will be too sweet", "披萨会太甜"],
          ],
          ['"Not too much, or the pizza will get wet."', "别放太多，否则披萨会变湿。"],
        ],
        [
          ["Where did pizza first come from?", "披萨最早来自哪里？"],
          ["Naples, in Italy", "意大利的那不勒斯"],
          [
            ["A supermarket in China", "中国的一家超市"],
            ["A restaurant in London", "伦敦的一家餐馆"],
          ],
          ['"Pizza first came from Italy, from a city called Naples."', "披萨最早来自意大利一座叫那不勒斯的城市。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-story-of-chopsticks",
      title: ["The Story of Chopsticks", "筷子的故事"],
      body: `Many millions of people use chopsticks every day. They are simple: just two thin sticks. But they have a very long history.

People in China have used chopsticks for more than three thousand years. At first, people used them for cooking, not for eating. Long sticks were useful for taking food out of hot pots and boiling water without burning your fingers.

Later, people began to cut food into small pieces before cooking. Small pieces were easy to pick up with chopsticks, so people started to eat with them too.

From China, chopsticks went to other countries in Asia, such as Japan, Korea and Vietnam. Each country has its own style. Chinese chopsticks are usually long. Japanese chopsticks are often shorter. In Korea, many people use flat chopsticks made of metal.

There are some rules about chopsticks. In China and Japan, you should not stand your chopsticks straight up in a bowl of rice, because it reminds people of the dead. It is also not polite to hit your bowl with them or to point at people with them.

Using chopsticks takes practice. If you are learning, hold them near the top, keep one stick still and move only the other one. Soon it will be easy!`,
      names: ["Asia", "Korea", "Vietnam"],
      questions: [
        [
          ["What did people first use chopsticks for?", "人们最初用筷子做什么？"],
          ["For cooking", "做饭"],
          [
            ["For writing", "写字"],
            ["For playing music", "演奏音乐"],
          ],
          ['"At first, people used them for cooking, not for eating."', "起初，人们用它们来做饭，而不是吃饭。"],
        ],
        [
          ["What kind of chopsticks do many people in Korea use?", "很多韩国人用什么样的筷子？"],
          ["Flat chopsticks made of metal", "金属做的扁筷子"],
          [
            ["Very long wooden chopsticks", "很长的木筷子"],
            ["Chopsticks made of glass", "玻璃做的筷子"],
          ],
          ['"In Korea, many people use flat chopsticks made of metal."', "在韩国，很多人用金属做的扁筷子。"],
        ],
        [
          ["Why should you not stand chopsticks straight up in a bowl of rice?", "为什么不应该把筷子竖插在米饭里？"],
          ["It reminds people of the dead", "会让人联想到逝者"],
          [
            ["The rice will get cold", "米饭会变凉"],
            ["The chopsticks will break", "筷子会断"],
          ],
          [
            '"You should not stand your chopsticks straight up in a bowl of rice, because it reminds people of the dead."',
            "不要把筷子竖插在米饭里，因为这会让人联想到逝者。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-breakfast-around-the-world",
      title: ["Breakfast Around the World", "世界各地的早餐"],
      body: `Breakfast is the first meal of the day, but people around the world eat very different things in the morning.

In many parts of China, people eat hot soy milk with long fried bread sticks. In the south, rice porridge is popular, often with eggs or vegetables. Many people also buy steamed buns from small shops on their way to work.

In England, a traditional breakfast is large and heavy. It can have eggs, meat, beans in tomato sauce, mushrooms and bread. Today, most people only eat it at weekends. On weekdays, they often have something quick, like bread and butter.

In Japan, a traditional breakfast looks a lot like dinner. People eat rice, fish, miso soup and some vegetables.



In France, breakfast is usually small and sweet. Many people just have coffee and a piece of bread with butter, or a croissant.

In Turkey, breakfast can be a big meal with friends or family. There are many small plates of cheese, olives, eggs and bread. People drink black tea.

What do you eat for breakfast? Doctors say a good breakfast gives you energy for the morning. It does not matter if it is noodles, eggs or rice.`,
      names: ["Japan", "France", "Turkey"],
      glossed: ["soy", "steamed", "buns", "mushrooms", "miso", "croissant", "olives"],
      questions: [
        [
          ["What is popular for breakfast in the south of China?", "中国南方早餐流行吃什么？"],
          ["Rice porridge", "粥"],
          [
            ["Fish and miso soup", "鱼和味噌汤"],
            ["Eggs with spicy sauce", "加辣酱的鸡蛋"],
          ],
          ['"In the south, rice porridge is popular, often with eggs or vegetables."', "在南方，粥很流行，常常配鸡蛋或蔬菜。"],
        ],
        [
          ["When do most English people eat a traditional breakfast today?", "如今大多数英国人什么时候吃传统早餐？"],
          ["At weekends", "周末"],
          [
            ["Every day", "每天"],
            ["Only at Christmas", "只在圣诞节"],
          ],
          ['"Today, most people only eat it at weekends."', "如今大多数人只在周末吃。"],
        ],
        [
          ["Which country has a breakfast that looks a lot like dinner?", "哪个国家的早餐很像晚饭？"],
          ["Japan", "日本"],
          [
            ["France", "法国"],
            ["Mexico", "墨西哥"],
          ],
          ['"In Japan, a traditional breakfast looks a lot like dinner."', "在日本，传统早餐看起来很像晚饭。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-spring-rolls-with-grandma",
      title: ["Spring Rolls with Grandma", "和奶奶做春卷"],
      body: `Every year before the Spring Festival, I go to the house of my grandma to make spring rolls with her. This year, she let me do everything myself.

First, we made the filling. Grandma cut cabbage, carrots and mushrooms into very thin pieces. I cut some pork into small pieces too, but more slowly. We cooked everything in a hot pan with a little oil, salt and soy sauce.

Next came the hard part. Spring roll skins are very thin, almost like paper. Grandma showed me how to put a spoon of filling near the bottom of a skin. Then I turned the bottom up, put the two sides in and rolled it up. At the end, I put a little water on the edge to close it.

My first rolls looked terrible. One was too fat, and another one broke. But Grandma just laughed. "My first rolls looked worse," she said. By the tenth one, mine looked almost like hers.

Then Grandma fried them in hot oil until they were brown. They are called spring rolls because people eat them in spring, at the start of the new year.

We made fifty rolls. My family ate them for dinner that night, and they were all gone in ten minutes.`,
      glossed: ["filling", "cabbage", "mushrooms", "pork", "soy", "skins", "edge"],
      questions: [
        [
          ["What did they put in the filling?", "馅里放了什么？"],
          ["Cabbage, carrots, mushrooms and pork", "白菜、胡萝卜、蘑菇和猪肉"],
          [
            ["Rice and eggs", "米饭和鸡蛋"],
            ["Fish and potatoes", "鱼和土豆"],
          ],
          [
            '"Grandma cut cabbage, carrots and mushrooms into very thin pieces. I cut some pork into small pieces too."',
            "奶奶把白菜、胡萝卜和蘑菇切得很细，我也把一些猪肉切成小块。",
          ],
        ],
        [
          ["What did Grandma say when the first rolls looked terrible?", "第一批春卷很难看时奶奶说了什么？"],
          ["Her first rolls looked worse", "她最初包的更难看"],
          [
            ["They should stop and buy some", "他们该停下来去买"],
            ["The writer was too young", "作者年纪太小"],
          ],
          ['"My first rolls looked worse," she said.', "她说：“我最初包的春卷还要难看。”"],
        ],
        [
          ["Why are they called spring rolls?", "为什么叫春卷？"],
          ["People eat them in spring, at the start of the new year", "人们在春天、新年开始时吃"],
          [
            ["They are green like spring leaves", "它们像春天的叶子一样绿"],
            ["They are made only in the south", "它们只在南方做"],
          ],
          [
            '"They are called spring rolls because people eat them in spring, at the start of the new year."',
            "它们叫春卷，是因为人们在春天、新年伊始时吃。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-cake-for-grandpa",
      title: ["A Cake for Grandpa", "给爷爷的蛋糕"],
      body: `Grandpa was turning seventy, and Anna wanted to make him a cake. She had never baked a cake before, but she found an easy recipe online.

On Saturday morning, she put everything on the kitchen table: flour, sugar, butter, eggs, milk and a little baking powder. Her mother said she would help only if Anna asked.

First, Anna mixed the soft butter and the sugar in a big bowl until it was light and smooth. Then she added the eggs one by one. Next, she added the flour, the baking powder and the milk, a little at a time.

She put it into a round tin and put it in the oven at one hundred and eighty degrees. "Do not open the door for the first twenty minutes," the recipe said, "or the cake will fall." Anna watched through the glass. Slowly, the cake grew tall and brown.

After forty minutes, she pushed a thin stick into the middle. It came out clean, so the cake was ready.

When it was cool, she covered it with cream and wrote "70" on top with strawberries.

At the party, Grandpa ate two big pieces. "This is the best cake I have ever eaten," he said. Anna was very happy.`,
      names: ["Anna"],
      glossed: ["flour", "powder", "tin"],
      questions: [
        [
          ["Did Anna ask her mother for help?", "安娜请妈妈帮忙了吗？"],
          ["Her mother would help only if Anna asked", "妈妈说只有安娜开口才帮忙"],
          [
            ["Her mother made the whole cake", "妈妈做了整个蛋糕"],
            ["Anna went to a cake shop", "安娜去了蛋糕店"],
          ],
          ['"Her mother said she would help only if Anna asked."', "妈妈说只有安娜开口她才帮忙。"],
        ],
        [
          ["Why should you not open the oven door for the first twenty minutes?", "为什么头二十分钟不能开烤箱门？"],
          ["The cake will fall", "蛋糕会塌下去"],
          [
            ["The oven will stop", "烤箱会停"],
            ["The cream will melt", "奶油会化"],
          ],
          [
            '"Do not open the door for the first twenty minutes," the recipe said, "or the cake will fall."',
            "食谱上说：“头二十分钟不要开门，否则蛋糕会塌。”",
          ],
        ],
        [
          ["How did Anna know the cake was ready?", "安娜怎么知道蛋糕烤好了？"],
          ["A thin stick came out clean", "细棍插进去拔出来是干净的"],
          [
            ["The oven made a noise", "烤箱发出了声音"],
            ["Grandpa told her", "爷爷告诉她的"],
          ],
          [
            '"She pushed a thin stick into the middle. It came out clean, so the cake was ready."',
            "她把一根细棍插进中间，拔出来是干净的，说明蛋糕好了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-noodles-in-the-north-rice-in-the-south",
      title: ["Noodles in the North, Rice in the South", "北方面食，南方米饭"],
      body: `China is a very big country, and people eat very different food in different places. One of the biggest differences is between the north and the south.

In the north, the weather is dry, and winters are cold. It is too dry for rice in many places, so farmers grow wheat. Wheat becomes flour. People use flour to make noodles, dumplings, buns and pancakes. Many families in the north eat noodles or buns almost every day.

In the south, the weather is warm and wet, with lots of rain. This is perfect for rice. Rice grows in fields full of water. So people in the south eat rice with most meals. They also make rice into many other things, like rice noodles and rice cakes. In Guangzhou, people love small dishes for breakfast, called dim sum.

There are other differences too. Many people say that the north likes salty food, and the south likes sweet food. In Sichuan and Hunan, people love very spicy food.

Today, of course, you can find noodles in the south and rice in the north. But when people from the north and the south eat together, they still enjoy talking about which is better!`,
      names: ["Guangzhou", "Sichuan", "Hunan"],
      glossed: ["wheat", "flour", "buns", "dim", "sum"],
      questions: [
        [
          ["Why do farmers in the north grow wheat?", "北方的农民为什么种小麦？"],
          ["It is too dry for rice in many places", "许多地方对种水稻来说太干"],
          [
            ["Wheat grows in water", "小麦长在水里"],
            ["People in the north do not like rice", "北方人不喜欢米饭"],
          ],
          ['"It is too dry for rice in many places, so farmers grow wheat."', "许多地方对水稻来说太干，所以农民种小麦。"],
        ],
        [
          ["Why is the south good for rice?", "为什么南方适合种水稻？"],
          ["The weather is warm and wet", "天气温暖湿润"],
          [
            ["The winters are very cold", "冬天非常冷"],
            ["There are no fields", "那里没有田"],
          ],
          [
            '"In the south, the weather is warm and wet, with lots of rain. This is perfect for rice."',
            "南方天气温暖湿润，雨水多，非常适合种水稻。",
          ],
        ],
        [
          ["Where do people love very spicy food?", "哪里的人特别爱吃辣？"],
          ["Sichuan and Hunan", "四川和湖南"],
          [
            ["Guangzhou", "广州"],
            ["The far north", "最北方"],
          ],
          ['"In Sichuan and Hunan, people love very spicy food."', "在四川和湖南，人们非常爱吃辣。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-staying-safe-in-the-kitchen",
      title: ["Staying Safe in the Kitchen", "厨房安全"],
      body: `Cooking is fun, and it is a very useful skill. But the kitchen can also be a dangerous place. Every year, many people hurt themselves while they cook. Here are some simple rules to keep you safe.

First, be careful with knives. Always cut away from your body, and keep your fingers away from the edge. Use a board when you cut, not your hand. A sharp knife is actually safer than an old one, because you do not need to push so hard. When you finish, wash the knife and put it away. Never leave it in a sink full of water, where someone cannot see it.

Second, be careful with heat. Turn pan handles in, so nobody hits them and turns the pan over. Use a thick cloth to pick up hot things. Never leave hot oil on the fire, even for a minute. If oil catches fire, never put water on it. Turn off the gas and cover the pan with a lid.

Third, keep the kitchen clean. Wipe up water and oil from the floor at once, so nobody falls. Wash your hands before you cook, and after you touch raw meat.

Finally, if you are young, always cook with an adult nearby.`,
      glossed: ["skill", "edge", "actually", "sink", "handles", "cloth", "gas", "lid", "wipe", "raw", "adult", "nearby"],
      questions: [
        [
          ["Why is a sharp knife safer than an old one?", "为什么锋利的刀比旧刀更安全？"],
          ["You do not need to push so hard", "不需要那么用力"],
          [
            ["It is smaller", "它更小"],
            ["It is cheaper", "它更便宜"],
          ],
          [
            '"A sharp knife is actually safer than an old one, because you do not need to push so hard."',
            "锋利的刀其实比旧刀更安全，因为你不需要那么用力。",
          ],
        ],
        [
          ["What should you do if oil catches fire?", "油着火了应该怎么办？"],
          ["Turn off the gas and cover the pan with a lid", "关掉燃气，用锅盖盖住锅"],
          [
            ["Put water on it", "往上面浇水"],
            ["Carry the pan outside", "把锅端到外面"],
          ],
          [
            '"If oil catches fire, never put water on it. Turn off the gas and cover the pan with a lid."',
            "油着火时千万不要浇水，要关掉燃气，用锅盖盖住锅。",
          ],
        ],
        [
          ["When should you wash your hands?", "什么时候应该洗手？"],
          ["Before you cook and after you touch raw meat", "做饭前和摸过生肉后"],
          [
            ["Only after you eat", "只在吃完饭后"],
            ["Only in the morning", "只在早上"],
          ],
          ['"Wash your hands before you cook, and after you touch raw meat."', "做饭前和摸过生肉后要洗手。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-shopping-for-dinner",
      title: ["Shopping for Dinner", "买菜做晚饭"],
      body: `On Friday, Mom gave Chen Hao one hundred yuan and a list. "Tonight, you are the cook," she said. "Buy what you need at the market and make dinner for four people."

Chen Hao was fourteen, and he had never planned a whole meal before. He decided to make tomato and egg, green vegetables with garlic, and fish with ginger. And rice, of course.

At the market, everything was busy and noisy. He bought six eggs and four big tomatoes first. Then he looked at the green vegetables. There were so many! He asked an old woman which one was best today. "These are fresh this morning," she said, and she gave him a good price.

The fish was the most expensive part. One fish cost fifty-five yuan. Chen Hao did some math. He had spent thirty yuan already, so he had seventy left. After the fish, he had only fifteen yuan for garlic and ginger. It was enough, and he had four yuan left.

Cooking was harder than shopping. The rice was ready too early, and the fish took longer than he expected. But at seven o'clock, everything was on the table.

His father ate two bowls of rice. And Mom just smiled. "Next Friday," she said, "you can cook again."`,
      names: ["Chen", "Hao"],
      glossed: ["yuan", "ginger"],
      questions: [
        [
          ["How much money did Mom give Chen Hao?", "妈妈给了陈浩多少钱？"],
          ["One hundred yuan", "一百元"],
          [
            ["Fifty-five yuan", "五十五元"],
            ["Four yuan", "四元"],
          ],
          ['"On Friday, Mom gave Chen Hao one hundred yuan and a list."', "星期五，妈妈给了陈浩一百元和一张单子。"],
        ],
        [
          ["Which part of the meal was the most expensive?", "哪部分食材最贵？"],
          ["The fish", "鱼"],
          [
            ["The eggs", "鸡蛋"],
            ["The green vegetables", "青菜"],
          ],
          ['"The fish was the most expensive part. One fish cost fifty-five yuan."', "鱼是最贵的，一条鱼五十五元。"],
        ],
        [
          ["What was harder than shopping?", "什么比买菜更难？"],
          ["Cooking", "做饭"],
          [
            ["Doing math", "算数"],
            ["Finding the market", "找菜市场"],
          ],
          ['"Cooking was harder than shopping."', "做饭比买菜更难。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-why-we-cook-food",
      title: ["Why We Cook Food", "我们为什么要烹饪食物"],
      body: `Most animals eat their food raw. Humans are different. We boil, fry, bake and steam almost everything. Scientists think people started to cook with fire about one million years ago. Why is cooking so important?

First, cooking makes food safer. Raw meat, fish and eggs can have tiny living things in them that make us ill. Heat kills most of them.

Second, cooking makes food easier to eat. Many foods, like rice, beans and potatoes, are very hard when they are raw. Cooking makes them soft. Our bodies can also get more energy from cooked food than from raw food. Some scientists believe that this extra energy helped the human brain grow bigger over time.

Third, cooking changes the taste. When you cook meat or bread, the outside turns brown, and new tastes and smells appear. This is why fried onions smell so good, and why bread from the oven is so delicious.

But cooking can also take good things away. If you boil vegetables for too long, some of the good things inside them go into the water. So it is better to cook vegetables quickly, or steam them.

Some foods, like most fruit, are best when they are raw. A healthy diet has both raw and cooked foods.`,
      glossed: ["raw", "humans", "human", "boil", "steam", "extra", "delicious", "diet"],
      questions: [
        [
          ["Why does cooking make meat safer?", "为什么烹饪能让肉更安全？"],
          ["Heat kills the tiny living things that make us ill", "高温能杀死让人生病的微生物"],
          [
            ["Heat makes the meat bigger", "高温让肉变大"],
            ["Heat makes the meat sweet", "高温让肉变甜"],
          ],
          [
            '"Raw meat, fish and eggs can have tiny living things in them that make us ill. Heat kills most of them."',
            "生肉、生鱼和生蛋里可能有让人生病的微生物，高温能杀死大部分。",
          ],
        ],
        [
          ["What do some scientists believe cooked food helped?", "一些科学家认为熟食促进了什么？"],
          ["The human brain grow bigger", "人类大脑变大"],
          [
            ["People grow taller", "人们长高"],
            ["Animals become friendly", "动物变得友好"],
          ],
          [
            '"Some scientists believe that this extra energy helped the human brain grow bigger over time."',
            "一些科学家认为，这些额外的能量帮助人类大脑随着时间变大。",
          ],
        ],
        [
          ["How should you cook vegetables?", "应该怎样烹饪蔬菜？"],
          ["Quickly, or steam them", "快速地煮，或者蒸"],
          [
            ["Boil them for a long time", "长时间水煮"],
            ["Never cook them", "永远不要煮"],
          ],
          ['"So it is better to cook vegetables quickly, or steam them."', "所以最好快速烹饪蔬菜，或者蒸。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-why-bread-gets-bigger",
      title: ["Why Bread Gets Bigger", "面包为什么会变大"],
      body: `Have you ever made bread? If you have, you know something strange happens. You make a small ball of dough, leave it in a warm place, and after an hour it is twice as big. How does that happen?

The answer is yeast. Yeast is a tiny living thing, so small that you cannot see one without a microscope. Bakers usually buy it dry, in small packets. When you mix it with warm water and flour, it wakes up.

Yeast eats the sugar in the flour. As it eats, it makes a gas. The gas makes thousands of tiny bubbles inside the dough. The dough is strong and stretchy, so the bubbles stay inside it. As more gas is made, the dough grows bigger and bigger.

When you bake the bread, the heat kills the yeast, and the bubbles stay in the bread. That is why bread has lots of little holes when you cut it.

Temperature is very important. If the water is too cold, the yeast stays asleep. If it is too hot, more than about fifty degrees, the yeast dies. Warm water, like a bath, is best.

People have used yeast to make bread for thousands of years. The people of ancient Egypt were some of the first.`,
      names: ["Egypt"],
      glossed: ["dough", "yeast", "microscope", "bakers", "packets", "flour", "gas", "bubbles", "stretchy", "ancient"],
      questions: [
        [
          ["What makes the dough get bigger?", "是什么让面团变大？"],
          ["Gas made by yeast", "酵母产生的气体"],
          [
            ["Cold water", "冷水"],
            ["Too much salt", "太多盐"],
          ],
          ['"Yeast eats the sugar in the flour. As it eats, it makes a gas."', "酵母吃面粉里的糖，吃的时候会产生气体。"],
        ],
        [
          ["Why does bread have lots of little holes?", "面包里为什么有很多小孔？"],
          ["The bubbles stay in the bread after baking", "烘烤后气泡留在面包里"],
          [
            ["Bakers make holes with a stick", "面包师用棍子戳出来的"],
            ["Insects eat the bread", "虫子吃了面包"],
          ],
          [
            '"When you bake the bread, the heat kills the yeast, and the bubbles stay in the bread."',
            "烤面包时，高温杀死酵母，气泡就留在了面包里。",
          ],
        ],
        [
          ["What happens if the water is too hot?", "水太热会怎样？"],
          ["The yeast dies", "酵母会死"],
          [
            ["The yeast stays asleep", "酵母一直沉睡"],
            ["The bread gets sweeter", "面包变得更甜"],
          ],
          ['"If it is too hot, more than about fifty degrees, the yeast dies."', "如果水太热，超过大约五十度，酵母就会死掉。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-better-lunch-box",
      title: ["A Better Lunch Box", "更好的午餐盒"],
      body: `Every day, Sophie takes a lunch box to school. For years, it was the same: a white bread sandwich with cheese, a bag of crisps and some chocolate. By two o'clock in the afternoon, she always felt tired and hungry again.

Then, in a health class, her teacher talked about lunch boxes. "A good lunch has four parts," she said. "Something to give you energy, something to help you grow, some fruit or vegetables, and a drink."

That weekend, Sophie and her dad made a plan. For energy, she now chooses brown bread, rice or noodles, which give energy for longer than white bread. To help her grow, she adds eggs, chicken, fish or beans. For fruit and vegetables, she puts in small tomatoes, carrot sticks, an apple or some grapes. And for a drink, she takes water instead of sweet juice.

Sophie also learned some tricks. On Sunday evening, she cooks extra rice and chicken, so she has food for Monday. She keeps her lunch box cool with a frozen bottle of water, which melts by lunch time.

She still has a small chocolate treat on Fridays. But now she feels much better in the afternoon, and her grades have gone up a little too.`,
      names: ["Sophie"],
      glossed: ["crisps", "grapes", "juice", "tricks", "extra", "frozen", "treat", "grades"],
      questions: [
        [
          ["How did Sophie feel in the afternoon with her old lunch?", "吃以前的午餐，索菲下午感觉怎样？"],
          ["Tired and hungry again", "又累又饿"],
          [
            ["Full of energy", "精力充沛"],
            ["Very happy", "非常开心"],
          ],
          ['"By two o\'clock in the afternoon, she always felt tired and hungry again."', "到了下午两点，她总是又累又饿。"],
        ],
        [
          ["What are the four parts of a good lunch?", "好的午餐有哪四个部分？"],
          ["Energy food, food to grow, fruit or vegetables, and a drink", "提供能量的食物、帮助成长的食物、水果或蔬菜，以及饮料"],
          [
            ["Bread, crisps, chocolate and juice", "面包、薯片、巧克力和果汁"],
            ["Only meat and rice", "只有肉和米饭"],
          ],
          [
            '"Something to give you energy, something to help you grow, some fruit or vegetables, and a drink."',
            "提供能量的东西、帮助成长的东西、一些水果或蔬菜，再加一份饮料。",
          ],
        ],
        [
          ["How does Sophie keep her lunch box cool?", "索菲怎样让午餐盒保持凉爽？"],
          ["With a frozen bottle of water", "用一瓶冻住的水"],
          [
            ["She puts it in the fridge at school", "她把它放进学校的冰箱"],
            ["She eats lunch at ten o'clock", "她十点就吃午饭"],
          ],
          [
            '"She keeps her lunch box cool with a frozen bottle of water, which melts by lunch time."',
            "她用一瓶冻住的水让午餐盒保持凉爽，到午饭时冰就化了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-why-popcorn-pops",
      title: ["Why Popcorn Pops", "爆米花为什么会爆"],
      body: `Popcorn is one of the oldest snacks in the world. People in America were eating it thousands of years ago. Today, people eat it at the cinema, at home and at parties. But why does a small, hard seed turn into a big, soft white snack?

The secret is water. Each seed of popcorn has a tiny drop of water inside it. The outside of the seed is a very hard shell, and water cannot get out.

When you heat the seed, the water inside gets hotter and hotter. It turns into steam. Steam needs much more space than water, so it pushes hard against the shell. When the seed gets to about 180 degrees, the shell cannot hold it any more. It breaks open with a loud pop.

At that moment, the soft part inside the seed turns inside out. It becomes a white, light foam, and it cools very fast. Now it is popcorn, and it is many times bigger than the seed.

Not every kind of corn can do this. Only popcorn has the right shell and the right amount of water. If the seeds are too dry, they do not pop well.

You can make popcorn at home in a pot with a little oil. Keep the lid on!`,
      names: ["America"],
      glossed: ["popcorn", "pop", "steam", "degrees", "foam", "cools", "corn", "lid", "shell"],
      questions: [
        [
          ["What is inside each seed of popcorn?", "每粒爆米花种子里面有什么？"],
          ["A tiny drop of water", "一小滴水"],
          [
            ["Some sugar", "一些糖"],
            ["Air", "空气"],
          ],
          ['"Each seed of popcorn has a tiny drop of water inside it."', "每粒爆米花种子里都有一小滴水。"],
        ],
        [
          ["At about what heat does the shell break?", "外壳在大约多少度时裂开？"],
          ["About 180 degrees", "大约180度"],
          [
            ["About 18 degrees", "大约18度"],
            ["About 1,000 degrees", "大约1000度"],
          ],
          ['"When the seed gets to about 180 degrees, the shell cannot hold it any more."', "种子到了大约180度时，外壳就撑不住了。"],
        ],
        [
          ["What happens if the seeds are too dry?", "种子太干会怎样？"],
          ["They do not pop well", "爆得不好"],
          [
            ["They catch fire", "会着火"],
            ["They turn black", "会变黑"],
          ],
          ['"If the seeds are too dry, they do not pop well."', "如果种子太干，就爆得不好。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-ice-cream-in-a-bag",
      title: ["Ice Cream in a Bag", "袋子里的冰淇淋"],
      body: `You do not need a freezer to make ice cream. You only need two plastic bags, ice, salt and about ten minutes of hard work.

Here is what you need: one cup of milk or cream, one big spoon of sugar, a few drops of vanilla, two cups of ice and six big spoons of salt. You also need one small bag and one large bag. Both must close well.

First, put the milk, sugar and vanilla in the small bag. Close it tightly.

Next, put the ice and the salt in the large bag. Then put the small bag inside the large bag and close it too.

Now shake! Shake the bag hard for five to ten minutes. The bag gets very cold, so wear gloves or wrap it in a towel.

Why do you need salt? Ice alone is not cold enough to make ice cream. When you add salt, the ice starts to melt, and the salty water becomes much colder than normal ice. It can go below minus ten degrees. That freezes the milk in the small bag.

When the milk is soft and thick, take out the small bag. Wash the salt off the outside before you open it. Then get a spoon and enjoy your ice cream.`,
      glossed: [
        "freezer",
        "plastic",
        "cream",
        "vanilla",
        "tightly",
        "shake",
        "gloves",
        "wrap",
        "towel",
        "melt",
        "salty",
        "normal",
        "minus",
        "degrees",
        "freezes",
        "thick",
      ],
      questions: [
        [
          ["What goes in the small bag?", "小袋子里放什么？"],
          ["Milk, sugar and vanilla", "牛奶、糖和香草"],
          [
            ["Ice and salt", "冰和盐"],
            ["Only water", "只有水"],
          ],
          ['"First, put the milk, sugar and vanilla in the small bag."', "先把牛奶、糖和香草放进小袋子里。"],
        ],
        [
          ["Why should you wear gloves?", "为什么要戴手套？"],
          ["The bag gets very cold", "袋子变得很冷"],
          [
            ["The bag gets very hot", "袋子变得很热"],
            ["The salt is dirty", "盐很脏"],
          ],
          ['"The bag gets very cold, so wear gloves or wrap it in a towel."', "袋子会变得很冷，所以要戴手套或者用毛巾包住。"],
        ],
        [
          ["What does the salt do?", "盐有什么作用？"],
          ["It makes the icy water much colder", "让冰水变得更冷"],
          [
            ["It makes the ice cream salty", "让冰淇淋变咸"],
            ["It makes the bag stronger", "让袋子更结实"],
          ],
          [
            '"When you add salt, the ice starts to melt, and the salty water becomes much colder than normal ice."',
            "加盐后，冰开始融化，咸水会比普通的冰冷得多。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-why-onions-make-you-cry",
      title: ["Why Onions Make You Cry", "切洋葱为什么会流泪"],
      body: `Onions are in food all over the world. They are in soups, salads, sauces and noodles. But cutting them can be a sad job. After a minute, your eyes start to hurt, and tears run down your face.

Why does this happen? An onion is made of millions of tiny cells. When the onion is whole, everything stays inside the cells. But when you cut it, the knife breaks many cells. Chemicals inside them mix together and make a new gas.

This gas floats up into the air and reaches your eyes. When it touches the water in your eyes, it makes them sting. Your eyes do not like this, so they make tears to wash the gas away. That is why you cry.

There are a few ways to cry less. First, use a sharp knife. A sharp knife does not break as many cells as a dull one. Second, put the onion in the fridge for thirty minutes before you cut it. Cold makes the chemicals slower. Third, cut the onion near an open window or a fan.

Cooked onions do not make you cry. Heat changes the chemicals, and the onion becomes soft and sweet.

So next time you cry over an onion, remember that it is only chemistry.`,
      glossed: [
        "onions",
        "onion",
        "sauces",
        "tears",
        "cells",
        "chemicals",
        "gas",
        "floats",
        "reaches",
        "sting",
        "sharp",
        "dull",
        "fridge",
        "fan",
        "chemistry",
      ],
      questions: [
        [
          ["What happens when you cut an onion?", "切洋葱时发生了什么？"],
          ["The knife breaks many cells", "刀切破了许多细胞"],
          [
            ["The onion gets hot", "洋葱变热了"],
            ["The onion grows", "洋葱长大了"],
          ],
          ['"But when you cut it, the knife breaks many cells."', "但切的时候，刀会切破许多细胞。"],
        ],
        [
          ["Why do your eyes make tears?", "眼睛为什么流泪？"],
          ["To wash the gas away", "为了把气体冲走"],
          [
            ["Because you are sad", "因为你伤心"],
            ["Because the onion is wet", "因为洋葱湿了"],
          ],
          ['"Your eyes do not like this, so they make tears to wash the gas away."', "眼睛不喜欢这样，所以流泪来把气体冲走。"],
        ],
        [
          ["Why should you put the onion in the fridge first?", "为什么要先把洋葱放进冰箱？"],
          ["Cold makes the chemicals slower", "低温让化学物质变慢"],
          [
            ["It makes the onion sweet", "让洋葱变甜"],
            ["It makes the onion bigger", "让洋葱变大"],
          ],
          ['"Cold makes the chemicals slower."', "低温会让化学物质变慢。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-from-bean-to-chocolate",
      title: ["From Bean to Chocolate", "从可可豆到巧克力"],
      body: `Chocolate starts its life on a tree. The cacao tree only grows in hot, wet places near the middle of the Earth. Today, more than half of all cacao comes from two countries in West Africa: Ivory Coast and Ghana.

The fruit of the tree is called a pod. It is about as big as a small football, and it can be yellow, orange or red. Inside each pod there are thirty to fifty beans in a sweet white fruit.

Farmers cut the pods off the trees by hand. They take out the beans and leave them in a pile for about a week. During this time, the beans change and start to get their chocolate taste. Then the farmers dry them in the sun.

The dry beans go to a factory. There, machines cook them, break them and turn them into a thick brown paste. This paste is very bitter. To make the chocolate we eat, factories add sugar, and often milk.

People in Central America were enjoying cacao more than three thousand years ago. They made a bitter drink, often with chili.

Many cacao farmers are poor, and some have never tasted chocolate. When you buy chocolate, you can look for a label that says the farmers got a fair price.`,
      names: ["Earth", "West", "Africa", "Ivory", "Coast", "Ghana", "Central", "America"],
      glossed: ["cacao", "pod", "pods", "orange", "pile", "factory", "factories", "thick", "paste", "bitter", "chili", "label", "fair"],
      questions: [
        [
          ["Where does more than half of all cacao come from?", "世界上一半以上的可可来自哪里？"],
          ["Two countries in West Africa", "西非的两个国家"],
          [
            ["China", "中国"],
            ["Europe", "欧洲"],
          ],
          [
            '"Today, more than half of all cacao comes from two countries in West Africa: Ivory Coast and Ghana."',
            "如今，世界上一半以上的可可来自西非的两个国家：科特迪瓦和加纳。",
          ],
        ],
        [
          ["How many beans are in each pod?", "每个豆荚里有多少颗豆？"],
          ["Thirty to fifty", "三十到五十颗"],
          [
            ["Two or three", "两三颗"],
            ["About five hundred", "大约五百颗"],
          ],
          [
            '"Inside each pod there are thirty to fifty beans in a sweet white fruit."',
            "每个豆荚里有三十到五十颗豆子，包在甜甜的白色果肉里。",
          ],
        ],
        [
          ["How did people in Central America first enjoy cacao?", "中美洲人最早怎样享用可可？"],
          ["As a bitter drink", "当作苦味饮料"],
          [
            ["As a sweet cake", "当作甜蛋糕"],
            ["As ice cream", "当作冰淇淋"],
          ],
          ['"They made a bitter drink, often with chili."', "他们做成一种苦味饮料，常常加辣椒。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-white-and-soft-tofu",
      title: ["How Tofu Is Made", "豆腐是怎么做的"],
      body: `Tofu is a soft white food made from soybeans. People in China have eaten it for more than one thousand years. Today it is popular all over the world, because it is cheap, healthy and full of protein.



First, the soybeans go into water for about ten hours. They get soft and much bigger.

Next, they are put in a machine with fresh water and made into a thick white liquid. In the past, people used a heavy stone wheel to do this.

Then the liquid is cooked for about fifteen minutes. After that, it goes through a cloth. The cloth keeps the hard parts of the beans, and what comes through is soy milk. You can drink it hot for breakfast.

To make tofu, the cook adds a special salt to the hot soy milk. In a few minutes, the milk starts to change. Soft white pieces form, like clouds in the water.

Finally, the cook puts these pieces into a box with a cloth and presses them. The water comes out, and the pieces become one block of tofu. The harder you press, the firmer the tofu.

Fresh tofu is delicious with a little soy sauce and green onion.`,
      names: ["China"],
      glossed: [
        "tofu",
        "soybeans",
        "soy",
        "popular",
        "protein",
        "thick",
        "liquid",
        "wheel",
        "cloth",
        "form",
        "presses",
        "block",
        "firmer",
        "delicious",
        "sauce",
        "onion",
      ],
      questions: [
        [
          ["What is tofu made from?", "豆腐是用什么做的？"],
          ["Soybeans", "大豆"],
          [
            ["Milk", "牛奶"],
            ["Rice", "大米"],
          ],
          ['"Tofu is a soft white food made from soybeans."', "豆腐是用大豆做的一种白色软食物。"],
        ],
        [
          ["How long do the soybeans stay in water?", "大豆要泡多久？"],
          ["About ten hours", "大约十个小时"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About ten days", "大约十天"],
          ],
          ['"First, the soybeans go into water for about ten hours."', "首先，把大豆泡在水里大约十个小时。"],
        ],
        [
          ["What does the cook add to the soy milk to make tofu?", "厨师在豆浆里加什么来做豆腐？"],
          ["A special salt", "一种特别的盐"],
          [
            ["Sugar", "糖"],
            ["Cheese", "奶酪"],
          ],
          ['"To make tofu, the cook adds a special salt to the hot soy milk."', "为了做豆腐，厨师在热豆浆里加一种特别的盐。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-rolling-sushi",
      title: ["Rolling Sushi at Home", "在家卷寿司"],
      body: `Sushi comes from Japan, and today people eat it all over the world. Many people think sushi means raw fish. But in fact, "sushi" is about the rice. The rice is cooked and then mixed with a little vinegar, sugar and salt.

About two hundred years ago, cooks in Tokyo started to sell fresh sushi in the street, like fast food. That is the sushi we know today.

You can make sushi rolls at home. You need sushi rice, sheets of dry seaweed and some fillings. Good fillings are cucumber, egg or cooked fish. You also need a small mat made of bamboo.

First, cook the rice and mix in the vinegar. Let it cool. Put a sheet of seaweed on the mat. With wet hands, spread a thin layer of rice over the seaweed. Leave a small space at the top.

Next, put a line of fillings across the middle of the rice. Then lift the mat and roll it forward. Press gently but firmly. Wet the empty top of the seaweed with a little water, so the roll stays closed.

Finally, cut the roll into six or eight pieces with a sharp, wet knife. Eat it with soy sauce.`,
      names: ["Japan", "Tokyo"],
      glossed: [
        "sushi",
        "raw",
        "vinegar",
        "rolls",
        "roll",
        "sheets",
        "sheet",
        "seaweed",
        "fillings",
        "cucumber",
        "mat",
        "spread",
        "layer",
        "lift",
        "gently",
        "firmly",
        "sharp",
        "soy",
        "sauce",
      ],
      questions: [
        [
          ['What is "sushi" really about?', "“寿司”真正指的是什么？"],
          ["The rice", "米饭"],
          [
            ["Raw fish", "生鱼"],
            ["Seaweed", "海苔"],
          ],
          ['"But in fact, "sushi" is about the rice."', "但事实上，“寿司”指的是米饭。"],
        ],
        [
          ["What do you need to roll the sushi?", "卷寿司需要什么？"],
          ["A small mat made of bamboo", "一张小竹帘"],
          [
            ["A big pot", "一口大锅"],
            ["A spoon", "一把勺子"],
          ],
          ['"You also need a small mat made of bamboo."', "你还需要一张竹子做的小帘子。"],
        ],
        [
          ["Why should you wet the empty top of the seaweed?", "为什么要把海苔空着的上端弄湿？"],
          ["So the roll stays closed", "让卷子粘住不散开"],
          [
            ["So it tastes better", "让它更好吃"],
            ["So it cooks faster", "让它熟得更快"],
          ],
          [
            '"Wet the empty top of the seaweed with a little water, so the roll stays closed."',
            "用一点水把海苔空着的上端弄湿，这样卷子就不会散开。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-travels-of-the-potato",
      title: ["The Travels of the Potato", "土豆的旅行"],
      body: `Potatoes are one of the most important foods in the world. But for a long time, people in Europe, Asia and Africa had never seen one.

The potato comes from the mountains of South America, in the country we now call Peru. People there grew potatoes thousands of years ago. Their potatoes had many colors: yellow, red, purple and even blue.

About five hundred years ago, Spanish sailors brought potatoes to Europe. At first, many people did not trust them. Some thought they were poisonous. But farmers soon learned that potatoes grow well in cold, poor soil. Other food plants do not. A small field of potatoes can feed a whole family.

Slowly, the potato traveled all over the world. Today, China grows more potatoes than any other country.

Every country cooks them in its own way. In Britain, people love chips. In Germany, people eat potato salad. In India, potatoes are cooked with spices. In the north of China, people cut them into thin pieces and fry them with vinegar.

One warning: do not eat potatoes that have turned green. The green part can make you ill. Keep them in a cool, dark place.`,
      names: ["Europe", "Asia", "Africa", "South", "America", "Peru", "Spanish", "China", "Britain", "Germany", "India"],
      glossed: [
        "potatoes",
        "potato",
        "purple",
        "sailors",
        "trust",
        "poisonous",
        "soil",
        "field",
        "chips",
        "spices",
        "fry",
        "vinegar",
        "warning",
      ],
      questions: [
        [
          ["Where does the potato come from?", "土豆来自哪里？"],
          ["The mountains of South America", "南美洲的山区"],
          [
            ["China", "中国"],
            ["Britain", "英国"],
          ],
          [
            '"The potato comes from the mountains of South America, in the country we now call Peru."',
            "土豆来自南美洲的山区，就是我们现在叫秘鲁的国家。",
          ],
        ],
        [
          ["Why did farmers like potatoes?", "农民为什么喜欢土豆？"],
          ["They grow well in cold, poor soil", "它们在寒冷贫瘠的土地上也长得好"],
          [
            ["They taste like sugar", "吃起来像糖"],
            ["They are blue", "它们是蓝色的"],
          ],
          [
            '"But farmers soon learned that potatoes grow well in cold, poor soil."',
            "但农民很快发现，土豆在寒冷贫瘠的土地上也能长得很好。",
          ],
        ],
        [
          ["Which potatoes should you not eat?", "哪种土豆不能吃？"],
          ["Potatoes that have turned green", "变绿的土豆"],
          [
            ["Potatoes from Peru", "秘鲁的土豆"],
            ["Small potatoes", "小土豆"],
          ],
          ['"One warning: do not eat potatoes that have turned green."', "提醒一句：不要吃变绿的土豆。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-soup-from-what-is-left",
      title: ["Soup from What Is Left", "用剩菜做汤"],
      body: `In many homes, a lot of food goes into the rubbish. Some vegetables get soft, some bread gets dry, and some rice is left after dinner. Around the world, about one third of all food is never eaten.

My grandmother hates to waste food. Every Friday, she opens the fridge and makes what she calls "Friday soup". It is different every week, but it is always good.

Here is how she does it.

First, she looks at what she has. Maybe half an onion, two carrots, a soft tomato, some cabbage and a little cooked chicken. Any vegetables can go in, but she cuts away any parts that are bad.

She cuts everything into small pieces. Then she heats a little oil in a big pot and cooks the onion for a few minutes. Next, she adds the hard vegetables, like carrots and potatoes, because they need more time. She adds water and a little salt and lets it cook for twenty minutes.

After that, she adds the soft vegetables, the chicken and any cooked rice or noodles. Five more minutes, and the soup is ready.

She serves it with dry bread cut into small squares and toasted in the pan.

"Good cooks do not need perfect food," she says. "They need ideas."`,
      glossed: ["rubbish", "third", "waste", "fridge", "onion", "carrots", "cabbage", "potatoes", "serves", "toasted", "pan", "perfect"],
      questions: [
        [
          ["How much of all food is never eaten?", "有多少食物从来没被吃掉？"],
          ["About one third", "大约三分之一"],
          [
            ["About one tenth", "大约十分之一"],
            ["About half", "大约一半"],
          ],
          ['"Around the world, about one third of all food is never eaten."', "事实上，全世界大约三分之一的食物从来没被吃掉。"],
        ],
        [
          ["Why does she add the hard vegetables first?", "她为什么先放硬的蔬菜？"],
          ["They need more time", "它们需要更长时间"],
          [
            ["They are bigger", "它们更大"],
            ["They taste better", "它们更好吃"],
          ],
          [
            '"Next, she adds the hard vegetables, like carrots and potatoes, because they need more time."',
            "接着，她放硬的蔬菜，比如胡萝卜和土豆，因为它们需要更长时间。",
          ],
        ],
        [
          ["What does she serve with the soup?", "她配汤吃什么？"],
          ["Dry bread toasted in the pan", "在锅里烤过的干面包"],
          [
            ["Ice cream", "冰淇淋"],
            ["Fresh fruit", "新鲜水果"],
          ],
          [
            '"She serves it with dry bread cut into small squares and toasted in the pan."',
            "她把干面包切成小方块，在锅里烤一下，配着汤吃。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-strawberry-jam",
      title: ["Summer in a Jar", "瓶子里的夏天"],
      body: `In June, the strawberries in the garden of my grandmother are ready all at once. There are too many to eat, so every year we make jam. When we open a jar in winter, it tastes like summer.

People have made jam for hundreds of years. Before fridges, it was a way to keep fruit for a long time. The secret is sugar. When there is a lot of sugar, the tiny living things that make food go bad cannot grow.

You need one kilo of strawberries, about eight hundred grams of sugar and the juice of one lemon. You also need clean glass jars with lids.

First, wash the strawberries and take off the green leaves. Put them in a big pot with the sugar and leave them for an hour. The sugar pulls out the juice.

Then add the lemon juice and cook the fruit. When it boils, keep it bubbling for about fifteen minutes. Be very careful, because hot jam can burn badly. Stir it often.

How do you know it is ready? Put a little jam on a cold plate. Wait one minute and push it with your finger. If it makes small lines, it is ready.

Pour the hot jam into the jars and close them.`,
      glossed: ["jar", "jars", "strawberries", "jam", "fridges", "grams", "lemon", "lids", "boils", "bubbling", "stir", "pour"],
      questions: [
        [
          ["Why did people make jam before fridges?", "没有冰箱以前人们为什么做果酱？"],
          ["To keep fruit for a long time", "为了让水果保存很久"],
          [
            ["Because sugar was cheap", "因为糖便宜"],
            ["Because fruit was bad", "因为水果坏了"],
          ],
          ['"Before fridges, it was a way to keep fruit for a long time."', "在有冰箱以前，这是长时间保存水果的方法。"],
        ],
        [
          ["What does the sugar do at first?", "糖一开始有什么作用？"],
          ["It pulls out the juice", "把果汁析出来"],
          [
            ["It makes the fruit hard", "让水果变硬"],
            ["It makes the fruit green", "让水果变绿"],
          ],
          ['"The sugar pulls out the juice."', "糖会把果汁析出来。"],
        ],
        [
          ["How do you know the jam is ready?", "怎么知道果酱做好了？"],
          ["It makes small lines on a cold plate", "在冷盘子上推时出现小褶皱"],
          [
            ["It turns black", "它变黑了"],
            ["It smells like lemon", "闻起来像柠檬"],
          ],
          ['"If it makes small lines, it is ready."', "如果出现小褶皱，就做好了。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-perfect-sandwich",
      title: ["The Perfect Sandwich", "完美的三明治"],
      body: `On Saturday, our class had a picnic in the park, and everyone had to bring a sandwich. I wanted to make the best sandwich in the class, so on Friday evening I asked my dad for help.

"A good sandwich needs four things," Dad said. "Good bread, something soft, something tasty and something fresh."

We went to the shop together. We bought brown bread, cheese, chicken and a big red tomato. At home, Dad showed me how to put a thin layer of butter on the bread. "The butter stops the bread from getting wet," he said.

Next, I put on the chicken and the cheese. Then I cut the tomato into thin pieces. Dad said, "Don't put the tomato next to the bread. Put it between the cheese and the chicken." Last, I added some green leaves. I closed the sandwich and cut it into four triangles.

The next day at the picnic, my friends looked at my sandwich. "It looks great!" said Lily. I gave her one triangle. She tried it and smiled. "Can you make one for me next time?" she asked.

Now I make sandwiches every weekend. It is easy, but it is also a kind of art.`,
      names: ["Lily"],
      glossed: ["triangle", "sandwich", "sandwiches", "layer", "triangles", "tasty"],
      questions: [
        [
          ["Why did Dad put butter on the bread?", "爸爸为什么在面包上抹黄油？"],
          ["To stop the bread from getting wet", "防止面包变湿"],
          [
            ["To make it sweet", "让它变甜"],
            ["To make it hot", "让它变热"],
          ],
          ['"The butter stops the bread from getting wet," he said.', '他说："黄油能防止面包变湿。"'],
        ],
        [
          ["Where did the writer put the tomato?", "作者把番茄放在哪里？"],
          ["Between the cheese and the chicken", "在奶酪和鸡肉之间"],
          [
            ["Next to the bread", "紧挨着面包"],
            ["On top of the leaves", "在菜叶上面"],
          ],
          ['"Put it between the cheese and the chicken."', "把它放在奶酪和鸡肉之间。"],
        ],
        [
          ["What did Lily ask?", "莉莉问了什么？"],
          ["If the writer could make one for her next time", "作者下次能不能给她做一个"],
          [
            ["Where the shop was", "商店在哪里"],
            ["If she could have the bread", "她能不能要那块面包"],
          ],
          ['"Can you make one for me next time?" she asked.', '她问："下次你能给我做一个吗？"'],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-perfect-boiled-egg",
      title: ["The Perfect Boiled Egg", "完美的煮鸡蛋"],
      body: `A boiled egg seems like the easiest food in the world. But many people get it wrong.

Here is how to get it right.

First, take the eggs out of the fridge a few minutes before you start. A very cold egg can break when it goes into hot water.

Fill a pot with water and bring it to the boil. Then use a big spoon to put the eggs in gently, one by one. Turn the heat down a little, so the water bubbles softly.

Now watch the clock. The time depends on how you like your egg. For a soft egg, with a runny yellow middle, cook it for about six minutes. For a hard egg, cook it for about ten minutes.

Do not cook it for too long. If you do, the yellow gets dry, and a grey-green ring forms around it.

When the time is up, take the eggs out and put them in a bowl of very cold water. This stops the cooking at once. It also makes the shell easier to take off.

There is one more secret: eggs that are a week or two old are easier to peel than very fresh ones.`,
      glossed: [
        "boiled",
        "fridge",
        "boil",
        "gently",
        "bubbles",
        "softly",
        "depends",
        "runny",
        "grey-green",
        "ring",
        "forms",
        "shell",
        "peel",
      ],
      questions: [
        [
          ["Why should you take the eggs out of the fridge first?", "为什么要先把鸡蛋从冰箱里拿出来？"],
          ["A very cold egg can break in hot water", "很冰的鸡蛋放进热水会裂开"],
          [
            ["Cold eggs taste bad", "冷鸡蛋不好吃"],
            ["Cold eggs cook too fast", "冷鸡蛋熟得太快"],
          ],
          ['"A very cold egg can break when it goes into hot water."', "很冰的鸡蛋放进热水里会裂开。"],
        ],
        [
          ["How long should you cook a soft egg?", "溏心蛋要煮多久？"],
          ["About six minutes", "大约六分钟"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About one minute", "大约一分钟"],
          ],
          ['"For a soft egg, with a runny yellow middle, cook it for about six minutes."', "想吃蛋黄流心的溏心蛋，就煮大约六分钟。"],
        ],
        [
          ["Why do you put the eggs in cold water?", "为什么要把鸡蛋放进冷水？"],
          ["It stops the cooking", "让鸡蛋停止继续变熟"],
          [
            ["It makes them sweet", "让它们变甜"],
            ["It cleans them", "把它们洗干净"],
          ],
          ['"This stops the cooking at once."', "这样可以让鸡蛋不再继续变熟。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-secret-of-good-rice",
      title: ["The Secret of Good Rice", "煮好米饭的秘诀"],
      body: `Rice is the most important food for more than half of the people in the world. Many people cook it badly. My grandmother cooks perfect rice every day, so I asked her for her secret.

"There are three steps," she said. "Wash, measure and wait."

First, she puts the rice in a bowl and washes it in cold water. She moves it around with her hand, and the water turns white. She pours the water away and does it two or three more times, until the water is almost clear. "This takes away the dust and makes the rice less sticky," she said.

Next, she measures the water. For white rice, she uses a little more water than rice. She has an old trick: she puts her finger on top of the rice, and the water should come up to the first line on her finger.

Then she cooks it. When the water boils, she turns the heat down very low and puts the lid on. "Never open the lid," she said. After fifteen minutes, she turns off the heat. But she still does not open it. She waits ten more minutes. This is the most important step, because the rice finishes cooking in its own steam.

When she opens the lid, the rice is soft, white and perfect.`,
      glossed: ["measure", "measures", "pours", "dust", "sticky", "trick", "boils", "lid", "steam"],
      questions: [
        [
          ["Why does Grandma wash the rice?", "奶奶为什么要洗米？"],
          ["To take away the dust and make it less sticky", "去掉灰尘，让米饭不那么黏"],
          [
            ["To make it cook faster", "让它熟得更快"],
            ["To make it sweet", "让它变甜"],
          ],
          ['"This takes away the dust and makes the rice less sticky," she said.', '她说："这样能去掉灰尘，让米饭不那么黏。"'],
        ],
        [
          ["How does she measure the water?", "她怎样量水？"],
          ["With her finger on top of the rice", "把手指放在米上量"],
          [
            ["With a big cup", "用一个大杯子"],
            ["She does not measure it", "她不量"],
          ],
          [
            '"She puts her finger on top of the rice, and the water should come up to the first line on her finger."',
            "她把手指放在米上，水应该到手指的第一道纹。",
          ],
        ],
        [
          ["What is the most important step?", "最重要的一步是什么？"],
          ["Waiting ten more minutes with the lid on", "盖着盖子再等十分钟"],
          [
            ["Opening the lid many times", "多次打开盖子"],
            ["Adding salt", "加盐"],
          ],
          [
            '"She waits ten more minutes. This is the most important step, because the rice finishes cooking in its own steam."',
            "她再等十分钟。这是最重要的一步，因为米饭靠自己的蒸汽焖熟。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-making-yogurt-at-home",
      title: ["Making Yogurt at Home", "在家做酸奶"],
      body: `Yogurt is milk that has been changed by tiny living things called bacteria. These are good bacteria. They eat the sugar in milk and turn it into an acid. The acid makes the milk thick and gives yogurt its sour taste.

People have eaten yogurt for thousands of years, especially in central Asia, the Middle East and India. Today it is popular all over the world.

You can make yogurt at home. You only need milk and a little yogurt from the shop. The shop yogurt has the bacteria you need.

First, heat one liter of milk in a pot until it is almost boiling. Then let it cool until it is warm, but not hot. If you can keep your finger in it for ten seconds, it is right. If the milk is too hot, it will kill the bacteria.

Next, mix two big spoons of yogurt into the warm milk. Pour it into a clean jar and close it.

Now the bacteria need time and warmth. Wrap the jar in a towel and leave it in a warm place for about eight hours, or overnight.

In the morning, the milk will be thick. Put it in the fridge. Save two spoons of your yogurt to make the next jar.`,
      names: ["Asia", "Middle", "East", "India"],
      glossed: [
        "yogurt",
        "bacteria",
        "acid",
        "thick",
        "sour",
        "especially",
        "central",
        "popular",
        "liter",
        "boiling",
        "pour",
        "jar",
        "warmth",
        "wrap",
        "towel",
        "overnight",
        "fridge",
      ],
      questions: [
        [
          ["What do the bacteria do?", "细菌有什么作用？"],
          ["They turn the sugar in milk into an acid", "把牛奶里的糖变成酸"],
          [
            ["They make the milk sweet", "让牛奶变甜"],
            ["They make the milk hot", "让牛奶变热"],
          ],
          ['"They eat the sugar in milk and turn it into an acid."', "它们吃掉牛奶里的糖，把它变成酸。"],
        ],
        [
          ["What happens if the milk is too hot?", "牛奶太热会怎样？"],
          ["It will kill the bacteria", "会杀死细菌"],
          [
            ["It will be sweeter", "会更甜"],
            ["It will be ready faster", "会更快做好"],
          ],
          ['"If the milk is too hot, it will kill the bacteria."', "如果牛奶太热，会杀死细菌。"],
        ],
        [
          ["Why should you save two spoons of yogurt?", "为什么要留两勺酸奶？"],
          ["To make the next jar", "用来做下一瓶"],
          [
            ["To give to a friend", "送给朋友"],
            ["To clean the jar", "洗瓶子"],
          ],
          ['"Save two spoons of your yogurt to make the next jar."', "留两勺你做的酸奶，用来做下一瓶。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-homemade-yogurt",
      title: ["Homemade Yogurt", "自制酸奶"],
      body: `Yogurt is a food made from milk. People have eaten it for thousands of years, from Turkey and India to Mongolia and China. Did you know that you can make it at home? You only need two things: milk and a little yogurt.

Yogurt is made by tiny living things called bacteria. Some bacteria make people ill, but the bacteria in yogurt are good for us. They eat the sugar in milk and turn it into an acid. The acid makes the milk thick and a little sour.

Here is how my mom makes it. First, she heats one liter of milk until it is almost boiling. Then she lets it cool until it is warm, like a bath. If it is too hot, it will kill the bacteria. Next, she mixes in two spoons of yogurt from the shop. This yogurt has the bacteria in it.

She pours the milk into a clean glass pot with a lid. She wraps the pot in a thick towel and puts it in a warm place, such as near the oven. Then she waits for about eight hours, or all night.

In the morning, the milk has turned into thick, white yogurt! She puts it in the fridge. Remember to keep two spoons for the next time.`,
      names: ["Turkey", "India", "Mongolia", "China"],
      glossed: [
        "yogurt",
        "homemade",
        "bacteria",
        "acid",
        "sour",
        "liter",
        "boiling",
        "spoons",
        "pours",
        "lid",
        "wraps",
        "towel",
        "oven",
        "fridge",
        "honey",
      ],
      questions: [
        [
          ["What makes milk turn into yogurt?", "是什么让牛奶变成酸奶？"],
          ["Tiny living things called bacteria", "叫做细菌的微小生物"],
          [
            ["Sugar and salt", "糖和盐"],
            ["Very cold water", "很冷的水"],
          ],
          ['"Yogurt is made by tiny living things called bacteria."', "酸奶是由叫做细菌的微小生物制成的。"],
        ],
        [
          ["Why must the milk not be too hot?", "牛奶为什么不能太烫？"],
          ["It will kill the bacteria", "会杀死细菌"],
          [
            ["It will become cheese", "会变成奶酪"],
            ["It will burn the pot", "会烧坏锅"],
          ],
          ['"If it is too hot, it will kill the bacteria."', "如果太烫，就会杀死细菌。"],
        ],
        [
          ["How long does she wait?", "她等多久？"],
          ["About eight hours", "大约八个小时"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About three days", "大约三天"],
          ],
          ['"Then she waits for about eight hours, or all night."', "然后她等大约八个小时，或者一整夜。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-barbecue-in-the-park",
      title: ["A Barbecue in the Park", "公园里的烧烤"],
      body: `On sunny weekends, many families have a barbecue. They cook food outside over a fire. People in many countries love it, from Australia to Argentina and South Korea.

The most common fuel is charcoal. It looks like black stones, but it is made from wood. It burns slowly and gives a strong, steady heat. When you light it, do not start cooking at once. Wait until the flames are gone and the charcoal is covered in white or grey ash. This can take twenty or thirty minutes. Then the heat is right.

You can cook many things on a barbecue: meat, chicken, fish, corn, peppers and mushrooms. Cut meat into small pieces, or put it on sticks, so it cooks evenly. Turn the food often so that it does not burn. Fish can break easily, so cook it in foil.

There are some important safety rules. Always have an adult near the fire. Keep children and pets away from it. Never use a barbecue inside a house or a tent, because it makes a dangerous gas. When you finish, pour water on the charcoal to make sure the fire is completely out.

Then sit down in the sun, eat and enjoy the smell of the smoke.`,
      names: ["Australia", "Argentina", "South", "Korea"],
      glossed: [
        "grey",
        "barbecue",
        "fuel",
        "charcoal",
        "burns",
        "steady",
        "flames",
        "ash",
        "corn",
        "peppers",
        "mushrooms",
        "sticks",
        "evenly",
        "burn",
        "foil",
        "rules",
        "adult",
        "tent",
        "gas",
        "pour",
        "completely",
        "smell",
        "smoke",
      ],
      questions: [
        [
          ["What is charcoal made from?", "木炭是用什么做的？"],
          ["Wood", "木头"],
          [
            ["Black stones", "黑石头"],
            ["Oil", "油"],
          ],
          ['"It looks like black stones, but it is made from wood."', "它看起来像黑石头，其实是用木头做的。"],
        ],
        [
          ["When is the charcoal ready for cooking?", "木炭什么时候可以用来烤东西？"],
          ["When it is covered in white or grey ash", "表面盖满白色或灰色的灰时"],
          [
            ["As soon as you light it", "一点着就可以"],
            ["When the flames are very high", "火焰很高的时候"],
          ],
          [
            '"Wait until the flames are gone and the charcoal is covered in white or grey ash."',
            "要等到火焰没了，木炭表面盖满白色或灰色的灰。",
          ],
        ],
        [
          ["Why should you never use a barbecue inside?", "为什么不能在室内烧烤？"],
          ["It makes a dangerous gas", "会产生危险的气体"],
          [
            ["It is too noisy", "太吵了"],
            ["The food tastes bad", "食物味道不好"],
          ],
          [
            '"Never use a barbecue inside a house or a tent, because it makes a dangerous gas."',
            "绝不要在房子或帐篷里烧烤，因为会产生危险的气体。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-smoothie-for-breakfast",
      title: ["A Smoothie for Breakfast", "早餐奶昔"],
      body: `Every morning, my brother and I are in a hurry. We often do not have time for a big breakfast. So last month, my mom bought a blender, and now we make smoothies.

A smoothie is a thick, cold drink made from fruit. You put the fruit into the blender with some milk, yogurt or juice. The blender turns very fast and mixes everything until it is smooth. That is why it is called a smoothie.

My favorite smoothie is banana and strawberry. Here is how I make it. I cut one banana into pieces. I wash six strawberries and take off the green leaves. I put the fruit into the blender with a cup of milk and two spoons of yogurt. Then I close the lid and press the button for about thirty seconds. It is ready!

You can also add other things. My brother likes to add a spoon of peanut butter. My mom adds some oats, so the smoothie keeps her full until lunch. In summer, we add some ice to make it colder.

Smoothies are a quick way to eat more fruit. But our doctor says it is still good to eat whole fruit too, because chewing is good for your teeth.`,
      glossed: [
        "smoothie",
        "smoothies",
        "blender",
        "yogurt",
        "banana",
        "strawberry",
        "strawberries",
        "spoons",
        "lid",
        "peanut",
        "oats",
        "chewing",
      ],
      questions: [
        [
          ["Why did Mom buy a blender?", "妈妈为什么买了搅拌机？"],
          ["They often did not have time for a big breakfast", "他们常常没时间吃丰盛的早餐"],
          [
            ["She wanted to make soup", "她想做汤"],
            ["The old one was broken", "旧的坏了"],
          ],
          [
            '"We often do not have time for a big breakfast. So last month, my mom bought a blender."',
            "我们常常没时间吃丰盛的早餐，所以上个月妈妈买了一台搅拌机。",
          ],
        ],
        [
          ["Why does Mom add oats?", "妈妈为什么加燕麦？"],
          ["So the smoothie keeps her full until lunch", "让奶昔使她饱到午饭"],
          [
            ["To make it sweet", "让它变甜"],
            ["To make it cold", "让它变凉"],
          ],
          ['"My mom adds some oats, so the smoothie keeps her full until lunch."', "妈妈加一些燕麦，这样奶昔能让她饱到午饭。"],
        ],
        [
          ["What does the doctor say?", "医生说了什么？"],
          ["It is still good to eat whole fruit too", "吃完整的水果也很好"],
          [
            ["Never eat smoothies", "永远别喝奶昔"],
            ["Only drink milk", "只喝牛奶"],
          ],
          [
            '"Our doctor says it is still good to eat whole fruit too, because chewing is good for your teeth."',
            "医生说吃完整的水果也很好，因为咀嚼对牙齿有益。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-hot-chili-pepper",
      title: ["The Hot Chili Pepper", "火辣的辣椒"],
      body: `Some people love spicy food. Others cannot eat even a little. The thing that makes food hot is usually the chili pepper.

Chili peppers come from Central and South America. People there have eaten them for more than six thousand years. After Columbus went to America in 1492, traders took chili peppers to Europe, Africa and Asia. They grew easily in hot countries. Today, it is hard to imagine food in Sichuan, Hunan, Thailand or India without them. But five hundred years ago, nobody in China had ever tasted a chili!

Why is a chili hot? It has a chemical called capsaicin. When you eat it, capsaicin tells your mouth that it is burning, even though it is not really hot. Your face may go red, your eyes may water, and your nose may run.

If your mouth is on fire, do not drink water. Water does not help much. Milk or yogurt is better, because it washes the capsaicin away. Eating rice or bread also helps.

Some chilies are much hotter than others. Small chilies are often hotter than big ones. Scientists use a special scale to measure how hot a chili is. Some of the hottest chilies in the world are hundreds of times hotter than a normal green chili.`,
      names: ["Central", "South", "America", "Columbus", "Europe", "Africa", "Asia", "Sichuan", "Hunan", "Thailand", "India", "China"],
      glossed: ["chili", "chilies", "pepper", "peppers", "spicy", "traders", "chemical", "capsaicin", "yogurt", "scale", "measure"],
      questions: [
        [
          ["Where do chili peppers come from?", "辣椒原产于哪里？"],
          ["Central and South America", "中美洲和南美洲"],
          [
            ["Sichuan", "四川"],
            ["India", "印度"],
          ],
          ['"Chili peppers come from Central and South America."', "辣椒原产于中美洲和南美洲。"],
        ],
        [
          ["What makes a chili hot?", "是什么让辣椒辣？"],
          ["A chemical called capsaicin", "一种叫辣椒素的化学物质"],
          [
            ["The sun", "太阳"],
            ["Salt", "盐"],
          ],
          ['"It has a chemical called capsaicin."', "它含有一种叫辣椒素的化学物质。"],
        ],
        [
          ["What should you drink if your mouth is on fire?", "嘴里辣得冒火时应该喝什么？"],
          ["Milk or yogurt", "牛奶或酸奶"],
          [
            ["Cold water", "冷水"],
            ["Hot tea", "热茶"],
          ],
          ['"Milk or yogurt is better, because it washes the capsaicin away."', "牛奶或酸奶更好，因为能把辣椒素冲走。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-simple-tomato-sauce",
      title: ["A Simple Tomato Sauce", "简单的番茄酱汁"],
      body: `Pasta with tomato sauce is one of the most famous dishes from Italy. But tomatoes did not always grow in Italy. They first came from South America. Spanish sailors brought them to Europe about five hundred years ago. At first, many people thought tomatoes were dangerous to eat! Today, Italian cooking is not the same without them.

You can make a simple tomato sauce at home in about thirty minutes.

You need: one tin of tomatoes, or six fresh ones, two cloves of garlic, two spoons of olive oil, a little salt and some fresh basil leaves.

First, cut the garlic into very thin pieces. Heat the oil in a pan over a low heat. Add the garlic and cook it for one minute. Do not let it go brown, or it will taste bitter.

Next, add the tomatoes. If they are fresh, cut them into small pieces first. Add a little salt. Let the sauce cook slowly for twenty minutes. Stir it from time to time. It will become thick and red.

While the sauce cooks, boil the pasta in a big pot of salty water.

Finally, tear the basil leaves into the sauce, mix in the pasta and serve it hot.`,
      names: ["Italy", "South", "America", "Spanish", "Europe", "Italian"],
      glossed: [
        "sauce",
        "pasta",
        "dishes",
        "sailors",
        "tin",
        "cloves",
        "garlic",
        "olive",
        "basil",
        "bitter",
        "stir",
        "thick",
        "boil",
        "salty",
        "tear",
        "serve",
      ],
      questions: [
        [
          ["Where did tomatoes first come from?", "番茄最早来自哪里？"],
          ["South America", "南美洲"],
          [
            ["Italy", "意大利"],
            ["China", "中国"],
          ],
          ['"They first came from South America."', "它们最早来自南美洲。"],
        ],
        [
          ["Why should you not let the garlic go brown?", "为什么不要让大蒜变成褐色？"],
          ["It will taste bitter", "会变苦"],
          [
            ["It will smell sweet", "闻起来会发甜"],
            ["It will be too soft", "会太软"],
          ],
          ['"Do not let it go brown, or it will taste bitter."', "不要让它变成褐色，否则会发苦。"],
        ],
        [
          ["How long should the sauce cook slowly?", "酱汁要慢慢煮多久？"],
          ["Twenty minutes", "二十分钟"],
          [
            ["One minute", "一分钟"],
            ["Two hours", "两个小时"],
          ],
          ['"Let the sauce cook slowly for twenty minutes."', "让酱汁慢慢煮二十分钟。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-kimchi-for-the-winter",
      title: ["Kimchi for the Winter", "过冬的泡菜"],
      body: `In Korea, almost every meal comes with kimchi. Kimchi is a spicy, sour dish of vegetables, usually cabbage. Koreans eat it with rice, in soup, in fried rice and even on pizza. Every family makes it in its own way.

Kimchi is not cooked. It is made by fermentation. This means good bacteria slowly change the vegetables. They make the kimchi sour, and they keep it from going bad. In the past, this was very important. Fresh vegetables did not grow in the cold Korean winter, so families needed food that could last for months.

Every autumn, families and neighbors make a lot of kimchi together. This is called kimjang. Many people come to one house and work all day. First, they cut the cabbages in half and cover them with salt. The next day, they wash them and spread a red paste on every leaf. The paste is made of red pepper, garlic, ginger, fish sauce and other things. Then they press the cabbages into big jars.

Kimjang is not only about food. It is a time to share and help each other. Families give kimchi to neighbors who cannot make their own. In 2013, kimjang was added to a world list of important traditions.`,
      names: ["Korea", "Koreans", "Korean"],
      glossed: [
        "kimchi",
        "spicy",
        "sour",
        "dish",
        "cabbage",
        "fermentation",
        "bacteria",
        "kimjang",
        "cabbages",
        "spread",
        "paste",
        "pepper",
        "garlic",
        "ginger",
        "sauce",
        "press",
        "jars",
        "traditions",
      ],
      questions: [
        [
          ["How is kimchi made?", "泡菜是怎么做的？"],
          ["Good bacteria slowly change the vegetables", "有益细菌慢慢改变蔬菜"],
          [
            ["It is fried in oil", "用油炸"],
            ["It is boiled for hours", "煮几个小时"],
          ],
          ['"This means good bacteria slowly change the vegetables."', "这意味着有益的细菌慢慢改变蔬菜。"],
        ],
        [
          ["Why was kimchi important in the past?", "过去泡菜为什么很重要？"],
          ["Fresh vegetables did not grow in winter", "冬天长不出新鲜蔬菜"],
          [
            ["It was very cheap to buy", "买起来很便宜"],
            ["Children liked it more than rice", "孩子比起米饭更喜欢它"],
          ],
          [
            '"Fresh vegetables did not grow in the cold Korean winter, so families needed food that could last for months."',
            "寒冷的韩国冬天长不出新鲜蔬菜，所以家家户户需要能放几个月的食物。",
          ],
        ],
        [
          ["What is kimjang?", "“腌制越冬泡菜”是什么？"],
          ["Making kimchi together in autumn", "秋天大家一起做泡菜"],
          [
            ["A kind of red pepper", "一种红辣椒"],
            ["A big jar", "一个大罐子"],
          ],
          ['"Every autumn, families and neighbors make a lot of kimchi together."', "每年秋天，家人和邻居一起做很多泡菜。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-dip-made-of-chickpeas",
      title: ["A Dip Made of Chickpeas", "鹰嘴豆泥"],
      body: `Hummus is a thick, soft dip made from chickpeas. It is very popular in the Middle East, in countries like Lebanon, Syria, Israel and Jordan. Today, you can buy it in supermarkets all over the world. But it is easy and cheap to make at home.

Chickpeas are round, pale beans with a nutty taste. They are full of protein, so hummus is a healthy food. People eat it with warm flat bread, with vegetables or in sandwiches.

To make hummus, you need: one tin of chickpeas, three spoons of tahini, which is a paste made from sesame seeds, the juice of one lemon, one small clove of garlic, a little salt and some olive oil.

First, open the tin and pour away the water. Keep a few spoons of the water. Put the chickpeas, tahini, lemon juice, garlic and salt in a blender. Blend everything for about two minutes. If it is too thick, add a little of the water from the tin. Taste it. Does it need more lemon or salt?

Put the hummus in a bowl. Make a circle in the top with the back of a spoon. Pour a little olive oil into it.

Your hummus can stay in the fridge for four days.`,
      names: ["Middle", "East", "Lebanon", "Syria", "Israel", "Jordan"],
      glossed: [
        "dip",
        "chickpeas",
        "hummus",
        "thick",
        "popular",
        "supermarkets",
        "pale",
        "beans",
        "nutty",
        "protein",
        "tin",
        "tahini",
        "paste",
        "sesame",
        "seeds",
        "juice",
        "clove",
        "garlic",
        "olive",
        "pour",
        "blender",
        "blend",
        "circle",
        "fridge",
      ],
      questions: [
        [
          ["What is hummus made from?", "鹰嘴豆泥是用什么做的？"],
          ["Chickpeas", "鹰嘴豆"],
          [
            ["Potatoes", "土豆"],
            ["Rice", "米"],
          ],
          ['"Hummus is a thick, soft dip made from chickpeas."', "鹰嘴豆泥是用鹰嘴豆做的又浓又软的蘸酱。"],
        ],
        [
          ["What is tahini?", "芝麻酱是什么？"],
          ["A paste made from sesame seeds", "用芝麻做的酱"],
          [
            ["A kind of bread", "一种面包"],
            ["A green vegetable", "一种绿色蔬菜"],
          ],
          ['"three spoons of tahini, which is a paste made from sesame seeds"', "三勺用芝麻做的酱"],
        ],
        [
          ["What should you do if the hummus is too thick?", "鹰嘴豆泥太稠怎么办？"],
          ["Add a little water from the tin", "加一点罐头里的水"],
          [
            ["Add more chickpeas", "加更多鹰嘴豆"],
            ["Put it in the fridge", "放进冰箱"],
          ],
          ['"If it is too thick, add a little of the water from the tin."', "如果太稠，就加一点罐头里的水。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-a-cup-of-tea",
      title: ["A Cup of Tea", "一杯茶"],
      body: `After water, tea is the most popular drink in the world. People in China have drunk it for thousands of years. There is an old story that an emperor called Shennong was boiling water under a tree when some leaves fell into his pot. He tasted the water and liked it.

All real tea comes from one plant, the tea bush. The different teas, such as green, black and oolong, come from the same leaves. The difference is in how the leaves are prepared. For green tea, the leaves are heated soon after picking, so they stay green. For black tea, the leaves are left in the air for some time, and they turn dark.

My grandpa says there is an art to making tea. For green tea, the water should not be too hot, or the tea will taste bitter. He waits a few minutes after the water boils. He uses a small glass cup so that he can watch the leaves move and open in the water.

Tea spread from China to Japan, Europe and the rest of the world. In Britain, many people drink black tea with milk. In Morocco, people drink green tea with fresh mint and lots of sugar.`,
      names: ["China", "Shennong", "Japan", "Europe", "Britain", "Morocco"],
      glossed: ["emperor", "boiling", "bush", "oolong", "prepared", "bitter", "boils", "glass", "mint"],
      questions: [
        [
          ["What does the old story say about the first cup of tea?", "古老的故事怎样讲第一杯茶？"],
          ["Leaves fell into an emperor's pot of boiling water", "树叶落入一位皇帝烧开水的锅里"],
          [
            ["A farmer found it in a shop", "一个农民在店里发现了它"],
            ["It came from Britain", "它来自英国"],
          ],
          [
            '"An emperor called Shennong was boiling water under a tree when some leaves fell into his pot."',
            "一位叫神农的皇帝在树下烧水，一些叶子落进了他的锅里。",
          ],
        ],
        [
          ["Why does green tea stay green?", "绿茶为什么保持绿色？"],
          ["The leaves are heated soon after picking", "采摘后很快加热"],
          [
            ["The leaves are painted", "叶子被染色"],
            ["The leaves are left in the air", "叶子被放在空气中"],
          ],
          [
            '"For green tea, the leaves are heated soon after picking, so they stay green."',
            "做绿茶时，叶子采摘后很快加热，所以保持绿色。",
          ],
        ],
        [
          ["How do people in Morocco drink tea?", "摩洛哥人怎样喝茶？"],
          ["Green tea with fresh mint and lots of sugar", "加新鲜薄荷和很多糖的绿茶"],
          [
            ["Black tea with milk", "加牛奶的红茶"],
            ["Cold tea with ice", "加冰的冷茶"],
          ],
          ['"In Morocco, people drink green tea with fresh mint and lots of sugar."', "在摩洛哥，人们喝加新鲜薄荷和很多糖的绿茶。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-rice-in-a-wide-pan",
      title: ["Rice in a Wide Pan", "平底锅里的米饭"],
      body: `Paella is a famous rice dish from Spain. It comes from Valencia, on the east coast. The land there is good for growing rice. Long ago, farmers cooked paella outside over a wood fire, and they ate it straight from the pan.

The name "paella" comes from the pan itself. It is very wide and flat, with two handles. The rice cooks in a thin layer, so every grain gets the same heat and taste.

The first paella was made with things that farmers had near them: rice, chicken, rabbit, beans and sometimes snails. Near the sea, people made paella with fish, shrimps and other seafood. Today every town has its own paella.

Paella usually gets its yellow color from saffron. Saffron is a spice that comes from a flower. It is one of the most expensive spices in the world.

Paella is not like fried rice. You must not stir it after you add the water. If you do, it will become sticky. At the end, the rice at the bottom of the pan becomes a little brown and crispy. Many people think this is the best part. In Spanish, it has its own name: the socarrat.

Paella is a dish for sharing. Families put the pan in the middle of the table.`,
      names: ["Spain", "Valencia", "Spanish"],
      glossed: [
        "paella",
        "dish",
        "east",
        "coast",
        "straight",
        "pan",
        "handles",
        "layer",
        "grain",
        "beans",
        "snails",
        "shrimps",
        "seafood",
        "saffron",
        "spice",
        "spices",
        "stir",
        "sticky",
        "crispy",
        "socarrat",
      ],
      questions: [
        [
          ["Where does paella come from?", "西班牙海鲜饭来自哪里？"],
          ["Valencia, in Spain", "西班牙的瓦伦西亚"],
          [
            ["Italy", "意大利"],
            ["Mexico", "墨西哥"],
          ],
          ['"It comes from Valencia, on the east coast."', "它来自东海岸的瓦伦西亚。"],
        ],
        [
          ["What gives paella its yellow color?", "西班牙海鲜饭的黄色来自什么？"],
          ["Saffron", "藏红花"],
          [
            ["Egg", "鸡蛋"],
            ["Lemon", "柠檬"],
          ],
          ['"Paella usually gets its yellow color from saffron."', "西班牙海鲜饭的黄色通常来自藏红花。"],
        ],
        [
          ["What happens if you stir paella after you add water?", "加水后搅拌会怎样？"],
          ["It will become sticky", "会变黏"],
          [
            ["It will burn", "会烧焦"],
            ["It will turn green", "会变绿"],
          ],
          ['"If you do, it will become sticky."', "如果你搅了，它会变黏。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-road-of-spices",
      title: ["The Road of Spices", "香料之路"],
      body: `Open the kitchen cupboard, and you will probably find some spices: black pepper, cinnamon, maybe chili or ginger. Today, they are cheap and easy to buy. But for most of history, spices were some of the most valuable things in the world.

Many spices grow only in hot places. Black pepper came from the south of India. Cinnamon came from the island that is now called Sri Lanka. Cloves and nutmeg grew on a few small islands in what is now Indonesia. People in Europe and other faraway places wanted these spices, because they made food taste much better.

For hundreds of years, spices traveled very long distances. Some went by land, on camels, along the Silk Road. Others went by ship across the Indian Ocean. Each trader along the way added a little to the price. By the time pepper reached Europe, it was very expensive. Some people called it "black gold". In some places, people even paid their rent with pepper!

The search for spices changed the world. In the fifteenth century, sailors from Portugal and Spain set out to find new sea routes to the spice islands. Their trips led to new maps and new contact between continents.

So next time you add pepper to your soup, remember its long journey.`,
      names: ["India", "Sri", "Lanka", "Indonesia", "Europe", "Silk", "Road", "Indian", "Ocean", "Portugal", "Spain"],
      glossed: [
        "spices",
        "spice",
        "cupboard",
        "pepper",
        "cinnamon",
        "chili",
        "ginger",
        "valuable",
        "cloves",
        "nutmeg",
        "faraway",
        "distances",
        "camels",
        "trader",
        "rent",
        "sailors",
        "routes",
        "continents",
      ],
      questions: [
        [
          ["Where did black pepper come from?", "黑胡椒来自哪里？"],
          ["The south of India", "印度南部"],
          [
            ["Spain", "西班牙"],
            ["Europe", "欧洲"],
          ],
          ['"Black pepper came from the south of India."', "黑胡椒来自印度南部。"],
        ],
        [
          ["Why was pepper very expensive in Europe?", "为什么胡椒在欧洲很贵？"],
          ["Each trader along the way added to the price", "沿途每个商人都加了价"],
          [
            ["It did not taste good", "味道不好"],
            ["Only kings could grow it", "只有国王能种"],
          ],
          [
            '"Each trader along the way added a little to the price. By the time pepper reached Europe, it was very expensive."',
            "沿途每个商人都加一点价，胡椒到达欧洲时已经非常贵了。",
          ],
        ],
        [
          ["Why did sailors from Portugal and Spain set out?", "葡萄牙和西班牙的水手为什么出海？"],
          ["To find new sea routes to the spice islands", "寻找通往香料群岛的新航线"],
          [
            ["To catch fish", "去捕鱼"],
            ["To visit their friends", "去看朋友"],
          ],
          [
            '"Sailors from Portugal and Spain set out to find new sea routes to the spice islands."',
            "葡萄牙和西班牙的水手出海寻找通往香料群岛的新航线。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-sweet-potatoes-on-a-cold-day",
      title: ["Sweet Potatoes on a Cold Day", "冷天里的烤红薯"],
      body: `On cold winter days in northern China, you can often smell something sweet on the street. It comes from a sweet potato seller. He stands next to an old metal drum that has been made into an oven. Inside, there is a fire, and sweet potatoes are baking slowly around it.

The seller chooses a hot one for you, weighs it and puts it in a paper bag. You hold it in your cold hands. When you break it open, steam comes out. The inside is soft, orange and very sweet. Some of the sugar comes out and becomes sticky and dark on the skin.

Sweet potatoes first came from Central and South America. They arrived in China more than four hundred years ago. They grew well in poor soil, so they helped many people through hard times when there was not enough rice.

You can bake sweet potatoes at home too. Wash them well, but do not peel them. Make a few small holes in the skin with a fork. Put them in the oven at about two hundred degrees for about an hour. They are ready when a knife goes in easily.

Sweet potatoes are good for you. They have lots of fiber and vitamins.`,
      names: ["China", "Central", "South", "America"],
      glossed: [
        "northern",
        "smell",
        "seller",
        "metal",
        "drum",
        "oven",
        "baking",
        "weighs",
        "steam",
        "orange",
        "sticky",
        "soil",
        "bake",
        "peel",
        "fork",
        "degrees",
        "fiber",
        "vitamins",
      ],
      questions: [
        [
          ["What does the seller use as an oven?", "卖红薯的人用什么当烤炉？"],
          ["An old metal drum", "一个旧铁桶"],
          [
            ["A big pot", "一口大锅"],
            ["A small box", "一个小盒子"],
          ],
          ['"He stands next to an old metal drum that has been made into an oven."', "他站在一个改成烤炉的旧铁桶旁边。"],
        ],
        [
          ["Why did sweet potatoes help people in China?", "红薯为什么帮助了中国人？"],
          ["They grew well in poor soil", "在贫瘠的土地上也长得好"],
          [
            ["They were very expensive", "它们很贵"],
            ["They came from the sea", "它们来自大海"],
          ],
          [
            '"They grew well in poor soil, so they helped many people through hard times when there was not enough rice."',
            "它们在贫瘠的土地上也长得好，所以在米不够吃的困难时期帮助了很多人。",
          ],
        ],
        [
          ["How do you know they are ready?", "怎么知道红薯烤好了？"],
          ["A knife goes in easily", "刀能轻松插进去"],
          [
            ["They turn green", "它们变绿"],
            ["They make a sound", "它们会发出声音"],
          ],
          ['"They are ready when a knife goes in easily."', "刀能轻松插进去时就好了。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-green-fruit-from-mexico",
      title: ["The Green Fruit from Mexico", "来自墨西哥的绿色水果"],
      body: `Avocados are a strange fruit. They are not sweet. They have a dark, bumpy skin, a big round seed in the middle and soft green flesh. People eat them in salads, on toast and in sushi. They are full of healthy fats.

Avocados come from Mexico and Central America. People there have eaten them for thousands of years. One of the most famous avocado dishes is guacamole. The Aztecs in Mexico made it more than five hundred years ago.

Guacamole is easy to make. You need two ripe avocados, one small tomato, a little onion, the juice of half a lime, a little salt and some fresh coriander.

How do you know if an avocado is ripe? Hold it in your hand and press gently. If it feels a little soft, it is ready. If it is very hard, wait a few days.

Cut the avocados in half around the seed. Twist the halves apart and take out the seed with a spoon. Put the flesh in a bowl and press it with a fork. Cut the tomato and onion into very small pieces, and add them. Then add the lime juice, salt and coriander, and mix.

The lime juice is important. Without it, the guacamole turns brown quickly. Eat it with corn chips.`,
      names: ["Mexico", "Central", "America", "Aztecs"],
      glossed: [
        "avocados",
        "avocado",
        "bumpy",
        "seed",
        "flesh",
        "toast",
        "sushi",
        "fats",
        "dishes",
        "guacamole",
        "ripe",
        "juice",
        "lime",
        "coriander",
        "press",
        "gently",
        "twist",
        "halves",
        "apart",
        "fork",
        "corn",
        "chips",
      ],
      questions: [
        [
          ["Who made guacamole more than five hundred years ago?", "五百多年前谁做了牛油果酱？"],
          ["The Aztecs", "阿兹特克人"],
          [
            ["The Spanish", "西班牙人"],
            ["The Chinese", "中国人"],
          ],
          ['"The Aztecs in Mexico made it more than five hundred years ago."', "墨西哥的阿兹特克人五百多年前就做这个了。"],
        ],
        [
          ["How do you know if an avocado is ripe?", "怎么知道牛油果熟了？"],
          ["It feels a little soft", "摸起来有点软"],
          [
            ["It is very hard", "很硬"],
            ["It is yellow", "是黄色的"],
          ],
          ['"If it feels a little soft, it is ready."', "如果摸起来有点软，就熟了。"],
        ],
        [
          ["Why is the lime juice important?", "青柠汁为什么重要？"],
          ["It stops the guacamole turning brown", "防止牛油果酱变褐色"],
          [
            ["It makes it sweet", "让它变甜"],
            ["It makes it hot", "让它变辣"],
          ],
          ['"Without it, the guacamole turns brown quickly."', "没有它，牛油果酱很快会变成褐色。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-pickles-in-a-jar",
      title: ["Pickles in a Jar", "罐子里的泡菜"],
      body: `Before there were fridges, people had a problem. In summer and autumn, there were lots of vegetables. But in winter, there were very few. How could they keep vegetables for months? One answer was pickling.

To pickle vegetables, you put them in salty water, or in vinegar, inside a jar. Salt and vinegar stop most bad bacteria from growing. In salty water, some good bacteria grow and slowly change the taste of the vegetables. They become sour and crunchy, and they can stay good for a long time.

Almost every country has its own pickles. In Sichuan, many families make paocai in big clay jars. They use cabbage, radish, chili and ginger. In Korea, people make kimchi with cabbage, garlic and red pepper. In Germany, there is sauerkraut, and in America, people love pickled cucumbers.

My grandma makes pickles every autumn. Last year, I helped her. First, we washed the radishes and cut them into pieces. We let them dry in the sun for a day. Then we put them in a jar with salty water, chili and a few slices of ginger. Grandma closed the jar and put it in a cool place.

After one week, we opened it. The radish was sour, a little spicy and very crunchy. Delicious with rice porridge!`,
      names: ["Sichuan", "Korea", "Germany", "America"],
      glossed: [
        "pickles",
        "pickle",
        "pickling",
        "pickled",
        "jar",
        "jars",
        "fridges",
        "autumn",
        "salty",
        "vinegar",
        "bacteria",
        "sour",
        "crunchy",
        "paocai",
        "clay",
        "cabbage",
        "radish",
        "radishes",
        "chili",
        "ginger",
        "kimchi",
        "garlic",
        "pepper",
        "sauerkraut",
        "cucumbers",
        "slices",
        "spicy",
        "delicious",
        "porridge",
      ],
      questions: [
        [
          ["Why did people pickle vegetables in the past?", "过去人们为什么腌制蔬菜？"],
          ["To keep them for months, for the winter", "为了保存好几个月，留到冬天"],
          [
            ["Because they did not like fresh vegetables", "因为他们不喜欢新鲜蔬菜"],
            ["To sell them to other countries", "为了卖到别的国家"],
          ],
          [
            '"But in winter, there were very few. How could they keep vegetables for months? One answer was pickling."',
            "但冬天蔬菜很少，怎样把蔬菜保存好几个月？办法之一是腌制。",
          ],
        ],
        [
          ["What do salt and vinegar do?", "盐和醋有什么作用？"],
          ["They stop most bad bacteria from growing", "阻止大多数坏细菌生长"],
          [
            ["They make the vegetables sweet", "让蔬菜变甜"],
            ["They make the jar warm", "让罐子变暖"],
          ],
          ['"Salt and vinegar stop most bad bacteria from growing."', "盐和醋能阻止大多数坏细菌生长。"],
        ],
        [
          ["What did they do with the radishes before putting them in the jar?", "放进罐子之前他们怎样处理萝卜？"],
          ["Washed them, cut them and dried them in the sun", "洗净、切块、在太阳下晒干"],
          [
            ["Cooked them in oil", "用油炒"],
            ["Put them in the fridge", "放进冰箱"],
          ],
          [
            '"First, we washed the radishes and cut them into pieces. We let them dry in the sun for a day."',
            "首先我们把萝卜洗净切块，在太阳下晒了一天。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-soft-steamed-buns",
      title: ["Soft Steamed Buns", "松软的包子"],
      body: `In many parts of China, breakfast means a hot steamed bun. There are two main types. Mantou are plain white buns with nothing inside. Baozi have a filling, like pork, vegetables or sweet red bean paste. They are soft, warm and very filling.

Steamed buns are made from wheat flour, water and yeast. Yeast is a tiny living thing. When it is warm, it eats sugar in the dough and makes gas. The gas makes the dough bigger and soft inside.

To make baozi, mix the flour, warm water, yeast and a little sugar. Knead the dough for about ten minutes until it is smooth. Cover it and leave it in a warm place for about an hour, until it is twice as big.

While you wait, make the filling. Mix the meat with chopped vegetables, soy sauce and a little ginger.

Next, divide the dough into small balls and roll each one into a flat circle. Put a spoon of filling in the middle. Then fold the edges up and pinch them together at the top. Good cooks make about eighteen small folds.

Leave the buns for fifteen minutes. Then steam them for about fifteen minutes. Do not open the lid at once, or they may fall.`,
      names: ["China"],
      glossed: [
        "steamed",
        "bun",
        "buns",
        "mantou",
        "plain",
        "baozi",
        "filling",
        "pork",
        "bean",
        "paste",
        "wheat",
        "flour",
        "yeast",
        "dough",
        "gas",
        "knead",
        "smooth",
        "chopped",
        "soy",
        "sauce",
        "ginger",
        "divide",
        "roll",
        "circle",
        "fold",
        "edges",
        "pinch",
        "folds",
        "steam",
        "lid",
      ],
      questions: [
        [
          ["What is the difference between mantou and baozi?", "馒头和包子有什么区别？"],
          ["Baozi have a filling and mantou do not", "包子有馅，馒头没有"],
          [
            ["Mantou are sweet", "馒头是甜的"],
            ["Baozi are fried", "包子是炸的"],
          ],
          ['"Mantou are plain white buns with nothing inside."', "馒头是里面什么都没有的白面团。"],
        ],
        [
          ["What does yeast do?", "酵母有什么作用？"],
          ["It makes gas that makes the dough bigger", "产生气体让面团变大"],
          [
            ["It makes the buns sweet", "让包子变甜"],
            ["It keeps the buns cold", "让包子保持冷"],
          ],
          ['"The gas makes the dough bigger and soft inside."', "气体让面团变大，里面变软。"],
        ],
        [
          ["Why should you not open the lid at once?", "为什么不要马上打开锅盖？"],
          ["The buns may fall", "包子可能会塌"],
          [
            ["The buns may burn", "包子会烧焦"],
            ["The water will be cold", "水会变凉"],
          ],
          ['"Do not open the lid at once, or they may fall."', "不要马上打开锅盖，不然包子可能会塌。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-dim-sum-in-guangzhou",
      title: ["Dim Sum in Guangzhou", "广州早茶"],
      body: `In Guangzhou, people do not just eat breakfast. They "drink morning tea". On weekend mornings, families go to big, noisy restaurants and spend two or three hours eating dim sum and drinking tea together.

Dim sum are small dishes. They usually come in small bamboo baskets or on little plates, with three or four pieces in each. Everyone at the table shares them, so you can try many different dishes.

My uncle lives in Guangzhou, and last summer he took us to his favorite tea house. First, the waiter asked what tea we wanted. My uncle chose a dark, strong tea. Then we marked the dishes we wanted on a paper menu.

Soon, the table was full. There were shrimp dumplings with thin, clear skin, so you could see the pink shrimp inside. There were soft white buns filled with sweet barbecue pork. There were rice rolls with soy sauce, chicken feet and little egg tarts. My favorite was the shrimp dumplings. I ate six!

There is also a polite custom. When someone pours tea for you, you tap two fingers on the table to say thank you. My uncle said this custom comes from an old story about an emperor who traveled in secret.

We left the restaurant at eleven, very full and very happy.`,
      names: ["Guangzhou"],
      glossed: [
        "dim",
        "sum",
        "noisy",
        "dishes",
        "bamboo",
        "baskets",
        "waiter",
        "marked",
        "shrimp",
        "dumplings",
        "pink",
        "buns",
        "barbecue",
        "pork",
        "rolls",
        "soy",
        "sauce",
        "tarts",
        "polite",
        "custom",
        "pours",
        "tap",
        "emperor",
        "secret",
      ],
      questions: [
        [
          ["How long do families spend at morning tea?", "一家人喝早茶要花多长时间？"],
          ["Two or three hours", "两三个小时"],
          [
            ["Ten minutes", "十分钟"],
            ["The whole day", "一整天"],
          ],
          [
            '"On weekend mornings, families go to big, noisy restaurants and spend two or three hours eating dim sum and drinking tea together."',
            "周末早上，一家人去热闹的大酒楼，花两三个小时一起吃点心、喝茶。",
          ],
        ],
        [
          ["Why can you see the shrimp inside the dumplings?", "为什么能看到虾饺里的虾？"],
          ["The skin is thin and clear", "饺皮又薄又透明"],
          [
            ["The dumplings are open", "饺子是开口的"],
            ["The shrimp is on top", "虾在上面"],
          ],
          [
            '"There were shrimp dumplings with thin, clear skin, so you could see the pink shrimp inside."',
            "有薄而透明的虾饺，能看到里面粉色的虾。",
          ],
        ],
        [
          ["What do you do when someone pours tea for you?", "别人给你倒茶时你要做什么？"],
          ["Tap two fingers on the table", "用两根手指轻敲桌面"],
          [
            ["Stand up and bow", "站起来鞠躬"],
            ["Pour tea for the waiter", "给服务员倒茶"],
          ],
          [
            '"When someone pours tea for you, you tap two fingers on the table to say thank you."',
            "别人给你倒茶时，用两根手指轻敲桌面表示感谢。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-the-two-minute-omelet",
      title: ["The Two-Minute Omelet", "两分钟煎蛋卷"],
      body: `An omelet is one of the fastest hot meals you can make. You only need eggs, a little butter and a pan. With practice, you can make one in about two minutes.

The word "omelet" comes from French. In France, a good omelet is soft and yellow, with no brown color on the outside. Many famous chefs say that you can tell a good cook by the omelet they make.

Here is how to make one. Break two or three eggs into a bowl. Add a little salt and beat them with a fork until the yellow and white are completely mixed.

Heat a small pan over a medium heat and add a piece of butter. When the butter stops making bubbles, pour in the eggs. Let them cook for a few seconds. Then move the pan and stir the eggs gently with a fork, so the cooked parts move to the middle and the raw egg fills the spaces.

When the eggs are almost cooked, but still a little wet on top, stop stirring. Add a filling if you like: cheese, ham, mushrooms or herbs. Fold the omelet in half and slide it onto a plate.

Do not cook it too long. The eggs keep cooking on the plate.`,
      names: ["French", "France"],
      glossed: [
        "omelet",
        "pan",
        "chefs",
        "beat",
        "fork",
        "completely",
        "medium",
        "bubbles",
        "pour",
        "stir",
        "gently",
        "raw",
        "spaces",
        "stirring",
        "filling",
        "cheese",
        "ham",
        "mushrooms",
        "herbs",
        "fold",
        "slide",
      ],
      questions: [
        [
          ["What does a good French omelet look like?", "好的法式煎蛋卷是什么样的？"],
          ["Soft and yellow with no brown color", "软软的、黄色的，没有焦色"],
          [
            ["Hard and brown", "硬硬的、褐色的"],
            ["Thin and crispy", "薄而脆"],
          ],
          [
            '"In France, a good omelet is soft and yellow, with no brown color on the outside."',
            "在法国，好的煎蛋卷是软的、黄色的，外面没有焦色。",
          ],
        ],
        [
          ["When should you pour in the eggs?", "什么时候倒入鸡蛋？"],
          ["When the butter stops making bubbles", "黄油不再冒泡时"],
          [
            ["Before you add the butter", "放黄油之前"],
            ["When the pan is cold", "锅冷的时候"],
          ],
          ['"When the butter stops making bubbles, pour in the eggs."', "黄油不再冒泡时，倒入鸡蛋。"],
        ],
        [
          ["Why should you not cook it too long?", "为什么不要煎太久？"],
          ["The eggs keep cooking on the plate", "鸡蛋在盘子里还会继续熟"],
          [
            ["The pan will break", "锅会坏"],
            ["The cheese will run away", "奶酪会流走"],
          ],
          ['"The eggs keep cooking on the plate."', "鸡蛋在盘子里还会继续熟。"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-noodles-pulled-by-hand",
      title: ["Noodles Pulled by Hand", "手工拉面"],
      body: `In a noodle shop in Lanzhou, a cook takes a ball of dough. He pulls it long, folds it in half and pulls it again. Fold, pull, fold, pull. Each time, the number of noodles doubles. After about seven pulls, there are more than a hundred thin noodles in his hands. It takes less than a minute. Then he drops them into boiling water.

These are hand-pulled noodles. Lanzhou, in northwest China, is famous for them. A bowl of Lanzhou beef noodles has clear beef soup, thin slices of beef, white radish, red chili oil and green coriander. Many people in Lanzhou eat it for breakfast.

The dough is made of wheat flour, water and salt. Many cooks also add a special kind of alkaline water. This makes the dough stretchy, so it does not break when it is pulled.

The secret is the kneading. The cook kneads the dough for a long time and then lets it rest. A good cook can feel when the dough is ready.

Customers can choose the shape of their noodles: very thin, thin, thick, wide or flat. The cook makes each kind with a different way of pulling.

It looks easy when an expert does it. But if you try it at home, your noodles will probably break!`,
      names: ["Lanzhou", "China"],
      glossed: [
        "dough",
        "folds",
        "fold",
        "doubles",
        "pulls",
        "boiling",
        "hand-pulled",
        "northwest",
        "beef",
        "slices",
        "radish",
        "chili",
        "coriander",
        "wheat",
        "flour",
        "alkaline",
        "stretchy",
        "secret",
        "kneading",
        "kneads",
        "customers",
        "thick",
        "expert",
        "probably",
      ],
      questions: [
        [
          ["How many pulls make more than a hundred noodles?", "拉几次能拉出一百多根面条？"],
          ["About seven", "大约七次"],
          [
            ["About seventy", "大约七十次"],
            ["Two", "两次"],
          ],
          [
            '"After about seven pulls, there are more than a hundred thin noodles in his hands."',
            "大约拉七次后，他手里就有一百多根细面条了。",
          ],
        ],
        [
          ["What makes the dough stretchy?", "什么让面团有弹性？"],
          ["A special kind of alkaline water", "一种特别的碱水"],
          [
            ["Sugar", "糖"],
            ["Eggs", "鸡蛋"],
          ],
          ['"Many cooks also add a special kind of alkaline water."', "很多厨师还加一种特别的碱水。"],
        ],
        [
          ["What happens if you try at home?", "在家试会怎样？"],
          ["Your noodles will probably break", "面条很可能会断"],
          [
            ["You will make perfect noodles", "你能做出完美的面条"],
            ["The dough will turn red", "面团会变红"],
          ],
          ['"But if you try it at home, your noodles will probably break!"', "但如果你在家试，面条很可能会断！"],
        ],
      ],
    }),
    passage({
      id: "a2-cooking-bread-from-old-bananas",
      title: ["Bread from Old Bananas", "用老香蕉做面包"],
      body: `Do you have bananas at home that are getting brown and soft? Many people throw them away. But wait! Brown bananas are perfect for banana bread. They are sweeter and softer than yellow ones, and they give the bread more taste.

Banana bread is not really bread. It is more like a soft cake. It is easy to make, and it is a good way to stop wasting food.

You need: three old bananas, seventy-five grams of melted butter, one hundred and fifty grams of sugar, one egg, one small spoon of baking soda, a little salt and two hundred grams of flour.

First, heat the oven to one hundred and seventy-five degrees. Put butter on the inside of a long baking tin.

Put the bananas in a big bowl and press them with a fork until they are soft and smooth. Mix in the melted butter. Then add the sugar, the egg, the baking soda and the salt, and mix well. Finally, add the flour and mix gently. Do not mix too much, or the bread will be hard.

Pour it into the tin and bake for about one hour. To check, push a thin stick into the middle. If it comes out clean, the bread is ready.`,
      glossed: [
        "bananas",
        "perfect",
        "banana",
        "sweeter",
        "softer",
        "wasting",
        "grams",
        "melted",
        "baking",
        "soda",
        "flour",
        "oven",
        "degrees",
        "tin",
        "press",
        "fork",
        "smooth",
        "finally",
        "gently",
        "pour",
        "bake",
        "stick",
      ],
      questions: [
        [
          ["Why are brown bananas good for banana bread?", "为什么褐色香蕉适合做香蕉面包？"],
          ["They are sweeter and softer", "它们更甜更软"],
          [
            ["They are cheaper", "它们更便宜"],
            ["They are bigger", "它们更大"],
          ],
          ['"They are sweeter and softer than yellow ones, and they give the bread more taste."', "它们比黄色的更甜更软，让面包更有味道。"],
        ],
        [
          ["What happens if you mix too much?", "搅拌过多会怎样？"],
          ["The bread will be hard", "面包会变硬"],
          [
            ["The bread will be green", "面包会变绿"],
            ["The bread will be too sweet", "面包会太甜"],
          ],
          ['"Do not mix too much, or the bread will be hard."', "不要搅拌过多，不然面包会变硬。"],
        ],
        [
          ["How do you know the bread is ready?", "怎么知道面包好了？"],
          ["A thin stick comes out clean", "细棍插进去拔出来是干净的"],
          [
            ["It turns black", "它变黑了"],
            ["It makes a sound", "它会发出声音"],
          ],
          ['"If it comes out clean, the bread is ready."', "如果拔出来是干净的，面包就好了。"],
        ],
      ],
    }),
  ],
};
