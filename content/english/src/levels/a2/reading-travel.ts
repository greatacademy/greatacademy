// The reading unit of the A2 theme Travel and Holidays: trips, places to visit and plans, with going to and will.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-holidays",
  "a2-words-places-to-visit",
  "a2-words-transport",
  "a2-words-future",
  "be-going-to",
  "will-for-the-future",
]);

/** readingTravel is the reading unit of the theme Travel and Holidays. */
export const readingTravel: ReadingUnitDef = {
  id: "a2-reading-travel",
  title: t("Travel and Holidays", "旅行和假期"),
  passages: [
    passage({
      id: "a2-travel-packing-for-a-trip",
      title: ["Packing for a Trip", "收拾行李"],
      body: `Next Saturday my family is going to fly to Thailand for a week. We are going to stay in a hotel near the beach, and we are going to visit a famous temple in the mountains.

Mom says I can take one suitcase and one small bag. So what am I going to pack?

The weather there is hot, so I'm going to take five T-shirts, two skirts and a hat. The evenings may be cooler, so I'm also going to pack a jacket.

In my small bag I'm going to put my passport, my phone, a book for the flight and some medicine, because I sometimes feel sick on planes. Dad says I must keep my passport with me all the time.

Last year I packed too much, and I couldn't close my suitcase. This year I'm going to pack less. I'll probably forget something, but it doesn't matter. We can buy it there!`,
      grammar: ["be-going-to", "will-for-the-future"],
      names: ["Thailand"],
      questions: [
        [
          ["Where is the family going to stay?", "这家人打算住在哪里？"],
          ["In a hotel near the beach", "海边的一家酒店"],
          [
            ["With friends in the city", "城里的朋友家"],
            ["In a temple in the mountains", "山里的寺庙"],
          ],
          ['The passage says: "We are going to stay in a hotel near the beach."', "他们要住在海边的酒店；山里的寺庙是要去参观的地方。"],
        ],
        [
          ["Why is the writer going to take some medicine?", "作者为什么要带药？"],
          ["The writer sometimes feels sick on planes", "作者有时坐飞机会不舒服"],
          [
            ["The writer has a cough", "作者咳嗽"],
            ["The hotel has no doctor", "酒店没有医生"],
          ],
          ['The passage says: "some medicine, because I sometimes feel sick on planes."', "because 后面说明原因：作者有时坐飞机会难受。"],
        ],
        [
          ["What happened last year?", "去年发生了什么？"],
          ["The writer packed too much", "作者带的东西太多了"],
          [
            ["The writer lost a passport", "作者丢了护照"],
            ["The writer missed the flight", "作者误了航班"],
          ],
          [
            'The passage says: "Last year I packed too much, and I couldn\'t close my suitcase."',
            "去年作者装得太多，箱子都合不上，所以今年要少带点。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-night-ferry",
      title: ["The Night Ferry", "夜班渡轮"],
      body: `Last summer we took the night ferry from our city to an island far out in the sea. It left at nine o'clock in the evening and arrived at six the next morning.

We had a small room with four beds. There was a little window, and through it I could see the lights of the city getting smaller and smaller.

After dinner I went outside with Dad. The air was cold and wet, and the wind was strong. The sea was black, and there were millions of stars above us. Dad showed me some of the stars and told me their names.

At about twelve o'clock the ferry started to move up and down a lot. My little sister felt sick, and Mom gave her some medicine. I lay in my bed and listened to the sea. I couldn't sleep for a long time.

When I woke up, the sun was shining. The ferry was arriving at the island. From the window I could see green hills, white houses and a small beach. We were tired, but our holiday was starting.`,
      grammar: ["past-continuous", "past-simple-irregular"],
      questions: [
        [
          ["How long was the trip on the ferry?", "坐渡轮用了多长时间？"],
          ["About nine hours", "大约九个小时"],
          [
            ["About two hours", "大约两个小时"],
            ["Two days", "两天"],
          ],
          [
            'The passage says: "It left at nine o\'clock in the evening and arrived at six the next morning."',
            "从晚上九点到第二天早上六点，大约九个小时。",
          ],
        ],
        [
          ["What did Dad show the writer?", "爸爸给作者看了什么？"],
          ["The stars", "星星"],
          [
            ["The island", "那座岛"],
            ["Some fish in the sea", "海里的鱼"],
          ],
          ['The passage says: "Dad showed me some of the stars and told me their names."', "爸爸指给作者看星星，还说了它们的名字。"],
        ],
        [
          ["Who felt sick on the ferry?", "谁在渡轮上不舒服？"],
          ["The writer's little sister", "作者的妹妹"],
          [
            ["The writer", "作者"],
            ["Dad", "爸爸"],
          ],
          [
            'The passage says: "My little sister felt sick, and Mom gave her some medicine."',
            "是妹妹不舒服，妈妈给她吃了药；作者只是睡不着。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-castle-on-the-coast",
      title: ["A Castle on the Coast", "海岸上的城堡"],
      body: `Hi Grandma,

We're on vacation in Scotland, and it's great! Today we visited an old castle on the coast. It is eight hundred years old, and it stands on high rocks above the ocean.

A guide took us around. She told us that a famous family lived there for three hundred years. Then we climbed the tower. There were a hundred and twenty stairs, and when we got to the end, my legs hurt. But the view was beautiful: the coast, the green fields and the blue sea.

Under the castle there is a cave. People say that the family hid their money there. We looked, but we didn't find any!

Tomorrow we're going to take a boat to a small island to see the birds. It's going to be windy, so Mom is a bit worried. I'll show you all my photos when we get home.

Love,
Nina`,
      grammar: ["be-going-to", "past-simple-irregular"],
      names: ["Scotland", "Nina"],
      questions: [
        [
          ["How old is the castle?", "这座城堡有多少年历史？"],
          ["Eight hundred years", "八百年"],
          [
            ["Three hundred years", "三百年"],
            ["A hundred and twenty years", "一百二十年"],
          ],
          ['Nina writes: "It is eight hundred years old."', "城堡有八百年历史；三百年是那个家族住在那里的时间，一百二十是台阶数。"],
        ],
        [
          ["What is under the castle?", "城堡下面有什么？"],
          ["A cave", "一个山洞"],
          [
            ["A hotel", "一家酒店"],
            ["A beach", "一片海滩"],
          ],
          ['Nina writes: "Under the castle there is a cave."', "城堡下面有个山洞，据说那家人把钱藏在里面。"],
        ],
        [
          ["What are they going to do tomorrow?", "他们明天打算做什么？"],
          ["Take a boat to an island to see the birds", "坐船去一座小岛看鸟"],
          [
            ["Climb the tower again", "再爬一次塔"],
            ["Fly home", "坐飞机回家"],
          ],
          [
            'Nina writes: "Tomorrow we\'re going to take a boat to a small island to see the birds."',
            "be going to 表示已经定好的计划：明天坐船去小岛看鸟。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-lost-luggage",
      title: ["Lost Luggage", "丢失的行李"],
      body: `When Mr. and Mrs. Sato arrived in Rome for their vacation, they waited for their suitcases at the airport. One suitcase came, but the second one didn't. They waited for an hour. Nothing.

Mr. Sato went to the luggage desk. A woman checked her computer. "I'm sorry," she said. "Your suitcase is in Paris. It missed your flight. It will probably arrive tomorrow, and we'll bring it to your hotel."

The problem was that all of Mrs. Sato's clothes were in that suitcase. That night she had only the dress she was wearing, so she bought a T-shirt and some things for the night at a shop near the hotel.

The next day the suitcase didn't come, and the day after that there was still no suitcase. Mrs. Sato bought more clothes. "Maybe it's on vacation too," Mr. Sato laughed. His wife didn't laugh.

On the fifth day, a man from the airport came to the hotel with the suitcase. It was a bit dirty, but everything was in it. Now, when Mrs. Sato travels, she always puts some of her clothes in both suitcases.`,
      grammar: ["will-for-the-future", "past-simple-irregular"],
      names: ["Mr", "Mrs", "Sato", "Sato's", "Rome", "Paris"],
      questions: [
        [
          ["Where was the second suitcase?", "第二个箱子在哪里？"],
          ["In Paris", "在巴黎"],
          [
            ["In Rome", "在罗马"],
            ["At the hotel", "在酒店"],
          ],
          ['The woman says: "Your suitcase is in Paris. It missed your flight."', "箱子没赶上航班，还在巴黎。"],
        ],
        [
          ["What did Mrs. Sato have to do?", "佐藤太太不得不做什么？"],
          ["Buy clothes", "买衣服"],
          [
            ["Wear her husband's clothes", "穿丈夫的衣服"],
            ["Go home early", "提前回家"],
          ],
          [
            'The passage says she "bought a T-shirt and some things for the night" and later "bought more clothes".',
            "她的衣服都在那个箱子里，只好去买衣服。",
          ],
        ],
        [
          ["When did the suitcase arrive?", "箱子什么时候到的？"],
          ["On the fifth day", "第五天"],
          [
            ["The next day", "第二天"],
            ["It never arrived", "一直没到"],
          ],
          [
            'The passage says: "On the fifth day, a man from the airport came to the hotel with the suitcase."',
            "工作人员说“明天大概会到”，结果第五天才送来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-our-flight-was-late",
      title: ["Our Flight Was Late", "我们的航班晚点了"],
      body: `Last month I flew with my dad to visit my grandparents in Chengdu. Our flight was at ten in the morning, so we got to the airport at eight.

At the gate we saw a bad word on the board: "Delayed." There was a storm, and no planes could leave. "It will probably be an hour," said a woman at the desk.

It wasn't an hour. It was six hours! The airport was full of passengers. Some people were angry and shouted at the woman at the desk. A baby cried for a long time. There were no free seats, so Dad and I sat on the floor.

But we had a good time. We played cards, read our books and ate noodles at a little restaurant. Dad told me stories about the trips he took when he was young. I learned more about my dad that day than in the whole year.

At four o'clock we finally got on the plane. We arrived late at night, but Grandma was waiting at the airport with hot dumplings.`,
      grammar: ["will-for-the-future", "past-simple-irregular", "could-for-past-ability"],
      names: ["Chengdu"],
      questions: [
        [
          ["Why was the flight delayed?", "航班为什么晚点？"],
          ["There was a storm", "有暴风雨"],
          [
            ["The plane was broken", "飞机坏了"],
            ["The passengers were late", "乘客迟到了"],
          ],
          ['The passage says: "There was a storm, and no planes could leave."', "因为暴风雨，所有飞机都不能起飞。"],
        ],
        [
          ["How long was the delay?", "航班晚点了多久？"],
          ["Six hours", "六个小时"],
          [
            ["One hour", "一个小时"],
            ["Two days", "两天"],
          ],
          ['The passage says: "It wasn\'t an hour. It was six hours!"', "工作人员说大概一小时，结果晚了六个小时。"],
        ],
        [
          ["What did the writer and Dad do while they waited?", "等待时作者和爸爸做了什么？"],
          ["Played cards, read and ate noodles", "打牌、看书、吃面条"],
          [
            ["Slept in a hotel", "在酒店睡觉"],
            ["Shouted at the woman at the desk", "对柜台的工作人员大喊"],
          ],
          [
            'The passage says: "We played cards, read our books and ate noodles at a little restaurant."',
            "大喊的是别的乘客；他们打牌、看书、吃面，过得很开心。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-tour-of-the-temple",
      title: ["A Tour of the Temple", "参观寺庙"],
      body: `Good morning, everyone, and thank you for coming with us today. My name is Li Ming, and I'm going to be your guide today.

This temple is very old. People built it about nine hundred years ago. It is one of the most famous temples in the country, and every year a lot of tourists come to see it.

First, we're going to walk through the big gate and up the stairs to the biggest building. There you will see a huge statue. It is taller than a house!

Please remember a few rules. You must take off your hat, and you must speak quietly. You must not take photos in the big building, but you can take photos outside.

After that, we're going to walk to the garden at the back. There is a small pond with old fish in it. Some of them are fifty years old!

Our visit will take about an hour. At the end you can buy postcards and souvenirs at the shop near the gate. Are there any questions? No? Good. Please follow me.`,
      grammar: ["be-going-to", "will-for-the-future", "should-and-must"],
      names: ["Li", "Ming"],
      questions: [
        [
          ["When did people build the temple?", "人们什么时候建的这座寺庙？"],
          ["About nine hundred years ago", "大约九百年前"],
          [
            ["About fifty years ago", "大约五十年前"],
            ["About a hundred years ago", "大约一百年前"],
          ],
          ['The guide says: "People built it about nine hundred years ago."', "导游说寺庙大约建于九百年前；五十年是池塘里老鱼的年龄。"],
        ],
        [
          ["Where can the tourists take photos?", "游客可以在哪里拍照？"],
          ["Outside", "室外"],
          [
            ["In the big building", "在大殿里"],
            ["Nowhere", "哪里都不行"],
          ],
          [
            'The guide says: "You must not take photos in the big building, but you can take photos outside."',
            "大殿里不能拍照，室外可以。",
          ],
        ],
        [
          ["What is in the pond in the garden?", "花园的池塘里有什么？"],
          ["Old fish", "年老的鱼"],
          [
            ["A statue", "一座雕像"],
            ["Turtles", "乌龟"],
          ],
          ['The guide says: "There is a small pond with old fish in it."', "池塘里有老鱼，有的已经五十岁了；雕像在大殿里。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-postcards-from-the-desert",
      title: ["Postcards from the Desert", "来自沙漠的明信片"],
      body: `Monday

Hi Sam! I'm in the desert in Morocco. It's very hot in the day: forty degrees! We are traveling with a guide and a group of tourists. Tomorrow we're going to sleep in tents in the sand.
Kate

Wednesday

Hi again! Last night was the best night of the trip. In the day the desert was hot, but at night it was very cold, and I wore all my clothes! There were no lights, so we could see millions of stars. Our guide told us their names in Arabic.
Kate

Friday

Hi Sam, this is my last postcard. This morning we got up at five to see the sunrise. The sand turned red, then orange, then yellow. Then we drove to a green valley with water and trees. It looked like a garden in the desert. We're going to fly home on Sunday. I'll show you my photos!
Kate`,
      grammar: ["be-going-to", "will-for-the-future", "could-for-past-ability"],
      names: ["Sam", "Morocco", "Kate", "Arabic"],
      questions: [
        [
          ["How hot is the desert in the day?", "沙漠白天有多热？"],
          ["Forty degrees", "四十度"],
          [
            ["Twenty degrees", "二十度"],
            ["Thirty degrees", "三十度"],
          ],
          ['Kate writes: "It\'s very hot in the day: forty degrees!"', "凯特在星期一的明信片里写白天有四十度。"],
        ],
        [
          ["Why could they see millions of stars?", "他们为什么能看到无数颗星星？"],
          ["There were no lights", "那里没有灯光"],
          [
            ["The guide had a special light", "导游有一盏特别的灯"],
            ["It was very hot", "天气很热"],
          ],
          ['Kate writes: "There were no lights, so we could see millions of stars."', "so 前面是原因：沙漠里没有灯光。"],
        ],
        [
          ["What did they do on Friday morning?", "星期五早上他们做了什么？"],
          ["Got up at five to see the sunrise", "五点起床看日出"],
          [
            ["Slept in tents in the sand", "在沙地上的帐篷里睡觉"],
            ["Flew home", "坐飞机回家"],
          ],
          ['Kate writes: "This morning we got up at five to see the sunrise."', "星期五早上他们五点起床看日出；他们星期天才飞回家。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-travel-in-the-future",
      title: ["Travel in the Future", "未来的出行"],
      body: `How will we travel in the future? No one knows for sure, but here are some ideas.

First, cars will probably drive themselves. You will tell your car where you want to go, and then you will read, sleep or watch a movie. There will probably be less traffic, and the roads will be safer.

Second, trains will be much faster. Some trains may go faster than planes. You will have breakfast in one city and lunch in a city on the other side of the country.

Third, more people will travel to space. Today only a few people have been there, but perhaps someday there will be hotels on the moon. You will fly there in a rocket, look at the earth from your window and jump very high, because jumping is easy on the moon.

But some things will stay the same. People will still want to see new places, meet new people and come home with stories. And perhaps they will still buy postcards for their friends.`,
      grammar: ["will-for-the-future"],
      questions: [
        [
          ["What will people do in cars that drive themselves?", "在自动驾驶的车里人们会做什么？"],
          ["Read, sleep or watch a movie", "看书、睡觉或看电影"],
          [
            ["Drive faster", "开得更快"],
            ["Fix the car", "修车"],
          ],
          ['The passage says: "you will read, sleep or watch a movie."', "车会自己开，人可以看书、睡觉或看电影。"],
        ],
        [
          ["What may there be on the moon someday?", "将来月球上可能会有什么？"],
          ["Hotels", "酒店"],
          [
            ["Trains", "火车"],
            ["Farms", "农场"],
          ],
          ['The passage says: "perhaps someday there will be hotels on the moon."', "文中说将来月球上也许会有酒店。"],
        ],
        [
          ["What will stay the same?", "什么不会变？"],
          ["People will still want to see new places and meet new people", "人们仍然想去新的地方、认识新的人"],
          [
            ["Cars will still need drivers", "汽车仍然需要司机"],
            ["Trains will still be slow", "火车仍然很慢"],
          ],
          [
            'The passage says: "People will still want to see new places, meet new people and come home with stories."',
            "交通方式会变，但人们想看新地方、认识新朋友的愿望不会变。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-trip-on-the-fast-train",
      title: ["A Trip on the Fast Train", "坐高铁旅行"],
      body: `Last summer, Chen Yu and her dad went from Beijing to Shanghai to visit her aunt. Her dad wanted to fly, but Chen Yu wanted to take the fast train. "I have never been on it," she said.

The station in Beijing was as big as an airport. They showed their tickets and went through a check, just like at an airport. Then they waited on the platform. The train arrived exactly on time. It was white and long, with a nose like a bird.

Inside, the seats were soft and wide, and there was a lot of space for their legs. When the train started, it was very quiet. Soon it was moving at more than three hundred kilometers an hour. A small screen at the end of the car showed the speed. Chen Yu took a photo of it.

Out of the window, she saw fields, rivers, villages and cities. A woman walked through the train selling snacks and drinks. Chen Yu bought noodles for lunch.

The trip took about four and a half hours. "That is longer than a flight," her dad said, "but we did not have to go to the airport early." Chen Yu smiled. "And I could see half of the country on the way!"`,
      names: ["Chen", "Yu", "Beijing", "Shanghai"],
      questions: [
        [
          ["Who wanted to take the fast train?", "谁想坐高铁？"],
          ["Chen Yu", "陈雨"],
          [
            ["Her dad", "她爸爸"],
            ["Her aunt", "她姑姑"],
          ],
          ['"Her dad wanted to fly, but Chen Yu wanted to take the fast train."', "爸爸想坐飞机，可陈雨想坐高铁。"],
        ],
        [
          ["How did Chen Yu know how fast the train was going?", "陈雨怎么知道火车开得多快？"],
          ["A screen in the train showed the speed", "车厢里的屏幕显示着速度"],
          [
            ["The woman selling snacks told her", "卖零食的女士告诉了她"],
            ["Her dad checked it on his phone", "她爸爸在手机上查的"],
          ],
          ['"A small screen at the end of the car showed the speed."', "车厢一头的小屏幕显示着速度。"],
        ],
        [
          ["What did her dad like about the train?", "爸爸觉得坐火车有什么好处？"],
          ["They did not have to go to the airport early", "他们不用早早去机场"],
          [
            ["It was faster than a flight", "它比飞机快"],
            ["The tickets were free for children", "儿童票免费"],
          ],
          [
            '"That is longer than a flight," her dad said, "but we did not have to go to the airport early."',
            '爸爸说："这比坐飞机时间长，但我们不用早早去机场。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-lost-in-a-new-city",
      title: ["Lost in a New City", "在陌生城市迷路"],
      body: `Last spring, Xu Jing and her mother spent a week in Japan. On the fourth day, Jing wanted to buy a present for her friend, so she went to a shop near their hotel alone. Her mother stayed in the hotel to rest.

The shop was only ten minutes away. But when Jing came out, she turned the wrong way. Soon all the streets looked the same. She took out her phone to look at the map, but the battery was dead. She felt her heart beat fast.

Then she remembered something. Before the trip, her mother had given her a small card from the hotel. It had the name and address of the hotel on it, in Japanese and in English. "If you get lost, show this to someone," her mother had said.

Jing walked into a small shop and showed the card to the woman there. The woman did not speak English, but she smiled and nodded. She drew a simple map on a piece of paper. Then she walked with Jing to the corner and showed her which way to go.

Ten minutes later, Jing was back at the hotel. Now, when she travels, she always keeps a hotel card in her pocket. She also charges her phone every night.`,
      names: ["Xu", "Jing"],
      questions: [
        [
          ["Why could Jing not use the map on her phone?", "静为什么用不了手机上的地图？"],
          ["The battery of her phone was dead", "她的手机没电了"],
          [
            ["She did not have the internet", "她没有网络"],
            ["The map was in Japanese", "地图是日文的"],
          ],
          ['"She took out her phone to look at the map, but the battery was dead."', "她拿出手机想看地图，可是手机没电了。"],
        ],
        [
          ["What was on the hotel card?", "酒店卡片上有什么？"],
          ["The name and address of the hotel", "酒店的名称和地址"],
          [
            ["A map of the whole city", "整座城市的地图"],
            ["The phone number of her mother", "她妈妈的电话号码"],
          ],
          ['"It had the name and address of the hotel on it, in Japanese and in English."', "卡片上用日文和英文写着酒店的名称和地址。"],
        ],
        [
          ["How did the woman in the shop help Jing?", "店里的女士怎样帮助静？"],
          ["She drew a map and showed her the way", "她画了一张地图，还给她指了路"],
          [
            ["She called the hotel for her", "她替静给酒店打了电话"],
            ["She drove Jing back to the hotel", "她开车送静回酒店"],
          ],
          [
            '"She drew a simple map on a piece of paper. Then she walked with Jing to the corner and showed her which way to go."',
            "她在纸上画了一张简单的地图，然后陪静走到街角，指了指街那头。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-visit-to-the-great-wall",
      title: ["A Visit to the Great Wall", "游长城"],
      body: `Last October, Zhou Ming and his parents visited the Great Wall near Beijing. He had seen it many times in books and on TV, but this was his first real visit.

They took a bus from the city early in the morning. When they arrived, Zhou Ming looked up and saw the wall going over the mountains like a long gray dragon. It seemed to have no end.

Walking on the wall was much harder than he expected. Some parts were flat, but many parts went up the mountain in very high steps. Sometimes he had to use his hands. After an hour, his legs were tired, but the view was wonderful. He could see mountains and the wall everywhere.

A guide told them some facts. The wall is not one wall but many walls. People built different parts over more than two thousand years. If you put all the parts together, they are more than twenty thousand kilometers long.

"Can you see it from space?" Zhou Ming asked. The guide smiled. "Many people think so," she said, "but you cannot see it from space with just your eyes. It is very long, but it is not very wide."

On the bus home, Zhou Ming fell asleep at once.`,
      names: ["Zhou", "Ming", "Beijing"],
      questions: [
        [
          ["What did the wall look like to Zhou Ming?", "在周明看来，长城像什么？"],
          ["A long gray dragon", "一条长长的灰色巨龙"],
          [
            ["A long river", "一条长河"],
            ["A tall tower", "一座高塔"],
          ],
          ['"He saw the wall going over the mountains like a long gray dragon."', "他看见长城像一条长长的灰龙越过群山。"],
        ],
        [
          ["What did the guide say about the Great Wall?", "导游怎么介绍长城？"],
          ["It is many walls built over more than two thousand years", "它是两千多年里修建的许多段城墙"],
          [
            ["It was built in one year by one king", "它是一位国王用一年时间修建的"],
            ["It is only two thousand kilometers long", "它只有两千公里长"],
          ],
          [
            '"The wall is not one wall but many walls. People built different parts over more than two thousand years."',
            "长城不是一道墙，而是许多段墙，人们在两千多年里修建了不同的部分。",
          ],
        ],
        [
          ["Why can you not see the wall from space with your eyes?", "为什么从太空用肉眼看不见长城？"],
          ["It is not very wide", "它不够宽"],
          [
            ["It is too short", "它太短了"],
            ["It is always covered by clouds", "它总被云遮住"],
          ],
          ['"It is very long, but it is not very wide."', "它很长，但不怎么宽。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-sick-on-the-mountain-road",
      title: ["Sick on the Mountain Road", "山路上晕车"],
      body: `Last summer, my family drove to a mountain village to visit my aunt. The road was straight, and I read a comic in the back of the car.

Then we came to the mountains. The road began to turn left and right, again and again. After half an hour, my head felt strange and my stomach felt terrible. I thought I was going to be sick.

"Stop reading," Dad said. "That makes it worse." He opened the window, and cool air came in. Mom told me to look far away at the mountains, not at things inside the car.

"Why do people feel sick in cars?" I asked. Mom explained. "Your eyes and your body are telling your brain different things. Your eyes see a car that is not moving, but your body feels it moving. Your brain does not know what to believe."

We stopped for ten minutes at a place with a beautiful view of a valley. I walked around and felt much better. When we started again, I sat in the front seat and looked out of the window.

On the way home, I slept for most of the trip, so I did not feel sick at all.`,
      questions: [
        [
          ["When did the writer start to feel sick?", "作者什么时候开始觉得不舒服？"],
          ["When the road in the mountains began to turn again and again", "山路开始不停转弯的时候"],
          [
            ["When the family left home", "一家人出门的时候"],
            ["When they stopped to look at the valley", "他们停下来看山谷的时候"],
          ],
          [
            '"The road began to turn left and right, again and again. After half an hour, my head felt strange."',
            "路开始左一弯右一弯，过了半小时，我的头就感觉不对劲了。",
          ],
        ],
        [
          ["What did Mom tell the writer to do?", "妈妈让作者怎么做？"],
          ["Look far away at the mountains", "看远处的山"],
          [
            ["Read the comic again", "再看漫画书"],
            ["Close the window", "关上窗户"],
          ],
          ['"Mom told me to look far away at the mountains, not at things inside the car."', "妈妈让我看远处的山，不要看车里的东西。"],
        ],
        [
          ["According to Mom, why do people feel sick in cars?", "根据妈妈的说法，人为什么会晕车？"],
          ["Their eyes and body tell the brain different things", "眼睛和身体告诉大脑的信息不一样"],
          [
            ["They eat too much before the trip", "他们出发前吃得太多"],
            ["The air in the mountains is too cold", "山里的空气太冷"],
          ],
          ['"Your eyes and your body are telling your brain different things."', "你的眼睛和身体在告诉大脑不同的信息。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-few-words-before-the-trip",
      title: ["A Few Words Before the Trip", "出行前学几句"],
      body: `Last winter, Han Mei and her parents went on a trip to Italy. Two months before the trip, her dad gave her a small book. "People in Italy speak Italian," he said. "Can you learn some useful words before we go?"

Han Mei decided to learn one word or sentence every day. She wrote each one on a card and put the cards on the fridge. She learned "Buongiorno", which means "good morning", and "Grazie", which means "thank you". She also learned how to say numbers and how to ask "How much is it?"

At first she felt silly speaking to the fridge. But after two months, she knew about sixty words and sentences.

In Italy, she used them every day. When she said "Buongiorno" to the old man at the hotel, he gave her a big smile. When she ordered ice cream in Italian, the woman at the shop gave her a little extra for free.

She also made some mistakes. Once she used the wrong word, and the waiter brought her soup instead of juice. Everyone laughed, and she drank the soup.

"Even a few words make a big difference," her dad said. "People can see that you are trying."`,
      names: ["Han", "Mei", "Italy", "Italian"],
      glossed: ["Buongiorno", "Grazie"],
      questions: [
        [
          ["How did Han Mei learn the words?", "韩梅是怎样学单词的？"],
          ["She learned one each day and put cards on the fridge", "她每天学一个，把卡片贴在冰箱上"],
          [
            ["She took Italian classes at school", "她在学校上意大利语课"],
            ["She watched Italian films every night", "她每晚看意大利电影"],
          ],
          [
            '"Han Mei decided to learn one word or sentence every day. She wrote each one on a card and put the cards on the fridge."',
            "韩梅决定每天学一个词或一句话，写在卡片上贴到冰箱上。",
          ],
        ],
        [
          ["What happened when she ordered ice cream in Italian?", "她用意大利语点冰淇淋时发生了什么？"],
          ["The woman gave her a little extra for free", "那位女士免费多给了她一点"],
          [
            ["The woman did not understand her", "那位女士没听懂她的话"],
            ["The woman brought her soup", "那位女士给她端来了汤"],
          ],
          [
            '"When she ordered ice cream in Italian, the woman at the shop gave her a little extra for free."',
            "她用意大利语点冰淇淋时，店里的女士免费多给了她一点。",
          ],
        ],
        [
          ["What did her dad say about learning a few words?", "爸爸对学几个词怎么说？"],
          ["It makes a big difference because people see you are trying", "作用很大，因为别人能看到你在努力"],
          [
            ["It is not useful, because most people speak English", "没什么用，因为大多数人说英语"],
            ["It is only useful in hotels", "只在酒店里有用"],
          ],
          [
            '"Even a few words make a big difference," her dad said. "People can see that you are trying."',
            '爸爸说："哪怕几个词也大不一样，别人能看出你在努力。"',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-wrong-room",
      title: ["The Wrong Room", "走错房间"],
      body: `Last summer, Lin Hui and his parents went on a trip to Hangzhou. They arrived at their hotel late in the evening, very tired after a long day. The woman at the front desk gave them a key card for room 512.

They went up in the lift and opened the door. Then they stopped. There was a suitcase on the bed and some clothes on the chair. Someone was already staying in the room!

His mother quickly closed the door, and they went back down to the front desk. The woman looked at her computer, and her face turned red. "I am so sorry," she said. "I made a mistake. That room belongs to another guest."

She talked to her manager for a minute. Then the manager came over and said sorry again. "We would like to give you a better room," he said, "at the same price."

The new room was on the top floor. It was much bigger, and it had a large window. When Lin Hui woke up the next morning, he looked out and saw West Lake shining in the sun, with small boats on the water and hills behind it.

"Maybe mistakes are not always bad," his dad said with a smile.`,
      names: ["Lin", "Hui", "Hangzhou"],
      questions: [
        [
          ["Why did the family stop at the door of room 512?", "这一家人为什么在512房门口停住了？"],
          ["Someone was already staying in the room", "已经有人住在那个房间里了"],
          [
            ["The key card did not work", "房卡打不开门"],
            ["The room was very dirty", "房间很脏"],
          ],
          [
            '"There was a suitcase on the bed and some clothes on the chair. Someone was already staying in the room!"',
            "床上有个行李箱，椅子上有衣服，已经有人住在里面了！",
          ],
        ],
        [
          ["What did the manager offer the family?", "经理给了这家人什么补偿？"],
          ["A better room at the same price", "同样价钱的一间更好的房间"],
          [
            ["A free dinner in the hotel", "酒店里的一顿免费晚餐"],
            ["A boat trip on the lake", "湖上乘船游"],
          ],
          ['"We would like to give you a better room," he said, "at the same price."', '他说："我们想给你们换一间更好的房间，价钱不变。"'],
        ],
        [
          ["What could Lin Hui see from the new room?", "林辉从新房间里能看到什么？"],
          ["West Lake, with boats and hills", "西湖，还有船和山"],
          [
            ["The busy street and the train station", "繁忙的街道和火车站"],
            ["The front desk of the hotel", "酒店的前台"],
          ],
          [
            '"He looked out and saw West Lake shining in the sun, with small boats on the water and hills behind it."',
            "他向外望去，看到西湖在阳光下闪闪发光，湖上有小船，后面是山。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-three-days-in-xian",
      title: ["Three Days in Xi'an", "西安三日"],
      body: `During the summer holiday, Yang Fan and his parents spent three days in Xi'an. It is one of the oldest cities in China. For more than a thousand years, it was the capital for many Chinese kings and emperors.

On the first day, they went to see the Terracotta Warriors. These are thousands of soldiers made of baked earth. They were made more than two thousand years ago for the first emperor of China. People forgot about them for a long time. Then, in 1974, some farmers were digging for water when they found pieces of a soldier. Yang Fan was surprised that every soldier had a different face.

On the second day, they rode bikes on the old city wall. The wall goes all the way around the center of the city, and it is about fourteen kilometers long. It is so wide that people can ride bikes on top of it.

On the last evening, they walked down a busy food street. Yang Fan tried many local snacks, like meat in hot bread and cold noodles. He ate so much that he could not finish his dinner.

On the train home, Yang Fan wrote in his diary: "Xi'an is like a history book that you can walk inside."`,
      names: ["Yang", "Fan", "Xi'an", "Terracotta", "Warriors"],
      questions: [
        [
          ["Who found the first pieces of the soldiers in 1974?", "1974年是谁发现了兵马俑的第一批碎片？"],
          ["Some farmers who were digging for water", "一些打井找水的农民"],
          [
            ["Some scientists from a museum", "博物馆的一些科学家"],
            ["The first emperor of China", "中国的第一位皇帝"],
          ],
          [
            '"In 1974, some farmers were digging for water when they found pieces of a soldier."',
            "1974年，一些农民挖地找水时发现了陶俑的碎片。",
          ],
        ],
        [
          ["What surprised Yang Fan about the soldiers?", "兵马俑的什么让杨帆感到惊讶？"],
          ["Every soldier had a different face", "每个兵俑的脸都不一样"],
          [
            ["The soldiers were made of gold", "兵俑是金子做的"],
            ["The soldiers were very small", "兵俑非常小"],
          ],
          ['"Yang Fan was surprised that every soldier had a different face."', "杨帆惊讶地发现每个兵俑的脸都不一样。"],
        ],
        [
          ["What did they do on the second day?", "第二天他们做了什么？"],
          ["They rode bikes on the old city wall", "在古城墙上骑自行车"],
          [
            ["They walked down a food street", "逛一条美食街"],
            ["They took a train home", "坐火车回家"],
          ],
          ['"On the second day, they rode bikes on the old city wall."', "第二天，他们在古城墙上骑自行车。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-staying-with-a-host-family",
      title: ["Staying with a Host Family", "住寄宿家庭"],
      body: `Last summer, Chen Jie spent three weeks in England. She went to an English school in the mornings, and she lived with a host family. A host family is a family that welcomes a student from another country into their home.

Her host family were the Browns: Mr. and Mrs. Brown and their two children, Sophie and Harry. On the first day, Chen Jie was very nervous. But Mrs. Brown gave her a big smile and said, "Welcome! Make yourself at home."

Some things were different. Dinner was at six o'clock, much earlier than at home. The family drank tea with milk in it, which Chen Jie had never tried. And everyone said "sorry" all the time, even when it was not their mistake!

The children spoke too fast. But Chen Jie did not give up. She asked them to repeat things, and she learned new words every day.

One evening, she cooked dinner for the family: dumplings and tomato and egg. Harry ate twelve dumplings, and Mrs. Brown asked for the recipe.

When it was time to leave, Sophie cried. Now Chen Jie and the Browns talk online every month. "I went to England to learn English," Chen Jie says. "But I also found a second family."`,
      names: ["Chen", "Jie", "Brown", "Browns", "Sophie", "Harry"],
      questions: [
        [
          ["What is a host family?", "什么是寄宿家庭？"],
          ["A family that welcomes a student from another country into their home", "接待外国学生住进家里的家庭"],
          [
            ["A family that runs a hotel", "经营旅馆的家庭"],
            ["The family of an English teacher", "英语老师的家庭"],
          ],
          [
            '"A host family is a family that welcomes a student from another country into their home."',
            "寄宿家庭就是接待外国学生住到自己家里的家庭。",
          ],
        ],
        [
          ["What was different for Chen Jie in England?", "在英国，陈洁觉得什么不一样？"],
          ["Dinner was much earlier, and people drank tea with milk", "晚饭早得多，人们喝加奶的茶"],
          [
            ["Nobody ever said sorry", "从来没人说对不起"],
            ["The family ate dumplings every day", "那家人天天吃饺子"],
          ],
          [
            '"Dinner was at six o\'clock, much earlier than at home. The family drank tea with milk in it."',
            "晚饭六点就吃，比在家早得多。那家人喝加了奶的茶。",
          ],
        ],
        [
          ["What did Chen Jie do when the children spoke too fast?", "孩子们说话太快时陈洁怎么做？"],
          ["She asked them to repeat things", "她请他们再说一遍"],
          [
            ["She stopped talking to them", "她不再和他们说话"],
            ["She went back to China", "她回中国了"],
          ],
          ['"But Chen Jie did not give up. She asked them to repeat things."', "但陈洁没有放弃，她请他们再说一遍。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-night-on-the-train",
      title: ["A Night on the Train", "火车上的一夜"],
      body: `Last winter, Li Na and her mother took a night train from Beijing to Shanghai. It was the first time that Li Na slept on a train.

The train left at eight in the evening. Their room was very small, with four beds, two on each side, one above the other. Li Na had the top bed. She had to climb a little ladder to get there. Below her, an old man was reading a newspaper, and across from her, a young woman was already asleep.

Each bed had a small light. There was a table by the window with a bottle of hot water. Her mother made two cups of tea, and they watched the dark fields go past.

At first, Li Na could not sleep. The train moved from side to side, and it made a soft sound again and again. But after a while, the sound was like music, and she fell asleep.

When she woke up, it was light outside. The train was already near Shanghai. She had traveled more than one thousand kilometers in her sleep!

"Why do people still take night trains when there are fast trains?" she asked. "Because you save one night in a hotel," her mother said with a smile.`,
      names: ["Li", "Na", "Beijing", "Shanghai"],
      glossed: ["ladder"],
      questions: [
        [
          ["Where was the bed of Li Na?", "李娜的床在哪里？"],
          ["On the top", "在上铺"],
          [
            ["Next to the door", "在门旁边"],
            ["Under the table", "在桌子下面"],
          ],
          ['"Li Na had the top bed. She had to climb a little ladder to get there."', "李娜睡上铺，她得爬一个小梯子才能上去。"],
        ],
        [
          ["Why could Li Na not sleep at first?", "李娜起初为什么睡不着？"],
          ["The train moved and made a sound", "火车晃动并发出声响"],
          [
            ["The old man was talking loudly", "老人大声说话"],
            ["The light did not go off", "灯一直没关"],
          ],
          ['"The train moved from side to side, and it made a soft sound again and again."', "火车左右摇晃，一遍遍发出轻柔的声音。"],
        ],
        [
          ["Why do people still take night trains, according to her mother?", "妈妈说为什么人们还坐夜车？"],
          ["They save one night in a hotel", "可以省一晚住酒店的钱"],
          [
            ["Night trains are faster", "夜车更快"],
            ["Night trains have better food", "夜车的饭菜更好"],
          ],
          ['"Because you save one night in a hotel," her mother said with a smile.', "妈妈笑着说：“因为能省下一晚住酒店的钱。”"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-boat-on-the-li-river",
      title: ["A Boat on the Li River", "漓江上的船"],
      body: `Last October, Sun Mei and her parents went to Guilin, in the south of China.

On the second day, they took a boat on the Li River from Guilin to a small town called Yangshuo. The trip took about four hours. The river was clear and green, and on both sides there were strange, tall hills. Some looked like animals. One looked like an elephant drinking water. The guide told them stories about the names of the hills.

At one place, the guide asked everyone to take out a twenty yuan note. "Look at the picture on the back," he said. Sun Mei looked. Then she looked up at the river. The picture on the money showed the same hills in front of her! Everyone on the boat laughed and took photos with their money.

They also saw farmers working in the rice fields and a man catching fish from a small boat made of bamboo, with two birds that helped him.

In Yangshuo, they stayed in a small hotel and got bikes the next day. They rode through the fields between the hills.

"This is like a picture," Sun Mei said. Her father smiled. "In Guilin, the pictures are real."`,
      names: ["Sun", "Mei", "Guilin", "Yangshuo", "Li"],
      glossed: ["yuan", "bamboo"],
      questions: [
        [
          ["How long did the boat trip take?", "船程用了多长时间？"],
          ["About four hours", "大约四个小时"],
          [
            ["About one hour", "大约一个小时"],
            ["Two days", "两天"],
          ],
          ['"The trip took about four hours."', "这趟旅程大约用了四个小时。"],
        ],
        [
          ["What is on the back of the twenty yuan note?", "二十元纸币背面印的是什么？"],
          ["The hills by the Li River", "漓江边的山"],
          [
            ["An elephant drinking water", "一头喝水的大象"],
            ["A man on a bike", "一个骑自行车的人"],
          ],
          ['"The picture on the money showed the same hills in front of her!"', "钱上的图案就是她眼前的这些山！"],
        ],
        [
          ["What did they do the next day in Yangshuo?", "第二天他们在阳朔做了什么？"],
          ["They rode bikes through the fields", "他们骑车穿过田野"],
          [
            ["They took another boat", "他们又坐了一趟船"],
            ["They went fishing with birds", "他们带着鸟去打鱼"],
          ],
          ['"In Yangshuo, they stayed in a small hotel and got bikes the next day."', "在阳朔，他们住在一家小旅馆，第二天租了自行车。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-how-to-be-a-good-tourist",
      title: ["How to Be a Good Tourist", "如何做个好游客"],
      body: `Every year, more than one billion people travel to other countries. Traveling is a wonderful way to learn about the world. But tourists can also cause problems for the places they visit. Here are some ways to be a good tourist.

First, learn a little about the place before you go. Find out about the rules and customs there. In some countries, you must take off your shoes before you go into a house or a temple. In others, you should cover your arms and legs in religious places.

Second, learn a few words of the language, like "hello", "please" and "thank you". People are usually very happy when you try, even if they make mistakes.

Third, take care of the place. Do not leave rubbish, do not write your name on old walls, and do not take stones or plants home. If everyone takes a small piece, soon there will be nothing left.

Fourth, ask before you take a photo of someone.

Fifth, try to spend your money in small local shops and restaurants. This helps the people who live there.

Finally, be patient. Things may be different from home. The bus may be late, or the food may be strange. That is part of the fun!`,
      glossed: ["billion", "customs", "temple", "religious", "local"],
      questions: [
        [
          ["What should you do before you go to a new place?", "去一个新地方之前应该做什么？"],
          ["Learn a little about its rules and customs", "了解一点当地的规矩和习俗"],
          [
            ["Buy lots of new clothes", "买很多新衣服"],
            ["Tell everyone your plans online", "在网上告诉所有人你的计划"],
          ],
          [
            '"First, learn a little about the place before you go. Find out about the rules and customs there."',
            "第一，出发前了解一下那个地方，弄清当地的规矩和习俗。",
          ],
        ],
        [
          ["Why should you not take stones or plants home?", "为什么不应该把石头或植物带回家？"],
          ["If everyone takes a piece, soon there will be nothing left", "如果每人拿一点，很快就什么都不剩了"],
          [
            ["They are too heavy for planes", "它们对飞机来说太重了"],
            ["They will die at home", "它们在家里会死"],
          ],
          ['"If everyone takes a small piece, soon there will be nothing left."', "如果每个人都拿走一小块，很快就什么都不剩了。"],
        ],
        [
          ["Why is it good to spend money in small local shops?", "为什么在当地小店花钱好？"],
          ["It helps the people who live there", "这能帮助当地人"],
          [
            ["The things there are always cheaper", "那里的东西总是更便宜"],
            ["Big shops do not take cards", "大商店不收银行卡"],
          ],
          [
            '"Fifth, try to spend your money in small local shops and restaurants. This helps the people who live there."',
            "第五，尽量在当地的小店和餐馆消费，这能帮助住在那里的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-my-first-passport",
      title: ["My First Passport", "我的第一本护照"],
      body: `Last summer, my family decided to visit my aunt in Singapore. It was my first trip to another country, so I needed a passport.

A passport is a small book that shows who you are and which country you are from. You need it to leave your country and to enter another one. My mother took me to an office in the city to get one. A woman took my photo and checked my information. Two weeks later, my passport arrived. It had a red cover, my name and a photo of me with a very serious face.

At the airport, we showed our passports and tickets at the first desk. Then we went to passport control. An officer looked at my passport, then at my face, then at my passport again. I was nervous, but he smiled and put a stamp in it. It was my first stamp!

When we arrived in Singapore, another officer checked our passports and gave us another stamp.

Before we left home, my mother made photos of our passports and put them on her phone. "If we lose them, the photos will help," she said. "And never put your passport in your back pocket."

Now my passport has three stamps. I want to fill every page.`,
      names: ["Singapore"],
      glossed: ["passport", "passports", "enter", "information", "officer", "stamp", "stamps"],
      questions: [
        [
          ["Why did the writer need a passport?", "作者为什么需要护照？"],
          ["It was the first trip to another country", "这是第一次出国旅行"],
          [
            ["It was needed for school", "学校需要它"],
            ["Aunt wanted to see it", "阿姨想看看"],
          ],
          ['"It was my first trip to another country, so I needed a passport."', "这是我第一次出国，所以我需要一本护照。"],
        ],
        [
          ["What did the officer do at passport control?", "边检官员做了什么？"],
          ["Looked at the passport and the face, then put a stamp in it", "看了护照和脸，然后盖了章"],
          [
            ["Took the passport away", "把护照收走了"],
            ["Asked the writer to sing", "让作者唱歌"],
          ],
          [
            '"An officer looked at my passport, then at my face, then at my passport again."',
            "一位官员看了看我的护照，又看看我的脸，再看看护照。",
          ],
        ],
        [
          ["Why did the mother make photos of the passports?", "妈妈为什么给护照拍照？"],
          ["The photos will help if they lose the passports", "万一护照丢了，照片能帮上忙"],
          [
            ["She wanted to post them online", "她想发到网上"],
            ["The airport asked her to", "机场要求她这么做"],
          ],
          ['"If we lose them, the photos will help," she said.', "她说：“万一丢了，照片能帮上忙。”"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-under-the-streets-of-london",
      title: ["Under the Streets of London", "伦敦街道下面"],
      body: `On our first morning in London, my parents and I decided to take the Underground. In London, people call it "the Tube".

The London Underground is the oldest underground railway in the world. The first part opened in 1863. Today, it has eleven lines and more than two hundred and seventy stations, and millions of people use it every day.

At first, the map looked very confusing. Each line had its own color and name: the red Central line, the yellow Circle line, the black Northern line. But my dad showed me how to read it. "Find where we are, find where we want to go, and follow the colors," he said.

We used bank cards to pay at the gates. Then we went down a very long moving staircase. Everyone stood on the right, so people in a hurry could walk past on the left.

Every time the doors opened, a voice said, "Mind the gap." This means "be careful of the space between the train and the platform."

After twenty minutes, we came up into the sun next to a big, old museum. "The Tube is fast," my mother said. "But next time, let us take the red bus, so we can see the city!"`,
      names: ["London", "Tube", "Central", "Circle", "Northern"],
      glossed: ["railway", "confusing", "gates", "staircase", "hurry", "gap", "platform"],
      questions: [
        [
          ["When did the first part of the London Underground open?", "伦敦地铁第一段是什么时候开通的？"],
          ["In 1863", "1863年"],
          [
            ["In 1963", "1963年"],
            ["In 1803", "1803年"],
          ],
          ['"The first part opened in 1863."', "第一段于1863年开通。"],
        ],
        [
          ["How did the dad help the writer read the map?", "爸爸怎样帮作者看懂地图？"],
          ["Find where you are and where you want to go, and follow the colors", "找到现在的位置和目的地，跟着颜色走"],
          [
            ["Ask every person on the train", "问车上的每一个人"],
            ["Use the phone to call a taxi", "用手机叫出租车"],
          ],
          [
            '"Find where we are, find where we want to go, and follow the colors," he said.',
            "他说：“找到我们在哪儿，找到要去哪儿，然后跟着颜色走。”",
          ],
        ],
        [
          ['What does "Mind the gap" mean?', "“Mind the gap”是什么意思？"],
          ["Be careful of the space between the train and the platform", "小心列车与站台之间的空隙"],
          [
            ["Please buy a ticket", "请买票"],
            ["The train is late", "列车晚点了"],
          ],
          ["\"This means 'be careful of the space between the train and the platform.'\"", "意思是“小心列车与站台之间的空隙”。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-holiday-on-hainan",
      title: ["A Holiday on Hainan", "海南度假"],
      body: `In February, when it was cold in Beijing, Yang Fan and his family flew south to Hainan for the winter holiday. Hainan is a big island in the far south of China. It is warm all year, so many people go there in winter.

When they got off the plane in Sanya, it was twenty-eight degrees. Yang Fan took off his coat and laughed. "This morning I wore a hat and gloves!"

Their hotel was next to a long beach with white sand and tall coconut trees. Every morning, Yang Fan swam in the warm sea. The water was so clear that he could see small fish around his feet. His father tried diving for the first time and saw bright fish and coral.

Yang Fan tried coconut water, straight from a coconut with a straw in it.

One day, they visited a village in the hills, where the Li people live. The Li people have lived on Hainan for thousands of years. They showed people how they make beautiful cloth by hand.

His mother made him wear sun cream every day, but on the last day, he still got a red nose.

When they flew home, it was snowing in Beijing. "Can we live in Hainan?" Yang Fan asked.`,
      names: ["Beijing", "Yang", "Fan", "Hainan", "Sanya", "Li"],
      glossed: ["coconut", "diving", "coral", "straw", "cloth"],
      questions: [
        [
          ["Why do many people go to Hainan in winter?", "为什么很多人冬天去海南？"],
          ["It is warm all year", "那里全年温暖"],
          [
            ["It has a lot of snow", "那里雪很多"],
            ["It is close to Beijing", "那里离北京很近"],
          ],
          ['"It is warm all year, so many people go there in winter."', "那里全年温暖，所以很多人冬天去。"],
        ],
        [
          ["What did Yang Fan drink from a coconut?", "杨帆用椰子喝了什么？"],
          ["Coconut water", "椰子水"],
          [
            ["Hot tea", "热茶"],
            ["Milk", "牛奶"],
          ],
          ['"Yang Fan tried coconut water, straight from a coconut with a straw in it."', "杨帆尝了椰子水，直接插根吸管从椰子里喝。"],
        ],
        [
          ["What did the Li people show?", "黎族人展示了什么？"],
          ["How they make cloth by hand", "他们怎样手工织布"],
          [
            ["How they catch fish", "他们怎样捕鱼"],
            ["How they build boats", "他们怎样造船"],
          ],
          ['"They showed people how they make beautiful cloth by hand."', "他们向游客展示怎样手工织出漂亮的布。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-around-the-west-lake",
      title: ["Around the West Lake", "环游西湖"],
      body: `During the spring holiday, Xu Ting and her grandmother went to Hangzhou. Hangzhou is famous for the West Lake, one of the most beautiful lakes in China.

On the first morning, they got up early to avoid the crowds. They rented two bikes and rode around the lake. The path is about fifteen kilometers long. On one side, there was the quiet water, with small boats and pink flowers. On the other, there were trees, old temples and tea houses.

They crossed the Broken Bridge, which is not really broken. Grandma told Xu Ting an old story about it. A white snake turned into a beautiful woman and met a young man on this bridge on a rainy day. They fell in love.

In the afternoon, they took a boat to a small island in the middle of the lake. Then they went into the hills to a village where people grow Longjing tea, one of the most famous green teas in China. They watched women pick the young leaves by hand. Grandma bought a small box of tea to take home.

That evening, they sat by the lake and watched the sun go down. "I came here sixty years ago with my mother," Grandma said. "It is still as beautiful."`,
      names: ["Xu", "Ting", "Hangzhou", "West", "Lake", "Broken", "Bridge", "Longjing"],
      glossed: ["avoid", "crowds", "rented", "temples"],
      questions: [
        [
          ["Why did they get up early on the first morning?", "第一天早上他们为什么起得很早？"],
          ["To avoid the crowds", "为了避开人群"],
          [
            ["To catch a train", "为了赶火车"],
            ["To see the sun come up", "为了看日出"],
          ],
          ['"On the first morning, they got up early to avoid the crowds."', "第一天早上，她们早早起床，以避开人群。"],
        ],
        [
          ["What story did Grandma tell about the Broken Bridge?", "奶奶讲了关于断桥的什么故事？"],
          ["A white snake became a woman and met a young man there", "一条白蛇变成女子，在那里遇见一位年轻人"],
          [
            ["A king broke the bridge in a war", "一个国王在战争中毁了这座桥"],
            ["A fish jumped over the bridge", "一条鱼跳过了桥"],
          ],
          [
            '"A white snake turned into a beautiful woman and met a young man on this bridge on a rainy day."',
            "一条白蛇变成美丽的女子，在一个雨天于这座桥上遇见一位年轻人。",
          ],
        ],
        [
          ["What is grown in the village in the hills?", "山里的村子种什么？"],
          ["Longjing tea", "龙井茶"],
          [
            ["Rice", "水稻"],
            ["Pink flowers", "粉色的花"],
          ],
          ['"Then they went into the hills to a village where people grow Longjing tea."', "然后她们进山去了一个种龙井茶的村子。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-stuck-in-holiday-traffic",
      title: ["Stuck in Holiday Traffic", "假期堵车"],
      body: `On the first day of the National Day holiday, the Zhou family left home at six in the morning. They wanted to drive to the coast, about four hundred kilometers away. "If we leave early, we will miss the traffic," said Mr. Zhou.

They were wrong. Millions of other families had the same idea. After only one hour, the cars on the big road stopped. Then they moved a little. Then they stopped again.

At first, the children, Mei and Bo, played games in the back of the car. Then they got bored. "Are we there yet?" Bo asked every ten minutes. A man in the next car shared some oranges with them through the window.

The National Day holiday, from the first to the seventh of October, is one of the busiest times to travel in China. Hundreds of millions of people travel in that week. Roads, trains and famous places are all very crowded.

The trip took eleven hours instead of five. When they finally arrived, it was dark. But the next morning, they woke up and saw the sea from their window. The sun was shining, and the beach was beautiful.

"Next year," said Mrs. Zhou, "let us take the train." Everyone agreed.`,
      names: ["Zhou", "Mei", "Bo", "National", "Day"],
      glossed: ["coast", "bored", "crowded"],
      questions: [
        [
          ["Why did the family leave at six in the morning?", "这家人为什么早上六点出发？"],
          ["They wanted to miss the traffic", "他们想避开车流"],
          [
            ["The beach closed early", "海滩很早关门"],
            ["Their car was slow", "他们的车很慢"],
          ],
          ['"If we leave early, we will miss the traffic," said Mr. Zhou.', "周先生说：“早点出发就能避开堵车。”"],
        ],
        [
          ["How long did the trip take?", "这趟路程花了多久？"],
          ["Eleven hours", "十一个小时"],
          [
            ["Five hours", "五个小时"],
            ["One hour", "一个小时"],
          ],
          ['"The trip took eleven hours instead of five."', "这趟路程花了十一个小时，而不是五个小时。"],
        ],
        [
          ["When is the National Day holiday?", "国庆假期是什么时候？"],
          ["From the first to the seventh of October", "十月一日到七日"],
          [
            ["In early January", "一月初"],
            ["In the middle of August", "八月中旬"],
          ],
          [
            '"The National Day holiday, from the first to the seventh of October, is one of the busiest times to travel in China."',
            "十月一日到七日的国庆假期，是中国最繁忙的出行时间之一。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-best-souvenir",
      title: ["The Best Souvenir", "最好的纪念品"],
      body: `When Ruby went to Italy with her parents, she wanted to buy a souvenir for everyone at home. On the first day in Rome, she visited a souvenir shop near the Colosseum. There were key rings, cups, T-shirts and small plastic copies of famous places.

She bought ten key rings for her friends. Then she looked at the label on one of them: "Made in China". Ruby laughed. "I came all the way to Italy to buy something made in my own country!"

Her mother had an idea. "A good souvenir does not have to come from a shop," she said. "It should help you remember the place."

So Ruby changed her plan. In Florence, she bought a small notebook made by hand by an old man in a little shop. In a market, she bought a bag of special Italian pasta for her grandmother. On a beach, she picked up three small white stones. In Venice, she drew a picture of the canal and the boats in her notebook.

She also kept her train tickets in it.

At home, her friends liked their key rings. But the thing Ruby loves most is her notebook. Every page tells a story from the trip.`,
      names: ["Ruby", "Italy", "Rome", "Colosseum", "Florence", "Italian", "Venice"],
      glossed: ["souvenir", "label", "pasta", "canal"],
      questions: [
        [
          ["Why did Ruby laugh when she looked at the label?", "露比看标签时为什么笑了？"],
          ["The key ring was made in China", "钥匙圈是中国制造的"],
          [
            ["The key ring was very expensive", "钥匙圈很贵"],
            ["The label had a funny picture", "标签上有一幅滑稽的画"],
          ],
          [
            "\"Then she looked at the label on one of them: 'Made in China'. Ruby laughed.\"",
            "然后她看了其中一个的标签：“中国制造”。露比笑了。",
          ],
        ],
        [
          ["What did her mother say about a good souvenir?", "妈妈怎样评价好的纪念品？"],
          ["It should help you remember the place", "它应该帮你记住那个地方"],
          [
            ["It must be expensive", "它必须很贵"],
            ["It must come from a big shop", "它必须来自大商店"],
          ],
          ['"It should help you remember the place."', "它应该帮你记住那个地方。"],
        ],
        [
          ["What does Ruby love most from the trip?", "露比最喜欢这次旅行带回的什么？"],
          ["Her notebook", "她的笔记本"],
          [
            ["The key rings", "钥匙圈"],
            ["The pasta", "意大利面"],
          ],
          ['"But the thing Ruby loves most is her notebook."', "但露比最喜欢的是她的笔记本。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-tower-in-paris",
      title: ["A Tower in Paris", "巴黎的铁塔"],
      body: `For years, Wen Wen dreamed of seeing the Eiffel Tower. Last spring, she finally went to Paris with her parents.

The tower was even bigger than she expected. It is about three hundred and thirty meters tall, as tall as a building with eighty floors. It was built for a big world fair in 1889, to celebrate one hundred years since the French Revolution. For about forty years, it was the tallest building in the world.

Surprisingly, many people in Paris hated it at first. Some famous artists wrote a letter saying it was ugly. The tower was meant to stand for only twenty years. But it became useful for radio, so the city kept it. Today, it is the symbol of Paris, and about six million people visit it every year.

Wen Wen and her family took the lift to the top. Paris lay below them like a map: the river, the old bridges, the white church on the hill.

In the evening, they sat in a park near the tower. When it got dark, the tower began to sparkle with thousands of lights. This happens for five minutes every hour after dark.

"It is like a giant Christmas tree," said Wen Wen. She took about a hundred photos.`,
      names: ["Wen", "Eiffel", "Tower", "Paris", "French", "Revolution"],
      glossed: ["fair", "celebrate", "surprisingly", "ugly", "symbol", "sparkle", "giant"],
      questions: [
        [
          ["Why was the Eiffel Tower built?", "埃菲尔铁塔为什么而建？"],
          ["For a big world fair in 1889", "为1889年的一个大型世界博览会"],
          [
            ["For the Olympic Games", "为奥运会"],
            ["As a church", "作为教堂"],
          ],
          [
            '"It was built for a big world fair in 1889, to celebrate one hundred years since the French Revolution."',
            "它为1889年的一个大型世界博览会而建，以纪念法国大革命一百周年。",
          ],
        ],
        [
          ["Why did the city keep the tower?", "这座城市为什么保留了铁塔？"],
          ["It became useful for radio", "它在无线电方面变得有用"],
          [
            ["The artists asked for it", "艺术家们要求的"],
            ["It was too heavy to move", "它太重搬不动"],
          ],
          ['"But it became useful for radio, so the city kept it."', "但它在无线电方面变得有用，所以城市保留了它。"],
        ],
        [
          ["How often does the tower sparkle after dark?", "天黑后铁塔多久闪烁一次？"],
          ["For five minutes every hour", "每小时闪五分钟"],
          [
            ["All night without stopping", "整夜不停"],
            ["Only once a year", "一年只有一次"],
          ],
          ['"This happens for five minutes every hour after dark."', "天黑后每小时闪烁五分钟。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-at-the-airport",
      title: ["From the Door to the Plane", "从机场大门到飞机上"],
      body: `The first time you fly, an airport can feel big and confusing. But every airport works in the same way.

First, arrive early. For a flight to another country, you should be at the airport two or three hours before it leaves. Look at the big screens. They tell you where to take your bags.

At the desk of your airline, you show your passport and your ticket. You put your big bag on a belt, and it goes away to the plane. You get a boarding pass. It shows your seat number and your gate.

Next is the security check. You put your small bag, your coat and your phone in a plastic box. The box goes through a machine, and you walk through a door that looks for metal. You cannot take big bottles of water through, so drink it or throw it away first.

For a trip abroad, an officer then checks your passport and stamps it.

After that, you can find your gate. There are shops and cafes, but watch the time. About thirty minutes before the flight, people start to get on the plane. If you are late, the plane will not wait for you.

When you land, collect your bag from the moving belt. Your trip has begun!`,
      glossed: [
        "airline",
        "airport",
        "confusing",
        "flight",
        "screens",
        "passport",
        "belt",
        "boarding",
        "gate",
        "security",
        "plastic",
        "metal",
        "abroad",
        "officer",
        "stamps",
        "cafes",
        "collect",
      ],
      questions: [
        [
          ["When should you arrive for a flight to another country?", "坐国际航班应该什么时候到机场？"],
          ["Two or three hours before it leaves", "起飞前两三个小时"],
          [
            ["Ten minutes before it leaves", "起飞前十分钟"],
            ["The day before", "前一天"],
          ],
          [
            '"For a flight to another country, you should be at the airport two or three hours before it leaves."',
            "坐去别的国家的航班，应该在起飞前两三个小时到机场。",
          ],
        ],
        [
          ["What does the boarding pass show?", "登机牌上有什么？"],
          ["Your seat number and your gate", "座位号和登机口"],
          [
            ["The weather", "天气"],
            ["The price of the ticket", "机票价格"],
          ],
          ['"It shows your seat number and your gate."', "上面有你的座位号和登机口。"],
        ],
        [
          ["Why should you drink your water before the security check?", "为什么要在安检前喝掉水？"],
          ["You cannot take big bottles of water through", "大瓶水不能带过安检"],
          [
            ["Water is free on the plane", "飞机上的水免费"],
            ["You will be thirsty later", "你以后会口渴"],
          ],
          ['"You cannot take big bottles of water through, so drink it or throw it away first."', "大瓶水不能带过去，所以先喝掉或者扔掉。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-awake-at-three-in-the-morning",
      title: ["Awake at Three in the Morning", "凌晨三点还醒着"],
      body: `Last summer, Daniel flew from Beijing to New York to visit his aunt. The flight took about thirteen hours. When he arrived, it was the afternoon in New York, but his body thought it was the middle of the night.

That evening, he was so tired that he fell asleep at the dinner table. Then, at three o'clock in the morning, he woke up and could not sleep again. He felt hungry, and he wanted to go out and play. The house was dark and silent.

Daniel had jet lag. Inside every person, there is a kind of clock. It tells your body when to sleep, when to wake up and when to eat. When you fly quickly to a place with a very different time, this clock does not change at once. It needs a few days.

His aunt gave him some good advice. "Go outside in the morning sun," she said. "Do not sleep in the afternoon, even if you are tired. And eat at the normal times here."

Daniel followed her advice. After four days, he was sleeping well at night.

Many travelers find that flying east is harder than flying west. Going home, Daniel flew east, and he needed almost a week to feel normal again.`,
      names: ["Daniel", "Beijing", "New", "York"],
      glossed: ["flight", "silent", "jet", "lag", "advice", "normal", "travelers"],
      questions: [
        [
          ["How long was the flight to New York?", "去纽约的飞行有多久？"],
          ["About thirteen hours", "大约十三个小时"],
          [
            ["About three hours", "大约三个小时"],
            ["About four days", "大约四天"],
          ],
          ['"The flight took about thirteen hours."', "飞行大约用了十三个小时。"],
        ],
        [
          ["What did his aunt tell him to do?", "姑姑让他做什么？"],
          ["Go outside in the morning sun", "早上出去晒太阳"],
          [
            ["Sleep in the afternoon", "下午睡觉"],
            ["Eat at night", "晚上吃饭"],
          ],
          ['"Go outside in the morning sun," she said.', "她说：“早上出去晒晒太阳。”"],
        ],
        [
          ["How did Daniel feel after flying home?", "丹尼尔飞回家后感觉怎样？"],
          ["He needed almost a week to feel normal", "他几乎用了一周才恢复正常"],
          [
            ["He felt normal at once", "马上就正常了"],
            ["He slept all the time on the plane", "他在飞机上一直睡觉"],
          ],
          [
            '"Going home, Daniel flew east, and he needed almost a week to feel normal again."',
            "回家时丹尼尔向东飞，他几乎用了一周才恢复正常。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-great-pyramid",
      title: ["The Great Pyramid", "大金字塔"],
      body: `Near the city of Cairo in Egypt, three huge pyramids stand at the edge of the desert. The biggest one is called the Great Pyramid. It is about four thousand five hundred years old.

The Great Pyramid was built for a king. When he died, his body was put in a room deep inside it. In those days, people in Egypt believed that a king needed a great home for his life after death.

The pyramid was about one hundred and forty-six meters tall. For almost four thousand years, it was the tallest thing that people had ever built. It is made of more than two million blocks of stone. Many blocks weigh more than two tons. The workers had no machines. They moved the stones with ropes, wood and the power of thousands of people.

There were seven famous wonders in the old world. Today, the Great Pyramid is the only one that is still standing.

If you visit, go early in the morning. In the afternoon, it can be more than forty degrees, and the sun is very strong. Take a hat and lots of water. You can also ride a camel around the pyramids.

It is hard to believe that people built it so long ago.`,
      names: ["Cairo", "Egypt", "Great Pyramid"],
      glossed: [
        "pyramids",
        "pyramid",
        "edge",
        "deep",
        "death",
        "meters",
        "blocks",
        "weigh",
        "tons",
        "ropes",
        "wonders",
        "degrees",
        "camel",
      ],
      questions: [
        [
          ["How old is the Great Pyramid?", "大金字塔有多少年历史？"],
          ["About four thousand five hundred years", "大约四千五百年"],
          [
            ["About four hundred years", "大约四百年"],
            ["About forty-six years", "大约四十六年"],
          ],
          ['"It is about four thousand five hundred years old."', "它大约有四千五百年历史。"],
        ],
        [
          ["Who was the Great Pyramid built for?", "大金字塔是为谁建的？"],
          ["A king", "一位国王"],
          [
            ["The workers", "工人们"],
            ["Visitors", "游客"],
          ],
          ['"The Great Pyramid was built for a king."', "大金字塔是为一位国王建的。"],
        ],
        [
          ["When is the best time to visit?", "什么时候参观最好？"],
          ["Early in the morning", "清晨"],
          [
            ["In the afternoon", "下午"],
            ["At midnight", "半夜"],
          ],
          ['"If you visit, go early in the morning."', "如果去参观，最好清晨去。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-city-on-the-water",
      title: ["A City on the Water", "水上之城"],
      body: `Imagine a city with no cars, no buses and no bikes. Instead of streets, there are rivers of sea water. People travel by boat or on foot. This city is real. It is Venice, in the north of Italy.

Venice was built more than one thousand years ago on more than one hundred small islands. The houses stand on millions of wooden posts deep in the mud. Between the islands there are about one hundred and fifty canals, and more than four hundred bridges cross them.

In Venice, everything moves by boat. There are water buses, water taxis and even water ambulances. Boats bring food to the shops and take rubbish away. The most famous boats are the gondolas, long black boats. A man stands at the back and moves the boat with one long oar.

Venice has a big problem: water. In autumn and winter, the sea sometimes comes up into the streets and squares. People walk on raised paths, and shops lose their goods.

Venice has another problem too. It is so beautiful that millions of tourists visit every year. Fewer than sixty thousand people live in the old city now, and many have moved away.

If you go, walk slowly, get lost in the small streets and be respectful.`,
      names: ["Venice", "Italy"],
      glossed: [
        "imagine",
        "islands",
        "wooden",
        "posts",
        "deep",
        "mud",
        "canals",
        "ambulances",
        "rubbish",
        "gondolas",
        "oar",
        "raised",
        "goods",
        "tourists",
        "fewer",
        "respectful",
      ],
      questions: [
        [
          ["How do people travel in Venice?", "在威尼斯人们怎么出行？"],
          ["By boat or on foot", "坐船或步行"],
          [
            ["By car", "开车"],
            ["By bike", "骑自行车"],
          ],
          ['"People travel by boat or on foot."', "人们坐船或步行出行。"],
        ],
        [
          ["What do the houses stand on?", "房子建在什么上面？"],
          ["Wooden posts in the mud", "泥里的木桩"],
          [
            ["Big rocks", "大岩石"],
            ["Boats", "船"],
          ],
          ['"The houses stand on millions of wooden posts deep in the mud."', "房子建在深深插进泥里的数百万根木桩上。"],
        ],
        [
          ["What happens in autumn and winter?", "秋冬时节会发生什么？"],
          ["The sea sometimes comes up into the streets", "海水有时涌上街道"],
          [
            ["The canals freeze", "运河结冰"],
            ["All the tourists leave", "游客都走了"],
          ],
          ['"In autumn and winter, the sea sometimes comes up into the streets and squares."', "秋冬时节，海水有时会涌上街道和广场。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-palace-in-the-middle-of-beijing",
      title: ["The Palace in the Middle of Beijing", "北京中心的宫殿"],
      body: `In the center of Beijing, behind high red walls, there is a huge palace. For almost five hundred years, it was the home of the emperors of China. Ordinary people could not go in. That is why people called it the Forbidden City.

Building the palace took about fourteen years, and it was finished in 1420. About one million workers helped to build it. Twenty-four emperors lived there.

The palace is enormous. It has hundreds of halls, gardens and courtyards. Around it there is a wide river and a wall ten meters high.

Look at the roofs. Most of them are yellow. In old China, yellow was the color of the emperor, and only his halls could have yellow roofs. On the corners of the roofs, there are small animals made of clay. The more animals, the more important the building.

Today the palace is a museum, and anyone can visit. More than ten million people come every year, so you need to buy your ticket online a few days before. It is closed on most Mondays.

Wear comfortable shoes, because you will walk for many hours. When you finish, climb the hill in the park to the north. From the top, you can see all the golden roofs of the palace together.`,
      names: ["Beijing", "China", "Forbidden", "City"],
      glossed: [
        "palace",
        "emperors",
        "emperor",
        "ordinary",
        "enormous",
        "halls",
        "courtyards",
        "meters",
        "clay",
        "museum",
        "online",
        "comfortable",
        "golden",
      ],
      questions: [
        [
          ["Who lived in the Forbidden City?", "谁住在紫禁城里？"],
          ["The emperors of China", "中国的皇帝"],
          [
            ["Ordinary people", "普通百姓"],
            ["The workers", "工人们"],
          ],
          ['"For almost five hundred years, it was the home of the emperors of China."', "将近五百年里，它是中国皇帝的家。"],
        ],
        [
          ["Why are most of the roofs yellow?", "为什么大多数屋顶是黄色的？"],
          ["Yellow was the color of the emperor", "黄色是皇帝的颜色"],
          [
            ["Yellow paint was cheap", "黄色油漆便宜"],
            ["The sun made them yellow", "太阳把它们晒黄了"],
          ],
          ['"In old China, yellow was the color of the emperor."', "在古代中国，黄色是皇帝的颜色。"],
        ],
        [
          ["When is the palace closed?", "故宫什么时候闭馆？"],
          ["On most Mondays", "大多数星期一"],
          [
            ["On Sundays", "星期天"],
            ["In the summer", "夏天"],
          ],
          ['"It is closed on most Mondays."', "它大多数星期一闭馆。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-safari-in-kenya",
      title: ["A Safari in Kenya", "肯尼亚的野生动物之旅"],
      body: `Last August, Grace and her parents went on a safari in Kenya. A safari is a trip to see wild animals in their home.

They flew to Nairobi. Then they took a small plane to the Maasai Mara. It is a huge area of grassland, full of animals.

Every morning, they woke up at five o'clock and got into an open jeep with their guide, Joseph. "The animals are most active when it is cool," he said. On the first morning, they saw a family of elephants walking slowly to the river.

But the best moment was on the third day. From July to October, more than one million wildebeest come to the Mara. They come to find fresh grass. They must cross a river full of crocodiles. Grace watched thousands of animals jump into the water. It was noisy, wild and a little scary.

There were rules on the safari. You must stay in the jeep, because the animals are wild. You must be quiet, and you must never feed the animals.

On the last night, they sat by a fire and listened to lions in the dark. Grace says it was the best trip of her life.`,
      names: ["Grace", "Kenya", "Nairobi", "Maasai", "Mara", "Joseph"],
      glossed: ["safari", "area", "grassland", "jeep", "active", "wildebeest", "crocodiles", "scary", "rules"],
      questions: [
        [
          ["What is a safari?", "什么是野生动物之旅？"],
          ["A trip to see wild animals in their home", "去动物的家园看野生动物的旅行"],
          [
            ["A kind of plane", "一种飞机"],
            ["A big city in Kenya", "肯尼亚的一个大城市"],
          ],
          ['"A safari is a trip to see wild animals in their home."', "野生动物之旅就是去动物生活的地方看野生动物。"],
        ],
        [
          ["Why did they get up at five o'clock?", "他们为什么五点起床？"],
          ["The animals are most active when it is cool", "天凉时动物最活跃"],
          [
            ["The plane left early", "飞机起飞早"],
            ["It was too hot to sleep", "太热睡不着"],
          ],
          ['"The animals are most active when it is cool," he said.', "他说：“天凉的时候动物最活跃。”"],
        ],
        [
          ["Why must you stay in the jeep?", "为什么必须待在车里？"],
          ["The animals are wild", "动物是野生的"],
          [
            ["The grass is wet", "草是湿的"],
            ["It is too cold", "太冷了"],
          ],
          ['"You must stay in the jeep, because the animals are wild."', "你必须待在车里，因为动物是野生的。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-hotel-made-of-ice",
      title: ["A Hotel Made of Ice", "冰做的酒店"],
      body: `In the far north of Sweden, in a small village called Jukkasjarvi, there is a very unusual hotel. The walls, the beds, the tables and even the glasses in the bar are made of ice.

The first ice hotel was built there in 1989. Every winter, workers cut huge blocks of ice from the frozen river next to the village. Artists from around the world then come to make the rooms. Each room is different. One may look like a forest, another like the sea. Every year, the hotel looks new.

Inside, the temperature is always about minus five degrees, even when it is minus thirty outside. Guests sleep on beds of ice, but they do not touch the ice. They lie on thick animal fur, inside very warm sleeping bags. Most guests stay in the ice rooms for only one night. Then they move to a warm room.

In the morning, staff wake the guests with a cup of hot juice. After that, many guests go to a sauna to warm up.

In spring, the sun comes back, and the hotel slowly melts into the river. The water goes back where it came from.

If you go, take a warm hat. And do not worry: the toilets are in a warm building next door.`,
      names: ["Sweden", "Jukkasjarvi"],
      glossed: [
        "unusual",
        "bar",
        "blocks",
        "frozen",
        "artists",
        "temperature",
        "minus",
        "degrees",
        "guests",
        "thick",
        "staff",
        "sauna",
        "melts",
        "toilets",
      ],
      questions: [
        [
          ["Where does the ice come from?", "冰是从哪里来的？"],
          ["The frozen river next to the village", "村子旁边结冰的河"],
          [
            ["The sea", "大海"],
            ["A big freezer", "一个大冰柜"],
          ],
          [
            '"Every winter, workers cut huge blocks of ice from the frozen river next to the village."',
            "每年冬天，工人们从村旁结冰的河里切下巨大的冰块。",
          ],
        ],
        [
          ["How cold is it inside the hotel?", "酒店里面有多冷？"],
          ["About minus five degrees", "大约零下五度"],
          [
            ["About minus thirty degrees", "大约零下三十度"],
            ["About twenty degrees", "大约二十度"],
          ],
          [
            '"Inside, the temperature is always about minus five degrees, even when it is minus thirty outside."',
            "里面的温度总是零下五度左右，即使外面是零下三十度。",
          ],
        ],
        [
          ["What happens to the hotel in spring?", "春天酒店会怎样？"],
          ["It melts into the river", "融化回河里"],
          [
            ["It gets bigger", "变得更大"],
            ["It closes its doors", "关门了"],
          ],
          ['"In spring, the sun comes back, and the hotel slowly melts into the river."', "春天，太阳回来了，酒店慢慢融化回河里。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-city-in-a-garden",
      title: ["A City in a Garden", "花园里的城市"],
      body: `Singapore is a very small country. It is an island south of Malaysia. You can drive across it in less than an hour. But almost six million people live there, and millions of tourists visit every year.

Singapore is near the equator, so it is hot and wet all year. There is no winter.

The city is clean and green. There are trees and plants everywhere, even on walls and roofs. In one park, there are huge metal "trees", up to fifty meters high, covered with real plants. At night, they light up in many colors.

Singapore also has strict rules. You can be fined for dropping rubbish in the street or eating on the subway. Since 1992, shops have not been allowed to sell chewing gum.

The food is one of the best reasons to visit. Many families in Singapore came from China, India and other lands. So the food is very mixed. The best place to eat is a hawker center. It is a big open place with lots of small food stalls. You can eat chicken rice, noodles or curry for a few dollars.

People there speak English, Chinese, Malay and Tamil. It is a good place to hear many languages.`,
      names: ["Singapore", "Malaysia", "Chinese", "Malay", "Tamil", "English"],
      glossed: [
        "island",
        "tourists",
        "equator",
        "metal",
        "meters",
        "strict",
        "rules",
        "fined",
        "rubbish",
        "subway",
        "chewing",
        "gum",
        "hawker",
        "stalls",
        "curry",
        "dollars",
      ],
      questions: [
        [
          ["What is the weather like in Singapore?", "新加坡的天气怎么样？"],
          ["Hot and wet all year", "全年炎热潮湿"],
          [
            ["Cold in winter", "冬天很冷"],
            ["Dry and windy", "干燥多风"],
          ],
          ['"Singapore is near the equator, so it is hot and wet all year."', "新加坡靠近赤道，所以全年炎热潮湿。"],
        ],
        [
          ["What has not been allowed since 1992?", "从1992年起，什么被禁止了？"],
          ["Selling chewing gum in shops", "在商店卖口香糖"],
          [
            ["Eating in restaurants", "在饭店吃饭"],
            ["Speaking English", "说英语"],
          ],
          ['"Since 1992, shops have not been allowed to sell chewing gum."', "从1992年起，商店就不允许卖口香糖了。"],
        ],
        [
          ["What is a hawker center?", "什么是小贩中心？"],
          ["A big open place with many small food stalls", "有许多小吃摊的开放场所"],
          [
            ["A big shop for clothes", "卖衣服的大商店"],
            ["A kind of park", "一种公园"],
          ],
          ['"It is a big open place with lots of small food stalls."', "那是一个有许多小吃摊的开放场所。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-high-up-in-lhasa",
      title: ["High Up in Lhasa", "高高的拉萨"],
      body: `Lhasa, in Tibet, is one of the highest cities in the world. It is about three thousand six hundred and fifty meters above the sea. Mei went there last summer with her parents. She learned that the height can make visitors ill.

High up, the air is thin. Each breath has less oxygen than at home. Your body needs a few days to get used to it. Until then, many people get headaches, feel tired and cannot sleep well. This is called altitude sickness.

The family took the train to Lhasa. The trip took more than a day. The train even has extra oxygen for the passengers.

When they arrived, their guide gave them advice. "Rest on the first day. Walk slowly. Drink lots of water. Do not run or carry heavy bags." Her father did not listen. He went out to walk around the city. That night, he had a terrible headache.

On the third day, they all felt better. They visited the Potala Palace, a huge white and red palace on a hill. It has more than one thousand rooms. They had to climb many steps to the top, very slowly.

"The sky in Lhasa is the bluest I have ever seen," Mei says. "But next time, I will walk even slower."`,
      names: ["Lhasa", "Tibet", "Mei", "Potala"],
      glossed: [
        "meters",
        "height",
        "visitors",
        "breath",
        "oxygen",
        "headaches",
        "headache",
        "altitude",
        "sickness",
        "extra",
        "passengers",
        "advice",
        "terrible",
        "palace",
        "bluest",
        "slower",
      ],
      questions: [
        [
          ["Why can the height make visitors ill?", "为什么高海拔会让游客不舒服？"],
          ["Each breath has less oxygen", "每次呼吸的氧气更少"],
          [
            ["The food is bad", "食物不好"],
            ["It is too hot", "太热"],
          ],
          ['"Each breath has less oxygen than at home."', "每次呼吸吸入的氧气比在家时少。"],
        ],
        [
          ["What did the guide tell them to do on the first day?", "导游让他们第一天做什么？"],
          ["Rest", "休息"],
          [
            ["Climb the palace", "爬宫殿"],
            ["Run around the city", "在城里跑"],
          ],
          ['"Rest on the first day."', "第一天要休息。"],
        ],
        [
          ["What happened to the father of Mei?", "梅的爸爸怎么了？"],
          ["He had a terrible headache", "他头疼得厉害"],
          [
            ["He got lost", "他迷路了"],
            ["He missed the train", "他没赶上火车"],
          ],
          ['"That night, he had a terrible headache."', "那天晚上，他头疼得厉害。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-big-clock-in-london",
      title: ["The Big Clock in London", "伦敦的大钟"],
      body: `When people think of London, many of them think of a tall clock tower next to the River Thames. Most people call it Big Ben. But Big Ben is not really the name of the tower. It is the name of the great bell inside it.

The tower is part of the Palace of Westminster, where the British Parliament meets. It was finished in 1859, after an old palace burned down. In 2012, it got a new name: the Elizabeth Tower, for Queen Elizabeth the Second.

The tower is about ninety-six meters tall. There are four clock faces, one on each side, so people can see the time from every side. Each face is seven meters wide. The bell, Big Ben, is very heavy, more than thirteen tons. It rings every hour, and people can hear it far away.

The clock is famous because it is very correct. To keep it right, workers sometimes put an old coin on the long arm that swings inside the clock. One coin can change the time by a little bit every day.

People cannot usually go inside the tower, but they can take photos from the bridge across the river. At night, the clock faces are lit, and the view is beautiful.`,
      names: [
        "London",
        "River",
        "Thames",
        "Big",
        "Ben",
        "Palace",
        "Westminster",
        "British",
        "Parliament",
        "Elizabeth",
        "Tower",
        "Queen",
        "Second",
      ],
      glossed: ["bell", "tons", "correct", "coin", "swings", "lit"],
      questions: [
        [
          ["What is Big Ben?", "大本钟是什么？"],
          ["The great bell inside the tower", "塔里的大钟（铃）"],
          [
            ["The name of the river", "河的名字"],
            ["The name of the palace", "宫殿的名字"],
          ],
          [
            '"Big Ben is not really the name of the tower. It is the name of the great bell inside it."',
            "大本钟其实不是塔的名字，而是塔里那口大钟的名字。",
          ],
        ],
        [
          ["Why are there four clock faces?", "为什么有四个钟面？"],
          ["So people can see the time from every side", "这样人们从各个方向都能看到时间"],
          [
            ["Because the clock is broken", "因为钟坏了"],
            ["To make it heavy", "为了让它更重"],
          ],
          [
            '"There are four clock faces, one on each side, so people can see the time from every side."',
            "四面各有一个钟面，人们从各个方向都能看到时间。",
          ],
        ],
        [
          ["How do workers keep the clock right?", "工人怎样让钟保持准确？"],
          ["They put an old coin on the long arm inside", "他们在里面的长摆上放一枚旧硬币"],
          [
            ["They ring the bell more often", "他们更频繁地敲钟"],
            ["They change the clock faces", "他们更换钟面"],
          ],
          [
            '"To keep it right, workers sometimes put an old coin on the long arm that swings inside the clock."',
            "为了保持准确，工人有时在钟里摆动的长臂上放一枚旧硬币。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-sea-of-clouds",
      title: ["A Sea of Clouds", "云海"],
      body: `Huangshan, or the Yellow Mountain, is in Anhui, in the east of China. Millions of visitors come here every year.

The mountain is famous for four things, and visitors try to see them all. The first is its strange granite peaks, tall and sharp, with names like "Flying Rock". The second is its pine trees. They grow out of the rock in strange shapes, bent by the wind. The third is its hot springs at the bottom of the mountain. The fourth is the sea of clouds.

On many mornings, clouds fill the valleys below the peaks. If you stand on the top, you look down on a white sea, and the peaks look like islands.

To see this, many visitors stay the night in a hotel near the top. They get up at four o'clock in the morning and walk to a good place in the dark. They wear warm coats, because it is cold even in summer. Then they wait quietly for the sun.

There are thousands of stone steps, and climbing up takes many hours. Cable cars can help you. But the steps go down too, so wear good shoes, and save some energy for the way back.`,
      names: ["Huangshan", "Yellow", "Mountain", "Anhui", "China", "Flying", "Rock"],
      glossed: ["visitors", "granite", "peaks", "sharp", "pine", "bent", "springs", "valleys", "islands", "cable", "energy"],
      questions: [
        [
          ["What grows out of the rock in strange shapes?", "什么从岩石里长出奇怪的形状？"],
          ["Pine trees", "松树"],
          [
            ["Flowers", "花"],
            ["Bamboo", "竹子"],
          ],
          ['"They grow out of the rock in strange shapes, bent by the wind."', "它们从岩石里长出来，被风吹成奇怪的形状。"],
        ],
        [
          ["What is the sea of clouds?", "云海是什么？"],
          ["Clouds that fill the valleys below the peaks", "填满山峰下山谷的云"],
          [
            ["A lake on the mountain", "山上的一个湖"],
            ["The sea near Anhui", "安徽附近的海"],
          ],
          ['"On many mornings, clouds fill the valleys below the peaks."', "很多早上，云会填满山峰下面的山谷。"],
        ],
        [
          ["Why do visitors wear warm coats?", "游客为什么穿暖和的外套？"],
          ["It is cold even in summer", "即使夏天也很冷"],
          [
            ["It always snows", "总是下雪"],
            ["The hotel has no beds", "酒店没有床"],
          ],
          ['"They wear warm coats, because it is cold even in summer."', "他们穿上暖和的外套，因为即使在夏天也很冷。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-train-to-the-roof-of-the-world",
      title: ["The Train to the Roof of the World", "开往世界屋脊的列车"],
      body: `Tibet is sometimes called "the roof of the world", because it is so high. For a long time, it was very hard to get there. Then, in 2006, a new railway opened between Xining in Qinghai and Lhasa in Tibet. It is one of the highest railways in the world.

The railway is almost two thousand kilometers long. At its highest point, the Tanggula Pass, it is more than five thousand meters above the sea. Building it was very difficult. Much of the ground is frozen all year, and in summer the top of the ice can melt and move. The engineers had to find special ways to keep the ground cold under the railway.

The air at the top is very thin, so there is less oxygen. Some passengers feel ill, with headaches. That is why the trains have extra oxygen. Passengers can use a small tube to breathe it if they need it.

The journey from Xining to Lhasa takes about twenty hours. Through the windows, passengers can see snowy mountains, blue lakes and wide grasslands. If they are lucky, they can also see wild animals such as Tibetan antelopes and yaks. The engineers built special paths under the railway so that the animals can cross safely.`,
      names: ["Tibet", "Xining", "Qinghai", "Lhasa", "Tanggula", "Pass", "Tibetan"],
      glossed: [
        "railway",
        "railways",
        "frozen",
        "melt",
        "engineers",
        "oxygen",
        "headaches",
        "tube",
        "breathe",
        "snowy",
        "grasslands",
        "antelopes",
        "yaks",
        "safely",
      ],
      questions: [
        [
          ["Why was building the railway difficult?", "为什么修这条铁路很难？"],
          ["Much of the ground is frozen and can move in summer", "很多地方常年冻结，夏天会移动"],
          [
            ["There was too much rain", "雨太多"],
            ["There were no trains", "没有火车"],
          ],
          [
            '"Much of the ground is frozen all year, and in summer the top of the ice can melt and move."',
            "很多地面常年冻结，夏天表层的冰会融化并移动。",
          ],
        ],
        [
          ["Why do the trains have extra oxygen?", "火车上为什么有额外的氧气？"],
          ["Some passengers feel ill because the air is thin", "空气稀薄，有些乘客会不舒服"],
          [
            ["To make the train go faster", "让火车开得更快"],
            ["For the animals", "给动物用"],
          ],
          [
            '"The air at the top is very thin, so there is less oxygen. Some passengers feel ill."',
            "高处空气稀薄，氧气少，有些乘客会感到不适。",
          ],
        ],
        [
          ["Why did engineers build paths under the railway?", "工程师为什么在铁路下修通道？"],
          ["So that animals can cross safely", "让动物安全通过"],
          [
            ["For people to walk", "供人行走"],
            ["To keep water out", "为了挡水"],
          ],
          [
            '"The engineers built special paths under the railway so that the animals can cross safely."',
            "工程师在铁路下修了专门的通道，让动物能安全通过。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-white-sails-of-sydney",
      title: ["The White Sails of Sydney", "悉尼的白帆"],
      body: `The Sydney Opera House in Australia is one of the most famous places in the world. It stands by the water in Sydney Harbour. Its white roofs look like the sails of a big ship, or like shells on a beach.

In 1957, the city had a competition for the design. More than two hundred architects sent ideas. The winner was Jorn Utzon, a young architect from Denmark. His design was beautiful, but nobody knew how to build it. The roofs were a very difficult shape.

Building it took fourteen years, much longer than planned, and it cost much more money too. Utzon had arguments with the government and left Australia in 1966. He never came back to see the building finished. It opened in 1973.

The roofs are covered with more than one million tiles from Sweden. From far away, they look white. Up close, they are white and cream. The roofs clean themselves when it rains.

Today, the Opera House has more than one thousand five hundred shows a year: opera, music, dance and theater. You can take a tour inside, or simply walk around it and look at the harbour. In 2007, it became a World Heritage Site.

At night, the roofs sometimes shine with lights of many colors.`,
      names: ["Sydney", "Opera", "House", "Australia", "Harbour", "Jorn", "Utzon", "Denmark", "Sweden", "World", "Heritage", "Site"],
      glossed: [
        "sails",
        "harbour",
        "shells",
        "competition",
        "design",
        "architects",
        "architect",
        "arguments",
        "government",
        "tiles",
        "cream",
        "opera",
        "theater",
        "simply",
        "shine",
      ],
      questions: [
        [
          ["What do the roofs look like?", "屋顶看起来像什么？"],
          ["The sails of a big ship", "大船的帆"],
          [
            ["A mountain", "一座山"],
            ["A big tree", "一棵大树"],
          ],
          ['"Its white roofs look like the sails of a big ship, or like shells on a beach."', "它白色的屋顶像大船的帆，又像海滩上的贝壳。"],
        ],
        [
          ["Where was the architect from?", "建筑师来自哪里？"],
          ["Denmark", "丹麦"],
          [
            ["Australia", "澳大利亚"],
            ["Sweden", "瑞典"],
          ],
          ['"The winner was Jorn Utzon, a young architect from Denmark."', "获胜者是来自丹麦的年轻建筑师约恩·乌松。"],
        ],
        [
          ["When did the Opera House open?", "悉尼歌剧院哪一年开放？"],
          ["In 1973", "1973年"],
          [
            ["In 1957", "1957年"],
            ["In 2007", "2007年"],
          ],
          ['"It opened in 1973."', "它在1973年开放。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-floating-market",
      title: ["The Floating Market", "水上市场"],
      body: `Last year, my family went to Thailand for a holiday. One morning, we got up very early and took a bus out of Bangkok to visit a floating market.

A floating market is a market on the water. The sellers do not have shops. Instead, they sit in small wooden boats on the canals. Their boats are full of fruit, vegetables, flowers and food. Some boats even have small kitchens. The sellers cook noodles and soup right there on the water.

We got into a long, narrow boat with a driver. He moved the boat slowly along the canal. When we wanted to buy something, the driver stopped next to the boat of a seller. I bought a coconut. The seller cut a hole in the top with a big knife and put in a straw. The juice was cold and sweet.

The canals were very busy. Boats were everywhere, and sometimes they knocked into each other, but nobody was angry. The sellers wore big hats to keep off the sun. They called out, "Mango! Very sweet!" and smiled at us.

In the past, many people in Thailand lived near rivers and canals, and they did their shopping by boat every day. Today, most floating markets are for tourists, but they still show us how people lived long ago.`,
      names: ["Thailand", "Bangkok"],
      glossed: ["floating", "seller", "sellers", "canals", "canal", "narrow", "coconut", "straw", "knocked", "mango", "tourists"],
      questions: [
        [
          ["Where do the sellers sit?", "小贩们坐在哪里？"],
          ["In small wooden boats on the canals", "在运河上的小木船里"],
          [
            ["In big shops", "在大商店里"],
            ["On the bus", "在公共汽车上"],
          ],
          ['"They sit in small wooden boats on the canals."', "他们坐在运河上的小木船里。"],
        ],
        [
          ["What did the writer buy?", "作者买了什么？"],
          ["A coconut", "一个椰子"],
          [
            ["A big hat", "一顶大帽子"],
            ["A boat", "一条船"],
          ],
          ['"I bought a coconut."', "我买了一个椰子。"],
        ],
        [
          ["How did people in Thailand shop in the past?", "过去泰国人怎样购物？"],
          ["By boat every day", "每天坐船购物"],
          [
            ["Online", "在网上"],
            ["Only once a year", "一年只一次"],
          ],
          ['"They did their shopping by boat every day."', "他们每天坐船购物。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-city-in-the-clouds",
      title: ["The City in the Clouds", "云中之城"],
      body: `High in the Andes mountains of Peru, there is an old stone city called Machu Picchu. It stands on a mountain top, about two thousand four hundred meters above the sea. Clouds often move around it, so people call it the city in the clouds.

The Inca people built it around the year 1450. The Inca had a great empire in South America. Machu Picchu was maybe a home for their king. But only about a hundred years later, people left it. The Spanish took the rest of the Inca lands, but they never found it.

For hundreds of years, only local farmers knew about it. In 1911, an American teacher, Hiram Bingham, visited it with a local guide and told the world.

The Inca were great builders. They cut huge stones so well that they fit together without anything between them. You cannot even push a piece of paper into the gaps. Many walls are still standing after more than five hundred years.

Today, visitors take a train and then a bus up the mountain. Some walk the old Inca Trail, which takes four days. Only a few thousand people can visit each day, to protect the city.

When the clouds open, the view is wonderful.`,
      names: ["Andes", "Peru", "Machu", "Picchu", "Inca", "South", "America", "Spanish", "American", "Hiram", "Bingham", "Trail"],
      glossed: ["meters", "empire", "lands", "local", "guide", "builders", "gaps", "visitors", "protect", "view"],
      questions: [
        [
          ["Why do people call it the city in the clouds?", "人们为什么叫它云中之城？"],
          ["Clouds often move around it", "云常常在它周围飘动"],
          [
            ["It is made of white stone", "它是白色石头建的"],
            ["It is very cold", "它很冷"],
          ],
          ['"Clouds often move around it, so people call it the city in the clouds."', "云常常在它周围飘动，所以人们叫它云中之城。"],
        ],
        [
          ["Who built Machu Picchu?", "谁建造了马丘比丘？"],
          ["The Inca people", "印加人"],
          [
            ["The Spanish", "西班牙人"],
            ["Hiram Bingham", "海勒姆·宾厄姆"],
          ],
          ['"The Inca people built it around the year 1450."', "印加人在1450年左右建造了它。"],
        ],
        [
          ["How long does the Inca Trail take?", "走印加古道要多久？"],
          ["Four days", "四天"],
          [
            ["One hour", "一个小时"],
            ["Two weeks", "两周"],
          ],
          ['"Some walk the old Inca Trail, which takes four days."', "有些人走古老的印加古道，要走四天。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-walking-on-the-glass-bridge",
      title: ["Walking on the Glass Bridge", "走玻璃桥"],
      body: `Last October, my family visited Zhangjiajie in Hunan. It is famous for its tall, thin stone mountains. Some people say they look like the mountains in the film "Avatar". But I was most excited about one thing: the glass bridge.

The glass bridge goes across a deep valley between two mountains. It is about four hundred meters long and three hundred meters above the ground. The floor of the bridge is made of glass, so you can see straight down.

Before we went onto the bridge, we had to put soft covers on our shoes to protect the glass. My little sister ran onto the bridge at once. She was not afraid at all. But when I looked down, my legs felt weak. I could see the tops of the trees far below me. I held the side of the bridge and walked very slowly.

In the middle of the bridge, a man jumped up and down to scare his friends. I almost screamed! But the glass is very strong. Each piece has three layers, and the bridge can hold hundreds of people at the same time.

When I reached the other side, I felt proud. I was scared, but I did it. My sister wanted to walk across again!`,
      names: ["October", "Zhangjiajie", "Hunan", "Avatar"],
      glossed: ["glass", "valley", "straight", "covers", "scare", "screamed", "layers", "scared"],
      questions: [
        [
          ["Why did they put covers on their shoes?", "他们为什么给鞋子套上鞋套？"],
          ["To protect the glass", "保护玻璃"],
          [
            ["To keep their feet warm", "让脚保暖"],
            ["Because it was raining", "因为在下雨"],
          ],
          ['"We had to put soft covers on our shoes to protect the glass."', "我们得给鞋子套上软鞋套来保护玻璃。"],
        ],
        [
          ["How did the writer feel when looking down?", "作者往下看时感觉怎样？"],
          ["The writer's legs felt weak", "作者腿发软"],
          [
            ["The writer was not afraid at all", "作者一点也不怕"],
            ["The writer wanted to jump", "作者想跳"],
          ],
          ['"When I looked down, my legs felt weak."', "我往下看时，腿发软。"],
        ],
        [
          ["Why is the bridge safe?", "为什么这座桥是安全的？"],
          ["Each piece of glass has three layers", "每块玻璃有三层"],
          [
            ["Nobody is allowed to walk on it", "不允许任何人在上面走"],
            ["It is very low", "它很低"],
          ],
          [
            '"Each piece has three layers, and the bridge can hold hundreds of people at the same time."',
            "每块玻璃有三层，桥能同时承受几百人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-sunrise-on-huangshan",
      title: ["Sunrise on Huangshan", "黄山日出"],
      body: `Huangshan, or the Yellow Mountain, in Anhui is one of the most famous mountains in China. For more than a thousand years, poets and painters have come here. It is famous for four things: strange pine trees, oddly shaped rocks, hot springs and the sea of clouds.

Last summer, my family climbed Huangshan. We took a cable car part of the way, and then we walked up thousands of stone steps. My legs hurt, but the views were amazing. Pine trees grew out of the rocks at strange angles. One famous tree, the Welcoming Guest Pine, has a long branch that looks like an arm saying hello.

We stayed one night in a hotel near the top. At four thirty in the morning, my dad woke us up. "Sunrise!" he said. It was dark and cold, so we put on thick coats that the hotel lent us. Hundreds of people were already waiting on the rocks.

Slowly, the sky turned orange and pink. Below us, there was a white sea of clouds, and the tops of the mountains looked like islands. Then the sun came up, round and red. Everyone was quiet for a moment, and then people began to take photos.

It was the most beautiful thing I have ever seen.`,
      names: ["Huangshan", "Yellow", "Mountain", "Anhui", "China", "Welcoming", "Guest", "Pine"],
      glossed: [
        "sunrise",
        "poets",
        "painters",
        "pine",
        "oddly",
        "shaped",
        "springs",
        "cable",
        "steps",
        "views",
        "amazing",
        "angles",
        "branch",
      ],
      questions: [
        [
          ["What is Huangshan famous for?", "黄山以什么闻名？"],
          ["Pine trees, rocks, hot springs and the sea of clouds", "奇松、怪石、温泉和云海"],
          [
            ["Its beaches", "它的海滩"],
            ["Its tall buildings", "它的高楼"],
          ],
          [
            '"It is famous for four things: strange pine trees, oddly shaped rocks, hot springs and the sea of clouds."',
            "它以四绝闻名：奇松、怪石、温泉和云海。",
          ],
        ],
        [
          ["What does the Welcoming Guest Pine look like?", "迎客松看起来像什么？"],
          ["An arm saying hello", "一只打招呼的手臂"],
          [
            ["A big bird", "一只大鸟"],
            ["A boat", "一条船"],
          ],
          [
            '"One famous tree, the Welcoming Guest Pine, has a long branch that looks like an arm saying hello."',
            "一棵著名的树叫迎客松，它有一根长枝，像一只打招呼的手臂。",
          ],
        ],
        [
          ["What did the tops of the mountains look like at sunrise?", "日出时山顶看起来像什么？"],
          ["Islands in a sea of clouds", "云海中的岛屿"],
          [
            ["Big trees", "大树"],
            ["Tall buildings", "高楼"],
          ],
          [
            '"Below us, there was a white sea of clouds, and the tops of the mountains looked like islands."',
            "我们下方是白色的云海，山顶看起来像一座座岛屿。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-river-that-cut-a-canyon",
      title: ["The River That Cut a Canyon", "冲出峡谷的河"],
      body: `The Grand Canyon in the United States is one of the most amazing sights on Earth. It is a huge valley with steep walls of red, orange and brown rock. It is about four hundred and fifty kilometers long. In some places it is more than one and a half kilometers deep.

Who made it? A river did. For millions of years, the Colorado River has run through this land. Slowly, its water cut deeper and deeper into the rock. At the same time, the land around it was pushed up higher. Rain and wind also helped to make the walls wider.

The walls are like a history book. Each layer of rock is from a different time. The rocks at the bottom are almost two billion years old.

Every year, millions of people visit. Most people stand at the top and look down. The views at sunrise and sunset are wonderful, when the colors change from minute to minute. Some visitors walk down into the canyon on narrow paths. Others take a boat trip on the river.

But be careful. It is very hot at the bottom in summer. And remember, walking down is easy, but walking back up is very hard!`,
      names: ["Grand", "Canyon", "United", "States", "Earth", "Colorado", "River"],
      glossed: [
        "canyon",
        "amazing",
        "sights",
        "valley",
        "steep",
        "orange",
        "kilometers",
        "layer",
        "billion",
        "views",
        "sunrise",
        "sunset",
        "visitors",
        "narrow",
      ],
      questions: [
        [
          ["What made the Grand Canyon?", "是什么形成了大峡谷？"],
          ["The Colorado River", "科罗拉多河"],
          [
            ["People with machines", "用机器的人"],
            ["A big earthquake", "一场大地震"],
          ],
          ['"For millions of years, the Colorado River has run through this land."', "几百万年来，科罗拉多河一直流过这片土地。"],
        ],
        [
          ["How old are the rocks at the bottom?", "底部的岩石有多古老？"],
          ["Almost two billion years old", "将近二十亿年"],
          [
            ["About two hundred years old", "大约两百年"],
            ["About two thousand years old", "大约两千年"],
          ],
          ['"The rocks at the bottom are almost two billion years old."', "底部的岩石将近二十亿年了。"],
        ],
        [
          ["What is hard for visitors?", "对游客来说什么很难？"],
          ["Walking back up", "走回上面"],
          [
            ["Finding the canyon", "找到峡谷"],
            ["Walking down", "走下去"],
          ],
          ['"And remember, walking down is easy, but walking back up is very hard!"', "记住，走下去容易，走回上来可就很难了！"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-temple-in-the-jungle",
      title: ["The Temple in the Jungle", "丛林里的寺庙"],
      body: `In the north of Cambodia, near the city of Siem Reap, stands Angkor Wat. It is the biggest temple in the world. It is so important to the people of Cambodia that it is on their flag.

Angkor Wat was built in the twelfth century by a king of the Khmer Empire. At that time, Angkor was one of the biggest cities in the world. The temple took about thirty years to build. Workers moved millions of heavy stone blocks from mountains far away, probably on rafts along rivers.

The temple is surrounded by a wide moat of water. Its five towers look like the tops of lotus flowers. The long walls are covered with stone pictures. They show stories of gods, kings and great battles.

Later, the city became empty, and the jungle grew over many of its temples. But Angkor Wat was never forgotten. Monks always lived and prayed there.

Today, more than two million people visit Angkor every year. The most popular time is sunrise. Visitors get up very early and wait by the water in the dark. Then the sun rises slowly behind the five towers, and the whole temple turns gold.`,
      names: ["Cambodia", "Siem", "Reap", "Angkor", "Wat", "Khmer", "Empire"],
      glossed: [
        "temples",
        "temple",
        "jungle",
        "flag",
        "century",
        "blocks",
        "probably",
        "rafts",
        "surrounded",
        "moat",
        "towers",
        "lotus",
        "gods",
        "battles",
        "monks",
        "prayed",
        "popular",
        "sunrise",
        "visitors",
        "rises",
      ],
      questions: [
        [
          ["Why is Angkor Wat on the flag of Cambodia?", "为什么吴哥窟出现在柬埔寨国旗上？"],
          ["It is very important to the people", "它对人民非常重要"],
          [
            ["It is the newest building", "它是最新的建筑"],
            ["The king lives there", "国王住在那里"],
          ],
          ['"It is so important to the people of Cambodia that it is on their flag."', "它对柬埔寨人民非常重要，所以出现在他们的国旗上。"],
        ],
        [
          ["How long did the temple take to build?", "建这座寺庙花了多久？"],
          ["About thirty years", "大约三十年"],
          [
            ["About three years", "大约三年"],
            ["About three hundred years", "大约三百年"],
          ],
          ['"The temple took about thirty years to build."', "这座寺庙大约花了三十年才建成。"],
        ],
        [
          ["What do the five towers look like?", "五座塔看起来像什么？"],
          ["The tops of lotus flowers", "荷花的花苞"],
          [
            ["Tall trees", "高高的树"],
            ["Mountains", "山"],
          ],
          ['"Its five towers look like the tops of lotus flowers."', "它的五座塔看起来像荷花的花苞。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-tomb-of-white-stone",
      title: ["A Tomb of White Stone", "白色大理石陵墓"],
      body: `In the city of Agra in India stands one of the most beautiful places ever made, the Taj Mahal. Every year, millions of people come to see it.

The Taj Mahal is not a palace. It is a tomb. In 1631, the wife of the emperor Shah Jahan died. Her name was Mumtaz Mahal. The emperor loved her very much, and he was very sad. He decided to build the most beautiful tomb in the world for her.

The work started in 1632 and took more than twenty years. About twenty thousand workers built it. They used white marble, and they decorated it with flowers and words made of stones of many colors. Elephants carried heavy materials.

The tomb stands on a high platform. It has a huge round dome in the middle and four tall towers at the corners. In front of it, there is a long garden with a narrow pool of water. On a calm day, you can see the whole Taj Mahal in the water.

The white marble seems to change color during the day. It looks pink in the early morning, white at midday and gold in the evening. On nights with a full moon, it seems to shine.

Shah Jahan is buried there too, next to his wife.`,
      names: ["Agra", "India", "Taj", "Mahal", "Shah", "Jahan", "Mumtaz"],
      glossed: [
        "tomb",
        "emperor",
        "marble",
        "decorated",
        "materials",
        "platform",
        "dome",
        "towers",
        "narrow",
        "pool",
        "calm",
        "pink",
        "midday",
        "buried",
      ],
      questions: [
        [
          ["Why did Shah Jahan build the Taj Mahal?", "沙贾汗为什么建泰姬陵？"],
          ["For his wife who died", "为了去世的妻子"],
          [
            ["To live in it", "为了住在里面"],
            ["To sell tickets", "为了卖门票"],
          ],
          ['"He decided to build the most beautiful tomb in the world for her."', "他决定为她建造世界上最美的陵墓。"],
        ],
        [
          ["How many workers built it?", "有多少工人建造了它？"],
          ["About twenty thousand", "大约两万人"],
          [
            ["About two hundred", "大约两百人"],
            ["About two million", "大约两百万人"],
          ],
          ['"About twenty thousand workers built it."', "大约两万名工人建造了它。"],
        ],
        [
          ["What color does the marble look in the early morning?", "大理石在清晨看起来是什么颜色？"],
          ["Pink", "粉色"],
          [
            ["Gold", "金色"],
            ["Blue", "蓝色"],
          ],
          [
            '"It looks pink in the early morning, white at midday and gold in the evening."',
            "它在清晨看起来是粉色的，中午是白色的，傍晚是金色的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-kayaking-on-the-lake",
      title: ["Kayaking on the Lake", "湖上划皮艇"],
      body: `Last summer, my family went to a lake in the mountains. On the second day, we tried kayaking for the first time.

A kayak is a small, narrow boat. You sit inside it with your legs in front of you, and you use a paddle with a flat blade at each end. You put one blade in the water on the left, then the other on the right.

Before we started, a guide called Pete gave us life jackets and showed us what to do. "Keep your back straight," he said. "Use your body, not only your arms. And don't stand up!"

My dad and I shared a kayak with two seats. My mom and my sister had another one. At first, our kayak went round and round in circles. We laughed so much! Pete told us to paddle at the same time. Soon, we were moving in a straight line.

The water was clear and green, and we could see fish under the boat. We paddled to a small island in the middle of the lake and had a picnic there.

On the way back, the wind came, and there were small waves. My arms were very tired when we reached the beach. But it was one of the best days of the holiday.`,
      names: ["Pete"],
      glossed: ["kayaking", "kayak", "narrow", "paddle", "paddled", "blade", "jackets", "straight", "circles", "waves"],
      questions: [
        [
          ["What does a kayak paddle look like?", "皮艇桨是什么样的？"],
          ["It has a flat blade at each end", "两端各有一个扁平的桨叶"],
          [
            ["It has a hook at the end", "末端有一个钩"],
            ["It is very short and round", "很短很圆"],
          ],
          ['"You use a paddle with a flat blade at each end."', "你用一支两端各有一个扁平桨叶的桨。"],
        ],
        [
          ["Why did their kayak go round in circles?", "他们的皮艇为什么在原地打转？"],
          ["They did not paddle at the same time", "他们没有同时划"],
          [
            ["The water was too deep", "水太深"],
            ["The boat was broken", "船坏了"],
          ],
          [
            '"Pete told us to paddle at the same time. Soon, we were moving in a straight line."',
            "皮特让我们同时划，很快我们就沿直线前进了。",
          ],
        ],
        [
          ["Where did they have a picnic?", "他们在哪里野餐？"],
          ["On a small island in the lake", "在湖中的一个小岛上"],
          [
            ["In the boat", "在船上"],
            ["At the hotel", "在酒店"],
          ],
          ['"We paddled to a small island in the middle of the lake and had a picnic there."', "我们划到湖中间的一个小岛上，在那里野餐。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-city-cut-from-rock",
      title: ["The City Cut from Rock", "岩石中凿出的城市"],
      body: `In the desert of southern Jordan, there is a city that was not built. It was cut out of the rock. Its name is Petra.

More than two thousand years ago, a people called the Nabataeans lived here. They were rich traders. Camels carrying spices, cloth and other goods passed through their land, and they made money from this trade.

The Nabataeans were great engineers. They cut houses, tombs and temples into the sides of the red and pink mountains. They also built clever systems to collect rain water. This was very important in the dry desert.

To enter Petra, you walk through a very narrow valley called the Siq. It is more than one kilometer long. The rock walls on both sides are up to eighty meters high. In some places, the path is only three meters wide. At the end, you suddenly see the most famous building in Petra, the Treasury. Its front is about forty meters tall, and it is cut straight into the rock.

Later, the trade routes changed, and people left Petra. For hundreds of years, only local people knew about it. Today, it is one of the most visited places in the Middle East.

Visit early in the morning, when the rock glows pink.`,
      names: ["Jordan", "Petra", "Nabataeans", "Siq", "Treasury", "Middle", "East"],
      glossed: [
        "southern",
        "traders",
        "camels",
        "spices",
        "cloth",
        "goods",
        "trade",
        "engineers",
        "tombs",
        "temples",
        "pink",
        "systems",
        "collect",
        "narrow",
        "valley",
        "kilometer",
        "meters",
        "suddenly",
        "straight",
        "routes",
        "local",
        "glows",
      ],
      questions: [
        [
          ["How was Petra made?", "佩特拉城是怎样建成的？"],
          ["It was cut out of the rock", "从岩石中凿出来的"],
          [
            ["It was built with wood", "用木头建的"],
            ["It was made of ice", "用冰做的"],
          ],
          ['"It was cut out of the rock."', "它是从岩石中凿出来的。"],
        ],
        [
          ["How did the Nabataeans make money?", "纳巴泰人怎样赚钱？"],
          ["From trade", "通过贸易"],
          [
            ["From fishing", "通过捕鱼"],
            ["From gold mines", "通过金矿"],
          ],
          [
            '"Camels carrying spices, cloth and other goods passed through their land, and they made money from this trade."',
            "驮着香料、布匹等货物的骆驼经过他们的土地，他们靠这种贸易赚钱。",
          ],
        ],
        [
          ["What is the Siq?", "西克峡谷是什么？"],
          ["A narrow valley", "一条狭窄的山谷"],
          [
            ["A big lake", "一个大湖"],
            ["A tall tower", "一座高塔"],
          ],
          ['"To enter Petra, you walk through a very narrow valley called the Siq."', "要进入佩特拉，你要穿过一条叫西克的狭窄山谷。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-ride-on-a-cable-car",
      title: ["A Ride on a Cable Car", "坐缆车"],
      body: `During the summer holiday, my family visited Zhangjiajie, in Hunan. One day, we went up Tianmen Mountain by cable car.

A cable car is a small cabin that hangs from a thick steel cable. The cable moves and carries the cabins up and down the mountain. The cable car at Tianmen Mountain is more than seven kilometers long. It is one of the longest in the world. The ride takes about half an hour.

The cable car starts in the middle of the city. At first, we went over houses and roads. I could see people walking below us. Then we went over farms and forests, and we came nearer to the mountain. Near the top, the cable car went up very steeply. My little brother held my arm tightly. "Don't look down!" he said. But I looked down. The trees were very small, and there were clouds below us!

At the top, there was a path along the edge of the mountain. Part of the path had a glass floor. You could see straight down hundreds of meters. My mom did not want to walk on it, but my dad and I did.

Later, we saw the famous Heaven Gate, a huge hole in the mountain. It was an unforgettable day.`,
      names: ["Zhangjiajie", "Hunan", "Tianmen", "Mountain", "Heaven", "Gate"],
      glossed: ["cable", "cabin", "cabins", "steel", "steeply", "tightly", "edge", "glass", "straight", "unforgettable"],
      questions: [
        [
          ["How long is the cable car at Tianmen Mountain?", "天门山缆车有多长？"],
          ["More than seven kilometers", "七公里多"],
          [
            ["About one kilometer", "大约一公里"],
            ["Half an hour", "半小时"],
          ],
          ['"The cable car at Tianmen Mountain is more than seven kilometers long."', "天门山缆车长七公里多。"],
        ],
        [
          ["What did the writer see below when looking down near the top?", "快到山顶时作者往下看到了什么？"],
          ["Small trees and clouds", "很小的树和云"],
          [
            ["The city center", "市中心"],
            ["A river with boats", "有船的河"],
          ],
          ['"The trees were very small, and there were clouds below us!"', "树很小，我们下面还有云！"],
        ],
        [
          ["Who did not want to walk on the glass floor?", "谁不想在玻璃地面上走？"],
          ["Mom", "妈妈"],
          [
            ["Dad", "爸爸"],
            ["The writer", "作者"],
          ],
          ['"My mom did not want to walk on it, but my dad and I did."', "妈妈不想走，但爸爸和我走了。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-climbing-mount-fuji",
      title: ["Climbing Mount Fuji", "攀登富士山"],
      body: `Mount Fuji is the highest mountain in Japan. It is three thousand seven hundred and seventy-six meters high. Its shape is almost perfect, with a wide base and a flat top covered in snow. On a clear day, you can see it from Tokyo, about one hundred kilometers away.

Fuji is a volcano. It last erupted in 1707. Today it is quiet, but scientists watch it carefully.

For Japanese people, Fuji is a special mountain. It appears in many famous paintings and poems. Since 2013, it has been a World Heritage Site.

Every summer, many thousands of people climb it. The climbing season is short, only from July to early September. At other times, there is too much snow and ice.

Most people start halfway up, where buses stop. The climb to the top takes about five to seven hours. The path is steep, with loose rocks. There are small huts on the way where you can buy food and sleep for a few hours.

Many climbers start in the night. They want to be at the top for sunrise. It is very cold up there, even in August, so bring warm clothes.

Watching the sun come up above the clouds from the top of Japan is unforgettable.`,
      names: ["Mount", "Fuji", "Japan", "Tokyo", "Japanese", "World", "Heritage", "Site"],
      glossed: [
        "meters",
        "perfect",
        "base",
        "kilometers",
        "volcano",
        "erupted",
        "scientists",
        "appears",
        "paintings",
        "poems",
        "season",
        "halfway",
        "steep",
        "loose",
        "huts",
        "climbers",
        "sunrise",
        "unforgettable",
      ],
      questions: [
        [
          ["How high is Mount Fuji?", "富士山有多高？"],
          ["Three thousand seven hundred and seventy-six meters", "三千七百七十六米"],
          [
            ["One thousand meters", "一千米"],
            ["Eight thousand meters", "八千米"],
          ],
          ['"It is three thousand seven hundred and seventy-six meters high."', "它高三千七百七十六米。"],
        ],
        [
          ["When is the climbing season?", "登山季是什么时候？"],
          ["From July to early September", "七月到九月初"],
          [
            ["From December to March", "十二月到三月"],
            ["All year", "全年"],
          ],
          ['"The climbing season is short, only from July to early September."', "登山季很短，只有七月到九月初。"],
        ],
        [
          ["Why do many climbers start in the night?", "很多登山者为什么夜里出发？"],
          ["To see the sunrise from the top", "为了在山顶看日出"],
          [
            ["Because it is warmer", "因为更暖和"],
            ["Because buses run at night", "因为公共汽车夜里开"],
          ],
          ['"They want to be at the top for sunrise."', "他们想在日出时到达山顶。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-great-arena-of-rome",
      title: ["The Great Arena of Rome", "罗马大竞技场"],
      body: `In the center of Rome stands a huge round building of old stone. It is the Colosseum, and it is almost two thousand years old.

The Romans built it between the years 70 and 80. It was the biggest arena in the Roman world. About fifty thousand people could sit inside. Rich people sat near the front, and poor people sat high up at the back.

What did they come to watch? Mostly fights. Men called gladiators fought each other, often with swords. There were also hunts with wild animals from Africa, like lions and elephants. These shows were very cruel, but they were free and very popular. Sometimes they went on for days.

Under the floor, there was a world of tunnels and rooms. Animals and gladiators waited there. Machines lifted them up through doors in the floor, so they appeared suddenly in front of the crowd.

The Romans also had a clever roof. On hot days, sailors pulled a huge cloth over the top to give shade.

Later, earthquakes damaged the Colosseum, and people took its stones to build other things. That is why part of the outer wall is missing.

Today, millions of tourists visit it every year. It is one of the most famous symbols of Rome.`,
      names: ["Rome", "Colosseum", "Romans", "Roman", "Africa"],
      glossed: [
        "arena",
        "mostly",
        "gladiators",
        "swords",
        "hunts",
        "cruel",
        "popular",
        "tunnels",
        "machines",
        "lifted",
        "appeared",
        "suddenly",
        "crowd",
        "sailors",
        "cloth",
        "shade",
        "earthquakes",
        "damaged",
        "outer",
        "tourists",
        "symbols",
      ],
      questions: [
        [
          ["How many people could sit in the Colosseum?", "斗兽场能坐多少人？"],
          ["About fifty thousand", "大约五万人"],
          [
            ["About five hundred", "大约五百人"],
            ["About five million", "大约五百万人"],
          ],
          ['"About fifty thousand people could sit inside."', "里面大约能坐五万人。"],
        ],
        [
          ["Who were gladiators?", "角斗士是什么人？"],
          ["Men who fought each other", "互相搏斗的人"],
          [
            ["Rich people in the front", "坐在前排的富人"],
            ["Animals from Africa", "来自非洲的动物"],
          ],
          ['"Men called gladiators fought each other, often with swords."', "被称为角斗士的人互相搏斗，常常用剑。"],
        ],
        [
          ["Why is part of the outer wall missing?", "外墙为什么少了一部分？"],
          ["Earthquakes and people took the stones", "地震和人们拿走了石头"],
          [
            ["It was never finished", "从来没建完"],
            ["A fire burned it", "被大火烧了"],
          ],
          [
            '"Later, earthquakes damaged the Colosseum, and people took its stones to build other things."',
            "后来，地震损坏了斗兽场，人们还拿走它的石头去建别的东西。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-city-in-the-desert",
      title: ["A City in the Desert", "沙漠中的城市"],
      body: `Dunhuang is a small city in Gansu, in the northwest of China. All around it, there is desert. But for more than a thousand years, it was one of the most important places on the Silk Road. Traders with camels stopped there to rest, buy water and food, and sell their goods.

Last October, I visited Dunhuang with my parents. The most famous place is the Mogao Caves. Long ago, people cut hundreds of caves into the side of a cliff. Inside, they painted the walls with beautiful pictures and made statues. Some of the paintings are more than one thousand five hundred years old. You cannot take photos inside, and only a few caves are open each day, to protect the paintings.

The next day, we went to the sand mountains just outside the city. They are huge, and when the wind blows, the sand makes a low sound, like singing. We rode camels across the sand. My camel was slow and a little grumpy!

Between the sand mountains, there is a small lake in the shape of the new moon. It has been there for thousands of years, and it never fills with sand. In the evening, we climbed a sand mountain and watched the sun go down over the desert. It was magical.`,
      names: ["Dunhuang", "Gansu", "China", "Silk", "Road", "October", "Mogao", "Caves"],
      glossed: [
        "northwest",
        "traders",
        "camels",
        "camel",
        "goods",
        "caves",
        "cliff",
        "statues",
        "paintings",
        "protect",
        "grumpy",
        "magical",
      ],
      questions: [
        [
          ["Why was Dunhuang important in the past?", "敦煌过去为什么重要？"],
          ["It was an important place on the Silk Road", "它是丝绸之路上的重要地方"],
          [
            ["It had the biggest port", "它有最大的港口"],
            ["It was the capital of China", "它是中国的首都"],
          ],
          [
            '"For more than a thousand years, it was one of the most important places on the Silk Road."',
            "一千多年来，它是丝绸之路上最重要的地方之一。",
          ],
        ],
        [
          ["Why are only a few caves open each day?", "为什么每天只开放少数几个洞窟？"],
          ["To protect the paintings", "为了保护壁画"],
          [
            ["Because they are too dark", "因为太暗"],
            ["Because there are no visitors", "因为没有游客"],
          ],
          ['"Only a few caves are open each day, to protect the paintings."', "每天只开放少数几个洞窟，以保护壁画。"],
        ],
        [
          ["What sound does the sand make when the wind blows?", "风吹时沙子发出什么声音？"],
          ["A low sound, like singing", "低低的声音，像唱歌"],
          [
            ["A loud bang", "很响的砰声"],
            ["No sound at all", "一点声音也没有"],
          ],
          ['"When the wind blows, the sand makes a low sound, like singing."', "风吹时，沙子发出低低的声音，像在唱歌。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-a-city-on-two-continents",
      title: ["A City on Two Continents", "横跨两大洲的城市"],
      body: `Istanbul is the biggest city in Turkey, with about sixteen million people. It is also very unusual: it is in two continents. A narrow strip of sea called the Bosphorus runs through the middle of the city. On one side is Europe. On the other side is Asia.

Every day, many people live on one side and work on the other. They cross the water on bridges, in tunnels under the sea and on ferries. The ferry is the best way for visitors. For a few coins, you can sit on the deck, drink tea and watch the city go by.

Istanbul has a very long history. For more than fifteen hundred years, it was the capital of two great empires. It had different names. Two thousand years ago it was called Byzantium. Later it was Constantinople.

The most famous building is the Hagia Sophia. It was built almost fifteen hundred years ago, and its huge dome is still standing.

Don't miss the Grand Bazaar. It is one of the oldest and largest covered markets in the world, with about four thousand shops. You can buy carpets, lamps, spices and sweets. Shopkeepers will offer you tea. It is easy to get lost, but that is part of the fun.`,
      names: ["Istanbul", "Turkey", "Bosphorus", "Europe", "Asia", "Byzantium", "Constantinople", "Hagia", "Sophia", "Grand", "Bazaar"],
      glossed: [
        "continents",
        "unusual",
        "narrow",
        "strip",
        "tunnels",
        "ferries",
        "ferry",
        "visitors",
        "deck",
        "capital",
        "empires",
        "dome",
        "largest",
        "carpets",
        "lamps",
        "spices",
        "sweets",
        "shopkeepers",
        "offer",
      ],
      questions: [
        [
          ["Why is Istanbul unusual?", "伊斯坦布尔为什么与众不同？"],
          ["It is in two continents", "它横跨两个大洲"],
          [
            ["It has no sea", "它没有海"],
            ["It is very new", "它很新"],
          ],
          ['"It is also very unusual: it is in two continents."', "它也很与众不同：它横跨两个大洲。"],
        ],
        [
          ["What is the best way for visitors to cross the water?", "游客过海的最佳方式是什么？"],
          ["The ferry", "坐渡轮"],
          [
            ["Swimming", "游泳"],
            ["A plane", "坐飞机"],
          ],
          ['"The ferry is the best way for visitors."', "对游客来说，渡轮是最好的方式。"],
        ],
        [
          ["How many shops does the Grand Bazaar have?", "大巴扎有多少家店？"],
          ["About four thousand", "大约四千家"],
          [
            ["About forty", "大约四十家"],
            ["About four hundred", "大约四百家"],
          ],
          [
            '"It is one of the oldest and largest covered markets in the world, with about four thousand shops."',
            "它是世界上最古老、最大的室内市场之一，大约有四千家店。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-old-city-of-pingyao",
      title: ["The Old City of Pingyao", "平遥古城"],
      body: `Last spring, we visited Pingyao, a small city in Shanxi, in the north of China. Walking through Pingyao is like walking back in time.

Pingyao is famous for its city walls. They are about twelve meters high and more than six kilometers long, and they go all the way around the old city. They were built more than six hundred years ago. Today, you can walk or ride a bike along the top of the walls. From there, you can see the gray roofs of thousands of old houses.

Inside the walls, the streets are narrow and made of stone. There are old shops, temples and courtyards. Many families still live in the old houses. There are almost no tall buildings, and cars cannot drive in some of the streets.

About two hundred years ago, Pingyao was a center of business. Some people say one of the first banks in China opened here. Before banks, merchants had to carry heavy silver when they traveled. The bank in Pingyao gave them a piece of paper instead. They could take it to another city and get their silver there. We visited the old bank and saw the rooms where the money was kept.

In the evening, the red lanterns in the streets came on. We ate noodles made from oats.`,
      names: ["Pingyao", "Shanxi", "China"],
      glossed: ["narrow", "temples", "courtyards", "buildings", "merchants", "silver", "instead", "lanterns", "noodles", "oats"],
      questions: [
        [
          ["What can you do on the top of the walls?", "在城墙上可以做什么？"],
          ["Walk or ride a bike", "散步或骑自行车"],
          [
            ["Swim", "游泳"],
            ["Drive a car", "开车"],
          ],
          ['"Today, you can walk or ride a bike along the top of the walls."', "今天，你可以在城墙上散步或骑自行车。"],
        ],
        [
          ["How old are the city walls?", "城墙有多少年历史？"],
          ["More than six hundred years", "六百多年"],
          [
            ["About twelve years", "大约十二年"],
            ["About two hundred years", "大约两百年"],
          ],
          ['"They were built more than six hundred years ago."', "它们建于六百多年前。"],
        ],
        [
          ["How did the bank in Pingyao help merchants?", "平遥的票号怎样帮助商人？"],
          ["They did not have to carry heavy silver", "他们不用带沉重的银子"],
          [
            ["It gave them free food", "给他们免费食物"],
            ["It sold them horses", "卖给他们马"],
          ],
          [
            '"Before banks, merchants had to carry heavy silver when they traveled. The bank in Pingyao gave them a piece of paper instead."',
            "有银行之前，商人出行要带沉重的银子。平遥的票号给他们一张纸代替。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-mystery-of-the-stones",
      title: ["The Mystery of the Stones", "巨石之谜"],
      body: `On a wide, green plain in the south of England, there is a circle of huge stones. Some of them stand alone, and some have other stones lying on top of them. This is Stonehenge. It is about five thousand years old, older than the Great Pyramid in Egypt.

The biggest stones are about seven meters tall and weigh more than twenty tonnes. The smaller ones, called bluestones, came from the mountains of Wales, more than two hundred kilometers away. Nobody knows exactly how people moved them, without wheels or machines. They probably used wooden rollers, ropes and the strength of many people.

Why did people build it? This is still a mystery. But we know that the sun was important. On the longest day of the year, in June, the sun rises in a special place, in line with the stones. On the shortest day, in December, it sets in line with them. So Stonehenge was probably a kind of calendar, or a place for ceremonies.

Today, visitors cannot walk among the stones on most days. They walk on a path around them. But on the longest day of the year, thousands of people come to watch the sunrise inside the circle.`,
      names: ["England", "Stonehenge", "Great", "Pyramid", "Egypt", "Wales"],
      glossed: [
        "mystery",
        "plain",
        "circle",
        "meters",
        "weigh",
        "tonnes",
        "bluestones",
        "kilometers",
        "exactly",
        "wheels",
        "machines",
        "probably",
        "wooden",
        "rollers",
        "ropes",
        "strength",
        "rises",
        "calendar",
        "ceremonies",
        "visitors",
        "among",
        "sunrise",
      ],
      questions: [
        [
          ["How old is Stonehenge?", "巨石阵有多古老？"],
          ["About five thousand years old", "大约五千年"],
          [
            ["About five hundred years old", "大约五百年"],
            ["About fifty years old", "大约五十年"],
          ],
          ['"It is about five thousand years old, older than the Great Pyramid in Egypt."', "它大约有五千年历史，比埃及的大金字塔还古老。"],
        ],
        [
          ["Where did the bluestones come from?", "青石来自哪里？"],
          ["The mountains of Wales", "威尔士的山区"],
          [
            ["Egypt", "埃及"],
            ["The sea", "大海"],
          ],
          [
            '"The smaller ones, called bluestones, came from the mountains of Wales, more than two hundred kilometers away."',
            "小一些的石头叫青石，来自两百多公里外的威尔士山区。",
          ],
        ],
        [
          ["What happens on the longest day of the year?", "一年中最长的那天会发生什么？"],
          ["The sun rises in line with the stones", "太阳在和石头对齐的地方升起"],
          [
            ["The stones move", "石头会移动"],
            ["It always rains", "总是下雨"],
          ],
          [
            '"On the longest day of the year, in June, the sun rises in a special place, in line with the stones."',
            "在一年中最长的那天，六月里，太阳在一个特别的地方升起，正好和石头对齐。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-travel-the-reef-you-can-see-from-space",
      title: ["The Reef You Can See from Space", "从太空能看到的珊瑚礁"],
      body: `Off the northeast coast of Australia lies the Great Barrier Reef. It is the largest coral reef in the world. It is more than two thousand three hundred kilometers long. It is so big that astronauts can see it from space.

The reef is not one long wall. It is made of about three thousand smaller reefs and hundreds of islands. And it was built by tiny animals. Coral looks like a plant or a rock, but it is made of millions of very small animals called polyps. Each polyp makes a hard shell around itself. Over thousands of years, these shells build up and make the reef.

The reef is full of life. About one thousand five hundred types of fish live there, along with sea turtles, sharks, dolphins and whales. The colors are amazing: blue, yellow, orange, purple and pink.

Visitors come from all over the world to snorkel and dive. Others look at the reef from boats with glass bottoms.

But the reef is in danger. When the sea gets too warm, the coral loses its color and turns white. This is called bleaching. If the water does not cool down, the coral can die. Scientists and the government are working hard to protect it.`,
      names: ["Great", "Barrier", "Reef", "Australia"],
      glossed: [
        "reef",
        "northeast",
        "coast",
        "largest",
        "coral",
        "kilometers",
        "astronauts",
        "space",
        "reefs",
        "islands",
        "polyps",
        "polyp",
        "shell",
        "shells",
        "turtles",
        "sharks",
        "dolphins",
        "whales",
        "amazing",
        "orange",
        "purple",
        "pink",
        "visitors",
        "snorkel",
        "dive",
        "bottoms",
        "bleaching",
        "scientists",
        "government",
        "protect",
      ],
      questions: [
        [
          ["How long is the Great Barrier Reef?", "大堡礁有多长？"],
          ["More than two thousand three hundred kilometers", "两千三百多公里"],
          [
            ["About twenty-three kilometers", "大约二十三公里"],
            ["About two hundred kilometers", "大约两百公里"],
          ],
          ['"It is more than two thousand three hundred kilometers long."', "它有两千三百多公里长。"],
        ],
        [
          ["What built the reef?", "是什么建造了珊瑚礁？"],
          ["Tiny animals called polyps", "叫珊瑚虫的微小动物"],
          [
            ["People", "人"],
            ["Fish", "鱼"],
          ],
          [
            '"Coral looks like a plant or a rock, but it is made of millions of very small animals called polyps."',
            "珊瑚看起来像植物或岩石，但它是由数百万只叫珊瑚虫的微小动物组成的。",
          ],
        ],
        [
          ["What is bleaching?", "白化是什么？"],
          ["Coral losing its color and turning white", "珊瑚失去颜色变白"],
          [
            ["Cleaning the reef", "清洁珊瑚礁"],
            ["A kind of fish", "一种鱼"],
          ],
          ['"When the sea gets too warm, the coral loses its color and turns white."', "海水太热时，珊瑚会失去颜色，变成白色。"],
        ],
      ],
    }),
    passage({
      id: "a2-travel-seven-days-on-one-train",
      title: ["Seven Days on One Train", "一列火车坐七天"],
      body: `The longest railway line in the world crosses Russia from west to east. It is called the Trans-Siberian Railway. It goes from Moscow to Vladivostok, on the Pacific coast. The trip is more than nine thousand kilometers long, and the train takes about seven days.

On the way, the train crosses seven time zones. So every day or two, you must change your watch. The train passes through forests, past huge rivers and along Lake Baikal, the deepest lake in the world.

Life on the train is slow and friendly. Passengers sleep in small rooms with beds, called compartments. In each carriage, there is a big hot water machine, called a samovar. People use it to make tea and instant noodles all day long. There is also a restaurant car.

When the train stops at stations, people get off to stretch their legs. Local people sell bread, fish, fruit and hot food on the platforms. But do not go far. The train does not wait for long!

Many travelers say the best part is the people. You share your room with strangers for days. You share food, play cards and talk, even without a common language.

Some travelers also take a branch line from Russia to Beijing.`,
      names: ["Russia", "Trans-Siberian", "Railway", "Moscow", "Vladivostok", "Pacific", "Lake", "Baikal", "Beijing"],
      glossed: [
        "railway",
        "coast",
        "kilometers",
        "zones",
        "deepest",
        "passengers",
        "compartments",
        "carriage",
        "machine",
        "samovar",
        "instant",
        "stations",
        "stretch",
        "local",
        "platforms",
        "travelers",
        "strangers",
        "common",
        "branch",
      ],
      questions: [
        [
          ["How long does the train take from Moscow to Vladivostok?", "从莫斯科到符拉迪沃斯托克火车要多久？"],
          ["About seven days", "大约七天"],
          [
            ["About seven hours", "大约七个小时"],
            ["About seventy days", "大约七十天"],
          ],
          [
            '"The trip is more than nine thousand kilometers long, and the train takes about seven days."',
            "全程九千多公里，火车大约要走七天。",
          ],
        ],
        [
          ["What is a samovar used for on the train?", "火车上的茶炊用来做什么？"],
          ["Making tea and noodles", "泡茶和泡面"],
          [
            ["Washing clothes", "洗衣服"],
            ["Sleeping", "睡觉"],
          ],
          ['"People use it to make tea and instant noodles all day long."', "人们整天用它泡茶和方便面。"],
        ],
        [
          ["Why should you not go far at stations?", "在车站为什么不要走远？"],
          ["The train does not wait long", "火车不会等很久"],
          [
            ["The stations are dangerous", "车站很危险"],
            ["It is always night", "总是晚上"],
          ],
          ['"The train does not wait for long!"', "火车不会等很久！"],
        ],
      ],
    }),
  ],
};
