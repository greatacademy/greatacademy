// Grade 1: short judged pieces of the three types (CCSS W.1.1 to W.1.3): an opinion with a reason, facts about a topic,
// and two or more events in order. The child writes a few sentences, or dictates them to the device or a grown-up, and
// a model judges what they say, not their spelling.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "../grade-4/judged-kit.ts";

/** LIMITS are those of a grade 1 piece: three to six short sentences. */
const LIMITS = { minWords: 15, maxChars: 700 } as const;

const opinionBank: readonly WritingItem[] = [
  {
    task: "Which is better for a rainy day, a book or a game? Tell why.",
    model: "A book is better for a rainy day. I can sit by the window and read because it is cozy. Books are the best on rainy days.",
  },
  {
    task: "What is the best pet? Tell why.",
    model: "I think a dog is the best pet. Dogs play with you because they love to run. A dog is a great friend.",
  },
  {
    task: "Should kids help cook dinner? Tell why.",
    model: "Kids should help cook dinner. You learn how to make food because you do it yourself. Cooking is fun for kids.",
  },
  {
    task: "Tell which season you like best and why.",
    model: "I like summer best. I can swim in the pool because it is hot. Summer is my favorite season.",
  },
  {
    task: "Tell about a book you like and why you like it.",
    model: "I like the book about a lost bear. It is funny because the bear wears a hat on his feet. Everyone should read it.",
  },
  {
    task: "Is it better to walk or ride a bike to the park? Tell why.",
    model: "It is better to ride a bike to the park. A bike is fast, so you have more time to play. I will ride my bike.",
  },
  {
    task: "What is the best thing to do at recess? Tell why.",
    model: "The best thing at recess is tag. You run a lot because everyone chases you. Tag makes recess fun.",
  },
  {
    task: "Should every class have a fish tank? Tell why.",
    model: "Every class should have a fish tank. Kids can learn to take care of fish. Watching fish is calm and fun.",
  },
  {
    task: "What is the best fruit? Tell why.",
    model: "Mangoes are the best fruit. They are sweet and juicy because they grow in the hot sun. I could eat one every day.",
  },
  {
    task: "Tell which animal at the zoo you like best and why.",
    model: "I like the giraffe best. It is so tall because its neck is long. The giraffe is the best animal at the zoo.",
  },
  {
    task: "Should kids go to bed early on school nights? Tell why.",
    model: "Kids should go to bed early on school nights. Sleep helps you think in class. Going to bed early is a good idea.",
  },
  {
    task: "What is the best game to play with a friend? Tell why.",
    model:
      "Hide and seek is the best game to play with a friend. It is exciting because you never know where they are. We play it every week.",
  },

  {
    task: "Which is more fun, the beach or the snow? Tell why.",
    model: "The snow is more fun. I can build a snowman because the snow is soft and sticky. Snow days are the best.",
  },
  {
    task: "What is the best color? Tell why.",
    model: "Blue is the best color. It is the color of the sky and the sea, and it makes me feel calm. I love blue.",
  },
  {
    task: "Should kids have a pet fish or a pet bird? Tell why.",
    model: "Kids should have a pet bird. A bird can sing to you because it is happy. A bird is a fun pet.",
  },
  {
    task: "What is the best food for lunch? Tell why.",
    model: "Pizza is the best food for lunch. It is warm and cheesy, and I can eat it with my hands. Pizza makes lunch great.",
  },
  {
    task: "Is it better to play in the sun or in the rain? Tell why.",
    model: "It is better to play in the rain. I can jump in puddles because I have red boots. Rainy days are so much fun.",
  },
  {
    task: "What is the best toy? Tell why.",
    model: "Blocks are the best toy. I can build tall towers because there are so many blocks. Blocks never get boring.",
  },
  {
    task: "Should our class plant a garden? Tell why.",
    model: "Our class should plant a garden. We could grow carrots because they are easy to grow. A garden would make our school pretty.",
  },
  {
    task: "Tell which holiday you like best and why.",
    model: "I like my birthday best. My family sings to me because it is my special day. My birthday is the best holiday.",
  },
];

const factsBank: readonly WritingItem[] = [
  {
    task: "Write some facts about frogs.",
    model: "Frogs are animals that live near water. They start as tadpoles. Frogs can jump far with their long legs. Frogs are amazing.",
  },
  {
    task: "Write some facts about the moon.",
    model:
      "The moon goes around the Earth. It looks bright at night, but it has no light of its own. People have walked on it. The moon is our nearest neighbor in space.",
  },
  {
    task: "Write some facts about bees.",
    model: "Bees are insects. They live in hives and make honey. Bees help flowers grow. We need bees.",
  },
  {
    task: "Write some facts about rain.",
    model: "Rain falls from clouds. It is water. Rain helps plants grow and fills rivers. Rain is important.",
  },
  {
    task: "Write some facts about your school.",
    model: "My school is big and has two floors. It has a library and a gym. We eat lunch in the lunchroom. I like my school.",
  },
  {
    task: "Write some facts about trees.",
    model: "Trees are tall plants. They have roots, a trunk and leaves. Birds build nests in trees. Trees give us shade and clean air.",
  },
  {
    task: "Write some facts about cats.",
    model: "Cats are pets. They have soft fur and sharp claws. Cats sleep a lot and like to play. Cats are good friends.",
  },
  {
    task: "Write some facts about snow.",
    model:
      "Snow falls when it is very cold. It is made of tiny bits of ice. You can make a snowman with it. Snow melts when the sun is warm.",
  },
  {
    task: "Write some facts about fire trucks.",
    model:
      "Fire trucks are big and red. They carry water, hoses and long ladders. Firefighters ride in them to put out fires. Fire trucks help keep us safe.",
  },
  {
    task: "Write some facts about teeth.",
    model: "People have teeth in their mouths. Kids have baby teeth first. We use teeth to bite and chew. Brushing keeps teeth healthy.",
  },
  {
    task: "Write some facts about butterflies.",
    model: "Butterflies are insects with big wings. They start as caterpillars. Butterflies drink from flowers. They come in many colors.",
  },
  {
    task: "Write some facts about the sun.",
    model: "The sun is a star. It gives us light and keeps us warm. Plants need the sun to grow. The sun is very far away.",
  },

  {
    task: "Write some facts about dogs.",
    model:
      "Dogs are animals that live with people. They can smell very well. Dogs wag their tails when they are happy. Dogs are good friends.",
  },
  {
    task: "Write some facts about fish.",
    model: "Fish live in water. They breathe with gills. Fish use their fins to swim. Some fish are big, and some are tiny.",
  },
  {
    task: "Write some facts about the wind.",
    model:
      "Wind is air that moves. We cannot see it, but we can feel it. Wind makes kites fly and trees sway. Strong wind can blow hats away.",
  },
  {
    task: "Write some facts about apples.",
    model: "Apples grow on trees. They can be red, green or yellow. Apples have seeds inside. Apples are a healthy snack.",
  },
  {
    task: "Write some facts about birds.",
    model: "Birds have feathers and wings. Most birds can fly. Birds lay eggs in nests. Many birds sing in the morning.",
  },
  {
    task: "Write some facts about the ocean.",
    model: "The ocean is a very big body of salt water. Whales and fish live in it. The ocean has waves. It covers most of the Earth.",
  },
  {
    task: "Write some facts about buses.",
    model:
      "A bus is a big car that carries many people. It has lots of seats and big windows. Buses stop at bus stops. A school bus is yellow.",
  },
  {
    task: "Write some facts about eggs.",
    model:
      "Birds, snakes and turtles come from eggs. An egg has a hard shell. Inside a hen's egg is a yellow yolk. People cook eggs for breakfast.",
  },
];

const eventBank: readonly WritingItem[] = [
  {
    task: "Write about a time you made something.",
    model:
      "First, I got paper and glue. Next, I cut out a big star. Then I painted it yellow. Last, I hung it on my door, and I felt proud.",
  },
  {
    task: "Write about a day at the park.",
    model:
      "First, we went on the swings. Then my brother and I played tag on the grass. After that, we ate sandwiches. We were tired when we went home.",
  },
  {
    task: "Write about a time you helped someone.",
    model:
      "My grandma dropped her apples. First, I picked them up. Then I put them in her bag. She smiled and said thank you. I felt happy.",
  },
  {
    task: "Write about a trip to the store.",
    model:
      "First, Mom and I made a list. Next, we drove to the store. Then I found the milk and bread. At the end, Mom let me pick a treat.",
  },
  {
    task: "Write about a time you learned something new.",
    model:
      "First, Dad held my bike. Then he let go, and I fell. Next, I tried again. At last, I rode all the way down the street by myself!",
  },
  {
    task: "Write about a rainy day.",
    model: "First, it started to rain hard. Then I put on my boots. Next, I jumped in every puddle. Last, I came inside and had warm soup.",
  },
  {
    task: "Write about a birthday party.",
    model:
      "First, my friends came to my house. Next, we played games in the yard. Then we ate cake and sang. At the end, I opened my gifts. It was the best day.",
  },
  {
    task: "Write about a time you lost something.",
    model:
      "First, I could not find my hat. Next, I looked under my bed. Then I looked in the car. At last, I found it in my backpack. I was so glad.",
  },
  {
    task: "Write about your morning before school.",
    model:
      "First, I woke up and got dressed. Next, I ate eggs for breakfast. Then I brushed my teeth. Last, I ran to the bus just in time.",
  },
  {
    task: "Write about a time you planted something.",
    model:
      "First, I put dirt in a cup. Next, I pushed a bean seed in. Then I gave it water every day. After a week, a little green plant came up!",
  },
  {
    task: "Write about a time you saw an animal.",
    model:
      "First, I saw a squirrel in the yard. Then it ran up a tree. Next, it took a nut from a branch. Last, it hid the nut. It was fun to watch.",
  },
  {
    task: "Write about a game you played with a friend.",
    model:
      "First, Kim and I built a fort with blankets. Then we brought in our toys. Next, we read books inside. At the end, Mom brought us snacks.",
  },

  {
    task: "Write about a time you went to the beach.",
    model:
      "First, we drove to the beach. Next, I dug a big hole in the sand. Then a wave filled it with water. Last, we ate ice cream, and I was happy.",
  },
  {
    task: "Write about a time you baked something.",
    model:
      "First, Mom and I got flour and eggs. Next, we mixed them in a bowl. Then we put the cookies in the oven. Last, we ate them warm, and they were yummy.",
  },
  {
    task: "Write about a snowy day.",
    model:
      "First, I put on my boots and mittens. Next, I ran outside into the snow. Then my sister and I made a snowman. Last, we drank hot cocoa inside.",
  },
  {
    task: "Write about a visit to a farm.",
    model:
      "First, we saw the cows in the barn. Next, I fed a goat some hay. Then we picked red apples. Last, we rode a wagon, and I waved to the horses.",
  },
  {
    task: "Write about a time you were sick.",
    model:
      "First, I woke up with a cold. Next, Mom gave me warm soup. Then I slept all afternoon. Last, I felt better and played with my cat.",
  },
  {
    task: "Write about a time you went to the library.",
    model:
      "First, we walked to the library. Next, I found a book about sharks. Then the librarian read us a story. Last, I took my book home.",
  },
  {
    task: "Write about a time you rode a bike.",
    model:
      "First, I put on my helmet. Next, Dad held my bike. Then he let go, and I rode by myself. Last, I rang my bell, and I felt proud.",
  },
  {
    task: "Write about a time you cleaned your room.",
    model: "First, I picked up my toys. Next, I put my books on the shelf. Then I made my bed. Last, Mom said my room looked great.",
  },
];

/** judgedTopics1 are the judged writing topics of grade 1. */
export const judgedTopics1: readonly TopicDef[] = [
  {
    id: "writing-an-opinion-sentence",
    title: t("Writing an Opinion", "写出自己的看法"),
    summary: t(
      "Write a few sentences that name a topic, tell what you think of it, give a reason and close.",
      "写几句话：说出话题，说出你的看法，给出理由，再收尾。",
    ),
    intro: t(
      "Leo writes about his favorite snack: *Apples are the best snack. They are crunchy and sweet. I eat one every day after school.* He names the topic, says what he **thinks**, tells **why**, and ends with a closing sentence. Now you will write your own opinion.",
      "利奥写他最喜欢的零食：*Apples are the best snack. They are crunchy and sweet. I eat one every day after school.* 他说出了话题，说出了自己**怎么想**，说明了**为什么**，最后用一句话收尾。现在你来写自己的看法。",
    ),
    prerequisites: ["joining-with-but-or-so-because"],
    encompasses: [{ topic: "joining-with-but-or-so-because", weight: 0.2 }],
    xp: 12,
    strand: "writing",
    criteria: ["g1-opinion-names", "g1-opinion-reason", "g1-opinion-closing"].map(criterion),
    knowledgePoints: [
      point(
        "an-opinion-with-a-reason",
        t("An Opinion with a Reason", "有理由的看法"),
        t(
          "Start by naming the topic and your opinion: *I think a dog is the best pet.* Give a reason, often with **because**: *Dogs play with you because they love to run.* Close with one more sentence: *A dog is a great friend.*\n\n> **Watch out.** *I like it.* is not a reason; tell **what about it** makes you think so.",
          "先说出话题和你的看法：*I think a dog is the best pet.* 再给出理由，常用 **because**：*Dogs play with you because they love to run.* 最后再用一句话收尾：*A dog is a great friend.*\n\n> **注意。** *I like it.* 不是理由；要说出**它的什么地方**让你这样想。",
        ),
        writingGenerator(
          t(
            "Write your opinion in English, with a reason. You may type it or say it to the device.",
            "用英语写出你的看法，并给出理由。可以打字，也可以对着设备说。",
          ),
          opinionBank,
          ["g1-opinion-names", "g1-opinion-reason", "g1-opinion-closing"],
          LIMITS,
          checkedPiece(
            "Did you name the topic and say what you think, give a reason, and end with a closing sentence?",
            "你说出话题和看法了吗？给出理由了吗？最后有收尾的句子吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-facts-about-a-topic",
    title: t("Writing Facts About a Topic", "写一个话题的知识"),
    summary: t(
      "Write a few sentences that name a topic, give some facts about it and close.",
      "写几句话：说出话题，写出关于它的一些知识，再收尾。",
    ),
    intro: t(
      "Zoe writes about owls: *Owls are birds. They hunt at night. Owls can turn their heads far around. Owls are amazing birds.* She names the topic, gives **facts**, and ends with a closing sentence. Now you will write facts about a topic.",
      "佐伊写猫头鹰：*Owls are birds. They hunt at night. Owls can turn their heads far around. Owls are amazing birds.* 她说出了话题，写出了**知识**，最后用一句话收尾。现在你来写一个话题的知识。",
    ),
    prerequisites: ["finding-facts-in-a-text", "a-sentence-tells-a-whole-idea"],
    encompasses: [{ topic: "finding-facts-in-a-text", weight: 0.2 }],
    xp: 12,
    strand: "writing",
    criteria: ["g1-facts-names", "g1-facts-some", "g1-facts-closing"].map(criterion),
    knowledgePoints: [
      point(
        "facts-and-a-closing",
        t("Facts and a Closing", "知识和收尾"),
        t(
          "Name the topic first: *Bees are insects.* Then give two or three facts, each one true for every bee: *They live in hives. They make honey.* Close with a sentence that sums up: *We need bees.*\n\n> **Watch out.** Keep every sentence about the one topic; a sentence about your lunch does not belong in facts about bees.",
          "先说出话题：*Bees are insects.* 再写两三条知识，每条对所有蜜蜂都成立：*They live in hives. They make honey.* 最后用一句话总结：*We need bees.*\n\n> **注意。** 每句话都要围绕这一个话题；讲你午饭的话不能放进讲蜜蜂的知识里。",
        ),
        writingGenerator(
          t(
            "Write some facts in English about the topic. You may type them or say them to the device.",
            "用英语写出关于这个话题的一些知识。可以打字，也可以对着设备说。",
          ),
          factsBank,
          ["g1-facts-names", "g1-facts-some", "g1-facts-closing"],
          LIMITS,
          checkedPiece(
            "Did you name the topic, give at least two true facts about it, and end with a closing sentence?",
            "你说出话题了吗？写出至少两条关于它的真实知识了吗？最后有收尾的句子吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "writing-what-happened",
    title: t("Writing What Happened", "写发生了什么"),
    summary: t(
      "Write two or more events in order, with words such as *first*, *then* and *last*, a detail, and an ending.",
      "按顺序写两件或更多事，用上 *first*、*then*、*last* 这样的词，写一个细节和一个结尾。",
    ),
    intro: t(
      "Mia writes: *First, I planted a seed. Then I watered it every day. After a week, a green shoot came up! I was so happy.* She tells what happened **in order**, with **time words**, adds a **detail**, and closes with how she felt. Now you will write what happened to you.",
      "米娅写道：*First, I planted a seed. Then I watered it every day. After a week, a green shoot came up! I was so happy.* 她用**表示时间的词**，**按顺序**讲了发生的事，加了一个**细节**，最后说了自己的感受。现在你来写发生在你身上的事。",
    ),
    prerequisites: ["writing-steps-with-first-and-next", "past-tense-with-ed"],
    encompasses: [{ topic: "writing-steps-with-first-and-next", weight: 0.2 }],
    xp: 12,
    strand: "writing",
    criteria: ["g1-event-sequence", "g1-event-time-words", "g1-event-detail", "g1-event-closing"].map(criterion),
    knowledgePoints: [
      point(
        "events-in-order-with-an-ending",
        t("Events in Order with an Ending", "按顺序写事情，有结尾"),
        t(
          "Tell what happened **first**, then **next**, then **last**, each in its own sentence: *First, I got paper. Next, I cut a star. Then I painted it.* Add a detail of what you saw, heard or felt, and end by telling how it turned out: *I hung it on my door, and I felt proud.*\n\n> **Watch out.** Write the events in the past, *I painted*, not *I paint*, because they already happened.",
          "按**先**、**接着**、**最后**的顺序讲发生的事，每件事一句话：*First, I got paper. Next, I cut a star. Then I painted it.* 加一个你看到、听到或感到的细节，最后说说结果怎样：*I hung it on my door, and I felt proud.*\n\n> **注意。** 事情已经发生了，要用过去的说法写：*I painted*，不写 *I paint*。",
        ),
        writingGenerator(
          t(
            "Write in English what happened, in order. You may type it or say it to the device.",
            "用英语按顺序写出发生了什么。可以打字，也可以对着设备说。",
          ),
          eventBank,
          ["g1-event-sequence", "g1-event-time-words", "g1-event-detail", "g1-event-closing"],
          LIMITS,
          checkedPiece(
            "Did you tell two or more events in order with words such as first and then, add a detail, and end by telling how it turned out?",
            "你用 first、then 这样的词按顺序写了两件或更多事吗？加了细节吗？最后说了结果怎样吗？",
          ),
        ),
      ),
    ],
  },
];
