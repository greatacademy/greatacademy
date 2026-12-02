// The reading unit of the A2 theme The Natural World: the sky, plants, water and space, with the present perfect
// of experience.

import { type ReadingUnitDef, t } from "@ga/content";
import { passageMaker } from "../pre-a1/reading-kit.ts";
import { readingWords } from "./reading-words.ts";

const perfect = "present-perfect-with-ever-and-never";

const passage = passageMaker(readingWords, [
  "a2-words-landscape",
  "a2-words-weather-2",
  "a2-words-space",
  "a2-words-plants",
  "a2-words-little-words-3",
  perfect,
]);

/** readingNature is the reading unit of the theme The Natural World. */
export const readingNature: ReadingUnitDef = {
  id: "a2-reading-nature",
  title: t("The Natural World", "自然世界"),
  passages: [
    passage({
      id: "a2-nature-why-the-sky-is-blue",
      title: ["Why the Sky Is Blue", "天空为什么是蓝色的"],
      body: `Have you ever asked yourself why the sky is blue? The answer is in the light of the sun.

The light of the sun looks white, but it is really all the colors of the rainbow together: red, orange, yellow, green, blue and purple. When this light comes through the air around the earth, it hits tiny bits of air. These bits push the blue light around the sky much more than the red and yellow light. So when you look up, you see blue light from every part of the sky.

At sunrise and in the evening, the sun is low. Its light has to travel through much more air to get to your eyes. On the way, most of the blue light is lost, and only the red, orange and yellow light gets to you. That is why the sky is red and orange at the beginning and at the end of the day.

On the moon there is no air, so the sky is always black, even in the day. The people who have been there say that it is very different from the sky at home.`,
      grammar: [perfect, "expanding-with-because-but-so"],
      questions: [
        [
          ["What colors are in the light of the sun?", "太阳光里有哪些颜色？"],
          ["All the colors of the rainbow", "彩虹的所有颜色"],
          [
            ["Only white", "只有白色"],
            ["Only blue", "只有蓝色"],
          ],
          [
            'The passage says the light "looks white, but it is really all the colors of the rainbow together".',
            "阳光看起来是白的，其实是彩虹的各种颜色合在一起。",
          ],
        ],
        [
          ["Why is the sky red and orange in the evening?", "为什么傍晚的天空是红色和橙色的？"],
          ["The light goes through more air, and the blue light is lost", "光要穿过更多空气，蓝光在路上丢失了"],
          [
            ["The sun is red in the evening", "太阳傍晚是红色的"],
            ["There are more clouds in the evening", "傍晚云更多"],
          ],
          [
            'The passage says: "Its light has to travel through much more air... most of the blue light is lost."',
            "太阳低的时候，光要穿过更多空气，蓝光丢失了，只剩红、橙、黄光。",
          ],
        ],
        [
          ["What color is the sky on the moon?", "月球上的天空是什么颜色？"],
          ["Black", "黑色"],
          [
            ["Blue", "蓝色"],
            ["Red", "红色"],
          ],
          [
            'The passage says: "On the moon there is no air, so the sky is always black, even in the day."',
            "月球上没有空气，所以白天天空也是黑的。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-life-in-the-jungle",
      title: ["Life in the Jungle", "丛林里的生活"],
      body: `A jungle is a forest in a hot, wet part of the world. It rains almost every day there, and the trees grow very tall and very close together.

More than half of all the plants and animals in the world live in jungles. High in the trees there are monkeys, parrots and snakes. They almost never come down to the ground, because they can find everything they need above: fruit, leaves, insects and water.

On the ground it is dark, because the leaves above stop the light. Only a few plants grow there. But there are a lot of insects, spiders and ants. Some ants are bigger than your finger!

Jungles are important for the whole earth. Their trees help to keep the air clean, and many medicines come from jungle plants.

But every year people cut down large areas of jungle for farms and roads. When the trees are gone, the animals lose their homes. Many people are working to protect the jungles, because when a jungle dies, it doesn't come back easily.`,
      grammar: ["expanding-with-because-but-so", "comparatives-and-superlatives"],
      questions: [
        [
          ["What is the weather like in a jungle?", "丛林里的天气怎么样？"],
          ["Hot and wet, with rain almost every day", "又热又湿，几乎每天下雨"],
          [
            ["Cold and dry", "又冷又干"],
            ["Snowy in winter", "冬天下雪"],
          ],
          [
            'The passage says: "A jungle is a forest in a hot, wet part of the world. It rains almost every day there."',
            "丛林在世界上又热又湿的地方，几乎每天下雨。",
          ],
        ],
        [
          ["Why is it dark on the ground?", "为什么地面上很暗？"],
          ["The leaves above stop the light", "上面的树叶挡住了光"],
          [
            ["There is always fog", "总是有雾"],
            ["The animals are black", "动物是黑色的"],
          ],
          [
            'The passage says: "On the ground it is dark, because the leaves above stop the light."',
            "because 后面是原因：上面的树叶挡住了光线。",
          ],
        ],
        [
          ["What happens when people cut down the trees?", "人们砍掉树后会怎样？"],
          ["The animals lose their homes", "动物失去了家"],
          [
            ["More animals come", "更多动物来了"],
            ["The jungle grows back quickly", "丛林很快长回来"],
          ],
          ['The passage says: "When the trees are gone, the animals lose their homes."', "树没了，动物就失去了家，而且丛林不容易恢复。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-a-night-under-the-stars",
      title: ["A Night Under the Stars", "星空下的一夜"],
      body: `I have slept outside only once, but I will never forget it. It was last August, on a hill near the farm of my uncle.

My cousin and I carried our sleeping bags up the hill after dinner. We didn't take a tent, because there were no clouds. We lay on the grass and waited for the dark.

Slowly the stars came out: first one, then ten, then hundreds, then too many to say. Far from the lights of the city, the sky looked different. We could see a long white river of stars across the whole sky. My cousin said it was part of our home in space, a group of millions of stars.

At about twelve o'clock we saw a star fall across the sky. Then another, and another. We made a wish every time.

It was cold, and the ground was hard, but I didn't want to sleep. Have you ever seen a falling star? If you haven't, go far from the city on a night with no clouds, and look up.`,
      grammar: [perfect, "past-simple-irregular"],
      questions: [
        [
          ["How many times has the writer slept outside?", "作者在外面睡过几次？"],
          ["Once", "一次"],
          [
            ["Never", "从来没有"],
            ["Every summer", "每年夏天"],
          ],
          ['The first sentence says: "I have slept outside only once."', "have slept 是现在完成时，表示经历：作者只在外面睡过一次。"],
        ],
        [
          ["Why didn't they take a tent?", "他们为什么没带帐篷？"],
          ["There were no clouds", "没有云"],
          [
            ["They forgot it", "他们忘了带"],
            ["The tent was broken", "帐篷坏了"],
          ],
          ['The passage says: "We didn\'t take a tent, because there were no clouds."', "因为没有云，不会下雨，所以他们没带帐篷。"],
        ],
        [
          ["What did they do when they saw a star fall?", "看到流星时他们做了什么？"],
          ["They made a wish", "许了个愿"],
          [
            ["They shouted", "大喊"],
            ["They went home", "回家了"],
          ],
          ['The passage says: "We made a wish every time."', "每看到一颗流星，他们就许一个愿。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-how-seeds-travel",
      title: ["How Seeds Travel", "种子怎样旅行"],
      body: `Plants can't walk, but their seeds can travel a long way. A seed needs space and light to grow, so it is better if it grows far from its parent plant. Plants have many ways to move their seeds.

Some seeds fly. They are very light, and the wind carries them through the air. Some have tiny wings, and some look like little umbrellas.

Some seeds swim. A coconut is a big, hard seed from a tree that grows on beaches. It can travel on the ocean for months and then grow on a new island.

Some seeds travel with animals. Birds eat fruit and fly to another place, and the seeds come out of their bodies later, far from the tree. Other seeds hold on to the fur of animals or to your clothes. Have you ever found seeds on your socks after a walk in a field? Now you know why!

Some plants even throw their seeds. When they are dry, they open suddenly and throw their seeds far.`,
      grammar: [perfect, "comparatives-and-superlatives"],
      glossed: ["coconut"],
      questions: [
        [
          ["Why is it better for a seed to grow far from its parent plant?", "为什么种子离母株远一些生长更好？"],
          ["It needs space and light", "它需要空间和光"],
          [
            ["It is warmer there", "那里更暖和"],
            ["Animals can't find it", "动物找不到它"],
          ],
          [
            'The passage says: "A seed needs space and light to grow, so it is better if it grows far from its parent plant."',
            "so 前面就是原因：种子生长需要空间和光。",
          ],
        ],
        [
          ["How does a coconut travel?", "椰子是怎么旅行的？"],
          ["On the ocean", "在海上漂"],
          [
            ["With the wind", "随风飞"],
            ["In the fur of animals", "挂在动物的毛上"],
          ],
          [
            'The passage says: "It can travel on the ocean for months and then grow on a new island."',
            "椰子能在海上漂几个月，然后在新的岛上生长。",
          ],
        ],
        [
          ["Why might you find seeds on your socks after a walk?", "散步后袜子上为什么可能有种子？"],
          ["Some seeds hold on to fur and clothes", "有些种子会挂在毛和衣服上"],
          [
            ["You planted them", "你种了它们"],
            ["The wind put them there", "风把它们吹到那里"],
          ],
          [
            'The passage says: "Other seeds hold on to the fur of animals or to your clothes."',
            "有些种子会粘在动物的毛或人的衣服上，被带到别处。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-waterfall-path",
      title: ["The Waterfall Path", "瀑布小路"],
      body: `Last Sunday my family went for a walk on the Waterfall Path in the hills. The path follows a stream up a valley, and at the end there is a big waterfall.

At first the path was easy. It went through a quiet wood, and we saw a deer and a lot of butterflies. Then it got more difficult. There were big stones and rocks, and in some places the ground was wet. My little brother slipped two times, but he didn't cry.

After two hours we heard the waterfall before we saw it. Then we turned a corner, and there it was: white water falling from high rocks into a green pond. The air was cool and wet, and there was a small rainbow above the water.

We sat on the rocks and ate our sandwiches. My brother put his feet in the pond and shouted, because it was freezing! Dad said, "I have walked on this path many times, but I have never seen a rainbow here before."

The walk down was faster. We were tired, but everyone said it was the best walk of the year.`,
      grammar: [perfect, "past-simple-irregular"],
      questions: [
        [
          ["What did they see in the wood?", "他们在树林里看到了什么？"],
          ["A deer and a lot of butterflies", "一只鹿和很多蝴蝶"],
          [
            ["A fox and some birds", "一只狐狸和一些鸟"],
            ["A bear", "一只熊"],
          ],
          ['The passage says: "we saw a deer and a lot of butterflies."', "他们在安静的树林里看到了一只鹿和很多蝴蝶。"],
        ],
        [
          ["Why did the writer's brother shout?", "作者的弟弟为什么大喊？"],
          ["The water was freezing", "水冰冷刺骨"],
          [
            ["He slipped on a rock", "他在石头上滑倒了"],
            ["He saw a snake", "他看见了一条蛇"],
          ],
          [
            'The passage says: "My brother put his feet in the pond and shouted, because it was freezing!"',
            "他把脚伸进池塘，水太冷了，所以大喊。",
          ],
        ],
        [
          ["What did Dad say?", "爸爸说了什么？"],
          ["He has never seen a rainbow there before", "他以前从没在那里见过彩虹"],
          [
            ["It is his first time on the path", "这是他第一次走这条路"],
            ["The path is too dangerous", "这条路太危险了"],
          ],
          [
            'Dad says: "I have walked on this path many times, but I have never seen a rainbow here before."',
            "爸爸走过很多次，但从没在那里见过彩虹。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-when-the-pond-froze",
      title: ["When the Pond Froze", "池塘结冰的时候"],
      body: `Every winter the pond behind our school freezes. Last year it got very cold in January. The air was ten degrees below zero, and for two weeks the pond was frozen hard.

The teachers said, "You must not walk on the ice." But we wanted to see the pond, so during every break we went and looked at it.

Under the ice the water was still. We could see fish moving slowly in the water. "Why don't they die?" asked my friend.

Our science teacher, Mr. Hall, told us. "The ice is like a roof," he said. "Under it the water doesn't freeze, and it stays at about four degrees. The fish move slowly, eat very little and wait for the spring."

In February the weather got warmer. The ice started to melt, and soon it was gone. One morning we saw the fish come up to eat. They were alive and well, and they looked as happy as we were.`,
      grammar: ["past-continuous", "should-and-must"],
      names: ["Mr", "Hall"],
      questions: [
        [
          ["Why didn't the children walk on the ice?", "孩子们为什么不在冰上走？"],
          ["The teachers said they must not", "老师说不准"],
          [
            ["The ice was too thin", "冰太薄了"],
            ["They had no time", "他们没时间"],
          ],
          ['The teachers said: "You must not walk on the ice."', "must not 表示禁止：老师不准他们在冰上走。"],
        ],
        [
          ["What did Mr. Hall say the ice is like?", "霍尔老师说冰像什么？"],
          ["A roof", "屋顶"],
          [
            ["A window", "窗户"],
            ["A bed", "床"],
          ],
          ['Mr. Hall says: "The ice is like a roof."', "冰像屋顶一样盖在上面，下面的水不结冰。"],
        ],
        [
          ["When did the ice melt?", "冰什么时候融化的？"],
          ["In February", "二月"],
          [
            ["In January", "一月"],
            ["In March", "三月"],
          ],
          [
            'The passage says: "In February the weather got warmer. The ice started to melt."',
            "一月很冷，池塘结冰；二月天气变暖，冰开始融化。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-astronauts-in-space",
      title: ["Astronauts in Space", "太空中的宇航员"],
      body: `Astronauts are people who travel into space in rockets. Some astronauts live and work for months on a space station that goes around the earth.

Life in space is very different. There is no up or down, so everything flies around: your food, your pens, even your water! Astronauts eat food from small bags, and they sleep in bags on the wall, so they don't fly around the room in the night.

Astronauts have to exercise for two hours every day, because in space your bones and your heart get weaker. They run and lift things every day to stay strong.

From the window of the space station, astronauts can see sixteen sunrises a day! They say the earth looks blue and white and very beautiful. You can't see any countries from space, only land, water and clouds.

Have you ever dreamed of going to space? Many children have. Perhaps someday you will be an astronaut too.`,
      grammar: [perfect, "have-to"],
      glossed: ["astronauts", "astronaut"],
      questions: [
        [
          ["Why do astronauts sleep in bags on the wall?", "宇航员为什么睡在墙上的袋子里？"],
          ["So they don't fly around the room", "这样就不会在房间里飘来飘去"],
          [
            ["Because it is cold", "因为很冷"],
            ["Because there are no beds", "因为没有床"],
          ],
          [
            'The passage says: "they sleep in bags on the wall, so they don\'t fly around the room in the night."',
            "太空里没有上下，东西都会飘，所以要睡在固定在墙上的袋子里。",
          ],
        ],
        [
          ["Why do astronauts have to exercise every day?", "宇航员为什么每天都要锻炼？"],
          ["Their bones and heart get weaker in space", "在太空里骨骼和心脏会变弱"],
          [
            ["They are bored", "他们很无聊"],
            ["They want to win a race", "他们想赢比赛"],
          ],
          [
            'The passage says: "because in space your bones and your heart get weaker."',
            "have to 表示必须：太空中骨骼和心脏会变弱，所以每天锻炼两小时。",
          ],
        ],
        [
          ["How many times a day can astronauts see the sun rise?", "宇航员一天能看到几次日出？"],
          ["Sixteen", "十六次"],
          [
            ["One", "一次"],
            ["Two", "两次"],
          ],
          ['The passage says: "astronauts can see sixteen sunrises a day!"', "空间站绕地球转得很快，一天能看到十六次日出。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-rainbow-after-the-storm",
      title: ["The Rainbow After the Storm", "暴风雨后的彩虹"],
      body: `Last Friday afternoon the sky suddenly went dark. There was thunder and lightning, and then a lot of rain. My little sister was scared, so we sat together at the window and watched the storm.

After half an hour the storm stopped. The sun came out, and the wet street was shining. Then my sister shouted, "Look!" Above the trees there was a huge rainbow. It went across the whole sky, from one side of the town to the other.

Have you ever seen a rainbow? You can see one when the sun is behind you and there is rain in front of you. The light of the sun goes into each tiny bit of water and comes out in all the colors, from red to purple.

My grandma says there is money at the end of a rainbow. But no one has ever found it, because you can never get to the end of a rainbow. When you walk to it, it moves too.

The rainbow stayed for ten minutes. Then it was gone. But my sister wasn't scared now. "Can we have another storm tomorrow?" she asked.`,
      grammar: [perfect, "past-simple-irregular"],
      questions: [
        [
          ["Why did the writer and the sister sit at the window?", "作者和妹妹为什么坐在窗边？"],
          ["The sister was scared of the storm", "妹妹害怕暴风雨"],
          [
            ["They were waiting for Dad", "她们在等爸爸"],
            ["They wanted to see the rainbow", "她们想看彩虹"],
          ],
          [
            'The passage says: "My little sister was scared, so we sat together at the window and watched the storm."',
            "妹妹害怕，所以她们一起坐在窗边看暴风雨；彩虹是后来才出现的。",
          ],
        ],
        [
          ["When can you see a rainbow?", "什么时候能看到彩虹？"],
          ["When the sun is behind you and there is rain in front of you", "太阳在身后、雨在前方的时候"],
          [
            ["At night", "夜里"],
            ["When it is foggy", "有雾的时候"],
          ],
          [
            'The passage says: "You can see one when the sun is behind you and there is rain in front of you."',
            "太阳在身后、前方有雨时，就能看到彩虹。",
          ],
        ],
        [
          ["Why can't you get to the end of a rainbow?", "为什么走不到彩虹的尽头？"],
          ["It moves when you walk to it", "你朝它走，它也会动"],
          [
            ["It is too far", "太远了"],
            ["It is dangerous", "很危险"],
          ],
          ['The passage says: "When you walk to it, it moves too."', "你走向彩虹时，它也跟着移动，所以永远走不到尽头。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-leaves-change-color",
      title: ["Why Leaves Change Color", "树叶为什么会变色"],
      body: `In summer, the leaves on most trees are green. But in autumn, in many parts of the world, they turn yellow, orange, red and brown. Then they fall to the ground. Why does this happen?

A leaf is like a small factory. It uses light from the sun, water and air to make food for the tree. To do this, it needs something green inside it. This green material gives the leaf its color in spring and summer.

In autumn, the days become shorter and colder. There is less light, so the tree stops making food. The green material in the leaves slowly breaks down and goes away. When the green goes, we can see other colors. The yellow and orange were in the leaves all summer, but the green was too strong, so we could not see them. Some trees also make new red colors in autumn.

Finally, the tree closes the place where each leaf joins the branch. The leaf cannot get water any more, so it dries and falls. In this way, the tree saves water and energy for the long, cold winter. In spring, new green leaves grow again.

Not all trees lose their leaves. Some trees, like the ones people use at Christmas, stay green all year.`,
      questions: [
        [
          ["What does a leaf use to make food for the tree?", "树叶用什么为树制造养分？"],
          ["Sunlight, water and air", "阳光、水和空气"],
          [
            ["Soil, rain and wind", "泥土、雨和风"],
            ["Only water from the ground", "只用地下的水"],
          ],
          ['"It uses sunlight, water and air to make food for the tree."', "它利用阳光、水和空气为树制造养分。"],
        ],
        [
          ["Why can we see yellow and orange in autumn?", "为什么秋天能看到黄色和橙色？"],
          ["The green goes away, so the other colors can be seen", "绿色消失了，其他颜色就显现出来"],
          [
            ["The cold weather paints the leaves", "寒冷的天气给叶子上了色"],
            ["The tree takes these colors from the soil", "树从泥土里吸收了这些颜色"],
          ],
          [
            '"The yellow and orange were in the leaves all summer, but the green was too strong, so we could not see them."',
            "黄色和橙色整个夏天都在叶子里，只是绿色太浓，我们看不见。",
          ],
        ],
        [
          ["Why do trees let their leaves fall?", "树为什么让叶子落下？"],
          ["To save water and energy for winter", "为冬天节省水分和能量"],
          [
            ["To make room for flowers in autumn", "为秋天开花腾出地方"],
            ["Because animals eat the leaves", "因为动物吃了叶子"],
          ],
          ['"In this way, the tree saves water and energy for the long, cold winter."', "这样，树就能为漫长寒冷的冬天节省水分和能量。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-where-rain-comes-from",
      title: ["Where Rain Comes From", "雨从哪里来"],
      body: `Have you ever wondered where rain comes from? The answer is simple: rain is old water. The water that falls on your umbrella today was once in a sea, a river or a lake.

It all starts with the sun. When the sun heats water, some of the water changes into a gas. You cannot see this gas, but it is in the air all around us. You can see this happen when wet clothes dry in the sun. The water does not just go away. It goes up into the air.

Warm air rises, so the gas goes higher and higher. High in the sky, the air is cold. There, the gas turns back into very tiny drops of water. Millions of these drops together make a cloud.

Inside the cloud, the tiny drops hit each other and join together. They become bigger and heavier. When they are too heavy to stay in the air, they fall to the ground as rain. If the air is very cold, they fall as snow.

The rain goes into rivers, lakes and the ground. In the end, most of it goes back to the sea. Then the sun heats it again, and everything starts again. This has been happening for millions of years.`,
      questions: [
        [
          ["What happens when the sun heats water?", "太阳给水加热时会发生什么？"],
          ["Some of the water changes into a gas", "一部分水变成气体"],
          [
            ["The water turns into ice", "水变成冰"],
            ["The water becomes salty", "水变咸了"],
          ],
          ['"When the sun heats water, some of the water changes into a gas."', "太阳给水加热时，一部分水会变成气体。"],
        ],
        [
          ["What is a cloud made of?", "云是由什么组成的？"],
          ["Millions of tiny drops of water", "数以百万计的小水滴"],
          [
            ["Smoke from cities and factories", "城市和工厂里的烟"],
            ["Gas that nobody can see", "谁也看不见的气体"],
          ],
          ['"Millions of these drops together make a cloud."', "无数这样的小水滴聚在一起就成了云。"],
        ],
        [
          ["When do the drops fall as snow?", "水滴什么时候会以雪的形式落下？"],
          ["When the air is very cold", "空气很冷的时候"],
          [
            ["When the drops are very small", "水滴很小的时候"],
            ["When the sun is very strong", "阳光很强的时候"],
          ],
          ['"If the air is very cold, they fall as snow."', "如果空气很冷，它们就会变成雪落下来。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-thunder-and-lightning",
      title: ["Thunder and Lightning", "雷和闪电"],
      body: `During a storm, you often see a bright light in the sky. A few seconds later, you hear a loud noise. The light is lightning, and the noise is thunder. But what are they, and why do they come at different times?

Lightning is electric power that jumps between a cloud and the ground, or between two clouds. It is very, very hot, about five times hotter than the surface of the sun. When lightning goes through the air, it heats the air in less than a second. The hot air moves out very fast and makes a loud noise. That noise is thunder.

Lightning and thunder happen at the same time. But light travels much faster than sound, so you see the lightning first. You can use this to know how far away the storm is. When you see lightning, count the seconds until you hear thunder. Every three seconds means the storm is about one kilometer away.

Lightning can be dangerous, so it is important to stay safe. If you hear thunder, go inside a building or a car. Do not stand under a tall tree, and get out of the water if you are swimming. Wait for thirty minutes after the last thunder before you go outside again.`,
      questions: [
        [
          ["What makes the noise of thunder?", "雷声是怎样产生的？"],
          ["Air that is heated very fast by lightning", "被闪电迅速加热的空气"],
          [
            ["Two clouds hitting each other", "两朵云相撞"],
            ["Rain falling on the ground", "雨落到地上"],
          ],
          [
            '"It heats the air in less than a second. The hot air moves out very fast and makes a loud noise. That noise is thunder."',
            "闪电在不到一秒内加热空气，热空气迅速向外扩散，发出巨响，这就是雷声。",
          ],
        ],
        [
          ["Why do we see lightning before we hear thunder?", "为什么我们先看到闪电后听到雷声？"],
          ["Light travels much faster than sound", "光传播得比声音快得多"],
          [
            ["Lightning happens before thunder", "闪电比雷声先发生"],
            ["Our eyes work faster than our ears", "眼睛比耳朵反应快"],
          ],
          [
            '"Lightning and thunder happen at the same time. But light travels much faster than sound."',
            "闪电和雷声同时发生，但光传播得比声音快得多。",
          ],
        ],
        [
          [
            "You see lightning and hear thunder six seconds later. How far away is the storm?",
            "你看到闪电，六秒后听到雷声。暴风雨离你多远？",
          ],
          ["About two kilometers", "大约两公里"],
          [
            ["About six kilometers", "大约六公里"],
            ["About half a kilometer", "大约半公里"],
          ],
          [
            '"Every three seconds means the storm is about one kilometer away." Six seconds means about two kilometers.',
            "每三秒表示约一公里，六秒就是约两公里。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-the-moon-changes-shape",
      title: ["Why the Moon Changes Shape", "月亮为什么会变形状"],
      body: `If you look at the moon every night for a month, you will see that its shape changes. Sometimes it is a full, round circle. Sometimes it is half a circle. Sometimes it is a thin line like a smile, and sometimes you cannot see it at all.

The moon does not make its own light. We can only see it because light from the sun shines on it. At any time, the sun shines on half of the moon. That half is bright, and the other half is dark.

The moon goes around the Earth. It takes about twenty-nine and a half days to go all the way around. As it moves, we see different parts of its bright half. When the moon is between the Earth and the sun, the bright half faces away from us, so we cannot see the moon. This is called the new moon.

A few days later, we see a thin bright line. Every night, we see a little more. After about two weeks, the whole bright half faces us, and we see a full moon. Then it slowly gets smaller again.

Many traditional festivals in China, like the Lantern Festival, happen on the night of a full moon.`,
      questions: [
        [
          ["Why can we see the moon?", "我们为什么能看见月亮？"],
          ["Light from the sun shines on it", "太阳光照在它上面"],
          [
            ["It makes its own light", "它自己会发光"],
            ["Light from the Earth shines on it", "地球的光照在它上面"],
          ],
          [
            '"The moon does not make its own light ... We can only see it because light from the sun shines on it."',
            "月亮自己不发光……我们能看到它，只是因为太阳光照在它上面。",
          ],
        ],
        [
          ["How long does the moon take to go around the Earth?", "月亮绕地球一圈要多久？"],
          ["About twenty-nine and a half days", "大约二十九天半"],
          [
            ["About two weeks", "大约两周"],
            ["About one year", "大约一年"],
          ],
          ['"It takes about twenty-nine and a half days to go all the way around."', "它绕一整圈大约要二十九天半。"],
        ],
        [
          ["Why can we not see the new moon?", "为什么看不见新月？"],
          ["Its bright half faces away from us", "它亮的那一半背对着我们"],
          [
            ["Clouds always cover it", "云总是把它遮住"],
            ["The sun is too bright at night", "夜里太阳太亮"],
          ],
          [
            '"When the moon is between the Earth and the sun, the bright half faces away from us, so we cannot see the moon."',
            "当月亮在地球和太阳之间时，亮的一半背对我们，所以我们看不见它。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-when-the-ground-shakes",
      title: ["When the Ground Shakes", "地面摇晃时"],
      body: `The ground under our feet feels very strong. But the outside of the Earth is not one piece. It is made of huge pieces of rock that move very, very slowly. Sometimes two pieces push against each other for many years. Then suddenly they move, and the ground shakes. This is an earthquake.

Most earthquakes are small, and people do not even feel them. But big earthquakes can break roads and bridges and make houses fall down. They can also cause huge waves in the sea.

Nobody can say exactly when an earthquake will happen. So it is important to know what to do. Many schools in China practice this every year.

If you are inside when the ground starts to shake, do not run outside. Get down on the floor. Go under a strong table or desk and hold on to it. Keep away from windows and glass. If there is no table, sit next to an inside wall and cover your head with your arms.

When the shaking stops, walk out carefully to an open place, away from tall houses, trees and electric lines. Do not use the lift. Listen to your teachers or other adults, and wait for news.`,
      questions: [
        [
          ["What causes an earthquake?", "地震是怎样发生的？"],
          ["Huge pieces of rock suddenly move", "巨大的岩块突然移动"],
          [
            ["Big waves hit the land", "大浪冲击陆地"],
            ["Strong winds blow over the ground", "大风吹过地面"],
          ],
          [
            '"Sometimes two pieces push against each other for many years. Then suddenly they move, and the ground shakes."',
            "有时两块岩石互相挤压很多年，然后突然移动，地面就摇晃起来。",
          ],
        ],
        [
          ["What should you do inside when the ground starts to shake?", "在室内时地面开始摇晃，应该怎么做？"],
          ["Get under a strong table and hold on to it", "躲到结实的桌子下面并抓牢"],
          [
            ["Run outside as fast as you can", "尽快跑到外面"],
            ["Stand next to a window", "站到窗户旁边"],
          ],
          [
            '"Do not run outside. Get down on the floor. Go under a strong table or desk and hold on to it."',
            "不要往外跑，趴到地上，躲到结实的桌子下面抓牢。",
          ],
        ],
        [
          ["Where should you go after the shaking stops?", "摇晃停止后应该去哪里？"],
          ["To an open place away from tall houses and trees", "到远离高楼和树木的空地"],
          [
            ["Into the lift to go down quickly", "坐电梯快速下楼"],
            ["Back to your desk to study", "回到桌前学习"],
          ],
          [
            '"When the shaking stops, walk out carefully to an open place, away from tall houses, trees and electric lines."',
            "摇晃停止后，小心走到远离高楼、树木和电线的空地上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-tree-planting-day",
      title: ["Tree Planting Day", "植树节"],
      body: `In China, March the twelfth is Tree Planting Day. It has been a special day since 1979. Every spring, millions of people, including many students, go out to plant trees.

Why are trees so important? First, they clean the air. They take in some of the gas that cars and factories make, and they give out the clean air that we need. Second, trees protect the soil. Their roots hold the soil, so wind and rain cannot easily carry it away. Third, they are homes for birds, insects and many other animals. And on a hot summer day, it is much cooler under a tree.

Last March, my class planted trees on a hill outside our city. Each group of four students had one young tree, some tools and water. First, we dug a deep hole. Then we put the tree in carefully and filled the hole with soil. We pushed the soil down hard with our feet. Finally, we gave the tree lots of water.

Our teacher told us to write our names on a small card and tie it to our tree. "Come back and visit it," she said. "Trees grow slowly, but they can live for a hundred years."

I am going to visit my tree every spring.`,
      questions: [
        [
          ["When is Tree Planting Day in China?", "中国的植树节是哪一天？"],
          ["March the twelfth", "三月十二日"],
          [
            ["April the first", "四月一日"],
            ["October the first", "十月一日"],
          ],
          ['"In China, March the twelfth is Tree Planting Day."', "在中国，三月十二日是植树节。"],
        ],
        [
          ["How do trees protect the soil?", "树怎样保护土壤？"],
          ["Their roots hold the soil", "它们的根抓住土壤"],
          [
            ["Their leaves cover the soil", "它们的叶子盖住土壤"],
            ["They stop the rain from falling", "它们阻止下雨"],
          ],
          ['"Their roots hold the soil, so wind and rain cannot easily carry it away."', "树根抓住土壤，风雨就不容易把它带走。"],
        ],
        [
          ["What did the students tie to their trees?", "学生们在树上系了什么？"],
          ["A card with their names", "写有自己名字的卡片"],
          [
            ["A bottle of water", "一瓶水"],
            ["A small red flag", "一面小红旗"],
          ],
          [
            '"Our teacher told us to write our names on a small card and tie it to our tree."',
            "老师让我们把名字写在小卡片上，系在我们的树上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-the-sea-is-salty",
      title: ["Why the Sea Is Salty", "海水为什么是咸的"],
      body: `If you swim in the sea, you will notice that the water tastes very salty. But the water in rivers and lakes does not. Why is the sea salty?

The salt comes from rocks on land. Rain water has a little gas from the air in it, which makes it a little sour. When this rain falls on rocks, it slowly breaks off very tiny bits of them. Some of these bits are salt. Rivers carry the salt to the sea.

When the sun heats the sea, the water goes up into the air, but the salt stays behind. Then the rivers bring more salt. This has happened for millions of years, so a lot of salt has built up in the sea.

Some salt also comes from under the sea floor, where hot rocks come out of the earth.

How much salt is in the sea? About three and a half percent of sea water is salt. If you took all the salt out of the sea and put it on land, it would cover all the land on Earth more than one hundred and fifty meters deep.

Never drink sea water, even if you are very thirsty. It has so much salt that it makes your body lose more water.`,
      questions: [
        [
          ["Where does the salt in the sea first come from?", "海里的盐最初来自哪里？"],
          ["From rocks on land", "来自陆地上的岩石"],
          [
            ["From fish in the sea", "来自海里的鱼"],
            ["From the clouds", "来自云"],
          ],
          ['"The salt comes from rocks on land."', "盐来自陆地上的岩石。"],
        ],
        [
          ["Why does salt build up in the sea?", "盐为什么会在海里越积越多？"],
          ["The water goes up into the air, but the salt stays behind", "水蒸发到空气中，盐却留了下来"],
          [
            ["People throw salt into the sea", "人们往海里倒盐"],
            ["Fish make salt", "鱼会产生盐"],
          ],
          [
            '"When the sun heats the sea, the water goes up into the air, but the salt stays behind."',
            "太阳晒热海水时，水升到空中，盐却留了下来。",
          ],
        ],
        [
          ["Why should you never drink sea water?", "为什么千万不能喝海水？"],
          ["It makes your body lose more water", "它会让身体失去更多水分"],
          [
            ["It is too cold to drink", "它太凉了"],
            ["It has too many fish in it", "里面鱼太多"],
          ],
          ['"It has so much salt that it makes your body lose more water."', "海水含盐太多，会让身体失去更多水分。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-mountains-of-fire",
      title: ["Mountains of Fire", "火山"],
      body: `A volcano is a mountain with a hole at the top. Deep under the ground, it is so hot that rock melts. It becomes hot and soft, almost like very thick soup. When the pressure under the ground becomes too strong, this hot rock comes out of the top of the volcano with gas and smoke. Sometimes it comes out slowly, like a river of fire.

The hot rock is very dangerous. It can be more than one thousand degrees. Clouds of smoke and tiny pieces of rock can cover the sky for days and make it hard for planes to fly.

There are about one thousand three hundred volcanoes in the world that may wake up again. Many of them are around the Pacific Ocean.

Even so, many people live near volcanoes. Why? The soil near a volcano is very good for growing food, because the old rock from inside the earth makes it rich. Some places also use the heat from under the ground to make electric power.

Today, scientists watch volcanoes carefully. Small earthquakes, changes in the ground and new gas can show that a volcano may wake up soon. Then the people who live near it can leave in time.`,
      glossed: ["volcano", "volcanoes"],
      questions: [
        [
          ["What comes out of the top of a volcano?", "火山顶部会喷出什么？"],
          ["Hot rock, gas and smoke", "炽热的岩石、气体和烟"],
          [
            ["Cold water and ice", "冷水和冰"],
            ["Sand and trees", "沙子和树"],
          ],
          ['"This hot rock comes out of the top of the volcano with gas and smoke."', "这种炽热的岩石带着气体和烟从火山顶喷出来。"],
        ],
        [
          ["Why do many people live near volcanoes?", "为什么很多人住在火山附近？"],
          ["The soil is very good for growing food", "那里的土壤非常适合耕种"],
          [
            ["The weather is always cool", "那里天气总是很凉爽"],
            ["There are no earthquakes there", "那里没有地震"],
          ],
          ['"The soil near a volcano is very good for growing food."', "火山附近的土壤非常适合耕种。"],
        ],
        [
          ["How can scientists know that a volcano may wake up soon?", "科学家怎样知道火山可能快要喷发？"],
          ["They watch for small earthquakes, changes in the ground and new gas", "他们观察小地震、地面变化和新出现的气体"],
          [
            ["They count the planes in the sky", "他们数天上的飞机"],
            ["They ask the farmers", "他们问农民"],
          ],
          [
            '"Small earthquakes, changes in the ground and new gas can show that a volcano may wake up soon."',
            "小地震、地面变化和新的气体都可能说明火山快要喷发了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-fast-growing-bamboo",
      title: ["The Fast-Growing Bamboo", "长得飞快的竹子"],
      body: `Bamboo looks like a tree, but it is really a type of grass. It is also one of the fastest growing plants in the world. Some types of bamboo can grow almost one meter in a single day!

There are more than one thousand types of bamboo. Most of them grow in warm, wet places in Asia, Africa and South America. China has more types of bamboo than any other country.

Bamboo is very useful. It is light but very strong, so people use it to build houses and bridges. People also make many everyday things from it, such as chopsticks, baskets, chairs and even paper. Young bamboo can be cooked and eaten.

Bamboo is also important for animals. Pandas eat almost nothing else. They can eat more than twenty kilos of it every day.

Bamboo is good for the environment too. It grows back quickly after people cut it, so we do not need to plant it again. Its roots help to hold the soil in place on hills when it rains.

In Chinese art and poems, bamboo is a sign of a strong and honest person, because it bends in the wind but does not break.`,
      names: ["Asia", "Africa"],
      glossed: ["bamboo", "baskets", "bends"],
      questions: [
        [
          ["What kind of plant is bamboo really?", "竹子其实是哪类植物？"],
          ["A type of grass", "一种草"],
          [
            ["A type of tree", "一种树"],
            ["A type of flower", "一种花"],
          ],
          ['"Bamboo looks like a tree, but it is really a type of grass."', "竹子看起来像树，但其实是一种草。"],
        ],
        [
          ["How much can some types of bamboo grow in a day?", "有些竹子一天能长多少？"],
          ["Almost one meter", "将近一米"],
          [
            ["About one centimeter", "大约一厘米"],
            ["About ten meters", "大约十米"],
          ],
          ['"Some types of bamboo can grow almost one meter in a single day!"', "有些竹子一天就能长将近一米！"],
        ],
        [
          ["Why is bamboo a sign of a strong person in Chinese art?", "在中国艺术中，竹子为什么象征坚强的人？"],
          ["It bends in the wind but does not break", "它随风弯曲却不折断"],
          [
            ["It is green all year", "它一年四季都是绿的"],
            ["Pandas like to eat it", "熊猫喜欢吃它"],
          ],
          [
            '"Bamboo is a sign of a strong and honest person, because it bends in the wind but does not break."',
            "竹子象征坚强正直的人，因为它在风中弯曲却不会折断。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-no-two-snowflakes-are-the-same",
      title: ["No Two Snowflakes Are the Same", "没有两片相同的雪花"],
      body: `When it is very cold, the rain in the clouds does not fall as water. It falls as snow. But how does snow happen?

High in the sky, the air is very cold. There, tiny drops of water freeze around very small pieces of dust or other things in the air. This makes a tiny piece of ice. As it falls through the cloud, more water freezes on it, and it slowly grows into a snowflake.

Almost every snowflake has six sides or six arms. This is because of the way water freezes. But the shape of each arm depends on the temperature and the water in the air. As a snowflake falls, it passes through a lot of different air, so it grows in its own way. This is why people say that no two snowflakes are the same.



Snow looks white, but each tiny piece is clear, like glass. It looks white because of the way light moves through all the pieces together.

Fresh snow is also very quiet. It has a lot of air inside, so it takes in sound. That is why the world seems so quiet after a snowy night.

The first person who photographed a snowflake was an American farmer, Wilson Bentley, in 1885.`,
      names: ["Wilson", "Bentley"],
      glossed: ["snowflake", "snowflakes", "dust", "photographed"],
      questions: [
        [
          ["How many sides or arms does almost every snowflake have?", "几乎每片雪花有几条边或几个分支？"],
          ["Six", "六个"],
          [
            ["Four", "四个"],
            ["Eight", "八个"],
          ],
          ['"Almost every snowflake has six sides or six arms."', "几乎每片雪花都有六条边或六个分支。"],
        ],
        [
          ["Why are no two snowflakes the same?", "为什么没有两片雪花是相同的？"],
          ["Each one passes through different air as it falls", "每片落下时穿过不同的空气"],
          [
            ["Each one comes from a different cloud", "每片来自不同的云"],
            ["People cut them in different shapes", "人们把它们剪成不同的形状"],
          ],
          [
            '"As a snowflake falls, it passes through a lot of different air, so it grows in its own way."',
            "雪花下落时穿过许多不同的空气，所以每片都长成自己的样子。",
          ],
        ],
        [
          ["Why is the world quiet after a snowy night?", "为什么下雪后的世界很安静？"],
          ["Fresh snow takes in sound", "新雪会吸收声音"],
          [
            ["Everyone stays in bed", "所有人都待在床上"],
            ["Birds fly to warm places", "鸟儿都飞到暖和的地方去了"],
          ],
          ['"It has a lot of air inside, so it takes in sound."', "它里面有很多空气，所以会吸收声音。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-long-river",
      title: ["The Long River", "长江"],
      body: `The Yangtze is the longest river in China and in Asia. It is about six thousand three hundred kilometers long. Only two rivers in the world are longer: the Nile in Africa and the Amazon in South America. In Chinese, its name means "Long River".

The Yangtze starts high in the mountains of Qinghai, where the snow melts. Then it travels east across China and goes into the sea near Shanghai. On its way, it passes through many big cities, such as Chongqing, Wuhan and Nanjing.

The river is very important for China. About one third of the people in China live near it. Farmers use its water for rice and other crops. Big ships carry goods up and down the river every day.

In some places, the river goes between very high mountains. The most famous part is the Three Gorges. There, the cliffs on both sides rise hundreds of meters into the sky. Today, there is a huge dam there. It is the biggest power station in the world. It makes electric power for millions of homes.

Many rare animals live in it too, such as the finless porpoise. People are working hard to keep the river clean.`,
      names: ["Yangtze", "Asia", "Nile", "Africa", "Amazon", "Qinghai", "Shanghai", "Chongqing", "Wuhan", "Nanjing", "Three", "Gorges"],
      glossed: ["crops", "goods", "cliffs", "dam", "rare", "finless", "porpoise"],
      questions: [
        [
          ["How long is the Yangtze?", "长江有多长？"],
          ["About six thousand three hundred kilometers", "大约六千三百公里"],
          [
            ["About six hundred kilometers", "大约六百公里"],
            ["About sixty thousand kilometers", "大约六万公里"],
          ],
          ['"It is about six thousand three hundred kilometers long."', "它大约有六千三百公里长。"],
        ],
        [
          ["Where does the Yangtze go into the sea?", "长江在哪里入海？"],
          ["Near Shanghai", "上海附近"],
          [
            ["Near Chongqing", "重庆附近"],
            ["In Qinghai", "在青海"],
          ],
          ['"Then it travels east across China and goes into the sea near Shanghai."', "然后它向东流过中国，在上海附近入海。"],
        ],
        [
          ["What is at the Three Gorges today?", "如今三峡有什么？"],
          ["A huge dam and power station", "一座巨大的大坝和电站"],
          [
            ["A new airport", "一座新机场"],
            ["A big desert", "一大片沙漠"],
          ],
          [
            '"Today, there is a huge dam there. It is the biggest power station in the world."',
            "如今那里有一座巨大的大坝，它是世界上最大的电站。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-reading-the-clouds",
      title: ["Reading the Clouds", "看云识天气"],
      body: `Look up at the sky. What can you see? Clouds can tell us a lot about the weather, if we know how to read them.

A cloud is made of millions of tiny drops of water or tiny pieces of ice. When warm air goes up, it gets colder. The water in the air turns into tiny drops, and these drops make a cloud.

There are many types of clouds, but here are three of the most common.

Cumulus clouds look like big pieces of white cotton. They usually appear on sunny days, and they mean good weather. But if they grow very tall and dark in the afternoon, a storm may come.

Stratus clouds are flat and gray. They cover the sky like a blanket. They often bring light rain, and when they are very low, we call them fog.

Cirrus clouds are thin and white, very high in the sky. They look like long hairs. They do not bring rain, but they often mean the weather will change in a day or two.

The darkest and tallest cloud is the cumulonimbus. It brings heavy rain, thunder and lightning, and sometimes ice.

There is an old saying: "Red sky at night, good weather in the morning." It is often right.`,
      names: ["Cumulus", "Stratus", "Cirrus"],
      glossed: ["cumulus", "stratus", "cirrus", "cumulonimbus", "cotton", "blanket", "hairs", "lightning"],
      questions: [
        [
          ["What is a cloud made of?", "云由什么组成？"],
          ["Tiny drops of water or tiny pieces of ice", "小水滴或小冰晶"],
          [
            ["Smoke from factories", "工厂的烟"],
            ["Dust from the ground", "地上的灰尘"],
          ],
          ['"A cloud is made of millions of tiny drops of water or tiny pieces of ice."', "云是由无数小水滴或小冰晶组成的。"],
        ],
        [
          ["What do cumulus clouds usually mean?", "积云通常意味着什么？"],
          ["Good weather", "好天气"],
          [
            ["Heavy snow", "大雪"],
            ["A long storm", "长时间的暴风雨"],
          ],
          ['"They usually appear on sunny days, and they mean good weather."', "它们通常出现在晴天，意味着好天气。"],
        ],
        [
          ["Which cloud brings thunder and lightning?", "哪种云会带来雷电？"],
          ["The cumulonimbus", "积雨云"],
          [
            ["Cirrus clouds", "卷云"],
            ["Stratus clouds", "层云"],
          ],
          [
            '"The darkest and tallest cloud is the cumulonimbus. ... It brings heavy rain, thunder and lightning."',
            "最黑最高的云是积雨云……它带来大雨和雷电。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-we-have-seasons",
      title: ["Why We Have Seasons", "为什么有四季"],
      body: `In many places in the world, there are four seasons: spring, summer, autumn and winter. But why does the weather change during the year?

Many people think that summer comes when the Earth is nearer to the sun. But this is not true. In fact, the Earth is nearest to the sun in early January, which is winter in China!

The real reason is that the Earth leans a little to one side. As the Earth goes around the sun, this lean stays the same. So for half of the year, the north half of the Earth leans toward the sun. For the other half of the year, it leans away from the sun.

When the north half leans toward the sun, the sun is high in the sky, and the days are long. It is hot. This is summer. When the north half leans away, the sun is low, the days are short, and it is cold. This is winter.

The south half of the Earth has the opposite seasons. So when it is summer in China, it is winter in Australia.

Near the middle of the Earth, the sun is always high, so it is hot all year. Instead of four seasons, many places there have a wet season and a dry season.`,
      names: ["Earth", "Australia"],
      glossed: ["leans", "lean", "sunlight", "opposite"],
      questions: [
        [
          ["When is the Earth nearest to the sun?", "地球什么时候离太阳最近？"],
          ["In early January", "一月初"],
          [
            ["In July", "七月"],
            ["In April", "四月"],
          ],
          [
            '"In fact, the Earth is nearest to the sun in early January, which is winter in China!"',
            "事实上，地球在一月初离太阳最近，那时中国正是冬天！",
          ],
        ],
        [
          ["What is the real reason for the seasons?", "季节变化的真正原因是什么？"],
          ["The Earth leans a little to one side", "地球稍微向一侧倾斜"],
          [
            ["The sun gets bigger in summer", "太阳在夏天变大"],
            ["The moon moves closer", "月亮靠得更近"],
          ],
          ['"The real reason is that the Earth leans a little to one side."', "真正的原因是地球稍微向一侧倾斜。"],
        ],
        [
          ["What season is it in Australia when it is summer in China?", "中国是夏天时，澳大利亚是什么季节？"],
          ["Winter", "冬天"],
          [
            ["Summer", "夏天"],
            ["Spring", "春天"],
          ],
          ['"So when it is summer in China, it is winter in Australia."', "所以中国是夏天时，澳大利亚是冬天。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-where-wind-comes-from",
      title: ["Where Wind Comes From", "风从哪里来"],
      body: `We cannot see the wind, but we can feel it and see what it does. It moves the leaves on trees, pushes clouds across the sky and makes waves on the sea. But where does wind come from?

The answer is the sun. The sun does not warm the earth the same everywhere. Land gets warm faster than water, and places near the middle of the earth get more heat than places near the top and bottom.

When air gets warm, it goes up. Then cooler air moves in to take its place. This moving air is wind.

You can feel this at the beach. On a sunny day, the land gets hot faster than the sea. The warm air over the land goes up, and cool air from the sea moves in. So in the afternoon, there is often a cool wind from the sea. At night, the land gets cool faster, and the wind often changes direction.

Wind can be gentle or very strong. The strongest winds are in typhoons. Their winds can be more than two hundred kilometers an hour, strong enough to break trees and houses.

Wind is also useful. Today, huge wind turbines make clean electric power from it, without any smoke.`,
      glossed: ["direction", "gentle", "typhoons", "turbines"],
      questions: [
        [
          ["Where does wind come from?", "风从哪里来？"],
          ["From the sun warming the earth in different ways", "来自太阳对地球的不均匀加热"],
          [
            ["From the trees moving", "来自树木摆动"],
            ["From the moon", "来自月亮"],
          ],
          ['"The answer is the sun. The sun does not warm the earth the same everywhere."', "答案是太阳。太阳对地球各处的加热并不一样。"],
        ],
        [
          ["Why is there often a cool wind from the sea in the afternoon?", "为什么下午常有凉风从海上吹来？"],
          ["Warm air over the land goes up, and cool air from the sea moves in", "陆地上的暖空气上升，海上的凉空气流进来"],
          [
            ["The sea is warmer than the land", "海比陆地暖"],
            ["Ships make the wind", "船造成了风"],
          ],
          ['"The warm air over the land goes up, and cool air from the sea moves in."', "陆地上的暖空气上升，海上的凉空气流进来。"],
        ],
        [
          ["How are wind turbines useful?", "风力发电机有什么用？"],
          ["They make clean electric power", "它们产生清洁电力"],
          [
            ["They stop typhoons", "它们阻止台风"],
            ["They push ships", "它们推动船只"],
          ],
          [
            '"Today, huge wind turbines make clean electric power from it, without any smoke."',
            "如今，巨大的风力发电机用风产生清洁电力，没有任何烟。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-highest-mountain",
      title: ["The Highest Mountain", "最高的山"],
      body: `Mount Everest is the highest mountain in the world. It is on the border between China and Nepal. In Chinese, it is called Qomolangma. In 2020, China and Nepal measured it together. They found that it is 8,849 meters high.

Everest is so high that the air at the top is very thin. There is only about one third as much oxygen as near the sea. Most climbers carry bottles of oxygen to help them breathe. The temperature at the top can be minus forty degrees, and the wind can be very strong.

How did Everest become so high? About fifty million years ago, India began to push into Asia. It moved very slowly. The ground between them went up and made high mountains. Everest still grows a little every year.

In 1953, Edmund Hillary and Tenzing Norgay were the first people to reach the top. In 1960, three Chinese climbers reached the top from the north side for the first time.

Today, hundreds of people try to climb Everest every year. But it is still very dangerous. Climbers also leave a lot of rubbish there. Now many people are working to clean it up.`,
      names: ["Mount", "Everest", "Nepal", "Qomolangma", "Asia", "Edmund", "Hillary", "Tenzing", "Norgay"],
      glossed: ["border", "measured", "oxygen", "climbers", "breathe", "minus"],
      questions: [
        [
          ["How high is Everest?", "珠穆朗玛峰有多高？"],
          ["8,849 meters", "8849米"],
          [
            ["4,849 meters", "4849米"],
            ["18,849 meters", "18849米"],
          ],
          ['"They found that it is 8,849 meters high."', "他们测得它高8849米。"],
        ],
        [
          ["Why do most climbers carry bottles of oxygen?", "为什么大多数登山者带氧气瓶？"],
          ["The air at the top is very thin", "山顶空气非常稀薄"],
          [
            ["The bottles keep them warm", "瓶子能给他们保暖"],
            ["They need water", "他们需要水"],
          ],
          ['"Everest is so high that the air at the top is very thin."', "珠峰太高了，山顶的空气非常稀薄。"],
        ],
        [
          ["Who first reached the top in 1953?", "1953年谁最先登顶？"],
          ["Edmund Hillary and Tenzing Norgay", "埃德蒙·希拉里和丹增·诺尔盖"],
          [
            ["Three Chinese climbers", "三名中国登山者"],
            ["A team from India", "一支印度队伍"],
          ],
          [
            '"In 1953, Edmund Hillary and Tenzing Norgay were the first people to reach the top."',
            "1953年，埃德蒙·希拉里和丹增·诺尔盖成为最先登顶的人。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-gardens-under-the-sea",
      title: ["Gardens Under the Sea", "海底花园"],
      body: `In warm, clear seas, there are places that look like beautiful gardens under the water. They are called coral reefs. But coral is not a plant or a stone. It is made of millions of tiny animals.

Each tiny coral animal lives in a hard shell that it makes itself. When many of these animals live together for hundreds or thousands of years, their shells build up into huge reefs. The biggest is the Great Barrier Reef near Australia. It is about two thousand three hundred kilometers long, and you can even see it from space.

Coral reefs cover less than one percent of the ocean floor. But about one quarter of all the animals in the sea live in or near them. There are bright fish, turtles, sharks, crabs and many more. Reefs also protect the coast from big waves, and millions of people get food from them.

Today, coral reefs are in danger. When the sea gets too warm, the coral turns white and can die. In the last thirty years, the world has lost a large part of its coral. Dirty water also hurts reefs.

Scientists are working to protect them. Some are even growing new coral in special gardens under the sea and planting it on old reefs.`,
      names: ["Great", "Barrier", "Reef", "Australia"],
      glossed: ["coral", "reefs", "reef", "shell", "shells", "turtles", "sharks", "crabs", "coast"],
      questions: [
        [
          ["What is coral made of?", "珊瑚是由什么组成的？"],
          ["Millions of tiny animals", "数百万微小的动物"],
          [
            ["Plants", "植物"],
            ["Stones", "石头"],
          ],
          [
            '"But coral is not a plant or a stone. It is made of millions of tiny animals."',
            "但珊瑚既不是植物也不是石头，它由数百万微小的动物组成。",
          ],
        ],
        [
          ["How many sea animals live in or near coral reefs?", "有多少海洋动物生活在珊瑚礁里或附近？"],
          ["About one quarter of all the animals in the sea", "大约海洋所有动物的四分之一"],
          [
            ["Almost none", "几乎没有"],
            ["Only a few fish", "只有几条鱼"],
          ],
          [
            '"But about one quarter of all the animals in the sea live in or near them."',
            "但海洋里大约四分之一的动物生活在珊瑚礁里或附近。",
          ],
        ],
        [
          ["What happens when the sea gets too warm?", "海水太热会怎样？"],
          ["The coral turns white and can die", "珊瑚变白，可能死亡"],
          [
            ["The coral grows faster", "珊瑚长得更快"],
            ["The fish change color", "鱼会变色"],
          ],
          ['"When the sea gets too warm, the coral turns white and can die."', "海水太热时，珊瑚会变白，并可能死去。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-hot-days-and-cold-nights-in-the-desert",
      title: ["Hot Days and Cold Nights in the Desert", "沙漠里的热昼冷夜"],
      body: `Most people think deserts are always hot. But a desert is a place where very little rain falls. Some deserts are very cold. In fact, the biggest desert in the world is Antarctica!

Hot deserts, like the Sahara in Africa and the Taklamakan in the north-west of China, have a surprising secret: they can be very cold at night. In the Sahara, it can be more than forty degrees during the day and close to zero at night.

Why does this happen? The answer is water. In most places, there is water in the air and clouds in the sky. They act like a blanket. During the day, they stop some heat from the sun from reaching the ground. At night, they keep the heat in.

But in a desert, the air is very dry, and there are almost no clouds. So in the day, the sun makes the sand and rocks very hot. At night, nothing holds the heat in, and it goes quickly back into the sky.

Many animals hide under the ground during the hot day and come out at night. People who live in deserts often wear long, loose clothes. These protect them from the sun in the day and keep them warm at night.`,
      names: ["Antarctica", "Sahara", "Africa", "Taklamakan"],
      glossed: ["north-west", "surprising", "secret", "blanket", "loose"],
      questions: [
        [
          ["What is a desert?", "什么是沙漠？"],
          ["A place where very little rain falls", "降雨很少的地方"],
          [
            ["A place that is always hot", "总是很热的地方"],
            ["A place with many trees", "有很多树的地方"],
          ],
          ['"A desert is a place where very little rain falls."', "沙漠是降雨极少的地方。"],
        ],
        [
          ["Why do deserts get cold at night?", "沙漠夜里为什么会变冷？"],
          ["There are no clouds or water in the air to keep the heat in", "没有云和空气中的水分保住热量"],
          [
            ["The sand is always cold", "沙子总是冷的"],
            ["The wind comes from the sea", "风从海上吹来"],
          ],
          ['"At night, nothing holds the heat in, and it goes quickly back into the sky."', "夜里没有东西保住热量，热量很快散回天空。"],
        ],
        [
          ["Why do people in deserts wear long, loose clothes?", "沙漠里的人为什么穿宽松的长衣服？"],
          ["They protect them from the sun and keep them warm at night", "白天防晒，晚上保暖"],
          [
            ["They are cheaper", "它们更便宜"],
            ["They help them run faster", "帮他们跑得更快"],
          ],
          ['"These protect them from the sun in the day and keep them warm at night."', "这些衣服白天能防晒，晚上能保暖。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-journey-of-water",
      title: ["The Journey of Water", "水的旅程"],
      body: `The water you drink today might be millions of years old. This is because water on Earth moves around in a never-ending circle. Scientists call it the water cycle.

It starts with the sun. When the sun heats the sea, rivers and lakes, some of the water turns into a gas and goes up into the air. You cannot see it.

High in the sky, the air is cold. The water in the air gets cold and turns back into tiny drops. Millions of these drops together make clouds.

When the drops in a cloud join and become too heavy, they fall to the ground. This is rain. If it is very cold, they fall as snow.

Some of the rain goes into rivers, which carry it back to the sea. Some goes into the ground. Plants drink it with their roots, and people get it from wells. In cold places, some water stays as ice for thousands of years.

Then the sun heats the water again, and the journey starts once more.

The amount of water on Earth stays almost the same. But only a very small part of it is fresh water that we can drink. Most of it is salty water in the sea. That is why we must not waste it.`,
      names: ["Earth"],
      glossed: ["journey", "never-ending", "cycle", "gas", "wells", "amount", "waste"],
      questions: [
        [
          ["What makes the water go up into the air?", "是什么让水升到空中？"],
          ["The sun warms it", "太阳加热它"],
          [
            ["The wind pushes it", "风推它"],
            ["Fish move it", "鱼带动它"],
          ],
          [
            '"When the sun heats the sea, rivers and lakes, some of the water turns into a gas and goes up into the air."',
            "太阳加热大海、河流和湖泊时，一部分水变成气体升到空中。",
          ],
        ],
        [
          ["When does water fall from a cloud?", "水什么时候从云里落下？"],
          ["When the drops join and become too heavy", "水滴聚集变得太重时"],
          [
            ["When the sun is very hot", "太阳很热时"],
            ["Only at night", "只在夜里"],
          ],
          ['"When the drops in a cloud join and become too heavy, they fall to the ground."', "云里的水滴聚集变得太重时，就会落到地面。"],
        ],
        [
          ["Why must we not waste water?", "为什么我们不能浪费水？"],
          ["Only a small part of water on Earth is fresh water we can drink", "地球上只有很少一部分是能喝的淡水"],
          [
            ["Water is very expensive", "水很贵"],
            ["The sun will stop", "太阳会停止"],
          ],
          ['"But only a very small part of it is fresh water that we can drink."', "但只有很小一部分是我们能喝的淡水。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-sea-goes-up-and-down",
      title: ["The Sea Goes Up and Down", "潮起潮落"],
      body: `If you spend a whole day on a beach, you will notice something strange. In the morning, the sea may come almost up to your towel. By the afternoon, it may be far away, and you can walk on wet sand and see rocks and small pools. Later, the water comes back again.

These changes are called tides. When the water is high on the beach, it is high tide. When it is far out, it is low tide. In most places, there are two high tides and two low tides every day.

What makes the tides? The answer is the moon. The moon pulls on the Earth, and it pulls the water of the oceans most easily. The water on the side of the Earth near the moon gets pulled into a hill. As the Earth turns, different beaches pass under this hill of water.

The sun pulls on the oceans too, but less. When the sun and the moon pull in a line, at the full moon and the new moon, the tides are the biggest.

Tides can be dangerous. The water can come back faster than people think. Before you walk far out on the sand, always check the times of the tides. Many people have been caught by the sea.`,
      names: ["Earth"],
      glossed: ["towel", "tides", "tide", "oceans", "pulls", "pulled", "pull"],
      questions: [
        [
          ["How many high tides are there every day in most places?", "大多数地方每天有几次涨潮？"],
          ["Two", "两次"],
          [
            ["One", "一次"],
            ["Four", "四次"],
          ],
          ['"In most places, there are two high tides and two low tides every day."', "大多数地方每天有两次涨潮和两次落潮。"],
        ],
        [
          ["What mainly makes the tides?", "潮汐主要是什么造成的？"],
          ["The moon", "月亮"],
          [
            ["The wind", "风"],
            ["Big ships", "大船"],
          ],
          ['"What makes the tides? The answer is the moon."', "是什么造成了潮汐？答案是月亮。"],
        ],
        [
          ["When are the tides the biggest?", "什么时候潮汐最大？"],
          ["At the full moon and the new moon", "满月和新月时"],
          [
            ["In the afternoon", "下午"],
            ["In winter", "冬天"],
          ],
          [
            '"When the sun and the moon pull in a line, at the full moon and the new moon, the tides are the biggest."',
            "当太阳和月亮在一条线上拉动海水时，也就是满月和新月时，潮汐最大。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-a-world-under-the-ground",
      title: ["A World Under the Ground", "地下的世界"],
      body: `Under some hills and mountains, there are huge caves. Some are as big as a football field. Some go on for hundreds of kilometers. How did they get there?

Most caves are made by water. Rain water falls on the ground and goes down through small holes in the rock. This water is a little like weak acid. Over a very long time, it slowly eats away some rock. Small holes become large rooms and long passages. This takes hundreds of thousands of years.

Inside many caves, you can see strange shapes made of stone. Some hang down from the roof like icicles. Others grow up from the floor. They form when water drops slowly over and over again. Each drop leaves a tiny bit of rock behind. These shapes grow very slowly, often only about one centimeter in a hundred years.

Caves are dark, quiet and cool. Bats sleep in them during the day. Some caves have fish and insects with no eyes, because they live their whole life in the dark.

The longest cave in the world is Mammoth Cave in the United States. People have found more than six hundred and eighty kilometers of it, and they are still finding more.`,
      names: ["Mammoth", "Cave", "United", "States"],
      glossed: ["caves", "cave", "field", "acid", "passages", "icicles", "form", "centimeter", "bats", "insects"],
      questions: [
        [
          ["What makes most caves?", "大多数洞穴是什么形成的？"],
          ["Water", "水"],
          [
            ["Animals", "动物"],
            ["People", "人"],
          ],
          ['"Most caves are made by water."', "大多数洞穴是水形成的。"],
        ],
        [
          ["How fast do the stone shapes grow?", "那些石头形状长得多快？"],
          ["Often about one centimeter in a hundred years", "常常一百年才长约一厘米"],
          [
            ["One meter a year", "一年一米"],
            ["One centimeter a day", "一天一厘米"],
          ],
          [
            '"These shapes grow very slowly, often only about one centimeter in a hundred years."',
            "这些形状长得很慢，常常一百年才长一厘米左右。",
          ],
        ],
        [
          ["Why do some cave fish have no eyes?", "为什么有些洞里的鱼没有眼睛？"],
          ["They live their whole life in the dark", "它们一生都生活在黑暗中"],
          [
            ["The water is too cold", "水太冷"],
            ["Bats eat their eyes", "蝙蝠吃了它们的眼睛"],
          ],
          [
            '"Some caves have fish and insects with no eyes, because they live their whole life in the dark."',
            "有些洞穴里的鱼和昆虫没有眼睛，因为它们一生都生活在黑暗里。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-rivers-of-ice",
      title: ["Rivers of Ice", "冰河"],
      body: `High in the mountains and near the North and South Poles, there are huge rivers of ice. They are called glaciers.

A glacier begins with snow. In some cold places, more snow falls in winter than melts in summer. Year after year, new snow falls on top of the old snow. The weight presses the old snow down, and slowly it turns into hard ice. This can take hundreds of years.

When the ice gets very thick and heavy, it starts to move downhill. It moves very slowly, often less than one meter a day. As it moves, it pushes rocks and stones in front of it. Over thousands of years, glaciers have cut deep valleys in the mountains.

Glacier ice is often blue. The ice is so thick and pressed so hard that it takes in red light and lets blue light through.

Glaciers are important. They hold a lot of the fresh water on Earth. In summer, some of the ice melts, and the water runs into rivers. Millions of people drink this water and use it for their farms.

But today, the world is getting warmer, and most glaciers are getting smaller. Some have already disappeared. Scientists watch them carefully, because they show us how our planet is changing.`,
      names: ["North", "South", "Poles", "Earth"],
      glossed: [
        "glaciers",
        "glacier",
        "melts",
        "weight",
        "presses",
        "pressed",
        "thick",
        "downhill",
        "meter",
        "deep",
        "valleys",
        "disappeared",
        "scientists",
        "planet",
      ],
      questions: [
        [
          ["What does a glacier begin with?", "冰川是从什么开始形成的？"],
          ["Snow", "雪"],
          [
            ["Rain", "雨"],
            ["Rocks", "岩石"],
          ],
          ['"A glacier begins with snow."', "冰川从雪开始。"],
        ],
        [
          ["How fast does a glacier usually move?", "冰川通常移动多快？"],
          ["Often less than one meter a day", "常常一天不到一米"],
          [
            ["Ten kilometers a day", "一天十公里"],
            ["As fast as a car", "和汽车一样快"],
          ],
          ['"It moves very slowly, often less than one meter a day."', "它移动得很慢，常常一天不到一米。"],
        ],
        [
          ["What is happening to most glaciers today?", "如今大多数冰川怎么样了？"],
          ["They are getting smaller", "正在变小"],
          [
            ["They are getting bigger", "正在变大"],
            ["They are turning red", "正在变红"],
          ],
          ['"But today, the world is getting warmer, and most glaciers are getting smaller."', "但如今世界在变暖，大多数冰川正在变小。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-lights-in-the-night-sky",
      title: ["Lights in the Night Sky", "夜空中的光"],
      body: `On some dark winter nights in the far north, the sky starts to dance. Green lights move across it like long curtains in the wind. Sometimes there is pink, purple or red too. These are the northern lights.

What makes them? The answer starts at the sun. The sun sends out a stream of tiny pieces, smaller than atoms. They fly through space very fast. When they get near the Earth, the Earth pulls most of them toward the North Pole and the South Pole.

High above the ground, these tiny pieces hit the air. When they hit it, the air gives out light, a bit like the light in a sign in a shop window. Green is the most common color.

The best places to see the northern lights are in the far north, in countries like Norway, Finland, Iceland and Canada. The best time is from September to March, when the nights are long and dark. You need a clear sky with no clouds, and you should go far from the lights of cities.

There are southern lights too, near the South Pole. Fewer people see them, because few people live that far south.

Many people say that seeing the lights is one of the most beautiful moments of their life.`,
      names: ["Earth", "North", "South", "Pole", "Norway", "Finland", "Iceland", "Canada"],
      glossed: ["curtains", "pink", "purple", "northern", "southern", "stream", "atoms", "toward", "fewer"],
      questions: [
        [
          ["What is the most common color of the northern lights?", "北极光最常见的颜色是什么？"],
          ["Green", "绿色"],
          [
            ["Blue", "蓝色"],
            ["Yellow", "黄色"],
          ],
          ['"Green is the most common color."', "绿色是最常见的颜色。"],
        ],
        [
          ["Where do the tiny pieces come from?", "那些微小的粒子来自哪里？"],
          ["The sun", "太阳"],
          [
            ["The moon", "月亮"],
            ["The sea", "大海"],
          ],
          ['"The answer starts at the sun."', "答案要从太阳说起。"],
        ],
        [
          ["What do you need to see the lights?", "看极光需要什么条件？"],
          ["A clear sky far from city lights", "晴朗无云、远离城市灯光的天空"],
          [
            ["A hot summer day", "炎热的夏日"],
            ["A big city", "一座大城市"],
          ],
          [
            '"You need a clear sky with no clouds, and you should go far from the lights of cities."',
            "你需要晴朗无云的天空，还要远离城市的灯光。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-stories-in-the-stone",
      title: ["Stories in the Stone", "石头里的故事"],
      body: `How do we know that dinosaurs lived millions of years ago? Nobody saw them. We know because of fossils.

A fossil is what is left of a very old plant or animal in rock. It can be a bone, a tooth, a leaf or even a footprint.

Most living things never become fossils. When an animal dies, other animals usually eat it, and the rest breaks down. But sometimes an animal dies near water, and mud covers it quickly. The mud slowly turns into rock. Water in the ground carries tiny pieces of stone into the bones, and the bones slowly turn into stone too.

Millions of years later, wind and rain wear away the rock, and the fossil comes out again.

One famous person who found fossils was a girl called Mary Anning. She lived by the sea in England about two hundred years ago. When she was only twelve, she and her brother found the bones of a huge sea animal in the rocks. She went on to find many important fossils, and scientists still talk about her work.

You can look for fossils too, on some beaches and in old stone. Look carefully, and you may find a story millions of years old.`,
      names: ["Mary", "Anning", "England"],
      glossed: ["dinosaurs", "fossils", "fossil", "footprint", "mud", "wear", "scientists"],
      questions: [
        [
          ["What is a fossil?", "化石是什么？"],
          ["What is left of a very old plant or animal in rock", "很久以前的动植物留在岩石里的东西"],
          [
            ["A new kind of animal", "一种新动物"],
            ["A kind of stone tool", "一种石头工具"],
          ],
          ['"A fossil is what is left of a very old plant or animal in rock."', "化石是很久以前的植物或动物留在岩石里的东西。"],
        ],
        [
          ["What usually happens when an animal dies?", "动物死后通常会怎样？"],
          ["Other animals eat it", "被别的动物吃掉"],
          [
            ["It becomes a fossil", "变成化石"],
            ["It turns into water", "变成水"],
          ],
          [
            '"When an animal dies, other animals usually eat it, and the rest breaks down."',
            "动物死后，通常会被别的动物吃掉，剩下的会腐烂。",
          ],
        ],
        [
          ["How old was Mary Anning when she found the bones of a huge sea animal?", "玛丽·安宁发现巨大海洋动物骨头时几岁？"],
          ["Twelve", "十二岁"],
          [
            ["Two", "两岁"],
            ["Twenty", "二十岁"],
          ],
          [
            '"When she was only twelve, she and her brother found the bones of a huge sea animal in the rocks."',
            "她只有十二岁时，就和哥哥在岩石里发现了一只巨大海洋动物的骨头。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-our-star",
      title: ["Our Star", "我们的恒星"],
      body: `At night we can see thousands of stars. But the most important star is the one we see in the day: the sun.

The sun is a star, just like the others. It looks much bigger and brighter because it is much nearer to us. The sun is about one hundred and fifty million kilometers away. Light from the sun takes about eight minutes to get to the Earth. Light from the next nearest star takes more than four years.

The sun is huge. You could put more than one million Earths inside it. But for a star, it is not very big. Many stars are much bigger.

The sun is a giant ball of very hot gas. In the center, it is about fifteen million degrees. There, tiny pieces of gas join together, and this makes huge amounts of light and heat.

Without the sun, there would be no life on Earth. Plants need its light to grow. Animals eat the plants, and we eat plants and animals.

The sun is about four and a half billion years old. Scientists think it will keep shining for about five billion more years.

Remember: never look straight at the sun, even with sunglasses. It can hurt your eyes very badly.`,
      names: ["Earth", "Earths"],
      glossed: ["giant", "gas", "degrees", "amounts", "billion", "scientists", "shining", "straight", "sunglasses"],
      questions: [
        [
          ["Why does the sun look bigger than other stars?", "为什么太阳看起来比别的星星大？"],
          ["It is much nearer to us", "它离我们近得多"],
          [
            ["It is the biggest star", "它是最大的星星"],
            ["It is not a star", "它不是星星"],
          ],
          ['"It looks much bigger and brighter because it is much nearer to us."', "它看起来大得多、亮得多，是因为它离我们近得多。"],
        ],
        [
          ["How long does sunlight take to get to the Earth?", "阳光到达地球需要多久？"],
          ["About eight minutes", "大约八分钟"],
          [
            ["About four years", "大约四年"],
            ["About one second", "大约一秒"],
          ],
          ['"Light from the sun takes about eight minutes to get to the Earth."', "太阳光大约需要八分钟到达地球。"],
        ],
        [
          ["How old is the sun?", "太阳多少岁了？"],
          ["About four and a half billion years", "大约四十五亿年"],
          [
            ["About five thousand years", "大约五千年"],
            ["About one million years", "大约一百万年"],
          ],
          ['"The sun is about four and a half billion years old."', "太阳大约有四十五亿年了。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-spinning-storm",
      title: ["The Spinning Storm", "旋转的风暴"],
      body: `A tornado is a column of air that spins very fast. It reaches from a dark storm cloud all the way down to the ground. It can look like a huge grey snake that hangs from the sky.

Tornadoes are born in big thunderstorms. Inside the storm, warm wet air goes up very fast. Sometimes the air starts to turn. If the turning air reaches the ground, it becomes a tornado.

The winds in a strong tornado can go faster than three hundred kilometers an hour. That can lift cars and break houses. But tornadoes are usually small. A tornado can break one house and leave the house next to it with no problems at all. Many are less than one hundred meters wide, and most last only a few minutes.

Tornadoes happen in many countries, but the United States has more than any other country, more than one thousand every year.

Today, people can often find these storms early. When a tornado is coming, people hear a loud siren. Then they have a few minutes to find a safe place.

If you are in a tornado, go to the lowest floor of a strong building. Find a small room with no windows, in the middle of the building. Cover your head with your arms.`,
      names: ["United", "States"],
      glossed: ["tornado", "tornadoes", "column", "spins", "reaches", "storm", "grey", "thunderstorms", "lift", "meters", "siren"],
      questions: [
        [
          ["Where are tornadoes born?", "龙卷风在哪里形成？"],
          ["In big thunderstorms", "在强雷暴中"],
          [
            ["In the sea", "在海里"],
            ["In the desert", "在沙漠里"],
          ],
          ['"Tornadoes are born in big thunderstorms."', "龙卷风在强雷暴中形成。"],
        ],
        [
          ["How long do most tornadoes last?", "大多数龙卷风持续多久？"],
          ["Only a few minutes", "只有几分钟"],
          [
            ["A few days", "几天"],
            ["A few weeks", "几周"],
          ],
          [
            '"Many are less than one hundred meters wide, and most last only a few minutes."',
            "很多龙卷风不到一百米宽，大多数只持续几分钟。",
          ],
        ],
        [
          ["Where should you go in a tornado?", "遇到龙卷风应该去哪里？"],
          ["A small room with no windows on the lowest floor", "最低楼层没有窗户的小房间"],
          [
            ["The roof", "屋顶"],
            ["Your car", "你的车里"],
          ],
          ['"Find a small room with no windows, in the middle of the building."', "在楼的中间找一个没有窗户的小房间。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-eight-planets",
      title: ["Eight Planets", "八大行星"],
      body: `The Earth is one of eight planets that go around the sun.

The four planets nearest the sun are small and made of rock. Mercury is the closest to the sun and the smallest planet. Venus is next. It is covered in thick clouds that keep in the heat, so it is the hottest planet, hotter than Mercury. Then comes the Earth, the only planet we know with life. The fourth is Mars, the red planet. It is cold and dry.

The next four planets are giants, made mostly of gas and ice. Jupiter is the biggest. More than one thousand Earths could fit inside it. Saturn is famous for its beautiful rings, which are made of pieces of ice and rock. Uranus and Neptune are very far away and very cold. A year on Neptune is as long as about one hundred and sixty-five years on Earth.

What about Pluto? For many years, people called it the ninth planet. But in 2006, scientists decided that Pluto was too small. Now they call it a dwarf planet.

On a clear night, you can see five planets without a telescope: Mercury, Venus, Mars, Jupiter and Saturn.`,
      names: ["Earth", "Earths", "Mercury", "Venus", "Mars", "Jupiter", "Saturn", "Uranus", "Neptune", "Pluto"],
      glossed: ["planets", "planet", "closest", "thick", "scientists", "giants", "mostly", "gas", "rings", "ninth", "dwarf", "telescope"],
      questions: [
        [
          ["Which is the hottest planet?", "哪颗行星最热？"],
          ["Venus", "金星"],
          [
            ["Mercury", "水星"],
            ["Mars", "火星"],
          ],
          [
            '"It is covered in thick clouds that keep in the heat, so it is the hottest planet, hotter than Mercury."',
            "它被厚厚的云层包着，热量散不出去，所以它是最热的行星，比水星还热。",
          ],
        ],
        [
          ["Which is the biggest planet?", "哪颗行星最大？"],
          ["Jupiter", "木星"],
          [
            ["Saturn", "土星"],
            ["Neptune", "海王星"],
          ],
          ['"Jupiter is the biggest."', "木星最大。"],
        ],
        [
          ["What did scientists decide about Pluto in 2006?", "2006年科学家对冥王星作出了什么决定？"],
          ["It was too small to be a planet", "它太小，不算行星"],
          [
            ["It was the biggest planet", "它是最大的行星"],
            ["It had life", "它上面有生命"],
          ],
          ['"But in 2006, scientists decided that Pluto was too small."', "但在2006年，科学家认为冥王星太小了。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-not-a-plant-not-an-animal",
      title: ["Not a Plant, Not an Animal", "不是植物，也不是动物"],
      body: `After rain, mushrooms often appear in forests, fields and even gardens. They look a bit like plants, but they are not plants. Mushrooms belong to a different group of living things called fungi.

Plants are green, and they use sunlight to make their own food. Mushrooms are not green, and they cannot do this. Instead, they get their food from dead leaves, old wood and other dead things. They break these things down and turn them back into soil. Without fungi, forests would be full of dead trees and leaves.

The mushroom that we see is only a small part of the fungus. It is a bit like an apple on a tree. The main part lives under the ground. It is made of millions of very thin white threads that spread through the soil. Some of these can be enormous. In the United States, one fungus under a forest covers about nine square kilometers.

Mushrooms make tiny seeds called spores. One mushroom can send out billions of them into the wind.

Many mushrooms are delicious and healthy. But some are very poisonous, and they can look just like safe ones. So never eat a wild mushroom that you find. Buy mushrooms from a shop.`,
      names: ["United", "States"],
      glossed: [
        "mushrooms",
        "mushroom",
        "appear",
        "fields",
        "belong",
        "fungi",
        "fungus",
        "sunlight",
        "soil",
        "main",
        "threads",
        "spread",
        "enormous",
        "square",
        "spores",
        "billions",
        "delicious",
        "poisonous",
        "wild",
      ],
      questions: [
        [
          ["Where do mushrooms get their food?", "蘑菇从哪里获得食物？"],
          ["From dead leaves, old wood and other dead things", "从枯叶、朽木等死去的东西中"],
          [
            ["From sunlight", "从阳光中"],
            ["From rain only", "只从雨水中"],
          ],
          [
            '"Instead, they get their food from dead leaves, old wood and other dead things."',
            "它们从枯叶、朽木和其他死去的东西中获得食物。",
          ],
        ],
        [
          ["Where is the main part of the fungus?", "真菌的主体在哪里？"],
          ["Under the ground", "在地下"],
          [
            ["In the mushroom", "在蘑菇里"],
            ["In the air", "在空中"],
          ],
          ['"The main part lives under the ground."', "主体生活在地下。"],
        ],
        [
          ["Why should you never eat a wild mushroom?", "为什么绝不要吃野蘑菇？"],
          ["Some are very poisonous and look like safe ones", "有些有剧毒，看起来却和安全的一样"],
          [
            ["They taste bad", "味道不好"],
            ["They are too small", "太小了"],
          ],
          ['"But some are very poisonous, and they can look just like safe ones."', "但有些蘑菇有剧毒，看起来却和安全的一模一样。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-life-of-a-tree",
      title: ["The Life of a Tree", "一棵树的一生"],
      body: `Every big tree was once a small seed.

When a seed falls into the ground and gets water and warmth, it begins to grow. First, a small root goes down into the soil. Then a little green shoot comes up toward the light. The young tree is very weak, and animals can easily eat it. Only a few seeds become big trees.

A tree makes its own food. Its leaves take in sunlight, water and air, and they make sugar. The tree uses this sugar to grow. At the same time, the leaves give out oxygen, the gas that we need to breathe.

Every year, a tree grows a little wider. Inside the trunk, it makes a new ring of wood. If you cut a tree down, you can count the rings to find out how old it was. Wide rings show good years with lots of rain. Thin rings show dry years.

Some trees live for a very long time. A pine tree in California is more than four thousand years old. Trees give homes to birds, insects and many other animals. When an old tree dies and falls, it becomes food for new plants and small animals. In this way, the life of a tree never really ends.`,
      names: ["California"],
      glossed: ["seed", "seeds", "warmth", "root", "soil", "shoot", "sunlight", "oxygen", "breathe", "trunk", "ring", "rings", "pine"],
      questions: [
        [
          ["What goes down into the soil first?", "什么先往土里长？"],
          ["A small root", "一条小根"],
          [
            ["A green leaf", "一片绿叶"],
            ["A flower", "一朵花"],
          ],
          ['"First, a small root goes down into the soil."', "首先，一条小根往下长进土里。"],
        ],
        [
          ["How can you find out how old a tree was?", "怎样知道一棵树有多老？"],
          ["Count the rings in the trunk", "数树干上的年轮"],
          [
            ["Count the leaves", "数叶子"],
            ["Measure the root", "量树根"],
          ],
          ['"If you cut a tree down, you can count the rings to find out how old it was."', "如果把树砍倒，可以数年轮来知道它有多老。"],
        ],
        [
          ["What do thin rings show?", "窄的年轮说明什么？"],
          ["Dry years", "干旱的年份"],
          [
            ["Years with lots of rain", "雨水多的年份"],
            ["Very cold winters only", "只有很冷的冬天"],
          ],
          ['"Thin rings show dry years."', "窄的年轮说明是干旱的年份。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-sea-where-nobody-sinks",
      title: ["The Sea Where Nobody Sinks", "淹不死人的海"],
      body: `Imagine lying on your back in the water and reading a newspaper. You just float. This is possible in the Dead Sea.

The Dead Sea is not really a sea. It is a large lake between Israel and Jordan. Its shore is the lowest place on land in the world, more than four hundred meters below the level of the oceans.

The water of the Dead Sea is about ten times saltier than the water in the ocean. All that salt makes the water very heavy, so people float on it very easily.

Why is it so salty? Rivers bring water and a little salt into the lake. But no rivers go out of it. In the hot, dry weather, the water goes up into the air, and the salt stays behind. This has happened for thousands of years.

The name "Dead Sea" comes from the fact that no fish or plants can live in such salty water.

If you visit, be careful. Do not put your head under the water. The salty water hurts your eyes very badly.

Sadly, the Dead Sea is getting smaller every year, because people take water from the river that feeds it.`,
      names: ["Dead", "Sea", "Israel", "Jordan"],
      glossed: ["imagine", "float", "possible", "shore", "meters", "level", "oceans", "ocean", "saltier", "salty", "sadly"],
      questions: [
        [
          ["What is special about the shore of the Dead Sea?", "死海的岸边有什么特别？"],
          ["It is the lowest place on land in the world", "是世界上陆地的最低点"],
          [
            ["It is the highest place in the world", "是世界最高的地方"],
            ["It is always cold", "一直很冷"],
          ],
          [
            '"Its shore is the lowest place on land in the world, more than four hundred meters below the level of the oceans."',
            "它的岸边是世界上陆地的最低点，比海平面低四百多米。",
          ],
        ],
        [
          ["Why do people float easily in the Dead Sea?", "为什么人在死海里很容易浮起来？"],
          ["All the salt makes the water very heavy", "大量的盐让水变得很重"],
          [
            ["The water is very hot", "水很热"],
            ["The water is not deep", "水不深"],
          ],
          [
            '"All that salt makes the water very heavy, so people float on it very easily."',
            "那么多盐让水变得很重，所以人很容易浮在上面。",
          ],
        ],
        [
          ["Why is it called the Dead Sea?", "为什么叫死海？"],
          ["No fish or plants can live in it", "鱼和植物都不能在里面生存"],
          [
            ["Many people died there", "很多人死在那里"],
            ["It has no water", "没有水"],
          ],
          [
            '"The name "Dead Sea" comes from the fact that no fish or plants can live in such salty water."',
            "“死海”这个名字的由来是，鱼和植物都不能在这么咸的水里生存。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-some-animals-sleep-all-winter",
      title: ["Sleeping Through the Winter", "睡过整个冬天"],
      body: `In winter, it is cold and there is little food. Some animals travel to warmer places. Others stay and sleep for most of the winter. This long, deep sleep is called hibernation.

Before winter, animals that hibernate eat a lot of food. They become fat, and this fat gives their bodies energy during the long sleep. Then they find a safe place, such as a hole in the ground, a cave or a hollow tree.

During hibernation, the body of an animal changes a lot. Its heart beats much more slowly. Its breathing becomes slow too. Its body becomes much colder than usual. Some small animals, such as hedgehogs, get almost as cold as the air around them. In this way, they use very little energy, and their fat can last for months.

Bears are famous for sleeping in winter, but their sleep is a little different. Their bodies do not get very cold, and they can wake up quickly. Mother bears even have their babies in the middle of winter, while they are still in their winter homes.

When spring comes and the weather gets warmer, the animals wake up. They are thin and very hungry, so the first thing they do is look for food.

Frogs, some snakes, bats and some squirrels also hibernate.`,
      glossed: ["hibernation", "hibernate", "energy", "cave", "hollow", "breathing", "hedgehogs", "bears", "snakes", "bats", "squirrels"],
      questions: [
        [
          ["Why do animals eat a lot before winter?", "动物为什么在冬天前吃很多？"],
          ["The fat gives them energy during the long sleep", "脂肪在长眠中给它们提供能量"],
          [
            ["Because they like to be fat", "因为它们喜欢胖"],
            ["To make their fur longer", "让毛更长"],
          ],
          [
            '"They become fat, and this fat gives their bodies energy during the long sleep."',
            "它们变胖，这些脂肪在长眠中为身体提供能量。",
          ],
        ],
        [
          ["How is the sleep of bears different?", "熊的冬眠有什么不同？"],
          ["Their bodies do not get very cold, and they can wake up quickly", "体温降得不多，能很快醒来"],
          [
            ["They sleep in trees", "它们在树上睡"],
            ["They do not eat before winter", "冬天前它们不吃东西"],
          ],
          ['"Their bodies do not get very cold, and they can wake up quickly."', "它们的身体不会变得很冷，而且能很快醒来。"],
        ],
        [
          ["What do animals do first in spring?", "春天动物首先做什么？"],
          ["Look for food", "寻找食物"],
          [
            ["Go back to sleep", "继续睡觉"],
            ["Build a new home", "建新家"],
          ],
          ['"They are thin and very hungry, so the first thing they do is look for food."', "它们又瘦又饿，所以第一件事就是找吃的。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-water-that-shoots-into-the-sky",
      title: ["Water That Shoots into the Sky", "冲上天空的水"],
      body: `In a few places in the world, hot water suddenly shoots out of the ground, high into the air. Then it stops. A few minutes or hours later, it happens again. These are geysers.

The word "geyser" comes from Geysir, a famous hot spring in Iceland. Its name means "the one that gushes".

How does a geyser work? Deep under the ground, there is very hot rock. Rain water goes down through cracks and collects in small holes near this rock. The water gets hotter and hotter, much hotter than boiling, but the weight of the water above it holds it down. At last, some of it turns into steam. The steam pushes the water above it out of the ground with great force. When the holes are empty, the geyser rests and fills up again.

Geysers are rare. About half of all the geysers in the world are in Yellowstone National Park in the United States. The most famous one there is called Old Faithful. It shoots water up to fifty meters high about every ninety minutes, and visitors wait on benches to watch it.

Be careful near geysers. The water is boiling, and the ground around them can be thin. People must stay on the paths.`,
      names: ["Geysir", "Iceland", "Yellowstone", "National", "Park", "United", "States", "Old", "Faithful"],
      glossed: [
        "suddenly",
        "geysers",
        "geyser",
        "spring",
        "gushes",
        "deep",
        "cracks",
        "collects",
        "boiling",
        "weight",
        "steam",
        "force",
        "rests",
        "rare",
        "meters",
        "visitors",
        "benches",
      ],
      questions: [
        [
          ['Where does the word "geyser" come from?', "“geyser”这个词从哪里来？"],
          ["A famous hot spring in Iceland", "冰岛一个有名的温泉"],
          [
            ["A city in America", "美国的一个城市"],
            ["A kind of rock", "一种岩石"],
          ],
          ['"The word "geyser" comes from Geysir, a famous hot spring in Iceland."', "“geyser”这个词来自冰岛一个有名的温泉“盖歇尔”。"],
        ],
        [
          ["What pushes the water out of the ground?", "是什么把水推出地面？"],
          ["Steam", "蒸汽"],
          [
            ["Wind", "风"],
            ["Animals", "动物"],
          ],
          ['"The steam pushes the water above it out of the ground with great force."', "蒸汽用巨大的力量把上面的水推出地面。"],
        ],
        [
          ["How often does Old Faithful shoot water?", "老忠实泉多久喷一次水？"],
          ["About every ninety minutes", "大约每九十分钟"],
          [
            ["Once a year", "一年一次"],
            ["Every second", "每秒钟"],
          ],
          ['"It shoots water up to fifty meters high about every ninety minutes."', "它大约每九十分钟把水喷到五十米高。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-sea-where-you-float",
      title: ["The Sea Where You Float", "让人浮起来的海"],
      body: `Can you lie on the water and read a newspaper without swimming? In one special place in the world, you can. It is called the Dead Sea.

The Dead Sea is between Jordan and Israel. It is not really a sea. It is a very large lake. It is also the lowest place on land in the world, more than four hundred meters below the level of the oceans.

The water of the Dead Sea is about ten times saltier than the water of the ocean. Water from rivers flows into the lake, but no water flows out. In the hot sun, the water dries up, and the salt stays behind. Over thousands of years, the lake has become extremely salty.

Because there is so much salt, the water is very heavy. People float on top of it very easily, like a ball. But you must be careful. If the water goes into your eyes, it hurts a lot.

Why is it called the Dead Sea? Because no fish or plants can live in it. Only very small living things can live in such salty water.

Sadly, the Dead Sea is getting smaller every year. People take water from the river that flows into it for farms and cities, so less water reaches the lake.`,
      names: ["Dead", "Sea", "Jordan", "Israel"],
      glossed: ["float", "level", "oceans", "saltier", "flows", "extremely", "salty", "sadly"],
      questions: [
        [
          ["Why can people float so easily in the Dead Sea?", "人为什么在死海里很容易浮起来？"],
          ["There is so much salt that the water is very heavy", "盐太多，水很重"],
          [
            ["The water is very hot", "水很热"],
            ["There are many fish", "有很多鱼"],
          ],
          [
            '"Because there is so much salt, the water is very heavy. People float on top of it very easily."',
            "因为盐太多，水很重，人很容易浮在上面。",
          ],
        ],
        [
          ["Why is it called the Dead Sea?", "它为什么叫死海？"],
          ["No fish or plants can live in it", "鱼和植物都无法在里面生存"],
          [
            ["Many people died there", "很多人死在那里"],
            ["The water is black", "水是黑色的"],
          ],
          ['"Because no fish or plants can live in it."', "因为鱼和植物都无法在里面生存。"],
        ],
        [
          ["Why is the Dead Sea getting smaller?", "死海为什么越来越小？"],
          ["People take water from the river that flows into it", "人们从流入它的河里取水"],
          [
            ["It rains too much", "雨下得太多"],
            ["The salt is disappearing", "盐在消失"],
          ],
          [
            '"People take water from the river that flows into it for farms and cities, so less water reaches the lake."',
            "人们从流入它的河里取水用于农田和城市，所以流到湖里的水变少了。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-how-soil-is-made",
      title: ["How Soil Is Made", "土壤是怎样形成的"],
      body: `Soil is the thin, dark layer that covers much of the land. It may look like simple dirt, but it is very important. Almost all the food we eat grows in it. But how is soil made? It takes a very long time.

It starts with rock. Over many years, the weather breaks rock into smaller and smaller pieces. Rain falls into cracks. In winter, the water freezes and gets bigger, and the rock breaks. Wind and rivers also wear rock down. Plant roots grow into cracks and push them open.

But broken rock alone is not soil. Soil also needs living things. When leaves, plants and animals die, they fall to the ground. Worms, insects and tiny living things called bacteria eat them and break them down. This makes a dark, rich material that plants need to grow.

Soil is full of life. One small handful can hold more living things than there are people on the earth!

Making soil is very slow. It can take hundreds of years to make a layer just a few centimeters thick. But rain and wind can wash it away quickly, especially when people cut down trees. Plants hold soil in place with their roots.

So soil is a treasure. We must look after it.`,
      glossed: [
        "soil",
        "layer",
        "simple",
        "dirt",
        "cracks",
        "freezes",
        "wear",
        "roots",
        "worms",
        "insects",
        "bacteria",
        "material",
        "handful",
        "centimeters",
        "especially",
        "treasure",
      ],
      questions: [
        [
          ["What does the weather do to rock?", "天气对岩石有什么作用？"],
          ["It breaks rock into smaller pieces", "把岩石分解成更小的碎块"],
          [
            ["It makes rock bigger", "让岩石变大"],
            ["It turns rock into water", "把岩石变成水"],
          ],
          ['"Over many years, the weather breaks rock into smaller and smaller pieces."', "很多年来，天气把岩石分解成越来越小的碎块。"],
        ],
        [
          ["What eats dead leaves and animals in the soil?", "土壤里什么吃死去的叶子和动物？"],
          ["Worms, insects and bacteria", "蚯蚓、昆虫和细菌"],
          [
            ["Birds and fish", "鸟和鱼"],
            ["Rocks and rain", "岩石和雨"],
          ],
          [
            '"Worms, insects and tiny living things called bacteria eat them and break them down."',
            "蚯蚓、昆虫和叫细菌的微小生物吃掉它们，把它们分解。",
          ],
        ],
        [
          ["How do plants help soil?", "植物怎样帮助土壤？"],
          ["Their roots hold it in place", "根把土壤固定住"],
          [
            ["They make it wet", "让它变湿"],
            ["They make it warm", "让它变暖"],
          ],
          ['"Plants hold soil in place with their roots."', "植物用根把土壤固定住。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-biggest-flower",
      title: ["The Biggest Flower in the World", "世界上最大的花"],
      body: `Most flowers are small and smell sweet. But in the rainforests of Indonesia and Malaysia, there is a flower that is huge and smells terrible. It is called the rafflesia.

The rafflesia is the biggest single flower in the world. It can be about one meter wide and weigh up to ten kilograms, as heavy as a small child. It has five thick red petals with white spots, and a big hole in the middle.

The rafflesia is a very strange plant. It has no leaves, no stem and no roots. It lives inside another plant, a kind of vine, and takes all its food and water from it. For most of its life, you cannot see it at all. Then a small bud appears on the vine. The bud grows slowly for many months, until it opens into a giant flower.

When it opens, it smells like old, bad meat. People call it the "corpse flower". This smell sounds horrible to us, but it is useful for the flower. It brings flies, and the flies carry pollen from one flower to another.

The flower only lives for about a week. Then it turns black and dies. Because it is so rare, people travel a long way to see one in the forest.`,
      names: ["Indonesia", "Malaysia"],
      glossed: [
        "rainforests",
        "rafflesia",
        "weigh",
        "kilograms",
        "petals",
        "spots",
        "stem",
        "roots",
        "vine",
        "bud",
        "giant",
        "corpse",
        "horrible",
        "flies",
        "pollen",
        "rare",
      ],
      questions: [
        [
          ["How big can the rafflesia be?", "大王花能长多大？"],
          ["About one meter wide", "大约一米宽"],
          [
            ["As small as a coin", "像硬币一样小"],
            ["As tall as a house", "像房子一样高"],
          ],
          ['"It can be about one meter wide and weigh up to ten kilograms."', "它能有大约一米宽，重达十公斤。"],
        ],
        [
          ["Where does the rafflesia get its food?", "大王花从哪里获得养分？"],
          ["From the vine it lives inside", "从它寄生的藤蔓里"],
          [
            ["From its leaves", "从它的叶子"],
            ["From the sun only", "只从太阳"],
          ],
          [
            '"It lives inside another plant, a kind of vine, and takes all its food and water from it."',
            "它寄生在一种藤蔓里，从中获取全部养分和水分。",
          ],
        ],
        [
          ["Why is the bad smell useful?", "难闻的气味有什么用？"],
          ["It brings flies that carry pollen", "它引来传播花粉的苍蝇"],
          [
            ["It keeps people away", "让人走开"],
            ["It makes it grow bigger", "让它长得更大"],
          ],
          ['"It brings flies, and the flies carry pollen from one flower to another."', "它引来苍蝇，苍蝇把花粉从一朵花带到另一朵花。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-giant-trees",
      title: ["The Giant Trees", "巨树"],
      body: `In the forests of California, in the west of the United States, there are some of the biggest living things on Earth. They are giant trees called redwoods and giant sequoias.

Coast redwoods are the tallest trees in the world. They grow near the Pacific Ocean, where there is a lot of fog. The tallest one is more than one hundred and fifteen meters tall. That is taller than a building with thirty floors! Scientists keep its exact place a secret, to protect it from too many visitors.

Giant sequoias, which grow in the mountains, are not as tall, but they are much wider. The biggest one, called General Sherman, is about eleven meters wide at the bottom. It would take about twenty people holding hands to go around it. It is more than two thousand years old.

How can these trees live so long? Their bark is very thick, sometimes more than half a meter. It protects them from fire and insects. In fact, giant sequoias need fire. The heat helps their cones open and drop their seeds.

In the past, many of these trees were cut down for wood. Today, most of the old trees are protected in national parks. People come from all over the world to walk among them and feel very small.`,
      names: ["California", "United", "States", "Earth", "Pacific", "Ocean", "General", "Sherman"],
      glossed: ["visitors", "giant", "redwoods", "sequoias", "coast", "fog", "exact", "bark", "insects", "cones", "seeds", "national"],
      questions: [
        [
          ["Why do scientists keep the tallest tree's place a secret?", "科学家为什么对最高的树的位置保密？"],
          ["To protect it from too many visitors", "防止游客太多"],
          [
            ["Because it is dangerous", "因为那里危险"],
            ["Because they forgot where it is", "因为他们忘了"],
          ],
          ['"Scientists keep its exact place a secret, to protect it from too many visitors."', "科学家对它的确切位置保密，以免游客太多。"],
        ],
        [
          ["How wide is General Sherman?", "谢尔曼将军树有多宽？"],
          ["About eleven meters at the bottom", "底部大约十一米"],
          [
            ["About one meter", "大约一米"],
            ["About one hundred meters", "大约一百米"],
          ],
          [
            '"The biggest one, called General Sherman, is about eleven meters wide at the bottom."',
            "最大的那棵叫谢尔曼将军树，底部宽约十一米。",
          ],
        ],
        [
          ["Why do giant sequoias need fire?", "巨杉为什么需要火？"],
          ["The heat helps their cones open", "热量帮助球果打开"],
          [
            ["Fire makes them taller", "火让它们长高"],
            ["Fire kills their insects only", "火只会杀死虫子"],
          ],
          ['"The heat helps their cones open and drop their seeds."', "热量帮助它们的球果打开并掉落种子。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-we-have-day-and-night",
      title: ["Why We Have Day and Night", "为什么有白天和黑夜"],
      body: `Every morning, the sun comes up in the east. Every evening, it goes down in the west. For thousands of years, people believed that the sun moved around the Earth. It is easy to see why. The ground under our feet feels still, and the sun seems to move across the sky.

But the truth is different. The Earth is spinning, like a ball on a finger. It turns around once every twenty-four hours. That is why one day has twenty-four hours.

The sun lights only one side of the Earth at a time. The side that faces the sun has day. The side that faces away from the sun has night. As the Earth turns, your part of the world moves into the light, and then into the dark again.

So when it is lunch time in Beijing, it is night in New York. When children in New York go to bed, children in Beijing are going to school.

You can try this at home. In a dark room, turn on a lamp. Hold an orange in front of it. Put a small mark on the orange. Now turn the orange slowly. Watch the mark move from the light into the dark.`,
      names: ["Earth", "Beijing", "New", "York"],
      glossed: ["east", "west", "spinning", "lights", "faces", "lamp", "orange", "mark"],
      questions: [
        [
          ["What did people believe for thousands of years?", "几千年来人们相信什么？"],
          ["The sun moved around the Earth", "太阳绕着地球转"],
          [
            ["The Earth was flat", "地球是平的"],
            ["The moon made the day", "月亮带来白天"],
          ],
          ['"For thousands of years, people believed that the sun moved around the Earth."', "几千年来，人们相信太阳绕着地球转。"],
        ],
        [
          ["How long does the Earth take to turn around once?", "地球自转一圈要多久？"],
          ["Twenty-four hours", "二十四小时"],
          [
            ["One year", "一年"],
            ["Twelve hours", "十二小时"],
          ],
          ['"It turns around once every twenty-four hours."', "它每二十四小时转一圈。"],
        ],
        [
          ["What can you use for the Earth in the test at home?", "在家做实验时用什么代表地球？"],
          ["An orange", "一个橙子"],
          [
            ["A lamp", "一盏灯"],
            ["A finger", "一根手指"],
          ],
          ['"Hold an orange in front of it."', "在灯前拿一个橙子。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-water-on-the-grass",
      title: ["Water on the Grass", "草上的水珠"],
      body: `Early on a summer morning, the grass is often wet, even when it did not rain at night. Small drops of water shine on leaves and on spider webs. This water is called dew. Where does it come from?

The air around us always holds some water. We cannot see it, because it is a gas, called water vapor. Warm air can hold more water vapor than cold air.

On a clear night, the ground and plants lose their heat into the sky. They become colder than the air. When the air touches the cold grass, it becomes cold too. Cold air cannot hold as much water vapor, so some of it turns back into liquid water. Tiny drops form on the grass, the leaves and cars.

You can see the same thing at home. Take a cold drink out of the fridge on a hot day. Soon, the outside of the glass is wet. The water does not come from inside the glass. It comes from the air.

Dew forms best on clear, still nights. Clouds keep the heat in, and wind mixes the air. If the night is very cold, the dew freezes and becomes frost.

When the sun comes up, it heats the drops, and the dew disappears.`,
      glossed: [
        "drops",
        "spider",
        "webs",
        "dew",
        "gas",
        "vapor",
        "liquid",
        "fridge",
        "forms",
        "form",
        "still",
        "freezes",
        "frost",
        "disappears",
      ],
      questions: [
        [
          ["What is dew?", "露水是什么？"],
          ["Drops of water from the air", "来自空气中的水珠"],
          [
            ["Rain from the night", "夜里的雨"],
            ["Water from the ground", "从地下来的水"],
          ],
          ['"It comes from the air."', "它来自空气。"],
        ],
        [
          ["Why does some water vapor turn into liquid?", "为什么一些水蒸气会变成液体？"],
          ["Cold air cannot hold as much water", "冷空气装不下那么多水"],
          [
            ["The sun is too hot", "太阳太热了"],
            ["The wind blows it", "风吹的"],
          ],
          [
            '"Cold air cannot hold as much water vapor, so some of it turns back into liquid water."',
            "冷空气装不下那么多水蒸气，所以一部分变回液态水。",
          ],
        ],
        [
          ["What happens to dew on a very cold night?", "很冷的夜晚露水会怎样？"],
          ["It freezes and becomes frost", "结冰变成霜"],
          [
            ["It goes back into the sky", "回到天上"],
            ["It turns into snow", "变成雪"],
          ],
          ['"If the night is very cold, the dew freezes and becomes frost."', "如果夜里很冷，露水会结冰变成霜。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-ice-from-a-summer-sky",
      title: ["Ice from a Summer Sky", "夏日天空落下的冰"],
      body: `It is a hot summer afternoon. Suddenly, the sky goes dark, and balls of ice start to fall. They bounce on the ground and hit the cars. This is hail. But how can ice fall when it is so hot?

Hail comes from big thunderclouds. These clouds can be more than ten kilometers tall. Near the ground it is warm, but high up inside the cloud it is far below zero.

Inside a thundercloud, there are very strong winds that blow upward. They carry drops of rain high into the cold part of the cloud. There, the drops freeze and become tiny balls of ice. The balls fall a little, collect more water, and then the wind blows them up again. Each time, a new layer of ice freezes on the outside. If you cut a big hailstone in half, you can sometimes see the layers, like the rings of an onion.

At last, the hailstones are too heavy for the wind to hold up, and they fall to the ground. They fall so fast that they do not melt.

Most hailstones are as small as peas. But some are as big as eggs or even oranges. Big hail can break windows and destroy crops. If you hear hail, stay inside.`,
      glossed: [
        "suddenly",
        "bounce",
        "hail",
        "thunderclouds",
        "thundercloud",
        "kilometers",
        "upward",
        "drops",
        "freeze",
        "collect",
        "layer",
        "freezes",
        "hailstone",
        "hailstones",
        "layers",
        "rings",
        "onion",
        "melt",
        "peas",
        "oranges",
        "destroy",
        "crops",
      ],
      questions: [
        [
          ["Where does hail come from?", "冰雹从哪里来？"],
          ["Big thunderclouds", "巨大的雷雨云"],
          [
            ["Snow on the mountains", "山上的雪"],
            ["The sea", "大海"],
          ],
          ['"Hail comes from big thunderclouds."', "冰雹来自巨大的雷雨云。"],
        ],
        [
          ["What can you sometimes see inside a big hailstone?", "在大冰雹里面有时能看到什么？"],
          ["Layers, like the rings of an onion", "一层一层的，像洋葱圈"],
          [
            ["A small stone", "一颗小石头"],
            ["Water", "水"],
          ],
          [
            '"If you cut a big hailstone in half, you can sometimes see the layers, like the rings of an onion."',
            "如果把一个大冰雹切成两半，有时能看到一层一层的，像洋葱圈。",
          ],
        ],
        [
          ["Why do hailstones not melt before they land?", "冰雹为什么落地前不会融化？"],
          ["They fall very fast", "它们落得很快"],
          [
            ["The ground is cold", "地面很冷"],
            ["They are made of stone", "它们是石头做的"],
          ],
          ['"They fall so fast that they do not melt."', "它们落得太快，来不及融化。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-inside-a-cave",
      title: ["Inside a Cave", "走进洞穴"],
      body: `Under the ground, there is a dark and quiet world: the world of caves. Some caves are small, but others are huge, with rooms as big as a football field.

Most caves are made by water. When rain falls, it takes in a little gas from the air and the soil. This makes the water a weak acid. Over thousands of years, the water slowly eats away soft rock called limestone. Little holes become tunnels, and tunnels become big caves.

Inside many caves, there are strange stone shapes. Water drops from the roof of the cave. Each drop leaves a tiny bit of rock behind. Very slowly, a stone "icicle" grows down from the roof. This is called a stalactite. Where the drops fall on the floor, another stone shape grows up. This is called a stalagmite. They may grow only one centimeter in a hundred years!

Caves are home to special animals, such as bats, and fish and insects that have no eyes, because they live in complete darkness.

The largest cave in the world is Son Doong in Vietnam. It is so big that there is a river, a forest and even clouds inside it. In China, there are many beautiful caves too, especially in Guangxi and Guizhou.`,
      names: ["Son", "Doong", "Vietnam", "China", "Guangxi", "Guizhou"],
      glossed: [
        "caves",
        "cave",
        "gas",
        "soil",
        "acid",
        "limestone",
        "tunnels",
        "icicle",
        "stalactite",
        "stalagmite",
        "centimeter",
        "bats",
        "insects",
        "darkness",
      ],
      questions: [
        [
          ["How are most caves made?", "大多数洞穴是怎样形成的？"],
          ["By water slowly eating away limestone", "水慢慢侵蚀石灰岩"],
          [
            ["By people with machines", "人用机器挖"],
            ["By animals", "动物挖"],
          ],
          [
            '"Over thousands of years, the water slowly eats away soft rock called limestone."',
            "经过数千年，水慢慢侵蚀一种叫石灰岩的软岩石。",
          ],
        ],
        [
          ["What is a stalactite?", "什么是钟乳石？"],
          ["A stone shape that grows down from the roof", "从洞顶往下长的石头"],
          [
            ["A kind of bat", "一种蝙蝠"],
            ["A river in a cave", "洞里的一条河"],
          ],
          [
            "\"Very slowly, a stone 'icicle' grows down from the roof. This is called a stalactite.\"",
            '慢慢地，一根石头"冰柱"从洞顶往下长，这叫钟乳石。',
          ],
        ],
        [
          ["What is inside Son Doong?", "韩松洞里有什么？"],
          ["A river, a forest and even clouds", "一条河、一片森林，甚至还有云"],
          [
            ["A city", "一座城市"],
            ["A big hotel", "一家大酒店"],
          ],
          ['"It is so big that there is a river, a forest and even clouds inside it."', "它大到里面有一条河、一片森林，甚至还有云。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-hills-of-sand-that-move",
      title: ["Hills of Sand That Move", "会移动的沙丘"],
      body: `In some deserts, there are huge hills made only of sand. They are called dunes. Some are more than three hundred meters high. And the most surprising thing about them is that they move.

Dunes are made by the wind. When the wind blows across a desert, it picks up sand. When something stops the wind, like a rock or a bush, the sand falls. Slowly, a small pile grows. It becomes a hill.

The wind pushes sand up the gentle side of the dune. At the top, the sand falls down the other side, which is steep. Grain by grain, sand moves from the front to the back. So the whole dune slowly moves forward with the wind. Some dunes move more than ten meters in a year. Sometimes they cover roads, fields and even villages.

Not all deserts are sandy. In fact, most deserts are covered with rocks and stones. But big sand seas exist in places like the Sahara in Africa and the Taklamakan in China.

Some dunes even sing. When sand slides down a steep dune, it can make a deep, loud sound like a low song. In China, there is a famous singing dune near Dunhuang. People slide down it to hear the sound.`,
      names: ["Sahara", "Africa", "Taklamakan", "China", "Dunhuang"],
      glossed: [
        "deserts",
        "dunes",
        "dune",
        "meters",
        "surprising",
        "bush",
        "pile",
        "gentle",
        "steep",
        "grain",
        "forward",
        "fields",
        "villages",
        "sandy",
        "exist",
        "slides",
        "deep",
        "slide",
      ],
      questions: [
        [
          ["What makes dunes?", "沙丘是什么形成的？"],
          ["The wind", "风"],
          [
            ["Rivers", "河流"],
            ["People", "人"],
          ],
          ['"Dunes are made by the wind."', "沙丘是风形成的。"],
        ],
        [
          ["How far can some dunes move in a year?", "有些沙丘一年能移动多远？"],
          ["More than ten meters", "十多米"],
          [
            ["One centimeter", "一厘米"],
            ["Ten kilometers", "十公里"],
          ],
          ['"Some dunes move more than ten meters in a year."', "有些沙丘一年能移动十多米。"],
        ],
        [
          ["What are most deserts covered with?", "大多数沙漠被什么覆盖？"],
          ["Rocks and stones", "岩石和石头"],
          [
            ["Sand", "沙子"],
            ["Snow", "雪"],
          ],
          ['"In fact, most deserts are covered with rocks and stones."', "其实，大多数沙漠被岩石和石头覆盖。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-drops-on-the-grass",
      title: ["Drops on the Grass", "草上的露珠"],
      body: `Have you ever walked on the grass early in the morning and got wet shoes? It did not rain in the night, but the grass is covered with small drops of water. This water is called dew. Where does it come from?

The air around us always has some water in it, but we cannot see it. It is a gas called water vapor. Warm air can hold more water vapor than cold air.

At night, when the sky is clear, the ground and the grass lose their heat into the sky and get cold. The air touching the cold grass also gets cold. Cold air cannot hold as much water vapor, so some of the vapor turns into tiny drops of water on the grass. These drops slowly get bigger.

You can see the same thing at home. Take a glass of ice water out of the fridge on a warm day. Soon, the outside of the glass is wet. The water does not come from inside the glass. It comes from the air!

Dew is important for some plants and small animals, especially in dry places. In some deserts, insects drink the dew in the morning. If the night is very cold, the dew turns into ice. Then we call it frost.`,
      glossed: ["dew", "gas", "vapor", "heat", "tiny", "glass", "fridge", "especially", "deserts", "insects", "frost"],
      questions: [
        [
          ["What is dew?", "什么是露水？"],
          ["Small drops of water on the grass in the morning", "早上草上的小水珠"],
          [
            ["Rain from the night", "夜里的雨"],
            ["Water from a river", "河里的水"],
          ],
          ['"The grass is covered with small drops of water. This water is called dew."', "草上布满了小水珠，这种水叫露水。"],
        ],
        [
          ["Why does water vapor turn into drops on the grass?", "为什么水汽会在草上变成水珠？"],
          ["The cold air cannot hold as much water vapor", "冷空气容纳不了那么多水汽"],
          [
            ["The grass makes water", "草会产生水"],
            ["Animals put it there", "动物放上去的"],
          ],
          [
            '"Cold air cannot hold as much water vapor, so some of the vapor turns into tiny drops of water on the grass."',
            "冷空气容纳不了那么多水汽，所以一部分水汽在草上变成小水珠。",
          ],
        ],
        [
          ["What do we call dew that turns into ice?", "结成冰的露水叫什么？"],
          ["Frost", "霜"],
          [
            ["Snow", "雪"],
            ["Fog", "雾"],
          ],
          ['"If the night is very cold, the dew turns into ice. Then we call it frost."', "如果夜里很冷，露水结成冰，我们就叫它霜。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-why-stars-twinkle",
      title: ["Why Stars Twinkle", "星星为什么眨眼睛"],
      body: `"Twinkle, twinkle, little star." Children all over the world sing this song. On a clear night, the stars do seem to twinkle. Their light shakes and changes, and sometimes their color changes a little too. But the stars themselves are not shaking. The twinkling happens near us, in the air above our heads.

The light from a star travels for many years through empty space. In space, nothing moves it. But in the last few seconds of its trip, it comes through the air around the Earth. This air is always moving. There are warm parts and cold parts, and wind mixes them all the time. When light passes through air of different temperatures, it bends a little. Because the air keeps moving, the light bends this way and that way. To our eyes, the star seems to jump and flash.

Planets, like Venus and Jupiter, usually do not twinkle as much. They are much nearer than stars, so they look like small circles, not tiny points.

Stars twinkle more near the ground, where we look through more air. In space, astronauts see stars that do not twinkle at all.

That is why scientists sometimes put telescopes in space, above the moving air.`,
      names: ["Earth", "Venus", "Jupiter"],
      glossed: [
        "twinkle",
        "twinkling",
        "space",
        "temperatures",
        "bends",
        "flash",
        "planets",
        "circles",
        "astronauts",
        "scientists",
        "telescopes",
      ],
      questions: [
        [
          ["Where does the twinkling happen?", "闪烁发生在哪里？"],
          ["In the air around the Earth", "在地球周围的空气中"],
          [
            ["On the stars", "在星星上"],
            ["In our eyes", "在我们的眼睛里"],
          ],
          ['"The twinkling happens near us, in the air above our heads."', "闪烁发生在离我们近得多的地方，就在我们头顶的空气中。"],
        ],
        [
          ["Why does light bend this way and that way?", "光为什么会这样那样地弯折？"],
          ["The air keeps moving", "空气一直在流动"],
          [
            ["The star is moving fast", "星星移动得很快"],
            ["The moon pushes it", "月亮推它"],
          ],
          ['"Because the air keeps moving, the light bends this way and that way."', "因为空气一直在流动，光就这样那样地弯折。"],
        ],
        [
          ["Why do scientists put telescopes in space?", "科学家为什么把望远镜放到太空？"],
          ["To be above the moving air", "为了在流动的空气之上"],
          [
            ["Because it is warmer", "因为更暖和"],
            ["Because it is cheaper", "因为更便宜"],
          ],
          [
            '"That is why scientists sometimes put telescopes in space, above the moving air."',
            "这就是为什么科学家有时把望远镜放到太空中，在流动的空气之上。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-where-waves-come-from",
      title: ["Where Waves Come From", "海浪从哪里来"],
      body: `Stand on a beach and watch the sea. Waves come in, one after another, and break on the sand. They never stop. But where do they come from?

Most waves are made by wind. When wind blows over water, it pushes the surface and makes small ripples. If the wind keeps blowing, the ripples grow into waves. Three things make waves bigger: stronger wind, wind that blows for a longer time, and wind that blows over a longer stretch of water. That is why the biggest waves are in huge oceans with strong storms.

Waves can travel thousands of kilometers. A wave that breaks on a beach in California may have started in a storm near New Zealand, days earlier.

Here is a surprising fact. The water in a wave does not travel with the wave. The energy travels, but the water mostly goes up and down in a circle. You can see this if you watch a bird sitting on the sea. When a wave passes, the bird goes up and down, but it stays in the same place.

When a wave comes near the beach, the water gets shallow. The bottom of the wave becomes slow, but the top keeps going. The top falls forward, and the wave breaks.`,
      names: ["California", "New", "Zealand"],
      glossed: [
        "surface",
        "ripples",
        "stretch",
        "oceans",
        "storms",
        "kilometers",
        "surprising",
        "energy",
        "mostly",
        "circle",
        "shallow",
        "forward",
      ],
      questions: [
        [
          ["What makes most waves?", "大多数海浪是什么形成的？"],
          ["Wind", "风"],
          [
            ["Fish", "鱼"],
            ["The moon", "月亮"],
          ],
          ['"Most waves are made by wind."', "大多数海浪是风形成的。"],
        ],
        [
          ["What does a bird on the sea do when a wave passes?", "海浪经过时，海上的鸟会怎样？"],
          ["It goes up and down in the same place", "在原地上下起伏"],
          [
            ["It moves to the beach", "被冲到海滩"],
            ["It flies away", "飞走"],
          ],
          ['"When a wave passes, the bird goes up and down, but it stays in the same place."', "海浪经过时，鸟上下起伏，但待在原地。"],
        ],
        [
          ["Why does a wave break near the beach?", "海浪为什么在海滩附近破碎？"],
          ["The bottom becomes slow but the top keeps going", "底部变慢，顶部继续向前"],
          [
            ["The wind stops", "风停了"],
            ["The sand pushes it up", "沙子把它推上去"],
          ],
          ['"The bottom of the wave becomes slow, but the top keeps going."', "浪的底部变慢了，但顶部继续向前。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-oldest-trees-in-the-world",
      title: ["The Oldest Trees in the World", "世界上最古老的树"],
      body: `Some trees live much longer than people.

High in the White Mountains of California, in the United States, there is a group of very old pine trees. They grow in a cold, dry and windy place, where few other plants can live. Their trunks are twisted, and many of their branches are dead. But they are still alive. One of these trees is more than four thousand eight hundred years old! Scientists do not tell people exactly where it is, to keep it safe.

How do scientists know the age of a tree? Every year, a tree grows a new ring of wood under its bark. If you cut a tree, you can count the rings. But scientists do not want to hurt old trees. So they use a thin tool to take out a long, thin piece of wood, as narrow as a pencil. Then they count the rings in it.

In China, there are also very old trees. Some ginkgo trees and cypress trees near old temples are more than two thousand years old. In some villages, people care for an old tree as if it were a member of the family.

Old trees tell us about the past. Their rings show which years were wet and which were dry.`,
      names: ["White", "Mountains", "California", "United", "States", "China"],
      glossed: [
        "pine",
        "windy",
        "trunks",
        "twisted",
        "branches",
        "exactly",
        "ring",
        "bark",
        "rings",
        "narrow",
        "ginkgo",
        "cypress",
        "temples",
        "member",
      ],
      questions: [
        [
          ["Where do the very old pine trees grow?", "那些很老的松树长在哪里？"],
          ["In a cold, dry and windy place in California", "在加州一个寒冷、干燥、多风的地方"],
          [
            ["In a warm rainforest", "在温暖的雨林里"],
            ["Next to the sea", "在海边"],
          ],
          [
            '"They grow in a cold, dry and windy place, where few other plants can live."',
            "它们长在一个寒冷、干燥、多风的地方，那里很少有别的植物能生存。",
          ],
        ],
        [
          ["Why don't scientists tell people where the oldest tree is?", "科学家为什么不公开最老那棵树的位置？"],
          ["To keep it safe", "为了保护它"],
          [
            ["They forgot", "他们忘了"],
            ["It moves every year", "它每年都会移动"],
          ],
          ['"Scientists do not tell people exactly where it is, to keep it safe."', "科学家不告诉人们它的确切位置，以保护它。"],
        ],
        [
          ["How do scientists count the rings without hurting the tree?", "科学家怎样不伤害树就数出年轮？"],
          ["They take out a thin piece of wood with a tool", "用工具取出一根细细的木芯"],
          [
            ["They cut the tree down", "把树砍倒"],
            ["They ask the villagers", "问村民"],
          ],
          [
            '"They use a thin tool to take out a long, thin piece of wood, as narrow as a pencil."',
            "他们用一种细工具取出一根又长又细、像铅笔那么窄的木芯。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-ice-that-hides",
      title: ["The Ice That Hides", "藏在水下的冰"],
      body: `An iceberg is a huge piece of ice floating in the sea. It is not frozen sea water. It is made of fresh water from snow that fell on land thousands of years ago.

Icebergs come from glaciers, which are rivers of ice. Glaciers move very slowly toward the sea. At the edge, big pieces break off and fall into the water with a loud crash. This is called calving, like a cow giving birth to a calf.

The surprising thing about icebergs is how much you cannot see. Ice weighs a little less than water, so it floats. But only about one tenth of an iceberg is above the water. The other nine tenths are hidden below. That is why people say "the tip of the iceberg" when they mean that a problem is much bigger than it looks.

Icebergs can be very big. Some are as large as a small country.

Icebergs are dangerous for ships. In 1912, the famous ship Titanic hit an iceberg in the North Atlantic. It went down, and more than one thousand five hundred people died. After that, countries started an ice patrol to watch for icebergs and warn ships.

An iceberg can float for years. Slowly, the warmer water melts it.`,
      names: ["Titanic", "North", "Atlantic"],
      glossed: [
        "iceberg",
        "floating",
        "frozen",
        "icebergs",
        "glaciers",
        "toward",
        "edge",
        "crash",
        "calving",
        "birth",
        "calf",
        "surprising",
        "floats",
        "tenth",
        "tenths",
        "tip",
        "patrol",
        "warmer",
        "melts",
        "float",
      ],
      questions: [
        [
          ["What is an iceberg made of?", "冰山是由什么构成的？"],
          ["Fresh water from snow", "雪形成的淡水"],
          [
            ["Frozen sea water", "冻结的海水"],
            ["White rock", "白色的岩石"],
          ],
          [
            '"It is made of fresh water from snow that fell on land thousands of years ago."',
            "它是由几千年前落在陆地上的雪形成的淡水构成的。",
          ],
        ],
        [
          ["How much of an iceberg is above the water?", "冰山有多少露出水面？"],
          ["About one tenth", "大约十分之一"],
          [
            ["About half", "大约一半"],
            ["All of it", "全部"],
          ],
          ['"But only about one tenth of an iceberg is above the water."', "但冰山只有大约十分之一在水面以上。"],
        ],
        [
          ["What happened after the Titanic went down?", "泰坦尼克号沉没后发生了什么？"],
          ["Countries started an ice patrol", "各国开始了冰情巡逻"],
          [
            ["Ships stopped sailing", "船停止航行"],
            ["People broke the icebergs", "人们打碎了冰山"],
          ],
          [
            '"After that, countries started an ice patrol to watch for icebergs and warn ships."',
            "之后，各国开始冰情巡逻，监视冰山，提醒船只。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-flowers-that-follow-the-sun",
      title: ["Flowers That Follow the Sun", "追着太阳的花"],
      body: `Sunflowers are tall plants with big yellow flowers. They are called sunflowers because the flower looks like the sun. But young sunflowers also do something amazing: they follow the sun across the sky.

In the morning, a young sunflower faces east, where the sun comes up. During the day, it slowly turns to follow the sun, from east to west. In the evening, it faces west. Then, during the night, it slowly turns back to face east again, ready for the next morning.

How does a plant move without legs or muscles? Scientists found that the stem grows in a special way. During the day, the east side of the stem grows faster, so the plant bends toward the west. At night, the west side grows faster, so it bends back to the east. The plant also has a kind of inside clock, like we do.

Following the sun helps young sunflowers to grow bigger, because they get more light.

But when the sunflower is fully grown and the flower opens, it stops moving. It faces east all day. Why? Scientists think that the morning sun makes the flower warm, and bees like to visit warm flowers. More bees means more seeds.

A sunflower can have more than a thousand seeds. We eat them as a snack!`,
      glossed: ["sunflowers", "sunflower", "amazing", "muscles", "stem", "bends", "fully", "seeds", "snack"],
      questions: [
        [
          ["Where does a young sunflower face in the morning?", "早上幼小的向日葵朝向哪里？"],
          ["East", "东方"],
          [
            ["West", "西方"],
            ["Down", "下方"],
          ],
          ['"In the morning, a young sunflower faces east, where the sun comes up."', "早上，幼小的向日葵朝向太阳升起的东方。"],
        ],
        [
          ["Why does the plant bend toward the west during the day?", "白天植物为什么向西弯？"],
          ["The east side of the stem grows faster", "茎的东侧长得更快"],
          [
            ["The wind pushes it", "风吹的"],
            ["It is looking for water", "它在找水"],
          ],
          [
            '"During the day, the east side of the stem grows faster, so the plant bends toward the west."',
            "白天茎的东侧长得更快，所以植物向西弯。",
          ],
        ],
        [
          ["Why do grown sunflowers face east?", "长成的向日葵为什么朝东？"],
          ["The morning sun makes the flower warm, and bees like warm flowers", "晨光让花变暖，蜜蜂喜欢暖和的花"],
          [
            ["They are too tired to move", "它们累得动不了"],
            ["The wind comes from the east", "风从东边来"],
          ],
          [
            '"Scientists think that the morning sun makes the flower warm, and bees like to visit warm flowers."',
            "科学家认为晨光让花变暖，而蜜蜂喜欢去暖和的花。",
          ],
        ],
      ],
    }),
    passage({
      id: "a2-nature-trees-that-stand-in-the-sea",
      title: ["Trees That Stand in the Sea", "站在海里的树"],
      body: `Most trees die if you put them in salt water. But mangroves are different. These trees grow along tropical coasts, where the sea meets the land. Twice a day, the tide comes in and covers their roots with sea water. Then it goes out again.

Mangroves have special ways to live in salt water. Some of them stop most of the salt at their roots. Others push salt out through their leaves. If you lick a leaf, it tastes salty!

Their roots are amazing. Many mangroves stand on long roots that go down into the mud like legs. Some have roots that grow up out of the mud, like small sticks. These help the tree breathe, because the mud has very little air.

Mangroves are very important. Their roots make a safe home for young fish, crabs and shrimps. Birds and monkeys live in the branches.

They also protect people. When big storms come, the mangroves slow down the waves and the wind. Villages behind mangroves are often much safer.

But many mangrove forests have been cut down for farms and hotels. Today, many countries are planting them again. In southern China, people have planted large mangrove forests along the coast.`,
      names: ["China"],
      glossed: [
        "mangroves",
        "mangrove",
        "tropical",
        "coasts",
        "tide",
        "roots",
        "lick",
        "salty",
        "amazing",
        "mud",
        "sticks",
        "breathe",
        "crabs",
        "shrimps",
        "branches",
        "protect",
        "storms",
        "southern",
        "coast",
      ],
      questions: [
        [
          ["How do some mangroves get rid of salt?", "有些红树怎样排出盐分？"],
          ["They push it out through their leaves", "从叶子排出去"],
          [
            ["They drink fresh water", "喝淡水"],
            ["They put it in the ground", "埋到地下"],
          ],
          ['"Others push salt out through their leaves."', "另一些把盐从叶子排出去。"],
        ],
        [
          ["Why do some roots grow up out of the mud?", "为什么有些根从泥里往上长？"],
          ["To help the tree breathe", "帮助树呼吸"],
          [
            ["To catch fish", "抓鱼"],
            ["To hold birds", "托住小鸟"],
          ],
          ['"These help the tree breathe, because the mud has very little air."', "它们帮助树呼吸，因为泥里空气很少。"],
        ],
        [
          ["How do mangroves protect people?", "红树林怎样保护人们？"],
          ["They slow down storm waves and wind", "减弱风暴的海浪和风"],
          [
            ["They stop the rain", "挡住雨"],
            ["They make the sea warm", "让海变暖"],
          ],
          ['"When big storms come, the mangroves slow down the waves and the wind."', "大风暴来时，红树林会减弱海浪和风。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-flowers-after-the-rain",
      title: ["Flowers After the Rain", "雨后的花"],
      body: `Deserts are some of the driest places on Earth. For most of the year, they look brown and empty. Some deserts get almost no rain for years. But in a few deserts, something amazing happens after heavy rain. Within a few days, the ground becomes covered with flowers.

How is this possible? The answer is in the seeds. Many desert plants live a very short life. When it rains, they grow from seed, make flowers and make new seeds, all in a few weeks. Then they die. Their seeds fall to the ground and wait. They can wait for years, even decades, until the next big rain comes.

The seeds are clever. Many of them have a covering that stops them from growing after a small rain. Only a lot of rain can wash it away. This is important. If the seeds grew after a small rain, the plants would die before they could make new seeds.

In the Atacama Desert in Chile, one of the driest places in the world, this happens every few years. People call it the "flowering desert". Pink, purple, yellow and white flowers cover the land for kilometers.

Visitors come from far away to see it. Then the flowers disappear, and the desert waits again.`,
      names: ["Earth", "Atacama", "Desert", "Chile"],
      glossed: [
        "deserts",
        "driest",
        "amazing",
        "within",
        "possible",
        "seeds",
        "seed",
        "decades",
        "covering",
        "flowering",
        "pink",
        "purple",
        "kilometers",
        "visitors",
        "disappear",
      ],
      questions: [
        [
          ["What happens in some deserts after heavy rain?", "有些沙漠下大雨后会怎样？"],
          ["The ground becomes covered with flowers", "地面开满了花"],
          [
            ["The desert becomes a lake", "沙漠变成湖"],
            ["The sand turns black", "沙子变黑"],
          ],
          ['"Within a few days, the ground becomes covered with flowers."', "几天之内，地面就开满了花。"],
        ],
        [
          ["How long can the seeds wait?", "种子能等多久？"],
          ["For years, even decades", "好几年，甚至几十年"],
          [
            ["One day", "一天"],
            ["One week", "一周"],
          ],
          ['"They can wait for years, even decades, until the next big rain comes."', "它们能等好几年，甚至几十年，直到下一场大雨来临。"],
        ],
        [
          ["Why do the seeds not grow after a small rain?", "种子为什么在小雨后不发芽？"],
          ["Their covering stops them", "它们的外壳阻止它们发芽"],
          [
            ["They are too cold", "它们太冷"],
            ["Birds eat them", "鸟吃掉它们"],
          ],
          ['"Many of them have a covering that stops them from growing after a small rain."', "很多种子有一层外壳，阻止它们在小雨后发芽。"],
        ],
      ],
    }),
    passage({
      id: "a2-nature-the-sea-that-glows-at-night",
      title: ["The Sea That Glows at Night", "夜里发光的海"],
      body: `Imagine walking on a beach at night. With every step on the wet sand, blue light shines around your feet. When the waves break, they glow bright blue. This is not magic. It is caused by tiny living things in the water.

The light comes from very small sea creatures, often a kind of plankton. They are so small that you cannot see them one by one. But when there are millions of them in the water, they can light up the whole sea.

These creatures make light inside their bodies. It is a chemical reaction, a little like the light of a firefly. They do not make light all the time. They glow when the water moves around them, for example when a wave breaks, a fish swims past or a person walks through the water.

Why do they do it? Scientists think it protects them. When a small animal tries to eat them, the sudden light may scare it away. Or it may make the hungry animal easy to see for bigger animals, which then eat it.

Glowing seas can be seen in many places, like the Maldives, Puerto Rico and parts of the coast of China.

The best time to see them is on a dark night with no moon.`,
      names: ["Maldives", "Puerto", "Rico", "China"],
      glossed: [
        "imagine",
        "waves",
        "glow",
        "magic",
        "caused",
        "creatures",
        "plankton",
        "chemical",
        "reaction",
        "firefly",
        "scientists",
        "protects",
        "sudden",
        "scare",
        "glowing",
        "coast",
      ],
      questions: [
        [
          ["What makes the sea glow?", "是什么让海发光？"],
          ["Tiny living things in the water", "水里的微小生物"],
          [
            ["Lights on the beach", "海滩上的灯"],
            ["The moon", "月亮"],
          ],
          ['"It is caused by tiny living things in the water."', "它是由水里的微小生物引起的。"],
        ],
        [
          ["When do these creatures glow?", "这些生物什么时候发光？"],
          ["When the water moves around them", "周围的水流动时"],
          [
            ["When the sun is out", "出太阳时"],
            ["When it is very cold", "很冷的时候"],
          ],
          [
            '"They glow when the water moves around them, for example when a wave breaks, a fish swims past or a person walks through the water."',
            "周围的水流动时它们就发光，比如浪花破碎、鱼游过或人走过水中的时候。",
          ],
        ],
        [
          ["When is the best time to see a glowing sea?", "什么时候最适合看发光的海？"],
          ["On a dark night with no moon", "没有月亮的黑夜"],
          [
            ["At noon", "中午"],
            ["On a full moon night", "满月的夜晚"],
          ],
          ['"The best time to see them is on a dark night with no moon."', "最好在没有月亮的黑夜去看。"],
        ],
      ],
    }),
  ],
};
