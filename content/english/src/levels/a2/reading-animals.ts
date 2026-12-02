// The reading unit of the A2 theme Animals and Pets: pets at home, wild animals and farms, with the past
// continuous and sentences joined by because, but and so.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const passage = passageMaker(readingWords, [
  "a2-words-pets",
  "a2-words-wildlife",
  "a2-words-animal-life",
  "a2-words-farm-and-care",
  "past-continuous",
  "coordinating-conjunctions",
  "expanding-with-because-but-so",
]);

/** readingAnimals is the reading unit of the theme Animals and Pets. */
export const readingAnimals: ReadingUnitDef = {
  id: "a2-reading-animals",
  title: t("Animals and Pets", "动物和宠物"),
  passages: [
    passage({
      id: "a2-animals-choosing-a-pet",
      title: ["Choosing a Pet", "挑选宠物"],
      body: `Do you want a pet? Before you decide, think carefully, because a pet needs a lot of care.

Dogs are friendly and fun, but they need a lot of time. You have to walk them every day, so a dog is not a good pet for a busy family. Cats are easier. They can stay alone during the day, but they need space to move and windows to look out of.

Small animals are good for children. A hamster is cheap and quiet, but it sleeps during the day and wakes up at night, so it is not much fun after school. Fish are beautiful and easy to feed, but you can't hold them or play with them.

Turtles live for a very long time. Some live for fifty years or more! So if you get a turtle, it may still be with you when you are old.

Parrots are interesting, because some of them can say words. But they can be very loud, so your neighbors may not be happy.

Every pet needs food, water, a clean home and love. Get the one that is right for your family.`,
      grammar: ["coordinating-conjunctions", "expanding-with-because-but-so"],
      questions: [
        [
          ["Why is a dog not a good pet for a busy family?", "为什么狗不适合忙碌的家庭？"],
          ["You have to walk it every day", "你每天都得遛它"],
          [
            ["It is too loud", "它太吵了"],
            ["It is too expensive", "它太贵了"],
          ],
          [
            'The passage says: "You have to walk them every day, so a dog is not a good pet for a busy family."',
            "so 前面就是原因：狗每天都要遛，需要很多时间。",
          ],
        ],
        [
          ["What is the problem with a hamster?", "仓鼠有什么问题？"],
          ["It sleeps during the day", "它白天睡觉"],
          [
            ["It is very loud", "它很吵"],
            ["It lives for fifty years", "它能活五十年"],
          ],
          [
            'The passage says: "it sleeps during the day and wakes up at night, so it is not much fun after school."',
            "仓鼠白天睡觉、晚上醒来，所以放学后和它玩不了多少。活五十年的是乌龟。",
          ],
        ],
        [
          ["How long can some turtles live?", "有些乌龟能活多久？"],
          ["Fifty years or more", "五十年或更久"],
          [
            ["Five years", "五年"],
            ["Ten years", "十年"],
          ],
          ['The passage says: "Some live for fifty years or more!"', "文中说有些乌龟能活五十年或更久，你老了它可能还在。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-how-a-bird-builds-its-nest",
      title: ["How a Bird Builds Its Nest", "鸟怎样筑巢"],
      body: `In spring many birds build nests. A nest is a home for their eggs and, later, for their babies.

Birds don't have hands, so they build with their beaks and their feet. First the bird finds a safe place: a branch high in a tree, a corner under a roof or a bush with sharp leaves. Then it collects small pieces of grass, leaves and wood. It flies to the place hundreds of times, with one small piece in its beak each time.

The bird puts the pieces around itself and turns its body again and again, so the nest is just the right size for its body. In the center many birds put soft things, like dry grass, fur from other animals or even hair.

A small bird can build a nest in about a week. Then it lays its eggs, sits on them and keeps them warm. While it is sitting on the eggs, the other parent often brings it food.`,
      grammar: ["present-simple", "coordinating-conjunctions"],
      questions: [
        [
          ["What do birds build their nests with?", "鸟用什么筑巢？"],
          ["Their beaks and their feet", "嘴和脚"],
          [
            ["Their wings", "翅膀"],
            ["Their tails", "尾巴"],
          ],
          ['The passage says: "Birds don\'t have hands, so they build with their beaks and their feet."', "鸟没有手，所以用嘴和脚来筑巢。"],
        ],
        [
          ["How long does a small bird need to build a nest?", "一只小鸟筑一个巢要多长时间？"],
          ["About a week", "大约一周"],
          [
            ["About a day", "大约一天"],
            ["About a month", "大约一个月"],
          ],
          ['The passage says: "A small bird can build a nest in about a week."', "文中说小鸟大约一周就能筑好巢。"],
        ],
        [
          ["What does the other parent often do while one bird sits on the eggs?", "一只鸟孵蛋时，另一只常常做什么？"],
          ["It brings food", "带来食物"],
          [
            ["It builds a second nest", "再筑一个巢"],
            ["It sits on the eggs too", "也坐在蛋上"],
          ],
          [
            'The passage says: "While it is sitting on the eggs, the other parent often brings it food."',
            "一只鸟孵蛋时，另一只常常给它带食物。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-fox-in-the-garden",
      title: ["The Fox in the Garden", "花园里的狐狸"],
      body: `Last night I was reading in bed when I heard something in the garden. It was about eleven o'clock. I went to the window and looked out.

A fox was standing on the grass in the light of the moon. It was red, with a long, beautiful tail. It was eating from the bowl of our cat, Coco.

While the fox was eating, Coco came out of the house. I was scared, because foxes can bite. But Coco didn't run, and the fox didn't chase her. They looked at each other for a long moment. Then the fox turned and jumped over the fence into the dark.

In the morning I told my parents. Dad laughed. "Foxes live in many cities now," he said. "They come at night because people leave food outside, so they don't have to hunt."

Now we feed Coco in the kitchen, not outside. But I still look out of the window every night. I hope the fox comes back.`,
      grammar: ["past-continuous", "expanding-with-because-but-so"],
      names: ["Coco"],
      questions: [
        [
          ["What was the writer doing when the story started?", "故事开始时作者在做什么？"],
          ["Reading in bed", "在床上看书"],
          [
            ["Sleeping", "睡觉"],
            ["Eating dinner", "吃晚饭"],
          ],
          [
            'The first sentence says: "Last night I was reading in bed when I heard something in the garden."',
            "was reading 表示当时正在看书，这时听到了花园里的声音。",
          ],
        ],
        [
          ["What was the fox eating?", "狐狸在吃什么？"],
          ["Food from the cat's bowl", "猫碗里的食物"],
          [
            ["A bird", "一只鸟"],
            ["Bread from the kitchen", "厨房里的面包"],
          ],
          ['The passage says: "It was eating from the bowl of our cat, Coco."', "狐狸在吃猫咪可可碗里的食物。"],
        ],
        [
          ["Why do foxes come into cities, says Dad?", "爸爸说狐狸为什么来城市？"],
          ["People leave food outside", "人们把食物放在外面"],
          [
            ["They are scared of the forest", "它们害怕森林"],
            ["They like to play with cats", "它们喜欢和猫玩"],
          ],
          [
            'Dad says: "They come at night because people leave food outside, so they don\'t have to hunt."',
            "因为人们把食物放在外面，狐狸不用捕猎就有吃的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-life-on-a-goat-farm",
      title: ["Life on a Goat Farm", "山羊农场的生活"],
      body: `My aunt Sofia has a goat farm in the hills. Last summer I stayed there for two weeks.

Every day started at six o'clock. First we fed the goats and gave them fresh water. Then my aunt got milk from them. She has forty goats, so it took two hours! After breakfast we took the goats to the fields. They climbed on the rocks and ate grass, leaves and even the flowers of the neighbors.

Goats are funny animals. They want to taste everything: paper, clothes, even my hat! One day a young goat jumped over the fence, and we chased it for an hour.

The farm also has hens, two donkeys and a big dog. The dog protects the goats from wolves, because there are still a few wolves in the hills.

In the evening I was tired but happy. The best moment was when a baby goat was born. It was tiny and wet, but after an hour it could stand. I gave it a name: Star.`,
      grammar: ["past-simple-irregular", "could-for-past-ability"],
      names: ["Sofia"],
      questions: [
        [
          ["How many goats does Aunt Sofia have?", "索菲亚姑姑有多少只山羊？"],
          ["Forty", "四十只"],
          [
            ["Two", "两只"],
            ["Fourteen", "十四只"],
          ],
          ['The passage says: "She has forty goats, so it took two hours!"', "她有四十只山羊，所以挤奶要两个小时。"],
        ],
        [
          ["What happened one day?", "有一天发生了什么事？"],
          ["A young goat jumped over the fence", "一只小山羊跳过了围栏"],
          [
            ["A wolf came to the farm", "一只狼来到了农场"],
            ["A donkey ran into the hills", "一头驴跑进了山里"],
          ],
          [
            'The passage says: "One day a young goat jumped over the fence, and we chased it for an hour."',
            "一只小山羊跳过围栏，他们追了一个小时。",
          ],
        ],
        [
          ["Why does the farm have a big dog?", "农场为什么养一只大狗？"],
          ["To protect the goats from wolves", "保护山羊不被狼伤害"],
          [
            ["To play with the children", "陪孩子们玩"],
            ["To find the eggs of the hens", "找母鸡下的蛋"],
          ],
          [
            'The passage says: "The dog protects the goats from wolves, because there are still a few wolves in the hills."',
            "山里还有几只狼，所以狗要保护山羊。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-why-whales-sing",
      title: ["Why Whales Sing", "鲸为什么唱歌"],
      body: `Whales are the biggest animals on earth. Some of them are longer than two buses. They live in the ocean, but they are not fish. They need air, so they come up to get it.

Some whales sing. Their songs are long, and some go on for twenty minutes or more. The songs travel very far under the water, so other whales can hear them from very far.

Why do they sing? People who watch whales think there are a few reasons. Whales may sing to find each other in the dark ocean. Some songs may help them find food. And some whales may sing to find a partner.

The most interesting thing is that all the whales in a group sing the same song, and every year the song is a little different. They learn new parts from each other, like people who learn a new song from their friends.

We still don't know everything about whale songs. Perhaps one day we will understand them.`,
      grammar: ["comparatives-and-superlatives", "expanding-with-because-but-so"],
      questions: [
        [
          ["Why do whales come up to the top of the water?", "鲸为什么要浮到水面？"],
          ["They need air", "它们需要空气"],
          [
            ["They want to sing", "它们想唱歌"],
            ["They eat birds", "它们吃鸟"],
          ],
          ['The passage says: "They need air, so they come up to get it."', "鲸不是鱼，需要呼吸空气，所以要浮上来。"],
        ],
        [
          ["What is one reason that whales sing?", "鲸唱歌的一个原因是什么？"],
          ["To find each other in the dark ocean", "在黑暗的海洋里找到彼此"],
          [
            ["To sleep better", "为了睡得更好"],
            ["To make sharks go away", "为了赶走鲨鱼"],
          ],
          ['The passage says: "Whales may sing to find each other in the dark ocean."', "文中给出的原因有：找到彼此、找食物、找伴侣。"],
        ],
        [
          ["What is interesting about the songs of a group?", "一群鲸的歌有什么有趣的地方？"],
          ["They all sing the same song, and it changes a little every year", "它们唱同一首歌，而且每年都有点不同"],
          [
            ["They sing only at night", "它们只在夜里唱"],
            ["Their song never changes", "它们的歌从来不变"],
          ],
          [
            'The passage says: "all the whales in a group sing the same song, and every year the song is a little different."',
            "同一群鲸唱同一首歌，并且互相学习新的部分，所以每年都有点不同。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-a-puppys-first-week",
      title: ["A Puppy's First Week", "小狗的第一周"],
      body: `Monday: Our new puppy came home today! He is eight weeks old, brown and white, with big soft ears. We called him Biscuit. He was scared in the car, so I held him all the way home.

Tuesday: Biscuit cried all night. Mom says he misses his mother. I put an old T-shirt of mine in his bed, and he slept better.

Wednesday: Biscuit bit my favorite shoes! Dad said all puppies do it, because their teeth hurt. We bought him some toys to bite.

Thursday: We took Biscuit to the vet. She checked his ears, his eyes and his teeth. He is healthy! She said we should feed him four small meals a day.

Friday: I tried to teach Biscuit to sit. He didn't understand, but he was very happy when I gave him a small piece of chicken.

Saturday: Biscuit sat! Only once, but he did it!

Sunday: Biscuit played in the garden all morning and slept all afternoon. He is part of our family now.`,
      grammar: ["past-simple-irregular", "expanding-with-because-but-so"],
      names: ["Biscuit"],
      questions: [
        [
          ["Why did Biscuit cry all night, says Mom?", "妈妈说饼干为什么哭了一夜？"],
          ["He misses his mother", "他想妈妈"],
          [
            ["He is hungry", "他饿了"],
            ["He is ill", "他病了"],
          ],
          ['Tuesday says: "Mom says he misses his mother."', "妈妈说小狗想念它的妈妈。"],
        ],
        [
          ["What did the vet say?", "兽医说了什么？"],
          ["Feed him four small meals a day", "每天喂他四顿小餐"],
          [
            ["He is not healthy", "他不健康"],
            ["Give him a lot of chicken", "多给他吃鸡肉"],
          ],
          ['Thursday says: "She said we should feed him four small meals a day."', "兽医说小狗很健康，应该每天喂四顿小餐。"],
        ],
        [
          ["What happened on Saturday?", "星期六发生了什么？"],
          ["Biscuit sat for the first time", "饼干第一次坐下了"],
          [
            ["Biscuit bit the shoes", "饼干咬了鞋"],
            ["Biscuit went to the vet", "饼干去看了兽医"],
          ],
          ['Saturday says: "Biscuit sat! Only once, but he did it!"', "星期五他还学不会，星期六终于坐下了一次。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-bees-at-work",
      title: ["Bees at Work", "忙碌的蜜蜂"],
      body: `A bee is small, but it works very hard. In summer a bee lives for only about six weeks, and it works for almost all of that time.

Bees live in large groups. A group can have more bees than there are people in a small town, and every bee has a job. One big bee lays all the eggs. Young bees clean, feed the babies and make honey. Older bees fly out to find flowers.

When a bee finds good flowers, it flies back home and does a dance. The dance tells the other bees where the flowers are and how far they are. Isn't that interesting?

Bees are very important for people. When they go from flower to flower, they carry tiny bits of each flower to the next one. This helps plants make fruit and seeds. Without bees, we couldn't have many fruits and vegetables, like apples and tomatoes.

Today there are not as many bees as before, so many people plant flowers in their gardens to help them.`,
      grammar: ["coordinating-conjunctions", "comparatives-and-superlatives"],
      questions: [
        [
          ["What does a bee's dance tell the other bees?", "蜜蜂的舞蹈告诉其他蜜蜂什么？"],
          ["Where the flowers are and how far they are", "花在哪里、有多远"],
          [
            ["That it is tired", "它累了"],
            ["That a bird is coming", "有鸟来了"],
          ],
          [
            'The passage says: "The dance tells the other bees where the flowers are and how far they are."',
            "蜜蜂找到好花后回家跳舞，告诉同伴花的位置和距离。",
          ],
        ],
        [
          ["How long does a bee live in summer?", "夏天一只蜜蜂能活多久？"],
          ["About six weeks", "大约六周"],
          [
            ["About a year", "大约一年"],
            ["About two days", "大约两天"],
          ],
          ['The passage says: "In summer a bee lives for only about six weeks."', "文中说夏天的蜜蜂只能活大约六周。"],
        ],
        [
          ["Why are bees important for people?", "蜜蜂为什么对人类很重要？"],
          ["They help plants make fruit and seeds", "帮助植物结果实和种子"],
          [
            ["They make milk", "它们产奶"],
            ["They eat all the ants", "它们吃掉所有蚂蚁"],
          ],
          [
            'The passage says: "This helps plants make fruit and seeds. Without bees, we couldn\'t have many fruits and vegetables."',
            "蜜蜂在花之间传送花粉，帮助植物结果，没有它们就没有很多水果蔬菜。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-night-the-hamster-escaped",
      title: ["The Night the Hamster Escaped", "仓鼠逃跑的那一夜"],
      body: `Last Friday I was sleeping when something woke me up. It was three o'clock in the morning, and something was moving under my bed.

I turned on the light. The door of the hamster cage was open, and Peanut, my hamster, wasn't there! I looked under the bed, but he was gone.

I woke up my parents. Dad looked behind the sofa, while Mom looked in the kitchen cupboards. I was very worried. Peanut is tiny, and our cat, Max, loves to chase small animals.

For an hour we looked in every room. Then Mom said, "Listen!" Something was moving in the bag of rice in the kitchen. We opened it, and there was Peanut, eating rice! He looked very happy, and he didn't want to leave.

I put him back in his cage and closed the door carefully. Now I check the door of the cage every night before I go to bed. And we keep the rice on a high shelf.`,
      grammar: ["past-continuous", "past-simple-irregular"],
      names: ["Peanut", "Max"],
      questions: [
        [
          ["What time did the writer wake up?", "作者几点醒的？"],
          ["Three o'clock in the morning", "凌晨三点"],
          [
            ["Eleven o'clock at night", "夜里十一点"],
            ["Six o'clock in the morning", "早上六点"],
          ],
          ['The passage says: "It was three o\'clock in the morning."', "作者凌晨三点被床底下的动静弄醒了。"],
        ],
        [
          ["Why was the writer worried?", "作者为什么担心？"],
          ["Peanut is tiny, and the cat chases small animals", "花生很小，而猫喜欢追小动物"],
          [
            ["Peanut was ill", "花生生病了"],
            ["Dad was angry", "爸爸生气了"],
          ],
          [
            'The passage says: "Peanut is tiny, and our cat, Max, loves to chase small animals."',
            "仓鼠很小，家里的猫又爱追小动物，所以作者很担心。",
          ],
        ],
        [
          ["Where was Peanut?", "花生在哪里？"],
          ["In the bag of rice", "在米袋里"],
          [
            ["Under the bed", "在床底下"],
            ["Behind the sofa", "在沙发后面"],
          ],
          [
            'The passage says: "Something was moving in the bag of rice... and there was Peanut, eating rice!"',
            "他们在厨房的米袋里找到了正在吃米的花生。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-panda-and-its-bamboo",
      title: ["The Panda and Its Bamboo", "大熊猫和竹子"],
      body: `The panda is one of the most famous animals in the world. It lives only in China, in the forests of a few high mountains. It is easy to recognize because of its black and white fur.

A panda eats almost nothing but bamboo. Bamboo is not very good food, so a panda must eat a lot of it. An adult panda can eat more than twelve kilos of bamboo in a day. It spends ten to sixteen hours a day eating! The rest of the time, it usually sleeps.

A baby panda is very small when it is born. It weighs only about one hundred grams, less than an apple. It is pink and has almost no fur, and it cannot see. Its mother holds it close and keeps it warm. After a few weeks, its black and white fur appears.

In the past, people cut down many of the forests where pandas lived, so the number of pandas went down. Then China created many nature parks to protect them, and people planted new bamboo forests. Today there are more wild pandas than there were forty years ago. But pandas still need our help, and scientists are working hard to keep them safe.`,
      questions: [
        [
          ["How long does a panda spend eating each day?", "熊猫每天花多长时间吃东西？"],
          ["Ten to sixteen hours", "十到十六个小时"],
          [
            ["About two hours", "大约两个小时"],
            ["Twelve hours at night only", "只在夜里吃十二个小时"],
          ],
          ['"It spends ten to sixteen hours a day eating!"', "它每天要花十到十六个小时吃东西！"],
        ],
        [
          ["What is a baby panda like when it is born?", "熊猫宝宝刚出生时是什么样子？"],
          ["Small, pink and unable to see", "很小，粉红色，看不见东西"],
          [
            ["Black and white, and as big as a cat", "黑白相间，像猫一样大"],
            ["Able to eat bamboo at once", "一出生就能吃竹子"],
          ],
          [
            '"It weighs only about one hundred grams ... It is pink and has almost no fur, and it cannot see."',
            "它只有大约一百克重……全身粉红，几乎没毛，也看不见。",
          ],
        ],
        [
          ["Why did the number of pandas go down in the past?", "过去熊猫数量为什么减少了？"],
          ["People cut down many of the forests where they lived", "人们砍掉了它们生活的许多森林"],
          [
            ["Pandas stopped eating bamboo", "熊猫不再吃竹子了"],
            ["Too many pandas moved to other countries", "太多熊猫搬到了别的国家"],
          ],
          [
            '"In the past, people cut down many of the forests where pandas lived, so the number of pandas went down."',
            "过去人们砍掉了熊猫生活的许多森林，所以熊猫数量减少了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-father-penguins",
      title: ["Father Penguins", "企鹅爸爸"],
      body: `Antarctica is the coldest place on Earth. In winter, it can be forty degrees below zero, and strong winds blow across the ice. Most animals leave. But one kind of bird stays: the emperor penguin.

Emperor penguins are the biggest penguins in the world. They are about one meter tall. At the start of winter, the mother lays one egg. Then she gives the egg to the father very carefully. If the egg stays on the ice for long, it will freeze.

The mother then walks a long way to the sea to find food. The father stays behind. He holds the egg on top of his feet and covers it with warm skin from his stomach. For about two months, he stands like this and eats nothing at all.

To stay warm, thousands of fathers stand very close together in a big group. They take turns. The birds on the outside slowly move to the middle, where it is warmer, and the birds in the middle move to the outside.

When the baby comes out of the egg, the mother comes back with food in her stomach for it. The father, who is now very thin, can finally walk to the sea to eat.`,
      names: ["Antarctica"],
      questions: [
        [
          ["What does the mother penguin do after she lays the egg?", "企鹅妈妈下蛋后做什么？"],
          ["She gives the egg to the father and goes to the sea for food", "她把蛋交给爸爸，然后去海里找食物"],
          [
            ["She sits on the egg for two months", "她在蛋上坐两个月"],
            ["She puts the egg on the ice and leaves", "她把蛋放在冰上就走了"],
          ],
          [
            '"Then she gives the egg to the father ... The mother then walks a long way to the sea to find food."',
            "然后她把蛋交给爸爸……接着企鹅妈妈走很远的路去海里找食物。",
          ],
        ],
        [
          ["How does the father keep the egg warm?", "企鹅爸爸怎样给蛋保暖？"],
          ["He holds it on his feet and covers it with skin from his stomach", "他把蛋放在脚上，用肚子上的皮盖住"],
          [
            ["He keeps it in a nest of grass", "他把蛋放在草做的窝里"],
            ["He gives it to another father", "他把蛋交给另一只企鹅爸爸"],
          ],
          [
            '"He holds the egg on top of his feet and covers it with warm skin from his stomach."',
            "他把蛋放在脚背上，用肚子上温暖的皮盖住它。",
          ],
        ],
        [
          ["Why do the fathers take turns in the group?", "企鹅爸爸们为什么在群里轮换位置？"],
          ["So every bird can spend some time in the warm middle", "让每只企鹅都能到温暖的中间待一会儿"],
          [
            ["So they can look for food on the ice", "好在冰上找食物"],
            ["So the mothers can find them more easily", "好让妈妈们更容易找到它们"],
          ],
          ['"The birds on the outside slowly move to the middle, where it is warmer."', "外圈的企鹅慢慢移到更暖和的中间。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-how-ants-work-together",
      title: ["How Ants Work Together", "蚂蚁怎样合作"],
      body: `An ant is very small, but ants are some of the most successful animals on Earth. They live almost everywhere, from forests to deserts to cities. Their secret is teamwork.

Most ants live in large groups. A group can have thousands, or even millions, of ants. Each group has a queen. Her only job is to lay eggs. All the other ants have jobs too. Some look after the eggs and the babies. Some build and clean the nest. Others go out to find food.

When an ant finds food, it goes back to the nest and leaves a smell on the ground. Other ants follow the smell to the food, like a road on a map. As more ants carry food back, the smell becomes stronger, so even more ants come. That is why you often see ants walking in a long line.

Ants are also very strong for their size. An ant can carry things much heavier than its own body. When something is too big for one ant, a group of ants carries it together.

Scientists study ants to learn about teamwork. Some even use ideas from ants to find the best roads for trucks and to help robots work together.`,
      questions: [
        [
          ["What is the only job of the queen?", "蚁后唯一的工作是什么？"],
          ["To lay eggs", "产卵"],
          [
            ["To find food", "寻找食物"],
            ["To build the nest", "筑巢"],
          ],
          ['"Each group has a queen. Her only job is to lay eggs."', "每个群体都有一只蚁后，她唯一的工作就是产卵。"],
        ],
        [
          ["How do other ants find the food?", "其他蚂蚁怎样找到食物？"],
          ["They follow a smell on the ground", "它们循着地上的气味走"],
          [
            ["They watch the sun", "它们看太阳"],
            ["They listen to the queen", "它们听蚁后的话"],
          ],
          [
            '"It goes back to the nest and leaves a smell on the ground. Other ants follow the smell to the food."',
            "它回巢时在地上留下气味，其他蚂蚁循着气味找到食物。",
          ],
        ],
        [
          ["What do ants do when something is too big for one ant?", "东西太大一只蚂蚁搬不动时，蚂蚁们怎么做？"],
          ["A group of ants carries it together", "一群蚂蚁一起搬"],
          [
            ["They leave it and look for something smaller", "丢下它去找小一点的"],
            ["They call the queen to help", "叫蚁后来帮忙"],
          ],
          ['"When something is too big for one ant, a group of ants carries it together."', "东西太大一只蚂蚁搬不动时，一群蚂蚁会一起搬。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-animals-in-winter",
      title: ["Animals in Winter", "动物怎样过冬"],
      body: `Winter is a hard time for many animals. It is cold, the days are short, and there is not much food. Animals have different ways to survive.

Some animals leave. Many birds fly to warmer places before winter comes. Every spring, they come back to the same places, sometimes even to the same nests. Some whales also swim to warmer seas.

Some animals sleep. Bears eat a lot in autumn to get fat. Then they go into a cave or a hole and sleep for most of the winter. Their hearts beat much more slowly, so they use very little energy. Some frogs and snakes also stay still all winter, under the ground or under water.

Some animals change. Some foxes and rabbits in very cold places have brown fur in summer, but in winter their fur turns white. This helps them hide in the snow.

Some animals get ready. Some mice collect seeds in autumn and hide them in safe places. In winter, they come back and eat them. Bees stay in their home and eat the honey they made in summer.

You can help animals in winter too. Put out water and seeds for birds, and never wake up an animal that is sleeping.`,
      questions: [
        [
          ["Why do bears eat a lot in autumn?", "熊为什么在秋天吃很多东西？"],
          ["To get fat before they sleep for the winter", "为冬眠前长胖"],
          [
            ["Because there is no food in autumn", "因为秋天没有食物"],
            ["To fly to warmer places", "为飞往暖和的地方"],
          ],
          [
            '"Bears eat a lot in autumn to get fat. Then they go into a cave or a hole and sleep for most of the winter."',
            "熊在秋天吃很多来长胖，然后钻进山洞或洞穴里睡过大半个冬天。",
          ],
        ],
        [
          ["How does white fur help some foxes and rabbits?", "白色的毛对一些狐狸和兔子有什么帮助？"],
          ["It helps them hide in the snow", "帮它们藏身在雪中"],
          [
            ["It helps them fly to the south", "帮它们飞往南方"],
            ["It helps them find seeds", "帮它们找种子"],
          ],
          ['"In winter their fur turns white. This helps them hide in the snow."', "冬天它们的毛变成白色，这帮它们藏在雪里。"],
        ],
        [
          ["What do bees eat in winter?", "蜜蜂冬天吃什么？"],
          ["The honey they made in summer", "夏天酿的蜂蜜"],
          [
            ["Seeds that mice hide", "老鼠藏的种子"],
            ["Flowers under the snow", "雪下的花"],
          ],
          ['"Bees stay in their home and eat the honey they made in summer."', "蜜蜂待在家里，吃夏天酿的蜂蜜。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-elephants-remember",
      title: ["Elephants Remember", "大象记性好"],
      body: `There is an old saying in English: "An elephant never forgets." It is almost true.

Elephants are the biggest animals on land. They have very big brains, and they are very clever. They live in big families of mothers, daughters, aunts and babies. The leader of the family is usually the oldest mother. Sometimes she is fifty or sixty years old.

The old leader remembers a lot. In the dry season, there is no rain for months. But she knows where to find water. She may take her family to a lake or a river far away. She was there years before. So families with old leaders live through hard years better.

They also remember friends. They know the voices of other elephants, even after many years. This helps them find each other again.

They also seem to feel sad, just like us. When one of the family dies, the others often stay near the body for a long time. They touch it and stand quietly next to it. It looks as if they want to say goodbye.

Today, people in many countries are working hard to keep elephants safe and to protect the places where they live.`,
      questions: [
        [
          ["Who is usually the leader of an elephant family?", "象群的首领通常是谁？"],
          ["The oldest mother", "最年长的母象"],
          [
            ["The biggest father", "最大的公象"],
            ["The youngest baby", "最小的幼象"],
          ],
          ['"The leader of the family is usually the oldest mother."', "象群的首领通常是最年长的母象。"],
        ],
        [
          ["How does the old leader help her family in the dry season?", "旱季时，年长的首领怎样帮助象群？"],
          ["She remembers where to find water", "她记得哪里能找到水"],
          [
            ["She digs a new river", "她挖出一条新河"],
            ["She finds new friends for them", "她为它们找新朋友"],
          ],
          [
            '"In the dry season, there is no rain for months. But she knows where to find water."',
            "旱季几个月不下雨时，她记得到哪里找水。",
          ],
        ],
        [
          ["What do elephants often do when one of the family dies?", "象群中有一员死去时，大象们常常怎么做？"],
          ["They stay near the body for a long time", "它们在遗体旁待很久"],
          [
            ["They leave at once and never come back", "它们马上离开，再也不回来"],
            ["They call other families with loud voices", "它们大声呼唤别的象群"],
          ],
          [
            '"When one of the family dies, the others often stay near the body for a long time."',
            "象群中有一员死去时，其他大象常在遗体旁待很长时间。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-dogs-that-help-blind-people",
      title: ["Dogs That Help Blind People", "帮助盲人的狗"],
      body: `Most dogs are pets. But some dogs have important jobs. One of the most important is helping people who are blind.

These dogs are called guide dogs. A guide dog walks next to its owner and helps him or her to stay safe. It stops before steps and roads. It walks around things in the way, like bikes or holes. It can also find doors and seats.

Not every dog can become a guide dog. The dog must be calm, clever, healthy and friendly. When a puppy is about two months old, it goes to live with a volunteer family for about a year. The family teaches it to be polite and calm in busy places, like markets, buses and restaurants.

Then the dog goes to a special school. There, teachers train it for many months. Many dogs do not finish the training, and only the best ones become guide dogs.

If you see a guide dog at work, do not touch it, call it or give it food. The dog needs to focus on its job. The safety of its owner depends on it.

A guide dog usually works for seven or eight years. Then it stops working and lives a quiet life as a pet.`,
      questions: [
        [
          ["What does a guide dog do for its owner?", "导盲犬为主人做什么？"],
          ["It helps its owner to stay safe", "它帮助主人保证安全"],
          [
            ["It reads letters to its owner", "它给主人读信"],
            ["It cooks food for its owner", "它给主人做饭"],
          ],
          ['"A guide dog walks next to its owner and helps him or her to stay safe."', "导盲犬走在主人身边，帮助主人保证安全。"],
        ],
        [
          ["What does the volunteer family teach the puppy?", "志愿者家庭教小狗什么？"],
          ["To be polite and calm in busy places", "在热闹的地方要有礼貌、保持安静"],
          [
            ["To find doors and seats", "找门和座位"],
            ["To stop before roads", "在马路前停下"],
          ],
          [
            '"The family teaches it to be polite and calm in busy places, like markets, buses and restaurants."',
            "这家人教它在集市、公交车和餐馆等热闹的地方保持礼貌和安静。",
          ],
        ],
        [
          ["Why should you not touch a guide dog at work?", "为什么不要摸正在工作的导盲犬？"],
          ["It needs to focus on its job", "它需要专心工作"],
          [
            ["It may bite you", "它可能会咬你"],
            ["It is very ill", "它病得很重"],
          ],
          ['"The dog needs to focus on its job. The safety of its owner depends on it."', "狗需要专心工作，主人的安全全靠它。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-how-bats-find-food-in-the-dark",
      title: ["How Bats Find Food in the Dark", "蝙蝠怎样在黑暗中找食物"],
      body: `Bats are the only animals with fur that can really fly. Most bats sleep during the day, hanging by their feet in caves or trees. At night, they come out to look for food. Many bats eat insects, and one bat can eat hundreds of insects in an hour.

But how do they find tiny insects in the dark? They use their ears, not their eyes.

As a bat flies, it makes very high sounds. These sounds are so high that people cannot hear them. When the sounds hit something, like a tree or an insect, they come back to the bat. The bat listens to the sounds that come back. From them, it can tell where things are, how big they are and even which way they are moving. This helps it catch an insect in the air, even when it is very dark.

Some people think that bats are blind. This is not true. Bats can see, but at night their ears are more useful than their eyes.

Bats are very helpful to people. They eat many insects that eat the plants of farmers. Some bats that eat fruit also help new trees to grow, because they drop seeds in new places.`,
      questions: [
        [
          ["When do most bats look for food?", "大多数蝙蝠什么时候找食物？"],
          ["At night", "在夜里"],
          [
            ["In the morning", "在早上"],
            ["At noon", "在中午"],
          ],
          ['"At night, they come out to look for food."', "夜里它们出来找食物。"],
        ],
        [
          ["How does a bat know where an insect is?", "蝙蝠怎样知道虫子在哪里？"],
          ["It listens to its own high sounds when they come back", "它听自己发出的高音传回来的声音"],
          [
            ["It sees the insect with its big eyes", "它用大眼睛看见虫子"],
            ["It smells the insect from far away", "它从远处闻到虫子"],
          ],
          [
            '"When the sounds hit something ... they come back to the bat. The bat listens to the sounds that come back."',
            "声音碰到东西后会传回蝙蝠那里，蝙蝠就听这些传回来的声音。",
          ],
        ],
        [
          ["How do some fruit bats help new trees grow?", "一些吃果子的蝙蝠怎样帮助新树生长？"],
          ["They drop seeds in new places", "它们把种子带到新地方"],
          [
            ["They eat the insects on the trees", "它们吃树上的虫子"],
            ["They sleep in the trees", "它们睡在树上"],
          ],
          [
            '"Some bats that eat fruit also help new trees to grow, because they drop seeds in new places."',
            "一些吃果子的蝙蝠还能帮新树生长，因为它们会把种子撒到新地方。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-clever-dolphins",
      title: ["Clever Dolphins", "聪明的海豚"],
      body: `Dolphins live in seas and in some rivers. They look like fish, but they are not fish. They need air, so they come up to the top of the water to take a breath through a hole on top of their heads. Mothers feed their babies with milk.

Dolphins are some of the cleverest animals in the world. They have big brains, and they can learn quickly. Scientists have found many interesting things about them.

Dolphins live in groups and work together. Some groups catch fish as a team. They swim around a group of fish in a circle, so the fish cannot get away. Then they take turns to eat.

Dolphins talk to each other with many different sounds. Each dolphin has its own special sound, like a name. Other dolphins use this sound to call it.

Some dolphins even use tools. In one part of Australia, some dolphins put soft things from the sea floor on their noses. This protects their noses when they look for food in the sand.

Dolphins can also recognize themselves in a mirror. Very few animals can do this.

Today, some dolphins are in danger because of plastic and dirty water in the sea. We need to keep our seas clean to protect them.`,
      questions: [
        [
          ["How do dolphins get air?", "海豚怎样获得空气？"],
          ["They breathe through a hole on top of their heads", "它们通过头顶的一个孔呼吸"],
          [
            ["They get air from the water like fish", "它们像鱼一样从水里获得空气"],
            ["They never need air", "它们从不需要空气"],
          ],
          [
            '"They come up to the top of the water to take a breath through a hole on top of their heads."',
            "它们游到水面，用头顶的孔呼吸。",
          ],
        ],
        [
          ["How do some dolphins catch fish as a team?", "一些海豚怎样合作捕鱼？"],
          ["They swim around the fish in a circle", "它们围着鱼群游成一个圈"],
          [
            ["They wait on the sand", "它们在沙子上等待"],
            ["They use their special names", "它们用自己特别的名字"],
          ],
          ['"They swim around a group of fish in a circle, so the fish cannot get away."', "它们绕着鱼群游成一圈，鱼就逃不掉了。"],
        ],
        [
          ["Why do some dolphins in Australia put things on their noses?", "澳大利亚的一些海豚为什么在鼻子上放东西？"],
          ["To protect their noses when they look for food in the sand", "在沙子里找食物时保护鼻子"],
          [
            ["To look beautiful to other dolphins", "让自己在别的海豚眼里更好看"],
            ["To call their friends", "呼唤朋友"],
          ],
          ['"This protects their noses when they look for food in the sand."', "这样在沙子里找食物时能保护它们的鼻子。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-sea-turtles-come-home",
      title: ["Sea Turtles Come Home", "海龟回家"],
      body: `Sea turtles are some of the oldest animals on Earth. There are seven types of sea turtle.

Sea turtles spend almost all their lives in the water. They can swim thousands of kilometers across the ocean. But female turtles do one very strange thing. When they are ready to lay eggs, many of them swim back to the same beach where they were born, even after twenty or thirty years. Scientists think they can feel the earth around them, a little like a map, and use this to find their way home.

The mother turtle comes out of the sea at night. She digs a hole in the sand with her back legs, lays about one hundred eggs, covers them and goes back to the sea. She never sees her babies.

About two months later, the baby turtles come out of the eggs. They are smaller than your hand. They run to the sea as fast as they can, often at night. Birds, crabs and fish try to catch them, so only a few grow up.

Today, most types of sea turtle are in danger. Plastic in the sea, boats and bright lights on beaches all hurt them. In many places, people now protect the beaches where turtles lay their eggs.`,
      names: ["Earth"],
      glossed: ["female", "crabs"],
      questions: [
        [
          ["Where do many female sea turtles lay their eggs?", "许多雌海龟在哪里产卵？"],
          ["On the same beach where they were born", "在它们出生的那片海滩上"],
          [
            ["In the middle of the ocean", "在大洋中间"],
            ["In rivers far from the sea", "在离海很远的河里"],
          ],
          [
            '"Many of them swim back to the same beach where they were born, even after twenty or thirty years."',
            "它们中的许多会游回自己出生的那片海滩，哪怕已经过了二三十年。",
          ],
        ],
        [
          ["How many eggs does a mother turtle lay?", "一只海龟妈妈产多少卵？"],
          ["About one hundred", "大约一百个"],
          [
            ["About ten", "大约十个"],
            ["About one thousand", "大约一千个"],
          ],
          [
            '"She digs a hole in the sand with her back legs, lays about one hundred eggs, covers them and goes back to the sea."',
            "她用后腿在沙里挖个坑，产下大约一百个卵，盖好后回到海里。",
          ],
        ],
        [
          ["Why do only a few baby turtles grow up?", "为什么只有少数小海龟能长大？"],
          ["Birds, crabs and fish try to catch them", "鸟、螃蟹和鱼都想抓它们"],
          [
            ["Their mothers do not feed them", "它们的妈妈不喂它们"],
            ["They cannot swim", "它们不会游泳"],
          ],
          ['"Birds, crabs and fish try to catch them, so only a few grow up."', "鸟、螃蟹和鱼都想抓它们，所以只有少数能长大。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-owls-hunt-at-night",
      title: ["Owls Hunt at Night", "夜里捕猎的猫头鹰"],
      body: `Owls are birds that live almost everywhere in the world, from cold forests to hot deserts. There are more than two hundred types. Most of them sleep during the day and hunt at night.

How can owls hunt in the dark? First, they have very big eyes, which help them to see in very little light. But their eyes cannot move like ours. So an owl turns its whole head instead. It can turn its head about three quarters of the way around!

Second, owls have amazing ears. Some owls can find a mouse under the snow only by listening to it. Their faces are round and flat, and they help to bring sound to their ears. In some owls, one ear is a little higher than the other. This helps them to know exactly where a sound comes from.

Third, owls fly almost without any sound. The edges of their wings are soft, so the air moves over them quietly. A mouse does not hear the owl until it is too late.

Owls usually eat mice, insects, small birds and fish. They often eat small animals whole.

Farmers often like owls, because one owl can eat more than a thousand mice in a year.`,
      glossed: ["edges"],
      questions: [
        [
          ["Why does an owl turn its whole head?", "猫头鹰为什么转动整个头？"],
          ["Its eyes cannot move", "它的眼睛不能转动"],
          [
            ["It wants to sleep", "它想睡觉"],
            ["It cannot hear well", "它听力不好"],
          ],
          [
            '"But their eyes cannot move like ours. So an owl turns its whole head instead."',
            "但它们的眼睛不能像我们的那样转动，所以猫头鹰转动整个头。",
          ],
        ],
        [
          ["Why does a mouse not hear the owl?", "老鼠为什么听不见猫头鹰？"],
          ["Owls fly almost without any sound", "猫头鹰飞行几乎没有声音"],
          [
            ["Mice cannot hear at all", "老鼠根本听不见"],
            ["Owls only hunt in the rain", "猫头鹰只在下雨时捕猎"],
          ],
          ['"Owls fly almost without any sound."', "猫头鹰飞行时几乎没有声音。"],
        ],
        [
          ["Why do farmers often like owls?", "农民为什么常常喜欢猫头鹰？"],
          ["One owl can eat more than a thousand mice a year", "一只猫头鹰一年能吃掉一千多只老鼠"],
          [
            ["Owls help to plant seeds", "猫头鹰帮忙播种"],
            ["Owls wake them up in the morning", "猫头鹰早上叫醒他们"],
          ],
          [
            '"Farmers often like owls, because one owl can eat more than a thousand mice in a year."',
            "农民常常喜欢猫头鹰，因为一只猫头鹰一年能吃掉一千多只老鼠。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-ships-of-the-desert",
      title: ["Ships of the Desert", "沙漠之舟"],
      body: `Camels are sometimes called the ships of the desert. For thousands of years, people have used them to carry things and people across hot, dry deserts in Africa, Arabia and Asia.

Camels are perfect for desert life. Many people think a camel keeps water in its hump, but this is not true. The hump is full of fat. When there is no food, the camel can use the fat for energy. A camel can go for a week or more without drinking. When it finds water, it can drink more than one hundred liters in about ten minutes!

Camels have long legs, so their bodies are far from the hot sand. They have big, wide feet that do not go down into the sand. They also have very long eyelashes and can close their noses, so the sand cannot get in during strong winds.

There are two main types of camel. Camels from Arabia have one hump. Camels from Asia have two humps. You can see camels with two humps in the deserts in the north-west of China, such as the Gobi.

Camels are still very important to many families today. People drink their milk, use their hair to make warm clothes, and ride them. Some countries even have camel races!`,
      names: ["Africa", "Arabia", "Asia", "Gobi"],
      glossed: ["camels", "camel", "hump", "humps", "liters", "eyelashes", "north-west"],
      questions: [
        [
          ["What is in the hump of a camel?", "骆驼的驼峰里是什么？"],
          ["Fat", "脂肪"],
          [
            ["Water", "水"],
            ["Sand", "沙子"],
          ],
          ['"The hump is full of fat."', "驼峰里全是脂肪。"],
        ],
        [
          ["Why can camels walk easily on sand?", "为什么骆驼能在沙子上轻松行走？"],
          ["They have big, wide feet", "它们有又大又宽的脚"],
          [
            ["They have small, hard feet", "它们的脚又小又硬"],
            ["They walk only at night", "它们只在夜里走"],
          ],
          ['"They have big, wide feet that do not go down into the sand."', "它们有又大又宽的脚，不会陷进沙子里。"],
        ],
        [
          ["How many humps do camels from Asia have?", "亚洲的骆驼有几个驼峰？"],
          ["Two", "两个"],
          [
            ["One", "一个"],
            ["Three", "三个"],
          ],
          ['"Camels from Asia have two humps."', "亚洲的骆驼有两个驼峰。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-from-egg-to-frog",
      title: ["From Egg to Frog", "从卵到青蛙"],
      body: `Frogs live on every continent except Antarctica. There are more than seven thousand types. But all frogs begin their lives in a very surprising way.

In spring, a mother frog lays hundreds or even thousands of eggs in a pond. The eggs are small and black, inside a soft, clear jelly. They stick together and float in the water.

After one or two weeks, tiny animals come out of the eggs. They are called tadpoles. A tadpole does not look like a frog at all. It looks more like a little fish, with a round head and a long tail. It lives only in the water and gets air from the water like a fish. It eats tiny plants.

Then, slowly, the tadpole begins to change. First, it grows back legs. Then it grows front legs. Its tail gets shorter and shorter. Its body changes inside too, so it can take in air. After about twelve to sixteen weeks, it becomes a young frog and can climb out of the water.

Adult frogs eat insects. They catch them with a long, sticky tongue that moves very fast.

But today, many types of frog are in danger, because of dirty water and the loss of the places where they live. Ponds are very important for them.`,
      names: ["Antarctica"],
      glossed: ["continent", "except", "jelly", "float", "tadpoles", "tadpole", "adult", "sticky", "tongue", "loss", "surprising"],
      questions: [
        [
          ["Where does a mother frog lay her eggs?", "青蛙妈妈在哪里产卵？"],
          ["In a pond", "在池塘里"],
          [
            ["In a tree", "在树上"],
            ["In the sand", "在沙子里"],
          ],
          ['"In spring, a mother frog lays hundreds or even thousands of eggs in a pond."', "春天，青蛙妈妈在池塘里产下几百甚至几千个卵。"],
        ],
        [
          ["What does a tadpole look like?", "蝌蚪长什么样？"],
          ["A little fish with a round head and a long tail", "像一条有圆脑袋和长尾巴的小鱼"],
          [
            ["A small frog with four legs", "一只有四条腿的小青蛙"],
            ["A small black bird", "一只小黑鸟"],
          ],
          ['"It looks more like a little fish, with a round head and a long tail."', "它更像一条小鱼，有圆圆的脑袋和长长的尾巴。"],
        ],
        [
          ["What grows first on a tadpole?", "蝌蚪先长出什么？"],
          ["Back legs", "后腿"],
          [
            ["Front legs", "前腿"],
            ["A long tongue", "长舌头"],
          ],
          ['"First, it grows back legs. Then it grows front legs."', "它先长后腿，再长前腿。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-spiders-and-their-silk",
      title: ["Spiders and Their Silk", "蜘蛛和蛛丝"],
      body: `Many people are afraid of spiders. But spiders are amazing animals, and most of them are not dangerous to people at all.

Spiders are not insects. Insects have six legs, but spiders have eight. There are about fifty thousand types of spider, and they live everywhere except Antarctica.

All spiders can make silk. The silk comes out of the back of their bodies. It starts as a liquid and becomes a thin, strong line in the air. For its size, spider silk is stronger than steel, and it can stretch a lot without breaking.

Many spiders use silk to make webs. A web is like a net. When a fly or another insect flies into it, the insect gets stuck. The spider feels the web move and runs to catch it.

Spiders also use silk in other ways. They use it to protect their eggs. Some baby spiders even use silk to fly! They let out a long line of silk, and the wind carries them far away.

Spiders are very useful for people. They eat huge numbers of insects, like flies and mosquitoes, every year. So next time you see a spider in your home, maybe you can let it live.`,
      names: ["Antarctica"],
      glossed: ["silk", "except", "liquid", "steel", "stretch", "webs", "web", "net", "stuck", "mosquitoes"],
      questions: [
        [
          ["How many legs do spiders have?", "蜘蛛有几条腿？"],
          ["Eight", "八条"],
          [
            ["Six", "六条"],
            ["Ten", "十条"],
          ],
          ['"Insects have six legs, but spiders have eight."', "昆虫有六条腿，蜘蛛有八条。"],
        ],
        [
          ["How strong is spider silk?", "蛛丝有多结实？"],
          ["For its size, it is stronger than steel", "按粗细算，它比钢还结实"],
          [
            ["It breaks very easily", "它很容易断"],
            ["It is as soft as water", "它像水一样软"],
          ],
          ['"For its size, spider silk is stronger than steel."', "按粗细比，蛛丝比钢还结实。"],
        ],
        [
          ["How can some baby spiders fly?", "一些小蜘蛛怎样飞起来？"],
          ["The wind carries them on a long line of silk", "风带着它们和一根长长的蛛丝飞走"],
          [
            ["They have small wings", "它们有小翅膀"],
            ["Birds carry them", "鸟儿带着它们"],
          ],
          ['"They let out a long line of silk, and the wind carries them far away."', "它们放出一根长长的丝，风就把它们带到远方。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-birds-that-talk",
      title: ["Birds That Talk", "会说话的鸟"],
      body: `Most birds can sing, but some birds can do something even more surprising: they can copy human words. The most famous talking birds are parrots.

There are more than three hundred and fifty types of parrot. Most of them live in warm forests in South America, Africa, Asia and Australia. They have strong, curved beaks that can break hard nuts.

Why do parrots copy sounds? In the wild, parrots live in big groups. They copy the calls of other parrots in their group, so they all sound the same. This helps them to stay together. When a parrot lives with people, it thinks the people are its group. So it copies our words.

Some parrots can learn hundreds of words. The African gray parrot is one of the best talkers. One famous African gray, Alex, lived with a scientist in America for thirty years. He learned more than one hundred words. He could also name colors and shapes and count to six.

Parrots are clever, but they are not easy pets. They need a lot of attention, space and toys. Some large parrots can live for more than fifty years, so a parrot might live longer than its owner! Before you buy one, think very carefully.`,
      names: ["Alex", "Africa", "Asia", "Australia", "African"],
      glossed: ["human", "parrots", "parrot", "curved", "beaks", "nuts", "wild", "talkers", "attention", "surprising"],
      questions: [
        [
          ["Why do parrots copy sounds in the wild?", "野生鹦鹉为什么模仿声音？"],
          ["So they all sound the same and stay together", "让大家声音一样，好待在一起"],
          [
            ["To scare other birds", "吓唬别的鸟"],
            ["To find food under the ground", "找地下的食物"],
          ],
          [
            '"They copy the calls of other parrots in their group, so they all sound the same. This helps them to stay together."',
            "它们模仿群里其他鹦鹉的叫声，让大家声音一样，这有助于它们待在一起。",
          ],
        ],
        [
          ["What could Alex do?", "亚历克斯会做什么？"],
          ["Name colors and shapes and count to six", "说出颜色和形状，数到六"],
          [
            ["Read books", "读书"],
            ["Sing more than fifty songs", "唱五十多首歌"],
          ],
          ['"He could also name colors and shapes and count to six."', "它还能说出颜色和形状，并能数到六。"],
        ],
        [
          ["Why should you think carefully before you buy a parrot?", "买鹦鹉前为什么要仔细考虑？"],
          ["It needs a lot of attention and can live for a very long time", "它需要很多照顾，而且寿命很长"],
          [
            ["It is very cheap", "它很便宜"],
            ["It cannot learn any words", "它学不会任何词"],
          ],
          [
            '"Some large parrots can live for more than fifty years, so a parrot might live longer than its owner!"',
            "一些大型鹦鹉能活五十多年，所以鹦鹉可能比主人活得还久！",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-looking-after-a-rabbit",
      title: ["Looking After a Rabbit", "照顾兔子"],
      body: `Rabbits are soft, quiet and very cute, so many families want one as a pet. But rabbits need more care than many people think.

First, rabbits need space. Many people keep them in small boxes, but this is not good for them. A rabbit needs a big home where it can stand up, jump and run. It also needs time outside its home every day to explore.

Second, food is very important. The main food of a rabbit should be dry grass, called hay. A rabbit should eat a pile of hay as big as its body every day. It can also eat some fresh green vegetables. Carrots are fine sometimes, but they have a lot of sugar, so only give a little. Rabbits also need clean water all the time.

Rabbit teeth never stop growing. Chewing hay keeps them short. Without enough hay, their teeth can get too long and hurt them.

Third, rabbits like company. In the wild, they live in big groups. A rabbit that lives alone can get bored and sad. Many experts say it is better to keep two rabbits together.

With good care, a pet rabbit can live for eight to twelve years. That is a long promise, so think carefully before you get one.`,
      glossed: ["cute", "explore", "hay", "pile", "chewing", "company", "wild", "bored", "experts"],
      questions: [
        [
          ["What should be the main food of a rabbit?", "兔子的主食应该是什么？"],
          ["Dry grass, called hay", "干草"],
          [
            ["Carrots", "胡萝卜"],
            ["Bread", "面包"],
          ],
          ['"The main food of a rabbit should be dry grass, called hay."', "兔子的主食应该是干草。"],
        ],
        [
          ["Why is hay important for rabbit teeth?", "为什么干草对兔子的牙齿很重要？"],
          ["Chewing hay keeps their teeth short", "嚼干草能让牙齿保持短"],
          [
            ["Hay makes their teeth white", "干草让牙齿变白"],
            ["Hay stops their teeth from growing", "干草让牙齿不再生长"],
          ],
          ['"Rabbit teeth never stop growing. Chewing hay keeps them short."', "兔子的牙齿一直在长，嚼干草能让它们保持短。"],
        ],
        [
          ["Why is it better to keep two rabbits together?", "为什么最好养两只兔子？"],
          ["A rabbit alone can get bored and sad", "一只兔子会无聊难过"],
          [
            ["Two rabbits eat less food", "两只兔子吃得更少"],
            ["One rabbit is too quiet", "一只兔子太安静"],
          ],
          ['"A rabbit that lives alone can get bored and sad."', "独自生活的兔子会无聊和难过。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-truth-about-sharks",
      title: ["The Truth About Sharks", "关于鲨鱼的真相"],
      body: `In many films, sharks are terrible monsters that hunt people. But the truth is very different.

Sharks have lived in the oceans for more than four hundred million years. That is much longer than trees! Today, there are more than five hundred types of shark. The biggest, the whale shark, can be more than twelve meters long. But it only eats tiny animals and plants, and it is gentle with divers.

Sharks have some amazing skills. Many can smell a small drop of blood in the water from far away. They can also feel tiny electric signals from the bodies of other animals. Many sharks lose thousands of teeth in their lives, but new ones always grow.

Are sharks dangerous to people? A few types, like the great white shark, can be. But shark attacks are very rare. Every year, only about five to ten people in the world are killed by sharks.

People are much more dangerous to sharks. Every year, people kill about one hundred million sharks. Many are caught for their fins, which are used in soup. Because sharks grow slowly and have few babies, many types are now in danger.

Sharks are important for the ocean. They eat sick and weak fish, which helps to keep the ocean healthy.`,
      glossed: ["sharks", "shark", "monsters", "truth", "gentle", "divers", "skills", "signals", "attacks", "rare", "fins"],
      questions: [
        [
          ["How long have sharks lived in the oceans?", "鲨鱼在海洋里生活了多久？"],
          ["More than four hundred million years", "四亿多年"],
          [
            ["About four thousand years", "大约四千年"],
            ["About forty years", "大约四十年"],
          ],
          ['"Sharks have lived in the oceans for more than four hundred million years."', "鲨鱼在海洋里已经生活了四亿多年。"],
        ],
        [
          ["What does the whale shark eat?", "鲸鲨吃什么？"],
          ["Tiny animals and plants", "微小的动物和植物"],
          [
            ["People", "人"],
            ["Big fish and birds", "大鱼和鸟"],
          ],
          ['"But it only eats tiny animals and plants, and it is gentle with divers."', "但它只吃微小的动植物，对潜水员也很温和。"],
        ],
        [
          ["Why are many types of shark in danger?", "为什么许多种类的鲨鱼面临危险？"],
          ["People kill many, and sharks grow slowly and have few babies", "人类大量捕杀，而鲨鱼生长慢、幼崽少"],
          [
            ["They eat too much plastic", "它们吃了太多塑料"],
            ["The oceans are too cold", "海洋太冷了"],
          ],
          [
            '"Because sharks grow slowly and have few babies, many types are now in danger."',
            "因为鲨鱼生长缓慢、幼崽很少，许多种类正面临危险。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-jumping-kangaroos",
      title: ["Jumping Kangaroos", "跳跃的袋鼠"],
      body: `Kangaroos are one of the most famous animals of Australia. They are found in the wild only in Australia and nearby islands. There are about forty to fifty million of them, more than the number of people in Australia!

Kangaroos do not walk or run like most animals. They jump on their big, strong back legs. They can move at more than fifty kilometers an hour, and one jump can be about eight meters long. Their long, thick tail helps them keep their balance.

Kangaroo mothers have a pocket of skin on their stomachs, called a pouch. When a baby kangaroo is born, it is only about the size of a bean. It cannot see, and it has no hair. It climbs into the pouch and stays there, drinking milk and growing. After about six months, it starts to look out of the pouch. It leaves the pouch for good at about eight to ten months old.

Kangaroos live in groups and eat grass and leaves. They usually rest in the heat of the day and eat in the evening and early morning.

Male kangaroos sometimes fight each other. They stand up on their tails and kick with their back legs, almost like boxers!`,
      names: ["Australia"],
      glossed: ["kangaroos", "kangaroo", "wild", "nearby", "balance", "pouch", "male", "boxers"],
      questions: [
        [
          ["How do kangaroos move fast?", "袋鼠怎样快速移动？"],
          ["They jump on their strong back legs", "用强壮的后腿跳跃"],
          [
            ["They run on four legs", "用四条腿跑"],
            ["They swim", "游泳"],
          ],
          ['"They jump on their big, strong back legs."', "它们用又大又壮的后腿跳跃。"],
        ],
        [
          ["How big is a baby kangaroo when it is born?", "小袋鼠出生时有多大？"],
          ["About the size of a bean", "大约一颗豆子那么大"],
          [
            ["About the size of a cat", "大约一只猫那么大"],
            ["About the size of a dog", "大约一只狗那么大"],
          ],
          ['"When a baby kangaroo is born, it is only about the size of a bean."', "小袋鼠出生时只有一颗豆子那么大。"],
        ],
        [
          ["When do kangaroos usually eat?", "袋鼠通常什么时候吃东西？"],
          ["In the evening and early morning", "傍晚和清晨"],
          [
            ["In the heat of the day", "一天中最热的时候"],
            ["Only at night", "只在夜里"],
          ],
          [
            '"They usually rest in the heat of the day and eat in the evening and early morning."',
            "它们通常在一天最热的时候休息，在傍晚和清晨进食。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-tallest-animal",
      title: ["The Tallest Animal", "最高的动物"],
      body: `Giraffes are the tallest animals in the world. An adult male can be more than five meters tall. That is as tall as a house with two floors! Giraffes live in the dry grasslands of Africa.

The most famous part of a giraffe is its very long neck. It can be about two meters long. Surprisingly, a giraffe has only seven bones in its neck, the same as a human. But each bone is very long.

Why do giraffes have such long necks? Their long necks help them reach the leaves at the top of tall trees, where other animals cannot reach. Their favorite food is the leaves of the acacia tree. These trees have sharp thorns, but giraffes use their long, strong tongues to pull the leaves off. A giraffe tongue can be about fifty centimeters long, and it is dark blue or purple!

A tall body has problems too. When a giraffe wants to drink, it has to spread its front legs wide and bend down. This is when it is most in danger from lions.



Each giraffe has a different pattern of spots on its body, like a human fingerprint. Today, giraffes are in danger in many places.`,
      names: ["Africa"],
      glossed: [
        "giraffes",
        "giraffe",
        "adult",
        "male",
        "grasslands",
        "surprisingly",
        "human",
        "necks",
        "acacia",
        "thorns",
        "tongues",
        "tongue",
        "centimeters",
        "spread",
        "bend",
        "naps",
        "pattern",
        "spots",
        "fingerprint",
        "wild",
      ],
      questions: [
        [
          ["How many bones does a giraffe have in its neck?", "长颈鹿的脖子里有几块骨头？"],
          ["Seven", "七块"],
          [
            ["Seventy", "七十块"],
            ["Two", "两块"],
          ],
          [
            '"Surprisingly, a giraffe has only seven bones in its neck, the same as a human."',
            "令人惊讶的是，长颈鹿脖子里只有七块骨头，和人一样。",
          ],
        ],
        [
          ["What color is a giraffe tongue?", "长颈鹿的舌头是什么颜色？"],
          ["Dark blue or purple", "深蓝色或紫色"],
          [
            ["Bright red", "鲜红色"],
            ["White", "白色"],
          ],
          [
            '"A giraffe tongue can be about fifty centimeters long, and it is dark blue or purple!"',
            "长颈鹿的舌头可达五十厘米长，而且是深蓝色或紫色的！",
          ],
        ],
        [
          ["When is a giraffe most in danger from lions?", "长颈鹿什么时候最容易受到狮子的威胁？"],
          ["When it bends down to drink", "低头喝水时"],
          [
            ["When it is eating leaves", "吃树叶时"],
            ["When it is running", "奔跑时"],
          ],
          [
            '"When a giraffe wants to drink, it has to spread its front legs wide and bend down. This is when it is most in danger from lions."',
            "长颈鹿喝水时得把前腿张得很开并低下头，这时它最容易受到狮子的威胁。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-clever-octopus",
      title: ["The Clever Octopus", "聪明的章鱼"],
      body: `The octopus is a very strange animal. It has eight long arms and no bones at all. Because it has no bones, it can push its soft body through a hole as small as a coin.

An octopus has three hearts and blue blood. Each arm has many suckers, and the suckers can taste and feel. An octopus can taste its food just by touching it.

Octopuses are also very clever. Scientists have watched them open jars to get food inside. In one aquarium, an octopus learned to escape from its tank at night and eat fish in another tank.

The octopus is a master of hiding. In less than a second, it can change the color of its skin to look like sand, rock or plants. If an enemy still finds it, the octopus shoots out a cloud of black ink and swims away fast.

Sadly, most octopuses do not live long. Many live for only one or two years. The mother lays thousands of eggs and looks after them for weeks. She does not eat in this time, and she dies soon after the babies come out.

Next time you visit an aquarium, look carefully. The octopus may be watching you, too.`,
      glossed: [
        "octopus",
        "octopuses",
        "bones",
        "suckers",
        "jars",
        "scientists",
        "aquarium",
        "escape",
        "tank",
        "master",
        "hiding",
        "enemy",
        "ink",
        "sadly",
        "lays",
      ],
      questions: [
        [
          ["How many hearts does an octopus have?", "章鱼有几颗心脏？"],
          ["Three", "三颗"],
          [
            ["One", "一颗"],
            ["Eight", "八颗"],
          ],
          ['"An octopus has three hearts and blue blood."', "章鱼有三颗心脏，血是蓝色的。"],
        ],
        [
          ["What does an octopus do if an enemy finds it?", "被敌人发现时，章鱼怎么做？"],
          ["It shoots out black ink and swims away", "喷出黑墨汁游走"],
          [
            ["It fights with its arms", "用腕足打架"],
            ["It calls other octopuses", "叫来别的章鱼"],
          ],
          [
            '"If an enemy still finds it, the octopus shoots out a cloud of black ink and swims away fast."',
            "如果敌人还是发现了它，章鱼就喷出一团黑墨汁，飞快游走。",
          ],
        ],
        [
          ["How long do many kinds of octopus live?", "很多种章鱼能活多久？"],
          ["One or two years", "一两年"],
          [
            ["Fifty years", "五十年"],
            ["One week", "一个星期"],
          ],
          ['"Many live for only one or two years."', "很多种章鱼只能活一两年。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-fastest-runner-on-land",
      title: ["The Fastest Runner on Land", "陆地上跑得最快的动物"],
      body: `The cheetah is the fastest animal on land. It can run at about one hundred kilometers an hour, as fast as a car on a highway. It can also get to this speed in just three seconds.

Its body is made for speed. It has long, thin legs, a small head and a light body. Its back bends like a spring, so each step is very long. Its long tail helps it turn quickly while it runs.

But the cheetah cannot run fast for long. After about twenty or thirty seconds, it gets too hot and too tired. If it does not catch its food by then, it must stop and rest.

Cheetahs live in Africa, on wide open grasslands. Unlike lions, they hunt in the daytime. They have two black lines under their eyes, from the eyes to the mouth. These lines may help them see in the bright sun.

Life is not easy for a cheetah. Lions and other big animals often take its food. A cheetah is fast, but it is not strong enough to fight them.

Cheetahs also cannot roar like lions. Instead, they make a sound like a cat.

Today there are only about seven thousand cheetahs in the wild. People are working hard to protect them.`,
      names: ["Africa"],
      glossed: ["cheetah", "cheetahs", "highway", "speed", "bends", "spring", "grasslands", "unlike", "daytime", "roar", "protect"],
      questions: [
        [
          ["How fast can a cheetah run?", "猎豹能跑多快？"],
          ["About one hundred kilometers an hour", "每小时约一百公里"],
          [
            ["About ten kilometers an hour", "每小时约十公里"],
            ["About one thousand kilometers an hour", "每小时约一千公里"],
          ],
          [
            '"It can run at about one hundred kilometers an hour, as fast as a car on a highway."',
            "它每小时能跑大约一百公里，和高速公路上的汽车一样快。",
          ],
        ],
        [
          ["Why must a cheetah stop after about thirty seconds?", "猎豹为什么跑三十秒左右就得停下？"],
          ["It gets too hot and too tired", "太热太累了"],
          [
            ["It sees a lion", "看见了狮子"],
            ["It is night", "天黑了"],
          ],
          ['"After about twenty or thirty seconds, it gets too hot and too tired."', "大约二三十秒后，它就太热太累了。"],
        ],
        [
          ["How many cheetahs are there in the wild today?", "现在野外有多少只猎豹？"],
          ["About seven thousand", "大约七千只"],
          [
            ["About seven hundred", "大约七百只"],
            ["About seven million", "大约七百万只"],
          ],
          ['"Today there are only about seven thousand cheetahs in the wild."', "现在野外只有大约七千只猎豹。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-biggest-animal-ever",
      title: ["The Biggest Animal Ever", "有史以来最大的动物"],
      body: `The blue whale is the biggest animal that has ever lived. It is bigger than any dinosaur. An adult can be thirty meters long, as long as three buses. It can weigh more than one hundred and fifty tons.

Everything about the blue whale is huge. Its heart is about as big as a small car. Its tongue weighs as much as an elephant. A baby is about seven meters long when it is born, and it drinks hundreds of liters of milk from its mother every day.

But the biggest animal eats some of the smallest food. Blue whales eat krill, tiny animals only a few centimeters long. A whale opens its huge mouth and takes in a lot of water and krill. Then it pushes the water out and keeps the krill. A blue whale can eat about four tons of krill in one day.

Blue whales are also very loud. Their calls are louder than a plane, and other whales can hear them hundreds of kilometers away.

About one hundred years ago, people hunted blue whales for their oil. They killed so many that the whales almost disappeared. Since 1966, hunting them has not been allowed. Slowly, their numbers are growing again, but they are still rare.`,
      glossed: [
        "whale",
        "whales",
        "dinosaur",
        "adult",
        "meters",
        "weigh",
        "weighs",
        "tons",
        "tongue",
        "liters",
        "krill",
        "centimeters",
        "disappeared",
        "rare",
        "hunting",
        "hunted",
      ],
      questions: [
        [
          ["How long can an adult blue whale be?", "成年蓝鲸能有多长？"],
          ["Thirty meters", "三十米"],
          [
            ["Seven meters", "七米"],
            ["Three meters", "三米"],
          ],
          ['"An adult can be thirty meters long, as long as three buses."', "成年蓝鲸可以长达三十米，有三辆公共汽车那么长。"],
        ],
        [
          ["What do blue whales eat?", "蓝鲸吃什么？"],
          ["Krill, tiny animals", "磷虾，一种很小的动物"],
          [
            ["Big fish", "大鱼"],
            ["Sea plants", "海草"],
          ],
          ['"Blue whales eat krill, tiny animals only a few centimeters long."', "蓝鲸吃磷虾，一种只有几厘米长的小动物。"],
        ],
        [
          ["What has happened since 1966?", "1966年以来发生了什么？"],
          ["Hunting blue whales has not been allowed", "禁止捕猎蓝鲸"],
          [
            ["Blue whales have disappeared", "蓝鲸消失了"],
            ["People have eaten more krill", "人们吃更多磷虾"],
          ],
          ['"Since 1966, hunting them has not been allowed."', "从1966年起，捕猎蓝鲸就被禁止了。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-slowest-animal-in-the-trees",
      title: ["Life in the Slow Lane", "慢慢生活"],
      body: `High in the rainforests of Central and South America lives an animal that is never in a hurry. It is the sloth.

A sloth spends almost its whole life upside down. It hangs from branches with its long, curved claws. It eats, sleeps and even has its babies while it hangs from a tree.

Sloths move very slowly. On the ground, they can only move a few meters in a minute. Why are they so slow? They eat leaves, and leaves give very little energy. So sloths save energy by moving slowly and sleeping a lot. Their bodies also break down food very slowly. One meal can take weeks to pass through a sloth.

Their slow life helps them in another way. Big birds and cats find food by looking for movement. A sloth hardly moves, so it is hard to see. Tiny green plants also grow in its fur. They make the sloth look green, like the leaves around it.

A sloth comes down from its tree only about once a week, to go to the toilet. This is the most dangerous time of its life.

Surprisingly, sloths are good swimmers. They are three times faster in water than on land, and they can hold their breath for a long time.`,
      names: ["Central", "South", "America"],
      glossed: [
        "rainforests",
        "sloth",
        "sloths",
        "hurry",
        "upside",
        "branches",
        "curved",
        "claws",
        "meters",
        "energy",
        "movement",
        "hardly",
        "fur",
        "toilet",
        "surprisingly",
        "swimmers",
      ],
      questions: [
        [
          ["How does a sloth spend most of its life?", "树懒一生大部分时间怎样度过？"],
          ["Upside down in a tree", "倒挂在树上"],
          [
            ["Swimming in rivers", "在河里游泳"],
            ["Running on the ground", "在地上奔跑"],
          ],
          ['"A sloth spends almost its whole life upside down."', "树懒几乎一生都倒挂着。"],
        ],
        [
          ["Why do sloths move slowly?", "树懒为什么动得慢？"],
          ["Leaves give very little energy", "树叶提供的能量很少"],
          [
            ["Their legs are broken", "它们的腿断了"],
            ["They are always cold", "它们总是很冷"],
          ],
          ['"They eat leaves, and leaves give very little energy."', "它们吃树叶，而树叶提供的能量很少。"],
        ],
        [
          ["Why does a sloth come down from its tree?", "树懒为什么从树上下来？"],
          ["To go to the toilet", "去上厕所"],
          [
            ["To find water", "找水"],
            ["To meet friends", "见朋友"],
          ],
          ['"A sloth comes down from its tree only about once a week, to go to the toilet."', "树懒大约一周才下树一次，去上厕所。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-king-of-the-ice",
      title: ["The King of the Ice", "冰上之王"],
      body: `The polar bear lives in the Arctic, the cold area around the North Pole. It is the biggest land animal that eats meat. A large male can weigh more than six hundred kilos.

A polar bear looks white, but its skin is black. Black skin takes in the heat of the sun. Its fur is not really white either. Each hair is clear and empty inside, like a tiny tube, and it looks white in the light. Under the skin, there is a thick layer of fat. This keeps the bear warm in temperatures of minus forty degrees.

Polar bears eat seals more than anything else. They hunt them on the sea ice. A seal must come up to breathe through holes in the ice, so the bear waits next to a hole for hours. Polar bears have a very good nose. They can smell a seal more than a kilometer away.

They are also great swimmers. Some polar bears swim for days without stopping.

But today, polar bears are in trouble. The Arctic is getting warmer, and the sea ice melts earlier every spring. Without ice, the bears cannot hunt seals. Some get thin and weak.

Scientists believe that if the ice keeps disappearing, there will be far fewer polar bears in the future.`,
      names: ["Arctic", "North", "Pole"],
      glossed: [
        "polar",
        "area",
        "male",
        "weigh",
        "kilos",
        "fur",
        "tube",
        "thick",
        "layer",
        "fat",
        "temperatures",
        "minus",
        "degrees",
        "seals",
        "seal",
        "breathe",
        "smell",
        "swimmers",
        "melts",
        "scientists",
        "disappearing",
        "fewer",
      ],
      questions: [
        [
          ["What color is the skin of a polar bear?", "北极熊的皮肤是什么颜色？"],
          ["Black", "黑色"],
          [
            ["White", "白色"],
            ["Pink", "粉色"],
          ],
          ['"A polar bear looks white, but its skin is black."', "北极熊看起来是白的，但它的皮肤是黑的。"],
        ],
        [
          ["How does a polar bear catch seals?", "北极熊怎么抓海豹？"],
          ["It waits next to a hole in the ice", "在冰洞旁边等着"],
          [
            ["It climbs trees", "爬树"],
            ["It runs after them on land", "在陆地上追"],
          ],
          [
            '"A seal must come up to breathe through holes in the ice, so the bear waits next to a hole for hours."',
            "海豹必须从冰洞里出来呼吸，所以北极熊会在冰洞旁等好几个小时。",
          ],
        ],
        [
          ["Why are polar bears in trouble today?", "为什么北极熊现在处境困难？"],
          ["The sea ice is melting", "海冰正在融化"],
          [
            ["There is too much food", "食物太多"],
            ["The water is too cold", "水太冷"],
          ],
          ['"The Arctic is getting warmer, and the sea ice melts earlier every spring."', "北极在变暖，海冰每年春天都融化得更早。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-a-family-of-lions",
      title: ["A Family of Lions", "狮子家族"],
      body: `Most big cats, like tigers and leopards, live and hunt alone. Lions are different. They are the only big cats that live in groups. A group of lions is called a pride.

A pride usually has five to fifteen adult females, their cubs and one to three adult males. The females often stay in the same pride for their whole lives.

The females do most of the hunting. They work as a team. Some lions hide in the grass, while others push the animals toward them. Together, they can catch large animals like zebras and buffalo.

The males have a different job. With their big manes, they look strong, and they protect the pride from other lions. The roar of a male lion can be heard eight kilometers away. It tells other lions, "This is our land. Stay away."

Lions can sleep or rest for up to twenty hours a day. They hunt mainly at night or early in the morning, when it is cooler.

Young males leave the pride when they are about two or three years old. They live alone or with their brothers until they are big enough to lead a pride of their own.

Most wild lions today live in Africa.`,
      names: ["Africa"],
      glossed: [
        "tigers",
        "leopards",
        "pride",
        "adult",
        "females",
        "cubs",
        "males",
        "male",
        "hunting",
        "toward",
        "zebras",
        "buffalo",
        "manes",
        "protect",
        "roar",
        "mainly",
        "cooler",
        "lead",
      ],
      questions: [
        [
          ["What is a group of lions called?", "一群狮子叫什么？"],
          ["A pride", "狮群"],
          [
            ["A team", "队"],
            ["A family tree", "家谱"],
          ],
          ['"A group of lions is called a pride."', "一群狮子叫狮群。"],
        ],
        [
          ["Who does most of the hunting?", "谁负责大部分捕猎？"],
          ["The females", "母狮"],
          [
            ["The males", "公狮"],
            ["The cubs", "幼狮"],
          ],
          ['"The females do most of the hunting."', "母狮负责大部分捕猎。"],
        ],
        [
          ["How far away can the roar of a male lion be heard?", "公狮的吼声能传多远？"],
          ["Eight kilometers", "八公里"],
          [
            ["Eight meters", "八米"],
            ["Eighty kilometers", "八十公里"],
          ],
          ['"The roar of a male lion can be heard eight kilometers away."', "公狮的吼声在八公里外都能听到。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-gardeners-under-the-ground",
      title: ["Gardeners Under the Ground", "地下的园丁"],
      body: `Earthworms are not beautiful, and many people do not like them. But they are some of the most useful animals in the world.

An earthworm has no eyes, no ears and no legs. It can still feel light through its skin, and it moves away from it. It breathes through its skin too. That is why its skin must stay wet. If an earthworm stays in the hot sun, it dries out and dies.

Earthworms live in the soil and dig long tunnels. They eat dead leaves and soil, and they leave behind small piles of very rich earth. This rich earth helps plants grow. Their tunnels also let air and rain water into the ground, and they help plant roots go deep.

Farmers and gardeners are always happy to see earthworms.

The famous scientist Charles Darwin studied earthworms for many years. He said that few animals have been so important in the history of the world.

There is an old story that if you cut an earthworm in two, you get two new worms. This is not true. Usually, the worm dies.

So next time you see an earthworm on a path after rain, gently put it back on the soil.`,
      names: ["Charles", "Darwin"],
      glossed: [
        "gardeners",
        "earthworms",
        "earthworm",
        "breathes",
        "soil",
        "dig",
        "tunnels",
        "piles",
        "roots",
        "deep",
        "scientist",
        "history",
        "worms",
        "worm",
        "gently",
      ],
      questions: [
        [
          ["How does an earthworm breathe?", "蚯蚓怎么呼吸？"],
          ["Through its skin", "用皮肤"],
          [
            ["Through its mouth", "用嘴"],
            ["Through its eyes", "用眼睛"],
          ],
          ['"It breathes through its skin too."', "它也用皮肤呼吸。"],
        ],
        [
          ["How do earthworms help plants?", "蚯蚓怎么帮助植物？"],
          ["They make rich earth and let air and water in", "制造肥沃的土壤，让空气和水进入"],
          [
            ["They eat insects on the leaves", "吃叶子上的虫子"],
            ["They water the plants", "给植物浇水"],
          ],
          ['"This rich earth helps plants grow."', "这种肥沃的土壤帮助植物生长。"],
        ],
        [
          ["What happens if you cut an earthworm in two?", "把蚯蚓切成两段会怎样？"],
          ["Usually the worm dies", "蚯蚓通常会死"],
          [
            ["You get two new worms", "变成两条新蚯蚓"],
            ["It grows bigger", "长得更大"],
          ],
          ['"This is not true. Usually, the worm dies."', "这不是真的，蚯蚓通常会死。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-tiny-helicopter-birds",
      title: ["The Tiny Helicopter Birds", "小小的直升机鸟"],
      body: `Hummingbirds are the smallest birds in the world. They live only in North and South America. The smallest of all, the bee hummingbird from Cuba, is about five centimeters long. It weighs less than a coin.

They can stay in one place in the air, like a helicopter. They can fly up, down, sideways and even backwards. To do this, they move their wings very fast. Small hummingbirds can beat their wings about fifty to eighty times every second. The wings move so fast that they make a humming sound. That is how the birds got their name.

All this flying needs a lot of energy. Hummingbirds drink sweet nectar from flowers. They have long, thin beaks and long tongues that can reach deep inside a flower. A hummingbird may visit hundreds of flowers every day. Many also eat tiny insects.

Their hearts beat very fast too, more than one thousand times a minute when they are flying.

At night, when they cannot eat, hummingbirds go into a kind of deep sleep. Their body gets cold, and their heart slows down. This saves energy until the morning.

If you live in America, you can put out a feeder with sugar water, and they may come to visit.`,
      names: ["North", "South", "America", "Cuba"],
      glossed: [
        "hummingbirds",
        "hummingbird",
        "helicopter",
        "centimeters",
        "weighs",
        "sideways",
        "backwards",
        "beat",
        "humming",
        "energy",
        "nectar",
        "beaks",
        "tongues",
        "reach",
        "deep",
        "insects",
        "slows",
        "feeder",
      ],
      questions: [
        [
          ["Where do hummingbirds live?", "蜂鸟生活在哪里？"],
          ["Only in North and South America", "只在南北美洲"],
          [
            ["All over the world", "世界各地"],
            ["Only in Africa", "只在非洲"],
          ],
          ['"They live only in North and South America."', "它们只生活在南北美洲。"],
        ],
        [
          ["How did hummingbirds get their name?", "蜂鸟的名字是怎么来的？"],
          ["Their wings make a humming sound", "它们的翅膀发出嗡嗡声"],
          [
            ["They sing songs", "它们会唱歌"],
            ["They eat bees", "它们吃蜜蜂"],
          ],
          [
            '"The wings move so fast that they make a humming sound. That is how the birds got their name."',
            "翅膀动得太快，发出嗡嗡声，蜂鸟就是这样得名的。",
          ],
        ],
        [
          ["What do hummingbirds do at night?", "蜂鸟夜里做什么？"],
          ["They go into a kind of deep sleep", "进入一种深度睡眠"],
          [
            ["They eat flowers", "吃花"],
            ["They fly to the sea", "飞到海边"],
          ],
          ['"At night, when they cannot eat, hummingbirds go into a kind of deep sleep."', "夜里不能进食时，蜂鸟会进入一种深度睡眠。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-color-changer",
      title: ["The Color Changer", "变色龙"],
      body: `The chameleon is a lizard. It is famous because it can change color. About half of all chameleons live on one island: Madagascar, near Africa.

Many people think chameleons change color to hide. But scientists say that is not the main reason. Chameleons mostly change color to show how they feel and to control their temperature. A calm chameleon is often green or brown. An angry male may turn bright red, yellow or blue to tell another male to go away. In the cold morning, a chameleon may turn dark, because dark colors take in more heat from the sun.

How do they do it? Under their skin, there are special cells with tiny crystals. The chameleon can move the crystals. Then the light comes back in a different way, and the color changes.

Chameleons have other surprising features too. Their two eyes can move separately. One eye can look forward while the other looks back.

Their tongue is amazing. It can be longer than their whole body, and it shoots out in less than one tenth of a second. The end is sticky, and it catches insects before they can fly away.

Chameleons are slow animals. They hold on to branches with their feet and tail.`,
      names: ["Madagascar", "Africa"],
      glossed: [
        "chameleon",
        "chameleons",
        "lizard",
        "island",
        "scientists",
        "main",
        "mostly",
        "control",
        "temperature",
        "calm",
        "male",
        "cells",
        "crystals",
        "surprising",
        "features",
        "separately",
        "tongue",
        "amazing",
        "tenth",
        "sticky",
        "insects",
        "branches",
      ],
      questions: [
        [
          ["Where do about half of all chameleons live?", "大约一半的变色龙生活在哪里？"],
          ["On Madagascar", "在马达加斯加"],
          [
            ["In China", "在中国"],
            ["In the sea", "在海里"],
          ],
          [
            '"About half of all chameleons live on one island: Madagascar, near Africa."',
            "大约一半的变色龙生活在一个岛上：非洲附近的马达加斯加。",
          ],
        ],
        [
          ["Why do chameleons mostly change color?", "变色龙主要为什么变色？"],
          ["To show how they feel and to control their temperature", "表达情绪和调节体温"],
          [
            ["To look beautiful", "为了好看"],
            ["To find water", "为了找水"],
          ],
          [
            '"Chameleons mostly change color to show how they feel and to control their temperature."',
            "变色龙变色主要是为了表达情绪和调节体温。",
          ],
        ],
        [
          ["What is special about their eyes?", "它们的眼睛有什么特别？"],
          ["The two eyes can move separately", "两只眼睛可以分别转动"],
          [
            ["They have four eyes", "它们有四只眼睛"],
            ["They cannot see", "它们看不见"],
          ],
          ['"Their two eyes can move separately."', "它们的两只眼睛可以分别转动。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-busy-beaver",
      title: ["The Busy Beaver", "忙碌的河狸"],
      body: `The beaver is a large animal with brown fur, a flat tail and very strong orange teeth. It lives in rivers and lakes in North America, Europe and the north of Asia. Beavers are famous for one thing: they are excellent builders.

A beaver can cut down a tree with its teeth. It does not eat the wood, but it eats the soft parts under the bark, and leaves too. Its teeth never stop growing, so chewing wood keeps them the right size.

Beavers use branches, stones and mud to build a wall across a river. This wall is called a dam. Behind the dam, the water becomes deep and quiet, and a small lake appears. In the middle of the lake, the beavers build their home. It is called a lodge. The door of the lodge is under the water, so wolves and other animals cannot get in easily.

Beaver dams are good for many other animals too. Fish, frogs, birds and insects live in the new lakes. The water also helps plants grow. In some countries, beavers had almost gone, but people have brought them back to help nature.

A beaver family usually has two parents and their young. They work together all night, because beavers are most active in the dark.`,
      names: ["North", "America", "Europe", "Asia"],
      glossed: ["beaver", "beavers", "fur", "builders", "bark", "chewing", "branches", "mud", "dam", "dams", "lodge", "wolves", "active"],
      questions: [
        [
          ["Why do beavers chew wood?", "河狸为什么啃木头？"],
          ["It keeps their teeth the right size", "能让牙齿保持合适的长度"],
          [
            ["They eat all the wood", "它们把木头全吃掉"],
            ["They are hungry for stones", "它们想吃石头"],
          ],
          [
            '"Its teeth never stop growing, so chewing wood keeps them the right size."',
            "它的牙齿一直在长，所以啃木头能让牙齿保持合适的长度。",
          ],
        ],
        [
          ["Why is the door of the lodge under the water?", "巢穴的门为什么在水下？"],
          ["So other animals cannot get in easily", "这样其他动物就不容易进去"],
          [
            ["Because beavers cannot climb", "因为河狸不会爬"],
            ["To keep the lodge warm", "为了让巢穴保暖"],
          ],
          [
            '"The door of the lodge is under the water, so wolves and other animals cannot get in easily."',
            "巢穴的门在水下，所以狼和其他动物不容易进去。",
          ],
        ],
        [
          ["When are beavers most active?", "河狸什么时候最活跃？"],
          ["In the dark", "在夜里"],
          [
            ["In the morning", "在早上"],
            ["At lunch time", "在中午"],
          ],
          ['"They work together all night, because beavers are most active in the dark."', "它们整夜一起干活，因为河狸在夜里最活跃。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-oldest-animals-on-land",
      title: ["Slow and Very Old", "又慢又长寿"],
      body: `Tortoises can live for a very long time. Some live for more than one hundred years.

A tortoise is a turtle that lives on land. It cannot swim like a sea turtle. It has thick, strong legs, like small elephant legs, and a hard, round shell. When it is in danger, it pulls its head and legs inside the shell.

The biggest tortoises live on the Galapagos Islands, in the Pacific Ocean. They can weigh more than two hundred kilos. In fact, the islands got their name from the old Spanish word for these tortoises.

Tortoises are very slow. A giant tortoise walks at less than half a kilometer an hour. But they do not need to be fast. Their shell keeps them safe. They also use very little energy, so they can live for a long time without food or water.

The oldest known tortoise is called Jonathan. He lives on the island of St Helena in the Atlantic Ocean. People think he came out of his egg in about 1832. That makes him one of the oldest living animals on land.

Many tortoises are in danger today, because people have taken their land. Some islands now protect them carefully.`,
      names: ["Galapagos", "Islands", "Pacific", "Ocean", "Spanish", "Jonathan", "St", "Helena", "Atlantic"],
      glossed: ["tortoises", "tortoise", "turtle", "thick", "shell", "weigh", "kilos", "islands", "giant", "energy", "island", "protect"],
      questions: [
        [
          ["What does a tortoise do when it is in danger?", "陆龟遇到危险时怎么做？"],
          ["It pulls its head and legs inside the shell", "把头和腿缩进壳里"],
          [
            ["It runs away fast", "飞快跑开"],
            ["It swims away", "游走"],
          ],
          ['"When it is in danger, it pulls its head and legs inside the shell."', "遇到危险时，它把头和腿缩进壳里。"],
        ],
        [
          ["Where did the Galapagos Islands get their name from?", "加拉帕戈斯群岛的名字从哪里来？"],
          ["The old Spanish word for these tortoises", "西班牙语中对这种陆龟的古称"],
          [
            ["A famous sailor", "一位有名的水手"],
            ["A kind of tree", "一种树"],
          ],
          [
            '"In fact, the islands got their name from the old Spanish word for these tortoises."',
            "事实上，这些岛的名字来自西班牙语对这种陆龟的古称。",
          ],
        ],
        [
          ["When did Jonathan probably come out of his egg?", "乔纳森大约哪一年出生？"],
          ["In about 1832", "大约1832年"],
          [
            ["In about 1932", "大约1932年"],
            ["In about 2000", "大约2000年"],
          ],
          ['"People think he came out of his egg in about 1832."', "人们认为他大约在1832年破壳而出。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-llama",
      title: ["The Llama", "美洲驼"],
      body: `High in the Andes mountains of South America, you can see a strange animal with a long neck, big ears and thick wool. It looks a little like a camel without a hump. It is a llama.

Llamas are cousins of camels. People in Peru and Bolivia have kept them for thousands of years. Llamas can live high in the mountains, where the air is thin and cold. Their thick wool keeps them warm, and people use it to make warm clothes and blankets.

For a long time, llamas were very important for carrying things. A strong llama can carry about twenty-five to thirty kilograms on its back for many kilometers a day. But if you put too much on its back, it will lie down and refuse to move!

Llamas are usually calm and friendly, but they have one famous habit. When they are angry, they can spit. Usually, they spit at other llamas, not at people.

Today, some farmers in other countries keep llamas to protect their sheep. A llama will chase dogs and foxes away from the sheep. Llamas are also used in some hospitals and schools, where people can touch them and feel calm.

Llamas live for about fifteen to twenty-five years. A baby llama is called a cria.`,
      names: ["Andes", "South", "America", "Peru", "Bolivia"],
      glossed: [
        "kilograms",
        "llama",
        "llamas",
        "neck",
        "wool",
        "camel",
        "camels",
        "hump",
        "cousins",
        "blankets",
        "refuse",
        "calm",
        "spit",
        "chase",
        "foxes",
        "cria",
      ],
      questions: [
        [
          ["What happens if a llama has too much on its back?", "如果美洲驼背上东西太多会怎样？"],
          ["It lies down and refuses to move", "它会趴下不肯走"],
          [
            ["It runs away", "它会跑掉"],
            ["It starts to sing", "它会唱歌"],
          ],
          ['"If you put too much on its back, it will lie down and refuse to move!"', "如果你在它背上放太多东西，它就会趴下不肯走！"],
        ],
        [
          ["What can llamas do when they are angry?", "美洲驼生气时会做什么？"],
          ["Spit", "吐口水"],
          [
            ["Bite people", "咬人"],
            ["Climb trees", "爬树"],
          ],
          ['"When they are angry, they can spit."', "它们生气时会吐口水。"],
        ],
        [
          ["Why do some farmers keep llamas?", "为什么有些农民养美洲驼？"],
          ["To protect their sheep", "保护羊群"],
          [
            ["To give milk", "产奶"],
            ["To pull cars", "拉车"],
          ],
          ['"Some farmers in other countries keep llamas to protect their sheep."', "其他国家的一些农民养美洲驼来保护羊群。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-snake-that-changes-its-skin",
      title: ["A New Skin", "一身新皮"],
      body: `When you grow, your skin grows with you. But the skin of a snake does not grow. So, as a snake gets bigger, it must change its skin. This is called shedding.

Young snakes grow fast, so they shed their skin often, sometimes every few weeks. Adult snakes shed a few times a year.

Before shedding, a snake looks different. Its colors become dull, and its eyes turn a cloudy blue. This is because a liquid is forming between the old skin and the new one. During this time, the snake cannot see well, so it often hides and does not eat.

After a few days, its eyes become clear again. Then the snake rubs its nose against a rock or a branch until the old skin breaks. Slowly, it crawls forward and out of the old skin. The skin comes off in one long piece, inside out, like a sock that you pull off your foot. The snake even sheds the clear skin over its eyes.

The new skin underneath is bright and shiny. It looks clean.

If you are walking in the countryside, you may find an old snake skin on the ground. It is thin and dry, like paper. You can even see the pattern of the scales on it.`,
      glossed: [
        "shedding",
        "shed",
        "sheds",
        "adult",
        "dull",
        "cloudy",
        "liquid",
        "forming",
        "rubs",
        "branch",
        "crawls",
        "sock",
        "underneath",
        "shiny",
        "countryside",
        "pattern",
        "scales",
      ],
      questions: [
        [
          ["Why must a snake change its skin?", "蛇为什么要蜕皮？"],
          ["Its skin does not grow", "它的皮不会长大"],
          [
            ["Its skin gets dirty", "它的皮脏了"],
            ["It wants a new color", "它想换颜色"],
          ],
          ['"But the skin of a snake does not grow."', "但蛇的皮不会长大。"],
        ],
        [
          ["What happens to the eyes of a snake before shedding?", "蜕皮前蛇的眼睛会怎样？"],
          ["They turn a cloudy blue", "变成浑浊的蓝色"],
          [
            ["They turn red", "变红"],
            ["They close for a month", "闭上一个月"],
          ],
          ['"Its colors become dull, and its eyes turn a cloudy blue."', "它的颜色变暗，眼睛变成浑浊的蓝色。"],
        ],
        [
          ["How does the old skin come off?", "旧皮是怎么脱下来的？"],
          ["In one long piece, inside out", "整张脱下，里面翻到外面"],
          [
            ["In many small pieces", "碎成很多小块"],
            ["It falls off in the water", "在水里掉下来"],
          ],
          [
            '"The skin comes off in one long piece, inside out, like a sock that you pull off your foot."',
            "皮整张脱下来，里面翻到外面，就像你从脚上扯下来的袜子。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-snow-leopard",
      title: ["The Snow Leopard", "雪豹"],
      body: `High in the mountains of Central Asia, there lives a big cat that very few people have ever seen. It is the snow leopard. People sometimes call it "the ghost of the mountains", because it is so hard to find.

Snow leopards live between three thousand and five thousand meters above the sea, in countries such as China, Mongolia, Nepal and India. Many of them live on the Tibetan Plateau. Their thick grey and white fur has dark spots, so they are very hard to see among the rocks and snow.

Snow leopards have many special features for life in the cold. Their large paws work like snowshoes, so they do not sink into deep snow. They have a very long, thick tail. They use it to keep their balance on narrow rocks, and they wrap it around their body and face when they sleep, like a scarf.

Snow leopards are excellent jumpers. They can jump more than ten meters. They hunt wild sheep and goats on steep mountains.

There are only a few thousand snow leopards left in the wild. Some people hunt them for their fur, and they lose their homes when people build farms and roads. Scientists use special cameras on the mountains to learn more about them and protect them.`,
      names: ["Central", "Asia", "China", "Mongolia", "Nepal", "India", "Tibetan", "Plateau"],
      glossed: [
        "leopard",
        "leopards",
        "ghost",
        "grey",
        "fur",
        "spots",
        "features",
        "paws",
        "snowshoes",
        "sink",
        "balance",
        "narrow",
        "wrap",
        "scarf",
        "jumpers",
        "hunt",
        "steep",
      ],
      questions: [
        [
          ['Why is the snow leopard called "the ghost of the mountains"?', '雪豹为什么被称为"雪山之魂"？'],
          ["Because it is so hard to find", "因为很难找到它"],
          [
            ["Because it is white", "因为它是白色的"],
            ["Because it only comes out at night", "因为它只在夜里出来"],
          ],
          [
            "\"People sometimes call it 'the ghost of the mountains', because it is so hard to find.\"",
            '人们有时称它为"雪山之魂"，因为它很难找到。',
          ],
        ],
        [
          ["How do snow leopards use their tails?", "雪豹怎样使用尾巴？"],
          ["For balance and to keep warm when they sleep", "保持平衡，睡觉时保暖"],
          [
            ["To catch fish", "捕鱼"],
            ["To dig holes", "挖洞"],
          ],
          [
            '"They use it to keep their balance on narrow rocks, and they wrap it around their body and face when they sleep."',
            "它们用尾巴在窄石上保持平衡，睡觉时用它裹住身体和脸。",
          ],
        ],
        [
          ["How do scientists learn about snow leopards?", "科学家怎样了解雪豹？"],
          ["With special cameras on the mountains", "用山上的特殊相机"],
          [
            ["By keeping them at home", "把它们养在家里"],
            ["By reading old books", "读旧书"],
          ],
          ['"Scientists use special cameras on the mountains to learn more about them."', "科学家用山上的特殊相机来更多地了解它们。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-long-flight-of-the-monarchs",
      title: ["The Long Flight of the Monarchs", "帝王蝶的长途飞行"],
      body: `Monarch butterflies are orange and black, and they are only about ten centimeters wide. But every autumn, millions of them make an amazing trip.

In summer, monarchs live in Canada and the United States. When the weather gets cold, they fly south to the mountains of Mexico. Some fly more than four thousand kilometers. They fly in the day and rest in trees at night.

In Mexico, they spend the winter in forests high in the mountains. So many butterflies sit on the trees that the branches turn orange. They stay there, close together, until spring.

The most surprising thing is that no butterfly makes the whole trip twice. In spring, the monarchs fly north and lay eggs. Their children and grandchildren continue the trip. Most of these summer butterflies live for only a few weeks. But the ones that fly south in autumn live for about eight months. Nobody knows for sure how they find the same forests each year.

Young monarchs, called caterpillars, eat only one kind of plant, milkweed. It makes them taste bad to birds. Their bright color is a warning: "Do not eat me!"

Today there are not as many monarchs, so many people grow milkweed in their gardens to help them.`,
      names: ["Canada", "United", "States", "Mexico"],
      glossed: [
        "grandchildren",
        "monarch",
        "monarchs",
        "butterflies",
        "butterfly",
        "orange",
        "centimeters",
        "amazing",
        "kilometers",
        "branches",
        "surprising",
        "continue",
        "caterpillars",
        "milkweed",
        "warning",
      ],
      questions: [
        [
          ["Where do monarchs spend the winter?", "帝王蝶在哪里过冬？"],
          ["In the mountains of Mexico", "墨西哥的山里"],
          [
            ["In Canada", "加拿大"],
            ["In the sea", "海里"],
          ],
          ['"When the weather gets cold, they fly south to the mountains of Mexico."', "天冷时，它们向南飞到墨西哥的山里。"],
        ],
        [
          ["How long do the butterflies that fly south live?", "向南飞的蝴蝶能活多久？"],
          ["About eight months", "大约八个月"],
          [
            ["A few days", "几天"],
            ["Ten years", "十年"],
          ],
          ['"But the ones that fly south in autumn live for about eight months."', "但秋天向南飞的那些能活大约八个月。"],
        ],
        [
          ["Why don't birds eat monarchs?", "鸟为什么不吃帝王蝶？"],
          ["Milkweed makes them taste bad", "马利筋让它们味道很差"],
          [
            ["They fly too fast", "飞得太快"],
            ["They hide all day", "整天躲着"],
          ],
          ['"It makes them taste bad to birds."', "它让它们在鸟看来很难吃。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-smiling-axolotl",
      title: ["The Smiling Axolotl", "微笑的六角恐龙"],
      body: `The axolotl is a strange and beautiful animal. It has a wide head, small eyes and a mouth that looks like it is always smiling. On each side of its head, there are three feathery parts that look like branches. These are its gills, and they help it breathe under the water.

Axolotls come from only one place in the wild: the lakes and canals near Mexico City. They are a kind of salamander. Most salamanders start life in water and then move onto land when they grow up. But axolotls are different. They stay in the water all their lives, and they keep their baby features, like their gills, even as adults.

Axolotls have an amazing power. If an axolotl loses a leg, it can grow a new one! It can even repair parts of its heart and brain. Scientists study axolotls to learn how this works. Maybe one day it will help doctors heal people.

Sadly, there are very few axolotls left in the wild. The water near Mexico City has become dirty, and people have put other fish in the lakes that eat young axolotls. But axolotls are popular pets around the world, and people are working to protect the ones in Mexico.`,
      names: ["Mexico", "City"],
      glossed: [
        "axolotl",
        "axolotls",
        "feathery",
        "branches",
        "gills",
        "breathe",
        "canals",
        "salamander",
        "salamanders",
        "features",
        "adults",
        "amazing",
        "repair",
        "heal",
        "sadly",
        "pets",
      ],
      questions: [
        [
          ["What are the feathery parts on its head?", "它头上羽毛状的部分是什么？"],
          ["Its gills", "它的鳃"],
          [
            ["Its ears", "它的耳朵"],
            ["Its hair", "它的头发"],
          ],
          ['"These are its gills, and they help it breathe under the water."', "这些是它的鳃，帮助它在水下呼吸。"],
        ],
        [
          ["How are axolotls different from most salamanders?", "六角恐龙和大多数蝾螈有什么不同？"],
          ["They stay in the water all their lives", "它们一生都待在水里"],
          [
            ["They live in trees", "它们住在树上"],
            ["They cannot swim", "它们不会游泳"],
          ],
          ['"They stay in the water all their lives."', "它们一生都待在水里。"],
        ],
        [
          ["What amazing power do axolotls have?", "六角恐龙有什么惊人的能力？"],
          ["They can grow a new leg", "它们能长出新腿"],
          [
            ["They can fly", "它们会飞"],
            ["They can change color", "它们能变色"],
          ],
          ['"If an axolotl loses a leg, it can grow a new one!"', "如果六角恐龙失去一条腿，它能长出一条新的！"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-clever-crow",
      title: ["The Clever Crow", "聪明的乌鸦"],
      body: `Many people think crows are just noisy black birds. But scientists have found that crows are some of the cleverest animals in the world.

On the island of New Caledonia, in the Pacific Ocean, crows make and use tools. They take a thin stick and use it to pull insects out of holes in trees. Some crows even cut leaves into special shapes to make hooks. Very few animals can make tools like this.

In one famous experiment, scientists put a piece of meat at the bottom of a tall glass tube of water. The crow could not reach it. But the crow picked up small stones and dropped them into the water, one by one. The water came up, and so did the meat. Then the crow ate it. This is like a story by Aesop, written more than two thousand years ago.

Crows can also remember human faces. In an experiment in the United States, scientists wore masks while they caught some crows. Years later, when someone wore the same mask, the crows shouted at them, and so did other crows that had never been caught!

In some cities in Japan, crows put nuts on the road. Cars drive over the nuts and break them. When the traffic lights turn red, the crows fly down and eat them.`,
      names: ["New", "Caledonia", "Pacific", "Ocean", "Aesop", "United", "States", "Japan"],
      glossed: ["experiment", "crow", "crows", "cleverest", "tools", "insects", "hooks", "tube", "masks", "mask", "nuts"],
      questions: [
        [
          ["How do the crows of New Caledonia get insects?", "新喀里多尼亚的乌鸦怎样获取昆虫？"],
          ["They use thin sticks to pull them out of holes", "用细棍把它们从洞里勾出来"],
          [
            ["They wait for rain", "它们等下雨"],
            ["They dig in the sand", "它们在沙里挖"],
          ],
          ['"They take a thin stick and use it to pull insects out of holes in trees."', "它们拿一根细棍把昆虫从树洞里勾出来。"],
        ],
        [
          ["How did the crow get the meat in the tube?", "乌鸦怎样拿到管子里的肉？"],
          ["It dropped stones in to make the water come up", "它扔石子让水面升高"],
          [
            ["It broke the glass", "它打破了玻璃"],
            ["It asked another crow", "它求助另一只乌鸦"],
          ],
          [
            '"The crow picked up small stones and dropped them into the water, one by one. The water came up, and so did the meat."',
            "乌鸦捡起小石子一颗颗扔进水里，水面升高，肉也跟着升上来。",
          ],
        ],
        [
          ["Why do crows in Japan put nuts on the road?", "日本的乌鸦为什么把坚果放在路上？"],
          ["So cars will break them", "让汽车把它们压碎"],
          [
            ["To hide them", "为了藏起来"],
            ["To feed the cars", "给汽车喂食"],
          ],
          ['"Cars drive over the nuts and break them."', "汽车从坚果上开过，把它们压碎。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-old-teeth-and-new-teeth",
      title: ["Old Teeth and New Teeth", "旧牙换新牙"],
      body: `Crocodiles are some of the oldest animals on Earth. Animals very like them lived at the time of the dinosaurs. Today, crocodiles live in rivers, lakes and some seas in hot parts of the world.

A crocodile has a long body, short legs and a strong tail. Its eyes and nose are on top of its head. So it can lie under the water with only its eyes and nose above it, and watch and wait.

Crocodiles have very strong jaws. They can close them with great force. But they cannot chew. They tear their food into pieces, or swallow it whole. They also swallow small stones. Scientists think the stones help them break up food in their stomachs.

Their teeth are special. When a crocodile loses a tooth, a new one grows in its place. A crocodile can do this many times in its life. So it always has sharp teeth.

Crocodile mothers are careful parents. A mother lays her eggs in a nest and guards it for about three months. When the babies are ready, they call from inside the eggs. The mother opens the nest. Then she gently carries the babies to the water in her mouth.`,
      names: ["Earth"],
      glossed: [
        "crocodiles",
        "crocodile",
        "dinosaurs",
        "tail",
        "jaws",
        "force",
        "chew",
        "tear",
        "swallow",
        "scientists",
        "stomachs",
        "sharp",
        "parents",
        "nest",
        "guards",
        "gently",
      ],
      questions: [
        [
          ["Why are the eyes of a crocodile on top of its head?", "鳄鱼的眼睛为什么长在头顶？"],
          ["So it can watch from under the water", "这样它可以躲在水下观察"],
          [
            ["So it can see in the dark", "这样它能在黑暗中看见"],
            ["So it can sleep with open eyes", "这样它能睁着眼睛睡觉"],
          ],
          [
            '"So it can lie under the water with only its eyes and nose above it, and watch and wait."',
            "所以它可以躺在水下，只把眼睛和鼻子露出水面，观察和等待。",
          ],
        ],
        [
          ["What happens when a crocodile loses a tooth?", "鳄鱼掉了一颗牙会怎样？"],
          ["A new one grows", "会长出新牙"],
          [
            ["It cannot eat", "它不能吃东西"],
            ["It swallows stones", "它吞石头"],
          ],
          ['"When a crocodile loses a tooth, a new one grows in its place."', "鳄鱼掉了一颗牙，原来的地方会长出一颗新的。"],
        ],
        [
          ["How does the mother carry her babies?", "鳄鱼妈妈怎样带孩子？"],
          ["In her mouth", "用嘴叼着"],
          [
            ["On her back", "背在背上"],
            ["In her tail", "用尾巴卷着"],
          ],
          ['"Then she gently carries the babies to the water in her mouth."', "然后她用嘴轻轻地把孩子们叼到水里。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-sleepy-koala",
      title: ["The Sleepy Koala", "爱睡觉的考拉"],
      body: `Koalas live in Australia, and they are famous for one thing: sleep. A koala can sleep for eighteen to twenty hours a day. Why do they sleep so much?

The answer is their food. Koalas eat almost only the leaves of one kind of tree, the eucalyptus. These leaves are tough, and they are poisonous to most animals. They also give very little energy. A koala needs a lot of time to break them down in its stomach. So it saves energy by sleeping and moving very little.

Many people call them koala bears, but koalas are not bears. They are marsupials, like kangaroos. A baby koala is born very small, about the size of a bean. It lives in a pocket on the stomach of its mother for about six months. Then it rides on her back.

Koalas spend almost all their life in trees. They have strong arms and sharp claws for climbing. They rarely drink water. Most of the water they need comes from the leaves.

Today, koalas are in danger in some areas. People cut down their forests, and big fires burn them. Many Australians help by planting eucalyptus trees and caring for hurt koalas.`,
      names: ["Australia", "Australians"],
      glossed: [
        "koalas",
        "koala",
        "eucalyptus",
        "tough",
        "poisonous",
        "energy",
        "stomach",
        "marsupials",
        "kangaroos",
        "bean",
        "sharp",
        "claws",
        "rarely",
        "areas",
        "burn",
      ],
      questions: [
        [
          ["How long can a koala sleep each day?", "考拉每天能睡多久？"],
          ["Eighteen to twenty hours", "十八到二十个小时"],
          [
            ["Eight hours", "八个小时"],
            ["Two hours", "两个小时"],
          ],
          ['"A koala can sleep for eighteen to twenty hours a day."', "考拉每天能睡十八到二十个小时。"],
        ],
        [
          ["Why does a koala sleep so much?", "考拉为什么睡这么多？"],
          ["Its food gives very little energy", "它的食物提供的能量很少"],
          [
            ["It is afraid of other animals", "它怕其他动物"],
            ["It is always ill", "它总是生病"],
          ],
          ['"They also give very little energy."', "它们提供的能量也很少。"],
        ],
        [
          ["Where does a koala get most of its water?", "考拉的水大多从哪里来？"],
          ["From leaves", "从树叶里"],
          [
            ["From rivers", "从河里"],
            ["From rain on the ground", "从地上的雨水"],
          ],
          ['"Most of the water they need comes from the leaves."', "它们需要的水大多来自树叶。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-hedgehog-in-the-hedge",
      title: ["The Hedgehog in the Hedge", "树篱里的刺猬"],
      body: `A hedgehog is a small animal with a pointed nose and about five thousand to seven thousand sharp spines on its back. Hedgehogs live in Europe, Asia and Africa. They are often found in gardens, parks and hedges, which is where their name comes from.

When a hedgehog is in danger, it does not run away. Instead, it rolls into a tight ball. Its soft face and legs are hidden inside. Only the sharp spines are outside. Few animals want to bite that!

Hedgehogs sleep in the day and come out at night. They hunt for insects, worms, snails and slugs. Gardeners like them, because they eat animals that damage plants. A hedgehog can walk more than two kilometers in one night to find food.

In cold countries, hedgehogs hibernate in winter. They make a nest of leaves and sleep for months. Their bodies get cold, and their hearts beat very slowly.

You can help hedgehogs in your garden. Leave a pile of leaves in a corner. Make a small hole in your fence so they can move from garden to garden. Put out a dish of water. But never give them milk. It makes them ill.`,
      names: ["Europe", "Asia", "Africa"],
      glossed: [
        "hedgehog",
        "hedgehogs",
        "hedge",
        "hedges",
        "pointed",
        "sharp",
        "spines",
        "rolls",
        "tight",
        "bite",
        "insects",
        "worms",
        "snails",
        "slugs",
        "gardeners",
        "damage",
        "kilometers",
        "hibernate",
        "nest",
        "beat",
        "pile",
        "fence",
        "dish",
      ],
      questions: [
        [
          ["What does a hedgehog do when it is in danger?", "刺猬遇到危险时怎么做？"],
          ["It rolls into a tight ball", "缩成一个紧紧的球"],
          [
            ["It runs away fast", "快速跑开"],
            ["It climbs a tree", "爬上树"],
          ],
          ['"Instead, it rolls into a tight ball."', "它会缩成一个紧紧的球。"],
        ],
        [
          ["Why do gardeners like hedgehogs?", "园丁为什么喜欢刺猬？"],
          ["They eat animals that damage plants", "它们吃破坏植物的动物"],
          [
            ["They plant seeds", "它们种种子"],
            ["They sing at night", "它们晚上唱歌"],
          ],
          ['"Gardeners like them, because they eat animals that damage plants."', "园丁喜欢它们，因为它们吃破坏植物的动物。"],
        ],
        [
          ["What should you never give a hedgehog?", "绝不应该给刺猬什么？"],
          ["Milk", "牛奶"],
          [
            ["Water", "水"],
            ["Leaves", "树叶"],
          ],
          ['"But never give them milk."', "但绝不要给它们牛奶。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-busy-squirrel",
      title: ["The Busy Squirrel", "忙碌的松鼠"],
      body: `In autumn, if you go to a park, you may see squirrels running everywhere. They are very busy. They are getting ready for winter.

Squirrels eat nuts, seeds, fruit and sometimes insects. In autumn, there are lots of nuts on the trees, but in winter there are almost none. So squirrels collect nuts and hide them. Some squirrels bury each nut in a different small hole in the ground. One squirrel can hide thousands of nuts in a single autumn!

How do they find them again in winter, when the ground is covered with snow? Squirrels have a very good memory, and they also use their strong sense of smell. Scientists have found that squirrels sometimes organize their nuts, for example by putting the same type of nut in one area.

But squirrels do not find all their nuts. Many nuts stay in the ground. In spring, some of them start to grow into new trees. In this way, squirrels help to plant forests, without knowing it.

Squirrels are also clever in other ways. If a squirrel thinks another animal is watching, it sometimes pretends to bury a nut, but keeps it in its mouth.

Their long, fluffy tails help them balance when they jump between branches. In cold weather, they use their tails like a blanket.`,
      glossed: [
        "autumn",
        "squirrels",
        "squirrel",
        "nuts",
        "nut",
        "seeds",
        "insects",
        "bury",
        "memory",
        "sense",
        "organize",
        "pretends",
        "fluffy",
        "tails",
        "balance",
        "branches",
        "blanket",
      ],
      questions: [
        [
          ["Why do squirrels hide nuts in autumn?", "松鼠为什么在秋天藏坚果？"],
          ["There are almost no nuts in winter", "冬天几乎没有坚果"],
          [
            ["They do not like nuts", "它们不喜欢坚果"],
            ["To give them to birds", "送给鸟"],
          ],
          [
            '"In autumn, there are lots of nuts on the trees, but in winter there are almost none."',
            "秋天树上有很多坚果，但冬天几乎没有。",
          ],
        ],
        [
          ["How do squirrels help to plant forests?", "松鼠怎样帮助种出森林？"],
          ["Some nuts they do not find grow into trees", "一些没被找回的坚果长成了树"],
          [
            ["They carry trees on their backs", "它们背着树"],
            ["They water the trees", "它们给树浇水"],
          ],
          [
            '"Many nuts stay in the ground. In spring, some of them start to grow into new trees."',
            "许多坚果留在地里，春天有些开始长成新树。",
          ],
        ],
        [
          ["What does a squirrel do if another animal is watching?", "如果有别的动物在看，松鼠会怎么做？"],
          ["Pretends to bury a nut but keeps it", "假装埋坚果，其实留着"],
          [
            ["Gives the nut away", "把坚果送掉"],
            ["Runs to its mother", "跑向妈妈"],
          ],
          ['"It sometimes pretends to bury a nut, but keeps it in its mouth."', "它有时假装埋坚果，其实把坚果含在嘴里。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-fathers-that-give-birth",
      title: ["Fathers That Give Birth", "会生宝宝的爸爸"],
      body: `Seahorses are small fish, but they do not look like fish. They have a head like a tiny horse, a long nose like a tube and a tail that can hold on to things. They swim standing up.

Seahorses are not good swimmers. They move slowly, using a small fin on their back. So they often hold on to sea grass or coral with their tails. That way, the water does not carry them away.

They eat tiny animals that float in the water. They suck them up quickly with their long nose. A seahorse can eat thousands of these tiny animals in a day.

The most famous thing about seahorses is their babies. In most animals, the mother carries the babies. But in seahorses, the father does. The mother puts her eggs into a pocket on the stomach of the father. He carries them for two to four weeks. Then he gives birth. Hundreds of tiny baby seahorses swim out of his pocket, sometimes more than a thousand. They are about as small as a grain of rice.

Seahorses can also change color to hide. Sadly, many seahorses are caught every year for medicine and as souvenirs, so some of them are in danger.`,
      glossed: [
        "seahorses",
        "seahorse",
        "tube",
        "tail",
        "tails",
        "swimmers",
        "fin",
        "coral",
        "float",
        "suck",
        "stomach",
        "birth",
        "grain",
        "sadly",
        "souvenirs",
      ],
      questions: [
        [
          ["Why do seahorses hold on to sea grass?", "海马为什么抓住海草？"],
          ["So the water does not carry them away", "这样水不会把它们冲走"],
          [
            ["To eat it", "为了吃它"],
            ["To sleep in it", "为了在里面睡觉"],
          ],
          ['"That way, the water does not carry them away."', "这样，水就不会把它们冲走。"],
        ],
        [
          ["Who carries the babies in seahorses?", "海马中谁怀宝宝？"],
          ["The father", "爸爸"],
          [
            ["The mother", "妈妈"],
            ["Both of them", "两个都怀"],
          ],
          ['"But in seahorses, the father does."', "但在海马中，是爸爸怀宝宝。"],
        ],
        [
          ["How small are the babies?", "海马宝宝有多小？"],
          ["About as small as a grain of rice", "大约像一粒米那么小"],
          [
            ["As big as an egg", "像鸡蛋那么大"],
            ["As big as a hand", "像手那么大"],
          ],
          ['"They are about as small as a grain of rice."', "它们大约像一粒米那么小。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-fearless-honey-badger",
      title: ["The Fearless Honey Badger", "无所畏惧的蜜獾"],
      body: `The honey badger is not very big. It is about the size of a small dog. But it is famous as one of the bravest animals in the world. It lives in Africa, in parts of Asia and in India.

The honey badger has black fur on the bottom and a wide gray or white stripe on its back. Its skin is very thick and loose. If a bigger animal bites it, the honey badger can turn around inside its own skin and bite back!

As its name says, the honey badger loves honey. It breaks open the nests of bees with its long, strong claws. It eats the honey and the young bees. The bees sting it, but its thick skin protects it.

It eats many other things too: insects, frogs, birds, eggs, fruit, roots and even snakes, including dangerous ones. Scientists think its body can fight some snake poison. It may fall asleep after a bad bite, but then it wakes up and keeps going.

Honey badgers are also very clever. In one zoo, a honey badger learned to open the door of its cage. It used sticks, stones and even balls of mud to climb out. The keepers tried many times to stop it, but it always found a new way.`,
      names: ["Africa", "Asia", "India"],
      glossed: [
        "fearless",
        "badger",
        "badgers",
        "bravest",
        "fur",
        "stripe",
        "loose",
        "nests",
        "claws",
        "sting",
        "protects",
        "insects",
        "roots",
        "poison",
        "cage",
        "mud",
        "keepers",
      ],
      questions: [
        [
          ["Why can a honey badger bite back when a bigger animal bites it?", "为什么大动物咬蜜獾时它能反咬？"],
          ["Its skin is thick and loose, so it can turn around inside it", "皮又厚又松，它能在皮里转身"],
          [
            ["It has very long legs", "它腿很长"],
            ["It can fly away", "它能飞走"],
          ],
          [
            '"If a bigger animal bites it, the honey badger can turn around inside its own skin and bite back!"',
            "如果大动物咬它，蜜獾能在自己的皮里转过身来反咬！",
          ],
        ],
        [
          ["How does the honey badger get honey?", "蜜獾怎样获取蜂蜜？"],
          ["It breaks open bee nests with its claws", "用爪子扒开蜂巢"],
          [
            ["It buys it from people", "从人那里买"],
            ["Bees give it honey", "蜜蜂送给它"],
          ],
          ['"It breaks open the nests of bees with its long, strong claws."', "它用又长又有力的爪子扒开蜂巢。"],
        ],
        [
          ["What did the honey badger in the zoo learn to do?", "动物园里的蜜獾学会了做什么？"],
          ["Open the door of its cage", "打开笼门"],
          [
            ["Swim in the lake", "在湖里游泳"],
            ["Sing for visitors", "为游客唱歌"],
          ],
          ['"In one zoo, a honey badger learned to open the door of its cage."', "在一家动物园，一只蜜獾学会了打开笼门。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-bird-that-drums-on-trees",
      title: ["The Bird That Drums on Trees", "敲树的鸟"],
      body: `Knock, knock, knock! In a quiet forest, you may hear a fast sound like a small drum. Look up, and you may see a woodpecker hitting a tree with its beak.

Woodpeckers hit trees for three reasons. First, they look for food. Insects live under the bark, and the woodpecker makes holes to find them. Second, they make holes for their nests. Third, they drum to talk. A fast drum on a dry branch can be heard far away. It tells other woodpeckers, "This is my home."

A woodpecker can hit a tree up to twenty times a second. Why does it not get a headache? Its body is built for this work. Its beak is very strong. Its skull is thick and spongy, and it holds the brain tightly. Strong muscles in the neck take some of the force.

Its tongue is amazing too. It is very long, and it has a sticky tip with small hooks. The woodpecker pushes it deep into holes to catch insects. When the tongue is not in use, it wraps around the back of the skull.

Woodpeckers also have strong feet with sharp claws, and a stiff tail. They use their tail like a third leg to hold on to the tree.`,
      glossed: [
        "knock",
        "woodpecker",
        "beak",
        "woodpeckers",
        "reasons",
        "insects",
        "bark",
        "nests",
        "drum",
        "branch",
        "headache",
        "skull",
        "spongy",
        "brain",
        "tightly",
        "muscles",
        "force",
        "tongue",
        "amazing",
        "sticky",
        "tip",
        "hooks",
        "deep",
        "wraps",
        "sharp",
        "claws",
        "stiff",
        "tail",
      ],
      questions: [
        [
          ["Why do woodpeckers drum on dry branches?", "啄木鸟为什么敲干树枝？"],
          ["To talk to other woodpeckers", "和其他啄木鸟交流"],
          [
            ["To sleep", "为了睡觉"],
            ["To clean their beak", "为了清洁嘴巴"],
          ],
          ['"Third, they drum to talk."', "第三，它们敲树是为了交流。"],
        ],
        [
          ["How fast can a woodpecker hit a tree?", "啄木鸟敲树能有多快？"],
          ["Up to twenty times a second", "每秒多达二十次"],
          [
            ["Once a minute", "每分钟一次"],
            ["Twice a second", "每秒两次"],
          ],
          ['"A woodpecker can hit a tree up to twenty times a second."', "啄木鸟每秒能敲树多达二十次。"],
        ],
        [
          ["How does a woodpecker use its tail?", "啄木鸟怎样用它的尾巴？"],
          ["Like a third leg", "像第三条腿一样"],
          [
            ["To fly faster", "飞得更快"],
            ["To catch insects", "捉虫子"],
          ],
          ['"They use their tail like a third leg to hold on to the tree."', "它们把尾巴当作第三条腿，抓住树干。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-song-of-the-wolves",
      title: ["The Song of the Wolves", "狼的歌声"],
      body: `In many old stories, the wolf is a bad animal. But scientists who study wolves see them very differently. Wolves are clever, social animals with strong families.

Wolves live in groups called packs. A pack is usually a family: a mother, a father and their young from the last few years. Most packs have between five and ten wolves. They hunt together, eat together and look after the young together.

Hunting together lets wolves catch big animals, like deer, which one wolf could not catch alone. Wolves can run for hours, and they can travel more than fifty kilometers in a day.

Wolves talk to each other in many ways. They use their faces, their ears and their tails. And they howl. A howl can be heard many kilometers away. Wolves howl to call their pack together, and to tell other packs, "This is our land. Stay away." They do not howl at the moon. That is just a story!

All pet dogs come from wolves. Thousands of years ago, some wolves started to live near people. Slowly, they changed and became dogs.

A hundred years ago, wolves almost disappeared from many places. Today, in some countries, they are coming back.`,
      glossed: [
        "wolf",
        "scientists",
        "wolves",
        "differently",
        "social",
        "packs",
        "pack",
        "hunt",
        "hunting",
        "deer",
        "kilometers",
        "tails",
        "howl",
        "disappeared",
      ],
      questions: [
        [
          ["What is a wolf pack usually?", "狼群通常是什么？"],
          ["A family", "一个家庭"],
          [
            ["A group of strangers", "一群陌生的狼"],
            ["Only young wolves", "只有小狼"],
          ],
          [
            '"A pack is usually a family: a mother, a father and their young from the last few years."',
            "狼群通常是一个家庭：一只母狼、一只公狼和它们近几年的孩子。",
          ],
        ],
        [
          ["Why do wolves howl?", "狼为什么嚎叫？"],
          ["To call their pack and warn other packs", "召集狼群并警告其他狼群"],
          [
            ["Because they see the moon", "因为看到月亮"],
            ["Because they are hungry", "因为饿了"],
          ],
          [
            '"Wolves howl to call their pack together, and to tell other packs, "This is our land. Stay away.""',
            "狼嚎叫是为了召集狼群，并告诉其他狼群：“这是我们的地盘，走开。”",
          ],
        ],
        [
          ["What animal comes from wolves?", "什么动物是由狼变来的？"],
          ["Pet dogs", "宠物狗"],
          [
            ["Cats", "猫"],
            ["Foxes", "狐狸"],
          ],
          ['"All pet dogs come from wolves."', "所有的宠物狗都是由狼变来的。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-fish-that-shoots-water",
      title: ["The Fish That Shoots Water", "会射水的鱼"],
      body: `Most fish catch food in the water. But one small fish can catch insects that are sitting on leaves above the water. It is called the archerfish, and it lives in rivers and along the coasts of Southeast Asia and northern Australia.

The archerfish swims near the top of the water and looks up. When it sees an insect on a leaf or a branch, it pushes its mouth just above the water. Then it shoots a fast jet of water at the insect. The insect falls into the water, and the fish eats it quickly. An adult archerfish can hit an insect one or two meters away!

This is not easy. When we look from under the water, things above the water seem to be in a different place. The archerfish has learned to correct for this, so it can still hit its target.

Scientists have done experiments with archerfish. They found that young archerfish often miss at first. They get better by practicing and by watching older fish. Some scientists even trained archerfish to recognize different human faces on a screen, and to shoot at the right face. That is very clever for a small fish!

Sometimes an archerfish jumps out of the water to catch an insect that is very close.`,
      names: ["Southeast", "Asia", "Australia"],
      glossed: [
        "insects",
        "insect",
        "archerfish",
        "coasts",
        "northern",
        "jet",
        "adult",
        "correct",
        "target",
        "experiments",
        "trained",
        "recognize",
        "quickly",
      ],
      questions: [
        [
          ["What does the archerfish shoot at insects?", "射水鱼向昆虫射出什么？"],
          ["A fast jet of water", "一股快速的水柱"],
          [
            ["A small stone", "一颗小石子"],
            ["Air bubbles", "气泡"],
          ],
          ['"Then it shoots a fast jet of water at the insect."', "然后它向昆虫射出一股快速的水柱。"],
        ],
        [
          ["How far away can an adult archerfish hit an insect?", "成年射水鱼能射中多远的昆虫？"],
          ["One or two meters", "一到两米"],
          [
            ["Ten meters", "十米"],
            ["One centimeter", "一厘米"],
          ],
          ['"An adult archerfish can hit an insect one or two meters away!"', "成年射水鱼能射中一两米外的昆虫！"],
        ],
        [
          ["How do young archerfish get better?", "小射水鱼怎样变得更厉害？"],
          ["By practicing and watching older fish", "通过练习和观察年长的鱼"],
          [
            ["By eating more", "吃得更多"],
            ["By sleeping longer", "睡得更久"],
          ],
          ['"They get better by practicing and by watching older fish."', "它们通过练习和观察年长的鱼而越来越厉害。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-why-flamingos-are-pink",
      title: ["Why Flamingos Are Pink", "火烈鸟为什么是粉色的"],
      body: `Flamingos are tall birds with long, thin legs, long necks and bright pink feathers. But here is a surprise: flamingos are not born pink. Baby flamingos are gray or white.

So where does the pink come from? It comes from their food. Flamingos eat tiny shrimps and very small plants called algae. These contain a natural color, the same kind of color that makes carrots orange. When a flamingo eats them, the color goes into its feathers. The more of this food it eats, the pinker it becomes. If a flamingo does not get this food, it slowly loses its pink color.

Flamingos eat in a strange way. They put their heads upside down in the water. Their beak works like a filter. It lets the water out and keeps the food in.

Flamingos often stand on one leg. Scientists are still not completely sure why. One idea is that it helps them save heat. Another is that it is simply comfortable for them. They can even sleep like this!

Flamingos live in large groups. Some groups have thousands, even more than a million birds. Together, they make the lakes look pink. Living in big groups keeps them safe from enemies.`,
      glossed: [
        "flamingos",
        "flamingo",
        "pink",
        "feathers",
        "shrimps",
        "algae",
        "contain",
        "natural",
        "carrots",
        "orange",
        "pinker",
        "upside",
        "beak",
        "filter",
        "scientists",
        "completely",
        "simply",
        "enemies",
      ],
      questions: [
        [
          ["What color are baby flamingos?", "小火烈鸟是什么颜色？"],
          ["Gray or white", "灰色或白色"],
          [
            ["Pink", "粉色"],
            ["Red", "红色"],
          ],
          ['"Baby flamingos are gray or white."', "小火烈鸟是灰色或白色的。"],
        ],
        [
          ["Where does the pink color come from?", "粉色从哪里来？"],
          ["From their food", "来自它们的食物"],
          [
            ["From the sun", "来自太阳"],
            ["From their parents", "来自父母"],
          ],
          ['"It comes from their food."', "它来自它们的食物。"],
        ],
        [
          ["How do flamingos eat?", "火烈鸟怎样进食？"],
          ["With their heads upside down in the water", "把头倒过来伸进水里"],
          [
            ["They catch fish in the air", "在空中抓鱼"],
            ["They eat leaves from trees", "吃树叶"],
          ],
          ['"They put their heads upside down in the water."', "它们把头倒过来伸进水里。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-talking-parrots",
      title: ["Talking Parrots", "会说话的鹦鹉"],
      body: `Many animals can make sounds, but very few can copy human words. Parrots are one of them. Some parrots can learn dozens of words, and a few can learn more than a hundred.

How do they do it? Humans use lips and teeth to make sounds. Parrots have no lips or teeth, but they have a special body part deep in the throat, and a thick tongue that moves easily. With these, they can copy many sounds: words, laughs, phone rings and even the sound of a door.

In the wild, parrots live in large groups. They use calls to talk to each other and to find their family. When a parrot lives with people, it copies the sounds of its new "family".

Do parrots understand what they say? Usually, they just copy. But one famous parrot, a gray parrot called Alex, showed that some parrots can do more. A scientist worked with Alex for thirty years. Alex knew the names of colors, shapes and many objects. If you showed him a tray of things and asked, "How many green keys?", he could often give the right answer.

Parrots also live a very long time. Some big parrots live for more than fifty years. So if you want a parrot, remember: it may be your friend for life!`,
      names: ["Alex"],
      glossed: [
        "parrots",
        "parrot",
        "dozens",
        "humans",
        "lips",
        "throat",
        "tongue",
        "easily",
        "laughs",
        "rings",
        "calls",
        "gray",
        "objects",
        "tray",
      ],
      questions: [
        [
          ["What do parrots use to make sounds?", "鹦鹉用什么发出声音？"],
          ["A special body part in the throat and a thick tongue", "喉咙深处的特殊器官和厚厚的舌头"],
          [
            ["Their lips and teeth", "嘴唇和牙齿"],
            ["Their wings", "翅膀"],
          ],
          [
            '"They have a special body part deep in the throat, and a thick tongue that moves easily."',
            "它们喉咙深处有一个特殊器官，还有一条灵活的厚舌头。",
          ],
        ],
        [
          ["Why does a parrot copy the sounds of people?", "鹦鹉为什么模仿人的声音？"],
          ["People become its new family", "人成了它的新家人"],
          [
            ["It wants food", "它想要食物"],
            ["It is angry", "它生气了"],
          ],
          [
            "\"When a parrot lives with people, it copies the sounds of its new 'family'.\"",
            '鹦鹉和人生活在一起时，会模仿新"家人"的声音。',
          ],
        ],
        [
          ["What could Alex do?", "亚历克斯会做什么？"],
          ["Answer how many things of one color there were", "回答某种颜色的东西有几个"],
          [
            ["Read books", "读书"],
            ["Open doors", "开门"],
          ],
          [
            "\"If you showed him a tray of things and asked, 'How many green keys?', he could often give the right answer.\"",
            '如果给他看一盘东西，问"有几把绿钥匙？"，他常常能答对。',
          ],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-gentle-giants-of-the-forest",
      title: ["The Gentle Giants of the Forest", "森林里温和的巨人"],
      body: `Gorillas are the largest apes in the world. A big male can weigh more than two hundred kilos, and he can be very strong. In films, gorillas are often shown as angry monsters. But in real life, they are calm, gentle and shy.

Gorillas live in the forests of central Africa. They live in family groups of about ten. Each group has one leader, a big adult male. He is called a silverback, because the hair on his back turns silver-gray with age. He protects the group and decides where it goes.

Gorillas eat mostly plants: leaves, stems, roots and fruit. An adult can eat about twenty kilos of food every day. They spend much of the day eating and resting.

Every evening, each gorilla makes a new nest to sleep in. They bend branches and leaves into a soft bed, on the ground or in a tree.

Gorillas are very clever. They use simple tools, like sticks to test how deep the water is. Some gorillas in zoos have learned hundreds of signs to talk with people.

Sadly, all gorillas are in danger. People cut down their forests, and some people hunt them. But in some places, careful protection has helped their numbers to grow again.`,
      names: ["Africa"],
      glossed: [
        "gentle",
        "gorillas",
        "largest",
        "apes",
        "male",
        "weigh",
        "kilos",
        "monsters",
        "calm",
        "shy",
        "central",
        "leader",
        "adult",
        "silverback",
        "silver-gray",
        "protects",
        "mostly",
        "stems",
        "roots",
        "gorilla",
        "nest",
        "bend",
        "branches",
        "tools",
        "sticks",
        "deep",
        "signs",
        "sadly",
        "hunt",
        "protection",
      ],
      questions: [
        [
          ["What are gorillas really like?", "大猩猩真实的样子是怎样的？"],
          ["Calm, gentle and shy", "平静、温和、害羞"],
          [
            ["Angry and dangerous", "愤怒而危险"],
            ["Fast and noisy", "敏捷而吵闹"],
          ],
          ['"But in real life, they are calm, gentle and shy."', "但在现实中，它们平静、温和、害羞。"],
        ],
        [
          ["Why is the leader called a silverback?", "首领为什么叫银背？"],
          ["The hair on his back turns silver-gray", "他背上的毛变成银灰色"],
          [
            ["He wears something silver", "他戴着银色的东西"],
            ["He is very old", "他很老"],
          ],
          [
            '"He is called a silverback, because the hair on his back turns silver-gray with age."',
            "他叫银背，因为他背上的毛随着年龄变成银灰色。",
          ],
        ],
        [
          ["What does each gorilla make every evening?", "每只大猩猩每天晚上做什么？"],
          ["A new nest to sleep in", "一个睡觉的新窝"],
          [
            ["A new tool", "一个新工具"],
            ["A long trip", "一次长途旅行"],
          ],
          ['"Every evening, each gorilla makes a new nest to sleep in."', "每天晚上，每只大猩猩都做一个睡觉的新窝。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-long-swim-home",
      title: ["The Long Swim Home", "漫长的回家之旅"],
      body: `Salmon are fish with an amazing life story. They are born in rivers, they grow up in the sea, and then they swim all the way back to the same river to have their young.

Salmon eggs are laid in the gravel at the bottom of cold, clean rivers. When the young fish come out, they stay in the river for one or two years. Then they swim down to the sea. Their bodies change so they can live in salt water. In the sea, they eat a lot and grow big.

After a few years, something tells them it is time to go home. They swim back to the coast and find the mouth of the river where they were born. Scientists think they use the magnetic field of the Earth to find the right coast. Then they use smell to find the right river.

The trip up the river is very hard. Salmon swim against the water for hundreds of kilometers. They jump up waterfalls, sometimes more than three meters high. Bears wait at the waterfalls to catch them.

At last, they reach the place where they were born. They lay their eggs. Then most of them die. Their bodies become food for the river and the forest.`,
      names: ["Earth"],
      glossed: [
        "salmon",
        "amazing",
        "gravel",
        "coast",
        "scientists",
        "magnetic",
        "field",
        "smell",
        "kilometers",
        "waterfalls",
        "meters",
        "bears",
      ],
      questions: [
        [
          ["Where are salmon born?", "鲑鱼在哪里出生？"],
          ["In rivers", "在河里"],
          [
            ["In the sea", "在海里"],
            ["In lakes", "在湖里"],
          ],
          [
            '"They are born in rivers, they grow up in the sea, and then they swim all the way back to the same river to have their young."',
            "它们在河里出生，在海里长大，然后一路游回同一条河里产卵。",
          ],
        ],
        [
          ["How do salmon find the right river?", "鲑鱼怎样找到正确的河？"],
          ["They use smell", "用嗅觉"],
          [
            ["They follow boats", "跟着船"],
            ["They ask other fish", "问别的鱼"],
          ],
          ['"Then they use smell to find the right river."', "然后它们用嗅觉找到正确的河。"],
        ],
        [
          ["What waits for salmon at the waterfalls?", "什么在瀑布边等着鲑鱼？"],
          ["Bears", "熊"],
          [
            ["Birds", "鸟"],
            ["Fishermen", "渔民"],
          ],
          ['"Bears wait at the waterfalls to catch them."', "熊在瀑布边等着抓它们。"],
        ],
      ],
    }),
    passage({
      id: "a2-animals-the-bird-that-cannot-fly",
      title: ["The Bird That Cannot Fly", "不会飞的鸟"],
      body: `The ostrich is the biggest bird in the world. A male can be more than two and a half meters tall and weigh more than one hundred kilos. But it cannot fly. Its wings are too small for its heavy body.

Instead, the ostrich runs. It is the fastest bird on land. It can run at about seventy kilometers an hour. Its long, strong legs can cover four or five meters in one step. Ostriches live in the dry grasslands of Africa, where there are lions and other dangerous animals, so speed is important.

Its legs are also a weapon. An ostrich kick is very strong, and it can hurt or even kill a lion.

Ostriches lay the biggest eggs of any living bird. One egg weighs about one and a half kilos. That is about as much as twenty or more chicken eggs.

Ostriches have very big eyes. In fact, each eye is bigger than its brain!

There is a famous story that ostriches put their heads in the sand when they are afraid. This is not true. Ostriches dig holes in the ground for their eggs. They put their heads down to turn the eggs. From far away, it may look as if their heads are in the sand.`,
      names: ["Africa"],
      glossed: [
        "ostrich",
        "male",
        "meters",
        "weigh",
        "kilos",
        "wings",
        "kilometers",
        "ostriches",
        "grasslands",
        "speed",
        "weapon",
        "kick",
        "weighs",
        "brain",
        "dig",
      ],
      questions: [
        [
          ["Why can the ostrich not fly?", "鸵鸟为什么不会飞？"],
          ["Its wings are too small for its body", "翅膀对身体来说太小了"],
          [
            ["It is afraid of the sky", "它怕天空"],
            ["It is too young", "它太小了"],
          ],
          ['"Its wings are too small for its heavy body."', "它的翅膀对沉重的身体来说太小了。"],
        ],
        [
          ["How much does one ostrich egg weigh?", "一个鸵鸟蛋有多重？"],
          ["About one and a half kilos", "大约一公斤半"],
          [
            ["About fifty grams", "大约五十克"],
            ["About ten kilos", "大约十公斤"],
          ],
          ['"One egg weighs about one and a half kilos."', "一个蛋大约重一公斤半。"],
        ],
        [
          ["Why do ostriches put their heads down?", "鸵鸟为什么低头？"],
          ["To turn their eggs", "为了翻蛋"],
          [
            ["Because they are afraid", "因为害怕"],
            ["To sleep", "为了睡觉"],
          ],
          ['"They put their heads down to turn the eggs."', "它们低头是为了翻蛋。"],
        ],
      ],
    }),
  ],
};
