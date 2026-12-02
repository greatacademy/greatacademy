// The reading unit of the A2 theme Last Weekend: stories and emails in the past simple.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const past = ["past-simple-regular", "past-simple-irregular"];

const passage = passageMaker(readingWords, [
  "a2-words-past-time",
  "a2-words-relatives",
  "a2-words-events",
  "a2-words-weekend",
  "a2-words-useful-words",
  ...past,
  "past-simple-questions-and-negatives",
]);

/** readingLastWeekend is the reading unit of the theme Last Weekend: picnics, camping, visits and small adventures. */
export const readingLastWeekend: ReadingUnitDef = {
  id: "a2-reading-last-weekend",
  title: t("Last Weekend", "上个周末"),
  passages: [
    passage({
      id: "a2-weekend-a-picnic-that-went-wrong",
      title: ["A Picnic That Went Wrong", "一次出了岔子的野餐"],
      body: `Last Saturday my family planned a picnic in the park. Mom made sandwiches and a big salad, and Dad bought juice and fruit at the shop. My little brother Leo carried the ball.

We found a nice place under a tree near the river and sat on the grass. Then the problems started. First, Leo dropped the salad on the ground. Next, a dog ran across the grass, took two sandwiches and ran off with them. We all laughed, but we were hungry.

After that, the sky suddenly got dark, and it started to rain. We picked up our things and hurried to the car. We were wet and cold.

At home, Dad made hot soup, and Mom found some cookies. We had our picnic on the kitchen floor. It wasn't the picnic we planned, but it was fun, and Leo says it was the best picnic ever.`,
      grammar: past,
      names: ["Leo"],
      questions: [
        [
          ["What did Dad buy for the picnic?", "爸爸为野餐买了什么？"],
          ["Juice and fruit", "果汁和水果"],
          [
            ["Sandwiches and a salad", "三明治和沙拉"],
            ["Soup and cookies", "汤和饼干"],
          ],
          ['The passage says: "Dad bought juice and fruit at the shop."', "文中说爸爸在商店买了果汁和水果；三明治和沙拉是妈妈做的。"],
        ],
        [
          ["What happened to two of the sandwiches?", "有两个三明治怎么了？"],
          ["A dog took them", "一只狗把它们叼走了"],
          [
            ["Leo dropped them", "利奥把它们掉在地上了"],
            ["The rain made them wet", "雨把它们淋湿了"],
          ],
          [
            'The passage says: "a dog ran across the grass, took two sandwiches and ran off with them."',
            "文中说一只狗跑过草地，叼走了两个三明治。利奥掉的是沙拉。",
          ],
        ],
        [
          ["Where did the family have their picnic in the end?", "这家人最后在哪里野餐？"],
          ["On the kitchen floor", "在厨房地板上"],
          [
            ["Under a tree by the river", "在河边的树下"],
            ["In the car", "在车里"],
          ],
          ['The passage says: "We had our picnic on the kitchen floor."', "下雨后他们回了家，在厨房地板上野餐。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-camping-by-the-lake",
      title: ["Camping by the Lake", "在湖边露营"],
      body: `In the summer holidays, my uncle Sam took me and my cousin Amy camping. We drove for three hours to a quiet lake in the mountains.

When we arrived, we put up our tent between two tall trees near the water. Then we went for a long hike around the lake. We saw ducks, a lot of birds and, once, a big brown deer. Amy took photos of everything.

In the evening, Uncle Sam cooked fish, and we ate it outside with bread and tea. It was cold, so we wore our coats. After dinner, we sat by the water and looked at the stars. I never knew there were so many!

That night I didn't sleep well, because the ground was hard. But in the morning, when I opened the tent and saw the sun on the lake, I forgot about it. We swam, relaxed and played cards until lunch. I want to go camping again next summer.`,
      grammar: past,
      names: ["Sam", "Amy"],
      questions: [
        [
          ["How did they get to the lake?", "他们是怎么去湖边的？"],
          ["By car", "开车"],
          [
            ["By train", "坐火车"],
            ["On foot", "走路"],
          ],
          ['The passage says: "We drove for three hours to a quiet lake."', "文中说他们开了三个小时车到湖边。"],
        ],
        [
          ["Why didn't the writer sleep well?", "作者为什么没睡好？"],
          ["The ground was hard", "地面很硬"],
          [
            ["It was too cold", "天太冷了"],
            ["Amy talked all night", "埃米说了一整夜话"],
          ],
          ['The passage says: "I didn\'t sleep well, because the ground was hard."', "文中用 because 说明了原因：地面很硬。"],
        ],
        [
          ["What did they do on the second morning?", "第二天早上他们做了什么？"],
          ["They swam, relaxed and played cards", "游泳、休息、打牌"],
          [
            ["They went for a long hike", "走了很长的远足"],
            ["They drove home", "开车回家"],
          ],
          [
            'The passage says: "We swam, relaxed and played cards until lunch."',
            "文中说他们游泳、放松、打牌，一直到午饭。远足是第一天的事。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-visit-to-the-village",
      title: ["A Visit to Grandma's Village", "去奶奶的村子"],
      body: `Hi Lily,

How was your weekend? I spent mine in the village where my grandparents live. It is two hours from the city by bus, and it is very quiet there.

On Saturday morning I helped Grandpa in the garden. We planted tomatoes and carried water from the river. In the afternoon, Grandma taught me how to make dumplings. My first dumplings were ugly, but they tasted good!

In the evening, a lot of neighbors came to the house. They wanted to meet me, because they remembered me as a baby. One old man told funny stories about my dad when he was a boy.

On Sunday I didn't want to leave. Grandma gave me a bag of eggs from her hens, and Grandpa drove me to the bus station. I want to go back in the summer. Do you want to come with me?

Write soon,
Mei`,
      grammar: past,
      names: ["Lily", "Mei"],
      questions: [
        [
          ["How far is the village from the city?", "村子离城市有多远？"],
          ["Two hours by bus", "坐公共汽车两个小时"],
          [
            ["Three hours by car", "开车三个小时"],
            ["Thirty minutes by train", "坐火车三十分钟"],
          ],
          ['Mei writes: "It is two hours from the city by bus."', "梅写道：坐公共汽车两个小时。"],
        ],
        [
          ["What did Mei do on Saturday afternoon?", "梅星期六下午做了什么？"],
          ["She learned to make dumplings", "学包饺子"],
          [
            ["She planted tomatoes", "种西红柿"],
            ["She met the neighbors", "见邻居"],
          ],
          [
            'Mei writes: "In the afternoon, Grandma taught me how to make dumplings."',
            "种西红柿是上午的事，见邻居是晚上的事；下午奶奶教她包饺子。",
          ],
        ],
        [
          ["Why did the neighbors want to meet Mei?", "邻居们为什么想见梅？"],
          ["They remembered her as a baby", "他们记得她小时候的样子"],
          [
            ["They wanted to eat her dumplings", "他们想吃她包的饺子"],
            ["They knew her from the city", "他们在城里就认识她"],
          ],
          [
            'Mei writes: "They wanted to meet me, because they remembered me as a baby."',
            "原因在 because 后面：他们记得她还是婴儿时的样子。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-lost-tent",
      title: ["The Lost Tent", "丢失的帐篷"],
      body: `Last month our school club went camping in the forest. There were twelve students and two teachers, Mr. Park and Ms. Green. We traveled there by bus, and the driver left us at the end of a long road.

We walked for an hour to the camping place. Then the girls started to put up their tents, and Mr. Park asked the boys, "Where is your tent?" No one answered.

We looked in every bag, but the tent wasn't there. Then Tom remembered. "I put it under my seat on the bus!" We all felt terrible. It was late, and the bus was gone.

Ms. Green called the bus driver on her phone. He was very kind. He found the tent and drove back with it. When he arrived two hours later, it was dark. We thanked him and gave him a cup of hot tea.

That night we put up our tent with the lights of our phones. Tom didn't forget anything for the rest of the trip.`,
      grammar: past,
      names: ["Mr", "Ms", "Park", "Green", "Tom"],
      questions: [
        [
          ["Where was the boys' tent?", "男孩们的帐篷在哪里？"],
          ["Under a seat on the bus", "在公共汽车的座位下面"],
          [
            ["At school", "在学校"],
            ["In a girl's bag", "在一个女孩的包里"],
          ],
          ['Tom says: "I put it under my seat on the bus!"', "汤姆想起来：他把帐篷放在了公共汽车的座位下面。"],
        ],
        [
          ["Who brought the tent to the forest?", "谁把帐篷送到了森林？"],
          ["The bus driver", "公共汽车司机"],
          [
            ["Mr. Park", "帕克老师"],
            ["Tom's father", "汤姆的爸爸"],
          ],
          ['The passage says the driver "found the tent and drove back with it."', "格林老师给司机打了电话，司机找到帐篷并开车送了回来。"],
        ],
        [
          ["When did the driver arrive?", "司机什么时候到的？"],
          ["Two hours later, when it was dark", "两个小时后，天已经黑了"],
          [
            ["The next morning", "第二天早上"],
            ["After ten minutes", "十分钟后"],
          ],
          ['The passage says: "When he arrived two hours later, it was dark."', "文中说他两个小时后到达，那时天已经黑了。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-rainy-saturday-at-the-gallery",
      title: ["A Rainy Saturday at the Gallery", "下雨的星期六去美术馆"],
      body: `On Saturday it rained all day, so my friend Nora and I decided to go to the city gallery. I thought it was going to be boring. I was wrong.

The gallery has five big rooms. In the first room there were very old pictures of ships and the sea. The second room was very different. Some were just big squares of color. Nora laughed and said, "I can paint that!" A guide heard her and smiled. "Perhaps you can," she said, "but he did it first, eighty years ago."

Then the guide showed us a room for children, where you can paint on the walls. We spent an hour there. I painted a rainy street, and Nora painted her cat.

When we left, it was still raining, but we didn't care. It was the most interesting rainy day I can remember.`,
      grammar: past,
      names: ["Nora"],
      questions: [
        [
          ["Why did they go to the gallery?", "他们为什么去美术馆？"],
          ["Because it was raining", "因为在下雨"],
          [
            ["Because Nora's mother worked there", "因为诺拉的妈妈在那里工作"],
            ["Because they had a school project", "因为他们有学校的课题"],
          ],
          [
            'The passage says: "it rained all day, so my friend Nora and I decided to go to the city gallery."',
            "so 前面说的就是原因：下了一整天雨。",
          ],
        ],
        [
          ["What did the writer think before the visit?", "去之前作者是怎么想的？"],
          ["It was going to be boring", "会很无聊"],
          [
            ["It was going to be crowded", "会很拥挤"],
            ["It was going to be expensive", "会很贵"],
          ],
          ['The writer says: "I thought it was going to be boring. I was wrong."', "作者以为会很无聊，后来发现自己想错了。"],
        ],
        [
          ["What did Nora paint on the wall?", "诺拉在墙上画了什么？"],
          ["Her cat", "她的猫"],
          [
            ["A rainy street", "下雨的街道"],
            ["Ships and the sea", "船和大海"],
          ],
          ['The passage says: "I painted a rainy street, and Nora painted her cat."', "下雨的街道是作者画的，诺拉画的是她的猫。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-cousins-at-the-beach",
      title: ["Cousins at the Beach", "和表兄妹去海滩"],
      body: `Last weekend my aunt and uncle came to visit with their two children, my cousins Ben and Ella. Ben is ten, and Ella is seven. On Sunday we all went to the beach.

The weather was hot and sunny, and the beach was crowded. We found a place near the water. Dad and Uncle Tim swam far out into the sea, while Mom and Aunt Rosa sat in the sun and talked.

Ben and I built a big sand castle with four towers. Ella wanted to help, but she kept walking on it, so we built it again.

After lunch, Ella lost her blue hat. We looked for it all over the beach. Finally, a little boy found it in the water and brought it back. Ella was so happy that she gave him her ice cream.

In the evening we were tired, red from the sun and very happy. My cousins went home the next day, but they promised to come again in August.`,
      grammar: past,
      names: ["Ben", "Ella", "Tim", "Rosa"],
      questions: [
        [
          ["Who built the sand castle?", "谁堆了沙堡？"],
          ["Ben and the writer", "本和作者"],
          [
            ["Ella and Ben", "埃拉和本"],
            ["Dad and Uncle Tim", "爸爸和蒂姆叔叔"],
          ],
          ['The passage says: "Ben and I built a big sand castle."', "是本和“我”堆的沙堡；埃拉想帮忙，却总踩在上面。"],
        ],
        [
          ["What did Ella lose?", "埃拉丢了什么？"],
          ["Her blue hat", "她的蓝帽子"],
          [
            ["Her ice cream", "她的冰淇淋"],
            ["Her ball", "她的球"],
          ],
          ['The passage says: "After lunch, Ella lost her blue hat."', "埃拉丢的是蓝帽子；冰淇淋是她后来送给那个男孩的。"],
        ],
        [
          ["When will the cousins come again?", "表兄妹什么时候再来？"],
          ["In August", "八月"],
          [
            ["Next weekend", "下个周末"],
            ["In the winter", "冬天"],
          ],
          ['The passage says: "they promised to come again in August."', "文中说他们答应八月再来。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-day-i-forgot-my-keys",
      title: ["The Day I Forgot My Keys", "我忘带钥匙的那天"],
      body: `Yesterday was a bad day. I got up late, hurried out of the house and left my keys on the kitchen table. Keys are the little things that open our front door.

After school I came home at four o'clock. Mom and Dad work until six, and my brother was at football practice. I couldn't open the door. I tried all the windows, but they were closed.

It started to rain. I sat by the door and felt cold and hungry. Then our neighbor, Mrs. Diaz, saw me from her window. She came out with an umbrella and said, "Come in and wait at my house."

Mrs. Diaz gave me hot milk and cookies, and I did my homework at her table. She told me about her life when she was a girl in Mexico. It was really interesting, and the time went quickly.

At six, Mom came home. She thanked Mrs. Diaz, and I promised to remember my keys. Now I keep them in my school bag every day.`,
      grammar: past,
      names: ["Mrs", "Diaz", "Mexico"],
      glossed: ["keys"],
      questions: [
        [
          ["Why couldn't the writer open the door?", "作者为什么开不了门？"],
          ["The keys were on the kitchen table", "钥匙在厨房桌子上"],
          [
            ["The door was broken", "门坏了"],
            ["Mom had the keys", "钥匙在妈妈那里"],
          ],
          ['The writer "left my keys on the kitchen table."', "作者早上匆忙出门，把钥匙落在了厨房桌子上。"],
        ],
        [
          ["Who helped the writer?", "谁帮助了作者？"],
          ["A neighbor, Mrs. Diaz", "邻居迪亚兹太太"],
          [
            ["The writer's brother", "作者的哥哥"],
            ["A teacher", "一位老师"],
          ],
          ['The passage says: "our neighbor, Mrs. Diaz, saw me from her window."', "邻居迪亚兹太太从窗口看见了作者，请作者到她家等。"],
        ],
        [
          ["Where does the writer keep the keys now?", "作者现在把钥匙放在哪里？"],
          ["In the school bag", "在书包里"],
          [
            ["On the kitchen table", "在厨房桌子上"],
            ["At Mrs. Diaz's house", "在迪亚兹太太家"],
          ],
          ['The writer says: "Now I keep them in my school bag every day."', "最后一句说作者现在每天把钥匙放在书包里。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-surprise-for-dad",
      title: ["A Surprise for Dad", "给爸爸的惊喜"],
      body: `Last Sunday my dad turned forty, and my mom, my sister Jen and I planned a surprise for him: a party that he didn't know about.

For two weeks we planned everything quietly. We invited his friends from work, his brother and our neighbors. Jen made a big cake, and I made a card with photos of Dad as a baby.

On Sunday morning, Mom asked Dad to go to the market with her. While they were out, Jen and I put flowers and pictures on every wall. The guests came at eleven and waited in the living room.

At twelve o'clock the door opened, and everyone shouted, "Happy birthday!" Dad stood at the door with a bag of vegetables in each hand. He didn't say anything for a moment. Then he laughed and said, "You all knew, and I didn't!"

It was a great party, and Dad says it was the best birthday of his life.`,
      grammar: [...past, "past-simple-questions-and-negatives"],
      names: ["Jen"],
      glossed: ["surprise"],
      questions: [
        [
          ["What was the surprise?", "惊喜是什么？"],
          ["A party Dad didn't know about", "一个爸爸不知道的聚会"],
          [
            ["A trip to the market", "一次去市场的出行"],
            ["A new bike", "一辆新自行车"],
          ],
          ['The passage says: "a party that he didn\'t know about."', "惊喜是一个爸爸事先不知道的生日聚会。"],
        ],
        [
          ["Why did Mom take Dad to the market?", "妈妈为什么带爸爸去市场？"],
          ["So the others could get the house ready", "好让其他人把家里布置好"],
          [
            ["To buy a cake", "去买蛋糕"],
            ["To meet the guests there", "去那里见客人"],
          ],
          [
            'The passage says: "While they were out, Jen and I put flowers and pictures on every wall."',
            "他们出门的时候，珍和“我”在家里布置；蛋糕是珍自己做的。",
          ],
        ],
        [
          ["What did Dad have in his hands when he came in?", "爸爸进门时手里拿着什么？"],
          ["Bags of vegetables", "几袋蔬菜"],
          [
            ["Flowers", "花"],
            ["A cake", "一个蛋糕"],
          ],
          ['The passage says: "Dad stood at the door with a bag of vegetables in each hand."', "爸爸每只手里都提着一袋蔬菜。"],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-picking-strawberries-on-the-farm",
      title: ["Picking Strawberries on the Farm", "在农场摘草莓"],
      body: `Last Saturday, my family drove to a strawberry farm outside the city. It took about an hour. My little sister, Mei, sang songs in the car the whole way.

When we arrived, a farmer gave each of us a small basket. "Only pick the red ones," she said. "The white and green ones are not ready yet." Then she showed us how to hold the fruit and turn it a little. "Don't pull too hard, or you will hurt the plant."

The strawberries grew in long rows under a plastic roof. It was warm inside, and the air smelled sweet. At first I picked very slowly, because I wanted to find the biggest ones. Mei was much faster than me, but she ate almost half of hers! Her face and hands were red, and we all laughed.

After two hours, our baskets were full. We paid for them at a small shop near the gate. Dad said they cost more than strawberries at the supermarket. "But these are fresher," Mom said, "and we picked them ourselves."

That evening, Mom made a strawberry cake with the fruit. It was the best cake I have ever eaten. Next spring, I want to go back to the farm and pick even more.`,
      names: ["Mei"],
      questions: [
        [
          ["What did the farmer tell the family to pick?", "农场主让这家人摘什么样的草莓？"],
          ["Only the red strawberries", "只摘红色的草莓"],
          [
            ["Only the biggest strawberries", "只摘最大的草莓"],
            ["The white and green strawberries", "白色和绿色的草莓"],
          ],
          ['"Only pick the red ones," she said. "The white and green ones are not ready yet."', '她说："只摘红的，白的和绿的还没熟。"'],
        ],
        [
          ["Why did Mei have less fruit in her basket?", "为什么美美篮子里的草莓少？"],
          ["She ate almost half of the strawberries she picked", "她把摘的草莓吃掉了将近一半"],
          [
            ["She picked more slowly than everyone else", "她摘得比别人都慢"],
            ["She only looked for the biggest ones", "她只找最大的草莓"],
          ],
          ['"Mei was much faster than me, but she ate almost half of hers!"', "美美摘得比我快多了，可她把自己摘的吃掉了将近一半。"],
        ],
        [
          ["Why did Mom think the strawberries were worth the price?", "妈妈为什么觉得这些草莓值这个价？"],
          ["They were fresher, and the family picked them", "它们更新鲜，而且是全家自己摘的"],
          [
            ["They were cheaper than at the supermarket", "它们比超市的便宜"],
            ["The farmer gave them a strawberry cake", "农场主送了他们一个草莓蛋糕"],
          ],
          ['"But these are fresher," Mom said, "and we picked them ourselves."', '妈妈说："可这些更新鲜，而且是我们自己摘的。"'],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-a-day-at-the-science-museum",
      title: ["A Day at the Science Museum", "科学馆的一天"],
      body: `Last Sunday, my uncle took my cousin Lily and me to the science museum in our city. It was my first visit. I thought it would be boring, with lots of old things behind glass. I was wrong.

In the first room, we could touch everything. There was a big metal ball. When Lily put her hands on it, her long hair stood up on her head! A woman who worked there explained that the ball was electric, but it was safe.

Next, we went into a small room that started to shake. A screen on the wall said it was like a real earthquake. We held on to the wall and laughed, but I also felt a little scared. After that, the woman told us what to do in a real earthquake.

After lunch, we watched a film about the planets in a dark, round room. The pictures were all above our heads. It felt like we were flying through space.

Before we left, I played a game of chess against a robot. It won in ten minutes. My uncle played it too, and it beat him even faster.

On the way home, Lily and I could not stop talking. Now I want to go back every month.`,
      names: ["Lily"],
      questions: [
        [
          ["What did the writer think before the visit?", "去之前作者是怎么想的？"],
          ["That the museum would be boring", "觉得科学馆会很无聊"],
          [
            ["That the museum would be too scary", "觉得科学馆会太吓人"],
            ["That the museum would be closed", "觉得科学馆会关门"],
          ],
          [
            '"I thought it would be boring, with lots of old things behind glass. I was wrong."',
            "我以为会很无聊，全是玻璃后面的旧东西。我想错了。",
          ],
        ],
        [
          ["What happened when Lily touched the metal ball?", "莉莉摸金属球时发生了什么？"],
          ["Her hair stood up on her head", "她的头发竖了起来"],
          [
            ["The room started to shake", "房间开始摇晃"],
            ["The ball began to play music", "球开始放音乐"],
          ],
          ['"When Lily put her hands on it, her long hair stood up on her head!"', "莉莉把手放上去时，她的长头发竖了起来！"],
        ],
        [
          ["Who won the chess games against the robot?", "和机器人下棋，谁赢了？"],
          ["The robot won both games", "两局都是机器人赢"],
          [
            ["The writer won, but the uncle lost", "作者赢了，舅舅输了"],
            ["The uncle won after ten minutes", "舅舅十分钟后赢了"],
          ],
          [
            '"It won in ten minutes. My uncle played it too, and it beat him even faster."',
            "它十分钟就赢了。舅舅也和它下了一局，输得更快。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-catching-fish-with-grandpa",
      title: ["Catching Fish with Grandpa", "和爷爷去钓鱼"],
      body: `Last Saturday, I got up at five o'clock. It was still dark outside, but Grandpa was already in the kitchen. Next to the door were two long sticks with thin lines on them. "Today I will teach you to catch fish," he said.

We walked to a quiet lake near his village. The water was very still, and there was a little fog over it. Grandpa showed me how to put a small piece of bread on the end of the line and throw it into the water. "Now we wait," he said. "And we must be quiet, or the fish will hear us."

Waiting was the hardest part. After ten minutes, I wanted to talk. After twenty minutes, I wanted to go home. But Grandpa just sat and watched the water with a happy face.

Then suddenly my line moved. "Pull!" Grandpa said. I pulled hard, and a silver fish came out of the water. I was so excited that I almost fell into the lake.

In the end, we caught six fish. Grandpa put the small ones back in the lake. "Let them grow," he said.

At lunch, Grandma cooked the two biggest fish with garlic. I think they were the best fish I have ever eaten.`,
      questions: [
        [
          ["What did they put on the end of the line?", "他们在鱼线的末端放了什么？"],
          ["A small piece of bread", "一小块面包"],
          [
            ["A piece of meat", "一块肉"],
            ["A small insect", "一只小虫子"],
          ],
          ['"Grandpa showed me how to put a small piece of bread on the end of the line."', "爷爷教我把一小块面包挂在线的末端。"],
        ],
        [
          ["What was the hardest part for the writer?", "对作者来说最难的是什么？"],
          ["Waiting quietly", "安静地等待"],
          [
            ["Getting up early", "早起"],
            ["Throwing the line", "抛线"],
          ],
          ['"Waiting was the hardest part. After ten minutes, I wanted to talk."', "等待是最难的。十分钟后，我就想说话了。"],
        ],
        [
          ["Why did Grandpa put the small fish back in the lake?", "爷爷为什么把小鱼放回湖里？"],
          ["He wanted them to grow bigger", "他想让它们长大"],
          [
            ["They did not taste good", "它们不好吃"],
            ["Grandma only cooks big fish", "奶奶只做大鱼"],
          ],
          ["\"Grandpa put the small ones back in the lake. 'Let them grow,' he said.\"", '爷爷把小鱼放回湖里，说："让它们长大吧。"'],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-cleaning-day-at-home",
      title: ["Cleaning Day at Home", "家里的大扫除"],
      body: `Last Saturday was not a normal Saturday. When I woke up, Mom was standing at my door with a list. "Today is cleaning day," she said. "Everyone helps. Nobody goes out until the list is finished."

I wanted to play football with my friends, but I knew Mom was serious. So I got up and read the list. There were ten jobs on it, and three of them had my name.

My first job was my own room. There were clothes on the floor, books under the bed and a very old apple behind my desk. It took me an hour to make it tidy. Under the bed, I found a toy car that I lost two years ago!

My second job was washing the windows. My little brother helped me. He was not very useful, because he kept drawing faces on the wet glass. My third job was taking the rubbish down and putting the paper and plastic in the right bins.

Dad cleaned the kitchen, and Mom did the bathroom. By four o'clock, everything was finished. The apartment looked new.

To thank us, Mom took us all out for hot pot. I was tired, but I felt good. And I still had time to play football before dark.`,
      questions: [
        [
          ["What did the writer find under the bed?", "作者在床底下找到了什么？"],
          ["A toy car that was lost two years ago", "两年前丢的玩具车"],
          [
            ["A very old apple", "一个很旧的苹果"],
            ["The list of jobs", "那张任务清单"],
          ],
          ['"Under the bed, I found a toy car that I lost two years ago!"', "我在床底下找到了两年前丢的玩具车！"],
        ],
        [
          ["Why was the little brother not very useful?", "为什么说弟弟帮不上什么忙？"],
          ["He kept drawing faces on the wet glass", "他一直在湿玻璃上画脸"],
          [
            ["He went out to play football", "他出去踢足球了"],
            ["He put the rubbish in the wrong bins", "他把垃圾扔错了桶"],
          ],
          ['"He was not very useful, because he kept drawing faces on the wet glass."', "他帮不上什么忙，因为他总在湿玻璃上画脸。"],
        ],
        [
          ["How did Mom thank the family?", "妈妈是怎样感谢家人的？"],
          ["She took them out for hot pot", "她带大家出去吃火锅"],
          [
            ["She let them sleep late on Sunday", "她让大家周日睡懒觉"],
            ["She bought a new toy car", "她买了一辆新玩具车"],
          ],
          ['"To thank us, Mom took us all out for hot pot."', "为了感谢我们，妈妈带我们出去吃了火锅。"],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-a-hike-in-the-fog",
      title: ["A Hike in the Fog", "雾中登山"],
      body: `Last Sunday, my class went on a hike up Green Hill with our teacher, Mr. Song. The weather report said it would be sunny, so we were all excited. We wanted to see the whole city from the top.

But when we got to the bottom of the hill, there was thick fog everywhere. We could only see about twenty meters in front of us. Some students wanted to go home. "Let's try," said Mr. Song. "The fog may go away later."

We walked slowly up the path in a long line. Mr. Song was at the front, and another teacher was at the back. Every ten minutes, we stopped and counted everyone. It was quiet and strange. The trees looked like tall gray people.

After two hours, we reached the top. There was no city, only a white sea of fog. We were tired and a bit sad. We sat down and ate our lunch.

Then something amazing happened. The wind started to blow, and the fog began to move. Slowly, the city appeared below us, with the sun shining on the river and the tall towers. Everyone shouted and took photos.

"See?" said Mr. Song with a smile. "Sometimes you just have to wait."`,
      names: ["Song"],
      questions: [
        [
          ["Why were the students excited before the hike?", "登山前学生们为什么很兴奋？"],
          ["The weather report said it would be sunny", "天气预报说会是晴天"],
          [
            ["They were going to stay on the hill at night", "他们要在山上过夜"],
            ["They were going to see a famous temple", "他们要去看一座有名的寺庙"],
          ],
          ['"The weather report said it would be sunny, so we were all excited."', "天气预报说会是晴天，所以我们都很兴奋。"],
        ],
        [
          ["Why did they stop every ten minutes?", "他们为什么每十分钟停一次？"],
          ["To count everyone", "清点人数"],
          [
            ["To eat their lunch", "吃午饭"],
            ["To take photos of the birds", "给鸟拍照"],
          ],
          ['"Every ten minutes, we stopped and counted everyone."', "每过十分钟，我们就停下来清点人数。"],
        ],
        [
          ["What happened after they ate lunch at the top?", "他们在山顶吃完午饭后发生了什么？"],
          ["The wind moved the fog, and they could see the city", "风吹散了雾，他们看见了城市"],
          [
            ["It started to rain, so they went home", "开始下雨了，他们就回家了"],
            ["The fog became even thicker", "雾变得更浓了"],
          ],
          [
            '"The wind started to blow, and the fog began to move. Slowly, the city appeared below us."',
            "起风了，雾开始散去，城市慢慢出现在我们脚下。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-last-weekend-flying-kites-in-the-park",
      title: ["Flying Kites in the Park", "在公园放风筝"],
      body: `Last Sunday was windy and sunny, the perfect weather for kites. In the morning, Dad and I went to the park near the river with two kites. Mine was a red fish, and his was a big yellow eagle.

Some kites were very simple, and some were amazing. One old man had a kite like a long dragon, with more than twenty parts. It moved across the sky like a real dragon.

At first, my kite did not want to fly. I ran and ran, but it just fell to the ground again and again. Dad laughed. "Don't run so fast," he said. "Stand with your back to the wind, and let the line out slowly." I tried again. This time the wind caught the kite, and it went up and up.

After an hour, my kite was very high. Then the line suddenly broke, and the red fish flew away over the trees. I felt terrible. But a few minutes later, a boy came running toward us with my kite in his hands. It had fallen into a tree near his house.

Dad bought him an ice cream to say thank you. Then the boy and I flew the eagle kite together until it was time to go home.`,
      questions: [
        [
          ["What did the old man's kite look like?", "那位老人的风筝是什么样子的？"],
          ["A long dragon with more than twenty parts", "一条由二十多节组成的长龙"],
          [
            ["A big yellow eagle", "一只黄色的大鹰"],
            ["A red fish", "一条红色的鱼"],
          ],
          ['"One old man had a kite like a long dragon, with more than twenty parts."', "一位老人的风筝像一条长龙，有二十多节。"],
        ],
        [
          ["What advice did Dad give?", "爸爸给了什么建议？"],
          ["Stand with your back to the wind and let the line out slowly", "背对着风，慢慢放线"],
          [
            ["Run as fast as you can", "尽全力快跑"],
            ["Wait until the wind stops", "等风停下来"],
          ],
          ['"Don\'t run so fast ... Stand with your back to the wind, and let the line out slowly."', "别跑那么快……背对着风站，慢慢放线。"],
        ],
        [
          ["How did the writer get the red fish kite back?", "作者是怎样找回红鱼风筝的？"],
          ["A boy found it in a tree and brought it back", "一个男孩在树上找到它并送了回来"],
          [
            ["Dad climbed a tree to get it", "爸爸爬到树上拿了下来"],
            ["The wind blew it back to the park", "风把它吹回了公园"],
          ],
          [
            '"A boy came running toward us with my kite in his hands. It had fallen into a tree near his house."',
            "一个男孩拿着我的风筝向我们跑来，它掉进了他家附近的一棵树上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-day-at-the-zoo",
      title: ["A Day at the Zoo", "动物园的一天"],
      body: `Last Saturday, my family went to the city zoo. My little sister, Rose, is five, and she has wanted to see a real lion for months.

We arrived at nine o'clock, when the zoo opened. First, we went to see the monkeys. They were jumping from tree to tree and making a lot of noise. One young monkey sat on a rock and watched us, as if we were the animals in the zoo! Rose laughed so much that she had to sit down.

Next, we saw the giraffes. A worker was giving them leaves, and they brought their heads down to eat. Then we visited the penguins. Their house was cold inside, and they swam very fast under the water.

At last, we came to the lions. But there was a problem. The lion was asleep behind a big rock, and we could only see the end of its tail. Rose waited and waited, and she looked very sad.

We bought ice cream and sat down near the lions to rest. Suddenly, the lion woke up. It walked to the front, looked at us, opened its mouth and made a loud, deep sound. Rose held my hand hard. Then she smiled. "That was the best day ever," she said.`,
      names: ["Rose"],
      questions: [
        [
          ["What did the young monkey do?", "那只小猴子做了什么？"],
          ["It sat on a rock and watched the family", "它坐在石头上看着这家人"],
          [
            ["It took the ice cream of Rose", "它抢走了罗丝的冰淇淋"],
            ["It slept behind a big rock", "它在大石头后面睡觉"],
          ],
          [
            '"One young monkey sat on a rock and watched us, as if we were the animals in the zoo!"',
            "一只小猴子坐在石头上看着我们，好像我们才是动物园里的动物！",
          ],
        ],
        [
          ["Why did Rose look sad at first at the lions?", "罗丝一开始在狮子那里为什么看起来很难过？"],
          ["The lion was asleep and she could only see its tail", "狮子在睡觉，她只能看到它的尾巴"],
          [
            ["The lions had moved to another zoo", "狮子搬到别的动物园去了"],
            ["The lion made a loud sound", "狮子发出了很大的声音"],
          ],
          [
            '"The lion was asleep behind a big rock, and we could only see the end of its tail."',
            "狮子在大石头后面睡觉，我们只能看到它的尾巴尖。",
          ],
        ],
        [
          ["What happened after they sat down to eat ice cream?", "他们坐下吃冰淇淋后发生了什么？"],
          ["The lion woke up and came to the front", "狮子醒了，走到了前面"],
          [
            ["The penguins swam to them", "企鹅游到他们身边"],
            ["Rose fell asleep", "罗丝睡着了"],
          ],
          ['"Suddenly, the lion woke up. It walked to the front, looked at us."', "突然，狮子醒了，它走到前面，看着我们。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-talent-show",
      title: ["The Talent Show", "才艺表演"],
      body: `Last Saturday evening, our community center had a talent show. Anyone in the neighborhood could take part. My best friend Jack and I decided to play a song together. He plays the guitar, and I sing.

We practiced every day for two weeks. At first, it was terrible. Jack played too fast, and I forgot the words. But slowly we got better.

On the night of the show, the hall was full. There were about a hundred people, and I felt very nervous. Before us, a little girl did magic with cards, and an old man played the violin. Then a group of grandmothers danced in red dresses. Everyone cheered for them.

Then it was our turn. When I walked onto the stage, my legs were shaking. Jack started to play, and I began to sing. In the middle of the song, I forgot a line. For a moment, my mind was empty. But then the people in the front row started to sing the words with me! It was a very famous song, so many people knew it. Soon the whole hall was singing.

We did not win the prize. The grandmothers won. But when we finished, everyone stood up and cheered. It was the best mistake I have ever made.`,
      names: ["Jack"],
      questions: [
        [
          ["What did the writer and Jack do in the show?", "作者和杰克在表演中做了什么？"],
          ["Played and sang a song", "弹唱了一首歌"],
          [
            ["Did magic with cards", "用纸牌变魔术"],
            ["Danced in red dresses", "穿红裙子跳舞"],
          ],
          [
            '"My best friend Jack and I decided to play a song together. He plays the guitar, and I sing."',
            "我和好朋友杰克决定一起表演一首歌，他弹吉他，我唱歌。",
          ],
        ],
        [
          ["What happened when the writer forgot a line?", "作者忘词时发生了什么？"],
          ["People in the front row sang the words with the writer", "前排的人跟着作者唱出了歌词"],
          [
            ["Jack stopped playing the guitar", "杰克停止弹吉他"],
            ["The writer ran off the stage", "作者跑下了舞台"],
          ],
          ['"But then the people in the front row started to sing the words with me!"', "可是前排的人开始跟我一起唱起歌词来！"],
        ],
        [
          ["Who won the prize?", "谁获奖了？"],
          ["The group of grandmothers", "那群奶奶"],
          [
            ["The writer and Jack", "作者和杰克"],
            ["The old man with the violin", "拉小提琴的老人"],
          ],
          ['"We did not win the prize. The grandmothers won."', "我们没有获奖，奶奶们赢了。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-teaching-my-brother-to-ride",
      title: ["Teaching My Brother to Ride", "教弟弟骑车"],
      body: `My little brother Tom is six years old. For his birthday, he got a small red bike. Last Sunday, I decided to teach him to ride it without the little side wheels.

We went to the park early in the morning, when there were not many people. Tom was excited, but he was also scared. "What if I fall?" he asked. "You will fall," I said. "Everyone falls. That is how you learn."

First, I held the back of his seat and ran next to him. He moved his feet round and round, but the bike went from left to right like a fish.

Then I remembered how our dad taught me. "Look in front of you, not at your feet," I said. "And go a little faster. A fast bike is easier to keep up than a slow one."

We tried again and again. Tom fell three times. But he got back on the bike every time.

At about eleven o'clock, I let go of the seat, but I did not tell him. Tom rode all the way to the big tree by himself. When he turned around and saw me far behind, his face was full of surprise. Then he started to laugh. "I am doing it!" he shouted.`,
      names: ["Tom"],
      questions: [
        [
          ["Why did they go to the park early?", "他们为什么一早去公园？"],
          ["There were not many people then", "那时人不多"],
          [
            ["It was too hot in the afternoon", "下午太热"],
            ["The park closed at eleven", "公园十一点关门"],
          ],
          ['"We went to the park early in the morning, when there were not many people."', "我们一大早去公园，那时人不多。"],
        ],
        [
          ["What advice did the writer give Tom?", "作者给了汤姆什么建议？"],
          ["Look in front of you and go a little faster", "往前看，骑快一点"],
          [
            ["Look at your feet all the time", "一直看着脚"],
            ["Ride very slowly", "骑得很慢"],
          ],
          ['"Look in front of you, not at your feet," I said. "And go a little faster."', "我说：“往前看，别看脚。再骑快一点。”"],
        ],
        [
          ["How did Tom feel when he saw the writer far behind?", "汤姆看到作者远远落在后面时有什么感受？"],
          ["Surprised and then very happy", "先是吃惊，然后很高兴"],
          [
            ["Angry with the writer", "生作者的气"],
            ["Scared and sad", "害怕又难过"],
          ],
          [
            '"When he turned around and saw me far behind, his face was full of surprise. Then he started to laugh."',
            "他转身看见我远远在后面，满脸惊讶，接着笑了起来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-day-without-phones",
      title: ["A Day Without Phones", "没有手机的一天"],
      body: `Last Saturday, my mother had an idea. "This weekend, nobody in this house will use a phone, a computer or the TV for one whole day," she said. My brother and I looked at each other. We were not happy.

At eight in the morning, we put all our phones in a box on the kitchen table. My dad put his in too, but he did not look happy.

The morning was very slow. I did not know what to do. I wanted to check messages from my friends.

Then my mother found an old board game in a cupboard. We had not played it for years. At first, we played only because there was nothing else to do. But soon we were laughing and shouting. My dad lost three times, and he was very funny about it.

In the afternoon, we went for a long walk by the river and fed the ducks. In the evening, we cooked dinner together and talked for two hours at the table. My brother told us about a girl he likes at school.

At eight o'clock on Sunday morning, we opened the box. I had forty new messages. But nothing important had happened. "Can we do this again next month?" my brother asked.`,
      questions: [
        [
          ["How did the children feel about the idea at first?", "孩子们一开始对这个主意感觉怎样？"],
          ["They were not happy", "他们不高兴"],
          [
            ["They were very excited", "他们非常兴奋"],
            ["They did not care", "他们不在乎"],
          ],
          ['"My brother and I looked at each other. We were not happy."', "我和弟弟互相看了看，我们不高兴。"],
        ],
        [
          ["What did the family do in the afternoon?", "一家人下午做了什么？"],
          ["Walked by the river and fed the ducks", "沿着河边散步并喂鸭子"],
          [
            ["Played the board game again", "又玩了那个棋盘游戏"],
            ["Watched a film", "看了一部电影"],
          ],
          ['"In the afternoon, we went for a long walk by the river and fed the ducks."', "下午，我们沿着河边散了很久的步，还喂了鸭子。"],
        ],
        [
          ["What did the brother want at the end?", "最后弟弟想要什么？"],
          ["To do it again next month", "下个月再来一次"],
          [
            ["To get a new phone", "买一部新手机"],
            ["To never do it again", "再也不这样做"],
          ],
          ['"Can we do this again next month?" my brother asked.', "弟弟问：“我们下个月能再这样过一天吗？”"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-helping-my-cousin-move",
      title: ["Helping My Cousin Move", "帮表哥搬家"],
      body: `Last Saturday, my cousin Kevin moved to a new apartment, and my family went to help him.

We arrived at his old apartment at eight o'clock. There were boxes everywhere. Kevin had packed some things, but not all of them. "I thought I had more time," he said. My mother shook her head and started to pack the kitchen.

My job was the books. Kevin has hundreds of books, and books are very heavy. I put them in small boxes, so they were easier to carry. My dad and Kevin carried the bed, the table and a big sofa down three floors. There was no lift, and the sofa almost did not fit through the door.

At eleven, a small truck came, and we put everything inside. Then we drove across the city to the new apartment. Good news: it had a lift! Bad news: the sofa did not fit in the lift. So we carried it up five floors.

By four o'clock, everything was inside. Kevin ordered pizza for everyone, and we ate it on the floor, because the table was still under the boxes.

Before we left, Kevin gave me a book from his boxes. "Thank you for your help," he said. "Come and visit me any time."`,
      names: ["Kevin"],
      questions: [
        [
          ["Why were the books packed in small boxes?", "为什么书装在小箱子里？"],
          ["Books are heavy, so small boxes were easier to carry", "书很重，小箱子好搬"],
          [
            ["Kevin did not have big boxes", "凯文没有大箱子"],
            ["The books were very small", "书很小"],
          ],
          ['"I put them in small boxes, so they were easier to carry."', "我把它们装在小箱子里，这样更好搬。"],
        ],
        [
          ["What was the problem with the sofa in the new building?", "新楼里沙发有什么问题？"],
          ["It did not fit in the lift", "电梯装不下它"],
          [
            ["It was broken", "它坏了"],
            ["It was too small", "它太小了"],
          ],
          [
            '"Bad news: the sofa did not fit in the lift. So we carried it up five floors."',
            "坏消息是：沙发进不了电梯，所以我们把它抬上了五楼。",
          ],
        ],
        [
          ["Why did they eat pizza on the floor?", "他们为什么坐在地上吃披萨？"],
          ["The table was under the boxes", "桌子被箱子压着"],
          [
            ["There were no chairs in the city", "城里没有椅子"],
            ["Kevin likes eating on the floor", "凯文喜欢坐在地上吃饭"],
          ],
          ['"We ate it on the floor, because the table was still under the boxes."', "我们坐在地上吃，因为桌子还被一堆箱子压着。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-first-snow",
      title: ["The First Snow", "第一场雪"],
      body: `On Friday night, I looked out of my window before bed. It was raining, and it was very cold. When I woke up on Saturday morning, everything was quiet. I opened the curtains and shouted, "Snow!"

The whole world was white. The cars, the trees and the roofs were all covered. It was the first snow of the winter, and it was Saturday, so there was no school.

I ate my breakfast very fast. Then I put on two pairs of socks, my warmest coat, a hat and gloves, and ran outside with my little sister. Many children from our building were already there.

First, we made a snow person. We rolled three big balls of snow, one for the body, one for the middle and a small one for the head. My sister found two black stones for the eyes, and I took a carrot from the kitchen for the nose.

Then the boys from the fourth floor started to throw snow at us. Soon there was a big snow fight. Everyone was laughing and shouting. Even some parents joined in!

After two hours, my hands and feet were very cold. We went home, and Mom made us hot chocolate. We sat by the window and watched the snow fall again.`,
      glossed: ["curtains"],
      questions: [
        [
          ["Why was there no school?", "为什么不用上学？"],
          ["It was Saturday", "那天是星期六"],
          [
            ["The snow closed the school", "大雪让学校停课"],
            ["The teacher was ill", "老师生病了"],
          ],
          [
            '"It was the first snow of the winter, and it was Saturday, so there was no school."',
            "那是冬天的第一场雪，又是星期六，所以不用上学。",
          ],
        ],
        [
          ["What did they use for the eyes of the snow person?", "他们用什么做雪人的眼睛？"],
          ["Two black stones", "两块黑石头"],
          [
            ["A carrot", "一根胡萝卜"],
            ["An old hat", "一顶旧帽子"],
          ],
          ['"My sister found two black stones for the eyes."', "妹妹找到两块黑石头做眼睛。"],
        ],
        [
          ["What did they do when they went home?", "他们回家后做了什么？"],
          ["Drank hot chocolate and watched the snow", "喝热巧克力，看雪"],
          [
            ["Went to bed", "上床睡觉"],
            ["Did their homework", "写作业"],
          ],
          [
            '"Mom made us hot chocolate. We sat by the window and watched the snow fall again."',
            "妈妈给我们做了热巧克力，我们坐在窗边看雪又下了起来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-music-in-the-park",
      title: ["Music in the Park", "公园里的音乐会"],
      body: `Every summer, our city has free concerts in the big park on Saturday evenings. Last weekend, my family went for the first time.

We arrived at six o'clock, an hour before the music started, but the grass in front of the stage was already full of people. Families were sitting on mats and eating picnics. We found a place near a big tree and put down our mat.

My mother had made sandwiches, and my dad bought cold drinks from a small shop. While we waited, my little brother made friends with a boy from the next family. They shared their crisps and played with a ball.

At seven, the music began. First, there was a band of young students from the music school. They played famous songs from films, and everyone sang along. Then an orchestra came on stage. I had never heard an orchestra in real life before. There were violins, big drums and a piano. The music was so beautiful that people stopped talking.

When the sun went down, the lights on the stage came on. The last song was a fast dance song, and many people stood up and danced on the grass, even my parents!

We got home at ten. My brother fell asleep in the car.`,
      glossed: ["mats", "mat", "crisps", "orchestra"],
      questions: [
        [
          ["What did the writer see when they arrived?", "作者到达时看到了什么？"],
          ["The grass in front of the stage was already full of people", "舞台前的草地上已经坐满了人"],
          [
            ["Nobody was there yet", "那里还没人"],
            ["The music had finished", "音乐已经结束了"],
          ],
          ['"The grass in front of the stage was already full of people."', "舞台前的草地上已经满是人了。"],
        ],
        [
          ["What did the band of students play?", "学生乐队演奏了什么？"],
          ["Famous songs from films", "电影里的著名歌曲"],
          [
            ["Very old Chinese music", "很古老的中国音乐"],
            ["Only piano music", "只有钢琴曲"],
          ],
          ['"They played famous songs from films, and everyone sang along."', "他们演奏电影里的著名歌曲，大家都跟着唱。"],
        ],
        [
          ["What happened during the last song?", "最后一首歌时发生了什么？"],
          ["Many people stood up and danced", "很多人站起来跳舞"],
          [
            ["Everyone went home", "大家都回家了"],
            ["The lights went off", "灯灭了"],
          ],
          [
            '"The last song was a fast dance song, and many people stood up and danced on the grass."',
            "最后一首是快节奏的舞曲，很多人站起来在草地上跳舞。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-visiting-sam-in-hospital",
      title: ["Visiting Sam in Hospital", "去医院看萨姆"],
      body: `Last Thursday, my best friend Sam had to go to hospital. He had a bad pain in his stomach, and the doctors said he needed a small operation. It went well, but he had to stay in hospital for five days.

On Saturday, my mother and I went to visit him. Before we left, I thought about what to bring. Flowers are nice, but Sam is not really a flower person. So I brought a comic book, a puzzle and a card from everyone in our class.

The hospital was big and very clean. We asked at the desk, and a nurse took us to his room. Sam was in bed, and he looked pale and tired. But when he saw us, he smiled.

"It is so boring here," he said. "I cannot run, I cannot play football and the food is terrible!" I laughed and gave him the card. He read every message, and some of them made him laugh so much that his stomach hurt.

We did the puzzle together for an hour. Then the nurse said that Sam needed to rest.

On Tuesday, Sam came back to school. The first thing he did was give me back my comic book, with a note inside: "Thanks for coming."`,
      names: ["Sam"],
      glossed: ["operation", "comic", "puzzle", "pale"],
      questions: [
        [
          ["Why did Sam have to stay in hospital?", "萨姆为什么必须住院？"],
          ["He had a small operation", "他做了个小手术"],
          [
            ["He broke his leg playing football", "他踢足球摔断了腿"],
            ["He had a bad cold", "他得了重感冒"],
          ],
          ['"The doctors said he needed a small operation."', "医生说他需要做个小手术。"],
        ],
        [
          ["Why did the writer not bring flowers?", "作者为什么没带花？"],
          ["Sam is not really a flower person", "萨姆不太喜欢花"],
          [
            ["The hospital did not allow flowers", "医院不让带花"],
            ["Flowers were too expensive", "花太贵了"],
          ],
          ['"Flowers are nice, but Sam is not really a flower person."', "花很好，可萨姆不是喜欢花的人。"],
        ],
        [
          ["Why did Sam laugh so much that his stomach hurt?", "萨姆为什么笑得肚子都疼了？"],
          ["Some messages on the card were very funny", "卡片上的一些留言很好笑"],
          [
            ["The food was terrible", "饭菜太难吃"],
            ["The nurse told a joke", "护士讲了个笑话"],
          ],
          [
            '"He read every message, and some of them made him laugh so much that his stomach hurt."',
            "他读了每一条留言，有些让他笑得肚子都疼了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-bike-ride-by-the-river",
      title: ["A Bike Ride by the River", "沿河骑车"],
      body: `Last Sunday, my dad and I went for a long bike ride along the river. There is a new bike path there, and it goes for thirty kilometers out of the city.

We left home at nine o'clock with water, sandwiches and some apples in our bags. The weather was perfect: sunny but not too hot. At first, the path went past tall towers and busy bridges. Then the city got smaller behind us, and we rode past fields, small villages and old boats.

After about twenty kilometers, we stopped under a tree to eat our lunch. Then, when we wanted to leave, I saw that my back wheel was flat.

I was worried. We were far from home, and there was no bike shop nearby. But my dad smiled and took a small bag from under his seat. Inside, there were tools and a new tube for the wheel. "Always be ready," he said. He showed me how to take off the wheel, change the tube and put it back on. My hands got very dirty.

We rode home slowly in the late afternoon. My legs were very tired, but I was proud. Now I know how to fix a flat wheel, and I always carry a tube too.`,
      glossed: ["tube", "nearby"],
      questions: [
        [
          ["How long is the new bike path?", "新自行车道有多长？"],
          ["Thirty kilometers", "三十公里"],
          [
            ["Three kilometers", "三公里"],
            ["Twenty kilometers", "二十公里"],
          ],
          [
            '"There is a new bike path there, and it goes for thirty kilometers out of the city."',
            "那里有一条新的自行车道，一直延伸到城外三十公里。",
          ],
        ],
        [
          ["What problem did they have after lunch?", "午饭后他们遇到了什么问题？"],
          ["The back wheel was flat", "后轮瘪了"],
          [
            ["They lost their way", "他们迷路了"],
            ["It started to rain", "开始下雨了"],
          ],
          ['"Then, when we wanted to leave, I saw that my back wheel was flat."', "然后，我们要走的时候，我发现后轮瘪了。"],
        ],
        [
          ["What did the writer learn?", "作者学会了什么？"],
          ["How to fix a flat wheel", "怎样修瘪了的车轮"],
          [
            ["How to catch fish", "怎样钓鱼"],
            ["How to make sandwiches", "怎样做三明治"],
          ],
          ['"Now I know how to fix a flat wheel, and I always carry a tube too."', "现在我会修瘪了的车轮了，而且我也总带着一条内胎。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-our-little-film",
      title: ["Our Little Film", "我们的小电影"],
      body: `Our English teacher gave us a fun project: make a short film in English, five minutes long. So last weekend, my friends Ella, Kai and I met at my house to make it.

On Saturday morning, we wrote the story. It was about a girl who finds a magic pen. Everything she draws with it becomes real. Ella wanted to be the girl, Kai wanted to hold the camera, and I was the director. That means I told everyone what to do.

We used my phone as the camera. We filmed in my bedroom, in the kitchen and in the park. It was much harder than we thought. Kai laughed in the middle of many scenes, so we had to start again. Once, my mother walked into the kitchen while we were filming and asked, "Who wants noodles?"

On Sunday, we put the film together on my computer. We chose the best parts, added music and wrote the words at the bottom of the screen. It took six hours.

On Monday, we showed our film to the class. Everyone laughed at the right moments, and even the teacher clapped. We kept the part with my mother at the end, and it was the funniest part of all!`,
      names: ["Ella", "Kai"],
      glossed: ["project", "director", "filmed", "filming", "scenes", "scene", "moments", "clapped"],
      questions: [
        [
          ["What was the film about?", "电影讲的是什么？"],
          ["A girl who finds a magic pen", "一个找到魔法笔的女孩"],
          [
            ["A dog in the park", "公园里的一只狗"],
            ["A family that makes noodles", "做面条的一家人"],
          ],
          ['"It was about a girl who finds a magic pen."', "讲的是一个女孩找到一支魔法笔的故事。"],
        ],
        [
          ["Why did they have to start again many times?", "他们为什么要重拍很多次？"],
          ["Kai laughed in the middle of many scenes", "凯在很多场景中间笑场"],
          [
            ["The phone stopped working", "手机坏了"],
            ["It started to rain", "下雨了"],
          ],
          ['"Kai laughed in the middle of many scenes, so we had to start again."', "凯在很多场景中间笑场，所以我们只好重来。"],
        ],
        [
          ["What was the funniest part of the film?", "电影最好笑的部分是什么？"],
          ["The part with the mother at the end", "结尾妈妈出现的那段"],
          [
            ["The part with the magic pen", "魔法笔那段"],
            ["The music at the start", "开头的音乐"],
          ],
          [
            '"We kept the part with my mother at the end, and it was the funniest part of all!"',
            "我们把妈妈那段放在结尾，那是最好笑的部分！",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-day-with-the-dogs",
      title: ["A Day with the Dogs", "和狗狗们的一天"],
      body: `I have always wanted a dog, but we live in a small apartment, so my parents say no. Last Saturday, my aunt had an idea. She is a volunteer at an animal home on the edge of the city, and she took me with her.

The animal home looks after dogs and cats that have no owners. Some were found on the streets. Some were left there by families who could not keep them any more. There are about eighty dogs, and they all need food, water, walks and love.

First, we cleaned the rooms where the dogs sleep. It was hard, dirty work, but nobody complained. Then we gave the dogs their food.

In the afternoon, I took a dog called Bean for a walk. Bean is old, with one bad leg and gray hair around his nose. He walked slowly, but he was so happy to be outside. When we sat down on the grass, he put his head on my knee.

Before we left, a young couple came to meet the dogs. They chose a small brown puppy and took her home. Everyone at the animal home cheered.

I want to go back every Saturday. And I hope that one day, someone will take Bean home too.`,
      names: ["Bean"],
      glossed: ["volunteer", "edge", "complained", "knee", "couple"],
      questions: [
        [
          ["Why can the writer not have a dog?", "作者为什么不能养狗？"],
          ["They live in a small apartment", "他们住在小公寓里"],
          [
            ["The writer is afraid of dogs", "作者怕狗"],
            ["Dogs are too expensive", "狗太贵了"],
          ],
          ['"We live in a small apartment, so my parents say no."', "我们住在小公寓里，所以父母不同意。"],
        ],
        [
          ["What is Bean like?", "宾是什么样的狗？"],
          ["Old, with one bad leg and gray hair around his nose", "年老，一条腿不好，鼻子周围毛发灰白"],
          [
            ["Young and very fast", "年轻，跑得很快"],
            ["Small and brown", "小小的，棕色的"],
          ],
          ['"Bean is old, with one bad leg and gray hair around his nose."', "宾很老了，一条腿不好，鼻子周围的毛是灰的。"],
        ],
        [
          ["Why did everyone cheer before the writer left?", "作者离开前大家为什么欢呼？"],
          ["A young couple took a puppy home", "一对年轻夫妇把一只小狗带回了家"],
          [
            ["Bean ate all his food", "宾吃完了所有食物"],
            ["The rooms were clean", "房间打扫干净了"],
          ],
          [
            '"They chose a small brown puppy and took her home. Everyone at the animal home cheered."',
            "他们选了一只棕色小狗带回家，动物之家的每个人都欢呼起来。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-family-photo",
      title: ["The Family Photo", "全家福"],
      body: `Last Sunday was the eightieth birthday of my grandmother. The whole family came together for a big lunch at a restaurant.

It was not easy. My uncle flew from Shenzhen with his wife and twin boys. My aunt drove for five hours from the countryside. My cousin Lily came back from her university in Wuhan. In total, there were twenty-three people. The last time we were all together was six years ago.

The restaurant gave us a big round table in a private room. There was so much food: fish, duck, dumplings, vegetables and a huge bowl of long noodles. In China, people eat long noodles on birthdays as a wish for a long life.

After lunch, everyone sang "Happy Birthday" and Grandma blew out the candles on her cake. Then my father said, "We need a family photo!"

That was the hardest part of the day. The twins would not stand still. My uncle had his eyes closed in three photos. Grandpa kept talking to the waiter. The waiter took more than twenty photos before we got one where everyone was looking at the camera and smiling.

Now the photo is on the wall in the living room of my grandparents. Grandma says it is the best present she got.`,
      names: ["Shenzhen", "Lily", "Wuhan"],
      glossed: ["eightieth", "twin", "twins", "countryside", "total", "private"],
      questions: [
        [
          ["How many people came to the lunch?", "来吃午饭的有多少人？"],
          ["Twenty-three", "二十三个"],
          [
            ["Eight", "八个"],
            ["Six", "六个"],
          ],
          ['"In total, there were twenty-three people."', "一共有二十三个人。"],
        ],
        [
          ["Why do people in China eat long noodles on birthdays?", "中国人为什么过生日吃长面条？"],
          ["As a wish for a long life", "寓意长寿"],
          [
            ["Because they are cheap", "因为便宜"],
            ["Because children like them", "因为孩子们喜欢"],
          ],
          ['"In China, people eat long noodles on birthdays as a wish for a long life."', "在中国，人们过生日吃长面条，寓意长寿。"],
        ],
        [
          ["Why was taking the photo hard?", "为什么拍照很难？"],
          ["People moved, closed their eyes or talked", "有人乱动、闭眼或说话"],
          [
            ["The camera was broken", "相机坏了"],
            ["The room was too dark", "房间太暗"],
          ],
          ['"The twins would not stand still. My uncle had his eyes closed in three photos."', "双胞胎站不住，叔叔有三张照片闭着眼。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-trip-to-the-aquarium",
      title: ["A Trip to the Aquarium", "去水族馆"],
      body: `Last Saturday my class went to the aquarium in the city. We went by bus, and the trip took about an hour. Everyone was excited, because most of us had never been there before.

First we walked through a long glass tunnel. The water was all around us and above our heads. Big fish swam slowly over us, and a shark came so close that my friend Mia screamed. Our guide laughed and said, "Don't worry. That shark is very calm. It only eats fish."

Next we saw the jellyfish. They were in a dark room with blue lights. They moved up and down like soft umbrellas. Our guide told us that jellyfish have no brain and no heart, but they have lived in the sea for millions of years.

After lunch we watched the penguins. It was feeding time, and a young woman threw small fish into the water. The penguins dived and swam very fast to catch them.

The last room had a touch pool. We could put our hands in the water and touch a starfish. It felt hard and rough.

On the bus home, I was very tired, but I was happy. I want to go again with my family.`,
      names: ["Mia"],
      glossed: ["aquarium", "tunnel", "jellyfish", "umbrellas", "penguins", "dived", "starfish", "rough", "calm", "screamed"],
      questions: [
        [
          ["How did the class go to the aquarium?", "全班怎么去的水族馆？"],
          ["By bus", "坐公共汽车"],
          [
            ["By train", "坐火车"],
            ["On foot", "走路"],
          ],
          ['"We went by bus, and the trip took about an hour."', "我们坐公共汽车去，路上大约一个小时。"],
        ],
        [
          ["What do jellyfish NOT have?", "水母没有什么？"],
          ["A brain and a heart", "大脑和心脏"],
          [
            ["Lights", "灯"],
            ["Food", "食物"],
          ],
          ['"Our guide told us that jellyfish have no brain and no heart."', "导游告诉我们，水母没有大脑，也没有心脏。"],
        ],
        [
          ["How did the starfish feel?", "海星摸起来什么感觉？"],
          ["Hard and rough", "又硬又粗糙"],
          [
            ["Soft and wet", "又软又湿"],
            ["Hot", "很热"],
          ],
          ['"It felt hard and rough."', "它摸起来又硬又粗糙。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-my-first-sleepover",
      title: ["My First Sleepover", "第一次在朋友家过夜"],
      body: `Last Friday I went to my first sleepover. My friend Ella invited four girls from our class to stay the night at her house.

I was a bit nervous. I had never slept away from home without my family. My mother packed my bag with pajamas, a toothbrush and my old pillow. "Call me if you want to come home," she said.

When I arrived, the other girls were already there. Her mother had made spaghetti for dinner, and we ate it in the garden. After dinner, we made a tent in the living room with blankets and chairs. We took our pillows inside and told stories with a torch.

Then we watched a funny film and ate a big bowl of popcorn. We laughed so much that my stomach hurt.

At eleven o'clock, her father came in and said, "Lights out, girls!" We tried to be quiet, but we kept talking and laughing. I think we fell asleep at about one o'clock.

In the morning, we were all very tired. Her mother made pancakes with honey, and we felt better.

When my mother came, she asked, "Did you call me?" I smiled and said, "No. I forgot!" Now I want to have a sleepover at my house.`,
      names: ["Ella"],
      glossed: [
        "sleepover",
        "invited",
        "nervous",
        "pajamas",
        "toothbrush",
        "pillow",
        "pillows",
        "spaghetti",
        "blankets",
        "torch",
        "popcorn",
        "stomach",
        "pancakes",
      ],
      questions: [
        [
          ["Why was the writer nervous?", "作者为什么紧张？"],
          ["She had never slept away from home without her family", "她从没离开家人在外面过夜"],
          [
            ["She did not like Ella", "她不喜欢艾拉"],
            ["She was ill", "她病了"],
          ],
          ['"I had never slept away from home without my family."', "我从来没有离开家人在外面过夜。"],
        ],
        [
          ["What did the girls make in the living room?", "女孩们在客厅里做了什么？"],
          ["A tent with blankets and chairs", "用毯子和椅子搭了个帐篷"],
          [
            ["A cake", "一个蛋糕"],
            ["A big painting", "一幅大画"],
          ],
          ['"After dinner, we made a tent in the living room with blankets and chairs."', "晚饭后，我们在客厅里用毯子和椅子搭了个帐篷。"],
        ],
        [
          ["Did the writer call her mother?", "作者给妈妈打电话了吗？"],
          ["No, she forgot", "没有，她忘了"],
          [
            ["Yes, at eleven o'clock", "打了，在十一点"],
            ["Yes, in the morning", "打了，在早上"],
          ],
          ['I smiled and said, "No. I forgot!"', "我笑着说：“没有，我忘了！”"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-sixty-minutes-to-get-out",
      title: ["Sixty Minutes to Get Out", "六十分钟逃出去"],
      body: `On Saturday, my brother had his sixteenth birthday. For his party, my parents took five of us to an escape room in the city center.

An escape room is a game. A team goes into a room, and the door is locked behind them. To get out, you must find clues and solve puzzles. You only have sixty minutes.

Our room looked like the office of an old scientist. There were books, bottles, maps and a big clock on the wall. A man said, "Good luck," and closed the door.

At first, we ran around and touched everything. Nobody listened. After ten minutes, we had found nothing. Then my father said, "Stop. Let's work together. Everyone take one part of the room."

That worked much better. My cousin found a number under a chair. I noticed that the clock on the wall showed the wrong time. My brother put the two ideas together, and a small box opened. Inside was a key.

But the key was only the start. There was a map, a secret drawer and a code in a book. We were still working when the man said, "Five minutes left!"

We opened the last door with just forty seconds to go. Everyone cheered. It was the best birthday party ever.`,
      glossed: ["escape", "locked", "clues", "solve", "puzzles", "scientist", "noticed", "drawer", "code"],
      questions: [
        [
          ["How long did the team have to get out?", "团队有多长时间出去？"],
          ["Sixty minutes", "六十分钟"],
          [
            ["Ten minutes", "十分钟"],
            ["Forty seconds", "四十秒"],
          ],
          ['"You only have sixty minutes."', "你只有六十分钟。"],
        ],
        [
          ["What did the father say after ten minutes?", "十分钟后爸爸说了什么？"],
          ["They should work together", "大家应该合作"],
          [
            ["They should go home", "他们应该回家"],
            ["They should eat cake", "他们应该吃蛋糕"],
          ],
          ['"Let\'s work together. Everyone take one part of the room."', "“我们一起来，每人负责房间的一部分。”"],
        ],
        [
          ["What was wrong with the clock?", "钟有什么问题？"],
          ["It showed the wrong time", "显示的时间不对"],
          [
            ["It was broken into pieces", "碎成了几块"],
            ["It made a loud noise", "发出很大的声音"],
          ],
          ['"I noticed that the clock on the wall showed the wrong time."', "我注意到墙上的钟显示的时间不对。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-new-color-for-my-room",
      title: ["A New Color for My Room", "给房间换个颜色"],
      body: `My bedroom walls were pink. I chose that color when I was six, but now I am twelve, and I did not like it any more. Last weekend, my parents finally said yes. We could paint my room.

On Saturday morning, we went to a big shop and looked at hundreds of colors. I wanted dark blue. My mother thought it was too dark. In the end, we chose a light blue, like the sky in summer.

First, we moved everything out of the room. We put my bed and my desk in the living room. Then we covered the floor with old newspapers and put tape around the windows and the door.

My father stood on a ladder and painted the top of the walls. I used a roller for the middle, and my mother used a small brush for the corners. The first coat looked terrible, because we could still see the pink under it. We had to wait four hours and paint a second coat.

By Sunday afternoon, it was finished. We moved everything back in. I also put some photos and a map of the world on the wall.

My arms hurt for two days, but I love my new room. It feels bigger and brighter, and it feels like mine.`,
      glossed: ["pink", "finally", "tape", "ladder", "roller", "brush", "coat", "terrible"],
      questions: [
        [
          ["Why did the writer want to paint the room?", "作者为什么想粉刷房间？"],
          ["She did not like pink any more", "她不再喜欢粉色了"],
          [
            ["The walls were dirty", "墙脏了"],
            ["She moved to a new house", "她搬家了"],
          ],
          [
            '"I chose that color when I was six, but now I am twelve, and I did not like it any more."',
            "我六岁时选了这个颜色，但现在我十二岁了，不再喜欢它。",
          ],
        ],
        [
          ["Which color did they choose?", "他们选了什么颜色？"],
          ["A light blue", "浅蓝色"],
          [
            ["Dark blue", "深蓝色"],
            ["Green", "绿色"],
          ],
          ['"In the end, we chose a light blue, like the sky in summer."', "最后，我们选了像夏天天空一样的浅蓝色。"],
        ],
        [
          ["Why did they paint a second coat?", "他们为什么刷第二遍？"],
          ["They could still see the pink", "还能看见粉色"],
          [
            ["The paint was wet", "油漆还没干"],
            ["They wanted dark blue", "他们想要深蓝色"],
          ],
          ['"The first coat looked terrible, because we could still see the pink under it."', "第一遍看起来很糟，因为还能看到下面的粉色。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-board-game-afternoon",
      title: ["The Board Game Afternoon", "桌游下午"],
      body: `Last Sunday it rained all day. We could not go to the park, and my little sister was bored. Then my grandfather opened a cupboard and took out an old box of board games.

"When I was young, we had no phones and no computers," he said. "We played these games for hours."

First we played a game with dice and a long road full of snakes and ladders. You throw the dice and move your piece. If you land on a ladder, you go up. If you land on a snake, you slide down. My sister won twice, because she was very lucky.

Next, Grandpa taught us a card game. You need to remember which cards the other players have. Grandpa was very good at it, and he won every time. He laughed and said, "Practice, practice!"

After a cup of hot chocolate, we played a game about buying streets and houses with paper money. It took two hours. My father bought all the expensive streets, and in the end everyone else had no money left. My sister was angry, then she started to laugh.

When the rain stopped, nobody wanted to go out. We were having too much fun. Now we have a game afternoon every Sunday, rain or sun.`,
      names: ["Grandpa"],
      glossed: ["bored", "cupboard", "dice", "ladders", "ladder", "piece", "slide", "lucky"],
      questions: [
        [
          ["Why could they not go to the park?", "他们为什么不能去公园？"],
          ["It rained all day", "下了一整天雨"],
          [
            ["The park was closed", "公园关门了"],
            ["Grandpa was ill", "爷爷病了"],
          ],
          ['"Last Sunday it rained all day."', "上周日下了一整天雨。"],
        ],
        [
          ["Who won the card game every time?", "谁每次都赢了纸牌游戏？"],
          ["Grandpa", "爷爷"],
          [
            ["The little sister", "小妹妹"],
            ["The father", "爸爸"],
          ],
          ['"Grandpa was very good at it, and he won every time."', "爷爷很擅长，每次都赢。"],
        ],
        [
          ["What do they do every Sunday now?", "现在他们每个星期天做什么？"],
          ["They have a game afternoon", "过一个游戏下午"],
          [
            ["They go to the park", "去公园"],
            ["They watch films", "看电影"],
          ],
          ['"Now we have a game afternoon every Sunday, rain or sun."', "现在不管下雨还是晴天，我们每个星期天下午都玩游戏。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-water-park",
      title: ["The Hottest Day at the Water Park", "最热的一天去水上乐园"],
      body: `Last Saturday was the hottest day of the year. It was thirty-seven degrees by ten o'clock in the morning. So my uncle took me and my two cousins to the new water park outside the city.

We got there early, but there was already a long line at the gate. Inside, there were pools, fountains and more than twenty slides. Some were small and slow, for young children. Others were very tall and very fast.

First we went to the wave pool. Every ten minutes, we heard a loud bell, and big waves came. We jumped over them and laughed.

Then my older cousin wanted to go on the tallest slide. It was called "The Drop". You stand in a small room, the floor opens, and you fall straight down. I was scared, but I did not want to say no. When the floor opened, I screamed all the way down. At the bottom, I wanted to go again.

At lunch, we ate noodles under a big umbrella. My uncle made us put on more sun cream, because the sun was very strong.

In the afternoon, we floated slowly around the lazy river on big rubber rings. It was the perfect end to a hot day.`,
      glossed: [
        "degrees",
        "gate",
        "fountains",
        "slides",
        "slide",
        "wave",
        "waves",
        "bell",
        "straight",
        "screamed",
        "umbrella",
        "cream",
        "floated",
        "lazy",
        "rubber",
        "rings",
      ],
      questions: [
        [
          ["How hot was it by ten o'clock?", "十点时有多热？"],
          ["Thirty-seven degrees", "三十七度"],
          [
            ["Twenty degrees", "二十度"],
            ["Ten degrees", "十度"],
          ],
          ['"It was thirty-seven degrees by ten o\'clock in the morning."', "早上十点就有三十七度了。"],
        ],
        [
          ["What happened every ten minutes in the wave pool?", "造浪池里每十分钟发生什么？"],
          ["They heard a bell, and big waves came", "铃声响起，大浪涌来"],
          [
            ["The pool closed", "泳池关闭"],
            ["The water got cold", "水变冷了"],
          ],
          ['"Every ten minutes, we heard a loud bell, and big waves came."', "每十分钟，响亮的铃声响起，大浪就来了。"],
        ],
        [
          ["Why did the uncle make them put on more sun cream?", "叔叔为什么让他们多涂防晒霜？"],
          ["The sun was very strong", "太阳很强"],
          [
            ["The water was dirty", "水很脏"],
            ["It was raining", "在下雨"],
          ],
          ['"My uncle made us put on more sun cream, because the sun was very strong."', "叔叔让我们多涂防晒霜，因为太阳很强。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-my-first-bowl",
      title: ["My First Bowl", "我做的第一个碗"],
      body: `Last Saturday, my mother and I took a pottery class.

The class was in a small studio near the river. There were six students and one teacher, an old man with clay on his hands and his shirt. He showed us a wheel that turned fast in a circle.

"Today you will make a bowl," he said. "Be patient. The clay will tell you what it wants."

First, he threw a ball of wet clay into the middle of the wheel. Then he put his hands around it, and the wheel started to turn. In two minutes, he had a beautiful bowl.

It was not easy at all. When I tried, my clay moved to one side and fell over. The second time, I pushed too hard and made a hole. My mother laughed, but then her bowl fell down too.

The teacher came and put his hands over mine. "Slowly," he said. "Keep your hands still and let the wheel do the work." At last, I made a small bowl. It was not perfectly round, but it was mine.

The teacher kept our bowls. He will bake them in a very hot oven. Next week, we can paint them. I will use mine for my breakfast.`,
      glossed: ["pottery", "studio", "clay", "wheel", "circle", "patient", "perfectly", "bake", "oven"],
      questions: [
        [
          ["What did the class make?", "课上做了什么？"],
          ["A bowl", "一个碗"],
          [
            ["A cup", "一个杯子"],
            ["A plate", "一个盘子"],
          ],
          ['"Today you will make a bowl," he said.', "他说：“今天你们要做一个碗。”"],
        ],
        [
          ["What happened the second time the writer tried?", "作者第二次尝试时发生了什么？"],
          ["She pushed too hard and made a hole", "用力太大，弄出一个洞"],
          [
            ["She made a perfect bowl", "做出了完美的碗"],
            ["The wheel broke", "转盘坏了"],
          ],
          ['"The second time, I pushed too hard and made a hole."', "第二次，我用力太大，弄出了一个洞。"],
        ],
        [
          ["What will they do next week?", "下周他们要做什么？"],
          ["Paint their bowls", "给碗上色"],
          [
            ["Make a bigger bowl", "做个更大的碗"],
            ["Sell the bowls", "卖碗"],
          ],
          ['"Next week, we can paint them."', "下周我们可以给它们上色。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-day-in-the-past",
      title: ["A Day in the Past", "回到过去的一天"],
      body: `I did not want to go to the history museum last Sunday. I thought museums were boring. But my history teacher gave us homework: find one thing in the museum and write about it. So my father took me.

The museum was in an old building in the center of the city. Inside, it was cool and quiet. The first rooms had stone tools that were thousands of years old. Next there were old coins, swords and pots. I was still bored.

Then we went into a room about life one hundred years ago. There was a real kitchen from that time, with a black stove and no fridge. There was a classroom with small wooden desks and a blackboard. A woman in old clothes was the "teacher". She asked us to write with a pen that we put in ink. It was very hard, and my page was full of black spots. Everyone laughed.

In the last room, I found my thing for the homework. It was a small toy horse made of wood. A girl played with it more than two hundred years ago. It was broken, but someone had fixed it with string. I wondered who she was.

When we left, I asked my father, "Can we come back next month?"`,
      glossed: [
        "history",
        "museum",
        "museums",
        "boring",
        "homework",
        "tools",
        "coins",
        "swords",
        "bored",
        "stove",
        "fridge",
        "wooden",
        "blackboard",
        "ink",
        "spots",
        "string",
        "wondered",
      ],
      questions: [
        [
          ["Why did the writer go to the museum?", "作者为什么去博物馆？"],
          ["For homework", "为了做作业"],
          [
            ["For a birthday", "为了过生日"],
            ["To meet a friend", "为了见朋友"],
          ],
          [
            '"But my history teacher gave us homework: find one thing in the museum and write about it."',
            "但历史老师给我们留了作业：在博物馆里找一件东西，然后写一写。",
          ],
        ],
        [
          ['What did the "teacher" ask them to do?', "“老师”让他们做什么？"],
          ["Write with a pen that they put in ink", "用蘸墨水的笔写字"],
          [
            ["Draw a horse", "画一匹马"],
            ["Read a book", "读一本书"],
          ],
          ['"She asked us to write with a pen that we put in ink."', "她让我们用蘸墨水的笔写字。"],
        ],
        [
          ["What thing did the writer choose for the homework?", "作者为作业选了什么东西？"],
          ["A small toy horse made of wood", "一匹木头做的小玩具马"],
          [
            ["A stone tool", "一件石器"],
            ["An old coin", "一枚古钱币"],
          ],
          ['"It was a small toy horse made of wood."', "那是一匹木头做的小玩具马。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-roller-coaster",
      title: ["The Roller Coaster", "过山车"],
      body: `Last Sunday, my best friend Tom had his birthday party at an amusement park. We got there when it opened at nine o'clock.

The park was huge. There were rides for small children, a big wheel, bumper cars and a lake with boats. But everyone was talking about one ride: the Dragon, the biggest roller coaster in the country.

I was afraid of it. I had never been on a big roller coaster. So we started with the bumper cars. We crashed into each other and laughed so much.

After lunch, Tom said, "Now the Dragon!" We waited in line for forty minutes. My hands were wet, and my heart was beating fast. I almost walked away.

Then we sat down, and a bar came down over our legs. The train went slowly up, up, up. At the top, it stopped for one second. I could see the ground very far below. Then we fell. I screamed and closed my eyes. We went round and round, upside down twice. It was over in two minutes.

When we got off, my legs were shaking. But I was smiling. "Again?" Tom asked. "Again!" I said.`,
      names: ["Tom", "Dragon"],
      glossed: [
        "roller",
        "coaster",
        "amusement",
        "rides",
        "ride",
        "wheel",
        "bumper",
        "crashed",
        "beating",
        "bar",
        "screamed",
        "upside",
        "shaking",
      ],
      questions: [
        [
          ["What was the Dragon?", "“巨龙”是什么？"],
          ["The biggest roller coaster in the country", "全国最大的过山车"],
          [
            ["A big wheel", "一个摩天轮"],
            ["A boat on the lake", "湖上的一条船"],
          ],
          [
            '"But everyone was talking about one ride: the Dragon, the biggest roller coaster in the country."',
            "但大家都在谈论一个项目：“巨龙”，全国最大的过山车。",
          ],
        ],
        [
          ["How long did they wait in line?", "他们排了多久的队？"],
          ["Forty minutes", "四十分钟"],
          [
            ["Two minutes", "两分钟"],
            ["Four hours", "四个小时"],
          ],
          ['"We waited in line for forty minutes."', "我们排了四十分钟的队。"],
        ],
        [
          ["How did the writer feel after the ride?", "坐完后作者感觉怎样？"],
          ["His legs were shaking, but he was smiling", "腿在发抖，但他在笑"],
          [
            ["He was angry", "他很生气"],
            ["He was ill", "他不舒服"],
          ],
          ['"When we got off, my legs were shaking. But I was smiling."', "下来时，我的腿在发抖，但我在笑。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-cooking-class",
      title: ["A Cooking Class", "一堂烹饪课"],
      body: `Last Saturday, my aunt took me to a cooking class for children. It was in a big kitchen at the top of a shopping center. There were eight children and one teacher, a chef called Marco. He came from Italy.

"Today we are going to make pasta," Marco said. "Not from a packet. From flour and eggs!" We all washed our hands and put on white aprons and hats.

First, we made a small mountain of flour on the table. Then we made a hole in the top and broke two eggs into it. We mixed the eggs and flour with our fingers. It was very messy! My hands were yellow and sticky. Marco laughed and showed us how to push the dough with our hands for ten minutes until it was smooth.

Next, we used a machine to roll the dough very thin. Then we cut it into long strips. While the pasta was drying, Marco made a simple tomato sauce with garlic and fresh basil.

At the end, we cooked our pasta in hot water for only three minutes. Then we all sat at a long table and ate together. It was the best pasta I have ever eaten, because I made it myself. Next month, I want to learn to make pizza.`,
      names: ["Marco", "Italy"],
      glossed: ["chef", "pasta", "packet", "flour", "aprons", "messy", "sticky", "dough", "roll", "strips", "sauce", "garlic", "basil"],
      questions: [
        [
          ["What did the children make the pasta from?", "孩子们用什么做意大利面？"],
          ["Flour and eggs", "面粉和鸡蛋"],
          [
            ["Rice and milk", "米和牛奶"],
            ["A packet from the shop", "商店买的一包面"],
          ],
          ['"Not from a packet. From flour and eggs!"', "不是用袋装的，是用面粉和鸡蛋！"],
        ],
        [
          ["How long did they cook the pasta?", "他们煮了多久意大利面？"],
          ["Only three minutes", "只有三分钟"],
          [
            ["Ten minutes", "十分钟"],
            ["One hour", "一个小时"],
          ],
          ['"We cooked our pasta in hot water for only three minutes."', "我们把意大利面在热水里只煮了三分钟。"],
        ],
        [
          ["Why was it the best pasta the writer had eaten?", "为什么这是作者吃过最好吃的意大利面？"],
          ["Because the writer made it", "因为是作者自己做的"],
          [
            ["Because it was free", "因为是免费的"],
            ["Because it was very spicy", "因为很辣"],
          ],
          ['"It was the best pasta I have ever eaten, because I made it myself."', "这是我吃过最好吃的意大利面，因为是我自己做的。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-saturday-at-the-animal-shelter",
      title: ["A Saturday at the Animal Shelter", "在动物收容所的星期六"],
      body: `Last Saturday, my friend Nina and I helped at the animal shelter for the first time. The shelter looks after dogs and cats that have no home.

A woman called Kate met us at the door. "There is a lot of work," she said. "But the animals will love you."

First, we cleaned the dog rooms. We took out the old beds, washed the floor and put in clean blankets. It was not fun, and it smelled bad. But Kate said that a clean room keeps the animals healthy.

Next, we fed the cats. There were about thirty of them. Some ran to us at once. Others hid in the corner. A small black cat was very scared. Kate told us he was found in the rain two weeks ago. I sat on the floor and did not move. After ten minutes, he came and smelled my hand.

In the afternoon, we took two dogs for a walk in the park. One was an old dog called Max.

At four o'clock, a family came and took a young dog home. Everyone at the shelter was happy.

I want to go back next Saturday. I hope the black cat remembers me.`,
      names: ["Nina", "Kate", "Max"],
      glossed: ["shelter", "blankets", "smelled"],
      questions: [
        [
          ["What does the shelter do?", "收容所是做什么的？"],
          ["It looks after dogs and cats with no home", "照顾无家可归的猫狗"],
          [
            ["It sells pets", "卖宠物"],
            ["It is a hospital for people", "是给人看病的医院"],
          ],
          ['"The shelter looks after dogs and cats that have no home."', "收容所照顾无家可归的猫狗。"],
        ],
        [
          ["Why did the writer sit on the floor without moving?", "作者为什么坐在地上一动不动？"],
          ["The small black cat was very scared", "那只小黑猫很害怕"],
          [
            ["She was tired", "她累了"],
            ["The floor was clean", "地板很干净"],
          ],
          ['"A small black cat was very scared."', "一只小黑猫非常害怕。"],
        ],
        [
          ["What happened at four o'clock?", "四点钟发生了什么？"],
          ["A family took a young dog home", "一家人把一只小狗带回了家"],
          [
            ["The shelter closed", "收容所关门了"],
            ["The dogs ran away", "狗跑了"],
          ],
          ['"At four o\'clock, a family came and took a young dog home."', "四点钟，一家人来把一只小狗带回了家。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-night-at-the-museum",
      title: ["A Night at the Museum", "博物馆之夜"],
      body: `Last Friday, something very unusual happened. My class spent the night at the natural history museum! The museum has a special program for schools. Children can sleep there and explore the museum after it closes.

We arrived at seven in the evening with our sleeping bags. A guide called Anna met us. First, she gave each of us a torch. Then she turned off the big lights, and we walked through the dark rooms. The animals in the glass boxes looked almost real in the light of our torches.

Next, we did a dinosaur hunt. Anna gave us a list of questions, and we had to find the answers in the dinosaur room. How long were the teeth of the T. rex? Which dinosaur had a long neck and ate only plants? My team found all the answers first.

At ten o'clock, we put our sleeping bags on the floor in the big hall. Above us was the skeleton of a huge whale, twenty-five meters long. I lay on my back and looked up at it for a long time. It was hard to sleep, because everyone was talking and laughing.

In the morning, we had breakfast in the museum café. I was very tired, but it was one of the best nights of my life.`,
      names: ["Anna", "T", "rex"],
      glossed: ["unusual", "museum", "explore", "torch", "torches", "scary", "dinosaur", "skeleton", "whale", "café"],
      questions: [
        [
          ["What did Anna give each child first?", "安娜首先给每个孩子什么？"],
          ["A torch", "一个手电筒"],
          [
            ["A sleeping bag", "一个睡袋"],
            ["A book", "一本书"],
          ],
          ['"First, she gave each of us a torch."', "首先，她给我们每人一个手电筒。"],
        ],
        [
          ["What was above the children in the big hall?", "大厅里孩子们上方是什么？"],
          ["The skeleton of a huge whale", "一头巨大鲸鱼的骨架"],
          [
            ["A dinosaur", "一只恐龙"],
            ["A big light", "一盏大灯"],
          ],
          ['"Above us was the skeleton of a huge whale, twenty-five meters long."', "我们上方是一头二十五米长的巨鲸骨架。"],
        ],
        [
          ["Why was it hard to sleep?", "为什么难以入睡？"],
          ["Everyone was talking and laughing", "大家都在说笑"],
          [
            ["It was too cold", "太冷了"],
            ["The floor was wet", "地板是湿的"],
          ],
          ['"It was hard to sleep, because everyone was talking and laughing."', "很难入睡，因为大家都在说笑。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-my-first-big-match",
      title: ["My First Big Match", "我的第一场大比赛"],
      body: `For my twelfth birthday, my dad gave me a surprise: two tickets to see the football team of our city. Last Saturday, we went to the stadium together. I had only watched football on TV before.

We took the subway. The train was full of fans in blue shirts and scarves. Some were singing. An old man next to us said he had watched the team for fifty years.

The stadium was huge. More than forty thousand people were there. When the players came out, everyone stood up and shouted. The noise was so loud that I could feel it in my chest.

For the first half, nobody scored. Then, ten minutes into the second half, the other team scored a goal. The stadium went very quiet. My dad said, "Don't worry. There is still time."

He was right. With five minutes left, our best player ran past two defenders and kicked the ball into the top corner. Everyone jumped up. My dad hugged me, and the old man hugged us both. The game ended one to one.

On the way home, my voice was gone from shouting. My dad bought me a blue scarf at the gate. I wore it to school on Monday, and I told everyone about the match.`,
      glossed: ["twelfth", "stadium", "subway", "scarves", "scarf", "chest", "scored", "defenders", "hugged", "gate"],
      questions: [
        [
          ["What did the dad give the writer for his birthday?", "爸爸送了作者什么生日礼物？"],
          ["Two tickets to a football match", "两张足球赛门票"],
          [
            ["A football", "一个足球"],
            ["A new shirt", "一件新衬衫"],
          ],
          [
            '"For my twelfth birthday, my dad gave me a surprise: two tickets to see the football team of our city."',
            "我十二岁生日时，爸爸给了我一个惊喜：两张看我们城市足球队比赛的门票。",
          ],
        ],
        [
          ["How many people were at the stadium?", "体育场里有多少人？"],
          ["More than forty thousand", "四万多人"],
          [
            ["About fifty", "大约五十人"],
            ["About four hundred", "大约四百人"],
          ],
          ['"More than forty thousand people were there."', "那里有四万多人。"],
        ],
        [
          ["What was the final score?", "最后比分是多少？"],
          ["It ended one to one", "一比一"],
          [
            ["Our team won two to one", "我们队二比一赢了"],
            ["Nobody scored", "都没进球"],
          ],
          ['"The game ended one to one."', "比赛以一比一结束。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-escape-room",
      title: ["The Escape Room", "密室逃脱"],
      body: `For my birthday last Saturday, my parents took me and three friends to an escape room.

An escape room is a game. A team is locked in a room, and they have one hour to get out. To find the key, they must solve puzzles and find hidden clues.

Our room looked like an old library. A woman explained the rules and closed the door. A big clock on the wall started counting down: sixty minutes.

At first, we did not know what to do. We looked everywhere. Then Ben found a piece of paper inside a book. It had four numbers on it. We used them to open a small box on the desk. Inside the box, there was a map and a torch. "The map shows this room!" said Lucy. There was a red X near the fireplace.

We looked near the fireplace and found a loose stone. Behind it was the key! But it did not open the main door. It opened a cupboard. Inside, there was another puzzle with colors. We worked together, and with only three minutes left, we opened the main door.

We all shouted and jumped. We escaped with three minutes left! It was the best birthday ever. Next time, I want to try a harder room.`,
      names: ["Ben", "Lucy", "X"],
      glossed: ["escape", "escaped", "locked", "solve", "puzzles", "puzzle", "hidden", "clues", "torch", "fireplace", "loose", "cupboard"],
      questions: [
        [
          ["How long does a team have to get out?", "一个队有多长时间出去？"],
          ["One hour", "一个小时"],
          [
            ["Ten minutes", "十分钟"],
            ["All day", "一整天"],
          ],
          ['"A team is locked in a room, and they have one hour to get out."', "一个队被锁在房间里，有一个小时出去。"],
        ],
        [
          ["What did the key behind the stone open?", "石头后面的钥匙打开了什么？"],
          ["A cupboard", "一个柜子"],
          [
            ["The main door", "大门"],
            ["A book", "一本书"],
          ],
          ['"It opened a cupboard."', "它打开了一个柜子。"],
        ],
        [
          ["How much time was left when they got out?", "他们出来时还剩多少时间？"],
          ["Three minutes", "三分钟"],
          [
            ["Thirty minutes", "三十分钟"],
            ["No time", "没有时间了"],
          ],
          ['"We escaped with three minutes left!"', "我们还剩三分钟时逃了出来！"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-night-at-the-cinema",
      title: ["A Night at the Cinema", "电影院之夜"],
      body: `Last Friday evening, my aunt took my sister and me to the cinema. We do not go often, so it was a real treat.

We chose a film about a girl who sails around the world alone. We wore special glasses to watch it. My little sister put them on and laughed. "Everything looks strange!" she said.

Before the film, we bought a big box of popcorn and two drinks. The cinema was dark and cool, and the seats were soft and red. Before the film started, a message came on the screen: "Please turn off your phones." Everyone did.

The film was amazing. In one part, a huge wave came toward the boat. It looked so real that my sister screamed and grabbed my arm. Some people behind us laughed, but I think they were scared too.

The best part was the end. After many months at sea, the girl came home, and her family was waiting for her on the beach. I almost cried. My aunt did cry, but she said it was because of the popcorn salt in her eyes.

We got home at ten. I was tired but happy. That night, I dreamed that I was sailing on a small boat across the ocean.`,
      glossed: [
        "popcorn",
        "aunt",
        "cinema",
        "treat",
        "sails",
        "sailing",
        "screen",
        "amazing",
        "toward",
        "screamed",
        "grabbed",
        "scared",
        "salt",
        "dreamed",
      ],
      questions: [
        [
          ["Who took the writer to the cinema?", "谁带作者去了电影院？"],
          ["Her aunt", "她的阿姨"],
          [
            ["Her mother", "她的妈妈"],
            ["Her teacher", "她的老师"],
          ],
          ['"Last Friday evening, my aunt took my sister and me to the cinema."', "上周五晚上，阿姨带我和妹妹去了电影院。"],
        ],
        [
          ["What was the film about?", "电影讲的是什么？"],
          ["A girl who sails around the world alone", "一个独自环游世界航行的女孩"],
          [
            ["A family on a farm", "农场里的一家人"],
            ["A dog that gets lost", "一只走丢的狗"],
          ],
          ['"We chose a film about a girl who sails around the world alone."', "我们选了一部讲一个女孩独自环游世界航行的电影。"],
        ],
        [
          ["Why did the sister scream?", "妹妹为什么尖叫？"],
          ["A huge wave looked very real", "一个巨浪看起来很真实"],
          [
            ["She lost her popcorn", "她的爆米花丢了"],
            ["Her phone rang", "她的手机响了"],
          ],
          ['"It looked so real that my sister screamed and grabbed my arm."', "它看起来太真实了，妹妹尖叫着抓住了我的胳膊。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-planting-a-vegetable-garden",
      title: ["Planting a Vegetable Garden", "种菜园"],
      body: `Last Sunday was warm and sunny, so my grandpa and I planted a vegetable garden behind his house.

In the morning, we got the ground ready. Grandpa used a big fork to turn the soil, and I took out the stones and the weeds. It was hard work, and soon my hands were dirty and my back was sore. Then we put some old leaves and food waste into the soil. "This is food for the plants," Grandpa said.

Next, we planted the vegetables. We made long, straight lines in the soil with a stick. In the first line, we put small tomato plants that Grandpa had grown in pots. In the next lines, we planted beans, carrots and lettuce seeds. Grandpa showed me how deep to put each seed. "Carrot seeds are tiny," he said, "so don't put them too deep."

At the end, we gave water to everything carefully. I made small signs from wood so that we would remember what was in each line.

Every day after school, I go to the house of Grandpa to water the garden. Yesterday, I saw the first green shoots coming out of the ground! Grandpa says we will eat our first lettuce in about six weeks. I can't wait.`,
      glossed: ["soil", "weeds", "sore", "waste", "straight", "beans", "carrots", "carrot", "lettuce", "seeds", "seed", "shoots"],
      questions: [
        [
          ["What did Grandpa put into the soil?", "爷爷往土里放了什么？"],
          ["Old leaves and food waste", "旧叶子和厨余"],
          [
            ["Sand and stones", "沙子和石头"],
            ["Sugar and water", "糖和水"],
          ],
          ['"Then we put some old leaves and food waste into the soil."', "然后我们往土里放了一些旧叶子和厨余。"],
        ],
        [
          ["Why should carrot seeds not go too deep?", "胡萝卜种子为什么不能埋太深？"],
          ["They are tiny", "它们很小"],
          [
            ["They are very big", "它们很大"],
            ["They need a lot of water", "它们需要很多水"],
          ],
          ['"Carrot seeds are tiny," he said, "so don\'t put them too deep."', '他说："胡萝卜种子很小，所以别埋太深。"'],
        ],
        [
          ["What did the writer see yesterday?", "作者昨天看到了什么？"],
          ["The first green shoots", "第一批绿芽"],
          [
            ["A big tomato", "一个大番茄"],
            ["A rabbit", "一只兔子"],
          ],
          ['"Yesterday, I saw the first green shoots coming out of the ground!"', "昨天我看到第一批绿芽从地里冒出来了！"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-pottery-class",
      title: ["The Pottery Class", "陶艺课"],
      body: `Last Saturday, my mom and I went to a pottery class. We wanted to make our own cups.

The class was in a small studio with big windows. There were shelves full of cups, bowls and plates that other students had made. Our teacher, Ms Fang, gave each of us a big piece of wet clay. It was cold and soft.

First, we pushed the clay with our hands for a few minutes to take out the air. "If there is air in the clay, it can break in the oven," Ms Fang said.

Then we sat at the wheels. The wheel turns round and round very fast. Ms Fang put her hands on the clay and pulled it up into a tall cup. It looked so easy! But when I tried, my clay went to one side and fell down. I tried again and again. On my fourth try, I made a small, short cup. It was not perfect, but I was very proud.

My mom made a bowl, but it was a little crooked. We both laughed.

Ms Fang said the cups need to dry for a week. Then she will put them in a very hot oven called a kiln. Next Saturday, we will go back and paint them. I want to paint my cup blue.`,
      names: ["Ms", "Fang"],
      glossed: ["pottery", "studio", "shelves", "clay", "oven", "potter", "wheels", "wheel", "crooked", "kiln"],
      questions: [
        [
          ["Why did they push the clay at first?", "他们为什么一开始要揉泥？"],
          ["To take out the air", "把空气排出去"],
          [
            ["To make it warm", "让它变暖"],
            ["To make it dry", "让它变干"],
          ],
          ['"If there is air in the clay, it can break in the oven," Ms Fang said.', '方老师说："泥里如果有空气，在窑里会裂开。"'],
        ],
        [
          ["What happened on the writer's fourth try?", "作者第四次尝试时发生了什么？"],
          ["The writer made a small, short cup", "作者做出了一个又小又矮的杯子"],
          [
            ["The clay fell on the floor", "泥掉到了地上"],
            ["The writer made a big plate", "作者做了一个大盘子"],
          ],
          ['"On my fourth try, I made a small, short cup."', "第四次尝试时，我做出了一个又小又矮的杯子。"],
        ],
        [
          ["What will they do next Saturday?", "下周六他们要做什么？"],
          ["Paint their cups", "给杯子上色"],
          [
            ["Buy new cups", "买新杯子"],
            ["Make plates", "做盘子"],
          ],
          ['"Next Saturday, we will go back and paint them."', "下周六，我们会回去给它们上色。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-treasure-hunt",
      title: ["The Treasure Hunt", "寻宝游戏"],
      body: `Last Sunday, my little brother Tom turned seven. My mother asked me to plan a game for him and his friends. I decided to make a treasure hunt.

On Saturday night, I wrote eight clues on small cards. Each clue led to the next one. The first clue said, "I am cold inside, and I keep the milk." That meant the fridge. On the fridge, there was the second clue. It led to the washing machine, then to the tree in the garden, and so on.

The treasure was a box of chocolate coins and small toys. I hid it under the old blanket in the garden shed.

On Sunday afternoon, six excited children ran around our house. Some clues were too easy, and one was too hard. Nobody could guess "I have four legs but I never walk." In the end, Tom shouted, "The table!" and everyone cheered.

When they found the box in the shed, they all screamed with joy. They shared the coins and toys fairly, and nobody cried.

After the party, Tom hugged me. "That was the best game ever," he said. "Can you make one for next year too?" I said yes. I am already thinking of new clues.`,
      names: ["Tom"],
      glossed: [
        "treasure",
        "hunt",
        "clues",
        "clue",
        "led",
        "fridge",
        "washing",
        "machine",
        "blanket",
        "shed",
        "excited",
        "guess",
        "cheered",
        "screamed",
        "joy",
        "fairly",
        "hugged",
      ],
      questions: [
        [
          ["Why did the writer plan a game?", "作者为什么要设计一个游戏？"],
          ["It was the birthday of her brother", "那天是她弟弟的生日"],
          [
            ["It was a school project", "那是学校的作业"],
            ["It was raining", "那天在下雨"],
          ],
          ['"My mother asked me to plan a game for him and his friends."', "妈妈让我给他和他的朋友们设计一个游戏。"],
        ],
        [
          ["Where was the treasure?", "宝藏在哪里？"],
          ["Under a blanket in the garden shed", "花园小屋里的毯子下面"],
          [
            ["In the fridge", "冰箱里"],
            ["Under the table", "桌子底下"],
          ],
          ['"I hid it under the old blanket in the garden shed."', "我把它藏在花园小屋里的旧毯子下面。"],
        ],
        [
          ["What was the answer to the hard clue?", "那个难的谜语答案是什么？"],
          ["The table", "桌子"],
          [
            ["The fridge", "冰箱"],
            ["The tree", "那棵树"],
          ],
          ['"In the end, Tom shouted, "The table!" and everyone cheered."', "最后，汤姆喊道：“桌子！”大家都欢呼起来。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-tomatoes-on-the-balcony",
      title: ["Tomatoes on the Balcony", "阳台上的番茄"],
      body: `We live on the ninth floor, so we do not have a garden. But last weekend, my dad and I made a small one on our balcony.

On Saturday morning, we went to a garden shop. We bought three big pots, a bag of soil and six small tomato plants. The man in the shop gave us some advice. "Tomatoes love the sun," he said. "Give them six hours of sunshine a day, and water them every morning."

At home, we put newspaper on the floor of the balcony. Then we filled the pots with soil. We made a hole in each pot and put two plants in it. My job was to press the soil down gently around them. My hands got very dirty, but I did not mind.

Next, we pushed a long stick into each pot. Dad said the plants will grow tall and heavy, so they need something to hold on to. We tied them to the sticks with soft string.

On Sunday, I gave them water before breakfast. They already looked a little taller.

Dad says we can pick the first red tomatoes in about two months. I have made a chart on the kitchen wall. Every day, I measure the plants and write down how tall they are.`,
      glossed: [
        "balcony",
        "pots",
        "soil",
        "advice",
        "sunshine",
        "newspaper",
        "press",
        "gently",
        "stick",
        "tied",
        "sticks",
        "string",
        "chart",
        "measure",
      ],
      questions: [
        [
          ["Why did they make a garden on the balcony?", "他们为什么在阳台上弄花园？"],
          ["They do not have a garden", "他们没有花园"],
          [
            ["The balcony is very big", "阳台很大"],
            ["Their school asked them to", "学校要求的"],
          ],
          ['"We live on the ninth floor, so we do not have a garden."', "我们住在九楼，所以没有花园。"],
        ],
        [
          ["How much sun do tomatoes need?", "番茄需要多少阳光？"],
          ["Six hours a day", "每天六个小时"],
          [
            ["One hour a day", "每天一个小时"],
            ["None at all", "完全不需要"],
          ],
          ['"Give them six hours of sunshine a day, and water them every morning."', "每天给它们六个小时的阳光，每天早上浇水。"],
        ],
        [
          ["Why did they put a stick in each pot?", "他们为什么在每个盆里插一根棍子？"],
          ["The plants will need something to hold on to", "植物需要可以依靠的东西"],
          [
            ["To keep birds away", "赶走鸟"],
            ["To measure the soil", "测量土壤"],
          ],
          [
            '"Dad said the plants will grow tall and heavy, so they need something to hold on to."',
            "爸爸说植物会长得又高又重，所以需要有东西可以依靠。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-hot-spring-in-the-snow",
      title: ["A Hot Spring in the Snow", "雪中温泉"],
      body: `Last weekend, my family went to a hot spring in the mountains. It was my first time. The drive took three hours, and the last part of the road was white with snow.

The hot spring was in a small hotel. Behind it, there were five outdoor pools made of stone, with steam rising into the cold air. The water comes from deep under the ground. It is naturally hot, about forty degrees.

Before we got in, we had to take a shower and wash carefully. This is an important rule, because everyone shares the same water.

Walking outside in my swimsuit was terrible. The air was below zero, and my feet were freezing on the stone path. But when I stepped into the water, I felt wonderful. It was like a warm bath, but much bigger. Snow was falling on my head, but my body was warm.

My grandpa says hot spring water is good for your skin and your muscles. I do not know if that is true, but I felt very relaxed. We did not stay in too long, because very hot water can make you dizzy.

That night, we ate hot noodles and slept very well. I already want to go back.`,
      glossed: [
        "spring",
        "outdoor",
        "pools",
        "steam",
        "rising",
        "deep",
        "naturally",
        "degrees",
        "shower",
        "rule",
        "swimsuit",
        "terrible",
        "freezing",
        "stepped",
        "bath",
        "muscles",
        "relaxed",
        "dizzy",
      ],
      questions: [
        [
          ["Where does the water come from?", "水从哪里来？"],
          ["From deep under the ground", "从地下深处"],
          [
            ["From a river", "从河里"],
            ["From melted snow", "从融化的雪"],
          ],
          ['"The water comes from deep under the ground."', "水来自地下深处。"],
        ],
        [
          ["What must you do before you get in?", "下水前必须做什么？"],
          ["Take a shower and wash carefully", "洗个澡，仔细洗干净"],
          [
            ["Eat some noodles", "吃点面条"],
            ["Run around the pool", "绕着池子跑"],
          ],
          ['"Before we got in, we had to take a shower and wash carefully."', "下水之前，我们必须淋浴，仔细洗干净。"],
        ],
        [
          ["Why did they not stay in too long?", "他们为什么没泡太久？"],
          ["Very hot water can make you dizzy", "太热的水会让人头晕"],
          [
            ["The hotel was closing", "酒店要关门了"],
            ["The water got cold", "水变凉了"],
          ],
          ['"We did not stay in too long, because very hot water can make you dizzy."', "我们没有泡太久，因为太热的水会让人头晕。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-flea-market",
      title: ["The Flea Market", "跳蚤市场"],
      body: `On Sunday morning, my mom and I went to a flea market in the old part of town. A flea market is a market where people sell old and used things. My mom loves it.

There were more than one hundred tables. People sold old books, records, cameras, clocks, toys, clothes and furniture. Some things were very old. One man had a radio that was seventy years old. Another woman sold old coins and stamps from many countries.

My mom was looking for a small table for our balcony. I was looking for comics. We walked slowly from table to table.

At one table, I found a box of old comic books. Some of them were older than my dad! The seller wanted ten yuan for each one. I only had thirty yuan. "Can I have four for thirty?" I asked. The seller laughed. "You are a good businessman," he said. "OK!"

My mom found a small wooden table. It was a bit dirty, and one leg was loose. The seller wanted two hundred yuan, but my mom said one hundred and fifty. In the end, they agreed on one hundred and sixty.

At home, we cleaned the table and fixed the leg. Now it is on our balcony, and I read my comics there.`,
      glossed: [
        "flea",
        "records",
        "furniture",
        "coins",
        "stamps",
        "balcony",
        "comics",
        "comic",
        "seller",
        "yuan",
        "businessman",
        "loose",
        "agreed",
      ],
      questions: [
        [
          ["What is a flea market?", "什么是跳蚤市场？"],
          ["A market where people sell old and used things", "人们出售旧物和二手货的市场"],
          [
            ["A market for animals", "卖动物的市场"],
            ["A market for fresh food", "卖新鲜食物的市场"],
          ],
          ['"A flea market is a market where people sell old and used things."', "跳蚤市场是人们出售旧物和二手货的市场。"],
        ],
        [
          ["How many comic books did the writer buy for thirty yuan?", "作者用三十元买了几本漫画？"],
          ["Four", "四本"],
          [
            ["Three", "三本"],
            ["Ten", "十本"],
          ],
          ['"Can I have four for thirty?" I asked.', '我问："三十元买四本可以吗？"'],
        ],
        [
          ["How much did Mom pay for the table?", "妈妈买桌子花了多少钱？"],
          ["One hundred and sixty yuan", "一百六十元"],
          [
            ["Two hundred yuan", "两百元"],
            ["One hundred and fifty yuan", "一百五十元"],
          ],
          ['"In the end, they agreed on one hundred and sixty."', "最后他们商定了一百六十元。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-my-first-magic-trick",
      title: ["My First Magic Trick", "我的第一个魔术"],
      body: `Last Saturday, my uncle came to visit. He is not a real magician, but he knows a lot of tricks. After lunch, he took a coin out of his pocket. He held it in his right hand, closed his hand and blew on it. When he opened his hand, the coin was gone! Then he found it behind my ear.

"Teach me!" I said. At first, he said no. "A magician never tells his secrets," he said. But in the end, he agreed to teach me one trick, if I promised to practice.

The secret was simple. He never put the coin in his right hand at all. He only pretended to. It stayed hidden in his left hand the whole time. The important part is your eyes. You must look at the empty hand, because people look where you look.

I practiced in front of the mirror all afternoon. At first, I dropped the coin again and again. My hands felt slow and clumsy. But by the evening, I could do it quite well.

On Sunday, I tried it on my grandma. She was really surprised, and she laughed a lot. She asked me how I did it, but I did not tell her. A magician never tells his secrets!`,
      glossed: [
        "trick",
        "uncle",
        "magician",
        "tricks",
        "coin",
        "blew",
        "secrets",
        "promised",
        "simple",
        "pretended",
        "empty",
        "mirror",
        "dropped",
        "clumsy",
        "quite",
        "surprised",
      ],
      questions: [
        [
          ["Where did the uncle find the coin?", "叔叔在哪里找到了硬币？"],
          ["Behind the ear of the writer", "在作者的耳朵后面"],
          [
            ["In his pocket", "在他口袋里"],
            ["Under the table", "在桌子底下"],
          ],
          ['"Then he found it behind my ear."', "然后他在我耳朵后面找到了它。"],
        ],
        [
          ["What was the secret of the trick?", "这个魔术的秘密是什么？"],
          ["The coin stayed in his left hand", "硬币一直在他左手里"],
          [
            ["He had two coins", "他有两枚硬币"],
            ["The coin went into his sleeve", "硬币进了袖子"],
          ],
          ['"It stayed hidden in his left hand the whole time."', "它一直藏在他的左手里。"],
        ],
        [
          ["Why must you look at the empty hand?", "为什么要看着空的那只手？"],
          ["People look where you look", "人们会看你看的地方"],
          [
            ["To see the coin better", "为了看清硬币"],
            ["To make the coin go away", "为了让硬币消失"],
          ],
          ['"You must look at the empty hand, because people look where you look."', "你必须看着那只空手，因为人们会看你看的地方。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-concert-in-the-park",
      title: ["A Concert in the Park", "公园里的音乐会"],
      body: `Last Saturday evening, there was a free concert in the big park near our home. The city orchestra plays there three times every summer. My parents, my grandma and I went together.

We arrived at six o'clock, one hour before the start, but there were already hundreds of people. We found a place on the grass and put down our blanket. My grandma brought sandwiches, fruit and a big bottle of cold tea. Many families were having picnics too.

At seven, the musicians walked onto the stage. There were more than sixty of them, with violins, cellos, flutes, trumpets and drums. The conductor bowed, and everybody clapped. Then the music started.

First, they played some famous classical music. My grandma closed her eyes and listened. Then they played music from films. I knew some of the songs, and I sang quietly. The best part was the last piece. The drums were very loud, and at the end, fireworks went up into the sky!

When it got dark, people turned on the lights on their phones and waved them in the air. It looked like a sky full of stars.

On the way home, my grandma said, "When I was young, I played the violin." I was surprised. I did not know that! Now I want to learn the violin too.`,
      glossed: [
        "concert",
        "orchestra",
        "blanket",
        "sandwiches",
        "picnics",
        "musicians",
        "stage",
        "violins",
        "cellos",
        "flutes",
        "trumpets",
        "drums",
        "conductor",
        "bowed",
        "clapped",
        "classical",
        "quietly",
        "fireworks",
        "waved",
        "violin",
      ],
      questions: [
        [
          ["How many people were there when they arrived?", "他们到达时已经有多少人？"],
          ["Hundreds of people", "几百人"],
          [
            ["Only a few people", "只有几个人"],
            ["Nobody", "没有人"],
          ],
          [
            '"We arrived at six o\'clock, one hour before the start, but there were already hundreds of people."',
            "我们六点到，比开场早一小时，但已经有几百人了。",
          ],
        ],
        [
          ["What happened at the end of the last piece?", "最后一首曲子结束时发生了什么？"],
          ["Fireworks went up into the sky", "烟花升上天空"],
          [
            ["It started to rain", "开始下雨"],
            ["The lights went out", "灯灭了"],
          ],
          ['"At the end, fireworks went up into the sky!"', "结尾时，烟花升上了天空！"],
        ],
        [
          ["What surprised the writer?", "什么让作者感到惊讶？"],
          ["Grandma played the violin when she was young", "奶奶年轻时拉过小提琴"],
          [
            ["Grandma could not hear the music", "奶奶听不到音乐"],
            ["The concert was not free", "音乐会不免费"],
          ],
          [
            "\"On the way home, my grandma said, 'When I was young, I played the violin.' I was surprised.\"",
            '回家路上奶奶说："我年轻时拉过小提琴。"我很惊讶。',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-eighty-candles-for-grandpa",
      title: ["Eighty Candles for Grandpa", "爷爷的八十支蜡烛"],
      body: `Last Saturday was a very special day. My grandpa turned eighty, and the whole family came together to celebrate. There were twenty-six of us: aunts, uncles, cousins and even a new baby.

We had the party at a big round table in a restaurant. My aunt ordered all the favorite dishes of my grandpa: fish, roast duck, green vegetables and a big plate of long noodles. In China, long noodles mean a long life, so you must not cut them.

Before we ate, everyone gave a small speech. My uncle told a funny story about Grandpa when he was young. He once rode his bike into a river because he was looking at a pretty girl. That girl became my grandma! Everyone laughed, and Grandma went a little red.

The children made a present together. We collected old photos of Grandpa and made a book. On the last page, each of us wrote a message. Grandpa looked at every page slowly. He did not say much, but he took off his glasses and wiped his eyes.

At the end, a waiter brought in a huge peach-shaped cake. We could not fit eighty candles on it, so there were just eight big ones. Grandpa blew them all out at once.`,
      names: ["China"],
      glossed: [
        "candles",
        "celebrate",
        "aunts",
        "uncles",
        "cousins",
        "restaurant",
        "aunt",
        "ordered",
        "dishes",
        "roast",
        "duck",
        "plate",
        "speech",
        "uncle",
        "collected",
        "wiped",
        "waiter",
        "peach-shaped",
        "fit",
        "blew",
      ],
      questions: [
        [
          ["Why must you not cut long noodles?", "为什么不能把长寿面切断？"],
          ["They mean a long life", "它们代表长寿"],
          [
            ["They taste better long", "长的更好吃"],
            ["They are hard to cut", "很难切"],
          ],
          ['"In China, long noodles mean a long life, so you must not cut them."', "在中国，长面条代表长寿，所以不能切断。"],
        ],
        [
          ["Who was the girl in the story of the uncle?", "叔叔讲的故事里那个女孩是谁？"],
          ["The grandma of the writer", "作者的奶奶"],
          [
            ["The aunt of the writer", "作者的阿姨"],
            ["A girl from school", "学校的一个女孩"],
          ],
          ['"That girl became my grandma!"', "那个女孩后来成了我的奶奶！"],
        ],
        [
          ["How many candles were on the cake?", "蛋糕上有几支蜡烛？"],
          ["Eight", "八支"],
          [
            ["Eighty", "八十支"],
            ["Twenty-six", "二十六支"],
          ],
          ['"We could not fit eighty candles on it, so there were just eight big ones."', "我们没法插八十支蜡烛，所以只插了八支大的。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-sky-under-a-roof",
      title: ["The Sky Under a Roof", "屋顶下的星空"],
      body: `On Saturday, it rained all day, so my dad took us to the planetarium in the city. I did not know what a planetarium was. My dad said, "It is a cinema for the sky."

The building had a huge round roof, like half a ball. Inside, the seats leaned back, so we looked straight up at the ceiling. When the lights went down, the ceiling became a night sky full of stars. It looked completely real.

A woman with a calm voice told us about the stars. She showed us how to find the Big Dipper, seven bright stars that look like a big spoon. Then she showed us how to use it to find the North Star. Sailors used it to find their way for thousands of years.

Next, the sky started to move. It felt like we were flying through space. We flew past the moon, past red Mars and close to Saturn and its rings. My little sister held my hand tightly.

At the end, the woman said that on a clear night, far from city lights, we can see about two thousand stars with our own eyes.

That night, the rain stopped. We went out on the balcony and found the Big Dipper together.`,
      names: ["Big", "Dipper", "North", "Star", "Mars", "Saturn"],
      glossed: [
        "planetarium",
        "cinema",
        "leaned",
        "straight",
        "ceiling",
        "completely",
        "calm",
        "sailors",
        "space",
        "rings",
        "tightly",
        "balcony",
      ],
      questions: [
        [
          ["What did the dad say a planetarium is?", "爸爸说天文馆是什么？"],
          ["A cinema for the sky", "天空的电影院"],
          [
            ["A kind of zoo", "一种动物园"],
            ["A big school", "一所大学校"],
          ],
          ['"It is a cinema for the sky."', "它是天空的电影院。"],
        ],
        [
          ["What does the Big Dipper look like?", "北斗七星看起来像什么？"],
          ["A big spoon", "一把大勺子"],
          [
            ["A fish", "一条鱼"],
            ["A circle", "一个圆"],
          ],
          [
            '"She showed us how to find the Big Dipper, seven bright stars that look like a big spoon."',
            "她教我们怎样找北斗七星，就是七颗像一把大勺子的亮星。",
          ],
        ],
        [
          ["How many stars can we see on a clear night far from city lights?", "远离城市灯光的晴朗夜晚能看到多少颗星星？"],
          ["About two thousand", "大约两千颗"],
          [
            ["About two hundred", "大约两百颗"],
            ["About two million", "大约两百万颗"],
          ],
          [
            '"At the end, the woman said that on a clear night, far from city lights, we can see about two thousand stars with our own eyes."',
            "最后，那位女士说，在远离城市灯光的晴朗夜晚，我们用肉眼能看到大约两千颗星星。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-night-market",
      title: ["The Night Market", "夜市"],
      body: `On Saturday evening, my friend Hao and his parents took me to the night market in the old town. It opens at six o'clock and closes after midnight.

When we arrived, the street was full of light, noise and wonderful smells. There were hundreds of small stalls on both sides. People were selling food, clothes, toys, phone cases and many other things. Music was playing, and sellers were calling, "Come and try! Very fresh!"

We started with food, of course. I had a stick of grilled squid, and Hao had stinky tofu. It smelled terrible, but he said it tasted great. I tried a small piece. He was right! Then we shared a big bowl of cold noodles and a cup of fresh mango juice.

After eating, we played some games. At one stall, you could throw rings at bottles. If your ring went over a bottle, you won a prize. Hao won a small toy panda after ten tries. I won nothing, but it was fun.

At about nine o'clock, a man started to make sugar pictures. He used hot, melted sugar to draw a dragon on a stone. In one minute, it was finished. He put a stick on it and gave it to a little girl.

We went home late, with full stomachs and tired feet.`,
      names: ["Hao"],
      glossed: [
        "midnight",
        "stalls",
        "stall",
        "cases",
        "sellers",
        "grilled",
        "squid",
        "stinky",
        "tofu",
        "noodles",
        "mango",
        "prize",
        "panda",
        "melted",
        "dragon",
        "stomachs",
      ],
      questions: [
        [
          ["When does the night market close?", "夜市什么时候关门？"],
          ["After midnight", "午夜以后"],
          [
            ["At six o'clock", "六点"],
            ["At nine o'clock", "九点"],
          ],
          ['"It opens at six o\'clock and closes after midnight."', "它六点开门，午夜以后关门。"],
        ],
        [
          ["What did the writer think of the stinky tofu?", "作者觉得臭豆腐怎么样？"],
          ["It smelled terrible but tasted good", "闻着很臭，吃着很香"],
          [
            ["It was too hot to eat", "太烫没法吃"],
            ["It was too expensive", "太贵了"],
          ],
          [
            '"It smelled terrible, but he said it tasted great. I tried a small piece. He was right!"',
            "它闻起来很臭，但他说很好吃。我尝了一小块，他说得对！",
          ],
        ],
        [
          ["What did the man draw with melted sugar?", "那个人用糖稀画了什么？"],
          ["A dragon", "一条龙"],
          [
            ["A panda", "一只熊猫"],
            ["A flower", "一朵花"],
          ],
          ['"He used hot, melted sugar to draw a dragon on a stone."', "他用热的糖稀在石板上画了一条龙。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-songs-for-the-old-people",
      title: ["Songs for the Old People", "为老人唱歌"],
      body: `Last Sunday, our school choir visited a home for old people. About thirty people live there. Most of them are more than eighty years old, and some of them use wheelchairs.

I was nervous on the bus. I did not know what to say to them. Our teacher said, "Just be yourself. Smile and listen."

When we arrived, the old people were waiting for us in a big, sunny room. We sang six songs. Some were new, but some were very old songs that our teacher had taught us. When we started an old song about a river, something wonderful happened. Many of the old people began to sing with us. One woman, who had not spoken all morning, knew every word. A nurse told us later that she rarely talks at all.

After the songs, we sat with them and had tea. I sat next to an old man called Mr. Xu. He was a train driver for forty years. He told me about the steam trains of his youth, black and loud and full of smoke. He showed me his old photos. He laughed a lot.

When we left, Mr. Xu held my hand and said, "Come back soon." I want to. Next month, I will bring my violin.`,
      names: ["Mr", "Xu"],
      glossed: ["choir", "wheelchairs", "nervous", "rarely", "steam", "youth", "smoke", "violin"],
      questions: [
        [
          ["What did the teacher tell the writer to do?", "老师让作者怎么做？"],
          ["Be himself, smile and listen", "做自己，微笑和倾听"],
          [
            ["Talk all the time", "一直说话"],
            ["Sing very loudly", "大声唱歌"],
          ],
          ['"Just be yourself. Smile and listen."', "做你自己就好。微笑，倾听。"],
        ],
        [
          ["What happened when they sang an old song?", "唱一首老歌时发生了什么？"],
          ["Many old people sang with them", "很多老人跟着一起唱"],
          [
            ["The old people left the room", "老人们离开了房间"],
            ["The nurse stopped them", "护士让他们停下"],
          ],
          ['"Many of the old people began to sing with us."', "很多老人开始跟我们一起唱。"],
        ],
        [
          ["What was the job of Mr. Xu?", "徐先生以前是做什么的？"],
          ["A train driver", "火车司机"],
          [
            ["A nurse", "护士"],
            ["A music teacher", "音乐老师"],
          ],
          ['"He was a train driver for forty years."', "他当了四十年火车司机。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-magnet-experiment",
      title: ["The Magnet Experiment", "磁铁实验"],
      body: `On Saturday, it was too cold to go out, so my dad brought out an old box. Inside, there were some magnets, a few nails, a needle, a cork and a bowl. "Let's do some experiments," he said.

First, we tried different things around the house. Which things does a magnet pull? We tried a spoon, a coin, a pencil, paper clips, a plastic ruler, a key and a glass. The magnet pulled the paper clips and the key, and one of the spoons. But it did not pull the pencil, the ruler or the glass. "Magnets pull iron and steel," said my dad, "and a few other metals."

Next, we took two long magnets. When we put the ends close together, sometimes they jumped together. But when I turned one around, they pushed each other away! Each magnet has two ends, called north and south. North and south pull together, but two north ends push away.

Then we made a compass. My dad rubbed the needle with a magnet about thirty times, always in the same direction. We put the needle on a piece of cork and put the cork in a bowl of water. Slowly, the needle turned and stopped. It showed the north! The Earth is like a giant magnet.`,
      names: ["Earth"],
      glossed: [
        "magnet",
        "magnets",
        "experiment",
        "experiments",
        "nails",
        "needle",
        "cork",
        "clips",
        "plastic",
        "ruler",
        "glass",
        "iron",
        "steel",
        "metals",
        "compass",
        "rubbed",
        "direction",
        "giant",
      ],
      questions: [
        [
          ["Which things did the magnet pull?", "磁铁吸住了哪些东西？"],
          ["The paper clips, the key and one of the spoons", "回形针、钥匙和其中一把勺子"],
          [
            ["The pencil and the ruler", "铅笔和尺子"],
            ["The glass", "玻璃杯"],
          ],
          ['"The magnet pulled the paper clips and the key, and one of the spoons."', "磁铁吸住了回形针、钥匙和其中一把勺子。"],
        ],
        [
          ["What happens when you put two north ends together?", "两个北极放在一起会怎样？"],
          ["They push each other away", "互相推开"],
          [
            ["They pull together", "吸在一起"],
            ["Nothing happens", "什么也不发生"],
          ],
          ['"North and south pull together, but two north ends push away."', "南北极相吸，两个北极相斥。"],
        ],
        [
          ["Which way did the needle point?", "针指向哪个方向？"],
          ["North", "北"],
          [
            ["East", "东"],
            ["Down", "下"],
          ],
          ['"Slowly, the needle turned and stopped. It showed the north!"', "慢慢地，针转动后停下，指向北方！"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-the-blanket-fort",
      title: ["The Blanket Fort", "毯子城堡"],
      body: `Last Saturday, we wanted to go to the beach. But when we woke up, it was raining hard, and the wind was very strong. My little sister was sad. "Now the whole weekend is ruined," she said.

Then I had an idea. "Let us build a fort," I said.

We took all the chairs from the kitchen and put them in a circle in the living room. Then we collected every blanket and sheet in the house. We put the biggest blanket over the chairs to make a roof. We held it down with heavy books. We used the sofa cushions to make the walls stronger. My sister put a big towel at the front for a door.

Inside, we made the floor soft with pillows. I brought a torch, because it was dark in there. My sister brought her toy animals. She said they were the guards.

Our mother looked in and laughed. A few minutes later, she brought us a plate of biscuits and two cups of hot chocolate. "Room service," she said.

We stayed in the fort all afternoon. We read comics, played cards and told scary stories with the torch under our chins.

By evening, the rain had stopped, but we did not care.`,
      glossed: [
        "blanket",
        "fort",
        "ruined",
        "circle",
        "collected",
        "sheet",
        "biggest",
        "sofa",
        "cushions",
        "towel",
        "pillows",
        "torch",
        "guards",
        "plate",
        "biscuits",
        "service",
        "comics",
        "scary",
        "chins",
      ],
      questions: [
        [
          ["Why could they not go to the beach?", "他们为什么不能去海边？"],
          ["It was raining hard", "雨下得很大"],
          [
            ["The car was broken", "车坏了"],
            ["Their mother was ill", "妈妈病了"],
          ],
          ['"But when we woke up, it was raining hard, and the wind was very strong."', "但我们醒来时，雨下得很大，风也很大。"],
        ],
        [
          ["What did they use to make the roof?", "他们用什么做屋顶？"],
          ["The biggest blanket", "最大的毯子"],
          [
            ["A big towel", "一条大浴巾"],
            ["The sofa cushions", "沙发垫"],
          ],
          ['"We put the biggest blanket over the chairs to make a roof."', "我们把最大的毯子盖在椅子上做屋顶。"],
        ],
        [
          ["What did their mother bring them?", "妈妈给他们带来了什么？"],
          ["Biscuits and hot chocolate", "饼干和热巧克力"],
          [
            ["Soup and bread", "汤和面包"],
            ["A new torch", "一个新手电筒"],
          ],
          [
            '"A few minutes later, she brought us a plate of biscuits and two cups of hot chocolate."',
            "几分钟后，她给我们端来一盘饼干和两杯热巧克力。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-washing-the-car-with-dad",
      title: ["Washing the Car with Dad", "和爸爸洗车"],
      body: `Our car was very dirty. After a long trip to the countryside, it was covered in mud, dust and dead insects. Last Sunday, my dad said, "Let us wash it ourselves. It is cheaper, and it is fun."

We filled two buckets with warm water. Dad put special car soap in one of them. The other one had clean water only. "This is the secret," Dad said. "Wash with the soapy water, then clean the sponge in the clean water. That way, you do not rub the dirt back onto the car."

First, we sprayed the whole car with the hose to take off the loose mud. Then we washed it from the top down, starting with the roof. My little brother washed the wheels. He got more water on himself than on the car.

The hardest part was the insects on the front. We had to rub them for a long time.

When the car was clean, we sprayed it again. Then we dried it with soft cloths, so there were no marks from the water.

At the end, the car was shining in the sun. Dad gave us both five yuan. "That is cheaper than the car wash," he said, and he laughed.

Then it started to rain.`,
      glossed: [
        "countryside",
        "mud",
        "dust",
        "insects",
        "buckets",
        "soap",
        "secret",
        "soapy",
        "sponge",
        "rub",
        "dirt",
        "sprayed",
        "hose",
        "loose",
        "wheels",
        "dried",
        "cloths",
        "marks",
        "shining",
        "yuan",
      ],
      questions: [
        [
          ["Why did they use two buckets?", "他们为什么用两个水桶？"],
          ["So they did not rub the dirt back onto the car", "这样就不会把脏东西又擦回车上"],
          [
            ["Because one bucket was broken", "因为一个桶坏了"],
            ["Because they had two cars", "因为他们有两辆车"],
          ],
          ['"That way, you do not rub the dirt back onto the car."', "这样，你就不会把脏东西又擦回车上。"],
        ],
        [
          ["What was the hardest part?", "最难的部分是什么？"],
          ["The insects on the front", "车头上的虫子"],
          [
            ["The wheels", "车轮"],
            ["The roof", "车顶"],
          ],
          ['"The hardest part was the insects on the front."', "最难的是车头上的虫子。"],
        ],
        [
          ["What happened at the end?", "最后发生了什么？"],
          ["It started to rain", "开始下雨了"],
          [
            ["The car got dirty again from mud", "车又被泥弄脏了"],
            ["Dad bought a new car", "爸爸买了一辆新车"],
          ],
          ['"Then it started to rain."', "然后开始下雨了。"],
        ],
      ],
    }),
    passage({
      id: "a2-weekend-a-day-at-the-office",
      title: ["A Day at the Office", "在办公室的一天"],
      body: `Last Saturday, my dad had to work for a few hours, and Mom was busy. So he took me to his office. I was excited. I always wanted to see where he goes every day.

His office is on the twentieth floor of a tall glass tower. We took a very fast lift, and my ears felt strange. From the window, I could see the whole city, the river and the mountains far away.

My dad is an engineer. He designs parts for bridges on the computer. He showed me a picture of a bridge that his team is building. He could turn it around on the screen and look inside it. "Every part must be strong enough," he said. "If we make a mistake, the bridge could fall."

The office was quiet because it was Saturday. Only two other people were there. One of them, Ms. Liu, gave me some paper and pens of many colors. I drew my own bridge, with a road on the top and a train underneath.

At lunch, we went to a small noodle shop downstairs.

On the way home, I told my dad that I want to build bridges too. He smiled and said, "First, finish your maths homework."`,
      names: ["Mom", "Ms", "Liu"],
      glossed: [
        "office",
        "excited",
        "tower",
        "lift",
        "engineer",
        "designs",
        "bridges",
        "screen",
        "underneath",
        "downstairs",
        "maths",
        "homework",
      ],
      questions: [
        [
          ["Why did the dad take the writer to his office?", "爸爸为什么带作者去办公室？"],
          ["He had to work and Mom was busy", "他要工作，妈妈也很忙"],
          [
            ["The writer was ill", "作者生病了"],
            ["It was a school trip", "那是学校组织的参观"],
          ],
          ['"Last Saturday, my dad had to work for a few hours, and Mom was busy."', "上周六，爸爸要工作几个小时，妈妈也很忙。"],
        ],
        [
          ["What is the job of the dad?", "爸爸是做什么的？"],
          ["He designs parts for bridges", "他设计桥梁部件"],
          [
            ["He drives trains", "他开火车"],
            ["He cooks noodles", "他煮面条"],
          ],
          ['"He designs parts for bridges on the computer."', "他在电脑上设计桥梁部件。"],
        ],
        [
          ["What did the writer draw?", "作者画了什么？"],
          ["A bridge with a road and a train", "一座有公路和火车的桥"],
          [
            ["A tall tower", "一座高楼"],
            ["His dad", "他的爸爸"],
          ],
          ['"I drew my own bridge, with a road on the top and a train underneath."', "我画了自己的桥，上面是公路，下面是火车。"],
        ],
      ],
    }),
  ],
};
