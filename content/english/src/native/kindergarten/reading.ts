// Kindergarten: the reading units of the course, heard rather than read: short stories and short texts of facts that an
// adult or a recording reads aloud, three questions each on who, where and what happened, or on the key details of a
// topic (CCSS RL.K.1 to RL.K.3, RI.K.1 and RI.K.2).

import { type ReadingUnitDef, t } from "@ga/content";
import { ask, passage, words } from "../grade-3/reading-kit.ts";

const asking = words("question-words", 0.3);
const kinds = words("storybook-or-poem", 0.2);

/** storiesK is the reading unit of kindergarten of short stories: who is in them, where they are and what happens. */
export const storiesK: ReadingUnitDef = {
  id: "kindergarten-stories",
  title: t("Stories to Hear", "听故事"),
  passages: [
    passage(
      "pip-and-the-red-ball",
      t("Pip and the Red Ball", "皮普和红球"),
      `Pip is a little pig. He lives on a farm with his mom.

One day, Pip finds a big red ball in the grass. He kicks the ball. It rolls down the hill and into the pond. Splash! Pip is sad.

Then Duck swims out to the ball. She pushes it back to Pip with her bill. Pip is happy. Now Pip and Duck play with the ball every day.`,
      [asking, kinds],
      [
        ask(
          ["Who finds the red ball?", "谁找到了红球？"],
          ["Pip the pig", "小猪皮普"],
          [
            ["Duck", "鸭子"],
            ["Pip's mom", "皮普的妈妈"],
            ["A little cat", "一只小猫"],
          ],
          ["The story says that one day Pip finds a big red ball in the grass.", "故事说，有一天皮普在草地上找到了一个大红球。"],
          [
            [
              "Duck comes later, when the ball is in the pond. She does not find it first.",
              "鸭子是后来球掉进池塘时才出现的，不是她先找到的。",
            ],
            ["Pip's mom lives on the farm with him, but she does not find the ball.", "皮普的妈妈和他住在农场，但不是她找到了球。"],
            ["There is no cat in this story. Pip is the one who finds the ball.", "这个故事里没有猫，找到球的是皮普。"],
          ],
        ),
        ask(
          ["Where does the ball go?", "球滚到哪里去了？"],
          ["Into the pond", "滚进池塘"],
          [
            ["Up a tree", "挂到树上"],
            ["Into a box", "滚进箱子"],
            ["Under a bed", "滚到床底下"],
          ],
          ["Pip kicks the ball, and it rolls down the hill and into the pond. *Splash!*", "皮普踢了球，球滚下山坡，掉进池塘。*扑通！*"],
          [
            ["The ball rolls down, not up. It does not go into a tree.", "球是往下滚的，没有挂到树上。"],
            ["There is no box in the story. The ball lands in the water.", "故事里没有箱子，球掉进了水里。"],
            ["Pip is outside on the farm, not in a room with a bed.", "皮普在农场外面，不是在有床的屋子里。"],
          ],
        ),
        ask(
          ["Who brings the ball back to Pip?", "谁把球送回给皮普？"],
          ["Duck", "鸭子"],
          [
            ["Pip's mom", "皮普的妈妈"],
            ["A big fish", "一条大鱼"],
            ["A farmer", "一位农夫"],
          ],
          ["Duck swims out to the ball and pushes it back to Pip with her bill.", "鸭子游到球那里，用嘴把球推回给皮普。"],
          [
            ["Pip's mom is at the start of the story, but she does not go into the pond.", "皮普的妈妈只在故事开头出现，她没有下池塘。"],
            ["There is no fish in this story. A bird that swims helps Pip.", "这个故事里没有鱼，帮皮普的是一只会游泳的鸟。"],
            ["No farmer is in the story. Duck is the one who swims out.", "故事里没有农夫，游过去的是鸭子。"],
          ],
        ),
      ],
      ["Pip"],
    ),
    passage(
      "lucy-and-the-rain",
      t("Lucy and the Rain", "露西和雨"),
      `It is a wet, gray day. Lucy wants to play outside, but it is raining. She sits by the window and looks out.

Then Lucy has an idea. She puts on her yellow coat and her red boots. She takes her big blue umbrella. Lucy goes out and jumps in every puddle. Splish, splash!

When she comes in, Dad gives her a cup of warm milk. "That was fun," says Lucy.`,
      [asking, kinds],
      [
        ask(
          ["What is the weather like?", "天气怎么样？"],
          ["It is raining", "在下雨"],
          [
            ["It is sunny", "出太阳"],
            ["It is snowing", "在下雪"],
            ["It is windy", "在刮风"],
          ],
          ["The story says it is a wet, gray day and it is raining.", "故事说，这是一个湿漉漉、灰蒙蒙的日子，正在下雨。"],
          [
            ["A sunny day is bright, but this day is wet and gray.", "晴天很明亮，可这一天又湿又灰。"],
            ["Lucy jumps in puddles of water, not in snow.", "露西踩的是水坑，不是雪。"],
            ["The story tells us about rain, not about wind.", "故事讲的是雨，不是风。"],
          ],
        ),
        ask(
          ["What color are Lucy's boots?", "露西的靴子是什么颜色的？"],
          ["Red", "红色"],
          [
            ["Yellow", "黄色"],
            ["Blue", "蓝色"],
            ["Green", "绿色"],
          ],
          ["Lucy puts on her yellow coat and her **red** boots.", "露西穿上黄色的外套和**红色**的靴子。"],
          [
            ["Yellow is the color of Lucy's coat, not her boots.", "黄色是露西外套的颜色，不是靴子的。"],
            ["Blue is the color of Lucy's umbrella, not her boots.", "蓝色是露西雨伞的颜色，不是靴子的。"],
            ["Nothing in the story is green. Her boots are red.", "故事里没有绿色的东西，她的靴子是红色的。"],
          ],
        ),
        ask(
          ["What does Lucy do outside?", "露西在外面做什么？"],
          ["She jumps in puddles", "她踩水坑"],
          [
            ["She flies a kite", "她放风筝"],
            ["She makes a snowman", "她堆雪人"],
            ["She rides her bike", "她骑自行车"],
          ],
          ["Lucy goes out and jumps in every puddle. *Splish, splash!*", "露西走出去，把每个水坑都踩一遍。*噼里啪啦！*"],
          [
            ["A kite needs wind, and the story does not have a kite.", "放风筝要有风，故事里也没有风筝。"],
            ["It is raining, not snowing, so there is no snowman.", "天在下雨，不是下雪，所以没有雪人。"],
            ["Lucy does not have a bike in this story. She jumps.", "故事里露西没有骑车，她是在跳。"],
          ],
        ),
      ],
      ["Lucy"],
    ),
    passage(
      "sams-seed",
      t("Sam's Seed", "萨姆的种子"),
      `Sam plants a little seed in a pot. He gives it water every morning. He puts the pot in the sun.

For many days, nothing happens. Sam waits and waits.

Then one morning, he sees a tiny green shoot. It grows and grows. Soon there is a tall sunflower, taller than Sam! Sam smiles up at his flower.`,
      [asking, kinds],
      [
        ask(
          ["What does Sam put in the pot?", "萨姆在花盆里放了什么？"],
          ["A little seed", "一颗小种子"],
          [
            ["A little rock", "一块小石头"],
            ["A little fish", "一条小鱼"],
            ["A little shoe", "一只小鞋"],
          ],
          ["The story begins: *Sam plants a little seed in a pot.*", "故事一开头就说：*萨姆在花盆里种了一颗小种子。*"],
          [
            ["A rock does not grow. Sam plants something that grows into a flower.", "石头不会长大，萨姆种下的东西长成了一朵花。"],
            ["A fish lives in water, not in a pot of soil in the sun.", "鱼生活在水里，不在晒太阳的花盆里。"],
            ["A shoe is not planted. Sam puts a seed in the pot.", "鞋子不能种，萨姆放进花盆的是种子。"],
          ],
        ),
        ask(
          ["What does Sam give the seed every morning?", "萨姆每天早上给种子什么？"],
          ["Water", "水"],
          [
            ["Milk", "牛奶"],
            ["Juice", "果汁"],
            ["Sand", "沙子"],
          ],
          ["The story says Sam gives it water every morning.", "故事说，萨姆每天早上都给它浇水。"],
          [
            ["Milk is for people to drink. Sam gives the seed water.", "牛奶是给人喝的，萨姆给种子浇的是水。"],
            ["Juice is a drink for people, not what Sam gives the seed.", "果汁是人喝的饮料，萨姆给种子的不是它。"],
            ["Sand is not in the story. The seed gets water.", "故事里没有沙子，种子得到的是水。"],
          ],
        ),
        ask(
          ["What does the seed grow into?", "种子长成了什么？"],
          ["A tall sunflower", "一棵高高的向日葵"],
          [
            ["A tall apple tree", "一棵高高的苹果树"],
            ["A big pumpkin", "一个大南瓜"],
            ["A small bush", "一丛矮灌木"],
          ],
          ["At the end, there is a tall sunflower, taller than Sam.", "故事最后，长出了一棵高高的向日葵，比萨姆还高。"],
          [
            ["There are no apples in the story. It grows into a flower.", "故事里没有苹果，种子长成了一朵花。"],
            ["A pumpkin is not in the story. Sam smiles up at a flower.", "故事里没有南瓜，萨姆抬头笑着看一朵花。"],
            ["The plant is tall, taller than Sam, not small.", "这棵植物很高，比萨姆还高，不矮。"],
          ],
        ),
      ],
      ["Sam"],
    ),
  ],
};

/** factsK is the reading unit of kindergarten of short texts of facts: what each is about and its key details. */
export const factsK: ReadingUnitDef = {
  id: "kindergarten-facts",
  title: t("Facts to Hear", "听知识"),
  passages: [
    passage(
      "busy-bees",
      t("Busy Bees", "忙碌的蜜蜂"),
      `Bees are small insects. They have six legs and four wings. Many bees are yellow and black.

Bees fly from flower to flower. They drink a sweet juice from each flower. Bees take the sweet juice home to their hive. In the hive, they make it into honey.

A hive can have lots and lots of bees. Bees help flowers, too, so new plants can grow.`,
      [kinds],
      [
        ask(
          ["How many legs does a bee have?", "蜜蜂有几条腿？"],
          ["Six", "六条"],
          [
            ["Four", "四条"],
            ["Eight", "八条"],
            ["Two", "两条"],
          ],
          ["The text says bees have six legs and four wings.", "文章说，蜜蜂有六条腿和四只翅膀。"],
          [
            ["Four is how many wings a bee has, not legs.", "四是蜜蜂翅膀的数目，不是腿的数目。"],
            ["Eight legs belong to a spider, not a bee.", "八条腿是蜘蛛的，不是蜜蜂的。"],
            ["Two legs is what people and birds have, not bees.", "两条腿是人和鸟的，不是蜜蜂的。"],
          ],
        ),
        ask(
          ["Where do bees take the sweet juice?", "蜜蜂把甜甜的汁带到哪里？"],
          ["Home to their hive", "带回蜂巢"],
          [
            ["Down to a pond", "带到池塘"],
            ["Into a big tree", "带进大树"],
            ["Up to the sky", "带上天空"],
          ],
          ["Bees take the sweet juice home to their hive, and there they make honey.", "蜜蜂把甜汁带回蜂巢，在那里酿成蜂蜜。"],
          [
            ["A pond is water. The text says the bees go home to their hive.", "池塘是水，文章说蜜蜂回到蜂巢。"],
            ["The text does not say a tree. Bees take the juice to their hive.", "文章没说大树，蜜蜂把汁带回蜂巢。"],
            ["Bees fly, but they take the juice home, not up to the sky.", "蜜蜂会飞，但它们把汁带回家，不是带上天空。"],
          ],
        ),
        ask(
          ["What do bees make?", "蜜蜂会做什么？"],
          ["Honey", "蜂蜜"],
          [
            ["Milk", "牛奶"],
            ["Bread", "面包"],
            ["Jam", "果酱"],
          ],
          ["In the hive, bees make the sweet juice into honey.", "在蜂巢里，蜜蜂把甜汁酿成蜂蜜。"],
          [
            ["Milk comes from cows, not from bees.", "牛奶来自奶牛，不是蜜蜂。"],
            ["Bread is made by people, not by bees.", "面包是人做的，不是蜜蜂做的。"],
            ["Jam is made from fruit by people. Bees make honey.", "果酱是人用水果做的，蜜蜂做的是蜂蜜。"],
          ],
        ),
      ],
    ),
    passage(
      "the-fire-truck",
      t("The Fire Truck", "消防车"),
      `A fire truck is big and red. It has a loud siren that goes woo, woo!

When there is a fire, the truck drives fast to help. Firefighters ride in the truck. They wear helmets and thick coats to stay safe.

The truck carries a long hose and a tall ladder. The hose sprays water on the fire. The ladder helps firefighters reach high windows.`,
      [kinds],
      [
        ask(
          ["What color is the fire truck?", "消防车是什么颜色的？"],
          ["Red", "红色"],
          [
            ["Blue", "蓝色"],
            ["Green", "绿色"],
            ["Yellow", "黄色"],
          ],
          ["The text begins: *A fire truck is big and red.*", "文章一开头就说：*消防车又大又红。*"],
          [
            ["The text does not say blue. The truck is red.", "文章没说蓝色，消防车是红色的。"],
            ["Green is not in the text. The truck is red.", "文章里没有绿色，消防车是红色的。"],
            ["Yellow is not the color the text gives. It says red.", "黄色不是文章说的颜色，文章说的是红色。"],
          ],
        ),
        ask(
          ["What sprays water on the fire?", "什么把水喷到火上？"],
          ["The hose", "水管"],
          [
            ["The ladder", "梯子"],
            ["The siren", "警报器"],
            ["The helmet", "头盔"],
          ],
          ["The text says: *The hose sprays water on the fire.*", "文章说：*水管把水喷到火上。*"],
          [
            ["The ladder helps firefighters reach high windows. It does not spray water.", "梯子帮消防员够到高处的窗户，它不喷水。"],
            ["The siren makes a loud sound, woo, woo. It does not spray water.", "警报器发出呜呜的响声，它不喷水。"],
            ["A helmet keeps a firefighter safe. It does not spray water.", "头盔保护消防员的安全，它不喷水。"],
          ],
        ),
        ask(
          ["What do firefighters wear to stay safe?", "消防员穿戴什么来保护自己？"],
          ["Helmets and thick coats", "头盔和厚外套"],
          [
            ["Hats and swimsuits", "帽子和泳衣"],
            ["Shorts and sandals", "短裤和凉鞋"],
            ["Pajamas and socks", "睡衣和袜子"],
          ],
          ["Firefighters wear helmets and thick coats to stay safe.", "消防员戴头盔、穿厚外套来保护自己。"],
          [
            ["Swimsuits are for swimming. They would not keep a firefighter safe.", "泳衣是游泳穿的，保护不了消防员。"],
            ["Shorts and sandals leave legs and feet bare, not safe near a fire.", "短裤和凉鞋会露出腿和脚，靠近火很不安全。"],
            ["Pajamas are for bed. The text says helmets and thick coats.", "睡衣是睡觉穿的，文章说的是头盔和厚外套。"],
          ],
        ),
      ],
    ),
    passage(
      "snow",
      t("Snow", "雪"),
      `Snow falls when it is very cold. Snow is made of tiny bits of ice called snowflakes. Every snowflake has six sides.

Snow is white and soft. You can make a snowman with it!

When the sun comes out and the air gets warm, the snow melts. It turns into water and runs away.`,
      [kinds],
      [
        ask(
          ["When does snow fall?", "什么时候会下雪？"],
          ["When it is very cold", "天很冷的时候"],
          [
            ["When it is very hot", "天很热的时候"],
            ["When the sun is out", "出太阳的时候"],
            ["When it is windy", "刮风的时候"],
          ],
          ["The text begins: *Snow falls when it is very cold.*", "文章一开头就说：*天很冷的时候会下雪。*"],
          [
            ["When it is hot, snow melts. It does not fall.", "天热的时候雪会融化，不会下雪。"],
            ["When the sun comes out, the snow melts. It does not fall.", "太阳出来时雪会融化，不会下雪。"],
            ["The text does not talk about wind. Snow falls when it is cold.", "文章没讲风，天冷才会下雪。"],
          ],
        ),
        ask(
          ["How many sides does a snowflake have?", "一片雪花有几条边？"],
          ["Six", "六条"],
          [
            ["Four", "四条"],
            ["Three", "三条"],
            ["Eight", "八条"],
          ],
          ["The text says: *Every snowflake has six sides.*", "文章说：*每一片雪花都有六条边。*"],
          [
            ["Four sides make a square, but a snowflake has six.", "四条边是正方形，雪花有六条边。"],
            ["Three sides make a triangle, but a snowflake has six.", "三条边是三角形，雪花有六条边。"],
            ["Eight is too many. The text says six.", "八条太多了，文章说的是六条。"],
          ],
        ),
        ask(
          ["What happens to snow when the air gets warm?", "天气变暖时，雪会怎样？"],
          ["It melts into water", "融化成水"],
          [
            ["It turns into ice", "变成冰"],
            ["It gets bigger", "变得更大"],
            ["It turns blue", "变成蓝色"],
          ],
          ["When the air gets warm, the snow melts. It turns into water and runs away.", "天气变暖时，雪就融化了，变成水流走。"],
          [
            ["Snow is made of ice already. When it is warm, it turns to water.", "雪本来就是冰做的，天暖时它会变成水。"],
            ["Warm air makes snow go away, not grow bigger.", "暖空气会让雪消失，不会让它变大。"],
            ["Snow is white. It does not turn blue. It melts.", "雪是白色的，不会变蓝，它会融化。"],
          ],
        ),
      ],
    ),
  ],
};

/** readingUnitsK are the reading units of kindergarten. */
export const readingUnitsK: readonly ReadingUnitDef[] = [storiesK, factsK];
