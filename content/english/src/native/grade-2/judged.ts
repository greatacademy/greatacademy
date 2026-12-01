// Grade 2: judged pieces of the three types (CCSS W.2.1 to W.2.3): an opinion with reasons joined by linking words, a
// how-to or a short report that develops a topic with facts, and a story of an event with details and an ending. The
// child writes a short paragraph, or dictates it to the device or a grown-up, and a model judges what it says, not its
// spelling.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "../grade-4/judged-kit.ts";

/** LIMITS are those of a grade 2 piece: one paragraph of five to eight sentences. */
const LIMITS = { minWords: 30, maxChars: 1200 } as const;

const opinionBank: readonly WritingItem[] = [
  {
    task: "Should our class get a class pet? Give your opinion and at least two reasons.",
    model:
      "I think our class should get a class pet. A pet would teach us to take care of something, because we would feed it every day. Also, a pet would make the room calm and happy. For these reasons, a class pet would be great for us.",
  },
  {
    task: "Is it better to read a book or watch the movie of it? Give your opinion and at least two reasons.",
    model:
      "Reading the book is better than watching the movie. Books have more of the story, because movies leave parts out. Also, when I read, I can picture the characters my own way. That is why I always read the book first.",
  },
  {
    task: "What is the best season of the year? Give your opinion and at least two reasons.",
    model:
      "Fall is the best season of the year. The leaves turn red and gold, so every walk is pretty. Also, the air is cool, and you can play outside without getting hot. Fall is my favorite time of the year.",
  },
  {
    task: "Should kids have homework? Give your opinion and at least two reasons.",
    model:
      "I think kids should have a little homework. It helps us practice what we learned, because we forget things fast. Homework also shows our families what we do at school. A little homework each night is a good idea.",
  },
  {
    task: "Tell about a book you think everyone should read, with at least two reasons.",
    model:
      "Everyone should read the book about the girl who builds a robot. It is funny, because the robot keeps cleaning the wrong things. It also shows that mistakes help you learn. I think every kid would love this book.",
  },
  {
    task: "Is a dog or a cat the better pet? Give your opinion and at least two reasons.",
    model:
      "I think a cat is the better pet. Cats are quiet, so they do not wake up the neighbors. Also, cats can stay home alone while you are at school, and they clean themselves. A cat is the best pet for a busy family.",
  },
  {
    task: "Should recess be longer? Give your opinion and at least two reasons.",
    model:
      "Recess should be longer. Kids need to run, because sitting all day makes us wiggly. A longer recess would also give us time to finish our games with friends. Then we would come back to class ready to learn.",
  },
  {
    task: "What is the best way to get to school: walking, riding a bike or taking the bus? Give your opinion and at least two reasons.",
    model:
      "Riding a bike is the best way to get to school. It is good exercise, because your legs work the whole way. It is also faster than walking, and you can ride with friends. I hope I can ride my bike every day.",
  },
  {
    task: "Should every kid learn to swim? Give your opinion and at least two reasons.",
    model:
      "Every kid should learn to swim. Swimming keeps you safe near lakes and pools, because you know what to do in the water. It is also a fun way to stay strong. That is why I think all kids should take swimming lessons.",
  },
  {
    task: "Which is the best fruit for a snack? Give your opinion and at least two reasons.",
    model:
      "Apples are the best fruit for a snack. They are crunchy and sweet, so they taste great. Apples also do not get squished in a backpack like bananas do. For these reasons, I pack an apple every day.",
  },
  {
    task: "Should kids help with chores at home? Give your opinion and at least two reasons.",
    model:
      "Kids should help with chores at home. Chores teach us how to do things for ourselves, like folding clothes. Also, when everyone helps, the work is done fast and the family has more time to play. Helping at home is fair.",
  },
  {
    task: "Is it more fun to play inside or outside? Give your opinion and at least two reasons.",
    model:
      "It is more fun to play outside. There is lots of room to run, so you can play big games like tag. Also, you can find bugs, leaves and rocks to look at. Outside is the best place to play.",
  },

  {
    task: "Should kids be allowed to pick their own bedtime? Give your opinion and at least two reasons.",
    model:
      "I think kids should not pick their own bedtime. Kids need lots of sleep to grow, and they might stay up too late. Also, tired kids cannot listen well at school. For these reasons, parents should choose bedtime.",
  },
  {
    task: "Is it better to have a big family or a small family? Give your opinion and at least two reasons.",
    model:
      "I think a big family is better. There is always someone to play with, so you are never bored. Also, big families have lots of people to help when you need it. That is why I like big families.",
  },
  {
    task: "Should our school have a garden? Give your opinion and at least two reasons.",
    model:
      "I think our school should have a garden. We could learn how plants grow by taking care of them. Also, we could eat the vegetables we grow at lunch. A garden would be good for everyone.",
  },
  {
    task: "What is the best place to go on a class trip? Give your opinion and at least two reasons.",
    model:
      "I think the zoo is the best place for a class trip. We could see animals from all over the world, like lions and giraffes. Also, we could learn what each animal eats. The zoo would be a fun and smart trip.",
  },
  {
    task: "Should kids learn to cook? Give your opinion and at least two reasons.",
    model:
      "I think kids should learn to cook. Cooking helps you make healthy food for yourself. Also, it is fun to make something your family can share. Every kid should learn to cook.",
  },
  {
    task: "Is summer or winter vacation better? Give your opinion and at least two reasons.",
    model:
      "I think summer vacation is better. It is longer, so there is more time to play. Also, the weather is warm enough to swim and ride bikes. Summer vacation is the best.",
  },
  {
    task: "Should every class have a library corner? Give your opinion and at least two reasons.",
    model:
      "I think every class should have a library corner. Kids could read whenever they finish their work. Also, a cozy corner makes reading more fun. A library corner would help us all read more.",
  },
  {
    task: "Is it better to play a sport or learn an instrument? Give your opinion and at least two reasons.",
    model:
      "I think it is better to learn an instrument. Music makes people happy, and you can play it for your family. Also, you can play music even when it rains. That is why I would choose an instrument.",
  },
];

const reportBank: readonly WritingItem[] = [
  {
    task: "Write how to make a sandwich, from getting ready to eating it.",
    model:
      "Making a sandwich is easy. First, get two slices of bread and a butter knife. Next, spread peanut butter on one slice. Then put jam on the other slice and press them together. Finally, cut it in half. Now your sandwich is ready to eat.",
  },
  {
    task: "Write a short report about spiders.",
    model:
      "Spiders are small animals with eight legs. They are not insects, because insects have six legs. Most spiders spin webs out of silk to catch food. Some spiders are tiny, and some are as big as your hand. Spiders help us by eating bugs.",
  },
  {
    task: "Write how to plant a seed.",
    model:
      "You can grow a plant from a seed. First, fill a cup with soil. Next, push the seed in with your finger, not too deep. Then water it a little. Last, put the cup in a sunny window. In a week or two, a green shoot will come up.",
  },
  {
    task: "Write a short report about the sun.",
    model:
      "The sun is a star, a giant ball of hot gas. It looks small because it is very far away. The sun gives Earth light and heat. Plants use sunlight to make their food. Without the sun, nothing could live on Earth.",
  },
  {
    task: "Write how to wash your hands.",
    model:
      "Washing your hands keeps germs away. First, wet your hands with warm water. Next, rub soap all over them, even between your fingers. Then scrub while you sing a short song. After that, rinse the soap off and dry your hands. Now they are clean.",
  },
  {
    task: "Write a short report about penguins.",
    model:
      "Penguins are birds that cannot fly. They use their wings like flippers to swim fast in the sea. Most penguins live where it is very cold. A thick layer of fat keeps them warm. Penguins are amazing swimmers.",
  },
  {
    task: "Write how to make a paper airplane.",
    model:
      "Here is how to make a paper airplane. First, fold a sheet of paper in half the long way and open it. Next, fold the top corners to the middle line. Then fold the sides down to make wings. Finally, throw it gently. Your plane will fly across the room.",
  },
  {
    task: "Write a short report about volcanoes.",
    model:
      "A volcano is a mountain with an opening at the top. Deep under the ground, rock is so hot that it melts. This hot rock is called magma. When a volcano erupts, the magma pours out as lava. Volcanoes can build new land.",
  },
  {
    task: "Write how to take care of a goldfish.",
    model:
      "Taking care of a goldfish is a big job. First, give it a clean tank with fresh water. Feed it a pinch of fish food once or twice a day. Do not give it too much, or the water gets dirty. Clean the tank every week. Then your goldfish will stay healthy.",
  },
  {
    task: "Write a short report about bees.",
    model:
      "Bees are insects that live in groups called colonies. Each colony has one queen bee who lays eggs. Worker bees fly from flower to flower to collect nectar. They turn the nectar into honey. Bees also help plants make seeds. We need bees.",
  },
  {
    task: "Write how to brush your teeth.",
    model:
      "Brushing your teeth keeps them strong. First, put a little toothpaste on your toothbrush. Next, brush the front of your teeth in small circles. Then brush the backs and the tops. After two minutes, spit and rinse. Brush every morning and every night.",
  },
  {
    task: "Write a short report about rain.",
    model:
      "Rain is water that falls from clouds. The sun warms water in lakes and seas, and it rises into the air. High up, the water makes tiny drops that join into clouds. When the drops get heavy, they fall as rain. Rain gives plants and animals the water they need.",
  },

  {
    task: "Write how to feed a pet dog.",
    model:
      "Feeding a dog is easy. First, find the dog's bowl and wash it. Next, scoop the right amount of dog food into it. Then fill another bowl with fresh water. Finally, set both bowls down and call your dog. Now your dog has a good meal.",
  },
  {
    task: "Write a short report about frogs.",
    model:
      "Frogs are animals that live on land and in water. They hatch from eggs as tadpoles with tails. Later they grow legs and lose their tails. Frogs catch bugs with their long, sticky tongues. Frogs are great jumpers.",
  },
  {
    task: "Write how to make a bed.",
    model:
      "Making a bed is a good habit. First, pull the sheet flat across the bed. Next, pull up the blanket and smooth it out. Then fluff the pillow and put it at the top. Finally, place your stuffed animals on top. Now your bed looks neat.",
  },
  {
    task: "Write a short report about the moon.",
    model:
      "The moon is a big ball of rock that goes around the Earth. It has no air, so nothing lives there. The moon looks bright because the sun shines on it. Its shape seems to change during the month. People first walked on the moon in 1969.",
  },
  {
    task: "Write how to get ready for school in the morning.",
    model:
      "Getting ready for school takes a few steps. First, wake up and get dressed. Next, eat a healthy breakfast. Then brush your teeth and comb your hair. Finally, pack your backpack and put on your shoes. Now you are ready to go.",
  },
  {
    task: "Write a short report about whales.",
    model:
      "Whales are the biggest animals in the ocean. They are mammals, so they breathe air and feed their babies milk. Whales come up to breathe through a blowhole. Some whales sing long songs to each other. The blue whale is the largest animal that has ever lived.",
  },
  {
    task: "Write how to wrap a present.",
    model:
      "Wrapping a present is fun. First, put the gift in a box. Next, cut paper big enough to cover the box. Then fold the paper around it and tape it down. Finally, add a bow and a card. Now the present is ready to give.",
  },
  {
    task: "Write a short report about snow.",
    model:
      "Snow is made of tiny ice crystals that fall from clouds. It falls when the air is very cold. Every snowflake has six sides, and no two look exactly alike. Snow covers the ground like a white blanket. Kids love to sled and build snowmen in it.",
  },
];

const storyBank: readonly WritingItem[] = [
  {
    task: "Write about a time you learned something new.",
    model:
      "Last summer, I learned to ride a bike. First, Dad held the seat while I pedaled. I wobbled and felt scared. Then he let go, and I did not know! After that, I rode all the way down the street. I felt so proud of myself.",
  },
  {
    task: "Write about a time you helped someone.",
    model:
      "One day, my little brother dropped his crayons all over the floor. He started to cry. First, I gave him a hug. Then we picked up every crayon together. After that, we drew a big picture. He smiled, and I was glad I helped.",
  },
  {
    task: "Write about a fun day at the park.",
    model:
      "On Saturday, we went to the park. First, I climbed to the top of the slide and zoomed down. Next, my friend and I fed the ducks, and they quacked loudly. Then it started to rain, so we ran home laughing. It was the best day.",
  },
  {
    task: "Write about a time you were surprised.",
    model:
      'On my birthday, I thought everyone forgot. I felt sad at breakfast. After school, I opened the door, and all my friends jumped out and yelled, "Surprise!" Then we ate cake and played games. I learned that my family never forgets.',
  },
  {
    task: "Write about a time something went wrong and how it turned out.",
    model:
      "Once, I spilled juice on my homework. I gasped, because the page was all sticky. First, I told my mom. Then she helped me dry it with a towel. After that, I copied it onto a clean page. In the end, it looked even neater.",
  },
  {
    task: "Write about a trip you took.",
    model:
      "Last winter, we visited my grandma by the sea. First, we rode the train for three hours. I watched the snowy hills go by. When we got there, Grandma made hot soup. The next day, we walked on the cold beach. I did not want to go home.",
  },
  {
    task: "Write about a time you were brave.",
    model:
      "At the pool, I was scared to jump off the diving board. My knees shook. First, I watched my friend jump. Then I took a big breath, counted to three and jumped. The water was cold, but I came up smiling. Now I jump every time.",
  },
  {
    task: "Write about your first day in a new place, such as a new class or a new home.",
    model:
      "On my first day in a new class, I did not know anyone. I sat alone and felt nervous. Then a girl named Zoe asked me to play at recess. We played tag and laughed a lot. By the end of the day, I had a new friend.",
  },
  {
    task: "Write about a time you made something.",
    model:
      "Last week, I made a bird feeder. First, I spread peanut butter on a pinecone. Next, I rolled it in seeds. Then Mom helped me hang it on a tree. The next morning, three birds came to eat. I was so happy I clapped.",
  },
  {
    task: "Write about a time you lost something and found it.",
    model:
      "One morning, I could not find my shoe. I looked under my bed and in the closet. I felt worried, because the bus was coming. Then I heard my puppy chewing something. He had my shoe! I grabbed it just in time and laughed all the way to school.",
  },
  {
    task: "Write about a snowy or rainy day.",
    model:
      "When I woke up, snow covered everything. First, I put on my boots and mittens. Then my sister and I rolled three big snowballs. After that, we stacked them into a snowman with a carrot nose. My cheeks were cold, but I felt warm inside.",
  },
  {
    task: "Write about a time you played a game with your family.",
    model:
      "Last night, my family played a board game. First, Dad rolled a six and moved far ahead. I was sure I would lose. Then I rolled two sixes in a row! At the end, I won by one space. Everyone cheered, and we played again.",
  },

  {
    task: "Write about a time you were scared and what happened.",
    model:
      "One night, I heard a loud bang outside my window. I hid under my blanket and felt very scared. Then Dad turned on the light and looked outside. It was only the wind knocking over the trash can! After that, I laughed and fell asleep.",
  },
  {
    task: "Write about a time you made a new friend.",
    model:
      "On the first day of school, I sat alone at lunch. Then a girl named Ana sat next to me. She shared her grapes with me, and we talked about dogs. After that, we played on the swings together. Now Ana is my best friend.",
  },
  {
    task: "Write about a time you visited a family member.",
    model:
      "Last spring, we drove to Grandma's house. First, she gave me a big hug and a cookie. Then we planted flowers in her garden. At night she told me stories about when Mom was little. I did not want to go home.",
  },
  {
    task: "Write about a time you won or lost a game.",
    model:
      "Last week, my team played soccer against the Tigers. First, they scored a goal, and I felt sad. Then I kicked the ball past their goalie! In the end, we tied the game. I learned that trying hard is what matters.",
  },
  {
    task: "Write about a time you went camping or slept somewhere new.",
    model:
      "Last summer, my family went camping by a lake. First, we set up a green tent. Then we roasted marshmallows over the fire. At night I heard owls hooting in the trees. In the morning, I saw a deer drinking at the lake.",
  },
  {
    task: "Write about a time you took care of an animal.",
    model:
      "When my neighbor went away, I fed her cat, Milo. Every morning, I filled his bowl with food and water. Then I brushed his soft gray fur. On the last day, he sat on my lap and purred. I felt proud that I took good care of him.",
  },
  {
    task: "Write about a time you got a special present.",
    model:
      "On my birthday, Dad handed me a big box. I shook it, but it did not make a sound. Then I tore off the paper and found a red bike! I rode it around the block right away. It was the best present ever.",
  },
  {
    task: "Write about a time you went to a show or a parade.",
    model:
      "Last July, we went to a parade on Main Street. First, a band marched by playing drums and horns. Then I saw a giant balloon shaped like a dragon. A clown gave me a candy and waved. At the end, everyone cheered and clapped.",
  },
];

/** judgedTopics2 are the grade 2 writing topics whose pieces a model judges: an opinion, a how-to or report, and a story. */
export const judgedTopics2: readonly TopicDef[] = [
  {
    id: "writing-an-opinion-with-reasons",
    title: t("Writing an Opinion with Reasons", "写有理由的看法"),
    summary: t(
      "Write a paragraph that states an opinion, gives two or more reasons joined by *because*, *and* or *also*, and closes.",
      "写一段话：说出看法，给出两个或更多理由，用 *because*、*and* 或 *also* 连起来，再收尾。",
    ),
    intro: t(
      "Ben writes: *Our school should have a garden. We could grow food for lunch, because vegetables are healthy. Also, working outside is fun. A garden would make our school better.* He gives **two reasons**, links them with **because** and **also**, and ends by saying his opinion again. Now you will write your opinion with reasons.",
      "本写道：*Our school should have a garden. We could grow food for lunch, because vegetables are healthy. Also, working outside is fun. A garden would make our school better.* 他给出了**两个理由**，用 **because** 和 **also** 把它们连起来，最后又说了一遍自己的看法。现在你来写有理由的看法。",
    ),
    prerequisites: ["writing-an-opinion-sentence", "reasons-that-support-a-point"],
    encompasses: [{ topic: "writing-an-opinion-sentence", weight: 0.2 }],
    xp: 14,
    strand: "writing",
    criteria: ["g2-opinion-states", "g2-opinion-reasons", "g2-opinion-linking", "g2-opinion-closing"].map(criterion),
    knowledgePoints: [
      point(
        "two-reasons-linked",
        t("Two Reasons, Linked", "两个理由，连起来"),
        t(
          "Say your opinion first: *Fall is the best season.* Give one reason with **because** or **so**: *The leaves turn gold, so every walk is pretty.* Add a second with **also** or **and**: *Also, the air is cool.* End by saying your opinion again in other words: *Fall is my favorite time of year.*\n\n> **Watch out.** Two reasons must be two different things; *It is fun* and *It is really fun* are one reason said twice.",
          "先说出看法：*Fall is the best season.* 用 **because** 或 **so** 给出一个理由：*The leaves turn gold, so every walk is pretty.* 再用 **also** 或 **and** 加上第二个：*Also, the air is cool.* 最后换一种说法再说一遍看法：*Fall is my favorite time of year.*\n\n> **注意。** 两个理由必须是两件不同的事；*It is fun* 和 *It is really fun* 只是把一个理由说了两遍。",
        ),
        writingGenerator(
          t(
            "Write your opinion in English, with at least two reasons. You may type it or say it to the device.",
            "用英语写出你的看法，至少给出两个理由。可以打字，也可以对着设备说。",
          ),
          opinionBank,
          ["g2-opinion-states", "g2-opinion-reasons", "g2-opinion-linking", "g2-opinion-closing"],
          LIMITS,
          checkedPiece(
            "Did you state your opinion, give two different reasons joined with because, and or also, and end by saying it again?",
            "你说出看法了吗？给出两个不同的理由，并用 because、and 或 also 连起来了吗？最后又说了一遍看法吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-how-to-or-report",
    title: t("Writing a How-To or a Report", "写操作说明或小报告"),
    summary: t(
      "Write a paragraph that names a topic, develops it with facts, definitions or steps, and closes.",
      "写一段话：说出话题，用事实、定义或步骤把它讲清楚，再收尾。",
    ),
    intro: t(
      "Mia writes about owls: *Owls are birds that hunt at night. Their big eyes help them see in the dark. They can turn their heads almost all the way around. Owls eat mice and bugs. Owls are amazing night hunters.* She names the topic, gives **facts**, and closes. A how-to works the same way, with **steps** in place of facts.",
      "米娅写猫头鹰：*Owls are birds that hunt at night. Their big eyes help them see in the dark. They can turn their heads almost all the way around. Owls eat mice and bugs. Owls are amazing night hunters.* 她说出话题，写出**事实**，再收尾。操作说明也是这样写，只是把事实换成**步骤**。",
    ),
    prerequisites: ["writing-facts-about-a-topic", "facts-that-belong-together", "steps-in-a-procedure"],
    encompasses: [{ topic: "writing-facts-about-a-topic", weight: 0.2 }],
    xp: 14,
    strand: "writing",
    criteria: ["g2-info-topic", "g2-info-facts", "g2-info-closing"].map(criterion),
    knowledgePoints: [
      point(
        "facts-or-steps-that-build",
        t("Facts or Steps That Build", "一步步讲清楚的事实或步骤"),
        t(
          "Open by naming the topic: *Spiders are small animals with eight legs.* Then give at least three facts, or for a how-to three steps in order with *first*, *next* and *then*. A word the reader may not know gets a short meaning: *This hot rock is called magma.* Close with a sentence that sums up: *Spiders help us by eating bugs.*\n\n> **Watch out.** A how-to that skips a step leaves the reader stuck; picture doing it yourself and check that no step is missing.",
          "开头说出话题：*Spiders are small animals with eight legs.* 然后至少写三条事实；如果是操作说明，就用 *first*、*next*、*then* 按顺序写三个步骤。读者可能不认识的词，要简单解释：*This hot rock is called magma.* 最后用一句话总结：*Spiders help us by eating bugs.*\n\n> **注意。** 操作说明漏了一步，读者就做不下去了；想象自己动手做一遍，看看有没有漏掉的步骤。",
        ),
        writingGenerator(
          t(
            "Write in English about the topic, or how to do it. You may type it or say it to the device.",
            "用英语写这个话题，或者写怎样做这件事。可以打字，也可以对着设备说。",
          ),
          reportBank,
          ["g2-info-topic", "g2-info-facts", "g2-info-closing"],
          LIMITS,
          checkedPiece(
            "Did you name the topic, give at least three facts or steps, and end with a sentence that sums up?",
            "你说出话题了吗？写出至少三条事实或三个步骤了吗？最后有总结的句子吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-a-story-with-an-ending",
    title: t("Writing a Story with an Ending", "写有结尾的故事"),
    summary: t(
      "Write about an event in order, with details of actions, thoughts and feelings, time words and an ending.",
      "按顺序写一件事，写出动作、想法和感受的细节，用上表示时间的词，再写一个结尾。",
    ),
    intro: t(
      "Leo writes: *At the pool, I was scared to jump off the diving board. My knees shook. Then I took a big breath and jumped. The water was cold, but I came up smiling.* He tells what he **did**, what he **felt**, uses **time words** like *then*, and ends with how it turned out. Now you will write a story of your own.",
      "利奥写道：*At the pool, I was scared to jump off the diving board. My knees shook. Then I took a big breath and jumped. The water was cold, but I came up smiling.* 他写出自己**做了什么**、**感受**怎样，用了 *then* 这样**表示时间的词**，最后写了结果。现在你来写一个自己的故事。",
    ),
    prerequisites: ["writing-what-happened", "telling-a-story-in-order"],
    encompasses: [{ topic: "writing-what-happened", weight: 0.2 }],
    xp: 14,
    strand: "writing",
    criteria: ["g2-story-sequence", "g2-story-details", "g2-story-time-words", "g2-story-closing"].map(criterion),
    knowledgePoints: [
      point(
        "details-and-an-ending",
        t("Details and an Ending", "细节和结尾"),
        t(
          "Tell the events in order with time words such as *first*, *then*, *after that* and *finally*. In between, show the moment with a detail of what you **did**, **thought** or **felt**: *My knees shook.* End by telling how it turned out or what you learned: *Now I jump every time.*\n\n> **Watch out.** *Then, and then, and then* is a list, not a story; stop at the biggest moment and tell how it felt.",
          "用 *first*、*then*、*after that*、*finally* 这样表示时间的词按顺序讲事情。中间要用细节写出那一刻你**做了什么**、**想了什么**或**感受**怎样：*My knees shook.* 最后写结果怎样，或者你学到了什么：*Now I jump every time.*\n\n> **注意。** 一直写 *then, and then, and then* 只是在罗列，不是故事；在最重要的时刻停下来，写写当时的感受。",
        ),
        writingGenerator(
          t(
            "Write in English about what happened, with details and an ending. You may type it or say it to the device.",
            "用英语写发生了什么，要有细节和结尾。可以打字，也可以对着设备说。",
          ),
          storyBank,
          ["g2-story-sequence", "g2-story-details", "g2-story-time-words", "g2-story-closing"],
          LIMITS,
          checkedPiece(
            "Did you tell the events in order with time words, show what you did, thought or felt, and end with how it turned out?",
            "你用表示时间的词按顺序写了事情吗？写出你做了什么、想了什么或感受怎样了吗？最后写了结果吗？",
          ),
        ),
      ),
    ],
  },
];
