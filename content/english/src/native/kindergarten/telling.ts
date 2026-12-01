// Kindergarten: drawing and telling (CCSS W.K.1 to W.K.3). The child draws on paper if they like, then tells a few
// sentences, which they type, say into the device's dictation or tell a grown-up who types them, and a model judges
// what they tell, not their spelling: what they think of something, facts about something, or something that happened.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "../grade-4/judged-kit.ts";

/** LIMITS are those of a kindergartner's answer: a sentence or a few. */
const LIMITS = { minWords: 6, maxChars: 400 } as const;

/** opinionBank asks what the child thinks of something: a favorite, or which of two they like better. */
const opinionBank: readonly WritingItem[] = [
  { task: "What is your favorite animal? Tell why.", model: "My favorite animal is the dog. Dogs are fun to play with." },
  { task: "What is your favorite food? Tell why.", model: "My favorite food is pizza. I like the cheese on top." },
  { task: "Do you like the sun or the rain better? Tell why.", model: "I like the rain better. I can jump in puddles." },
  { task: "What is your favorite game to play? Tell why.", model: "My favorite game is tag. I like to run fast." },
  { task: "Which do you like better, cats or dogs? Tell why.", model: "I like cats better. They are soft and they purr." },
  { task: "What is your favorite book? Tell why you like it.", model: "My favorite book is about a bear. The bear is funny." },
  { task: "What is your favorite color? Tell why.", model: "My favorite color is blue. The sky and the sea are blue." },
  { task: "Do you like the beach or the park better? Tell why.", model: "I like the park better. I can go on the swings there." },
  { task: "What is your favorite thing to do at school? Tell why.", model: "I like painting best. I can make my own pictures." },
  { task: "Which do you like better, apples or bananas? Tell why.", model: "I like apples better. They are sweet and crunchy." },
  { task: "What is your favorite toy? Tell why.", model: "My favorite toy is my red car. It goes very fast." },
  { task: "What is your favorite time of the year? Tell why.", model: "I like winter best. I can make a snowman." },

  {
    task: "What is your favorite drink? Tell why.",
    model: "My favorite drink is milk. It is cold and good.",
  },
  {
    task: "Do you like to draw or to sing better? Tell why.",
    model: "I like to draw better. I can draw my cat.",
  },
  {
    task: "What is your favorite place to play? Tell why.",
    model: "My favorite place is the sandbox. I can dig big holes.",
  },
  {
    task: "Which do you like better, the day or the night? Tell why.",
    model: "I like the night better. I can see the moon and stars.",
  },
  {
    task: "What is your favorite song? Tell why.",
    model: "My favorite song is about a bus. It makes me dance.",
  },
  {
    task: "Which do you like better, a bike or a scooter? Tell why.",
    model: "I like a bike better. It has a bell I can ring.",
  },
  {
    task: "What is your favorite snack? Tell why.",
    model: "My favorite snack is grapes. They are sweet and small.",
  },
  {
    task: "What is your favorite bug? Tell why.",
    model: "My favorite bug is a ladybug. It is red with black dots.",
  },
];

/** factsBank asks for facts about something a child knows. */
const factsBank: readonly WritingItem[] = [
  { task: "Tell some facts about a cat.", model: "A cat has four legs and a long tail. Cats like to drink milk." },
  { task: "Tell some facts about the sun.", model: "The sun is in the sky. It is hot and it gives us light." },
  { task: "Tell some facts about a fish.", model: "A fish lives in the water. It swims with its fins." },
  { task: "Tell some facts about a tree.", model: "A tree is tall. It has a trunk and green leaves." },
  { task: "Tell some facts about a bird.", model: "A bird has wings and can fly. It lays eggs in a nest." },
  { task: "Tell some facts about rain.", model: "Rain falls from the clouds. It makes puddles on the ground." },
  { task: "Tell some facts about a cow.", model: "A cow lives on a farm. It eats grass and gives us milk." },
  { task: "Tell some facts about a bus.", model: "A bus is big. It takes lots of people to school and work." },
  { task: "Tell some facts about the moon.", model: "The moon is in the sky at night. It looks round and white." },
  { task: "Tell some facts about a frog.", model: "A frog is green. It can jump far and it lives near a pond." },
  { task: "Tell some facts about your teeth.", model: "I have teeth in my mouth. I use them to bite and chew." },
  { task: "Tell some facts about a duck.", model: "A duck can swim in a pond. It says quack and it has a bill." },

  {
    task: "Tell some facts about a dog.",
    model: "A dog has four legs and a tail. It barks and likes to play.",
  },
  {
    task: "Tell some facts about snow.",
    model: "Snow is cold and white. It falls in the winter.",
  },
  {
    task: "Tell some facts about a car.",
    model: "A car has four wheels. It takes people where they want to go.",
  },
  {
    task: "Tell some facts about a bee.",
    model: "A bee can fly. It makes honey and it can sting.",
  },
  {
    task: "Tell some facts about a flower.",
    model: "A flower grows in the dirt. It needs sun and water.",
  },
  {
    task: "Tell some facts about a horse.",
    model: "A horse is big and strong. It can run fast and people ride it.",
  },
  {
    task: "Tell some facts about an egg.",
    model: "An egg has a shell. A baby chick can come out of it.",
  },
  {
    task: "Tell some facts about your hands.",
    model: "I have two hands. I use them to hold, clap and wave.",
  },
];

/** eventBank asks the child to tell something that happened, in order, and how they felt. */
const eventBank: readonly WritingItem[] = [
  { task: "Tell about a time you played in the park.", model: "I went to the park with Mom. I went down the slide. It was fun." },
  { task: "Tell about a time you helped at home.", model: "I helped Dad make a cake. First we mixed it. Then we ate it. I was happy." },
  { task: "Tell about your last birthday.", model: "On my birthday I had a cake. My friends came. I felt so happy." },
  { task: "Tell about a time you saw an animal.", model: "I saw a big dog at the park. It ran to me. I was a little scared." },
  { task: "Tell about a time it rained.", model: "It rained a lot. I put on my boots and jumped in puddles. I liked it." },
  { task: "Tell about a time you went to the shop.", model: "I went to the shop with Gran. We got apples and milk. It was a good day." },
  { task: "Tell about a time you made something.", model: "I made a card for Mom. I drew a red heart on it. She hugged me." },
  { task: "Tell about a time you fell down.", model: "I fell off my bike. My knee hurt. Then Dad helped me up and I felt better." },
  {
    task: "Tell about a time you played with a friend.",
    model: "I played ball with Sam. We kicked it to each other. Then we had a snack.",
  },
  { task: "Tell about a time you went to the beach or a pool.", model: "I went to the pool. I jumped in the water. It was cold but fun." },
  {
    task: "Tell about what you did this morning.",
    model: "I got up and ate my breakfast. Then I brushed my teeth. I was ready for school.",
  },
  { task: "Tell about a time you were very happy.", model: "I got a new puppy. I gave him a hug. I was very happy." },

  {
    task: "Tell about a time you went to a farm.",
    model: "I went to a farm. I saw a pig and a cow. The pig was muddy and I laughed.",
  },
  {
    task: "Tell about a time you played in the snow.",
    model: "It snowed. I made a snowman with my sister. My hands got cold but I was happy.",
  },
  {
    task: "Tell about a time you read a book with someone.",
    model: "Gran read me a book about a fox. Then I read a page to her. I felt big.",
  },
  {
    task: "Tell about a time you went on a trip.",
    model: "We went on a train to see my aunt. I looked out the window. It was fun.",
  },
  {
    task: "Tell about a time you lost something.",
    model: "I lost my teddy. I looked under my bed. Then I found him and hugged him.",
  },
  {
    task: "Tell about a time you planted a seed.",
    model: "I put a seed in a pot. I gave it water. Then a little green plant came up.",
  },
  {
    task: "Tell about a time you painted a picture.",
    model: "I painted a big yellow sun. Then I added a blue sky. Mom put it on the wall.",
  },
  {
    task: "Tell about a time you had a picnic.",
    model: "We had a picnic in the park. I ate a sandwich on a blanket. An ant came too.",
  },
];

/** tellingTopicsK are the drawing and telling topics of kindergarten. */
export const tellingTopicsK: readonly TopicDef[] = [
  {
    id: "drawing-and-telling-an-opinion",
    title: t("Drawing and Telling What You Like", "画一画，说说你喜欢什么"),
    summary: t(
      "Draw a picture, then tell what it is about and what you like or think about it.",
      "画一幅画，再说说画的是什么，以及你喜欢它什么、觉得它怎么样。",
    ),
    intro: t(
      "Mia draws a big brown dog. Then she says: *My favorite animal is the dog. Dogs are fun to play with.* She tells **what** she drew and **what she thinks** of it. Now it is your turn: draw on paper if you like, then tell your words. You can type them, say them to the device, or tell a grown-up who types them.",
      "米娅画了一只大棕狗，然后说：*My favorite animal is the dog. Dogs are fun to play with.* 她说出了**画的是什么**，也说出了**她觉得怎么样**。现在轮到你了：想画可以先在纸上画，再说出你的话。你可以自己打字，对着设备说，或者让大人帮你打出来。",
    ),
    prerequisites: ["storybook-or-poem"],
    encompasses: [],
    xp: 10,
    strand: "writing",
    criteria: ["gk-opinion-topic", "gk-opinion-says"].map(criterion),
    knowledgePoints: [
      point(
        "what-you-like",
        t("What You Like", "你喜欢什么"),
        t(
          "First, **name it**: *My favorite food is pizza.* Then **tell why**: *I like the cheese on top.* Two short sentences are enough.\n\n> **Watch out.** Do not only name it. *Pizza.* does not tell what you think. Say *I like* or *My favorite is*, and then why.",
          "先**说出它是什么**：*My favorite food is pizza.* 再**说说为什么**：*I like the cheese on top.* 两个短句就够了。\n\n> **注意。** 不要只说名字。只说 *Pizza.* 别人不知道你怎么想。要说 *I like* 或 *My favorite is*，再说为什么。",
        ),
        writingGenerator(
          t("Tell in English what you think. Draw it first if you like.", "用英语说说你的想法。想画可以先画一画。"),
          opinionBank,
          ["gk-opinion-topic", "gk-opinion-says"],
          LIMITS,
          checkedPiece(
            "Did you name the thing, and did you say what you like or think about it?",
            "你说出了是什么东西吗？你说了你喜欢它什么、觉得它怎么样吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "drawing-and-telling-facts",
    title: t("Drawing and Telling Facts", "画一画，说说知识"),
    summary: t(
      "Draw a picture of a thing, then tell what it is and some facts about it.",
      "画一样东西，再说说它是什么，以及关于它的一些知识。",
    ),
    intro: t(
      "Leo draws a fish with big fins. Then he says: *A fish lives in the water. It swims with its fins.* He tells **what** he drew and something **true** about it. Now it is your turn: draw on paper if you like, then tell your facts. You can type them, say them to the device, or tell a grown-up who types them.",
      "利奥画了一条有大鳍的鱼，然后说：*A fish lives in the water. It swims with its fins.* 他说出了**画的是什么**，还说了关于它的**真实的事**。现在轮到你了：想画可以先在纸上画，再说出你知道的知识。你可以自己打字，对着设备说，或者让大人帮你打出来。",
    ),
    prerequisites: ["sorting-words-into-groups"],
    encompasses: [],
    xp: 10,
    strand: "writing",
    criteria: ["gk-facts-topic", "gk-facts-information"].map(criterion),
    knowledgePoints: [
      point(
        "facts-about-a-thing",
        t("Facts About a Thing", "关于一样东西的知识"),
        t(
          "First, **name it**: *A cow lives on a farm.* Then tell **one more true thing**: what it looks like, what it does or where it lives: *It eats grass and gives us milk.*\n\n> **Watch out.** A fact is true for everyone, not what you like. *I like cows.* is not a fact about a cow; *A cow eats grass.* is.",
          "先**说出它是什么**：*A cow lives on a farm.* 再说**一件真实的事**：它长什么样、会做什么或住在哪里：*It eats grass and gives us milk.*\n\n> **注意。** 知识对谁都是真的，不是你喜不喜欢。*I like cows.* 不是关于牛的知识；*A cow eats grass.* 才是。",
        ),
        writingGenerator(
          t("Tell in English some facts. Draw it first if you like.", "用英语说说一些知识。想画可以先画一画。"),
          factsBank,
          ["gk-facts-topic", "gk-facts-information"],
          LIMITS,
          checkedPiece(
            "Did you name what you are telling about, and did you say at least one true thing about it?",
            "你说出了要讲的是什么吗？你说了至少一件关于它的真实的事吗？",
          ),
        ),
      ),
    ],
  },
  {
    id: "drawing-and-telling-what-happened",
    title: t("Drawing and Telling What Happened", "画一画，说说发生了什么"),
    summary: t(
      "Draw something that happened to you, then tell what happened, in order, and how you felt.",
      "画一件发生在你身上的事，再按顺序说说发生了什么，以及你的感受。",
    ),
    intro: t(
      "Zoe draws herself at the pool. Then she says: *I went to the pool. I jumped in the water. It was cold but fun.* She tells what happened **in order** and **how she felt**. Now it is your turn: draw on paper if you like, then tell what happened. You can type it, say it to the device, or tell a grown-up who types it.",
      "佐伊画了自己在游泳池。然后她说：*I went to the pool. I jumped in the water. It was cold but fun.* 她**按顺序**讲了发生的事，还说了**她的感受**。现在轮到你了：想画可以先在纸上画，再说说发生了什么。你可以自己打字，对着设备说，或者让大人帮你打出来。",
    ),
    prerequisites: ["question-words"],
    encompasses: [],
    xp: 10,
    strand: "writing",
    criteria: ["gk-event-order", "gk-event-reaction"].map(criterion),
    knowledgePoints: [
      point(
        "what-happened-and-how-you-felt",
        t("What Happened and How You Felt", "发生了什么，你感觉怎样"),
        t(
          "Tell what happened **first**, then what happened **next**: *I helped Dad make a cake. First we mixed it. Then we ate it.* Last, say how you **felt**: *I was happy.*\n\n> **Watch out.** Keep the order it really happened in. *Then we ate it. First we mixed it.* is the wrong way round.",
          "先说**最先**发生了什么，再说**接着**发生了什么：*I helped Dad make a cake. First we mixed it. Then we ate it.* 最后说说你的**感受**：*I was happy.*\n\n> **注意。** 要按事情真实发生的顺序说。*Then we ate it. First we mixed it.* 就说反了。",
        ),
        writingGenerator(
          t("Tell in English what happened. Draw it first if you like.", "用英语说说发生了什么。想画可以先画一画。"),
          eventBank,
          ["gk-event-order", "gk-event-reaction"],
          LIMITS,
          checkedPiece(
            "Did you tell what happened in the order it happened, and did you say how you felt?",
            "你按发生的顺序讲了这件事吗？你说了你的感受吗？",
          ),
        ),
      ),
    ],
  },
];
