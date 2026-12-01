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

  {
    task: "Research question: How do butterflies grow?",
    source:
      "Source 1, a book about insects: A butterfly begins as a tiny egg on a leaf. A caterpillar hatches from the egg and starts to eat.\n\nSource 2, a nature website: A caterpillar eats leaves all day and grows very fast. It sheds its skin four or five times as it gets bigger.\n\nSource 3, a science magazine: Then the caterpillar makes a hard case called a chrysalis. Inside, its body changes. After about two weeks, a butterfly comes out.",
    model:
      "Butterflies do not start out with wings. They change a lot as they grow. This report tells about the steps.\n\nFirst, a butterfly starts as an egg. A book about insects says that a butterfly lays a tiny egg on a leaf. When the egg hatches, a caterpillar crawls out and starts to eat. Its first meal is often its own eggshell.\n\nNext, the caterpillar grows. A nature website explains that a caterpillar eats leaves all day long. It grows so fast that it sheds its skin four or five times.\n\nLast, the caterpillar changes into a butterfly. A science magazine says that the caterpillar makes a hard case called a chrysalis. Inside, its body changes. After about two weeks, a butterfly comes out.\n\nIn the end, a butterfly grows in steps: egg, caterpillar, chrysalis and butterfly. Each step is very different from the one before. It is one of the biggest changes in nature, and it all happens in just a few weeks.",
  },
  {
    task: "Research question: How do bees make honey?",
    source:
      "Source 1, a book about bees: Bees drink a sweet juice from flowers. This juice is called nectar.\n\nSource 2, a farming website: Bees carry the nectar back to the hive in a special part of their stomach. They pass it to other bees.\n\nSource 3, a children's magazine: The bees put the nectar in wax cells. They fan it with their wings to dry it. Then it turns thick and becomes honey.",
    model:
      "Honey is sweet and sticky, and bees work hard to make it. This report tells how they do it.\n\nFirst, bees collect nectar. A book about bees says that bees drink a sweet juice from flowers. This juice is called nectar. A bee has a long tongue, like a straw, to reach deep inside each flower.\n\nNext, bees carry the nectar home. A farming website explains that bees keep the nectar in a special part of their stomach. When they get back to the hive, they pass it to other bees.\n\nLast, the nectar turns into honey. A children's magazine says that the bees put the nectar into little wax cells. Then they fan it with their wings to dry it, and it turns thick. That thick juice is honey.\n\nIn the end, bees make honey by collecting nectar, carrying it home and drying it in the hive. It takes many bees working together. In fact, one bee makes only a tiny drop of honey in its whole life.",
  },
  {
    task: "Research question: How do birds build nests?",
    source:
      "Source 1, a book about birds: Most birds build nests to keep their eggs safe. They make nests in trees, bushes or even on the ground.\n\nSource 2, a nature website: Birds use twigs, grass, leaves and mud. Some use feathers or bits of string to make the nest soft.\n\nSource 3, a science magazine: A robin can make thousands of trips to build one nest. It shapes the nest by pressing its body into the middle.",
    model:
      "Birds are amazing builders. They make nests without any hands. This report tells how they do it.\n\nFirst, birds choose a safe place. A book about birds says that most birds build nests to keep their eggs safe. They build them in trees, in bushes or even on the ground.\n\nNext, birds gather materials. A nature website explains that birds use twigs, grass, leaves and mud. Some birds add feathers or bits of string to make the nest soft for the eggs.\n\nLast, birds work very hard. A science magazine says that a robin can make thousands of trips to build just one nest. It shapes the nest by pressing its body into the middle, so the nest is round.\n\nIn the end, birds build nests by finding a safe place, gathering materials and shaping them with their bodies. Each nest is a lot of work, and the parents use it to keep their babies warm and safe until they can fly.",
  },
  {
    task: "Research question: How do people make bread?",
    source:
      "Source 1, a cookbook for children: Bread is made from flour, water, salt and yeast. Yeast is a tiny living thing that makes bread rise.\n\nSource 2, a baking website: The baker mixes everything and kneads the dough by pushing and folding it. Then the dough rests in a warm place for about an hour and grows bigger.\n\nSource 3, a magazine about food: The dough is shaped into a loaf and baked in a hot oven. It turns golden brown on the outside and soft inside.",
    model:
      "Bread is one of the oldest foods in the world. This report tells how people make it.\n\nFirst, a baker gets the right things. A cookbook for children says that bread is made from flour, water, salt and yeast. Yeast is a tiny living thing that helps bread rise.\n\nNext, the baker makes the dough. A baking website explains that the baker mixes everything together and kneads the dough by pushing and folding it. Then the dough rests in a warm place for about an hour, and it grows bigger.\n\nLast, the bread is baked. A magazine about food says that the dough is shaped into a loaf and put in a hot oven. It turns golden brown on the outside and stays soft inside.\n\nIn the end, bread is made by mixing, kneading, resting and baking. Then it is ready to eat. People all over the world make bread in different shapes, but most of them follow these same steps.",
  },
  {
    task: "Research question: How do whales breathe?",
    source:
      "Source 1, a book about the ocean: Whales are mammals, not fish. They cannot breathe under water. They must come up to the surface to breathe air.\n\nSource 2, a nature website: A whale breathes through a hole on the top of its head called a blowhole. When it breathes out, a spray of water shoots up.\n\nSource 3, a science magazine: Some whales can hold their breath for more than an hour. The sperm whale can dive very deep to find food.",
    model:
      "Whales live in the ocean, but they breathe air just like us. This report tells how they do it.\n\nFirst, whales need air. A book about the ocean says that whales are mammals, not fish. They cannot breathe under water, so they must swim up to the top of the water to breathe.\n\nNext, whales use a special hole. A nature website explains that a whale breathes through a blowhole on the top of its head. When it breathes out, a spray of water shoots up into the air.\n\nLast, whales can hold their breath for a long time. A science magazine says that some whales can stay under water for more than an hour. The sperm whale can dive very deep to find food.\n\nIn the end, whales breathe air through their blowholes and can hold their breath for a long time while they swim. Next time you see a spray of water at sea, it might be a whale saying hello.",
  },
  {
    task: "Research question: Why do we need to sleep?",
    source:
      "Source 1, a book about the body: Children need about ten hours of sleep each night. While we sleep, our bodies grow and fix themselves.\n\nSource 2, a health website: Sleep helps the brain. During sleep, the brain sorts what we learned during the day, so we remember it better.\n\nSource 3, a magazine for kids: People who do not sleep enough feel grumpy and tired. They find it hard to pay attention at school.",
    model:
      "Everyone sleeps, even animals, but why? This report tells why sleep is so important for children.\n\nFirst, sleep helps our bodies. A book about the body says that children need about ten hours of sleep every night. While we sleep, our bodies grow and fix themselves.\n\nNext, sleep helps our brains. A health website explains that during sleep, the brain sorts everything we learned during the day. This helps us remember it better.\n\nLast, sleep helps our feelings. A magazine for kids says that people who do not get enough sleep feel grumpy and tired. They also find it hard to pay attention at school, and they may make more mistakes in their work.\n\nIn the end, we need sleep to grow, to remember what we learn and to feel happy. That is why going to bed on time is a good idea. Turning off screens before bed and keeping the room dark can help you fall asleep faster.",
  },
  {
    task: "Research question: How do ants work together?",
    source:
      "Source 1, a book about insects: Ants live in big groups called colonies. One colony can have thousands of ants and one queen.\n\nSource 2, a nature website: Worker ants have different jobs. Some find food, some take care of eggs and some guard the nest.\n\nSource 3, a science magazine: When an ant finds food, it leaves a smell on the ground. Other ants follow the smell to find the food too.",
    model:
      "Ants are tiny, but together they can do very big things. This report tells how they work as a team every day.\n\nFirst, ants live together. A book about insects says that ants live in big groups called colonies. One colony can have thousands of ants and one queen.\n\nNext, every ant has a job. A nature website explains that worker ants do different jobs. Some ants find food, some take care of the eggs and some guard the nest from enemies.\n\nLast, ants share information. A science magazine says that when an ant finds food, it leaves a smell on the ground. The other ants follow the smell and find the food too.\n\nIn the end, ants work together by living in a colony, sharing jobs and leaving trails for each other. Every ant helps the whole team. Some ant colonies are so well organized that they can build bridges with their own bodies to cross gaps.",
  },
  {
    task: "Research question: How do people get electricity?",
    source:
      "Source 1, a book about energy: Most electricity is made in big buildings called power plants. Some burn coal or gas to make heat.\n\nSource 2, a science website: Electricity can also come from wind turbines, solar panels and moving water in rivers. These will not run out.\n\nSource 3, a magazine for kids: Electricity travels from power plants through long wires to our homes. Then we can turn on lights and use machines.",
    model:
      "We use electricity every day for lights, computers and fridges. This report tells where it comes from.\n\nFirst, electricity is made in power plants. A book about energy says that most electricity is made in big buildings called power plants. Some of them burn coal or gas to make heat. The heat boils water, and the steam turns big wheels that make electricity.\n\nNext, electricity can come from nature. A science website explains that wind turbines, solar panels and moving water in rivers can also make electricity. These kinds of energy will not run out.\n\nLast, electricity travels to our homes. A magazine for kids says that electricity moves from the power plants through long wires. When it reaches our homes, we can turn on lights and use machines.\n\nIn the end, electricity is made from fuel, wind, sun or water, and it travels along wires to our homes. Saving electricity, like turning off lights we are not using, helps the planet too.",
  },
  {
    task: "Research question: How do squirrels get ready for winter?",
    source:
      "Source 1, a book about forest animals: In autumn, squirrels collect nuts and seeds. They bury them in the ground in many different places.\n\nSource 2, a nature website: Squirrels use their good sense of smell to find their buried nuts later, even under snow.\n\nSource 3, a science magazine: Squirrels grow thicker fur for winter. They build nests of leaves and twigs, called dreys, high in the trees.",
    model:
      "Winter is hard for animals because food is hard to find. This report tells how squirrels get ready.\n\nFirst, squirrels save food. A book about forest animals says that in autumn, squirrels collect nuts and seeds. They bury them in the ground in many different places. One squirrel can bury thousands of nuts in a single autumn.\n\nNext, squirrels find their food again. A nature website explains that squirrels have a very good sense of smell. They can sniff out their buried nuts later, even under the snow.\n\nLast, squirrels stay warm. A science magazine says that squirrels grow thicker fur for winter. They also build cozy nests of leaves and twigs, called dreys, high up in the trees.\n\nIn the end, squirrels get ready for winter by saving food, using their noses to find it and staying warm in their nests. The nuts they forget to dig up sometimes grow into new trees, so squirrels help the forest too.",
  },
  {
    task: "Research question: How do firefighters keep people safe?",
    source:
      "Source 1, a book about community helpers: Firefighters put out fires with water from hoses. Their trucks carry ladders that can reach high windows.\n\nSource 2, a safety website: Firefighters wear special coats, helmets and masks to protect them from heat and smoke.\n\nSource 3, a magazine for kids: Firefighters also visit schools to teach children what to do in a fire. They say: get low, get out and stay out.",
    model:
      "Firefighters are brave helpers in every town. This report tells how they keep people safe.\n\nFirst, firefighters put out fires. A book about community helpers says that firefighters use water from long hoses. Their trucks also carry tall ladders that can reach high windows. When the alarm rings at the fire station, they can be ready to go in about one minute.\n\nNext, firefighters protect themselves. A safety website explains that firefighters wear special coats, helmets and masks. These keep them safe from the heat and the smoke.\n\nLast, firefighters teach people. A magazine for kids says that firefighters visit schools to teach children what to do in a fire. They tell children to get low, get out and stay out. They also say that every home should have a smoke alarm and a plan for getting out.\n\nIn the end, firefighters keep us safe by fighting fires, wearing special gear and teaching people how to stay safe. They are true heroes in our community.",
  },
  {
    task: "Research question: How do plants drink water?",
    source:
      "Source 1, a book about plants: Plants take in water through their roots. Roots grow down into the soil and spread out to find water.\n\nSource 2, a garden website: Water moves up from the roots through the stem, like water up a straw. It reaches every leaf.\n\nSource 3, a science magazine: Some water leaves the plant through tiny holes in the leaves. This pulls more water up from the roots.",
    model:
      "Plants need water to live, but they do not have mouths. This report tells how they drink.\n\nFirst, plants use their roots. A book about plants says that roots grow down into the soil and spread out to find water. The roots soak the water up. Tiny hairs on the roots help them take in even more water.\n\nNext, water moves up the plant. A garden website explains that water travels from the roots up through the stem, like water going up a straw. It goes all the way to every leaf.\n\nLast, the leaves help pull water up. A science magazine says that some water leaves the plant through tiny holes in the leaves. When this happens, more water is pulled up from the roots.\n\nIn the end, plants drink with their roots, move water up their stems and use their leaves to keep the water moving. That is why a plant droops when its soil is dry and stands up again after a good drink.",
  },
  {
    task: "Research question: How did people travel long ago?",
    source:
      "Source 1, a history book: Long ago, many people walked everywhere. Some rode horses, camels or donkeys.\n\nSource 2, a museum website: People built boats to travel on rivers and seas. Some boats had sails to catch the wind.\n\nSource 3, a magazine for kids: About two hundred years ago, steam trains were invented. Trains could carry many people much faster than horses.",
    model:
      "Today we travel by car, train and plane, but long ago things were very different and much slower. This report tells how people traveled in the past.\n\nFirst, people walked or rode animals. A history book says that long ago many people walked everywhere. Some people rode horses, camels or donkeys to go far. A long trip could take weeks or even months.\n\nNext, people used boats. A museum website explains that people built boats to travel on rivers and seas. Some boats had sails to catch the wind and move faster.\n\nLast, trains were invented. A magazine for kids says that steam trains were invented about two hundred years ago. Trains could carry many people much faster than horses.\n\nIn the end, people traveled long ago by walking, riding animals, sailing boats and later riding trains. Each new way was faster than the one before. Today, a trip that once took a month can take just a few hours.",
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
