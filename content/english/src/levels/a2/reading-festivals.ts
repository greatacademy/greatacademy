// The reading unit of the A2 theme Festivals and Celebrations: festivals, weddings, parties and the feelings around them.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-festivals",
  "a2-words-wishes",
  "a2-words-feelings-2",
  "a2-words-people-together",
  "verbs-followed-by-to",
  "subordinating-conjunctions",
]);

/** readingFestivals is the reading unit of the theme Festivals and Celebrations. */
export const readingFestivals: ReadingUnitDef = {
  id: "a2-reading-festivals",
  title: t("Festivals and Celebrations", "节日与庆祝"),
  passages: [
    passage({
      id: "a2-festivals-the-lantern-festival",
      title: ["The Lantern Festival", "元宵节"],
      body: `The Lantern Festival comes on the fifteenth day of the first month of the Chinese year. It is the last day of the Spring Festival, and it is the first night of the year with a full moon.

On this evening, families eat sweet rice balls called yuanxiao or tangyuan. They are white and soft, with something sweet in the center. People say that the balls are a wish for a family that stays together.

After dinner, everybody goes out to look at the lanterns. In the parks and streets there are thousands of lanterns in every color: red ones, gold ones, fish, birds and even animals as big as a bus. In the past, people made their lanterns from paper and put a candle in them. Today most lanterns have electric lights.

Many lanterns have a question written on them, and people try to find the answer. If you find it, you sometimes win a small gift.

When I was little, my grandpa always took me to the lantern show. I was too small to read the questions, so he read them to me. Now I read them to my little sister.`,
      grammar: ["past-simple-irregular", "too-and-enough", "one-and-ones"],
      names: ["Chinese", "yuanxiao", "tangyuan"],
      questions: [
        [
          ["When is the Lantern Festival?", "元宵节在什么时候？"],
          ["On the fifteenth day of the first month of the Chinese year", "农历正月十五"],
          [
            ["On the first day of the year", "一年的第一天"],
            ["In the middle of the summer", "夏天的中间"],
          ],
          [
            'The passage says: "The Lantern Festival comes on the fifteenth day of the first month of the Chinese year."',
            "元宵节是农历正月十五，春节的最后一天。",
          ],
        ],
        [
          ["What do the sweet rice balls mean?", "甜汤圆代表什么？"],
          ["A wish for a family that stays together", "希望一家人团团圆圆"],
          [
            ["A wish for a lot of money", "希望发大财"],
            ["A wish for good weather", "希望天气好"],
          ],
          ['The passage says: "People say that the balls are a wish for a family that stays together."', "汤圆象征家人团圆。"],
        ],
        [
          ["What happens if you find the answer to a lantern question?", "猜中灯谜会怎样？"],
          ["You sometimes win a small gift", "有时能赢一份小礼物"],
          [
            ["You can take the lantern home", "可以把灯笼带回家"],
            ["You have to write a new question", "要写一个新谜题"],
          ],
          ['The passage says: "If you find it, you sometimes win a small gift."', "猜对了有时能得到小礼物。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-wedding-in-the-village",
      title: ["A Wedding in the Village", "村里的婚礼"],
      body: `Last October my cousin Maria got married in our grandparents' village. The whole village came to the wedding, more than three hundred guests!

The day started early. At eight o'clock the women of the family were already in the kitchen, and the men were putting long tables in the square. Children decorated the trees with flowers and lanterns.

At eleven, Maria arrived in her white dress with her father. She looked beautiful, but she was very nervous. Her husband, Paolo, was even more nervous. His hands were shaking when he put the ring on her finger. Everybody cheered, and Maria's mother cried because she was so happy.

Then the party started. We ate for four hours: soup, fish, meat, salad and a huge cake with five floors. After lunch the music began, and everybody danced, from small children to my grandpa, who is ninety.

Late in the evening the guests carried candles and walked with Maria and Paolo to their new home. Everybody wished them luck and a long and happy life together. It was the best day of the year.`,
      grammar: ["past-simple-irregular", "past-continuous", "subordinating-conjunctions"],
      names: ["Maria", "Paolo", "Maria's"],
      questions: [
        [
          ["How many guests came to the wedding?", "有多少客人来参加婚礼？"],
          ["More than three hundred", "三百多人"],
          [
            ["About thirty", "大约三十人"],
            ["Only the family", "只有家里人"],
          ],
          ['The passage says: "The whole village came to the wedding, more than three hundred guests!"', "全村人都来了，有三百多位客人。"],
        ],
        [
          ["Why were Paolo's hands shaking?", "保罗的手为什么在发抖？"],
          ["He was very nervous", "他非常紧张"],
          [
            ["He was cold", "他很冷"],
            ["He was ill", "他生病了"],
          ],
          [
            'The passage says Paolo "was even more nervous. His hands were shaking when he put the ring on her finger."',
            "保罗比玛丽亚还紧张，戴戒指时手都在抖。",
          ],
        ],
        [
          ["Why did Maria's mother cry?", "玛丽亚的妈妈为什么哭了？"],
          ["Because she was so happy", "因为她太高兴了"],
          [
            ["Because she was sad", "因为她很伤心"],
            ["Because she was tired", "因为她很累"],
          ],
          ['The passage says: "Maria\'s mother cried because she was so happy."', "妈妈是高兴得哭了。because 引出原因。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-fireworks-at-midnight",
      title: ["Fireworks at Midnight", "午夜的烟花"],
      body: `In many countries, people celebrate the new year with fireworks at midnight. Sydney, in Australia, has one of the most famous shows in the world.

Every December 31, more than a million people come to the water in the center of the city. Many of them arrive early in the morning to find a good place, and they wait all day with food, drinks and friends. Because it is summer in Australia, the evening is warm, and people sit on the grass and in the parks.

At nine o'clock there is a small show for families with young children, so they can go to bed early. But the big show starts at midnight. For twelve minutes, the sky over the water is full of color. Fireworks go up from the bridge and from boats on the water. The fireworks are so loud that you feel them in your body.

Not everybody loves fireworks. Many dogs and cats are scared of them, and some people say they are bad for the air. So some cities now use light shows with small flying machines in the sky. But in Sydney, millions of people still watch the fireworks every year.`,
      grammar: ["comparatives-and-superlatives", "subordinating-conjunctions"],
      names: ["Sydney", "Australia"],
      questions: [
        [
          ["Why do many people arrive early in the morning?", "为什么很多人一大早就到了？"],
          ["To find a good place", "为了找个好位置"],
          [
            ["To buy tickets", "为了买票"],
            ["To help with the fireworks", "为了帮忙放烟花"],
          ],
          ['The passage says: "Many of them arrive early in the morning to find a good place."', "很多人早早到来，是为了占个好位置。"],
        ],
        [
          ["Why is there a show at nine o'clock?", "为什么九点有一场表演？"],
          ["So families with young children can go to bed early", "让带小孩的家庭可以早点睡"],
          [
            ["Because it is too cold at midnight", "因为午夜太冷"],
            ["Because the big show is too expensive", "因为大型表演太贵"],
          ],
          [
            'The passage says: "there is a small show for families with young children, so they can go to bed early."',
            "九点的小型表演是给带小孩的家庭看的。",
          ],
        ],
        [
          ["Why don't some people like fireworks?", "为什么有些人不喜欢烟花？"],
          ["Animals are scared, and they are bad for the air", "动物会害怕，而且污染空气"],
          [
            ["They are too short", "时间太短"],
            ["They are boring", "很无聊"],
          ],
          [
            'The passage says: "Many dogs and cats are scared of them, and some people say they are bad for the air."',
            "烟花会吓到猫狗，也对空气不好。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-surprise-party-that-wasnt-a-surprise",
      title: ["A Surprise Party That Wasn't a Surprise", "不是惊喜的惊喜派对"],
      body: `When my mom was forty, my dad, my sister and I decided to have a surprise party. We planned it for weeks. We invited twenty of her friends, and we told everybody: "Don't tell Mom!"

On the day of the party, Dad took Mom to the movies. While they were out, my sister and I decorated the living room and put the food on the table. At six o'clock the guests arrived and waited in the dark.

At seven we heard the door. The lights came on, and everybody shouted, "Surprise!"

Mom smiled, but she wasn't surprised at all. "Thank you!" she said. "I'm so pleased. I hoped that you were going to invite Anna!"

We were very surprised. "How did you know?" I asked.

Mom laughed. "Last week I wanted to borrow your phone, and I saw a message from Anna: 'See you at the party on Saturday!' I didn't want to say anything, because you were all so excited."

My sister was a little embarrassed, but Mom hugged us all. "It's my best birthday," she said. "Not because of the surprise, but because you planned it together."`,
      grammar: ["past-continuous", "subordinating-conjunctions", "verbs-followed-by-to"],
      names: ["Anna", "Anna's"],
      questions: [
        [
          ["Where did Dad take Mom on the day of the party?", "派对那天爸爸带妈妈去了哪里？"],
          ["To the movies", "看电影"],
          [
            ["To a restaurant", "餐馆"],
            ["To the shops", "商店"],
          ],
          ['The passage says: "On the day of the party, Dad took Mom to the movies."', "爸爸带妈妈去看电影，其他人在家布置。"],
        ],
        [
          ["How did Mom know about the party?", "妈妈是怎么知道派对的？"],
          ["She saw a message from Anna", "她看到了安娜的一条消息"],
          [
            ["Dad told her", "爸爸告诉了她"],
            ["She heard the guests", "她听到了客人的声音"],
          ],
          ["Mom says: \"I saw a message from Anna: 'See you at the party on Saturday!'\"", "妈妈借手机时看到了安娜发的消息。"],
        ],
        [
          ["Why was it Mom's best birthday?", "为什么这是妈妈最好的生日？"],
          ["Because her family planned it together", "因为家人一起策划了它"],
          [
            ["Because she was really surprised", "因为她真的很惊喜"],
            ["Because she got a lot of gifts", "因为她收到了很多礼物"],
          ],
          ['Mom says: "Not because of the surprise, but because you planned it together."', "妈妈说重要的不是惊喜，而是全家一起策划。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-costumes-for-the-parade",
      title: ["Costumes for the Parade", "游行的服装"],
      body: `Every February our town has a big parade. Hundreds of people walk through the streets in costumes, and there is music and dancing in every street.

This year our class decided to join the parade. We wanted to be the sea, so everybody chose a sea animal: fish, turtles, sharks and even a whale.

We made the costumes ourselves. For six weeks we stayed at school after lessons and worked on them. We used old clothes, paper, plastic bottles and a lot of paint. I was an orange fish, and my costume had a big tail that moved when I walked. My friend Leo was the whale. His costume was so big that he needed two other students to help him carry it.

On the day of the parade it was cold and windy, and I was worried about our costumes. But they were fine. When we walked past, people laughed and took photos. Little children wanted to hold the tail of the whale.

At the end, the town gave a prize for the best costumes. We didn't win, but we were proud of our work, and we had a lot of fun.`,
      grammar: ["past-simple-irregular", "verbs-followed-by-to", "subordinating-conjunctions"],
      names: ["Leo"],
      questions: [
        [
          ["What did the class want to be in the parade?", "全班想在游行中扮成什么？"],
          ["The sea", "大海"],
          [
            ["A forest", "森林"],
            ["A zoo", "动物园"],
          ],
          ['The passage says: "We wanted to be the sea, so everybody chose a sea animal."', "全班扮成大海，每人选一种海洋动物。"],
        ],
        [
          ["Why did Leo need help?", "为什么里奥需要帮忙？"],
          ["His whale costume was too big", "他的鲸鱼服装太大了"],
          [
            ["He was ill", "他生病了"],
            ["He couldn't see", "他看不见"],
          ],
          [
            'The passage says: "His costume was so big that he needed two other students to help him carry it."',
            "鲸鱼服装太大，需要两个同学帮他抬。",
          ],
        ],
        [
          ["How did the class feel at the end?", "最后全班感觉如何？"],
          ["Proud of their work", "为自己的作品自豪"],
          [
            ["Upset because they didn't win", "因为没赢而难过"],
            ["Jealous of the winners", "嫉妒获奖者"],
          ],
          ['The passage says: "We didn\'t win, but we were proud of our work."', "虽然没获奖，但他们为自己的作品感到自豪。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-mooncakes-and-the-moon",
      title: ["Mooncakes and the Moon", "月饼与月亮"],
      body: `The Mid-Autumn Festival comes on the fifteenth day of the eighth month of the Chinese year, in September or October. On this night the moon is full, and people say it is the biggest moon of the year.

There is an old story about this festival. A long time ago, a woman called Chang'e drank something special and flew up to the moon. She still lives there today with a white rabbit. On the night of the festival, people look up at the moon and think about her, and about the people they love who are far from home.

The most important food of the festival is the mooncake. Mooncakes are small and heavy, and they are sweet. Some have an egg in the center, like a small yellow moon. Families buy mooncakes and give them to friends, neighbors and colleagues.

My family always has dinner together on this night. Then we sit outside with tea and mooncakes and look at the moon. Last year my brother was studying abroad, so he couldn't come home. But at nine o'clock we all looked at the moon at the same time, and he looked at it too. It felt like he was with us.`,
      grammar: ["past-continuous", "comparatives-and-superlatives", "could-for-past-ability"],
      names: ["Mid-Autumn", "Chinese", "Chang'e"],
      questions: [
        [
          ["Who lives on the moon in the old story?", "古老的故事里谁住在月亮上？"],
          ["Chang'e and a white rabbit", "嫦娥和一只白兔"],
          [
            ["An old man and his dog", "一位老人和他的狗"],
            ["A family of birds", "一家鸟"],
          ],
          ['The passage says Chang\'e "still lives there today with a white rabbit."', "传说嫦娥和玉兔住在月亮上。"],
        ],
        [
          ["What do families do with mooncakes?", "家人用月饼做什么？"],
          ["Give them to friends, neighbors and colleagues", "送给朋友、邻居和同事"],
          [
            ["Sell them in the market", "在市场上卖"],
            ["Keep them for the next year", "留到明年"],
          ],
          [
            'The passage says: "Families buy boxes of mooncakes and give them to friends, neighbors and colleagues."',
            "中秋节人们互相赠送月饼。",
          ],
        ],
        [
          ["How did the family feel close to the brother last year?", "去年一家人怎样感到和哥哥在一起？"],
          ["They all looked at the moon at the same time", "大家在同一时间看月亮"],
          [
            ["He came home for dinner", "他回家吃了晚饭"],
            ["They sent him mooncakes", "他们给他寄了月饼"],
          ],
          [
            'The passage says: "at nine o\'clock we all looked at the moon at the same time, and he looked at it too."',
            "哥哥回不了家，但大家同时看月亮，感觉他就在身边。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-birthdays-around-the-world",
      title: ["Birthdays Around the World", "世界各地的生日"],
      body: `Everybody has a birthday, but people celebrate it in different ways around the world.

In China, many people eat long noodles on their birthday. The long noodles are a wish for a long life, so you should not cut them! Some families also eat eggs, because eggs mean a new start.

In Mexico, children often have a piñata at their party. A piñata is a paper animal full of candy. It is up in a tree, and the children try to hit it and break it. When it breaks, the candy falls on the ground, and everybody runs to get it.

In Germany, a child often doesn't have to do any jobs at home on their birthday, and there is cake for breakfast. In Canada, some families put butter on the nose of the birthday child for good luck.

In Korea, when a baby is one year old, the family has a big party. They put things on a table in front of the baby, like money, a pencil and a ball. People say that the thing the baby picks up shows its future job.

What do you do on your birthday? Is it the same as your friends?`,
      grammar: ["should-and-must", "have-to", "subordinating-conjunctions"],
      names: ["China", "Mexico", "Germany", "Canada", "Korea", "piñata"],
      glossed: ["piñata"],
      questions: [
        [
          ["Why do people in China eat long noodles on their birthday?", "为什么中国人生日吃长面条？"],
          ["They are a wish for a long life", "它们代表长寿的愿望"],
          [
            ["They are cheap", "它们很便宜"],
            ["They are easy to cook", "它们容易做"],
          ],
          [
            'The passage says: "The long noodles are a wish for a long life, so you should not cut them!"',
            "长寿面代表长寿，所以不能切断。",
          ],
        ],
        [
          ["What happens when the piñata breaks?", "皮纳塔被打破时会怎样？"],
          ["The candy falls, and everybody runs to get it", "糖果掉下来，大家跑去捡"],
          [
            ["The party ends", "派对结束"],
            ["The children cry", "孩子们哭了"],
          ],
          [
            'The passage says: "When it breaks, the candy falls on the ground, and everybody runs to get it."',
            "皮纳塔破了，糖果掉在地上，孩子们都跑去抢。",
          ],
        ],
        [
          ["In Korea, what does the thing a baby picks up show?", "在韩国，宝宝抓到的东西代表什么？"],
          ["Its future job", "它将来的职业"],
          [
            ["Its favorite food", "它最喜欢的食物"],
            ["How many friends it will have", "它会有多少朋友"],
          ],
          ['The passage says: "People say that the thing the baby picks up shows its future job."', "这是韩国的周岁抓周习俗。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-invitation-that-got-lost",
      title: ["The Invitation That Got Lost", "丢失的请柬"],
      body: `Last spring, Mr. and Mrs. Brown had a big wedding anniversary: fifty years together. Their daughter Kate wanted to have a big party for them, so she sent invitations to all their old friends.

Two weeks later, almost everybody had answered. Only one person didn't reply: Mr. Brown's best friend from school, George. They didn't see each other for many years, and Mr. Brown really wanted him to come.

Kate called George's old number, but there was no answer. She was upset. "Maybe he doesn't want to come," she thought.

On the day of the party, all the guests were in the garden. Mr. Brown was happy, but Kate could see he was looking at the gate all the time.

Then, at four o'clock, an old man walked through the gate with an envelope in his hand. It was George! "I'm so sorry," he said. "I moved to a new house last year. Your invitation went to my old address, and my old neighbor gave it to me only yesterday. I took the first train this morning!"

Mr. Brown hugged his old friend for a long time. Then George gave him a gift: a photo of the two of them at school, sixty years ago.`,
      grammar: ["past-continuous", "could-for-past-ability", "subordinating-conjunctions"],
      names: ["Mr", "Mrs", "Brown", "Brown's", "Kate", "George", "George's"],
      questions: [
        [
          ["Why did Kate have a party?", "凯特为什么办派对？"],
          ["For her parents' fiftieth wedding anniversary", "为了父母结婚五十周年"],
          [
            ["For her own birthday", "为了她自己的生日"],
            ["For George's new house", "为了乔治的新房子"],
          ],
          [
            'The passage says: "Mr. and Mrs. Brown had a big wedding anniversary: fifty years together."',
            "派对是为了庆祝布朗夫妇结婚五十周年。",
          ],
        ],
        [
          ["Why didn't George reply?", "乔治为什么没回复？"],
          ["The invitation went to his old address", "请柬寄到了他的旧地址"],
          [
            ["He didn't want to come", "他不想来"],
            ["He was ill", "他生病了"],
          ],
          [
            'George says: "Your invitation went to my old address, and my old neighbor gave it to me only yesterday."',
            "乔治搬了家，请柬寄到旧地址，昨天才拿到。",
          ],
        ],
        [
          ["What gift did George bring?", "乔治带了什么礼物？"],
          ["A photo of the two friends at school", "两人上学时的一张照片"],
          [
            ["A cake", "一个蛋糕"],
            ["A new watch", "一块新手表"],
          ],
          ['The passage says George gave him "a photo of the two of them at school, sixty years ago."', "礼物是六十年前两人在学校的合影。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-dragon-boat-festival",
      title: ["The Dragon Boat Festival", "端午节"],
      body: `The Dragon Boat Festival is one of the oldest festivals in China. It comes on the fifth day of the fifth month of the traditional Chinese calendar, usually in June.

Many people say that the festival began with a famous poet called Qu Yuan, who lived more than two thousand years ago. He loved his country, but the king did not listen to him. In the end, he was very sad, and he jumped into a river and died. The local people loved him. They went out in boats to look for him. They also threw rice into the water, so the fish would eat the rice and not his body.

Today, the festival has two famous traditions. The first is dragon boat races. A dragon boat is long and narrow, with a dragon head at the front. Twenty or more people sit in two rows. They all work together to push the boat through the water, while one person beats a big drum.

The second tradition is eating zongzi. Zongzi are rice dumplings wrapped in bamboo leaves. Some have meat inside, and some have sweet beans. Families often make them together at home a few days before the festival. Making them is not easy, but eating them is a lot of fun.`,
      names: ["Qu", "Yuan"],
      glossed: ["zongzi"],
      questions: [
        [
          ["When is the Dragon Boat Festival?", "端午节在什么时候？"],
          ["On the fifth day of the fifth month of the Chinese calendar", "农历五月初五"],
          [
            ["On the first day of the first month of the Chinese calendar", "农历正月初一"],
            ["On the fifteenth day of the eighth month", "八月十五"],
          ],
          ['"It comes on the fifth day of the fifth month of the traditional Chinese calendar."', "它在传统农历的五月初五。"],
        ],
        [
          ["Why did the local people throw rice into the river?", "当地人为什么往河里扔米？"],
          ["So the fish would eat the rice and not Qu Yuan's body", "让鱼吃米，而不去吃屈原的身体"],
          [
            ["To feed the dragon that lived in the river", "喂河里的龙"],
            ["To make the river water clean", "让河水变干净"],
          ],
          [
            '"They also threw rice into the water, so the fish would eat the rice and not his body."',
            "他们还往水里扔米，让鱼吃米而不吃他的身体。",
          ],
        ],
        [
          ["What does one person in a dragon boat do?", "龙舟上有一个人做什么？"],
          ["Beats a big drum", "敲大鼓"],
          [
            ["Sells zongzi to the crowd", "向人群卖粽子"],
            ["Swims next to the boat", "在船旁边游泳"],
          ],
          [
            '"They all work together to push the boat through the water, while one person beats a big drum."',
            "大家一起合力推船前进，同时有一个人敲大鼓。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-christmas-in-australia",
      title: ["Christmas in Australia", "澳大利亚的圣诞节"],
      body: `In many countries, Christmas is a winter holiday. People imagine snow on the trees. They think of families sitting near a warm fire. But Australia is in the south of the world. There, summer is from December to February. So Christmas is often very hot.

Australians still have Christmas trees, and children still wait for Father Christmas. In some pictures, he wears shorts, not his heavy red coat! Many families eat a big Christmas lunch together. But often it is a cold lunch, with salads, fruit and fish. Some families cook meat outside in the garden and eat there too.

After lunch, lots of people go to the beach. They swim, play games on the sand and relax in the sun. On Christmas Day, the beaches near big cities can be very crowded.

In the evenings before Christmas, people in many towns meet in parks. They sit on the grass and hold candles. Then they sing Christmas songs together under the stars. It is a lovely time of the year.

Some things are hard to change, though. Many Christmas cards in Australia still show snow. But most Australians have never seen snow at Christmas!`,
      questions: [
        [
          ["Why is Christmas often hot in Australia?", "为什么澳大利亚的圣诞节常常很热？"],
          ["Summer there is from December to February", "那里的夏天是十二月到二月"],
          [
            ["Australia is always hot all year", "澳大利亚全年都很热"],
            ["People light many fires at Christmas", "圣诞节时人们生很多火"],
          ],
          [
            '"Australia is in the south of the world. There, summer is from December to February."',
            "澳大利亚在地球南边，那里的夏天是十二月到二月。",
          ],
        ],
        [
          ["What do many families do after Christmas lunch?", "很多家庭吃完圣诞午餐后做什么？"],
          ["Go to the beach", "去海滩"],
          [
            ["Go skiing in the mountains", "去山里滑雪"],
            ["Sleep near the fire", "在火旁睡觉"],
          ],
          ['"After lunch, lots of people go to the beach."', "午饭后，很多人去海滩。"],
        ],
        [
          ["What is strange about many Christmas cards in Australia?", "澳大利亚的许多圣诞卡有什么奇怪的地方？"],
          ["They show snow, but there is almost never snow at Christmas", "卡片上画着雪，可圣诞节几乎从不下雪"],
          [
            ["They show Father Christmas in a red coat at the beach", "卡片上圣诞老人穿红外套在海滩上"],
            ["They are sent in summer, not winter", "它们在夏天而不是冬天寄出"],
          ],
          [
            '"Many Christmas cards in Australia still show snow. But most Australians have never seen snow at Christmas!"',
            "澳大利亚的许多圣诞卡上仍画着雪，尽管大多数澳大利亚人从没在圣诞节见过雪。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-card-for-teachers-day",
      title: ["A Card for Teachers' Day", "教师节的贺卡"],
      body: `In China, September the tenth is Teachers' Day. It has been a special day since 1985. On this day, students thank their teachers for their hard work.

This year, the students in Class 3 wanted to do something special for their teacher, Ms. Gao. Some classes buy flowers, but they wanted to make something themselves.

A week before, they had a secret meeting during the lunch break. Everyone had an idea. In the end, they decided to make a big card. Each student wrote one sentence about the best thing Ms. Gao had taught them. Li Na drew a picture of Ms. Gao on the front, with her glasses and her big smile.

On the morning of Teachers' Day, they arrived early. They put the card on her desk and wrote "Thank you, Ms. Gao!" on the blackboard in many colors. When she came in, everyone stood up and sang a song.

Ms. Gao stood at the door for a long moment. Then she read every sentence on the card. One student wrote, "You taught me that mistakes are part of learning." Another wrote, "You made math fun."

Ms. Gao smiled, but her eyes were wet. "I have taught for twenty years," she said quietly. "This is one of my best days."`,
      names: ["Gao", "Li", "Na"],
      questions: [
        [
          ["When is Teachers' Day in China?", "中国的教师节是哪一天？"],
          ["September the tenth", "九月十日"],
          [
            ["October the first", "十月一日"],
            ["June the first", "六月一日"],
          ],
          ['"In China, September the tenth is Teachers\' Day."', "在中国，九月十日是教师节。"],
        ],
        [
          ["Why did the class not buy flowers?", "这个班为什么没有买花？"],
          ["They wanted to make something themselves", "他们想亲手做点东西"],
          [
            ["Flowers were too expensive", "花太贵了"],
            ["Ms. Gao does not like flowers", "高老师不喜欢花"],
          ],
          ['"Some classes buy flowers, but they wanted to make something themselves."', "有的班买花，但他们想自己动手做点东西。"],
        ],
        [
          ["What did each student write on the card?", "每个学生在贺卡上写了什么？"],
          ["One sentence about the best thing Ms. Gao taught them", "一句话，写高老师教给他们的最好的东西"],
          [
            ["A short poem about the school", "一首关于学校的短诗"],
            ["Their name and their birthday", "他们的名字和生日"],
          ],
          [
            '"Each student wrote one sentence about the best thing Ms. Gao had taught them."',
            "每个学生写了一句话，讲高老师教给他们的最好的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-double-ninth-festival",
      title: ["The Double Ninth Festival", "重阳节"],
      body: `The Double Ninth Festival comes on the ninth day of the ninth month of the traditional Chinese calendar. It is usually in October, when the weather is cool and clear.

Why is it called "Double Ninth"? Because the number nine appears twice in the date. In Chinese, the word for "nine" sounds like the word for "a long time". So the number has a happy meaning: a long life.

For hundreds of years, people have climbed hills and mountains on this day. They believed that going up high could keep bad luck away. Today, many families still go hiking together and enjoy the autumn views. People also look at yellow flowers that open in autumn, and they eat a special soft cake.

Because nine means a long life, the festival is also a day to respect old people. Since 2013, it has been a special day for old people in China. Many people visit their parents and grandparents. Some schools ask students to help an old person at home.

Last year, my class visited a home for old people near our school. We sang songs and gave them cakes. An old woman held my hand and told me about her life. That was the best part of the festival for me.`,
      questions: [
        [
          ['Why is the festival called "Double Ninth"?', "为什么这个节日叫“重阳（双九）”？"],
          ["The number nine appears twice in the date", "日期里有两个九"],
          [
            ["People climb nine mountains", "人们要爬九座山"],
            ["It lasts for nine days", "它持续九天"],
          ],
          ['"Because the number nine appears twice in the date."', "因为日期里数字九出现了两次。"],
        ],
        [
          ["Why did people climb hills on this day?", "人们为什么在这一天登高？"],
          ["They believed it could keep bad luck away", "他们相信这样能避开厄运"],
          [
            ["They wanted to find yellow flowers", "他们想找黄色的花"],
            ["They wanted to see the full moon", "他们想看满月"],
          ],
          ['"They believed that going up high could keep bad luck away."', "他们相信登高可以避开厄运。"],
        ],
        [
          ["What did the writer like best about the festival last year?", "去年作者最喜欢节日里的什么？"],
          ["An old woman held the writer's hand and told stories about her life", "一位老奶奶握着作者的手讲她的人生"],
          [
            ["Eating a special soft cake", "吃一种特别的软糕"],
            ["Climbing a high mountain", "爬一座高山"],
          ],
          [
            '"An old woman held my hand and told me about her life. That was the best part of the festival for me."',
            "一位老奶奶握着我的手，给我讲她的一生。那是这个节日里我最喜欢的部分。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-water-festival",
      title: ["The Water Festival", "泼水节"],
      body: `In the middle of April, in the far south of China, there is a festival where everyone gets wet. It is the Water Festival of the Dai people, and it is also their New Year.

Many Dai people live in Yunnan, a part of China near Laos and Myanmar. April there is hot, and the rainy season is coming soon. For the Dai, water is a symbol of good luck and a clean new start.

The festival goes on for three days. On the last day, the water fight happens. People fill bowls, bottles and even big pots with water and throw it at each other in the streets. They throw water at friends, neighbors and people from other places too. The wetter you get, the more good luck you will have in the new year. Nobody gets angry. Everyone laughs and shouts.

There are also other things to do. People race long boats on the river and dance traditional dances, and there are fireworks at night.

Every year, many tourists come to see and join the festival. If you go, wear clothes that can get wet, and put your phone in a plastic bag!`,
      names: ["Dai", "Yunnan", "Laos", "Myanmar"],
      questions: [
        [
          ["What is water a symbol of for the Dai people?", "对傣族人来说，水象征着什么？"],
          ["Good luck and a clean new start", "好运和干净的新开始"],
          [
            ["Danger and bad weather", "危险和坏天气"],
            ["Money and a rich life", "金钱和富裕的生活"],
          ],
          ['"For the Dai, water is a symbol of good luck and a clean new start."', "对傣族人来说，水象征着好运和干净的新开始。"],
        ],
        [
          ["What does it mean if you get very wet?", "被泼得很湿意味着什么？"],
          ["You will have more good luck in the new year", "新的一年你会有更多好运"],
          [
            ["You did something wrong", "你做错了事"],
            ["You have to leave the festival", "你必须离开节日活动"],
          ],
          ['"The wetter you get, the more good luck you will have in the new year."', "身上越湿，新的一年运气越好。"],
        ],
        [
          ["What advice does the text give to people who go to the festival?", "文中给去过节的人什么建议？"],
          ["Wear clothes that can get wet and protect your phone", "穿能弄湿的衣服，保护好手机"],
          [
            ["Bring a big pot from home", "从家里带一口大锅"],
            ["Stay inside on the last day", "最后一天待在室内"],
          ],
          [
            '"If you go, wear clothes that can get wet, and put your phone in a plastic bag!"',
            "如果你去，就穿能弄湿的衣服，把手机装进塑料袋！",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-getting-ready-for-spring-festival",
      title: ["Getting Ready for Spring Festival", "准备过春节"],
      body: `In China, the days before Spring Festival are some of the busiest of the year. Every family has a lot to do to get ready for the new year.

First, people clean their homes from top to bottom. They wash the windows, sweep the floors and throw away old things. This has a special meaning. People believe that cleaning sweeps away the bad luck of the old year and makes room for good luck in the new one.

Next, they decorate their doors. They put long pieces of red paper on both sides of the door. Each piece has a line of a short poem on it, with good wishes for the new year. Many families also put up the Chinese word "fu", which means good luck. Some put it the wrong way up on purpose. In Chinese, the words for "turned over" and "has arrived" sound the same. So a "fu" that is turned over means that good luck has arrived.

People also buy new clothes and lots of food for the big dinner.

My favorite job is helping my grandpa with the red paper. He writes the words with a brush, and I hold the paper still. Every year, our door looks beautiful.`,
      glossed: ["fu"],
      questions: [
        [
          ["Why do people clean their homes before Spring Festival?", "人们为什么在春节前打扫房子？"],
          ["To sweep away bad luck and make room for good luck", "扫除霉运，迎接好运"],
          [
            ["Because guests will check the floors", "因为客人会检查地板"],
            ["Because the windows are always dirty in winter", "因为冬天窗户总是很脏"],
          ],
          [
            '"People believe that cleaning sweeps away the bad luck of the old year and makes room for good luck in the new one."',
            "人们相信打扫能扫除旧年的霉运，为新年的好运腾出地方。",
          ],
        ],
        [
          ['Why do some people put "fu" the wrong way up?', "为什么有些人把“福”字倒着贴？"],
          ['"Turned over" and "has arrived" sound the same in Chinese', "在中文里“倒”和“到”读音相同"],
          [
            ["They make a mistake every year", "他们每年都贴错"],
            ["The word looks more beautiful that way", "这样字更好看"],
          ],
          ["\"In Chinese, the words for 'turned over' and 'has arrived' sound the same.\"", "在中文里，“倒”和“到”的读音相同。"],
        ],
        [
          ["How does the writer help Grandpa?", "作者怎样帮爷爷？"],
          ["By holding the red paper still while he writes", "在他写字时扶住红纸"],
          [
            ["By writing the poems for him", "替他写对联"],
            ["By buying new clothes for him", "给他买新衣服"],
          ],
          ['"He writes the words with a brush, and I hold the paper still."', "他用毛笔写字，我扶住纸。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-thanksgiving",
      title: ["Thanksgiving", "感恩节"],
      body: `Thanksgiving is a big holiday in the United States. It is on the fourth Thursday of November. Canada has it too, but in October.

The holiday is a time to say thank you for good things in life, like family, friends, food and health. Many people say it started in 1621. People from England had just come to America. Their first year was very hard. Then they got their food in from the fields. They shared a big meal with the local Native American people who had helped them.

Today, it is a time for families to be together. Many people travel a long way to go home, so airports and roads are very busy. The most important part of the day is a big dinner. The main dish is usually a turkey. This is a large bird that is cooked in the oven. People also eat potatoes, vegetables, bread and a sweet pie.

Before they eat, some families go around the table, and each person says one thing that they want to say thank you for.

After dinner, many families watch American football on TV. In New York, there is also a big parade. It has huge balloons in the shape of cartoon animals.`,
      names: ["Thanksgiving", "United", "States", "Native", "New", "York"],
      glossed: ["turkey"],
      questions: [
        [
          ["When is Thanksgiving in the United States?", "美国的感恩节在什么时候？"],
          ["On the fourth Thursday of November", "十一月的第四个星期四"],
          [
            ["On the first Monday of October", "十月的第一个星期一"],
            ["On the last day of December", "十二月的最后一天"],
          ],
          ['"It is on the fourth Thursday of November."', "它在十一月的第四个星期四。"],
        ],
        [
          ["What is the main dish of the Thanksgiving dinner?", "感恩节晚餐的主菜是什么？"],
          ["A turkey cooked in the oven", "烤火鸡"],
          [
            ["Fish and rice", "鱼和米饭"],
            ["A big chocolate cake", "一个大巧克力蛋糕"],
          ],
          [
            '"The main dish is usually a turkey. This is a large bird that is cooked in the oven."',
            "主菜通常是火鸡，一种放在烤箱里烤的大鸟。",
          ],
        ],
        [
          ["What do some families do before they eat?", "有些家庭吃饭前做什么？"],
          ["Each person says one thing they want to say thank you for", "每人说一件想要感谢的事"],
          [
            ["They watch a football game", "看一场橄榄球赛"],
            ["They go to the parade", "去看游行"],
          ],
          ['"Each person says one thing that they want to say thank you for."', "每个人说一件自己想感谢的事。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-diwali-the-festival-of-lights",
      title: ["Diwali, the Festival of Lights", "排灯节"],
      body: `Diwali is one of the most important festivals in India. It is often called the festival of lights. It comes in October or November. It goes on for five days.

At Diwali, people remember that light wins over dark. Good wins over bad. Before the festival, families clean their homes and buy new clothes. They also make pretty pictures on the ground near the door. They use flowers and sand of many colors.

In the evening, people put many small lamps that burn oil around their houses. The streets and houses shine with thousands of little lights. There are also lots of fireworks, and the sky is full of noise and color.

Diwali is also a time for sweet food. Families make or buy many sweet snacks. They give them to friends and neighbors as gifts. They visit each other and eat big meals together.

Many people from India live in other countries. They have Diwali there too. So today you can see Diwali lights in cities like London and Singapore.

Go to India at Diwali, and you will see how bright a city can be at night. It is like a sky full of stars.`,
      names: ["Diwali", "Singapore"],
      questions: [
        [
          ["Why is Diwali called the festival of lights?", "为什么排灯节被称为光明节？"],
          ["People put many small lamps around their houses", "人们在房子周围点上许多小油灯"],
          [
            ["It is in the middle of summer", "它在盛夏"],
            ["People turn on every light in the city", "人们打开城里所有的灯"],
          ],
          [
            '"In the evening, people put many small lamps that burn oil around their houses."',
            "晚上，人们在房子周围放上许多点着油的小灯。",
          ],
        ],
        [
          ["What do families do before the festival?", "节日前各家做什么？"],
          ["Clean their homes and buy new clothes", "打扫房子、买新衣服"],
          [
            ["Travel to London", "去伦敦旅行"],
            ["Plant flowers in the garden", "在花园里种花"],
          ],
          ['"Before the festival, families clean their homes and buy new clothes."', "节日前，各家打扫房子、买新衣服。"],
        ],
        [
          ["What do families give to friends and neighbors?", "各家送给朋友和邻居什么？"],
          ["Sweet snacks", "甜点心"],
          [
            ["Small lamps", "小油灯"],
            ["New clothes", "新衣服"],
          ],
          [
            '"Families make or buy many sweet snacks. They give them to friends and neighbors as gifts."',
            "各家做或买许多甜点心，作为礼物送给朋友和邻居。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-ice-and-snow-festival",
      title: ["The Ice and Snow Festival", "冰雪节"],
      body: `Every winter, the city of Harbin in the far north of China becomes a city of ice. Its Ice and Snow Festival is one of the biggest in the world. It started in 1985, and it usually opens in early January.

Winters in Harbin are very cold. The temperature is often below minus twenty degrees. That is perfect for building with ice.

The ice comes from the Songhua River, which runs through the city. In December, the river is frozen. Workers cut huge blocks of ice out of it. Then artists use the blocks to make amazing things. There are castles, towers, bridges and copies of famous places.

The most beautiful time to visit is at night. Inside the ice, there are thousands of lights. They are red, blue, green and yellow. The whole city of ice shines.

People can do many other things too. They can go down long ice slides and play on the frozen river. They can look at huge pictures made of snow.

If you go, wear very warm clothes, two pairs of socks and a good hat. And keep your phone warm in your pocket, because the cold can kill the battery in minutes!`,
      names: ["Harbin", "Songhua"],
      glossed: ["minus", "slides"],
      questions: [
        [
          ["When did the Harbin Ice and Snow Festival start?", "哈尔滨冰雪节是哪一年开始的？"],
          ["In 1985", "1985年"],
          [
            ["In 1958", "1958年"],
            ["In 2005", "2005年"],
          ],
          ['"It started in 1985, and it usually opens in early January."', "它始于1985年，通常在一月初开幕。"],
        ],
        [
          ["Where does the ice come from?", "冰从哪里来？"],
          ["The Songhua River", "松花江"],
          [
            ["The sea", "大海"],
            ["Machines in a factory", "工厂里的机器"],
          ],
          ['"The ice comes from the Songhua River, which runs through the city."', "冰取自流经这座城市的松花江。"],
        ],
        [
          ["Why should visitors keep their phones in their pockets?", "游客为什么要把手机放在口袋里？"],
          ["The cold can kill the battery", "寒冷会让电池没电"],
          [
            ["Taking photos is not allowed", "不允许拍照"],
            ["The phones might fall into the river", "手机可能掉进江里"],
          ],
          [
            '"Keep your phone warm in your pocket, because the cold can kill the battery in minutes!"',
            "把手机放在口袋里保暖，因为寒冷几分钟就能让电池耗尽！",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-holi-the-festival-of-colors",
      title: ["Holi, the Festival of Colors", "洒红节"],
      body: `Holi is a festival in India and Nepal. It takes place every spring, usually in March, when the full moon comes. People call it the festival of colors. When you see it, you will know why.

At Holi, people say goodbye to winter and hello to spring. It is also about good winning over bad. On the evening before Holi, people make big fires outside, sing and dance around them.

The next morning, the fun begins. People go out into the streets in old white clothes. They carry bags of powder in bright colors: pink, yellow, green, blue and red. Then they throw the powder at each other! They also use water guns and buckets of colored water. Nobody is safe. Soon everyone is covered in color from head to feet: children, parents, friends and strangers.

During Holi, people forget their problems for a day. Rich and poor, young and old, everyone plays together. It is also a time to forgive people and make friends again.

In the afternoon, people wash, put on clean clothes and visit friends and family. They share special sweet drinks and snacks.

Today, people also enjoy Holi in many other countries. But be careful: the color can stay on your skin and hair for days!`,
      names: ["Holi", "Nepal"],
      glossed: ["powder", "buckets", "colored", "forgive"],
      questions: [
        [
          ["When does Holi usually take place?", "洒红节通常在什么时候？"],
          ["In spring, usually in March", "春天，通常在三月"],
          [
            ["In winter, usually in December", "冬天，通常在十二月"],
            ["In summer, usually in July", "夏天，通常在七月"],
          ],
          ['"It takes place every spring, usually in March, when the full moon comes."', "它每年春天举行，通常在三月月圆时。"],
        ],
        [
          ["What do people throw at each other during Holi?", "洒红节时人们互相扔什么？"],
          ["Powder in bright colors", "鲜艳的彩粉"],
          [
            ["Flowers and fruit", "鲜花和水果"],
            ["Snow", "雪"],
          ],
          [
            '"They carry bags of powder in bright colors ... Then they throw the powder at each other!"',
            "他们带着一袋袋鲜艳的彩粉……然后互相抛洒！",
          ],
        ],
        [
          ["Why do people wear old white clothes?", "人们为什么穿旧的白衣服？"],
          ["They will soon be covered in color", "衣服很快会被染满颜色"],
          [
            ["White is the color of winter", "白色是冬天的颜色"],
            ["It is very hot in March", "三月非常热"],
          ],
          [
            '"Soon everyone is covered in color from head to feet: children, parents, friends and strangers."',
            "很快每个人都从头到脚沾满了颜色：孩子、父母、朋友和陌生人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-qixi-a-festival-of-love",
      title: ["Qixi, a Festival of Love", "七夕"],
      body: `Qixi is a Chinese festival on the seventh day of the seventh month of the Chinese calendar. It usually comes in August. Today, many people call it the Chinese day of love, but it has a very old story.

Long ago, a poor young man looked after cows. One day, he met a beautiful young woman from the sky. She was a goddess who made beautiful cloth. They fell in love, got married and had two children.

But the queen of the sky was very angry. She took the young woman back to the sky. The young man followed her with the children. When he almost reached her, the queen drew a wide river of stars across the sky between them. That river is the Milky Way.

Once a year, on the seventh day of the seventh month, thousands of birds fly up into the sky and make a bridge across the river with their bodies. Then the two lovers can meet on the bridge for one night.

On a clear Qixi night, you can see two bright stars on each side of the Milky Way. People say these are the two lovers.

Today, young people give each other flowers and chocolate, and many couples go out for dinner.`,
      names: ["Qixi", "Milky", "Way"],
      glossed: ["calendar", "goddess", "cloth", "lovers", "couples"],
      questions: [
        [
          ["When does Qixi usually come?", "七夕通常在什么时候？"],
          ["In August", "八月"],
          [
            ["In February", "二月"],
            ["In December", "十二月"],
          ],
          ['"It usually comes in August."', "它通常在八月。"],
        ],
        [
          ["What did the queen of the sky do to keep them apart?", "天上的王母怎样把他们分开？"],
          ["She drew a river of stars between them", "她在他们之间划出一条星河"],
          [
            ["She built a high wall", "她建了一堵高墙"],
            ["She sent the young man to the sea", "她把年轻人送到海边"],
          ],
          ['"The queen drew a wide river of stars across the sky between them."', "王母在天上划出一条宽宽的星河，把他们隔开。"],
        ],
        [
          ["How do the two lovers meet once a year?", "两个恋人每年怎样相会？"],
          ["Birds make a bridge across the river of stars", "鸟儿在星河上搭起一座桥"],
          [
            ["They take a boat across the river", "他们坐船过河"],
            ["The young man flies to the moon", "年轻人飞到月亮上"],
          ],
          [
            '"Thousands of birds fly up into the sky and make a bridge across the river with their bodies."',
            "成千上万只鸟飞上天空，用身体在河上搭起一座桥。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-eggs-at-easter",
      title: ["Eggs at Easter", "复活节的彩蛋"],
      body: `Easter is an important festival in many countries. It is big in Europe, America and Australia. It comes in spring, in March or April. The date changes every year, because it depends on the moon.

Easter is a religious festival for Christians. But for many families, it is also a happy spring holiday.

Eggs are a big part of Easter. An egg is a sign of new life, just like spring. In the past, people painted real eggs in bright colors. Many children still do this today. In some countries, people roll painted eggs down a hill. The egg that goes the farthest without breaking wins.

Today, most Easter eggs are made of chocolate. Children love Easter egg hunts. Early in the morning, parents hide small chocolate eggs in the garden or around the house. Then the children run around with baskets and try to find as many as they can.

In many countries, children believe that a rabbit brings the eggs. In Australia, rabbits cause problems for farmers. So some people use a different animal, the bilby.

Easter is also a time for family meals. In England, people eat hot cross buns. These are sweet bread with fruit and a cross on top.`,
      names: ["Easter", "Europe", "Christians", "Australia", "England"],
      glossed: ["religious", "farthest", "baskets", "bilby", "cross", "buns"],
      questions: [
        [
          ["Why does the date of Easter change every year?", "复活节的日期为什么每年都变？"],
          ["It depends on the moon", "它取决于月亮"],
          [
            ["Each country chooses a date", "每个国家自己选日期"],
            ["It depends on the weather", "它取决于天气"],
          ],
          ['"The date changes every year, because it depends on the moon."', "日期每年都不同，因为它取决于月亮。"],
        ],
        [
          ["What is an egg a sign of?", "蛋象征着什么？"],
          ["New life", "新生命"],
          [
            ["Money", "钱"],
            ["Winter", "冬天"],
          ],
          ['"An egg is a sign of new life, just like spring."', "蛋象征新生命，就像春天一样。"],
        ],
        [
          ["What do children do in an Easter egg hunt?", "复活节寻蛋游戏中孩子们做什么？"],
          ["Try to find hidden chocolate eggs", "寻找藏起来的巧克力蛋"],
          [
            ["Paint pictures of rabbits", "画兔子"],
            ["Cook eggs for breakfast", "做鸡蛋早餐"],
          ],
          [
            '"Then the children run around with baskets and try to find as many as they can."',
            "然后孩子们提着篮子跑来跑去，尽量多找些蛋。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-naadam-on-the-grassland",
      title: ["Naadam on the Grassland", "草原上的那达慕"],
      body: `Naadam is the biggest festival in Mongolia. It also takes place in Inner Mongolia in China. In Mongolia, it is every year from the eleventh to the fifteenth of July. That is the middle of summer, when the grass is green.

The festival is famous for three sports, often called the "three games of men". Today, women take part in two of them too.

The first is wrestling. Two strong men in special clothes try to push each other to the ground. If any part of the body above the knee touches the ground, that person loses. The winner does a special dance, like a big bird.

The second is horse races. Mongolia is a country of horses. The races are very long, often more than fifteen kilometers. The riders are children, usually between five and thirteen years old, because they are light. The horses are the stars of the race.

The third is archery. People shoot arrows at small targets far away. Both men and women take part.

During Naadam, families travel from far away and stay in tents. They wear their best traditional clothes, meet old friends and eat lots of meat and dairy food. There is music and dancing everywhere.`,
      names: ["Naadam", "Mongolia", "Inner"],
      glossed: ["grassland", "wrestling", "knee", "riders", "archery", "arrows", "targets", "tents", "dairy", "cultures"],
      questions: [
        [
          ["When is the main Naadam festival in Mongolia?", "蒙古国那达慕主要在什么时候？"],
          ["From the eleventh to the fifteenth of July", "七月十一日到十五日"],
          [
            ["In the middle of winter", "隆冬时节"],
            ["In early January", "一月初"],
          ],
          ['"In Mongolia, it is every year from the eleventh to the fifteenth of July."', "在蒙古国，它每年在七月十一日到十五日举行。"],
        ],
        [
          ["Why are the riders in the horse races children?", "赛马的骑手为什么是孩子？"],
          ["They are light", "他们体重轻"],
          [
            ["Adults are not allowed to ride", "成年人不许骑马"],
            ["Children know the way better", "孩子更认识路"],
          ],
          [
            '"The riders are children, usually between five and thirteen years old, because they are light."',
            "骑手是孩子，通常五到十三岁，因为他们体重轻。",
          ],
        ],
        [
          ["How does a wrestler lose?", "摔跤手怎样算输？"],
          ["Any part of the body above the knee touches the ground", "膝盖以上任何部位着地"],
          [
            ["He leaves the tent", "他离开帐篷"],
            ["He stops dancing", "他停止跳舞"],
          ],
          [
            '"If any part of the body above the knee touches the ground, that person loses."',
            "如果膝盖以上身体任何部位着地，这个人就输了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-carnival-in-rio",
      title: ["Carnival in Rio", "里约狂欢节"],
      body: `Carnival is one of the biggest parties on Earth. It takes place in many countries, but the most famous one is in Rio de Janeiro, in Brazil. During Carnival, about two million people are on the streets of Rio each day.

Carnival happens in February or early March. After it, many Christians eat less for forty days. So Carnival is a time to have fun, eat and dance.

The heart of Carnival in Rio is samba. It is a fast, happy type of music and dance from Brazil. Samba schools spend the whole year getting ready. They are not real schools, but big groups from different parts of the city. Each one has thousands of people who dance or play music.

The best samba schools take part in a huge parade in a special place called the Sambadrome. Each school has about an hour and a half. They dance past the crowd with giant floats. Their clothes have feathers and lights. Judges watch and give points, and one school wins.

But Carnival is not only for the big schools. All over the city, there are free street parties called blocos, where anyone can join in, sing and dance.

For five days, the whole city sings and dances, and very few people sleep!`,
      names: ["Rio", "de", "Janeiro", "Brazil", "Christians", "Sambadrome", "Earth"],
      glossed: ["carnival", "samba", "crowd", "giant", "floats", "feathers", "judges", "blocos"],
      questions: [
        [
          ["When does Carnival happen?", "狂欢节在什么时候？"],
          ["In February or early March", "二月或三月初"],
          [
            ["In July", "七月"],
            ["In December", "十二月"],
          ],
          ['"Carnival happens in February or early March."', "狂欢节在二月或三月初。"],
        ],
        [
          ["What is a samba school?", "桑巴学校是什么？"],
          ["A big group from a part of the city", "来自城市某个地区的大团体"],
          [
            ["A real school for children", "一所真正的儿童学校"],
            ["A music shop", "一家乐器店"],
          ],
          [
            '"They are not real schools, but big groups from different parts of the city."',
            "它们不是真正的学校，而是来自城市不同地区的大团体。",
          ],
        ],
        [
          ["What are blocos?", "什么是blocos？"],
          ["Free street parties where anyone can join in", "人人都能参加的免费街头派对"],
          [
            ["Special clothes", "特别的服装"],
            ["The judges of the parade", "游行的评委"],
          ],
          [
            '"All over the city, there are free street parties called blocos, where anyone can join in."',
            "全城到处都有叫作blocos的免费街头派对，谁都可以参加。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-new-year-around-the-world",
      title: ["The New Year Around the World", "世界各地的跨年夜"],
      body: `On the night of the thirty-first of December, people all over the world say goodbye to the old year and hello to the new one. But because of time zones, the new year does not start everywhere at the same time.

The first place to see the new year is a group of small islands in the Pacific Ocean. They are part of Kiribati. Then it moves west, around the world, hour by hour. The last places are some small islands of America, about twenty-six hours later.

Sydney is one of the first big cities to see it. Over a million people watch huge fireworks over the water and its famous bridge.

In New York, about a million people stand in Times Square in the cold. In the last minute of the year, a big ball of lights comes down slowly from the top of a building. Everyone counts down from ten together. This has happened almost every year since 1907.

In Spain, people eat twelve grapes at midnight for good luck. They eat one at each sound of the clock.

In China, many cities have light shows and countdowns too. But for most Chinese families, the biggest New Year is still the Spring Festival.`,
      names: ["Kiribati", "Sydney", "Australia", "New", "York", "Times", "Square", "Spain", "Brazil"],
      glossed: ["zones", "celebrate", "harbor", "grapes", "midnight", "countdowns"],
      questions: [
        [
          ["Why does the new year not start everywhere at the same time?", "为什么新年不是在各地同时开始？"],
          ["Because of different time zones", "因为时区不同"],
          [
            ["Because some countries do not have clocks", "因为有些国家没有钟"],
            ["Because of the weather", "因为天气"],
          ],
          [
            '"Because of time zones, the new year does not start everywhere at the same time."',
            "由于时区不同，新年并不是在各地同时开始的。",
          ],
        ],
        [
          ["What happens in Times Square in the last minute of the year?", "一年的最后一分钟时代广场上会发生什么？"],
          ["A big ball with lights comes down slowly", "一个带灯的大球慢慢降下"],
          [
            ["People eat twelve grapes", "人们吃十二颗葡萄"],
            ["Everyone goes to the beach", "大家都去海滩"],
          ],
          [
            '"In the last minute of the year, a big ball of lights comes down slowly from the top of a building."',
            "在一年的最后一分钟，一个装满灯的大球从楼顶慢慢降下。",
          ],
        ],
        [
          ["What do people in Spain eat at midnight?", "西班牙人午夜吃什么？"],
          ["Twelve grapes", "十二颗葡萄"],
          [
            ["Twelve dumplings", "十二个饺子"],
            ["A big cake", "一个大蛋糕"],
          ],
          [
            '"In Spain, people eat twelve grapes at midnight for good luck."',
            "在西班牙，人们在午夜钟声每响一下就吃一颗葡萄，一共十二颗，以求好运。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-laba-porridge",
      title: ["Laba Porridge", "腊八粥"],
      body: `The Laba Festival comes on the eighth day of the twelfth month of the Chinese calendar. It is usually in January, about three or four weeks before the Spring Festival. Many people say Laba is the start of the new year.

The most important thing on Laba is a special porridge. People cook rice with many other things: different beans, nuts, dried fruit and seeds. Many families use at least eight things, because "ba" means eight in Chinese. The porridge cooks for many hours until it is thick, soft and sweet. In the cold weather, a hot bowl of Laba porridge is wonderful.

There are many stories about the porridge. One famous story is about the Buddha. Today, many temples cook huge pots of it. They give it to people for free.

In the north of China, people do one more thing. People put garlic into vinegar on Laba day. After about three weeks, the garlic turns green. Then, at the Spring Festival, people eat it with their dumplings.

There is an old saying: "After Laba, comes the new year." When Laba comes, children know the biggest holiday is near. They can almost taste the dumplings.`,
      names: ["Laba", "Buddha", "ba"],
      glossed: ["calendar", "porridge", "nuts", "dried", "seeds", "temples", "vinegar"],
      questions: [
        [
          ["When is the Laba Festival?", "腊八节是什么时候？"],
          ["On the eighth day of the twelfth month of the Chinese calendar", "农历十二月初八"],
          [
            ["On the first day of the new year", "新年第一天"],
            ["In the middle of summer", "盛夏"],
          ],
          ['"The Laba Festival comes on the eighth day of the twelfth month of the Chinese calendar."', "腊八节在农历十二月初八。"],
        ],
        [
          ["Why do many families use at least eight things in the porridge?", "为什么很多家庭在粥里放至少八样东西？"],
          ['"Ba" means eight in Chinese', "“八”在中文里是八的意思"],
          [
            ["Eight people eat it", "有八个人吃"],
            ["It cooks for eight hours", "要煮八个小时"],
          ],
          [
            "\"Many families use at least eight things, because 'ba' means eight in Chinese.\"",
            "很多家庭至少放八样东西，因为“八”在中文里就是八。",
          ],
        ],
        [
          ["What happens to garlic in vinegar after about three weeks?", "大蒜泡在醋里约三周后会怎样？"],
          ["It turns green", "变绿"],
          [
            ["It turns black", "变黑"],
            ["It disappears", "消失"],
          ],
          ['"After about three weeks, the garlic turns green."', "大约三周后，大蒜变成绿色。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-torch-festival",
      title: ["The Festival of Fire", "火把节"],
      body: `The Torch Festival is the biggest festival of the Yi people. They live mainly in the mountains of the south-west of China, in Sichuan, Yunnan and Guizhou. It takes place on the twenty-fourth day of the sixth month of the Chinese calendar, usually in July or August. It lasts for three days.

There are many stories about how the festival began. One story says that long ago, insects came and ate the crops. The people lit torches, long sticks with fire at the top, and walked through the fields. The insects flew away, and the crops were saved. Since then, people use fire to keep bad things away. They also wish for a good harvest.

During the day, people wear beautiful traditional clothes, often in black, red and yellow. There are horse races, bull fights and singing contests.

When night comes, the fun really begins. Everyone lights a torch. Thousands of people walk through the villages and fields with them. The hills shine with fire. Then they make huge fires in the center of the village. People hold hands and dance around them, singing all night.

Today, many tourists come to see it.`,
      names: ["Yi", "Sichuan", "Yunnan", "Guizhou"],
      glossed: ["torch", "torches", "mainly", "south-west", "calendar", "lasts", "crops", "lit", "harvest", "bull", "contests"],
      questions: [
        [
          ["Where do the Yi people mainly live?", "彝族人主要住在哪里？"],
          ["In the mountains of the south-west of China", "中国西南部的山区"],
          [
            ["Near the sea in the east", "东部沿海"],
            ["In the deserts of the north", "北方的沙漠"],
          ],
          [
            '"They live mainly in the mountains of the south-west of China, in Sichuan, Yunnan and Guizhou."',
            "他们主要居住在中国西南部的山区，在四川、云南和贵州。",
          ],
        ],
        [
          ["According to the story, why did people first use torches?", "据传说，人们最初为什么用火把？"],
          ["To make insects leave the fields", "赶走田里的虫子"],
          [
            ["To cook food", "做饭"],
            ["To see the stars", "看星星"],
          ],
          ['"The people lit torches ... and walked through the fields. The insects flew away."', "人们点起火把……走过田野，虫子就飞走了。"],
        ],
        [
          ["What do people do around the big fires at night?", "晚上人们围着大火做什么？"],
          ["Hold hands, dance and sing", "手拉手跳舞唱歌"],
          [
            ["Sleep", "睡觉"],
            ["Watch TV", "看电视"],
          ],
          ['"People hold hands and dance around them, singing all night."', "人们手拉手围着火堆跳舞，整夜唱歌。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-halloween-night",
      title: ["Halloween Night", "万圣节之夜"],
      body: `Halloween is on the thirty-first of October. It is popular in America, England and Ireland. Today, many young people in Asia enjoy it too.

The festival is very old. More than two thousand years ago, people in Ireland had a festival at the end of summer. They believed that the dead came back on that night. People lit big fires. They wore masks so the dead would not know them.

Today, it is mostly fun for children. They dress up as witches, monsters or animals. Then, in the evening, they go from house to house and knock on doors. When someone opens the door, the children say, "Trick or treat!" The people give them sweets or chocolate.

Halloween is also famous for pumpkin lanterns. People cut a face into a big orange pumpkin and put a candle inside. At night, the face shines in the dark. This idea came from Ireland too. But people there first used other vegetables. Pumpkins only grew in America then. It is fun to make a lantern with your family.

Many people also put spiders, bats and other scary things on their houses.

For many children, it is the most exciting night of the autumn!`,
      names: ["Halloween", "Ireland", "Asia"],
      glossed: [
        "lit",
        "masks",
        "mostly",
        "witches",
        "monsters",
        "trick",
        "treat",
        "sweets",
        "pumpkin",
        "pumpkins",
        "lantern",
        "lanterns",
        "scary",
      ],
      questions: [
        [
          ["When is Halloween?", "万圣节是哪天？"],
          ["On the thirty-first of October", "十月三十一日"],
          [
            ["On the first of January", "一月一日"],
            ["On the twenty-fifth of December", "十二月二十五日"],
          ],
          ['"Halloween is on the thirty-first of October."', "万圣节在十月三十一日。"],
        ],
        [
          ["What do children say when someone opens the door?", "有人开门时孩子们说什么？"],
          ['"Trick or treat!"', "“不给糖就捣蛋！”"],
          [
            ['"Happy New Year!"', "“新年快乐！”"],
            ['"Good night!"', "“晚安！”"],
          ],
          ["\"When someone opens the door, the children say, 'Trick or treat!'\"", "有人开门时，孩子们会说：“不给糖就捣蛋！”"],
        ],
        [
          ["What did people in Ireland first use for lanterns?", "爱尔兰人最初用什么做灯笼？"],
          ["Other vegetables", "其他蔬菜"],
          [
            ["Pumpkins", "南瓜"],
            ["Paper boxes", "纸盒"],
          ],
          [
            '"This idea came from Ireland too. But people there first used other vegetables."',
            "这个做法也来自爱尔兰，但那里的人最初用的是其他蔬菜。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-qingming-a-day-to-remember",
      title: ["Qingming: A Day to Remember", "清明节"],
      body: `Qingming is a Chinese festival in early April, usually on the fourth or fifth day of the month. It is a day to remember family members who have died.

On this day, many families travel back to their hometown. They visit the graves of their grandparents and other family members from long ago. First, they clean the graves. They pull out the grass and wipe the stone. Then they put flowers, fruit and other food in front of the stone. They bow and tell the family members about their news.

It is a quiet day, but it is not only a sad one. Qingming comes in spring, when the weather gets warm and the trees turn green. So families also go for walks in the countryside and enjoy the flowers. In the past, people flew kites at this time of year, and many still do.

There is special food too. In the south of China, people eat green rice balls. The green color comes from a plant, and the balls are often filled with sweet bean paste.

Today, some people cannot travel home. They leave flowers on websites or plant a tree instead. The way is changing, but the meaning is the same: we should not forget the people who came before us.`,
      names: ["Qingming", "China"],
      glossed: ["hometown", "graves", "bow", "countryside", "kites", "bean", "paste", "websites", "meaning", "wipe"],
      questions: [
        [
          ["When is Qingming?", "清明节在什么时候？"],
          ["In early April", "四月初"],
          [
            ["In late May", "五月底"],
            ["In the middle of winter", "冬天中间"],
          ],
          [
            '"Qingming is a Chinese festival in early April, usually on the fourth or fifth day of the month."',
            "清明节是四月初的一个中国节日，通常在四日或五日。",
          ],
        ],
        [
          ["What do families do at the graves?", "家人们在墓前做什么？"],
          ["They clean them and leave flowers and food", "打扫坟墓，放上鲜花和食物"],
          [
            ["They have a big party", "开个大派对"],
            ["They play football", "踢足球"],
          ],
          ['"First, they clean the graves."', "他们先打扫坟墓。"],
        ],
        [
          ["Where does the green color of the rice balls come from?", "青团的绿色来自哪里？"],
          ["A plant", "一种植物"],
          [
            ["Paint", "颜料"],
            ["Green tea", "绿茶"],
          ],
          ['"The green color comes from a plant."', "绿色来自一种植物。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-day-of-the-dead",
      title: ["The Day of the Dead", "亡灵节"],
      body: `In Mexico, on the first and second days of November, families celebrate the Day of the Dead. The name sounds sad, but the festival is full of color, music and food.

People in Mexico believe that on these days, family members who have died come back to visit. So families get ready to welcome them.

At home, they make a special table. They put photos of the family members on it, with candles and bright orange flowers. They also put the favorite food and drinks of the dead person on the table. If Grandpa loved chocolate, there will be chocolate for him.

Many families also go to the graves. They clean them and cover them with flowers. Some families stay there all night. They eat, play music and tell stories about the people they miss.

There are special foods for the festival. One is a sweet bread called "bread of the dead". Another is a skull made of sugar. Children write their names on the sugar skulls and give them to friends.

In the streets, people paint their faces to look like skulls, but with bright colors and flowers. They are not trying to be scary. For them, death is part of life, and the people they loved are still part of the family.`,
      names: ["Mexico", "Grandpa"],
      glossed: ["celebrate", "candles", "orange", "graves", "skull", "skulls", "scary", "death"],
      questions: [
        [
          ["When is the Day of the Dead?", "亡灵节在什么时候？"],
          ["On the first and second days of November", "十一月一日和二日"],
          [
            ["On the first day of the year", "一月一日"],
            ["In the summer", "在夏天"],
          ],
          [
            '"In Mexico, on the first and second days of November, families celebrate the Day of the Dead."',
            "在墨西哥，人们在十一月一日和二日过亡灵节。",
          ],
        ],
        [
          ["What do families put on the special table?", "家人们在特别的桌子上放什么？"],
          ["Photos, candles, flowers and favorite food", "照片、蜡烛、鲜花和喜欢的食物"],
          [
            ["Only money", "只有钱"],
            ["School books", "课本"],
          ],
          [
            '"They put photos of the family members on it, with candles and bright orange flowers."',
            "他们在上面放上家人的照片，还有蜡烛和鲜艳的橙色花。",
          ],
        ],
        [
          ["What do children do with sugar skulls?", "孩子们怎么处理糖骷髅？"],
          ["Write their names on them and give them to friends", "写上名字送给朋友"],
          [
            ["Throw them away", "扔掉"],
            ["Sell them", "卖掉"],
          ],
          ['"Children write their names on the sugar skulls and give them to friends."', "孩子们在糖骷髅上写上名字，送给朋友。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-under-the-cherry-trees",
      title: ["Under the Cherry Trees", "樱花树下"],
      body: `Every spring in Japan, millions of people go out to look at flowers. This old custom is called hanami, which means "looking at flowers". The flowers they want to see are cherry blossoms.

Cherry blossoms are small pink or white flowers. In most of Japan, the trees bloom at the end of March or the start of April. The warm south blooms first, and the flowers then move north across the country. On TV, the weather news shows maps of where the trees are in flower.

The flowers do not last long. After about one week, they start to fall. The petals come down like pink snow. For people in Japan, this is part of their beauty. The flowers remind people that beautiful things do not last forever, so we should enjoy them now.

During hanami, families, friends and workers have picnics under the trees. They sit on blue plastic sheets and eat rice balls, cakes and other food. Some office workers go to the park very early in the morning to keep the best place for their team.

In the evening, some parks hang lights in the trees. The flowers look beautiful in the dark.

Today, people in many other countries, including China and Korea, also enjoy cherry blossoms in spring.`,
      names: ["Japan", "China", "Korea"],
      glossed: [
        "custom",
        "hanami",
        "cherry",
        "blossoms",
        "pink",
        "bloom",
        "blooms",
        "petals",
        "beauty",
        "remind",
        "forever",
        "picnics",
        "plastic",
        "sheets",
        "including",
      ],
      questions: [
        [
          ["What does hanami mean?", "赏花是什么意思？"],
          ["Looking at flowers", "看花"],
          [
            ["Spring rain", "春雨"],
            ["A big dinner", "一顿大餐"],
          ],
          ['"This old custom is called hanami, which means "looking at flowers"."', "这个古老的习俗叫“花见”，意思是“看花”。"],
        ],
        [
          ["How long do the flowers last?", "樱花能开多久？"],
          ["About one week", "大约一周"],
          [
            ["About three months", "大约三个月"],
            ["One day", "一天"],
          ],
          ['"After about one week, they start to fall."', "大约一周后，花就开始落了。"],
        ],
        [
          ["Why do some office workers go to the park early?", "为什么有些上班族很早去公园？"],
          ["To keep the best place for their team", "为团队占最好的位置"],
          [
            ["To clean the park", "打扫公园"],
            ["To plant new trees", "种新树"],
          ],
          [
            '"Some office workers go to the park very early in the morning to keep the best place for their team."',
            "一些上班族一大早就去公园，为团队占最好的位置。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-day-of-green",
      title: ["A Day of Green", "绿色的一天"],
      body: `On the seventeenth of March, people in Ireland have a big day for Saint Patrick. He lived about one thousand six hundred years ago. He brought his religion to Ireland. Today he is the most important saint of the country.

On this day, the color is green. People wear green clothes, green hats and green face paint. Some cities even make their rivers green. In Chicago, in the United States, workers have made the river bright green every year since 1962.

The symbol of the day is the shamrock, a small green plant with three leaves. People wear one on their coats. An old story says that Saint Patrick used it to teach people.

In Dublin, the capital of Ireland, there is a big parade. Bands play music. People dance in the streets. People in costumes walk past huge crowds.

Today people enjoy the day in many countries. In the past, millions of Irish people moved around the world. There are parades in New York, Sydney and even Tokyo. Some famous places turn green with lights at night.

You do not need to be Irish to enjoy it. You only need to wear something green.`,
      names: ["Ireland", "Saint", "Patrick", "Chicago", "United", "States", "Dublin", "Irish", "New", "York", "Sydney", "Tokyo"],
      glossed: ["saint", "symbol", "shamrock", "religion", "capital", "parade", "parades", "bands", "costumes", "crowds"],
      questions: [
        [
          ["When is the day for Saint Patrick?", "圣帕特里克节在哪天？"],
          ["On the seventeenth of March", "三月十七日"],
          [
            ["On the first of May", "五月一日"],
            ["On the seventeenth of June", "六月十七日"],
          ],
          ['"On the seventeenth of March, people in Ireland have a big day for Saint Patrick."', "三月十七日，爱尔兰人为圣帕特里克过节。"],
        ],
        [
          ["What has Chicago done every year since 1962?", "芝加哥从1962年起每年都做什么？"],
          ["Colored its river green", "把河水染成绿色"],
          [
            ["Built a new bridge", "建一座新桥"],
            ["Planted green trees", "种绿树"],
          ],
          [
            '"In Chicago, in the United States, workers have made the river bright green every year since 1962."',
            "在美国芝加哥，工人们从1962年起每年都把河水染成亮绿色。",
          ],
        ],
        [
          ["What is the shamrock?", "三叶草是什么？"],
          ["A small green plant with three leaves", "有三片叶子的小绿植物"],
          [
            ["A kind of hat", "一种帽子"],
            ["A famous river", "一条有名的河"],
          ],
          [
            '"The symbol of the day is the shamrock, a small green plant with three leaves."',
            "这一天的象征是三叶草，一种有三片叶子的小绿植物。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-eid-after-the-month-of-fasting",
      title: ["The Festival After the Fast", "开斋节"],
      body: `For Muslims around the world, the month of Ramadan is a special time. During this month, adults do not eat or drink anything from sunrise until the sun goes down. Children and people who are ill do not have to do this. In the evening, families eat together. Many people pray more and try to be kind to others.

When the month ends, there is a big festival called Eid al-Fitr. The festival starts when people see the new moon in the sky.

On the morning of Eid, people wash and put on their best clothes, often new ones. They go to a mosque or a big open space to pray together. After that, they hug and say "Eid Mubarak". It means "Have a blessed Eid".

Then the eating begins. Families visit each other all day. There are sweet cakes, dates, rice and meat dishes. Children get presents or money from older family members.

Giving is a very important part of Eid. Before the prayers, every family that can should give food or money to poor people, so that everyone can enjoy the day.

In some countries Eid is one day long. In others it goes on for three days.`,
      names: ["Muslims", "Ramadan", "Eid", "al-Fitr", "Mubarak"],
      glossed: ["adults", "sunrise", "pray", "mosque", "blessed", "hug", "dates", "dishes", "prayers"],
      questions: [
        [
          ["What do adults do during Ramadan?", "斋月期间成年人做什么？"],
          ["They do not eat or drink from sunrise until the sun goes down", "从日出到日落不吃不喝"],
          [
            ["They eat only meat", "只吃肉"],
            ["They do not sleep", "不睡觉"],
          ],
          [
            '"During this month, adults do not eat or drink anything from sunrise until the sun goes down."',
            "在这个月里，成年人从日出到日落不吃也不喝。",
          ],
        ],
        [
          ["When does Eid start?", "开斋节什么时候开始？"],
          ["When people see the new moon", "人们看到新月时"],
          [
            ["On the first day of the year", "一年的第一天"],
            ["When it rains", "下雨的时候"],
          ],
          ['"The festival starts when people see the new moon in the sky."', "人们看到天上的新月时，节日就开始了。"],
        ],
        [
          ["What should families give before the prayers?", "礼拜前家庭应该给什么？"],
          ["Food or money to poor people", "给穷人食物或钱"],
          [
            ["Flowers to the mosque", "给清真寺鲜花"],
            ["Toys to their friends", "给朋友玩具"],
          ],
          [
            '"Before the prayers, every family that can should give food or money to poor people."',
            "礼拜前，每个有能力的家庭都应该给穷人一些食物或钱。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-eight-nights-of-light",
      title: ["Eight Nights of Light", "八个夜晚的光"],
      body: `Hanukkah is a Jewish festival. It usually comes in December, and it lasts for eight nights. People also call it the Festival of Lights.

The festival tells a story from more than two thousand years ago. Jewish people won back their temple after a war. They wanted to light the lamp in it. But they could find only a little oil, enough for one day. The story says that the lamp kept burning for eight days.

So during Hanukkah, families light candles every night. They use a special candle holder with places for nine candles. One candle is the helper. It lights the others. On the first night, the family lights one candle. On the second night, two, and so on, until all eight are burning on the last night. Families often put the candles in a window.

Because the story is about oil, people eat food cooked in oil. Two favorites are potato pancakes and doughnuts with jam inside.

Children play a game with a small spinning top called a dreidel. It has four sides, each with a letter. They play for chocolate coins.

Many children also get a small present on each of the eight nights.`,
      names: ["Hanukkah", "Jewish"],
      glossed: [
        "lasts",
        "temple",
        "lamp",
        "candles",
        "candle",
        "holder",
        "helper",
        "potato",
        "pancakes",
        "doughnuts",
        "jam",
        "spinning",
        "dreidel",
        "coins",
      ],
      questions: [
        [
          ["How many nights does Hanukkah last?", "光明节持续几个晚上？"],
          ["Eight", "八个"],
          [
            ["One", "一个"],
            ["Nine", "九个"],
          ],
          ['"It usually comes in December, and it lasts for eight nights."', "它通常在十二月，持续八个晚上。"],
        ],
        [
          ["What does the helper candle do?", "“助手”蜡烛有什么用？"],
          ["It lights the others", "用来点燃其他蜡烛"],
          [
            ["It stays dark", "一直不点"],
            ["It goes in the food", "放进食物里"],
          ],
          ['"One candle is the helper. It lights the others."', "有一根蜡烛是“助手”，用来点燃其他蜡烛。"],
        ],
        [
          ["Why do people eat food cooked in oil?", "人们为什么吃油炸的食物？"],
          ["The story is about oil", "故事和油有关"],
          [
            ["Oil is cheap in December", "十二月油便宜"],
            ["Children do not like other food", "孩子们不喜欢别的食物"],
          ],
          ['"Because the story is about oil, people eat food cooked in oil."', "因为故事和油有关，所以人们吃用油做的食物。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-remember-the-fifth-of-november",
      title: ["Remember the Fifth of November", "记住十一月五日"],
      body: `On the evening of the fifth of November, the sky over Britain is full of fireworks. People stand around big fires, eat hot food and watch the colors in the sky. This is Bonfire Night.

The festival comes from a true story. In 1605, a small group of men wanted to kill King James. They hid a lot of gunpowder under the building where the government met in London. One of the men, Guy Fawkes, was guarding the gunpowder. But someone sent a secret letter, and the men of the king found Guy Fawkes in time. The plan failed, and the king was safe.

That night, people in London lit fires to show they were happy that the king was alive. Since then, people in Britain have lit fires every year on the fifth of November.

In the past, children made a "guy", a figure of Guy Fawkes from old clothes and newspapers, and put it on top of the fire. Some still do this today.

There is special food too. People eat toffee apples, baked potatoes and hot soup. Children write their names in the air with sparklers.

Fireworks can be dangerous, so many families now go to big public shows in parks. There are trained people there to keep everyone safe.`,
      names: ["Britain", "King", "James", "London", "Guy", "Fawkes"],
      glossed: [
        "fireworks",
        "bonfire",
        "gunpowder",
        "government",
        "guarding",
        "failed",
        "lit",
        "alive",
        "figure",
        "toffee",
        "baked",
        "potatoes",
        "sparklers",
        "public",
        "trained",
      ],
      questions: [
        [
          ["What did the men want to do in 1605?", "1605年那些人想做什么？"],
          ["Kill King James", "杀死詹姆斯国王"],
          [
            ["Build a new city", "建一座新城"],
            ["Make fireworks", "做烟花"],
          ],
          ['"In 1605, a small group of men wanted to kill King James."', "1605年，一小群人想杀死詹姆斯国王。"],
        ],
        [
          ["Why did people in London light fires that night?", "那天晚上伦敦人为什么生火？"],
          ["They were happy that the king was alive", "他们为国王还活着而高兴"],
          [
            ["It was very cold", "天很冷"],
            ["They wanted to cook", "他们想做饭"],
          ],
          [
            '"That night, people in London lit fires to show they were happy that the king was alive."',
            "那天晚上，伦敦人生起火来，表示他们为国王还活着而高兴。",
          ],
        ],
        [
          ["Why do many families go to big public shows?", "为什么很多家庭去看大型公共烟花表演？"],
          ["Fireworks can be dangerous", "烟花可能有危险"],
          [
            ["The shows are free", "表演是免费的"],
            ["They have no garden", "他们没有花园"],
          ],
          [
            '"Fireworks can be dangerous, so many families now go to big public shows in parks."',
            "烟花可能有危险，所以现在很多家庭去公园看大型公共表演。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-tomato-fight",
      title: ["The Biggest Food Fight in the World", "世界上最大的食物大战"],
      body: `Every year, on the last Wednesday of August, a small town in Spain becomes very red. The town is called Bunol, and the festival is La Tomatina. It is a huge tomato fight.

Nobody is sure how it started. The best known story says that in 1945, some young people had a fight in the town square. They threw tomatoes from a vegetable stall. The next year, they came back with their own tomatoes, and the custom began.

Today, about twenty thousand people come from all over the world. They need a ticket, because the town is small. Only about nine thousand people live there. In the morning, big trucks bring more than one hundred tons of very ripe tomatoes. At eleven o'clock, a loud sound starts the fight. Then everybody throws tomatoes at everybody. After one hour, another sound ends it, and nobody may throw any more.

There are rules. You must squash the tomatoes in your hand before you throw them, so they do not hurt. Many people wear swimming goggles to keep their eyes safe.

When it ends, the streets are full of red juice. Fire trucks wash the streets with water, and people wash in the river.`,
      names: ["Spain", "Bunol", "La", "Tomatina"],
      glossed: ["tomato", "tomatoes", "stall", "custom", "trucks", "tons", "ripe", "rules", "squash", "goggles"],
      questions: [
        [
          ["When is La Tomatina?", "西红柿节在什么时候？"],
          ["On the last Wednesday of August", "八月的最后一个星期三"],
          [
            ["On the first day of the year", "一月一日"],
            ["Every Sunday", "每个星期天"],
          ],
          [
            '"Every year, on the last Wednesday of August, a small town in Spain becomes very red."',
            "每年八月的最后一个星期三，西班牙的一个小镇会变得一片通红。",
          ],
        ],
        [
          ["How long does the fight last?", "大战持续多久？"],
          ["One hour", "一个小时"],
          [
            ["One day", "一天"],
            ["Ten minutes", "十分钟"],
          ],
          ['"After one hour, another sound ends it, and nobody may throw any more."', "一个小时后，又一声响结束大战，谁也不准再扔了。"],
        ],
        [
          ["Why must you squash the tomatoes before you throw them?", "为什么扔之前要把西红柿捏碎？"],
          ["So they do not hurt", "这样不会伤人"],
          [
            ["So they fly further", "这样飞得更远"],
            ["So they taste better", "这样更好吃"],
          ],
          [
            '"You must squash the tomatoes in your hand before you throw them, so they do not hurt."',
            "扔之前必须先在手里把西红柿捏碎，这样就不会伤人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-day-for-children",
      title: ["A Day for Children", "儿童节"],
      body: `In China, the first of June is a day for children. It is a day to celebrate children and to think about their rights and their happiness.

On this day, many primary schools have no lessons, or only half a day. Instead, there are shows, games and parties. Children sing, dance and act in front of their parents and teachers. In the afternoon, many families go to a park, a zoo or a cinema. Parks are often free for children on this day.

Many other countries have a day for children too, but on different dates. In Japan, it is on the fifth of May. Families hang long fish made of bright cloth outside their homes, one for each child. The fish move in the wind as if they were swimming. The fish is a carp, which can swim up strong rivers, so it is a wish that children will grow up strong and brave.

In Turkey, it is on the twenty-third of April.

The United Nations also has a day for all the children of the world, on the twentieth of November. Its message is that every child has the right to be safe, to learn and to play.`,
      names: ["China", "Japan", "Turkey", "United", "Nations", "World"],
      glossed: ["celebrate", "rights", "happiness", "primary", "dates", "cloth", "carp", "twentieth", "message"],
      questions: [
        [
          ["When is the day for children in China?", "中国的儿童节在哪天？"],
          ["The first of June", "六月一日"],
          [
            ["The fifth of May", "五月五日"],
            ["The twentieth of November", "十一月二十日"],
          ],
          ['"In China, the first of June is a day for children."', "在中国，六月一日是儿童节。"],
        ],
        [
          ["What do families in Japan hang outside their homes?", "日本家庭在屋外挂什么？"],
          ["Long fish made of bright cloth", "彩布做的长鱼"],
          [
            ["Red lanterns", "红灯笼"],
            ["Paper birds", "纸鸟"],
          ],
          [
            '"Families hang long fish made of bright cloth outside their homes, one for each child."',
            "家家户户在屋外挂彩布做的长鱼，每个孩子一条。",
          ],
        ],
        [
          ["What is the message of the day of the United Nations?", "世界儿童日的主题是什么？"],
          ["Every child has the right to be safe, to learn and to play", "每个孩子都有安全、学习和玩耍的权利"],
          [
            ["Children should work", "孩子们应该工作"],
            ["Children should not play", "孩子们不应该玩"],
          ],
          [
            '"Its message is that every child has the right to be safe, to learn and to play."',
            "它的主题是：每个孩子都有安全、学习和玩耍的权利。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-chuseok-in-korea",
      title: ["Chuseok in Korea", "韩国的中秋节"],
      body: `In China, people celebrate the Mid-Autumn Festival in September or October. In South Korea, there is a festival at the same time. It is called Chuseok, and it is one of the most important holidays of the year.

Chuseok is a harvest festival. People say thank you for the food from the fields. Most people have three days off work and school. Many families travel back to their home towns, so the roads and trains are very busy.

On the morning of Chuseok, families prepare a table with food for family members who have died. They put rice, fruit, meat and cakes on the table, and they bow to remember them. Later, many families visit the graves of their family members and clean them.

The most famous Chuseok food is songpyeon. These are small rice cakes in the shape of a half moon. Inside, there are sweet things such as sesame seeds, honey or beans. Families make them together the night before. People say that if you make beautiful songpyeon, you will have a beautiful daughter or son one day.

In the evening, people look at the full moon and make a wish. Some people also play traditional games and wear hanbok, the traditional Korean clothes.`,
      names: ["China", "Mid-Autumn", "Festival", "September", "October", "South", "Korea", "Chuseok", "Korean"],
      glossed: ["harvest", "prepare", "bow", "graves", "songpyeon", "sesame", "seeds", "honey", "traditional", "hanbok"],
      questions: [
        [
          ["What kind of festival is Chuseok?", "秋夕是什么样的节日？"],
          ["A harvest festival", "一个丰收节"],
          [
            ["A spring festival", "一个春节"],
            ["A festival of lights", "一个灯节"],
          ],
          ['"Chuseok is a harvest festival."', "秋夕是一个丰收节。"],
        ],
        [
          ["What is songpyeon?", "松饼是什么？"],
          ["Small rice cakes in the shape of a half moon", "半月形的小米糕"],
          [
            ["A kind of traditional clothes", "一种传统服装"],
            ["A game for children", "一种儿童游戏"],
          ],
          ['"These are small rice cakes in the shape of a half moon."', "它们是半月形的小米糕。"],
        ],
        [
          ["What do people do in the evening?", "人们晚上做什么？"],
          ["Look at the full moon and make a wish", "赏满月并许愿"],
          [
            ["Go back to work", "回去上班"],
            ["Clean the roads", "打扫道路"],
          ],
          ['"In the evening, people look at the full moon and make a wish."', "晚上，人们赏满月并许愿。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-day-for-mothers",
      title: ["A Day for Mothers", "母亲节"],
      body: `In many countries, there is a special day for mothers on the second Sunday in May. China, the United States and Australia all have it. It is a day to thank mothers for everything they do.

The modern day for mothers began in the United States. A woman called Anna Jarvis wanted a special day to remember her own mother, who died in 1905. She wrote many letters to important people. In 1914, the day became a holiday in the whole country. Soon, many other countries started it too.

On this day, children make cards, cook breakfast or give flowers. The most loved flower is the carnation. On the first day for mothers, Anna Jarvis gave white carnations. Her mother had loved them.

But later, Anna Jarvis was not happy. She saw shops selling cards, flowers and chocolates for a lot of money. She thought this was wrong. She wanted people to write a letter by hand and spend time with their mothers, not just buy things.

Not every country has this day in May. In Britain, it comes in March, three weeks before Easter.

What can you do? A present is nice, but maybe Anna Jarvis was right. A few kind words and some time together can mean the most.`,
      names: ["China", "United", "States", "Australia", "Anna", "Jarvis", "Britain", "Easter"],
      glossed: ["modern", "carnation", "carnations", "chocolates"],
      questions: [
        [
          ["When is the day for mothers in China and the United States?", "中国和美国的母亲节在什么时候？"],
          ["On the second Sunday in May", "五月的第二个星期日"],
          [
            ["On the first of March", "三月一日"],
            ["In August", "八月"],
          ],
          [
            '"In many countries, there is a special day for mothers on the second Sunday in May. China, the United States and Australia all have it."',
            "在包括中国、美国和澳大利亚在内的许多国家，母亲节是五月的第二个星期日。",
          ],
        ],
        [
          ["Why did Anna Jarvis give white carnations?", "安娜·贾维斯为什么送白色康乃馨？"],
          ["Her mother had loved them", "她母亲生前很喜欢"],
          [
            ["They were cheap", "它们便宜"],
            ["They were the only flowers", "那是唯一的花"],
          ],
          ['"Anna Jarvis gave white carnations. Her mother had loved them."', "安娜·贾维斯送了白色康乃馨，她母亲生前很喜欢这种花。"],
        ],
        [
          ["Why was Anna Jarvis not happy later?", "安娜·贾维斯后来为什么不高兴？"],
          ["Shops were selling things for a lot of money", "商店借机高价卖东西"],
          [
            ["Nobody remembered the day", "没人记得这一天"],
            ["Her mother was angry", "她母亲生气了"],
          ],
          ['"She saw shops selling cards, flowers and chocolates for a lot of money."', "她看到商店把贺卡、鲜花和巧克力卖得很贵。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-kite-festival",
      title: ["The Kite Festival", "风筝节"],
      body: `Every April, the city of Weifang in Shandong holds a famous kite festival. People call Weifang "the kite capital of the world". People who make and fly kites come from many countries to take part.

Kites have a very long history in China. People say that more than two thousand years ago, a man made a bird out of wood that could fly. Later, people made kites from paper and bamboo. At first, kites were sometimes used to send messages. Later, flying kites became a game for children and adults in spring.

At the Weifang festival, the sky is full of colour. There are kites in the shape of dragons, fish, butterflies and birds. Some dragon kites are very long, with more than one hundred parts, and they need several people to fly them. There are also very small kites, no bigger than your hand.

In Weifang, people still make kites by hand. They cut thin pieces of bamboo, bend them over a small fire and tie them together. Then they cover them with paper or silk and paint them in bright colours. A good kite must be light and balanced, or it will not fly well.

There is also a kite museum in the city. People can learn about the history of kites and even make their own.`,
      names: ["April", "Weifang", "Shandong", "China"],
      glossed: [
        "kite",
        "kites",
        "capital",
        "flyers",
        "bamboo",
        "adults",
        "colour",
        "colours",
        "dragons",
        "dragon",
        "butterflies",
        "bend",
        "tie",
        "silk",
        "balanced",
        "museum",
      ],
      questions: [
        [
          ["What do people call Weifang?", "人们怎样称呼潍坊？"],
          ["The kite capital of the world", "世界风筝之都"],
          [
            ["The city of dragons", "龙之城"],
            ["The capital of China", "中国的首都"],
          ],
          ["\"People call Weifang 'the kite capital of the world'.\"", '人们称潍坊为"世界风筝之都"。'],
        ],
        [
          ["What were kites sometimes used for at first?", "起初风筝有时用来做什么？"],
          ["To send messages", "传递信息"],
          [
            ["To catch fish", "捕鱼"],
            ["To carry people", "载人"],
          ],
          ['"At first, kites were sometimes used to send messages."', "起初，风筝有时用来传递信息。"],
        ],
        [
          ["What must a good kite be?", "好风筝必须怎样？"],
          ["Light and balanced", "轻而平衡"],
          [
            ["Heavy and big", "又重又大"],
            ["Made of metal", "用金属做"],
          ],
          ['"A good kite must be light and balanced, or it will not fly well."', "好风筝必须轻而平衡，否则飞不好。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-longest-night",
      title: ["The Longest Night", "最长的夜晚"],
      body: `In the north of the world, the shortest day and the longest night of the year come around the twenty-first or twenty-second of December. In China, this day is called Dongzhi, the Winter Solstice. It is one of the twenty-four solar terms of the old Chinese calendar. For a long time, it was a big festival.

After Dongzhi, the days slowly get longer again. In the past, people saw this as the start of warm weather. Families gathered together and ate a big meal.

Food is still the most important part of the day. In the north of China, people eat dumplings. An old saying goes: "If you do not eat dumplings at Dongzhi, your ears will freeze." In the south, many families eat tangyuan. These are small balls of sticky rice in sweet soup. Their round shape means the family is together.

Dongzhi also starts the coldest time of the year. People in the north count nine periods of nine days, eighty-one days in all. They say that after the ninth nine, spring has come. Some children used to draw a picture with eighty-one parts and color one part every day.

So even on the darkest night, Dongzhi reminds people that light and spring will return.`,
      names: ["China", "Dongzhi", "Winter", "Solstice", "Chinese"],
      glossed: [
        "solar",
        "terms",
        "calendar",
        "return",
        "gathered",
        "saying",
        "freeze",
        "tangyuan",
        "sticky",
        "periods",
        "ninth",
        "reminds",
      ],
      questions: [
        [
          ["When is Dongzhi?", "冬至在什么时候？"],
          ["Around the twenty-first or twenty-second of December", "十二月二十一日或二十二日前后"],
          [
            ["On the first of January", "一月一日"],
            ["In the middle of summer", "夏天中间"],
          ],
          [
            '"In the north of the world, the shortest day and the longest night of the year come around the twenty-first or twenty-second of December."',
            "在北半球，一年中白天最短、夜晚最长的一天在十二月二十一日或二十二日前后。",
          ],
        ],
        [
          ["What do people in the north of China eat at Dongzhi?", "中国北方人冬至吃什么？"],
          ["Dumplings", "饺子"],
          [
            ["Mooncakes", "月饼"],
            ["Rice balls in soup", "汤圆"],
          ],
          ['"In the north of China, people eat dumplings."', "在中国北方，人们吃饺子。"],
        ],
        [
          ["How many days do people in the north count after Dongzhi?", "北方人从冬至开始数多少天？"],
          ["Eighty-one", "八十一天"],
          [
            ["Nine", "九天"],
            ["Twenty-four", "二十四天"],
          ],
          ['"People in the north count nine periods of nine days, eighty-one days in all."', "北方人数九个九天，一共八十一天。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-graduation-day",
      title: ["Graduation Day", "毕业典礼"],
      body: `In June, my brother Leo finished high school. Our whole family went to his graduation. It was a big day for him, and for us too.

The graduation was in the school sports hall. The students wore long dark blue gowns and square hats with a tassel on top. Parents, grandparents and friends sat in rows of chairs. Everyone had a camera or a phone ready.

First, the head teacher gave a speech. She talked about the last three years and said she was proud of every student. Then one student, chosen by her classmates, gave a speech too. She made everyone laugh with funny stories about their teachers.

Next came the most important part. The students walked onto the stage one by one. When a student heard their name, they shook hands with the head teacher and got a certificate. When they called Leo, my mom cried, and my grandpa shouted, "Well done!" very loudly. Everyone laughed.

At the end, all the students moved the tassel on their hats from the right side to the left side. Then they threw their hats high into the air. It was a wonderful moment.

After the graduation, we went to a restaurant to celebrate. Leo will go to university in September. He says he is a little nervous, but very excited.`,
      names: ["June", "Leo", "September"],
      glossed: ["graduation", "gowns", "square", "tassel", "rows", "speech", "certificate", "nervous"],
      questions: [
        [
          ["What did the students wear?", "学生们穿什么？"],
          ["Long dark blue gowns and square hats", "深蓝色长袍和方帽"],
          [
            ["Their sports clothes", "运动服"],
            ["White shirts and red ties", "白衬衫和红领带"],
          ],
          ['"The students wore long dark blue gowns and square hats with a tassel on top."', "学生们穿深蓝色长袍，戴顶上有流苏的方帽。"],
        ],
        [
          ["What did Grandpa do when Leo's name was called?", "叫到利奥的名字时，爷爷做了什么？"],
          ['He shouted "Well done!" very loudly', '他大声喊"真棒！"'],
          [
            ["He cried quietly", "他悄悄地哭了"],
            ["He went on the stage", "他走上了台"],
          ],
          ["\"My grandpa shouted, 'Well done!' very loudly.\"", '我爷爷大声喊："真棒！"'],
        ],
        [
          ["What did the students do at the end?", "学生们最后做了什么？"],
          ["They threw their hats into the air", "他们把帽子抛向空中"],
          [
            ["They sang a song", "他们唱了一首歌"],
            ["They gave the teachers flowers", "他们给老师献花"],
          ],
          ['"Then they threw their hats high into the air."', "然后他们把帽子高高抛向空中。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-songkran-the-water-festival",
      title: ["Songkran, the Water Festival", "宋干节：泼水节"],
      body: `In the middle of April, the weather in Thailand is very hot. That is when Thai people have Songkran, their old New Year. It is three days long, from the thirteenth to the fifteenth of April.

Songkran is famous for water. In the streets, people throw water at each other. They use buckets, cups and big water guns. Friends, strangers, children and grandparents all join in. Nobody stays dry, and nobody is angry. In the heat, the cold water feels wonderful.

But the water fight is only one part of Songkran. The festival is also about older, quieter things. Water means washing away bad luck from the old year. Many people visit temples. They gently pour water over statues of the Buddha. Young people pour water over the hands of their parents and grandparents to show respect. In return, the older people wish them good luck.

Before Songkran, families clean their houses. Many people travel home from the cities to be with their families. The festival is a time to start fresh.

There are water festivals at the same time in Laos, Myanmar and Cambodia. The Dai people in Yunnan in China have one too.

In 2023, Songkran joined a world list of special old festivals.`,
      names: ["Thailand", "Thai", "Songkran", "New", "Year", "Buddha", "Laos", "Myanmar", "Cambodia", "Dai", "Yunnan", "China"],
      glossed: ["buckets", "guns", "strangers", "temples", "gently", "pour", "statues", "respect", "return", "fresh"],
      questions: [
        [
          ["When is Songkran?", "宋干节在什么时候？"],
          ["From the thirteenth to the fifteenth of April", "四月十三日到十五日"],
          [
            ["On the first of January", "一月一日"],
            ["In the middle of October", "十月中旬"],
          ],
          ['"It is three days long, from the thirteenth to the fifteenth of April."', "它持续三天，从四月十三日到十五日。"],
        ],
        [
          ["What does water mean at Songkran?", "宋干节的水有什么意义？"],
          ["Washing away bad luck", "洗去霉运"],
          [
            ["Money for the new year", "新年的钱"],
            ["A good harvest of fish", "鱼的丰收"],
          ],
          ['"Water means washing away bad luck from the old year."', "水意味着洗去旧年的霉运。"],
        ],
        [
          ["Why do young people pour water over the hands of older people?", "年轻人为什么往长辈手上浇水？"],
          ["To show respect", "表示尊敬"],
          [
            ["To clean their hands for dinner", "为吃饭洗手"],
            ["To make them laugh", "逗他们笑"],
          ],
          [
            '"Young people pour water over the hands of their parents and grandparents to show respect."',
            "年轻人往父母和祖父母的手上浇水，表示尊敬。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-spring-festival-in-london",
      title: ["Spring Festival in London", "伦敦的春节"],
      body: `Spring Festival is not only celebrated in China. In many cities around the world, people celebrate it too. One of the biggest celebrations outside Asia is in London.

My cousin Amy lives in London, and this year she sent me photos and a long message about it.

"The celebration was on the Sunday after the new year," she wrote. "It was cold, but there were thousands of people in the streets. Many of them were not Chinese. Everyone wanted to see the parade."

The parade started in the morning. There were lion dancers, dragon dancers and people playing drums. Some children wore red clothes and carried lanterns. The dragon was very long, and about ten people held it up on sticks. It moved like a real animal.

Then the parade arrived at Trafalgar Square, one of the most famous squares in London. There was a big stage there, with music, kung fu shows and singing. In Chinatown, near the square, red lanterns hung across the streets. The restaurants were full, and people waited in long lines for dumplings.

"It felt like home," Amy wrote. "But it was also special to see people from so many countries enjoying our festival."`,
      names: ["Spring", "Festival", "China", "Asia", "London", "Amy", "Sunday", "Chinese", "Trafalgar", "Square", "Chinatown"],
      glossed: [
        "celebrations",
        "celebration",
        "parade",
        "lion",
        "dancers",
        "dragon",
        "drums",
        "lanterns",
        "squares",
        "kung",
        "fu",
        "dumplings",
      ],
      questions: [
        [
          ["Who went to the celebration in London?", "谁去了伦敦的庆祝活动？"],
          ["Thousands of people, many of them not Chinese", "成千上万的人，很多不是中国人"],
          [
            ["Only Chinese people", "只有中国人"],
            ["Only children", "只有孩子"],
          ],
          ['"There were thousands of people in the streets. Many of them were not Chinese."', "街上有成千上万的人，很多都不是中国人。"],
        ],
        [
          ["How many people held up the dragon?", "多少人举着龙？"],
          ["About ten", "大约十个"],
          [
            ["Two", "两个"],
            ["One hundred", "一百个"],
          ],
          ['"The dragon was very long, and about ten people held it up on sticks."', "龙很长，大约十个人用杆子把它举起来。"],
        ],
        [
          ["How did Amy feel?", "埃米感觉怎样？"],
          ["It felt like home", "感觉像在家一样"],
          [
            ["She felt very cold and sad", "她感到又冷又难过"],
            ["She was bored", "她觉得无聊"],
          ],
          ['"It felt like home," Amy wrote.', '埃米写道："感觉像在家一样。"'],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-world-book-day",
      title: ["World Book Day", "世界读书日"],
      body: `The twenty-third of April is World Book Day. The United Nations chose this date in 1995. It is a day to celebrate books and reading, and to help more children around the world enjoy them.

Why this date? On the twenty-third of April, the Spanish city of Barcelona has an old festival for Saint George. On this day, people give each other roses and books. Also, two famous writers, William Shakespeare and Miguel de Cervantes, died in April 1616.

At our school, World Book Day is one of the best days of the year. Students and teachers come to school as characters from books. This year, my teacher was a wizard, and my best friend was a girl from a famous story who goes down a rabbit hole. I was a detective with a big hat and a magnifying glass.

In the morning, older students read stories to the younger ones. In the afternoon, we had a book swap. Everyone brought a book that they had finished, and took a new one home. I swapped my old adventure book for a book about space.

In the UK and Ireland, children also get a special ticket. They can use it to get a small book for free at a bookshop.

What book will you read this World Book Day?`,
      names: [
        "April",
        "World",
        "Book",
        "Day",
        "United",
        "Nations",
        "Spanish",
        "Barcelona",
        "Saint",
        "George",
        "William",
        "Shakespeare",
        "Miguel",
        "de",
        "Cervantes",
        "UK",
        "Ireland",
      ],
      glossed: ["roses", "characters", "wizard", "detective", "magnifying", "glass", "swap", "swapped", "adventure", "bookshop"],
      questions: [
        [
          ["What do people give each other in Barcelona on this day?", "这一天巴塞罗那的人们互相送什么？"],
          ["Roses and books", "玫瑰和书"],
          [
            ["Cakes and cards", "蛋糕和卡片"],
            ["Money", "钱"],
          ],
          ['"On this day, people give each other roses and books."', "这一天，人们互相赠送玫瑰和书。"],
        ],
        [
          ["How did students come to school?", "学生们怎样来上学？"],
          ["As characters from books", "打扮成书中的人物"],
          [
            ["In their sports clothes", "穿运动服"],
            ["In their pajamas", "穿睡衣"],
          ],
          ['"Students and teachers come to school as characters from books."', "学生和老师打扮成书中人物来上学。"],
        ],
        [
          ["What happened at the book swap?", "换书活动上发生了什么？"],
          ["Everyone brought a book and took a new one home", "每人带一本书，换一本新的回家"],
          [
            ["Everyone bought new books", "每人买新书"],
            ["Teachers took all the books", "老师拿走了所有书"],
          ],
          ['"Everyone brought a book that they had finished, and took a new one home."', "每个人带来一本读完的书，再带一本新的回家。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-a-day-for-dolls",
      title: ["A Day for Dolls", "女儿节的娃娃"],
      body: `On the third of March, many families in Japan celebrate Hinamatsuri, the Doll Festival. It is also called the Day of Girls. On this day, families wish their daughters good health and a happy life.

A few weeks before the festival, families take out a special set of dolls. The dolls wear beautiful old clothes from the old court of the emperor of Japan. They sit on steps covered with a red cloth. At the top sit the emperor and the empress. On the steps below are ladies, musicians and other people from the court. A full set can have seven steps and fifteen dolls.

These dolls are often very old and very expensive. Some families keep the same set for many years and give it from mother to daughter.

On the day, girls invite their friends and eat special food. There are diamond-shaped rice cakes in pink, white and green. There is a sweet rice drink and colorful rice crackers.

There is also an old belief about the dolls. Families must put them away soon after the festival. If they leave them out too long, people say, the daughter will marry late!

Japan also has a day for children in May. In the past, it was a day for boys.`,
      names: ["Japan", "Hinamatsuri", "Doll", "Festival"],
      glossed: [
        "celebrate",
        "dolls",
        "daughters",
        "emperor",
        "court",
        "cloth",
        "empress",
        "musicians",
        "daughter",
        "diamond-shaped",
        "pink",
        "colorful",
        "crackers",
        "belief",
        "marry",
      ],
      questions: [
        [
          ["When is Hinamatsuri?", "女儿节在什么时候？"],
          ["On the third of March", "三月三日"],
          [
            ["In May", "五月"],
            ["On the first of January", "一月一日"],
          ],
          [
            '"On the third of March, many families in Japan celebrate Hinamatsuri, the Doll Festival."',
            "三月三日，日本很多家庭庆祝女儿节，也就是人偶节。",
          ],
        ],
        [
          ["Who sits at the top of the steps?", "谁坐在台阶的最上面？"],
          ["The emperor and the empress", "天皇和皇后"],
          [
            ["The girls of the family", "家里的女孩"],
            ["The musicians", "乐师"],
          ],
          ['"At the top sit the emperor and the empress."', "最上面坐着天皇和皇后。"],
        ],
        [
          ["What happens if families leave the dolls out too long?", "如果娃娃摆太久会怎样？"],
          ["People say the daughter will marry late", "人们说女儿会晚嫁"],
          [
            ["The dolls will break", "娃娃会坏"],
            ["The family will get rich", "家里会发财"],
          ],
          ['"If they leave them out too long, people say, the daughter will marry late!"', "人们说，如果摆得太久，女儿会晚嫁！"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-new-year-on-the-first-day-of-spring",
      title: ["New Year on the First Day of Spring", "春天第一天的新年"],
      body: `For many people in Iran, Afghanistan, Central Asia and other places, the new year does not start in January. It starts on the first day of spring, around the twentieth or twenty-first of March. This festival is called Nowruz, which means "new day". People have celebrated it for about three thousand years.

Before Nowruz, families clean their homes from top to bottom. They buy new clothes. Many people grow green shoots of wheat or lentils in a dish. The green shoots mean new life.

In Iran, families make a special table called the haft-seen. On it, they put seven things whose names start with the same sound in Persian. There are things like apples, garlic and the green shoots. Each one has a meaning, like health or a long life. Many families also add a mirror, painted eggs and goldfish in a bowl.

On the last Wednesday evening of the old year, people light small fires outside. Some jump over them for good luck.

During Nowruz, people visit their relatives, starting with the oldest. Children get gifts or money.

On the thirteenth day, families go outside for a picnic. They throw the green shoots into a river. Then the new year can really begin.`,
      names: ["Iran", "Afghanistan", "Central", "Asia", "Nowruz", "Persian"],
      glossed: [
        "celebrated",
        "shoots",
        "wheat",
        "lentils",
        "dish",
        "haft-seen",
        "garlic",
        "meaning",
        "mirror",
        "goldfish",
        "relatives",
        "gifts",
        "thirteenth",
        "picnic",
      ],
      questions: [
        [
          ["When does Nowruz start?", "诺鲁孜节什么时候开始？"],
          ["On the first day of spring", "春天的第一天"],
          [
            ["On the first of January", "一月一日"],
            ["On the first day of winter", "冬天的第一天"],
          ],
          [
            '"It starts on the first day of spring, around the twentieth or twenty-first of March."',
            "它在春天的第一天开始，大约在三月二十日或二十一日。",
          ],
        ],
        [
          ["What do the green shoots mean?", "绿芽代表什么？"],
          ["New life", "新生命"],
          [
            ["Money", "钱"],
            ["Rain", "雨"],
          ],
          ['"The green shoots mean new life."', "绿芽代表新生命。"],
        ],
        [
          ["What do families do on the thirteenth day?", "第十三天家人们做什么？"],
          ["They go outside for a picnic", "去户外野餐"],
          [
            ["They clean the house", "打扫房子"],
            ["They light fires", "点火"],
          ],
          ['"On the thirteenth day, families go outside for a picnic."', "第十三天，家人们去户外野餐。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-running-with-pancakes",
      title: ["Running with Pancakes", "举着煎饼赛跑"],
      body: `In Britain, there is a day called Shrove Tuesday. Most people call it Pancake Day. It comes in February or March, the day before the start of Lent.

Lent is a time of forty days before Easter. In the past, many Christians did not eat rich foods like eggs, milk and butter during Lent. So on the day before, families used up all these foods. The easiest way was to make pancakes. The tradition stayed, and today many families still eat pancakes on that day. British pancakes are thin. People often eat them with lemon juice and sugar.

The most famous part of Pancake Day happens in the small town of Olney. There, women have run a pancake race for hundreds of years. Some people say it started in 1445. The story says that a woman was making pancakes when she heard the church bell. She was late, so she ran to church with her pan in her hand!

Today, the runners wear an apron and a scarf. They must run about four hundred meters while they hold a pan with a pancake in it. They must toss the pancake at the start and at the end. The winner gets a kiss from the bell ringer.`,
      names: ["Britain", "Shrove", "Tuesday", "Pancake", "Day", "Lent", "Easter", "Christians", "British", "Olney"],
      glossed: [
        "pancake",
        "pancakes",
        "tradition",
        "juice",
        "church",
        "bell",
        "pan",
        "runners",
        "apron",
        "scarf",
        "meters",
        "toss",
        "ringer",
      ],
      questions: [
        [
          ["Why did families make pancakes on this day?", "家庭为什么在这天做煎饼？"],
          ["To use up eggs, milk and butter before Lent", "在大斋期前用完鸡蛋、牛奶和黄油"],
          [
            ["Because it was a birthday", "因为是生日"],
            ["Because pancakes were cheap in March", "因为三月煎饼便宜"],
          ],
          ['"So on the day before, families used up all these foods."', "所以在前一天，家庭把这些食物都用完。"],
        ],
        [
          ["Why did the woman in the story run?", "故事里的女人为什么跑？"],
          ["She was late for church", "她去教堂要迟到了"],
          [
            ["She was in a race", "她在比赛"],
            ["Her house was on fire", "她家着火了"],
          ],
          ['"She was late, so she ran to church with her pan in her hand!"', "她迟到了，所以手里拿着锅就跑去了教堂！"],
        ],
        [
          ["What must the runners do with the pancake?", "赛跑者必须对煎饼做什么？"],
          ["Toss it at the start and the end", "在起点和终点把它抛起来翻面"],
          [
            ["Eat it while they run", "边跑边吃"],
            ["Give it to the bell ringer", "交给敲钟人"],
          ],
          ['"They must toss the pancake at the start and at the end."', "他们必须在起点和终点把煎饼抛起来翻面。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-lantern-riddles",
      title: ["Lantern Riddles", "猜灯谜"],
      body: `The Lantern Festival is on the fifteenth day of the first month of the Chinese year. It is the last day of the Spring Festival celebrations. On this night, people eat sweet rice balls, look at the full moon and walk among beautiful lanterns. They also do something fun: they guess lantern riddles.

A riddle is a question or a short poem with a hidden answer. During the Lantern Festival, people write riddles on pieces of paper and hang them on the lanterns. Visitors read the riddles and try to guess the answers. If you guess correctly, you sometimes win a small prize, such as a sweet or a little toy.

Many lantern riddles are about Chinese characters. The riddle describes the parts of a character, and you must guess which character it is. Other riddles are about animals, things in the house or famous places. Here is one: "What has a face and two hands, but no arms or legs?" The answer is a clock.

People have guessed lantern riddles for more than eight hundred years.

This year, our school had a lantern riddle game. Our teacher hung riddles all around the classroom. I guessed seven of them and won a pencil. My friend guessed ten!`,
      names: ["Lantern", "Festival", "Chinese", "Spring"],
      glossed: [
        "celebrations",
        "riddles",
        "riddle",
        "poem",
        "hidden",
        "hang",
        "hung",
        "visitors",
        "correctly",
        "prize",
        "characters",
        "character",
      ],
      questions: [
        [
          ["What is a riddle?", "谜语是什么？"],
          ["A question or short poem with a hidden answer", "带有隐藏答案的问题或短诗"],
          [
            ["A kind of lantern", "一种灯笼"],
            ["A sweet rice ball", "一个甜汤圆"],
          ],
          ['"A riddle is a question or a short poem with a hidden answer."', "谜语是带有隐藏答案的问题或短诗。"],
        ],
        [
          ["What can you win if you guess correctly?", "猜对了能赢什么？"],
          ["A small prize, such as a sweet", "一个小奖品，比如一颗糖"],
          [
            ["A lot of money", "很多钱"],
            ["A new house", "一座新房子"],
          ],
          [
            '"If you guess correctly, you sometimes win a small prize, such as a sweet or a little toy."',
            "猜对了，有时能赢一个小奖品，比如一颗糖或一个小玩具。",
          ],
        ],
        [
          ["How many riddles did the writer guess?", "作者猜对了几个谜语？"],
          ["Seven", "七个"],
          [
            ["Ten", "十个"],
            ["None", "一个也没有"],
          ],
          ['"I guessed seven of them and won a pencil."', "我猜对了七个，赢了一支铅笔。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-little-boats-of-light",
      title: ["Little Boats of Light", "河上的小灯船"],
      body: `On the night of the full moon in the twelfth month of the old Thai calendar, usually in November, people in Thailand celebrate Loy Krathong. "Loy" means "to float", and a "krathong" is a small boat.

Before the festival, people make their krathongs. The traditional way uses a round slice from the trunk of a banana tree. They cover it with banana leaves, folded into beautiful shapes. On top, they put flowers, a candle and three sticks of incense.

When the moon rises, people walk to rivers, lakes and canals. They light the candle and the incense. Many people make a wish. Some put a small coin, a piece of their hair or their nails on the krathong. This means letting go of bad luck and sad things from the past year. Then they gently put the krathong on the water and watch it float away.

Thousands of little lights move slowly across the dark water. It is very beautiful. Couples often float a krathong together. People say that if it floats far, their love will last.

Today, some people worry about the rivers. Krathongs made of foam can harm the water. So more people now use bread or leaves, which fish can eat or which break down quickly.`,
      names: ["Thai", "Thailand", "Loy", "Krathong"],
      glossed: [
        "calendar",
        "celebrate",
        "float",
        "krathong",
        "krathongs",
        "traditional",
        "slice",
        "trunk",
        "banana",
        "folded",
        "candle",
        "sticks",
        "incense",
        "rises",
        "canals",
        "nails",
        "gently",
        "couples",
        "floats",
        "foam",
        "harm",
      ],
      questions: [
        [
          ["What is a krathong?", "水灯是什么？"],
          ["A small boat", "一只小船"],
          [
            ["A big lamp", "一盏大灯"],
            ["A kind of fish", "一种鱼"],
          ],
          ['""Loy" means "to float", and a "krathong" is a small boat."', "“Loy”的意思是“漂”，“krathong”是小船。"],
        ],
        [
          ["Why do some people put hair or nails on the krathong?", "为什么有人在水灯上放头发或指甲？"],
          ["To let go of bad luck", "放走霉运"],
          [
            ["To feed the fish", "喂鱼"],
            ["To make it heavy", "让它变重"],
          ],
          ['"This means letting go of bad luck and sad things from the past year."', "这意味着放走过去一年的霉运和坏心情。"],
        ],
        [
          ["Why do more people now use bread or leaves?", "为什么现在更多人用面包或叶子？"],
          ["Foam can harm the water", "泡沫塑料会污染水"],
          [
            ["Bread is cheaper", "面包更便宜"],
            ["Leaves are prettier", "叶子更漂亮"],
          ],
          ['"Krathongs made of foam can harm the water."', "用泡沫塑料做的水灯会污染水。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-song-festival-of-the-zhuang",
      title: ["The Song Festival", "壮族三月三"],
      body: `In Guangxi, in the south of China, there is a big festival on the third day of the third month of the Chinese year. It is the festival of the Zhuang people, and it is called "Three March Three". It is a festival of songs.

The Zhuang people have a long tradition of singing. In the past, young men and women met at song fairs in the hills. A group of boys sang a question, and a group of girls sang an answer. Then the boys answered again. These singing games could go on for hours. Sometimes, young people found a husband or a wife in this way!

Today, the festival is still full of music. People wear their best traditional clothes, sing folk songs and dance. In many towns, there are big singing competitions on the stage.

Food is also important. Families make rice in five colors: black, red, yellow, purple and white. The colors come from plants, not from paint. People also boil colorful eggs and give them to friends.

Another custom is throwing a cloth ball. The ball is beautifully made by hand, with long, bright ribbons. Young people throw it to each other in games.

Since 2014, people in Guangxi have two days off school and work for the festival, so everyone can join in.`,
      names: ["Guangxi", "China", "Chinese", "Zhuang"],
      glossed: [
        "tradition",
        "fairs",
        "husband",
        "traditional",
        "folk",
        "competitions",
        "stage",
        "purple",
        "boil",
        "colorful",
        "custom",
        "beautifully",
        "ribbons",
        "cloth",
      ],
      questions: [
        [
          ["When is the Zhuang song festival?", "壮族三月三在什么时候？"],
          ["On the third day of the third month of the Chinese year", "农历三月初三"],
          [
            ["On the first day of the year", "正月初一"],
            ["In the summer holiday", "暑假"],
          ],
          ['"There is a big festival on the third day of the third month of the Chinese year."', "在农历三月初三有一个盛大的节日。"],
        ],
        [
          ["How did the singing games work in the past?", "过去的对歌游戏是怎样的？"],
          ["Boys sang a question and girls sang an answer", "男孩唱问，女孩唱答"],
          [
            ["Everyone sang the same song", "所有人唱同一首歌"],
            ["Only old people sang", "只有老人唱"],
          ],
          ['"A group of boys sang a question, and a group of girls sang an answer."', "一群男孩唱出问题，一群女孩唱出回答。"],
        ],
        [
          ["Where do the colors of the rice come from?", "米饭的颜色来自哪里？"],
          ["From plants", "来自植物"],
          [
            ["From paint", "来自颜料"],
            ["From the eggs", "来自鸡蛋"],
          ],
          ['"The colors come from plants, not from paint."', "颜色来自植物，而不是颜料。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-dancing-for-the-ancestors",
      title: ["Dancing for the Ancestors", "为祖先跳舞"],
      body: `In summer, many families in Japan have Obon. In most places, it is in the middle of August. People believe that during Obon, the spirits of their ancestors come back home to visit them.

Before Obon, families clean their homes and the graves of their relatives. They put flowers, fruit and other food on a small table at home for the spirits.

On the first evening, families light small fires or lanterns outside their homes. The light helps the spirits find the way back. Many people travel from the big cities to their home towns, so trains and roads are very busy at this time.

The best part of Obon for many people is the bon dance. In parks, people dance in a big circle around a tall stage. Drummers play on the stage. Everyone can join in, old and young. People often wear a light summer kimono called a yukata. The dances are simple, and you can learn them by watching.

On the last night, families say goodbye to the spirits. In some places, people put paper lanterns with candles on rivers. The lanterns float away slowly, carrying the spirits back.

Obon is not a sad time. It is a time to remember, and to be together.`,
      names: ["Japan", "Obon"],
      glossed: [
        "ancestors",
        "spirits",
        "graves",
        "relatives",
        "lanterns",
        "bon",
        "circle",
        "stage",
        "drummers",
        "kimono",
        "yukata",
        "dances",
        "simple",
        "candles",
        "float",
      ],
      questions: [
        [
          ["What do people believe about Obon?", "人们相信盂兰盆节会发生什么？"],
          ["The spirits of ancestors come home", "祖先的灵魂回家"],
          [
            ["The sun stops for a day", "太阳停一天"],
            ["Animals can talk", "动物会说话"],
          ],
          [
            '"People believe that during Obon, the spirits of their ancestors come back home to visit them."',
            "人们相信在盂兰盆节期间，祖先的灵魂会回家看望他们。",
          ],
        ],
        [
          ["Why do families light fires or lanterns?", "家人为什么点火或灯笼？"],
          ["To help the spirits find the way back", "帮灵魂找到回家的路"],
          [
            ["To cook food", "做饭"],
            ["To keep warm", "取暖"],
          ],
          ['"The light helps the spirits find the way back."', "光帮灵魂找到回家的路。"],
        ],
        [
          ["What do people wear for the bon dance?", "人们跳盆舞时穿什么？"],
          ["A light summer kimono", "轻薄的夏季和服"],
          [
            ["A heavy coat", "厚大衣"],
            ["A sports shirt", "运动衫"],
          ],
          ['"People often wear a light summer kimono called a yukata."', "人们常穿一种叫浴衣的轻薄夏季和服。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-festival-of-the-sun",
      title: ["The Festival of the Sun", "太阳节"],
      body: `Every year on the twenty-fourth of June, the city of Cusco in Peru holds a huge festival called Inti Raymi. "Inti" means "sun" in Quechua, the old language of the Inca people. The festival celebrates the sun god.

The Inca people lived in the Andes mountains of South America. For them, the sun was the most important god. It gave light, warmth and food. In June, the days are shortest in this part of the world. This is the winter solstice. The Inca held Inti Raymi at this time to ask the sun to come back and give a good harvest.

After the Spanish took the land in the sixteenth century, the festival was stopped. For almost four hundred years, people did not hold it. Then, in 1944, people in Cusco brought it back.

Today, hundreds of actors in bright costumes take part. One actor plays the Inca king. He is carried on a golden seat through the streets. Music plays, and people dance. The main ceremony takes place at an old stone fortress above the city, called Sacsayhuaman.

Many thousands of people come to watch, from Peru and from all over the world. For the people of Cusco, it is a proud day to remember their history.`,
      names: ["Cusco", "Peru", "Inti", "Raymi", "Quechua", "Inca", "Andes", "South", "America", "Spanish", "Sacsayhuaman"],
      glossed: [
        "celebrates",
        "god",
        "warmth",
        "shortest",
        "solstice",
        "harvest",
        "sixteenth",
        "century",
        "actors",
        "costumes",
        "actor",
        "golden",
        "ceremony",
        "fortress",
        "proud",
      ],
      questions: [
        [
          ['What does "Inti" mean?', "“Inti”是什么意思？"],
          ["Sun", "太阳"],
          [
            ["Moon", "月亮"],
            ["King", "国王"],
          ],
          ['""Inti" means "sun" in Quechua, the old language of the Inca people."', "在印加人的古老语言克丘亚语中，“Inti”的意思是“太阳”。"],
        ],
        [
          ["Why did the Inca hold the festival in June?", "印加人为什么在六月举行这个节日？"],
          ["To ask the sun to come back", "请太阳回来"],
          [
            ["Because it was very hot", "因为很热"],
            ["To start the school year", "开始新学年"],
          ],
          [
            '"The Inca held Inti Raymi at this time to ask the sun to come back and give a good harvest."',
            "印加人在这个时候举行太阳节，请太阳回来，带来好收成。",
          ],
        ],
        [
          ["When did people in Cusco bring the festival back?", "库斯科人什么时候恢复了这个节日？"],
          ["In 1944", "1944年"],
          [
            ["In the sixteenth century", "十六世纪"],
            ["Last year", "去年"],
          ],
          ['"Then, in 1944, people in Cusco brought it back."', "后来，在1944年，库斯科人恢复了这个节日。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-seollal-in-korea",
      title: ["Seollal in Korea", "韩国的春节"],
      body: `In Korea, the New Year by the moon calendar is called Seollal. It is on the same day as the Spring Festival in China. It is one of the biggest holidays of the year, and most people have three days off.

Before Seollal, many people travel back to their home towns. The roads and trains are very busy. Families get together, and many people wear hanbok, the traditional Korean clothes, with bright colors and long skirts or loose trousers.

On the morning of Seollal, children do a deep bow to their grandparents and parents. They kneel on the floor and touch their hands to the floor. Then they say, "Have a lot of luck in the new year!" The older people give them good wishes, and often some money in a small bag.

The most important food is rice cake soup. The rice cakes are white and cut into thin round pieces, like coins. The white color means a clean, fresh start. People say that after you eat this soup, you are one year older!

After the meal, families play a traditional game with four sticks. You throw the sticks into the air, and the way they land tells you how far you can move your pieces on the board. It is noisy and fun, and grandparents often win!`,
      names: ["Korea", "Korean", "Seollal", "Spring", "Festival", "China"],
      glossed: ["calendar", "hanbok", "traditional", "loose", "trousers", "bow", "kneel", "luck", "wishes", "coins", "noisy"],
      questions: [
        [
          ["When is Seollal?", "韩国的春节在什么时候？"],
          ["On the same day as the Spring Festival in China", "和中国春节同一天"],
          [
            ["On the first of January", "一月一日"],
            ["In the middle of summer", "盛夏"],
          ],
          ['"It is on the same day as the Spring Festival in China."', "它和中国的春节是同一天。"],
        ],
        [
          ["What do children do on the morning of Seollal?", "春节早上孩子们做什么？"],
          ["They do a deep bow to their grandparents and parents", "向祖父母和父母深深鞠躬"],
          [
            ["They go to school", "去上学"],
            ["They cook the soup", "煮汤"],
          ],
          [
            '"On the morning of Seollal, children do a deep bow to their grandparents and parents."',
            "春节早上，孩子们向祖父母和父母行大礼。",
          ],
        ],
        [
          ["What does the white color of the rice cakes mean?", "年糕的白色代表什么？"],
          ["A clean, fresh start", "一个干净、崭新的开始"],
          [
            ["Snow and winter", "雪和冬天"],
            ["Money and luck", "钱和运气"],
          ],
          ['"The white color means a clean, fresh start."', "白色代表一个干净、崭新的开始。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-burning-the-ship",
      title: ["Burning the Ship", "焚船节"],
      body: `On the last Tuesday of January, the town of Lerwick on the Shetland Islands holds a fire festival called Up Helly Aa. The Shetland Islands are in the far north of Scotland. In winter, the days there are very short and dark. The festival brings light and fire to the darkest time of the year.

The festival remembers the Vikings. More than a thousand years ago, Vikings from Norway came to Shetland by sea and lived there for hundreds of years.

For months before the festival, a team of volunteers builds a full-size Viking ship out of wood. They also make costumes, with helmets, shields and axes. The leader of the festival is called the Guizer Jarl. He and his team dress as Vikings.

On the night, about a thousand men march through the dark streets. Each one carries a burning torch. They pull the Viking ship to a park. Thousands of people watch.

Then comes the big moment. The men throw their torches into the ship. In seconds, it bursts into flames. The fire is huge, and it lights up the whole sky. Everyone sings.

The festival does not stop there. People go to parties in halls all over town, and they dance until the next morning.`,
      names: ["Lerwick", "Shetland", "Islands", "Up", "Helly", "Aa", "Scotland", "Vikings", "Viking", "Norway", "Guizer", "Jarl"],
      glossed: [
        "burning",
        "darkest",
        "volunteers",
        "full-size",
        "costumes",
        "helmets",
        "shields",
        "axes",
        "leader",
        "march",
        "torch",
        "torches",
        "bursts",
        "flames",
        "halls",
      ],
      questions: [
        [
          ["When is Up Helly Aa?", "焚船节在什么时候？"],
          ["On the last Tuesday of January", "一月的最后一个星期二"],
          [
            ["On the first day of summer", "夏天的第一天"],
            ["In the middle of August", "八月中旬"],
          ],
          [
            '"On the last Tuesday of January, the town of Lerwick on the Shetland Islands holds a fire festival called Up Helly Aa."',
            "一月的最后一个星期二，设得兰群岛的勒威克镇举行一个叫“焚船节”的火节。",
          ],
        ],
        [
          ["Who does the festival remember?", "这个节日纪念谁？"],
          ["The Vikings", "维京人"],
          [
            ["The kings of Scotland", "苏格兰国王"],
            ["Fishermen", "渔民"],
          ],
          ['"The festival remembers the Vikings."', "这个节日纪念维京人。"],
        ],
        [
          ["What do the men do with their torches?", "男人们用火把做什么？"],
          ["They throw them into the ship", "把火把扔进船里"],
          [
            ["They put them in the sea", "把它们放进海里"],
            ["They give them to children", "把它们给孩子"],
          ],
          ['"The men throw their torches into the ship."', "男人们把火把扔进船里。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-lion-dance",
      title: ["The Lion Dance", "舞狮"],
      body: `At the Spring Festival, at the opening of a new shop or at a big wedding, you may hear loud drums. Then a lion appears, jumping and shaking its big head. It is the lion dance!

The lion is not a real lion, of course. Two dancers are inside a colorful lion costume. One dancer holds the big head and makes the eyes and mouth move. The other dancer is the back and the tail. They must work together perfectly, so they practice for many months.

The music is very important. A drum, a gong and cymbals play together. The lion moves with the music: when the drum is fast, the lion jumps and runs; when it is slow, the lion looks around, sleeps or scratches itself.

People believe the lion brings good luck and frightens away bad luck. Before a new lion dances for the first time, someone paints dots on its eyes to "wake it up".

One favorite part of the dance is called "picking the green". Green leaves and a red envelope with money are hung high above the door. The lion climbs up on the shoulders of a dancer, or on tall poles, and takes them with its mouth. Then it "eats" the leaves and throws them out to the crowd.`,
      names: ["Spring", "Festival"],
      glossed: [
        "lion",
        "dancers",
        "dancer",
        "wedding",
        "drums",
        "appears",
        "colorful",
        "costume",
        "perfectly",
        "gong",
        "cymbals",
        "scratches",
        "luck",
        "frightens",
        "dots",
        "envelope",
        "hung",
        "shoulders",
        "poles",
        "crowd",
      ],
      questions: [
        [
          ["How many dancers are inside one lion?", "一只狮子里面有几个舞者？"],
          ["Two", "两个"],
          [
            ["One", "一个"],
            ["Four", "四个"],
          ],
          ['"Two dancers are inside a colorful lion costume."', "两名舞者在一套色彩鲜艳的狮子服里。"],
        ],
        [
          ["What does the lion do when the drum is fast?", "鼓点快时狮子做什么？"],
          ["It jumps and runs", "跳跃奔跑"],
          [
            ["It sleeps", "睡觉"],
            ["It looks around", "四处张望"],
          ],
          ['"When the drum is fast, the lion jumps and runs."', "鼓点快时，狮子跳跃奔跑。"],
        ],
        [
          ['What is hung above the door in "picking the green"?', '"采青"时门上挂着什么？'],
          ["Green leaves and a red envelope with money", "绿叶和装着钱的红包"],
          [
            ["A big drum", "一面大鼓"],
            ["A lantern", "一盏灯笼"],
          ],
          ['"Green leaves and a red envelope with money are hung high above the door."', "绿叶和装着钱的红包高高挂在门上。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-fourteenth-of-july",
      title: ["The Fourteenth of July", "七月十四日"],
      body: `In France, the fourteenth of July is a big day. People in other countries often call it Bastille Day. Nobody works, and the whole country has a party.

The day remembers an important event in French history. On the fourteenth of July, 1789, angry people in Paris attacked the Bastille. It was an old prison in the city. For many people, it showed the power of the king. The attack was the start of the French Revolution. A few years later, France had no king.

Today, the celebrations start in the morning with a big parade in Paris. Soldiers march down the Champs-Élysées, the most famous street in the city. Planes fly over and leave lines of blue, white and red smoke in the sky. These are the colors of the French flag.

In towns and villages all over France, there are parties, music and dancing in the streets. Some fire stations even hold dances. Families have picnics and big meals.

When it gets dark, there are fireworks everywhere. The biggest show is at the Eiffel Tower in Paris. Hundreds of thousands of people come to watch the tower light up the sky.`,
      names: ["France", "Bastille", "Day", "French", "Paris", "Revolution", "Champs-Élysées", "Eiffel", "Tower"],
      glossed: [
        "event",
        "attacked",
        "prison",
        "attack",
        "celebrations",
        "parade",
        "soldiers",
        "march",
        "smoke",
        "flag",
        "picnics",
        "fireworks",
      ],
      questions: [
        [
          ["What did people attack in 1789?", "1789年人们攻打了什么？"],
          ["The Bastille, an old prison", "巴士底狱，一座旧监狱"],
          [
            ["The Eiffel Tower", "埃菲尔铁塔"],
            ["A big ship", "一艘大船"],
          ],
          [
            '"On the fourteenth of July, 1789, angry people in Paris attacked the Bastille."',
            "1789年7月14日，巴黎愤怒的民众攻打了巴士底狱。",
          ],
        ],
        [
          ["What colors do the planes leave in the sky?", "飞机在天空留下什么颜色？"],
          ["Blue, white and red", "蓝、白、红"],
          [
            ["Green and yellow", "绿和黄"],
            ["Black and gold", "黑和金"],
          ],
          ['"Planes fly over and leave lines of blue, white and red smoke in the sky."', "飞机飞过，在天空留下蓝、白、红三色烟带。"],
        ],
        [
          ["Where is the biggest fireworks show?", "最大的烟花表演在哪里？"],
          ["At the Eiffel Tower", "在埃菲尔铁塔"],
          [
            ["At the Bastille", "在巴士底狱"],
            ["At a fire station", "在消防站"],
          ],
          ['"The biggest show is at the Eiffel Tower in Paris."', "最大的表演在巴黎的埃菲尔铁塔。"],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-tet-in-vietnam",
      title: ["Tet in Vietnam", "越南的春节"],
      body: `The biggest festival in Vietnam is Tet, the Lunar New Year. It is at the same time as the Spring Festival in China. Like Chinese people, Vietnamese people travel home to be with their families.

Before Tet, families clean and decorate their homes. In the north, people buy branches of pink peach blossom. In the south, they choose yellow apricot blossom. Many homes also have a small kumquat tree with bright orange fruit. These mean luck and a good year.

The most important food is banh chung. It is a square cake of sticky rice, with green beans and pork inside. It is wrapped in green leaves and boiled for about ten hours. Families often stay up all night together to watch the pot.

Vietnamese people believe that the first visitor of the new year brings luck for the whole year. So families choose this person carefully. It should be someone kind and happy.

Children get lucky money in small red envelopes. They say good wishes to the older people in the family first.

Tet is also a time to remember the dead. Families put food and flowers in front of photos of their grandparents and ancestors, and they burn incense.`,
      names: ["Vietnam", "Tet", "Lunar", "New", "Year", "Spring", "Festival", "China", "Chinese", "Vietnamese", "banh", "chung"],
      glossed: [
        "decorate",
        "branches",
        "pink",
        "peach",
        "blossom",
        "apricot",
        "kumquat",
        "orange",
        "sticky",
        "beans",
        "pork",
        "wrapped",
        "boiled",
        "visitor",
        "envelopes",
        "wishes",
        "ancestors",
        "burn",
        "incense",
      ],
      questions: [
        [
          ["What flowers do people in the north buy?", "北方人买什么花？"],
          ["Pink peach blossom", "粉色桃花"],
          [
            ["Yellow apricot blossom", "黄色杏花"],
            ["White roses", "白玫瑰"],
          ],
          ['"In the north, people buy branches of pink peach blossom."', "在北方，人们买粉色的桃花枝。"],
        ],
        [
          ["How long is banh chung boiled?", "粽子形的方糕要煮多久？"],
          ["About ten hours", "大约十个小时"],
          [
            ["About ten minutes", "大约十分钟"],
            ["About one hour", "大约一个小时"],
          ],
          ['"It is wrapped in green leaves and boiled for about ten hours."', "它用绿叶包着，煮大约十个小时。"],
        ],
        [
          ["Why do families choose the first visitor carefully?", "家人为什么仔细挑选第一位客人？"],
          ["The first visitor brings luck for the year", "第一位客人带来一年的运气"],
          [
            ["The first visitor brings food", "第一位客人带来食物"],
            ["The first visitor cleans the house", "第一位客人打扫房子"],
          ],
          [
            '"Vietnamese people believe that the first visitor of the new year brings luck for the whole year."',
            "越南人相信新年的第一位客人会带来一整年的运气。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-festivals-the-longest-day-in-sweden",
      title: ["The Longest Day in Sweden", "瑞典最长的一天"],
      body: `In Sweden, winters are long and dark. In the far north, the sun does not rise for weeks. So when summer comes, people celebrate the light. The biggest summer party is Midsummer. It takes place on a Friday in late June, close to the longest day of the year.

On Midsummer, most Swedish people leave the cities. They go to the countryside, to lakes and to small summer houses. In some parts of Sweden, it hardly gets dark at all on this night.

The center of the party is the maypole. It is a tall wooden pole covered in green leaves and flowers. Families and friends put it up together in a field. Then they dance around it in a circle and sing traditional songs. One famous dance is about little frogs. Everyone, even adults, jumps like a frog!

Many girls and women wear crowns of fresh flowers in their hair.

The Midsummer meal is special too. People eat pickled herring, new potatoes with sour cream and fresh dill. For dessert, there are the first strawberries of the summer.

There is an old belief about Midsummer night. If a girl puts seven different flowers under her pillow, she will dream of the person she will marry.`,
      names: ["Sweden", "Midsummer", "Swedish"],
      glossed: [
        "celebrate",
        "countryside",
        "hardly",
        "maypole",
        "wooden",
        "pole",
        "field",
        "circle",
        "traditional",
        "frogs",
        "frog",
        "adults",
        "crowns",
        "pickled",
        "herring",
        "sour",
        "cream",
        "dill",
        "dessert",
        "strawberries",
        "belief",
        "pillow",
        "marry",
      ],
      questions: [
        [
          ["When is Midsummer?", "仲夏节在什么时候？"],
          ["On a Friday in late June", "六月下旬的一个星期五"],
          [
            ["On the first of May", "五月一日"],
            ["In December", "十二月"],
          ],
          [
            '"It takes place on a Friday in late June, close to the longest day of the year."',
            "它在六月下旬的一个星期五，接近一年中最长的一天。",
          ],
        ],
        [
          ["What do people dance around?", "人们围着什么跳舞？"],
          ["The maypole", "五月柱"],
          [
            ["A fire", "篝火"],
            ["A big tree", "一棵大树"],
          ],
          ['"Then they dance around it in a circle and sing traditional songs."', "然后他们围成一圈绕着它跳舞，唱传统歌曲。"],
        ],
        [
          ["What is the dessert at Midsummer?", "仲夏节的甜点是什么？"],
          ["The first strawberries of the summer", "夏天的第一批草莓"],
          [
            ["Ice cream", "冰淇淋"],
            ["Chocolate cake", "巧克力蛋糕"],
          ],
          ['"For dessert, there are the first strawberries of the summer."', "甜点是夏天的第一批草莓。"],
        ],
      ],
    }),
  ],
};
