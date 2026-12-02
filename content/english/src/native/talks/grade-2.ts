// Grade 2, SL.2.4: tell about an experience with facts and descriptive details, in coherent sentences.

import { t } from "@ga/content";
import type { WritingItem } from "@ga/subject-english";
import { type TalkSpec, talkLimits } from "./kit.ts";

const bank: readonly WritingItem[] = [
  {
    task: "Tell about a time you learned to do something new, such as riding a bike or swimming. Say what happened, in order, and how it ended.",
    model:
      "Last summer I learned to ride a bike. First, my dad held the back of the seat while I pedaled. I wobbled a lot and fell on the soft grass. Then I tried again and again. At the end, I rode all the way down the street by myself. I felt so proud.",
  },
  {
    task: "Tell about a trip you took to a zoo, a farm or a museum. Say what happened, in order, with details, and how it ended.",
    model:
      "Last spring my class went to the zoo. First, we saw the giraffes. They were so tall that they ate leaves from the top of a tree. Next, we watched the penguins dive into cold blue water. After lunch, a zookeeper let us touch a snake. It felt dry and smooth. It was the best trip ever.",
  },
  {
    task: "Tell about a time you helped someone. Say what happened, in order, and how you felt at the end.",
    model:
      "One day my little sister dropped her crayons all over the floor. She started to cry. First, I picked up the red and blue ones. Then I found the green one under the couch. Next, I put them all back in the box. She gave me a big hug, and I felt happy that I helped.",
  },
  {
    task: "Tell about a day when the weather surprised you, such as a storm or the first snow. Say what happened, in order, with details.",
    model:
      "One afternoon we were playing outside when the sky got dark. Then we heard loud thunder, and big drops of rain began to fall. We ran inside as fast as we could. We watched the lightning flash from the window. Later the sun came out, and there was a rainbow. I felt surprised and excited.",
  },
  {
    task: "Tell about a time you cooked or baked something with someone. Say what you did, step by step, and how it turned out.",
    model:
      "On Saturday I baked cookies with my grandpa. First, we mixed flour, sugar and butter in a big bowl. Then I cracked two eggs, and one shell fell in, so we fished it out. Next, we rolled the dough into balls. After ten minutes the kitchen smelled sweet. The cookies were warm and chewy, and I ate three.",
  },
  {
    task: "Tell about a time you lost something and found it again. Say what happened, in order, and how you felt at the end.",
    model:
      "Last week I lost my favorite blue hat. First, I looked under my bed, but it was not there. Then I checked my backpack and the closet. My mom asked where I played last. I remembered the park! We walked back, and the hat was hanging on the fence. I felt so relieved.",
  },
  {
    task: "Tell about your first day at a new class or a new place. Say what happened, in order, with details.",
    model:
      "On my first day of second grade, I felt nervous. When I walked in, the room had bright posters and a big map. My teacher smiled and showed me my desk. At recess, a girl named Ana asked me to play jump rope. By the end of the day, I had a new friend and I was not nervous anymore.",
  },
  {
    task: "Tell about a game or a race you played in. Say what happened, in order, and how it ended.",
    model:
      "At field day I ran in a race. First, we lined up on the white line. When the whistle blew, I ran as fast as I could. My shoe came untied, but I kept going. I did not win, but I finished third. My friends cheered for me, and I felt proud.",
  },
  {
    task: "Tell about a time you planted something or watched something grow. Say what happened, in order, with details.",
    model:
      "In the spring I planted a bean seed in a paper cup. First, I filled the cup with dark soil. Then I pushed the seed in and gave it water. I put it by the sunny window. After five days, a tiny green sprout poked out. Soon it had big leaves. I was amazed that it grew so fast.",
  },
  {
    task: "Tell about a visit to someone in your family. Say what you did, in order, with details, and how it ended.",
    model:
      "Last winter I visited my aunt in the city. First, we rode a crowded train. Then we walked to a shop that sold hot noodles, and they were so spicy that my nose ran. After that we went ice skating, and I fell twice. At night we watched a movie together. I did not want to go home.",
  },
  {
    task: "Tell about a time you made something, such as a card, a model or a fort. Say what you did, step by step, and how it turned out.",
    model:
      "One rainy day my brother and I built a fort. First, we pushed two chairs together. Then we put a big blanket over the top. We added pillows and a flashlight inside. Next, we read comics in our fort. It fell down once, but we fixed it. It was the coziest place in the house.",
  },
  {
    task: "Tell about a time you saw an animal up close. Say what happened, in order, with details.",
    model:
      "One morning I saw a deer in our yard. First, I heard a small crunch outside. I looked out the window and saw a brown deer with big ears. It ate some leaves from our bush. Then it looked right at me. Suddenly, it jumped over the fence and ran into the woods. I felt lucky to see it.",
  },
  {
    task: "Tell about a celebration you went to. Say what happened, in order, with details, and how you felt.",
    model:
      "Last fall I went to my cousin's wedding. First, everyone sat in rows of white chairs outside. Then the music started, and my cousin walked down the path. After that we ate rice, chicken and a tall cake. At night we danced under paper lanterns. I felt happy and very tired when we went home.",
  },
  {
    task: "Tell about a time you were scared and then felt better. Say what happened, in order, and how it ended.",
    model:
      "One night the power went out during a storm. Everything was dark, and I felt scared. First, I called for my mom. She came with a flashlight and some candles. Then we sat together and told stories. After a while, the lights came back on. I was not scared anymore, and I fell asleep.",
  },
  {
    task: "Tell about a time you went to a library or a bookstore. Say what happened, in order, with details.",
    model:
      "On Saturday I went to the library with my dad. First, I got my very own library card. Then I looked at the shelves of animal books. I found one about sharks with shiny pictures. Next, the librarian read us a funny story. I took home three books, and I read one that night.",
  },
  {
    task: "Tell about a day you spent at the beach, a pool or a lake. Say what happened, in order, with details.",
    model:
      "Last summer we went to the lake. First, we put our towels on the warm sand. Then I jumped into the water. It was so cold that I yelled. After that my sister and I built a castle with a moat. In the afternoon we ate watermelon. When we left, my skin smelled like sunscreen.",
  },
  {
    task: "Tell about a time you got a surprise. Say what happened, in order, and how you felt at the end.",
    model:
      "On my birthday, I came home from school and the house was quiet. Then I opened the door, and all my friends jumped out and yelled surprise! There were green balloons and a dinosaur cake. We played games and opened presents. I felt surprised and happy all day.",
  },
  {
    task: "Tell about a time you went on a walk or a hike. Say what you saw and did, in order, and how it ended.",
    model:
      "Last weekend I went on a hike with my family. First, we walked on a path through tall pine trees. Then we crossed a little bridge over a noisy stream. I saw a red bird and a fuzzy caterpillar. At the top of the hill, we ate sandwiches and looked at the town below. My legs were tired, but I felt great.",
  },
  {
    task: "Tell about a time you took care of a pet or a plant. Say what you did, in order, and how it went.",
    model:
      "Last month I took care of our class fish over the weekend. On Friday, I carried the bowl home very carefully. Every morning I gave it a tiny pinch of food. On Sunday I helped my mom clean the bowl. The fish swam fast in the clean water. On Monday I took it back, and my teacher said thank you.",
  },
  {
    task: "Tell about a show, a play or a concert you watched or were in. Say what happened, in order, with details.",
    model:
      "In May my class put on a play about the seasons. I was a snowflake, so I wore a white costume. First, we waited behind a big red curtain. Then the curtain opened, and the lights were bright. I said my line loudly and spun around. At the end, everyone clapped, and I felt proud.",
  },
];

/** talkGrade2 is the talk of grade 2: telling about an experience. */
export const talkGrade2: TalkSpec = {
  id: "telling-about-an-experience",
  title: t("Telling About an Experience", "讲一段经历"),
  summary: t(
    "Say aloud what happened to you, in order, with details a listener can picture, and how it ended or how you felt.",
    "开口讲你经历的一件事：按顺序讲，有听的人能想象的细节，再讲结果或你的感受。",
  ),
  intro: t(
    "Omar tells his class: *Last week I went fishing with my uncle. First, we sat on a wooden dock. The water was green and still. Then my rod bent, and I pulled up a small silver fish. We let it go. I felt proud all the way home.* He tells **one experience**, **in order**, with **details** like the green water and the silver fish, and ends with how he **felt**. Now you will tell about an experience of yours.",
    "奥马尔对全班讲：*Last week I went fishing with my uncle. First, we sat on a wooden dock. The water was green and still. Then my rod bent, and I pulled up a small silver fish. We let it go. I felt proud all the way home.* 他讲了**一段经历**，**按顺序**讲，有绿色的水、银色的小鱼这样的**细节**，最后说出自己的**感受**。现在你来讲一段你的经历。",
  ),
  prerequisites: ["telling-a-story-in-order"],
  criteria: ["talk-g2-experience", "talk-g2-order", "talk-g2-details", "talk-g2-ending"],
  kp: {
    id: "tell-it-in-order",
    title: t("Tell It in Order", "按顺序讲"),
    explanation: t(
      "Start with when and where: *Last summer, at the lake...* Tell what happened in the order it happened, with words like **first**, **then**, **next** and **after that**. Put in details a listener can picture: what you saw, heard or felt (*the water was so cold that I yelled*). End with how it ended or how you felt: *I felt proud.* Speak in whole sentences, at a pace a listener can follow.\n\n> **Watch out.** Telling only the ending, or jumping from the start to the end, leaves the listener lost. Tell the middle too, one step at a time.",
      "先说什么时候、在哪里：*Last summer, at the lake...* 按事情发生的顺序讲，用 **first**、**then**、**next**、**after that** 这样的词。加上听的人能想象的细节：你看到、听到或感觉到什么（*the water was so cold that I yelled*）。最后讲结果或感受：*I felt proud.* 说完整的句子，语速让人跟得上。\n\n> **注意。** 只讲结尾，或者从开头直接跳到结尾，听的人会听不明白。中间也要讲，一步一步地讲。",
    ),
  },
  question: t(
    "Tell about your experience aloud in English: what happened, in order, with details, and how it ended.",
    "用英语开口讲你的经历：发生了什么，按顺序讲，有细节，再讲结果。",
  ),
  bank,
  limits: talkLimits(25, 45),
  check: [
    "Did you tell one experience in order, with details a listener could picture, and say how it ended or how you felt?",
    "你按顺序讲了一段经历吗？有听的人能想象的细节吗？讲了结果或你的感受吗？",
  ],
  anchor: "telling-a-story-in-order",
};
