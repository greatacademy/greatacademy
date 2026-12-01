// Grade 3: a short research project (W.3.7, W.3.8, W.3.2), the essay of the grade. The learner answers a question
// from three short sources in a report of at least 150 words, sorting the facts into groups, written over as many
// sessions as it takes.

import { type TopicDef, t } from "@ga/content";
import { point, type WritingItem, writingGenerator } from "@ga/subject-english";
import { checkedPiece, criterion } from "../grade-4/judged-kit.ts";
import { after } from "../grade-5/links.ts";

/** CRITERIA are the criteria the report is judged by. */
const CRITERIA = ["g3-research-answers", "g3-research-groups", "g3-facts-from-notes"];

/** researchBank gives a research question with three short sources, and a report that answers it. */
const researchBank: readonly WritingItem[] = [
  {
    task: "Research question: How do honeybees work together in a hive?",
    source:
      "Source 1, a book about insects: A hive can have up to 50,000 bees. There is one queen. She lays up to 2,000 eggs a day.\n\nSource 2, a nature website: Worker bees are all female. Young workers clean the hive, feed the babies and make wax. Older workers fly out to find flowers.\n\nSource 3, a science magazine: A bee that finds good flowers does a dance in the hive. The dance tells the other bees which way to fly and how far to go.",
    model:
      "Honeybees live in a hive, and every bee has a job. This report tells how they work together.\n\nFirst, the hive has one queen. A book about insects says that a hive can have up to 50,000 bees, but only one of them is the queen. Her job is to lay eggs, and she can lay up to 2,000 eggs in one day.\n\nNext, most of the bees are workers. A nature website explains that all the workers are female. Young workers stay inside. They clean the hive, feed the baby bees and make wax. Older workers fly out to find flowers.\n\nLast, the bees share news. A science magazine says that when a bee finds good flowers, she does a dance in the hive. The dance shows the other bees which way to fly and how far to go.\n\nIn the end, a hive works like a team. The queen lays eggs, the workers do the rest, and they share what they find.",
  },
  {
    task: "Research question: How do people stay safe in an earthquake?",
    source:
      "Source 1, a science book: An earthquake is a sudden shaking of the ground. It happens when big pieces of the Earth's crust move. Most earthquakes last less than a minute.\n\nSource 2, a safety poster from a school: When the ground shakes, drop to your hands and knees, cover your head under a strong table, and hold on until the shaking stops. Stay away from windows.\n\nSource 3, a news article: In some cities, new buildings are made to bend a little in an earthquake instead of breaking. Families also keep a kit with water, food and a flashlight.",
    model:
      "An earthquake can be scary, but people can stay safe. This report tells what to do during an earthquake and how to get ready before one.\n\nAn earthquake is a sudden shaking of the ground. A science book says it happens when big pieces of the Earth's crust move. Most earthquakes last less than a minute.\n\nDuring the shaking, people should drop, cover and hold on. A safety poster from a school says to drop to your hands and knees and cover your head under a strong table. Then you hold on until the shaking stops. You should also stay away from windows, because the glass can break.\n\nPeople also get ready before an earthquake comes. A news article explains that some cities make new buildings that bend a little instead of breaking. Families keep a kit with water, food and a flashlight.\n\nTo sum up, people stay safe by knowing what to do and by getting ready ahead of time.",
  },
  {
    task: "Research question: How do penguins survive in the cold?",
    source:
      "Source 1, an encyclopedia for children: Emperor penguins live in Antarctica, where winter can be colder than minus 40 degrees. They have a thick layer of fat under their skin.\n\nSource 2, a book about birds: Penguins have many short feathers packed tightly together. The feathers keep wind and water out and keep warm air in.\n\nSource 3, a nature film: In winter storms, thousands of emperor penguins stand close together in a huddle. They take turns moving to the warm middle of the group.",
    model:
      "Penguins live in some of the coldest places on Earth. This report explains how their bodies and their habits help them survive.\n\nThe first way is their bodies. An encyclopedia for children says that emperor penguins live in Antarctica, where winter can be colder than minus 40 degrees. They have a thick layer of fat under their skin that keeps them warm. A book about birds adds that penguins have many short feathers packed tightly together. The feathers keep out wind and water and keep warm air in.\n\nThe second way is how they act. A nature film shows that in winter storms, thousands of emperor penguins stand close together in a huddle. They take turns. The penguins on the cold outside move slowly to the warm middle, and then others get a turn.\n\nSo penguins survive the cold in two ways. Their fat and feathers keep the heat in, and they help each other by sharing the warm middle of the huddle.",
  },
  {
    task: "Research question: Why did people build the Great Wall of China?",
    source:
      "Source 1, a history book for children: The Great Wall of China is thousands of kilometers long. Parts of it were built more than 2,000 years ago, and later rulers added more.\n\nSource 2, a museum website: The wall was built to keep out raiders who rode horses from the north. Soldiers lived in towers along the wall.\n\nSource 3, a travel guide: When soldiers in a tower saw enemies coming, they lit a fire. Smoke in the day and fire at night sent the message from tower to tower.",
    model:
      "The Great Wall of China is one of the biggest things people have ever built. This report tells why it was built and how it was used.\n\nThe wall is very long and very old. A history book for children says it is thousands of kilometers long. Parts of it were built more than 2,000 years ago, and later rulers kept adding more.\n\nThe main reason for the wall was safety. A museum website explains that it was built to keep out raiders who rode horses from the north. Soldiers lived in towers along the wall to guard it.\n\nThe wall also helped send messages. A travel guide says that when soldiers saw enemies coming, they lit a fire in their tower. In the day the smoke showed the warning, and at night the fire did. The message went from tower to tower very fast.\n\nIn short, people built the Great Wall to protect their land and to warn each other when danger came.",
  },
  {
    task: "Research question: How does a seed grow into a plant?",
    source:
      "Source 1, a gardening book: A seed has a tiny baby plant inside and food to help it start growing. It needs water, air and the right warmth to sprout.\n\nSource 2, a science textbook: First a root grows down into the soil. Then a shoot grows up toward the light. The first leaves open when the shoot reaches the air.\n\nSource 3, a children's magazine: Once a plant has leaves, it makes its own food from sunlight, water and air. Later it grows flowers, and the flowers make new seeds.",
    model:
      "Every big plant starts as a small seed. This report tells what a seed needs and how it grows into a plant.\n\nA seed needs a few things to start. A gardening book says a seed has a tiny baby plant inside it, along with food to help it grow. To sprout, it needs water, air and the right warmth.\n\nThe plant grows in steps. A science textbook explains that first a root grows down into the soil. Next a shoot grows up toward the light. When the shoot reaches the air, the first leaves open.\n\nAfter that, the plant can take care of itself. A children's magazine says that a plant with leaves makes its own food from sunlight, water and air. Later it grows flowers, and the flowers make new seeds, so the whole thing can start again.\n\nSo a seed grows into a plant step by step: it sprouts, grows a root and a shoot, and then makes leaves, flowers and new seeds.",
  },
  {
    task: "Research question: How do people recycle plastic bottles?",
    source:
      "Source 1, a city website: People put clean plastic bottles in the recycling bin. A truck takes them to a recycling center.\n\nSource 2, a science book: At the center, machines sort the plastic by type. The bottles are washed and cut into small flakes. The flakes are melted and made into pellets.\n\nSource 3, a newspaper article: Factories use the pellets to make new things, such as new bottles, warm jackets and park benches. Recycling means less plastic ends up in the sea.",
    model:
      "Plastic bottles do not have to be thrown away. This report tells how they are recycled and why it matters.\n\nRecycling starts at home. A city website says that people put clean plastic bottles in the recycling bin. Then a truck takes them to a recycling center.\n\nAt the center, the bottles are changed. A science book explains that machines sort the plastic by type first. Next, the bottles are washed and cut into small flakes. Then the flakes are melted and made into tiny pellets.\n\nThe pellets become new things. A newspaper article says that factories use them to make new bottles, warm jackets and even park benches. The article also says that recycling means less plastic ends up in the sea, where it can hurt animals.\n\nTo sum up, a bottle goes from the bin to the center, where it is sorted, cut and melted, and then it is made into something new.",
  },
  {
    task: "Research question: How do frogs change as they grow?",
    source:
      "Source 1, a book about ponds: A frog lays hundreds of eggs in the water. The eggs are soft and covered in jelly.\n\nSource 2, a science website: A tadpole hatches from each egg. It has a tail and breathes with gills, like a fish. Slowly it grows back legs and then front legs.\n\nSource 3, a nature magazine: The tadpole's tail gets shorter and shorter, and it grows lungs. Then the young frog climbs out of the water and can breathe air.",
    model:
      "A frog does not start life looking like a frog. This report tells how a frog changes as it grows.\n\nA frog begins as an egg. A book about ponds says that a frog lays hundreds of eggs in the water. The eggs are soft and covered in jelly.\n\nNext, the egg becomes a tadpole. A science website explains that a tadpole hatches from each egg. It has a tail and breathes with gills, just like a fish. Slowly it grows back legs, and after that it grows front legs.\n\nLast, the tadpole turns into a frog. A nature magazine says that the tail gets shorter and shorter, and the tadpole grows lungs. Then the young frog climbs out of the water and breathes air.\n\nSo a frog changes a lot as it grows. It goes from an egg in the water, to a tadpole with a tail and gills, to a frog with legs and lungs that can live on land.",
  },
  {
    task: "Research question: How did people send messages long ago?",
    source:
      "Source 1, a history book for children: Long ago, kings sent riders on fast horses to carry letters. Riders changed to fresh horses at stations along the road.\n\nSource 2, a museum website: Some people trained pigeons to carry tiny notes. A pigeon always flies back to its home, even from far away.\n\nSource 3, an encyclopedia: In some places, people beat drums or blew horns to send news from village to village. The sounds could travel a long way across hills and forests.",
    model:
      "Long ago there were no phones or computers, but people still sent messages. This report tells about three ways they did it.\n\nOne way was on horseback. A history book for children says that kings sent riders on fast horses to carry letters. The riders changed to fresh horses at stations along the road, so the letters kept moving quickly.\n\nAnother way was with birds. A museum website explains that people trained pigeons to carry tiny notes. This worked because a pigeon always flies back to its home, even from far away.\n\nA third way was with sound. An encyclopedia says that in some places, people beat drums or blew horns to send news from village to village. The sounds could travel a long way across hills and forests.\n\nIn the end, people long ago were clever. They used horses, birds and sounds to carry messages to people far away.",
  },
];

/** researchTopics3 is the essay topic of grade 3: a short research project. */
export const researchTopics3: readonly TopicDef[] = [
  {
    id: "a-short-research-project-grade-3",
    title: t("A Short Research Project", "简短的研究项目"),
    summary: t(
      "Answer a research question from three short sources in a report of at least 150 words, with the facts sorted into groups.",
      "根据三份简短的资料回答一个研究问题，写一篇至少 150 词的报告，把事实分组整理。",
    ),
    intro: t(
      "Researchers start with a question, such as *How do honeybees work together?* They read a few sources, pick out the facts that answer the question, and sort the facts into groups. Then they write a report in their own words. A report takes time, so your draft is kept each time you stop.",
      "研究者从一个问题出发，比如*蜜蜂是怎样合作的？*他们读几份资料，挑出能回答问题的事实，把事实分成几组。然后用自己的话写成报告。写报告需要时间，所以每次停下时，草稿都会保存。",
    ),
    prerequisites: after("writing-a-fact-paragraph"),
    encompasses: [],
    xp: 60,
    strand: "writing",
    essay: true,
    criteria: CRITERIA.map(criterion),
    knowledgePoints: [
      point(
        "answering-a-question-from-sources",
        t("Answering a Question from Sources", "根据资料回答问题"),
        t(
          "Read the question and the sources first, and note the facts that answer the question. Sort your notes into two or three groups, such as *what the queen does* and *what the workers do*. Write an opening that says what the report is about, then one paragraph for each group. In each paragraph, say where a fact comes from (*A book about insects says …*) and write it in your own words. End with a sentence or two that sums up the answer.\n\n> **Watch out.** Do not copy the sources word for word, and do not add facts that are not in them.",
          "先读问题和资料，记下能回答问题的事实。把笔记分成两三组，比如*蜂后做什么*和*工蜂做什么*。先写一个开头，说明报告是关于什么的，然后每组写一段。每段都说明事实来自哪里（*A book about insects says …*），并用自己的话写。最后用一两句话总结答案。\n\n> **注意。** 不要逐字照抄资料，也不要加入资料里没有的事实。",
        ),
        writingGenerator(
          t(
            "Write a short research report in English that answers the question from the sources, in at least 150 words.",
            "用英语写一篇简短的研究报告，根据资料回答问题，至少 150 词。",
          ),
          researchBank,
          CRITERIA,
          { minWords: 150, maxChars: 2000 },
          checkedPiece(
            "Check that each paragraph is about one group of facts, and underline the places where you say which source a fact comes from.",
            "检查每段是否只讲一组事实，并在说明事实来自哪份资料的地方画线。",
          ),
        ),
      ),
    ],
  },
];
